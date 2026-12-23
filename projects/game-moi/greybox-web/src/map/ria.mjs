// Rìa map mở (GD-095, KIEN-TRUC.md "Rìa map mở"): ngoài vùng gốc có dải bay tự do, tới viền cuốn thì bị cuốn vào.
// Chỉ file này biết tên trường MapBounds.OpenRim.
// map.rim = { mode: 'open' | 'wall', bounds, base, edge, calm, push, ramp, target, release, decel, sideRatio, deadZone, maxSpeed, decor }
//   bounds: khung map (như biên của rìa cũ). base: vùng gốc. edge: viền cuốn = base nới calm ở tây, nam, bắc.
//   calm: số trong dữ liệu. Số đang dùng là ctx.params['OpenRim.CalmWidth'], edge theo số đó.
//   inputFactor: hệ số phím bay lúc đang bị cuốn, module bay áp.
// ctx.rimFlow = { active, x, z, speed }: trạng thái cuốn, người khác chỉ đọc.

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const inside = (a, p) => p.x >= a.minX && p.x <= a.maxX && p.z >= a.minZ && p.z <= a.maxZ;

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

/** Xóa trạng thái cuốn và chỗ vừa bước ra: về trạm, dịch chuyển, đổi cảnh, chuyến mới, về rìa cũ. */
export function xoaRia(ctx) {
  states.delete(ctx);
  ctx.rimFlow = { active: false, x: 0, z: 0, speed: 0 };
}

// Hướng cuốn: về chỗ b vừa bước ra (đẩy sâu thêm target), kéo ngang về đúng khe đó.
function aim(rim, b, p) {
  const { edge, target } = rim;
  const to = { x: clamp(b.x, edge.minX + target, edge.maxX), z: clamp(b.z, edge.minZ + target, edge.maxZ - target) };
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
  if (!s) states.set(ctx, s = { b: null, t: 0, v0: 0, active: false, x: 0, z: 0, speed: 0 });
  const { edge } = rim;
  const into = (a) => ({ x: clamp(a.x, edge.minX, edge.maxX), z: clamp(a.z, edge.minZ, edge.maxZ) });
  if (inside(edge, p)) s.b = { x: p.x, z: p.z };
  else {
    if (s.b) s.b = into(s.b); // viền vừa thu lại thì chỗ vừa ra lui theo
    if (!s.active) {
      Object.assign(s, { active: true, t: 0, v0: s.speed });
      s.b ??= into(p);
    }
  }
  // Độ sâu tính từ ba viền mở. Phía đông là Rạn vụn.
  if (s.active && Math.min(p.x - edge.minX, p.z - edge.minZ, edge.maxZ - p.z) >= rim.release) s.active = false;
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
