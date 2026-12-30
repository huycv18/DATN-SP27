// Trang bị, bắn, bắt, khai thác, Cargo (Dev 2). Chỉ chạy khi ctx.game khác null.
// Chạy trước creature và player trong một bước, nên dùng vị trí người ở cuối bước trước.
import { SO_TAM, TETHER, STASIS, RIFLE, BOSS_SPECIES, TOOL_NAMES } from './so-tam.mjs';
import { weaponStats, miningStats, captureProfile, stasisProfile, num, yes } from './c1.mjs';
import { emptyCargo, addStack, takeStack, addSpecimen, takeSpecimen, addDrop, troiDrops, recount } from './cargo.mjs';
import { rayCircle, chamThan, blocked, chanO } from './geometry.mjs';
import { chanPhao, mucTieu, hocBan } from './phao.mjs';
import { toolReason, handRule } from './nguon.mjs';
import { SCREEN_W, SCREEN_H, PX_U } from '../core/camera.mjs';
import { mayManCham } from '../data/cai-dat.mjs';

const states = new WeakMap();
const fresh = () => ({ cooldown: {}, beam: null, mine: { nodeId: null, ticks: 0 }, noticeTicks: 0, dropSeq: 0, uidSeq: 0, dt: 1 / 50 });

const creature = (ctx, id) => (ctx.creatures || []).find((c) => c.id === id) || null;
const usable = (ctx) => !!ctx.game && !!ctx.gear && ctx.trip?.state === 'flying';

function note(ctx, state, text) {
  if (ctx.gear.notice !== text) ctx.events.emit('gear:note', { text }); // dòng báo mới hiện, không phải mỗi bước
  ctx.gear.notice = text;
  state.noticeTicks = Math.round(SO_TAM.noticeSeconds / state.dt);
}

// HUD-20 (GIAO-DIEN.md): kind là captured, escaped, dead, immune. tick là số bước của gear lúc xảy ra.
function feed(ctx, kind, c, extra) {
  const list = ctx.gear.feedback.filter((f) => f.kind !== kind || f.id !== c.id);
  list.push({ kind, id: c.id, speciesId: c.speciesId, x: c.x, z: c.z, star: 0, kg: c.kg ?? 0, tick: ctx.gear.tick, ...extra });
  ctx.gear.feedback = list;
}

// Mất con đang giữ mà nó còn sống.
function escape(ctx, state) {
  const c = state.beam && creature(ctx, state.beam.id);
  if (c && c.hp > 0) { feed(ctx, 'escaped', c); ctx.events.emit('gear:tether-break', {}); }
  endBeam(ctx, state);
}

function reset(ctx, state) {
  Object.assign(state, fresh(), { dt: state.dt });
  const loadout = ctx.game.loadout || [];
  const slots = [TETHER, loadout[1] ?? null, loadout[2] ?? null, loadout[3] ?? null]; // ô 1 luôn là Tether
  const ammo = {};
  for (const id of slots) {
    const cap = id ? num(weaponStats(ctx, id)?.AmmoCapacity) : null;
    if (cap !== null) ammo[id] = cap; // nạp đầy đầu chuyến
  }
  ctx.gear = { slots, active: 0, cooldown: 0, ammo, beam: { state: 'idle', targetId: null, progress: 0, grace: 0, graceMax: 0 }, mining: { nodeId: null }, dich: null, notice: null, feedback: [], tick: 0 };
  ctx.gear.phao = chanPhao(ctx);
  ctx.drops = (ctx.roiDauChuyen ?? []).map((d) => ({ ...d, id: `drop:${++state.dropSeq}`, troi: 0 }));
  emptyCargo(ctx, ctx.params['CargoStats.CapacityKg'] ?? Infinity);
}

function endBeam(ctx, state) {
  if (!state.beam) return;
  const { id } = state.beam;
  state.beam = null;
  ctx.events.emit('creature:held', { id, held: false });
}

function specimen(state, c, live, star) {
  state.uidSeq += 1;
  return { uid: `mau:${state.uidSeq}`, speciesId: c.speciesId, live, star, kg: c.kg };
}

// Bắt được: mẫu sống vào Cargo, không đủ chỗ thì trôi tại chỗ.
function capture(ctx, state, c) {
  const ratio = c.hp / c.maxHp;
  const star = ratio >= SO_TAM.starThree - 1e-9 ? 3 : ratio >= SO_TAM.starTwo - 1e-9 ? 2 : 1;
  const got = specimen(state, c, true, star);
  const { x, z, id } = c;
  if (!addSpecimen(ctx, got)) {
    addDrop(ctx, state, x, z, { specimen: got });
    note(ctx, state, 'đầy kg');
  }
  feed(ctx, 'captured', c, { star });
  ctx.events.emit('creature:captured', { id });
}

export function handCapture(ctx, id) {
  const state = states.get(ctx);
  const c = creature(ctx, id);
  if (!handRule(ctx, c)) return;
  if (state.beam?.id === id) state.beam = null;
  capture(ctx, state, c);
}

// Con trỏ chỉ một điểm trên sàn, còn xúc tu và tấm neo của Scrapmaw vẽ cao hơn sàn: chỉ vào hình thì tia bay vọt qua.
// Con trỏ đang nằm trên hình thì trả điểm dưới sàn của đúng chỗ đó. Scrapmaw pha 2 thì chuột trên hình thân tính là tâm thân (luật 66d).
export function chiXucTu(ctx) {
  const { aimX: x, aimZ: z } = ctx.input;
  const cam = ctx.camera;
  const b = ctx.boss;
  if (cam && b?.state === 'p2' && ctx.input.chuot) {
    const [s, t] = [cam.toScreen(x, z), cam.toScreen(b.x, b.z)];
    const { ban, nang } = SO_TAM.hinhThan;
    const k = PX_U * cam.scale();
    if (Math.hypot(s.x - t.x, s.y - t.y + nang * k) <= ban * k) return { x: b.x, z: b.z };
  }
  for (const c of cam && b ? ctx.creatures ?? [] : []) {
    if (!c.den) continue;
    const s = cam.toScreen(x, z);
    for (const h of SO_TAM.caoXucTu) {
      const q = cam.toWorld(s.x, s.y + s.y - cam.toScreen(x, z, h).y);
      const [dx, dz] = [c.den.x - c.x, c.den.z - c.z];
      const k = Math.max(0, Math.min(1, ((q.x - c.x) * dx + (q.z - c.z) * dz) / (dx * dx + dz * dz)));
      if (Math.hypot(q.x - c.x - dx * k, q.z - c.z - dz * k) <= c.radius + SO_TAM.noiXucTu) return { x: c.x + dx * k, z: c.z + dz * k };
    }
  }
  return { x, z };
}

function aim(ctx) {
  const me = ctx.player;
  const input = ctx.input;
  if (input.aimActive) {
    const d = chiXucTu(ctx);
    const len = Math.hypot(d.x - me.x, d.z - me.z);
    if (len > 1e-6) return { x: (d.x - me.x) / len, z: (d.z - me.z) / len };
  }
  return { x: me.faceX, z: me.faceZ };
}

const bodyOf = (c) => c.hitRadius ?? c.radius; // thân trúng đạn, khác bán kính va chạm

// Điểm chân có nằm trong khung hình của người bắn không (combat-driftlife.md 37c).
const trongKhung = (ctx, c) => { const p = ctx.camera?.toScreen(c.x, c.z); return !p || (p.x >= 0 && p.x <= SCREEN_W && p.y >= 0 && p.y <= SCREEN_H); };

// Con vật đầu tiên trên đường ngắm, trong tầm và không bị vật cản chắn. chiThay: bỏ qua con chưa vào khung hình.
function firstHit(ctx, range, chiThay = false) {
  const me = ctx.player;
  const u = aim(ctx);
  let best = null;
  let bestT = range;
  for (const c of mucTieu(ctx)) {
    if (c.hp <= 0 || (chiThay && !trongKhung(ctx, c))) continue;
    const t = chamThan(c, me.x, me.z, u.x, u.z);
    if (t !== null && t <= bestT) { best = c; bestT = t; }
  }
  return best && !blocked(ctx.map, me.x, me.z, u.x, u.z, bestT) ? best : null;
}

// Xúc tu dài, chân neo ở sát vách: dấu đích xét chỗ đường ngắm chạm vào nó. Con khác thì xét điểm chân, lấy lúc vẽ.
function choNgam(ctx, c) {
  if (!c.den) return null;
  const [me, u] = [ctx.player, aim(ctx)];
  const t = chamThan(c, me.x, me.z, u.x, u.z);
  return { x: me.x + u.x * t, z: me.z + u.z * t };
}

function damage(ctx, state, id, amount, source) {
  const target = creature(ctx, id);
  if (target?.speciesId === BOSS_SPECIES && target.part === 'body' && !ctx.boss?.exposed) note(ctx, state, ctx.boss?.state === 'p2' ? 'vỏ cứng, chờ lõi lộ ra' : 'vỏ cứng, phá xúc tu trước');
  if (target?.part === 'anchor' && source !== TETHER) note(ctx, state, 'xúc tu chỉ đứt bằng Plasma Tether');
  ctx.events.emit('creature:damage', { id, amount, source }); // Dev 3 trừ HP ngay
  const c = creature(ctx, id);
  if (target?.part === 'anchor' && !c) {
    const con = ctx.creatures.filter((v) => v.part === 'anchor').length;
    note(ctx, state, con ? `đứt xúc tu, còn ${con}` : 'đứt hết xúc tu, chờ lõi lộ ra');
  }
  return c && c.hp > 0 ? c : null;
}

// Xét bắt đúng thứ tự: loài, cấp Tether, ngưỡng HP, rồi sức bắt so với kháng.
function captureReason(ctx, c, stats) {
  const profile = captureProfile(ctx, c.speciesId);
  if (!profile) return 'không bắt được';
  if (Number(stats.CaptureTier) < Number(profile.MinCaptureTier)) return `cần Tether cấp ${profile.MinCaptureTier}`;
  const ratio = c.hp / c.maxHp;
  if (ratio > Number(profile.MaxCaptureHPRatio) + 1e-9) return 'chưa đủ yếu';
  const floor = Number(profile.ResistanceAtZeroHP);
  const resistance = Number(profile.CaptureResistance) * (floor + (1 - floor) * ratio);
  return Number(stats.CapturePower) + 1e-9 >= resistance ? null : 'chưa đủ yếu';
}

// Báo một phát vừa bắn cho phần giật lùi (player) và phần hình. hitId null là bắn trượt.
function baoBan(ctx, id, hit) {
  const u = aim(ctx);
  ctx.events.emit('gear:shot', { id, dirX: u.x, dirZ: u.z, hitId: hit?.id ?? null });
}

function fireTether(ctx, state, stats, hit) {
  if (!state.beam) baoBan(ctx, TETHER, hit); // đang giữ luồng thì không giật theo nhịp 0,8 giây
  if (state.beam && state.beam.id !== hit?.id) escape(ctx, state);
  if (!hit) return;
  const c = damage(ctx, state, hit.id, Number(stats.DamagePerHit), TETHER);
  if (!c) { endBeam(ctx, state); return; } // HP về 0 thì chết, mẫu chết rơi qua creature:died
  if (c.speciesId === BOSS_SPECIES) { endBeam(ctx, state); return; } // thủ lĩnh và neo chỉ bắn phá, không bắt
  const reason = captureReason(ctx, c, stats);
  if (reason) {
    endBeam(ctx, state);
    note(ctx, state, reason);
    if (reason !== 'chưa đủ yếu') feed(ctx, 'immune', c, { by: 'tether' });
    ctx.events.emit('gear:tether-miss', {});
    return;
  }
  if (state.beam) return; // phát mới trên con đang giữ: giữ tiến độ
  const profile = captureProfile(ctx, c.speciesId);
  const graceMax = Number(profile.GracePeriod);
  state.beam = { id: c.id, progress: 0, grace: graceMax, graceMax, stable: 0, state: 'holding' };
  ctx.events.emit('creature:held', { id: c.id, held: true });
}

function updateBeam(ctx, state, dt, stunned) {
  const beam = state.beam;
  if (!beam) return;
  const c = creature(ctx, beam.id);
  if (!c || c.hp <= 0) { endBeam(ctx, state); return; }
  const profile = captureProfile(ctx, c.speciesId);
  const stats = weaponStats(ctx, TETHER);
  const me = ctx.player;
  const dx = c.x - me.x;
  const dz = c.z - me.z;
  const dist = Math.hypot(dx, dz);
  const u = aim(ctx);
  const off = dist > 1e-6 ? (Math.acos(Math.max(-1, Math.min(1, (u.x * dx + u.z * dz) / dist))) * 180) / Math.PI : 0;
  // Đứng sát thì thân con vật chiếm góc rộng hơn ngưỡng: tia còn chạm thân là còn đang ngắm.
  const bodyAngle = dist > bodyOf(c) ? (Math.asin(bodyOf(c) / dist) * 180) / Math.PI : 90;
  const valid = !stunned && ctx.input.fireHeld && ctx.gear.slots[ctx.gear.active] === TETHER
    && dist <= Number(profile.CaptureRange) + 1e-9 && off <= Math.max(Number(profile.TrackingAngleTolerance), bodyAngle) + 1e-9
    && !(dist > 1e-6 && blocked(ctx.map, me.x, me.z, dx / dist, dz / dist, dist - bodyOf(c)));
  if (valid) {
    const seconds = Number(profile.CaptureDuration) * num(stats.CaptureDurationMultiplier, 1);
    beam.progress += dt / seconds;
    beam.stable += dt;
    if (beam.stable >= Number(profile.GraceRecoveryTime) - 1e-9) beam.grace = Number(profile.GracePeriod);
    beam.state = 'holding';
  } else {
    beam.stable = 0;
    beam.grace -= dt;
    beam.state = 'slipping';
    if (beam.grace <= 1e-9) { escape(ctx, state); return; } // con vật thoát, HP đã mất giữ nguyên
  }
  if (beam.progress >= 1 - 1e-9) {
    state.beam = null;
    capture(ctx, state, c);
  }
}

// Trừ một viên. Hết đạn thì báo và không bắn.
function spend(ctx, state, id) {
  if (ctx.gear.ammo[id] === undefined) return true;
  if (ctx.gear.ammo[id] <= 0) {
    if (ctx.input.fire) note(ctx, state, 'hết đạn');
    return false;
  }
  ctx.gear.ammo[id] -= 1;
  return true;
}

function mine(ctx, state, id, dt) {
  const stats = miningStats(ctx, id);
  const me = ctx.player;
  const u = aim(ctx);
  let node = null;
  let bestT = Number(stats.MiningRange);
  for (const n of ctx.map.nodes || []) {
    if (n.done || n.kind !== 'Node' || ctx.trip.nodesDone.some((d) => d.markerId === n.id)) continue;
    const t = rayCircle(me.x, me.z, u.x, u.z, n.x, n.z, SO_TAM.nodeRadius);
    if (t !== null && t <= bestT) { node = n; bestT = t; }
  }
  const reason = node && toolReason(ctx, node, id);
  if (reason && ctx.input.fire) note(ctx, state, reason);
  if (!node || reason) {
    state.mine = { nodeId: null, ticks: 0 };
    if (reason && !ctx.gear.notice) note(ctx, state, reason); // qua note() để dòng luôn có hạn tắt
    return;
  }
  if (state.mine.nodeId !== node.id) state.mine = { nodeId: node.id, ticks: 0 };
  state.mine.ticks += 1;
  if (state.mine.ticks >= Math.round(Number(stats.MiningHitInterval) / dt)) {
    state.mine.ticks = 0;
    ctx.events.emit('node:damage', { nodeId: node.id, amount: Number(stats.MiningDamage) }); // Dev 3 trừ độ bền
  }
}

// Phát bắn của trang bị đang cầm. Súng mỗi lần nhấn một phát, dụng cụ giữ để chạy.
function use(ctx, state, id, dt, hit) {
  const input = ctx.input;
  if (TOOL_NAMES[id]) {
    if (input.fireHeld) mine(ctx, state, id, dt);
    else state.mine = { nodeId: null, ticks: 0 };
    return;
  }
  state.mine = { nodeId: null, ticks: 0 };
  const stats = id && weaponStats(ctx, id);
  // Giữ chuột trên Scrapmaw thì Tether bắn tiếp theo nhịp: ở đây không có con nào để giữ luồng, bắt bấm từng phát là tưởng súng hỏng.
  const ban = input.fire || (id === TETHER && input.fireHeld && !state.beam && hit?.speciesId === BOSS_SPECIES);
  if (!ban || !stats || state.cooldown[id] > 0 || !spend(ctx, state, id)) return;
  state.cooldown[id] = Math.round(Number(stats.FireInterval) / dt);
  if (hit) hocBan(ctx, hit);
  if (hit?.phao) { if (state.beam) escape(ctx, state); baoBan(ctx, id, hit); return; } // phao chỉ vỡ, không bắt không mất máu
  if (id === TETHER) { fireTether(ctx, state, stats, hit); return; }
  baoBan(ctx, id, hit);
  if (!hit) return;
  if (id === RIFLE) { damage(ctx, state, hit.id, Number(stats.DamagePerHit), RIFLE); return; }
  if (id === STASIS) {
    const profile = stasisProfile(ctx, hit.speciesId);
    if (!profile || yes(profile.StasisImmune)) {
      note(ctx, state, 'không tê liệt được');
      if (hit.speciesId !== BOSS_SPECIES) feed(ctx, 'immune', hit, { by: 'stasis' });
      return;
    }
    ctx.events.emit('creature:stasis', { id: hit.id, seconds: Number(stats.StasisDuration) }); // Dev 3 nhân hệ số loài
  }
}

// GD-209: vạch ngắm cho render/ngam.mjs. Trúng hay không là chính con `hit` mà phát bắn dùng.
function vachNgam(ctx, state, id, stats, hit, chiThay, stunned) {
  if (!stats || !ctx.input.aimActive || state.beam || stunned) return null;
  const me = ctx.player;
  const u = aim(ctx);
  const tam = Number(stats.EffectiveRange);
  const hoi = state.cooldown[id] > 0;
  const het = ctx.gear.ammo[id] === 0;
  const con = (c) => ({ id: c.id, r: c.radius, ...(choNgam(ctx, c) ?? { x: c.x, z: c.z }) });
  if (hit && !het) return { kieu: 'trung', ux: u.x, uz: u.z, hoi, ...con(hit) };
  if (ctx.input.chuot) return null; // máy tính chỉ cần bốn ngàm lúc trúng
  const vach = (kieu, len, them) => ({ kieu, ux: u.x, uz: u.z, len, hoi, ...them });
  if (het) return vach('het', tam);
  const vat = chanO(ctx.map, me.x, me.z, u.x, u.z, tam);
  if (vat !== null) return vach('chan', vat);
  const xa = firstHit(ctx, 30, chiThay);
  return xa ? vach('xa', tam, con(xa)) : vach('truot', tam);
}

function switchSlot(ctx, state) {
  const gear = ctx.gear;
  const { slot = 0, slotStep = 0 } = ctx.input;
  let next = gear.active;
  if (slot >= 1 && slot <= 4 && gear.slots[slot - 1]) next = slot - 1;
  else if (slotStep) {
    for (let k = 1; k <= 4; k++) {
      const i = (gear.active + Math.sign(slotStep) * k + 8) % 4;
      if (gear.slots[i]) { next = i; break; }
    }
  }
  if (next !== gear.active) {
    gear.active = next; // đổi ô là bỏ luồng, tính như lệch ngắm
    state.mine = { nodeId: null, ticks: 0 };
  }
}

function publish(ctx, state) {
  const gear = ctx.gear;
  const id = gear.slots[gear.active];
  gear.cooldown = (state.cooldown[id] || 0) * state.dt;
  gear.beam = state.beam
    ? { state: state.beam.state, targetId: state.beam.id, progress: Math.min(1, state.beam.progress), grace: Math.max(0, state.beam.grace), graceMax: state.beam.graceMax }
    : { state: 'idle', targetId: null, progress: 0, grace: 0, graceMax: 0 };
  gear.mining = { nodeId: state.mine.nodeId };
}

// Phế liệu rời vào Cargo, hết chỗ thì phần dư rơi tại chỗ. Node vỡ và hòm thì đồ rơi ra.
function onNodeDone(ctx, { nodeId }) {
  const state = states.get(ctx);
  const node = (ctx.map.nodes || []).find((n) => n.id === nodeId);
  if (!node) return;
  if (!ctx.trip.nodesDone.some((d) => d.markerId === nodeId)) {
    ctx.trip.nodesDone.push({ markerId: nodeId, contentId: node.contentId, t: Math.round(ctx.trip.time * 100) / 100 });
  }
  for (const { itemId, qty } of node.loot || []) {
    const left = node.kind === 'Loose' ? qty - addStack(ctx, itemId, qty) : qty;
    if (left > 0) addDrop(ctx, state, node.x, node.z, { nguon: node.id, stack: { itemId, qty: left } });
    if (left > 0 && node.kind === 'Loose') note(ctx, state, 'đầy kg');
  }
}

export function init(ctx) {
  states.set(ctx, fresh());
  const on = (name, fn) => ctx.events.on(name, (data) => { if (ctx.game && ctx.gear) fn(data ?? {}, states.get(ctx)); });

  on('creature:died', ({ id, speciesId, kg, x, z }, state) => {
    if (!usable(ctx)) return;
    feed(ctx, 'dead', { id, speciesId, x, z, kg });
    state.uidSeq += 1;
    addDrop(ctx, state, x, z, { specimen: { uid: `mau:${state.uidSeq}`, speciesId, live: false, star: 0, kg } });
  });
  on('boss:reset', (_, state) => { if (usable(ctx)) note(ctx, state, 'Scrapmaw mọc lại xúc tu'); });
  on('node:done', (data) => { if (usable(ctx)) onNodeDone(ctx, data); });
  on('oxygen:restore', ({ source }) => { if (source === 'bottle' && ctx.cargo) recount(ctx); });
  // Dev 4 mở Cargo và phát: { itemId, qty } hoặc { uid }.
  on('cargo:drop', ({ itemId, qty = 1, uid }, state) => {
    if (!usable(ctx)) return;
    const content = uid ? { specimen: takeSpecimen(ctx, uid) } : { stack: takeStack(ctx, itemId, qty) };
    if (!(content.specimen ?? content.stack)) return;
    addDrop(ctx, state, ctx.player.x, ctx.player.z, content);
  });
  // Đòn trúng thật: cắt việc đang làm theo cờ của nhóm phản ứng (HitReaction.csv).
  on('player:struck', ({ interrupt }, state) => {
    if (interrupt.capture) escape(ctx, state);
    if (interrupt.mining) state.mine = { nodeId: null, ticks: 0 };
    publish(ctx, state);
  });
  for (const name of ['scene:changed', 'trip:end']) {
    on(name, (_, state) => {
      endBeam(ctx, state);
      state.mine = { nodeId: null, ticks: 0 };
      ctx.gear.dich = null;
      ctx.gear.ngam = null;
      if (name === 'scene:changed') ctx.gear.feedback = []; // vị trí thuộc cảnh cũ
      publish(ctx, state);
      recount(ctx);
    });
  }
}

export function step(ctx, dt) {
  if (!ctx.game) { ctx.gear = null; return; }
  if (!ctx.trip) return;
  const state = states.get(ctx);
  state.dt = dt;
  if (ctx.trip.state === 'ready') reset(ctx, state); // bước đầu của mỗi chuyến, trước khi player cất cánh
  if (!ctx.gear || (ctx.trip.state !== 'ready' && ctx.trip.state !== 'flying')) return;

  ctx.gear.tick += 1;
  const keep = Math.round(SO_TAM.feedbackSeconds / dt);
  if (ctx.gear.feedback.some((f) => ctx.gear.tick - f.tick >= keep)) ctx.gear.feedback = ctx.gear.feedback.filter((f) => ctx.gear.tick - f.tick < keep);
  for (const id of Object.keys(state.cooldown)) if (state.cooldown[id] > 0) state.cooldown[id] -= 1;
  if (state.noticeTicks > 0 && --state.noticeTicks === 0) ctx.gear.notice = null;
  switchSlot(ctx, state);
  const stunned = ctx.player.stunTime > 0;                 // Choáng: chặn dùng trang bị
  const reeling = stunned || ctx.player.hitStun > 0;       // khựng do đòn: không bắn phát mới, luồng vẫn bám
  // Phát bắn và dấu đích ở mép màn (render/hazard.mjs) lấy chung con này. Màn chạm đang ngắm thì có dấu báo, Rifle trúng cả con ngoài khung.
  const id = ctx.gear.slots[ctx.gear.active];
  const stats = id && !TOOL_NAMES[id] && weaponStats(ctx, id);
  const coDau = mayManCham() && ctx.input.aimActive;
  const chiThay = id === RIFLE && !coDau;
  const hit = stats ? firstHit(ctx, Number(stats.EffectiveRange), chiThay) : null;
  ctx.gear.dich = coDau && hit && ctx.gear.ammo[id] !== 0 ? { id: hit.id, ...choNgam(ctx, hit) } : null;
  if (!reeling) use(ctx, state, id, dt, hit);
  else state.mine = { nodeId: null, ticks: 0 };
  updateBeam(ctx, state, dt, stunned);
  ctx.gear.ngam = vachNgam(ctx, state, id, stats, hit?.phao && !ctx.gear.phao ? null : hit, chiThay, stunned);
  troiDrops(ctx, dt);
  publish(ctx, state);
}
