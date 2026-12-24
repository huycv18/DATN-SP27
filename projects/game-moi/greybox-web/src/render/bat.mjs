// HUD-20: phản hồi lúc đang bắt Driftlife, bám theo con vật (ux-ui.md 2.6 và 2.14, GIAO-DIEN.md).
// Mỗi trạng thái khác nhau cả hình và chữ. Vòng chỉ dùng trắng và amber. Chỉ đọc ctx.
import { DT } from '../core/loop.mjs';
import { SCREEN_W, SCREEN_H } from '../core/camera.mjs';
import { MAU as UI, MAU_HUD as H, phongHud } from '../ui/mau.mjs';
import { SPECIES, FLY, creatureHeight } from './song.mjs';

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
const SHOW = { escaped: 1, captured: 2, dead: 2, immune: 1 }; // giây
const PULL = 0.4; // giây con vật thu về phía người trước khi hiện thẻ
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
function stateLabel(g, text, x, y, r, kind) {
  const size = kind === 'leaving' ? 36 : 32;
  g.font = phongHud(size, 'rat');
  const warn = kind === 'leaving' || kind === 'slipping';
  const icon = warn ? 40 : 0;
  const width = widthOf(g, text, size) + icon + 36;
  const height = size + 22;
  const above = y - r - 24 - height;
  const top = clamp(above < SAFE.y ? y + r + 24 : above, SAFE.y, SCREEN_H - SAFE.y - height);
  const left = clamp(x - width / 2, SAFE.x, SCREEN_W - SAFE.x - width);
  const fill = kind === 'leaving' ? H.mat : H.tam;
  const ink = kind === 'leaving' ? H.lot : kind === 'slipping' || kind === 'immune' ? H.chuY : H.chu;
  tam(g, left, top, width, height, { fill, vien: kind === 'leaving' ? H.lot : ink === H.chuY ? H.chuY : H.net });
  if (warn) tamGiac(g, left + 34, top + height / 2 + 1, 15, ink, fill);
  g.textAlign = 'left';
  g.fillStyle = ink;
  g.fillText(text, left + 18 + icon, top + size + 8);
}

// Bốn ngàm kẹp quanh con vật.
function ngam(g, x, y, r, mau, dai = 34) {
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
  // Vòng chia khúc, cạn dần theo thời gian tê liệt.
  stasis(g, x, y, r, item) {
    const n = 12;
    const lit = Math.ceil(item.left * n);
    for (let i = 0; i < lit; i++) arc(g, x, y, r, TOP + (i * TURN) / n + 0.07, TOP + ((i + 1) * TURN) / n - 0.07, H.chu, 6);
  },
};

const CARD = { w: 280, h: 112, lift: 64 };
const stars = (n) => '★'.repeat(clamp(n, 0, 3)) + '☆'.repeat(3 - clamp(n, 0, 3));
// Làm tròn 2 số như thanh Cargo của HUD, để thẻ và thanh cùng một số.
const kgText = (kg) => `+${String(Math.round(kg * 100) / 100).replace('.', ',')} kg`;

// Thẻ kết quả: đáy thẻ cách tâm con vật 64 px phía trên. taken giữ các thẻ đã đặt để không đè nhau.
function card(g, x, y, item, taken) {
  const left = clamp(x - CARD.w / 2, SAFE.x, SCREEN_W - SAFE.x - CARD.w);
  let top = clamp(y - CARD.lift - CARD.h, SAFE.y, SCREEN_H - SAFE.y - CARD.h);
  const hits = () => taken.find((t) => left < t.left + CARD.w && t.left < left + CARD.w && top < t.top + CARD.h && t.top < top + CARD.h);
  for (let other = hits(); other; other = hits()) {
    const up = other.top - CARD.h - 8;
    if (up < SAFE.y) break;
    top = up;
  }
  taken.push({ left, top });
  const dead = item.kind === 'dead';
  tam(g, left, top, CARD.w, CARD.h, { vien: dead ? H.mat : H.net, ray: dead ? H.mat : H.chu, vat: 22 });
  const mid = left + CARD.w / 2;
  if (dead) {
    // Dấu gạch chéo lớn, không có ô sao.
    g.strokeStyle = H.mat;
    g.lineWidth = 8;
    g.beginPath();
    g.moveTo(mid - 18, top + 16); g.lineTo(mid + 18, top + 52);
    g.moveTo(mid + 18, top + 16); g.lineTo(mid - 18, top + 52);
    g.stroke();
    words(g, item.label, mid, top + 90, H.mat, 28);
    return;
  }
  words(g, item.label, mid, top + 34, H.chu, 30);
  words(g, stars(item.star), mid, top + 70, H.chu, 30);
  words(g, kgText(item.kg), mid, top + 101, H.chu, 24);
}

// Vòng quanh con vật: tâm và bán kính, px màn.
function vongQuanh(cam, x, z, at) {
  const p = cam.toScreen(x, z, FLY + (at ? creatureHeight(at) : 0.4) / 2);
  return { p, r: clamp(2 * 108 * (at?.radius ?? 0.35) * cam.scale() + RING_PAD, RING_MIN, RING_MAX) / 2 };
}

/** Mép trên của thẻ trạng thái nằm trên vòng. Sát mép màn thì thẻ xuống dưới, lấy mép vòng. */
export function dinhKhungBat(cam, c) {
  const { p, r } = vongQuanh(cam, c.x, c.z, c);
  const the = p.y - r - 24 - 58;
  return the < SAFE.y ? p.y - r - 8 : the;
}

export function createCaptureHud({ calm = () => globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false } = {}) {
  const memory = new Map();
  return (g, cam, ctx, player, time) => {
    const k = cam.scale();
    const still = calm();
    const cards = [];
    for (const item of moHinhBat(ctx, memory)) {
      const radius = item.at?.radius ?? 0.35;
      const { p, r } = vongQuanh(cam, item.x, item.z, item.at);
      if (item.kind === 'captured') {
        if (item.age < PULL && player) {
          // Vòng khép kín lóe một lần, con vật thu về phía người.
          const t = item.age / PULL;
          const to = cam.toScreen(player.x, player.z, 0.6);
          g.globalAlpha = 1 - t;
          arc(g, p.x, p.y, r, 0, TURN, H.chu, 10);
          g.globalAlpha = 1;
          g.fillStyle = SPECIES[item.speciesId]?.color ?? WHITE;
          g.beginPath();
          g.arc(p.x + (to.x - p.x) * t, p.y + (to.y - p.y) * t, Math.max(3, 108 * radius * k * (1 - t)), 0, TURN);
          g.fill();
          continue;
        }
        card(g, p.x, p.y, item, cards);
        continue;
      }
      if (item.kind === 'dead') { card(g, p.x, p.y, item, cards); continue; }
      RING[item.kind](g, p.x, p.y, r, item, time, still);
      stateLabel(g, item.label, p.x, p.y, r, item.kind);
    }
  };
}
