# Kết quả sim cân bằng chương 1, bản 149, trên map thật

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

Map dáng A, 3 Recall Beacon, 4 Oxygen Cache, 5 cụm mốc lớn. Bốc từ 150 map ban ngày do bộ sinh map của game dựng (`tools/xuat-map-sim.mjs`). "Khu xa nhất" là phần trăm chuyến chỉ tới Gần, tới Giữa, tới Xa.

Hai cách bay, chạy riêng vì sim không biết người chơi thật chọn cách nào theo tỷ lệ bao nhiêu:

- Bay gần: lấy thứ đáng nhất trong 20 u, hết thì sang chunk chưa xem gần nhất. Đây là cách bay của các bản sim trước.
- Nhắm xa: bay thẳng về phía khu Xa, trên đường chỉ nhặt thứ trong khung hình tới 1/3 túi, rồi bay như trên. Quay lại sớm nếu tới nơi mà không còn 60 Oxy để làm việc. Mức 60 là giả định.

Bay gần:

| Hồ sơ | Trang bị | Phút P50 | P10 đến P90 | kg mang về | Đầy túi | Thất bại | Mẫu mỗi chuyến | Tally mang về | Về bằng Beacon | Khu xa nhất |
|---|---|---|---|---|---|---|---|---|---|---|
| moi_can_than | Đầu game | 4,5 | 4,1 đến 4,8 | 27,6 | 49% | 0% | 5,8 | 596 | 0% | 44%, 56%, 0% |
| tb_can_than | Đầu game | 4,4 | 3,6 đến 4,9 | 29,3 | 84% | 0% | 6,3 | 641 | 0% | 34%, 66%, 0% |
| tb_can_than | Đủ dụng cụ | 4,2 | 3,6 đến 4,8 | 29,6 | 95% | 0% | 5,4 | 635 | 0% | 46%, 54%, 0% |
| tb_can_bang | Đủ dụng cụ | 4,2 | 3,6 đến 5,0 | 29,7 | 98% | 0% | 5,4 | 637 | 0% | 45%, 55%, 0% |
| gioi_can_bang | Đủ dụng cụ | 3,8 | 3,1 đến 4,7 | 29,8 | 100% | 0% | 5,5 | 646 | 0% | 44%, 56%, 0% |
| tb_tham | Đủ dụng cụ | 5,6 | 5,2 đến 6,5 | 28,4 | 46% | 6% | 6,1 | 600 | 0% | 17%, 84%, 0% |
| moi_can_than | Oxy 480 | 4,8 | 4,1 đến 6,1 | 29,8 | 99% | 0% | 5,4 | 635 | 0% | 41%, 59%, 0% |
| tb_can_than | Oxy 480 | 4,2 | 3,6 đến 5,3 | 29,8 | 100% | 0% | 5,4 | 640 | 0% | 45%, 55%, 0% |
| tb_can_than | Cargo 40 | 4,8 | 4,4 đến 5,5 | 36,2 | 31% | 0% | 6,8 | 785 | 0% | 33%, 67%, 0% |
| tb_can_than | Oxy 480 và Cargo 40 | 5,6 | 4,8 đến 6,4 | 39,7 | 98% | 0% | 7,6 | 871 | 0% | 19%, 82%, 0% |
| tb_can_than | Tether cấp 2 | 4,2 | 3,6 đến 4,8 | 29,6 | 94% | 0% | 5,4 | 635 | 0% | 47%, 54%, 0% |

Nhắm xa:

| Hồ sơ | Trang bị | Phút P50 | P10 đến P90 | kg mang về | Đầy túi | Thất bại | Mẫu mỗi chuyến | Tally mang về | Về bằng Beacon | Khu xa nhất |
|---|---|---|---|---|---|---|---|---|---|---|
| moi_can_than | Đầu game | 4,2 | 3,7 đến 4,8 | 16,5 | 0% | 1% | 5,7 | 400 | 6% | 0%, 99%, 1% |
| tb_can_than | Đầu game | 4,3 | 3,8 đến 5,0 | 19,1 | 1% | 0% | 6,8 | 490 | 17% | 0%, 86%, 14% |
| tb_can_than | Đủ dụng cụ | 4,3 | 3,9 đến 5,0 | 20,0 | 4% | 0% | 6,0 | 490 | 17% | 0%, 88%, 12% |
| tb_can_bang | Đủ dụng cụ | 4,6 | 4,1 đến 5,3 | 21,1 | 8% | 11% | 6,9 | 481 | 25% | 0%, 65%, 35% |
| gioi_can_bang | Đủ dụng cụ | 4,7 | 4,2 đến 5,4 | 25,2 | 32% | 12% | 9,7 | 648 | 36% | 0%, 9%, 92% |
| tb_tham | Đủ dụng cụ | 5,0 | 4,4 đến 5,8 | 23,5 | 16% | 50% | 8,8 | 337 | 48% | 0%, 37%, 63% |
| moi_can_than | Oxy 480 | 5,6 | 5,0 đến 6,5 | 21,4 | 10% | 8% | 8,0 | 527 | 30% | 0%, 36%, 64% |
| tb_can_than | Oxy 480 | 5,7 | 4,9 đến 6,4 | 26,2 | 45% | 4% | 10,1 | 719 | 34% | 0%, 1%, 99% |
| tb_can_than | Cargo 40 | 4,3 | 3,9 đến 5,0 | 21,1 | 0% | 0% | 6,4 | 522 | 15% | 0%, 93%, 8% |
| tb_can_than | Oxy 480 và Cargo 40 | 5,8 | 5,1 đến 6,6 | 28,9 | 7% | 4% | 11,0 | 786 | 34% | 0%, 4%, 96% |
| tb_can_than | Tether cấp 2 | 4,3 | 3,9 đến 5,0 | 20,4 | 5% | 1% | 6,1 | 499 | 17% | 0%, 87%, 13% |

Quãng bay trống: số giây bay liền mà trong tầm nhìn không có điểm khai thác dùng được, Driftlife, hazard, cụm mốc, Cinder hay Beacon. Tầm 9 u gần bằng khung hình ở mức camera Zmin, tầm 20 u là tầm người chơi trong sim chọn mục tiêu. Không so thẳng với mốc 8 giây: mốc đó đo trên map ghép thật bằng tools/kiem-greybox.mjs, lý do ở map.md mục 8.

| Hồ sơ | Cách bay | Phút P50 | P50, tầm 9 u | P90, tầm 9 u | P90 lúc đi, tầm 9 u | P90, tầm 20 u | Quãng dài nhất mỗi chuyến P50, tầm 9 u |
|---|---|---|---|---|---|---|---|
| tb_can_than, đầu game | Bay gần | 4,4 | 9,4 | 31,5 | 32,2 | 16,9 | 35,4 |
| tb_can_than, đầu game | Nhắm xa | 4,3 | 4,9 | 19,5 | 18,8 | 9,4 | 24,0 |
| tb_can_than, Oxy 480 | Bay gần | 4,2 | 8,1 | 25,9 | 26,3 | 15,0 | 30,2 |
| tb_can_than, Oxy 480 | Nhắm xa | 5,7 | 4,2 | 14,9 | 15,2 | 7,9 | 20,6 |

Nội dung mỗi map một người, gồm cả Ember Mooring và cụm mốc:

| Nội dung | Cả map, P10 đến P90 | Gần P50 | Giữa P50 | Xa P50 |
|---|---|---|---|---|
| Node và hòm | 168 đến 186 | 36 | 64 | 78 |
| Nhóm Driftlife | 98 đến 112 | 8 | 42 | 55 |
| Chunk có hazard | 27 đến 32 | 1 | 11 | 17 |

Quãng về từ ô xa nhất của khu Xa, bay qua các lỗ mở ở 6 u/s: tới Corridor 502 u, 84 giây. Tới Beacon gần nhất: P50 79 u, 13 giây, P90 162 u, 27 giây, chưa tính 5 giây giữ phím.

Vật liệu bắt buộc ở khu Gần và Giữa (D-C1-16), chỉ tính SLV-101, SLV-102, SLV-104, gồm 6 SLV-101 của Ember Mooring và các cụm mốc ở hai khu. Số node mỗi chuyến: ít nhất 58, P10 64, P50 71.

| Vật liệu | Cần cho Khoang neo | Cần cho Xưởng | Có mỗi chuyến, P10 | P50 |
|---|---|---|---|---|
| RES-101 | 6 | 8 | 35 | 46 |
| RES-102 | 4 | 8 | 28 | 37 |
| RES-103 | 0 | 7 | 56 | 68 |
| RES-104 | 1 | 2 | 8 | 11 |

Tỷ lệ map đủ mọi loại vật liệu trong một chuyến, rồi trong hai chuyến liền: Khoang neo 100% và 100%, Xưởng 100% và 100%.

Người tham tới mức nào thì hỏng (hồ sơ trung bình, đủ dụng cụ, luôn đổi đồ rẻ lấy đồ quý). Mỗi ô ghi bay gần rồi nhắm xa:

| Oxy chừa lại khi quay về | Sai số ước lượng đường về | Phút P50 | Thất bại |
|---|---|---|---|
| 20 | 25% | 5,4 và 4,8 | 1% và 30% |
| 8 | 25% | 5,6 và 5,0 | 6% và 50% |
| 0 | 25% | 5,7 và 5,1 | 18% và 65% |
| 0 | 40% | 5,7 và 5,1 | 23% và 61% |
| -10 | 40% | 5,9 và 5,2 | 68% và 86% |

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
| tb_can_than | Chỉ van | 91 | 95 | 106 | 7 | 11 | 2 | 1218 | 48% | 4% | 100% | 0 | 1 | 2 | 94 | 1% | 4,5 |
| tb_can_than | Tether 2, rồi van | 93 | 105 | 114 | 8 | 13 | 2 | 1222 | 49% | 4% | 100% | 0 | 1 | 2 | 102 | 5% | 4,5 |
| tb_can_than | Oxy, rồi van | 109 | 114 | 126 | 8 | 13 | 3 | 1243 | 49% | 3% | 100% | 0 | 1 | 2 | 113 | 31% | 4,5 |
| tb_can_than | Oxy, Cargo, rồi van | 118 | 133 | 144 | 9 | 15 | 4 | 1269 | 50% | 3% | 100% | 0 | 1 | 2 | 133 | 87% | 4,5 |
| tb_can_than | Van, rồi Oxy, Cargo, Thruster | 134 | 144 | 154 | 10 | 17 | 4 | 1214 | 50% | 3% | 100% | 0 | 1 | 2 | 139 | 100% | 4,5 |
| tb_can_than | Bốn dụng cụ, rồi van | 107 | 113 | 124 | 8 | 13 | 3 | 1219 | 49% | 3% | 100% | 0 | 1 | 2 | 112 | 26% | 4,5 |
| tb_can_than | Bốn dụng cụ, Oxy, rồi van | 121 | 130 | 141 | 9 | 15 | 4 | 1213 | 49% | 3% | 100% | 0 | 1 | 2 | 130 | 93% | 4,5 |
| tb_can_than | Mua hết | 191 | 200 | 216 | 12 | 21 | 7 | 1313 | 52% | 2% | 100% | 0 | 1 | 2 | 198 | 100% | 4,5 |
| moi_can_than | Chỉ van | 115 | 127 | 141 | 9 | 15 | 2 | 1096 | 49% | 16% | 100% | 0 | 3 | 5 | 110 | 70% | 5,1 |
| moi_can_than | Oxy, rồi van | 137 | 150 | 165 | 10 | 17 | 3 | 1114 | 49% | 14% | 100% | 0 | 3 | 5 | 133 | 100% | 5,1 |
| moi_can_than | Rifle, rồi van | 120 | 136 | 150 | 9 | 15 | 3 | 1101 | 49% | 14% | 100% | 0 | 3 | 5 | 124 | 90% | 5,1 |
| tb_tham | Oxy, rồi van | 125 | 139 | 159 | 9 | 15 | 3 | 1158 | 57% | 10% | 100% | 0 | 1 | 3 | 138 | 99% | 4,5 |
| gioi_can_bang | Oxy, rồi van | 93 | 98 | 104 | 8 | 13 | 3 | 1305 | 50% | 0% | 100% | 0 | 1 | 1 | 98 | 1% | 3,8 |
| gioi_can_bang | Chỉ van | 78 | 81 | 87 | 7 | 11 | 2 | 1261 | 50% | 0% | 100% | 0 | 1 | 1 | 81 | 0% | 3,9 |

Mốc theo phút, P50, mua Oxy trước (người mới: chỉ van). Mở đầu theo GD-166: chuyến đầu có đồ bảo đảm ở FirstTripNode.csv, tối đó giao đơn đầu, các tối sau bán tạm.

| Hồ sơ | sửa neo | xong đơn đầu | cứu Ingrid | Xưởng | cứu Linh | đủ ba dock | hạ boss | mua van | Sửa neo sau đúng một chuyến | Đơn đầu P90 | Tối bán tạm | Tally bán tạm | Đoạn dài nhất chỉ thiếu tiền, P50 và P90 | Tối không đủ 8 suất, trung bình |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| moi_can_than | 11 | 14 | 22 | 39 | 50 | 61 | 89 | 122 | 100% | 14,1 | 2 | 164 | 31 và 39 | 1,8 |
| tb_can_than | 9 | 11 | 18 | 32 | 42 | 49 | 62 | 110 | 100% | 10,8 | 2 | 164 | 18 và 32 | 1,1 |
| tb_can_than, thêm Cargo | 9 | 11 | 18 | 32 | 42 | 49 | 62 | 129 | 100% | 10,8 | 2 | 164 | 22 và 36 | 1,1 |
| gioi_can_bang | 7 | 9 | 15 | 27 | 34 | 41 | 51 | 94 | 100% | 8,8 | 2 | 164 | 16 và 28 | 0,8 |

Đoạn chỉ thiếu tiền: đã hạ boss, đủ vật liệu cho mọi thứ còn muốn, chỉ chờ Tally. Sim không chạy Night Expedition.

Một map cho cả ngày (GD-176): chuyến chiều bay trên phần chuyến sáng để lại. Chỉ tính chuyến Vành đai ngoài từ sau khi sửa neo. Ngày cạn là buổi chiều mà khu Gần và Giữa không còn đủ đồ cần cho việc đang làm, tính theo kỳ vọng rơi.

| Hồ sơ | Buổi | Phút P50 | kg P50 | Tally mang về, trung bình | Thua chuyến | Chỉ tới Gần, tới Giữa, tới Xa | Lượt chơi có ngày cạn |
|---|---|---|---|---|---|---|---|
| moi_can_than | Sáng | 4,7 | 29,4 | 605 | 0,0% | 40%, 60%, 0% |  |
| moi_can_than | Chiều | 4,6 | 27,7 | 580 | 0,0% | 29%, 71%, 0% | 0,0% |
| tb_can_than | Sáng | 4,5 | 29,8 | 638 | 0,0% | 32%, 68%, 0% |  |
| tb_can_than | Chiều | 4,6 | 29,7 | 642 | 0,0% | 21%, 79%, 0% | 0,0% |
| tb_can_than, Oxy và Cargo | Sáng | 4,7 | 29,9 | 686 | 0,0% | 32%, 68%, 0% |  |
| tb_can_than, Oxy và Cargo | Chiều | 4,8 | 29,8 | 719 | 0,0% | 16%, 84%, 0% | 0,3% |
| tb_tham, Oxy | Sáng | 6,1 | 29,1 | 592 | 7,6% | 9%, 91%, 0% |  |
| tb_tham, Oxy | Chiều | 6,0 | 29,0 | 608 | 11,3% | 4%, 96%, 0% | 19,5% |
| gioi_can_bang | Sáng | 4,1 | 29,8 | 654 | 0,0% | 29%, 71%, 0% |  |
| gioi_can_bang | Chiều | 4,4 | 29,8 | 688 | 0,0% | 18%, 82%, 0% | 0,0% |
