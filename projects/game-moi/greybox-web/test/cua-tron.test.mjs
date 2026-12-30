// GD-208: cửa tròn dưới sàn bến và đèn dẫn.
import { test, assert } from './khung.mjs';
import { buocCua, cuaMoi, choCua } from '../src/player/cua-tron.mjs';
import { denDan, denSang } from '../src/render/cua-tron.mjs';
import { dauVe } from '../src/render/dau-ve.mjs';
import { readFileSync } from 'node:fs';
import { dungBang } from '../src/params/index.mjs';
import { createWorld } from '../src/core/world.mjs';
import * as game from '../src/game/index.mjs';
import { datRong, RONG_CHUAN } from '../src/core/camera.mjs';
import { datManCham } from '../src/data/cai-dat.mjs';

const doc = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url), 'utf8').replace(/^\uFEFF/, ''));
const { so } = dungBang(doc('../../ban-giao/greybox-web/greybox-map.json'));
const DT = 1 / 60;
const HANG = { minX: -6, maxX: 0, minZ: -48, maxZ: 144 };
const ctxMau = () => ({ params: so, map: { corridor: HANG, spawn: { x: 0, z: 36 } }, player: { x: 20, z: 34.56, vx: 0, vz: 0 } });
const D = { x: 1.62, z: 34.56 };
const dat = (ctx, xa, v = 0) => Object.assign(ctx.player, { x: D.x + xa, z: D.z, vx: -v, vz: 0 });
/** Chạy n giây, trả true nếu cửa nhận người ở bước nào đó. */
const chay = (ctx, c, giay, duocVe = true) => { let ve = false; for (let i = 0; i < Math.round(giay / DT); i++) ve = buocCua(ctx, c, DT, duocVe) || ve; return ve; };

test('mở trong 7 u, giữ tới 9 u, ra khỏi thì khép, mỗi chiều 0,6 giây', () => {
  const ctx = ctxMau(), c = cuaMoi();
  assert.deepEqual(choCua(ctx), D);
  dat(ctx, 7.5); chay(ctx, c, 1); assert.equal(c.phan, 0);
  dat(ctx, 6.9); chay(ctx, c, 0.3); assert.ok(c.phan > 0.4 && c.phan < 0.6, `${c.phan}`);
  chay(ctx, c, 0.4); assert.equal(c.phan, 1);
  dat(ctx, 8.5); chay(ctx, c, 1); assert.equal(c.phan, 1, '7 tới 9 u vẫn mở');
  dat(ctx, 9.1); chay(ctx, c, 0.7); assert.equal(c.phan, 0);
});

test('vào tâm quá 0,4 giây thì về, bay ngang hết tốc qua giữa tâm không bị hút', () => {
  const ctx = ctxMau(), c = cuaMoi();
  dat(ctx, 5); chay(ctx, c, 0.1);
  for (const v of [4.8, 5.2, 15]) { // thruster hai bậc và Dash
    for (let x = 4; x > -4; x -= v * DT) { dat(ctx, x, v); assert.equal(buocCua(ctx, c, DT, true), false, `bay ${v} u/s bị hút ở ${x}`); }
  }
  dat(ctx, 1.1); assert.equal(chay(ctx, c, 0.35), false); assert.equal(chay(ctx, c, 0.1), true);
  dat(ctx, 1.3); c.giu = 0; assert.equal(chay(ctx, c, 1), false, 'ngoài 1,2 u');
  dat(ctx, 0); assert.equal(chay(ctx, c, 1, false), false, 'đang kéo đồ hay ngạt thì không nhận');
});

test('vừa ra khỏi trạm thì chưa nhận lại cho tới khi xa quá 3 u', () => {
  const ctx = ctxMau(), c = cuaMoi();
  dat(ctx, 0); assert.equal(chay(ctx, c, 2), false);
  dat(ctx, 2.9); chay(ctx, c, 0.1); dat(ctx, 0); assert.equal(chay(ctx, c, 2), false);
  dat(ctx, 3.1); chay(ctx, c, 0.1); dat(ctx, 0); assert.equal(chay(ctx, c, 0.6), true);
});

test('màn chạm nhích khung: đang về trong 8 u, ra khỏi 9 u thì trả, đầu chuyến chưa nhích', () => {
  const ctx = ctxMau(), c = cuaMoi();
  dat(ctx, 2); chay(ctx, c, 1); assert.equal(c.nghieng, 0);
  dat(ctx, 12); chay(ctx, c, 0.1); dat(ctx, 7.9); chay(ctx, c, 0.7); assert.equal(c.nghieng, 1);
  dat(ctx, 8.8); chay(ctx, c, 1); assert.equal(c.nghieng, 1);
  dat(ctx, 9.2); chay(ctx, c, 0.7); assert.equal(c.nghieng, 0);
});

test('nơi không có bến thì không có cửa; dấu chỉ đường về tắt khi còn 6 u', () => {
  const ctx = ctxMau();
  assert.equal(choCua({ ...ctx, map: { corridor: null } }), null);
  Object.assign(ctx, { game: { where: 'trip' }, trip: { state: 'flying', beaconsFound: [] }, gear: { beam: { state: 'idle' } } });
  Object.assign(ctx.player, { oxygen: 40, oxygenMax: 100, mode: 'flying' });
  dat(ctx, 6.1); assert.deepEqual([dauVe(ctx).x, dauVe(ctx).z], [D.x, D.z]);
  dat(ctx, 5.9); assert.equal(dauVe(ctx), null);
});

test('đèn dẫn: cách 3 u, không đè lên cửa, sàn bến dùng đèn chìm, sóng chạy về cửa', () => {
  const ds = denDan(ctxMau().map, so['ExtractionProfile.GuideLampSpacing'], D);
  const mep = ds.filter((d) => d.x === -5.6);
  assert.ok(mep.every((d, i) => !i || d.z - mep[i - 1].z === 3) && mep.every((d) => !d.san));
  assert.ok(ds.every((d) => Math.hypot(d.x - D.x, d.z - D.z) >= 2.6));
  assert.ok(ds.some((d) => d.san));
  // Đỉnh sóng ở cách cửa 6 u rồi 0,1 giây sau ở cách 5,1 u.
  const sang = (xa, t) => denSang(D.z + xa, D.z, t, 9, 6, false);
  assert.ok(sang(6.1, 0) && !sang(5.9, 0) && sang(5.2, 0.1));
  assert.ok(denSang(D.z + 5.9, D.z, 0, 9, 6, true), 'giảm chuyển động thì sáng đều');
});

test('hình kỹ đã ráp: lớp tranh bến phải tắt và đổi tìm theo tên đều có thật, mảnh cửa đủ, phao trắng rời bảng', () => {
  const khong = (t) => t.replace(/\|\d+\|/, '|');
  const goc = Object.keys(doc('../anh/canh/BEN-EMBER.json').images);
  const tron = doc('../../../../art/C/45-cong-tram/xuat/tron.json');
  for (const t of [...tron.bo, ...Object.keys(tron.thay)]) assert.ok(goc.some((g) => khong(g) === khong(t)), `tranh bến thiếu lớp ${t}`);
  const bang = doc('../anh/bang-anh.json');
  const canh = bang.use['canh:wake'];
  for (const t of tron.bo) assert.ok(!canh.some((n) => khong(n) === khong(t)), `còn lớp ${t}`);
  assert.deepEqual(canh.map((n) => bang.images[n].file).filter((f) => f.startsWith('cua/')).sort(), Object.values(tron.thay).map((f) => `cua/${f}`).sort());
  assert.equal(bang.images['ENV-16_a'], undefined);
  for (const k of [...Object.keys(tron.lop), 'canh']) assert.ok(bang.images[`cua:${k}`]?.px, k);
  assert.deepEqual(bang.images['cua:canh'].dai, [tron.canh.cot, tron.canh.so]);
  assert.deepEqual(bang.images['cua:canh'].px.map((v, i) => v / [4, 3][i]), tron.canh.khung);
  for (const k of ['chim-sang', 'chim-tat', 'kep-sang', 'kep-tat']) assert.ok(bang.images[`den:${k}`], k);
});

test('người thử bay về trên map thật: bay ngang qua cửa không về, thả tay ở cửa thì về trạm, mỗi chỗ móc gọi một lần', async () => {
  const w = await createWorld(doc('../../ban-giao/greybox-web/greybox-map.json'), { seed: 3 });
  const { ctx } = w;
  const dem = { chim: 0, troi: 0 };
  ctx.events.on('cua:chim', () => dem.chim++);
  ctx.events.on('cua:troi', () => dem.troi++);
  const xuat = () => { assert.equal(game.xuatPhat(ctx).ok, true); w.step({}); Object.assign(ctx.player, { x: 14, z: D.z, vx: 0, vz: 0 }); };
  assert.equal(game.choiMoi(ctx, { seed: 3, kho: game.khoBoNho() }).ok, true);
  xuat();
  for (let i = 0; i < 400 && ctx.player.x > -3; i++) w.step({ moveX: -1, moveZ: 0 });
  assert.equal(ctx.trip.state, 'flying', 'bay ngang hết tốc qua giữa cửa');
  Object.assign(ctx.player, { x: 14, z: D.z, vx: 0, vz: 0 });
  for (let i = 0; i < 400 && ctx.player.x > D.x + 1; i++) w.step({ moveX: -1, moveZ: 0 });
  for (let i = 0; i < 120 && ctx.trip.state === 'flying'; i++) w.step({});
  assert.deepEqual([ctx.trip.state, ctx.trip.exitKind, ctx.game.where, dem.chim, dem.troi], ['extracted', 'corridor', 'station', 1, 1]);
});

const theThu = async () => {
  const w = await createWorld(doc('../../ban-giao/greybox-web/greybox-map.json'));
  assert.equal(game.choiMoi(w.ctx, { seed: 3, kho: game.khoBoNho() }).ok, true);
  return w;
};
/** Đầu một chuyến, người đã rời cửa đủ xa để cửa nhận lại, rồi đặt tại (x, z). */
const tuCho = (w, x, z) => {
  if (w.ctx.game.where !== 'trip') assert.equal(game.xuatPhat(w.ctx).ok, true);
  w.step({});
  Object.assign(w.ctx.player, { x: 14, z: D.z, vx: 0, vz: 0 }); w.step({});
  Object.assign(w.ctx.player, { x, z, vx: 0, vz: 0 });
};

test('đẩy hết cần vào cửa rồi thả tay: tám hướng, thả ở mọi quãng gần tâm đều về được', async () => {
  const hut = [];
  for (let h = 0; h < 8; h++) for (const tha of [1.2, 0.8, 0.4, 0.1]) {
    const w = await theThu(), [dx, dz] = [Math.cos((h * Math.PI) / 4), Math.sin((h * Math.PI) / 4)];
    tuCho(w, D.x + 5 * dx, D.z + 5 * dz);
    const p = w.ctx.player, con = () => (p.x - D.x) * dx + (p.z - D.z) * dz;
    for (let i = 0; i < 300 && con() > tha; i++) w.step({ moveX: -dx, moveZ: -dz });
    let gan = Math.hypot(p.x - D.x, p.z - D.z);
    for (let i = 0; i < 180 && w.ctx.trip.state === 'flying'; i++) w.step({});
    if (w.ctx.trip.state === 'flying') hut.push(`hướng ${h * 45}° thả ${tha}: lúc thả cách ${gan.toFixed(2)}, dừng cách ${Math.hypot(p.x - D.x, p.z - D.z).toFixed(2)} u`);
  }
  assert.deepEqual(hut, []);
});

test('nút Về trạm không bị ngưỡng tốc độ chặn', async () => {
  const w = await theThu();
  tuCho(w, -3, D.z);
  Object.assign(w.ctx.player, { vx: 0, vz: 5 });
  w.step({ moveZ: 1, interact: true });
  assert.deepEqual([w.ctx.trip.state, w.ctx.trip.exitKind], ['extracted', 'corridor']);
});

// Khung các ô HUD quanh cửa ở 750 x 260 (px CSS), đo từ DOM của bản chạy. Bố cục HUD đổi thì đo lại.
const O_HUD = { oxy: [33, 6, 238, 45], met: [248, 7, 340, 43], binh: [354, 4, 402, 52], dung: [588, 8, 636, 56], map: [644, 5, 738, 72],
  veTramIcon: [510, 60, 558, 108], dash: [530, 124, 594, 180], oDungCu: [226, 190, 458, 240], kg: [466, 176, 526, 236] };

test('màn chạm 750 x 260: đứng cách tâm 3 u bốn phía, không ô nào đè quá một phần tư miệng giếng, người trong dải trống', async () => {
  datManCham(true); datRong(Math.round((750 * 1080) / 260));
  try {
    for (const [ten, dx, dz] of [['bắc', 0, 3], ['nam', 0, -3], ['đông', 3, 0], ['tây', -3, 0]]) {
      const w = await theThu();
      tuCho(w, D.x + dx, D.z + dz);
      for (let i = 0; i < 200; i++) w.step({});
      const cam = w.ctx.camera, k = 260 / 1080, q = cam.toScreen(D.x, D.z), p = cam.toScreen(w.ctx.player.x, w.ctx.player.z);
      const rx = 1.75 * 108 * cam.scale() * k, ry = rx * cam.proj().squash;
      let n = 0, che = 0;
      for (let i = -20; i <= 20; i++) for (let j = -20; j <= 20; j++) {
        if (i * i + j * j > 400) continue;
        const x = q.x * k + (i / 20) * rx, y = q.y * k + (j / 20) * ry;
        n++;
        if (Object.values(O_HUD).some(([a, b, c, d]) => x >= a && x <= c && y >= b && y <= d)) che++;
      }
      assert.ok(che / n <= 0.25, `phía ${ten}: che ${(che / n).toFixed(2)}, tâm giếng ${(q.x * k).toFixed(0)},${(q.y * k).toFixed(0)}`);
      assert.ok(p.y >= 359 && p.y <= 715, `phía ${ten}: chân người y ${p.y.toFixed(0)}`);
    }
  } finally { datManCham(false); datRong(RONG_CHUAN); }
});
