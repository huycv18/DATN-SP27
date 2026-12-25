// Vẽ chế độ Chơi: Driftlife, Scrapmaw, vùng báo đòn, tia Tether và vòng bắt, đồ rơi, độ bền node.
// Chỉ đọc ctx. Màu và cỡ ở file này là PROPOSED, chỉ để nhìn ra loài và trạng thái trên khối.
import { MAU, hexToRgb, shade } from './mau.mjs';
import { MAU_CANVAS, phongCanvas } from '../ui/mau.mjs';
import { path, screenPoly, cylinder, prism, ring } from './khoi.mjs';
import { footprint } from './hinh.mjs';
import { glow } from './dem.mjs';
import { dauDungCu } from './dung-cu.mjs';
import { dinhKhungBat } from './bat.mjs';
import { rayCircle } from '../gear/geometry.mjs';
import { anhVat, maMau } from '../ui/hinh-vat.mjs';

export const SPECIES = {
  'DL-G01': { name: 'Driftmoth', color: '#C9A0F0', height: 0.35 },
  'DL-G02': { name: 'Skitter Ray', color: '#6FC7E8', height: 0.3 },
  'DL-G04': { name: 'Sting Krill', color: '#F08A5A', height: 0.35 },
  'DL-G05': { name: 'Arc Eel', color: '#E65A5A', height: 0.55 },
};
const UNKNOWN = { name: '?', color: '#E65A5A', height: 0.5 };
const BOSS_BODY = { color: '#7A4A8C', height: 1.6 };
const BOSS_ANCHOR = { color: '#B8B8C8', height: 1.2 };
export const FLY = 0.25; // Driftlife trôi lơ lửng trên mặt tầng chơi
const BEAM = '#50DCFF'; // tia Tether giữ cyan, đang tuột thì đứt đoạn

const circle = (x, z, r, n = 32) => Array.from({ length: n }, (_, i) => {
  const a = (i / n) * Math.PI * 2;
  return [x + Math.cos(a) * r, z + Math.sin(a) * r];
});

// Vùng một đòn trên mặt tầng chơi. shape: line (dải rộng 2 radius, dài range), circle, cone.
export function attackPoly(at) {
  const a = ((at.dirDeg ?? 0) * Math.PI) / 180;
  if (at.shape === 'line') {
    const ux = Math.cos(a);
    const uz = Math.sin(a);
    const w = at.radius;
    const ex = at.x + ux * at.range;
    const ez = at.z + uz * at.range;
    return [[at.x - uz * w, at.z + ux * w], [ex - uz * w, ez + ux * w], [ex + uz * w, ez - ux * w], [at.x + uz * w, at.z - ux * w]];
  }
  if (at.shape === 'cone') {
    const half = ((at.coneDeg ?? 90) * Math.PI) / 360;
    const arc = Array.from({ length: 13 }, (_, i) => {
      const b = a - half + (half * 2 * i) / 12;
      return [at.x + Math.cos(b) * at.range, at.z + Math.sin(b) * at.range];
    });
    return [[at.x, at.z], ...arc];
  }
  return circle(at.x, at.z, at.range ?? at.radius);
}

// Mọi đòn đang báo trước hoặc đang đánh, cả đòn phóng điện của lõi phòng Scrapmaw.
export function attacksOf(ctx) {
  const list = (ctx.creatures ?? []).map((c) => c.attack).concat(ctx.boss?.core?.attack ?? null);
  return list.filter((a) => a && a.phase !== 'recover');
}

/** Hình của trụ lõi phòng Scrapmaw: báo phóng thì sáng dồn lên, đang phóng thì bừng sáng, còn lại là hình chờ. */
export const trangLoi = (boss) => ({ telegraph: 'charge', active: 'fire' })[boss?.core?.attack?.phase] ?? null;

// Màu báo đòn (combat-driftlife.md, dòng Báo trước đòn), dùng chung cho thân và vùng: đòn hẹp vàng, đòn vùng và nón tầm trên 3 u đỏ.
export const mauDon = (at) => (at.shape === 'circle' || (at.shape === 'cone' && at.range > 3) ? '#FF3B30' : '#FFB020'); // vật cảnh

// Nền vùng báo: vẽ trước vật đứng. Báo trước thì nhạt, đang gây đòn thì đậm.
export function drawAttackFill(g, cam, attacks, time) {
  for (const at of attacks) {
    const pulse = 0.5 + 0.5 * Math.sin(time * 14);
    path(g, screenPoly(cam, attackPoly(at), 0));
    g.fillStyle = `rgba(${hexToRgb(mauDon(at))}, ${at.phase === 'active' ? 0.6 : (0.18 + 0.14 * pulse).toFixed(3)})`;
    g.fill();
  }
}

// Viền vùng báo: vẽ đè lên cảnh để vật cản không giấu mất. Báo trước nét đứt, đang gây đòn nét liền và dày.
export function drawAttackOutline(g, cam, attacks) {
  for (const at of attacks) {
    path(g, screenPoly(cam, attackPoly(at), 0));
    g.setLineDash(at.phase === 'active' ? [] : [12, 8]);
    g.strokeStyle = mauDon(at);
    g.lineWidth = at.phase === 'active' ? 5 : 3;
    g.stroke();
  }
  g.setLineDash([]);
}

// Vòng phóng của lõi khi nó sẵn sàng: chỗ cần dụ Scrapmaw vào.
export function drawCoreRange(g, cam, boss) {
  if (!boss?.core?.ready) return;
  path(g, screenPoly(cam, circle(boss.core.x, boss.core.z, boss.core.range), 0));
  g.setLineDash([6, 10]);
  g.strokeStyle = 'rgba(232, 163, 61, 0.8)';
  g.lineWidth = 2;
  g.stroke();
  g.setLineDash([]);
}

export const creatureHeight = (c) => (c.part === 'body' ? BOSS_BODY.height : c.part === 'anchor' ? BOSS_ANCHOR.height : (SPECIES[c.speciesId] ?? UNKNOWN).height);

function creatureColor(c) {
  if (c.part === 'body') return BOSS_BODY.color;
  if (c.part === 'anchor') return shade(BOSS_ANCHOR.color, 0.5 + 0.5 * (c.hp / c.maxHp)); // không có thanh HP, mòn thì tối đi
  const color = (SPECIES[c.speciesId] ?? UNKNOWN).color;
  return c.state === 'stasis' ? shade(color, 0.55) : color;
}

// Thân một con. Vật đứng, xếp thứ tự cùng các vật khác.
export function drawCreature(g, cam, c, time) {
  const h = creatureHeight(c);
  const y0 = c.part === 'anchor' ? 0 : FLY;
  cylinder(g, cam, c.x, c.z, c.radius, h, creatureColor(c), { y0, ink: c.attack ? mauDon(c.attack) : MAU.ink, width: c.attack ? 4 : 2 });
  if (c.part !== 'anchor') drawFacing(g, cam, c, y0 + h);
}

// Con vật vẽ bằng ảnh: thêm viền màu đòn lúc ra đòn. Hướng nhìn thấy qua hình lật trái phải.
export function drawCreatureCue(g, cam, c) {
  const y0 = c.part === 'anchor' ? 0 : FLY;
  if (c.attack) ring(g, cam, c.x, c.z, c.radius, { stroke: mauDon(c.attack), width: 4, h: y0 });
}

function drawFacing(g, cam, c, top) {
  const a = (c.faceDeg * Math.PI) / 180;
  const from = cam.toScreen(c.x, c.z, top);
  const to = cam.toScreen(c.x + Math.cos(a) * c.radius * 1.5, c.z + Math.sin(a) * c.radius * 1.5, top);
  g.strokeStyle = MAU.ink;
  g.lineWidth = 3;
  g.beginPath(); g.moveTo(from.x, from.y); g.lineTo(to.x, to.y); g.stroke();
}

function tag(g, text, x, y, color = MAU_CANVAS.chu, size = 15) {
  g.font = phongCanvas(size);
  g.textAlign = 'center';
  g.lineWidth = 4;
  g.strokeStyle = MAU_CANVAS.vienChu;
  g.strokeText(text, x, y);
  g.fillStyle = color;
  g.fillText(text, x, y);
  g.textAlign = 'left';
}

function bar(g, x, y, width, ratio, color) {
  g.fillStyle = MAU.ink;
  g.fillRect(x - width / 2 - 2, y - 2, width + 4, 9);
  g.fillStyle = color;
  g.fillRect(x - width / 2, y, width * Math.max(0, Math.min(1, ratio)), 5);
}

const MARK = { alert: ['!', '#FFE65A'], flee: ['>>', '#A8E8FF'] }; // tê liệt do bat.mjs vẽ

// Tên sinh vật chỉ hiện cho con đang ngắm, con đang bắt, và con đầu tiên của mỗi loài gặp trong chuyến (4 giây).
const TAM_NGAM = 8; // u
const GIAY_GAP = 4;

/** Con gần nhất trên đường ngắm, null khi không ngắm trúng con nào. */
export function conNgam(creatures, pl, input) {
  const [dx, dz] = input?.aimActive ? [input.aimX - pl.x, input.aimZ - pl.z] : [pl.faceX, pl.faceZ];
  const L = Math.hypot(dx, dz);
  let best = null;
  let gan = TAM_NGAM;
  for (const c of L ? creatures : []) {
    const t = rayCircle(pl.x, pl.z, dx / L, dz / L, c.x, c.z, c.hitRadius ?? c.radius);
    if (t !== null && t <= gan) { best = c; gan = t; }
  }
  return best;
}

/** Nhớ loài đã gặp trong chuyến. Trả tập mã các con được hiện tên lúc này. trongMan(c): con đó có trên màn không. */
export function createTenLoai() {
  const gap = new Map(); // loài -> { id, luc }
  return {
    quen: () => gap.clear(),
    cua(creatures, { pl, input, giu, time, trongMan }) {
      const hien = new Set([giu, conNgam(creatures, pl, input)?.id].filter(Boolean));
      for (const c of creatures) if (!gap.has(c.speciesId) && trongMan(c)) gap.set(c.speciesId, { id: c.id, luc: time });
      for (const { id, luc } of gap.values()) if (time - luc < GIAY_GAP && time >= luc) hien.add(id);
      return hien;
    },
  };
}

// Đè lên cảnh: thanh HP (chỉ con đã mất máu, Scrapmaw không có), dấu trạng thái, tên của các con trong tập hienTen.
// giu: id con đang bị Tether giữ. Con có khung bắt hay vòng tê liệt thì tên và máu dời lên trên khung.
export function drawCreatureMarks(g, cam, creatures, giu = null, hienTen = new Set()) {
  for (const c of creatures) {
    if (c.speciesId === 'BS-1') continue;
    const top = cam.toScreen(c.x, c.z, FLY + creatureHeight(c));
    const k = cam.scale();
    const y = c.id === giu || c.state === 'stasis' ? dinhKhungBat(cam, c) - 14 : top.y - (108 * cam.proj().squash * c.radius) * k - 8;
    if (hienTen.has(c.id)) tag(g, (SPECIES[c.speciesId] ?? UNKNOWN).name, top.x, y - 16, '#FFFFFF', 20);
    if (c.hp < c.maxHp) bar(g, top.x, y - 8, 46, c.hp / c.maxHp, '#FF5A5A');
    const mark = MARK[c.state];
    if (mark) tag(g, mark[0], top.x + 34, y, mark[1], 18);
  }
}

// Xích từ neo tới thân Scrapmaw, và gốc neo đã vỡ.
export function drawAnchorChains(g, cam, boss) {
  if (!boss || boss.state === 'dead') return;
  for (const a of boss.anchors) {
    if (a.broken) {
      prism(g, cam, footprint({ shape: 'circle', x: a.x, z: a.z, r: 0.4 }, 8), 0.15, '#55555E');
      continue;
    }
    if (boss.state !== 'idle' && boss.state !== 'p1') continue;
    const from = cam.toScreen(a.x, a.z, 0.9);
    const to = cam.toScreen(boss.x, boss.z, 0.9);
    g.setLineDash([10, 6]);
    for (const [color, width] of [[MAU.ink, 7], ['#B8B8C8', 3]]) {
      g.strokeStyle = color;
      g.lineWidth = width;
      g.beginPath(); g.moveTo(from.x, from.y); g.lineTo(to.x, to.y); g.stroke();
    }
    g.setLineDash([]);
  }
}

// Tia Tether tới con đang giữ. Vòng bắt và chữ do bat.mjs vẽ.
export function drawBeam(g, cam, player, beam, creatures, time) {
  if (!beam || beam.state === 'idle') return;
  const c = creatures.find((o) => o.id === beam.targetId);
  if (!c || !player) return;
  const slip = beam.state === 'slipping';
  const a = dauDungCu(cam, player, 'TOL-601'); // tia bám chỉ có ở Plasma Tether
  const b = cam.toScreen(c.x, c.z, FLY + creatureHeight(c) / 2);
  g.lineCap = 'round';
  g.setLineDash(slip ? [8, 10] : [22, 6]);
  g.lineDashOffset = -time * 90;
  for (const [stroke, width] of [[MAU.ink, 9], [BEAM, 5]]) {
    g.strokeStyle = stroke;
    g.lineWidth = width;
    g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
  }
  g.setLineDash([]);
  g.lineDashOffset = 0;
  g.lineCap = 'butt';
}

export const dropLabel = (drop) => (drop.specimen
  ? `${(SPECIES[drop.specimen.speciesId] ?? UNKNOWN).name}${drop.specimen.live ? '' : ' (chết)'}`
  : `${drop.stack.itemId} x${drop.stack.qty}`);

// Icon của món trên quầng sáng nhỏ. nhip: độ dời của lớp môi trường, quầng sáng đứng yên. Trả false khi chưa có hình.
export function drawIcon(g, cam, ma, x, z, nhip = null, co = 0.62) {
  const img = anhVat(ma);
  if (!img) return false;
  const p = cam.toScreen(x, z, 0.3 + (nhip?.dy ?? 0));
  const s = co * 108 * cam.scale();
  glow(g, cam, x, z, 0.32, '#D8E070', 0.1);
  g.save();
  g.translate(p.x, p.y);
  g.rotate(nhip?.xoay ?? 0);
  g.drawImage(img, -s / 2, -s / 2, s, s);
  g.restore();
  return true;
}

// Đồ rơi: icon của món trôi trên quầng sáng nhỏ. Chưa có icon thì phế liệu là khối vuông, mẫu vật là khối tròn màu loài.
export function drawDrop(g, cam, drop, nhip = null) {
  const ma = drop.specimen ? maMau(drop.specimen.speciesId, drop.specimen.live) : drop.stack.itemId;
  if (drawIcon(g, cam, ma, drop.x, drop.z, nhip)) return;
  if (drop.specimen) {
    const color = (SPECIES[drop.specimen.speciesId] ?? UNKNOWN).color;
    cylinder(g, cam, drop.x, drop.z, 0.22, 0.2, drop.specimen.live ? color : shade(color, 0.5));
  } else {
    prism(g, cam, footprint({ shape: 'box', x: drop.x, z: drop.z, w: 0.4, d: 0.4 }), 0.3, '#D8E070');
  }
}

export function drawDropLabel(g, cam, drop, text = dropLabel(drop)) {
  const p = cam.toScreen(drop.x, drop.z, 0.3);
  tag(g, text, p.x, p.y - 24, '#D8E070', 20);
}

// Độ bền node: chỉ hiện khi đã mẻ hoặc đang khoan. Tia và tia lửa ở dung-cu.mjs.
export function drawNodeWear(g, cam, nodes, height, miningId) {
  for (const n of nodes) {
    if (n.done) continue;
    const mining = n.id === miningId;
    if (n.maxDurability > 0 && (mining || n.durability < n.maxDurability)) {
      const top = cam.toScreen(n.x, n.z, height);
      // Cao hơn mặt trên của khối node, màu cam để không lẫn với khối vàng.
      bar(g, top.x, top.y - 58 * cam.scale() - 6, 54, n.durability / n.maxDurability, '#FF9F43');
    }
  }
}
