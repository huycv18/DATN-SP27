// UI-35 thất bại: chọn một món giữ lại. UI-36 về tới nơi.
import { el, man, panel, nut, hang, luoi, theVat, trong } from '../bo.mjs';
import { chanNut, laFocus } from './chung.mjs';

export const id = 'ket-chuyen';

const the = (m) => ({ ten: m.ten, soLuong: m.soLuong, sao: m.sao, chet: m.chet, phu: m.phu });

function giu(mo, lam) {
  return man({
    ten: 'Chuyến thất bại, chọn 1 món giữ lại',
    phu: mo.phu,
    than: [
      panel({ ten: 'Trong Cargo', khoa: 'loot', con: luoi(mo.loot.map((m) => theVat({ ...the(m), chon: m.chon, khoa: `loot:${m.i}`, lam: () => lam.chonGiu?.(m.i) }))) }),
      panel({
        ten: 'Kết quả', rong: 520, khoa: 'ket-qua',
        con: [
          hang({ nhan: 'Giữ 1 đơn vị', giaTri: mo.giu, muc: 'dat' }),
          el('div', null, 'Mất:'),
          mo.mat.length ? mo.mat.map((d) => el('div', 'ui-phu', d)) : el('div', 'ui-phu', 'Không còn gì'),
          mo.nhiemVu && el('div', null, '✓ Vật nhiệm vụ không mất'),
        ],
      }),
    ],
    chan: chanNut([{ phim: 'Mũi tên', chu: 'Chọn' }, { phim: 'Enter', chu: 'Bấm' }], [laFocus(nut({ chu: 'Giữ món này', chinh: true, lam: lam.giu }))]),
  });
}

function ve(mo, lam) {
  return man({
    ten: mo.tieuDe,
    phu: mo.phu,
    than: [panel({
      ten: mo.nhan, khoa: 'mang-ve',
      con: [
        mo.loot.length ? luoi(mo.loot.map((m) => theVat(the(m)))) : trong(mo.rong),
        mo.giuLai && el('div', null, `Giữ lại được: ${mo.giuLai}`),
        mo.nhiemVu && el('div', null, '✓ Vật nhiệm vụ không mất'),
        mo.baoMoc && el('div', null, mo.baoMoc),
        mo.dongVien && el('div', null, mo.dongVien),
      ],
    })],
    chan: chanNut([{ phim: 'Enter', chu: 'Tiếp tục' }], [laFocus(nut({ chu: 'Tiếp tục', chinh: true, lam: lam.tiepTuc }))]),
  });
}

export const dung = (mo, lam = {}) => (mo.kieu === 'giu' ? giu(mo, lam) : ve(mo, lam));

const m = (i, ten, soLuong, phu, sao = 0, chet = false, chon = false) => ({ i, ten, soLuong, phu, sao, chet, chon });
const LOOT = [m(0, 'Driftmoth', 'x1', '1,2 kg', 3, false, true), m(1, 'Mảnh vỏ Cradle', 'x8', '4 kg'), m(2, 'Skitter Ray', 'x1', '1,8 kg', 0, true)];
export const mau = {
  'Chọn món giữ': { kieu: 'giu', loot: LOOT, giu: 'Driftmoth sống 3 sao', mat: ['Mảnh vỏ Cradle x8', 'Skitter Ray chết'], nhiemVu: true },
  'Về an toàn': { kieu: 've', tieuDe: 'Đã về trạm', phu: 'Ngày 3', nhan: 'Mang về kho: 7 kg', rong: null, loot: LOOT, giuLai: null, nhiemVu: false, baoMoc: 'Đạt mốc: Người đầu tiên' },
  'Chuyến trống': { kieu: 've', tieuDe: 'Đã về trạm', phu: 'Ngày 3', nhan: 'Mang về kho', rong: 'Chuyến trống', loot: [], giuLai: null, nhiemVu: false, baoMoc: null },
};
