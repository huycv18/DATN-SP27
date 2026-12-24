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

Lưới 12 x 8, 480 x 192 u, 3 Recall Beacon, 4 Oxygen Cache, 5 cụm mốc lớn. Hệ số mật độ Gần, Giữa, Xa: 0,3, 0,3, 1,0. Phần chunk có hazard: 10%, 30%, 40%. "Khu xa nhất" là phần trăm chuyến chỉ tới Gần, tới Giữa, tới Xa.

Hai cách bay, chạy riêng vì sim không biết người chơi thật chọn cách nào theo tỷ lệ bao nhiêu:

- Bay gần: lấy thứ đáng nhất trong 20 u, hết thì sang chunk chưa xem gần nhất. Đây là cách bay của các bản sim trước.
- Nhắm xa: bay thẳng về phía khu Xa, trên đường chỉ nhặt thứ trong khung hình tới 1/3 túi, rồi bay như trên. Quay lại sớm nếu tới nơi mà không còn 60 Oxy để làm việc. Mức 60 là giả định.

Bay gần:

| Hồ sơ | Trang bị | Phút P50 | P10 đến P90 | kg mang về | Đầy túi | Thất bại | Mẫu mỗi chuyến | Tally mang về | Về bằng Beacon | Khu xa nhất |
|---|---|---|---|---|---|---|---|---|---|---|
| moi_can_than | Đầu game | 4,0 | 3,6 đến 4,8 | 23,5 | 12% | 0% | 5,8 | 628 | 0% | 45%, 55%, 0% |
| tb_can_than | Đầu game | 4,1 | 3,6 đến 5,1 | 26,6 | 39% | 0% | 6,5 | 730 | 1% | 28%, 72%, 0% |
| tb_can_than | Đủ dụng cụ | 4,1 | 3,6 đến 4,8 | 28,0 | 56% | 0% | 6,0 | 741 | 1% | 31%, 69%, 0% |
| tb_can_bang | Đủ dụng cụ | 4,3 | 3,6 đến 5,1 | 28,8 | 70% | 0% | 6,1 | 764 | 2% | 25%, 75%, 0% |
| gioi_can_bang | Đủ dụng cụ | 4,2 | 3,3 đến 4,9 | 29,6 | 92% | 0% | 6,2 | 789 | 4% | 19%, 81%, 0% |
| tb_tham | Đủ dụng cụ | 5,0 | 4,5 đến 6,1 | 28,1 | 29% | 11% | 6,6 | 698 | 4% | 12%, 88%, 0% |
| moi_can_than | Oxy 450 | 5,2 | 4,3 đến 6,1 | 29,2 | 81% | 0% | 6,3 | 773 | 2% | 22%, 78%, 0% |
| tb_can_than | Oxy 450 | 4,7 | 3,7 đến 5,7 | 29,8 | 98% | 0% | 6,3 | 792 | 3% | 18%, 82%, 0% |
| tb_can_than | Cargo 40 | 4,2 | 3,8 đến 5,1 | 30,2 | 3% | 0% | 6,5 | 803 | 1% | 29%, 71%, 0% |
| tb_can_than | Oxy 450 và Cargo 40 | 5,9 | 5,2 đến 6,8 | 37,7 | 55% | 0% | 8,1 | 1026 | 6% | 5%, 94%, 2% |
| tb_can_than | Tether cấp 2 | 4,1 | 3,5 đến 4,8 | 28,1 | 59% | 0% | 6,0 | 746 | 1% | 31%, 69%, 0% |

Nhắm xa:

| Hồ sơ | Trang bị | Phút P50 | P10 đến P90 | kg mang về | Đầy túi | Thất bại | Mẫu mỗi chuyến | Tally mang về | Về bằng Beacon | Khu xa nhất |
|---|---|---|---|---|---|---|---|---|---|---|
| moi_can_than | Đầu game | 4,3 | 3,3 đến 5,2 | 13,1 | 1% | 1% | 4,0 | 436 | 53% | 0%, 31%, 70% |
| tb_can_than | Đầu game | 4,5 | 3,5 đến 5,4 | 19,0 | 7% | 0% | 6,1 | 656 | 63% | 0%, 3%, 97% |
| tb_can_than | Đủ dụng cụ | 4,5 | 3,6 đến 5,4 | 20,8 | 13% | 0% | 5,1 | 647 | 58% | 0%, 5%, 95% |
| tb_can_bang | Đủ dụng cụ | 4,7 | 3,8 đến 5,6 | 23,2 | 27% | 4% | 5,6 | 698 | 63% | 0%, 1%, 99% |
| gioi_can_bang | Đủ dụng cụ | 4,7 | 4,0 đến 5,5 | 28,0 | 68% | 0% | 6,8 | 888 | 70% | 0%, 0%, 100% |
| tb_tham | Đủ dụng cụ | 5,2 | 4,2 đến 6,4 | 25,2 | 20% | 39% | 6,3 | 519 | 76% | 0%, 0%, 100% |
| moi_can_than | Oxy 450 | 5,7 | 4,7 đến 6,6 | 24,6 | 32% | 1% | 6,0 | 752 | 61% | 0%, 0%, 100% |
| tb_can_than | Oxy 450 | 5,4 | 4,6 đến 6,3 | 28,9 | 81% | 0% | 6,7 | 889 | 69% | 0%, 0%, 100% |
| tb_can_than | Cargo 40 | 4,5 | 3,6 đến 5,5 | 21,3 | 1% | 0% | 5,2 | 659 | 59% | 0%, 5%, 95% |
| tb_can_than | Oxy 450 và Cargo 40 | 6,0 | 5,0 đến 6,9 | 34,4 | 36% | 1% | 8,0 | 1051 | 72% | 0%, 0%, 100% |
| tb_can_than | Tether cấp 2 | 4,3 | 3,5 đến 5,2 | 22,4 | 23% | 1% | 4,9 | 668 | 55% | 0%, 6%, 94% |

Bề rộng khu có chặn được người nhắm xa không. Mỗi ô là phần trăm chuyến nhắm xa tới khu Xa ở Oxy 330, rồi ở Oxy 450:

| Số cột Gần, Giữa, Xa | Người mới cẩn thận | Trung bình cẩn thận |
|---|---|---|
| 2, 5, 5 | 70% và 100% | 97% và 100% |
| 2, 6, 4 | 47% và 100% | 88% và 100% |
| 2, 7, 3 | 39% và 94% | 76% và 100% |

Quãng bay trống: số giây bay liền mà trong tầm nhìn không có điểm khai thác dùng được, Driftlife, hazard, cụm mốc, Cinder hay Beacon. Tầm 9 u gần bằng khung hình ở mức camera Zmin, tầm 20 u là tầm người chơi trong sim chọn mục tiêu. Không so thẳng với mốc 8 giây: mốc đó đo trên map ghép thật bằng tools/kiem-greybox.mjs, lý do ở map.md mục 8.

| Lưới, mật độ | Hồ sơ | Cách bay | Phút P50 | P50, tầm 9 u | P90, tầm 9 u | P90 lúc đi, tầm 9 u | P90, tầm 20 u | Quãng dài nhất mỗi chuyến P50, tầm 9 u |
|---|---|---|---|---|---|---|---|---|
| 12 x 8, đang dùng | tb_can_than, đầu game | Bay gần | 4,1 | 7,5 | 31,4 | 33,2 | 16,6 | 35,8 |
| 12 x 8, đang dùng | tb_can_than, đầu game | Nhắm xa | 4,5 | 5,6 | 21,3 | 22,1 | 13,2 | 27,9 |
| 12 x 8, đang dùng | tb_can_than, Oxy 450 | Bay gần | 4,7 | 7,2 | 28,9 | 30,3 | 15,7 | 34,0 |
| 12 x 8, đang dùng | tb_can_than, Oxy 450 | Nhắm xa | 5,4 | 4,9 | 18,9 | 19,2 | 10,3 | 24,9 |
| 6 x 4 trước 24/12 | tb_can_than, đầu game | Bay gần | 4,1 | 6,4 | 24,6 | 24,4 | 13,0 | 30,9 |
| 6 x 4 trước 24/12 | tb_can_than, đầu game | Nhắm xa | 4,4 | 4,7 | 16,5 | 16,7 | 8,9 | 21,0 |
| 6 x 4 trước 24/12 | tb_can_than, Oxy 450 | Bay gần | 4,4 | 5,4 | 21,1 | 21,7 | 12,2 | 27,5 |
| 6 x 4 trước 24/12 | tb_can_than, Oxy 450 | Nhắm xa | 4,5 | 4,0 | 13,8 | 14,0 | 7,6 | 18,4 |
| 12 x 8, hệ số 1,2 mọi khu | tb_can_than, đầu game | Bay gần | 3,5 | 4,4 | 16,5 | 17,3 | 9,1 | 18,5 |
| 12 x 8, hệ số 1,2 mọi khu | tb_can_than, đầu game | Nhắm xa | 4,4 | 3,8 | 12,6 | 12,8 | 6,4 | 17,5 |
| 12 x 8, hệ số 1,2 mọi khu | tb_can_than, Oxy 450 | Bay gần | 3,3 | 3,9 | 15,0 | 15,4 | 8,2 | 16,3 |
| 12 x 8, hệ số 1,2 mọi khu | tb_can_than, Oxy 450 | Nhắm xa | 5,1 | 3,1 | 10,8 | 10,6 | 5,4 | 14,6 |
| 12 x 8, hệ số 3 mọi khu | tb_can_than, đầu game | Bay gần | 3,0 | 2,9 | 9,0 | 9,1 | 5,3 | 9,3 |
| 12 x 8, hệ số 3 mọi khu | tb_can_than, đầu game | Nhắm xa | 4,3 | 1,9 | 6,3 | 6,1 | 3,4 | 8,3 |
| 12 x 8, hệ số 3 mọi khu | tb_can_than, Oxy 450 | Bay gần | 2,9 | 2,0 | 7,2 | 7,2 | 3,8 | 7,0 |
| 12 x 8, hệ số 3 mọi khu | tb_can_than, Oxy 450 | Nhắm xa | 4,9 | 1,5 | 5,0 | 4,9 | 2,2 | 6,5 |

Nội dung mỗi map một người, gồm cả Ember Mooring và cụm mốc:

| Nội dung | Cả map, P10 đến P90 | Gần P50 | Giữa P50 | Xa P50 |
|---|---|---|---|---|
| Node và hòm | 103 đến 124 | 18 | 26 | 70 |
| Nhóm Driftlife | 31 đến 43 | 5 | 7 | 24 |
| Chunk có hazard | 24 đến 35 | 1 | 12 | 16 |

Quãng về từ cuối khu Xa (x = 480), chỉ tính bay thẳng ở 6 u/s: tới Corridor 480 u, 80 giây. Nhân 1,3 cho đường vòng là 104 giây. Tới Beacon gần nhất: P50 73 u, 12 giây, P90 135 u, 22 giây, chưa tính 5 giây giữ phím.

Vật liệu bắt buộc ở khu Gần và Giữa (D-C1-16), chỉ tính SLV-101, SLV-102, SLV-104, gồm 6 SLV-101 của Ember Mooring và các cụm mốc ở hai khu. Số node mỗi chuyến: ít nhất 24, P10 27, P50 31.

| Vật liệu | Cần cho Khoang neo | Cần cho Xưởng | Có mỗi chuyến, P10 | P50 |
|---|---|---|---|---|
| RES-101 | 14 | 14 | 21 | 29 |
| RES-102 | 6 | 4 | 17 | 25 |
| RES-103 | 0 | 7 | 12 | 16 |
| RES-104 | 1 | 2 | 5 | 8 |

Tỷ lệ map đủ mọi loại vật liệu trong một chuyến, rồi trong hai chuyến liền: Khoang neo 99% và 100%, Xưởng 98% và 100%.

So hai lưới, cùng seed, cách bay gần. Mỗi ô ghi lưới 6 x 4 (240 x 96 u, 1 Beacon, số trước ngày 2026-12-24) rồi tới lưới 12 x 8 đang dùng. "Đầy túi" là chuyến kết thúc vì Cargo, còn lại vì Oxy.

| Hồ sơ | Trang bị | Phút P50 | Đầy túi | Thất bại | Tally mang về | Đổi Tally | Tới khu Xa |
|---|---|---|---|---|---|---|---|
| moi_can_than | Đầu game | 4,0 / 4,0 | 14% / 12% | 1% / 0% | 694 / 628 | -9,4% | 17% / 0% |
| tb_can_than | Đầu game | 4,2 / 4,1 | 54% / 39% | 0% / 0% | 832 / 730 | -12,3% | 34% / 0% |
| tb_can_than | Đủ dụng cụ | 4,0 / 4,1 | 68% / 56% | 0% / 0% | 813 / 741 | -8,8% | 25% / 0% |
| tb_can_bang | Đủ dụng cụ | 4,2 / 4,3 | 81% / 70% | 0% / 0% | 832 / 764 | -8,2% | 32% / 0% |
| gioi_can_bang | Đủ dụng cụ | 3,9 / 4,2 | 99% / 92% | 0% / 0% | 873 / 789 | -9,6% | 43% / 0% |
| tb_tham | Đủ dụng cụ | 5,4 / 5,0 | 37% / 29% | 19% / 11% | 732 / 698 | -4,7% | 54% / 0% |
| moi_can_than | Oxy 450 | 5,0 / 5,2 | 91% / 81% | 0% / 0% | 836 / 773 | -7,5% | 38% / 0% |
| tb_can_than | Oxy 450 | 4,4 / 4,7 | 100% / 98% | 0% / 0% | 859 / 792 | -7,7% | 41% / 0% |
| tb_can_than | Cargo 40 | 4,4 / 4,2 | 17% / 3% | 0% / 0% | 930 / 803 | -13,7% | 30% / 0% |
| tb_can_than | Oxy 450 và Cargo 40 | 5,6 / 5,9 | 88% / 55% | 0% / 0% | 1161 / 1026 | -11,7% | 68% / 2% |
| tb_can_than | Tether cấp 2 | 4,0 / 4,1 | 70% / 59% | 0% / 0% | 810 / 746 | -8,0% | 24% / 0% |

Người tham tới mức nào thì hỏng (hồ sơ trung bình, đủ dụng cụ, luôn đổi đồ rẻ lấy đồ quý). Mỗi ô ghi bay gần rồi nhắm xa:

| Oxy chừa lại khi quay về | Sai số ước lượng đường về | Phút P50 | Thất bại |
|---|---|---|---|
| 20 | 25% | 4,8 và 5,0 | 3% và 18% |
| 8 | 25% | 5,0 và 5,2 | 11% và 39% |
| 0 | 25% | 5,2 và 5,2 | 28% và 59% |
| 0 | 40% | 5,2 và 5,3 | 30% và 57% |
| -10 | 40% | 5,3 và 5,4 | 73% và 89% |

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
| tb_can_than | Chỉ van | 88 | 93 | 98 | 7 | 11 | 2 | 1349 | 47% | 0% | 100% |
| tb_can_than | Tether 2, rồi van | 88 | 94 | 102 | 7 | 11 | 2 | 1346 | 47% | 0% | 100% |
| tb_can_than | Oxy, rồi van | 103 | 112 | 120 | 8 | 13 | 3 | 1329 | 48% | 0% | 100% |
| tb_can_than | Oxy, Cargo, rồi van | 109 | 116 | 134 | 8 | 13 | 3 | 1342 | 49% | 0% | 100% |
| tb_can_than | Van, rồi Oxy, Cargo, Thruster | 126 | 132 | 138 | 9 | 15 | 4 | 1328 | 49% | 0% | 100% |
| tb_can_than | Mua hết | 170 | 176 | 183 | 11 | 19 | 6 | 1366 | 51% | 0% | 100% |
| moi_can_than | Chỉ van | 101 | 106 | 115 | 7 | 12 | 2 | 1202 | 45% | 1% | 100% |
| moi_can_than | Oxy, rồi van | 122 | 128 | 144 | 9 | 14 | 3 | 1158 | 46% | 1% | 100% |
| tb_tham | Oxy, rồi van | 112 | 130 | 151 | 9 | 14 | 3 | 1363 | 55% | 9% | 100% |
| gioi_can_bang | Oxy, rồi van | 83 | 97 | 105 | 8 | 12 | 3 | 1433 | 51% | 0% | 100% |
| gioi_can_bang | Chỉ van | 79 | 83 | 89 | 7 | 10 | 2 | 1447 | 51% | 0% | 100% |

Mốc của hồ sơ trung bình, mua Oxy trước (phút, P50): neo 16, ingrid 23, xuong 34, linh 41, cang 48, huongDan 55, boss 65, van 108. Chuyến trước tutorial P50 7. RP cuối chương P50 151.

Cả chương 1 theo hai lưới 6 x 4 và 12 x 8, chỉ mua van (phút P50, số chuyến P50): trung bình 94 (11) / 93 (11), người mới 110 (12) / 106 (12).
