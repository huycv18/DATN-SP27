// Chủ của ctx.hazards. Cập nhật pha mỗi bước rồi phát hazard:hit, Dev 2 áp vào người chơi.
import { loadMapData } from '../map/load.mjs';
import { readParam } from '../map/params.mjs';
import { DT } from '../core/loop.mjs';
import { timedState, driftState, stripDistance } from './phase.mjs';

export const HAZARD_MODES = ['map', 'all', 'off'];

const OVER = new Set(['extracted', 'failed', 'quit']);
const states = new WeakMap();

// 'all' chỉ bật một phương án cho mỗi marker, ưu tiên phương án map đã chọn.
function sitesFor(map, mode) {
  if (mode === 'off') return [];
  if (mode === 'map') return map.hazardSites.filter((s) => s.byMap);
  return map.hazardSites.filter((s) => {
    const same = map.hazardSites.filter((o) => o.markerId === s.markerId);
    return s === (same.find((o) => o.byMap) ?? same[0]);
  });
}

// Luật 66c: Scrapmaw siết lõi hút hết điện, hai cáp Khoang máy nghỉ từ pha 1 tới khi trận reset. Hạ boss rồi thì tắt luôn.
const matDien = (ctx, profileId) => profileId === 'H02' && ctx.map.scene === 'cinder'
  && (ctx.game?.flags?.bossDown === true || ['p1', 'transition', 'p2', 'dead'].includes(ctx.boss?.state));

function rebuild(ctx, st) {
  st.entries = sitesFor(ctx.map, st.mode).map((site) => ({
    site, item: { id: site.id }, inside: false, cycle: null, hits: 0, lastHit: -Infinity,
  }));
  ctx.hazards = st.entries.map((e) => e.item);
}

function reset(ctx, st, dt) {
  st.n = 0;
  rebuild(ctx, st);
  for (const e of st.entries) update(ctx, st, e, dt);
}

function update(ctx, st, e, dt) {
  const { site, item } = e;
  const id = site.profileId;
  const { profile, motion } = st.profiles.get(id);
  const p = (field) => readParam(ctx, 'HazardProfile', field, id, profile[field]);
  const m = (field) => readParam(ctx, 'HazardMotion', field, id, motion[field]);
  const dx = site.endX - site.startX;
  const dz = site.endZ - site.startZ;
  const length = Math.hypot(dx, dz);
  const ux = dx / length;
  const uz = dz / length;
  const drift = motion.LoopMode !== 'Timed';
  const push = m('PushSpeed');
  // Nhịp chỉnh được bằng Cooldown hoặc CyclePeriod. CyclePeriod đã đổi so với JSON thì theo CyclePeriod.
  const cycle = drift ? null : m('CyclePeriod');
  const rest = cycle !== null && cycle !== motion.CyclePeriod ? Math.max(0, cycle - p('ActiveDuration')) : p('Cooldown');
  const common = { telegraph: p('TelegraphDuration'), rest, offset: site.phaseOffset };
  const s = drift
    ? driftState({ ...common, length, speed: m('MoveSpeed') }, st.n, dt)
    : timedState({ ...common, active: p('ActiveDuration') }, st.n, dt);

  if (s.cycle !== e.cycle) { e.cycle = s.cycle; e.hits = 0; }
  const off = matDien(ctx, id);
  Object.assign(item, {
    id: site.id,
    type: id,
    kind: profile.HazardType,
    phase: off ? 'idle' : s.phase,
    off,
    shape: drift ? 'circle' : 'line',
    x: drift ? site.startX + ux * s.along : (site.startX + site.endX) / 2,
    z: drift ? site.startZ + uz * s.along : (site.startZ + site.endZ) / 2,
    startX: site.startX, startZ: site.startZ, endX: site.endX, endZ: site.endZ,
    vx: drift && s.phase === 'active' ? ux * m('MoveSpeed') : 0,
    vz: drift && s.phase === 'active' ? uz * m('MoveSpeed') : 0,
    radius: drift ? p('Radius') : 0,
    width: drift ? 0 : p('Width'),
    telegraph: common.telegraph,
    respawnIn: drift ? s.respawnIn : null,
    pushMode: profile.HazardType === 'Vent' ? 'flow' : 'hit',
    pushX: ux * push,
    pushZ: uz * push,
    oxyLoss: p('OxyDamage'),
    stunTime: m('StunDuration'),
    hitKey: `${site.id}#${e.cycle}.${e.hits}`,
    inside: e.inside,
  });
}

function check(ctx, st, e, dt) {
  const { item } = e;
  const player = ctx.player;
  const wasInside = e.inside;
  e.inside = false;
  if (player && item.phase === 'active') {
    const r = player.radius ?? st.bodyRadius;
    const distance = item.shape === 'circle'
      ? Math.hypot(player.x - item.x, player.z - item.z) - item.radius
      : stripDistance(item, player.x, player.z);
    e.inside = distance < r;
  }
  item.inside = e.inside;
  if (!e.inside || OVER.has(ctx.trip?.state)) return;

  const id = e.site.profileId;
  const { profile, motion } = st.profiles.get(id);
  const interval = readParam(ctx, 'HazardProfile', 'HitInterval', id, profile.HitInterval) ?? 0;
  const perCycle = readParam(ctx, 'HazardMotion', 'MaxHitsPerActivation', id, motion.MaxHitsPerActivation);
  const flow = item.pushMode === 'flow';
  if (flow) {
    if (wasInside) return; // luồng chỉ đếm lúc bước vào
  } else if (player.invulnerable) {
    return;
  }
  if (perCycle !== null && perCycle !== undefined) {
    if (e.hits >= perCycle) return;
  } else if ((st.n - e.lastHit) < Math.round(interval / dt)) {
    return;
  }
  e.lastHit = st.n;
  // Mảnh trôi đẩy từ tâm ra người chơi, trùng tâm thì đẩy theo hướng trôi. item.pushX, pushZ là hướng trôi.
  let { pushX, pushZ } = item;
  if (item.shape === 'circle') {
    const dx = player.x - item.x;
    const dz = player.z - item.z;
    const distance = Math.hypot(dx, dz);
    if (distance > 1e-6) {
      const speed = Math.hypot(pushX, pushZ);
      pushX = (dx / distance) * speed;
      pushZ = (dz / distance) * speed;
    }
  }
  const hitKey = item.hitKey;
  e.hits++;
  ctx.events.emit('hazard:hit', {
    id: item.id,
    type: item.type,
    hitKey,
    pushMode: item.pushMode,
    oxyLoss: item.oxyLoss,
    pushX: flow ? 0 : pushX,
    pushZ: flow ? 0 : pushZ,
    pushTime: flow || (pushX === 0 && pushZ === 0) ? 0
      : readParam(ctx, 'HazardMotion', 'PushDuration', id, motion.PushDuration ?? 0),
    stunTime: item.stunTime,
  });
}

export function init(ctx) {
  const db = loadMapData(ctx.data);
  const st = {
    n: 0,
    mode: HAZARD_MODES.includes(ctx.debug?.hazardMode) ? ctx.debug.hazardMode : 'map',
    bodyRadius: db.PlayerExtra[0].BodyRadius,
    profiles: new Map(db.HazardProfile.map((profile) => [profile.HazardProfileID, {
      profile, motion: db.HazardMotion.find((m) => m.HazardProfileID === profile.HazardProfileID),
    }])),
    entries: [],
    seen: ctx.debug?.hazardMode, // lần cuối đọc công tắc của Dev 4
  };
  states.set(ctx, st);
  reset(ctx, st, DT);
  ctx.events.on('trip:reset', () => reset(ctx, st, DT));
  ctx.events.on('map:loaded', () => reset(ctx, st, DT));
  // Đổi cảnh: danh sách theo cảnh mới, số bước chạy tiếp.
  ctx.events.on('scene:changed', () => {
    rebuild(ctx, st);
    for (const e of st.entries) update(ctx, st, e, DT);
  });
  ctx.events.on('params:changed', ({ key, to } = {}) => {
    if (key === 'debug.hazardMode') setMode(ctx, st, to);
  });
}

function setMode(ctx, st, mode) {
  if (!HAZARD_MODES.includes(mode) || mode === st.mode) return;
  st.mode = mode;
  rebuild(ctx, st);
  for (const e of st.entries) update(ctx, st, e, DT);
}

export function step(ctx, dt) {
  const st = states.get(ctx);
  // Công tắc ở ctx.debug.hazardMode. Chỉ theo khi nó đổi, để không đè lệnh vừa nhận qua params:changed.
  if (ctx.debug?.hazardMode !== st.seen) {
    st.seen = ctx.debug?.hazardMode;
    setMode(ctx, st, st.seen);
  }
  st.n++;
  for (const e of st.entries) {
    update(ctx, st, e, dt);
    check(ctx, st, e, dt);
  }
}
