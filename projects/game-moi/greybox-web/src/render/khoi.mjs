// Vẽ khối lên canvas. view = { camera }, mọi điểm đi qua camera.toScreen.
import { MAU, shade } from './mau.mjs';
import { footprint } from './hinh.mjs';

export function path(g, pts) {
  g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.closePath();
}

export const screenPoly = (cam, poly, h = 0) => poly.map(([x, z]) => {
  const p = cam.toScreen(x, z, h);
  return [p.x, p.y];
});

export function flat(g, cam, poly, fill, stroke, width = 2) {
  path(g, screenPoly(cam, poly));
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = width; g.stroke(); }
}

// Độ sáng mặt bên tính theo hướng nhìn thấy trên màn (đèn đi theo camera). Ở góc 45 ra đúng số cũ.
export function faceShade(proj, nx, nz) {
  const len = Math.hypot(nx, nz);
  const s = proj.side(nx, nz) / len;
  const d = proj.depth(nx, nz) / len;
  return 0.72 + 0.18 * -((s + d) * Math.SQRT1_2) - 0.1 * -((d - s) * Math.SQRT1_2);
}

// Lăng trụ đứng từ y0 lên y0 + h trên đa giác đáy ngược chiều kim đồng hồ.
export function prism(g, cam, poly, h, color, { y0 = 0, ink = MAU.ink, width = 2 } = {}) {
  const low = screenPoly(cam, poly, y0);
  const top = screenPoly(cam, poly, y0 + h);
  g.lineWidth = width;
  g.strokeStyle = ink;
  g.lineJoin = 'round';
  const proj = cam.proj();
  for (let i = 0; i < poly.length; i++) {
    const j = (i + 1) % poly.length;
    const nx = poly[j][1] - poly[i][1];
    const nz = -(poly[j][0] - poly[i][0]);
    if (!proj.facing(nx, nz)) continue; // mặt quay đi
    path(g, [low[i], low[j], top[j], top[i]]);
    g.fillStyle = shade(color, faceShade(proj, nx, nz));
    g.fill();
    if (poly.length <= 6) g.stroke();
  }
  path(g, top);
  g.fillStyle = shade(color, 1.1);
  g.fill();
  g.stroke();
}

// Trụ tròn: trên màn là ellipse ngang 108 r, dọc 108 r nhân sin góc nghiêng.
export function cylinder(g, cam, x, z, r, h, color, { y0 = 0, ink = MAU.ink, width = 2 } = {}) {
  const k = cam.scale();
  const rx = 108 * r * k;
  const ry = 108 * cam.proj().squash * r * k;
  const a = cam.toScreen(x, z, y0);
  const b = cam.toScreen(x, z, y0 + h);
  g.lineWidth = width;
  g.strokeStyle = ink;
  g.beginPath();
  g.ellipse(a.x, a.y, rx, ry, 0, 0, Math.PI);
  g.lineTo(b.x - rx, b.y);
  g.ellipse(b.x, b.y, rx, ry, 0, Math.PI, 0, true);
  g.closePath();
  g.fillStyle = shade(color, 0.75);
  g.fill();
  g.stroke();
  g.beginPath();
  g.ellipse(b.x, b.y, rx, ry, 0, 0, Math.PI * 2);
  g.fillStyle = color;
  g.fill();
  g.stroke();
}

export function solid(g, cam, o, color, h) {
  if (o.shape === 'circle') cylinder(g, cam, o.x, o.z, o.r, h, color);
  else prism(g, cam, footprint(o), h, color);
}

// Ellipse phẳng trên mặt XZ, bán kính r u.
export function ring(g, cam, x, z, r, { fill, stroke, width = 2, h = 0, dash } = {}) {
  const k = cam.scale();
  const p = cam.toScreen(x, z, h);
  g.beginPath();
  g.ellipse(p.x, p.y, 108 * r * k, 108 * cam.proj().squash * r * k, 0, 0, Math.PI * 2);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) {
    g.strokeStyle = stroke;
    g.lineWidth = width;
    g.setLineDash(dash ?? []);
    g.stroke();
    g.setLineDash([]);
  }
}
