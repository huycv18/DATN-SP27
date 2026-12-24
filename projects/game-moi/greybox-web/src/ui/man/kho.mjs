// UI-12 Kho. Màn mẫu của bộ khung: moHinh là hàm thuần, dung chỉ dựng từ mô hình, mau là dữ liệu cho xem-ui.
//   moHinh(ctx, ui) -> mô hình   |   dung(mo, lam) -> phần tử   |   lam = { dong, datLoc(id), datTim(chu) }
//   ui = { loc, tim } do chỗ gọi giữ.
import { el, man, panel, nut, hang, luoi, theVat, oNhap, trong } from '../bo.mjs';
import { tenVat, LOAI, TRANG_BI, KHOANG } from '../../game/index.mjs';

export const id = 'kho';

// Tên nhóm hiện trên màn. TẠM: ux-ui.md 2.13 chưa có chuỗi cho nhóm.
export const NHOM = {
  RawMaterial: 'Phế liệu thô', RefinedMaterial: 'Vật liệu tinh chế', Component: 'Linh kiện', Consumable: 'Đồ tiêu hao',
  BiologicalMaterial: 'Vật liệu sinh học', LiveSpecimen: 'Mẫu sống', QuestItem: 'Đồ nhiệm vụ', BanThietKe: 'Bản thiết kế', khac: 'Khác',
};
const THU_TU = ['LiveSpecimen', 'RawMaterial', 'RefinedMaterial', 'Component', 'BiologicalMaterial', 'Consumable', 'QuestItem', 'BanThietKe', 'khac'];

const so = (v) => String(Math.round(v * 100) / 100).replace('.', ',');
const gon = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase(); // tìm không cần dấu

function monTrongKho(ctx) {
  const { items = {}, specimens = [] } = ctx.game.storage;
  const ds = [];
  for (const [itemId, qty] of Object.entries(items)) {
    if (!(qty > 0)) continue;
    const dn = ctx.c1.ItemDefinition.find((v) => v.ItemDefinitionID === itemId);
    const kg = Number(dn?.UnitWeightKg ?? 0);
    ds.push({ khoa: itemId, nhom: NHOM[dn?.Category] ? dn.Category : 'khac', ten: tenVat(ctx, itemId), soLuong: qty, kg: kg * qty, sao: 0, chet: false });
  }
  // Mẫu vật gộp theo loài và sao. Mẫu chết không có sao.
  const gop = new Map();
  for (const m of specimens) {
    const khoa = `${m.speciesId}:${m.live ? m.star : 0}`;
    const o = gop.get(khoa) ?? { khoa: `mau:${khoa}`, nhom: 'LiveSpecimen', ten: LOAI[m.speciesId] ?? m.speciesId, soLuong: 0, kg: 0, sao: m.live ? m.star : 0, chet: !m.live };
    o.soLuong += 1;
    o.kg += m.kg;
    gop.set(khoa, o);
  }
  ds.push(...gop.values());
  for (const bp of ctx.game.blueprints ?? []) {
    const tb = Object.values(TRANG_BI).find((t) => t.blueprint === bp);
    ds.push({ khoa: bp, nhom: 'BanThietKe', ten: tb ? `Bản thiết kế ${tb.ten}` : 'Bản thiết kế', soLuong: 1, kg: 0, sao: 0, chet: false });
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
  return [...new Set(ds.filter(Boolean))];
}

export function moHinh(ctx, ui = {}) {
  const tat = monTrongKho(ctx);
  const tim = ui.tim ?? '';
  const coNhom = THU_TU.filter((n) => tat.some((m) => m.nhom === n));
  const loc = coNhom.includes(ui.loc) ? ui.loc : null;
  const khop = tat.filter((m) => (!loc || m.nhom === loc) && (!tim || gon(m.ten).includes(gon(tim))));
  const dangChon = khop.find((m) => m.khoa === ui.chon) ?? khop[0];
  return {
    loc, tim,
    chiTiet: dangChon ? {
      khoa: dangChon.khoa, ten: dangChon.ten, soLuong: dangChon.soLuong,
      kgMoi: dangChon.kg > 0 ? `${so(dangChon.kg / dangChon.soLuong)} kg` : null, dung: dungCho(ctx, dangChon.khoa),
    } : null,
    boLoc: coNhom.map((n) => ({ id: n, ten: NHOM[n] })),
    rong: !tat.length ? 'Kho trống' : !khop.length ? 'Không có món khớp' : null,
    nhom: coNhom.map((n) => ({
      ten: NHOM[n],
      muc: khop.filter((m) => m.nhom === n).map((m) => ({
        khoa: m.khoa, ten: m.ten, soLuong: `x${m.soLuong}`, phu: m.kg > 0 ? `${so(m.kg)} kg` : null, sao: m.sao, chet: m.chet,
      })),
    })).filter((g) => g.muc.length),
  };
}

export function dung(mo, lam = {}) {
  const tim = oNhap({ giaTri: mo.tim, goiY: 'Tìm một món', doi: lam.datTim });
  tim.dataset.focus = '1';
  return man({
    ten: 'Kho',
    phu: 'Kho chung, không giới hạn',
    phai: [tim, nut({ chu: 'Quay lại', phim: 'Esc', lui: true, lam: lam.dong })],
    than: [
      mo.boLoc.length > 1 && panel({
        ten: 'Lọc', rong: 360,
        con: [{ id: null, ten: 'Tất cả' }, ...mo.boLoc].map((b) => nut({ chu: b.ten, chon: mo.loc === b.id, lam: () => lam.datLoc?.(b.id), khoa: `loc:${b.id}` })),
      }),
      panel({
        khoa: 'kho',
        con: mo.rong ? trong(mo.rong) : mo.nhom.map((g) => [
          el('h2', null, g.ten),
          luoi(g.muc.map((m) => theVat({
            ten: m.ten, soLuong: m.soLuong, phu: m.phu, sao: m.sao, chet: m.chet, khoa: m.khoa, chon: mo.chiTiet?.khoa === m.khoa, lam: () => lam.chon?.(m.khoa),
          }))),
        ]),
      }),
      panel({
        ten: mo.chiTiet?.ten, rong: 460, khoa: 'chi-tiet', trang: !!mo.chiTiet,
        con: mo.chiTiet ? [
          hang({ nhan: 'Số lượng', giaTri: mo.chiTiet.soLuong }),
          mo.chiTiet.kgMoi && hang({ nhan: 'Mỗi đơn vị', giaTri: mo.chiTiet.kgMoi }),
          el('div', 'ui-phu', mo.chiTiet.dung.length ? `Dùng cho: ${mo.chiTiet.dung.join(', ')}` : 'Chưa có công thức nào dùng'),
        ] : null,
      }),
    ],
    chan: [{ phim: 'Esc', chu: 'Quay lại' }, { phim: 'Mũi tên', chu: 'Chọn' }, { phim: 'Enter', chu: 'Bấm' }],
  });
}

// Dữ liệu giả cho xem-ui.html: mỗi trạng thái của ux-ui.md 2.5 áp dụng cho chơi một mình.
const the = (khoa, ten, n, kg, sao = 0, chet = false) => ({ khoa, ten, soLuong: `x${n}`, phu: `${so(kg)} kg`, sao, chet });
const DAY_DU = {
  loc: null, tim: '', rong: null,
  chiTiet: { khoa: 'd', ten: 'Mảnh vỏ Cradle', soLuong: 'x24', kgMoi: '0,5 kg', dung: ['Tấm thép nén', 'Sửa Khoang neo'] },
  boLoc: ['LiveSpecimen', 'RawMaterial', 'RefinedMaterial'].map((n) => ({ id: n, ten: NHOM[n] })),
  nhom: [
    { ten: NHOM.LiveSpecimen, muc: [the('a', 'Driftmoth', 3, 3.6, 3), the('b', 'Driftmoth', 1, 1.2, 2), the('c', 'Skitter Ray', 2, 3.6, 0, true)] },
    { ten: NHOM.RawMaterial, muc: [the('d', 'Mảnh vỏ Cradle', 24, 12), the('e', 'Quặng sắt thiên thạch', 118, 141.6), the('f', 'Đồ Trái Đất vụn', 4, 2)] },
    { ten: NHOM.RefinedMaterial, muc: [the('g', 'Tấm thép nén', 6, 9)] },
  ],
};
export const mau = {
  'Kho trống': { loc: null, tim: '', rong: 'Kho trống', boLoc: [], nhom: [] },
  'Đủ nhóm': DAY_DU,
  'Nhiều món': {
    ...DAY_DU,
    nhom: DAY_DU.nhom.map((g) => ({ ten: g.ten, muc: Array.from({ length: 4 }, (_, i) => g.muc.map((m) => ({ ...m, khoa: `${m.khoa}${i}` }))).flat() })),
  },
  'Tìm không thấy': { ...DAY_DU, tim: 'xyz', rong: 'Không có món khớp', nhom: [] },
};
