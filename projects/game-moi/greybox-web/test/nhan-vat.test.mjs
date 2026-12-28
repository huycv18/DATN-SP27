// Nhân vật 3D: dựng được bằng three.js không cần trình duyệt, đúng cỡ, không đụng mô phỏng, hỏng thì vẽ trụ.
import { test, assert, gan, docJson } from './khung.mjs';
import * as T from '../thu-vien/three.module.js';
import { taoDoNghe } from '../src/nhan-vat/khoi.mjs';
import { existsSync } from 'node:fs';
import DO from '../src/nhan-vat/so-do.mjs';
import { dungModel, taoNhanVat, NGUOI, TEN, HINH } from '../src/nhan-vat/index.mjs';
import { dangCua, tronDang, datDang, gocMat, DANG_THANG } from '../src/nhan-vat/dang.mjs';
import { createBuoc, sai } from '../src/nhan-vat/buoc.mjs';
import { VU_KHI, TAY_SAU, KHOA_SUNG, createCam, dungVuKhi } from '../src/nhan-vat/vu-khi.mjs';
import { veNguoi, mauNguoi, co3d, hinhNguoi } from '../src/render/nguoi.mjs';
import { oCua, HANG, taoHinh2D } from '../src/nhan-vat/hinh-2d.mjs';
import { createCamera } from '../src/core/camera.mjs';
import { NHAN_VAT, napCaiDat, datCaiDat, datMayCham, chatLuong, nhanVat } from '../src/data/cai-dat.mjs';

const k = taoDoNghe(T);
const PL = () => ({ x: 1, z: 2, vx: 3, vz: -4, faceX: 0.6, faceZ: 0.8, radius: 0.4, mode: 'flying', hold: null, stunTime: 0 });

test('bốn người, hai bộ đồ: đúng chiều cao, chân ở sàn, không số hỏng', () => {
  for (const id of Object.keys(NGUOI)) for (const bo of ['ngoai', 'tram']) {
    const m = dungModel(k, id, bo);
    datDang(m, DANG_THANG);
    m.khop.goc.updateMatrixWorld(true);
    const h = new T.Box3().setFromObject(m.khop.goc, true);
    const ten = `${id} ${bo}`;
    assert.ok([...h.min.toArray(), ...h.max.toArray()].every(Number.isFinite), ten);
    gan(h.min.y, 0, 0.02 * m.cao, `${ten} chân`);
    gan(h.max.y, m.cao, 0.04 * m.cao, `${ten} đỉnh`);
  }
  assert.equal(NGUOI.viet.cao, 1);
  assert.equal(NGUOI.niamh.cao, 0.94);
  assert.deepEqual([NGUOI.jonas.cao, NGUOI.mei.cao], [0.94, 0.82]);
  assert.deepEqual(NHAN_VAT.map(([id, ten]) => [id, ten]), Object.entries(TEN));
});

test('hình phủ có đủ file, mọi mảnh nằm trong hình', () => {
  for (const id of Object.keys(NGUOI)) for (const bo of ['ngoai', 'tram']) {
    const ten = HINH(id, bo);
    assert.ok(existsSync(new URL(`../anh/nhan-vat/${ten}.webp`, import.meta.url)), ten);
    for (const b of [...DO[ten].boPhan, ...(DO[ten].khan ? [DO[ten].khan] : [])]) for (const o of Object.values(b.uv)) assert.ok(o.length === 4 && o.every((v) => v >= 0 && v <= 1) && o[0] <= o[2] && o[1] <= o[3], `${ten} ${b.ten}`);
  }
});

test('mặt model quay đúng hướng nhìn, khi trục Z của game ngược với three.js', () => {
  const m = dungModel(k, 'viet', 'ngoai');
  for (const [fx, fz] of [[1, 0], [0, 1], [-1, 0], [0, -1], [0.6, 0.8]]) {
    datDang(m, { ...DANG_THANG, goc: gocMat(fx, fz) });
    m.khop.goc.updateMatrixWorld(true);
    const v = new T.Vector3(0, 0, 1).applyQuaternion(m.khop.xoay.getWorldQuaternion(new T.Quaternion()));
    gan(v.x, fx, 1e-6);
    gan(-v.z, fz, 1e-6);
  }
});

test('ngả người về phía đang bay dù mặt quay hướng nào', () => {
  const m = dungModel(k, 'niamh', 'ngoai');
  for (const [fx, fz] of [[1, 0], [-0.6, 0.8]]) {
    const d = dangCua({ ...PL(), vx: 5, vz: 0, faceX: fx, faceZ: fz }, 0, { yen: true });
    datDang(m, d);
    m.khop.goc.updateMatrixWorld(true);
    const len = new T.Vector3(0, 1, 0).applyQuaternion(m.khop.nga.getWorldQuaternion(new T.Quaternion()));
    assert.ok(len.x > 0.2 && Math.abs(len.z) < 1e-6, `${len.x} ${len.z}`);
  }
});

test('dáng chỉ đọc người chơi, góc mặt đi đường ngắn', () => {
  for (const them of [{}, { dashing: true }, { mode: 'suffocating' }, { stunTime: 1 }, { hold: { progress: 0.5 } }]) {
    const pl = Object.freeze({ ...PL(), ...them });
    assert.ok(Object.values(dangCua(pl, 1.3)).every(Number.isFinite));
    assert.ok(Object.values(dangCua(pl, 1.3, { dung: true, tay: 1 })).every(Number.isFinite));
  }
  const a = tronDang({ ...DANG_THANG, goc: 3 }, { ...DANG_THANG, goc: -3 }, 0.02);
  assert.ok(a.goc > 3 && a.goc < 3.3);
  const yen = (t) => dangCua(PL(), t, { yen: true });
  assert.deepEqual(yen(1), yen(2), 'Giảm chuyển động thì không nhấp nhô');
});

test('vẽ model không đổi mô phỏng: bật và tắt cho cùng kết quả', async () => {
  const { createRenderer } = await import('../src/render/render.mjs');
  const { loadModules, createWorld } = await import('../src/core/index.mjs');
  const but = () => new Proxy({ globalAlpha: 1 }, { get: (o, ten) => (ten in o ? o[ten] : () => ({ width: 10, addColorStop() {}, setTransform() {}, data: [] })), set: (o, ten, v) => { o[ten] = v; return true; } });
  const vai = (width, height) => { const c = but(); return { width, height, addEventListener() {}, getContext: () => c }; };
  let lan = 0;
  class May { constructor({ canvas }) { this.domElement = canvas; } setClearColor() {} setViewport() {} setScissor() {} setScissorTest() {} setSize(w, h) { Object.assign(this.domElement, { width: w, height: h }); } render() { lan++; } }
  const bay = async (bat) => {
    const w = await createWorld(docJson('../ban-giao/greybox-web/greybox-map.json'), { seed: 3, modules: await loadModules(['params', 'map', 'hazard', 'player']) });
    if (bat) w.ctx.render.nhanVat = await taoNhanVat({ makeCanvas: vai, thuVien: async () => ({ ...T, WebGLRenderer: May }), napAnh: async () => null });
    const r = createRenderer(vai(1920, 1080), w.ctx, { makeCanvas: vai, images: null });
    for (let i = 0; i < 150; i++) {
      w.step({ moveX: i < 100 ? 0.707 : 0, moveZ: i < 100 ? -0.707 : 0.5, dash: i === 40, brake: i > 130 });
      r.draw({ camera: w.ctx.camera, player: { ...w.ctx.player }, hazards: w.ctx.hazards, time: i / 50, dt: 1 / 50 });
    }
    return JSON.stringify([w.ctx.player, w.ctx.trip, w.ctx.tick, w.ctx.rng.next()]);
  };
  const tat = await bay(false);
  assert.equal(lan, 0);
  assert.equal(await bay(true), tat);
  assert.equal(lan, 150, 'mỗi khung dựng một lần');
});

test('mỗi việc một dáng khác nhau, việc đọc đúng từ ctx, không đổi ctx', async () => {
  const { createViec } = await import('../src/nhan-vat/viec.mjs');
  const { congXung } = await import('../src/nhan-vat/dang.mjs');
  const nghe = {};
  const ctx = { events: { on: (ten, f) => { nghe[ten] = f; } }, player: { invulnerable: false }, cargo: { kg: 0 }, gear: { slots: ['TOL-601', 'TOL-604', 'TOL-605'], active: 0, cooldown: 0, beam: { state: 'idle', progress: 0 }, mining: { nodeId: null } }, tow: { attachedId: null } };
  const viec = createViec(ctx);
  let gio = 0;
  const chay = (giay, pl = {}) => { let v; for (let i = 0; i < Math.round(giay * 50); i++) v = viec({ ...PL(), vx: 0, vz: 0, ...pl }, gio += 0.02); return v; };
  const dang = (v, pl = {}) => { const p = { ...PL(), vx: 0, vz: 0, ...pl }; return congXung(dangCua(p, 1, { tay: 1, haiTay: false, viec: v, id: 'viet' }), p, v, 1); };
  const ds = { lo: dang(chay(1)) };
  assert.ok(chay(5).dung > 5);
  ds.cuChi = dang({ ...chay(0.02), dung: 5.8 });
  const da = chay(0.2, { vx: 0 }); assert.equal(da.keo, false);
  for (let v = 0; v <= 6; v += 0.4) chay(0.02, { vx: v });
  const lay = viec({ ...PL(), vx: 6.4, vz: 0 }, gio += 0.02);
  assert.ok(lay.gia.x > 5 && lay.dung < 0.1);
  ds.layDa = dang(lay, { vx: 6 });
  ds.bay = dang(chay(1, { vx: 6 }), { vx: 6 });
  ds.phanh = dang(chay(0.1, { vx: 4 }), { vx: 4, mode: 'braking' });
  ds.dash = dang(chay(0.1, { vx: 12 }), { vx: 12, dashing: true });
  Object.assign(ctx.gear, { beam: { state: 'holding', progress: 0.9 } }); const tia = chay(0.1); assert.equal(tia.tia, 0.9); ds.tia = dang(tia); ctx.gear.beam.state = 'idle';
  Object.assign(ctx.gear, { active: 1, mining: { nodeId: 'n' } }); assert.equal(chay(0.02).khoan, 'khoan'); ds.khoan = dang(chay(0.02));
  ctx.gear.active = 2; assert.equal(chay(0.02).khoan, 'cat'); ds.cat = dang(chay(0.02)); ctx.gear.mining.nodeId = null;
  ctx.cargo.kg = 2; ds.nhat = dang(chay(0.02));
  ctx.tow.attachedId = 'POD'; ds.keo = dang(chay(0.5, { vx: 2 }), { vx: 2 }); ctx.tow.attachedId = null;
  ds.recall = dang(chay(0.5, { hold: { type: 'recall' } }));
  ds.hom = dang(chay(0.5, { hold: { type: 'node' } }));
  ctx.c1 = { RecoilProfile: [{ RecoilProfileID: 'TOL-602', BodyTiltDeg: 16, BodyTime: 0.4 }] }; nghe['gear:shot']({ id: 'TOL-602' }); ds.stasis = dang(chay(0.02));
  nghe['creature:hit']({ oxyLoss: 0 }); assert.ok(chay(0.02).dau > 1, 'đòn không mất Oxy thì không gập người');
  nghe['creature:hit']({ oxyLoss: 8, pushX: -5, pushZ: 0 }); ds.dau = dang(chay(0.06)); assert.ok(ds.dau.doiX < -0.02, 'bật theo hướng bị đẩy');
  const khop = ['nga', 'vaiP', 'vaiT', 'khuyuT', 'hongP', 'hongT', 'goiT', 'dang'];
  const ten = Object.keys(ds);
  for (const t of ten) assert.ok(Object.values(ds[t]).every(Number.isFinite), t);
  for (let i = 0; i < ten.length; i++) for (let j = i + 1; j < ten.length; j++) {
    const xa = Math.hypot(...khop.map((o) => ds[ten[i]][o] - ds[ten[j]][o]));
    assert.ok(xa > 0.25, `${ten[i]} và ${ten[j]} giống nhau quá: ${xa.toFixed(2)}`);
  }
  const cang = { ...ctx, trade: { hand: null, hold: null } };
  const vc = createViec(cang);
  vc(PL(), 1, true); cang.trade.hand = 'CGO-101';
  assert.ok(vc(PL(), 1.02, true).nhat > 0.9, 'ở cảng: cầm hay giao hàng thì với tay');
});

// Giữ dáng cầm trong t giây rồi đặt lên model. Trả nhóm súng.
const camThu = (m, c, o, pl, giay = 1) => {
  let d;
  for (let i = 0; i < giay * 60; i++) d = c.truoc(dangCua(pl, i / 60, { tay: 1 }), o, 1 / 60);
  datDang(m, d);
  const g = c.sau(m, d, o);
  m.khop.goc.updateMatrixWorld(true);
  return g;
};
test('vũ khí bậc 2: nâng cấp là đổi model trên tay, sáu món đều có bản riêng', () => {
  const m = dungModel(k, 'viet', 'ngoai');
  dungVuKhi(k, m);
  KHOA_SUNG.forEach(m.dungMon);
  const dinh = (g) => { let n = 0; g.traverse((o) => { n += o.geometry?.attributes.position.count ?? 0; }); return n; };
  const hai = Object.keys(VU_KHI).filter((ma) => m.sung[`${ma}_b2`]);
  assert.deepEqual(hai.sort(), ['TOL-601', 'TOL-602', 'TOL-603', 'TOL-604', 'TOL-605', 'TOL-606']);
  for (const ma of hai) assert.notEqual(dinh(m.sung[`${ma}_b2`]), dinh(m.sung[ma]), `${ma} bậc 2 phải khác dáng`);
  const cam = createCam();
  const pl = PL();
  for (const [bac, khoa] of [[1, 'TOL-601'], [2, 'TOL-601_b2'], [undefined, 'TOL-601']]) {
    const g = camThu(m, cam, { ma: 'TOL-601', bac, dung: false, ban: false, giat: 0, goc: 0, trai: true }, pl, 0.2);
    assert.equal(g, m.sung[khoa], `bậc ${bac}`);
    assert.deepEqual(Object.keys(m.sung).filter((x) => m.sung[x].visible), [khoa]);
  }
});

test('vũ khí dựng rải ra nhiều khung: cầm món chưa tới lượt thì dựng ngay, còn lại về sau (đợt 51)', async () => {
  const m = dungModel(k, 'viet', 'ngoai');
  dungVuKhi(k, m);
  assert.deepEqual(Object.keys(m.sung), ['TOL-601']);
  const g = camThu(m, createCam(), { ma: 'TOL-603', bac: 2, dung: false, ban: false, giat: 0, goc: 0, trai: true }, PL(), 0.2);
  assert.equal(g, m.sung['TOL-603_b2']);
  assert.ok(g.visible && !m.sung['TOL-601'].visible);
  for (let i = 0; i < 100 && Object.keys(m.sung).length < KHOA_SUNG.length; i++) await new Promise((xong) => { setTimeout(xong, 20); });
  assert.deepEqual(Object.keys(m.sung).sort(), [...KHOA_SUNG].sort());
  assert.deepEqual(Object.values(m.sung).filter((x) => x.visible), [g]);
});

test('vũ khí 3D: hai bàn tay khóa đúng chỗ nắm, nòng chỉ đúng hướng ngắm ở tám hướng, tay không quá vai (GD-122)', () => {
  for (const id of Object.keys(NGUOI)) {
    const m = dungModel(k, id, 'ngoai');
    const ngan = { jonas: 0.02, mei: 0.03 }[id] ?? 0; // Jonas bắp tay ngắn và to, Mei nhỏ người: cùi chỏ và tay buông cao hơn một chút mà vẫn dưới vai, đã soi ảnh
    dungVuKhi(k, m); KHOA_SUNG.forEach(m.dungMon);
    for (const [ma, v] of Object.entries(VU_KHI)) {
      m.khop.goc.updateMatrixWorld(true);
      m.sung[ma].rotation.set(0, 0, 0);
      const b = new T.Box3().setFromObject(m.sung[ma], true);
      const truc = v.truc ?? 'z';
      gan(b.max[truc] - b.min[truc], v.dai, 0.03, `${ma} dài`);
    }
    for (const [ma, v] of Object.entries(VU_KHI)) for (const dung of [false, true]) for (let h = 0; h < 8; h++) {
      const a = (h * Math.PI) / 4;
      const pl = { ...PL(), vx: 2, vz: 1, faceX: Math.cos(a), faceZ: Math.sin(a) };
      const g = camThu(m, createCam(), { ma, dung, ban: false, giat: 0, goc: gocMat(pl.faceX, pl.faceZ), trai: true }, pl);
      const ten = `${id} ${ma} ${dung ? 'dùng' : 'chờ'} hướng ${h}`;
      const vaiCao = m.khop.than.localToWorld(m.khop.vaiP.position.clone()).y;
      for (const [s, cho] of [['P', v.sau ?? TAY_SAU], ...(dung || !v.nghi.motTay ? [['T', v.truoc]] : [])]) {
        const long = m.khop[`khuyu${s}`].localToWorld(m.long[s].clone());
        const xa = long.distanceTo(g.localToWorld(new T.Vector3(...cho)));
        assert.ok(xa <= 0.03, `${ten}: tay ${s} cách chỗ nắm ${xa}`);
        assert.ok(long.y < vaiCao + 0.12, `${ten}: tay ${s} giơ quá vai`);
        assert.ok(m.khop[`khuyu${s}`].getWorldPosition(new T.Vector3()).y < m.khop[`vai${s}`].getWorldPosition(new T.Vector3()).y - 0.05 + ngan, `${ten}: cùi chỏ ${s} phải hạ thấp hơn vai`);
      }
      if (!dung) {
        const dau = g.localToWorld(new T.Vector3(...v.nong));
        assert.ok(m.khop.khuyuT.localToWorld(m.long.T.clone()).y < vaiCao - 0.1 + ngan, `${ten}: tay trái dang ngang ${vaiCao - m.khop.khuyuT.localToWorld(m.long.T.clone()).y}`);
        assert.ok(Math.hypot(dau.x, dau.z) < 0.5, `${ten}: đầu nòng ra xa thân ${Math.hypot(dau.x, dau.z)}`); // tính từ trục người, thân dày khoảng 0,15 u
        continue;
      }
      const nong = new T.Vector3(0, 0, 1).applyQuaternion(g.getWorldQuaternion(new T.Quaternion()));
      const lech = Math.abs(Math.atan2(nong.x * pl.faceZ + nong.z * pl.faceX, nong.x * pl.faceX - nong.z * pl.faceZ)) * (180 / Math.PI);
      assert.ok(lech <= 2 && Math.abs(nong.y + Math.sin(v.dung.chuc * (Math.PI / 180))) < 0.035, `${ten}: nòng lệch ${lech} độ`);
    }
  }
});

test('vũ khí 3D: xoay không quá 720 độ mỗi giây, hông chỉ theo khi thân vặn quá 70 độ, đổi món 0,2 giây, bắn thì có ngay', () => {
  const c = createCam();
  const o = { ma: 'TOL-603', dung: true, ban: false, giat: 0, goc: 0, trai: true };
  const d0 = { ...DANG_THANG };
  for (let i = 0; i < 60; i++) c.truoc(d0, o, 1 / 60);
  let cu = c.truoc(d0, o, 1 / 60).goc;
  for (let i = 0; i < 20; i++) { const moi = c.truoc(d0, { ...o, goc: 3 }, 1 / 60).goc; assert.ok(moi - cu >= -1e-9 && moi - cu <= (720 / 60) * (Math.PI / 180) + 1e-6); cu = moi; }
  gan(cu, 3, 1e-6);
  c.truoc(d0, { ...o, ma: 'TOL-601' }, 0.05);
  assert.equal(c.ma, 'TOL-603', 'đang cất');
  for (let i = 0; i < 4; i++) c.truoc(d0, { ...o, ma: 'TOL-601' }, 0.05);
  assert.equal(c.ma, 'TOL-601');
  c.truoc(d0, { ...o, ban: true }, 0.016);
  assert.equal(c.ma, 'TOL-603', 'bắn thì không chờ rút');
});

test('không có WebGL: trả null', async () => {
  const canhBao = console.warn;
  console.warn = () => {};
  try {
    const nv = await taoNhanVat({ makeCanvas: () => ({ addEventListener() {}, getContext: () => null }), thuVien: async () => ({ WebGLRenderer: class { constructor() { throw new Error('không WebGL'); } } }) });
    assert.equal(nv, null);
    const thieu = await taoNhanVat({ makeCanvas: () => ({ addEventListener() {} }), thuVien: async () => ({ WebGLRenderer: class {} }), napAnh: async () => { throw new Error('thiếu hình'); } });
    assert.equal(thieu, null, 'thiếu hình phủ cũng vậy');
  } finally { console.warn = canhBao; }
  assert.equal(veNguoi({ render: { nhanVat: null } }, {}, createCamera(), PL(), 0), false);
  assert.equal(veNguoi({ render: { imageMode: 'khoi', nhanVat: { ve: () => true } } }, {}, createCamera(), PL(), 0), false);
});

test('GD-129: không có 3D, mất ngữ cảnh hay đang nạp thì vẽ bằng hình 2D, chỉ chế độ khối mới ra trụ', () => {
  const goi = [];
  const bo = (ten, them = {}) => ({ ve: () => { goi.push(ten); return true; }, hinh: { anh: ten }, ...them });
  const ve = (render) => { goi.length = 0; const ctx = { render }; return [veNguoi(ctx, {}, createCamera(), PL(), 0), goi[0], co3d(ctx), hinhNguoi(ctx)?.anh]; };
  const [ba, hai] = [bo('3D'), bo('2D')];
  assert.deepEqual(ve({ nhanVat: ba, nguoi2d: hai }), [true, '3D', true, '3D']);
  assert.deepEqual(ve({ nhanVat: null, nguoi2d: hai }), [true, '2D', false, '2D']);
  assert.deepEqual(ve({ nhanVat: bo('3D', { mat: true }), nguoi2d: hai }), [true, '2D', false, '2D'], 'vừa mất WebGL');
  assert.deepEqual(ve({ imageMode: 'khoi', nhanVat: ba, nguoi2d: hai }), [false, undefined, false, undefined]);
});

test('hình 2D: mở trang chỉ nạp một tấm, tấm chưa về thì mượn tấm đã có chứ không ra khối trụ, và gọi nạp đúng một lần', async () => {
  const goi = [];
  let hinh;
  const g = { clearRect() {}, drawImage() {} };
  const n = await taoHinh2D({ makeCanvas: () => ({ getContext: () => ({ clearRect() {}, drawImage: (a) => { hinh = a.ten; } }) }), napAnh: async (ten) => { goi.push(ten); return { ten }; }, dau: 'niamh' });
  assert.deepEqual(goi, ['niamh-tram-2d']);
  const ve = (id, bo = 'tram') => (n.ve(g, createCamera(), PL(), 0, { id, bo }) ? hinh : null);
  assert.deepEqual([ve('niamh'), ve('viet'), ve('viet'), ve('niamh', 'ngoai')], Array(4).fill('niamh-tram-2d'));
  await n.napDu(['tram']);
  assert.deepEqual([ve('viet'), ve('viet', 'ngoai')], ['viet-tram-2d', 'viet-tram-2d']);
  await n.napDu();
  assert.equal(ve('viet', 'ngoai'), 'viet-ngoai-2d');
  assert.deepEqual(goi.sort(), Object.keys(NGUOI).flatMap((id) => [`${id}-ngoai-2d`, `${id}-tram-2d`]).sort());
});

test('GD-129: hình 2D chọn đúng hướng và dáng', () => {
  const o = (pl, them) => oCua({ faceX: 0, faceZ: -1, ...pl }, { bo: 'tram', dung: true, ...them });
  assert.deepEqual(o({}), { cot: 0, hang: HANG.tram.dung });
  assert.equal(o({ faceX: 1, faceZ: 0 }).cot, 2);
  assert.equal(o({ faceX: -1, faceZ: 0 }).cot, 6);
  assert.equal(o({}, { yawDeg: 90 }).cot, 1, 'xoay camera thì đổi cột');
  assert.equal(o({ vx: 1.4 }, { pha: 0.99 }).hang, HANG.tram.di + 5);
  assert.equal(o({ vx: 2.3 }, { pha: 1 }).hang, HANG.tram.chay);
  const n = (pl, tay) => oCua({ faceX: 0, faceZ: -1, ...pl }, { bo: 'ngoai', tay }).hang;
  assert.deepEqual([n({}, 0), n({ vx: 4 }, 0), n({ vx: 9, dashing: true }, 1), n({}, 1), n({ vx: 4 }, 1)], [0, 1, 2, 3, 4]);
});

test('GD-129: trình duyệt vẽ bằng CPU thì tự vào Nhẹ máy, người chơi tự chọn mức thì giữ', () => {
  const o = {};
  napCaiDat({ getItem: (i) => o[i] ?? null, setItem: (i, v) => { o[i] = v; } });
  try {
    datMayCham(true);
    assert.equal(chatLuong(), 'nhe');
    datCaiDat({ amTong: 50 });
    assert.equal(chatLuong(), 'nhe', 'đổi mục khác không tính là tự chọn');
    datCaiDat({ chatLuong: 'vua' });
    assert.equal(chatLuong(), 'vua');
    datCaiDat({ chatLuong: 'vua', chatTay: false });
    assert.equal(chatLuong(), 'nhe', 'chọn lại Tự động');
  } finally { datMayCham(false); napCaiDat(null); }
});

test('chọn nhân vật được lưu, giá trị lạ thì về Việt', () => {
  const o = {};
  const kho = { getItem: (i) => o[i] ?? null, setItem: (i, v) => { o[i] = v; } };
  napCaiDat(kho);
  assert.equal(nhanVat(), 'viet');
  datCaiDat({ nhanVat: 'niamh' });
  napCaiDat(kho);
  assert.equal(nhanVat(), 'niamh');
  assert.equal(mauNguoi(), '#D6309B', 'vòng chân và vạch ngắm theo màu Niamh');
  o['novent.caidat'] = '{"nhanVat":"rafa"}';
  napCaiDat(kho);
  assert.equal(nhanVat(), 'viet');
  assert.equal(mauNguoi(), '#F26B1D');
  napCaiDat(null);
});

test('đứng yên ngoài không gian thì lơ lửng: ngả và co chân, đổi theo giờ. Giảm chuyển động thì giữ thế mà không động', async () => {
  const yenLang = { vx: 0, vz: 0, faceX: 1, faceZ: 0 };
  const [a, b] = [dangCua(yenLang, 1), dangCua(yenLang, 2.2)];
  assert.ok(a.nga > 0.1 && a.goiP > 0.8 && a.dang > 0.4);
  assert.ok(Math.abs(a.nang - b.nang) > 0.02 && Math.abs(a.huongNga - b.huongNga) > 0.1);
  const [c, d] = [1, 2.2].map((t) => dangCua(yenLang, t, { yen: true }));
  assert.deepEqual(c, d);
  assert.ok(c.goiP > 0.8);
  assert.equal(dangCua(yenLang, 1, { dung: true }).nga, 0, 'ở cảng thì đứng trên sàn');
});

test('tóc dài của Niamh chỉ có ở đồ trạm, hất ra sau chứ không cắt vào thân, trễ hơn người khi quay', () => {
  assert.ok(!dungModel(k, 'niamh', 'ngoai').khop.toc1 && !dungModel(k, 'viet', 'tram').khop.toc1);
  const m = dungModel(k, 'niamh', 'tram');
  for (const [toc, gocToc] of [[-1, 0], [0, 0], [0.4, 0], [0.4, 1.5], [0.2, -3]]) {
    datDang(m, { ...DANG_THANG, toc, gocToc });
    m.khop.goc.updateMatrixWorld(true);
    for (const ten of ['toc1', 'toc2']) {
      const h = new T.Box3().setFromObject(m.khop[ten], true);
      assert.ok(h.max.z < -0.02 * m.cao, `${ten} ${toc} ${gocToc}: ${h.max.z}`);
    }
  }
  const dt = 1 / 60;
  let d = tronDang(null, dangCua({ vx: 0, vz: 0, faceX: 1, faceZ: 0 }, 0, { dung: true }), dt);
  for (let i = 0; i < 6; i++) d = tronDang(d, dangCua({ vx: 0, vz: 0, faceX: 0, faceZ: 1 }, 0, { dung: true }), dt);
  assert.ok(Math.abs(d.gocToc - d.goc) > 0.3, 'tóc còn ở phía sau lúc người đã quay');
});

test('đáy vòi xả: đồ ngoài có, nằm sau lưng dưới bình, đồ trạm không có', () => {
  for (const id of Object.keys(NGUOI)) {
    const m = dungModel(k, id, 'ngoai');
    datDang(m, DANG_THANG);
    m.khop.goc.updateMatrixWorld(true);
    const ds = m.voi.map((q) => m.khop.lung.localToWorld(new T.Vector3(...q)).divideScalar(m.cao));
    assert.equal(ds.length, ['jonas', 'mei'].includes(id) ? 2 : 1, `${id} số vòi`);
    for (const v of ds) {
      assert.ok(v.y > 0.45 && v.y < 0.72, `${id} cao ${v.y}`);
      assert.ok(Math.abs(v.z) > 0.05, `${id} lệch ra sau ${v.z}`);
    }
    gan(ds.reduce((t, v) => t + v.x, 0) / ds.length, 0, 0.01, `${id} cân giữa lưng`);
    assert.deepEqual(dungModel(k, id, 'tram').voi, []);
  }
});

// Đi trên sàn (GD-119): chạy bước chân với vận tốc cho trước, đo bàn chân thật trên model.
const SO_BUOC = { nhipDi: 1.6, nhip: 2, cham: 0.5, di: 1.4, toc: 2.3 };
function diThu(id, van, giay, them = {}) {
  const m = dungModel(k, id, 'tram');
  const buoc = createBuoc();
  const pl = { x: 0, z: 0, vx: 0, vz: 0, faceX: 1, faceZ: 0 };
  const ra = [];
  let d = null;
  for (let i = 0; i < giay * 60; i++) {
    const [vx, vz] = van(i / 60);
    Object.assign(pl, { vx, vz, x: pl.x + vx / 60, z: pl.z + vz / 60 });
    if (Math.hypot(vx, vz) > 0.1) Object.assign(pl, { faceX: vx / Math.hypot(vx, vz), faceZ: vz / Math.hypot(vx, vz) });
    d = tronDang(d, dangCua(pl, i / 60, { dung: true, id, ...them }), 1 / 60);
    const dang = buoc.dat({ ...d }, pl, m, 1 / 60, { id, so: SO_BUOC, ...them });
    assert.ok(Object.values(dang).flat().every(Number.isFinite));
    datDang(m, dang);
    m.khop.goc.updateMatrixWorld(true);
    const o = { pha: buoc.pha, tru: buoc.tru, dang, x: pl.x };
    for (const ten of ['P', 'T']) o[`tay${ten}`] = [m.khop[`khuyu${ten}`].localToWorld(new T.Vector3(0, -0.17, 0)).y, m.khop[`vai${ten}`].getWorldPosition(new T.Vector3()).y];
    for (const ten of ['P', 'T']) { const w = m.khop[`goi${ten}`].localToWorld(new T.Vector3(0, 0.02 - m.chan.goi[1], 0)); o[ten] = [pl.x + w.x, pl.z - w.z, w.y]; }
    { const h = m.khop.hongP.getWorldPosition(new T.Vector3()).add(m.khop.hongT.getWorldPosition(new T.Vector3())).multiplyScalar(0.5); o.hong = pl.z - h.z; }
    // Chỗ nhô ra sau nhất của hông và mông, của lưng trên, tính theo hướng đi so với người.
    const sau = (ten, loc) => { let x = Infinity; for (const c of m.khop[ten].children) if (c.isMesh) { const p = c.geometry.attributes.position; for (let j = 0; j < p.count; j += 7) { const w = c.localToWorld(new T.Vector3().fromBufferAttribute(p, j)); if (loc(w.y / m.cao)) x = Math.min(x, w.x); } } return x; };
    if (them.doLung && i % 5 === 0) Object.assign(o, { lungTren: sau('than', (y) => y > 0.7 && y < 0.8), mong: sau('than', (y) => y > 0.4 && y < 0.5) });
    ra.push(o);
  }
  return ra;
}
const truot = (ra) => { // bàn chân trụ xê xa nhất trong một lần chạm đất
  let xa = 0;
  for (const ten of ['P', 'T']) { let dau = null; for (const o of ra) { if (!o.tru[ten]) { dau = null; continue; } dau ??= o[ten]; xa = Math.max(xa, Math.hypot(o[ten][0] - dau[0], o[ten][1] - dau[1])); } }
  return xa;
};

test('đi bộ: chân trụ trượt dưới 0,05 u ở ba tốc độ, kể cả lúc bưng thùng, nhịp bước thong thả, Việt chậm hơn Niamh khoảng 12%', () => {
  for (const id of ['viet', 'niamh']) for (const [v, them] of [[0.8, {}], [1.4, {}], [2.3, {}], [4.75, {}], [4.04, { tay: 1 }], [2.3, { yen: true }]]) {
    const ra = diThu(id, () => [v, 0], 3, them).slice(60);
    const xa = truot(ra);
    assert.ok(xa < 0.05, `${id} ${v} u/s trượt ${xa.toFixed(3)} u`);
    assert.ok(ra.every((o) => ['P', 'T'].every((t) => o[t][2] > -0.01)), 'chân lún xuống sàn');
    const buoc = ra.filter((o, i) => i && o.pha < ra[i - 1].pha - 0.5).length / 2;
    if (v === 2.3 || v === 1.4) assert.ok(buoc >= 1.3 && buoc <= 2.2, `${id} ${buoc} bước đôi mỗi giây`);
  }
  gan(sai(1.4, SO_BUOC, 0.905).dai / sai(1.4, SO_BUOC, 1.03).dai, 1.138, 0.01, 'sải Việt dài hơn');
});

test('dáng Việt (GD-124): hông không lắc quá 0,01 u, hai vệt chân cách nhau ít nhất 0,14 u, mũi chân mở, đầu yên, đứng thì hai chân đều', () => {
  for (const v of [1.4, 2.3]) {
    const ra = diThu('viet', () => [v, 0], 3).slice(60);
    const ngang = ra.map((o) => o.hong);
    assert.ok(Math.max(...ngang) - Math.min(...ngang) <= 0.02, `${v}: hông lắc ${(Math.max(...ngang) - Math.min(...ngang)).toFixed(3)} u từ bên này sang bên kia`);
    const vet = (t) => { const ds = ra.filter((o) => o.tru[t]).map((o) => o[t][1]); return ds.reduce((s, z) => s + z, 0) / ds.length; };
    const cach = Math.abs(vet('P') - vet('T'));
    assert.ok(cach >= 0.14 && cach <= 0.22, `${v}: hai vệt cách ${cach.toFixed(3)} u`);
    assert.ok(ra.every((o) => Math.abs(o.dang.van) <= (4 * Math.PI) / 180 && Math.abs(o.dang.muiP) > 0.13), 'hông xoay dưới 4 độ, mũi chân mở');
    const vai = Math.max(...ra.map((o) => Math.abs(o.dang.van + o.dang.vaiXoay))) * (180 / Math.PI);
    assert.ok(vai >= 7.5 && vai <= 10.5, `${v}: vai xoay ${vai.toFixed(1)} độ`);
  }
  // Lead: đi vẫn cong lưng. Mông không được nhô ra sau quá lưng trên 0,05 u, lúc đi, chạy, đứng và bưng thùng.
  for (const [v, tay] of [[0, 0], [1.4, 0], [2.3, 0], [1.4, 1]]) {
    const do1 = diThu('viet', () => [v, 0], 2, { tay, doLung: true }).filter((o) => o.mong !== undefined).slice(8);
    const nho = Math.max(...do1.map((o) => o.lungTren - o.mong));
    assert.ok(do1.length > 5 && nho <= 0.05, `${v} u/s, tay ${tay}: mông nhô ${nho.toFixed(3)} u`);
  }
  const yen = diThu('viet', () => [0, 0], 12).at(-1);
  assert.ok(yen.dang.doiX === 0 && yen.dang.run === 0, 'không dồn một chân');
});

test('dáng đi và chạy: khuỷu, vai, gối chân trụ, độ chúi đúng khoảng GDM chốt, tay không quá vai', () => {
  const do_ = (r) => (r * 180) / Math.PI;
  for (const id of ['viet', 'niamh']) for (const [v, khuyu, chui] of [[1.4, [12, 28], id === 'viet' ? 2 : 4], [2.3, [76, 97], id === 'viet' ? 5 : 10]]) {
    const ra = diThu(id, () => [v, 0], 3).slice(60);
    const ten = `${id} ${v} u/s`;
    for (const o of ra) {
      for (const t of ['P', 'T']) {
        const k = -do_(o.dang[`khuyu${t}`]);
        assert.ok(k > khuyu[0] && k < khuyu[1], `${ten} khuỷu ${k.toFixed(0)}`);
        assert.ok(o[`tay${t}`][0] < o[`tay${t}`][1], `${ten} tay cao quá vai`);
        if (v === 1.4) assert.ok(Math.abs(do_(o.dang[`vai${t}`])) <= 25, `${ten} vai ${do_(o.dang[`vai${t}`]).toFixed(0)}`);
      }
      gan(do_(o.dang.nga * Math.cos(o.dang.huongNga)), chui, 1, `${ten} chúi`);
    }
    // Chân trụ ở ngay dưới người thì gối gần thẳng.
    const giua = ra.flatMap((o) => ['P', 'T'].filter((t) => o.tru[t] && Math.abs(o[t][0] - o.x) < 0.04).map((t) => do_(o.dang[`goi${t}`])));
    assert.ok(giua.length > 5 && Math.max(...giua) <= (id === 'viet' ? 8 : 20), `${ten} gối ${Math.max(...giua).toFixed(0)}`);
  }
});

test('đi bộ: lấy đà, đổi hướng, dừng lại thì chân không nhảy, dừng xong hai chân đứng dưới người', () => {
  for (const id of ['viet', 'niamh']) {
    const ra = diThu(id, (t) => (t < 0.5 ? [0, 0] : t < 1.5 ? [2.3 * Math.min(1, (t - 0.5) / 0.18), 0] : t < 2.5 ? [1.6, 1.6] : [1.6 * Math.max(0, 1 - (t - 2.5) / 0.12), 1.6 * Math.max(0, 1 - (t - 2.5) / 0.12)]), 4);
    for (let i = 1; i < ra.length; i++) for (const t of ['P', 'T']) {
      const xa = Math.hypot(ra[i][t][0] - ra[i - 1][t][0], ra[i][t][1] - ra[i - 1][t][1]);
      assert.ok(xa < 0.3, `${id} chân ${t} nhảy ${xa.toFixed(2)} u ở khung ${i}`);
    }
    const cuoi = ra.at(-1);
    assert.ok(cuoi.tru.P && cuoi.tru.T);
    const cach = Math.hypot(cuoi.P[0] - cuoi.T[0], cuoi.P[1] - cuoi.T[1]);
    assert.ok(cach > 0.05 && cach < 0.3, `hai chân cách ${cach.toFixed(2)} u`);
  }
});
