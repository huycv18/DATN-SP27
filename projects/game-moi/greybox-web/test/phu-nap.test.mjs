// GD-129: vào map mới mà hình chưa có thì phủ tối, không kẹt.
import { test, assert } from './khung.mjs';
import { createPhuNap, CHO } from '../src/render/phu-nap.mjs';
import { createCho } from '../src/render/cho.mjs';

test('phủ tới khi đủ hình, đủ rồi thì bay tiếp không phủ lại, sang map khác thì xét lại', () => {
  const p = createPhuNap();
  const [a, b] = [{}, {}];
  assert.equal(p(a, 0, () => true), true);
  assert.equal(p(a, 400, () => false), false);
  assert.equal(p(a, 500, () => true), false);
  assert.equal(p(b, 600, () => true), true);
});
test('đủ hình rồi thì mỗi khung dựng một phần, dựng hết mới mở màn', () => {
  const p = createPhuNap();
  const m = {};
  const lam = [];
  const soan = [1, 2, 3].map((i) => () => lam.push(i));
  assert.equal(p(m, 0, () => true, soan), true);
  assert.deepEqual(lam, []);
  assert.deepEqual([10, 20, 30, 40].map((t) => p(m, t, () => false, soan)), [true, true, true, false]);
  assert.deepEqual(lam, [1, 2, 3]);
});
test('hình không về thì quá giờ là thôi phủ', () => {
  const p = createPhuNap();
  const m = {};
  assert.equal(p(m, 10, () => true), true);
  assert.equal(p(m, 10 + CHO, () => true), false);
  assert.equal(p(m, 20 + CHO, () => true), false);
});

test('phần soạn trả false thì khung sau làm lại, quá 3 giây thì thôi chờ', () => {
  const phu = createPhuNap();
  let [lam, xong] = [0, false];
  const soan = [() => { lam++; return xong; }];
  assert.equal(phu('b', 0, () => false, soan), true);
  assert.equal(phu('b', 100, () => false, soan), true);
  xong = true;
  assert.equal(phu('b', 200, () => false, soan), true);
  assert.deepEqual([phu('b', 300, () => false, soan), lam], [false, 3]);
  xong = false;
  phu('c', 1000, () => false, soan);
  phu('c', 1000 + CHO, () => false, soan);
  assert.equal(phu('c', 1100 + CHO, () => false, soan), false, 'hình hỏng không kẹt màn tối');
});

test('chờ quá nửa giây mới hiện logo và thanh, lần chờ sau đếm lại từ đầu', () => {
  let o = 0;
  const g = { fillRect: () => { o++; }, drawImage: () => { o += 10; } };
  const ve = createCho({ logo: { complete: true, naturalWidth: 1292, naturalHeight: 144 } });
  const dem = (nay) => { o = 0; ve(g, nay); return o; };
  assert.deepEqual([0, 400, 600, 900, 5000, 5600].map(dem), [1, 1, 13, 13, 1, 13]);
});
