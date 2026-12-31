import { test, assert, docJson } from './khung.mjs';
import { createWorld } from '../src/core/world.mjs';
import { STEPS_PER_SECOND } from '../src/core/loop.mjs';
import * as game from '../src/game/index.mjs';
import { createChuyenCanh } from '../src/render/chuyen-canh.mjs';

const BUOC = STEPS_PER_SECOND;
async function moi() {
  const w = await createWorld(docJson('../ban-giao/greybox-web/greybox-map.json'), { seed: 3 });
  const { ctx } = w;
  const kho = game.khoBoNho();
  assert.equal(game.choiMoi(ctx, { seed: 3, kho }).ok, true);
  ctx.chuyenCanh = createChuyenCanh(ctx);
  const buoc = (giay, input = {}) => { for (let i = 0; i < Math.round(giay * BUOC); i++) w.step(input); };
  const ra = () => ctx.chuyenCanh.ra(() => assert.equal(game.xuatPhat(ctx).ok, true));
  // Về bằng cửa tròn: bay ra xa rồi đứng ở tâm cửa tới khi cửa nhận.
  const ve = () => {
    ctx.events.emit('player:teleport', { x: 14, z: 34.56 }); w.step({});
    ctx.events.emit('player:teleport', { x: 1.62, z: 34.56 });
    for (let i = 0; i < 90 && ctx.trip.state === 'flying'; i++) w.step({});
    assert.equal(ctx.trip.state, 'extracted');
  };
  return { w, ctx, kho, buoc, ra, ve, cc: ctx.chuyenCanh };
}

test('ra ngoài: chuyến mở lúc màn phủ sáng, người ở lòng giếng, Oxy chỉ tính từ giây 2,1', async () => {
  const { ctx, cc, buoc, ra } = await moi();
  ra();
  buoc(1);
  assert.equal(ctx.game.where, 'station', 'trước lớp sáng chưa mở chuyến');
  buoc(1);
  assert.deepEqual([ctx.game.where, ctx.trip.state, ctx.player.x, ctx.player.z], ['trip', 'ready', 1.62, 34.56]);
  assert.ok(cc.dung() && ctx.cua.chim > 0, 'đang trồi lên, mô phỏng đứng');
  buoc(0.3);
  assert.equal(ctx.trip.state, 'flying');
  assert.ok(ctx.trip.steps <= STEPS_PER_SECOND / 4, `Oxy tính trước giây 2,1: ${ctx.trip.steps} bước`);
  buoc(0.5);
  assert.deepEqual([cc.dang(), ctx.cua.chim], [null, 0]);
  buoc(0.5);
  assert.equal(ctx.cua.phan, 0, 'người còn đứng sát cửa thì cửa đóng, không mở lại');
  ctx.events.emit('player:teleport', { x: 1.62, z: 40 });
  buoc(1);
  assert.equal(ctx.cua.phan, 1, 'đi xa quá 3 u thì cửa theo luật cũ');
});

test('bỏ qua: bấm lúc đầu cảnh là nhảy tới lúc lái được, chuyến mở đúng một lần', async () => {
  const { w, ctx, cc, buoc, ra } = await moi();
  let mo = 0;
  const tieng = [];
  ctx.events.on('game:launch', () => mo++);
  ctx.events.on('canh:tieng', ({ id }) => tieng.push(id));
  ctx.events.on('canh:ngat', () => tieng.push('ngắt'));
  ra();
  ra(); // bấm đúp nút
  buoc(0.3);
  w.step({ dash: true });
  buoc(0.1);
  assert.deepEqual([cc.dang(), mo, ctx.game.where, ctx.trip.state], [null, 1, 'trip', 'flying']);
  assert.deepEqual(tieng, ['SFX_Pod_Lock', 'ngắt'], 'bỏ qua thì tiếng tắt theo, cảnh không phát tiếng cửa tròn');
});

test('về trạm: đồ chốt và lưu trước khi cảnh chạy, tắt giữa cảnh không mất, không nhân đôi', async () => {
  const { ctx, kho, cc, buoc, ra, ve } = await moi();
  ra(); buoc(3);
  ctx.cargo.items = { ...ctx.cargo.items, 'MAT-101': 3 };
  ve();
  assert.equal(cc.dang(), 've');
  const luu = JSON.parse(kho.doc());
  assert.deepEqual([luu.where, luu.lastResult?.tripIndex], ['station', 1]);
  assert.ok(cc.conNgoai(), 'màn còn chiếu bến');
  buoc(2.5);
  assert.equal(cc.dang(), null);
  assert.deepEqual(JSON.parse(kho.doc()).storage, luu.storage);
});

test('lần thứ tư trong một ván rút còn 1 giây, giảm chuyển động 0,6 giây, công cụ đo tắt thì đi thẳng', async () => {
  const { w, ctx, cc, buoc, ra, ve } = await moi();
  const giayToiLucLai = () => { let n = 0; ra(); while (cc.dung() && n < 300) { w.step({}); n++; } return n / BUOC; };
  const ds = [];
  for (let i = 0; i < 4; i++) {
    ds.push(giayToiLucLai());
    buoc(1);
    cc.tat = true; // về bằng đường tắt
    ve();
    assert.equal(cc.dang(), null);
    cc.tat = false;
    ctx.game.phase = 'morning';
  }
  assert.ok(Math.abs(ds[0] - 2.1) < 0.05 && Math.abs(ds[3] - 1) < 0.05, ds.join(' '));
  ctx.chuyenCanh = createChuyenCanh(ctx, { giam: () => true });
  ctx.chuyenCanh.ra(() => game.xuatPhat(ctx));
  let n = 0;
  while (ctx.chuyenCanh.dang() && n < 300) { w.step({}); n++; }
  assert.ok(Math.abs(n / BUOC - 0.6) < 0.05, `giảm chuyển động ${n / BUOC}`);
});

test('nắp trần Cửa khí: cắt đúng một khung cả khi gói điện thoại thu nhỏ hình', async () => {
  const { veTrongNap } = await import('../src/render/chuyen-canh.mjs');
  for (const [width, height] of [[1504, 798], [752, 399]]) {
    const cat = [];
    const img = { width, height };
    const g = new Proxy({ globalAlpha: 1 }, { get: (o, k) => (k in o ? o[k] : (...a) => { if (k === 'drawImage' && a.length === 9) cat.push(a.slice(1, 5)); }), set: () => true });
    const cam = { scale: () => 1, toScreen: () => ({ x: 0, y: 0 }) };
    veTrongNap(g, cam, { nap: 1, mo: 5 / 11, hoi: 0, cao: 0, den: 0, t: 0 }, (ten) => (ten === 'nap' ? img : null), () => {});
    assert.deepEqual(cat, [[width / 4, height / 3, width / 4, height / 3]]);
  }
});
