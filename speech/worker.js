// 기기 안에서 아이 말을 알아듣는 일꾼. 나올 만한 대답(opts)마다 점수를 매겨 가장 가까운 것을 고른다.
importScripts('ort.wasm.min.js');
ort.env.wasm.numThreads = 1; ort.env.wasm.wasmPaths = new URL('./', self.location.href).href;
let enc, dec, P, got = 0; const SIZE = 43693856 + 14848852;
async function file(n) {
  const u = new URL(n, self.location.href).href; let c = null, r = null;
  try { c = await caches.open('speech-1'); r = await c.match(u) } catch {}
  if (r) { const b = await r.arrayBuffer(); got += b.byteLength; post(); return b }
  r = await fetch(u); if (!r.ok) throw Error(n + ' ' + r.status);
  const parts = [], rd = r.body.getReader(); let len = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); len += value.length; got += value.length; post() }
  const b = new Uint8Array(len); let o = 0; for (const p of parts) { b.set(p, o); o += p.length }
  try { await c?.put(u, new Response(b)) } catch {}
  return b.buffer;
}
const OPEN = { name: [[1619, 1024, 338], [1619, 1024, 29915, 29879], [306, 29915, 29885], [306, 626]] };
let last = 0; const post = () => { const p = Math.min(99, Math.round(got / SIZE * 100)); if (p !== last) postMessage({ t: 'load', p: last = p }) };
async function init() {
  P = await (await fetch(new URL('phrases.json', self.location.href))).json();
  ort.env.wasm.wasmBinary = await file('ort-wasm-simd-threaded.wasm');
  const o = { executionProviders: ['wasm'], graphOptimizationLevel: 'all' };
  enc = await ort.InferenceSession.create(await file('encoder.ort'), o);
  dec = await ort.InferenceSession.create(await file('decoder.ort'), o);
  await hear(new Float32Array(16000), ['yes']); postMessage({ t: 'ready' });
}
const T = (ty, d, s) => new ort.Tensor(ty, d, s);
// ids: 같은 길이로 맞춘 문장들. 돌려주는 값은 [문장][자리]의 단어별 로그 확률을 읽는 함수
async function run(h, ids) {
  const B = ids.length, L = ids[0].length, [, t, w] = h.dims, hh = new Float32Array(B * t * w); for (let i = 0; i < B; i++) hh.set(h.data, i * t * w);
  const f = {}; for (const n of dec.inputNames) f[n] = n === 'input_ids' ? T('int64', BigInt64Array.from(ids.flat(), BigInt), [B, L]) : n === 'encoder_hidden_states' ? T('float32', hh, [B, t, w]) : n === 'encoder_attention_mask' ? T('int64', new BigInt64Array(B * t).fill(1n), [B, t]) : n === 'use_cache_branch' ? T('bool', [false], [1]) : T('float32', new Float32Array(0), [B, 8, 0, 36]);
  const o = (await dec.run(f, ['logits'])).logits, V = o.dims[2], D = o.data;
  return (b, p) => { const s = (b * L + p) * V, a = D.subarray(s, s + V); let m = -1e9, k = 0; for (let i = 0; i < V; i++) if (a[i] > m) { m = a[i]; k = i } let z = 0; for (let i = 0; i < V; i++) z += Math.exp(a[i] - m); z = m + Math.log(z); return { k, lp: a[k] - z, of: i => a[i] - z } };
}
// AI 대화는 대답이 그때그때 정해진다: 글을 모델의 글자 조각으로 바꾸고, 들은 조각을 다시 글로 바꾼다
let PC = null, VC = null;
const pieces = async () => PC ??= await (await fetch(new URL('tokens.json', self.location.href))).json().then(a => { VC = new Map(a.map((p, i) => [p, i + 259])); return a });
function bpe(t) {
  const w = [...('\u2581' + t.replace(/ /g, '\u2581'))];
  for (;;) { let b = 1e9, at = -1; for (let i = 0; i < w.length - 1; i++) { const v = VC.get(w[i] + w[i + 1]); if (v < b) { b = v; at = i } } if (at < 0) return w.map(x => VC.get(x) ?? 0); w.splice(at, 2, w[at] + w[at + 1]) }
}
const text = ids => ids.filter(i => i >= 259).map(i => PC[i - 259] || '').join('').replace(/\u2581/g, ' ').trim();
async function hear(x, opts) {
  const ai = typeof opts[0] === 'object', Q = {}; if (ai) { await pieces(); opts.forEach(o => Q[o.k] = o.t.flatMap(t => { t = t.replace(/[.!?]+$/, ''); t = t[0].toUpperCase() + t.slice(1); return ['.', '!', '?'].map(e => bpe(t + e)) })); opts = Object.keys(Q) }
  const h = (await enc.run({ input_values: T('float32', x, [1, x.length]), attention_mask: T('int64', new BigInt64Array(x.length).fill(1n), [1, x.length]) })).last_hidden_state;
  // 자유롭게 들었을 때의 점수: 이보다 많이 낮으면 다른 말을 한 것
  let g = 0; const ids = [1], gs = [0]; for (let i = 0; i < (ai ? 24 : 12); i++) { const r = (await run(h, [ids]))(0, ids.length - 1); g += r.lp; gs.push(g); ids.push(r.k); if (r.k === 2) break }
  // 이름처럼 뒤가 사람마다 다른 말(OPEN)은 앞부분만 비교한다
  const all = opts.flatMap(k => !ai && OPEN[k] ? OPEN[k].map(t => [k, [1, ...t], 1]) : (ai ? Q : P)[k].map(t => [k, [1, ...t, 2]])), m = Math.max(...all.map(a => a[1].length)), best = {}, per = {}, off = {}, long = {};
  for (let i = 0; i < all.length; i += 16) {
    const q = all.slice(i, i + 16), f = await run(h, q.map(([, t]) => [...t, ...Array(m - t.length).fill(2)].slice(0, -1)));
    q.forEach(([k, t, open], b) => { let s = 0; for (let j = 0; j < t.length - 1; j++) s += f(b, j).of(t[j + 1]); const n = t.length - 1; if (s > (best[k] ?? -1e9)) { best[k] = s; per[k] = s / n; long[k] = n; off[k] = (open ? gs[Math.min(n, gs.length - 1)] : g) - s } });
  }
  // d: 자유롭게 들은 것과의 차이, q: 낱말 조각마다의 확신. 둘 다 좋아야 그 말을 한 것이다.
  // 잡음이나 한국어는 d가 작아도 q가 낮다. 기준은 맞는 말 196개와 틀린 소리 476개를 넣어 보고 정했다
  const k = Object.keys(best).sort((a, b) => best[b] - best[a])[0], d = off[k], q = per[k], empty = ids.length < 3, m2 = ai ? Math.max(0, long[k] - 6) * .8 : 0; // 긴 문장은 차이도 길이만큼 쌓인다
  return { k, sure: !empty && d < 6 + m2 && q > -1.3, near: !empty && d < 8 + m2 && q > -1.6, close: !empty && d < 11 + m2 && q > -2.3, d, q, empty, ids, text: ai ? text(ids) : '', clear: g / (ids.length - 1) };
}
onmessage = async e => {
  const m = e.data;
  try { if (m.t === 'init') await init(); else { const t0 = performance.now(), r = await hear(m.x, m.opts); postMessage({ t: 'heard', id: m.id, ...r, ms: performance.now() - t0 }) } }
  catch (x) { postMessage({ t: 'fail', id: m.id, m: String(x) }) }
};
