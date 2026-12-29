// Số chưa có trong config/chuong-1. Mỗi số ghi nguồn, TẠM là chưa ai chốt.
export const SO_TAM = {
  starTwo: 0.3,        // combat-driftlife.md 2.5, REFERENCE: từ 30% HP là 2 sao
  starThree: 0.7,      // từ 70% HP là 3 sao
  noticeSeconds: 2,    // TẠM: thời gian hiện dòng lý do
  nodeRadius: 0.6,     // TẠM: bán kính trúng của node khi khoan
  caoXucTu: [0, 0.5, 1, 1.5, 2], // TẠM: u, các độ cao của xúc tu và tấm neo Scrapmaw trên hình, để con trỏ chỉ vào hình là trúng (GD-147)
  hinhThan: { ban: 2.4, nang: 0.4 }, // TẠM: u trên màn, vòng phủ thân, đầu, khoang ngực Scrapmaw pha 2 (luật 66d): bán kính, tâm nâng lên khỏi điểm sàn. Đo trên hình 2D, hình 3D pha 2 vào thì đổi
  noiXucTu: 0.4,       // TẠM: u, con trỏ lệch ra ngoài mép hình chừng này vẫn tính
  feedbackSeconds: 2,  // GIAO-DIEN.md: thẻ phản hồi lúc bắt giữ 2 giây
};

export const BOTTLE_ITEM = 'CON-101';
export const TETHER = 'TOL-601';
export const STASIS = 'TOL-602';
export const RIFLE = 'TOL-603';
export const BOSS_SPECIES = 'BS-1';
export const TOOL_NAMES = { 'TOL-604': 'Drill', 'TOL-605': 'Thermal Cutter', 'TOL-606': 'Salvage Cutter' };
