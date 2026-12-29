// Test phần nền của Dev 1. Chạy:
// ELECTRON_RUN_AS_NODE=1 "$HOME/AppData/Local/Programs/Microsoft VS Code/Code.exe" test/nen.test.mjs
import { readFileSync } from 'node:fs';
import { test, assert, gan as near, docJson, duLieu6x4 } from './khung.mjs';
import { request } from 'node:http';
import { start } from '../phuc-vu.mjs';
import { createInput, moveVector } from '../src/core/input.mjs';
import { footprint, screenBox, sortScene, shadowParams, lookDistance, parallaxOffset } from '../src/render/hinh.mjs';
import { buildDecor, pieceAt } from '../src/render/lop.mjs';
import { roBong } from '../src/render/moc-nhin.mjs';
import { dinhKhungBat } from '../src/render/bat.mjs';
import { createCamera as taoCam } from '../src/core/camera.mjs';
import { hazardKind, debrisAhead } from '../src/render/hazard.mjs';
import {
  createWorld, loadModules, createEvents, createRng, createStepper, createCamera, createFollow, DT, param,
} from '../src/core/index.mjs';

const map = duLieu6x4();

test('events: đúng thứ tự đăng ký, gỡ được, không ai nghe thì bỏ qua', () => {
  const e = createEvents();
  const got = [];
  const off = e.on('a', () => got.push(1));
  e.on('a', (d) => got.push(d.v));
  e.emit('a', { v: 2 });
  off();
  e.emit('a', { v: 3 });
  e.emit('khong-ai-nghe');
  assert.deepEqual(got, [1, 2, 3]);
});

test('rng: khớp mulberry32 của bản tham chiếu', () => {
  const ref = (seed) => {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t = t ^ (t + Math.imul(t ^ (t >>> 7), t | 61));
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  for (const seed of [0, 1, 7, 4294967295]) {
    const x = createRng(seed);
    const y = ref(seed);
    for (let i = 0; i < 1000; i++) assert.equal(x(), y());
  }
});

test('rng.fork: cùng key cùng dãy, khác key khác dãy, không phụ thuộc luồng cha', () => {
  const draw = (r) => Array.from({ length: 5 }, () => r());
  const a = createRng(42);
  const b = createRng(42);
  for (let i = 0; i < 100; i++) b();
  assert.deepEqual(draw(a.fork('decor')), draw(b.fork('decor')));
  assert.notDeepEqual(draw(a.fork('decor')), draw(a.fork('map')));
  assert.notDeepEqual(draw(a.fork('decor')), draw(createRng(43).fork('decor')));
});

test('vòng bước: 1 giây ra 50 bước ở 30, 60, 144 Hz', () => {
  for (const hz of [30, 60, 144]) {
    let n = 0;
    const s = createStepper(() => n++);
    for (let i = 0; i < hz; i++) s.advance(1 / hz);
    assert.equal(n, 50, `${hz} Hz`);
  }
});

test('vòng bước: treo 2 giây chỉ chạy bù tối đa 5 bước', () => {
  let n = 0;
  const s = createStepper(() => n++);
  s.advance(2);
  assert.equal(n, 5);
  assert.ok(s.alpha() >= 0 && s.alpha() <= 1);
});

test('camera: ba điểm tính tay và chiều ngược', () => {
  const c = createCamera({ x: 10, z: 36 });
  for (const [x, z, sx, sy] of [[13, 36, 1189.1, 378], [6, 39, 425.4, 594]]) {
    const p = c.toScreen(x, z);
    near(p.x, sx, 0.5, 'sx');
    near(p.y, sy, 0.5, 'sy');
    const w = c.toWorld(p.x, p.y);
    near(w.x, x, 1e-9);
    near(w.z, z, 1e-9);
  }
  const corner = c.toWorld(1920, 0);
  near(corner.x, 21.29, 0.01);
  near(corner.z, 34.71, 0.01);
  near(c.toScreen(10, 36, 1).y, 540 - 76.4, 0.5, 'cao 1 u');
});

test('camera: phím W đi thẳng lên, D đi thẳng sang phải, zoom quanh tâm', () => {
  const c = createCamera();
  const w = c.toScreen(Math.SQRT1_2, Math.SQRT1_2);
  near(w.x, 960, 1e-9);
  near(w.y, 540 - 76.4, 0.5);
  const d = c.toScreen(Math.SQRT1_2, -Math.SQRT1_2);
  near(d.x, 1068, 1e-9);
  near(d.y, 540, 1e-9);
  c.size = 10;
  near(c.toScreen(Math.SQRT1_2, -Math.SQRT1_2).x, 1014, 1e-9);
  near(c.toWorld(1014, 540).x, Math.SQRT1_2, 1e-9);
});

test('bám camera: trong vùng chết thì đứng yên, ra ngoài thì đuổi kịp', () => {
  const c = createCamera();
  const f = createFollow(c);
  f.snap(0, 0);
  for (let i = 0; i < 100; i++) f.update(0.8, 0, DT);
  assert.equal(c.x, 0);
  for (let i = 0; i < 150; i++) f.update(10, 0, DT);
  near(c.x, 9, 0.02, 'đứng cách người đúng vùng chết');
  assert.ok(c.x <= 9.0001, 'không vọt quá');
});

test('param: nhận cả object lẫn get(), null thì lấy mặc định', () => {
  assert.equal(param({}, 'A.B', 1), 1);
  assert.equal(param({ params: { 'A.B': 2 } }, 'A.B', 1), 2);
  assert.equal(param({ params: { 'A.B': null } }, 'A.B', 1), 1);
  assert.equal(param({ params: { get: () => 3 } }, 'A.B', 1), 3);
});

test('createWorld: chạy được khi không có module nào', async () => {
  const w = await createWorld(map, { seed: 1, modules: {} });
  assert.equal(w.ctx.data, map);
  w.step({ moveX: 1 });
  w.step();
  assert.equal(w.ctx.tick, 2);
  assert.equal(w.ctx.input.moveX, 0, 'mỗi bước nhận đủ trạng thái input');
  assert.deepEqual([w.ctx.camera.x, w.ctx.camera.z], map.MapBounds.PlayerStart);
});

test('createWorld: init đúng thứ tự, đợi init async, step đúng thứ tự, input vào trước', async () => {
  const log = [];
  const mod = (name, extra = {}) => ({
    async init(ctx) { await null; log.push(`init:${name}`); extra.init?.(ctx); },
    step(ctx, dt) { log.push(`step:${name}`); assert.equal(dt, DT); extra.step?.(ctx); },
  });
  const modules = {
    metrics: mod('metrics'),
    player: mod('player', {
      init(ctx) { ctx.player = { x: 5, z: 6 }; },
      step(ctx) { if (ctx.input.dash) log.push('dash'); },
    }),
    params: mod('params'),
    hazard: mod('hazard'),
    map: mod('map'),
  };
  const w = await createWorld(map, { modules });
  assert.deepEqual(log, ['init:params', 'init:map', 'init:hazard', 'init:player', 'init:metrics']);
  assert.deepEqual([w.ctx.camera.x, w.ctx.camera.z], [5, 6]);
  log.length = 0;
  w.step({ dash: true });
  assert.deepEqual(log, ['step:params', 'step:map', 'step:hazard', 'step:player', 'dash', 'step:metrics']);
});

test('createWorld: player:teleport thì camera nhảy theo', async () => {
  const player = {
    init(ctx) {
      ctx.player = { x: 0, z: 0 };
      ctx.events.on('player:teleport', ({ x, z }) => Object.assign(ctx.player, { x, z }));
    },
  };
  const w = await createWorld(map, { modules: { player } });
  w.ctx.events.emit('player:teleport', { x: 80, z: 20 });
  w.step();
  assert.deepEqual([w.ctx.camera.x, w.ctx.camera.z], [80, 20]);
});

test('loadModules: tên không có file thì bỏ qua', async () => {
  assert.deepEqual(await loadModules(['khong-co']), {});
});

test('cùng seed và cùng input ra cùng trạng thái', async () => {
  const run = async () => {
    const player = {
      init(ctx) { ctx.player = { x: 0, z: 36 }; this.r = ctx.rng.fork('player'); },
      step(ctx, dt) { ctx.player.x += (ctx.input.moveX * 6 + this.r() - 0.5) * dt; },
    };
    const w = await createWorld(map, { seed: 9, modules: { player: { ...player } } });
    for (let i = 0; i < 500; i++) w.step({ moveX: i % 100 < 50 ? 1 : -1 });
    return [w.ctx.player.x, w.ctx.camera.x, w.ctx.camera.z];
  };
  assert.deepEqual(await run(), await run());
});

test('máy chủ: đúng MIME, chỉ trong projects/game-moi, chặn đường đi ra ngoài', async () => {
  const server = await start(0);
  const port = server.address().port;
  const get = (path, headers) => new Promise((ok, fail) => {
    request({ host: '127.0.0.1', port, path, headers }, (res) => {
      res.resume();
      res.on('end', () => ok({ status: res.statusCode, type: res.headers['content-type'], to: res.headers.location }));
    }).on('error', fail).end();
  });
  try {
    assert.equal((await get('/')).to, '/greybox-web/');
    const mjs = await get('/greybox-web/src/core/loop.mjs');
    assert.equal(mjs.status, 200);
    assert.match(mjs.type, /text\/javascript/);
    assert.match((await get('/ban-giao/greybox-web/greybox-map.json')).type, /application\/json/);
    assert.equal((await get('/greybox-web/modules.json')).status, 200);
    assert.equal((await get('/khong-co.txt')).status, 404);
    for (const path of ['/../CLAUDE.md', '/%2e%2e/CLAUDE.md', '/greybox-web/..%2f..%2f..%2fCLAUDE.md', '/..%5cCLAUDE.md', '/C:/Windows/win.ini']) {
      assert.equal((await get(path)).status, 403, path);
    }
    assert.equal((await get('/greybox-web/', { Host: 'evil.example' })).status, 403);
    assert.equal(server.address().address, '127.0.0.1');
  } finally {
    server.close();
  }
});

test('input: đủ 8 hướng theo bảng 2.7b, chéo không nhanh hơn, bấm đối nhau thì đứng', () => {
  const r = Math.SQRT1_2;
  for (const [keys, x, z] of [
    [['KeyW'], r, r], [['KeyS'], -r, -r], [['KeyD'], r, -r], [['KeyA'], -r, r],
    [['KeyW', 'KeyD'], 1, 0], [['KeyW', 'KeyA'], 0, 1], [['KeyS', 'KeyD'], 0, -1], [['KeyS', 'KeyA'], -1, 0],
    [['ArrowUp'], r, r], [['KeyW', 'KeyS'], 0, 0], [[], 0, 0],
  ]) {
    const v = moveVector(new Set(keys));
    near(v.x, x, 1e-9, keys.join('+'));
    near(v.z, z, 1e-9, keys.join('+'));
  }
});

test('input: vừa bấm chỉ đọc một lần, giữ thì còn mãi, rời cửa sổ thì nhả hết, ngắm qua camera', () => {
  const target = new EventTarget();
  const input = createInput(target, { toCanvas: (e) => ({ x: e.px, y: e.py }) });
  const fire = (type, props) => target.dispatchEvent(Object.assign(new Event(type, { cancelable: true }), props));
  const cam = createCamera({ x: 10, z: 36 });
  assert.equal(input.read(cam).aimActive, false);
  fire('keydown', { code: 'ShiftLeft' });
  fire('keydown', { code: 'KeyE' });
  fire('keyup', { code: 'ShiftLeft' });
  let got = input.read(cam);
  assert.deepEqual([got.dash, got.interact, got.interactHeld], [true, true, true], 'bấm nhả giữa hai bước vẫn còn');
  fire('keydown', { code: 'KeyE', repeat: true });
  got = input.read(cam);
  assert.deepEqual([got.dash, got.interact, got.interactHeld], [false, false, true]);
  fire('keydown', { code: 'Space' });
  fire('keydown', { code: 'KeyF' });
  fire('keydown', { code: 'KeyG' });
  got = input.read(cam);
  assert.deepEqual([got.brake, got.recallHeld, got.useOxygenHeld], [true, true, true]);
  fire('blur', {});
  got = input.read(cam);
  assert.deepEqual([got.brake, got.recallHeld, got.interactHeld, got.moveX], [false, false, false, 0]);
  fire('mousemove', { px: 960, py: 540 });
  got = input.read(cam);
  assert.deepEqual([got.aimActive, got.aimX, got.aimZ], [true, 10, 36]);
});

const thing = (o, h = 1) => {
  const poly = footprint(o);
  return { name: o.name, poly, box: screenBox(poly, h), key: o.x + o.z };
};

test('bóng Driftlife ở nền: mất hẳn trong 6 u quanh con thật, xa 8 u thì hiện đủ', () => {
  const p = { x: 0, z: 0 };
  assert.deepEqual([[], [{ x: 5, z: 0 }], [{ x: 0, z: 7 }], [{ x: 9, z: 0 }, { x: 20, z: 0 }]].map((l) => roBong(p, l)), [1, 0, 0.5, 1]);
});

test('khung bắt: tên và máu nằm trên thẻ trạng thái, sát mép trên thì theo mép vòng', () => {
  const cam = taoCam();
  const giua = { x: 0, z: 0, radius: 0.35, speciesId: 'DL-G02' };
  const y = cam.toScreen(0, 0, 0).y;
  assert.ok(dinhKhungBat(cam, giua) < y - 48 - 24 - 50);
  const cao = { ...giua, x: 5.2, z: 5.2 };
  assert.ok(dinhKhungBat(cam, cao) < cam.toScreen(5.2, 5.2, 0).y);
  assert.ok(dinhKhungBat(cam, giua, { x: 3, z: 3 }) > dinhKhungBat(cam, giua) + 50, 'dây Tether đi từ trên xuống thì thẻ xuống dưới, tên sát mép vòng');
  assert.equal(dinhKhungBat(cam, giua, { x: 3, z: -3 }), dinhKhungBat(cam, giua), 'dây đi ngang thì giữ nguyên');
});

test('thứ tự vẽ: chân ở (-1,-1) che chân ở (0,0)', () => {
  const a = thing({ name: 'xa', shape: 'circle', x: 0, z: 0, r: 0.4 });
  const b = thing({ name: 'gan', shape: 'circle', x: -1, z: -1, r: 0.4 });
  assert.deepEqual(sortScene([b, a]).map((i) => i.name), ['xa', 'gan']);
});

test('thứ tự vẽ: vách dài đúng ở cả hai bên, kể cả khi tâm vách lừa phép x + z', () => {
  const wall = thing({ name: 'vach', shape: 'box', x: 10, z: 0, w: 20, d: 1.3, rotDeg: 0 }, 2);
  // Người ở đầu tây, phía bắc vách (xa camera): x + z = 2 nhỏ hơn 10 của vách nhưng vẫn phải vẽ trước.
  const behind = thing({ name: 'nguoi', shape: 'circle', x: 1, z: 1.1, r: 0.4 });
  assert.deepEqual(sortScene([wall, behind]).map((i) => i.name), ['nguoi', 'vach']);
  // Người ở đầu đông, phía nam vách (gần camera): x + z = 18 lớn hơn nhưng phải vẽ sau.
  const front = thing({ name: 'nguoi', shape: 'circle', x: 19, z: -1.1, r: 0.4 });
  assert.deepEqual(sortScene([front, wall]).map((i) => i.name), ['vach', 'nguoi']);
  const rotated = thing({ name: 'xoay', shape: 'box', x: 0, z: 0, w: 8, d: 1.3, rotDeg: 30 }, 2);
  const north = thing({ name: 'nguoi', shape: 'circle', x: -3, z: -0.4, r: 0.4 });
  assert.deepEqual(sortScene([north, rotated]).map((i) => i.name), ['nguoi', 'xoay']);
});

test('bóng: số theo do-sau-thi-giac.md 4.3', () => {
  const table = map.ShadowVisualProfile[0];
  const two = shadowParams(2, table);
  assert.deepEqual([two.size, +two.alpha.toFixed(2), two.blur], [0.8, 0.61, 9.6]);
  const far = shadowParams(4.5, table);
  assert.deepEqual([+far.size.toFixed(2), +far.alpha.toFixed(2), far.blur], [0.55, 0.44, 17.85]);
  assert.equal(shadowParams(5.1, table), null);
  near(shadowParams(2, { ...table, StrengthMultiplier: 0.5 }).alpha, 0.353 * (1 - 2 / 11) * 0.5, 1e-9);
  // GD-143: sàn, mảnh trôi, tàu lớn khác nhau rõ, vật nhô lên thì bóng co, nhòe, nhạt.
  const nhin = (hit, cao = 0) => shadowParams(lookDistance(hit, cao, table), table);
  const [san, manh, tau] = [nhin({ layer: 'SAN', d: 0.25 }), nhin({ layer: 'L2', d: 2 }), nhin({ layer: 'TAU', d: 2.5 })];
  for (const [a, b] of [[san, manh], [manh, tau]]) assert.ok(a.size - b.size > 0.15 && a.alpha - b.alpha > 0.1 && b.blur - a.blur >= 5);
  const [cao, thap] = [nhin({ layer: 'SAN', d: 0.25 }, 0.14), nhin({ layer: 'SAN', d: 0.25 }, -0.14)];
  assert.ok(cao.size < thap.size && cao.alpha < thap.alpha && cao.blur > thap.blur);
  assert.ok(nhin({ layer: 'TAU', d: 2.5 }, 9), 'cao mấy cũng không mất bóng');
});

test('parallax: ở tâm chunk thì đúng chỗ, camera đi 10 u thì L4 lệch khỏi L1 6 u', () => {
  assert.deepEqual(parallaxOffset(25, 36, 20, 36, 20, 36, 0.4), [5, 0]);
  near(parallaxOffset(25, 36, 20, 36, 30, 36, 0.4)[0], 1, 1e-9);
  const piece = { x: 25, z: 36, ax: 20, az: 36, amp: 0, freq: 0, phase: 0, dir: 0 };
  const [x] = pieceAt(piece, 0.4, 30, 36, 0);
  near(x - 30, parallaxOffset(25, 36, 20, 36, 30, 36, 0.4)[0], 1e-9, 'pieceAt khớp công thức');
});

test('lớp sâu: cùng seed cùng mảnh, không tiêu luồng rng của mô phỏng, mật độ đúng', async () => {
  const w = await createWorld(map, { seed: 3, modules: {} });
  const chunks = map.FallbackLayout.Cells.map((c) => ({ id: c.ChunkID, x: c.GridPosition[0] * 40, z: c.GridPosition[1] * 24, w: 40, d: 24 }));
  const make = (seed) => buildDecor(map, { chunks, seed: null }, createRng(seed), {});
  const flatPieces = (d) => Object.values(d).flatMap((l) => l.pieces.map((p) => [p.id, p.x, p.z, p.h]));
  assert.deepEqual(flatPieces(make(3)), flatPieces(make(3)));
  assert.notDeepEqual(flatPieces(make(3)), flatPieces(make(4)));
  const before = createRng(3);
  buildDecor(map, { chunks }, w.ctx.rng, {});
  assert.equal(w.ctx.rng(), before(), 'dựng lớp sâu không làm lệch dãy của mô phỏng');
  const decor = make(3);
  // Tổng diện tích mảnh quanh một khu chia cho diện tích khu trong không gian lớp = độ phủ.
  const coverIn = (layer, x0, x1, z0, z1) => {
    const f = decor[layer].profile.Parallax;
    const inside = (p) => {
      const x = (p.x - (1 - f) * p.ax) / f;
      const z = (p.z - (1 - f) * p.az) / f;
      return x >= x0 && x < x1 && z >= z0 && z < z1;
    };
    return decor[layer].pieces.filter(inside).reduce((s, p) => s + p.variant.area, 0) / (f * f * (x1 - x0) * (z1 - z0));
  };
  // Ember Mooring tính cả sàn bến, còn lại theo khu của cột.
  const canBen = map.LayerCoverage.find((c) => c.Area === 'ember_mooring').L2CoveragePercent / 100;
  assert.ok(Math.abs(coverIn('L2', 0, 40, 24, 48) - canBen) < 0.025, 'Ember Mooring');
  assert.ok(decor.L2.pieces.every((p) => p.h >= -2.5 && p.h <= -1.5));
});

test('nền theo khu: độ phủ, cỡ mảnh và loại mảnh đúng bảng, đá khu Xa thành cụm, chừa chỗ cho mốc nhìn', async () => {
  const data = docJson('../ban-giao/greybox-web/greybox-map.json');
  const { ctx } = await createWorld(data, { seed: 3, modules: await loadModules(['map']) });
  const decor = buildDecor(data, ctx.map, createRng(3), {});
  const f = Object.fromEntries(['L2', 'L3'].map((l) => [l, decor[l].profile.Parallax]));
  const at = (l, p) => [(p.x - (1 - f[l]) * p.ax) / f[l], (p.z - (1 - f[l]) * p.az) / f[l]];
  for (const depth of ['Near', 'Mid', 'Far']) {
    const want = data.LayerCoverage.find((c) => c.Area === `outer_belt_${depth.toLowerCase()}`);
    const cells = ctx.map.chunks.filter((c) => c.depth === depth && c.id !== 'AN-EMBER');
    for (const l of ['L2', 'L3']) {
      const list = decor[l].pieces.filter((p) => !p.landmark && cells.some((c) => { const [x, z] = at(l, p); return x >= c.x && x < c.x + c.w && z >= c.z && z < c.z + c.d; }));
      const cover = list.reduce((s, p) => s + p.variant.area, 0) / (f[l] ** 2 * cells.reduce((s, c) => s + c.w * c.d, 0)) * 100;
      assert.ok(Math.abs(cover - want[`${l}CoveragePercent`]) < 2, `${l} ${depth} phủ ${cover.toFixed(1)}, cần ${want[`${l}CoveragePercent`]}`);
      if (l === 'L3') continue;
      const wreck = list.filter((p) => p.variant.wreck).length / list.length * 100;
      assert.ok(Math.abs(wreck - want.WreckRatioPercent) < 20, `${depth} xác tàu ${wreck.toFixed(0)}%`);
      const own = list.filter((p) => p.variant.ext.w >= want.L2PieceSize[0] - 1e-9 && p.variant.ext.w <= want.L2PieceSize[1] + 1e-9);
      assert.ok(own.length > list.length * 0.9, `${depth}: ${list.length - own.length}/${list.length} mảnh sai cỡ`); // cụm sát ranh có thể lấn sang khu bên
      const near = list.filter((p) => list.some((q) => q !== p && Math.hypot(p.x - q.x, p.z - q.z) < 8)).length / list.length;
      if (depth === 'Far') assert.ok(near > 0.8, `khu Xa chỉ ${(near * 100).toFixed(0)}% mảnh nằm trong cụm`);
    }
  }
  assert.ok(ctx.map.sights.length > 0);
  for (const s of ctx.map.sights) {
    for (const p of decor.L2.pieces) {
      const [x, z] = at('L2', p);
      assert.ok(p.landmark || Math.hypot(x - s.x, z - s.z) > 1, `mảnh ${p.id} đè mốc ${s.id}`);
    }
  }
});

test('hazard: phân loại theo type, không theo mã chunk', () => {
  assert.equal(hazardKind({ id: 'G-H01:H02', type: 'H02' }), 'H02');
  assert.equal(hazardKind({ id: 'G-H02:H03', type: 'H03' }), 'H03');
  assert.equal(hazardKind({ id: 'G-H02:H01', type: 'H01' }), 'H01');
});

test('hazard: H01 hết đường thì hiện lại ở Start', () => {
  const h = { x: 36, z: 5, vx: 2, vz: 0, startX: 2, startZ: 5, endX: 38, endZ: 5 };
  assert.deepEqual(debrisAhead(h, 0.5), [37, 5]);
  assert.deepEqual(debrisAhead(h, 1.5), [3, 5]);
});

test('ghép thật: module đang có chạy cùng core, bật tắt lớp sâu không đổi đường bay', async () => {
  const run = async (layers) => {
    const w = await createWorld(map, { seed: 0 });
    if (w.ctx.debug) w.ctx.debug.layers = layers;
    for (let i = 0; i < 300; i++) w.step({ moveX: 1, moveZ: i < 150 ? 0 : -1, dash: i === 100 });
    return { modules: w.modules, x: w.ctx.player?.x, z: w.ctx.player?.z, oxy: w.ctx.player?.oxygen };
  };
  const on = await run({ L0: true, L2: true, L3: true, L4: true });
  const off = await run({ L0: false, L2: false, L3: false, L4: false });
  assert.deepEqual(on, off);
});

test('mũi tên H01 nằm ở mép sắp lọt vào và chỉ theo chiều trôi', async () => {
  const { drawEdgeArrow } = await import('../src/render/hazard.mjs');
  const { createCamera } = await import('../src/core/camera.mjs');
  const cam = createCamera({ x: 60, z: 20.5, size: 5, smoothTime: 0, deadZone: 0 });
  const moves = {};
  const g = new Proxy({}, { get: (_, k) => (...args) => { moves[k] = args; }, set: () => true });
  const h = { type: 'H01', x: 50, z: 17.2, vx: 2, vz: 0, startX: 42, startZ: 17.2, endX: 78, endZ: 17.2, radius: 1 };
  assert(drawEdgeArrow(g, cam, h, 1920, 1080, 1), 'phải vẽ mũi tên');
  const [x, y] = moves.translate;
  assert(y === 1032 && x > 48 && x < 960, 'nằm ở mép dưới, nửa trái');
  near(moves.rotate[0], Math.atan2(-54, 76.4), 0.01);
  assert(!drawEdgeArrow(g, cam, { ...h, x: 60 }, 1920, 1080, 1), 'đã vào khung thì thôi');
  assert(!drawEdgeArrow(g, cam, { ...h, x: 43 }, 1920, 1080, 1), 'còn xa hơn 1 giây thì chưa vẽ');
});

test('paused: không bước, bay lại không dồn thời gian đã đứng', async () => {
  const { advanceSim } = await import('../src/core/loop.mjs');
  let steps = 0;
  let dropped = 0;
  const stepper = createStepper(() => { steps++; });
  advanceSim(stepper, DT * 2.5, false);
  assert.equal(steps, 2);
  for (let i = 0; i < 100; i++) advanceSim(stepper, 0.25, true, () => { dropped++; });
  assert.equal(steps, 2);
  assert.equal(dropped, 100);
  advanceSim(stepper, DT * 1.0, false);
  assert.equal(steps, 3);
});

test('bảng hình và bóng: số chỉnh trong ctx.params đè lên JSON', async () => {
  const { shadowProfile, shapeOf, scatterRadius } = await import('../src/render/bang.mjs');
  const ctx = { data: map, params: {} };
  assert.equal(shadowProfile(ctx).OffsetPerHeight, 0.16);
  assert.equal(shapeOf(ctx, 'Node').Height, 0.8);
  assert.equal(scatterRadius(ctx, 'DL-G01'), 1.5);
  ctx.params = { 'ShadowVisualProfile.OpacityBase': 0.9, 'Shadow.OffsetPerHeight': 0.3, 'GreyboxShape.Node.Height': 2, 'CreatureToken.DL-G01.ScatterRadius': 3 };
  assert.equal(shadowProfile(ctx).OpacityBase, 0.9);
  assert.equal(shadowProfile(ctx).OffsetPerHeight, 0.3);
  assert.equal(shapeOf(ctx, 'Node').Height, 2);
  assert.equal(scatterRadius(ctx, 'DL-G01'), 3);
  ctx.params['ShadowVisualProfile.OffsetPerHeight'] = 0.5;
  assert.equal(shadowProfile(ctx).OffsetPerHeight, 0.5);
});

test('bóng đổi mặt nhận: cũ mờ, mới rõ trong đúng thời gian chuyển', async () => {
  const { blendReceiver } = await import('../src/render/hinh.mjs');
  const a = { key: 'a', d: 2 };
  const b = { key: 'b', d: 4 };
  let out = blendReceiver(undefined, a, 0.05, 0.2);
  assert.deepEqual(out.draws.map((d) => [d.hit.key, d.weight]), [['a', 1]]);
  out = blendReceiver(out.state, b, 0.05, 0.2);
  assert.deepEqual(out.draws.map((d) => [d.hit.key, +d.weight.toFixed(2)]), [['a', 0.75], ['b', 0.25]]);
  for (let i = 0; i < 4; i++) out = blendReceiver(out.state, b, 0.05, 0.2);
  assert.deepEqual(out.draws.map((d) => d.hit.key), ['b']);
});

// Canvas giả ghi lại mọi lệnh vẽ, để chạy phần vẽ không cần trình duyệt.
function fakeCanvas(w, h, log) {
  const g = new Proxy({ globalAlpha: 1 }, {
    get: (t, k) => (k in t ? t[k] : (t[k] = (...args) => {
      log?.push([k, ...args.map((a) => (typeof a === 'number' ? Math.round(a * 10) / 10 : typeof a === 'string' ? a : a?.tag ?? 0))]);
      if (k === 'createPattern') return { tag: args[0].tag, setTransform: (m) => log?.push(['pattern', args[0].tag, m.a, m.b, m.c, m.d, m.e, m.f]) };
      if (/Gradient$/.test(k)) return { tag: 'gradient', addColorStop() {} };
      return undefined;
    })),
    set: (t, k, v) => { t[k] = v; if (k === 'fillStyle') log?.push(['fillStyle', v?.tag ?? v]); return true; },
  });
  return { width: w, height: h, getContext: () => g };
}

// load giả: 'thieu' ném lỗi, 'hong' trả ảnh rỗng, còn lại là ảnh 432 x 216 mang tên file.
async function fakeImages(table, warnings = []) {
  const { createImageStore } = await import('../src/render/anh.mjs');
  const store = createImageStore({
    warn: (text) => warnings.push(text),
    load: async (file) => {
      if (file.startsWith('thieu')) throw new Error('404');
      if (file.startsWith('hong')) return { width: 0, height: 0 };
      return { tag: file, width: 432, height: 216 };
    },
  });
  await store.load(table);
  return store;
}

// Bay một đoạn phím cố định, vẽ mỗi bước. Trả trạng thái cuối và lệnh vẽ của khung cuối.
async function flyAndDraw({ images, mode, steps = 150, at, makeCanvas = (w, h) => fakeCanvas(w, h) }) {
  const { createRenderer } = await import('../src/render/render.mjs');
  const { loadModules, createWorld: make } = await import('../src/core/index.mjs');
  const world = await make(structuredClone(map), { seed: 3, modules: await loadModules(['params', 'map', 'hazard', 'player']) });
  const log = [];
  const canvas = fakeCanvas(1920, 1080, log);
  const renderer = createRenderer(canvas, world.ctx, { makeCanvas, images });
  if (mode) world.ctx.render.imageMode = mode;
  if (at) world.ctx.events.emit('player:teleport', at);
  for (let i = 0; i < steps; i++) {
    world.step({ moveX: i < 100 ? 0.707 : 0, moveZ: i < 100 ? -0.707 : 0.5, dash: i === 40, brake: i > 130 });
    log.length = 0;
    renderer.draw({ camera: world.ctx.camera, player: { ...world.ctx.player }, hazards: world.ctx.hazards, time: i * DT, dt: DT });
  }
  const p = world.ctx.player;
  return { state: [p.x, p.z, p.vx, p.vz, p.oxygen, world.ctx.tick, world.ctx.rng.next()], log, ctx: world.ctx };
}

const drawn = (log, tag) => log.filter((c) => c[0] === 'drawImage' && c[1] === tag);
const patterned = (log, tag) => log.filter((c) => c[0] === 'pattern' && c[1] === tag);

const ALL = {
  images: {
    khoi: { type: 'block', top: 'top.png', side: 'side.png' },
    da: { type: 'sprite', file: 'da.png', anchorUp: 40, base: { r: 2 } },
    san: { type: 'floor', file: 'san.png' },
    nguoi: { type: 'sprite', file: 'nguoi.png', anchorUp: 20 },
    mau: { type: 'sprite', file: 'mau.png', base: { r: 3 } },
    troi: { type: 'sprite', file: 'troi.png' },
  },
  use: {
    Wreck: ['khoi'], Hull: ['khoi'], Asteroid: ['da', 'khoi'], player: ['nguoi'], corridor: ['san'], 'LM-AIRLOCK': ['san'],
    H02: ['san'], H03: ['san'], H01: ['da'], 'SLV-101': ['da'], 'DL-G01': ['da'], beacon: ['da'], cache: ['da'], cinder: ['khoi'],
    L0: ['mau'], L2: ['mau'], L3: ['mau'], L4: ['mau'], sky: ['troi'],
  },
};

test('bảng ảnh: dòng khai sai, đường dẫn đi ra ngoài thì bỏ', async () => {
  const { readImage } = await import('../src/render/anh.mjs');
  assert.equal(readImage({ type: 'sprite', file: 'a.png' }).pxPerU, 216);
  assert.ok(readImage({ type: 'block', top: 't.png', side: 's.png' }));
  for (const raw of [{ type: 'block', top: 't.png' }, { type: 'sprite', file: '../a.png' }, { type: 'sprite', file: 'C:/a.png' }, { type: 'la', file: 'a.png' },
    { type: 'trim', file: 'a.png', edge: 'tren', base: { len: 2 } }, { type: 'trim', file: 'a.png', edge: 'left' }]) {
    assert.equal(readImage(raw), null, JSON.stringify(raw));
  }
});

test('ảnh: thiếu file và ảnh hỏng báo đúng một dòng, chọn theo mã vật, hộp ưu tiên block, tròn chỉ nhận sprite', async () => {
  const warnings = [];
  const store = await fakeImages({
    images: {
      a: { type: 'sprite', file: 'a.png' }, b: { type: 'sprite', file: 'b.png' }, c: { type: 'block', top: 't.png', side: 's.png' },
      d: { type: 'sprite', file: 'thieu.png' }, e: { type: 'block', top: 't.png', side: 'hong.png' }, u: { type: 'sprite', file: 'u.png', state: 'used' },
    },
    use: { Asteroid: ['c', 'a'], Wreck: ['c'], H01: ['d', 'e'], 'G-X01:V9': ['b'], cache: ['a', 'u'], da: ['a', 'b'] },
  }, warnings);
  assert.equal(store.size, 4);
  assert.equal(warnings.length, 1);
  assert.ok(warnings[0].includes('d, e'));
  assert.equal(store.find(['H01']), null);
  assert.equal(store.find(['x', 'Asteroid'], { box: true }).name, 'c');
  assert.equal(store.find(['x', 'Asteroid']).name, 'a');
  assert.equal(store.find(['x', 'Wreck']), null, 'vật tròn không lấy block');
  assert.equal(store.find(['G-X01:V9', 'Asteroid']).name, 'b');
  assert.equal(store.find(['k', 'cache'], { state: 'used' }).name, 'u');
  assert.equal(store.find(['k', 'cache']).name, 'a');
  const picks = new Set(Array.from({ length: 40 }, (_, i) => store.find(['da'], { id: `v${i}` }).name));
  assert.equal(picks.size, 2);
  assert.equal(store.find(['da'], { id: 'v7' }).name, store.find(['da'], { id: 'v7' }).name);
});

test('ảnh: sprite phóng theo chân đế, neo đúng tâm, texture khối khớp mặt trên và mặt bên', async () => {
  const { spriteBox, fitScale, textureMatrix, basePoint } = await import('../src/render/anh.mjs');
  assert.equal(fitScale({ r: 2 }, { w: 2, d: 2 }), 0.5);
  near(fitScale({ w: 3, d: 1.4 }, { w: 6, d: 2.1 }), 1.5, 1e-9);
  assert.equal(fitScale({}, { w: 6, d: 2 }), 1);
  const box = spriteBox({ img: { width: 432, height: 216 }, pxPerU: 216, anchorUp: 40 }, 100, 50);
  assert.deepEqual(box, { x0: -8, y0: -38, x1: 208, y1: 70 });
  // 216 px ngang texture là 1 u: điểm (216, 0) của mặt trên rơi đúng chỗ gốc cộng 1 u theo trục ngang.
  const m = textureMatrix(216, [10, 4, 2], [1, 0, 0], [0, -1, 0]);
  const at = (u, v) => [m.a * u + m.c * v + m.e, m.b * u + m.d * v + m.f];
  for (const [got, want] of [[at(216, 0), basePoint(11, 4, 2)], [at(0, 216), basePoint(10, 3, 2)]]) {
    near(got[0], want[0], 1e-6);
    near(got[1], want[1], 1e-6);
  }
});

test('không có bảng, thiếu file, ảnh hỏng: vẽ y như khi không có móc ảnh', async () => {
  const plain = await flyAndDraw({ images: null, steps: 20 });
  const empty = await flyAndDraw({ images: await fakeImages({}), steps: 20 });
  const bad = await flyAndDraw({ images: await fakeImages({ images: { a: { type: 'sprite', file: 'thieu.png' }, b: { type: 'block', top: 'hong.png', side: 'hong.png' } }, use: { player: ['a'], Wreck: ['b'] } }), steps: 20 });
  assert.ok(plain.log.length > 100);
  assert.equal(JSON.stringify(empty.log), JSON.stringify(plain.log));
  assert.equal(JSON.stringify(bad.log), JSON.stringify(plain.log));
});

test('ảnh khối cho Wreck: mặt trên và mặt bên được tô texture, vật xoay lệch lưới vẫn vẽ', async () => {
  const images = await fakeImages(ALL);
  const shot = await flyAndDraw({ images, mode: 'anh', steps: 1, at: { x: 20, z: 36 } });
  assert.ok(patterned(shot.log, 'top.png').length > 0 && patterned(shot.log, 'side.png').length > 0);
  // Ma trận mặt trên của khối xoay: trục ngang texture không còn song song trục X.
  const rotated = shot.ctx.map.solids.find((s) => s.rotDeg && s.shape !== 'circle' && s.kind === 'Wreck');
  const turned = await flyAndDraw({ images, mode: 'anh', steps: 1, at: { x: rotated.x, z: rotated.z - 6 } });
  const rad = (rotated.rotDeg * Math.PI) / 180;
  const a = ((Math.cos(rad) - Math.sin(rad)) * 108 * Math.SQRT1_2) / 216;
  assert.ok(patterned(turned.log, 'top.png').some((c) => Math.abs(c[2] - a) < 1e-6), `không thấy mặt trên xoay ${rotated.rotDeg} độ`);
});

test('F9: khối không dùng hình nào, ảnh dùng đủ, viền chỉ ở chế độ vien', async () => {
  const images = await fakeImages(ALL);
  const at = { x: 20, z: 36 };
  const off = await flyAndDraw({ images, mode: 'khoi', steps: 1, at });
  const plain = await flyAndDraw({ images: null, steps: 1, at });
  assert.equal(JSON.stringify(off.log), JSON.stringify(plain.log));
  const on = await flyAndDraw({ images, mode: 'anh', steps: 1, at });
  for (const tag of ['nguoi.png', 'troi.png']) assert.ok(drawn(on.log, tag).length > 0, tag);
  assert.ok(patterned(on.log, 'san.png').length > 0, 'sàn Corridor');
  const wired = await flyAndDraw({ images, mode: 'vien', steps: 1, at });
  assert.ok(wired.log.length > on.log.length);
  // Không viền: cùng hình đó, bớt đúng phần viền bao ngoài.
  const bare = await flyAndDraw({ images, mode: 'tron', steps: 1, at });
  assert.equal(patterned(bare.log, 'top.png').length, patterned(on.log, 'top.png').length);
  assert.ok(bare.log.length < on.log.length);
  const { IMAGE_MODES, MODE_NAMES } = await import('../src/render/anh.mjs');
  assert.deepEqual(IMAGE_MODES, ['khoi', 'anh', 'tron', 'vien']);
  assert.ok(IMAGE_MODES.every((m) => MODE_NAMES[m]));
});

test('viền ngoài của khối ảnh là bao lồi: bỏ điểm nằm trong và trên cạnh', async () => {
  const { hull } = await import('../src/render/dan.mjs');
  const got = hull([[0, 0], [10, 0], [10, 10], [0, 10], [5, 5], [5, 0], [0, 0]]);
  assert.deepEqual(got, [[0, 0], [10, 0], [10, 10], [0, 10]]);
});

test('ảnh không đổi mô phỏng: cùng đoạn phím ra cùng kết quả có và không có ảnh, ở bốn chế độ', async () => {
  const images = await fakeImages(ALL);
  const base = await flyAndDraw({ images: null });
  for (const mode of ['khoi', 'anh', 'tron', 'vien']) assert.deepEqual((await flyAndDraw({ images, mode })).state, base.state, mode);
});

test('mảnh chắp: không chồng nhau, không thò quá đầu mép, mép ngắn thì bỏ, cùng mã ra cùng chỗ', async () => {
  const { trimLayout, boxTrims } = await import('../src/render/anh.mjs');
  const list = [{ name: 'a', base: { len: 1 } }, { name: 'b', base: { len: 2 } }];
  let total = 0;
  for (let n = 0; n < 200; n++) {
    const r = createRng(n);
    const length = r.range(0.5, 30);
    const got = trimLayout(length, list, 3, r, 0.5);
    total += got.length * 3 - (length - 0.5);
    let end = 0.5;
    for (const t of got) {
      assert.ok(t.at - t.entry.base.len / 2 >= end - 1e-9, 'chồng nhau');
      end = t.at + t.entry.base.len / 2;
    }
    assert.ok(end <= Math.max(length, 0.5) + 1e-9, 'thò quá đầu mép');
  }
  assert.ok(Math.abs(total / 200) < 0.6, `trung bình lệch ${(total / 200).toFixed(2)} u`);
  assert.deepEqual(trimLayout(0.9, [list[0]], 3, () => 0.999), []);
  const store = { spacing: 3, trims: (keys, edge) => (edge === 'corner' ? [{ edge, base: {} }] : [{ edge, base: { len: 2 } }]) };
  const poly = footprint({ shape: 'box', x: 10, z: 20, w: 12, d: 6 });
  const seen = new Set();
  for (let n = 0; n < 60; n++) {
    const got = boxTrims(store, [`v${n}`, 'Wreck'], `v${n}`, poly);
    assert.deepEqual(got, boxTrims(store, [`v${n}`, 'Wreck'], `v${n}`, poly));
    assert.equal(got.length, 1, 'tối đa một mảnh mỗi khối');
    const [t] = got;
    seen.add(t.entry.edge);
    if (t.entry.edge === 'corner') assert.deepEqual([t.x, t.z], [4, 17]);
    if (t.entry.edge === 'left') assert.ok(t.x === 4 && t.z - 1 >= 17 - 1e-9 && t.z + 1 <= 23 + 1e-9);
    if (t.entry.edge === 'right') assert.ok(t.z === 17 && t.x - 1 >= 4 - 1e-9 && t.x + 1 <= 16 + 1e-9);
  }
  assert.deepEqual([...seen].sort(), ['corner', 'left', 'right']);
});

test('mảnh chắp trong phần vẽ: có ở khối thẳng lưới, khối xoay thì không, F9 khối thì tắt, mô phỏng không đổi', async () => {
  const trim = (edge) => ({ type: 'trim', edge, file: `${edge}.png`, anchorUp: 180, base: { len: 1 } });
  const images = await fakeImages({ images: { l: trim('left'), r: trim('right'), c: trim('corner') }, use: { 'Wreck:trim': ['l', 'r', 'c'] } });
  // Đứng cạnh một xác tàu thẳng lưới đủ dài cả hai mép.
  const probe = await flyAndDraw({ images: null, steps: 1 });
  const big = probe.ctx.map.solids.find((s) => !s.rotDeg && s.shape !== 'circle' && s.kind === 'Wreck' && s.w >= 6 && s.d >= 3.5);
  const at = { x: big.x - big.w / 2 - 2, z: big.z - big.d / 2 - 2 };
  const trims = (log) => ['left.png', 'right.png', 'corner.png'].reduce((n, tag) => n + drawn(log, tag).length, 0);
  const on = await flyAndDraw({ images, mode: 'anh', steps: 1, at });
  assert.ok(trims(on.log) > 0);
  const off = await flyAndDraw({ images, mode: 'khoi', steps: 1, at });
  assert.equal(trims(off.log), 0);
  // Ba kiểu cùng khai cho một khối: chỉ vẽ một mảnh.
  const one = await fakeImages({ images: { l: trim('left'), r: trim('right'), c: trim('corner') }, use: { [`${big.id}:trim`]: ['l', 'r', 'c'] } });
  assert.equal(trims((await flyAndDraw({ images: one, mode: 'anh', steps: 1, at })).log), 1);
  // Chỉ để mảnh chắp cho một khối xoay: không được vẽ.
  const rotated = on.ctx.map.solids.find((s) => s.rotDeg && s.shape !== 'circle' && s.kind === 'Wreck');
  const only = await fakeImages({ images: { c: trim('corner') }, use: { [`${rotated.id}:trim`]: ['c'] } });
  assert.equal(drawn((await flyAndDraw({ images: only, steps: 1, at: { x: rotated.x, z: rotated.z - 6 } })).log, 'corner.png').length, 0);
  assert.deepEqual((await flyAndDraw({ images })).state, (await flyAndDraw({ images: null })).state);
});

// Hình giả đúng quy cách ART-37 (object-nen-va-map.md: ENV-04, 08, 09, 24), để khi có file thật chỉ việc khai bảng.
const ART37 = {
  images: {
    e4l: { type: 'trim', edge: 'left', file: 'ENV-04_left.png', anchorUp: 180, base: { len: 2 } },
    e4r: { type: 'trim', edge: 'right', file: 'ENV-04_right.png', anchorUp: 180, base: { len: 2 } },
    e8: { type: 'sprite', file: 'ENV-08.png', base: { w: 16, d: 5 } },
    e9: { type: 'sprite', file: 'ENV-09.png', base: { w: 2.2, d: 1.6 } },
    e24: { type: 'sprite', file: 'ENV-24.png', base: { w: 1, d: 0.7 } },
  },
  use: { 'Wreck:trim': ['e4l', 'e4r'], L4: ['e8'], L2: ['e9'], L3: ['e9'], 'SLV-104': ['e24'] },
};

// Canvas nướng giả mang tên ảnh vẽ vào nó (thêm 'lật:' nếu vẽ lật), để biết lớp sâu vẽ bằng hình nào.
function taggedCanvas(w, h) {
  const log = [];
  const canvas = fakeCanvas(w, h, log);
  return Object.defineProperty(canvas, 'tag', {
    get: () => {
      const from = log.find((c) => c[0] === 'drawImage' && c[1])?.[1];
      return from && (log.some((c) => c[0] === 'scale' && c[1] === -1) ? `lật:${from}` : from);
    },
  });
}

test('ART-37: ENV-04 là mép rách của Wreck, mỗi khối tối đa một mảnh', async () => {
  const { boxTrims } = await import('../src/render/anh.mjs');
  const images = await fakeImages(ART37);
  const seen = new Set();
  for (const s of (await flyAndDraw({ images: null, steps: 1 })).ctx.map.solids) {
    if (s.rotDeg || s.shape === 'circle' || s.kind !== 'Wreck') continue;
    const got = boxTrims(images, [s.id, s.kind], s.id, footprint(s));
    assert.ok(got.length <= 1, s.id);
    for (const t of got) seen.add(t.entry.edge);
  }
  assert.deepEqual([...seen].sort(), ['left', 'right']);
});

test('ART-37: mép rách không gắn vào khối của Ember theo bảng ảnh thật', async () => {
  const { boxTrims } = await import('../src/render/anh.mjs');
  const real = JSON.parse(readFileSync(new URL('../anh/bang-anh.json', import.meta.url), 'utf8'));
  const none = Object.fromEntries(Object.entries(real.use).filter(([key]) => key.endsWith(':trim') && key !== 'Wreck:trim'));
  const images = await fakeImages({ images: ART37.images, use: { ...ART37.use, ...none } });
  const boxes = (await flyAndDraw({ images: null, steps: 1 })).ctx.map.solids.filter((s) => !s.rotDeg && s.shape !== 'circle' && s.kind === 'Wreck');
  const count = (list) => list.reduce((n, s) => n + boxTrims(images, [s.id, s.kind], s.id, footprint(s)).length, 0);
  const ember = boxes.filter((s) => s.id.startsWith('AN-EMBER:'));
  assert.ok(ember.length > 0);
  assert.equal(count(ember), 0);
  assert.ok(count(boxes.filter((s) => !s.id.startsWith('AN-EMBER:'))) > 0);
});

test('ART-37: ENV-08 vào L4, ENV-09 vào L2 và L3 có lật ngang, sàn bến không lấy ảnh lớp', async () => {
  const { mirrored } = await import('../src/render/anh.mjs');
  const store = await fakeImages(ART37);
  const asked = new Set();
  const images = { ...store, find: (keys, opts) => { asked.add(String(opts.id)); return store.find(keys, opts); } };
  const seen = new Set();
  for (const at of [{ x: 20, z: 36 }, { x: 70, z: 30 }, { x: 130, z: 50 }]) {
    const { log } = await flyAndDraw({ images, mode: 'anh', steps: 1, at, makeCanvas: taggedCanvas });
    for (const call of log) if (call[0] === 'drawImage' && /ENV-0[89]/.test(call[1])) seen.add(call[1]);
  }
  assert.deepEqual([...seen].sort(), ['ENV-08.png', 'ENV-09.png', 'lật:ENV-08.png', 'lật:ENV-09.png']);
  assert.ok([...asked].some((id) => id.startsWith('L2:')), 'L2 có hỏi ảnh');
  assert.ok(!asked.has('L2:LM-AIRLOCK'), 'sàn bến lấy ảnh chung của lớp');
  assert.equal(mirrored('L2:a'), mirrored('L2:a'));
});

test('ART-37: ENV-24 vào node SLV-104, có hay không bốn hình thì mô phỏng như nhau', async () => {
  const images = await fakeImages(ART37);
  const node = (await flyAndDraw({ images: null, steps: 1 })).ctx.map.nodes.find((n) => n.contentId === 'SLV-104');
  const shot = await flyAndDraw({ images, mode: 'anh', steps: 1, at: { x: node.x - 3, z: node.z - 3 }, makeCanvas: taggedCanvas });
  assert.ok(drawn(shot.log, 'ENV-24.png').length > 0);
  assert.deepEqual((await flyAndDraw({ images })).state, (await flyAndDraw({ images: null })).state);
});

// Đứng trong Cinder rồi vẽ một khung.
async function inCinder(at, { images = null, mode, prepare } = {}) {
  const { createRenderer } = await import('../src/render/render.mjs');
  const { loadModules, createWorld: make } = await import('../src/core/index.mjs');
  const world = await make(structuredClone(map), { seed: 3, modules: await loadModules(['params', 'map', 'hazard', 'player']) });
  const log = [];
  const renderer = createRenderer(fakeCanvas(1920, 1080, log), world.ctx, { makeCanvas: (w, h) => fakeCanvas(w, h), images });
  if (mode) world.ctx.render.imageMode = mode;
  const frame = () => {
    log.length = 0;
    renderer.draw({ camera: world.ctx.camera, player: { ...world.ctx.player }, hazards: world.ctx.hazards, time: 0, dt: DT });
  };
  frame();
  world.ctx.events.emit('scene:request', { to: 'cinder' });
  world.step({});
  const entered = { x: world.ctx.camera.x, z: world.ctx.camera.z };
  if (at) {
    world.ctx.events.emit('player:teleport', at);
    world.step({});
  }
  prepare?.(world.ctx);
  frame();
  return { world, log, entered, frame };
}
const texts = (log) => log.filter((c) => c[0] === 'fillText').length;
const near2 = (a, b) => Math.abs(a - b) < 1e-9;

test('đổi cảnh: camera nhảy tới người, Cinder có vách, vật đặt sẵn, không có sao', async () => {
  const shot = await inCinder({ x: 16, z: 15 });
  near(shot.entered.x, 3, 0.01); // người vào ở x = 1,5, tâm camera dừng ở biên x = 3
  near(shot.entered.z, 6, 0.01);
  const { ctx } = shot.world;
  assert.equal(ctx.map.scene, 'cinder');
  assert.ok(texts(shot.log) > 0, 'không thấy nhãn vật đặt sẵn');
  const outside = await flyAndDraw({ images: null, steps: 1 });
  const stars = (log) => log.filter((c) => c[0] === 'fillRect' && c[3] <= 3 && c[4] <= 3).length;
  assert.ok(stars(outside.log) > 0);
  assert.equal(stars(shot.log), 0);
  // Ra ngoài thì vẽ lại như cũ.
  ctx.events.emit('scene:request', { to: 'wake' });
  shot.world.step({});
  shot.frame();
  assert.ok(stars(shot.log) > 0);
});

test('Cinder: cửa mở thì không vẽ, buồng vẽ theo ctx.tow, đang kéo thì có dây', async () => {
  const fills = (log) => log.filter((c) => c[0] === 'fill').length;
  const shut = await inCinder({ x: 30, z: 9 });
  const open = await inCinder({ x: 30, z: 9 }, { prepare: (ctx) => ctx.events.emit('door:open', { id: 'D1' }) });
  assert.ok(open.world.ctx.map.doors.find((d) => d.id === 'D1').open);
  assert.ok(fills(open.log) < fills(shut.log));
  const near1 = await inCinder({ x: 17, z: 15 });
  const towing = await inCinder({ x: 17, z: 15 }, { prepare: (ctx) => { ctx.tow.attachedId = 'POD-INGRID'; } });
  const strokes = (log) => log.filter((c) => c[0] === 'stroke').length;
  // Dây là hai nét. Buồng đang che người thì còn vẽ thêm một lượt mờ ở chỗ đè lên người (K5).
  assert.ok(strokes(towing.log) >= strokes(near1.log) + 2);
  const mo = (log) => log.some((c) => c[0] === 'ellipse');
  assert.ok(mo(towing.log) || strokes(towing.log) === strokes(near1.log) + 2);
  // Kéo buồng ra chỗ khác thì hình đi theo.
  const moved = await inCinder({ x: 17, z: 15 }, { prepare: (ctx) => { Object.assign(ctx.tow.pods.find((p) => p.id === 'POD-INGRID'), { x: 19, z: 13 }); } });
  assert.notEqual(JSON.stringify(moved.log), JSON.stringify(near1.log));
});

test('Cinder: ảnh cho vách và vật đặt sẵn, lõi năng lượng nhận hình theo mã của nó', async () => {
  const images = await fakeImages({
    images: { w: { type: 'block', top: 'top.png', side: 'side.png' }, p: { type: 'sprite', file: 'pod.png' }, c: { type: 'sprite', file: 'core.png' } },
    use: { CinderWall: ['w'], TowPod: ['p'], CORE: ['c'] },
  });
  const sleep = await inCinder({ x: 17, z: 15 }, { images });
  assert.ok(drawn(sleep.log, 'pod.png').length > 0 && patterned(sleep.log, 'top.png').length > 0);
  const engine = await inCinder({ x: 45, z: 6 }, { images });
  assert.ok(drawn(engine.log, 'core.png').length > 0);
});

test('texture khối: cùng mã luôn ra cùng độ lệch, nấc 0,5 u, mã khác thì khác', async () => {
  const { textureOffset, shiftMatrix } = await import('../src/render/anh.mjs');
  const top = { u: 4, v: 4 };
  const side = { u: 4, v: 2.5 };
  assert.deepEqual(textureOffset('G-X01:V9', top, side), textureOffset('G-X01:V9', top, side));
  const seen = new Set();
  for (let i = 0; i < 104; i++) {
    const o = textureOffset(`G-M01:V${i}`, top, side);
    for (const v of [o.u, o.v, o.side]) assert.ok(v >= 0 && v < 4 && Number.isInteger(v * 2), `${v}`);
    seen.add(`${o.u},${o.v}`);
  }
  assert.ok(seen.size > 30, `chỉ có ${seen.size} kiểu`);
  const m = { a: 0.5, b: -0.25, c: 0.5, d: 0.25, e: 100, f: 50 };
  assert.deepEqual(shiftMatrix(m, 216, 1, 0.5), { ...m, e: 100 - 0.5 * 216 - 0.5 * 108, f: 50 + 0.25 * 216 - 0.25 * 108 });
  // Vẽ lại lần nữa (như tải lại trang) thì ma trận y hệt.
  const images = await fakeImages(ALL);
  const at = { x: 20, z: 36 };
  const one = await flyAndDraw({ images, mode: 'anh', steps: 1, at });
  const two = await flyAndDraw({ images, mode: 'anh', steps: 1, at });
  assert.equal(JSON.stringify(patterned(one.log, 'top.png')), JSON.stringify(patterned(two.log, 'top.png')));
});

test('mũi tên H01 khi người bay: đối đầu báo trước 1 giây, chạy nhanh hơn mảnh thì không, Dash không nhấp nháy', async () => {
  const { arrowSpot, createArrows } = await import('../src/render/hazard.mjs');
  const { createCamera } = await import('../src/core/camera.mjs');
  const cam = createCamera({ x: 0, z: 0, size: 5, smoothTime: 0, deadZone: 0 });
  const g = new Proxy({}, { get: () => () => {}, set: () => true });
  // Người bay về +X với tốc độ speed, camera theo đúng người, mảnh bắt đầu ở gap u phía trước (âm là phía sau).
  const fly = (speed, gap, drift, seconds = 8) => {
    const h = { id: 'h', type: 'H01', x: gap, z: 0, vx: drift, vz: 0, radius: 1 };
    let first = null;
    let entered = null;
    for (let t = 0; t < seconds; t += DT) {
      cam.x = speed * t;
      h.x = gap + drift * t;
      const p = cam.toScreen(h.x, h.z);
      const r = 108 * cam.scale();
      if (p.x > -r && p.x < 1920 + r && p.y > -r && p.y < 1080 + r) { entered = t; break; }
      if (first === null && arrowSpot(cam, h, 1920, 1080, 1, { x: speed, z: 0 })) first = t;
    }
    return { first, entered };
  };
  const headOn = fly(6, 40, -2);
  assert.ok(headOn.entered - headOn.first >= 1 - DT - 1e-9, `báo trước ${(headOn.entered - headOn.first).toFixed(2)} s`);
  const still = fly(0, 30, -2, 20);
  assert.ok(still.entered - still.first >= 1 - DT - 1e-9);
  assert.equal(fly(6, -30, 2).first, null, 'mảnh phía sau, người nhanh hơn');
  assert.equal(arrowSpot(cam, { type: 'H01', x: 30, z: 0, vx: 0, vz: 0 }, 1920, 1080, 1, { x: 6, z: 0 }), null, 'mảnh chưa trôi');

  // Vận tốc nhảy 6 → 15 → -15 → 6 trong lúc mảnh đang được báo: mũi tên không tắt giữa chừng.
  const arrows = createArrows();
  cam.x = 0;
  const h = { id: 'h', type: 'H01', x: 19, z: 0, vx: -2, vz: 0, radius: 1 };
  assert.equal(arrowSpot(cam, h, 1920, 1080, 1, { x: 0, z: 0 }), null);
  const speeds = [...Array(20).fill(6), ...Array(5).fill(0), ...Array(20).fill(6)];
  const shown = speeds.map((v) => arrows.draw(g, cam, [h], { vx: v, vz: 0 }, 1920, 1080, 1, DT).length);
  assert.ok(shown[0] === 1 && shown.every((n) => n === 1), shown.join(''));
});

test('mũi tên đòn sinh vật (luật 54): ngoài khung thì ở đúng cạnh và chỉ vào con vật, trong khung thì không, 16:9 và 3:1', async () => {
  const { attackSpot, createArrows } = await import('../src/render/hazard.mjs');
  const { createCamera, datRong, RONG_CHUAN } = await import('../src/core/camera.mjs');
  const { FLY, creatureHeight } = await import('../src/render/song.mjs');
  const g = new Proxy({}, { get: () => () => {}, set: () => true });
  const con = (id, x, z, phase = 'telegraph') => ({ id, speciesId: 'DL-G05', x, z, radius: 0.5, attack: phase && { name: 'eel_bite', phase, shape: 'cone', range: 2 } });
  try {
    for (const rong of [1920, 3240]) {
      datRong(rong);
      const cam = createCamera({ x: 0, z: 0, size: 4.2, smoothTime: 0, deadZone: 0 });
      const xa = rong / 100; // đủ để ra khỏi cạnh trái phải
      for (const [canh, x, z] of [['tren', 9, 9], ['duoi', -9, -9], ['phai', xa, -xa], ['trai', -xa, xa]]) {
        for (const phase of ['telegraph', 'active']) {
          const c = con('a', x, z, phase);
          const s = attackSpot(cam, c, rong, 1080);
          assert.ok(s, `${rong} ${canh} ${phase}`);
          const mep = { tren: s.y === 48, duoi: s.y === 1032, trai: s.x === 48, phai: s.x === rong - 48 };
          assert.deepEqual(Object.keys(mep).filter((k) => mep[k]), [canh], `${rong} ${JSON.stringify(s)}`);
          const p = cam.toScreen(x, z, FLY + creatureHeight(c) / 2);
          near(Math.atan2(p.y - s.y, p.x - s.x), s.a, 1e-9); // theo chỗ chiếu trên màn, không theo góc mặt phẳng
        }
        for (const phase of ['recover', null]) assert.equal(attackSpot(cam, con('a', x, z, phase), rong, 1080), null, 'hết đòn thì tắt');
      }
      assert.equal(attackSpot(cam, con('a', 1, 1), rong, 1080), null, 'trong khung thì không');
      // Trong khung mà nằm dưới một ô HUD: có mũi tên, đứng ngoài ô, chỉ vào con vật.
      const p = cam.toScreen(1, 1, FLY + creatureHeight(con('a')) / 2);
      const o = { l: p.x - 150, r: p.x + 150, t: p.y - 90, b: p.y + 90 };
      const s = attackSpot(cam, con('a', 1, 1), rong, 1080, [o]);
      assert.ok(s && (s.x <= o.l - 36 || s.x >= o.r + 36 || s.y <= o.t - 36 || s.y >= o.b + 36), JSON.stringify(s));
      // Ngoài khung mà chỗ đặt ở mép bị HUD chiếm: dời ra.
      const m = attackSpot(cam, con('a', 9, 9), rong, 1080, [{ l: rong / 2 - 200, r: rong / 2 + 200, t: 0, b: 120 }]);
      assert.ok(m.y === 48 && Math.abs(m.x - rong / 2) >= 236, `trượt dọc mép: ${JSON.stringify(m)}`);
    }
  } finally { datRong(RONG_CHUAN); }

  // Năm con cùng đánh: ba con gần nhất. Con vừa hết đòn thì mũi tên tắt ngay, con thập thò ở mép thì không nhấp nháy.
  const cam = createCamera({ x: 0, z: 0, size: 4.2, smoothTime: 0, deadZone: 0 });
  const arrows = createArrows();
  const ds = [12, 9, 11, 8, 10].map((d, i) => con(`c${i}`, d, d));
  const ve = (cs) => arrows.draw(g, cam, [], { x: 0, z: 0 }, 1920, 1080, 1, DT, cs);
  assert.deepEqual(ve(ds), ['c3', 'c1', 'c4']);
  ds[3].attack = null;
  assert.deepEqual(ve(ds), ['c1', 'c4', 'c2']);
  const nhay = con('n', 9, 9);
  const dem = Array.from({ length: 12 }, (_, i) => { Object.assign(nhay, i % 2 ? { x: 1, z: 1 } : { x: 9, z: 9 }); return ve([nhay]).length; });
  assert.ok(dem.every((n) => n === 1), dem.join(''));

  // Con vừa ra đòn vừa bị ngắm: mũi tên giữ chỗ như khi không có dấu, dấu đứng cạnh, không chồng.
  const { dauDich } = await import('../src/render/hazard.mjs');
  for (const [x, z] of [[9, 9], [-9, -9], [12, -12], [-12, 12]]) {
    const c = con('b', x, z);
    for (const hud of [[], [{ l: 700, t: 850, r: 1220, b: 1080 }]]) { // ô thứ hai: dãy ô trang bị ở giữa đáy
      const m = attackSpot(cam, c, 1920, 1080, hud);
      const d = dauDich(cam, c, 1920, 1080, hud, [{ l: m.x - 26, t: m.y - 26, r: m.x + 26, b: m.y + 26 }], m);
      const cach = Math.max(Math.abs(d.x - m.x), Math.abs(d.y - m.y));
      assert.ok(cach >= 62 && cach < 140, `${x},${z}: ${JSON.stringify([m, d])}`);
    }
    assert.deepEqual(createArrows().draw(g, cam, [], { x: 0, z: 0 }, 1920, 1080, 1, DT, [c], () => [], c), ['b', 'dich:b']);
  }
  assert.equal(dauDich(cam, con('b', 1, 1), 1920, 1080), null, 'đang thấy thì không dấu');
});

test('camera theo góc: 45, 45 ra đúng số cũ, toWorld là nghịch đảo ở mọi góc, W và D đúng hướng', async () => {
  const { createCamera, createProjection } = await import('../src/core/camera.mjs');
  const p = createProjection(45, 45);
  near(p.X(1, 0), 76.368, 0.001);
  near(p.X(0, 1), -76.368, 0.001);
  near(p.Y(1, 0, 0), -54, 1e-9);
  near(p.Y(0, 0, 1), -76.368, 0.001);
  for (const yawDeg of [0, 45, 135, 225, 315]) {
    for (const pitchDeg of [20, 45, 90]) {
      const cam = createCamera({ x: 7, z: -3, size: 8, yawDeg, pitchDeg });
      const at = cam.toScreen(11, 2);
      const back = cam.toWorld(at.x, at.y);
      near(back.x, 11, 1e-9);
      near(back.z, 2, 1e-9);
      const a = (yawDeg * Math.PI) / 180;
      const up = cam.toScreen(7 + Math.sin(a), -3 + Math.cos(a));
      const right = cam.toScreen(7 + Math.cos(a), -3 - Math.sin(a));
      near(up.x, 960, 1e-9);
      assert.ok(up.y < 540);
      near(right.y, 540, 1e-9);
      assert.ok(right.x > 960);
    }
  }
});

test('phím bay theo màn đang nhìn ở mọi góc, góc 45 giữ đúng số cũ', async () => {
  const { moveVector } = await import('../src/core/input.mjs');
  const { createCamera } = await import('../src/core/camera.mjs');
  assert.deepEqual(moveVector(new Set(['KeyW'])), moveVector(new Set(['KeyW']), 45));
  assert.deepEqual(moveVector(new Set(['KeyW', 'KeyD']), 45), { x: 1, z: 0 });
  for (const yaw of [0, 135, 225, 315]) {
    const cam = createCamera({ yawDeg: yaw });
    for (const [key, sx, sy] of [['KeyW', 0, -1], ['KeyD', 1, 0]]) {
      const v = moveVector(new Set([key]), yaw);
      const at = cam.toScreen(v.x, v.z);
      assert.equal(Math.sign(Math.round(at.x - 960)), sx);
      assert.equal(Math.sign(Math.round(at.y - 540)), sy);
    }
  }
});

// Mọi mặt đứng được vẽ phải quay về camera: đáy mặt đó nằm gần camera hơn tâm khối.
test('khối ở bốn hướng 45, 135, 225, 315: chỉ vẽ mặt quay về camera, vật gần vẽ sau', async () => {
  const { prism } = await import('../src/render/khoi.mjs');
  const { createCamera } = await import('../src/core/camera.mjs');
  const { sortScene, screenBox } = await import('../src/render/hinh.mjs');
  for (const yawDeg of [45, 135, 225, 315]) {
    const cam = createCamera({ yawDeg });
    const log = [];
    const g = fakeCanvas(1, 1, log).getContext('2d');
    prism(g, cam, footprint({ shape: 'box', x: 0, z: 0, w: 4, d: 2 }), 1, '#888888');
    const center = cam.toScreen(0, 0, 0).y;
    const faces = [];
    for (let i = 0; i < log.length; i++) if (log[i][0] === 'moveTo') faces.push([log[i], log[i + 1]]);
    assert.equal(faces.length, 3, `${yawDeg}: hai mặt bên và mặt trên`);
    for (const [a, b] of faces.slice(0, 2)) assert.ok((a[2] + b[2]) / 2 > center, `${yawDeg}: vẽ mặt quay đi`);
    const a = (yawDeg * Math.PI) / 180;
    const item = (id, t) => {
      const x = Math.sin(a) * t;
      const z = Math.cos(a) * t;
      const poly = footprint({ shape: 'box', x, z, w: 1, d: 1 });
      const proj = cam.proj();
      return { id, poly, box: screenBox(poly, 3, proj), key: proj.depth(x, z) };
    };
    assert.deepEqual(sortScene([item('gần', -1.2), item('xa', 1.2)], cam.proj()).map((i) => i.id), ['xa', 'gần'], `${yawDeg}`);
  }
});

test('đổi góc và cỡ khung không đổi mô phỏng, 45, 45 vẽ lại y như cũ', async () => {
  const { createRenderer } = await import('../src/render/render.mjs');
  const { loadModules, createWorld: make } = await import('../src/core/index.mjs');
  const run = async (angle) => {
    const world = await make(structuredClone(map), { seed: 3, modules: await loadModules(['params', 'map', 'hazard', 'player']) });
    const log = [];
    const renderer = createRenderer(fakeCanvas(1920, 1080, log), world.ctx, { makeCanvas: (w, h) => fakeCanvas(w, h), images: await fakeImages(ALL) });
    Object.assign(world.ctx.camera, angle);
    for (let i = 0; i < 60; i++) {
      world.step({ moveX: 0.707, moveZ: -0.707, dash: i === 10, aimX: 30, aimZ: 20, aimActive: true });
      log.length = 0;
      renderer.draw({ camera: world.ctx.camera, player: { ...world.ctx.player }, hazards: world.ctx.hazards, time: i * DT, dt: DT });
    }
    const p = world.ctx.player;
    return { state: [p.x, p.z, p.vx, p.vz, p.faceX, p.faceZ, p.oxygen, world.ctx.rng.next()], log: JSON.stringify(log), world, renderer };
  };
  const base = await run({});
  for (const angle of [{ yawDeg: 135, pitchDeg: 20 }, { yawDeg: 0, pitchDeg: 90 }, { yawDeg: 300, pitchDeg: 60, userSize: 20 }]) {
    const other = await run(angle);
    assert.deepEqual(other.state, base.state, JSON.stringify(angle));
    assert.ok(other.log.length > 1000);
  }
  assert.equal((await run({ yawDeg: 45, pitchDeg: 45 })).log, base.log);
});

test('bảng camera: kẹp giới hạn, mặc định trả về Camera.Size, 3 ô lưu còn sau khi mở lại, dữ liệu hỏng thì bỏ', async () => {
  const { createViewControl, STORE_KEY } = await import('../src/render/goc-nhin.mjs');
  const { createCamera } = await import('../src/core/camera.mjs');
  const box = new Map();
  const storage = { getItem: (k) => box.get(k) ?? null, setItem: (k, v) => box.set(k, v) };
  const cam = createCamera();
  const view = createViewControl(cam, { storage, baseSize: () => 6 });
  view.set({ yaw: -30, pitch: 5, size: 99 });
  assert.deepEqual(view.get(), { yaw: 330, pitch: 20, size: 20 });
  assert.equal(cam.userSize, 20);
  view.save(1);
  view.reset();
  assert.deepEqual(view.get(), { yaw: 45, pitch: 45, size: 6 });
  assert.equal(cam.userSize, null);
  assert.ok(view.isDefault());
  view.top();
  assert.equal(cam.pitchDeg, 90);
  view.zoom(-3);
  assert.ok(cam.size < 6);
  const again = createViewControl(createCamera(), { storage });
  assert.equal(again.slot(0), null);
  assert.deepEqual(again.slot(1), { yaw: 330, pitch: 20, size: 20 });
  again.load(1);
  assert.equal(again.get().yaw, 330);
  box.set(STORE_KEY, '{hỏng');
  assert.equal(createViewControl(createCamera(), { storage }).slot(1), null);
  assert.equal(createViewControl(createCamera(), { storage: { getItem: () => { throw new Error('chặn'); } } }).slot(0), null);
});

test('input chơi: chuột trái là bắn, 1 đến 4 và con lăn đổi ô, bảng camera mở thì con lăn không đổi ô', async () => {
  const { emptyInput } = await import('../src/core/world.mjs');
  const target = new EventTarget();
  const canvas = new EventTarget();
  const input = createInput(target, { toCanvas: () => ({ x: 960, y: 540 }), canvas });
  const fire = (type, props, on = canvas) => {
    const e = Object.assign(new Event(type, { cancelable: true }), props);
    Object.defineProperty(e, 'target', { value: on }); // như sự kiện nổi từ phần tử lên window
    target.dispatchEvent(e);
  };
  const cam = createCamera();
  assert.deepEqual(Object.keys(input.read(cam)).sort(), Object.keys(emptyInput()).sort());
  fire('mousedown', { button: 0 });
  fire('keydown', { code: 'Digit3' });
  fire('wheel', { deltaY: 120 });
  let got = input.read(cam);
  assert.deepEqual([got.fire, got.fireHeld, got.slot, got.slotStep], [true, true, 3, 1]);
  got = input.read(cam);
  assert.deepEqual([got.fire, got.fireHeld, got.slot, got.slotStep], [false, true, 0, 0], 'vừa nhấn chỉ tính một bước');
  fire('mouseup', { button: 0 });
  assert.equal(input.read(cam).fireHeld, false);
  fire('mousedown', { button: 2 });
  fire('mousedown', { button: 0 }, {}); // bấm lên bảng, menu
  fire('wheel', { deltaY: -120 }, {});
  got = input.read(cam);
  assert.deepEqual([got.fire, got.fireHeld, got.slotStep], [false, false, 0]);
  cam.panelOpen = true;
  fire('wheel', { deltaY: -120 });
  assert.equal(input.read(cam).slotStep, 0);
  cam.panelOpen = false;
  assert.equal(input.read(cam).slotStep, 0, 'lăn lúc bảng mở không dồn lại');
});

test('thứ tự bước theo ctx.game.where: đi chuyến bỏ trade, ở cảng chỉ trade và metrics, ở trạm chỉ tram', async () => {
  const { MODULE_ORDER, createWorld: make } = await import('../src/core/world.mjs');
  assert.deepEqual(MODULE_ORDER, ['params', 'game', 'map', 'hazard', 'gear', 'creature', 'player', 'trade', 'metrics', 'tram']);
  const ran = [];
  const modules = Object.fromEntries(MODULE_ORDER.map((n) => [n, { step: () => ran.push(n) }]));
  const world = await make(structuredClone(map), { modules });
  const trip = MODULE_ORDER.filter((n) => n !== 'trade' && n !== 'tram');
  for (const [game, want] of [[null, trip], [{ where: 'trip' }, trip], [{ where: 'port' }, ['trade', 'metrics']], [{ where: 'station' }, ['tram']]]) {
    world.ctx.game = game;
    ran.length = 0;
    world.step({});
    assert.deepEqual(ran, want, JSON.stringify(game));
  }
  assert.equal(world.ctx.tick, 4);
});

// Chế độ Chơi giả: đủ nhánh ctx mà phần vẽ đọc, không cần module sinh vật hay trang bị.
function playScene(extra = {}) {
  return (ctx) => {
    const me = ctx.player;
    // HUD và lời nhắc đọc cả tiến độ trong ngày, nên cần đủ trường như ván thật.
    ctx.game = { where: 'trip', day: 1, phase: 'morning', flags: {}, milestones: {}, rooms: {}, equipment: {}, loadout: [], storage: { items: {}, specimens: [] } };
    const c = (id, over) => ({ id, groupId: id.split(':')[0], speciesId: 'DL-G04', x: me.x + 2, z: me.z + 1, faceDeg: 0, radius: 0.3, hp: 10, maxHp: 10, state: 'drift', attack: null, ...over });
    ctx.creatures = [c('a:0', {}), c('b:0', { speciesId: 'DL-G05', x: me.x - 2, hp: 4, state: 'held' })];
    ctx.boss = null;
    ctx.c1 ??= { ItemDefinition: [{ ItemDefinitionID: 'SMP-101', NameKey: 'Mẫu thử' }, { ItemDefinitionID: 'SMP-999', NameKey: 'Mẫu cảnh khác' }], Recipe: [] };
    ctx.drops = [{ id: 'drop:1', scene: ctx.map.scene ?? 'wake', x: me.x + 1, z: me.z - 1, stack: { itemId: 'SMP-101', qty: 2 } },
      { id: 'drop:2', scene: 'khac', x: me.x, z: me.z, stack: { itemId: 'SMP-999', qty: 1 } }];
    ctx.gear = { beam: { state: 'holding', targetId: 'b:0', progress: 0.5, grace: 1 }, mining: { nodeId: null } };
    Object.assign(ctx, extra);
  };
}
const written = (log) => log.filter((c) => c[0] === 'fillText').map((c) => c[1]);

test('chế độ Chơi: vẽ con vật thật thay điểm sinh, thanh HP, đồ rơi đúng cảnh, tia Tether và vòng bắt', async () => {
  const shot = await inCinder({ x: 16, z: 15 }, { prepare: playScene() });
  const words = written(shot.log);
  assert.ok(words.includes('Sting Krill') && words.includes('Arc Eel'), words.join(' '));
  assert.ok(words.includes('Mẫu thử x2') && !words.includes('Mẫu cảnh khác x1'), 'đồ rơi của cảnh khác không vẽ: ' + words);
  assert.ok(!words.some((t) => String(t).startsWith('SMP-')), 'chế độ Chơi không hiện mã');
  const arcs = shot.log.filter((c) => c[0] === 'arc');
  assert.ok(arcs.some((c) => near2(c[5] - c[4], 3.2)), 'vòng bắt quay tới đúng tiến độ 0,5 (log làm tròn 1 số lẻ)');
  const rects = shot.log.filter((c) => c[0] === 'fillRect' && c[4] === 5);
  assert.deepEqual(rects.map((c) => Math.round(c[3] * 10) / 10), [18.4], 'chỉ con đã mất máu có thanh HP (4/10 của 46 px)');

  const bare = await inCinder({ x: 16, z: 15 }, { prepare: playScene({ creatures: [], drops: [], gear: null }) });
  assert.ok(!written(bare.log).includes('Sting Krill'));
});

test('chế độ Chơi: vùng báo đòn đúng hình, Scrapmaw lộ lõi có chữ và không có thanh HP', async () => {
  const { attackPoly, attacksOf } = await import('../src/render/song.mjs');
  const line = attackPoly({ shape: 'line', x: 1, z: 1, dirDeg: 0, range: 4, radius: 0.5 });
  assert.deepEqual(line.map((p) => p.map((v) => Math.round(v * 100) / 100)), [[1, 1.5], [5, 1.5], [5, 0.5], [1, 0.5]]);
  const cone = attackPoly({ shape: 'cone', x: 0, z: 0, dirDeg: 90, range: 4, coneDeg: 120 });
  assert.equal(cone.length, 14);
  for (const [x, z] of cone.slice(1)) near(Math.hypot(x, z), 4);
  assert.ok(cone.slice(1).every(([, z]) => z >= 2 - 1e-9), 'nón 120 độ quanh hướng +z');
  for (const [x, z] of attackPoly({ shape: 'circle', x: 2, z: 3, range: 2.5 })) near(Math.hypot(x - 2, z - 3), 2.5);
  const at = (phase) => ({ phase, shape: 'circle', x: 0, z: 0, range: 1 });
  assert.equal(attacksOf({ creatures: [{ attack: at('telegraph') }, { attack: at('recover') }, { attack: null }], boss: { core: { attack: at('active') } } }).length, 2);

  const boss = { state: 'p2', x: 18, z: 15, exposed: true, exposedTime: 3, anchors: [{ id: 'NEO-N', x: 17, z: 17, broken: true }], core: { x: 20, z: 15, range: 4, ready: true, attack: null } };
  const body = { id: 'BS-1', groupId: 'BS-1', speciesId: 'BS-1', part: 'body', x: 18, z: 15, faceDeg: 180, radius: 1.4, hp: 5, maxHp: 60, state: 'alert', attack: null };
  const shot = await inCinder({ x: 16, z: 15 }, { prepare: playScene({ creatures: [body], boss, gear: null, drops: [] }) });
  assert.ok(!written(shot.log).includes('LÕI LỘ'), 'lõi mở nói bằng hình vỏ (nhac.mjs), không ghi chữ');
  assert.equal(shot.log.filter((c) => c[0] === 'fillRect' && c[4] === 5).length, 0, 'Scrapmaw không có thanh HP');
});

test('dây điện H02: tia nối đúng hai cọc, không ra ngoài vùng trúng, tắt thì không vẽ gì', async () => {
  const { tiaDien, drawHazardFloor, drawHazardOutline } = await import('../src/render/hazard.mjs');
  for (let nhip = 0; nhip < 20; nhip++) {
    const tia = tiaDien('CINDER:H02:0', nhip, 9);
    assert.deepEqual([tia[0], tia.at(-1)], [[0, 0], [1, 0]]);
    assert.ok(tia.every(([, l]) => Math.abs(l) <= 1));
  }
  assert.deepEqual(tiaDien('A', 3, 9), tiaDien('A', 3, 9));
  const loi = new Proxy({}, { get: () => () => assert.fail('đã vẽ'), set: () => assert.fail('đã vẽ') });
  const h = { id: 'A', type: 'H02', phase: 'idle', startX: 0, startZ: 0, endX: 4, endZ: 0 };
  drawHazardFloor(loi, {}, h, 1);
  drawHazardOutline(loi, {}, h, 1);
});

// Số hình của rìa mà ria.mjs đưa ra ở map.rim.decor. Lấy từ JSON để test không tự đặt số.
function rimLook() {
  const o = map.MapBounds.OpenRim;
  const s = o.FlowStreak;
  return {
    margin: o.DecorMargin,
    coverage: o.DebrisCoverage.map((r) => ({ from: r.FromDistance, to: r.ToDistance, l2: r.L2CoveragePercent, l3: r.L3CoveragePercent })),
    streak: { from: s.FromDistance, to: s.ToDistance, per100: s.CountPer100SquareU, length: s.Length, width: s.MaxWidth, flowSpeed: s.Speed },
  };
}
const rimBase = () => {
  const { Min, Max } = map.MapBounds.OpenRim.BaseArea;
  return { minX: Min[0], minZ: Min[1], maxX: Max[0], maxZ: Max[1] };
};
const openRim = () => ({ mode: 'open', base: rimBase(), maxSpeed: map.MapBounds.OpenRim.PushSpeed, decor: rimLook() });

test('rìa mở: mảnh nền phủ ra ngoài vùng gốc, thưa dần theo khoảng cách, hết sau DecorMargin', () => {
  const chunks = map.FallbackLayout.Cells.map((c) => ({ id: c.ChunkID, x: c.GridPosition[0] * 40, z: c.GridPosition[1] * 24, w: 40, d: 24 }));
  // Dải hẹp chỉ chứa vài mảnh to, nên lấy trung bình nhiều seed.
  const decors = Array.from({ length: 12 }, (_, k) => buildDecor(map, { chunks, seed: k, rim: openRim() }, createRng(k), {}));
  // Dải cách vùng gốc from đến to u, gộp phía nam và phía bắc cho đỡ nhiễu.
  const base = rimBase();
  const { margin, coverage: bands } = rimLook();
  const coverIn = (layer, from, to) => decors.reduce((sum, decor) => {
    const f = decor[layer].profile.Parallax;
    const inside = (p) => {
      const x = (p.x - (1 - f) * p.ax) / f;
      const z = (p.z - (1 - f) * p.az) / f;
      const d = Math.max(base.minZ - z, z - base.maxZ);
      return x >= 12 && x < 144 && d > from && d <= to;
    };
    return sum + decor[layer].pieces.filter(inside).reduce((s, p) => s + p.variant.area, 0) / (f * f * 132 * (to - from) * 2) / decors.length;
  }, 0);
  // Khu cạnh đó thưa hơn dải thì theo khu: trong khoảng dải này phủ không quá số của dải, và có mảnh.
  for (const layer of ['L2', 'L3']) {
    for (const r of bands) {
      const got = coverIn(layer, r.from, r.to) * 100;
      const want = r[layer.toLowerCase()];
      assert.ok(got > 0.5 && got < want + 1.5, `${layer} cách ${r.from} đến ${r.to} u: phủ ${got.toFixed(1)}, cần ${want}`);
    }
  }
  assert.ok(coverIn('L2', margin + 1, margin + 24) < 0.01, 'L2 ngoài DecorMargin');
});

test('rìa mở: ở biên cứng L3, L4 vẫn kín tới mép màn, lề 48 hay 24 đều vậy', async () => {
  const { layerReach, RIM_CAM_OUT } = await import('../src/render/lop.mjs');
  const chunks = map.FallbackLayout.Cells.map((c) => ({ id: c.ChunkID, x: c.GridPosition[0] * 40, z: c.GridPosition[1] * 24, w: 40, d: 24 }));
  const base = rimBase();
  const away = (x, z) => Math.hypot(Math.max(base.minX - x, 0, x - base.maxX), Math.max(base.minZ - z, 0, z - base.maxZ));
  const p = createCamera().proj();
  for (const margin of [48, 24]) {
    const rim = openRim();
    rim.decor.margin = margin;
    const decor = buildDecor(map, { chunks, seed: 5, rim }, createRng(5), {});
    for (const layer of ['L3', 'L4']) {
      const { profile, pieces } = decor[layer];
      const f = profile.Parallax;
      // Xa nhất mà một góc màn nhìn tới được trong lớp này, người ở ba phía mở.
      let need = 0;
      for (const [cx, cz] of [[base.minX - RIM_CAM_OUT, 36], [70, base.minZ - RIM_CAM_OUT], [70, base.maxZ + RIM_CAM_OUT]]) {
        for (const sx of [0, 1920]) for (const sy of [0, 1080]) for (const h of profile.HeightRange) {
          const side = (sx - 960) / 108;
          const depth = (-(sy - 540) / 108 - p.cb * h) / p.sb;
          need = Math.max(need, away(cx + (side * p.ca + depth * p.sa) / f, cz + (depth * p.ca - side * p.sa) / f));
        }
      }
      assert.ok(layerReach(margin, profile) >= need, `${layer} lề ${margin}: rải tới ${layerReach(margin, profile).toFixed(1)}, cần ${need.toFixed(1)}`);
      // Mảnh thật sự có ở dải ngoài lề, không chỉ là con số. Mảnh trôi theo camera nên đo ở chỗ rải (x / f).
      const outer = pieces.filter((q) => away((q.x - (1 - f) * q.ax) / f, (q.z - (1 - f) * q.az) / f) > need - 8);
      // Tính theo diện tích vì mảng L3 to gấp bốn từ GD-113: 100 u2 bằng năm mảnh cỡ cũ.
      const phu = outer.reduce((s, q) => s + q.variant.area, 0);
      assert.ok(outer.length >= 3 && phu >= 100, `${layer} lề ${margin}: chỉ ${outer.length} mảnh, ${phu.toFixed()} u2 ở dải ngoài cùng`);
    }
  }
});

test('mảnh L2: cạnh theo LayerScatter, không chồng nhau, cách nhau ít nhất MinGap', async () => {
  const { apart } = await import('../src/render/lop.mjs');
  const chunks = map.FallbackLayout.Cells.map((c) => ({ id: c.ChunkID, x: c.GridPosition[0] * 40, z: c.GridPosition[1] * 24, w: 40, d: 24 }));
  const decor = buildDecor(map, { chunks, seed: 2 }, createRng(2), {});
  const scatter = map.LayerScatter.find((o) => o.LayerID === 'L2');
  const f = decor.L2.profile.Parallax;
  const boxes = decor.L2.pieces.map((p) => ({
    x: p.x - (1 - f) * p.ax, z: p.z - (1 - f) * p.az,
    half: p.variant.half ?? [8, 5], axis: p.variant.axis ?? [1, 0], landmark: p.landmark, ext: p.variant.ext, amp: p.amp,
  }));
  const longest = Math.max(...scatter.PieceSizes.map((s) => s.Max), ...map.LayerCoverage.map((c) => c.L2PieceSize?.[1] ?? 0));
  for (const b of boxes.filter((o) => !o.landmark)) {
    assert.ok(b.ext.w <= longest + 1e-9 && b.ext.d >= 0.8 - 1e-9 && b.ext.d <= b.ext.w + 1e-9, `${b.ext.w} x ${b.ext.d}`);
    assert.ok(2 * b.amp < scatter.MinGap, 'trôi không lấp hết khe');
  }
  boxes.sort((a, b) => a.x - b.x);
  for (let i = 0; i < boxes.length; i++) {
    for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i];
      const b = boxes[j];
      if (b.x - a.x > 16) break;
      assert.ok(apart(a, b, scatter.MinGap - 1e-9), `mảnh ${i} và ${j} sát nhau`);
    }
  }
});

test('dòng bụi: dải quanh viền, chảy về vùng gốc, đang cuốn thì theo hướng cuốn', async () => {
  const { streaksIn } = await import('../src/render/bui.mjs');
  const open = { rim: openRim() };
  const base = rimBase();
  const { streak } = rimLook();
  const inside = { minX: base.minX + 20, maxX: base.maxX - 20, minZ: base.minZ + 20, maxZ: base.maxZ - 20 };
  assert.deepEqual(streaksIn(open, inside, 3), [], 'trong map không có vệt');
  const south = { minX: 20, maxX: 100, minZ: base.minZ - streak.to, maxZ: base.minZ };
  const list = streaksIn(open, south, 3);
  assert.ok(list.length > 20, `${list.length} vệt`);
  for (const s of list) {
    assert.ok(s.z > s.tz, 'phía nam map thì vệt chảy lên, đuôi ở sau');
    const len = Math.hypot(s.x - s.tx, s.z - s.tz);
    assert.ok(len >= streak.length[0] - 1e-9 && len <= streak.length[1] + 1e-9, `dài ${len}`);
    assert.ok(s.width > 0 && s.width <= streak.width + 1e-9 && s.alpha >= 0 && s.alpha <= 1);
  }
  assert.deepEqual(streaksIn(open, south, 3), list, 'cùng giờ cùng kết quả');
  const later = streaksIn(open, south, 3.02);
  const moved = later.filter((s, k) => s.z > list[k].z).length;
  assert.ok(moved > later.length * 0.8, 'trôi về phía map');
  const weak = streaksIn(open, south, 3, { active: true, x: -1, z: 0, speed: 1 });
  const swept = streaksIn(open, south, 3, { active: true, x: -1, z: 0, speed: 12 });
  assert.ok(swept.length > weak.length * 1.5 && weak.length >= list.length, `dày theo speed: ${list.length}, ${weak.length}, ${swept.length}`);
  assert.ok(swept[0].width > weak[0].width);
  assert.ok(swept.length >= list.length && swept.every((s) => s.tx > s.x && Math.abs(s.tz - s.z) < 1e-9), 'đang cuốn thì theo hướng cuốn');
  assert.deepEqual(streaksIn({ rim: { ...openRim(), mode: 'wall' } }, south, 3), []);
  assert.deepEqual(streaksIn({ rim: { mode: 'open', base } }, south, 3), [], 'chưa có số thì không vẽ');
});

test('biến thể theo ô: đúng tỷ lệ weight, cố định theo mã khối, mặt và ô', async () => {
  const { cellVariant, readImage } = await import('../src/render/anh.mjs');
  const cells = [{ weight: 25 }, { weight: 15 }];
  const count = [0, 0, 0];
  for (let i = 0; i < 4000; i++) count[cellVariant(cells, 'G-M01:V' + (i % 40), 'top', i, 0) + 1]++;
  assert.ok(Math.abs(count[1] / 4000 - 0.25) < 0.03 && Math.abs(count[2] / 4000 - 0.15) < 0.03, count.join(', '));
  assert.equal(cellVariant(cells, 'v1', 2, 3, 0), cellVariant(cells, 'v1', 2, 3, 0));
  const row = { type: 'block', top: 'a.png', side: 'b.png' };
  assert.equal(readImage(row).cells, undefined, 'không khai cells thì như cũ');
  assert.equal(readImage({ ...row, cells: [{ top: 'c.png', weight: 25 }] }).cells.length, 1);
  assert.equal(readImage({ ...row, cells: [{ weight: 25 }] }), null);
  assert.equal(readImage({ ...row, cells: [{ top: '../c.png', weight: 25 }] }), null);
});

test('biến thể theo ô trong phần vẽ: tô đè lên hình gốc, hỏng một ô thì khối vẫn có hình', async () => {
  const at = { x: 20, z: 36 };
  const block = { type: 'block', top: 'top.png', side: 'side.png' };
  const use = { Wreck: ['khoi'] };
  const plain = await flyAndDraw({ images: await fakeImages({ images: { khoi: block }, use }), steps: 1, at });
  const cells = [{ top: 'top_b.png', side: 'side_b.png', weight: 100 }];
  const mixed = await flyAndDraw({ images: await fakeImages({ images: { khoi: { ...block, cells } }, use }), steps: 1, at });
  assert.ok(patterned(mixed.log, 'top_b.png').length > 0 && patterned(mixed.log, 'side_b.png').length > 0);
  assert.ok(patterned(mixed.log, 'top.png').length === patterned(plain.log, 'top.png').length, 'hình gốc vẫn tô cả mặt');
  const warnings = [];
  const broken = await fakeImages({ images: { khoi: { ...block, cells: [{ top: 'thieu.png', side: 'side_b.png', weight: 100 }] } }, use }, warnings);
  const shot = await flyAndDraw({ images: broken, steps: 1, at });
  assert.ok(patterned(shot.log, 'top.png').length > 0 && patterned(shot.log, 'side_b.png').length > 0);
  assert.equal(warnings.length, 1);
});

test('HUD-20: tám trạng thái, mỗi trạng thái một chữ, hết giờ thì ẩn', async () => {
  const { moHinhBat } = await import('../src/render/bat.mjs');
  const { DT: STEP } = await import('../src/core/loop.mjs');
  const moth = { id: 'c1', speciesId: 'DL-G01', x: 3, z: 4, radius: 0.3, state: 'drift', stasisTime: 0 };
  const eel = { ...moth, id: 'c2', speciesId: 'DL-G05', state: 'stasis', stasisTime: 4 };
  const beam = (state, grace) => ({ state, targetId: 'c1', progress: 0.5, grace, graceMax: 1 });
  const ctx = { creatures: [moth], gear: { tick: 1000, beam: beam('holding', 1), feedback: [] } };
  const kinds = () => moHinhBat(ctx).map((i) => `${i.kind}:${i.label}`);
  assert.deepEqual(kinds(), ['holding:Đang bắt']);
  ctx.gear.beam = beam('slipping', 0.5);
  assert.deepEqual(kinds(), ['slipping:Giữ lại!']);
  ctx.gear.beam = beam('slipping', 0.3);
  assert.deepEqual(kinds(), ['leaving:Sắp thoát']);
  ctx.gear.beam = { state: 'idle', targetId: null, progress: 0, grace: 0, graceMax: 0 };
  const ago = (seconds) => ctx.gear.tick - Math.round(seconds / STEP);
  const item = (kind, seconds) => ({ kind, id: 'x-' + kind, speciesId: 'DL-G01', x: 1, z: 1, star: 2, kg: 1.5, tick: ago(seconds) });
  ctx.gear.feedback = [item('escaped', 0.5), item('captured', 1.5), item('dead', 0.1), item('immune', 0)];
  assert.deepEqual(kinds(), ['escaped:Thoát', 'captured:Driftmoth', 'dead:Mẫu chết: Driftmoth', 'immune:Chỉ gây sát thương']);
  ctx.gear.feedback = [item('escaped', 1.1), item('captured', 2.1), item('immune', 1.1)];
  assert.deepEqual(kinds(), [], 'Thoát và miễn nhiễm ẩn sau 1 giây, thẻ bắt được sau 2 giây');
  ctx.gear.feedback = [];
  ctx.creatures = [moth, eel];
  const memory = new Map();
  assert.equal(moHinhBat(ctx, memory)[0].left, 1);
  eel.stasisTime = 1;
  assert.equal(moHinhBat(ctx, memory)[0].left, 0.25, 'vòng cạn dần');
  eel.state = 'drift';
  assert.deepEqual(moHinhBat(ctx, memory), []);
  assert.equal(memory.size, 0);
});

test('HUD-20: vẽ được cả tám trạng thái, chữ nằm trong lề dù con vật ở ngoài màn, không dùng cyan', async () => {
  const { createCaptureHud } = await import('../src/render/bat.mjs');
  const log = [];
  const g = fakeCanvas(1920, 1080, log).getContext('2d');
  const cam = { scale: () => 1, toScreen: (x, z) => ({ x: x * 108, y: z * 108 }) };
  const moth = { id: 'c1', speciesId: 'DL-G01', x: -40, z: 30, radius: 0.3, state: 'drift', stasisTime: 0 };
  const item = (kind) => ({ kind, id: kind, speciesId: 'DL-G01', x: 50, z: -20, star: 3, kg: 1, tick: 10 });
  // Thẻ bắt được hiện sau khi con vật đã thu về (0,4 giây).
  const late = (kind) => ({ ...item(kind), tick: kind === 'captured' ? -20 : 10 });
  const ctx = {
    creatures: [moth, { ...moth, id: 'c2', state: 'stasis', stasisTime: 2 }],
    gear: { tick: 10, beam: { state: 'slipping', targetId: 'c1', progress: 0.4, grace: 0.1, graceMax: 1 }, feedback: ['escaped', 'captured', 'dead', 'immune'].map(late) },
  };
  createCaptureHud()(g, cam, ctx, { x: 5, z: 5 }, 1);
  ctx.gear.beam.state = 'holding';
  createCaptureHud()(g, cam, ctx, { x: 5, z: 5 }, 1);
  ctx.gear.beam.grace = 0.9;
  ctx.gear.beam.state = 'slipping';
  createCaptureHud()(g, cam, ctx, { x: 5, z: 5 }, 1);
  const words = written(log);
  for (const text of ['Đang bắt', 'Giữ lại!', 'Sắp thoát', 'Thoát', 'Driftmoth', '★★★', '+1 kg', 'Mẫu chết: Driftmoth', 'Chỉ gây sát thương', 'Tê liệt']) {
    assert.ok(words.includes(text), `thiếu chữ ${text}: ${words}`);
  }
  assert.ok(!/50DCFF/i.test(JSON.stringify(log)), 'vòng không dùng cyan');
  for (const [op, text, x, y] of log.filter((c) => c[0] === 'fillText')) {
    assert.ok(x >= 96 && x <= 1920 - 96 && y >= 54 && y <= 1080 - 54, `${text} ở ${x}, ${y}`);
  }
});

test('mặt hẹp hơn một ô thì tâm ô trùng tâm mặt, khối không có biến thể thì giữ độ lệch cũ', async () => {
  const { cellOffset } = await import('../src/render/anh.mjs');
  const off = cellOffset(1.5, 2.2, 4, [{}]);
  assert.ok(Math.abs(off + 2.2 / 2 - 2) < 1e-9, 'tâm mặt rơi đúng giữa ô 0');
  assert.equal(cellOffset(1.5, 4, 4, [{}]), 1.5);
  assert.equal(cellOffset(1.5, 2, 4, undefined), 1.5);
});

test('dòng bụi tính từ mép dải bay tự do, đổi mép lúc đang bay thì dải đi theo', async () => {
  const { streaksIn } = await import('../src/render/bui.mjs');
  const rim = openRim();
  const area = { minX: -60, maxX: -6, minZ: 10, maxZ: 60 };
  const nearest = (edge) => {
    rim.edge = edge;
    const list = streaksIn({ rim }, area, 0);
    assert.ok(list.length, 'có vệt');
    return list;
  };
  const free = { ...rimBase(), minX: rimBase().minX - 20 };
  nearest(undefined);
  // Dải tự do rộng ra thì sát map thưa đi, chỗ dày nhất lùi ra ngoài viền mới.
  const by = (list, keep) => list.filter((v) => keep(v.x)).length;
  const sat = (x) => x > rimBase().minX - 6;
  const xa = (x) => x < free.minX - 3;
  assert.ok(by(nearest(free), sat) < by(nearest(undefined), sat));
  assert.ok(by(nearest(free), xa) > 0 && by(nearest(undefined), xa) === 0);
});

test('dòng bụi trong dải bay tự do: thưa ở mép trong, dày dần tới viền, ngoài viền dày nhất, đậm không quá 40%', async () => {
  const { streaksIn } = await import('../src/render/bui.mjs');
  const base = rimBase();
  const edge = { ...base, minZ: base.minZ - 8 };
  const rim = { ...openRim(), edge };
  // Đếm theo chỗ đứng của vệt trong dải z, gộp nhiều thời điểm cho đỡ nhiễu.
  const count = (lo, hi, flow = null) => {
    let n = 0;
    for (let k = 0; k < 40; k++) {
      for (const s of streaksIn({ rim }, { minX: 0, maxX: 150, minZ: edge.minZ - 16, maxZ: base.minZ + 20 }, k * 0.37, flow)) {
        assert.ok(s.alpha <= 0.4 + 1e-9, `đậm ${s.alpha}`);
        assert.ok(s.z <= base.minZ + 1 + 1e-9, `lấn vào map tới z ${s.z}`);
        if (s.z >= lo && s.z < hi) n++;
      }
    }
    return n;
  };
  const inner = count(base.minZ - 3, base.minZ);
  const near = count(edge.minZ, edge.minZ + 3);
  const out = count(edge.minZ - 6, edge.minZ - 3);
  assert.ok(inner > 0 && inner < near * 0.75, `mép trong ${inner}, gần viền ${near}`);
  assert.ok(near < out, `gần viền ${near}, ngoài viền ${out}`);
  count(edge.minZ, base.minZ, { active: true, x: 0, z: 1, speed: 12 });
  // Dải rộng 0: vệt có ngay ở viền.
  const closed = streaksIn({ rim: { ...openRim(), edge: base } }, { minX: 0, maxX: 150, minZ: base.minZ - 2, maxZ: base.minZ }, 1);
  assert.ok(closed.length > 10, `${closed.length} vệt sát viền`);
});

test('HUD-20: miễn tê liệt có chữ riêng, không ghi câu của Tether', async () => {
  const { moHinhBat } = await import('../src/render/bat.mjs');
  const hit = (by) => ({ creatures: [], gear: { tick: 5, beam: { state: 'idle' }, feedback: [{ kind: 'immune', by, id: 'c', speciesId: 'DL-G05', x: 1, z: 1, tick: 5 }] } });
  assert.equal(moHinhBat(hit('stasis'))[0].label, 'Không tê liệt được');
  assert.equal(moHinhBat(hit('tether'))[0].label, 'Chỉ gây sát thương');
});

// ---- Đêm và nhãn trên đồ ----

// Một khung đứng yên tại chỗ. choi: chạy như chế độ Chơi với dữ liệu game tối thiểu.
async function frameAt(at, { choi = null, images = null, prepare } = {}) {
  const { createRenderer } = await import('../src/render/render.mjs');
  const { loadModules, createWorld: make } = await import('../src/core/index.mjs');
  const world = await make(structuredClone(map), { seed: 3, modules: await loadModules(['params', 'map', 'hazard', 'player']) });
  const { ctx } = world;
  const log = [];
  const renderer = createRenderer(fakeCanvas(1920, 1080, log), ctx, { makeCanvas: (w, h) => fakeCanvas(w, h), images });
  const spot = typeof at === 'function' ? at(ctx) : at;
  ctx.events.emit('player:teleport', spot);
  world.step({});
  if (choi) {
    ctx.game = { where: 'trip', day: 1, phase: 'morning', flags: { night: !!choi.night }, milestones: {}, rooms: {}, equipment: {}, loadout: [], storage: { items: {}, specimens: [] } };
    ctx.c1 ??= { ItemDefinition: [{ ItemDefinitionID: 'RES-101', NameKey: 'Mảnh vỏ Cradle' }], Recipe: [] };
  }
  prepare?.(ctx);
  renderer.draw({ camera: ctx.camera, player: { ...ctx.player }, hazards: ctx.hazards, time: 0, dt: DT });
  return { ctx, log };
}
const chuDaViet = (log) => log.filter((c) => c[0] === 'fillText').map((c) => c[1]);
const styles = (log) => new Set(log.filter((c) => c[0] === 'fillStyle').map((c) => c[1]));
const fullRects = (log) => log.filter((c) => c[0] === 'fillRect' && c[3] === 1920 && c[4] === 1080).length;

test('đêm: chỉ chế độ Chơi đi đêm mới tối, mức tối chỉnh được và chặn ở 0,9', async () => {
  const { nightLevel, nightColor, sparseOut, NIGHT_KEEP } = await import('../src/render/dem.mjs');
  const night = { game: { flags: { night: true } }, params: {} };
  assert.equal(nightLevel({ game: null, params: {} }), 0);
  assert.equal(nightLevel({ game: { flags: { night: false } }, params: {} }), 0);
  assert.equal(nightLevel(night), 0.55);
  assert.equal(nightLevel({ ...night, params: { 'Night.Darkness': 0.3 } }), 0.3);
  assert.equal(nightLevel({ ...night, params: { 'Night.Darkness': 5 } }), 0.9);
  assert.equal(nightLevel({ ...night, params: { 'Night.Darkness': 0 } }), 0);
  assert.equal(nightColor('#808080', 0), '#808080');
  assert.ok(parseInt(nightColor('#808080', 0.55).slice(1, 3), 16) < 0x60);
  const ids = Array.from({ length: 1000 }, (_, i) => 'L3:' + i);
  const kept = ids.filter((id) => !sparseOut(id)).length / ids.length;
  assert.ok(Math.abs(kept - NIGHT_KEEP) < 0.06, 'giữ ' + kept);
});

test('đêm: phủ nền một lớp, vật rắn pha màu, vật nhặt và người giữ nguyên, lớp nền thưa hơn', async () => {
  const at = (ctx) => ({ x: ctx.map.nodes[0].x + 1, z: ctx.map.nodes[0].z });
  const day = await frameAt(at, { choi: {} });
  const night = await frameAt(at, { choi: { night: true } });
  assert.equal(fullRects(night.log), fullRects(day.log) + 1);
  const node = day.ctx.data.GreyboxShape.find((r) => r.ShapeID === 'Node' || r.Role === 'Node')?.Color;
  if (node) assert.ok(styles(day.log).has(node) && styles(night.log).has(node), 'mỏ phải giữ màu ban ngày');
  assert.ok(styles(day.log).has('#FFFFFF') && styles(night.log).has('#FFFFFF'));
  const images = (log) => log.filter((c) => c[0] === 'drawImage').length;
  assert.ok(images(night.log) < images(day.log), 'lớp nền phải thưa hơn');
});

test('đêm: có ảnh thì ảnh vật rắn đổi sang bản pha màu, ảnh người giữ nguyên', async () => {
  const images = await fakeImages(ALL);
  const at = (ctx) => { const s = ctx.map.solids.find((o) => o.shape !== 'circle' && ['Asteroid', 'Wreck', 'Hull'].includes(o.kind)); return { x: s.x, z: s.z - s.d / 2 - 1.5 }; };
  const day = await frameAt(at, { choi: {}, images });
  const night = await frameAt(at, { choi: { night: true }, images });
  assert.ok(patterned(day.log, 'top.png').length > 0, 'cảnh thử không có vật rắn dùng ảnh');
  assert.equal(patterned(night.log, 'top.png').length, 0);
  assert.equal(drawn(night.log, 'nguoi.png').length, drawn(day.log, 'nguoi.png').length);
  assert.ok(drawn(night.log, 'nguoi.png').length > 0);
});

test('nhãn: chế độ Chơi không hiện mã, đứng gần mới hiện tên; Bay thử và lúc đo giữ mã', async () => {
  const at = (ctx) => ({ x: ctx.map.nodes[0].x + 1, z: ctx.map.nodes[0].z });
  const near1 = await frameAt(at, { choi: {} });
  const name = (await import('../src/render/nhan.mjs')).nameOf(near1.ctx, near1.ctx.map.nodes[0].contentId);
  assert.ok(name && !/^SLV-/.test(name));
  assert.ok(chuDaViet(near1.log).includes(name), 'đứng gần phải thấy tên: ' + chuDaViet(near1.log));
  assert.ok(!chuDaViet(near1.log).some((t) => /SLV-|RES-/.test(String(t))), 'còn mã: ' + chuDaViet(near1.log));
  const far = await frameAt((ctx) => ({ x: ctx.map.nodes[0].x + 5, z: ctx.map.nodes[0].z + 1 }), { choi: {}, prepare: (ctx) => { ctx.map.nodes.splice(1); } });
  assert.ok(!chuDaViet(far.log).includes(name), 'đứng xa không được hiện tên');
  const measuring = await frameAt(at, { choi: {}, prepare: (ctx) => { ctx.debug.measuring = true; } });
  assert.ok(chuDaViet(measuring.log).some((t) => /^SLV-/.test(String(t))));
  const test_ = await frameAt(at);
  assert.ok(chuDaViet(test_.log).some((t) => /^SLV-/.test(String(t))));
});

test('nhãn: đồ rơi mang tên, Beacon đứng gần hiện tên và phím', async () => {
  const at = (ctx) => ({ x: ctx.map.beacons[0].x + 2, z: ctx.map.beacons[0].z });
  const shot = await frameAt(at, {
    choi: {},
    prepare: (ctx) => { ctx.drops = [{ scene: ctx.map.scene ?? 'wake', x: ctx.player.x + 1, z: ctx.player.z, stack: { itemId: 'RES-101', qty: 2 } }]; },
  });
  const seen = chuDaViet(shot.log);
  assert.ok(seen.includes('Mảnh vỏ Cradle x2'), String(seen));
  assert.ok(seen.includes('Recall Beacon') && seen.includes('Giữ F về trạm'), String(seen));
  const { beaconLines } = await import('../src/render/nhan.mjs');
  const b = { id: 'B1', x: 0, z: 0, active: true };
  assert.deepEqual(beaconLines(b, { x: 1, z: 0, prompt: { type: 'recall', targetId: 'B1' } }), ['Recall Beacon']);
  assert.deepEqual(beaconLines({ ...b, active: false }, { x: 1, z: 0 }), ['Recall Beacon']);
  assert.deepEqual(beaconLines(b, { x: 9, z: 0 }), []);
  const { datNhap } = await import('../src/data/nhan-phim.mjs');
  datNhap('cham');
  assert.deepEqual(beaconLines(b, { x: 1, z: 0 }), ['Recall Beacon', 'Lại gần để về trạm']);
  datNhap(null);
  const flying = await frameAt(at);
  assert.ok(!chuDaViet(flying.log).includes('Recall Beacon'), 'Bay thử không thêm nhãn');
});

test('giảm chuyển động: người bất tử mờ đứng yên, vệt hazard không nháy', async () => {
  const { datCaiDat } = await import('../src/data/cai-dat.mjs');
  const { drawHazardFloor } = await import('../src/render/hazard.mjs');
  const h = { type: 'H02', phase: 'warning', startX: 0, startZ: 0, endX: 4, endZ: 0, width: 0.5 };
  const cam = createCamera();
  const paint = (time, calm) => {
    const log = [];
    drawHazardFloor(fakeCanvas(10, 10, log).getContext('2d'), cam, h, time, calm);
    return JSON.stringify(log);
  };
  assert.notEqual(paint(0, false), paint(0.09, false));
  assert.equal(paint(0, true), paint(0.09, true));
  assert.equal(paint(0, true), paint(0.35, true));
  // Người bất tử: log không ghi globalAlpha nên đọc ngay lúc tô khối.
  const alphas = [];
  const { createRenderer } = await import('../src/render/render.mjs');
  const world = await createWorld(structuredClone(map), { seed: 3, modules: await loadModules(['params', 'map', 'hazard', 'player']) });
  const canvas = fakeCanvas(1920, 1080);
  const g = canvas.getContext('2d');
  let low = false;
  g.ellipse = () => { if (g.globalAlpha === 0.45) low = true; };
  const renderer = createRenderer(canvas, world.ctx, { makeCanvas: (w, h) => fakeCanvas(w, h), images: null });
  const draw = (time) => {
    low = false;
    renderer.draw({ camera: world.ctx.camera, player: { ...world.ctx.player, invulnerable: true }, hazards: [], time, dt: DT });
    alphas.push(low);
  };
  try {
    datCaiDat({ giamChuyenDong: false });
    draw(0); draw(1.5 / 16);
    datCaiDat({ giamChuyenDong: true });
    draw(0); draw(1.5 / 16);
  } finally {
    datCaiDat({ giamChuyenDong: null });
  }
  assert.deepEqual(alphas, [true, false, true, true]);
});

test('Driftlife lúc chơi: thiếu hình vẽ khối, có hình thì vẽ hình, giữ dấu hướng, trạng thái riêng thì đổi hình', async () => {
  const one = (over) => (ctx) => {
    const me = ctx.player;
    ctx.creatures = [{ id: 'a:0', groupId: 'a', speciesId: 'DL-G01', x: me.x + 2, z: me.z, faceDeg: 0, radius: 0.3, hp: 10, maxHp: 10, state: 'drift', attack: null, ...over }];
    ctx.boss = null;
    ctx.gear = null;
  };
  const table = {
    images: { bay: { type: 'sprite', file: 'moth.png', base: { r: 0.3 } }, ne: { type: 'sprite', file: 'moth-stasis.png', base: { r: 0.3 }, state: 'stasis' },
      don: { type: 'sprite', file: 'moth-attack.png', base: { r: 0.3 }, state: 'attack' },
      neo: { type: 'sprite', file: 'neo.png' }, than: { type: 'sprite', file: 'than.png' } },
    use: { 'DL-G01': ['bay', 'ne', 'don'], 'BS-1': ['than'], 'BS-1:anchor': ['neo'] },
  };
  const images = await fakeImages(table);
  const at = { x: 20, z: 36 };
  const moves = (log) => log.filter((c) => c[0] === 'moveTo').length;
  const plain = await frameAt(at, { choi: {}, prepare: one() });
  const empty = await frameAt(at, { choi: {}, images: await fakeImages({}), prepare: one() });
  assert.equal(JSON.stringify(empty.log), JSON.stringify(plain.log), 'không có hình thì y như cũ');
  const pictured = await frameAt(at, { choi: {}, images, prepare: one() });
  assert.equal(drawn(pictured.log, 'moth.png').length, 1);
  assert.equal(drawn(pictured.log, 'moth-stasis.png').length, 0);
  assert.ok(written(pictured.log).includes('Driftmoth'));
  const held = await frameAt(at, { choi: {}, images, prepare: one({ state: 'stasis' }) });
  assert.equal(drawn(held.log, 'moth-stasis.png').length, 1);
  const fleeing = await frameAt(at, { choi: {}, images, prepare: one({ state: 'flee' }) });
  assert.equal(drawn(fleeing.log, 'moth.png').length, 1, 'trạng thái không có hình riêng thì dùng hình thường');
  const attack = await frameAt(at, { choi: {}, images, prepare: one({ state: 'attack', attack: { phase: 'telegraph', shape: 'line', x: at.x + 2, z: at.z, dirDeg: 0, range: 2, radius: 0.3 } }) });
  assert.equal(drawn(attack.log, 'moth-attack.png').length, 1, 'lúc báo trước thì hiện hình báo đòn');
  const chase = await frameAt(at, { choi: {}, images, prepare: one({ state: 'attack' }) });
  assert.equal(drawn(chase.log, 'moth-attack.png').length, 0, 'đang đuổi thì chưa báo đòn');
  assert.ok(styles(attack.log).size > 0 && attack.log.filter((c) => c[0] === 'ellipse').length > pictured.log.filter((c) => c[0] === 'ellipse').length, 'vòng đỏ lúc ra đòn');
  const anchor = await frameAt(at, { choi: {}, images, prepare: one({ speciesId: 'BS-1', part: 'anchor' }) });
  assert.ok(drawn(anchor.log, 'neo.png').length >= 1, 'xúc tu căng rung nên vẽ theo lát');
  assert.equal(drawn(anchor.log, 'than.png').length, 0, 'neo không lấy hình thân');
});

test('camera: đứng ở cửa khí Ember thì lệch về trạm, bay ra xa thì về giữa, người luôn trong màn', async () => {
  const { truotVeTram } = await import('../src/core/camera.mjs');
  const map = { scene: 'wake', spawn: { x: 0, z: 36 } };
  const gan = truotVeTram(map, { x: 0, z: 36 });
  const cam = createCamera({ x: gan.x, z: 36 + gan.z, size: 5.7 });
  const q = cam.toScreen(0, 36, 0.5);
  assert.ok(q.x > 480 && q.x < 1440 && q.y > 200 && q.y < 880, `người ở ${q.x.toFixed()}, ${q.y.toFixed()}`);
  assert.equal(truotVeTram(map, { x: 14, z: 36 }), null);
  assert.equal(truotVeTram({ ...map, scene: 'cinder' }, { x: 0, z: 36 }), null);
});

test('camera: tâm dừng ở biên cảnh của bến và Cinder, người đi tiếp ra mép mà vẫn trong màn', async () => {
  const { bienCamera, createFollow } = await import('../src/core/camera.mjs');
  const wake = bienCamera({ scene: 'wake', spawn: { x: 0, z: 36 } });
  const cinder = bienCamera({ scene: 'cinder', spawn: { x: 1.5, z: 6 } });
  assert.equal(bienCamera(null), null);
  for (const [bien, [x, z], [cx, cz]] of [[wake, [-5.5, 50], [-2, 50]], [cinder, [0.5, 1], [3, 3]], [cinder, [63, 23], [61, 21]], [cinder, [30, 12], [30, 12]]]) {
    const cam = createCamera({ x, z, size: 5.7, smoothTime: 0.25, deadZone: 0 });
    const f = createFollow(cam);
    f.snap(x, z, bien);
    for (let i = 0; i < 100; i++) f.update(x, z, 0.02, null, bien);
    near(cam.x, cx, 0.02); near(cam.z, cz, 0.02);
    const q = cam.toScreen(x, z, 0.5);
    assert.ok(Math.abs(q.x - 960) <= 480 && q.y > 60 && q.y < 1020, `người ở ${q.x.toFixed()}, ${q.y.toFixed()}`);
  }
});

test('camera: cầm Rifle ngắm ra mép thì trượt chậm vừa đủ thấy cuối tầm, súng ngắn hay ngắm gần thì không', async () => {
  const { truotNgam, createFollow } = await import('../src/core/camera.mjs');
  const cam = createCamera({ x: 0, z: 0, size: 5.7, smoothTime: 0.25, deadZone: 1 });
  const p = { x: 0, z: 0 };
  const ngam = (x) => ({ aimActive: true, aimX: x, aimZ: 0 });
  assert.equal(truotNgam(cam, p, ngam(3), 11), null);
  assert.equal(truotNgam(cam, p, ngam(9), 8), null);
  // Con trỏ ở mép màn: lên trên cần 3,64 u, sang ngang 1,57 u, tầm dài hơn nữa thì dừng ở 4 u.
  const toi = (sx, sy, tam = 11) => { const w = cam.toWorld(sx, sy); const t = truotNgam(cam, p, { aimActive: true, aimX: w.x, aimZ: w.z }, tam); return t ? Math.hypot(t.x, t.z) : 0; };
  near(toi(960, 5), 3.64, 0.02);
  near(toi(1915, 540), 1.57, 0.02);
  near(toi(960, 5, 14), 4, 1e-9);
  // Con trỏ đứng yên trên màn thì trượt tới đâu dừng tới đó, không nhảy từ 0 sang hết cỡ.
  const g = createFollow(cam);
  g.snap(0, 0);
  for (const [y, it, nhieu] of [[240, 0, 0.3], [140, 1.5, 3], [30, 3.4, 3.7]]) {
    for (let i = 0; i < 300; i++) { const w = cam.toWorld(960, y); g.update(0, 0, 0.02, truotNgam(cam, p, { aimActive: true, aimX: w.x, aimZ: w.z }, 11)); }
    const xa = Math.hypot(cam.x, cam.z);
    assert.ok(xa >= it && xa <= nhieu, `con trỏ ở y ${y} thì camera lệch ${xa.toFixed(2)} u`);
  }
  g.snap(0, 0);
  const f = createFollow(cam);
  f.snap(0, 0);
  f.update(0, 0, 0.02, truotNgam(cam, p, ngam(9), 11));
  assert.ok(cam.x > 0 && cam.x < 0.15, `giật ${cam.x}`);
  for (let i = 0; i < 200; i++) f.update(0, 0, 0.02, { x: 2, z: 0 });
  near(cam.x, 2, 0.01);
  for (let i = 0; i < 200; i++) f.update(0, 0, 0.02, null);
  near(cam.x, 0, 0.01);
  // Đòn tầm xa nhất của Driftlife và Scrapmaw là 5 u: lúc đánh tới được người thì con vật còn trong màn.
  for (let g = 0; g < 360; g += 15) { const q = cam.toScreen(Math.cos((g * Math.PI) / 180) * 6.5, Math.sin((g * Math.PI) / 180) * 6.5, 0); assert.ok(q.x > 0 && q.x < 1920 && q.y > 0 && q.y < 1080, `${g} độ`); }
});

test('màu báo đòn: đòn lao, cắn và nón ngắn vàng, đòn vùng và nón tầm trên 3 u đỏ, hai pha cùng màu', async () => {
  const { mauDon, trangLoi } = await import('../src/render/song.mjs');
  assert.deepEqual(['telegraph', 'active', 'recover'].map((phase) => trangLoi({ core: { attack: { phase } } })), ['charge', 'fire', null]);
  assert.equal(trangLoi(null), null);
  const mau = (shape, range) => ['telegraph', 'active'].map((phase) => mauDon({ shape, range, phase }));
  assert.deepEqual([mau('line', 5), mau('cone', 3)].flat(), Array(4).fill('#FFB020'));
  assert.deepEqual([mau('circle', 2.5), mau('cone', 4)].flat(), Array(4).fill('#FF3B30'));
});
