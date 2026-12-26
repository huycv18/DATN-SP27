// Cổng đóng gói (GD-135): rút gọn mã không đổi nghĩa, hình trùng gộp một lần, file trùng và hình đèn quá cỡ thì dừng.
import { test, assert, docJson } from './khung.mjs';
import { rutGon } from '../artifact/rut-gon.mjs';
import { gopTrung, soatTrung, soatDen } from '../artifact/soat-hinh.mjs';

test('rút gọn mã: chạy ra cùng kết quả, giữ chuỗi, biểu thức chính quy và chỗ xuống dòng thay chấm phẩy', () => {
  const ma = `// chú thích
  const a = 1 // không chấm phẩy
  const b = a - -a + +a, c = a++ + 0
  /* khối */ const re = /\\/\\/ [/"]/g
  const s = \`// giữ \${ a /* bỏ */ + 1 }  hai  cách\`
  const f = (x) => { return x
    / 2 }
  const g = () => { return
    5 }
  const o = { in: 1 .toFixed(1), 'x y': typeof a }
  ;[1].forEach((v) => { o.v = v })
  return JSON.stringify([a, b, c, re.source, s, f(4), g() ?? null, o])`.replace('a++', 'b');
  const chay = (m) => new Function(m.replace(/^export default /, ''))();
  const boc = (m) => `(() => {${m}})()`;
  const gon = rutGon(boc(ma));
  assert.equal(chay(`return ${gon}`), chay(`return ${boc(ma)}`));
  assert.ok(!gon.includes('chú thích') && gon.length < boc(ma).length);
  assert.ok(rutGon('/**\n * @license MIT\n */\nconst a = 1;').includes('@license MIT'));
  assert.throws(() => rutGon('const = ;'));
});

const bang = { images: { a: { file: 'canh/C1/1.webp' }, b: { file: 'canh/KH01-hong/2.webp' }, c: { file: 'canh/KH01-da-sua/3.webp' }, d: { file: 'canh/C1/4.webp' }, e: { file: 'thieu.webp' } }, icons: { i: 'data:image/webp;base64,AA' } };
const noi = { 'canh/C1/1.webp': 'x', 'canh/C1/4.webp': 'x', 'canh/KH01-hong/2.webp': 'y', 'canh/KH01-da-sua/3.webp': 'y' };
const doc = (t) => (noi[t] ? Buffer.from(noi[t]) : null);

test('hình trùng: cùng cảnh lấy một tên, khác cảnh vào gói chung vẫn được nạp trước Home, bảng gốc không đổi', () => {
  const cu = JSON.stringify(bang);
  const { bangAnh, nguon } = gopTrung(bang, doc);
  const moi = JSON.parse(bangAnh);
  assert.equal(moi.images.d.file, 'canh/C1/1.webp');
  assert.equal(moi.images.b.file, moi.images.c.file);
  assert.ok(/^canh\/KH01-[\w-]+\/\w+\.webp$/.test(moi.images.b.file), moi.images.b.file);
  assert.equal(noi[nguon.get(moi.images.b.file)], 'y');
  assert.equal(moi.images.e.file, 'thieu.webp');
  assert.deepEqual(moi.icons, bang.icons);
  assert.equal(JSON.stringify(bang), cu);
});

test('còn file trùng thì đóng gói dừng', () => {
  assert.throws(() => soatTrung([['a', 'x'], ['b', 'y'], ['c', 'x']]), /a và c/);
  soatTrung([['a', 'x'], ['b', 'y']]);
});

test('hình đèn quá cỡ thì dừng, trừ món Art giữ cỡ. Bộ hình chưa thu thì theo mức cũ', () => {
  const den = (pxPerU, px = [500, 500], room = 'C1') => ({ lop: 'sang', pxPerU, px, room });
  const giu = { C1: ['Đèn nét'] };
  const mem = { 'C1|sang|1|Đèn mềm': den(54, [1100, 782]) };
  assert.equal(soatDen({ 'C1|sang|0|Đèn to': den(108, [2201, 1565]) }, giu), 'cu');
  assert.throws(() => soatDen({ 'C1|sang|0|Đèn to': den(108, [2100, 2000]) }), /Đèn to/);
  assert.equal(soatDen({ ...mem, 'C1|sang|0|Đèn nét': den(108), 'C1|san|2|Sàn': { lop: 'san', pxPerU: 108, px: [3000, 3000], room: 'C1' } }, giu), 'moi');
  assert.throws(() => soatDen({ ...mem, 'C1|sang|0|Đèn to': den(108) }, giu), /Đèn to/);
  assert.throws(() => soatDen({ ...mem, 'C2|sang|0|Đèn nét': den(108, [9, 9], 'C2') }, giu), /C2/);
  assert.throws(() => soatDen({ ...mem, 'C1|sang|0|Đèn nét': den(108, [1100, 1000]) }, giu), /Đèn nét/);
  assert.throws(() => soatDen({ ...mem, 'C1|sang|0|Đèn lạ': { lop: 'sang', room: 'C1' } }, giu), /Đèn lạ/);
});

test('bảng hình đang có: gộp xong không còn hai tên một nội dung', async () => {
  const { readFileSync, existsSync } = await import('node:fs');
  const goc = new URL('../anh/', import.meta.url);
  const lay = (t) => { const f = new URL(t, goc); return existsSync(f) ? readFileSync(f) : null; };
  const { bangAnh, nguon } = gopTrung(docJson('anh/bang-anh.json'), lay);
  const ten = [...new Set(bangAnh.match(/[^"\\:]+\.(?:png|webp|jpg)/g))].filter((t) => lay(nguon.get(t) ?? t));
  assert.ok(ten.length > 900);
  soatTrung(ten.map((t) => [t, lay(nguon.get(t) ?? t)]));
});
