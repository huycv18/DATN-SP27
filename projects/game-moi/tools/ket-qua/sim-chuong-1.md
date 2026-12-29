# Kết quả sim cân bằng chương 1

Chạy bằng `sim/chuong-1.mjs`, 400 lần mỗi dòng, seed 2212. Số đọc từ `config/chuong-1/`. Đây là phép tính trên mô hình, không phải playtest.

## 1. Kiểm tĩnh

Không lỗi (ID, enum, tham chiếu, kg, bắt được và tới được 3 sao, vật liệu trước dụng cụ, mua rồi bán lại, ngưỡng nhiệt, tầm và đạn Plasma Rifle).

## 2. Nhu cầu vật liệu bắt buộc

| Việc | kg thô | Vật liệu thô |
|---|---|---|
| Khoang neo | 4,9 | 6 RES-101, 4 RES-102, 1 RES-104 |
| Xưởng | 16,2 | 8 RES-101, 7 RES-103, 2 RES-104, 8 RES-102 |
| Bộ kích nguồn | 7,0 | 8 RES-101, 6 RES-102, 2 RES-104 |
| Khoang liên lạc | 12,1 | 3 RES-104, 8 RES-103, 4 RES-102 |
| Cảng | 18,2 | 8 RES-101, 8 RES-103, 10 RES-102, 2 RES-104 |
| Động cơ giai đoạn 1 | 31,2 | 24 RES-101, 16 RES-103 |
| Tổng | 89,6 | 54 RES-101, 32 RES-102, 10 RES-104, 39 RES-103 |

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

Trận lấy từ `sim/scrapmaw.mjs` (GD-148), số từng trận ở `tools/ket-qua/sim-scrapmaw.md`. Mục 7 gọi đúng hàm đó cho từng lần thử.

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
| Lõi Scrapmaw | undefined | NaN phát, NaN giây | NaN phát, NaN giây | NaN phát, NaN giây |

Lõi lộ, trừ 0,4 giây kịp ngắm, mọi phát đều trúng:

| Súng | Sát thương mỗi cửa sổ 5,0 giây | So với Tether | Số cửa sổ để vỡ lõi, tối đa một nấc mỗi lần |
|---|---|---|---|
| Tether cấp 1 | 18 | 1,0 lần | 4 |
| Rifle cấp 1 | 64 | 3,6 lần | 4 |
| Rifle cấp 2 | 80 | 4,4 lần | 4 |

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
| moi_can_than | Đầu game | 4,1 | 3,7 đến 5,0 | 22,8 | 9% | 0% | 5,1 | 580 | 0% | 59%, 41%, 0% |
| tb_can_than | Đầu game | 4,3 | 3,8 đến 5,2 | 26,6 | 38% | 0% | 6,1 | 698 | 1% | 42%, 58%, 0% |
| tb_can_than | Đủ dụng cụ | 4,2 | 3,7 đến 5,0 | 27,8 | 56% | 0% | 5,3 | 711 | 0% | 47%, 53%, 0% |
| tb_can_bang | Đủ dụng cụ | 4,5 | 3,8 đến 5,2 | 28,8 | 74% | 0% | 5,5 | 740 | 0% | 42%, 58%, 0% |
| gioi_can_bang | Đủ dụng cụ | 4,2 | 3,4 đến 4,9 | 29,7 | 95% | 0% | 5,7 | 769 | 0% | 39%, 62%, 0% |
| tb_tham | Đủ dụng cụ | 5,2 | 4,7 đến 6,1 | 28,1 | 33% | 8% | 6,0 | 697 | 0% | 30%, 70%, 0% |
| moi_can_than | Oxy 450 | 5,5 | 4,3 đến 6,2 | 29,3 | 86% | 0% | 5,5 | 745 | 0% | 40%, 61%, 0% |
| tb_can_than | Oxy 450 | 4,8 | 3,8 đến 6,0 | 29,8 | 99% | 0% | 5,7 | 767 | 1% | 34%, 67%, 0% |
| tb_can_than | Cargo 40 | 4,3 | 3,9 đến 5,2 | 30,0 | 4% | 0% | 5,8 | 769 | 0% | 46%, 55%, 0% |
| tb_can_than | Oxy 450 và Cargo 40 | 6,0 | 5,1 đến 6,8 | 38,4 | 68% | 0% | 7,7 | 1007 | 0% | 23%, 77%, 0% |
| tb_can_than | Tether cấp 2 | 4,2 | 3,7 đến 4,9 | 27,9 | 56% | 0% | 5,3 | 713 | 0% | 47%, 53%, 0% |

Nhắm xa:

| Hồ sơ | Trang bị | Phút P50 | P10 đến P90 | kg mang về | Đầy túi | Thất bại | Mẫu mỗi chuyến | Tally mang về | Về bằng Beacon | Khu xa nhất |
|---|---|---|---|---|---|---|---|---|---|---|
| moi_can_than | Đầu game | 3,9 | 3,4 đến 4,6 | 13,7 | 0% | 0% | 4,4 | 425 | 7% | 0%, 97%, 3% |
| tb_can_than | Đầu game | 4,1 | 3,6 đến 4,9 | 15,7 | 0% | 1% | 5,1 | 498 | 21% | 0%, 83%, 18% |
| tb_can_than | Đủ dụng cụ | 4,1 | 3,6 đến 4,9 | 17,2 | 1% | 1% | 4,6 | 510 | 16% | 0%, 87%, 14% |
| tb_can_bang | Đủ dụng cụ | 4,5 | 3,9 đến 5,3 | 18,7 | 4% | 6% | 5,2 | 537 | 27% | 0%, 68%, 32% |
| gioi_can_bang | Đủ dụng cụ | 4,7 | 4,1 đến 5,5 | 23,5 | 24% | 6% | 7,1 | 723 | 48% | 0%, 20%, 81% |
| tb_tham | Đủ dụng cụ | 4,9 | 4,3 đến 5,8 | 21,5 | 3% | 46% | 6,1 | 383 | 54% | 0%, 40%, 60% |
| moi_can_than | Oxy 450 | 5,6 | 4,8 đến 6,6 | 20,0 | 6% | 3% | 5,8 | 598 | 41% | 0%, 36%, 64% |
| tb_can_than | Oxy 450 | 5,7 | 5,0 đến 6,6 | 25,7 | 40% | 1% | 8,0 | 819 | 51% | 0%, 2%, 98% |
| tb_can_than | Cargo 40 | 4,1 | 3,6 đến 4,8 | 18,2 | 0% | 0% | 5,0 | 548 | 14% | 0%, 90%, 11% |
| tb_can_than | Oxy 450 và Cargo 40 | 5,8 | 5,1 đến 6,7 | 27,9 | 7% | 1% | 8,7 | 893 | 49% | 0%, 5%, 95% |
| tb_can_than | Tether cấp 2 | 4,0 | 3,5 đến 4,7 | 19,4 | 4% | 1% | 4,6 | 562 | 16% | 0%, 87%, 13% |

Quãng bay trống: số giây bay liền mà trong tầm nhìn không có điểm khai thác dùng được, Driftlife, hazard, cụm mốc, Cinder hay Beacon. Tầm 9 u gần bằng khung hình ở mức camera Zmin, tầm 20 u là tầm người chơi trong sim chọn mục tiêu. Không so thẳng với mốc 8 giây: mốc đó đo trên map ghép thật bằng tools/kiem-greybox.mjs, lý do ở map.md mục 8.

| Hồ sơ | Cách bay | Phút P50 | P50, tầm 9 u | P90, tầm 9 u | P90 lúc đi, tầm 9 u | P90, tầm 20 u | Quãng dài nhất mỗi chuyến P50, tầm 9 u |
|---|---|---|---|---|---|---|---|
| tb_can_than, đầu game | Bay gần | 4,3 | 9,6 | 43,7 | 49,0 | 21,8 | 49,0 |
| tb_can_than, đầu game | Nhắm xa | 4,1 | 6,3 | 22,6 | 22,5 | 10,7 | 28,2 |
| tb_can_than, Oxy 450 | Bay gần | 4,8 | 9,2 | 35,9 | 38,3 | 19,2 | 42,0 |
| tb_can_than, Oxy 450 | Nhắm xa | 5,6 | 5,7 | 18,8 | 18,3 | 9,1 | 25,4 |

Nội dung mỗi map một người, gồm cả Ember Mooring và cụm mốc:

| Nội dung | Cả map, P10 đến P90 | Gần P50 | Giữa P50 | Xa P50 |
|---|---|---|---|---|
| Node và hòm | 135 đến 161 | 28 | 49 | 70 |
| Nhóm Driftlife | 71 đến 89 | 7 | 28 | 45 |
| Chunk có hazard | 20 đến 30 | 1 | 9 | 14 |

Quãng về từ ô xa nhất của khu Xa, bay qua các lỗ mở ở 6 u/s: tới Corridor 502 u, 84 giây. Tới Beacon gần nhất: P50 81 u, 13 giây, P90 163 u, 27 giây, chưa tính 5 giây giữ phím.

Vật liệu bắt buộc ở khu Gần và Giữa (D-C1-16), chỉ tính SLV-101, SLV-102, SLV-104, gồm 6 SLV-101 của Ember Mooring và các cụm mốc ở hai khu. Số node mỗi chuyến: ít nhất 41, P10 48, P50 55.

| Vật liệu | Cần cho Khoang neo | Cần cho Xưởng | Có mỗi chuyến, P10 | P50 |
|---|---|---|---|---|
| RES-101 | 6 | 8 | 32 | 42 |
| RES-102 | 4 | 8 | 25 | 36 |
| RES-103 | 0 | 7 | 30 | 40 |
| RES-104 | 1 | 2 | 7 | 11 |

Tỷ lệ map đủ mọi loại vật liệu trong một chuyến, rồi trong hai chuyến liền: Khoang neo 100% và 100%, Xưởng 100% và 100%.

Người tham tới mức nào thì hỏng (hồ sơ trung bình, đủ dụng cụ, luôn đổi đồ rẻ lấy đồ quý). Mỗi ô ghi bay gần rồi nhắm xa:

| Oxy chừa lại khi quay về | Sai số ước lượng đường về | Phút P50 | Thất bại |
|---|---|---|---|
| 20 | 25% | 5,0 và 4,7 | 1% và 20% |
| 8 | 25% | 5,2 và 4,9 | 8% và 46% |
| 0 | 25% | 5,3 và 5,0 | 22% và 65% |
| 0 | 40% | 5,3 và 5,0 | 26% và 61% |
| -10 | 40% | 5,5 và 5,2 | 71% và 90% |

## 6. Một phiên Giờ giao thương

Menu thử: 6 quặng, 6 nước, 6 Driftmoth, 6 Skitter Ray. Hai người nạp 8 mỗi loại.

| Hồ sơ | Người | Giai đoạn | Đơn nhận | Đơn giao | Giao trên đơn nhận | Tàu bỏ đi | Máy chạy | Người rảnh | Hàng, tip, dịch vụ (Tally) | Tổng | RP |
|---|---|---|---|---|---|---|---|---|---|---|---|
| moi_can_than | 1 | 1 | 20,6 | 20,2 | 98% | 4,4 | 72% | 29% | 1114, 109, 0 | 1223 | 41,0 |
| tb_can_than | 1 | 1 | 21,6 | 21,6 | 100% | 3,4 | 76% | 44% | 1196, 130, 0 | 1326 | 46,4 |
| moi_can_than | 1 | 2 | 17,5 | 17,2 | 99% | 7,6 | 61% | 23% | 943, 101, 77 | 1121 | 40,1 |
| tb_can_than | 1 | 2 | 19,5 | 19,5 | 100% | 5,5 | 68% | 30% | 1071, 126, 125 | 1323 | 50,0 |
| gioi_can_bang | 1 | 2 | 21,0 | 21,0 | 100% | 4,0 | 74% | 42% | 1164, 141, 166 | 1471 | 56,1 |
| tb_can_than | 2 | 2 | 23,1 | 23,1 | 100% | 10,9 | 81% | 56% | 1257, 145, 185 | 1588 | 59,9 |

Thay một họ trong menu (hồ sơ trung bình, một người, mỗi họ 6 suất, 3 sao): Skitter Ray, Sting Krill, đồ Trái Đất và họ thứ tư dưới đây.

| Họ thứ tư | Đơn giao | Đơn hỏng | Tổng Tally | RP |
|---|---|---|---|---|
| Quặng | 18,2 | 0,2 | 1481 | 44,5 |
| Driftmoth | 18,6 | 0,2 | 1517 | 46,1 |
| Arc Eel, 3 suất | 16,0 | 1,4 | 1792 | 34,5 |
| Arc Eel, 6 suất | 15,6 | 1,8 | 1913 | 32,2 |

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

| Hồ sơ | Chiến lược | Phút P10 | P50 | P90 | Ngày P50 | Chuyến P50 | Phiên bán P50 | Tally mỗi phiên | Phần bay | Chuyến hỏng | Xong | Lượt thiếu vật liệu | Lần đánh boss P50 | P90 | P50 nếu thắng ngay | Lượt quá 120 phút | Phút mỗi lần thua P50 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| tb_can_than | Chỉ van | 82 | 94 | 104 | 7 | 11 | 2 | 1168 | 46% | 9% | 100% | 0 | 2 | 4 | 88 | 1% | 4,3 |
| tb_can_than | Tether 2, rồi van | 88 | 99 | 110 | 7 | 11 | 2 | 1151 | 46% | 9% | 100% | 0 | 2 | 4 | 96 | 3% | 4,4 |
| tb_can_than | Oxy, rồi van | 101 | 114 | 126 | 8 | 13 | 3 | 1162 | 47% | 8% | 100% | 0 | 2 | 4 | 105 | 17% | 4,4 |
| tb_can_than | Oxy, Cargo, rồi van | 116 | 125 | 139 | 8 | 14 | 4 | 1189 | 48% | 8% | 100% | 0 | 2 | 4 | 122 | 73% | 4,4 |
| tb_can_than | Van, rồi Oxy, Cargo, Thruster | 123 | 135 | 149 | 9 | 15 | 4 | 1189 | 48% | 7% | 100% | 0 | 2 | 4 | 131 | 96% | 4,4 |
| tb_can_than | Bốn dụng cụ, rồi van | 99 | 110 | 120 | 8 | 13 | 3 | 1129 | 46% | 8% | 100% | 0 | 2 | 4 | 102 | 10% | 4,4 |
| tb_can_than | Bốn dụng cụ, Oxy, rồi van | 114 | 121 | 135 | 8 | 13 | 4 | 1140 | 47% | 7% | 100% | 0 | 2 | 4 | 120 | 59% | 4,3 |
| tb_can_than | Mua hết | 183 | 196 | 212 | 12 | 21 | 7 | 1267 | 50% | 5% | 100% | 0 | 2 | 4 | 190 | 100% | 4,4 |
| moi_can_than | Chỉ van | 110 | 128 | 148 | 8 | 15 | 2 | 980 | 47% | 27% | 100% | 0 | 5 | 9 | 107 | 69% | 5,0 |
| moi_can_than | Oxy, rồi van | 134 | 154 | 179 | 10 | 17 | 4 | 957 | 47% | 23% | 100% | 0 | 5 | 9 | 130 | 100% | 5,0 |
| moi_can_than | Rifle, rồi van | 109 | 126 | 150 | 8 | 13 | 3 | 980 | 45% | 18% | 100% | 0 | 3 | 8 | 111 | 73% | 5,0 |
| tb_tham | Oxy, rồi van | 108 | 123 | 140 | 8 | 13 | 3 | 1163 | 52% | 14% | 100% | 0 | 2 | 4 | 120 | 62% | 4,3 |
| gioi_can_bang | Oxy, rồi van | 87 | 91 | 103 | 7 | 11 | 3 | 1352 | 50% | 1% | 100% | 0 | 1 | 2 | 91 | 0% | 3,7 |
| gioi_can_bang | Chỉ van | 71 | 74 | 85 | 6 | 9 | 2 | 1360 | 48% | 1% | 100% | 0 | 1 | 2 | 74 | 0% | 3,7 |

Mốc theo phút, P50, mua Oxy trước (người mới: chỉ van). Mở đầu theo GD-166: chuyến đầu có đồ bảo đảm ở FirstTripNode.csv, tối đó giao đơn đầu, các tối sau bán tạm.

| Hồ sơ | sửa neo | xong đơn đầu | cứu Ingrid | Xưởng | cứu Linh | đủ ba dock | hạ boss | mua van | Sửa neo sau đúng một chuyến | Đơn đầu P90 | Tối bán tạm | Tally bán tạm | Đoạn dài nhất chỉ thiếu tiền, P50 và P90 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| moi_can_than | 11 | 14 | 22 | 39 | 50 | 66 | 111 | 105 | 100% | 14,1 | 2 | 205 | 0 và 13 |
| tb_can_than | 9 | 11 | 18 | 33 | 42 | 50 | 73 | 109 | 100% | 10,8 | 2 | 164 | 13 và 19 |
| tb_can_than, thêm Cargo | 9 | 11 | 18 | 33 | 42 | 50 | 73 | 120 | 100% | 10,8 | 2 | 164 | 14 và 34 |
| gioi_can_bang | 7 | 9 | 15 | 28 | 35 | 43 | 58 | 87 | 100% | 8,8 | 2 | 164 | 12 và 17 |

Đoạn chỉ thiếu tiền: đã hạ boss, đủ vật liệu cho mọi thứ còn muốn, chỉ chờ Tally. Sim không chạy Night Expedition.

Một map cho cả ngày (GD-176): chuyến chiều bay trên phần chuyến sáng để lại. Chỉ tính chuyến Vành đai ngoài từ sau khi sửa neo. Ngày cạn là buổi chiều mà khu Gần và Giữa không còn đủ đồ cần cho việc đang làm, tính theo kỳ vọng rơi.

| Hồ sơ | Buổi | Phút P50 | kg P50 | Tally mang về, trung bình | Thua chuyến | Chỉ tới Gần, tới Giữa, tới Xa | Lượt chơi có ngày cạn |
|---|---|---|---|---|---|---|---|
| moi_can_than | Sáng | 4,5 | 24,5 | 617 | 0,0% | 49%, 51%, 0% |  |
| moi_can_than | Chiều | 4,2 | 21,7 | 576 | 0,0% | 42%, 58%, 0% | 0,0% |
| tb_can_than | Sáng | 4,6 | 28,9 | 717 | 0,0% | 33%, 67%, 0% |  |
| tb_can_than | Chiều | 4,4 | 26,2 | 688 | 0,0% | 27%, 73%, 0% | 0,0% |
| tb_can_than, Oxy và Cargo | Sáng | 4,8 | 29,6 | 772 | 0,0% | 32%, 68%, 0% |  |
| tb_can_than, Oxy và Cargo | Chiều | 4,8 | 28,9 | 791 | 0,0% | 19%, 81%, 0% | 1,0% |
| tb_tham, Oxy | Sáng | 5,7 | 28,7 | 706 | 8,3% | 19%, 81%, 0% |  |
| tb_tham, Oxy | Chiều | 5,7 | 28,6 | 708 | 12,7% | 11%, 88%, 0% | 16,0% |
| gioi_can_bang | Sáng | 4,7 | 29,8 | 782 | 0,0% | 24%, 76%, 0% |  |
| gioi_can_bang | Chiều | 4,7 | 29,7 | 815 | 0,0% | 17%, 83%, 0% | 0,5% |
