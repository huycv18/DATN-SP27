// GD-164: Scrapmaw chỉ lộ lõi khi cú đâm chạm vách hay trụ. Người đứng lưới khắp phòng, mỗi ô dụ một lần lộ.
import { test, assert, docJson } from './khung.mjs';
import * as map from '../src/map/index.mjs';
import * as creature from '../src/creature/index.mjs';
import { createWorld } from '../src/core/world.mjs';
import { napC1 } from '../src/data/chuong-1.mjs';
import { isFree } from '../src/creature/geometry.mjs';
import { BOSS } from '../src/creature/so-tam.mjs';

const DT = 0.02;
const data = docJson('../ban-giao/greybox-web/greybox-map.json');
const c1 = await napC1();
const MAU = c1.so.BossDefinition['BS-1'].MaxHP;
const CUA_SO = c1.so.BossPart['BS-1-LOI-NAC'].VulnerableDuration;
const PHONG = { minX: 40, maxX: 56, minZ: 0, maxZ: 12 };
const TRU = { x: 48, z: 6, r: 1 };

async function tran() {
  const setup = { init: (ctx) => { ctx.game = { where: 'trip', flags: {}, storage: { items: {} }, rooms: {} }; ctx.c1 = c1; } };
  const { ctx, step } = await createWorld(data, { modules: { params: setup, map, creature } });
  const nguoi = (x, z) => { ctx.player = { x, z, radius: 0.4, invulnerable: false }; };
  ctx.events.emit('scene:request', { to: 'cinder' });
  ctx.events.emit('door:open', { id: 'D2' });
  nguoi(41, 2);
  step({});
  for (const id of ['BS-1:NEO-N', 'BS-1:NEO-S', 'BS-1:NEO-E']) ctx.events.emit('creature:damage', { id, amount: 99, source: 'TOL-601' });
  for (let i = 0; i < 101; i++) step({});
  assert.equal(ctx.boss.state, 'p2');
  return { ctx, step, nguoi };
}

// Khe hở từ mép thân tới vật cản gần nhất, tính từ hình học của phòng chứ không dùng mã của boss.
const kheTru = (v) => Math.hypot(v.x - TRU.x, v.z - TRU.z) - TRU.r - v.radius;
function kheVach(ctx, v) {
  const r = v.radius;
  let khe = Math.min(v.x - r - PHONG.minX, PHONG.maxX - r - v.x, v.z - r - PHONG.minZ, PHONG.maxZ - r - v.z);
  for (const s of [...ctx.map.solids, ...ctx.map.doors.filter((d) => !d.open)]) { // cửa D3 đóng cũng là vách
    if (s.shape !== 'box') continue;
    const dx = Math.max(Math.abs(v.x - s.x) - s.w / 2, 0);
    const dz = Math.max(Math.abs(v.z - s.z) - s.d / 2, 0);
    khe = Math.min(khe, Math.hypot(dx, dz) - r);
  }
  return khe;
}

// Né cú lao: ô trống gần người nhất nằm ngoài vệt lao.
function neLao(ctx, v, at) {
  const g = (at.dirDeg * Math.PI) / 180;
  const p = ctx.player;
  for (let d = 0.5; d < 16; d += 0.5) {
    for (let k = 0; k < 16; k++) {
      const x = p.x + Math.cos((k * Math.PI) / 8) * d;
      const z = p.z + Math.sin((k * Math.PI) / 8) * d;
      if (x < 40.5 || x > 55.5 || z < 0.5 || z > 11.5 || Math.hypot(x - TRU.x, z - TRU.z) < 1.5) continue;
      if (Math.abs((x - v.x) * Math.sin(g) - (z - v.z) * Math.cos(g)) > v.radius + 0.8) return [x, z];
    }
  }
  return [p.x, p.z];
}

test('1000 cú đâm: lộ lõi thì thân đang chạm vách hay trụ, chạm thì lộ, ô nào cũng dụ được', async () => {
  const { ctx, step, nguoi } = await tran();
  const boss = ctx.creatures.find((c) => c.id === 'BS-1');
  const dem = { dam: 0, vach: 0, tru: 0, trung: 0, ham: 0 };
  const loi = [];
  let cham = null; // boss:vach trong bước vừa chạy
  let trung = false;
  ctx.events.on('boss:vach', (e) => { cham = e; });
  ctx.events.on('creature:hit', (e) => { if (e.type === 'scrapmaw_charge_wall') trung = true; }); // đang được miễn vẫn tính là trúng người

  let dau = null;
  const o = [];
  for (let x = 40.5; x <= 55.5; x += 0.5) {
    for (let z = 0.5; z <= 11.5; z += 0.5) if (Math.hypot(x - TRU.x, z - TRU.z) >= 1.5 && isFree(ctx.map, x, z, 0.4)) o.push([x, z]);
  }
  let lau = 0;
  for (const nua of [false, true]) { // lõi đầy: một cú hãm mỗi lượt. Còn nửa: hai
    if (nua) boss.hp = MAU / 2;
    for (const [ox, oz] of o) {
      let lo = false;
      let ne = null;
      let t = 0;
      for (; t < 90 && !lo; t += DT) {
        const truoc = { ten: boss.attack?.name, pha: boss.attack?.phase, lo: ctx.boss.exposed };
        // Đứng ở ô lúc cú lao khóa hướng, sau đó mới né.
        const at = boss.attack;
        if (at?.name.startsWith('scrapmaw_charge') && (at.phase === 'active' || (at.phase === 'telegraph' && at.t > 0.1))) ne ??= neLao(ctx, boss, at);
        else ne = null;
        nguoi(...(ne ?? [ox, oz]));
        cham = null;
        step({});
        const sau = boss.attack;
        const noi = `ô ${ox},${oz} thân ${boss.x.toFixed(2)},${boss.z.toFixed(2)}`;
        lo = ctx.boss.exposed && !truoc.lo;
        if (lo !== !!cham) loi.push(`lộ ${lo} mà boss:vach ${!!cham}, ${noi}`);
        if (lo && trung) loi.push(`trúng người mà vẫn lộ, ${noi}`);
        if (lo) {
          dem.dam++;
          dem[cham.noi]++;
          if (truoc.ten !== 'scrapmaw_charge_wall') loi.push(`lộ sau ${truoc.ten}, ${noi}`);
          if ((cham.noi === 'tru' ? kheTru(boss) : kheVach(ctx, boss)) > 0.1) loi.push(`lộ mà chưa chạm ${cham.noi}, ${noi}`);
          if (boss.x < 42 && boss.z > 4.4 && boss.z < 7.6) loi.push(`đâm vào chỗ cửa không có vách, ${noi}`);
          assert.ok(Math.abs(ctx.boss.exposedTime - CUA_SO) < DT * 2 && ctx.boss.staggered, `giây lộ ${ctx.boss.exposedTime}`);
        } else if (truoc.ten === 'scrapmaw_charge_wall' && truoc.pha === 'active' && !(sau?.name === truoc.ten && sau.phase === 'active')) {
          // Cú đâm thôi chạy mà không lộ: chỉ được vì trúng người.
          if (trung) dem.trung++;
          else loi.push(`cú đâm dừng giữa phòng hay chạm mà không lộ, khe vách ${kheVach(ctx, boss).toFixed(2)}, ${noi}`);
        }
        const ham = sau?.name.startsWith('scrapmaw_charge_') && sau.name !== 'scrapmaw_charge_wall';
        if (ham && sau.phase === 'active' && truoc.pha === 'telegraph') dau = { x: boss.x, z: boss.z };
        if (ham && sau.phase === 'recover' && truoc.pha === 'active') {
          dem.ham++;
          // Có lao thì đầu dừng cách vật cản phía trước gần đủ WallStopGap 1,5 u.
          const g = (sau.dirDeg * Math.PI) / 180;
          const mui = { x: boss.x + Math.cos(g) * 1.3, z: boss.z + Math.sin(g) * 1.3, radius: boss.radius };
          if (Math.hypot(boss.x - dau.x, boss.z - dau.z) > 0.4 && (kheVach(ctx, mui) < -0.05 || kheTru(mui) < -0.05)) loi.push(`cú hãm tới sát vật cản, ${noi}`);
        }
        if (!(sau?.name === 'scrapmaw_charge_wall')) trung = false;
      }
      if (!lo) loi.push(`ô ${ox},${oz} không dụ được trong 90 giây`);
      lau = Math.max(lau, t);
      if (loi.length > 8) break;
    }
  }
  console.log(`      ${o.length} ô x 2, ${dem.dam} lần lộ (vách ${dem.vach}, trụ ${dem.tru}), ${dem.trung} cú trúng người, ${dem.ham} cú hãm, lâu nhất ${lau.toFixed(0)} giây`);
  assert.deepEqual(loi.slice(0, 8), []);
  assert.ok(dem.dam >= 1000 && dem.vach > 0 && dem.tru > 0, JSON.stringify(dem));
});

test('Bảng cheat đánh lại giữa cú đâm: trận về đầu, không còn đòn hay cửa sổ nào treo', async () => {
  const { ctx, step, nguoi } = await tran();
  const boss = () => ctx.creatures.find((c) => c.id === 'BS-1');
  for (let t = 0; t < 30 && boss().attack?.name !== 'scrapmaw_charge_wall'; t += DT) { nguoi(52, 2); step({}); }
  assert.equal(boss().attack?.name, 'scrapmaw_charge_wall');
  ctx.events.emit('boss:cheat', { lam: 'lai' });
  nguoi(38, 6);
  step({});
  assert.equal(ctx.boss.state, 'idle');
  assert.ok(!ctx.boss.exposed && !ctx.boss.staggered && !boss().attack);
});

// attackStep cắt đòn khi hết ActiveDuration: cú đâm dài nhất (kể cả sượt mép trụ) phải tới vách trước lúc đó.
test('Cú đâm xuất phát và nhắm khắp mép phòng đều tới vách hay trụ trước khi hết ActiveDuration', async () => {
  const { ctx, step, nguoi } = await tran();
  const boss = ctx.creatures.find((c) => c.id === 'BS-1');
  const HET = c1.AttackPattern.find((a) => a.AttackPatternID === 'scrapmaw_charge_wall').ActiveDuration;
  let cham = false;
  ctx.events.on('boss:vach', () => { cham = true; });
  const vien = [];
  const m = boss.radius + 0.2; // thân sát vách mà không lún
  for (let k = 0; k <= 8; k++) vien.push([40 + m + (k / 8) * (16 - 2 * m), m], [40 + m + (k / 8) * (16 - 2 * m), 12 - m]);
  for (let k = 1; k < 6; k++) vien.push([40 + m, m + (k / 6) * (12 - 2 * m)], [56 - m, m + (k / 6) * (12 - 2 * m)]);
  const dung = () => { nguoi(52, 2); ctx.player.invulnerable = true; step({}); };
  let [so, lau, xa] = [0, 0, 0];
  const loi = [];
  for (const [sx, sz] of vien) {
    for (const [dx, dz] of vien) {
      if (Math.hypot(sx - dx, sz - dz) < 6) continue;
      // Chờ cú mở lượt đang hồi, rồi đặt thân và người: cú đâm kế tiếp khóa hướng từ đó.
      for (let n = 0; n < 1500 && !(boss.attack?.phase === 'recover' && boss.attack.name === 'scrapmaw_charge_long'); n++) dung();
      let n = 0;
      for (; n < 100 && boss.attack?.name === 'scrapmaw_charge_long'; n++) {
        Object.assign(boss, { x: sx, z: sz });
        nguoi(dx, dz);
        ctx.player.invulnerable = true;
        step({});
      }
      if (boss.attack?.name !== 'scrapmaw_charge_wall') continue; // trụ che hay đầu đường là cửa D2
      cham = false;
      let [giay, quang, x, z] = [0, 0, boss.x, boss.z];
      while (boss.attack?.name === 'scrapmaw_charge_wall') {
        const lao = boss.attack.phase === 'active';
        dung();
        if (lao) { giay += DT; quang += Math.hypot(boss.x - x, boss.z - z); }
        [x, z] = [boss.x, boss.z];
      }
      so++;
      [lau, xa] = [Math.max(lau, giay), Math.max(xa, quang)];
      if (!cham) loi.push(`từ ${sx.toFixed(1)},${sz} nhắm ${dx.toFixed(1)},${dz}: dừng ở ${x.toFixed(2)},${z.toFixed(2)} sau ${giay.toFixed(2)} giây`);
    }
  }
  console.log(`      ${so} cú, dài nhất ${xa.toFixed(1)} u, lâu nhất ${lau.toFixed(2)} giây trên ${HET} giây`);
  assert.deepEqual(loi.slice(0, 8), []);
  assert.ok(so > 200 && xa > 11 && lau < HET - 0.1, `${so} cú, ${xa.toFixed(1)} u, ${lau.toFixed(2)} giây`);
});

// Thân to thì lối giữa trụ và vách chỉ còn trống chừng 0,8 u: đuổi người khắp phòng phải qua được cả hai lối, không kẹt, không lún.
test('Đuổi người vòng quanh trụ qua cả hai lối sát vách: không kẹt, thân không lún vào vách hay trụ quá 0,3 u', async () => {
  const { ctx, step, nguoi } = await tran();
  const boss = ctx.creatures.find((c) => c.id === 'BS-1');
  const cho = [[54.5, 1], [41.5, 1], [54.5, 11], [41.5, 11], [48, 1], [48, 11], [54.5, 6], [41.5, 6]];
  const qua = { duoi: 0, tren: 0 };
  let [lun, lau, x0] = [0, 0, boss.x];
  for (const [x, z] of [...cho, ...cho, ...cho.toReversed()]) {
    let t = 0;
    for (; t < 30; t += DT) {
      nguoi(x, z);
      ctx.player.invulnerable = true;
      step({});
      lun = Math.min(lun, kheTru(boss), kheVach(ctx, boss));
      if ((x0 - TRU.x) * (boss.x - TRU.x) < 0) qua[boss.z < TRU.z ? 'duoi' : 'tren']++; // vừa đi ngang qua trụ
      x0 = boss.x;
      if (Math.hypot(boss.x - x, boss.z - z) < BOSS.chaseStop + 0.5) break;
    }
    assert.ok(t < 30, `không tới được người ở ${x},${z}: kẹt ở ${boss.x.toFixed(2)},${boss.z.toFixed(2)}`);
    lau = Math.max(lau, t);
  }
  console.log(`      qua lối z nhỏ ${qua.duoi} lần, lối z lớn ${qua.tren} lần, lâu nhất ${lau.toFixed(1)} giây, lún sâu nhất ${(-lun).toFixed(2)} u`);
  assert.ok(qua.duoi > 0 && qua.tren > 0, 'phải đi qua cả hai lối');
  assert.ok(lun > -0.3, `thân lún ${(-lun).toFixed(2)} u`);
});
