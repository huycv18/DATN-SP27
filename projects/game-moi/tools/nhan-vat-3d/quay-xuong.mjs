// Quay bản khối rời và bản có xương cạnh nhau (GD-150), cùng một người đi cùng một đường, vẽ bằng đúng vòng vẽ của game.
// node tools/nhan-vat-3d/quay-xuong.mjs <thư mục ra> [viet] [gon|tram|ngoai|tram-viec|ngoai-viec]     ra: clip webm, mỗi động tác một dải khung png, và thời gian vẽ mỗi khung.
import { createServer } from 'node:http';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { moEdge } from '../am-thanh/edge.mjs';
import { handle } from '../../greybox-web/phuc-vu.mjs';

const ra = process.argv[2];
const id = process.argv[3] ?? 'viet';
const canh = process.argv[4] ?? 'tram'; // -viec: các việc ngoài đi và bay (ho-so-nhan-vat.md 7.1)
if (!ra) throw new Error('thiếu thư mục ra');
mkdirSync(ra, { recursive: true });

async function trong(id, canh) {
  let [bo, coViec] = canh.split('-'); // gon: bộ gọn cho một người, đổi đồ giữa chừng
  const gon = canh === 'gon';
  if (gon) bo = 'tram';
  document.body.textContent = '';
  const [{ taoNhanVat }, { PX_U, createProjection }, { steer, approach }] = await Promise.all(['nhan-vat/index', 'core/camera', 'player/movement'].map((f) => import(`/greybox-web/src/${f}.mjs`)));
  const makeCanvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
  const nv = [await taoNhanVat({ makeCanvas }), await taoNhanVat({ makeCanvas })];
  if (nv.includes(null)) throw new Error('máy quay phải có WebGL');
  [nv[0].xuong, nv[1].xuong] = [false, true];
  const so = { nhipDi: 1.6, nhip: 2, cham: 0.5, di: 1.4, toc: 2.3 }; // StationMovement
  const P = createProjection();
  const [T, S] = [[0, -1], [0, 1]]; // về phía người xem, chéo xuống phải, và quay lưng lại
  const TRAM = [ // tên, giây, lệnh theo giây: [hướng x, z, tốc độ], tốc độ quay clip
    ['Đứng thở', 2.4, () => [...T, 0]],
    ['Bắt đầu đi, đi', 3, () => [...T, 1.4]],
    ['Chạy nhẹ', 2.6, () => [...T, 2.3]],
    ['Dừng', 1.4, () => [...T, 0]],
    ['Đi bốn hướng', 4.4, (t) => [...[[0, -1], [1, 0], [0, 1], [-1, 0]][Math.min(3, Math.floor(t / 1.1))], 1.4]],
    ['Quay tại chỗ', 2.4, (t) => (t < 1.1 ? [...S, 0] : [1, -0.6, 0])],
    ['Đi rồi ngoặt', 3.6, (t) => (t < 0.9 ? [1, -1, 1.4] : t < 1.8 ? [-1, -1, 1.4] : t < 2.7 ? [0, -1, 1.4] : [1, 0, 1.4])],
    ['Đổi ý liên tục', 2.4, (t) => [[...T, 1.4], [1, 1, 1.4], [...T, 0], [-1, 0, 2.3], [1, 0, 1.4], [...T, 0]][Math.min(5, Math.floor(t / 0.36))]],
    ['Chậm 3 lần: bắt đầu, dừng', 1.5, (t) => (t < 0.8 ? [1, -1, 1.4] : [1, -1, 0]), 3],
    ['Chậm 3 lần: chạy, dừng', 1.6, (t) => (t < 1 ? [1, -1, 2.3] : [1, -1, 0]), 3],
    ['Chậm 3 lần: quay nửa vòng', 0.8, () => [-1, 1, 0], 3],
    ['Chậm 3 lần: ngoặt vuông góc', 1.4, (t) => (t < 0.7 ? [...T, 1.4] : [1, 0, 1.4]), 3],
  ];
  const [A, B, C] = [[1, -1], [-1, 1], [1, 1]]; // sang phải màn, sang trái, lên sâu
  const s2 = Math.SQRT1_2;
  const BAY_ = [ // lệnh: { di, phanh, lao, ngam, ma, dung, ban }
    ['Lơ lửng tay không', 4, () => ({})],
    ['Lơ lửng cầm Tether', 3.2, () => ({ ma: 'TOL-601' })],
    ['Bay tám hướng', 6.4, (t) => { const a = (Math.floor(t / 0.8) * Math.PI) / 4; return { di: [Math.sin(a), -Math.cos(a)], ma: 'TOL-601' }; }],
    ['Thả phím, còn trôi', 1.8, () => ({ ma: 'TOL-601' })],
    ['Bay rồi phanh', 2.2, (t) => ({ di: t < 0.9 ? A : [0, 0], phanh: t >= 0.9 && t < 1.2, ma: 'TOL-601' })],
    ['Đổi hướng ngược lại', 2, (t) => ({ di: t < 0.8 ? A : B, ma: 'TOL-601' })],
    ['Dash', 1.8, (t) => ({ di: t < 0.8 ? A : [0, 0], lao: t >= 0.4 && t < 0.62, ma: 'TOL-601' })],
    ['Ngắm quanh bằng Rifle', 3, (t) => ({ ma: 'TOL-603', dung: true, ngam: [Math.sin(t * 2.1), -Math.cos(t * 2.1)] })],
    ['Bay ngang, bắn Rifle', 2.4, (t) => ({ di: t < 1.2 ? C : [-s2, -s2], ma: 'TOL-603', dung: true, ngam: A, ban: t < 1.2 ? 0.5 : 1.7 })],
    ['Bắn Tether, bám rồi giữ luồng', 3, (t) => ({ ma: 'TOL-601', dung: true, ngam: [0, -1], ban: 0.4, tia: t > 0.5 ? (t - 0.5) / 2.5 : undefined })],
    ['Xách Salvage Cutter, phanh', 2, (t) => ({ di: t < 0.8 ? A : [0, 0], phanh: t >= 0.8 && t < 1.1, ma: 'TOL-606' })],
    ['Đổi ý liên tục', 2.4, (t) => [{ di: A }, { di: B }, { di: [0, -1] }, { phanh: true }, { di: C, lao: t < 1.6 }, { di: B }][Math.min(5, Math.floor(t / 0.36))]],
    ['Chậm 3 lần: đẩy đi', 0.9, () => ({ di: A, ma: 'TOL-601' }), 3],
    ['Chậm 3 lần: phanh', 0.9, (t) => ({ phanh: t < 0.3, ma: 'TOL-601', ngam: A }), 3],
    ['Chậm 3 lần: đổi hướng', 1.4, (t) => ({ di: t < 0.6 ? A : B, ma: 'TOL-601' }), 3],
    ['Chậm 3 lần: Dash', 1.2, (t) => ({ di: t < 0.5 ? B : [0, 0], lao: t >= 0.15 && t < 0.37, ma: 'TOL-601' }), 3],
    ['Chậm 3 lần: giật Rifle', 1, () => ({ ma: 'TOL-603', dung: true, ngam: A, ban: 0.25 }), 3],
    ['Chậm 3 lần: Tether bám', 1, (t) => ({ ma: 'TOL-601', dung: true, ngam: A, ban: 0.15, tia: t > 0.25 ? (t - 0.25) / 2.5 : undefined }), 3],
  ];
  const mot = (dai, f) => (t) => { const u = t % 1.6; return u < dai ? f(u) : {}; }; // làm một lần, nghỉ, làm lại
  const TRAM_VIEC = [ // lệnh: [x, z, tốc độ, việc, đang bưng]
    ['Bấm máy', 3.2, (t) => [...T, 0, mot(0.5, (u) => ({ mo: u }))(t)]],
    ['Giữ E: sửa, làm nguội', 2.4, () => [...T, 0, { giu: 'cool' }]],
    ['Nhặt rồi bưng đi', 3, (t) => (t < 0.5 ? [...T, 0, { nhat: Math.max(0, 1 - t / 0.35), lay: t }, 1] : [1, -1, 1.4, {}, 1])],
    ['Giao hàng', 1.6, (t) => [...T, 0, t > 0.3 ? { dua: t - 0.3, nhat: Math.max(0, 1 - (t - 0.3) / 0.35) } : {}, t < 0.35 ? 1 : 0]],
    ['Kéo cần', 2.7, () => [...T, 0, { giu: 'reset' }]],
    ['Nói chuyện', 3, () => [...T, 0, { noi: true }]],
    ['Đang bấm máy thì bỏ đi', 1.6, (t) => (t < 0.2 ? [...T, 0, { mo: t }] : [1, -1, 1.4, { mo: t }])],
    ['Nằm trong buồng', 2, (t) => [...T, 0, { dien: ['nam', t] }]],
    ['Tỉnh dậy', 3.4, (t) => [...T, 0, t < 3 ? { dien: ['tinhDay', t] } : {}]],
    ['Mặc bộ đồ, sập mũ', 1.6, (t) => [...T, 0, t < 1 ? { dien: ['macDo', t] } : {}]],
  ];
  const t1 = { ma: 'TOL-601' };
  const lam = (ma, dai) => (t) => ({ ma, dung: t < dai, ngam: A, viec: { cua: ma === 'TOL-606', ...(t < dai ? { khoan: ma === 'TOL-604' ? 'khoan' : 'cat', khoanTu: t } : { thoi: t - dai }) } }); // làm rồi nhả nút
  const BAY_VIEC = [
    ['Khoan', 3, lam('TOL-604', 2.3)],
    ['Cắt bằng Thermal Cutter', 3.3, lam('TOL-605', 2.6)],
    ['Cắt bằng Salvage Cutter', 3, lam('TOL-606', 2.3)],
    ['Kéo buồng ngủ đông', 2.4, () => ({ ...t1, di: A, viec: { keo: true } })],
    ['Mở hòm', 2, () => ({ ...t1, ngam: A, viec: { giu: 'cache' } })],
    ['Uống Oxy', 2.4, (t) => ({ ...t1, ngam: A, viec: t < 1.5 ? { giu: 'bottle', phan: t / 1.5 } : {} })],
    ['Recall', 2.4, (t) => ({ ...t1, ngam: A, viec: t < 2 ? { giu: 'recall', phan: t / 2 } : {} })],
    ['Nhặt đồ trôi', 1.6, (t) => ({ ...t1, ngam: A, viec: mot(0.35, (u) => ({ nhat: 1 - u / 0.35, lay: u }))(t) })],
    ['Trúng đòn', 3.2, (t) => ({ ...t1, ngam: A, viec: mot(1, (u) => ({ dau: u, day: { x: t < 1.6 ? -1 : 0.4, z: t < 1.6 ? 0.6 : 1 } }))(t) })],
    ['Ngạt', 2.4, () => ({ ...t1, ngam: A, mode: 'suffocating' })],
    ['Va vách', 1.4, (t) => ({ ...t1, di: t < 0.5 ? A : [0, 0], ngam: A, dung_: t >= 0.5 && t < 0.52, viec: t > 0.5 ? { va: t - 0.5 } : {} })],
    ['Hết đạn', 1.6, (t) => ({ ma: 'TOL-603', dung: true, ngam: A, viec: mot(0.5, (u) => ({ hetDan: u }))(t) })],
    ['Qua cửa khí', 1.8, (t) => ({ ...t1, ngam: A, viec: { qua: t } })],
  ];
  const GON = [ // [tên, giây, lệnh, chậm, bộ đồ]
    ['Đứng thở', 1.6, () => [...T, 0], 1, 'tram'],
    ['Đi bốn hướng', 4.4, (t) => [...[[0, -1], [1, 0], [0, 1], [-1, 0]][Math.min(3, Math.floor(t / 1.1))], 1.4], 1, 'tram'],
    ['Chạy nhẹ rồi dừng', 3, (t) => [1, -1, t < 2 ? 2.3 : 0], 1, 'tram'],
    ['Bưng hàng đi', 2.4, () => [...T, 1.4, {}, 1], 1, 'tram'],
    ['Lơ lửng', 3, () => ({}), 1, 'ngoai'],
    ['Bay tám hướng', 4.8, (t) => { const a = (Math.floor(t / 0.6) * Math.PI) / 4; return { di: [Math.sin(a), -Math.cos(a)], ma: 'TOL-601' }; }, 1, 'ngoai'],
    ['Dash', 1.8, (t) => ({ di: t < 0.8 ? A : [0, 0], lao: t >= 0.4 && t < 0.62, ma: 'TOL-601' }), 1, 'ngoai'],
    ['Bắn Tether, bám rồi giữ luồng', 2.6, (t) => ({ ma: 'TOL-601', dung: true, ngam: [0, -1], ban: 0.4, tia: t > 0.5 ? (t - 0.5) / 2.5 : undefined }), 1, 'ngoai'],
    ['Bay ngang, bắn Rifle', 2.4, (t) => ({ di: t < 1.2 ? C : [-s2, -s2], ma: 'TOL-603', dung: true, ngam: A, ban: t < 1.2 ? 0.5 : 1.7 }), 1, 'ngoai'],
    ['Trúng đòn', 3.2, (t) => ({ ma: 'TOL-601', ngam: A, viec: mot(1, (u) => ({ dau: u, day: { x: t < 1.6 ? -1 : 0.4, z: t < 1.6 ? 0.6 : 1 } }))(t) }), 1, 'ngoai'],
    ['Khoan', 3, lam('TOL-604', 2.3), 1, 'ngoai'],
    ['Cắt bằng Thermal Cutter', 3.3, lam('TOL-605', 2.6), 1, 'ngoai'],
    ['Cắt bằng Salvage Cutter', 3, lam('TOL-606', 2.3), 1, 'ngoai'],
    ['Cử chỉ riêng', 4.4, (t) => [...T, 0, { dung: 5 + t }], 1, 'tram'],
  ];
  const DOAN = gon ? GON : coViec ? (bo === 'tram' ? TRAM_VIEC : BAY_VIEC) : bo === 'tram' ? TRAM : BAY_;
  const GIAT = { 'TOL-601': { lui: 1.2, GunKick: 0.08, GunTime: 0.12, BodyTiltDeg: 6, BodyTime: 0.2 }, 'TOL-603': { lui: 3, GunKick: 0.19, GunTime: 0.3, BodyTiltDeg: 18, BodyTime: 0.45 } }; // RecoilProfile
  const W = 1600; const H = 820;
  const to = document.body.appendChild(makeCanvas(W, H));
  const g = to.getContext('2d');
  const pl = { x: 0, z: 0, vx: 0, vz: 0, faceX: 0, faceZ: -1, nhinX: 0, nhinZ: -1 };
  const gia = { x: 0, z: 0 };
  let them = {}; // phần thêm cho ve() ở khung này
  const buoc = ([hx, hz, v, viec = {}, tay = 0], dt) => {
    them = { dung: true, so, tay, viec: { gia, ...viec } }; // đúng số trong trạm: tăng 16,7, hãm 25, xoay 540 độ mỗi giây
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
  let banCu = null;
  const buocBay = (L, t, dt) => { // công thức vận tốc của trò chơi, số ở PlayerMovement và DashProfile
    const di = (L.di ?? [0, 0]).map((v, i, a) => v / (Math.hypot(...a) || 1));
    const cu = { x: pl.vx, z: pl.vz };
    const v = L.lao ? { x: di[0] * 15, z: di[1] * 15 } : pl.dashing ? { x: (cu.x / 15) * 4.8, z: (cu.z / 15) * 4.8 } : L.phanh ? approach(cu, { x: 0, z: 0 }, 36, dt).end : steer(cu, { x: di[0], z: di[1] }, { maxSpeed: 4.8, accel: 18, decel: 12, reverseMul: 2 }, dt).end;
    const h = L.ngam ?? (Math.hypot(...di) ? di : [pl.faceX, pl.faceZ]);
    const l = Math.hypot(...h);
    Object.assign(pl, { faceX: h[0] / l, faceZ: h[1] / l, dashing: !!L.lao, mode: L.mode ?? (L.phanh ? 'braking' : 'flying'), aiming: !!L.dung, hold: null });
    const R = GIAT[L.ma];
    const ban = L.ban === undefined || t < L.ban ? 9 : t - L.ban;
    if (ban < 9 && L.ban !== banCu) { v.x -= pl.faceX * R.lui; v.z -= pl.faceZ * R.lui; }
    banCu = ban < 9 ? L.ban : null;
    for (const q of ['x', 'z']) gia[q] += (Math.max(-30, Math.min(30, (v[q] - cu[q]) / dt)) - gia[q]) * (1 - Math.exp(-10 * dt));
    if (L.dung_) v.x = v.z = 0; // đụng vách
    Object.assign(pl, { vx: v.x, vz: v.z, x: pl.x + v.x * dt, z: pl.z + v.z * dt });
    them = { tay: L.ma ? 1 : 0, haiTay: false, viec: { gia, giu: null, khoan: null, tia: L.tia ?? null, nhat: 0, keo: false, ban, sung: R ?? null, dau: 9, dung: 0, ...L.viec },
      sung: L.ma ? { ma: L.ma, bac: 1, dung: !!L.dung, ban: ban < 0.2, giat: ban < R?.GunTime ? R.GunKick * (1 - ban / R.GunTime) : 0, x: pl.faceX, z: pl.faceZ } : null };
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
  const LON = bo === 'tram' && !gon ? 5.9 : 4.7; const NHO = 5 / 5.1; // phóng to, và cỡ thật trong phòng (RoomCameraSize)
  const ve = (chu) => {
    for (const b of [0, 1]) {
      const x0 = b * (W / 2);
      san(x0, 0, W / 2, H, x0 + 330, 640, LON);
      g.save(); g.beginPath(); g.rect(x0, 0, W / 2, H); g.clip();
      const dau = performance.now();
      nv[b].ve(g, cho(b, x0 + 330, 640, LON), pl, time, { id, bo, ...them });
      ms[b].push(performance.now() - dau);
      g.restore();
      san(x0 + 580, 560, 200, 200, x0 + 680, 690, NHO);
      nv[b].ve(g, cho(b, x0 + 680, 690, NHO), pl, time, { id, bo, ...them });
      g.strokeStyle = '#1F2238'; g.lineWidth = 2; g.strokeRect(x0 + 580, 560, 200, 200);
      g.fillStyle = '#1F2238'; g.font = '600 26px "Segoe UI"'; g.fillText(b ? 'Mới: có xương, da bám' : 'Cũ: khối rời', x0 + 24, 42);
      g.font = '18px "Segoe UI"'; g.fillText('Cỡ trong game', x0 + 582, 550);
    }
    g.font = '600 24px "Segoe UI"'; g.fillText(chu, 24, H - 24);
    g.fillRect(W / 2 - 1, 0, 2, H);
  };
  for (const n of nv) await n.dungSan(id);
  const di1 = (lenh, t, dt) => (bo === 'tram' ? buoc(lenh(t), dt) : buocBay(lenh(t), t, dt));
  for (let i = 0; i < 60; i++) { time += 1 / 60; di1(DOAN[0][2], 0, 1 / 60); ve(''); }
  // Dải khung: 12 khung mỗi động tác, hàng trên cũ, hàng dưới mới.
  const dai = [];
  const kieu = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8'].find((q) => MediaRecorder.isTypeSupported(q));
  const manh = [];
  const may = new MediaRecorder(to.captureStream(60), { mimeType: kieu, videoBitsPerSecond: 9e6 });
  may.ondataavailable = (e) => manh.push(e.data);
  ms[0].length = ms[1].length = 0;
  may.start(1000);
  let moc = performance.now();
  for (const [ten, giay, lenh, cham = 1, boNay = bo] of DOAN) {
    if (boNay !== bo) { bo = boNay; Object.assign(pl, { vx: 0, vz: 0, faceX: 0, faceZ: -1, nhinX: 0, nhinZ: -1, dashing: false, mode: 'flying', aiming: false }); }
    const n = Math.round(giay * 60 * cham);
    if (cham > 1 && bo === 'ngoai') for (let i = 0; i < 48; i++) { // đứng yên lại đã, để dải khung chỉ có động tác đang soi
      const { ma, ngam, dung, di } = lenh(0);
      time += 1 / 60;
      buocBay({ ma, dung, ngam: ngam ?? di }, 0, 1 / 60);
      ve('');
      moc += 1000 / 60;
      await new Promise((r) => { setTimeout(r, Math.max(0, moc - performance.now())); });
    }
    const O = 300;
    const lay = gon || coViec || cham === 3 || ten === DOAN[0][0] ? 12 : 0;
    const d = lay ? makeCanvas(O * lay, O * 2) : null;
    let j = 0;
    for (let i = 0; i < n; i++) {
      const t = i / 60 / cham;
      di1(lenh, t, 1 / 60 / cham);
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
const hetGio = setTimeout(async () => { console.error('quá 88 giây, tắt Edge'); await e.dong(); process.exit(1); }, 88000);
try {
  await e.toi(`http://127.0.0.1:${may.address().port}/greybox-web/phuc-vu-trong`); // trang trống cùng gốc
  const kq = await e.chay(`(${trong})(${JSON.stringify(id)}, ${JSON.stringify(canh)})`);
  writeFileSync(join(ra, `${id}-${canh}-cu-moi.webm`), Buffer.from(kq.clip, 'base64'));
  for (const [ten, b64] of kq.dai) writeFileSync(join(ra, `${id}-${canh}-${ten}.png`), Buffer.from(b64, 'base64'));
  console.log(JSON.stringify({ ms: kq.ms, khung: kq.khung, dai: kq.dai.map(([t]) => t) }));
} finally { clearTimeout(hetGio); await e.dong(); may.closeAllConnections(); may.close(); }
