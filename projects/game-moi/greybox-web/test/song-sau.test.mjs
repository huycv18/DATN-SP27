import { test, assert, duLieu6x4 } from './khung.mjs';
import { createSongSau, roSau, phanCon, laHo, laTau, TRAN_CON } from '../src/render/song-sau.mjs';
import { createCamera, DEFAULT_PROJECTION as P } from '../src/core/camera.mjs';

const W = 1920, H = 1080, DT = 0.1;
const CUA = { id: 'cinder-enter', to: 'cinder', minX: 4, maxX: 6, minZ: 4, maxZ: 6 };

function do_({ muc = 'vua', calm = false, game = null, pl = { x: 0, z: 0 }, creatures = [], ho = () => true } = {}) {
  const nghe = {};
  const ctx = {
    map: { scene: 'wake', portals: [CUA] }, player: pl, creatures, game, tow: {},
    events: { on: (t, f) => (nghe[t] ??= []).push(f), emit: (t, d) => (nghe[t] ?? []).forEach((f) => f(d)) },
  };
  const cam = createCamera();
  const anh = [];
  let cho = [0, 0];
  const g = {
    globalAlpha: 1,
    translate: (x, y) => { cho = [cho[0] + x, cho[1] + y]; }, scale: () => {},
    drawImage: (c, x, y, w, h) => anh.push({ x: x + cho[0] + w / 2, y: y + cho[1] + h / 2, a: g.globalAlpha, loai: c.loai }),
  };
  const sau = createSongSau({
    ctx, calm: () => calm, muc: () => muc, findImage: () => true, ho,
    bong: ({ contentId, w }) => ({ canvas: { loai: contentId }, ox: w * 54 + 16, oy: w * 27 + 16, w: w * 108 + 32, h: w * 54 + 32 }),
  });
  let t = 0;
  const chay = (giay, moi = () => {}) => {
    for (let i = 0; i < giay / DT; i++) {
      t += DT;
      anh.length = 0; cho = [0, 0];
      for (const lop of ['L3', 'L2', 'L0']) sau.ve(g, cam, lop, t, W, H);
      moi();
    }
  };
  return { ctx, cam, sau, anh, chay };
}

const soCon = (sau) => sau.dan.reduce((n, d) => n + d.con.length, 0);

test('hạn mức: tối đa 24 con, Nhẹ máy một phần ba, Giảm chuyển động một nửa, đúng nhịp từng lớp', () => {
  assert.equal(TRAN_CON, 24);
  for (const [them, tran] of [[{}, 24], [{ muc: 'nhe' }, 8], [{ calm: true }, 12], [{ muc: 'nhe', calm: true }, 8]]) {
    const d = do_({ ...them, pl: { x: 100, z: 100 } });
    let dinh = 0;
    const sinh = { L2: new Set(), L3: new Set(), L0: new Set() };
    d.chay(600, () => {
      dinh = Math.max(dinh, soCon(d.sau));
      for (const x of d.sau.dan) sinh[x.lop].add(x.sinh);
      assert.ok(d.sau.dan.filter((x) => x.lop === 'L2').length <= 2);
    });
    assert.ok(dinh <= tran && dinh >= tran / 4, `đỉnh ${dinh}, trần ${tran}`);
    for (const [lop, it] of [['L2', 5], ['L3', 15], ['L0', 20]]) {
      const ds = [...sinh[lop]].sort((a, b) => a - b);
      // Bóng L3 lẻ loi, to và chậm: Giảm chuyển động thì một con trôi hơn hai phút.
      assert.ok(ds.length > (lop === 'L3' ? 3 : 5), `${lop} chỉ sinh ${ds.length} đàn trong 10 phút`);
      for (let i = 1; i < ds.length; i++) assert.ok(ds[i] - ds[i - 1] >= it - 0.2, `${lop} cách ${ds[i] - ds[i - 1]} giây`);
    }
    assert.ok(d.sau.byte < 6 * 1024 * 1024, `${d.sau.byte} byte`);
  }
  assert.equal(phanCon('nhe', true), 1 / 3);
});

test('gần con thật hoặc vùng báo đòn dưới 4 u trên màn thì mờ hẳn', () => {
  const u = 108;
  assert.equal(roSau(0, 0, [], u), 1);
  assert.equal(roSau(3.9 * u, 0, [{ x: 0, y: 0, r: 0 }], u), 0);
  assert.equal(roSau(5 * u, 0, [{ x: 0, y: 0, r: 0 }], u), 1);
  assert.equal(roSau(6 * u, 0, [{ x: 0, y: 0, r: 2.5 * u }], u), 0);
  const d = do_();
  d.chay(12);
  assert.ok(d.anh.length > 0, 'chưa thấy con nào');
  // đặt con thật khắp màn: không con nào được vẽ
  for (let x = -12; x <= 12; x += 3) for (let z = -12; z <= 12; z += 3) d.ctx.creatures.push({ x, z, radius: 0.3 });
  d.chay(DT);
  assert.equal(d.anh.length, 0);
});

test('đang giữ Tether hoặc kéo buồng thì không sinh đàn mới', () => {
  const a = do_();
  a.chay(DT);
  a.ctx.events.emit('creature:held', { id: 'x', held: true });
  a.chay(60);
  assert.equal(a.sau.dan.length, 0);
  const b = do_();
  b.chay(DT);
  b.ctx.tow.attachedId = 'P1';
  b.chay(60);
  assert.equal(b.sau.dan.length, 0);
});

test('vòng cửa khí ngăn đàn mới, đàn cũ bay hết và bóng Scrapmaw vẫn lướt', () => {
  const d = do_();
  Object.assign(d.ctx.map, { spawn: { x: 0, z: 0 }, banKinhCuaKhi: 18, rim: { vien: [] } });
  const dan = () => d.sau.dan.filter((x) => x.loai !== 'BS-1');
  d.chay(5);
  assert.equal(dan().length, 0);
  assert.ok(d.sau.dan.some((x) => x.loai === 'BS-1'));
  d.ctx.player.x = d.ctx.map.banKinhCuaKhi;
  d.chay(DT);
  const cu = dan();
  assert.ok(cu.length > 0);
  d.ctx.player.x--;
  d.chay(DT);
  assert.deepEqual(dan(), cu);
  d.chay(180, () => assert.ok(dan().every((x) => cu.includes(x))));
  assert.equal(dan().length, 0);
});

test('bóng Scrapmaw: gần cửa Cinder, một lần mỗi chuyến, hạ rồi thì thôi', () => {
  const dem = (d, giay) => { const s = new Set(); d.chay(giay, () => d.sau.dan.filter((x) => x.loai === 'BS-1').forEach((x) => s.add(x.sinh))); return s.size; };
  assert.equal(dem(do_({ pl: { x: 0, z: 0 } }), 120), 1);
  assert.equal(dem(do_({ pl: { x: 100, z: 100 } }), 60), 0);
  assert.equal(dem(do_({ game: { flags: { bossDown: true } } }), 60), 0);
  const d = do_();
  dem(d, 60);
  d.ctx.map = { scene: 'wake', portals: [CUA] }; // chuyến mới
  assert.equal(dem(d, 60), 1);
});

test('Dash ngay trên đàn L2 thì đàn tản rồi tụ, Giảm chuyển động thì không', () => {
  for (const calm of [false, true]) {
    const d = do_({ calm, pl: { x: 100, z: 100 } });
    d.chay(3);
    const dan = d.sau.dan.find((x) => x.lop === 'L2');
    const giua = () => d.anh.filter((v) => v.loai === 'DL-G01');
    d.chay(6);
    const truoc = giua()[0];
    const w = d.cam.toWorld(truoc.x, truoc.y);
    Object.assign(d.ctx.player, w);
    d.ctx.events.emit('player:dash', {});
    d.chay(DT);
    assert.equal(dan.tan > 0, !calm);
  }
});

test('chỉ sinh đàn khi đường bơi cắt qua chỗ hở, kín thì không, hở nửa nào thì đi nửa đó', () => {
  const kin = do_({ pl: { x: 100, z: 100 }, ho: () => false });
  kin.chay(60);
  assert.equal(kin.sau.dan.filter((d) => d.lop !== 'L0').length, 0);
  const nua = do_({ pl: { x: 100, z: 100 }, ho: (x, y) => y > H / 2 });
  nua.chay(60);
  const sau = nua.sau.dan.filter((d) => d.lop !== 'L0');
  assert.ok(sau.length > 0 && sau.every((d) => d.doc > -0.6), JSON.stringify(sau.map((d) => d.doc)));
});

test('mặt nạ vùng hở: bit 1 là kín, ngoài mặt nạ là hở', () => {
  const ho = { x0: 0, y0: 0, o: 10, cot: 4, hang: 2, bit: btoa(String.fromCharCode(0b00100001)), tau: btoa(String.fromCharCode(0b00000010)) }; // ô (0,0) và (1,1) kín, ô (1,0) có tàu lớn
  assert.deepEqual([[15, 5], [25, 5], [-5, 5]].map(([x, y]) => laTau(x, y, ho)), [true, false, false]);
  assert.deepEqual([[5, 5], [15, 5], [15, 15], [-5, 5], [45, 5]].map(([x, y]) => laHo(x, y, ho)), [false, true, false, true, true]);
  assert.equal(laHo(P.X(0, 36), P.Y(0, 36)), false, 'mặt nạ thật: chỗ xuất phát ở bến là sàn');
  assert.equal(laHo(P.X(25, -7), P.Y(25, -7)), true, 'mặt nạ thật: ngoài bến là khoảng không');
});

test('chuyến mới mở lại từ đầu dù map vẫn là một object: đàn đầu đậm, bóng Scrapmaw lướt lại', () => {
  const d = do_();
  const dau = () => d.sau.dan.filter((x) => x.dam).length;
  d.chay(5);
  assert.equal(dau(), 1);
  assert.ok(d.sau.dan.some((x) => x.loai === 'BS-1'));
  d.chay(120);
  assert.equal(dau(), 0);
  d.ctx.events.emit('trip:start', {});
  d.chay(5);
  assert.equal(dau(), 1);
  assert.ok(d.sau.dan.some((x) => x.loai === 'BS-1'));
});

test('ngoài trạm mới có, trong Cinder không vẽ gì', () => {
  const d = do_();
  d.ctx.map = { scene: 'cinder' };
  d.chay(60);
  assert.equal(d.anh.length, 0);
});

test('20 seed: mô phỏng y hệt khi vẽ và không vẽ sinh vật lớp sâu', async () => {
  const { loadModules, createWorld } = await import('../src/core/index.mjs');
  const map = duLieu6x4();
  const chay = async (seed, ve) => {
    const world = await createWorld(structuredClone(map), { seed, modules: await loadModules(['params', 'map', 'hazard', 'player']) });
    const sau = ve && createSongSau({ ctx: world.ctx, calm: () => false, ho: () => true, findImage: () => true, bong: () => ({ canvas: {}, ox: 0, oy: 0, w: 1, h: 1 }) });
    const g = { translate() {}, scale() {}, drawImage() {} };
    for (let i = 0; i < 240; i++) {
      world.step({ moveX: 0.707, moveZ: -0.707, dash: i === 40 });
      if (ve) for (const lop of ['L3', 'L2', 'L0']) sau.ve(g, world.ctx.camera, lop, i / 60, W, H);
    }
    if (ve) assert.ok(sau.dan.length > 0, 'vẽ mà không sinh đàn nào');
    const p = world.ctx.player;
    return JSON.stringify([p.x, p.z, p.vx, p.vz, p.oxygen, world.ctx.tick, world.ctx.rng.next(), world.ctx.creatures]);
  };
  for (let seed = 1; seed <= 20; seed++) assert.equal(await chay(seed, true), await chay(seed, false), `seed ${seed}`);
});
