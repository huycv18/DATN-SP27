// Dáng theo trạng thái người chơi. Chỉ đọc, không đổi mô phỏng. Góc tính bằng radian.
const gioi = (v, a, b) => Math.min(b, Math.max(a, v));

// Hướng trên map (x, z) sang góc quay của model: trục Z của game ngược với three.js.
export const gocMat = (fx, fz) => Math.atan2(fx, -fz);

// Đưa vài khớp của d về dáng muc, k từ 0 đến 1.
const ve = (d, muc, k = 1) => { for (const [ten, v] of Object.entries(muc)) d[ten] += (v - d[ten]) * k; };

// Cộng thêm một phần ngả về hướng goc (tương đối so với hướng mặt, 0 là ra trước).
function ngaThem(d, goc, them) {
  const [f, s] = [d.nga * Math.cos(d.huongNga) + them * Math.cos(goc), d.nga * Math.sin(d.huongNga) + them * Math.sin(goc)];
  d.nga = Math.hypot(f, s);
  if (d.nga > 1e-6) d.huongNga = Math.atan2(s, f);
}

// Đứng yên trên 5 giây thì có cử chỉ riêng (ho-so-nhan-vat.md mục 7), cứ 8 giây một lần.
const CU_CHI = {
  viet: [ // vươn vai rồi che tay nhìn xa
    { dai: 1.6, nga: -0.14, muc: { vaiP: -2.7, vaiT: -2.75, khuyuP: -0.25, khuyuT: -0.25, dang: 0.4, dauX: -0.28, hongP: 0.1, hongT: 0.15, goiP: 0.2, goiT: 0.2 } },
    { dai: 1.8, nga: 0.06, muc: { vaiT: -2.0, khuyuT: -1.9, dangT: -0.6, dauX: -0.1, dauY: -0.25 } },
  ],
  niamh: [ // đưa cổ tay lên liếc đồng hồ Oxy
    { dai: 2.4, nga: 0.1, muc: { vaiT: -0.8, khuyuT: -2.1, dang: 0.15, dangT: 0.55, dauX: 0.4, dauY: -0.55, hongP: -0.1, hongT: -0.35, goiP: 0.3, goiT: 0.8 } },
  ],
  jonas: [ // khoanh tay trên bụng, rồi đẩy gọng kính
    { dai: 3, nga: -0.04, muc: { vaiP: -0.75, vaiT: -0.75, khuyuP: -1.7, khuyuT: -1.7, dangP: -0.35, dangT: -0.35, dauX: 0.12 } },
    { dai: 1.4, nga: 0.04, muc: { vaiP: -1.35, khuyuP: -2.2, dangP: -0.3, dauX: 0.2 } },
  ],
  mei: [ // vỗ balo hai cái, rồi nhìn quanh
    { dai: 1.8, nga: 0.05, muc: { vaiP: 0.7, khuyuP: -1.2, dangP: 0.35, dauX: -0.05, dauY: 0.6 } },
    { dai: 1.8, nga: 0, muc: { dauY: -0.75, dauX: -0.12 } },
  ],
};
function cuChi(d, id, giay) {
  if (giay < 5) return;
  let t = (giay - 5) % 8;
  for (const c of CU_CHI[id] ?? []) {
    if (t < c.dai) {
      const k = Math.min(1, t / 0.35, (c.dai - t) / 0.35);
      ve(d, c.muc, k);
      ngaThem(d, 0, c.nga * k);
      return;
    }
    t -= c.dai;
  }
}

// pl: ctx.player hoặc người ở cảng. dung: đứng trên sàn (cảng), không lơ lửng. yen: bật Giảm chuyển động.
// haiTay: tay trái đưa vào đỡ dụng cụ (khoan). Không thì tay trái chỉ co nhẹ, tay phải cầm.
// viec: đang làm gì, từ viec.mjs. id: ai, để chọn cử chỉ riêng.
export function dangCua(pl, time, { dung = false, yen = false, tay = 0, haiTay = true, viec = {}, id = null } = {}) {
  const v = Math.hypot(pl.vx ?? 0, pl.vz ?? 0);
  const goc = gocMat(pl.faceX ?? 1, pl.faceZ ?? 0);
  const nhip = yen ? 0 : Math.sin(time * 1.9);
  const nhip2 = yen ? 0 : Math.sin(time * 1.3 + 1);
  if (dung) {
    // Đi thì chúi 4 độ, chạy thì 10 độ (Việt 2 và 5, buoc.mjs đưa hông lên để cả người nghiêng từ cổ chân), không bao giờ ngả sau. Bưng thùng thì hai tay ôm sát bụng. Đứng thì vai và đầu nhấp nhô theo nhịp thở. Chân, hông và tay vung do buoc.mjs đặt.
    const tho = v < 0.2 ? nhip * 0.05 : 0;
    const d = { goc, nga: 0, huongNga: 0, nang: 0, vaiP: -tay * 0.12 + tho, vaiT: -tay * 0.12 + tho, khuyuP: -0.15 - tay * 1.42, khuyuT: -0.15 - tay * 1.42, dangP: 0, dangT: 0, dauX: tho * 0.4, dauY: 0, hongP: 0, hongT: 0, goiP: 0, goiT: 0, dang: 0, vao: 0, run: 0, toc: gioi((v - 0.8) / 4, 0, 1) * 0.24 * (1 + (yen ? 0 : Math.sin(time * 9) * 0.15)), gocToc: goc };
    const da = ((viec.gia?.x ?? 0) * (pl.faceX ?? 1) + (viec.gia?.z ?? 0) * (pl.faceZ ?? 0)) / 16; // lấy đà thì chúi thêm, hãm thì thẳng người lại
    ngaThem(d, 0, Math.max(0, gioi(v / 1.4, 0, 1) * (id === 'viet' ? 0.035 : 0.07) + gioi((v - 1.4) / 0.9, 0, 1) * (id === 'viet' ? 0.052 : 0.105) + 0.08 * gioi(da, -1, 1)));
    // Đầu quay tới hướng muốn đi trước, thân theo sau.
    const lech = pl.nhinX === undefined ? 0 : gocMat(pl.nhinX, pl.nhinZ) - goc;
    d.dauY = gioi(Math.atan2(Math.sin(lech), Math.cos(lech)), -0.8, 0.8);
    if (viec.giu) { ve(d, { vaiP: -1.2 + nhip2 * 0.15, vaiT: -1.2 - nhip2 * 0.15, khuyuP: -0.4, khuyuT: -0.4, dauX: 0.2 }); ngaThem(d, 0, 0.18); }
    if (viec.nhat > 0) { ve(d, { vaiP: -1.45, vaiT: -1.45, khuyuP: -0.05, khuyuT: -0.05 }, viec.nhat); ngaThem(d, 0, (0.13 * tay + 0.2) * viec.nhat); } // đưa ra hay đón lấy hàng
    return d;
  }
  const nhanh = pl.dashing ? 1 : gioi(v / 4.8, 0, 1);
  const lamViec = pl.hold || pl.aiming ? 1 : tay * 0.55; // tay: đang cầm dụng cụ
  const lamTrai = pl.hold || haiTay || !tay ? lamViec : lamViec * 0.3;
  const ngat = pl.mode === 'suffocating';
  const choang = pl.mode === 'stunned' || (pl.stunTime ?? 0) > 0;
  // Đứng yên trong không gian thì thả lơ lửng: người trôi lên xuống, ngả chậm quanh, tay dang, chân co lệch nhau (Lead 2026-12-24).
  const nhip3 = yen ? 0 : Math.sin(time * 2.094); // dập dềnh 3 giây một nhịp
  const lac = yen ? 0 : Math.sin(time * 1.46 + 1); // nghiêng qua lại, lệch nhịp với dập dềnh
  const tha = (1 - nhanh) * (1 - lamViec * 0.6) * (choang || ngat ? 0 : 1);
  // Nghiêng về phía đang bay, tính theo hướng mặt để bay lùi thì ngả lưng.
  const huongNga = v > 0.3 ? gocMat(pl.vx, pl.vz) - goc : 0.5 + (yen ? 0 : Math.sin(time * 0.45) * 1.3);
  const nga = choang ? 0.25 : nhanh * (pl.dashing ? 1.05 : 0.42) + tha * 0.16;
  const toi = Math.cos(huongNga) * nhanh;
  const d = {
    goc, nga, huongNga, tha, nang: nhip * 0.018 * (1 - tha) + nhip3 * 0.08 * tha,
    vaiP: ngat ? -2.2 : -0.25 - lamViec * 1.15 + toi * 0.5 + nhip2 * 0.06 + tha * (-0.4 + nhip * 0.14),
    vaiT: ngat ? -2.2 : -0.1 - lamTrai * 1.15 + toi * 0.6 - nhip2 * 0.06 + tha * (-0.15 - nhip * 0.14),
    khuyuP: ngat ? -1.5 : -0.35 - lamViec * 0.35 - tha * 0.3, khuyuT: ngat ? -1.5 : -0.35 - lamViec * 0.35 - tha * 0.3, dangP: 0, dangT: 0, dauX: 0, dauY: 0,
    hongP: -0.22 + toi * 0.45 + nhip * 0.05 + tha * (-0.35 + nhip2 * 0.12), hongT: 0.08 + toi * 0.4 - nhip * 0.05 + tha * (0.2 - nhip2 * 0.12),
    goiP: 0.5 - toi * 0.15 + tha * 0.55, goiT: 0.3 + toi * 0.1 + tha * 0.35,
    vao: tay && haiTay && !ngat && !choang ? lamViec * 0.6 : 0,
    dang: choang ? 0.7 : 0.12 + tha * 0.4, run: ngat && !yen ? Math.sin(time * 26) * 0.04 : lac * 0.07 * tha,
  };
  if (ngat || choang) return d;
  // Lấy đà thì gập tới, vào cua thì nghiêng vào trong, hãm thì ngửa ra: đều là ngả theo gia tốc.
  const a = Math.hypot(viec.gia?.x ?? 0, viec.gia?.z ?? 0);
  if (a > 1 && !pl.dashing) ngaThem(d, gocMat(viec.gia.x, viec.gia.z) - goc, 0.34 * gioi(a / 16, 0, 1));
  if (pl.dashing) { ve(d, { vaiP: 0.3, vaiT: 0.3, khuyuP: -0.05, khuyuT: -0.05, hongP: 0.12, hongT: 0.2, goiP: 0.05, goiT: 0.05, dang: 0.02, vao: 0 }); return d; }
  if (pl.mode === 'braking' && v > 0.5) ve(d, { hongP: -1.05, hongT: -0.8, goiP: 0.35, goiT: 0.25, dang: 0.8, vaiT: -0.55, khuyuT: -0.2 }, gioi(v / 3, 0, 1));
  if (viec.keo) { // kéo buồng: người đổ về trước, tay vòng ra sau giữ dây, chân đạp
    const dap = yen ? 0 : Math.sin(time * 4.2) * 0.35 * gioi(v / 2, 0, 1);
    ve(d, { vaiP: 0.6, vaiT: 0.75, khuyuP: -0.35, khuyuT: -0.3, hongP: -0.35 + dap, hongT: 0.2 - dap, goiP: 0.6, goiT: 0.6, dang: 0.15, vao: 0 }, 0.9);
    ngaThem(d, 0, 0.32);
  }
  if (viec.tia !== null && viec.tia !== undefined) { // Tether: hai chân đạp, người ngả sau, căng dần theo thanh bắt
    ve(d, { vaiP: -1.5, vaiT: -1.35, khuyuP: -0.15, khuyuT: -0.3, hongP: -0.85, hongT: -0.4, goiP: 0.5, goiT: 0.9, dang: 0.2, vao: 0.45 });
    ngaThem(d, Math.PI, 0.2 + 0.3 * viec.tia);
  }
  if (viec.khoan === 'khoan') { ve(d, { vaiP: -1.35, vaiT: -1.3, khuyuP: -0.45, khuyuT: -0.4, vao: 0.55, hongP: -0.5, hongT: 0.25 }); ngaThem(d, 0, 0.16); } // hai tay ghì khoan
  if (viec.khoan === 'cat') { ve(d, { vaiP: -1.45, khuyuP: -0.1, vaiT: -1.95, khuyuT: -1.9, dangT: -0.75, dauX: 0.15, dauY: 0.3 }); ngaThem(d, Math.PI, 0.08); } // một tay cắt, tay kia che mặt
  if (viec.giu === 'recall') ve(d, { vaiT: -2.95, khuyuT: -0.08, dangT: 0.08, dauX: -0.3 });
  else if (viec.giu === 'bottle') ve(d, { vaiT: -1.7, khuyuT: -2.0, dauX: 0.1 });
  else if (viec.giu) { ve(d, { vaiT: -1.35 + nhip2 * 0.15, khuyuT: -0.25, vaiP: -1.2 - nhip2 * 0.15, khuyuP: -0.3, dauX: 0.15 }); ngaThem(d, 0, 0.25); } // mở hòm, lấy Oxy, bắt tay, móc buồng, mở cửa
  if (viec.nhat > 0) { ve(d, { vaiT: -1.55, khuyuT: -0.05, hongT: 0.5 }, viec.nhat); ngaThem(d, 0, 0.3 * viec.nhat); }
  if (!yen) cuChi(d, id, viec.dung ?? 0);
  return d;
}

/** Cú giật ngắn cộng thẳng lên dáng đã làm mượt: bắn, trúng đòn, rung khoan. Giảm chuyển động thì không có. */
export function congXung(goc, pl, viec, time) {
  const d = { ...goc, doiX: 0, doiZ: 0 };
  const lui = (xa) => { d.doiX -= Math.sin(d.goc) * xa; d.doiZ -= Math.cos(d.goc) * xa; };
  if (viec.khoan === 'khoan') { d.run += Math.sin(time * 60) * 0.02; lui(Math.sin(time * 47) * 0.008); }
  if (viec.tia > 0) d.run += Math.sin(time * 40) * 0.03 * viec.tia;
  if (viec.sung && viec.ban < viec.sung.BodyTime) { // thân ngả ra sau, tay co lại theo súng. Người lùi thật nằm ở mô phỏng
    const e = 1 - viec.ban / viec.sung.BodyTime;
    const nga = ((viec.sung.BodyTiltDeg * Math.PI) / 180) * e;
    ngaThem(d, Math.PI, nga);
    d.vaiP -= nga * 1.2;
    d.khuyuP -= nga * 1.6;
  }
  if (viec.dau >= 0 && viec.dau < 0.25) { // gập bụng, bật theo hướng đòn đẩy
    const e = Math.sin(Math.PI * Math.min(1, 0.25 + (0.75 * viec.dau) / 0.25));
    for (const s of ['P', 'T']) { d[`hong${s}`] -= 1.1 * e; d[`goi${s}`] += 0.7 * e; d[`vai${s}`] -= 0.6 * e; }
    d.dauX += 0.35 * e;
    const L = Math.hypot(viec.day.x, viec.day.z);
    if (L > 1e-6) {
      d.doiX += (viec.day.x / L) * 0.12 * e;
      d.doiZ -= (viec.day.z / L) * 0.12 * e;
      ngaThem(d, gocMat(viec.day.x, viec.day.z) - d.goc, 0.35 * e);
    }
  }
  return d;
}

// Kéo dáng cũ về dáng mới cho mượt. Góc mặt đi đường ngắn nhất.
export function tronDang(cu, moi, dt) {
  if (!cu) return { ...moi };
  const ra = {};
  // Vừa thả phím thì còn ngả theo đà, về thế lơ lửng chậm hơn lúc vào thế bay.
  const k = 1 - Math.exp((moi.tha > (cu.tha ?? 0) + 0.02 ? -2.5 : -10) * dt);
  const kMat = 1 - Math.exp(-22 * dt);
  const kToc = 1 - Math.exp(-5 * dt); // tóc trễ hơn người
  for (const [ten, v] of Object.entries(moi)) {
    if (ten === 'nga') continue;
    if (ten === 'huongNga') { // độ ngả và hướng ngả đi cùng nhau như một véc tơ, đổi chiều thì đi qua thẳng đứng chứ không xoay vòng
      const [f, s] = [Math.cos, Math.sin].map((h) => { const c = cu.nga * h(cu.huongNga); return c + (moi.nga * h(v) - c) * k; });
      ra.nga = Math.hypot(f, s);
      ra.huongNga = ra.nga > 1e-6 ? Math.atan2(s, f) : v;
    } else if (ten === 'goc' || ten === 'gocToc') {
      const c = cu[ten] ?? v;
      const d = Math.atan2(Math.sin(v - c), Math.cos(v - c));
      ra[ten] = c + d * (ten === 'goc' ? kMat : ten === 'gocToc' ? kToc : k);
    } else ra[ten] = (cu[ten] ?? v) + (v - (cu[ten] ?? v)) * (ten === 'toc' ? kToc : k);
  }
  return ra;
}

export function datDang({ khop }, d) {
  khop.xoay.rotation.y = d.goc;
  khop.xoay.position.set(d.doiX ?? 0, d.nang, d.doiZ ?? 0);
  khop.dau.rotation.set(d.dauX, d.dauY, 0);
  khop.xoay.rotation.z = d.run;
  khop.than.rotation.y = d.van ?? 0;
  // Ngả quanh trục nằm ngang vuông góc với hướng ngả.
  const s2 = Math.sin(d.nga / 2);
  khop.nga.quaternion.set(s2 * Math.cos(d.huongNga), 0, -s2 * Math.sin(d.huongNga), Math.cos(d.nga / 2));
  for (const [ten, s] of [['T', 1], ['P', -1]]) {
    // Khớp vai xoay quanh trục thân, nhiều hơn hông (buoc.mjs).
    const vai = khop[`vai${ten}`];
    const cho = vai.userData.cho ??= vai.position.clone();
    const [sv, cv] = [Math.sin(d.vaiXoay ?? 0), Math.cos(d.vaiXoay ?? 0)];
    vai.position.set(cho.x * cv + cho.z * sv, cho.y, cho.z * cv - cho.x * sv);
    khop[`vai${ten}`].rotation.set(d[`vai${ten}`], 0, s * (d.dang + d[`dang${ten}`]) - (ten === 'T' ? d.vao : 0));
    khop[`khuyu${ten}`].rotation.x = d[`khuyu${ten}`];
    khop[`hong${ten}`].rotation.set(d[`hong${ten}`], d[`mui${ten}`] ?? 0, d[`xoe${ten}`] ?? s * d.dang * 0.35, 'YXZ'); // xoe, mui: buoc.mjs tính cho chân ghim trên sàn
    khop[`goi${ten}`].rotation.x = d[`goi${ten}`];
  }
  // Đứng và đi chậm thì tóc ôm lưng, chạy thì đuôi lệch khỏi thân tối đa khoảng 20 độ. Tóc chỉ hất ra sau (góc x không âm) và văng ngang phía sau lưng lúc quay người, nên không cắt vào thân.
  if (khop.toc1) {
    const van = 0.12 * Math.sin((d.gocToc ?? d.goc) - d.goc);
    let tong = 0; // góc cộng dồn từ gốc: khúc trên hất ra sau, khúc dưới rủ lại vì nặng, không khúc nào gập vào lưng
    for (const [i, phan] of [1.25, 0.55, -0.3, -0.65].entries()) {
      const x = Math.max(-tong, (d.toc ?? 0) * phan + (d.tocX?.[i] ?? 0));
      tong += x;
      khop[`toc${i + 1}`].rotation.set(x, 0, van * 0.5 + (d.tocZ?.[i] ?? 0));
    }
  }
}
export const DANG_THANG = { goc: 0, nga: 0, huongNga: 0, nang: 0, vaiP: 0, vaiT: 0, khuyuP: 0, khuyuT: 0, dangP: 0, dangT: 0, dauX: 0, dauY: 0, hongP: 0, hongT: 0, goiP: 0, goiT: 0, dang: 0, vao: 0, run: 0 };
