// UI-43 Báo cáo phiên bán (ux-ui.md 2.7 "Đóng phiên và báo cáo", 2.14). Đọc ctx.game.lastTrade.
//   moHinh(ctx) -> mô hình | null | dung(mo, lam) | thaoTac({ doi }) -> lam cho dung
import { el, man, panel, nut, hang } from '../bo.mjs';
import { laFocus } from './chung.mjs';
import * as game from '../../game/index.mjs';
import { productName, parseKey } from '../../trade/menu.mjs';
import { BONG_HINH } from '../../render/cang-hud.mjs';
import { urlHinh } from '../hinh-vat.mjs';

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
  const oxy = game.kiemMuaTikko(ctx);
  return {
    tam: !!t.tam, // phiên tạm bỏ dòng Dịch vụ và Uy tín (G84)
    oxy: oxy && { chu: `Mua ${game.tenVat(ctx, 'CON-101')}, ${oxy.gia} Tally`, lyDo: oxy.ok ? null : oxy.lyDo },
    bong: !!oxy && !ctx.game.milestones?.['C1.6'], // chưa có Linh thì Tikko mời bằng hình (G51b)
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

export const thaoTac = ({ ctx, doi, lam }) => ({ xongBaoCao: () => doi({ xemBaoCao: false }), muaOxy: () => lam(() => game.muaTikko(ctx)) });

function bongOxy() {
  const { file, o, rong, cao, net } = BONG_HINH;
  const e = el('canvas', 'ui-bong-oxy'); // cỡ hiện do kieu.mjs
  e.dataset.bong = 'oxy';
  e.setAttribute('role', 'img');
  e.setAttribute('aria-label', 'Tikko mời mua bình Oxy bằng Tally');
  const g = e.getContext?.('2d');
  if (!g) return e;
  const anh = new Image();
  anh.onload = () => requestAnimationFrame(() => {
    // Vẽ đúng số điểm ảnh của màn: thu thẳng từ nền CSS thì vỡ nét trên điện thoại.
    // Ít nhất 124 px: màn chạm có thể bật sau khi dựng, lúc đo khung còn nhỏ hơn cỡ sẽ hiện.
    e.width = Math.round(Math.max(e.getBoundingClientRect().width, 124) * devicePixelRatio);
    e.height = Math.round((e.width * cao) / rong);
    g.imageSmoothingQuality = 'high';
    g.drawImage(anh, 0, o.indexOf('oxy') * cao * net, rong * net, cao * net, 0, 0, e.width, e.height);
  });
  urlHinh(file).then((u) => { anh.src = u; });
  return e;
}

// Hình đứng cạnh nút: xếp chồng thì màn điện thoại đẩy nút xuống dưới mép.
function moiOxy(nutMua) {
  const e = el('div', null, [bongOxy(), nutMua]);
  Object.assign(e.style, { display: 'flex', alignItems: 'center', gap: '12px' });
  Object.assign(nutMua.style, { flex: '1' });
  return e;
}

export function dung(mo, lam = {}) {
  const muaOxy = () => nut({ chu: mo.oxy.chu, khoa: 'oxy', tat: !!mo.oxy.lyDo, lyDo: mo.oxy.lyDo, lam: lam.muaOxy });
  const co = (d) => !/^\+?0( Tally)?$/.test(String(d.so)); // dòng bằng 0 thì bỏ
  const mat = mo.mat.length > 0 || Number(mo.roi) > 0; // phiên không mất gì thì không có khung Mất
  const e = man({
    ten: 'Báo cáo phiên',
    than: [
      panel({
        ten: 'Kiếm được', khoa: 'bao-cao', trang: true,
        con: [
          el('div', 'ui-tong', [el('div', 'ui-so-chinh', mo.tong), el('div', 'ui-phu', mo.vi)]),
          hang({ nhan: 'Đơn giao được', giaTri: mo.don }),
          mo.tien.filter(co).map((d) => hang({ nhan: d.ten, giaTri: d.so })),
          !mo.tam && [hang({ nhan: 'Uy tín', giaTri: mo.uyTin }), hang({ nhan: 'Cảng', giaTri: mo.hang }), mo.giuQuyen && el('div', 'ui-phu', mo.giuQuyen)],
          mo.oxy && [el('b', 'ui-muc', 'Tikko bán'), mo.bong ? moiOxy(muaOxy()) : muaOxy()],
        ],
      }),
      mo.giu.length > 0 && panel({ ten: 'Thành phẩm về kho', khoa: 'kho', con: mo.giu.map((d) => hang({ nhan: d.ten, giaTri: d.so })) }),
      mat && panel({
        ten: 'Mất', khoa: 'mat',
        con: [
          Number(mo.roi) > 0 && hang({ nhan: 'Tàu bỏ đi', giaTri: mo.roi, muc: 'thieu' }),
          mo.mat.map((d) => hang({ nhan: d.ten, giaTri: d.so, muc: 'thieu' })),
          mo.lyDo && el('div', 'ui-phu', `Chậm nhất ở: ${mo.lyDo}`),
        ],
      }),
    ],
    chan: laFocus(nut({ chu: 'Tiếp tục', phim: 'Enter', chinh: true, lui: true, lam: lam.xongBaoCao })),
  });
  e.classList.add('ui-bao-cao');
  return e;
}

export const mau = {
  'Cảng chạy tạm': { tam: true, bong: true, oxy: { chu: 'Mua Bình Oxy nhỏ, 35 Tally', lyDo: null }, don: '3/3', roi: '0', tien: [{ ten: 'Doanh thu sản phẩm', so: '105 Tally' }, { ten: 'Tip', so: '9 Tally' }, { ten: 'Dịch vụ', so: '0 Tally' }], tong: '114 Tally', vi: 'Ví: 114 Tally', giu: [], mat: [], lyDo: null },
  'Phiên trống': { don: '0/0', roi: '0', tien: [{ ten: 'Doanh thu sản phẩm', so: '0 Tally' }, { ten: 'Tip', so: '0 Tally' }, { ten: 'Dịch vụ', so: '0 Tally' }], tong: '0 Tally', vi: 'Ví: 0 Tally', uyTin: '+0 (đang có 0)', hang: 'Hạng 1, cao nhất 1', giuQuyen: null, giu: [], mat: [], lyDo: null },
  'Phiên thường': {
    don: '14/19', roi: '7', tien: [{ ten: 'Doanh thu sản phẩm', so: '620 Tally' }, { ten: 'Tip', so: '74 Tally' }, { ten: 'Dịch vụ', so: '60 Tally' }], tong: '754 Tally', vi: 'Ví: 1174 Tally',
    uyTin: '-4 (đang có 66)', hang: 'Hạng 1, cao nhất 2', giuQuyen: 'Quyền đã mở không bị thu hồi',
    giu: [{ ten: 'Hàng quặng', so: 'x2' }, { ten: 'Hàng Driftmoth (2 sao)', so: 'x1' }], mat: [{ ten: 'Quặng sắt thiên thạch', so: 'x12' }, { ten: 'Driftmoth ★★☆', so: 'x1' }],
    lyDo: 'Máy dừng vì khay chất thải đầy 41 giây',
  },
};
