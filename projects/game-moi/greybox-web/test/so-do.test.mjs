// Test của params và metrics trên đường bay giả tính tay được. Không cần module của Dev khác.
import { test, assert, gan, docJson, duLieu6x4, busGia } from './khung.mjs';
import * as params from '../src/params/index.mjs';
import * as metrics from '../src/metrics/index.mjs';
import { themBanLat } from '../src/map/lat.mjs';
import { taoLuoi, truongKhoangCach, quangTai } from '../src/metrics/duong.mjs';

const { datSo, traMacDinh, soDaDoi, dungBang } = params;
const data = duLieu6x4();
const DT = 1 / 50;

test('params: khóa Bảng.Trường, null lấy ở TempValues, không còn null', () => {
  const ctx = { data, events: busGia(), tick: 0 };
  params.init(ctx);
  const p = ctx.params;
  assert.equal(p['PlayerMovement.MaxMoveSpeed'], 4.8);
  assert.equal(p['PlayerMovement.TurnSpeed'], 1200);
  assert.equal(p['ExtractionProfile.CorridorWidth'], 6);
  assert.equal(p['HazardProfile.H02.HitInterval'], 5);
  assert.equal(p['HazardProfile.H03.SafetyClearance'], 3);
  assert.equal(p['NodeInteraction.SLV-102.HoldSeconds'], 4.5);
  assert.ok(Object.values(p).every((v) => typeof v === 'number' || typeof v === 'boolean'));
});

test('params: đổi số thì ghi vết, phát sự kiện, trả về được mặc định', () => {
  const ctx = { data, events: busGia(), tick: 0 };
  params.init(ctx);
  ctx.tick = 7;
  assert.equal(datSo(ctx, 'PlayerMovement.MaxMoveSpeed', 7), true);
  assert.deepEqual(ctx.debug.paramLog, [{ key: 'PlayerMovement.MaxMoveSpeed', from: 4.8, to: 7, tick: 7 }]);
  assert.deepEqual(ctx.events.log, [{ ten: 'params:changed', data: { key: 'PlayerMovement.MaxMoveSpeed', from: 4.8, to: 7 } }]);
  assert.deepEqual(soDaDoi(ctx), [{ key: 'PlayerMovement.MaxMoveSpeed', macDinh: 4.8, hienTai: 7 }]);
  traMacDinh(ctx);
  assert.deepEqual(soDaDoi(ctx), []);
});

test('params: chặn khóa lạ, sai kiểu, số âm, NaN, dưới mức nhỏ nhất và khóa LOCKED', () => {
  const ctx = { data, events: busGia(), tick: 0 };
  params.init(ctx);
  for (const [k, v] of [['Khong.Co', 1], ['PlayerMovement.MaxMoveSpeed', '7'], ['PlayerMovement.MaxMoveSpeed', -1], ['PlayerMovement.MaxMoveSpeed', NaN],
    ['OxygenProfile.OxygenCapacity', 0], ['HazardMotion.H02.CyclePeriod', 0], ['OxygenProfile.PassiveRegen', 5], ['PlayerMovement.CargoSpeedMultiplier', 0.5]]) {
    assert.equal(datSo(ctx, k, v), false, `${k} = ${v}`);
  }
  assert.equal(ctx.debug.paramLog.length, 0);
});

test('params: ParamOverrides áp lúc init, không đụng dữ liệu gốc', () => {
  const ctx = { data: { ...data, ParamOverrides: { 'OxygenProfile.OxygenCapacity': 30 } }, events: busGia(), tick: 0 };
  params.init(ctx);
  assert.equal(ctx.params['OxygenProfile.OxygenCapacity'], 30);
  assert.equal(dungBang(data).so['OxygenProfile.OxygenCapacity'], 330);
});

// ctx giả: người chơi được đặt vị trí bằng tay, mỗi lần buoc() là một bước 1/50 giây.
function gia({ solids = [], nodes = [], creatures = [], landmarks = [], beacons = [], hazards = [] } = {}) {
  const ctx = {
    data, events: busGia(), tick: 0, seed: 0, hazards,
    input: { moveX: 0, moveZ: 0, aimX: 0, aimZ: 0, aimActive: false, dash: false, interact: false, brake: false, interactHeld: false, recallHeld: false, useOxygenHeld: false },
    map: { solids, nodes, creatures, landmarks, beacons },
    player: { x: 0, z: 36, vx: 0, vz: 0, oxygen: 330, stunTime: 0, hold: null },
    trip: { state: 'flying', exitKind: null },
  };
  params.init(ctx);
  metrics.init(ctx);
  const buoc = (them = {}) => {
    ctx.tick++;
    const p = ctx.player;
    const { x = p.x, z = p.z } = them;
    p.vx = (x - p.x) / DT;
    p.vz = (z - p.z) / DT;
    p.x = x;
    p.z = z;
    metrics.step(ctx);
  };
  // Bay thẳng tới (x, z) ở tốc độ v.
  const toi = (x, z = ctx.player.z, v = 6) => {
    const { x: x0, z: z0 } = ctx.player;
    const n = Math.max(1, Math.round(Math.sqrt((x - x0) ** 2 + (z - z0) ** 2) / (v * DT)));
    for (let i = 1; i <= n; i++) buoc({ x: x0 + ((x - x0) * i) / n, z: z0 + ((z - z0) * i) / n });
  };
  const dung = (n) => { for (let i = 0; i < n; i++) buoc(); };
  const ket = (exitKind = 'corridor') => {
    ctx.trip.state = exitKind === 'oxygen' ? 'failed' : 'extracted';
    ctx.trip.exitKind = exitKind;
    buoc();
    return ctx.metrics.done.at(-1);
  };
  return { ctx, buoc, toi, dung, ket };
}

test('số đo: bay thẳng 12 u ở 6 u/s ra đúng quãng, giờ, khu và vệt 0,25 giây', () => {
  const g = gia();
  g.toi(12);
  const f = metrics.xuatChuyen(g.ctx);
  gan(f.distanceU, 12, 0.01, 'distanceU');
  gan(f.durationSec, 2, 0.001, 'durationSec');
  assert.deepEqual(f.zoneSeconds, { Near: 2, Mid: 0, Far: 0, Rim: 0 });
  assert.equal(f.endReason, 'quit');
  assert.equal(f.trail.length, 9); // t = 0.02, 0.26, 0.5, 0.76, ... 2.0
  gan(f.trail[1][0] - f.trail[0][0], 0.24, 0.021, 'nhịp vệt');
  assert.deepEqual(f.trail.at(-1), [2, 12, 36, 330]);
});

test('số đo rìa mở: giây ngoài vùng gốc tính vào Rim, đếm mỗi lần bị cuốn, đổi rìa giữa chừng ghi mixed', () => {
  const g = gia();
  g.toi(12);
  g.toi(12, 96); // tới viền bắc, chưa bị cuốn
  g.ctx.rimFlow = { active: true }; // dòng rìa do src/map ghi, ở đây đặt tay
  g.toi(12, 109); // ra bắc 13 u
  g.toi(12, 96);
  g.ctx.rimFlow.active = false;
  g.toi(12, 36);
  g.toi(-6, 36);
  g.ctx.rimFlow.active = true;
  g.toi(-13, 36); // ra tây 7 u
  const f = metrics.xuatChuyen(g.ctx);
  assert.deepEqual([f.rimMode, f.inputs.rim, f.rimExits, f.rimMaxDistanceU], ['open', 'open', 2, 13]);
  assert.ok(f.zoneSeconds.Rim > 0);
  // Chặng về phía tây bay qua 6 u Corridor (1 giây) không thuộc khu nào.
  gan(f.zoneSeconds.Near + f.zoneSeconds.Rim + 1, f.durationSec, 0.05, 'giây ở khu Gần cộng ngoài rìa');
  g.ctx.events.emit('rim:set', { mode: 'wall' });
  g.dung(1);
  const sau = metrics.xuatChuyen(g.ctx);
  assert.deepEqual([sau.rimMode, sau.inputs.rim], ['mixed', 'open']);
  assert.deepEqual(sau.inputs.commands.at(-1).data, { mode: 'wall' });
});

test('số đo: dữ liệu không có rìa mở thì file không có trường rìa', () => {
  const o = structuredClone(data);
  delete o.MapBounds.OpenRim;
  const ctx = { data: o, events: busGia(), tick: 0, seed: 0, hazards: [], input: gia().ctx.input, map: { solids: [] },
    player: { x: 0, z: 36, vx: 0, vz: 0, oxygen: 330, hold: null }, trip: { state: 'flying' } };
  params.init(ctx);
  metrics.init(ctx);
  ctx.events.emit('rim:set', { mode: 'wall' });
  ctx.tick = 1;
  ctx.player.x = 3;
  metrics.step(ctx);
  const f = metrics.xuatChuyen(ctx);
  assert.deepEqual([f.rimMode, f.rimExits, f.zoneSeconds.Rim, f.inputs.rim, f.inputs.commands.length], [undefined, undefined, undefined, undefined, 0]);
});

test('số đo: đúng tên trường mục 7, thêm params và inputs', () => {
  const g = gia();
  g.toi(3);
  const f = g.ket();
  assert.deepEqual(Object.keys(f).sort(), ['collisions', 'distanceU', 'durationSec', 'endReason', 'hazardHits', 'hazardPasses', 'headingChecks', 'inputs', 'layoutHash',
    'layoutVersion', 'longestEmptySec', 'lostEpisodes', 'nodesTaken', 'oxygenLeft', 'paramChanges', 'params', 'playStyle', 'returnDistanceU', 'returnMarkSec',
    'returnShortestU', 'rimExits', 'rimMaxDistanceU', 'rimMode', 'sceneChanges', 'seed', 'startBottles', 'stuckCount', 'testerId', 'trail', 'tripIndex', 'zoneSeconds'].sort());
  assert.equal(f.seed, null);
  assert.equal(f.layoutHash, data.LayoutHash);
  assert.equal(metrics.tenFile(f), `chuyen-T00-01-v${data.LayoutVersion}-${data.LayoutHash}.json`);
  assert.ok(metrics.laMaNguoiThu('T07'));
  for (const ten of ['Huy', 'T 1', 'nguyen', '']) assert.ok(!metrics.laMaNguoiThu(ten), ten);
});

test('số đo: va chạm chỉ đếm khi trên 3 u/s, hai lần cách dưới 0,5 giây tính một', () => {
  const g = gia();
  const va = () => g.ctx.events.emit('player:collide', { solidId: 'v' });
  g.toi(3); va();
  g.toi(4.2); va(); // sau 0,2 giây
  g.toi(7.8); va(); // sau 0,6 giây nữa
  g.toi(9, 36, 2); va(); // chậm 2 u/s
  assert.equal(metrics.xuatChuyen(g.ctx).collisions, 2);
});

test('số đo: kẹt đếm một lần mỗi đợt 1,5 giây, choáng hay đang giữ phím thì không', () => {
  const g = gia();
  g.toi(5);
  g.ctx.input.moveX = 1;
  g.dung(74); assert.equal(metrics.xuatChuyen(g.ctx).stuckCount, 0);
  g.dung(150); assert.equal(metrics.xuatChuyen(g.ctx).stuckCount, 1);
  g.ctx.input.moveX = 0; g.dung(1); g.ctx.input.moveX = 1;
  g.dung(75); assert.equal(metrics.xuatChuyen(g.ctx).stuckCount, 2);
  g.ctx.input.moveX = 0; g.dung(1); g.ctx.input.moveX = 1;
  g.ctx.player.stunTime = 0.5; g.dung(100);
  g.ctx.player.stunTime = 0; g.ctx.input.interactHeld = true; g.dung(100);
  assert.equal(metrics.xuatChuyen(g.ctx).stuckCount, 2);
});

test('số đo: quãng trống dài nhất, một khối Driftlife chia đường bay làm hai', () => {
  const g = gia({ creatures: [{ x: 30, z: 36 }] });
  g.toi(60); // 500 bước: trống 191 bước, có Driftlife 117 bước, trống 192 bước
  gan(metrics.xuatChuyen(g.ctx).longestEmptySec, 3.84, 0.021, 'longestEmptySec');
});

test('số đo: lượt đi ngang hazard và lần trúng', () => {
  const g = gia({ hazards: [{ id: 'cap', type: 'H02', x: 20, z: 36, startX: 20, startZ: 30, endX: 20, endZ: 42, width: 0.5 }] });
  g.toi(40);
  g.toi(20);
  g.ctx.events.emit('hazard:hit', { id: 'cap', oxyLoss: 12 });
  g.toi(0);
  const f = g.ket();
  assert.deepEqual(f.hazardPasses, [{ id: 'cap', passes: 2, hits: 1 }]);
  assert.equal(f.hazardHits.length, 1);
  assert.deepEqual([f.hazardHits[0].id, f.hazardHits[0].x, f.hazardHits[0].z, f.hazardHits[0].oxygenLost], ['cap', 20, 36, 12]);
});

test('số đo: bấm B rồi bay thẳng về, quãng về bằng quãng ngắn nhất, không lạc', () => {
  const g = gia();
  g.toi(50);
  g.ctx.events.emit('tester:mark', { kind: 'return' });
  g.toi(0);
  const f = g.ket('corridor');
  gan(f.returnDistanceU, 50, 0.01, 'returnDistanceU');
  gan(f.returnShortestU, 50, 0.6, 'returnShortestU');
  gan(f.returnMarkSec, 8.34, 0.021, 'returnMarkSec');
  assert.equal(f.lostEpisodes, 0);
  assert.equal(f.endReason, 'corridor');
});

test('số đo: đang về mà 31 giây không gần thêm thì lạc 2 lần, giữ phím thì không tính', () => {
  const g = gia();
  g.toi(50);
  g.ctx.events.emit('tester:mark', { kind: 'return' });
  g.ctx.input.recallHeld = true; g.dung(1000);
  assert.equal(metrics.xuatChuyen(g.ctx).lostEpisodes, 0);
  g.ctx.input.recallHeld = false; g.dung(1550);
  assert.equal(metrics.xuatChuyen(g.ctx).lostEpisodes, 2);
});

test('số đo: bỏ dở rồi làm lại thì chuyến cũ ghi quit, số thứ tự tăng, số đổi được ghi', () => {
  const g = gia();
  datSo(g.ctx, 'PlayerMovement.MaxMoveSpeed', 7);
  g.toi(10);
  datSo(g.ctx, 'DashProfile.DashSpeed', 20);
  g.ctx.events.emit('trip:reset', {});
  assert.equal(g.ctx.metrics.done.length, 1);
  const f = g.ctx.metrics.done[0];
  assert.equal(f.endReason, 'quit');
  assert.deepEqual(f.paramChanges.map((d) => [d.key, d.from, d.to]), [['PlayerMovement.MaxMoveSpeed', 4.8, 7], ['DashProfile.DashSpeed', 15, 20]]);
  assert.equal(f.params['DashProfile.DashSpeed'], 15);
  Object.assign(g.ctx.player, { x: 0, z: 36 });
  g.toi(4);
  assert.equal(g.ket().tripIndex, 2);
});

test('quãng ngắn nhất: vòng qua đầu vách, sai dưới 3%', () => {
  const luoi = taoLuoi({ solids: [{ shape: 'box', x: 25, z: 30, w: 2, d: 60, rotDeg: 0 }], minX: -6, maxX: 160, minZ: 0, maxZ: 72 });
  const truong = truongKhoangCach(luoi, (x) => x <= 0);
  // (50,10) tới góc (26.4, 60.4), qua đỉnh vách 2,8 u, rồi thẳng về x = 0.
  const tay = Math.sqrt(23.6 ** 2 + 50.4 ** 2) + 2.8 + 23.6;
  gan(quangTai(luoi, truong, 50, 10), tay, tay * 0.03, 'vòng vách');
});

test('quãng ngắn nhất trên map dự phòng khớp bảng 6.1 của gd-world, sai dưới 5%', () => {
  const solids = [{ shape: 'box', x: -23, z: 36, w: 34, d: 24, rotDeg: 0 }];
  const kho = themBanLat(data).ChunkDefinition;
  for (const o of data.FallbackLayout.Cells) {
    const chunk = kho.find((c) => c.ChunkDefinitionID === o.ChunkID);
    for (const v of chunk.Obstacles) {
      const x = o.GridPosition[0] * 40 + v.Center[0];
      const z = o.GridPosition[1] * 24 + v.Center[1];
      solids.push(v.Shape === 'Circle' ? { shape: 'circle', x, z, r: v.Radius } : { shape: 'box', x, z, w: v.Size[0], d: v.Size[1], rotDeg: v.RotationDeg });
    }
  }
  const luoi = taoLuoi({ solids, minX: -6, maxX: 240, minZ: 0, maxZ: 96 });
  const cuaKhi = truongKhoangCach(luoi, (x, z) => x ** 2 + (z - 36) ** 2 <= 0.25);
  for (const [x, z, bang] of [[100, 52.9, 105], [209, 32, 211], [206.5, 57, 224], [80, 36, 80], [160, 36, 161], [238, 36, 240]]) {
    gan(quangTai(luoi, cuaKhi, x, z), bang, bang * 0.05, `tới (${x}, ${z})`);
  }
});

// HUD và bản đồ: phần tính của src/tools.
import { taoSuong, moSuong, daMo, bienBanDo, vatCanLon, khungBanDo, KHUNG_TRANH, mauBanDo, vatTrenBanDo, xoayBanDo, TRON_MAP, giuTrongMap, phongQuanh, phongNay, diaDanhMoi, xepNhan, mucOxy, doNhay, moHinhHud, thuocDo,
  bienCanh, vatBanDo, docMapChon, cuaTheoPhim } from '../src/tools/logic.mjs';
import { readFileSync } from 'node:fs';
import { gan as near } from './khung.mjs';
import { veWorldMap } from '../src/tools/ve.mjs';

const BIEN = bienBanDo(data.MapBounds);

test('bản đồ: phủ từ Corridor tới hết Shatterline, tâm [121, 48], sương mở bán kính 10 u', () => {
  assert.deepEqual(BIEN, { minX: -6, maxX: 248, minZ: 0, maxZ: 96 });
  const s = taoSuong(BIEN);
  const moi = moSuong(s, 40, 36, 10);
  assert.ok(Math.abs(moi.length - Math.PI * 100) < 25, `${moi.length} ô`);
  assert.ok(daMo(s, 48, 36) && !daMo(s, 52, 36) && !daMo(s, 100, 36));
  assert.equal(moSuong(s, 40, 36, 10).length, 0);
});

test('bản đồ: chỉ vẽ vật cản dài từ 3 u, không vẽ tường tàng hình', () => {
  const vat = [{ id: 'to', shape: 'box', w: 1, d: 3 }, { id: 'nho', shape: 'box', w: 2.9, d: 2 }, { id: 'tron', shape: 'circle', r: 1.5 },
    { id: 'soi', shape: 'circle', r: 1.4 }, { id: 'an', shape: 'box', w: 90, d: 4, kind: 'Invisible' }];
  assert.deepEqual(vatCanLon(vat, 3).map((v) => v.id), ['to', 'tron']);
});

test('bản đồ: cỡ, chỗ đặt, tỷ lệ, độ đục và màu lấy từ MapDisplay, MapDisplayElement', () => {
  const g = gia();
  assert.deepEqual(khungBanDo(g.ctx, 'minimap'), { x: 1524, y: 54, w: 300, h: 212, tiLe: [5.3, 3.75], doDuc: 1, coNhoNhat: 3 });
  // Đang đánh Scrapmaw thì Minimap còn nửa cỡ, vẫn sát lề phải.
  assert.deepEqual(khungBanDo({ ...g.ctx, boss: { state: 'p2' } }, 'minimap'), { x: 1674, y: 54, w: 150, h: 106, tiLe: [2.65, 1.875], doDuc: 1, coNhoNhat: 3 });
  assert.deepEqual(khungBanDo(g.ctx, 'world_map'), { x: 230, y: 151, w: 1280, h: 900, tiLe: [3.32, 2.35], doDuc: 0.97, coNhoNhat: 3 });
  assert.equal(mauBanDo(g.ctx, 'Obstacle'), '#8A8A9A');
  assert.equal(mauBanDo(g.ctx, 'CinderEntrance'), '#B478FF');
  // Cả vùng bản đồ nằm lọt trong khung World Map.
  const k = khungBanDo(g.ctx, 'world_map');
  for (const [x, z] of [[-6, 0], [248, 0], [248, 96], [-6, 96]]) {
    const d = xoayBanDo(x - 121, z - 48, k.tiLe);
    assert.ok(Math.abs(d.x) <= k.w / 2 && Math.abs(d.y) <= k.h / 2, `góc ${x}, ${z} lọt ngoài`);
  }
});

test('bản đồ LOCKED: đúng danh sách MapDisplayElement, không node, Driftlife, hazard, cache, chunk', () => {
  const g = gia({ nodes: [{ id: 'n', x: 1, z: 36 }], creatures: [{ x: 2, z: 36 }], hazards: [{ id: 'h', type: 'H01', x: 3, z: 36 }],
    landmarks: [{ id: 'LM-AIRLOCK', type: 'Station', x: 0, z: 36 }, { id: 'LM-MOORING', type: 'Station', x: 20, z: 36 }, { id: 'LM-CINDER', type: 'Story', x: 100, z: 56 }],
    beacons: [{ id: 'b', x: 129, z: 64, known: false }] });
  Object.assign(g.ctx.map, { caches: [{ id: 'c', x: 4, z: 36 }], chunks: [{ id: 'G-M01' }], markers: [{ id: 'm' }],
    corridor: { minX: -6, maxX: 0, minZ: 0, maxZ: 72 } });
  const loai = () => vatTrenBanDo(g.ctx).map((v) => v.loai);
  // Cửa Cinder và Ember Mooring hiện từ đầu chuyến, Beacon chỉ sau khi đã thấy.
  assert.deepEqual(loai(), ['RecoveryCorridor', 'ZoneBounds', 'EmberMooring', 'CinderEntrance', 'Player']);
  g.ctx.map.beacons[0].known = true;
  assert.deepEqual(loai(), ['RecoveryCorridor', 'ZoneBounds', 'EmberMooring', 'CinderEntrance', 'RecallBeacon', 'Player']);
  const coTrongBang = data.MapDisplayElement.map((e) => e.MapDisplayElementID);
  for (const l of loai()) assert.ok(coTrongBang.includes(l), l);
});

test('bản đồ cùng hướng màn chơi: +X lên phải, +Z lên trái, theo tỷ lệ ngang dọc', () => {
  assert.deepEqual(xoayBanDo(10, 0, [5.3, 3.75]), { x: 53, y: -37.5 });
  assert.deepEqual(xoayBanDo(0, 10, [5.3, 3.75]), { x: -53, y: -37.5 });
});

test('HUD LOCKED: chỉ có các mục này, không quãng hay hướng về', () => {
  const g = gia({ nodes: [{ id: 'n', contentId: 'SLV-102', holdSeconds: 4.5 }] });
  Object.assign(g.ctx.player, { oxygen: 80.4, oxygenMax: 330, bottles: 2, prompt: { type: 'node', targetId: 'n' }, hold: null });
  g.ctx.trip.cargoKg = 2.4;
  const h = moHinhHud(g.ctx);
  assert.deepEqual(Object.keys(h).sort(), ['binh', 'buong', 'giu', 'ketThuc', 'kg', 'kgMax', 'muc', 'nhac', 'oxy', 'oxyMax', 'thieuDash']);
  assert.deepEqual([h.oxy, h.muc, h.nhac, h.kgMax, h.thieuDash], [81, 25, 'Giữ E  Khai thác', 30, false]);
});

test('cảnh báo Oxy: mốc 50, 25, 10 và nhịp nháy theo GreyboxRules', () => {
  const P = dungBang(data).so;
  assert.deepEqual([P['GreyboxRules.OxyCriticalBeepSeconds'], P['GreyboxRules.OxyEmergencyBeepSeconds']], [1.5, 0.7]);
  assert.deepEqual([200, 165, 164, 82.5, 34, 33, 0].map((v) => mucOxy(v, 330, P)), [0, 50, 50, 25, 25, 10, 10]);
  assert.ok(doNhay(50, 0, P) === 1 && doNhay(50, 5, P) === 0);
  assert.ok(doNhay(25, 0, P) === 1 && doNhay(25, 1, P) === 0 && doNhay(25, 1.5, P) === 1);
  assert.ok(doNhay(10, 0.7, P) > 0.99);
});

test('Dash thiếu Oxy: còn đúng 4 thì HUD báo, còn hơn 4 hoặc đang hồi thì không', () => {
  const g = gia();
  Object.assign(g.ctx.player, { dashing: false, dashCooldown: 0, oxygen: 5 });
  g.ctx.input.dash = true;
  g.buoc();
  assert.equal(moHinhHud(g.ctx).thieuDash, false);
  g.ctx.player.oxygen = 4;
  g.ctx.player.dashCooldown = 0.5;
  g.buoc();
  assert.equal(moHinhHud(g.ctx).thieuDash, false);
  g.ctx.player.dashCooldown = 0;
  g.buoc();
  assert.equal(moHinhHud(g.ctx).thieuDash, true);
  g.ctx.input.dash = false;
  g.dung(49);
  assert.equal(moHinhHud(g.ctx).thieuDash, true);
  g.dung(1);
  assert.equal(moHinhHud(g.ctx).thieuDash, false);
});

test('thước đo ra u và giây ở 6 u/s', () => {
  assert.equal(thuocDo({ x: 0, z: 36 }, { x: 40, z: 36 }, 6), '40,0 u, 6,7 giây');
});

// Bảng mới của greybox-map.json.
test('params: từng bảng trong JSON được nạp, mỗi bảng một số', () => {
  const { so } = dungBang(data);
  const mong = {
    'GreyboxRules.StartOxygenConsumableCount': 0,
    'GreyboxRules.CorridorPromptRequiresExit': true,
    'Camera.Size': 5,
    'GreyboxShape.Player.Radius': 0.4,
    'CreatureToken.DL-G05.DetectionRadius': 7,
    'MapDisplay.minimap.ViewRadius': 20,
    'MapDisplay.world_map.BackgroundOpacity': 0.97,
    'OxygenConsumable.RestoreAmount': 40,
    'CargoStats.CapacityKg': 30,
    'InventoryRules.PickupInteractionRadius': 1.5,
    'Shadow.OffsetPerHeight': 0.16,
    'ShadowVisualProfile.SizeFloor': 0.5,
    'HazardMotion.H01.PushDuration': 0,
  };
  for (const [k, v] of Object.entries(mong)) assert.equal(so[k], v, k);
  assert.equal(so['ShadowVisualProfile.OffsetPerHeight'], undefined, 'một số chỉ có một khóa');
  // MapDisplayElement chỉ có chữ và màu: đọc từ data (test bản đồ ở trên).
  assert.ok(data.MapDisplayElement.every((e) => Object.values(e).every((v) => typeof v !== 'number')));
});

test('params: SO_THEM không lặp số JSON đã có, bảng lạ thì bỏ qua', () => {
  const chiJson = dungBang({ ...data, BangLaCuaGdWorld: [{ X: 1 }] }).so;
  for (const k of Object.keys(params.SO_THEM)) assert.match(k, /^(Playtest|Night)\./, k);
  assert.equal(chiJson['BangLaCuaGdWorld.X'], undefined);
});

test('params: luật GreyboxRules code chưa đọc và số không có tác dụng thì khóa, ghi rõ lý do', () => {
  const ctx = { data, events: busGia(), tick: 0 };
  params.init(ctx);
  const luat = Object.keys(ctx.params).filter((k) => k.startsWith('GreyboxRules.'));
  const chinhDuoc = luat.filter((k) => !ctx.debug.paramLocked.has(k)).map((k) => k.split('.')[1]).sort();
  assert.deepEqual(chinhDuoc, ['CorridorPromptRequiresExit', 'OxyCriticalBeepSeconds', 'OxyEmergencyBeepSeconds',
    'StartOxygenConsumableCount', 'StartOxygenConsumableMax', 'StartOxygenConsumableMin']);
  assert.ok(luat.length > chinhDuoc.length, 'không có luật nào bị khóa');
  assert.equal(datSo(ctx, 'GreyboxRules.HoldCompletesBeforeHit', false), false);
  assert.equal(params.ghiChuKhoa(ctx, 'GreyboxRules.HoldCompletesBeforeHit'), 'luật đã chốt, chỉ xem');
  for (const [khoa, lyDo] of [['GreyboxShape.Player.Radius', 'chỉnh ở PlayerExtra.BodyRadius'], ['GreyboxShape.Node.Collides', 'chỉ xem'],
    ['CreatureToken.DL-G01.GroupMin', 'map đọc từ JSON, chỉ xem'], ['CreatureToken.DL-G01.GroupMax', 'map đọc từ JSON, chỉ xem']]) {
    assert.ok(khoa in ctx.params, `thiếu khóa ${khoa}`);
    const cu = ctx.params[khoa];
    assert.equal(datSo(ctx, khoa, typeof cu === 'boolean' ? !cu : cu + 1), false, `${khoa} vẫn sửa được`);
    assert.equal(params.ghiChuKhoa(ctx, khoa), lyDo);
  }
  for (const khoa of ['ShadowVisualProfile.SizeFloor', 'GreyboxShape.Creature.Radius', 'GreyboxShape.Player.Height', 'CreatureToken.DL-G01.ScatterRadius']) {
    assert.ok(khoa in ctx.params, `thiếu khóa ${khoa}`);
    assert.equal(params.ghiChuKhoa(ctx, khoa), '', khoa);
  }
  assert.equal(params.ghiChuKhoa(ctx, 'Shadow.OffsetPerHeight'), '');
  assert.equal(params.ghiChuKhoa(ctx, 'Camera.Size'), '');
});

test('params: số bình đầu chuyến chỉ nhận 0, 1, 2', () => {
  const ctx = { data, events: busGia(), tick: 0 };
  params.init(ctx);
  const k = 'GreyboxRules.StartOxygenConsumableCount';
  for (const v of [3, -1, 1.5]) assert.equal(datSo(ctx, k, v), false, String(v));
  assert.equal(datSo(ctx, k, 2), true);
});

test('số đo: startBottles là số bình lúc bắt đầu chuyến', () => {
  const g = gia();
  g.ctx.player.bottles = 2;
  g.toi(3);
  g.ctx.player.bottles = 1;
  g.toi(6);
  assert.equal(g.ket().startBottles, 2);
});

test('số đo: luồng H03 không tính là trúng đòn', () => {
  const g = gia({ hazards: [{ id: 'gio', type: 'H03', pushMode: 'flow', x: 20, z: 36, startX: 14, startZ: 36, endX: 26, endZ: 36, width: 3 }] });
  g.toi(20);
  g.ctx.events.emit('hazard:hit', { id: 'gio', oxyLoss: 0 });
  g.toi(40);
  const f = g.ket();
  assert.deepEqual(f.hazardHits, []);
  assert.deepEqual(f.hazardPasses, [{ id: 'gio', passes: 1, hits: 0 }]);
});

test('số đo: đòn phát đúng bước thoát thì không ghi, đòn trước đó vẫn ghi', () => {
  const g = gia({ hazards: [{ id: 'cap', type: 'H02', x: 5, z: 36, startX: 5, startZ: 30, endX: 5, endZ: 42, width: 0.5 }] });
  g.toi(5);
  g.ctx.events.emit('hazard:hit', { id: 'cap', oxyLoss: 12 });
  g.toi(6);
  g.ctx.tick++; // bước thoát: hazard phát trước, rồi player kết thúc chuyến
  g.ctx.events.emit('hazard:hit', { id: 'cap', oxyLoss: 12 });
  g.ctx.tick--;
  const f = g.ket();
  assert.equal(f.hazardHits.length, 1);
});

test('World Map: phép chiếu khớp tranh map của Art, vẽ được khi tranh chưa nạp', () => {
  const v = JSON.parse(readFileSync(new URL('../anh/ui/tranh/map-vung.json', import.meta.url), 'utf8'));
  const K = KHUNG_TRANH;
  assert.deepEqual([K.x, K.y, K.w, K.h], v.man);
  const co = v.co[0] / v.man[2];
  for (const [x, z] of [[0, 36], [100, 56], [470, -100], [240, 190]]) {
    const d = xoayBanDo(x - K.tam.x, z - K.tam.z, K.tiLe);
    const q = v.u_sang_px;
    near(K.w / 2 + d.x, (q.a * x + q.c * z + q.e) / co, 0.5);
    near(K.h / 2 + d.y, (q.b * x + q.d * z + q.f) / co, 0.5);
  }
  const g = gia();
  g.ctx.map.corridor = { minX: -6, maxX: 0, minZ: 0, maxZ: 72 };
  const chu = [];
  const ve = new Proxy({ fillText: (t) => chu.push(t) }, { get: (o, k) => (k in o ? o[k] : () => {}), set: () => true });
  veWorldMap(ve, g.ctx, { suong: { minX: -6, minZ: 0, rongU: 174, sauU: 72 }, anh: {}, anhVat: { world_map: { mo: {} } }, doPhanGiai: 8 });
  assert.ok(chu.includes('Ember Anchorage'));
});

test('World Map phóng: chỗ dưới con trỏ đứng yên, 1 tới 4 lần, không hở mép, đổi êm 0,15 giây (GD-124)', () => {
  const k = KHUNG_TRANH;
  const tren = (p, x, y) => [(x - k.x - p.x) / p.ti, (y - k.y - p.y) / p.ti]; // chỗ trên bản đồ dưới điểm (x, y) của màn
  const [cx, cy] = [900, 400];
  let p = TRON_MAP;
  for (let i = 0; i < 12; i++) {
    const cu = tren(p, cx, cy);
    p = phongQuanh(p, k, 1.25, cx, cy);
    tren(p, cx, cy).forEach((v, j) => near(v, cu[j], 1e-6));
  }
  assert.equal(p.ti, 4);
  assert.deepEqual(phongQuanh(p, k, 0), TRON_MAP, 'phím 0 về trọn bản đồ');
  assert.deepEqual(giuTrongMap({ ti: 2, x: 500, y: -5000 }, k), { ti: 2, x: 0, y: -k.h }, 'kéo quá thì dừng ở mép');
  const o = { tu: TRON_MAP, dich: p, luc: 10 };
  assert.deepEqual(phongNay(o, 10), TRON_MAP);
  assert.ok(phongNay(o, 10.07).ti > 1 && phongNay(o, 10.07).ti < 4);
  assert.deepEqual(phongNay(o, 10.15), p);
  assert.deepEqual(phongNay(undefined, 10), TRON_MAP);
});

// Mốc 2 và 3: đổi cảnh, chọn map.
const cinder = (them = {}) => ({ scene: 'cinder', corridor: null, bounds: { minX: -1, maxX: 64, minZ: 0, maxZ: 24 },
  solids: [], nodes: [], creatures: [], beacons: [], doors: [], portals: [], landmarks: [], ...them });

// Đổi cảnh như Dev 3 và Dev 2 làm: đổi ctx.map, phát scene:changed, đặt người vào chỗ mới, đứng yên một bước.
function doiCanh(g, map, x, z) {
  const to = map.scene;
  g.ctx.map = map;
  g.ctx.events.emit('scene:changed', { from: to === 'cinder' ? 'wake' : 'cinder', to, x, z, facingDeg: 0 });
  Object.assign(g.ctx.player, { x, z });
  g.buoc();
}

test('số đo: đổi cảnh ghi vào sceneChanges, không cộng quãng nhảy, Cinder không tính vào dải và quãng trống', () => {
  const g = gia();
  const ngoai = Object.assign(g.ctx.map, { scene: 'wake' });
  g.toi(12);
  doiCanh(g, cinder(), 1.5, 6);
  g.toi(13.5);
  g.dung(1500);
  doiCanh(g, ngoai, 100, 52.9);
  g.toi(106);
  const f = g.ket();
  assert.deepEqual(f.sceneChanges.map((s) => s.to), ['cinder', 'wake']);
  assert.ok(f.sceneChanges[0].t < f.sceneChanges[1].t);
  gan(f.distanceU, 12 + 12 + 6, 0.01, 'quãng bay, không kể hai lần nhảy');
  gan(f.zoneSeconds.Near, 2, 0.05, 'chỉ tính đoạn map ngoài x dưới 40');
  gan(f.zoneSeconds.Mid, 1, 0.05, 'đoạn x 100 tới 106');
  assert.ok(f.longestEmptySec < 5, `quãng trống ${f.longestEmptySec}, đứng 30 giây trong Cinder không được tính`);
});

test('số đo: map, seed, layoutHash ghi lúc bắt đầu chuyến, không theo ctx.map lúc kết thúc', () => {
  const g = gia();
  Object.assign(g.ctx.map, { scene: 'wake', seed: 7, layoutHash: 'aaaa', layoutVersion: 2 });
  g.toi(3);
  g.ctx.map = cinder({ seed: null, layoutHash: 'bbbb' });
  const f = g.ket();
  assert.deepEqual([f.seed, f.layoutHash, f.inputs.map], [7, 'aaaa', { layout: 'seed', seed: 7 }]);
});

test('số đo: bắt đầu trong Cinder thì ghi layout cinder và tính chuyến ngay', () => {
  const g = gia();
  g.ctx.map = cinder({ seed: null });
  Object.assign(g.ctx.player, { x: 0.2, z: 6 });
  g.buoc();
  g.dung(50);
  const f = g.ket();
  assert.deepEqual([f.seed, f.inputs.map.layout], [null, 'cinder']);
  assert.ok(f.durationSec > 0.9, 'x nhỏ trong Cinder không phải Corridor');
});

test('số đo: cửa mở trước bước đầu của chuyến vẫn vào lệnh để phát lại', () => {
  const g = gia();
  g.ctx.events.emit('door:open', { id: 'D1' });
  g.toi(3);
  const lenh = g.ket().inputs.commands;
  assert.deepEqual(lenh.map((l) => [l.name, l.data.id, l.tick]), [['door:open', 'D1', 0]]);
});

test('chọn map: đọc ?map=, seed ghép map tách khỏi ?seed=', () => {
  assert.deepEqual(docMapChon('?map=cinder'), { layout: 'cinder', seed: null });
  assert.deepEqual(docMapChon('?seed=3&map=seed:7'), { layout: 'seed', seed: 7 });
  assert.deepEqual(docMapChon('?map=fallback'), { layout: 'fallback', seed: null });
  for (const sai of ['', '?seed=7', '?map=seed', '?map=seed:-1', '?map=seed:4294967296', '?map=abc']) assert.equal(docMapChon(sai), null, sai);
});

test('phím cửa: chỉ trong Cinder, đúng testKey, cửa còn đóng', () => {
  const doors = [{ id: 'D1', testKey: '1', open: false }, { id: 'D2', testKey: '2', open: true }];
  assert.equal(cuaTheoPhim(cinder({ doors }), 1).id, 'D1');
  assert.equal(cuaTheoPhim(cinder({ doors }), 2), null);
  assert.equal(cuaTheoPhim({ scene: 'wake', doors }, 1), null);
});

test('bản đồ Cinder: vẽ đủ vách kể cả mẩu 2 u và cửa đóng, không vẽ Corridor, dải, mốc ngoài', () => {
  const tuong = { id: 'w', shape: 'box', w: 0.4, d: 2, kind: 'CinderWall' };
  const loi = { id: 'c', shape: 'circle', r: 1, kind: 'CinderProp' };
  const doors = [{ id: 'D1', shape: 'box', w: 6, d: 0.4, open: false }, { id: 'D2', shape: 'box', w: 0.4, d: 6, open: true }];
  assert.deepEqual(vatBanDo(cinder({ solids: [tuong, loi], doors }), 3).map((v) => v.id), ['w', 'D1']);
  const g = gia({ landmarks: [{ id: 'LM-MOORING', x: 1, z: 1 }] });
  g.ctx.map = cinder({ landmarks: g.ctx.map.landmarks, beacons: [{ id: 'B1', x: 4, z: 4, known: true }, { id: 'B2', x: 60, z: 4, known: false }] });
  assert.deepEqual(vatTrenBanDo(g.ctx).map((v) => v.loai), ['RecallBeacon', 'Player']);
  assert.deepEqual(bienCanh(g.ctx), { minX: -2, maxX: 65, minZ: -1, maxZ: 25 });
});

test('HUD: nhắc cổng và buồng, báo Beacon chưa bật, cửa đóng, buồng đang kéo', () => {
  const g = gia();
  g.ctx.map = cinder({ portals: [{ id: 'cinder-exit', to: 'wake' }], beacons: [{ id: 'B2', x: 60, z: 4, active: false }],
    doors: [{ id: 'D1', x: 30, z: 12, w: 6, d: 0.4, rotDeg: 0, open: false, testKey: '1' }] });
  const p = g.ctx.player;
  const nhac = (prompt) => { p.prompt = prompt; return moHinhHud(g.ctx).nhac; };
  assert.equal(nhac({ type: 'portal', targetId: 'cinder-exit' }), 'Giữ E  Ra ngoài');
  assert.equal(nhac({ type: 'tow', targetId: 'POD-LINH' }), 'Giữ E  Móc dây kéo buồng');
  assert.equal(nhac({ type: 'release', targetId: 'POD-LINH' }), 'E  Thả buồng');
  Object.assign(p, { x: 58, z: 4 });
  assert.equal(nhac(null), 'Beacon chưa bật');
  Object.assign(p, { x: 30, z: 11 });
  assert.equal(nhac(null), 'Cửa đóng (bản thử: phím 1)');
  g.ctx.boss = { state: 'p2' };
  assert.equal(nhac(null), null, 'đang đánh boss thì không nhắc cửa');
  g.ctx.boss = null;
  g.ctx.tow = { attachedId: 'POD-LINH', pods: [{ id: 'POD-INGRID', delivered: true }, { id: 'POD-LINH', delivered: false }] };
  assert.deepEqual(moHinhHud(g.ctx).buong, ['Đang kéo buồng: tốc độ x0,625, Oxy x1,25, không Dash', 'Buồng đã về Bến kéo: 1/2']);
});

test('góc trên màn: 0 là thẳng lên, 90 là sang phải, theo đúng phép chiếu của camera', () => {
  const { gocManHinh } = metrics;
  assert.equal(gocManHinh(0, 0, 10, 10), 0, '+X +Z là thẳng lên');
  assert.equal(gocManHinh(0, 0, 10, -10), 90, '+X -Z là sang phải');
  assert.equal(gocManHinh(0, 0, -10, -10), 180);
  assert.equal(gocManHinh(0, 0, -10, 10), 270, '-X +Z là sang trái');
});

test('phím H: ghi tick, che hay mở, vị trí, góc về trạm, không vào commands', () => {
  const g = gia();
  g.toi(20);
  metrics.ghiHoiHuong(g.ctx, true);
  metrics.ghiHoiHuong(g.ctx, false);
  const f = g.ket();
  assert.deepEqual(f.headingChecks.map((h) => h.covered), [true, false]);
  const h = f.headingChecks[0];
  assert.deepEqual([h.x, h.z, h.scene, h.tick > 0], [20, 36, 'wake', true]);
  // Từ (20, 36) về trạm (0, 36) là đi theo -X: trên màn là xuống trái.
  assert.equal(h.homeDirectionDeg, metrics.gocManHinh(20, 36, 0, 36));
  assert.ok(h.homeDirectionDeg > 180 && h.homeDirectionDeg < 270, String(h.homeDirectionDeg));
  assert.equal(f.inputs.commands.length, 0);
});

test('phím H trong Cinder: góc đúng là về cửa ra', () => {
  const g = gia();
  g.ctx.map = cinder({ portals: [{ id: 'cinder-exit', to: 'wake', minX: -1, maxX: 0.6, minZ: 3, maxZ: 9 }] });
  Object.assign(g.ctx.player, { x: 30, z: 6 });
  g.buoc();
  metrics.ghiHoiHuong(g.ctx, true);
  const h = g.ket().headingChecks[0];
  assert.deepEqual([h.scene, h.homeDirectionDeg], ['cinder', metrics.gocManHinh(30, 6, -0.2, 6)]);
});

test('số đo: map rải theo pha thì inputs.map ghi pha để phát lại đúng', () => {
  const g = gia();
  Object.assign(g.ctx.map, { seed: 9, phase: 'NightExpedition' });
  g.toi(12);
  assert.deepEqual(metrics.xuatChuyen(g.ctx).inputs.map, { layout: 'seed', seed: 9, phase: 'NightExpedition' });
});

test('số đo rìa mở: bay trong dải tự do (trong map.rim.edge, không bị cuốn) không tính là ngoài rìa', () => {
  const g = gia();
  g.ctx.map.rim = { mode: 'open', edge: { minX: -14, maxX: 160, minZ: -8, maxZ: 80 } };
  g.toi(12);
  g.toi(12, 79); // ngoài vùng gốc 7 u, còn trong dải
  const trong = metrics.xuatChuyen(g.ctx);
  assert.deepEqual([trong.zoneSeconds.Rim, trong.rimMaxDistanceU], [0, 0]);
  g.toi(12, 83);
  const ngoai = metrics.xuatChuyen(g.ctx);
  assert.equal(ngoai.rimMaxDistanceU, 3);
  assert.ok(ngoai.zoneSeconds.Rim > 0);
});

test('bản ghi phím: decline nằm ở bit cuối, phát lại ra đúng, bản ghi cũ đọc như trước', () => {
  const g = gia();
  g.toi(12);
  g.ctx.input.decline = true;
  g.toi(13);
  g.ctx.input.decline = false;
  g.toi(14);
  const runs = metrics.xuatChuyen(g.ctx).inputs.runs.map(metrics.giaiInput);
  assert.ok(runs.some((i) => i.decline === true));
  assert.equal(runs.at(-1).decline, false);
  // 63: sáu phím cũ cùng giữ, chưa có bit decline.
  const cu = metrics.giaiInput([1, 0, 0, 0, 0, 0, 63]);
  assert.deepEqual([cu.dash, cu.useOxygenHeld, cu.decline], [true, true, false]);
});

test('địa danh World Map: tới gần mới biết, ngách quên theo chuyến, hẻm và mốc nhớ lại, nhãn không đè nhau', () => {
  const g = gia({ landmarks: [] });
  Object.assign(g.ctx.map, {
    pockets: [{ id: 'P1', name: 'Hốc', note: '', open: false, mouths: [{ x: 50, z: 0 }], rooms: [{ x: 55, z: 0 }] }],
    places: [{ id: 'L1', kind: 'Landmark', name: 'Mốc', note: '', path: [[0, 0], [40, 0]], r: 12 }],
  });
  Object.assign(g.ctx.player, { x: 20, z: 13 });
  const thay = new Set();
  assert.deepEqual(diaDanhMoi(g.ctx, thay), []);
  g.ctx.player.z = 11; // gần giữa đoạn, xa hai đầu
  assert.deepEqual(diaDanhMoi(g.ctx, thay), [{ id: 'L1', giu: true }]);
  Object.assign(g.ctx.player, { x: 58, z: 0 });
  thay.add('L1');
  assert.deepEqual(diaDanhMoi(g.ctx, thay), [{ id: 'P1', giu: false }]);
  const co = (s) => vatTrenBanDo(g.ctx, s).filter((v) => ['Landmark', 'PocketClosed'].includes(v.loai)).map((v) => v.loai);
  assert.deepEqual([co(), co(new Set(['L1', 'P1']))], [[], ['Landmark', 'PocketClosed']]);

  const o = { x: 500, y: 300, w: 200, h: 80, can: true };
  const [a, b, c] = xepNhan([o, o, { ...o, can: false }], [{ x: 500, y: 300, w: 60, h: 60 }], { x: 0, y: 0, w: 1000, h: 600 });
  assert.ok(Math.abs(a.x - b.x) >= 200 || Math.abs(a.y - b.y) >= 80);
  assert.ok(Math.abs(a.y - 300) >= 70 && Math.abs(b.y - 300) >= 70); // tránh cả dấu ở giữa
  assert.equal(c, null); // hết chỗ thì bỏ, trừ nhãn buộc phải hiện
  assert.deepEqual(xepNhan([{ ...o, can: false }, o], [], { x: 0, y: 0, w: 100, h: 100 }), [null, { x: 500, y: 300 }]);
});

test('ảnh bản đồ: mỗi ô chỉ giữ vật chạm ô đó, vật tràn mép map thì cắt theo lưới', async () => {
  const { oCuaVat } = await import('../src/tools/logic.mjs');
  const tron = { shape: 'circle', x: 0.5, z: 0.5, r: 0.4 };
  const dai = { shape: 'box', x: 3, z: 1, w: 2, d: 0.2, rotDeg: 30 };
  const o = oCuaVat([tron, dai], { minX: 0, minZ: 0, nx: 4, nz: 3 });
  assert.deepEqual(o.get(0), [tron]);
  assert.ok([2, 3, 6, 7].every((k) => o.get(k).includes(dai)));
  assert.ok([...o.keys()].every((k) => k >= 0 && k < 12));
});
