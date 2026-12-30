// Câu thoại của UI-05 và UI-53, mã theo strings/strings.tsv và gdd/he-thong/cot-truyen.md (bảng "Thoại cảnh chương 1", mục 13).
// Không tự viết thêm. Câu mới của gd-story đang là PROPOSED.
export const THE_CHUONG_1 = 'Chương 1: Tỉnh dậy'; // hud.chapter.1, hiện sau cảnh tỉnh dậy

// Nét mặt của chân dung theo câu, tên theo khai-bao-chan-dung.json. Câu không ghi thì để mặt thường.
const MAT = {
  VO_ING_01: 'met', VO_ING_13: 'tap_trung', VO_ING_07: 'buc', VO_ING_04: 'vui',
  VO_LIN_04: 'boi_roi', VO_LIN_23: 'lo', VO_LIN_06: 'lich_su', VO_LIN_15: 'lich_su', VO_LIN_25: 'lich_su',
  VO_FIZ_06: 'hut_hang', VO_FIZ_09: 'hut_hang', VO_DOB_07: 'hut_hang', // khách VIP: câu còn lại mặt vui
};
const c = (ma, ten, cau) => ({ ma, ten, cau, mat: MAT[ma] });
// Khóa là mã mốc. Ngoài ra: 'UI-05' cảnh tỉnh dậy, 'sua-KH05' lúc nộp đủ vật liệu Xưởng, 'khen-mau' mẫu sống ba sao đầu tiên.
// Câu dưới tờ hình vẽ trong Sổ tay, hiện sau khi Linh dịch (strings.tsv notebook.ve_tikko).
export const GHI_CHU_TIKKO = 'Linh dịch: trong xác Cinder có con vật quấn quanh lõi sáng. Tàu Oru gọi nó là Con Ôm Sáng.';
export const CANH = {
  'UI-05': [ // giay: độ dài bản thu, phụ đề đi theo. lang: khoảng im sau câu, đã nằm trong bản thu
    { ...c('VO_EMB_08', 'Trạm Ember', 'Buồng ngủ đông đã mở. Chào mừng trở lại.'), giay: 2.7 },
    { ...c('VO_EMB_09', 'Trạm Ember', 'Đang kết nối với tàu mẹ Cradle.'), giay: 2.4 },
    { ...c('VO_EMB_10', 'Trạm Ember', 'Không có tín hiệu.'), giay: 3.3, lang: 2 },
    { ...c('VO_EMB_11', 'Trạm Ember', 'Neo đã hỏng. Trạm đang trôi.'), giay: 2.3 },
  ],
  'C1.2': [], // cảnh không chữ, dựng ở ui/man/neo.mjs
  'C1.4': [
    c('VO_ING_01', 'Ingrid', 'Thôi, cảm ơn để sau đi, đưa tôi cái cờ lê cái đã.'),
    c('VO_ING_13', 'Ingrid', 'Vỏ thủng. Dây đứt. Máy nằm im cả. Được, vẫn cứu được.'),
  ],
  'sua-KH05': [
    c('VO_ING_07', 'Ingrid', 'Trời ạ, bo mạch gì mà cháy quá nửa rồi. Thôi thôi, đưa hết đây.'),
  ],
  'C1.6': [
    c('VO_LIN_04', 'Linh', 'Ôi cảm ơn đã kéo tôi về nha! Mà tôi mới dậy là nói nhiều lắm đó, xin lỗi trước.'),
    c('VO_LIN_23', 'Linh', 'Sửa bộ đàm với cảng đi. Ngoài kia có khách mà mình gọi không được.'),
  ],
  'C1.7': [
    c('VO_LIN_06', 'Linh', 'A lô, trạm Ember đây, chúng tôi còn sống, cảng đang mở.'),
    c('VO_LIN_15', 'Linh', 'Trạm mở đủ ba cửa rồi nha, ai nghe được thì ghé chơi!'),
  ],
  'khen-mau': [c('VO_ING_04', 'Ingrid', 'Ồ, còn nguyên cơ à, bắt khéo đấy. Đừng có nướng nó thành vụn nhé.')],
  // Chỉ phát khi Linh về trước đơn đầu (bản lưu cũ): đã có người dịch nên không có tàu líu ríu.
  'C1.8': [
    c('VO_TIK_C18_1', 'Tikko', 'Hàng ngon ghê! Mà Tikko không thích mắc nợ đâu, Tikko trả thêm một chuyện nha?'),
    c('VO_TIK_C18_2', 'Tikko', 'Này, trong xác Cinder ấy, có con to lắm, nó ôm khư khư cái lõi, tàu Oru né hết.'),
    c('VO_TIK_C18_6', 'Tikko', 'Muốn lấy lõi thì đi cửa này. Tikko vẽ rồi, vẽ đẹp nữa.'),
    c('VO_ING_14', 'Ingrid', 'Lõi ở khoang máy hả? Đúng thứ động cơ mình đang thiếu.'),
  ],
  // Linh đọc hình vẽ Tikko để lại. Không tự xếp hàng, chèn vào cảnh C1.6 (canhCua).
  'C1.10': [
    c('VO_LIN_20', 'Linh', 'Khoan, đang nói gì vậy ta? Chữ Oru này tôi học hồi ở phái bộ.'),
    c('VO_LIN_21', 'Linh', 'Để tôi coi hết đã. Đọc sót một nét là sai cả đường đi.'),
    c('VO_EMB_12', 'Trạm Ember', 'Đang phát lại bản ghi tối đầu.'),
    c('VO_TIK_C18_2', 'Tikko', 'Này, trong xác Cinder ấy, có con to lắm, nó ôm khư khư cái lõi, tàu Oru né hết.'),
    c('VO_TIK_C18_6', 'Tikko', 'Muốn lấy lõi thì đi cửa này. Tikko vẽ rồi, vẽ đẹp nữa.'),
    c('VO_LIN_22', 'Linh', 'Chữ này là tên con đó. Tôi tạm dịch là Scrapmaw.'),
    c('VO_ING_14', 'Ingrid', 'Lõi ở khoang máy hả? Đúng thứ động cơ mình đang thiếu.'),
  ],
  'C1.9': [
    c('VO_EMB_13', 'Trạm Ember', 'Lõi đã cấp nguồn. Máy thu tầm xa đang chạy.'),
    c('VO_BRA_05', 'Bram', 'Lantern gọi đây. Có ai nghe hông? Làm ơn... trả lời giùm cái.'),
    c('VO_LIN_25', 'Linh', 'Có! Ember đây! Tụi tôi nghe được!'),
    { ...c('VO_BRA_06', 'Bram', 'Nói lại lần nữa được hông?'), im: 2 }, // im 2 giây sau câu của Linh rồi mới có câu này
    c('VO_LIN_26', 'Linh', 'Ember đây. Tụi tôi nghe ông.'),
    c('VO_BRA_04', 'Bram', 'Ối trời, có người thiệt! Lantern ở Vành đai trong, ghi toạ độ lẹ, ui cái lưng.'),
    c('VO_LIN_09', 'Linh', 'Ý ông ấy là mừng lắm đó. Ủa khoan, trong sóng có một khe qua Rạn vụn nè!'),
  ],
};

// GD-183 có bảng riêng vì thoại chương 1 đối chiếu với strings.tsv.
export const ten_vip_1 = 'Elonko';
export const ten_vip_2 = 'Trumbo';

const gapFizzo = [
  c('VO_FIZ_01', ten_vip_1, 'Năm sau tới Solace! Năm ngoái cũng hẹn năm sau, vé vẫn xài được!'),
  c('VO_LIN_F01', 'Linh', 'Tàu ông vừa húc vô bến kìa.'),
  c('VO_FIZ_02', ten_vip_1, 'Tàu tự lái đó! Nó tự tìm ra bến. Tìm hơi mạnh.'),
  c('VO_FIZ_03', ten_vip_1, 'Đuôi cháy hả? Thành công ngoài dự kiến, lần thứ mười bảy!'),
  c('VO_FIZ_04', ten_vip_1, `Trạm này được. ${ten_vip_1} mua. Mua luôn đèn, luôn cái ghế cô đang ngồi.`),
  c('VO_FIZ_11', ten_vip_1, `Chưa bán hả? Vậy bán ${ten_vip_1} cái lõi đẩy mạnh nhất bãi.`),
  c('VO_ING_F01', 'Ingrid', 'Ống xả lắp ngược. Đừng lắp thêm gì mạnh vào đó.'),
];
const gapDobu = [
  c('VO_DOB_01', ten_vip_2, `${ten_vip_2} tới rồi! Cuộc cập bến lớn nhất lịch sử. Ai cũng nói vậy.`),
  c('VO_LIN_D01', 'Linh', 'Ai đâu? Tối nay bến trống mà.'),
  c('VO_DOB_02', ten_vip_2, `Trống kỷ lục! Trạm nhỏ quá, sơn chữ ${ten_vip_2.toUpperCase()} lên là to liền.`),
  c('VO_DOB_03', ten_vip_2, `${ten_vip_2} cần thứ to nhất. To hơn cái to nhất hôm qua, cũng của ${ten_vip_2}.`),
  c('VO_ING_D01', 'Ingrid', 'Một trăm tám mươi Tally.'),
  c('VO_DOB_04', ten_vip_2, `Một trăm tám mươi? Xúc phạm! Ba trăm sáu mươi! ${ten_vip_2} thắng đậm!`),
];
export const CANH_FIZZO = {
  'fizzo-gap': gapFizzo,
  'fizzo-loa': [
    gapFizzo[0],
    c('VO_LIN_F05', 'Linh', 'Trạm báo có tàu vừa húc vô bến.'),
    ...gapFizzo.slice(2, 6),
    c('VO_ING_F04', 'Ingrid', 'Nghe tiếng là biết. Ống xả lắp ngược. Đừng lắp thêm gì mạnh.'),
  ],
  'fizzo-nhan': [
    c('VO_FIZ_05', ten_vip_1, 'Mạnh chưa? Nói mạnh đi. Ở nhà ai cũng nói mạnh.'),
    c('VO_ING_F02', 'Ingrid', 'Mạnh. Lắp vào ống ngược thì ông bay tới Solace thành từng miếng.'),
    c('VO_FIZ_06', ten_vip_1, `...Chưa ai nói với ${ten_vip_1} chữ "ngược".`),
    c('VO_ING_F03', 'Ingrid', 'Lật lại. Siết bốn con ốc. Đừng dùng vé làm gioăng.'),
    c('VO_LIN_F03', 'Linh', 'Người Trái Đất cũng từng nổ rất nhiều tên lửa rồi mới bay được.'),
    c('VO_FIZ_07', ten_vip_1, 'Họ bán vé trước không?'),
    c('VO_LIN_F04', 'Linh', '...Có người bán.'),
    c('VO_FIZ_08', ten_vip_1, 'Thầy!'),
    c('VO_FIZ_09', ten_vip_1, `Nó chạy! Nó không nổ! ${ten_vip_1} hơi thất vọng.`),
    c('VO_FIZ_10', ten_vip_1, `Năm sau tới mỏ quặng gần đây. Năm sau thiệt. Cô nhắc ${ten_vip_1} nha.`),
  ],
  'dobu-gap': gapDobu,
  'dobu-loa': gapDobu,
  'dobu-nhan': [
    c('VO_DOB_05', ten_vip_2, `To thật! Không lọt cửa tàu luôn. Tuyệt! Tên nó là ${ten_vip_2}.`),
    c('VO_DOB_06', ten_vip_2, `Trả gấp đôi. Giờ thì mấy người phải thích ${ten_vip_2} gấp đôi.`),
    c('VO_ING_D02', 'Ingrid', 'Tiền thừa cầm về. Tôi không bán cái đó.'),
    c('VO_DOB_07', ten_vip_2, `Vậy... mấy người ghét ${ten_vip_2} hả?`),
    c('VO_LIN_D02', 'Linh', 'Ghét thì ai nấu cho ông ăn? Ngồi xuống đi, canh nguội bây giờ.'),
    c('VO_DOB_08', ten_vip_2, `Canh này nhỏ quá. ...Cho ${ten_vip_2} chén nữa.`),
  ],
};

export const KHACH_VIP = {
  fizzo: {
    ten: ten_vip_1,
    ghiChu: `${ten_vip_1}. Phóng 18 lần, thành công 18 lần. Tới nơi: năm sau.`,
    che: [
      `Chưa có? Tốt! ${ten_vip_1} cũng chưa sửa xong vụ nổ hôm qua. Năm sau sửa.`,
      `${ten_vip_1} không giục. ${ten_vip_1} chỉ bán trước vé ngày giao hàng.`,
      `Bán trạm cho ${ten_vip_1} đi. Hai tuần là xong món. Chắc vậy.`,
    ],
    xong: [
      `Ba ngày không nổ! Khách tưởng ${ten_vip_1} nghỉ làm.`,
      `${ten_vip_1} bật tự lái, nó đậu đúng bến luôn! ...Bến của người ta.`,
      `${ten_vip_1} hỏi ống này lắp chiều nào. ${ten_vip_1} biết hỏi rồi đó!`,
    ],
  },
  dobu: {
    ten: ten_vip_2,
    ghiChu: `${ten_vip_2}. Nhiều thứ to nhất. Thích một chén canh cỡ thường.`,
    che: [
      `Chưa có? ${ten_vip_2} chờ giỏi nhất, chưa ai chờ giỏi vậy.`,
      `${ten_vip_2} sơn tên sẵn lên chỗ sẽ để nó rồi. Sơn lớn. Đừng chùi.`,
      `Làm lâu cũng được. ${ten_vip_2} tuyên bố trước: vụ này ${ten_vip_2} thắng rồi.`,
    ],
    xong: [
      `${ten_vip_2} khoe khắp bãi. Họ hỏi to cỡ nào. ${ten_vip_2} nói: to hơn.`,
      `${ten_vip_2} ghé vì làm ăn. Canh chín chưa? Làm ăn là phải có canh.`,
      `Cái chén này ${ten_vip_2} không đề tên đâu. ...Đề nhỏ thôi.`,
    ],
  },
};

export function cauGheVip(id, daXong, lan) {
  const khach = KHACH_VIP[id];
  const ds = daXong ? khach.xong : khach.che;
  return ds[lan % ds.length];
}

/** Câu của một cảnh theo trạng thái: đơn đầu và Linh tới trước sau đều được (cot-truyen.md, C1.8 và C1.10). */
export function canhCua({ milestones: m }, id) {
  if (id === 'C1.6' && m['C1.8']) return [CANH[id][0], ...CANH['C1.10'], ...CANH[id].slice(1)]; // đã bán trước khi Linh về: cô đọc hình vẽ
  if (id === 'C1.8' && !m['C1.6']) return []; // chưa ai dịch, tàu chỉ có bong bóng hình
  return CANH[id] ?? CANH_FIZZO[id];
}

// Nói chuyện trên trạm (GD-136, briefs/dot52, PROPOSED, chưa có giọng). Trong mỗi người, câu hợp trạng thái hơn đứng trước.
const n = (ma, ten, cau, khi) => ({ ma, ten, cau, khi });
export const NOI = {
  'NPC-INGRID': [
    n('NOI_ING_04', 'Ingrid', 'Có cái van tiết lưu nữa là tôi cho động cơ nổ được.', (s) => s.haBoss && !s.coVan),
    n('NOI_ING_05', 'Ingrid', 'Tôi xem sơ đồ rồi. Nó bám bằng mấy cái neo. Bứt neo trước đã.', (s) => s.quaDon && !s.haBoss),
    n('NOI_ING_02', 'Ingrid', 'Cần chế gì cứ bảo. Máy này tôi chỉnh lại rồi, chạy êm lắm.', (s) => s.xuong),
    n('NOI_ING_01', 'Ingrid', 'Đứng nhìn thì xưởng nó không tự lành đâu nhé.', (s) => !s.xuong),
  ],
  'NPC-LINH': [
    n('NOI_LIN_04', 'Linh', 'Nãy giờ tôi nín thở chờ bạn về đó. Ừ, thở được rồi.', (s) => s.haBoss),
    n('NOI_LIN_03', 'Linh', 'Sóng đẹp lắm, mở cảng đi, tôi gọi khách cho.', (s) => s.cang && s.toi),
    n('NOI_LIN_06', 'Linh', 'Tối nay mình bán gì ta? Thấy gì ngon thì tha về giùm.', (s) => s.cang && !s.toi),
    n('NOI_LIN_05', 'Linh', 'Trong tiếng rè có một đoạn cứ lặp lại. Chưa rõ là gì.', (s) => !s.lienLac || !s.cang),
  ],
};
/** Câu hợp nhất lúc này, tránh lặp câu vừa nói (maTruoc). */
export function cauNoi(g, ma, coVan, maTruoc) {
  const s = { xuong: !!g.rooms.KH05, lienLac: !!g.rooms.KH06, cang: !!g.rooms.KH07, toi: g.phase === 'evening', quaDon: !!g.milestones['C1.8'], haBoss: !!g.flags.bossDown, coVan: coVan || !!g.rooms.ENG1 };
  const hop = NOI[ma].filter((c) => c.khi(s));
  return hop.find((c) => c.ma !== maTruoc) ?? hop[0];
}

// Bong bóng trong phiên bán (UI-40), Dev 5 vẽ. Hiện lúc giao xong đơn hướng dẫn, không dừng phiên.
export const BONG_BONG = {
  'C1.8': c('VO_TIK_C18_0', 'Tikko', 'Tikko biết chỗ có lõi to lắm nha, xong phiên Tikko kể cho!'),
};
