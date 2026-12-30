// Thao tác giữ và bấm: Recall, bình Oxy, cổng, móc buồng, Oxygen Cache, node, Corridor.
// Phím E theo thứ tự: đang kéo thì luôn là thả, rồi Corridor, cổng, buồng, trụ cắm nguồn, Cache, node.
import { readParam } from './params.mjs';
import { scenePods } from './tow.mjs';
import { clampLength } from './movement.mjs';
import { containerReason, looseFits, dropFits, sceneDrops, pickDrop, handTarget, handRule } from '../gear/nguon.mjs';
import { handCapture } from '../gear/index.mjs';
import { buocCua, batDauChim } from './cua-tron.mjs';
const KICH_NGUON = 'TOL-401'; // Bộ kích nguồn, chìa mở cửa có trụ (map.md, D1)
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const round2 = (v) => Math.round(v * 100) / 100;

// Số giữ và kg của node: ưu tiên số đang chỉnh trong params, rồi tới số trên map.
const nodeHold = (ctx, n) => readParam(ctx.params, 'NodeInteraction.' + n.contentId + '.HoldSeconds') ?? n.holdSeconds ?? 0;
const nodeKg = (ctx, n) => readParam(ctx.params, 'NodeInteraction.' + n.contentId + '.AverageKg') ?? n.averageKg ?? 0;

export function inRect(rect, x, z) {
  return !!rect && x >= rect.minX - 1e-6 && x <= rect.maxX + 1e-6 && z >= rect.minZ - 1e-6 && z <= rect.maxZ + 1e-6;
}

function nearest(list, from, range, keep) {
  let best = null;
  let bestD = range;
  for (const item of list || []) {
    if (keep && !keep(item)) continue;
    const d = dist(item, from);
    if (d <= bestD) { best = item; bestD = d; }
  }
  return best;
}

export function cancelHold(ctx, state, reason) {
  const hold = state.hold;
  if (!hold) return;
  state.hold = null;
  if (hold.type === 'recall') ctx.events.emit('recall:cancel', { beaconId: hold.targetId, reason });
}

// Bước 3: ra quá tầm thì hủy.
export function checkHoldRange(ctx, state, p) {
  const hold = state.hold;
  if (!hold || hold.type === 'bottle') return;
  if (hold.type === 'portal') {
    if (!inRect(hold.target, ctx.player.x, ctx.player.z)) cancelHold(ctx, state, 'range');
    return;
  }
  if (hold.type === 'hand') {
    // Hết tê liệt giữa lúc giữ thì hỏng.
    const rule = handRule(ctx, (ctx.creatures || []).find((c) => c.id === hold.targetId));
    if (!rule || dist(rule.creature, ctx.player) > rule.range) cancelHold(ctx, state, 'range');
    return;
  }
  const range = { recall: p.cancelRange, tow: p.towRange, cache: p.pickRange, node: p.pickRange, socket: soTru(ctx).UseRange }[hold.type];
  if (dist(hold.target, ctx.player) > range) cancelHold(ctx, state, 'range');
}

// Trụ cắm nguồn của cửa còn đóng ở gần. Chỉ có trong chế độ Chơi, Bay thử mở cửa bằng phím 1, 2, 3.
const soTru = (ctx) => ctx.c1?.so?.PowerSocket?.c1 ?? {};
function truGan(ctx) {
  const tru = (ctx.game && ctx.map.doors || []).filter((d) => d.socket && !d.open && d.mo === undefined).map((d) => ({ id: d.id, ...d.socket }));
  return nearest(tru, ctx.player, soTru(ctx).UseRange ?? 0);
}

const restore = (ctx, amount, source, id = null) => {
  const gain = Math.max(0, Math.min(amount, ctx.player.oxygenMax - ctx.player.oxygen));
  ctx.player.oxygen += gain;
  ctx.events.emit('oxygen:restore', { amount: round2(gain), source, id });
  return gain;
};

function pickNode(ctx, state, node) {
  state.cargo = round2(state.cargo + nodeKg(ctx, node));
  ctx.trip.cargoKg = state.cargo;
  ctx.trip.nodesDone.push({ markerId: node.id, contentId: node.contentId, t: round2(ctx.trip.time) });
  ctx.events.emit('node:done', { nodeId: node.id });
}

// Chế độ Chơi: hòm giữ E, phế liệu rời và đồ rơi bấm E, node khoáng thì phải khoan, không lấy bằng E.
function playTargets(ctx, state, p, t) {
  const open = (kind) => nearest(ctx.map.nodes, ctx.player, p.pickRange,
    (n) => n.kind === kind && !n.done && !ctx.trip.nodesDone.some((d) => d.markerId === n.id));
  const node = open('Container');
  const loose = open('Loose');
  const drop = nearest(sceneDrops(ctx), ctx.player, p.pickRange);
  const lootFirst = loose && (!drop || dist(loose, ctx.player) <= dist(drop, ctx.player));
  return {
    ...t, play: true, node, full: false, locked: node ? containerReason(ctx, node) : null,
    hand: t.towing || t.portal || t.pod ? null : handTarget(ctx, ctx.player),
    loose: lootFirst ? loose : null, drop: lootFirst ? null : drop,
  };
}

// Thứ đang có thể làm ở chỗ đứng, cho HUD và cho phím E, F, G.
function targets(ctx, state, p) {
  const me = ctx.player;
  const map = ctx.map;
  const towing = !!ctx.tow.attachedId;
  const portal = towing ? null : (map.portals || []).find((o) => inRect(o, me.x, me.z)) || null;
  const pod = towing ? null : nearest(scenePods(ctx), me, p.towRange);
  const beacon = nearest(map.beacons, me, p.activateRange, (b) => b.active !== false && ctx.trip.beaconsFound.includes(b.id));
  const cache = ctx.trip.cachesUsed.length < p.cacheLimit
    ? nearest(map.caches, me, p.pickRange, (c) => !ctx.trip.cachesUsed.includes(c.id)) : null;
  const node = nearest(map.nodes, me, p.pickRange, (n) => !ctx.trip.nodesDone.some((d) => d.markerId === n.id));
  const full = !!node && state.cargo + nodeKg(ctx, node) > p.cargoKg + 1e-9;
  const corridor = inRect(map.corridor, me.x, me.z) && (state.leftCorridor || !p.returnNeedsExit);
  const tru = towing || portal || pod ? null : truGan(ctx);
  const coKich = !!ctx.game?.equipment?.[KICH_NGUON];
  const t = { towing, portal, pod, beacon, cache, node, full, corridor, socket: coKich ? tru : null, truKhoa: coKich ? null : tru };
  return ctx.game && ctx.gear ? playTargets(ctx, state, p, t) : t;
}

function promptFor(ctx, t) {
  if (t.towing) return { type: 'release', targetId: ctx.tow.attachedId };
  if (t.corridor) return { type: 'return', targetId: null };
  if (t.portal) return t.portal.locked
    ? { type: 'locked', targetId: t.portal.id, text: t.portal.lockedText }
    : { type: 'portal', targetId: t.portal.id };
  if (t.pod) return { type: 'tow', targetId: t.pod.id };
  if (t.socket) return { type: 'socket', targetId: t.socket.id };
  if (t.beacon) return { type: 'recall', targetId: t.beacon.id };
  if (t.hand) return { type: 'hand', targetId: t.hand.id };
  if (t.play && !t.cache) {
    if (t.node) return t.locked ? { type: 'locked', targetId: t.node.id, text: t.locked } : { type: 'node', targetId: t.node.id };
    if (t.loose) return { type: looseFits(ctx, t.loose) ? 'node' : 'full', targetId: t.loose.id };
    if (t.drop) return { type: dropFits(ctx, t.drop) ? 'drop' : 'full', targetId: t.drop.id };
  }
  if (t.cache) return { type: 'cache', targetId: t.cache.id };
  if (t.node) return { type: t.full ? 'full' : 'node', targetId: t.node.id };
  if (t.truKhoa) return { type: 'locked', targetId: t.truKhoa.id, text: 'Cần Bộ kích nguồn' };
  return null;
}

// Bước 4. Trả về 'corridor' hoặc 'beacon' nếu chuyến kết thúc ở bước này.
export function updateInteract(ctx, state, p, dt, stunned) {
  const input = ctx.input || {};
  if (!input.useOxygenHeld) state.bottleLock = false;
  if (!input.interactHeld) state.eLock = false; // thả, móc, qua cổng xong phải nhả E mới giữ tiếp
  const t = targets(ctx, state, p);
  ctx.player.prompt = promptFor(ctx, t);

  if (input.interact && t.corridor && !t.towing) return 'corridor';
  // Cửa tròn (GD-208) về trạm y như nút: cùng kết quả, cùng exitKind.
  if (buocCua(ctx, state.cua, dt, !t.towing && ctx.player.mode !== 'suffocating')) { batDauChim(ctx); return 'corridor'; }
  if (stunned) { cancelHold(ctx, state, 'stun'); return null; }

  // Đang kéo thì E là thả, buồng nằm lại chỗ đang ở.
  if (input.interact && t.towing) {
    ctx.tow.attachedId = null;
    state.eLock = true;
  }
  const eFree = !t.towing && !t.portal && !t.pod && !t.socket; // E chưa bị việc ưu tiên cao hơn giữ

  // Nhặt tay: bấm là lấy.
  if (!t.play && input.interact && eFree && t.node && !t.full && !t.cache && !(nodeHold(ctx, t.node) > 0)) {
    pickNode(ctx, state, t.node);
  }
  if (t.play && input.interact && eFree && !t.cache && !t.node && !t.hand) {
    if (t.loose && looseFits(ctx, t.loose)) ctx.events.emit('node:done', { nodeId: t.loose.id }); // gear cho vào Cargo
    else if (t.drop) pickDrop(ctx, t.drop.id);
  }

  // Một lúc chỉ một thao tác giữ.
  const bottleLeft = p.bottleCapRatio * ctx.player.oxygenMax - state.bottleHealed;
  const eHeld = input.interactHeld && !state.eLock;
  const want = {
    recall: input.recallHeld && !!t.beacon,
    bottle: input.useOxygenHeld && !state.bottleLock && !state.dashTicks && ctx.player.bottles > 0
      && ctx.player.oxygen < ctx.player.oxygenMax - 1e-6 && bottleLeft > 1e-6,
    portal: eHeld && !!t.portal && !t.portal.locked,
    tow: eHeld && !t.portal && !!t.pod,
    socket: eHeld && !!t.socket,
    hand: eHeld && eFree && !!t.hand,
    cache: eHeld && eFree && !t.hand && !!t.cache,
    node: eHeld && eFree && !t.hand && !!t.node && !t.full && !t.locked && !t.cache && nodeHold(ctx, t.node) > 0,
  };

  const hold = state.hold;
  if (hold) {
    const held = hold.type === 'recall' ? input.recallHeld : hold.type === 'bottle' ? input.useOxygenHeld : input.interactHeld;
    if (!held) cancelHold(ctx, state, 'release');
    else if (hold.type === 'bottle' && state.dashTicks) cancelHold(ctx, state, 'dash');
  }
  if (!state.hold) {
    const type = ['recall', 'bottle', 'portal', 'tow', 'socket', 'hand', 'cache', 'node'].find((k) => want[k]);
    if (!type) return null;
    const target = { recall: t.beacon, portal: t.portal, tow: t.pod, socket: t.socket, hand: t.hand, cache: t.cache, node: t.node, bottle: null }[type];
    state.hold = { type, target, targetId: target?.id ?? null, ticks: 0 };
    if (type === 'recall') ctx.events.emit('recall:start', { beaconId: target.id });
  }

  const h = state.hold;
  h.ticks += 1;
  const seconds = h.type === 'node' ? nodeHold(ctx, h.target) : h.type === 'portal' ? h.target.holdSeconds
    : h.type === 'hand' ? handRule(ctx, h.target)?.seconds ?? 0
    : { recall: p.recallHold, bottle: p.bottleHold, tow: p.towHold, cache: p.cacheHold, socket: soTru(ctx).HoldDuration }[h.type];
  h.duration = Math.max(1, Math.round(seconds / dt));
  if (h.ticks < h.duration) return null;

  state.hold = null;
  if (h.type === 'recall') {
    ctx.events.emit('recall:done', { beaconId: h.targetId });
    return 'beacon';
  }
  if (h.type === 'portal') {
    state.eLock = true;
    ctx.events.emit('scene:request', { to: h.target.to }); // Dev 3 đổi map rồi phát scene:changed ngay trong lệnh này
  } else if (h.type === 'tow') {
    state.eLock = true;
    ctx.tow.attachedId = h.targetId;
    if (state.dashTicks && !p.towDash) { // đang kéo thì không Dash, móc xong giữa cú Dash thì dứt
      state.dashTicks = 0;
      state.self = clampLength(state.dash, p.maxSpeed * p.towSpeed);
    }
  } else if (h.type === 'socket') {
    state.eLock = true;
    ctx.events.emit('door:open', { id: h.targetId, by: 'socket' }); // map mở cửa, game ghi vào bản lưu
  } else if (h.type === 'bottle') {
    ctx.player.bottles -= 1; // trừ trước để Cargo đồng bộ khi nghe oxygen:restore
    state.bottleHealed += restore(ctx, Math.min(p.bottleRestore, bottleLeft), 'bottle');
    state.bottleLock = true;
  } else if (h.type === 'cache') {
    ctx.trip.cachesUsed.push(h.targetId);
    restore(ctx, p.cacheRestore, 'cache', h.targetId);
  } else if (h.type === 'hand') {
    state.eLock = true;
    handCapture(ctx, h.targetId);
  } else if (ctx.game && ctx.gear) {
    ctx.events.emit('node:done', { nodeId: h.targetId }); // hòm mở: gear thả đồ
  } else {
    pickNode(ctx, state, h.target);
  }
  return null;
}
