// Động tác Scrapmaw 3D pha 2 (GD-169): rình, cú hãm, cú đâm vách, ngồi lộ lõi, khép vỏ, đâm càng, quét đuôi, chết. Chỉ tính dáng, không đụng mô phỏng. Số ở bang-dong-tac-2.mjs.
// Trục thân: x về phía càng C1, y lên, z về sau. Điểm trong bảng là [dọc, ngang, cao] với dọc = -z, ngang = x.
import { RAD, GOC2, CHO_THAN, dungDang2, kep, mem, goc, tron } from './so.mjs';
import { theoMoc, mucChop, HUONG_CAM } from './dong-tac.mjs';
import { YEN2, BAO2, DANH2, CUOI2, THAN2, LAO2, HAM2, CHAN2, LO, KHEP, DAM2, ROI, CHET, XAC } from './bang-dong-tac-2.mjs';

const TEN = ['C1', 'C2', 'C3'];
const TAU = Math.PI * 2;
const [CAM_X, CAM_Z] = [Math.cos(HUONG_CAM), Math.sin(HUONG_CAM)];
const tru3 = (a, b) => a.map((v, i) => v - b[i]);
const cong3 = (a, b, k = 1) => a.map((v, i) => v + b[i] * k);
const dai3 = (v) => Math.hypot(v[0], v[1], v[2]);
const don = (v) => { const l = dai3(v) || 1; return v.map((q) => q / l); };
const cheo = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const cham3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const quanhY = ([x, y, z], a) => [x * Math.cos(a) - z * Math.sin(a), y, z * Math.cos(a) + x * Math.sin(a)]; // a dương: mũi (-z) ngả về phía C1 (+x)
const vaoThan = ([d, n, c]) => [n, c, -d];

/** Giây của bảng. Báo dài hơn bảng thì đoạn đầu giãn, đoạn cuối giữ nhịp. */
export function gioBang2({ name, phase, t, telegraph }) {
  const [bao, cuoi] = [BAO2[name], CUOI2[name]];
  if (phase !== 'telegraph') return bao + (phase === 'recover' ? DANH2[name] ?? 0 : 0) + t;
  const dai = telegraph ?? bao;
  return t < dai - cuoi ? (t * (bao - cuoi)) / Math.max(0.01, dai - cuoi) : bao - (dai - t);
}

// ---- Thân ----
/** Áp bộ số P lên dáng gốc, trả mốc thân, đầu và ba vai. duoi: góc lệch ngang đã trễ của bốn đốt đuôi, độ. */
export function thanTheo(P, mo, duoi = [P.ngang, P.ngang, P.ngang, P.ngang]) {
  const [A, B] = GOC2;
  const m0 = A.than.map((q, i) => tron(q, B.than[i], mo));
  const dau0 = tron(A.dau, B.dau, mo);
  const goc4 = m0[4];
  const ngua0 = A.ngua + (B.ngua - A.ngua) * mo;
  const bien = (p, w, dauW) => { // w: phần ngửa và vặn, dauW: phần vươn đầu
    let q = [p[0], p[1], goc4[2] + (p[2] - goc4[2]) * P.co];
    const a = P.ngua * RAD * w;
    const [dy, dz] = [q[1] - goc4[1], q[2] - goc4[2]];
    q = [q[0], goc4[1] + dy * Math.cos(a) - dz * Math.sin(a), goc4[2] + dz * Math.cos(a) + dy * Math.sin(a) - P.rut * dauW];
    const v = quanhY([q[0] - goc4[0], 0, q[2] - goc4[2]], P.van * RAD * w);
    return [goc4[0] + v[0], q[1], goc4[2] + v[2]];
  };
  const CONG = [0, 0, 0, 0.25, 0.45, 0.3, -0.1, -0.35, -0.25];
  const m = m0.map((q, i) => (i < 4 ? null : [...bien(q, [0, 0.3, 0.65, 1, 1][i - 4], [0, 0, 0.3, 0.75, 1][i - 4]), q[3] * P.co ** -0.45]));
  for (let i = 4; i < 9; i++) m[i][0] += P.s * CONG[i];
  const dau = bien(dau0, 1, 1);
  dau[0] += P.s * CONG[8];
  // Đuôi: từng đốt nối tiếp từ hông, lệch dồn dần ra chót.
  for (let i = 3; i >= 0; i--) {
    const v = tru3(m0[i], m0[i + 1]).slice(0, 3);
    const l = dai3(v);
    let h = don(tron(don(v), don([0, i > 1 ? -0.2 : 0.02, 1]), P.thang));
    const n = (P.nang * RAD * [1, 0.9, 0.7, 0.4][i]);
    const xa = Math.hypot(h[0], h[2]);
    h = [h[0] * Math.cos(n) - (h[0] / (xa || 1)) * h[1] * Math.sin(n), h[1] * Math.cos(n) + xa * Math.sin(n), h[2] * Math.cos(n) - (h[2] / (xa || 1)) * h[1] * Math.sin(n)];
    h = quanhY(h, -duoi[i] * RAD * [1.55, 1.25, 0.8, 0.4][i]); // cong dồn ra chót
    m[i] = [...cong3(m[i + 1].slice(0, 3), h, l * (1 + 0.12 * P.thang)), m0[i][3]];
  }
  // Cả con: lăn, hạ, xê, không lún sàn.
  const [cl, sl] = [Math.cos(P.lan * RAD), Math.sin(P.lan * RAD)];
  const truc = 1.1;
  const ca = (p) => { const dy = p[1] - truc; return [p[0] * cl + dy * sl, truc + dy * cl - p[0] * sl - P.ha, p[2] - P.toi]; };
  const than = m.map((q) => { const p = ca(q); return [p[0], Math.max(p[1], q[3] * P.phong * 0.94), p[2], q[3]]; });
  const d = ca(dau);
  d[1] = Math.max(d[1], 1.0);
  const vai = Object.fromEntries(TEN.map((t) => [t, ca(bien(tron(A.cang[t][0], B.cang[t][0], mo).slice(0, 3), 0.3, 0))]));
  return { ben: [cl, -sl, 0], m: than, dau: d, ngua: ngua0 + (P.ngua + P.dau) * RAD, vai };
}

// ---- Càng ----
const GOC_TAY = Object.fromEntries(TEN.map((ten) => {
  const k = GOC2[0].cang[ten];
  const mong = tru3(k[4].slice(0, 3), k[3].slice(0, 3));
  const day = tru3(k[3].slice(0, 3), k[0].slice(0, 3));
  const x = don(day);
  const y = don(cong3([0, 1, 0], x, -x[1]));
  const z = cheo(x, y);
  const lech = [1, 2].map((i) => { const v = tru3(k[i].slice(0, 3), k[0].slice(0, 3)); return [cham3(v, x) / dai3(day), cham3(v, y), cham3(v, z)]; });
  const dai = [1, 2, 3].reduce((s, i) => s + dai3(tru3(k[i], k[i - 1])), 0);
  return [ten, { mong: dai3(mong), huong: don(mong), chuan: dai3(day), dai, lech, r: k.map((q) => q[3]) }];
}));
export const DAI_TAY = Object.fromEntries(TEN.map((t) => [t, GOC_TAY[t].dai + GOC_TAY[t].mong]));

/** Tay từ vai S tới mũi móng M (trục thân), móng chĩa theo huong. Khuỷu tự cong theo chiều dài tay còn thừa. Trả năm mốc như GOC2.cang. */
export function tayTheo(ten, S, M, huong) {
  const o = GOC_TAY[ten];
  const W = cong3(M, huong, -o.mong);
  const day = tru3(W, S);
  const c = dai3(day);
  const x = don(day);
  const y = don(cong3([0, 1, 0], x, -x[1]));
  const z = cheo(x, y);
  const cong2 = kep(Math.sqrt(Math.max(0.01, o.dai ** 2 - c * c) / Math.max(0.05, o.dai ** 2 - o.chuan ** 2)), 0.12, 1.7);
  const gian = c > o.dai ? Math.sqrt(o.dai / c) : 1; // kéo dài quá thì thon lại
  const k = o.lech.map(([d, a, b], i) => [...cong3(cong3(cong3(S, day, d), y, a * cong2), z, b * cong2), o.r[i + 1] * gian]);
  return [[...S, o.r[0]], ...k, [...W, o.r[3] * Math.max(0.8, gian)], [...M, o.r[4]]];
}

// ---- Máy chính ----
export function createDongTac2() {
  let P = { ...YEN2 };
  let [mo, vo, huong] = [0, 0, null];
  let duoi = [0, 0, 0, 0];
  const chan = Object.fromEntries(TEN.map((t) => [t, null])); // { p: [x, cao, z] cảnh, kieu: 'tua' | 'buoc' | 'do', ... }
  let truoc = null; // khung trước { x, z }
  let toc = [0, 0];
  let quay = 0; // radian mỗi giây
  let lo = null; // lúc húc { x, z, g, luc }
  let khep = null; // { luc, mo, vo, ran }
  let doiCu = [0, 0]; // thân lệch khỏi chỗ của mô phỏng ở khung trước, u
  let phaLoi = 0; // nhịp nháy của lõi, 0 tới 1
  let chet = null; // { luc, mo, vo, g }
  let nacCu = 0;
  let mauCu = null;
  let [chop, giat] = [-9, 0];
  let donCu = null; // { name, luc, dung }
  let hamLuc = null; // cú hãm vừa dừng: { luc, vach: { C1, C2 } | null }
  let cham = [];
  let vet = null; // đường nứt sàn { x, z, goc, tu, den, luc }
  let soBuoc = 0;

  const veCanh = (l, b, g) => { const [c, s] = [Math.cos(g), Math.sin(g)]; return [b.x + l[0] * c - l[2] * s, l[1], b.z + l[0] * s + l[2] * c]; };
  const veThan = (w, b, g) => { const [c, s] = [Math.cos(g), Math.sin(g)]; const [x, z] = [w[0] - b.x, w[2] - b.z]; return [x * c + z * s, w[1], z * c - x * s]; };

  /** vach: { x, z } chỗ vừa húc (sự kiện boss:vach), chỉ cần ở khung lõi bắt đầu lộ. roi: giây của cảnh rời tổ, null là không. */
  function capNhat({ boss, don: don_, faceDeg, mauThan = null, player, D, time, dt, giam = false, vach = null, roi = null, giuDo = false, dangQuay = false, pha = boss.state }) {
    const muc = giam ? 0 : 1;
    const tamThan = { x: boss.x, z: boss.z };
    if (truoc && Math.hypot(boss.x - truoc.x, boss.z - truoc.z) > 2) { truoc = null; toc = [0, 0]; }
    if (truoc && dt > 1e-6) { const k = 1 - Math.exp(-dt / 0.05); toc = toc.map((v, i) => v + ((i ? boss.z - truoc.z : boss.x - truoc.x) / dt - v) * k); }
    if (dt > 1e-6 || !truoc) truoc = { ...tamThan };

    // ---- Mốc sự kiện ----
    const dang = pha === 'dead' ? null : don_ && BAO2[don_.name] ? don_ : null;
    if (mauThan !== null && mauCu !== null && mauThan < mauCu - 1e-9 && time - chop > 0.33) { giat = time - chop < 1 ? giat * 0.6 : 1; chop = time; }
    if (mauThan !== null) mauCu = mauThan;
    if (boss.exposed && !lo) { const g0 = huong ?? faceDeg * RAD; lo = { ...tamThan, g0, g: vach ? Math.atan2(vach.z - boss.z, vach.x - boss.x) : g0, luc: time }; khep = null; hamLuc = null; }
    if (!boss.exposed && lo && pha !== 'dead') { khep = { luc: time, mo, vo, ran: (boss.cracks ?? 0) > nacCu }; lo = null; }
    if (pha === 'dead' && !chet) { chet = { luc: time, mo, vo, g: huong ?? faceDeg * RAD, doi: doiCu, giu: 0, buoc: null }; lo = null; for (const t of TEN) if (chan[t]) chan[t].kieu = chan[t].kieu === 'tua' ? 'tua' : 'do'; }
    if (pha !== 'dead') { nacCu = boss.cracks ?? 0; chet = null; }
    if (khep && time - khep.luc > 0.6) khep = null;
    if (dang && dang.name.startsWith('scrapmaw_charge') && donCu?.phase === 'active' && dang.phase === 'recover') hamLuc = { luc: time, dai: dang.name !== 'scrapmaw_charge_long' }, TEN.forEach((t) => { if (chan[t]) chan[t].chong = false; }); // cú đâm vách mà trúng người thì cũng hãm lại như vậy
    if (hamLuc && time - hamLuc.luc > (hamLuc.dai ? 1 : 0.7)) hamLuc = null;
    if (dang?.phase === 'telegraph' && donCu?.phase !== 'telegraph') hamLuc = null;
    donCu = dang && { name: dang.name, phase: dang.phase };

    // ---- Bộ số thân ----
    const T = dang ? gioBang2(dang) : 0;
    let dich = { ...YEN2 };
    let tau = 0.07;
    let xoay = 0;
    let moc = [mo, vo];
    let gDich = faceDeg * RAD;
    let nhin = null; // miệng nhìn, null là theo thân
    let doi = [0, 0];
    let vanHuc = null;
    const dangLao = dang?.phase === 'active' && LAO2[dang.name];
    if (dangLao && dang.name === 'scrapmaw_charge_wall') { const f = dang.dirDeg * RAD; dangLao.toi = Math.min(D(f), denTru(boss, Math.cos(f), Math.sin(f))) < 4.5 ? -0.45 : -0.6; } // sắp húc thì hình nhích lên cho trán vừa sát vách
    if (roi !== null) { // vươn, gầm, hạ sau khi đáp
      for (const [k, ds] of Object.entries(ROI.dung)) dich[k] = theoMoc(ds, roi);
      tau = 0.03;
    } else if (dangLao) { dich = { ...dich, ...LAO2[dang.name] }; tau = 0.05; gDich = dang.dirDeg * RAD; }
    else if (dang) {
      gDich = dang.dirDeg * RAD;
      if (dang.phase === 'telegraph' || !dang.name.startsWith('scrapmaw_charge')) for (const [k, ds] of Object.entries(THAN2[dang.name])) { if (k === 'xoay') xoay = theoMoc(ds, T) * RAD; else dich[k] = theoMoc(ds, T); }
      tau = T < 0.25 ? 0.1 : T > BAO2[dang.name] - 0.12 && T < BAO2[dang.name] + 0.4 ? 0.03 : 0.05;
    }
    if (hamLuc) {
      const h = time - hamLuc.luc;
      for (const k of ['toi', 'co', 'ha', 'dau', 'ngang', 'thang', 'ham', 'rang']) dich[k] = theoMoc(HAM2[k], h);
      if (hamLuc.dai && h > 0.3) dich.van = muc * HAM2.lac * Math.sin((h - 0.3) * 14) * (1 - mem((h - 0.6) / 0.4));
      if (h > 0.2 && player) gDich = Math.atan2(player.z - boss.z, player.x - boss.x);
      tau = 0.03;
    }
    if (lo) {
      const h = time - lo.luc;
      const con = boss.exposedTime ?? 9;
      const tinh = mem((LO.tinh - con) / 0.35);
      const m1 = h < LO.khung ? 0 : h < LO.ngoi ? LO.qua * mem((h - LO.khung) / (LO.ngoi - LO.khung)) : LO.qua + (1 - LO.qua) * mem((h - LO.ngoi) / (LO.het - LO.ngoi));
      moc = [m1 * (1 - tinh), mem((h - LO.vo[0]) / (LO.vo[1] - LO.vo[0])) * (1 - 0.5 * mem((LO.tinh - con) / LO.tinh)) + (con < LO.tinh ? 0.04 * muc * Math.sin(time * 60) : 0)];
      const nguc = HUONG_CAM + kep(goc(lo.g - HUONG_CAM), -LO.ngucCam * RAD, LO.ngucCam * RAD);
      const ngoat = goc(lo.g - lo.g0);
      const gHuc = lo.g0 + ngoat * mem(h / 0.16); // đầu ngoặt ngay, hông và đuôi theo sau
      vanHuc = (ngoat / RAD) * Math.min(1, h / 0.04) * (1 - mem(h / 0.16));
      huong = gHuc + goc(nguc - lo.g) * mem((h - LO.khung) / 0.27); // lao xiên thì trán ngoặt vuông góc với vách rồi cả con văng xoay cho ngực về camera
      gDich = huong;
      const lui = 1 - mem((h - 0.05) / 0.29); // mô phỏng dội ngay từ giây 0, hình còn dán trán vào vách một nhịp
      doi = [(lo.x - boss.x) * lui, (lo.z - boss.z) * lui];
      dich.co = theoMoc([[0, 0.85], [LO.khung, 0.85], [0.22, 1]], h);
      dich.toi = theoMoc([[0, -0.45], [0.05, 0.16], [0.12, 0.16], [0.34, 0]], h); // thân dồn lại mà trán vẫn tựa vách
      dich.thang = theoMoc([[0, 1], [0.1, 0.9], [0.4, 0]], h);
      dich.nang = theoMoc([[0, 0], [0.1, 22], [0.4, 0]], h);
      dich.ha = 0.12 * (1 - moc[0]) - LO.cao * Math.sin(Math.PI * kep((h - LO.khung) / 0.26));
      dich.dau = theoMoc([[0, -14], [LO.khung, -14], [0.24, 26], [0.45, -16], [0.6, 0]], h);
      dich.ham = theoMoc([[0, 0.8], [0.2, 1.25], [0.6, 1]], h);
      dich.rang = theoMoc([[0, -10], [0.2, 30], [0.7, 0]], h);
      const choang = muc * mem((h - 0.55) / 0.3) * (1 - tinh);
      const a = (time * TAU) / LO.dao.nhip;
      dich.lan = LO.dao.do * choang * Math.sin(a); dich.ngua = LO.dao.do * choang * Math.cos(a);
      dich.dau += LO.dao.dau * 0.5 * choang * Math.sin(a / 2 + 0.8);
      nhin = huong + LO.dao.dau * RAD * choang * Math.sin(a - 0.9);
      tau = 0.02;
    } else if (khep) {
      const h = time - khep.luc;
      moc = [khep.mo * (1 - mem(h / KHEP.sap)), khep.vo * (1 - mem((h - KHEP.vo[0]) / (KHEP.vo[1] - KHEP.vo[0])))];
      if (khep.ran && h < 0.35) { dich.ham = theoMoc(KHEP.ham, h); dich.ngua += theoMoc(KHEP.ngua, h); }
    } else if (pha !== 'dead') moc = [mo * Math.exp(-dt / 0.08), vo * Math.exp(-dt / 0.05)];
    let tC = 0;
    if (chet) {
      const { tu, dai, lac, nhip } = CHET.giu;
      const cho = Math.min(dai - chet.giu, time - chet.luc - tu); // giây phải khựng thêm ở khung này
      const dich2 = boss.xac ? [boss.xac.x - boss.x, boss.xac.z - boss.z] : [0, 0];
      const xa = Math.hypot(dich2[0] - chet.doi[0], dich2[1] - chet.doi[1]);
      chet.buoc ??= dangQuay && !giam && xa > CHET.buoc.gan ? 1 - CHET.buoc.gan / xa : 0; // phần quãng phải bước đi trước khi đổ, 0 là đổ tại chỗ
      if (!giam && cho > 0 && (giuDo || (dangQuay && chet.buoc && chet.giu < CHET.buoc.dai))) { chet.luc += cho; chet.giu += cho; }
      tC = Math.min(CHET.het, time - chet.luc);
      for (const k of ['ngua', 'dau', 'lan', 'ha', 'ham', 'rang', 'phong', 'thang', 'nang', 'ngang']) dich[k] = theoMoc(CHET[k], tC);
      dich.lan += lac * Math.sin(chet.giu * TAU * nhip) * (1 - theoMoc(CHET.xac, tC));
      if (chet.buoc && chet.giu < CHET.buoc.dai) dich.ha += CHET.buoc.nhun * Math.abs(Math.sin((chet.giu / CHET.buoc.dai) * TAU));
      const len = Math.max(chet.mo, mem((tC - 0.05) / 0.25)); // chưa ngồi xong thì ngồi nốt trong lúc ưỡn
      moc = [len, theoMoc(CHET.vo, tC) * Math.max(chet.vo, mem(tC / 0.2))];
      gDich = HUONG_CAM; // ngực rỗng quay về camera, xác luôn cùng một hướng nên chỗ nằm tính trước được (BOSS.xac)
      tau = 0.03;
    }
    if (!dang && !lo && !chet && roi === null && !hamLuc) { // rình: thở, đuôi vẽ hình số tám, thân nhấp nhô theo bước
      const buoc = TEN.find((t) => chan[t]?.kieu === 'buoc');
      if (buoc) { const u = kep(chan[buoc].t / chan[buoc].dai); dich.ha -= 0.08 * muc * Math.sin(Math.PI * u); dich.lan = muc * 4 * Math.sin(Math.PI * u) * (buoc === 'C1' ? 1 : -1); }
      dich.ngang += muc * 13 * Math.sin((time * TAU) / 2.4);
      dich.nang += muc * 6 * Math.sin((time * TAU * 2) / 2.4);
      dich.ham = 0.95 + 0.05 * muc * Math.sin((time * TAU) / 1.6);
      if ((boss.cracks ?? 0) >= 2) { dich.dau -= 5; dich.ha += 0.08; }
      if ((boss.cracks ?? 0) >= 3) dich.lan -= 5;
    }
    if (dangLao) { dich.ngang += muc * 14 * Math.sin(time * TAU * 4); }
    if (time - chop < 0.25 && lo) dich.toi -= 0.15 * giat * muc * (time - chop < 0.05 ? (time - chop) / 0.05 : 1 - (time - chop - 0.05) / 0.2);
    if (roi !== null && P.phong === 1 && roi < ROI.dap + 0.1) P = { ...dich }; // vừa đáp: vào thẳng dáng của cảnh rời tổ
    const kP = 1 - Math.exp(-dt / tau);
    for (const k of Object.keys(P)) if (k !== 'xoay') P[k] += (dich[k] - P[k]) * kP;
    if (vanHuc !== null) P.van = vanHuc;
    [mo, vo] = moc;

    // ---- Hướng ----
    if (huong === null) huong = gDich;
    const huongCu = huong;
    if (!lo) { const d = goc(gDich - huong); const b = d * (1 - Math.exp(-dt / (dang ? 0.075 : 0.1))); const tran = (dang || hamLuc || chet ? 720 : 240) * RAD * dt; huong += kep(b, -tran, tran); }
    if (dt > 1e-6) quay += (goc(huong - huongCu) / dt - quay) * (1 - Math.exp(-dt / 0.05));
    const mat = huong + xoay;
    const g = mat + Math.PI / 2;

    // Đuôi: đốt sau theo đốt trước, trễ chừng 0,06 giây mỗi đốt, thân quay thì văng ra ngoài vòng quay.
    const goiDuoi = P.ngang - (quay / RAD) * 0.05;
    const tre = dang?.name === 'scrapmaw_tail' && T > 0.9 && T < 1.3 ? 0.015 : 0.045;
    for (let i = 3, tr = goiDuoi; i >= 0; i--) { duoi[i] += (tr - duoi[i]) * (1 - Math.exp(-dt / tre)); tr = duoi[i]; }

    const than = thanTheo(P, mo, duoi);
    const phiaXac = boss.xac?.guong ? -1 : 1; // đầu xác đổ về bên C1 hay bên kia
    const tayXac = (t) => (phiaXac < 0 ? { C1: 'C2', C2: 'C1', C3: 'C3' }[t] : t);
    if (chet) { // đổ vào dáng xác
      const [w, wDau] = [theoMoc(CHET.xac, tC), theoMoc(CHET.dauGuc, tC)];
      const soi = ([x, y, z]) => [x * phiaXac, y, z];
      than.m = than.m.map((q, i) => { const k = i > 6 ? wDau : w; return [...tron(q.slice(0, 3), soi(XAC.than[i]), k), q[3]]; });
      than.dau = tron(than.dau, soi(XAC.dau), wDau);
      than.ngua += (XAC.ngua * RAD - than.ngua) * wDau;
      than.ben = don(tron(than.ben, XAC.ben.map((v2) => v2 * phiaXac), w));
      for (const t of TEN) than.vai[t] = tron(than.vai[t], soi(XAC.vai[tayXac(t)]), w);
    }
    const xacO = boss.xac ? [boss.xac.x - boss.x, boss.xac.z - boss.z] : [0, 0];
    const haiBuoc = (k) => (k < 0.5 ? mem(k * 2) / 2 : 0.5 + mem(k * 2 - 1) / 2);
    const daBuoc = chet ? kep(chet.giu / CHET.buoc.dai) : 0;
    if (chet) doi = tron(tron(chet.doi, xacO, chet.buoc * haiBuoc(daBuoc)), xacO, theoMoc(CHET.xac, tC)); // loạng choạng đi phần dôi rồi đổ vào chỗ đủ rộng, không chui vách
    doiCu = doi;
    const b0 = { x: boss.x + doi[0], z: boss.z + doi[1] };

    // ---- Chân ----
    const noiTua = (t) => veCanh(vaoThan([...CHAN2.tua[t], 0.03]), b0, g);
    const v = Math.hypot(...toc);
    const don3 = v > 0.4 ? [(toc[0] / v) * Math.min(CHAN2.buoc.don, v * 0.45), 0, (toc[1] / v) * Math.min(CHAN2.buoc.don, v * 0.45)] : [0, 0, 0];
    const lenh = {}; // t -> { k: 'di' } | { k: 'ghim' } | { k: 'do', l, tau } | { k: 'toi', w, dai }
    for (const t of TEN) lenh[t] = { k: 'di' };
    const nhanh = Math.abs(quay) > 2 || roi !== null;
    let tayRieng = null; // C1 lúc đâm càng
    const buongTay = (t) => { const l = CHET.tay[tayXac(t)].at(-1)[1]; return [l[0], l[1] * phiaXac, l[2]]; };
    if (chet) for (const t of TEN) { const ds = CHET.tay[t]; lenh[t] = { k: 'do', l: theoMoc([...ds.slice(0, -1), [ds.at(-1)[0], buongTay(t), 'm']], tC), tau: 0.05 }; }
    if (chet?.buoc && chet.giu > 0 && tC <= CHET.giu.tu + 0.02) ['C1', 'C2'].forEach((t, i) => { // mỗi lúc một móng bước, móng kia cắm yên
      const o = tron(chet.doi, xacO, chet.buoc * (i + 1) / 2);
      lenh[t] = Math.floor(daBuoc * 2) === i ? { k: 'toi', ngoi: true, dai: CHET.buoc.dai * 0.42, w: veCanh(vaoThan(CHET.buoc[t]), { x: boss.x + o[0], z: boss.z + o[1] }, g) } : { k: 'ghim' };
    });
    else if (lo) {
      const h = time - lo.luc;
      const con = boss.exposedTime ?? 9;
      for (const t of TEN) {
        const ngoi = GOC2[1].cang[t][4];
        const giatNgon = t === 'C2' ? 0 : 0.12 * muc * Math.max(0, Math.sin(time * TAU / 0.9 + (t === 'C1' ? 0 : 2))) ** 8;
        const l = [-ngoi[2], ngoi[0], Math.max(0.03, ngoi[1]) + giatNgon];
        lenh[t] = h < 0.2 ? { k: 'do', l: CHAN2.vang[t], tau: 0.05 } : { k: 'do', l, tau: 0.07 };
        if (t === 'C2' && h > LO.cam.C2 && con > LO.tinh) lenh[t] = chan[t]?.kieu === 'tua' && chan[t].ngoi ? { k: 'ghim' } : { k: 'toi', w: veCanh(vaoThan([l[0], l[1], 0.03]), b0, g), dai: 0.08, ngoi: true };
        if (t !== 'C2' && con < LO.cam[t]) lenh[t] = { k: 'di' };
        if (t === 'C2' && con <= LO.tinh) lenh[t] = { k: 'di' };
      }
    } else if (hamLuc) {
      const h = time - hamLuc.luc;
      if (h < 0.3) for (const t of ['C1', 'C2']) {
        if (!chan[t]?.chong) {
          const f = huong; const [c, s] = [Math.cos(f), Math.sin(f)];
          const xa = Math.min(D(f), denTru(boss, c, s));
          const [dd, n, cao] = CHAN2.chong[t];
          const tuVach = xa < 4.2;
          chan[t] = { ...(chan[t] ?? {}), kieu: 'tua', vach: tuVach, chong: true, p: tuVach ? [boss.x + c * xa - s * n, cao, boss.z + s * xa + c * n] : [boss.x + c * (dd - 0.4) - s * n * 1.6, 0.03, boss.z + s * (dd - 0.4) + c * n * 1.6] };
        }
        lenh[t] = { k: 'ghim' };
      } else for (const t of ['C1', 'C2']) if (chan[t]?.chong) { if (h < (t === 'C1' ? 0.3 : 0.44)) lenh[t] = { k: 'ghim' }; else { chan[t].vach = chan[t].chong = false; lenh[t] = { k: 'toi', w: noiTua(t), dai: 0.13 }; } } // C1 rời vách trước, C2 sau, C3 vẫn tựa
      if (h > 0.05 && h < 0.6) lenh.C3 = { k: 'ghim' };
      if (h > 0.44 && h < 0.6 && !chan.C1?.chong) lenh.C1 = { k: 'ghim' };
      if (h < 0.05 && chan.C3?.kieu !== 'tua') lenh.C3 = { k: 'toi', w: noiTua('C3'), dai: 0.05 };
    } else if (dang) {
      const F = dang.phase;
      if (dang.name.startsWith('scrapmaw_charge')) {
        const vach = dang.name === 'scrapmaw_charge_wall';
        if (F === 'telegraph') for (const t of TEN) lenh[t] = { k: T > BAO2[dang.name] - 0.3 ? 'ghim' : 'di' };
        if (F === 'active') {
          const c = Math.cos(dang.dirDeg * RAD); const s = Math.sin(dang.dirDeg * RAD);
          const xaVat = Math.min(D(dang.dirDeg * RAD), denTru(boss, c, s)) - 3.5;
          for (const t of TEN) lenh[t] = { k: 'do', l: vach ? CHAN2.ep[t] : xaVat < 1.7 && CHAN2.chong[t] ? CHAN2.chong[t] : dang.t > 0.18 ? [CHAN2.dang[t][0] - 1.4, CHAN2.dang[t][1] * 0.8, CHAN2.dang[t][2]] : CHAN2.dang[t], tau: vach ? 0.04 : xaVat < 1.7 ? 0.03 : 0.07 };
        }
      } else if (dang.name === 'scrapmaw_tail') {
        const c2 = [...CHAN2.tru, 0.03];
        lenh.C2 = T < 0.3 ? { k: 'di' } : T < 1.3 ? (chan.C2?.tru ? { k: 'ghim' } : { k: 'toi', w: veCanh(vaoThan(c2), b0, g), dai: 0.16, tru: true }) : { k: 'di' };
        if ((T > 0.2 && T < 0.5) || T > 1.3) { lenh.C1 = { k: 'ghim' }; lenh.C3 = { k: 'ghim' }; }
        if (T > 1.3) lenh.C2 = { k: 'ghim' };
        if (T > 1.62) lenh.C3 = { k: 'di' };
        if (T > 0.6 && T <= 0.92) { lenh.C1 = { k: 'ghim' }; lenh.C3 = { k: 'ghim' }; }
        if (T > 0.92 && T < 1.42) lenh.C1 = { k: 'do', l: CHAN2.quet.C1, tau: 0.03 };
        else if (T >= 1.42 && T < 1.6) lenh.C1 = { k: 'di' };
        if (T > 0.92 && T < 1.14) lenh.C3 = { k: 'do', l: CHAN2.quet.C3, tau: 0.03 };
        if (T >= 1.02 && !cham.some((o) => o.khoa === 'duoi' && time - o.luc < 1)) cham.push({ khoa: 'duoi', kieu: 'vong', r: 3.6, luc: time - (T - 1.02), x: boss.x, z: boss.z });
      } else if (dang.name === 'scrapmaw_stab') { if (T > 0.3) tayRieng = T; else lenh.C1 = { k: 'ghim' }; } // C1 đợi hai càng kia bước xong mới rời sàn
    }
    if (roi !== null && roi > ROI.co.tu && roi < ROI.co.ha) lenh.C1 = { k: 'do', l: [2.4, 2.2, ROI.co.cao], tau: 0.05 };

    if (tayRieng !== null) lenh.C1 = { k: 'rieng' };
    if (tayRieng === null && vet && time - vet.luc > 1.4) vet = null;
    soBuoc = TEN.filter((t) => chan[t]?.kieu === 'buoc').length;
    const lech = (t) => (chan[t] ? (dai3(tru3(veThan(chan[t].p, b0, g), than.vai[t])) > DAI_TAY[t] * 1.04 ? 1.5 : 0) + Math.hypot(chan[t].p[0] - noiTua(t)[0] - don3[0] * 0.3, chan[t].p[2] - noiTua(t)[2] - don3[2] * 0.3) : 0);
    // Quá tầm với thì nhấc dù đang được lệnh ghim, không thì tay kéo dài như que.
    for (const t of TEN) if (lenh[t].k === 'ghim' && chan[t]?.kieu === 'tua' && !chan[t].chong && !chan[t].tru && dai3(tru3(veThan(chan[t].p, b0, g), than.vai[t])) > DAI_TAY[t] * 1.04) lenh[t] = { k: 'di' };
    const cho = TEN.filter((t) => lenh[t].k === 'di').sort((a, b) => lech(b) - lech(a));
    for (const t of TEN) {
      const o = (chan[t] ??= { p: noiTua(t), kieu: 'tua', h: GOC_TAY[t].huong });
      const L = lenh[t];
      if (!L.tru && L.k !== 'ghim') o.tru = false;
      if (!L.ngoi && L.k !== 'ghim') o.ngoi = false;
      const batBuoc = (den, dai, cao) => { Object.assign(o, { kieu: 'buoc', tu: [...o.p], den, t: 0, dai, cao }); };
      if (L.k === 'do') {
        o.kieu = 'do';
        const w = veCanh(vaoThan(L.l), b0, g);
        o.p = tron(o.p, w, 1 - Math.exp(-dt / (L.tau + (t === 'C3' ? 0.015 : 0))));
      } else if (L.k === 'toi' && o.kieu !== 'buoc' && !(o.kieu === 'tua' && ((L.tru && o.tru) || (L.ngoi && o.ngoi)))) {
        batBuoc(L.w, L.dai, 0.25); o.tru = !!L.tru; o.ngoi = !!L.ngoi;
      } else if (L.k === 'di') {
        const e = lech(t);
        const nhac = (o.kieu === 'do' && soBuoc < 1) || (o.kieu === 'tua' && ((cho[0] === t && soBuoc === 0 && e > CHAN2.buoc.lech) || (e > CHAN2.buoc.toiDa && soBuoc < 2 && !dang && v > 0.4)));
        if (nhac) { batBuoc(noiTua(t), nhanh || dang ? CHAN2.buoc.nhanh : kep((CHAN2.buoc.dai * 2.4) / Math.max(2.4, v), 0.12, CHAN2.buoc.dai), nhanh ? 0.3 : CHAN2.buoc.cao); soBuoc++; o.di = true; }
      }
      if (o.kieu === 'buoc') {
        o.t += dt;
        const u = kep(o.t / o.dai);
        if (L.k === 'di' && u < 0.7) o.den = cong3(noiTua(t), don3);
        o.p = tron(o.tu, o.den, mem(u));
        o.p[1] += o.cao * Math.sin(Math.PI * u) * (1 - 0.3 * u);
        if (u >= 1) { o.kieu = 'tua'; o.p = [...o.den]; }
      }
    }

    // ---- Dựng ----
    const cang = {};
    for (const t of TEN) {
      const M = veThan(chan[t].p, b0, g);
      const buong = chet && tC > 0.7 ? buongTay(t) : null; // móng nằm xuôi theo tay trên sàn
      const h = buong ? don([buong[1], -0.3, -buong[0]]) : chan[t].vach ? don([0.05, -0.15, -1]) : lo || chet ? don(tron(GOC_TAY[t].huong, don(tru3(GOC2[1].cang[t][4].slice(0, 3), GOC2[1].cang[t][3].slice(0, 3))), mo)) : GOC_TAY[t].huong;
      chan[t].h = don(tron(chan[t].h, h, 1 - Math.exp(-dt / 0.06)));
      cang[t] = tayTheo(t, than.vai[t], M, chan[t].h);
    }
    if (tayRieng !== null) {
      const k = tayDam(tayRieng, boss, dang.dirDeg * RAD, D, than.vai.C1, b0, g, player);
      const vao = mem((tayRieng - 0.3) / 0.15) * (1 - mem((tayRieng - 1.8) / 0.25));
      cang.C1 = cang.C1.map((q, i) => tron(q, k.tay[i], vao));
      if (vao > 0.5) { const w = veCanh(cang.C1[4].slice(0, 3), b0, g); Object.assign(chan.C1, { kieu: 'do', p: w }); }
      if (tayRieng >= 1 && (!vet || time - vet.luc > 1.2)) {
        vet = { x: boss.x, z: boss.z, goc: dang.dirDeg * RAD, tu: k.xa, den: k.D, tru: k.tru, luc: time - (tayRieng - 1) };
        cham.push({ kieu: 'scrapmaw_stab', goc: vet.goc, D: k.D, luc: vet.luc, x: boss.x, z: boss.z });
      }
    }
    while (cham.length && time - cham[0].luc > 1.4) cham.shift();
    if (nhin === null) nhin = mat;
    if (chet) nhin = mat + phiaXac * XAC.quay * RAD * theoMoc(CHET.dauGuc, tC);
    if (dang?.name === 'scrapmaw_tail' && T > 0.4 && T < 0.92 && player) nhin = mat + kep(goc(Math.atan2(player.z - boss.z, player.x - boss.x) - mat), -0.7, 0.7);
    if (chet) XAC.giap.forEach((q, i) => { const o = boss.xac?.giap[i]; cang[`giap${i}`] = [[...(o ? veThan([o.x, 0.4, o.z], b0, g) : q), 1.1]]; });
    const d = dungDang2({ ...than, cang, g, doi, phong: P.phong, tho: giam || chet ? null : time * ((boss.cracks ?? 0) >= 2 ? 1.4 : 1), sauTho: (boss.cracks ?? 0) >= 2 ? 0.05 : 0.03 });
    const nhanhLoi = Math.min(3, [0.8, 1.4, 2.1, 3][Math.min(3, boss.cracks ?? 0)] * ((boss.exposedTime ?? 9) < 2 ? 1.5 : 1)); // lần mỗi giây, rạn càng nhiều nháy càng nhanh. Không quá 3 để khỏi hại mắt
    phaLoi = (phaLoi + nhanhLoi * dt) % 1; // cộng dồn để đổi nhịp không giật
    const nhip = lo ? 0.7 + 0.3 * muc * Math.sin(phaLoi * TAU) : 1;
    return {
      dang: d, mat: nhin, ham: P.ham, xoe: P.rang * RAD, tho: giam || chet ? null : time, vo, nac: chet && tC > 0.1 ? 4 : Math.min(3, boss.cracks ?? 0), sangLoi: nhip, giapRoi: chet ? theoMoc(CHET.giap, tC) : 0, xac: chet ? theoMoc(CHET.xin, tC) : 0, cham, vet, rungTam: 0,
      trang: { loi: mucChop(time - chop) * (giam ? 0.5 : 1) }, chan, huong, mo, P,
    };
  }

  // Quãng tới mặt trụ lõi phòng theo hướng (c, s), Infinity là không vướng.
  const denTru = (b, c, s) => { if (!b.core) return Infinity; const [x, z] = [b.core.x - b.x, b.core.z - b.z]; const doc = x * c + z * s; const l = Math.abs(x * s - z * c); return doc > 0 && l < 1.6 ? doc - 1 : Infinity; };

  /** C1 lúc đâm càng, năm mốc trong trục thân. */
  function tayDam(T, boss, f, D, vai, b0, g) {
    const [c, s] = [Math.cos(f), Math.sin(f)];
    const xaVet = Math.min(14, D(f));
    const ct = boss.core && [boss.core.x - boss.x, boss.core.z - boss.z];
    const dt_ = ct && ct[0] * c + ct[1] * s;
    const lt = ct && ct[1] * c - ct[0] * s;
    const quaTru = ct && dt_ > 1.8 && dt_ < xaVet - 0.8 && Math.abs(lt) < DAM2.tru.gan;
    const xa = Math.min(xaVet, DAM2.xa - (quaTru ? DAM2.tru.ton : 0));
    const diem = (ds) => theoMoc(ds.map(([t, p, k]) => [t, p.map((q) => (q === 'XA' ? xa : q)), k]), T);
    const nam = mem((T - 0.95) / 0.05) * (1 - mem((T - 1.45) / 0.25));
    const canh = ([d, n, h]) => { const l = nam * Math.min(0.7, h) * mem((d - 1.5) / 1.5); return [boss.x + c * d - s * n + CAM_X * l, h, boss.z + s * d + c * n + CAM_Z * l]; };
    const mui = diem(DAM2.mui);
    const khuyu = diem(DAM2.khuyu);
    const co = [mui[0] - DAM2.mong, mui[1], mui[2] + 0.12];
    let giua = tron(khuyu, co, 0.5);
    if (quaTru && nam > 0) { // vắt qua đỉnh trụ
      giua = tron(giua, [dt_, lt * 0.4, DAM2.tru.cao], nam);
      khuyu[2] += 1.2 * nam;
    }
    const tay = [vai, ...[khuyu, giua, co, mui].map((p) => veThan(canh(p), b0, g))];
    const dai = [1, 2, 3].reduce((q, i) => q + dai3(tru3(tay[i], tay[i - 1])), 0);
    const r = Math.max(0.67, Math.min(1.12, Math.sqrt(GOC_TAY.C1.dai / Math.max(1.5, dai))));
    return { tay: tay.map((p, i) => [...p.slice(0, 3), GOC_TAY.C1.r[i] * (i === 4 ? 1 : i === 3 ? Math.max(0.85, r) : r)]), xa, D: xaVet, tru: quaTru ? dt_ : null };
  }

  return { capNhat, get huong() { return huong; } };
}
export { GOC_TAY };

// ---- Rời tổ ----
/** Dời mọi điểm của một dáng theo [x, z]. */
export const doiCho = (d, [x, z]) => {
  const doi = (q) => { const p = [...q]; p[0] += x; p[2] += z; return p; };
  return { ...d, hang: d.hang.map(doi), dau: doi(d.dau), cang: Object.fromEntries(Object.entries(d.cang).map(([t, k]) => [t, k.map(doi)])) };
};
/** Thân tháo khỏi trụ, giây ROI.thao tới ROI.dap. Cả con trượt dọc một đường liền: vòng quấn đang có, cú vượt qua đỉnh trụ, rồi đường thân lúc đáp. Đầu đi trước, đuôi rời sau nên thân tự co ngắn.
 *  hang0, dau0: các vòng và tâm miệng ở giây ROI.thao, tính từ tâm trụ. mat0, ngua0: hướng miệng lúc đó. Trả hàm dang(T) như capNhat, mọi điểm tính từ tâm trụ. */
export function createRoiTo({ hang0, dau0, mat0, ngua0, ham0 = 1 }) {
  const G = Math.PI + Math.PI / 2; // đáp xong mặt về phía cửa, -x
  const cho = [-ROI.cach, 0];
  const than = thanTheo({ ...YEN2, ha: ROI.dung.ha[1][1], thang: 0.3, dau: -10 }, 0);
  const tay0 = (t, them, M) => tayTheo(t, cong3(than.vai[t], them), M, GOC_TAY[t].huong);
  const dap = dungDang2({ ...than, cang: Object.fromEntries(TEN.map((t) => [t, tay0(t, [0, 0, 0], vaoThan([...CHAN2.tua[t], 0.03]))])), g: G, doi: cho });
  const [P0, C0, C1] = [hang0.at(-1), dap.hang[0], dap.hang[2]];
  const h0 = [Math.cos(mat0) * Math.cos(ngua0), Math.sin(ngua0), Math.sin(mat0) * Math.cos(ngua0)];
  const vao = don(tru3(C0, C1));
  const moc = [P0, cong3(cong3(P0, h0, 1.1), [0, 1.3, 0]), [(P0[0] + C0[0]) / 2 + 0.9, ROI.dinh + 0.5, (P0[2] + C0[2]) / 2 + 0.9], cong3(C0, [vao[0] * 1.2 + 0.4, 0.7, vao[2] * 1.2 + 0.3]), C0].map((q) => q.slice(0, 3));
  const giua = Array.from({ length: 31 }, (_, i) => { const q = (i / 32 + 1 / 32) * 4; const k = Math.min(3, Math.floor(q)); const f = q - k; const [a, b, c, d] = [moc[k - 1] ?? cong3(moc[0], tru3(moc[1], moc[0]), -1), moc[k], moc[k + 1], moc[k + 2] ?? cong3(moc[4], tru3(moc[4], moc[3]))]; return b.map((v, j) => 0.5 * (2 * v + (c[j] - a[j]) * f + (2 * a[j] - 5 * v + 4 * c[j] - d[j]) * f * f + (3 * v - a[j] - 3 * c[j] + d[j]) * f * f * f)); });
  const duong = [...hang0.map((q) => [q, [0, 1, 0]]), ...giua.map((q, i) => [q, tron([0, 1, 0], dap.len[0], (i + 1) / 32)]), ...dap.hang.map((q, i) => [q, dap.len[i]])];
  const S = [0];
  for (let i = 1; i < duong.length; i++) S.push(S[i - 1] + xa(duong[i][0], duong[i - 1][0]));
  const [La, Lt] = [S[hang0.length - 1], S.at(-1)];
  const LC = Lt - S[duong.length - dap.hang.length];
  const lay = (s) => {
    let [a, b] = [0, S.length - 1];
    while (b - a > 1) { const c = (a + b) >> 1; if (S[c] <= s) a = c; else b = c; }
    const f = kep((s - S[a]) / Math.max(1e-6, S[b] - S[a]));
    return [tron(duong[a][0].slice(0, 3), duong[b][0].slice(0, 3), f), tron(duong[a][1], duong[b][1], f)];
  };
  const cham = [1.3, 1.34, 1.38];
  return {
    dai: [La, LC],
    dang(T) {
      const sH = La + theoMoc(ROI.dau, T) * (Lt - La);
      const sT = theoMoc(ROI.duoi, T) * (Lt - LC);
      const k = mem((T - 1.15) / 0.33);
      const phinh = (1 + (ROI.phinh - 1) * mem((T - 1.36) / 0.14)) * (1 - 0.32 * Math.sin(Math.PI * kep((T - 0.8) / 0.62))); // căng mình thon lại lúc phóng qua đỉnh trụ, đáp xuống mới phồng
      const hang = []; const len = [];
      hang0.forEach((q, i) => { const v = CHO_THAN[i][0]; const [p, l] = lay(sT + (sH - sT) * v); hang.push([...p, Math.max(0.01, (q[3] + (dap.hang[i][3] - q[3]) * k) * phinh)]); len.push(l); });
      const [d1] = lay(sH); const [d2] = lay(sH - 1.1);
      const h = don(tru3(d1, d2));
      const kDau = mem((T - ROI.thao) / 0.15);
      const mat1 = Math.hypot(h[0], h[2]) > 0.2 ? Math.atan2(h[2], h[0]) : Math.PI;
      const cuoi = mem((T - 1.36) / 0.14);
      const mat = mat0 + goc(tronGoc(mat1, Math.PI, cuoi) - mat0) * kDau;
      const ngua = (ngua0 + (Math.atan2(h[1], Math.hypot(h[0], h[2])) - ngua0) * kDau) * (1 - cuoi) + dap.ngua * cuoi;
      const dau = cong3(cong3(d1, tru3(dau0, P0), 1 - kDau), h, 0.45 * kDau * (1 - cuoi));
      // Càng bung ra từ ngực, chạm sàn lần lượt C2, C1, C3.
      const i6 = Math.round(hang.length * 0.6);
      const le = tru3(hang[i6], dap.hang[i6]);
      const them = [le[0] * Math.cos(G) + le[2] * Math.sin(G), le[1], le[2] * Math.cos(G) - le[0] * Math.sin(G)];
      const cang = Object.fromEntries(['C2', 'C1', 'C3'].map((t, i) => {
        const S0 = cong3(than.vai[t], them);
        const bung = cong3(S0, [t === 'C1' ? 1.9 : -1.9, 0.2 + 0.6 * Math.sin(Math.PI * kep((T - 1.12) / 0.2)), -1.3]);
        const M = tron(bung, vaoThan([...CHAN2.tua[t], 0.03]), mem((T - cham[i] + 0.13) / 0.13));
        return [t, tay0(t, them, M).map((q) => [q[0] * Math.cos(G) - q[2] * Math.sin(G) + cho[0], q[1], q[0] * Math.sin(G) + q[2] * Math.cos(G) + cho[1], q[3]])];
      }));
      return {
        dang: { hang, len, dai: sH - sT, ngua, dau, cang }, mat, ham: ham0 + (1.1 - ham0) * mem((T - ROI.thao) / 0.25), giap1: T < ROI.doiGiap, xoe: 0.3 * mem((T - 0.8) / 0.2), tho: null, vo: 0, nac: 0, moc: mem((T - ROI.moc[0]) / (ROI.moc[1] - ROI.moc[0])), trang: {}, rungTam: 0,
        co: { tu: 0.86 - 0.06 * k, lui: 0.6 - 0.36 * k },
      };
    },
  };
}
const xa = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const tronGoc = (a, b, k) => a + goc(b - a) * k;
