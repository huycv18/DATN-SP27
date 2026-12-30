// UI-10 HUD khi đi trong trạm: đầu trang và thẻ mục tiêu (ban-giao/ui-concept/ux-tung-man.md U1.3).
import { el, nut, hang } from '../ui/bo.mjs';
import { urlHinh, hinhVat, hinhKhoang } from '../ui/hinh-vat.mjs';
import { giamChuyenDong, mayManCham } from '../data/cai-dat.mjs';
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

// GD-205: câu cách làm, GDM duyệt.
const CACH = { cuakhi: 'Theo vệt sáng ra Cửa khí, bay ra nhặt đồ.', ngu: 'Theo vệt sáng tới giường rồi ngủ.' };
export const cachLam = (dich) => (dich ? CACH[dich] ?? 'Theo vệt sáng tới khoang này.' : 'Giờ chưa cần đi đâu.');

/** Ô nhiệm vụ: hình của việc (đồ còn thiếu, không thiếu thì khoang cần tới), chạm thì mở cách làm bằng hình. */
function theViec(mo, moRa) {
  const thieu = mo.thieu.filter((t) => t.co < t.can).slice(0, 3);
  const phong = () => (mo.dich ? hinhKhoang(mo.dich, false, 'phong') : null);
  const e = el('section', 'ui-panel ui-the-muc-tieu', [
    el('h2', null, [(thieu[0] && hinhVat(thieu[0].ten, 'viec')) || phong(), el('span', null, mo.nhiemVu)]),
    mo.thieu.slice(0, 3).map((t) => hang({ nhan: t.ten, giaTri: `${t.co}/${t.can}`, muc: t.co >= t.can ? 'dat' : 'thieu' })),
    mo.baoMoc && el('div', 'ui-phu', mo.baoMoc),
    el('div', 'cach', [el('div', 'hinh', [thieu.map((t) => el('figure', null, [hinhVat(t.ten, 'viec'), el('small', null, `${t.co}/${t.can}`)])), thieu.length > 0 && mo.dich && el('b', null, '→'), phong()]), el('p', null, cachLam(mo.dich))]),
  ]);
  e.tabIndex = 0;
  e.setAttribute('role', 'button');
  const bam = () => { e.classList.toggle('mo'); moRa?.(e.classList.contains('mo')); };
  e.addEventListener('click', () => { bam(); e.blur(); });
  e.addEventListener('keydown', (p) => { if (p.code === 'Enter') { p.stopPropagation(); bam(); } });
  return e;
}

function con(mo, lam, ho = veDongHo(mo), moRa = null) {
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
    theViec(mo, moRa),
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
  const khoa = JSON.stringify([mo.ngay, mo.pha, mo.tally, mo.loiLuu, mo.nhiemVu, mo.dich, mo.thieu, mo.baoMoc]);
  if (khoa !== s.cu) {
    if (s.ngay !== mo.ngay || s.pha !== mo.pha) s.ho = veDongHo(mo, s, s.lop);
    s.ngay = mo.ngay;
    s.pha = mo.pha;
    s.cu = khoa;
    // Việc mới thì nảy một lần và kêu. s.viec chỉ sống trong lần chạy này nên tải lại trang không nảy.
    const moi = s.viec !== undefined && s.viec !== mo.nhiemVu && !!mo.nhiemVu;
    if (s.viec !== mo.nhiemVu) s.dangMo = false;
    s.viec = mo.nhiemVu;
    const ds = con(mo, lam, s.ho, (dangMo) => { s.dangMo = dangMo; if (dangMo && mo.dich) ctx.events?.emit('tram:chiDuong', { dich: mo.dich }); });
    const the = ds.at(-1);
    if (s.dangMo) the.classList.add('mo');
    s.e.replaceChildren(...ds);
    s.the = the;
    if (moi) {
      ctx.events?.emit('tram:viecMoi', {});
      if (!giamChuyenDong()) the.animate?.([{ transform: 'none' }, { transform: 'scale(1.12)' }, { transform: 'none' }], { duration: 450, easing: 'ease-out' });
    }
  }
  // Điện thoại: ô mở ra che cả người lẫn vệt sáng, nên bước đi là tự thu lại.
  if (!s.dangMo) s.tu = null;
  else if (mayManCham()) {
    s.tu ??= { x: ctx.tram.x, z: ctx.tram.z };
    if (Math.hypot(ctx.tram.x - s.tu.x, ctx.tram.z - s.tu.z) > 0.8) {
      s.dangMo = false;
      s.e.querySelector('.ui-the-muc-tieu')?.classList.remove('mo');
    }
  }
  // Đứng ở chỗ bơm thì cất ô nhiệm vụ, nó che cột kính (Art, GD-211).
  if (s.the?.style) s.the.style.visibility = ctx.tram?.oBom ? 'hidden' : '';
  return true;
}

export const mau = {
  'Ngày đầu': {
    ngay: 1, pha: 'morning', dich: 'cuakhi', tally: 0, baoMoc: null, loiLuu: null, nhiemVu: 'Lấy Mảnh vỏ Cradle, Dây cáp, Bo mạch về sửa Khoang hãm xoay',
    thieu: [{ ten: 'Mảnh vỏ Cradle', co: 0, can: 14 }, { ten: 'Dây cáp đứt', co: 6, can: 6 }],
  },
  'Đã sửa hết, lỗi lưu': {
    ngay: 9, pha: 'evening', dich: 'ngu', tally: 12500, baoMoc: 'Đạt mốc: Đơn đầu tiên', loiLuu: 'Chưa lưu được', thieu: [],
    nhiemVu: 'Lắp động cơ, còn thiếu: Van tiết lưu (mua ở Shop bằng Tally), lõi của Scrapmaw (khu sâu Cinder)',
  },
};
