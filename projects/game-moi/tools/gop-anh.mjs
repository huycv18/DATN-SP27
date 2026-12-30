// Gộp các khai báo hình của Art vào greybox-web/anh/bang-anh.json và kiểm: đủ file, tổng dung lượng, khóa trỏ đúng hình.
//   cd projects/game-moi && node tools/gop-anh.mjs [--kiem]
// Art sửa khai-bao-*.json, không sửa bang-anh.json. Quy cách ở greybox-web/anh/DANH-SACH.md.
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ANH = 'greybox-web/anh';
const TRAN_MB = 48; // GDM nâng 2026-12-25 khi đủ phòng Cinder. Chạm mức này thì nạp hình theo vùng ở gần, không nâng nữa: bộ nhớ card đã nhiều
const doc = (p) => JSON.parse(readFileSync(join(ANH, p), 'utf8').replace(/^\uFEFF/, ''));
const LOAI_VE = new Set(['sprite', 'block', 'floor', 'trim', 'room']);
const NOI = new Set(['ingrid', 'linh', 'tikko', 'elonko', 'trumbo']); // người có lời ở chương 1, chân dung người khác chưa đưa vào gói
const pictures = {}; // hình cho màn giao diện: 'KH05:broken', 'ingrid:vui'
// Giữ từ bảng cũ: trời sao và hai khối Ember không gắn mảnh rách.
const images = { 'ENV-01_b': { type: 'sprite', file: 'ENV-01_b.png' } };
const use = { sky: ['ENV-01_b'], 'AN-EMBER:V1:trim': [], 'AN-EMBER:V2:trim': [] };
const icons = {};
for (const p of ['khai-bao-D1.json', 'khai-bao-L2.json', 'khai-bao-troi.json', 'khai-bao-phao.json', 'khai-bao-cua.json', 'khai-bao-net.json', 'khai-bao-chuyen-canh.json', 'tam-concept/A/khai-bao-A.json', 'tam-concept/B/khai-bao-B.json', 'tam-concept/C/khai-bao-C.json',
  'tam-concept/D/khai-bao-D.json', 'tam-concept/D/khai-bao-D-scrapmaw.json', 'tam-concept/D/khai-bao-D-buong.json', 'tam-concept/D/khai-bao-D-ember.json', 'tam-concept/chan-dung/khai-bao-chan-dung.json',
  'tam-concept/E/45/khai-bao-E.json', 'tam-concept/E/khai-bao-NPC.json', 'tam-concept/nen/khai-bao-nen.json',
  ...(existsSync(join(ANH, 'canh')) ? readdirSync(join(ANH, 'canh')).filter((t) => t.endsWith('.json')).sort().map((t) => `canh/${t}`) : []),
  'canh/KH07-giao-thuong-rong/bang.json', 'canh/BEN-EMBER-rong/bang.json']) { // canh/: xuất từ file cảnh PhotoCraft, đè lên. Thư mục *-rong: mảnh nối khung rộng (GD-155) hình phòng cũ
  if (!existsSync(join(ANH, p))) continue;
  const d = doc(p);
  for (const [ten, { nguon, ...o }] of Object.entries(d.images ?? {})) {
    if (o.type === 'portrait' && !NOI.has(o.nguoi)) continue;
    if (ten === 'nen-ket-chuong') continue; // màn kết chương dùng tranh trạm, hình này để dành
    if (o.type === 'background') { pictures[ten] = o.file; continue; }
    if (o.type === 'picture' || o.type === 'portrait') pictures[[o.room ?? o.nguoi, o.state].filter(Boolean).join(':')] = o.file;
    else if (o.type === 'icon') icons[ten.replace(/_icon$/, '')] = o.file;
    // Nền L2 mới đã tối và mềm sẵn, không qua bộ lọc của lớp.
    else if (LOAI_VE.has(o.type)) images[ten] = p === 'khai-bao-L2.json' ? { ...o, asIs: true } : o;
    else throw new Error(`${p}: ${ten} loại lạ ${o.type}`);
  }
  for (const [k, l] of Object.entries(d.use ?? {})) if (l.every((t) => images[t])) use[k] = k.startsWith('canh:') ? [...(use[k] ?? []), ...l] : l; // nhiều chỗ ngoài trời cùng góp vào một cảnh
}
// Khai báo được bỏ hay đổi hình một lớp tranh cảnh, gọi theo tên không kèm số vì số đổi mỗi lần Art xuất lại (GD-208). Không thấy đủ lớp là lỗi.
const loiLop = [];
if (existsSync(join(ANH, 'khai-bao-cua.json'))) {
  const { bo = [], thay = {} } = doc('khai-bao-cua.json');
  const lop = (ten) => Object.keys(images).filter((t) => t.replace(/\|\d+\|/, '|') === ten).sort();
  for (const ten of bo) {
    const ds = lop(ten);
    if (!ds.length) loiLop.push(`không thấy lớp phải bỏ: ${ten}`);
    for (const t of ds) delete images[t];
    for (const k in use) use[k] = use[k].filter((t) => !ds.includes(t));
  }
  for (const [ten, files] of Object.entries(thay)) {
    const ds = lop(ten);
    if (ds.length !== files.length) loiLop.push(`lớp phải đổi ${ten}: cần ${files.length}, thấy ${ds.length}`);
    else ds.forEach((t, i) => { images[t] = { ...images[t], file: files[i] }; });
  }
}
// Điểm khai thác: khóa là mã nội dung, các trạng thái cùng một khóa.
for (const ten of Object.keys(images)) {
  const ma = /^(SLV-\d+)(_\w+)?$/.exec(ten)?.[1];
  if (ma) (use[ma] ??= []).includes(ten) || use[ma].push(ten);
}
// Đèn trên vỏ Cinder: chỗ đặt ở render.mjs.
if (images['ENV-20_vach_on']) Object.assign(use, { 'cinder:den': ['ENV-20_vach_off', 'ENV-20_vach_on'], 'cinder:hieu': ['ENV-20_hieu_off', 'ENV-20_hieu_on'] });
// Hòm trong Cinder dùng hình thùng của nhóm B.
if (images['SLV-111']) use.Container = ['SLV-111'];
if (images['SLV-112']) use['BOX-C6'] = ['SLV-112']; // kho gia cố, mở được sau trận boss
// Dụng cụ trên tay.
for (const ten of Object.keys(images)) {
  if (/^TOL-\d+(_b2)?$/.test(ten)) use[`hold:${ten}`] = [ten];
  if (/^TOL-\d+_(kim|dia|than)$/.test(ten)) use[ten] = [ten]; // hình rời: kim Stasis Gun, đĩa và thân Salvage Cutter
}
// Sinh vật cắt bộ phận có khớp (GD-149): tấm nghỉ mang bảng khớp ở sinh-vat/, dáng nào đã ghép từ bộ phận thì bỏ tấm cũ của dáng đó.
for (const [ma, tam, bo] of [['DL-G01', 'drift', ['alert', 'flee', 'stasis']], ['DL-G04', 'drift', ['alert', 'flee', 'attack', 'stasis']], ['DL-G02', 'drift', ['alert', 'flee', 'stasis']], ['DL-G05', 'drift', ['alert', 'flee', 'attack', 'stasis', 'attack2']]]) {
  const khop = `sinh-vat/${ma}.json`;
  const ten = `${ma}_${tam}`;
  if (!images[ten] || !existsSync(join(ANH, khop))) continue;
  const { type, file, ...con } = images[ten];
  images[ten] = { type, file, khop, ...con };
  use[ma] = use[ma].filter((t) => !bo.some((d) => t === `${ma}_${d}`));
}
// Nền sâu: ba lớp dùng chung bộ L2 của từng khu, bộ cũ màu ấm bỏ.
for (const lop of ['L0', 'L2', 'L3']) delete use[lop];
// Hình chưa khóa nào trỏ tới thì để ngoài bảng, trang khỏi phải tải.
const dung = new Set(Object.values(use).flat());
const cho = Object.keys(images).filter((t) => !dung.has(t));
for (const t of cho) delete images[t];
const ct = existsSync(join(ANH, 'cong-thuc-than.json')) ? doc('cong-thuc-than.json') : null;
const bang = { images, use, icons, pictures, trimSpacing: 3, ...(ct && { formula: { line: ct.mau_net, lineWidth: ct.day_net, left: ct.sang_vach.trai, right: ct.sang_vach.phai, hull: { net: ct.net, sang_vach: ct.sang_vach, go_vat: ct.go_vat, sang: ct.sang, dau_gay: ct.dau_gay, duong_ghep: ct.duong_ghep } } }) };

// Tranh trạm và tranh map (ART-56): không qua khai báo, tên cố định. Vùng bấm của trạm đi cùng bảng.
for (const [k, f] of [['tram:hong', 'tram-hong'], ['tram:da-sua', 'tram-da-sua'], ['map:nen', 'map-khong-chu']]) if (existsSync(join(ANH, `ui/tranh/${f}.webp`))) pictures[k] = `ui/tranh/${f}.webp`;
for (const n of ['ingrid', 'linh']) if (existsSync(join(ANH, `nhan-vat/${n}-tram.webp`))) pictures[`nguoi-tram:${n}`] = `nhan-vat/${n}-tram.webp`; // GD-136
for (const f of ['the-tram', 'toi-giao-thuong', 'toi-di-dem', 'toi-ngu', 'tinh-day', 'dung-viet', 'dung-niamh', 'dung-jonas', 'dung-mei', 'ke-trong', 'dong-co-sang']) if (existsSync(join(ANH, `ui/tranh/${f}.webp`))) pictures[f] = `ui/tranh/${f}.webp`;
if (existsSync(join(ANH, 'ui/tranh/khoang.json'))) bang.khoang = Object.fromEntries(Object.entries(doc('ui/tranh/khoang.json').khoang).map(([k, { tam, vong, huy_hieu }]) => [k, { tam, vong, dau: huy_hieu ?? tam }]));

// Ranh tám vùng, tọa độ map, để biết người chơi đã vào vùng nào.
if (existsSync(join(ANH, 'ui/tranh/map-vung.json'))) bang.vung = doc('ui/tranh/map-vung.json').vung.map((v) => ({ ten: v.ten_en, vong: v.vong_u }));
// Bộ hình giao diện: CSS trong kieu.mjs gọi thẳng theo tên, bảng này để đóng gói và cho phần vẽ trên canvas.
// CHUA_DUNG: hình cho các màn U2 chưa dựng, để ngoài gói. Dựng tới nhóm nào thì bỏ nhóm đó khỏi đây.
const CHUA_DUNG = /^(map-cache|nut-(trai|phai)-(bam|khoa)|cap-|ic-(?!nhiet|chat-thai)|the-vat|khung-canh-bao|gach-mat|mui-ten-so|cuon-|o-vat-pham-(khoa|trong)|o-dung-cu-khoa|dong-khoa|huy-hieu-can-sua|phim-ngan)/;
bang.giaoDien = {};
for (const p of ['ui/khai-bao-ui.json', 'ui/khai-bao-ui-2.json', 'ui/khai-bao-ui-3.json', 'ui/khai-bao-ui-4.json', 'ui/dau/khai-bao-dau.json']) {
  if (existsSync(join(ANH, p))) for (const [k, o] of Object.entries(doc(p).images)) if (!CHUA_DUNG.test(k)) bang.giaoDien[/\/dau\//.test(o.file) ? `dau:${k}` : k] = o.file;
}

// Cỡ hình ghi sẵn để game biết khung của hình bối cảnh mà chưa phải tải (GD-129).
function coHinh(p) {
  const b = readFileSync(p);
  if (b.toString('latin1', 1, 4) === 'PNG') return [b.readUInt32BE(16), b.readUInt32BE(20)];
  const kieu = b.toString('latin1', 12, 16);
  if (kieu === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (kieu === 'VP8L') { const v = b.readUInt32LE(21); return [(v & 0x3fff) + 1, ((v >>> 14) & 0x3fff) + 1]; }
  if (kieu === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  throw new Error(`${p}: không đọc được cỡ hình`);
}
for (const o of Object.values(images)) if (o.type === 'room' && existsSync(join(ANH, o.file))) o.px = coHinh(join(ANH, o.file));

const loi = [...loiLop];
const file = new Set([...Object.values(icons), ...Object.values(pictures), ...Object.values(bang.giaoDien)]);
for (const o of Object.values(images)) for (const f of [o.file, o.top, o.side, ...(o.cells ?? []).flatMap((c) => [c.top, c.side])]) if (f) file.add(f);
let tong = 0;
for (const f of file) { const p = join(ANH, f); if (existsSync(p)) tong += statSync(p).size; else loi.push(`thiếu file ${f}`); }
for (const [k, l] of Object.entries(use)) for (const t of l) if (!images[t]) loi.push(`use ${k} trỏ hình không có: ${t}`);
if (tong > TRAN_MB * 1e6) loi.push(`tổng ${(tong / 1e6).toFixed(1)} MB, quá ${TRAN_MB} MB`);
const chu = `${JSON.stringify(bang, null, 1)}\n`;
const dich = join(ANH, 'bang-anh.json');
// Hai phiên xuất cảnh lệch lượt thì thứ tự cảnh khác nhau, không phải lỗi. Thứ tự lớp trong một cảnh thì vẫn so.
const canhCua = (m) => m.split('|')[0];
const theoCanh = (ds, khoa = (v) => v) => [...ds].sort((a, b) => { const [x, y] = [canhCua(khoa(a)), canhCua(khoa(b))]; return x < y ? -1 : x > y ? 1 : 0; });
const xep = (chuoi) => {
  const d = JSON.parse(chuoi);
  d.images = theoCanh(Object.entries(d.images), ([m]) => m);
  d.use = Object.entries(d.use).sort(([m], [n]) => (m < n ? -1 : 1)).map(([k, l]) => [k, theoCanh(l)]);
  return JSON.stringify(d);
};
if (!process.argv.includes('--kiem')) writeFileSync(dich, chu);
else if (xep(readFileSync(dich, 'utf8')) !== xep(chu)) loi.push('bang-anh.json không khớp khai báo của Art, chạy lại tools/gop-anh.mjs');
if (cho.length) console.log(`Chưa dùng: ${cho.join(', ')}`);
console.log(`${Object.keys(images).length} hình, ${Object.keys(icons).length} icon, ${Object.keys(pictures).length} hình màn, ${file.size} file, ${(tong / 1e6).toFixed(1)} MB`);
for (const l of loi) console.log(`LỖI ${l}`);
console.log(loi.length ? 'HỎNG' : 'ĐẠT');
process.exit(loi.length ? 1 : 0);
