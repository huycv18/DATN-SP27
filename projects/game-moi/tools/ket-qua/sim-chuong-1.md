# Kết quả sim cân bằng chương 1

Chạy bằng `sim/chuong-1.mjs`, 200 lần mỗi dòng, seed 2212. Số đọc từ `config/chuong-1/`. Đây là phép tính trên mô hình, không phải playtest.

## 1. Kiểm tĩnh

Không lỗi (ID, enum, tham chiếu, kg, bắt được và tới được 3 sao, vật liệu trước dụng cụ, mua rồi bán lại, ngưỡng nhiệt, tầm và đạn Plasma Rifle).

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
| DL-G01 | 1 | moi_can_than | 0% | 2% | 14% | 85% | 2,8 | 44 |
| DL-G01 | 1 | tb_can_than | 0% | 1% | 12% | 88% | 2,5 | 44 |
| DL-G01 | 1 | gioi_can_bang | 0% | 0% | 5% | 95% | 2,2 | 45 |
| DL-G02 | 1 | moi_can_than | 1% | 5% | 38% | 56% | 6,7 | 82 |
| DL-G02 | 1 | tb_can_than | 0% | 3% | 29% | 68% | 5,7 | 85 |
| DL-G02 | 1 | gioi_can_bang | 0% | 1% | 9% | 91% | 4,5 | 89 |
| DL-G04 | 1 | moi_can_than | 5% | 10% | 21% | 65% | 4,2 | 63 |
| DL-G04 | 1 | tb_can_than | 1% | 8% | 19% | 74% | 3,5 | 65 |
| DL-G04 | 1 | gioi_can_bang | 0% | 1% | 14% | 86% | 2,8 | 68 |
| DL-G05 | 2 | moi_can_than | 0% | 0% | 23% | 77% | 15,2 | 202 |
| DL-G05 | 2 | tb_can_than | 0% | 0% | 9% | 91% | 12,3 | 207 |
| DL-G05 | 2 | gioi_can_bang | 0% | 0% | 2% | 99% | 10,3 | 209 |

## 4. Scrapmaw

| Hồ sơ | Vũ khí | Số người | Phút P50 | Phút P90 | Oxy mỗi người P50 | Oxy P90 |
|---|---|---|---|---|---|---|
| moi_can_than | Tether cấp 1 | 1 | 1,6 | 1,8 | 184 | 210 |
| tb_can_than | Tether cấp 1 | 1 | 1,5 | 1,6 | 146 | 171 |
| gioi_can_bang | Tether cấp 1 | 1 | 1,3 | 1,4 | 114 | 127 |
| tb_can_than | Tether và Rifle cấp 1 | 1 | 1,0 | 1,1 | 98 | 120 |
| tb_can_than | Tether và Rifle cấp 2 | 1 | 0,9 | 1,0 | 95 | 115 |
| tb_can_than | Tether cấp 1 | 2 | 1,2 | 1,3 | 99 | 110 |

## 4b. Plasma Rifle

Khung hình size 5,7, 16:9, đứng yên. Cần trượt là số u camera phải trượt để cả thân con vật ở cuối tầm (cộng 0,7 u) nằm trong khung.

| Hướng trên màn | Tới mép (u) | Cần trượt, cấp 1 | Cần trượt, cấp 2 | Còn thấy sau lưng, cấp 1 |
|---|---|---|---|---|
| Lên, xuống | 8,06 | 3,64 | 3,64 | 4,42 |
| Trái, phải | 10,13 | 1,57 | 1,57 | 8,57 |
| Chéo 45 độ | 11,40 | 0,30 | 0,30 | 11,10 |

Số phát trúng để hạ và số giây từ phát đầu tới phát cuối:

| Mục tiêu | HP | Rifle cấp 1 | Rifle cấp 2 | Tether cấp 1 |
|---|---|---|---|---|
| Driftmoth | 10 | 1 phát, 0,0 giây | 1 phát, 0,0 giây | 4 phát, 2,4 giây |
| Skitter Ray | 20 | 2 phát, 1,5 giây | 1 phát, 0,0 giây | 7 phát, 4,8 giây |
| Sting Krill | 10 | 1 phát, 0,0 giây | 1 phát, 0,0 giây | 4 phát, 2,4 giây |
| Arc Eel | 80 | 5 phát, 6,0 giây | 4 phát, 4,5 giây | 27 phát, 20,8 giây |
| Lõi Scrapmaw | 75 | 5 phát, 6,0 giây | 4 phát, 4,5 giây | 25 phát, 19,2 giây |

Lõi lộ, trừ 0,4 giây kịp ngắm, mọi phát đều trúng:

| Súng | Sát thương mỗi cửa sổ 2,5 giây | So với Tether | Số cửa sổ để vỡ lõi | Cửa sổ 6 giây |
|---|---|---|---|---|
| Tether cấp 1 | 9 | 1,0 lần | 9 | 21 |
| Rifle cấp 1 | 32 | 3,6 lần | 3 | 64 |
| Rifle cấp 2 | 40 | 4,4 lần | 2 | 80 |

| Rifle | Đạn | Sát thương mỗi phát | Tổng mỗi chuyến | Trượt một phát mất |
|---|---|---|---|---|
| Cấp 1 | 12 | 16 | 192 | 8,3% đạn |
| Cấp 2 | 15 | 20 | 300 | 6,7% đạn |

## 5. Một chuyến ngoài trời, ban ngày

Map dáng A, 3 Recall Beacon, 4 Oxygen Cache, 5 cụm mốc lớn. Hệ số mật độ Gần, Giữa, Xa: 0,8, 0,8, 1,1. Phần chunk có hazard: 10%, 30%, 40%. "Khu xa nhất" là phần trăm chuyến chỉ tới Gần, tới Giữa, tới Xa.

Hai cách bay, chạy riêng vì sim không biết người chơi thật chọn cách nào theo tỷ lệ bao nhiêu:

- Bay gần: lấy thứ đáng nhất trong 20 u, hết thì sang chunk chưa xem gần nhất. Đây là cách bay của các bản sim trước.
- Nhắm xa: bay thẳng về phía khu Xa, trên đường chỉ nhặt thứ trong khung hình tới 1/3 túi, rồi bay như trên. Quay lại sớm nếu tới nơi mà không còn 60 Oxy để làm việc. Mức 60 là giả định.

Bay gần:

| Hồ sơ | Trang bị | Phút P50 | P10 đến P90 | kg mang về | Đầy túi | Thất bại | Mẫu mỗi chuyến | Tally mang về | Về bằng Beacon | Khu xa nhất |
|---|---|---|---|---|---|---|---|---|---|---|
| moi_can_than | Đầu game | 4,1 | 3,6 đến 4,5 | 24,7 | 17% | 0% | 7,0 | 672 | 0% | 71%, 29%, 0% |
| tb_can_than | Đầu game | 4,3 | 3,6 đến 4,9 | 27,5 | 52% | 0% | 7,7 | 761 | 0% | 52%, 49%, 0% |
| tb_can_than | Đủ dụng cụ | 4,2 | 3,5 đến 4,9 | 28,5 | 63% | 0% | 6,9 | 763 | 0% | 61%, 40%, 0% |
| tb_can_bang | Đủ dụng cụ | 4,4 | 3,6 đến 5,0 | 29,3 | 82% | 0% | 7,0 | 784 | 0% | 55%, 45%, 0% |
| gioi_can_bang | Đủ dụng cụ | 4,1 | 3,2 đến 4,9 | 29,7 | 98% | 0% | 7,3 | 814 | 1% | 52%, 49%, 0% |
| tb_tham | Đủ dụng cụ | 5,2 | 4,7 đến 6,1 | 28,3 | 42% | 4% | 7,5 | 769 | 0% | 40%, 60%, 0% |
| moi_can_than | Oxy 450 | 5,2 | 4,0 đến 6,1 | 29,6 | 93% | 0% | 6,9 | 784 | 0% | 49%, 52%, 0% |
| tb_can_than | Oxy 450 | 4,6 | 3,6 đến 5,8 | 29,8 | 99% | 0% | 7,1 | 800 | 1% | 49%, 52%, 0% |
| tb_can_than | Cargo 40 | 4,4 | 3,9 đến 5,2 | 31,2 | 7% | 0% | 7,6 | 840 | 0% | 58%, 42%, 0% |
| tb_can_than | Oxy 450 và Cargo 40 | 5,8 | 4,9 đến 6,6 | 39,0 | 80% | 0% | 9,3 | 1054 | 0% | 34%, 66%, 0% |
| tb_can_than | Tether cấp 2 | 4,2 | 3,5 đến 4,9 | 28,5 | 66% | 0% | 6,8 | 765 | 0% | 60%, 41%, 0% |

Nhắm xa:

| Hồ sơ | Trang bị | Phút P50 | P10 đến P90 | kg mang về | Đầy túi | Thất bại | Mẫu mỗi chuyến | Tally mang về | Về bằng Beacon | Khu xa nhất |
|---|---|---|---|---|---|---|---|---|---|---|
| moi_can_than | Đầu game | 3,9 | 3,4 đến 4,5 | 13,1 | 0% | 1% | 3,9 | 390 | 7% | 0%, 98%, 2% |
| tb_can_than | Đầu game | 4,1 | 3,6 đến 4,7 | 15,3 | 1% | 0% | 4,5 | 471 | 19% | 0%, 85%, 15% |
| tb_can_than | Đủ dụng cụ | 4,0 | 3,6 đến 4,9 | 17,0 | 1% | 1% | 4,1 | 492 | 18% | 0%, 89%, 12% |
| tb_can_bang | Đủ dụng cụ | 4,4 | 3,9 đến 5,3 | 18,0 | 2% | 6% | 4,3 | 495 | 26% | 0%, 70%, 30% |
| gioi_can_bang | Đủ dụng cụ | 4,7 | 4,2 đến 5,6 | 22,7 | 21% | 9% | 5,9 | 635 | 40% | 0%, 20%, 80% |
| tb_tham | Đủ dụng cụ | 4,9 | 4,3 đến 5,9 | 21,0 | 4% | 46% | 5,3 | 363 | 46% | 0%, 46%, 55% |
| moi_can_than | Oxy 450 | 5,7 | 4,9 đến 6,7 | 19,4 | 6% | 5% | 4,8 | 538 | 32% | 0%, 38%, 62% |
| tb_can_than | Oxy 450 | 5,8 | 5,1 đến 6,6 | 24,8 | 30% | 2% | 6,7 | 748 | 46% | 0%, 2%, 99% |
| tb_can_than | Cargo 40 | 4,0 | 3,6 đến 4,8 | 17,9 | 0% | 1% | 4,5 | 521 | 17% | 0%, 91%, 9% |
| tb_can_than | Oxy 450 và Cargo 40 | 5,9 | 5,2 đến 6,8 | 26,8 | 5% | 2% | 7,2 | 803 | 45% | 0%, 6%, 95% |
| tb_can_than | Tether cấp 2 | 4,0 | 3,5 đến 4,8 | 18,8 | 2% | 1% | 4,3 | 536 | 18% | 0%, 88%, 13% |

Quãng bay trống: số giây bay liền mà trong tầm nhìn không có điểm khai thác dùng được, Driftlife, hazard, cụm mốc, Cinder hay Beacon. Tầm 9 u gần bằng khung hình ở mức camera Zmin, tầm 20 u là tầm người chơi trong sim chọn mục tiêu. Không so thẳng với mốc 8 giây: mốc đó đo trên map ghép thật bằng tools/kiem-greybox.mjs, lý do ở map.md mục 8.

| Hồ sơ | Cách bay | Phút P50 | P50, tầm 9 u | P90, tầm 9 u | P90 lúc đi, tầm 9 u | P90, tầm 20 u | Quãng dài nhất mỗi chuyến P50, tầm 9 u |
|---|---|---|---|---|---|---|---|
| tb_can_than, đầu game | Bay gần | 4,3 | 10,1 | 35,8 | 41,0 | 19,4 | 43,5 |
| tb_can_than, đầu game | Nhắm xa | 4,0 | 6,6 | 22,2 | 22,5 | 12,5 | 28,4 |
| tb_can_than, Oxy 450 | Bay gần | 4,6 | 8,3 | 32,2 | 34,3 | 17,6 | 37,0 |
| tb_can_than, Oxy 450 | Nhắm xa | 5,8 | 5,6 | 19,2 | 18,4 | 9,9 | 24,2 |

Nội dung mỗi map một người, gồm cả Ember Mooring và cụm mốc:

| Nội dung | Cả map, P10 đến P90 | Gần P50 | Giữa P50 | Xa P50 |
|---|---|---|---|---|
| Node và hòm | 135 đến 161 | 29 | 49 | 70 |
| Nhóm Driftlife | 51 đến 69 | 11 | 18 | 30 |
| Chunk có hazard | 21 đến 29 | 1 | 9 | 14 |

Quãng về từ ô xa nhất của khu Xa, bay qua các lỗ mở ở 6 u/s: tới Corridor 502 u, 84 giây. Tới Beacon gần nhất: P50 81 u, 13 giây, P90 163 u, 27 giây, chưa tính 5 giây giữ phím.

Vật liệu bắt buộc ở khu Gần và Giữa (D-C1-16), chỉ tính SLV-101, SLV-102, SLV-104, gồm 6 SLV-101 của Ember Mooring và các cụm mốc ở hai khu. Số node mỗi chuyến: ít nhất 41, P10 47, P50 55.

| Vật liệu | Cần cho Khoang neo | Cần cho Xưởng | Có mỗi chuyến, P10 | P50 |
|---|---|---|---|---|
| RES-101 | 14 | 14 | 33 | 41 |
| RES-102 | 6 | 4 | 24 | 36 |
| RES-103 | 0 | 7 | 30 | 40 |
| RES-104 | 1 | 2 | 7 | 11 |

Tỷ lệ map đủ mọi loại vật liệu trong một chuyến, rồi trong hai chuyến liền: Khoang neo 100% và 100%, Xưởng 100% và 100%.

Người tham tới mức nào thì hỏng (hồ sơ trung bình, đủ dụng cụ, luôn đổi đồ rẻ lấy đồ quý). Mỗi ô ghi bay gần rồi nhắm xa:

| Oxy chừa lại khi quay về | Sai số ước lượng đường về | Phút P50 | Thất bại |
|---|---|---|---|
| 20 | 25% | 5,0 và 4,7 | 1% và 25% |
| 8 | 25% | 5,2 và 4,9 | 4% và 46% |
| 0 | 25% | 5,3 và 5,1 | 14% và 66% |
| 0 | 40% | 5,3 và 5,1 | 19% và 67% |
| -10 | 40% | 5,5 và 5,2 | 71% và 91% |

## 6. Một phiên Giờ giao thương

Menu thử: 6 quặng, 6 nước, 6 Driftmoth, 6 Skitter Ray. Hai người nạp 8 mỗi loại.

| Hồ sơ | Người | Giai đoạn | Đơn nhận | Đơn giao | Giao trên đơn nhận | Tàu bỏ đi | Máy chạy | Người rảnh | Hàng, tip, dịch vụ (Tally) | Tổng | RP |
|---|---|---|---|---|---|---|---|---|---|---|---|
| moi_can_than | 1 | 1 | 20,6 | 20,2 | 98% | 4,5 | 72% | 29% | 1109, 109, 0 | 1218 | 41,0 |
| tb_can_than | 1 | 1 | 21,6 | 21,6 | 100% | 3,4 | 76% | 44% | 1191, 130, 0 | 1321 | 46,3 |
| moi_can_than | 1 | 2 | 17,4 | 17,3 | 99% | 7,6 | 61% | 23% | 944, 100, 76 | 1121 | 40,4 |
| tb_can_than | 1 | 2 | 19,4 | 19,4 | 100% | 5,7 | 68% | 31% | 1063, 126, 126 | 1315 | 49,8 |
| gioi_can_bang | 1 | 2 | 21,0 | 21,0 | 100% | 4,0 | 74% | 42% | 1162, 141, 165 | 1469 | 56,1 |
| tb_can_than | 2 | 2 | 23,0 | 23,0 | 100% | 11,0 | 81% | 57% | 1256, 145, 181 | 1582 | 59,5 |

Thay một họ trong menu (hồ sơ trung bình, một người, mỗi họ 6 suất, 3 sao): Skitter Ray, Sting Krill, đồ Trái Đất và họ thứ tư dưới đây.

| Họ thứ tư | Đơn giao | Đơn hỏng | Tổng Tally | RP |
|---|---|---|---|---|
| Quặng | 18,1 | 0,2 | 1476 | 44,2 |
| Driftmoth | 18,6 | 0,2 | 1514 | 46,0 |
| Arc Eel, 3 suất | 16,0 | 1,3 | 1786 | 34,9 |
| Arc Eel, 6 suất | 15,5 | 1,7 | 1897 | 32,2 |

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

| Hồ sơ | Chiến lược | Phút P10 | P50 | P90 | Ngày P50 | Chuyến P50 | Phiên bán P50 | Tally mỗi phiên | Phần bay | Chuyến hỏng | Xong | Lượt thiếu vật liệu |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| tb_can_than | Chỉ van | 92 | 98 | 107 | 8 | 12 | 2 | 1375 | 49% | 0% | 100% | 0 |
| tb_can_than | Tether 2, rồi van | 92 | 99 | 110 | 8 | 12 | 2 | 1376 | 49% | 0% | 100% | 0 |
| tb_can_than | Oxy, rồi van | 101 | 114 | 126 | 8 | 13 | 3 | 1354 | 50% | 0% | 100% | 0 |
| tb_can_than | Oxy, Cargo, rồi van | 113 | 121 | 140 | 9 | 14 | 3 | 1364 | 51% | 0% | 100% | 0 |
| tb_can_than | Van, rồi Oxy, Cargo, Thruster | 129 | 136 | 144 | 10 | 16 | 4 | 1339 | 50% | 0% | 100% | 0 |
| tb_can_than | Mua hết | 174 | 182 | 195 | 12 | 20 | 6 | 1359 | 52% | 0% | 100% | 0 |
| moi_can_than | Chỉ van | 103 | 113 | 132 | 8 | 13 | 2 | 1207 | 47% | 1% | 100% | 0 |
| moi_can_than | Oxy, rồi van | 124 | 135 | 155 | 9 | 15 | 3 | 1171 | 48% | 1% | 100% | 0 |
| tb_tham | Oxy, rồi van | 113 | 129 | 143 | 9 | 14 | 3 | 1368 | 55% | 5% | 100% | 0 |
| gioi_can_bang | Oxy, rồi van | 85 | 94 | 106 | 8 | 12 | 2 | 1455 | 52% | 0% | 100% | 0 |
| gioi_can_bang | Chỉ van | 80 | 86 | 94 | 7 | 11 | 2 | 1470 | 52% | 0% | 100% | 0 |

Mốc của hồ sơ trung bình, mua Oxy trước (phút, P50): neo 16, ingrid 23, xuong 36, linh 43, cang 54, huongDan 61, boss 70, van 110. Chuyến trước tutorial P50 8. RP cuối chương P50 137.
