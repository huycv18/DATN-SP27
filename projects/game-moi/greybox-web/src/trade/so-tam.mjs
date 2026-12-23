// Số Giờ giao thương chưa có trong config/chuong-1. TẠM là GDD còn TBD hoặc không nói.
// Mục nguồn: tram-va-cang.md.
export const SO_TAM = {
  interactRange: 1.1,      // TẠM (TBD-20): tầm với tới một chỗ
  playerRadius: 0.4,
  heatSlowFactor: 0.75,    // TẠM: B9.3 nói máy chậm lại trên mức cảnh báo, chưa có số
  wastePerProduct: 10,     // B9.2 Waste.DefaultWastePerProduct
  wasteRemoved: 100,       // B9.2 Waste.WasteRemovedPerCycle
  fastDeliveryRatio: 0.5,  // TẠM (TBD-26): "giao nhanh" là còn từ nửa kiên nhẫn
  tutorialShip: 'TA01',
  tutorialProduct: 'CGO-101',
  tutorialStay: 1,         // log-gdm-tu-quyet 145: giây tàu hướng dẫn đậu thêm sau khi giao, chỉ ở phiên hướng dẫn
  firstShipRatio: 0.3,     // TẠM (TBD-24): tàu đầu tới trong 30% khoảng chia đầu
};

// B13: trục máy sang dock chạy ngang màn (+X, -Z). u là ngang màn về phải, v là lên trên màn.
// Toạ độ và quãng cách là TẠM (TBD-20, TBD-24), đo lại bằng greybox.
export const BO_CUC = {
  half: { u: 7.5, v: 5 },
  start: [-2, 0],
  fab: [-5.2, 0],
  counter: [[-3.6, 1.1], [-3.6, 0], [-3.6, -1.1]],
  stash: [-3.6, -2.4],
  cooling: [-5.6, 2.6],
  waste: [-5.6, -2.6],
  docks: [[2.6, 3.6], [6, 0], [2.6, -3.6]],
};
