// UI-10 Trạm: bấm thẳng vào khoang trên tranh mặt cắt (ban-giao/ui-concept/ux-tung-man.md U1.3).
// Bảng hình chưa nạp được thì về lưới thẻ 3 x 3 như cũ.
import { el, man, panel, nut, hang, luoi, theVat, phongTranh } from '../bo.mjs';
import { hinhKhoang, hinhMan, vungKhoang } from '../hinh-vat.mjs';
import { laFocus } from './chung.mjs';

export const id = 'tram';

// Mũi tên từ mỗi khoang đi tới đâu: trái, phải, lên, xuống.
const BEN = {
  ngu: [null, 'cuakhi', 'KH05', 'ENG1'], KH05: ['ngu', 'cuakhi', null, 'ngu'], cuakhi: ['KH05', 'kho', null, 'KH06'],
  kho: ['cuakhi', 'KH07', 'cuakhi', 'KH06'], KH07: ['kho', null, 'kho', 'KH06'], KH06: ['KH04', 'KH07', 'kho', 'KH04'],
  KH04: ['ENG1', 'KH06', 'cuakhi', null], ENG1: [null, 'KH04', 'ngu', null],
};
export const benCua = (idp) => Object.fromEntries(['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].map((k, i) => [k, BEN[idp]?.[i] ?? null]));

/** Tranh trạm phủ cả màn, khoang đã sửa thì đắp tranh sáng đèn đúng chỗ. Chưa có hình thì null. */
export function tranhTram(daSua = []) {
  const nen = hinhMan('tram:hong', 'ui-tranh-tram');
  if (!nen) return null;
  return el('div', 'ui-tranh-tram', [nen, daSua.filter((k) => vungKhoang(k)).map((k) => {
    const e = hinhMan('tram:da-sua', 'ui-tranh-tram');
    if (e) e.style.clipPath = `polygon(${vungKhoang(k).vong.map(([x, y]) => `${x}px ${y}px`).join(',')})`;
    return e;
  })]);
}

export function dung(mo, lam = {}) {
  const tranh = tranhTram(mo.daSua ?? mo.o.filter((p) => !p.dau).map((p) => p.id));
  const phong = mo.o.filter((p) => p.bam && vungKhoang(p.id));
  if (!tranh || !phong.length) return luoiThe(mo, lam);
  const e = el('div', 'ui-tram', [
    tranh,
    phong.map((p) => {
      const b = phongTranh({ ...p, vong: vungKhoang(p.id).vong, cho: vungKhoang(p.id).dau, ben: benCua(p.id), lam: () => lam.moPhong?.(p.id) });
      return p.mucTieu ? laFocus(b) : b;
    }),
    el('header', 'ui-dau', [
      el('div', 'ten', [el('h1', null, 'Station Ember'), el('div', 'ui-phu', mo.pha)]),
      el('div', 'ui-phai', [
        el('div', 'ui-dam', `${mo.tally} Tally`),
        nut({ chu: 'Sổ tay', phim: 'J', lam: lam.soTay }),
        nut({ chu: 'Kho', phim: 'Tab', lam: lam.kho }),
        nut({ chu: 'Bản đồ', phim: 'M', lam: lam.banDo }),
        nut({ chu: 'Menu', phim: 'Esc', lam: lam.tamDung }),
      ]),
    ]),
    mo.loiLuu && el('div', 'ui-loi-luu', `▲ ${mo.loiLuu}`),
    el('section', 'ui-panel ui-the-muc-tieu', [
      el('h2', null, mo.nhiemVu),
      mo.thieu.slice(0, 4).map((t) => hang({ nhan: t.ten, giaTri: `${t.co}/${t.can}`, muc: t.co >= t.can ? 'dat' : 'thieu' })),
      mo.baoMoc && el('div', 'ui-phu', mo.baoMoc),
    ]),
  ]);
  e.dataset.tabRieng = '1';
  return e;
}

function luoiThe(mo, lam) {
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

const o = (idp, ten, trangThai, ghiChu, mucTieu = false, bam = true) => ({ id: idp, ten, trangThai, ghiChu, mucTieu, bam, dau: /^✕/.test(trangThai) ? 'hong' : null });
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
