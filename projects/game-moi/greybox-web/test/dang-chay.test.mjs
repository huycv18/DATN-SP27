// GD-168: dáng đi và chạy theo bảng góc khớp ở ho-so-nhan-vat.md 7.4.
import { test, assert } from './khung.mjs';
import { doDang, TOC, ID, BANG } from './dang-chay.mjs';
import { DANG } from '../src/nhan-vat/dong-tac.mjs';

const DUNG = (ten) => (ten.startsWith('tre') ? 0.0005 : ten === 'dauHong' ? 0.005 : 0.5);
const SO = TOC.map((v) => Object.fromEntries(ID.map((id) => [id, doDang(id, v)])));

test('góc khớp từng pha, khuỷu trễ sau vai, cổ tay trễ sau khuỷu, đầu nhún: đúng khoảng của bảng 7.4', () => {
  const sai = [];
  TOC.forEach((v, c) => {
    for (const [ten, hang] of Object.entries(BANG[c])) ID.forEach((id, i) => {
      const [a, b] = hang[i];
      const x = SO[c][id][ten];
      if (!(Math.max(0, a - x, x - b) <= DUNG(ten))) sai.push(`${v} ${id} ${ten} ${x.toFixed(3)} [${a},${b}]`);
    });
  });
  assert.deepEqual(sai, []);
});

test('chân trụ không trượt, bàn chân không lún sàn, bốn người vẫn khác nhau, Việt và Jonas tăng nhịp không quá 15%', () => {
  TOC.forEach((v, c) => {
    for (const id of ID) assert.ok(SO[c][id].truot < 0.05 && SO[c][id].lunSan > -0.02, `${v} ${id}: trượt ${SO[c][id].truot.toFixed(3)}, sàn ${SO[c][id].lunSan.toFixed(3)}`);
    const { viet, niamh, jonas, mei } = SO[c];
    assert.ok([viet, niamh, mei].every((o) => jonas.duaGoi < o.duaGoi + 8), `${v}: Jonas thu gối thấp nhất`);
    assert.ok([viet, niamh, jonas].every((o) => mei.khuyu > o.khuyu), `${v}: Mei khuỷu cao nhất`);
    assert.ok(niamh.khuyu < viet.khuyu, `${v}: Niamh khuỷu gọn hơn Việt`);
  });
  for (const c of [0, 1, 2]) for (const id of ID) assert.ok(DANG[id][c].nhip >= 1 && DANG[id][c].nhip <= (id === 'viet' || id === 'jonas' ? 1.15 : 1), `${id} nhịp`);
});
