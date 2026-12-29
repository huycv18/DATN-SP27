// UI-15 Shop: hàng bên trái, chi tiết bên phải.
import { el, man, panel, nut, hang, trong } from '../bo.mjs';
import { hinhVat } from '../hinh-vat.mjs';
import { nutDong } from './chung.mjs';
import { laDtMay, dungShop } from '../man-dt.mjs';

export const id = 'shop';

export function dung(mo, lam = {}) {
  if (laDtMay()) return dungShop(mo, lam); // màn chạm (GD-154)
  const ct = mo.chiTiet;
  return man({
    ten: 'Shop',
    phai: [el('span', 'ui-dam', `${mo.tally} Tally`), nutDong(lam.dong)],
    than: [
      panel({
        rong: 842, khoa: 'hang',
        con: mo.ds.length ? mo.ds.map((d) => {
          const e = hang({ nhan: d.ten, giaTri: d.phu, phu: d.tienTrinh ? 'Cần cho động cơ' : null, chon: d.chon, khoa: d.id, lam: () => lam.chon?.(d.id) });
          if (/^Hết/.test(d.phu)) e.classList.add('het');
          if (d.chon) e.dataset.focus = '1';
          return e;
        }) : trong('Hôm nay không có hàng'),
      }),
      ct && panel({
        khoa: 'chi-tiet', trang: true,
        con: [
          hinhVat(ct.ten, 'ui-hinh-lon'), el('h2', null, ct.ten),
          hang({ nhan: 'Giá', giaTri: `${ct.gia} Tally`, muc: ct.sau < 0 ? 'thieu' : undefined }),
          hang({ nhan: 'Trong kho đang có', giaTri: ct.coSan }),
          el('p', null, ct.sau < 0 ? `Còn thiếu ${-ct.sau} Tally` : `Có ${mo.tally}, mua xong còn ${ct.sau} Tally`),
        ],
      }),
    ],
    chan: ct && nut({ chu: 'Mua', chinh: true, tat: !ct.ok, lyDo: ct.lyDo, lam: lam.mua, khoa: 'mua' }),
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
