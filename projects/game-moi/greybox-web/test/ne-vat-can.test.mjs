// Sinh vật vòng qua vật cản (GD-125, combat-driftlife.md 2.8 luật 49b): đặt sau đá, thân tàu, tường cong của map ghép thật rồi cho đuổi.
import { test, assert, docJson } from './khung.mjs';
import * as map from '../src/map/index.mjs';
import * as creature from '../src/creature/index.mjs';
import { createWorld } from '../src/core/world.mjs';
import { napC1 } from '../src/data/chuong-1.mjs';
import { cachVat } from '../src/metrics/duong.mjs';
import { isFree, lineOfSight, oDuoc } from '../src/creature/geometry.mjs';
import { timDuong } from '../src/creature/duong.mjs';

const DT = 0.02;
const data = { ...docJson('../ban-giao/greybox-web/greybox-map.json'), MapShape: docJson('../ban-giao/greybox-web/map-dang-a.json'), MapNames: docJson('../ban-giao/art/map-dang-a-ten.json') };
const c1 = await napC1();
const { ctx, step } = await createWorld(data, { modules: { params: { init: (c) => { c.game = { where: 'trip' }; c.c1 = c1; } }, map, creature } });
const LOAI = { 'DL-G01': 0.4, 'DL-G02': 0.5, 'DL-G04': 0.35, 'DL-G05': 0.7 };
const VAT = {
  'đá': (s) => s.shape === 'circle' && s.r >= 1.5,
  'thân tàu': (s) => s.shape === 'box' && Math.max(s.w, s.d) >= 8 && Math.min(s.w, s.d) >= 1.5 && !/^(BO|SONG|shatter|station)/.test(s.id),
  'tường cong': (s) => s.shape === 'box' && /^(BO|SONG|CHEN)/.test(s.id),
};

/** Hai chỗ đứng hai bên một vật, vật che mất nhau, có đường vòng không quá dai u. */
function haiBen(loai, r, lan, dai = 14) {
  const ds = ctx.map.solids.filter(VAT[loai]);
  for (let k = 0; k < ds.length; k++) {
    const s = ds[(k * 7 + lan * 13) % ds.length];
    for (let g = 0; g < 12; g++) {
      const a = (g * Math.PI) / 12;
      const ra = (dau) => { for (let d = 0.5; d < 9; d += 0.25) { const p = { x: s.x + dau * Math.cos(a) * d, z: s.z + dau * Math.sin(a) * d }; if (cachVat(s, p.x, p.z) > r + 0.25) return oDuoc(ctx.map, p.x, p.z, r + 0.2) ? p : null; } return null; };
      const [con, nguoi] = [ra(1), ra(-1)];
      if (!con || !nguoi || lineOfSight(ctx.map, con.x, con.z, nguoi.x, nguoi.z)) continue;
      const d = timDuong(ctx.map, con, nguoi, r);
      const cuoi = d?.at(-1);
      if (cuoi && Math.hypot(cuoi.x - nguoi.x, cuoi.z - nguoi.z) < 1 && d.length <= dai) return { con, nguoi };
    }
  }
  return null;
}

/** Giây đứng yên dài nhất trong lúc còn đuổi, chạy hay quay về. */
function chay(giay, moiBuoc = () => {}) {
  const moc = new Map();
  let nhat = { t: 0 };
  let thay = 0;
  for (let i = 0; i < giay / DT; i++) {
    moiBuoc(i * DT);
    step({});
    for (const c of ctx.creatures) {
      const p = ctx.player;
      const d = Math.hypot(c.x - p.x, c.z - p.z);
      const thayNguoi = lineOfSight(ctx.map, c.x, c.z, p.x, p.z);
      if (c.attack || thayNguoi) thay++;
      assert.ok(isFree(ctx.map, c.x, c.z, c.radius - 0.01), `${c.id} lọt vào vật cản`);
      const phaiBoi = !c.attack && (c.state === 'flee' || c.state === 'return' || (c.state === 'attack' && (d > 2.2 || !thayNguoi)));
      const m = moc.get(c.id);
      if (!phaiBoi || !m || Math.hypot(c.x - m.x, c.z - m.z) > 0.15) { moc.set(c.id, { x: c.x, z: c.z, t: 0 }); continue; }
      m.t += DT;
      if (m.t > nhat.t) nhat = { t: m.t, id: c.id, state: c.state, luc: i * DT, x: c.x, z: c.z };
    }
  }
  return { nhat, thay };
}

test('20 map, bốn loài, sau đá, thân tàu và tường cong: không con nào đứng yên quá 1 giây khi đang đuổi, chạy hay quay về', () => {
  let ca = 0;
  let duoi = 0;
  let toi = 0;
  const kem = [];
  for (let seed = 1; seed <= 20; seed++) {
    ctx.events.emit('map:request', { layout: 'seed', seed });
    for (const [i, [id, r]] of Object.entries(LOAI).entries()) {
      for (const loai of Object.keys(VAT)) {
        const cho = haiBen(loai, r, seed + i);
        if (!cho) continue;
        ctx.player = { ...cho.nguoi, radius: 0.4, invulnerable: true };
        ctx.map.creatures = [{ id: 'T', contentId: id, ...cho.con, count: 1 }];
        ctx.events.emit('trip:reset', {});
        Object.assign(ctx.creatures[0], cho.con);
        ctx.events.emit('creature:damage', { id: ctx.creatures[0].id, amount: 1, source: 'TOL-601' });
        const { nhat, thay } = chay(8);
        ca++;
        const loaiDuoi = id === 'DL-G04' || id === 'DL-G05';
        if (loaiDuoi) duoi++;
        if (thay && loaiDuoi) toi++;
        if (nhat.t > 1) kem.push(`map ${seed} ${id} ${loai} ${nhat.state} ${nhat.t.toFixed(1)} giây ở ${nhat.x.toFixed(1)}, ${nhat.z.toFixed(1)}`);
      }
    }
  }
  console.log(`      ${ca} ca, ${toi} trên ${duoi} ca đuổi vòng được tới chỗ thấy người, ${kem.length} ca đứng yên`);
  assert.ok(ca >= 200, `chỉ dựng được ${ca} ca`);
  assert.deepEqual(kem, []);
});

const datMot = (id, con, nguoi, count = 1) => {
  ctx.player = { ...nguoi, radius: 0.4, invulnerable: true };
  ctx.map.creatures = [{ id: 'T', contentId: id, ...con, count }];
  ctx.events.emit('trip:reset', {});
};

test('người bay vòng quanh đá: Arc Eel đuổi theo, không đứng yên quá 1 giây', () => {
  ctx.events.emit('map:request', { layout: 'seed', seed: 4 });
  for (let lan = 0; lan < 6; lan++) {
    const cho = haiBen('đá', 0.7, lan * 5, 12);
    datMot('DL-G05', cho.con, cho.nguoi);
    Object.assign(ctx.creatures[0], cho.con);
    ctx.events.emit('creature:damage', { id: ctx.creatures[0].id, amount: 1, source: 'TOL-601' });
    const tam = { x: (cho.con.x + cho.nguoi.x) / 2, z: (cho.con.z + cho.nguoi.z) / 2 };
    const [r0, g0] = [Math.hypot(cho.nguoi.x - tam.x, cho.nguoi.z - tam.z), Math.atan2(cho.nguoi.z - tam.z, cho.nguoi.x - tam.x)];
    const { nhat } = chay(10, (t) => { const g = g0 + (t * 2) / r0; Object.assign(ctx.player, { x: tam.x + Math.cos(g) * r0, z: tam.z + Math.sin(g) * r0 }); });
    assert.ok(nhat.t <= 1, `đá ${lan}: đứng ${nhat.t.toFixed(1)} giây lúc ${nhat.luc?.toFixed(1)}`);
  }
});

test('lao trúng đá: khựng lại, choáng thêm WallStunDuration rồi mới tới pha Hồi', () => {
  const cho = ctx.map.nodes.map((n) => ({ x: n.x, z: n.z })).find((p) => isFree(ctx.map, p.x, p.z, 7));
  assert.ok(cho, 'không có chỗ trống');
  const va = [];
  ctx.events.on('creature:bump', (o) => va.push(o));
  datMot('DL-G04', cho, { x: cho.x + 3.2, z: cho.z });
  const c = ctx.creatures[0];
  Object.assign(c, { x: cho.x, z: cho.z, faceDeg: 0 });
  ctx.events.emit('creature:damage', { id: c.id, amount: 1, source: 'TOL-601' });
  for (let i = 0; i < 100 && c.attack?.phase !== 'active'; i++) step({});
  const a = (c.attack.dirDeg * Math.PI) / 180;
  ctx.map.solids.push({ id: 'THU', shape: 'circle', x: c.x + Math.cos(a) * 1.9, z: c.z + Math.sin(a) * 1.9, r: 0.8, kind: 'Asteroid', h: 1 }); // đá chen vào giữa đường lao
  let hoi = 0;
  for (let i = 0; i < 200 && c.attack; i++) { step({}); if (c.attack?.phase === 'recover') hoi += DT; }
  assert.equal(va.length, 1);
  const them = c1.CreatureMovement.find((r) => r.CreatureMovementID === 'DL-G04').WallStunDuration;
  const goc = c1.AttackPattern.find((r) => r.AttackPatternID === 'krill_charge').RecoveryDuration;
  assert.ok(Math.abs(hoi - them - goc) < 0.05, `hồi ${hoi.toFixed(2)} giây`);
  ctx.map.solids.pop();
});

test('rải quái: sinh cách vật cản ít nhất 1 u, đông đúng đích, gần bến có Driftmoth và không có loài tấn công', () => {
  const L = data.SpawnRules[0];
  for (const seed of [1, 2, 3, 4]) {
    ctx.events.emit('map:request', { layout: 'seed', seed });
    const { creatures, spawn } = ctx.map;
    const sat = ctx.creatures.filter((c) => !isFree(ctx.map, c.x, c.z, c.radius + 0.99));
    assert.deepEqual(sat.map((c) => c.id), [], `map ${seed}: sinh sát vật cản`);
    assert.ok(ctx.creatures.length > 500, `map ${seed}: ${ctx.creatures.length} con`);
    const xa = (c) => Math.hypot(c.x, c.z - 36);
    assert.ok(creatures.some((c) => c.contentId === 'DL-G01' && Math.hypot(c.x - spawn.x, c.z - spawn.z) < L.EmberCreatureDistance[1] + 1), `map ${seed}: ngoài bến không có Driftmoth`);
    for (const c of creatures) if (L.AttackerContentIDs.includes(c.contentId)) assert.ok(xa(c) >= L.AttackerMinDistanceFromEmber, `${c.id} cách bến ${xa(c).toFixed(0)} u`);
  }
});

test('con mất đi: cờ RespawnWithinExpedition tắt thì trống tới hết chuyến, bật thì đủ giây mới trôi vào từ ngoài màn, không quá số ban đầu', () => {
  const P = data.SpawnProfile[0];
  const L = data.SpawnRules[0];
  const cu = [P.RespawnWithinExpedition, L.CreatureRespawnDelay];
  ctx.events.emit('map:request', { layout: 'seed', seed: 2 });
  const nhom = ctx.map.creatures.find((c) => c.contentId === 'DL-G01' && c.count >= 6);
  try {
    for (const bat of [false, true]) {
      Object.assign(P, { RespawnWithinExpedition: bat });
      L.CreatureRespawnDelay = 3;
      datMot('DL-G01', { x: nhom.x, z: nhom.z }, { x: nhom.x + 5, z: nhom.z }, 6);
      for (const c of ctx.creatures.slice(0, 4)) ctx.events.emit('creature:captured', { id: c.id });
      for (let i = 0; i < 2.8 / DT; i++) step({});
      assert.equal(ctx.creatures.length, 2);
      let moi = null;
      for (let i = 0; i < 3 / DT; i++) { step({}); if (!moi && ctx.creatures.length > 2) moi = ctx.creatures.slice(2).map((c) => Math.hypot(c.x - ctx.player.x, c.z - ctx.player.z)); }
      assert.equal(ctx.creatures.length, bat ? 6 : 2);
      if (bat) assert.ok(Math.min(...moi) > 13, `hiện ra cách người ${Math.min(...moi).toFixed(1)} u`);
    }
  } finally { Object.assign(P, { RespawnWithinExpedition: cu[0] }); L.CreatureRespawnDelay = cu[1]; }
});
