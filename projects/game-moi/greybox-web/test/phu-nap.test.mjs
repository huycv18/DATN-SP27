// GD-129: vào map mới mà hình chưa có thì phủ tối, không kẹt.
import { test, assert } from './khung.mjs';
import { createPhuNap, CHO } from '../src/render/phu-nap.mjs';

test('phủ tới khi đủ hình, đủ rồi thì bay tiếp không phủ lại, sang map khác thì xét lại', () => {
  const p = createPhuNap();
  const [a, b] = [{}, {}];
  assert.equal(p(a, 0, () => true), true);
  assert.equal(p(a, 400, () => false), false);
  assert.equal(p(a, 500, () => true), false);
  assert.equal(p(b, 600, () => true), true);
});
test('hình không về thì quá giờ là thôi phủ', () => {
  const p = createPhuNap();
  const m = {};
  assert.equal(p(m, 10, () => true), true);
  assert.equal(p(m, 10 + CHO, () => true), false);
  assert.equal(p(m, 20 + CHO, () => true), false);
});
