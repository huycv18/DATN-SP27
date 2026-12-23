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

Lưới 6 x 4, 240 x 96 u. Chưa mô phỏng Recall Beacon. "Khu xa nhất" là phần trăm chuyến chỉ tới Gần, tới Giữa, tới Xa.

| Hồ sơ | Trang bị | Phút P50 | P10 đến P90 | kg mang về | Đầy túi | Thất bại | Mẫu mỗi chuyến | Tally mang về | Khu xa nhất |
|---|---|---|---|---|---|---|---|---|---|
| moi_can_than | Đầu game | 4,0 | 3,2 đến 5,0 | 23,5 | 13% | 1% | 7,4 | 694 | 20%, 64%, 16% |
| tb_can_than | Đầu game | 4,4 | 3,4 đến 5,0 | 27,4 | 49% | 0% | 8,8 | 841 | 7%, 61%, 32% |
| tb_can_than | Đủ dụng cụ | 4,1 | 3,4 đến 4,8 | 28,5 | 68% | 0% | 7,4 | 810 | 14%, 63%, 23% |
| tb_can_bang | Đủ dụng cụ | 4,3 | 3,5 đến 5,0 | 29,2 | 84% | 0% | 7,6 | 832 | 10%, 62%, 28% |
| tb_tham | Đủ dụng cụ | 5,5 | 4,4 đến 6,5 | 28,3 | 41% | 22% | 8,8 | 708 | 1%, 46%, 53% |
| gioi_can_bang | Đủ dụng cụ | 4,0 | 3,2 đến 4,8 | 29,8 | 98% | 0% | 7,6 | 861 | 6%, 59%, 36% |
| tb_can_than | Oxy 450 | 4,5 | 3,6 đến 5,5 | 29,8 | 100% | 0% | 7,7 | 852 | 8%, 53%, 40% |
| tb_can_than | Cargo 40 | 4,4 | 3,6 đến 5,3 | 32,0 | 14% | 0% | 8,4 | 919 | 12%, 60%, 28% |
| tb_can_than | Oxy 450 và Cargo 40 | 5,7 | 5,0 đến 6,5 | 39,3 | 88% | 0% | 10,3 | 1154 | 0%, 36%, 64% |
| tb_can_than | Tether cấp 2 | 4,0 | 3,3 đến 4,8 | 28,6 | 70% | 0% | 7,3 | 808 | 15%, 63%, 22% |

Vật liệu bắt buộc ở khu Gần và Giữa (D-C1-16), chỉ tính SLV-101, SLV-102, SLV-104, gồm 6 SLV-101 của Ember Mooring. Số node mỗi chuyến: ít nhất 9, P10 13, P50 16.

| Vật liệu | Cần cho Khoang neo | Cần cho Xưởng | Có mỗi chuyến, P10 | P50 |
|---|---|---|---|---|
| RES-101 | 14 | 14 | 8 | 14 |
| RES-102 | 6 | 4 | 6 | 11 |
| RES-103 | 0 | 7 | 4 | 10 |
| RES-104 | 1 | 2 | 0 | 2 |

Tỷ lệ map đủ mọi loại vật liệu trong một chuyến, rồi trong hai chuyến liền: Khoang neo 45% và 98%, Xưởng 28% và 94%.

So ba lưới, cùng seed. Mỗi ô ghi lần lượt: lưới cũ 4 x 3 (160 x 72 u), lưới 6 x 4 cùng mật độ ở mọi khu, lưới 6 x 4 đang dùng (điểm tài nguyên và Driftlife nhân 0,6, 0,8, 1,4 ở Gần, Giữa, Xa). "Đầy túi" là chuyến kết thúc vì Cargo, còn lại vì Oxy.

| Hồ sơ | Trang bị | Phút P50 | Đầy túi | Thất bại | Tally mang về | Đổi Tally so với lưới cũ | Tới khu Xa |
|---|---|---|---|---|---|---|---|
| moi_can_than | Đầu game | 3,9 / 3,8 / 4,0 | 23% / 35% / 13% | 0% / 0% / 1% | 767 / 768 / 694 | 0,2% / -9,5% | 38% / 6% / 16% |
| tb_can_than | Đầu game | 4,1 / 3,9 / 4,4 | 58% / 71% / 49% | 0% / 0% / 0% | 894 / 872 / 841 | -2,4% / -5,9% | 64% / 14% / 32% |
| tb_can_than | Đủ dụng cụ | 3,9 / 3,6 / 4,1 | 83% / 84% / 68% | 0% / 0% / 0% | 878 / 834 / 810 | -5,0% / -7,8% | 45% / 6% / 23% |
| tb_can_bang | Đủ dụng cụ | 4,0 / 3,7 / 4,3 | 91% / 92% / 84% | 0% / 0% / 0% | 888 / 843 / 832 | -5,0% / -6,4% | 52% / 7% / 28% |
| gioi_can_bang | Đủ dụng cụ | 3,6 / 3,5 / 4,0 | 99% / 100% / 98% | 0% / 0% / 0% | 907 / 864 / 861 | -4,7% / -5,1% | 56% / 14% / 36% |
| tb_tham | Đủ dụng cụ | 5,1 / 5,1 / 5,5 | 36% / 36% / 41% | 12% / 15% / 22% | 823 / 768 / 708 | -6,6% / -14,0% | 82% / 27% / 53% |
| tb_can_than | Oxy 450 và Cargo 40 | 5,2 / 5,1 / 5,7 | 77% / 94% / 88% | 0% / 0% / 0% | 1175 / 1155 / 1154 | -1,7% / -1,8% | 84% / 27% / 64% |

Người tham tới mức nào thì hỏng (hồ sơ trung bình, đủ dụng cụ, luôn đổi đồ rẻ lấy đồ quý):

| Oxy chừa lại khi quay về | Sai số ước lượng đường về | Phút P50 | Thất bại |
|---|---|---|---|
| 20 | 25% | 5,2 | 8% |
| 8 | 25% | 5,5 | 22% |
| 0 | 25% | 5,6 | 44% |
| 0 | 40% | 5,6 | 48% |
| -10 | 40% | 5,8 | 77% |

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
| tb_can_than | Chỉ van | 90 | 95 | 103 | 7 | 11 | 2 | 1471 | 48% | 0% | 100% |
| tb_can_than | Tether 2, rồi van | 92 | 97 | 106 | 7 | 12 | 2 | 1463 | 49% | 0% | 100% |
| tb_can_than | Oxy, rồi van | 94 | 105 | 118 | 8 | 12 | 2 | 1454 | 49% | 0% | 100% |
| tb_can_than | Oxy, Cargo, rồi van | 111 | 116 | 126 | 8 | 13 | 3 | 1462 | 50% | 0% | 100% |
| tb_can_than | Van, rồi Oxy, Cargo, Thruster | 116 | 131 | 138 | 9 | 15 | 4 | 1446 | 49% | 0% | 100% |
| tb_can_than | Mua hết | 154 | 171 | 181 | 11 | 19 | 6 | 1478 | 50% | 0% | 100% |
| moi_can_than | Chỉ van | 103 | 112 | 126 | 8 | 13 | 2 | 1324 | 46% | 1% | 100% |
| moi_can_than | Oxy, rồi van | 121 | 131 | 146 | 9 | 14 | 3 | 1272 | 47% | 1% | 100% |
| tb_tham | Oxy, rồi van | 124 | 152 | 206 | 10 | 17 | 2 | 1501 | 62% | 17% | 100% |
| gioi_can_bang | Oxy, rồi van | 82 | 87 | 101 | 7 | 12 | 2 | 1553 | 51% | 0% | 100% |
| gioi_can_bang | Chỉ van | 79 | 84 | 89 | 7 | 11 | 2 | 1555 | 51% | 0% | 100% |

Mốc của hồ sơ trung bình, mua Oxy trước (phút, P50): neo 16, ingrid 23, xuong 36, linh 43, cang 50, huongDan 57, boss 67, van 101. Chuyến trước tutorial P50 7. RP cuối chương P50 100.

Cả chương 1 theo ba lưới, chỉ mua van (phút P50, số chuyến P50): trung bình 92 (11) / 91 (11) / 95 (11), người mới 107 (12) / 106 (12) / 112 (13).
