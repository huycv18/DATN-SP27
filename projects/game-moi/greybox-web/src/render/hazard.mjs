// Vẽ hazard theo ctx.hazards: báo trước, đang đánh. Mũi tên ở mép màn cho H01 và cho đòn của sinh vật. Chỉ đọc.
import { MAU } from './mau.mjs';
import { flat, ring } from './khoi.mjs';
import { createRng, hashSeed } from '../core/rng.mjs';
import { FLY, creatureHeight, mauDon } from './song.mjs';
import { coDoc, thayTrenMan } from './nhan.mjs';
import { anhVat, maMau } from '../ui/hinh-vat.mjs';
import { PX_U } from '../core/camera.mjs';
import { choLoi, nhipLoi } from './hieu-ung-song.mjs';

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

/** Người bị choáng: ba cung điện ngắn chạy quanh thân (art/C/44-net-nhap, mục 3). */
export function veChoang(g, cam, x, z, r, time, calm) {
  const nhip = calm ? 0 : Math.floor(time * 14);
  const k = 108 * cam.scale();
  g.save();
  g.lineCap = g.lineJoin = 'round';
  for (let s = 0; s < 3; s++) {
    const dau = (s * Math.PI * 2) / 3 + (calm ? 0 : time * 5);
    const duong = tiaDien(`choang:${s}`, nhip, 6).map(([t, l]) => cam.toScreen(x + Math.cos(dau + t * 1.3) * (r + l * 0.14), z + Math.sin(dau + t * 1.3) * (r + l * 0.14), 0.7));
    for (const [rong, mau] of [[0.13, 'rgba(255,214,60,0.35)'], [0.06, MAU.H02], [0.022, '#FFFFFF']]) { // vật cảnh
      g.strokeStyle = mau;
      g.lineWidth = Math.max(1, rong * k);
      g.beginPath();
      duong.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)));
      g.stroke();
    }
  }
  g.restore();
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

// Mũi tên dài 52 px khung. Màn chạm thì không ngắn hơn 28 px thật.
const phongMui = () => coDoc(26) / 26;
const LE_MUI = 48;

/** Con vật đang ra đòn mà tâm thân ở ngoài khung hay bị HUD che thì trả chỗ đặt { x, y, a }: điểm trong khung gần nó nhất,
 * chỉ thẳng vào chỗ nó chiếu trên màn (combat-driftlife.md luật 54). hud: [{ l, t, r, b }] px khung. */
export function attackSpot(cam, c, screenW, screenH, hud = []) {
  if (!['telegraph', 'active'].includes(c.attack?.phase)) return null;
  const p = cam.toScreen(c.x, c.z, FLY + creatureHeight(c) / 2);
  if (thayTrenMan(p, screenW, screenH, hud)) return null;
  const q = epMep(p, screenW, screenH, hud);
  return { ...q, a: Math.atan2(p.y - q.y, p.x - q.x) };
}

// Điểm trong khung gần p nhất, chừa mép và tránh các ô bị che.
function epMep(p, screenW, screenH, o) {
  const le = LE_MUI * phongMui();
  const kep = (v, max) => Math.max(le, Math.min(max - le, v));
  return tranhO({ x: kep(p.x, screenW), y: kep(p.y, screenH) }, o, screenW, screenH);
}

/** Con đang bị ngắm trúng (ctx.gear.dich), đặt ở điểm cần xét: chỗ ngắm trên xúc tu, hoặc điểm chân. */
export function conDich(creatures, dich) {
  const c = dich && creatures.find((v) => v.id === dich.id && v.hp > 0);
  return c ? { ...c, ...dich } : null;
}

/** Con đang bị ngắm trúng mà điểm cần xét ở ngoài khung hay dưới HUD thì trả chỗ đặt dấu { x, y } (combat-driftlife.md 2.10).
 * mui: ô của các mũi tên báo đòn đã đặt, dấu nhường chỗ. canh: chỗ mũi tên của chính con này, dấu đứng cạnh nó. */
export function dauDich(cam, c, screenW, screenH, hud = [], mui = [], canh = null) {
  const p = cam.toScreen(c.x, c.z);
  if (thayTrenMan(p, screenW, screenH, hud)) return null;
  return canh ? tranhO({ x: canh.x, y: canh.y }, [...hud, ...mui], screenW, screenH) : epMep(p, screenW, screenH, [...hud, ...mui]);
}

function dauLoi(cam, boss, rong, cao, hud, mui) {
  const { x, z, h } = choLoi(boss);
  const p = cam.toScreen(x, z, h);
  const cach = Math.min(p.x, rong - p.x, p.y, cao - p.y);
  const che = !thayTrenMan(p, rong, cao, hud.filter((o) => o.trangBi));
  if (!che && cach >= 0.9 * PX_U * cam.scale()) return null;
  const mep = { ...p };
  if (cach === p.x) mep.x = 0;
  else if (cach === rong - p.x) mep.x = rong;
  else mep.y = cach === p.y ? 0 : cao;
  const q = epMep(mep, rong, cao, [...hud, ...mui]);
  return { ...q, a: Math.atan2(p.y - q.y, p.x - q.x) };
}

function veDauLoi(g, { x, y, a }, con, giam) {
  const k = phongMui();
  const dap = giam ? 1 : 0.8 + 0.2 * Math.cos(2 * Math.PI * nhipLoi(con));
  g.save();
  g.translate(x, y);
  g.rotate(a);
  g.scale(k, k);
  g.beginPath();
  g.moveTo(34, 0); g.lineTo(19, 10); g.lineTo(19, -10);
  g.closePath();
  g.fillStyle = '#FFF5A0';
  g.strokeStyle = MAU.ink;
  g.lineWidth = 3;
  g.fill(); g.stroke();
  g.scale(dap, dap);
  g.beginPath();
  g.moveTo(15, 0); g.lineTo(-6, 21); g.lineTo(-27, 0); g.lineTo(-6, -21);
  g.closePath();
  g.shadowColor = '#FFCF55';
  g.shadowBlur = 12 * k;
  g.fill(); g.stroke();
  g.restore();
}

/** Dời mũi tên ra khỏi các ô bị che, tới chỗ trống gần nhất. Đang ở mép màn thì ưu tiên trượt dọc mép. Kín hết thì để nguyên. */
export function tranhO(spot, o, screenW, screenH) {
  const [nua, le] = [36 * phongMui(), LE_MUI * phongMui()];
  const vuong = (x, y) => o.some((v) => x > v.l - nua && x < v.r + nua && y > v.t - nua && y < v.b + nua);
  if (!vuong(spot.x, spot.y)) return spot;
  const xs = [spot.x, ...o.flatMap((v) => [v.l - nua, v.r + nua])].filter((x) => x >= le && x <= screenW - le);
  const ys = [spot.y, ...o.flatMap((v) => [v.t - nua, v.b + nua])].filter((y) => y >= le && y <= screenH - le);
  const [nx, ny] = [spot.x <= le || spot.x >= screenW - le ? 3 : 1, spot.y <= le || spot.y >= screenH - le ? 3 : 1]; // rời mép tính xa gấp ba
  let gan = null;
  for (const x of xs) for (const y of ys) {
    const d = Math.hypot((x - spot.x) * nx, (y - spot.y) * ny);
    if ((!gan || d < gan.d) && !vuong(x, y)) gan = { x, y, d };
  }
  return gan ? { ...spot, x: gan.x, y: gan.y } : spot;
}

function paintArrow(g, { x, y, a }, mau = MAU.H01) {
  const k = phongMui();
  g.save();
  g.translate(x, y);
  g.rotate(a);
  if (k !== 1) g.scale(k, k);
  g.beginPath();
  g.moveTo(34, 0); g.lineTo(-18, 24); g.lineTo(-8, 0); g.lineTo(-18, -24);
  g.closePath();
  g.fillStyle = mau;
  g.strokeStyle = MAU.ink;
  g.lineWidth = 3;
  g.fill();
  g.stroke();
  g.restore();
}

// Dấu đích: hình loài trong vòng ngắm trắng. Con chưa có hình (Scrapmaw) thì chỉ có vòng và chấm giữa.
function paintDich(g, { x, y }, c) {
  const k = phongMui();
  g.save();
  g.translate(x, y);
  g.scale(k, k);
  g.beginPath();
  g.arc(0, 0, 30, 0, Math.PI * 2);
  g.fillStyle = 'rgba(18,18,54,0.8)';
  g.fill();
  const vong = () => {
    g.beginPath();
    g.arc(0, 0, 30, 0, Math.PI * 2);
    for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { g.moveTo(u * 25, v * 25); g.lineTo(u * 36, v * 36); }
    g.stroke();
  };
  g.strokeStyle = MAU.ink; g.lineWidth = 7; vong();
  g.strokeStyle = '#FFFFFF'; g.lineWidth = 3; vong();
  const hinh = anhVat(maMau(c.speciesId, true));
  if (hinh) g.drawImage(hinh, -27, -27, 54, 54);
  else { g.beginPath(); g.arc(0, 0, 6, 0, Math.PI * 2); g.fillStyle = '#FFFFFF'; g.fill(); }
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
const TOI_DA = 3; // mũi tên cho đòn sinh vật, lấy con gần nhất
export function createArrows() {
  let vel = null;
  const held = new Map();
  // con: lý do báo vẫn còn, mới được giữ thêm một nhịp.
  const giu = (id, spot, con, dt) => {
    if (spot) { held.set(id, { spot, left: HOLD }); return spot; }
    const old = held.get(id);
    if (!old) return null;
    old.left -= dt;
    if (con && old.left > 0) return old.spot;
    held.delete(id);
    return null;
  };
  return {
    /** creatures: con đang ra đòn thì có mũi tên. hud(): các ô HUD đang che màn, chỉ gọi khi cần.
     * dich: con đang bị ngắm trúng, khuất thì có dấu. Trả id đã vẽ, dấu là 'dich:' kèm id. */
    draw(g, cam, hazards, player, screenW, screenH, lead, dt, creatures = [], hud = () => [], dich = null, boss = null, giam = false) {
      const target = { x: player?.vx ?? 0, z: player?.vz ?? 0 };
      const k = vel ? 1 - Math.exp(-dt / SMOOTH) : 1;
      vel = { x: (vel?.x ?? 0) + (target.x - (vel?.x ?? 0)) * k, z: (vel?.z ?? 0) + (target.z - (vel?.z ?? 0)) * k };
      const moving = Math.hypot(vel.x, vel.z) > 0.05;
      const shown = [];
      const nua = 26 * phongMui();
      const o = (q) => ({ l: q.x - nua, t: q.y - nua, r: q.x + nua, b: q.y + nua });
      const mui = [];
      let canh = null;
      for (const h of hazards) {
        const p = cam.toScreen(h.x, h.z);
        const onScreen = p.x > 0 && p.x < screenW && p.y > 0 && p.y < screenH;
        const spot = giu(h.id, arrowSpot(cam, h, screenW, screenH, lead, vel), moving && !onScreen && (h.vx || h.vz), dt);
        if (spot) { const q = tranhO(spot, hud(), screenW, screenH); paintArrow(g, q); mui.push(o(q)); shown.push(h.id); }
      }
      const danh = creatures.filter((c) => ['telegraph', 'active'].includes(c.attack?.phase));
      const xa = (c) => Math.hypot(c.x - (player?.x ?? cam.x), c.z - (player?.z ?? cam.z));
      const che = danh.length ? [...hud()] : [];
      for (const id of held.keys()) if (String(id).startsWith('don:') && !danh.some((c) => `don:${c.id}` === id)) held.delete(id); // hết đòn thì tắt ngay
      const can = danh.map((c) => ({ c, spot: giu(`don:${c.id}`, attackSpot(cam, c, screenW, screenH, che), true, dt) }))
        .filter((v) => v.spot).sort((a, b) => xa(a.c) - xa(b.c)).slice(0, TOI_DA);
      for (const { c, spot } of can) {
        const q = tranhO(spot, che, screenW, screenH);
        che.push(o(q)); // mũi sau không chồng mũi trước
        mui.push(o(q));
        if (c.id === dich?.id) canh = q;
        paintArrow(g, q, mauDon(c.attack));
        shown.push(c.id);
      }
      const loi = boss?.exposed && boss.exposedTime > 0 && dauLoi(cam, boss, screenW, screenH, hud(), mui);
      if (loi) {
        veDauLoi(g, loi, boss.exposedTime, giam);
        shown.push('loi');
        mui.push(o(loi));
        if (dich?.speciesId === 'BS-1') return shown;
      }
      const dau = dich && dauDich(cam, dich, screenW, screenH, hud(), mui, canh);
      if (dau) { paintDich(g, dau, dich); shown.push(`dich:${dich.id}`); }
      return shown;
    },
  };
}
