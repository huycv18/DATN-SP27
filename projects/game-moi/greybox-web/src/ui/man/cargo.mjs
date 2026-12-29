// UI-31 Cargo (ban-giao/ui-concept/ux-tung-man.md U1.2): panel bên phải, mô phỏng vẫn chạy. Chủ file: Dev 2.
//   moHinh(ctx, ui)          ui = { chon, n } do chỗ gọi giữ
//   dung(mo, lam)            lam = thaoTac(ctx, ui, { ve, dong })
// Đóng bằng Tab (công cụ xử lý) hoặc Esc (lop.mjs bấm nút có lui).
import { el, nut, thanh, chinhSo, trong, dongMon } from '../bo.mjs';
import { tenVat, LOAI, KHOANG, kiemSua, coTrongKho } from '../../game/index.mjs';
import { phongMucTieu } from '../../tools/tram.mjs';
import { dungTui } from '../tui.mjs';
import { unitKg } from '../../gear/c1.mjs';
import { BOTTLE_ITEM } from '../../gear/so-tam.mjs';
import { nhanPhim } from '../../data/nhan-phim.mjs';

export const id = 'cargo';

const so = (v) => String(Math.round(v * 100) / 100).replace('.', ',');

// Vật liệu mà mục tiêu hiện tại còn cần: mã -> số cần.
function canChoMucTieu(ctx) {
  const dich = ctx.game && phongMucTieu(ctx);
  if (!dich || !KHOANG[dich] || ctx.game.rooms[dich]) return {};
  return Object.fromEntries(kiemSua(ctx, dich).inputs.map((i) => [i.itemId, i.qty]));
}

// Xếp theo thứ nên thả trước: mẫu chết, đồ ngoài mục tiêu (chồng nặng trước), cuối cùng là đồ mục tiêu đang cần.
function cacMon(ctx) {
  const c = ctx.cargo ?? { stacks: [], specimens: [] };
  const can = canChoMucTieu(ctx);
  const vat = c.stacks.filter((s) => s.qty > 0).map((s) => ({
    khoa: s.itemId, ten: tenVat(ctx, s.itemId), max: s.qty, kgMot: s.unitKg, sao: 0, chet: false,
    can: can[s.itemId] ? { co: s.qty + coTrongKho(ctx, s.itemId), can: can[s.itemId] } : null,
  }));
  const mau = c.specimens.map((m) => ({
    khoa: m.uid, uid: m.uid, ten: LOAI[m.speciesId] ?? 'Driftlife', max: 1, kgMot: m.kg, sao: m.live ? m.star : 0, chet: !m.live, can: null,
  }));
  const nhom = (m) => (m.chet ? 0 : m.can ? 2 : 1);
  const ds = [...mau, ...vat].sort((a, b) => nhom(a) - nhom(b) || b.max * b.kgMot - a.max * a.kgMot);
  // Bình Oxy tính kg nên phải thấy trong túi. Không thả được, luôn xếp cuối (ux/dien-thoai.md 3b).
  const binh = ctx.player?.bottles ?? 0;
  if (binh > 0) ds.push({ khoa: 'binh', binh: true, ten: tenVat(ctx, BOTTLE_ITEM), max: binh, kgMot: unitKg(ctx, BOTTLE_ITEM), sao: 0, chet: false, can: null });
  return ds;
}

/** Cách dùng bình theo thiết bị đang cầm. */
function cachDungBinh() {
  const p = nhanPhim('G');
  return p ? `Dùng ${p === 'G' ? 'phím' : 'nút'} ${p}` : 'Dùng nút bình';
}

export function moHinh(ctx, ui = {}) {
  const c = ctx.cargo ?? { kg: 0, capKg: 0 };
  const mon = cacMon(ctx);
  const chon = mon.find((m) => m.khoa === ui.chon) ?? mon[0] ?? null;
  const n = chon ? Math.max(1, Math.min(chon.max, ui.n ?? 1)) : 0;
  const bay = !ctx.trip || ctx.trip.state === 'flying';
  const con = Math.max(0, c.capKg - c.kg);
  return {
    kg: c.kg,
    capKg: c.capKg,
    con: so(con),
    day: c.capKg > 0 && c.kg >= c.capKg - 1e-6,
    mon: mon.map((m) => ({
      khoa: m.khoa, ten: m.ten, soLuong: m.can ? `${m.can.co}/${m.can.can}` : `x${m.max}`, kg: `${so(m.max * m.kgMot)} kg`,
      sao: m.sao, chet: m.chet, can: !!m.can, chon: m.khoa === chon?.khoa, sl: m.max, binh: !!m.binh,
    })),
    chon: chon && {
      ten: chon.ten,
      n,
      max: chon.max,
      binh: !!chon.binh,
      sao: chon.sao,
      chet: chon.chet,
      trong: so(con + n * chon.kgMot), // chỗ trống sau khi thả đúng số đang chọn
      phu: chon.binh ? cachDungBinh() : `${chon.uid ? (chon.chet ? 'Mẫu chết. ' : `Sống ${chon.sao} sao. `) : ''}Thả xong còn ${so(con + n * chon.kgMot)} kg trống`,
      tha: chon.binh ? null : chon.uid ? { uid: chon.uid } : { itemId: chon.khoa, qty: n },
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
  if (globalThis.document?.querySelector?.('.ui-goc.dt-may')) return dungTui(mo, lam); // màn chạm (GD-154)
  const ds = mo.mon.map((m) => {
    const e = dongMon({ ...m, phu: m.can ? 'Đang cần' : null, lam: () => lam.chon?.(m.khoa) });
    if (m.chon) e.dataset.focus = '1';
    return e;
  });
  const c = mo.chon;
  const kg = thanh({ nhan: '', giaTri: mo.kg, toiDa: mo.capKg, chu: `${so(mo.kg)}/${so(mo.capKg)} kg` });
  kg.classList.toggle('day-kg', mo.day);
  const e = el('div', 'ui-cargo', el('section', 'ui-panel', [
    el('div', 'ui-cargo-dau', [el('h2', null, 'Cargo'), nut({ chu: 'Đóng', phim: 'Tab', lui: true, lam: lam.dong })]),
    el('div', 'ui-cargo-so', mo.day ? '▲ Đầy' : `Còn ${mo.con} kg`),
    kg,
    (() => { const o = el('div', 'ui-panel-than', ds.length ? ds : trong('Túi trống')); o.dataset.cuon = 'cargo'; return o; })(),
    c && el('div', 'ui-cargo-day', [
      el('div', 'mon', [el('b', null, c.ten), el('div', 'ui-phu', c.phu)]),
      !c.binh && c.max > 1 ? chinhSo({ giaTri: c.n, min: 1, max: c.max, doi: (n) => lam.datSo?.(n) }) : null,
      !c.binh && nut({ chu: 'Thả', phim: 'R', phimTat: true, chinh: true, khoa: 'tha', tat: !!mo.lyDo, lyDo: mo.lyDo, lam: () => lam.tha?.(c.tha) }),
    ]),
  ]));
  e.dataset.bay = '1';
  return e;
}

// Dữ liệu giả cho xem-ui.html.
const MON = ['Mảnh vỏ Cradle', 'Quặng sắt thiên thạch', 'Dây cáp đứt', 'Bo mạch cháy', 'Đồ Trái Đất vụn', 'Băng nước', 'Tấm thép nén', 'Van tiết lưu']
  .map((ten, i) => ({ khoa: `v${i}`, ten, soLuong: i > 5 ? `${i}/14` : `x${i + 1}`, kg: `${i + 1},4 kg`, sao: 0, chet: false, can: i > 5, chon: i === 1 }));
const GOC = { kg: 18.4, capKg: 30, con: '11,6', day: false, mon: MON, lyDo: null,
  chon: { ten: 'Quặng sắt thiên thạch', n: 1, max: 2, phu: 'Thả xong còn 12,8 kg trống', tha: {} } };
export const mau = {
  'Túi trống': { ...GOC, kg: 0, con: '30', mon: [], chon: null },
  'Có đồ': GOC,
  'Đầy, nhiều món': {
    ...GOC, kg: 30, con: '0', day: true,
    mon: Array.from({ length: 30 }, (_, i) => (i < 3
      ? { khoa: `s${i}`, ten: 'Skitter Ray', soLuong: 'x1', kg: '1,2 kg', sao: 0, chet: true, can: false, chon: false }
      : i < 8 ? { khoa: `s${i}`, ten: 'Driftmoth', soLuong: 'x1', kg: '0,8 kg', sao: 3, chet: false, can: false, chon: i === 4 }
        : { ...MON[i % MON.length], khoa: `m${i}`, soLuong: 'x118', chon: false })),
    chon: { ten: 'Driftmoth', n: 1, max: 1, phu: 'Sống 3 sao. Thả xong còn 0,8 kg trống', tha: {} },
  },
  'Đang ngạt': { ...GOC, lyDo: 'Đang ngạt' },
};
