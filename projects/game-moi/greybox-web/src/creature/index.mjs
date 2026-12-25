// Chủ của ctx.creatures: Driftlife ở cảnh đang đứng. Chỉ chạy ở chế độ Chơi (ctx.game khác null).
import { createRng, hashSeed } from '../core/rng.mjs';
import { TUNE } from './so-tam.mjs';
import { attackDef, list, rowOf } from './bang.mjs';
import { isFree, oDuoc, slide } from './geometry.mjs';
import { attackStep, endAttack, heSoCham, provoke, separate, setMode, struggle, think } from './behavior.mjs';
import { createBoss } from './boss.mjs';

const states = new WeakMap();

const tablesOf = (ctx) => (table) => ctx.c1?.[table];

// Hành vi của một loài, nối theo CreatureDefinition.
function specOf(tables, speciesId) {
  const def = rowOf(tables, 'CreatureDefinition', 'CreatureDefinitionID', speciesId);
  const move = rowOf(tables, 'CreatureMovement', 'CreatureMovementID', def.MovementProfileID);
  const ai = rowOf(tables, 'AIProfile', 'AIProfileID', def.AIProfileID);
  const pop = rowOf(tables, 'PopulationProfile', 'PopulationProfileID', def.PopulationProfileID);
  const stats = rowOf(tables, 'CreatureStats', 'CreatureStatsID', def.StatsProfileID);
  const attacks = def.AttackSetID
    ? list(rowOf(tables, 'AttackSet', 'AttackSetID', def.AttackSetID).AttackIDs).map((id) => attackDef(tables, id))
    : [];
  // Có đòn: thấy là đánh thì giữ lãnh thổ, bị đánh mới đánh thì đi đàn. Không đòn: có Patrol thì nhát.
  let kind = list(ai.BehaviorModules).includes('Patrol') ? 'skittish' : 'passive';
  if (attacks.length) kind = ai.AggroTrigger === 'OnSight' ? 'territorial' : 'swarm';
  const wanderSpeed = move.DriftSpeed ?? move.PatrolSpeed;
  return {
    kind, attacks, wanderSpeed, chaseSpeed: move.ChaseSpeed, fleeSpeed: move.FleeSpeed, returnSpeed: move.ReturnSpeed ?? wanderSpeed,
    repath: move.StuckRepathTime, giveUp: move.StuckGiveUpTime, wallStun: move.WallStunDuration,
    accel: move.Acceleration, decel: move.Deceleration, turn: move.TurnSpeed,
    patrol: ai.PatrolRadius ?? TUNE.wander, needsSight: ai.RequiresLineOfSight !== false,
    confirm: ai.DetectionConfirmTime ?? 0, aggroDelay: ai.AggroDelay ?? 0,
    disengage: ai.DisengageDistance ?? Infinity, disengageFrom: ai.DisengageFrom, disengageDelay: ai.DisengageDelay ?? 0,
    memory: ai.MemoryDuration ?? Infinity, fleeTime: ai.FleeDuration ?? 0, restTime: ai.FleeRestDuration ?? 0,
    groupFlee: !!stats.GroupFleeEnabled, groupAggro: !!pop.GroupAggroEnabled,
    alertRadius: pop.GroupAlertRadius ?? 0, alertStep: pop.GroupAlertDelay ?? 0, spacing: pop.SeparationDistance ?? 0,
    cohesion: pop.CohesionWeight ?? 0, align: pop.AlignmentWeight ?? 0, groupRadius: pop.GroupRadius ?? 0,
  };
}

function profileOf(tables, speciesId) {
  const def = rowOf(tables, 'CreatureDefinition', 'CreatureDefinitionID', speciesId);
  const stats = rowOf(tables, 'CreatureStats', 'CreatureStatsID', def.StatsProfileID);
  const capture = rowOf(tables, 'CaptureProfile', 'CaptureProfileID', def.CaptureProfileID);
  const stasis = rowOf(tables, 'StasisProfile', 'StasisProfileID', def.StasisProfileID);
  return {
    cham: rowOf(tables, 'CreatureSlow', 'CreatureSlowID', speciesId),
    stats: {
      hp: Number(stats.MaxHP), minKg: Number(stats.MinWeight), maxKg: Number(stats.MaxWeight),
      radius: Number(stats.DetectionRadius), angle: Number(stats.DetectionAngle),
      body: Number(stats.CollisionRadius), hitbox: Number(stats.HitboxRadius ?? stats.CollisionRadius),
    },
    capture: { speedMultiplier: Number(capture.CaptureMoveSpeedMultiplier) },
    stasis: {
      immune: String(stasis.StasisImmune) === 'true', multiplier: Number(stasis.StasisDurationMultiplier),
      drift: Number(stasis.StasisDriftSpeed), wake: Number(stasis.WakeRecoveryDuration),
    },
  };
}

// Sinh cả đàn của một cảnh. Luồng ngẫu nhiên riêng theo seed của map, mỗi điểm sinh một luồng con.
function spawn(ctx, st) {
  const map = ctx.map;
  const root = createRng(hashSeed(map.seed ?? 0, 'creature'));
  const agents = [];
  for (const point of map.creatures ?? []) agents.push(...spawnGroup(ctx, st, root, point));
  return agents;
}

function spawnGroup(ctx, st, root, point) {
  const map = ctx.map;
  const agents = [];
    const spec = specOf(tablesOf(ctx), point.contentId);
    const profile = profileOf(tablesOf(ctx), point.contentId);
    const group = root.fork(point.id);
    for (let i = 0; i < (point.count ?? 1); i++) {
      const rng = group.fork(String(i));
      const radius = profile.stats.body;
      const toa = Math.max(TUNE.scatter, spec.spacing * Math.sqrt(point.count ?? 1) * 0.6); // đàn đông thì rải rộng hơn
      let at = null;
      // Cách vật cản ít nhất TUNE.thoang. Chỗ chật (phòng Cinder) thì chỉ cần không chạm.
      for (const xa of [TUNE.thoang, 0]) {
        for (let k = 0; !at && k < 12; k++) {
          const angle = rng() * Math.PI * 2;
          const d = Math.sqrt(rng()) * toa;
          const p = { x: point.x + Math.cos(angle) * d, z: point.z + Math.sin(angle) * d };
          if (isFree(map, p.x, p.z, radius + xa)) at = p;
        }
      }
      at ??= { x: point.x, z: point.z };
      const { minKg, maxKg, hp } = profile.stats;
      agents.push({
        spec, ...profile, rng, home: { ...at }, anchor: { x: point.x, z: point.z },
        mode: 'idle', time: 0, wanderTime: 0, goal: null, ready: {}, serial: 0, attack: null,
        seen: 0, far: 0, unseen: 0, side: rng() < 0.5 ? -1 : 1, phia: 0, lech: 0, doLai: 0, ket: 0, moc: null, duong: null, dich: null, doiPhia: false, jerk: 0, twist: 0, stasisLeft: 0, wakeLeft: 0, held: false,
        hitLeft: 0, slow: 1, // giây còn khựng vì trúng đòn, hệ số tốc độ của bước này
        view: {
          id: `${point.id}:${i}`, groupId: point.id, speciesId: point.contentId, x: at.x, z: at.z, vx: 0, vz: 0,
          faceDeg: rng() * 360 - 180, radius, hitRadius: profile.stats.hitbox, hp, maxHp: hp,
          kg: Math.round((minKg + rng() * (maxKg - minKg)) * 100) / 100,
          state: 'drift', stasisTime: 0, attack: null,
        },
        slot: { x: rng() - 0.5, z: rng() - 0.5 }, // chỗ riêng trong đàn, để đàn không xếp hàng đều
      });
    }
  return agents;
}

// Con mất đi (bắt, chết) thì sau CreatureRespawnDelay giây chỗ cũ có chừng ấy con trôi vào từ ngoài màn, không bao giờ quá số ban đầu (GD-125).
// Chỉ chạy khi SpawnProfile.RespawnWithinExpedition bật, và chỉ ở ngoài trời.
function ghiMat(ctx, st, a) {
  if (!ctx.data?.SpawnProfile?.[0]?.RespawnWithinExpedition || ctx.map.scene !== 'wake') return;
  const goc = a.view.groupId.split('+')[0];
  st.mat.set(goc, { luc: st.time + ctx.data.SpawnRules[0].CreatureRespawnDelay, contentId: a.view.speciesId, count: (st.mat.get(goc)?.count ?? 0) + 1, anchor: a.anchor });
}

function troiVao(ctx, st, list) {
  if (ctx.map.scene !== 'wake') return;
  for (const [goc, cho] of st.mat) {
    if (st.time < cho.luc) continue;
    const root = createRng(hashSeed(ctx.map.seed ?? 0, `vao${++st.calls}`));
    const { anchor, count, contentId } = cho;
    const p = ctx.player ?? anchor;
    let at = null; // chỗ gần nhà nhất mà nằm ngoài khung hình của người
    for (let k = 0; k < 40 && !at; k++) {
      const [g, d] = [root() * Math.PI * 2, (k / 40) * TUNE.ngoaiMan * 2];
      const q = { x: anchor.x + Math.cos(g) * d, z: anchor.z + Math.sin(g) * d };
      if (Math.hypot(q.x - p.x, q.z - p.z) >= TUNE.ngoaiMan && oDuoc(ctx.map, q.x, q.z, 1 + TUNE.thoang)) at = q;
    }
    if (!at) { cho.luc = st.time + 5; continue; }
    st.mat.delete(goc);
    for (const a of spawnGroup(ctx, st, root, { id: `${goc}+${st.calls}`, contentId, ...at, count })) {
      a.anchor = { ...anchor };
      setMode(a, 'return'); // bơi về nhà cũ
      list.push(a);
    }
    publish(ctx, st);
  }
}

const publish = (ctx, st) => { ctx.creatures = [...(st.scenes.get(ctx.map.scene) ?? []).map((a) => a.view), ...(ctx.game ? st.boss.targets() : [])]; };

// Danh sách của cảnh đang đứng, sinh khi vào cảnh lần đầu trong chuyến.
function current(ctx, st) {
  if (!ctx.game) {
    if (st.scenes.size) st.scenes.clear();
    ctx.creatures = [];
    ctx.boss = null;
    return [];
  }
  const scene = ctx.map.scene;
  if (!st.scenes.has(scene)) {
    st.scenes.set(scene, spawn(ctx, st));
    publish(ctx, st);
  }
  return st.scenes.get(scene);
}

function restart(ctx, st) {
  st.scenes.clear();
  st.time = 0;
  st.shieldUntil = 0;
  st.mat.clear();
  ctx.creatures = [];
  current(ctx, st);
  st.boss.reset();
  if (ctx.game) publish(ctx, st);
}

// Sinh vật do Scrapmaw gọi: vào trận ngay, không rời phòng.
function summons(ctx, st) {
  const inCinder = () => st.scenes.get('cinder') ?? [];
  const summoned = (a) => a.view.groupId.startsWith('BS-1:GOI');
  return {
    st,
    changed: () => publish(ctx, st),
    tables: tablesOf(ctx),
    summonedAlive: () => inCinder().filter(summoned).length,
    clearSummons: () => { if (st.scenes.has('cinder')) st.scenes.set('cinder', inCinder().filter((a) => !summoned(a))); },
    summon: (speciesId, count, at, zone) => {
      st.calls += 1;
      const point = { id: `BS-1:GOI${st.calls}`, contentId: speciesId, x: at.x, z: at.z, count };
      for (const a of spawnGroup(ctx, st, createRng(hashSeed(ctx.map.seed ?? 0, 'goi')), point)) {
        a.zone = zone;
        a.spec = { ...a.spec, disengage: Infinity, memory: Infinity };
        setMode(a, 'alert', a.spec.aggroDelay);
        inCinder().push(a);
      }
      publish(ctx, st);
    },
  };
}

// Cùng đàn, và đàn cùng loài ở gần (báo động lan).
function neighbours(all, a) {
  const near = new Set([a.view.groupId]);
  if (a.spec.groupAggro) {
    for (const b of all) {
      if (b.view.speciesId === a.view.speciesId && Math.hypot(b.anchor.x - a.anchor.x, b.anchor.z - a.anchor.z) <= a.spec.alertRadius) near.add(b.view.groupId);
    }
  }
  return all.filter((b) => near.has(b.view.groupId));
}

const stateName = (a) => {
  if (a.stasisLeft > 0 || a.wakeLeft > 0) return 'stasis';
  if (a.held) return 'held';
  if (a.attack || a.mode === 'engage') return 'attack';
  return { flee: 'flee', alert: 'alert', return: 'return' }[a.mode] ?? 'drift';
};

export function init(ctx) {
  const st = { scenes: new Map(), time: 0, shieldUntil: 0, calls: 0, mat: new Map() }; // mat: nhóm nào thiếu mấy con, bao giờ có con mới
  states.set(ctx, st);
  st.boss = createBoss(ctx, summons(ctx, st));
  restart(ctx, st);
  ctx.events.on('map:loaded', () => restart(ctx, st));
  ctx.events.on('trip:reset', () => restart(ctx, st));
  ctx.events.on('scene:changed', () => {
    // Con đang bị giữ ở cảnh cũ được thả ra.
    for (const list of st.scenes.values()) for (const a of list) { a.held = false; a.view.state = stateName(a); }
    current(ctx, st);
    if (ctx.game) st.boss.enter();
    publish(ctx, st);
  });

  const withAgent = (id, fn) => {
    if (!ctx.game) return;
    const list = current(ctx, st);
    const a = list.find((o) => o.view.id === id);
    if (a) fn(a, list);
  };
  const remove = (a, list) => {
    ghiMat(ctx, st, a);
    list.splice(list.indexOf(a), 1);
    publish(ctx, st);
  };

  ctx.events.on('creature:damage', ({ id, amount, source }) => {
    if (!ctx.game || st.boss.damage(id, amount, source)) return;
    withAgent(id, (a, list) => {
    a.view.hp = Math.max(0, a.view.hp - amount);
    if (a.view.hp === 0) {
      remove(a, list);
      const { speciesId, kg, x, z } = a.view;
      if (a.spec.kind === 'swarm' || a.spec.kind === 'passive') provoke(ctx, a, neighbours(list, a));
      ctx.events.emit('creature:died', { id, speciesId, kg, x, z });
      return;
    }
      a.hitLeft = a.cham.HitRecoverTime; // trúng liên tục thì tính lại từ đầu, không cộng dồn
      provoke(ctx, a, neighbours(list, a));
      a.view.state = stateName(a);
    });
  });
  // seconds là số của súng, hệ số loài (StasisDurationMultiplier) nhân ở đây.
  ctx.events.on('creature:stasis', ({ id, seconds }) => withAgent(id, (a) => {
    if (a.stasis.immune) return;
    endAttack(a);
    a.stasisLeft = seconds * a.stasis.multiplier;
    a.wakeLeft = a.stasis.wake;
    a.driftAngle = a.rng() * Math.PI * 2;
    a.view.state = 'stasis';
    a.view.stasisTime = a.stasisLeft;
  }));
  ctx.events.on('creature:held', ({ id, held }) => withAgent(id, (a, list) => {
    a.held = !!held;
    if (a.held) {
      if (a.attack?.phase === 'telegraph') endAttack(a); // con đang bị bắt không ra đòn mới
      // Bắt một con trong đàn phản công là chọc cả đàn (bảng 3.3).
      if (a.spec.kind === 'swarm') provoke(ctx, a, neighbours(list, a).filter((b) => b !== a));
    } else {
      setMode(a, 'idle');
      provoke(ctx, a, neighbours(list, a));
    }
    a.view.state = stateName(a);
  }));
  ctx.events.on('creature:captured', ({ id }) => withAgent(id, remove));
}

// Con còn bơi thong thả đứng đầu danh sách đàn thì dẫn, các con sau nhận thứ tự bám theo.
function xepDan(list) {
  const dan = new Map();
  for (const a of list) {
    a.dan = null;
    if (a.mode !== 'idle' || a.held || a.stasisLeft > 0 || a.wakeLeft > 0 || a.attack) continue;
    const d = dan.get(a.view.groupId);
    if (!d) dan.set(a.view.groupId, { dau: a, so: 0 });
    else a.dan = { dau: d.dau, hang: ++d.so };
  }
}

export function step(ctx, dt) {
  const st = states.get(ctx);
  const list = current(ctx, st);
  if (!ctx.game) return;
  st.time += dt;
  if (st.mat.size) troiVao(ctx, st, list);
  const p = ctx.player;
  const thuc = list.filter((a) => a.mode !== 'idle' || !p || a.stasisLeft > 0 || a.wakeLeft > 0 || a.held || a.attack || Math.hypot(a.view.x - p.x, a.view.z - p.z) < TUNE.ngu);
  xepDan(thuc);
  for (const a of thuc) {
    const v = a.view;
    a.hitLeft = Math.max(0, a.hitLeft - dt);
    a.slowCu = a.slow;
    a.slow = heSoCham(ctx, a);
    for (const name of Object.keys(a.ready)) a.ready[name] = Math.max(0, a.ready[name] - dt);
    if (a.stasisLeft > 0) {
      a.stasisLeft = Math.max(0, a.stasisLeft - dt);
      v.stasisTime = a.stasisLeft;
      v.vx = Math.cos(a.driftAngle) * a.stasis.drift;
      v.vz = Math.sin(a.driftAngle) * a.stasis.drift;
      const to = slide(ctx.map, v.x, v.z, v.vx * dt, v.vz * dt, v.radius);
      v.x = to.x;
      v.z = to.z;
    } else if (a.wakeLeft > 0) {
      a.wakeLeft = Math.max(0, a.wakeLeft - dt);
      v.vx = 0;
      v.vz = 0;
      if (a.wakeLeft === 0 && !a.held) provoke(ctx, a, neighbours(list, a));
    } else if (a.attack && (!a.held || a.attack.phase !== 'telegraph')) {
      attackStep(ctx, st, a, dt);
    } else if (a.held) {
      struggle(ctx, a, dt);
    } else {
      think(ctx, a, list, dt);
    }
    if (a.zone) {
      v.x = Math.max(a.zone.minX + v.radius, Math.min(a.zone.maxX - v.radius, v.x));
      v.z = Math.max(a.zone.minZ + v.radius, Math.min(a.zone.maxZ - v.radius, v.z));
    }
    v.state = stateName(a);
  }
  st.boss.step(dt);
  separate(ctx, thuc.filter((a) => a.view.state !== 'stasis'));
}
