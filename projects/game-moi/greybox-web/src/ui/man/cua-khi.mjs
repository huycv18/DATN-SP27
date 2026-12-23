// UI-11 Cửa khí: kho trang bị, Toolbelt, bộ đồ.
import { man, panel, nut, hang, luoi, theVat, chinhSo, trong } from '../bo.mjs';
import { chanNut, cot, hangSo, laFocus, nutDong, so } from './chung.mjs';

export const id = 'cua-khi';

export function dung(mo, lam = {}) {
  const di = nut({ chu: mo.xuatPhat.chu, chinh: true, tat: !mo.xuatPhat.ok, lyDo: mo.xuatPhat.lyDo, lam: lam.xuatPhat, khoa: 'di' });
  return man({
    ten: 'Cửa khí',
    phu: mo.phu,
    than: [
      panel({
        ten: 'Kho trang bị', khoa: 'trang-bi',
        con: mo.kho.length ? luoi(mo.kho.map((k) => theVat({ ten: k.ten, soLuong: k.daDeo ? '✓ Đang đeo' : 'Chưa đeo', chon: k.daDeo, khoa: k.id, lam: () => lam.deo?.(k.id) })))
          : trong('Chưa có món nào ngoài Plasma Tether'),
      }),
      cot([
        panel({
          ten: 'Toolbelt',
          con: mo.o.map((s) => hang({
            nhan: `Ô ${s.so}`, giaTri: s.khoa ? `${s.ten} (cố định)` : s.ten, chon: s.chon, khoa: `o${s.so}`,
            lam: s.khoa ? null : () => lam.chonO?.(s.so - 1),
          })),
        }),
        panel({
          ten: 'Bộ đồ',
          con: [
            hang({ nhan: 'Oxy, sức chứa, tốc độ', giaTri: `${mo.boDo.oxy}, ${mo.boDo.kg} kg, ${so(mo.boDo.tocDo)} u/s` }),
            mo.binh.max > 0 ? hangSo(`Bình Oxy (kho còn ${mo.binh.kho})`, chinhSo({ giaTri: mo.binh.n, max: mo.binh.max, doi: (n) => lam.binh?.(n), khoa: 'binh' }))
              : hang({ nhan: 'Bình Oxy', giaTri: 'Chưa có trong kho' }),
            nut({ chu: 'World Map', phim: 'M', lam: lam.banDo }),
          ],
        }),
      ], 640),
    ],
    chan: chanNut([{ phim: '1-4', chu: 'Chọn ô' }, { phim: 'Esc', chu: 'Quay lại' }], [nutDong(lam.dong, 'Quay lại'), mo.xuatPhat.ok ? laFocus(di) : di]),
  });
}

const DAU = {
  phu: 'Chuẩn bị chuyến ngoài bãi vỡ', xuatPhat: { chu: 'Sẵn sàng', ok: true, lyDo: null },
  boDo: { oxy: 330, kg: 30, tocDo: 6 }, binh: { n: 0, max: 0, kho: 0 },
  o: [{ so: 1, ten: 'Plasma Tether', khoa: true, chon: false }, { so: 2, ten: 'Mining Drill', khoa: false, chon: false }, { so: 3, ten: 'Trống', khoa: false, chon: true }, { so: 4, ten: 'Trống', khoa: false, chon: false }],
  kho: [{ id: 'khoan', ten: 'Mining Drill', daDeo: true }],
};
export const mau = {
  'Ngày đầu': DAU,
  'Đủ đồ': {
    ...DAU, boDo: { oxy: 450, kg: 40, tocDo: 6.5 }, binh: { n: 1, max: 2, kho: 5 },
    kho: ['Mining Drill', 'Stasis Gun', 'Plasma Rifle', 'Thermal Cutter', 'Salvage Cutter'].map((ten, i) => ({ id: ten, ten, daDeo: i < 3 })),
  },
  'Đêm, bị khóa': { ...DAU, phu: 'Chuyến đêm (số thử)', xuatPhat: { chu: 'Đi đêm', ok: false, lyDo: 'Đi đêm mở sau đơn hướng dẫn' } },
};
