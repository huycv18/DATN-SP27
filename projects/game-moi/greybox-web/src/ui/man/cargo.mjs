// UI-31 Cargo (ux-ui.md 2.14): panel bên phải, mô phỏng vẫn chạy. Chủ file: Dev 2.
//   moHinh(ctx, ui)          ui = { chon, n } do chỗ gọi giữ
//   dung(mo, lam)            lam = thaoTac(ctx, ui, { ve, dong })
// Đóng bằng Tab (công cụ xử lý) hoặc Esc (lop.mjs bấm nút có lui).
import { el, panel, nut, luoi, theVat, thanh, oTrangBi, chinhSo, trong } from '../bo.mjs';
import { tenVat, LOAI, TRANG_BI } from '../../game/index.mjs';

export const id = 'cargo';

const so = (v) => String(Math.round(v * 100) / 100).replace('.', ',');

function cacMon(ctx) {
  const c = ctx.cargo ?? { stacks: [], specimens: [] };
  const vat = c.stacks.filter((s) => s.qty > 0).map((s) => ({
    khoa: s.itemId, ten: tenVat(ctx, s.itemId), max: s.qty, kgMot: s.unitKg, sao: 0, chet: false,
  }));
  const mau = c.specimens.map((m) => ({
    khoa: m.uid, uid: m.uid, ten: LOAI[m.speciesId] ?? 'Driftlife', max: 1, kgMot: m.kg, sao: m.live ? m.star : 0, chet: !m.live,
  }));
  return [...vat, ...mau];
}

export function moHinh(ctx, ui = {}) {
  const c = ctx.cargo ?? { kg: 0, capKg: 0 };
  const mon = cacMon(ctx);
  const chon = mon.find((m) => m.khoa === ui.chon) ?? mon[0] ?? null;
  const n = chon ? Math.max(1, Math.min(chon.max, ui.n ?? 1)) : 0;
  const slots = ctx.gear?.slots ?? ctx.game?.loadout ?? [];
  const bay = !ctx.trip || ctx.trip.state === 'flying';
  return {
    kg: c.kg,
    capKg: c.capKg,
    day: c.capKg > 0 && c.kg >= c.capKg - 1e-6,
    trangBi: slots.map((t, i) => ({
      so: i + 1,
      ten: t ? TRANG_BI[t]?.ten ?? t : null,
      dan: t ? ctx.gear?.ammo?.[t] ?? null : null,
      dung: i === (ctx.gear?.active ?? 0),
    })),
    mon: mon.map((m) => ({ khoa: m.khoa, ten: m.ten, soLuong: `x${m.max}`, sao: m.sao, chet: m.chet, chon: m.khoa === chon?.khoa })),
    chon: chon && {
      ten: chon.ten,
      n,
      max: chon.max,
      phu: `${so(n * chon.kgMot)} kg${chon.uid ? (chon.chet ? ', mẫu chết' : `, sống ${chon.sao} sao`) : ''}`,
      tha: chon.uid ? { uid: chon.uid } : { itemId: chon.khoa, qty: n },
    },
    lyDo: bay ? null : (ctx.player?.oxygen ?? 0) <= 0 ? 'Đang ngạt' : 'Chuyến đã kết thúc',
  };
}

export const thaoTac = (ctx, ui, { ve, dong }) => ({
  dong,
  chon: (khoa) => { ui.chon = khoa; ui.n = 1; ve(); },
  datSo: (n) => { ui.n = n; ve(); },
  tha: (data) => { ctx.events.emit('cargo:drop', data); ui.n = 1; ve(); },
});

export function dung(mo, lam = {}) {
  const the = mo.mon.map((m) => {
    const e = theVat({ ten: m.ten, soLuong: m.soLuong, sao: m.sao, chet: m.chet, chon: m.chon, khoa: m.khoa, lam: () => lam.chon?.(m.khoa) });
    if (m.chon) e.dataset.focus = '1';
    return e;
  });
  const dau = el('div', 'ui-cargo-dau', [el('h2', null, 'Cargo'), nut({ chu: 'Đóng', phim: 'Tab', lui: true, lam: lam.dong })]);
  const kg = thanh({ nhan: mo.day ? 'Đầy' : 'Khối lượng', giaTri: mo.kg, toiDa: mo.capKg, chu: `${so(mo.kg)} / ${so(mo.capKg)} kg` });
  const tb = el('div', 'ui-cargo-tb', mo.trangBi.map((s) => oTrangBi({ phim: s.so, ten: s.ten, dan: s.dan, dangCam: s.dung })));
  const p = panel({ khoa: 'cargo', con: [the.length ? luoi(the) : trong('Túi trống')] });
  p.prepend(dau, kg, tb);
  const c = mo.chon;
  if (c) {
    p.append(el('div', 'ui-cargo-day', [
      el('div', 'mon', [el('b', null, c.ten), el('div', 'ui-phu', c.phu)]),
      c.max > 1 ? chinhSo({ giaTri: c.n, min: 1, max: c.max, doi: (n) => lam.datSo?.(n) }) : null,
      nut({ chu: 'Thả', phim: 'R', phimTat: true, chinh: true, khoa: 'tha', tat: !!mo.lyDo, lyDo: mo.lyDo, lam: () => lam.tha?.(c.tha) }),
    ]));
  }
  const goc = el('div', 'ui-cargo', p);
  goc.dataset.bay = '1';
  return goc;
}

// Dữ liệu giả cho xem-ui.html.
const TB = [
  { so: 1, ten: 'Plasma Tether', dan: null, dung: true }, { so: 2, ten: 'Mining Drill', dan: null, dung: false },
  { so: 3, ten: 'Plasma Rifle', dan: 24, dung: false }, { so: 4, ten: null, dan: null, dung: false },
];
const MON = ['Mảnh vỏ Cradle', 'Quặng sắt thiên thạch', 'Dây cáp', 'Bo mạch', 'Đồ Trái Đất vụn', 'Băng nước', 'Tấm thép nén', 'Van tiết lưu']
  .map((ten, i) => ({ khoa: `v${i}`, ten, soLuong: `x${i + 1}`, sao: 0, chet: false, chon: i === 1 }));
const GOC = { kg: 18.4, capKg: 30, day: false, trangBi: TB, mon: MON, lyDo: null,
  chon: { ten: 'Quặng sắt thiên thạch', n: 1, max: 2, phu: '1,2 kg', tha: {} } };
export const mau = {
  'Túi trống': { ...GOC, kg: 0, mon: [], chon: null },
  'Có đồ': GOC,
  'Đầy, nhiều món': {
    ...GOC, kg: 30, day: true,
    mon: Array.from({ length: 30 }, (_, i) => (i % 7 === 3
      ? { khoa: `s${i}`, ten: 'Skitter Ray', soLuong: 'x1', sao: 0, chet: true, chon: false }
      : i % 5 === 2 ? { khoa: `s${i}`, ten: 'Driftmoth', soLuong: 'x1', sao: 3, chet: false, chon: i === 2 }
        : { ...MON[i % MON.length], khoa: `m${i}`, soLuong: 'x118', chon: false })),
    chon: { ten: 'Driftmoth', n: 1, max: 1, phu: '1,2 kg, sống 3 sao', tha: {} },
  },
  'Đang ngạt': { ...GOC, lyDo: 'Đang ngạt' },
};
