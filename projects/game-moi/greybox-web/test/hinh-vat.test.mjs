// Icon tra theo tên trên màn, và chuyển động bằng code của Driftlife.
import { test, assert, docJson } from './khung.mjs';
import { existsSync } from 'node:fs';
import { napHinhVat, maTheoTen } from '../src/ui/hinh-vat.mjs';
import { nhipLoai } from '../src/render/dung-cu.mjs';

test('icon: tên trên màn có số lượng, sao, ghi chú vẫn ra đúng món', () => {
  const ten = { 'RES-101': 'Mảnh vỏ Cradle', 'TOL-604': 'Mining Drill', 'CGO-151': 'Hàng Driftmoth' };
  const icons = Object.fromEntries([...Object.keys(ten), 'LIV-111', 'SMP-111'].map((ma) => [ma, `${ma}.webp`]));
  napHinhVat(icons, (ma) => ten[ma] ?? null, { 'DL-G01': 'Driftmoth' });
  const dung = {
    'Mảnh vỏ Cradle': 'RES-101', '+3 Mảnh vỏ Cradle (1,5 kg)': 'RES-101', '1 Mảnh vỏ Cradle': 'RES-101', 'Mảnh vỏ Cradle x8': 'RES-101', '◆ Mảnh vỏ Cradle': 'RES-101',
    'Mining Drill (cố định)': 'TOL-604', 'Hàng Driftmoth (2 sao)': 'CGO-151', 'Hàng Driftmoth 2★': 'CGO-151',
    'Driftmoth ★★☆': 'LIV-111', 'Driftmoth sống 3 sao': 'LIV-111', 'Driftmoth ✕ Chết': 'SMP-111', 'Driftmoth (chết)': 'SMP-111',
  };
  for (const [chu, ma] of Object.entries(dung)) assert.equal(maTheoTen(chu), ma, chu);
  for (const chu of ['Tally cần', 'Ô 1', '', null, 12, 'x3']) assert.equal(maTheoTen(chu), null, String(chu));
  assert.equal(maTheoTen('Driftmoth', true), 'SMP-111');
  napHinhVat();
});

test('icon: mọi mã trong bảng ảnh có file, đủ đồ chương 1', () => {
  const { icons } = docJson('anh/bang-anh.json');
  for (const [ma, f] of Object.entries(icons)) assert.ok(existsSync(new URL(`../anh/${f}`, import.meta.url)), ma);
  for (const ma of ['RES-101', 'COM-101', 'CGO-101', 'CON-101', 'TOL-601', 'TOL-604', 'LIV-111', 'SMP-114']) assert.ok(icons[ma], ma);
});

test('Driftlife: bốn loài nhúc nhích khác nhau, tê liệt hay Giảm chuyển động thì đứng yên', () => {
  const con = (speciesId, them = {}) => ({ id: 'a:0', speciesId, state: 'drift', attack: null, ...them });
  const day = (id) => Array.from({ length: 40 }, (_, i) => nhipLoai(con(id), i / 20));
  const bien = (ds, k) => Math.max(...ds.map((n) => n[k])) - Math.min(...ds.map((n) => n[k]));
  assert.ok(bien(day('DL-G01'), 'sx') > 0.2);
  assert.ok(bien(day('DL-G02'), 'xoay') > 0.2);
  assert.ok(bien(day('DL-G04'), 'dy') > 0.1);
  assert.ok(day('DL-G05').every((n) => n.uon > 0));
  assert.deepEqual(nhipLoai(con('DL-G05', { state: 'stasis' }), 3), nhipLoai(con('DL-G01'), 7, true));
});
