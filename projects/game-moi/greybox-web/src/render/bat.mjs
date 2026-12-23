// HUD-20: phản hồi lúc đang bắt Driftlife, bám theo con vật (ux-ui.md 2.6 và 2.14, GIAO-DIEN.md).
// Mỗi trạng thái khác nhau cả hình và chữ. Vòng chỉ dùng trắng và amber. Chỉ đọc ctx.
import { DT } from '../core/loop.mjs';
import { SCREEN_W, SCREEN_H } from '../core/camera.mjs';
import { MAU as UI, PHONG } from '../ui/mau.mjs';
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
export function words(g, text, x, y, color = WHITE, size = 22) {
  g.font = `600 ${size}px ${PHONG}`;
  g.textAlign = 'center';
  const half = widthOf(g, text, size) / 2;
  const px = clamp(x, SAFE.x + half, SCREEN_W - SAFE.x - half);
  const py = clamp(y, SAFE.y + size, SCREEN_H - SAFE.y);
  g.lineWidth = 5;
  g.lineJoin = 'round';
  g.strokeStyle = INK;
  g.strokeText(text, px, py);
  g.fillStyle = color;
  g.fillText(text, px, py);
  g.textAlign = 'left';
}

// Chữ trạng thái: 28 px đậm trên nền tối, ngay trên vòng, sát mép trên thì xuống dưới.
function stateLabel(g, text, x, y, r, color, warn) {
  const size = 28;
  g.font = `700 ${size}px ${PHONG}`;
  const icon = warn ? 36 : 0;
  const width = widthOf(g, text, size) + icon + 24;
  const height = size + 16;
  const above = y - r - 16 - height;
  const top = clamp(above < SAFE.y ? y + r + 16 : above, SAFE.y, SCREEN_H - SAFE.y - height);
  const left = clamp(x - width / 2, SAFE.x, SCREEN_W - SAFE.x - width);
  g.fillStyle = BACK;
  g.fillRect(left, top, width, height);
  if (warn) {
    // Tam giác chấm than đứng trước chữ.
    const cx = left + 26;
    g.fillStyle = color;
    g.beginPath();
    g.moveTo(cx, top + 8);
    g.lineTo(cx + 15, top + height - 9);
    g.lineTo(cx - 15, top + height - 9);
    g.closePath();
    g.fill();
    g.fillStyle = INK;
    g.fillRect(cx - 2, top + 17, 4, 10);
    g.fillRect(cx - 2, top + 30, 4, 4);
  }
  g.textAlign = 'left';
  g.fillStyle = color;
  g.fillText(text, left + 12 + icon, top + size + 4);
}

function arc(g, x, y, r, from, to, color, width, dash = []) {
  g.setLineDash(dash);
  for (const [c, w] of [[INK, width + 4], [color, width]]) {
    g.strokeStyle = c;
    g.lineWidth = w;
    g.beginPath();
    g.arc(x, y, r, from, to);
    g.stroke();
  }
  g.setLineDash([]);
}

function track(g, x, y, r) {
  g.globalAlpha = 0.5;
  arc(g, x, y, r, 0, TURN, EDGE, 10);
  g.globalAlpha = 1;
}

const TOP = -Math.PI / 2;
const TURN = Math.PI * 2;
const DASH = [14, 10];

// Vòng giữ thao tác (HUD-14): đầy dần theo progress.
export function holdRing(g, x, y, r, progress) {
  arc(g, x, y, r, 0, TURN, EDGE, 6);
  arc(g, x, y, r, TOP, TOP + TURN * clamp(progress, 0, 1), AMBER, 8);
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
  holding(g, x, y, r, item) {
    track(g, x, y, r);
    arc(g, x, y, r, TOP, TOP + TURN * item.progress, WHITE, 10);
  },
  // Nét đứt, rung ngang 6 px, đứng yên ở tiến độ đang có.
  slipping(g, x, y, r, item, time, calm) {
    const cx = x + (calm ? 0 : Math.sin(time * 42) * 6);
    track(g, cx, y, r);
    arc(g, cx, y, r, TOP, TOP + TURN * item.progress, AMBER, 10, DASH);
  },
  // Co còn 80%, nháy 3 lần mỗi giây.
  leaving(g, x, y, r, item, time, calm) {
    track(g, x, y, r * 0.8);
    g.globalAlpha = calm || (time * 3) % 1 < 0.6 ? 1 : 0.25;
    arc(g, x, y, r * 0.8, TOP, TOP + TURN * item.progress, AMBER, 10, DASH);
    g.globalAlpha = 1;
  },
  // Vỡ thành bốn mảnh văng ra.
  escaped(g, x, y, r, item) {
    const out = item.age * 45;
    g.globalAlpha = 1 - item.age / SHOW.escaped;
    for (let i = 0; i < 4; i++) {
      const a = (i * TURN) / 4 + 0.2;
      arc(g, x + Math.cos(a + 0.5) * out, y + Math.sin(a + 0.5) * out, r, a, a + 1.1, WHITE, 8);
    }
    g.globalAlpha = 1;
  },
  // Tether không bắt được: vòng nét mảnh có gạch chéo. Miễn tê liệt: vòng chia khúc như Tê liệt, gạch chữ X.
  immune(g, x, y, r, item) {
    const stasis = item.by === 'stasis';
    if (stasis) for (let i = 0; i < 6; i++) arc(g, x, y, r, (i * TURN) / 6 + 0.12, ((i + 1) * TURN) / 6 - 0.12, AMBER, 4);
    else arc(g, x, y, r, 0, TURN, AMBER, 4);
    const d = r * Math.SQRT1_2;
    for (const side of stasis ? [1, -1] : [1]) {
      for (const [c, w] of [[INK, 8], [AMBER, 4]]) {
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
    for (let i = 0; i < lit; i++) arc(g, x, y, r, TOP + (i * TURN) / n + 0.07, TOP + ((i + 1) * TURN) / n - 0.07, WHITE, 6);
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
  g.fillStyle = PANEL;
  g.fillRect(left, top, CARD.w, CARD.h);
  g.strokeStyle = dead ? MUTED : EDGE;
  g.lineWidth = 2;
  g.strokeRect(left, top, CARD.w, CARD.h);
  const mid = left + CARD.w / 2;
  if (dead) {
    // Dấu gạch chéo lớn, không có ô sao.
    g.strokeStyle = MUTED;
    g.lineWidth = 6;
    g.beginPath();
    g.moveTo(mid - 18, top + 16); g.lineTo(mid + 18, top + 52);
    g.moveTo(mid + 18, top + 16); g.lineTo(mid - 18, top + 52);
    g.stroke();
    words(g, item.label, mid, top + 90, MUTED, 24);
    return;
  }
  words(g, item.label, mid, top + 32, WHITE, 26);
  words(g, stars(item.star), mid, top + 68, AMBER, 30);
  words(g, kgText(item.kg), mid, top + 99, WHITE, 22);
}

export function createCaptureHud({ calm = () => globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false } = {}) {
  const memory = new Map();
  return (g, cam, ctx, player, time) => {
    const k = cam.scale();
    const still = calm();
    const cards = [];
    for (const item of moHinhBat(ctx, memory)) {
      const radius = item.at?.radius ?? 0.35;
      const height = FLY + (item.at ? creatureHeight(item.at) : 0.4) / 2;
      const p = cam.toScreen(item.x, item.z, height);
      const r = clamp(2 * 108 * radius * k + RING_PAD, RING_MIN, RING_MAX) / 2;
      if (item.kind === 'captured') {
        if (item.age < PULL && player) {
          // Vòng khép kín lóe một lần, con vật thu về phía người.
          const t = item.age / PULL;
          const to = cam.toScreen(player.x, player.z, 0.6);
          g.globalAlpha = 1 - t;
          arc(g, p.x, p.y, r, 0, TURN, WHITE, 10);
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
      const white = item.kind === 'holding' || item.kind === 'stasis' || item.kind === 'escaped';
      stateLabel(g, item.label, p.x, p.y, r, white ? WHITE : AMBER, item.kind === 'leaving');
    }
  };
}
