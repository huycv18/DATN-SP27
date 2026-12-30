// Số Giờ giao thương chưa có trong config/chuong-1. TẠM là GDD còn TBD hoặc không nói.
// Mục nguồn: tram-va-cang.md.
export const SO_TAM = {
  interactRange: 1.1,      // TẠM (TBD-20): tầm với tới một chỗ
  playerRadius: 0.4,
  heatSlowFactor: 0.75,    // TẠM: B9.3 nói máy chậm lại trên mức cảnh báo, chưa có số
  wastePerProduct: 10,     // B9.2 Waste.DefaultWastePerProduct
  wasteRemoved: 100,       // B9.2 Waste.WasteRemovedPerCycle
  fastDeliveryRatio: 0.5,  // TẠM (TBD-26): "giao nhanh" là còn từ nửa kiên nhẫn
  lanhGiay: 1,             // G34b (PROPOSED): tàu vừa được giao ở lại cho thấy chỗ hỏng lành rồi mới rời
  tutorialShip: 'TA01',
  tutorialProduct: 'CGO-101',
  tutorialStay: 1,         // log-gdm-tu-quyet 145: giây tàu hướng dẫn đậu thêm sau khi giao khi đã có Linh
  tutorialTra: 2,          // GD-166: chưa có Linh thì tàu đứng đủ hai ô bong bóng (trả Tally rồi đưa hình), đồng hồ phiên dừng
  tutorialHinh: 3,
  firstShipRatio: 0.3,     // TẠM (TBD-24): tàu đầu tới trong 30% khoảng chia đầu
  tempDuration: 180,       // G82 và G51: trần phiên hướng dẫn và phiên bán tạm, chưa có dòng TempPort
  tempDock: 2,             // G80: cảng hỏng thì chỉ dock 3 (góc phải dưới màn) nhận tàu, ở đó bong bóng không nằm sau ô Tally
  // Ba dịch vụ, B9.5 đến B9.7 (PROTOTYPE). Chỗ ghi GD-137 là số GDM điền (PROPOSED).
  dichVu: {
    nghiKhiSai: 0.5,       // RetryDelay, WrongSelectionDelay: giây chờ sau khi sai
    napTocDo: 0.4,         // ChargeFillSpeed: thanh mỗi giây
    napTamTu: 0.6,         // GD-137: tâm vùng sáng, mỗi lần một chỗ
    napTamDen: 0.85,
    napRong: 0.18,         // ChargeTargetWidth
    diemItNhat: 2,         // MinDamagePoints
    diemNhieuNhat: 4,      // MaxDamagePoints
    vaGiay: 1.2,           // RepairDurationPerPoint
    choDiem: [-1.5, -0.5, 0.5, 1.5], // GD-137: chỗ có thể hở dọc mép dock, cách nhau 1 u
    diemNgoaiMep: 0.15,    // TẠM: điểm nằm ngoài mép sàn, trên thân tàu
    dauNgoaiMep: 1,        // TẠM: chỗ vẽ dấu điểm hở, lùi về phía tàu để không che người đang vá
    soModule: 6,           // DisplayedModuleCount
    nhipTinHieu: 2,        // GD-137 SignalUpdateRate: lần đổi mỗi giây
  },
};
export const HUONG_DOCK = [[0, 1], [1, 0], [0, -1]]; // hướng ra khỏi sàn của ba dock, theo u v

// B13: trục máy sang dock chạy theo +X, tức lên bên phải màn. u là trục X, v là trục Z (lên bên trái màn).
// Toạ độ và quãng cách là TẠM (TBD-20, TBD-24), đo lại bằng greybox.
export const BO_CUC = {
  half: { u: 6.5, v: 4 }, // sàn 13 x 8 u (G54), vừa một màn ở cỡ khung 6,5
  start: [-1.6, 0],
  fab: [-4.6, 0],
  counter: [[-3.1, 1.1], [-3.1, 0], [-3.1, -1.1]],
  stash: [-3.1, -2.4],
  cooling: [-5.2, 3.1],
  waste: [-5.3, -1.7],
  docks: [[2.6, 2.6], [5, 0], [2.6, -2.6]],
  // Khối chặn người (GDM 2026-12-24, PROPOSED): [u, v, nửa ngang, nửa sâu], nhỏ hơn hình 0,1 u mỗi bên. Ba ô quầy là một khối cho khỏi vấp ở khe.
  chan: [[-4.6, 0, 0.5, 0.5], [-3.1, 0, 0.3, 1.4], [-3.1, -2.4, 0.4, 0.3], [-5.2, 3.1, 0.35, 0.35], [-5.3, -1.7, 0.35, 0.35]],
};
