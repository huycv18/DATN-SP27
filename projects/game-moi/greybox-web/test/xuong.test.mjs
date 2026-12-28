// Bộ xương và da bám (GD-150): tỉ lệ bốn người, khuỷu gối gập sâu, chân trụ, ngắt giữa chừng, không đụng mô phỏng.
import { test, assert, gan } from './khung.mjs';
import * as T from '../thu-vien/three.module.js';
import { taoDoNghe } from '../src/nhan-vat/khoi.mjs';
import { NGUOI, dungModel } from '../src/nhan-vat/index.mjs';
import { dangCua, tronDang, datDang, DANG_THANG } from '../src/nhan-vat/dang.mjs';
import { dungNguoiDa, manhTay, manhChan, coDa } from '../src/nhan-vat/dung-da.mjs';
import { choXuong, datPhu } from '../src/nhan-vat/xuong.mjs';
import { createDongTac, vong } from '../src/nhan-vat/dong-tac.mjs';
import { createBuoc } from '../src/nhan-vat/buoc.mjs';
import { soCua } from '../src/nhan-vat/dung.mjs';

const k = taoDoNghe(T);
const chat = () => k.chatVe(null);
const VONG = 28;
const SO = { nhipDi: 1.6, nhip: 2, cham: 0.5, di: 1.4, toc: 2.3 };
const viet = dungNguoiDa(k, 'viet', 'tram', chat);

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

test('Việt có xương: đứng thẳng thì trùng khít bản khối rời, trọng số mỗi đỉnh cộng lại bằng 1', () => {
  assert.ok(coDa('viet', 'tram') && !coDa('viet', 'ngoai') && !coDa('niamh', 'tram'), 'bước 1 chỉ có Việt đồ trạm');
  const cu = dungModel(k, 'viet', 'tram');
  datDang(cu, DANG_THANG);
  const moi = dungNguoiDa(k, 'viet', 'tram', chat);
  const hop = [cu.khop.goc, moi.goc].map((g) => { g.updateMatrixWorld(true); return new T.Box3().setFromObject(g, true); });
  for (const mep of ['min', 'max']) for (const t of ['x', 'y', 'z']) gan(hop[1][mep][t], hop[0][mep][t], 0.012, `${mep} ${t}`);
  const w = moi.luoi[0].geometry.attributes.skinWeight;
  for (let i = 0; i < w.count; i++) gan(w.getX(i) + w.getY(i) + w.getZ(i) + w.getW(i), 1, 1e-5, `đỉnh ${i}`);
});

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
function chay(lenh, giay, them = {}) {
  const m = viet;
  const dt = 1 / 60;
  const dong = createDongTac(T);
  const cu = createBuoc();
  const cuM = dungModel(k, 'viet', 'tram');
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
    d = tronDang(d, dangCua(pl, i * dt, { dung: true, id: 'viet', ...them }), dt);
    const truoc = JSON.stringify(pl);
    dong.dat(m, { ...d }, pl, dt, { id: 'viet', so: SO, ...them });
    assert.equal(JSON.stringify(pl), truoc, 'không đổi người chơi');
    cu.dat({ ...d }, pl, cuM, dt, { id: 'viet', so: SO, ...them });
    m.goc.updateMatrixWorld(true);
    const cho = {};
    for (const [t, x] of Object.entries(m.xuong)) { const w = x.getWorldPosition(new T.Vector3()); assert.ok(w.toArray().every(Number.isFinite), `${t} khung ${i}`); cho[t] = [pl.x + w.x, w.y, pl.z - w.z]; }
    ra.push({ cho, tru: { ...dong.tru }, pha: dong.pha, phaCu: cu.pha, x: pl.x, khuyu: -m.xuong.cangTayP.rotation.x });
  }
  return ra;
}
const truot = (ra) => { let xa = 0; for (const b of ['P', 'T']) { let dau = null; for (const o of ra) { if (!o.tru[b]) { dau = null; continue; } const q = o.cho[`muiChan${b}`]; dau ??= q; xa = Math.max(xa, Math.hypot(q[0] - dau[0], q[2] - dau[2])); } } return xa; };

test('chân trụ không trượt quá 0,05 u, không lún sàn, nhịp bước bằng bản cũ', () => {
  for (const [v, them] of [[0.8, {}], [1.4, {}], [2.3, {}], [4.75, {}], [4.04, { tay: 1 }], [2.3, { yen: true }]]) {
    const ra = chay(() => [1, 0, v], 3, them).slice(60);
    const xa = truot(ra);
    assert.ok(xa < 0.05, `${v} u/s trượt ${xa.toFixed(3)} u`);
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
