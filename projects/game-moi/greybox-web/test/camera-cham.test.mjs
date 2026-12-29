// GD-156: camera gần hơn trên màn chạm. Máy tính phải ra y hệt bản 138.
import { test, assert, gan, docJson } from './khung.mjs';
import { createWorld } from '../src/core/world.mjs';
import { createCamera, doiCanh, soCham } from '../src/core/camera.mjs';
import { createGongSuc } from '../src/core/gong-suc.mjs';
import { DT } from '../src/core/loop.mjs';
import { datManCham, napCaiDat } from '../src/data/cai-dat.mjs';
import { coKhung } from '../src/tram/index.mjs';
import { portCamera } from '../src/render/cang.mjs';

const DATA = docJson('../ban-giao/greybox-web/greybox-map.json');
const giam = (v) => napCaiDat({ getItem: () => JSON.stringify({ giamChuyenDong: v }) });

// Người chơi giả bay đúng vận tốc đặt, để đo riêng camera.
async function thu(cham) {
  datManCham(cham);
  const w = await createWorld({}, { modules: { player: {
    init(ctx) { ctx.player = { x: 0, z: 0, vx: 0, vz: 0 }; },
    step(ctx, dt) { ctx.player.x += ctx.player.vx * dt; ctx.player.z += ctx.player.vz * dt; },
  } } });
  w.ctx.params = { 'Camera.Size': 5.7 };
  const bay = (vx, vz, giay, input = {}) => { Object.assign(w.ctx.player, { vx, vz }); for (let i = 0; i < giay * 50; i++) w.step(input); };
  /** Tâm nhìn đang ở trước người bao nhiêu u theo hướng +x. */
  const truoc = () => w.ctx.camera.x - w.ctx.player.x;
  return { ...w, bay, truoc };
}

test('máy tính: size 5,7, vùng chết 1 u, camera tụt sau như bản 138, số màn chạm không ảnh hưởng', async () => {
  const t = await thu(false);
  t.ctx.params['Camera.SizeTouch'] = 3;
  t.bay(4.6, 0, 4);
  assert.equal(t.ctx.camera.size, 5.7);
  assert.equal(t.ctx.camera.deadZone, 1);
  gan(t.truoc(), -2.15, 0.05, 'tụt sau 1 u vùng chết + 0,25 s x 4,6');
  assert.equal(soCham(t.ctx, 'Size'), null);
  assert.equal(coKhung(t.ctx, null), 5.7);
  assert.equal(portCamera({ x: 0, z: 0, size: 4.2 }).size, 6.5);
});

test('màn chạm: size 3,6 ở ngoài, trạm 4,2, camera nằm đúng trên người, đọc số từ config', async () => {
  const t = await thu(true);
  t.bay(4.6, 0, 4);
  assert.equal(t.ctx.camera.size, 3.6);
  assert.equal(coKhung(t.ctx, 'KH05'), 4.2);
  assert.equal(coKhung(t.ctx, null), 4.2);
  gan(t.truoc(), 0, 0.01, 'không nhìn trước, không tụt sau');
  t.ctx.params['Camera.SizeTouch'] = 4.8; // một chỗ, đọc từ config
  t.bay(0, 0, 0.1);
  assert.equal(t.ctx.camera.size, 4.8);
  t.ctx.params['Camera.StationSizeTouch'] = 5;
  assert.equal(coKhung(t.ctx, null), 5);
});

test('màn chạm: cỡ khung theo món đang cầm, đổi món mới đổi và đổi trong 0,8 giây, ngắm không đổi gì', async () => {
  const t = await thu(true);
  const cam = t.ctx.camera;
  const cam_ = (sung, giay, input = {}) => { t.ctx.gear = { slots: [sung], active: 0 }; t.bay(0, 0, giay, input); return cam.size; };
  const ngam = { aimActive: true, aimX: 8, aimZ: 8 };
  gan(cam_('TOL-601', 1, ngam), 3.6, 1e-9, 'Tether');
  gan(cam.x - t.ctx.player.x, 0, 0.01, 'ngắm không trượt');
  const nua = cam_('TOL-603', 0.4);
  assert.ok(nua > 3.7 && nua < 4.1, `đang đổi ${nua}`);
  gan(cam_('TOL-603', 0.45), 4.2, 1e-9, 'Rifle cầm trên tay, chưa ngắm');
  gan(cam_('TOL-603', 1, ngam), 4.2, 1e-9);
  gan(cam_('TOL-602', 1), 4.2, 1e-9, 'Stasis');
  gan(cam_('TOL-601', 0.85), 3.6, 1e-9, 'về khung gần');
});

// Đích đo của GD-160, mã game thật và người chơi thật, quy ra px ở màn 962 x 325.
const PX = 325 / 1080;
const CA = {
  'bay qua lại': ['TOL-601', (t) => ({ moveX: Math.floor(t) % 2 ? -1 : 1 })],
  'vừa bay vừa bắn': ['TOL-603', (t, i, p) => { const d = Math.floor(t) % 2 ? -1 : 1; return { moveX: d, aimActive: t % 1 < 0.35, aimX: p.x - d * 8, aimZ: p.z + 3, fire: i % 50 === 0 }; }],
  'Dash liên tiếp': ['TOL-601', (t, i) => ({ moveX: Math.floor(t / 2) % 2 ? -1 : 1, dash: i % 40 === 0 })],
  'bay vòng tròn': ['TOL-601', (t) => ({ moveX: Math.cos(t * 2.1), moveZ: Math.sin(t * 2.1) })],
};
async function doLac([sung, phim], them = {}) {
  datManCham(true);
  const w = await createWorld(DATA, { seed: 3 });
  const c = w.ctx;
  Object.assign(c.params, them);
  Object.assign(c.map, { blockers: [], solids: [] });
  c.gear = { slots: [sung], active: 0 };
  c.events.emit('player:teleport', { x: c.player.x + 20, z: c.player.z + 20 }); // xa trạm
  w.step({});
  const nguoi = [], may = [];
  let dash = 0;
  c.events.on('player:dash', () => dash++);
  for (let i = 0; i < 600; i++) {
    w.step(phim(i * DT, i, c.player));
    if (i < 150) continue;
    const s = c.camera.toScreen(c.player.x, c.player.z);
    const k = c.camera.scale() * PX;
    const P = c.camera.proj();
    nguoi.push({ x: s.x * PX, y: s.y * PX, X: P.X(c.player.x, c.player.z) * k, Y: P.Y(c.player.x, c.player.z) * k });
    may.push({ X: P.X(c.camera.x, c.camera.z) * k, Y: P.Y(c.camera.x, c.camera.z) * k });
  }
  let lac = 0;
  for (const p of nguoi) for (const q of nguoi) lac = Math.max(lac, Math.hypot(p.x - q.x, p.y - q.y));
  const buoc = (ds, x, y) => ds.slice(1).map((d, i) => Math.hypot(d[x] - ds[i][x], d[y] - ds[i][y]) / DT);
  const giat = (ds) => ds.slice(2).map((d, i) => Math.hypot(d.X - 2 * ds[i + 1].X + ds[i].X, d.Y - 2 * ds[i + 1].Y + ds[i].Y) / DT / DT);
  datManCham(false);
  return {
    dash, lac, troi: Math.max(...buoc(nguoi, 'x', 'y')),
    toc: [Math.max(...buoc(may, 'X', 'Y')), Math.max(...buoc(nguoi, 'X', 'Y'))],
    giat: [Math.max(...giat(may)), Math.max(...giat(nguoi))],
  };
}

test('màn chạm: bốn ca lắc không quá 45 px, trôi không quá 90 px/s, camera không giật hơn chính người chơi', async () => {
  for (const [ten, ca] of Object.entries(CA)) {
    const r = await doLac(ca);
    assert.ok(r.lac <= 45, `${ten}: lắc ${r.lac.toFixed(0)} px`);
    assert.ok(r.troi <= 90, `${ten}: trôi ${r.troi.toFixed(0)} px/s`);
    assert.ok(r.toc[0] <= r.toc[1] + 1, `${ten}: camera nhanh ${r.toc[0].toFixed(0)}, người ${r.toc[1].toFixed(0)} px/s`);
    assert.ok(r.giat[0] <= r.giat[1] + 1, `${ten}: camera giật ${r.giat[0].toFixed(0)}, người ${r.giat[1].toFixed(0)} px/s2`);
    if (ten === 'Dash liên tiếp') assert.ok(r.dash >= 5, `mới Dash ${r.dash} lần`);
  }
});

test('màn chạm: làm mượt Dash mặc định tắt, bật 0,1 giây thì nền tăng tốc êm hơn, người lệch không quá 45 px', async () => {
  assert.equal(DATA.Camera[0].DashSmoothTouch, 0);
  const tat = await doLac(CA['Dash liên tiếp']);
  const bat = await doLac(CA['Dash liên tiếp'], { 'Camera.DashSmoothTouch': 0.1 });
  assert.ok(bat.giat[0] < tat.giat[0] / 2, `giật ${bat.giat[0].toFixed(0)}, tắt là ${tat.giat[0].toFixed(0)}`);
  assert.ok(bat.lac > 5 && bat.lac <= 45, `lắc ${bat.lac.toFixed(0)} px`);
  const bay = await doLac(CA['bay qua lại'], { 'Camera.DashSmoothTouch': 0.1 });
  assert.ok(bay.lac < 0.5, `bay thường vẫn bám cứng, lắc ${bay.lac}`);
});

test('màn chạm: lệch về Scrapmaw trôi không quá 60 px/s, lúc vào trận lẫn lúc hết trận', async () => {
  const t = await thu(true);
  t.ctx.map = { scene: 'cinder' };
  const p = Object.assign(t.ctx.player, { x: 30, z: 12 });
  let cu = null, nhanh = 0;
  const chay = (boss, giay) => {
    t.ctx.boss = boss;
    for (let i = 0; i < giay * 50; i++) {
      t.step({});
      const s = t.ctx.camera.toScreen(p.x, p.z);
      if (cu && i > 0) nhanh = Math.max(nhanh, (Math.hypot(s.x - cu.x, s.y - cu.y) * PX) / DT);
      cu = s;
    }
    return Math.hypot(t.ctx.camera.x - p.x, t.ctx.camera.z - p.z);
  };
  t.ctx.camera.userSize = 5; // đứng yên cỡ khung, chỉ đo phần lệch
  gan(chay({ state: 'p1', x: p.x + 8, z: p.z - 8 }, 6), 4, 0.05, 'lệch đủ 4 u');
  chay({ state: 'p1', x: p.x - 8, z: p.z + 8 }, 6); // boss lao sang bên kia
  gan(chay({ state: 'dead' }, 6), 0, 0.05, 'hết trận về giữa');
  assert.ok(nhanh <= 60, `trôi ${nhanh.toFixed(0)} px/s`);
});

test('màn chạm: đánh Scrapmaw size 4,6, chân người nằm giữa hai dải, pha 2 quanh lõi lệch 1,5 u', async () => {
  const t = await thu(true);
  t.ctx.map = { scene: 'cinder' };
  const p = Object.assign(t.ctx.player, { x: 30, z: 12 });
  const boss = (dx, dz, them = {}) => { t.ctx.boss = { state: 'p1', x: p.x + dx, z: p.z + dz, core: { x: 30, z: 12 }, ...them }; t.bay(0, 0, 8); return t.ctx.camera; };
  const chan = () => t.ctx.camera.toScreen(p.x, p.z).y;
  gan(boss(8, 8).size, 4.6, 1e-3);
  gan(chan(), 1080 - 240, 0.5, 'boss phía trên màn: chân dừng trên dãy ô dụng cụ');
  boss(-8, -8);
  assert.ok(chan() >= 173 - 0.5, `boss phía dưới màn: chân sát mép trên ${chan()}`);
  const xa = (c) => Math.hypot(c.x - p.x, c.z - p.z);
  gan(xa(boss(8, -8)), 4, 0.05, 'lệch ngang đủ 4 u');
  gan(xa(boss(8, -8, { state: 'p2' })), 1.5, 0.05, 'pha 2 quanh lõi');
  gan(xa(boss(12, -12, { state: 'p2', core: { x: 40, z: 12 } })), 6, 0.05, 'pha 2 xa lõi lệch tối đa 6 u');
  gan(xa(boss(12, -12)), 4, 0.05, 'pha 1 giữ 4 u');
  // Lõi lộ thì quanh trụ cũng lệch đủ, hết lộ thì về 1,5 u. Cả hai chiều trôi không quá 60 px thật mỗi giây (190 px ảo).
  for (const [exposed, dich] of [[false, 1.5], [true, 6], [false, 1.5]]) {
    t.ctx.boss = { state: 'p2', x: p.x + 12, z: p.z - 12, core: { x: 30, z: 12 }, exposed };
    for (let i = 0; i < 300; i++) {
      const truoc = t.ctx.camera.toScreen(p.x, p.z);
      t.bay(0, 0, 0.02);
      const nay = t.ctx.camera.toScreen(p.x, p.z);
      if (i > 100 || dich !== 1.5) assert.ok(Math.hypot(nay.x - truoc.x, nay.y - truoc.y) <= 190 * 0.02 * 1.05, `lộ ${exposed}, bước ${i}: camera giật`);
    }
    gan(xa(t.ctx.camera), dich, 0.05, `pha 2 quanh lõi, lộ ${exposed}`);
  }
  // Trận vừa hết lúc đang kẹp chân: camera trả về từ từ, không nhảy trong một khung.
  boss(8, 8);
  t.ctx.boss = null;
  let truoc = chan();
  for (let i = 0; i < 100; i++) {
    t.bay(0, 0, 0.02);
    assert.ok(Math.abs(chan() - truoc) <= 4, `bước ${i}: chân nhảy ${Math.abs(chan() - truoc).toFixed(0)} px`);
    truoc = chan();
  }
});

test('rung màn: doiCanh xê cả cảnh đúng số px trên màn', () => {
  for (const yaw of [45, 30]) {
    const c = createCamera();
    c.yawDeg = yaw;
    const truoc = c.toScreen(3, 7);
    doiCanh(c, 9, -4);
    const sau = c.toScreen(3, 7);
    gan(sau.x - truoc.x, 9, 1e-6);
    gan(sau.y - truoc.y, -4, 1e-6);
  }
});

test('màn chạm: kéo Tether chỉ phóng khung, không kéo camera khỏi người', () => {
  const lech = (giuTam) => {
    const g = createGongSuc();
    const cam = createCamera({ size: 3.6 });
    const con = { id: 'c', x: 6, z: 0 }, pl = { x: 0, z: 0 };
    for (let i = 0; i < 100; i++) g.buoc(DT, { tia: { state: 'holding', progress: i / 100 }, con, pl });
    g.dat(cam, { pl, con, giuTam });
    return Math.hypot(cam.x, cam.z);
  };
  assert.ok(lech(false) > 1, 'máy tính vẫn kéo tâm');
  assert.ok(lech(true) < 0.1, `màn chạm lệch ${lech(true)} u`);
});

test('màn chạm: Cảng 5,4, máy tính giữ 6,5', async () => {
  const t = await thu(true);
  t.ctx.game = { where: 'port' };
  t.step({});
  assert.equal(t.ctx.camera.size, 5.4);
  assert.equal(portCamera(t.ctx.camera).size, 5.4);
});

test('cùng ván cùng phím ra kết quả như nhau ở hai size', async () => {
  const chay = async (cham) => {
    datManCham(cham);
    const w = await createWorld(DATA, { seed: 3 });
    for (let i = 0; i < 600; i++) w.step({ moveX: i < 400 ? 1 : 0, moveZ: i > 200 ? 0.5 : 0 });
    const { player: p, creatures } = w.ctx;
    return JSON.stringify([p.x, p.z, p.oxygen, (creatures ?? []).map((c) => [c.id, c.x, c.z])]);
  };
  assert.equal(await chay(true), await chay(false));
  datManCham(false);
});

test('màn chạm: Scrapmaw đáp xuống rồi mới lùi khung 4,6 ra 5,4 trong 2 giây, đánh lại về 4,6, máy tính giữ 6', async () => {
  const t = await thu(true);
  t.ctx.map = { scene: 'cinder' };
  const boss = (state) => { t.ctx.boss = state && { state, x: 30, z: 12, core: { x: 30, z: 12 } }; };
  Object.assign(t.ctx.player, { x: 30, z: 12 });
  const co = [];
  const chay = (giay) => { for (let i = 0; i < giay * 50; i++) { t.bay(0, 0, 0.02); co.push(t.ctx.camera.size); } return co.at(-1); };
  boss('p1');
  gan(chay(8), 4.6, 1e-3);
  co.length = 0;
  boss('transition');
  gan(chay(2), 4.6, 1e-3, 'đang rời tổ thì chưa lùi');
  boss('p2');
  gan(chay(1), 5.0, 0.01, 'nửa đường');
  gan(chay(1), 5.4, 1e-3, 'xong sau 2 giây');
  gan(chay(3), 5.4, 1e-3);
  assert.ok(co.every((s, i) => !i || (s >= co[i - 1] - 1e-9 && s - co[i - 1] < 0.013)), 'chỉ lùi ra, không giật');
  boss('p1'); // đánh lại
  gan(chay(3), 4.6, 1e-3);
  boss('p2');
  chay(3);
  co.length = 0;
  boss(null); // hết trận: thu về khung thường một mạch, không phóng ra lại
  gan(chay(6), 3.6, 1e-3);
  assert.ok(co.every((s, i) => !i || s <= co[i - 1] + 1e-9), 'chỉ thu vào');
  boss('p1');
  gan(chay(8), 4.6, 1e-3, 'trận sau bắt đầu ở khung pha 1');

  const pc = await thu(false);
  pc.ctx.map = { scene: 'cinder' };
  Object.assign(pc.ctx.player, { x: 30, z: 12 });
  pc.ctx.boss = { state: 'p2', x: 42, z: 0, core: { x: 30, z: 12 } };
  pc.bay(0, 0, 8);
  gan(pc.ctx.camera.size, 6, 1e-3);
  const lech = Math.hypot(pc.ctx.camera.x - 30, pc.ctx.camera.z - 12); // vùng chết 1 u của máy tính ăn bớt
  assert.ok(lech > 3 && lech <= 4.1, `máy tính giữ lệch tối đa 4 u, được ${lech.toFixed(2)}`);
});
