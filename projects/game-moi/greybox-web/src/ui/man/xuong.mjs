// UI-13 Xưởng: tinh chế và chế. UI-16 nâng cấp là thẻ thứ hai.
import { man, panel, nut, hang, chinhSo, trong, xacNhan } from '../bo.mjs';
import { chanNut, hangSo, laFocus, nutDong } from './chung.mjs';

export const id = 'xuong';

const vatLieu = (ds) => ds.map((v) => hang({ nhan: v.ten, giaTri: `có ${v.co} trên cần ${v.can}`, muc: v.co >= v.can ? 'dat' : 'thieu' }));

function phanChe(mo, lam) {
  const ct = mo.chiTiet;
  const che = ct && nut({ chu: 'Chế', chinh: true, tat: !ct.ok, lyDo: ct.lyDo, lam: lam.che, khoa: 'che' });
  return [
    panel({
      ten: 'Công thức', rong: 560, khoa: 'cong-thuc',
      con: mo.ds.length ? mo.ds.map((d) => hang({ nhan: d.ten, giaTri: d.trangThai, muc: d.muc, chon: d.chon, khoa: d.id, lam: () => lam.chon?.(d.id) }))
        : trong('Chưa có công thức mở'),
    }),
    panel({ ten: ct?.ten, phu: ct && `Trong kho đang có ${ct.coSan}`, khoa: 'vat-lieu', trang: !!ct, con: ct ? vatLieu(ct.vatLieu) : null }),
    panel({
      ten: 'Làm', rong: 420,
      con: ct ? [
        ct.max > 1 && hangSo('Số lượng', chinhSo({ giaTri: ct.n, min: 1, max: ct.max, doi: lam.soLuong })),
        ct.ok ? laFocus(che) : che,
        ct.cheThieu && nut({ chu: 'Chế phần thiếu', lam: lam.hoiCheThieu }),
      ] : null,
    }),
  ];
}

function phanNang(mo, lam) {
  const ct = mo.chiTiet;
  const nang = ct && nut({ chu: 'Nâng cấp', chinh: true, tat: !ct.ok, lyDo: ct.lyDo, lam: lam.nang, khoa: 'nang' });
  return [
    panel({
      ten: 'Nâng cấp', rong: 560, khoa: 'nang-cap',
      con: mo.ds.map((d) => hang({ nhan: d.ten, giaTri: d.trangThai, muc: d.muc, chon: d.chon, khoa: d.id, lam: () => lam.chon?.(d.id) })),
    }),
    panel({ ten: ct?.ten, phu: ct?.hieuUng, khoa: 'nang-vat-lieu', trang: !!ct, con: ct ? vatLieu(ct.vatLieu) : null }),
    panel({
      ten: 'Giá', rong: 420,
      con: ct ? [
        hang({ nhan: 'Tally cần', giaTri: ct.tally, muc: ct.coTally >= ct.tally ? 'dat' : 'thieu' }),
        hang({ nhan: 'Đang có', giaTri: ct.coTally }),
        ct.ok ? laFocus(nang) : nang,
      ] : null,
    }),
  ];
}

export function dung(mo, lam = {}) {
  const e = man({
    ten: 'Xưởng',
    phu: 'Xong ngay khi bấm',
    phai: [
      nut({ chu: 'Tinh chế và Chế', chon: mo.the === 'che', lam: () => lam.the?.('che') }),
      nut({ chu: 'Nâng cấp', chon: mo.the === 'nang', lam: () => lam.the?.('nang') }),
    ],
    than: mo.the === 'che' ? phanChe(mo, lam) : phanNang(mo, lam),
    chan: chanNut([{ phim: 'Mũi tên', chu: 'Chọn' }, { phim: 'Esc', chu: 'Đóng' }], [nutDong(lam.dong)]),
  });
  if (mo.hoi) {
    e.append(xacNhan({
      ten: `Chế phần thiếu rồi chế ${mo.hoi.ten}?`,
      heQua: [`Tinh chế trước: ${mo.hoi.tinhChe}`, `Nguyên liệu bị trừ: ${mo.hoi.tru}`],
      dongY: { chu: 'Chế', lam: lam.cheThieu },
      quayLai: { lam: lam.thoiCheThieu },
    }));
  }
  return e;
}

const vl = (ten, co, can) => ({ ten, co, can });
const CHE = {
  the: 'che', hoi: null,
  ds: [
    { id: 'a', ten: 'Tấm thép nén', trangThai: 'Đủ', muc: 'dat', chon: true },
    { id: 'b', ten: 'Bộ kích nguồn', trangThai: 'Thiếu', muc: 'thieu', chon: false },
    { id: 'c', ten: 'Stasis Gun', trangThai: 'Cần bản thiết kế', muc: 'thieu', chon: false },
  ],
  chiTiet: { ten: 'Tấm thép nén', coSan: 2, vatLieu: [vl('Mảnh vỏ Cradle', 24, 4)], n: 1, max: 6, ok: true, lyDo: null, cheThieu: false },
};
export const mau = {
  'Đủ vật liệu': CHE,
  'Thiếu, chế phần thiếu được': { ...CHE, chiTiet: { ...CHE.chiTiet, ok: false, lyDo: 'Không đủ vật liệu', max: 0, cheThieu: true, vatLieu: [vl('Mạch nguồn tái chế', 0, 2)] } },
  'Hỏi chế phần thiếu': { ...CHE, hoi: { ten: 'Bộ kích nguồn', tinhChe: '2 Mạch nguồn', tru: 'Bo mạch hỏng x4, Dây cáp đứt x2' } },
  'Nâng cấp': {
    the: 'nang', hoi: null,
    ds: [{ id: 'oxy', ten: 'Bình Oxy bộ đồ', trangThai: 'Thiếu', muc: 'thieu', chon: true }, { id: 'tui', ten: 'Cargo', trangThai: 'Tối đa', muc: 'dat', chon: false }],
    chiTiet: { ten: 'Bình Oxy bộ đồ', hieuUng: '330 lên 450 Oxy', vatLieu: [vl('Tấm thép nén', 2, 6)], tally: 930, coTally: 120, ok: false, lyDo: 'Cần 930 Tally' },
  },
};
