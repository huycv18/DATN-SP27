import { matches } from '../trade/menu.mjs';
import { hashSeed } from '../core/rng.mjs';
import { KHACH_VIP, cauGheVip, maGheVip } from '../data/thoai.mjs';

// PROPOSED, chốt thì dời vào config
const RP = 15;
const LOI_DAY = {
  RecipeID: 'QST-FIZZO', OutputID: 'QST-FIZZO', OutputQuantity: 1, Use: 'Quest', ten: 'Lõi đẩy đặt riêng',
  inputs: [{ itemId: 'DL-G05', qty: 1 }, { itemId: 'RES-106', qty: 3 }, { itemId: 'RES-104', qty: 1 }],
};

const BANG_TEN = {
  RecipeID: 'QST-DOBU', OutputID: 'QST-DOBU', OutputQuantity: 1, Use: 'Quest', ten: 'Bảng tên khổng lồ',
  inputs: [{ itemId: 'DL-G02', qty: 2 }, { itemId: 'RES-101', qty: 4 }],
};

export const VIP = [
  { id: 'fizzo', mon: LOI_DAY, sao: [0, 1, 2, 3], tally: 0, duDieuKien: () => true },
  {
    id: 'dobu', mon: BANG_TEN, sao: [3], tally: 180, phu: ' sống 3 sao',
    duDieuKien: ({ flags: { fizzo }, day }) => ['che', 'giao', 'xong'].includes(fizzo?.buoc)
      && (fizzo.gapNgay ?? fizzo.toi) !== day,
  },
];

export const batVip = (ctx) => ctx.vip ?? ctx.fizzo ?? !/[?&](?:vip|fizzo)=0(?:&|$)/.test(globalThis.location?.search ?? '');
export const congThucVip = (ctx, v) => batVip(ctx) && ctx.game?.flags[v.id]?.buoc === 'che' ? v.mon : null;
export const canhVip = (ctx) => batVip(ctx) && VIP.find((v) => ctx.game?.flags[v.id]?.canh);
const xoaCanh = (g) => {
  for (const v of VIP) delete g.flags[v.id]?.canh;
};
const daXem = (g) => VIP.some((v) => g.flags[v.id]?.toi === g.day);

export function daXemCanhChinh(ctx) {
  const g = ctx.game;
  if (batVip(ctx) && ['evening', 'sleep'].includes(g.phase)) {
    (g.flags.fizzo ??= {}).toi = g.day;
    xoaCanh(g);
  }
}

function mauHopLe(ctx, v) {
  const ds = ctx.game.storage.specimens;
  return v.sao.flatMap((sao) => ds.filter((m) => matches(m, v.mon.inputs[0].itemId, sao)));
}

export const soMauVip = (ctx, v) => mauHopLe(ctx, v).length;

export function kiemMonVip(ctx, v, keHoach, tenVat) {
  const [mau, ...vatLieu] = v.mon.inputs;
  const kh = keHoach(ctx, vatLieu);
  const ds = mauHopLe(ctx, v).slice(0, mau.qty);
  if (ds.length < mau.qty) kh.thieu.unshift({ itemId: mau.itemId, qty: mau.qty - ds.length });
  if (kh.thieu.length) {
    const thieu = kh.thieu.map((i) => `${i.qty} ${tenVat(ctx, i.itemId)}`).join(', ');
    return { ...kh, ok: false, lyDo: `Thiếu ${thieu}` };
  }
  return { ...kh, ok: true, mau: ds };
}

export function cheMonVip(g, v, mau) {
  const ds = g.storage.specimens;
  for (const m of mau) ds.splice(ds.indexOf(m), 1);
  const f = g.flags[v.id];
  f.buoc = 'giao';
  if (v.mon === LOI_DAY) f.baSao = mau[0].live && mau[0].star === 3;
}

export function lucGheVip(ctx) {
  if (!batVip(ctx)) return;
  const { game: g, trade: t } = ctx;
  const phien = (g.flags.soPhien ?? 0) + 1;
  const ti = hashSeed(g.saveSeed, `vip:${phien}`) / 0x100000000;
  return t.duration * (0.4 + ti * 0.2) - 3;
}

export function gheVip(ctx) {
  if (!batVip(ctx)) return;
  const { game: g, trade: t } = ctx;
  const { flags } = g;
  if (daXem(g) || flags.canh?.length || canhVip(ctx) || !g.milestones['C1.6']) return;
  const phien = (flags.soPhien ?? 0) + 1;
  let khach;
  for (const v of VIP) {
    const f = flags[v.id];
    if (!f?.buoc && v.duDieuKien(g)) return;
    if (f?.buoc === 'gap' || (f?.buoc === 'giao' && g.storage.items[v.mon.OutputID])) return;
    if (f?.ghePhien && phien - f.ghePhien < 3) return;
    if (['che', 'xong'].includes(f?.buoc) && (!khach || (f.ghePhien ?? 0) < (flags[khach.id].ghePhien ?? 0))) khach = v;
  }
  if (!khach) return;
  const { id } = khach;
  const f = flags[id];
  const lan = f.soGhe ?? 0;
  f.soGhe = lan + 1;
  f.ghePhien = phien;
  t.gheVip = { id, ten: KHACH_VIP[id].ten, cau: cauGheVip(id, f.buoc === 'xong', lan), ma: maGheVip(id, f.buoc === 'xong', lan), den: t.time + (id === 'dobu' ? 9 : 6) }; // PROPOSED: đủ cho câu đọc dài nhất của mỗi khách
  ctx.events.emit('trade:gheVip', {});
}

export function xepVip(ctx, sauPhien) {
  if (!batVip(ctx)) return false;
  const g = ctx.game;
  const duDock = sauPhien && g.rooms.KH06 && g.rooms.KH07 && !g.lastTrade?.tam && g.milestones['C1.6'];
  if (duDock) {
    for (const v of VIP) {
      if (!g.flags[v.id]?.buoc && v.duDieuKien(g)) (g.flags[v.id] ??= {}).buoc = 'gap';
    }
  }
  if (daXem(g) || g.flags.canh?.some((id) => id !== 'C1.8' || g.milestones['C1.6'])) return false;
  for (const v of VIP) {
    const f = g.flags[v.id];
    if (f?.buoc === 'giao' && g.storage.items[v.mon.OutputID]) f.canh = `${v.id}-nhan`;
    if (!f?.canh && f?.buoc === 'gap' && g.milestones['C1.6']) f.canh = `${v.id}-${sauPhien ? 'gap' : 'loa'}`;
    if (f?.canh) return true;
  }
  return false;
}

export function xongVip(ctx, v, congRP) {
  const g = ctx.game;
  const f = g.flags[v.id];
  if (f.buoc === 'giao') {
    delete g.storage.items[v.mon.OutputID];
    g.tally += v.tally;
    congRP(ctx, RP);
    if (v.mon === BANG_TEN) f.daTreoBang = true;
    f.buoc = 'xong';
  } else {
    f.buoc = 'che';
    f.gapNgay = g.day;
  }
  xoaCanh(g);
  f.toi = g.day;
}
