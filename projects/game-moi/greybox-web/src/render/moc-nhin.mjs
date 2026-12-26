// Mốc nhìn (map.md 2.11): xác trôi có đèn và bóng Driftlife ở lớp L2, cho chỗ trống khu Gần và Giữa.
// Chỉ để ngắm: không va chạm, không vào bản đồ, không có tên. Đọc map.sights.
import { footprint } from './hinh.mjs';
import { ring } from './khoi.mjs';
import { bakeVariant } from './lop.mjs';
import { glow } from './dem.mjs';
import { layerColor, MAU } from './mau.mjs';
import { PX_U } from '../core/camera.mjs';
import { fitScale } from './anh.mjs';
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
    // net, mau, phu: đàn bơi lớp sâu (GD-132) tự chọn độ nhòe, màu và độ phủ màu.
    const blur = profile.net ?? Math.max(profile.Blur ?? 0, 5);
    const pad = blur * 2 + 4;
    const canvas = makeCanvas(Math.ceil(w + pad * 2), Math.ceil(h + pad * 2));
    const g = canvas.getContext('2d');
    const color = profile.mau ?? layerColor(MAU.silhouette, profile);
    g.filter = `blur(${blur}px)`;
    g.fillStyle = color;
    if (entry) {
      g.drawImage(entry.img, pad, pad, w, h);
      g.filter = 'none';
      g.globalCompositeOperation = 'source-atop'; // còn hằn vân của con vật, để không lẫn với giao diện
      g.globalAlpha = profile.phu ?? 0.85;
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
    bong: silhouette, // song-sau.mjs tô đàn bơi lớp sâu bằng hàm này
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
