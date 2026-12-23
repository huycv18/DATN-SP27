// Phần chung của hai người: khung khớp, đầu, tay, chân, mũ, ba lô. Số đo từng người ở viet.mjs và niamh.mjs.

// Cây khớp: xoay (hướng mặt) > nga (nghiêng theo đường bay, trục ở giữa người) > thân, đầu, tay, chân, lưng.
export function khungKhop(k, so) {
  const goc = k.nhom(null, [0, 0, 0], 'goc');
  const xoay = k.nhom(goc, [0, 0, 0], 'xoay');
  const nga = k.nhom(xoay, [0, 0.5, 0], 'nga');
  const than = k.nhom(nga, [0, -0.5, 0], 'than');
  const khop = { goc, xoay, nga, than, dau: k.nhom(than, [0, so.dau.y, 0], 'dau'), lung: k.nhom(than, so.lung, 'lung') };
  for (const [ten, s] of [['T', 1], ['P', -1]]) {
    khop[`vai${ten}`] = k.nhom(than, [s * so.tay.x, so.tay.y, 0], `vai${ten}`);
    khop[`khuyu${ten}`] = k.nhom(khop[`vai${ten}`], [0, -so.tay.tren, 0], `khuyu${ten}`);
    khop[`hong${ten}`] = k.nhom(than, [s * so.chan.x, so.chan.y, 0], `hong${ten}`);
    khop[`goi${ten}`] = k.nhom(khop[`hong${ten}`], [0, -so.chan.dui, 0], `goi${ten}`);
  }
  return khop;
}
export const HAI_BEN = [['T', 1], ['P', -1]];

// Mặt: Art chưa có ảnh mặt rời, nên mắt, mày, miệng là khối nhỏ.
export function matNguoi(k, dau, { da, toc, r = 0.042, cao = 0.05, mayDay = 0.004 }) {
  k.dat(dau, k.cau(r, cao, r), da);
  k.dat(dau, k.cau(0.007, 0.012, 0.009), da, [r, -0.004, -0.002]);
  k.dat(dau, k.cau(0.007, 0.012, 0.009), da, [-r, -0.004, -0.002]);
  k.dat(dau, k.cau(0.006, 0.009, 0.008), da, [0, -0.008, r]);
  // Tóc ôm sau và trên đầu, viền trán, chừa mặt.
  k.dat(dau, k.cau(r * 1.1, cao * 1.02, r * 1.05), toc, [0, 0.009, -0.009]);
  k.dat(dau, k.cau(r * 1.04, cao * 0.5, r * 0.98), toc, [0, cao * 0.74, r * 0.12], { xoay: [0.25, 0, 0] });
  for (const s of [1, -1]) {
    k.dat(dau, k.cau(0.0065, 0.005, 0.004), 'net', [s * 0.017, 0.002, r * 0.93], { phang: true });
    k.dat(dau, k.hop(0.018, mayDay, 0.006), 'net', [s * 0.017, 0.014, r * 0.9], { phang: true, xoay: [0, s * 0.35, s * 0.08] });
  }
  k.dat(dau, k.hop(0.018, 0.003, 0.004), 'moi', [0, -0.026, r * 0.84], { phang: true });
}

export function muKinh(k, dau, { r, nhan }) {
  const ho = 1.08; // nửa góc mở của kính, radian
  k.dat(dau, new k.T.SphereGeometry(r, 28, 20, 0, Math.PI * 2, ho, Math.PI - ho).rotateX(Math.PI / 2), 'vai');
  k.dat(dau, new k.T.SphereGeometry(r * 0.94, 28, 20, 0, Math.PI * 2, ho, Math.PI - ho).rotateX(Math.PI / 2), 'kinhTrong', [0, 0, 0], { phang: true });
  k.dat(dau, k.vong(r * Math.sin(ho), r * 0.09), nhan, [0, 0, r * Math.cos(ho)]);
  const kinh = k.dat(dau, new k.T.SphereGeometry(r * 0.97, 28, 12, 0, Math.PI * 2, 0, ho).rotateX(Math.PI / 2), 'kinh', [0, 0, 0], { duc: 0.1, phang: true });
  kinh.renderOrder = 2;
  k.dat(dau, k.cau(r * 0.09, r * 0.2, r * 0.03), 'loe', [r * 0.5, r * 0.42, r * 0.74], { phang: true, xoay: [-0.4, 0.55, 0.6] });
  for (const s of [1, -1]) {
    k.dat(dau, k.hop(r * 0.36, r * 0.52, r * 0.46), 'xam', [s * r * 1.02, -r * 0.04, 0]);
    k.dat(dau, k.hop(r * 0.2, r * 0.34, r * 0.1), 'den', [s * r * 1.05, -r * 0.04, r * 0.22], { phang: true });
  }
  k.dat(dau, k.vong(r * 0.76, r * 0.15), 'xam', [0, -r * 0.88, 0], { xoay: [Math.PI / 2, 0, 0] });
}

// Tay: tren và duoi là dáng [y tính từ khớp, bán kính].
export function canhTay(k, khop, ten, { tren, duoi, mauTren = 'vai', mauDuoi = 'vai', mauTay = 'navy', banTay, dai = [] }) {
  k.dat(khop[`vai${ten}`], k.tien(tren), mauTren);
  k.dat(khop[`khuyu${ten}`], k.tien(duoi), mauDuoi);
  for (const [cho, y0, y1, mau, nho] of dai) {
    k.dat(khop[`${cho}${ten}`], k.dai(cho === 'vai' ? tren : duoi, y0, y1, { nho }), mau);
  }
  const s = ten === 'T' ? 1 : -1;
  const [y, r, cao] = banTay;
  k.dat(khop[`khuyu${ten}`], k.cau(r, cao, r * 1.2), mauTay, [0, y, 0]);
  k.dat(khop[`khuyu${ten}`], k.cau(r * 0.4, cao * 0.5, r * 0.45), mauTay, [-s * r * 0.75, y + cao * 0.15, r * 0.8], { xoay: [-0.35, 0, s * 0.3] });
}

export function canhChan(k, khop, ten, { dui, ong, dai = [], goi, giay, mau = 'vai', de = 'aoLot' }) {
  k.dat(khop[`hong${ten}`], k.tien(dui), mau);
  k.dat(khop[`goi${ten}`], k.tien(ong), mau);
  for (const [cho, y0, y1, m, nho] of dai) k.dat(khop[`${cho}${ten}`], k.dai(cho === 'hong' ? dui : ong, y0, y1, { nho }), m);
  if (goi) k.dat(khop[`goi${ten}`], k.hop(goi[0], goi[1], 0.022, 0.5), 'goi', [0, 0, goi[2]]);
  const { y, r, dai: d } = giay; // y: gót so với gối
  k.dat(khop[`goi${ten}`], k.tien([[y + 0.02, r * 0.95], [y + 0.045, r * 0.85], [y + 0.07, r * 0.72]]), 'navy');
  k.dat(khop[`goi${ten}`], k.hop(r * 2, 0.04, d, 0.6), 'navy', [0, y + 0.024, d * 0.24]);
  k.dat(khop[`goi${ten}`], k.hop(r * 2.1, 0.013, d * 1.04, 0.45), de, [0, y + 0.0065, d * 0.24]);
}

// Ba lô, đèn, ăng ten là ba khối rời ở điểm neo lưng: nâng cấp thì thay từng nhóm.
export function doLung(k, lung, { w, h, d, nhan, den, ang, r, dayX }) {
  const lo = k.nhom(lung, [0, 0, 0], 'cargo');
  k.dat(lo, k.hop(w, h, d, 0.38), 'vai');
  k.dat(lo, k.hop(w * 1.03, h * 0.3, d * 1.05, 0.5), nhan, [0, h * 0.37, 0]);
  k.dat(lo, k.hop(w * 0.15, h * 1.03, d * 1.09, 0.34), 'navy', [dayX, 0, 0]);
  const g = k.nhom(lung, den, 'den');
  k.dat(g, k.tru(r, r * 1.9), nhan, [0, 0, 0], { xoay: [Math.PI / 2, 0, 0] });
  k.dat(g, k.cau(r * 0.78, r * 0.78, r * 0.3), 'den', [0, 0, r * 0.95], { phang: true });
  k.dat(g, k.vong(r * 0.62, r * 0.16), 'navy', [0, r * 1.02, 0], { xoay: [0, Math.PI / 2, 0] });
  const a = k.nhom(lung, ang.cho, 'angten');
  const c = ang.cao;
  k.dat(a, k.ong([[0, 0, 0], [0, c * 0.4, 0], [ang.lech, c * 0.6, 0], [ang.lech, c, 0]], 0.0075), 'navy');
  k.dat(a, k.hop(0.03, 0.036, 0.03, 0.5), nhan, [ang.lech, c, 0]);
}

export function bangNguc(k, than, { cho: [x, y, z], w, h, nhan, ngang = 0 }) {
  const b = k.nhom(than, [x, y, z], 'bang');
  b.rotation.y = ngang;
  k.dat(b, k.hop(w, h, 0.03, 0.25), 'xam');
  const mat = (dx, dy, r, mau) => k.dat(b, k.tru(r, 0.008), mau, [dx * w, dy * h, 0.017], { xoay: [Math.PI / 2, 0, 0], phang: true });
  mat(-0.26, 0.12, h * 0.25, 'loe');
  mat(0.06, 0.12, h * 0.19, 'goi');
  mat(0.3, 0.26, h * 0.13, nhan);
  mat(0.3, -0.06, h * 0.13, 'xanh');
  k.dat(than, k.ong([[x - w * 0.45, y, z], [x - w * 0.8, y - h * 0.5, z + 0.004], [x - w * 1.25, y - h * 0.3, z - 0.012], [x - w * 1.45, y + h * 0.1, z - 0.045]], h * 0.13), 'xam');
}

export function thatLung(k, than, dang, y0, y1, sz, z) {
  k.dat(than, k.dai(dang, y0, y1, { sz, nho: 0.008 }), 'navy');
  k.dat(than, k.hop(0.042, (y1 - y0) * 1.2, 0.012, 0.25), 'xam', [0, (y0 + y1) / 2, z]);
  k.dat(than, k.hop(0.024, (y1 - y0) * 0.65, 0.014, 0.25), 'navy', [0, (y0 + y1) / 2, z + 0.001]);
}

export function tuiHong(k, than, [x, y, z], w, h, tuY) {
  const g = k.nhom(than, [x, y, z], 'tui-hong');
  k.dat(g, k.hop(w, h, 0.035, 0.3), 'navy');
  k.dat(g, k.hop(w * 1.04, h * 0.42, 0.04, 0.3), 'aoLot', [0, h * 0.3, 0]);
  k.dat(g, k.hop(w * 0.28, h * 0.2, 0.046, 0.3), 'xam', [0, -h * 0.02, 0]);
  k.dat(than, k.ong([[x * 0.35, tuY, z + 0.01], [x * 0.8, (tuY + y) / 2 + h * 0.2, z + 0.012], [x, y + h * 0.4, z]], 0.0085), 'navy');
}
