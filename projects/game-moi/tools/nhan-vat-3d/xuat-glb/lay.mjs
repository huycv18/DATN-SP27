// Lấy hình và chuyển động của nhân vật từ mã game (greybox-web/src/nhan-vat, chỉ đọc) cho gói Unity, ART-84 việc B.
// node tools/nhan-vat-3d/xuat-glb/lay.mjs <thư mục tạm> [viet-ngoai ...]   rồi chạy dong_goi.py với cùng thư mục
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import * as T from '../../../greybox-web/thu-vien/three.module.js';
import { taoDoNghe } from '../../../greybox-web/src/nhan-vat/khoi.mjs';
import { NGUOI, NPC_3D } from '../../../greybox-web/src/nhan-vat/dung.mjs';
import { dungNguoiDa } from '../../../greybox-web/src/nhan-vat/dung-da.mjs';
import { datPhu } from '../../../greybox-web/src/nhan-vat/xuong.mjs';
import { dangCua, tronDang } from '../../../greybox-web/src/nhan-vat/dang.mjs';
import { createDongTac, saiXuong } from '../../../greybox-web/src/nhan-vat/dong-tac.mjs';
import { createDongTacBay } from '../../../greybox-web/src/nhan-vat/dong-tac-bay.mjs';
import { KHUNG, createDien, chonDien, canTrai, bienCua, muiKhoan } from '../../../greybox-web/src/nhan-vat/khung-chinh.mjs';
import { VU_KHI, KHOA_SUNG, TAY_SAU, createCam, dungVuKhi } from '../../../greybox-web/src/nhan-vat/vu-khi.mjs';

const [ra, ...chon] = process.argv.slice(2);
mkdirSync(ra, { recursive: true });
const FPS = 30;
const bang = readFileSync(new URL('../../../config/chuong-1/ThamSoDon.csv', import.meta.url), 'utf8');
const s = (ten) => Number(bang.split('\n').find((d) => d.startsWith(`StationMovement,c1,${ten},`)).split(',')[3]);
const SO = { nhipDi: s('WalkCadence'), nhip: s('StrideCadence'), cham: s('FootContactLength'), di: s('WalkSpeed'), toc: s('MoveSpeed') };

// ---- Hình: chặn lúc gộp mảnh để biết mỗi mảnh là lưới mấy cột, có khép vòng không ----
const LUOI = { ongDo: [28, 1], diaGoi: [28, 1], voCau: [41, 0], khanVai: [17, 0], ong: [10, 0], quai: [8, 1], vanhMu: [9, 0], cau: [19, 0], longMu: [41, 0] };
function boDo(ghi) {
  const k0 = taoDoNghe(T);
  const k = { ...k0 };
  for (const [ten, [cot, kin]] of Object.entries(LUOI)) k[ten] = (...a) => Object.assign(k0[ten](...a), { cot, kin });
  k.gan = (cha, manh, goc) => ghi?.(cha.name, manh, goc);
  return k;
}
function tep(ten) { // các mảng số nối nhau trong một file nhị phân, json giữ chỗ
  const khuc = [];
  let dai = 0;
  return {
    so: (ds) => { const b = Buffer.from(Float32Array.from(ds).buffer); khuc.push(b); dai += ds.length; return [dai - ds.length, ds.length]; },
    ghi: (json) => { writeFileSync(join(ra, `${ten}.bin`), Buffer.concat(khuc)); writeFileSync(join(ra, `${ten}.json`), JSON.stringify(json)); },
  };
}
const ghiManh = (f, luoi) => (khop, manh, goc) => {
  for (const m of manh) {
    const [p, n, h] = [m.g.attributes.position, m.g.attributes.normal, m.h];
    const mau = Array.from({ length: p.count }, (_, i) => { const t = m.toi ? m.toi(i) : 1; return m.muc?.(i) ? [0x1f / 255, 0x22 / 255, 0x38 / 255, 1] : m.rieng?.(i) || [m.mau[0] * t, m.mau[1] * t, m.mau[2] * t, m.mau[3]]; }).flat();
    luoi.push({ khop, cot: m.cot, kin: m.kin, dinh: p.count, co: m.co, pos: f.so(p.array.map((v, i) => v - goc[i % 3])), nor: f.so(n.array), huong: f.so(h.array), uvT: f.so(m.uvs[0]), uvN: f.so(m.uvs[1]), uvS: f.so(m.uvs[2]), mau: f.so(mau), ix: f.so(m.g.index.array) });
  }
};
const cay = (goc) => { const ds = []; goc.traverse((o) => { if (o.isGroup || o.isBone) ds.push({ ten: o.name, cha: o === goc ? null : o.parent.name, t: o.position.toArray(), r: o.quaternion.toArray(), s: o.scale.toArray() }); }); return ds; };
// Kính, lòng mũ, đèn dựng thẳng thành lưới riêng, không qua gan.
const luoiRieng = (f, goc) => { const ds = []; goc.traverse((o) => { if (!o.isMesh || o.isSkinnedMesh) return; const u = o.material.uniforms; const loai = o.material.transparent ? 'Glass' : u.vanh ? 'Lamp' : u.mau && !u.net ? 'HelmetLining' : null; if (!loai) return; const p = o.geometry.attributes; ds.push({ khop: o.parent.name, loai, lat: o.material.side === T.BackSide, mau: u.mau?.value.toArray() ?? null, pos: f.so(p.position.array.map((v, i) => v + o.position.toArray()[i % 3])), nor: f.so(p.normal.array), ix: f.so(o.geometry.index.array) }); }); return ds; };

// ---- Người có xương và da bám ----
// Mảnh nào cũng ở tọa độ của cả người, dáng nghỉ. jo, w: bốn xương và phần của mỗi đỉnh, lấy thẳng từ lưới game đã gộp.
function dungNguoi(k, id, bo) {
  let manh = null;
  const m = dungNguoiDa(k, id, bo, () => k.chatVe(null), (k_, so, cho, manhDu) => (manh = manhDu()));
  m.goc.name = 'nguoi';
  m.khop.nga.removeFromParent(); // khung giữ súng của game, không thuộc model
  m.goc.updateMatrixWorld(true);
  return { m, manh: manh.map(([x]) => x) };
}
const ghiDa = (f, m, manh) => {
  const g = m.luoi[0].geometry;
  let dau = 0;
  return manh.map((x) => {
    if (!x.cot) throw new Error('mảnh không rõ số cột');
    const n = x.g.attributes.position.count;
    const lay = (ten, w) => f.so(g.attributes[ten].array.slice(dau * w, (dau + n) * w));
    const o = { khop: 'Body', cot: x.cot, kin: x.kin, dinh: n, co: x.co, pos: lay('position', 3), nor: lay('normal', 3), huong: lay('huong', 3), uvT: lay('uvT', 2), uvN: lay('uvN', 2), uvS: lay('uvS', 2), mau: lay('mau', 4), jo: lay('skinIndex', 4), w: lay('skinWeight', 4), ix: f.so(x.g.index.array) };
    dau += n;
    if (x === manh.at(-1) && dau !== g.attributes.position.count) throw new Error('mảnh không khớp lưới đã gộp');
    return o;
  });
};

// ---- Chuyển động: chạy đúng vòng vẽ của index.mjs, người quay mặt về +Z, đứng tại chỗ ----
const GIAT = Object.fromEntries(readFileSync(new URL('../../../config/chuong-1/RecoilProfile.csv', import.meta.url), 'utf8').split(/\r?\n/).slice(1).filter(Boolean).map((d) => { const c = d.split(','); return [c[0], { GunKick: +c[4], GunTime: +c[5], BodyTiltDeg: +c[6], BodyTime: +c[7] }]; }));
function dien(id, bo, c) {
  const k = boDo(null);
  const { m } = dungNguoi(k, id, bo);
  const tram = bo === 'tram';
  if (!tram) { m.goc.add(m.khop.nga); dungVuKhi(k, m); if (c.sung) m.dungMon(c.sung); }
  const pl = { x: 0, z: 0, faceX: 0, faceZ: -1, nhinX: 0, nhinZ: -1, vx: 0, vz: -(c.v ?? 0), mode: 'flying', hold: null, aiming: !!c.dung, ...c.them };
  const ke = createDien(T);
  const [dong, tay3d] = [tram ? createDongTac(T, ke) : createDongTacBay(T, ke), c.sung ? createCam() : null];
  const NEN = { gia: { x: 0, z: 0 }, giu: null, khoan: null, tia: null, nhat: 0, keo: false, ban: 9, sung: GIAT[c.sung] ?? null, dau: 9, dung: 0 };
  const cho = c.cho ?? 3;
  const so = c.so ?? SO;
  let cu = null;
  let t = 0;
  const khung = (dt) => {
    t += dt;
    pl.x += pl.vx * dt; pl.z += pl.vz * dt;
    const u = t - cho; // giây của clip. Việc làm một lần chỉ bắt đầu khi clip bắt đầu
    const viec = { ...NEN, ...(u < 0 && c.truocDo ? c.truocDo(u) : c.viec && (u >= 0 || c.lien !== false) ? c.viec(u) : {}) };
    cu = tronDang(cu, dangCua(pl, t, { dung: tram, yen: false, tay: c.tay ?? 0, haiTay: c.haiTay ?? false, viec, id }), dt);
    const dg = chonDien(viec, pl, tram, t, c.sung && !tram ? null : id);
    const kenh = ke.buoc(dg, dt, bienCua(id, dg));
    if (tram) { dong.dat(m, cu, pl, dt, { id, so, tay: c.tay ?? 0, yen: false, viec, kenh }); datPhu(m); return null; }
    const giat = GIAT[c.sung];
    const o = c.sung && { ma: c.sung, bac: 1, dung: !!c.dung || !!viec.khoan, ban: viec.ban < 0.2, giat: giat && viec.ban < giat.GunTime ? giat.GunKick * (1 - viec.ban / giat.GunTime) * 0.35 : 0, goc: 0, quay: 0, ep: pl.dashing ? 1 : 0,
      trai: (!viec.giu || viec.giu === 'socket') && !(viec.nhat > 0) && !viec.keo && pl.mode !== 'suffocating' && !canTrai(dg), khoan: viec.khoan ? muiKhoan(viec) : null };
    const d = o ? tay3d.truoc(cu, o, dt) : cu;
    dong.dat(m, d, pl, dt, { id, yen: false, viec, cam: tay3d, kenh });
    const g = o ? tay3d.sau(m, d, o) : null;
    datPhu(m);
    return g;
  };
  for (let i = 0; i < Math.round(cho * 60); i++) khung(1 / 60);
  // Vòng lặp: đi và chạy thì đúng một bước đôi, còn lại trộn 0,8 giây đuôi vào đầu cho nối liền.
  const dai = c.v && tram ? saiXuong(id, c.v, so) / c.v : c.dai;
  const n = Math.max(2, Math.round(dai * FPS));
  const tron = c.lien === false ? 0 : c.v && tram ? 4 : Math.min(n - 1, Math.round(0.8 * FPS));
  const [kho, kiem] = [[], []];
  const so10 = (o) => [...o.position.toArray(), ...o.quaternion.toArray(), ...o.scale.toArray()];
  const da = m.luoi[0];
  for (let i = 0; i < n + tron + 1; i++) {
    if (i) for (let j = 0; j < 4; j++) khung(dai / n / 4); // nhịp nhỏ để phần làm mượt chạy như trong game
    const g = c.sung ? m.dungMon(c.sung) : null;
    m.goc.updateMatrixWorld(true);
    kho.push({ ...Object.fromEntries(Object.entries(m.xuong).map(([q, x]) => [q, so10(x)])), ...(g && { toolSocket: so10(g) }) });
    if (i >= tron && i <= n - 1 && i % 7 === 0) {
      m.khung.update();
      const dinh = [];
      for (let q = 0; q < da.geometry.attributes.position.count; q += 211) { const v = da.getVertexPosition(q, new T.Vector3()).applyMatrix4(da.matrixWorld); dinh.push([...[0, 1, 2].map((w) => da.geometry.attributes.position.getComponent(q, w)), ...v.toArray()]); }
      kiem.push({ khung: i, dinh, the: { ...Object.fromEntries(Object.entries(m.xuong).map(([q, x]) => [q, x.matrixWorld.toArray()])), ...(g && { toolSocket: g.matrixWorld.toArray() }) } });
    }
  }
  const pha = (a, b, s_) => { const q = new T.Quaternion().fromArray(a, 3).slerp(new T.Quaternion().fromArray(b, 3), s_); const l = (i) => a[i] + (b[i] - a[i]) * s_; return [l(0), l(1), l(2), ...q.toArray(), l(7), l(8), l(9)]; };
  const key = kho.slice(0, n).map((f, i) => (i < tron ? Object.fromEntries(Object.keys(f).map((q) => [q, pha(kho[n + i][q], f[q], i / tron)])) : f));
  key.push(c.lien === false ? kho[n] : key[0]);
  return { giay: dai, n, key, kiem };
}

const mot = (dai, viec, them = {}) => ({ dai, lien: false, viec, ...them }); // làm một lần rồi về
const TOL = Object.keys(VU_KHI);
const CHO = 5 - 1e-6; // giây đứng yên trước khi có cử chỉ riêng
const LAM = { 'TOL-604': 'khoan', 'TOL-605': 'cat', 'TOL-606': 'cat' };
const lamGi = (ma) => (t) => (LAM[ma] ? { khoan: LAM[ma], cua: ma === 'TOL-606', khoanTu: t + 3 } : ma === 'TOL-601' ? { tia: 0.5 } : {});
const CLIP = {
  ngoai: (id) => ({
    Float: { dai: 6 }, FloatGesture: mot(KHUNG[`cuChi-${id}`].giay + 0.4, (t) => ({ dung: CHO + t })),
    Fly: { dai: 4, v: 4.8 }, Dash: { dai: 1, v: 15, them: { dashing: true } }, Brake: { dai: 2, v: 3, them: { mode: 'braking' } },
    Tow: { dai: 2.4, v: 2, viec: () => ({ keo: true }) }, Interact: { dai: 2.4, viec: () => ({ giu: 'cache' }) }, Recall: { dai: 2, viec: () => ({ giu: 'recall', phan: 0.5 }) },
    DrinkOxygen: mot(2, (t) => (t < 1.5 ? { giu: 'bottle', phan: t / 1.5 } : {})), Grab: mot(0.7, (t) => (t < 0.35 ? { nhat: 1 - t / 0.35, lay: t } : {})),
    Hit: mot(1, (t) => ({ dau: t, day: { x: 0, z: 1 } })), WallBump: mot(0.8, (t) => ({ va: t })), Airlock: mot(1.4, (t) => ({ qua: t })),
    Suffocate: { dai: 3, them: { mode: 'suffocating' } },
    ...Object.fromEntries(TOL.flatMap((ma) => [[`Hold_${ma}`, { dai: 4, sung: ma, tay: 1 }], [`Use_${ma}`, { dai: LAM[ma] ? 3 : 4, sung: ma, tay: 1, dung: true, viec: lamGi(ma) }]])),
    ...Object.fromEntries(Object.keys(LAM).map((ma) => [`Release_${ma}`, { ...mot(0.9, (t) => ({ thoi: t })), sung: ma, tay: 1, truocDo: lamGi(ma) }])),
    ...Object.fromEntries(Object.keys(GIAT).map((ma) => [`Fire_${ma}`, { ...mot(1, (t) => ({ ban: t })), sung: ma, tay: 1, dung: true }])),
    DryFire: { ...mot(0.6, (t) => ({ hetDan: t })), sung: 'TOL-603', tay: 1, dung: true },
  }),
  tram: (id) => ({
    Stand: { dai: 6 }, StandGesture: mot(KHUNG[`cuChi-${id}`].giay + 0.4, (t) => ({ dung: CHO + t })), Walk: { v: SO.di }, Run: { v: SO.toc }, PortRun: { v: s('PortMoveSpeed') },
    CarryStand: { dai: 4, tay: 1, haiTay: true }, CarryWalk: { v: SO.di, tay: 1, haiTay: true },
    PressPanel: mot(0.9, (t) => ({ mo: t })), Repair: { dai: 2.4, viec: () => ({ giu: 'cool' }) }, PullLever: { dai: 2.7, viec: () => ({ giu: 'reset' }) }, Talk: { dai: 3, viec: () => ({ noi: true }) },
    PickUp: { ...mot(0.8, (t) => ({ nhat: Math.max(0, 1 - t / 0.35), lay: t })), tay: 1, haiTay: true }, GiveCargo: mot(0.8, (t) => ({ dua: t, nhat: Math.max(0, 1 - t / 0.35) })),
    LieInPod: { dai: 2, viec: (t) => ({ dien: ['nam', t + 3] }) }, WakeUp: mot(KHUNG.tinhDay.giay + 0.4, (t) => (t < KHUNG.tinhDay.giay ? { dien: ['tinhDay', t] } : {})), SuitUp: mot(KHUNG.macDo.giay + 0.4, (t) => (t < KHUNG.macDo.giay ? { dien: ['macDo', t] } : {})),
  }),
};

// Hai NPC của trạm (GD-182, U-303): chỉ đồ trạm, tốc độ đi như src/tram/npc.mjs, ba việc lấy đúng khung của game.
const TOC_NPC = { ingrid: 1.2, linh: 1.4 };
const viecNPC = (ten) => ({ dai: KHUNG[ten].giay, viec: (t) => ({ dien: [ten, t] }) });
const clipNPC = (id) => ({
  Stand: { dai: 6 }, Walk: { v: TOC_NPC[id], so: { ...SO, di: TOC_NPC[id] } },
  Work: viecNPC(`lamNPC-${id}`), Rest: viecNPC(`nghiNPC-${id}`), Sit: viecNPC(`ngoiNPC-${id}`),
});

const DUNG = [...Object.keys(NGUOI).flatMap((id) => [[id, 'ngoai'], [id, 'tram']]), ...Object.keys(NPC_3D).map((id) => [id, 'tram'])];
for (const [id, bo] of DUNG) {
  const ten = `${id}-${bo}`;
  if (chon.length && !chon.includes(ten)) continue;
  const f = tep(ten);
  const { m, manh } = dungNguoi(boDo(null), id, bo);
  const nut = cay(m.goc);
  const xuong = m.khung.bones.map((x) => x.name);
  if (bo === 'ngoai') nut.push({ ten: 'toolSocket', cha: 'nguoi', t: [0, 0, 0], r: [0, 0, 0, 1], s: Array(3).fill(1 / m.cao) });
  const luoi = ghiDa(f, m, manh);
  const clip = Object.entries(id in NPC_3D ? clipNPC(id) : CLIP[bo](id)).map(([q, c]) => { const r = dien(id, bo, c); return { ten: q, giay: r.giay, n: r.n, lien: c.lien !== false, toc: c.v ?? 0, key: Object.fromEntries(Object.keys(r.key[0]).map((o) => [o, f.so(r.key.flatMap((x) => x[o]))])), kiem: r.kiem }; });
  f.ghi({ ten, cao: m.cao, caoMan: (NGUOI[id] ?? NPC_3D[id]).cao, long: { P: m.long.P.toArray(), T: m.long.T.toArray() }, voi: m.voi, nut, xuong, nghich: f.so(m.khung.boneInverses.flatMap((x) => x.toArray())), luoi, rieng: luoiRieng(f, m.goc), clip });
  console.log(ten, xuong.length, 'xương', luoi.length, 'mảnh', clip.length, 'clip');
}

for (const khoa of KHOA_SUNG) { // dụng cụ, gốc là chỗ tay phải nắm
  if (chon.length && !chon.includes('tool')) break;
  const [f, luoi] = [tep(khoa), []];
  const gia = { cao: 1, khop: { goc: new T.Group(), hongP: new T.Group(), hongT: new T.Group() } };
  dungVuKhi(boDo(ghiManh(f, luoi)), gia);
  luoi.length = 0;
  delete gia.sung[khoa];
  const g = gia.dungMon(khoa);
  const v = VU_KHI[khoa.split('_')[0]];
  g.position.set(0, 0, 0);
  f.ghi({ ten: khoa, dungCu: true, dai: v.dai, nong: v.nong, truoc: v.truoc, sau: v.sau ?? TAY_SAU, nut: cay(g), luoi, rieng: [], clip: [] });
}
if (!chon.length || chon.includes('tool')) console.log('dụng cụ', KHOA_SUNG.length);
process.exit(0); // vu-khi.mjs hẹn giờ dựng nốt các món, không cần chờ
