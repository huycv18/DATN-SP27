# Kết quả sim cân bằng chương 1, bộ số chờ cho bản 148

Chạy bằng `sim/chuong-1.mjs`, 400 lần mỗi dòng, seed 2212. Số đọc từ `config/chuong-1/`, đè bằng `projects/game-moi/ban-giao/hang-ban/gia-gd183` --binh 360,480 --hao 80:1,240:1.1,480:1.25 --giam-xa 0.5. Đây là phép tính trên mô hình, không phải playtest.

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
| moi_can_than | Đầu game | 4,6 | 4,1 đến 5,4 | 25,2 | 21% | 0% | 5,5 | 541 | 0% | 48%, 52%, 0% |
| tb_can_than | Đầu game | 4,7 | 4,1 đến 5,5 | 28,0 | 56% | 0% | 6,2 | 613 | 1% | 34%, 67%, 0% |
| tb_can_than | Đủ dụng cụ | 4,5 | 3,8 đến 5,4 | 29,0 | 78% | 0% | 5,2 | 618 | 0% | 40%, 60%, 0% |
| tb_can_bang | Đủ dụng cụ | 4,7 | 3,8 đến 5,5 | 29,4 | 88% | 0% | 5,2 | 625 | 0% | 36%, 64%, 0% |
| gioi_can_bang | Đủ dụng cụ | 4,1 | 3,4 đến 5,1 | 29,7 | 98% | 0% | 5,3 | 642 | 0% | 38%, 62%, 0% |
| tb_tham | Đủ dụng cụ | 5,6 | 5,2 đến 6,5 | 28,3 | 40% | 10% | 5,8 | 570 | 0% | 22%, 78%, 0% |
| moi_can_than | Oxy 480 | 5,5 | 4,3 đến 6,6 | 29,6 | 93% | 0% | 5,3 | 625 | 0% | 37%, 63%, 0% |
| tb_can_than | Oxy 480 | 4,8 | 3,8 đến 6,0 | 29,8 | 99% | 0% | 5,3 | 636 | 0% | 34%, 66%, 0% |
| tb_can_than | Cargo 40 | 4,8 | 4,4 đến 5,7 | 32,8 | 9% | 0% | 6,1 | 705 | 0% | 37%, 63%, 0% |
| tb_can_than | Oxy 480 và Cargo 40 | 6,2 | 5,3 đến 7,0 | 39,0 | 82% | 0% | 7,6 | 851 | 0% | 18%, 83%, 0% |
| tb_can_than | Tether cấp 2 | 4,5 | 3,7 đến 5,3 | 29,0 | 79% | 0% | 5,1 | 620 | 0% | 41%, 60%, 0% |

Nhắm xa:

| Hồ sơ | Trang bị | Phút P50 | P10 đến P90 | kg mang về | Đầy túi | Thất bại | Mẫu mỗi chuyến | Tally mang về | Về bằng Beacon | Khu xa nhất |
|---|---|---|---|---|---|---|---|---|---|---|
| moi_can_than | Đầu game | 4,2 | 3,6 đến 4,8 | 14,2 | 0% | 1% | 4,4 | 346 | 11% | 0%, 96%, 5% |
| tb_can_than | Đầu game | 4,3 | 3,8 đến 5,1 | 16,5 | 1% | 1% | 5,4 | 423 | 24% | 0%, 75%, 26% |
| tb_can_than | Đủ dụng cụ | 4,3 | 3,8 đến 5,1 | 17,9 | 1% | 0% | 4,7 | 432 | 23% | 0%, 77%, 23% |
| tb_can_bang | Đủ dụng cụ | 4,7 | 4,1 đến 5,4 | 19,7 | 3% | 8% | 5,4 | 451 | 34% | 0%, 58%, 42% |
| gioi_can_bang | Đủ dụng cụ | 4,7 | 4,2 đến 5,4 | 24,1 | 24% | 5% | 7,2 | 612 | 51% | 0%, 11%, 89% |
| tb_tham | Đủ dụng cụ | 5,0 | 4,4 đến 5,8 | 22,0 | 5% | 41% | 6,5 | 347 | 57% | 0%, 35%, 65% |
| moi_can_than | Oxy 480 | 5,7 | 4,9 đến 6,5 | 20,1 | 5% | 4% | 5,7 | 481 | 42% | 0%, 33%, 67% |
| tb_can_than | Oxy 480 | 5,7 | 5,0 đến 6,5 | 25,8 | 37% | 2% | 7,9 | 674 | 52% | 0%, 1%, 99% |
| tb_can_than | Cargo 40 | 4,3 | 3,8 đến 5,0 | 19,0 | 0% | 0% | 5,1 | 460 | 20% | 0%, 82%, 18% |
| tb_can_than | Oxy 480 và Cargo 40 | 5,9 | 5,2 đến 6,6 | 28,2 | 8% | 1% | 8,5 | 732 | 51% | 0%, 5%, 96% |
| tb_can_than | Tether cấp 2 | 4,2 | 3,7 đến 5,0 | 20,3 | 5% | 2% | 4,8 | 486 | 23% | 0%, 80%, 20% |

Quãng bay trống: số giây bay liền mà trong tầm nhìn không có điểm khai thác dùng được, Driftlife, hazard, cụm mốc, Cinder hay Beacon. Tầm 9 u gần bằng khung hình ở mức camera Zmin, tầm 20 u là tầm người chơi trong sim chọn mục tiêu. Không so thẳng với mốc 8 giây: mốc đó đo trên map ghép thật bằng tools/kiem-greybox.mjs, lý do ở map.md mục 8.

| Hồ sơ | Cách bay | Phút P50 | P50, tầm 9 u | P90, tầm 9 u | P90 lúc đi, tầm 9 u | P90, tầm 20 u | Quãng dài nhất mỗi chuyến P50, tầm 9 u |
|---|---|---|---|---|---|---|---|
| tb_can_than, đầu game | Bay gần | 4,8 | 9,4 | 41,6 | 45,3 | 22,4 | 48,9 |
| tb_can_than, đầu game | Nhắm xa | 4,4 | 6,2 | 21,6 | 21,5 | 11,1 | 27,1 |
| tb_can_than, Oxy 480 | Bay gần | 4,8 | 8,4 | 36,4 | 37,9 | 19,2 | 41,3 |
| tb_can_than, Oxy 480 | Nhắm xa | 5,6 | 5,7 | 19,0 | 18,6 | 9,0 | 24,0 |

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
| 20 | 25% | 5,4 và 4,9 | 1% và 24% |
| 8 | 25% | 5,6 và 5,0 | 10% và 41% |
| 0 | 25% | 5,8 và 5,1 | 23% và 61% |
| 0 | 40% | 5,8 và 5,1 | 30% và 59% |
| -10 | 40% | 5,9 và 5,2 | 70% và 86% |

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
| tb_can_than | Chỉ van | 95 | 106 | 118 | 8 | 13 | 2 | 1218 | 51% | 8% | 100% | 0 | 2 | 4 | 99 | 7% | 4,3 |
| tb_can_than | Tether 2, rồi van | 104 | 113 | 126 | 8 | 13 | 2 | 1233 | 52% | 7% | 100% | 0 | 2 | 4 | 110 | 29% | 4,3 |
| tb_can_than | Oxy, rồi van | 115 | 127 | 139 | 9 | 15 | 3 | 1276 | 52% | 7% | 100% | 0 | 2 | 4 | 118 | 79% | 4,3 |
| tb_can_than | Oxy, Cargo, rồi van | 128 | 141 | 156 | 10 | 17 | 4 | 1308 | 53% | 6% | 100% | 0 | 2 | 4 | 136 | 98% | 4,3 |
| tb_can_than | Van, rồi Oxy, Cargo, Thruster | 142 | 152 | 167 | 10 | 18 | 4 | 1257 | 53% | 6% | 100% | 0 | 2 | 4 | 149 | 100% | 4,3 |
| tb_can_than | Bốn dụng cụ, rồi van | 111 | 124 | 137 | 9 | 15 | 3 | 1233 | 51% | 7% | 100% | 0 | 2 | 4 | 115 | 69% | 4,3 |
| tb_can_than | Bốn dụng cụ, Oxy, rồi van | 128 | 141 | 154 | 10 | 17 | 4 | 1251 | 52% | 6% | 100% | 0 | 2 | 4 | 134 | 100% | 4,3 |
| tb_can_than | Mua hết | 197 | 213 | 226 | 13 | 23 | 7 | 1355 | 54% | 4% | 100% | 0 | 2 | 4 | 205 | 100% | 4,3 |
| moi_can_than | Chỉ van | 126 | 142 | 165 | 10 | 17 | 2 | 1065 | 52% | 24% | 100% | 0 | 5 | 9 | 121 | 94% | 5,0 |
| moi_can_than | Oxy, rồi van | 149 | 166 | 188 | 11 | 19 | 3 | 1126 | 52% | 21% | 100% | 0 | 5 | 8 | 144 | 100% | 5,0 |
| moi_can_than | Rifle, rồi van | 134 | 151 | 175 | 10 | 17 | 3 | 1068 | 52% | 22% | 100% | 0 | 5 | 9 | 129 | 99% | 5,0 |
| tb_tham | Oxy, rồi van | 134 | 148 | 172 | 10 | 17 | 3 | 1176 | 58% | 15% | 100% | 0 | 2 | 4 | 141 | 99% | 4,3 |
| gioi_can_bang | Oxy, rồi van | 98 | 103 | 115 | 8 | 13 | 3 | 1366 | 54% | 1% | 100% | 0 | 1 | 2 | 102 | 3% | 3,7 |
| gioi_can_bang | Chỉ van | 82 | 86 | 98 | 7 | 11 | 2 | 1302 | 53% | 1% | 100% | 0 | 1 | 2 | 85 | 0% | 3,7 |

Mốc theo phút, P50, mua Oxy trước (người mới: chỉ van). Mở đầu theo GD-166: chuyến đầu có đồ bảo đảm ở FirstTripNode.csv, tối đó giao đơn đầu, các tối sau bán tạm.

| Hồ sơ | sửa neo | xong đơn đầu | cứu Ingrid | Xưởng | cứu Linh | đủ ba dock | hạ boss | mua van | Sửa neo sau đúng một chuyến | Đơn đầu P90 | Tối bán tạm | Tally bán tạm | Đoạn dài nhất chỉ thiếu tiền, P50 và P90 | Tối không đủ 8 suất, trung bình |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| moi_can_than | 11 | 14 | 22 | 39 | 51 | 65 | 99 | 137 | 100% | 14,1 | 2 | 164 | 32 và 39 | 3,2 |
| tb_can_than | 9 | 11 | 18 | 33 | 43 | 51 | 67 | 123 | 100% | 10,8 | 2 | 164 | 20 và 33 | 1,7 |
| tb_can_than, thêm Cargo | 9 | 11 | 18 | 33 | 43 | 51 | 67 | 137 | 100% | 10,8 | 2 | 164 | 33 và 37 | 1,7 |
| gioi_can_bang | 7 | 9 | 15 | 28 | 35 | 42 | 53 | 99 | 100% | 8,8 | 2 | 164 | 17 và 30 | 1,2 |

Đoạn chỉ thiếu tiền: đã hạ boss, đủ vật liệu cho mọi thứ còn muốn, chỉ chờ Tally. Sim không chạy Night Expedition.

Một map cho cả ngày (GD-176): chuyến chiều bay trên phần chuyến sáng để lại. Chỉ tính chuyến Vành đai ngoài từ sau khi sửa neo. Ngày cạn là buổi chiều mà khu Gần và Giữa không còn đủ đồ cần cho việc đang làm, tính theo kỳ vọng rơi.

| Hồ sơ | Buổi | Phút P50 | kg P50 | Tally mang về, trung bình | Thua chuyến | Chỉ tới Gần, tới Giữa, tới Xa | Lượt chơi có ngày cạn |
|---|---|---|---|---|---|---|---|
| moi_can_than | Sáng | 4,7 | 26,4 | 549 | 0,0% | 43%, 57%, 0% |  |
| moi_can_than | Chiều | 4,6 | 22,4 | 501 | 0,0% | 29%, 71%, 0% | 0,0% |
| tb_can_than | Sáng | 4,8 | 29,5 | 617 | 0,0% | 30%, 70%, 0% |  |
| tb_can_than | Chiều | 4,7 | 27,4 | 597 | 0,0% | 17%, 83%, 0% | 0,3% |
| tb_can_than, Oxy và Cargo | Sáng | 5,0 | 29,7 | 674 | 0,0% | 28%, 72%, 0% |  |
| tb_can_than, Oxy và Cargo | Chiều | 5,1 | 29,4 | 665 | 0,0% | 14%, 86%, 0% | 1,5% |
| tb_tham, Oxy | Sáng | 6,0 | 28,9 | 583 | 8,4% | 15%, 85%, 0% |  |
| tb_tham, Oxy | Chiều | 6,0 | 28,7 | 575 | 14,6% | 5%, 94%, 0% | 17,8% |
| gioi_can_bang | Sáng | 4,7 | 29,8 | 659 | 0,1% | 24%, 76%, 0% |  |
| gioi_can_bang | Chiều | 4,9 | 29,7 | 684 | 0,3% | 15%, 85%, 0% | 0,0% |
