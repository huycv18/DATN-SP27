// GD-207: tiếng phim mở đầu theo cảnh. Đổi thì sửa file này rồi chạy phim-cc0.mjs, nen.mjs phimam.
// Nhạc: 'The Great Sea' của Scott Buckley (CC BY 4.0), cắt và trộn từ file gốc ở am-thanh/goc/ccby. Tiếng: CC0 ở goc/cc0 (NGUON.md).
// Hai clip nhạc, mỗi clip chạy liền qua nhiều cảnh nên cảnh giữ lâu theo giọng cũng không lộ chỗ nối:
// MUS_Phim_1 (cảnh 1 tới 3, cắt ở cảnh 4) và MUS_Phim_5 (cảnh 5 tới hết). Giây của lớp tính từ đầu cảnh mở clip.
// Lớp tiếng: f file, o giây bắt đầu, dai, tu lấy từ giây, muc dBFS đoạn to nhất, vao/ra mờ, cao đổi cao độ, lp/hp lọc, vang,
// diem: [[giây trong lớp, hệ số]]. tao: tiếng tự tạo ('coi', 'u'), giữ nhỏ, chỉ để bù chỗ CC0 không có.

const l = (f, muc, them = {}) => ({ f: f.includes('.') ? f : `${f}.ogg`, muc, o: 0, tu: 0, vao: 0.05, ra: 0.3, cao: 1, ...them });
const tao = (kieu, muc, them) => ({ tao: kieu, muc, o: 0, tu: 0, vao: 0.01, ra: 0.3, cao: 1, ...them });
/** Đoạn nhạc: db là [[giây trong đoạn, dB chỉnh độ to]]. vao, ra: mờ chéo công suất đều. */
const doan = (tu, dai, db, them = {}) => ({ f: '../ccby/TheGreatSea.mp3', nhac: true, o: 0, tu, dai, db, vao: 0.05, ra: 0.05, cao: 1, ...them });

// Chỗ nối duy nhất: cello độc tấu sang đoạn cả dàn nhạc, mờ chéo 2,5 giây, hai bên cùng hợp âm (đo độ giống cao độ 0,98).
export const NOI = { o: 4.4, dai: 2.5, cu: 11.84, moi: 197.14 };
const TU_MO = NOI.cu - NOI.o; // giây của bài ở đầu phim

const SAC = [[0, 0], [0.1, 1], [1.3, 0.8], [1.45, 0.05], [1.6, 0.8], [1.85, 0.05], [2.15, 0.6], [2.35, 0.03], [2.75, 0.5], [2.9, 0.02], [3.45, 0.35], [3.55, 0.02], [4.1, 0.2], [4.2, 0]];
const no = (ds) => ds.map((x) => ({ ...x, no: true }));

export const CANH_TIENG = {
  1: {
    nhac: [
      doan(TU_MO, NOI.o + NOI.dai, [[0, 8.5], [4.1, 8.5], [4.6, 3.5], [5.4, 3.5], [5.9, 8.5]], { vao: 1.2, ra: NOI.dai }),
      doan(NOI.moi, 24, [[0, -12], [3, -9], [7, -5], [13, -2], [24, -2]], { o: NOI.o, vao: NOI.dai, ra: 2 }),
    ],
    canh: [l('doorClose_000', -24, { o: 3.6, cao: 0.6, vang: 0.5, lp: 2500 }), l('thrusterFire_000', -36, { o: 3.9, dai: 1.3, ra: 1.0, hp: 3000 })],
  },
  3: {
    canh: [
      tao('coi', -36, { o: 0.2, dai: 5.5, ra: 0.6 }),
      ...[0.3, 1.4, 2.5, 3.6].map((t, i) => l('thrusterFire_000', -24 + i, { o: t, dai: 1.0, tu: i, vao: 0.03, ra: 0.9, cao: 1.3 - i * 0.08, lp: 5000 })),
    ],
  },
  4: { canh: no([l('lowFrequency_explosion_000', -14, { o: 1.1, cao: 0.6, vang: 0.7 }), l('explosionCrunch_004', -17, { o: 1.12, cao: 0.75, vang: 0.9 }), l('impactMetal_000', -20, { o: 1.22, cao: 0.55, vang: 1.2 }), tao('u', -36, { o: 1.7, dai: 3.3, vao: 0.6, ra: 2.2 })]) },
  // Đoạn cuối bài chạy liền: cello thưa, rồi tới nốt dài đúng lúc cảnh 8 và tắt dần vào game.
  5: { nhac: [doan(244.78, 32, [[0, 3.5], [12.6, 3.5], [14.2, -2.5], [16.8, -2.5], [18.4, 3.5]], { vao: 2.5, ra: 4 })], canh: [l('impactMetal_003', -26, { o: 0.4, cao: 0.35, vang: 1.0, lp: 1500 })] },
  6: { canh: [l('thrusterFire_000', -26, { o: 0.35, dai: 4.2, diem: SAC, lp: 3500 }), l('doorClose_002', -26, { o: 4.6, cao: 1.6 })] },
  7: { canh: [l('impactMetal_003', -24, { o: 3.8, cao: 1.1, vang: 0.8 })] },
  8: {
    canh: [
      l('doorClose_000', -26, { o: 0.1, cao: 0.8, vang: 0.6 }), l('doorOpen_001', -28, { o: 0.45, cao: 0.8, vang: 0.4 }),
      ...[2.6, 3.4, 4.0].flatMap((o, i) => [l('impactMetal_000', -29, { o, cao: 0.55 + i * 0.03, lp: 700, vang: 0.35 }), l('impactMetal_003', -37, { o: o + 0.04, cao: 0.9, lp: 1800 })]),
    ],
  },
};
