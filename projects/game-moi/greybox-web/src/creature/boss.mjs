// BS-1 Scrapmaw ở khoang C6 (combat-driftlife.md 2.11, 2.12). Mục tiêu bắn được nằm chung ctx.creatures
// (speciesId 'BS-1', part 'body' hoặc 'anchor'), trạng thái trận ở ctx.boss.
import { BOSS } from './so-tam.mjs';
import { attackDef, list, rowOf } from './bang.mjs';
import { isFree, slide } from './geometry.mjs';
import { attackStep, bodyRadius } from './behavior.mjs';
import { addBossLoot } from '../map/loot.mjs';

const ID = 'BS-1';
const TETHER = 'TOL-601';
const DEG = 180 / Math.PI;
const WALL = 0.2; // nửa bề dày vách Cinder: tâm thân không tới được sát mép phòng hơn bán kính cộng chừng này
const PROBE = 0.05; // bước dò chỗ chạm, u
const RE_AIM = 2; // cú đâm mà đầu đường lọt cửa D2: đổi thành cú hãm rồi ngắm lại, nhiều nhất chừng này lần mỗi lượt (69d)
const FRAME = 0.7; // lần sau nữa thì húc vào khung cửa, tâm thân vào trong mép cửa chừng này
const isDash = (def) => def.shape === 'line' && !def.still;
const isRam = (def) => isDash(def) && !def.wallStop; // cú đâm vách: cú duy nhất được chạm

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
    const bu = Math.min(def.RetryTelegraphMax, (ctx.game?.flags?.bossThua ?? 0) * def.RetryTelegraphStep); // thua rồi thì báo lâu hơn (72a)
    const attack = (id) => {
      const d = attackDef(t, id);
      return { ...d, telegraph: d.telegraph + bu, ignoreSight: true }; // xúc tu và trụ không che đòn của boss
    };
    const set = (id) => (id ? list(rowOf(t, 'AttackSet', 'AttackSetID', id).AttackIDs).map(attack) : []);
    const turn = (id) => {
      const h = so.BossPhase[id];
      return { every: h.AttackInterval, open: set(h.AvailableAttackSetID), follow: set(h.FollowUpAttackSetID), close: set(h.ClosingAttackSetID), roar: h.TransitionDuration ?? 0, bait: h.BaitInterval };
    };
    const fly = rowOf(t, 'CreatureMovement', 'CreatureMovementID', p2.MovementProfileID);
    return {
      hp: def.MaxHP, resetDelay: def.ResetDelay, anchorHp: so.BossPart['BS-1-XT'].PartHP,
      anchorRadius: so.BossPart['BS-1-NEO'].HitboxRadius, coreRadius: so.BossPart['BS-1-LOI'].HitboxRadius,
      stages: crack.CrackStages, window: crack.VulnerableDuration, radius: p2.BodyRadius, rebound: p2.ReboundDistance, reboundTime: p2.ReboundDuration,
      turns: { 3: turn('BS-1-P1-N3'), 2: turn('BS-1-P1-N2'), 1: turn('BS-1-P1-N1'), loi: turn('BS-1-P2-LOI'), nua: turn('BS-1-P2-LOI-NUA') },
      core: attack('scrapmaw_room_discharge'), brake: attack('scrapmaw_charge_repeat'),
      transition: p2.TransitionDuration, chaseSpeed: fly.ChaseSpeed, turn: fly.TurnSpeed,
    };
  };
  const anchorsLeft = () => b.anchors.filter((a) => a.view.hp > 0).length;
  const turnNow = () => num.turns[b.state === 'p2' ? (b.body.view.hp <= num.hp / 2 ? 'nua' : 'loi') : anchorsLeft() || 1];
  const pillar = () => ctx.map.solids.find((s) => s.id === 'CINDER:CORE')?.r ?? 1;
  // Đường lao nhắm vào điểm tâm thân tới được gần người nhất: người ép sát vách thì đường chạy dọc vách (69e).
  const nearest = () => {
    const z = room.zone;
    const m = b.body.view.radius + WALL;
    return { x: Math.max(z.minX + m, Math.min(z.maxX - m, ctx.player.x)), z: Math.max(z.minZ + m, Math.min(z.maxZ - m, ctx.player.z)) };
  };
  // Quãng tâm thân đi tới lúc húc trụ, Infinity khi không húc: lệch tâm trụ quá nửa thân thì chỉ trượt theo mép (68e).
  const toPillar = (x, z, dx, dz) => {
    const r = b.body.view.radius;
    const c = room.core;
    const doc = (c.x - x) * dx + (c.z - z) * dz;
    const lech = Math.abs((c.x - x) * dz - (c.z - z) * dx);
    return doc > 0 && lech < pillar() + r / 2 ? Math.max(0, doc - Math.sqrt((pillar() + r) ** 2 - lech * lech)) : Infinity;
  };
  // Nấp sau trụ (thân húc trụ trước khi đầu tới người) thì không lao. Đứng trước trụ thì lao: dụ nó húc trụ.
  const blockedByPillar = (def) => {
    if (def.shape !== 'line' || def.still) return false;
    const v = b.body.view;
    const q = nearest();
    const g = Math.hypot(q.x - v.x, q.z - v.z) || 1;
    return toPillar(v.x, v.z, (q.x - v.x) / g, (q.z - v.z) / g) < g - v.radius - bodyRadius(ctx.player);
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
      next: 0, queue: [], roar: 0, transition: 0, exposed: 0, stagger: 0, coreIn: 0, empty: 0, reAim: 0, rebound: null,
    };
  }

  function publish() {
    if (!b || ctx.map.scene !== 'cinder') { ctx.boss = null; return; }
    const v = b.body.view;
    ctx.boss = {
      id: ID, state: b.state, x: v.x, z: v.z, radius: v.radius, exposed: b.exposed > 0, exposedTime: b.exposed, staggered: b.stagger > 0,
      roar: b.roar, cracks: Math.floor(((num.hp - v.hp) / num.hp) * num.stages + 1e-9), // neo vừa vỡ đang gầm (giây), số nấc lõi đã rạn
      anchors: b.anchors.map((a) => ({ id: a.propId, x: a.view.x, z: a.view.z, broken: a.view.hp <= 0 })),
      core: { x: b.core.view.x, z: b.core.view.z, range: num.core.range, attack: b.core.view.attack },
      xac: b.xac ?? null, // chỗ xác nằm, null là còn sống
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
    num = numbers(); // đọc lại số lần thua đúng lúc trận bắt đầu (72a)
    b.state = 'p1';
    b.next = 1;
  }

  // Chỗ xác nằm: gần chỗ chết nhất mà không chui vách, không giao cột lõi, đầu đổ sang bên nào cũng được (guong).
  // Rồi tới chỗ hai cánh giáp văng ra và chỗ viên lõi lăn tới, không cái nào đè cái nào.
  function choNam(v) {
    const { zone: z, core: c } = room;
    const tru = pillar();
    const lot = (x, y, r) => x - r > z.minX && x + r < z.maxX && y - r > z.minZ && y + r < z.maxZ && Math.hypot(x - c.x, y - c.z) > r + tru;
    const chan = (n) => BOSS.xac.map(([p, q, r]) => (n.guong ? [n.x + q, n.z + p, r] : [n.x + p, n.z + q, r]));
    const p = ctx.player;
    // Xác đè lên người hay che người trên màn thì coi như phải trượt thêm chừng này. Ống tròn bán kính r nằm sàn che tới 1,7 r trên màn, người đứng sau nó 2,4 r trở lên mới lộ.
    const deNguoi = (n) => (p && chan(n).some(([x, y, r]) => { const d = (p.x - x + p.z - y) / Math.SQRT2; return d > -r - 0.4 && d < 2.4 * r - 0.4 && Math.abs(p.x - x - p.z + y) / Math.SQRT2 < r + 0.1; }) ? 1.8 : 0);
    let nam = null;
    for (const guong of [false, true]) for (let x = z.minX + 1; x < z.maxX; x += 0.2) for (let y = z.minZ + 1; y < z.maxZ; y += 0.2) {
      const n = { x, z: y, guong, xa: Math.hypot(x - v.x, y - v.z) };
      if (nam && n.xa >= nam.xa) continue;
      n.xa += deNguoi(n);
      if ((!nam || n.xa < nam.xa) && chan(n).every((o) => lot(...o))) nam = n;
    }
    nam ??= { x: v.x, z: v.z, guong: false };
    const dat = chan(nam);
    if (p) dat.push([p.x, p.z, 1.2]); // giáp và lõi không rơi trúng chỗ người đứng
    const khuat = (q, o, { ngang, sau, truoc = 0 }) => { const d = (q.x - o.x + q.z - o.z) / Math.SQRT2; return d > -truoc && d < sau && Math.abs(q.x - o.x - q.z + o.z) / Math.SQRT2 < ngang; };
    const thay = (q) => !khuat(q, c, BOSS.che.cot) && !khuat(q, nam, BOSS.che.xac); // người chơi phải thấy viên lõi
    const tim = (r, vach, ds, duoc = () => true) => { // chỗ trống đầu tiên cho một vật tròn bán kính r, cách vách ít nhất vach
      for (const [lech, xa] of ds) {
        const a = ((lech - 135) * Math.PI) / 180; // 0 độ là về phía camera
        const q = { x: nam.x + Math.cos(a) * xa, z: nam.z + Math.sin(a) * xa };
        if (duoc(q) && lot(q.x, q.z, r) && q.x - vach > z.minX && q.x + vach < z.maxX && q.z - vach > z.minZ && q.z + vach < z.maxZ && isFree(ctx.map, q.x, q.z, 0.5) && dat.every(([x, y, s]) => Math.hypot(q.x - x, q.z - y) > r + s)) { dat.push([q.x, q.z, r]); return q; }
      }
      return null;
    };
    const quanh = (goc, xa) => xa.flatMap((d) => goc.map((g) => [g, d]));
    const loi = tim(1, 1.3, quanh([0, 15, -15, 30, -30, 50, -50, 75, -75, 110, -110, 145, -145, 180], [3.4, 3.8, 4.3, 5, 6, 7]), thay) ?? { x: v.x, z: v.z };
    const giap = [1, -1].map((ben) => tim(0.75, 0.8, [80, 95, 65, 50, 35, 110, -35, -50, -65, 130, 150].flatMap((g) => [2.8, 3.1, 3.4, 3.8, 4.3, 5, 6, 7].map((d) => [g * ben, d])), (q) => !khuat(q, c, BOSS.che.giap) && !(p && khuat(p, q, BOSS.che.nguoi))) ?? { x: nam.x, z: nam.z });
    return { x: nam.x, z: nam.z, guong: nam.guong, loi, giap: giap.sort((p, q) => p.x - p.z - q.x + q.z) }; // cánh bên trái màn trước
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
    b.xac = choNam(v);
    addBossLoot(ctx, ctx.map, b.xac.loi.x, b.xac.loi.z);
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
    b.rebound = null;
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

  const begin = (a, def, aimAt = a === b.body && isDash(def) ? nearest() : undefined) => {
    a.attack = { name: def.id, def, aimAt, phase: 'telegraph', t: 0, travel: 0, hit: false, serial: ++a.serial, dirX: -1, dirZ: 0 };
    attackStep(ctx, shared.st, a, 0); // khóa hướng và hiện vệt báo ngay bước này
  };

  const clampRoom = (q) => {
    const z = room.zone;
    const r = b.body.view.radius;
    q.x = Math.max(z.minX + r, Math.min(z.maxX - r, q.x));
    q.z = Math.max(z.minZ + r, Math.min(z.maxZ - r, q.z));
  };

  // Tâm thân đi được bao xa theo hướng (dx, dz) trước khi chạm, dò trong tầm max. noi: 'vach' (kể cả đồ sát vách),
  // 'tru' (trụ lõi phòng), 'cua' (mép phòng ở chỗ cửa D2 không có vách).
  function touch(x, z, dx, dz, max) {
    const r = b.body.view.radius;
    const c = room.core;
    const rr = pillar() + r;
    const tru = toPillar(x, z, dx, dz);
    for (let s = PROBE; s - PROBE < Math.min(max, tru); s += PROBE) {
      const q = { x: x + dx * s, z: z + dz * s };
      if (Math.hypot(q.x - c.x, q.z - c.z) < rr) continue; // trụ đã tính riêng ở trên
      if (!isFree(ctx.map, q.x, q.z, r - 0.01)) return { s: s - PROBE, noi: 'vach' };
      const k = { ...q };
      clampRoom(k);
      if (Math.abs(k.x - q.x) + Math.abs(k.z - q.z) > 1e-9) return { s: s - PROBE, noi: 'cua' };
    }
    return tru <= max ? { s: tru, noi: 'tru' } : { s: Infinity, noi: null };
  }

  // Chỗ thân chạm vật cản, cho hình và tiếng.
  function contactAt(v, dx, dz, noi) {
    if (noi === 'tru') {
      const d = Math.hypot(room.core.x - v.x, room.core.z - v.z) || 1;
      return { x: v.x + ((room.core.x - v.x) / d) * v.radius, z: v.z + ((room.core.z - v.z) / d) * v.radius };
    }
    const kin = (x, z) => {
      const k = { x, z };
      clampRoom(k);
      return k.x !== x || k.z !== z || !isFree(ctx.map, x, z, v.radius - 0.01);
    };
    const nx = dx && kin(v.x + Math.sign(dx) * 2 * PROBE, v.z) ? Math.sign(dx) : 0;
    const nz = dz && kin(v.x, v.z + Math.sign(dz) * 2 * PROBE) ? Math.sign(dz) : 0;
    const d = Math.hypot(nx, nz);
    return d ? { x: v.x + (nx / d) * v.radius, z: v.z + (nz / d) * v.radius } : { x: v.x + dx * v.radius, z: v.z + dz * v.radius };
  }

  // Một bước lao. Cú hãm dừng cách vách hay trụ wallStop. Cú đâm chạy tới chạm, không hết đà giữa phòng.
  function dash(at, dt) {
    const v = b.body.view;
    const { def, dirX, dirZ } = at;
    const ram = isRam(def);
    const step = ram ? def.speed * dt : Math.min(def.speed * dt, def.range - at.travel);
    const hit = touch(v.x, v.z, dirX, dirZ, step + def.wallStop);
    const stop = hit.s - def.wallStop <= step + 1e-9;
    const far = stop ? Math.max(0, hit.s - def.wallStop) : step;
    at.travel += far;
    const to = slide(ctx.map, v.x, v.z, dirX * far, dirZ * far, v.radius);
    clampRoom(to);
    v.vx = (to.x - v.x) / dt;
    v.vz = (to.z - v.z) / dt;
    v.x = to.x;
    v.z = to.z;
    if (!ram) return { stop: stop || at.travel >= def.range - 1e-9, nose: stop ? hit.s - far + v.radius : 0 };
    const noi = hit.noi === 'tru' ? 'tru' : 'vach';
    return { stopOnHit: true, ram: stop ? { ...contactAt(v, dirX, dirZ, noi), noi } : null };
  }

  // Đầu húc trúng: báo cho hình và tiếng, rồi dội ngược (69g).
  function ram(at, { x, z, noi }) {
    at.rammed = true;
    b.body.view.vx = 0;
    b.body.view.vz = 0;
    b.rebound = { dx: -at.dirX, dz: -at.dirZ, left: num.rebound };
    ctx.events.emit('boss:vach', { x, z, dirX: at.dirX, dirZ: at.dirZ, noi });
  }

  // Dội ra khỏi chỗ húc, không gây sát thương. Vướng vách hay trụ thì dừng.
  function rebound(dt) {
    const v = b.body.view;
    const r = b.rebound;
    const s = Math.min(r.left, (num.rebound / num.reboundTime) * dt);
    const q = { x: v.x + r.dx * s, z: v.z + r.dz * s };
    const k = { ...q };
    clampRoom(k);
    const free = k.x === q.x && k.z === q.z && isFree(ctx.map, q.x, q.z, v.radius - 0.01);
    if (free) Object.assign(v, q);
    r.left -= s;
    if (!free || r.left <= 1e-9) b.rebound = null;
  }

  // Cú đâm lấy đà: đường tới chỗ chạm ngắn hơn BackstepRun thì lùi thẳng ra sau, vướng vách hay trụ thì dừng.
  function backstep(at, dt) {
    const v = b.body.view;
    if (touch(v.x, v.z, at.dirX, at.dirZ, at.def.backRun).s >= at.def.backRun) return;
    const s = at.def.backSpeed * dt;
    const q = { x: v.x - at.dirX * s, z: v.z - at.dirZ * s };
    const k = { ...q };
    clampRoom(k);
    if (k.x === q.x && k.z === q.z && isFree(ctx.map, q.x, q.z, v.radius - 0.01)) Object.assign(v, q);
  }

  // Cửa D2 gần người hơn mép nào thì húc vào khung đó.
  const doorFrame = () => {
    const d = ctx.map.doors.find((o) => o.id === 'D2');
    return { x: room.zone.minX + b.body.view.radius, z: ctx.player.z < d.z ? d.z - d.d / 2 + FRAME : d.z + d.d / 2 - FRAME };
  };

  const expose = () => {
    b.exposed = b.stagger = num.window;
    b.queue = [{ close: true }];
  };

  // Đòn vừa xong: đâm vách thì lộ lõi (69), không thì đánh tiếp đòn nối, hết lượt pha 2 mà vừa lao thì tới đòn khép.
  function after(done) {
    if (done.rammed) return expose();
    while (b.queue[0]?.def) {
      const { def } = b.queue[0];
      if (blockedByPillar(def)) { b.queue.shift(); continue; }
      let aim;
      if (isRam(def)) {
        const v = b.body.view;
        const q = nearest();
        const d = Math.hypot(q.x - v.x, q.z - v.z) || 1;
        if (touch(v.x, v.z, (q.x - v.x) / d, (q.z - v.z) / d, def.range).noi === 'cua') {
          if (b.reAim++ < RE_AIM) return begin(b.body, num.brake); // cú đâm còn nằm trong hàng
          aim = doorFrame();
        }
      }
      b.queue.shift();
      return begin(b.body, def, aim);
    }
    if (b.state === 'p2' && isDash(done.def)) b.queue = [{ close: true }];
  }

  // Một lượt: đòn mở, các đòn nối, rồi đòn khép (2.12 luật 68b). Lượt mới chờ đủ nhịp và chờ lượt cũ xong.
  function fight(dt, d) {
    const a = b.body;
    const L = turnNow();
    let def;
    if (a.attack) {
      const cur = a.attack;
      if (cur.phase === 'telegraph' && cur.def.backRun) backstep(cur, dt);
      attackStep(ctx, shared.st, a, dt);
      if (!a.attack) after(cur);
    } else if (b.queue[0]?.close) {
      if (b.exposed <= 0) {
        b.queue = [];
        if ((def = pick(L.close, d))) begin(a, def);
      }
    } else if (b.next <= 0 && (def = pick(L.open, d))) {
      begin(a, def);
      b.queue = L.follow.map((o) => ({ def: o }));
      b.reAim = 0;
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

  // Lõi năng lượng phòng: tự phóng khi Scrapmaw ở trong vùng. Chỉ đánh người chơi, lõi boss đang lộ thì thôi phóng (69f).
  function coreStep(dt) {
    const c = b.core;
    if (b.exposed > 0) { c.attack = null; c.view.attack = null; return; }
    const near = () => Math.hypot(b.body.view.x - c.view.x, b.body.view.z - c.view.z) <= num.core.range;
    b.coreIn = Math.max(0, b.coreIn - dt);
    if (!c.attack && b.coreIn <= 0 && near()) {
      begin(c, num.core);
      b.coreIn = turnNow().bait;
    }
    if (c.attack) attackStep(ctx, shared.st, c, dt);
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
        v.radius = num.radius;
        b.body.spec = { turn: num.turn };
        b.body.dash = dash;
        b.body.ram = ram;
        v.x = room.core.x - (pillar() + v.radius + 0.2); // rời tổ, ra phía cửa, không đè trụ
        v.z = room.core.z;
        b.next = 1;
        b.coreIn = BOSS.coreDelay;
      }
    } else {
      if (b.rebound) rebound(dt);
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
