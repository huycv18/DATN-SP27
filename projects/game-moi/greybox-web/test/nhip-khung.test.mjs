// GD-130: nhịp vẽ theo sức máy và nội suy vật di chuyển.
import { test, assert } from './khung.mjs';
import { createNhip } from '../src/core/nhip-khung.mjs';
import { createNoiSuy } from '../src/core/noi-suy.mjs';

// hz: tần số màn. ve(giây): ms vẽ một khung. Trả số khung vẽ trong từng giây.
function chay(hz, ve, giay, kieu) {
  const n = createNhip(kieu && (() => kieu));
  const ra = Array(giay).fill(0);
  for (let i = 0; i < hz * giay; i++) { const s = i / hz; if (n.toi(s * 1000)) { ra[Math.floor(s)]++; n.xong(ve(s)); } }
  return ra;
}
const gan = (a, b) => assert.ok(Math.abs(a - b) <= 2, `${a} khác ${b}`);

test('máy khỏe: 165 Hz vẽ đủ 165, 60 Hz vẽ đủ 60', () => {
  gan(chay(165, () => 2, 10).at(-1), 165);
  gan(chay(60, () => 14, 10).at(-1), 60);
});
test('165 Hz vẽ không kịp thì đều nửa nhịp, nhẹ lại đủ lâu mới lên', () => {
  const r = chay(165, (s) => (s < 20 ? 5 : 1.5), 45);
  gan(r[10], 83);
  gan(r[22], 83);
  gan(r[44], 165);
});
test('máy khỏe: khựng một lúc khi vào cảnh, hay vẽ 4 ms trên màn 144 Hz, vẫn đủ nhịp', () => {
  for (const khung of [(i) => i > 300 && i < 450 && i % 10 === 0 && 30, (i) => i === 300 && 200]) {
    const n = createNhip();
    let [t, ve] = [0, 0];
    for (let i = 0; i < 144 * 20; i++) { t += khung(i) || 1000 / 144; if (n.toi(t)) { n.xong(4); if (i >= 144 * 10) ve++; } }
    gan(ve, 1440);
  }
});
test('máy lưng chừng không nhảy qua lại liên tục', () => {
  let doi = 0;
  const n = createNhip();
  let cu = false;
  for (let i = 0; i < 165 * 120; i++) { if (n.toi((i * 1000) / 165)) n.xong(n.nua ? 2 : 5); if (n.nua !== cu) { doi++; cu = n.nua; } }
  assert.ok(doi <= 9, `đổi ${doi} lần trong hai phút`);
});
test('chọn tay: khoảng 60 và Theo màn hình', () => {
  gan(chay(165, () => 1, 5, '60').at(-1), 83);
  gan(chay(120, () => 1, 5, '60').at(-1), 60);
  gan(chay(240, () => 1, 5, '60').at(-1), 60);
  gan(chay(60, () => 1, 5, '60').at(-1), 60);
  gan(chay(165, () => 5, 5, 'man').at(-1), 165);
});
test('nội suy: vẽ ở giữa hai bước, vẽ lỗi vẫn trả chỗ thật, dịch chuyển và vật mới thì không nội suy', () => {
  const [a, b] = [{ x: 0, z: 0 }, { x: 0, z: 0 }];
  const ds = [a, b];
  const s = createNoiSuy(() => ds);
  s.nho();
  Object.assign(a, { x: 1, z: 2 });
  b.x = 50;
  const moi = { x: 7, z: 7 };
  ds.push(moi);
  assert.throws(() => s.ve(0.5, () => { assert.deepEqual([a.x, a.z, b.x, moi.x], [0.5, 1, 50, 7]); throw new Error('vẽ hỏng'); }), /vẽ hỏng/);
  assert.deepEqual([a.x, a.z], [1, 2]);
});
