// Scrapmaw 3D bản mẫu (GD-163): dáng theo số đo của Art, đầu quay đủ vòng không giật, hai đòn khớp giờ và khớp vệt, mẫu không lọt vào mã chung.
import { readdirSync, readFileSync } from 'node:fs';
import { test, assert } from './khung.mjs';
import * as T from '../thu-vien/three.module.js';
import { taoDoNghe } from '../src/nhan-vat/khoi.mjs';
import { taoKhoi } from '../src/trum-3d/khoi.mjs';
import { SO, NO, DAI_THAN, RAD, hangThan, gocXucTu, dang2 } from '../src/trum-3d/so.mjs';
import { createDongTac, gioBang, vongDam, vongQuat, vongQuet, mucChop, BANG, THAN, theoMoc } from '../src/trum-3d/dong-tac.mjs';
import { daiTrongPhong } from '../src/render/tay.mjs';

const PHONG = { minX: 40, maxX: 56, minZ: 0, maxZ: 12 };
const D = (g) => daiTrongPhong(12, PHONG, 48, 6, g);
const NEO = { 'NEO-N': [48, 11.5], 'NEO-S': [48, 0.5], 'NEO-E': [55.5, 6] };
const trum = (vo = []) => ({ x: 48, z: 6, state: 'p1', anchors: Object.entries(NEO).map(([id, [x, z]]) => ({ id, x, z, broken: vo.includes(id) })) });
const MAU = { 'NEO-N': 24, 'NEO-S': 24, 'NEO-E': 24 };
const DT = 1 / 60;
// Chạy một đòn theo giờ mô phỏng. moi(T, dáng): gọi mỗi khung.
function chay(name, goc, { bao = BANG[name].bao, dai = 3, vo = ['NEO-N'], huyO = Infinity, player = { x: 44, z: 3 } } = {}, moi = () => {}) {
  const d = createDongTac();
  const b = trum(vo);
  let ra;
  for (let i = -60; i * DT < dai; i++) {
    const t = i * DT;
    const { danh } = BANG[name];
    const don = t < 0 || t >= bao + danh + 0.4 || t >= huyO ? null : { name, dirDeg: goc / RAD, telegraph: bao, ...(t < bao ? { phase: 'telegraph', t } : t < bao + danh ? { phase: 'active', t: t - bao } : { phase: 'recover', t: t - bao - danh }) };
    if (t >= huyO) b.anchors.find((a) => a.id === 'NEO-E').broken = true;
    ra = d.capNhat({ boss: b, don, serial: 1, mau: MAU, player, D, time: 10 + t, dt: DT });
    moi(t, ra);
  }
  return ra;
}

test('Khối không quá 32 nghìn tam giác kể cả vỏ viền, đỉnh nào cũng có nhóm', () => {
  for (const canh of [16, 32]) {
    const k = taoKhoi(T, taoDoNghe(T), {}, canh);
    k.datThan({ gDau: 0, gDuoi: 0 }, { mat: 0 });
    k.datCang(Array.from({ length: k.SO_CANG }, (_, i) => [1 + i / 4, 0.4, 0, 0.3]), [1, 0, 0]);
    const n = k.tamGiac();
    console.log(`            ${canh} cạnh: ${n} tam giác`);
    assert.ok(n <= 32000, `${n}`);
    k.goc.traverse((m) => { const a = m.geometry?.attributes.nhom; for (let i = 0; i < (a?.count ?? 0); i++) assert.ok(a.getX(i) >= 0); });
  }
});

test('Lúc nghỉ thân đi đúng 15 mốc của Art, to hơn 1,2 lần, và mọi số đều hữu hạn', () => {
  assert.ok(Math.abs(DAI_THAN - 14.5 * NO) < 0.3, `${DAI_THAN}`);
  const hang = hangThan({ gDau: 0, gDuoi: 0 });
  assert.ok(hang.flat().every(Number.isFinite));
  for (const [x, y, z] of SO.than.slice(2, 13)) assert.ok(Math.min(...hang.map((q) => Math.hypot(q[0] - x * NO, q[1] - y * NO, q[2] - z * NO))) < 0.4);
});

test('Người đi vòng quanh: gốc xúc tu căng trượt liền, không nhảy khúc', () => {
  const d = createDongTac();
  let cu = null;
  for (let i = 0; i < 1500; i++) {
    const g = i * 0.02;
    const { hang } = d.capNhat({ boss: trum(), mau: MAU, player: { x: 48 + 4 * Math.cos(g), z: 6 + 4 * Math.sin(g) }, D, time: i * DT, dt: DT });
    const nay = Object.values(SO.neo).map(([x, z]) => gocXucTu(hang, x / Math.hypot(x, z), z / Math.hypot(x, z)));
    if (cu) nay.forEach((q, j) => assert.ok(Math.hypot(q[0] - cu[j][0], q[1] - cu[j][1], q[2] - cu[j][2]) < 0.4, `khung ${i}`));
    cu = nay;
  }
});

const VAO_SAN = (q) => [q[0] - Math.cos(-135 * RAD) * q[1], 0, q[2] - Math.sin(-135 * RAD) * q[1]]; // chỗ trên sàn mà mắt thấy điểm này nằm lên, camera nghiêng 45 độ
const LECH = (q, g) => [q[0] * Math.cos(g) + q[2] * Math.sin(g), -q[0] * Math.sin(g) + q[2] * Math.cos(g), q[1]]; // dọc, ngang, cao
for (const [name, tayCua] of [['scrapmaw_stab', (r) => r.cang?.hang], ['scrapmaw_whip', (r) => r.xucTu['NEO-N']]]) {
  test(`${name}: 36 hướng, tới giây trúng thì ngọn ở vách và cả tay nằm trong vệt suốt pha Đánh`, () => {
    for (let i = 0; i < 36; i++) {
      const g = i * 10 * RAD;
      const { bao, danh } = BANG[name];
      chay(name, g, { dai: bao + danh + 0.02 }, (t, r) => {
        if (t < bao + 0.02 || t > bao + danh - 0.02) return;
        const ds = tayCua(r).map((q) => LECH(VAO_SAN(q), g));
        const that = tayCua(r).map((q) => LECH(q, g));
        if (name === 'scrapmaw_whip' && t > bao + 0.1) assert.ok(Math.max(...tayCua(r).filter((q, j) => that[j][0] > 2.7).map((q) => q[3])) > 0.4, 'chạm sàn mà tay không bẹt ra');
        const mui = ds.at(-1)[0] + (name === 'scrapmaw_stab' ? 1.09 : 0); // cổ tay cộng chiều dài móng lúc xòe
        assert.ok(Math.abs(mui - D(g)) < 0.2, `hướng ${i * 10}, T ${t.toFixed(2)}: ngọn ở ${mui.toFixed(2)}, cuối vệt ${D(g).toFixed(2)}`);
        ds.forEach((q, j) => { if (that[j][0] > 2.7) assert.ok(Math.abs(q[1]) < 0.2 && that[j][2] < 0.46, `hướng ${i * 10}, T ${t.toFixed(2)}: lệch ${q[1].toFixed(2)}, cao ${that[j][2].toFixed(2)}`); });
      });
    }
  });
}

test('Báo dài hơn thì chỉ đoạn đầu giãn, giây chạm không đổi. Tay không dài quá 10,5 u', () => {
  assert.ok(Math.abs(gioBang({ name: 'scrapmaw_stab', phase: 'telegraph', t: 1.3, telegraph: 1.4 }) - 0.9) < 1e-9);
  assert.equal(gioBang({ name: 'scrapmaw_whip', phase: 'active', t: 0, telegraph: 1.5 }), 1.1);
  let toi = 0;
  const dai = (ds) => ds.reduce((a, q, i) => (i ? a + Math.hypot(q[0] - ds[i - 1][0], q[1] - ds[i - 1][1], q[2] - ds[i - 1][2]) : 0), 0);
  for (let T0 = 0; T0 < 2; T0 += 0.02) toi = Math.max(toi, dai(vongDam(T0, 10)), dai(vongQuet(T0)));
  for (const T0 of [0.75, 0.95, 1.1, 1.3]) toi = Math.max(toi, dai(vongQuat(T0, 10, 0, 0)));
  assert.ok(toi < 10.5, `${toi}`);
});

test('Neo vỡ giữa lúc báo: tay hất lên, không đập sàn', () => {
  for (const name of ['scrapmaw_stab', 'scrapmaw_whip']) for (let h = 0.1; h < BANG[name].bao; h += 0.1) {
    let cham = 0;
    chay(name, 200 * RAD, { huyO: h, dai: h + 1 }, (t, r) => { cham = Math.max(cham, r.cham.length); });
    assert.equal(cham, 0, `${name} hủy ở ${h.toFixed(1)}`);
  }
});

test('Lúc ra đòn miệng nhìn đúng vệt, ngoài đòn chỉ lệch về camera không quá 41 độ', () => {
  const nguoi = { x: 51, z: 3 };
  const g = Math.atan2(-3, 3);
  chay('scrapmaw_stab', g, { player: nguoi, dai: 1.2 }, (t, r) => {
    const lech = Math.abs(Math.atan2(Math.sin(r.mat - g), Math.cos(r.mat - g))) / RAD;
    if (t > 0.6 && t < 1.2) assert.ok(lech < 2, `T ${t.toFixed(2)}: ${lech.toFixed(1)}`);
    assert.ok(lech < 60);
  });
});

test('Trúng đạn: đúng xúc tu đó chớp trắng, không quá ba chớp mỗi giây', () => {
  const d = createDongTac();
  const mau = { ...MAU };
  let [so, cu] = [0, 0];
  for (let i = 0; i < 180; i++) {
    if (i % 6 === 0) mau['NEO-E'] -= 0.1;
    const { trang } = d.capNhat({ boss: trum(), mau: { ...mau }, player: { x: 44, z: 3 }, D, time: i * DT, dt: DT });
    assert.equal(trang['NEO-N'], 0);
    if (trang['NEO-E'] > 0.8 && cu <= 0.8) so++;
    cu = trang['NEO-E'];
  }
  assert.ok(so >= 7 && so <= 9, `${so} chớp trong ba giây`);
  assert.equal(mucChop(0.03), 0.85);
});

test('Neo vỡ: chớp một lần rồi thôi, dù mô phỏng đã bỏ neo khỏi danh sách', () => {
  const d = createDongTac();
  let [so, cu] = [0, 0];
  for (let i = 0; i < 240; i++) {
    const vo = i >= 60;
    const { trang } = d.capNhat({ boss: trum(vo ? ['NEO-N'] : []), mau: vo ? { 'NEO-S': 24, 'NEO-E': 24 } : MAU, player: { x: 44, z: 3 }, D, time: i * DT, dt: DT });
    if (trang['NEO-N'] > 0.8 && cu <= 0.8) so++;
    cu = trang['NEO-N'];
  }
  assert.equal(so, 1);
});

// ---- Bảy bước làm động tác (docs/knowledge/indie/dong-tac-3d-7-buoc.md): chỗ tựa không trượt, không đốt nào nhảy, vòng thở khép kín ----
const xa3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

test('Chỗ tựa không trượt: móng cắm vách, xúc tu nằm sàn, gốc xúc tu dính thân', () => {
  for (const g of [183 * RAD, 250 * RAD, 20 * RAD]) {
    let mong = null;
    chay('scrapmaw_stab', g, { dai: 1.46 }, (t, r) => { if (t < 1.001 || t > 1.449) return; mong ??= r.cang.hang.at(-1); assert.ok(xa3(mong, r.cang.hang.at(-1)) < 0.02, `móng xê ở T ${t.toFixed(2)}`); });
    let nam = null;
    chay('scrapmaw_whip', g, { dai: 1.36 }, (t, r) => {
      const ds = r.xucTu['NEO-N'];
      if (t > 1.11 && t < 1.35) { nam ??= ds; ds.forEach((q, i) => { if (i > 6) { const [a, b] = [LECH(q, g), LECH(nam[i], g)]; assert.ok(Math.abs(a[0] - b[0]) < 0.12 && Math.abs(a[1] - b[1]) < 0.16 && Math.abs(a[2] - b[2]) < 0.05, `vòng ${i} trượt ở T ${t.toFixed(2)}`); } }); }
    });
    for (const ten of ['scrapmaw_stab', 'scrapmaw_whip']) chay(ten, g, {}, (t, r) => { for (const [id, ds] of Object.entries(r.xucTu)) assert.ok(r.hang.some((q) => xa3(q, ds[0]) < q[3] + 0.75 * ds[0][3]), `${id} rời thân ở T ${t.toFixed(2)}`); });
  }
});

test('Không đốt nào nhảy trong một khung, kể cả lúc vào và ra đòn, đứt neo, hủy đòn', () => {
  const do_ = (ten, chayNo, cua) => {
    let cu = null;
    chayNo((t, r) => {
      const nay = { than: r.hang, cang: r.cang?.hang, ...r.xucTu };
      for (const [k, ds] of Object.entries(nay)) {
        const tr = cu?.[k];
        if (!tr || !ds) continue;
        const nhay = Math.max(...ds.map((q, i) => xa3(q, tr[i])));
        const nhanh = cua.some(([a, b]) => t > a && t < b); // đang quăng: ngọn đi 8 u trong 0,08 giây, đầu chồm 2 u trong 0,07 giây
        assert.ok(nhay < (k === 'than' ? (nhanh ? 1 : 0.45) : nhanh ? 4 : 0.62), `${ten}, ${k}, T ${t.toFixed(2)}: ${nhay.toFixed(2)} u`);
      }
      cu = nay;
    });
  };
  for (const g of [183, 230, 300, 30]) {
    do_(`Đâm ${g}`, (f) => chay('scrapmaw_stab', g * RAD, {}, f), [[0.87, 1.02], [1.44, 1.8]]);
    do_(`Quật ${g}`, (f) => chay('scrapmaw_whip', g * RAD, {}, f), [[0.9, 1.14], [1.4, 2.2]]);
    do_(`Quét ${g}`, (f) => chay('scrapmaw_sweep_near', g * RAD, {}, f), [[1.22, 1.62]]);
    do_(`Đứt lúc 0,6 ${g}`, (f) => chay('scrapmaw_stab', g * RAD, { huyO: 0.6 }, f), [[0.58, 1.75]]);
  }
});

test('Lúc quật tay cong đều: ít nhất ba đốt cùng uốn, không chỗ nào gập quá 50 độ trên 0,6 u, ngọn chạm sàn sau cùng', () => {
  for (let T0 = 0.95; T0 <= 1.1; T0 += 1 / 120) for (const D0 of [6.3, 8, 10]) {
    const ds = vongQuat(T0, D0, 0, 0);
    // Chia lại đều 0,6 u để đốt dày đốt thưa không làm lệch số.
    const deu = [ds[0]];
    for (const q of ds) { let c = deu.at(-1); while (xa3(c, q) >= 0.6) { const k = 0.6 / xa3(c, q); c = c.map((v, i) => v + (q[i] - v) * k); deu.push(c); } }
    const goc = [];
    for (let i = 2; i < deu.length; i++) { const [a, b] = [deu[i - 1].map((v, c) => v - deu[i - 2][c]), deu[i].map((v, c) => v - deu[i - 1][c])]; goc.push(Math.acos(Math.max(-1, Math.min(1, (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / 0.36))) / RAD); }
    const [lon, tong] = [Math.max(...goc), goc.reduce((a, b) => a + b, 0)];
    assert.ok(lon < 50, `T ${T0.toFixed(3)}, vách ${D0}: gập ${lon.toFixed(0)} độ ở một chỗ`);
    if (tong > 60) assert.ok(goc.filter((v) => v > tong * 0.06).length >= 3, `T ${T0.toFixed(3)}: chỉ vài đốt uốn`);
  }
  const cham = [8, 16, 24, 31].map((i) => { for (let T0 = 0.95; ; T0 += 0.002) if (vongQuat(T0, 8, 0, 0)[i][2] < 0.45) return T0; });
  assert.ok(cham.every((v, i) => !i || v >= cham[i - 1]) && cham.at(-1) <= 1.105, `${cham.map((v) => v.toFixed(3))}`);
});

test('Đầu quay đủ 360 độ, mỗi nấc 15 độ: không khối nào của con vật nằm trước vành miệng', () => {
  const k = taoKhoi(T, taoDoNghe(T), {}, 24);
  const p = new T.Vector3();
  for (let a = 0; a < 360; a += 15) {
    const d = createDongTac();
    let r;
    for (let i = 0; i < 180; i++) r = d.capNhat({ boss: trum(), mau: MAU, player: { x: 48 + 4 * Math.cos(a * RAD), z: 6 + 4 * Math.sin(a * RAD) }, D, time: i * DT, dt: DT });
    k.datThan(r.dang, r);
    k.goc.updateMatrixWorld(true);
    const nguoc = k.mieng.matrixWorld.clone().invert();
    const ban = SO.dau.r; // hệ của miệng chưa phóng
    const xet = (x, y, z, ten) => { p.set(x, y, z).applyMatrix4(nguoc); assert.ok(!(p.z > 0.12 && p.z < 1.6 && Math.hypot(p.x, p.y) < ban), `hướng ${a}: ${ten} nằm trước miệng ${p.z.toFixed(2)}, cách tâm ${Math.hypot(p.x, p.y).toFixed(2)}`); };
    // Da thân: điểm quanh mỗi vòng, dựng như shader.
    k.hangThan.forEach((q, i, ds) => {
      const [m, n] = [ds[Math.max(0, i - 1)], ds[Math.min(ds.length - 1, i + 1)]];
      const t = new T.Vector3(n[0] - m[0], n[1] - m[1], -(n[2] - m[2])).normalize();
      const len = new T.Vector3(0, 1, 0).addScaledVector(t, -t.y).normalize();
      const ng = new T.Vector3().crossVectors(len, t);
      for (let j = 0; j < 16; j++) { const [c, s] = [Math.cos(j * Math.PI / 8) * q[3], Math.sin(j * Math.PI / 8) * q[3]]; xet(q[0] + len.x * c + ng.x * s, q[1] + len.y * c + ng.y * s, -q[2] + len.z * c + ng.z * s, `thân vòng ${i}`); }
    });
    for (const [id, ds] of Object.entries(r.xucTu)) for (const q of ds) xet(q[0], q[1], -q[2], id);
    k.dau.children.forEach((m, i) => { const g = m.geometry; if (!g) return; const v = new T.Vector3(); for (let j = 0; j < g.attributes.position.count; j++) { v.fromBufferAttribute(g.attributes.position, j).applyMatrix4(m.matrixWorld); xet(v.x, v.y, v.z, `đồ trên gáy ${i}`); } });
  }
});

test('Răng sắc: thon đều tới một điểm, dài ít nhất 2,5 lần gốc, có 3 tới 4 nanh dài, lấy đà thì xòe và đánh thì chụm', () => {
  const { nanh } = SO;
  assert.ok(nanh.rong <= 0.4 && nanh.nho.rong <= 0.4 && nanh.to.length >= 10 && nanh.to.length <= 12);
  const dai = nanh.to.filter(([, d]) => d >= 0.7).length;
  assert.ok(dai >= 3 && dai <= 4, `${dai} nanh dài`);
  for (const [ten, than] of Object.entries(THAN)) {
    const tai = (T0) => theoMoc(than.rang, T0);
    assert.ok(tai(BANG[ten].bao - 0.12) > 25 && tai(BANG[ten].bao + 0.1) < -8, ten);
  }
});

test('Pha 2: cùng ống thân với pha 1, đúng số đo của Art, trộn từ rình sang mở ngực không nhảy, không quá 32 nghìn tam giác', () => {
  for (const canh of [16, 32]) {
    const k = taoKhoi(T, taoDoNghe(T), {}, canh);
    k.datThan({ gDau: 0, gDuoi: 0 }, { mat: 0 });
    const vong1 = k.hangThan.length;
    let cu = null;
    for (let i = 0; i <= 20; i++) {
      const d = dang2({ mo: i / 20, g: 1 });
      k.datThan2(d, { mat: 1 - Math.PI / 2, vo: i / 20, nac: 2 });
      assert.equal(d.hang.length, vong1);
      assert.ok(d.hang.flat().concat(d.len.flat(), Object.values(d.cang).flat(2)).every(Number.isFinite));
      if (cu) d.hang.forEach((q, j) => { assert.ok(Math.hypot(q[0] - cu.hang[j][0], q[1] - cu.hang[j][1], q[2] - cu.hang[j][2]) < 0.3); assert.ok(d.len[j].reduce((t, v, c) => t + v * cu.len[j][c], 0) > 0.95, `vỏ lật ở vòng ${j}`); });
      cu = d;
      k.goc.traverse((m) => { for (const [ten, a] of Object.entries(m.geometry?.attributes ?? {})) assert.ok(a.array.every(Number.isFinite), ten); });
      const n = k.tamGiac();
      if (i === 20) console.log(`            pha 2, ${canh} cạnh: ${n} tam giác`);
      assert.ok(n <= 32000, `${n}`);
    }
    assert.ok(Math.abs(dang2().dai - 7.4) < 0.2, `${dang2().dai}`);
    k.datThan({ gDau: 0, gDuoi: 0 }, { mat: 0 }); // quay về pha 1 thì đồ pha 2 phải ẩn
    k.goc.traverseVisible((m) => assert.ok(!m.material?.uniforms?.soRan, 'còn lõi pha 2'));
  }
});

test('Quật xong: xúc tu co dọc theo vệt rồi mới dạt sang bên, không quét ngang chỗ người đứng, không nhảy', () => {
  for (let i = 0; i < 12; i++) {
    const g = i * 30 * RAD;
    let cu = null;
    chay('scrapmaw_whip', g, { dai: 7 }, (t, r) => {
      if (t < BANG.scrapmaw_whip.bao + 0.3) return;
      const ds = r.xucTu['NEO-N'].map((q) => LECH(q, g));
      for (const [doc, ngang, cao] of ds) if (Math.hypot(doc, ngang) > 4.5 && cao < 1.2) assert.ok(Math.abs(ngang) < 0.9, `hướng ${i * 30}, T ${t.toFixed(2)}: cách tâm ${Math.hypot(doc, ngang).toFixed(1)}, lệch vệt ${ngang.toFixed(1)}`);
      if (cu) ds.forEach((q, j) => assert.ok(xa3(q, cu[j]) < 0.5, `hướng ${i * 30}, T ${t.toFixed(2)}: vòng ${j} nhảy ${xa3(q, cu[j]).toFixed(2)}`));
      cu = ds;
    });
  }
});

test('Vòng thở khép kín và ngọn xúc tu trễ sau gốc', () => {
  const dang = (tho) => hangThan({ gDau: 0, gDuoi: 0, tho }).flat();
  for (const t of [0, 0.7, 1.9]) dang(t).forEach((v, i) => assert.ok(Math.abs(v - dang(t + 2.8)[i]) < 1e-9));
  dang(2.7999).forEach((v, i) => assert.ok(Math.abs(v - dang(2.8001)[i]) < 1e-3));
  // Lúc dựng, đốt nào gần gốc hơn thì đi được nửa đường sớm hơn.
  const nua = [4, 14, 24, 31].map((i) => { const [a, b] = [vongQuat(0.1, 8, 0, 0)[i], vongQuat(0.74, 8, 0, 0)[i]]; for (let T0 = 0.1; ; T0 += 0.005) if (xa3(vongQuat(T0, 8, 0, 0)[i], a) > xa3(a, b) / 2) return T0; });
  assert.ok(nua.every((v, i) => !i || v > nua[i - 1]), `${nua}`);
});

test('Mã chung không import tĩnh tới mẫu Scrapmaw 3D', () => {
  const src = new URL('../src/', import.meta.url);
  for (const f of readdirSync(src, { recursive: true }).map((p) => p.replaceAll('\\', '/')).filter((p) => p.endsWith('.mjs') && !p.startsWith('trum-3d/'))) {
    assert.ok(!/^\s*(?:import|export)[^;(]*from\s*['"][^'"]*trum-3d/m.test(readFileSync(new URL(f, src), 'utf8')), f);
  }
});
