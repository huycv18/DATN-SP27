// Vận tốc tiến về đích với gia tốc cố định. Trả cả vận tốc trung bình của bước
// để quãng đi đúng công thức, kể cả bước vừa dừng hoặc vừa đạt tốc độ tối đa.
export function approach(v, target, rate, dt) {
  const dx = target.x - v.x;
  const dz = target.z - v.z;
  const len = Math.hypot(dx, dz);
  if (len < 1e-12) return { end: { ...target }, avg: { ...target } };
  const reach = len / rate;
  if (reach <= dt) {
    const a = reach / dt;
    return {
      end: { ...target },
      avg: {
        x: ((v.x + target.x) / 2) * a + target.x * (1 - a),
        z: ((v.z + target.z) / 2) * a + target.z * (1 - a),
      },
    };
  }
  const k = (rate * dt) / len;
  const end = { x: v.x + dx * k, z: v.z + dz * k };
  return { end, avg: { x: (v.x + end.x) / 2, z: (v.z + end.z) / 2 } };
}

// Bay theo phím, có gia tốc đảo chiều chỉ trong lúc thành phần theo phím còn âm.
export function steer(v, input, p, dt) {
  const len = Math.hypot(input.x, input.z);
  if (len < 1e-6) return approach(v, { x: 0, z: 0 }, p.decel, dt);
  const scale = Math.min(1, len) / len;
  const target = { x: input.x * scale * p.maxSpeed, z: input.z * scale * p.maxSpeed };
  const ux = input.x / len;
  const uz = input.z / len;
  const along = v.x * ux + v.z * uz;
  if (along >= -1e-9) return approach(v, target, p.accel, dt);
  const fast = approach(v, target, p.accel * p.reverseMul, dt);
  const alongEnd = fast.end.x * ux + fast.end.z * uz;
  if (alongEnd <= 0) return fast;
  const frac = -along / (alongEnd - along);
  const a = approach(v, target, p.accel * p.reverseMul, dt * frac);
  const b = approach(a.end, target, p.accel, dt * (1 - frac));
  return {
    end: b.end,
    avg: { x: a.avg.x * frac + b.avg.x * (1 - frac), z: a.avg.z * frac + b.avg.z * (1 - frac) },
  };
}

export function clampLength(v, max) {
  const len = Math.hypot(v.x, v.z);
  if (len <= max) return { x: v.x, z: v.z };
  return { x: (v.x / len) * max, z: (v.z / len) * max };
}
