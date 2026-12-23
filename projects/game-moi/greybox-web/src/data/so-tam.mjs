// Số và tên chưa có trong CSV mà GDD có. Mỗi nhóm ghi mục nguồn.

// Đầu ra của công thức: vat-pham.md mục 2.5. CSV chỉ có đầu vào (Ingredient.csv).
export const DAU_RA = {
  'RCP-101': 'COM-101', 'RCP-102': 'COM-102', 'RCP-103': 'COM-103', 'RCP-104': 'COM-104', 'RCP-105': 'COM-105',
  'RCP-131': 'CON-101', 'RCP-205': 'TOL-401', 'RCP-211': 'TOL-605', 'RCP-212': 'TOL-606', 'RCP-213': 'TOL-602', 'RCP-214': 'TOL-603',
};

// Tên trang bị và Blueprint mở công thức: vat-pham.md mục 2.4, bảng TOOL.
export const TRANG_BI = {
  'TOL-601': { ten: 'Plasma Tether' },
  'TOL-602': { ten: 'Stasis Gun', blueprint: 'BPR-111' },
  'TOL-603': { ten: 'Plasma Rifle', blueprint: 'BPR-112' },
  'TOL-604': { ten: 'Mining Drill' },
  'TOL-605': { ten: 'Thermal Cutter' },
  'TOL-606': { ten: 'Salvage Cutter' },
  'TOL-401': { ten: 'Bộ kích nguồn', chia: true }, // chìa chung, không chiếm ô (E6)
};
