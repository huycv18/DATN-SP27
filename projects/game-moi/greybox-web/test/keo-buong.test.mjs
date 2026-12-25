// Station Cinder (Dev 2): kéo buồng, cửa, cổng, Beacon bật tắt, khu. ctx giả dựng từ CinderScene của greybox-map.json.
import { test, assert, gan, docJson, busGia } from './khung.mjs';
import { init, step } from '../src/player/index.mjs';
import { dungBang } from '../src/params/index.mjs';

const DT = 1 / 50;
const data = docJson('../ban-giao/greybox-web/greybox-map.json');
const bang = dungBang(data);
const SO = bang.so ?? bang;
const CS = data.CinderScene;

const vat = (id, c) => (c.Shape === 'Circle'
  ? { id, shape: 'circle', x: c.Center[0], z: c.Center[1], r: c.Radius }
  : { id, shape: 'box', x: c.Center[0], z: c.Center[1], w: c.Size[0], d: c.Size[1], rotDeg: c.RotationDeg });

function canhCinder({ mo = false } = {}) {
  return {
    scene: 'cinder', spawn: { x: CS.PlayerStart[0], z: CS.PlayerStart[1] }, bounds: { minX: -1, maxX: 64, minZ: 0, maxZ: 24 },
    corridor: null, nodes: [], caches: [],
    zones: CS.Zones.map((o) => ({ id: o.ZoneID, minX: o.Min[0], maxX: o.Max[0], minZ: o.Min[1], maxZ: o.Max[1] })),
    solids: [...CS.Walls.map((o) => vat(o.ObstacleID, o)), ...CS.Props.filter((o) => o.Collides).map((o) => vat(o.PropID, o.Collider))],
    doors: CS.Doors.map((o) => ({ ...vat(o.DoorID, o.Collider), open: mo })),
    beacons: CS.Beacons.map((o) => ({ id: o.BeaconID, x: o.Position[0], z: o.Position[1], active: mo || o.BeaconID === 'B1' })),
    props: CS.Props.map((o) => ({ id: o.PropID, type: o.PropType, zoneId: o.ZoneID, x: o.Position[0], z: o.Position[1] })),
    portals: [{
      id: 'exit', to: 'wake', minX: CS.ExitTrigger.Min[0], maxX: CS.ExitTrigger.Max[0],
      minZ: CS.ExitTrigger.Min[1], maxZ: CS.ExitTrigger.Max[1], holdSeconds: data.CinderEntrance[0].ExitHoldSeconds,
    }],
  };
}

function tao(opts) {
  const ctx = { params: { ...SO }, events: busGia(), input: {}, hazards: [], map: canhCinder(opts) };
  init(ctx);
  chay(ctx);
  return ctx;
}
function chay(ctx, n = 1, input = {}) {
  for (let i = 0; i < n; i++) {
    ctx.input = { moveX: 0, moveZ: 0, aimX: 0, aimZ: 0, aimActive: false, ...input, ...(i ? { dash: false, interact: false } : {}) };
    step(ctx, DT);
  }
  return ctx.player;
}
const buong = (ctx, id) => ctx.tow.pods.find((o) => o.id === id);
const toi = (ctx, x, z) => { ctx.events.emit('player:teleport', { x, z }); chay(ctx); };
const huong = (me, x, z) => {
  const len = Math.hypot(x - me.x, z - me.z) || 1;
  return { moveX: (x - me.x) / len, moveZ: (z - me.z) / len };
};
// Bấm E rồi giữ cho đủ thời gian móc.
function moc(ctx, id) {
  const pod = buong(ctx, id);
  toi(ctx, pod.x, pod.z);
  chay(ctx, 1, { interact: true, interactHeld: true });
  chay(ctx, Math.round(SO['TowProfile.AttachDuration'] / DT) - 1, { interactHeld: true });
  assert.equal(ctx.tow.attachedId, id);
  chay(ctx);
}
// Bay qua các điểm cho tới khi buồng được nhận. Trả số bước, không kể lúc móc.
function keoVe(ctx, id, diem) {
  let buoc = 0;
  let k = 0;
  while (!buong(ctx, id).delivered && buoc < 3000) {
    const [x, z] = diem[k];
    if (Math.hypot(x - ctx.player.x, z - ctx.player.z) < 0.5 && k < diem.length - 1) k += 1;
    chay(ctx, 1, huong(ctx.player, ...diem[k]));
    const pod = buong(ctx, id);
    if (!pod.delivered) assert.ok(Math.hypot(pod.x - ctx.player.x, pod.z - ctx.player.z) <= 3 + 1e-6, 'dây dài quá 3 u');
    buoc += 1;
  }
  return buoc;
}

const DUONG = {
  'POD-INGRID': [[11.5, 13.2], [11.5, 10.8], [4, 4]],
  'POD-LINH': [[30, 13.2], [30, 10.8], [8.5, 6], [4, 4]],
};

test('TowReference: thời gian và Oxy kéo hai buồng lệch dưới 15%', () => {
  for (const ref of data.TowReference) {
    const ctx = tao({ mo: true });
    moc(ctx, ref.PropID);
    const oxy0 = ctx.player.oxygen;
    const t = (keoVe(ctx, ref.PropID, DUONG[ref.PropID]) + 1) * DT; // +1: bước đứng yên ngay sau khi móc
    const oxy = oxy0 - ctx.player.oxygen;
    console.log(`            ${ref.PropID}: ${t.toFixed(2)} s (bảng ${ref.Seconds}), ${oxy.toFixed(2)} Oxy (bảng ${ref.Oxy})`);
    assert.ok(buong(ctx, ref.PropID).delivered, 'chưa về tới B1');
    assert.equal(ctx.tow.attachedId, null);
    assert.ok(Math.abs(t / ref.Seconds - 1) < 0.15, `thời gian lệch ${((t / ref.Seconds - 1) * 100).toFixed(1)}%`);
    assert.ok(Math.abs(oxy / ref.Oxy - 1) < 0.15, `Oxy lệch ${((oxy / ref.Oxy - 1) * 100).toFixed(1)}%`);
  }
});

test('đang kéo: tốc độ 3 u/s, hao Oxy 1,25 mỗi giây, không Dash', () => {
  const ctx = tao({ mo: true });
  toi(ctx, 20, 6);
  buong(ctx, 'POD-INGRID').x = 20;
  buong(ctx, 'POD-INGRID').z = 6;
  moc(ctx, 'POD-INGRID');
  chay(ctx, 30, { moveX: 1 });
  gan(ctx.player.vx, 3);
  const oxy = ctx.player.oxygen;
  chay(ctx, 1, { moveX: 1, dash: true });
  gan(oxy - ctx.player.oxygen, 1.25 * DT, 1e-9);
  assert.equal(ctx.player.dashing, false);
  gan(ctx.player.vx, 3);
  assert.equal(ctx.events.log.filter((e) => e.ten === 'player:dash').length, 0);
});

test('móc xong giữa lúc đang Dash thì dứt cú Dash', () => {
  const ctx = tao({ mo: true });
  const pod = buong(ctx, 'POD-INGRID');
  Object.assign(pod, { x: 20, z: 6 });
  toi(ctx, 19, 6);
  chay(ctx, 16, { interactHeld: true });
  chay(ctx, 4, { interactHeld: true, moveX: 1, dash: true });
  assert.equal(ctx.tow.attachedId, 'POD-INGRID');
  assert.equal(ctx.player.dashing, false);
  assert.ok(ctx.player.vx <= 3 + 1e-9, `vx = ${ctx.player.vx}`);
});

test('bấm E giữa đường thì buồng nằm lại, giữ E luôn không tự móc lại, nhả rồi giữ thì móc được', () => {
  const ctx = tao({ mo: true });
  moc(ctx, 'POD-INGRID');
  chay(ctx, 60, { moveX: -1 });
  chay(ctx, 30);
  assert.equal(ctx.player.prompt.type, 'release');
  chay(ctx, 1, { interact: true, interactHeld: true });
  assert.equal(ctx.tow.attachedId, null);
  const pod = { ...buong(ctx, 'POD-INGRID') };
  toi(ctx, pod.x + 0.5, pod.z);
  chay(ctx, 60, { interactHeld: true });
  assert.equal(ctx.tow.attachedId, 'POD-INGRID', 'đã nhả E khi đi tới nên giữ lại là móc');
  chay(ctx);
  chay(ctx, 1, { interact: true, interactHeld: true });
  chay(ctx, 100, { interactHeld: true });
  assert.equal(ctx.tow.attachedId, null, 'vẫn giữ E sau khi thả thì không móc lại');
  chay(ctx, 50, { moveZ: -1 });
  const sau = buong(ctx, 'POD-INGRID');
  gan(sau.x, pod.x, 0.5);
  gan(sau.z, pod.z, 0.5);
});

test('trúng đòn khi đang kéo vẫn giữ dây, đang choáng thì không thả được', () => {
  const ctx = tao({ mo: true });
  moc(ctx, 'POD-INGRID');
  ctx.events.emit('hazard:hit', { id: 'h', pushMode: 'hit', oxyLoss: 12, pushX: 0, pushZ: 0, stunTime: 0.5 });
  chay(ctx);
  assert.equal(ctx.tow.attachedId, 'POD-INGRID');
  chay(ctx, 1, { interact: true });
  assert.equal(ctx.tow.attachedId, 'POD-INGRID');
  chay(ctx, 30);
  chay(ctx, 1, { interact: true });
  assert.equal(ctx.tow.attachedId, null);
});

test('buồng đã về thì không móc lại được', () => {
  const ctx = tao({ mo: true });
  moc(ctx, 'POD-INGRID');
  keoVe(ctx, 'POD-INGRID', DUONG['POD-INGRID']);
  const pod = buong(ctx, 'POD-INGRID');
  toi(ctx, pod.x, pod.z);
  assert.notEqual(ctx.player.prompt?.type, 'tow');
  chay(ctx, 60, { interactHeld: true });
  assert.equal(ctx.tow.attachedId, null);
});

test('đang kéo đứng ở cửa ra thì E là thả, không mở cổng', () => {
  const ctx = tao({ mo: true });
  Object.assign(buong(ctx, 'POD-INGRID'), { x: 1, z: 6 });
  Object.assign(ctx.map.beacons[0], { x: 40, z: 6 }); // dời điểm nhận để buồng không tự xong
  moc(ctx, 'POD-INGRID');
  toi(ctx, 0, 6);
  assert.equal(ctx.tow.attachedId, null, 'công cụ dịch chuyển thì thả');
  Object.assign(buong(ctx, 'POD-INGRID'), { x: 0.5, z: 6 });
  chay(ctx);
  assert.equal(ctx.player.prompt.type, 'portal', 'cổng đứng trước buồng');
  ctx.tow.attachedId = 'POD-INGRID';
  chay(ctx, 1, { interact: true, interactHeld: true });
  chay(ctx, 100, { interactHeld: true });
  assert.equal(ctx.tow.attachedId, null);
  assert.equal(ctx.events.log.filter((e) => e.ten === 'scene:request').length, 0);
});

test('đang kéo vẫn Recall được, thoát thì buồng nằm lại; làm lại thì buồng về chỗ cũ', () => {
  const ctx = tao({ mo: true });
  Object.assign(buong(ctx, 'POD-INGRID'), { x: 34, z: 4.5 });
  moc(ctx, 'POD-INGRID'); // đứng ngay B3
  chay(ctx, 250, { recallHeld: true });
  assert.equal(ctx.trip.exitKind, 'beacon');
  assert.equal(ctx.tow.attachedId, null);
  assert.equal(buong(ctx, 'POD-INGRID').delivered, false);
  ctx.events.emit('trip:reset', {});
  gan(buong(ctx, 'POD-INGRID').x, 16);
  gan(buong(ctx, 'POD-INGRID').z, 15);
});

test('ra ngoài rồi vào lại, buồng vẫn ở chỗ đã để', () => {
  const ctx = tao({ mo: true });
  moc(ctx, 'POD-INGRID');
  chay(ctx, 60, { moveX: -1 });
  chay(ctx, 1, { interact: true });
  const cho = { ...buong(ctx, 'POD-INGRID') };
  const trong = ctx.map;
  ctx.map = { ...trong, scene: 'wake', props: [], portals: [], beacons: [], solids: [], doors: [], zones: [] };
  ctx.events.emit('scene:changed', { from: 'cinder', to: 'wake', x: 30, z: 6, facingDeg: 270 });
  toi(ctx, cho.x, cho.z);
  chay(ctx, 60, { interactHeld: true });
  assert.equal(ctx.tow.attachedId, null, 'cảnh ngoài không có buồng');
  ctx.map = trong;
  ctx.events.emit('scene:changed', { from: 'wake', to: 'cinder', x: 2, z: 6, facingDeg: 0 });
  assert.deepEqual(buong(ctx, 'POD-INGRID'), cho);
  assert.equal(ctx.tow.pods.length, 2);
});

// Số giả ngẫu nhiên có hạt giống, để lần nào cũng ra cùng chuỗi.
const rng = (hat) => () => {
  hat = (hat * 1664525 + 1013904223) >>> 0;
  return hat / 4294967296;
};

test('cửa đóng: Dash 15 u/s từ hai phía không lọt, cửa mở thì qua', () => {
  const r = rng(7);
  for (const cua of CS.Doors) {
    const [cx, cz] = cua.Collider.Center;
    const [w, d] = cua.Collider.Size;
    const ngang = w > d; // cửa nằm dọc trục x thì băng qua theo z
    for (const mo of [false, true]) {
      const ctx = tao();
      for (const o of ctx.map.doors) o.open = mo;
      let qua = 0;
      for (let i = 0; i < 100; i++) {
        const phia = i % 2 ? 1 : -1;
        const lech = (r() - 0.5) * ((ngang ? w : d) - 1.6);
        const x = ngang ? cx + lech : cx + phia * (0.7 + r() * 1.5);
        const z = ngang ? cz + phia * (0.7 + r() * 1.5) : cz + lech;
        chay(ctx, 70); // hết hồi Dash
        toi(ctx, x, z);
        ctx.player.oxygen = 330;
        const goc = (r() - 0.5) * 0.6;
        const [ux, uz] = ngang ? [Math.sin(goc), -phia * Math.cos(goc)] : [-phia * Math.cos(goc), Math.sin(goc)];
        let daQua = false;
        for (let k = 0; k < 25; k++) {
          chay(ctx, 1, { moveX: ux, moveZ: uz, dash: k === 0 });
          if (((ngang ? ctx.player.z - cz : ctx.player.x - cx) * phia) < 0) daQua = true;
        }
        if (daQua) qua += 1;
      }
      if (mo) assert.ok(qua > 90, `${cua.DoorID} mở mà chỉ qua ${qua}/100`);
      else assert.equal(qua, 0, `${cua.DoorID} đóng mà lọt ${qua}/100`);
    }
  }
});

test('chưa mở cửa nào: bay loạn 200 lượt chỉ tới C1, C2, C3', () => {
  const r = rng(11);
  const toiKhu = new Set();
  for (let luot = 0; luot < 200; luot++) {
    const ctx = tao();
    toi(ctx, [2, 20, 38, 12][luot % 4], [6, 6, 6, 18][luot % 4]);
    let phim = { moveX: 1, moveZ: 0 };
    for (let i = 0; i < 400; i++) {
      if (i % 20 === 0) {
        const a = r() * Math.PI * 2;
        phim = { moveX: Math.cos(a), moveZ: Math.sin(a) };
      }
      const me = chay(ctx, 1, { ...phim, dash: i % 70 === 0 });
      const khu = ctx.map.zones.find((o) => me.x >= o.minX && me.x < o.maxX && me.z >= o.minZ && me.z < o.maxZ);
      if (khu) toiKhu.add(khu.id);
      assert.ok(me.x <= 40 || me.z >= 12, `lọt D2 tới x = ${me.x}`);
    }
  }
  assert.deepEqual([...toiKhu].sort(), ['C1', 'C2', 'C3']);
});

// Dev 3 giả: nghe scene:request thì đổi map rồi phát scene:changed ngay.
function noiCong(ctx) {
  const ngoai = {
    scene: 'wake', spawn: { x: 10, z: 10 }, bounds: { minX: 0, maxX: 200, minZ: 0, maxZ: 72 }, corridor: { minX: -6, maxX: 0, minZ: 0, maxZ: 72 },
    zones: [{ id: 'Mid', minX: 60, maxX: 140 }], solids: [], doors: [], beacons: [], caches: [], nodes: [], props: [], portals: [],
  };
  const ve = data.CinderEntrance[0];
  ctx.events.on('scene:request', ({ to }) => {
    ctx.map = ngoai;
    ctx.events.emit('scene:changed', { from: 'cinder', to, x: ve.ReturnPosition[0], z: ve.ReturnPosition[1], facingDeg: ve.ReturnFacingDeg });
  });
}
const su = (ctx, ten) => ctx.events.log.filter((e) => e.ten === ten);

test('cổng: giữ E 1 giây thì đổi cảnh, đứng yên đúng chỗ, giữ Oxy, kg và chuyến', () => {
  const ctx = tao();
  noiCong(ctx);
  toi(ctx, 0.2, 6);
  assert.equal(ctx.player.prompt.type, 'portal');
  ctx.player.oxygen = 200;
  ctx.trip.cargoKg = 2.4;
  chay(ctx, 49, { interactHeld: true });
  assert.equal(ctx.player.hold.type, 'portal');
  assert.equal(su(ctx, 'scene:request').length, 0);
  chay(ctx, 1, { interactHeld: true });
  assert.deepEqual(su(ctx, 'scene:request')[0].data, { to: 'wake' });
  const me = ctx.player;
  gan(me.x, 100);
  gan(me.z, 52.9);
  gan(me.vx, 0);
  gan(me.vz, 0);
  gan(me.faceZ, -1);
  assert.equal(me.hold, null);
  gan(me.oxygen, 200 - 50 * DT, 1e-6);
  assert.equal(ctx.trip.state, 'flying');
  assert.equal(ctx.trip.cargoKg, 2.4);
  chay(ctx, 5, { interactHeld: true });
  assert.equal(su(ctx, 'zone:enter').at(-1).data.id, 'Mid');
  assert.equal(su(ctx, 'corridor:enter').length + su(ctx, 'corridor:exit').length, 0);
  assert.equal(su(ctx, 'trip:start').length, 1);
});

test('cổng: thả E hoặc ra khỏi vùng trước 1 giây thì làm lại', () => {
  const ctx = tao();
  noiCong(ctx);
  toi(ctx, 0.2, 6);
  chay(ctx, 40, { interactHeld: true });
  chay(ctx);
  chay(ctx, 30, { interactHeld: true });
  assert.equal(su(ctx, 'scene:request').length, 0);
  chay(ctx, 1, { interactHeld: true, moveX: 1 });
  chay(ctx, 20, { interactHeld: true, moveX: 1 });
  assert.equal(ctx.player.hold, null);
  assert.equal(su(ctx, 'scene:request').length, 0);
});

test('cổng: đòn trúng đúng bước qua cổng vẫn trừ Oxy nhưng không đẩy sang cảnh mới', () => {
  const ctx = tao();
  noiCong(ctx);
  toi(ctx, 0.2, 6);
  chay(ctx, 49, { interactHeld: true });
  const oxy = ctx.player.oxygen;
  ctx.events.emit('hazard:hit', { id: 'h', pushMode: 'hit', oxyLoss: 8, pushX: 4, pushZ: 0, pushTime: 0, stunTime: 0 });
  chay(ctx, 1, { interactHeld: true });
  assert.equal(ctx.map.scene, 'wake');
  gan(oxy - ctx.player.oxygen, 8 + DT, 1e-6);
  gan(ctx.player.vx, 0);
  chay(ctx, 5);
  gan(ctx.player.x, 100);
});

test('Beacon chưa bật thì không phát hiện, không Recall; mở cửa rồi bật thì được', () => {
  const ctx = tao();
  toi(ctx, 34, 4.5);
  assert.deepEqual(ctx.trip.beaconsFound, ['B1']);
  assert.notEqual(ctx.player.prompt?.type, 'recall');
  chay(ctx, 300, { recallHeld: true });
  assert.equal(ctx.trip.state, 'flying');
  ctx.map.beacons.find((b) => b.id === 'B3').active = true;
  chay(ctx);
  assert.ok(ctx.trip.beaconsFound.includes('B3'));
  chay(ctx, 250, { recallHeld: true });
  assert.equal(ctx.trip.exitKind, 'beacon');
});

test('khu trong Cinder chia theo cả x và z', () => {
  const ctx = tao();
  toi(ctx, 11.5, 6);
  toi(ctx, 11.5, 18);
  toi(ctx, 30, 18);
  assert.deepEqual(su(ctx, 'zone:enter').map((e) => e.data.id), ['C1', 'C2', 'C3', 'C5']);
});

test('trụ cắm nguồn: giữ đủ E mới mở D1, chưa có Bộ kích nguồn thì nhắc, thả sớm hay ra xa thì hủy, Bay thử không có', () => {
  const tru = CS.Walls.find((o) => o.ObstacleID === 'SOCKET-D1').Center;
  const PowerSocket = { c1: { HoldDuration: 1.5, UseRange: 1.6 } };
  const mo = (equipment) => {
    const ctx = tao();
    Object.assign(ctx, { game: equipment && { equipment }, c1: { so: { PowerSocket } } });
    ctx.map.doors.find((d) => d.id === 'D1').socket = { x: tru[0], z: tru[1] };
    toi(ctx, tru[0], tru[1] - 1);
    return ctx;
  };
  const giu = (ctx, giay) => { chay(ctx, 1, { interact: true, interactHeld: true }); chay(ctx, Math.round(giay / DT) - 1, { interactHeld: true }); };
  const daMo = (ctx) => ctx.events.log.filter((s) => s.ten === 'door:open').map((s) => s.data);
  const chua = mo({});
  assert.deepEqual(chua.player.prompt, { type: 'locked', targetId: 'D1', text: 'Cần Bộ kích nguồn' });
  giu(chua, 2);
  assert.deepEqual(daMo(chua), []);
  const co = mo({ 'TOL-401': 1 });
  assert.deepEqual(co.player.prompt, { type: 'socket', targetId: 'D1' });
  giu(co, 1.4);
  assert.deepEqual([daMo(co), co.player.hold.type], [[], 'socket']);
  chay(co);
  assert.equal(co.player.hold, null, 'thả E thì hủy');
  giu(co, 1);
  toi(co, tru[0], tru[1] - 4);
  chay(co, 40, { interactHeld: true });
  assert.deepEqual(daMo(co), [], 'ra ngoài tầm thì hủy');
  toi(co, tru[0], tru[1] - 1);
  chay(co);
  giu(co, 1.5);
  assert.deepEqual(daMo(co), [{ id: 'D1', by: 'socket' }]);
  co.map.doors.find((d) => d.id === 'D1').open = true;
  chay(co);
  assert.notEqual(co.player.prompt?.type, 'socket', 'mở rồi thì hết lời nhắc');
  assert.equal(mo(null).player.prompt, null, 'Bay thử không có trụ');
});
