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
    c('VO_EMB_01', 'Trạm Ember', 'Station Ember. Trạm đang trôi, chưa neo.'),
    c('VO_EMB_02', 'Trạm Ember', 'Buồng ngủ đông đã mở. Liên lạc hỏng. Cảng hỏng.'),
  ],
  'C1.4': [
    c('VO_ING_01', 'Ingrid', 'Đừng cảm ơn. Đưa tôi cái cờ lê.'),
    c('VO_ING_06', 'Ingrid', 'Xưởng hỏng. Mang mảnh vỏ, quặng, cáp và bo mạch về đây.'),
  ],
  'sua-KH05': [
    c('VO_ING_07', 'Ingrid', 'Bo mạch này cháy quá nửa. Thôi, đưa hết đây.'),
  ],
  'C1.6': [
    c('VO_LIN_04', 'Linh', 'Cảm ơn đã kéo tôi về. Tôi vừa dậy là nói nhiều, xin lỗi trước.'),
    c('VO_LIN_05', 'Linh', 'Giúp tôi sửa liên lạc và cảng. Không gọi được thì chẳng ai ghé.'),
  ],
  'C1.7': [
    c('VO_LIN_06', 'Linh', 'Đây là Station Ember. Chúng tôi còn sống, cảng đang mở.'),
    c('VO_LIN_07', 'Linh', 'Ai nghe được, mời ghé. Chúng tôi tiếp khách tử tế.'),
  ],
  'khen-mau': [c('VO_ING_04', 'Ingrid', 'Còn nguyên thế này là bắt khéo. Đừng nướng nó thành vụn.')],
  'C1.8': [
    c('VO_TIK_C18_1', 'Tikko', 'Hàng tốt. Tikko không nợ ai, Tikko trả thêm một chuyện nhé?'),
    c('VO_TIK_C18_2', 'Tikko', 'Trong xác Cinder có con to ôm chặt cái lõi. Tàu Oru né nó hết.'),
    c('VO_TIK_C18_3', 'Tikko', 'Cái lõi đó, động cơ nhà Ember thèm lắm. Chốt cửa ở đâu, Tikko chỉ.'),
  ],
  'C1.9': [
    c('VO_BRA_01', 'Bram', 'Có ai ở đó không? Đây là Lantern. Làm ơn, có ai không?'),
    c('VO_LIN_08', 'Linh', 'Lantern, đây là Ember. Có người. Chúng tôi nghe rõ.'),
    c('VO_BRA_04', 'Bram', 'Ối trời, có thật! Lantern ở Vành đai trong. Toạ độ đây, ghi lẹ, lưng tôi đau.'),
    c('VO_LIN_09', 'Linh', 'Ý ông ấy là mừng lắm. Trong sóng có một khe đi qua Rạn vụn.'),
  ],
};

// Bong bóng trong phiên bán (UI-40), Dev 5 vẽ. Hiện lúc giao xong đơn hướng dẫn, không dừng phiên.
export const BONG_BONG = {
  'C1.8': c('VO_TIK_C18_0', 'Tikko', 'Tikko biết chỗ có lõi to. Xong phiên Tikko kể!'),
};
