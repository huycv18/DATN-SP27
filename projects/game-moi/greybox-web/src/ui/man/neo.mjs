// Cảnh C1.2 sau khi sửa Khoang neo (cot-truyen.md "Tối ngày 1"): không chữ, không giọng. Vẽ theo bảng
// anh/ui/tranh/neo-canh.json của Art (ban-giao/art/mo-dau.md): toạ độ trên tờ 2000 x 1160, mốc giây, máy quay.
// Bấm một lần nhảy tới khung cuối, bấm lần nữa mới đóng.
import { laDtMay } from '../man-dt.mjs';
import { napManhDt } from '../manh-dt.mjs';
import { el, nut } from '../bo.mjs';
import { urlHinh } from '../hinh-vat.mjs';
import { giamChuyenDong } from '../../data/cai-dat.mjs';
import { laFocus } from './chung.mjs';

export const id = 'neo';

const NOI = { deu: (u) => u, cham: (u) => 1 - (1 - u) ** 2, mem: (u) => u * u * (3 - 2 * u), nhanh: (u) => u * u };
/** Giá trị ở giây t của một đường mốc [[giây, giá trị, cách nội suy tới mốc đó]]. */
export function gt(m, t) {
  if (!Array.isArray(m)) return m;
  for (let i = 1; i < m.length; i++) {
    const a = m[i - 1], b = m[i];
    if (t < b[0]) return t > a[0] ? a[1] + (b[1] - a[1]) * NOI[b[2] ?? 'deu']((t - a[0]) / (b[0] - a[0])) : a[1];
  }
  return m.at(-1)[1];
}

const docBang = async (f) => { const u = await urlHinh(f); return typeof u === 'string' ? (await fetch(u)).json() : u; }; // bản đóng gói trả sẵn object
const docHinh = async (f) => { const i = new Image(); i.src = await urlHinh(f); await i.decode(); return i; };
// Bản sao một hình tô kín một màu, để làm tối đúng phần phòng mà không tối cửa sổ.
const toMau = (im, mau) => {
  const c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight;
  const g = c.getContext('2d'); g.drawImage(im, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = mau; g.fillRect(0, 0, c.width, c.height);
  return c;
};

async function nap() {
  const [B, bong] = await Promise.all(['ui/tranh/neo-canh.json', 'ui/bong-tikko.json'].map(docBang));
  const ten = [...new Set([...B.lop.map((l) => l.hinh).filter(Boolean), B.tam.file, bong.file])];
  const hinh = Object.fromEntries(await Promise.all(ten.map(async (f) => [f, await docHinh(f)])));
  const L = Object.fromEntries(B.lop.map((l) => [l.ten, l]));
  return { B, bong, hinh, L, phong: toMau(hinh[L.phong.hinh], L.toiTrong.mau) };
}

// Quầng của Art: vầng (1 - d/r1)^2,4 x 0,75 cộng lõi (1 - d/r0)^0,7 ngả trắng, hoà kiểu screen.
function quang(g, x, y, [r0, r1], mau, a) {
  const G = g.createRadialGradient(x, y, 0, x, y, r1);
  const c = [1, 3, 5].map((i) => parseInt(mau.slice(i, i + 2), 16));
  // Lõi cong (mũ 0,7) nên cần nhiều mốc trong r0, thiếu thì rìa quầng ngả xanh lục.
  for (const d of [0, r0 / 4, r0 / 2, r0 * 0.75, r0 * 0.9, r0, r1 / 4, r1 / 2, r1 * 0.75, r1].sort((p, q) => p - q)) {
    const loi = r0 ? Math.max(0, 1 - d / r0) : 0;
    const v = (Math.max(0, 1 - d / r1) ** 2.4 * 0.75 + loi ** 0.7) * a;
    G.addColorStop(d / r1, `#${c.map((k) => Math.min(255, Math.round(v * (k + (255 - k) * loi * 0.6))).toString(16).padStart(2, '0')).join('')}`);
  }
  return G;
}

function ve(g, { B, bong, hinh, L, phong }, t) {
  const [W, H] = B.khung, tam = hinh[B.tam.file], net = B.tam.net;
  // Máy quay: giữ bề ngang, màn dẹt hơn 16:9 thì cắt đều trên dưới quanh nhinY.
  const q = B.mayQuay, r = q.rung, u = t - r.luc, k = u >= 0 && u < r.tat ? r.bien * (1 - u / r.tat) ** 2 : 0;
  const w = 1920 / gt(q.phong, t), h = w * g.canvas.height / g.canvas.width, ti = g.canvas.width / w;
  const giu = (v, d, c) => Math.min(Math.max(v, d / 2), c - d / 2);
  const x = giu(gt(q.nhinX, t) + k * Math.sin(u / r.nhip * Math.PI), w, W);
  const y = giu(gt(q.nhinY, t) + k * 0.7 * Math.cos(u / r.nhip * Math.PI * 1.3), h, H);
  g.setTransform(ti, 0, 0, ti, (w / 2 - x) * ti, (h / 2 - y) * ti);

  const mon = (o, tx, ty, xoay = 0, co = 1) => {
    const [sx, sy, sw, sh] = B.tam.o[o], rong = sw / net * co, cao = sh / net * co;
    g.save(); g.translate(tx, ty); g.rotate(xoay * Math.PI / 180); g.drawImage(tam, sx, sy, sw, sh, -rong / 2, -cao / 2, rong, cao); g.restore();
  };
  const toaSang = (x, y, l, a) => {
    if (a <= 0.01) return;
    g.globalCompositeOperation = 'screen'; g.fillStyle = quang(g, x, y, l.r, l.mau, a); g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over';
  };
  const den = gt(L.den.a, t);
  for (const l of B.lop) {
    if (l.lap) { // tấm nối nhau, tấm lẻ lật ngang
      const im = hinh[l.hinh], lx = gt(l.x, t), i0 = Math.floor(-lx / l.lap) - 1;
      for (let i = i0; i < i0 + 4; i++) {
        g.save(); g.translate(lx + i * l.lap, l.dy ?? 0);
        if (l.latXen && i % 2) { g.translate(im.naturalWidth, 0); g.scale(-1, 1); }
        g.drawImage(im, 0, 0); g.restore();
      }
    } else if (l.oBong) {
      const s = gt(l.phong, t), o = bong.o.indexOf(l.oBong), [dx, dy] = bong.duoi, { rong, cao, net: n } = bong;
      if (s > 0.05) g.drawImage(hinh[l.hinh], 0, o * cao * n, rong * n, cao * n, gt(l.x, t) - dx * s, gt(l.y, t) - dy * s, rong * s, cao * s);
    } else if (l.hinh) g.drawImage(hinh[l.hinh], gt(l.x, t), 0);
    else if (l.ten === 'cap') { // dây lặp theo chiều dài từ điểm tu tới chuôi móng
      if (t <= l.tuGiay) continue;
      const m = L.mong, goc = m.xoay * Math.PI / 180, [cx, cy] = m.chuoi, [ax, ay] = l.tu;
      const bx = gt(m.x, t) + Math.cos(goc) * cx - Math.sin(goc) * cy, by = gt(m.y, t) + Math.sin(goc) * cx + Math.cos(goc) * cy;
      const [sx, sy, sw, sh] = B.tam.o[l.o], buoc = sw / net, dai = Math.hypot(bx - ax, by - ay) + 6;
      g.save(); g.translate((ax + bx) / 2, (ay + by) / 2); g.rotate(Math.atan2(by - ay, bx - ax));
      for (let d = 0; d < dai; d += buoc) {
        const doan = Math.min(buoc, dai - d);
        g.drawImage(tam, sx, sy, sw * doan / buoc, sh, d - dai / 2, -sh / net / 2, doan, sh / net);
      }
      g.restore();
    } else if (l.ten === 'denBao') l.x.forEach((lx, i) => mon(l.o[l.bat[i] && t >= l.tuGiay ? 1 : 0], lx, l.y));
    else if (l.o) { // phong: cỡ quanh tâm hình (tàu lớn dần từ đốm sáng)
      const co = gt(l.phong ?? 1, t);
      if (co >= 0.02) mon(l.o, gt(l.x, t), gt(l.y, t) + (l.nhun ? l.nhun[0] * Math.sin(2 * Math.PI * t / l.nhun[1]) : 0), l.xoay, co);
    } else if (l.quang) toaSang(...l.quang, l, typeof l.a === 'string' ? den * 0.45 : den); // "den*0.45": ăn theo đèn dock
    else if (l.ten === 'dom') toaSang(gt(l.x, t), gt(l.y, t), l, gt(l.a, t)); // đốm sáng đi trên đường của tàu
    else if (l.mau) {
      const a = gt(l.a, t);
      if (a <= 0.01) continue;
      g.globalAlpha = a;
      if (l.vung === 'cuaSo') { const [x0, y0, x1, y1] = B.cuaSo; g.fillStyle = l.mau; g.fillRect(x0, y0, x1 - x0, y1 - y0); } else g.drawImage(phong, 0, 0);
      g.globalAlpha = 1;
    }
  }
}

export function dung(mo, lam = {}) {
  const cv = el('canvas');
  Object.assign(cv.style, { position: 'absolute', inset: '0', width: '100%', height: '100%' });
  let cuoi = giamChuyenDong(), bamRoi = false; // cuoi: đang ở khung cuối
  const bam = () => { if (cuoi || bamRoi) lam.tiepCanh?.(); else bamRoi = true; }; // hình không về thì bấm hai lần vẫn đóng được
  const tiep = laFocus(nut({ chu: 'Tiếp', phim: 'E', phimTat: true, chinh: true, lam: bam, khoa: 'tiep' }));
  tiep.dataset.space = '1';
  Object.assign(tiep.style, { position: 'absolute', right: '48px', bottom: '48px' });
  const e = el('div', 'ui-neo', [cv, tiep]);
  if (laDtMay()) { e.classList.add('dt-anh'); napManhDt(); } // nút Tiếp cùng khung dt-nut-* với các nút điện thoại
  Object.assign(e.style, { position: 'absolute', inset: '0', pointerEvents: 'auto', isolation: 'isolate', background: 'var(--ui-nen)' });
  e.addEventListener('click', (v) => { if (!v.target.closest?.('button')) bam(); });
  const g = cv.getContext?.('2d');
  if (!g) return e;
  nap().then((bo) => {
    let tu = null;
    const khung = (luc) => {
      if (!e.isConnected) return;
      const cao = Math.round(1920 * (cv.clientHeight / cv.clientWidth || 9 / 16));
      if (cv.width !== 1920 || cv.height !== cao) { cv.width = 1920; cv.height = cao; }
      tu ??= luc;
      const t = cuoi || bamRoi ? bo.B.dai : (luc - tu) / 1000; // hết phim thì tàu vẫn nhún theo t
      ve(g, bo, t);
      cuoi ||= t >= bo.B.dai;
      requestAnimationFrame(khung);
    };
    requestAnimationFrame(khung);
  }).catch((loi) => { cuoi = true; console.warn(`cảnh C1.2 thiếu hình: ${loi.message}`); });
  return e;
}

export const mau = { 'Tối ngày sửa vòi hãm': {} };
