// HUD-10, HUD-14 và phản hồi trên Scrapmaw (src/render/nhac.mjs) của Dev 3.
import { test, assert, busGia } from './khung.mjs';
import { createNhac, createBossFeedback, moHinhNhac, tachPhim } from '../src/render/nhac.mjs';
import { createCamera } from '../src/core/camera.mjs';

const player = (more) => ({ x: 10, z: 10, oxygen: 200, oxygenMax: 330, bottles: 0, hold: null, prompt: null, ...more });
const world = (more = {}) => ({
  tick: 100, params: {}, events: busGia(), game: null, trip: { state: 'flying', cargoKg: 0 }, player: player(),
  map: { scene: 'wake', nodes: [{ id: 'N1', x: 14, z: 11, contentId: 'RES-1', holdSeconds: 0 }], beacons: [], doors: [], portals: [] },
  creatures: [], boss: null, ...more,
});

test('tachPhim: tách phím và động từ, lời báo lý do thì không có phím', () => {
  assert.deepEqual(tachPhim('E  Nhặt'), { key: 'E', hold: false, text: 'Nhặt' });
  assert.deepEqual(tachPhim('Giữ F  Gọi Recall Beacon'), { key: 'F', hold: true, text: 'Gọi Recall Beacon' });
  assert.deepEqual(tachPhim('Cần dụng cụ tốt hơn'), { key: null, hold: false, text: 'Cần dụng cụ tốt hơn' });
  assert.equal(tachPhim(null), null);
});

test('lời nhắc ở trên đầu người, riêng đầy kg, khóa, bắt tay thì ở trên vật', () => {
  const ctx = world();
  assert.equal(moHinhNhac(ctx), null);
  ctx.player.prompt = { type: 'node', targetId: 'N1' };
  let v = moHinhNhac(ctx).nhac;
  assert.deepEqual([v.key, v.text, v.x, v.z, v.onObject], ['E', 'Nhặt', 10, 10, false]);
  ctx.player.prompt = { type: 'full', targetId: 'N1' };
  v = moHinhNhac(ctx).nhac;
  assert.deepEqual([v.key, v.text, v.x, v.z, v.onObject], [null, 'Đầy kg', 14, 11, true]);
  ctx.creatures = [{ id: 'C1', speciesId: 'DL-G01', x: 8, z: 9, radius: 0.4 }];
  ctx.player.prompt = { type: 'hand', targetId: 'C1' };
  v = moHinhNhac(ctx).nhac;
  assert.deepEqual([v.hold, v.text, v.x, v.onObject], [true, 'Bắt bằng tay', 8, true]);
  ctx.player.prompt = { type: 'locked', targetId: 'khong-co', text: 'Cần Plasma Drill để mở' };
  v = moHinhNhac(ctx).nhac;
  assert.deepEqual([v.text, v.x, v.onObject], ['Cần Plasma Drill để mở', 10, false]);
});

test('đang giữ thì chỉ có vòng, kèm tên thao tác và tiến độ. Ngoài chuyến bay thì không vẽ gì', () => {
  const ctx = world({ player: player({ hold: { type: 'cache', progress: 0.4 }, prompt: { type: 'cache', targetId: 'O1' } }) });
  assert.deepEqual(moHinhNhac(ctx), { giu: { text: 'Đang lấy Oxy', progress: 0.4, x: 10, z: 10 } });
  ctx.trip.state = 'extracted';
  assert.equal(moHinhNhac(ctx), null);
  ctx.trip.state = 'flying';
  ctx.game = { where: 'port' };
  assert.equal(moHinhNhac(ctx), null);
});

const arena = () => {
  const body = { id: 'BS-1', x: 50, z: 50, hp: 200, maxHp: 200, radius: 1 };
  const anchor = (n) => ({ id: `BS-1:A${n}`, x: 45 + n * 3, z: 46, hp: 90, maxHp: 90, radius: 0.6 });
  const list = [anchor(1), anchor(2)];
  const ctx = world({
    creatures: [body, ...list],
    boss: { id: 'BS-1', state: 'p1', x: 50, z: 50, radius: 1, exposed: false, anchors: list.map((a, i) => ({ id: `A${i + 1}`, x: a.x, z: a.z, broken: false })) },
  });
  ctx.map.scene = 'cinder';
  return { ctx, body, list };
};
const step = (update, ctx, ticks = 1) => { ctx.tick += ticks; return update(ctx); };
const kinds = (v) => v.fx.map((f) => f.kind).sort();

test('neo: mất máu thì báo mất máu và nứt theo ba nấc, trúng mà không mất máu thì dội tia, vỡ thì văng mảnh và giật lùi', () => {
  const { ctx, list } = arena();
  const update = createBossFeedback();
  assert.deepEqual(kinds(step(update, ctx)), []);
  list[0].hp = 80;
  ctx.events.emit('creature:damage', { id: list[0].id });
  let v = step(update, ctx);
  assert.deepEqual(kinds(v), ['crack'], 'sang nấc nứt mới');
  assert.deepEqual(v.anchors.map((a) => a.stage), [1, 0]);
  for (const [hp, stage, viec] of [[60, 1, 'hurt'], [59, 2, 'crack'], [30, 2, 'hurt'], [29, 3, 'crack']]) {
    list[0].hp = hp;
    v = step(update, ctx);
    assert.deepEqual([v.anchors[0].stage, kinds(v)], [stage, [viec]], `hp ${hp}`);
  }
  step(update, ctx, 100);
  ctx.events.emit('creature:damage', { id: list[1].id });
  v = step(update, ctx);
  assert.deepEqual(kinds(v), ['deflect']);
  step(update, ctx, 100);
  ctx.boss.anchors[0].broken = true;
  ctx.creatures.splice(1, 1);
  v = step(update, ctx);
  assert.deepEqual(kinds(v), ['break', 'recoil']);
  assert.deepEqual(kinds(step(update, ctx, 100)), []);
});

test('lõi đóng thì đạn dội, lõi mở và trúng thì lóe. Hạ, bỏ trận hồi neo, ra khỏi phòng thì quên', () => {
  const { ctx, body } = arena();
  const update = createBossFeedback();
  step(update, ctx);
  ctx.boss.state = 'p2';
  ctx.events.emit('creature:damage', { id: 'BS-1' });
  let v = step(update, ctx);
  assert.deepEqual([v.core.open, kinds(v)], [false, ['deflect']]);
  step(update, ctx, 100);
  ctx.boss.exposed = true;
  body.hp = 150;
  ctx.events.emit('creature:damage', { id: 'BS-1' });
  v = step(update, ctx);
  assert.deepEqual([v.core.open, v.core.stage, kinds(v)], [true, 1, ['hurt']]);
  step(update, ctx, 100);
  ctx.boss.state = 'dead';
  assert.deepEqual(kinds(step(update, ctx)), ['death']);
  step(update, ctx, 200);
  ctx.boss.state = 'p1';
  step(update, ctx);
  ctx.boss.state = 'idle';
  assert.deepEqual(kinds(step(update, ctx)), ['regrow', 'regrow']);
  ctx.map.scene = 'wake';
  assert.equal(step(update, ctx), null);
  ctx.map.scene = 'cinder';
  ctx.boss.state = 'dead';
  assert.deepEqual(kinds(step(update, ctx)), [], 'vào lại phòng boss đã hạ thì không diễn lại');
});

test('vẽ chạy được ở mọi trạng thái boss, lời nhắc và vòng giữ', () => {
  const calls = [];
  const g = new Proxy({ measureText: (t) => ({ width: t.length * 12 }) }, {
    get: (target, key) => (key in target ? target[key] : (...a) => calls.push([key, ...a])),
    set: (target, key, value) => { target[key] = value; return true; },
  });
  const cam = createCamera({ x: 10, z: 10 });
  const { ctx, body, list } = arena();
  const draw = createNhac();
  const frame = () => { ctx.tick += 1; draw(g, cam, ctx); };
  frame();
  list[0].hp = 40;
  ctx.events.emit('creature:damage', { id: list[1].id });
  frame();
  ctx.boss.anchors[0].broken = true;
  frame();
  ctx.boss.state = 'transition';
  frame();
  ctx.boss.state = 'p2';
  frame();
  ctx.boss.exposed = true;
  body.hp = 20;
  frame();
  ctx.boss.state = 'dead';
  frame();
  ctx.boss.state = 'p1';
  frame();
  ctx.boss.state = 'idle';
  frame();
  ctx.player.prompt = { type: 'return', targetId: null };
  frame();
  assert.ok(calls.some(([k, text]) => k === 'fillText' && text === 'Về trạm'));
  ctx.player.hold = { type: 'recall', progress: 0.5 };
  frame();
  assert.ok(calls.some(([k, text]) => k === 'fillText' && text === 'Đang gọi Beacon. Thả phím để hủy'));
});
