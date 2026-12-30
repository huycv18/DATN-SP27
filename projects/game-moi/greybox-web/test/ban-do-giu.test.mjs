// Phần bản đồ đã mở giữ qua chuyến và qua lần tải lại, phóng và kéo trên màn chạm (GD-158). Module thật, DOM giả.
import { test, assert, docJson } from './khung.mjs';
import { createWorld } from '../src/core/world.mjs';
import * as game from '../src/game/index.mjs';
import * as tools from '../src/tools/index.mjs';
import { taoSuong, nenSuong, giaiSuong, daMo, khungBanDo, phongNgon, TRON_MAP } from '../src/tools/logic.mjs';
import { datManCham, datLeTai } from '../src/data/cai-dat.mjs';
import { datRong } from '../src/core/camera.mjs';

const DATA = { ...docJson('../ban-giao/greybox-web/greybox-map.json'), MapShape: docJson('../ban-giao/greybox-web/map-dang-a.json') };

test('nén theo bit: mở hết map ngoài và Cinder vẫn dưới 10 KB, đọc lại đúng chỗ, dữ liệu hỏng thì trống', () => {
  const ngoai = taoSuong({ minX: -34, maxX: 508, minZ: -151, maxZ: 245.9 });
  const cinder = taoSuong({ minX: 0, maxX: 67, minZ: 0, maxZ: 26 });
  for (const s of [ngoai, cinder]) s.da.fill(1);
  const chu = JSON.stringify({ wake: nenSuong(ngoai), cinder: nenSuong(cinder) });
  assert.ok(chu.length < 10240, `${chu.length} ký tự`);
  assert.ok(giaiSuong(nenSuong(ngoai), ngoai).every((v) => v === 1));

  const s = taoSuong({ minX: 0, maxX: 41, minZ: 0, maxZ: 21 });
  s.da[10 * s.nx + 20] = 1;
  const luu = nenSuong(s);
  const rong = taoSuong({ minX: -5, maxX: 60, minZ: -3, maxZ: 30 }); // lưới đổi cỡ
  assert.equal(daMo({ ...rong, da: giaiSuong(luu, rong) }, 20.5, 10.5), true);
  assert.equal(giaiSuong(luu, rong).reduce((a, v) => a + v, 0), 4);
  for (const hong of [undefined, null, 5, 'x', {}, { ...luu, b: '!!!' }, { ...luu, b: 'AA==' }, { ...luu, w: -1 }, { ...luu, w: 1e9 }, { ...luu, x: 'a' }]) {
    assert.ok(giaiSuong(hong, s).every((v) => v === 0), JSON.stringify(hong));
  }
});

// Một "trang": thế giới, công cụ trên màn với DOM giả, kho dùng chung giữa các lần tải lại.
async function trang(kho) {
  const { ctx, step } = await createWorld(DATA, { seed: 1 });
  let cat = 0;
  const g = new Proxy({ clip: () => cat++ }, { get: (o, k) => (k in o ? o[k] : () => ({ data: [], width: 1, addColorStop() {} })), set: () => true });
  const nghe = {};
  const luu = { 'novent.choi': kho.doc() };
  // Mỗi canvas ghi lại ô đã tô (kèm màu) và khung vật cản đã cắt, để so hình thật vẽ ra chứ không chỉ mảng dữ liệu (GD-170).
  const tam = [];
  const veRieng = () => {
    const ghi = { to: new Map(), cat: new Set() };
    const c = new Proxy(ghi, { get: (o, k) => (k === 'fillRect' ? (i, j, w, h) => { if (w === 1 && h === 1) o.to.set(`${i},${j}`, o.fillStyle); }
      : k === 'rect' ? (x, y, w, h) => { if (w === h) o.cat.add(`${x / w},${y / h}`); } : k in o ? o[k] : g[k]), set: (o, k, v) => { o[k] = v; return true; } });
    tam.push(ghi);
    return c;
  };
  const phanTu = () => { let c; return { style: {}, dataset: {}, value: '', append() {}, replaceChildren() {}, addEventListener() {}, remove() {}, getContext: () => (c ??= veRieng()) }; };
  const cua = {
    addEventListener: (ten, fn) => (nghe[ten] ??= []).push(fn),
    localStorage: { getItem: (k) => (k === 'novent.choi' ? kho.doc() : null), setItem: (k, v) => { if (k === 'novent.choi') kho.ghi(v); } },
    alert: (s) => { throw new Error(s); },
  };
  const overlays = [];
  ctx.render.addOverlay = (fn) => overlays.push(fn);
  const t = tools.init(ctx, { document: { createElement: phanTu, querySelector: phanTu, body: phanTu(), defaultView: cua }, toCanvas: (e) => ({ x: e.clientX, y: e.clientY }) });
  const ve = () => overlays.forEach((fn) => fn(g, ctx, { camera: ctx.camera, player: ctx.player, time: 0 }));
  return {
    ctx, t, step, ve, soCat: () => cat, tam,
    phat: (ten, e = {}) => (nghe[ten] ?? []).forEach((fn) => fn({ type: ten, preventDefault() {}, stopImmediatePropagation() {}, ...e })),
    // Đứng ở (x, z) rồi vẽ một khung: mở sương quanh đó.
    mo: (x, z) => { Object.assign(ctx.player, { x, z }); ve(); },
    // Xuất phát và bỏ chuyến đều cần một bước mô phỏng mới tới nơi.
    xuat() { const r = game.xuatPhat(ctx); assert.equal(r.ok, true, r.lyDo); step({}); },
    bo() { game.boChuyen(ctx); step({}); assert.equal(ctx.game.where, 'station'); },
  };
}
const XA = [200, 60]; // ô xa trạm, chỉ mở được khi bay tới

test('mở một vùng, về, xuất phát lại: ô còn biết, chưa tính là thấy chuyến này; tải lại trang giữa chuyến vẫn còn', async () => {
  const kho = game.khoBoNho();
  const a = await trang(kho);
  assert.equal(game.choiMoi(a.ctx, { seed: 5, kho }).ok, true);
  a.xuat();
  a.mo(...XA);
  assert.ok(daMo(a.t.trang.suong, ...XA));
  a.bo(); // thua hay bỏ chuyến vẫn giữ
  a.xuat();
  a.ve();
  const su = a.t.trang.suong;
  assert.equal(daMo(su, ...XA), false, 'ô cũ chưa tính là tới gần trong chuyến này');
  assert.equal(daMo({ ...su, da: su.cu }, ...XA), true, 'ô cũ phải còn');

  // Chuyến đang dở: mở thêm chỗ khác rồi đóng tab (pagehide), không kịp hết chuyến.
  a.mo(300, 100);
  a.phat('pagehide');
  const truoc = JSON.parse(kho.doc());
  assert.equal(truoc.where, 'trip');
  const b = await trang(kho);
  assert.equal(game.choiTiep(b.ctx, { kho }).ok, true);
  assert.equal(b.ctx.game.where, 'station');
  assert.deepEqual(b.ctx.game.storage, truoc.storage, 'Kho giữ nguyên');
  b.ctx.game.phase = 'morning'; // chuyến dở tính mất pha, chuyến đêm chưa mở
  b.xuat();
  b.ve();
  for (const o of [XA, [300, 100]]) assert.equal(daMo({ ...b.t.trang.suong, da: b.t.trang.suong.cu }, ...o), true, String(o));
});

test('ô mở chuyến trước vẽ ra sáng y ô mới mở, địa hình hiện đủ (GD-170)', async () => {
  const kho = game.khoBoNho();
  const a = await trang(kho);
  game.choiMoi(a.ctx, { seed: 5, kho });
  a.xuat();
  for (let x = 30; x <= 210; x += 15) for (const z of [20, 45, 70]) a.mo(x, z);
  a.bo();
  a.xuat();
  a.mo(...XA);
  const su = a.t.trang.suong;
  const anh = a.t.trang.anh.getContext('2d');
  const mau = (k) => anh.to.get(`${k % su.nx},${Math.floor(k / su.nx)}`);
  const trongAnh = (dk) => [...su.da.keys()].filter((k) => dk(k) && mau(k) !== undefined);
  const [moi, cu] = [trongAnh((k) => su.da[k]), trongAnh((k) => !su.da[k] && su.cu[k])];
  assert.ok(moi.length > 100 && cu.length > 1000, `${moi.length} ô mới, ${cu.length} ô cũ`);
  assert.deepEqual([...new Set([...moi, ...cu].map(mau))], [mau(moi[0])], 'một mức sáng');
  const vatCu = [...a.t.trang.anhVat.minimap.canvas.getContext('2d').cat].filter((o) => {
    const [i, j] = o.split(',').map(Number);
    return su.cu[j * su.nx + i] && !su.da[j * su.nx + i];
  });
  assert.ok(vatCu.length > 0, 'vật cản hiện ở ô cũ');
});

test('thế giới mới thì trống; phần bản đồ hỏng thì bỏ riêng, không mất ván', async () => {
  const kho = game.khoBoNho();
  const a = await trang(kho);
  game.choiMoi(a.ctx, { seed: 5, kho });
  a.xuat();
  a.mo(...XA);
  a.bo();
  game.choiMoi(a.ctx, { seed: 6, kho });
  a.xuat();
  a.ve();
  assert.equal(daMo({ ...a.t.trang.suong, da: a.t.trang.suong.cu }, ...XA), false);

  for (const hong of ['abc', 7, { wake: { b: '!!' }, vung: 5 }]) {
    const van = JSON.parse(kho.doc());
    van.flags.banDo = hong;
    const k = game.khoBoNho(JSON.stringify(van));
    const b = await trang(k);
    assert.equal(game.choiTiep(b.ctx, { kho: k }).ok, true, JSON.stringify(hong));
    b.xuat();
    b.mo(...XA);
    b.phat('pagehide');
    assert.ok(giaiSuong(JSON.parse(k.doc()).flags.banDo.wake, b.t.trang.suong).some((v) => v), 'ghi lại được sau dữ liệu hỏng');
  }
});

test('Cinder giữ cả vật cản ở ô cũ; ngoài trời thì không', async () => {
  const kho = game.khoBoNho();
  const a = await trang(kho);
  game.choiMoi(a.ctx, { seed: 5, kho });
  a.ctx.game.rooms.KH04 = true;
  const vao = () => { a.xuat(); a.ctx.events.emit('scene:request', { to: 'cinder' }); assert.equal(a.ctx.map.scene, 'cinder'); };
  vao();
  const { x, z } = a.ctx.map.spawn;
  a.mo(x + 5, z);
  a.bo();
  vao();
  Object.assign(a.ctx.player, { x: -999, z: -999 }); // không mở thêm ô nào
  const truoc = a.soCat();
  a.ve();
  const lanDau = a.soCat() - truoc; // có dựng lại ảnh vật cản
  a.ve();
  const lanSau = a.soCat() - truoc - lanDau;
  assert.ok(lanDau > lanSau, `ô cũ trong Cinder phải vẽ vật cản (${lanDau}, ${lanSau})`);
});

test('màn chạm: hai ngón chụm quanh điểm giữa, một ngón kéo, chạm hai lần về trọn, khung to mà vẫn trong màn', async () => {
  const k = { x: 100, y: 0, w: 1000, h: 600 };
  const hai = phongNgon(TRON_MAP, k, [{ x: 500, y: 300 }, { x: 700, y: 300 }], [{ x: 400, y: 300 }, { x: 800, y: 300 }]);
  assert.equal(hai.ti, 2);
  assert.equal(hai.x, -500); // điểm map dưới giữa hai ngón (cách mép khung 500) đứng yên
  assert.deepEqual(phongNgon(hai, k, [{ x: 500, y: 300 }], [{ x: 530, y: 290 }]), { ti: 2, x: -470, y: -310 });
  assert.deepEqual(phongNgon(TRON_MAP, k, [{ x: 500, y: 300 }], [{ x: 900, y: 0 }]), TRON_MAP, 'chưa phóng thì không kéo được');
  assert.equal(phongNgon(TRON_MAP, k, [{ x: 0, y: 0 }, { x: 10, y: 0 }], [{ x: 0, y: 0 }, { x: 900, y: 0 }]).ti, 4);

  const a = await trang(game.khoBoNho());
  game.choiMoi(a.ctx, { seed: 5, kho: game.khoBoNho() });
  a.xuat();
  const may = khungBanDo(a.ctx, 'world_map');
  datManCham(true);
  try {
    for (const rong of [1920, 3196]) { // 16:9 và 962 x 325
      datRong(rong);
      const m = khungBanDo(a.ctx, 'world_map');
      assert.ok(m.w >= may.w && m.x >= 0 && m.x + m.w <= (rong - 1920) / 2 + 1530 && m.y >= 0 && m.y + m.h <= 1080, JSON.stringify(m));
      assert.ok(Math.abs(m.w / m.h - may.w / may.h) < 1e-9 && Math.abs(m.tiLe[0] / may.tiLe[0] - m.w / may.w) < 1e-9);
    }
  } finally { datManCham(false); datRong(1920); }

  a.phat('keydown', { code: 'KeyM', target: { tagName: 'CANVAS' } });
  a.ve();
  assert.equal(a.t.trang.banDoMo, true);
  const kb = khungBanDo(a.ctx, 'world_map');
  const [cx, cy] = [kb.x + kb.w / 2, kb.y + kb.h / 2];
  const ngon = (ten, id, x, y) => a.phat(ten, { pointerType: 'touch', pointerId: id, clientX: x, clientY: y });
  const dich = () => a.t.trang.phongMap.ngoai?.dich ?? TRON_MAP;
  ngon('pointerdown', 1, cx - 50, cy);
  ngon('pointerdown', 2, cx + 50, cy);
  ngon('pointermove', 2, cx + 150, cy);
  assert.equal(dich().ti, 2);
  ngon('pointerup', 1, cx - 50, cy);
  ngon('pointerup', 2, cx + 150, cy);
  assert.equal(dich().ti, 2, 'nhấc tay không tính là chạm hai lần');
  for (const id of [3, 4]) { ngon('pointerdown', id, cx, cy); ngon('pointerup', id, cx, cy); }
  assert.equal(dich().ti, 1);
  ngon('pointerdown', 5, 5, 5); // ngoài khung: không nhận
  ngon('pointermove', 5, 500, 500);
  assert.deepEqual(dich(), TRON_MAP);
});

test('GD-187: World Map trên màn chạm né lề tai thỏ', async () => {
  const a = await trang(game.khoBoNho());
  game.choiMoi(a.ctx, { seed: 5, kho: game.khoBoNho() });
  datManCham(true);
  try {
    for (const [w, h] of [[844, 390], [750, 260]]) {
      datRong((w * 1080) / h);
      datLeTai((47 * 1080) / h);
      const m = khungBanDo(a.ctx, 'world_map');
      assert.ok(m.x >= (47 * 1080) / h - 0.001, `${w}: mép trái ${m.x}`);
    }
  } finally { datLeTai(0); datManCham(false); datRong(1920); }
});
