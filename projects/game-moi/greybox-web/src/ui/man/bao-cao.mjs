// UI-43 Báo cáo phiên bán (ux-ui.md 2.7 "Đóng phiên và báo cáo", 2.14). Đọc ctx.game.lastTrade.
//   moHinh(ctx) -> mô hình | null | dung(mo, lam) | thaoTac({ doi }) -> lam cho dung
import { el, man, panel, nut, hang } from '../bo.mjs';
import { chanNut } from './chung.mjs';
import * as game from '../../game/index.mjs';
import { productName, parseKey } from '../../trade/menu.mjs';

export const id = 'bao-cao';

const sao = (star) => (star === 0 ? '✕ Chết' : `${'★'.repeat(star)}${'☆'.repeat(3 - star)}`);
const co = (o) => Object.entries(o ?? {}).filter(([, n]) => n > 0);

// Suất nạp chưa dùng đổi ra nguyên liệu, vì thứ mất khỏi kho là nguyên liệu.
function nguyenLieuMat(ctx, lost) {
  const ra = new Map();
  for (const [key, n] of co(lost)) {
    const { productId, star } = parseKey(key);
    const p = ctx.c1.TradeProduct.find((o) => o.TradeProductID === productId);
    for (const i of ctx.c1.Recipe.find((r) => r.RecipeID === p?.RecipeID)?.inputs ?? []) {
      const id0 = String(i.itemId);
      const ten = id0.startsWith('DL-') ? `${game.LOAI[id0] ?? 'Driftlife'} ${sao(star)}` : game.tenVat(ctx, id0);
      ra.set(ten, (ra.get(ten) ?? 0) + i.qty * n);
    }
  }
  return [...ra].map(([ten, n]) => ({ ten, so: `x${n}` }));
}

export function moHinh(ctx) {
  const t = ctx.game?.lastTrade;
  if (!t) return null;
  const doi = t.rpSau - t.rpTruoc;
  const hangNay = game.hangTu(t.rpSau);
  const cao = ctx.game.hangCaoNhat;
  return {
    don: `${t.done ?? 0}/${t.taken ?? 0}`,
    roi: String((t.taken ?? 0) - (t.done ?? 0) + (t.queueLeft ?? 0)),
    tien: [['Doanh thu sản phẩm', t.goods], ['Tip', t.tips], ['Dịch vụ', t.services]].map(([ten, n]) => ({ ten, so: `${n ?? 0} Tally` })),
    tong: `${t.tally} Tally`,
    vi: `Ví: ${ctx.game.tally} Tally`,
    uyTin: `${doi >= 0 ? '+' : '-'}${Math.abs(doi)} (đang có ${t.rpSau})`,
    hang: `Hạng ${hangNay}, cao nhất ${cao}`,
    giuQuyen: hangNay < cao ? 'Quyền đã mở không bị thu hồi' : null,
    giu: co(t.leftover).map(([key, n]) => ({ ten: productName(ctx, key), so: `x${n}` })),
    mat: nguyenLieuMat(ctx, t.lost),
    lyDo: t.cause ?? null,
  };
}

export const thaoTac = ({ doi }) => ({ xongBaoCao: () => doi({ xemBaoCao: false }) });

export function dung(mo, lam = {}) {
  const kieu = (e, s) => { e.style.cssText = s; return e; };
  const ds = (ten, muc, m) => [kieu(el('div', null, ten), `font-weight:700;margin-top:8px${m ? ';color:var(--ui-nguy)' : ''}`),
    muc.length ? muc.map((d) => hang({ nhan: d.ten, giaTri: d.so, muc: m })) : kieu(el('div', null, 'Không có'), 'color:var(--ui-chu-phu)')];
  const tong = hang({ nhan: 'Tổng Tally', giaTri: mo.tong });
  tong.style.cssText = 'font-size:var(--ui-co-panel);border-color:var(--ui-amber)';
  const so = panel({
    ten: 'Kết quả', khoa: 'bao-cao',
    con: [
      hang({ nhan: 'Đơn giao được', giaTri: mo.don }),
      hang({ nhan: 'Tàu rời khi chưa giao', giaTri: mo.roi }),
      mo.lyDo && hang({ nhan: 'Chậm nhất ở', giaTri: mo.lyDo }),
      mo.tien.map((d) => hang({ nhan: d.ten, giaTri: d.so })),
      tong,
      kieu(el('div', null, mo.vi), 'color:var(--ui-chu-phu);text-align:right'),
      hang({ nhan: 'Uy tín', giaTri: mo.uyTin }),
      hang({ nhan: 'Cảng', giaTri: mo.hang }),
      mo.giuQuyen && kieu(el('div', null, mo.giuQuyen), 'color:var(--ui-chu-phu)'),
    ],
  });
  // Thứ mất nằm cột riêng để thấy ngay, không phải cuộn.
  const kho = panel({
    ten: 'Kho sau phiên', khoa: 'kho-sau',
    con: [
      ds('Thành phẩm về kho', mo.giu),
      ds(mo.mat.length ? '▲ Nguyên liệu đã mất' : 'Nguyên liệu đã mất', mo.mat, mo.mat.length ? 'thieu' : undefined),
    ],
  });
  return man({
    ten: 'Báo cáo phiên bán',
    than: [so, kho],
    chan: chanNut([{ phim: 'Enter', chu: 'Tiếp tục' }], nut({ chu: 'Tiếp tục', chinh: true, lui: true, lam: lam.xongBaoCao })),
  });
}

export const mau = {
  'Phiên trống': { don: '0/0', roi: '0', tien: [{ ten: 'Doanh thu sản phẩm', so: '0 Tally' }, { ten: 'Tip', so: '0 Tally' }, { ten: 'Dịch vụ', so: '0 Tally' }], tong: '0 Tally', vi: 'Ví: 0 Tally', uyTin: '+0 (đang có 0)', hang: 'Hạng 1, cao nhất 1', giuQuyen: null, giu: [], mat: [], lyDo: null },
  'Phiên thường': {
    don: '14/19', roi: '7', tien: [{ ten: 'Doanh thu sản phẩm', so: '620 Tally' }, { ten: 'Tip', so: '74 Tally' }, { ten: 'Dịch vụ', so: '60 Tally' }], tong: '754 Tally', vi: 'Ví: 1174 Tally',
    uyTin: '-4 (đang có 66)', hang: 'Hạng 1, cao nhất 2', giuQuyen: 'Quyền đã mở không bị thu hồi',
    giu: [{ ten: 'Hàng quặng', so: 'x2' }, { ten: 'Hàng Driftmoth (2 sao)', so: 'x1' }], mat: [{ ten: 'Quặng sắt thiên thạch', so: 'x12' }, { ten: 'Driftmoth ★★☆', so: 'x1' }],
    lyDo: 'Máy dừng vì khay chất thải đầy 41 giây',
  },
};
