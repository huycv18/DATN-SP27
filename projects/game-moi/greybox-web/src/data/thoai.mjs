// Câu thoại của UI-05 và UI-53, mã theo strings/strings.tsv và gdd/he-thong/cot-truyen.md (bảng "Thoại cảnh chương 1", mục 13).
// Không tự viết thêm. Câu mới của gd-story đang là PROPOSED.
export const THE_CHUONG_1 = 'Chương 1: Tỉnh dậy'; // hud.chapter.1, hiện sau cảnh tỉnh dậy

// Nét mặt của chân dung theo câu, tên theo khai-bao-chan-dung.json. Câu không ghi thì để mặt thường.
const MAT = {
  VO_ING_01: 'met', VO_ING_06: 'tap_trung', VO_ING_07: 'buc', VO_ING_04: 'vui',
  VO_LIN_04: 'boi_roi', VO_LIN_05: 'lo', VO_LIN_06: 'lich_su', VO_LIN_07: 'lich_su', VO_LIN_08: 'lich_su',
};
const c = (ma, ten, cau) => ({ ma, ten, cau, mat: MAT[ma] });
// Khóa là mã mốc. Ngoài ra: 'UI-05' cảnh tỉnh dậy, 'sua-KH05' lúc nộp đủ vật liệu Xưởng, 'khen-mau' mẫu sống ba sao đầu tiên.
export const CANH = {
  'UI-05': [
    c('VO_EMB_01', 'Trạm Ember', 'Trạm Ember đây, trạm đang trôi, vẫn chưa neo lại được.'),
    c('VO_EMB_02', 'Trạm Ember', 'Buồng ngủ đông vừa mở. Liên lạc hỏng, cảng cũng hỏng.'),
  ],
  'C1.4': [
    c('VO_ING_01', 'Ingrid', 'Thôi, cảm ơn để sau đi, đưa tôi cái cờ lê cái đã.'),
    c('VO_ING_06', 'Ingrid', 'Xưởng hỏng bét rồi, kiếm mảnh vỏ, quặng, cáp với bo mạch về đây.'),
  ],
  'sua-KH05': [
    c('VO_ING_07', 'Ingrid', 'Trời ạ, bo mạch gì mà cháy quá nửa rồi. Thôi thôi, đưa hết đây.'),
  ],
  'C1.6': [
    c('VO_LIN_04', 'Linh', 'Ôi cảm ơn đã kéo tôi về nha! Mà tôi mới dậy là nói nhiều lắm đó, xin lỗi trước.'),
    c('VO_LIN_05', 'Linh', 'Sửa giúp tôi liên lạc với cảng đi, chứ không gọi được thì ai mà ghé.'),
  ],
  'C1.7': [
    c('VO_LIN_06', 'Linh', 'A lô, trạm Ember đây, chúng tôi còn sống, cảng đang mở.'),
    c('VO_LIN_07', 'Linh', 'Ai nghe được thì ghé nha, khách tới là được tiếp tử tế.'),
  ],
  'khen-mau': [c('VO_ING_04', 'Ingrid', 'Ồ, còn nguyên cơ à, bắt khéo đấy. Đừng có nướng nó thành vụn nhé.')],
  'C1.8': [
    c('VO_TIK_C18_1', 'Tikko', 'Hàng ngon ghê! Mà Tikko không thích mắc nợ đâu, Tikko trả thêm một chuyện nha?'),
    c('VO_TIK_C18_2', 'Tikko', 'Này, trong xác Cinder ấy, có con to lắm, nó ôm khư khư cái lõi, tàu Oru né hết.'),
    c('VO_TIK_C18_3', 'Tikko', 'Cái lõi đó hả, động cơ nhà Ember thèm lắm. Chốt cửa ở đâu, để Tikko chỉ cho.'),
  ],
  'C1.9': [
    c('VO_BRA_01', 'Bram', 'A lô, có ai ngoài đó không? Lantern đây. Làm ơn đi, ai nghe thì trả lời với.'),
    c('VO_LIN_08', 'Linh', 'Lantern ơi, trạm Ember đây! Có người, có người đây nè! Tụi tôi nghe rõ lắm!'),
    c('VO_BRA_04', 'Bram', 'Ối trời, có người thiệt! Lantern ở Vành đai trong, ghi toạ độ lẹ, ui cái lưng.'),
    c('VO_LIN_09', 'Linh', 'Ý ông ấy là mừng lắm đó. Ủa khoan, trong sóng có một khe qua Rạn vụn nè!'),
  ],
};

// Bong bóng trong phiên bán (UI-40), Dev 5 vẽ. Hiện lúc giao xong đơn hướng dẫn, không dừng phiên.
export const BONG_BONG = {
  'C1.8': c('VO_TIK_C18_0', 'Tikko', 'Tikko biết chỗ có lõi to lắm nha, xong phiên Tikko kể cho!'),
};
