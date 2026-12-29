// Động tác Scrapmaw 3D pha 1 (GD-163), theo briefs/dot66-dong-tac-3d.md. Chỉ là hình: đọc đòn của mô phỏng, không ghi gì ngược lại.
// T là giây từ lúc bắt đầu báo, quy về bảng của brief: hết báo ở 1,00 với Đâm càng, 1,10 với Quật xúc tu, 1,30 với Quét càng.
// Báo dài hơn (luật 72a) thì chỉ đoạn nhận đích và lấy đà giãn ra. Hết đòn trong mô phỏng thì phần rút tay chạy tiếp bằng đồng hồ riêng.
import { RAD, SO, dang2, lechDau, CHO_TU, dayTu, gocXucTu, hangThan, hangTuCang, nhipTho, kep, mem, goc, tron, cong } from './so.mjs';
import { BANG, THAN, DAM, QUET, QUAT, DUT, NGHI, TRUNG, VACH } from './bang-dong-tac.mjs';

export { BANG, THAN };
const HUONG_CAM = -135 * RAD; // từ trụ về camera, hệ game
const GIOI = 0.34; // giây, không quá ba chớp mỗi giây trên một bộ phận
const SO_TAY = 24;

// Mốc [T, giá trị, kiểu]: đi tới giá trị đó theo kiểu m (nhanh dần), r (chậm dần), l (đều), không ghi là mềm hai đầu.
const KIEU = { m: (t) => t * t * t, r: (t) => 1 - (1 - t) ** 3, l: (t) => t };
export function theoMoc(ds, T) {
  if (T <= ds[0][0]) return ds[0][1];
  for (let i = 1; i < ds.length; i++) {
    const [t1, b, kieu] = ds[i];
    if (T > t1) continue;
    const [t0, a] = ds[i - 1];
    const k = (KIEU[kieu] ?? mem)((T - t0) / (t1 - t0));
    return Array.isArray(b) ? tron(a, b, k) : a + (b - a) * k;
  }
  return ds.at(-1)[1];
}
/** Giây của bảng ứng với đòn đang chạy. */
export function gioBang({ name, phase, t, telegraph }) {
  const { bao, danh } = BANG[name];
  if (phase !== 'telegraph') return bao + (phase === 'active' ? 0 : danh) + Math.max(0, t);
  const dai = telegraph ?? bao;
  return t < dai - 0.3 ? (t * (bao - 0.3)) / Math.max(0.01, dai - 0.3) : bao - (dai - t); // 0,3 giây cuối giữ đúng nhịp
}

const YEN = { van: 0, siet: 0, ha: 0, lao: 0, cui: 0, ham: 1, rang: 0 }; // dáng thân lúc không ra đòn
const thanCua = (name, T) => Object.fromEntries(Object.keys(YEN).map((k) => [k, theoMoc(THAN[name][k], T)]));

// ---- Tay càng. Điểm [dọc theo vệt, ngang, cao] tính từ tâm trụ ----
const trongKhoang = ({ tu, toi }, T) => T > tu && T < toi;
export function dangDam(T, D) {
  const ngon = theoMoc(DAM.ngon.map(([t, p, k]) => [t, p.map((v) => (v === VACH ? D + DAM.ngap : v)), k]), T);
  return { ngon, khuyu: theoMoc(DAM.khuyu, T) };
}
/** Các vòng của tay càng [dọc, ngang, cao, bán kính]. */
export function vongDam(T, D) {
  const { ngon, khuyu } = dangDam(T, D);
  const { run, rungGhim, goc: vai } = DAM;
  const rung = trongKhoang(run, T) ? run.bien * Math.sin(T * 260) : 0;
  const k = (T - rungGhim.tu) / (rungGhim.toi - rungGhim.tu);
  const ngang = trongKhoang(rungGhim, T) ? rungGhim.bien * Math.sin((T - rungGhim.tu) * 90) * (1 - k) : 0;
  const nang = 0.15 * mem((T - 1.25) / 0.2) * (1 - mem((T - 1.55) / 0.2));
  const L = Math.hypot(ngon[0] - vai[0], ngon[1], ngon[2]);
  const giua = tron(khuyu, ngon, 0.5);
  giua[2] += nang;
  return Array.from({ length: SO_TAY }, (_, i) => {
    const u = i / (SO_TAY - 1);
    const p = cong([vai, khuyu, giua, ngon], u);
    if (T >= 0.99 && T <= 1.25 && p[0] > 2.6) p[2] = Math.min(p[2], QUAT.san + 0.04);
    p[1] += ngang * Math.sin(Math.PI * u) + rung * u;
    return [...p, (0.42 - 0.12 * u) * Math.min(1, Math.sqrt(9 / Math.max(9, L)))];
  });
}
/** Quét càng bản tối thiểu: tay cong trong nón 120 độ, móng trễ sau khuỷu. Trả các vòng theo góc lệch so với giữa nón. */
export function vongQuet(T) {
  const [g, vuon, tre] = [QUET.goc, QUET.vuon, QUET.tre].map((ds) => theoMoc(ds, T));
  return Array.from({ length: SO_TAY }, (_, i) => {
    const u = i / (SO_TAY - 1);
    const a = (g - tre * u * u) * RAD;
    const d = 1.3 + (1.7 + (4 - 1.7) * vuon - 1.3) * u;
    return [Math.cos(a) * d, Math.sin(a) * d, 0.5 + 0.35 * Math.sin(Math.PI * u) * (T < 1.24 ? 1 : 0.2), 0.42 - 0.12 * u];
  });
}

// Tay nằm cao hơn sàn nên trên màn bị nhích khỏi vệt đúng bằng độ cao của nó. Lúc nằm sàn thì xê về phía camera bấy nhiêu cho mắt thấy tay nằm giữa vệt. Camera nghiêng 45 độ.
const [CAM_X, CAM_Z] = [Math.cos(HUONG_CAM), Math.sin(HUONG_CAM)];
const vaoVet = ([x, h, z, ...con], d, k) => { const v = k * Math.min(0.7, h) * mem((d - 1.5) / 1.5); return [x + CAM_X * v, h, z + CAM_Z * v, ...con]; };

// ---- Xúc tu đứt ----
/** Xúc tu đứt vung chậm quanh thân lúc nghỉ. Trả [dọc, ngang, cao] theo hướng mọc, u từ 0 tới 1. nang: 1 là cong ngọn lên cạnh thân, chực quật nữa. */
const vungNghi = (u, t, lech, nang = 0) => {
  const { nhip, nhipPhu, ra, ngang, cao } = NGHI.vung;
  const s = Math.sin((t * 2 * Math.PI) / nhip + lech - 0.9 * u); // ngọn trễ sau gốc
  const s2 = Math.sin((t * 2 * Math.PI) / nhipPhu + lech * 2 - 1.2 * u);
  const nghi = [1.5 + ra * Math.sin(u * 1.4), (0.3 + ngang * s) * u * u + 0.4 * s2 * u, cao + 0.5 * Math.sin(Math.PI * u) * (1 + 0.3 * s2) - 0.62 * u];
  if (!nang) return nghi;
  const [d, n, h] = cong(QUAT.lui.dang, u);
  return tron(nghi, [d + 0.35 * s2 * u * u, n + 0.8 * s * u * u, h + 0.3 * s * u * u], nang);
};
/** Các vòng lúc Quật: dựng như đuôi bọ cạp rồi dập từ gốc ra ngọn. thap: cuộn phẳng trên sàn vì có xúc tu căng chắn ngang. */
export function vongQuat(T, D, t, lech, thap = false, nang = 0) {
  const Q = QUAT;
  const nga = theoMoc(Q.nga, T);
  const us = CHO_TU.map(([v]) => kep(v));
  // Dáng trước khi dập: từ vung chậm dựng lên thành đuôi bọ cạp, gốc đi trước.
  const truoc = us.map((u) => {
    let dung = cong(Q.dung, u);
    if (thap) { const a = Q.thap.vong * u; const r = Q.thap.r - 0.55 * u; dung = [Q.thap.tam + r * Math.sin(a) * 0.9, r * (Math.cos(a) - 1) + r, Q.thap.cao + 0.2 * u]; } else dung = [dung[0] - 0.6 * nga * u, dung[1], dung[2] - 0.3 * nga * u * u];
    return tron(vungNghi(u, t, lech, nang), dung, mem((T - Q.len.tu - Q.len.tre * u) / Q.len.dai));
  });
  const nam = us.map((u) => [Q.goc + (D - Q.goc) * u, 0, u < 0.16 ? 1.0 + (Q.san - 1.0) * mem(u / 0.16) : Q.san]);
  // Dập: từng đốt xoay từ hướng đang dựng qua phía trên rồi chĩa ra trước, đốt gần gốc xoay trước. Nối các đốt lại nên tay cong đều như roi, không gập ở một chỗ.
  const k2 = us.map((u) => mem((T - Q.dap.tu - Q.dap.tre * u) / Q.dap.dai));
  const dap = [tron(truoc[0], nam[0], k2[0])];
  for (let i = 1; i < us.length; i++) {
    const [a, b] = [truoc, nam].map((ds) => ds[i].map((v, c) => v - ds[i - 1][c]));
    const [la, lb] = [Math.hypot(...a), Math.hypot(...b)];
    const k = k2[i];
    const len = thap ? 0 : Q.dap.vong * Math.sin(Math.PI * k);
    const d = a.map((v, c) => (v / (la || 1)) * (1 - k) + (b[c] / (lb || 1)) * k + (c === 2 ? len : 0));
    const l = (la + (lb - la) * k) / (Math.hypot(...d) || 1);
    dap.push(dap[i - 1].map((v, c) => v + d[c] * l));
  }
  return us.map((u, i) => {
    let p = k2[i] >= 1 && k2.every((k) => k >= 1) ? nam[i] : k2[i] <= 0 && k2[0] <= 0 ? truoc[i] : [dap[i][0], dap[i][1], Math.max(Q.san, dap[i][2])];
    if (trongKhoang(Q.run, T)) p = [p[0], p[1] + Q.run.bien * u * Math.sin(T * 200), p[2]];
    if (trongKhoang(Q.gon, T)) p = [p[0], p[1] + Q.gon.bien * Math.sin(Math.PI * kep((u - (T - Q.gon.tu) / (Q.gon.toi - Q.gon.tu) + 0.2) / 0.4)) * (1 - 0.7 * u), p[2]];
    if (T > Q.nay.tu) {
      p = [p[0], p[1], p[2] + Q.nay.cao * Math.sin(Math.PI * kep((T - Q.nay.tu) / Q.nay.dai)) * u];
      p = tron(p, vungNghi(u, t, lech, 1), mem((T - Q.ve.tu - Q.ve.tre * u) / Q.ve.dai)); // co từ gốc, ngọn kéo lê
    }
    return p;
  });
}

/** Độ trắng của bộ phận vừa mất máu: 85% trong 0,06 giây rồi tắt trong 0,1 giây (dot67 phần B). */
export const mucChop = (t) => (t >= 0 && t < 0.16 ? 0.85 * Math.min(1, (0.16 - t) / 0.1) : 0);

export function createDongTac() {
  let nhinNay = null; // hướng đầu đang nhìn, radian
  let gDuoi = null;
  let camNay = 1; // 1 là mặt được lệch về camera, 0 là nhìn đúng vệt
  let than = { ...YEN };
  let donCu = null; // serial của đòn đang theo
  let tay = []; // các tay đang chạy, kể cả đòn đã hết trong mô phỏng { name, T, goc, D, huy, id }
  const neoCu = {}; // id -> { hp, trung: giây, dut: giây, chop: giây }
  let ngoanhLuc = -9; let ngoanhBen = 0; let ngoanhTo = 0;
  const cham = []; // cú chạm gần đây { goc, D, luc, x, z } cho bụi và mảnh
  let quatCuoi = null;

  /**
   * boss: ctx.boss. don: đòn của thân (cr.attack) hoặc null, serial: số lần ra đòn. mau: { id neo: hp }. player { x, z }. D: hàm (góc) -> u tới vách.
   * time giây, dt giây. giam: giảm chuyển động. trungO: { id: cách gốc bao nhiêu u } nếu biết chỗ trúng.
   */
  function capNhat({ boss, don = null, serial = null, mau = {}, player, D, time, dt, giam = false, trungO = {} }) {
    const veNguoi = Math.atan2(player.z - boss.z, player.x - boss.x);
    // ---- Neo: trúng, đứt ----
    for (const a of boss.anchors) {
      const n = (neoCu[a.id] ??= { hp: mau[a.id] ?? null, trung: -9, dut: a.broken ? -99 : null, chop: -9 });
      const hp = mau[a.id] ?? 0;
      if (n.hp !== null && hp < n.hp - 1e-9) {
        n.trung = time;
        n.cho = trungO[a.id] ?? 2.8;
        if (time - n.chop >= GIOI) n.chop = time;
        const e = SO.neo[a.id];
        ngoanhBen = Math.sign(goc(Math.atan2(e[1], e[0]) - (nhinNay ?? veNguoi))) || 1;
        ngoanhTo = time - ngoanhLuc >= TRUNG.cach ? TRUNG.ngoanh : TRUNG.ngoanhNho;
        if (ngoanhTo === TRUNG.ngoanh || time - ngoanhLuc > 0.6) ngoanhLuc = time;
      }
      if (!a.broken) { n.dut = null; if (n.hp === null || hp > n.hp) n.trung = -9; } else if (n.dut === null) { n.dut = time; for (const t of tay) if (t.huy === null && t.T < BANG[t.name].bao) t.huy = 0; }
      n.hp = a.broken ? 0 : mau[a.id] ?? n.hp; // neo vỡ thì mô phỏng bỏ nó khỏi danh sách, đừng tính là mất máu tiếp
    }
    const vuaDut = Math.max(...Object.values(neoCu).map((n) => n.dut ?? -99));
    const tuDut = time - vuaDut;

    // ---- Tay ----
    const nam = don && BANG[don.name] ? don : null;
    if (nam) {
      const khoa = serial ?? `${nam.name}|${nam.dirDeg}`;
      let t = tay.find((o) => o.khoa === khoa && o.huy === null);
      if (!t) {
        t = { khoa, name: nam.name, T: 0, huy: null, cham: false };
        if (nam.name === 'scrapmaw_whip') {
          const ds = boss.anchors.filter((a) => a.broken).map((a) => a.id);
          t.id = ds.find((id) => id !== quatCuoi) ?? ds[0] ?? null;
          quatCuoi = t.id;
        } else tay = tay.filter((o) => o.name === 'scrapmaw_whip'); // chỉ có một càng hiện hình, đòn mới lấy luôn
        tay.push(t);
      }
      t.T = gioBang(nam);
      t.goc = (nam.dirDeg * Math.PI) / 180;
      t.D = D(t.goc);
      donCu = khoa;
    }
    for (const t of tay) {
      const dangChay = nam && t.khoa === donCu && t.huy === null;
      if (t.huy !== null) t.huy += dt;
      else if (!dangChay) { if (t.T < BANG[t.name].bao - 1e-6) t.huy = 0; else t.T += dt; } // đòn biến mất lúc còn báo là bị hủy
      if (t.huy === null && !t.cham && t.name !== 'scrapmaw_sweep_near' && t.T >= BANG[t.name].bao) { t.cham = true; cham.push({ goc: t.goc, D: t.D, luc: time - (t.T - BANG[t.name].bao), x: boss.x, z: boss.z, kieu: t.name }); }
    }
    tay = tay.filter((t) => (t.huy === null ? t.T < BANG[t.name].het : t.huy < 0.4));
    while (cham.length && time - cham[0].luc > 1.2) cham.shift();
    const chinh = tay.find((t) => t.huy === null && t.khoa === donCu) ?? null;

    // ---- Thân ----
    const dich = chinh ? thanCua(chinh.name, chinh.T) : YEN;
    const k = 1 - Math.exp(-dt / (chinh && chinh.T > 0.85 ? 0.012 : 0.06)); // lúc bung thì theo sát bảng, còn lại trộn mềm
    than = Object.fromEntries(Object.keys(YEN).map((ten) => [ten, than[ten] + (dich[ten] - than[ten]) * k]));
    const muc = giam ? 0 : 1;
    const nhin = chinh ? chinh.goc : veNguoi;
    if (nhinNay === null) nhinNay = nhin;
    const lechNhin = goc(nhin - nhinNay);
    nhinNay += Math.max(-NGHI.nhin.toc * RAD * dt, Math.min(NGHI.nhin.toc * RAD * dt, lechNhin * (1 - Math.exp(-dt / NGHI.nhin.tre))));
    camNay += ((chinh ? 0 : 1) - camNay) * (1 - Math.exp(-dt / 0.08));
    // Ngoảnh khi trúng, ngửa gầm khi đứt.
    const tN = time - ngoanhLuc;
    const ngoanh = tN < 0 || tN > TRUNG.toi + TRUNG.ve ? 0 : ngoanhBen * Math.min(ngoanhTo, chinh ? TRUNG.ngoanhNho : TRUNG.ngoanh) * RAD * (tN < TRUNG.toi ? mem(tN / TRUNG.toi) : 1 - mem((tN - TRUNG.toi) / TRUNG.ve));
    const gam = tuDut < DUT.het ? theoMoc(DUT.gam, tuDut) : 0;
    const mat = nhinNay - SO.dau.veCamera * camNay * Math.sin(nhinNay - HUONG_CAM) + ngoanh;
    const gDau = nhinNay + lechDau(nhinNay) + Math.PI / 2 + ngoanh * 0.4;
    gDuoi ??= HUONG_CAM + lechDau(HUONG_CAM) + Math.PI / 2;
    const lech = goc(gDau - gDuoi);
    const vua = Math.max(-SO.lech * RAD, Math.min(SO.lech * RAD, lech));
    gDuoi += (lech - vua) * (1 - Math.exp(-dt / 0.1));
    const huongLao = chinh ? chinh.goc : nhinNay;
    const giat = tuDut < 0.3 ? -0.25 * Math.sin(Math.PI * kep(tuDut / 0.3)) : 0;
    const tho = giam ? null : time;
    const dang = { gDau: gDuoi + goc(gDau - gDuoi), gDuoi, van: than.van * RAD + (tuDut < 0.5 ? 20 * RAD * Math.sin(Math.PI * kep(tuDut / 0.5)) : 0), siet: than.siet, ha: than.ha, nga: [Math.cos(huongLao) * (than.lao + giat), Math.sin(huongLao) * (than.lao + giat)], tho };
    const hang = hangThan(dang);
    const cui = (than.cui - DUT.nguaGam * gam) * RAD;
    const [ham, xoe] = [than.ham + DUT.haGam * gam, (than.rang + DUT.xoeGam * gam) * RAD];

    // ---- Xúc tu ----
    const xucTu = {};
    const canhTay = tay.find((t) => t.name === 'scrapmaw_whip' && t.id);
    const phanLuc = chinh?.name === 'scrapmaw_stab' && chinh.T > 1 && chinh.T < 1.4 ? (1.4 - chinh.T) / 0.4 : 0;
    const tuCham = cham.length ? time - cham.at(-1).luc : 9;
    for (const a of boss.anchors) {
      const n = neoCu[a.id];
      const [ex, ez, eh] = SO.neo[a.id];
      const xa = Math.hypot(ex, ez);
      const [ux, uz] = [ex / xa, ez / xa];
      if (!a.broken || time - n.dut < DUT.khung) {
        const g = gocXucTu(hang, ux, uz);
        const cung = chinh ? ux * Math.cos(chinh.goc) + uz * Math.sin(chinh.goc) : 0;
        const vong = NGHI.vong - NGHI.vongTho * muc * nhipTho(time) + phanLuc * (cung > 0 ? 0.15 : -0.25);
        const tT = time - n.trung;
        const rung = muc * (NGHI.rung + NGHI.rungYeu * (1 - (mau[a.id] ?? 1) / Math.max(1, n.dau ??= mau[a.id] ?? 1)) + (tuCham < 0.25 ? 0.05 * (1 - tuCham / 0.25) : 0));
        xucTu[a.id] = hangTuCang(g, [ex, ez, eh], vong, (s, L) => {
          const vai = Math.sin(Math.PI * kep(s / L));
          let ngang = rung * vai * Math.sin(time * 38 + s * 1.7);
          if (tT >= 0 && tT < TRUNG.dai) { // chỗ trúng bật ngang, sóng chạy ra hai đầu 12 u mỗi giây
            const tat = (1 - tT / TRUNG.dai) ** 2 * kep(tT / 0.05);
            for (const d of [-1, 1]) ngang += TRUNG.lech * tat * Math.exp(-(((s - n.cho - d * TRUNG.song * Math.max(0, tT - 0.05)) / 0.7) ** 2)) * (tT < 0.05 ? 0.5 : 1);
          }
          return [-uz * ngang, 0, ux * ngang];
        });
        continue;
      }
      // Đã đứt: đang quật, đang văng sau khi đứt, hay vung chậm.
      const lechNhip = a.id.charCodeAt(4) * 1.7;
      const quat = canhTay?.id === a.id ? canhTay : null;
      const goc0 = Math.atan2(uz, ux);
      const nang = n.huongNghi === undefined ? 0 : 1 - mem((time - n.luiLuc) / QUAT.lui.dai);
      let huong = goc0 + goc((n.huongNghi ?? goc0) - goc0) * nang; // vừa quật xong thì còn vung cạnh thân rồi mới về phía neo của nó
      let ds;
      if (quat) {
        const T = quat.T;
        const k = mem((T - 0.1) / 0.6) * (quat.huy === null ? 1 : 1 - mem(quat.huy / 0.4));
        huong += goc(quat.goc - huong) * k;
        if (T > QUAT.ve.tu && quat.huy === null) { // co dọc theo vệt cũ cho ngắn đã, rồi mới dạt sang hông trái hay phải trên màn, chỗ dáng cong ngọn nhìn thấy trọn. Còn dài mà quét ngang thì người chơi tưởng là đòn
          const canh = HUONG_CAM + (goc(quat.goc - HUONG_CAM) < 0 ? -1 : 1) * QUAT.lui.lech * RAD;
          huong = quat.goc + goc(canh - quat.goc) * mem((T - QUAT.lui.tu) / 0.5);
          n.huongNghi = huong;
          n.luiLuc = time + QUAT.lui.cho;
        }
        const chan = boss.anchors.some((o) => !o.broken && Math.abs(goc(Math.atan2(SO.neo[o.id][1], SO.neo[o.id][0]) - quat.goc)) < 15 * RAD);
        ds = vongQuat(T, quat.D, time * muc, lechNhip, chan, nang);
        if (quat.huy !== null) { const kh = mem(quat.huy / 0.35); ds = ds.map((p, i) => { const q = vungNghi(kep(CHO_TU[i][0]), time * muc, lechNhip, nang); const v = tron(p, q, kh); v[2] += 1.2 * Math.sin(Math.PI * kh) * CHO_TU[i][0]; return v; }); } // bị hủy: hất lên rồi mới về, không đập sàn
      } else ds = CHO_TU.map(([u]) => vungNghi(kep(u), time * muc, lechNhip, nang));
      const g = gocXucTu(hang, Math.cos(huong), Math.sin(huong));
      const tD = time - n.dut;
      const [c, s] = [Math.cos(huong), Math.sin(huong)];
      const L = quat ? 9 : 6.6;
      const kVet = quat && quat.huy === null ? mem((quat.T - 1) / 0.08) * (1 - mem((quat.T - 1.5) / 0.4)) : 0;
      xucTu[a.id] = ds.map(([d, ng, h], i) => {
        const u = kep(CHO_TU[i][0]);
        let p = vaoVet([d * c - ng * s, h, d * s + ng * c], d, kVet);
        if (tD < DUT.het) { // bật về như dây chun, quất ba vòng nhỏ dần rồi rơi
          const cang = [ux * (1.4 + (xa - 1.4) * u), g[1] + (eh - g[1]) * u, uz * (1.4 + (xa - 1.4) * u)];
          const bat = cong(DUT.sauLung, u);
          const bien = theoMoc(DUT.bien, tD) * u;
          const vg = ((tD - 0.3) / DUT.nhip) * Math.PI * 2 - DUT.tre * u; // ngọn trễ sau gốc
          const ngoai = mem((tD - 0.28) / 0.25); // văng khỏi lưng rồi quất ở phía ngoài thân cho người chơi thấy
          const quay = [bat[0] * (1 - ngoai) + (1.4 + 2.9 * u) * ngoai + 0.4 * bien * Math.cos(vg), bat[1] * (1 - ngoai) + (1.3 + 1.5 * u) * ngoai + 0.35 * bien * Math.cos(vg * 0.5), bien * Math.sin(vg)];
          const vang = [ux * quay[0] - uz * quay[2], Math.max(0.35, quay[1]), uz * quay[0] + ux * quay[2]];
          p = tron(tron(cang, vang, mem((tD - DUT.khung - DUT.bat.tre * u) / DUT.bat.dai)), p, mem((tD - 1.1) / 0.4));
        }
        const kg = mem(u / 0.12); // gốc luôn dính thân
        const q = tron([g[0], g[1], g[2]], p, kg);
        return [q[0], Math.max(0.3, q[1]), q[2], dayTu(u * L, L, g[3], 0.3) * (1 - 0.88 * mem((u - 0.68) / 0.32))]; // ngọn đứt vuốt thon về một điểm
      });
    }

    // ---- Càng ----
    let cang = null;
    const t = tay.find((o) => o.name !== 'scrapmaw_whip');
    if (t) {
      const [c, s] = [Math.cos(t.goc), Math.sin(t.goc)];
      let ds = t.name === 'scrapmaw_stab' ? vongDam(t.T, t.D) : vongQuet(t.T);
      if (t.huy !== null) { const kh = mem(t.huy / 0.3); const nghi = vongDam(0, t.D); ds = ds.map((p, i) => { const v = tron(p, nghi[i], kh); v[2] += (t.T > 0.88 ? 1.4 : 0.3) * Math.sin(Math.PI * kh) * (i / SO_TAY); return v; }); }
      const an = t.huy !== null ? t.huy > 0.3 : t.T > BANG[t.name].het - 0.03 || t.T < 0.02;
      if (!an) {
        const hangTay = ds.map(([d, ng, h, r]) => vaoVet([d * c - ng * s, h, d * s + ng * c, r], d, t.name === 'scrapmaw_stab' && t.huy === null ? mem((t.T - 0.95) / 0.05) * (1 - mem((t.T - 1.45) / 0.25)) : 0));
        const [a, b] = [hangTay.at(-2), hangTay.at(-1)];
        let huong = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
        if (t.name === 'scrapmaw_stab' && t.T > 0.2 && t.T < 1.5) huong = [c, t.T < 0.9 ? -0.12 : 0, s]; // móng chĩa đúng vệt
        cang = { hang: hangTay, huong, chum: t.name === 'scrapmaw_stab' ? theoMoc(DAM.chum, t.T) : 0.2 };
      }
    }
    const trang = Object.fromEntries(Object.entries(neoCu).map(([id, n]) => [id, mucChop(time - n.chop) * (giam ? 0.5 : 1)]));
    return { dang, mat, cui, ham, xoe, hang, xucTu, cang, trang, cham, rungTam: giam || tuCham > 0.25 ? 0 : 0.05 * (1 - tuCham / 0.25) * Math.sin(time * 70), tay };
  }
  return { capNhat };
}

/** Pha 2, mới có dáng đứng (chặng 2 của GD-169): mặt theo hướng mô phỏng, lõi lộ thì ngồi dựng mở ngực về phía camera. Bảng động tác của mục 13 tới 24 làm ở chặng 3. */
export function createDongTac2() {
  let [mo, huong] = [0, null];
  return {
    capNhat({ boss, faceDeg, time, dt, giam }) {
      mo += ((boss.exposed ? 1 : 0) - mo) * (1 - Math.exp(-dt / 0.09));
      const mat = faceDeg * RAD;
      const dich = boss.exposed ? HUONG_CAM + Math.max(-35 * RAD, Math.min(35 * RAD, goc(mat - HUONG_CAM))) : mat; // ngực lệch camera không quá 35 độ thì lõi mới thấy trọn
      huong = huong === null ? dich : huong + goc(dich - huong) * (1 - Math.exp(-dt / 0.09));
      const tho = giam ? null : time;
      return { dang: dang2({ mo, g: huong + Math.PI / 2, tho }), mat: huong, tho, vo: mo, nac: Math.min(4, boss.cracks ?? 0), cham: [], rungTam: 0 };
    },
  };
}
