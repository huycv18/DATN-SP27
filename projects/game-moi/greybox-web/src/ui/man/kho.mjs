// UI-12 Kho. Màn mẫu của bộ khung: moHinh là hàm thuần, dung chỉ dựng từ mô hình, mau là dữ liệu cho xem-ui.
//   moHinh(ctx, ui) -> mô hình   |   dung(mo, lam) -> phần tử   |   lam = { dong, datLoc(id), chon(khoa) }
//   ui = { loc, chon } do chỗ gọi giữ.
import { el, man, panel, nut, hang, luoi, theVat } from '../bo.mjs';
import { hinhMan } from '../hinh-vat.mjs';
import { laDtMay, dungKho } from '../man-dt.mjs';
import { tenVat, LOAI, TRANG_BI, KHOANG } from '../../game/index.mjs';
import { VIP, batVip } from '../../game/fizzo.mjs';

export const id = 'kho';

// Sáu nhóm theo ux-tung-man.md U2.1. Hình: mã icon đại diện.
export const NHOM = {
  vatlieu: ['Vật liệu', 'RES-101'], linhkien: ['Linh kiện', 'COM-104'], mausong: ['Mẫu sống', 'LIV-114'], mauchet: ['Mẫu chết', 'SMP-114'], vattu: ['Vật tư', 'CON-101'],
};
const NHOM_CUA = { RawMaterial: 'vatlieu', RefinedMaterial: 'vatlieu', BiologicalMaterial: 'vatlieu', Component: 'linhkien' };

const so = (v) => String(Math.round(v * 100) / 100).replace('.', ',');

function monTrongKho(ctx) {
  const { items = {}, specimens = [] } = ctx.game.storage;
  const ds = [];
  for (const [itemId, qty] of Object.entries(items)) {
    if (!(qty > 0)) continue;
    const dn = ctx.c1.ItemDefinition.find((v) => v.ItemDefinitionID === itemId);
    const kg = Number(dn?.UnitWeightKg ?? 0);
    ds.push({ khoa: itemId, nhom: NHOM_CUA[dn?.Category] ?? 'vattu', ten: tenVat(ctx, itemId), soLuong: qty, kg: kg * qty, sao: 0, chet: false });
  }
  // Mẫu vật gộp theo loài và sao. Mẫu chết không có sao.
  const gop = new Map();
  for (const m of specimens) {
    const khoa = `${m.speciesId}:${m.live ? m.star : 0}`;
    const o = gop.get(khoa) ?? { khoa: `mau:${khoa}`, nhom: m.live ? 'mausong' : 'mauchet', ten: LOAI[m.speciesId] ?? 'Driftlife', soLuong: 0, kg: 0, sao: m.live ? m.star : 0, chet: !m.live };
    o.soLuong += 1;
    o.kg += m.kg;
    gop.set(khoa, o);
  }
  ds.push(...gop.values());
  for (const bp of ctx.game.blueprints ?? []) {
    const tb = Object.values(TRANG_BI).find((t) => t.blueprint === bp);
    ds.push({ khoa: bp, nhom: 'vattu', ten: tb ? `Bản thiết kế ${tb.ten}` : 'Bản thiết kế', soLuong: 1, kg: 0, sao: 0, chet: false });
  }
  return ds.sort((a, b) => a.ten.localeCompare(b.ten, 'vi') || b.sao - a.sao);
}

// Công thức, khoang và nâng cấp có dùng món này.
function dungCho(ctx, itemId) {
  const ds = (ctx.c1.Recipe ?? []).filter((r) => r.inputs.some((i) => i.itemId === itemId)).map((r) => {
    if (r.OutputID) return tenVat(ctx, r.OutputID);
    const k = Object.values(KHOANG).find((x) => x.congThuc === r.RecipeID);
    if (k) return `Sửa ${k.ten}`;
    return ctx.c1.UpgradeLevel?.some((u) => u.CostRecipeID === r.RecipeID) ? 'Nâng cấp' : null;
  });
  const dung = [...new Set(ds.filter(Boolean))];
  if (!dung.length && batVip(ctx)) {
    const [, loai, sao] = itemId.split(':');
    if (VIP.some((v) => v.mon.inputs.some((i) => i.itemId === itemId)
      || (v.mon.inputs[0].itemId === loai && v.sao.includes(Number(sao))))) dung.push('Dùng cho đơn đặt riêng');
  }
  return dung;
}

export function moHinh(ctx, ui = {}) {
  const tat = monTrongKho(ctx);
  const coNhom = Object.keys(NHOM).filter((n) => tat.some((m) => m.nhom === n));
  const loc = coNhom.includes(ui.loc) ? ui.loc : null;
  const khop = tat.filter((m) => (!loc || m.nhom === loc));
  const dangChon = khop.find((m) => m.khoa === ui.chon) ?? khop[0];
  return {
    loc,
    chiTiet: dangChon ? {
      khoa: dangChon.khoa, ten: dangChon.ten, soLuong: dangChon.soLuong, sao: dangChon.sao, chet: dangChon.chet,
      kgMoi: dangChon.kg > 0 ? `${so(dangChon.kg / dangChon.soLuong)} kg` : null, dung: dungCho(ctx, dangChon.khoa),
    } : null,
    boLoc: coNhom.map((n) => ({ id: n, ten: NHOM[n][0] })),
    rong: tat.length ? null : 'Kho chưa có gì. Ra ngoài nhặt về.',
    nhom: coNhom.map((n) => ({
      ten: NHOM[n][0],
      muc: khop.filter((m) => m.nhom === n).map((m) => ({
        khoa: m.khoa, ten: m.ten, soLuong: `x${m.soLuong}`, phu: m.kg > 0 ? `${so(m.kg)} kg` : null, sao: m.sao, chet: m.chet,
      })),
    })).filter((g) => g.muc.length),
  };
}

export function dung(mo, lam = {}) {
  if (laDtMay()) return dungKho(mo, lam); // màn chạm (GD-154)
  const phai = [nut({ chu: 'Đóng', phim: 'Esc', lui: true, lam: lam.dong })];
  if (mo.rong) return man({ ten: 'Kho', phai, than: el('div', 'ui-rong', [hinhMan('ke-trong'), el('p', null, mo.rong)]) });
  const muc = mo.nhom.flatMap((g) => g.muc);
  return man({
    ten: 'Kho',
    phai,
    than: [
      panel({
        rong: 270, khoa: 'nhom',
        con: [{ id: null, ten: 'Tất cả' }, ...mo.boLoc].map((b) => hang({ nhan: b.ten, ma: NHOM[b.id]?.[1] ?? 'SLV-104', chon: mo.loc === b.id, lam: () => lam.datLoc?.(b.id), khoa: `loc:${b.id}` })),
      }),
      panel({
        khoa: 'kho',
        con: luoi(muc.map((m) => {
          const chon = mo.chiTiet?.khoa === m.khoa;
          const e = theVat({ ten: m.ten, soLuong: m.soLuong, sao: m.sao, chet: m.chet, khoa: m.khoa, chon, lam: () => lam.chon?.(m.khoa) });
          if (chon) e.dataset.focus = '1';
          return e;
        })),
      }),
      mo.chiTiet && panel({
        ten: mo.chiTiet.ten, rong: 418, khoa: 'chi-tiet', trang: true,
        con: [
          hang({ nhan: 'Đang có', giaTri: mo.chiTiet.soLuong }),
          mo.chiTiet.kgMoi && hang({ nhan: 'Mỗi đơn vị', giaTri: mo.chiTiet.kgMoi }),
          el('b', 'ui-muc', 'Dùng cho'),
          mo.chiTiet.dung.length ? mo.chiTiet.dung.slice(0, 4).map((d) => el('div', null, d)) : el('div', 'ui-phu', 'Chưa có công thức nào dùng'),
        ],
      }),
    ],
  });
}

// Dữ liệu giả cho xem-ui.html: mỗi trạng thái của ux-ui.md 2.5 áp dụng cho chơi một mình.
const the = (khoa, ten, n, kg, sao = 0, chet = false) => ({ khoa, ten, soLuong: `x${n}`, phu: `${so(kg)} kg`, sao, chet });
const DAY_DU = {
  loc: null, rong: null,
  chiTiet: { khoa: 'd', ten: 'Mảnh vỏ Cradle', soLuong: 24, kgMoi: '0,5 kg', dung: ['Tấm thép nén', 'Sửa Khoang neo'] },
  boLoc: ['vatlieu', 'mausong', 'mauchet'].map((n) => ({ id: n, ten: NHOM[n][0] })),
  nhom: [
    { ten: 'Vật liệu', muc: [the('d', 'Mảnh vỏ Cradle', 24, 12), the('e', 'Quặng sắt thiên thạch', 118, 141.6), the('f', 'Đồ Trái Đất vụn', 4, 2), the('g', 'Tấm thép nén', 6, 9)] },
    { ten: 'Mẫu sống', muc: [the('a', 'Driftmoth', 3, 3.6, 3), the('b', 'Driftmoth', 1, 1.2, 2)] },
    { ten: 'Mẫu chết', muc: [the('c', 'Skitter Ray', 2, 3.6, 0, true)] },
  ],
};
export const mau = {
  'Kho trống': { loc: null, rong: 'Kho chưa có gì. Ra ngoài nhặt về.', boLoc: [], nhom: [] },
  'Đủ nhóm': DAY_DU,
  'Nhiều món': {
    ...DAY_DU,
    nhom: DAY_DU.nhom.map((g) => ({ ten: g.ten, muc: Array.from({ length: 4 }, (_, i) => g.muc.map((m) => ({ ...m, khoa: `${m.khoa}${i}` }))).flat() })),
  },
};
