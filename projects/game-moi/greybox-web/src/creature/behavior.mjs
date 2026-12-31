// Hành vi và đòn của một con (combat-driftlife.md 2.2, 2.8, 3.4 đến 3.7).
// a: trạng thái trong của một con, a.view là object đưa ra ctx.creatures.
import { TUNE } from './so-tam.mjs';
import { dichNgoaiCua, lineOfSight, slide, trongCuaKhi } from './geometry.mjs';
import { gocTranh, thong, timDuong } from './duong.mjs';

const DEG = 180 / Math.PI;
const OVER = new Set(['extracted', 'failed', 'quit']);

export const bodyRadius = (player) => player?.radius ?? 0.4;
const present = (ctx) => !!ctx.player && !OVER.has(ctx.trip?.state);
const distTo = (v, p) => Math.hypot(p.x - v.x, p.z - v.z);
const angleTo = (from, to) => ((to - from + 540) % 360) - 180;

// Xoay mặt về hướng (dx, dz), không nhanh hơn TurnSpeed. Không có TurnSpeed thì quay ngay.
function face(a, dx, dz, dt) {
  if (!dx && !dz) return;
  const v = a.view;
  const want = Math.atan2(dz, dx) * DEG;
  const turn = a.spec?.turn;
  if (!turn) { v.faceDeg = want; return; }
  const d = Math.max(-turn * dt, Math.min(turn * dt, angleTo(v.faceDeg, want)));
  v.faceDeg = angleTo(0, v.faceDeg + d);
}

export function sees(ctx, a) {
  if (!present(ctx)) return false;
  const v = a.view;
  const p = ctx.player;
  if (distTo(v, p) > a.stats.radius) return false;
  const off = Math.abs(((Math.atan2(p.z - v.z, p.x - v.x) * DEG - v.faceDeg + 540) % 360) - 180);
  return off <= a.stats.angle / 2 && lineOfSight(ctx.map, v.x, v.z, p.x, p.z);
}

// Hệ số tốc độ của một con (CreatureSlow.csv): trúng đòn, yếu máu, đang bị kéo. Nhân nhau, có sàn. Không áp cho cú lao.
export function heSoCham(ctx, a) {
  const c = a.cham;
  const mau = a.view.hp / a.view.maxHp;
  let k = 1 - (1 - c.HitFactor) * (a.hitLeft / c.HitRecoverTime);
  k *= mau < c.HpLowRatio ? c.HpLowFactor : mau < c.HpMidRatio ? c.HpMidFactor : 1;
  if (a.held) {
    const beam = ctx.gear?.beam;
    const day = beam?.targetId === a.view.id ? beam.progress : 0;
    k *= a.capture.speedMultiplier + (c.HeldEndFactor - a.capture.speedMultiplier) * day;
  }
  return Math.max(c.MinFactor, k);
}

const DO_LAI = 0.2; // giây giữa hai lần dò đường
const NHIN = 1.2; // u, nhìn trước chừng này ngoài thân khi chỉ có hướng bơi

// Đi theo một hướng, tăng giảm tốc theo CreatureMovement. Hệ số chậm nhân sau cùng nên trúng đòn là khựng ngay.
// coDuong: hướng đã tính theo đường vòng. Không có thì phía trước vướng là xoay sang bên, giữ phía đã chọn tới khi hết vướng.
function move(ctx, a, dirX, dirZ, top, dt, coDuong = false, quaCua = a.held) {
  const v = a.view;
  const len = Math.hypot(dirX, dirZ);
  if (!len || !top) { v.vx = 0; v.vz = 0; return; }
  const now = Math.hypot(v.vx, v.vz) / a.slowCu;
  const rate = top > now ? a.spec.accel : a.spec.decel;
  const speed = a.slow * (!rate ? top : top > now ? Math.min(top, now + rate * dt) : Math.max(top, now - rate * dt));
  let ux = dirX / len;
  let uz = dirZ / len;
  if (!coDuong) {
    a.doLai -= dt;
    if (a.doLai <= 0) {
      a.doLai = DO_LAI;
      a.lech = gocTranh(ctx.map, v, ux, uz, v.radius + NHIN, a.phia, quaCua);
      a.phia = Math.sign(a.lech);
    }
    const [c, n] = [Math.cos(a.lech), Math.sin(a.lech)];
    [ux, uz] = [ux * c - uz * n, ux * n + uz * c];
  }
  const to = slide(ctx.map, v.x, v.z, ux * speed * dt, uz * speed * dt, v.radius, quaCua);
  doKet(a, to, speed * dt, dt);
  v.vx = (to.x - v.x) / dt;
  v.vz = (to.z - v.z) / dt;
  v.x = to.x;
  v.z = to.z;
  face(a, ux, uz, dt);
}

// Bơi mà nhích chưa được ba phần mười quãng đáng lẽ đi trong StuckRepathTime là kẹt: đổi phía. a.ket cộng dồn, nhích được thì về 0.
function doKet(a, to, quang, dt) {
  const m = a.moc ??= { x: a.view.x, z: a.view.z, t: 0, quang: 0 };
  m.t += dt;
  m.quang += quang;
  if (m.t < a.spec.repath) return;
  const kem = Math.hypot(to.x - m.x, to.z - m.z) < m.quang * 0.3;
  a.ket = kem ? a.ket + m.t : 0;
  if (kem) { a.doiPhia = true; a.phia = -(a.phia || a.side); a.doLai = 0; }
  a.moc = null;
}

// Bơi tới một điểm. Vướng vật cản thì đi theo đường vòng ngắn nhất, dò lại khi đích dời hay khi kẹt.
function moveTo(ctx, a, p, speed, dt, quaCua = a.held) {
  const v = a.view;
  a.doLai -= dt;
  if (a.doLai <= 0) {
    a.doLai = DO_LAI;
    if (thong(ctx.map, v, p, v.radius, quaCua)) a.duong = null;
    else if (!a.duong || a.doiPhia || Math.hypot(p.x - a.dich.x, p.z - a.dich.z) > 1.5) {
      a.duong = timDuong(ctx.map, v, p, v.radius, a.duong, a.doiPhia, quaCua);
      a.dich = { x: p.x, z: p.z };
    }
    a.doiPhia = false;
    // Bỏ các điểm đầu đường khi điểm sau đã bơi thẳng tới được.
    while (a.duong?.length > 1 && thong(ctx.map, v, a.duong[1], v.radius, quaCua)) a.duong.shift();
  }
  while (a.duong?.length > 1 && Math.hypot(a.duong[0].x - v.x, a.duong[0].z - v.z) < 0.3) a.duong.shift();
  const q = a.duong?.[0] ?? p;
  move(ctx, a, q.x - v.x, q.z - v.z, speed, dt, true, quaCua);
}

function wander(ctx, a, dt) {
  a.wanderTime -= dt;
  if (!a.goal || a.wanderTime <= 0 || a.ket > 0 || Math.hypot(a.goal.x - a.view.x, a.goal.z - a.view.z) < 0.2) {
    // Loài đi đàn thì chọn trong bốn chỗ lấy chỗ ít phải ngoặt nhất, để cả đàn lượn vòng chứ không giật lại.
    let nhat = -Infinity;
    a.ket = 0;
    for (let n = 0; n < (a.spec.align ? 4 : 2); n++) {
      const angle = a.rng() * Math.PI * 2;
      const d = a.rng() * a.spec.patrol;
      const p = { x: a.home.x + Math.cos(angle) * d, z: a.home.z + Math.sin(angle) * d };
      if (trongCuaKhi(ctx.map, p.x, p.z, a.view.radius)) continue;
      const [dx, dz] = [p.x - a.view.x, p.z - a.view.z];
      const thuan = dx * Math.cos(a.view.faceDeg / DEG) + dz * Math.sin(a.view.faceDeg / DEG);
      const diem = (a.spec.align ? thuan : 0) - (thong(ctx.map, a.view, p, a.view.radius) ? 0 : 100); // chỗ bơi thẳng tới được đứng trước
      if (diem > nhat) { nhat = diem; a.goal = p; }
    }
    if (nhat === -Infinity) a.goal = { x: a.view.x, z: a.view.z };
    a.wanderTime = 2 + a.rng() * 3;
  }
  if (a.dan && (a.spec.cohesion || a.spec.align)) theoDan(ctx, a, dt);
  else moveTo(ctx, a, a.goal, a.spec.wanderSpeed, dt);
}

// Bơi theo con dẫn đầu (2.8 luật 45): CohesionWeight kéo về chỗ của mình sau lưng con đầu, AlignmentWeight giữ cùng hướng với nó,
// phần còn lại là ý riêng. Con sau tỏa hai bên, tụt lại thì bơi nhanh hơn để bắt kịp. Không chồng nhau do separate().
function theoDan(ctx, a, dt) {
  const { spec, view: v, slot } = a;
  const { dau, hang } = a.dan;
  const g = dau.view.faceDeg / DEG;
  const [hx, hz] = [Math.cos(g), Math.sin(g)];
  const lui = spec.spacing * (0.55 * Math.ceil(hang / 2) + slot.x * 0.6 + 0.35);
  const ngang = spec.spacing * ((hang % 2 ? 0.7 : -0.7) * Math.sqrt(Math.ceil(hang / 2)) + slot.z * 0.7);
  const cho = { x: dau.view.x - hx * lui - hz * ngang - v.x, z: dau.view.z - hz * lui + hx * ngang - v.z };
  const xa = Math.hypot(cho.x, cho.z);
  const toi = cho.x * hx + cho.z * hz; // dương là đang tụt lại, âm là vượt lên trước
  const lac = xa > spec.groupRadius * 0.6; // lạc đàn thì bơi thẳng về
  const keo = (spec.cohesion * Math.min(1, xa / spec.spacing)) / (xa || 1);
  const rieng = 1 - Math.max(spec.cohesion, spec.align);
  const L = Math.hypot(a.goal.x - v.x, a.goal.z - v.z) || 1;
  // Vượt lên trước thì bơi chậm lại chờ, không quay đầu: chỉ nhận phần kéo sang ngang.
  const [kx, kz] = lac || toi > 0 ? [cho.x, cho.z] : [cho.x - hx * toi, cho.z - hz * toi];
  const cung = lac ? 0 : spec.align;
  const x = kx * keo + hx * cung + ((a.goal.x - v.x) / L) * rieng;
  const z = kz * keo + hz * cung + ((a.goal.z - v.z) / L) * rieng;
  move(ctx, a, x, z, spec.wanderSpeed * Math.max(0.3, Math.min(1.4, 1 + 0.6 * (lac ? xa : toi))), dt);
}

export function setMode(a, mode, time = 0) {
  if (a.mode !== mode) Object.assign(a, { ket: 0, moc: null, duong: null, doLai: 0 });
  a.mode = mode;
  a.time = time;
  if (a.view) a.view.duoi = mode === 'engage' || mode === 'alert'; // camera hoãn cảnh quay khi còn con đuổi (GD-184)
}

function startAttack(a, def) {
  const f = a.view.faceDeg / DEG;
  a.attack = { name: def.id, def, phase: 'telegraph', t: 0, travel: 0, hit: false, serial: ++a.serial, dirX: Math.cos(f), dirZ: Math.sin(f) };
  a.view.vx = 0;
  a.view.vz = 0;
}

export function endAttack(a) {
  if (!a.attack) return;
  a.ready[a.attack.name] = a.attack.def.cooldown;
  a.attack = null;
  a.view.attack = null;
}

// Nửa bề ngang: đòn lao lấy thân con vật hoặc nửa AttackWidth, số lớn hơn. Đường đứng yên chỉ rộng bằng AttackWidth.
const halfWidth = (a, def) => (def.still ? def.width / 2 : Math.max(a.view.radius, (def.width ?? 0) / 2));
// Đường đứng yên dài AttackLength tính từ mép thân.
const reachOf = (a, def) => (def.still ? def.range + a.view.radius : def.range);

function publishAttack(a) {
  const { def, name, phase, t, dirX, dirZ, originX, originZ } = a.attack;
  const v = a.view;
  const line = def.shape === 'line';
  v.attack = {
    name, phase, t, shape: def.shape,
    telegraph: def.telegraph, // giây báo thật của đòn, vệt báo đầy theo số này
    x: line && phase !== 'telegraph' ? originX : v.x,
    z: line && phase !== 'telegraph' ? originZ : v.z,
    dirDeg: Math.atan2(dirZ, dirX) * DEG,
    range: reachOf(a, def),
    radius: line ? halfWidth(a, def) : def.range,
    ...(def.shape === 'cone' && { coneDeg: def.cone }),
  };
}

// Trúng một lần mỗi đòn. Đang miễn sát thương thì đòn sau chỉ đẩy (E2).
function strike(ctx, st, a, nose = 0) { // nose: đòn lao vừa hãm, người kẹt từ tâm thân tới chừng này vẫn trúng
  const { def, name, serial } = a.attack;
  const v = a.view;
  const p = ctx.player;
  if (a.attack.hit || !present(ctx) || p.invulnerable) return;
  const r = bodyRadius(p);
  const inStrip = (len) => {
    const { dirX, dirZ } = a.attack;
    const doc = (p.x - v.x) * dirX + (p.z - v.z) * dirZ;
    return doc >= -r && doc <= len + r && Math.abs((p.x - v.x) * dirZ - (p.z - v.z) * dirX) <= halfWidth(a, def) + r;
  };
  if (def.still) {
    if (!inStrip(reachOf(a, def))) return;
  } else if (distTo(v, p) > r + (def.shape === 'line' ? halfWidth(a, def) : def.range) && !(nose && inStrip(nose))) return;
  if (def.shape !== 'line' && !def.ignoreSight && !lineOfSight(ctx.map, v.x, v.z, p.x, p.z)) return;
  if (def.shape === 'cone') {
    const off = Math.abs(((Math.atan2(p.z - v.z, p.x - v.x) - Math.atan2(a.attack.dirZ, a.attack.dirX)) * DEG + 540) % 360 - 180);
    if (off > def.cone / 2) return;
  }
  a.attack.hit = true;
  let { dirX, dirZ } = a.attack;
  if (def.shape !== 'line') { // đòn vùng đẩy ra xa tâm
    const d = distTo(v, p);
    if (d > 1e-6) { dirX = (p.x - v.x) / d; dirZ = (p.z - v.z) / d; }
  }
  const shielded = st.time < st.shieldUntil;
  if (!shielded) st.shieldUntil = st.time + def.invuln;
  ctx.events.emit('creature:hit', {
    id: v.id, type: name, hitKey: `${v.id}#${serial}`, pushMode: 'hit',
    oxyLoss: shielded ? 0 : def.oxy, pushX: dirX * def.push, pushZ: dirZ * def.push, pushTime: def.pushTime,
    stunTime: shielded ? 0 : def.stun,
    ...(!shielded && { interrupt: { ...def.interrupt } }),
  });
}

export function attackStep(ctx, st, a, dt) {
  const at = a.attack;
  const v = a.view;
  at.t += dt;
  if (at.phase === 'telegraph') {
    // Còn xoay theo mục tiêu, hướng khóa khi hết Báo trước (2.2 mục 11). StartTelegraph thì khóa từ đầu.
    const lockNow = at.def.lock === 'StartTelegraph';
    if (present(ctx) && !(lockNow && at.locked)) {
      at.locked = true;
      const to = at.aimAt ?? ctx.player;
      // Khóa từ đầu thì khóa thẳng vào đích, không lấy hướng mặt mới xoay được một bước.
      if (lockNow) v.faceDeg = Math.atan2(to.z - v.z, to.x - v.x) * DEG;
      else face(a, to.x - v.x, to.z - v.z, dt);
      at.dirX = Math.cos(v.faceDeg / DEG);
      at.dirZ = Math.sin(v.faceDeg / DEG);
    }
    if (at.t >= at.def.telegraph - 1e-9) {
      at.phase = 'active';
      at.t = 0;
      at.originX = v.x;
      at.originZ = v.z;
    }
  } else if (at.phase === 'active') {
    let dam = false;
    const { x: x0, z: z0 } = v;
    let move = null; // a.dash: con tự lo quãng lao (Scrapmaw), trả { stop, nose, ram, stopOnHit }
    if (at.def.shape === 'line' && !at.def.still && a.dash) move = a.dash(at, dt);
    else if (at.def.shape === 'line' && !at.def.still) {
      const far = Math.min(at.def.speed * dt, at.def.range - at.travel); // không lao quá AttackLength
      at.travel += far;
      const to = slide(ctx.map, v.x, v.z, at.dirX * far, at.dirZ * far, v.radius, a.held);
      a.clamp?.(to);
      dam = a.spec?.wallStun != null && (to.x - v.x) * at.dirX + (to.z - v.z) * at.dirZ < far * 0.5;
      v.vx = (to.x - v.x) / dt;
      v.vz = (to.z - v.z) / dt;
      v.x = to.x;
      v.z = to.z;
    }
    strike(ctx, st, a, move?.nose);
    if (move?.ram && at.hit) { v.x = x0; v.z = z0; } // trúng người cùng bước thì hãm trước khi chạm (69c)
    if (move?.ram && !at.hit) { // đâm đầu vào vách hay trụ mà không trúng người: hết đòn ngay, không hồi
      a.ram(at, move.ram);
      ctx.events.emit('creature:bump', { id: v.id, speciesId: v.speciesId, x: move.ram.x, z: move.ram.z, dirX: at.dirX, dirZ: at.dirZ });
      endAttack(a);
      return;
    }
    if (dam || move?.stop || (move?.stopOnHit && at.hit) || at.t >= at.def.active - 1e-9) {
      at.phase = 'recover';
      at.t = dam ? -a.spec.wallStun : 0; // đâm vào vật cản: choáng thêm rồi mới tới pha Hồi
      if (dam) ctx.events.emit('creature:bump', { id: v.id, speciesId: v.speciesId, x: v.x + at.dirX * v.radius, z: v.z + at.dirZ * v.radius, dirX: at.dirX, dirZ: at.dirZ });
      v.vx = 0;
      v.vz = 0;
    }
  } else if (at.t >= at.def.recover - 1e-9) {
    endAttack(a);
    return;
  }
  publishAttack(a);
}

// Bị đánh, bị bắt hụt hoặc tỉnh sau Tê liệt. group: các con cùng đàn và đàn cùng loài ở gần.
export function provoke(ctx, a, group) {
  const s = a.spec;
  const waiting = (o) => o.mode === 'engage' || o.mode === 'alert';
  if (s.kind === 'territorial') {
    if (!waiting(a)) setMode(a, 'alert', s.aggroDelay);
    return;
  }
  const free = (o) => o.view.state !== 'stasis' && o.view.state !== 'held' && !o.view.moiBat; // con dạy bắt không bỏ chạy
  if (s.kind === 'swarm') {
    // Con thứ n tính theo khoảng cách tới con bị đánh phản công chậm n lần GroupAlertDelay.
    const others = s.groupAggro ? group.filter((o) => o !== a).sort((x, y) => distTo(a.view, x.view) - distTo(a.view, y.view)) : [];
    [a, ...others].forEach((b, n) => {
      if (group.includes(b) && free(b) && !waiting(b)) setMode(b, 'alert', b.spec.aggroDelay + n * s.alertStep);
    });
    return;
  }
  for (const b of s.groupFlee ? group.filter((o) => o.view.groupId === a.view.groupId) : [a]) {
    if (free(b)) setMode(b, 'flee', b.spec.fleeTime);
  }
}

function away(ctx, a) {
  const v = a.view;
  if (!ctx.player) return { x: Math.cos(v.faceDeg / DEG), z: Math.sin(v.faceDeg / DEG) };
  return { x: v.x - ctx.player.x, z: v.z - ctx.player.z };
}

// Một bước khi không tê liệt, không bị giữ, không đang ra đòn.
export function think(ctx, a, group, dt) {
  const v = a.view;
  const p = ctx.player;
  const spec = a.spec;
  a.time = Math.max(0, a.time - dt);
  if (trongCuaKhi(ctx.map, v.x, v.z, v.radius - 1e-6)) {
    const dich = dichNgoaiCua(ctx.map, a.anchor, v.radius + NHIN, v);
    moveTo(ctx, a, dich, spec.wanderSpeed, dt, true);
    return;
  }
  if (v.moiBat) { v.vx = 0; v.vz = 0; return; } // đứng yên để tập bắt
  if (a.mode === 'flee') {
    const d = away(ctx, a);
    move(ctx, a, d.x, d.z, spec.fleeSpeed, dt);
    if (a.time <= 0) {
      a.home = { x: v.x, z: v.z };
      a.goal = null;
      setMode(a, spec.kind === 'skittish' ? 'rest' : 'idle', spec.restTime ?? 0);
    }
    return;
  }
  if (a.mode === 'rest') {
    v.vx = 0;
    v.vz = 0;
    if (a.time <= 0) setMode(a, 'idle');
    return;
  }
  if (a.mode === 'alert') {
    v.vx = 0;
    v.vz = 0;
    if (!present(ctx)) { setMode(a, 'return'); return; }
    face(a, p.x - v.x, p.z - v.z, dt);
    if (spec.kind === 'territorial' && beyond(ctx, a)) setMode(a, 'return');
    else if (a.time <= 0) { a.far = 0; a.unseen = 0; setMode(a, 'engage'); }
    return;
  }
  if (a.mode === 'engage') {
    if (!present(ctx)) { setMode(a, 'return'); return; }
    const d = distTo(v, p);
    // Bỏ đuổi: ra quá DisengageDistance đủ lâu, hoặc mất dấu quá MemoryDuration.
    a.far = beyond(ctx, a) ? a.far + dt : 0;
    const clear = lineOfSight(ctx.map, v.x, v.z, p.x, p.z);
    a.unseen = clear || !spec.needsSight ? 0 : a.unseen + dt;
    if ((a.far > 0 && a.far >= spec.disengageDelay) || a.unseen > spec.memory || a.ket > spec.giveUp) { setMode(a, 'return'); return; }
    const def = clear ? pick(a, d) : null;
    if (def) { startAttack(a, def); publishAttack(a); return; }
    const dich = dichNgoaiCua(ctx.map, p, v.radius + 0.5, v);
    if (dich !== p) {
      if (distTo(v, dich) > 0.3) moveTo(ctx, a, dich, spec.chaseSpeed, dt);
      else { v.vx = 0; v.vz = 0; }
    } else if (d > TUNE.standOff || !clear) moveTo(ctx, a, p, spec.chaseSpeed, dt);
    else {
      face(a, p.x - v.x, p.z - v.z, dt);
      const around = slide(ctx.map, v.x, v.z, (-(p.z - v.z) / d) * a.side * a.slow * dt, ((p.x - v.x) / d) * a.side * a.slow * dt, v.radius);
      if (Math.hypot(around.x - v.x, around.z - v.z) < a.slow * dt * 0.3) a.side = -a.side; // vướng thì lượn chiều kia
      v.vx = (around.x - v.x) / dt;
      v.vz = (around.z - v.z) / dt;
      Object.assign(v, around);
    }
    return;
  }
  const notice = sees(ctx, a);
  a.seen = notice ? a.seen + dt : 0;
  const noticed = notice && a.seen >= spec.confirm - 1e-9;
  if (a.mode === 'return') {
    moveTo(ctx, a, a.anchor, spec.returnSpeed, dt);
    if (spec.kind === 'territorial' && noticed && !beyond(ctx, a)) { setMode(a, 'alert', spec.aggroDelay); return; }
    if (Math.hypot(a.anchor.x - v.x, a.anchor.z - v.z) < 0.5 || a.ket > spec.giveUp) {
      a.home = a.ket ? { x: v.x, z: v.z } : { ...a.anchor }; // không về được thì ở lại đây
      a.goal = null;
      setMode(a, 'idle');
    }
    return;
  }
  wander(ctx, a, dt);
  if (!noticed) return;
  if (spec.kind === 'skittish') provoke(ctx, a, group);
  else if (spec.kind === 'territorial' && !beyond(ctx, a)) setMode(a, 'alert', spec.aggroDelay);
}

// Người đã ra ngoài tầm đuổi: tính từ điểm neo hoặc từ con vật, theo DisengageFrom.
function beyond(ctx, a) {
  const from = a.spec.disengageFrom === 'Anchor' ? a.anchor : a.view;
  return Math.hypot(ctx.player.x - from.x, ctx.player.z - from.z) > a.spec.disengage;
}

// Một đòn hết hồi và đúng tầm, chọn ngẫu nhiên theo SelectionWeight.
function pick(a, d) {
  const ready = a.spec.attacks.filter((o) => !a.ready[o.id] && d >= o.min && d <= o.max);
  if (ready.length < 2) return ready[0] ?? null;
  let roll = a.rng() * ready.reduce((sum, o) => sum + o.weight, 0);
  return ready.find((o) => (roll -= o.weight) < 0) ?? ready[ready.length - 1];
}

// Đang bị bắt: bị hút hoặc vùng vẫy (2.4 mục 21, bảng 3.3).
export function struggle(ctx, a, dt) {
  const v = a.view;
  const spec = a.spec;
  const p = ctx.player;
  const speed = spec.fleeSpeed ?? spec.chaseSpeed; // hệ số bị kéo nằm trong heSoCham
  if (!p) { v.vx = 0; v.vz = 0; return; }
  if (spec.kind === 'passive' || v.moiBat) {
    if (distTo(v, p) > 1) moveTo(ctx, a, p, spec.wanderSpeed, dt);
    else { v.vx = 0; v.vz = 0; }
    return;
  }
  a.jerk -= dt;
  if (a.jerk <= 0) {
    a.jerk = 0.3 + a.rng() * 0.4;
    a.twist = (a.rng() * 2 - 1) * (spec.kind === 'skittish' ? 80 : 50);
  }
  // Arc Eel kéo về điểm neo, loài khác chạy xa người bắt.
  const toward = spec.kind === 'territorial' && Math.hypot(a.anchor.x - v.x, a.anchor.z - v.z) > 1
    ? { x: a.anchor.x - v.x, z: a.anchor.z - v.z }
    : away(ctx, a);
  const angle = Math.atan2(toward.z, toward.x) + a.twist / DEG;
  move(ctx, a, Math.cos(angle), Math.sin(angle), speed, dt);
}

// Cùng đàn thì không chồng lên nhau (2.8 mục 45).
export function separate(ctx, list) { // khoảng cách theo SeparationDistance, không nhỏ hơn hai thân
  const dan = new Map();
  for (const a of list) if (!a.attack) { if (dan.has(a.view.groupId)) dan.get(a.view.groupId).push(a); else dan.set(a.view.groupId, [a]); }
  for (const nhom of dan.values()) for (let i = 0; i < nhom.length; i++) {
    for (let j = i + 1; j < nhom.length; j++) {
      const a = nhom[i];
      const b = nhom[j];
      const dx = b.view.x - a.view.x;
      const dz = b.view.z - a.view.z;
      const d = Math.hypot(dx, dz);
      const gap = Math.max(a.view.radius + b.view.radius, a.spec.spacing) - d;
      if (gap <= 0) continue;
      const ux = d > 1e-6 ? dx / d : 1;
      const uz = d > 1e-6 ? dz / d : 0;
      for (const [o, sign] of [[a, -1], [b, 1]]) {
        Object.assign(o.view, slide(ctx.map, o.view.x, o.view.z, ux * gap * 0.5 * sign, uz * gap * 0.5 * sign, o.view.radius, o.held));
      }
    }
  }
}
