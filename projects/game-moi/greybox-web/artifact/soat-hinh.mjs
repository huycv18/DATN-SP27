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

const NHO = 20e3; // byte. Nâng từ 10e3 ở bản 156: thêm khoảng 40 file, 0,6 MB vào gói, chừa chỗ dưới trần 512 file
/** Hình nhỏ của vật ngoài trời luôn nạp cùng một lượt sau Home, nên dồn vào gói canh/nho như gói của một cảnh, cho khỏi chạm trần số file.
 *  Hình phòng và hình các màn giao diện nằm ngoài, vì chỗ khác gọi thẳng. Nhận và trả cùng dạng với gopTrung. */
export function gopNho({ bangAnh, nguon }, doc) {
  const { images, ...khac } = JSON.parse(bangAnh);
  const tenTrong = (o) => [...JSON.stringify(o).matchAll(TEN_HINH)].map(([, t]) => t);
  const giu = new Set(tenTrong([khac, Object.values(images).filter((r) => r.type === 'room')]));
  const doi = new Map();
  for (const t of new Set(tenTrong(images))) {
    if (giu.has(t) || t.startsWith('canh/')) continue;
    const goc = nguon.get(t) ?? t;
    if (doc(goc)?.length < NHO) doi.set(t, [`canh/nho/${t}`, goc]);
  }
  return { bangAnh: bangAnh.replace(TEN_HINH, (ca, t) => (doi.has(t) ? JSON.stringify(doi.get(t)[0]) : ca)), nguon: new Map([...nguon, ...doi.values()]) };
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

// Mức Art chốt (ART-81). Vệt đèn mềm nên nửa cỡ là đủ. Trước khi Art thay bộ hình thì theo cỡ lớn nhất của bộ cũ.
const DEN = { moi: { pxPerU: 54, diem: 1e6 }, cu: { pxPerU: 108, diem: 4e6 } };
/** Hình lớp đèn (lop "sang") lớn quá mức cần thì dừng. giuCo (tools/canh/den-giu-co.json: cảnh -> tên món) là món nét sắc, được giữ 108 px một u.
 *  Trả 'moi' hay 'cu': đang chặn theo mức nào. Có một hình nửa cỡ là theo mức mới. */
export function soatDen(images, giuCo = {}) {
  const den = Object.entries(images).filter(([, r]) => r.lop === 'sang');
  const bo = den.some(([, r]) => r.pxPerU <= DEN.moi.pxPerU) ? 'moi' : 'cu';
  const { pxPerU, diem } = DEN[bo];
  const to = den.filter(([ten, r]) => !(r.pxPerU <= (giuCo[r.room]?.includes(ten.split('|').pop()) ? DEN.cu.pxPerU : pxPerU)) || r.px?.[0] * r.px?.[1] > diem);
  if (to.length) throw new Error(`${to.length} hình đèn lớn quá mức cần (${pxPerU} px một u, ${diem} điểm). Xuất lại bằng xuat.mjs --den-nua-co, món nét sắc thì ghi vào den-giu-co.json: ${to.map(([ten, r]) => `${ten} ${r.pxPerU} px, ${r.px}`).join('; ')}`);
  return bo;
}
