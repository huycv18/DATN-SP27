// Hình học thuần: đáy vật trên XZ, chiếu màn, thứ tự vẽ. Không đụng DOM.
import { DEFAULT_PROJECTION } from '../core/camera.mjs';

const RAD = Math.PI / 180;

// Đa giác đáy (ngược chiều kim đồng hồ trong mặt XZ) của vật tròn hoặc hộp xoay.
export function footprint(o, sides = 12) {
  if (o.shape === 'circle') {
    return Array.from({ length: sides }, (_, i) => {
      const a = (i / sides) * Math.PI * 2;
      return [o.x + Math.cos(a) * o.r, o.z + Math.sin(a) * o.r];
    });
  }
  const c = Math.cos((o.rotDeg ?? 0) * RAD);
  const s = Math.sin((o.rotDeg ?? 0) * RAD);
  return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => {
    const dx = (u * o.w) / 2;
    const dz = (v * o.d) / 2;
    return [o.x + dx * c - dz * s, o.z + dx * s + dz * c];
  });
}

// Khung bao trên màn ở tâm nhìn (0, 0), size 5. Dời theo camera bằng phép trừ.
export function screenBox(poly, h = 0, proj = DEFAULT_PROJECTION) {
  let x0 = Infinity; let y0 = Infinity; let x1 = -Infinity; let y1 = -Infinity;
  for (const [x, z] of poly) {
    const sx = proj.X(x, z);
    x0 = Math.min(x0, sx); x1 = Math.max(x1, sx);
    y0 = Math.min(y0, proj.Y(x, z, h)); y1 = Math.max(y1, proj.Y(x, z, 0));
  }
  return { x0, y0, x1, y1 };
}

const boxesTouch = (a, b) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;

function axesOf(poly, out) {
  for (let i = 0; i < poly.length; i++) {
    const [x1, z1] = poly[i];
    const [x2, z2] = poly[(i + 1) % poly.length];
    const len = Math.hypot(x2 - x1, z2 - z1);
    if (len > 1e-9) out.push([(z2 - z1) / len, -(x2 - x1) / len]);
  }
}

function span(poly, [nx, nz]) {
  let lo = Infinity; let hi = -Infinity;
  for (const [x, z] of poly) {
    const d = x * nx + z * nz;
    lo = Math.min(lo, d); hi = Math.max(hi, d);
  }
  return [lo, hi];
}

// Trả -1 nếu a phải vẽ trước b (a ở xa camera hơn), 1 nếu sau, 0 nếu không phân được.
// Tìm trục tách hai đáy lồi: bên nào xa hơn theo trục đó thì vẽ trước.
export function order(a, b, proj = DEFAULT_PROJECTION) {
  const axes = [[1, 0], [0, 1]];
  axesOf(a.poly, axes);
  axesOf(b.poly, axes);
  let best = 0;
  let strength = 0;
  for (const n of axes) {
    const view = proj.depth(n[0], n[1]); // dương là trục hướng ra xa camera
    if (Math.abs(view) < 1e-6) continue;
    const [a0, a1] = span(a.poly, n);
    const [b0, b1] = span(b.poly, n);
    let side = 0; // +1: b nằm phía dương của a
    if (b0 >= a1 - 0.02) side = 1;
    else if (a0 >= b1 - 0.02) side = -1;
    if (side && Math.abs(view) > strength) {
      strength = Math.abs(view);
      // b phía dương và trục hướng ra xa thì b xa hơn, b vẽ trước, a vẽ sau.
      best = side * Math.sign(view);
    }
  }
  return best;
}

// items: [{ poly, box, key }], key = x + z của tâm. Trả về thứ tự vẽ: xa trước, gần sau.
export function sortScene(items, proj = DEFAULT_PROJECTION) {
  const list = [...items].sort((p, q) => q.key - p.key);
  const n = list.length;
  const after = Array.from({ length: n }, () => []);
  const waiting = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (!boxesTouch(list[i].box, list[j].box)) continue;
      const o = order(list[i], list[j], proj);
      if (o > 0) { after[j].push(i); waiting[i]++; }
      else { after[i].push(j); waiting[j]++; } // không phân được thì giữ thứ tự x + z
    }
  }
  const out = [];
  const done = new Array(n).fill(false);
  while (out.length < n) {
    let pick = -1;
    for (let i = 0; i < n; i++) if (!done[i] && waiting[i] === 0) { pick = i; break; }
    if (pick < 0) for (let i = 0; i < n; i++) if (!done[i]) { pick = i; break; } // vòng lặp: phá ở vật xa nhất
    done[pick] = true;
    out.push(list[pick]);
    for (const j of after[pick]) waiting[j]--;
  }
  return out;
}

// Bóng theo khoảng cách tới mặt nhận (do-sau-thi-giac.md 4.3). d là u theo chiều cao.
// Số lấy từ bảng ShadowVisualProfile (p), không ghi trong code.
export function shadowParams(d, p) {
  if (!p || !(d >= 0) || d > p.MaxReceiverDistance) return null;
  return {
    size: Math.max(p.SizeFloor, 1 - d / p.SizeDistanceDivisor),
    alpha: Math.min(1, Math.max(p.OpacityFloor, p.OpacityBase * (1 - d / p.OpacityDistanceDivisor)) * p.StrengthMultiplier),
    blur: p.BlurBase + p.BlurPerUnit * d,
  };
}

// Khoảng cách dùng để tính cỡ, nét, độ đậm (GD-143). Tàu lớn nhìn xa hơn chỗ bóng rơi, vật dập dềnh cao (u) lên thì bóng co và nhạt.
// Đổi chỗ này không đổi chỗ bóng rơi.
export const lookDistance = (hit, cao, prof) => Math.max(0, Math.min(prof.MaxReceiverDistance, (hit.layer === 'TAU' ? prof.ShipLookDistance : hit.d) + cao * prof.HeightGain));

// Điểm bóng rơi xuống mặt ở sâu d, lệch theo OffsetDirection.
export const shadowPoint = (x, z, d, prof) => ({
  lx: x + prof.OffsetDirection[0] * prof.OffsetPerHeight * d,
  lz: z + prof.OffsetDirection[1] * prof.OffsetPerHeight * d,
});

// Mặt nhận gần nhất dưới điểm (x, z) trong 5 u. receivers: [[lớp, mảnh]], mảnh có piece.h, piece.id, chân đế quanh (x, z).
export function receiverUnder(x, z, receivers, prof) {
  let best = null;
  for (const [layer, list] of receivers) {
    for (const v of list) {
      const d = -v.piece.h;
      if (!shadowParams(d, prof) || (best && d >= best.d)) continue;
      const { lx, lz } = shadowPoint(x, z, d, prof);
      if (pointInPoly(lx - v.x, lz - v.z, v.piece.variant.poly)) best = { d, layer, key: v.piece.id };
    }
  }
  return best;
}

// Ngoài trạm có tranh (GD-133): sàn tranh che thì bóng nằm trên sàn (mảnh dưới sàn không ai thấy), không thì mảnh trôi,
// rồi tàu lớn. Không gì cả là khoảng không. che và tau hỏi theo điểm (x, z) trên mặt phẳng chơi.
export const BONG_SAN = 0.25;
export const BONG_TAU = 2.5; // sâu hơn thì bóng rơi cách người cả phần ba màn, không đọc ra là bóng của mình
export function matNhan(x, z, prof, manh, che, tau) {
  const tai = (d) => { const { lx, lz } = shadowPoint(x, z, d, prof); return [lx, lz]; };
  if (che(...tai(BONG_SAN))) return { d: BONG_SAN, layer: 'SAN', key: 'san' };
  return receiverUnder(x, z, [['L2', manh]], prof) ?? (tau(...tai(BONG_TAU)) ? { d: BONG_TAU, layer: 'TAU', key: 'tau' } : null);
}

// Đổi mặt nhận thì bóng cũ mờ đi, bóng mới rõ dần trong duration giây.
// state là giá trị trả về của lần trước, hit là mặt nhận đang thấy ({ key, ... }) hoặc null.
export function blendReceiver(state, hit, dt, duration) {
  const key = hit?.key ?? null;
  let next;
  if (!state) next = { key, hit, from: null, t: 1 };
  else if (state.key !== key) next = { key, hit, from: state.hit, t: 0 };
  else next = { ...state, hit };
  next.t = duration > 0 ? Math.min(1, next.t + dt / duration) : 1;
  const draws = [];
  if (next.from && next.t < 1) draws.push({ hit: next.from, weight: 1 - next.t });
  if (hit) draws.push({ hit, weight: next.t });
  return { state: next, draws };
}

// Parallax theo chunk: màn = chiếu((P - A) - f * (C - A)). Trả về độ lệch XZ so với tâm nhìn.
export function parallaxOffset(px, pz, ax, az, cx, cz, f) {
  return [px - ax - f * (cx - ax), pz - az - f * (cz - az)];
}

export function pointInPoly(x, y, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i];
    const [xj, yj] = pts[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

// Bao lồi trên màn của một khối lăng trụ: dùng để biết nó có che người không.
export function hull(points) {
  const p = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  if (p.length < 3) return p;
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (list) => {
    const h = [];
    for (const q of list) {
      while (h.length >= 2 && cross(h[h.length - 2], h[h.length - 1], q) <= 0) h.pop();
      h.push(q);
    }
    h.pop();
    return h;
  };
  return [...half(p), ...half([...p].reverse())];
}
