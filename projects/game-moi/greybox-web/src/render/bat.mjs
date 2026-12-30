// HUD-20: phản hồi lúc đang bắt Driftlife, bám theo con vật (ux-ui.md 2.6 và 2.14, GIAO-DIEN.md).
// Mỗi trạng thái khác nhau cả hình và chữ. Vòng chỉ dùng trắng và amber. Chỉ đọc ctx.
import { DT } from '../core/loop.mjs';
import { SCREEN_W, SCREEN_H } from '../core/camera.mjs';
import { MAU as UI, MAU_HUD as H, phongHud } from '../ui/mau.mjs';
import { SPECIES, FLY, creatureHeight } from './song.mjs';
import { coDoc, mepTren } from './nhan.mjs';

// Mã màu chỉ viết ở src/ui/mau.mjs. Xuất lại cho các phần vẽ khác bám theo vật trong cảnh.
export const WHITE = UI.chu;
export const AMBER = UI.amber;
export const MUTED = UI.chuPhu;
export const GOOD = UI.dat;
export const BAD = UI.nguy ?? UI.thieu;
const PANEL = UI.panel;
const EDGE = UI.vien;
const BACK = UI.nenHud;
const INK = UI.nen;
const SAFE = { x: 96, y: 54 }; // lề an toàn 5%

export const LEAVING_AT = 0.4; // phần Grace còn lại thì báo "Sắp thoát" (số tạm)
const SHOW = { escaped: 1, captured: 2, dead: 1, immune: 1 }; // giây
const PULL = 0.35; // giây con vật bị hút về nòng (tether_caught, vfx.mjs) trước khi hiện thẻ
const RING_PAD = 32;
const RING_MIN = 96;
const RING_MAX = 220; // đường kính vòng, px
const nameOf = (speciesId) => SPECIES[speciesId]?.name ?? 'Driftlife';
const LABEL = { escaped: () => 'Thoát', dead: (name) => `Mẫu chết: ${name}`, immune: (name, by) => (by === 'stasis' ? 'Không tê liệt được' : 'Chỉ gây sát thương'), captured: (name) => name };

// Màn này có gì: danh sách phản hồi đang hiện. memory nhớ thời gian tê liệt dài nhất đã thấy của mỗi con.
export function moHinhBat(ctx, memory = new Map()) {
  const gear = ctx.gear;
  const creatures = ctx.creatures ?? [];
  const out = [];
  const beam = gear?.beam;
  const held = beam && beam.state !== 'idle' ? creatures.find((c) => c.id === beam.targetId) : null;
  if (held) {
    const share = beam.graceMax > 0 ? beam.grace / beam.graceMax : 1;
    const kind = beam.state !== 'slipping' ? 'holding' : share < LEAVING_AT ? 'leaving' : 'slipping';
    out.push({
      kind, id: held.id, x: held.x, z: held.z, at: held, progress: beam.progress,
      label: { holding: 'Đang bắt', slipping: 'Giữ lại!', leaving: 'Sắp thoát' }[kind],
    });
  }
  for (const f of gear?.feedback ?? []) {
    const age = (gear.tick - f.tick) * DT;
    if (!(age < SHOW[f.kind])) continue;
    if (f.kind === 'immune' && f.by !== 'stasis' && held?.id === f.id) continue;
    const at = creatures.find((c) => c.id === f.id) ?? null;
    const follow = f.kind === 'immune' && at; // còn lại đứng yên chỗ con vật lúc kết thúc
    out.push({
      kind: f.kind, by: f.by, id: f.id, speciesId: f.speciesId, age, at,
      x: follow ? at.x : f.x, z: follow ? at.z : f.z, star: f.star, kg: f.kg,
      label: LABEL[f.kind](nameOf(f.speciesId), f.by),
    });
  }
  for (const c of creatures) {
    if (c.state !== 'stasis' || !(c.stasisTime > 0)) { memory.delete(c.id); continue; }
    const full = Math.max(memory.get(c.id) ?? 0, c.stasisTime);
    memory.set(c.id, full);
    if (held?.id !== c.id) out.push({ kind: 'stasis', id: c.id, x: c.x, z: c.z, at: c, left: c.stasisTime / full, label: 'Tê liệt' });
  }
  return out;
}

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const widthOf = (g, text, size) => g.measureText?.(text)?.width ?? text.length * size * 0.55;

// Chữ đứng thẳng, viền tối để đọc được trên mọi nền, kẹp trong lề an toàn.
export function words(g, text, x, y, color = H.chu, size = 22) {
  size = coDoc(size);
  g.font = phongHud(size);
  g.textAlign = 'center';
  const half = widthOf(g, text, size) / 2;
  const px = clamp(x, SAFE.x + half, SCREEN_W - SAFE.x - half);
  const py = clamp(y, SAFE.y + size, SCREEN_H - SAFE.y);
  g.lineWidth = 6;
  g.lineJoin = 'round';
  g.strokeStyle = H.lot;
  g.strokeText(text, px, py);
  g.fillStyle = color;
  g.fillText(text, px, py);
  g.textAlign = 'left';
}

// Tấm khí cụ: nền đặc, vát góc trên phải, gờ dày bên trái nếu có.
export function tam(g, left, top, w, h, { fill = H.tam, vien = H.net, ray = null, vat = 16 } = {}) {
  g.beginPath();
  g.moveTo(left, top);
  g.lineTo(left + w - vat, top);
  g.lineTo(left + w, top + vat);
  g.lineTo(left + w, top + h);
  g.lineTo(left, top + h);
  g.closePath();
  g.fillStyle = fill;
  g.fill();
  g.strokeStyle = vien;
  g.lineWidth = 2;
  g.stroke();
  if (ray) { g.fillStyle = ray; g.fillRect(left, top, 8, h); }
}

function tamGiac(g, cx, cy, s, mau, dau) {
  g.fillStyle = mau;
  g.beginPath();
  g.moveTo(cx, cy - s);
  g.lineTo(cx + s * 1.1, cy + s * 0.8);
  g.lineTo(cx - s * 1.1, cy + s * 0.8);
  g.closePath();
  g.fill();
  g.fillStyle = dau;
  g.fillRect(cx - 2, cy - s * 0.35, 4, s * 0.65);
  g.fillRect(cx - 2, cy + s * 0.45, 4, 4);
}

// Thẻ tên trạng thái: ngay trên vòng, sát mép trên thì xuống dưới. Sắp thoát thì đảo màu.
// duoi: dây Tether đi ngang chỗ đặt thẻ thì thẻ cũng xuống dưới.
function stateLabel(g, text, x, y, r, kind, duoi = false) {
  const size = coDoc(kind === 'leaving' ? 36 : 32);
  g.font = phongHud(size, 'rat');
  const warn = kind === 'leaving' || kind === 'slipping';
  const icon = warn ? 40 : 0;
  const width = widthOf(g, text, size) + icon + 36;
  const height = size + 22;
  const above = y - r - 24 - height;
  const ben = duoi && y + r + 24 + height > SCREEN_H - SAFE.y; // dưới hết chỗ thì đặt cạnh vòng
  const top = clamp(ben ? y - height / 2 : duoi || above < mepTren(SAFE.y) ? y + r + 24 : above, mepTren(SAFE.y), SCREEN_H - SAFE.y - height);
  const left = clamp(ben ? x + r + 56 : x - width / 2, SAFE.x, SCREEN_W - SAFE.x - width);
  const fill = kind === 'leaving' ? H.mat : H.tam;
  const ink = kind === 'leaving' ? H.lot : kind === 'slipping' || kind === 'immune' ? H.chuY : H.chu;
  tam(g, left, top, width, height, { fill, vien: kind === 'leaving' ? H.lot : ink === H.chuY ? H.chuY : H.net });
  if (warn) tamGiac(g, left + 34, top + height / 2 + 1, 15, ink, fill);
  g.textAlign = 'left';
  g.fillStyle = ink;
  g.fillText(text, left + 18 + icon, top + size + 8);
}

// Bốn ngàm kẹp quanh con vật.
export function ngam(g, x, y, r, mau, dai = 34) {
  for (const [c, w] of [[H.lot, 15], [mau, 8]]) {
    g.strokeStyle = c;
    g.lineWidth = w;
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const px = x + a * r, py = y + b * r;
      g.beginPath();
      g.moveTo(px - a * dai, py);
      g.lineTo(px, py);
      g.lineTo(px, py - b * dai);
      g.stroke();
    }
  }
}

function arc(g, x, y, r, from, to, color, width, dash = [], lot = H.lot) {
  g.setLineDash(dash);
  for (const [c, w] of [[lot, width + 7], [color, width]]) {
    g.strokeStyle = c;
    g.lineWidth = w;
    g.beginPath();
    g.arc(x, y, r, from, to);
    g.stroke();
  }
  g.setLineDash([]);
}

function track(g, x, y, r) {
  arc(g, x, y, r, 0, TURN, H.net, 4);
}

const TOP = -Math.PI / 2;
const TURN = Math.PI * 2;
const DASH = [14, 10];

// Vòng giữ thao tác (HUD-14): đầy dần theo progress.
// Mặc định giữ màu giao diện tạm (cảng). HUD lúc bay truyền mau của HUD.
export function holdRing(g, x, y, r, progress, mau = { nen: EDGE, day: AMBER, lot: INK }) {
  arc(g, x, y, r, 0, TURN, mau.nen, 6, [], mau.lot);
  arc(g, x, y, r, TOP, TOP + TURN * clamp(progress, 0, 1), mau.day, mau.rong ?? 8, [], mau.lot);
}

// Thanh ngang, x là giữa.
export function meter(g, x, y, width, ratio, color) {
  g.fillStyle = INK;
  g.fillRect(x - width / 2 - 2, y - 2, width + 4, 12);
  g.fillStyle = color;
  g.fillRect(x - width / 2, y, width * clamp(ratio, 0, 1), 8);
}

// calm: người chơi bật giảm chuyển động, bỏ rung và nháy.
const RING = {
  // Đang giữ: nét liền dày, ngàm vuông khít.
  holding(g, x, y, r, item) {
    track(g, x, y, r);
    arc(g, x, y, r, TOP, TOP + TURN * item.progress, H.chu, 14);
    ngam(g, x, y, r + 24, H.chu);
  },
  // Lệch: nét đứt, ngàm nới, rung ngang 6 px, đứng yên ở tiến độ đang có.
  slipping(g, x, y, r, item, time, calm) {
    const cx = x + (calm ? 0 : Math.sin(time * 42) * 6);
    track(g, cx, y, r);
    arc(g, cx, y, r, TOP, TOP + TURN * item.progress, H.chuY, 14, [22, 14]);
    ngam(g, cx, y, r + 40, H.chuY);
  },
  // Sắp thoát: co còn 80%, nét chấm, ngàm thành mũi tên chéo, nháy 2,5 lần mỗi giây.
  leaving(g, x, y, r, item, time, calm) {
    const rr = r * 0.8;
    track(g, x, y, rr);
    g.globalAlpha = calm || (time * 2.5) % 1 < 0.6 ? 1 : 0.35;
    arc(g, x, y, rr, TOP, TOP + TURN * item.progress, H.mat, 14, [8, 10]);
    for (let i = 0; i < 4; i++) {
      const a = (i * TURN) / 4 + TURN / 8, c = Math.cos(a), s = Math.sin(a);
      const px = x + c * (rr + 26), py = y + s * (rr + 26);
      for (const [mau, w] of [[H.lot, 15], [H.mat, 8]]) {
        g.strokeStyle = mau;
        g.lineWidth = w;
        g.beginPath();
        g.moveTo(px + 18 * (c + s), py + 18 * (s - c));
        g.lineTo(px, py);
        g.lineTo(px + 18 * (c - s), py + 18 * (s + c));
        g.stroke();
      }
    }
    g.globalAlpha = 1;
  },
  // Thoát: vòng vỡ thành tám mảnh văng ra.
  escaped(g, x, y, r, item) {
    const out = item.age * 45;
    g.globalAlpha = 1 - item.age / SHOW.escaped;
    for (let i = 0; i < 8; i++) {
      const a = (i * TURN) / 8 + 0.2;
      arc(g, x + Math.cos(a) * out, y + Math.sin(a) * out, r + (i % 2) * 14, a, a + 0.3, H.phu, 10);
    }
    g.globalAlpha = 1;
  },
  // Tether không bắt được: vòng nét mảnh có gạch chéo. Miễn tê liệt: vòng chia khúc như Tê liệt, gạch chữ X.
  immune(g, x, y, r, item) {
    const stasis = item.by === 'stasis';
    if (stasis) for (let i = 0; i < 6; i++) arc(g, x, y, r, (i * TURN) / 6 + 0.12, ((i + 1) * TURN) / 6 - 0.12, H.chuY, 6);
    else arc(g, x, y, r, 0, TURN, H.chuY, 6);
    const d = r * Math.SQRT1_2;
    for (const side of stasis ? [1, -1] : [1]) {
      for (const [c, w] of [[H.lot, 12], [H.chuY, 6]]) {
        g.strokeStyle = c;
        g.lineWidth = w;
        g.beginPath(); g.moveTo(x - d, y - d * side); g.lineTo(x + d, y + d * side); g.stroke();
      }
    }
  },
  stasis() {}, // vòng cạn dần là lục giác của stasis_hex (vfx.mjs), ở đây chỉ còn thẻ chữ
};

const THE = { w: 280, h: 112, lift: 64 };
const stars = (n) => '★'.repeat(clamp(n, 0, 3)) + '☆'.repeat(3 - clamp(n, 0, 3));
// Làm tròn 2 số như thanh Cargo của HUD, để thẻ và thanh cùng một số.
const kgText = (kg) => `+${String(Math.round(kg * 100) / 100).replace('.', ',')} kg`;

// Thẻ kết quả: đáy thẻ cách tâm con vật 64 px phía trên. taken giữ các thẻ đã đặt để không đè nhau.
function card(g, x, y, item, taken) {
  const e = coDoc(30) / 30; // màn chạm chữ to lên thì thẻ to theo
  const CARD = { w: THE.w * e, h: THE.h * e, lift: THE.lift };
  const left = clamp(x - CARD.w / 2, SAFE.x, SCREEN_W - SAFE.x - CARD.w);
  let top = clamp(y - CARD.lift - CARD.h, mepTren(SAFE.y), SCREEN_H - SAFE.y - CARD.h);
  const hits = () => taken.find((t) => left < t.left + CARD.w && t.left < left + CARD.w && top < t.top + CARD.h && t.top < top + CARD.h);
  for (let other = hits(); other; other = hits()) {
    const up = other.top - CARD.h - 8;
    if (up < mepTren(SAFE.y)) break;
    top = up;
  }
  taken.push({ left, top });
  tam(g, left, top, CARD.w, CARD.h, { vien: H.net, ray: H.chu, vat: 22 });
  const mid = left + CARD.w / 2;
  words(g, item.label, mid, top + 34 * e, H.chu, 30);
  words(g, stars(item.star), mid, top + 70 * e, H.chu, 30);
  words(g, kgText(item.kg), mid, top + 101 * e, H.chu, 24);
}

// Vòng quanh con vật: tâm và bán kính, px màn.
function vongQuanh(cam, x, z, at) {
  const p = cam.toScreen(x, z, FLY + (at ? creatureHeight(at) : 0.4) / 2);
  return { p, r: clamp(2 * 108 * (at?.radius ?? 0.35) * cam.scale() + RING_PAD, RING_MIN, RING_MAX) / 2 };
}

/** Người ở phía trên con vật thì dây Tether đi qua chỗ đặt thẻ. */
function dayQuaThe(cam, p, r, pl) {
  const n = pl && cam.toScreen(pl.x, pl.z, 0.7);
  const cao = r + 24 + 29; // tâm thẻ, px trên tâm con vật
  return !!n && p.y - n.y > cao && Math.abs(((n.x - p.x) * cao) / (p.y - n.y)) < 150;
}

/** Mép trên của thẻ trạng thái nằm trên vòng, tên và máu đặt trên đó. Thẻ không nằm trên thì lấy mép vòng. pl: người đang giữ dây. */
export function dinhKhungBat(cam, c, pl = null) {
  const { p, r } = vongQuanh(cam, c.x, c.z, c);
  const the = p.y - r - 24 - 26 - coDoc(32);
  return the < mepTren(SAFE.y) || dayQuaThe(cam, p, r, pl) ? p.y - r - 8 : the;
}

const HAU = { holding: 'thuong', slipping: 'lech', leaving: 'thoat' };

// Vòng khi bắt bằng hình của Art (art/C/44-net-nhap, mục 7). r: bán kính vòng đang dùng.
function veAnh(g, hinh, x, y, r, item, time, calm) {
  const { kind } = item;
  const hau = HAU[kind] ?? 'thuong';
  const vong = hinh('bat-vong-' + hau), nen = hinh('bat-vong-nen'), goc = hinh('bat-ngam-' + hau);
  if (!vong || !nen || !goc || !(HAU[kind] || kind === 'escaped')) return false;
  if (kind === 'escaped') { // tám mảnh cắt từ vòng đầy, văng ra
    const out = item.age * 45, w = r * 2.6;
    g.globalAlpha = 1 - item.age / SHOW.escaped;
    for (let i = 0; i < 8; i++) {
      const a = (i * TURN) / 8 + 0.2;
      g.save();
      g.translate(x + Math.cos(a + 0.2) * out, y + Math.sin(a + 0.2) * out);
      g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, w, a, a + 0.45); g.closePath(); g.clip();
      g.drawImage(vong, -w / 2, -w / 2, w, w);
      g.restore();
    }
    g.globalAlpha = 1;
    return true;
  }
  const cx = x + (kind === 'slipping' && !calm ? Math.sin(time * 42) * 6 : 0);
  const rr = kind === 'leaving' ? r * 0.8 : r;
  const w = rr * 2.6;
  if (kind === 'leaving') g.globalAlpha = calm || (time * 2.5) % 1 < 0.6 ? 1 : 0.35;
  g.drawImage(nen, cx - w / 2, y - w / 2, w, w);
  g.save();
  g.beginPath(); g.moveTo(cx, y); g.arc(cx, y, w, TOP, TOP + TURN * clamp(item.progress, 0, 1)); g.closePath(); g.clip();
  g.drawImage(vong, cx - w / 2, y - w / 2, w, w);
  g.restore();
  const R = rr + (kind === 'holding' ? 20 + 14 * (1 - clamp(item.progress, 0, 1)) : kind === 'slipping' ? 40 : 26);
  for (let q = 0; q < 4; q++) {
    g.save();
    g.translate(cx, y);
    g.rotate((q * Math.PI) / 2);
    g.translate(-R, -R);
    if (kind === 'leaving') g.rotate(Math.PI);
    g.drawImage(goc, -30, -30, 72, 72);
    g.restore();
  }
  g.globalAlpha = 1;
  return true;
}

export function createCaptureHud({ calm = () => globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false } = {}) {
  const memory = new Map();
  return (g, cam, ctx, player, time) => {
    const still = calm();
    const cards = [];
    for (const item of moHinhBat(ctx, memory)) {
      const { p, r } = vongQuanh(cam, item.x, item.z, item.at);
      if (item.kind === 'captured') {
        if (item.age < PULL) continue;
        card(g, p.x, p.y, item, cards);
        continue;
      }
      if (item.kind === 'dead') { // dòng nhỏ cạnh mẫu rơi, mờ dần ở phần ba cuối (GDM 2026-12-24)
        g.globalAlpha = Math.min(1, (SHOW.dead - item.age) * 3);
        words(g, item.label, p.x, p.y - 30, H.phu, 20);
        g.globalAlpha = 1;
        continue;
      }
      const hinh = (ten) => ctx.render?.tim?.([ten])?.img;
      if (!veAnh(g, hinh, p.x, p.y, r, item, time, still)) RING[item.kind](g, p.x, p.y, r, item, time, still);
      stateLabel(g, item.label, p.x, p.y, r, item.kind, ['holding', 'slipping', 'leaving'].includes(item.kind) && dayQuaThe(cam, p, r, player));
    }
  };
}
