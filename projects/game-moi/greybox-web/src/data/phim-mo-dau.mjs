// GD-207: phim mở đầu. Hình vẽ ở ui/phim-ve.mjs (Art), ở đây chỉ có cờ, câu kể và mốc tiếng.
// Kịch bản: ban-giao/playtest-161/phim-ban-2.md. Mốc tiếng: art/C/47-phim-mo-dau/README.md.

/** Cờ phim. TẮT tới khi Lead xem bản chạy thử. Thử: thêm ?phim=1 vào địa chỉ, hay đóng gói với --phim. Tắt thì gom.mjs không chép hình và giọng phim. */
export const BAT = false;

// Phụ đề là lớp riêng do game vẽ, không nằm trong hình. Thêm ngôn ngữ: một bảng chữ và một gói giọng cùng khóa.
export const NGON_NGU = 'vi';
export const CHU = {
  vi: {
    'intro.k1': 'Trái Đất đã cạn. Bạn ngủ, chờ một quê nhà mới.',
    'intro.k2': 'Rồi tàu mẹ gặp nạn.',
    'intro.k3': 'Trạm Ember của bạn thoát được, nhưng mất lái.',
    'intro.k4': 'Vòi hãm hỏng. Ra ngoài tìm đồ sửa, trạm mới hết xoay.',
  },
};
export const GOI_GIONG = { vi: 'am-thanh/phim-giong.json' };
/** Khóa câu của từng cảnh. Cảnh liền nhau cùng khóa thì câu đứng yên, giọng đọc một lần. */
export const CAU = { 1: 'intro.k1', 2: 'intro.k1', 3: 'intro.k2', 5: 'intro.k3', 8: 'intro.k4' };
export const KY_TU_GIAY = 15; // tốc độ đọc phụ đề khi không có giọng

// Tiếng phim: phối từ file CC0 (tools/am-thanh/phim-cc0.mjs, am-thanh/goc/cc0/NGUON.md). Mỗi cảnh một clip nhạc và một clip tiếng,
// clip liền nhau mờ chéo bù nhau. Gói phim-am-<BAN>.json. Đổi BAN để nghe bản kia.
export const BAN = 'A';
export const CO_GIONG = false; // lời kể đang viết lại, chưa ghép giọng. Phụ đề vẫn hiện.
/** [giây trong cảnh, tiếng]. */
export const TIENG = Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8].map((n) => [n, [[0, `MUS_Phim_${n}`], [0, `SFX_Phim_${n}`]]]));
