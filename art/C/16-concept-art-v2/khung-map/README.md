# Khung tọa độ map chương 1

Khung 01 đến 04 dựng từ `projects/game-moi/ban-giao/art/map-dang-a.json` (dáng map phương án A, Lead chọn 2026-12-24). Khung 05 và 06 xuất từ greybox web ngày 24/12. Góc camera như trong game. Ảnh 3840 x 2160. Dùng để đặt đúng chỗ và đúng tỉ lệ, không phải mẫu hình khối hay màu.

| Khung | px mỗi u | Vẽ gì |
|---|---|---|
| `01-khu-gan.png` | 11 | Vũng Neo, Ember Mooring, Recovery Corridor, Tháp Đôi, ngách 1 và 2 |
| `02-khu-giua.png` | 8 | Vịnh Cinder, Bãi Xẻ, Lạch Dài, Sống Tàu, ngách 3 đến 6 |
| `03-khu-xa.png` | 7,8 | Vực Trống, Ngón Bắc, Mũi Đông, Móc Nam, Rạn vụn, ngách 7 đến 10 |
| `04-tong-the-chuong-1.png` | 5,2 | Cả map và vị trí Station Ember |
| `05-cinder-bay-khu.png` | 40 | C1 đến C7 |
| `06-ember.png` | 72 | Các khoang MVP, cửa, dock |

Cách đọc:

- 1 u là 1 đơn vị Unity, Việt cao 1 u. Trong game 1 u = 108 px ở 1080p.
- (x, y) là mặt sàn, y là trục Z của Unity. +x lên phải, +y lên trái.
- Vật cao h u thì nâng lên trên màn: h x px mỗi u x 0,7071. X, Y trong bảng là điểm chân vật, giữa đáy.
- Khung 01 đến 04: vùng tô màu là chỗ bay được, khối xám nhạt là bờ. Tranh gộp bờ thành mảng lớn, không vẽ từng món.
- Mỗi chuyến giữ nguyên hình viền, vật cố định, cụm mốc và tên vùng. Hazard, Beacon, Oxygen Cache, tài nguyên và ngách nào mở thì đổi.

## Số còn tạm

Mọi số của khung 01 đến 04 là PROPOSED, hình dáng chung là LOCKED.

- Recovery Corridor rộng 6 u, chờ TBD-07. Đổi thì vỏ trạm Ember dời theo.
- Cửa khí của Ember vẽ rộng 4 u, GDD chưa ghi.
- Rạn vụn dài từ y -48 tới 144. Vùng chơi chạm nó ở y từ -16 tới 54.
- Khung 06 lấy từ `../tram/ember_hinh.py`. Cỡ khoang và chỗ cửa là đề xuất (TBD-20, TBD-24). Cụm khoang trên tờ 04 là khung 06 dời đi: x trừ 25,4, y cộng 33,4, để cửa khí nằm ngang y = 36.

Dựng lại khung 01 đến 04: `python -X utf8 khung_ngoai.py`, bảng ghi thẳng vào file này. px mỗi u và tâm khung nằm ở `KHUNG` trong `../map-ngoai/dang.py`.

Xuất lại khung 05 và 06: chạy `python -m http.server 8796 --bind 127.0.0.1` ở gốc repo, mở `http://127.0.0.1:8796/art/C/16-concept-art-v2/khung-map/khung.html`, lưu từng ảnh. Bảng dưới lấy từ biến `bang` của trang. `ember.json` chép số từ `ember_hinh.py`, đổi file đó thì chép lại.

## 01-khu-gan

Vành đai ngoài, khu Gần. 1 u = 11 px. Đổi sang px: X = 1920 + 11 x 0,7071 x (x - y + 13,7), Y = 1080 - 11 x 0,5 x (x + y - 69,2).

| Loại | Vật | x (u) | y (u) | X ảnh (px) | Y ảnh (px) | Ghi chú |
|---|---|---|---|---|---|---|
| Vật cản, đá | CUM-DA-260 | 81,24 | 125,75 | 1680 | 322 | tròn, bán kính 1,48, cao 1,62 u |
| Vật cản, đá | CUM-DA-261 | 80,03 | 123,86 | 1686 | 339 | tròn, bán kính 0,59, cao 0,65 u |
| Vật cản, xác | XAC-LE-005 | 88,64 | 113,3 | 1835 | 350 | 4,09 x 1,6 u, xoay -80,36 độ, cao 1,6 u |
| Vật cản, xác | BO-LON-002 | 99 | 88 | 2112 | 432 | 23,52 x 9,24 u, xoay 62 độ, cao 3 u |
| Vật cản, xác | XAC-LE-007 | 51,02 | 117,9 | 1506 | 532 | 8,97 x 2,81 u, xoay 23,43 độ, cao 2,4 u |
| Vật cản, đá | CUM-DA-254 | 42,23 | 122,12 | 1405 | 557 | tròn, bán kính 1,16, cao 1,27 u |
| Vật cản, đá | CUM-DA-255 | 43,44 | 120,4 | 1428 | 559 | tròn, bán kính 0,86, cao 0,94 u |
| Vật cản, xác | CINDER-005 | 91,5 | 64,2 | 2239 | 604 | 6 x 3 u, xoay 25 độ, cao 1,6 u |
| Vật cản, xác | CINDER-001 | 82 | 70,5 | 2116 | 622 | 4 x 5 u, cao 2,4 u |
| Vật cản, xác | XAC-LE-001 | 58,85 | 90,35 | 1782 | 640 | 5,86 x 2,18 u, xoay 0,05 độ, cao 1,6 u |
| Vật cản, xác | XAC-LE-002 | 23,95 | 112,51 | 1338 | 710 | 5,89 x 1,81 u, xoay -7,6 độ, cao 1,6 u |
| Vật cản, xác | CUM-MOC-003 | 80 | 48 | 2275 | 757 | 6,4 x 6,4 u, xoay 12 độ, cao 2,4 u |
| Vật cản, xác | CUM-MOC-004 | 80 | 48 | 2275 | 757 | 9,6 x 2 u, xoay 12 độ, cao 1,6 u |
| Vật cản, xác | CUM-MOC-001 | 80 | 24 | 2462 | 889 | 6,4 x 6,4 u, xoay -12 độ, cao 2,4 u |
| Vật cản, xác | CUM-MOC-002 | 80 | 24 | 2462 | 889 | 9,6 x 2 u, xoay -12 độ, cao 1,6 u |
| Vật cản, xác | XAC-LE-008 | 40,98 | 60,83 | 1872 | 901 | 8,73 x 2,98 u, xoay -71,89 độ, cao 2,4 u |
| Vật cản, xác | BO-LON-010 | 0 | 90 | 1327 | 966 | 31,28 x 10,12 u, xoay 55 độ, cao 2,4 u |
| Vật cản, đá | CUM-DA-252 | 66,51 | 12,41 | 2447 | 1027 | tròn, bán kính 1,62, cao 1,78 u |
| Vật cản, đá | CUM-DA-258 | 12,06 | 66,59 | 1602 | 1028 | tròn, bán kính 1,35, cao 1,48 u |
| Vật cản, đá | CUM-DA-259 | 11,43 | 64,46 | 1614 | 1043 | tròn, bán kính 0,69, cao 0,75 u |
| Vật cản, đá | CUM-DA-253 | 63,68 | 11,69 | 2431 | 1046 | tròn, bán kính 1,09, cao 1,19 u |
| Vật cản, đá | EMBER-003 | 29 | 41,5 | 1929 | 1073 | tròn, bán kính 1,4, cao 1,54 u |
| Vật cản, đá | EMBER-004 | 31 | 30,5 | 2030 | 1122 | tròn, bán kính 1,2, cao 1,32 u |
| Vật cản, xác | XAC-LE-006 | 47,63 | 9,68 | 2322 | 1145 | 5,4 x 1,77 u, xoay 8,4 độ, cao 1,6 u |
| Vật cản, xác | EMBER-001 | 11 | 41,5 | 1789 | 1172 | 2,1 x 1 u, cao 0,85 u |
| Vật cản, xác | EMBER-002 | 11 | 30,5 | 1875 | 1232 | 2,1 x 1 u, cao 0,85 u |
| Vật cản, xác | EMBER-005 | 0,4 | 38,35 | 1731 | 1247 | 0,8 x 0,7 u, cao 0,75 u |
| Vật cản, xác | EMBER-006 | 0,4 | 33,65 | 1768 | 1273 | 0,8 x 0,7 u, cao 0,75 u |
| Vật cản, đá | CUM-DA-256 | 34,02 | -22,22 | 2464 | 1396 | tròn, bán kính 1,35, cao 1,49 u |
| Vật cản, đá | CUM-DA-257 | 33,61 | -24,32 | 2477 | 1410 | tròn, bán kính 0,44, cao 0,48 u |
| Vật cản, xác | XAC-LE-003 | 41,61 | -47,12 | 2717 | 1491 | 8,19 x 3,11 u, xoay -50,28 độ, cao 2,4 u |
| Vật cản, xác | BO-LON-011 | 4 | -15 | 2174 | 1521 | 25,2 x 9,24 u, xoay -60 độ, cao 3 u |
| Vật cản, xác | XAC-LE-004 | 38,51 | -93,98 | 3057 | 1766 | 7,76 x 1,99 u, xoay -67,5 độ, cao 1,6 u |
| Lối về | Recovery Corridor | -3 | 36 | 1723 | 1279 | x từ -6 đến 0, y từ 0 đến 72 |
| Trạm | Vỏ Station Ember | -23 | 30,5 | 1610 | 1419 | x từ -40 đến -6, y từ 14 đến 47 |
| Cửa | Cửa khí | 0 | 36 | 1747 | 1263 | lòng 4 u giữa hai trụ thấp |
| Cụm mốc | Tháp Đôi | 80 | 24 | 2462 | 889 | LM-TWINSPIRE |
| Miệng ngách | 1 Túi Phao | 30 | 126 | 1280 | 603 | rộng 10 u. Phao đèn vàng chớp chậm |
| Miệng ngách | 2 Hốc Cánh Gãy | 36 | -62 | 2789 | 1604 | rộng 10 u. Mảnh cánh sơn cam |
| Hazard | H01 Mảnh trôi | 54,69 | 94,25 | 1719 | 641 | từ x 49,71 y 79,69 tới x 59,66 y 108,81 |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 6 | 35 | 1801 | 1235 |  |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 8,5 | 37 | 1805 | 1210 |  |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 9 | 34 | 1832 | 1224 |  |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 20 | 33 | 1925 | 1169 |  |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 22,5 | 31,5 | 1957 | 1164 |  |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 22,5 | 34,5 | 1933 | 1147 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 76,26 | 27,08 | 2409 | 892 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 86,25 | 22,16 | 2525 | 864 |  |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 70,74 | 25,46 | 2379 | 932 |  |
| Vật khai thác | SLV-104 Container | 74,58 | 44,55 | 2260 | 805 |  |
| Vật khai thác | SLV-104 Container | 78,59 | 52,07 | 2233 | 742 |  |
| Vật khai thác | SLV-104 Container | 21,4 | 153,71 | 997 | 497 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 17,61 | -81,2 | 2795 | 1810 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 20,05 | -79,58 | 2802 | 1788 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 22,31 | -79,36 | 2817 | 1774 |  |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 42,77 | 65,47 | 1850 | 865 |  |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 44,07 | 61,76 | 1889 | 879 |  |
| Vật khai thác | SLV-103 Khối băng | 13,2 | 63,83 | 1633 | 1037 |  |

## 02-khu-giua

Vành đai ngoài, khu Giữa. 1 u = 8 px. Đổi sang px: X = 1920 + 8 x 0,7071 x (x - y - 164), Y = 1080 - 8 x 0,5 x (x + y - 252).

| Loại | Vật | x (u) | y (u) | X ảnh (px) | Y ảnh (px) | Ghi chú |
|---|---|---|---|---|---|---|
| Vật cản, xác | BO-LON-004 | 292 | 166 | 1705 | 256 | 36,96 x 10,92 u, xoay -55 độ, cao 3 u |
| Vật cản, xác | BO-LON-005 | 327 | 121 | 2158 | 296 | 44,16 x 12,88 u, xoay 50 độ, cao 3 u |
| Vật cản, xác | XAC-LE-018 | 283,79 | 155,58 | 1718 | 331 | 6,08 x 2,15 u, xoay -21,58 độ, cao 1,6 u |
| Vật cản, xác | XAC-LE-016 | 264,9 | 174,36 | 1504 | 331 | 12,3 x 4,13 u, xoay 30,9 độ, cao 2,4 u |
| Vật cản, đá | CUM-DA-246 | 249,95 | 178,76 | 1395 | 373 | tròn, bán kính 1,43, cao 1,57 u |
| Vật cản, đá | CUM-DA-223 | 279,88 | 148,79 | 1734 | 373 | tròn, bán kính 1,1, cao 1,21 u |
| Vật cản, đá | CUM-DA-247 | 246,85 | 178,46 | 1379 | 387 | tròn, bán kính 1,41, cao 1,55 u |
| Vật cản, đá | CUM-DA-224 | 282,55 | 142,73 | 1783 | 387 | tròn, bán kính 1,6, cao 1,76 u |
| Vật cản, xác | XAC-LE-028 | 239,76 | 184,65 | 1304 | 390 | 10,34 x 3,8 u, xoay 56,55 độ, cao 2,4 u |
| Vật cản, đá | CUM-DA-222 | 278,18 | 144,78 | 1747 | 396 | tròn, bán kính 2,82, cao 3,1 u |
| Vật cản, xác | XAC-LE-014 | 289,78 | 129,39 | 1900 | 411 | 13,11 x 4,62 u, xoay -32,57 độ, cao 2,4 u |
| Vật cản, đá | CUM-DA-225 | 274,4 | 144,47 | 1727 | 413 | tròn, bán kính 0,71, cao 0,78 u |
| Vật cản, xác | XAC-LE-010 | 245,9 | 156,67 | 1497 | 478 | 6,4 x 1,64 u, xoay 85,03 độ, cao 1,6 u |
| Vật cản, đá | CUM-DA-240 | 287,52 | 115,03 | 1968 | 478 | tròn, bán kính 0,86, cao 0,94 u |
| Vật cản, đá | CUM-DA-239 | 285,02 | 114,6 | 1956 | 490 | tròn, bán kính 1,4, cao 1,54 u |
| Vật cản, đá | CUM-DA-241 | 284,67 | 110,49 | 1978 | 507 | tròn, bán kính 1,13, cao 1,24 u |
| Vật cản, đá | CUM-DA-238 | 281,6 | 112,38 | 1950 | 512 | tròn, bán kính 2,3, cao 2,53 u |
| Vật cản, xác | CUM-MOC-008 | 257,5 | 136 | 1680 | 514 | 15 x 5 u, xoay 44 độ, cao 1,6 u |
| Vật cản, xác | XAC-LE-017 | 221,41 | 165,29 | 1310 | 541 | 10,84 x 3,57 u, xoay -15,83 độ, cao 2,4 u |
| Vật cản, đá | CUM-DA-220 | 230,03 | 156,45 | 1409 | 542 | tròn, bán kính 2,17, cao 2,39 u |
| Vật cản, đá | CUM-DA-218 | 225,03 | 154,69 | 1390 | 569 | tròn, bán kính 2,78, cao 3,05 u |
| Vật cản, đá | CUM-DA-219 | 225,3 | 150,17 | 1417 | 586 | tròn, bán kính 1,31, cao 1,44 u |
| Vật cản, đá | CUM-DA-221 | 219,96 | 153,16 | 1370 | 596 | tròn, bán kính 2,23, cao 2,45 u |
| Vật cản, xác | CUM-MOC-007 | 240 | 122 | 1660 | 640 | 42 x 14 u, xoay -28 độ, cao 2,4 u |
| Vật cản, xác | CUM-MOC-009 | 214 | 139 | 1417 | 676 | 8 x 3,4 u, xoay 70 độ, cao 1,6 u |
| Vật cản, xác | BO-LON-003 | 176 | 166 | 1049 | 720 | 44 x 14 u, xoay 40 độ, cao 2,4 u |
| Vật cản, xác | XAC-LE-011 | 190,21 | 142,64 | 1261 | 757 | 12,1 x 4,61 u, xoay -53,19 độ, cao 2,4 u |
| Vật cản, xác | XAC-LE-012 | 223,07 | 97,12 | 1705 | 807 | 10,26 x 3,73 u, xoay 58,34 độ, cao 2,4 u |
| Vật cản, xác | XAC-LE-023 | 203,74 | 115,22 | 1493 | 812 | 6,46 x 2,38 u, xoay -1,45 độ, cao 1,6 u |
| Vật cản, đá | CUM-DA-228 | 175,6 | 137,35 | 1209 | 836 | tròn, bán kính 2,07, cao 2,27 u |
| Vật cản, đá | CUM-DA-229 | 171,83 | 140,25 | 1171 | 840 | tròn, bán kính 1,03, cao 1,13 u |
| Vật cản, đá | CUM-DA-226 | 169,57 | 138,41 | 1169 | 856 | tròn, bán kính 1,63, cao 1,79 u |
| Vật cản, đá | CUM-DA-227 | 171,8 | 135,4 | 1198 | 859 | tròn, bán kính 1,95, cao 2,14 u |
| Vật cản, xác | XAC-LE-025 | 172,09 | 123,76 | 1266 | 905 | 10,39 x 3,25 u, xoay -55,78 độ, cao 2,4 u |
| Vật cản, xác | SONG-TAU-001 | 230 | 34 | 2101 | 1032 | 136 x 44 u, xoay 30 độ, cao 3 u |
| Vật cản, đá | CUM-DA-251 | 130,53 | 116,75 | 1070 | 1099 | tròn, bán kính 0,82, cao 0,91 u |
| Vật cản, đá | CUM-DA-248 | 127,07 | 119,21 | 1037 | 1103 | tròn, bán kính 2, cao 2,2 u |
| Vật cản, đá | CUM-DA-249 | 128,81 | 116,54 | 1062 | 1107 | tròn, bán kính 0,82, cao 0,9 u |
| Vật cản, đá | CUM-DA-250 | 124,27 | 118,17 | 1027 | 1118 | tròn, bán kính 0,7, cao 0,78 u |
| Vật cản, xác | XAC-LE-029 | 272,92 | -39,01 | 2757 | 1152 | 14,34 x 3,84 u, xoay 9,86 độ, cao 2,4 u |
| Vật cản, xác | XAC-LE-022 | 119,43 | 112,86 | 1029 | 1159 | 10,3 x 2,88 u, xoay -11,83 độ, cao 2,4 u |
| Vật cản, đá | CUM-DA-245 | 174,95 | 45,49 | 1725 | 1206 | tròn, bán kính 1,86, cao 2,05 u |
| Vật cản, xác | XAC-LE-024 | 143,73 | 74,97 | 1381 | 1213 | 10,01 x 2,58 u, xoay 63,81 độ, cao 1,6 u |
| Vật cản, đá | CUM-DA-243 | 172,21 | 44,46 | 1715 | 1221 | tròn, bán kính 0,99, cao 1,09 u |
| Vật cản, đá | CUM-DA-242 | 168,87 | 46,46 | 1685 | 1227 | tròn, bán kính 2,6, cao 2,86 u |
| Vật cản, đá | CUM-DA-244 | 166,07 | 48,59 | 1657 | 1229 | tròn, bán kính 0,6, cao 0,66 u |
| Vật cản, xác | CUM-MOC-006 | 262 | -54,6 | 2783 | 1258 | 39 x 6,6 u, xoay 1 độ, cao 2,4 u |
| Vật cản, xác | XAC-LE-019 | 170,32 | 37,07 | 1746 | 1258 | 12,77 x 4,4 u, xoay -19,37 độ, cao 2,4 u |
| Vật cản, xác | CINDER-003 | 118 | 71 | 1258 | 1332 | 4 x 4 u, cao 2,4 u |
| Vật cản, xác | CINDER-006 | 108,5 | 64,2 | 1243 | 1397 | 6 x 3 u, xoay -25 độ, cao 1,6 u |
| Vật cản, xác | CINDER-002 | 100 | 68,75 | 1169 | 1413 | 32 x 8,5 u, cao 2,4 u |
| Vật cản, xác | XAC-LE-030 | 252,35 | -84,97 | 2900 | 1418 | 11,01 x 4,1 u, xoay -54,92 độ, cao 2,4 u |
| Vật cản, xác | CUM-MOC-005 | 222 | -56 | 2565 | 1424 | 42 x 8 u, xoay 4 độ, cao 2,4 u |
| Vật cản, xác | CINDER-004 | 100 | 60,5 | 1216 | 1446 | 14 x 9 u, cao 1,6 u |
| Vật cản, xác | XAC-LE-013 | 122,17 | 38,15 | 1468 | 1447 | 10,39 x 2,94 u, xoay 74,85 độ, cao 2,4 u |
| Vật cản, xác | XAC-LE-009 | 193,06 | -43,75 | 2332 | 1491 | 7,49 x 2,01 u, xoay -88,94 độ, cao 1,6 u |
| Vật cản, xác | XAC-LE-021 | 226,83 | -82,86 | 2744 | 1512 | 9,47 x 2,7 u, xoay 55,21 độ, cao 2,4 u |
| Vật cản, xác | XAC-LE-015 | 135,09 | 3,95 | 1734 | 1532 | 12,63 x 4,42 u, xoay 57,42 độ, cao 2,4 u |
| Vật cản, đá | CUM-DA-230 | 209,46 | -74,53 | 2599 | 1548 | tròn, bán kính 2,61, cao 2,87 u |
| Vật cản, đá | CUM-DA-231 | 204,67 | -74,81 | 2573 | 1569 | tròn, bán kính 1,91, cao 2,1 u |
| Vật cản, đá | CUM-DA-232 | 202,47 | -78,04 | 2579 | 1590 | tròn, bán kính 1,71, cao 1,88 u |
| Vật cản, xác | XAC-LE-020 | 110,92 | 11,17 | 1557 | 1600 | 7,23 x 1,83 u, xoay -61,2 độ, cao 1,6 u |
| Vật cản, đá | CUM-DA-233 | 199,57 | -80,16 | 2575 | 1610 | tròn, bán kính 1,63, cao 1,8 u |
| Vật cản, xác | BO-LON-009 | 228 | -110 | 2904 | 1616 | 44 x 12 u, xoay 14 độ, cao 2,4 u |
| Vật cản, xác | XAC-LE-027 | 161,34 | -45,55 | 2163 | 1625 | 12,96 x 3,62 u, xoay 36,32 độ, cao 2,4 u |
| Vật cản, đá | CUM-DA-236 | 151,45 | -37,82 | 2063 | 1633 | tròn, bán kính 1,84, cao 2,02 u |
| Vật cản, đá | CUM-DA-235 | 153,9 | -41,67 | 2099 | 1639 | tròn, bán kính 0,87, cao 0,96 u |
| Vật cản, đá | CUM-DA-234 | 150,97 | -41,67 | 2082 | 1651 | tròn, bán kính 1,77, cao 1,95 u |
| Vật cản, đá | CUM-DA-237 | 148,64 | -44,02 | 2082 | 1670 | tròn, bán kính 1,18, cao 1,3 u |
| Vật cản, xác | BO-LON-001 | 107 | -9 | 1648 | 1696 | 46 x 13 u, xoay -38 độ, cao 3 u |
| Vật cản, xác | BO-LON-012 | 138 | -74 | 2192 | 1832 | 34 x 12 u, xoay -55 độ, cao 2,4 u |
| Vật cản, xác | XAC-LE-026 | 78,58 | -46,55 | 1700 | 1960 | 14,96 x 4,36 u, xoay 85,24 độ, cao 2,4 u |
| Cửa | Cửa vào Station Cinder | 100 | 56 | 1241 | 1464 | rộng 4 u, mở về nam |
| Cụm mốc | Thân Tàu Dài | 222 | -56 | 2565 | 1424 | LM-LONGHULL |
| Cụm mốc | Bãi Tàu Vỡ | 240 | 122 | 1660 | 640 | LM-BROKENYARD |
| Hẻm | Hẻm Sống Tàu | 172 | 88 | 1467 | 1048 | hẹp nhất 10 u |
| Hẻm | Cổ Gãy | 304 | 98 | 2158 | 480 | hẹp nhất 12 u |
| Hẻm | Khe Đuôi | 302 | -36 | 2904 | 1024 | hẹp nhất 12 u |
| Hẻm | Hẻm Đôi Thân | 112 | -48 | 1897 | 1832 | hẹp nhất 10 u |
| Miệng ngách | 3 Khoang Kẹt | 130 | 82 | 1264 | 1240 | rộng 10 u. Cửa khoang hé, sáng bên trong |
| Miệng ngách | 4 Bụng Tàu | 214 | -44 | 2452 | 1408 | rộng 8 u. Hai lỗ thủng có đèn viền |
| Miệng ngách | 5 Boong Dưới | 196 | -66 | 2474 | 1568 | rộng 10 u. Dây đèn boong đứt |
| Miệng ngách | 6 Tháp Nghiêng | 220 | 184 | 1196 | 472 | rộng 10 u. Tháp ăng ten nghiêng ra ngoài |
| Hazard | H02 Cáp chập | 231,94 | -47,6 | 2574 | 1351 | từ x 232,17 y -50,93 tới x 231,71 y -44,27 |
| Hazard | H02 Cáp chập | 235,09 | 136,2 | 1552 | 603 | từ x 233,74 y 133,65 tới x 236,45 y 138,76 |
| Hazard | H01 Mảnh trôi | 266,88 | 142,71 | 1695 | 450 | từ x 279,47 y 133,35 tới x 254,3 y 152,07 |
| Hazard | H01 Mảnh trôi | 159,13 | -2,83 | 1908 | 1463 | từ x 162,16 y -18,87 tới x 156,1 y 13,21 |
| Hazard | H01 Mảnh trôi | 278,12 | 105,72 | 1967 | 553 | từ x 261,6 y 103,41 tới x 294,64 y 108,04 |
| Hazard | H02 Cáp chập | 210,96 | 114,44 | 1538 | 786 | từ x 207,3 y 114,53 tới x 214,62 y 114,35 |
| Hazard | H02 Cáp chập | 261,84 | -40,11 | 2700 | 1201 | từ x 265,37 y -39,49 tới x 258,3 y -40,72 |
| Hazard | H02 Cáp chập | 217,33 | 97,04 | 1673 | 830 | từ x 219,57 y 95,66 tới x 215,1 y 98,42 |
| Hazard | H02 Cáp chập | 147,74 | 73,56 | 1412 | 1203 | từ x 145,42 y 74,7 tới x 150,05 y 72,42 |
| Hazard | H03 Ống xì | 185,6 | -46,44 | 2305 | 1531 | từ x 191,6 y -46,44 tới x 179,6 y -46,44 |
| Hazard | H03 Ống xì | 123,24 | 49,74 | 1408 | 1396 | từ x 123,24 y 43,74 tới x 123,24 y 55,74 |
| Hazard | H03 Ống xì | 244,64 | -88,69 | 2878 | 1464 | từ x 248,88 y -84,45 tới x 240,4 y -92,94 |
| Beacon | Recall Beacon | 290 | 142 | 1829 | 360 | BEACON-1 |
| Bình nạp | Oxygen Cache | 115,23 | 110,15 | 1021 | 1186 | CACHE-1 |
| Bình nạp | Oxygen Cache | 196 | 206 | 936 | 480 | CACHE-2 |
| Vật khai thác | SLV-104 Container | 225,11 | -50,27 | 2550 | 1389 |  |
| Vật khai thác | SLV-104 Container | 220,59 | -50,15 | 2524 | 1406 |  |
| Vật khai thác | SLV-105 Xác cố định | 278,59 | -59,46 | 2905 | 1211 |  |
| Vật khai thác | SLV-105 Xác cố định | 228,38 | -61,26 | 2631 | 1420 |  |
| Vật khai thác | SLV-104 Container | 254,42 | 124,63 | 1726 | 572 |  |
| Vật khai thác | SLV-104 Container | 262,89 | 136,17 | 1709 | 492 |  |
| Vật khai thác | SLV-104 Container | 217,45 | 138,81 | 1437 | 663 |  |
| Vật khai thác | SLV-105 Xác cố định | 211,04 | 139,01 | 1400 | 688 |  |
| Vật khai thác | SLV-105 Xác cố định | 215,69 | 135,19 | 1448 | 684 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 216,59 | 136,99 | 1443 | 674 |  |
| Vật khai thác | SLV-105 Xác cố định | 224,22 | 30,89 | 2086 | 1068 |  |
| Vật khai thác | SLV-105 Xác cố định | 231,38 | 29,41 | 2135 | 1045 |  |
| Vật khai thác | SLV-104 Container | 152,97 | -100,63 | 2427 | 1879 |  |
| Vật khai thác | SLV-105 Xác cố định | 138,66 | -97,91 | 2331 | 1925 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 178,75 | 135,7 | 1236 | 830 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 179,9 | 137,6 | 1232 | 818 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 177,11 | 134,75 | 1232 | 841 |  |
| Vật khai thác | SLV-104 Container | 238,92 | 190,16 | 1268 | 372 |  |
| Vật khai thác | SLV-104 Container | 242,18 | 192,48 | 1273 | 349 |  |
| Vật khai thác | SLV-104 Container | 240,35 | 193,38 | 1258 | 353 |  |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 170,35 | 30,23 | 1785 | 1286 |  |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 172,41 | 32,43 | 1784 | 1269 |  |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 172,16 | 30,14 | 1796 | 1279 |  |
| Vật khai thác | SLV-103 Khối băng | 148,22 | -37,38 | 2042 | 1645 |  |
| Vật khai thác | SLV-103 Khối băng | 148,73 | -35,52 | 2035 | 1635 |  |
| Vật khai thác | SLV-105 Xác cố định | 248,6 | -78,74 | 2844 | 1409 |  |

## 03-khu-xa

Vành đai ngoài, khu Xa. 1 u = 7,8 px. Đổi sang px: X = 1920 + 7,8 x 0,7071 x (x - y - 275,8), Y = 1080 - 7,8 x 0,5 x (x + y - 431,6).

| Loại | Vật | x (u) | y (u) | X ảnh (px) | Y ảnh (px) | Ghi chú |
|---|---|---|---|---|---|---|
| Vật cản, đá | CUM-DA-001 | 443,8 | 191,16 | 1792 | 287 | tròn, bán kính 4,03, cao 3,2 u |
| Vật cản, đá | CUM-DA-006 | 438,32 | 196,26 | 1734 | 288 | tròn, bán kính 3,35, cao 3,2 u |
| Vật cản, đá | CUM-DA-009 | 447,78 | 186,48 | 1840 | 290 | tròn, bán kính 1,99, cao 2,19 u |
| Vật cản, đá | CUM-DA-011 | 432,4 | 196,72 | 1699 | 310 | tròn, bán kính 2,3, cao 2,53 u |
| Vật cản, xác | XAC-LE-036 | 453,25 | 174,84 | 1934 | 314 | 10,65 x 2,83 u, xoay -81,32 độ, cao 2,4 u |
| Vật cản, đá | CUM-DA-002 | 442,47 | 184,95 | 1819 | 316 | tròn, bán kính 2,1, cao 2,31 u |
| Vật cản, đá | CUM-DA-010 | 436,98 | 190,39 | 1759 | 316 | tròn, bán kính 2,39, cao 2,63 u |
| Vật cản, đá | CUM-DA-005 | 439,45 | 187,14 | 1790 | 320 | tròn, bán kính 1,34, cao 1,48 u |
| Vật cản, đá | CUM-DA-003 | 444,69 | 181,32 | 1851 | 322 | tròn, bán kính 2,07, cao 2,28 u |
| Vật cản, xác | BO-LON-013 | 420 | 206 | 1579 | 322 | 40 x 12 u, xoay 20 độ, cao 2,4 u |
| Vật cản, đá | CUM-DA-007 | 437,66 | 184,29 | 1796 | 338 | tròn, bán kính 1,75, cao 1,92 u |
| Vật cản, đá | CUM-DA-004 | 441,87 | 176,73 | 1861 | 351 | tròn, bán kính 3,02, cao 3,2 u |
| Vật cản, đá | CUM-DA-008 | 439,96 | 172,16 | 1876 | 376 | tròn, bán kính 1,54, cao 1,7 u |
| Vật cản, xác | XAC-LE-047 | 427,11 | 168,73 | 1824 | 439 | 9,46 x 2,47 u, xoay -68,01 độ, cao 1,6 u |
| Vật cản, đá | CUM-DA-031 | 412,67 | 173,63 | 1717 | 477 | tròn, bán kính 1,39, cao 1,52 u |
| Vật cản, đá | CUM-DA-025 | 413,83 | 169,11 | 1749 | 490 | tròn, bán kính 3,17, cao 3,2 u |
| Vật cản, đá | CUM-DA-026 | 418,37 | 164,56 | 1799 | 490 | tròn, bán kính 2,83, cao 3,11 u |
| Vật cản, đá | CUM-DA-034 | 405,82 | 167,52 | 1713 | 527 | tròn, bán kính 3,78, cao 3,2 u |
| Vật cản, đá | CUM-DA-027 | 413,58 | 159,71 | 1799 | 527 | tròn, bán kính 3,73, cao 3,2 u |
| Vật cản, xác | XAC-LE-044 | 460,18 | 111,92 | 2320 | 532 | 10,47 x 3,67 u, xoay -50,61 độ, cao 2,4 u |
| Vật cản, đá | CUM-DA-030 | 409 | 162,78 | 1757 | 533 | tròn, bán kính 1,54, cao 1,69 u |
| Vật cản, đá | CUM-DA-029 | 416,21 | 154,11 | 1844 | 539 | tròn, bán kính 2,24, cao 2,47 u |
| Vật cản, đá | CUM-DA-033 | 417,14 | 150,32 | 1870 | 550 | tròn, bán kính 1,27, cao 1,39 u |
| Vật cản, đá | CUM-DA-203 | 464,84 | 100,78 | 2407 | 557 | tròn, bán kính 1,69, cao 1,85 u |
| Vật cản, đá | CUM-DA-028 | 407 | 158,61 | 1769 | 557 | tròn, bán kính 2,86, cao 3,14 u |
| Vật cản, đá | CUM-DA-035 | 415,62 | 147,95 | 1875 | 565 | tròn, bán kính 1,23, cao 1,35 u |
| Vật cản, đá | CUM-DA-195 | 466,73 | 96,48 | 2441 | 567 | tròn, bán kính 2,84, cao 3,12 u |
| Vật cản, đá | CUM-DA-197 | 469,63 | 92,84 | 2477 | 570 | tròn, bán kính 1,64, cao 1,81 u |
| Vật cản, đá | CUM-DA-196 | 462,29 | 98,28 | 2407 | 577 | tròn, bán kính 1,78, cao 1,96 u |
| Vật cản, đá | CUM-DA-032 | 406,54 | 153,89 | 1792 | 578 | tròn, bán kính 1,45, cao 1,6 u |
| Vật cản, đá | CUM-DA-204 | 454,8 | 105,44 | 2326 | 578 | tròn, bán kính 1,3, cao 1,43 u |
| Vật cản, đá | CUM-DA-198 | 469,58 | 89,17 | 2497 | 584 | tròn, bán kính 1,84, cao 2,02 u |
| Vật cản, đá | CUM-DA-199 | 465,25 | 90,49 | 2466 | 596 | tròn, bán kính 2,27, cao 2,49 u |
| Vật cản, đá | CUM-DA-200 | 456,38 | 99,3 | 2368 | 596 | tròn, bán kính 3,98, cao 3,2 u |
| Vật cản, đá | CUM-DA-051 | 393,81 | 160,81 | 1684 | 600 | tròn, bán kính 1,56, cao 1,72 u |
| Vật cản, đá | CUM-DA-202 | 450,98 | 103,6 | 2315 | 600 | tròn, bán kính 2,51, cao 2,76 u |
| Vật cản, đá | CUM-DA-050 | 396,6 | 157,26 | 1719 | 603 | tròn, bán kính 2,57, cao 2,83 u |
| Vật cản, đá | CUM-DA-201 | 460,95 | 90,71 | 2441 | 612 | tròn, bán kính 1,72, cao 1,89 u |
| Vật cản, đá | CUM-DA-049 | 397,49 | 152,15 | 1752 | 620 | tròn, bán kính 2,47, cao 2,72 u |
| Vật cản, đá | CUM-DA-052 | 388,42 | 161,22 | 1652 | 620 | tròn, bán kính 3,58, cao 3,2 u |
| Vật cản, đá | CUM-DA-206 | 457,62 | 91,91 | 2416 | 620 | tròn, bán kính 1,73, cao 1,9 u |
| Vật cản, đá | CUM-DA-205 | 452,19 | 95,62 | 2365 | 627 | tròn, bán kính 1,52, cao 1,67 u |
| Vật cản, đá | CUM-DA-046 | 399,18 | 145,34 | 1799 | 640 | tròn, bán kính 4,14, cao 3,2 u |
| Vật cản, đá | CUM-DA-048 | 392,36 | 151,53 | 1727 | 642 | tròn, bán kính 2,63, cao 2,89 u |
| Vật cản, xác | XAC-LE-035 | 406,26 | 137,33 | 1882 | 643 | 9,37 x 2,48 u, xoay 25,61 độ, cao 1,6 u |
| Vật cản, đá | CUM-DA-047 | 391,85 | 145,83 | 1756 | 666 | tròn, bán kính 2,92, cao 3,2 u |
| Vật cản, xác | BO-LON-006 | 428 | 108 | 2164 | 673 | 40,48 x 11,96 u, xoay -66 độ, cao 3 u |
| Vật cản, đá | CUM-DA-062 | 405,05 | 129,99 | 1916 | 677 | tròn, bán kính 1,38, cao 1,52 u |
| Vật cản, đá | CUM-DA-053 | 392,38 | 139,72 | 1792 | 688 | tròn, bán kính 3,02, cao 3,2 u |
| Vật cản, đá | CUM-DA-057 | 402,04 | 127,48 | 1913 | 698 | tròn, bán kính 2,29, cao 2,52 u |
| Vật cản, đá | CUM-DA-056 | 405,96 | 123,24 | 1958 | 699 | tròn, bán kính 3,06, cao 3,2 u |
| Vật cản, đá | CUM-DA-059 | 398,37 | 129,15 | 1884 | 706 | tròn, bán kính 1,33, cao 1,47 u |
| Vật cản, đá | CUM-DA-054 | 387,92 | 138,55 | 1774 | 710 | tròn, bán kính 1,49, cao 1,64 u |
| Vật cản, đá | CUM-DA-055 | 390,29 | 136,12 | 1801 | 710 | tròn, bán kính 1,06, cao 1,17 u |
| Vật cản, đá | CUM-DA-058 | 401,2 | 121,72 | 1940 | 724 | tròn, bán kính 1,81, cao 1,99 u |
| Vật cản, đá | CUM-DA-060 | 404,46 | 118,07 | 1978 | 725 | tròn, bán kính 2,18, cao 2,4 u |
| Vật cản, đá | CUM-DA-063 | 397,82 | 120,9 | 1926 | 740 | tròn, bán kính 1,24, cao 1,37 u |
| Vật cản, đá | CUM-DA-208 | 336,04 | 181,28 | 1252 | 746 | tròn, bán kính 1,77, cao 1,95 u |
| Vật cản, đá | CUM-DA-212 | 333,76 | 183,54 | 1227 | 746 | tròn, bán kính 1,2, cao 1,32 u |
| Vật cản, đá | CUM-DA-176 | 474 | 43,14 | 2775 | 746 | tròn, bán kính 1,75, cao 1,92 u |
| Vật cản, đá | CUM-DA-061 | 401,35 | 115,53 | 1975 | 747 | tròn, bán kính 1,43, cao 1,57 u |
| Vật cản, đá | CUM-DA-217 | 330,83 | 185,37 | 1201 | 750 | tròn, bán kính 2,07, cao 2,28 u |
| Vật cản, đá | CUM-DA-175 | 469,8 | 45,26 | 2740 | 755 | tròn, bán kính 2,87, cao 3,16 u |
| Vật cản, đá | CUM-DA-023 | 383,79 | 131 | 1793 | 756 | tròn, bán kính 2,3, cao 2,53 u |
| Vật cản, đá | CUM-DA-207 | 337,92 | 176,76 | 1288 | 756 | tròn, bán kính 2,89, cao 3,18 u |
| Vật cản, đá | CUM-DA-209 | 332,93 | 180,95 | 1237 | 759 | tròn, bán kính 1,16, cao 1,27 u |
| Vật cản, đá | CUM-DA-211 | 342,78 | 170,81 | 1347 | 760 | tròn, bán kính 1,11, cao 1,23 u |
| Vật cản, đá | CUM-DA-024 | 386,24 | 126,55 | 1831 | 763 | tròn, bán kính 1,33, cao 1,46 u |
| Vật cản, đá | CUM-DA-210 | 340,2 | 172,52 | 1324 | 764 | tròn, bán kính 1,6, cao 1,76 u |
| Vật cản, đá | CUM-DA-022 | 376,21 | 135,4 | 1727 | 768 | tròn, bán kính 1,69, cao 1,86 u |
| Vật cản, đá | CUM-DA-178 | 469,31 | 40,62 | 2763 | 775 | tròn, bán kính 1,68, cao 1,85 u |
| Vật cản, đá | CUM-DA-019 | 378,56 | 131,33 | 1762 | 775 | tròn, bán kính 2,77, cao 3,04 u |
| Vật cản, đá | CUM-DA-214 | 337,32 | 172,29 | 1309 | 776 | tròn, bán kính 1,2, cao 1,32 u |
| Vật cản, đá | CUM-DA-081 | 449,79 | 58,96 | 2554 | 779 | tròn, bán kính 1,73, cao 1,91 u |
| Vật cản, đá | CUM-DA-177 | 466,23 | 42,47 | 2736 | 779 | tròn, bán kính 1,53, cao 1,69 u |
| Vật cản, đá | CUM-DA-213 | 338,7 | 169,68 | 1331 | 781 | tròn, bán kính 1,26, cao 1,39 u |
| Vật cản, đá | CUM-DA-074 | 444,12 | 64,11 | 2495 | 781 | tròn, bán kính 3,82, cao 3,2 u |
| Vật cản, đá | CUM-DA-021 | 382,84 | 125,03 | 1821 | 783 | tròn, bán kính 2,17, cao 2,39 u |
| Vật cản, đá | CUM-DA-216 | 335,65 | 170,43 | 1310 | 790 | tròn, bán kính 1,1, cao 1,21 u |
| Vật cản, đá | CUM-DA-182 | 474,55 | 30,73 | 2847 | 793 | tròn, bán kính 1,4, cao 1,54 u |
| Vật cản, đá | CUM-DA-179 | 470,51 | 34,74 | 2802 | 793 | tròn, bán kính 3,99, cao 3,2 u |
| Vật cản, đá | CUM-DA-180 | 463,11 | 41,65 | 2723 | 795 | tròn, bán kính 1,37, cao 1,5 u |
| Vật cản, đá | CUM-DA-075 | 445,9 | 58,45 | 2536 | 796 | tròn, bán kính 2,01, cao 2,21 u |
| Vật cản, đá | CUM-DA-215 | 337,81 | 166,45 | 1344 | 797 | tròn, bán kính 1,68, cao 1,85 u |
| Vật cản, xác | XAC-LE-038 | 389,09 | 114,72 | 1912 | 798 | 7,66 x 2,02 u, xoay 11,44 độ, cao 1,6 u |
| Vật cản, đá | CUM-DA-077 | 438,07 | 65,61 | 2453 | 799 | tròn, bán kính 2,27, cao 2,49 u |
| Vật cản, đá | CUM-DA-079 | 434,35 | 69,32 | 2412 | 799 | tròn, bán kính 2,65, cao 2,92 u |
| Vật cản, đá | CUM-DA-014 | 377,14 | 125,01 | 1789 | 805 | tròn, bán kính 3,35, cao 3,2 u |
| Vật cản, xác | XAC-LE-040 | 342,32 | 159,74 | 1406 | 805 | 12,64 x 4,66 u, xoay 11,63 độ, cao 2,4 u |
| Vật cản, đá | CUM-DA-183 | 463,45 | 36,54 | 2753 | 813 | tròn, bán kính 2,92, cao 3,2 u |
| Vật cản, đá | CUM-DA-082 | 443,21 | 56,16 | 2534 | 816 | tròn, bán kính 1,12, cao 1,23 u |
| Vật cản, đá | CUM-DA-013 | 371,14 | 127,98 | 1740 | 817 | tròn, bán kính 3,26, cao 3,2 u |
| Vật cản, đá | CUM-DA-076 | 439,19 | 59,65 | 2492 | 818 | tròn, bán kính 2,62, cao 2,88 u |
| Vật cản, đá | CUM-DA-181 | 468,79 | 28,79 | 2826 | 823 | tròn, bán kính 1,93, cao 2,12 u |
| Vật cản, đá | CUM-MOC-012 | 411,84 | 84,92 | 2202 | 826 | tròn, bán kính 2,85, cao 3,14 u |
| Vật cản, đá | CUM-DA-078 | 434,79 | 61,92 | 2455 | 826 | tròn, bán kính 2,05, cao 2,26 u |
| Vật cản, đá | CUM-DA-080 | 439,5 | 54,58 | 2522 | 836 | tròn, bán kính 2,3, cao 2,53 u |
| Vật cản, đá | CUM-MOC-011 | 416,77 | 77,14 | 2272 | 837 | tròn, bán kính 2,79, cao 3,07 u |
| Vật cản, đá | CUM-DA-017 | 364,2 | 129,62 | 1693 | 837 | tròn, bán kính 3,56, cao 3,2 u |
| Vật cản, đá | CUM-DA-016 | 367,57 | 125,14 | 1736 | 842 | tròn, bán kính 1,05, cao 1,16 u |
| Vật cản, đá | CUM-DA-012 | 371,3 | 120,79 | 1781 | 844 | tròn, bán kính 3,67, cao 3,2 u |
| Vật cản, đá | CUM-DA-045 | 387,23 | 102,73 | 1968 | 852 | tròn, bán kính 1,29, cao 1,42 u |
| Vật cản, đá | CUM-DA-018 | 374,23 | 114,41 | 1832 | 858 | tròn, bán kính 3,2, cao 3,2 u |
| Vật cản, đá | CUM-DA-040 | 392,2 | 93,56 | 2046 | 869 | tròn, bán kính 3,41, cao 3,2 u |
| Vật cản, đá | CUM-DA-039 | 387,11 | 97,94 | 1994 | 872 | tròn, bán kính 3,11, cao 3,2 u |
| Vật cản, đá | CUM-DA-015 | 366,77 | 116,95 | 1777 | 877 | tròn, bán kính 1,89, cao 2,08 u |
| Vật cản, đá | CUM-MOC-013 | 401,73 | 81,6 | 2164 | 878 | tròn, bán kính 3,07, cao 3,2 u |
| Vật cản, đá | CUM-MOC-019 | 413,09 | 69,96 | 2291 | 879 | tròn, bán kính 3,43, cao 3,2 u |
| Vật cản, đá | CUM-DA-038 | 379,96 | 99,23 | 1947 | 894 | tròn, bán kính 3,81, cao 3,2 u |
| Vật cản, đá | CUM-DA-020 | 361,86 | 117,19 | 1748 | 895 | tròn, bán kính 2,77, cao 3,05 u |
| Vật cản, đá | CUM-DA-043 | 372,71 | 105,58 | 1872 | 898 | tròn, bán kính 1,76, cao 1,94 u |
| Vật cản, xác | XAC-LE-034 | 429,83 | 48,31 | 2503 | 898 | 10,24 x 3,19 u, xoay 62,29 độ, cao 2,4 u |
| Vật cản, xác | CUM-MOC-010 | 402 | 74 | 2208 | 907 | 24 x 8 u, xoay 20 độ, cao 2,4 u |
| Vật cản, đá | CUM-MOC-014 | 395,41 | 79,53 | 2141 | 911 | tròn, bán kính 3,24, cao 3,2 u |
| Vật cản, đá | CUM-DA-044 | 366,71 | 107,12 | 1831 | 915 | tròn, bán kính 2,1, cao 2,31 u |
| Vật cản, đá | CUM-MOC-018 | 405,85 | 67,33 | 2266 | 918 | tròn, bán kính 3,38, cao 3,2 u |
| Vật cản, đá | CUM-DA-037 | 372,4 | 100,14 | 1900 | 920 | tròn, bán kính 3,38, cao 3,2 u |
| Vật cản, đá | CUM-DA-112 | 421,73 | 48,59 | 2457 | 929 | tròn, bán kính 1,48, cao 1,62 u |
| Vật cản, xác | XAC-LE-042 | 385,81 | 84,15 | 2063 | 930 | 8,42 x 2,98 u, xoay -85,88 độ, cao 2,4 u |
| Vật cản, xác | XAC-LE-043 | 471,8 | -1,9 | 3012 | 931 | 11,45 x 3,72 u, xoay 73 độ, cao 2,4 u |
| Vật cản, đá | CUM-DA-036 | 365,77 | 101,6 | 1856 | 940 | tròn, bán kính 3,23, cao 3,2 u |
| Vật cản, đá | CUM-DA-192 | 456,47 | 10,09 | 2861 | 944 | tròn, bán kính 3,78, cao 3,2 u |
| Vật cản, đá | CUM-DA-108 | 420,55 | 45,64 | 2467 | 945 | tròn, bán kính 1,58, cao 1,74 u |
| Vật cản, đá | CUM-MOC-017 | 399,28 | 65,63 | 2239 | 950 | tròn, bán kính 2,77, cao 3,05 u |
| Vật cản, đá | CUM-DA-190 | 451,28 | 13,39 | 2814 | 951 | tròn, bán kính 2,31, cao 2,54 u |
| Vật cản, đá | CUM-DA-042 | 367,99 | 95,62 | 1901 | 955 | tròn, bán kính 2,7, cao 2,97 u |
| Vật cản, đá | CUM-DA-089 | 414,36 | 48,52 | 2417 | 958 | tròn, bán kính 1,47, cao 1,62 u |
| Vật cản, đá | CUM-DA-067 | 374,65 | 87,76 | 1981 | 960 | tròn, bán kính 3,34, cao 3,2 u |
| Vật cản, đá | CUM-DA-105 | 423,32 | 38,51 | 2521 | 962 | tròn, bán kính 2,45, cao 2,7 u |
| Vật cản, đá | CUM-DA-041 | 358,69 | 102,12 | 1814 | 966 | tròn, bán kính 3,54, cao 3,2 u |
| Vật cản, đá | CUM-DA-104 | 418,9 | 41,35 | 2481 | 968 | tròn, bán kính 2,67, cao 2,94 u |
| Vật cản, đá | CUM-DA-092 | 403,6 | 56,29 | 2314 | 970 | tròn, bán kính 3,17, cao 3,2 u |
| Vật cản, đá | CUM-DA-085 | 411,85 | 46,86 | 2412 | 974 | tròn, bán kính 1,21, cao 1,34 u |
| Vật cản, đá | CUM-MOC-015 | 385,54 | 72,85 | 2123 | 976 | tròn, bán kính 3,66, cao 3,2 u |
| Vật cản, đá | CUM-DA-110 | 415,09 | 42,29 | 2455 | 979 | tròn, bán kính 1,09, cao 1,2 u |
| Vật cản, đá | CUM-DA-111 | 423,65 | 32,95 | 2554 | 982 | tròn, bán kính 1,42, cao 1,57 u |
| Vật cản, đá | CUM-DA-189 | 448,89 | 7,23 | 2835 | 984 | tròn, bán kính 3,9, cao 3,2 u |
| Vật cản, đá | CUM-DA-107 | 420,61 | 34,64 | 2528 | 988 | tròn, bán kính 1,84, cao 2,02 u |
| Vật cản, đá | CUM-MOC-016 | 389,02 | 65,89 | 2181 | 989 | tròn, bán kính 2,81, cao 3,09 u |
| Vật cản, đá | CUM-DA-091 | 404,56 | 49,99 | 2354 | 990 | tròn, bán kính 1,45, cao 1,59 u |
| Vật cản, đá | CUM-DA-090 | 399,23 | 54,58 | 2300 | 993 | tròn, bán kính 1,38, cao 1,52 u |
| Vật cản, đá | CUM-DA-084 | 408,07 | 45,64 | 2398 | 994 | tròn, bán kính 2,52, cao 2,77 u |
| Vật cản, đá | CUM-DA-064 | 368,52 | 84,91 | 1963 | 995 | tròn, bán kính 3,27, cao 3,2 u |
| Vật cản, đá | CUM-DA-193 | 439,46 | 13,68 | 2747 | 996 | tròn, bán kính 1,35, cao 1,48 u |
| Vật cản, đá | CUM-DA-106 | 415,7 | 37,4 | 2485 | 996 | tròn, bán kính 2,17, cao 2,38 u |
| Vật cản, đá | CUM-DA-065 | 364,59 | 88,3 | 1923 | 997 | tròn, bán kính 1,7, cao 1,87 u |
| Vật cản, đá | CUM-DA-109 | 412,46 | 39,57 | 2455 | 1000 | tròn, bán kính 1,57, cao 1,73 u |
| Vật cản, đá | CUM-DA-088 | 400,47 | 50,74 | 2328 | 1004 | tròn, bán kính 2,57, cao 2,82 u |
| Vật cản, đá | CUM-DA-184 | 440,69 | 8,2 | 2784 | 1013 | tròn, bán kính 4,01, cao 3,2 u |
| Vật cản, đá | CUM-DA-083 | 402,68 | 45,57 | 2368 | 1015 | tròn, bán kính 2,72, cao 2,99 u |
| Vật cản, đá | CUM-DA-072 | 367,55 | 78,78 | 1992 | 1023 | tròn, bán kính 2,78, cao 3,06 u |
| Vật cản, đá | CUM-DA-066 | 360,89 | 84,8 | 1922 | 1025 | tròn, bán kính 3,09, cao 3,2 u |
| Vật cản, đá | CUM-DA-068 | 355,7 | 89,41 | 1868 | 1027 | tròn, bán kính 3,6, cao 3,2 u |
| Vật cản, đá | CUM-DA-188 | 434,79 | 9,98 | 2742 | 1029 | tròn, bán kính 2,07, cao 2,28 u |
| Vật cản, đá | CUM-DA-086 | 397,93 | 46,74 | 2336 | 1029 | tròn, bán kính 1,87, cao 2,06 u |
| Vật cản, đá | CUM-DA-071 | 351,78 | 92,83 | 1827 | 1029 | tròn, bán kính 1,32, cao 1,46 u |
| Vật cản, đá | CUM-DA-087 | 394,71 | 49,32 | 2304 | 1032 | tròn, bán kính 1,83, cao 2,01 u |
| Vật cản, đá | CUM-DA-099 | 378,43 | 64 | 2133 | 1038 | tròn, bán kính 1,85, cao 2,04 u |
| Vật cản, đá | CUM-DA-185 | 434,71 | 5,62 | 2765 | 1046 | tròn, bán kính 2,14, cao 2,36 u |
| Vật cản, đá | CUM-DA-100 | 379,78 | 59,36 | 2166 | 1051 | tròn, bán kính 2,41, cao 2,65 u |
| Vật cản, đá | CUM-DA-194 | 428,95 | 9,88 | 2710 | 1052 | tròn, bán kính 3,61, cao 3,2 u |
| Vật cản, đá | CUM-DA-098 | 375,66 | 61,91 | 2129 | 1057 | tròn, bán kính 1,37, cao 1,51 u |
| Vật cản, đá | CUM-DA-093 | 371 | 65,9 | 2082 | 1059 | tròn, bán kính 4,58, cao 3,2 u |
| Vật cản, đá | CUM-DA-073 | 342,54 | 92,92 | 1776 | 1065 | tròn, bán kính 2,15, cao 2,36 u |
| Vật cản, đá | CUM-DA-069 | 350,66 | 84,34 | 1868 | 1067 | tròn, bán kính 3,22, cao 3,2 u |
| Vật cản, đá | CUM-DA-070 | 345,62 | 88,67 | 1816 | 1070 | tròn, bán kính 2,98, cao 3,2 u |
| Vật cản, đá | CUM-DA-096 | 375,62 | 58,34 | 2149 | 1071 | tròn, bán kính 1,51, cao 1,66 u |
| Vật cản, đá | CUM-DA-186 | 433,8 | -0,65 | 2795 | 1074 | tròn, bán kính 3,96, cao 3,2 u |
| Vật cản, đá | CUM-DA-094 | 364,17 | 67,76 | 2034 | 1079 | tròn, bán kính 2,26, cao 2,49 u |
| Vật cản, đá | CUM-DA-095 | 371,77 | 58,96 | 2124 | 1083 | tròn, bán kính 2,31, cao 2,54 u |
| Vật cản, đá | CUM-DA-191 | 437,47 | -7,43 | 2853 | 1086 | tròn, bán kính 3,41, cao 3,2 u |
| Vật cản, xác | XAC-LE-032 | 354,49 | 73,38 | 1949 | 1095 | 10,84 x 4 u, xoay 5,39 độ, cao 2,4 u |
| Vật cản, đá | CUM-DA-097 | 361,29 | 65,48 | 2030 | 1099 | tròn, bán kính 1,13, cao 1,25 u |
| Vật cản, đá | CUM-DA-101 | 364,04 | 62,53 | 2062 | 1100 | tròn, bán kính 2,68, cao 2,95 u |
| Vật cản, đá | CUM-DA-187 | 427,77 | -3,82 | 2779 | 1110 | tròn, bán kính 2,61, cao 2,87 u |
| Vật cản, đá | CUM-DA-102 | 358,34 | 62,81 | 2029 | 1121 | tròn, bán kính 2,72, cao 2,99 u |
| Vật cản, đá | CUM-DA-103 | 352,9 | 61,34 | 2007 | 1148 | tròn, bán kính 2,81, cao 3,09 u |
| Vật cản, xác | XAC-LE-041 | 421,17 | -14,97 | 2804 | 1179 | 12,27 x 3,59 u, xoay -78,58 độ, cao 2,4 u |
| Vật cản, xác | XAC-LE-037 | 457,76 | -55,89 | 3232 | 1196 | 8,59 x 2,96 u, xoay -39,4 độ, cao 2,4 u |
| Vật cản, xác | BO-LON-007 | 434 | -34 | 2980 | 1203 | 28,56 x 10,08 u, xoay 25 độ, cao 3 u |
| Vật cản, đá | CUM-DA-165 | 410,75 | -19,28 | 2771 | 1237 | tròn, bán kính 3,29, cao 3,2 u |
| Vật cản, đá | CUM-DA-167 | 417,04 | -26,44 | 2845 | 1240 | tròn, bán kính 1,48, cao 1,63 u |
| Vật cản, đá | CUM-DA-171 | 415,96 | -30,3 | 2860 | 1259 | tròn, bán kính 1,6, cao 1,76 u |
| Vật cản, đá | CUM-DA-164 | 410,82 | -27,01 | 2814 | 1266 | tròn, bán kính 4,34, cao 3,2 u |
| Vật cản, đá | CUM-DA-169 | 405,83 | -23,74 | 2768 | 1273 | tròn, bán kính 1,43, cao 1,57 u |
| Vật cản, đá | CUM-DA-173 | 402,01 | -22,92 | 2743 | 1285 | tròn, bán kính 2,37, cao 2,61 u |
| Vật cản, đá | CUM-DA-168 | 411,24 | -33,68 | 2853 | 1291 | tròn, bán kính 2,09, cao 2,29 u |
| Vật cản, đá | CUM-DA-174 | 404,59 | -28,03 | 2785 | 1295 | tròn, bán kính 1,06, cao 1,16 u |
| Vật cản, đá | CUM-DA-166 | 405,86 | -31,14 | 2809 | 1302 | tròn, bán kính 1,95, cao 2,15 u |
| Vật cản, đá | CUM-DA-170 | 409,83 | -37,26 | 2865 | 1310 | tròn, bán kính 1,48, cao 1,63 u |
| Vật cản, đá | CUM-DA-172 | 411,59 | -39,39 | 2886 | 1312 | tròn, bán kính 1,14, cao 1,25 u |
| Vật cản, đá | CUM-DA-114 | 442,68 | -70,84 | 3231 | 1313 | tròn, bán kính 3,8, cao 3,2 u |
| Vật cản, đá | CUM-DA-144 | 413,84 | -48,26 | 2948 | 1337 | tròn, bán kính 3,94, cao 3,2 u |
| Vật cản, đá | CUM-DA-113 | 440,18 | -78 | 3257 | 1351 | tròn, bán kính 3,48, cao 3,2 u |
| Vật cản, đá | CUM-DA-121 | 443,47 | -82,51 | 3300 | 1355 | tròn, bán kính 1,98, cao 2,17 u |
| Vật cản, đá | CUM-DA-119 | 432,42 | -72,94 | 3186 | 1361 | tròn, bán kính 2,01, cao 2,21 u |
| Vật cản, đá | CUM-DA-116 | 434,78 | -76,33 | 3218 | 1365 | tròn, bán kính 1,75, cao 1,92 u |
| Vật cản, đá | CUM-DA-145 | 409,1 | -51,42 | 2939 | 1368 | tròn, bán kính 1,56, cao 1,72 u |
| Vật cản, đá | CUM-DA-115 | 439,46 | -82,94 | 3280 | 1373 | tròn, bán kính 1,27, cao 1,4 u |
| Vật cản, đá | CUM-DA-151 | 410,39 | -54,46 | 2963 | 1375 | tròn, bán kính 1,52, cao 1,67 u |
| Vật cản, xác | XAC-LE-045 | 318,58 | 36,58 | 1954 | 1378 | 12,12 x 4,85 u, xoay 1,41 độ, cao 2,4 u |
| Vật cản, đá | CUM-DA-120 | 440,11 | -86,19 | 3302 | 1383 | tròn, bán kính 1,81, cao 2 u |
| Vật cản, đá | CUM-DA-122 | 427,95 | -74,42 | 3170 | 1384 | tròn, bán kính 2,46, cao 2,71 u |
| Vật cản, đá | CUM-DA-146 | 406,93 | -53,48 | 2938 | 1385 | tròn, bán kính 1,12, cao 1,24 u |
| Vật cản, đá | CUM-DA-117 | 436,17 | -83,37 | 3264 | 1387 | tròn, bán kính 1,76, cao 1,93 u |
| Vật cản, đá | CUM-DA-125 | 428,81 | -78,5 | 3197 | 1397 | tròn, bán kính 1,48, cao 1,63 u |
| Vật cản, đá | CUM-DA-133 | 387,46 | -37,18 | 2741 | 1397 | tròn, bán kính 1,73, cao 1,9 u |
| Vật cản, đá | CUM-DA-147 | 405,61 | -56,56 | 2948 | 1402 | tròn, bán kính 2,07, cao 2,27 u |
| Vật cản, đá | CUM-DA-132 | 387,95 | -41,34 | 2767 | 1411 | tròn, bán kính 2,37, cao 2,61 u |
| Vật cản, đá | CUM-DA-118 | 433,99 | -88,19 | 3279 | 1415 | tròn, bán kính 3,16, cao 3,2 u |
| Vật cản, đá | CUM-DA-148 | 402,33 | -57,71 | 2936 | 1419 | tròn, bán kính 1,31, cao 1,45 u |
| Vật cản, đá | CUM-DA-130 | 383,68 | -40,33 | 2737 | 1424 | tròn, bán kính 1,74, cao 1,91 u |
| Vật cản, đá | CUM-DA-149 | 399,43 | -57,39 | 2918 | 1429 | tròn, bán kính 1,3, cao 1,43 u |
| Vật cản, xác | CUM-MOC-020 | 409,17 | -67,35 | 3027 | 1430 | 38 x 8 u, xoay 40 độ, cao 2,4 u |
| Vật cản, đá | CUM-DA-124 | 428,47 | -86,81 | 3241 | 1431 | tròn, bán kính 2,34, cao 2,57 u |
| Vật cản, đá | CUM-DA-129 | 378,95 | -38,74 | 2703 | 1436 | tròn, bán kính 1,56, cao 1,72 u |
| Vật cản, đá | CUM-DA-123 | 431,11 | -91,46 | 3281 | 1439 | tròn, bán kính 1,08, cao 1,19 u |
| Vật cản, đá | CUM-DA-152 | 401,85 | -62,22 | 2958 | 1439 | tròn, bán kính 1,13, cao 1,24 u |
| Vật cản, đá | CUM-DA-150 | 398,97 | -60,55 | 2933 | 1443 | tròn, bán kính 1,8, cao 1,98 u |
| Vật cản, xác | CUM-MOC-021 | 390,83 | -52,65 | 2845 | 1444 | 38 x 8 u, xoay 40 độ, cao 2,4 u |
| Vật cản, đá | CUM-DA-127 | 379,82 | -43,82 | 2735 | 1453 | tròn, bán kính 3,28, cao 3,2 u |
| Vật cản, đá | CUM-DA-155 | 398,43 | -64,36 | 2951 | 1460 | tròn, bán kính 1,76, cao 1,94 u |
| Vật cản, đá | CUM-DA-153 | 395,48 | -61,69 | 2920 | 1461 | tròn, bán kính 1,63, cao 1,79 u |
| Vật cản, đá | CUM-DA-128 | 370,16 | -39,51 | 2658 | 1474 | tròn, bán kính 1,68, cao 1,85 u |
| Vật cản, xác | XAC-LE-039 | 412,31 | -83,51 | 3134 | 1481 | 7,93 x 2,15 u, xoay 16,85 độ, cao 1,6 u |
| Vật cản, đá | CUM-DA-154 | 393,13 | -64,7 | 2924 | 1482 | tròn, bán kính 2,04, cao 2,24 u |
| Vật cản, đá | CUM-DA-126 | 372,23 | -45,43 | 2702 | 1489 | tròn, bán kính 4,38, cao 3,2 u |
| Vật cản, đá | CUM-DA-131 | 367,03 | -40,73 | 2648 | 1491 | tròn, bán kính 1,23, cao 1,35 u |
| Vật cản, xác | XAC-LE-046 | 315,77 | 1,4 | 2133 | 1526 | 5,88 x 1,81 u, xoay -88,18 độ, cao 1,6 u |
| Vật cản, đá | CUM-DA-142 | 383,2 | -71,37 | 2906 | 1547 | tròn, bán kính 2,04, cao 2,25 u |
| Vật cản, đá | CUM-DA-162 | 400,28 | -92,91 | 3119 | 1564 | tròn, bán kính 1,46, cao 1,61 u |
| Vật cản, đá | CUM-DA-141 | 379,99 | -76,46 | 2916 | 1579 | tròn, bán kính 3,78, cao 3,2 u |
| Vật cản, đá | CUM-DA-160 | 394,8 | -94,62 | 3098 | 1593 | tròn, bán kính 4, cao 3,2 u |
| Vật cản, đá | CUM-DA-163 | 399,88 | -101,75 | 3166 | 1601 | tròn, bán kính 2,97, cao 3,2 u |
| Vật cản, đá | CUM-DA-161 | 389,97 | -92,23 | 3058 | 1602 | tròn, bán kính 1,27, cao 1,4 u |
| Vật cản, đá | CUM-DA-139 | 380,88 | -83,4 | 2960 | 1603 | tròn, bán kính 3,09, cao 3,2 u |
| Vật cản, đá | CUM-DA-159 | 394,13 | -101,37 | 3132 | 1621 | tròn, bán kính 2,48, cao 2,73 u |
| Vật cản, đá | CUM-DA-138 | 378,2 | -87,11 | 2965 | 1628 | tròn, bán kính 1,2, cao 1,31 u |
| Vật cản, đá | CUM-DA-158 | 396,01 | -105,12 | 3163 | 1629 | tròn, bán kính 1,57, cao 1,73 u |
| Vật cản, đá | CUM-DA-137 | 377,51 | -90,62 | 2981 | 1644 | tròn, bán kính 2,05, cao 2,26 u |
| Vật cản, đá | CUM-DA-157 | 393,96 | -107,69 | 3166 | 1647 | tròn, bán kính 1,33, cao 1,46 u |
| Vật cản, đá | CUM-DA-134 | 372,67 | -86,62 | 2932 | 1648 | tròn, bán kính 3,91, cao 3,2 u |
| Vật cản, xác | XAC-LE-033 | 384,45 | -98,71 | 3064 | 1649 | 7 x 2,09 u, xoay 46,6 độ, cao 1,6 u |
| Vật cản, đá | CUM-DA-136 | 365,88 | -83,2 | 2876 | 1661 | tròn, bán kính 3,33, cao 3,2 u |
| Vật cản, xác | BO-LON-008 | 338 | -56 | 2572 | 1663 | 54 x 14 u, xoay -35 độ, cao 3 u |
| Vật cản, đá | CUM-DA-140 | 375,73 | -94,02 | 2990 | 1665 | tròn, bán kính 1,56, cao 1,72 u |
| Vật cản, đá | CUM-DA-156 | 387,8 | -108,43 | 3136 | 1674 | tròn, bán kính 4,69, cao 3,2 u |
| Vật cản, đá | CUM-DA-135 | 370,74 | -92,49 | 2954 | 1678 | tròn, bán kính 1,91, cao 2,1 u |
| Vật cản, đá | CUM-DA-143 | 366,21 | -89,61 | 2913 | 1684 | tròn, bán kính 2,96, cao 3,2 u |
| Vật cản, xác | XAC-LE-031 | 327,51 | -88,93 | 2696 | 1833 | 7,13 x 2,79 u, xoay -50,13 độ, cao 2,4 u |
| Tường | Rạn vụn | 484 | 48 | 2804 | 688 | x từ 480 đến 488, y từ -48 đến 144, chặn cứng |
| Cụm mốc | Vương Miện Đá | 402 | 74 | 2208 | 907 | LM-STONECROWN |
| Cụm mốc | Kho Lạnh | 409,17 | -67,35 | 3027 | 1430 | LM-COLDVAULT |
| Hẻm | Cổ Gãy | 304 | 98 | 1535 | 1195 | hẹp nhất 12 u |
| Hẻm | Khe Đuôi | 302 | -36 | 2263 | 1726 | hẹp nhất 12 u |
| Miệng ngách | 7 Mắt Đá | 376 | 152 | 1634 | 704 | rộng 10 u. Quặng sáng trong khe đá |
| Miệng ngách | 8 Hang Sáng | 460 | 52 | 2649 | 766 | rộng 10 u. Ánh xanh của Driftlife |
| Miệng ngách | 9 Đuôi Móc | 368 | -104 | 3002 | 1734 | rộng 10 u. Tia chập của Cáp chập |
| Miệng ngách | 10 Khe Rạn | 460 | -10 | 2991 | 1008 | rộng 10 u. Vệt sáng rò qua Rạn vụn |
| Hazard | H02 Cáp chập | 417,62 | 73,02 | 2299 | 850 | từ x 414,96 y 74,2 tới x 420,27 y 71,84 |
| Hazard | H02 Cáp chập | 401,92 | -82,84 | 3073 | 1519 | từ x 400,09 y -80,65 tới x 403,76 y -85,02 |
| Hazard | H02 Cáp chập | 397,38 | -37,12 | 2795 | 1358 | từ x 399,52 y -39,68 tới x 395,24 y -34,57 |
| Hazard | H01 Mảnh trôi | 362,73 | 8,03 | 2355 | 1317 | từ x 364,35 y -10,77 tới x 361,1 y 26,82 |
| Hazard | H01 Mảnh trôi | 378,16 | 13,71 | 2409 | 1235 | từ x 371 y -1,52 tới x 385,32 y 28,94 |
| Hazard | H01 Mảnh trôi | 448,5 | 31,59 | 2698 | 891 | từ x 460,47 y 19,23 tới x 436,52 y 43,95 |
| Hazard | H01 Mảnh trôi | 429,37 | 173,51 | 1810 | 412 | từ x 442,88 y 162,45 tới x 415,86 y 184,57 |
| Hazard | H01 Mảnh trôi | 461,73 | -0,22 | 2947 | 963 | từ x 449,8 y -12,89 tới x 473,66 y 12,45 |
| Hazard | H02 Cáp chập | 411,85 | 135,31 | 1924 | 629 | từ x 410,7 y 137,7 tới x 412,99 y 132,92 |
| Hazard | H02 Cáp chập | 346,34 | 76,97 | 1885 | 1112 | từ x 348,64 y 75,08 tới x 344,04 y 78,87 |
| Hazard | H02 Cáp chập | 427,05 | -17,43 | 2850 | 1166 | từ x 423,98 y -18,05 tới x 430,12 y -16,81 |
| Hazard | H02 Cáp chập | 312,88 | 42,15 | 1892 | 1379 | từ x 312,96 y 39,22 tới x 312,81 y 45,08 |
| Hazard | H03 Ống xì | 463,75 | -11,43 | 3020 | 999 | từ x 467,99 y -7,18 tới x 459,51 y -15,67 |
| Hazard | H03 Ống xì | 391,54 | 107,69 | 1964 | 816 | từ x 391,54 y 113,69 tới x 391,54 y 101,69 |
| Hazard | H03 Ống xì | 366,39 | 73,89 | 2012 | 1046 | từ x 360,39 y 73,89 tới x 372,39 y 73,89 |
| Hazard | H02 Cáp chập | 338,81 | -95,41 | 2794 | 1814 | từ x 339,5 y -98,46 tới x 338,11 y -92,36 |
| Beacon | Recall Beacon | 350,09 | 66,62 | 1962 | 1138 | BEACON-2 |
| Beacon | Recall Beacon | 423,08 | -87,62 | 3216 | 1455 | BEACON-3 |
| Bình nạp | Oxygen Cache | 464 | -48 | 3223 | 1141 | CACHE-3 |
| Bình nạp | Oxygen Cache | 430 | 186 | 1745 | 361 | CACHE-4 |
| Vật khai thác | SLV-102 Mỏ quặng | 387,38 | 62,05 | 2193 | 1010 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 414,44 | 80,66 | 2240 | 832 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 383,78 | 77,2 | 2090 | 965 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 384,72 | 66,28 | 2155 | 1004 |  |
| Vật khai thác | SLV-103 Khối băng | 416,92 | 66,53 | 2331 | 878 |  |
| Vật khai thác | SLV-103 Khối băng | 421,06 | 76,36 | 2300 | 823 |  |
| Vật khai thác | SLV-104 Container | 388,37 | -61,39 | 2879 | 1488 |  |
| Vật khai thác | SLV-104 Container | 379,78 | -55,03 | 2797 | 1497 |  |
| Vật khai thác | SLV-105 Xác cố định | 385,1 | -50,48 | 2801 | 1458 |  |
| Vật khai thác | SLV-105 Xác cố định | 395,02 | -41,3 | 2805 | 1384 |  |
| Vật khai thác | SLV-103 Khối băng | 422,17 | -64,17 | 3081 | 1367 |  |
| Vật khai thác | SLV-103 Khối băng | 351,2 | 167,52 | 1412 | 740 |  |
| Vật khai thác | SLV-103 Khối băng | 348,83 | 168,85 | 1392 | 744 |  |
| Vật khai thác | SLV-103 Khối băng | 347,4 | 171,28 | 1370 | 740 |  |
| Vật khai thác | SLV-105 Xác cố định | 314,12 | -110,44 | 2740 | 1969 |  |
| Vật khai thác | SLV-105 Xác cố định | 322,38 | -80,69 | 2622 | 1821 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 418,62 | 31,82 | 2532 | 1007 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 415,66 | 32,43 | 2513 | 1016 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 419,06 | 29,63 | 2547 | 1013 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 401,97 | -98,36 | 3158 | 1579 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 403,3 | -96,64 | 3156 | 1567 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 403,81 | -98,34 | 3168 | 1572 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 429,22 | -7,32 | 2807 | 1118 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 427,11 | -10,24 | 2811 | 1137 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 428,73 | -9,57 | 2816 | 1129 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 376,32 | 70,04 | 2088 | 1022 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 378,06 | 73,27 | 2080 | 1003 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 380,19 | 69,34 | 2113 | 1010 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 408,04 | 151,28 | 1815 | 582 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 405,63 | 150,97 | 1803 | 592 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 411,57 | 152,35 | 1829 | 564 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 424,92 | 49,75 | 2468 | 912 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 422,88 | 50,89 | 2451 | 916 |  |
| Vật khai thác | SLV-102 Mỏ quặng | 424,9 | 52,41 | 2453 | 902 |  |
| Vật khai thác | SLV-103 Khối băng | 379,95 | 135,4 | 1748 | 753 |  |
| Vật khai thác | SLV-103 Khối băng | 383,56 | 136,19 | 1763 | 736 |  |
| Vật khai thác | SLV-103 Khối băng | 381,78 | 138,01 | 1743 | 736 |  |
| Vật khai thác | SLV-103 Khối băng | 377,6 | 94,15 | 1962 | 923 |  |
| Vật khai thác | SLV-103 Khối băng | 375,87 | 95,63 | 1944 | 924 |  |
| Vật khai thác | SLV-103 Khối băng | 380,81 | 92,31 | 1990 | 918 |  |
| Vật khai thác | SLV-103 Khối băng | 467,34 | 85,99 | 2502 | 605 |  |
| Vật khai thác | SLV-103 Khối băng | 465,9 | 83 | 2511 | 623 |  |
| Vật khai thác | SLV-103 Khối băng | 464,63 | 86,35 | 2485 | 614 |  |
| Vật khai thác | SLV-103 Khối băng | 435,12 | 181,94 | 1795 | 357 |  |
| Vật khai thác | SLV-103 Khối băng | 432,83 | 182,07 | 1782 | 365 |  |
| Vật khai thác | SLV-103 Khối băng | 435,22 | 178,13 | 1817 | 371 |  |
| Vật khai thác | SLV-104 Container | 461,71 | -55,46 | 3251 | 1179 |  |
| Vật khai thác | SLV-104 Container | 460,98 | -53,13 | 3234 | 1173 |  |
| Vật khai thác | SLV-104 Container | 463,49 | -58,3 | 3277 | 1183 |  |
| Vật khai thác | SLV-104 Container | 406,48 | -82,74 | 3097 | 1501 |  |
| Vật khai thác | SLV-104 Container | 407,25 | -80,81 | 3091 | 1490 |  |
| Vật khai thác | SLV-104 Container | 407,12 | -85,27 | 3115 | 1508 |  |
| Vật khai thác | SLV-104 Container | 317,97 | 40,73 | 1928 | 1364 |  |
| Vật khai thác | SLV-104 Container | 320,04 | 39,97 | 1944 | 1359 |  |
| Vật khai thác | SLV-105 Xác cố định | 425,51 | -21,52 | 2864 | 1188 |  |
| Vật khai thác | SLV-105 Xác cố định | 425,99 | -19,85 | 2858 | 1179 |  |
| Vật khai thác | SLV-105 Xác cố định | 428,62 | -22,09 | 2885 | 1178 |  |
| Vật khai thác | SLV-105 Xác cố định | 384,09 | 113,19 | 1893 | 824 |  |
| Vật khai thác | SLV-105 Xác cố định | 386,8 | 110,67 | 1922 | 823 |  |
| Vật khai thác | SLV-105 Xác cố định | 382,47 | 115,34 | 1872 | 822 |  |
| Vật khai thác | SLV-105 Xác cố định | 434,95 | 50,82 | 2517 | 869 |  |
| Vật khai thác | SLV-105 Xác cố định | 433,4 | 53,72 | 2493 | 863 |  |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 464,56 | 116,87 | 2317 | 496 |  |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 462,33 | 116,29 | 2307 | 507 |  |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 462,95 | 118,8 | 2297 | 494 |  |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 417,69 | -4,23 | 2726 | 1151 |  |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 416,81 | -6,67 | 2735 | 1164 |  |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 418,2 | -2,52 | 2719 | 1142 |  |
| Vật khai thác | SLV-104 Container | 455,95 | 174,48 | 1951 | 305 |  |
| Vật khai thác | SLV-104 Container | 455,32 | 176,51 | 1937 | 299 |  |

## 04-tong-the-chuong-1

Tổng thể map chương 1. 1 u = 5,2 px. Đổi sang px: X = 1920 + 5,2 x 0,7071 x (x - y - 196,5), Y = 1080 - 5,2 x 0,5 x (x + y - 279,5). Bảng chỉ ghi các mốc chính, vật khác xem ba khung khu.

| Loại | Vật | x (u) | y (u) | X ảnh (px) | Y ảnh (px) | Ghi chú |
|---|---|---|---|---|---|---|
| Lối về | Recovery Corridor | -3 | 36 | 1054 | 1721 | x từ -6 đến 0, y từ 0 đến 72 |
| Trạm | Vỏ Station Ember | -23 | 30,5 | 1001 | 1787 | x từ -40 đến -6, y từ 14 đến 47 |
| Cửa | Cửa khí | 0 | 36 | 1065 | 1713 | lòng 4 u giữa hai trụ thấp |
| Cửa | Cửa vào Station Cinder | 100 | 56 | 1359 | 1401 | rộng 4 u, mở về nam |
| Tường | Rạn vụn | 484 | 48 | 2801 | 424 | x từ 480 đến 488, y từ -48 đến 144, chặn cứng |
| Cụm mốc | Tháp Đôi | 80 | 24 | 1403 | 1536 | LM-TWINSPIRE |
| Cụm mốc | Thân Tàu Dài | 222 | -56 | 2220 | 1375 | LM-LONGHULL |
| Cụm mốc | Bãi Tàu Vỡ | 240 | 122 | 1631 | 866 | LM-BROKENYARD |
| Cụm mốc | Vương Miện Đá | 402 | 74 | 2404 | 569 | LM-STONECROWN |
| Cụm mốc | Kho Lạnh | 409,17 | -67,35 | 2950 | 918 | LM-COLDVAULT |
| Hẻm | Hẻm Sống Tàu | 172 | 88 | 1506 | 1131 | hẹp nhất 10 u |
| Hẻm | Cổ Gãy | 304 | 98 | 1955 | 762 | hẹp nhất 12 u |
| Hẻm | Khe Đuôi | 302 | -36 | 2440 | 1115 | hẹp nhất 12 u |
| Hẻm | Hẻm Đôi Thân | 112 | -48 | 1786 | 1640 | hẹp nhất 10 u |
| Miệng ngách | 1 Túi Phao | 30 | 126 | 844 | 1401 | rộng 10 u. Phao đèn vàng chớp chậm |
| Miệng ngách | 2 Hốc Cánh Gãy | 36 | -62 | 1558 | 1874 | rộng 10 u. Mảnh cánh sơn cam |
| Miệng ngách | 3 Khoang Kẹt | 130 | 82 | 1374 | 1256 | rộng 10 u. Cửa khoang hé, sáng bên trong |
| Miệng ngách | 4 Bụng Tàu | 214 | -44 | 2146 | 1365 | rộng 8 u. Hai lỗ thủng có đèn viền |
| Miệng ngách | 5 Boong Dưới | 196 | -66 | 2161 | 1469 | rộng 10 u. Dây đèn boong đứt |
| Miệng ngách | 6 Tháp Nghiêng | 220 | 184 | 1330 | 756 | rộng 10 u. Tháp ăng ten nghiêng ra ngoài |
| Miệng ngách | 7 Mắt Đá | 376 | 152 | 2021 | 434 | rộng 10 u. Quặng sáng trong khe đá |
| Miệng ngách | 8 Hang Sáng | 460 | 52 | 2698 | 476 | rộng 10 u. Ánh xanh của Driftlife |
| Miệng ngách | 9 Đuôi Móc | 368 | -104 | 2933 | 1120 | rộng 10 u. Tia chập của Cáp chập |
| Miệng ngách | 10 Khe Rạn | 460 | -10 | 2926 | 637 | rộng 10 u. Vệt sáng rò qua Rạn vụn |
| Beacon | Recall Beacon | 290 | 142 | 1742 | 684 | BEACON-1 |
| Beacon | Recall Beacon | 350,09 | 66,62 | 2240 | 723 | BEACON-2 |
| Beacon | Recall Beacon | 423,08 | -87,62 | 3075 | 935 | BEACON-3 |
| Bình nạp | Oxygen Cache | 115,23 | 110,15 | 1216 | 1221 | CACHE-1 |
| Bình nạp | Oxygen Cache | 196 | 206 | 1161 | 762 | CACHE-2 |
| Bình nạp | Oxygen Cache | 464 | -48 | 3080 | 725 | CACHE-3 |
| Bình nạp | Oxygen Cache | 430 | 186 | 2095 | 205 | CACHE-4 |

## 05-cinder-bay-khu

Station Cinder, đủ bảy khu. 1 u = 40 px. Đổi sang px: X = 1920 + 40 x 0,7071 x (x - y - 20), Y = 1080 - 40 x 0,5 x (x + y - 44). Vùng chơi: x từ 0 đến 64, y từ 0 đến 24, gốc ở góc tây nam.

| Loại | Vật | x (u) | y (u) | X ảnh (px) | Y ảnh (px) | Ghi chú |
|---|---|---|---|---|---|---|
| Hazard | H01 Mảnh trôi | 19 | 2 | 1835 | 1540 | từ x 13 y 2 tới x 25 y 2 |
| Hazard | H01 Mảnh trôi | 19,5 | 10 | 1623 | 1370 | từ x 25 y 10 tới x 14 y 10 |
| Hazard | H02 Cáp chập | 44 | 10 | 2316 | 880 | từ x 42 y 10 tới x 46 y 10 |
| Hazard | H02 Cáp chập | 52 | 2 | 2769 | 880 | từ x 50 y 2 tới x 54 y 2 |
| Khu | C1 Cửa khí hỏng | 4 | 6 | 1298 | 1760 | x từ 0 đến 8, y từ 0 đến 12 |
| Khu | C2 Hành lang trục | 24 | 6 | 1863 | 1360 | x từ 8 đến 40, y từ 0 đến 12 |
| Khu | C3 Khoang ngủ đông trái | 16 | 18 | 1298 | 1280 | x từ 8 đến 24, y từ 12 đến 24 |
| Khu | C5 Khoang ngủ đông phải | 33 | 18 | 1779 | 940 | x từ 26 đến 40, y từ 12 đến 24 |
| Khu | C6 Khoang máy | 48 | 6 | 2542 | 880 | x từ 40 đến 56, y từ 0 đến 12 |
| Khu | C7 Khoang lái | 60 | 12 | 2712 | 520 | x từ 56 đến 64, y từ 0 đến 24 |
| Khu | C4 Vách sập | 25 | 18 | 1552 | 1100 | x từ 24 đến 26, y từ 12 đến 24, rắn, có khe nứt nhìn sang C5 |
| Phần đặc | Khoang sập kín phía tây | 4 | 18 | 958 | 1520 | x từ 0 đến 8, y từ 12 đến 24 |
| Phần đặc | Khoang sập kín phía đông | 48 | 18 | 2203 | 640 | x từ 40 đến 56, y từ 12 đến 24 |
| Cửa | Cửa ra The Wake | 0 | 6 | 1185 | 1840 | rộng 4 u |
| Cửa | Lối nối C2 sang C3 | 11,5 | 12 | 1340 | 1490 | rộng 3 u |
| Cửa | D1 Cửa khóa nguồn | 30 | 12 | 1863 | 1120 | rộng 6 u, mở bằng TOL-401 |
| Cửa | D2 Cửa khoang máy | 40 | 6 | 2316 | 1040 | rộng 6 u, mở theo mốc C1.8 |
| Cửa | Lối C1 sang C2 | 8 | 6 | 1411 | 1680 | rộng 4 u |
| Cửa | Cửa C6 sang C7 | 56 | 10 | 2655 | 640 | y từ 8,5 đến 11,5, rộng 3 u, mở khi hạ Scrapmaw |
| Vật | Buồng Ingrid | 16 | 15 | 1383 | 1340 | cỡ khối 1,6 x 0,8 u là tạm |
| Vật | Buồng tắt M1 | 20 | 15 | 1496 | 1260 | cỡ khối 1,6 x 0,8 u là tạm |
| Vật | Khe M4 | 12 | 20 | 1128 | 1320 |  |
| Vật khai thác | Hòm SLV-111 | 22 | 21,5 | 1368 | 1090 |  |
| Vật khai thác | Hòm SLV-111 | 37 | 9,5 | 2132 | 1030 |  |
| Vật | Buồng Linh | 36 | 19 | 1835 | 860 | cỡ khối 1,6 x 0,8 u là tạm |
| Vật | Buồng tắt M2 | 30 | 21 | 1609 | 940 | cỡ khối 1,6 x 0,8 u là tạm |
| Vật khai thác | Hòm BPR-112 | 38 | 14,5 | 2019 | 910 |  |
| Vật | Lõi năng lượng | 48 | 6 | 2542 | 880 |  |
| Vật | Neo bắc | 48 | 12 | 2373 | 760 |  |
| Vật | Neo nam | 48 | 0 | 2712 | 1000 |  |
| Vật | Neo đông | 56 | 6 | 2769 | 720 |  |
| Vật khai thác | Kho SLV-112 | 54,9 | 3,9 | 2797 | 784 |  |
| Vật | Khe M3 | 60 | 18 | 2542 | 400 |  |
| Vật | Khe V1 | 58 | 13 | 2627 | 540 |  |
| Vật khai thác | Hòm SLV-111 | 62 | 21 | 2514 | 300 |  |
| Beacon | Beacon B1 | 4 | 4 | 1354 | 1800 | vòng nét đứt là tầm kích 1,5 u |
| Beacon | Beacon B3 | 34 | 4 | 2203 | 1200 | vòng nét đứt là tầm kích 1,5 u |
| Beacon | Beacon B2 | 60 | 4 | 2938 | 680 | vòng nét đứt là tầm kích 1,5 u |

## 06-ember

Station Ember. 1 u = 72 px. Đổi sang px: X = 1920 + 72 x 0,7071 x (x - y - 8), Y = 1080 - 72 x 0,5 x (x + y). Gốc (0, 0) là tâm trung tâm kết nối, không phải gốc của The Wake.

| Loại | Vật | x (u) | y (u) | X ảnh (px) | Y ảnh (px) | Ghi chú |
|---|---|---|---|---|---|---|
| Vật | Buồng ngủ đông 1 | -5,35 | 12,3 | 614 | 830 | trong KH01, 0,9 x 1,5 u |
| Vật | Buồng ngủ đông 2 | -4,2 | 12,3 | 673 | 788 | trong KH01, 0,9 x 1,5 u |
| Vật | Buồng ngủ đông 3 | -3,05 | 12,3 | 731 | 747 | trong KH01, 0,9 x 1,5 u |
| Vật | Buồng ngủ đông 4 | -1,9 | 12,3 | 790 | 706 | trong KH01, 0,9 x 1,5 u |
| Vật | Van làm mát | 11,74 | -8,91 | 2564 | 978 | trong KH07 |
| Vật | Fabricator | 10,25 | -10,39 | 2564 | 1085 | trong KH07 |
| Vật | Máy nén | 8,66 | -11,99 | 2564 | 1200 | trong KH07 |
| Vật | Quầy | 11,67 | -11,81 | 2708 | 1085 | trong KH07 |
| Cửa | Trung tâm sang KH01 | -3 | 6,6 | 1024 | 950 | rộng 1,4 u |
| Cửa | Trung tâm sang KH05 | 3 | 6,6 | 1329 | 734 | rộng 1,4 u |
| Cửa | Trung tâm sang KH02 | 7,1 | 2,2 | 1762 | 745 | rộng 1,4 u |
| Cửa | Trung tâm sang KH03 | 7,1 | -2,2 | 1986 | 904 | rộng 1,4 u |
| Cửa | Trung tâm sang KH06 | 3 | -6,6 | 2001 | 1210 | rộng 1,4 u |
| Cửa | Trung tâm sang KH04 | -3 | -6,6 | 1696 | 1426 | rộng 1,4 u |
| Cửa | Trung tâm sang KH13 | -7,1 | -1,6 | 1233 | 1393 | rộng 1,4 u |
| Cửa | Trung tâm sang KH07 | 6,51 | -6,51 | 2175 | 1080 | rộng 1,4 u |
| Cửa | Cửa khí ra The Wake | 13 | 2,6 | 2042 | 518 | vòng cửa rộng 1,9 u |
| Dock | Dock 1 | 16,4 | -10,75 | 2895 | 876 | mép sàn Cảng |
| Dock | Dock 2 | 17,61 | -17,61 | 3306 | 1080 | mép sàn Cảng |
| Dock | Dock 3 | 10,75 | -16,4 | 2895 | 1284 | mép sàn Cảng |
| Khoang | KH01 Buồng ngủ đông, hồi sức | -3,25 | 10,3 | 823 | 826 | 6 x 6 u, hoạt động từ đầu |
| Khoang | KH05 Xưởng | 3,25 | 10,3 | 1154 | 592 | 6 x 6 u, lúc đầu hỏng, sửa trong chương 1 |
| Khoang | KH02 Cửa khí | 10,4 | 2,6 | 1910 | 612 | 5,2 x 4,8 u, hoạt động từ đầu |
| Khoang | KH03 Kho | 10,4 | -2,6 | 2175 | 799 | 5,2 x 4,8 u, hoạt động từ đầu |
| Khoang | KH06 Khoang liên lạc, Shop | 3,25 | -10,3 | 2203 | 1334 | 6 x 6 u, lúc đầu hỏng, sửa trong chương 1 |
| Khoang | KH04 Khoang neo | -3,25 | -10,3 | 1872 | 1568 | 6 x 6 u, lúc đầu hỏng, sửa trong chương 1 |
| Khoang | KH13 Động cơ chính | -11,3 | -2 | 1039 | 1559 | 7 x 7 u, lúc đầu hỏng, sửa trong chương 1 |
| Khoang | KH07 Cảng | 12,76 | -12,76 | 2812 | 1080 | bát giác lệch, 13,7 u ngang màn x 8 u chiều sâu, lúc đầu hỏng, sửa trong chương 1 |
| Khoang | Trung tâm kết nối | 0 | 0 | 1513 | 1080 | 13 x 12 u, vát góc 2,5 u |
