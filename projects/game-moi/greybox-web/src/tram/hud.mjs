// UI-10 HUD khi đi trong trạm: đầu trang và thẻ mục tiêu (ban-giao/ui-concept/ux-tung-man.md U1.3).
import { el, nut, hang } from '../ui/bo.mjs';
import { urlHinh } from '../ui/hinh-vat.mjs';
import { giamChuyenDong } from '../data/cai-dat.mjs';
import { lopChung } from '../ui/lop.mjs';

export const id = 'tram';
export const hud = true;

const BUOI = { morning: 1, afternoon: 2, evening: 3, sleep: 3 };
const BAO_BUOI = { afternoon: 'Buổi chiều', evening: 'Buổi tối' };

export function dongHo(mo, cu, giam) {
  const mui = BUOI[mo.pha];
  const goc = 120 * mui - 180;
  const doi = cu?.ngay === mo.ngay && mui > BUOI[cu.pha];
  return { mui, goc, tu: doi && !giam ? 120 * BUOI[cu.pha] - 180 : goc, bao: doi ? BAO_BUOI[mo.pha] : null };
}

function veDongHo(mo, cu, lop) {
  const { mui, goc, tu, bao } = dongHo(mo, cu, giamChuyenDong());
  const kim = el('i', 'kim');
  kim.style.transform = `rotate(${goc}deg)`;
  if (tu !== goc) kim.animate([{ transform: `rotate(${tu}deg)` }, { transform: kim.style.transform }], 600);
  const e = el('div', 'dong-ho', [el('i', 'mat'), el('i', 'mui'), kim, el('i', 'bien'), el('b', mo.ngay >= 100 ? 'dai' : null, `Ngày ${mo.ngay}`)]);
  e.style.setProperty('--mui', `${20 * mui}%`);
  urlHinh('ui/dong-ho-buoi.webp').then((f) => e.style.setProperty('--hinh', `url("${f}")`));
  if (bao) lop.dai(bao);
  return e;
}

function con(mo, lam, ho = veDongHo(mo)) {
  // Bấm xong thì nhả focus, để Space hay Enter lúc đang đi không bấm lại nút.
  const nutDau = (chu, phim, viec) => { const b = nut({ chu, phim, lam: viec }); b.addEventListener('click', () => b.blur()); return b; };
  return [
    el('header', 'ui-dau', [
      el('div', 'ten', [ho, el('h1', null, 'Station Ember')]),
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
export const dung = (mo, lam = {}) => el('div', 'ui-hud-man ui-tram', con(mo, lam));

const noi = new WeakMap();

/** Gọi mỗi khung khi đang đi trong trạm. Khung nào không gọi thì HUD tự ẩn, như capNhatCang. */
export function capNhatTram(ctx, mo, lam) {
  if (ctx.game?.where !== 'station' || typeof document === 'undefined' || !ctx.render?.canvas) return false;
  let s = noi.get(ctx);
  if (!s) {
    s = { e: el('div', 'ui-hud-man ui-tram'), cu: '', goi: false };
    noi.set(ctx, s);
    s.lop = lopChung(ctx.render.canvas);
    s.lop.hud.append(s.e);
    ctx.render.addOverlay(() => { if (!s.goi) s.e.hidden = true; s.goi = false; });
  }
  s.goi = true;
  s.e.hidden = false;
  const khoa = JSON.stringify([mo.ngay, mo.pha, mo.tally, mo.loiLuu, mo.nhiemVu, mo.thieu, mo.baoMoc]);
  if (khoa !== s.cu) {
    if (s.ngay !== mo.ngay || s.pha !== mo.pha) s.ho = veDongHo(mo, s, s.lop);
    s.ngay = mo.ngay;
    s.pha = mo.pha;
    s.cu = khoa;
    s.e.replaceChildren(...con(mo, lam, s.ho));
  }
  return true;
}

export const mau = {
  'Ngày đầu': {
    ngay: 1, pha: 'morning', tally: 0, baoMoc: null, loiLuu: null, nhiemVu: 'Lấy Mảnh vỏ Cradle, Dây cáp, Bo mạch về sửa Khoang neo',
    thieu: [{ ten: 'Mảnh vỏ Cradle', co: 0, can: 14 }, { ten: 'Dây cáp đứt', co: 6, can: 6 }],
  },
  'Đã sửa hết, lỗi lưu': {
    ngay: 9, pha: 'evening', tally: 12500, baoMoc: 'Đạt mốc: Đơn đầu tiên', loiLuu: 'Chưa lưu được', thieu: [],
    nhiemVu: 'Lắp động cơ, còn thiếu: Van tiết lưu (mua ở Shop bằng Tally), lõi của Scrapmaw (khu sâu Cinder)',
  },
};
