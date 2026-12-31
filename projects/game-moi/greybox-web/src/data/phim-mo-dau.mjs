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

// Tiếng phim: phối từ file CC0, lớp nào ở cảnh nào sửa ở tools/am-thanh/phim-lop.mjs. Gói phim-am-<BAN>.json, đổi BAN để nghe bản kia.
// MUS_ (nhạc) và NEN_ (tiếng nền) lặp được nên cảnh giữ lâu vẫn liền, GIAI_ (giai điệu) và SFX_ phát một lần tính từ đầu cảnh.
export const BAN = 'A';
export const CO_GIONG = false; // lời kể đang viết lại, chưa ghép giọng. Phụ đề vẫn hiện.
/** [giây trong cảnh, tiếng]. Tiếng nào gói không có thì bỏ qua. 'CAT': cắt sạch mọi tiếng. Nền của cảnh trước tự tắt khi cảnh sau kêu. */
export const TIENG = Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8].map((n) => [n, ['MUS', 'NEN', 'GIAI', 'SFX'].map((d) => [0, `${d}_Phim_${n}`])]));
TIENG[3].push([4.6, 'CAT']); // lặng trước vụ nổ ở giây 1,1 của cảnh 4
