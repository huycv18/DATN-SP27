// Vũ khí cầm trên tay, dựng 3D theo tranh bảy món đã duyệt (art/C/20-vu-khi/bay-mon/), GD-122.
// Hệ riêng của súng, đơn vị u: nòng về +z, trên là +y, gốc là chỗ tay phải nắm.
// bac2: phần đắp thêm cho bậc 2 (art/C/20-vu-khi/bac-2/), đầu nòng và hai chỗ nắm giữ như bậc 1.
// Số của dáng: chỗ nắm tính trong hệ thân lúc quay về hướng ngắm, đơn vị là chiều cao người. chuc, cheo, nghieng: độ.

const RAD = Math.PI / 180;
const BA_VAU = [90, 210, 330].map((a) => [Math.cos(a * RAD), Math.sin(a * RAD)]);

export const VU_KHI = {
  // Plasma Rifle: súng bắn tỉa, ống ngắm to, nòng lộ ống plasma.
  'TOL-603': {
    dai: 0.8, nong: [0, 0.055, 0.6], truoc: [0, -0.012, 0.15],
    dung: { cho: [-0.085, 0.705, 0.17], chuc: 0, cheo: 0, than: -35, dau: 9 },
    nghi: { cho: [-0.125, 0.67, 0.15], chuc: 50, cheo: 70, than: -14, dau: 0 },
    bac2: (d) => [
      d.thanh([[-0.055, 0.045, 0.052], [-0.02, 0.045, 0.052]], 0.062, 'vangSung', 4),
      d.thanh([[-0.025, 0.048, 0.048], [0.145, 0.048, 0.048]], 0.182, 'nauDa', 2), d.thanh([[-0.058, 0.054, 0.054], [-0.022, 0.054, 0.054]], 0.182, 'thepSang', 2),
      d.thanh([[0.14, 0.048, 0.048], [0.215, 0.077, 0.077]], 0.182, 'thepSang', 2), d.thanh([[0.21, 0.064, 0.064], [0.226, 0.061, 0.061]], 0.182, 'plasma', 2),
      d.thanh([[0.22, 0.033, 0.033], [0.5, 0.032, 0.032]], 0.055, 'plasma', 2),
      ...[0.25, 0.32, 0.39, 0.46].map((z) => d.thanh([[z - 0.014, 0.041, 0.041], [z + 0.014, 0.041, 0.041]], 0.055, 'vangSung', 2.4)),
      d.thanh([[0.515, 0.048, 0.048], [0.57, 0.048, 0.048]], 0.055, 'kemSung', 2), d.thanh([[0.565, 0.03, 0.03], [0.598, 0.028, 0.028]], 0.055, 'plasma', 2),
      d.cau([0.034, 0.032, 0.034], [0, -0.024, 0.078], 'plasma'),
    ],
    dung3d: (d, b2) => [
      d.thanh([[-0.06, 0.03, 0.03], [-0.04, 0.036, 0.042], [0.2, 0.036, 0.042], [0.225, 0.026, 0.03]], 0.062, 'kemSung', 4),
      ...(b2 ? [] : [
        d.ong([[0, 0.088, -0.055], [0, 0.088, -0.175]], 0.012, 'kemSung'), d.ong([[0, 0.045, -0.055], [0, 0, -0.175]], 0.012, 'kemSung'),
        d.thanh([[-0.2, 0.019, 0.062], [-0.17, 0.021, 0.066]], 0.042, 'nauDa', 4), d.thanh([[-0.15, 0.016, 0.014], [-0.08, 0.016, 0.014]], 0.11, 'nauDa', 3),
      ]),
      d.can([0, 0], [0.03, -0.055], [0.019, 0.022], 'nauDa', -0.022), d.can([0, 0.15], [0.03, -0.055], [0.018, 0.018], 'nauDa', 0),
      d.can([0, 0.078], [0.03, -0.038], [0.021, 0.024], 'plasma', 0), d.can([0, 0.078], [-0.034, -0.052], [0.025, 0.028], 'kemSung', 0),
      d.thanh([[0.215, 0.021, 0.021], [0.5, 0.019, 0.019]], 0.055, 'plasma', 2), d.thanh([[0.215, 0.01, 0.008], [0.5, 0.01, 0.008]], 0.033, 'thep', 3),
      ...[0.27, 0.35, 0.43].map((z) => d.thanh([[z - 0.012, 0.027, 0.027], [z + 0.012, 0.027, 0.027]], 0.055, 'thep', 2.4)),
      d.thanh([[0.495, 0.023, 0.023], [0.54, 0.032, 0.032]], 0.055, 'thep', 2), d.thanh([[0.54, 0.04, 0.04], [0.57, 0.04, 0.04]], 0.055, 'kemSung', 2), d.thanh([[0.565, 0.021, 0.021], [0.598, 0.019, 0.019]], 0.055, 'plasma', 2),
      ...[0.01, 0.12].map((z) => d.thanh([[z - 0.013, 0.013, 0.033], [z + 0.013, 0.013, 0.033]], 0.12, 'thep', 4)),
      d.thanh([[-0.02, 0.037, 0.037], [0.145, 0.037, 0.037]], 0.168, 'nauDa', 2), d.thanh([[-0.05, 0.042, 0.042], [-0.018, 0.042, 0.042]], 0.168, 'thepSang', 2),
      d.thanh([[0.14, 0.037, 0.037], [0.21, 0.056, 0.056]], 0.168, 'thepSang', 2), d.thanh([[0.205, 0.045, 0.045], [0.218, 0.043, 0.043]], 0.168, 'plasma', 2),
      ...[1, -1].flatMap((s) => [0.055, 0.105].map((z) => d.cau([0.012, 0.013, 0.013], [s * 0.035, 0.065, z], 'cam'))),
    ],
  },
  // Stasis Gun: nòng mảnh, bình khí tím dưới nòng, kim đuôi tím ló ở miệng.
  'TOL-602': {
    dai: 0.68, nong: [0, 0.055, 0.51], truoc: [0, -0.018, 0.14],
    bac2: (d) => [
      d.thanh([[0.17, 0.028, 0.028], [0.2, 0.062, 0.062], [0.295, 0.062, 0.062], [0.325, 0.028, 0.028]], -0.022, 'tim', 2),
      ...[0.215, 0.275].map((z) => d.thanh([[z - 0.012, 0.067, 0.067], [z + 0.012, 0.067, 0.067]], -0.022, 'vangSung', 2)),
      d.thanh([[-0.042, 0.04, 0.05], [-0.012, 0.04, 0.05]], 0.06, 'vangSung', 4), d.thanh([[0, 0.012, 0.008], [0.14, 0.012, 0.008]], 0.108, 'thepSang', 4),
      ...[0.012, 0.042, 0.072, 0.102, 0.132].flatMap((z) => [d.ong([[0, 0.11, z], [0, 0.14, z]], 0.007, 'thepSang'), d.cau([0.008, 0.026, 0.012], [0, 0.163, z], 'tim')]),
    ],
    dung: { cho: [-0.085, 0.705, 0.17], chuc: 0, cheo: 0, than: -35, dau: 7 },
    nghi: { cho: [-0.125, 0.67, 0.15], chuc: 50, cheo: 70, than: -14, dau: 0 },
    dung3d: (d) => [
      d.thanh([[-0.055, 0.028, 0.03], [-0.035, 0.033, 0.042], [0.15, 0.033, 0.042], [0.17, 0.026, 0.03]], 0.06, 'kemSung', 3),
      d.ong([[0, 0.085, -0.05], [0, 0.09, -0.15]], 0.01, 'thep'), d.ong([[0, 0.045, -0.05], [0, 0.01, -0.15]], 0.01, 'thep'), d.thanh([[-0.17, 0.017, 0.06], [-0.145, 0.018, 0.063]], 0.045, 'tim', 3),
      d.can([0, 0], [0.03, -0.055], [0.019, 0.022], 'tim', -0.022), d.can([0, 0.14], [0.03, -0.05], [0.018, 0.02], 'thepDam', -0.008),
      d.thanh([[0.16, 0.016, 0.016], [0.35, 0.014, 0.014]], 0.055, 'thepSang', 2),
      d.thanh([[0.18, 0.02, 0.02], [0.205, 0.045, 0.045], [0.29, 0.045, 0.045], [0.315, 0.02, 0.02]], -0.01, 'tim', 2), ...[0.215, 0.275].map((z) => d.thanh([[z - 0.009, 0.049, 0.049], [z + 0.009, 0.049, 0.049]], -0.01, 'xamNhat', 2)),
      d.thanh([[0.315, 0.005, 0.04], [0.375, 0.005, 0.012]], 0.055, 'tim', 4), d.thanh([[0.315, 0.04, 0.005], [0.375, 0.012, 0.005]], 0.055, 'tim', 4),
      d.thanh([[0.365, 0.015, 0.015], [0.43, 0.013, 0.013]], 0.055, 'thepSang', 2), d.thanh([[0.425, 0.006, 0.006], [0.51, 0.003, 0.003]], 0.055, 'thepDam', 2),
      ...[1, -1].flatMap((s) => [d.cau([0.008, 0.03, 0.03], [s * 0.031, 0.062, 0.1], 'thepDam'), d.cau([0.01, 0.02, 0.02], [s * 0.033, 0.062, 0.1], 'kemSung'), d.cau([0.008, 0.012, 0.022], [s * 0.032, 0.066, 0.02], 'tim')]),
    ],
  },
  // Plasma Tether: súng phóng kẹp hông, miệng loe ba vấu ôm quả cầu plasma.
  'TOL-601': {
    dai: 0.58, nong: [0, 0.05, 0.335], truoc: [0, -0.02, 0.12],
    bac2: (d) => [
      d.thanh([[-0.04, 0.025, 0.025], [-0.022, 0.035, 0.035], [0.105, 0.035, 0.035], [0.122, 0.025, 0.025]], 0.194, 'lamSung', 2),
      ...[-0.002, 0.085].map((z) => d.thanh([[z - 0.011, 0.04, 0.04], [z + 0.011, 0.04, 0.04]], 0.193, 'xamNhat', 2.4)),
      d.thanh([[-0.048, 0.049, 0.057], [-0.016, 0.049, 0.057]], 0.05, 'vangSung', 4),
      d.cau([0.062, 0.062, 0.062], [0, 0.05, 0.315], 'plasma'),
      ...BA_VAU.map(([x, y]) => d.cau([0.022, 0.022, 0.022], [x * 0.11, 0.05 + y * 0.11, 0.322], 'vangSung')),
    ],
    dung: { cho: [-0.105, 0.585, 0.14], chuc: 0, cheo: 0, than: -32, dau: 0 },
    nghi: { cho: [-0.13, 0.565, 0.11], chuc: 30, cheo: 18, than: -18, dau: 0 },
    dung3d: (d) => [
      d.thanh([[-0.06, 0.034, 0.038], [-0.04, 0.039, 0.046], [0.14, 0.039, 0.046], [0.16, 0.033, 0.038]], 0.05, 'kemSung', 4),
      d.ong([[0, 0.05, -0.055], [0, 0.05, -0.11]], 0.013, 'thep'), d.thanh([[-0.142, 0.02, 0.054], [-0.112, 0.021, 0.057]], 0.042, 'lamSung', 4),
      d.can([0, 0], [0.02, -0.055], [0.019, 0.022], 'lamSung', -0.02), d.can([0, 0.12], [0.01, -0.057], [0.02, 0.02], 'lamSung', 0),
      d.thanh([[-0.04, 0.025, 0.025], [-0.022, 0.036, 0.036], [0.105, 0.036, 0.036], [0.122, 0.025, 0.025]], 0.126, 'lamSung', 2), d.thanh([[-0.06, 0.015, 0.015], [-0.032, 0.017, 0.017]], 0.126, 'thep', 2),
      ...[-0.002, 0.085].map((z) => d.thanh([[z - 0.011, 0.04, 0.04], [z + 0.011, 0.04, 0.04]], 0.124, 'xamNhat', 2.4)),
      d.thanh([[0.15, 0.038, 0.038], [0.235, 0.067, 0.067]], 0.05, 'kemSung', 2), d.thanh([[0.19, 0.063, 0.063], [0.21, 0.07, 0.07]], 0.05, 'lamSung', 2), d.thanh([[0.23, 0.079, 0.079], [0.255, 0.079, 0.079]], 0.05, 'thep', 2.4),
      d.cau([0.044, 0.044, 0.044], [0, 0.05, 0.31], 'plasma'),
      ...BA_VAU.flatMap(([x, y]) => {
        const o = (r, z) => [x * r, 0.05 + y * r, z];
        return [d.ong([o(0.064, 0.246), o(0.102, 0.295), o(0.102, 0.35), o(0.08, 0.395)], 0.013, 'thepSang'), d.cau([0.024, 0.024, 0.027], o(0.076, 0.41), 'lamSung')];
      }),
    ],
  },
  // Mining Drill: mũi khoan to, quai chữ D phía sau, tay cầm ngang dưới bụng máy.
  'TOL-604': {
    dai: 0.43, nong: [0, 0.012, 0.37], sau: [0, 0.01, 0], truoc: [0, -0.078, 0.115],
    bac2: (d) => [
      d.thanh([[0.055, 0.034, 0.034], [0.14, 0.034, 0.034]], 0.102, 'thepDam', 2), ...[0.072, 0.097, 0.122].map((z) => d.thanh([[z - 0.006, 0.041, 0.041], [z + 0.006, 0.041, 0.041]], 0.102, 'thepSang', 2)),
      d.thanh([[0.032, 0.062, 0.064], [0.062, 0.062, 0.064]], 0.012, 'vangSung', 3.4), d.thanh([[0.234, 0.059, 0.059], [0.262, 0.051, 0.051]], 0.012, 'vangSung', 2),
    ],
    dung: { cho: [-0.07, 0.645, 0.17], chuc: 0, cheo: 0, than: -22, dau: 0 },
    nghi: { cho: [-0.09, 0.585, 0.13], chuc: 42, cheo: 38, than: -10, dau: 0 },
    dung3d: (d) => [
      d.can([0, 0], [0.05, -0.028], [0.016, 0.017], 'thepDam', 0), d.ong([[0, 0.066, 0.05], [0, 0.066, -0.018], [0, 0.05, -0.043], [0, -0.03, -0.043], [0, -0.045, -0.018], [0, -0.045, 0.05]], 0.012, 'laSung'),
      d.thanh([[0.035, 0.046, 0.046], [0.05, 0.054, 0.056], [0.14, 0.054, 0.056], [0.155, 0.046, 0.046]], 0.012, 'kemSung', 3.4),
      d.can([0, 0.115], [-0.03, -0.112], [0.017, 0.017], 'laSung', 0), d.can([0, 0.115], [-0.03, -0.048], [0.022, 0.022], 'thepSang', 0),
      d.thanh([[0.152, 0.05, 0.05], [0.17, 0.064, 0.064], [0.355, 0.01, 0.01], [0.37, 0.003, 0.003]], 0.012, 'thep', 2),
      ...[[0.18, 0.07], [0.218, 0.058], [0.256, 0.046], [0.294, 0.034], [0.33, 0.023]].map(([z, r]) => d.thanh([[z - 0.007, r, r], [z + 0.007, r * 0.94, r * 0.94]], 0.012, 'thepSang', 2)),
      ...[1, -1].flatMap((s) => [0.075, 0.115].map((z) => d.cau([0.008, 0.032, 0.009], [s * 0.052, 0.012, z], 'thepDam'))),
    ],
  },
  // Thermal Cutter: dao nung cán dài, hai tay cầm cán.
  'TOL-605': {
    dai: 0.64, nong: [0, 0.02, 0.53], sau: [0, 0, 0], truoc: [0, 0, 0.14],
    bac2: (d) => [
      d.thanh([[-0.112, 0.042, 0.046], [-0.078, 0.042, 0.046]], 0.004, 'vangSung', 4),
      d.ong([[0, -0.03, -0.06], [0, -0.056, 0.02], [0, -0.056, 0.13], [0, -0.03, 0.2]], 0.015, 'vangSung'),
      d.thanh([[0.226, 0.0055, 0.064, -0.01], [0.4, 0.0055, 0.068, -0.006], [0.49, 0.0045, 0.042, 0.014], [0.545, 0.002, 0.004, 0.045]], 0, 'vangNung', 3),
    ],
    dung: { cho: [-0.075, 0.625, 0.16], chuc: 14, cheo: 0, than: -26, dau: 0 },
    nghi: { cho: [-0.125, 0.655, 0.15], chuc: 50, cheo: 62, than: -12, dau: 0 },
    dung3d: (d) => [
      d.thanh([[-0.105, 0.03, 0.03], [-0.095, 0.033, 0.036], [-0.05, 0.033, 0.036], [-0.042, 0.03, 0.03]], 0.004, 'kemSung', 4), d.thanh([[-0.05, 0.011, 0.011], [0.2, 0.011, 0.011]], 0, 'thepSang', 2),
      ...[0, 0.14].map((z) => d.thanh([[z - 0.038, 0.018, 0.019], [z + 0.038, 0.018, 0.019]], 0, 'ngocSung', 2.6)),
      d.ong([[0, -0.03, -0.06], [0, -0.052, 0.02], [0, -0.052, 0.13], [0, -0.03, 0.2]], 0.007, 'thepDam'),
      d.thanh([[0.19, 0.018, 0.07], [0.212, 0.018, 0.07]], 0.025, 'thepSang', 3.4), d.thanh([[0.21, 0.014, 0.056], [0.228, 0.014, 0.056]], 0.004, 'thepDam', 3.4),
      d.thanh([[0.225, 0.006, 0.05, -0.002], [0.4, 0.006, 0.05, 0.002], [0.49, 0.005, 0.028, 0.02], [0.535, 0.003, 0.004, 0.04]], 0, 'vangNung', 3), d.thanh([[0.225, 0.009, 0.036, 0.008], [0.4, 0.009, 0.035, 0.012], [0.47, 0.008, 0.018, 0.026]], 0, 'cam', 3),
      d.thanh([[0.225, 0.012, 0.014, 0.046], [0.42, 0.012, 0.012, 0.046], [0.535, 0.005, 0.005, 0.042]], 0, 'thep', 3),
      ...[1, -1].flatMap((s) => [0.016, -0.01].map((y) => d.cau([0.009, 0.009, 0.009], [s * 0.032, y, -0.072], 'ngocSung'))),
    ],
  },
  // Salvage Cutter: cưa đĩa cứu hộ, tay sau ở cò, tay trước ở quai trên.
  'TOL-606': {
    dai: 0.55, nong: [0, -0.02, 0.44], truoc: [0, 0.142, 0.085],
    bac2: (d) => [
      d.thanh([[-0.052, 0.044, 0.056], [-0.02, 0.044, 0.056]], 0.05, 'vangSung', 3.4),
      d.ong([175, 140, 105, 70, 35].map((a) => [0, 0.035 + 0.143 * Math.sin(a * RAD), 0.338 + 0.143 * Math.cos(a * RAD)]), 0.013, 'oliu'),
      ...[1, -1].map((s) => d.thanh([[0.13, 0.007, 0.026, 0.008], [0.2, 0.007, 0.046, -0.022], [0.3, 0.007, 0.01, 0.012]], 0, 'oliu', 4, s * 0.034)),
    ],
    dung: { cho: [-0.095, 0.6, 0.15], chuc: 16, cheo: 0, than: -26, dau: 0 },
    nghi: { cho: [-0.185, 0.51, 0.05], chuc: 34, cheo: 0, than: -10, dau: 0, motTay: true },
    dung3d: (d) => [
      d.thanh([[-0.085, 0.022, 0.026], [-0.055, 0.022, 0.026]], 0.05, 'thep', 3), d.thanh([[-0.06, 0.03, 0.036], [-0.045, 0.034, 0.044], [0.135, 0.034, 0.044], [0.155, 0.03, 0.036]], 0.05, 'kemSung', 3.4),
      d.can([0, 0], [0.02, -0.055], [0.019, 0.022], 'oliu', -0.02), d.ong([[0, 0.08, 0.02], [0, 0.135, 0.035], [0, 0.142, 0.085], [0, 0.135, 0.13], [0, 0.08, 0.145]], 0.014, 'oliu'),
      ...[1, -1].map((s) => d.thanh([[0.13, 0.006, 0.02], [0.345, 0.006, 0.016]], 0.035, 'thep', 3, s * 0.022)),
      d.ong([200, 160, 120, 80, 40, 10].map((a) => [0, 0.035 + 0.118 * Math.sin(a * RAD), 0.338 + 0.118 * Math.cos(a * RAD)]), 0.016, 'oliu'),
      ...[1, -1].flatMap((s) => [d.cau([0.008, 0.01, 0.01], [s * 0.033, 0.05, 0.1], 'laSang'), d.cau([0.008, 0.01, 0.01], [s * 0.033, 0.05, 0.075], 'laSang'), d.cau([0.008, 0.026, 0.02], [s * 0.032, 0.05, 0.02], 'thepDam')]),
    ],
    quay: { tam: [0, 0.035, 0.338],
      bac2: (d) => Array.from({ length: 8 }, (_, i) => d.ong([[0.1, 0], [0.135, 9], [0.146, 26]].map(([r, l]) => [0, r * Math.sin((i * 45 + l) * RAD), r * Math.cos((i * 45 + l) * RAD)]), 0.015, 'vangSung')),
      dung3d: (d) => [d.dia(0.1, 0.012, 'thepSang'), d.dia(0.066, 0.016, 'kemSung'), d.dia(0.058, 0.02, 'thepSang'), d.dia(0.024, 0.034, 'thepDam'),
      ...Array.from({ length: 12 }, (_, i) => { const a = i * 30 * RAD; return d.cau([0.007, 0.017, 0.017], [0, 0.106 * Math.sin(a), 0.106 * Math.cos(a)], 'thepSang'); })] },
  },
  // Bộ kích nguồn: hai kẹp trên hai tay, dây về hộp nguồn lơ lửng trước bụng. Chỉ hiện lúc đang kích trụ.
  'TOL-401': {
    dai: 0.26, truc: 'x', nong: [0.09, 0, 0.13], sau: [0, 0, 0], truoc: [0.18, 0, 0],
    dung: { cho: [-0.085, 0.64, 0.24], chuc: 8, cheo: 0, than: 0, dau: 0 },
    nghi: { cho: [-0.085, 0.58, 0.18], chuc: 20, cheo: 0, than: 0, dau: 0 },
    dung3d: (d) => [
      ...[0, 0.18].flatMap((x) => [
        ...[1, -1].map((s) => d.ong([[x + s * 0.02, 0, -0.04], [x + s * 0.012, 0, 0.03]], 0.011, 'doSung')), ...[1, -1].map((s) => d.ong([[x + s * 0.006, 0, 0.03], [x + s * 0.018, 0, 0.075], [x + s * 0.005, 0, 0.13]], 0.009, 'thepSang')), d.cau([0.013, 0.013, 0.013], [x, 0, 0.035], 'thep'),
        d.ong([[x, 0, -0.04], [x + (x ? 0.03 : -0.03), -0.05, -0.07], [x ? 0.14 : 0.04, -0.13, -0.05]], 0.008, 'thepDam'),
      ]),
      d.thanh([[-0.075, 0.085, 0.06], [-0.065, 0.09, 0.066], [0, 0.09, 0.066], [0.01, 0.085, 0.06]], -0.2, 'kemSung', 5, 0.09), d.thanh([[-0.078, 0.092, 0.022], [0.013, 0.092, 0.022]], -0.25, 'doSung', 5, 0.09),
      d.ong([[0.04, -0.14, -0.032], [0.055, -0.1, -0.032], [0.09, -0.095, -0.032], [0.125, -0.1, -0.032], [0.14, -0.14, -0.032]], 0.012, 'doSung'),
      d.cau([0.026, 0.026, 0.008], [0.055, -0.19, 0.01], 'thepDam'), d.cau([0.018, 0.018, 0.01], [0.055, -0.19, 0.012], 'kemSung'), d.cau([0.03, 0.014, 0.008], [0.125, -0.19, 0.01], 'plasma'),
    ],
  },
};

const [gioi, em] = [(v, a, b) => Math.min(b, Math.max(a, v)), (v) => v * v * (3 - 2 * v)];
const lech = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b)); // góc ngắn nhất từ b tới a
const toi = (cu, moi, buoc) => cu + gioi(lech(moi, cu), -buoc, buoc);

const EP = { cho: [-0.12, 0.67, 0.14], chuc: 78, cheo: 40 }; // dáng ép súng dọc thân lúc Dash và bay nhanh
export const TAY_SAU = [0, -0.012, 0]; // chỗ lòng bàn tay phải trên súng có cò
const TOC_XOAY = 720 * RAD; // mỗi giây
const VAN_TOI_DA = 70 * RAD; // thân vặn quá chừng này thì hông theo
const DOI = 0.1; // giây cất, và chừng đó để rút

/** Dựng các món cho một model, ẩn sẵn. Trả { ma: nhóm }. */
/** Mọi nhóm súng, 'ma' là bậc 1, 'ma_b2' là bậc 2. */
export const KHOA_SUNG = Object.entries(VU_KHI).flatMap(([ma, v]) => (v.bac2 ? [ma, `${ma}_b2`] : [ma]));

/** Gắn đồ cầm cho một người: m.sung là các nhóm đã dựng, m.dungMon(khóa) dựng nếu chưa có rồi trả nhóm. Dựng cả loạt trong một khung thì khựng 0,1 đến 0,2 giây, nên chỉ Plasma Tether (luôn đeo) dựng ngay, mỗi khung sau thêm một món. */
export function dungVuKhi(k, m) {
  const { T } = k;
  const nam = (o, [x, z]) => { o.g[x ? 'rotateZ' : 'rotateX'](Math.PI / 2).translate(z, 0, 0); return o; }; // khối ống dựng dọc trục y, đặt nằm theo nòng (0) hay ngang (1)
  const d = {
    cau: k.cau, ong: (diem, r, mau) => k.ong(diem.length > 2 ? diem : [diem[0], diem[0].map((v, i) => (v + diem[1][i]) / 2), diem[1]], r, mau),
    // Khối nằm dọc nòng: hang [z, nửa ngang, nửa cao, cao riêng của hàng], y là độ cao trục, x là lệch ngang.
    thanh: (hang, y, mau, mu, x = 0) => nam(k.ongDo({ hang: [...hang].reverse().map(([z, rx, ry, cao = y]) => [z, 0, rx, -cao, ry]), mu, uv: {}, mau, bo: 0.12 }), [0, x]),
    // Đĩa tròn quay quanh trục ngang, tâm ở gốc.
    dia: (r, day, mau) => nam(k.ongDo({ hang: [[day / 2, 0, r, 0, r], [-day / 2, 0, r, 0, r]], mu: 2, uv: {}, mau, bo: 0.02 }), [1, 0]),
    // Tay cầm dựng đứng: ở (x, z), từ cao tới thấp, ngả ra sau nga u.
    can: ([x, z], [tren, duoi], [rx, rz], mau, nga) => k.ongDo({ hang: [[tren, x, rx, z, rz], [duoi, x, rx, z + nga, rz]], mu: 3, uv: {}, mau, bo: 0.3 }),
  };
  const chat = k.chatVe(null);
  const ra = {};
  const dungMon = (khoa) => {
    if (ra[khoa]) return ra[khoa];
    const [ma, b2] = khoa.split('_');
    const v = VU_KHI[ma];
    const g = ra[khoa] = k.nhom(m.khop.goc, [0, 0, 0], khoa);
    g.scale.setScalar(1 / m.cao);
    g.visible = false;
    k.gan(g, [...v.dung3d(d, b2), ...(b2 ? v.bac2(d) : [])], [0, 0, 0], chat);
    if (v.quay) { g.userData.quay = k.nhom(g, v.quay.tam, 'quay'); k.gan(g.userData.quay, [...v.quay.dung3d(d), ...(b2 ? v.quay.bac2?.(d) ?? [] : [])], [0, 0, 0], chat); }
    return g;
  };
  m.hongCho ??= ['P', 'T'].map((s) => m.khop[`hong${s}`].position.clone());
  m.sung = ra;
  m.T = T;
  m.dungMon = dungMon;
  dungMon('TOL-601');
  const cho = KHOA_SUNG.filter((x) => x !== 'TOL-601');
  const tiep = () => { dungMon(cho.shift()); if (cho.length) setTimeout(tiep, 16); };
  setTimeout(tiep, 16);
}

// Hệ trục từ hướng dọc và trục bản lề.
const he = (T, doc, ban) => {
  const y = doc.clone().normalize();
  const x = ban.clone().addScaledVector(y, -ban.dot(y)).normalize();
  return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x, y, x.clone().cross(y)));
};

// Đặt một tay sao cho lòng bàn tay tới đúng dich (hệ thân), cùi chỏ hạ về phía cuiCho. muc 0 là giữ dáng cũ.
export function datTay(m, s, dich, cuiCho, muc) {
  const { T, khop, long } = m;
  const [vai, khuyu] = [khop[`vai${s}`], khop[`khuyu${s}`]];
  const [u0, f0] = [khuyu.position, long[s]];
  const [a, b] = [u0.length(), f0.length()];
  const v = dich.clone().sub(vai.position);
  const xa = gioi(v.length(), Math.abs(a - b) + 1e-3, (a + b) * 0.999);
  v.normalize();
  const c = cuiCho.clone().addScaledVector(v, -cuiCho.dot(v)).normalize();
  const doc = (a * a + xa * xa - b * b) / (2 * xa);
  const E = v.clone().multiplyScalar(doc).addScaledVector(c, Math.sqrt(Math.max(0, a * a - doc * doc)));
  const F = v.clone().multiplyScalar(xa).sub(E);
  const ban = F.clone().cross(E); // trục bản lề khuỷu
  const X = new T.Vector3(1, 0, 0);
  const q1 = he(T, E, ban).multiply(he(T, u0, X).invert());
  const q2 = he(T, F, ban).multiply(he(T, f0, X).invert());
  vai.quaternion.slerp(q1, muc);
  khuyu.quaternion.slerp(q1.clone().invert().multiply(q2), muc);
}

/** Bộ nhớ dáng cầm của một người: hướng súng, hướng hông, mức giơ súng, nhịp cất và rút. */
export function createCam() {
  let st = null;
  const huongSung = { x: 0, y: 0 };
  return {
    huongSung,
    /** Chỉnh d (dáng đã tính) trước khi datDang. o: { ma, bac, dung, ban, giat, goc: hướng ngắm, trai: tay trái còn rảnh, khoan: { tu: giây từ lúc bắt đầu, rung: độ, keo: u đầu mũi đưa ngang } khi đang khoan hay cắt, ep: 0 đến 1 đang lướt nhanh, quay: góc đĩa cưa }. Trả d mới. */
    truoc(d, o, dt) {
      st ??= { goc: o.goc, hong: o.goc, yenTu: 0, muc: 0, trai: 1, ep: 0, ma: o.ma, bac: o.bac, rut: 1 };
      st.goc = toi(st.goc, o.goc, (o.ban ? 4 : 1) * TOC_XOAY * dt);
      if (st.ma !== o.ma) { st.rut = o.ban ? 0 : st.rut - dt / DOI; if (st.rut <= 0) { st.ma = o.ma; st.rut = o.ban ? 1 : 0; } } else st.rut = o.ban ? 1 : Math.min(1, st.rut + dt / DOI);
      st.muc = gioi(st.muc + (o.dung ? dt / (o.ban ? 0.04 : 0.12) : -dt / 0.25), 0, 1);
      if (st.ma === o.ma) st.bac = o.bac; // đang cất món cũ thì giữ bậc của món cũ
      const v = VU_KHI[st.ma];
      st.trai = gioi(st.trai + (o.trai && (o.dung || !v?.nghi.motTay) ? dt : -dt) / 0.15, 0, 1);
      st.ep += gioi((o.dung ? 0 : o.ep ?? 0) - st.ep, -dt / 0.1, dt / 0.1);
      // Khoan và cắt: súng giơ lên xong là ghim đầu mũi tại chỗ, thân rướn, lùi hay rung thì tay co duỗi theo.
      st.khoan = o.khoan ?? st.khoan;
      st.gio = (st.gio ?? 0) + dt;
      const giu = !!o.khoan && st.muc >= 1;
      if (giu && !(st.ghim > 0)) st.mui = null;
      st.ghim = gioi((st.ghim ?? 0) + (giu ? dt / 0.06 : -dt / 0.12), 0, 1);
      if (!v) return d;
      const k = em(st.muc);
      const van = (v.nghi.than + (v.dung.than - v.nghi.than) * k) * RAD;
      // Hông đứng yên khi thân vặn trong tầm, quá tầm thì bị kéo theo, yên một lúc thì xoay về.
      const than = st.goc + van;
      const du = lech(than, st.hong);
      if (Math.abs(du) > VAN_TOI_DA) { st.hong = than - Math.sign(du) * VAN_TOI_DA; st.yenTu = 0; } else st.yenTu += dt;
      if (st.yenTu > 0.35) st.hong = toi(st.hong, than, 200 * RAD * dt);
      if (v.nghi.motTay && o.trai && !o.dung) d = { ...d, vaiT: -0.12, khuyuT: -0.4, dangT: 0, dang: 0.12, vao: 0 }; // xách một tay thì tay kia buông
      return { ...d, goc: st.goc, van, dauX: d.dauX * (1 - k), dauY: d.dauY * (1 - k) - van, dauZ: (v.dung.dau * RAD) * k };
    },
    /** Sau datDang: xoay chân về hông, đặt súng, khóa hai tay. Trả nhóm súng đang hiện. */
    sau(m, d, o) {
      const { T, khop } = m;
      const v = VU_KHI[st.ma];
      const khoa = st.bac >= 2 && v?.bac2 ? `${st.ma}_b2` : st.ma;
      const g = v ? m.dungMon(khoa) : null;
      for (const x of Object.values(m.sung)) x.visible = x === g;
      const vanHong = v ? lech(st.hong, st.goc + d.van) : 0;
      const q = new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), vanHong);
      if (!m.da) khop.dau.rotation.z = v ? d.dauZ : 0;
      if (!m.da) ['P', 'T'].forEach((s, i) => { const h = khop[`hong${s}`]; h.position.copy(m.hongCho[i]).applyQuaternion(q); h.quaternion.premultiply(q); });
      if (!v) return null;
      const k = em(st.muc);
      const cat = 1 - em(gioi(st.rut, 0, 1)); // 1 là đang cất
      const tron = (ten) => v.nghi[ten] + (v.dung[ten] - v.nghi[ten]) * k;
      const ep = em(st.ep);
      const cho = v.nghi.cho.map((c, i) => c + (v.dung.cho[i] - c) * k).map((c, i) => c + (EP.cho[i] - c) * ep);
      khop.goc.updateMatrixWorld(true);
      const [chuc, cheo] = [tron('chuc') + cat * 40, tron('cheo')];
      g.rotation.set((chuc - 30 * o.giat) * RAD, st.goc + cheo * RAD, 0, 'YXZ');
      // Lướt nhanh thì súng nằm dọc thân, nòng về phía chân, đổ theo người.
      if (ep) g.quaternion.slerp(khop.nga.quaternion.clone().premultiply(khop.xoay.quaternion).multiply(new T.Quaternion().setFromEuler(new T.Euler(EP.chuc * RAD, EP.cheo * RAD, 0, 'YXZ'))), ep);
      if (g.userData.quay) g.userData.quay.rotation.x = o.quay ?? 0;
      const p = khop.goc.worldToLocal(khop.nga.localToWorld(new T.Vector3(cho[0], cho[1] - 0.5 - cat * 0.08, cho[2])));
      g.position.copy(p).add(new T.Vector3(0, 0, -o.giat / m.cao).applyQuaternion(g.quaternion));
      g.updateMatrixWorld(true);
      if (m.da && st.ghim > 0) {
        const nong = new T.Vector3(...v.nong);
        const quay = new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), st.goc);
        const mui = () => khop.goc.worldToLocal(g.localToWorld(nong.clone()));
        st.mui ??= mui().applyQuaternion(quay.clone().invert()); // nhớ theo hướng ngắm, xoay người thì mũi xoay theo
        const { rung = 0, keo = 0 } = st.khoan;
        const r = rung * RAD * st.ghim;
        g.quaternion.multiply(new T.Quaternion().setFromEuler(new T.Euler(Math.sin(st.gio * 77) * r, Math.sin(st.gio * 91 + 1) * r * 0.7, 0)));
        g.updateMatrixWorld(true);
        const dich = st.mui.clone().add(new T.Vector3(keo / m.cao, 0, 0)).applyQuaternion(quay);
        g.position.addScaledVector(dich.sub(mui()), em(st.ghim));
        g.updateMatrixWorld(true);
      }
      // Tay ngắn (Niamh) với không tới chỗ nắm thì ép súng sát người thêm cho vừa, khuỷu vẫn còn gập.
      for (const [s, diem, muc] of [['T', v.truoc, em(st.trai)], ['P', v.sau ?? TAY_SAU, 1]]) {
        const vai = khop.goc.worldToLocal(khop[`vai${s}`].getWorldPosition(new T.Vector3()));
        const xa = khop.goc.worldToLocal(g.localToWorld(new T.Vector3(...diem))).sub(vai);
        const du = xa.length() - 0.93 * (khop[`khuyu${s}`].position.length() + m.long[s].length());
        if (du > 0 && muc) { g.position.addScaledVector(xa.normalize(), -du * muc); g.updateMatrixWorld(true); }
      }
      const nam = (s, diem) => khop[`vai${s}`].parent.worldToLocal(g.localToWorld(new T.Vector3(...diem)));
      datTay(m, 'P', nam('P', v.sau ?? TAY_SAU), new T.Vector3(-0.75, -1, -0.35), 1);
      datTay(m, 'T', nam('T', v.truoc), new T.Vector3(0.45, -1, 0.1), em(st.trai));
      khop.goc.updateMatrixWorld(true);
      return g;
    },
    get hong() { return st?.hong ?? null; }, // hướng hông, bản có xương đọc
    get muc() { return st?.muc ?? 0; },
    get ma() { return st?.ma ?? null; },
  };
}
