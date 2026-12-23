// Vẽ hazard theo ctx.hazards: báo trước, đang đánh, mũi tên H01. Chỉ đọc.
import { MAU } from './mau.mjs';
import { flat, ring } from './khoi.mjs';

// Chỉ đọc type, không đọc id: mã chunk G-H01, G-H02 cũng chứa chữ H01, H02.
export function hazardKind(h) {
  const text = String(h.type ?? h.profileId ?? '');
  if (/H01|Debris/i.test(text)) return 'H01';
  if (/H02|Cable/i.test(text)) return 'H02';
  if (/H03|Vent/i.test(text)) return 'H03';
  return 'H01';
}

// Vị trí H01 sau t giây, tính cả việc hết đường thì hiện lại ở Start.
export function debrisAhead(h, t) {
  const speed = Math.hypot(h.vx ?? 0, h.vz ?? 0);
  if (h.startX === undefined || h.endX === undefined || !speed) return [h.x + (h.vx ?? 0) * t, h.z + (h.vz ?? 0) * t];
  const dx = h.endX - h.startX;
  const dz = h.endZ - h.startZ;
  const len = Math.hypot(dx, dz);
  if (!len) return [h.x, h.z];
  const done = ((h.x - h.startX) * dx + (h.z - h.startZ) * dz) / len;
  const s = (((done + speed * t) % len) + len) % len;
  return [h.startX + (dx / len) * s, h.startZ + (dz / len) * s];
}

export function stripPoly(h, width) {
  const dx = h.endX - h.startX;
  const dz = h.endZ - h.startZ;
  const len = Math.hypot(dx, dz) || 1;
  const nx = (-dz / len) * (width / 2);
  const nz = (dx / len) * (width / 2);
  return [
    [h.startX - nx, h.startZ - nz], [h.endX - nx, h.endZ - nz],
    [h.endX + nx, h.endZ + nz], [h.startX + nx, h.startZ + nz],
  ];
}

const flicker = (time, rate) => Math.floor(time * rate) % 2 === 0;

// Phần nằm trên sàn, vẽ trước mọi vật đứng.
export function drawHazardFloor(g, cam, h, time, calm = false) {
  const kind = hazardKind(h);
  if (kind === 'H02') {
    const poly = stripPoly(h, h.width ?? 0.5);
    if (h.phase === 'active') {
      flat(g, cam, poly, MAU.H02, '#FFFFFF', 3);
    } else if (h.phase === 'warning') {
      flat(g, cam, poly, calm || flicker(time, 12) ? 'rgba(255,230,90,0.45)' : 'rgba(255,230,90,0.15)', MAU.H02, 2);
      for (let i = 0; i < 6; i++) {
        const t = ((i * 0.618 + (calm ? 0 : Math.floor(time * 10)) * 0.37) % 1);
        const p = cam.toScreen(h.startX + (h.endX - h.startX) * t, h.startZ + (h.endZ - h.startZ) * t, 0.2 + (i % 3) * 0.15);
        g.fillStyle = '#FFFFFF';
        g.fillRect(p.x - 3, p.y - 3, 6, 6);
      }
    } else {
      flat(g, cam, poly, 'rgba(255,230,90,0.10)', 'rgba(255,230,90,0.55)', 1.5);
    }
  } else if (kind === 'H03') {
    const poly = stripPoly(h, h.width ?? 3);
    const fill = h.phase === 'active' ? 'rgba(60,150,180,0.5)' : 'rgba(60,150,180,0.10)';
    flat(g, cam, poly, fill, 'rgba(60,150,180,0.9)', h.phase === 'idle' ? 1.5 : 3);
    const dx = h.endX - h.startX;
    const dz = h.endZ - h.startZ;
    const len = Math.hypot(dx, dz) || 1;
    const ux = dx / len;
    const uz = dz / len;
    if (h.phase === 'active') {
      // Mũi nhọn chạy theo hướng đẩy.
      for (let s = (time * 6) % 2; s < len; s += 2) {
        const at = (back, side) => cam.toScreen(h.startX + ux * (s - back) - uz * side, h.startZ + uz * (s - back) + ux * side);
        const a = at(0.6, 0.8);
        const b = at(0, 0);
        const c = at(0.6, -0.8);
        g.strokeStyle = 'rgba(220,245,255,0.8)';
        g.lineWidth = 3;
        g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.lineTo(c.x, c.y); g.stroke();
      }
    } else if (h.phase === 'warning') {
      for (let i = 0; i < 5; i++) {
        const s = ((time * 1.5 + i * 0.2) % 1) * 3;
        ring(g, cam, h.startX + ux * s, h.startZ + uz * s, 0.25 + s * 0.15, { fill: 'rgba(235,245,255,0.45)', h: 0.3 });
      }
    }
  } else {
    // Vệt bụi: đường H01 sẽ đi trong 1,5 giây tới.
    const lead = h.telegraph ?? 1.5;
    for (let t = lead; t > 0; t -= 0.25) {
      // Đang nghỉ thì mảnh chưa có vận tốc: chỉ hiện vệt ở đầu đường khi báo trước.
      if (h.phase === 'idle') break;
      const [x, z] = debrisAhead(h, t);
      ring(g, cam, x, z, (h.radius ?? 1) * (0.75 - t * 0.3), { fill: `rgba(255,140,40,${(0.32 - t * 0.14).toFixed(2)})` });
    }
  }
}

// Viền vẽ đè sau L0 để hazard luôn đọc được.
export function drawHazardOutline(g, cam, h) {
  const kind = hazardKind(h);
  if (kind === 'H01') {
    if (h.phase === 'active') ring(g, cam, h.x, h.z, h.radius ?? 1, { stroke: MAU.H01, width: 2 });
  } else if (h.phase !== 'idle') flat(g, cam, stripPoly(h, h.width ?? (kind === 'H02' ? 0.5 : 3)), null, MAU[kind], 2);
}

// Mũi tên ở mép màn trước khi H01 vào khung 1 giây. Camera bám người nên trên màn, mảnh đi với
// vận tốc của nó trừ vận tốc người (vel). Trả chỗ đặt { x, y, a } hoặc null.
export function arrowSpot(cam, h, screenW, screenH, lead = 1, vel = { x: 0, z: 0 }) {
  // Mảnh chưa trôi (đang nghỉ) thì chưa có gì để báo.
  if (hazardKind(h) !== 'H01' || !(h.vx || h.vz)) return null;
  const r = (h.radius ?? 1) * 108 * cam.scale();
  const inside = (p) => p.x > -r && p.x < screenW + r && p.y > -r && p.y < screenH + r;
  if (inside(cam.toScreen(h.x, h.z))) return null;
  let soon = null;
  for (let t = 0.1; t <= lead + 1e-9 && !soon; t += 0.1) {
    const [x, z] = debrisAhead(h, t);
    const p = cam.toScreen(x - vel.x * t, z - vel.z * t);
    if (inside(p)) soon = p;
  }
  if (!soon) return null;
  // Đặt ở chỗ mảnh sắp lọt vào màn, chỉ theo chiều nó đi trên màn.
  const now = cam.toScreen(h.x, h.z);
  const next = cam.toScreen(h.x + h.vx - vel.x, h.z + h.vz - vel.z);
  return {
    x: Math.max(48, Math.min(screenW - 48, soon.x)),
    y: Math.max(48, Math.min(screenH - 48, soon.y)),
    a: Math.atan2(next.y - now.y, next.x - now.x),
  };
}

function paintArrow(g, { x, y, a }) {
  g.save();
  g.translate(x, y);
  g.rotate(a);
  g.beginPath();
  g.moveTo(34, 0); g.lineTo(-18, 24); g.lineTo(-8, 0); g.lineTo(-18, -24);
  g.closePath();
  g.fillStyle = MAU.H01;
  g.strokeStyle = MAU.ink;
  g.lineWidth = 3;
  g.fill();
  g.stroke();
  g.restore();
}

export function drawEdgeArrow(g, cam, h, screenW, screenH, lead = 1, vel) {
  const spot = arrowSpot(cam, h, screenW, screenH, lead, vel);
  if (spot) paintArrow(g, spot);
  return !!spot;
}

// Giữ mũi tên không nhấp nháy khi tốc độ đổi đột ngột (Dash): vận tốc người được làm mượt, và mũi tên
// đã hiện thì còn lại một nhịp ngắn. Người đứng yên thì kết quả y như không làm mượt.
const SMOOTH = 0.2;
const HOLD = 0.25;
export function createArrows() {
  let vel = null;
  const held = new Map();
  return {
    draw(g, cam, hazards, player, screenW, screenH, lead, dt) {
      const target = { x: player?.vx ?? 0, z: player?.vz ?? 0 };
      const k = vel ? 1 - Math.exp(-dt / SMOOTH) : 1;
      vel = { x: (vel?.x ?? 0) + (target.x - (vel?.x ?? 0)) * k, z: (vel?.z ?? 0) + (target.z - (vel?.z ?? 0)) * k };
      const moving = Math.hypot(vel.x, vel.z) > 0.05;
      const shown = [];
      for (const h of hazards) {
        let spot = arrowSpot(cam, h, screenW, screenH, lead, vel);
        if (spot) held.set(h.id, { spot, left: HOLD });
        else if (held.has(h.id)) {
          const old = held.get(h.id);
          old.left -= dt;
          const p = cam.toScreen(h.x, h.z);
          const onScreen = p.x > 0 && p.x < screenW && p.y > 0 && p.y < screenH;
          if (moving && old.left > 0 && !onScreen && (h.vx || h.vz)) spot = old.spot;
          else held.delete(h.id);
        }
        if (spot) { paintArrow(g, spot); shown.push(h.id); }
      }
      return shown;
    },
  };
}
