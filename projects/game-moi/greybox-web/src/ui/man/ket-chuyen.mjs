// UI-35 thất bại: chọn một món giữ lại. UI-36 về tới nơi.
import { el, man, panel, nut, luoi, theVat, trong } from '../bo.mjs';
import { hinhVat } from '../hinh-vat.mjs';
import { laFocus } from './chung.mjs';
import { laDtMay, dungKetChuyen } from '../man-dt.mjs';

export const id = 'ket-chuyen';

const the = (m) => ({ ten: m.ten, soLuong: m.soLuong, sao: m.sao, chet: m.chet, phu: m.phu });

function giu(mo, lam) {
  const chon = mo.loot.find((m) => m.chon);
  return man({
    ten: 'Chọn 1 món giữ lại',
    phu: mo.phu,
    than: [
      panel({ khoa: 'loot', con: luoi(mo.loot.map((m) => theVat({ ...the(m), chon: m.chon, khoa: `loot:${m.i}`, lam: () => lam.chonGiu?.(m.i) }))) }),
      panel({
        ten: 'Giữ lại', rong: 418, khoa: 'ket-qua', trang: true,
        con: [
          chon && hinhVat(chon.ten, 'ui-hinh-lon', chon.chet), el('b', 'ui-to', mo.giu),
          el('p', null, mo.mat.length ? 'Các món còn lại sẽ mất' : 'Không mất món nào khác'),
          mo.nhiemVu && el('div', null, [el('i', 'dau dat'), 'Vật nhiệm vụ không mất']),
        ],
      }),
    ],
    chan: laFocus(nut({ chu: 'Giữ món này', chinh: true, lam: lam.giu })),
  });
}

function ve(mo, lam) {
  return man({
    ten: mo.tieuDe,
    phu: mo.loot.length ? mo.nhan : null, // chuyến trống thì không có gì để kể
    than: panel({
      khoa: 'mang-ve',
      con: [
        mo.loot.length ? luoi(mo.loot.map((m) => theVat(the(m)))) : trong(mo.rong),
        mo.giuLai && el('div', null, `Giữ lại được: ${mo.giuLai}`),
        mo.nhiemVu && el('div', null, [el('i', 'dau dat'), 'Vật nhiệm vụ không mất']),
        mo.baoMoc && el('div', null, mo.baoMoc),
        mo.dongVien && el('div', 'ui-to', mo.dongVien),
      ],
    }),
    chan: laFocus(nut({ chu: 'Tiếp tục', phim: 'Enter', chinh: true, lam: lam.tiepTuc })),
  });
}

export const dung = (mo, lam = {}) => {
  if (laDtMay()) return dungKetChuyen(mo, lam); // màn chạm (GD-154)
  return mo.kieu === 'giu' ? giu(mo, lam) : ve(mo, lam);
};

const m = (i, ten, soLuong, phu, sao = 0, chet = false, chon = false) => ({ i, ten, soLuong, phu, sao, chet, chon });
const LOOT = [m(0, 'Driftmoth', 'x1', '1,2 kg', 3, false, true), m(1, 'Mảnh vỏ Cradle', 'x8', '4 kg'), m(2, 'Skitter Ray', 'x1', '1,8 kg', 0, true)];
export const mau = {
  'Chọn món giữ': { kieu: 'giu', loot: LOOT, giu: 'Driftmoth sống 3 sao', mat: ['Mảnh vỏ Cradle x8', 'Skitter Ray chết'], nhiemVu: true },
  'Về an toàn': { kieu: 've', tieuDe: 'Đã về trạm', phu: 'Ngày 3', nhan: 'Mang về kho: 7 kg', rong: null, loot: LOOT, giuLai: null, nhiemVu: false, baoMoc: 'Đạt mốc: Người đầu tiên' },
  'Chuyến trống': { kieu: 've', tieuDe: 'Đã về trạm', phu: 'Ngày 3', nhan: 'Mang về kho: 0 kg', rong: 'Chuyến trống', loot: [], giuLai: null, nhiemVu: false, baoMoc: null },
};
