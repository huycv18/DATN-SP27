#!/usr/bin/env node
// GD-207: trộn tiếng phim mở đầu theo phim-lop.mjs thành clip từng cảnh ở am-thanh/goc/phim-A/ và phim-B/.
// Đứng ở projects/game-moi:  ELECTRON_RUN_AS_NODE=1 <Code.exe> tools/am-thanh/phim-cc0.mjs  rồi  nen.mjs phimam A  và  nen.mjs phimam B
import { createServer } from 'node:http';
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { moEdge } from './edge.mjs';
import { BAN, DAI_VONG } from './phim-lop.mjs';
import { CANH } from '../../greybox-web/src/render/phim-ve.mjs';

const GOC = new URL('../../am-thanh/goc/', import.meta.url);
const CHEO = 1; // giây mờ chéo khép vòng nền

const TRANG = `
const sr = 48000, kho = {};
const nap = async (f) => (kho[f] ??= await new OfflineAudioContext(2, 1, sr).decodeAudioData(await (await fetch('/' + f)).arrayBuffer()));
let h = 1; const ngau = () => (h = (h * 48271) % 2147483647) / 2147483647 * 2 - 1; // hạt giống cố định: chạy lại ra đúng file cũ
// Tiếng tự tạo, chỉ để bù chỗ CC0 không có.
function tao(ac, x) {
  const n = Math.ceil(x.dai * sr), b = ac.createBuffer(1, n, sr), d = b.getChannelData(0);
  if (x.tao === 'day') { // dây gảy Karplus-Strong
    const p = Math.round(sr / x.hz), v = Array.from({ length: p }, ngau);
    for (let m = 0; m < 6; m++) for (let j = 0; j < p; j++) v[j] = (v[j] + v[(j + 1) % p] + v[(j + p - 1) % p]) / 3; // gảy mềm, bớt tiếng xé
    const tb = v.reduce((q, y) => q + y, 0) / p; for (let j = 0; j < p; j++) v[j] -= tb; // bỏ thành phần một chiều, bộ nén cắt nó đi
    for (let i = 0, loc = 0; i < n; i++) { const j = i % p; loc = 0.5 * (v[j] + v[(j + 1) % p]) * 0.996; d[i] = v[j]; v[j] = loc; }
  } else if (x.tao === 'coi') { // còi hú lên xuống, không bíp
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
    const lap = x.lap, tu = Math.round(x.tu * sr);
    const lay = lap ? dai : Math.min(x.dai ?? b.duration / x.cao, (b.duration - x.tu) / x.cao);
    // Độ to đo trên đúng đoạn được dùng, lớp lặp ngắn hơn file thì cả đoạn lặp lại.
    const k = b.getChannelData(0), het0 = Math.min(b.length, tu + Math.round(lay * x.cao * sr)), w = Math.min(9600, het0 - tu);
    let to = 0;
    for (let i = tu; i + w <= het0; i += w >> 1) { let q = 0; for (let j = i; j < i + w; j++) q += k[j] * k[j]; to = Math.max(to, q / w); }
    const g = 10 ** (x.muc / 20) / Math.sqrt(to + 1e-12);
    const s = new AudioBufferSourceNode(ac, { buffer: b, playbackRate: x.cao, loop: !!lap, loopStart: x.tu, loopEnd: b.duration });
    const gn = new GainNode(ac, { gain: 0 });
    const o = lap ? 0 : x.o, het = o + lay;
    if (lap) gn.gain.value = g;
    else if (x.diem) { gn.gain.setValueAtTime(0, o); for (const [t, m] of x.diem) gn.gain.linearRampToValueAtTime(m * g, o + t); }
    else {
      const vao = Math.min(x.vao, lay / 2), ra = Math.min(x.ra, lay - vao);
      gn.gain.setValueAtTime(0, o); gn.gain.linearRampToValueAtTime(g, o + vao);
      gn.gain.setValueAtTime(g, het - ra); gn.gain.linearRampToValueAtTime(0, het);
    }
    let cuoi = s;
    for (const [type, frequency] of [['lowpass', x.lp], ['highpass', x.hp]]) if (frequency) { const f = new BiquadFilterNode(ac, { type, frequency }); cuoi.connect(f); cuoi = f; }
    cuoi.connect(gn);
    let sau = gn;
    if (x.tho) { // nhịp thở: chu kỳ chia hết vòng nên vòng khép kín
      const [chuKy, sauDo] = x.tho, t = new GainNode(ac, { gain: 0 }), duong = new Float32Array(Math.round(dai * 100));
      for (let i = 0; i < duong.length; i++) duong[i] = 1 - sauDo * (0.5 + 0.5 * Math.cos(2 * Math.PI * (i / 100) / chuKy));
      t.gain.setValueCurveAtTime(duong, 0, dai - 0.01); gn.connect(t); sau = t;
    }
    const ra = x.no ? ac.destination : lom;
    sau.connect(ra);
    if (x.vang) { const v = new ConvolverNode(ac, { buffer: ir }), vg = new GainNode(ac, { gain: x.vang }); sau.connect(v).connect(vg).connect(ra); }
    if (lap) s.start(0, x.tu); else s.start(o, x.tu, lay * x.cao);
  }
  const m = await ac.startRendering(), L = m.getChannelData(0), R = m.getChannelData(1);
  return kenh === 2 ? [L, R] : [L.map((v, i) => (v + R[i]) / 2)];
}
window.clip = async (lop, dai, kenh, vong) => {
  // Nền lặp: trộn dư một đoạn đầu cho vang ổn định và một đoạn đuôi, rồi mờ chéo đuôi vào đầu để khép vòng.
  const DEM = 2, CHEO = ${CHEO};
  let ds = await tron(vong ? lop.map((x) => ({ ...x, lap: true })) : lop, vong ? DEM + dai + CHEO : dai, kenh);
  if (vong) ds = ds.map((d) => {
    const a = d.slice(DEM * sr, (DEM + dai) * sr), duoi = d.subarray((DEM + dai) * sr);
    for (let i = 0; i < CHEO * sr; i++) { const t = i / (CHEO * sr); a[i] = a[i] * Math.sqrt(t) + duoi[i] * Math.sqrt(1 - t); }
    return a;
  });
  const n = ds[0].length, out = new Int16Array(n * kenh);
  let dinh = 0;
  for (let i = 0; i < n; i++) for (let c = 0; c < kenh; c++) {
    const v = ds[c][i] * (vong ? 1 : Math.min(1, (n - i) / (0.05 * sr))); dinh = Math.max(dinh, Math.abs(v));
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
  try { r.end(readFileSync(new URL(`cc0${q.url}`, GOC))); } catch { r.writeHead(404); r.end(); }
});
await new Promise((r) => chu.listen(0, '127.0.0.1', r));
const edge = await moEdge();
let hong = 0;
try {
  await edge.toi(`http://127.0.0.1:${chu.address().port}/`);
  for (const [ban, canh] of Object.entries(BAN)) {
    const ra = new URL(`phim-${ban}/`, GOC);
    rmSync(ra, { recursive: true, force: true });
    mkdirSync(ra, { recursive: true });
    for (const [n, duong] of Object.entries(canh)) {
      for (const [khoaDuong, ten, kenh, vong] of [['nhac', 'MUS', 2, true], ['nen', 'NEN', 1, true], ['giai', 'GIAI', 1, false], ['canh', 'SFX', 1, false]]) {
        if (!duong[khoaDuong]) continue;
        const c = await edge.chay(`clip(${JSON.stringify(duong[khoaDuong])}, ${vong ? DAI_VONG : CANH[n].giay + 0.6}, ${kenh}, ${vong})`);
        writeFileSync(new URL(`${ten}_Phim_${n}.wav`, ra), wav(Buffer.from(c.s, 'base64'), kenh));
        if (c.dinh > -1.5) hong += 1;
        console.log(`${ban} ${ten}_Phim_${n}  đỉnh ${c.dinh.toFixed(1)} dBFS`);
      }
    }
  }
} finally { await edge.dong(); chu.close(); }
process.exit(hong ? 1 : 0);
