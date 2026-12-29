// Giao diện điện thoại (GD-154).
import { existsSync } from 'node:fs';
import { test, assert } from './khung.mjs';
import { MANH_DT } from '../src/ui/manh-dt.mjs';
import { KIEU_TUI, chiChamTrenNut } from '../src/ui/tui.mjs';
import { hinhViec } from '../src/ui/cham.mjs';
import { dongShop, dongXuong } from '../src/ui/man-dt.mjs';
import { giaKe, giaTai } from '../src/ui/bo.mjs';

test('mảnh nào khai trong MANH_DT cũng có file, mảnh nào CSS túi gọi cũng được khai', () => {
  for (const t of MANH_DT) assert.ok(existsSync(new URL(`../anh/ui/${t}.webp`, import.meta.url)), t);
  for (const [, t] of KIEU_TUI.matchAll(/var\(--((?:dt-|sao-|huy-hieu-)[\w-]+)\)/g)) assert.ok(MANH_DT.includes(t), t);
});

test('hình trên nút ngữ cảnh: dụng cụ theo việc, ký hiệu theo chữ, việc khóa không có hình', () => {
  const ctx = { gear: { slots: ['TOL-601', 'TOL-604'], active: 1 } };
  assert.deepEqual(hinhViec(ctx, { chu: 'Cầm khoan', viec: 'doiO', o: 2 }), { ma: 'TOL-604' });
  assert.deepEqual(hinhViec(ctx, { chu: 'Khoan', viec: 'e' }), { ma: 'TOL-604' });
  for (const [chu, manh] of [['Nhặt', 'nhat'], ['Mở Kho', 'mo'], ['Giữ: Nạp', 'nguon'], ['Qua cổng', 'cong'], ['Về trạm', 've']]) assert.deepEqual(hinhViec(ctx, { chu, viec: 'e' }), { manh: `dt-h-${manh}` }, chu);
  assert.equal(hinhViec(ctx, { chu: 'Nói chuyện', viec: 'e' }), null);
  assert.equal(hinhViec(ctx, { chu: 'Đầy kg', viec: 'khoa' }), null);
});

test('nút Đóng: cú click của lần chạm mở túi không đóng túi, chạm trên nút và bàn phím thì đóng', () => {
  const nghe = {};
  let dong = 0;
  chiChamTrenNut({ addEventListener: (t, f) => { nghe[t] = f; } }, () => { dong += 1; });
  nghe.click({ detail: 1 });
  nghe.pointerup();
  assert.equal(dong, 0);
  nghe.pointerdown();
  nghe.pointerup();
  nghe.click({ detail: 1 });
  assert.equal(dong, 1);
  nghe.click({ detail: 0 });
  assert.equal(dong, 2);
});

test('thẻ ngang: Shop ghi giá, đỏ khi thiếu Tally, hết hàng ghi Hết. Xưởng ghi Đủ, Thiếu, Tối đa', () => {
  assert.deepEqual(dongShop({ phu: '2000 Tally' }, 1200), { chu: '2000 Tally', thieu: true });
  assert.deepEqual(dongShop({ phu: '15 Tally, còn 8' }, 1200), { chu: '15 Tally', thieu: false });
  assert.deepEqual(dongShop({ phu: 'Hết hàng hôm nay' }, 0), { chu: 'Hết', thieu: false });
  assert.deepEqual(dongXuong({ trangThai: 'Tối đa', muc: 'dat' }), { chu: 'Tối đa', thieu: false });
  assert.deepEqual(dongXuong({ trangThai: '930 Tally', muc: 'thieu' }), { chu: 'Thiếu', thieu: true });
  assert.deepEqual(dongXuong({ trangThai: '300 Tally', khoa: true }), { chu: 'Thiếu', thieu: true });
  assert.deepEqual(dongXuong({ trangThai: 'Đủ', muc: 'dat' }), { chu: 'Đủ', thieu: false });
});

test('Cài đặt: nút bước của thanh kẹp hai đầu, danh sách quay vòng, chỗ chạm trên thanh tròn theo bước', () => {
  const keo = { min: 50, max: 150, buoc: 10 };
  assert.deepEqual([giaKe({ keo }, 150, 1), giaKe({ keo }, 50, -1), giaKe({ keo }, 100, -1)], [150, 50, 90]);
  const ds = [['tu', 'Tự động'], ['60', '60'], ['man', 'Theo màn hình']];
  assert.deepEqual([giaKe({ ds }, 'man', 1), giaKe({ ds }, 'tu', -1)], ['tu', 'man']);
  assert.deepEqual([giaTai(keo, -0.2), giaTai(keo, 0.44), giaTai(keo, 1.3)], [50, 90, 150]);
});
