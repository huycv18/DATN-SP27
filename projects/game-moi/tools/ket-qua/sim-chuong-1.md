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
| moi_can_than | Đầu game | 4,1 | 3,6 đến 4,4 | 25,6 | 22% | 0% | 8,8 | 752 | 0% | 79%, 21%, 0% |
| tb_can_than | Đầu game | 4,1 | 3,6 đến 4,9 | 28,5 | 70% | 0% | 9,8 | 848 | 0% | 58%, 42%, 0% |
| tb_can_than | Đủ dụng cụ | 4,1 | 3,4 đến 4,7 | 28,9 | 76% | 0% | 8,7 | 839 | 0% | 66%, 35%, 0% |
| tb_can_bang | Đủ dụng cụ | 4,2 | 3,5 đến 4,8 | 29,4 | 90% | 0% | 8,8 | 852 | 0% | 62%, 38%, 0% |
| gioi_can_bang | Đủ dụng cụ | 3,8 | 2,9 đến 4,6 | 29,8 | 99% | 0% | 9,1 | 872 | 0% | 59%, 42%, 0% |
| tb_tham | Đủ dụng cụ | 5,2 | 4,6 đến 6,2 | 28,5 | 46% | 5% | 9,9 | 843 | 0% | 43%, 57%, 0% |
| moi_can_than | Oxy 450 | 4,9 | 4,0 đến 6,1 | 29,7 | 96% | 0% | 8,9 | 853 | 0% | 61%, 40%, 0% |
| tb_can_than | Oxy 450 | 4,3 | 3,5 đến 5,4 | 29,8 | 99% | 0% | 9,0 | 864 | 0% | 57%, 43%, 0% |
| tb_can_than | Cargo 40 | 4,3 | 3,9 đến 5,1 | 32,9 | 10% | 0% | 10,3 | 965 | 0% | 63%, 38%, 0% |
| tb_can_than | Oxy 450 và Cargo 40 | 5,6 | 4,8 đến 6,6 | 39,3 | 88% | 0% | 12,2 | 1156 | 1% | 33%, 68%, 0% |
| tb_can_than | Tether cấp 2 | 4,1 | 3,4 đến 4,6 | 29,0 | 77% | 0% | 8,7 | 841 | 0% | 65%, 36%, 0% |

Nhắm xa:

| Hồ sơ | Trang bị | Phút P50 | P10 đến P90 | kg mang về | Đầy túi | Thất bại | Mẫu mỗi chuyến | Tally mang về | Về bằng Beacon | Khu xa nhất |
|---|---|---|---|---|---|---|---|---|---|---|
| moi_can_than | Đầu game | 3,9 | 3,4 đến 4,5 | 14,5 | 0% | 0% | 5,1 | 460 | 7% | 0%, 99%, 2% |
| tb_can_than | Đầu game | 4,1 | 3,5 đến 4,9 | 17,0 | 1% | 0% | 6,2 | 558 | 19% | 0%, 84%, 16% |
| tb_can_than | Đủ dụng cụ | 4,0 | 3,5 đến 4,8 | 18,3 | 1% | 0% | 5,6 | 569 | 21% | 0%, 86%, 14% |
| tb_can_bang | Đủ dụng cụ | 4,4 | 3,9 đến 5,2 | 19,4 | 3% | 4% | 5,9 | 578 | 30% | 0%, 70%, 31% |
| gioi_can_bang | Đủ dụng cụ | 4,7 | 4,2 đến 5,4 | 23,8 | 24% | 9% | 7,3 | 712 | 51% | 0%, 19%, 81% |
| tb_tham | Đủ dụng cụ | 4,9 | 4,2 đến 5,8 | 21,5 | 4% | 44% | 6,5 | 404 | 52% | 0%, 46%, 55% |
| moi_can_than | Oxy 450 | 5,7 | 4,9 đến 6,5 | 20,2 | 7% | 2% | 6,2 | 609 | 40% | 0%, 40%, 60% |
| tb_can_than | Oxy 450 | 5,7 | 4,9 đến 6,5 | 25,8 | 40% | 2% | 8,3 | 827 | 55% | 0%, 2%, 99% |
| tb_can_than | Cargo 40 | 4,1 | 3,6 đến 4,8 | 19,7 | 0% | 0% | 6,0 | 608 | 20% | 0%, 89%, 11% |
| tb_can_than | Oxy 450 và Cargo 40 | 5,8 | 5,1 đến 6,7 | 28,1 | 10% | 3% | 9,0 | 891 | 54% | 0%, 6%, 94% |
| tb_can_than | Tether cấp 2 | 4,0 | 3,5 đến 4,6 | 20,0 | 2% | 1% | 5,5 | 602 | 21% | 0%, 86%, 14% |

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

Quãng về từ ô xa nhất của khu Xa, bay qua các lỗ mở ở 6 u/s: tới Corridor 502 u, 84 giây. Tới Beacon gần nhất: P50 84 u, 14 giây, P90 174 u, 29 giây, chưa tính 5 giây giữ phím.

Vật liệu bắt buộc ở khu Gần và Giữa (D-C1-16), chỉ tính SLV-101, SLV-102, SLV-104, gồm 6 SLV-101 của Ember Mooring và các cụm mốc ở hai khu. Số node mỗi chuyến: ít nhất 41, P10 48, P50 54.

| Vật liệu | Cần cho Khoang neo | Cần cho Xưởng | Có mỗi chuyến, P10 | P50 |
|---|---|---|---|---|
| RES-101 | 14 | 14 | 31 | 40 |
| RES-102 | 6 | 4 | 27 | 36 |
| RES-103 | 0 | 7 | 30 | 40 |
| RES-104 | 1 | 2 | 8 | 11 |

Tỷ lệ map đủ mọi loại vật liệu trong một chuyến, rồi trong hai chuyến liền: Khoang neo 100% và 100%, Xưởng 100% và 100%.

Người tham tới mức nào thì hỏng (hồ sơ trung bình, đủ dụng cụ, luôn đổi đồ rẻ lấy đồ quý). Mỗi ô ghi bay gần rồi nhắm xa:

| Oxy chừa lại khi quay về | Sai số ước lượng đường về | Phút P50 | Thất bại |
|---|---|---|---|
| 20 | 25% | 5,0 và 4,7 | 1% và 18% |
| 8 | 25% | 5,2 và 4,9 | 5% và 44% |
| 0 | 25% | 5,3 và 5,0 | 17% và 65% |
| 0 | 40% | 5,3 và 5,0 | 20% và 59% |
| -10 | 40% | 5,4 và 5,1 | 65% và 92% |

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

| Hồ sơ | Chiến lược | Phút P10 | P50 | P90 | Ngày P50 | Chuyến P50 | Phiên bán P50 | Tally mỗi phiên | Phần bay | Chuyến hỏng | Xong | Lượt thiếu vật liệu | Lần đánh boss P50 | P90 | P50 nếu thắng ngay | Lượt quá 120 phút | Phút mỗi lần thua P50 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| tb_can_than | Chỉ van | 92 | 99 | 115 | 8 | 12 | 2 | 1431 | 50% | 6% | 100% | 0 | 2 | 3 | 98 | 9% | 4,8 |
| tb_can_than | Tether 2, rồi van | 92 | 101 | 116 | 8 | 12 | 2 | 1423 | 50% | 6% | 100% | 0 | 2 | 3 | 99 | 9% | 4,8 |
| tb_can_than | Oxy, rồi van | 109 | 117 | 138 | 9 | 14 | 3 | 1407 | 50% | 5% | 100% | 0 | 2 | 3 | 115 | 42% | 4,8 |
| tb_can_than | Oxy, Cargo, rồi van | 113 | 123 | 144 | 9 | 15 | 3 | 1413 | 50% | 5% | 100% | 0 | 2 | 3 | 120 | 60% | 4,8 |
| tb_can_than | Van, rồi Oxy, Cargo, Thruster | 129 | 135 | 153 | 10 | 16 | 4 | 1402 | 50% | 5% | 100% | 0 | 2 | 3 | 136 | 100% | 4,8 |
| tb_can_than | Bốn dụng cụ, rồi van | 100 | 111 | 131 | 8 | 13 | 3 | 1404 | 49% | 5% | 100% | 0 | 2 | 3 | 111 | 26% | 4,8 |
| tb_can_than | Bốn dụng cụ, Oxy, rồi van | 111 | 122 | 145 | 9 | 15 | 3 | 1399 | 49% | 5% | 100% | 0 | 2 | 3 | 118 | 54% | 4,7 |
| tb_can_than | Mua hết | 175 | 195 | 230 | 12 | 22 | 7 | 1412 | 51% | 3% | 100% | 0 | 2 | 3 | 195 | 100% | 4,8 |
| moi_can_than | Chỉ van | 112 | 130 | 173 | 9 | 16 | 2 | 1215 | 50% | 27% | 100% | 0 | 5 | 12 | 112 | 70% | 5,2 |
| moi_can_than | Oxy, rồi van | 133 | 160 | 220 | 11 | 18 | 4 | 1107 | 48% | 24% | 100% | 0 | 5 | 14 | 133 | 100% | 5,2 |
| tb_tham | Oxy, rồi van | 121 | 133 | 151 | 9 | 15 | 3 | 1417 | 55% | 10% | 100% | 0 | 2 | 3 | 133 | 91% | 4,8 |
| gioi_can_bang | Oxy, rồi van | 87 | 100 | 111 | 8 | 13 | 3 | 1509 | 52% | 0% | 100% | 0 | 1 | 1 | 100 | 3% | - |
| gioi_can_bang | Chỉ van | 81 | 87 | 96 | 8 | 12 | 2 | 1502 | 52% | 0% | 100% | 0 | 1 | 1 | 87 | 1% | - |

Mốc của hồ sơ trung bình, mua Oxy trước (phút, P50): neo 16, ingrid 23, xuong 35, linh 42, cang 53, huongDan 60, boss 79, van 113. Chuyến trước tutorial P50 8. RP cuối chương P50 139.
