// GD-207: bộ chiếu phim mở đầu: đồng hồ, tải hình từng cảnh, câu kể, mốc tiếng, Bỏ qua. Phần vẽ là phim-ve.mjs của Art.
import { el, nut } from './bo.mjs';
import { urlHinh } from './hinh-vat.mjs';
import { giamChuyenDong } from '../data/cai-dat.mjs';
import { CAU, CHU, CO_PHU_DE, KY_TU_GIAY, NGON_NGU, TIENG, TRE } from '../data/phim-mo-dau.mjs';
import { CANH, ve } from '../render/phim-ve.mjs';
import { laDtMay } from './man-dt.mjs';
import { napManhDt } from './manh-dt.mjs';

export const CHONG_DUP = 0.35; // giây đầu mỗi cảnh không nhận qua cảnh
export const HAN_CHO = 20; // giây chờ hình một cảnh, quá thì bỏ cả phim
const SO_CANH = Object.keys(CANH).length;

// Bản đăng gộp hình theo cảnh dùng lần đầu (anh/phim-1.json tới -8), để không vượt trần số file. gom.mjs bật.
const GOI_PHIM = false;
const goi = new Map();
function diaChi(ten) {
  if (!GOI_PHIM) return urlHinh(`phim/${ten}.webp`);
  const k = Object.keys(CANH).find((n) => CANH[n].anh.includes(ten));
  if (!goi.has(k)) goi.set(k, fetch(`anh/phim-${k}.json`).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }));
  return goi.get(k).then((g) => g[ten]).catch((err) => { goi.delete(k); throw err; });
}

export const HAN_GIU = 15; // giây giữ thêm cảnh chờ đọc xong câu, quá thì đi tiếp kẻo tiếng treo làm kẹt phim

/** Đồng hồ phim. sanSang(n): true hình cảnh n đã về, false đang tải, null tải lỗi (bỏ cảnh đó). giu(n): true thì câu của cảnh n chưa đọc xong. */
export function mayPhim(sanSang, giu = () => false) {
  let n = 1, t = 0, cho = 0, them = 0, bam = false, het = false;
  const toi = () => { n += 1; t = 0; cho = 0; them = 0; bam = false; het = n > SO_CANH; };
  const doi = (dt) => { cho += dt; if (cho >= HAN_CHO) het = true; };
  return {
    get n() { return Math.min(n, SO_CANH); }, get t() { return t; }, get het() { return het; },
    buoc(dt) {
      if (het) return;
      const s = sanSang(n);
      if (s === null) return toi();
      if (!s) return doi(dt);
      t += dt;
      if (t < CANH[n].giay) return;
      if (!bam && them < HAN_GIU && giu(n)) { t = CANH[n].giay; them += dt; return; } // câu dài hơn cảnh: giữ khung cuối, không cắt giọng
      if (n < SO_CANH && sanSang(n + 1) === false) { t = CANH[n].giay; return doi(dt); } // đứng ở khung cuối, không để màn đen
      toi();
    },
    qua() { if (het || t < CHONG_DUP) return false; t = CANH[n].giay; bam = true; return true; },
  };
}

/** lam: { xongPhim, nhipPhim(cảnh, giây trong cảnh), tiengPhim(id|null), giongPhim(ma|null), dangNoi(), choPhim(so), chePhim() }. */
export function dung(mo, lam = {}) {
  const anh = new Map(); // tên -> { hinh, ok: undefined đang tải, true, false lỗi }
  const tai = (n) => {
    for (const ten of CANH[n]?.anh ?? []) {
      if (anh.has(ten)) continue;
      const o = { hinh: new Image() };
      anh.set(ten, o);
      const hong = () => { o.ok = false; console.warn(`Phim mở đầu: không tải được ${ten}`); };
      o.hinh.onload = () => (o.hinh.decode?.() ?? Promise.resolve()).then(() => { o.ok = true; }, () => { o.ok = true; });
      o.hinh.onerror = hong;
      diaChi(ten).then((u) => { o.hinh.src = u; }, hong);
    }
  };
  const cua = (n) => CANH[n].anh.map((ten) => anh.get(ten)?.ok);
  const sanSang = (n) => { tai(n); const ds = cua(n); return ds.includes(false) ? null : ds.every(Boolean); };
  let tCau = 0; // giây câu hiện tại đã đứng trên màn
  let tCanh = 0; // giây thật đã ở cảnh này, kể cả lúc giữ khung chờ giọng
  const chuCua = (ma) => CHU[NGON_NGU][ma] ?? '';
  const may = mayPhim(sanSang, (n) => !!CAU[n] && CAU[n + 1] !== CAU[n] && (!!lam.dangNoi?.() || tCau < (TRE[n] ?? 0) + chuCua(CAU[n]).length / KY_TU_GIAY));
  const lay = (ten) => { const o = anh.get(ten); return o?.ok ? o.hinh : null; };

  const canvas = el('canvas');
  const chu = el('p');
  canvas.tabIndex = -1; // focus ở canvas: để nút Bỏ qua giữ focus thì Enter hay nút A bỏ cả phim
  canvas.dataset.focus = '1';
  canvas.style.outline = 'none';
  const boQua = nut({ chu: 'Bỏ qua', phim: 'Esc', lui: true, lam: () => xong(), khoa: 'bo-qua-phim' });
  const goc = el('div', 'ui-tinh-day ui-phim', [canvas, chu, boQua]);
  if (laDtMay()) { goc.classList.add('dt-anh'); napManhDt(); }
  Object.assign(goc.style, { position: 'absolute', inset: '0', pointerEvents: 'auto', isolation: 'isolate', overflow: 'hidden', background: 'var(--ui-nen)' });
  goc.style.setProperty('left', '0', 'important'); // phủ cả khung rộng, không theo hộp 16:9 ở giữa
  Object.assign(canvas.style, { position: 'absolute', inset: '0', width: '100%', height: '100%' });
  // Lớp giao diện bị thu phóng theo khung 1920, --px đổi một px màn thật ra px của khung. Mọi số của dòng theo em nên đi cùng cỡ chữ.
  const px = 'var(--px, 1)', le = (canh) => `env(safe-area-inset-${canh}) * ${px}`;
  Object.assign(chu.style, { position: 'absolute', left: '50%', transform: 'translateX(-50%)', margin: '0', fontSize: `calc(${CO_PHU_DE} * ${px})`, lineHeight: '1.3', bottom: `calc(max(0.4em, ${le('bottom')}) + 0.15em)`, width: 'max-content', maxWidth: `min(40em, calc(100% - 2em - 2 * max(${le('left')}, ${le('right')})))`, textAlign: 'center', textWrap: 'balance', color: 'var(--ui-trang)', textShadow: [...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, y]) => `${x * 0.05}em ${y * 0.05}em 0.05em var(--ui-muc)`), '0 0.1em 0.25em var(--ui-muc)', '0 0 0.6em var(--ui-muc)', '0 0 1em var(--ui-muc)'].join() });
  Object.assign(boQua.style, { position: 'absolute', top: 'calc(max(8px, env(safe-area-inset-top)) * var(--px, 1))', right: 'calc(max(16px, env(safe-area-inset-right)) * var(--px, 1))', minWidth: 'calc(88px * var(--px, 1))', minHeight: 'calc(48px * var(--px, 1))', zIndex: '1' });
  chu.hidden = true;

  let luc = null, hen = 0, daGan = false, canhCu = 0, cauCu = null, cauCho = null, mocCu = -1;
  const g = canvas.getContext('2d');
  const dong = () => { cancelAnimationFrame(hen); hen = 0; removeEventListener('keydown', phimBam, true); };
  const qua = () => { if (may.qua()) lam.tiengPhim?.(null); }; // người chơi nhảy cảnh thì tắt clip đang kêu, tự qua thì để mờ chéo
  const xong = () => { if (!hen) return; dong(); lam.xongPhim?.(); };
  const phimBam = (e) => {
    if (e.ctrlKey || e.altKey || e.metaKey || e.code === 'Escape' || e.code === 'Tab' || /^F\d/.test(e.code)) return; // Esc bấm nút Bỏ qua
    e.preventDefault(); e.stopPropagation();
    if (!e.repeat) qua();
  };
  goc.addEventListener('click', (e) => { if (!e.target.closest?.('button')) qua(); });

  const khung = (nay) => {
    if (goc.isConnected) daGan = true;
    else if (daGan) { dong(); lam.xongPhim?.(); return; } // bị gỡ (đổi màn) thì trả tiếng và cờ
    const dt = luc === null ? 0 : Math.min(0.1, (nay - luc) / 1000); // ẩn tab rồi quay lại không nhảy cóc
    luc = nay;
    hen = requestAnimationFrame(khung);
    // Cảnh đầu chưa đủ hình thì phủ màn chờ của GD-216. Màn chờ còn phủ thì phim chưa chạy.
    if (!canhCu) lam.choPhim?.(sanSang(1) === false ? cua(1).filter((o) => !o).length : 0);
    if (lam.chePhim?.()) { // đồng hồ quá hạn vẫn đếm dưới màn chờ, hình treo thì bỏ phim
      if (sanSang(may.n) === false) may.buoc(dt);
      if (may.het) xong();
      return;
    }
    const n = may.n;
    tCau += dt;
    may.buoc(dt);
    if (may.het) return xong();
    tCanh = may.n === n ? tCanh + dt : 0;
    lam.nhipPhim?.(may.n, tCanh);
    if (sanSang(may.n) !== true) return;
    if (may.n + 1 <= SO_CANH) tai(may.n + 1);
    const r = canvas.getBoundingClientRect(), ti = Math.min(3, globalThis.devicePixelRatio || 1);
    const W = Math.round(r.width * ti), H = Math.round(r.height * ti);
    if (!W || !H) return;
    if (canvas.width !== W || canvas.height !== H) Object.assign(canvas, { width: W, height: H });
    ve(g, W, H, may.n, may.t, lay, giamChuyenDong());
    if (may.n !== canhCu) {
      if (!canhCu) lam.choPhim?.(0);
      canhCu = may.n; mocCu = -1;
      goc.dataset.canh = String(may.n);
      const ma = CAU[may.n] ?? null;
      if (ma !== cauCu) {
        cauCu = ma;
        tCau = 0;
        chu.hidden = true;
        chu.textContent = chuCua(ma);
        cauCho = ma ? (TRE[may.n] ?? 0) : null;
        if (!ma) lam.giongPhim?.(null);
      }
    }
    if (cauCho !== null && tCau >= cauCho) {
      cauCho = null;
      chu.hidden = false;
      lam.giongPhim?.(cauCu);
    }
    for (const [luot, id] of TIENG[may.n] ?? []) if (luot > mocCu && luot <= may.t) lam.tiengPhim?.(id);
    mocCu = may.t;
  };
  addEventListener('keydown', phimBam, true);
  hen = requestAnimationFrame(khung);
  return goc;
}

export const id = 'phim';
