// GD-151: cửa vào chung cho chuột phím, tay cầm, màn chạm (core/input.mjs) và phần chạm (ui/cham.mjs).
import { datNhap, nhanPhim } from '../src/data/nhan-phim.mjs';
import { datCaiDat, kieuCan, napCaiDat } from '../src/data/cai-dat.mjs';
import { readFileSync } from 'node:fs';
import { test, assert, gan, GOC } from './khung.mjs';
import { tachChu, phimTheo } from '../src/ui/chi-dan.mjs';
import { CHU, CHU_CHAM, PHIM_CHAM, PHIM_TAY } from '../src/data/chi-dan.mjs';
import { createInput, docCanBay, theoMan, moveVector } from '../src/core/input.mjs';
import { createCamera } from '../src/core/camera.mjs';
import { napC1 } from '../src/data/chuong-1.mjs';
import { dung as dungCaiDat } from '../src/ui/man/cai-dat.mjs';
import { chanVuotLui, MEP_LUI, taoCham, laManCham, vungCham, keoCan, diTu, phaiTu, nutNguCanh } from '../src/ui/cham.mjs';
import { hutHuong, chonDich, hutCua, HUT_TAY } from '../src/gear/hut.mjs';

const gui = (cua, loai, them = {}) => cua.dispatchEvent(Object.assign(new Event(loai), them));
const pad = (nut = [], axes = [0, 0, 0, 0]) => ({ axes, buttons: Array.from({ length: 16 }, (_, i) => ({ pressed: nut.includes(i) })) });
const me = { x: 10, z: 10 };

test('cần theo màn đẩy hết cỡ ra đúng vector của phím (2.7b)', () => {
  for (const [phim, sx, sy] of [['KeyW', 0, 1], ['KeyS', 0, -1], ['KeyD', 1, 0], ['KeyA', -1, 0]]) {
    const a = moveVector(new Set([phim]));
    const b = theoMan(sx, sy);
    gan(b.x, a.x, 1e-9);
    gan(b.z, a.z, 1e-9);
  }
});

test('nguồn ảo: di chuyển giữ độ lớn, ngắm thành điểm quanh người, nhả thì hết', () => {
  const cua = new EventTarget();
  const vao = createInput(cua);
  const can = vao.nguon();
  const doc = () => vao.read(createCamera(), me);
  assert.deepEqual([doc().moveX, doc().aimActive], [0, false]);
  can.di = { x: 0.5, y: 0 };
  let r = doc();
  gan(Math.hypot(r.moveX, r.moveZ), 0.5, 1e-9);
  can.ngam = { x: 0, y: 1 };
  can.giu = { runHeld: true, fireHeld: true };
  vao.bam('fire');
  r = doc();
  assert.ok(r.aimActive && r.runHeld && r.fire && r.fireHeld);
  gan(Math.hypot(r.aimX - me.x, r.aimZ - me.z), 8, 1e-9);
  assert.ok(r.aimX > me.x && r.aimZ > me.z, 'lên màn là +X +Z');
  assert.equal(doc().fire, false, 'bấm chỉ tính một bước');
  can.ngam = null;
  assert.equal(doc().aimActive, false, 'thả cần thì hết ngắm, không nhảy về chuột');
  gui(cua, 'blur');
  r = doc();
  assert.deepEqual([r.moveX, r.runHeld, r.fireHeld], [0, false, false]);
});

test('phím thắng cần, chuột thắng lại khi nhúc nhích, độ hút đổi hướng cần', () => {
  const cua = new EventTarget();
  const vao = createInput(cua);
  const can = vao.nguon();
  Object.assign(can, { di: { x: -1, y: 0 }, ngam: { x: 1, y: 0 }, hut: () => ({ x: 0, z: 1 }) });
  gui(cua, 'keydown', { code: 'KeyD' });
  let r = vao.read(createCamera(), me);
  assert.ok(r.moveX > 0, 'đang giữ phím thì cần không lái');
  gan(r.aimZ - me.z, 8, 1e-9);
  can.ngam = null;
  gui(cua, 'mousemove', { clientX: 5, clientY: 5 });
  assert.ok(vao.read(createCamera(), me).aimActive, 'chuột nhúc nhích thì ngắm bằng chuột');
});

// matchMedia giả theo máy thật: pointer và hover là của con trỏ chính, any là mọi con trỏ máy có.
const may = ({ pointer, hover, any = [pointer] }) => ({
  navigator: { maxTouchPoints: any.includes('coarse') ? 10 : 0 },
  matchMedia: (q) => ({ matches: q.split(' and ').every((p) => {
    const [, moi, ten, gia] = p.match(/^\((any-)?(pointer|hover): (\w+)\)$/);
    return moi ? any.includes(gia) : (ten === 'pointer' ? pointer : hover) === gia;
  }) }),
});
const MAY = {
  banChuot: may({ pointer: 'fine', hover: 'hover' }),
  laptopCamUng: may({ pointer: 'fine', hover: 'hover', any: ['fine', 'coarse'] }),
  dienThoai: may({ pointer: 'coarse', hover: 'none' }),
  mayBang: may({ pointer: 'coarse', hover: 'none', any: ['coarse', 'fine'] }),
};

test('tự nhận màn chạm theo con trỏ chính: điện thoại và máy tính bảng có, máy bàn và laptop cảm ứng không', () => {
  const co = (ten, q = '', chon) => laManCham(new URLSearchParams(q), MAY[ten], chon);
  assert.deepEqual(['banChuot', 'laptopCamUng', 'dienThoai', 'mayBang'].map((t) => co(t)), [false, false, true, true]);
  assert.equal(co('dienThoai', '', 'tat'), false, 'người chơi tự Tắt');
  assert.equal(co('banChuot', '', 'bat'), true);
  assert.deepEqual([co('banChuot', 'cham=1', 'tat'), co('dienThoai', 'cham=0', 'bat')], [true, false]);
});

test('không phải màn chạm thì ra như bản PC: không HUD chạm, cú chạm vẫn là chuột', () => {
  const cua = new EventTarget();
  const vao = createInput(cua);
  gui(cua, 'pointerdown', { pointerType: 'touch' });
  gui(cua, 'mousemove', { clientX: 5, clientY: 5 });
  gui(cua, 'mousedown', { button: 0 });
  const r = vao.read(createCamera(), me);
  assert.deepEqual([r.fire, r.aimActive, vao.kieu()], [true, true, 'phim']);
  // Trang và main.mjs: mọi thứ cho điện thoại nằm sau cờ.
  const doc = (f) => readFileSync(new URL(f, GOC), 'utf8');
  const trang = doc('index.html');
  assert.ok(trang.includes('<meta name="viewport" content="width=device-width, initial-scale=1">'));
  assert.deepEqual(trang.split('\n').filter((d) => /dvh|touch-action/.test(d) && !d.includes('html.cham') && !d.includes('/*')), []);
  const main = doc('src/main.mjs');
  // HUD Cảng từng bị luật ẩn HUD bay nuốt mất, kéo theo bảng Chẩn đoán.
  assert.ok(doc('src/ui/man/cang.mjs').includes("'ui-hud-man ui-cang'") && doc('src/ui/cham.mjs').includes(':not(.ui-cang)>'));
  for (const dong of ['cham: laCham', 'datManCham(laCham)', "classList.toggle('cham', laCham)", 'const cham = laCham ? taoCham(']) assert.ok(main.includes(dong), dong);
});

test('màn chạm: câu chỉ dẫn nào cũng ghi tên nút trên màn, không còn tên phím', () => {
  assert.deepEqual(tachChu('tut.t01', PHIM_CHAM), [{ phim: 'Cần trái' }, ' đi theo vệt sáng']);
  for (const ma of Object.keys(CHU)) for (const t of tachChu(ma, PHIM_CHAM)) if (t.phim) assert.ok(Object.values(PHIM_CHAM).includes(t.phim), `${ma}: ${t.phim}`);
});

test('chạm không sinh chuột giả: không bắn, không đổi hướng ngắm', () => {
  const cua = new EventTarget();
  const vao = createInput(cua, { cham: true });
  gui(cua, 'pointerdown', { pointerType: 'touch' });
  gui(cua, 'mousemove', { clientX: 5, clientY: 5 });
  gui(cua, 'mousedown', { button: 0 });
  const r = vao.read(createCamera(), me);
  assert.deepEqual([r.fire, r.fireHeld, r.aimActive, vao.kieu()], [false, false, false, 'cham']);
  gui(cua, 'pointermove', { pointerType: 'mouse' });
  gui(cua, 'mousedown', { button: 0 });
  assert.equal(vao.read(createCamera(), me).fire, true, 'chuột thật vẫn bắn');
});

test('tay cầm lúc bay: cần trái có vùng chết, cần phải, nút giữ, nút bấm một lần', () => {
  const truoc = new Set();
  let t = docCanBay(pad([], [0.1, 0.1, 0.2, 0]), truoc);
  assert.deepEqual([t.di, t.ngam, t.bam, t.buocO], [null, null, [], 0]);
  t = docCanBay(pad([5, 7, 6, 15], [0, -1, 1, 0]), truoc);
  gan(t.di.y, 1, 1e-9);
  gan(t.ngam.x, 1, 1e-9);
  assert.deepEqual([t.bam.sort(), t.buocO, t.giu.brake, t.giu.fireHeld], [['dash', 'fire'], 1, undefined, true]);
  t = docCanBay(pad([5, 7, 6, 15]), truoc);
  assert.deepEqual([t.bam, t.buocO], [[], 0], 'giữ nút thì không bấm lại');
});

test('tay cầm qua read: lái được, đang mở màn thì thôi', () => {
  const cua = new EventTarget();
  let nut = [];
  cua.navigator = { getGamepads: () => [null, pad(nut, [1, 0, 0, 0])] };
  const vao = createInput(cua);
  nut = [5];
  let r = vao.read(createCamera(), me, { khoaTayCam: true });
  assert.deepEqual([r.moveX, r.dash], [0, false]);
  r = vao.read(createCamera(), me);
  assert.ok(r.moveX > 0 && r.moveZ < 0);
  assert.equal(r.dash, false, 'giữ từ trong màn ra thì không Dash');
  assert.equal(vao.kieu(), 'tay');
});

test('GD-192: tên trang và mô tả bản đóng gói', () => {
  const doc = (f) => readFileSync(new URL(f, GOC), 'utf8');
  assert.equal(doc('index.html').match(/<title>.*<\/title>/)?.[0], '<title>The Novent</title>');
  assert.doesNotMatch(doc('artifact/gom.mjs').match(/<meta name="claude:search".*/)[0], /greybox/i);
});

// ---- Lớp màn chạm (ui/cham.mjs) ----

test('cần ảo: vùng ngón cái, đế trôi theo ngón, vùng chết, ngắm 16 px, bắn 24 px, nhả dưới 20 px', () => {
  assert.equal(vungCham(100, 300, 844, { l: 47, r: 47 }), 'trai');
  assert.equal(vungCham(700, 300, 844, { l: 47, r: 47 }), 'phai');
  assert.deepEqual([vungCham(400, 300, 844), vungCham(100, 40, 844), vungCham(700, 100, 844)], [null, null, null]);
  const goc = { x: 100, y: 300 };
  const k = keoCan(goc, { x: 220, y: 300 });
  assert.deepEqual([k.dx, k.d, goc.x], [48, 48, 172]);
  assert.equal(diTu({ dx: 5, dy: 0, d: 5 }, true), null);
  assert.deepEqual(diTu({ dx: 0, dy: -18, d: 18 }, true), { x: 0, y: 1 }, 'lúc bay ra khỏi vùng chết là đủ lực');
  gan(diTu({ dx: 18, dy: 0, d: 18 }, false).x, 0.5, 1e-9);
  const p = (d, ban) => phaiTu({ dx: d, dy: 0, d }, ban);
  assert.deepEqual([p(12, false).ngam, p(20, false).ban, p(25, false).ban, p(22, true).ban, p(19, true).ban], [null, false, true, true, false]);
});

test('độ hút: trong cửa sổ thì kéo về mục tiêu theo lực, ngoài cửa sổ giữ nguyên, chọn góc lệch nhỏ nhất', () => {
  const h = (do_) => ({ x: Math.cos((do_ * Math.PI) / 180), z: Math.sin((do_ * Math.PI) / 180) });
  const goc = (v) => (Math.atan2(v.z, v.x) * 180) / Math.PI;
  gan(goc(hutHuong(h(20), [h(0)], 25, 0.5)), 10, 1e-9);
  gan(goc(hutHuong(h(30), [h(0)], 25, 0.5)), 30, 1e-9);
  gan(goc(hutHuong(h(10), [h(30), h(0)], 35, 1)), 0, 1e-9);
  gan(goc(hutHuong(h(170), [h(-170)], 25, 1)), -170, 1e-9);
});

test('mục tiêu hút theo món cầm: chỉ trong tầm, khóa con đang bám, khoan thì chỉ mỏ, boss không hút vào giáp', async () => {
  const c1 = await napC1();
  const con = (id, x, them = {}) => ({ id, x, z: 0, hp: 10, speciesId: 'DL-G01', ...them });
  const ctx = { c1, player: { x: 0, z: 0 }, trip: { nodesDone: [] }, map: { nodes: [{ id: 'n', kind: 'Node', x: 0, z: 2 }] }, gear: { slots: ['TOL-601', 'TOL-604'], active: 0 }, creatures: [con('gan', 3), con('xa', 60)] };
  assert.deepEqual([chonDich(ctx).dich, chonDich(ctx).cuaSo, chonDich(ctx).luc], [[{ x: 3, z: 0 }], 25, 0.5]);
  ctx.gear.beam = { state: 'holding', targetId: 'xa' };
  assert.deepEqual([chonDich(ctx).dich, chonDich(ctx).luc], [[{ x: 60, z: 0 }], 0.6]);
  ctx.gear.beam = null;
  ctx.gear.active = 1;
  assert.deepEqual([chonDich(ctx).dich, chonDich(ctx).luc], [[{ x: 0, z: 2 }], 1]);
  ctx.gear.active = 0;
  ctx.creatures = [con('giap', 2, { speciesId: 'BS-1', part: 'armor' }), con('neo', 4, { speciesId: 'BS-1', part: 'anchor' })];
  assert.deepEqual(chonDich(ctx).dich, [{ x: 4, z: 0 }]);
});

test('nút ngữ cảnh: theo lời nhắc, giữ hay bấm, mỏ cần đúng dụng cụ', async () => {
  const c1 = await napC1();
  const ctx = { c1, player: { x: 0, z: 0, prompt: null }, trip: { state: 'flying', nodesDone: [] }, map: { nodes: [] }, gear: { slots: ['TOL-601', 'TOL-604'], active: 0 } };
  assert.equal(nutNguCanh(ctx), null);
  ctx.player.prompt = { type: 'recall' };
  assert.deepEqual([nutNguCanh(ctx).viec, nutNguCanh(ctx).giu], ['recall', true]);
  ctx.player.prompt = { type: 'drop' };
  assert.deepEqual([nutNguCanh(ctx).chu, nutNguCanh(ctx).giu], ['Nhặt', false]);
  ctx.player.prompt = null;
  ctx.map.nodes = [{ id: 'n', kind: 'Node', x: 0, z: 2, toolTag: 'Mineral', toolTier: 1 }];
  assert.deepEqual([nutNguCanh(ctx).viec, nutNguCanh(ctx).o, nutNguCanh(ctx).chu], ['doiO', 2, 'Cầm khoan']);
  ctx.gear.active = 1;
  assert.deepEqual([nutNguCanh(ctx).viec, nutNguCanh(ctx).giu], ['khoan', true]);
  assert.equal(nutNguCanh({ game: { where: 'station' }, tram: { prompt: { chu: 'Nói chuyện' } } }).chu, 'Nói chuyện');
  assert.equal(nutNguCanh({ game: { where: 'port' }, trade: { prompt: { type: 'deliver', i: 1 } } }).chu, 'Giao tàu 2');
});

test('tay cầm hút 6 độ, lực 0,5: trong cửa sổ góc lệch còn một nửa, ngoài thì giữ hướng cần', async () => {
  const c1 = await napC1();
  const goc = (do_) => ({ x: Math.cos((do_ * Math.PI) / 180), z: Math.sin((do_ * Math.PI) / 180) });
  const ctx = { c1, player: { x: 0, z: 0 }, gear: { slots: ['TOL-601'], active: 0 }, creatures: [{ id: 'a', x: 5, z: 0, hp: 1, speciesId: 'DL-G01' }] };
  const h = hutCua(ctx, HUT_TAY);
  gan(h(goc(5)).z, goc(2.5).z, 1e-9);
  assert.deepEqual(h(goc(8)), goc(8));
  const cua = new EventTarget();
  const lech = theoMan(1, 0); // hướng cần sang phải trên màn
  ctx.creatures = [{ id: 'a', x: 5 * (lech.x * Math.cos(0.05) - lech.z * Math.sin(0.05)), z: 5 * (lech.x * Math.sin(0.05) + lech.z * Math.cos(0.05)), hp: 1, speciesId: 'DL-G01' }];
  cua.navigator = { getGamepads: () => [pad([], [0, 0, 1, 0])] };
  const vao = createInput(cua);
  vao.datHutTay(hutCua(ctx, HUT_TAY));
  const r = vao.read(createCamera(), ctx.player);
  const giua = Math.atan2(lech.z, lech.x) + 0.025; // cần lệch 0,05 rad, hút còn một nửa
  gan(Math.atan2(r.aimZ - ctx.player.z, r.aimX - ctx.player.x), giua, 1e-9);
});

// DOM giả đủ cho taoCham: cây phần tử, lớp CSS, sự kiện.
function domGia() {
  const tao = (the = 'div') => {
    const nghe = {};
    const lop = new Set();
    const e = {
      nodeType: 1, the, con: [], dataset: {}, isConnected: true, style: { setProperty() {} }, hidden: false, textContent: '',
      classList: { add: (c) => lop.add(c), remove: (c) => lop.delete(c), toggle: (c, v) => ((v ?? !lop.has(c)) ? lop.add(c) : lop.delete(c)), contains: (c) => lop.has(c) },
      set className(v) { lop.clear(); for (const c of String(v).split(' ').filter(Boolean)) lop.add(c); },
      append: (...c) => e.con.push(...c),
      replaceChildren: (...c) => { e.con = c; },
      get firstChild() { return e.con[0]; },
      setAttribute() {},
      addEventListener: (t, f) => (nghe[t] ??= []).push(f),
      dispatchEvent: (ev) => { for (const f of nghe[ev.type] ?? []) f(ev); },
      getBoundingClientRect: () => ({ left: 100, top: 100, right: 156, bottom: 156, width: 56, height: 56 }),
      phat: (t, them) => e.dispatchEvent({ type: t, preventDefault() {}, ...them }),
    };
    return e;
  };
  const nghe = {};
  const xoay = {};
  const cua = {
    innerWidth: 844, innerHeight: 390,
    addEventListener: (t, f) => (nghe[t] ??= []).push(f),
    dispatchEvent: (ev) => { for (const f of nghe[ev.type] ?? []) f(ev); },
    phat: (t, them) => cua.dispatchEvent({ type: t, target: canvas, pointerType: 'touch', preventDefault() {}, ...them }),
    getComputedStyle: () => ({ paddingLeft: '47px', paddingRight: '47px', paddingBottom: '21px' }),
    matchMedia: () => ({ addEventListener: (t, f) => { xoay.doi = f; } }),
    Event: class { constructor(type) { this.type = type; } },
    KeyboardEvent: class { constructor(type, o) { Object.assign(this, o, { type }); } },
  };
  const doc = { createElement: tao, head: tao(), body: tao(), documentElement: tao(), defaultView: cua };
  const canvas = tao('canvas');
  canvas.getBoundingClientRect = () => ({ left: 75, top: 0, right: 769, bottom: 390, width: 694, height: 390 });
  return { cua, doc, canvas, xoay, goc: tao() };
}
const tim = (e, lop) => (e.classList.contains(lop) ? e : e.con.reduce((ra, c) => ra ?? (c.nodeType ? tim(c, lop) : null), null));

function dungCham(menu = () => null) {
  const d = domGia();
  const cu = globalThis.document;
  globalThis.document = d.doc;
  const ctx = {
    events: { on() {} }, camera: createCamera(), tick: 0,
    params: { 'CargoStats.CapacityKg': 30, 'OxyWarningProfile.LowThreshold': 0.5, 'OxyWarningProfile.CriticalThreshold': 0.25, 'OxyWarningProfile.EmergencyThreshold': 0.1, 'ExtractionProfile.RecallCancelRange': 4 },
    player: { x: 10, z: 10, oxygen: 200, oxygenMax: 330, bottles: 1, bottleLeft: 100, prompt: null },
    trip: { cargoKg: 3, nodesDone: [] }, map: { zones: [], nodes: [] }, cargo: { stacks: [] },
  };
  const vao = createInput(d.cua, { canvas: d.canvas, toCanvas: () => ({ x: 0, y: 0 }), cham: true });
  const cham = taoCham({ ctx, input: vao, canvas: d.canvas, goc: d.goc, menu, cua: d.cua, doc: d.doc });
  const lop = d.doc.body.con[0];
  return { ...d, ctx, vao, cham, lop, nut: (ten) => tim(lop, ten), doc_: () => vao.read(ctx.camera, ctx.player), xong: () => { globalThis.document = cu; } };
}

test('GD-178, GD-179: khung HUD 962 x 325 và 750 x 260', async () => {
  const { DONG_HO_DT } = await import('../src/ui/manh-dt.mjs');
  const { KIEU } = await import('../src/ui/kieu.mjs');
  const css = readFileSync(new URL('../src/ui/cham.mjs', import.meta.url), 'utf8');
  const khung = (ten) => {
    const dong = css.split(`${ten}{`)[1].split('}')[0];
    const so = (k) => Number(dong.match(new RegExp(`${k}:[^;]*?(\\d+)px`))[1]);
    const x = 32 + (dong.includes('left:var(--ml)') ? 0 : so('left'));
    const y = so('top');
    return [x, y, x + so('width'), y + so('height')];
  };
  const tach = ([x, y, r, b], [u, v, p, q]) => assert.ok(r <= u || p <= x || b <= v || q <= y);
  const met = khung('.dt .met');
  assert.deepEqual(met, [242, 5, 346, 45]);
  for (const ten of ['.dt .oxy', '.dt .binh', '.dt-muc']) tach(met, khung(ten));
  for (const [w, h] of [[962, 325], [750, 260]]) {
    const ti = h / 1080;
    const map = w - (96 + 300) * ti - 11;
    const dung = map - 56;
    tach(met, [map, 54 * ti - 8, map + 300 * ti + 22, 266 * ti + 8]);
    tach(met, [dung - 66, 8, dung - 10, 56]);
    for (const x of [92, w - 92]) tach(met, [x - 66, h - 88 - 66, x + 66, h - 88 + 66]);
  }
  const px = 325 / 1080;
  assert.match(DONG_HO_DT, /32px.*\+ 2px/);
  assert.match(DONG_HO_DT, /top:calc\(\(env\(safe-area-inset-top\) - 4px/);
  assert.match(KIEU, /width:calc\(76\*var\(--co\)\)/);
  const ho = [34, 0, 110, 78];
  const muc = 962 - (900 + 58) * px;
  tach(ho, [muc, 116 * px, 962 - 58 * px, 404 * px]);
  tach(ho, [muc - 64, 0, 930, 48]); // Tally và nút Cheat sát bên trái
  tach(ho, [26, 171, 158, 303]);
});

test('GD-179: số mét và dấu hao Oxy trên màn chạm', () => {
  const t = dungCham();
  try {
    t.ctx.map.spawn = { x: 13, z: 14 };
    t.cham.capNhat(0);
    assert.equal(t.nut('met').textContent, '5 m');
    t.ctx.tow = { attachedId: 'p' };
    t.ctx.params['TowProfile.TowOxyMultiplier'] = 1.25;
    t.ctx.c1 = { so: { OxygenHudRule: { c1: { OneMarkMultiplier: 1.1, TwoMarkMultiplier: 1.2 } } } };
    t.ctx.map.scene = 'cinder';
    t.cham.capNhat(1);
    assert.equal(t.nut('met').textContent, '››');
    t.ctx.tow = null;
    t.cham.capNhat(2);
    assert.ok(t.nut('met').hidden);
  } finally { t.xong(); }
});

test('nút Back của Android: trong ván đi đúng đường Esc và giữ một mục lịch sử, ở Home trả cho trình duyệt', () => {
  const t = dungCham();
  try {
    const goi = [];
    t.cua.history = { state: null, pushState: () => goi.push('them'), back: () => goi.push('lui') };
    t.doc.body.addEventListener('keydown', (e) => goi.push(e.code));
    const back = () => t.cua.dispatchEvent({ type: 'popstate' });
    t.ctx.game = { where: 'trip' };
    t.cua.phat('pointerup', { pointerId: 9 });
    t.cua.phat('pointerup', { pointerId: 9 });
    assert.deepEqual(goi.splice(0), ['them'], 'chạm nhiều lần chỉ thêm một mục');
    back();
    assert.deepEqual(goi.splice(0), ['Escape', 'them']);
    t.ctx.game = null;
    back();
    assert.deepEqual(goi.splice(0), ['lui'], 'Home không có gì để đóng');
  } finally { t.xong(); }
});

test('GD-193: hai cần giữ kiểu lúc chạm, đổi kiểu ở lần chạm sau', () => {
  const t = dungCham();
  try {
    t.cham.capNhat(0);
    for (const [i, x] of [107, 737].entries()) {
      const can = t.lop.con[i];
      const cham = (loai, dx) => t.cua.phat(loai, { pointerId: 1, clientX: x + dx, clientY: 297 });
      const kiem = (de, num, co) => {
        assert.deepEqual([can.style.left, can.style.top, can.num.style.transform],
          [`${de}px`, '297px', `translate(${num}px, 0px)`]);
        const r = t.doc_();
        if (i) assert.deepEqual([r.aimActive, r.fireHeld], [co, co]);
        else assert.equal(Math.hypot(r.moveX, r.moveZ) > 0, co);
      };
      cham('pointerdown', 30);
      kiem(x + 30, 0, false);
      datCaiDat({ kieuCan: 'coDinh' });
      cham('pointermove', 90);
      kiem(x + 42, 48, true);
      cham('pointerup', 90);
      cham('pointerdown', 30);
      kiem(x, 30, true);
      datCaiDat({ kieuCan: 'theo' });
      cham('pointermove', 90);
      kiem(x, 48, true);
      cham('pointerup', 90);
      kiem(x, 0, false);
    }
  } finally { napCaiDat(null); t.xong(); }
});

test('GD-193: cài đặt cũ, lưu kiểu cần và chỉ hiện trên màn chạm', () => {
  const t = dungCham();
  try {
    t.doc.addEventListener = t.cua.addEventListener;
    t.doc.getElementById = () => null;
    let duLieu = '{}';
    const kho = { getItem: () => duLieu, setItem: (k, v) => { duLieu = v; } };
    napCaiDat(kho);
    assert.equal(kieuCan(), 'theo');
    const timCan = (e) => e.con[0]?.con?.[0] === 'Cần điều khiển' ? e
      : e.con.reduce((ra, c) => ra ?? (c.nodeType ? timCan(c) : null), null);
    assert.equal(timCan(dungCaiDat({ trang: 2 })), null);

    t.doc.querySelector = () => true;
    const man = dungCaiDat({ trang: 2 });
    const h = timCan(man);
    const nut = tim(h, 'gia');
    const ta = tim(man, 'giai').con[1];
    h.phat('pointerdown');
    assert.deepEqual([nut.textContent, ta.textContent], ['Theo tay', 'Cần chạy theo ngón tay.']);
    nut.doiSo(1);
    assert.deepEqual([nut.textContent, ta.textContent], ['Cố định', 'Cần đứng yên một chỗ.']);
    napCaiDat(kho);
    assert.equal(kieuCan(), 'coDinh');
  } finally { napCaiDat(null); t.xong(); }
});

test('đa chạm: cần trái, cần phải và Dash cùng lúc, nhả ngón nào mất ngón đó', () => {
  const t = dungCham();
  try {
    t.cham.capNhat(0);
    t.cua.phat('pointerdown', { pointerId: 1, clientX: 120, clientY: 300 });
    t.cua.phat('pointerdown', { pointerId: 2, clientX: 700, clientY: 300 });
    t.cua.phat('pointermove', { pointerId: 1, clientX: 150, clientY: 300 });
    t.cua.phat('pointermove', { pointerId: 2, clientX: 740, clientY: 300 });
    t.nut('dash').phat('pointerdown', { pointerId: 3 });
    let r = t.doc_();
    assert.ok(r.moveX > 0 && r.moveZ < 0 && r.aimActive && r.fire && r.fireHeld && r.dash);
    t.cua.phat('pointerup', { pointerId: 2, clientX: 2000, clientY: -50 });
    r = t.doc_();
    assert.deepEqual([r.moveX > 0, r.aimActive, r.fireHeld], [true, false, false], 'thả ngón phải ở ngoài màn');
    t.cua.phat('pointerup', { pointerId: 1, clientX: -30, clientY: 900 });
    assert.equal(t.doc_().moveX, 0);
  } finally { t.xong(); }
});

test('nút giữ: ngón trượt quá 32 px là nhả, chạm vạch cam gọi về hay đổi app thì nhả hết và tạm dừng', () => {
  const t = dungCham();
  let dung = 0;
  t.cua.addEventListener('blur', () => { dung += 1; });
  try {
    t.cham.capNhat(0);
    const binh = t.nut('binh');
    binh.phat('pointerdown', { pointerId: 1 });
    binh.phat('pointermove', { pointerId: 1, clientX: 180, clientY: 120 });
    assert.equal(t.doc_().useOxygenHeld, true, 'trượt 24 px vẫn giữ');
    binh.phat('pointermove', { pointerId: 1, clientX: 200, clientY: 120 });
    assert.equal(t.doc_().useOxygenHeld, false);
    binh.phat('pointerdown', { pointerId: 2 });
    t.cua.phat('pointerdown', { pointerId: 3, clientX: 120, clientY: 300 });
    t.cua.phat('pointermove', { pointerId: 3, clientX: 160, clientY: 300 });
    t.cua.phat('pointercancel', { pointerId: 3 });
    const r = t.doc_();
    assert.deepEqual([r.moveX, r.useOxygenHeld, dung], [0, false, 1]);
    t.xoay.doi({ matches: true });
    assert.equal(dung, 2, 'cầm dọc là tạm dừng');
  } finally { t.xong(); }
});

test('nút Chạy: chỉ ở trạm, giữ thì chạy, thả, trượt ra hay mất cảm ứng thì nhả (GD-205)', () => {
  let man = null;
  const t = dungCham(() => man);
  try {
    const nut = t.nut('chay');
    const dat = (id) => { nut.phat('pointerdown', { pointerId: id }); t.cham.capNhat(0); return t.doc_().runHeld; };
    const sau = (loai, e) => { nut.phat(loai, e); t.cham.capNhat(0); return t.doc_().runHeld; };
    t.cham.capNhat(0);
    assert.equal(nut.hidden, true, 'đang bay thì là chỗ của Dash');
    t.ctx.game = { where: 'station' };
    t.cham.capNhat(0);
    assert.deepEqual([nut.hidden, t.nut('dash').hidden, t.doc_().runHeld], [false, true, false]);
    for (const [i, loai] of ['pointerup', 'pointercancel', 'lostpointercapture'].entries()) {
      assert.equal(dat(i + 1), true, 'đang giữ');
      assert.equal(sau(loai, { pointerId: i + 1 }), false, loai);
    }
    assert.equal(dat(7), true);
    assert.equal(sau('pointermove', { pointerId: 7, clientX: 900, clientY: 900 }), false, 'trượt ra ngoài nút');
    assert.equal(dat(8), true);
    man = 'tram';
    t.cham.capNhat(1);
    man = null;
    t.cham.capNhat(2);
    assert.equal(t.doc_().runHeld, false, 'mở màn thì nhả, đóng lại không chạy hộ');
  } finally { t.xong(); }
});

test('mở màn hay chuyển sang phím thì ẩn nút và nhả cần, nút ngữ cảnh giữ recallHeld', () => {
  let man = null;
  const t = dungCham(() => man);
  try {
    t.ctx.player.prompt = { type: 'recall' };
    t.cham.capNhat(0);
    const viec = t.nut('viec');
    assert.equal(viec.hidden, false);
    viec.phat('pointerdown', { pointerId: 1 });
    assert.equal(t.doc_().recallHeld, true);
    t.cua.phat('pointerdown', { pointerId: 2, clientX: 120, clientY: 300 });
    t.cua.phat('pointermove', { pointerId: 2, clientX: 160, clientY: 300 });
    man = 'bando';
    t.cham.capNhat(1);
    assert.equal(tim(t.doc.body.con[1], 'dong-ban-do').hidden, false, 'bản đồ có nút đóng');
    const phimRa = [];
    t.cua.KeyboardEvent = class { constructor(type, o) { Object.assign(this, o, { type }); } };
    t.doc.body.dispatchEvent = (e) => phimRa.push(`${e.type} ${e.code}`);
    tim(t.doc.body.con[1], 'dong-ban-do').phat('pointerdown', { pointerId: 9 });
    assert.deepEqual(phimRa, ['keydown Escape', 'keyup Escape']);
    man = 'tamdung';
    t.cham.capNhat(1);
    const r = t.doc_();
    assert.deepEqual([t.lop.hidden, r.moveX, r.recallHeld], [true, 0, false]);
    man = null;
    t.cua.dispatchEvent({ type: 'keydown', code: 'KeyW', isTrusted: true, target: t.canvas, preventDefault() {} });
    t.cham.capNhat(2);
    assert.equal(t.lop.hidden, true);
    t.cua.phat('pointerdown', { pointerId: 3, clientX: 400, clientY: 200 });
    t.cham.capNhat(3);
    assert.equal(t.lop.hidden, false, 'chạm lại thì hiện');
  } finally { t.xong(); }
});

test('câu chỉ dẫn ghi nút theo thứ đang cầm, chưa dùng gì thì theo máy', () => {
  const cau = (kieu, manCham, ma = 'tut.t01') => tachChu(ma, phimTheo({}, kieu, manCham))[0].phim;
  assert.equal(cau('tay', false), 'Cần trái');
  assert.equal(cau('cham', true), 'Cần trái');
  assert.equal(cau('phim', true), 'W A S D', 'máy chạm cắm bàn phím thì ghi phím');
  assert.equal(cau(null, false), 'W A S D');
  assert.equal(phimTheo({ slot: '2' }, 'tay', false).slot, 'D-pad');
  assert.equal(phimTheo({ slot: '2' }, 'phim', false).slot, '2');
  for (const ma of Object.keys(CHU)) for (const t of tachChu(ma, phimTheo({}, 'tay', true))) if (t.phim) assert.ok(Object.values(PHIM_TAY).includes(t.phim), `${ma}: ${t.phim}`);
});

test('ô phím theo thứ đang cầm: tay cầm ra nút, chạm thì ẩn, chuột phím giữ nguyên', () => {
  datNhap('tay');
  assert.deepEqual(['E', 'J', 'Tab', 'M', 'Esc', '1', '2', '4'].map((p) => nhanPhim(p)), ['A', 'Start, rồi', 'Back', 'LB', 'Start', '◀', null, '▶']);
  assert.deepEqual(['E', 'Enter', 'Esc', 'Q', 'M', '1'].map((p) => nhanPhim(p, true)), ['RB', 'A', 'B', 'LB', null, null], 'trên màn thì theo ui/tay-cam.mjs');
  datNhap('cham');
  assert.equal(nhanPhim('E'), null);
  datNhap('phim');
  assert.equal(nhanPhim('E', false, true), 'E', 'máy chạm cắm bàn phím thì ghi phím');
  datNhap(null);
  assert.deepEqual([nhanPhim('E', false, false), nhanPhim('E', false, true)], ['E', null]);
});

test('màn chạm: câu nào không đọc ra câu nói thì có câu viết riêng (GD-151)', () => {
  for (const ma of Object.keys(CHU_CHAM)) assert.ok(CHU[ma], ma);
  // Không còn câu nào ghép từ tên nút, thêm câu mới có ô phím thì phải đọc lại.
  assert.deepEqual(Object.keys(CHU).filter((ma) => tachChu(ma, PHIM_CHAM, true).some((t) => t.phim)), []);
  assert.deepEqual(tachChu('tut.t32', PHIM_CHAM, true), ['Chạm nút Bản đồ để xem bản đồ lớn']);
  assert.deepEqual(tachChu('tut.t32', {}), [{ phim: 'M' }, ' mở bản đồ'], 'máy tính giữ câu cũ');
});

test('màn chạm 962 x 325: tên vật trên cảnh đủ 14 px thật, thanh chỉ dẫn đứng trên ô dụng cụ, máy tính giữ cỡ cũ (139)', async () => {
  const { coDoc, writeName, neHud } = await import('../src/render/nhan.mjs');
  const { datManCham } = await import('../src/data/cai-dat.mjs');
  const { KIEU } = await import('../src/ui/kieu.mjs');
  const co = () => { const g = { strokeText() {}, fillText() {} }; writeName(g, 'Mạch quặng sắt', 0, 0); return Number(/([\d.]+)px/.exec(g.font)[1]); };
  assert.deepEqual([co(), coDoc(20), neHud(100, 40, 80, 14)], [15, 20, 40]);
  try {
    Object.assign(globalThis, { innerWidth: 962, innerHeight: 325 });
    datManCham(true);
    gan(co() * 325 / 1080, 14, 1e-6);
    const px = 1080 / 325;
    assert.ok(neHud(100 * px, 40 * px, 80 * px, 14 * px) >= 100 * px, 'dưới cụm Oxy thì tụt xuống');
    assert.equal(neHud(400 * px, 200 * px, 0, 14 * px), 200 * px);
    assert.ok(neHud(480 * px, 20 * px, 80 * px, 14 * px) >= 50 * px, 'dưới dòng tên khu');
    assert.equal(neHud(480 * px, -9, 80 * px, 14 * px), -9, 'vật ra khỏi màn thì tên ra theo');
  } finally {
    datManCham(false);
    delete globalThis.innerWidth;
    delete globalThis.innerHeight;
  }
  assert.match(KIEU, /html\.cham \.ui-chi-dan\{font-size:calc\(14px\*var\(--px\)\)\}/);
  // Ô 48 px cách đáy 4 px cộng lề, tam giác nhô thêm 17 px: thanh phải cao hơn 69 px cộng lề.
  assert.ok(Number(/html\.cham \.ui-chi-dan\[data-o=bay\]\{bottom:calc\(\((\d+)px/.exec(KIEU)[1]) > 48 + 4 + 17);
});

test('GD-187: cú chạm đầu chỉ xin một lần, Cài đặt thử lại được trên cả hai giao diện', async () => {
  const t = dungCham();
  try {
    const { doc, cua } = t;
    doc.addEventListener = cua.addEventListener;
    doc.dispatchEvent = cua.dispatchEvent;
    doc.getElementById = () => null;
    cua.navigator = { userAgent: '' };
    doc.fullscreenEnabled = true;
    let lan = 0;
    let xong;
    doc.documentElement.requestFullscreen = () => {
      lan++;
      if (lan < 3) return Promise.reject();
      return new Promise((giai) => { xong = giai; });
    };
    cua.phat('pointerup');
    cua.phat('click', { pointerType: 'mouse' });
    assert.equal(lan, 0);
    cua.phat('click');
    cua.phat('click');
    await Promise.resolve();
    assert.equal(lan, 1);

    const may = dungCaiDat({});
    doc.querySelector = () => true;
    const cham = dungCaiDat({});
    const dong = tim(may, 'ui-dong-chinh');
    const hang = tim(cham, 'hang');
    const nut = tim(hang, 'gia');
    const kiem = (gia, ta, mo = false) => {
      assert.equal(dong.dataset.khoa, 'toan');
      assert.equal(nut.dataset.khoa, 'toan');
      assert.equal(dong.con[1].con[1].textContent, gia);
      assert.equal(nut.textContent, gia);
      assert.equal(tim(may, 'giai').textContent, ta);
      assert.equal(tim(cham, 'giai').con[1].textContent, ta);
      assert.equal(dong.classList.contains('mo'), mo);
      assert.equal(hang.classList.contains('mo'), mo);
    };
    const thuong = 'Toàn màn hình thì ẩn thanh của trình duyệt.';
    kiem('Cửa sổ', thuong);
    dong.phat('click', { detail: 1, target: dong });
    assert.equal(lan, 2);
    await Promise.resolve();
    kiem('Cửa sổ', 'Chỗ đang mở game chưa cho toàn màn hình. Mở link bằng Chrome hoặc Edge rồi bấm lại.');
    nut.phat('click', { detail: 1 });
    assert.equal(lan, 3);
    kiem('Cửa sổ', 'Chỗ đang mở game chưa cho toàn màn hình. Mở link bằng Chrome hoặc Edge rồi bấm lại.');
    doc.fullscreenElement = doc.documentElement;
    xong();
    await Promise.resolve();
    kiem('Toàn màn hình', thuong);
    doc.fullscreenElement = null;
    cua.phat('fullscreenchange');
    kiem('Cửa sổ', thuong);
    delete doc.documentElement.requestFullscreen;
    cua.phat('fullscreenchange');
    kiem('Cửa sổ', 'Chỗ đang mở game không cho toàn màn hình. Mở link bằng Chrome hoặc Edge.', true);
  } finally { t.xong(); }
});

test('GD-187: iPhone chỉ hiện lời giải thích, mở từ màn hình chính thì ẩn mục', async () => {
  const t = dungCham();
  try {
    const { doc, cua } = t;
    doc.addEventListener = cua.addEventListener;
    doc.getElementById = () => null;
    cua.navigator = { userAgent: 'Mozilla/5.0 (iPhone) CriOS/125' };
    let goi = false;
    let cham = false;
    doc.querySelector = (q) => q === 'link[rel="manifest"]' ? goi : q === '.ui-goc.dt-may' && cham;
    const dong = () => tim(dungCaiDat({}), cham ? 'hang' : 'ui-dong-chinh');
    for (cham of [false, true]) {
      goi = false;
      const kiem = (ta) => {
        const h = dong();
        assert.equal(h.the, 'div');
        assert.deepEqual(h.con.map((e) => e.con[0]), ['Chế độ màn hình', ta]);
        assert.equal(h.chon, undefined);
        assert.equal(tim(h, 'gia'), null);
      };
      kiem('iPhone không cho trang web mở toàn màn hình.');
      goi = true;
      kiem('Bấm Chia sẻ, chọn Thêm vào Màn hình chính, rồi mở game từ đó.');
      cua.navigator.standalone = true;
      assert.equal(dong().con[0].con[0], 'Tỉ lệ khung hình');
      cua.navigator.standalone = false;
      for (const cheDo of ['standalone', 'fullscreen']) {
        cua.matchMedia = (q) => ({ matches: q === `(display-mode: ${cheDo})` });
        assert.equal(dong().con[0].con[0], 'Tỉ lệ khung hình');
      }
      cua.matchMedia = () => ({ matches: true });
      doc.fullscreenElement = {}; // bật bằng nút thì mục phải còn để tắt
      kiem('Bấm Chia sẻ, chọn Thêm vào Màn hình chính, rồi mở game từ đó.');
      doc.fullscreenElement = null;
      cua.matchMedia = () => ({ matches: false });
    }
    doc.dispatchEvent = cua.dispatchEvent;
    doc.fullscreenEnabled = true;
    doc.documentElement.requestFullscreen = () => Promise.reject();
    const man = dungCaiDat({});
    tim(man, 'gia').phat('click', { detail: 1 });
    await Promise.resolve();
    assert.equal(tim(man, 'giai').con[1].textContent, 'Toàn màn hình thì ẩn thanh của trình duyệt.');
    doc.fullscreenEnabled = false;
    cua.navigator.userAgent = 'iPod';
    assert.equal(dong().con[1].con[0], 'Bấm Chia sẻ, chọn Thêm vào Màn hình chính, rồi mở game từ đó.');
  } finally { t.xong(); }
});

test('GD-187: màn 750 x 260 (iPhone ngang trong Safari), thẻ mục tiêu né ô Tally và nút việc, chữ đọc hết, Tạm dừng nằm trọn', () => {
  const doc = (f) => readFileSync(new URL(`../src/ui/${f}`, import.meta.url), 'utf8');
  const cham = doc('cham.mjs');
  const thap = cham.split('@media (max-height:300px){')[1];
  const so = (chuoi, re) => Number(re.exec(chuoi)[1]);
  const [w, h, le] = [750, 260, 47]; // lề tai thỏ hai bên
  // Thẻ ở trạm: mép phải của thẻ nằm bên trái cột nút việc, ô Tally đứng trên cột đó.
  const phaiThe = w - le - so(thap, /ui-the-muc-tieu\{[^}]*safe-area-inset-right\)\) \+ (\d+)px/);
  const trai = w - le - so(cham, /\.dt \.viec,\.dt \.tu-choi\{right:calc\(var\(--mr\) \+ (\d+)px\)/) - so(cham, /\.dt \.viec,\.dt \.tu-choi\{[^}]*width:(\d+)px/);
  assert.ok(phaiThe <= trai, `thẻ tới ${phaiThe}, nút từ ${trai}`);
  assert.doesNotMatch(cham, /(dt-muc span|ui-the-muc-tieu[^{]*h2)\{[^}]*(nowrap|ellipsis)/, 'mục tiêu không được cắt chữ');
  // Lúc bay: mục tiêu tối đa hai dòng, chạm để bung đủ câu.
  assert.match(cham, /\.dt-muc span\{[^}]*-webkit-line-clamp:2/);
  assert.match(cham, /\.dt-muc\.mo span\{display:block\}/);
  assert.match(cham, /closest\?\.\('\.dt-muc'\)\?\.classList\.toggle\('mo'\)/);
  // Màn mở đầu 750x260 (GD-202, bố cục A): năm dòng menu, mọi dòng 40 px, lấn vạch Home không quá 3 px.
  const thap194 = doc('kieu.mjs').split('@media (max-height:360px){')[1].split('\n}')[0];
  const dinh = so(thap194, /\.cot-menu\{top:calc\(var\(--u\)\*(\d+)\)/);
  assert.equal(so(thap194, /\.nut-menu\.muc-dau\{[^}]*min-height:calc\(var\(--u\)\*(\d+)\)/), 40);
  assert.ok(dinh + 40 + 4 * so(thap194, /\.nut-menu\{[^}]*min-height:calc\(var\(--u\)\*(\d+)\)/) <= h - 18, 'năm dòng menu vừa màn');
  // World Map: ba nút phóng to, thu nhỏ, chú giải không chồng nhau, nằm trên nút "Đóng bản đồ" và dưới mép trên.
  const banDo = doc('man/ban-do.mjs');
  const chua = so(banDo, /safe-area-inset-bottom\) \+ (\d+)px/);
  const cach = so(banDo, /var\(--nut-cham\) \+ (\d+)px \* var/);
  assert.match(cham, /\.dt \.dong-ban-do\{right:[^}]*top:[^}]*width:59px;height:61px/, 'X đóng bản đồ ở góc phải trên');
  assert.ok(h - 21 - chua - 3 * (48 + cach) >= 0, 'nút trên cùng không lọt khỏi màn');
  // Cài đặt: bốn thẻ trang đứng cạnh cột phải, không thẻ nào hẹp dưới 48 px (cả 667 px không tai thỏ).
  const nho = doc('man-dt.mjs').split('@media (max-height:300px),(max-width:700px){')[1].split('\n}')[0];
  for (const [w, le] of [[750, 47], [667, 32]]) {
    const trai = le + 12, phaiChip = le + so(doc('man-dt.mjs'), /\.hang-chip\{left:[^;]*;right:calc\(var\(--mr\) \+ (\d+)px/);
    assert.ok(phaiChip >= le - le + 260, 'thẻ trang không lấn cột phải');
    assert.ok((w - trai - phaiChip - 3 * 6) / 4 >= 48, `thẻ trang ở ${w}`);

  }
  // Tạm dừng: khung và chữ tên màn nằm trong 260 px.
  const dung = doc('man-dt.mjs').split('@media (max-height:300px){')[1];
  const tren = (lop) => h / 2 - so(dung, new RegExp(`\\.${lop}\\{[^}]*top:calc\\(50% - (\\d+)px`));
  assert.ok(tren('nap-dung') >= 0);
  assert.ok(tren('khung-dung') + so(dung, /\.khung-dung\{[^}]*height:(\d+)px/) <= h - 21);
});

test('GD-187: chạm sát mép trái thì chặn vuốt lùi trang, nút và chạm trong màn vẫn như cũ', () => {
  let lam; let chon;
  chanVuotLui({ addEventListener: (ten, f, o) => { assert.equal(ten, 'touchstart'); lam = f; chon = o; } });
  assert.equal(chon.passive, false);
  const chan = (x, nut) => {
    let da = false;
    lam({ changedTouches: [{ clientX: x }], target: { closest: () => nut ?? null }, preventDefault: () => { da = true; } });
    return da;
  };
  assert.equal(chan(5), true);
  assert.equal(chan(5, {}), false);
  assert.equal(chan(MEP_LUI), false);
});

test('GD-187: thanh dụng cụ bốn ô không đè ô túi trên màn hẹp', () => {
  const cham = readFileSync(new URL('src/ui/cham.mjs', GOC), 'utf8');
  const so = (re) => Number(re.exec(cham)[1]);
  const lui = so(/\.dt-o\{position:absolute;left:min\(50%,calc\(100% - var\(--mr\) - (\d+)px/);
  const phaiTui = so(/\.dt \.kg\{right:calc\(var\(--mr\) \+ (\d+)px/);
  const rongTui = so(/\.dt \.kg\{[^}]*width:(\d+)px/);
  for (const [w, mr] of [[750, 47], [667, 32], [844, 47]]) {
    const giua = Math.min(w / 2, w - mr - lui);
    const phaiThanh = giua - 204 / 2 - 16 + 236; // đai lưng rộng hơn hàng ô
    assert.ok(phaiThanh <= w - mr - phaiTui - rongTui, `${w}: đai tới ${phaiThanh}`);
  }
});


test('GD-162: nút việc không đè ô nào khi bay, ở 750 x 260, 962 x 325 và 667 x 375', () => {
  const css = readFileSync(new URL('../src/ui/cham.mjs', import.meta.url), 'utf8');
  const so = (chon, tu = 0) => {
    const dong = css.slice(tu).split(`${chon}{`)[1].split('}')[0];
    return (k) => Number(dong.match(new RegExp(`(?:^|;)${k}:(?:calc\\(var\\(--m.\\) \\+ )?(\\d+)px`))[1]);
  };
  const thuong = so('.dt button.viec'), thap = so('.dt.o-bay button.viec');
  const MR = 32, MB = 16;
  for (const [w, h] of [[750, 260], [962, 325], [667, 375]]) {
    const phai = h <= 300 ? thap('right') : 4, day = h <= 300 ? thap('bottom') : thuong('bottom');
    const nut = [w - MR - phai - 128, h - MB - day - 52, w - MR - phai, h - MB - day];
    const ti = h / 1080, map = w - (96 + 300) * ti - 11;
    // Số của các ô còn lại là số đo trên bản gom ở ba cỡ này.
    const o = {
      tamDung: [map - 56, 8, map - 8, 56], banDo: [map, 54 * ti - 8, map + 300 * ti + 22, 266 * ti + 8],
      oxy: [32, 7, 238, 48], met: [242, 5, 346, 45], mucTieu: [44, 48, 293, 83],
      dash: [w - MR - 188, h - MB - 120, w - MR - 124, h - MB - 64], tui: [w - MR - 252, h - MB - 68, w - MR - 192, h - MB - 8],
      canPhai: [w - 148, h - 144, w - 36, h - 32],
    };
    o.binh = [354, 4, 402, 52];
    assert.ok(nut[0] >= 0 && nut[1] >= 0 && nut[3] - nut[1] >= 48, `${w}x${h}`);
    for (const [ten, [u, v, p, q]] of Object.entries(o)) {
      const khe = ten === 'dash' || ten === 'canPhai' ? 12 : 0; // không sát ngón đang lái
      assert.ok(nut[2] + khe <= u || p + khe <= nut[0] || nut[3] + khe <= v || q + khe <= nut[1], `${w}x${h}: nút việc đè ${ten}`);
    }
  }
});
