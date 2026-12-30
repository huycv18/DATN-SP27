import { matches } from '../trade/menu.mjs';

// PROPOSED, chốt thì dời vào config
const RP = 15;
export const LOI_DAY = {
  RecipeID: 'QST-FIZZO', OutputID: 'QST-FIZZO', OutputQuantity: 1, Use: 'Quest', ten: 'Lõi đẩy đặt riêng',
  inputs: [{ itemId: 'DL-G05', qty: 1 }, { itemId: 'RES-106', qty: 3 }, { itemId: 'RES-104', qty: 1 }],
};

export const batFizzo = (ctx) => ctx.fizzo ?? /[?&]fizzo=1(?:&|$)/.test(globalThis.location?.search ?? '');
export const congThucFizzo = (ctx) => batFizzo(ctx) && ctx.game?.flags.fizzo?.buoc === 'che' ? LOI_DAY : null;
export const canhFizzo = (ctx) => batFizzo(ctx) ? ctx.game?.flags.fizzo?.canh : undefined;

export function daXemCanhChinh(ctx) {
  const g = ctx.game;
  if (batFizzo(ctx) && ['evening', 'sleep'].includes(g.phase)) (g.flags.fizzo ??= {}).toi = g.day;
}

export function kiemLoiDay(ctx, keHoach, tenVat) {
  const [eel, ...vatLieu] = LOI_DAY.inputs;
  const kh = keHoach(ctx, vatLieu);
  const ds = ctx.game.storage.specimens;
  let mau = -1;
  for (const sao of [0, 1, 2, 3]) {
    mau = ds.findIndex((m) => matches(m, eel.itemId, sao));
    if (mau >= 0) break;
  }
  if (mau < 0) kh.thieu.unshift(eel);
  if (kh.thieu.length) {
    const thieu = kh.thieu.map((i) => `${i.qty} ${tenVat(ctx, i.itemId)}`).join(', ');
    return { ...kh, ok: false, lyDo: `Thiếu ${thieu}` };
  }
  return { ...kh, ok: true, mau };
}

export function cheLoiDay(g, mau) {
  const [m] = g.storage.specimens.splice(mau, 1);
  Object.assign(g.flags.fizzo, { buoc: 'giao', baSao: m.live && m.star === 3 });
}

export function xepFizzo(ctx, sauPhien) {
  if (!batFizzo(ctx)) return false;
  const g = ctx.game;
  const f = g.flags.fizzo ?? {};
  if (f.canh) return true;
  if (f.buoc !== 'giao' && !g.milestones['C1.6']) return false;
  if (sauPhien && !f.buoc && g.rooms.KH06 && g.rooms.KH07) f.buoc = 'gap';
  if (f.buoc !== 'gap' && f.buoc !== 'giao') return false;
  g.flags.fizzo = f;
  if (f.toi === g.day || g.flags.canh?.some((id) => id !== 'C1.8' || g.milestones['C1.6'])) return false;
  if (f.buoc === 'giao' && !g.storage.items[LOI_DAY.OutputID]) return false;
  f.canh = f.buoc === 'giao' ? 'fizzo-nhan' : sauPhien ? 'fizzo-gap' : 'fizzo-loa';
  return true;
}

export function xongFizzo(ctx, congRP) {
  const g = ctx.game;
  const f = g.flags.fizzo;
  if (f.buoc === 'giao') {
    delete g.storage.items[LOI_DAY.OutputID];
    congRP(ctx, RP);
    f.buoc = 'xong';
  } else f.buoc = 'che';
  delete f.canh;
  f.toi = g.day;
}
