// UI-15 Shop: hàng bên trái, chi tiết bên phải.
import { man, panel, nut, hang, trong } from '../bo.mjs';
import { chanNut, laFocus, nutDong } from './chung.mjs';

export const id = 'shop';

export function dung(mo, lam = {}) {
  const ct = mo.chiTiet;
  const mua = ct && nut({ chu: 'Mua', chinh: true, tat: !ct.ok, lyDo: ct.lyDo, lam: lam.mua, khoa: 'mua' });
  return man({
    ten: 'Shop',
    phu: 'Giá cố định, không bán ngược',
    phai: `Tally ${mo.tally}`,
    than: [
      panel({
        ten: 'Hàng', khoa: 'hang',
        con: mo.ds.length ? mo.ds.map((d) => hang({
          nhan: d.tienTrinh ? `◆ ${d.ten}` : d.ten, giaTri: d.phu, muc: d.muc, chon: d.chon, khoa: d.id, lam: () => lam.chon?.(d.id),
        })) : trong('Shop chưa có hàng'),
      }),
      panel({
        ten: ct?.ten, rong: 640, trang: !!ct,
        con: ct ? [
          hang({ nhan: 'Giá', giaTri: `${ct.gia} Tally` }),
          hang({ nhan: 'Trong kho đang có', giaTri: ct.coSan }),
          hang({ nhan: 'Tally còn lại sau khi mua', giaTri: ct.sau < 0 ? `thiếu ${-ct.sau}` : ct.sau, muc: ct.sau < 0 ? 'thieu' : 'dat' }),
        ] : null,
      }),
    ],
    chan: chanNut([{ phim: 'Mũi tên', chu: 'Chọn' }, { phim: 'Esc', chu: 'Đóng' }], [nutDong(lam.dong), ct && (ct.ok ? laFocus(mua) : mua)]),
  });
}

const CO = {
  tally: 2400,
  ds: [
    { id: 'van', ten: 'Van tiết lưu', phu: '2000 Tally', muc: null, tienTrinh: true, chon: true },
    { id: 'vo', ten: 'Mảnh vỏ Cradle', phu: '15 Tally, còn 8', muc: null, tienTrinh: false, chon: false },
    { id: 'binh', ten: 'Bình Oxy nhỏ', phu: 'Hết hàng hôm nay', muc: 'thieu', tienTrinh: false, chon: false },
  ],
  chiTiet: { ten: 'Van tiết lưu x1', gia: 2000, coSan: 0, sau: 400, ok: true, lyDo: null },
};
export const mau = {
  'Đủ tiền': CO,
  'Thiếu tiền': { ...CO, tally: 10, chiTiet: { ...CO.chiTiet, sau: -1990, ok: false, lyDo: 'Không đủ Tally' } },
};
