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
| moi_can_than | Đầu game | 4,1 | 3,5 đến 4,4 | 25,5 | 23% | 0% | 9,0 | 751 | 0% | 78%, 22%, 0% |
| tb_can_than | Đầu game | 4,1 | 3,6 đến 4,8 | 28,4 | 68% | 0% | 10,0 | 848 | 0% | 62%, 39%, 0% |
| tb_can_than | Đủ dụng cụ | 4,1 | 3,4 đến 4,7 | 29,0 | 79% | 0% | 9,0 | 845 | 0% | 67%, 34%, 0% |
| tb_can_bang | Đủ dụng cụ | 4,2 | 3,4 đến 4,9 | 29,5 | 90% | 0% | 9,1 | 857 | 0% | 63%, 38%, 0% |
| gioi_can_bang | Đủ dụng cụ | 3,8 | 3,0 đến 4,7 | 29,8 | 99% | 0% | 9,2 | 879 | 0% | 55%, 45%, 0% |
| tb_tham | Đủ dụng cụ | 5,2 | 4,7 đến 6,1 | 28,4 | 44% | 3% | 10,1 | 857 | 0% | 43%, 57%, 0% |
| moi_can_than | Oxy 450 | 4,8 | 3,9 đến 6,0 | 29,7 | 96% | 0% | 9,1 | 855 | 0% | 63%, 37%, 0% |
| tb_can_than | Oxy 450 | 4,3 | 3,4 đến 5,4 | 29,8 | 99% | 0% | 9,2 | 868 | 0% | 57%, 43%, 0% |
| tb_can_than | Cargo 40 | 4,3 | 3,9 đến 5,1 | 33,1 | 10% | 0% | 10,6 | 974 | 0% | 66%, 35%, 0% |
| tb_can_than | Oxy 450 và Cargo 40 | 5,6 | 4,7 đến 6,6 | 39,4 | 89% | 0% | 12,4 | 1160 | 0% | 36%, 65%, 0% |
| tb_can_than | Tether cấp 2 | 4,0 | 3,3 đến 4,7 | 29,1 | 81% | 0% | 9,0 | 846 | 0% | 67%, 34%, 0% |

Nhắm xa:

| Hồ sơ | Trang bị | Phút P50 | P10 đến P90 | kg mang về | Đầy túi | Thất bại | Mẫu mỗi chuyến | Tally mang về | Về bằng Beacon | Khu xa nhất |
|---|---|---|---|---|---|---|---|---|---|---|
| moi_can_than | Đầu game | 3,9 | 3,4 đến 4,5 | 14,6 | 0% | 0% | 5,0 | 456 | 7% | 0%, 98%, 3% |
| tb_can_than | Đầu game | 4,1 | 3,6 đến 4,9 | 16,8 | 1% | 0% | 6,0 | 547 | 22% | 0%, 84%, 16% |
| tb_can_than | Đủ dụng cụ | 4,1 | 3,6 đến 4,8 | 18,3 | 0% | 0% | 5,6 | 565 | 22% | 0%, 86%, 14% |
| tb_can_bang | Đủ dụng cụ | 4,4 | 3,9 đến 5,2 | 19,3 | 4% | 5% | 5,8 | 568 | 32% | 0%, 72%, 28% |
| gioi_can_bang | Đủ dụng cụ | 4,6 | 4,1 đến 5,4 | 23,7 | 24% | 9% | 7,6 | 713 | 48% | 0%, 20%, 81% |
| tb_tham | Đủ dụng cụ | 4,9 | 4,2 đến 5,7 | 21,2 | 5% | 43% | 6,4 | 401 | 52% | 0%, 44%, 56% |
| moi_can_than | Oxy 450 | 5,6 | 4,8 đến 6,5 | 19,9 | 6% | 4% | 6,1 | 591 | 40% | 0%, 40%, 61% |
| tb_can_than | Oxy 450 | 5,6 | 4,9 đến 6,5 | 25,6 | 41% | 2% | 8,4 | 822 | 52% | 0%, 2%, 98% |
| tb_can_than | Cargo 40 | 4,1 | 3,6 đến 4,8 | 19,4 | 0% | 0% | 5,9 | 599 | 19% | 0%, 89%, 11% |
| tb_can_than | Oxy 450 và Cargo 40 | 5,8 | 5,1 đến 6,7 | 28,1 | 9% | 4% | 9,1 | 880 | 52% | 0%, 7%, 93% |
| tb_can_than | Tether cấp 2 | 4,0 | 3,5 đến 4,7 | 20,2 | 3% | 2% | 5,5 | 599 | 21% | 0%, 86%, 14% |

Quãng bay trống: số giây bay liền mà trong tầm nhìn không có điểm khai thác dùng được, Driftlife, hazard, cụm mốc, Cinder hay Beacon. Tầm 9 u gần bằng khung hình ở mức camera Zmin, tầm 20 u là tầm người chơi trong sim chọn mục tiêu. Không so thẳng với mốc 8 giây: mốc đó đo trên map ghép thật bằng tools/kiem-greybox.mjs, lý do ở map.md mục 8.

| Hồ sơ | Cách bay | Phút P50 | P50, tầm 9 u | P90, tầm 9 u | P90 lúc đi, tầm 9 u | P90, tầm 20 u | Quãng dài nhất mỗi chuyến P50, tầm 9 u |
|---|---|---|---|---|---|---|---|
| tb_can_than, đầu game | Bay gần | 4,1 | 8,0 | 29,6 | 34,0 | 17,5 | 33,7 |
| tb_can_than, đầu game | Nhắm xa | 4,0 | 6,1 | 21,0 | 20,9 | 10,7 | 24,0 |
| tb_can_than, Oxy 450 | Bay gần | 4,2 | 7,2 | 29,4 | 30,9 | 16,0 | 32,2 |
| tb_can_than, Oxy 450 | Nhắm xa | 5,7 | 5,1 | 18,1 | 17,9 | 8,0 | 23,1 |

Nội dung mỗi map một người, gồm cả Ember Mooring và cụm mốc:

| Nội dung | Cả map, P10 đến P90 | Gần P50 | Giữa P50 | Xa P50 |
|---|---|---|---|---|
| Node và hòm | 135 đến 161 | 28 | 49 | 70 |
| Nhóm Driftlife | 81 đến 99 | 17 | 28 | 45 |
| Chunk có hazard | 20 đến 30 | 1 | 9 | 14 |

Quãng về từ ô xa nhất của khu Xa, bay qua các lỗ mở ở 6 u/s: tới Corridor 502 u, 84 giây. Tới Beacon gần nhất: P50 84 u, 14 giây, P90 166 u, 28 giây, chưa tính 5 giây giữ phím.

Vật liệu bắt buộc ở khu Gần và Giữa (D-C1-16), chỉ tính SLV-101, SLV-102, SLV-104, gồm 6 SLV-101 của Ember Mooring và các cụm mốc ở hai khu. Số node mỗi chuyến: ít nhất 41, P10 48, P50 55.

| Vật liệu | Cần cho Khoang neo | Cần cho Xưởng | Có mỗi chuyến, P10 | P50 |
|---|---|---|---|---|
| RES-101 | 6 | 8 | 31 | 41 |
| RES-102 | 4 | 8 | 27 | 36 |
| RES-103 | 0 | 7 | 30 | 40 |
| RES-104 | 1 | 2 | 7 | 11 |

Tỷ lệ map đủ mọi loại vật liệu trong một chuyến, rồi trong hai chuyến liền: Khoang neo 100% và 100%, Xưởng 100% và 100%.

Người tham tới mức nào thì hỏng (hồ sơ trung bình, đủ dụng cụ, luôn đổi đồ rẻ lấy đồ quý). Mỗi ô ghi bay gần rồi nhắm xa:

| Oxy chừa lại khi quay về | Sai số ước lượng đường về | Phút P50 | Thất bại |
|---|---|---|---|
| 20 | 25% | 5,0 và 4,7 | 1% và 19% |
| 8 | 25% | 5,2 và 4,9 | 3% và 43% |
| 0 | 25% | 5,3 và 5,0 | 17% và 66% |
| 0 | 40% | 5,3 và 5,0 | 21% và 59% |
| -10 | 40% | 5,5 và 5,1 | 67% và 90% |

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
| tb_can_than | Chỉ van | 84 | 93 | 103 | 7 | 11 | 2 | 1363 | 47% | 6% | 100% | 0 | 2 | 3 | 92 | 1% | 4,3 |
| tb_can_than | Tether 2, rồi van | 89 | 96 | 107 | 7 | 12 | 2 | 1354 | 47% | 6% | 100% | 0 | 2 | 3 | 94 | 2% | 4,3 |
| tb_can_than | Oxy, rồi van | 99 | 112 | 126 | 8 | 13 | 3 | 1342 | 47% | 5% | 100% | 0 | 2 | 3 | 110 | 16% | 4,3 |
| tb_can_than | Oxy, Cargo, rồi van | 111 | 117 | 133 | 8 | 13 | 3 | 1352 | 47% | 5% | 100% | 0 | 2 | 3 | 114 | 38% | 4,3 |
| tb_can_than | Van, rồi Oxy, Cargo, Thruster | 120 | 131 | 143 | 9 | 15 | 4 | 1350 | 47% | 5% | 100% | 0 | 2 | 3 | 130 | 90% | 4,3 |
| tb_can_than | Bốn dụng cụ, rồi van | 96 | 106 | 116 | 8 | 13 | 3 | 1328 | 47% | 5% | 100% | 0 | 2 | 3 | 102 | 6% | 4,3 |
| tb_can_than | Bốn dụng cụ, Oxy, rồi van | 109 | 115 | 131 | 8 | 13 | 3 | 1324 | 46% | 5% | 100% | 0 | 2 | 3 | 113 | 27% | 4,3 |
| tb_can_than | Mua hết | 173 | 186 | 206 | 12 | 21 | 7 | 1370 | 49% | 4% | 100% | 0 | 2 | 3 | 181 | 100% | 4,3 |
| moi_can_than | Chỉ van | 110 | 123 | 142 | 8 | 14 | 2 | 1191 | 47% | 22% | 100% | 0 | 4 | 6 | 107 | 60% | 4,9 |
| moi_can_than | Oxy, rồi van | 130 | 147 | 172 | 9 | 16 | 4 | 1096 | 45% | 19% | 100% | 0 | 4 | 6 | 128 | 100% | 4,9 |
| moi_can_than | Rifle, rồi van | 110 | 126 | 151 | 8 | 14 | 3 | 1127 | 46% | 16% | 100% | 0 | 3 | 6 | 112 | 66% | 4,9 |
| tb_tham | Oxy, rồi van | 108 | 122 | 137 | 8 | 13 | 3 | 1341 | 52% | 9% | 100% | 0 | 2 | 3 | 122 | 61% | 4,3 |
| gioi_can_bang | Oxy, rồi van | 82 | 88 | 101 | 7 | 12 | 3 | 1468 | 49% | 0% | 100% | 0 | 1 | 1 | 88 | 0% | 3,9 |
| gioi_can_bang | Chỉ van | 69 | 80 | 84 | 7 | 11 | 2 | 1468 | 49% | 0% | 100% | 0 | 1 | 1 | 80 | 0% | 3,9 |

Mốc theo phút, P50, mua Oxy trước (người mới: chỉ van). Mở đầu theo GD-166: chuyến đầu có đồ bảo đảm ở FirstTripNode.csv, tối đó giao đơn đầu, các tối sau bán tạm.

| Hồ sơ | sửa neo | xong đơn đầu | cứu Ingrid | Xưởng | cứu Linh | đủ ba dock | hạ boss | mua van | Sửa neo sau đúng một chuyến | Đơn đầu P90 | Tối bán tạm | Tally bán tạm | Đoạn dài nhất chỉ thiếu tiền, P50 và P90 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| moi_can_than | 11 | 14 | 22 | 39 | 50 | 69 | 109 | 101 | 100% | 14,1 | 2 | 205 | 0 và 0 |
| tb_can_than | 9 | 11 | 18 | 32 | 41 | 55 | 76 | 107 | 100% | 10,8 | 2 | 205 | 7 và 17 |
| tb_can_than, thêm Cargo | 9 | 11 | 18 | 32 | 41 | 55 | 76 | 113 | 100% | 10,8 | 2 | 205 | 13 và 20 |
| gioi_can_bang | 7 | 9 | 15 | 27 | 35 | 46 | 55 | 85 | 100% | 8,8 | 2 | 205 | 10 và 15 |

Đoạn chỉ thiếu tiền: đã hạ boss, đủ vật liệu cho mọi thứ còn muốn, chỉ chờ Tally. Sim không chạy Night Expedition.
