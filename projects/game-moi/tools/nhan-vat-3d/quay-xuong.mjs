// Quay bản khối rời và bản có xương cạnh nhau (GD-150), cùng một người đi cùng một đường, vẽ bằng đúng vòng vẽ của game.
// node tools/nhan-vat-3d/quay-xuong.mjs <thư mục ra>     ra: clip webm, mỗi động tác một dải khung png, và thời gian vẽ mỗi khung.
import { createServer } from 'node:http';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { moEdge } from '../am-thanh/edge.mjs';
import { handle } from '../../greybox-web/phuc-vu.mjs';

const ra = process.argv[2];
const id = process.argv[3] ?? 'viet';
if (!ra) throw new Error('thiếu thư mục ra');
mkdirSync(ra, { recursive: true });

async function trong(id) {
  document.body.textContent = '';
  const [{ taoNhanVat }, { PX_U, createProjection }] = await Promise.all(['nhan-vat/index', 'core/camera'].map((f) => import(`/greybox-web/src/${f}.mjs`)));
  const makeCanvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
  const nv = [await taoNhanVat({ makeCanvas }), await taoNhanVat({ makeCanvas })];
  if (nv.includes(null)) throw new Error('máy quay phải có WebGL');
  nv[1].xuong = true;
  const so = { nhipDi: 1.6, nhip: 2, cham: 0.5, di: 1.4, toc: 2.3 }; // StationMovement
  const P = createProjection();
  const [T, S] = [[0, -1], [0, 1]]; // về phía người xem, chéo xuống phải, và quay lưng lại
  const DOAN = [ // tên, giây, lệnh theo giây: [hướng x, z, tốc độ], tốc độ quay clip
    ['Đứng thở', 2.4, () => [...T, 0]],
    ['Bắt đầu đi, đi', 3, () => [...T, 1.4]],
    ['Chạy nhẹ', 2.6, () => [...T, 2.3]],
    ['Dừng', 1.4, () => [...T, 0]],
    ['Quay tại chỗ', 2.4, (t) => (t < 1.1 ? [...S, 0] : [1, -0.6, 0])],
    ['Đi rồi ngoặt', 3.6, (t) => (t < 0.9 ? [1, -1, 1.4] : t < 1.8 ? [-1, -1, 1.4] : t < 2.7 ? [0, -1, 1.4] : [1, 0, 1.4])],
    ['Đổi ý liên tục', 2.4, (t) => [[...T, 1.4], [1, 1, 1.4], [...T, 0], [-1, 0, 2.3], [1, 0, 1.4], [...T, 0]][Math.min(5, Math.floor(t / 0.36))]],
    ['Chậm 3 lần: bắt đầu, dừng', 1.5, (t) => (t < 0.8 ? [1, -1, 1.4] : [1, -1, 0]), 3],
    ['Chậm 3 lần: chạy, dừng', 1.6, (t) => (t < 1 ? [1, -1, 2.3] : [1, -1, 0]), 3],
    ['Chậm 3 lần: quay nửa vòng', 0.8, () => [-1, 1, 0], 3],
    ['Chậm 3 lần: ngoặt vuông góc', 1.4, (t) => (t < 0.7 ? [...T, 1.4] : [1, 0, 1.4]), 3],
  ];
  const W = 1600; const H = 820;
  const to = document.body.appendChild(makeCanvas(W, H));
  const g = to.getContext('2d');
  const pl = { x: 0, z: 0, vx: 0, vz: 0, faceX: 0, faceZ: -1, nhinX: 0, nhinZ: -1 };
  const gia = { x: 0, z: 0 };
  const buoc = ([hx, hz, v], dt) => { // đúng số trong trạm: tăng 16,7, hãm 25, xoay 540 độ mỗi giây
    const L = Math.hypot(hx, hz);
    Object.assign(pl, { nhinX: hx / L, nhinZ: hz / L });
    const [dx, dz] = [(hx / L) * v - pl.vx, (hz / L) * v - pl.vz];
    const k = Math.min(1, ((v ? 16.7 : 25) * dt) / (Math.hypot(dx, dz) || 1));
    for (const [t, d] of [['x', dx * k], ['z', dz * k]]) gia[t] += (d / dt - gia[t]) * (1 - Math.exp(-10 * dt));
    pl.vx += dx * k; pl.vz += dz * k; pl.x += pl.vx * dt; pl.z += pl.vz * dt;
    const a = Math.atan2(pl.faceZ, pl.faceX);
    const c = Math.atan2(pl.nhinZ, pl.nhinX) - a;
    const q = Math.min((540 * Math.PI * dt) / 180, Math.abs(Math.atan2(Math.sin(c), Math.cos(c)))) * Math.sign(Math.atan2(Math.sin(c), Math.cos(c)));
    Object.assign(pl, { faceX: Math.cos(a + q), faceZ: Math.sin(a + q) });
  };
  const san = (x0, y0, w, h, cx, cy, k) => { // sàn kẻ ô 0,5 u trôi theo người, để thấy bàn chân có đứng yên không
    g.save(); g.beginPath(); g.rect(x0, y0, w, h); g.clip();
    g.fillStyle = '#C9CED8'; g.fillRect(x0, y0, w, h); g.strokeStyle = '#B4BAC8'; g.lineWidth = 1.5; g.beginPath();
    const n = Math.ceil(Math.max(w, h) / (PX_U * k)) + 2;
    for (let i = -n * 2; i <= n * 2; i++) for (const doc of [0, 1]) {
      const m = (Math.floor((doc ? pl.x : pl.z) * 2) + i) / 2 - (doc ? pl.x : pl.z);
      for (const [q, f] of [[-n, 'moveTo'], [n, 'lineTo']]) { const [x, z] = doc ? [m, q] : [q, m]; g[f](cx + P.X(x, z) * k, cy + P.Y(x, z) * k); }
    }
    g.stroke(); g.restore();
  };
  const ms = [[], []];
  let time = 0;
  const cho = (ben, cx, cy, k) => ({ yawDeg: 45, pitchDeg: 45, scale: () => k, toScreen: (x, z, h = 0) => ({ x: cx, y: cy + P.Y(0, 0, h) * k }) });
  const LON = 5.9; const NHO = 5 / 5.1; // phóng to, và cỡ thật trong phòng (RoomCameraSize)
  const ve = (chu) => {
    for (const b of [0, 1]) {
      const x0 = b * (W / 2);
      san(x0, 0, W / 2, H, x0 + 330, 640, LON);
      g.save(); g.beginPath(); g.rect(x0, 0, W / 2, H); g.clip();
      const dau = performance.now();
      nv[b].ve(g, cho(b, x0 + 330, 640, LON), pl, time, { id, bo: 'tram', dung: true, viec: { gia }, so });
      ms[b].push(performance.now() - dau);
      g.restore();
      san(x0 + 580, 560, 200, 200, x0 + 680, 690, NHO);
      nv[b].ve(g, cho(b, x0 + 680, 690, NHO), pl, time, { id, bo: 'tram', dung: true, viec: { gia }, so });
      g.strokeStyle = '#1F2238'; g.lineWidth = 2; g.strokeRect(x0 + 580, 560, 200, 200);
      g.fillStyle = '#1F2238'; g.font = '600 26px "Segoe UI"'; g.fillText(b ? 'Mới: có xương, da bám' : 'Cũ: khối rời', x0 + 24, 42);
      g.font = '18px "Segoe UI"'; g.fillText('Cỡ trong game', x0 + 582, 550);
    }
    g.font = '600 24px "Segoe UI"'; g.fillText(chu, 24, H - 24);
    g.fillRect(W / 2 - 1, 0, 2, H);
  };
  for (const n of nv) await n.dungSan(id);
  for (let i = 0; i < 60; i++) { time += 1 / 60; buoc([...T, 0], 1 / 60); ve(''); }
  // Dải khung: 12 khung mỗi động tác, hàng trên cũ, hàng dưới mới.
  const dai = [];
  const kieu = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8'].find((q) => MediaRecorder.isTypeSupported(q));
  const manh = [];
  const may = new MediaRecorder(to.captureStream(60), { mimeType: kieu, videoBitsPerSecond: 9e6 });
  may.ondataavailable = (e) => manh.push(e.data);
  ms[0].length = ms[1].length = 0;
  may.start(1000);
  let moc = performance.now();
  for (const [ten, giay, lenh, cham = 1] of DOAN) {
    const n = Math.round(giay * 60 * cham);
    const O = 300;
    const lay = cham === 3 || ten === 'Đứng thở' ? 12 : 0;
    const d = lay ? makeCanvas(O * lay, O * 2) : null;
    let j = 0;
    for (let i = 0; i < n; i++) {
      const t = i / 60 / cham;
      buoc(lenh(t), 1 / 60 / cham);
      time += 1 / 60 / cham;
      ve(ten);
      if (d && i >= (n * j) / lay) { for (const b of [0, 1]) d.getContext('2d').drawImage(to, b * (W / 2), 40, 680, 680, j * O, b * O, O, O); j++; }
      moc += 1000 / 60;
      await new Promise((r) => { setTimeout(r, Math.max(0, moc - performance.now())); });
    }
    if (d) dai.push([ten.replace(/^.*: /, '').normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/gi, 'd').replace(/[^a-z]+/gi, '-').toLowerCase(), d.toDataURL('image/png').split(',')[1]]);
  }
  await new Promise((r) => { may.onstop = r; may.stop(); });
  const buf = new Uint8Array(await new Blob(manh).arrayBuffer());
  let chu = '';
  for (let i = 0; i < buf.length; i += 32768) chu += String.fromCharCode(...buf.subarray(i, i + 32768));
  const giua = (a) => { const s = [...a].sort((x, y) => x - y); return [s[s.length >> 1], s[Math.floor(s.length * 0.95)]].map((v) => +v.toFixed(2)); };
  return { clip: btoa(chu), dai, ms: { cu: giua(ms[0]), moi: giua(ms[1]) }, khung: ms[0].length };
}

const may = createServer((q, s) => handle(q, s));
await new Promise((r) => { may.listen(0, '127.0.0.1', r); });
const e = await moEdge(1600, 900);
const hetGio = setTimeout(async () => { console.error('quá 85 giây, tắt Edge'); await e.dong(); process.exit(1); }, 85000);
try {
  await e.toi(`http://127.0.0.1:${may.address().port}/greybox-web/phuc-vu-trong`); // trang trống cùng gốc
  const kq = await e.chay(`(${trong})(${JSON.stringify(id)})`);
  writeFileSync(join(ra, `${id}-cu-moi.webm`), Buffer.from(kq.clip, 'base64'));
  for (const [ten, b64] of kq.dai) writeFileSync(join(ra, `${id}-${ten}.png`), Buffer.from(b64, 'base64'));
  console.log(JSON.stringify({ ms: kq.ms, khung: kq.khung, dai: kq.dai.map(([t]) => t) }));
} finally { clearTimeout(hetGio); await e.dong(); may.closeAllConnections(); may.close(); }
