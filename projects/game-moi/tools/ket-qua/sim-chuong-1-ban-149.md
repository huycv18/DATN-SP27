# Kết quả sim cân bằng chương 1, dự kiến bản 149

Chạy bằng `sim/chuong-1.mjs`, 400 lần mỗi dòng, seed 2212. Số đọc từ `config/chuong-1/`, thêm 25% node Quặng ở khu Gần và Giữa (dự kiến bản 149). Đây là phép tính trên mô hình, không phải playtest.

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
| DL-G01 | 1 | moi_can_than | 0% | 2% | 14% | 84% | 2,8 | 54 |
| DL-G01 | 1 | tb_can_than | 0% | 0% | 11% | 89% | 2,5 | 54 |
| DL-G01 | 1 | gioi_can_bang | 0% | 0% | 5% | 96% | 2,2 | 55 |
| DL-G02 | 1 | moi_can_than | 1% | 5% | 39% | 55% | 6,9 | 82 |
| DL-G02 | 1 | tb_can_than | 0% | 3% | 27% | 70% | 5,7 | 85 |
| DL-G02 | 1 | gioi_can_bang | 0% | 0% | 11% | 89% | 4,6 | 88 |
| DL-G04 | 1 | moi_can_than | 5% | 11% | 22% | 63% | 4,2 | 73 |
| DL-G04 | 1 | tb_can_than | 1% | 6% | 20% | 74% | 3,4 | 76 |
| DL-G04 | 1 | gioi_can_bang | 0% | 1% | 14% | 85% | 2,8 | 78 |
| DL-G05 | 2 | moi_can_than | 0% | 0% | 25% | 75% | 15,5 | 211 |
| DL-G05 | 2 | tb_can_than | 0% | 0% | 11% | 90% | 12,5 | 216 |
| DL-G05 | 2 | gioi_can_bang | 0% | 0% | 2% | 98% | 10,4 | 219 |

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
| moi_can_than | Đầu game | 4,5 | 4,0 đến 5,3 | 26,2 | 33% | 0% | 5,2 | 562 | 0% | 55%, 45%, 0% |
| tb_can_than | Đầu game | 4,5 | 3,8 đến 5,2 | 28,6 | 70% | 0% | 5,9 | 620 | 0% | 41%, 59%, 0% |
| tb_can_than | Đủ dụng cụ | 4,4 | 3,6 đến 5,1 | 29,1 | 81% | 0% | 5,0 | 614 | 0% | 46%, 54%, 0% |
| tb_can_bang | Đủ dụng cụ | 4,5 | 3,6 đến 5,2 | 29,4 | 90% | 0% | 5,0 | 622 | 0% | 42%, 58%, 0% |
| gioi_can_bang | Đủ dụng cụ | 4,0 | 3,2 đến 5,0 | 29,7 | 99% | 0% | 5,1 | 635 | 0% | 42%, 58%, 0% |
| tb_tham | Đủ dụng cụ | 5,6 | 5,2 đến 6,5 | 28,3 | 42% | 6% | 5,6 | 583 | 0% | 25%, 75%, 0% |
| moi_can_than | Oxy 480 | 5,2 | 4,1 đến 6,4 | 29,6 | 96% | 0% | 5,0 | 624 | 0% | 41%, 60%, 0% |
| tb_can_than | Oxy 480 | 4,6 | 3,6 đến 5,9 | 29,8 | 100% | 0% | 5,1 | 632 | 0% | 40%, 60%, 0% |
| tb_can_than | Cargo 40 | 4,8 | 4,4 đến 5,7 | 34,2 | 23% | 0% | 5,9 | 728 | 0% | 42%, 58%, 0% |
| tb_can_than | Oxy 480 và Cargo 40 | 6,0 | 4,8 đến 6,9 | 39,2 | 85% | 0% | 7,1 | 849 | 0% | 24%, 76%, 0% |
| tb_can_than | Tether cấp 2 | 4,4 | 3,6 đến 5,0 | 29,1 | 82% | 0% | 5,0 | 618 | 0% | 45%, 55%, 0% |

Nhắm xa:

| Hồ sơ | Trang bị | Phút P50 | P10 đến P90 | kg mang về | Đầy túi | Thất bại | Mẫu mỗi chuyến | Tally mang về | Về bằng Beacon | Khu xa nhất |
|---|---|---|---|---|---|---|---|---|---|---|
| moi_can_than | Đầu game | 4,2 | 3,7 đến 4,9 | 14,5 | 0% | 1% | 4,4 | 352 | 9% | 0%, 96%, 4% |
| tb_can_than | Đầu game | 4,3 | 3,8 đến 5,0 | 17,3 | 1% | 1% | 5,3 | 431 | 28% | 0%, 76%, 24% |
| tb_can_than | Đủ dụng cụ | 4,3 | 3,8 đến 5,0 | 18,5 | 1% | 0% | 4,6 | 440 | 24% | 0%, 80%, 20% |
| tb_can_bang | Đủ dụng cụ | 4,6 | 4,1 đến 5,4 | 19,8 | 3% | 5% | 5,1 | 458 | 35% | 0%, 61%, 39% |
| gioi_can_bang | Đủ dụng cụ | 4,7 | 4,3 đến 5,5 | 24,1 | 25% | 7% | 6,9 | 592 | 52% | 0%, 13%, 88% |
| tb_tham | Đủ dụng cụ | 4,9 | 4,4 đến 5,7 | 22,0 | 5% | 41% | 5,8 | 341 | 49% | 0%, 35%, 65% |
| moi_can_than | Oxy 480 | 5,6 | 4,9 đến 6,4 | 20,1 | 5% | 3% | 5,4 | 478 | 41% | 0%, 35%, 65% |
| tb_can_than | Oxy 480 | 5,6 | 5,0 đến 6,5 | 25,8 | 39% | 2% | 7,5 | 664 | 53% | 0%, 2%, 98% |
| tb_can_than | Cargo 40 | 4,3 | 3,8 đến 5,0 | 19,6 | 0% | 0% | 5,0 | 465 | 19% | 0%, 85%, 15% |
| tb_can_than | Oxy 480 và Cargo 40 | 5,8 | 5,1 đến 6,6 | 28,0 | 4% | 2% | 8,2 | 716 | 51% | 0%, 5%, 96% |
| tb_can_than | Tether cấp 2 | 4,2 | 3,8 đến 4,9 | 20,9 | 4% | 1% | 4,6 | 496 | 24% | 0%, 82%, 18% |

Quãng bay trống: số giây bay liền mà trong tầm nhìn không có điểm khai thác dùng được, Driftlife, hazard, cụm mốc, Cinder hay Beacon. Tầm 9 u gần bằng khung hình ở mức camera Zmin, tầm 20 u là tầm người chơi trong sim chọn mục tiêu. Không so thẳng với mốc 8 giây: mốc đó đo trên map ghép thật bằng tools/kiem-greybox.mjs, lý do ở map.md mục 8.

| Hồ sơ | Cách bay | Phút P50 | P50, tầm 9 u | P90, tầm 9 u | P90 lúc đi, tầm 9 u | P90, tầm 20 u | Quãng dài nhất mỗi chuyến P50, tầm 9 u |
|---|---|---|---|---|---|---|---|
| tb_can_than, đầu game | Bay gần | 4,5 | 9,3 | 36,6 | 39,9 | 18,4 | 46,0 |
| tb_can_than, đầu game | Nhắm xa | 4,3 | 5,9 | 22,1 | 21,7 | 11,9 | 26,6 |
| tb_can_than, Oxy 480 | Bay gần | 4,6 | 8,6 | 35,1 | 37,0 | 18,8 | 39,4 |
| tb_can_than, Oxy 480 | Nhắm xa | 5,7 | 5,7 | 18,8 | 18,3 | 9,1 | 23,9 |

Nội dung mỗi map một người, gồm cả Ember Mooring và cụm mốc:

| Nội dung | Cả map, P10 đến P90 | Gần P50 | Giữa P50 | Xa P50 |
|---|---|---|---|---|
| Node và hòm | 139 đến 167 | 31 | 52 | 70 |
| Nhóm Driftlife | 71 đến 90 | 7 | 28 | 45 |
| Chunk có hazard | 20 đến 30 | 1 | 9 | 14 |

Quãng về từ ô xa nhất của khu Xa, bay qua các lỗ mở ở 6 u/s: tới Corridor 502 u, 84 giây. Tới Beacon gần nhất: P50 81 u, 14 giây, P90 178 u, 30 giây, chưa tính 5 giây giữ phím.

Vật liệu bắt buộc ở khu Gần và Giữa (D-C1-16), chỉ tính SLV-101, SLV-102, SLV-104, gồm 6 SLV-101 của Ember Mooring và các cụm mốc ở hai khu. Số node mỗi chuyến: ít nhất 44, P10 52, P50 60.

| Vật liệu | Cần cho Khoang neo | Cần cho Xưởng | Có mỗi chuyến, P10 | P50 |
|---|---|---|---|---|
| RES-101 | 6 | 8 | 32 | 42 |
| RES-102 | 4 | 8 | 25 | 36 |
| RES-103 | 0 | 7 | 36 | 50 |
| RES-104 | 1 | 2 | 7 | 11 |

Tỷ lệ map đủ mọi loại vật liệu trong một chuyến, rồi trong hai chuyến liền: Khoang neo 100% và 100%, Xưởng 100% và 100%.

Người tham tới mức nào thì hỏng (hồ sơ trung bình, đủ dụng cụ, luôn đổi đồ rẻ lấy đồ quý). Mỗi ô ghi bay gần rồi nhắm xa:

| Oxy chừa lại khi quay về | Sai số ước lượng đường về | Phút P50 | Thất bại |
|---|---|---|---|
| 20 | 25% | 5,4 và 4,8 | 1% và 19% |
| 8 | 25% | 5,6 và 4,9 | 6% và 41% |
| 0 | 25% | 5,8 và 5,0 | 18% và 60% |
| 0 | 40% | 5,8 và 5,1 | 21% và 53% |
| -10 | 40% | 5,9 và 5,2 | 63% và 85% |

## 6. Một phiên Giờ giao thương

Menu thử, mỗi món 6 suất: Cáp kéo tàu, Bình đẩy, Lõi lọc khí, Tấm chắn nhiệt. Hai người nạp 8 mỗi món.

| Hồ sơ | Người | Giai đoạn | Đơn nhận | Đơn giao | Giao trên đơn nhận | Tàu bỏ đi | Máy chạy | Người rảnh | Hàng, tip, dịch vụ (Tally) | Tổng | RP |
|---|---|---|---|---|---|---|---|---|---|---|---|
| moi_can_than | 1 | 1 | 21,3 | 20,9 | 98% | 3,7 | 67% | 29% | 1255, 133, 0 | 1388 | 43,1 |
| tb_can_than | 1 | 1 | 22,6 | 22,6 | 100% | 2,5 | 72% | 43% | 1360, 171, 0 | 1531 | 49,8 |
| moi_can_than | 1 | 2 | 17,9 | 17,8 | 99% | 7,1 | 57% | 23% | 1062, 122, 76 | 1259 | 42,5 |
| tb_can_than | 1 | 2 | 20,3 | 20,3 | 100% | 4,7 | 64% | 30% | 1222, 161, 121 | 1504 | 53,8 |
| gioi_can_bang | 1 | 2 | 22,0 | 22,0 | 100% | 3,0 | 70% | 41% | 1325, 183, 167 | 1675 | 61,3 |
| tb_can_than | 2 | 2 | 24,8 | 24,8 | 100% | 9,2 | 79% | 54% | 1478, 196, 201 | 1875 | 67,1 |

Thay một món trong menu (hồ sơ trung bình, một người, mỗi món 6 suất, 3 sao): Tấm chắn nhiệt, Thuốc tê, Bình đẩy và món thứ tư dưới đây.

| Món thứ tư | Đơn giao | Đơn hỏng | Tổng Tally | RP |
|---|---|---|---|---|
| Cáp kéo tàu | 19,9 | 0,0 | 1669 | 51,9 |
| Lõi lọc khí | 19,9 | 0,0 | 1698 | 51,9 |
| Pin khởi động, 3 suất | 18,7 | 0,1 | 2144 | 46,6 |
| Pin khởi động, 6 suất | 18,5 | 0,1 | 2396 | 45,4 |

Tiền mỗi giây máy và mỗi kg thô:

| Sản phẩm | Tally mỗi giây máy | Tally mỗi kg |
|---|---|---|
| Bộ vá vỏ | 5,0 | 18 |
| Cáp kéo tàu | 6,3 | 21 |
| Bình đẩy | 5,5 | 18 |
| Lõi lọc khí | 3,8 đến 6,9 | 12 đến 22 |
| Tấm chắn nhiệt | 3,8 đến 7,5 | 16 đến 32 |
| Thuốc tê | 4,0 đến 8,0 | 20 đến 40 |
| Pin khởi động | 6,9 đến 13,8 | 14 đến 28 |

## 7. Cả chương 1, một người

Chiến lược ghi thứ người chơi quyết mua hết rồi mới lắp động cơ. "Van trước" là mua van trước nâng cấp.

| Hồ sơ | Chiến lược | Phút P10 | P50 | P90 | Ngày P50 | Chuyến P50 | Phiên bán P50 | Tally mỗi phiên | Phần bay | Chuyến hỏng | Xong | Lượt thiếu vật liệu | Lần đánh boss P50 | P90 | P50 nếu thắng ngay | Lượt quá 120 phút | Phút mỗi lần thua P50 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| tb_can_than | Chỉ van | 92 | 98 | 112 | 7 | 11 | 2 | 1168 | 49% | 4% | 100% | 0 | 1 | 2 | 96 | 1% | 4,5 |
| tb_can_than | Tether 2, rồi van | 95 | 108 | 120 | 8 | 13 | 2 | 1215 | 50% | 4% | 100% | 0 | 1 | 2 | 108 | 10% | 4,5 |
| tb_can_than | Oxy, rồi van | 112 | 119 | 130 | 8 | 13 | 3 | 1229 | 50% | 3% | 100% | 0 | 1 | 2 | 116 | 49% | 4,5 |
| tb_can_than | Oxy, Cargo, rồi van | 125 | 136 | 149 | 9 | 15 | 4 | 1258 | 52% | 3% | 100% | 0 | 1 | 2 | 136 | 95% | 4,5 |
| tb_can_than | Van, rồi Oxy, Cargo, Thruster | 138 | 150 | 161 | 10 | 17 | 4 | 1208 | 51% | 3% | 100% | 0 | 1 | 2 | 147 | 100% | 4,5 |
| tb_can_than | Bốn dụng cụ, rồi van | 110 | 116 | 128 | 8 | 13 | 3 | 1204 | 50% | 3% | 100% | 0 | 1 | 2 | 114 | 44% | 4,5 |
| tb_can_than | Bốn dụng cụ, Oxy, rồi van | 126 | 134 | 146 | 9 | 15 | 4 | 1203 | 51% | 3% | 100% | 0 | 1 | 2 | 133 | 98% | 4,5 |
| tb_can_than | Mua hết | 195 | 206 | 222 | 12 | 21 | 7 | 1314 | 53% | 2% | 100% | 0 | 1 | 2 | 204 | 100% | 4,5 |
| moi_can_than | Chỉ van | 116 | 130 | 146 | 9 | 15 | 2 | 1070 | 49% | 15% | 100% | 0 | 3 | 5 | 120 | 77% | 5,1 |
| moi_can_than | Oxy, rồi van | 139 | 153 | 169 | 10 | 17 | 3 | 1093 | 50% | 13% | 100% | 0 | 3 | 5 | 142 | 100% | 5,1 |
| moi_can_than | Rifle, rồi van | 123 | 138 | 154 | 9 | 15 | 3 | 1071 | 50% | 14% | 100% | 0 | 3 | 5 | 125 | 94% | 5,1 |
| tb_tham | Oxy, rồi van | 126 | 141 | 160 | 9 | 15 | 3 | 1157 | 57% | 10% | 100% | 0 | 1 | 2 | 141 | 100% | 4,5 |
| gioi_can_bang | Oxy, rồi van | 96 | 101 | 109 | 8 | 13 | 3 | 1307 | 52% | 0% | 100% | 0 | 1 | 1 | 101 | 0% | 4,0 |
| gioi_can_bang | Chỉ van | 80 | 84 | 93 | 7 | 11 | 2 | 1270 | 52% | 0% | 100% | 0 | 1 | 1 | 84 | 0% | 3,8 |

Mốc theo phút, P50, mua Oxy trước (người mới: chỉ van). Mở đầu theo GD-166: chuyến đầu có đồ bảo đảm ở FirstTripNode.csv, tối đó giao đơn đầu, các tối sau bán tạm.

| Hồ sơ | sửa neo | xong đơn đầu | cứu Ingrid | Xưởng | cứu Linh | đủ ba dock | hạ boss | mua van | Sửa neo sau đúng một chuyến | Đơn đầu P90 | Tối bán tạm | Tally bán tạm | Đoạn dài nhất chỉ thiếu tiền, P50 và P90 | Tối không đủ 8 suất, trung bình |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| moi_can_than | 11 | 14 | 22 | 39 | 51 | 61 | 89 | 125 | 100% | 14,1 | 2 | 164 | 32 và 39 | 2,0 |
| tb_can_than | 9 | 11 | 18 | 33 | 42 | 50 | 64 | 115 | 100% | 10,8 | 2 | 164 | 19 và 33 | 1,1 |
| tb_can_than, thêm Cargo | 9 | 11 | 18 | 33 | 42 | 50 | 64 | 132 | 100% | 10,8 | 2 | 164 | 25 và 37 | 1,1 |
| gioi_can_bang | 7 | 9 | 15 | 27 | 35 | 42 | 52 | 97 | 100% | 8,8 | 2 | 164 | 17 và 29 | 0,8 |

Đoạn chỉ thiếu tiền: đã hạ boss, đủ vật liệu cho mọi thứ còn muốn, chỉ chờ Tally. Sim không chạy Night Expedition.

Một map cho cả ngày (GD-176): chuyến chiều bay trên phần chuyến sáng để lại. Chỉ tính chuyến Vành đai ngoài từ sau khi sửa neo. Ngày cạn là buổi chiều mà khu Gần và Giữa không còn đủ đồ cần cho việc đang làm, tính theo kỳ vọng rơi.

| Hồ sơ | Buổi | Phút P50 | kg P50 | Tally mang về, trung bình | Thua chuyến | Chỉ tới Gần, tới Giữa, tới Xa | Lượt chơi có ngày cạn |
|---|---|---|---|---|---|---|---|
| moi_can_than | Sáng | 4,7 | 27,6 | 560 | 0,0% | 48%, 52%, 0% |  |
| moi_can_than | Chiều | 4,6 | 24,3 | 522 | 0,0% | 35%, 65%, 0% | 0,3% |
| tb_can_than | Sáng | 4,7 | 29,7 | 621 | 0,0% | 35%, 65%, 0% |  |
| tb_can_than | Chiều | 4,7 | 28,9 | 606 | 0,1% | 22%, 78%, 0% | 0,0% |
| tb_can_than, Oxy và Cargo | Sáng | 4,9 | 29,8 | 673 | 0,0% | 32%, 68%, 0% |  |
| tb_can_than, Oxy và Cargo | Chiều | 5,0 | 29,7 | 677 | 0,0% | 16%, 84%, 0% | 1,8% |
| tb_tham, Oxy | Sáng | 6,0 | 29,0 | 579 | 8,4% | 14%, 86%, 0% |  |
| tb_tham, Oxy | Chiều | 6,0 | 28,8 | 577 | 13,0% | 7%, 93%, 0% | 22,8% |
| gioi_can_bang | Sáng | 4,5 | 29,8 | 651 | 0,0% | 27%, 73%, 0% |  |
| gioi_can_bang | Chiều | 4,8 | 29,7 | 674 | 0,1% | 17%, 83%, 0% | 0,0% |
