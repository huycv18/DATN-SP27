// Test phần người chơi (Dev 2). Ca tính tay dùng ctx giả và số đóng băng ở SO.
// Phần cuối chạy trên vật rắn của map thật.
import { readFileSync } from 'node:fs';
import { test, assert, gan, docJson, busGia, khoaNgauNhien } from './khung.mjs';
import { init, step } from '../src/player/index.mjs';
import { contactWith } from '../src/player/collision.mjs';
import { dungBang } from '../src/params/index.mjs';
import { loadMapData } from '../src/map/load.mjs';
import { buildMap, fallbackLayout } from '../src/map/build.mjs';
import { createWorld, createStepper, advanceSim } from '../src/core/index.mjs';
import { createPhuNap } from '../src/render/phu-nap.mjs';

const DT = 1 / 50;
const SO = {
  'PlayerMovement.MaxMoveSpeed': 6, 'PlayerMovement.Acceleration': 18, 'PlayerMovement.Deceleration': 12,
  'PlayerMovement.BrakeDeceleration': 16, 'PlayerMovement.CornerCorrection': 0.25, 'PlayerMovement.WallSlide': true,
  'PlayerMovement.ExternalForceSpeedCap': 12, 'PlayerMovement.TurnSpeed': 720,
  'PlayerExtra.BodyRadius': 0.4, 'PlayerExtra.ReverseAccelerationMultiplier': 1.5, 'PlayerExtra.StuckEjectTime': 2,
  'DashProfile.DashSpeed': 15, 'DashProfile.DashDuration': 0.22, 'DashProfile.DashCooldown': 1.2,
  'DashProfile.DashOxyCost': 4, 'DashProfile.InvulnerabilityDuration': 0.2,
  'OxygenProfile.OxygenCapacity': 330, 'OxygenProfile.BaseConsumption': 1,
  'OxyWarningProfile.LowThreshold': 0.5, 'OxyWarningProfile.CriticalThreshold': 0.25, 'OxyWarningProfile.EmergencyThreshold': 0.1,
  'ExtractionProfile.RecallDiscoveryRadius': 30, 'ExtractionProfile.RecallActivationRange': 1.5,
  'ExtractionProfile.RecallCancelRange': 2.5, 'ExtractionProfile.RecallHoldDuration': 5,
  'OxygenConsumable.RestoreAmount': 40, 'OxygenConsumable.UseHoldDuration': 1.5,
  'OxygenConsumable.MaxCarryPerTrip': 2, 'OxygenConsumable.TotalRestoreCapRatio': 0.25,
  'GreyboxRules.StartOxygenConsumableCount': 2, // game mặc định 0, ca tính tay cần có bình
  'OxygenCache.RestoreAmount': 60, 'OxygenCache.UseDuration': 2, 'OxygenCache.UseLimitPerTrip': 1,
  'InventoryRules.PickupInteractionRadius': 1.5, 'CargoStats.CapacityKg': 30,
};

function tao({ so = {}, map = {}, hazards = [] } = {}) {
  const ctx = {
    params: { ...SO, ...so }, events: busGia(), input: {}, hazards,
    map: {
      spawn: { x: 100, z: 100 }, bounds: { minX: 0, maxX: 1000, minZ: 0, maxZ: 1000 },
      corridor: { minX: 0, maxX: 6, minZ: 0, maxZ: 1000 }, zones: [], solids: [], beacons: [], caches: [], nodes: [], ...map,
    },
  };
  init(ctx);
  return ctx;
}
// Chạy n bước. dash và interact là phím vừa bấm nên chỉ có ở bước đầu.
function chay(ctx, n = 1, input = {}) {
  for (let i = 0; i < n; i++) {
    ctx.input = { moveX: 0, moveZ: 0, aimX: 0, aimZ: 0, aimActive: false, ...input, ...(i ? { dash: false, interact: false } : {}) };
    step(ctx, DT);
  }
  return ctx.player;
}
const su = (ctx, ten) => ctx.events.log.filter((e) => e.ten === ten);
const phat = (ctx, hit) => ctx.events.emit('hazard:hit', { id: 'h', pushMode: 'hit', oxyLoss: 0, pushX: 0, pushZ: 0, pushTime: 0, stunTime: 0, ...hit });
const sang = { moveX: 1 };
const ngam = { aimActive: true, aimX: 200, aimZ: 100 };
const hop = (id, x, z, w, d, rotDeg = 0) => ({ id, shape: 'box', x, z, w, d, rotDeg });

test('chờ hình giữ nguyên Oxy và giờ bay, mở màn thì chạy tiếp một bước', () => {
  const main = readFileSync(new URL('../src/main.mjs', import.meta.url), 'utf8');
  assert.ok(main.includes('advanceSim(stepper, seconds, ctx.debug?.paused || ctx.render.stats.cho, docInput)'));
  const ctx = tao();
  const phu = createPhuNap();
  let buoc = 0;
  const stepper = createStepper(() => { chay(ctx); buoc++; });
  const oxy = ctx.player.oxygen;
  for (let nay = 0; nay < 2000; nay += 250) {
    advanceSim(stepper, 0.25, phu(ctx.map, nay, () => true));
  }
  assert.equal(buoc, 0);
  assert.equal(ctx.player.oxygen, oxy);
  advanceSim(stepper, DT, phu(ctx.map, 2000, () => false));
  assert.equal(buoc, 1);
  gan(ctx.player.oxygen, oxy - DT);
});

test('ca 1: choáng giữa lúc bay thì trôi theo Deceleration, không theo số tự hãm', () => {
  const ctx = tao();
  chay(ctx, 50, sang);
  phat(ctx, { stunTime: 1 });
  const truoc = chay(ctx, 1, sang).vx;
  chay(ctx, 10, sang);
  gan(truoc - ctx.player.vx, 12 * 10 * DT);
  assert.equal(ctx.player.mode, 'stunned');
});

test('ca 2 (GD-172): thả phím từ 4,8 u/s tự hãm 0,3 s, đi thêm 0,72 u, có động tác', () => {
  const ctx = tao({ so: { 'PlayerMovement.MaxMoveSpeed': 4.8 } });
  const x0 = chay(ctx, 50, sang).x;
  chay(ctx, 14);
  assert.ok(ctx.player.vx > 0);
  assert.equal(ctx.player.mode, 'braking');
  chay(ctx, 1);
  gan(ctx.player.vx, 0);
  gan(ctx.player.x - x0, 0.72);
  assert.equal(ctx.player.mode, 'flying');
});

test('GD-172: bấm hướng mới thì ngắt hãm, trôi chậm và bị luồng đẩy thì không diễn', () => {
  const ctx = tao();
  chay(ctx, 50, sang);
  chay(ctx, 3);
  assert.equal(ctx.player.mode, 'braking');
  chay(ctx, 1, { moveZ: 1 });
  assert.equal(ctx.player.mode, 'flying');
  const cham = tao();
  chay(cham, 3, sang);
  chay(cham, 1);
  assert.ok(cham.player.vx > 0);
  assert.equal(cham.player.mode, 'flying', 'buông lúc trôi chậm');
  const gio = tao({ hazards: [{ id: 'g', pushMode: 'flow', phase: 'active', shape: 'box', startX: 0, x: 100, z: 100, w: 1000, d: 1000, rotDeg: 0, pushX: 2, pushZ: 0 }] });
  chay(gio, 50, sang);
  chay(gio, 3);
  assert.equal(gio.player.mode, 'flying', 'đang trong luồng');
});

test('GD-172: đang bị luồng hay cú đẩy thì thả tay giảm tốc Deceleration, không hãm 16', () => {
  const luong = [{ id: 'g', pushMode: 'flow', phase: 'active', shape: 'box', startX: 0, x: 100, z: 100, w: 1000, d: 1000, rotDeg: 0, pushX: 2, pushZ: 0 }];
  for (const [ten, hazards, day] of [['luồng', luong, false], ['cú đẩy', [], true]]) {
    const ctx = tao({ hazards });
    chay(ctx, 50, sang);
    if (day) { phat(ctx, { pushX: 0, pushZ: 2, pushTime: 2 }); chay(ctx, 1, sang); }
    const v = ctx.player.vx;
    chay(ctx, 1);
    gan(v - ctx.player.vx, SO['PlayerMovement.Deceleration'] * DT, 1e-6, ten);
  }
});

test('ca 3: đạt 6 u/s ở 0,333 s, đảo chiều về 0 sau 0,222 s và đi thêm 0,67 u', () => {
  const ctx = tao();
  chay(ctx, 16, sang);
  assert.ok(ctx.player.vx < 6);
  chay(ctx, 1, sang);
  gan(ctx.player.vx, 6);
  gan(ctx.player.x - 100, 1 + 6 * (0.34 - 1 / 3));
  const x0 = ctx.player.x;
  let xa = x0;
  for (let i = 0; i < 15; i++) xa = Math.max(xa, chay(ctx, 1, { moveX: -1 }).x);
  gan(xa - x0, 36 / 54, 0.002);
  assert.ok(ctx.player.vx < 0);
});

test('ca 4: Dash 11 bước đi 3,30 u, buông tổng 4,80 u', () => {
  const ctx = tao();
  chay(ctx, 11, { ...ngam, dash: true });
  gan(ctx.player.x, 103.3);
  assert.equal(ctx.player.dashing, false);
  gan(ctx.player.vx, 6);
  chay(ctx, 40);
  gan(ctx.player.x, 104.8); // không giữ phím nào nên không phải thả tay: vẫn Deceleration
});

test('Dash theo hướng bay, đứng yên theo hướng ngắm', () => {
  const ctx = tao();
  chay(ctx, 11, { ...ngam, moveZ: 1, dash: true });
  gan(ctx.player.z, 103.3);
  gan(ctx.player.x, 100);
});

test('Dash: Oxy phải lớn hơn chi phí, hồi 60 bước tính từ đầu cú Dash', () => {
  const ctx = tao();
  chay(ctx);
  ctx.player.oxygen = 4;
  chay(ctx, 1, { ...ngam, dash: true });
  assert.equal(su(ctx, 'player:dash').length, 0);
  ctx.player.oxygen = 4.05;
  chay(ctx, 1, { ...ngam, dash: true });
  assert.equal(su(ctx, 'player:dash').length, 1);
  const c = tao();
  chay(c, 1, { ...ngam, dash: true });
  chay(c, 58);
  chay(c, 1, { ...ngam, dash: true });
  assert.equal(su(c, 'player:dash').length, 1, 'bước 60 còn đang hồi');
  chay(c, 1, { ...ngam, dash: true });
  assert.equal(su(c, 'player:dash').length, 2, 'bước 61 đã hồi');
});

test('ca 5: miễn hại ở bước 1 đến 10 của Dash, bước 11 thì mất Oxy', () => {
  const ctx = tao();
  chay(ctx, 9, { ...ngam, dash: true });
  assert.equal(ctx.player.invulnerable, true);
  const truoc = ctx.player.oxygen;
  phat(ctx, { oxyLoss: 12 });
  chay(ctx, 1);
  gan(truoc - ctx.player.oxygen, DT);
  assert.equal(ctx.player.invulnerable, false, 'cờ báo trước cho bước 11');
  phat(ctx, { oxyLoss: 12 });
  chay(ctx, 1);
  gan(truoc - ctx.player.oxygen, 2 * DT + 12);
});

test('ca 6a: trượt vách 45 độ còn 4,24 u/s', () => {
  const ctx = tao({ map: { solids: [hop('vach', 103, 100, 2, 200)] } });
  chay(ctx, 100, { moveX: Math.SQRT1_2, moveZ: Math.SQRT1_2 });
  gan(ctx.player.x, 101.6, 0.001);
  gan(ctx.player.vz, 6 * Math.SQRT1_2, 1e-6);
  gan(ctx.player.vx, 0, 1e-6);
  assert.equal(su(ctx, 'player:collide').length, 1, 'chỉ phát lúc bắt đầu chạm');
});

test('ca 6b: hộp dày 0,1 u không bị xuyên kể cả ở 60 u/s, tâm dừng cách mặt 0,40 u', () => {
  for (const v of [15, 60]) {
    const ctx = tao({ so: { 'DashProfile.DashSpeed': v }, map: { solids: [hop('mong', 102, 100, 0.1, 10)] } });
    chay(ctx, 11, { ...ngam, dash: true });
    gan(ctx.player.x, 102 - 0.05 - 0.4, 0.001, `v=${v}`);
  }
});

test('nới góc: lấn 0,2 u thì lách qua giữ tốc độ, lấn 0,35 u thì va', () => {
  const bay = (lan, so) => {
    const ctx = tao({ so, map: { spawn: { x: 100, z: 101.4 - lan }, solids: [hop('g', 103, 100, 2, 2)] } });
    chay(ctx, 60, sang);
    return ctx;
  };
  const qua = bay(0.2);
  assert.equal(su(qua, 'player:collide').length, 0);
  gan(qua.player.z, 101.4, 0.001);
  gan(qua.player.vx, 6);
  assert.equal(su(bay(0.35), 'player:collide').length, 1);
  assert.equal(su(bay(0.2, { 'PlayerMovement.CornerCorrection': 0 }), 'player:collide').length, 1);
});

test('hộp xoay: rotDeg dương quay từ +X sang +Z, bay vào thì trượt dọc mặt', () => {
  const ctx = tao({ map: { solids: [hop('xoay', 104, 100, 1, 12, 45)] } });
  chay(ctx, 50, sang);
  const u = Math.SQRT1_2;
  const doc = (ctx.player.x - 104) * u + (ctx.player.z - 100) * u;
  gan(doc, -0.9, 0.002);
  assert.ok(ctx.player.vz < -2.9, `vz = ${ctx.player.vz}`);
});

test('nêm: hai vách ép lại thì đứng yên, không lọt, không phát va chạm liên tục', () => {
  const ctx = tao({ map: { solids: [hop('tren', 103, 101, 6, 0.4, -20), hop('duoi', 103, 99, 6, 0.4, 20)] } });
  chay(ctx, 200, sang);
  gan(Math.hypot(ctx.player.vx, ctx.player.vz), 0, 1e-6);
  for (const s of ctx.map.solids) assert.ok((contactWith(s, ctx.player.x, ctx.player.z, 0.4)?.pen ?? 0) < 0.001);
  assert.ok(su(ctx, 'player:collide').length <= 2);
});

test('tự gỡ kẹt: còn lún quá 2 giây thì đẩy ra chỗ trống', () => {
  const tron = (id, x) => ({ id, shape: 'circle', x, z: 100, r: 1 });
  const ctx = tao({ map: { spawn: { x: 100, z: 100 }, solids: [tron('a', 98.8), tron('b', 101.2)] } });
  const lun = () => Math.max(0, ...ctx.map.solids.map((s) => contactWith(s, ctx.player.x, ctx.player.z, 0.4)?.pen ?? 0));
  chay(ctx, 100);
  assert.ok(lun() > 0.02);
  chay(ctx, 2);
  assert.ok(lun() <= 0.001, `lún ${lun()}`);
});

test('ca Oxy: cảnh báo ở giây 165, 247,5, 297, thất bại ở giây 330', () => {
  const ctx = tao();
  const moc = [];
  ctx.events.on('oxygen:warning', ({ level }) => moc.push([level, ctx.trip.time]));
  chay(ctx, 16499);
  assert.equal(ctx.trip.state, 'flying');
  chay(ctx, 1);
  assert.equal(ctx.trip.state, 'failed');
  assert.equal(ctx.trip.exitKind, 'oxygen');
  assert.equal(ctx.player.oxygen, 0);
  assert.deepEqual(moc.map((m) => m[0]), [50, 25, 10]);
  [165, 247.5, 297].forEach((t, i) => gan(moc[i][1], t, 1e-6));
  assert.equal(su(ctx, 'trip:end').length, 1);
});

test('GD-179: Oxy hao theo quãng cách trạm, chỉ ở The Wake, Suit bớt nửa, không nhân đòn và Dash, kéo và môi trường nhân chồng', () => {
  const OxygenDistance = [[80, 1], [240, 1.1], [480, 1.25]].map(([Distance, ConsumptionMultiplier]) => ({ Distance, ConsumptionMultiplier }));
  const o = (d, so = {}, map = {}) => { const ctx = tao({ so, map: { scene: 'wake', ...map } }); ctx.c1 = { OxygenDistance }; chay(ctx); ctx.player.x = 100 + d; return ctx; };
  const mat = (ctx, input) => { const truoc = ctx.player.oxygen; chay(ctx, 1, input); return truoc - ctx.player.oxygen; };
  for (const [d, he] of [[0, 1], [80, 1], [160, 1.05], [240, 1.1], [400, 1.2], [480, 1.25], [800, 1.25]]) gan(mat(o(d)) / DT, he, 1e-6);
  gan(mat(o(480, {}, { scene: 'cinder' })) / DT, 1, 1e-6);
  gan(mat(o(480, { 'SuitStats.DistanceOxyReduction': 0.5 })) / DT, 1.125, 1e-6);
  gan(mat(o(480, { 'OxygenDistance.CheatHaoXa': 4 })) / DT, 2, 1e-6);
  gan(mat(o(480, { 'EnvironmentProfile.BaseOxyMultiplier': 2 })) / DT, 2.5, 1e-6);
  const dash = o(480);
  gan(mat(dash, { ...ngam, dash: true }), 4 + 1.25 * DT, 1e-3);
  const don = o(480);
  phat(don, { oxyLoss: 8 });
  gan(mat(don), 8 + 1.25 * DT, 1e-6);
});

test('ca 7: chuyến mẫu 90 s, 3 Dash, đòn 8 và 12, một bình thì còn 248', () => {
  const ctx = tao();
  for (let buoc = 1; buoc <= 4500; buoc++) {
    if (buoc === 1000) phat(ctx, { oxyLoss: 8 });
    if (buoc === 1200) phat(ctx, { oxyLoss: 12 });
    chay(ctx, 1, { ...ngam, dash: buoc === 100 || buoc === 500 || buoc === 900, useOxygenHeld: buoc >= 2000 && buoc < 2100 });
  }
  gan(ctx.trip.time, 90);
  gan(ctx.player.oxygen, 248, 1e-6);
  assert.equal(ctx.player.bottles, 1);
});

const beacon = () => ({ map: { beacons: [{ id: 'B', x: 101, z: 100 }] } });
const giuF = { recallHeld: true };

test('ca 8: giữ F với Oxy 5,00 thì bước 250 thoát, với 4,98 thì bước 249 thất bại', () => {
  for (const [oxy, buoc, ketQua] of [[5, 250, 'extracted'], [4.98, 249, 'failed']]) {
    const ctx = tao(beacon());
    chay(ctx);
    ctx.player.oxygen = oxy;
    chay(ctx, buoc - 1, giuF);
    assert.equal(ctx.trip.state, 'flying', `oxy ${oxy}`);
    chay(ctx, 1, giuF);
    assert.equal(ctx.trip.state, ketQua, `oxy ${oxy}`);
    if (ketQua === 'extracted') {
      assert.equal(ctx.trip.exitKind, 'beacon');
      gan(ctx.player.oxygen, 0.02, 1e-6);
    }
  }
});

test('Recall: thấy Beacon trong 30 u, thả F ở giây 4 thì làm lại đủ 5 giây', () => {
  const ctx = tao(beacon());
  chay(ctx, 200, giuF);
  assert.deepEqual(ctx.trip.beaconsFound, ['B']);
  gan(ctx.player.hold.progress, 0.8);
  chay(ctx);
  assert.equal(ctx.player.hold, null);
  assert.equal(su(ctx, 'recall:cancel')[0].data.reason, 'release');
  chay(ctx, 249, giuF);
  assert.equal(ctx.trip.state, 'flying');
  chay(ctx, 1, giuF);
  assert.equal(ctx.trip.exitKind, 'beacon');
});

test('luật mới: đòn trúng đúng bước Recall xong thì vẫn thoát, không mất Oxy', () => {
  const ctx = tao(beacon());
  chay(ctx, 249, giuF);
  const oxy = ctx.player.oxygen;
  phat(ctx, { oxyLoss: 12 });
  chay(ctx, 1, giuF);
  assert.equal(ctx.trip.state, 'extracted');
  gan(ctx.player.oxygen, oxy);
});

test('đòn trước bước hoàn tất thì hủy Recall, H03 thì không hủy', () => {
  const ctx = tao(beacon());
  chay(ctx, 100, giuF);
  phat(ctx, { pushMode: 'flow', type: 'H03' });
  chay(ctx, 1, giuF);
  gan(ctx.player.hold.progress, 101 / 250);
  phat(ctx, { oxyLoss: 8 });
  chay(ctx, 1, giuF);
  assert.equal(ctx.player.hold, null);
  assert.equal(su(ctx, 'recall:cancel')[0].data.reason, 'hit');
});

const luong = (push) => ({
  id: 'v', pushMode: 'flow', phase: 'active', startX: 0, startZ: 100, endX: 1000, endZ: 100, width: 3, pushX: push, pushZ: 0,
});

test('bị luồng đẩy ra quá 2,5 u thì hủy Recall theo khoảng cách', () => {
  const ctx = tao({ ...beacon(), hazards: [luong(-1)] });
  chay(ctx, 74, giuF);
  assert.ok(ctx.player.hold);
  chay(ctx, 5, giuF);
  assert.equal(ctx.player.hold, null);
  assert.equal(su(ctx, 'recall:cancel')[0].data.reason, 'range');
});

test('H03: đẩy 6 thì bay ngược đứng tại chỗ, đẩy 4 thì còn 2, trần lực ngoài 12', () => {
  for (const [push, vx] of [[-6, 0], [-4, 2], [4, 10], [20, 18]]) {
    const ctx = tao({ hazards: [luong(push)] });
    chay(ctx, 40, sang);
    gan(ctx.player.vx, vx, 1e-6, `đẩy ${push}`);
  }
});

test('H01: đẩy 4 u/s trong pushTime rồi tắt dần 12 u/s2', () => {
  const ctx = tao();
  chay(ctx);
  phat(ctx, { oxyLoss: 8, pushX: 4, pushTime: 0.25 });
  chay(ctx, 60);
  gan(ctx.player.x - 100, 4 * 13 * DT + 16 / 24, 1e-6);
  gan(ctx.player.forceX, 0);
});

test('choáng 0,5 s: chặn bay, Dash, nhặt, vẫn trôi và giảm tốc 12, rồi đi lại được', () => {
  const node = { id: 'n', x: 103, z: 100, contentId: 'SLV-101', holdSeconds: 0, averageKg: 0.92 };
  const ctx = tao({ map: { nodes: [node] } });
  chay(ctx, 25, sang);
  const x0 = ctx.player.x;
  node.x = x0 + 1;
  phat(ctx, { oxyLoss: 12, stunTime: 0.5 });
  chay(ctx, 1, sang);
  assert.equal(ctx.player.mode, 'stunned');
  const x1 = ctx.player.x;
  chay(ctx, 25, { ...sang, dash: true, interact: true, interactHeld: true });
  gan(ctx.player.vx, 0, 1e-6);
  gan(ctx.player.x - x1, 1.5, 1e-6);
  assert.equal(su(ctx, 'player:dash').length, 0);
  assert.equal(ctx.trip.nodesDone.length, 0);
  chay(ctx, 5, sang);
  assert.ok(ctx.player.vx > 0);
});

test('Corridor: bấm E thì về, bay ngang qua không bị kéo về', () => {
  const ctx = tao({ map: { spawn: { x: 3, z: 100 } } });
  chay(ctx, 100, sang);
  assert.equal(ctx.trip.state, 'flying');
  assert.equal(su(ctx, 'corridor:exit').length, 1);
  chay(ctx, 200, { moveX: -1 });
  assert.equal(ctx.player.prompt.type, 'return');
  chay(ctx, 1, { interact: true });
  assert.equal(ctx.trip.exitKind, 'corridor');
  assert.equal(ctx.player.mode, 'exited');
});

// Ra khỏi Corridor rồi quay lại, để nút về trạm được bật.
function raRoiVe(ctx, x = 3) {
  chay(ctx);
  ctx.events.emit('player:teleport', { x: 100, z: 100 });
  chay(ctx);
  ctx.events.emit('player:teleport', { x, z: 100 });
  chay(ctx);
}

test('nút về trạm: đầu chuyến đứng trong Corridor thì chưa có, ra rồi vào mới có', () => {
  const ctx = tao({ map: { spawn: { x: 3, z: 100 } } });
  chay(ctx, 1, { interact: true });
  assert.equal(ctx.trip.state, 'flying');
  assert.equal(ctx.player.prompt, null);
  raRoiVe(ctx);
  assert.equal(ctx.player.prompt.type, 'return');
  chay(ctx, 1, { interact: true });
  assert.equal(ctx.trip.exitKind, 'corridor');
});

test('số bình đầu chuyến: mặc định 0, không quá 2', () => {
  assert.equal(tao({ so: { 'GreyboxRules.StartOxygenConsumableCount': undefined } }).player.bottles, 0);
  assert.equal(tao({ so: { 'GreyboxRules.StartOxygenConsumableCount': 5 } }).player.bottles, 2);
  assert.equal(tao({ so: { 'GreyboxRules.StartOxygenConsumableCount': -1 } }).player.bottles, 0);
});

test('miễn hại của Dash chặn mất Oxy, cú hất và Choáng, không chặn luồng H03', () => {
  const luong = { id: 'v', pushMode: 'flow', phase: 'active', startX: 90, startZ: 100, endX: 120, endZ: 100, radius: 5, width: 10, pushX: 0, pushZ: 4 };
  const ctx = tao({ hazards: [luong] });
  chay(ctx, 1, { ...ngam, dash: true });
  phat(ctx, { oxyLoss: 12, pushX: -4, stunTime: 0.5 });
  chay(ctx, 1, ngam);
  gan(ctx.player.oxygen, 330 - 4 - 2 * DT, 1e-6);
  gan(ctx.player.stunTime, 0);
  gan(ctx.player.forceX, 0);
  gan(ctx.player.forceZ, 4);
});

test('H01 không có thời gian đẩy: một cú hất 4 u/s, giảm tốc 12, trôi thêm 0,67 u', () => {
  const ctx = tao();
  chay(ctx);
  phat(ctx, { pushX: 4, pushTime: 0 });
  chay(ctx, 1);
  gan(ctx.player.forceX, 4);
  chay(ctx, 30);
  gan(ctx.player.forceX, 0);
  gan(ctx.player.x - 100, 16 / 24, 0.002);
});

test('bình đang giữ mà trúng đòn thì hủy, bình chưa mất', () => {
  const ctx = tao();
  chay(ctx);
  ctx.player.oxygen = 100;
  chay(ctx, 30, { useOxygenHeld: true });
  phat(ctx, { oxyLoss: 8 });
  chay(ctx, 1, { useOxygenHeld: true });
  assert.equal(ctx.player.hold, null);
  assert.equal(ctx.player.bottles, 2);
  assert.equal(su(ctx, 'oxygen:restore').length, 0);
});

test('Corridor: bấm E đúng bước Oxy về 0 thì đã thoát, không bấm thì thất bại', () => {
  for (const [bam, ketQua] of [[true, 'extracted'], [false, 'failed']]) {
    const ctx = tao({ map: { spawn: { x: 3, z: 100 } } });
    raRoiVe(ctx);
    ctx.player.oxygen = 0.01;
    phat(ctx, { oxyLoss: 8 });
    chay(ctx, 1, { interact: bam });
    assert.equal(ctx.trip.state, ketQua);
  }
});

test('ca 9: bình dùng lúc Oxy 310 chỉ hồi 20 và vẫn mất bình, giữ G mãi không uống bình thứ hai', () => {
  const ctx = tao();
  chay(ctx);
  ctx.player.oxygen = 310 + 74 * DT;
  chay(ctx, 75, { useOxygenHeld: true });
  gan(su(ctx, 'oxygen:restore')[0].data.amount, 20);
  gan(ctx.player.oxygen, 330 - DT, 1e-6);
  assert.equal(ctx.player.bottles, 1);
  chay(ctx, 200, { useOxygenHeld: true });
  assert.equal(ctx.player.bottles, 1);
});

test('bình: trần tổng hồi, Dash thì hủy, Oxy đầy thì không dùng', () => {
  const ctx = tao({ so: { 'OxygenConsumable.TotalRestoreCapRatio': 0.2 } });
  chay(ctx, 1, { useOxygenHeld: true });
  assert.equal(ctx.player.hold, null, 'Oxy đầy thì không dùng');
  chay(ctx);
  ctx.player.oxygen = 100;
  chay(ctx, 75, { useOxygenHeld: true });
  chay(ctx);
  chay(ctx, 75, { useOxygenHeld: true });
  assert.deepEqual(su(ctx, 'oxygen:restore').map((e) => e.data.amount), [40, 26]);
  const c = tao();
  chay(c);
  c.player.oxygen = 100;
  chay(c, 30, { useOxygenHeld: true });
  chay(c, 1, { ...ngam, useOxygenHeld: true, dash: true });
  assert.equal(c.player.hold, null);
  assert.equal(c.player.bottles, 2);
});

test('Cache: giữ E 2 giây, hồi 60, một lần', () => {
  const ctx = tao({ map: { caches: [{ id: 'C', x: 101, z: 100 }] } });
  chay(ctx);
  ctx.player.oxygen = 100;
  chay(ctx, 99, { interactHeld: true });
  assert.equal(ctx.trip.cachesUsed.length, 0);
  chay(ctx, 1, { interactHeld: true });
  gan(ctx.player.oxygen, 100 - 99 * DT + 60 - DT, 1e-6);
  chay(ctx, 200, { interactHeld: true });
  assert.equal(su(ctx, 'oxygen:restore').length, 1);
});

const haiNode = () => [
  { id: 'n1', x: 100.5, z: 100, contentId: 'SLV-101', holdSeconds: 0, averageKg: 0.92 },
  { id: 'n2', x: 99, z: 100, contentId: 'SLV-102', holdSeconds: 4.5, averageKg: 2.4 },
];

test('node: nhặt tay bấm là lấy, khoáng giữ E 4,5 giây, đầy kg thì không lấy', () => {
  const ctx = tao({ map: { nodes: haiNode() } });
  chay(ctx, 1, { interact: true, interactHeld: true });
  assert.deepEqual(ctx.trip.nodesDone.map((d) => d.markerId), ['n1']);
  assert.equal(ctx.trip.nodesDone[0].contentId, 'SLV-101');
  gan(ctx.trip.nodesDone[0].t, ctx.trip.time);
  chay(ctx);
  chay(ctx, 224, { interactHeld: true });
  assert.equal(ctx.trip.nodesDone.length, 1);
  chay(ctx, 1, { interactHeld: true });
  assert.deepEqual(ctx.trip.nodesDone.map((d) => d.markerId), ['n1', 'n2']);
  gan(ctx.trip.cargoKg, 3.32);
  assert.equal(su(ctx, 'node:done').length, 2);

  const day = tao({ so: { 'CargoStats.CapacityKg': 3 }, map: { nodes: haiNode() } });
  chay(day, 1, { interact: true });
  chay(day, 300, { interactHeld: true });
  assert.deepEqual(day.trip.nodesDone.map((d) => d.markerId), ['n1']);
  assert.equal(day.player.prompt.type, 'full');
});

test('làm lại: chuyến đang bay kết thúc quit rồi về điểm đầu, đủ Oxy', () => {
  const ctx = tao();
  chay(ctx, 100, sang);
  ctx.events.emit('trip:reset', {});
  assert.deepEqual(su(ctx, 'trip:end')[0].data, { state: 'quit', exitKind: 'quit' });
  assert.equal(ctx.trip.state, 'ready');
  gan(ctx.player.x, 100);
  gan(ctx.player.oxygen, 330);
  chay(ctx);
  assert.equal(ctx.trip.steps, 1);
  ctx.events.emit('player:teleport', { x: 50, z: 60 });
  assert.equal(ctx.player.x, 50);
  assert.equal(ctx.player.vx, 0);
});

test('thiếu khóa bắt buộc trong params thì báo tên khóa', () => {
  assert.throws(() => tao({ so: { 'DashProfile.DashSpeed': null } }), /DashProfile\.DashSpeed/);
});

// Ngẫu nhiên có seed cho test.
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const data = docJson('../ban-giao/greybox-web/greybox-map.json');
const mapThat = () => {
  const db = loadMapData(data);
  return buildMap(db, fallbackLayout(db), { corridorWidth: 6 });
};

// Khoảng hở tính riêng, không dùng code va chạm: âm nghĩa là tâm nằm trong vật.
function khoangCach(s, x, z) {
  if (s.shape === 'circle') return Math.hypot(x - s.x, z - s.z) - s.r;
  const a = (s.rotDeg * Math.PI) / 180;
  const goc = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, k]) => [
    s.x + (i * s.w / 2) * Math.cos(a) - (k * s.d / 2) * Math.sin(a),
    s.z + (i * s.w / 2) * Math.sin(a) + (k * s.d / 2) * Math.cos(a),
  ]);
  let nho = Infinity;
  let trong = true;
  for (let i = 0; i < 4; i++) {
    const [ax, az] = goc[i];
    const [bx, bz] = goc[(i + 1) % 4];
    const ex = bx - ax;
    const ez = bz - az;
    const t = Math.max(0, Math.min(1, ((x - ax) * ex + (z - az) * ez) / (ex * ex + ez * ez)));
    nho = Math.min(nho, Math.hypot(x - ax - ex * t, z - az - ez * t));
    if (ex * (z - az) - ez * (x - ax) < 0) trong = false;
  }
  return trong ? -nho : nho;
}
const ho = (map, x, z) => map.solids.reduce((m, s) => Math.min(m, khoangCach(s, x, z)), Infinity);

function taoThat() {
  const ctx = { params: dungBang(data).so, events: busGia(), input: {}, hazards: [], map: mapThat() };
  init(ctx);
  return ctx;
}

test('hướng thân: theo hướng bay, chỉ nhìn con trỏ khi dùng trang bị và 0,4 giây sau đó', () => {
  const ctx = tao();
  ctx.params['PlayerMovement.TurnSpeed'] = 1200;
  const me = ctx.player;
  const troLen = { aimActive: true, aimX: me.x, aimZ: me.z + 500 };
  chay(ctx, 20, { moveX: 1, ...troLen });
  assert.ok(me.faceX > 0.99 && !me.aiming, 'bay sang phải thì nhìn phải, con trỏ không kéo thân');
  chay(ctx, 60, troLen);
  assert.ok(me.faceX > 0.99, 'đứng yên giữ hướng cũ');
  chay(ctx, 6, { ...troLen, fireHeld: true });
  assert.ok(me.faceZ > 0.99 && me.aiming, 'dùng trang bị thì quay về con trỏ trong 0,1 giây');
  chay(ctx, 19, { moveX: 1, ...troLen });
  assert.ok(me.faceZ > 0.99, 'còn giữ hướng ngắm');
  chay(ctx, 12, { moveX: 1, ...troLen });
  assert.ok(me.faceX > 0.99 && !me.aiming, 'hết 0,4 giây thì về hướng bay');
});

test('map thật: 1000 cú Dash ngẫu nhiên vào vật rắn, không cú nào lọt', () => {
  const ctx = taoThat();
  const map = ctx.map;
  const r = rng(1);
  const b = map.bounds;
  let cu = 0;
  let cham = 0;
  let thuaNho = Infinity;
  let thu = 0;
  while (cu < 1000) {
    assert.ok(++thu < 100000, 'không tìm đủ điểm xuất phát');
    const s = map.solids[Math.floor(r() * map.solids.length)];
    const nua = s.shape === 'circle' ? [s.r, s.r] : [s.w / 2, s.d / 2];
    const rad = ((s.rotDeg || 0) * Math.PI) / 180;
    const lx = (r() * 2 - 1) * nua[0];
    const lz = (r() * 2 - 1) * nua[1];
    const dich = { x: s.x + lx * Math.cos(rad) - lz * Math.sin(rad), z: s.z + lx * Math.sin(rad) + lz * Math.cos(rad) };
    const goc = r() * Math.PI * 2;
    const x = dich.x + Math.cos(goc) * (0.5 + r() * 5);
    const z = dich.z + Math.sin(goc) * (0.5 + r() * 5);
    if (x < b.minX + 0.4 || x > b.maxX - 0.4 || z < b.minZ + 0.4 || z > b.maxZ - 0.4 || ho(map, x, z) < 0.45) continue;
    if (Math.hypot(dich.x - x, dich.z - z) > 3.5) continue;
    cu++;
    ctx.events.log.length = 0;
    ctx.events.emit('trip:reset', {});
    ctx.events.emit('player:teleport', { x, z });
    const dai = Math.hypot(dich.x - x, dich.z - z) || 1;
    Object.assign(ctx.player, { faceX: (dich.x - x) / dai, faceZ: (dich.z - z) / dai }); // đứng yên thì Dash theo hướng thân
    let truoc = { x, z };
    for (let i = 0; i < 16; i++) {
      const me = chay(ctx, 1, { dash: i === 0 });
      thuaNho = Math.min(thuaNho, ho(map, me.x, me.z));
      for (let k = 1; k < 8; k++) {
        const giua = ho(map, truoc.x + ((me.x - truoc.x) * k) / 8, truoc.z + ((me.z - truoc.z) * k) / 8);
        assert.ok(giua > 0, `cú ${cu} xuyên qua vật tại (${me.x}, ${me.z})`);
      }
      truoc = { x: me.x, z: me.z };
    }
    if (su(ctx, 'player:collide').length) cham++;
  }
  console.log(`      1000 cú Dash, ${cham} cú có va, khoảng hở nhỏ nhất ${thuaNho.toFixed(4)} u`);
  assert.ok(cham > 500, `chỉ ${cham} cú chạm vật`);
  assert.ok(thuaNho >= 0.399, `lún: khoảng hở ${thuaNho}`);
});

test('map thật: 200 lượt bay loạn 8 giây, không lọt, không kẹt trong vật', () => {
  const ctx = taoThat();
  const map = ctx.map;
  const r = rng(2);
  let thuaNho = Infinity;
  let luot = 0;
  while (luot < 200) {
    const x = r() * 165 - 5;
    const z = r() * 71 + 0.5;
    if (ho(map, x, z) < 0.45) continue;
    luot++;
    ctx.events.log.length = 0;
    ctx.events.emit('trip:reset', {});
    ctx.events.emit('player:teleport', { x, z });
    let input = {};
    for (let i = 0; i < 400; i++) {
      if (i % 20 === 0) {
        const a = Math.floor(r() * 8) * (Math.PI / 4);
        input = { moveX: Math.cos(a), moveZ: Math.sin(a) };
      }
      const me = chay(ctx, 1, { ...input, dash: i % 65 === 0 });
      thuaNho = Math.min(thuaNho, ho(map, me.x, me.z));
    }
  }
  console.log(`      80000 bước, khoảng hở nhỏ nhất ${thuaNho.toFixed(4)} u`);
  assert.ok(thuaNho >= 0.399, `lún: khoảng hở ${thuaNho}`);
});

test('cùng chuỗi phím thì ra cùng kết quả, không Math.random, không Date.now', () => khoaNgauNhien(() => {
  const chayMot = () => {
    const ctx = taoThat();
    for (let i = 0; i < 1500; i++) chay(ctx, 1, { moveX: 1, moveZ: i % 200 < 100 ? 0.5 : -0.5, dash: i % 90 === 0 });
    return [ctx.player.x, ctx.player.z, ctx.player.oxygen, ctx.events.log.length];
  };
  assert.deepEqual(chayMot(), chayMot());
}));

test('ghép thử với core, params, map, hazard: bay ra rồi về Corridor', async () => {
  const player = await import('../src/player/index.mjs');
  const params = await import('../src/params/index.mjs');
  const map = await import('../src/map/index.mjs');
  const hazard = await import('../src/hazard/index.mjs');
  const w = await createWorld(data, { modules: { params, map, hazard, player } });
  for (let i = 0; i < 100; i++) w.step({ moveX: 1 });
  assert.ok(w.ctx.player.x > 8, `x = ${w.ctx.player.x}`);
  for (let i = 0; i < 100; i++) w.step({ moveX: -1 });
  for (let i = 0; i < 100 && w.ctx.player.x > -2; i++) w.step({ moveX: -1 });
  w.step({ interact: true });
  assert.equal(w.ctx.trip.state, 'extracted');
  assert.equal(w.ctx.trip.exitKind, 'corridor');
});
