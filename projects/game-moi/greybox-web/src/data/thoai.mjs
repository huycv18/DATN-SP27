// Câu thoại của UI-05 và UI-53. Chép nguyên văn từ gdd/he-thong/cot-truyen.md (mục 2.5 và 13), kèm mã câu.
// Không tự viết thêm. Mốc chưa có câu (Linh tỉnh dậy, Linh trả lời ở C1.9) thì không có cảnh: đang chờ GDM.
export const THE_CHUONG_1 = 'Chương 1: Tỉnh dậy'; // hud.chapter.1, hiện sau cảnh tỉnh dậy

const c = (ma, ten, cau) => ({ ma, ten, cau });
// Khóa là mã mốc, riêng 'khen-mau' là mẫu sống ba sao đầu tiên về trạm.
export const CANH = {
  'C1.4': [c('VO_ING_01', 'Ingrid', 'Đừng cảm ơn. Đưa tôi cái cờ lê.')],
  'khen-mau': [c('VO_ING_04', 'Ingrid', 'Còn nguyên thế này là bắt khéo. Đừng nướng nó thành vụn.')],
  'C1.8': [
    c('VO_TIK_C18_1', 'Tikko', 'Hàng tốt. Tikko không nợ ai, Tikko trả thêm một chuyện nhé?'),
    c('VO_TIK_C18_2', 'Tikko', 'Trong xác Cinder có con to ôm chặt cái lõi. Tàu Oru né nó hết.'),
    c('VO_TIK_C18_3', 'Tikko', 'Cái lõi đó, động cơ nhà Ember thèm lắm. Chốt cửa ở đâu, Tikko chỉ.'),
  ],
  'C1.9': [c('VO_BRA_01', 'Bram', 'Có ai ở đó không? Đây là Lantern. Làm ơn, có ai không?')],
};
