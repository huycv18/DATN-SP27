// GD-183: tàu ở dock mang màu nghề và chỗ hỏng của món nó gọi. Lớp hình ở anh/ui/tau-hong.*, ghép sẵn thành một tấm
// rồi đi qua đường vẽ tàu như thường, nên dập dềnh, lật ngang và ánh đêm không phải làm lại.
import { urlHinh } from '../ui/hinh-vat.mjs';

export const CHO_HONG = { 'CGO-101': 'va', 'CGO-115': 'cap', 'CGO-116': 'day', 'CGO-161': 'loc', 'CGO-162': 'nhiet', 'CGO-163': 'te', 'CGO-164': 'pin' };
const LE_X = 160;
const LE_Y = 70; // lề đều hai bên để lật ngang vẫn đúng chỗ, đủ cho lớp thò xa nhất (cáp, tia lửa)

/** Lớp vẽ sau tàu, thân tàu (null: hình tàu gốc) và lớp vẽ trước. */
export function lopTau(b, { type, nghe }, mon, chop = false) {
  const ten = [`${type}-${CHO_HONG[mon]}-hong`].filter((k) => b.o[k] && !(chop && CHO_HONG[mon] === 'day'));
  return { sau: ten.filter((k) => b.sau.includes(k)), than: nghe && b.o[nghe] ? nghe : null, truoc: ten.filter((k) => !b.sau.includes(k)) };
}

let tam = null;
let bang = null;
const da = new Map();
function nap() {
  tam = new Image();
  urlHinh('ui/tau-hong.webp').then((u) => { tam.src = u; });
  urlHinh('ui/tau-hong.json').then(async (u) => { bang = typeof u === 'string' ? await (await fetch(u)).json() : u; }).catch((e) => console.warn('tau-hong', e));
}

function ghep(goc, ship, lop) {
  const k = 108 / goc.pxPerU; // hình điện thoại đã thu nhỏ, lớp hỏng tính theo px của hình gốc
  const [w, h] = [goc.img.width * k, goc.img.height * k];
  const c = document.createElement('canvas');
  c.width = Math.round(w) + LE_X * 2;
  c.height = Math.round(h) + LE_Y * 2;
  const g = c.getContext('2d');
  const dan = (ten) => { const [x, y, rong, cao, dx, dy] = bang.o[ten]; g.drawImage(tam, x, y, rong, cao, LE_X + dx, LE_Y + dy, rong, cao); };
  lop.sau.forEach(dan);
  if (lop.than) dan(lop.than); else g.drawImage(goc.img, LE_X, LE_Y, w, h);
  lop.truoc.forEach(dan);
  return { ...goc, img: c, pxPerU: 108, anchorUp: goc.anchorUp * k + LE_Y };
}

/** Hình và dáng của tàu lúc này. e là null khi chưa có lớp hỏng: vẽ hình gốc. */
export function dangTau(goc, ship, mon, time, giam) {
  if (!tam) nap();
  const cho = CHO_HONG[mon];
  // Bình đẩy: trôi nghiêng, tia lửa chớp ngắt quãng. Thuốc tê: giật từng nhịp.
  const xoay = cho === 'day' ? 0.14 : 0;
  const dx = cho === 'te' && !giam && time % 0.7 < 0.1 ? 0.07 : 0;
  if (!bang || !tam.complete || !tam.naturalWidth) return { e: null, xoay, dx };
  const lop = lopTau(bang, ship, mon, !giam && time % 0.9 < 0.12);
  const khoa = [ship.type, lop.than, ...lop.sau, ...lop.truoc, goc.img.width].join('|');
  if (!da.has(khoa)) da.set(khoa, ghep(goc, ship, lop));
  return { e: da.get(khoa), xoay, dx };
}
