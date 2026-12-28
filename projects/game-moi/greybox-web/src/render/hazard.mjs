// Vẽ hazard theo ctx.hazards: báo trước, đang đánh, mũi tên H01. Chỉ đọc.
import { MAU } from './mau.mjs';
import { flat, ring } from './khoi.mjs';
import { createRng, hashSeed } from '../core/rng.mjs';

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
    // Tắt thì chỉ còn hai cọc. Quầng sáng trên sàn rộng đúng bằng vùng trúng, tia điện vẽ ở drawHazardOutline.
    const rong = h.width ?? 0.5;
    if (h.off) flat(g, cam, stripPoly(h, rong + 0.4), 'rgba(8,8,24,0.45)'); // mất điện: vệt tối giữa hai cọc
    else if (h.phase === 'active') for (const phan of [1, 0.6]) flat(g, cam, stripPoly(h, rong * phan), 'rgba(255,230,90,0.22)');
    else if (h.phase === 'warning') flat(g, cam, stripPoly(h, rong), calm || flicker(time, 12) ? 'rgba(255,230,90,0.2)' : 'rgba(255,230,90,0.07)');
  } else if (kind === 'H03') {
    const poly = stripPoly(h, h.width ?? 3);
    const rong = h.width ?? 3;
    // Khí đặc ở giữa, nhạt ra mép và nhạt dần về cuối luồng. Nét mép mảnh giữ cho vùng bị đẩy luôn đọc được.
    const [a0, b0] = [cam.toScreen(h.startX, h.startZ), cam.toScreen(h.endX, h.endZ)];
    const dam = h.phase === 'active' ? 0.2 : 0.05;
    for (const phan of [1, 0.72, 0.42]) {
      const mau = g.createLinearGradient(a0.x, a0.y, b0.x, b0.y);
      mau.addColorStop(0, `rgba(${MAU.gas}, ${dam})`);
      mau.addColorStop(1, `rgba(${MAU.gas}, ${dam * 0.25})`);
      flat(g, cam, stripPoly(h, rong * phan), mau);
    }
    flat(g, cam, poly, null, `rgba(${MAU.gas}, ${h.phase === 'idle' ? 0.22 : 0.45})`, 1.5);
    const dx = h.endX - h.startX;
    const dz = h.endZ - h.startZ;
    const len = Math.hypot(dx, dz) || 1;
    const ux = dx / len;
    const uz = dz / len;
    if (h.phase === 'active') {
      // Vệt khí thuôn chạy theo hướng thổi, đầu vệt rõ, đuôi tan.
      const n = Math.round(len * rong * 0.7);
      const k = 108 * cam.scale();
      g.lineCap = 'round';
      for (let i = 0; i < n; i++) {
        const ben = (((i * 0.618) % 1) - 0.5) * rong * 0.9;
        const s = ((calm ? 0 : time * 7) + i * 1.37 * (len / n) * 3) % len;
        const at = (q) => cam.toScreen(h.startX + ux * q - uz * ben, h.startZ + uz * q + ux * ben, 0.2);
        const ro = Math.min(1, s / 1.5, (len - s) / 2) * (1 - Math.abs(ben) / rong);
        for (const [dai, rongVet, dam2] of [[1.8, 0.05, 0.3], [0.7, 0.075, 0.55]]) {
          const [p, q] = [at(Math.max(0, s - dai)), at(s)];
          g.strokeStyle = `rgba(${MAU.gas}, ${(dam2 * ro).toFixed(2)})`;
          g.lineWidth = Math.max(1.5, rongVet * k);
          g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke();
        }
      }
      g.lineCap = 'butt';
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

/** Đường gấp khúc của tia điện dọc dây, tọa độ [phần đường 0 tới 1, lệch ngang -1 tới 1]. Hai đầu luôn ở cọc. */
export function tiaDien(id, nhip, n) {
  const rng = createRng(hashSeed(nhip, String(id)));
  return Array.from({ length: n + 1 }, (_, i) => [i / n, i === 0 || i === n ? 0 : (rng() * 2 - 1) * (i % 2 ? 1 : 0.55)]);
}

// Tia điện H02: quầng vàng, lõi trắng, vài nhánh cụt. Báo trước thì một sợi mảnh chập chờn.
function veTia(g, cam, h, time, calm) {
  const day = h.phase === 'active';
  if (!day && !calm && !flicker(time, 12)) return;
  const [dx, dz] = [h.endX - h.startX, h.endZ - h.startZ];
  const dai = Math.hypot(dx, dz) || 1;
  const [nx, nz] = [-dz / dai, dx / dai];
  const lech = ((h.width ?? 0.5) / 2) * (day ? 0.95 : 0.5);
  const diem = (t, l, cao = 0.45) => cam.toScreen(h.startX + dx * t + nx * l, h.startZ + dz * t + nz * l, cao);
  const nhip = calm ? 0 : Math.floor(time * 14);
  const k = 108 * cam.scale();
  const net = (duong, rong, mau) => {
    g.strokeStyle = mau;
    g.lineWidth = Math.max(1, rong * k);
    g.beginPath();
    duong.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)));
    g.stroke();
  };
  g.save();
  g.lineJoin = 'miter';
  g.lineCap = 'round';
  for (let soi = 0; soi < (day ? 2 : 1); soi++) {
    const tia = tiaDien(`${h.id}:${soi}`, nhip, Math.max(4, Math.round(dai * 2.2)));
    const duong = tia.map(([t, l]) => diem(t, l * lech));
    if (day) net(duong, 0.17, 'rgba(255,214,60,0.35)');
    net(duong, day ? 0.075 : 0.03, MAU.H02);
    if (day) net(duong, 0.03, '#FFFFFF');
    if (day) for (let i = 1 + soi; i < tia.length - 1; i += 3) {
      const [t, l] = tia[i];
      const phia = Math.sign(l) || 1;
      net([duong[i], diem(t + 0.35 / dai, lech * phia * 1.5, 0.6), diem(t + 0.5 / dai, lech * phia * 2, 0.4)], 0.03, MAU.H02);
    }
  }
  g.restore();
}

// Viền vẽ đè sau L0 để hazard luôn đọc được.
export function drawHazardOutline(g, cam, h, time = 0, calm = false) {
  const kind = hazardKind(h);
  if (kind === 'H02') { if (h.phase !== 'idle') veTia(g, cam, h, time, calm); return; }
  if (kind === 'H01') {
    if (h.phase === 'active') ring(g, cam, h.x, h.z, h.radius ?? 1, { stroke: MAU.H01, width: 2 });
  } else if (h.phase !== 'idle') flat(g, cam, stripPoly(h, h.width ?? 3), null, `rgba(${MAU.gas}, 0.45)`, 2);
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
