// Mức từng âm trong game. File trong bo-am.json đã đều nhau theo nhóm (tools/am-thanh/tao.py), nên cân to nhỏ chỉ sửa ở đây.
// nhom: thanh âm lượng nào chỉnh nó. muc: 1 là để nguyên. uu: khi đủ 24 tiếng, số nhỏ bị cắt trước.
// Mọi số ở file này là PROPOSED, chờ Lead nghe.
export const TOI_DA = 24; // tiếng cùng lúc
export const HA_KHI_NOI = 10 ** (-6 / 20); // có người nói thì tiếng khác hạ 6 dB
export const LECH_CAO = 0.04; // âm phát lại nhiều lần thì đổi cao độ ngẫu nhiên trong 4%
export const BU_TONG = 10 ** (7.5 / 20); // bù cho hai thanh mặc định 80%, để mức mặc định kêu đúng độ to của file
export const MUC_MAC_DINH = Object.freeze({ tong: 80, nhac: 70, hieuUng: 80, canhBao: 90, giong: 100 }); // %

export const AM = {
  SFX_Thrust_Loop: { nhom: 'hieuUng', muc: 0.5, uu: 9 },
  SFX_Brake: { nhom: 'hieuUng', muc: 0.5, uu: 3 },
  SFX_Dash: { nhom: 'hieuUng', muc: 0.7, uu: 5 },
  SFX_Oxy_Beep: { nhom: 'canhBao', muc: 0.8, uu: 10, giuCao: true }, // cảnh báo luôn một cao độ
  SFX_Step: { nhom: 'hieuUng', muc: 0.25, uu: 1 }, // GD-128: nhỏ, hết chỗ thì bị cắt trước
  SFX_Player_Hit: { nhom: 'hieuUng', muc: 1, uu: 8 },
  SFX_Mine_Drill: { nhom: 'hieuUng', muc: 0.6, uu: 3 },
  SFX_Mine_Break: { nhom: 'hieuUng', muc: 0.9, uu: 6 },
  SFX_Pickup: { nhom: 'hieuUng', muc: 0.55, uu: 4 },
  SFX_Tether_Fire: { nhom: 'hieuUng', muc: 0.75, uu: 5 },
  SFX_Tether_Hold_Loop: { nhom: 'hieuUng', muc: 0.7, uu: 9 },
  SFX_Capture_Success: { nhom: 'hieuUng', muc: 0.9, uu: 8, giuCao: true },
  SFX_Stasis_Fire: { nhom: 'hieuUng', muc: 0.8, uu: 5 },
  SFX_Rifle_Fire: { nhom: 'hieuUng', muc: 1, uu: 6 },
  SFX_Ship_Dock: { nhom: 'hieuUng', muc: 0.7, uu: 7, giuCao: true },
  SFX_UI_Click: { nhom: 'hieuUng', muc: 0.8, uu: 4 },
  AMB_Station_Hum: { nhom: 'hieuUng', muc: 0.9, uu: 9 },
  AMB_Helmet_Breath: { nhom: 'hieuUng', muc: 0.7, uu: 9 },
  AMB_Void_Outer: { nhom: 'hieuUng', muc: 0.9, uu: 9 },
};
