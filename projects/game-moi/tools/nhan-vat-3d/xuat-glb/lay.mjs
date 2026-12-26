// Lấy hình và chuyển động của nhân vật từ mã game (greybox-web/src/nhan-vat, chỉ đọc) cho gói Unity, ART-84 việc B.
// node tools/nhan-vat-3d/xuat-glb/lay.mjs <thư mục tạm> [viet-ngoai ...]   rồi chạy dong_goi.py với cùng thư mục
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import * as T from '../../../greybox-web/thu-vien/three.module.js';
import { taoDoNghe } from '../../../greybox-web/src/nhan-vat/khoi.mjs';
import { NGUOI, dungModel } from '../../../greybox-web/src/nhan-vat/dung.mjs';
import { dangCua, tronDang, congXung, datDang, DANG_THANG } from '../../../greybox-web/src/nhan-vat/dang.mjs';
import { createBuoc, saiCua } from '../../../greybox-web/src/nhan-vat/buoc.mjs';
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
const cay = (goc) => { const ds = []; goc.traverse((o) => { if (o.isGroup) ds.push({ ten: o.name, cha: o === goc ? null : o.parent.name, t: o.position.toArray(), r: o.quaternion.toArray(), s: o.scale.toArray() }); }); return ds; };
// Kính, lòng mũ, đèn dựng thẳng thành lưới riêng, không qua gan.
const luoiRieng = (f, goc) => { const ds = []; goc.traverse((o) => { if (!o.isMesh) return; const u = o.material.uniforms; const loai = o.material.transparent ? 'Glass' : u.vanh ? 'Lamp' : u.mau && !u.net ? 'HelmetLining' : null; if (!loai) return; const p = o.geometry.attributes; ds.push({ khop: o.parent.name, loai, lat: o.material.side === T.BackSide, mau: u.mau?.value.toArray() ?? null, pos: f.so(p.position.array.map((v, i) => v + o.position.toArray()[i % 3])), nor: f.so(p.normal.array), ix: f.so(o.geometry.index.array) }); }); return ds; };

// ---- Chuyển động: chạy đúng vòng vẽ của index.mjs, người quay mặt về +Z, đứng tại chỗ ----
const lam = ({ nga = {}, v = 0, them = {} }) => ({ x: 0, z: 0, faceX: 0, faceZ: -1, vx: 0, vz: -v, ...nga, ...them });
function dien(id, bo, c) {
  const m = dungModel(boDo(null), id, bo, () => null);
  const cam = m.khop.goc;
  if (bo === 'ngoai') dungVuKhi(boDo(null), m);
  const [nguoi, tay3d, buoc] = [lam(c), c.sung ? createCam() : null, bo === 'tram' ? createBuoc() : null];
  let cu = null;
  let t = 0;
  const ghi = Object.values(m.khop).map((o) => o.name);
  const tim = Object.fromEntries(Object.values(m.khop).map((o) => [o.name, o]));
  const khung = (dt) => {
    t += dt;
    nguoi.x += nguoi.vx * dt; nguoi.z += nguoi.vz * dt;
    const viec = c.viec ? c.viec(t - (c.cho ?? 3)) : {};
    cu = tronDang(cu, dangCua(nguoi, t, { dung: bo === 'tram', yen: false, tay: c.tay ?? 0, haiTay: c.haiTay ?? false, viec, id }), dt);
    let d = congXung(cu, nguoi, viec, t);
    if (buoc) { d = buoc.dat({ ...d }, nguoi, m, dt, { id, so: SO, tay: c.tay ?? 0, yen: false }); for (const q of ['hongP', 'hongT', 'goiP', 'goiT']) cu[q] = d[q]; }
    const o = c.sung && { ma: c.sung, bac: 1, dung: !!c.dung, ban: false, giat: 0, goc: 0, trai: true, ep: 0, quay: 0 };
    if (o) d = tay3d.truoc(d, o, dt);
    datDang(m, d);
    return o ? tay3d.sau(m, d, o) : null;
  };
  const cho = Math.round((c.cho ?? 3) * 60);
  for (let i = 0; i < cho; i++) khung(1 / 60);
  // Vòng lặp: đi và chạy thì đúng một bước đôi, còn lại trộn 0,8 giây đuôi vào đầu cho nối liền.
  const dai = c.v && bo === 'tram' ? saiCua(id, c.v, SO) / c.v : c.dai;
  const n = Math.max(2, Math.round(dai * FPS));
  const tron = c.lien === false ? 0 : c.v && bo === 'tram' ? 4 : Math.round(0.8 * FPS);
  const kho = [];
  const kiem = [];
  for (let i = 0; i < n + tron + 1; i++) {
    if (i) for (let j = 0; j < 4; j++) khung(dai / n / 4); // nhịp nhỏ để phần làm mượt chạy như trong game
    const g = c.sung ? m.sung[c.sung] : null;
    cam.updateMatrixWorld(true);
    kho.push(Object.fromEntries([...ghi.map((q) => [q, [...tim[q].position.toArray(), ...tim[q].quaternion.toArray()]]), ...(g ? [['toolSocket', [...g.position.toArray(), ...g.quaternion.toArray()]]] : [])]));
    if (i >= tron && i <= n - 1 && i % 7 === 0) kiem.push({ khung: i, the: Object.fromEntries([...ghi.map((q) => [q, tim[q].matrixWorld.toArray()]), ...(g ? [['toolSocket', g.matrixWorld.toArray()]] : [])]) });
  }
  const pha = (a, b, k) => { const q = new T.Quaternion().fromArray(a, 3).slerp(new T.Quaternion().fromArray(b, 3), k); return [...[0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * k), ...q.toArray()]; };
  const key = kho.slice(0, n).map((f, i) => (i < tron ? Object.fromEntries(Object.keys(f).map((q) => [q, pha(kho[n + i][q], f[q], i / tron)])) : f));
  key.push(c.lien === false ? kho[n] : key[0]);
  return { giay: dai, n, key, kiem };
}

const cam = (ma, dung) => ({ dai: dung && /604|605|606|401/.test(ma) ? 2 : 4, sung: ma, dung, tay: 1, haiTay: ma === 'TOL-604', viec: () => (dung && ma === 'TOL-604' ? { khoan: 'khoan' } : dung && /605|606/.test(ma) ? { khoan: 'cat' } : dung && ma === 'TOL-401' ? { giu: 'node' } : {}) });
const TOL = Object.keys(VU_KHI);
const CLIP = {
  ngoai: (id) => ({
    Float: { dai: 6 }, FloatGesture: { dai: id === 'viet' ? 3.4 : 2.4, lien: false, viec: (t) => ({ dung: 5 + Math.max(0, t) - 1e-6 }) },
    Fly: { dai: 4, v: 4.8 }, Dash: { dai: 1, v: 9, them: { dashing: true } }, Brake: { dai: 2, v: 3, them: { mode: 'braking' } },
    Tow: { dai: 3, v: 2, viec: () => ({ keo: true }) }, Interact: { dai: 3, viec: () => ({ giu: 'crate' }) },
    Stunned: { dai: 2, them: { mode: 'stunned' } }, Suffocate: { dai: 3, them: { mode: 'suffocating' } },
    ...Object.fromEntries(TOL.flatMap((ma) => [[`Hold_${ma}`, cam(ma, false)], [`Use_${ma}`, cam(ma, true)]])),
  }),
  tram: (id) => ({ Stand: { dai: id === 'niamh' ? 10 : 6 }, Walk: { v: SO.di }, Run: { v: SO.toc }, PortRun: { v: s('PortMoveSpeed') }, CarryStand: { dai: 4, tay: 1, haiTay: true }, CarryWalk: { v: SO.di, tay: 1, haiTay: true } }),
};

for (const id of Object.keys(NGUOI)) for (const bo of ['ngoai', 'tram']) {
  const ten = `${id}-${bo}`;
  if (chon.length && !chon.includes(ten)) continue;
  const [f, luoi] = [tep(ten), []];
  const m = dungModel(boDo(ghiManh(f, luoi)), id, bo, () => null);
  datDang(m, DANG_THANG);
  const nut = cay(m.khop.goc);
  if (bo === 'ngoai') nut.push({ ten: 'toolSocket', cha: 'goc', t: [0, 0, 0], r: [0, 0, 0, 1], s: Array(3).fill(1 / m.cao) });
  const clip = Object.entries(CLIP[bo](id)).map(([q, c]) => { const r = dien(id, bo, c); return { ten: q, giay: r.giay, n: r.n, lien: c.lien !== false, toc: c.v ?? 0, key: Object.fromEntries(Object.keys(r.key[0]).map((o) => [o, f.so(r.key.flatMap((x) => x[o]))])), kiem: r.kiem }; });
  f.ghi({ ten, cao: m.cao, caoMan: NGUOI[id].cao, long: { P: m.long.P.toArray(), T: m.long.T.toArray() }, voi: m.voi, nut, luoi, rieng: luoiRieng(f, m.khop.goc), clip });
  console.log(ten, luoi.length, 'mảnh', clip.length, 'clip');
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
