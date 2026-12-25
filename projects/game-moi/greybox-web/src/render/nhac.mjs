// HUD-10 lời nhắc thao tác, HUD-14 vòng giữ, phản hồi trên Scrapmaw (GIAO-DIEN.md, ux-ui.md 2.6 và 2.14).
// Thứ bám theo vật trong cảnh, vẽ trên canvas của phần vẽ. Chỉ đọc ctx, không đổi mô phỏng.
import { DT } from '../core/loop.mjs';
import { SCREEN_W, SCREEN_H } from '../core/camera.mjs';
import { moHinhHud } from '../tools/logic.mjs';
import { words, holdRing, tam, WHITE, AMBER, MUTED } from './bat.mjs';
import { FLY, creatureHeight } from './song.mjs';
import { MAU_CANVAS, MAU_HUD as H, phongHud } from '../ui/mau.mjs';

const INK = MAU_CANVAS.muc;
const SHELL = '#3A3350'; // vật cảnh
const SAFE = { x: 96, y: 54 }; // lề an toàn 5%
const TURN = Math.PI * 2;
const CANCEL = 'Thả phím để hủy';

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

// ---------- HUD-10 và HUD-14 ----------

// "Giữ E  Khai thác" ra { key: 'E', hold: true, text: 'Khai thác' }. Chữ không có phím là lời báo lý do.
export function tachPhim(nhac) {
  if (!nhac) return null;
  const m = /^(Giữ )?([A-Z])\s{2}(.+)$/.exec(nhac);
  return m ? { key: m[2], hold: !!m[1], text: m[3] } : { key: null, hold: false, text: nhac };
}

// Lời nhắc nói về một vật cụ thể thì đặt ngay trên vật đó.
const ON_OBJECT = new Set(['hand', 'full', 'locked']);

function targetOf(ctx, id) {
  const node = ctx.map?.nodes?.find((n) => n.id === id);
  if (node) return { x: node.x, z: node.z, h: node.kind === 'Container' ? 1.05 : 1.4 };
  const creature = ctx.creatures?.find((c) => c.id === id);
  if (creature) return { x: creature.x, z: creature.z, h: FLY + creatureHeight(creature) + 0.3 };
  const tru = ctx.map?.doors?.find((d) => d.id === id)?.socket;
  if (tru) return { ...tru, h: 1.4 };
  const drop = ctx.drops?.find((d) => d.id === id);
  return drop ? { x: drop.x, z: drop.z, h: 0.9 } : null;
}

// Màn này có gì: null, { giu } hoặc { nhac }. Chữ lấy từ moHinhHud để chỉ có một nguồn.
export function moHinhNhac(ctx) {
  const p = ctx.player;
  if (!p || ctx.debug?.paused || ctx.trip?.state !== 'flying' || (ctx.game && ctx.game.where !== 'trip')) return null;
  const hud = moHinhHud(ctx);
  if (hud.giu) return { giu: { text: hud.giu.chu, progress: hud.giu.tienDo, x: p.x, z: p.z } };
  const nhac = tachPhim(hud.nhac);
  if (!nhac) return null;
  const object = ON_OBJECT.has(p.prompt?.type) ? targetOf(ctx, p.prompt.targetId) : null;
  return { nhac: { ...nhac, ...(object ?? { x: p.x, z: p.z, h: 0 }), onObject: !!object } };
}

// Tấm lời nhắc: phím thành ô, động từ đứng cạnh, cả khối kẹp trong lề an toàn. Không có phím là lời báo lý do.
function drawPrompt(g, x, y, item) {
  g.font = phongHud(28);
  const width = (text) => g.measureText?.(text)?.width ?? text.length * 15;
  const lead = item.key && item.hold ? width('Giữ') + 12 : 0;
  const keyW = item.key ? 36 + 12 : 0;
  const total = lead + keyW + width(item.text) + 44;
  const left = clamp(x - total / 2, SAFE.x, SCREEN_W - SAFE.x - total);
  const top = clamp(y - 32, SAFE.y, SCREEN_H - SAFE.y - 54);
  tam(g, left, top, total, 54, item.key ? { ray: H.chu, vat: 14 } : { vien: H.chuY, vat: 14 });
  let at = left + 24;
  g.textAlign = 'left';
  g.fillStyle = item.key ? H.chu : H.chuY;
  if (item.hold) { g.fillText('Giữ', at, top + 37); at += lead; }
  if (item.key) {
    g.fillStyle = H.chu;
    g.fillRect(at, top + 9, 36, 36);
    g.textAlign = 'center';
    g.fillStyle = H.lot;
    g.fillText(item.key, at + 18, top + 37);
    g.textAlign = 'left';
    at += keyW;
    g.fillStyle = H.chu;
  }
  g.fillText(item.text, at, top + 37);
}

// ---------- Phản hồi trên Scrapmaw ----------
// Không thanh HP, không phase, không số neo (D-EXP-30): mọi thứ nằm trên con boss và quanh nó.
// Thời lượng và số nấc nứt là số tạm. Chưa có tiếng: bản web chưa có hệ âm thanh.

const LIFE = { flash: 0.15, shards: 0.9, spark: 0.25, regrow: 0.9, death: 1.6 };
const FIGHTING = new Set(['p1', 'transition', 'p2']);
const crack = (c) => (c ? clamp(Math.ceil((1 - c.hp / c.maxHp) * 3 - 1e-9), 0, 3) : 0);

// Trả hàm update(ctx): so với lần trước để biết vừa xảy ra gì. null khi không ở phòng boss.
export function createBossFeedback() {
  let seen = null;
  let events = null;
  let hits = [];
  let fx = [];
  const forget = () => { seen = null; fx = []; hits = []; };
  return function update(ctx) {
    if (ctx.events && ctx.events !== events) {
      events = ctx.events;
      events.on('creature:damage', ({ id } = {}) => hits.push(id));
    }
    const boss = ctx.boss;
    if (!boss || ctx.map?.scene !== 'cinder') { forget(); return null; }
    const now = ctx.tick * DT;
    if (seen && now < seen.now) forget();

    const byId = new Map((ctx.creatures ?? []).map((c) => [c.id, c]));
    const body = byId.get(boss.id);
    const anchors = boss.anchors.map((a) => {
      const view = byId.get(`${boss.id}:${a.id}`);
      return { key: `${boss.id}:${a.id}`, x: a.x, z: a.z, broken: a.broken, stage: a.broken ? 3 : crack(view), hp: view?.hp ?? (a.broken ? 0 : null) };
    });
    const add = (kind, at, more) => fx.push({ kind, x: at.x, z: at.z, since: now, ...more });
    const dropped = new Set();
    if (seen) {
      for (const a of anchors) {
        const old = seen.anchors.find((o) => o.key === a.key);
        if (!old) continue;
        if (a.broken && !old.broken) { add('shards', a, { h: 1 }); add('recoil', boss, { radius: boss.radius }); dropped.add(a.key); }
        else if (a.hp !== null && old.hp !== null && a.hp < old.hp) { add('flash', a, { h: 1.2, radius: 0.5 }); dropped.add(a.key); }
        if (!a.broken && old.broken) add('regrow', a);
      }
      if (body && seen.hp !== null && body.hp < seen.hp) { add('flash', boss, { h: FLY + 1.7, radius: 0.45 }); dropped.add(boss.id); }
      if (boss.state === 'dead' && FIGHTING.has(seen.state)) add('death', seen.at, { radius: seen.at.radius });
      if (boss.state === 'idle' && FIGHTING.has(seen.state)) for (const a of anchors) add('regrow', a);
      // Trúng mà không mất máu (neo bắn bằng súng khác Tether, thân lúc lõi đóng): đạn dội tia.
      const from = ctx.player;
      for (const id of new Set(hits)) {
        const target = id === boss.id ? { x: boss.x, z: boss.z, radius: boss.radius } : anchors.find((a) => a.key === id);
        if (!target || dropped.has(id) || !from) continue;
        const d = Math.hypot(from.x - target.x, from.z - target.z) || 1;
        const r = target.radius ?? 0.5;
        add('spark', { x: target.x + ((from.x - target.x) / d) * r, z: target.z + ((from.z - target.z) / d) * r }, { h: id === boss.id ? FLY + 0.9 : 0.8 });
      }
    }
    hits = [];
    seen = { now, state: boss.state, hp: body?.hp ?? null, at: { x: boss.x, z: boss.z, radius: boss.radius }, anchors };
    fx = fx.filter((f) => now - f.since < LIFE[f.kind === 'recoil' ? 'spark' : f.kind]);
    return {
      now,
      boss: { x: boss.x, z: boss.z, radius: boss.radius, state: boss.state },
      anchors,
      core: boss.state === 'p2' ? { open: boss.exposed, stage: crack(body) } : null,
      fx: fx.map((f) => ({ ...f, age: (now - f.since) / LIFE[f.kind === 'recoil' ? 'spark' : f.kind] })),
    };
  };
}

function disc(g, p, r, color) {
  g.fillStyle = color;
  g.beginPath();
  g.arc(p.x, p.y, r, 0, TURN);
  g.fill();
}

function line(g, points, color, width) {
  g.strokeStyle = color;
  g.lineWidth = width;
  g.beginPath();
  points.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)));
  g.stroke();
}

// Vết nứt: mỗi nấc thêm hai nhánh gãy khúc.
function cracks(g, p, size, stage) {
  for (let i = 0; i < stage * 2; i++) {
    const a = i * 2.4 + 0.5;
    const bend = { x: p.x + Math.cos(a) * size * 0.55, y: p.y + Math.sin(a) * size * 0.3 };
    line(g, [p, bend, { x: p.x + Math.cos(a + 0.45) * size, y: p.y + Math.sin(a + 0.45) * size * 0.55 }], INK, 3);
  }
}

// Vòng tròn trên mặt tầng, theo đúng phép chiếu.
function groundRing(g, cam, x, z, r, color, width, alpha) {
  const points = Array.from({ length: 25 }, (_, i) => cam.toScreen(x + Math.cos((i / 24) * TURN) * r, z + Math.sin((i / 24) * TURN) * r, 0.1));
  g.globalAlpha = clamp(alpha, 0, 1);
  line(g, points, color, width);
  g.globalAlpha = 1;
}

const EFFECT = {
  flash(g, cam, f, k) { g.globalAlpha = 1 - f.age; disc(g, cam.toScreen(f.x, f.z, f.h), 108 * f.radius * k, '#FFFFFF'); g.globalAlpha = 1; }, // vật cảnh
  // Mảnh văng từ neo vỡ.
  shards(g, cam, f, k) {
    g.globalAlpha = 1 - f.age;
    for (let i = 0; i < 9; i++) {
      const a = (i * TURN) / 9;
      const out = 0.3 + f.age * 1.8;
      const p = cam.toScreen(f.x + Math.cos(a) * out, f.z + Math.sin(a) * out, Math.max(0, f.h + 1.6 * f.age - 2.6 * f.age * f.age));
      g.fillStyle = i % 2 ? '#B8B8C8' : AMBER; // vật cảnh
      g.fillRect(p.x - 7 * k, p.y - 7 * k, 14 * k, 14 * k);
    }
    g.globalAlpha = 1;
  },
  // Boss giật lùi: vòng chấn quanh thân.
  recoil(g, cam, f) { groundRing(g, cam, f.x, f.z, f.radius * (1 + f.age * 1.4), WHITE, 6, 1 - f.age); },
  spark(g, cam, f, k) {
    const p = cam.toScreen(f.x, f.z, f.h);
    for (let i = 0; i < 5; i++) {
      const a = (i * TURN) / 5 + 0.3;
      const out = (10 + 26 * f.age) * k;
      line(g, [{ x: p.x + Math.cos(a) * out * 0.4, y: p.y + Math.sin(a) * out * 0.4 }, { x: p.x + Math.cos(a) * out, y: p.y + Math.sin(a) * out }], MUTED, 3);
    }
  },
  // Neo mọc lại, đèn sáng lại.
  regrow(g, cam, f) { groundRing(g, cam, f.x, f.z, 1.4 - f.age, AMBER, 5, 1 - f.age * 0.5); },
  // Thân rã, đèn tắt dần.
  death(g, cam, f, k) {
    g.globalAlpha = 1 - f.age;
    for (let i = 0; i < 12; i++) {
      const a = (i * TURN) / 12;
      const out = f.radius * (0.4 + f.age * 1.6);
      const h = Math.max(0, FLY + 0.9 + (i % 3) * 0.3 - f.age * 1.8);
      disc(g, cam.toScreen(f.x + Math.cos(a) * out, f.z + Math.sin(a) * out, h), (14 - 8 * f.age) * k, i % 4 ? SHELL : AMBER);
    }
    g.globalAlpha = 1;
  },
};

// coHinh: thân và neo đã có hình của Art thì chỉ vẽ hiệu ứng, không vẽ nứt, cáp và vỏ lõi bằng khối.
function drawBoss(g, cam, view, coHinh) {
  const k = cam.scale();
  const { boss, now } = view;
  const anchorTop = creatureHeight({ part: 'anchor' });
  for (const a of coHinh ? [] : view.anchors) {
    const top = cam.toScreen(a.x, a.z, a.broken ? 0.2 : anchorTop);
    if (!a.broken) {
      cracks(g, top, 34 * k, a.stage);
      disc(g, top, 9 * k, AMBER); // đèn còn sáng
      continue;
    }
    disc(g, top, 9 * k, INK); // đèn tắt hẳn
    if (boss.state !== 'p1') continue;
    // Cáp đứt buông: một đoạn còn lủng lẳng ở thân, một đoạn nằm ở gốc neo.
    const sway = Math.sin(now * 3 + a.x) * 0.12;
    const at = (t, h) => cam.toScreen(boss.x + (a.x - boss.x) * t + sway, boss.z + (a.z - boss.z) * t - sway, h);
    for (const [color, width] of [[INK, 7], ['#B8B8C8', 3]]) { // vật cảnh
      line(g, [at(0.15, 0.9), at(0.28, 0.6), at(0.36, 0.15)], color, width);
      line(g, [at(1, 0.2), at(0.85, 0.05), at(0.7, 0.02)], color, width);
    }
  }
  if (boss.state === 'transition') {
    // Gầm: hai vòng lan ra liên tục.
    for (const offset of [0, 0.5]) {
      const t = (now * 1.6 + offset) % 1;
      groundRing(g, cam, boss.x, boss.z, boss.radius * (1 + t * 2), AMBER, 5, 1 - t);
    }
  }
  if (view.core && !coHinh) {
    // Vỏ lõi là bốn góc phần tư: khép kín thành một nắp, mở thì tách bốn phía để lộ lõi sáng.
    const top = cam.toScreen(boss.x, boss.z, FLY + creatureHeight({ part: 'body' }));
    const { open, stage } = view.core;
    const size = 108 * boss.radius * k * 0.55;
    const gap = open ? size * 0.6 : 0;
    if (open) disc(g, top, size * 0.6 + 3 * Math.sin(now * 12) * k, '#FFF08A'); // vật cảnh
    for (let n = 0; n < 4; n++) {
      const mid = (n + 0.5) * (TURN / 4);
      const at = (angle, r) => ({ x: top.x + Math.cos(mid) * gap + Math.cos(angle) * r, y: top.y + (Math.sin(mid) * gap + Math.sin(angle) * r) * 0.62 });
      g.fillStyle = SHELL;
      g.strokeStyle = MUTED;
      g.lineWidth = 3;
      g.beginPath();
      [at(0, 0), ...Array.from({ length: 7 }, (_, m) => at((n + m / 6) * (TURN / 4), size))]
        .forEach((p, m) => (m ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)));
      g.closePath();
      g.fill();
      g.stroke();
    }
    if (open) cracks(g, top, size * 0.55, stage);
  }
  for (const f of view.fx) EFFECT[f.kind](g, cam, f, k);
}

// Phần vẽ gọi một lần mỗi khung, sau cảnh, cả ở Bay thử lẫn chế độ Chơi.
export function createNhac() {
  const bossFeedback = createBossFeedback();
  return (g, cam, ctx, coHinh = false) => {
    const boss = bossFeedback(ctx);
    if (boss) drawBoss(g, cam, boss, coHinh);
    const view = moHinhNhac(ctx);
    if (view?.giu) {
      const p = cam.toScreen(view.giu.x, view.giu.z, 0.5);
      const r = 62 * cam.scale();
      holdRing(g, p.x, p.y, r, view.giu.progress, { nen: H.net, day: H.chu, lot: H.lot, rong: 12 });
      words(g, `${view.giu.text}. ${CANCEL}`, p.x, p.y + r + 34, H.chu, 24);
    } else if (view?.nhac) {
      const p = cam.toScreen(view.nhac.x, view.nhac.z, view.nhac.h);
      // Nhắc của người nằm dưới chân, sát đáy màn thì lên trên đầu, để không bao giờ che người.
      const y = view.nhac.onObject ? p.y : p.y + (p.y > SCREEN_H - 230 ? -200 : 120) * cam.scale();
      drawPrompt(g, p.x, y, view.nhac);
    }
  };
}
