// GD-207: từng lớp tiếng của phim mở đầu theo cảnh, theo bảng ở ban-giao/playtest-161/nghien-cuu-mo-dau.md (Bước 2).
// Đổi tiếng thì sửa file này rồi chạy phim-cc0.mjs, nen.mjs phimam A|B. File gốc: am-thanh/goc/cc0 (NGUON.md, PHAN-LOAI.md).
// Bốn đường mỗi cảnh: nhac (nhạc nền lặp), nen (tiếng nền lặp), giai (giai điệu, một lần), canh (tiếng chính, một lần).
// Cảnh giữ lâu hơn (chờ giọng) thì hai đường lặp chạy tiếp. Giây của đường một lần tính từ đầu cảnh.
// Lớp: f file, o giây bắt đầu, dai, tu lấy từ giây, muc dBFS đoạn to nhất, vao/ra mờ, cao đổi cao độ, lp/hp lọc, vang,
// tho: [chu kỳ giây, độ sâu] lên xuống đều, diem: [[giây trong lớp, hệ số]]. tao: tiếng tự tạo ('day', 'coi', 'u'), chỉ để bù chỗ CC0 không có.
export const DAI_VONG = 8; // giây một vòng nền

const l = (f, muc, them = {}) => ({ f: f.includes('.') ? f : `${f}.ogg`, muc, o: 0, tu: 0, vao: 0.05, ra: 0.3, cao: 1, ...them });
const nen = (f, muc, them = {}) => l(f, muc, them); // lớp lặp: bộ trộn tự cho đủ một vòng
const tao = (kieu, muc, them) => ({ tao: kieu, muc, o: 0, tu: 0, vao: 0.01, ra: 0.3, cao: 1, ...them });

// Giai điệu chủ đề (dây gảy, tự tạo, chồng trên nhạc và tiếng thật): nghe ở cảnh 1, mất từ cảnh 4, trở lại đơn độc ở cảnh 8.
const MOTIF = [293.66, 349.23, 440, 392, 293.66];
const giai = (moc, muc, heSo, them = {}) => moc.map((o, i) => tao('day', muc, { o, lp: 2400, dai: 2.4, hz: MOTIF[i] * heSo, ra: 0.8, vang: 0.2, ...them }));
const phong = [0.3, 1.4, 2.5, 3.6]; // loạt phóng trạm của cảnh 3
const SAC = [[0, 0], [0.1, 1], [1.3, 0.8], [1.45, 0.05], [1.6, 0.8], [1.85, 0.05], [2.15, 0.6], [2.35, 0.03], [2.75, 0.5], [2.9, 0.02], [3.45, 0.35], [3.55, 0.02], [4.1, 0.2], [4.2, 0]];
const no = (ds) => ds.map((x) => ({ ...x, no: true })); // vụ nổ không qua chỗ lõm chừa giọng (cảnh này không có lời)
const khoa = (o, muc) => [l('doorClose_000', muc, { o, cao: 0.8, vang: 0.6 }), l('doorOpen_001', muc - 2, { o: o + 0.35, cao: 0.8, vang: 0.4 })];
const phut = (o, muc) => l('thrusterFire_000', muc, { o, dai: 1.3, vao: 0.05, ra: 1.0, hp: 3000 });
const buoc = (moc, muc) => moc.flatMap((o, i) => [l('impactMetal_000', muc, { o, cao: 0.55 + i * 0.03, lp: 700, vang: 0.35 }), l('impactMetal_003', muc - 8, { o: o + 0.04, cao: 0.9, lp: 1800 })]);

export const BAN = {
  // A "Điện ảnh lạnh": nhạc một họ (Dark Sci-Fi), ít lớp, chỗ trống nhiều.
  A: {
    1: { nen: [nen('thrusterFire_000', -38, { lp: 450, tho: [4, 0.85] })], giai: giai([1.0, 2.0, 3.0, 4.2], -19, 1), canh: [l('doorClose_000', -22, { o: 3.6, cao: 0.6, vang: 0.5, lp: 2500 }), phut(3.9, -32)] },
    2: { nhac: [nen('title_1', -19, { tu: 28 })], nen: [nen('spaceEngineLow_000', -28, { cao: 0.7, lp: 400 })], canh: [0.6, 1.5, 2.3, 3.0, 3.6].map((o, i) => l('forceField_000', -30 + i, { o, cao: 0.6 + i * 0.07, vang: 0.6, lp: 2000 })) },
    3: {
      nhac: [nen('urgent_2', -19, { tu: 14 })], nen: [nen('computerNoise_000', -40, { cao: 0.6, lp: 1800, tho: [1, 0.9] })],
      canh: [
        tao('coi', -30, { o: 0.2, dai: 4.4, ra: 0.02 }),
        ...phong.map((t, i) => l('thrusterFire_000', -21 + i, { o: t, dai: 1.0, tu: i, vao: 0.03, ra: 0.9, cao: 1.3 - i * 0.08, lp: 5000 })),
        l('impactMetal_003', -26, { o: 1.9, cao: 0.3, vang: 1.2, lp: 900 }),
        ...[0, 0.8, 1.6, 2.4, 3.2, 3.6, 4.0].map((o) => l('lowFrequency_explosion_001', -24, { o, dai: 0.4, ra: 0.25, cao: 1.3, lp: 180 })),
      ],
    },
    4: { canh: no([l('lowFrequency_explosion_000', -14, { o: 1.1, cao: 0.6, vang: 0.7 }), l('explosionCrunch_004', -17, { o: 1.12, cao: 0.75, vang: 0.9 }), l('impactMetal_000', -20, { o: 1.22, cao: 0.55, vang: 1.2 }), tao('u', -30, { o: 1.7, dai: 3.3, vao: 0.6, ra: 2.2 })]) },
    5: { nhac: [nen('sector_0', -32, { cao: 0.8, lp: 700 })], nen: [nen('engineCircular_000', -37, { cao: 0.45, lp: 500, tho: [4, 0.9] })], canh: [l('impactMetal_003', -24, { o: 0.4, cao: 0.35, vang: 1.0, lp: 1500 }), l('lowFrequency_explosion_001', -20, { o: 2.3, cao: 0.8, vang: 0.6, lp: 300 }), l('impactMetal_000', -30, { o: 3.9, cao: 0.8, vang: 0.8 })] },
    6: { nhac: [nen('sector_0', -34, { cao: 0.8, lp: 700 })], nen: [nen('engineCircular_000', -36, { hp: 900, lp: 3000, tho: [2, 0.95] })], canh: [l('thrusterFire_000', -23, { o: 0.35, dai: 4.2, diem: SAC, lp: 3500 }), l('doorClose_002', -24, { o: 4.6, cao: 1.6 })] },
    7: { canh: [l('spaceEngine_003', -40, { dai: 3.2, vao: 0.8, ra: 2.2, hp: 1800, cao: 0.6 }), l('impactMetal_003', -23, { o: 3.8, cao: 1.1, vang: 0.8 })] },
    8: { nen: [nen('spaceEngineLow_000', -36, { cao: 0.5, lp: 250 })], giai: giai([0.3, 1.5, 2.7], -19, 1), canh: [...khoa(0.1, -24), phut(0.6, -33), ...buoc([2.6, 3.4, 4.0], -27)] },
  },
  // B "Nhịp dồn": nhạc từ ba bài khác, tiếng máy dày, giai điệu trầm một quãng tám.
  B: {
    1: { nen: [nen('spaceEngine_003', -36, { cao: 0.5, lp: 220, tho: [4, 0.6] })], nhac: [nen('pondering.mp3', -34, { lp: 900 })], giai: giai([0.9, 1.9, 2.9, 4.0], -18, 0.5, { vang: 0.9 }), canh: [l('doorClose_000', -20, { o: 3.5, cao: 0.55, vang: 0.8 }), phut(3.8, -30)] },
    2: { nhac: [nen('pondering.mp3', -18, { tu: 150 })], nen: [nen('spaceEngine_003', -23, { cao: 0.8 })], canh: [0.5, 1.3, 2.0, 2.6, 3.1, 3.5].map((o, i) => l('thrusterFire_002', -30 + i * 1.5, { o, dai: 0.9, vao: 0.02, ra: 0.8, cao: 0.8 + i * 0.08 })) },
    3: {
      nhac: [nen('dark-intro', -18, { tu: 36 })], nen: [nen('spaceEngineSmall_000', -28, { cao: 0.7, tho: [1, 0.7] })],
      canh: [
        tao('coi', -27, { o: 0.2, dai: 4.4, ra: 0.02, nhanh: 1.4 }),
        ...phong.flatMap((t) => [l('forceField_000', -25, { o: t - 0.1, cao: 0.6, lp: 3000 }), l('spaceEngine_003', -19, { o: t, dai: 0.9, tu: 1, vao: 0.02, ra: 0.8, cao: 1.6 })]),
        l('impactMetal_000', -22, { o: 3.0, cao: 0.3, vang: 1.4, lp: 900 }),
        ...[0, 0.6, 1.2, 1.8, 2.4, 3.0, 3.4, 3.8, 4.2].map((o) => l('lowFrequency_explosion_001', -20, { o, dai: 0.35, ra: 0.2, cao: 1.1, lp: 220 })),
      ],
    },
    4: { canh: no([l('lowFrequency_explosion_001', -15, { o: 1.1, cao: 0.45, vang: 0.8 }), l('explosionCrunch_003', -18, { o: 1.1, cao: 0.6, vang: 1.1 }), l('explosionCrunch_004', -25, { o: 1.45, cao: 0.45, vang: 1.2 }), l('impactMetal_003', -24, { o: 1.3, cao: 0.4, vang: 1.4 }), tao('u', -28, { o: 1.8, dai: 3.2, vao: 0.4, ra: 2.0 })]) },
    5: { nhac: [nen('space-graveyard.mp3', -30, { tu: 20, cao: 0.9 })], nen: [nen('engineCircular_000', -33, { cao: 0.35, lp: 700, vang: 0.4, tho: [4, 0.95] })], canh: [l('impactMetal_000', -22, { o: 0.3, cao: 0.3, vang: 1.2 }), l('explosionCrunch_003', -19, { o: 2.3, cao: 0.4, vang: 0.8, lp: 700 }), l('impactMetal_003', -28, { o: 3.6, cao: 0.6, vang: 1.0 }), l('impactMetal_000', -32, { o: 4.6, cao: 1.0, vang: 1.0 })] },
    6: { nhac: [nen('space-graveyard.mp3', -32, { tu: 20, cao: 0.9 })], nen: [nen('engineCircular_000', -30, { cao: 0.8, hp: 700, lp: 2500, tho: [2, 0.95] })], canh: [l('spaceEngineLow_000', -20, { o: 0.35, dai: 4.2, diem: SAC, cao: 1.1 }), l('doorClose_000', -22, { o: 4.6, cao: 1.5 })] },
    7: { canh: [l('computerNoise_000', -44, { dai: 3.0, vao: 0.6, ra: 2.2, cao: 0.45, hp: 3500 }), l('doorClose_002', -20, { o: 3.8, cao: 0.9, vang: 0.9 })] },
    8: { nen: [nen('spaceEngineLow_000', -32, { cao: 0.55, lp: 300 })], giai: giai([0.4, 1.7, 3.0], -17, 0.5, { vang: 0.9 }), canh: [...khoa(0.1, -20), phut(0.6, -28), ...buoc([2.4, 3.1, 3.7, 4.2], -23)] },
  },
};
