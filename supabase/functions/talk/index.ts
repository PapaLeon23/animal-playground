// 영어로 말하기: 오늘의 표현 하나가 자연스럽게 되풀이되는 짧은 이야기 다섯 장면을 Claude에게 부탁한다.
// 받는 것은 장소와 표현뿐이다. 아이가 한 말, 목소리, 이름은 받지 않고, 이야기도 저장하지 않는다.
import Anthropic from "npm:@anthropic-ai/sdk@1.25.0";

const MODEL = Deno.env.get("TALK_MODEL") || "claude-opus-5-6";
// 장소마다: 동물, 어디인지 (js/talk.js와 같은 장소)
const PLACE: Record<string, [string, string]> = {
  camp: ["bear", "camping in the forest"], park: ["rabbit", "at the playground"], eat: ["pig", "at a restaurant"], mart: ["bear", "at the supermarket"],
  beach: ["penguin", "at the beach"], room: ["rabbit", "in a playroom with toys"], home: ["cat", "at home in the morning"], bed: ["pig", "in the bedroom at night"],
};
const SYSTEM = `You write tiny spoken stories for a 4-year-old Korean child who is learning English and cannot read. One story has five short scenes in one place. A friendly animal speaks, and in every scene the child answers with the same target expression. Hearing and saying that one expression again and again, each time in a fresh situation where it truly fits, is how the child learns it.

For each of the five scenes return:
- ask: what the animal says to set up the situation (3-7 words, one or two very short sentences). The target expression must be the natural thing for the child to say right after it. Do not put the target expression itself in ask.
- react: what the animal says after the child has said the target expression (2-7 words). It answers the expression warmly and finishes the small situation.
- prop: one emoji that shows the situation clearly to a child who cannot read.

Make the situations clearly different from each other, concrete and easy to picture, and let them follow each other like one little story. Use very simple present-day spoken English with plain ASCII letters. Write numbers as words. No emoji, labels or Korean in ask or react.

Keep everything gentle and safe for a small child. Never ask for a name, age, address, school, family details or any other personal information. Never suggest meeting, secrets, purchases outside the pretend place, websites, or leaving the app. Avoid anything violent, frightening, romantic, medical or religious. Small everyday feelings are fine and always end kindly.`;

const str = { type: "string" };
const SCHEMA = {
  type: "object", additionalProperties: false, required: ["scenes"],
  properties: { scenes: { type: "array", items: { type: "object", additionalProperties: false, required: ["ask", "react", "prop"], properties: { ask: str, react: str, prop: str } } } },
};
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, apikey, content-type", "Access-Control-Allow-Methods": "POST" };
const out = (x: unknown, status = 200) => new Response(JSON.stringify(x), { status, headers: { ...CORS, "Content-Type": "application/json" } });
const clean = (x: unknown, n: number) => String(x ?? "").replace(/[\u2018\u2019]/g, "'").replace(/[^\x20-\x7e]/g, " ").replace(/[<>{}]/g, " ").replace(/\s+/g, " ").trim().slice(0, n);
const emo = (x: unknown) => typeof x === "string" && /^[\p{Extended_Pictographic}\p{Emoji_Component}]{1,12}$/u.test(x) && !/^[\d#*]+$/.test(x) ? x : "";
// 마지막 안전망: 아이에게 들려주지 않을 낱말이 섞이면 통째로 버린다
const BAD = /\b(kill\w*|die[sd]?|dead|death|blood\w*|guns?|knife|knives|weapon\w*|sex\w*|naked|drugs?|beer|wine|alcohol|cigarettes?|hate|stupid|idiot|damn|hell|shit|fuck\w*|suicide|secrets?|address|password|phone number|how old are you|your name|https?|www)\b/i;

// 비밀 값의 이름은 ANTHROPIC_API_KEY가 기본이고, 보호자가 붙인 이름 Edu도 읽는다
const key = ["ANTHROPIC_API_KEY", "Edu", "EDU", "edu"].map((n) => Deno.env.get(n)?.trim()).find(Boolean);

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  // 키가 들어 있는지만 알려 준다. 값은 내보내지 않는다
  if (req.method === "GET") return out({ key: !!key, form: !!key?.startsWith("sk-ant-") });
  if (req.method !== "POST") return out({ e: "method" }, 405);
  // 로그인한 보호자인지, 오늘 몫이 남았는지는 데이터베이스가 확인한다
  const auth = req.headers.get("authorization") || "", apikey = req.headers.get("apikey") || "";
  if (!auth || !apikey) return out({ e: "login" }, 401);
  const took = await fetch(Deno.env.get("SUPABASE_URL") + "/rest/v1/rpc/ai_take", { method: "POST", headers: { authorization: auth, apikey, "Content-Type": "application/json" }, body: "{}" });
  if (!took.ok) return out({ e: "login" }, 401);
  const may = await took.json();
  if (may === null) return out({ e: "who" }, 403);
  if (!may) return out({ e: "limit" }, 429);
  if (!key) return out({ e: "nokey" }, 503);

  let b; try { const t = await req.text(); if (t.length > 6000) throw 0; b = JSON.parse(t); } catch { return out({ e: "body" }, 400); }
  const who = PLACE[b?.scene], target = clean(b?.target, 60);
  if (!who || !target) return out({ e: "body" }, 400);
  const old = (Array.isArray(b.old) ? b.old : []).slice(-24).map((x: string) => clean(x, 90)).filter(Boolean);
  const msg = `The animal is a friendly ${who[0]}. The place: ${who[1]}.\nThe target expression the child says in every scene: "${target}"` + (old.length ? `\n\nLines used on other days. Write different ones:\n${old.join("\n")}` : "");

  try {
    const r = await new Anthropic({ apiKey: key, maxRetries: 1, timeout: 25000 }).beta.messages.create({
      model: MODEL, max_tokens: 4000, betas: ["server-side-fallback-2026-07-01"], fallbacks: "default",
      output_config: { effort: "low", format: { type: "json_schema", schema: SCHEMA } },
      system: SYSTEM, messages: [{ role: "user", content: msg }],
    });
    if (r.stop_reason !== "end_turn") return out({ e: "stop" }, 502);
    const j = JSON.parse(r.content.map((c) => c.type === "text" ? c.text : "").join(""));
    const s = (j.scenes as { ask: string; react: string; prop: string }[]).slice(0, 5).map((x) => ({ ask: clean(x.ask, 90), react: clean(x.react, 90), prop: emo(x.prop) })).filter((x) => x.ask && x.react);
    if (s.length < 5 || BAD.test(s.flatMap((x) => [x.ask, x.react]).join(" . "))) return out({ e: "unsafe" }, 502);
    return out({ s });
  } catch (x) {
    const s = x instanceof Anthropic.APIError ? x.status : undefined;
    console.error("talk failed", x instanceof Error ? x.name : "?", s ?? "");
    if (x instanceof Anthropic.AuthenticationError || x instanceof Anthropic.PermissionDeniedError) return out({ e: "badkey" }, 503);
    if (x instanceof Anthropic.BadRequestError) return out({ e: "ai400" }, 502);
    return out({ e: "ai" }, 502);
  }
});
