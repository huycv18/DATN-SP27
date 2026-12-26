// Cổng hình lúc đóng gói (GD-135): gộp hình trùng, chặn file trùng còn sót, chặn hình đèn lớn quá mức cần.
import { createHash } from 'node:crypto';

const ma = (b) => createHash('sha256').update(b).digest('hex');
const TEN_HINH = /"([^"\\:]+\.(?:png|webp|jpg))"/g; // dấu hai chấm: hình đã nhúng dạng data:
// main.mjs tải phòng ngủ và Trung tâm trước Home theo đầu tên cảnh, nên cảnh đó đứng đầu tên gộp.
const TRUOC = (canh) => (/^(KH01|HUB)-/.test(canh) ? 0 : 1);

/** Hình trùng từng byte dùng chung một tên. Các cảnh có chung hình thì hình đó nằm ở một gói riêng tên ghép từ các cảnh, để không cảnh nào phải tải gói của cảnh khác.
 *  doc(tên): Buffer, hoặc null khi chưa có file. Trả { bangAnh: chữ JSON của bảng mới, nguon: tên mới -> file nguồn }. */
export function gopTrung(bang, doc) {
  const chu = JSON.stringify(bang);
  const nhom = new Map();
  for (const ten of new Set([...chu.matchAll(TEN_HINH)].map(([, t]) => t))) {
    const b = doc(ten);
    if (b) { const m = ma(b); nhom.set(m, [...(nhom.get(m) ?? []), ten]); }
  }
  const doi = new Map();
  const nguon = new Map();
  for (const [m, ds] of nhom) {
    if (ds.length < 2) continue;
    const canh = [...new Set(ds.map((t) => /^canh\/([\w-]+)\//.exec(t)?.[1]))];
    const chung = canh.includes(undefined) ? ds.find((t) => !t.startsWith('canh/'))
      : canh.length === 1 ? ds[0]
        : `canh/${canh.sort((a, b) => TRUOC(a) - TRUOC(b) || (a < b ? -1 : 1)).join('--')}/${m.slice(0, 12)}${/\.\w+$/.exec(ds[0])[0]}`;
    nguon.set(chung, ds[0]);
    for (const t of ds) doi.set(t, chung);
  }
  return { bangAnh: chu.replace(TEN_HINH, (ca, t) => (doi.has(t) ? JSON.stringify(doi.get(t)) : ca)), nguon };
}

/** ds: [[tên, nội dung]]. Hai file cùng nội dung thì dừng. */
export function soatTrung(ds) {
  const co = new Map();
  for (const [ten, noi] of ds) {
    const m = ma(noi);
    if (co.has(m)) throw new Error(`File trùng nhau từng byte: ${co.get(m)} và ${ten}`);
    co.set(m, ten);
  }
}

const DEN_NUA = 54; // px một u. Vệt đèn mềm, nửa cỡ là đủ (ART-81)
/** Hình lớp đèn (lop "sang") nét hơn nửa cỡ mà Art không ghi vào giuCo (tools/canh/den-giu-co.json: cảnh -> tên món) thì dừng.
 *  Trả false khi cổng chưa bật: chưa có danh sách, hoặc chưa hình đèn nào được thu. */
export function soatDen(images, giuCo) {
  const den = Object.entries(images).filter(([, r]) => r.lop === 'sang');
  if (!giuCo || !den.some(([, r]) => r.pxPerU <= DEN_NUA)) return false;
  const to = den.filter(([ten, r]) => !(r.pxPerU <= DEN_NUA) && !giuCo[r.room]?.includes(ten.split('|').pop()));
  if (to.length) throw new Error(`${to.length} hình đèn lớn quá mức cần (${DEN_NUA} px một u), xuất lại bằng xuat.mjs --den-nua-co hoặc ghi vào den-giu-co.json: ${to.map(([ten]) => ten).join('; ')}`);
  return true;
}
