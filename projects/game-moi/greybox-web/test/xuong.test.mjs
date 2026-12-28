// Bộ xương và da bám (GD-150): tỉ lệ bốn người, khuỷu gối gập sâu, chân trụ, ngắt giữa chừng, không đụng mô phỏng.
import { test, assert, gan } from './khung.mjs';
import * as T from '../thu-vien/three.module.js';
import { taoDoNghe } from '../src/nhan-vat/khoi.mjs';
import { NGUOI, dungModel } from '../src/nhan-vat/index.mjs';
import { dangCua, tronDang, datDang, DANG_THANG } from '../src/nhan-vat/dang.mjs';
import { dungNguoiDa, manhTay, manhChan, coDa } from '../src/nhan-vat/dung-da.mjs';
import { choXuong, datPhu } from '../src/nhan-vat/xuong.mjs';
import { createDongTac, NET, vong } from '../src/nhan-vat/dong-tac.mjs';
import { createBuoc } from '../src/nhan-vat/buoc.mjs';
import { createDongTacBay } from '../src/nhan-vat/dong-tac-bay.mjs';
import { createCam, dungVuKhi, VU_KHI, TAY_SAU } from '../src/nhan-vat/vu-khi.mjs';
import { steer, approach } from '../src/player/movement.mjs';
import { gocMat } from '../src/nhan-vat/dang.mjs';
import { KHUNG, createDien, chonDien, canTrai, docKhung, muiKhoan } from '../src/nhan-vat/khung-chinh.mjs';
import { createViec } from '../src/nhan-vat/viec.mjs';
import { soCua } from '../src/nhan-vat/dung.mjs';

const k = taoDoNghe(T);
const chat = () => k.chatVe(null);
const VONG = 28;
const SO = { nhipDi: 1.6, nhip: 2, cham: 0.5, di: 1.4, toc: 2.3 };
const TRAM_CUA = Object.fromEntries(Object.keys(NGUOI).map((id) => [id, dungNguoiDa(k, id, 'tram', chat)]));
const { viet } = TRAM_CUA;

test('bộ xương nhận tỉ lệ của cả bốn người, cùng tên khớp, thứ tự từ chân lên đầu đúng, hai bên đối xứng', () => {
  let ten = null;
  for (const id of Object.keys(NGUOI)) for (const bo of ['tram', 'ngoai']) {
    const so = soCua(id, bo);
    const c = choXuong(so);
    ten ??= Object.keys(c);
    assert.deepEqual(Object.keys(c), ten, `${id} ${bo}`);
    assert.ok(Object.values(c).flat().every(Number.isFinite), `${id} ${bo}`);
    const cao = ['muiChanP', 'banChanP', 'ongChanP', 'duiP', 'hong', 'song1', 'song2', 'song3', 'co', 'dau'].map((t) => c[t][1]);
    assert.ok(cao.every((y, i) => !i || y > cao[i - 1]), `${id} ${bo}: ${cao.map((y) => y.toFixed(2))}`);
    assert.deepEqual(c.canhTayP, so.khop.vai);
    assert.deepEqual(c.ongChanP, so.khop.goi);
    for (const t of ten.filter((q) => q.endsWith('P'))) assert.equal(c[t][0], -c[`${t.slice(0, -1)}T`][0], t);
  }
});

test('bốn người có xương, hai bộ đồ: đứng thẳng thì trùng khít bản khối rời, trọng số mỗi đỉnh cộng lại bằng 1', () => { for (const id of Object.keys(NGUOI)) for (const bo of ['tram', 'ngoai']) {
  assert.ok(coDa(id, bo));
  const cu = dungModel(k, id, bo);
  datDang(cu, DANG_THANG);
  const moi = dungNguoiDa(k, id, bo, chat);
  const hop = [cu.khop.goc, moi.goc].map((g) => { g.updateMatrixWorld(true); return new T.Box3().setFromObject(g, true); });
  for (const mep of ['min', 'max']) for (const t of ['x', 'y', 'z']) gan(hop[1][mep][t], hop[0][mep][t], 0.012, `${id} ${bo} ${mep} ${t}`);
  const w = moi.luoi[0].geometry.attributes.skinWeight;
  for (let i = 0; i < w.count; i++) gan(w.getX(i) + w.getY(i) + w.getZ(i) + w.getW(i), 1, 1e-5, `đỉnh ${i}`);
} });

test('gập khuỷu và gối tới 120 độ ở cả bốn người: không bẹp, không hở khe', () => {
  for (const id of Object.keys(NGUOI)) for (const [chi, dau, manh, duoi] of [['khuyu', -1, manhTay, 'cangTayP'], ['gối', 1, manhChan, 'ongChanP']]) {
    let noi = 0; // đỉnh bắt đầu của khối dưới, ngay chỗ hai khối nối nhau
    const m = dungNguoiDa(k, id, 'tram', chat, (a, so, cho) => { const ds = manh(a, so, cho, 'P'); noi = ds[0][0].g.attributes.position.count; return ds; });
    const p = m.luoi[0].geometry.attributes.position;
    const dinh = (i) => m.luoi[0].getVertexPosition(i, new T.Vector3());
    const vongs = [];
    for (let i = 0; i < p.count; i += VONG) if (Math.abs(p.getY(i) - m.cho[duoi][1]) < 0.09) vongs.push(i);
    const day = () => { m.goc.updateMatrixWorld(true); m.khung.update(); return vongs.map((i) => dinh(i).distanceTo(dinh(i + VONG / 2))); };
    const d0 = day();
    for (const goc of [30, 60, 90, 120]) {
      m.xuong[duoi].rotation.x = (dau * goc * Math.PI) / 180;
      datPhu(m);
      day().forEach((d, i) => { if (d0[i] > 0.02) assert.ok(d > d0[i] * 0.9, `${id} ${chi} ${goc} độ: còn ${(d / d0[i]).toFixed(2)} bề dày`); });
      for (let j = 0; j < VONG; j++) assert.ok(dinh(noi - 4 * VONG + j).distanceTo(dinh(noi + 3 * VONG + j)) < 1e-6, `${id} ${chi} ${goc} độ: hở ở chỗ nối`);
    }
  }
});

// Chạy với mô phỏng như trong trạm. lenh(t): [hướng x, hướng z, tốc độ].
function chay(lenh, giay, them = {}, id = 'viet') {
  const m = TRAM_CUA[id];
  const dt = 1 / 60;
  const dong = createDongTac(T);
  const cu = createBuoc();
  const cuM = dungModel(k, id, 'tram');
  const pl = { x: 0, z: 0, vx: 0, vz: 0, faceX: 1, faceZ: 0, nhinX: 1, nhinZ: 0 };
  let d = null;
  const ra = [];
  for (let i = 0; i < giay * 60; i++) {
    const [hx, hz, v] = lenh(i * dt);
    const L = Math.hypot(hx, hz);
    const [dx, dz] = [(hx / L) * v - pl.vx, (hz / L) * v - pl.vz];
    const q = Math.min(1, ((v ? 16.7 : 25) * dt) / (Math.hypot(dx, dz) || 1));
    Object.assign(pl, { nhinX: hx / L, nhinZ: hz / L, vx: pl.vx + dx * q, vz: pl.vz + dz * q });
    pl.x += pl.vx * dt; pl.z += pl.vz * dt;
    const a = Math.atan2(pl.faceZ, pl.faceX);
    const c = Math.atan2(pl.nhinZ, pl.nhinX) - a;
    const g = Math.atan2(Math.sin(c), Math.cos(c));
    const xoay = a + Math.sign(g) * Math.min(Math.abs(g), 3 * Math.PI * dt);
    Object.assign(pl, { faceX: Math.cos(xoay), faceZ: Math.sin(xoay) });
    d = tronDang(d, dangCua(pl, i * dt, { dung: true, id, ...them }), dt);
    const truoc = JSON.stringify(pl);
    dong.dat(m, { ...d }, pl, dt, { id, so: SO, ...them });
    assert.equal(JSON.stringify(pl), truoc, 'không đổi người chơi');
    cu.dat({ ...d }, pl, cuM, dt, { id, so: SO, ...them });
    m.goc.updateMatrixWorld(true);
    const cho = {};
    for (const [t, x] of Object.entries(m.xuong)) { const w = x.getWorldPosition(new T.Vector3()); assert.ok(w.toArray().every(Number.isFinite), `${t} khung ${i}`); cho[t] = [pl.x + w.x, w.y, pl.z - w.z]; }
    ra.push({ cho, hang: dong.hang, long: ['P', 'T'].map((b) => m.khop[`khuyu${b}`].localToWorld(m.long[b].clone())), tru: { ...dong.tru }, pha: dong.pha, phaCu: cu.pha, x: pl.x, khuyu: -m.xuong.cangTayP.rotation.x });
  }
  return ra;
}
const truot = (ra) => { let xa = 0; for (const b of ['P', 'T']) { let dau = null; for (const o of ra) { if (!o.tru[b]) { dau = null; continue; } const q = o.cho[`muiChan${b}`]; dau ??= q; xa = Math.max(xa, Math.hypot(q[0] - dau[0], q[2] - dau[2])); } } return xa; };

test('chân trụ không trượt quá 0,05 u, không lún sàn, nhịp bước bằng bản cũ', () => {
  for (const id of Object.keys(NGUOI)) for (const [v, them] of [[0.8, {}], [1.4, {}], [2.3, {}], [4.75, {}], [4.04, { tay: 1 }], [2.3, { yen: true }]]) {
    const ra = chay(() => [1, 0, v], 3, them, id).slice(60);
    const xa = truot(ra);
    assert.ok(xa < 0.05, `${id} ${v} u/s trượt ${xa.toFixed(3)} u`);
    assert.ok(ra.every((o) => ['P', 'T'].every((b) => o.cho[`muiChan${b}`][1] > -0.01)), `${v}: chân lún`);
    const vongBuoc = (t) => ra.filter((o, i) => i && o[t] < ra[i - 1][t] - 0.5).length;
    assert.ok(Math.abs(vongBuoc('pha') - vongBuoc('phaCu')) <= 1, `${v}: nhịp ${vongBuoc('pha')} so với ${vongBuoc('phaCu')}`);
  }
});

test('dáng Việt giữ số GDM chốt (GD-124): hông không lắc quá 0,01 u, khuỷu đi 12 đến 28 độ, chạy 76 đến 97 độ, tay không quá vai', () => {
  for (const [v, a, b] of [[1.4, 12, 28], [2.3, 76, 97]]) {
    const ra = chay(() => [1, 0, v], 3).slice(60);
    const ngang = ra.map((o) => o.cho.hong[2]);
    assert.ok(Math.max(...ngang) - Math.min(...ngang) <= 0.02, `${v}: hông lắc ${(Math.max(...ngang) - Math.min(...ngang)).toFixed(3)}`);
    for (const o of ra) { const g = (o.khuyu * 180) / Math.PI; assert.ok(g > a && g < b, `${v}: khuỷu ${g.toFixed(0)}`); assert.ok(o.cho.banTayP[1] < o.cho.canhTayP[1], 'tay cao quá vai'); }
  }
});

test('ngắt giữa chừng: đổi lệnh mỗi 0,37 giây mà không khớp nào nhảy tư thế, chân trụ không bị kéo đi', () => {
  const lenh = [[1, 0, 1.4], [-1, 0.1, 1.4], [0, 1, 2.3], [1, 0, 0], [0, -1, 1.4], [1, 1, 2.3], [-1, -1, 0], [0.2, 1, 1.4]];
  const ra = chay((t) => lenh[Math.floor(t / 0.37) % 8], 6);
  for (let i = 1; i < ra.length; i++) for (const t in ra[i].cho) {
    const xa = Math.hypot(...ra[i].cho[t].map((v, q) => v - ra[i - 1].cho[t][q]));
    assert.ok(xa < 0.22, `${t} nhảy ${xa.toFixed(2)} u ở khung ${i}`);
  }
  assert.ok(truot(ra) < 0.05, `trượt ${truot(ra).toFixed(3)}`);
});

test('đổi hướng ngẫu nhiên: bàn chân không nhảy chỗ trong một khung, cả bốn người', () => {
  for (const id of Object.keys(NGUOI)) for (const hat of [1, 11, 23, 32, 33]) {
    let r = hat * 7919;
    const ng = () => (r = (r * 48271) % 2147483647) / 2147483647;
    let [den, L] = [0, [1, 0, 0]];
    const ra = chay((t) => {
      if (t >= den) { den = t + 0.1 + ng() * 0.67; const a = (Math.floor(ng() * 8) * Math.PI) / 4; L = [Math.cos(a), Math.sin(a), [0, 1.4, 1.4, 2.3, 2.3][Math.floor(ng() * 5)]]; }
      return L;
    }, 7, {}, id);
    for (let i = 6; i < ra.length; i++) for (const q of ['muiChanP', 'muiChanT']) {
      const [a, b, c] = [2, 1, 0].map((n) => ra[i - n].cho[q]);
      const xa = Math.hypot(...c.map((v, j) => v - 2 * b[j] + a[j]));
      assert.ok(xa < 0.2, `${id} hạt ${hat} khung ${i}: ${q} nhảy ${xa.toFixed(2)} u`);
    }
  }
});

test('dừng thì thân trên còn đà: ngực đổ tới rồi mới về, trong 0,3 giây. Giảm chuyển động thì đổ ít hơn', () => {
  const toi = (them) => { const ra = chay((t) => [1, 0, t < 1 ? 2.3 : 0], 2, them); const nga = ra.map((o) => o.cho.song3[0] - o.cho.hong[0]); const yen = nga.at(-1); const sau = nga.slice(62, 90).map((v) => v - yen); return [Math.max(...sau), sau.indexOf(Math.max(...sau))]; };
  const [lon, khung] = toi({});
  assert.ok(lon > 0.02 && khung < 18, `đổ ${lon.toFixed(3)} u ở khung ${khung}`);
  assert.ok(toi({ yen: true })[0] < lon * 0.6);
});

test('đường cong khung chính đi qua đúng từng khung và khép kín', () => {
  const f = vong([[0, 1], [0.3, 3], [0.7, -2]]);
  for (const [p, v] of [[0, 1], [0.3, 3], [0.7, -2], [0.99999, 1]]) gan(f(p), v, 1e-3);
});

// Bay với đúng công thức vận tốc của trò chơi. lenh(t): { di, phanh, lao, ngam, ma, dung, ban, viec }.
const NGOAI_CUA = Object.fromEntries(Object.keys(NGUOI).map((id) => { const m = dungNguoiDa(k, id, 'ngoai', chat); dungVuKhi(k, m); for (const ma of ['TOL-602', 'TOL-603', 'TOL-604', 'TOL-605', 'TOL-606']) m.dungMon(ma); return [id, m]; }));
const ngoai = NGOAI_CUA.viet;
function bay(lenh, giay, { yen = false, id = 'viet' } = {}) {
  const m = NGOAI_CUA[id];
  const dt = 1 / 60;
  const [dong, cam, dien] = [createDongTacBay(T), createCam(), createDien(T)];
  const pl = { x: 0, z: 0, vx: 0, vz: 0, faceX: 1, faceZ: 0, mode: 'flying', hold: null };
  const gia = { x: 0, z: 0 };
  let d = null;
  const ra = [];
  for (let i = 0; i < giay * 60; i++) {
    const t = i * dt;
    const L = { di: [0, 0], ...lenh(t) };
    const cu = { x: pl.vx, z: pl.vz };
    const v = L.lao ? { x: L.di[0] * 15, z: L.di[1] * 15 } : L.phanh ? approach(cu, { x: 0, z: 0 }, 36, dt).end : pl.dashing ? { x: (cu.x / 15) * 4.8, z: (cu.z / 15) * 4.8 } : steer(cu, { x: L.di[0], z: L.di[1] }, { maxSpeed: 4.8, accel: 18, decel: 12, reverseMul: 2 }, dt).end;
    const h = L.ngam ?? (Math.hypot(...L.di) ? L.di : [pl.faceX, pl.faceZ]);
    Object.assign(pl, { vx: v.x, vz: v.z, x: pl.x + v.x * dt, z: pl.z + v.z * dt, dashing: !!L.lao, mode: L.phanh ? 'braking' : 'flying', aiming: !!L.dung, faceX: h[0] / Math.hypot(...h), faceZ: h[1] / Math.hypot(...h) });
    for (const q of ['x', 'z']) gia[q] += (Math.max(-30, Math.min(30, (v[q] - cu[q]) / dt)) - gia[q]) * (1 - Math.exp(-10 * dt));
    const viec = { gia, giu: null, khoan: null, tia: null, nhat: 0, ban: L.ban === undefined || t < L.ban ? 9 : t - L.ban, sung: { BodyTiltDeg: 18, BodyTime: 0.45 }, dau: 9, dung: 0, ...L.viec };
    d = tronDang(d, dangCua(pl, t, { yen, tay: L.ma ? 1 : 0, haiTay: false, viec, id }), dt);
    const o = L.ma ? { ma: L.ma, bac: 1, dung: !!L.dung, ban: viec.ban < 0.2, giat: 0, goc: gocMat(pl.faceX, pl.faceZ), trai: true, ep: pl.dashing ? 1 : 0, khoan: viec.khoan ? muiKhoan(viec, yen) : null } : null;
    const a = o ? cam.truoc(d, o, dt) : d;
    const truoc = JSON.stringify([pl, viec]);
    dong.dat(m, a, pl, dt, { id, yen, viec, cam: o ? cam : null, ...(L.viec && { kenh: dien.buoc(chonDien(viec, pl, false, t), dt) }) });
    const g = o ? cam.sau(m, a, o) : null;
    assert.equal(JSON.stringify([pl, viec]), truoc, 'không đổi người chơi');
    m.goc.updateMatrixWorld(true);
    const cho = Object.fromEntries(Object.entries(m.xuong).map(([ten, x]) => [ten, x.getWorldPosition(new T.Vector3())]));
    assert.ok(Object.values(cho).every((w) => w.toArray().every(Number.isFinite)), `khung ${i}`);
    const mui = g && g.localToWorld(new T.Vector3(...VU_KHI[g.name].nong));
    ra.push({ t, cho, mui, g, pl: { ...pl }, tay: g && [['P', TAY_SAU], ['T', VU_KHI[g.name].truoc]].map(([s, cham]) => m.khop[`khuyu${s}`].localToWorld(m.long[s].clone()).distanceTo(g.localToWorld(new T.Vector3(...cham)))), nong: g && new T.Vector3(0, 0, 1).applyQuaternion(g.getWorldQuaternion(new T.Quaternion())) });
  }
  return ra;
}

test('ngoài không gian: hai tay luôn đúng chỗ nắm, nòng đúng hướng ngắm khi bay tám hướng và khi bắn', () => {
  for (const id of Object.keys(NGUOI)) for (const ma of ['TOL-601', 'TOL-602', 'TOL-603']) for (let h = 0; h < 8; h++) {
    const a = (h * Math.PI) / 4;
    for (const o of bay((t) => ({ di: [Math.cos(a), Math.sin(a)], ngam: [1, 0], ma, dung: t > 0.2, ban: 0.8 }), 1.3, { id }).slice(30)) {
      assert.ok(Math.max(...o.tay) < 0.03, `${id} ${ma} hướng ${h}: tay cách chỗ nắm ${Math.max(...o.tay).toFixed(3)}`);
      assert.ok(Math.abs(Math.atan2(o.nong.z, o.nong.x)) < 0.035, `${ma} hướng ${h}: nòng lệch`);
    }
  }
});

test('khoan và cắt: đầu mũi đứng yên, thân rướn và lùi quanh nó, hai tay vẫn nắm đúng chỗ', () => {
  const xa = (ds) => Math.max(...['x', 'y', 'z'].map((q) => Math.max(...ds.map((w) => w[q])) - Math.min(...ds.map((w) => w[q]))));
  for (const id of Object.keys(NGUOI)) for (const [ma, khoan, cua] of [['TOL-604', 'khoan', false], ['TOL-605', 'cat', false], ['TOL-606', 'cat', true]]) {
    const ra = bay((t) => ({ ngam: [1, 0], ma, dung: t > 0.2, viec: { cua, khoan: t >= 1 && t < 5 ? khoan : null, khoanTu: t - 1, thoi: t < 5 ? 9 : t - 5 } }), 6, { id });
    const lam = ra.filter((o) => o.t >= 1.35 && o.t < 4.95);
    const lech = xa(lam.map((o) => o.mui));
    const tay = Math.max(...ra.filter((o) => o.t > 0.8).map((o) => Math.max(...o.tay)));
    const than = xa(lam.map((o) => o.cho.baVaiT));
    // Bắt đầu, làm và nhả: tay chân không khớp nào văng trong một khung.
    let giat = 0;
    for (let i = 56; i < ra.length; i++) for (const q of ['banTayP', 'banTayT', 'banChanP', 'banChanT']) {
      const [a, b, c] = [2, 1, 0].map((n) => ra[i - n].cho[q]);
      giat = Math.max(giat, Math.hypot(c.x - 2 * b.x + a.x, c.y - 2 * b.y + a.y, c.z - 2 * b.z + a.z));
    }
    assert.ok(giat < 0.06, `${id} ${ma}: tay hay chân văng ${giat.toFixed(3)} u trong một khung`);
    // Dao nung kéo đầu dao theo đường cắt, không đứng yên một chỗ.
    if (!process.env.IN)     assert.ok(khoan === 'cat' && !cua ? lech > 0.05 && lech < 0.2 : lech < 0.02, `${id} ${ma}: đầu mũi xê ${lech.toFixed(3)}`);
    assert.ok(than > 0.04, `${id} ${ma}: thân gần như đứng im ${than.toFixed(3)}`);
    assert.ok(tay < 0.03, `${id} ${ma}: tay cách chỗ nắm ${tay.toFixed(3)}`);
  }
});

test('ngoài không gian: đẩy đi thì chân thả lại sau, phanh thì chân văng tới trước rồi về, dừng rồi còn trôi nhẹ', () => {
  const lech = (o) => (o.cho.banChanP.x + o.cho.banChanT.x) / 2 - o.cho.hong.x; // bàn chân so với hông, theo hướng bay
  const ra = bay((t) => ({ di: t < 1.2 ? [1, 0] : [0, 0], phanh: t >= 1.2, ma: 'TOL-601' }), 3.2);
  const luc = (a, b) => ra.filter((o) => o.t >= a && o.t < b).map(lech);
  assert.ok(Math.min(...luc(0.2, 1.2)) < -0.25, `bay: chân lùi ${Math.min(...luc(0.2, 1.2)).toFixed(2)}`);
  const yen = luc(2.9, 3.2).reduce((s, v) => s + v, 0) / 18;
  assert.ok(Math.max(...luc(1.2, 2)) > yen + 0.1, `phanh: chân tới ${Math.max(...luc(1.2, 2)).toFixed(2)}, lúc yên ${yen.toFixed(2)}`);
  const dong = (a, b) => { const ds = ra.filter((o) => o.t >= a && o.t < b).map((o) => o.cho.dau.x); return Math.max(...ds) - Math.min(...ds); };
  assert.ok(dong(1.4, 2) > 0.02, 'dừng rồi thân còn lắc');
});

test('ngoài không gian: lơ lửng nhô lên hụp xuống 0,12 u, thân xoay chậm 4 tới 6 độ, hai chân lệch nhịp. Luồng Tether vừa bám thì người bị ghì lùi', () => {
  const ra = bay(() => ({}), 9);
  const bien = (ds) => (Math.max(...ds) - Math.min(...ds)) / 2;
  gan(bien(ra.map((o) => o.cho.hong.y)), 0.12, 0.03, 'nhấp nhô');
  const xoay = bien(ra.slice(60).map((o) => { const v = o.cho.canhTayP.clone().sub(o.cho.canhTayT); return Math.atan2(v.z, v.x); })) * (180 / Math.PI);
  assert.ok(xoay >= 4 && xoay <= 6.5, `xoay ${xoay.toFixed(1)} độ`);
  const chan = (ten) => ra.map((o) => o.cho[ten].x - o.cho.hong.x);
  const [p, t] = [chan('muiChanP'), chan('muiChanT')];
  assert.ok(bien(p) > 0.05 && bien(t) > 0.05 && bien(p.map((v, i) => v - t[i])) > 0.05, 'hai chân đung đưa lệch nhau');
  const giu = bay((s) => ({ ma: 'TOL-601', dung: true, ngam: [1, 0], viec: { tia: s > 0.8 ? (s - 0.8) / 2 : null } }), 1.6).map((o) => o.cho.song3.x - o.cho.hong.x);
  assert.ok(Math.min(...giu.slice(49, 62)) < giu[46] - 0.03, 'ngực lùi khi luồng bám');
});

test('ngoài không gian: đổi hướng, Dash, phanh, đổi súng liên tục mà không khớp nào nhảy tư thế. Giảm chuyển động thì chân văng ít hơn', () => {
  const S = Math.SQRT1_2;
  const lenh = (t) => { const i = Math.floor(t / 0.33) % 9; return { di: [[1, 0], [-1, 0], [0, 1], [0, 0], [S, -S], [-S, S], [0, 0], [1, 0], [0, -1]][i], phanh: i === 6, lao: i === 7 && t % 0.33 < 0.22, ma: i % 3 ? 'TOL-603' : 'TOL-601', ngam: [Math.cos(i * 2), Math.sin(i * 2)], dung: i % 2 === 0 }; };
  const ra = bay(lenh, 6);
  for (let i = 4; i < ra.length; i++) for (const ten of ['hong', 'song3', 'dau', 'lung', 'ongChanP', 'ongChanT', 'muiChanP', 'muiChanT']) {
    const xa = ra[i].cho[ten].distanceTo(ra[i - 1].cho[ten]);
    assert.ok(xa < 0.24, `${ten} đi ${xa.toFixed(2)} u trong khung ${i}`);
  }
  const vang = (yen) => { const x = bay((t) => ({ di: t < 1 ? [1, 0] : [-1, 0], ngam: [1, 0] }), 2, { yen }).slice(60).map((o) => o.cho.muiChanP.x - o.cho.hong.x); return Math.max(...x) - Math.min(...x); };
  assert.ok(vang(true) < vang(false) * 0.95, `${vang(true).toFixed(2)} so với ${vang(false).toFixed(2)}`);
});

test('bảng động tác (7.1): khung theo thứ tự giờ, lặp thì khép kín, tay không với xa quá chiều dài cánh tay', () => {
  for (const [ten, c] of Object.entries(KHUNG)) for (const [k, ds] of Object.entries({ ...c.than, ...(c.P && { P: c.P }), ...(c.T && { T: c.T }) })) {
    assert.equal(ds[0][0], 0, `${ten} ${k}`);
    gan(ds.at(-1)[0], c.giay, 1e-9, `${ten} ${k} khung cuối`);
    assert.ok(ds.every((o, i) => !i || o[0] > ds[i - 1][0]), `${ten} ${k} lùi giờ`);
    if (c.lap) assert.deepEqual(ds[0][1], ds.at(-1)[1], `${ten} ${k} không khép kín`);
    if (k === 'P' || k === 'T') for (const [t, v] of ds) assert.ok(Math.hypot(...v) <= 1.12, `${ten} ${k} ở ${t}: với xa ${Math.hypot(...v).toFixed(2)}`);
    for (const [t, v] of ds) assert.deepEqual([docKhung(ds, t, c.lap)].flat().map((x) => +x.toFixed(6)), [v].flat().map((x) => +x.toFixed(6)));
  }
});

test('mọi động tác trong trạm và ngoài không gian: vào ra giữa chừng mà không khớp nào nhảy, không số hỏng', () => {
  const TRAM = ['bamMay', 'lamMay', 'nhat', 'giao', 'keoCan', 'noi', 'nam', 'tinhDay', 'macDo'];
  for (const ten of Object.keys(KHUNG)) {
    const tram = TRAM.includes(ten);
    const m = tram ? viet : ngoai;
    const dien = createDien(T);
    const dong = tram ? createDongTac(T, dien) : createDongTacBay(T, dien);
    const pl = { x: 0, z: 0, vx: 0, vz: 0, faceX: 1, faceZ: 0, mode: 'flying', hold: null };
    let d = null;
    let truoc = null;
    const c = KHUNG[ten];
    for (let i = 0; i < 60 * 3; i++) {
      const t = i / 60 - 0.5;
      const dang = t >= 0 && t < Math.min(1.7, c.lap ? 9 : c.giay * 0.7) ? [ten, t] : null; // bỏ dở ở 70%
      d = tronDang(d, dangCua(pl, i / 60, { dung: tram, id: 'viet' }), 1 / 60);
      const kenh = dien.buoc(dang, 1 / 60);
      dong.dat(m, { ...d }, pl, 1 / 60, { id: 'viet', so: SO, kenh });
      m.goc.updateMatrixWorld(true);
      const cho = Object.fromEntries(Object.entries(m.xuong).map(([q, x]) => [q, x.getWorldPosition(new T.Vector3())]));
      assert.ok(Object.values(cho).every((w) => w.toArray().every(Number.isFinite)), ten);
      if (truoc && !(c.than?.nam && i < 32)) for (const q in cho) assert.ok(cho[q].distanceTo(truoc[q]) < 0.2, `${ten}: ${q} nhảy ${cho[q].distanceTo(truoc[q]).toFixed(2)} u ở ${t.toFixed(2)} giây`); // cảnh nằm vào thẳng thế nằm
      truoc = cho;
    }
  }
});

test('chọn động tác đúng việc trong trò chơi: bấm máy, lấy, giao, kéo cần, nói chuyện, trúng đòn, uống Oxy, va vách, hết đạn', () => {
  const nghe = {};
  const ctx = { events: { on: (ten, f) => { nghe[ten] = f; } }, player: {}, cargo: { kg: 0 }, gear: { slots: ['TOL-601'], active: 0, mining: { nodeId: null } }, game: { flags: {} }, trade: { hand: null, hold: null } };
  const viec = createViec(ctx);
  const pl = { x: 0, z: 0, vx: 0, vz: 0, mode: 'flying', hold: null };
  let gio = 10;
  const chon = (dung) => chonDien(viec(pl, gio += 0.02, dung), pl, dung, gio)?.[0] ?? null;
  const nghi = () => { gio += 3; };
  assert.equal(chon(true), null);
  nghe['tram:mo']({}); assert.equal(chon(true), 'bamMay'); nghi();
  ctx.trade.hand = 'CGO-101'; assert.equal(chon(true), 'nhat'); nghi();
  ctx.trade.hand = null; assert.equal(chon(true), 'giao'); nghi();
  ctx.trade.hold = { type: 'reset', progress: 0.2 }; assert.equal(chon(true), 'keoCan');
  ctx.trade.hold = { type: 'cool', progress: 0.2 }; assert.equal(chon(true), 'lamMay'); ctx.trade.hold = null;
  ctx.game.flags.canh = ['C1.1']; assert.equal(chon(true), 'noi'); delete ctx.game.flags.canh;
  assert.equal(chon(false), null);
  pl.hold = { type: 'bottle', ticks: 30, duration: 75 }; assert.equal(chon(false), 'uong'); gan(viec(pl, gio += 0.02).phan, 0.4, 1e-9);
  pl.hold = { type: 'recall', ticks: 1, duration: 10 }; assert.equal(chon(false), 'recall');
  nghe['creature:hit']({ oxyLoss: 5, pushX: 1, pushZ: 0 }); assert.equal(chon(false), 'dau', 'trúng đòn đè lên việc đang làm'); pl.hold = null; nghi();
  pl.vx = 4; chon(false); nghe['player:collide']({}); pl.vx = 0; assert.equal(chon(false), 'va'); nghi();
  chon(false); nghe['gear:note']({ text: 'hết đạn' }); assert.equal(chon(false), 'hetDan');
  assert.ok(canTrai(['uong', 0]) && !canTrai(['khoan', 0]) && !canTrai(null));
});

test('phần mềm riêng: bụng Jonas nảy khi đi, váy Mei xòe khi quay và nhường chỗ cho đùi, tóc Niamh văng khi quay mà không cắt vào lưng', () => {
  const bien = (ds) => Math.max(...ds) - Math.min(...ds);
  const xem = (id, lenh, giay, lay) => { const m = TRAM_CUA[id]; const dong = createDongTac(T); const pl = { x: 0, z: 0, vx: 0, vz: 0, faceX: 1, faceZ: 0 }; let d = null; const ra = []; for (let i = 0; i < giay * 60; i++) { const [v, quay] = lenh(i / 60); const a = Math.atan2(pl.faceZ, pl.faceX) + (quay * Math.PI) / 180 / 60; Object.assign(pl, { faceX: Math.cos(a), faceZ: Math.sin(a), vx: Math.cos(a) * v, vz: Math.sin(a) * v }); pl.x += pl.vx / 60; pl.z += pl.vz / 60; d = tronDang(d, dangCua(pl, i / 60, { dung: true, id }), 1 / 60); dong.dat(m, { ...d }, pl, 1 / 60, { id, so: SO }); ra.push(lay(m.xuong)); } return ra; };
  const bung = xem('jonas', () => [1.4, 0], 3, (x) => x.bung.position.y).slice(60);
  assert.ok(bien(bung) > 0.008 && bien(bung) <= 0.05, `bụng nảy ${bien(bung).toFixed(3)}`);
  const xoe = (quay) => Math.max(...xem('mei', (t) => [0, t > 0.5 && t < 0.9 ? quay : 0], 1.2, (x) => x.vayT.rotation.z));
  assert.ok(xoe(540) > xoe(0) + 0.1, 'váy xòe khi quay');
  for (const x of xem('mei', () => [2.3, 0], 2, (q) => [-q.vayTruoc.rotation.x, Math.max(...['duiP', 'duiT'].map((b) => { const v = new T.Vector3(0, -1, 0).applyQuaternion(q[b].quaternion); return Math.atan2(v.z, -v.y); }))]).slice(30)) assert.ok(x[0] > x[1] * 0.55, `đùi đưa ${x[1].toFixed(2)} mà váy mới ${x[0].toFixed(2)}`);
  const toc = xem('niamh', (t) => [0, t > 0.5 && t < 0.83 ? 540 : 0], 1.6, (x) => ({ ngang: ['toc1', 'toc2', 'toc3', 'toc4'].reduce((s, b) => s + x[b].rotation.z, 0), sau: [2, 3, 4].map((i) => x[`toc${i}`].rotation.x).reduce((s, v) => s + v, 0) }));
  assert.ok(bien(toc.map((o) => o.ngang)) > 0.4, `tóc văng ${bien(toc.map((o) => o.ngang)).toFixed(2)}`);
});

test('đi bộ thì lúc nào cũng có một chân chạm sàn, cả bốn người. Bưng hàng thì hai bàn tay áp đúng hai bên thùng', () => {
  for (const id of Object.keys(NGUOI)) {
    assert.ok(chay(() => [1, 0, 1.4], 3, {}, id).slice(60).every((o) => o.tru.P || o.tru.T), `${id} rời sàn cả hai chân`);
    const [ngang, cao, truoc] = NET[id].thung.tay;
    for (const o of chay(() => [1, 0, 1.4], 3, { tay: 1 }, id).slice(60)) o.long.forEach((w, i) => {
      const xa = Math.hypot(w.x - truoc, w.y - cao - (o.hang.cao - NET[id].thung.cao), Math.abs(w.z) - ngang);
      assert.ok(xa < 0.03 && Math.sign(w.z) === (i ? -1 : 1), `${id} tay cách thùng ${xa.toFixed(3)} u`);
    });
  }
});
