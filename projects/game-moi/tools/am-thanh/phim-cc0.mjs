#!/usr/bin/env node
// GD-207: trộn tiếng phim mở đầu theo phim-lop.mjs thành clip từng cảnh ở am-thanh/goc/phim/.
// Đứng ở projects/game-moi:  ELECTRON_RUN_AS_NODE=1 <Code.exe> tools/am-thanh/phim-cc0.mjs  rồi  nen.mjs phimam
import { createServer } from 'node:http';
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { moEdge } from './edge.mjs';
import { CANH_TIENG } from './phim-lop.mjs';
import { CANH } from '../../greybox-web/src/render/phim-ve.mjs';

const GOC = new URL('../../am-thanh/goc/', import.meta.url);

const TRANG = `
const sr = 48000, kho = {};
const nap = async (f) => (kho[f] ??= await new OfflineAudioContext(2, 1, sr).decodeAudioData(await (await fetch('/' + f.replace('../ccby/', 'ccby-'))).arrayBuffer()));
let h = 1; const ngau = () => (h = (h * 48271) % 2147483647) / 2147483647 * 2 - 1; // hạt giống cố định: chạy lại ra đúng file cũ
// Tiếng tự tạo, chỉ để bù chỗ CC0 không có.
function tao(ac, x) {
  const n = Math.ceil(x.dai * sr), b = ac.createBuffer(1, n, sr), d = b.getChannelData(0);
  if (x.tao === 'coi') { // còi hú lên xuống, không bíp
    let pha = 0;
    for (let i = 0; i < n; i++) { const t = i / sr, hz = 520 + 260 * (0.5 - 0.5 * Math.cos(2 * Math.PI * t * (x.nhanh ?? 1))); pha += hz / sr; d[i] = Math.tanh(2.5 * Math.sin(2 * Math.PI * pha)) * 0.5; }
  } else for (let i = 0; i < n; i++) { const t = i / sr; d[i] = 0.5 * Math.sin(2 * Math.PI * 3900 * t) + 0.35 * Math.sin(2 * Math.PI * 4180 * t); } // ù tai
  return b;
}
// Trộn một đường dài 'dai' giây, trả Float32 từng kênh.
async function tron(lop, dai, kenh) {
  const ac = new OfflineAudioContext(2, Math.round(dai * sr), sr);
  // Chừa dải 300 tới 3000 Hz cho giọng kể.
  const lom = new BiquadFilterNode(ac, { type: 'peaking', frequency: 950, Q: 0.5, gain: -9 }); lom.connect(ac.destination);
  h = 1; const ir = ac.createBuffer(2, 3 * sr, sr);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = ngau() * Math.exp(-i / sr / 0.6); }
  for (const x of lop) {
    const b = x.tao ? tao(ac, x) : await nap(x.f);
    if (x.nhac) { // nhạc: giữ nguyên phổ (không chừa chỗ giọng, giọng tự hạ nhạc trong game), độ to theo đường dB, mờ công suất đều
      const gn = new GainNode(ac, { gain: 0 }), duong = new Float32Array(Math.round(x.dai * 100));
      for (let i = 0; i < duong.length; i++) {
        const t = i / 100, k = x.db.findIndex(([moc]) => moc > t), [a0, v0] = x.db[k < 0 ? x.db.length - 1 : Math.max(0, k - 1)], [a1, v1] = x.db[k < 0 ? x.db.length - 1 : k];
        const db = a1 > a0 ? v0 + (v1 - v0) * (t - a0) / (a1 - a0) : v0;
        duong[i] = 10 ** (db / 20) * Math.sin(Math.PI / 2 * Math.min(1, t / x.vao)) * Math.sin(Math.PI / 2 * Math.min(1, (x.dai - t) / x.ra));
      }
      gn.gain.setValueCurveAtTime(duong, x.o, x.dai - 0.01);
      const s = new AudioBufferSourceNode(ac, { buffer: b });
      s.connect(gn).connect(ac.destination); s.start(x.o, x.tu, x.dai);
      continue;
    }
    const tu = Math.round(x.tu * sr);
    const lay = Math.min(x.dai ?? b.duration / x.cao, (b.duration - x.tu) / x.cao);
    // Độ to đo trên đúng đoạn được dùng.
    const k = b.getChannelData(0), het0 = Math.min(b.length, tu + Math.round(lay * x.cao * sr)), w = Math.min(9600, het0 - tu);
    let to = 0;
    for (let i = tu; i + w <= het0; i += w >> 1) { let q = 0; for (let j = i; j < i + w; j++) q += k[j] * k[j]; to = Math.max(to, q / w); }
    const g = 10 ** (x.muc / 20) / Math.sqrt(to + 1e-12);
    const s = new AudioBufferSourceNode(ac, { buffer: b, playbackRate: x.cao });
    const gn = new GainNode(ac, { gain: 0 });
    const o = x.o, het = o + lay;
    if (x.diem) { gn.gain.setValueAtTime(0, o); for (const [t, m] of x.diem) gn.gain.linearRampToValueAtTime(m * g, o + t); }
    else {
      const vao = Math.min(x.vao, lay / 2), ra = Math.min(x.ra, lay - vao);
      gn.gain.setValueAtTime(0, o); gn.gain.linearRampToValueAtTime(g, o + vao);
      gn.gain.setValueAtTime(g, het - ra); gn.gain.linearRampToValueAtTime(0, het);
    }
    let cuoi = s;
    for (const [type, frequency] of [['lowpass', x.lp], ['highpass', x.hp]]) if (frequency) { const f = new BiquadFilterNode(ac, { type, frequency }); cuoi.connect(f); cuoi = f; }
    cuoi.connect(gn);
    const ra = x.no ? ac.destination : lom;
    gn.connect(ra);
    if (x.vang) { const v = new ConvolverNode(ac, { buffer: ir }), vg = new GainNode(ac, { gain: x.vang }); gn.connect(v).connect(vg).connect(ra); }
    s.start(o, x.tu, lay * x.cao);
  }
  const m = await ac.startRendering(), L = m.getChannelData(0), R = m.getChannelData(1);
  return kenh === 2 ? [L, R] : [L.map((v, i) => (v + R[i]) / 2)];
}
// Nhạc san về một mức, mọi to nhỏ của phim do phim-nhac.mjs quyết. Chậm (3 giây) trước, rồi ghìm một nửa các cú nảy 0,4 giây.
function san(ds) {
  const b = sr / 20, so = Math.ceil(ds[0].length / b);
  for (const [rong, ti] of [[60, 1], [8, 0.85], [6, 0.6]]) {
    const q = new Float64Array(so);
    for (let k = 0; k < so; k++) for (const d of ds) for (let i = k * b; i < Math.min(d.length, (k + 1) * b); i++) q[k] += d[i] * d[i] / (b * ds.length);
    const g = Array.from({ length: so }, (_, k) => {
      let s = 0, n = 0;
      for (let j = Math.max(0, k - rong / 2); j <= Math.min(so - 1, k + rong / 2); j++) { s += q[j]; n++; }
      return Math.max(-10, Math.min(12, ti * (-20 - 10 * Math.log10(s / n + 1e-12))));
    });
    for (const d of ds) for (let i = 0; i < d.length; i++) { const x = i / b - 0.5, k = Math.max(0, Math.min(so - 1, Math.floor(x))), m = Math.max(0, Math.min(1, x - k)); d[i] *= 10 ** ((g[k] * (1 - m) + g[Math.min(so - 1, k + 1)] * m) / 20); }
  }
}
window.clip = async (lop, dai, kenh) => {
  const ds = await tron(lop, dai, kenh);
  if (lop[0].nhac) san(ds);
  const mem = (x) => { const k = Math.max(0, Math.min(1, x)); return k * k * (3 - 2 * k); };
  const ra = lop[0].nhac ? 0.05 : 0.5;
  const n = ds[0].length, out = new Int16Array(n * kenh);
  let dinh = 0;
  for (let i = 0; i < n; i++) for (let c = 0; c < kenh; c++) {
    const v = ds[c][i] * mem(i / (0.02 * sr)) * mem((n - i) / (ra * sr)); dinh = Math.max(dinh, Math.abs(v));
    out[i * kenh + c] = Math.max(-32768, Math.min(32767, Math.round(v * 32767)));
  }
  const u = new Uint8Array(out.buffer); let s = ''; for (let i = 0; i < u.length; i += 32766) s += btoa(String.fromCharCode(...u.subarray(i, i + 32766)));
  return { s, dinh: 20 * Math.log10(dinh + 1e-9) };
};`;

function wav(pcm, kenh) {
  const h = Buffer.alloc(44);
  h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(kenh, 22);
  h.writeUInt32LE(48000, 24); h.writeUInt32LE(48000 * kenh * 2, 28); h.writeUInt16LE(kenh * 2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([h, pcm]);
}

const chu = createServer((q, r) => {
  if (q.url === '/') { r.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); return r.end(`<!doctype html><script>${TRANG}</script>`); }
  try { r.end(readFileSync(new URL(q.url.startsWith('/ccby-') ? `ccby/${q.url.slice(6)}` : `cc0${q.url}`, GOC))); } catch { r.writeHead(404); r.end(); }
});
await new Promise((r) => chu.listen(0, '127.0.0.1', r));
const edge = await moEdge();
let hong = 0;
try {
  await edge.toi(`http://127.0.0.1:${chu.address().port}/`);
  const ra = new URL('phim/', GOC);
  rmSync(ra, { recursive: true, force: true });
  mkdirSync(ra, { recursive: true });
  for (const [n, duong] of Object.entries(CANH_TIENG)) {
    for (const [khoaDuong, ten, kenh] of [['nhac', 'MUS', 2], ['canh', 'SFX', 1]]) {
      const lop = duong[khoaDuong];
      if (!lop) continue;
      const dai = khoaDuong === 'nhac' ? Math.max(...lop.map((x) => x.o + x.dai)) : CANH[n].giay + 0.6;
      const c = await edge.chay(`clip(${JSON.stringify(lop)}, ${dai}, ${kenh})`);
      writeFileSync(new URL(`${ten}_Phim_${n}.wav`, ra), wav(Buffer.from(c.s, 'base64'), kenh));
      if (c.dinh > -1.5) hong += 1;
      console.log(`${ten}_Phim_${n}  ${dai.toFixed(1)} giây, đỉnh ${c.dinh.toFixed(1)} dBFS`);
    }
  }
} finally { await edge.dong(); chu.close(); }
process.exit(hong ? 1 : 0);
