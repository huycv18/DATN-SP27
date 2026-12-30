// GD-207: bộ chiếu phim mở đầu. Dữ liệu ở src/data/phim-mo-dau.mjs, file này không biết có bao nhiêu cảnh.
// Vẽ thẳng lên canvas đúng mật độ màn, chỉ tải hình khi chiếu, tải trước cảnh kế, chưa kịp thì đứng ở cảnh đang chiếu.
import { el, nut } from './bo.mjs';
import { urlHinh } from './hinh-vat.mjs';
import { giamChuyenDong } from '../data/cai-dat.mjs';
import { PHIM } from '../data/phim-mo-dau.mjs';
import { laDtMay } from './man-dt.mjs';
import { MAU } from './mau.mjs';
import { napManhDt } from './manh-dt.mjs';

export const NOI_GIAY = 0.6;
export const CHONG_DUP = 0.35; // giây đầu mỗi cảnh không nhận qua cảnh

const EM = { deu: (k) => k, vao: (k) => k * k, ra: (k) => k * (2 - k), em: (k) => k * k * (3 - 2 * k) };
const CHO = { x: 0, y: 0, co: 1, goc: 0, mo: 1 };

/** Chỗ của một lớp ở phần k (0..1) của cảnh. giam: giảm chuyển động thì đứng ở chỗ cuối, chỉ còn mờ dần. */
export function choLop(l, k, giam = false) {
  const a = { ...CHO, ...l.tu }, b = { ...a, ...l.den };
  const t = (EM[l.em] ?? EM.em)(Math.min(1, Math.max(0, k)));
  return Object.fromEntries(Object.keys(CHO).map((n) => [n, giam && n !== 'mo' ? b[n] : a[n] + (b[n] - a[n]) * t]));
}

/** Đồng hồ phim, thuần tính toán. sanSang(i): hình của cảnh i đã về chưa. */
export function mayPhim(phim, sanSang = () => true) {
  let i = 0, t = 0, het = false;
  const sang = () => {
    if (i + 1 >= phim.length) { het = true; return true; }
    if (!sanSang(i + 1)) return false; // giữ cảnh đang chiếu, không để màn đen
    i++; t = 0;
    return true;
  };
  return {
    get i() { return i; }, get t() { return t; }, get het() { return het; },
    buoc(dt) {
      if (het || !sanSang(i)) return;
      t += dt;
      if (t >= phim[i].giay) { const du = t - phim[i].giay; if (sang()) { if (!het) t = du; } else t = phim[i].giay; }
    },
    /** Người bấm qua cảnh. Chống chạm đúp. */
    qua() { return !het && sanSang(i) && t >= CHONG_DUP && sang(); },
  };
}

/** Cách nối vào một cảnh ở giây t: cũ còn vẽ bên dưới không, cảnh mới đậm mấy, phủ màu gì. */
export function noiLuc(noi, t, coTruoc) {
  const k = Math.min(1, t / NOI_GIAY);
  if (noi === 'mo') return { duoi: coTruoc && k < 1, mo: k, phu: null };
  if (noi === 'trang') return { duoi: false, mo: 1, phu: k < 1 ? { mau: MAU.trang, mo: 1 - k } : null };
  if (noi === 'toi') return { duoi: false, mo: 1, phu: k < 1 ? { mau: MAU.muc, mo: 1 - k } : null };
  return { duoi: false, mo: 1, phu: null };
}

const ngau = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
function veHat(g, W, H, hat, t, mo) {
  g.fillStyle = hat.mau;
  for (let j = 0; j < hat.so; j++) {
    const a = ngau(j + 1), b = ngau(j + 101), c = ngau(j + 201);
    let x = a * W, y = b * H, r = (0.002 + c * 0.003) * H * 2, doDam = 0.5;
    if (hat.loai === 'bui') x = (a * W + t * W * (0.02 + c * 0.05)) % W;
    else if (hat.loai === 'tia') { const k = (t * (0.4 + c) + b) % 1; x = W / 2 + Math.cos(a * 6.283) * k * W * 0.55; y = H / 2 + Math.sin(a * 6.283) * k * H * 0.7; doDam = 1 - k; }
    else { y = H - ((b * H + t * H * 0.04) % H); r = H * (0.03 + c * 0.05); doDam = 0.06 + 0.04 * Math.sin(t + a * 6); }
    g.globalAlpha = doDam * mo;
    g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill();
  }
}

function veCanh(g, W, H, canh, t, anh, mo, giam) {
  const rung = !giam && canh.rung && t >= canh.rung[1] && t < canh.rung[2] ? canh.rung[0] * H : 0;
  g.save();
  if (rung) g.translate(Math.sin(t * 71) * rung, Math.cos(t * 53) * rung);
  for (const l of canh.lop) {
    const c = choLop(l, t / canh.giay, giam);
    if (c.mo <= 0) continue;
    g.globalAlpha = c.mo * mo;
    g.save();
    g.translate(W / 2 + c.x * W, H / 2 + c.y * H);
    g.rotate((c.goc * Math.PI) / 180);
    if (l.mau) { g.fillStyle = l.mau; g.fillRect((-l.rong * c.co * W) / 2, (-l.cao * c.co * H) / 2, l.rong * c.co * W, l.cao * c.co * H); }
    else {
      const h = anh.get(l.hinh);
      if (h?.naturalWidth) {
        const k = Math.max(W / h.naturalWidth, H / h.naturalHeight) * c.co;
        g.drawImage(h, (-h.naturalWidth * k) / 2, (-h.naturalHeight * k) / 2, h.naturalWidth * k, h.naturalHeight * k);
      }
    }
    g.restore();
  }
  if (canh.hat && !giam) veHat(g, W, H, canh.hat, t, mo);
  g.restore();
  g.globalAlpha = 1;
}

/** lam: { xongPhim, tiengPhim }. Trả phần tử phủ cả màn, tự chạy khi đã gắn vào trang và tự dừng khi xong hay bị gỡ. */
export function dung(mo, lam = {}, phim = PHIM) {
  const anh = new Map(); // file -> Image, có complete là xong (hỏng cũng tính là xong để phim không kẹt)
  const ve = new Set();
  const tai = (i) => {
    for (const l of phim[i]?.lop ?? []) {
      if (!l.hinh || anh.has(l.hinh)) continue;
      const h = new Image();
      anh.set(l.hinh, h);
      const da = () => ve.add(l.hinh);
      h.onload = () => (h.decode ? h.decode().then(da, da) : da()); // giải mã xong mới tính là về, khung đầu của cảnh khỏi khựng
      h.onerror = da;
      urlHinh(l.hinh).then((u) => { h.src = u; }, da);
    }
  };
  const may = mayPhim(phim, (i) => phim[i].lop.every((l) => !l.hinh || ve.has(l.hinh)));
  const giam = giamChuyenDong();

  const canvas = el('canvas');
  const chu = el('p');
  // Focus nằm ở canvas: để nút Bỏ qua giữ focus thì Enter hay nút A sẽ bỏ cả phim.
  canvas.tabIndex = -1;
  canvas.dataset.focus = '1';
  canvas.style.outline = 'none';
  const boQua = nut({ chu: 'Bỏ qua', phim: 'Esc', lui: true, lam: () => xong(), khoa: 'bo-qua-phim' });
  const goc = el('div', 'ui-tinh-day ui-phim', [canvas, chu, boQua]);
  if (laDtMay()) { goc.classList.add('dt-anh'); napManhDt(); }
  Object.assign(goc.style, { position: 'absolute', inset: '0', pointerEvents: 'auto', isolation: 'isolate', overflow: 'hidden' });
  goc.style.setProperty('left', '0', 'important'); // phủ cả khung rộng, không theo hộp 16:9 ở giữa
  Object.assign(canvas.style, { position: 'absolute', inset: '0', width: '100%', height: '100%' });
  Object.assign(chu.style, { position: 'absolute', left: '0', right: '0', bottom: '0', margin: '0', padding: 'calc(24px * var(--px, 1)) calc(24px * var(--px, 1)) calc(max(10px, env(safe-area-inset-bottom)) * var(--px, 1))', background: 'linear-gradient(transparent, color-mix(in srgb, var(--ui-muc) 85%, transparent) 60%)', textAlign: 'center', textWrap: 'balance', color: 'var(--ui-trang)', fontSize: 'calc(16px * var(--px, 1))', lineHeight: '1.35', textShadow: '0 1px 2px var(--ui-muc), 0 0 8px var(--ui-muc)' });
  Object.assign(boQua.style, { position: 'absolute', top: 'calc(max(8px, env(safe-area-inset-top)) * var(--px, 1))', right: 'calc(max(16px, env(safe-area-inset-right)) * var(--px, 1))', minWidth: 'calc(88px * var(--px, 1))', minHeight: 'calc(48px * var(--px, 1))', zIndex: '1' });

  let luc = null, hen = 0, canhCu = -1, daGan = false;
  const g = canvas.getContext('2d');
  const xong = () => { if (!hen) return; cancelAnimationFrame(hen); hen = 0; removeEventListener('keydown', phimBam, true); lam.xongPhim?.(); };
  const phimBam = (e) => {
    if (e.code !== 'Enter' && e.code !== 'Space') return; // tay cầm: nút A thành Enter (ui/tay-cam.mjs), Esc bấm nút Bỏ qua
    e.preventDefault(); e.stopPropagation();
    if (!e.repeat) may.qua();
  };
  goc.addEventListener('click', (e) => { if (!e.target.closest?.('button')) may.qua(); });

  const khung = (nay) => {
    if (!goc.isConnected) {
      if (daGan) { hen = 0; removeEventListener('keydown', phimBam, true); return; } // bị gỡ (đổi màn) thì dừng hẳn
    } else daGan = true;
    // Ẩn tab thì rAF đứng, quay lại không nhảy cóc.
    const dt = luc === null ? 0 : Math.min(0.1, (nay - luc) / 1000);
    luc = nay;
    tai(may.i); tai(may.i + 1);
    may.buoc(dt);
    if (may.het) return xong();
    hen = requestAnimationFrame(khung);
    if (!ve.size && phim[may.i].lop.some((l) => l.hinh)) return; // hình đầu chưa về: để nguyên màn đang có bên dưới
    const r = canvas.getBoundingClientRect(), ti = Math.min(3, globalThis.devicePixelRatio || 1);
    const W = Math.round(r.width * ti), H = Math.round(r.height * ti);
    if (!W) return;
    if (canvas.width !== W || canvas.height !== H) Object.assign(canvas, { width: W, height: H });
    const i = may.i, canh = phim[i];
    const n = noiLuc(canh.noi, may.t, i > 0);
    g.fillStyle = MAU.muc;
    if (n.duoi) veCanh(g, W, H, phim[i - 1], phim[i - 1].giay, anh, 1, giam);
    else g.fillRect(0, 0, W, H);
    veCanh(g, W, H, canh, may.t, anh, n.mo, giam);
    if (n.phu) { g.globalAlpha = n.phu.mo; g.fillStyle = n.phu.mau; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
    if (i !== canhCu) {
      canhCu = i;
      goc.dataset.canh = String(i + 1);
      if (chu.textContent !== (canh.chu ?? '')) { chu.textContent = canh.chu ?? ''; chu.animate?.([{ opacity: 0 }, { opacity: 1 }], 500); }
      if (canh.tieng) lam.tiengPhim?.(canh.tieng);
    }
  };
  addEventListener('keydown', phimBam, true);
  hen = requestAnimationFrame(khung);
  return goc;
}

export const id = 'phim';
