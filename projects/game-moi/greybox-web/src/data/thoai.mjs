// Câu thoại của UI-05 và UI-53, mã theo strings/strings.tsv và gdd/he-thong/cot-truyen.md (bảng "Thoại cảnh chương 1", mục 13).
// Không tự viết thêm. Câu mới của gd-story đang là PROPOSED.
export const THE_CHUONG_1 = 'Chương 1: Tỉnh dậy'; // hud.chapter.1, hiện sau cảnh tỉnh dậy

// Nét mặt của chân dung theo câu, tên theo khai-bao-chan-dung.json. Câu không ghi thì để mặt thường.
const MAT = {
  VO_ING_01: 'met', VO_ING_06: 'tap_trung', VO_ING_07: 'buc', VO_ING_04: 'vui',
  VO_LIN_04: 'boi_roi', VO_LIN_16: 'lo', VO_LIN_06: 'lich_su', VO_LIN_15: 'lich_su', VO_LIN_08: 'lich_su',
};
const c = (ma, ten, cau) => ({ ma, ten, cau, mat: MAT[ma] });
// Khóa là mã mốc. Ngoài ra: 'UI-05' cảnh tỉnh dậy, 'sua-KH05' lúc nộp đủ vật liệu Xưởng, 'khen-mau' mẫu sống ba sao đầu tiên.
export const CANH = {
  'UI-05': [
    c('VO_EMB_01', 'Trạm Ember', 'Trạm Ember đây, trạm đang trôi, vẫn chưa neo lại được.'),
    c('VO_EMB_02', 'Trạm Ember', 'Buồng ngủ đông vừa mở. Liên lạc hỏng, cảng cũng hỏng.'),
  ],
  'C1.2': [], // cảnh không chữ, dựng ở ui/man/neo.mjs
  'C1.4': [
    c('VO_ING_01', 'Ingrid', 'Thôi, cảm ơn để sau đi, đưa tôi cái cờ lê cái đã.'),
    c('VO_ING_06', 'Ingrid', 'Xưởng hỏng bét rồi, kiếm mảnh vỏ, quặng, cáp với bo mạch về đây.'),
  ],
  'sua-KH05': [
    c('VO_ING_07', 'Ingrid', 'Trời ạ, bo mạch gì mà cháy quá nửa rồi. Thôi thôi, đưa hết đây.'),
  ],
  'C1.6': [
    c('VO_LIN_04', 'Linh', 'Ôi cảm ơn đã kéo tôi về nha! Mà tôi mới dậy là nói nhiều lắm đó, xin lỗi trước.'),
    c('VO_LIN_16', 'Linh', 'Sửa giúp tôi liên lạc với cảng đi, gọi được thì mới có thêm khách chứ.'),
  ],
  'C1.7': [
    c('VO_LIN_06', 'Linh', 'A lô, trạm Ember đây, chúng tôi còn sống, cảng đang mở.'),
    c('VO_LIN_15', 'Linh', 'Trạm mở đủ ba cửa rồi nha, ai nghe được thì ghé chơi!'),
  ],
  'khen-mau': [c('VO_ING_04', 'Ingrid', 'Ồ, còn nguyên cơ à, bắt khéo đấy. Đừng có nướng nó thành vụn nhé.')],
  'C1.8': [
    c('VO_TIK_C18_1', 'Tikko', 'Hàng ngon ghê! Mà Tikko không thích mắc nợ đâu, Tikko trả thêm một chuyện nha?'),
    c('VO_TIK_C18_2', 'Tikko', 'Này, trong xác Cinder ấy, có con to lắm, nó ôm khư khư cái lõi, tàu Oru né hết.'),
    c('VO_TIK_C18_3', 'Tikko', 'Cái lõi đó hả, động cơ nhà Ember thèm lắm. Chốt cửa ở đâu, để Tikko chỉ cho.'),
  ],
  // Linh đọc hình vẽ Tikko để lại. Không tự xếp hàng, chèn vào cảnh C1.6 (canhCua). Giọng VO_LIN_17, 18 chưa thu.
  'C1.10': [
    c('VO_LIN_17', 'Linh', 'Khoan, hình này tôi đọc được nè. Để tôi dịch xem Tikko nói gì.'),
    c('VO_TIK_C18_2', 'Tikko', 'Này, trong xác Cinder ấy, có con to lắm, nó ôm khư khư cái lõi, tàu Oru né hết.'),
    c('VO_TIK_C18_3', 'Tikko', 'Cái lõi đó hả, động cơ nhà Ember thèm lắm. Chốt cửa ở đâu, để Tikko chỉ cho.'),
    c('VO_LIN_18', 'Linh', 'Chữ bên cạnh ghi Scrapmaw. Nó nằm sau cửa khoang máy ở Cinder đó.'),
  ],
  'C1.9': [
    c('VO_BRA_01', 'Bram', 'A lô, có ai ngoài đó không? Lantern đây. Làm ơn đi, ai nghe thì trả lời với.'),
    c('VO_LIN_08', 'Linh', 'Lantern ơi, trạm Ember đây! Có người, có người đây nè! Tụi tôi nghe rõ lắm!'),
    c('VO_BRA_04', 'Bram', 'Ối trời, có người thiệt! Lantern ở Vành đai trong, ghi toạ độ lẹ, ui cái lưng.'),
    c('VO_LIN_09', 'Linh', 'Ý ông ấy là mừng lắm đó. Ủa khoan, trong sóng có một khe qua Rạn vụn nè!'),
  ],
};

/** Câu của một cảnh theo trạng thái: đơn đầu và Linh tới trước sau đều được (cot-truyen.md, C1.8 và C1.10). */
export function canhCua({ milestones: m }, id) {
  if (id === 'C1.6' && m['C1.8']) return [CANH[id][0], ...CANH['C1.10'], ...CANH[id].slice(1)]; // đã bán trước khi Linh về: cô đọc hình vẽ
  if (id === 'C1.8' && !m['C1.6']) return []; // chưa ai dịch, tàu chỉ có bong bóng hình
  return CANH[id];
}

// Nói chuyện trên trạm (GD-136, briefs/dot52, PROPOSED, chưa có giọng). Trong mỗi người, câu hợp trạng thái hơn đứng trước.
const n = (ma, ten, cau, khi) => ({ ma, ten, cau, khi });
export const NOI = {
  'NPC-INGRID': [
    n('NOI_ING_04', 'Ingrid', 'Có cái van tiết lưu nữa là tôi cho động cơ nổ được.', (s) => s.haBoss && !s.coVan),
    n('NOI_ING_03', 'Ingrid', 'Con ở lõi Cinder ấy, bứt neo của nó trước đã. Đừng có lao thẳng vào.', (s) => s.quaDon && !s.haBoss),
    n('NOI_ING_02', 'Ingrid', 'Cần chế gì cứ bảo. Máy này tôi chỉnh lại rồi, chạy êm lắm.', (s) => s.xuong),
    n('NOI_ING_01', 'Ingrid', 'Đứng nhìn thì xưởng nó không tự lành đâu nhé.', (s) => !s.xuong),
  ],
  'NPC-LINH': [
    n('NOI_LIN_04', 'Linh', 'Nãy giờ tôi nín thở chờ bạn về đó. Ừ, thở được rồi.', (s) => s.haBoss),
    n('NOI_LIN_03', 'Linh', 'Sóng đẹp lắm, mở cảng đi, tôi gọi khách cho.', (s) => s.cang && s.toi),
    n('NOI_LIN_02', 'Linh', 'Tối nay có khách thì mình bán gì ta? Kiếm được gì ngon ngon thì mang về nha.', (s) => s.cang && !s.toi),
    n('NOI_LIN_01', 'Linh', 'Tôi vẫn nghe thấy tiếng rè, tức là ngoài kia còn sóng đó nha.', (s) => !s.lienLac || !s.cang),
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
