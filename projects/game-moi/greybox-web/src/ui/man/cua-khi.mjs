// UI-11 Cửa khí: kho trang bị, Toolbelt, bộ đồ.
import { el, man, panel, nut, hang, luoi, theVat, chinhSo, trong, oDeo } from '../bo.mjs';
import { hinhMan } from '../hinh-vat.mjs';
import { nhanVat } from '../../data/cai-dat.mjs';
import { giuBom } from '../giu-bom.mjs';
import { laFocus, nutDong, so } from './chung.mjs';
import { laDtMay } from '../man-dt.mjs';
import { napManhDt } from '../manh-dt.mjs';

export const id = 'cua-khi';

export function dung(mo, lam = {}) {
  const di = nut({ chu: mo.bom ? 'Giữ để bơm rồi ra' : mo.xuatPhat.chu, chinh: true, tat: !mo.xuatPhat.ok, lyDo: mo.xuatPhat.lyDo, lam: mo.bom ? null : lam.xuatPhat, khoa: 'di' });
  if (mo.bom && mo.xuatPhat.ok) giuBom(di, mo.bom, lam.xuatPhat);
  const banDo = nut({ chu: 'Bản đồ', phim: 'M', lam: lam.banDo });
  const dt = laDtMay(); // điện thoại: khung như nút Mua ở Shop (GD-210)
  if (dt) { napManhDt(); for (const n of [di, banDo]) n.classList.add('khung-dt', 'dt-anh'); banDo.classList.add('phu'); } // chỉ Sẵn sàng được cam
  const o = mo.o.map((s) => oDeo({ so: s.so, ten: s.ten === 'Trống' ? null : s.ten, coDinh: s.khoa, chon: s.chon, lam: s.khoa ? null : () => lam.chonO?.(s.so - 1) }));
  return man({
    ten: 'Cửa khí',
    phu: mo.phu,
    phai: [banDo, nutDong(lam.dong)],
    than: [
      panel({
        ten: 'Trang bị', rong: 542, khoa: 'trang-bi',
        con: mo.kho.length ? luoi(mo.kho.map((k) => theVat({ ten: k.ten, soLuong: k.daDeo ? '✓ Đang đeo' : 'Chưa đeo', khoa: k.id, lam: () => lam.deo?.(k.id) })))
          : trong('Chưa có món nào ngoài Plasma Tether'),
      }),
      el('div', 'ui-nguoi-deo', [hinhMan(`dung-${nhanVat()}`, 'nguoi'), o]),
      panel({
        ten: 'Bộ đồ', rong: 418, khoa: 'bo-do',
        con: [
          hang({ nhan: 'Oxy', giaTri: mo.boDo.oxy }),
          hang({ nhan: 'Cargo', giaTri: `${mo.boDo.kg} kg` }),
          hang({ nhan: 'Tốc độ', giaTri: `${so(mo.boDo.tocDo)} u/s` }),
          mo.binh.max > 0 && el('div', 'ui-chon-so', [el('span', null, `Bình Oxy, kho còn ${mo.binh.kho}`), chinhSo({ giaTri: mo.binh.n, max: mo.binh.max, doi: (n) => lam.binh?.(n), khoa: 'binh' })]),
        ],
      }),
    ],
    chan: mo.xuatPhat.ok ? laFocus(di) : di,
  });
}

const DAU = {
  phu: 'Chuyến sáng', xuatPhat: { chu: 'Sẵn sàng', ok: true, lyDo: null },
  boDo: { oxy: 360, kg: 30, tocDo: 6 }, binh: { n: 0, max: 0, kho: 0 },
  o: [{ so: 1, ten: 'Plasma Tether', khoa: true, chon: false }, { so: 2, ten: 'Mining Drill', khoa: false, chon: false }, { so: 3, ten: 'Trống', khoa: false, chon: true }, { so: 4, ten: 'Trống', khoa: false, chon: false }],
  kho: [{ id: 'khoan', ten: 'Mining Drill', daDeo: true }],
};
export const mau = {
  'Ngày đầu': DAU,
  'Đủ đồ': {
    ...DAU, boDo: { oxy: 480, kg: 40, tocDo: 6.5 }, binh: { n: 1, max: 2, kho: 5 },
    kho: ['Mining Drill', 'Stasis Gun', 'Plasma Rifle', 'Thermal Cutter', 'Salvage Cutter'].map((ten, i) => ({ id: ten, ten, daDeo: i < 3 })),
  },
  'Đêm, bị khóa': { ...DAU, phu: 'Chuyến đêm', xuatPhat: { chu: 'Đi đêm', ok: false, lyDo: 'Đi đêm mở sau đơn hướng dẫn' } },
};
