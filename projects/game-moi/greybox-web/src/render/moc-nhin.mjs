// Mốc nhìn (map.md 2.11): xác trôi có đèn và bóng Driftlife ở lớp L2, cho chỗ trống khu Gần và Giữa.
// Chỉ để ngắm: không va chạm, không vào bản đồ, không có tên. Đọc map.sights.
import { footprint } from './hinh.mjs';
import { ring } from './khoi.mjs';
import { bakeVariant } from './lop.mjs';
import { glow } from './dem.mjs';
import { layerColor, MAU } from './mau.mjs';
import { PX_U } from '../core/camera.mjs';
import { fitScale } from './anh.mjs';
import { lech } from './dap-denh.mjs';
import { giamNhapNhay } from '../data/cai-dat.mjs';

const THICK = 0.5; // u, chiều dày tấm vỏ

/** Chỗ thấy trên mặt phẳng XZ khi camera ở (cx, cz): đúng chỗ khi mốc ở giữa màn, lệch dần theo Parallax. */
export function sightAt(s, f, cx, cz, time = 0) {
  const sway = s.kind === 'Silhouette' ? Math.sin(time * 0.35 + s.x) * 1.2 : 0; // bóng lượn chậm 1,2 u quanh chỗ của nó
  return [s.x + (1 - f) * (cx - s.x) + sway, s.z + (1 - f) * (cz - s.z)];
}

/** Độ rõ của bóng theo con thật gần nhất, tính ở chỗ mắt nhìn thấy bóng. */
export function roBong(p, that) {
  let gan = Infinity;
  for (let i = 0; i < that.length; i++) { const dx = that[i].x - p.x, dz = that[i].z - p.z; gan = Math.min(gan, dx * dx + dz * dz); }
  return Math.max(0, Math.min(1, (Math.sqrt(gan) - 6) / 2));
}

// Đàn bơi ngang ở lớp sâu (đợt 26, phần C): mỗi ô 22 u một đàn, bơi hết ô thì mờ đi rồi vòng lại. Trung bình mỗi màn một đến hai đàn cho cả hai lớp.
const O_DAN = 22;
const LOAI_DAN = ['DL-G01', 'DL-G04', 'DL-G02'];
const SANG_DAN = { L2: { BrightnessCap: 85, Fog: 5, Saturation: 80 }, L3: { BrightnessCap: 80, Fog: 30, Saturation: 70 } }; // sáng hơn nền vừa đủ thấy
const oDan = new Map(); // mã ô -> phần không đổi của đàn
function danCua(khoa) {
  let d = oDan.get(khoa);
  if (!d) {
    const r = (ten) => lech(`${khoa}:${ten}`);
    d = {
      pha: r('pha'), toc: 0.5 + 0.4 * r('toc'), x: 0.2 + 0.6 * r('x'), z: 0.2 + 0.6 * r('z'), loai: LOAI_DAN[Math.floor(r('loai') * LOAI_DAN.length)], chieu: r('chieu') < 0.5 ? -1 : 1,
      con: Array.from({ length: 4 + Math.floor(r('so') * 4) }, (_, n, so = 4 + Math.floor(r('so') * 4)) => [((n + r(`a${n}`)) / so - 0.5) * 3.6, (r(`b${n}`) - 0.5) * 1.6, r(`c${n}`)]), // rải đều theo bề ngang
    };
    oDan.set(khoa, d);
  }
  return d;
}

/** Các đàn quanh camera của một lớp: { x, z, loai, chieu, doi (u, dọc bề ngang màn), ro, con: [[ngang, dọc, pha]] }. */
export function danXa(lop, f, cx, cz, time, tam = 14) {
  const ra = [];
  const xa = tam / f + O_DAN / 2;
  for (let i = Math.floor((cx - xa) / O_DAN); i <= (cx + xa) / O_DAN; i++) {
    for (let j = Math.floor((cz - xa) / O_DAN); j <= (cz + xa) / O_DAN; j++) {
      const d = danCua(`${lop}:${i}:${j}`);
      const t = (d.pha + (time * d.toc) / O_DAN) % 1;
      const [sx, sz] = [(i + d.x) * O_DAN, (j + d.z) * O_DAN];
      ra.push({
        x: sx + (1 - f) * (cx - sx), z: sz + (1 - f) * (cz - sz), loai: d.loai, chieu: d.chieu,
        doi: (t - 0.5) * O_DAN * 0.7, ro: Math.min(1, t * 6, (1 - t) * 6), con: d.con,
      });
    }
  }
  return ra;
}

export function createSights({ makeCanvas, findImage, bake, calm }) {
  const baked = new Map();
  let bakedAngle = null;

  function wreck(s, profile, proj) {
    const entry = findImage(['L2:wreck'], { id: s.id, types: ['sprite'] });
    if (entry && bake) {
      const k = (PX_U / entry.pxPerU) * fitScale(entry.base, s);
      const canvas = bake(entry.img, profile, k, 1);
      return { canvas, ox: canvas.width / 2, oy: canvas.height - entry.anchorUp * k, w: canvas.width, h: canvas.height };
    }
    const poly = footprint({ shape: 'box', x: 0, z: 0, w: s.w, d: s.d, rotDeg: s.rotDeg });
    return bakeVariant({ wreck: true, poly, thick: THICK }, profile, 1, makeCanvas, proj);
  }

  // Bóng chỉ sáng hơn nền một chút, nhòe, không viền, để không ai tưởng là con thật: hình của loài đó, chưa có hình thì một thân dài uốn lượn.
  function silhouette(s, profile) {
    const entry = findImage([s.contentId], { types: ['sprite'] });
    const w = s.w * PX_U;
    const h = entry ? (w * entry.img.height) / entry.img.width : w * 0.45;
    const blur = Math.max(profile.Blur ?? 0, 5);
    const pad = blur * 2 + 4;
    const canvas = makeCanvas(Math.ceil(w + pad * 2), Math.ceil(h + pad * 2));
    const g = canvas.getContext('2d');
    const color = layerColor(MAU.silhouette, profile);
    g.filter = `blur(${blur}px)`;
    g.fillStyle = color;
    if (entry) {
      g.drawImage(entry.img, pad, pad, w, h);
      g.filter = 'none';
      g.globalCompositeOperation = 'source-atop'; // còn hằn vân của con vật, để không lẫn với giao diện
      g.globalAlpha = 0.85;
      g.fillRect(0, 0, canvas.width, canvas.height);
    } else {
      // Đầu to, thân thuôn uốn lượn: nhìn ra con vật, không lẫn với mũi tên giao diện.
      for (let i = 0; i <= 40; i++) {
        const u = i / 40;
        const r = h * (0.24 * (1 - u) + 0.02);
        g.beginPath();
        g.arc(pad + h * 0.26 + u * (w - h * 0.3), pad + h * (0.5 + 0.24 * Math.sin(u * 5.5)), r, 0, Math.PI * 2);
        g.fill();
      }
    }
    return { canvas, ox: canvas.width / 2, oy: canvas.height / 2, w: canvas.width, h: canvas.height };
  }

  const timeOf = (time) => (calm() ? 0 : time);

  return {
    // Bóng đàn bơi ngang, chỉ sáng hơn nền một chút như bóng Driftlife của mốc nhìn. Gần con thật thì tắt dần.
    dan(g, cam, lop, profile, time, W, H, that = []) {
      const k = cam.scale();
      const u = 108 * k;
      const giua = cam.toWorld(W / 2, H / 2);
      for (const d of danXa(lop, profile.Parallax ?? 1, giua.x, giua.z, timeOf(time))) {
        const p = cam.toScreen(d.x, d.z, lop === 'L3' ? -3 : -1.5);
        const x0 = p.x + d.doi * d.chieu * u;
        if (x0 < -3 * u || x0 > W + 3 * u || p.y < -2 * u || p.y > H + 2 * u) continue;
        const w = lop === 'L3' ? 0.45 : 0.6;
        const key = `dan|${lop}|${d.loai}|${Boolean(findImage([d.loai], { types: ['sprite'] }))}`;
        let b = baked.get(key);
        if (!b) baked.set(key, b = silhouette({ contentId: d.loai, w }, { ...profile, ...SANG_DAN[lop] }));
        g.globalAlpha = d.ro * roBong(cam.toWorld(x0, p.y), that);
        if (g.globalAlpha <= 0.01) { g.globalAlpha = 1; continue; }
        for (let i = 0; i < d.con.length; i++) {
          const con = d.con[i];
          // Không save() cho từng con: mỗi lần để lại một bản trạng thái chờ dọn, tích lại hàng trăm MB (GD-129).
          const cx = x0 + con[0] * u, cy = p.y + (con[1] + Math.sin(timeOf(time) * 1.6 + con[2] * 6.3) * 0.07) * u;
          if (d.chieu <= 0) { g.drawImage(b.canvas, cx - b.ox * k, cy - b.oy * k, b.w * k, b.h * k); continue; }
          g.translate(cx, cy);
          g.scale(-1, 1); // hình gốc quay sang trái
          g.drawImage(b.canvas, -b.ox * k, -b.oy * k, b.w * k, b.h * k);
          g.scale(-1, 1);
          g.translate(-cx, -cy);
        }
        g.globalAlpha = 1;
      }
    },
    // that: Driftlife thật đang có. Bóng tắt dần khi ở gần con thật hơn 8 u, dưới 6 u thì mất hẳn.
    draw(g, cam, sights, profile, time, screenW, screenH, that = []) {
      const proj = cam.proj();
      const angle = `${proj.ca}|${proj.sb}`;
      if (bakedAngle !== angle) { baked.clear(); bakedAngle = angle; }
      const k = cam.scale();
      for (const s of sights) {
        const [x, z] = sightAt(s, profile.Parallax, cam.x, cam.z, timeOf(time));
        const p = cam.toScreen(x, z, s.h);
        if (p.x < -400 * k || p.y < -400 * k || p.x > screenW + 400 * k || p.y > screenH + 400 * k) continue;
        const key = s.kind === 'Silhouette' ? `${s.contentId}|${s.w}|${Boolean(findImage([s.contentId], { types: ['sprite'] }))}` : `${s.id}|${Boolean(findImage(['L2:wreck'], { id: s.id, types: ['sprite'] }))}`;
        let b = baked.get(key);
        if (!b) baked.set(key, b = s.kind === 'Silhouette' ? silhouette(s, profile) : wreck(s, profile, proj));
        if (s.kind === 'Silhouette') g.globalAlpha = roBong(cam.toWorld(p.x, p.y), that);
        g.drawImage(b.canvas, p.x - b.ox * k, p.y - b.oy * k, b.w * k, b.h * k);
        g.globalAlpha = 1;
      }
    },
    // Đèn hỏng trên xác trôi: hai nhịp gần nhau rồi tắt. Vẽ sau lớp phủ đêm. Giảm chuyển động thì sáng đều.
    lamps(g, cam, sights, profile, time) {
      const t = time % 2.4;
      if (!calm() && !giamNhapNhay() && !(t < 0.5 || (t > 0.7 && t < 1.1))) return;
      for (const s of sights) {
        if (s.kind !== 'LitWreck') continue;
        const [x, z] = sightAt(s, profile.Parallax, cam.x, cam.z);
        glow(g, cam, x, z, 1.1, MAU.wreckLamp, s.h + THICK);
        ring(g, cam, x, z, 0.13, { fill: MAU.wreckLamp, h: s.h + THICK });
      }
    },
  };
}
