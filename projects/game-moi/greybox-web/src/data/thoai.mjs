// Câu thoại của UI-05 và UI-53, mã theo strings/strings.tsv và gdd/he-thong/cot-truyen.md (bảng "Thoại cảnh chương 1", mục 13).
// Không tự viết thêm. Câu mới của gd-story đang là PROPOSED.
export const THE_CHUONG_1 = 'Chương 1: Tỉnh dậy'; // hud.chapter.1, hiện sau cảnh tỉnh dậy

// Nét mặt của chân dung theo câu, tên theo khai-bao-chan-dung.json. Câu không ghi thì để mặt thường.
const MAT = {
  VO_ING_01: 'met', VO_ING_13: 'tap_trung', VO_ING_07: 'buc', VO_ING_04: 'vui',
  VO_LIN_04: 'boi_roi', VO_LIN_23: 'lo', VO_LIN_06: 'lich_su', VO_LIN_15: 'lich_su', VO_LIN_25: 'lich_su',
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
const gapFizzo = [
  c('VO_FIZ_01', 'Fizzo', 'Năm sau tới Solace! Vé còn hai chỗ, một chỗ có ghế!'),
  c('VO_LIN_F01', 'Linh', 'Đuôi tàu ông đang cháy kìa.'),
  c('VO_FIZ_02', 'Fizzo', 'Đó là đèn ăn mừng. Fizzo vừa thành công ngoài dự kiến.'),
  c('VO_LIN_F02', 'Linh', 'Ông nói câu đó mấy lần rồi?'),
  c('VO_FIZ_03', 'Fizzo', 'Mười bảy. Năm nay thành công dữ lắm!'),
  c('VO_FIZ_04', 'Fizzo', 'Fizzo cần cái lõi đẩy mạnh nhất bãi. Mạnh tới mức Fizzo cũng sợ.'),
  c('VO_ING_F01', 'Ingrid', 'Ống xả lắp ngược. Đừng lắp thêm gì mạnh vào đó.'),
];
export const CANH_FIZZO = {
  'fizzo-gap': gapFizzo,
  'fizzo-loa': [
    gapFizzo[0],
    c('VO_LIN_F05', 'Linh', 'Trạm báo đuôi tàu ông có khói kìa.'),
    ...gapFizzo.slice(2, 6),
    c('VO_ING_F04', 'Ingrid', 'Nghe tiếng là biết. Ống xả lắp ngược. Đừng lắp thêm gì mạnh.'),
  ],
  'fizzo-nhan': [
    c('VO_FIZ_05', 'Fizzo', 'Mạnh chưa? Nói mạnh đi. Ở nhà ai cũng nói mạnh.'),
    c('VO_ING_F02', 'Ingrid', 'Mạnh. Lắp vào ống ngược thì ông bay tới Solace thành từng miếng.'),
    c('VO_FIZ_06', 'Fizzo', '...Chưa ai nói với Fizzo chữ "ngược".'),
    c('VO_ING_F03', 'Ingrid', 'Lật lại. Siết bốn con ốc. Đừng dùng vé làm gioăng.'),
    c('VO_LIN_F03', 'Linh', 'Người Trái Đất cũng từng nổ rất nhiều tên lửa rồi mới bay được.'),
    c('VO_FIZ_07', 'Fizzo', 'Họ bán vé trước không?'),
    c('VO_LIN_F04', 'Linh', '...Có người bán.'),
    c('VO_FIZ_08', 'Fizzo', 'Thầy!'),
    c('VO_FIZ_09', 'Fizzo', 'Nó chạy! Nó không nổ! Fizzo hơi thất vọng.'),
    c('VO_FIZ_10', 'Fizzo', 'Năm sau tới... cái mỏ quặng gần đây. Mai Fizzo hỏi nữa được không?'),
  ],
};
export const GHI_CHU_FIZZO = 'Fizzo. Chủ hãng tên lửa. Số lần phóng: 18. Số lần gọi là thành công: 18.';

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
