// Trang bị, bắn, bắt, khai thác, Cargo (Dev 2). Số đọc thẳng từ config/chuong-1, sinh vật và node là đồ giả đúng hợp đồng.
import { readFileSync } from 'node:fs';
import { test, assert, gan, docJson, busGia } from './khung.mjs';
import { choLoi } from '../src/render/hieu-ung-song.mjs';
import * as gear from '../src/gear/index.mjs';
import * as player from '../src/player/index.mjs';
import { chiXucTu } from '../src/gear/index.mjs';
import { chamThan } from '../src/gear/geometry.mjs';
import { createCamera, datRong, RONG_CHUAN, PX_U } from '../src/core/camera.mjs';
import { datManCham } from '../src/data/cai-dat.mjs';
import { createArrows, conDich } from '../src/render/hazard.mjs';
import { coDoc, thayTrenMan } from '../src/render/nhan.mjs';
import { dungBang } from '../src/params/index.mjs';

const DT = 1 / 50;
const bang = dungBang(docJson('../ban-giao/greybox-web/greybox-map.json'));
const SO = bang.so ?? bang;

function csv(ten) {
  const chu = readFileSync(new URL(`../../config/chuong-1/${ten}.csv`, import.meta.url), 'utf8').replace(/^﻿/, '');
  const hang = chu.split(/\r?\n/).filter(Boolean).map((d) => [...d.matchAll(/("(?:[^"]|"")*"|[^,]*)(,|$)/g)]
    .map((m) => m[1].replace(/^"|"$/g, '').replace(/""/g, '"')));
  const [cot, ...con] = hang;
  return con.map((h) => Object.fromEntries(cot.map((c, i) => [c, h[i] === '' || h[i] === undefined ? null : h[i]])));
}
const C1 = Object.fromEntries(['EquipmentLevelStats', 'MiningToolStats', 'CaptureProfile', 'StasisProfile', 'ItemDefinition']
  .map((t) => [t, csv(t)]));

const LOAI = {
  moth: { speciesId: 'DL-G01', maxHp: 10, kg: 1.2, radius: 0.4 },
  ray: { speciesId: 'DL-G02', maxHp: 20, kg: 1.8, radius: 0.5 },
  eel: { speciesId: 'DL-G05', maxHp: 80, kg: 7, radius: 0.8 },
};
const con = (loai, x = 103, z = 100, id = loai) => ({ id, ...LOAI[loai], hp: LOAI[loai].maxHp, x, z, state: 'drift', stasisTicks: 0 });

// Dev 3 giả.
function sinhVat(ctx) {
  const tim = (id) => ctx.creatures.find((c) => c.id === id);
  const go = (id) => { ctx.creatures = ctx.creatures.filter((c) => c.id !== id); };
  ctx.events.on('creature:damage', ({ id, amount }) => {
    const c = tim(id);
    c.hp -= amount;
    if (c.hp <= 0) { go(id); ctx.events.emit('creature:died', { id, speciesId: c.speciesId, kg: c.kg, x: c.x, z: c.z }); }
  });
  ctx.events.on('creature:stasis', ({ id, seconds }) => {
    const c = tim(id);
    const heSo = Number(C1.StasisProfile.find((r) => r.StasisProfileID === c.speciesId).StasisDurationMultiplier);
    Object.assign(c, { state: 'stasis', stasisTicks: Math.round((seconds * heSo) / DT), stasisTime: seconds * heSo });
  });
  ctx.events.on('creature:captured', ({ id }) => go(id));
  ctx.events.on('node:damage', ({ nodeId, amount }) => {
    const n = ctx.map.nodes.find((o) => o.id === nodeId);
    n.durability -= amount;
    if (n.durability <= 0 && !n.done) { n.done = true; ctx.events.emit('node:done', { nodeId }); }
  });
}
const buocSinhVat = (ctx) => {
  for (const c of ctx.creatures) if (c.state === 'stasis' && --c.stasisTicks <= 0) Object.assign(c, { state: 'drift', stasisTime: 0 });
};

function tao({ game = {}, so = {}, map = {}, creatures = [] } = {}) {
  const ctx = {
    params: { ...SO, ...so }, events: busGia(), input: {}, hazards: [], c1: C1, creatures,
    game: { loadout: ['TOL-601', 'TOL-602', 'TOL-603', 'TOL-604'], equipment: {}, bottles: 0, ...game },
    map: {
      scene: 'wake', spawn: { x: 100, z: 100 }, bounds: { minX: 0, maxX: 1000, minZ: 0, maxZ: 1000 },
      corridor: null, zones: [], solids: [], beacons: [], caches: [], nodes: [], ...map,
    },
  };
  gear.init(ctx);
  sinhVat(ctx);
  player.init(ctx);
  chay(ctx);
  return ctx;
}
// fire, dash, interact là phím vừa bấm nên chỉ có ở bước đầu. Ngắm mặc định sang phải.
function chay(ctx, n = 1, input = {}) {
  for (let i = 0; i < n; i++) {
    ctx.input = {
      moveX: 0, moveZ: 0, aimX: 200, aimZ: ctx.player.z, aimActive: true, ...input,
      ...(i ? { dash: false, interact: false, fire: false, slot: 0, slotStep: 0 } : {}),
    };
    gear.step(ctx, DT);
    buocSinhVat(ctx);
    player.step(ctx, DT);
  }
  return ctx.player;
}
const ban = { fire: true, fireHeld: true };
const giu = { fireHeld: true };
const cam = (ctx, o) => chay(ctx, 1, { slot: o });
// Bắn một phát rồi nhả, chờ hết hồi.
const phat = (ctx, them = {}) => { chay(ctx, 1, { ...ban, ...them }); chay(ctx, 50, them); };
const su = (ctx, ten) => ctx.events.log.filter((e) => e.ten === ten);
const mau = (ctx) => ctx.cargo.specimens;
const don = (ctx, hit = {}) => ctx.events.emit('creature:hit', { id: 'x', type: 'bite', oxyLoss: 8, pushX: 0, pushZ: 0, pushTime: 0, stunTime: 0, ...hit });

test('Toolbelt: ô 1 luôn là Tether, đổi ô bằng số và con lăn, bỏ qua ô trống, đạn nạp đầy', () => {
  const ctx = tao({ game: { loadout: ['TOL-604', 'TOL-602', null, 'TOL-603'] } });
  assert.deepEqual(ctx.gear.slots, ['TOL-601', 'TOL-602', null, 'TOL-603']);
  assert.deepEqual(ctx.gear.ammo, { 'TOL-602': 6, 'TOL-603': 12 });
  cam(ctx, 3);
  assert.equal(ctx.gear.active, 0);
  cam(ctx, 4);
  assert.equal(ctx.gear.active, 3);
  chay(ctx, 1, { slotStep: 1 });
  assert.equal(ctx.gear.active, 0);
  chay(ctx, 1, { slotStep: 1 });
  chay(ctx, 1, { slotStep: 1 });
  assert.equal(ctx.gear.active, 3);
});

test('chế độ Bay thử (ctx.game null) thì gear đứng yên', () => {
  const ctx = tao();
  ctx.game = null;
  ctx.gear = null;
  chay(ctx, 5, ban);
  assert.equal(ctx.gear, null);
  assert.equal(su(ctx, 'creature:damage').length, 0);
});

test('Driftmoth bắn 1 phát, giữ 1,2 giây thì bắt được 3 sao', () => {
  const ctx = tao({ creatures: [con('moth')] });
  chay(ctx, 1, ban);
  assert.equal(ctx.gear.beam.state, 'holding');
  assert.equal(ctx.creatures[0].hp, 7);
  chay(ctx, 58, giu);
  assert.equal(mau(ctx).length, 0);
  chay(ctx, 1, giu);
  assert.deepEqual(mau(ctx)[0], { uid: 'mau:1', speciesId: 'DL-G01', live: true, star: 3, kg: 1.2 });
  assert.equal(ctx.creatures.length, 0);
  gan(ctx.cargo.kg, 1.2);
  gan(ctx.trip.cargoKg, 1.2);
  assert.equal(su(ctx, 'creature:damage').length, 1, 'giữ không gây thêm sát thương');
});

test('giữ nút không tự bắn phát kế, bấm trong lúc hồi thì bỏ qua', () => {
  const ctx = tao({ creatures: [con('eel')], game: { equipment: { 'TOL-601': 2 } } });
  chay(ctx, 1, ban);
  chay(ctx, 100, giu);
  assert.equal(ctx.creatures[0].hp, 77);
  chay(ctx, 1, ban);
  chay(ctx, 10, giu);
  chay(ctx, 1, ban);
  assert.equal(ctx.creatures[0].hp, 74);
});

test('4 phát thì Driftmoth chết, mẫu chết rơi ra, bấm E nhặt', () => {
  const ctx = tao({ creatures: [con('moth', 101)] });
  for (let i = 0; i < 4; i++) phat(ctx);
  assert.equal(ctx.creatures.length, 0);
  assert.equal(mau(ctx).length, 0);
  assert.equal(ctx.drops.length, 1);
  assert.equal(ctx.player.prompt.type, 'drop');
  chay(ctx, 1, { interact: true });
  assert.equal(mau(ctx)[0].live, false);
  assert.equal(ctx.drops.length, 0);
});

test('xét bắt theo thứ tự: Arc Eel cần Tether cấp 2, rồi mới tới ngưỡng HP', () => {
  const c1 = tao({ creatures: [con('eel')] });
  chay(c1, 1, ban);
  assert.equal(c1.gear.notice, 'cần Tether cấp 2');
  assert.equal(c1.gear.beam.state, 'idle');
  const c2 = tao({ creatures: [con('eel')], game: { equipment: { 'TOL-601': 2 } } });
  for (let i = 1; i <= 6; i++) phat(c2);
  chay(c2, 1, ban);
  assert.equal(c2.creatures[0].hp, 59);
  assert.equal(c2.gear.beam.state, 'holding');
  chay(c2, Math.round((4.0 * 0.95) / DT), giu);
  assert.equal(mau(c2)[0]?.star, 3);
});

test('Skitter Ray phải làm yếu tới 75% HP mới bắt được', () => {
  const ctx = tao({ creatures: [con('ray')] });
  chay(ctx, 1, ban);
  assert.equal(ctx.gear.notice, 'chưa đủ yếu');
  chay(ctx, 50);
  chay(ctx, 1, ban);
  assert.equal(ctx.gear.beam.state, 'holding');
});

test('lệch ngắm: tiến độ dừng, chỉnh kịp thì chạy tiếp, hết Grace Period thì thoát', () => {
  const ctx = tao({ creatures: [con('moth')] });
  chay(ctx, 1, ban);
  chay(ctx, 20, giu);
  const tienDo = ctx.gear.beam.progress;
  const lech = { ...giu, aimX: 100, aimZ: 200 };
  chay(ctx, 30, lech);
  assert.equal(ctx.gear.beam.state, 'slipping');
  gan(ctx.gear.beam.progress, tienDo);
  gan(ctx.gear.beam.grace, 0.4, 1e-6);
  chay(ctx, 10, giu);
  gan(ctx.gear.beam.grace, 0.4, 1e-6); // chưa ổn định đủ 0,5 s thì chưa hồi
  chay(ctx, 15, giu);
  gan(ctx.gear.beam.grace, 1.0, 1e-6);
  chay(ctx, 50, lech);
  assert.equal(ctx.gear.beam.state, 'idle');
  assert.equal(ctx.creatures[0].hp, 7, 'HP đã mất giữ nguyên');
  assert.equal(su(ctx, 'creature:held').at(-1).data.held, false);
});

test('thả nút, quá tầm, vật cản chắn hay đổi ô đều là chao đảo', () => {
  for (const phaHong of [
    (ctx) => chay(ctx, 3),
    (ctx) => { ctx.creatures[0].x = 109; chay(ctx, 3, giu); },
    (ctx) => { ctx.map.solids = [{ id: 'w', shape: 'box', x: 101.5, z: 100, w: 0.4, d: 2, rotDeg: 0 }]; chay(ctx, 3, giu); },
    (ctx) => { chay(ctx, 1, { ...giu, slot: 2 }); chay(ctx, 2, giu); },
  ]) {
    const ctx = tao({ creatures: [con('moth')] });
    chay(ctx, 1, ban);
    chay(ctx, 3, giu);
    phaHong(ctx);
    assert.equal(ctx.gear.beam.state, 'slipping');
  }
});

test('vật cản L1 và cửa đóng chắn luồng', () => {
  const tuong = { id: 'w', shape: 'box', x: 101.5, z: 100, w: 0.4, d: 2, rotDeg: 0 };
  for (const map of [{ solids: [tuong] }, { doors: [{ ...tuong, open: false }] }]) {
    const ctx = tao({ creatures: [con('moth')], map });
    phat(ctx);
    assert.equal(ctx.creatures[0].hp, 10);
  }
});

test('Stasis Gun: không mất HP, gửi số giây của súng, hết đạn thì không bắn', () => {
  const ctx = tao({ creatures: [con('eel')] });
  cam(ctx, 2);
  chay(ctx, 1, { fire: true });
  gan(su(ctx, 'creature:stasis')[0].data.seconds, 3);
  assert.equal(ctx.creatures[0].hp, 80);
  assert.equal(ctx.gear.ammo['TOL-602'], 5);
  for (let i = 0; i < 10; i++) { chay(ctx, 60); chay(ctx, 1, { fire: true }); }
  assert.equal(ctx.gear.ammo['TOL-602'], 0);
  assert.equal(su(ctx, 'creature:stasis').length, 6);
  assert.equal(ctx.gear.notice, 'hết đạn');
});

test('bắt tay: tê liệt rồi giữ E 1 giây ra 3 sao, hết tê liệt giữa chừng thì hỏng', () => {
  const ctx = tao({ creatures: [con('moth', 101.2)] });
  cam(ctx, 2);
  chay(ctx, 1, { fire: true });
  chay(ctx);
  assert.equal(ctx.player.prompt.type, 'hand');
  chay(ctx, 49, { interactHeld: true });
  assert.equal(ctx.player.hold.type, 'hand');
  chay(ctx, 1, { interactHeld: true });
  assert.equal(mau(ctx)[0].star, 3);

  const tre = tao({ creatures: [con('moth', 101.2)] });
  cam(tre, 2);
  chay(tre, 1, { fire: true });
  chay(tre, 120);
  chay(tre, 100, { interactHeld: true });
  assert.equal(mau(tre).length, 0);
  assert.equal(tre.player.hold, null);
});

test('Arc Eel tê liệt cũng không bắt tay được', () => {
  const ctx = tao({ creatures: [con('eel', 101.4)] });
  cam(ctx, 2);
  chay(ctx, 1, { fire: true });
  chay(ctx, 5, { interactHeld: true });
  assert.equal(ctx.player.hold, null);
  assert.notEqual(ctx.player.prompt?.type, 'hand');
});

test('Plasma Rifle: mỗi lần nhấn một phát, giữ không bắn tiếp, cách nhau 1,5 giây, 16 sát thương, trừ đạn', () => {
  const ctx = tao({ creatures: [con('eel')] });
  cam(ctx, 3);
  chay(ctx, 1, ban);
  chay(ctx, 200, giu);
  assert.equal(ctx.creatures[0].hp, 80 - 16, 'giữ không bắn tiếp');
  chay(ctx, 1, ban);
  chay(ctx, 60, {});
  chay(ctx, 1, ban);
  assert.equal(ctx.creatures[0].hp, 80 - 16 * 2, 'chưa đủ 1,5 giây');
  assert.equal(ctx.gear.ammo['TOL-603'], 10);
  for (let i = 0; i < 3; i++) { chay(ctx, 76, {}); chay(ctx, 1, ban); }
  assert.equal(ctx.creatures.length, 0);
  assert.equal(ctx.drops[0].specimen.live, false);
});

test('Plasma Rifle: con vật còn ngoài khung hình thì không trúng, súng khác không xét', () => {
  const thu = (x, o = 3) => { const ctx = tao({ creatures: [con('eel', 106)] }); ctx.camera = { toScreen: () => ({ x, y: 540 }) }; cam(ctx, o); chay(ctx, 1, ban); return ctx.creatures[0].hp; };
  assert.equal(thu(1921), 80);
  assert.equal(thu(1919), 64);
  assert.ok(thu(1921, 1) < 80);
});

const khoang = (them = {}) => ({
  id: 'q', contentId: 'SLV-102', kind: 'Node', x: 101.5, z: 100, durability: 90, maxDurability: 90,
  toolTag: 'Mineral', toolTier: 1, holdSeconds: 0, averageKg: 2.4, loot: [{ itemId: 'RES-103', qty: 2 }], done: false, ...them,
});

test('Drill: 9 nhịp trong 4,5 giây thì node vỡ, đồ rơi, bấm E nhặt đủ kg', () => {
  const ctx = tao({ map: { nodes: [khoang()] } });
  chay(ctx, 1, { interact: true, interactHeld: true });
  assert.equal(ctx.map.nodes[0].done, false, 'node khoáng không lấy bằng E');
  cam(ctx, 4);
  chay(ctx, 224, giu);
  assert.equal(ctx.map.nodes[0].durability, 10);
  assert.equal(ctx.gear.mining.nodeId, 'q');
  chay(ctx, 1, giu);
  assert.equal(ctx.map.nodes[0].done, true);
  assert.deepEqual(ctx.drops[0].stack, { itemId: 'RES-103', qty: 2 });
  chay(ctx, 1, { interact: true });
  gan(ctx.cargo.kg, 2.4);
  assert.equal(ctx.trip.nodesDone[0].contentId, 'SLV-102');
});

test('nhả nút giữa chừng thì độ bền đã trừ giữ nguyên', () => {
  const ctx = tao({ map: { nodes: [khoang()] } });
  cam(ctx, 4);
  chay(ctx, 60, giu);
  chay(ctx, 60);
  assert.equal(ctx.map.nodes[0].durability, 70);
});

test('sai dụng cụ hay thiếu bậc thì không trừ độ bền và báo lý do', () => {
  for (const [them, lyDo] of [[{ toolTag: 'Ice' }, 'cần Thermal Cutter'], [{ toolTier: 2 }, 'cần Drill bậc 2']]) {
    const ctx = tao({ map: { nodes: [khoang(them)] } });
    cam(ctx, 4);
    chay(ctx, 1, ban);
    chay(ctx, 60, giu);
    assert.equal(ctx.map.nodes[0].durability, 90);
    assert.equal(ctx.gear.notice, lyDo);
  }
});

const hom = (them = {}) => khoang({ id: 'h', contentId: 'SLV-104', kind: 'Container', holdSeconds: 3, toolTag: null, toolTier: null, ...them });

test('hòm giữ E 3 giây thì đồ rơi ra', () => {
  const ctx = tao({ map: { nodes: [hom()] } });
  chay(ctx, 149, { interactHeld: true });
  assert.equal(ctx.drops.length, 0);
  chay(ctx, 1, { interactHeld: true });
  assert.equal(ctx.drops.length, 1);
  assert.equal(ctx.cargo.stacks.length, 0);
});

test('hòm gia cố đòi Salvage Cutter bậc 2 trong Toolbelt', () => {
  const nodes = () => [hom({ toolTag: 'FixedWreck', toolTier: 2 })];
  const thieu = tao({ map: { nodes: nodes() } });
  chay(thieu, 200, { interactHeld: true });
  assert.equal(thieu.drops.length, 0);
  assert.equal(thieu.player.prompt.type, 'locked');
  assert.equal(thieu.player.prompt.text, 'cần Salvage Cutter bậc 2');
  const du = tao({ game: { loadout: ['TOL-601', 'TOL-606', null, null], equipment: { 'TOL-606': 2 } }, map: { nodes: nodes() } });
  chay(du, 150, { interactHeld: true });
  assert.equal(du.drops.length, 1);
});

const roi = (them = {}) => khoang({ id: 'r', contentId: 'SLV-101', kind: 'Loose', toolTag: null, toolTier: null, loot: [{ itemId: 'RES-101', qty: 2 }], ...them });

test('phế liệu rời bấm E là vào Cargo, đầy kg thì nằm nguyên', () => {
  const ctx = tao({ map: { nodes: [roi()] } });
  chay(ctx, 1, { interact: true });
  assert.deepEqual(ctx.cargo.stacks, [{ itemId: 'RES-101', qty: 2, unitKg: 0.5 }]);
  gan(ctx.cargo.kg, 1);
  const day = tao({ so: { 'CargoStats.CapacityKg': 0.4 }, map: { nodes: [roi()] } });
  chay(day, 1, { interact: true });
  assert.equal(day.player.prompt.type, 'full');
  assert.equal(day.cargo.kg, 0);
  assert.equal(day.trip.nodesDone.length, 0);
  const motPhan = tao({ so: { 'CargoStats.CapacityKg': 0.7 }, map: { nodes: [roi()] } });
  chay(motPhan, 1, { interact: true });
  gan(motPhan.cargo.kg, 0.5);
  assert.deepEqual(motPhan.drops[0].stack, { itemId: 'RES-101', qty: 1 });
});

test('giật lùi: mỗi súng một quãng, Rifle 3 giây không quá 0,9 u, giữ luồng thì không giật, chặn ở vách và sát hazard', () => {
  const RecoilProfile = csv('RecoilProfile').map((r) => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, v !== null && !Number.isNaN(Number(v)) ? Number(v) : v])));
  const moi = (them = {}) => { const ctx = tao({ game: { equipment: { 'TOL-602': 1, 'TOL-603': 1 } }, ...them }); ctx.c1 = { ...C1, RecoilProfile }; return ctx; };
  const lui = (o, them, giay = 1, nhan = {}) => {
    const ctx = moi(them);
    cam(ctx, o);
    const { x, z } = ctx.player;
    const mat = [];
    for (let i = 0; i < giay * 50; i++) { chay(ctx, 1, { fire: i === 0, fireHeld: giay > 1, ...nhan }); mat.push(ctx.input.aimX); }
    return { xa: x - ctx.player.x, z: ctx.player.z - z, ctx };
  };
  gan(lui(1).xa, 0.06, 0.02);
  gan(lui(2).xa, 0.28, 0.03);
  gan(lui(3).xa, 0.38, 0.03);
  const lien = lui(3, {}, 3, { fire: true });
  assert.ok(lien.xa > 0.5 && lien.xa <= 0.9, `Rifle 3 giây lùi ${lien.xa}`);
  assert.ok(Math.abs(lien.z) < 1e-6);
  // Đang giữ phím bay thì đẩy còn một nửa: so vận tốc ngay sau phát bắn.
  const v = (moveX) => { const ctx = moi(); cam(ctx, 2); chay(ctx, 60, { moveX }); const truoc = ctx.player.vx; chay(ctx, 1, { moveX, fire: true }); return truoc - ctx.player.vx; };
  assert.ok(v(1) < v(0) * 0.65 && v(1) > 0.5, `${v(1)} ${v(0)}`);
  // Vách sau lưng.
  const vach = lui(2, { map: { solids: [{ id: 't', shape: 'box', kind: 'Wreck', x: 98.55, z: 100, w: 2, d: 6, rotDeg: 0, h: 1 }] } });
  assert.ok(vach.xa <= 0.06, `xuyên vách ${vach.xa}`);
  // Dải hazard sát sau lưng: bỏ phần lùi. Ở xa thì vẫn lùi.
  const dai = (x) => { const ctx = moi(); ctx.hazards = [{ id: 'h', startX: x, startZ: 90, endX: x, endZ: 110, width: 2 }]; cam(ctx, 2); chay(ctx, 50, { fire: true }); return 100 - ctx.player.x; };
  gan(dai(98.2), 0, 1e-6);
  assert.ok(dai(90) > 0.2);
  // Giữ luồng: phát bám đầu giật một lần, các nhịp sau đứng yên.
  const ctx = moi({ creatures: [con('eel', 103.5)] });
  ctx.game.equipment['TOL-601'] = 2;
  ctx.creatures[0].hp = 40;
  cam(ctx, 1);
  chay(ctx, 1, ban);
  assert.equal(ctx.gear.beam.state, 'holding');
  chay(ctx, 30, giu);
  const { x } = ctx.player;
  for (let i = 0; i < 3; i++) chay(ctx, 45, ban);
  gan(ctx.player.x, x, 1e-6);
  assert.equal(su(ctx, 'gear:shot').length, 1);
});

test('đồ rơi văng ra rồi đứng hẳn sau một giây, không vào vật cản', () => {
  const ctx = tao({ creatures: [con('moth')], map: { solids: [{ id: 't', shape: 'box', kind: 'Wreck', x: 103, z: 101.3, w: 6, d: 2, rotDeg: 0, h: 1 }] } });
  ctx.c1 = { ...C1, FloatRule: [{ FloatRuleID: 'DropSpeed', Value: 1.2 }, { FloatRuleID: 'DropDriftTime', Value: 1 }] };
  ctx.events.emit('creature:died', { id: 'moth', speciesId: 'DL-G01', kg: 1, x: 103, z: 100 });
  const [d] = ctx.drops;
  chay(ctx, 60);
  const xa = Math.hypot(d.x - 103, d.z - 100);
  assert.ok(xa > 0.2 && xa <= 0.63 && d.z <= 100.09, `${d.x} ${d.z}`);
  const { x, z } = d;
  chay(ctx);
  assert.deepEqual([d.x, d.z, d.troi], [x, z, 0]);
});

test('bắt lúc đầy kg thì mẫu sống trôi tại chỗ; thả món ra rồi nhặt được', () => {
  const ctx = tao({ so: { 'CargoStats.CapacityKg': 2 }, creatures: [con('moth')], map: { nodes: [roi({ x: 99 })] } });
  chay(ctx, 1, { interact: true });
  chay(ctx, 1, ban);
  chay(ctx, 60, giu);
  assert.equal(mau(ctx).length, 0);
  assert.equal(ctx.drops[0].specimen.live, true);
  assert.equal(ctx.gear.notice, 'đầy kg');
  ctx.events.emit('cargo:drop', { itemId: 'RES-101', qty: 2 });
  assert.equal(ctx.cargo.kg, 0);
  ctx.events.emit('player:teleport', { x: 103, z: 100 });
  chay(ctx);
  chay(ctx, 1, { interact: true });
  assert.equal(mau(ctx)[0].star, 3);
});

test('bình Oxy mang theo tính kg, dùng một bình thì bớt một', () => {
  const ctx = tao({ so: { 'GreyboxRules.StartOxygenConsumableCount': 2 } });
  assert.equal(ctx.player.bottles, 2);
  gan(ctx.cargo.kg, 2);
  assert.deepEqual(ctx.cargo.stacks, [], 'bình không nằm trong stacks để game không trả kho hai lần');
  ctx.player.oxygen = 100;
  chay(ctx, 75, { useOxygenHeld: true });
  assert.equal(ctx.player.bottles, 1);
  gan(ctx.cargo.kg, 1);
});

test('creature:hit: nhân hệ số Suit, đòn đang miễn chỉ đẩy, Dash thì né', () => {
  const ctx = tao({ so: { 'SuitStats.CombatOxyDamageMultiplier': 0.9 } });
  const oxy = () => ctx.player.oxygen;
  let truoc = oxy();
  don(ctx);
  chay(ctx);
  gan(truoc - oxy(), 7.2 + DT, 1e-6);
  truoc = oxy();
  don(ctx, { oxyLoss: 0, pushX: 6 });
  chay(ctx, 5);
  gan(truoc - oxy(), 5 * DT, 1e-6);
  assert.ok(ctx.player.x > 100.2, 'vẫn bị đẩy');
  chay(ctx, 60);
  chay(ctx, 1, { dash: true });
  truoc = oxy();
  don(ctx);
  chay(ctx);
  gan(truoc - oxy(), DT, 1e-6);
});

test('khựng do đòn: không bay được nhưng không ngắt cuộc bắt và việc mở hòm', () => {
  const ctx = tao({ creatures: [con('moth')] });
  chay(ctx, 1, ban);
  don(ctx, { stunTime: 0.25 });
  chay(ctx, 1, giu);
  chay(ctx, 5, { ...giu, moveZ: 1 });
  gan(ctx.player.z, 100);
  assert.equal(ctx.gear.beam.state, 'holding');

  const mo = tao({ map: { nodes: [hom()] } });
  chay(mo, 50, { interactHeld: true });
  don(mo, { stunTime: 0.25 });
  chay(mo, 100, { interactHeld: true });
  assert.equal(mo.drops.length, 1);
});

test('Choáng của hazard chặn dùng trang bị, luồng đang bám thành chao đảo', () => {
  const ctx = tao({ creatures: [con('moth')] });
  chay(ctx, 1, ban);
  ctx.events.emit('hazard:hit', { id: 'h', pushMode: 'hit', oxyLoss: 0, pushX: 0, pushZ: 0, stunTime: 0.5 });
  chay(ctx, 1, giu);
  chay(ctx, 3, giu);
  assert.equal(ctx.gear.beam.state, 'slipping');
});

test('bắt xong cùng bước trúng đòn thì vẫn giữ mẫu', () => {
  const ctx = tao({ creatures: [con('moth')] });
  chay(ctx, 1, ban);
  chay(ctx, 58, giu);
  don(ctx, { stunTime: 0.25 });
  chay(ctx, 1, giu);
  assert.equal(mau(ctx).length, 1);
});

test('Blueprint trong hòm không tính kg, Cargo đầy vẫn nhặt được', () => {
  const ctx = tao({ so: { 'CargoStats.CapacityKg': 0 }, map: { nodes: [hom({ loot: [{ itemId: 'BPR-111', qty: 1 }] })] } });
  chay(ctx, 150, { interactHeld: true });
  chay(ctx, 1);
  chay(ctx, 1, { interact: true });
  assert.equal(ctx.cargo.stacks[0].itemId, 'BPR-111');
});

test('cổng đang khóa thì hiện lý do, giữ E không qua được', () => {
  const portal = { id: 'cinder-enter', minX: 98, maxX: 102, minZ: 98, maxZ: 102, holdSeconds: 0.5, to: 'cinder', locked: true, lockedText: 'Cần sửa Khoang hãm xoay' };
  const ctx = tao({ map: { portals: [portal] } });
  chay(ctx, 100, { interactHeld: true });
  assert.equal(su(ctx, 'scene:request').length, 0);
  assert.equal(ctx.player.prompt.text, 'Cần sửa Khoang hãm xoay');
});

test('Scrapmaw: neo không báo "không bắt được", thân chưa lộ báo vỏ cứng', () => {
  const boss = (part) => ({ id: 'BS-1' + part, speciesId: 'BS-1', part, x: 103, z: 100, radius: 0.5, hp: 30, maxHp: 30, kg: 0, state: 'drift', stasisTime: 0 });
  const neo = tao({ creatures: [boss('anchor')] });
  chay(neo, 1, ban);
  assert.equal(neo.gear.notice, null);
  assert.equal(neo.gear.beam.state, 'idle');
  assert.equal(neo.creatures[0].hp, 27);
  const than = tao({ creatures: [boss('body')] });
  than.boss = { exposed: false };
  chay(than, 1, ban);
  assert.equal(than.gear.notice, 'vỏ cứng, phá xúc tu trước');
  than.boss.state = 'p2';
  chay(than, 60, giu);
  assert.equal(than.gear.notice, 'vỏ cứng, chờ lõi lộ ra');
});

// GD-147: Lead chơi thật chỉ phá được một neo. Hai lý do: chỉ chân neo trúng đạn, và giữ chuột chỉ ra một phát.
test('Scrapmaw: giữ chuột thì Tether bắn tiếp theo nhịp vào xúc tu, súng khác thì báo rõ', () => {
  const neo = { id: 'BS-1:N', speciesId: 'BS-1', part: 'anchor', x: 103, z: 104, den: { x: 103, z: 98 }, radius: 0.6, hp: 24, maxHp: 24, kg: 0, state: 'drift', stasisTime: 0 };
  const ctx = tao({ creatures: [{ ...neo }] });
  chay(ctx, 1, ban);
  assert.equal(ctx.creatures[0].hp, 21, 'trúng giữa xúc tu, cách chân neo 4 u');
  chay(ctx, 85, giu); // 1,7 giây, nhịp 0,8 giây
  assert.equal(ctx.creatures[0].hp, 15);
  const sung = tao({ creatures: [{ ...neo }], game: { loadout: ['TOL-601', 'TOL-603', null, null], equipment: { 'TOL-603': 1 } } });
  chay(sung, 1, { slot: 2 });
  chay(sung, 1, ban);
  assert.equal(sung.gear.notice, 'xúc tu chỉ đứt bằng Plasma Tether');
});

test('đứng sát: tia còn chạm thân thì còn đang ngắm, xa thì vẫn theo ngưỡng 20 độ', () => {
  const gan1 = tao({ creatures: [{ ...con('moth', 100.6), z: 100.35 }] });
  chay(gan1, 1, ban);
  chay(gan1, 1, giu);
  assert.equal(gan1.gear.beam.state, 'holding', 'góc tới tâm khoảng 30 độ');
  const xa = tao({ creatures: [con('moth')] });
  chay(xa, 1, ban);
  chay(xa, 1, { ...giu, aimX: 103, aimZ: 101.3 });
  assert.equal(xa.gear.beam.state, 'slipping', 'góc khoảng 23 độ');
});

test('ray bắn dùng hitRadius khi sinh vật có', () => {
  const lech = { ...ban, aimX: 103, aimZ: 100.8 };
  const nho = tao({ creatures: [con('moth')] });
  chay(nho, 1, lech);
  assert.equal(nho.creatures[0].hp, 10);
  const to = tao({ creatures: [{ ...con('moth'), hitRadius: 1 }] });
  chay(to, 1, lech);
  assert.equal(to.creatures[0].hp, 7);
});

test('đòn có cờ ngắt thì cắt cuộc bắt và việc mở hòm, đòn nhóm Nhẹ thì không', () => {
  const nang = { capture: true, mining: true, interaction: true };
  const ctx = tao({ creatures: [con('moth')] });
  chay(ctx, 1, ban);
  don(ctx, { interrupt: nang });
  chay(ctx, 1, giu);
  assert.equal(ctx.gear.beam.state, 'idle');
  assert.equal(su(ctx, 'creature:held').at(-1).data.held, false);
  const mo = tao({ map: { nodes: [hom()] } });
  chay(mo, 50, { interactHeld: true });
  don(mo, { interrupt: nang });
  chay(mo, 101, { interactHeld: true });
  assert.equal(mo.drops.length, 0, 'không ngắt thì đã đủ 3 giây');
  const nhe = tao({ creatures: [con('moth')] });
  chay(nhe, 1, ban);
  don(nhe, { interrupt: { capture: false, mining: false, interaction: false }, stunTime: 0.25 });
  chay(nhe, 1, giu);
  assert.equal(nhe.gear.beam.state, 'holding');
});

test('HUD-20: graceMax và phản hồi bắt được, thoát, không bắt được, mỗi thẻ giữ 2 giây', () => {
  const ctx = tao({ creatures: [con('moth')] });
  chay(ctx, 1, ban);
  const { graceMax } = ctx.gear.beam;
  assert.ok(graceMax > 0);
  assert.equal(ctx.gear.beam.grace, graceMax);
  chay(ctx, Math.ceil(graceMax / DT) + 2, {}); // thả nút: lệch cho tới khi thoát
  assert.equal(ctx.gear.beam.graceMax, 0);
  const [thoat] = ctx.gear.feedback;
  assert.deepEqual([thoat.kind, thoat.id, thoat.speciesId], ['escaped', 'moth', ctx.creatures[0].speciesId]);
  chay(ctx, Math.round(2 / DT), {});
  assert.deepEqual(ctx.gear.feedback, []);

  const bat = tao({ creatures: [con('moth')] });
  chay(bat, 1, ban);
  chay(bat, 70, giu); // bắt xong ở khoảng 1,2 giây, thẻ còn trong 2 giây
  const the = bat.gear.feedback.find((f) => f.kind === 'captured');
  assert.ok(the && the.star >= 1 && the.kg > 0);
  assert.ok(!bat.gear.feedback.some((f) => f.kind === 'escaped'));
});

test('HUD-20: mẫu chết có thẻ không sao, trúng đòn ngắt thì tính là thoát', () => {
  const ctx = tao({ creatures: [con('moth')] });
  ctx.creatures[0].hp = 1;
  chay(ctx, 1, ban);
  const chet = ctx.gear.feedback.find((f) => f.kind === 'dead');
  assert.deepEqual([chet?.id, chet?.star], ['moth', 0]);
  const cat = tao({ creatures: [con('moth')] });
  chay(cat, 1, ban);
  don(cat, { interrupt: { capture: true, mining: true, interaction: true } });
  chay(cat, 1, giu);
  assert.deepEqual(cat.gear.feedback.map((f) => f.kind), ['escaped']);
});

// Ghép thật với game, map, creature, player để bắt lệch hợp đồng.
async function theGioiThat() {
  const { createEvents } = await import('../src/core/events.mjs');
  const { createRng } = await import('../src/core/rng.mjs');
  const { emptyInput } = await import('../src/core/world.mjs');
  const mod = {};
  for (const ten of ['params', 'game', 'map', 'creature']) mod[ten] = await import(`../src/${ten}/index.mjs`);
  Object.assign(mod, { gear, player });
  const thuTu = ['params', 'game', 'map', 'gear', 'creature', 'player'];
  const ctx = { data: docJson('../ban-giao/greybox-web/greybox-map.json'), tick: 0, seed: 1, rng: createRng(1), events: createEvents(), input: emptyInput() };
  for (const ten of thuTu) await mod[ten].init(ctx);
  const buoc = (n = 1, input = {}) => {
    for (let i = 0; i < n; i++) {
      ctx.input = { ...emptyInput(), ...input, ...(i ? { interact: false, fire: false, slot: 0 } : {}) };
      for (const ten of thuTu.slice(2)) mod[ten].step?.(ctx, DT);
    }
  };
  return { ctx, buoc, game: mod.game };
}

test('ghép thật: chơi mới, bắt 1 Driftmoth 3 sao, khoan 1 node, về tới kho', async () => {
  const { ctx, buoc, game } = await theGioiThat();
  assert.equal(game.choiMoi(ctx, { seed: 1 }).ok, true);
  assert.equal(game.xuatPhat(ctx).ok, true);
  buoc();
  assert.deepEqual(ctx.gear.slots, ['TOL-601', 'TOL-604', null, null]);
  assert.equal(ctx.cargo.capKg, 30);

  const moth = ctx.creatures.find((c) => c.speciesId === 'DL-G01');
  ctx.events.emit('player:teleport', { x: moth.x - 1.5, z: moth.z });
  let muc = moth; // con đứng chắn trên đường ngắm thì luồng bám nó, người chơi ngắm theo con đang bám
  const nham = () => ({ aimX: muc.x, aimZ: muc.z, aimActive: true, fireHeld: true });
  buoc(1, { ...nham(), fire: true });
  muc = ctx.creatures.find((c) => c.id === ctx.gear.beam.targetId) ?? moth;
  assert.equal(ctx.gear.beam.state, 'holding', ctx.gear.notice ?? 'trượt phát đầu');
  for (let i = 0; i < 120 && !ctx.cargo.specimens.length; i++) buoc(1, nham());
  assert.equal(ctx.cargo.specimens[0]?.star, 3);
  assert.ok(!ctx.creatures.some((c) => c.id === muc.id));

  const node = ctx.map.nodes.find((n) => n.kind === 'Node' && n.toolTag === 'Mineral');
  ctx.events.emit('player:teleport', { x: node.x - 1.2, z: node.z });
  buoc(1, { slot: 2 });
  buoc(250, { aimX: node.x, aimZ: node.z, aimActive: true, fireHeld: true });
  assert.equal(node.done, true, ctx.gear.notice ?? `độ bền còn ${node.durability}`);
  assert.ok(ctx.drops.length > 0);
  buoc(1, { interact: true });
  assert.ok(ctx.cargo.stacks.length > 0, ctx.player.prompt?.type);

  ctx.events.emit('trip:end', { state: 'extracted', exitKind: 'corridor' });
  assert.equal(ctx.game.storage.specimens.length, 1);
  assert.ok(Object.keys(ctx.game.storage.items).length > 0);
});

test('giữ bắn sai dụng cụ lâu hơn thời gian báo rồi nhả: dòng "cần công cụ" vẫn tắt', () => {
  const ctx = tao({ map: { nodes: [khoang({ toolTag: 'Ice' })] } });
  cam(ctx, 4);
  chay(ctx, 1, ban);
  chay(ctx, 400, giu);
  assert.equal(ctx.gear.notice, 'cần Thermal Cutter', 'còn giữ thì vẫn báo');
  cam(ctx, 1);
  chay(ctx, 400);
  assert.equal(ctx.gear.notice, null);
});

test('37c khung rộng (GD-152): con ở ngoài khung 16:9 mà trong khung 3:1 và trong tầm thì Rifle trúng', () => {
  const hp = (rong) => {
    datRong(rong);
    try {
      const d = 10 / Math.SQRT2; // 10 u sang ngang màn hình: khung 16:9 chỉ thấy tới 8,9 u
      const ctx = tao({ creatures: [con('moth', 100 + d, 100 - d)] });
      ctx.camera = createCamera({ x: 100, z: 100 });
      cam(ctx, 3);
      chay(ctx, 1, { fire: true, aimX: 100 + d, aimZ: 100 - d });
      return ctx.creatures[0]?.hp ?? 0; // chết thì rời danh sách
    } finally { datRong(1920); }
  };
  const day = hp(1920);
  assert.equal(day, con('moth').hp);
  assert.ok(hp(3240) < day, 'khung rộng thấy con vật thì phải bắn trúng');
});

// 2.10 "Dấu đích ở mép màn": điện thoại 962 x 325, khung 4,2, camera khóa vào người.
const CAO = 1080;
const RONG_DT = Math.round((CAO * 962) / 325);
const HUD_DT = [{ l: 0, t: 0, r: 830, b: 300 }, { l: RONG_DT - 630, t: 0, r: RONG_DT, b: 300 }, { l: 1100, t: 860, r: 2100, b: CAO }]; // cụm Oxy, bản đồ, dãy ô trang bị
const gCam = new Proxy({}, { get: () => () => {}, set: () => true });
function dienThoai(viec) {
  const cu = [globalThis.innerWidth, globalThis.innerHeight];
  Object.assign(globalThis, { innerWidth: 962, innerHeight: 325 });
  datRong(RONG_DT);
  datManCham(true);
  try { return viec(); } finally { datManCham(false); datRong(RONG_CHUAN); [globalThis.innerWidth, globalThis.innerHeight] = cu; }
}
test('Dấu lõi Scrapmaw ở bốn mép và dưới ô trang bị, nhường chỗ cho HUD', () => {
  const thu = (rong, hud) => {
    const cam = createCamera({ size: 5.4 });
    const arrows = createArrows();
    const boss = { exposed: true, exposedTime: 2, staggered: true };
    const le = 0.9 * PX_U * cam.scale();
    const [x, y] = [rong / 2, CAO / 2];
    const ve = (u, v, giam = false, dich = null) => {
      const { x, z } = cam.toWorld(u, v - cam.proj().Y(0, 0, choLoi({ x: 0, z: 0 }).h) * cam.scale());
      Object.assign(boss, { x, z });
      const g = {
        translate(a, b) { this.x = a; this.y = b; },
        rotate(a) { this.a = a; },
        scale(k) { this.k = k; },
      };
      const but = new Proxy(g, { get: (o, ten) => o[ten] ?? gCam[ten] });
      g.dau = arrows.draw(but, cam, [], null, rong, CAO, 1, DT, [], () => hud, dich, boss, giam);
      return g;
    };
    assert.deepEqual(ve(x, y).dau, []);
    assert.deepEqual(ve(x, le + 1).dau, []);
    assert.deepEqual(ve(x, le - 1).dau, ['loi']);
    const mep = 48 * coDoc(26) / 26;
    for (const [u, v] of [[-1, y], [rong + 1, y], [x, -1], [rong - 300, CAO + 1]]) {
      const d = ve(u, v);
      assert.deepEqual(d.dau, ['loi']);
      gan(d.x, Math.max(mep, Math.min(rong - mep, u)), 0.1);
      gan(d.y, Math.max(mep, Math.min(CAO - mep, v)), 0.1);
      gan(Math.cos(d.a - Math.atan2(v - d.y, u - d.x)), 1, 0.001);
    }
    const d = ve(x, CAO - 150);
    assert.deepEqual(d.dau, ['loi']);
    assert.ok(thayTrenMan(d, rong, CAO, hud));
    gan(Math.cos(d.a - Math.atan2(CAO - 150 - d.y, x - d.x)), 1, 0.001);
    assert.deepEqual(ve(x, y).dau, []);
    const dich = { speciesId: 'BS-1', id: 'b', x: 100, z: 100 };
    assert.deepEqual(ve(x, -1, false, dich).dau, ['loi']);
    boss.exposedTime = 0.5;
    assert.notEqual(ve(x, -1).k, ve(x, -1, true).k);
    const k = ve(x, -1, true).k;
    boss.exposedTime = 0.25;
    assert.equal(ve(x, -1, true).k, k);
    boss.exposedTime = 0;
    assert.deepEqual(ve(x, -1).dau, []);
    boss.exposed = false;
    boss.exposedTime = 1;
    assert.deepEqual(ve(x, -1, false, dich).dau, ['dich:b']);
  };
  thu(1920, [{ l: 700, t: 850, r: 1220, b: CAO, trangBi: true }]);
  dienThoai(() => thu(RONG_DT, [...HUD_DT.slice(0, 2), { ...HUD_DT[2], trangBi: true }]));
});

/** Bắn một phát theo hướng u. Trả con mất máu, con có dấu, và các dấu vẽ ra khung ngay sau phát đó. */
function banThu(creatures, u, { o = 3, map = {}, ngam = true } = {}) {
  const ctx = tao({ creatures, map });
  ctx.camera = createCamera({ x: 100, z: 100, size: 4.2 });
  Object.assign(ctx.player, { faceX: u.x, faceZ: u.z });
  cam(ctx, o);
  const truoc = new Map(ctx.creatures.map((c) => [c.id, c.hp]));
  const luc = ctx.creatures.map((c) => ({ ...c }));
  chay(ctx, 1, { fire: true, aimActive: ngam, aimX: 100 + u.x * 8, aimZ: 100 + u.z * 8 });
  const trung = [...truoc].filter(([id, hp]) => (ctx.creatures.find((c) => c.id === id)?.hp ?? 0) < hp).map(([id]) => id);
  const dich = conDich(luc, ctx.gear.dich);
  const ve = createArrows().draw(gCam, ctx.camera, [], ctx.player, RONG_DT, CAO, 1, DT, luc, () => HUD_DT, dich);
  return { ctx, trung, dich: ctx.gear.dich?.id ?? null, ve };
}
const LEN = { x: Math.SQRT1_2, z: Math.SQRT1_2 };
const XUONG = { x: -Math.SQRT1_2, z: -Math.SQRT1_2 };
const o11 = (loai, u, d = 11) => con(loai, 100 + u.x * d, 100 + u.z * d);

test('dấu đích: màn chạm ngắm thẳng lên và xuống, Rifle trúng con ở 11 u và có dấu', () => dienThoai(() => {
  for (const u of [LEN, XUONG]) {
    const r = banThu([o11('eel', u)], u);
    assert.deepEqual([r.trung, r.dich, r.ve], [['eel'], 'eel', ['dich:eel']]);
    // Không ngắm: không dấu, vẫn chặn như 37c.
    const k = banThu([o11('eel', u)], u, { ngam: false });
    assert.deepEqual([k.trung, k.dich, k.ve], [[], null, []]);
    // Vật cản chặn đường: không dấu, không trúng.
    const c = banThu([o11('eel', u)], u, { map: { solids: [{ shape: 'circle', x: 100 + u.x * 4, z: 100 + u.z * 4, r: 1 }] } });
    assert.deepEqual([c.trung, c.dich, c.ve], [[], null, []]);
    // Con đứng trước che con đứng sau: trúng con trước, đang thấy nên không dấu.
    const t = banThu([o11('eel', u), o11('ray', u, 3)], u);
    assert.deepEqual([t.trung, t.ve], [['ray'], []]);
    // Tether và Stasis cũng có dấu, dụng cụ thì không.
    for (const o of [1, 2]) assert.deepEqual(banThu([o11('eel', u, 7)], u, { o }).ve, ['dich:eel']);
    assert.equal(banThu([o11('eel', u, 7)], u, { o: 4 }).dich, null);
  }
  // Thôi ngắm là tắt ngay.
  const { ctx } = banThu([o11('eel', LEN)], LEN);
  chay(ctx, 1, { aimActive: false });
  assert.equal(ctx.gear.dich, null);
  // Đang chờ nhịp bắn thì dấu vẫn hiện, hết đạn thì không.
  chay(ctx, 1);
  const nham = { aimX: 100 + LEN.x * 8, aimZ: 100 + LEN.z * 8 };
  chay(ctx, 1, nham);
  assert.ok(ctx.gear.cooldown > 0 && ctx.gear.dich?.id === 'eel');
  ctx.gear.ammo['TOL-603'] = 0;
  chay(ctx, 1, nham);
  assert.equal(ctx.gear.dich, null);
}));

test('dấu đích: xúc tu Scrapmaw xét chỗ đường ngắm chạm, không xét chân neo', () => dienThoai(() => {
  // Chân neo ở 10 u phía trên màn (khuất), đầu kia ở ngay cạnh người.
  const neo = { id: 'neo', speciesId: 'BS-1', part: 'anchor', hp: 100, maxHp: 100, radius: 0.5, state: 'drift', x: 100 + LEN.x * 10, z: 100 + LEN.z * 10, den: { x: 103, z: 100 } };
  const gan = banThu([{ ...neo }], { x: 1, z: 0 });
  assert.deepEqual([gan.dich, gan.ve], ['neo', []], 'chỗ ngắm còn thấy');
  assert.deepEqual(banThu([{ ...neo }], LEN).ve, ['dich:neo'], 'ngắm vào đoạn khuất');
}));

test('dấu đích: quét mọi hướng và quãng, Rifle không trúng con khuất nào mà thiếu dấu, có dấu thì trúng', () => dienThoai(() => {
  let khuat = 0;
  for (let a = 0; a < 360; a += 6) for (let d = 1; d <= 12; d += 0.5) for (const lech of [0, 4]) {
    const [r, n] = [(a * Math.PI) / 180, ((a + lech) * Math.PI) / 180];
    const c = o11('eel', { x: Math.cos(r), z: Math.sin(r) }, d);
    const kq = banThu([c], { x: Math.cos(n), z: Math.sin(n) });
    const thay = thayTrenMan(kq.ctx.camera.toScreen(c.x, c.z), RONG_DT, CAO, HUD_DT);
    const [trung, dau] = [kq.trung.length > 0, kq.ve.includes('dich:eel')];
    assert.equal(dau, trung && !thay, `góc ${a} lệch ${lech} cách ${d}: trúng ${trung}, thấy ${thay}, dấu ${dau}`);
    if (dau) khuat += 1;
  }
  assert.ok(khuat > 200, `chỉ ${khuat} lượt khuất`);
}));

test('dấu đích: máy tính giữ nguyên 37c, không có dấu', () => {
  for (const u of [LEN, XUONG]) {
    const r = banThu([o11('eel', u)], u);
    assert.deepEqual([r.trung, r.dich], [[], null]);
  }
});

test('66d: Scrapmaw pha 2 thì chuột trên hình thân là ngắm vào tâm thân, đủ mọi hướng đứng, vỏ mở hay khép', () => {
  const camera = createCamera({ x: 46, z: 5 });
  const than = { x: 48, z: 6, radius: 1.6 }; // vòng trúng đạn của lõi
  const boss = { state: 'p2', x: than.x, z: than.z };
  const tam = camera.toScreen(than.x, than.z);
  const chi = ([dx, dy], them = {}) => { // con trỏ lệch điểm sàn giữa thân (dx, dy) u trên màn, dy âm là lên trên
    const p = camera.toWorld(tam.x + dx * PX_U * camera.scale(), tam.y + dy * PX_U * camera.scale());
    return { diem: p, ra: chiXucTu({ camera, creatures: [], boss: { ...boss, ...them.boss }, input: { aimX: p.x, aimZ: p.z, chuot: them.chuot ?? true } }) };
  };
  // Đo trên ảnh chụp mẫu 3D: lõi, giữa miệng lúc khép vỏ, hai mép miệng, hai vai, đáy ngực.
  const HINH = [[0, -1.6], [0, -1.4], [1.1, -1.4], [-1.1, -1.4], [1.4, -0.9], [-1.4, -0.9], [0, 0.2]];
  for (let k = 0; k < 36; k++) {
    for (const xa of [2.5, 4, 5.5, 7]) {
      const g = (k * Math.PI) / 18;
      const me = { x: than.x + Math.cos(g) * xa, z: than.z + Math.sin(g) * xa };
      for (const diem of HINH) {
        const { ra } = chi(diem);
        const d = Math.hypot(ra.x - me.x, ra.z - me.z);
        assert.ok(chamThan(than, me.x, me.z, (ra.x - me.x) / d, (ra.z - me.z) / d) !== null, `đứng hướng ${k * 10} độ cách ${xa} u, chuột ${diem}: trượt`);
      }
    }
  }
  const trong = [];
  for (let k = 0; k < 36; k++) trong.push([Math.cos((k * Math.PI) / 18) * 3, Math.sin((k * Math.PI) / 18) * 3]);
  for (const [ten, c] of [...trong.map((d) => ['sàn trống cách thân 3 u', chi(d)]), ['chưa sang pha 2', chi([1, 0], { boss: { state: 'p1' } })], ['cần, ngón tay', chi([1, 0], { chuot: false })]]) {
    assert.deepEqual(c.ra, c.diem, ten + ': giữ nguyên điểm ngắm');
  }
});
