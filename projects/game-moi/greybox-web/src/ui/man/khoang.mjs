// UI-17 sửa khoang, UI-18 động cơ chính: hộp giữa màn.
import { el, nut, hang } from '../bo.mjs';
import { hinhKhoang } from '../hinh-vat.mjs';
import { hop, laFocus, nutDong } from './chung.mjs';

export const id = 'khoang';

export function dung(mo, lam = {}) {
  const sua = nut({ chu: mo.viec, chinh: true, tat: !mo.ok, lyDo: mo.lyDo, lam: lam.sua, khoa: 'sua' });
  return hop({
    ten: mo.ten,
    than: [
      hinhKhoang(mo.id, true, 'ui-khoang-to'),
      el('div', 'ui-phu', `Sửa xong mở: ${mo.moKhiXong}`),
      mo.nhom.map((g) => [
        g.ten && el('div', null, g.ten),
        g.ds.map((v) => hang({ nhan: v.ten, giaTri: `${v.co}/${v.can}`, muc: v.co >= v.can ? 'dat' : 'thieu' })),
      ]),
    ],
    chan: [nutDong(lam.dong, 'Quay lại'), mo.ok ? laFocus(sua) : sua],
  });
}

const vl = (ten, co, can) => ({ ten, co, can });
export const mau = {
  'Đủ vật liệu': {
    ten: 'Khoang neo', moKhiXong: 'Lối vào Station Cinder', viec: 'Sửa', ok: true, lyDo: null,
    nhom: [{ ten: null, ds: [vl('Mảnh vỏ Cradle', 14, 14), vl('Dây cáp đứt', 6, 6), vl('Bo mạch hỏng', 1, 1)] }],
  },
  'Động cơ, còn thiếu': {
    ten: 'Động cơ giai đoạn 1', moKhiXong: 'Đóng chương 1', viec: 'Lắp giai đoạn', ok: false, lyDo: 'Không đủ vật liệu',
    nhom: [
      { ten: 'Van tiết lưu', ds: [vl('Van tiết lưu', 0, 1)] },
      { ten: 'Lõi của Scrapmaw', ds: [vl('Hạch thủ lĩnh Scrapmaw', 0, 1)] },
      { ten: 'Vật liệu', ds: [vl('Tấm thép nén', 3, 8), vl('Cụm dây dẫn', 8, 8)] },
    ],
  },
};
