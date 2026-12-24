// Rìa map mở (GD-095, KIEN-TRUC.md "Rìa map mở"): ngoài vùng gốc có dải bay tự do, tới viền cuốn thì bị cuốn vào.
// Chỉ file này biết tên trường MapBounds.OpenRim.
// map.rim = { mode: 'open' | 'wall', bounds, base, edge, calm, push, ramp, target, release, decel, sideRatio, deadZone, maxSpeed, decor }
//   bounds: khung map (như biên của rìa cũ). base: vùng gốc. edge: viền cuốn = base nới calm ở tây, nam, bắc.
//   calm: số trong dữ liệu. Số đang dùng là ctx.params['OpenRim.CalmWidth'], edge theo số đó.
//   inputFactor: hệ số phím bay lúc đang bị cuốn, module bay áp.
// Map có hình dáng thêm rim.vien: đường gấp khúc của vùng gốc. Khi đó base và edge chỉ còn là khung bao, trong ngoài tính theo vien.
// ctx.rimFlow = { active, x, z, speed }: trạng thái cuốn, người khác chỉ đọc.

import { ganVien, trongVien } from './vien.mjs';

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

/** Số của rìa trong dữ liệu, hoặc null khi JSON không có. */
export function rimData(db) {
  const o = db.MapBounds.OpenRim;
  if (!o) return null;
  const area = (a) => ({ minX: a.Min[0], minZ: a.Min[1], maxX: a.Max[0], maxZ: a.Max[1] });
  const s = o.FlowStreak;
  return {
    enabled: o.Enabled, base: area(o.BaseArea), shatterline: area(o.Shatterline), hardLimit: o.HardLimitDistance,
    push: o.PushSpeed, ramp: o.RampTime, target: o.TargetDepth, release: o.ReleaseDepth, decel: o.ReleaseDeceleration,
    calm: o.CalmWidth, sideRatio: o.SideRatio, deadZone: o.SideDeadZone,
    inputFactor: o.InputFactor, // người chơi nhân phím bay với số này khi ctx.rimFlow.active (Dash giữ nguyên)
    decor: {
      margin: o.DecorMargin,
      coverage: (o.DebrisCoverage ?? []).map((r) => ({ from: r.FromDistance, to: r.ToDistance, l2: r.L2CoveragePercent, l3: r.L3CoveragePercent })),
      streak: s ? {
        per100: s.CountPer100SquareU, length: s.Length, width: s.MaxWidth,
        from: s.FromDistance, to: s.ToDistance, flowSpeed: s.Speed,
      } : null,
    },
  };
}

/** Phần của map.rim lấy từ dữ liệu. maxSpeed: tốc độ dòng mạnh nhất, cho phần vẽ và cảnh báo bay nhanh. */
export function rimFields(rim) {
  if (!rim) return {};
  const { enabled, shatterline, ...fields } = rim;
  return { ...fields, eastLimit: shatterline.maxX, edge: edgeOf(rim.base, rim.calm), maxSpeed: rim.push };
}

/** Viền cuốn: vùng gốc nới thêm calm ở tây, nam, bắc. Phía đông là Rạn vụn nên không nới. */
export const edgeOf = (base, calm) => ({ minX: base.minX - calm, maxX: base.maxX, minZ: base.minZ - calm, maxZ: base.maxZ + calm });

/** Biên cứng khi rìa mở: chỉ để chặn lỗi, bay thật không chạm tới. rim là map.rim. */
export const openBounds = (rim) => ({
  minX: rim.edge.minX - rim.hardLimit, maxX: rim.eastLimit,
  minZ: rim.edge.minZ - rim.hardLimit, maxZ: rim.edge.maxZ + rim.hardLimit,
});

export const CALM_KEY = 'OpenRim.CalmWidth';

/** Đặt map.rim.edge và biên cứng theo CalmWidth đang dùng. Đổi giữa chuyến có tác dụng ngay, không dựng lại map. */
export function syncEdge(ctx, map = ctx.map) {
  const rim = map?.rim;
  if (!rim?.base) return;
  const v = ctx.params?.[CALM_KEY];
  const edge = edgeOf(rim.base, Number.isFinite(v) && v >= 0 ? v : rim.calm);
  if (edge.minX === rim.edge.minX) return;
  map.rim = { ...rim, edge };
  if (rim.mode !== 'open') return;
  map.bounds = openBounds(map.rim);
  map.solids = [...map.solids]; // lưới đường đi nhớ theo mảng này, đổi biên thì dựng lại
}

const states = new WeakMap();
const KET = 0.2; // giây

/** Xóa trạng thái cuốn và chỗ vừa bước ra: về trạm, dịch chuyển, đổi cảnh, chuyến mới, về rìa cũ. */
export function xoaRia(ctx) {
  states.delete(ctx);
  ctx.rimFlow = { active: false, x: 0, z: 0, speed: 0 };
}

const calmOf = (rim) => rim.base.minX - (rim.edge ?? rim.base).minX;
const toBox = (a, x, z) => {
  const dx = clamp(x, a.minX, a.maxX) - x;
  const dz = clamp(z, a.minZ, a.maxZ) - z;
  return { dx, dz, d: Math.hypot(dx, dz) };
};

/** Đoạn ngắn nhất từ (x, z) vào vùng gốc: { dx, dz, d }, d = 0 là đang ở trong. */
export function veGoc(rim, x, z) {
  if (!rim.vien) return toBox(rim.base, x, z);
  if (trongVien(rim.vien, x, z)) return { dx: 0, dz: 0, d: 0 };
  const q = ganVien(rim.vien, x, z);
  return { dx: q.x - x, dz: q.z - z, d: q.d };
}

/** Như veGoc nhưng tới viền cuốn, tức vùng gốc nới thêm dải bay tự do. */
export function veVien(rim, x, z) {
  if (!rim.vien) return toBox(rim.edge ?? rim.base, x, z);
  const g = veGoc(rim, x, z);
  const d = g.d - calmOf(rim);
  return d > 0 ? { dx: (g.dx * d) / g.d, dz: (g.dz * d) / g.d, d } : { dx: 0, dz: 0, d: 0 };
}

/** Độ sâu trong vùng gốc, âm khi ở ngoài. */
export function sauTrongGoc(rim, x, z) {
  if (rim.vien) return ganVien(rim.vien, x, z).d * (trongVien(rim.vien, x, z) ? 1 : -1);
  const { base } = rim;
  return Math.min(x - base.minX, base.maxX - x, z - base.minZ, base.maxZ - z);
}

// Độ sâu tính từ viền cuốn. Khung chữ nhật chỉ tính ba phía mở, phía đông là Rạn vụn.
const sauTrongVien = (rim, p) => (rim.vien ? sauTrongGoc(rim, p.x, p.z) + calmOf(rim)
  : Math.min(p.x - rim.edge.minX, p.z - rim.edge.minZ, rim.edge.maxZ - p.z));

// Đích của dòng cuốn: từ b đi sâu thêm target vào trong.
function dichCuon(rim, b) {
  const { edge, target } = rim;
  if (!rim.vien) return { x: clamp(b.x, edge.minX + target, edge.maxX), z: clamp(b.z, edge.minZ + target, edge.maxZ - target) };
  const q = ganVien(rim.vien, b.x, b.z);
  const k = (trongVien(rim.vien, b.x, b.z) ? -target : target) / (q.d || 1);
  return { x: b.x + (q.x - b.x) * k, z: b.z + (q.z - b.z) * k };
}

// Hướng cuốn: về chỗ b vừa bước ra (đẩy sâu thêm target), kéo ngang về đúng khe đó.
function aim(rim, b, p) {
  const to = dichCuon(rim, b);
  let nx = to.x - b.x;
  let nz = to.z - b.z;
  if (Math.hypot(nx, nz) < 1e-9) { nx = to.x - p.x; nz = to.z - p.z; }
  const len = Math.hypot(nx, nz) || 1;
  nx /= len;
  nz /= len;
  const ex = p.x - b.x;
  const ez = p.z - b.z;
  const along = ex * nx + ez * nz;
  const lx = ex - along * nx;
  const lz = ez - along * nz;
  const l = Math.hypot(lx, lz);
  if (l < 1e-9) return { x: nx, z: nz };
  const k = rim.sideRatio * Math.min(1, l / rim.deadZone);
  const f = Math.sqrt(1 - k * k);
  return { x: nx * f - (lx / l) * k, z: nz * f - (lz / l) * k };
}

/** Lực rìa cho bước này, u/s. Gọi đúng một lần mỗi bước, trước khi dời người. */
export function lucRia(ctx, dt) {
  if (ctx?.map) syncEdge(ctx);
  const rim = ctx?.map?.rim;
  const p = ctx?.player;
  if (rim?.mode !== 'open' || !p) {
    if (ctx?.rimFlow) xoaRia(ctx);
    return { x: 0, z: 0 };
  }
  let s = states.get(ctx);
  if (!s) states.set(ctx, s = { b: null, p: null, t: 0, ket: 0, sau: -Infinity, v0: 0, active: false, x: 0, z: 0, speed: 0 });
  const into = (a) => { const v = veVien(rim, a.x, a.z); return { x: a.x + v.dx, z: a.z + v.dz }; };
  if (!veVien(rim, p.x, p.z).d) s.b = { x: p.x, z: p.z };
  else {
    if (s.b) s.b = into(s.b); // viền vừa thu lại thì chỗ vừa ra lui theo
    if (!s.active) {
      Object.assign(s, { active: true, t: 0, ket: 0, sau: -Infinity, v0: s.speed });
      s.b ??= into(p);
    }
  }
  if (s.active) {
    // Đích nằm sau một khối thì bị ép vào khối mãi: đã qua viền cuốn mà gần như không nhích quá KET giây thì cũng nhả.
    const sau = sauTrongVien(rim, p);
    const nhich = s.p ? Math.hypot(p.x - s.p.x, p.z - s.p.z) : Infinity;
    s.ket = sau > 0 && s.t > rim.ramp / 2 && nhich < s.speed * dt * 0.3 ? s.ket + dt : 0;
    // Hẻm hay ngách hẹp: qua đường giữa rồi thì độ sâu giảm lại, dừng ở đó.
    const quaGiua = rim.vien && sau > calmOf(rim) && sau < s.sau - 1e-6;
    s.sau = sau;
    if (sau >= rim.release || s.ket > KET || quaGiua) s.active = false;
  }
  s.p = { x: p.x, z: p.z };
  if (s.active) {
    s.t += dt;
    const dir = aim(rim, s.b, p);
    s.x = dir.x;
    s.z = dir.z;
    s.speed = Math.max(s.v0, rim.push * Math.min(1, s.t / rim.ramp));
  } else {
    s.speed = Math.max(0, s.speed - rim.decel * dt); // giữ hướng cuối
  }
  ctx.rimFlow = { active: s.active, x: s.x, z: s.z, speed: s.speed };
  return { x: s.x * s.speed, z: s.z * s.speed };
}
