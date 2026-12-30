// GD-200: chuyển động menu. Đèn đổi êm và không tắt, tia lửa cách 4 đến 9 giây, rời menu là dừng, giảm chuyển động thì không chạy vòng.
import { test, assert } from './khung.mjs';
import { CHO_TIA, DEN, giayToiTia, lapLoe, menuDong } from '../src/ui/menu-dong.mjs';
import { datCaiDat } from '../src/data/cai-dat.mjs';

test('đèn lập lòe êm, không đèn nào tắt hẳn, tia cách 4 đến 9 giây', () => {
  for (let i = 0; i < DEN.length; i++) for (let t = 0; t < 60; t += 1 / 60) {
    assert.ok(Math.abs(lapLoe(i, t + 1 / 60) - lapLoe(i, t)) < 0.1, 'không chớp giữa hai khung');
    assert.ok(DEN[i][4] - DEN[i][5] > 0);
  }
  assert.deepEqual([giayToiTia(0), giayToiTia(1)], [4, 9]);
  assert.ok(CHO_TIA.every(([x]) => x > 900), 'tia không bắn vào cột chữ');
});

test('rời menu thì vòng vẽ dừng hẳn, giảm chuyển động thì chỉ vẽ một khung sáng', () => {
  const cu = globalThis.document;
  let cv;
  const g = new Proxy({}, { get: (o, k) => (k === 'createRadialGradient' ? () => ({ addColorStop() {} }) : k in o ? o[k] : () => {}), set: (o, k, v) => { o[k] = v; return true; } });
  globalThis.document = { createElement: () => (cv = { isConnected: true, getContext: () => g, setAttribute() {} }) };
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
    assert.equal(cho.length, 0);
  } finally { datCaiDat({ giamChuyenDong: null }); globalThis.document = cu; }
});
