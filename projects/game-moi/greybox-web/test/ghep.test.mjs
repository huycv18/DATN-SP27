// Kiểm thử ghép: mọi module thật, ba kịch bản A, B, C, phát lại, và công cụ trên màn chạy với DOM giả.
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { test, cho, assert, gan, khoaNgauNhien, napNeuCo } from './khung.mjs';

import { napDev } from '../src/data/dev.mjs';
napDev('?dev=1'); // công cụ thử chỉ hiện ở chế độ thử

const CAN = ['params', 'map', 'hazard', 'player', 'metrics'];
const thieu = [];
for (const ten of CAN) if (!await napNeuCo(`src/${ten}/index.mjs`)) thieu.push(ten);

const TEN = {
  A: 'A: Dash, Brake, trúng cáp điện, va vật cản, tới Beacon giữ F',
  B: 'B: bay ra rồi về Corridor bấm E',
  C: 'C: bình Oxy 30, đứng yên tới hết',
};

if (thieu.length) {
  for (const t of [...Object.values(TEN), 'phát lại từ file số đo', 'công cụ trên màn']) cho(t, `chờ src/${thieu.join(', src/')}`);
} else {
  const { KICH_BAN, DU_LIEU } = await import('./du-lieu/kich-ban.mjs');
  const { phatLai } = await import('../src/metrics/phat-lai.mjs');
  const kq = {};
  const chay = (ten, tuyChon) => khoaNgauNhien(() => KICH_BAN[ten](tuyChon));
  const nhuFile = (v) => JSON.parse(JSON.stringify(v));

  test(TEN.A, async () => {
    const r = (kq.A = await chay('A'));
    const ten = new Set(r.log.map((e) => e.ten));
    assert.ok(ten.has('player:dash'), 'không Dash');
    assert.ok(r.sauPhanh < 0.05, `phanh xong còn ${r.sauPhanh} u/s`);
    assert.ok(r.log.some((e) => e.ten === 'hazard:hit' && e.type === 'H02'), 'không trúng cáp điện');
    assert.ok(ten.has('player:collide'), 'không va vật cản');
    assert.ok(r.toiDen, 'bot không tới được Beacon');
    assert.deepEqual([r.trip.state, r.trip.exitKind], ['extracted', 'beacon']);
    gan(r.giuF, 250, 1, 'số bước giữ F');
    assert.equal(r.tep.endReason, 'beacon');
    assert.ok(r.tep.hazardHits.length >= 1 && r.tep.hazardHits.some((h) => h.id === 'G-H01:H02'));
    assert.ok(r.tep.distanceU > 130, `distanceU ${r.tep.distanceU}`);
    assert.ok(r.tep.zoneSeconds.Near > 0 && r.tep.zoneSeconds.Mid > 0 && r.tep.zoneSeconds.Far > 0);
    assert.ok(r.tep.oxygenLeft > 0 && r.tep.oxygenLeft < 330);
  });

  test(TEN.B, async () => {
    const r = (kq.B = await chay('B'));
    assert.deepEqual([r.trip.state, r.trip.exitKind], ['extracted', 'corridor']);
    assert.equal(r.tep.endReason, 'corridor');
    assert.ok(r.tep.returnMarkSec > 0);
    gan(r.tep.returnShortestU, r.chRa.x, r.chRa.x * 0.05, 'quãng ngắn nhất về');
    assert.ok(r.tep.returnDistanceU >= r.tep.returnShortestU * 0.95 && r.tep.returnDistanceU < r.tep.returnShortestU * 1.6,
      `quãng về ${r.tep.returnDistanceU} so với ngắn nhất ${r.tep.returnShortestU}`);
    assert.equal(r.tep.lostEpisodes, 0);
  });

  test(TEN.C, async () => {
    const r = (kq.C = await chay('C'));
    assert.deepEqual([r.trip.state, r.trip.exitKind], ['failed', 'oxygen']);
    assert.equal(r.tep.endReason, 'oxygen');
    assert.equal(r.tep.oxygenLeft, 0);
    gan(r.trip.time, 30, 0.04, 'giây tới khi hết Oxy');
    assert.deepEqual(r.log.filter((e) => e.ten === 'oxygen:warning').map((e) => e.level), [50, 25, 10]);
    assert.ok(r.tep.paramChanges.some((d) => d.key === 'OxygenProfile.OxygenCapacity' && d.to === 30));
  });

  test('cùng phím ra cùng kết quả: chạy lại, và tắt hết lớp nền', async () => {
    for (const ten of ['A', 'B', 'C']) {
      assert.deepEqual(nhuFile(await chay(ten)), nhuFile(kq[ten]), `${ten} chạy lần hai lệch`);
      assert.deepEqual(nhuFile(await chay(ten, { layers: { L0: false, L2: false, L3: false, L4: false } })), nhuFile(kq[ten]), `${ten} tắt lớp thì lệch`);
    }
  });

  test('cùng phím ra cùng kết quả ở tiến trình khác', async () => {
    const tep = fileURLToPath(new URL('./du-lieu/kich-ban.mjs', import.meta.url));
    await Promise.all(['A', 'B', 'C'].map(async (ten) => {
      const { stdout } = await promisify(execFile)(process.execPath, [tep, ten], { maxBuffer: 32 * 1024 * 1024 });
      assert.deepEqual(JSON.parse(stdout), nhuFile(kq[ten]), `${ten} lệch giữa hai tiến trình`);
    }));
  });

  test('phát lại từ file số đo đã tải ra đúng file đó', async () => {
    for (const ten of ['A', 'B', 'C']) {
      const tep = nhuFile(kq[ten].tep);
      const the = await khoaNgauNhien(() => phatLai(DU_LIEU, tep));
      assert.equal(the.ctx.metrics.done.length, 1, `${ten}: phát lại không kết thúc chuyến`);
      assert.deepEqual(nhuFile(the.ctx.metrics.done[0]), tep, `${ten}: phát lại lệch`);
    }
  });

  test('công cụ trên màn: mọi phím, bảng công cụ và mọi lớp vẽ chạy không lỗi (DOM giả)', async () => {
    const { createWorld } = await import('../src/core/world.mjs');
    const tools = await import('../src/tools/index.mjs');
    const { ctx, step } = await createWorld(DU_LIEU, { seed: 0 });
    const dom = domGia();
    const t = tools.init(ctx, { document: dom.document, canvas: dom.man, toCanvas: (e) => ({ x: e.clientX, y: e.clientY }) });
    const view = { toScreen: ctx.camera.toScreen, toWorld: ctx.camera.toWorld };
    const ve = () => { for (const fn of ctx.render.overlays) fn(dom.g, ctx, view); };
    const chu = () => { dom.chu.length = 0; ve(); return dom.chu.join(' | '); };
    const su = [];
    for (const n of ['tester:mark', 'trip:reset', 'map:open', 'map:close']) ctx.events.on(n, () => su.push(n));
    for (let i = 0; i < 100; i++) step({ moveX: 1 });
    ve();
    // Mặc định: chỉ HUD và Minimap, mọi công cụ tắt.
    const { moHinhHud } = await import('../src/tools/logic.mjs');
    // Chữ HUD là DOM (src/ui/hud.mjs), canvas không còn viết số Oxy. Số đọc ở mô hình.
    assert.equal(moHinhHud(ctx).oxyMax, 330);
    assert.ok(!/G-M0|để về|Cần .*Oxy/i.test(chu()), chu());
    for (const k of ['F1', 'F2', 'F4', 'F5', 'F6']) dom.phim(k);
    dom.chuot('mousedown', 900, 500);
    dom.chuot('mousemove', 1000, 500);
    assert.match(chu(), /G-M01 /);
    assert.match(chu(), / u, .* giây/);
    dom.phim('F3');
    dom.phim('Digit2');
    assert.equal(ctx.debug.layers.L2, false);
    dom.phim('F7');
    assert.equal(ctx.debug.hazardMode, 'all');
    dom.phim('F8');
    assert.equal(t.trang.bang, true);
    dom.phim('Escape');
    assert.equal(t.trang.bang, false);
    dom.phim('KeyM');
    assert.match(chu(), /Ember Anchorage/);
    dom.phim('KeyM');
    dom.phim('KeyH');
    assert.equal(ctx.debug.paused, true);
    assert.match(chu(), /Trạm ở hướng nào/);
    dom.phim('KeyH');
    assert.equal(ctx.debug.paused, false);
    dom.phim('KeyB');
    dom.phim('KeyR');
    assert.deepEqual(su, ['map:open', 'map:close', 'tester:mark', 'trip:reset']);
    step({});
    ve();
    assert.equal(ctx.metrics.done.length, 1);
    assert.equal(ctx.metrics.done[0].endReason, 'quit');
    assert.match(dom.luu['novent.greybox'], /"nextIndex":2/);
  });

  test('World Map: rời trạm thì đóng, bấm M ngay trước bước đầu của chuyến thì vẫn mở, bấm lại là đóng', async () => {
    const { createWorld } = await import('../src/core/world.mjs');
    const tools = await import('../src/tools/index.mjs');
    const { ctx, step } = await createWorld(DU_LIEU, { seed: 0 });
    const dom = domGia();
    const { trang } = tools.init(ctx, { document: dom.document, canvas: dom.man, toCanvas: (e) => ({ x: e.clientX, y: e.clientY }) });
    const su = [];
    for (const n of ['map:open', 'map:close', 'trip:start']) ctx.events.on(n, () => su.push(n));
    dom.phim('KeyM');
    ctx.events.emit('game:launch', {});
    assert.equal(trang.banDoMo, false);
    dom.phim('KeyM');
    step({});
    assert.equal(trang.banDoMo, true);
    dom.phim('KeyM');
    assert.equal(trang.banDoMo, false);
    assert.deepEqual(su, ['map:open', 'map:close', 'map:open', 'trip:start', 'map:close']);
  });

  test('công cụ: ?map=cinder, phím 1 2 3 mở cửa, F3 đang chờ thì không, vẽ được trong Cinder', async () => {
    const { createWorld } = await import('../src/core/world.mjs');
    const tools = await import('../src/tools/index.mjs');
    const { ctx, step } = await createWorld(DU_LIEU, { seed: 0 });
    const dom = domGia();
    dom.document.defaultView.location = { search: '?map=cinder' };
    const overlays = [];
    ctx.render.addOverlay = (fn) => overlays.push(fn);
    tools.init(ctx, { document: dom.document, toCanvas: (e) => ({ x: e.clientX, y: e.clientY }) });
    assert.equal(ctx.map.scene, 'cinder');
    step({});
    const ve = () => overlays.forEach((fn) => fn(dom.g));
    ve();
    const mo = () => ctx.map.doors.filter((d) => d.open).map((d) => d.id);
    dom.phim('F3');
    dom.phim('Digit1');
    dom.phim('Digit2');
    assert.deepEqual(mo(), [], 'F3 đang chờ chọn lớp mà vẫn mở cửa');
    dom.phim('F3');
    dom.phim('Digit1');
    dom.phim('Numpad3');
    assert.deepEqual(mo(), ['D1', 'D3']);
    for (const k of ['F1', 'F2', 'F4', 'F5', 'KeyM']) dom.phim(k);
    step({});
    ve();
    assert.ok(dom.chu.some((s) => s.startsWith('C1')), 'F1 không hiện khu');
    dom.phim('KeyM');
    ve();
    dom.phim('KeyR');
    step({});
    assert.equal(ctx.map.scene, 'cinder', 'R phải về đúng cảnh bắt đầu');
    assert.deepEqual(mo(), [], 'R phải đóng lại cửa');
    ve();
  });

  // DOM và canvas giả, đủ cho src/tools chạy trong Node.
  function domGia() {
    const chu = [];
    const g = new Proxy({ fillText: (s) => chu.push(String(s)) }, {
      get: (o, k) => (k in o ? o[k] : () => {}),
      set: (o, k, v) => { o[k] = v; return true; },
    });
    const nghe = {};
    const luu = {};
    const phanTu = () => ({
      style: {}, dataset: {}, value: '', tagName: 'DIV',
      append() {}, replaceChildren() {}, addEventListener() {}, remove() {}, click() {}, blur() {},
      getContext: () => g,
    });
    const man = { ...phanTu(), tagName: 'CANVAS' };
    const phat = (ten, e) => { for (const fn of nghe[ten] ?? []) fn(e); };
    const cua = {
      addEventListener: (ten, fn) => (nghe[ten] ??= []).push(fn),
      localStorage: { getItem: (k) => luu[k] ?? null, setItem: (k, v) => { luu[k] = v; } },
      alert: (s) => { throw new Error(`alert: ${s}`); },
      setTimeout: (fn) => fn(),
    };
    return {
      g, chu, man, luu,
      document: { createElement: phanTu, querySelector: () => man, body: phanTu(), defaultView: cua },
      phim: (code) => phat('keydown', { code, target: man, preventDefault() {} }),
      chuot: (ten, x, y) => phat(ten, { clientX: x, clientY: y, target: man }),
    };
  }
}
