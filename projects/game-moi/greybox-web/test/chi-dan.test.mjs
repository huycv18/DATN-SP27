// Chỉ dẫn người mới (demo-d4.md): chữ đúng nguồn, bước đúng lúc, học rồi thì thôi.
import { test, assert, docJson } from './khung.mjs';
import { readFileSync } from 'node:fs';
import { CHU, CHU_CHAM, CHU_MAY, PHIM } from '../src/data/chi-dan.mjs';
import { BUOC, createChiDan, vongSang } from '../src/tools/chi-dan.mjs';
import { taoThanh, tachChu, veDich } from '../src/ui/chi-dan.mjs';
import { KIEU } from '../src/ui/kieu.mjs';
import { createCamera, datRong, RONG_CHUAN } from '../src/core/camera.mjs';

const DAU_HIEU = ['tut.t02', 'tut.t03', 'tut.t04', 'tut.t07', 'tut.t11', 'tut.t38', 'tut.t12', 'tut.t21', 'tut.t31', 'tut.t61', 'tut.t64', 'tut.t65', 'demo.run'];
// Câu đang nói hoặc dấu hiệu đang hiện.
const co = (r, ma) => r?.ma === ma || !!r?.hieu?.includes(ma);

test('chữ: mã tut.* khớp strings.tsv, không câu nào quá 40 ký tự, phím nào cũng có tên', () => {
  const nguon = Object.fromEntries(readFileSync(new URL('../../strings/strings.tsv', import.meta.url), 'utf8').split(/\r?\n/).map((d) => d.split('\t')).map(([ma, chu]) => [ma, chu]));
  for (const [ma, chu] of Object.entries(CHU)) {
    if (ma.startsWith('tut.')) assert.equal(chu, nguon[ma], ma);
    assert.ok(chu.length <= 40, `${ma}: ${chu.length}`);
    for (const [, k] of chu.matchAll(/\{(\w+)\}/g)) assert.ok(PHIM[k] || k === 'slot', k);
  }
  for (const b of BUOC) assert.equal(!CHU[b.id], DAU_HIEU.includes(b.id), `${b.id}: câu hay dấu hiệu`);
  // GD-181: câu ngày 1 tối đa 6 từ, ô phím tính một từ.
  for (const n of ['01', '06', '08', '09', '23', '60', '62', '63']) for (const c of [CHU[`tut.t${n}`], CHU_CHAM[`tut.t${n}`] ?? '']) assert.ok(c.split(/\s+/).length <= 6, c);
  assert.deepEqual(tachChu('demo.run'), [{ phim: 'Shift' }], 'máy tính: chỉ một ô phím');
  assert.deepEqual(tachChu('demo.run', {}, true), []);
  assert.deepEqual(tachChu('tut.t08'), ['Giữ ', { phim: 'Chuột trái' }, ' tới khi vỡ']);
});

test('T67 chỉ dạy sáng ngày 2 trong trạm, hết sau 8 giây hoặc khi rời trạm', () => {
  const ctx = gia();
  Object.assign(ctx.game, { where: 'station', day: 1, phase: 'morning' });
  const cd = createChiDan(ctx);
  assert.notEqual(cd.goi('tram', 0).ma, 'tut.t67');
  ctx.game.day = 2;
  ctx.game.phase = 'afternoon';
  assert.notEqual(cd.goi('tram', 1)?.ma, 'tut.t67');
  ctx.game.phase = 'morning';
  assert.notEqual(cd.goi('cuakhi', 2)?.ma, 'tut.t67');
  assert.equal(cd.goi('tram', 4).ma, 'tut.t67');
  for (let i = 1; i <= 16; i++) cd.goi('tram', 4 + i / 2);
  assert.equal(ctx.game.flags.daHoc['tut.t67'], 1);
  assert.notEqual(createChiDan(ctx).goi('tram', 0)?.ma, 'tut.t67');
  ctx.game.flags.daHoc = {};
  const som = createChiDan(ctx);
  assert.equal(som.goi('tram', 0).ma, 'tut.t67');
  ctx.game.where = 'trip';
  som.goi(null, 0.1);
  assert.equal(ctx.game.flags.daHoc['tut.t67'], 1);
});

test('GD-181: câu hết Oxy hiện ngay lần ra ngoài đầu, nhặt món không tắt, ngày 1 ngoài trận không nhắc né', () => {
  const ctx = gia();
  ctx.game.day = 1;
  ctx.creatures = [{ id: 'c', hp: 5, x: 2, z: 0, attack: { phase: 'telegraph' } }];
  const cd = createChiDan(ctx);
  assert.equal(cd.goi(null, 0).ma, 'tut.t06');
  ctx.events.emit('node:done', { nodeId: 'x' });
  assert.equal(cd.goi(null, 0.1).ma, 'tut.t06');
  ctx.creatures = [];
  ctx.gear.beam.state = 'holding';
  assert.ok(!['tut.t19', 'tut.t39'].includes(cd.goi(null, 0.2).ma), 'giữ bám ngoài trận boss không có câu');
});

test('GD-181: câu bắt sống ghim con dạy bắt, tắt khi cờ đã dùng', () => {
  const ctx = gia();
  ctx.game.flags.daHoc = { 'tut.t04': 1, 'tut.t06': 1, 'tut.t02': 1 };
  const cd = createChiDan(ctx);
  ctx.creatures = [{ id: 'a', hp: 5, x: 3, z: 1 }, { id: 'b', hp: 5, x: 6, z: 2, moiBat: true }];
  const r = cd.goi(null, 0);
  assert.deepEqual([r.ma, r.dich.x], ['tut.t13', 6]);
  ctx.game.flags.moiBat = 1;
  assert.notEqual(cd.goi(null, 0.1)?.ma, 'tut.t13');
});

test('GD-181: một câu lấy hàng giao cho tàu, giao xong thì tắt', () => {
  const ctx = gia();
  Object.assign(ctx.game, { where: 'port', rooms: { KH04: true }, milestones: {}, day: 1 });
  ctx.trade = { counter: [{ id: 'm' }], hand: null, stats: { done: 0 }, docks: [{ ship: { state: 'waiting' } }] };
  const cd = createChiDan(ctx);
  assert.equal(cd.goi(null, 0).ma, 'tut.t23', 'đơn đầu không hết giờ: không nhắc tàu chờ có hạn');
  Object.assign(ctx.trade, { counter: [null], hand: { id: 'm' } });
  assert.equal(cd.goi(null, 0.1).ma, 'tut.t23');
  ctx.trade.stats.done = 1;
  assert.notEqual(cd.goi(null, 0.2)?.ma, 'tut.t23');
});

test('T68: quá 80 m ngoài Cinder mới hiện, đọc đủ 8 giây dù quay lại gần, một lần mỗi bản lưu', () => {
  const ctx = gia();
  ctx.game.flags.daHoc = { 'tut.t06': 1, 'tut.t04': 1, 'tut.t02': 1 };
  const cd = createChiDan(ctx);
  ctx.player.x = 80;
  assert.notEqual(cd.goi(null, 0)?.ma, 'tut.t68');
  ctx.player.x = 81;
  assert.equal(cd.goi(null, 3)?.ma, 'tut.t68');
  ctx.player.x = 10;
  assert.equal(cd.goi(null, 3.4)?.ma, 'tut.t68');
  for (let t = 3.8; t < 14; t += 0.4) cd.goi(null, t);
  ctx.player.x = 120;
  assert.notEqual(cd.goi(null, 17)?.ma, 'tut.t68');
  const trong = gia();
  trong.map.scene = 'cinder';
  trong.player.x = 200;
  assert.notEqual(createChiDan(trong).goi(null, 0)?.ma, 'tut.t68');
});

test('bản 149: Shift trên máy tính là ô phím, T11 và khoan chỉ còn dấu hiệu', () => {
  const ctx = gia();
  Object.assign(ctx.game, { where: 'station', day: 1, rooms: { KH04: true }, flags: { daHoc: { 'tut.t32': 1 } } });
  ctx.input = {};
  const cd = createChiDan(ctx);
  assert.equal(cd.goi('tram', 0).ma, null);
  assert.equal(cd.goi('tram', 0.1, true).ma, 'demo.run');
  ctx.input.runHeld = true;
  assert.notEqual(cd.goi('tram', 0.2, true)?.ma, 'demo.run');

  const bay = gia();
  bay.game.flags.daHoc = { 'tut.t04': 1, 'tut.t06': 1, 'tut.t02': 1 };
  bay.map.nodes = [{ id: 'q', kind: 'Node', contentId: 'SLV-102', x: 3, z: 0 }];
  const r = createChiDan(bay).goi(null, 0, true);
  assert.deepEqual([r.ma, r.hieu, r.phim.slot], [null, ['demo.drill'], '2']);
});

test('T31: thanh Oxy nhận mức hiện tại và phần một lần Dash lấy đi', () => {
  const ctx = gia();
  ctx.game.flags.daHoc = { 'tut.t04': 1, 'tut.t06': 1, 'tut.t02': 1 };
  ctx.params = { 'DashProfile.DashOxyCost': 8 };
  Object.assign(ctx.player, { oxygen: 61, oxygenMax: 100 });
  const cd = createChiDan(ctx);
  ctx.events.emit('player:dash');
  const r = cd.goi(null, 0);
  assert.ok(co(r, 'tut.t31'));
  assert.deepEqual([r.phim.oxy, r.phim.mat], [0.65, 0.08]);
});

test('T23: vòng ở quầy có hàng, cầm lên thì chuyển sang dock của tàu đặt món đó', () => {
  const ctx = gia();
  Object.assign(ctx.game, { where: 'port', day: 1, milestones: {} });
  ctx.trade = { hand: null, counter: [null, 'a'], orders: [{ id: 'o1', key: 'a' }], docks: [{ ship: null }, { ship: { orderId: 'o1' } }],
    layout: { counter: [{ x: 1, z: 1 }, { x: 2, z: 2 }], docks: [{ x: 8, z: 8 }, { x: 9, z: 9 }] } };
  const cd = createChiDan(ctx);
  assert.deepEqual(cd.goi(null, 0).dich, { x: 2, z: 2, r: 1 });
  Object.assign(ctx.trade, { hand: 'a', counter: [null, null] });
  assert.deepEqual(cd.goi(null, 0.1).dich, { x: 9, z: 9, r: 1.6 });
});

test('ván mới không tải lại trang: câu đọc lại đủ 8 giây, T68 không hiện cạnh trạm, đồ nhặt ván trước không tính', () => {
  const ctx = gia();
  const cd = createChiDan(ctx);
  let t = 0;
  const chay = (giay) => { let r; for (const het = t + giay; t < het;) r = cd.goi(null, t += 0.4); return r; };
  ctx.player.x = 90;
  ctx.events.emit('node:done', { nodeId: 'x' });
  ctx.map.nodes = [{ id: 'n', kind: 'Loose', x: 91, z: 0 }];
  assert.equal(chay(1).ma, 'tut.t68', 'xa trạm thì T68 đứng trước');
  chay(30);
  assert.ok(ctx.game.flags.daHoc['tut.t06'] && ctx.game.flags.daHoc['tut.t68']);
  ctx.events.emit('node:done', { nodeId: 'n' });
  ctx.game = null; // về màn mở đầu
  assert.equal(cd.goi(null, t += 0.4), null);
  ctx.game = gia().game; // ván mới
  ctx.player.x = 0;
  ctx.map.nodes = [{ id: 'm', kind: 'Loose', x: 1, z: 0 }];
  const r = chay(1);
  assert.equal(r.ma, 'tut.t06', 'không phải T68');
  assert.ok(co(r, 'tut.t07'), 'món đã nhặt ở ván trước không làm ván này coi như đã biết nhặt');
  assert.equal(chay(6).ma, 'tut.t06', 'giây thứ 7 vẫn còn');
  assert.notEqual(chay(3)?.ma, 'tut.t06');
});

test('mở Tạm dừng, Sổ tay, Kho, Bản đồ hay bảng che thì câu đang đọc ngừng đếm, báo cáo bán hàng vẫn đếm', () => {
  const ctx = gia();
  ctx.debug = { paused: false };
  ctx.game.flags.daHoc = { 'tut.t04': 1, 'tut.t02': 1 };
  const cd = createChiDan(ctx);
  let t = 0;
  const chay = (giay, man = null, banDo) => { let r; for (const het = t + giay; t < het;) r = cd.goi(man, t += 0.4, false, banDo); return r; };
  assert.equal(chay(3).ma, 'tut.t06');
  ctx.debug.paused = true;
  for (const man of ['tamdung', 'sotay', null]) chay(20, man);
  ctx.debug.paused = false;
  chay(20, 'cargo');
  chay(20, 'bando');
  chay(20, 'tram', true); // World Map mở lúc đang đi trong trạm
  assert.equal(chay(3).ma, 'tut.t06', 'mới đọc 6 giây');
  assert.notEqual(chay(3)?.ma, 'tut.t06');
  assert.ok(ctx.game.flags.daHoc['tut.t06']);
  // Trận dừng ở báo cáo bán hàng nhưng T64 được đọc ngay trên màn đó.
  const ban = gia();
  ban.debug = { paused: true };
  ban.game.where = 'station';
  const cb = createChiDan(ban);
  for (let s = 0; s < 12; s += 0.4) cb.goi('baocao', s);
  assert.ok(ban.game.flags.daHoc['tut.t64']);
});

// ctx giả vừa đủ cho phần chỉ dẫn đọc.
function gia(them = {}) {
  const nghe = {};
  return {
    events: { on: (t, f) => (nghe[t] ??= []).push(f), emit: (t, d) => (nghe[t] ?? []).forEach((f) => f(d)) },
    c1: { Recipe: [] }, input: {}, cargo: { stacks: [] }, creatures: [], trip: { state: 'flying', time: 1 },
    gear: { slots: ['TOL-601', 'TOL-604', null, null], active: 0, beam: { state: 'idle' } },
    game: { where: 'trip', day: 2, tripIndex: 1, rooms: { KH04: true }, flags: {}, storage: { items: {} } },
    player: { x: 0, z: 0, vx: 0, vz: 0, oxygen: 300, oxygenMax: 330 },
    map: { scene: 'wake', spawn: { x: 0, z: 0 }, solids: [], doors: [], nodes: [], beacons: [], pockets: [], corridor: null, bounds: { minX: -99, maxX: 99, minZ: -99, maxZ: 99 } },
    ...them,
  };
}

test('GD-189: T65 bay một lượt, giữ viền qua các màn rồi hết giờ đọc', () => {
  const ctx = gia();
  Object.assign(ctx.game, { where: 'station', milestones: { 'C1.8': 1 } });
  const cd = createChiDan(ctx);
  assert.equal(cd.goi('tram', 0).bayHinh, true);
  for (const man of ['kho', 'bando', 'menu', 'khoang']) {
    cd.goi(man, 0);
    const mo = cd.goi('tram', 0);
    assert.ok(co(mo, 'tut.t65'));
    assert.equal(mo.bayHinh, false);
  }
  assert.ok(co(cd.goi('tram', 0.5), 'tut.t65'));
  for (let t = 1; t < 8; t += 0.5) assert.ok(co(cd.goi('tram', t), 'tut.t65'));
  assert.ok(!co(cd.goi('tram', 8), 'tut.t65'));
  assert.equal(ctx.game.flags.daHoc['tut.t65'], 1);
  ctx.game.flags = {};
  cd.goi('sotay', 9);
  assert.ok(!co(cd.goi('tram', 10), 'tut.t65'));
});

test('viền Sổ tay chờ câu chỉ dẫn tắt, giờ đọc của viền cũng chờ', () => {
  const ctx = gia();
  Object.assign(ctx.game, { where: 'station', day: 3, phase: 'morning', milestones: { 'C1.8': 1 } });
  const cd = createChiDan(ctx);
  let t = 0;
  let mo = cd.goi('tram', t);
  assert.equal(mo.ma, 'tut.t32'); // "Chạm nút Bản đồ"
  assert.equal(mo.bayHinh, true); // tờ hình vẫn bay ngay
  while (mo?.ma && t < 40) mo = cd.goi('tram', (t += 0.5));
  assert.ok(!mo.ma && co(mo, 'tut.t65'), 'câu tắt thì viền còn đó để hiện');
  assert.equal(ctx.game.flags.daHoc['tut.t65'], undefined);

  const goc = { dataset: {}, classList: { contains: () => false }, querySelectorAll: () => [] };
  globalThis.document = { createElement: () => ({ ownerDocument: { documentElement: goc }, dataset: {}, classList: { toggle() {} }, setAttribute() {}, replaceChildren() {}, append() {} }), createTextNode: (x) => x };
  try {
    const thanh = taoThanh();
    thanh.capNhat({ ma: 'tut.t32', hieu: ['tut.t65'], phim: {} }, 'tram');
    assert.equal(goc.dataset.goiyCau, '1');
    thanh.capNhat({ ma: null, hieu: ['tut.t65'], phim: {} }, 'tram');
    assert.equal(goc.dataset.goiyCau, '');
  } finally {
    delete globalThis.document;
  }
  assert.match(KIEU, /:not\(\[data-goiy-cau="1"\]\) \[data-khoa="Sổ tay"\],\s*html[^{]*\.dt-tram button:nth-child\(1\)\{outline:/);
});

test('GD-189: dấu bay chỉ trên nút ban đầu, gỡ sau 1,2 giây hoặc khi hết bước', () => {
  const goc = { dataset: {}, querySelectorAll: () => [nut] };
  let nut = { dataset: {} };
  const cu = globalThis.setTimeout;
  const hoiMay = globalThis.matchMedia;
  let tat;
  globalThis.document = { createElement: () => ({ ownerDocument: { documentElement: goc }, setAttribute() {} }) };
  globalThis.setTimeout = (f, ms) => { assert.equal(ms, 1200); tat = f; };
  try {
    const thanh = taoThanh();
    const mo = { hieu: ['tut.t65'] };
    thanh.capNhat({ ...mo, bayHinh: true });
    const dau = nut;
    assert.equal(dau.dataset.goiyBay, '1');
    nut = { dataset: {} };
    thanh.capNhat(mo);
    assert.equal(nut.dataset.goiyBay, undefined);
    tat();
    assert.equal(dau.dataset.goiyBay, undefined);
    assert.equal(goc.dataset.goiy, 'tut.t65');
    thanh.capNhat({ ...mo, bayHinh: true });
    thanh.capNhat(null);
    assert.equal(nut.dataset.goiyBay, undefined);
    assert.equal(goc.dataset.goiy, '');
    globalThis.matchMedia = () => ({ matches: true });
    thanh.capNhat({ ...mo, bayHinh: true });
    assert.equal(nut.dataset.goiyBay, undefined);
    assert.equal(goc.dataset.goiy, 'tut.t65');
  } finally {
    globalThis.matchMedia = hoiMay;
    delete globalThis.document;
    globalThis.setTimeout = cu;
  }
});

test('chuyến đầu: vòng một, dừng trong vòng hai, nhặt, cầm khoan rồi khoan, học rồi không nhắc', () => {
  const ctx = gia();
  const [a, b] = vongSang(ctx.map);
  assert.deepEqual([a.x, b.x], [12, 19]);
  ctx.game.flags.daHoc = { 'tut.t06': 1 };
  const cd = createChiDan(ctx);
  let t = 0;
  const goi = (n = 1) => { let r; for (let i = 0; i < n; i++) r = cd.goi(null, t += 0.1); return r; };
  const sauNghi = () => goi(25); // giữa hai câu nghỉ 2 giây
  assert.deepEqual([goi().ma, goi().hieu, goi().dich.x], [null, ['tut.t04'], 12], 'chỉ có vòng sáng, không câu');
  assert.equal(goi(230).nhay, true, 'quá 20 giây thì đích nhấp nháy');
  Object.assign(ctx.player, { x: 12, vx: 5 });
  assert.deepEqual(goi().hieu, ['tut.t02'], 'tới vòng là tắt, ô mục tiêu nháy');
  Object.assign(ctx.player, { x: 19, vx: 0 });
  ctx.map.nodes = [{ id: 'p', kind: 'Loose', x: 20, z: 0 }, { id: 'q', kind: 'Node', contentId: 'SLV-102', x: 60, z: 0 }];
  assert.ok(co(sauNghi(), 'tut.t07'));
  ctx.map.nodes[0].done = true;
  ctx.events.emit('node:done', { nodeId: 'p' });
  assert.ok(co(sauNghi(), 'tut.t02'));
  assert.equal(goi(100), null);
  ctx.player.x = 58;
  sauNghi();
  assert.deepEqual([goi().hieu, goi().phim.slot], [['demo.drill'], '2']);
  ctx.gear.active = 1;
  assert.equal(goi().ma, 'tut.t08');
  ctx.map.nodes[1].done = true;
  ctx.events.emit('node:done', { nodeId: 'q' });
  assert.equal(goi(), null);
  // Lượt sau của cùng bản lưu không nhắc lại, trừ Oxy sắp hết.
  const sau = gia({ game: ctx.game });
  sau.player.oxygen = 60;
  const cd2 = createChiDan(sau);
  assert.equal(cd2.goi(null, 0).ma, 'tut.t63');
  for (let i = 1; i < 100; i++) cd2.goi(null, i / 10);
  assert.notEqual(cd2.goi(null, 10.1)?.ma, 'tut.t63', 'đọc 8 giây rồi tắt');
  sau.events.emit('trip:start');
  assert.equal(cd2.goi(null, 10.2).ma, 'tut.t63', 'chuyến sau lại báo');
});

test('ở trạm nhắc cách chạy, chạy một lần là thôi (GD-161)', () => {
  const ctx = gia();
  Object.assign(ctx.game, { where: 'station', flags: { daHoc: { 'tut.t32': 1 } } }); // câu mở bản đồ đứng trước, coi như đã học
  const cd = createChiDan(ctx);
  assert.ok(co(cd.goi('tram', 0), 'demo.run')); // 'tram' là màn lúc đang đi
  assert.ok(!co(cd.goi('khoang', 0.1), 'demo.run'), 'đang mở màn phòng thì không chen');
  ctx.input.runHeld = true;
  cd.goi('tram', 0.2);
  ctx.input.runHeld = false;
  assert.ok(!co(cd.goi('tram', 0.3), 'demo.run'));
});

test('ngày đầu ở trạm và tối bán đầu: đi tới điểm sáng, mở bán, bình Oxy rồi hình vẽ, có Linh thì không', () => {
  const ctx = gia({ c1: { Recipe: [{ RecipeID: 'RPR-KH04', inputs: [{ itemId: 'RES-101', qty: 1 }] }], ItemDefinition: [] } });
  Object.assign(ctx.game, { where: 'station', day: 1, tripIndex: 0, rooms: { KH04: false }, milestones: {}, phase: 'morning' });
  const cd = createChiDan(ctx);
  assert.equal(cd.goi('tram', 0).ma, 'tut.t01');
  cd.goi('cuakhi', 0.1);
  assert.ok(co(cd.goi('cuakhi', 3), 'tut.t03'));
  Object.assign(ctx.game, { tripIndex: 1, rooms: { KH04: true }, phase: 'evening' });
  cd.goi('menu', 4);
  assert.ok(co(cd.goi('menu', 7), 'tut.t21'));
  ctx.game.milestones['C1.8'] = 1;
  cd.goi('baocao', 8);
  assert.ok(co(cd.goi('baocao', 11), 'tut.t64'));
  for (let t = 11; t < 20; t += 0.4) cd.goi('baocao', t);
  assert.ok(!co(cd.goi('baocao', 23), 'tut.t65'), 'màn báo cáo không có nút Sổ tay');
  assert.ok(co(cd.goi('tram', 24), 'tut.t65'), 'về trạm thì tờ hình bay vào nút Sổ tay');
  // Đơn hết giờ, chưa giao được: không nói có hình vẽ. Mua bình Oxy rồi thì lời mời tắt ngay.
  const hut = gia();
  Object.assign(hut.game, { where: 'station', tripIndex: 1, rooms: { KH04: true }, milestones: {}, phase: 'sleep', lastTrade: {} });
  const ch = createChiDan(hut);
  ch.goi('baocao', 0);
  assert.ok(co(ch.goi('baocao', 3), 'tut.t64'));
  hut.game.lastTrade.oxy = 1;
  for (let t = 3.4; t < 30; t += 0.4) { const r = ch.goi('baocao', t); assert.ok(!co(r, 'tut.t64') && !co(r, 'tut.t65'), `giây ${t.toFixed(1)}`); }
  const cu = gia();
  Object.assign(cu.game, { where: 'station', rooms: { KH04: true }, milestones: { 'C1.6': 3 }, phase: 'sleep' });
  assert.equal(createChiDan(cu).goi('baocao', 0), null, 'bản lưu đã có Linh: không nói bình Oxy và hình vẽ');
});

test('GD-181: cạnh đồ nhặt được thì câu nhặt thắng câu bay tới vòng sáng, nhặt món đầu là tắt hẳn', () => {
  const ctx = gia();
  ctx.map.nodes = [{ id: 'n1', kind: 'Loose', x: 8, z: 0 }];
  const cd = createChiDan(ctx);
  let t = 0;
  const goi = (giay) => { let r; for (const het = t + giay; t < het;) r = cd.goi(null, t += 0.4); return r?.hieu?.find((m) => m !== 'tut.t02') ?? null; };
  assert.equal(goi(1), 'tut.t04');
  ctx.player.x = 6;
  assert.equal(goi(3), 'tut.t07');
  ctx.map.nodes[0].done = true;
  ctx.events.emit('node:done', { nodeId: 'n1' });
  ctx.player.x = 0;
  for (let i = 0; i < 20; i++) assert.notEqual(goi(0.4), 'tut.t04');
});

test('đang đánh Scrapmaw chỉ hiện chỉ dẫn của trận, câu khác chờ xong trận', () => {
  const ctx = gia();
  Object.assign(ctx.map, { scene: 'cinder', beacons: [{ x: 2, z: 0 }] });
  ctx.game.flags.daHoc = { 'tut.t04': 1, 'tut.t02': 1, 'tut.t06': 1 };
  ctx.boss = { state: 'p2' };
  const cd = createChiDan(ctx);
  assert.equal(cd.goi(null, 0), null, 'đứng cạnh Beacon giữa trận thì không nhắc về trạm');
  ctx.creatures = [{ x: 1, z: 0, hp: 9, part: true, attack: { phase: 'telegraph' } }];
  assert.equal(cd.goi(null, 0.1).ma, 'tut.t14');
  ctx.creatures = [];
  ctx.player.oxygen = 10;
  assert.equal(cd.goi(null, 0.15).ma, 'tut.t63', 'giữa trận vẫn báo sắp hết Oxy');
  ctx.player.oxygen = 300;
  ctx.boss = { state: 'dead' };
  assert.equal(cd.goi(null, 3), null, 'thân boss chưa gục hết');
  assert.equal(cd.goi(null, 7).ma, 'tut.t15');
});

test('đã giao đơn đầu thì không dạy lại bài nhập môn', () => {
  const ctx = gia();
  ctx.map.nodes = [{ id: 'p', kind: 'Loose', x: 1, z: 0 }];
  ctx.game.flags.daHoc = { 'tut.t04': 1 };
  assert.ok(co(createChiDan(ctx).goi(null, 0), 'tut.t07'));
  ctx.game.milestones = { 'C1.8': 3 };
  assert.equal(createChiDan(ctx).goi(null, 0), null);
});

test('cảnh báo chiếm thanh, câu cũ quay lại sau', () => {
  const ctx = gia();
  const cd = createChiDan(ctx);
  assert.ok(co(cd.goi(null, 0), 'tut.t04'));
  ctx.creatures = [{ id: 'c', hp: 5, x: 2, z: 0, attack: { phase: 'telegraph' } }];
  assert.deepEqual([cd.goi(null, 0.1).ma, cd.goi(null, 0.2).canh], ['tut.t14', true]);
  ctx.events.emit('player:dash');
  assert.notEqual(cd.goi(null, 0.3)?.ma, 'tut.t14');
  assert.equal(cd.goi('tamdung', 0.4), null, 'đang mở màn khác thì không nhắc chuyện bay');
});

test('chuyến đầu của lượt chơi mới dùng map chọn sẵn, chuyến sau theo lượt chơi', async () => {
  const { seedChuyen, SEED_DAU } = await import('../src/game/index.mjs');
  assert.deepEqual([seedChuyen(5, 1, false), seedChuyen(99, 1, false)], [SEED_DAU, SEED_DAU]);
  assert.notEqual(seedChuyen(5, 2, true), seedChuyen(99, 2, true));
});

test('Khoang neo còn hỏng: chuyến nào cũng là map chuyến đầu với đồ cố định, sửa xong thì map theo lượt chơi', async () => {
  const [{ createWorld }, game] = await Promise.all(['../src/core/world.mjs', '../src/game/index.mjs'].map((u) => import(u)));
  const { ctx } = await createWorld({ ...docJson('../ban-giao/greybox-web/greybox-map.json'), MapShape: docJson('../ban-giao/greybox-web/map-dang-a.json') }, { seed: 1 });
  assert.equal(game.choiMoi(ctx, { seed: 5 }).ok, true);
  const bay = (seed) => { ctx.events.emit('map:request', { layout: 'seed', seed, phase: 'Morning' }); return ctx.map; };
  const m = bay(game.seedChuyen(5, 2, true));
  assert.equal(m.seed, game.SEED_DAU);
  assert.equal(m.chuyenDau.length, ctx.c1.FirstTripNode.length);
  const cho = m.chuyenDau.map((id) => m.nodes.find((n) => n.id === id));
  assert.deepEqual([cho[0].loot, cho[7].contentId, cho[9].kind], [[{ itemId: 'RES-101', qty: 2 }], 'SLV-102', 'Container']);
  // Nhặt hết thì dư đủ giá sửa neo.
  const tong = {};
  for (const n of cho) for (const l of n.loot) tong[l.itemId] = (tong[l.itemId] ?? 0) + l.qty;
  for (const i of game.kiemSua(ctx, 'KH04').inputs) assert.ok(tong[i.itemId] >= i.qty, i.itemId);
  ctx.game.rooms.KH04 = true;
  const sau = bay(game.seedChuyen(5, 2, true));
  assert.deepEqual([sau.seed, sau.chuyenDau], [game.seedChuyen(5, 2, true), undefined]);
});

test('dấu hướng chuyến đầu: chỗ kế tiếp, đủ đồ nhưng chưa mở hòm thì chưa chỉ về, mở rồi thì chỉ hành lang', () => {
  const ctx = gia({ c1: { Recipe: [{ RecipeID: 'RPR-KH04', inputs: [{ itemId: 'RES-101', qty: 1 }] }], ItemDefinition: [] } });
  Object.assign(ctx.game, { tripIndex: 2, rooms: { KH04: false }, flags: { daHoc: Object.fromEntries(BUOC.map((b) => [b.id, 1])) } });
  Object.assign(ctx.map, { corridor: { minX: -4, maxX: -2, minZ: -10, maxZ: 10 }, chuyenDau: ['a', 'h', 'b'],
    nodes: [{ id: 'a', kind: 'Loose', x: 10, z: 0 }, { id: 'h', kind: 'Container', x: 20, z: 0 }, { id: 'b', kind: 'Loose', x: 30, z: 0 }] });
  const cd = createChiDan(ctx);
  const x = () => { const r = cd.goi(null, 0); assert.equal(r.ma, null); return r.dich.x; };
  assert.equal(x(), 10);
  ctx.cargo.stacks = [{ itemId: 'RES-101', qty: 1 }];
  ctx.map.nodes[0].done = true;
  assert.equal(x(), 20, 'đủ đồ nhưng chưa mở hòm đầu');
  ctx.map.nodes[2].done = true;
  assert.equal(x(), 20, 'đi quá thì quay lại chỗ sót');
  ctx.map.nodes[1].done = true;
  assert.equal(x(), -3);
});

test('mũi tên cạnh người chỉ hiện khi đích ngoài khung hay dưới ô HUD, đích ở mép không làm nháy, 16:9 và 3:1', () => {
  let to = 0; // số lần gọi hàm vẽ kim
  const kim = () => { to += 1; };
  const g = new Proxy({}, { get: () => () => {}, set: () => true });
  let luc = 0;
  const co = (cam, dich, hud) => { luc += 1; to = 0; veDich(g, cam, { x: 0, z: 0 }, { r: 1, ...dich }, false, luc, true, hud, 0, null, kim); return to === 1; };
  try {
    for (const rong of [1920, 3240]) {
      datRong(rong);
      const cam = createCamera({ x: 0, z: 0, size: 5, smoothTime: 0, deadZone: 0 });
      const mep = rong / 2 / 152.7; // u theo đường ngang màn (x tăng, z giảm)
      assert.equal(co(cam, { x: mep - 0.3, z: 0.3 - mep }), false, `${rong}: xa mà còn thấy thì chỉ có vòng`);
      assert.equal(co(cam, { x: mep + 0.3, z: -mep - 0.3 }), true, `${rong}: ngoài khung`);
      const p = cam.toScreen(3, 3);
      assert.equal(co(cam, { x: 3, z: 3 }, [{ l: p.x - 50, r: p.x + 50, t: p.y - 50, b: p.y + 50 }]), true, 'dưới ô HUD');
      assert.equal(co(cam, { x: 3, z: 3 }), false);
      const nhip = Array.from({ length: 20 }, (_, i) => { to = 0; veDich(g, cam, { x: 0, z: 0 }, { r: 1, x: mep + (i % 4 ? -0.02 : 0.02), z: -mep }, false, luc + 1 + i / 50, true, [], 0, null, kim); return to; });
      luc += 2;
      assert.ok(nhip.every((n) => n === 1), nhip.join(''));
    }
  } finally { datRong(RONG_CHUAN); }
});
