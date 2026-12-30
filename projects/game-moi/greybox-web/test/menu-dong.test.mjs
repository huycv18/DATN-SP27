// GD-200: chuyển động menu. Đèn đổi êm và không tắt, tia lửa cách 4 đến 9 giây, rời menu là dừng, giảm chuyển động thì không chạy vòng.
import { test, assert } from './khung.mjs';
import { CHO_TIA, SANG_BINH, TAT, VUNG, choDat, giayToiTia, lapLoe, menuDong, tiLeVe } from '../src/ui/menu-dong.mjs';
import { datCaiDat } from '../src/data/cai-dat.mjs';

test('đèn lập lòe êm, tia cách 4 đến 9 giây và không bắn vào cột chữ', () => {
  for (let i = 0; i < TAT.length; i++) for (let t = 0; t < 60; t += 1 / 60) assert.ok(Math.abs(lapLoe(i, t + 1 / 60) - lapLoe(i, t)) < 0.1, 'không chớp giữa hai khung');
  assert.deepEqual([giayToiTia(0), giayToiTia(1)], [4, 9]);
  assert.ok(CHO_TIA.every(([x]) => x > 900));
  assert.equal(SANG_BINH[8], 4, 'lớp sáng bình phóng gấp bốn');
});

test('canvas nét theo mật độ máy, không dưới 1,5 lần cỡ CSS, phủ đúng chỗ ảnh nền', () => {
  assert.ok(tiLeVe(430, 3) * VUNG[2] >= 430 * 3 - 1, 'điện thoại 3x đủ điểm thật');
  assert.ok(tiLeVe(3000, 3) * VUNG[2] >= 4500 - 1, 'vượt trần vẫn giữ 1,5 lần');
  assert.equal(tiLeVe(1307, 1) * VUNG[2], 1307);
  assert.deepEqual(choDat(1920, 1080), VUNG);
  assert.deepEqual(choDat(3840, 2160), VUNG.map((v) => v * 2));
  assert.ok(VUNG[0] <= 996 && VUNG[0] + VUNG[2] >= 1896 && VUNG[1] <= 328 && VUNG[1] + VUNG[3] >= 912, 'đủ đèn, bình, tia');
});

test('rời menu thì vòng vẽ dừng hẳn, giảm chuyển động thì chỉ vẽ một khung sáng', () => {
  const cu = globalThis.document;
  let cv;
  const g = new Proxy({}, { get: (o, k) => (/^create\w+Gradient$/.test(k) ? () => ({ addColorStop() {} }) : k in o ? o[k] : () => {}), set: (o, k, v) => { o[k] = v; return true; } });
  globalThis.document = { createElement: (the) => { const e = { isConnected: true, getContext: () => g, setAttribute() {} }; if (the === 'canvas') cv = e; return e; } };
  try {
    const cho = [];
    const gio = (f) => cho.push(f);
    menuDong({ gio });
    for (let ms = 0; ms < 12000; ms += 500) cho.shift()(ms);
    assert.equal(cho.length, 1);
    cv.isConnected = false;
    cho.shift()(13000);
    assert.equal(cho.length, 0);
    datCaiDat({ giamChuyenDong: true });
    menuDong({ gio });
    cho.shift()?.(0); // một lượt đặt chỗ, không thành vòng
    assert.equal(cho.length, 0);
  } finally { datCaiDat({ giamChuyenDong: null }); globalThis.document = cu; }
});
