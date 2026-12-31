// Trạm, ngày, kho, sửa, chế, lưu (Dev 4). Chạy trên ctx giả: chỉ params, game và sự kiện.
import { test, assert, docJson, busGia, khoaNgauNhien } from './khung.mjs';
import * as params from '../src/params/index.mjs';
import { readFileSync } from 'node:fs';
import { CANH, NOI, cauNoi, canhCua, GHI_CHU_TIKKO } from '../src/data/thoai.mjs';
import { giayCau } from '../src/ui/man/tinh-day.mjs';
import { KHOA_CAI_DAT, napCaiDat, datCaiDat, coGiaoDien, giamChuyenDong } from '../src/data/cai-dat.mjs';
import { cssCoGiaoDien } from '../src/ui/man/cai-dat.mjs';
import { createWorld } from '../src/core/world.mjs';
import * as game from '../src/game/index.mjs';
import { createChiDan } from '../src/tools/chi-dan.mjs';
import * as buoiToi from '../src/ui/man/buoi-toi.mjs';
import { stageOf } from '../src/trade/menu.mjs';
import { mucTieu } from '../src/game/muc-tieu.mjs';
import { napC1, docCsv } from '../src/data/chuong-1.mjs';
import { moHinhTram, hanhDong, cauBoChuyen } from '../src/tools/tram.mjs';
import { chuLuu } from '../src/ui/lop.mjs';
import * as tools from '../src/tools/index.mjs';
import { xoayBanDo, vatTrenBanDo, moHinhRia, bienSuong, doNhay } from '../src/tools/logic.mjs';
import { gocManHinh } from '../src/metrics/index.mjs';
import { createCamera, createProjection } from '../src/core/camera.mjs';

import { napDev } from '../src/data/dev.mjs';
napDev('?dev=1'); // công cụ thử chỉ hiện ở chế độ thử

const data = docJson('../ban-giao/greybox-web/greybox-map.json');
const C1 = await napC1();

async function moi({ kho = game.khoBoNho(), seed = 7, do_ = {} } = {}) {
  const ctx = { data, c1: C1, events: busGia(), tick: 0 };
  params.init(ctx);
  await game.init(ctx);
  assert.equal(game.choiMoi(ctx, { seed, kho }).ok, true);
  Object.assign(ctx.game.storage.items, do_);
  return { ctx, g: ctx.game, kho, su: (ten) => ctx.events.log.filter((s) => s.ten === ten).map((s) => s.data) };
}
// Một chuyến giả: xuất phát rồi kết thúc với Cargo cho sẵn.
function chuyen(ctx, ket = 'extracted', { stacks = [], specimens = [], giao = [] } = {}) {
  const r = game.xuatPhat(ctx);
  assert.equal(r.ok, true, r.lyDo);
  ctx.cargo = { kg: 0, capKg: 30, stacks, specimens };
  ctx.tow ??= { attachedId: null, pods: [] };
  for (const id of giao) ctx.tow.pods.push({ id, x: 0, z: 0, delivered: true });
  ctx.events.emit('trip:end', { state: ket, exitKind: ket === 'extracted' ? 'corridor' : ket });
  ctx.tow.pods = [];
}
const dong = (itemId, qty, unitKg = 0.5) => ({ itemId, qty, unitKg });
const mau = (uid, live = true) => ({ uid, speciesId: 'DL-G01', live, star: live ? 3 : 0, kg: 1.2 });

test('c1: đủ bảng, đúng kiểu, công thức có đầu ra', () => {
  assert.equal(C1.CreatureStats.find((r) => r.CreatureStatsID === 'DL-G01').MaxHP, 10);
  assert.equal(C1.ItemDefinition.find((r) => r.ItemDefinitionID === 'SMP-111').UnitWeightKg, null);
  assert.equal(C1.so.OxygenProfile.oxy_lv1.OxygenCapacity, 480);
  const r = Object.fromEntries(C1.Recipe.map((x) => [x.RecipeID, x]));
  assert.equal(r['RCP-101'].OutputID, 'COM-101');
  assert.equal(r['RCP-601'].OutputID, 'CGO-101');
  assert.deepEqual(r['RPR-KH04'].inputs, [{ itemId: 'RES-101', qty: 6 }, { itemId: 'RES-102', qty: 4 }, { itemId: 'RES-104', qty: 1 }]);
  assert.throws(() => docCsv('A,B\n1\n'), /lệch cột/);
});

test('chơi mới: ngày 1 buổi sáng, Tether và Drill, lưu ngay, đọc lại y nguyên', async () => {
  const { ctx, g, kho } = await moi();
  assert.deepEqual([g.day, g.phase, g.where, g.tally], [1, 'morning', 'station', 0]);
  assert.deepEqual(g.loadout, ['TOL-601', 'TOL-604', null, null]);
  assert.deepEqual(game.docBanLuu(kho.doc()), g);
  assert.equal(game.tinhTrangLuu(kho).loai, 'co');
  const hai = await moi({ kho: game.khoBoNho() });
  assert.equal(game.choiTiep(hai.ctx, { kho }).ok, true);
  assert.deepEqual(hai.ctx.game, g);
  game.veMoDau(ctx);
  assert.equal(ctx.game, null);
});

test('bản lưu hỏng thì báo lý do, không ghi đè và không đổi trạng thái', async () => {
  const { ctx } = await moi();
  const tot = JSON.parse(JSON.stringify(ctx.game));
  for (const [chu, lyDo] of [['{khong phai json', /hỏng/], [JSON.stringify({ ...tot, version: 99 }), /phiên bản 99/],
    [JSON.stringify({ ...tot, storage: null }), /storage/], [JSON.stringify({ ...tot, day: '1' }), /day/], ['null', /phiên bản/]]) {
    const kho = game.khoBoNho(chu);
    assert.equal(game.tinhTrangLuu(kho).loai, 'hong', chu);
    const r = game.choiTiep(ctx, { kho });
    assert.equal(r.ok, false);
    assert.match(r.lyDo, lyDo);
    assert.equal(kho.doc(), chu);
  }
  assert.equal(ctx.game.day, 1);
  assert.equal(game.tinhTrangLuu(game.khoBoNho()).loai, 'khong');
});

test('ghi bản lưu lỗi thì vẫn chơi tiếp và báo', async () => {
  const { ctx } = await moi({ kho: { doc: () => null, ghi: () => { throw new Error('đầy chỗ'); } } });
  assert.match(game.loiLuu(ctx), /đầy chỗ/);
});

test('sửa Khoang neo: thiếu thì không trừ gì, đủ thì trừ đúng một lần và đạt C1.2', async () => {
  const { ctx, g } = await moi({ do_: { 'RES-101': 7, 'RES-102': 3, 'RES-104': 1 } });
  const r = game.sua(ctx, 'KH04');
  assert.equal(r.ok, false);
  assert.deepEqual(r.thieu, [{ itemId: 'RES-102', qty: 1 }]);
  assert.equal(g.storage.items['RES-101'], 7);
  g.storage.items['RES-102'] = 4;
  assert.equal(game.sua(ctx, 'KH04').ok, true);
  assert.deepEqual(g.storage.items, { 'RES-101': 1 });
  assert.equal(g.milestones['C1.2'], 1);
  assert.equal(game.sua(ctx, 'KH04').ok, false);
});

test('khoang sau chỉ sửa được khi truyện tới, Cảng và Liên lạc xong là C1.7', async () => {
  const du = Object.fromEntries(['RES-101', 'RES-102', 'RES-103', 'RES-104'].map((id) => [id, 99]));
  const { ctx, g } = await moi({ do_: du });
  assert.equal(game.kiemSua(ctx, 'KH05').lyDo, 'Cần cứu Ingrid');
  assert.equal(game.kiemSua(ctx, 'KH06').lyDo, 'Cần cứu Linh');
  Object.assign(g.milestones, { 'C1.4': 1, 'C1.6': 1 });
  assert.equal(game.sua(ctx, 'KH05').ok, true);
  assert.equal(g.milestones['C1.5'], 1);
  game.sua(ctx, 'KH06');
  assert.equal(g.milestones['C1.7'], undefined);
  game.sua(ctx, 'KH07');
  assert.equal(g.milestones['C1.7'], 1);
});

test('Xưởng: chưa sửa thì chưa chế, tinh chế nhiều, Craft Missing làm cả chuỗi một lần', async () => {
  const { ctx, g } = await moi({ do_: { 'RES-101': 8, 'RES-102': 3 } });
  assert.equal(game.che(ctx, 'RCP-101').lyDo, 'Cần sửa Xưởng');
  g.rooms.KH05 = true;
  assert.equal(game.che(ctx, 'RCP-101', 3).ok, false);
  assert.equal(game.che(ctx, 'RCP-101', 2).ok, true);
  assert.deepEqual(g.storage.items, { 'RES-101': 2, 'RES-102': 3, 'COM-101': 2 });
  assert.equal(game.kiemChe(ctx, 'RPR-KH04').ok, false);
});

const bac1 = (ctx, dich) => ctx.c1.UpgradeLevel.find((u) => u.TargetID === dich && u.FromLevel === 0);

// Lead 2026-12-28: có dụng cụ mới thì phải bán hàng lấy Tally trước.
test('bốn dụng cụ mua bằng Tally và đồ tinh chế, không ngầm lấy đồ thô, Craft Missing phải gọi rõ', async () => {
  const { ctx, g } = await moi({ do_: { 'COM-101': 2, 'RES-102': 3 } });
  g.rooms.KH05 = true;
  for (const id of ['TOL-602', 'TOL-603', 'TOL-605', 'TOL-606']) {
    assert.ok(!ctx.c1.Recipe.some((r) => r.OutputID === id), `${id} không còn ở thẻ Chế`);
    assert.ok(bac1(ctx, id).PriceAmount > 0, `${id} tốn Tally`);
  }
  for (const u of ctx.c1.UpgradeLevel) for (const i of game.congThuc(ctx, u.CostRecipeID).inputs) assert.match(i.itemId, /^COM-/, `${u.UpgradeLevelID} chỉ nhận đồ tinh chế`);
  const u = bac1(ctx, 'TOL-605');
  const id = u.UpgradeLevelID;
  assert.match(game.kiemNangCap(ctx, id).lyDo, new RegExp(`^Thiếu ${u.PriceAmount} Tally, 1 `));
  g.tally = u.PriceAmount + 5;
  assert.equal(game.nangCap(ctx, id).ok, false, 'thiếu đồ tinh chế thì không tự trừ đồ thô');
  assert.deepEqual(g.storage.items, { 'COM-101': 2, 'RES-102': 3 });
  const t = game.kiemNangCap(ctx, id, { cheThieu: true });
  assert.deepEqual(t.cheTruoc, [{ recipeId: 'RCP-102', outputId: 'COM-102', n: 1 }]);
  assert.equal(game.nangCap(ctx, id, { cheThieu: true }).ok, true);
  assert.deepEqual([g.equipment['TOL-605'], g.tally, g.storage.items], [1, 5, {}]);
  assert.equal(game.kiemNangCap(ctx, id).xong, true);
  // Stasis Gun và Plasma Rifle cần bản thiết kế dù đủ tiền, đủ đồ.
  g.tally = 9999;
  for (const c of ['COM-101', 'COM-102', 'COM-103', 'COM-104']) g.storage.items[c] = 9;
  for (const [dich, bpr] of [['TOL-602', 'BPR-111'], ['TOL-603', 'BPR-112']]) {
    assert.equal(game.nangCap(ctx, bac1(ctx, dich).UpgradeLevelID).lyDo, 'Cần bản thiết kế');
    g.blueprints.push(bpr);
    assert.equal(game.nangCap(ctx, bac1(ctx, dich).UpgradeLevelID).ok, true);
  }
});

test('ô trang bị và bình Oxy: chỉ chọn thứ đang có, ô 1 cố định, đổi chỗ khi trùng', async () => {
  const { ctx, g } = await moi({ do_: { 'CON-101': 3 } });
  assert.equal(game.datLoadout(ctx, 0, 'TOL-604').ok, false);
  assert.equal(game.datLoadout(ctx, 2, 'TOL-605').ok, false);
  assert.equal(game.datLoadout(ctx, 3, 'TOL-604').ok, true);
  assert.deepEqual(g.loadout, ['TOL-601', null, null, 'TOL-604']);
  assert.equal(game.datBinh(ctx, 3).ok, false);
  assert.equal(game.datBinh(ctx, 2).ok, true);
});

test('pha trong ngày: sáng không bỏ qua, ngủ sang ngày mới, đêm chờ C1.8 và Xưởng', async () => {
  const { ctx, g } = await moi();
  assert.equal(game.boQua(ctx).ok, false);
  assert.equal(game.ngu(ctx).ok, false);
  chuyen(ctx);
  assert.equal(g.phase, 'afternoon');
  assert.equal(game.boQua(ctx).ok, true);
  assert.equal(g.phase, 'evening');
  assert.match(game.kiemXuatPhat(ctx).lyDo, /đêm/);
  g.milestones['C1.8'] = 1;
  assert.equal(game.kiemXuatPhat(ctx).ok, false, 'chưa có Xưởng thì chưa đi đêm (GD-166)');
  g.milestones['C1.5'] = 1;
  assert.equal(game.kiemXuatPhat(ctx).night, true);
  assert.equal(game.boQua(ctx).ok, true);
  assert.equal(game.kiemXuatPhat(ctx).ok, false);
  g.shopStock = { x: 1 };
  assert.equal(game.ngu(ctx).ok, true);
  assert.deepEqual([g.day, g.phase, g.shopStock], [2, 'morning', {}]);
});

test('xuất phát: đặt số theo cấp đồ, seed cố định theo chuyến, khóa cổng, không dùng ngẫu nhiên', async () => {
  await khoaNgauNhien(async () => {
    const { ctx, g, su } = await moi({ do_: { 'CON-101': 1 } });
    g.suit.oxygen = 1;
    g.suit.thruster = 1;
    game.datBinh(ctx, 1);
    assert.equal(game.xuatPhat(ctx).ok, true);
    const p = ctx.params;
    assert.deepEqual([p['OxygenProfile.OxygenCapacity'], p['CargoStats.CapacityKg'], p['PlayerMovement.MaxMoveSpeed'], p['DashProfile.DashCooldown'],
      p['GreyboxRules.StartOxygenConsumableCount']], [480, 30, 5.2, 1.1, 1]);
    assert.equal(g.storage.items['CON-101'], undefined);
    assert.deepEqual(su('map:request'), [{ layout: 'seed', seed: game.seedChuyen(7, 1, false) }]);
    assert.deepEqual(su('game:launch'), [{ night: false }]);
    assert.deepEqual(su('portal:lock'), [{ id: 'cinder-enter', locked: true, text: 'Cần sửa Khoang hãm xoay' }]);
    assert.notEqual(game.seedChuyen(7, 1, false), game.seedChuyen(7, 2, true));
    assert.equal(game.seedChuyen(7, 1, false), game.seedChuyen(8, 1, false), 'chuyến đầu của người mới dùng map chọn sẵn');
    assert.notEqual(game.seedChuyen(7, 2, true), game.seedChuyen(8, 2, true));
    assert.equal(game.xuatPhat(ctx).ok, false, 'đang ở ngoài');
    assert.equal(game.sua(ctx, 'KH04').lyDo, 'Đang ở ngoài trạm');
    // Về màn mở đầu: số trở lại như Bay thử.
    game.veMoDau(ctx);
    assert.equal(ctx.params['OxygenProfile.OxygenCapacity'], 360);
    assert.equal(ctx.params['PlayerMovement.MaxMoveSpeed'], 4.8);
    assert.equal('SuitStats.HazardOxyDamageMultiplier' in ctx.params, false);
  });
});

test('về thành công: đồ, mẫu, Blueprint vào kho và giữ qua lần tải lại', async () => {
  const { ctx, g, kho } = await moi();
  chuyen(ctx, 'extracted', { stacks: [dong('RES-101', 4), dong('BPR-111', 1, 0)], specimens: [mau('mau:1')] });
  assert.deepEqual(g.storage.items, { 'RES-101': 4 });
  assert.deepEqual(g.blueprints, ['BPR-111']);
  assert.deepEqual(g.storage.specimens, [mau('1-mau:1')]);
  chuyen(ctx, 'extracted', { specimens: [mau('mau:1', false)] });
  assert.deepEqual(g.storage.specimens.map((m) => m.uid), ['1-mau:1', '2-mau:1']);
  assert.equal(g.lastResult.outcome, 'extracted');
  assert.equal(game.docBanLuu(kho.doc()).storage.items['RES-101'], 4);
});

test('hết Oxy: giữ đúng một đơn vị, phần còn lại mất, chưa chọn thì chưa làm gì được', async () => {
  const { ctx, g, su } = await moi();
  chuyen(ctx, 'failed', { stacks: [dong('RES-101', 9), dong('RES-103', 2)], specimens: [mau('mau:1')] });
  assert.equal(g.pendingKeep.length, 3);
  assert.deepEqual(g.storage.items, {});
  assert.equal(game.xuatPhat(ctx).lyDo, 'Chọn một món để giữ trước');
  assert.equal(game.giuMot(ctx, 9).ok, false);
  assert.equal(game.giuMot(ctx, 0).ok, true);
  assert.deepEqual(g.storage.items, { 'RES-101': 1 });
  assert.deepEqual(su('cargo:keep'), [{ itemId: 'RES-101' }]);
  assert.equal(g.pendingKeep, null);
  chuyen(ctx, 'failed');
  assert.equal(g.pendingKeep, null, 'Cargo rỗng thì không phải chọn');
});

test('bỏ chuyến mất đồ vẫn mất pha, tắt trang giữa chuyến cũng vậy', async () => {
  const { ctx, g, kho } = await moi({ do_: { 'CON-101': 1 } });
  chuyen(ctx, 'quit', { stacks: [dong('RES-101', 9)] });
  assert.deepEqual([g.phase, g.where, g.storage.items['RES-101']], ['afternoon', 'station', undefined]);
  game.datBinh(ctx, 1);
  game.xuatPhat(ctx);
  assert.equal(JSON.parse(kho.doc()).where, 'trip');
  const hai = await moi({ kho: game.khoBoNho() });
  assert.equal(game.choiTiep(hai.ctx, { kho }).ok, true);
  assert.deepEqual([hai.ctx.game.where, hai.ctx.game.phase, hai.ctx.game.lastResult.outcome], ['station', 'evening', 'quit']);
  assert.equal(hai.ctx.game.storage.items['CON-101'], undefined);
});

test('chuyến cũ bị đóng lúc nạp map không tính vào chuyến mới', async () => {
  const { ctx, g } = await moi();
  ctx.events.on('map:request', () => ctx.events.emit('trip:end', { state: 'quit', exitKind: 'quit' }));
  assert.equal(game.xuatPhat(ctx).ok, true);
  assert.deepEqual([g.where, g.phase, g.lastResult], ['trip', 'morning', null]);
});

test('cứu người: buồng về tới nơi thì tỉnh cùng ngày, chỉ tính khi thoát được, không kéo lại lần nữa', async () => {
  const { ctx, g } = await moi();
  chuyen(ctx, 'failed', { giao: ['POD-INGRID'] });
  assert.equal(g.milestones['C1.4'], undefined);
  chuyen(ctx, 'extracted', { giao: ['POD-INGRID'] });
  assert.equal(g.milestones['C1.4'], 1);
  assert.deepEqual(g.lastResult.rescued, ['Ingrid']);
  g.phase = 'morning';
  game.xuatPhat(ctx);
  assert.deepEqual(ctx.tow.pods, [{ id: 'POD-INGRID', x: 0, z: 0, delivered: true }]);
});

test('vào Cinder: đạt C1.3, mở cửa theo đồ và mốc đang có', async () => {
  const { ctx, g, su } = await moi();
  game.xuatPhat(ctx);
  ctx.events.emit('scene:changed', { from: 'wake', to: 'cinder' });
  assert.equal(g.milestones['C1.3'], 1);
  assert.deepEqual(su('door:open'), []);
  g.equipment['TOL-401'] = 1;
  g.milestones['C1.8'] = 1;
  const vao = () => { ctx.events.log.length = 0; ctx.events.emit('scene:changed', { from: 'wake', to: 'cinder' }); return su('door:open').map((d) => d.id); };
  assert.deepEqual(vao(), [], 'có Bộ kích nguồn thì D1 vẫn đóng, phải tới trụ. Cửa boss còn chờ Linh (GD-166)');
  ctx.events.emit('door:open', { id: 'D1' });
  assert.ok(!g.flags.cuaD1, 'phím thử không ghi vào bản lưu');
  ctx.events.emit('door:open', { id: 'D1', by: 'socket' });
  assert.deepEqual([g.flags.cuaD1, vao()], [true, ['D1']], 'kích một lần thì mở mãi');
  delete g.flags.cuaD1;
  g.milestones['C1.6'] = 1;
  assert.deepEqual(vao(), ['D1', 'D2'], 'bản lưu cũ đã cứu Linh thì coi như mở');
});

test('nâng cấp: hiện giá Tally, chưa đủ Tally thì chưa mua được, đủ thì tăng cấp', async () => {
  const du = { 'COM-101': 4, 'COM-105': 2 };
  const { ctx, g } = await moi({ do_: du });
  g.rooms.KH05 = true;
  const k = game.kiemNangCap(ctx, 'UPG-OXY-1');
  assert.deepEqual([k.ok, k.tally, k.lyDo], [false, 930, 'Thiếu 930 Tally']);
  assert.equal(game.nangCap(ctx, 'UPG-OXY-1').ok, false);
  assert.deepEqual(g.storage.items, du);
  g.tally = 1000;
  assert.equal(game.nangCap(ctx, 'UPG-OXY-1').ok, true);
  assert.deepEqual([g.suit.oxygen, g.tally, g.storage.items], [1, 70, {}]);
  assert.equal(game.kiemNangCap(ctx, 'UPG-OXY-1').xong, true);
});

test('dòng nhiệm vụ đổi theo tiến độ', async () => {
  const { ctx, g } = await moi();
  const thay = new Set([mucTieu(ctx).viec]);
  for (const sua of [() => { g.rooms.KH04 = true; }, () => { g.milestones['C1.4'] = 1; }, () => { g.rooms.KH05 = true; },
    () => { g.equipment['TOL-401'] = 1; }, () => { g.milestones['C1.6'] = 1; }, () => { g.rooms.KH06 = true; g.rooms.KH07 = true; }]) {
    sua();
    thay.add(mucTieu(ctx).viec);
  }
  assert.equal(thay.size, 7);
});

test('mục tiêu ở trạm theo giờ trong ngày: tối chưa có việc thì về ngủ, đủ đồ thì đi sửa', async () => {
  const { ctx, g } = await moi();
  const la = (cau, dich) => { const k = mucTieu(ctx); assert.deepEqual([k.cau, k.dich], [cau, dich]); };
  const du = (id) => { for (const i of game.kiemSua(ctx, id).inputs) g.storage.items[i.itemId] = i.qty; };
  la('Ra Cửa khí kiếm đồ sửa Khoang hãm xoay', 'cuakhi');
  ctx.boss = { state: 'transition' };
  assert.equal(mucTieu(ctx).viec, 'Dụ nó húc tường rồi bắn lõi', 'lúc chuyển pha đã nói việc của pha 2');
  ctx.boss = null;
  g.phase = 'evening';
  la('Nghỉ ở Buồng ngủ đông', 'ngu'); // K2: tối, chưa có cảng
  g.phase = 'sleep';
  la('Nghỉ ở Buồng ngủ đông', 'ngu');
  g.phase = 'morning';
  du('KH04');
  la('Đủ đồ rồi. Đi sửa Khoang hãm xoay', 'KH04');
  g.rooms.KH04 = true; g.storage.items = {};
  la('Vào Cinder, kéo buồng Ingrid về', 'cuakhi');
  g.milestones['C1.4'] = 1;
  la('Ra ngoài kiếm đồ sửa Xưởng', 'cuakhi');
  g.rooms.KH05 = true;
  la('Ra ngoài kiếm đồ chế Bộ kích nguồn', 'cuakhi');
  g.equipment['TOL-401'] = 1;
  la('Vào Cinder, kéo buồng Linh về', 'cuakhi');
  Object.assign(g.milestones, { 'C1.6': 1 }); Object.assign(g.rooms, { KH06: true, KH07: true });
  g.phase = 'afternoon';
  la('Bỏ qua pha ở Buồng ngủ để chờ tới tối', 'ngu');
  g.phase = 'evening';
  la('Ra cảng, giao đơn đầu cho Tikko', 'KH07');
  g.milestones['C1.8'] = 1;
  la('Tối: bán hàng, đi đêm hoặc đi ngủ', 'KH07');
  g.rooms.KH05 = false; // chưa có Xưởng thì chưa đi đêm
  la('Tối: bán hàng hoặc đi ngủ', 'KH07');
  const cu = { rooms: g.rooms, milestones: g.milestones };
  Object.assign(g, { rooms: { ...g.rooms, KH05: false, KH06: false, KH07: false }, milestones: { 'C1.1': 1, 'C1.2': 1 } });
  la('Ra cảng, giao đơn đầu cho Tikko', 'KH07'); // tối ngày sửa neo, cảng còn hỏng
  assert.equal(mucTieu(ctx).phong, null);
  g.phase = 'morning';
  la('Vào Cinder, kéo buồng Ingrid về', 'cuakhi'); // ban ngày chưa bán thì vẫn đi tiếp, tối Tikko ghé
  Object.assign(g, cu, { rooms: { ...cu.rooms, KH05: true, KH06: true, KH07: true } });
  la('Khai thác, tinh chế, bán hàng lấy Tally mua Van tiết lưu', 'cuakhi');
  g.tally = 99999;
  la('Mua Van tiết lưu ở Shop', 'KH06');
  // GD-206: đang chỉ việc nào thì giữ tới khi xong, nâng cấp làm được giữa chừng không kéo sang Xưởng.
  const truoc = { ...g.storage.items };
  const dungCu = ctx.c1.UpgradeLevel.filter((u) => !u.FromLevel && u.TargetID.startsWith('TOL-'));
  for (const u of dungCu) for (const i of game.kiemNangCap(ctx, u.UpgradeLevelID, { cheThieu: true }).inputs ?? []) g.storage.items[i.itemId] = 99;
  assert.ok(dungCu.some((u) => game.kiemNangCap(ctx, u.UpgradeLevelID, { cheThieu: true }).ok), 'đã đủ đồ nâng cấp');
  la('Mua Van tiết lưu ở Shop', 'KH06');
  g.day++; // sang ngày thì xét lại
  la('Dùng Tally và đồ tinh chế nâng cấp ở Xưởng', 'KH05');
  g.storage.items = truoc;
  g.storage.items['ENG-101'] = 1;
  la('Hạ Scrapmaw, lấy lõi cho Động cơ', 'cuakhi');
  g.storage.items['SMP-191'] = 1;
  la('Kiếm vật liệu lắp Động cơ', 'cuakhi');
  g.rooms.ENG1 = true;
  la('Hết chương 1', null);
});

test('dụng cụ vừa mua tự vào ô trống của Toolbelt, hết ô thì thôi, không lặp', async () => {
  const { ctx, g } = await moi();
  g.rooms.KH05 = true;
  const u = bac1(ctx, 'TOL-605');
  const cheThu = (loadout) => { g.loadout = loadout; delete g.equipment['TOL-605']; g.tally = u.PriceAmount; for (const i of game.congThuc(ctx, u.CostRecipeID).inputs) g.storage.items[i.itemId] = i.qty; const k = game.nangCap(ctx, u.UpgradeLevelID); assert.equal(k.ok, true, k.lyDo); return g.loadout; };
  assert.deepEqual(cheThu(['TOL-601', 'TOL-604', null, null]), ['TOL-601', 'TOL-604', 'TOL-605', null]);
  assert.deepEqual(cheThu(['TOL-601', 'TOL-604', 'TOL-602', 'TOL-603']), ['TOL-601', 'TOL-604', 'TOL-602', 'TOL-603']);
});

test('camera xoay: bản đồ và hướng về trạm xoay theo, góc 45 giữ nguyên số cũ', () => {
  const tiLe = [3, 1.5];
  assert.deepEqual(xoayBanDo(10, 4, tiLe, 45), xoayBanDo(10, 4, tiLe));
  const gan45 = xoayBanDo(10, 4, tiLe, 45.000001);
  assert.ok(Math.abs(gan45.x - 18) < 1e-4 && Math.abs(gan45.y + 21) < 1e-4);
  const bac = xoayBanDo(0, 5, tiLe, 0); // góc 0: +Z là thẳng lên
  assert.equal(Math.abs(bac.x) < 1e-9, true);
  assert.ok(bac.y < 0);
  assert.equal(gocManHinh(0, 0, 0, 5, createProjection(0, 45)), 0);
  assert.equal(gocManHinh(0, 0, 5, 0, createProjection(0, 45)), 90);
  assert.equal(gocManHinh(0, 0, 5, 5), 0);
});

test('phím ở chế độ Chơi: Tab mở Cargo, Esc đóng rồi tạm dừng, R và phím cửa bị khóa, C để cho camera', async () => {
  const { ctx } = await moi();
  const nghe = new Map();
  const cua = { addEventListener: (t, f) => nghe.set(t, f) };
  const phanTu = () => ({
    style: {}, dataset: {}, value: '', append() {}, replaceChildren() {}, addEventListener() {}, remove() {}, click() {}, blur() {},
    getContext: () => new Proxy({}, { get: () => () => ({ data: [] }) }),
  });
  const doc = { defaultView: cua, createElement: phanTu, querySelector: phanTu, body: phanTu() };
  Object.assign(ctx.debug, { paused: false, layers: {} });
  ctx.render = { addOverlay() {} };
  ctx.camera = createCamera();
  const { trang } = tools.init(ctx, { document: doc, canvas: {}, toCanvas: () => null });
  const bam = (code, them = {}) => {
    let chan = false;
    nghe.get('keydown')({ code, target: {}, preventDefault: () => { chan = true; }, ...them });
    return chan;
  };
  assert.equal(bam('KeyC'), false);
  ctx.map = { scene: 'wake', rim: { mode: 'open' } };
  ctx.events.emit('game:changed', {}); // màn trạm đang che
  bam('F4');
  assert.deepEqual(ctx.events.log.filter((s) => s.ten === 'rim:set').map((s) => s.data), [], 'đang ở trạm thì F4 không đổi gì');
  assert.equal(bam('Tab'), true, 'Tab không được nhảy tiêu điểm');
  assert.deepEqual([trang.cargo, trang.man.loai], [false, 'kho'], 'ở trạm thì Tab mở Kho, không mở Cargo');
  bam('Escape');
  assert.equal(trang.man.loai, 'tram');
  bam('KeyJ');
  assert.equal(trang.man.loai, 'sotay');
  bam('KeyJ');
  assert.equal(trang.man.loai, 'tram');
  game.xuatPhat(ctx);
  ctx.map = { scene: 'wake', rim: { mode: 'open' }, doors: [{ id: 'D1', open: false, testKey: 1 }] };
  ctx.trip = { state: 'flying' };
  bam('F4');
  assert.deepEqual(ctx.events.log.filter((s) => s.ten === 'rim:set').map((s) => s.data), [{ mode: 'wall' }]);
  bam('Digit1');
  bam('KeyR');
  assert.deepEqual(ctx.events.log.filter((s) => s.ten === 'door:open' || s.ten === 'trip:reset'), []);
  bam('Tab');
  assert.deepEqual([trang.cargo, ctx.debug.paused], [true, false], 'Cargo không dừng thời gian');
  bam('Escape');
  assert.deepEqual([trang.cargo, trang.tamDung, ctx.debug.paused], [false, false, false]);
  bam('Escape', { defaultPrevented: true });
  assert.equal(trang.tamDung, false, 'bảng khác đã nhận Esc');
  bam('Escape');
  assert.deepEqual([trang.tamDung, trang.man.loai, ctx.debug.paused], [true, 'tamdung', true]);
  bam('Escape');
  assert.equal(ctx.debug.paused, false);
  nghe.get('blur')();
  assert.deepEqual([trang.tamDung, trang.man.loai, ctx.debug.paused], [true, 'tamdung', true], 'rời cửa sổ là tạm dừng');
  bam('Escape');
  assert.deepEqual([trang.man, ctx.debug.paused], [null, false]);
});

test('rìa mở: HUD ghi đang ở rìa nào, cảnh báo bay nhanh, viền nét đứt theo vùng gốc', () => {
  const rim = { mode: 'open', base: { minX: -6, minZ: 0, maxX: 160, maxZ: 72 }, maxSpeed: 12 };
  const ctx = { data, map: { rim, beacons: [] }, params: { 'PlayerMovement.MaxMoveSpeed': 6.5 } };
  assert.deepEqual(moHinhRia(ctx), { chu: 'Rìa: mở (F4)', canhBao: null });
  assert.equal(moHinhRia({ ...ctx, rimFlow: { active: true } }).cuon, 'Tới rìa: đang bị cuốn vào');
  ctx.params['PlayerMovement.MaxMoveSpeed'] = 11;
  assert.equal(moHinhRia(ctx).canhBao, 'Bay nhanh: có thể vượt rìa');
  const vien = () => vatTrenBanDo(ctx).find((v) => v.loai === 'ZoneBounds');
  assert.deepEqual([vien().minX, vien().maxZ, vien().dut], [-6, 72, true]);
  rim.mode = 'wall';
  assert.deepEqual(moHinhRia(ctx), { chu: 'Rìa: cũ (F4)', canhBao: null });
  assert.equal(vien().dut, undefined);
  // Sương phủ cả chỗ bay ra được.
  // Khung lấy theo dữ liệu (gd-world đổi số Rạn vụn được). Phủ tới đầu trên của thanh kéo F8.
  const o = data.MapBounds.OpenRim;
  const ra = 20 + o.HardLimitDistance;
  const s = bienSuong(ctx);
  assert.ok(s.minX <= o.BaseArea.Min[0] - ra);
  assert.deepEqual([s.maxX, s.minZ, s.maxZ], [o.Shatterline.Max[0], Math.min(o.BaseArea.Min[1] - ra, o.Shatterline.Min[1]), Math.max(o.BaseArea.Max[1] + ra, o.Shatterline.Max[1])]);
});

// Mô hình màn và thao tác, như người chơi bấm.
function man(ctx) {
  const ui = { moDau: false, hoiGhiDe: false, xemKetQua: false, cargo: false, tamDung: false, hoiBo: false, loi: null, menu: null, hoiMo: false, xemBaoCao: false, phong: null, khoUi: {}, xuong: {}, soTay: {} };
  const viec = {
    ve() {}, bao() {}, dongCargo() { ui.cargo = false; }, veMoDau() { game.veMoDau(ctx); ui.moDau = true; ui.tamDung = false; },
    tinhTrangLuu: () => ({ loai: 'khong' }), banDo(mo) { ui.banDoMo = mo; },
  };
  const xem = () => moHinhTram(ctx, ui, viec);
  const lam = hanhDong(ctx, ui, viec);
  return { ui, xem, lam };
}

test('GD-189: bảng Cảng giữ lý do khóa, mở sửa khi thiếu hoặc đủ vật liệu', async () => {
  const { ctx, g } = await moi();
  const { xem, lam } = man(ctx);
  const cang = () => xem().mo.o.find((o) => o.id === 'KH07');
  assert.equal(cang().ghiChu, 'Cần cứu Linh');
  lam.moPhong('KH07');
  assert.equal(xem().loai, 'tram');
  g.milestones['C1.6'] = 1;
  assert.equal(cang().dau, 'hong');
  lam.moPhong('KH07');
  assert.equal(xem().mo.ok, false);
  lam.dong();
  for (const i of game.kiemSua(ctx, 'KH07').inputs) g.storage.items[i.itemId] = i.qty;
  assert.equal(cang().dau, 'duoc');
  lam.moPhong('KH07');
  assert.equal(xem().mo.ok, true);
});

test('GD-189: tải lại sau khi bay, mở đóng Sổ tay ngay và đọc bản lưu cũ', async () => {
  const { ctx, g, kho } = await moi();
  g.milestones['C1.8'] = 1;
  const goi = (c) => {
    c.map = { scene: 'cinder' };
    c.player = { x: 0, z: 0 };
    return createChiDan(c).goi('tram', 0);
  };
  assert.equal(goi(ctx).bayHinh, true);
  const sau = { ...ctx };
  assert.ok(game.choiTiep(sau, { kho }).ok);
  assert.equal(goi(sau).bayHinh, false);
  assert.ok(goi(sau).hieu.includes('tut.t65'));
  const { lam } = man(sau);
  lam.soTay();
  lam.soTay();
  assert.equal(game.docBanLuu(kho.doc()).flags.daHoc['tut.t65'], 1);
  delete sau.game.flags.daBayHinh;
  game.ghiLuu(sau);
  assert.ok(game.choiTiep(ctx, { kho }).ok);
  assert.ok(!goi(ctx)?.hieu.includes('tut.t65'));
});

test('cửa khí: che màn trước rồi mới tính, bấm lặp không chạy hai chuyến, trượt thì vẫn mở lại', async () => {
  const { ctx, g } = await moi();
  const { hanhDong } = await import('../src/tools/tram.mjs');
  const ui = {};
  let mo = null;
  const cho = new Promise((r) => { mo = r; });
  const viec = { ve() {}, cheMo: async (chu, lam) => { assert.equal(chu, 'Đang mở cửa khí'); await cho; lam(); } };
  const lam = hanhDong(ctx, ui, viec);
  const xong = lam.xuatPhat();
  assert.equal(lam.xuatPhat(), null);
  assert.deepEqual([g.where, ui.dangMo], ['station', true], 'đang che, chưa tính');
  mo();
  await xong;
  assert.deepEqual([g.where, g.tripIndex, ui.dangMo], ['trip', 1, false]);
  const hong = hanhDong((await moi()).ctx, ui, { ve() {}, cheMo: async () => { throw new Error('hỏng'); } });
  await assert.rejects(hong.xuatPhat(), /hỏng/);
  assert.equal(ui.dangMo, false);
});

test('màn trạm: mục tiêu, nút tắt có lý do, sửa Khoang neo, xuất phát, giữ một món, xem kết quả', async () => {
  const { ctx, g } = await moi({ do_: { 'RES-101': 6, 'RES-102': 4, 'RES-104': 1 } });
  const { xem, lam, ui } = man(ctx);
  assert.equal(xem().loai, 'tram');
  assert.match(xem().mo.tieuDe, /Ngày 1, pha Sáng/);
  ui.phong = 'cuakhi';
  for (const [phase, phu] of [['morning', 'Chuyến sáng'], ['afternoon', 'Chuyến chiều'], ['evening', 'Chuyến đêm']]) {
    ctx.game.phase = phase;
    assert.equal(xem().mo.phu, phu);
  }
  ctx.game.phase = 'morning';
  ui.phong = null;
  assert.deepEqual(xem().mo.o.filter((o) => o.mucTieu).map((o) => o.id), ['KH04']);
  ctx.game.storage.items['RES-101'] = 3;
  assert.deepEqual(xem().mo.o.filter((o) => o.mucTieu).map((o) => o.id), ['cuakhi'], 'thiếu vật liệu thì mũi tên chỉ ra Cửa khí, khớp lời chỉ dẫn');
  ctx.game.storage.items['RES-101'] = 6;
  assert.deepEqual(xem().mo.thieu.map((t) => [t.co, t.can]), [[6, 6], [4, 4], [1, 1]]);
  lam.moPhong('ngu');
  assert.deepEqual([xem().mo.ok, xem().mo.lyDo, xem().mo.boQua], [false, 'Chưa tới tối', false]);
  lam.dong();
  lam.moPhong('KH04');
  assert.deepEqual([xem().loai, xem().mo.ok], ['khoang', true]);
  lam.sua();
  assert.equal(g.rooms.KH04, true);
  assert.equal(g.phase, 'evening', 'sửa neo xong là tối (T9b)');
  assert.equal(xem().loai, 'neo', 'sửa neo xong có cảnh không chữ');
  lam.tiepCanh();
  assert.equal(xem().loai, 'tram');
  g.phase = 'afternoon';
  lam.moPhong('cuakhi');
  assert.deepEqual([xem().mo.xuatPhat.ok, xem().mo.o[0].khoa], [true, true]);
  lam.xuatPhat();
  assert.equal(g.where, 'trip');
  assert.equal(xem(), null, 'đang bay thì không che màn');
  ctx.cargo = { kg: 1.5, capKg: 30, stacks: [dong('RES-101', 3)], specimens: [mau('mau:1')] };
  ui.cargo = true;
  assert.deepEqual([xem().loai, xem().mo.kg, xem().mo.capKg], ['cargo', 1.5, 30]);
  const tha = [];
  ctx.events.on('cargo:drop', (d) => tha.push(d));
  lam.cargo().tha(xem().mo.chon.tha);
  lam.cargo().chon('mau:1');
  lam.cargo().tha(xem().mo.chon.tha);
  lam.cargo().dong();
  assert.equal(ui.cargo, false);
  assert.deepEqual(tha, [{ itemId: 'RES-101', qty: 1 }, { uid: 'mau:1' }]);
  ctx.events.emit('trip:end', { state: 'failed', exitKind: 'oxygen' });
  assert.equal(xem().loai, 'giu');
  assert.deepEqual(xem().mo.loot.map((m) => [m.soLuong, m.chon]), [['x3', false], ['x1', true]], 'mẫu sống được chọn sẵn');
  assert.deepEqual(xem().mo.mat, ['Mảnh vỏ Cradle x3']);
  lam.chonGiu(0);
  assert.equal(xem().mo.mat[0], 'Mảnh vỏ Cradle x2');
  lam.giu();
  assert.equal(g.storage.items['RES-101'], 1);
  ui.xemKetQua = true;
  assert.equal(xem().loai, 'ketqua');
  assert.match(xem().mo.giuLai, /Mảnh vỏ Cradle/);
  lam.tiepTuc();
  assert.equal(xem().loai, 'tram');
});

test('Xưởng, Shop, Sổ tay: mô hình đủ dữ liệu, chế và chế phần thiếu qua thao tác', async () => {
  const { ctx, g } = await moi({ do_: { 'RES-101': 30, 'RES-102': 30 } });
  Object.assign(g.rooms, { KH04: true, KH05: true, KH06: true });
  const { xem, lam } = man(ctx);
  lam.moPhong('KH05');
  lam.chonCongThuc('RCP-101');
  assert.deepEqual([xem().loai, xem().mo.the, xem().mo.chiTiet.ok], ['xuong', 'che', true]);
  lam.soLuong(3);
  lam.che();
  assert.equal(g.storage.items['COM-101'], 3);
  lam.theXuong('nang');
  assert.equal(xem().mo.chiTiet.ok, false);
  const nuoc = () => { lam.chonCongThuc('UPG-OXY-1'); return xem().mo.chiTiet.vatLieu.map((v) => v.phu).filter(Boolean); };
  assert.deepEqual(nuoc(), ['Lấy từ băng, cần Thermal Cutter'], 'thiếu nước thì chỉ cách lấy');
  g.equipment['TOL-605'] = 1;
  assert.deepEqual(nuoc(), [], 'có dụng cụ rồi thì thôi nhắc');
  delete g.equipment['TOL-605'];
  const u = bac1(ctx, 'TOL-605');
  const dong = () => xem().mo.ds.find((d) => d.dich === 'TOL-605');
  assert.equal(xem().mo.ds.length, new Set(ctx.c1.UpgradeLevel.map((v) => v.TargetID)).size, 'mỗi món một dòng');
  assert.deepEqual([dong().trangThai, dong().muc], [`${u.PriceAmount} Tally`, 'thieu'], 'giá thấy ngay ở dòng');
  lam.chonCongThuc(u.UpgradeLevelID);
  assert.equal(xem().mo.chiTiet.cheThieu, false, 'chưa có tiền thì chưa mời tinh chế');
  g.tally = u.PriceAmount;
  assert.deepEqual([dong().muc, xem().mo.chiTiet.ok, xem().mo.chiTiet.cheThieu, xem().mo.hoi], ['canh', false, true, null]);
  lam.hoiCheThieu();
  assert.match(xem().mo.hoi.tinhChe, /^1 /);
  assert.match(xem().mo.hoi.tru, new RegExp(`x\\d.*, ${u.PriceAmount} Tally$`));
  lam.cheThieu();
  assert.deepEqual([g.equipment['TOL-605'], g.tally, xem().mo.hoi], [1, 0, null]);
  assert.equal(xem().mo.chiTiet.dich, 'TOL-605', 'mua xong vẫn đứng ở món đó, sang bậc 2');
  lam.dong();
  lam.moPhong('KH06');
  assert.equal(xem().loai, 'shop');
  assert.equal(xem().mo.ds[0].tienTrinh, true, 'hàng tiến trình nằm trên cùng');
  g.tally = 100;
  lam.chonHang('SHP-02');
  lam.mua();
  assert.equal(g.tally, 85);
  lam.dong();
  lam.soTay();
  assert.deepEqual(xem().mo.muc.map((m) => m.id), ['muctieu', 'congthuc', 'cachchoi']);
  lam.chonMuc('cachchoi');
  assert.ok(xem().mo.noiDung.length > 0);
  assert.ok(!/RES-|SMP-|TOL-|KH0|RCP-/.test(JSON.stringify(xem().mo.ds.map((d) => d.ten))));
});

test('tạm dừng giữa chuyến hỏi lại trước khi về màn mở đầu', async () => {
  const { ctx, kho } = await moi();
  const { ui, xem, lam } = man(ctx);
  game.xuatPhat(ctx);
  ctx.cargo = { kg: 2, capKg: 30, stacks: [dong('RES-101', 4)], specimens: [] };
  ctx.events.on('trip:reset', () => ctx.events.emit('trip:end', { state: 'quit', exitKind: 'quit' }));
  ui.tamDung = true;
  lam.veMoDau();
  assert.ok(ctx.game, 'chưa bỏ chuyến khi mới hỏi');
  assert.deepEqual(xem().mo.hoi.heQua, ['Cargo 2 kg (4 món) sẽ mất', 'Vẫn mất một pha']);
  lam.boVeMoDau();
  assert.equal(ctx.game, null);
  assert.deepEqual([JSON.parse(kho.doc()).where, JSON.parse(kho.doc()).phase], ['station', 'afternoon']);
});

// ---- Đợt B: Shop, Giờ giao thương ----

const coCang = async (them = {}) => {
  const r = await moi(them);
  Object.assign(r.g.rooms, { KH04: true, KH05: true, KH06: true, KH07: true });
  Object.assign(r.g.milestones, { 'C1.6': 1, 'C1.7': 1 });
  r.g.phase = 'evening';
  return r;
};
const ketPhien = (ctx, them = {}) => ctx.events.emit('trade:end', {
  tally: 35, rp: 2, sold: { 'CGO-101': 1 }, leftover: {},
  report: { goods: 35, tips: 0, services: 0, done: 1, taken: 1, queueLeft: 0, lost: {}, delivered: true, disposed: false, cooled: false }, ...them,
});

test('Shop: trừ Tally, giới hạn mỗi ngày, van mở sau đơn hướng dẫn và chỉ mua một lần', async () => {
  const { ctx, g } = await coCang();
  g.tally = 3000;
  const van = () => game.kiemMua(ctx, 'SHP-01');
  assert.equal(van().lyDo, 'Mở sau đơn hướng dẫn');
  for (let n = 0; n < 2; n++) assert.equal(game.mua(ctx, 'SHP-07').ok, true);
  assert.equal(game.mua(ctx, 'SHP-07').lyDo, 'Hết hàng hôm nay');
  assert.deepEqual([g.tally, g.storage.items['CON-101']], [2930, 2]);
  assert.equal(game.ngu(ctx).ok, true);
  assert.equal(game.mua(ctx, 'SHP-07').ok, true);
  g.milestones['C1.8'] = 2;
  assert.equal(game.mua(ctx, 'SHP-01').ok, true);
  assert.deepEqual([g.tally, g.storage.items['ENG-101']], [895, 1]);
  assert.equal(van().lyDo, 'Đã mua');
  delete g.storage.items['ENG-101']; // lắp vào động cơ rồi cũng không bán lại
  assert.equal(van().xong, true);
  g.tally = 10;
  assert.equal(game.mua(ctx, 'SHP-02').lyDo, 'Cần 15 Tally');
});

test('phiên hướng dẫn qua màn: trừ kho một lần, kết toán cộng Tally, RP, mốc C1.8, sang ngủ', async () => {
  const { ctx, g, su, kho } = await coCang({ do_: { 'RES-101': 1 } });
  const { ui, xem, lam } = man(ctx);
  lam.moPhong('KH07');
  assert.equal(xem().loai, 'buoitoi');
  assert.deepEqual(xem().mo.the.map((t) => [t.ma, t.chinh]), [['ban', true], ['dem', false], ['ngu', false]]);
  lam.toi.ban();
  assert.equal(xem().loai, 'menu');
  assert.match(xem().mo.huongDan, /Tikko/);
  lam.moBan();
  assert.deepEqual(su('trade:start'), [{ menu: [{ key: 'CGO-101', qty: 1 }], stage: 'tutorial', fromStock: {} }]);
  assert.deepEqual([g.where, g.storage.items['RES-101'] ?? 0], ['port', 0], 'thiếu phế liệu vẫn mở được');
  assert.equal(xem(), null, 'trong phiên không che màn');
  assert.equal(game.kiemXuatPhat(ctx).ok, false);
  ketPhien(ctx);
  assert.deepEqual([g.where, g.phase, g.tally, g.rp, g.milestones['C1.8']], ['station', 'sleep', 35, 2, 1]);
  assert.equal(game.docBanLuu(kho.doc()).tally, 35);
  ui.xemBaoCao = true;
  assert.equal(xem().loai, 'baocao');
  assert.equal(xem().mo.tong, '35 Tally');
  lam.xongBaoCao();
  assert.deepEqual([xem().loai, xem().mo.ten], ['thoai', 'Tikko'], 'cảnh C1.8 phát sau phiên');
  lam.boThoai();
  assert.equal(xem().loai, 'tram');
  assert.equal(game.kiemMoPhien(ctx).lyDo, 'Đến giờ ngủ', 'mỗi tối một phiên');
});

test('menu phiên thường: nút cộng trừ, thiếu nguyên liệu thì không mở, RP không âm, thành phẩm về kho', async () => {
  const { ctx, g } = await coCang({ do_: { 'RES-101': 9, 'CGO-101': 1 } });
  g.milestones['C1.8'] = 1;
  const { xem, ui, lam } = man(ctx);
  assert.equal(game.moPhien(ctx, [{ key: 'CGO-101', qty: 9 }]).lyDo, 'Thiếu nguyên liệu');
  assert.equal(g.storage.items['RES-101'], 9, 'mở không được thì không trừ gì');
  lam.moPhong('KH07');
  lam.toi.ban();
  assert.ok(xem().mo.lyDo, 'menu trống thì chưa mở được');
  const mon = xem().mo.ho.find((h) => h.ten === 'Bộ vá vỏ').hang[0].key;
  lam.themMon(mon);
  lam.datSuat(mon, xem().mo.menu[0].max);
  assert.deepEqual(xem().mo.nap.map((n) => n.can), [8]);
  lam.datSuat(mon, xem().mo.menu[0].n - 1);
  lam.hoiMoBan();
  assert.ok(xem().mo.hoi, 'hỏi lại trước khi nạp');
  lam.moBan();
  assert.equal(ui.menu, null);
  assert.deepEqual([g.where, g.storage.items['RES-101']], ['port', 5]);
  g.rp = 1;
  ketPhien(ctx, { tally: 0, rp: -12, sold: {}, leftover: { 'CGO-101': 2 }, report: { lost: {}, disposed: true, cooled: true, delivered: false } });
  assert.deepEqual([g.rp, g.storage.items['CGO-101'], g.flags.disposed, g.flags.cooled], [0, 2, true, true]);
  assert.equal(game.tenVat(ctx, 'CGO-161:2'), 'Lõi lọc khí (2 sao)');
});

test('đóng trang giữa phiên là bỏ phiên, bản lưu đợt A vẫn đọc được', async () => {
  const mot = await coCang({ do_: { 'RES-101': 4 } });
  mot.g.milestones['C1.8'] = 1;
  assert.equal(game.moPhien(mot.ctx, [{ key: 'CGO-101', qty: 1 }]).ok, true);
  const hai = await moi();
  assert.equal(game.choiTiep(hai.ctx, { kho: mot.kho }).ok, true);
  const g = hai.ctx.game;
  assert.deepEqual([g.where, g.phase, g.tally, g.storage.items['RES-101']], ['station', 'sleep', 0, undefined]);
  assert.match(g.flags.notice, /bỏ giữa phiên/);
  const cu = JSON.parse(mot.kho.doc());
  delete cu.hangCaoNhat;
  delete cu.lastTrade;
  cu.rp = 160;
  assert.equal(game.docBanLuu(JSON.stringify(cu)).hangCaoNhat, 3);
});

test('cảng thật: giao đơn hướng dẫn cho Tikko, rồi một phiên thường đủ 300 giây, nguyên liệu và Tally khớp', async () => {
  const { createWorld } = await import('../src/core/world.mjs');
  const { banHang } = await import('./bot.mjs');
  const w = await createWorld(data, { seed: 1 });
  const { ctx } = w;
  assert.equal(game.choiMoi(ctx, { seed: 5 }).ok, true);
  const g = ctx.game;
  Object.assign(g.rooms, { KH04: true, KH05: true, KH06: true, KH07: true });
  g.milestones['C1.7'] = 1;
  g.phase = 'evening';
  assert.equal(game.moPhien(ctx, [{ key: 'CGO-101', qty: 1 }]).ok, true);
  banHang(w);
  assert.deepEqual([g.where, g.phase, g.tally, g.milestones['C1.8']], ['station', 'sleep', 35, 1]);

  assert.equal(game.ngu(ctx).ok, true);
  g.phase = 'evening';
  Object.assign(g.storage.items, { 'RES-101': 70, 'RES-102': 60, 'RES-103': 14 }); // đủ hàng để phiên không đóng sớm vì hết món
  const menu = [{ key: 'CGO-101', qty: 16 }, { key: 'CGO-115', qty: 14 }];
  const mo = game.moPhien(ctx, menu);
  assert.equal(mo.ok, true, mo.lyDo);
  const can = Object.fromEntries(menu.flatMap((m) => game.congThuc(ctx, ctx.c1.TradeProduct.find((p) => p.TradeProductID === m.key).RecipeID)
    .inputs.map((i) => [i.itemId, i.qty * m.qty])));
  assert.deepEqual([g.storage.items['RES-101'] ?? 0, g.storage.items['RES-102'] ?? 0], [70 - can['RES-101'], 60 - can['RES-102']]);
  assert.equal(g.storage.items['RES-103'] ?? 0, 14 - can['RES-103']);
  const { giay } = banHang(w);
  assert.equal(g.where, 'station', 'phiên phải tự đóng');
  assert.ok(giay > 200 && giay <= 301, `phiên dài ${giay} giây`);
  const t = g.lastTrade;
  assert.equal(g.tally, 35 + t.tally);
  assert.equal(t.tally, t.goods + t.tips + t.services);
  assert.ok(t.done > 0, 'không giao được đơn nào');
  for (const { key, qty } of menu) assert.equal((t.sold[key] ?? 0) + (t.leftover[key] ?? 0) + (t.lost[key] ?? 0), qty, key);
  for (const { key } of menu) assert.equal(g.storage.items[key] ?? 0, t.leftover[key] ?? 0, `kho ${key}`);
});

test('lắp động cơ: dòng nhiệm vụ kể thứ còn thiếu, xong thì C1.9 và màn hết chương một lần', async () => {
  const { ctx, g, kho } = await coCang();
  Object.assign(g.milestones, { 'C1.4': 1, 'C1.8': 1 });
  assert.match(mucTieu(ctx).viec, /Van tiết lưu.*Scrapmaw.*0\/8/);
  Object.assign(g.storage.items, { 'ENG-101': 1, 'SMP-191': 1 });
  assert.equal(game.kiemSua(ctx, 'ENG1').lyDo, 'Thiếu vật liệu');
  for (const i of game.congThuc(ctx, 'RPR-ENG1').inputs) g.storage.items[i.itemId] = i.qty;
  assert.equal(mucTieu(ctx).viec, 'Sửa Động cơ giai đoạn 1');
  // Lõi vừa nhặt còn trong Cargo: không báo thiếu nữa, bảo mang về.
  ctx.game.where = 'trip';
  delete ctx.game.storage.items['SMP-191'];
  ctx.cargo = { stacks: [{ itemId: 'SMP-191', qty: 1 }], specimens: [] };
  assert.equal(mucTieu(ctx).viec, 'Mang đồ trong Cargo về trạm để lắp động cơ');
  ctx.cargo.stacks = [];
  assert.match(mucTieu(ctx).viec, /còn thiếu: lõi của Scrapmaw/);
  ctx.game.where = 'station';
  ctx.game.storage.items['SMP-191'] = 1;
  const { xem, lam, ui } = man(ctx);
  lam.moPhong('ENG1');
  assert.deepEqual([xem().loai, xem().mo.ok, xem().mo.nhom.map((n) => n.ten)], ['khoang', true, ['Van tiết lưu', 'Lõi của Scrapmaw', 'Vật liệu']]);
  lam.sua();
  assert.ok(g.milestones['C1.9']);
  assert.deepEqual([xem().loai, xem().mo.ten], ['thoai', 'Trạm Ember'], 'cảnh đóng chương đứng trước màn hết chương');
  lam.boThoai();
  assert.equal(xem().loai, 'hetchuong');
  assert.equal(game.docBanLuu(kho.doc()).flags.daXemKet, undefined, 'chưa bấm thì tải lại vẫn thấy');
  lam.choiTiep();
  assert.equal(xem().loai, 'tram');
  assert.equal(game.docBanLuu(kho.doc()).flags.daXemKet, true);
  assert.equal(ui.loi, null);
});

test('đi đêm: xuất phát lúc tối rải Driftlife theo bảng đêm (GD-098)', async () => {
  // Đổi mọi dòng đêm thành một loài để thấy chuyến đang đọc bảng nào.
  const dem = structuredClone(data);
  const dongDem = dem.SpawnEntry.filter((e) => e.ContentType === 'CreatureDefinition' && e.AllowedPhaseIDs?.includes('NightExpedition'));
  assert.ok(dongDem.length, 'JSON chưa có bảng sinh ban đêm');
  for (const e of dongDem) Object.assign(e, { ContentID: 'DL-G05', RequiredHabitatTags: [] });
  const ra = async (pha) => {
    const { ctx } = await createWorld(dem, { seed: 0 });
    assert.equal(game.choiMoi(ctx, { seed: 7, kho: game.khoBoNho() }).ok, true);
    ctx.game.milestones['C1.8'] = ctx.game.milestones['C1.5'] = 1;
    ctx.game.phase = pha;
    assert.equal(game.xuatPhat(ctx).ok, true);
    // Ember Mooring và năm cụm mốc có đàn cố định, không theo bảng đêm.
    const coDinh = (id) => id === 'AN-EMBER' || dem.ChunkDefinition.find((c) => c.ChunkDefinitionID === id)?.ClusterID;
    const khac = ctx.map.creatures.filter((c) => c.contentId !== 'DL-G05' && !coDinh(c.chunkId)).map((c) => c.contentId);
    return { pha: ctx.map.phase, khac, night: ctx.game.flags.night };
  };
  const toi = await ra('evening');
  const sang = await ra('morning');
  assert.deepEqual([toi.night, toi.pha, toi.khac], [true, 'NightExpedition', []]);
  assert.deepEqual([sang.night, sang.pha], [false, 'Morning']);
  assert.ok(sang.khac.length > 1);
});

test('F8 kéo khoảng bay tự do: viền cuốn và viền bản đồ đổi ngay giữa chuyến, được ghi vào paramLog', async () => {
  const { ctx } = await createWorld(data, { seed: 0 });
  const o = data.MapBounds.OpenRim;
  assert.equal(ctx.params['OpenRim.CalmWidth'], o.CalmWidth);
  const vien = () => vatTrenBanDo(ctx).find((v) => v.loai === 'ZoneBounds').minZ;
  assert.equal(vien(), o.BaseArea.Min[1] - o.CalmWidth);
  for (const u of [0, 20]) {
    assert.equal(params.datSo(ctx, 'OpenRim.CalmWidth', u), true);
    assert.equal(vien(), o.BaseArea.Min[1] - u);
  }
  assert.deepEqual(ctx.debug.paramLog.map((d) => [d.key, d.to]), [['OpenRim.CalmWidth', 0], ['OpenRim.CalmWidth', 20]]);
});

test('thoát giữa chuyến: màn mở đầu báo trước, Chơi tiếp trả về pha mới. Lưu ở trạm thì không báo gì', async () => {
  const kho = game.khoBoNho();
  const { ctx } = await moi({ kho });
  const ngoai = await moi({ kho: game.khoBoNho() });
  game.veMoDau(ngoai.ctx); // màn mở đầu chỉ có khi chưa vào game
  const moDau = () => moHinhTram(ngoai.ctx, { moDau: true }, { tinhTrangLuu: () => game.tinhTrangLuu(kho) });
  ctx.game.phase = 'afternoon';
  kho.ghi(JSON.stringify(ctx.game));
  assert.equal(game.tinhTrangLuu(kho).where, undefined);
  assert.equal(moDau().mo.canhBao, null);
  const o = await moi({ kho: game.khoBoNho() });
  assert.equal(game.choiTiep(o.ctx, { kho }).boChuyen, undefined);

  kho.ghi(JSON.stringify({ ...ctx.game, where: 'trip' }));
  assert.equal(game.tinhTrangLuu(kho).where, 'trip');
  assert.match(moDau().mo.canhBao, /Chuyến đang dở.*mất đồ.*đã dùng pha Chiều$/);
  const dang = await moi({ kho: game.khoBoNho() });
  const r = game.choiTiep(dang.ctx, { kho });
  assert.deepEqual([r.ok, r.boChuyen, dang.ctx.game.where], [true, 'Tối', 'station']);
  assert.equal(cauBoChuyen(r.boChuyen), 'Chuyến dở đã tính là thất bại. Giờ là pha Tối');
  // Đã về trạm và đã lưu: mở lại lần nữa không báo.
  assert.equal(game.tinhTrangLuu(kho).where, undefined);
  assert.equal(moDau().mo.canhBao, null);
});

test('bản vẽ hiện theo tên trang bị, không hiện mã BPR', async () => {
  const { ctx } = await moi();
  assert.equal(game.tenVat(ctx, 'BPR-111'), 'Bản thiết kế Stasis Gun');
  assert.equal(game.tenVat(ctx, 'BPR-112'), 'Bản thiết kế Plasma Rifle');
});

test('chế độ Chơi không hiện chữ phím F4 của rìa, lời báo bị cuốn vẫn hiện', async () => {
  const { ctx } = await moi();
  ctx.map = { ...ctx.map, rim: { mode: 'open', maxSpeed: 99 } };
  ctx.rimFlow = { active: true };
  const r = moHinhRia(ctx);
  assert.deepEqual([r.chu, r.cuon], [null, 'Tới rìa: đang bị cuốn vào']);
  assert.equal(moHinhRia({ ...ctx, game: null }).chu, 'Rìa: mở (F4)');
});

test('UI-05 phụ đề đi theo bản thu, tắt tiếng thì theo tốc độ đọc và giữ khoảng im', () => {
  const thu = { cau: 'Vòi hãm hỏng. Trạm đang xoay.', giay: 1.2 };
  assert.equal(giayCau(thu, true), 1.45);
  assert.ok(giayCau(thu, false) > giayCau(thu, true), 'đọc bằng mắt lâu hơn nghe');
  const [, , im] = CANH['UI-05'];
  assert.ok(giayCau(im, true) >= 3 && giayCau(im, false) >= 4, 'im sau Không có tín hiệu, có giọng hay không');
});

test('UI-05 chỉ hiện khi tạo thế giới mới, bỏ qua một lần là vào trạm', async () => {
  const { ctx } = await moi();
  const ui = { canhMo: true };
  assert.equal(moHinhTram(ctx, ui, {}).loai, 'tinhday');
  const bao = [];
  const lam = hanhDong(ctx, ui, { ve() {}, bao: (chu) => bao.push(chu) });
  lam.boCanh();
  assert.deepEqual([ui.canhMo, bao], [false, ['Chương 1: Tỉnh dậy']]);
  assert.notEqual(moHinhTram(ctx, ui, {})?.loai, 'tinhday');
});

test('UI-53 hiện ở mốc truyện khi đã về trạm, đọc hết hoặc bỏ qua thì không hiện lại', async () => {
  const { ctx } = await moi();
  const g = ctx.game;
  assert.equal(g.flags.canh, undefined);
  g.flags.canh = ['C1.4', 'C1.8'];
  g.milestones['C1.6'] = 1; // có Linh dịch thì đơn đầu mới có thoại
  const ui = {};
  const lam = hanhDong(ctx, ui, { ve() {}, bao() {} });
  const doc = () => moHinhTram(ctx, ui, {});
  assert.deepEqual([doc().loai, doc().mo.ten], ['thoai', 'Ingrid']);
  lam.tiepCanh();
  assert.equal(doc().mo.cau, CANH['C1.4'][1].cau);
  lam.tiepCanh(); // hết câu: Tiếp là đóng
  assert.equal(doc().mo.cau, CANH['C1.8'][0].cau);
  lam.tiepCanh();
  assert.equal(doc().mo.cau, CANH['C1.8'][1].cau);
  lam.boThoai(); // bỏ cả cảnh
  assert.equal(g.flags.canh, undefined);
  assert.notEqual(doc()?.loai, 'thoai');
});

test('câu thoại đúng nguyên văn cot-truyen.md và không quá 80 ký tự', () => {
  const goc = readFileSync(new URL('../../gdd/he-thong/cot-truyen.md', import.meta.url), 'utf8');
  const chuoi = readFileSync(new URL('../../strings/strings.tsv', import.meta.url), 'utf8');
  for (const c of Object.values(CANH).flat()) {
    assert.ok(goc.includes(`| ${c.ma} |`) && goc.includes(c.cau), c.ma);
    assert.ok([...c.cau].length <= 80, c.ma);
    const dongTsv = chuoi.split(/\r?\n/).find((l) => l.startsWith(`${c.ma}\t`));
    if (dongTsv) assert.equal(c.cau, dongTsv.split('\t')[1], c.ma);
  }
});

test('cảnh C1.2 không chữ, đơn đầu chưa có Linh thì không thoại, Linh về sau đơn đầu thì đọc hình vẽ', async () => {
  const { ctx } = await moi();
  const g = ctx.game;
  const ui = {};
  const lam = hanhDong(ctx, ui, { ve() {}, bao() {} });
  const doc = () => moHinhTram(ctx, ui, {});
  g.flags.canh = ['C1.2'];
  assert.equal(doc().loai, 'neo');
  lam.tiepCanh();
  assert.equal(g.flags.canh, undefined);
  Object.assign(g.milestones, { 'C1.8': 1 });
  g.flags.canh = ['C1.8'];
  assert.notEqual(doc()?.loai, 'thoai');
  assert.equal(g.flags.canh, undefined);
  const ma = (m) => canhCua({ milestones: m }, 'C1.6').map((c) => c.ma.slice(3)).join(' ');
  assert.equal(ma({ 'C1.8': 1 }), 'LIN_04 LIN_20 LIN_21 EMB_12 TIK_C18_2 TIK_C18_6 LIN_22 ING_14 LIN_23');
  assert.equal(ma({}), 'LIN_04 LIN_23');
  assert.equal(canhCua({ milestones: { 'C1.6': 1 } }, 'C1.8').length, 4); // Linh về trước: cảnh cũ
  assert.deepEqual(CANH['C1.9'].filter((c) => c.im).map((c) => c.ma), ['VO_BRA_06'], 'im 2 giây trước câu của Bram');
});

test('GD-136: câu nói trên trạm theo trạng thái, không lặp câu vừa nói, E mở một câu rồi đóng', async () => {
  const g = { rooms: {}, milestones: {}, flags: {}, phase: 'morning' };
  const ma = (who, sua = {}, truoc, coVan = false) => cauNoi({ ...g, ...sua }, who, coVan, truoc).ma;
  assert.equal(ma('NPC-INGRID'), 'NOI_ING_01');
  assert.equal(ma('NPC-LINH'), 'NOI_LIN_05');
  const don = { rooms: { KH05: true, KH06: true, KH07: true }, milestones: { 'C1.8': 1 } };
  assert.deepEqual([ma('NPC-INGRID', don), ma('NPC-INGRID', don, 'NOI_ING_05')], ['NOI_ING_05', 'NOI_ING_02']);
  assert.deepEqual([ma('NPC-LINH', don), ma('NPC-LINH', { ...don, phase: 'evening' })], ['NOI_LIN_06', 'NOI_LIN_03']);
  const boss = { ...don, flags: { bossDown: true } };
  assert.deepEqual([ma('NPC-INGRID', boss), ma('NPC-INGRID', boss, undefined, true), ma('NPC-LINH', boss)], ['NOI_ING_04', 'NOI_ING_02', 'NOI_LIN_04']);
  const chuoi = readFileSync(new URL('../../strings/strings.tsv', import.meta.url), 'utf8').split(/\r?\n/);
  for (const c of Object.values(NOI).flat()) {
    assert.ok([...c.cau].length <= 80, c.ma);
    assert.ok(chuoi.includes(`${c.ma}\t${c.cau}\t80\tUI-53`), c.ma);
  }

  const { ctx } = await moi();
  const ui = {};
  const lam = hanhDong(ctx, ui, { ve() {}, bao() {} });
  lam.moPhong('NPC-INGRID');
  const man = moHinhTram(ctx, ui, {});
  assert.deepEqual([man.loai, man.mo.ten, man.mo.cuoi], ['thoai', 'Ingrid', true]);
  lam.tiepCanh();
  assert.notEqual(moHinhTram(ctx, ui, {})?.loai, 'thoai');
});

test('UI-51: mở từ menu chính và menu tạm dừng, lưu khóa riêng, đóng thì về màn trước', async () => {
  const { ctx } = await moi();
  const o = new Map();
  const storage = { getItem: (k) => o.get(k) ?? null, setItem: (k, v) => o.set(k, v) };
  napCaiDat(storage);
  const ui = { tamDung: true };
  const lam = hanhDong(ctx, ui, { ve() {}, bao() {} });
  const doc = () => moHinhTram(ctx, ui, {});
  assert.equal(doNhay(25, 0, ctx.params), 1);
  lam.caiDat();
  assert.equal(doc().loai, 'caidat');
  datCaiDat({ coGiaoDien: 1.25, giamChuyenDong: true });
  assert.deepEqual([...o.keys()], [KHOA_CAI_DAT]);
  assert.equal(doNhay(25, 0, ctx.params), 0, 'giảm chuyển động thì không nháy');
  lam.dongCaiDat();
  assert.equal(doc().loai, 'tamdung');
  napCaiDat(storage); // tải lại trang
  assert.deepEqual([coGiaoDien(), giamChuyenDong()], [1.25, true]);
  assert.equal(moHinhTram({ ...ctx, game: null }, { caiDat: true }, {}).loai, 'caidat');
  napCaiDat(null); // trả về mặc định cho test sau
});

test('UI-51: cỡ 125% chỉ phóng cỡ chữ và nút, cỡ 100% không ghi đè gì', () => {
  assert.equal(cssCoGiaoDien(1), '');
  const css = cssCoGiaoDien(1.25);
  assert.match(css, /--ui-co-chu:28px !important/);
  assert.match(css, /--ui-co-nut:70px !important/);
  assert.doesNotMatch(css, /--ui-co-(le|rong|cao)/);
});

test('cảnh thoại của gd-story: xếp đúng lúc, đúng thứ tự mã', async () => {
  assert.deepEqual(Object.fromEntries(Object.entries(CANH).map(([k, v]) => [k, v.map((c) => c.ma.slice(3)).join(' ')])), {
    'UI-05': 'EMB_08 EMB_09 EMB_10 EMB_15 EMB_16', 'C1.4': 'ING_01 ING_13', 'sua-KH05': 'ING_07', 'C1.2': '', 'C1.6': 'LIN_04 LIN_23',
    'C1.7': 'LIN_06 LIN_15', 'C1.10': 'LIN_20 LIN_21 EMB_12 TIK_C18_2 TIK_C18_6 LIN_22 ING_14', 'khen-mau': 'ING_04', 'C1.8': 'TIK_C18_1 TIK_C18_2 TIK_C18_6 ING_14',
    'C1.9': 'EMB_13 BRA_05 LIN_25 BRA_06 LIN_26 BRA_04 LIN_09',
  });
  const { ctx } = await moi();
  const g = ctx.game;
  g.milestones['C1.4'] = 1;
  g.storage.items = {};
  for (const i of game.congThuc(ctx, 'RPR-KH05').inputs) g.storage.items[i.itemId] = i.qty;
  assert.equal(game.sua(ctx, 'KH05').ok, true);
  assert.deepEqual(g.flags.canh, ['sua-KH05']);
  assert.equal(moHinhTram(ctx, {}, {}).mo.cau, CANH['sua-KH05'][0].cau);
});

test('ngủ: bấm hai lần liền chỉ sang một ngày, lưu hỏng thì không báo Đã lưu, cảnh truyện chờ chuyển ngày xong (GD-134)', async () => {
  const { ctx, g } = await moi();
  g.phase = 'evening';
  const ngay = g.day;
  const ui = { phong: 'ngu' };
  let mo;
  const nhan = [];
  const viec = { ve() {}, bao() {}, quaNgay: async (o) => { await new Promise((r) => { mo = r; }); o.lam(); nhan.push(chuLuu(o.loi())); } };
  const lam = hanhDong(ctx, ui, viec);
  const xong = lam.ngu();
  assert.equal(lam.ngu(), null);
  assert.equal(lam.boQua(), null);
  g.flags.canh = ['C1.4'];
  assert.notEqual(moHinhTram(ctx, ui, viec).loai, 'thoai');
  mo();
  await xong;
  assert.deepEqual([g.day, g.phase, ui.phong, ui.dangMo], [ngay + 1, 'morning', null, false]);
  assert.equal(moHinhTram(ctx, ui, viec).loai, 'thoai');
  assert.deepEqual(nhan, [['Đã lưu']]);
  assert.ok(!chuLuu('Không lưu được: đầy').includes('Đã lưu'));
});

test('Ingrid và Linh có hình trong bảng hình do gop-anh.mjs dựng lại lúc đóng gói', () => {
  const { pictures } = JSON.parse(readFileSync(new URL('../anh/bang-anh.json', import.meta.url), 'utf8'));
  for (const n of ['ingrid', 'linh']) assert.equal(pictures[`nguoi-tram:${n}`], `nhan-vat/${n}-tram.webp`);
});

test('Đã về trạm (GD-154): câu việc tiếp theo nói còn thiếu gì để sửa khoang mục tiêu', async () => {
  const { ctx, g } = await moi();
  const { ui, xem } = man(ctx);
  chuyen(ctx, 'extracted', { stacks: [dong('RES-101', 6)] });
  ui.xemKetQua = true;
  assert.equal(xem().mo.viec, `Còn thiếu 4 ${game.tenVat(ctx, 'RES-102')} để sửa Khoang hãm xoay.`);
  Object.assign(g.storage.items, { 'RES-102': 4, 'RES-104': 1 });
  assert.equal(xem().mo.viec, 'Đủ đồ sửa Khoang hãm xoay.');
});

test('72a: chỉ đếm lần thua khi trận Scrapmaw đang chạy, thoát chuyến hay rút về thì không', async () => {
  const { ctx, g } = await moi();
  const sang = g.phase;
  const thu = (ket, state) => { g.phase = sang; ctx.boss = state && { state }; chuyen(ctx, ket); if (g.pendingKeep) game.giuMot(ctx, null); return g.flags.bossThua ?? 0; };
  assert.deepEqual([thu('failed', null), thu('failed', 'idle'), thu('failed', 'dead'), thu('quit', 'p1'), thu('extracted', 'p2')], [0, 0, 0, 0, 0]);
  assert.deepEqual([thu('failed', 'p1'), thu('failed', 'transition'), thu('failed', 'p2')], [1, 2, 3]);
});

test('GD-166: cảng tạm mở từ Khoang neo, động cơ chờ đủ cảng, Tikko bán một bình Oxy', async () => {
  const { ctx, g } = await moi();
  assert.equal(game.kiemMoPhien(ctx).lyDo, 'Cần sửa Khoang hãm xoay');
  g.rooms.KH04 = true;
  g.phase = 'evening';
  assert.equal(game.kiemMoPhien(ctx).ok, true);
  assert.equal(game.vaoCangTam(ctx), true);
  g.milestones['C1.8'] = 1;
  assert.equal(game.kiemSua(ctx, 'ENG1').lyDo, 'Cần xong đơn đầu và sửa đủ cảng');
  g.milestones['C1.7'] = 1;
  assert.notEqual(game.kiemSua(ctx, 'ENG1').lyDo, 'Cần xong đơn đầu và sửa đủ cảng');

  assert.equal(game.kiemMuaTikko(ctx), null, 'chưa có phiên tạm');
  g.lastTrade = { tam: true };
  g.tally = 34;
  assert.equal(game.muaTikko(ctx).lyDo, 'Cần 35 Tally');
  g.tally = 80;
  assert.equal(game.muaTikko(ctx).ok, true);
  assert.deepEqual([g.tally, g.storage.items['CON-101']], [45, 1]);
  assert.equal(game.muaTikko(ctx).lyDo, 'Đã mua', 'mỗi tối TempPort.OxygenStock bình');
  g.lastTrade = { tam: true };
  g.rooms.KH06 = true;
  assert.equal(game.kiemMuaTikko(ctx), null, 'Shop mở thì mua ở Shop (G86)');
});

test('GD-166: mới sửa một trong KH06, KH07 và đủ đồ sửa khoang còn lại thì tối đó vẫn bán tạm, vẫn sửa được', async () => {
  for (const [xong, con] of [['KH06', 'KH07'], ['KH07', 'KH06']]) {
    for (const daGiao of [false, true]) {
      const ten = `xong ${xong}, ${daGiao ? 'đã' : 'chưa'} giao đơn đầu`;
      const { ctx, g } = await moi();
      Object.assign(g.rooms, { KH04: true, KH05: true, [xong]: true });
      g.milestones['C1.6'] = 1; // KH06, KH07 chỉ sửa được sau khi cứu Linh
      if (daGiao) g.milestones['C1.8'] = 1;
      g.phase = 'evening';
      for (const i of game.kiemSua(ctx, con).inputs) g.storage.items[i.itemId] = i.qty;
      assert.equal(game.kiemSua(ctx, con).ok, true, ten);
      // KH07 đã xong thì ô Cảng vào thẳng màn tối, còn hỏng thì phải qua vaoCangTam.
      assert.equal(g.rooms.KH07 || game.vaoCangTam(ctx), true, ten);
      assert.equal(game.kiemMoPhien(ctx).ok, true, ten);
      assert.equal(stageOf(ctx), daGiao ? 'tam' : 'tutorial', ten);
      assert.equal(buoiToi.moHinh(ctx).sua, con === 'KH07', ten);
    }
  }
});

test('GD-166: bản lưu cũ đã bán, đã sửa neo mà chưa bán, Linh đã về mà chưa bán đều chơi tiếp được', async () => {
  const bacCua = async (rooms, milestones) => {
    const { ctx, g } = await moi();
    Object.assign(g.rooms, rooms);
    Object.assign(g.milestones, milestones);
    const luu = game.khoBoNho(JSON.stringify(g));
    assert.equal(game.choiTiep(ctx, { kho: luu }).ok, true);
    ctx.game.phase = 'evening';
    return [game.kiemMoPhien(ctx).ok, stageOf(ctx)];
  };
  assert.deepEqual(await bacCua({ KH04: true, KH05: true, KH06: true, KH07: true }, { 'C1.6': 4, 'C1.7': 5, 'C1.8': 5 }), [true, 1], 'đã bán: phiên thường như cũ');
  assert.deepEqual(await bacCua({ KH04: true }, { 'C1.2': 1 }), [true, 'tutorial'], 'sửa neo chưa bán: tối kế tiếp Tikko ghé');
  assert.deepEqual(await bacCua({ KH04: true, KH05: true, KH06: true, KH07: true }, { 'C1.6': 4, 'C1.7': 5 }), [true, 'tutorial'], 'Linh đã về chưa bán: cảnh cũ');
});

test('cảnh C1.2: nội suy theo bảng của Art, mọi hình bảng gọi đều có và vào bản đóng gói', async () => {
  const { gt } = await import('../src/ui/man/neo.mjs');
  const B = docJson('anh/ui/tranh/neo-canh.json');
  const L = Object.fromEntries(B.lop.map((l) => [l.ten, l]));
  assert.deepEqual([gt(L.xa.x, 0), Math.round(gt(L.xa.x, 2.2)), gt(L.tau.phong, 9), gt(462, 3)], [3074, 434, 1, 462]);
  // Vòi phụt trước, trạm mới đứng yên: khí bật (phong > 0) khi bãi vỡ còn trôi, và tắt hẳn trước mốc bãi vỡ dừng.
  const khi = B.lop.filter((l) => /^khi/.test(l.ten)).flatMap((l) => l.phong.filter((m) => m[1] > 0).map((m) => m[0]));
  const dung = L.xa.x.at(-1)[0];
  assert.ok(khi.length && Math.min(...khi) < dung && Math.max(...khi) < dung, 'khí phụt trước khi trạm đứng yên');
  assert.ok(gt(L.xa.x, Math.min(...khi)) !== gt(L.xa.x, dung) && gt(L.xa.x, B.dai) === gt(L.xa.x, dung), 'lúc phụt còn trôi, dừng rồi đứng yên');
  const gom = readFileSync(new URL('../artifact/gom.mjs', import.meta.url), 'utf8');
  for (const f of ['ui/tranh/neo-canh.webp', 'ui/tranh/neo-canh.json', 'ui/tranh/neo-xa.webp', 'ui/bong-tikko.webp', 'ui/bong-tikko.json']) assert.ok(gom.includes(f), `gom thiếu ${f}`);
  for (const l of B.lop) if (l.hinh) assert.ok(readFileSync(new URL(`../anh/${l.hinh}`, import.meta.url)).length, l.hinh);
  const motFile = readFileSync(new URL('../artifact/mot-file.mjs', import.meta.url), 'utf8');
  for (const l of B.lop) if (l.hinh?.startsWith('splash/')) assert.ok(motFile.includes(l.hinh.split('/')[1].replace('.webp', '')), `bản một file thiếu ${l.hinh}`);
});

test('Sổ tay: hình vẽ của Tikko có từ đơn đầu, Linh đọc thì thêm một dòng, bản lưu cứu Linh trước đơn đầu thì không có', async () => {
  const { ctx, g } = await moi();
  const { ui, xem, lam } = man(ctx);
  const coDong = (moc) => {
    g.milestones = Object.fromEntries(moc.map((m) => [m, 1]));
    g.flags.canh = undefined; g.where = 'station'; ui.phong = 'sotay'; ui.soTay = { dong: 've-tikko' };
    const { mo } = xem();
    return mo.ds.some((d) => d.id === 've-tikko') ? [mo.hinh, mo.noiDung.length] : null;
  };
  assert.equal(coDong(['C1.1', 'C1.2']), null, 'chưa giao đơn đầu');
  assert.deepEqual(coDong(['C1.1', 'C1.2', 'C1.8']), ['ui/tranh/ve-tikko.webp', 0]);
  assert.deepEqual(coDong(['C1.1', 'C1.2', 'C1.8', 'C1.4', 'C1.6']), ['ui/tranh/ve-tikko.webp', 1], 'Linh về sau đơn đầu');
  const bang = readFileSync(new URL('../../strings/strings.tsv', import.meta.url), 'utf8').split(/\r?\n/).map((d) => d.split('\t'));
  assert.equal(GHI_CHU_TIKKO, bang.find(([ma]) => ma === 'notebook.ve_tikko')?.[1]);
  assert.equal(coDong(['C1.1', 'C1.2', 'C1.4', 'C1.6', 'C1.8']), null, 'bản lưu cũ: Linh về trước đơn đầu');
  assert.ok(lam);
});

test('G14b: đổi hàng cũ một lần, giữ Bộ vá vỏ và trả mẫu đúng sao', () => {
  const g = game.trangThaiMoi();
  g.storage.items = {
    'CGO-101': 1, 'CGO-102': 2, 'CGO-103': 1, 'CGO-104': 1, 'CGO-109': 1, 'CGO-113': 1,
    'CGO-151:0': 2, 'CGO-152:1': 1, 'CGO-153:2': 1, 'CGO-154:3': 1, 'RES-102': 1,
  };
  g.storage.specimens.push(mau('gd183-1'));
  g.lastTrade = { sold: { 'CGO-102': 1 }, leftover: { 'CGO-151:0': 2 }, lost: { 'CGO-101': 1, 'CGO-153:2': 1 } };
  const moi = game.docBanLuu(JSON.stringify(g));
  assert.deepEqual(moi.storage.items, { 'CGO-101': 1, 'RES-102': 9, 'RES-103': 2, 'RES-105': 2, 'RES-106': 1, 'COM-105': 1 });
  const { specimens } = moi.storage;
  assert.equal(new Set(specimens.map((m) => m.uid)).size, 6);
  assert.deepEqual(specimens[0], g.storage.specimens[0]);
  assert.deepEqual(specimens.slice(1).map(({ speciesId, live, star, kg }) => [speciesId, live, star, kg]), [
    ['DL-G01', false, 0, 1.3], ['DL-G01', false, 0, 1.3], ['DL-G02', true, 1, 1.8],
    ['DL-G04', true, 2, 1], ['DL-G05', true, 3, 7.5],
  ]);
  assert.deepEqual(moi.lastTrade, { sold: {}, leftover: {}, lost: { 'CGO-101': 1 } });
  assert.deepEqual(game.docBanLuu(JSON.stringify(moi)), moi);
});
