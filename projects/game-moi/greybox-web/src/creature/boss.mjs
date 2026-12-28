// BS-1 Scrapmaw ở khoang C6 (combat-driftlife.md 2.11, 2.12). Mục tiêu bắn được nằm chung ctx.creatures
// (speciesId 'BS-1', part 'body' hoặc 'anchor'), trạng thái trận ở ctx.boss.
import { BOSS } from './so-tam.mjs';
import { attackDef, list, rowOf } from './bang.mjs';
import { slide } from './geometry.mjs';
import { attackStep, bodyRadius } from './behavior.mjs';
import { addBossLoot } from '../map/loot.mjs';

const ID = 'BS-1';
const TETHER = 'TOL-601';
const DEG = 180 / Math.PI;

/** Hướng đuổi từ v tới p, vòng quanh trụ tròn c bán kính r (đã cộng thân boss) khi trụ nằm giữa. Trả véc tơ đơn vị. */
export function huongVong(v, p, c, r) {
  const d = Math.hypot(p.x - v.x, p.z - v.z) || 1;
  const [ux, uz] = [(p.x - v.x) / d, (p.z - v.z) / d];
  const [cx, cz] = [c.x - v.x, c.z - v.z];
  const doc = cx * ux + cz * uz;
  const lech = cx * uz - cz * ux;
  if (doc <= 0 || doc >= d || Math.abs(lech) >= r) return [ux, uz];
  const xa = Math.hypot(cx, cz) || 1;
  const goc = Math.asin(Math.min(1, r / xa)) * (lech >= 0 ? 1 : -1); // tiếp tuyến ở phía gần người chơi hơn
  const [co, si] = [Math.cos(goc), Math.sin(goc)];
  return [(cx * co - cz * si) / xa, (cx * si + cz * co) / xa];
}

export function createBoss(ctx, shared) {
  let num = null; // số trận, đọc ThamSoDon lúc cần
  let room = null; // { zone, core, anchors } của cảnh Cinder
  let b = null; // trạng thái trận

  // Số và đòn của trận, đọc theo BossPhase.
  const numbers = () => {
    const so = ctx.c1.so;
    const t = shared.tables;
    const def = so.BossDefinition[ID];
    const anchor = so.BossPart['BS-1-NEO'];
    const weak = so.BossPart['BS-1-LOI'];
    const p1 = so.BossPhase['BS-1-P1'];
    const p2 = so.BossPhase['BS-1-P2'];
    const attacks = (phase) => list(rowOf(t, 'AttackSet', 'AttackSetID', phase.AvailableAttackSetID).AttackIDs).map((id) => attackDef(t, id));
    const of = (phase, shape) => attacks(phase).find((o) => o.shape === shape);
    const fly = rowOf(t, 'CreatureMovement', 'CreatureMovementID', p2.MovementProfileID);
    return {
      hp: def.MaxHP, resetDelay: def.ResetDelay, anchorHp: anchor.PartHP, anchorRadius: anchor.HitboxRadius, coreRadius: weak.HitboxRadius,
      windowA: weak.VulnerableDurationA, windowB: weak.VulnerableDurationB,
      sweepEvery: p1.AttackInterval, lungeEvery: p2.AttackInterval, baitEvery: p2.BaitInterval,
      sweep: { ...of(p1, 'cone'), ignoreSight: true }, lunge: of(p2, 'line'), core: { ...of(p2, 'circle'), ignoreSight: true },
      summon: { id: p1.SummonCreatureID, count: p1.SummonCount ?? 0, every: p1.SummonInterval, cap: p1.SummonCap },
      transition: p2.TransitionDuration, chaseSpeed: fly.ChaseSpeed, turn: fly.TurnSpeed,
    };
  };
  const down = () => !!ctx.game?.flags?.bossDown;
  const view = (id, part, x, z, radius, hp) => ({
    id, groupId: ID, speciesId: ID, part, x, z, vx: 0, vz: 0, faceDeg: 180, radius, hp, maxHp: hp,
    kg: 0, state: 'drift', stasisTime: 0, attack: null, hitRadius: radius,
  });
  const agent = (v) => ({ view: v, attack: null, ready: {}, serial: 0 });

  function readRoom() {
    const zone = ctx.map.zones?.find((o) => o.id === 'C6');
    const core = ctx.map.props?.find((o) => o.id === 'CORE');
    const anchors = (ctx.map.props ?? []).filter((o) => o.type === 'BossAnchor');
    return zone && core && anchors.length ? { zone, core: { x: core.x, z: core.z }, anchors } : null;
  }

  function fresh() {
    const { core, anchors, zone } = room;
    const inward = (p) => {
      const dx = (zone.minX + zone.maxX) / 2 - p.x;
      const dz = (zone.minZ + zone.maxZ) / 2 - p.z;
      const d = Math.hypot(dx, dz) || 1;
      return { x: p.x + (dx / d) * BOSS.anchorInset, z: p.z + (dz / d) * BOSS.anchorInset };
    };
    return {
      state: down() ? 'dead' : 'idle',
      body: agent(view(ID, 'body', core.x, core.z, BOSS.nestRadius, num.hp)),
      core: agent(view(`${ID}:CORE`, 'core', core.x, core.z, 0, 1)),
      anchors: anchors.map((p) => {
        const q = inward(p);
        const xa = Math.hypot(q.x - core.x, q.z - core.z) || 1;
        const den = { x: core.x + ((q.x - core.x) / xa) * BOSS.nestRadius, z: core.z + ((q.z - core.z) / xa) * BOSS.nestRadius }; // xúc tu nối neo với thân, bắn chỗ nào trên đó cũng trúng
        return { propId: p.id, view: { ...view(`${ID}:${p.id}`, 'anchor', q.x, q.z, num.anchorRadius, num.anchorHp), den } };
      }),
      next: 0, summonIn: num.summon.every, transition: 0, exposed: 0, stagger: 0, coreIn: 0, empty: 0,
    };
  }

  function publish() {
    if (!b || ctx.map.scene !== 'cinder') { ctx.boss = null; return; }
    const v = b.body.view;
    ctx.boss = {
      id: ID, state: b.state, x: v.x, z: v.z, radius: v.radius, exposed: b.exposed > 0, exposedTime: b.exposed, staggered: b.stagger > 0,
      anchors: b.anchors.map((a) => ({ id: a.propId, x: a.view.x, z: a.view.z, broken: a.view.hp <= 0 })),
      core: { x: b.core.view.x, z: b.core.view.z, range: num.core.range, ready: b.state === 'p2' && b.coreIn <= 0 && !b.core.attack, attack: b.core.view.attack },
    };
  }

  // Mục tiêu đang có trên map: thân, và neo chưa vỡ ở pha 1.
  function targets() {
    if (!b || ctx.map.scene !== 'cinder' || b.state === 'dead') return [];
    const anchors = b.state === 'idle' || b.state === 'p1' ? b.anchors.filter((a) => a.view.hp > 0).map((a) => a.view) : [];
    return [b.body.view, ...anchors];
  }

  const changed = () => { publish(); shared.changed(); };

  function reset() {
    num = null;
    room = null;
    b = null;
    ctx.boss = null;
    if (ctx.game && ctx.map.scene === 'cinder') enter();
  }

  function enter() {
    if (ctx.map.scene !== 'cinder') { publish(); return; }
    if (!b) {
      room = readRoom();
      if (!room) return;
      num = numbers();
      b = fresh();
    }
    if (down()) {
      b.state = 'dead';
      ctx.events.emit('door:open', { id: 'D3' });
      addBossLoot(ctx, ctx.map, room.core.x - 2.5, room.core.z, { protectedOnly: true });
    }
    publish();
  }

  function abandon() {
    shared.clearSummons();
    b = fresh();
    ctx.events.emit('boss:reset', {});
  }

  function start() {
    if (b.state !== 'idle') return;
    b.state = 'p1';
    b.next = 1;
  }

  function die() {
    const v = b.body.view;
    b.state = 'dead';
    b.body.attack = null;
    b.core.attack = null;
    v.attack = null;
    b.core.view.attack = null;
    b.exposed = 0;
    ctx.events.emit('boss:down', { id: ID });
    addBossLoot(ctx, ctx.map, v.x, v.z);
  }

  function damage(id, amount, source) {
    if (!b || !targets().some((t) => t.id === id)) return false;
    start();
    if (id === ID) {
      if (b.state === 'p2' && b.exposed > 0) {
        b.body.view.hp = Math.max(0, b.body.view.hp - amount);
        if (b.body.view.hp === 0) die();
      }
    } else if (source === TETHER) {
      const a = b.anchors.find((o) => o.view.id === id);
      a.view.hp = Math.max(0, a.view.hp - amount);
      if (a.view.hp === 0 && b.anchors.every((o) => o.view.hp <= 0)) {
        b.state = 'transition';
        b.transition = num.transition;
        b.body.attack = null;
        b.body.view.attack = null;
        b.body.view.state = 'drift';
      }
    }
    changed();
    return true;
  }

  const inRoom = () => {
    const p = ctx.player;
    const z = room.zone;
    return ctx.map.scene === 'cinder' && !!p && p.x > z.minX && p.x < z.maxX && p.z > z.minZ && p.z < z.maxZ;
  };

  const begin = (a, def) => {
    a.attack = { name: def.id, def, phase: 'telegraph', t: 0, travel: 0, hit: false, serial: ++a.serial, dirX: -1, dirZ: 0, windowed: false };
  };

  const clampRoom = (v) => {
    const z = room.zone;
    v.x = Math.max(z.minX + v.radius, Math.min(z.maxX - v.radius, v.x));
    v.z = Math.max(z.minZ + v.radius, Math.min(z.maxZ - v.radius, v.z));
  };

  function phase1(dt, d) {
    const a = b.body;
    b.summonIn -= dt;
    if (num.summon.id && b.summonIn <= 0) {
      b.summonIn = num.summon.every;
      const n = Math.min(num.summon.count, num.summon.cap - shared.summonedAlive());
      if (n > 0) shared.summon(num.summon.id, n, { x: room.core.x - 2.5, z: room.core.z }, room.zone);
    }
    if (!a.attack && b.next <= 0 && d <= num.sweep.max) {
      begin(a, num.sweep);
      b.next = num.sweepEvery;
    }
    if (a.attack) attackStep(ctx, shared.st, a, dt);
    a.view.state = a.attack ? 'attack' : 'alert';
  }

  function phase2(dt, d) {
    const a = b.body;
    const v = a.view;
    const p = ctx.player;
    if (b.stagger > 0) {
      b.stagger = Math.max(0, b.stagger - dt);
      v.vx = 0;
      v.vz = 0;
      v.state = 'drift';
    } else {
      if (!a.attack && b.next <= 0 && d <= num.lunge.max) {
        begin(a, num.lunge);
        b.next = num.lungeEvery;
      }
      if (a.attack) {
        attackStep(ctx, shared.st, a, dt);
        // Lao trượt: lõi mở trong pha Hồi (cửa sổ A).
        if (a.attack?.phase === 'recover' && !a.attack.windowed) {
          a.attack.windowed = true;
          if (!a.attack.hit) {
            a.attack.def = { ...a.attack.def, recover: num.windowA };
            b.exposed = Math.max(b.exposed, num.windowA);
          }
        }
      } else if (d > BOSS.chaseStop) {
        const tru = ctx.map.solids.find((s) => s.id === 'CINDER:CORE');
        const [ux, uz] = huongVong(v, p, room.core, (tru?.r ?? 1) + v.radius + 0.1);
        const to = slide(ctx.map, v.x, v.z, ux * num.chaseSpeed * dt, uz * num.chaseSpeed * dt, v.radius);
        v.vx = (to.x - v.x) / dt;
        v.vz = (to.z - v.z) / dt;
        v.x = to.x;
        v.z = to.z;
        v.faceDeg = Math.atan2(p.z - v.z, p.x - v.x) * DEG;
      } else {
        v.vx = 0;
        v.vz = 0;
      }
      clampRoom(v);
      v.state = a.attack ? 'attack' : 'alert';
    }
    coreStep(dt);
  }

  // Lõi năng lượng phòng: tự phóng khi Scrapmaw ở trong vùng. Trúng nó thì khựng và lộ lõi (cửa sổ B).
  function coreStep(dt) {
    const c = b.core;
    const near = () => Math.hypot(b.body.view.x - c.view.x, b.body.view.z - c.view.z) <= num.core.range;
    b.coreIn = Math.max(0, b.coreIn - dt);
    if (!c.attack && b.coreIn <= 0 && b.stagger <= 0 && near()) {
      begin(c, num.core);
      b.coreIn = num.baitEvery;
    }
    if (!c.attack) return;
    const before = c.attack.phase;
    attackStep(ctx, shared.st, c, dt);
    if (before === 'telegraph' && c.attack?.phase === 'active' && near()) {
      b.stagger = num.windowB;
      b.exposed = Math.max(b.exposed, num.windowB);
      b.body.attack = null;
      b.body.view.attack = null;
    }
  }

  function step(dt) {
    if (!b || !room || b.state === 'dead') return;
    const present = !!ctx.player && ctx.trip?.state !== 'failed';
    if (b.state !== 'idle') {
      b.empty = present && inRoom() ? 0 : b.empty + dt;
      if (b.empty >= num.resetDelay - 1e-9) { abandon(); changed(); return; }
    }
    if (ctx.map.scene !== 'cinder' || !present) return;
    if (b.state === 'idle') {
      if (!inRoom()) return publish();
      start();
      shared.changed();
    }
    const v = b.body.view;
    const d = Math.hypot(ctx.player.x - v.x, ctx.player.z - v.z);
    b.next = Math.max(0, b.next - dt);
    b.exposed = Math.max(0, b.exposed - dt);
    if (b.state === 'p1') phase1(dt, d);
    else if (b.state === 'transition') {
      b.transition -= dt;
      if (b.transition <= 0) {
        b.state = 'p2';
        v.radius = BOSS.freeRadius;
        b.body.spec = { turn: num.turn };
        v.x = room.core.x - 2.6; // rời tổ, ra phía cửa
        v.z = room.core.z;
        b.next = 1;
        b.coreIn = BOSS.coreDelay;
      }
    } else phase2(dt, d);
    // Lõi lộ thì chỉ phần lõi ăn đạn.
    v.hitRadius = b.state === 'p2' && b.exposed > 0 ? num.coreRadius : v.radius;
    publish();
  }

  return { reset, enter, step, damage, targets };
}
