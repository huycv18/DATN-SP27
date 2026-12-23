// Số của sinh vật chưa có trong config/chuong-1. Số ghi TẠM là GDD còn TBD hoặc không nói, đặt để chơi thử.

export const TUNE = {
  scatter: 1.5,          // đàn rải quanh điểm sinh (CreatureToken.ScatterRadius)
  wander: 2.0,           // TẠM: bán kính trôi khi AIProfile không ghi PatrolRadius
  standOff: 2.0,         // TẠM: khoảng cách giữ khi chờ hồi chiêu
};

// BS-1 Scrapmaw: combat-driftlife.md 2.12. HP, cửa sổ, nhịp, đòn đọc từ CSV. Còn lại TẠM.
export const BOSS = {
  nestRadius: 1.8,     // TẠM: thân quấn quanh lõi phòng
  freeRadius: 1.4,     // TẠM: thân lúc rời tổ
  anchorInset: 0.5,    // TẠM: neo lùi vào trong phòng để bắn trúng được
  chaseStop: 3,        // TẠM: tới gần chừng này thì thôi áp sát
  coreDelay: 8,        // TẠM: phòng chờ bấy lâu sau khi vào pha 2 mới phóng lần đầu
};
