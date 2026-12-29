// Động tác Scrapmaw 3D pha 1 (GD-163), theo briefs/dot66-dong-tac-3d.md. Chỉ là hình: đọc đòn của mô phỏng, không ghi gì ngược lại.
// T là giây từ lúc bắt đầu báo, quy về bảng của brief: hết báo ở 1,00 với Đâm càng, 1,10 với Quật xúc tu, 1,30 với Quét càng.
// Báo dài hơn (luật 72a) thì chỉ đoạn nhận đích và lấy đà giãn ra. Hết đòn trong mô phỏng thì phần rút tay chạy tiếp bằng đồng hồ riêng.
import { RAD, SO, CHO_TU, dayTu, gocXucTu, hangThan, hangTuCang, nhipTho, kep, mem, goc, tron, cong } from './so.mjs';

// bao: hết báo, danh: pha Đánh dài bao lâu (AttackPattern.csv), het: tay về tới chỗ nghỉ.
export const BANG = { scrapmaw_stab: { bao: 1, danh: 0.25, het: 2.05 }, scrapmaw_whip: { bao: 1.1, danh: 0.25, het: 2.2 }, scrapmaw_sweep_near: { bao: 1.3, danh: 0.3, het: 2.4 } };
const HUONG_CAM = -135 * RAD; // từ trụ về camera, hệ game
const SAN = 0.4; // u, tim tay lúc nằm sàn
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

// ---- Dáng thân theo đòn: van độ, siet, ha u, lao u (ngả về phía vệt), cui độ, ham tỉ lệ ----
const THAN = {
  scrapmaw_stab: {
    van: [[0.15, 0], [0.7, 35], [0.88, 37], [0.92, 10, 'm'], [1, -15, 'l'], [1.09, -15], [1.25, -5], [1.45, 20], [1.75, 0]],
    siet: [[0.15, 0], [0.7, 0.08], [0.88, 0.08], [0.95, 0], [1.25, 0], [1.45, 0.06], [1.75, 0]],
    ha: [[0.15, 0], [0.7, -0.12], [0.88, -0.12], [1, 0, 'm'], [1.75, 0]],
    lao: [[0.15, 0], [0.7, -0.3], [0.88, -0.38], [1, 0.45, 'm'], [1.09, 0.45], [1.25, 0.2], [1.45, -0.25], [1.75, 0]],
    cui: [[0.15, 0], [0.7, 12], [0.88, 12], [1, -4, 'm'], [1.25, 0], [1.45, -8], [1.75, 0]],
    ham: [[0, 1], [0.15, 0.85], [0.7, 0.76], [0.92, 0.76], [1, 1.18, 'm'], [1.25, 1.1], [1.75, 1]],
  },
  scrapmaw_whip: {
    van: [[0, 0]], siet: [[0, 0]],
    ha: [[0.2, 0], [0.75, 0.17], [0.95, 0.17], [1.02, -0.22, 'm'], [1.17, -0.22], [1.35, 0], [2, 0]],
    lao: [[0.2, 0], [0.75, -0.75], [0.95, -0.85], [1.02, 0.7, 'm'], [1.1, 0.88, 'l'], [1.17, 0.88], [1.65, 0]],
    cui: [[0.2, 0], [0.75, -6], [0.95, 10], [1.1, 4], [1.65, 0]],
    ham: [[0.2, 1], [0.75, 1.1], [0.95, 0.8], [1.05, 1.18, 'm'], [1.35, 1.05], [1.65, 1]],
  },
  scrapmaw_sweep_near: {
    van: [[0, 0], [1.1, 35], [1.24, 35], [1.36, -20, 'l'], [1.42, -20], [2, 0]], siet: [[0, 0], [1.1, 0.06], [1.24, 0.06], [1.36, 0], [2, 0]],
    ha: [[0, 0], [1.1, -0.1], [1.36, 0], [2, 0]], lao: [[0, 0]],
    cui: [[0, 0], [1.1, 12], [1.24, 12], [1.36, 0], [2, 0]], ham: [[0, 1], [1.1, 0.78], [1.24, 0.78], [1.36, 1.15], [2, 1]],
  },
};
const NGHI = { van: 0, siet: 0, ha: 0, lao: 0, cui: 0, ham: 1 };
const thanCua = (name, T) => Object.fromEntries(Object.keys(NGHI).map((k) => [k, theoMoc(THAN[name][k], T)]));

// ---- Tay càng. Điểm [dọc theo vệt, ngang, cao] tính từ tâm trụ ----
const GOC_TAY = [1.3, 0.3, 0.55];
export function dangDam(T, D) {
  const xa = [D + 0.25, 0, SAN];
  const ngon = theoMoc([[0, [1.7, 0.3, 0.4]], [0.15, [3.1, 0.4, 0.7]], [0.7, [3.2, 1.0, 1.9]], [0.88, [2.95, 1.0, 1.9]], [0.92, [3.7, 0.25, 1.05], 'm'], [1, xa, 'l'], [1.45, xa], [1.75, [3.3, 0, 0.9]], [2.05, [1.7, 0.3, 0.4]]], T);
  const khuyu = theoMoc([[0, [1.5, 0.6, 0.45]], [0.15, [2.3, 1.3, 1.0]], [0.7, [1.0, 3.0, 2.3]], [0.88, [0.8, 3.1, 2.3]], [0.92, [2.0, 1.7, 1.4], 'm'], [0.98, [2.6, 0, SAN], 'l'], [1.25, [2.6, 0, SAN]], [1.45, [2.7, 0, 1.0]], [1.65, [2.3, 0.6, 1.1]], [2.05, [1.5, 0.6, 0.45]]], T);
  return { ngon, khuyu };
}
/** Các vòng của tay càng [dọc, ngang, cao, bán kính]. */
export function vongDam(T, D) {
  const { ngon, khuyu } = dangDam(T, D);
  const rung = T > 0.72 && T < 0.88 ? 0.03 * Math.sin(T * 260) : 0;
  const ngang = T > 1.09 && T < 1.3 ? 0.1 * Math.sin((T - 1.09) * 90) * (1 - (T - 1.09) / 0.21) : 0;
  const nang = T > 1.25 && T < 1.75 ? 1 : 0;
  const L = Math.hypot(ngon[0] - 1.3, ngon[1], ngon[2]);
  return Array.from({ length: SO_TAY }, (_, i) => {
    const u = i / (SO_TAY - 1);
    const p = cong([GOC_TAY, khuyu, tron(khuyu, ngon, 0.5).map((v, c) => (c === 2 && nang ? v + 0.15 : v)), ngon], u);
    if (T >= 0.99 && T <= 1.25 && p[0] > 2.6) p[2] = Math.min(p[2], SAN + 0.04);
    p[1] += ngang * Math.sin(Math.PI * u) + rung * u;
    return [...p, (0.42 - 0.12 * u) * Math.min(1, Math.sqrt(9 / Math.max(9, L)))];
  });
}
/** Quét càng bản tối thiểu: tay cong trong nón 120 độ, móng trễ sau khuỷu. Trả các vòng theo góc lệch so với giữa nón. */
export function vongQuet(T) {
  const g = theoMoc([[0, 20], [0.3, -30], [1.1, -68], [1.24, -70], [1.36, 62, 'l'], [1.42, 62], [1.6, 82, 'r'], [2.4, 82]], T);
  const vuon = theoMoc([[0, 0], [0.3, 0.6], [1.1, 0.8], [1.24, 0.8], [1.3, 1], [1.6, 1], [2.4, 0]], T);
  const tre = T > 1.24 && T < 1.4 ? 15 : 4;
  return Array.from({ length: SO_TAY }, (_, i) => {
    const u = i / (SO_TAY - 1);
    const a = (g - tre * u * u) * RAD;
    const d = 1.3 + (1.7 + (4 - 1.7) * vuon - 1.3) * u;
    return [Math.cos(a) * d, Math.sin(a) * d, 0.5 + 0.35 * Math.sin(Math.PI * u) * (T < 1.24 ? 1 : 0.2), 0.42 - 0.12 * u];
  });
}

// ---- Xúc tu đứt ----
const NAM = 1.02; // giây gốc bắt đầu dập xuống
/** Xúc tu đứt vung chậm quanh thân lúc nghỉ. Trả [dọc, ngang, cao] theo hướng mọc, u từ 0 tới 1. */
const vungNghi = (u, t, lech) => {
  const s = Math.sin((t * 2 * Math.PI) / 3.5 + lech);
  const s2 = Math.sin((t * 2 * Math.PI) / 2.3 + lech * 2);
  return [1.5 + 2.9 * Math.sin(u * 1.4), (0.3 + 1.5 * s) * u * u + 0.4 * s2 * u, 1.0 + 0.5 * Math.sin(Math.PI * u) * (1 + 0.3 * s2) - 0.62 * u];
};
/** Các vòng lúc Quật: dựng như đuôi bọ cạp rồi dập từ gốc ra ngọn. thap: cuộn phẳng trên sàn vì có xúc tu căng chắn ngang. */
export function vongQuat(T, D, g, t, lech, thap = false) {
  return CHO_TU.map(([v]) => {
    const u = kep(v);
    const nghi = vungNghi(u, t, lech);
    let dung = cong([[1.6, -0.2, 1.1], [2.5, -1.0, 2.4], [2.5, -1.9, 4.1], [1.3, -2.3, 5.4], [-0.3, -2.3, 5.5], [-1.4, -2.1, 4.6]], u); // vươn bên hông trống của đầu, ngọn cuộn ra sau
    if (thap) { const a = 5.4 * u; const r = 1.15 - 0.55 * u; dung = [2.7 + r * Math.sin(a) * 0.9, r * (Math.cos(a) - 1) + r, 0.5 + 0.2 * u]; }
    const nga = theoMoc([[0.75, 0], [0.95, 1]], T);
    if (!thap) { dung = [dung[0] - 0.6 * nga * u, dung[1], dung[2] - 0.3 * nga * u * u]; }
    const nam = [1.2 + (D - 1.2) * u, 0, u < 0.16 ? 1.0 + (SAN - 1.0) * mem(u / 0.16) : SAN];
    const k1 = mem((T - 0.2 - 0.12 * u) / 0.5);
    const k2 = kep((T - NAM + 0.045 - 0.07 * u) / 0.05) ** 2;
    let p = tron(tron(nghi, dung, k1), nam, k2);
    if (k2 > 0 && k2 < 1 && !thap) p[2] += 1.3 * Math.sin(Math.PI * k2) * u; // vòng qua trên đầu
    if (T > 0.75 && T < 0.95) p[1] += 0.06 * u * Math.sin(T * 200);
    if (T > 1.17 && T < 1.35) p[1] += 0.15 * Math.sin(Math.PI * kep((u - (T - 1.17) / 0.18 + 0.2) / 0.4)) * (u < 1 ? 1 : 0.3);
    if (T > 1.35) {
      p[2] += 0.32 * Math.sin(Math.PI * kep((T - 1.35) / 0.17)) * u;
      p = tron(p, vungNghi(u, t, lech), mem((T - 1.45 - 0.18 * u) / 0.5)); // co từ gốc, ngọn kéo lê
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
  let than = { ...NGHI };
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
        ngoanhTo = time - ngoanhLuc >= 2.5 ? 25 : 8;
        if (ngoanhTo === 25 || time - ngoanhLuc > 0.6) ngoanhLuc = time;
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
    const dich = chinh ? thanCua(chinh.name, chinh.T) : NGHI;
    const k = 1 - Math.exp(-dt / (chinh && chinh.T > 0.85 ? 0.012 : 0.06)); // lúc bung thì theo sát bảng, còn lại trộn mềm
    than = Object.fromEntries(Object.keys(NGHI).map((ten) => [ten, than[ten] + (dich[ten] - than[ten]) * k]));
    const muc = giam ? 0 : 1;
    const nhin = chinh ? chinh.goc : veNguoi;
    if (nhinNay === null) nhinNay = nhin;
    const lechNhin = goc(nhin - nhinNay);
    nhinNay += Math.max(-240 * RAD * dt, Math.min(240 * RAD * dt, lechNhin * (1 - Math.exp(-dt / 0.09))));
    camNay += ((chinh ? 0 : 1) - camNay) * (1 - Math.exp(-dt / 0.08));
    // Ngoảnh khi trúng, ngửa gầm khi đứt.
    const tN = time - ngoanhLuc;
    const ngoanh = tN < 0 || tN > 0.62 ? 0 : ngoanhBen * Math.min(ngoanhTo, chinh ? 8 : 25) * RAD * (tN < 0.12 ? mem(tN / 0.12) : 1 - mem((tN - 0.12) / 0.5));
    const gam = tuDut < 1.5 ? theoMoc([[0, 0], [0.08, 0], [0.35, 1], [1, 1], [1.4, 0]], tuDut) : 0;
    const mat = nhinNay - SO.dau.veCamera * camNay * Math.sin(nhinNay - HUONG_CAM) + ngoanh;
    const gDau = nhinNay + SO.dau.lech + Math.PI / 2 + ngoanh * 0.4;
    gDuoi ??= HUONG_CAM + SO.dau.lech + Math.PI / 2;
    const lech = goc(gDau - gDuoi);
    const vua = Math.max(-SO.lech * RAD, Math.min(SO.lech * RAD, lech));
    gDuoi += (lech - vua) * (1 - Math.exp(-dt / 0.1));
    const huongLao = chinh ? chinh.goc : nhinNay;
    const giat = tuDut < 0.3 ? -0.25 * Math.sin(Math.PI * kep(tuDut / 0.3)) : 0;
    const tho = giam ? null : time;
    const dang = { gDau: gDuoi + goc(gDau - gDuoi), gDuoi, van: than.van * RAD + (tuDut < 0.5 ? 20 * RAD * Math.sin(Math.PI * kep(tuDut / 0.5)) : 0), siet: than.siet, ha: than.ha, nga: [Math.cos(huongLao) * (than.lao + giat), Math.sin(huongLao) * (than.lao + giat)], tho };
    const hang = hangThan(dang);
    const cui = (than.cui - 35 * gam) * RAD;
    const ham = [than.ham + 0.2 * gam, than.ham + 0.12 * gam];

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
      if (!a.broken || time - n.dut < 0.08) {
        const g = gocXucTu(hang, ux, uz);
        const cung = chinh ? ux * Math.cos(chinh.goc) + uz * Math.sin(chinh.goc) : 0;
        const vong = SO.xucTu.vong - 0.1 * muc * nhipTho(time) + phanLuc * (cung > 0 ? 0.15 : -0.25);
        const tT = time - n.trung;
        const rung = muc * (0.03 + 0.05 * (1 - (mau[a.id] ?? 1) / Math.max(1, n.dau ??= mau[a.id] ?? 1)) + (tuCham < 0.25 ? 0.05 * (1 - tuCham / 0.25) : 0));
        xucTu[a.id] = hangTuCang(g, [ex, ez, eh], vong, (s, L) => {
          const vai = Math.sin(Math.PI * kep(s / L));
          let ngang = rung * vai * Math.sin(time * 38 + s * 1.7);
          if (tT >= 0 && tT < 0.45) { // chỗ trúng bật ngang, sóng chạy ra hai đầu 12 u mỗi giây
            const tat = (1 - tT / 0.45) ** 2 * kep(tT / 0.05);
            for (const d of [-1, 1]) ngang += 0.35 * tat * Math.exp(-(((s - n.cho - d * 12 * Math.max(0, tT - 0.05)) / 0.7) ** 2)) * (tT < 0.05 ? 0.5 : 1);
          }
          return [-uz * ngang, 0, ux * ngang];
        });
        continue;
      }
      // Đã đứt: đang quật, đang văng sau khi đứt, hay vung chậm.
      const lechNhip = a.id.charCodeAt(4) * 1.7;
      const quat = canhTay?.id === a.id ? canhTay : null;
      const goc0 = Math.atan2(uz, ux);
      let huong = goc0;
      let ds;
      if (quat) {
        const T = quat.T;
        const k = mem((T - 0.1) / 0.6) * (1 - mem((T - 1.6) / 0.6)) * (quat.huy === null ? 1 : 1 - mem(quat.huy / 0.4));
        huong = goc0 + goc(quat.goc - goc0) * k;
        const chan = boss.anchors.some((o) => !o.broken && Math.abs(goc(Math.atan2(SO.neo[o.id][1], SO.neo[o.id][0]) - quat.goc)) < 15 * RAD);
        ds = vongQuat(T, quat.D, null, time * muc, lechNhip, chan);
        if (quat.huy !== null) { const kh = mem(quat.huy / 0.35); ds = ds.map((p, i) => { const q = vungNghi(kep(CHO_TU[i][0]), time * muc, lechNhip); const v = tron(p, q, kh); v[2] += 1.2 * Math.sin(Math.PI * kh) * CHO_TU[i][0]; return v; }); } // bị hủy: hất lên rồi mới về, không đập sàn
      } else ds = CHO_TU.map(([u]) => vungNghi(kep(u), time * muc, lechNhip));
      const g = gocXucTu(hang, Math.cos(huong), Math.sin(huong));
      const tD = time - n.dut;
      const [c, s] = [Math.cos(huong), Math.sin(huong)];
      const L = quat ? 9 : 6.6;
      xucTu[a.id] = ds.map(([d, ng, h], i) => {
        const u = kep(CHO_TU[i][0]);
        let p = [d * c - ng * s, h, d * s + ng * c];
        if (tD < 1.5) { // bật về như dây chun, quất ba vòng nhỏ dần rồi rơi
          const cang = [ux * (1.4 + (xa - 1.4) * u), g[1] + (eh - g[1]) * u, uz * (1.4 + (xa - 1.4) * u)];
          const bat = cong([[1.2, 1.2], [1.5, 2.8], [0.2, 4.2], [-1.9, 4.0], [-2.7, 2.9]], u);
          const bien = theoMoc([[0.3, 2.5], [0.57, 1.8], [0.84, 1.2], [1.1, 0.3]], tD) * u;
          const vg = ((tD - 0.3) / 0.27) * Math.PI * 2 - 1.6 * u;
          const ngoai = mem((tD - 0.28) / 0.25); // văng khỏi lưng rồi quất ở phía ngoài thân cho người chơi thấy
          const quay = [bat[0] * (1 - ngoai) + (1.4 + 2.9 * u) * ngoai + 0.4 * bien * Math.cos(vg), bat[1] * (1 - ngoai) + (1.3 + 1.5 * u) * ngoai + 0.35 * bien * Math.cos(vg * 0.5), bien * Math.sin(vg)];
          const vang = [ux * quay[0] - uz * quay[2], Math.max(0.35, quay[1]), uz * quay[0] + ux * quay[2]];
          p = tron(tron(cang, vang, mem((tD - 0.08 - 0.05 * u) / 0.17)), p, mem((tD - 1.1) / 0.4));
        }
        const kg = mem(u / 0.12); // gốc luôn dính thân
        const q = tron([g[0], g[1], g[2]], p, kg);
        return [q[0], Math.max(0.3, q[1]), q[2], dayTu(u * L, L, g[3], 0.3)];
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
        const hangTay = ds.map(([d, ng, h, r]) => [d * c - ng * s, h, d * s + ng * c, r]);
        const [a, b] = [hangTay.at(-2), hangTay.at(-1)];
        let huong = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
        if (t.name === 'scrapmaw_stab' && t.T > 0.2 && t.T < 1.5) huong = [c, t.T < 0.9 ? -0.12 : 0, s]; // móng chĩa đúng vệt
        cang = { hang: hangTay, huong, chum: t.name === 'scrapmaw_stab' ? theoMoc([[0.15, 0], [0.7, 0.4], [0.88, 1], [0.95, 0.5], [1, 0.2], [1.5, 0.6], [2, 1]], t.T) : 0.2 };
      }
    }
    const trang = Object.fromEntries(Object.entries(neoCu).map(([id, n]) => [id, mucChop(time - n.chop) * (giam ? 0.5 : 1)]));
    return { dang, mat, cui, ham, hang, xucTu, cang, trang, cham, rungTam: giam || tuCham > 0.25 ? 0 : 0.05 * (1 - tuCham / 0.25) * Math.sin(time * 70), tay };
  }
  return { capNhat };
}
