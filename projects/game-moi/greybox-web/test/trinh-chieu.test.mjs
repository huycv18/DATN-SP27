// Màn trình chiếu đồ án (GD-117): vòng lặp đủ cảnh, cờ vào chơi và quay lại chỉ dùng một lần.
import assert from 'node:assert/strict';
import { test } from './khung.mjs';
import { DOAN, doanLuc, cheDo } from '../src/trinh-chieu.mjs';
import { DOAN_DO, thongKe } from '../src/do-toc-do.mjs';

test('trình chiếu: vòng lặp đi đúng thứ tự cảnh, hết vòng thì về cảnh 1', () => {
  const vong = DOAN.reduce((a, d) => a + d.giay, 0);
  const canh = [];
  for (let s = 0; s < vong; s += 0.1) { const { i, t } = doanLuc(s); assert.ok(t >= 0 && t <= DOAN[i].giay); if (canh.at(-1) !== DOAN[i].canh) canh.push(DOAN[i].canh); }
  assert.deepEqual(canh, [1, 2, 3, 4, 5, 6]);
  assert.equal(doanLuc(vong + 0.5).i, 0);
  for (const d of DOAN) if (d.den) assert.ok(d.den.at(-1)[2] + 2.2 <= d.giay + 0.8, 'đèn bật xong trước khi hết đoạn');
});

test('trình chiếu: địa chỉ mở màn, bấm phím thì vào chơi một lần, tải lại thì về trình chiếu', () => {
  const nho = new Map();
  const kho = { getItem: (k) => nho.get(k) ?? null, removeItem: (k) => nho.delete(k) };
  const co = new URLSearchParams('?trinh-chieu=1');
  assert.equal(cheDo(new URLSearchParams(''), kho), null);
  assert.equal(cheDo(co, kho), 'chieu');
  nho.set('novent.trinh-chieu', 'choi');
  assert.equal(cheDo(co, kho), 'choi');
  assert.equal(cheDo(co, kho), 'chieu');
  assert.equal(cheDo(co, null), 'chieu');
});

test('đo tốc độ: 20 giây qua ba nơi, số hình tính từ khoảng cách khung, lúc chậm lấy ở 5% khung chậm nhất', () => {
  assert.equal(DOAN_DO.reduce((s, d) => s + d.giay, 0), 20);
  assert.equal(DOAN_DO.length, 3);
  const ms = [...Array(95).fill(16), ...Array(5).fill(100)];
  assert.deepEqual(thongKe(ms), { hinh: 63, cham: 10, khung: 100 });
  assert.deepEqual(thongKe([]), { hinh: 0, cham: 0, khung: 0 });
});
