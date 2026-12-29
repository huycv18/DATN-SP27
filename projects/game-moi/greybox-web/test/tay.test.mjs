// Tay vươn của Scrapmaw (GD-149).
import { test, assert } from './khung.mjs';
import { daiTay, daiTrongPhong, veTay } from '../src/render/tay.mjs';

test('tay Scrapmaw: chỉ hai đòn có tay, phóng hết vệt rồi thu về', () => {
  const don = (phase, t, name = 'scrapmaw_stab') => daiTay({ name, phase, t, range: 12 });
  assert.equal(don('active', 0.2, 'scrapmaw_tail'), 0);
  assert.equal(don('telegraph', 0.9), 3.4);
  assert.equal(daiTrongPhong(12, { minX: 40, maxX: 56, minZ: 0, maxZ: 12 }, 48, 6, Math.PI), 8);
  assert.equal(don('active', 0.08), 12);
  assert.equal(don('recover', 0.35), 0);
});

test('tay Scrapmaw: ống lặp phủ đúng tới ngọn, không kéo giãn', () => {
  const ve = [];
  const g = new Proxy({}, { get: (_, ten) => (...a) => { if (ten === 'drawImage') ve.push(a); } });
  veTay(g, { x: 0, y: 0 }, { x: 1000, y: 0 }, 96, { width: 280, height: 96 }, { width: 90, height: 53 });
  const ong = ve.slice(0, -1);
  assert.equal(ong.length, 4);
  for (const [, , , sw, , , , dw] of ong) assert.ok(Math.abs(dw - 0.6 - sw) < 1e-9);
  assert.equal(ve.at(-1)[1] + ve.at(-1)[3], 1000);
});
