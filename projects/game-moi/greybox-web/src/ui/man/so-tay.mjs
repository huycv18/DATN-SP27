// UI-19 Sổ tay: mục, danh sách, nội dung.
import { el, man, panel, nut } from '../bo.mjs';
import { chanNut, laFocus, nutDong } from './chung.mjs';

export const id = 'so-tay';

export function dung(mo, lam = {}) {
  return man({
    ten: 'Sổ tay',
    than: [
      panel({ ten: 'Mục', rong: 340, con: mo.muc.map((m) => nut({ chu: m.ten, chon: m.chon, khoa: `muc:${m.id}`, lam: () => lam.chonMuc?.(m.id) })) }),
      panel({
        khoa: 'danh-sach', rong: 500,
        con: mo.ds.map((d) => nut({ chu: d.xong ? `✓ ${d.ten}` : d.ten, chon: d.chon, khoa: `dong:${d.id}`, lam: () => lam.chonDong?.(d.id) })),
      }),
      panel({ ten: mo.ds.find((d) => d.chon)?.ten, khoa: 'noi-dung', trang: true, con: mo.noiDung.map((c) => el('div', null, c)) }),
    ],
    chan: chanNut([{ phim: 'J', chu: 'Đóng' }, { phim: 'Esc', chu: 'Đóng' }], [laFocus(nutDong(lam.dong, 'Đóng', true))]),
  });
}

const muc = (idm, ten, chon = false) => ({ id: idm, ten, chon });
export const mau = {
  'Mục tiêu': {
    muc: [muc('muctieu', 'Mục tiêu', true), muc('cachchoi', 'Cách chơi')],
    ds: [{ id: 'nay', ten: 'Mục tiêu hiện tại', xong: false, chon: true }, { id: 'a', ten: 'Tỉnh dậy', xong: true, chon: false }],
    noiDung: ['Lấy Mảnh vỏ Cradle, Dây cáp, Bo mạch về sửa Khoang neo'],
  },
  'Cách chơi': {
    muc: [muc('muctieu', 'Mục tiêu'), muc('cachchoi', 'Cách chơi', true), muc('congthuc', 'Công thức')],
    ds: [{ id: 'bay', ten: 'Bay', xong: false, chon: true }],
    noiDung: ['W A S D để bay. Shift để Dash. Space để phanh'],
  },
};
