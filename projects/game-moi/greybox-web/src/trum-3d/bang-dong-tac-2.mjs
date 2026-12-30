// Bảng số động tác Scrapmaw 3D pha 2 (GD-169). gd-combat chỉnh ở đây. Nguồn: briefs/dot66-dong-tac-3d.md mục 13 tới 26.
// Mỗi hàng là một mốc [T, giá trị, kiểu] như bang-dong-tac.mjs: không ghi kiểu là mềm hai đầu, 'm' nhanh dần, 'r' chậm dần, 'l' đều. T tính từ lúc bắt đầu báo.
// Thân: co co giãn dọc thân (1 là thường), s cong chữ S, ngua ngực ngửa lên (độ), dau đầu ngửa thêm (độ), rut đầu vươn ra (u, âm là rụt), ha hạ thấp (u, âm là nhấc),
// toi cả con xê về phía mặt (u), van ngực vặn về phía càng C1 (độ), lan lăn nghiêng về phía C1 (độ), xoay cả con quay thêm (độ), ham độ há miệng, rang răng xòe (độ),
// ngang đuôi lệch về phía C1 (độ), nang đuôi nhấc (độ), thang đuôi duỗi thẳng (0 tới 1), phong phình bán kính.
export const YEN2 = { co: 1, s: 0, ngua: 0, dau: 0, rut: 0, ha: 0.12, toi: 0, van: 0, lan: 0, xoay: 0, ham: 1, rang: 0, ngang: 0, nang: 0, thang: 0, phong: 1 };

/** Giây báo của từng bảng. Trận thật báo dài hơn (luật 72a) thì đoạn đầu tự giãn, cuoi giây chót giữ nguyên nhịp. */
export const BAO2 = { scrapmaw_charge_long: 1.25, scrapmaw_charge_repeat: 1.25, scrapmaw_charge_wall: 1.4, scrapmaw_stab: 1, scrapmaw_tail: 1 };
/** Pha Đánh dài bao lâu. Cú lao thì tới lúc dừng nên không có ở đây. */
export const DANH2 = { scrapmaw_stab: 0.25, scrapmaw_tail: 0.3 };
export const CUOI2 = { scrapmaw_charge_long: 0.3, scrapmaw_charge_repeat: 0.3, scrapmaw_charge_wall: 0.25, scrapmaw_stab: 0.3, scrapmaw_tail: 0.25 };

const HAM = { // cú hãm: thân thấp, càng dang, miệng ngậm
  co: [[0.35, 1], [0.95, 0.88], [1.15, 0.88], [1.25, 1.02, 'm']],
  s: [[0.35, 0], [0.95, 0.8], [1.15, 0.8], [1.25, 0, 'm']],
  ha: [[0, 0.12], [0.35, 0.22], [0.95, 0.42], [1.15, 0.42], [1.25, 0.36]],
  rut: [[0.35, 0], [0.95, -0.4], [1.15, -0.4], [1.25, 0.3, 'm']],
  dau: [[0, 0], [0.95, -10], [1.15, -10], [1.25, -6]],
  ham: [[0, 1], [0.2, 0.85], [0.95, 0.75], [1.15, 0.75], [1.25, 1.1]],
  rang: [[0, 0], [0.35, 8], [0.95, 26], [1.15, 30], [1.25, -8]],
  ngang: [[0, 0], [0.35, 12], [0.95, -60], [1.15, -60], [1.25, -10]],
  thang: [[0.95, 0], [1.25, 0.8]],
  toi: [[1.15, 0], [1.25, 0.1]],
};
export const THAN2 = {
  scrapmaw_charge_long: HAM,
  scrapmaw_charge_repeat: HAM,
  scrapmaw_charge_wall: { // cú đâm vách: lùi, dựng cao, gầm, cuộn, im, đạp
    co: [[0.8, 1], [1.12, 0.85], [1.3, 0.85], [1.4, 1.05, 'm']],
    s: [[0.8, 0], [1.12, 1], [1.3, 1], [1.4, 0, 'm']],
    ngua: [[0, 0], [0.3, 24], [0.75, 24], [1.1, -6], [1.3, -6], [1.4, 0]],
    ha: [[0, 0.12], [0.3, -0.05], [0.75, -0.05], [1.12, 0.5], [1.3, 0.5], [1.4, 0.36]],
    dau: [[0, 0], [0.15, 0], [0.32, 34], [0.75, 34], [1.1, -20], [1.4, -14]],
    rut: [[0.8, 0], [1.12, -0.6], [1.3, -0.6], [1.4, 0.3, 'm']],
    ham: [[0.1, 1], [0.22, 1.25], [0.72, 1.25], [1.0, 0.75], [1.4, 0.78]],
    rang: [[0.1, 0], [0.25, 36], [0.72, 36], [1.05, 20], [1.4, -10]],
    ngang: [[0, 0], [0.8, 25], [1.12, 80], [1.3, 80], [1.4, 0, 'm']],
    nang: [[0, 0], [0.8, -25], [1.3, -25], [1.4, 0]],
    thang: [[1.12, 0.2], [1.3, 0.2], [1.4, 1, 'm']],
  },
  scrapmaw_stab: { // đâm càng: lực đi từ hai càng cắm sàn qua hông ra vai C1
    van: [[0.35, 0], [0.7, 30], [0.8, 31], [0.94, 38], [1, -15, 'm'], [1.25, -10], [1.75, 0]],
    ha: [[0, 0.12], [0.35, 0.27], [1.45, 0.27], [1.75, 0.12]],
    toi: [[0.7, 0], [0.94, -0.2], [1, 0.3, 'm'], [1.25, 0.3], [1.45, 0.1], [1.75, 0]],
    dau: [[0.35, 0], [0.94, -8], [1, 2], [1.75, 0]],
    ham: [[0, 1], [0.7, 0.8], [0.94, 0.76], [1, 1.18, 'm'], [1.25, 1.1], [1.75, 1]],
    rang: [[0, 0], [0.7, 26], [0.94, 36], [1, -16, 'm'], [1.25, -12], [1.75, 0]],
    ngang: [[0.35, 0], [0.7, -20], [1.45, -20], [1.75, 0]],
    nang: [[0.35, 0], [0.7, -30], [1.45, -30], [1.75, 0]],
    thang: [[0.35, 0], [0.7, 0.7], [1.45, 0.7], [1.75, 0]],
  },
  scrapmaw_tail: { // quét đuôi: vặn ngược 40 độ rồi quay 200 độ, xong quay nốt cho về hướng cũ
    xoay: [[0.3, 0], [0.75, -40], [0.92, -40], [1.12, 160, 'l'], [1.17, 162], [1.3, 176], [1.8, 360]],
    ha: [[0, 0.12], [0.75, 0.42], [1.17, 0.42], [1.8, 0.12]],
    van: [[0.3, 0], [0.75, 14], [0.92, 14], [1.02, -18], [1.3, 0]],
    dau: [[0.3, 0], [0.75, -8], [0.92, -8], [1.02, 4], [1.8, 0]],
    ham: [[0, 1], [0.75, 0.8], [0.92, 0.78], [1.0, 1.2, 'm'], [1.3, 1]],
    rang: [[0, 0], [0.75, 28], [0.92, 34], [1.0, -14, 'm'], [1.4, 0]],
    ngang: [[0, 0], [0.3, 0], [0.75, -105], [0.92, -110], [1.02, -62, 'l'], [1.12, -55], [1.3, -20], [1.45, 25], [1.8, 0]], // quấn sát thân, rồi trễ sau hông nên chót quét ở chừng 3,6 u
    nang: [[0, 0], [0.3, 0], [1.3, 0], [1.5, 8], [1.8, 0]],
    thang: [[0, 0], [0.3, 1], [1.35, 1], [1.8, 0]],
  },
};

/** Đang lao. */
export const LAO2 = {
  scrapmaw_charge_long: { co: 1.08, ha: 0.3, toi: -0.6, rut: 0.2, dau: -8, ham: 1.1, rang: -10, thang: 1 },
  scrapmaw_charge_repeat: { co: 1.08, ha: 0.3, toi: -0.6, rut: 0.2, dau: -8, ham: 1.1, rang: -10, thang: 1 },
  scrapmaw_charge_wall: { co: 1.08, ha: 0.3, toi: -0.6, rut: 0.2, dau: -18, ham: 0.78, rang: -12, thang: 1, lan: 15 },
};
/** Vừa hãm lại, giây tính từ lúc dừng. */
export const HAM2 = {
  toi: [[0, -0.6], [0.12, 0.35, 'r'], [0.4, 0]], co: [[0, 1.05], [0.12, 0.88], [0.4, 1]], ha: [[0, 0.3], [0.12, 0.36], [0.5, 0.12]],
  dau: [[0, -6], [0.12, -16], [0.45, 0]], ngang: [[0, 0], [0.15, 0], [0.32, 42], [0.7, 0]], thang: [[0, 1], [0.2, 0.8], [0.7, 0]], ham: [[0, 1.1], [0.3, 1]], rang: [[0, -10], [0.4, 0]],
  lac: 12, // độ, lắc đầu ở lượt hồi dài của cú hãm hai
};

/** Chỗ móng tựa lúc rình [dọc, ngang] và chỗ móng lúc lao, lúc văng, lúc ngồi [dọc, ngang, cao], u tính từ tâm thân. */
export const CHAN2 = {
  tua: { C1: [2.2, 2.4], C2: [2.7, -1.5], C3: [1.1, -2.8] },
  dang: { C1: [0.6, 3.5, 1.0], C2: [1.0, -3.1, 0.9], C3: [-1.2, -3.2, 1.0] },
  ep: { C1: [0.7, 1.7, 0.7], C2: [1.2, -1.2, 0.5], C3: [-0.9, -1.6, 0.8] },
  chong: { C1: [3.5, 1.2, 1.2], C2: [3.5, -1.0, 0.8] },
  vang: { C1: [2.9, 2.2, 2.2], C2: [2.9, -1.8, 1.6], C3: [2.0, -2.6, 2.2] },
  quet: { C1: [3.5, 0.8, 0.5], C3: [0.6, -2.6, 0.8] },
  tru: [0.6, -0.3], // chỗ C2 cắm làm trụ xoay ở cú quét đuôi
  buoc: { dai: 0.3, nhanh: 0.1, cao: 0.5, lech: 0.55, toiDa: 2.3, don: 1.1 }, // giây một bước, giây một bước lúc xoay gấp, cao, lệch bao nhiêu u thì nhấc, lệch bao nhiêu thì nhấc cả càng thứ hai, bước đón trước bao nhiêu u
};

/** Húc rồi ngồi lộ lõi, giây tính từ lúc húc. con là giây còn lộ. */
export const LO = {
  khung: 0.08, ngoi: 0.42, qua: 1.08, het: 0.6, // khựng, ngồi tới dáng mở ngực, ngả quá bao nhiêu, về đúng dáng
  vo: [0.12, 0.32], cao: 0.6, ngucCam: 35, // vỏ bật từ giây nào tới giây nào, bay cao nhất, ngực lệch camera nhiều nhất bao nhiêu độ
  dao: { do: 4, nhip: 1.6, dau: 12 }, tinh: 0.5, cam: { C2: 0.46, C1: 0.3, C3: 0.2 }, // đảo người, giây tỉnh trước khi hết, C2 chạm sàn lúc nào, C1 và C3 bấu sàn khi còn bao nhiêu giây
};
/** Lõi rạn một nấc: vỏ sập rồi đổ sấp, giây tính từ lúc rạn. */
export const KHEP = { vo: [0.05, 0.2], sap: 0.35, ham: [[0, 1], [0.08, 1.2], [0.25, 1]], ngua: [[0, 0], [0.05, -10], [0.35, 0]] };

/** Đâm càng của C1. Điểm [dọc, ngang, cao] theo vệt, u, tính từ tâm thân. */
export const DAM2 = {
  xa: 10.7, mong: 1.62, // với xa nhất, chiều dài móng
  mui: [[0, [2.2, 2.4, 0.1]], [0.35, [1.9, 2.3, 1.2]], [0.7, [1.5, 1.7, 2.1]], [0.8, [1.45, 1.7, 2.1]], [0.94, [0.6, 1.7, 2.3]], [0.965, [2.6, 0.9, 1.5], 'm'], [1, ['XA', 0, 0.4], 'l'], [1.45, ['XA', 0, 0.4]], [1.75, [3.4, 1.4, 1.0]], [2.05, [2.2, 2.4, 0.1]]],
  khuyu: [[0, [0.9, 2.1, 2.4]], [0.35, [0.3, 2.3, 2.5]], [0.7, [-0.7, 1.9, 2.7]], [0.94, [-1.1, 1.9, 2.8]], [0.965, [0.6, 1.5, 2.1], 'm'], [0.98, [2.4, 0.2, 0.7], 'l'], [1.25, [2.4, 0.2, 0.6]], [1.45, [2.4, 0.4, 1.4]], [2.05, [0.9, 2.1, 2.4]]],
  tru: { gan: 1.5, cao: 3.3, ton: 1.6 }, het: 2.05, // tim vệt cách tâm trụ dưới gan u thì tay vắt qua đỉnh trụ, tốn thêm ton u
};

/** Rời tổ, giây tính từ lúc neo cuối vỡ. */
export const ROI = {
  het: 2, thao: 0.75, roiTru: 1.3, dap: 1.5, cach: 3.2, dinh: 5, // bắt đầu tháo, rời hẳn trụ, đáp xong, chỗ đáp cách tâm trụ về phía cửa, đầu cao nhất
  dau: [[0.75, 0], [1.1, 0.42, 'm'], [1.3, 0.8, 'l'], [1.5, 1, 'r']], // đầu đi được bao nhiêu phần của đoạn đường mới
  duoi: [[0.75, 0], [1.02, 0.12, 'm'], [1.3, 0.72, 'l'], [1.5, 1, 'r']], // chót đuôi đi được bao nhiêu phần quãng của nó
  doiGiap: 1.12, moc: [1.12, 1.32], phinh: 1.15, // giáp pha 1 rụng lúc nào (đang vọt qua đỉnh trụ), gai, vỏ và càng mọc ra từ giây nào tới giây nào, cả con phồng lúc đáp
  dung: { // vươn, gầm, hạ
    ngua: [[1.5, 0], [1.6, 30], [1.78, 30], [2, 0]], dau: [[1.5, -10], [1.6, 18], [1.78, 18], [2, 0]], ham: [[1.5, 1], [1.58, 1.25], [1.78, 1.25], [2, 1]], rang: [[1.5, 0], [1.6, 38], [1.78, 38], [2, 0]],
    ha: [[1.42, 0.12], [1.5, 0.37], [1.6, 0], [1.78, 0], [2, 0.12]], phong: [[1.5, 1.15], [1.72, 1.15], [1.95, 1]], nang: [[1.5, 0], [1.55, -30], [1.75, -30], [2, 0]], thang: [[1.5, 0.3], [1.55, 0.7], [1.75, 0.7], [2, 0]],
  },
  co: { cao: 3.5, tu: 1.52, ha: 1.88 }, // C1 giơ cao rồi cắm sàn
};

/** Chết, giây tính từ lúc lõi vỡ. Xác giữ dáng ở giây het. */
export const CHET = {
  het: 1.75,
  loiSan: 1.5, // viên lõi dưới sàn hiện ở giây này. Lõi vỡ ở giây 0,6, hiện sớm hơn thì cụm mảnh đang bung trông như viên thứ hai
  buoc: { gan: 2, dai: 0.8, C1: [2.3, 2.1, 0], C2: [2.3, -2.0, 0], nhun: 0.16 }, // chỗ nằm xa hơn gan u thì phần dôi đi trước bằng hai bước loạng choạng trong dai giây, C1 bước trước rồi C2, chỗ đặt móng tính từ thân
  giu: { tu: 0.42, dai: 1, lac: 5, nhip: 0.9 }, // chờ camera P3 tới nơi rồi mới đổ: khựng ở giây tu, lâu nhất dai giây, thân lảo đảo lac độ, nhip vòng mỗi giây
  ngua: [[0.1, 0], [0.28, 14], [0.45, 4]], dau: [[0.1, 0], [0.28, 26], [0.5, -6]], lan: [[0, 0]], ha: [[0.1, 0.12], [0.3, 0.05]], phong: [[1.1, 1], [1.6, 0.95]], thang: [[0, 0]], nang: [[0, 0]], ngang: [[0, 0]],
  ham: [[0.1, 1], [0.25, 1.25], [1.1, 0.85], [1.6, 0.7]], rang: [[0.1, 0], [0.25, 34], [1.0, 0], [1.5, -30]], // răng cụp vào
  vo: [[0.1, 1], [0.3, 1.4], [0.45, 1.4], [0.8, 1.75]],
  xac: [[0.42, 0], [1.05, 1, 'm'], [1.12, 0.94], [1.24, 1]], // đổ vào dáng xác trong 0,63 giây cho nặng, nảy một nhịp
  dauGuc: [[0.62, 0], [1.24, 1, 'm'], [1.32, 0.93], [1.45, 1]], // đầu rơi sau cùng
  xin: [[0.7, 0], [1.6, 1]],
  giap: [[0.4, 0], [1.0, 1]], // hai cánh giáp bật khỏi ngực, văng ra sàn
  tay: { C1: [[0.1, [2.6, 3.2, 2.6]], [0.5, [2.8, 2.6, 2.4]], [1.1, [2.8, 0.7, 0.12]]], C2: [[0.1, [2.3, -1.9, 0]], [0.5, [2.4, -2.0, 0]], [1.0, [2.0, -2.7, 0.12]]], C3: [[0.1, [1.6, -3.4, 2.2]], [0.45, [1.4, -3.4, 1.4]], [1.05, [-2.6, 0.5, 0.12]]] },
};
/** Dáng xác: đổ ngang màn hình, bụng và ngực rỗng nghiêng ngửa về camera, cổ cong ra trước cho miệng nằm gần người xem, đuôi vòng ra sau lưng, hai cánh giáp rời ra nằm phẳng trên sàn.
 *  Đuôi mà chĩa ra trước thì cả xác thành con voi (Art). Trục như GOC2: trước mặt là -z, đầu đổ về bên C1 (+x). */
export const XAC = {
  than: [[-2.4, 0.06, 2.85], [-2.9, 0.26, 2.2], [-2.75, 0.5, 1.45], [-1.95, 0.8, 0.8], [-1.0, 1.05, 0.35], [-0.1, 1.24, 0.1], [0.85, 1.3, 0.05], [1.7, 1.25, -0.15], [2.35, 1.15, -0.65]],
  dau: [2.65, 1.02, -1.25], ngua: -10, quay: 22, // miệng chúi, ngoảnh sang bên C1
  ben: [0, -0.77, -0.64], // hông bên C1 úp xuống sàn, bụng ngửa lên chừng 40 độ
  vai: { C1: [0.9, 0.7, -0.95], C2: [-0.35, 0.75, -0.95], C3: [0.1, 2.1, 0.5] },
  giap: [[-3.2, 0.4, -0.7], [3.3, 0.4, 2.3]], // chỗ hai cánh giáp nằm
};
