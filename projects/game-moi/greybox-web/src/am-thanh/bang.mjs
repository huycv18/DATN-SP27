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
  // Đợt 2
  SFX_Airlock_Cycle: { nhom: 'hieuUng', muc: 0.8, uu: 7 },
  SFX_Airlock_Breath: { nhom: 'hieuUng', muc: 0.7, uu: 6 },
  SFX_Door_Unlock: { nhom: 'hieuUng', muc: 0.9, uu: 7 },
  SFX_Session_Start: { nhom: 'hieuUng', muc: 0.7, uu: 6 },
  SFX_Fabricator_Loop: { nhom: 'hieuUng', muc: 0.45, uu: 8 },
  SFX_Product_Ready: { nhom: 'hieuUng', muc: 0.7, uu: 6 },
  SFX_Heat_Warning: { nhom: 'canhBao', muc: 0.6, uu: 9 },
  SFX_Machine_Stop: { nhom: 'canhBao', muc: 0.85, uu: 8 },
  SFX_Cooling_Vent: { nhom: 'hieuUng', muc: 0.65, uu: 8 },
  SFX_Repair_Confirm: { nhom: 'hieuUng', muc: 0.8, uu: 7 },
  SFX_Room_Online: { nhom: 'hieuUng', muc: 0.8, uu: 7 },
  SFX_Mine_Thermal: { nhom: 'hieuUng', muc: 0.6, uu: 3 },
  SFX_Mine_Salvage: { nhom: 'hieuUng', muc: 0.6, uu: 3 },
  SFX_Enemy_Alert: { nhom: 'hieuUng', muc: 0.7, uu: 6 },
  SFX_Enemy_Telegraph: { nhom: 'canhBao', muc: 0.9, uu: 10, giuCao: true },
  SFX_Enemy_Hit: { nhom: 'hieuUng', muc: 0.6, uu: 4 },
  SFX_Anchor_Crack: { nhom: 'hieuUng', muc: 0.75, uu: 6 },
  SFX_Anchor_Break: { nhom: 'hieuUng', muc: 1, uu: 8 },
  SFX_Boss_Armor_Clank: { nhom: 'hieuUng', muc: 0.6, uu: 4 },
  SFX_Boss_Phase: { nhom: 'hieuUng', muc: 1, uu: 9 },
  SFX_Core_Expose_Loop: { nhom: 'hieuUng', muc: 0.8, uu: 9 },
  SFX_Core_Discharge: { nhom: 'canhBao', muc: 0.9, uu: 10, giuCao: true },
  SFX_Core_Break: { nhom: 'hieuUng', muc: 1, uu: 9 },
  SFX_Delivery_Accepted: { nhom: 'hieuUng', muc: 0.8, uu: 7, giuCao: true },
  SFX_Ship_Left: { nhom: 'hieuUng', muc: 0.65, uu: 6, giuCao: true },
  // 20 tiếng Huy duyệt 2026-12-26 (GD-141)
  UI_Panel_Open: { nhom: 'hieuUng', muc: 0.8, uu: 4, giuCao: true },
  UI_Panel_Close: { nhom: 'hieuUng', muc: 0.8, uu: 4, giuCao: true },
  UI_Dialog_Advance: { nhom: 'hieuUng', muc: 0.6, uu: 2 },
  UI_Tutorial_Pop: { nhom: 'hieuUng', muc: 0.8, uu: 4, giuCao: true },
  UI_Purchase_Done: { nhom: 'hieuUng', muc: 0.8, uu: 5, giuCao: true },
  UI_Not_Enough_Tally: { nhom: 'hieuUng', muc: 0.8, uu: 4, giuCao: true },
  SFX_Enemy_Defeated: { nhom: 'hieuUng', muc: 0.8, uu: 6 },
  SFX_Tether_Weak_Hit: { nhom: 'hieuUng', muc: 0.7, uu: 5 },
  SFX_Tether_Slip: { nhom: 'hieuUng', muc: 0.7, uu: 9 },
  SFX_Tether_Break: { nhom: 'hieuUng', muc: 0.8, uu: 7 },
  SFX_Stun: { nhom: 'hieuUng', muc: 0.8, uu: 6 },
  SFX_Zone_Cross: { nhom: 'hieuUng', muc: 0.7, uu: 5, giuCao: true },
  SFX_Bag_Full: { nhom: 'canhBao', muc: 0.7, uu: 8, giuCao: true },
  SFX_Expedition_Fail: { nhom: 'hieuUng', muc: 0.9, uu: 9, giuCao: true },
  SFX_Return_Station: { nhom: 'hieuUng', muc: 0.9, uu: 9, giuCao: true },
  SFX_Pod_Lock: { nhom: 'hieuUng', muc: 0.9, uu: 7 },
  SFX_Craft_Done: { nhom: 'hieuUng', muc: 0.8, uu: 6, giuCao: true },
  SFX_Tally_Coin: { nhom: 'hieuUng', muc: 0.7, uu: 5, giuCao: true },
  SFX_Ship_Served: { nhom: 'hieuUng', muc: 0.8, uu: 7, giuCao: true },
  SFX_Day_End: { nhom: 'hieuUng', muc: 0.8, uu: 7, giuCao: true },
};
