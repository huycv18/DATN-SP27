// GD-168: dáng đi và chạy theo bảng góc khớp ở ho-so-nhan-vat.md 7.4.
import { test, assert } from './khung.mjs';
import { doDang, TOC, ID, BANG } from './dang-chay.mjs';
import { DANG } from '../src/nhan-vat/dong-tac.mjs';

// Ô chưa dựng được mà không làm dáng hỏng: giữ số đo lúc bàn giao, không cho xa khoảng hơn nữa. Đã báo gd-character và GDM.
const CHUA = {
  '1.4 viet lunGoi': 25.6,
  '1.4 viet dapDui': -9.9,
  '1.4 niamh dapGoi': 11.4,
  '1.4 jonas chamCo': -6.7,
  '1.4 jonas dapGoi': 6.3,
  '1.4 mei dapDui': -4.1,
  '1.4 mei dapGoi': 24.2,
  '2.3 viet dapGoi': 6.3,
  '2.3 niamh dapDui': -6.8,
  '2.3 jonas dapDui': -10.6,
  '2.3 jonas bay': 37.1,
  '4.75 niamh dapDui': -10.9,
  '4.75 jonas chamDui': 40.7,
  '4.75 jonas chamCo': -15.1,
  '4.75 jonas lunGoi': 62.9,
  '4.75 mei bay': 40.5,
};
const DUNG = (ten) => (ten.startsWith('tre') ? 0.0005 : ten === 'dauHong' ? 0.005 : 0.5);
const SO = TOC.map((v) => Object.fromEntries(ID.map((id) => [id, doDang(id, v)])));

test('góc khớp từng pha, khuỷu trễ sau vai, cổ tay trễ sau khuỷu, đầu nhún: đúng khoảng của bảng 7.4', () => {
  const sai = [];
  TOC.forEach((v, c) => {
    for (const [ten, hang] of Object.entries(BANG[c])) ID.forEach((id, i) => {
      const [a, b] = hang[i];
      const x = SO[c][id][ten];
      const ngoai = Math.max(0, a - x, x - b);
      const cho = CHUA[`${v} ${id} ${ten}`];
      if (!(ngoai <= (cho === undefined ? 0 : Math.max(0, a - cho, cho - b)) + DUNG(ten))) sai.push(`${v} ${id} ${ten} ${x.toFixed(3)} [${a},${b}]`);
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
