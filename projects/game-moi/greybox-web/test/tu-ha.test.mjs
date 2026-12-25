// GD-129: tự hạ và nâng chất lượng hình theo tốc độ khung.
import { test, assert } from './khung.mjs';
import { createTuHa, NAC, NAC_CPU } from '../src/core/tu-ha.mjs';

const may = (o) => { const ra = []; const ghi = createTuHa((n) => ra.push((o?.cac ?? NAC).indexOf(n)), o); return { ra, ghi, chay: (ms, giay) => { for (let t = 0; t < giay * 1000; t += ms) ghi(ms); } }; };

test('máy đủ nhanh thì giữ nấc cao nhất, một khung khựng lẻ không làm hạ', () => {
  const m = may();
  for (let i = 0; i < 20; i++) { m.chay(16.7, 3); m.chay(120, 0.1); }
  assert.deepEqual(m.ra, [0]);
});
test('đang nạp cảnh thì không tính, chậm một lần xét rồi hết thì cũng không hạ', () => {
  const m = may();
  for (let i = 0; i < 300; i++) m.ghi(60, true);
  m.chay(60, 1.4); // đuôi của lúc nạp
  m.chay(10, 6);
  m.chay(40, 3);
  m.chay(10, 20);
  assert.deepEqual(m.ra, [0]);
});
test('máy chậm thì hạ từng nấc, hết nấc thì thôi', () => {
  const m = may();
  m.chay(40, 40);
  assert.deepEqual(m.ra, [0, 1, 2, 3]);
});
test('êm 30 giây thì nâng một nấc, nâng xong lại chậm thì hạ và không thử lại', () => {
  const m = may();
  m.chay(40, 6.2);
  assert.deepEqual(m.ra, [0, 1]);
  m.chay(10, 31);
  assert.deepEqual(m.ra, [0, 1, 0]);
  m.chay(40, 6.2);
  m.chay(10, 120);
  assert.equal(m.ra.at(-1), 1);
  assert.ok(!m.ra.slice(3).includes(0), 'nấc 0 đã quá sức máy này');
});
test('trình duyệt vẽ bằng CPU: chỉ đổi độ nét, không bao giờ bật đèn, tab ẩn không tính', () => {
  assert.ok(NAC_CPU.every((n) => n.nhe));
  const m = may({ cac: NAC_CPU, dau: 1 });
  m.chay(1000, 60);
  assert.deepEqual(m.ra, [1]);
  m.chay(10, 40);
  assert.deepEqual(m.ra, [1, 0]);
  m.chay(40, 40);
  assert.equal(m.ra.at(-1), 2);
});
