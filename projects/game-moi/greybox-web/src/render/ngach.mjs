// Ngách của map có hình dáng (map.md 2.14): đèn báo hai bên miệng ngách đang mở, nóc Bụng Tàu mờ đi khi người ở trong.
import { glow } from './dem.mjs';
import { ring } from './khoi.mjs';
import { MAU } from './mau.mjs';
import { trongVien, ganVien } from '../map/vien.mjs';

// Màu đèn nói trước trong ngách có gì (map.md 2.14 ý 14). Bụng Tàu là đường tắt.
const mauDen = (p) => (p.id === 'NG-4' ? MAU.pocketPass : /Oxygen Cache/.test(p.reward) ? MAU.cache : /Arc Eel/.test(p.reward) ? MAU.pocketLife : MAU.pocketLoot);
const TAT = 0.25; // giây để nóc hiện hay mờ hết

/** Đèn ở hai mép miệng, đẩy ra ngoài nửa u để không nằm giữa lối. */
export const denNgach = (map) => (map?.pockets ?? []).filter((p) => p.open).flatMap((p) => p.mouths.flatMap((m) => [-1, 1].map((k) => ({
  x: m.x - m.dir[1] * k * (m.width / 2 - 0.6), z: m.z + m.dir[0] * k * (m.width / 2 - 0.6), color: mauDen(p),
}))));

export function createNgach({ calm }) {
  let nho = null; // { map, den }
  let mo = 1; // độ đặc của nóc

  const trongKhung = (cam, x, z, W, H) => { const s = cam.toScreen(x, z, 0); return s.x > -200 && s.y > -200 && s.x < W + 200 && s.y < H + 200; };

  return {
    den(g, cam, map, time, W, H) {
      if (!map?.pockets) return;
      if (nho?.map !== map) nho = { map, den: denNgach(map) };
      // Chớp chậm: sáng 1,2 giây, tối 0,6 giây. Giảm chuyển động thì sáng đều.
      if (!calm() && time % 1.8 > 1.2) return;
      for (const d of nho.den) {
        if (!trongKhung(cam, d.x, d.z, W, H)) continue;
        glow(g, cam, d.x, d.z, 1, d.color, 0.2);
        ring(g, cam, d.x, d.z, 0.09, { fill: d.color, h: 0.2 });
      }
    },
    // Sàn lòng tàu, nằm dưới mọi vật.
    san(cam, map, painter, entry, W, H) {
      const b = map?.belly;
      if (!b || !entry || Math.hypot(cam.x - b.hull.x, cam.z - b.hull.z) > b.hull.w) return;
      b.noc ??= catThan(b);
      toSan(painter, cam, entry, b, 0);
    },
    noc(g, cam, map, pl, dt, W, H, painter, entry) {
      const b = map?.belly;
      if (!b) return;
      const vao = pl && (trongVien(b.interior, pl.x, pl.z) || ganVien(b.interior, pl.x, pl.z).d < 1.5);
      mo = Math.max(0, Math.min(1, mo + (vao ? -dt : dt) / TAT));
      if (mo <= 0 || Math.hypot(cam.x - b.hull.x, cam.z - b.hull.z) > b.hull.w) return;
      b.noc ??= catThan(b);
      if (b.noc.length < 3) return;
      const day = b.noc.map(([x, z]) => cam.toScreen(x, z, b.hull.h));
      if (Math.max(...day.map((p) => p.x)) < 0 || Math.min(...day.map((p) => p.x)) > W || Math.max(...day.map((p) => p.y)) < 0 || Math.min(...day.map((p) => p.y)) > H) return;
      g.save();
      g.globalAlpha = mo;
      if (entry) { toSan(painter, cam, entry, b, b.hull.h); g.restore(); return; }
      g.beginPath();
      day.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)));
      g.closePath();
      g.fillStyle = MAU.bellyRoof;
      g.fill();
      g.strokeStyle = MAU.ink;
      g.lineWidth = 2;
      g.stroke();
      g.restore();
    },
  };
}

// Tô lòng tàu bằng texture sàn, vân chạy theo trục thân.
function toSan(painter, cam, entry, b, h) {
  const a = (b.hull.rotDeg * Math.PI) / 180;
  painter.floor(cam, entry.img, entry.pxPerU, b.noc, h, [b.hull.x, b.hull.z], [Math.cos(a), Math.sin(a)]);
}

// Phần lòng nằm trong thân tàu: cắt đa giác lòng theo bốn cạnh thân (thân là hình lồi).
function catThan({ interior, hull }) {
  const a = (hull.rotDeg * Math.PI) / 180;
  const [c, s] = [Math.cos(a), Math.sin(a)];
  let poly = interior;
  for (const [nx, nz, reach] of [[c, s, hull.w / 2], [-c, -s, hull.w / 2], [-s, c, hull.d / 2], [s, -c, hull.d / 2]]) {
    const xa = ([x, z]) => (x - hull.x) * nx + (z - hull.z) * nz - reach;
    poly = poly.flatMap((p, i) => {
      const q = poly[(i + 1) % poly.length];
      const [dp, dq] = [xa(p), xa(q)];
      const cat = dp * dq < 0 ? [[p[0] + ((q[0] - p[0]) * dp) / (dp - dq), p[1] + ((q[1] - p[1]) * dp) / (dp - dq)]] : [];
      return dp <= 0 ? [p, ...cat] : cat;
    });
  }
  return poly;
}
