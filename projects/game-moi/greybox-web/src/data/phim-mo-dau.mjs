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

/** [giây trong cảnh, tiếng]. null: cắt mọi tiếng phim. MUS_Phim, SFX_Phim nằm ở gói riêng phim-am.json (tools/am-thanh/phim.py). */
export const TIENG = {
  1: [[0, 'MUS_Phim_1'], [0.35, 'SFX_Airlock_Breath'], [3.6, 'SFX_Pod_Lock']],
  2: [[0, 'MUS_Phim_2'], [0.1, 'SFX_Oru_Engine']],
  3: [[0, null], [0, 'SFX_Wake_Alarm'], ...[0.3, 1.4, 2.5, 3.6].map((t) => [t, 'SFX_Ship_Left'])],
  4: [[0, null], [1.1, 'SFX_Core_Break'], [1.7, null], [1.75, 'SFX_Phim_U_Tai']], // nổ, cắt hẳn tiếng, chỉ còn ù tai
  5: [[0, null], [0.3, 'SFX_Anchor_Crack'], [2.3, 'SFX_Door_Thumping']],
  6: [[0.35, 'SFX_Phim_Day_Sac'], [4.6, 'SFX_Machine_Stop']],
  7: [[0, null], [0.05, 'SFX_Phim_Gio'], [3.8, 'SFX_Pod_Lock']],
  8: [[0.2, 'SFX_Airlock_Cycle'], [2.6, 'SFX_Step'], [3.2, 'SFX_Step']],
};
