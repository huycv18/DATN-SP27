// Người chơi: bay, va chạm, Dash, Oxy, hai đường về, đổi cảnh, kéo buồng. Chủ của ctx.player, ctx.trip và ctx.tow.
// Một step ở đây làm bước 3 tới 7 trong KIEN-TRUC.md.
// player.vx, vz là vận tốc thật (phím cộng lực ngoài), forceX, forceZ là riêng phần lực ngoài.
// hold.progress chạy từ 0 đến 1.
import { loadParams, missingOptional } from './params.mjs';
import { heSoHao } from './oxy.mjs';
import { sweep, isNear, penetration, nearestFree } from './collision.mjs';
import { approach, steer, clampLength } from './movement.mjs';
import { updateInteract, checkHoldRange, cancelHold, inRect } from './interact.mjs';
import { cuaMoi, troiLen } from './cua-tron.mjs';
import { stripDistance } from '../hazard/phase.mjs'; // cùng phép xét dải với Dev 3
import { resetTow, syncPods, dragPod } from './tow.mjs';
import { lucRia, xoaRia } from '../map/ria.mjs';
import { khuTai } from '../map/vien.mjs';

const AIM_HOLD = 0.4; // giây, còn nhìn theo con trỏ sau lần dùng trang bị cuối (Lead 2026-12-24)
const TOC_HAM = 1.5; // u/s, buông phím lúc trôi chậm hơn thì không diễn hãm (GD-172)
const states = new WeakMap();
const ZERO = () => ({ x: 0, z: 0 });

function freshState() {
  return {
    self: ZERO(), flow: ZERO(), push: ZERO(), dash: ZERO(), rim: ZERO(),
    pushTicks: 0, dashTicks: 0, cooldownTicks: 0, invulnTicks: 0, stunTicks: 0, hitStunTicks: 0, stuckTicks: 0, aimTicks: 0,
    hold: null, bottleLock: false, eLock: false, bottleHealed: 0, cargo: 0,
    shot: null, // phát vừa bắn trong bước này, gear chạy trước player
    hits: [], touching: new Set(), zone: null, inCorridor: false, leftCorridor: false, warned: new Set(), started: false,
    cua: cuaMoi(),
  };
}

function reset(ctx) {
  const p = loadParams(ctx.params);
  const state = Object.assign(states.get(ctx), freshState());
  const spawn = ctx.map.spawn;
  const face = ((spawn.facingDeg || 0) * Math.PI) / 180;
  ctx.player = Object.assign(ctx.player || {}, {
    x: spawn.x, z: spawn.z, vx: 0, vz: 0, faceX: Math.cos(face), faceZ: Math.sin(face), forceX: 0, forceZ: 0,
    radius: p.radius, oxygen: p.oxyMax, oxygenMax: p.oxyMax, mode: 'flying', dashing: false, dashCooldown: 0,
    invulnerable: false, stunTime: 0, bottles: Math.max(0, Math.min(p.bottleStart, p.bottleCarry)), hold: null, prompt: null, hitStun: 0, aiming: false,
  });
  ctx.trip = Object.assign(ctx.trip || {}, {
    state: 'ready', steps: 0, time: 0, exitKind: null, beaconsFound: [], cachesUsed: [], nodesDone: [], cargoKg: 0,
  });
  state.inCorridor = inRect(ctx.map.corridor, spawn.x, spawn.z);
  ctx.cua = state.cua;
  resetTow(ctx);
}

// Lực ngoài đang đưa đi: luồng, cú đẩy, dòng cuốn ở rìa. Lúc tính bước mới thì đọc của bước trước, lệch một bước không thấy được.
const coLucNgoai = (ctx, state) => !!(state.flow.x || state.flow.z || state.push.x || state.push.z || ctx.rimFlow?.active);

function stopMotion(state) {
  Object.assign(state, { self: ZERO(), flow: ZERO(), push: ZERO(), dash: ZERO(), rim: ZERO(), pushTicks: 0, dashTicks: 0, tha: false, ham: false, coBay: false });
}

// Qua cổng: đặt người, đứng yên. Oxy, kg, bình và chuyến giữ nguyên.
function enterScene(ctx, { x, z, facingDeg }) {
  const state = states.get(ctx);
  cancelHold(ctx, state, 'scene');
  stopMotion(state);
  // Đòn trúng cùng bước với lúc qua cổng vẫn trừ Oxy, nhưng không đẩy sang cảnh mới.
  state.hits = state.hits.map((h) => ({ ...h, pushX: 0, pushZ: 0 }));
  Object.assign(state, { touching: new Set(), stuckTicks: 0, aimTicks: 0, zone: null, inCorridor: inRect(ctx.map.corridor, x, z) });
  const face = ((facingDeg || 0) * Math.PI) / 180;
  Object.assign(ctx.player, {
    x, z, vx: 0, vz: 0, forceX: 0, forceZ: 0, faceX: Math.cos(face), faceZ: Math.sin(face), dashing: false, hold: null, prompt: null,
  });
  ctx.tow.attachedId = null;
  syncPods(ctx);
}

function finish(ctx, state, outcome, exitKind) {
  cancelHold(ctx, state, outcome);
  xoaRia(ctx); // hết chuyến (về trạm hay gục) thì không còn bị cuốn
  ctx.tow.attachedId = null; // thoát hoặc thất bại thì buồng nằm lại
  Object.assign(ctx.trip, { state: outcome, exitKind });
  Object.assign(ctx.player, {
    vx: 0, vz: 0, forceX: 0, forceZ: 0, dashing: false, invulnerable: false, hold: null, prompt: null,
    mode: outcome === 'extracted' ? 'exited' : outcome,
  });
  ctx.events.emit('trip:end', { state: outcome, exitKind });
}

// Rìa đổi về tường lúc đang ở ngoài: đưa về chỗ trống gần nhất trong map, đứng yên. Buồng đang kéo đi theo.
function backInside(ctx) {
  const me = ctx.player;
  if (penetration(ctx.map, me.x, me.z, me.radius) <= 0) return;
  const b = ctx.map.bounds;
  let at = {
    x: Math.max(b.minX + me.radius, Math.min(b.maxX - me.radius, me.x)),
    z: Math.max(b.minZ + me.radius, Math.min(b.maxZ - me.radius, me.z)),
  };
  if (penetration(ctx.map, at.x, at.z, me.radius) > 0) at = nearestFree(ctx.map, at.x, at.z, me.radius) ?? at;
  const state = states.get(ctx);
  cancelHold(ctx, state, 'teleport');
  stopMotion(state);
  Object.assign(me, { x: at.x, z: at.z, vx: 0, vz: 0, forceX: 0, forceZ: 0, hold: null });
}

// Kết thúc chuyến đang bay trước khi làm lại, để Dev 4 vẫn ghi được số đo.
function restart(ctx) {
  const state = states.get(ctx);
  if (ctx.trip?.state === 'flying') finish(ctx, state, 'quit', 'quit');
  reset(ctx);
}

export function init(ctx) {
  states.set(ctx, freshState());
  const missing = missingOptional(ctx.params);
  if (missing.length) console.warn('player: thiếu khóa, tính năng liên quan tắt: ' + missing.join(', '));
  ctx.events.on('hazard:hit', (hit) => {
    if (ctx.trip.state === 'flying') states.get(ctx).hits.push(hit);
  });
  ctx.events.on('creature:hit', (hit) => {
    if (ctx.game && ctx.trip.state === 'flying') states.get(ctx).hits.push({ ...hit, creature: true });
  });
  ctx.events.on('gear:shot', (shot) => { states.get(ctx).shot = shot; });
  ctx.events.on('trip:reset', () => restart(ctx));
  ctx.events.on('map:loaded', () => restart(ctx));
  ctx.events.on('player:teleport', ({ x, z }) => {
    const state = states.get(ctx);
    cancelHold(ctx, state, 'teleport');
    stopMotion(state);
    xoaRia(ctx); // chỗ vừa bước ra không còn đúng sau khi dịch chuyển
    state.stunTicks = 0;
    state.hitStunTicks = 0;
    ctx.tow.attachedId = null; // dịch chuyển của công cụ thử thì không lôi buồng theo
    Object.assign(ctx.player, { x, z, vx: 0, vz: 0 });
  });
  ctx.events.on('scene:changed', (to) => enterScene(ctx, to));
  ctx.events.on('rim:set', ({ mode } = {}) => { if (mode === 'wall') { xoaRia(ctx); backInside(ctx); } }); // map đổi trước vì init trước
  reset(ctx);
}

function hazardList(ctx) {
  return Array.isArray(ctx.hazards) ? ctx.hazards : ctx.hazards?.list || [];
}

function aimDirection(ctx) {
  const input = ctx.input || {};
  const me = ctx.player;
  if (!input.aimActive) return null;
  const dx = input.aimX - me.x;
  const dz = input.aimZ - me.z;
  const len = Math.hypot(dx, dz);
  return len > 1e-6 ? { x: dx / len, z: dz / len } : null;
}

function turnFace(me, want, turnSpeed, dt) {
  if (!want) return;
  const from = Math.atan2(me.faceZ, me.faceX);
  let diff = Math.atan2(want.z, want.x) - from;
  diff = Math.atan2(Math.sin(diff), Math.cos(diff));
  const max = turnSpeed > 0 ? ((turnSpeed * Math.PI) / 180) * dt : Math.PI;
  const a = from + Math.max(-max, Math.min(max, diff));
  me.faceX = Math.cos(a);
  me.faceZ = Math.sin(a);
}

// Bắn thì bị đẩy ngược lại (đợt 26, phần E, RecoilProfile.csv): cộng vào vận tốc của người, độ hãm đang có tự kéo về.
// Đang giữ phím bay thì đẩy nhẹ hơn. Đứng sát hazard mà lùi vào thì bỏ.
function giatLui(ctx, state, p, moving) {
  const { shot } = state;
  state.shot = null;
  const so = shot && ctx.c1?.RecoilProfile?.find((r) => r.RecoilProfileID === shot.id);
  if (!so || state.dashTicks) return;
  const v = so.PushSpeed * (moving ? so.MovingFactor : 1);
  const xa = (v * v) / (2 * p.decel);
  const me = ctx.player;
  for (const h of hazardList(ctx)) {
    if (h.startX === undefined) continue;
    const sau = stripDistance(h, me.x - shot.dirX * xa, me.z - shot.dirZ * xa) - p.radius;
    if (sau < so.HazardMargin && sau < stripDistance(h, me.x, me.z) - p.radius) return;
  }
  state.self = { x: state.self.x - shot.dirX * v, z: state.self.z - shot.dirZ * v };
}

// Bước 3: vận tốc, di chuyển, va chạm.
function move(ctx, state, p, dt, stunned) {
  const me = ctx.player;
  const input = ctx.input || {};
  // Đang bị cuốn ở rìa thì phím bay yếu đi (GD-095), Dash không đổi vì chỉ lấy hướng của phím. rimFlow là của bước trước.
  const hamRia = ctx.rimFlow?.active ? ctx.map?.rim?.inputFactor ?? 1 : 1;
  const keys = stunned ? ZERO() : { x: (input.moveX || 0) * hamRia, z: (input.moveZ || 0) * hamRia };
  const moving = Math.hypot(keys.x, keys.z) > 1e-6;
  // Bình thường quay mặt theo hướng bay, đứng yên thì giữ hướng cũ. Đang dùng trang bị mới quay về con trỏ.
  // Hướng bắn đọc thẳng con trỏ ở gear nên không đổi theo thân.
  const using = input.fire || input.fireHeld || (ctx.gear?.beam && ctx.gear.beam.state !== 'idle');
  state.aimTicks = using ? Math.round(AIM_HOLD / dt) : Math.max(0, state.aimTicks - 1);
  const aim = state.aimTicks ? aimDirection(ctx) : null;
  me.aiming = !!aim;
  turnFace(me, aim || (moving ? clampLength(keys, 1) : null), p.turnSpeed, dt);

  giatLui(ctx, state, p, moving);

  // Dash: Oxy phải lớn hơn chi phí, hồi tính từ đầu cú Dash.
  let dashCost = 0;
  const noDash = !!ctx.tow.attachedId && !p.towDash;
  if (input.dash && !stunned && !noDash && !state.dashTicks && !state.cooldownTicks && me.oxygen > p.dashCost) {
    const len = moving ? Math.hypot(keys.x, keys.z) : 1;
    const dir = moving ? { x: keys.x / len, z: keys.z / len } : { x: me.faceX, z: me.faceZ };
    state.dash = { x: dir.x * p.dashSpeed, z: dir.z * p.dashSpeed };
    state.dashTicks = Math.max(1, Math.round(p.dashDuration / dt));
    state.cooldownTicks = Math.round(p.dashCooldown / dt);
    state.invulnTicks = Math.round(p.dashInvuln / dt);
    dashCost = p.dashCost;
    ctx.events.emit('player:dash', {});
  } else if (input.dash && !stunned && !noDash && !state.dashTicks && !state.cooldownTicks) ctx.events.emit('player:dash-fail', {}); // thiếu Oxy, cho tiếng lướt hụt

  let selfAvg;
  if (state.dashTicks) {
    selfAvg = { ...state.dash };
  } else {
    // GD-172: buông phím bay là tự hãm, giảm tốc riêng. Choáng, giật súng, đang bị lực ngoài thì giữ Deceleration.
    if (moving || stunned) state.tha = state.ham = false;
    else if (state.coBay) {
      state.tha = true;
      state.ham = Math.hypot(state.self.x, state.self.z) >= TOC_HAM; // trôi chậm lúc buông thì không diễn
    }
    state.coBay = moving;
    const r = steer(state.self, keys, state.tha && !coLucNgoai(ctx, state) ? { ...p, decel: p.brake } : p, dt);
    state.self = r.end;
    if (!state.self.x && !state.self.z) state.tha = state.ham = false;
    selfAvg = r.avg;
  }

  // Lực ngoài: luồng (H03) bật ngay khi ở trong, cú đẩy (H01) giữ pushTime rồi tắt dần.
  const flowNow = ZERO();
  let inside = false;
  for (const h of hazardList(ctx)) {
    if (h.pushMode !== 'flow' || h.phase !== 'active' || stripDistance(h, me.x, me.z) >= p.radius) continue;
    flowNow.x += h.pushX;
    flowNow.z += h.pushZ;
    inside = true;
  }
  let flowAvg;
  if (inside) {
    state.flow = flowNow;
    flowAvg = flowNow;
  } else {
    const r = approach(state.flow, ZERO(), p.decel, dt);
    state.flow = r.end;
    flowAvg = r.avg;
  }
  let pushAvg;
  if (state.pushTicks) {
    state.pushTicks -= 1;
    pushAvg = { ...state.push };
  } else {
    const r = approach(state.push, ZERO(), p.decel, dt);
    state.push = r.end;
    pushAvg = r.avg;
  }
  // Rìa map mở: phần riêng, tự lên và tự tắt trong lucRia. Không trừ Oxy, không tính trúng đòn, Dash không chặn.
  state.rim = lucRia(ctx, dt); // đúng một lần mỗi bước, trước khi dời người
  const forceAvg = tongLuc(flowAvg, pushAvg, state.rim, p.forceCap);

  const disp = { x: (selfAvg.x + forceAvg.x) * dt, z: (selfAvg.z + forceAvg.z) * dt };
  const pos = { x: me.x, z: me.z };
  const touched = sweep(ctx.map, pos, disp, p.radius, p, [state.self, state.dash, state.flow, state.push, state.rim]);
  me.x = pos.x;
  me.z = pos.z;

  for (const id of touched) {
    if (!state.touching.has(id)) ctx.events.emit('player:collide', { solidId: id });
  }
  for (const id of state.touching) {
    if (isNear(ctx.map, id, me.x, me.z, p.radius + 0.02)) touched.add(id);
  }
  state.touching = touched;

  if (state.dashTicks && --state.dashTicks === 0) state.self = clampLength(state.dash, p.maxSpeed);

  // Kẹt trong địa hình quá lâu thì đẩy ra chỗ trống gần nhất.
  state.stuckTicks = penetration(ctx.map, me.x, me.z, p.radius) > 0.02 ? state.stuckTicks + 1 : 0;
  if (state.stuckTicks > Math.round(p.stuckTime / dt)) {
    const free = nearestFree(ctx.map, me.x, me.z, p.radius);
    if (free) { me.x = free.x; me.z = free.z; state.self = ZERO(); }
    state.stuckTicks = 0;
  }
  return dashCost;
}

function announce(ctx, state, p) {
  const me = ctx.player;
  for (const b of ctx.map.beacons || []) {
    if (b.active === false || ctx.trip.beaconsFound.includes(b.id) || Math.hypot(b.x - me.x, b.z - me.z) > p.discoverRadius) continue;
    ctx.trip.beaconsFound.push(b.id);
    ctx.events.emit('beacon:found', { beaconId: b.id });
  }
  const zone = khuTai(ctx.map, me.x, me.z)?.id ?? null;
  if (zone !== state.zone) {
    state.zone = zone;
    if (zone) ctx.events.emit('zone:enter', { id: zone });
  }
  const inCorridor = inRect(ctx.map.corridor, me.x, me.z);
  if (!inCorridor) state.leftCorridor = true; // nút về trạm chỉ bật sau khi đã rời Corridor một lần
  if (inCorridor !== state.inCorridor) {
    state.inCorridor = inCorridor;
    ctx.events.emit(inCorridor ? 'corridor:enter' : 'corridor:exit', { id: ctx.map.corridor.id ?? 'corridor' });
  }
}

// Đòn sinh vật: nhân hệ số Suit, khựng, đẩy. Miễn sát thương giữa hai đòn do creature tính: đòn đó tới đây
// với oxyLoss và stunTime bằng 0, chỉ còn đẩy.
function creatureHit(ctx, state, p, dt, hit) {
  if (hit.pushX || hit.pushZ) {
    state.push = { x: hit.pushX || 0, z: hit.pushZ || 0 };
    state.pushTicks = Math.round((hit.pushTime || 0) / dt);
  }
  if (!(hit.oxyLoss > 0) && !(hit.stunTime > 0)) return 0;
  const interrupt = hit.interrupt || {};
  // Đang giữ để về, hồi Oxy, lấy Cache hay kích nguồn thì trúng đòn nào cũng hỏng. Việc khác chỉ hỏng khi đòn ngắt tương tác.
  if (['recall', 'bottle', 'cache', 'socket'].includes(state.hold?.type) || interrupt.interaction) cancelHold(ctx, state, 'hit');
  if (interrupt.capture || interrupt.mining) ctx.events.emit('player:struck', { interrupt });
  if (hit.stunTime > 0) state.hitStunTicks = Math.max(state.hitStunTicks, Math.round(hit.stunTime / dt));
  if (state.dashTicks && hit.stunTime > 0) {
    state.dashTicks = 0;
    state.self = clampLength(state.dash, p.maxSpeed);
  }
  return (hit.oxyLoss || 0) * p.suitCombatMul;
}

// Bước 6: xét trúng. Trả về số Oxy mất vì hazard và sinh vật.
function takeHits(ctx, state, p, dt) {
  const me = ctx.player;
  let loss = 0;
  for (const hit of state.hits) {
    if (state.invulnTicks > 0) continue;
    if (hit.creature) { loss += creatureHit(ctx, state, p, dt, hit); continue; }
    const source = hazardList(ctx).find((h) => h.id === hit.id);
    if ((hit.pushMode ?? source?.pushMode) === 'flow') continue; // luồng chỉ đẩy, không tính là trúng đòn
    cancelHold(ctx, state, 'hit');
    loss += (hit.oxyLoss || 0) * p.suitHazardMul;
    if (hit.pushX || hit.pushZ) {
      state.push = { x: hit.pushX || 0, z: hit.pushZ || 0 };
      state.pushTicks = Math.round((hit.pushTime || 0) / dt);
    }
    if (hit.stunTime > 0) {
      state.stunTicks = Math.max(state.stunTicks, Math.round(hit.stunTime / dt));
      if (state.dashTicks) {
        state.dashTicks = 0;
        state.self = clampLength(state.dash, p.maxSpeed);
      }
    }
  }
  state.hits.length = 0;
  return loss;
}

function warn(ctx, state, p) {
  const me = ctx.player;
  for (const ratio of [p.warnLow, p.warnCritical, p.warnEmergency]) {
    const level = Math.round(ratio * 100);
    if (me.oxygen > ratio * me.oxygenMax + 1e-6) state.warned.delete(level);
    else if (!state.warned.has(level)) {
      state.warned.add(level);
      ctx.events.emit('oxygen:warning', { level });
    }
  }
}

// Trần lực ngoài chỉ áp cho luồng và cú đẩy. Lực rìa đi riêng: đang ở rìa thì nó phải thắng (Lead 2026-12-24: đẩy mạnh vào trong).
function tongLuc(flow, push, rim, cap) {
  const f = clampLength({ x: flow.x + push.x, z: flow.z + push.z }, cap);
  return { x: f.x + rim.x, z: f.z + rim.z };
}

function publish(ctx, state, p, dt, reeling) {
  const me = ctx.player;
  const force = tongLuc(state.flow, state.push, state.rim, p.forceCap);
  const self = state.dashTicks ? state.dash : state.self;
  Object.assign(me, {
    vx: self.x + force.x,
    vz: self.z + force.z,
    forceX: force.x,
    forceZ: force.z,
    dashing: state.dashTicks > 0,
    dashCooldown: state.cooldownTicks * dt,
    // Nghĩa là "bước kế tiếp còn miễn hại": Dev 3 xét trúng ở bước sau, trước khi player chạy.
    invulnerable: state.invulnTicks > 1,
    stunTime: state.stunTicks * dt,
    hitStun: state.hitStunTicks * dt,
    bottleLeft: Math.max(0, p.bottleCapRatio * me.oxygenMax - state.bottleHealed), // HUD-15: còn hồi được bao nhiêu
    hold: state.hold ? { type: state.hold.type, targetId: state.hold.targetId, progress: state.hold.ticks / state.hold.duration } : null,
  });
  me.mode = reeling || state.stunTicks || state.hitStunTicks ? 'stunned'
    : state.dashTicks ? 'dashing'
      : state.hold ? 'holding'
        : state.ham && !coLucNgoai(ctx, state) ? 'braking' : 'flying'; // đang bị lực ngoài đưa đi thì không diễn hãm
}

export function step(ctx, dt) {
  const state = states.get(ctx);
  const trip = ctx.trip;
  if (trip.state === 'ready') {
    trip.state = 'flying';
    ctx.events.emit('trip:start', {});
    troiLen(ctx);
  }
  if (trip.state !== 'flying') return;

  const p = loadParams(ctx.params);
  const me = ctx.player;
  me.radius = p.radius;
  me.oxygenMax = p.oxyMax;
  me.oxygen = Math.min(me.oxygen, p.oxyMax);
  trip.steps += 1;
  trip.time = trip.steps * dt;

  if (state.cooldownTicks) state.cooldownTicks -= 1;
  if (state.invulnTicks) state.invulnTicks -= 1;
  const stunned = state.stunTicks > 0;
  if (stunned) state.stunTicks -= 1;
  const reeling = stunned || state.hitStunTicks > 0; // mất điều khiển bay, khác Choáng ở chỗ không hủy việc đang giữ
  if (state.hitStunTicks) state.hitStunTicks -= 1;

  // Đang kéo thì bay chậm lại.
  const flight = ctx.tow.attachedId ? { ...p, maxSpeed: p.maxSpeed * p.towSpeed } : p;
  const dashCost = move(ctx, state, flight, dt, reeling);
  dragPod(ctx, p);
  announce(ctx, state, p);
  checkHoldRange(ctx, state, p);

  const exit = updateInteract(ctx, state, p, dt, stunned);
  if (exit) {
    state.hits.length = 0;
    finish(ctx, state, 'extracted', exit);
    return;
  }

  const hazardLoss = takeHits(ctx, state, p, dt);

  me.oxygen -= p.oxyDrain * heSoHao(ctx) * dt + dashCost + hazardLoss;
  if (me.oxygen <= 1e-6) me.oxygen = 0;
  warn(ctx, state, p);
  publish(ctx, state, p, dt, reeling);
  if (me.oxygen === 0) finish(ctx, state, 'failed', 'oxygen');
}
