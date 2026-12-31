// UI-19 Sổ tay: mục, danh sách, nội dung.
import { el, man, panel, hang } from '../bo.mjs';
import { urlHinh } from '../hinh-vat.mjs';
import { laDtMay, dungSoTay } from '../man-dt.mjs';
import { laFocus, nutDong } from './chung.mjs';

export const id = 'so-tay';

const HINH = { muctieu: 'RES-104', driftlife: 'LIV-114', congthuc: 'RES-106', cachchoi: 'TOL-601' };

// Hình kèm một dòng sổ tay (tờ Tikko vẽ), nền trong, vừa bề ngang khung trắng.
const hinhSo = (f) => {
  const e = el('img');
  Object.assign(e, { alt: '', draggable: false });
  Object.assign(e.style, { width: '100%', height: 'auto' });
  urlHinh(f).then((u) => { e.src = u; });
  return e;
};

export function dung(mo, lam = {}) {
  if (laDtMay()) return dungSoTay(mo, lam, mo.hinh && hinhSo(mo.hinh));
  return man({
    ten: 'Sổ tay',
    phai: laFocus(nutDong(lam.dong)),
    than: [
      panel({ rong: 270, khoa: 'muc', con: mo.muc.map((m) => hang({ nhan: m.ten, ma: HINH[m.id], chon: m.chon, khoa: `muc:${m.id}`, lam: () => lam.chonMuc?.(m.id) })) }),
      panel({
        khoa: 'danh-sach', rong: 476,
        con: mo.ds.map((d) => hang({ nhan: d.ten, giaTri: d.xong ? '' : undefined, muc: d.xong ? 'dat' : undefined, chon: d.chon, khoa: `dong:${d.id}`, lam: () => lam.chonDong?.(d.id) })),
      }),
      panel({ ten: mo.ds.find((d) => d.chon)?.ten, khoa: 'noi-dung', trang: true, con: [mo.hinh ? hinhSo(mo.hinh) : null, ...mo.noiDung.map((c) => el('p', 'ui-doc', c))] }),
    ],
  });
}

const muc = (idm, ten, chon = false) => ({ id: idm, ten, chon });
export const mau = {
  'Mục tiêu': {
    muc: [muc('muctieu', 'Mục tiêu', true), muc('cachchoi', 'Cách chơi')],
    ds: [{ id: 'nay', ten: 'Mục tiêu hiện tại', xong: false, chon: true }, { id: 'a', ten: 'Tỉnh dậy', xong: true, chon: false }],
    noiDung: ['Lấy Mảnh vỏ Cradle, Dây cáp, Bo mạch về sửa Khoang hãm xoay'],
  },
  'Cách chơi': {
    muc: [muc('muctieu', 'Mục tiêu'), muc('cachchoi', 'Cách chơi', true), muc('congthuc', 'Công thức')],
    ds: [{ id: 'bay', ten: 'Bay', xong: false, chon: true }],
    noiDung: ['W A S D để bay. Shift để Dash. Thả phím là tự dừng'],
  },
};
