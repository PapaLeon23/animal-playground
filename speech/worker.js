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
async function hear(x, opts) {
  const h = (await enc.run({ input_values: T('float32', x, [1, x.length]), attention_mask: T('int64', new BigInt64Array(x.length).fill(1n), [1, x.length]) })).last_hidden_state;
  // 자유롭게 들었을 때의 점수: 이보다 많이 낮으면 다른 말을 한 것
  let g = 0; const ids = [1]; for (let i = 0; i < 12; i++) { const r = (await run(h, [ids]))(0, ids.length - 1); g += r.lp; ids.push(r.k); if (r.k === 2) break }
  const all = opts.flatMap(k => P[k].map(t => [k, [1, ...t, 2]])), m = Math.max(...all.map(a => a[1].length)), best = {};
  for (let i = 0; i < all.length; i += 16) {
    const q = all.slice(i, i + 16), f = await run(h, q.map(([, t]) => [...t, ...Array(m - t.length).fill(2)].slice(0, -1)));
    q.forEach(([k, t], b) => { let s = 0; for (let j = 0; j < t.length - 1; j++) s += f(b, j).of(t[j + 1]); best[k] = Math.max(best[k] ?? -1e9, s) });
  }
  const r = Object.entries(best).sort((a, b) => b[1] - a[1]), d = g - r[0][1], gap = r[1] ? r[0][1] - r[1][1] : 0;
  return { k: r[0][0], sure: d < 6 || (r[1] ? d < 10 && gap > 3 : d < 8), d, gap, empty: ids.length < 3 };
}
onmessage = async e => {
  const m = e.data;
  try { if (m.t === 'init') await init(); else { const t0 = performance.now(), r = await hear(m.x, m.opts); postMessage({ t: 'heard', id: m.id, ...r, ms: performance.now() - t0 }) } }
  catch (x) { postMessage({ t: 'fail', id: m.id, m: String(x) }) }
};
