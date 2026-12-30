// Giao diện điện thoại (GD-154).
import { existsSync } from 'node:fs';
import { test, assert } from './khung.mjs';
import { MANH_DT } from '../src/ui/manh-dt.mjs';
import { KIEU_TUI, chiChamTrenNut } from '../src/ui/tui.mjs';
import { hinhViec } from '../src/ui/cham.mjs';
import { dongShop, dongXuong } from '../src/ui/man-dt.mjs';
import { giaKe, giaTai } from '../src/ui/bo.mjs';
import * as soTay from '../src/ui/man/so-tay.mjs';

test('Sổ tay 962 x 325: đọc lời Linh trước hình, chạm đổi mục và dòng, phóng hình, đóng, giữ ba cột PC', async () => {
  const cu = globalThis.document;
  const nghe = new Map();
  let cham = true;
  let css;
  const tao = (the) => ({
    the, nodeType: 1, con: [], style: {}, dataset: {}, classList: { add() {} },
    append(...ds) { this.con.push(...ds); },
    addEventListener(t, f) { nghe.set(`${this.dataset.khoa}:${t}`, f); },
    setAttribute() {}, focus() {}, cloneNode() { return tao(the); },
    remove() { this.daThu = true; },
  });
  globalThis.document = {
    createElement: tao, querySelector: () => cham, getElementById: () => css,
    head: { append(e) { if (e.id === 'dt-man-kieu') css = e.con[0]; } },
  };
  try {
    const cau = 'Linh đọc được: trong xác Cinder có Scrapmaw ôm cái lõi.';
    const mo = {
      ...soTay.mau['Mục tiêu'], hinh: 'ui/tranh/ve-tikko.webp', noiDung: [cau],
      ds: [{ id: 've-tikko', ten: 'Hình vẽ của Tikko', chon: true }, soTay.mau['Mục tiêu'].ds[1]],
    };
    const daChon = [];
    const man = soTay.dung(mo, {
      chonMuc: (id) => daChon.push(id), chonDong: (id) => daChon.push(id), dong: () => daChon.push('đóng'),
    });
    const chamNut = (khoa) => {
      nghe.get(`${khoa}:pointerdown`)();
      nghe.get(`${khoa}:pointerup`)();
    };
    const [ten, chu, hinh] = man.con.find((e) => e.className === 'trang-so').con[0].con;
    assert.equal(ten.con[0], 'Hình vẽ của Tikko');
    assert.equal(chu.con[0], cau);
    assert.equal(hinh.dataset.khoa, 'phong-hinh');
    assert.match(css, /trang-so \.cuon\{[^}]*gap:4px;padding:6px 12px;font-size:14px;line-height:18px/);
    assert.match(css, /trang-so b\{[^}]*font-size:16px;[^}]*line-height:20px/);
    assert.match(css, /trang-so\{[^}]*top:46px;bottom:calc\(var\(--mb\) \+ 67px\)/);
    assert.match(css, /hinh-so\{[^}]*min-height:120px/);
    assert.ok(46 + 2 * 6 + 20 + 2 * 18 + 2 * 4 + 120 <= 325 - 16 - 67);
    assert.match(css, /\.dong\{[^}]*width:120px;height:54px/);
    assert.match(css, /so-tay \.dong\{right:calc\(var\(--mr\) \+ 12px\)/);
    assert.equal(962 - 32 - 12 - 120, 798);
    chamNut('phong-hinh');
    const to = man.con.at(-1);
    assert.equal(to.className, 'phong-so');
    chamNut('thu-hinh');
    assert.ok(to.daThu);
    chamNut('muc:cachchoi');
    chamNut('dong:a');
    chamNut('dong');
    assert.deepEqual(daChon, ['cachchoi', 'a', 'đóng']);
    assert.equal(soTay.dung(soTay.mau['Cách chơi']).con[3].con[0].con.length, 2);
    cham = false;
    const pc = soTay.dung(mo);
    assert.equal(pc.className, 'ui-man');
    assert.deepEqual(pc.con[1].con.map((e) => e.con.at(-1).dataset.cuon), ['muc', 'danh-sach', 'noi-dung']);
    assert.equal(pc.con[1].con[2].con.at(-1).con[0].the, 'img');
    await Promise.resolve();
  } finally {
    if (cu === undefined) delete globalThis.document; else globalThis.document = cu;
  }
});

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
  assert.deepEqual(dongXuong({ trangThai: '930 Tally', muc: 'canh' }), { chu: 'Đủ nếu tinh chế', thieu: false }, 'còn thiếu đồ thì không ghi trơn chữ Đủ');
});

test('Cài đặt: nút bước của thanh kẹp hai đầu, danh sách quay vòng, chỗ chạm trên thanh tròn theo bước', () => {
  const keo = { min: 50, max: 150, buoc: 10 };
  assert.deepEqual([giaKe({ keo }, 150, 1), giaKe({ keo }, 50, -1), giaKe({ keo }, 100, -1)], [150, 50, 90]);
  const ds = [['tu', 'Tự động'], ['60', '60'], ['man', 'Theo màn hình']];
  assert.deepEqual([giaKe({ ds }, 'man', 1), giaKe({ ds }, 'tu', -1)], ['tu', 'man']);
  assert.deepEqual([giaTai(keo, -0.2), giaTai(keo, 0.44), giaTai(keo, 1.3)], [50, 90, 150]);
});
