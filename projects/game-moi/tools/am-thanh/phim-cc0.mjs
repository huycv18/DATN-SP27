#!/usr/bin/env node
// GD-207: phối hai bản tiếng phim mở đầu từ file CC0 ở am-thanh/goc/cc0 (xem NGUON.md). Không tự tạo tiếng, chỉ cắt, lọc, đổi cao độ, mờ dần, vang.
// Đứng ở projects/game-moi:  ELECTRON_RUN_AS_NODE=1 <Code.exe> tools/am-thanh/phim-cc0.mjs  rồi  nen.mjs phimam A  và  nen.mjs phimam B
// Mỗi bản trộn một mạch 43 giây rồi cắt theo cảnh. Hai clip liền nhau mờ chéo bù nhau, phát nối tiếp thì ra lại đúng bản trộn.
import { createServer } from 'node:http';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { moEdge } from './edge.mjs';

const GOC = new URL('../../am-thanh/goc/', import.meta.url);
const T = [0, 5.5, 10.5, 16, 23, 28.5, 34.5, 38.5, 43]; // mép tám cảnh
const NO = 17.1; // nổ: giây 1,1 của cảnh 4
export const CHEO = 0.6; // giây hai clip liền nhau đè lên

// Một lớp: f file, o giây bắt đầu trong phim, tu giây lấy trong file, dai, muc: dBFS của đoạn 200 ms to nhất,
// vao/ra mờ dần, cao: tốc độ phát (đổi cao độ), lp/hp lọc, vang: phần vang, diem: [[giây trong lớp, hệ số]] thay mờ dần.
const l = (f, o, dai, muc, them = {}) => ({ f, o, dai, muc, tu: 0, vao: 0.05, ra: 0.3, cao: 1, ...them });
const K = (t) => `${t}.ogg`;
const SAC = [[0, 0], [0.1, 1], [1.3, 0.8], [1.45, 0.05], [1.6, 0.8], [1.85, 0.05], [2.15, 0.6], [2.35, 0.03], [2.75, 0.5], [2.9, 0.02], [3.45, 0.35], [3.55, 0.02], [4.1, 0.2], [4.2, 0]];
const BAN = {
  // A "Điện ảnh lạnh": một họ nhạc (Dark Sci-Fi), ít tiếng, chỗ trống nhiều.
  A: {
    nhac: [
      l(K('airy_0'), 0, 6.5, -34, { tu: 4, vao: 2.5, ra: 1.5, lp: 900 }),
      l(K('title_1'), 5.0, 6.5, -17, { tu: 28, vao: 2.5, ra: 1.5 }),
      l(K('urgent_2'), 10.3, NO - 10.3, -19, { tu: 14, vao: 1.5, ra: 0.03 }),
      l(K('sector_0'), 23.0, 11.5, -35, { tu: 0, vao: 3, ra: 2, lp: 700, cao: 0.8, vang: 0.6 }),
      l(K('airy_0'), 32.0, 6.5, -37, { tu: 30, vao: 2, ra: 2, lp: 1200 }),
      l(K('title_1'), 38.0, 5.0, -14, { tu: 80, vao: 2.0, ra: 0.8 }),
    ],
    sfx: [
      l(K('doorClose_000'), 3.6, 0.5, -24, { cao: 0.7, vang: 0.4, lp: 2500 }),
      l(K('thrusterFire_000'), 0.3, 1.4, -34, { vao: 0.2, ra: 1.0, hp: 2500 }),
      l(K('spaceEngineLow_000'), 5.5, 5.0, -27, { vao: 2, ra: 1, lp: 400, cao: 0.7 }),
      ...[0.3, 1.4, 2.5, 3.6].map((t, i) => l(K('thrusterFire_000'), 10.5 + t, 1.1, -22 + i, { tu: i, vao: 0.03, ra: 0.9, cao: 1.3 - i * 0.08, lp: 5000 })),
      l(K('lowFrequency_explosion_000'), NO, 2.0, -14, { cao: 0.6, vang: 0.7, no: true }),
      l(K('explosionCrunch_004'), NO + 0.02, 2.0, -17, { cao: 0.75, vang: 0.9, no: true }),
      l(K('impactMetal_000'), NO + 0.12, 0.6, -20, { cao: 0.55, vang: 1.2, no: true }),
      l(K('impactMetal_003'), 23.3, 0.8, -24, { cao: 0.35, vang: 1.0, lp: 1500 }),
      l(K('lowFrequency_explosion_001'), 25.3, 1.0, -18, { cao: 0.8, vang: 0.6, lp: 300 }),
      l(K('thrusterFire_000'), 28.85, 4.2, -23, { diem: SAC, lp: 3500 }),
      l(K('impactMetal_000'), 33.1, 0.3, -24, { cao: 1.6 }),
      l(K('impactMetal_003'), 38.3, 0.5, -23, { cao: 1.1, vang: 0.8 }),
      l(K('doorOpen_001'), 38.7, 0.5, -22, { cao: 0.8, vang: 0.5 }),
      l(K('thrusterFire_000'), 38.8, 1.6, -30, { vao: 0.1, ra: 1.2, hp: 3000 }),
      l(K('impactMetal_000'), 41.1, 0.2, -30, { cao: 0.6, lp: 900 }), l(K('impactMetal_000'), 41.7, 0.2, -30, { cao: 0.65, lp: 900 }),
    ],
  },
  // B "Nhịp dồn": nhạc nền liền tay (Pondering, Dark Intro, Space Graveyard), tiếng máy dày, cảnh cuối dậy mạnh.
  B: {
    nhac: [
      l(K('pondering').replace('ogg', 'mp3'), 0, 7.0, -31, { tu: 0, vao: 1.5, ra: 1.5, lp: 1400 }),
      l(K('pondering').replace('ogg', 'mp3'), 5.5, 6.0, -19, { tu: 150, vao: 1.5, ra: 1.5 }),
      l(K('dark-intro'), 10.0, NO - 10.0, -17, { tu: 36, vao: 1.0, ra: 0.03 }),
      l('space-graveyard.mp3', 23.5, 15.5, -31, { tu: 20, vao: 2.5, ra: 1.5, cao: 0.9, vang: 0.4 }),
      l(K('dark-intro'), 38.3, 4.7, -16, { tu: 0, vao: 2.0, ra: 0.6 }),
    ],
    sfx: [
      l(K('spaceEngine_003'), 0, 5.5, -38, { vao: 1.5, ra: 1.5, lp: 200, cao: 0.5 }),
      l(K('doorClose_000'), 3.5, 0.5, -20, { cao: 0.55, vang: 0.8 }),
      l(K('spaceEngine_003'), 5.3, 5.0, -22, { vao: 1.5, ra: 1, cao: 0.8 }),
      l(K('spaceEngineLow_000'), 6.5, 4.0, -26, { vao: 2, ra: 1, lp: 600 }),
      ...[0.3, 1.4, 2.5, 3.6].flatMap((t) => [l(K('doorOpen_001'), 10.5 + t - 0.15, 0.5, -24, { cao: 0.6, lp: 3000 }), l(K('spaceEngine_003'), 10.5 + t, 0.9, -19, { tu: 1, vao: 0.02, ra: 0.8, cao: 1.6 })]),
      l(K('spaceEngineLow_000'), 13.0, NO - 13.0, -20, { vao: 3, ra: 0.03, cao: 0.6, lp: 500 }),
      l(K('lowFrequency_explosion_001'), NO, 1.0, -15, { cao: 0.45, vang: 0.8, no: true }),
      l(K('explosionCrunch_003'), NO, 1.6, -18, { cao: 0.6, vang: 1.1, no: true }),
      l(K('explosionCrunch_004'), NO + 0.35, 2.0, -25, { cao: 0.45, vang: 1.2, no: true }),
      l(K('impactMetal_003'), NO + 0.2, 0.8, -24, { cao: 0.4, vang: 1.4, no: true }),
      l(K('impactMetal_000'), 23.3, 0.6, -22, { cao: 0.3, vang: 1.2 }),
      l(K('explosionCrunch_003'), 25.3, 1.6, -17, { cao: 0.4, vang: 0.8, lp: 700 }),
      l(K('spaceEngineLow_000'), 28.85, 4.2, -20, { diem: SAC, cao: 1.1 }),
      l(K('doorClose_000'), 33.1, 0.4, -22, { cao: 1.5 }),
      l(K('spaceEngine_003'), 34.5, 3.0, -40, { vao: 1, ra: 1.5, hp: 1800, cao: 0.6 }),
      l(K('doorClose_000'), 38.3, 0.5, -19, { cao: 0.9, vang: 0.9 }),
      l(K('doorOpen_001'), 38.75, 0.5, -18, { vang: 0.6 }),
      l(K('thrusterFire_000'), 38.85, 2.0, -26, { vao: 0.1, ra: 1.6, hp: 2500 }),
      l(K('impactMetal_003'), 41.1, 0.3, -28, { cao: 0.55, lp: 800 }), l(K('impactMetal_003'), 41.7, 0.3, -28, { cao: 0.6, lp: 800 }),
    ],
  },
};

const TRANG = `
window.tron = async (lop, CAT) => {
  const sr = 48000, dai = 43, kho = {};
  const nap = async (f) => (kho[f] ??= await new OfflineAudioContext(2, 1, sr).decodeAudioData(await (await fetch('/' + f)).arrayBuffer()));
  const ac = new OfflineAudioContext(2, dai * sr, sr);
  // Chừa dải 300 tới 3000 Hz cho giọng kể: lõm ở giữa cho mọi lớp trừ vụ nổ (cảnh đó không có lời).
  const lom = new BiquadFilterNode(ac, { type: 'peaking', frequency: 950, Q: 0.5, gain: -9 }); lom.connect(ac.destination);
  // Vang: đáp ứng xung nhiễu tắt dần 3 giây, hạt giống cố định để chạy lại ra đúng file cũ.
  let h = 1; const ngau = () => (h = (h * 48271) % 2147483647) / 2147483647 * 2 - 1;
  const ir = ac.createBuffer(2, 3 * sr, sr);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = ngau() * Math.exp(-i / sr / 0.6); }
  for (const x of lop) {
    const b = await nap(x.f);
    const tu = Math.round(x.tu * sr), n = Math.min(b.length - tu, Math.round(Math.min(x.dai * x.cao, b.duration) * sr));
    const k = b.getChannelData(0), w = Math.min(9600, n);
    let to = 0;
    for (let i = tu; i + w <= tu + n; i += w >> 1) { let q = 0; for (let j = i; j < i + w; j++) q += k[j] * k[j]; to = Math.max(to, q / w); }
    const g = 10 ** (x.muc / 20) / Math.sqrt(to + 1e-12);
    const s = new AudioBufferSourceNode(ac, { buffer: b, playbackRate: x.cao });
    const gn = new GainNode(ac, { gain: 0 });
    const het = x.o + Math.min(x.dai, n / sr / x.cao);
    if (x.diem) { gn.gain.setValueAtTime(0, x.o); for (const [t, m] of x.diem) gn.gain.linearRampToValueAtTime(m * g, x.o + t); }
    else {
      gn.gain.setValueAtTime(0, x.o); gn.gain.linearRampToValueAtTime(g, x.o + Math.min(x.vao, het - x.o) );
      gn.gain.setValueAtTime(g, Math.max(x.o + x.vao, het - x.ra)); gn.gain.linearRampToValueAtTime(0, Math.max(x.o + x.vao + 0.005, het));
    }
    let cuoi = s;
    for (const [type, frequency] of [['lowpass', x.lp], ['highpass', x.hp]]) if (frequency) { const f = new BiquadFilterNode(ac, { type, frequency }); cuoi.connect(f); cuoi = f; }
    cuoi.connect(gn);
    const ra = x.no ? ac.destination : lom;
    gn.connect(ra);
    if (x.vang) { const v = new ConvolverNode(ac, { buffer: ir }), vg = new GainNode(ac, { gain: x.vang }); gn.connect(v).connect(vg).connect(ra); }
    s.start(x.o, x.tu, x.dai * x.cao);
  }
  const m = await ac.startRendering();
  // Dư âm nổ tắt hẳn trước cảnh 5. Cắt theo cảnh, mờ chéo tuyến tính nên hai clip cộng lại đúng bản trộn.
  return CAT.map(([a, b, vao, ra, kenh]) => {
    const i0 = Math.round(a * sr), n = Math.min(m.length, Math.round(b * sr)) - i0;
    const out = new Int16Array(n * kenh);
    let dinh = 0;
    for (let i = 0; i < n; i++) {
      const e = Math.min(1, vao ? i / (vao * sr) : 1, ra ? (n - i) / (ra * sr) : 1);
      const L = m.getChannelData(0)[i0 + i], R = m.getChannelData(1)[i0 + i];
      for (let c = 0; c < kenh; c++) { const v = (kenh === 1 ? (L + R) / 2 : c ? R : L) * e; dinh = Math.max(dinh, Math.abs(v)); out[i * kenh + c] = Math.max(-32768, Math.min(32767, Math.round(v * 32767))); }
    }
    const u = new Uint8Array(out.buffer); let s = ''; for (let i = 0; i < u.length; i += 32766) s += btoa(String.fromCharCode(...u.subarray(i, i + 32766)));
    return { s, dinh: 20 * Math.log10(dinh + 1e-9) };
  });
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
  for (const [ban, bus] of Object.entries(BAN)) {
    const ra = new URL(`phim-${ban}/`, GOC);
    mkdirSync(ra, { recursive: true });
    for (const [nhom, ten, kenh] of [['nhac', 'MUS', 2], ['sfx', 'SFX', 1]]) {
      const cat = T.slice(0, -1).map((a, i) => [a, T[i + 1] + (i < 7 ? CHEO : 0), i ? CHEO : 0, i < 7 ? CHEO : 0.6, kenh]);
      const ds = await edge.chay(`tron(${JSON.stringify(bus[nhom])}, ${JSON.stringify(cat)})`);
      ds.forEach((c, i) => {
        writeFileSync(new URL(`${ten}_Phim_${i + 1}.wav`, ra), wav(Buffer.from(c.s, 'base64'), kenh));
        if (c.dinh > -1.5) hong += 1;
        console.log(`${ban} ${ten}_Phim_${i + 1}  đỉnh ${c.dinh.toFixed(1)} dBFS`);
      });
    }
  }
} finally { await edge.dong(); chu.close(); }
process.exit(hong ? 1 : 0);
