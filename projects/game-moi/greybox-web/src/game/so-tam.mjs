// Số và chữ của module game chưa có trong CSV. Mỗi nhóm ghi mục nguồn.

// Khoang, công thức sửa, mốc phải đạt trước. tram-va-cang.md A3, A4, A8. vat-pham.md 2.7.
export const KHOANG = {
  KH04: { ten: 'Khoang neo', congThuc: 'RPR-KH04', can: null, moKhiXong: 'Lối vào Station Cinder' },
  KH05: { ten: 'Xưởng', congThuc: 'RPR-KH05', can: 'C1.4', thieuMoc: 'Cần cứu Ingrid', moKhiXong: 'Tinh chế, chế, nâng cấp' },
  KH06: { ten: 'Khoang liên lạc và Shop', congThuc: 'RPR-KH06', can: 'C1.6', thieuMoc: 'Cần cứu Linh', moKhiXong: 'Shop' },
  KH07: { ten: 'Cảng', congThuc: 'RPR-KH07', can: 'C1.6', thieuMoc: 'Cần cứu Linh', moKhiXong: 'Giờ giao thương' },
  ENG1: { ten: 'Động cơ giai đoạn 1', congThuc: 'RPR-ENG1', can: ['C1.8', 'C1.7'], thieuMoc: 'Cần xong đơn đầu và sửa đủ cảng', moKhiXong: 'Đóng chương 1' },
};

// cot-truyen.md, bảng mốc chương 1.
export const MOC = {
  'C1.1': 'Tỉnh dậy', 'C1.2': 'Hãm trôi và neo', 'C1.3': 'Một trạm khác', 'C1.4': 'Người đầu tiên',
  'C1.5': 'Xưởng sáng đèn', 'C1.6': 'Người thứ hai', 'C1.7': 'Lời gọi đầu tiên', 'C1.8': 'Đơn đầu tiên',
  'C1.9': 'Sóng của Lantern',
};

// RP cần cho Hạng cảng 1 đến 5. tram-va-cang.md B16 (REFERENCE). Chưa có trong config/chuong-1.
export const HANG = [0, 70, 150, 300, 500];

export const BUONG = { 'POD-INGRID': { ten: 'Ingrid', moc: 'C1.4' }, 'POD-LINH': { ten: 'Linh', moc: 'C1.6' } };

// UpgradeLevel.csv, cột Effect của UPG-THR-1 và UPG-ENV-1. nguoi-choi.md.
export const DASH_HOI_CAP_1 = 1.1;
export const HE_SO_SUIT_CAP_1 = 0.9;

// Tên loài: chuong-1.md mục 4.
export const LOAI = { 'DL-G01': 'Driftmoth', 'DL-G02': 'Skitter Ray', 'DL-G04': 'Sting Krill', 'DL-G05': 'Arc Eel' };
