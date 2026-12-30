// Tầm của đòn Scrapmaw trong phòng.
import { test, assert } from './khung.mjs';
import { daiTrongPhong } from '../src/render/tay.mjs';

test('tầm đòn Scrapmaw dừng ở vách, không có phòng thì giữ nguyên', () => {
  const phong = { minX: 40, maxX: 56, minZ: 0, maxZ: 12 };
  assert.equal(daiTrongPhong(12, phong, 48, 6, Math.PI), 8);
  assert.equal(daiTrongPhong(5, phong, 48, 6, 0), 5);
  assert.equal(daiTrongPhong(12, null, 48, 6, 0), 12);
});
