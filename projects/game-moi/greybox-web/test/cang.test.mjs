// Cảng trên màn (Dev 5): cảnh, HUD, màn buổi tối, chuẩn bị bán, báo cáo. Mô hình đọc từ phiên thật, không dựng DOM.
// Chữ tràn và đè nhau kiểm ở xem-ui.html, window.kiemUi().
import { readFileSync } from 'node:fs';
import { test, assert, busGia, cho as choPhep } from './khung.mjs';
import * as thoai from '../src/data/thoai.mjs';
import { datNhap } from '../src/data/nhan-phim.mjs';
import * as trade from '../src/trade/index.mjs';
import { planMenu, stageOf, productName, toWorld, toScreen } from '../src/trade/menu.mjs';
import { SO_TAM } from '../src/trade/so-tam.mjs';
import { CHO_DAU } from '../src/render/canh-vip.mjs';
import { napC1 } from '../src/data/chuong-1.mjs';
import { createCamera, datRong, RONG_CHUAN } from '../src/core/camera.mjs';
import { createInput } from '../src/core/input.mjs';
import { drawPort, portCamera, shipSpot, promptSpot, CANH_CANG } from '../src/render/cang.mjs';
import { datCaiDat, datManCham } from '../src/data/cai-dat.mjs';
import { moHinhVat, hangDoiMay, nac, HINH, DICH_VU, datBangDt, veChuCang, BONG_HINH } from '../src/render/cang-hud.mjs';
import * as cang from '../src/ui/man/cang.mjs';
import * as chuanBi from '../src/ui/man/chuan-bi-ban.mjs';
import * as buoiToi from '../src/ui/man/buoi-toi.mjs';
import * as baoCao from '../src/ui/man/bao-cao.mjs';

const DT = 1 / 50;
const C1 = await napC1();
const MA = /(RES-|SMP-|TOL-|KH0|UI-|HUD-|CGO-|DL-|TA0)/;
const mau = (speciesId, star, uid) => ({ uid, speciesId, live: star > 0, star, kg: 1 });

function tao({ huongDan = false } = {}) {
  const ctx = {
    c1: C1, events: busGia(), input: {},
    game: {
      where: 'station', phase: 'evening', saveSeed: 7, day: 4, tally: 420, hangCaoNhat: 1, flags: {}, lastTrade: null, loadout: [], equipment: {},
      rooms: { KH04: true, KH05: true, KH06: true, KH07: true }, milestones: huongDan ? { 'C1.7': 3 } : { 'C1.7': 3, 'C1.8': 3 },
      storage: { items: { 'RES-101': 100, 'RES-102': 100, 'RES-103': 100, 'RES-105': 100 }, specimens: [mau('DL-G01', 2, 'a'), mau('DL-G01', 2, 'b'), mau('DL-G01', 0, 'c')] },
    },
  };
  trade.init(ctx);
  return ctx;
}
function mo(ctx, menu) {
  const p = planMenu(ctx, menu);
  assert.equal(p.ok, true, p.lyDo);
  ctx.game.storage = p.storage;
  ctx.game.where = 'port';
  ctx.events.emit('trade:start', { menu, stage: stageOf(ctx), fromStock: p.fromStock });
  return ctx.trade;
}
const chay = (ctx, n = 1, input = {}) => { for (let i = 0; i < n; i++) { ctx.input = { moveX: 0, moveZ: 0, ...input }; trade.step(ctx, DT); } };
const cho = (ctx, dk) => { let i = 0; while (!dk() && i++ < 20000) chay(ctx); assert.ok(dk(), 'chờ quá lâu'); };
const dungO = (ctx, p) => { Object.assign(ctx.trade.player, { x: p.x, z: p.z }); chay(ctx); };
const DV = { recharge: () => ({ kind: 'recharge', muc: 0, tam: 0.75 }), hull: () => ({ kind: 'hull', diem: [-1.5, 0.5].map((lech) => ({ lech, xong: false })) }), diag: () => ({ kind: 'diag', loi: 3, sai: 0 }) };
const THUONG = [{ key: 'CGO-101', qty: 6 }, { key: 'CGO-115', qty: 4 }];

// Canvas giả: ghi lại chữ đã vẽ, mọi lệnh khác bỏ qua.
function chuTrenCanh(ctx, the = [], dat) {
  const ra = [];
  const g = new Proxy({}, {
    get: (o, k) => (k in o ? o[k] : k === 'fillText' ? (s, x, y) => ra.push({ s, x, y }) : k === 'rect' ? (x, y, w, h) => { if (h > 60) the.push({ x, y, w, h }); } : k === 'measureText' ? (s) => ({ width: s.length * 11 }) : () => ({ addColorStop() {} })),
    set: (o, k, v) => { o[k] = v; return true; },
  });
  drawPort(g, createCamera(), ctx, 1, { dat });
  return ra;
}

test('GD-195: ghé giữa phiên, chừa hai phiên, đổi khách và câu qua lần tải lại', () => {
  const ctx = tao();
  ctx.vip = true;
  ctx.game.milestones['C1.6'] = 1;
  ctx.game.flags = { fizzo: { buoc: 'che' }, dobu: { buoc: 'xong' } };
  for (let phien = 1; phien <= 7; phien++) {
    ctx.game.storage = tao().game.storage;
    const t = mo(ctx, THUONG);
    t.time = t.duration * 0.4 - 4;
    cho(ctx, () => t.gheVip || t.time > t.duration * 0.6);
    if (![1, 4, 7].includes(phien)) assert.equal(t.gheVip, undefined);
    else {
      const id = phien === 4 ? 'dobu' : 'fizzo';
      const { ten, cau } = t.gheVip;
      assert.equal(t.gheVip.id, id);
      assert.equal(ten, thoai.KHACH_VIP[id].ten);
      assert.equal(cau, thoai.cauGheVip(id, id === 'dobu', phien === 7 ? 1 : 0));
      assert.ok(t.time + 3 >= t.duration * 0.4 && t.time + 3 <= t.duration * 0.6 + DT);
      const tau = [];
      const chu = chuTrenCanh(ctx, [], (cam, ma, p) => {
        if (ma.startsWith('PORT-VIP')) tau.push([ma, p]);
        return true;
      });
      assert.deepEqual(tau, [[id === 'dobu' ? 'PORT-VIP2' : 'PORT-VIP1', toWorld(CHO_DAU.u, CHO_DAU.v)]]);
      assert.ok(chu.some((c) => c.s === ten));
      assert.ok(chu.map((c) => c.s).join(' ').includes(cau));
      chay(ctx, id === 'dobu' ? 449 : 299); // Trumbo nói chậm, bong bóng 9 giây
      assert.ok(t.gheVip);
      chay(ctx, 2);
      assert.equal(t.gheVip, undefined);
    }
    ctx.game.flags.soPhien = phien;
    ctx.game.flags = JSON.parse(JSON.stringify(ctx.game.flags));
  }
  assert.equal(ctx.game.flags.fizzo.soGhe, 2);
  assert.equal(ctx.game.flags.dobu.soGhe, 1);
});

test('GD-195: đang đứng nhận dịch vụ thì khách ghé chờ tới khi rời tàu', () => {
  const ctx = tao();
  ctx.vip = true;
  ctx.game.milestones['C1.6'] = 1;
  ctx.game.flags = { fizzo: { buoc: 'che' }, dobu: { buoc: 'xong' } };
  const t = mo(ctx, THUONG);
  t.time = t.duration * 0.6;
  t.docks[0].ship = { id: 90, dock: 0, type: 'TA02', state: 'waiting', orderId: 90, timer: 0, service: { ...DV.hull(), when: 'pre', state: 'offered', wait: 0, patience: 99 } };
  t.orders = [{ id: 90, dock: 0, shipId: 90, key: 'CGO-101', patience: 40, patienceMax: 40 }];
  dungO(ctx, t.layout.docks[0]);
  chay(ctx, 100);
  assert.equal(t.prompt?.type, 'accept');
  assert.equal(t.gheVip, undefined);
  dungO(ctx, { x: 0, z: 0 });
  chay(ctx, 2);
  assert.ok(t.gheVip, 'rời tàu là khách ghé');
});

test('GD-195: tắt VIP, bán tạm, tối gặp hoặc nhận đều không ghé', () => {
  for (const lyDo of ['tat', 'tam', 'gap', 'nhan']) {
    const ctx = tao();
    ctx.vip = lyDo !== 'tat';
    ctx.game.milestones['C1.6'] = 1;
    ctx.game.flags = { fizzo: { buoc: 'che' }, dobu: { buoc: 'xong' } };
    if (lyDo === 'tam') ctx.game.rooms.KH07 = false;
    if (lyDo === 'gap') delete ctx.game.flags.dobu;
    if (lyDo === 'nhan') {
      ctx.game.flags.dobu.buoc = 'giao';
      ctx.game.storage.items['QST-DOBU'] = 1;
    }
    const t = mo(ctx, [{ key: 'CGO-101', qty: 1 }]);
    const truoc = JSON.stringify(ctx.game.flags);
    t.time = t.duration * 0.6;
    chay(ctx);
    assert.equal(t.gheVip, undefined, lyDo);
    assert.equal(JSON.stringify(ctx.game.flags), truoc);
  }
});

test('cảnh cảng của Art: vẽ đủ tấm đúng thứ tự, thay hết khối cũ, đèn cửa neo chỉ sáng ở dock có tàu, món nằm đúng BO_CUC (GD-123)', () => {
  const bang = JSON.parse(readFileSync(new URL('../anh/bang-anh.json', import.meta.url), 'utf8'));
  const rec = Object.entries(bang.images).filter(([ten, r]) => ten.startsWith(`${CANH_CANG}|`) && !r.rongHon); // bộ 16:9 vẽ
  assert.equal(bang.use[`tram:${CANH_CANG}:rong`].filter((ten) => bang.images[ten].rongHon).length, 2, 'thiếu mảnh nối Cảng (GD-155)');
  const canh = rec.map(([name, r]) => ({ name, img: { width: 100, height: 100, name }, pxPerU: r.pxPerU, room: { at: r.at, anchor: r.anchor, lop: r.lop, foot: r.foot, h: r.h } }));
  assert.ok(canh.length >= 20, `thiếu tấm: ${canh.length}`);
  const ctx = tao();
  const t = mo(ctx, THUONG);
  cho(ctx, () => t.docks.some((d) => d.ship));
  const [ve, khoa] = [[], []];
  const g = new Proxy({}, { get: (o, k) => (k in o ? o[k] : k === 'drawImage' ? (anh) => { if (anh.name) ve.push(anh.name.split('|').slice(1)); } : k === 'measureText' ? () => ({ width: 10 }) : () => ({ addColorStop() {} })), set: (o, k, v) => { o[k] = v; return true; } });
  drawPort(g, createCamera(), ctx, 1, { canh, dat: (c, ma) => { khoa.push(ma); return true; }, vach: () => assert.fail('vách cũ vẽ đè lên tranh') });
  const ten = ve.map((v) => v.at(-1));
  assert.deepEqual(khoa.filter((k) => !/^PORT-TA/.test(k)), [], 'còn khối cũ');
  assert.deepEqual(ve.slice(0, 2).map((v) => v[0]), ['ngoai', 'san']);
  for (const d of canh.filter((v) => v.room.lop !== 'sang')) assert.equal(ten.filter((v) => v === d.name.split('|').pop()).length, 1, d.name);
  for (const i of [0, 1, 2]) assert.equal(ten.includes(`Đèn cửa neo ${i + 1}`), !!t.docks[i].ship, `đèn neo ${i + 1}`);
  // Đổi BO_CUC mà chưa vẽ lại tranh thì người đứng lệch món.
  for (const [dau, p] of [['Máy chế', t.layout.fab], ['Kệ cất', t.layout.stash], ['Bình làm mát', t.layout.cooling], ['Khay chất thải', t.layout.waste]]) {
    const foot = canh.find((v) => v.name.split('|').pop().startsWith(dau)).room.foot;
    const giua = [0, 1].map((k) => foot.reduce((s, q) => s + q[k], 0) / foot.length);
    assert.ok(Math.hypot(giua[0] - p.x, giua[1] - p.z) < 0.01, `${dau}: tranh ${giua}, luật ${p.x}, ${p.z}`);
  }
});

test('cảnh cảng: đủ chỗ làm việc, thẻ đơn có tên tàu, tên món, chỉ vạch không số giây, không lộ mã, chữ nằm trong màn', () => {
  const ctx = tao();
  const t = mo(ctx, THUONG);
  cho(ctx, () => t.orders.length > 0);
  const ra = chuTrenCanh(ctx);
  const chu = ra.map((r) => r.s);
  for (const s of ['Fabricator', 'Quầy', 'Làm mát', 'Ô cất: 0']) assert.ok(chu.includes(s), `${s}: ${chu.join(' | ')}`);
  assert.ok(!chu.some((s) => /^Dock \d: (trống|có tàu|đang)/.test(s)), 'dock dùng được thì không ghi trạng thái');
  t.docks[1].needsReset = true;
  assert.ok(chuTrenCanh(ctx).some((r) => r.s === '▲ Dock 2: khóa cập kẹt'));
  t.docks[1].needsReset = false;
  // Chữ về máy gom vào một bảng ngoài sàn, lý do kẹt chỉ ghi một lần.
  Object.assign(t, { waste: 100 }).fab.blocked = ['khay chất thải đầy'];
  const kq = chuTrenCanh(ctx);
  assert.equal(kq.filter((r) => /Khay đầy/.test(r.s)).length, 1);
  for (const s of ['Fabricator', 'Nhiệt', 'Chất thải', 'Chờ chế', '100/100']) { const r = kq.find((c) => c.s === s); assert.ok(r && r.x >= 286 && r.y > 830 && r.y < 1026, s); }
  assert.ok(chu.some((s) => /^Dock \d: (Loose Bolt|Tàu vội)$/.test(s)));
  assert.ok(!chu.some((s) => / giây$/.test(s)), 'GD-190: thẻ chỉ có vạch');
  assert.deepEqual(chu.filter((s) => MA.test(s)), []);
  for (const r of ra) assert.ok(r.x >= 0 && r.x <= 1920 && r.y >= 0 && r.y <= 1080, `${r.s} ${r.x} ${r.y}`);
});

test('cảnh cảng: ba tàu đều có đơn và dịch vụ cao nhất thì các thẻ không đè nhau', () => {
  const ctx = tao();
  const t = mo(ctx, THUONG);
  t.docks.forEach((d, i) => {
    d.ship = { id: 90 + i, type: 'TA02', state: 'waiting', orderId: 90 + i, timer: 0, service: { ...DV.hull(), when: 'pre', state: 'offered', wait: 0, patience: 10 } };
  });
  t.orders = [0, 1, 2].map((i) => ({ id: 90 + i, dock: i, shipId: 90 + i, key: 'CGO-101', patience: 20, patienceMax: 40 }));
  for (const dock of [0, 1, 2]) {
    t.prompt = { type: 'accept', i: dock };
    const the = [];
    chuTrenCanh(ctx, the);
    assert.equal(the.length, 7); // sáu thẻ và bảng máy
    the.forEach((a, i) => the.slice(i + 1).forEach((b) => {
      const de = Math.min(a.x + a.w, b.x + b.w) > Math.max(a.x, b.x) && Math.min(a.y + a.h, b.y + b.h) > Math.max(a.y, b.y);
      assert.ok(!de, `đứng ở dock ${dock + 1}: ${JSON.stringify([a, b])}`);
    }));
  }
});

test('thực đơn ở cảng: cùng một hình CGO của món ở mọi máy, kèm tên ngắn và số còn (GD-180)', () => {
  const { icons } = JSON.parse(readFileSync(new URL('../anh/bang-anh.json', import.meta.url), 'utf8'));
  for (const { TradeProductID: id } of C1.TradeProduct) assert.ok(icons[id], `thiếu icon ${id}`);
  const ctx = tao();
  mo(ctx, THUONG);
  const hinh = () => cang.moHinh(ctx).menu.map((m) => [m.ma, m.ngan]);
  const may = hinh();
  assert.deepEqual(may, [['CGO-101', 'Bộ vá vỏ'], ['CGO-115', 'Cáp kéo tàu']]);
  try {
    datManCham(true);
    assert.deepEqual(hinh(), may);
  } finally { datManCham(false); }
  ctx.trade.menu = { 'CGO-161:2': 1, 'CGO-161:0': 1 };
  ctx.trade.sold = { 'CGO-161:2': 1 };
  assert.deepEqual(cang.moHinh(ctx).menu.map((m) => [m.ma, m.sao, m.chet, m.con]).sort(), [['CGO-161', 0, true, '1/1'], ['CGO-161', 2, false, 'Hết suất']]);
});

test('điện thoại 962 x 325: mọi chữ trong cảnh đủ 14 px thật, thẻ không đè nhau, nhãn sàn chỉ hiện khi đứng gần (138)', () => {
  const ctx = tao();
  ctx.game.flags = { disposed: true, cooled: true };
  ctx.game.milestones['C1.6'] = 3; // ba dock và dịch vụ thì đã có Linh, tàu nói bằng thẻ chứ không bong bóng
  const t = mo(ctx, THUONG);
  const px = 1080 / 325;
  const ve = (veCanh = (g) => drawPort(g, createCamera(), ctx, 1)) => {
    const [ra, the, luu, tron] = [[], [], [], []];
    let m = { x: 0, y: 0, k: 1 };
    const lam = {
      save: () => luu.push(m), restore: () => { m = luu.pop(); },
      translate: (x, y) => { m = { ...m, x: m.x + x * m.k, y: m.y + y * m.k }; }, scale: (k) => { m = { ...m, k: m.k * k }; },
      rect: (x, y, w, h) => { if (h > 60) the.push({ x: m.x + x * m.k, y: m.y + y * m.k, w: w * m.k, h: h * m.k }); },
      measureText: (s) => ({ width: s.length * 11 }),
      arc: (x, y, r) => tron.push({ x: m.x + x * m.k, y: m.y + y * m.k, r: r * m.k }),
    };
    const g = new Proxy({}, {
      get: (o, k) => (k in o ? o[k] : k === 'fillText' ? (s, x, y, rong) => ra.push({ s, rong, k: m.k, y: m.y + y * m.k, x: (m.x + x * m.k) / (1080 / innerHeight), co: (Number(/(\d+(?:\.\d+)?)px/.exec(o.font)[1]) * m.k) / (1080 / innerHeight) }) : lam[k] ?? (() => ({ addColorStop() {} }))),
      set: (o, k, v) => { o[k] = v; return true; },
    });
    veCanh(g);
    return { ra, the, tron };
  };
  try {
    Object.assign(globalThis, { innerWidth: 962, innerHeight: 325 });
    datManCham(true);
    datRong(2 * Math.round((962 * px) / 2));
    datBangDt(33, 137);
    t.docks.forEach((d, i) => { d.ship = { id: 90 + i, type: 'TA02', state: 'waiting', orderId: 90 + i, timer: 0, service: { ...DV.hull(), when: 'pre', state: 'accepted', wait: 0, patience: 10 } }; });
    t.orders = [0, 1, 2].map((i) => ({ id: 90 + i, dock: i, shipId: 90 + i, key: 'CGO-101', patience: 20, patienceMax: 40 }));
    const xem = (p, prompt) => { Object.assign(t.player, { x: p.x, z: p.z }); t.prompt = prompt; const v = ve(); for (const r of v.ra) assert.ok(r.co > 13.99 && r.x >= 0 && r.x <= innerWidth, JSON.stringify(r)); return v; };
    const tauO = t.layout.docks.map((d, i) => { const { u, v } = toScreen(d.x, d.z); return toWorld(...shipSpot(ctx, [u, v], i, { state: 'waiting' })); });
    const popup = () => { let m; ve((g) => { m = veChuCang(g, portCamera(createCamera()), ctx, tauO); }); return m.popup; };
    const de = (a, b) => Math.min(a.x + a.w, b.x + b.w) > Math.max(a.x, b.x) && Math.min(a.y + a.h, b.y + b.h) > Math.max(a.y, b.y);
    const xaDock = (q) => t.layout.docks.every((d) => Math.hypot(d.x - q.x, d.z - q.z) > 3.05);
    const { cooling, waste, stash, fab } = t.layout;
    const xaTau = [cooling, waste, stash, fab, { x: cooling.x + 2, z: cooling.z }].find(xaDock);
    // GD-190: một nhãn mỗi tàu, thẻ đủ chỉ cho tàu trong tầm, nằm trọn trong màn, không đè nhau, không quá 15% màn.
    for (const [w, h] of [[962, 325], [750, 260], [667, 375]]) {
      Object.assign(globalThis, { innerWidth: w, innerHeight: h });
      const u = Math.max(1080 / h, 1920 / w);
      datRong(Math.max(RONG_CHUAN, 2 * Math.round((w * u) / 2)));
      for (const [ai, tam] of [[xaTau, null], [t.layout.docks[0], 0], [t.layout.docks[1], 1], [t.layout.docks[2], 2]]) {
        xem(ai, null);
        const ds = popup();
        t.gheVip = { id: 'dobu', ten: thoai.KHACH_VIP.dobu.ten, cau: thoai.cauGheVip('dobu', false, 2) };
        const { ra } = xem(ai, null);
        const loi = ra.find((r) => r.s === t.gheVip.ten);
        assert.ok(loi, `GD-195: ${w} đứng ${tam ?? 'xa'}`);
        const bong = { x: loi.x * u - 22 * loi.k, y: loi.y - 28 * loi.k, w: 252 * loi.k, h: (60 + 28 * ra.filter((r) => t.gheVip.cau.includes(r.s) && r.x === loi.x).length) * loi.k };
        assert.ok(ds.every((q) => !de(bong, q)), 'bong bóng VIP đè thẻ tàu');
        const nguoi = portCamera(createCamera()).toScreen(ai.x, ai.z, 0.5);
        assert.ok(!de(bong, { x: nguoi.x - 1, y: nguoi.y - 1, w: 2, h: 2 }), `${w} đứng ${tam ?? 'xa'}: bong bóng VIP che người chơi`);
        delete t.gheVip;
        assert.deepEqual(ds.map((q) => q.i).sort(), [0, 1, 2], `${w}: mỗi tàu một popup`);
        assert.deepEqual(ds.filter((q) => q.loai === 'the').map((q) => q.i), tam === null ? [] : [tam], `${w}: đứng ${tam ?? 'xa'}`);
        ds.forEach((a, k) => ds.slice(k + 1).forEach((b) => assert.ok(!de(a, b), `${w} đứng ${tam ?? 'xa'}: ${JSON.stringify([a, b])}`)));
        for (const q of ds) assert.ok(q.x >= 0 && q.y >= 0 && q.x + q.w <= w * u + 1 && q.y + q.h <= h * u + 1, `${w}: ${JSON.stringify(q)}`);
        const than = ds.reduce((s, q) => s + (q.w - 12 * u) * (q.h - 12 * u), 0);
        assert.ok(than <= 0.15 * w * h * u * u, `${w}: popup chiếm ${((than * 100) / (w * h * u * u)).toFixed(0)}%`);
      }
      const chu = xem(t.layout.docks[2], { type: 'accept', i: 2 }).ra.map((r) => r.s);
      assert.ok(chu.includes('+20 Tally'), `${w}: ${chu.join(' | ')}`);
      assert.equal(chu.includes('Vá vỏ, đã vá 0/2'), h >= 300, `${w}: dòng phụ`); // màn thấp bỏ dòng phụ
      assert.ok(!chu.some((s) => / giây$/.test(s)), 'còn số giây');
    }
    Object.assign(globalThis, { innerWidth: 962, innerHeight: 325 });
    datRong(2 * Math.round((962 * px) / 2));
    // GD-186: chưa có Linh thì tàu chỉ có bong bóng, một tàu một popup: không nhãn, không thẻ.
    const dichVu = t.docks.map((d) => d.ship.service);
    t.docks.forEach((d) => { d.ship.service = null; });
    delete ctx.game.milestones['C1.6'];
    t.prompt = null;
    assert.deepEqual(popup(), []);
    ctx.game.milestones['C1.6'] = 3;
    t.docks.forEach((d, i) => { d.ship.service = dichVu[i]; });
    // Giao hàng rồi mà dịch vụ còn chạy: nhãn chỉ còn hình dịch vụ, không tên món, không số giây (D-TRADE-18).
    const hang = t.orders;
    t.orders = [];
    const conDv = xem(xaTau, null);
    assert.equal(popup().length, 3);
    assert.ok(!conDv.ra.some((r) => / giây$|\+\d+ Tally/.test(r.s)), conDv.ra.map((r) => r.s).join(' | '));
    t.orders = hang;
    const dock = xem(t.layout.docks[1], null);
    // GD-180: ô sao của hàng đang cầm không đè đầu chữ ở quầy.
    const don = t.orders; // bỏ thẻ đơn để chữ "Bộ vá vỏ" còn lại là nhãn quầy
    Object.assign(t, { orders: [], counter: [null, 'CGO-101', null], prompt: null });
    Object.assign(t.player, { x: -2.6, z: -0.5, faceX: 1, faceZ: 0 }); // không có người 3D thì hàng nằm trên đầu, đứng thấp cho ô sao ngang hàng chữ
    const xNhan = (hang) => { t.hand = hang; return ve().ra.find((r) => r.s === 'Bộ vá vỏ').x; };
    assert.ok(xNhan('CGO-161:1') > xNhan('CGO-101'), 'nhãn chưa né ô sao');
    Object.assign(t, { orders: don, hand: null, counter: [null, null, null] });
    const chu = (v) => v.ra.map((r) => r.s);
    // GD-183: bảy tên món trên thẻ đủ, chữ dài thì ép hẹp chứ không tràn khỏi thẻ, đĩa dịch vụ không đè chữ.
    Object.assign(t.player, { x: t.layout.docks[0].x, z: t.layout.docks[0].z });
    for (const p of ctx.c1.TradeProduct) {
      t.orders = don.map((d, i) => ({ ...d, key: p.TradeProductID >= 'CGO-16' ? `${p.TradeProductID}:3` : p.TradeProductID, dock: i }));
      const v = ve();
      const ten = v.ra.find((r) => r.s === productName(ctx, p.TradeProductID).replace(/^Hàng (.)/, (_, c) => c.toUpperCase()));
      assert.ok(ten?.rong, p.TradeProductID);
      const phai = ten.x * px + ten.rong * ten.k;
      for (const c of v.tron) assert.ok(!(c.x + c.r > ten.x * px && c.x - c.r < phai && c.y + c.r > ten.y - 10 * ten.k && c.y - c.r < ten.y + 10 * ten.k), `${ten.s} bị đè ${JSON.stringify(c)}`);
    }
    t.orders = don;
    assert.ok(!chu(dock).some((s) => /Làm mát|Ô cất|Dock \d: |\d\/100|Loose Bolt/.test(s)), chu(dock).join(' | '));
    assert.ok(chu(xem({ x: cooling.x + 2, z: cooling.z }, null)).includes('Làm mát'));
    assert.ok(chu(xem(cooling, { type: 'cool' })).includes('Làm mát máy'));
    assert.ok(chu(xem(waste, { type: 'dispose' })).includes('Nén chất thải'));
  } finally {
    datManCham(false);
    datRong(RONG_CHUAN);
    delete globalThis.innerWidth;
    delete globalThis.innerHeight;
  }
});

test('dịch vụ trên màn: ba loại có hình riêng, thẻ nói đúng việc, lần đầu có một dòng cách làm, khớp strings.tsv', () => {
  const chuoi = Object.fromEntries(readFileSync(new URL('../../strings/strings.tsv', import.meta.url), 'utf8').split(/\r?\n/).map((d) => d.split('\t')));
  const viec = { recharge: 'thả ở vùng sáng', hull: 'Đến điểm hở sát tàu', diag: 'Đang xem bảng' };
  for (const kind of Object.keys(DV)) {
    const ctx = tao();
    ctx.game.flags = { disposed: true, cooled: true };
    const t = mo(ctx, THUONG);
    cho(ctx, () => t.orders.length > 0);
    const { dock } = t.orders[0];
    t.docks[dock].ship.service = { ...DV[kind](), when: 'pre', state: 'offered', wait: 0, patience: 25 };
    assert.notEqual(cang.moHinh(ctx).goiY, cang.CACH_LAM[kind], 'chưa tới gần thì chưa chỉ');
    dungO(ctx, t.layout.docks[dock]);
    assert.equal(cang.moHinh(ctx).goiY, cang.CACH_LAM[kind]);
    assert.equal(chuoi[`hint.svc.${kind}`], cang.CACH_LAM[kind]);
    assert.equal(chuoi[`lbl.svc.${kind}`], DICH_VU[kind]);
    datNhap('cham');
    assert.equal(cang.moHinh(ctx).goiY, cang.CACH_CHAM[kind]);
    assert.doesNotMatch(cang.CACH_CHAM[kind], /\bE\b/);
    datNhap(null);
    chay(ctx, 1, { interact: true, interactHeld: true });
    chay(ctx);
    const chu = chuTrenCanh(ctx).map((r) => r.s);
    for (const s of [DICH_VU[kind], viec[kind]]) assert.ok(chu.includes(s), `${kind}: ${chu.join(' | ')}`);
    ctx.game.flags.dichVu = { [kind]: 'xong' };
    assert.notEqual(cang.moHinh(ctx).goiY, cang.CACH_LAM[kind], 'đã làm xong một lần thì thôi chỉ');
  }
});

test('bảng chẩn đoán: module lỗi khác hình và sáng lệch nhịp, 2 lần mỗi giây, bật Giảm chuyển động vẫn còn khác hình', () => {
  const ctx = tao();
  ctx.game.flags = { disposed: true, cooled: true };
  const t = mo(ctx, THUONG);
  cho(ctx, () => t.orders.length > 0);
  assert.equal(cang.moHinh(ctx).bang, null);
  const { dock } = t.orders[0];
  t.docks[dock].ship.service = { ...DV.diag(), when: 'pre', state: 'offered', wait: 0, patience: 25 };
  dungO(ctx, t.layout.docks[dock]);
  chay(ctx, 1, { interact: true, interactHeld: true });
  const nhip = Array.from({ length: 12 }, (_, n) => { t.time = 96.1 + n / 2; return cang.moHinhBang(ctx).o; });
  for (const o of nhip) assert.deepEqual(o.map((m) => m.la), [1, 2, 3, 4, 5, 6].map((i) => i === 3));
  const deu = (i) => nhip.slice(1).every((o, n) => o[i].sang !== nhip[n][i].sang);
  assert.deepEqual([0, 1, 2, 3, 4, 5].map(deu), [true, true, false, true, true, true], 'chỉ module lỗi nhấp đứt nhịp');
  assert.notEqual(nhip[0][0].sang, nhip[0][1].sang, 'module thường lệch pha nhau');
  datCaiDat({ giamChuyenDong: true });
  assert.ok(cang.moHinhBang(ctx).o.every((m) => m.sang));
  assert.equal(cang.moHinhBang(ctx).o.filter((m) => m.la).length, 1);
  datCaiDat({ giamChuyenDong: null });
  chay(ctx, 1, { slot: 1 });
  assert.deepEqual([cang.moHinhBang(ctx).cho, cang.moHinhBang(ctx).o[0].sai], [true, true]);
});

test('phím số 5 và 6 tới được bảng chẩn đoán', () => {
  const cua = new EventTarget();
  const doc = createInput(cua);
  cua.dispatchEvent(Object.assign(new Event('keydown', { cancelable: true }), { code: 'Digit6' }));
  assert.equal(doc.read(createCamera()).slot, 6);
});

test('cảnh cảng: tàu trượt vào từ ngoài rồi đứng sát mép sàn, vòng nhắc nằm đúng chỗ làm việc', () => {
  const ctx = tao();
  const { layout } = mo(ctx, THUONG);
  const xa = shipSpot(ctx, [6, 0], 1, { state: 'docking', timer: 1e9 });
  const day = shipSpot(ctx, [6, 0], 1, { state: 'waiting' });
  assert.ok(xa[0] > day[0] && day[0] > layout.half.u);
  assert.equal(promptSpot(layout, { type: 'take', i: 1 }), layout.counter[1]);
  assert.equal(promptSpot(layout, { type: 'deliver', i: 2 }), layout.docks[2]);
  assert.equal(promptSpot(layout, null), null);
});

test('phím từ chối dịch vụ: thẻ hiện R, bấm R từ chối, giữ F thì không', () => {
  const ctx = tao();
  const t = mo(ctx, THUONG);
  cho(ctx, () => t.orders.length > 0);
  const dock = t.orders[0].dock;
  const tau = t.docks[dock].ship;
  tau.service = { ...DV.recharge(), when: 'pre', state: 'offered', wait: 0, patience: 25 };
  dungO(ctx, t.layout.docks[dock]);
  const chu = chuTrenCanh(ctx).map((r) => r.s);
  assert.ok(chu.includes('R') && chu.includes('Từ chối') && !chu.includes('F'), chu.join(' | '));
  const cua = new EventTarget();
  const doc = createInput(cua);
  const bam = (loai, code) => cua.dispatchEvent(Object.assign(new Event(loai, { cancelable: true }), { code }));
  const cam = createCamera();
  bam('keydown', 'KeyF');
  ctx.input = doc.read(cam);
  trade.step(ctx, DT);
  assert.equal(tau.service.state, 'offered');
  bam('keydown', 'KeyR');
  ctx.input = doc.read(cam);
  trade.step(ctx, DT);
  assert.equal(tau.service.state, 'declined');
  assert.equal(doc.read(cam).decline, false, 'mỗi lần bấm chỉ tính một lần');
});

test('cảnh cảng: mọi món bán được đều có hình riêng', () => {
  for (const p of C1.TradeProduct) assert.ok(HINH[p.TradeProductID], p.TradeProductID);
});

test('mô hình cảnh: cầm đúng món thì mời giao, cầm sai thì nói tàu cần gì', () => {
  const ctx = tao();
  const t = mo(ctx, THUONG);
  cho(ctx, () => t.orders.length > 0);
  const don = t.orders[0];
  t.hand = don.key;
  dungO(ctx, t.layout.docks[don.dock]);
  assert.deepEqual(moHinhVat(ctx).nhac, { phim: 'E', chu: 'Giao hàng' });
  t.hand = don.key === 'CGO-101' ? 'CGO-115' : 'CGO-101';
  chay(ctx);
  const m = moHinhVat(ctx);
  assert.equal(m.nhac.phim, null);
  assert.match(m.nhac.chu, new RegExp(`^Sai loại, tàu cần ${C1.TradeProduct.find((p) => p.TradeProductID === don.key).NameKey}`));
});

test('mô hình cảnh: hàng đợi máy bỏ đơn đã có hàng, thanh kiên nhẫn ba nấc', () => {
  const t = { stash: { a: 1 }, counter: [null, 'b', null], hand: null, fab: { job: { key: 'c' }, loaded: { a: 3, b: 3, c: 3 } }, orders: ['a', 'a', 'b', 'c', 'c', 'd'].map((key) => ({ key })) };
  assert.deepEqual(hangDoiMay(t), ['a', 'c'], 'món không còn suất nạp thì máy không chế được');
  assert.deepEqual([1, 0.51, 0.5, 0.26, 0.25, 0].map(nac), [3, 3, 2, 2, 1, 1]);
});

test('mô hình cảnh: nhiệt và chất thải báo sắp kẹt rồi mới báo kẹt, phiên hướng dẫn thì ẩn', () => {
  const ctx = tao();
  const t = mo(ctx, THUONG);
  Object.assign(t, { heat: 0, waste: 0 });
  let m = moHinhVat(ctx);
  assert.equal(m.nhiet.chu, null);
  assert.equal(m.thai.chu, null);
  t.waste = 69;
  assert.equal(moHinhVat(ctx).thai.chu, null);
  Object.assign(t, { heat: 75, waste: 70 }); // Waste.WarningThreshold 0,7
  m = moHinhVat(ctx);
  assert.deepEqual([m.nhiet.chu, m.nhiet.nguy, m.may.canh, m.thai.chu, m.thai.nguy], ['Máy nóng', false, true, 'Gần đầy', false]);
  Object.assign(t, { heat: 95, overheated: true, waste: 100 });
  m = moHinhVat(ctx);
  assert.deepEqual([m.nhiet.chu, m.nhiet.nguy, m.thai.chu, m.thai.nguy], ['Quá nhiệt', true, 'Khay đầy', true]);
  const hd = tao({ huongDan: true });
  mo(hd, [{ key: SO_TAM.tutorialProduct, qty: 1 }]);
  m = moHinhVat(hd);
  assert.equal(m.nhiet, null);
  assert.equal(m.thai, null);
});

test('mô hình cảnh: giữ E ở chỗ làm mát hiện thẻ tại chỗ, đi khỏi thì hết thẻ', () => {
  const ctx = tao();
  const t = mo(ctx, THUONG);
  t.heat = 80;
  dungO(ctx, t.layout.cooling);
  assert.equal(moHinhVat(ctx).the.ten, 'Làm mát máy');
  chay(ctx, 5, { interactHeld: true });
  assert.equal(moHinhVat(ctx).the.dang, true);
  dungO(ctx, { x: 0, z: 0 });
  assert.equal(moHinhVat(ctx).the, null);
});

test('HUD cảng: chỉ có trong phiên, đếm lùi, Menu trừ suất đã nhận, gộp khi quá 5 dòng, +Tally 1,5 giây', () => {
  const ctx = tao();
  assert.equal(cang.moHinh(ctx), null);
  const t = mo(ctx, THUONG);
  const nho = {};
  let m = cang.moHinh(ctx, 0, nho);
  assert.equal(m.gio, 'Còn 5:00');
  assert.deepEqual(m.menu.map((x) => x.con), ['6/6', '4/4']);
  cho(ctx, () => t.orders.length > 0);
  m = cang.moHinh(ctx, 1, nho);
  assert.equal(m.menu.reduce((a, x) => a + Number(x.con.split('/')[0]), 0), 10 - t.orders.length);
  t.stats.goods += 35;
  assert.equal(cang.moHinh(ctx, 2, nho).cong, null); // G34b: tàu lành xong tiền mới bay lên
  assert.equal(cang.moHinh(ctx, 3, nho).cong, '+35 Tally');
  assert.equal(cang.moHinh(ctx, 4.4, nho).cong, '+35 Tally');
  assert.equal(cang.moHinh(ctx, 4.6, nho).cong, null);
  t.stats.services += 10; // tiền dịch vụ thì bay ngay
  assert.equal(cang.moHinh(ctx, 4.7, nho).cong, '+10 Tally');
  t.time = t.duration - 8;
  m = cang.moHinh(ctx, 4.8, nho);
  assert.deepEqual([m.gio, m.gap, m.ngung], ['Còn 0:08', true, 'Ngừng nhận tàu']);
  t.menu = { 'CGO-101': 1, 'CGO-116': 1, 'CGO-115': 1, 'CGO-162': 1, 'CGO-161:2': 1, 'CGO-161:3': 1 };
  t.sold = { 'CGO-101': 1 };
  t.reserved = {};
  m = cang.moHinh(ctx, 5, nho);
  assert.equal(m.menu.length, 4);
  assert.equal(m.menu[3].ten, 'Và 3 món nữa');
  assert.ok(m.menu.slice(0, 3).every((x) => !x.het));
});

test('HUD cảng: phiên hướng dẫn chỉ từng bước từ lúc chờ tàu tới lúc giao xong', () => {
  const ctx = tao({ huongDan: true });
  const t = mo(ctx, [{ key: SO_TAM.tutorialProduct, qty: 1 }]);
  const goi = () => cang.moHinh(ctx, 0, {}).goiY;
  assert.match(goi(), /Tikko sắp tới/);
  cho(ctx, () => t.orders.length > 0);
  assert.match(goi(), /Fabricator tự chế/);
  cho(ctx, () => t.counter.some(Boolean));
  assert.match(goi(), /Tới quầy/);
  t.hand = t.orders[0].key;
  t.counter = [null, null, null];
  assert.match(goi(), new RegExp(`dock ${t.orders[0].dock + 1}`));
  datNhap('cham');
  assert.match(goi(), /rồi bấm Giao$/);
  datNhap(null);
});

test('Buổi tối: thẻ khóa nói lý do, đúng một nút chính, chuẩn bị bán mở menu', () => {
  const ctx = tao();
  let m = buoiToi.moHinh(ctx);
  assert.equal(m.the.filter((t) => t.chinh).length, 1);
  assert.ok(!JSON.stringify(m).toLowerCase().includes('số thử'), 'chữ nội bộ không ra tới người chơi');
  ctx.game.rooms.KH04 = false;
  m = buoiToi.moHinh(ctx);
  assert.ok(m.the[0].lyDo);
  assert.equal(m.the[0].chinh, false);
  const goi = [];
  buoiToi.thaoTac({ ctx, doi: (x) => goi.push(x) }).toi.ban();
  assert.deepEqual(goi, [{ menu: {} }]);
});

test('Chuẩn bị bán: chọn món, trừ nguyên liệu, thiếu thì khóa kèm lý do, đầy menu thì khóa loại mới', () => {
  const ctx = tao();
  assert.equal(chuanBi.moHinh(ctx, { menu: {} }).lyDo, 'Chưa chọn món nào');
  let m = chuanBi.moHinh(ctx, { menu: { 'CGO-101': 2 }, hoiMo: true });
  assert.equal(m.lyDo, null);
  assert.equal(m.suatMoi, 'Nạp 2 suất mới');
  assert.ok(m.nap.length > 0);
  assert.match(m.hoi, /^Nạp 2 suất/);
  assert.deepEqual(JSON.stringify([m.nap, m.menu.map((x) => x.ten), m.ho.map((h) => h.ten)]).match(MA), null);
  m = chuanBi.moHinh(ctx, { menu: { 'CGO-101': 999 }, hoiMo: true });
  assert.ok(m.lyDo && m.nap.some((x) => x.thieu));
  assert.equal(m.hoi, null, 'không hỏi mở bán khi còn thiếu');
  const loai = [...new Set(chuanBi.moHinh(ctx, {}).ho.map((h) => h.hang[0].key))];
  m = chuanBi.moHinh(ctx, { menu: Object.fromEntries(loai.slice(0, 4).map((k) => [k, 1])) });
  assert.ok(m.day);
  assert.ok(m.ho.slice(4).every((h) => h.hang.every((s) => s.khoa)));
  const hd = tao({ huongDan: true });
  m = chuanBi.moHinh(hd, { menu: chuanBi.menuDau(hd) });
  assert.ok(m.huongDan && m.menu.length === 1 && m.menu[0].coDinh);
});

test('Báo cáo: chưa có phiên thì không hiện, suất mất đổi ra nguyên liệu, uy tín có dấu', () => {
  const ctx = tao();
  assert.equal(baoCao.moHinh(ctx), null);
  ctx.game.lastTrade = { done: 2, taken: 3, queueLeft: 1, goods: 70, tips: 5, services: 20, tally: 95, rpTruoc: 10, rpSau: 8, leftover: { 'CGO-115': 1 }, lost: { 'CGO-101': 2, 'CGO-161:2': 1 }, cause: null };
  const m = baoCao.moHinh(ctx);
  assert.deepEqual([m.don, m.roi, m.tong, m.uyTin], ['2/3', '2', '95 Tally', '-2 (đang có 8)']);
  assert.equal(m.giu.length, 1);
  assert.ok(m.mat.some((x) => x.ten.includes('★★☆')));
  assert.equal(JSON.stringify(m).match(MA), null);
});

test('màn mẫu của cảng: ít nhất hai trạng thái, không lộ mã', () => {
  for (const s of [cang, chuanBi, buoiToi, baoCao]) {
    assert.ok(Object.keys(s.mau).length >= 2, s.id);
    assert.equal(JSON.stringify(s.mau).match(MA), null, s.id);
  }
});

const TEN_LOI = 'bong bóng Tikko: hiện từ lúc giao xong đơn hướng dẫn tới khi tàu rời, phiên vẫn chạy, phiên thường không có';
if (!thoai.BONG_BONG?.['C1.8']) choPhep(TEN_LOI, 'chờ Dev 4 thêm BONG_BONG vào src/data/thoai.mjs');
else test(TEN_LOI, () => {
  assert.equal(thoai.BONG_BONG['C1.8'].cau, 'Tikko biết chỗ có lõi to lắm nha, xong phiên Tikko kể cho!');
  const giao = (ctx) => {
    const t = ctx.trade;
    cho(ctx, () => t.orders.length > 0);
    const { key, dock } = t.orders[0];
    assert.equal(moHinhVat(ctx).loi, null, 'chưa giao thì chưa nói');
    t.hand = key;
    dungO(ctx, t.layout.docks[dock]);
    chay(ctx, 1, { interact: true, interactHeld: true });
    assert.equal(t.stats.done, 1);
    return dock;
  };
  const ctx = tao({ huongDan: true });
  const t = mo(ctx, [{ key: SO_TAM.tutorialProduct, qty: 1 }]);
  const dock = giao(ctx);
  assert.equal(moHinhVat(ctx).loi, null, 'chưa có Linh thì tàu không nói chữ (G51b)');
  ctx.game.milestones['C1.6'] = 1;
  assert.deepEqual(moHinhVat(ctx).loi, { i: dock, ten: 'Tikko', cau: thoai.BONG_BONG['C1.8'].cau });
  const luc = t.time;
  const x = t.player.x;
  chay(ctx, 25, { moveX: -1 });
  assert.ok(t.time > luc + 0.4, 'đồng hồ phiên vẫn chạy');
  assert.notEqual(t.player.x, x, 'vẫn đi được');
  assert.ok(moHinhVat(ctx).loi);
  cho(ctx, () => t.state === 'report');
  const thuong = tao();
  mo(thuong, THUONG);
  giao(thuong);
  assert.equal(moHinhVat(thuong).loi, null);
});

test('GD-166: chưa có Linh thì tàu dùng bong bóng hình theo lúc, có Linh thì thôi', () => {
  const ctx = tao({ huongDan: true });
  const t = mo(ctx, [{ key: SO_TAM.tutorialProduct, qty: 1 }]);
  const bong = () => moHinhVat(ctx).tau.find(Boolean)?.bong;
  cho(ctx, () => t.docks.some((d) => d.ship));
  assert.equal(bong(), 'ghe');
  cho(ctx, () => t.orders.length > 0);
  assert.equal(bong(), 'xin');
  const don = t.orders[0];
  don.patience = don.patienceMax * 0.2;
  assert.equal(bong(), 'cho');
  t.hand = don.key;
  dungO(ctx, t.layout.docks[don.dock]);
  chay(ctx, 1, { interact: true, interactHeld: true });
  assert.equal(bong(), 'tra');
  chay(ctx, 1.9 / DT);
  assert.equal(bong(), 'tra', 'ô trả Tally đủ 2 giây');
  chay(ctx, 0.2 / DT);
  assert.equal(bong(), 've');
  chay(ctx, 2.8 / DT);
  assert.equal(bong(), 've', 'ô đưa hình đủ 3 giây');
  cho(ctx, () => t.docks[don.dock].ship?.state === 'undocking');
  assert.equal(bong(), 'chao', 'xong hai ô mới chào và đi');
  t.docks[don.dock].ship.daGiao = false;
  assert.equal(bong(), 'chao', 'đi mà chưa mua được');
  ctx.game.milestones['C1.6'] = 1;
  assert.equal(bong(), null);
});

test('GD-166: số ô bong bóng khớp bảng của Art', async () => {
  const { readFile } = await import('node:fs/promises');
  const b = JSON.parse(await readFile(new URL('../anh/ui/bong-tikko.json', import.meta.url)));
  assert.deepEqual({ ...BONG_HINH }, { file: b.file, o: b.o, rong: b.rong, cao: b.cao, net: b.net, duoi: b.duoi });
});

test('cộng đèn sau cùng: phần người khuất sau quầy không bị giữ lại, đèn mặt quầy không in hình người', async () => {
  const { giuNguoi } = await import('../src/render/nguoi.mjs');
  const viec = [];
  const but = (ten) => ({ canvas: { width: 1920, height: 1080 }, globalCompositeOperation: 'source-over', save() {}, restore() {}, translate() {}, scale() {}, setTransform: (...a) => viec.push([ten, 'dat', ...a]), drawImage(...a) { viec.push([ten, this.globalCompositeOperation, a[0]]); } });
  const cu = globalThis.document;
  globalThis.document = { createElement: () => { const c = but('giu'); return { getContext: () => c }; } };
  try {
    const g = but('man');
    giuNguoi({ render: {} }, g, () => viec.push(['den']), true, [{ anh: 'nguoi', canh: 100, x: 40, y: 30 }], (c) => c.drawImage('quay'));
  } finally { if (cu === undefined) delete globalThis.document; else globalThis.document = cu; }
  const xoa = viec.findIndex((v) => v[2] === 'quay');
  assert.deepEqual(viec[xoa], ['giu', 'destination-out', 'quay']);
  assert.deepEqual(viec[xoa - 1], ['giu', 'dat', 1, 0, 0, 1, -40, -30]);
  assert.ok(xoa > viec.findIndex((v) => v[2] === 'nguoi') && xoa < viec.findIndex((v) => v[0] === 'den'));
});

test('GD-166: cảng chạy tạm, màn chuẩn bị điền sẵn phần dư, chỗ chưa sửa không hiện phím, báo cáo bỏ Uy tín và có Tikko bán Oxy', () => {
  const ctx = tao();
  Object.assign(ctx.game.rooms, { KH05: false, KH06: false, KH07: false });
  ctx.game.storage.items = { 'RES-101': 60, 'RES-105': 40 };
  const menu = chuanBi.menuDau(ctx);
  let m = chuanBi.moHinh(ctx, { menu });
  assert.deepEqual([m.menuTen, m.tam, m.phienDai], ['Menu tối đa 3 suất', 'Cảng còn hỏng, chỉ bán được Bộ vá vỏ', 'Phiên dài 180 giây']);
  assert.ok(m.menu[0].n >= 1 && m.menu[0].n <= 3 && m.menu[0].max === 3);
  assert.equal(m.lan, null, 'điền sẵn không lấn vào việc kế tiếp');
  assert.ok(m.ho.filter((h) => h.id !== SO_TAM.tutorialProduct).every((h) => h.hang.every((s) => s.khoa === 'Sửa xong cảng' && s.mo)));
  assert.deepEqual([m.ho[0].id, m.ho[0].hang[0].khoa, m.ho.length > 1], [SO_TAM.tutorialProduct, null, true], 'món bán được đứng đầu');

  const can = ctx.game.storage.items['RES-101'] = 10;
  assert.equal(chuanBi.menuDau(ctx)[SO_TAM.tutorialProduct], 0, 'không dư thì điền 0, vẫn mở màn');
  m = chuanBi.moHinh(ctx, { menu: { [SO_TAM.tutorialProduct]: 2 } });
  assert.ok(can && /^Còn thiếu \d+ .+ để sửa Xưởng$/.test(m.lan), m.lan);

  const t = mo(ctx, [{ key: SO_TAM.tutorialProduct, qty: 1 }]);
  for (const cho1 of [t.layout.cooling, t.layout.waste, t.layout.docks[0], t.layout.docks[1]]) {
    dungO(ctx, cho1);
    chay(ctx, 1);
    assert.equal(t.prompt, null, 'G80: đứng gần không hiện phím');
  }
  const vat = moHinhVat(ctx);
  assert.deepEqual([vat.nhiet, vat.thai, vat.dock[0].chu, vat.dock[1].chu], [null, null, 'Dock 1: chưa sửa', 'Dock 2: chưa sửa']);

  ctx.game.lastTrade = { tam: true, goods: 35, tips: 3, tally: 38, done: 1, taken: 1, rpTruoc: 0, rpSau: 0 };
  ctx.game.where = 'station';
  const bc = baoCao.moHinh(ctx);
  assert.deepEqual([bc.tam, bc.oxy.lyDo], [true, null]);
});

test('G11b: màn chuẩn bị báo thiếu đúng mẫu và giảm số suất khi tranh quặng', () => {
  const ctx = tao();
  ctx.game.storage.items['RES-103'] = 2;
  const m = chuanBi.moHinh(ctx, { menu: { 'CGO-115': 1, 'CGO-161:2': 3 } });
  assert.equal(m.menu.find((d) => d.key === 'CGO-161:2').max, 1);
  assert.deepEqual(m.nap.filter((x) => x.thieu).map((x) => [x.ten, x.sao, x.can - x.co]), [['Quặng sắt thiên thạch', 0, 2], ['Driftmoth', 2, 1]]);
});

test('GD-183: đủ bốn loại thì món ngoài menu khóa với chữ riêng', () => {
  const ctx = tao();
  ctx.game.storage.specimens.push(mau('DL-G04', 3, 'd'));
  const menu = { 'CGO-101': 1, 'CGO-115': 1, 'CGO-116': 1, 'CGO-161:2': 1 };
  const hang = chuanBi.moHinh(ctx, { menu }).ho.flatMap((h) => h.hang);
  // Khóa theo loại: mức sao khác của món đã chọn vẫn chọn được.
  const loai = new Set(Object.keys(menu).map((k) => k.split(':')[0]));
  assert.ok(hang.some((x) => x.khoa));
  for (const x of hang) assert.equal(x.khoa, loai.has(x.key.split(':')[0]) ? null : 'Đủ 4 loại', x.ten);
});

test('GD-183: thẻ món đỏ khi kho không đủ, xám khi menu lấy hết, nguyên liệu chung nháy, ô động cơ', () => {
  const ctx = tao();
  ctx.game.rooms.ENG1 = false;
  ctx.game.storage.items = { 'RES-101': 4, 'RES-102': 3, 'RES-103': 1 };
  ctx.game.storage.specimens = [];
  const the = (m, ten) => m.ho.flatMap((h) => h.hang).find((x) => x.ten === ten);
  let m = chuanBi.moHinh(ctx, { menu: { 'CGO-101': 1 } });
  assert.deepEqual(the(m, 'Bộ vá vỏ').nl.map((x) => x.trang), ['het'], 'đã chọn, hết để thêm thì xám');
  assert.equal(the(m, 'Bộ vá vỏ').mo, false);
  assert.deepEqual(the(m, 'Bình đẩy').nl.map((x) => x.trang), ['thieu', 'het'], 'băng không có thì đỏ, vỏ bị menu lấy thì xám');
  assert.equal(the(m, 'Bình đẩy').mo, true);
  assert.deepEqual(m.nap.map((x) => [x.ten, x.co, x.can, x.thieu, x.dongCo]), [['Mảnh vỏ Cradle', 4, 4, false, true]]);
  ctx.game.rooms.ENG1 = true;
  assert.equal(chuanBi.moHinh(ctx, { menu: { 'CGO-101': 1 } }).nap[0].dongCo, false);

  const ui = { menu: {} };
  const lam = chuanBi.thaoTac({ ctx, ui, doi: (x) => Object.assign(ui, x) });
  ctx.game.storage.items = { 'RES-101': 4, 'RES-105': 2 };
  lam.themMon('CGO-116');
  assert.deepEqual(ui.nhay, ['RES-101'], 'Bộ vá vỏ tụt vì chung Mảnh vỏ');
  lam.datSuat('CGO-116', 0);
  assert.deepEqual([ui.nhay, chuanBi.dongMenu(ui)], [[], []], 'bỏ về 0 thì ra khỏi menu, không nháy');
});
