// GD-207: phim mở đầu. Hình vẽ ở ui/phim-ve.mjs (Art), ở đây chỉ có cờ, câu kể và mốc tiếng.
// Kịch bản: ban-giao/playtest-161/phim-ban-2.md. Mốc tiếng: art/C/47-phim-mo-dau/README.md.

/** Cờ phim. TẮT tới khi Lead xem bản chạy thử. Thử: thêm ?phim=1 vào địa chỉ, hay đóng gói với --phim. Tắt thì gom.mjs không chép hình và giọng phim. */
export const BAT = false;

/** Cỡ chữ phụ đề theo màn thật: 2,2% chiều cao (PROTOTYPE, chỉnh ở đây), không nhỏ hơn 11 px. */
export const CO_PHU_DE = 'max(11px, 2.2vh)';

// Phụ đề là lớp riêng do game vẽ, không nằm trong hình. Thêm ngôn ngữ: một bảng chữ và câu giọng cùng khóa trong bo-giong.json.
export const NGON_NGU = 'vi';
export const CHU = {
  vi: {
    'intro.k1': 'Trái Đất đã đi tới giới hạn của nó.',
    'intro.k2': 'Nhân loại phải bắt đầu một cuộc hành trình, đi tìm ngôi nhà mới.',
    'intro.k3': 'Không may, tàu mẹ gặp nạn. Các trạm con được phóng đi khẩn cấp.',
    'intro.k4': 'Sau vụ nổ, chỉ còn lại những mảnh vỡ và xác trạm ngổn ngang.',
    'intro.k5': 'Dư chấn đã phá hỏng động cơ và bộ hãm. Trạm Ember cứ thế xoay mãi giữa không gian.',
    'intro.k6': 'Dậy đi. Nếu không, chúng ta sẽ mãi mãi nằm lại trong vũ trụ này.',
  },
};
/** Khóa câu của từng cảnh. Cảnh liền nhau cùng khóa thì câu đứng yên, giọng đọc một lần. */
export const CAU = { 1: 'intro.k1', 2: 'intro.k2', 3: 'intro.k3', 5: 'intro.k4', 6: 'intro.k5', 8: 'intro.k6' };
/** Giây lặng đầu cảnh trước khi câu hiện và giọng đọc. */
export const TRE = { 1: 1, 8: 1 };
export const KY_TU_GIAY = 15; // tốc độ đọc phụ đề khi không có giọng

// Tiếng phim: gói am-thanh/phim-am.json, trộn từ tools/am-thanh/phim-lop.mjs. Nhạc bản quyền CC BY, bắt buộc ghi công (GHI_CONG).
// Giây của từng câu trong bo-giong.json (test soi khớp), nhạc dựa vào đó để hạ trước khi giọng kêu.
export const GIONG_DAI = { 'intro.k1': 3.34, 'intro.k2': 5.76, 'intro.k3': 6.78, 'intro.k4': 5.23, 'intro.k5': 7.84, 'intro.k6': 4.4 };
export const GHI_CONG = "'The Great Sea' by Scott Buckley - released under CC-BY 4.0. www.scottbuckley.com.au";
/** [giây trong cảnh, tiếng]. Nhạc hai clip: cảnh 1 tới 4 (chìm sau nổ), rồi cảnh 5 tới hết. */
export const TIENG = { 1: [[0, 'MUS_Phim_1'], [0, 'SFX_Phim_1']], 2: [], 3: [[0, 'SFX_Phim_3']], 4: [[0, 'SFX_Phim_4']], 5: [[0, 'MUS_Phim_5'], [0, 'SFX_Phim_5']], 6: [[0, 'SFX_Phim_6']], 7: [[0, 'SFX_Phim_7']], 8: [[0, 'SFX_Phim_8']] };
