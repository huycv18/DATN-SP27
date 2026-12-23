// Pha và vị trí hazard là hàm thuần của số bước và PhaseOffset. Không ngẫu nhiên.

// Hazard theo nhịp: trong một chu kỳ nghỉ trước, báo trước nằm ở cuối pha nghỉ, rồi hoạt động.
export function timedState({ active, rest, telegraph, offset }, n, dt) {
  const steps = (s) => Math.round(s / dt);
  const restSteps = steps(rest);
  const period = restSteps + steps(active);
  const total = n + steps(offset);
  const u = total % period;
  const phase = u >= restSteps ? 'active' : u >= restSteps - Math.min(restSteps, steps(telegraph)) ? 'warning' : 'idle';
  return { phase, cycle: Math.floor(total / period) };
}

// Mảnh trôi: đi từ Start tới End rồi hiện lại ở Start. rest (Cooldown) bằng 0 thì trôi liên tục.
export function driftState({ length, speed, rest, telegraph, offset }, n, dt) {
  const travel = length / speed;
  const period = travel + rest;
  const t = n * dt + offset;
  const cycle = Math.floor((t + 1e-9) / period);
  const u = Math.max(0, t - cycle * period);
  if (u < rest - 1e-9) return { phase: u >= rest - telegraph ? 'warning' : 'idle', cycle, along: 0, respawnIn: rest - u };
  return { phase: 'active', cycle, along: Math.min(length, (u - rest) * speed), respawnIn: period - u };
}

// Khoảng cách có dấu từ điểm tới dải chữ nhật Start-End rộng width, không bo đầu.
export function stripDistance(h, px, pz) {
  const dx = h.endX - h.startX;
  const dz = h.endZ - h.startZ;
  const length = Math.hypot(dx, dz);
  const ux = dx / length;
  const uz = dz / length;
  const rx = px - (h.startX + h.endX) / 2;
  const rz = pz - (h.startZ + h.endZ) / 2;
  const qx = Math.abs(rx * ux + rz * uz) - length / 2;
  const qz = Math.abs(-rx * uz + rz * ux) - h.width / 2;
  return Math.hypot(Math.max(qx, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qz), 0);
}
