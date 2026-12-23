# Khung tọa độ map chương 1

Xuất từ greybox web ngày 24/12, map dự phòng, góc camera như trong game. Ảnh 3840 x 2160. Dùng để đặt đúng chỗ và đúng tỉ lệ, không phải mẫu hình khối hay màu.

| Khung | px mỗi u | Vẽ gì |
|---|---|---|
| `01-khu-gan.png` | 27 | Ember Mooring, Recovery Corridor, cửa khí |
| `02-khu-giua.png` | 27 | Lối vào Station Cinder, Oxygen Cache |
| `03-khu-xa.png` | 27 | Recall Beacon, Rạn vụn |
| `04-tong-the-chuong-1.png` | 13,5 | Cả map và vị trí Station Ember |
| `05-cinder-bay-khu.png` | 40 | C1 đến C7 |
| `06-ember.png` | 72 | Các khoang MVP, cửa, dock |

Cách đọc:

- 1 u là 1 đơn vị Unity, Việt cao 1 u. Trong game 1 u = 108 px ở 1080p.
- (x, y) là mặt sàn, y là trục Z của Unity. +x lên phải, +y lên trái.
- Vật cao h u thì nâng lên trên màn: h x px mỗi u x 0,7071. X, Y trong bảng là điểm chân vật, giữa đáy.
- Hazard tô đặc là đang bật ở map dự phòng. Nét đứt là chỗ có thể bật ở chuyến khác, tranh không cần vẽ.
- Trong game, map ngoài được ghép lại mỗi chuyến. Cố định chỉ có Ember Mooring, lối vào Cinder, Recovery Corridor và Rạn vụn.

## Số còn tạm

Khung khớp `map.md` mục 6.4 và 6.5 bản 24/12.

- Recovery Corridor rộng 6 u, chờ TBD-07. Đổi thì vỏ trạm Ember dời theo.
- Cửa khí của Ember vẽ rộng 4 u, GDD chưa ghi.
- Rạn vụn vẽ y từ 0 đến 72. Trong greybox nó kéo dài thêm hai đầu để che mép màn.
- Khung 06 lấy từ `../tram/ember_hinh.py`. Cỡ khoang và chỗ cửa là đề xuất (TBD-20, TBD-24). Cụm khoang trên tờ 04 là khung 06 dời đi: x trừ 25,4, y cộng 33,4, để cửa khí nằm ngang y = 36.

Xuất lại: chạy `python -m http.server 8796 --bind 127.0.0.1` ở gốc repo, mở `http://127.0.0.1:8796/art/C/16-concept-art-v2/khung-map/khung.html`, lưu từng ảnh. Bảng dưới lấy từ biến `bang` của trang. `ember.json` chép số từ `ember_hinh.py`, đổi file đó thì chép lại.

## 01-khu-gan

Vành đai ngoài, khu Gần. 1 u = 27 px. Đổi sang px: X = 1920 + 27 x 0,7071 x (x - y + 20), Y = 1080 - 27 x 0,5 x (x + y - 52). Vùng chơi: x từ 0 đến 40, y từ 0 đến 72.

| Loại | Vật | x (u) | y (u) | X ảnh (px) | Y ảnh (px) | Ghi chú |
|---|---|---|---|---|---|---|
| Hazard, chỗ có thể có | H01 Mảnh trôi | 20 | 5,8 | 2573 | 1434 | từ x 2 y 5,8 tới x 38 y 5,8 |
| Hazard, chỗ có thể có | H03 Ống xì | 27,9 | 16 | 2529 | 1189 | từ x 21,9 y 16 tới x 33,9 y 16 |
| Hazard, chỗ có thể có | H01 Mảnh trôi | 20 | 53 | 1672 | 797 | từ x 2 y 53 tới x 38 y 53 |
| Lối về | Recovery Corridor | -3 | 36 | 1557 | 1337 | x từ -6 đến 0, y từ 0 đến 72. Bề rộng 6 u là số tạm, TBD-07 |
| Trạm | Vỏ Station Ember | -23 | 30,5 | 1280 | 1681 | x từ -40 đến -6, y từ 14 đến 47 |
| Cửa | Cửa khí | 0 | 36 | 1615 | 1296 | điểm ra vào (0, 36). Bề rộng 4 u trên hình là tạm, GDD chưa ghi |
| Vật cản, xác | G-M02:V1 | 4,5 | 1,2 | 2365 | 1705 | 9 x 4,4 u, cao 2,4 u |
| Vật cản, xác | G-M02:V2 | 15 | 0,85 | 2572 | 1568 | 12 x 2,7 u, cao 2,4 u |
| Vật cản, xác | G-M02:V3 | 25 | 1,3 | 2754 | 1427 | 8 x 4,6 u, cao 2,4 u |
| Vật cản, xác | G-M02:V4 | 34,5 | 1,1 | 2940 | 1301 | 11 x 3 u, cao 2,4 u |
| Vật cản, xác | G-M02:V5 | 15,5 | 13,6 | 2338 | 1389 | 13 x 2 u, xoay 22 độ, cao 1,6 u |
| Vật cản, đá | G-M02:V6 | 30,5 | 11,4 | 2666 | 1216 | tròn, bán kính 1,2, cao 1,32 u |
| Vật cản, xác | G-M02:V7 | 37 | 22,7 | 2575 | 976 | 6 x 2,6 u, cao 2,4 u |
| Vật cản, xác | AN-EMBER:V1 | 11 | 41,5 | 1720 | 1073 | 3 x 1,4 u, cao 1,2 u |
| Vật cản, xác | AN-EMBER:V2 | 11 | 30,5 | 1930 | 1222 | 3 x 1,4 u, cao 1,2 u |
| Vật cản, đá | AN-EMBER:V3 | 29 | 41,5 | 2063 | 830 | tròn, bán kính 1,4, cao 1,54 u |
| Vật cản, đá | AN-EMBER:V4 | 31 | 30,5 | 2311 | 952 | tròn, bán kính 1,2, cao 1,32 u |
| Vật cản, xác | G-M03:V1 | 5 | 71,2 | 1038 | 753 | 10 x 2,8 u, cao 2,4 u |
| Vật cản, xác | G-M03:V2 | 18 | 71 | 1290 | 581 | 16 x 4 u, cao 2,4 u |
| Vật cản, xác | G-M03:V3 | 33 | 71,2 | 1573 | 375 | 14 x 2,4 u, cao 2,4 u |
| Vật cản, xác | G-M03:V4 | 12 | 66,5 | 1261 | 722 | 3,6 x 9 u, cao 1,6 u |
| Vật cản, xác | G-M03:V5 | 29 | 67,3 | 1571 | 482 | 6 x 7,4 u, cao 1,6 u |
| Vật cản, đá | G-M03:V6 | 20 | 59,5 | 1548 | 709 | tròn, bán kính 1,2, cao 1,32 u |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 6 | 35 | 1748 | 1229 |  |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 8,5 | 37 | 1758 | 1168 |  |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 9 | 34 | 1825 | 1202 |  |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 20 | 33 | 2054 | 1067 |  |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 22,5 | 31,5 | 2130 | 1053 |  |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 22,5 | 34,5 | 2073 | 1013 |  |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 4 | 66 | 1118 | 837 |  |
| Vật khai thác | SLV-102 Mạch quặng sắt | 6,5 | 67,5 | 1137 | 783 |  |
| Vật khai thác | SLV-102 Mạch quặng sắt | 6 | 14 | 2149 | 1512 |  |
| Vật khai thác | SLV-103 Tảng băng trôi | 8 | 16 | 2149 | 1458 |  |
| Vùng | Ember Mooring | 20 | 36 | 1996 | 1026 | x từ 0 đến 40, y từ 24 đến 48, cố định, không hazard |

## 02-khu-giua

Vành đai ngoài, khu Giữa. 1 u = 27 px. Đổi sang px: X = 1920 + 27 x 0,7071 x (x - y - 44), Y = 1080 - 27 x 0,5 x (x + y - 117). Vùng chơi: x từ 40 đến 120, y từ 0 đến 72.

| Loại | Vật | x (u) | y (u) | X ảnh (px) | Y ảnh (px) | Ghi chú |
|---|---|---|---|---|---|---|
| Hazard | H02 Cáp chập | 51,5 | 33,75 | 1419 | 1509 | từ x 51,5 y 31,5 tới x 51,5 y 36 |
| Hazard | H02 Cáp chập | 65 | 39,25 | 1572 | 1252 | từ x 65 y 43 tới x 65 y 35,5 |
| Hazard | H01 Mảnh trôi | 60 | 17,2 | 1897 | 1617 | từ x 42 y 17,2 tới x 78 y 17,2 |
| Hazard | H03 Ống xì | 58,9 | 8,9 | 2035 | 1744 | từ x 52,9 y 8,9 tới x 64,9 y 8,9 |
| Hazard, chỗ có thể có | H01 Mảnh trôi | 100 | 43,5 | 2159 | 722 | từ x 82 y 43,5 tới x 118 y 43,5 |
| Hazard, chỗ có thể có | H02 Cáp chập | 64,2 | 62,35 | 1115 | 951 | từ x 64,2 y 64,6 tới x 64,2 y 60,1 |
| Hazard, chỗ có thể có | H02 Cáp chập | 98,8 | 17,25 | 2637 | 1093 | từ x 98,8 y 20 tới x 98,8 y 14,5 |
| Vật cản, xác | G-H02:V1 | 47 | 23,4 | 1531 | 1709 | 14 x 3,2 u, cao 2,4 u |
| Vật cản, xác | G-H02:V2 | 61,5 | 23,4 | 1807 | 1513 | 15 x 2 u, cao 2,4 u |
| Vật cản, xác | G-H02:V3 | 74,5 | 23,2 | 2059 | 1341 | 11 x 3,2 u, cao 2,4 u |
| Vật cản, xác | G-H02:V4 | 45 | 0,7 | 1926 | 2043 | 10 x 3 u, cao 2,4 u |
| Vật cản, xác | G-H02:V5 | 59 | 0,45 | 2198 | 1857 | 18 x 1,5 u, cao 2,4 u |
| Vật cản, xác | G-H02:V6 | 74 | 0,7 | 2479 | 1651 | 12 x 3,4 u, cao 2,4 u |
| Vật cản, xác | G-H02:V7 | 60 | 12,1 | 1994 | 1686 | 17 x 2,4 u, cao 1,6 u |
| Vật cản, xác | G-H02:V8 | 52,2 | 8,4 | 1916 | 1841 | 1,4 x 5,6 u, cao 1,2 u |
| Vật cản, xác | G-X03:V1 | 84 | 23,25 | 2240 | 1212 | 8 x 2,5 u, cao 2,4 u |
| Vật cản, xác | G-X03:V2 | 99 | 22,5 | 2540 | 1019 | 22 x 5 u, cao 2,4 u |
| Vật cản, xác | G-X03:V3 | 115 | 23,1 | 2835 | 795 | 10 x 2,6 u, cao 2,4 u |
| Vật cản, xác | G-X03:V4 | 109 | 14,6 | 2882 | 991 | 2,2 x 12,4 u, cao 1,6 u |
| Vật cản, xác | G-X03:V5 | 101 | 9,5 | 2827 | 1168 | 14 x 2,2 u, cao 1,6 u |
| Vật cản, xác | G-H01:V1 | 44 | 45,3 | 1055 | 1454 | 8 x 6,6 u, cao 2,4 u |
| Vật cản, xác | G-H01:V2 | 54 | 44,5 | 1261 | 1330 | 12 x 9 u, cao 2,4 u |
| Vật cản, xác | G-H01:V3 | 64 | 45,75 | 1428 | 1178 | 8 x 5,5 u, cao 2,4 u |
| Vật cản, xác | G-H01:V4 | 74 | 44,75 | 1638 | 1056 | 12 x 8,5 u, cao 2,4 u |
| Vật cản, xác | G-H01:V5 | 47 | 27,25 | 1457 | 1657 | 14 x 8,5 u, cao 2,4 u |
| Vật cản, xác | G-H01:V6 | 58,5 | 25,75 | 1705 | 1522 | 9 x 4,5 u, cao 2,4 u |
| Vật cản, xác | G-H01:V7 | 71,5 | 27 | 1930 | 1330 | 17 x 8 u, cao 2,4 u |
| Vật cản, xác | G-O01:V1 | 85,5 | 24,75 | 2240 | 1171 | 11 x 2,5 u, cao 2,4 u |
| Vật cản, xác | G-O01:V2 | 100 | 25,5 | 2502 | 965 | 18 x 5 u, cao 2,4 u |
| Vật cản, xác | G-O01:V3 | 114,5 | 24,9 | 2791 | 778 | 11 x 3 u, cao 2,4 u |
| Vật cản, xác | G-O01:V4 | 92 | 32 | 2225 | 986 | 2 x 9 u, cao 1,6 u |
| Vật cản, xác | G-O01:V5 | 108 | 32 | 2531 | 770 | 2 x 9 u, cao 1,6 u |
| Vật cản, xác | G-O01:V6 | 91,2 | 36,6 | 2122 | 934 | 1,8 x 3 u, xoay -20 độ, cao 1,6 u |
| Vật cản, xác | G-O01:V7 | 108,8 | 36,6 | 2458 | 697 | 1,8 x 3 u, xoay 20 độ, cao 1,6 u |
| Vật cản, xác | G-X01:V1 | 45,5 | 71,3 | 587 | 1083 | 11 x 2,6 u, cao 2,4 u |
| Vật cản, xác | G-X01:V2 | 58,5 | 71,3 | 836 | 907 | 15 x 3,4 u, cao 2,4 u |
| Vật cản, xác | G-X01:V3 | 73 | 71,3 | 1112 | 711 | 14 x 2,2 u, cao 2,4 u |
| Vật cản, xác | G-X01:V4 | 46,5 | 48,7 | 1038 | 1374 | 13 x 2,2 u, cao 2,4 u |
| Vật cản, xác | G-X01:V5 | 61 | 48,7 | 1315 | 1179 | 16 x 3,4 u, cao 2,4 u |
| Vật cản, xác | G-X01:V6 | 74,5 | 48,7 | 1573 | 996 | 11 x 2,6 u, cao 2,4 u |
| Vật cản, xác | G-X01:V7 | 52,2 | 67,6 | 786 | 1042 | 1,6 x 6 u, cao 1,6 u |
| Vật cản, xác | G-X01:V8 | 64,2 | 67,6 | 1015 | 880 | 1,6 x 6 u, cao 1,6 u |
| Vật cản, xác | G-X01:V9 | 54,8 | 52,6 | 1122 | 1210 | 1,6 x 6 u, cao 1,6 u |
| Vật cản, xác | G-X01:V10 | 67,2 | 52,6 | 1359 | 1042 | 1,6 x 6 u, cao 1,6 u |
| Vật cản, xác | AN-CINDER:V1 | 82 | 70,5 | 1300 | 601 | 4 x 5 u, cao 2,4 u |
| Vật cản, xác | AN-CINDER:V2 | 100 | 68,75 | 1677 | 381 | 32 x 8,5 u, cao 2,4 u |
| Vật cản, xác | AN-CINDER:V3 | 118 | 71 | 1977 | 108 | 4 x 4 u, cao 2,4 u |
| Vật cản, xác | AN-CINDER:V4 | 100 | 60,5 | 1834 | 493 | 14 x 9 u, cao 1,6 u |
| Vật cản, xác | AN-CINDER:V5 | 91,5 | 64,2 | 1601 | 558 | 6 x 3 u, xoay 25 độ, cao 1,6 u |
| Vật cản, xác | AN-CINDER:V6 | 108,5 | 64,2 | 1926 | 328 | 6 x 3 u, xoay -25 độ, cao 1,6 u |
| Vật khai thác | SLV-104 Hòm kỹ thuật vỡ | 56 | 66,5 | 879 | 1006 |  |
| Vật khai thác | SLV-105 Tấm vỏ lớn | 58,2 | 67,6 | 900 | 961 |  |
| Vật khai thác | SLV-105 Tấm vỏ lớn | 60,4 | 66,4 | 965 | 948 |  |
| Vật khai thác | SLV-104 Hòm kỹ thuật vỡ | 58,2 | 34,2 | 1538 | 1412 |  |
| Vật khai thác | SLV-105 Tấm vỏ lớn | 103 | 12,5 | 2808 | 1100 |  |
| Vật khai thác | SLV-104 Hòm kỹ thuật vỡ | 105,5 | 13,5 | 2836 | 1053 |  |
| Vật khai thác | SLV-104 Hòm kỹ thuật vỡ | 75 | 9,5 | 2330 | 1519 |  |
| Vật khai thác | SLV-102 Mạch quặng sắt | 95,5 | 30 | 2330 | 965 |  |
| Bình nạp | Oxygen Cache | 103 | 18 | 2703 | 1026 |  |
| Cửa | Cửa vào Station Cinder | 100 | 56 | 1920 | 554 | cạnh nam vỏ xác 32 x 16 u, x từ 84 đến 116, y từ 56 đến 72. Cửa rộng 4 u |

## 03-khu-xa

Vành đai ngoài, khu Xa. 1 u = 27 px. Đổi sang px: X = 1920 + 27 x 0,7071 x (x - y - 108), Y = 1080 - 27 x 0,5 x (x + y - 180). Vùng chơi: x từ 120 đến 160, y từ 0 đến 72. Rạn vụn từ x = 160 đến 168.

| Loại | Vật | x (u) | y (u) | X ảnh (px) | Y ảnh (px) | Ghi chú |
|---|---|---|---|---|---|---|
| Hazard | H01 Mảnh trôi | 140 | 29 | 1977 | 1229 | từ x 122 y 29 tới x 158 y 29 |
| Hazard, chỗ có thể có | H03 Ống xì | 148,4 | 60 | 1546 | 697 | từ x 142,4 y 60 tới x 154,4 y 60 |
| Hazard, chỗ có thể có | H01 Mảnh trôi | 140 | 7,6 | 2386 | 1517 | từ x 122 y 7,6 tới x 158 y 7,6 |
| Vật cản, xác | G-X02:V1 | 124 | 0,6 | 2214 | 1828 | 8 x 2 u, cao 2,4 u |
| Vật cản, xác | G-X02:V2 | 140 | 1,6 | 2500 | 1598 | 24 x 5,2 u, cao 2,4 u |
| Vật cản, xác | G-X02:V3 | 156 | 0,6 | 2825 | 1396 | 8 x 2,4 u, cao 2,4 u |
| Vật cản, xác | G-X02:V4 | 130,5 | 17,2 | 2021 | 1516 | 6 x 1,4 u, cao 1,2 u |
| Vật cản, xác | G-X02:V5 | 150 | 17,2 | 2393 | 1253 | 7 x 1,4 u, cao 1,2 u |
| Vật cản, xác | G-X02:V6 | 128,2 | 15,9 | 2002 | 1565 | 1,4 x 1,4 u, cao 1,2 u |
| Vật cản, xác | G-X02:V7 | 152,8 | 15,9 | 2472 | 1233 | 1,4 x 1,4 u, cao 1,2 u |
| Vật cản, đá | G-M01:V1 | 130,5 | 36 | 1662 | 1262 | tròn, bán kính 2, cao 2 u |
| Vật cản, đá | G-M01:V2 | 134 | 41,9 | 1616 | 1135 | tròn, bán kính 1,8, cao 1,98 u |
| Vật cản, đá | G-M01:V3 | 146 | 41,9 | 1846 | 973 | tròn, bán kính 1,8, cao 1,98 u |
| Vật cản, đá | G-M01:V4 | 149,5 | 36 | 2025 | 1006 | tròn, bán kính 2, cao 2 u |
| Vật cản, đá | G-M01:V5 | 140 | 32,8 | 1905 | 1177 | tròn, bán kính 1,3, cao 1,43 u |
| Vật cản, xác | G-M01:V6 | 123 | 46,8 | 1313 | 1218 | 6 x 2,4 u, cao 2,4 u |
| Vật cản, xác | G-M01:V7 | 157,5 | 46 | 1987 | 763 | 5 x 4 u, cao 2,4 u |
| Vật cản, đá | G-M01:V8 | 154,5 | 46,5 | 1920 | 797 | tròn, bán kính 1,5, cao 1,65 u |
| Vật cản, xác | G-M04:V1 | 139 | 60 | 1366 | 824 | 4,6 x 4,6 u, xoay 45 độ, cao 1,6 u |
| Vật cản, đá | G-M04:V2 | 129 | 55 | 1271 | 1026 | tròn, bán kính 1,3, cao 1,43 u |
| Vật cản, đá | G-M04:V3 | 149,5 | 54 | 1681 | 763 | tròn, bán kính 1,4, cao 1,54 u |
| Vật cản, xác | G-M04:V4 | 156,8 | 49,8 | 1901 | 721 | 6,4 x 3,6 u, cao 2,4 u |
| Vật cản, xác | G-M04:V5 | 123 | 70,5 | 860 | 898 | 6 x 3 u, cao 2,4 u |
| Vật khai thác | SLV-103 Tảng băng trôi | 146 | 66 | 1385 | 648 |  |
| Vật khai thác | SLV-102 Mạch quặng sắt | 148,5 | 67 | 1414 | 601 |  |
| Vật khai thác | SLV-102 Mạch quặng sắt | 151,5 | 41,5 | 1958 | 905 |  |
| Vật khai thác | SLV-103 Tảng băng trôi | 154 | 40 | 2035 | 891 |  |
| Vật khai thác | SLV-105 Tấm vỏ lớn | 146,5 | 12 | 2426 | 1370 |  |
| Vật khai thác | SLV-104 Hòm kỹ thuật vỡ | 148,5 | 13,6 | 2434 | 1322 |  |
| Beacon | Recall Beacon | 129 | 64 | 1099 | 905 | vòng nét đứt là tầm kích 1,5 u |
| Tường | Rạn vụn | 164 | 36 | 2302 | 810 | x từ 160 đến 168, y từ 0 đến 72, chặn cứng |

## 04-tong-the-chuong-1

Tổng thể map chương 1. 1 u = 13,5 px. Đổi sang px: X = 1920 + 13,5 x 0,7071 x (x - y - 28), Y = 1080 - 13,5 x 0,5 x (x + y - 100). Vùng chơi: x từ 0 đến 160, y từ 0 đến 72. Bảng chỉ ghi các mốc chính. Vật khác tra tọa độ x, y ở ba khung khu rồi đổi bằng công thức trên.

| Loại | Vật | x (u) | y (u) | X ảnh (px) | Y ảnh (px) | Ghi chú |
|---|---|---|---|---|---|---|
| Lối về | Recovery Corridor | -3 | 36 | 1280 | 1532 | x từ -6 đến 0, y từ 0 đến 72. Bề rộng 6 u là số tạm, TBD-07 |
| Trạm | Vỏ Station Ember | -23 | 30,5 | 1142 | 1704 | x từ -40 đến -6, y từ 14 đến 47 |
| Cửa | Cửa khí | 0 | 36 | 1309 | 1512 | điểm ra vào (0, 36). Bề rộng 4 u trên hình là tạm, GDD chưa ghi |
| Bình nạp | Oxygen Cache | 103 | 18 | 2464 | 938 |  |
| Beacon | Recall Beacon | 129 | 64 | 2273 | 452 | vòng nét đứt là tầm kích 1,5 u |
| Cửa | Cửa vào Station Cinder | 100 | 56 | 2073 | 702 | cạnh nam vỏ xác 32 x 16 u, x từ 84 đến 116, y từ 56 đến 72. Cửa rộng 4 u |
| Tường | Rạn vụn | 164 | 36 | 2875 | 405 | x từ 160 đến 168, y từ 0 đến 72, chặn cứng |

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
| Vật khai thác | Kho SLV-112 | 54,7 | 1,35 | 2863 | 839 |  |
| Vật | Khe M3 | 60 | 18 | 2542 | 400 |  |
| Vật | Khe V1 | 58 | 10 | 2712 | 600 |  |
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
