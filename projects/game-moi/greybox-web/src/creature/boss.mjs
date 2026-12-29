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

  // Số và đòn của trận. turns theo số neo còn lại (3, 2, 1) và theo lõi (loi, nua): đòn mở, đòn nối, đòn khép.
  const numbers = () => {
    const so = ctx.c1.so;
    const t = shared.tables;
    const def = so.BossDefinition[ID];
    const crack = so.BossPart['BS-1-LOI-NAC'];
    const p2 = so.BossPhase['BS-1-P2'];
    const attack = (id) => ({ ...attackDef(t, id), ignoreSight: true }); // xúc tu và trụ không che đòn của boss
    const set = (id) => (id ? list(rowOf(t, 'AttackSet', 'AttackSetID', id).AttackIDs).map(attack) : []);
    const turn = (id) => {
      const h = so.BossPhase[id];
      return { every: h.AttackInterval, open: set(h.AvailableAttackSetID), follow: set(h.FollowUpAttackSetID), close: set(h.ClosingAttackSetID), roar: h.TransitionDuration ?? 0, bait: h.BaitInterval };
    };
    const fly = rowOf(t, 'CreatureMovement', 'CreatureMovementID', p2.MovementProfileID);
    return {
      hp: def.MaxHP, resetDelay: def.ResetDelay, anchorHp: so.BossPart['BS-1-XT'].PartHP,
      anchorRadius: so.BossPart['BS-1-NEO'].HitboxRadius, coreRadius: so.BossPart['BS-1-LOI'].HitboxRadius,
      stages: crack.CrackStages, windowA: crack.VulnerableDurationA, windowB: crack.VulnerableDurationB,
      turns: { 3: turn('BS-1-P1-N3'), 2: turn('BS-1-P1-N2'), 1: turn('BS-1-P1-N1'), loi: turn('BS-1-P2-LOI'), nua: turn('BS-1-P2-LOI-NUA') },
      core: attack('scrapmaw_room_discharge'),
      transition: p2.TransitionDuration, chaseSpeed: fly.ChaseSpeed, turn: fly.TurnSpeed,
    };
  };
  const anchorsLeft = () => b.anchors.filter((a) => a.view.hp > 0).length;
  const turnNow = () => num.turns[b.state === 'p2' ? (b.body.view.hp <= num.hp / 2 ? 'nua' : 'loi') : anchorsLeft() || 1];
  const pillar = () => ctx.map.solids.find((s) => s.id === 'CINDER:CORE')?.r ?? 1;
  // Trụ lõi phòng nằm trong nửa thân tính từ tâm đường lao thì không lao (2.12 luật 68e).
  const blockedByPillar = (def) => {
    if (def.shape !== 'line' || def.still) return false;
    const v = b.body.view;
    const [dx, dz] = [ctx.player.x - v.x, ctx.player.z - v.z];
    const k = Math.max(0, Math.min(1, ((room.core.x - v.x) * dx + (room.core.z - v.z) * dz) / (dx * dx + dz * dz || 1)));
    return Math.hypot(v.x + dx * k - room.core.x, v.z + dz * k - room.core.z) < pillar() + v.radius / 2;
  };
  const pick = (set, d) => set.find((o) => d >= o.min && d <= o.max && !blockedByPillar(o));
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
      next: 0, queue: [], roar: 0, transition: 0, exposed: 0, stagger: 0, coreIn: 0, empty: 0,
    };
  }

  function publish() {
    if (!b || ctx.map.scene !== 'cinder') { ctx.boss = null; return; }
    const v = b.body.view;
    ctx.boss = {
      id: ID, state: b.state, x: v.x, z: v.z, radius: v.radius, exposed: b.exposed > 0, exposedTime: b.exposed, staggered: b.stagger > 0,
      roar: b.roar, cracks: Math.floor(((num.hp - v.hp) / num.hp) * num.stages + 1e-9), // neo vừa vỡ đang gầm (giây), số nấc lõi đã rạn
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

  // Hủy đòn đang ra và cả lượt.
  function cancel() {
    b.body.attack = null;
    b.body.view.attack = null;
    b.body.view.state = 'drift';
    b.queue = [];
  }

  // Lõi rạn từng nấc: tới nấc thì vỏ khép, sát thương thừa bị bỏ, rồi ra đòn khép (2.12 luật 68a).
  function hurtCore(amount) {
    const v = b.body.view;
    const nac = num.hp / num.stages;
    const san = (Math.ceil(v.hp / nac - 1e-9) - 1) * nac;
    v.hp = Math.max(san, v.hp - amount);
    if (v.hp > san + 1e-9) return;
    v.hp = Math.max(0, san);
    if (v.hp === 0) return die();
    b.exposed = 0;
    b.stagger = 0;
    b.queue = [{ close: true }];
  }

  function damage(id, amount, source) {
    if (!b || !targets().some((t) => t.id === id)) return false;
    start();
    if (id === ID) {
      if (b.state === 'p2' && b.exposed > 0) hurtCore(amount);
    } else if (source === TETHER) {
      const a = b.anchors.find((o) => o.view.id === id);
      a.view.hp = Math.max(0, a.view.hp - amount);
      if (a.view.hp === 0) {
        cancel();
        b.next = 0;
        if (anchorsLeft()) b.roar = turnNow().roar;
        else {
          b.state = 'transition';
          b.roar = 0; // chuyển pha đè lên tiếng gầm của neo trước
          b.transition = num.transition;
        }
      }
    }
    changed();
    return true;
  }

  // Bảng cheat (GD-159): hạ luôn hoặc đánh lại.
  function ha() {
    if (!b || b.state === 'dead') return;
    for (const a of b.anchors) a.view.hp = 0;
    cancel();
    die();
    changed();
  }
  function lai() {
    if (!b) return;
    abandon();
    changed();
  }

  const inRoom = () => {
    const p = ctx.player;
    const z = room.zone;
    return ctx.map.scene === 'cinder' && !!p && p.x > z.minX && p.x < z.maxX && p.z > z.minZ && p.z < z.maxZ;
  };

  const begin = (a, def) => {
    a.attack = { name: def.id, def, phase: 'telegraph', t: 0, travel: 0, hit: false, serial: ++a.serial, dirX: -1, dirZ: 0 };
    attackStep(ctx, shared.st, a, 0); // khóa hướng và hiện vệt báo ngay bước này
  };

  const clampRoom = (q) => {
    const z = room.zone;
    const r = b.body.view.radius;
    q.x = Math.max(z.minX + r, Math.min(z.maxX - r, q.x));
    q.z = Math.max(z.minZ + r, Math.min(z.maxZ - r, q.z));
  };

  // Đòn vừa xong: đánh tiếp đòn nối. Hết lượt pha 2 mà vừa lao thì tới cửa sổ A (nếu cú lao cuối trượt) và đòn khép.
  function after(done) {
    while (b.queue[0]?.def) {
      const { def, last } = b.queue.shift();
      if (blockedByPillar(def)) continue;
      begin(b.body, def);
      b.body.attack.last = last;
      return;
    }
    if (b.state !== 'p2' || done.def.shape !== 'line' || done.def.still) return;
    if (done.last && !done.hit) b.exposed = Math.max(b.exposed, num.windowA);
    b.queue = [{ close: true }];
  }

  // Một lượt: đòn mở, các đòn nối, rồi đòn khép (2.12 luật 68b). Lượt mới chờ đủ nhịp và chờ lượt cũ xong.
  function fight(dt, d) {
    const a = b.body;
    const L = turnNow();
    let def;
    if (a.attack) {
      const cur = a.attack;
      attackStep(ctx, shared.st, a, dt);
      if (!a.attack) after(cur);
    } else if (b.queue[0]?.close) {
      if (b.exposed <= 0) {
        b.queue = [];
        if ((def = pick(L.close, d))) begin(a, def);
      }
    } else if (b.next <= 0 && (def = pick(L.open, d))) {
      begin(a, def);
      b.queue = L.follow.map((o, i) => ({ def: o, last: i === L.follow.length - 1 }));
      b.next = L.every;
    } else if (b.state === 'p2' && (d > BOSS.chaseStop || (b.next <= 0 && d > a.view.radius + bodyRadius(ctx.player)))) {
      chase(dt);
      return;
    }
    if (a.attack?.def.still !== false) { a.view.vx = 0; a.view.vz = 0; }
  }

  function chase(dt) {
    const v = b.body.view;
    const p = ctx.player;
    const [ux, uz] = huongVong(v, p, room.core, pillar() + v.radius + 0.1);
    const to = slide(ctx.map, v.x, v.z, ux * num.chaseSpeed * dt, uz * num.chaseSpeed * dt, v.radius);
    clampRoom(to);
    v.vx = (to.x - v.x) / dt;
    v.vz = (to.z - v.z) / dt;
    v.x = to.x;
    v.z = to.z;
    v.faceDeg = Math.atan2(p.z - v.z, p.x - v.x) * DEG;
  }

  // Lõi năng lượng phòng: tự phóng khi Scrapmaw ở trong vùng. Trúng nó thì khựng và lộ lõi (cửa sổ B).
  function coreStep(dt) {
    const c = b.core;
    const near = () => Math.hypot(b.body.view.x - c.view.x, b.body.view.z - c.view.z) <= num.core.range;
    b.coreIn = Math.max(0, b.coreIn - dt);
    if (!c.attack && b.coreIn <= 0 && b.stagger <= 0 && near()) {
      begin(c, num.core);
      b.coreIn = turnNow().bait;
    }
    if (!c.attack) return;
    const before = c.attack.phase;
    attackStep(ctx, shared.st, c, dt);
    if (before === 'telegraph' && c.attack?.phase === 'active' && near()) {
      b.stagger = num.windowB;
      b.exposed = Math.max(b.exposed, num.windowB);
      cancel();
      b.next = num.windowB;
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
    b.stagger = Math.max(0, b.stagger - dt);
    if (b.roar > 0) {
      b.roar = Math.max(0, b.roar - dt);
      v.state = 'alert';
    } else if (b.state === 'transition') {
      b.transition -= dt;
      if (b.transition <= 0) {
        b.state = 'p2';
        v.radius = BOSS.freeRadius;
        b.body.spec = { turn: num.turn, wallStun: 0 }; // cú lao chạm vách hay trụ thì dừng ngay
        b.body.clamp = clampRoom;
        v.x = room.core.x - 2.6; // rời tổ, ra phía cửa
        v.z = room.core.z;
        b.next = 1;
        b.coreIn = BOSS.coreDelay;
      }
    } else {
      if (b.stagger <= 0) fight(dt, d);
      v.state = b.stagger > 0 ? 'drift' : b.body.attack ? 'attack' : 'alert';
      if (b.state === 'p2') {
        if (b.stagger > 0) { v.vx = 0; v.vz = 0; }
        coreStep(dt);
      }
    }
    // Lõi lộ thì chỉ phần lõi ăn đạn.
    v.hitRadius = b.state === 'p2' && b.exposed > 0 ? num.coreRadius : v.radius;
    publish();
  }

  return { reset, enter, step, damage, targets, ha, lai };
}
