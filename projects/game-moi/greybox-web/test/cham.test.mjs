// GD-151: cửa vào chung cho chuột phím, tay cầm, màn chạm (core/input.mjs) và phần chạm (ui/cham.mjs).
import { test, assert, gan } from './khung.mjs';
import { createInput, docCanBay, theoMan, moveVector } from '../src/core/input.mjs';
import { createCamera } from '../src/core/camera.mjs';

const gui = (cua, loai, them = {}) => cua.dispatchEvent(Object.assign(new Event(loai), them));
const pad = (nut = [], axes = [0, 0, 0, 0]) => ({ axes, buttons: Array.from({ length: 16 }, (_, i) => ({ pressed: nut.includes(i) })) });
const me = { x: 10, z: 10 };

test('cần theo màn đẩy hết cỡ ra đúng vector của phím (2.7b)', () => {
  for (const [phim, sx, sy] of [['KeyW', 0, 1], ['KeyS', 0, -1], ['KeyD', 1, 0], ['KeyA', -1, 0]]) {
    const a = moveVector(new Set([phim]));
    const b = theoMan(sx, sy);
    gan(b.x, a.x, 1e-9);
    gan(b.z, a.z, 1e-9);
  }
});

test('nguồn ảo: di chuyển giữ độ lớn, ngắm thành điểm quanh người, nhả thì hết', () => {
  const cua = new EventTarget();
  const vao = createInput(cua);
  const can = vao.nguon();
  const doc = () => vao.read(createCamera(), me);
  assert.deepEqual([doc().moveX, doc().aimActive], [0, false]);
  can.di = { x: 0.5, y: 0 };
  let r = doc();
  gan(Math.hypot(r.moveX, r.moveZ), 0.5, 1e-9);
  can.ngam = { x: 0, y: 1 };
  can.giu = { brake: true, fireHeld: true };
  vao.bam('fire');
  r = doc();
  assert.ok(r.aimActive && r.brake && r.fire && r.fireHeld);
  gan(Math.hypot(r.aimX - me.x, r.aimZ - me.z), 8, 1e-9);
  assert.ok(r.aimX > me.x && r.aimZ > me.z, 'lên màn là +X +Z');
  assert.equal(doc().fire, false, 'bấm chỉ tính một bước');
  can.ngam = null;
  assert.equal(doc().aimActive, false, 'thả cần thì hết ngắm, không nhảy về chuột');
  gui(cua, 'blur');
  r = doc();
  assert.deepEqual([r.moveX, r.brake, r.fireHeld], [0, false, false]);
});

test('phím thắng cần, chuột thắng lại khi nhúc nhích, độ hút đổi hướng cần', () => {
  const cua = new EventTarget();
  const vao = createInput(cua);
  const can = vao.nguon();
  Object.assign(can, { di: { x: -1, y: 0 }, ngam: { x: 1, y: 0 }, hut: () => ({ x: 0, z: 1 }) });
  gui(cua, 'keydown', { code: 'KeyD' });
  let r = vao.read(createCamera(), me);
  assert.ok(r.moveX > 0, 'đang giữ phím thì cần không lái');
  gan(r.aimZ - me.z, 8, 1e-9);
  can.ngam = null;
  gui(cua, 'mousemove', { clientX: 5, clientY: 5 });
  assert.ok(vao.read(createCamera(), me).aimActive, 'chuột nhúc nhích thì ngắm bằng chuột');
});

test('chạm không sinh chuột giả: không bắn, không đổi hướng ngắm', () => {
  const cua = new EventTarget();
  const vao = createInput(cua);
  gui(cua, 'pointerdown', { pointerType: 'touch' });
  gui(cua, 'mousemove', { clientX: 5, clientY: 5 });
  gui(cua, 'mousedown', { button: 0 });
  const r = vao.read(createCamera(), me);
  assert.deepEqual([r.fire, r.fireHeld, r.aimActive, vao.kieu()], [false, false, false, 'cham']);
  gui(cua, 'pointermove', { pointerType: 'mouse' });
  gui(cua, 'mousedown', { button: 0 });
  assert.equal(vao.read(createCamera(), me).fire, true, 'chuột thật vẫn bắn');
});

test('tay cầm lúc bay: cần trái có vùng chết, cần phải, nút giữ, nút bấm một lần', () => {
  const truoc = new Set();
  let t = docCanBay(pad([], [0.1, 0.1, 0.2, 0]), truoc);
  assert.deepEqual([t.di, t.ngam, t.bam, t.buocO], [null, null, [], 0]);
  t = docCanBay(pad([5, 7, 6, 15], [0, -1, 1, 0]), truoc);
  gan(t.di.y, 1, 1e-9);
  gan(t.ngam.x, 1, 1e-9);
  assert.deepEqual([t.bam.sort(), t.buocO, t.giu.brake, t.giu.fireHeld], [['dash', 'fire'], 1, true, true]);
  t = docCanBay(pad([5, 7, 6, 15]), truoc);
  assert.deepEqual([t.bam, t.buocO], [[], 0], 'giữ nút thì không bấm lại');
});

test('tay cầm qua read: lái được, đang mở màn thì thôi', () => {
  const cua = new EventTarget();
  let nut = [];
  cua.navigator = { getGamepads: () => [null, pad(nut, [1, 0, 0, 0])] };
  const vao = createInput(cua);
  nut = [5];
  let r = vao.read(createCamera(), me, { khoaTayCam: true });
  assert.deepEqual([r.moveX, r.dash], [0, false]);
  r = vao.read(createCamera(), me);
  assert.ok(r.moveX > 0 && r.moveZ < 0);
  assert.equal(r.dash, false, 'giữ từ trong màn ra thì không Dash');
  assert.equal(vao.kieu(), 'tay');
});
