import { test, assert } from './khung.mjs';
import { createTron, soLech } from '../src/render/gl/tron.mjs';

test('soLech: lệch 3 còn đạt, lệch 4 ở một kênh thì không, kênh alpha không tính', () => {
  const a = new Uint8ClampedArray([10, 10, 10, 255, 10, 10, 10, 255, 10, 10, 10, 255, 10, 10, 10, 255]);
  const b = new Uint8ClampedArray([13, 10, 10, 255, 10, 14, 10, 255, 10, 10, 10, 0, 10, 10, 10, 255]);
  const r = soLech(a, b);
  assert.equal(r.phan, 75);
  assert.equal(r.toiDa, 4);
  assert.deepEqual([...r.anh.slice(4, 8)], [0, 160, 0, 255]);
});

test('createTron: máy không có WebGL2 thì trả null để giữ đường canvas 2D', () => {
  assert.equal(createTron({ getContext: () => null }), null);
});
