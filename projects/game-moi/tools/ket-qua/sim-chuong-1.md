# Kết quả sim cân bằng chương 1

Chạy bằng `sim/chuong-1.mjs`, 400 lần mỗi dòng, seed 2212. Số đọc từ `config/chuong-1/`. Đây là phép tính trên mô hình, không phải playtest.

## 1. Kiểm tĩnh

Không lỗi (ID, enum, tham chiếu, kg, bắt được và tới được 3 sao, vật liệu trước dụng cụ, mua rồi bán lại, ngưỡng nhiệt).

## 2. Nhu cầu vật liệu bắt buộc

| Việc | kg thô | Vật liệu thô |
|---|---|---|
| Khoang neo | 9,7 | 14 RES-101, 6 RES-102, 1 RES-104 |
| Xưởng | 17,6 | 14 RES-101, 7 RES-103, 2 RES-104, 4 RES-102 |
| Bộ kích nguồn | 7,0 | 8 RES-101, 6 RES-102, 2 RES-104 |
| Khoang liên lạc | 12,1 | 3 RES-104, 8 RES-103, 4 RES-102 |
| Cảng | 18,2 | 16 RES-101, 6 RES-103, 6 RES-102, 2 RES-104 |
| Động cơ giai đoạn 1 | 31,2 | 24 RES-101, 16 RES-103 |
| Tổng | 95,8 | 76 RES-101, 26 RES-102, 10 RES-104, 37 RES-103 |

## 3. Bắt sống

| Loài | Tether | Hồ sơ | Chết | 1 sao | 2 sao | 3 sao | Giây mỗi con | Tally trung bình |
|---|---|---|---|---|---|---|---|---|
| DL-G01 | 1 | moi_can_than | 0% | 2% | 14% | 84% | 2,8 | 44 |
| DL-G01 | 1 | tb_can_than | 0% | 0% | 11% | 89% | 2,5 | 44 |
| DL-G01 | 1 | gioi_can_bang | 0% | 0% | 5% | 96% | 2,2 | 45 |
| DL-G02 | 1 | moi_can_than | 1% | 5% | 39% | 55% | 6,9 | 82 |
| DL-G02 | 1 | tb_can_than | 0% | 3% | 27% | 70% | 5,7 | 85 |
| DL-G02 | 1 | gioi_can_bang | 0% | 0% | 11% | 89% | 4,6 | 88 |
| DL-G04 | 1 | moi_can_than | 5% | 11% | 22% | 63% | 4,2 | 62 |
| DL-G04 | 1 | tb_can_than | 1% | 6% | 20% | 74% | 3,4 | 65 |
| DL-G04 | 1 | gioi_can_bang | 0% | 1% | 14% | 85% | 2,8 | 68 |
| DL-G05 | 2 | moi_can_than | 0% | 0% | 25% | 75% | 15,5 | 201 |
| DL-G05 | 2 | tb_can_than | 0% | 0% | 11% | 90% | 12,5 | 206 |
| DL-G05 | 2 | gioi_can_bang | 0% | 0% | 2% | 98% | 10,4 | 209 |

## 4. Scrapmaw

| Hồ sơ | Vũ khí | Số người | Phút P50 | Phút P90 | Oxy mỗi người P50 | Oxy P90 |
|---|---|---|---|---|---|---|
| moi_can_than | Tether cấp 1 | 1 | 1,6 | 1,8 | 185 | 215 |
| tb_can_than | Tether cấp 1 | 1 | 1,5 | 1,6 | 147 | 168 |
| gioi_can_bang | Tether cấp 1 | 1 | 1,3 | 1,4 | 113 | 128 |
| tb_can_than | Tether và Rifle | 1 | 0,9 | 1,0 | 94 | 111 |
| tb_can_than | Tether cấp 1 | 2 | 1,2 | 1,3 | 99 | 110 |

## 5. Một chuyến ngoài trời, ban ngày

| Hồ sơ | Trang bị | Phút P50 | P10 đến P90 | kg mang về | Đầy túi | Thất bại | Mẫu mỗi chuyến |
|---|---|---|---|---|---|---|---|
| moi_can_than | Đầu game | 3,9 | 3,1 đến 4,6 | 24,7 | 18% | 0% | 8,0 |
| tb_can_than | Đầu game | 4,0 | 3,3 đến 4,7 | 27,8 | 56% | 0% | 9,0 |
| tb_can_than | Đủ dụng cụ | 3,9 | 3,2 đến 4,6 | 29,0 | 80% | 0% | 7,9 |
| tb_can_bang | Đủ dụng cụ | 4,0 | 3,3 đến 4,7 | 29,4 | 89% | 0% | 8,0 |
| tb_tham | Đủ dụng cụ | 5,1 | 4,3 đến 5,6 | 28,4 | 42% | 11% | 9,1 |
| gioi_can_bang | Đủ dụng cụ | 3,6 | 3,0 đến 4,3 | 29,8 | 98% | 0% | 8,0 |
| tb_can_than | Oxy 450 | 4,1 | 3,3 đến 4,9 | 29,8 | 99% | 0% | 8,1 |
| tb_can_than | Cargo 40 | 4,3 | 3,4 đến 4,9 | 33,3 | 16% | 0% | 9,1 |
| tb_can_than | Oxy 450 và Cargo 40 | 5,3 | 4,5 đến 5,8 | 38,8 | 76% | 0% | 10,6 |
| tb_can_than | Tether cấp 2 | 3,8 | 3,0 đến 4,4 | 29,3 | 86% | 0% | 7,8 |

Người tham tới mức nào thì hỏng (hồ sơ trung bình, đủ dụng cụ, luôn đổi đồ rẻ lấy đồ quý):

| Oxy chừa lại khi quay về | Sai số ước lượng đường về | Phút P50 | Thất bại |
|---|---|---|---|
| 20 | 25% | 4,9 | 3% |
| 8 | 25% | 5,1 | 11% |
| 0 | 25% | 5,2 | 23% |
| 0 | 40% | 5,2 | 25% |
| -10 | 40% | 5,2 | 49% |

## 6. Một phiên Giờ giao thương

Menu thử: 6 quặng, 6 nước, 6 Driftmoth, 6 Skitter Ray. Hai người nạp 8 mỗi loại.

| Hồ sơ | Người | Giai đoạn | Đơn nhận | Đơn giao | Giao trên đơn nhận | Tàu bỏ đi | Máy chạy | Người rảnh | Hàng, tip, dịch vụ (Tally) | Tổng | RP |
|---|---|---|---|---|---|---|---|---|---|---|---|
| moi_can_than | 1 | 1 | 21,2 | 21,1 | 100% | 3,8 | 74% | 34% | 1167, 121, 0 | 1288 | 44,4 |
| tb_can_than | 1 | 1 | 21,8 | 21,8 | 100% | 3,2 | 76% | 49% | 1204, 133, 0 | 1337 | 47,2 |
| moi_can_than | 1 | 2 | 18,1 | 18,0 | 99% | 6,9 | 63% | 25% | 983, 109, 89 | 1180 | 43,3 |
| tb_can_than | 1 | 2 | 20,1 | 20,1 | 100% | 5,0 | 70% | 33% | 1103, 134, 137 | 1374 | 52,6 |
| gioi_can_bang | 1 | 2 | 21,3 | 21,3 | 100% | 3,7 | 75% | 46% | 1181, 145, 168 | 1494 | 57,1 |
| tb_can_than | 2 | 2 | 23,2 | 23,2 | 100% | 10,8 | 81% | 59% | 1266, 148, 186 | 1600 | 60,5 |

Thay một họ trong menu (hồ sơ trung bình, một người, mỗi họ 6 suất, 3 sao): Skitter Ray, Sting Krill, đồ Trái Đất và họ thứ tư dưới đây.

| Họ thứ tư | Đơn giao | Đơn hỏng | Tổng Tally | RP |
|---|---|---|---|---|
| Quặng | 18,6 | 0,2 | 1513 | 45,9 |
| Driftmoth | 19,1 | 0,1 | 1559 | 48,1 |
| Arc Eel, 3 suất | 16,3 | 1,4 | 1829 | 35,5 |
| Arc Eel, 6 suất | 15,8 | 1,8 | 1952 | 32,7 |

Tiền mỗi giây máy và mỗi kg thô:

| Sản phẩm | Tally mỗi giây máy | Tally mỗi kg |
|---|---|---|
| Hàng phế liệu | 5,0 | 18 |
| Hàng cáp | 5,0 | 22 |
| Hàng quặng | 4,5 | 19 |
| Hàng băng | 5,0 | 20 |
| Hàng đồ Trái Đất | 4,3 | 130 |
| Hàng nước tinh khiết | 4,5 | 25 |
| Hàng Driftmoth | 2,9 đến 6,4 | 15 đến 35 |
| Hàng Skitter Ray | 2,5 đến 6,4 | 19 đến 50 |
| Hàng Sting Krill | 3,0 đến 7,0 | 30 đến 70 |
| Hàng Arc Eel | 4,5 đến 10,5 | 12 đến 28 |

## 7. Cả chương 1, một người

Chiến lược ghi thứ người chơi quyết mua hết rồi mới lắp động cơ. "Van trước" là mua van trước nâng cấp.

| Hồ sơ | Chiến lược | Phút P10 | P50 | P90 | Ngày P50 | Chuyến P50 | Phiên bán P50 | Tally mỗi phiên | Phần bay | Chuyến hỏng | Xong |
|---|---|---|---|---|---|---|---|---|---|---|---|
| tb_can_than | Chỉ van | 88 | 93 | 100 | 7 | 11 | 2 | 1499 | 47% | 0% | 100% |
| tb_can_than | Tether 2, rồi van | 89 | 94 | 103 | 7 | 11 | 2 | 1505 | 47% | 0% | 100% |
| tb_can_than | Oxy, rồi van | 91 | 100 | 115 | 8 | 12 | 2 | 1484 | 47% | 0% | 100% |
| tb_can_than | Oxy, Cargo, rồi van | 108 | 113 | 121 | 8 | 13 | 3 | 1488 | 48% | 0% | 100% |
| tb_can_than | Van, rồi Oxy, Cargo, Thruster | 110 | 123 | 134 | 9 | 14 | 4 | 1477 | 48% | 0% | 100% |
| tb_can_than | Mua hết | 148 | 159 | 175 | 11 | 18 | 5 | 1504 | 48% | 0% | 100% |
| moi_can_than | Chỉ van | 101 | 108 | 118 | 8 | 12 | 2 | 1345 | 45% | 1% | 100% |
| moi_can_than | Oxy, rồi van | 115 | 126 | 136 | 9 | 14 | 3 | 1300 | 45% | 1% | 100% |
| tb_tham | Oxy, rồi van | 105 | 118 | 138 | 8 | 14 | 2 | 1511 | 54% | 4% | 100% |
| gioi_can_bang | Oxy, rồi van | 78 | 83 | 96 | 7 | 11 | 2 | 1567 | 49% | 0% | 100% |
| gioi_can_bang | Chỉ van | 76 | 81 | 87 | 7 | 11 | 2 | 1573 | 49% | 0% | 100% |

Mốc của hồ sơ trung bình, mua Oxy trước (phút, P50): neo 16, ingrid 23, xuong 35, linh 42, cang 49, huongDan 55, boss 65, van 95. Chuyến trước tutorial P50 7. RP cuối chương P50 96.
