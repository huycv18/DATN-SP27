// Dáng theo trạng thái người chơi. Chỉ đọc, không đổi mô phỏng. Góc tính bằng radian.
const gioi = (v, a, b) => Math.min(b, Math.max(a, v));

// Hướng trên map (x, z) sang góc quay của model: trục Z của game ngược với three.js.
export const gocMat = (fx, fz) => Math.atan2(fx, -fz);

// pl: ctx.player hoặc người ở cảng. dung: đứng trên sàn (cảng), không lơ lửng. yen: bật Giảm chuyển động.
// haiTay: tay trái đưa vào đỡ dụng cụ (khoan). Không thì tay trái chỉ co nhẹ, tay phải cầm.
export function dangCua(pl, time, { dung = false, yen = false, tay = 0, haiTay = true } = {}) {
  const v = Math.hypot(pl.vx ?? 0, pl.vz ?? 0);
  const goc = gocMat(pl.faceX ?? 1, pl.faceZ ?? 0);
  const nhip = yen ? 0 : Math.sin(time * 1.9);
  const nhip2 = yen ? 0 : Math.sin(time * 1.3 + 1);
  if (dung) {
    const buoc = yen || v < 0.2 ? 0 : Math.sin(time * 11) * 0.45;
    return { goc, nga: 0, huongNga: 0, nang: 0, vaiP: -buoc * 0.7 - tay * 1.1, vaiT: buoc * 0.7 - tay * 1.1, khuyu: -0.15 - tay * 0.5, hongP: buoc, hongT: -buoc, goiP: Math.max(0, -buoc) * 1.2, goiT: Math.max(0, buoc) * 1.2, dang: 0, run: 0, toc: gioi((v - 1.5) / 4, 0, 1) * 0.2 * (1 + (yen ? 0 : Math.sin(time * 9) * 0.15)), gocToc: goc };
  }
  const nhanh = pl.dashing ? 1 : gioi(v / 6, 0, 1);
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
  const nga = choang ? 0.25 : nhanh * (pl.dashing ? 0.75 : 0.42) + tha * 0.16;
  const toi = Math.cos(huongNga) * nhanh;
  return {
    goc, nga, huongNga, tha, nang: nhip * 0.018 * (1 - tha) + nhip3 * 0.08 * tha,
    vaiP: ngat ? -2.2 : -0.25 - lamViec * 1.15 + toi * 0.5 + nhip2 * 0.06 + tha * (-0.4 + nhip * 0.14),
    vaiT: ngat ? -2.2 : -0.1 - lamTrai * 1.15 + toi * 0.6 - nhip2 * 0.06 + tha * (-0.15 - nhip * 0.14),
    khuyu: ngat ? -1.5 : -0.35 - lamViec * 0.35 - tha * 0.3,
    hongP: -0.22 + toi * 0.45 + nhip * 0.05 + tha * (-0.35 + nhip2 * 0.12), hongT: 0.08 + toi * 0.4 - nhip * 0.05 + tha * (0.2 - nhip2 * 0.12),
    goiP: 0.5 - toi * 0.15 + tha * 0.55, goiT: 0.3 + toi * 0.1 + tha * 0.35,
    vao: tay && haiTay && !ngat && !choang ? lamViec * 0.6 : 0,
    dang: choang ? 0.7 : 0.12 + tha * 0.4, run: ngat && !yen ? Math.sin(time * 26) * 0.04 : lac * 0.07 * tha,
  };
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
    if (ten === 'goc' || ten === 'huongNga' || ten === 'gocToc') {
      const c = cu[ten] ?? v;
      const d = Math.atan2(Math.sin(v - c), Math.cos(v - c));
      ra[ten] = c + d * (ten === 'goc' ? kMat : ten === 'gocToc' ? kToc : k);
    } else ra[ten] = (cu[ten] ?? v) + (v - (cu[ten] ?? v)) * (ten === 'toc' ? kToc : k);
  }
  return ra;
}

export function datDang({ khop }, d) {
  khop.xoay.rotation.y = d.goc;
  khop.xoay.position.y = d.nang;
  khop.xoay.rotation.z = d.run;
  // Ngả quanh trục nằm ngang vuông góc với hướng ngả.
  const s2 = Math.sin(d.nga / 2);
  khop.nga.quaternion.set(s2 * Math.cos(d.huongNga), 0, -s2 * Math.sin(d.huongNga), Math.cos(d.nga / 2));
  for (const [ten, s] of [['T', 1], ['P', -1]]) {
    khop[`vai${ten}`].rotation.set(d[`vai${ten}`], 0, s * d.dang - (ten === 'T' ? d.vao ?? 0 : 0));
    khop[`khuyu${ten}`].rotation.x = d.khuyu;
    khop[`hong${ten}`].rotation.set(d[`hong${ten}`], 0, s * d.dang * 0.35);
    khop[`goi${ten}`].rotation.x = d[`goi${ten}`];
  }
  // Đứng và đi chậm thì tóc ôm lưng, chạy thì đuôi lệch khỏi thân tối đa khoảng 20 độ. Tóc chỉ hất ra sau (góc x không âm) và văng ngang phía sau lưng lúc quay người, nên không cắt vào thân.
  if (khop.toc1) {
    const van = 0.12 * Math.sin((d.gocToc ?? d.goc) - d.goc);
    khop.toc1.rotation.set(Math.max(0, d.toc ?? 0), 0, van);
    khop.toc2.rotation.set(Math.max(0, d.toc ?? 0) * 0.6, 0, van);
  }
}
export const DANG_THANG = { goc: 0, nga: 0, huongNga: 0, nang: 0, vaiP: 0, vaiT: 0, khuyu: 0, hongP: 0, hongT: 0, goiP: 0, goiT: 0, dang: 0, run: 0 };
