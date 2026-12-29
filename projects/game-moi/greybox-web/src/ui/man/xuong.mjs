// UI-13 Xưởng: tinh chế và chế. UI-16 nâng cấp là thẻ thứ hai.
import { el, man, panel, nut, hang, chinhSo, trong, xacNhan, tab } from '../bo.mjs';
import { hinhVat, hinhMa, hinhHaiBac } from '../hinh-vat.mjs';
import { cot, nutDong } from './chung.mjs';
import { laDtMay, dungXuong } from '../man-dt.mjs';

export const id = 'xuong';

const vatLieu = (ds) => ds.map((v) => hang({ nhan: v.ten, phu: v.phu, giaTri: `${v.co}/${v.can}`, muc: v.co >= v.can ? 'dat' : 'thieu' }));
const dong = (d, lam, ma) => {
  const e = hang({ nhan: d.ten, ma, muc: d.khoa ? undefined : d.muc, giaTri: (d.khoa && !/Tally$/.test(d.trangThai)) || /^(Đủ|Thiếu)$/.test(d.trangThai) ? '' : d.trangThai, khoaLai: d.khoa, chon: d.chon, khoa: d.id, lam: () => lam.chon?.(d.id) });
  if (d.chon) e.dataset.focus = '1';
  return e;
};

function phanChe(mo, lam) {
  const ct = mo.chiTiet;
  return {
    ds: mo.ds.length ? mo.ds.map((d) => dong(d, lam)) : trong('Chưa có công thức mở'),
    giua: ct && [hinhVat(ct.ten, 'ui-hinh-lon'), el('h2', null, ct.ten), el('div', 'ui-phu', `Trong kho đang có ${ct.coSan}`), vatLieu(ct.vatLieu)],
    phai: ct && [
      ct.max > 1 && el('div', 'ui-chon-so', [el('span', null, 'Số lượng'), chinhSo({ giaTri: ct.n, min: 1, max: ct.max, doi: lam.soLuong })]),
      ct.cheThieu && nut({ chu: 'Chế phần thiếu', lam: lam.hoiCheThieu }),
    ],
    chinh: ct && nut({ chu: 'Chế', chinh: true, tat: !ct.ok, lyDo: ct.lyDo, lam: lam.che, khoa: 'che' }),
  };
}

// Dụng cụ có hình riêng cho bậc 2 thì đặt cạnh bậc 1 để thấy nâng cấp đổi gì.
function hinhNang(ct) {
  const cu = /^TOL-/.test(ct.dich);
  if (cu && ct.moi) return hinhMa(ct.dich, 'ui-hinh-lon');
  const hai = hinhHaiBac(ct.dich, 'ui-hinh-lon');
  if (!hai) return hinhMa(ct.id, 'ui-hinh-lon');
  const cot = (h, i) => el('div', null, [h, el('span', 'ui-phu', `Bậc ${i + 1}`)]);
  return el('div', 'ui-hai-bac', [cot(hai[0], 0), el('b', null, '→'), cot(hai[1], 1)]);
}

function phanNang(mo, lam) {
  const ct = mo.chiTiet;
  return {
    ds: mo.ds.map((d) => dong(d, lam, /^TOL-/.test(d.dich) ? d.dich : d.id)), // dụng cụ có hình theo bậc, đồ của bộ đồ thì hình theo mã nâng cấp
    giua: ct && [hinhNang(ct), el('h2', null, ct.ten), el('div', 'ui-hieu-ung', ct.hieuUng), !ct.xong && vatLieu(ct.vatLieu)],
    phai: ct && !ct.xong && [hang({ nhan: 'Giá', giaTri: `${ct.tally} Tally`, muc: ct.coTally >= ct.tally ? 'dat' : 'thieu' }), hang({ nhan: 'Đang có', giaTri: `${ct.coTally} Tally` }), ct.cheThieu && nut({ chu: 'Tinh chế phần thiếu', lam: lam.hoiCheThieu })],
    chinh: ct && nut({ chu: 'Nâng cấp', chinh: true, tat: !ct.ok, lyDo: ct.lyDo, lam: () => lam.nang?.(), khoa: 'nang' }),
  };
}

export function dung(mo, lam = {}) {
  if (laDtMay()) return dungXuong(mo, lam); // màn chạm (GD-154)
  const p = mo.the === 'che' ? phanChe(mo, lam) : phanNang(mo, lam);
  const trai = cot([tab([
    { ten: 'Chế', chon: mo.the === 'che', lam: () => lam.the?.('che') },
    { ten: 'Nâng cấp', chon: mo.the === 'nang', lam: () => lam.the?.('nang') },
  ]), panel({ khoa: `ds-${mo.the}`, con: p.ds })], 542);
  trai.style.gap = '6px';
  const e = man({
    ten: 'Xưởng',
    phai: nutDong(lam.dong),
    than: [trai, panel({ khoa: 'vat-lieu', trang: !!p.giua, con: p.giua }), panel({ rong: 418, khoa: 'lam', con: p.phai })],
    chan: p.chinh,
  });
  if (mo.hoi) {
    e.append(xacNhan({
      ten: mo.hoi.cau,
      heQua: [`Tinh chế trước: ${mo.hoi.tinhChe}`, `Bị trừ: ${mo.hoi.tru}`],
      dongY: { chu: mo.hoi.chu, lam: () => lam.cheThieu?.() },
      quayLai: { lam: lam.thoiCheThieu },
    }));
  }
  return e;
}

const vl = (ten, co, can) => ({ ten, co, can });
const CHE = {
  the: 'che', hoi: null,
  ds: [
    { id: 'a', ten: 'Tấm thép nén', trangThai: 'Đủ', muc: 'dat', chon: true },
    { id: 'b', ten: 'Bộ kích nguồn', trangThai: 'Thiếu', muc: 'thieu', chon: false },
  ],
  chiTiet: { ten: 'Tấm thép nén', coSan: 2, vatLieu: [vl('Mảnh vỏ Cradle', 24, 4)], n: 1, max: 6, ok: true, lyDo: null, cheThieu: false },
};
export const mau = {
  'Đủ vật liệu': CHE,
  'Thiếu, chế phần thiếu được': { ...CHE, chiTiet: { ...CHE.chiTiet, ok: false, lyDo: 'Không đủ vật liệu', max: 0, cheThieu: true, vatLieu: [vl('Mạch nguồn tái chế', 0, 2)] } },
  'Hỏi chế phần thiếu': { ...CHE, hoi: { cau: 'Chế phần thiếu rồi chế Bộ kích nguồn?', chu: 'Chế', tinhChe: '2 Mạch nguồn', tru: 'Bo mạch hỏng x4, Dây cáp đứt x2' } },
  'Nâng cấp': {
    the: 'nang', hoi: null,
    ds: [{ id: 'oxy', ten: 'Bình Oxy bộ đồ', trangThai: '930 Tally', muc: 'thieu', chon: true }, { id: 'tui', ten: 'Cargo', trangThai: 'Tối đa', muc: 'dat', chon: false }, { id: 'sta', ten: 'Stasis Gun', trangThai: '300 Tally', muc: 'thieu', khoa: true, chon: false }],
    chiTiet: { ten: 'Bình Oxy bộ đồ', hieuUng: '330 lên 450 Oxy', vatLieu: [vl('Tấm thép nén', 2, 6)], tally: 930, coTally: 120, ok: false, lyDo: 'Thiếu 810 Tally, 4 Tấm thép nén' },
  },
};
