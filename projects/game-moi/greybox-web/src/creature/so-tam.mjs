// Số của sinh vật chưa có trong config/chuong-1. Số ghi TẠM là GDD còn TBD hoặc không nói, đặt để chơi thử.

export const TUNE = {
  scatter: 1.5,          // đàn rải quanh điểm sinh (CreatureToken.ScatterRadius)
  thoang: 1,             // u, chỗ sinh cách vật cản ít nhất chừng này tính từ mép thân (map.md 2.4 ý 10)
  ngu: 40,               // u, con đang bơi thong thả ở xa người hơn chừng này thì đứng yên, khỏi tính
  wander: 2.0,           // TẠM: bán kính trôi khi AIProfile không ghi PatrolRadius
  standOff: 2.0,         // TẠM: khoảng cách giữ khi chờ hồi chiêu
};

// BS-1 Scrapmaw: combat-driftlife.md 2.12. HP, cửa sổ, nhịp, đòn đọc từ CSV. Còn lại TẠM.
export const BOSS = {
  nestRadius: 1.8,     // TẠM: thân quấn quanh lõi phòng
  anchorInset: 0.5,    // TẠM: neo lùi vào trong phòng để bắn trúng được
  chaseStop: 3.6,      // TẠM: tới gần chừng này thì thôi áp sát
  che: { cot: { ngang: 1.6, sau: 4 }, xac: { ngang: 3, sau: 3.8 }, giap: { ngang: 2.2, sau: 4.5, truoc: 2.2 }, nguoi: { ngang: 1.3, sau: 2.8 } }, // giap: cánh giáp vẽ cùng lượt với xác nên không được chồng lên cột trên màn.
  // u, vật nhỏ trên sàn nằm sau cột lõi (tranh cao 2,8 u) hay sau xác chừng này thì khuất trên màn
  // Dấu chân của xác nằm bẹt quay ngực về camera (GD-169): [lệch x, lệch z, bán kính] u, khớp XAC ở trum-3d/bang-dong-tac-2.mjs. Dáng soi gương thì đổi chỗ x và z.
  xac: [[-0.5, 3.6, 0.3], [-0.9, 2.7, 0.65], [-0.7, 1.5, 0.95], [-0.2, 0.5, 1.2], [0.5, -0.4, 1.25], [1.1, -1.4, 1.15], [1, -2.7, 1.15], [-1.2, -2.1, 0.4], [-2.8, 0.4, 0.5], [1.7, 1.1, 0.5]],
  coreDelay: 8,        // TẠM: phòng chờ bấy lâu sau khi vào pha 2 mới phóng lần đầu
};
