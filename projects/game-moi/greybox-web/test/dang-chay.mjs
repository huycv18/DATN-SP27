// GD-168: đo góc khớp đi và chạy trên bộ xương, đúng cách đo ở ho-so-nhan-vat.md 7.4 (mô phỏng 60 khung mỗi giây).
import * as T from '../thu-vien/three.module.js';
import { taoDoNghe } from '../src/nhan-vat/khoi.mjs';
import { dangCua, tronDang } from '../src/nhan-vat/dang.mjs';
import { dungNguoiDa } from '../src/nhan-vat/dung-da.mjs';
import { createDongTac } from '../src/nhan-vat/dong-tac.mjs';

const k = taoDoNghe(T);
const SO = { nhipDi: 1.6, nhip: 2, cham: 0.5, di: 1.4, toc: 2.3 };
const DO = 180 / Math.PI;
export const TOC = [1.4, 2.3, 4.75];
const NGUOI_DA = {};

/** Một chuỗi khung đã đều của người id chạy thẳng theo +x ở v u/s. */
export function quay(id, v, giay = 6) {
  const m = NGUOI_DA[id] ??= dungNguoiDa(k, id, 'tram', () => k.chatVe(null));
  const dong = createDongTac(T);
  const pl = { x: 0, z: 0, vx: 0, vz: 0, faceX: 1, faceZ: 0, nhinX: 1, nhinZ: 0 };
  const cho = (t) => m.xuong[t].getWorldPosition(new T.Vector3()).add(new T.Vector3(pl.x, 0, 0));
  const huong = (t, x, y, z) => new T.Vector3(x, y, z).applyQuaternion(m.xuong[t].getWorldQuaternion(new T.Quaternion()));
  const ra = [];
  let d = null;
  for (let i = 0; i < giay * 60; i++) {
    pl.vx += Math.min(v - pl.vx, 16.7 / 60);
    pl.x += pl.vx / 60;
    d = tronDang(d, dangCua(pl, i / 60, { dung: true, id }), 1 / 60);
    dong.dat(m, { ...d }, pl, 1 / 60, { id, so: SO });
    m.goc.updateMatrixWorld(true);
    const o = { pha: dong.pha, tru: { ...dong.tru } };
    for (const b of ['P', 'T']) {
      const [h, g, c] = [cho(`dui${b}`), cho(`ongChan${b}`), cho(`banChan${b}`)];
      const [K, O] = [g.clone().sub(h), c.clone().sub(g)];
      const mui = huong(`banChan${b}`, 0, 0, 1);
      const ong = Math.atan2(O.x, -O.y) * DO;
      o[b] = { dui: Math.atan2(K.x, -K.y) * DO, goi: K.angleTo(O) * DO, coChan: Math.asin(Math.max(-1, Math.min(1, mui.y))) * DO - ong, muiChan: cho(`muiChan${b}`) };
      const [vai, khuyu] = [cho(`canhTay${b}`), cho(`cangTay${b}`)];
      o[b].vai = Math.atan2(khuyu.x - vai.x, vai.y - khuyu.y) * DO;
      o[b].khuyu = -m.xuong[`cangTay${b}`].rotation.x * DO;
      o[b].coTay = -m.xuong[`banTay${b}`].rotation.x * DO;
    }
    const truc = huong('song3', 0, 1, 0);
    Object.assign(o, { chui: Math.atan2(truc.x, truc.y) * DO, dau: cho('dau').y, hong: cho('hong').y });
    ra.push(o);
  }
  return ra.slice(150);
}

const tb = (ds) => ds.reduce((a, b) => a + b, 0) / ds.length;
const bien = (ds) => Math.max(...ds) - Math.min(...ds);
/** Giây mà tín hiệu s đạt đỉnh sau mỗi đỉnh của g, lấy đỉnh bằng parabol qua ba khung. */
function tre(g, s) {
  const dinh = (ds) => {
    const lech = [];
    const giua = (Math.max(...ds) + Math.min(...ds)) / 2;
    for (let i = 0; i < ds.length;) {
      if (ds[i] <= giua) { i++; continue; }
      let j = i; let to = i;
      for (; j < ds.length && ds[j] > giua; j++) if (ds[j] > ds[to]) to = j;
      if (i > 0 && j < ds.length) { const [a, b, c] = [ds[to - 1], ds[to], ds[to + 1]]; lech.push(to + (a - c) / (2 * (a - 2 * b + c) || 1)); }
      i = j;
    }
    return lech;
  };
  const [a, b] = [dinh(g), dinh(s)];
  const vong = tb(a.slice(1).map((x, i) => x - a[i]));
  return tb(a.map((x) => { const y = b.map((q) => q - x).reduce((m, q) => (Math.abs(q) < Math.abs(m) ? q : m), Infinity); return y > vong / 2 ? y - vong : y; })) / 60;
}

/** Số của một người ở một tốc độ, tên đúng theo hàng của bảng. */
export function doDang(id, v) {
  const ra = quay(id, v);
  const buoc = { cham: [], lun: [], dap: [], dua: [] };
  for (const b of ['P', 'T']) {
    let dau = -1;
    for (let i = 1; i < ra.length; i++) {
      if (ra[i].tru[b] !== ra[i - 1].tru[b]) {
        if (dau >= 0) { const doan = ra.slice(dau, i).map((o) => o[b]); if (ra[i - 1].tru[b]) { buoc.cham.push(doan[0]); buoc.lun.push(Math.max(...doan.map((q) => q.goi))); buoc.dap.push(doan.at(-1)); } else buoc.dua.push({ goi: Math.max(...doan.map((q) => q.goi)), dui: Math.max(...doan.map((q) => q.dui)) }); }
        dau = i;
      }
    }
  }
  const lay = (ds, t) => tb(ds.map((q) => q[t]));
  const tay = ['P', 'T'].map((b) => ({ khuyu: ra.map((o) => o[b].khuyu), vai: ra.map((o) => o[b].vai), coTay: ra.map((o) => o[b].coTay) }));
  return {
    chamDui: lay(buoc.cham, 'dui'), chamGoi: lay(buoc.cham, 'goi'), chamCo: lay(buoc.cham, 'coChan'),
    lunGoi: tb(buoc.lun),
    dapDui: lay(buoc.dap, 'dui'), dapGoi: lay(buoc.dap, 'goi'), dapCo: lay(buoc.dap, 'coChan'),
    duaGoi: lay(buoc.dua, 'goi'), duaDui: lay(buoc.dua, 'dui'),
    khuyu: tb(tay.flatMap((q) => q.khuyu)), chui: tb(ra.map((o) => o.chui)),
    bay: (100 * ra.filter((o) => !o.tru.P && !o.tru.T).length) / ra.length,
    treKhuyu: tb(tay.map((q) => tre(q.vai, q.khuyu))), treCoTay: tb(tay.map((q) => tre(q.khuyu, q.coTay))),
    doiKhuyu: tb(tay.map((q) => bien(q.khuyu))),
    dauHong: bien(ra.map((o) => o.dau)) / bien(ra.map((o) => o.hong)),
    truot: Math.max(...['P', 'T'].map((b) => { let xa = 0; let dau = null; for (const o of ra) { if (!o.tru[b]) { dau = null; continue; } dau ??= o[b].muiChan; xa = Math.max(xa, Math.hypot(o[b].muiChan.x - dau.x, o[b].muiChan.z - dau.z)); } return xa; })),
    lunSan: Math.min(...ra.flatMap((o) => [o.P.muiChan.y, o.T.muiChan.y])),
    nhip: ra.filter((o, i) => i && o.pha < ra[i - 1].pha - 0.5).length / (ra.length / 60),
  };
}

// Bảng 7.4: mỗi hàng là [Việt, Niamh, Jonas, Mei], mỗi ô là [thấp, cao]. Đi 1,4, chạy nhẹ 2,3, chạy ở Cảng 4,75.
export const ID = ['viet', 'niamh', 'jonas', 'mei'];
const hang = (chuoi) => chuoi.split('|').map((o) => o.trim().split(' ').map(Number));
const theoToc = (bang) => Object.fromEntries(Object.entries(bang).map(([t, c]) => [t, hang(c)]));
const TRE = { treKhuyu: '.030 .045|.030 .040|.040 .050|.030 .035', treCoTay: '.030 .045|.030 .040|.040 .050|.030 .035', dauHong: '.4 .6|.4 .6|.45 .65|.5 .7' };
export const BANG = [
  theoToc({ chamDui: '25 36|20 30|25 36|20 30', chamGoi: '3 15|3 12|5 18|3 12', chamCo: '-5 8|-5 5|-5 8|-5 5', lunGoi: '12 25|10 20|18 30|12 25', dapDui: '-55 -30|-35 -15|-55 -30|-35 -10', dapGoi: '25 45|30 45|20 40|30 45', dapCo: '-25 -8|-25 -10|-18 -5|-28 -12',
    duaGoi: '55 70|55 68|50 65|62 75', duaDui: '26 38|22 32|25 36|25 36', khuyu: '30 45|25 40|30 50|35 50', chui: '1 4|1 4|0 3|2 5', bay: '0 0|0 0|0 0|0 3', doiKhuyu: '10 20|8 18|8 16|15 28', ...TRE }),
  theoToc({ chamDui: '22 35|20 32|22 34|18 30', chamGoi: '12 25|12 22|15 28|12 25', chamCo: '0 15|0 12|0 12|-5 10', lunGoi: '35 50|32 45|40 55|35 50', dapDui: '-45 -20|-30 -10|-48 -20|-28 -8', dapGoi: '15 35|15 30|18 38|15 30', dapCo: '-30 -12|-30 -15|-22 -8|-35 -18',
    duaGoi: '80 100|80 95|70 90|85 105', duaDui: '30 45|28 40|25 38|35 48', khuyu: '80 95|75 90|70 88|90 105', chui: '5 9|4 8|4 8|7 11', bay: '25 40|22 32|15 35|18 30', doiKhuyu: '18 32|15 28|12 25|22 38', ...TRE }),
  theoToc({ chamDui: '25 40|22 35|25 38|20 34', chamGoi: '15 30|15 28|18 32|15 30', chamCo: '-5 15|-5 12|-5 12|-10 10', lunGoi: '35 52|32 48|40 55|35 52', dapDui: '-50 -20|-35 -12|-52 -22|-32 -10', dapGoi: '15 35|15 30|18 38|15 30', dapCo: '-35 -15|-35 -18|-25 -10|-40 -20',
    duaGoi: '95 115|95 110|85 105|100 120', duaDui: '45 60|40 55|38 52|48 62', khuyu: '85 105|80 100|75 95|95 112', chui: '9 15|8 13|7 12|10 16', bay: '45 65|45 60|40 58|42 58', doiKhuyu: '18 32|15 28|12 25|22 38', ...TRE }),
];
