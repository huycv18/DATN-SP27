// HUD khi đi trong trạm: đầu trang và thẻ mục tiêu của U1.3. Cùng phần tử và class với màn bấm chọn (ui/man/tram.mjs).
import { el, nut, hang } from '../ui/bo.mjs';
import { lopChung } from '../ui/lop.mjs';

function dung(mo, lam) {
  const nutDau = (chu, phim, viec) => { const b = nut({ chu, phim, lam: viec }); b.style.pointerEvents = 'auto'; return b; };
  return [
    el('header', 'ui-dau', [
      el('div', 'ten', [el('h1', null, 'Station Ember'), el('div', 'ui-phu', mo.pha)]),
      el('div', 'ui-phai', [
        el('div', 'ui-dam', `${mo.tally} Tally`),
        nutDau('Sổ tay', 'J', lam.soTay), nutDau('Kho', 'Tab', lam.kho), nutDau('Bản đồ', 'M', lam.banDo), nutDau('Menu', 'Esc', lam.tamDung),
      ]),
    ]),
    mo.loiLuu && el('div', 'ui-loi-luu', `▲ ${mo.loiLuu}`),
    el('section', 'ui-panel ui-the-muc-tieu', [
      el('h2', null, mo.nhiemVu),
      mo.thieu.slice(0, 3).map((t) => hang({ nhan: t.ten, giaTri: `${t.co}/${t.can}`, muc: t.co >= t.can ? 'dat' : 'thieu' })),
      mo.baoMoc && el('div', 'ui-phu', mo.baoMoc),
    ]),
  ].filter(Boolean);
}

const noi = new WeakMap();

/** Gọi mỗi khung khi đang đi trong trạm. Khung nào không gọi thì HUD tự ẩn, như capNhatCang. */
export function capNhatTram(ctx, mo, lam) {
  if (typeof document === 'undefined' || !ctx.render?.canvas) return false;
  let s = noi.get(ctx);
  if (!s) {
    s = { e: el('div', 'ui-hud-man ui-tram'), cu: '', goi: false };
    Object.assign(s.e.style, { background: 'none', pointerEvents: 'none' });
    noi.set(ctx, s);
    lopChung(ctx.render.canvas).hud.append(s.e);
    ctx.render.addOverlay(() => { if (!s.goi) s.e.hidden = true; s.goi = false; });
  }
  s.goi = true;
  s.e.hidden = false;
  const khoa = JSON.stringify([mo.pha, mo.tally, mo.loiLuu, mo.nhiemVu, mo.thieu, mo.baoMoc]);
  if (khoa !== s.cu) { s.cu = khoa; s.e.replaceChildren(...dung(mo, lam)); }
  return true;
}
