// Cổng đóng gói (GD-135): rút gọn mã không đổi nghĩa, hình trùng gộp một lần, file trùng và hình đèn quá cỡ thì dừng.
import { test, assert, docJson } from './khung.mjs';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { rutGon } from '../artifact/rut-gon.mjs';
import { gopMa } from '../artifact/gop-ma.mjs';
import { gopTrung, gopNho, soatTrung, soatDen } from '../artifact/soat-hinh.mjs';
import { dongGoi } from '../../../../art/C/31-hinh-dien-thoai/goi.mjs';
import { taoGoiNho } from '../src/render/goi-nho.mjs';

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

test('hình nhỏ dồn vào canh/nho và vẫn trỏ đúng file nguồn, hình to, hình phòng và hình màn giữ nguyên chỗ', () => {
  const co = { 'n.webp': 10, 'B/m.webp': 10, 'B/m2.webp': 10, 'to.webp': 2e4, 'p.webp': 10, 'man.webp': 10 };
  const docCo = (t) => (co[t] ? Buffer.alloc(co[t], t === 'B/m2.webp' ? 'B/m.webp' : t) : null);
  const b = { images: { a: { type: 'sprite', file: 'n.webp' }, b: { type: 'block', top: 'B/m.webp', side: 'to.webp' }, c: { type: 'sprite', file: 'B/m2.webp' }, d: { type: 'room', file: 'p.webp' }, e: { type: 'sprite', file: 'man.webp' }, f: { type: 'sprite', file: 'thieu.webp' } }, pictures: { x: 'man.webp' } };
  const { bangAnh, nguon } = gopNho(gopTrung(b, docCo), docCo);
  const { images: h, pictures } = JSON.parse(bangAnh);
  assert.deepEqual([h.a.file, h.b.top, h.b.side, h.c.file, h.d.file, h.e.file, h.f.file, pictures.x], ['canh/nho/n.webp', 'canh/nho/B/m.webp', 'to.webp', 'canh/nho/B/m.webp', 'p.webp', 'man.webp', 'thieu.webp', 'man.webp']);
  assert.equal(nguon.get(h.a.file), 'n.webp');
  assert.ok(docCo(nguon.get(h.b.top)));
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

test('bộ hình nhẹ: mọi hình trong bảng gói ra đều đọc lại được từ đúng gói, mỗi gói tải một lần', async () => {
  const { bangAnh, goi } = dongGoi(bang, (t) => doc(t) ?? Buffer.from(t), ['nhan-vat/viet-ngoai.webp'], { nguoi: ['nhan-vat/*'], canh: ['canh/*', 'thieu.webp'] });
  const daTai = [];
  const nho = taoGoiNho(Object.fromEntries(Object.entries(goi).map(([k, g]) => [k, Object.keys(g)])), async (ten) => { daTai.push(ten); return goi[ten.slice(4)]; });
  assert.ok(nho.co);
  for (const e of Object.values(JSON.parse(bangAnh).images)) assert.match(await nho.lay(e.file), /^data:image\/webp;base64,/);
  assert.match(await nho.lay('nhan-vat/viet-ngoai.webp'), /^data:/);
  assert.equal(daTai.at(-1), 'nho/nguoi');
  assert.equal(nho.lay('the-novent-logo.png'), null);
  assert.equal(taoGoiNho(null).co, false);
});

// gom.mjs chỉ để lẻ hình có trong bảng hình (sau khi gộp) và logo. Mã gọi thẳng url(anh/…) ngoài số đó thì lúc đóng gói mới dừng.
test('mọi url(anh/…) viết thẳng trong mã đều là file gói để lẻ', () => {
  const goc = new URL('../', import.meta.url);
  const hinh = (ten) => (existsSync(new URL(`anh/${ten}`, goc)) ? readFileSync(new URL(`anh/${ten}`, goc)) : null);
  const { bangAnh } = gopNho(gopTrung(JSON.parse(readFileSync(new URL('anh/bang-anh.json', goc), 'utf8')), hinh), hinh);
  const co = new Set(['the-novent-logo.png', ...bangAnh.match(/[^"\\]+\.(?:png|webp|jpg)/g)].filter((t) => !t.startsWith('canh/')).map((t) => `anh/${t}`));
  const goi = readdirSync(new URL('src/', goc), { recursive: true }).filter((p) => p.endsWith('.mjs'))
    .flatMap((p) => [...readFileSync(new URL(`src/${p.replaceAll('\\', '/')}`, goc), 'utf8').matchAll(/url\(["']?(anh\/[^)"'$]+)["']?\)/g)].map(([, f]) => [p, f]));
  assert.ok(goi.length > 20, 'phép dò không thấy lệnh gọi hình nào');
  assert.deepEqual(goi.filter(([, f]) => !co.has(f)), []);
});

test('Scrapmaw 3D gộp thành một file vẫn ra đúng dáng như bản rời, hình đóng gói đều có file', async () => {
  const goc = new URL('../src/trum-3d/', import.meta.url);
  const ma = Object.fromEntries(readdirSync(goc).map((t) => [t, readFileSync(new URL(t, goc), 'utf8').replaceAll('\r\n', '\n')]));
  const chay = async (chinh) => { // gộp phần động tác rồi chạy thử từ data:, import ngoài nhóm đổi sang đường dẫn đủ
    const can = new Set([chinh]);
    for (const t of can) for (const [, f] of ma[t].matchAll(/from '\.\/([\w-]+\.mjs)'/g)) can.add(f);
    const gop = rutGon(gopMa(Object.fromEntries([...can].map((t) => [t, ma[t]])), chinh)).replace(/from\s*'(\.\.\/[^']+)'/g, (_, p) => `from '${new URL(p, goc).href}'`);
    return import(`data:text/javascript;base64,${Buffer.from(gop).toString('base64')}`);
  };
  const [moi, cu] = [await chay('dong-tac-2.mjs'), await import('../src/trum-3d/dong-tac-2.mjs')];
  assert.deepEqual(Object.keys(moi).sort(), Object.keys(cu).sort());
  const dang = (m) => { const d = m.createDongTac2(); let r; for (let t = 0; t < 3; t += 0.02) r = d.capNhat({ boss: { x: 44, z: 6, state: t < 1.5 ? 'p2' : 'dead', cracks: 3, core: { x: 48, z: 6 } }, faceDeg: 40 * t, mauThan: 9, player: { x: 46, z: 4 }, D: () => 6, time: t, dt: 0.02 }); return JSON.stringify(r.dang); };
  assert.equal(dang(moi), dang(cu));
  assert.equal(gopMa(ma, 'noi.mjs').match(/^export const \w+/gm).join(), 'export const HINH,export const noiTrum3D');
  assert.throws(() => gopMa({ 'a.mjs': "import x from './b.mjs';" }, 'a.mjs'), /chưa hiểu/);
  const { HINH } = await import('../src/trum-3d/noi.mjs');
  assert.deepEqual(HINH.filter((t) => !existsSync(new URL(`../anh/${t}`, import.meta.url))), []);
});
