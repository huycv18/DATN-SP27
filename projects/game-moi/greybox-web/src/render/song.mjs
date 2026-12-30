// Vẽ chế độ Chơi: Driftlife, Scrapmaw, vùng báo đòn, vòng bắt, đồ rơi, độ bền node.
// Chỉ đọc ctx. Màu và cỡ ở file này là PROPOSED, chỉ để nhìn ra loài và trạng thái trên khối.
import { MAU, hexToRgb, shade } from './mau.mjs';
import { SCREEN_W } from '../core/camera.mjs';
import { MAU_CANVAS, phongCanvas } from '../ui/mau.mjs';
import { path, screenPoly, cylinder, prism, ring } from './khoi.mjs';
import { footprint } from './hinh.mjs';
import { glow } from './dem.mjs';
import { dinhKhungBat } from './bat.mjs';
import { chamThan } from '../gear/geometry.mjs';
import { anhVat, maMau } from '../ui/hinh-vat.mjs';
import { coDoc, neHud } from './nhan.mjs';

export const SPECIES = {
  'DL-G01': { name: 'Driftmoth', color: '#C9A0F0', height: 0.35 },
  'DL-G02': { name: 'Skitter Ray', color: '#6FC7E8', height: 0.3 },
  'DL-G04': { name: 'Sting Krill', color: '#F08A5A', height: 0.35 },
  'DL-G05': { name: 'Arc Eel', color: '#6FA8FF', height: 0.55 },
};
const UNKNOWN = { name: '?', color: '#8C9AB8', height: 0.5 };
const BOSS_BODY = { color: '#7A4A8C', height: 1.6 };
const BOSS_ANCHOR = { color: '#B8B8C8', height: 1.2 };
export const FLY = 0.25; // Driftlife trôi lơ lửng trên mặt tầng chơi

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

// Đòn đỏ đậm hơn bản Art 1,8 lần: để nguyên thì mờ hơn bản cũ trên sàn tối Cinder ở 750x260 (GD-210, chờ Art Lead).
const dam = (at) => (mauDon(at) === '#FF3B30' ? 1.8 : 1);
// Nền vùng báo: vẽ trước vật đứng. Báo trước thì nhạt, đang gây đòn thì đậm.
export function drawAttackFill(g, cam, attacks, time) {
  for (const at of attacks) {
    const pulse = 0.5 + 0.5 * Math.sin(time * 14);
    path(g, screenPoly(cam, attackPoly(at), 0));
    g.fillStyle = `rgba(${hexToRgb(mauDon(at))}, ${dam(at) * (at.phase === 'active' ? 0.2 : 0.08 + 0.05 * pulse)})`;
    g.fill();
  }
}

// Viền vùng báo (art/C/44-net-nhap, mục 2): quầng mép trong, sọc chéo trôi, nét cọ từng cạnh. Mọi thứ trong đa giác.
export function drawAttackOutline(g, cam, attacks, time = 0) {
  for (const at of attacks) {
    const mau = mauDon(at), on = at.phase === 'active';
    const P = screenPoly(cam, attackPoly(at), 0);
    g.save();
    g.lineJoin = 'round';
    path(g, P);
    g.save();
    g.clip();
    g.strokeStyle = mau;
    for (const [w, al] of [[70, 0.05], [40, 0.08], [18, 0.17]]) { g.globalAlpha = al * dam(at) * (on ? 1.7 : 1); g.lineWidth = w; g.stroke(); }
    g.globalAlpha = dam(at) * (on ? 0.2 : 0.1);
    g.lineWidth = 8;
    g.beginPath();
    for (let u = -1200 + ((time * 25) % 40); u < 3200; u += 40) { g.moveTo(u, 0); g.lineTo(u - 540, 1080); }
    g.stroke();
    g.restore();
    P.forEach(([ax, ay], i) => {
      const [bx, by] = P[(i + 1) % P.length], L = Math.hypot(bx - ax, by - ay);
      if (L < 4) return;
      const nx = -(by - ay) / L, ny = (bx - ax) / L;
      for (const [c, w] of [['rgba(11,13,34,.7)', on ? 6.5 : 5], [mau, on ? 4.2 : 3], ['#FFF3D6', 0.9]]) { // vật cảnh
        g.fillStyle = c;
        g.beginPath();
        // Dày ở giữa, mảnh ở hai đầu, mép hơi gợn như nét cọ.
        for (const phia of [1, -1]) for (let j = 0; j <= 16; j++) {
          const t = (phia > 0 ? j : 16 - j) / 16;
          const h = phia * w * (0.35 + 0.65 * Math.sin(Math.PI * t)) * (0.82 + 0.3 * Math.sin(i * (phia > 0 ? 7 : 5) + (t * 16) * (phia > 0 ? 2.3 : 1.9)));
          g.lineTo(ax + (bx - ax) * t + nx * h, ay + (by - ay) * t + ny * h);
        }
        g.fill();
      }
    });
    g.restore();
  }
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
    const t = chamThan(c, pl.x, pl.z, dx / L, dz / L);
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
// giu: id con đang bị Tether giữ, pl: người giữ. Con có khung bắt hay vòng tê liệt thì tên và máu dời lên trên khung.
export function drawCreatureMarks(g, cam, creatures, giu = null, hienTen = new Set(), pl = null) {
  for (const c of creatures) {
    if (c.speciesId === 'BS-1') continue;
    const top = cam.toScreen(c.x, c.z, FLY + creatureHeight(c));
    const k = cam.scale();
    const y = c.id === giu || c.state === 'stasis' ? dinhKhungBat(cam, c, c.id === giu ? pl : null) - 14 : top.y - (108 * cam.proj().squash * c.radius) * k - 8;
    const co = coDoc(20);
    const ten = (SPECIES[c.speciesId] ?? UNKNOWN).name;
    if (hienTen.has(c.id)) tag(g, ten, top.x, neHud(top.x, y - 0.8 * co, ten.length * co * 0.6, co), '#FFFFFF', co);
    if (c.hp < c.maxHp) bar(g, top.x, y - 8, 46, c.hp / c.maxHp, '#FF5A5A');
    const mark = MARK[c.state];
    if (mark) tag(g, mark[0], top.x + 34, y, mark[1], coDoc(18));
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
// than: vẽ thân con chết bằng hình của Art, trả false khi chưa có hình.
export function drawDrop(g, cam, drop, nhip = null, than = null) {
  if (drop.specimen && !drop.specimen.live && than?.()) return;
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
  tag(g, text, p.x, p.y - 24, '#D8E070', coDoc(20));
}

// Khe nứt khi khai thác (art/C/44-net-nhap, mục 5): đổi nấc ở 5%, 40%, 75%, chuyển mềm 0,2 giây, nhịp sáng 0,75 tới 1.
// khung(n): tấm đá đang vẽ { img, x, y, w, h } trên màn, khe nứt cắt trong dáng của nó. Không có hình thì dùng thanh bền cũ.
export function taoKheNut(makeCanvas, hinh, khung) {
  const nho = new WeakMap(); // node -> { nac, cu, luc }
  let to = null;
  return (g, cam, n, height, miningId, time, yen) => {
    if (n.done || !(n.maxDurability > 0)) return;
    const mon = 1 - n.durability / n.maxDurability;
    if (mon <= 0 && n.id !== miningId) return;
    const nac = mon >= 0.75 ? 3 : mon >= 0.4 ? 2 : mon >= 0.05 ? 1 : 0;
    let s = nho.get(n);
    if (!s) nho.set(n, (s = { nac, cu: nac, luc: time }));
    else if (s.nac !== nac) Object.assign(s, { cu: s.nac, nac, luc: time });
    const da = nac ? khung(n) : null;
    const anh = nac && hinh('khai-thac-' + nac);
    if (!da || !anh) {
      if (nac) {
        const top = cam.toScreen(n.x, n.z, height);
        bar(g, top.x, top.y - 58 * cam.scale() - 6, 54, 1 - mon, '#FF9F43'); // vật cảnh
      }
      return;
    }
    const canh = 160 * cam.scale(), sk = g.canvas.width / SCREEN_W, px = Math.ceil(canh * sk);
    if (!to || to.width !== px) to = makeCanvas(px, px);
    const c = to.getContext('2d');
    const k = cam.scale(), goc = cam.toScreen(n.x, n.z, 0);
    const dx = goc.x + da.dx * k, dy = goc.y + da.dy * k; // góc trên tấm đá trên màn
    const x = dx + (da.w * k) / 2 - canh / 2, y = dy + (da.h * k) / 2 - canh / 2;
    const pha = yen ? 1 : Math.min(1, (time - s.luc) / 0.2);
    c.globalCompositeOperation = 'source-over';
    c.clearRect(0, 0, px, px);
    if (pha < 1 && s.cu) { c.globalAlpha = 1 - pha; const truoc = hinh('khai-thac-' + s.cu); if (truoc) c.drawImage(truoc, 0, 0, px, px); }
    c.globalAlpha = pha;
    c.drawImage(anh, 0, 0, px, px);
    c.globalAlpha = 1;
    c.globalCompositeOperation = 'destination-in';
    c.drawImage(da.img, (dx - x) * sk, (dy - y) * sk, da.w * k * sk, da.h * k * sk);
    g.globalAlpha = yen ? 1 : 0.875 + 0.125 * Math.sin(time * 5);
    g.drawImage(to, x, y, px / sk, px / sk);
    g.globalAlpha = 1;
  };
}
