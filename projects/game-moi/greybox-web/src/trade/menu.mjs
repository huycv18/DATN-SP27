// Menu trước phiên: bán được gì, trừ gì trong kho. Hàm thuần, không sửa ctx.
import { SO_TAM } from './so-tam.mjs';
import { KHOANG } from '../game/so-tam.mjs';

// Phòng cảng nằm theo trục map nên trên màn là hình thoi (GDM D-C1-18): u là trục X, lên bên phải, v là trục Z, lên bên trái.
export const toWorld = (u, v) => ({ x: u, z: v });
export const toScreen = (x, z) => ({ u: x, v: z });

export const so = (ctx, table, field) => {
  const value = ctx.c1.so[table]?.c1?.[field] ?? ctx.c1.so[table]?.c1_rank1?.[field];
  if (value === undefined || value === null) throw new Error(`trade: ThamSoDon thiếu ${table}.${field}`);
  return Number(value);
};

export const keyOf = (productId, star) => (star === null || star === undefined ? productId : `${productId}:${star}`);
export const parseKey = (key) => {
  const [productId, star] = key.split(':');
  return { productId, star: star === undefined ? null : Number(star) };
};

const product = (ctx, productId) => ctx.c1.TradeProduct.find((p) => p.TradeProductID === productId);
const recipe = (ctx, productId) => ctx.c1.Recipe.find((r) => r.RecipeID === product(ctx, productId)?.RecipeID);
/** Mã nguyên liệu chính của món (dòng đầu công thức): RES-101, DL-G02... */
export const nguyenLieuChinh = (ctx, productId) => recipe(ctx, productId)?.inputs[0]?.itemId ?? null;
const specimenInput = (ctx, productId) => recipe(ctx, productId)?.inputs.find((i) => String(i.itemId).startsWith('DL-')) ?? null;

export function price(ctx, key) {
  const { productId, star } = parseKey(key);
  const p = product(ctx, productId);
  return Number(star === null ? p.PriceBase : star === 0 ? p.PriceDead : p[`PriceStar${star}`]);
}

export function productName(ctx, key) {
  const { productId, star } = parseKey(key);
  const name = product(ctx, productId)?.NameKey ?? productId;
  return star === null ? name : star === 0 ? `${name} (chết)` : `${name} (${star} sao)`;
}

export const matches = (specimen, speciesId, star) => specimen.speciesId === speciesId
  && (star === 0 ? !specimen.live : specimen.live && specimen.star === star);

// Số suất chế được từ kho hiện có, tính riêng cho một món.
function craftable(ctx, key, kho) {
  const { productId, star } = parseKey(key);
  const { items, specimens } = kho;
  const inputs = recipe(ctx, productId)?.inputs ?? [];
  if (!inputs.length) return 0;
  return Math.min(...inputs.map(({ itemId, qty }) => {
    const co = itemId.startsWith('DL-') ? specimens.filter((s) => matches(s, itemId, star)).length : items[itemId] ?? 0;
    return Math.floor(co / qty);
  }));
}

export function products(ctx, menu = []) {
  const out = [];
  for (const p of ctx.c1.TradeProduct) {
    const stars = specimenInput(ctx, p.TradeProductID) ? [0, 1, 2, 3] : [null];
    for (const star of stars) {
      const key = keyOf(p.TradeProductID, star);
      const con = menu.filter((m) => m.key !== key);
      const kho = con.length ? truKho(ctx, con).storage : ctx.game.storage;
      const max = (kho.items[key] ?? 0) + craftable(ctx, key, kho);
      if (max > 0 || menu.some((m) => m.key === key)) {
        out.push({ key, productId: p.TradeProductID, star, name: productName(ctx, key), price: price(ctx, key), seconds: Number(p.ProductionDuration), max });
      }
    }
  }
  return out;
}

// 'tutorial', 'tam' (cảng chạy tạm một dock, G79), rồi giai đoạn 1 và 2 (B11). Suy từ khoang đã sửa và mốc, không lưu cờ.
export function stageOf(ctx) {
  const { milestones, rooms, flags } = ctx.game;
  if (!milestones['C1.8']) return 'tutorial';
  if (!(rooms.KH06 && rooms.KH07)) return 'tam';
  return flags.disposed && flags.cooled ? 2 : 1;
}
export const cangHong = (stage) => stage === 'tutorial' || stage === 'tam';

/** G85: phế liệu trong kho, phần việc bắt buộc kế tiếp đang cần, và số suất điền sẵn từ phần dư. */
export function phePhai(ctx) {
  const { rooms, equipment, milestones, storage } = ctx.game;
  const [phe] = recipe(ctx, SO_TAM.tutorialProduct).inputs;
  const khoang = ['KH05', 'KH06', 'KH07'].find((id) => !rooms[id]);
  const boKich = rooms.KH05 && !equipment['TOL-401'] && !milestones['C1.6'];
  const [ten, ct] = boKich ? ['chế Bộ kích nguồn', 'RCP-205'] : khoang ? [`sửa ${KHOANG[khoang].ten}`, KHOANG[khoang].congThuc] : [null, null];
  const can = ctx.c1.Recipe.find((r) => r.RecipeID === ct)?.inputs.find((i) => i.itemId === phe.itemId)?.qty ?? 0;
  const co = storage.items[phe.itemId] ?? 0;
  return { itemId: phe.itemId, ten, can, suat: Math.max(0, Math.min(so(ctx, 'TempPort', 'MaxOrders'), Math.floor((co - can) / phe.qty))) };
}

// Dùng thành phẩm tồn trước, phần thiếu mới trừ nguyên liệu (G9). Nguyên liệu chung thì cộng dồn (G11).
export function planMenu(ctx, menu) {
  const stage = stageOf(ctx);
  const tutorial = stage === 'tutorial';
  const missing = {};
  const fail = (lyDo) => ({ ok: false, lyDo, missing: Object.entries(missing).map(([itemId, qty]) => ({ itemId, qty })), storage: ctx.game.storage, fromStock: {} });
  const lines = (menu || []).filter((m) => m.qty > 0);
  if (!lines.length) return fail('Chưa chọn món nào');
  if (tutorial && (lines.length !== 1 || lines[0].key !== SO_TAM.tutorialProduct || lines[0].qty !== 1)) return fail('Phiên hướng dẫn bán đúng 1 Bộ vá vỏ');
  if (stage === 'tam') {
    const toiDa = so(ctx, 'TempPort', 'MaxOrders');
    if (lines.some((m) => m.key !== SO_TAM.tutorialProduct)) return fail('Sửa xong cảng mới bán được');
    if (lines.reduce((a, m) => a + m.qty, 0) > toiDa) return fail(`Cảng chạy tạm bán tối đa ${toiDa} suất`);
  }
  if (new Set(lines.map((m) => parseKey(m.key).productId)).size > so(ctx, 'Menu', 'MaxProductTypes')) return fail('Tối đa 4 loại');

  const { storage, fromStock } = truKho(ctx, lines, missing);
  // Thiếu phế liệu ở phiên hướng dẫn thì Tikko mang theo (P-GDM-13).
  if (Object.keys(missing).length && !tutorial) return fail('Thiếu nguyên liệu');
  return { ok: true, lyDo: null, missing: [], storage, fromStock };
}

function truKho(ctx, lines, missing = {}) {
  const storage = { items: { ...ctx.game.storage.items }, specimens: [...ctx.game.storage.specimens] };
  const fromStock = {};
  for (const { key, qty } of lines) {
    const { productId, star } = parseKey(key);
    const stock = Math.min(storage.items[key] ?? 0, qty);
    if (stock) { storage.items[key] -= stock; fromStock[key] = (fromStock[key] ?? 0) + stock; }
    const need = qty - stock;
    if (!need) continue;
    for (const input of recipe(ctx, productId).inputs) {
      if (input.itemId.startsWith('DL-')) {
        const mau = keyOf(input.itemId, star);
        const can = need * input.qty;
        for (let k = 0; k < can; k++) {
          const i = storage.specimens.findIndex((s) => matches(s, input.itemId, star));
          if (i < 0) { missing[mau] = (missing[mau] ?? 0) + can - k; break; }
          storage.specimens.splice(i, 1);
        }
        continue;
      }
      const have = storage.items[input.itemId] ?? 0;
      const take = Math.min(have, input.qty * need);
      if (take) storage.items[input.itemId] = have - take;
      if (input.qty * need > take) missing[input.itemId] = (missing[input.itemId] ?? 0) + input.qty * need - take;
    }
  }
  for (const [k, v] of Object.entries(storage.items)) if (!v) delete storage.items[k];
  return { storage, fromStock };
}
