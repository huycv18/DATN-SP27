// UI-10 Trạm dạng menu: mục tiêu bên trái, cụm phòng 3 x 3.
import { el, man, panel, nut, hang, luoi, theVat } from '../bo.mjs';
import { hinhKhoang } from '../hinh-vat.mjs';
import { laFocus } from './chung.mjs';

export const id = 'tram';

export function dung(mo, lam = {}) {
  const o = mo.o.map((p) => {
    const e = theVat({ ten: p.ten, soLuong: p.trangThai, phu: p.ghiChu, chon: p.mucTieu, khoa: p.id, hinh: hinhKhoang(p.id, /^✕/.test(p.trangThai), 'ui-khoang'), lam: p.bam ? () => lam.moPhong?.(p.id) : null });
    return p.mucTieu ? laFocus(e) : e;
  });
  const cum = luoi(o);
  Object.assign(cum.style, { gridTemplateColumns: 'repeat(3, 1fr)', gridAutoRows: 'minmax(216px, 1fr)', alignContent: 'stretch', flex: '1' });
  return man({
    ten: 'Station Ember',
    phu: mo.pha,
    phai: [
      el('div', null, `Tally ${mo.tally}`),
      nut({ chu: 'Sổ tay', phim: 'J', lam: lam.soTay }),
      nut({ chu: 'Bản đồ', phim: 'M', lam: lam.banDo }),
      nut({ chu: 'Menu', phim: 'Esc', lam: lam.tamDung }),
    ],
    than: [
      panel({
        ten: 'Mục tiêu', rong: 440,
        con: [
          el('div', null, mo.nhiemVu),
          mo.thieu.map((t) => hang({ nhan: t.ten, giaTri: `${t.co}/${t.can}`, muc: t.co >= t.can ? 'dat' : 'thieu' })),
          mo.baoMoc && el('div', 'ui-phu', mo.baoMoc),
          mo.loiLuu && el('div', 'ui-ly-do', mo.loiLuu),
        ],
      }),
      panel({ khoa: 'phong', con: cum }),
    ],
    chan: [{ phim: 'J', chu: 'Sổ tay' }, { phim: 'Tab', chu: 'Kho' }, { phim: 'M', chu: 'Bản đồ' }, { phim: 'Esc', chu: 'Menu' }],
  });
}

const o = (idp, ten, trangThai, ghiChu, mucTieu = false, bam = true) => ({ id: idp, ten, trangThai, ghiChu, mucTieu, bam });
const NGAY_DAU = {
  pha: 'Ngày 1, pha Sáng', tally: 0, baoMoc: null, loiLuu: null,
  nhiemVu: 'Lấy Mảnh vỏ Cradle, Dây cáp, Bo mạch về sửa Khoang neo',
  thieu: [{ ten: 'Mảnh vỏ Cradle', co: 0, can: 14 }, { ten: 'Dây cáp đứt', co: 6, can: 6 }],
  o: [
    o('KH06', 'Khoang liên lạc và Shop', '✕ Hỏng', 'Cần cứu Linh'), o('ngu', 'Buồng ngủ đông', '✓ Hoạt động', 'Sang ngày mới'), o('KH07', 'Cảng', '✕ Hỏng', 'Cần cứu Linh'),
    o('kho', 'Kho', '✓ Hoạt động', 'Kho chung'), o('giua', 'Trung tâm kết nối', '', null, false, false), o('KH05', 'Xưởng', '✕ Hỏng', 'Cần cứu Ingrid'),
    o('KH04', 'Khoang neo', '✕ Hỏng', 'Sửa xong mở: Lối vào Station Cinder', true), o('cuakhi', 'Cửa khí', '✓ Hoạt động', 'Ra ngoài bãi vỡ'), o('ENG1', 'Động cơ chính', '✕ Hỏng', 'Cần xong đơn hướng dẫn'),
  ],
};
export const mau = {
  'Ngày đầu': NGAY_DAU,
  'Đã sửa hết': {
    ...NGAY_DAU, pha: 'Ngày 9, pha Tối', tally: 12500, thieu: [], nhiemVu: 'Lắp động cơ, còn thiếu: Van tiết lưu (mua ở Shop bằng Tally), lõi của Scrapmaw (khu sâu Cinder)',
    baoMoc: 'Đạt mốc: Đơn đầu tiên', o: NGAY_DAU.o.map((p) => (p.bam ? { ...p, trangThai: '✓ Hoạt động', ghiChu: 'Hạng cảng 5 (500 RP)' } : p)),
  },
};
