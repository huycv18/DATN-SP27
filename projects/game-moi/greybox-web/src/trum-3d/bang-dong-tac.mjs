// Bảng số động tác Scrapmaw 3D pha 1 (GD-163). gd-combat chỉnh ở đây, không cần đụng dong-tac.mjs. Nguồn: briefs/dot66-dong-tac-3d.md.
// Mỗi hàng là một mốc [T, giá trị, kiểu]: tới giây T thì đạt giá trị đó. T tính từ lúc bắt đầu báo.
// kiểu: không ghi là mềm hai đầu, 'm' nhanh dần, 'r' chậm dần, 'l' đều.
// Điểm là [dọc theo vệt, ngang, cao], u, tính từ tâm trụ. VACH ở ô dọc là khoảng cách tới vách theo hướng vệt.
export const VACH = 'VACH';

/** bao: giây hết báo của bảng, danh: pha Đánh dài bao lâu, het: tay về tới chỗ nghỉ. Trận thật báo dài hơn (luật 72a) thì đoạn đầu tự giãn. */
export const BANG = {
  scrapmaw_stab: { bao: 1, danh: 0.25, het: 2.05 },
  scrapmaw_whip: { bao: 1.1, danh: 0.25, het: 2.75 },
  scrapmaw_sweep_near: { bao: 1.3, danh: 0.3, het: 2.4 },
};

// Thân: van vặn quanh trụ (độ, dương là ra xa vệt về phía tay), siet siết vào trụ (phần của bán kính), ha nhô lên (u), lao ngả về phía vệt (u ở độ cao 3 u),
// cui đầu chúi xuống (độ), ham độ mở miệng (1 là lúc nghỉ), rang răng xòe quanh chân (độ, dương là xòe ra, âm là chụm vào họng). Lấy đà thì xòe, đánh thì chụm.
export const THAN = {
  scrapmaw_stab: {
    van: [[0.15, 0], [0.7, 35], [0.8, 36], [0.94, 46], [0.965, 16, 'm'], [1, -15, 'l'], [1.09, -15], [1.25, -5], [1.45, 20], [1.75, 0]],
    siet: [[0.15, 0], [0.7, 0.08], [0.88, 0.08], [0.95, 0], [1.25, 0], [1.45, 0.06], [1.75, 0]],
    ha: [[0.15, 0], [0.7, -0.12], [0.88, -0.12], [1, 0, 'm'], [1.75, 0]],
    lao: [[0.15, 0], [0.7, -0.3], [0.8, -0.34], [0.94, -0.62], [1, 0.4, 'm'], [1.09, 0.45], [1.25, 0.2], [1.45, -0.25], [1.75, 0]],
    cui: [[0.15, 0], [0.7, 12], [0.8, 12], [0.94, 20], [1, -4, 'm'], [1.25, 0], [1.45, -8], [1.75, 0]],
    ham: [[0, 1], [0.15, 0.85], [0.7, 0.76], [0.92, 0.76], [1, 1.18, 'm'], [1.25, 1.1], [1.75, 1]],
    rang: [[0, 0], [0.7, 28], [0.8, 28], [0.94, 38], [1, -16, 'm'], [1.25, -12], [1.75, 0]],
  },
  scrapmaw_whip: {
    van: [[0, 0]],
    siet: [[0, 0]],
    ha: [[0.2, 0], [0.75, 0.17], [0.95, 0.17], [1.02, -0.22, 'm'], [1.17, -0.22], [1.35, 0], [2, 0]],
    lao: [[0.2, 0], [0.75, -0.75], [0.95, -0.85], [1.02, 0.7, 'm'], [1.1, 0.88, 'l'], [1.17, 0.88], [1.65, 0]],
    cui: [[0.2, 0], [0.75, -6], [0.95, 10], [1.1, 4], [1.65, 0]],
    ham: [[0.2, 1], [0.75, 1.1], [0.95, 0.8], [1.05, 1.18, 'm'], [1.35, 1.05], [1.65, 1]],
    rang: [[0.2, 0], [0.75, 28], [0.98, 34], [1.08, -16, 'm'], [1.3, -12], [1.65, 0]],
  },
  scrapmaw_sweep_near: {
    van: [[0, 0], [1.1, 35], [1.24, 35], [1.36, -20, 'l'], [1.42, -20], [2, 0]],
    siet: [[0, 0], [1.1, 0.06], [1.24, 0.06], [1.36, 0], [2, 0]],
    ha: [[0, 0], [1.1, -0.1], [1.36, 0], [2, 0]],
    lao: [[0, 0]],
    cui: [[0, 0], [1.1, 12], [1.24, 12], [1.36, 0], [2, 0]],
    ham: [[0, 1], [1.1, 0.78], [1.24, 0.78], [1.36, 1.15], [2, 1]],
    rang: [[0, 0], [1.1, 28], [1.26, 32], [1.36, -16, 'm'], [1.6, -10], [2, 0]],
  },
};

const SAN = 0.4; // u, tim tay lúc nằm sàn
/** Đâm càng. Từ T 1,00 tới 1,45 móng cắm vách, không được xê. */
// 0,2 giây cuối trước khi đâm cả tay lẫn thân co lùi thêm một nấc rồi mới bung, để mắt kịp thấy (GDM).
export const DAM = {
  goc: [1.3, 0.3, 0.55], // vai, trong gầm vòng quấn
  ngap: -1.05, // u, cổ tay dừng trước vách chừng này để mũi móng dài 1,1 u vừa chạm cuối vệt
  ngon: [[0, [1.7, 0.3, 0.4]], [0.15, [3.1, 0.4, 0.7]], [0.7, [3.2, 1.0, 1.9]], [0.8, [3.15, 1.0, 1.9]], [0.94, [2.1, 1.0, 2.25]], [0.965, [3.4, 0.3, 1.1], 'm'], [1, [VACH, 0, SAN], 'l'], [1.45, [VACH, 0, SAN]], [1.75, [3.3, 0, 0.9]], [2.05, [1.7, 0.3, 0.4]]],
  khuyu: [[0, [1.5, 0.6, 0.45]], [0.15, [2.3, 1.3, 1.0]], [0.7, [1.0, 3.0, 2.3]], [0.8, [0.95, 3.05, 2.3]], [0.94, [0.1, 3.0, 2.5]], [0.965, [1.9, 1.7, 1.4], 'm'], [0.98, [2.6, 0, SAN], 'l'], [1.25, [2.6, 0, SAN]], [1.45, [2.7, 0, 1.0]], [1.65, [2.3, 0.6, 1.1]], [2.05, [1.5, 0.6, 0.45]]],
  chum: [[0.15, 0], [0.7, 0.4], [0.92, 1], [0.97, 0.5], [1, 0.2], [1.5, 0.6], [2, 1]], // ba ngón: 1 chụm, 0 xòe
  run: { tu: 0.72, toi: 0.94, bien: 0.03 }, // run lúc ghìm, u
  rungGhim: { tu: 1.09, toi: 1.3, bien: 0.1 }, // bụng tay rung ngang lúc ghim, u, ngọn và gốc đứng yên
};

/** Quét càng: góc của tay so với giữa nón (độ), độ vươn (1 là 4 u), khớp xa trễ sau khớp gần bao nhiêu độ. */
export const QUET = {
  goc: [[0, 20], [0.3, -30], [1.1, -68], [1.24, -70], [1.36, 62, 'l'], [1.42, 62], [1.6, 82, 'r'], [2.4, 82]],
  vuon: [[0, 0], [0.3, 0.6], [1.1, 0.8], [1.24, 0.8], [1.3, 1], [1.6, 1], [2.4, 0]],
  tre: [[1.2, 4], [1.26, 15], [1.38, 15], [1.46, 4]],
};

/** Quật xúc tu. dung: dáng dựng từ gốc ra ngọn, thap: dáng cuộn trên sàn khi có xúc tu căng chắn ngang. tre: đốt ngọn chậm hơn đốt gốc bao nhiêu giây. */
export const QUAT = {
  goc: 1.2, san: SAN,
  dung: [[1.6, -0.2, 1.1], [2.5, -1.0, 2.4], [2.5, -1.9, 4.1], [1.3, -2.3, 5.4], [-0.3, -2.3, 5.5], [-1.4, -2.1, 4.6]],
  thap: { tam: 2.7, r: 1.15, vong: 5.4, cao: 0.5 },
  nga: [[0.75, 0], [0.95, 1]], // ngả thêm ra sau lúc ghìm
  len: { tu: 0.2, dai: 0.5, tre: 0.12 }, // dựng lên
  dap: { tu: 0.94, dai: 0.1, tre: 0.06, vong: 0.9 }, // dập xuống: mỗi đốt xoay trong 0,1 giây, ngọn bắt đầu sau gốc 0,06 giây nên cả tay cùng uốn. vong: đốt xoay qua phía trên nhiều hay ít
  run: { tu: 0.75, toi: 0.95, bien: 0.06 },
  gon: { tu: 1.17, toi: 1.35, bien: 0.15 }, // gợn ngang chạy ra ngọn lúc nằm sàn
  nay: { tu: 1.35, dai: 0.17, cao: 0.32 },
  ve: { tu: 1.45, dai: 0.6, tre: 0.35 }, // co về từng đốt: gốc trước, ngọn kéo lê sau 0,35 giây
  lui: { tu: 2.2, lech: 88, cho: 1.6, dai: 1.8, dang: [[1.5, 0, 1.0], [2.9, 0, 1.2], [4.0, 0, 2.2], [4.2, 0, 3.6], [3.4, 0, 4.6]] }, // co ngắn rồi, từ T tu mới dạt sang hông thân, cách hướng camera lech độ, ngọn cong lên chực quật, giữ thêm cho giây nữa, rồi mới trôi về phía neo của nó trong dai giây
};

/** Xúc tu đứt, giây tính từ lúc đứt. bien: biên độ quất, u. gam: đầu ngửa và há miệng, 0 tới 1. */
export const DUT = {
  khung: 0.08, bat: { dai: 0.17, tre: 0.05 }, het: 1.5,
  sauLung: [[1.2, 1.2], [1.5, 2.8], [0.2, 4.2], [-1.9, 4.0], [-2.7, 2.9]], // [ra phía neo, cao]
  bien: [[0.3, 2.5], [0.57, 1.8], [0.84, 1.2], [1.1, 0.3]], nhip: 0.27, tre: 1.6, // giây một vòng quất, ngọn trễ bao nhiêu radian
  gam: [[0, 0], [0.08, 0], [0.35, 1], [1, 1], [1.4, 0]], nguaGam: 35, haGam: 0.2, xoeGam: 30,
};

/** Lúc không ra đòn. */
export const NGHI = {
  vung: { nhip: 3.5, nhipPhu: 2.3, ra: 2.9, ngang: 1.5, cao: 1.0 }, // xúc tu đứt vung chậm
  vong: 0.25, vongTho: 0.1, rung: 0.03, rungYeu: 0.05, // xúc tu căng: võng, hít vào thì căng lên, rung và rung thêm khi neo yếu
  nhin: { toc: 240, tre: 0.09 }, // đầu quay nhanh nhất độ mỗi giây, độ trễ giây
};
/** Trúng đạn: xúc tu bật ngang, sóng chạy, đầu ngoảnh. */
export const TRUNG = { lech: 0.35, dai: 0.45, song: 12, ngoanh: 25, ngoanhNho: 8, cach: 2.5, toi: 0.12, ve: 0.5 };
