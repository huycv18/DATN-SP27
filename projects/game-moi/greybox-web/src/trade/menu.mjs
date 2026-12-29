// Menu trước phiên: bán được gì, trừ gì trong kho. Hàm thuần, không sửa ctx.
import { SO_TAM } from './so-tam.mjs';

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

const matches = (specimen, speciesId, star) => specimen.speciesId === speciesId
  && (star === 0 ? !specimen.live : specimen.live && specimen.star === star);

// Số suất chế được từ kho hiện có, tính riêng cho một món.
function craftable(ctx, key) {
  const { productId, star } = parseKey(key);
  const spec = specimenInput(ctx, productId);
  if (spec) return ctx.game.storage.specimens.filter((s) => matches(s, spec.itemId, star)).length;
  const inputs = recipe(ctx, productId)?.inputs ?? [];
  return inputs.length ? Math.min(...inputs.map((i) => Math.floor((ctx.game.storage.items[i.itemId] ?? 0) / i.qty))) : 0;
}

export function products(ctx) {
  const out = [];
  for (const p of ctx.c1.TradeProduct) {
    const stars = specimenInput(ctx, p.TradeProductID) ? [0, 1, 2, 3] : [null];
    for (const star of stars) {
      const key = keyOf(p.TradeProductID, star);
      const max = (ctx.game.storage.items[key] ?? 0) + craftable(ctx, key);
      if (max > 0) {
        out.push({ key, productId: p.TradeProductID, star, name: productName(ctx, key), price: price(ctx, key), seconds: Number(p.ProductionDuration), max });
      }
    }
  }
  return out;
}

export const stageOf = (ctx) => (!ctx.game.milestones['C1.8'] ? 'tutorial' : ctx.game.flags.disposed && ctx.game.flags.cooled ? 2 : 1);

// Dùng thành phẩm tồn trước, phần thiếu mới trừ nguyên liệu (G9). Nguyên liệu chung thì cộng dồn (G11).
export function planMenu(ctx, menu) {
  const tutorial = stageOf(ctx) === 'tutorial';
  const storage = { items: { ...ctx.game.storage.items }, specimens: [...ctx.game.storage.specimens] };
  const fromStock = {};
  const missing = {};
  const fail = (lyDo) => ({ ok: false, lyDo, missing: Object.entries(missing).map(([itemId, qty]) => ({ itemId, qty })), storage: ctx.game.storage, fromStock: {} });
  const lines = (menu || []).filter((m) => m.qty > 0);
  if (!lines.length) return fail('Chưa chọn món nào');
  if (tutorial && (lines.length !== 1 || lines[0].key !== SO_TAM.tutorialProduct || lines[0].qty !== 1)) return fail('Phiên hướng dẫn bán đúng 1 Hàng phế liệu');
  if (new Set(lines.map((m) => parseKey(m.key).productId)).size > so(ctx, 'Menu', 'MaxProductTypes')) return fail('Tối đa 4 loại');

  for (const { key, qty } of lines) {
    const { productId, star } = parseKey(key);
    const stock = Math.min(storage.items[key] ?? 0, qty);
    if (stock) { storage.items[key] -= stock; fromStock[key] = (fromStock[key] ?? 0) + stock; }
    const need = qty - stock;
    if (!need) continue;
    const spec = specimenInput(ctx, productId);
    if (spec) {
      for (let k = 0; k < need; k++) {
        const i = storage.specimens.findIndex((s) => matches(s, spec.itemId, star));
        if (i < 0) { missing[key] = (missing[key] ?? 0) + need - k; break; }
        storage.specimens.splice(i, 1);
      }
      continue;
    }
    for (const input of recipe(ctx, productId).inputs) {
      const have = storage.items[input.itemId] ?? 0;
      const take = Math.min(have, input.qty * need);
      if (take) storage.items[input.itemId] = have - take;
      if (input.qty * need > take) missing[input.itemId] = (missing[input.itemId] ?? 0) + input.qty * need - take;
    }
  }
  for (const [k, v] of Object.entries(storage.items)) if (!v) delete storage.items[k];
  // Thiếu phế liệu ở phiên hướng dẫn thì Tikko mang theo (P-GDM-13).
  if (Object.keys(missing).length && !tutorial) return fail('Thiếu nguyên liệu');
  return { ok: true, lyDo: null, missing: [], storage, fromStock };
}
