// Icon vật phẩm cho mọi màn và cho đồ rơi trong cảnh. Bảng file lấy từ anh/bang-anh.json (icons), nạp một lần lúc mở trang.
// shortcut: màn chỉ có tên hiển thị nên tra icon theo tên. Hai món trùng tên thì lẫn icon, lúc đó cho mô hình mang mã vật.
import { ten_vip_1, ten_vip_2 } from '../data/thoai.mjs';
import { mayManCham } from '../data/cai-dat.mjs';
const MAU_SONG = { 'DL-G01': 'LIV-111', 'DL-G02': 'LIV-112', 'DL-G04': 'LIV-113', 'DL-G05': 'LIV-114' };
const MAU_CHET = { 'DL-G01': 'SMP-111', 'DL-G02': 'SMP-112', 'DL-G04': 'SMP-113', 'DL-G05': 'SMP-114' };
let file = {}; // mã -> đường dẫn
let man = {}; // 'KH05:broken', 'ingrid:vui' -> đường dẫn
let khoangTram = {}; // KH01 -> { tam, vong }: vùng bấm trên tranh trạm, px của khung 1920 x 1080
let vungMap = []; // [{ ten, vong: [vòng đỉnh theo u] }]
let theoTen = new Map(); // tên -> mã, mẫu chết có khóa "✕tên"
let bacCua = () => 1; // món đang ở bậc mấy
const anh = new Map();

// Bản đóng gói nhúng icon thẳng vào bảng (artifact/gom.mjs), lúc đó f đã là dữ liệu hình.
const duong = (f) => (f.startsWith('data:') ? f : `anh/${f}`);

/** icons: { mã: file }. tenCua(mã): tên hiển thị hoặc null. loai: { mã loài: tên }. bac(mã): bậc đang có, từ bậc 2 thì dùng icon "mã_b2" nếu Art đã vẽ. */
export function napHinhVat(icons = {}, tenCua = () => null, loai = {}, bac = () => 1) {
  bacCua = bac;
  file = Object.fromEntries(Object.entries(icons).map(([ma, f]) => [ma, duong(f)]));
  theoTen = new Map();
  for (const ma of Object.keys(file)) { const ten = tenCua(ma); if (ten && !ma.startsWith('UPG') && !ma.endsWith('_b2')) theoTen.set(ten, ma); } // nâng cấp trùng tên dụng cụ, gọi thẳng bằng mã
  for (const [ma, ten] of Object.entries(loai)) { theoTen.set(ten, MAU_SONG[ma]); theoTen.set(`✕${ten}`, MAU_CHET[ma]); }
  for (const ma of Object.keys(file)) anhVat(ma); // tải trước, đồ rơi ra là có hình ngay
}

// Bộ hình nhẹ (GD-151): tre(file) hứa ra data URI khi hình nằm trong gói, null thì lấy file thường. Gói tải hỏng cũng lấy file thường.
let tre = () => null;
// Bản đóng gói dồn hình phần mở đầu vào anh/mo-dau.json, gom.mjs điền tên vào đây. Bảng .json trong đó là object, hình là data URI.
const GOI_MO_DAU = [];
let goiMoDau;
const tuMoDau = (f) => GOI_MO_DAU.includes(f) && (goiMoDau ??= fetch('anh/mo-dau.json').then((r) => r.json())).then((g) => g[f]);
const tuGoi = (f) => tuMoDau(f) || tre(f)?.catch(() => duong(f));
const ganHinh = (e, f) => { const h = tuGoi(f); if (h) h.then((u) => { e.src = u; }); else e.src = duong(f); return e; };

/** Tranh khoang và chân dung cho các màn. */
export function napHinhMan(pictures = {}, khoang = {}, vung = [], lay = () => null) {
  khoangTram = khoang;
  vungMap = vung;
  tre = lay;
  man = pictures;
}
/** Địa chỉ của một file trong anh/: data URI khi file nằm trong gói nhẹ. */
export const urlHinh = (f) => Promise.resolve(tuGoi(f) ?? duong(f));
/** Địa chỉ hình của một khóa, để chờ tải trước. Không có thì null. */
export const srcMan = (khoa) => Promise.resolve(man[khoa] ? tuGoi(man[khoa]) ?? duong(man[khoa]) : null);
/** khoa thử lần lượt, null khi không có hình nào. */
export function hinhMan(khoa, lop) {
  const f = [khoa].flat().map((k) => man[k]).find(Boolean);
  if (!f) return null;
  const e = document.createElement('img');
  Object.assign(e, { alt: '', className: lop, draggable: false });
  return ganHinh(e, f);
}
/** Tranh nền phủ cả màn, nằm sau mọi panel. viTri: object-position của Art, giữ phần chính khi khung đổi tỷ lệ. */
export function nenTranh(khoa, viTri) {
  const e = hinhMan(khoa, 'ui-nen-tranh');
  if (!e) return e;
  e.style.objectPosition = viTri;
  return e;
}
// Hình màn menu (GD-194) gọi thẳng theo đường dẫn như logo, không qua bảng hình nên gói nhẹ không phải khai thêm.
const tepMenu = (ten) => `menu/menu-${ten}.webp`;
// Điện thoại mật độ từ 2x dùng nền 1920, bản 1280 kéo lên là vỡ (GD-203).
const tenNen = () => (mayManCham() && !(globalThis.devicePixelRatio >= 2) ? 'nen-nhe' : 'nen');
export const tepNenMenu = () => tepMenu(tenNen());
export function hinhMenu(ten, lop) {
  const e = document.createElement('img');
  Object.assign(e, { alt: '', className: lop, draggable: false, src: `anh/${tepMenu(ten)}` });
  return e;
}
/** Nền menu phủ cả màn: Home, Thế giới mới, Cách chơi, Cài đặt mở từ Home. */
export const nenMenu = () => hinhMenu(tenNen(), 'ui-nen-menu');
/** Cùng tranh đó để vẽ lên canvas (trình chiếu). Chưa tải xong thì null. */
export function anhNenMenu() {
  if (typeof Image === 'undefined') return null;
  const f = tepNenMenu();
  if (!anh.has(f)) anh.set(f, ganHinh(new Image(), f));
  const e = anh.get(f);
  return e.complete && e.naturalWidth ? e : null;
}
const KHOANG = { giua: 'nen-mo-dau', ngu: 'KH01', cuakhi: 'KH02', kho: 'KH03', ENG1: 'KH13' };
/** Vùng của một khoang trên tranh trạm, null khi bảng hình chưa có. */
export const vungKhoang = (id) => khoangTram[KHOANG[id] ?? id] ?? null;
export const cacVung = () => vungMap;
/** Hình màn để vẽ thẳng lên canvas, nạp ở lần gọi đầu. Chưa tải xong thì null, chỗ gọi vẽ kiểu trơn. */
export function anhMan(khoa) {
  const f = man[khoa];
  if (!f || typeof Image === 'undefined') return null;
  if (!anh.has(f)) anh.set(f, ganHinh(new Image(), f));
  const e = anh.get(f);
  return e.complete && e.naturalWidth ? e : null;
}
export const hinhKhoang = (id, hong, lop) => { const k = KHOANG[id] ?? id; return hinhMan([`${k}:${hong ? 'broken' : 'repaired'}`, k], lop); };
const NGUOI = { Ingrid: 'ingrid', Linh: 'linh', Việt: 'viet', Niamh: 'niamh', Tikko: 'tikko', [ten_vip_1]: 'elonko', [ten_vip_2]: 'trumbo' };
/** Chân dung người nói. Bram chỉ là giọng qua sóng nên hiện bộ đàm. Người chưa có hình thì null. */
export const chanDung = (ten, mat = 'binh_thuong') => (ten === 'Bram' ? hinhMa('STY-111', 'ui-chan-dung vat') : hinhMan([`${NGUOI[ten]}:${mat}`, `${NGUOI[ten]}:binh_thuong`, `${NGUOI[ten]}:vui`], 'ui-chan-dung')); // khách VIP không có mặt thường

/** Mã của món theo tên trên màn: bỏ số lượng, sao, ghi chú trong ngoặc. Không có thì null. */
export function maTheoTen(ten, chet = false) {
  if (typeof ten !== 'string' || !theoTen.size) return null;
  const mat = chet || /✕|chết/.test(ten);
  let t = ten.replace(/^(?:[◆+]\s*)?(?:\d+\s+)?/, '').trim();
  for (;;) {
    const ma = (mat && theoTen.get(`✕${t}`)) || theoTen.get(t);
    if (ma) return ma;
    const gon = t.replace(/\s*(?:x\d+|\([^)]*\)|\d?[★☆✕][^ ]*|\d sao|sống|chết|Chết)$/, '').trim();
    if (gon === t || !gon) return null;
    t = gon;
  }
}

export const maMau = (loai, song) => (song ? MAU_SONG : MAU_CHET)[loai] ?? null;

/** Phần tử <img> của món, null khi chưa có hình (chỗ gọi giữ chữ như cũ). Tên đứng cạnh nên hình không cần đọc lại. */
export const hinhVat = (ten, lop = 'ui-icon', chet = false) => hinhMa(maTheoTen(ten, chet), lop);
/** bac: bỏ trống thì theo bậc đang có. */
export function hinhMa(ma, lop = 'ui-icon', bac = bacCua(ma)) {
  const f = (bac >= 2 && file[`${ma}_b2`]) || file[ma];
  if (!f) return null;
  const e = document.createElement('img');
  Object.assign(e, { src: f, alt: '', className: lop, draggable: false });
  return e;
}

/** Tách chuỗi có "35 Tally" hay "Tally 35" để chữ Tally thành đồng tiền. Chữ vẫn nằm trong phần tử cho máy đọc màn hình. Chưa có hình thì giữ chữ. */
export function tachTien(s) {
  if (!file.TALLY || !s.includes('Tally')) return [s];
  return s.split(/(Tally)/).map((p, i, ds) => {
    if (i % 2 === 0 || !(/(\d|đủ) $/.test(ds[i - 1]) || /^ \d/.test(ds[i + 1]))) return p;
    const e = document.createElement('span');
    e.className = 'ui-tien';
    e.style.backgroundImage = `url("${file.TALLY}")`;
    e.append(p);
    return e;
  }).filter(Boolean);
}

/** Hai icon bậc 1 và bậc 2 của một dụng cụ, null khi chưa vẽ bậc 2. */
export const hinhHaiBac = (ma, lop) => (file[`${ma}_b2`] ? [1, 2].map((bac) => hinhMa(ma, lop, bac)) : null);

/** Hình để vẽ lên canvas. Chưa tải xong thì trả null, chỗ gọi vẽ khối. */
export function anhVat(ma) {
  if (!file[ma] || typeof Image === 'undefined') return null;
  let i = anh.get(ma);
  if (!i) { anh.set(ma, i = new Image()); i.src = file[ma]; }
  return i.complete && i.naturalWidth ? i : null;
}
