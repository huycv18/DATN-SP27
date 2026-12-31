// UI-17 sửa khoang, UI-18 động cơ chính: hộp giữa màn.
import { el, nut, hang } from '../bo.mjs';
import { hinhKhoang } from '../hinh-vat.mjs';
import { hop, laFocus, nutDong } from './chung.mjs';

export const id = 'khoang';

const NOI = { 'Van tiết lưu': 'Mua ở Shop', 'Lõi của Scrapmaw': 'Hạ Scrapmaw', 'Vật liệu': 'Nhặt ngoài bãi vỡ' };

export function dung(mo, lam = {}) {
  const sua = nut({ chu: mo.viec, chinh: true, tat: !mo.ok, lyDo: mo.lyDo, lam: lam.sua, khoa: 'sua' });
  const chan = [nutDong(lam.dong), mo.ok ? laFocus(sua) : sua];
  const ds = (g) => g.ds.map((v) => hang({ nhan: v.ten, giaTri: `${v.co}/${v.can}`, muc: v.co >= v.can ? 'dat' : 'thieu' }));
  if (mo.nhom.length < 2) {
    return hop({ ten: mo.ten, than: [hinhKhoang(mo.id, false, 'ui-khoang-to'), el('b', 'ui-to', `Mở: ${mo.moKhiXong}`), ds(mo.nhom[0])], chan });
  }
  // Động cơ: ba điều kiện đứng ngang hàng, chưa có thì ghi nơi kiếm.
  const e = hop({
    ten: mo.ten,
    than: el('div', 'ui-ba-o', mo.nhom.map((g) => {
      const du = g.ds.every((v) => v.co >= v.can);
      return el('div', `o${du ? ' du' : ''}`, [el('h3', null, [el('i', `dau ${du ? 'dat' : 'thieu'}`), g.ten]), ds(g), !du && el('div', 'ui-phu', NOI[g.ten])]);
    })),
    chan,
  });
  e.querySelector('.ui-hop').classList.add('rong');
  return e;
}

const vl = (ten, co, can) => ({ ten, co, can });
export const mau = {
  'Đủ vật liệu': {
    ten: 'Khoang hãm xoay', moKhiXong: 'Lối vào Station Cinder', viec: 'Sửa', ok: true, lyDo: null,
    nhom: [{ ten: null, ds: [vl('Mảnh vỏ Cradle', 14, 14), vl('Dây cáp đứt', 6, 6), vl('Bo mạch hỏng', 1, 1)] }],
  },
  'Còn thiếu vật liệu': {
    id: 'KH04', ten: 'Khoang hãm xoay', moKhiXong: 'Lối vào Station Cinder', viec: 'Sửa', ok: false, lyDo: 'Không đủ vật liệu',
    nhom: [{ ten: null, ds: [vl('Mảnh vỏ Cradle', 0, 6), vl('Dây cáp đứt', 0, 4), vl('Bo mạch cháy', 0, 1)] }],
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
