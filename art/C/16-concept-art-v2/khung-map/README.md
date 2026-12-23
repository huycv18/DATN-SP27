# Khung tọa độ map chương 1

Xuất từ greybox web ngày 24/12, map dự phòng, góc camera như trong game. Ảnh 3840 x 2160. Dùng để đặt đúng chỗ và đúng tỉ lệ, không phải mẫu hình khối hay màu.

| Khung | px mỗi u | Vẽ gì |
|---|---|---|
| `01-khu-gan.png` | 20 | Ember Mooring, Recovery Corridor, cửa khí |
| `02-khu-giua.png` | 20 | Lối vào Station Cinder, Oxygen Cache |
| `03-khu-xa.png` | 20 | Recall Beacon, Rạn vụn |
| `04-tong-the-chuong-1.png` | 10 | Cả map và vị trí Station Ember |
| `05-cinder-bay-khu.png` | 40 | C1 đến C7 |
| `06-ember.png` | 72 | Các khoang MVP, cửa, dock |

Cách đọc:

- 1 u là 1 đơn vị Unity, Việt cao 1 u. Trong game 1 u = 108 px ở 1080p.
- (x, y) là mặt sàn, y là trục Z của Unity. +x lên phải, +y lên trái.
- Vật cao h u thì nâng lên trên màn: h x px mỗi u x 0,7071. X, Y trong bảng là điểm chân vật, giữa đáy.
- Hazard tô đặc là đang bật ở map dự phòng. Nét đứt là chỗ có thể bật ở chuyến khác, tranh không cần vẽ.
- Trong game, map ngoài được ghép lại mỗi chuyến. Cố định chỉ có Ember Mooring, lối vào Cinder, Recovery Corridor và Rạn vụn.

## Số còn tạm

Khung khớp `map.md` mục 6.4 và 6.5 bản 24/12. Map ngoài 240 x 96 u (PROPOSED), khung 01 đến 04 xuất lại theo cỡ này.

- Recovery Corridor rộng 6 u, chờ TBD-07. Đổi thì vỏ trạm Ember dời theo.
- Cửa khí của Ember vẽ rộng 4 u, GDD chưa ghi.
- Rạn vụn vẽ y từ 0 đến 96. Trong greybox nó kéo dài thêm hai đầu để che mép màn.
- Khung 06 lấy từ `../tram/ember_hinh.py`. Cỡ khoang và chỗ cửa là đề xuất (TBD-20, TBD-24). Cụm khoang trên tờ 04 là khung 06 dời đi: x trừ 25,4, y cộng 33,4, để cửa khí nằm ngang y = 36.

Xuất lại: chạy `python -m http.server 8796 --bind 127.0.0.1` ở gốc repo, mở `http://127.0.0.1:8796/art/C/16-concept-art-v2/khung-map/khung.html`, lưu từng ảnh. Bảng dưới lấy từ biến `bang` của trang. `ember.json` chép số từ `ember_hinh.py`, đổi file đó thì chép lại.

## 01-khu-gan

Vành đai ngoài, khu Gần. 1 u = 20 px. Đổi sang px: X = 1920 + 20 x 0,7071 x (x - y + 12), Y = 1080 - 20 x 0,5 x (x + y - 84). Vùng chơi: x từ 0 đến 80, y từ 0 đến 96.

| Loại | Vật | x (u) | y (u) | X ảnh (px) | Y ảnh (px) | Ghi chú |
|---|---|---|---|---|---|---|
| Hazard, chỗ có thể có | H01 Mảnh trôi | 20 | 5,8 | 2291 | 1662 | từ x 2 y 5,8 tới x 38 y 5,8 |
| Hazard, chỗ có thể có | H03 Ống xì | 27,9 | 16 | 2258 | 1481 | từ x 21,9 y 16 tới x 33,9 y 16 |
| Hazard, chỗ có thể có | H01 Mảnh trôi | 20 | 53 | 1623 | 1190 | từ x 2 y 53 tới x 38 y 53 |
| Hazard | H02 Cáp chập | 51,5 | 33,75 | 2341 | 1068 | từ x 51,5 y 31,5 tới x 51,5 y 36 |
| Hazard | H02 Cáp chập | 65 | 39,25 | 2454 | 878 | từ x 65 y 43 tới x 65 y 35,5 |
| Hazard | H01 Mảnh trôi | 60 | 17,2 | 2695 | 1148 | từ x 42 y 17,2 tới x 78 y 17,2 |
| Hazard | H03 Ống xì | 58,9 | 8,9 | 2797 | 1242 | từ x 52,9 y 8,9 tới x 64,9 y 8,9 |
| Hazard, chỗ có thể có | H02 Cáp chập | 64,2 | 62,35 | 2116 | 655 | từ x 64,2 y 64,6 tới x 64,2 y 60,1 |
| Hazard, chỗ có thể có | H01 Mảnh trôi | 20 | 78,8 | 1258 | 932 | từ x 2 y 78,8 tới x 38 y 78,8 |
| Hazard, chỗ có thể có | H03 Ống xì | 18,9 | 87,1 | 1125 | 860 | từ x 12,9 y 87,1 tới x 24,9 y 87,1 |
| Hazard, chỗ có thể có | H02 Cáp chập | 58,8 | 78,75 | 1808 | 545 | từ x 58,8 y 76 tới x 58,8 y 81,5 |
| Lối về | Recovery Corridor | -3 | 36 | 1538 | 1590 | x từ -6 đến 0, y từ 0 đến 96. Bề rộng 6 u là số tạm, TBD-07 |
| Trạm | Vỏ Station Ember | -23 | 30,5 | 1333 | 1845 | x từ -40 đến -6, y từ 14 đến 47 |
| Cửa | Cửa khí | 0 | 36 | 1581 | 1560 | điểm ra vào (0, 36). Lòng 4 u giữa hai trụ thấp, không vòm |
| Vật cản, xác | G-M02:V1 | 4,5 | 1,2 | 2136 | 1863 | 9 x 4,4 u, cao 2,4 u |
| Vật cản, xác | G-M02:V2 | 15 | 0,85 | 2290 | 1762 | 12 x 2,7 u, cao 2,4 u |
| Vật cản, xác | G-M02:V3 | 25 | 1,3 | 2425 | 1657 | 8 x 4,6 u, cao 2,4 u |
| Vật cản, xác | G-M02:V4 | 34,5 | 1,1 | 2562 | 1564 | 11 x 3 u, cao 2,4 u |
| Vật cản, xác | G-M02:V5 | 15,5 | 13,6 | 2117 | 1629 | 13 x 2 u, xoay 22 độ, cao 1,6 u |
| Vật cản, đá | G-M02:V6 | 30,5 | 11,4 | 2360 | 1501 | tròn, bán kính 1,2, cao 1,32 u |
| Vật cản, xác | G-M02:V7 | 37 | 22,7 | 2292 | 1323 | 6 x 2,6 u, cao 2,4 u |
| Vật cản, xác | G-H02:V1 | 47 | 23,4 | 2423 | 1216 | 14 x 3,2 u, cao 2,4 u |
| Vật cản, xác | G-H02:V2 | 61,5 | 23,4 | 2629 | 1071 | 15 x 2 u, cao 2,4 u |
| Vật cản, xác | G-H02:V3 | 74,5 | 23,2 | 2815 | 943 | 11 x 3,2 u, cao 2,4 u |
| Vật cản, xác | G-H02:V4 | 45 | 0,7 | 2716 | 1463 | 10 x 3 u, cao 2,4 u |
| Vật cản, xác | G-H02:V5 | 59 | 0,45 | 2918 | 1326 | 18 x 1,5 u, cao 2,4 u |
| Vật cản, xác | G-H02:V6 | 74 | 0,7 | 3126 | 1173 | 12 x 3,4 u, cao 2,4 u |
| Vật cản, xác | G-H02:V7 | 60 | 12,1 | 2767 | 1199 | 17 x 2,4 u, cao 1,6 u |
| Vật cản, xác | G-H02:V8 | 52,2 | 8,4 | 2709 | 1314 | 1,4 x 5,6 u, cao 1,2 u |
| Vật cản, xác | AN-EMBER:V1 | 11 | 41,5 | 1658 | 1395 | 3 x 1,4 u, cao 1,2 u |
| Vật cản, xác | AN-EMBER:V2 | 11 | 30,5 | 1814 | 1505 | 3 x 1,4 u, cao 1,2 u |
| Vật cản, đá | AN-EMBER:V3 | 29 | 41,5 | 1913 | 1215 | tròn, bán kính 1,4, cao 1,54 u |
| Vật cản, đá | AN-EMBER:V4 | 31 | 30,5 | 2097 | 1305 | tròn, bán kính 1,2, cao 1,32 u |
| Vật cản, xác | G-H01:V1 | 44 | 45,3 | 2071 | 1027 | 8 x 6,6 u, cao 2,4 u |
| Vật cản, xác | G-H01:V2 | 54 | 44,5 | 2224 | 935 | 12 x 9 u, cao 2,4 u |
| Vật cản, xác | G-H01:V3 | 64 | 45,75 | 2348 | 823 | 8 x 5,5 u, cao 2,4 u |
| Vật cản, xác | G-H01:V4 | 74 | 44,75 | 2503 | 733 | 12 x 8,5 u, cao 2,4 u |
| Vật cản, xác | G-H01:V5 | 47 | 27,25 | 2369 | 1178 | 14 x 8,5 u, cao 2,4 u |
| Vật cản, xác | G-H01:V6 | 58,5 | 25,75 | 2553 | 1078 | 9 x 4,5 u, cao 2,4 u |
| Vật cản, xác | G-H01:V7 | 71,5 | 27 | 2719 | 935 | 17 x 8 u, cao 2,4 u |
| Vật cản, xác | G-M03:V1 | 5 | 71,2 | 1153 | 1158 | 10 x 2,8 u, cao 2,4 u |
| Vật cản, xác | G-M03:V2 | 18 | 71 | 1340 | 1030 | 16 x 4 u, cao 2,4 u |
| Vật cản, xác | G-M03:V3 | 33 | 71,2 | 1549 | 878 | 14 x 2,4 u, cao 2,4 u |
| Vật cản, xác | G-M03:V4 | 12 | 66,5 | 1319 | 1135 | 3,6 x 9 u, cao 1,6 u |
| Vật cản, xác | G-M03:V5 | 29 | 67,3 | 1548 | 957 | 6 x 7,4 u, cao 1,6 u |
| Vật cản, đá | G-M03:V6 | 20 | 59,5 | 1531 | 1125 | tròn, bán kính 1,2, cao 1,32 u |
| Vật cản, xác | G-X01:V1 | 45,5 | 71,3 | 1725 | 752 | 11 x 2,6 u, cao 2,4 u |
| Vật cản, xác | G-X01:V2 | 58,5 | 71,3 | 1909 | 622 | 15 x 3,4 u, cao 2,4 u |
| Vật cản, xác | G-X01:V3 | 73 | 71,3 | 2114 | 477 | 14 x 2,2 u, cao 2,4 u |
| Vật cản, xác | G-X01:V4 | 46,5 | 48,7 | 2059 | 968 | 13 x 2,2 u, cao 2,4 u |
| Vật cản, xác | G-X01:V5 | 61 | 48,7 | 2264 | 823 | 16 x 3,4 u, cao 2,4 u |
| Vật cản, xác | G-X01:V6 | 74,5 | 48,7 | 2455 | 688 | 11 x 2,6 u, cao 2,4 u |
| Vật cản, xác | G-X01:V7 | 52,2 | 67,6 | 1872 | 722 | 1,6 x 6 u, cao 1,6 u |
| Vật cản, xác | G-X01:V8 | 64,2 | 67,6 | 2042 | 602 | 1,6 x 6 u, cao 1,6 u |
| Vật cản, xác | G-X01:V9 | 54,8 | 52,6 | 2121 | 846 | 1,6 x 6 u, cao 1,6 u |
| Vật cản, xác | G-X01:V10 | 67,2 | 52,6 | 2296 | 722 | 1,6 x 6 u, cao 1,6 u |
| Vật cản, xác | G-H02-L:V1 | 7 | 72,6 | 1162 | 1124 | 14 x 3,2 u, cao 2,4 u |
| Vật cản, xác | G-H02-L:V2 | 21,5 | 72,6 | 1367 | 979 | 15 x 2 u, cao 2,4 u |
| Vật cản, xác | G-H02-L:V3 | 34,5 | 72,8 | 1548 | 847 | 11 x 3,2 u, cao 2,4 u |
| Vật cản, xác | G-H02-L:V4 | 5 | 95,3 | 813 | 917 | 10 x 3 u, cao 2,4 u |
| Vật cản, xác | G-H02-L:V5 | 19 | 95,55 | 1007 | 775 | 18 x 1,5 u, cao 2,4 u |
| Vật cản, xác | G-H02-L:V6 | 34 | 95,3 | 1223 | 627 | 12 x 3,4 u, cao 2,4 u |
| Vật cản, xác | G-H02-L:V7 | 20 | 83,9 | 1186 | 881 | 17 x 2,4 u, cao 1,6 u |
| Vật cản, xác | G-H02-L:V8 | 12,2 | 87,6 | 1023 | 922 | 1,4 x 5,6 u, cao 1,2 u |
| Vật cản, xác | G-X03-L:V1 | 44 | 72,75 | 1683 | 753 | 8 x 2,5 u, cao 2,4 u |
| Vật cản, xác | G-X03-L:V2 | 59 | 73,5 | 1885 | 595 | 22 x 5 u, cao 2,4 u |
| Vật cản, xác | G-X03-L:V3 | 75 | 72,9 | 2119 | 441 | 10 x 2,6 u, cao 2,4 u |
| Vật cản, xác | G-X03-L:V4 | 69 | 81,4 | 1914 | 416 | 2,2 x 12,4 u, cao 1,6 u |
| Vật cản, xác | G-X03-L:V5 | 61 | 86,5 | 1729 | 445 | 14 x 2,2 u, cao 1,6 u |
| Vật cản, xác | LM-AIRLOCK:P1 | 0,4 | 38,35 | 1553 | 1533 | 0,8 x 0,7 u, cao 0,75 u |
| Vật cản, xác | LM-AIRLOCK:P2 | 0,4 | 33,65 | 1619 | 1580 | 0,8 x 0,7 u, cao 0,75 u |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 6 | 35 | 1680 | 1510 |  |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 8,5 | 37 | 1687 | 1465 |  |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 9 | 34 | 1736 | 1490 |  |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 20 | 33 | 1906 | 1390 |  |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 22,5 | 31,5 | 1962 | 1380 |  |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 22,5 | 34,5 | 1920 | 1350 |  |
| Vật khai thác | SLV-102 Mạch quặng sắt | 14,5 | 17,5 | 2047 | 1600 |  |
| Vật khai thác | SLV-102 Mạch quặng sắt | 17 | 18,5 | 2068 | 1565 |  |
| Vật khai thác | SLV-102 Mạch quặng sắt | 7 | 64,5 | 1277 | 1205 |  |
| Vật khai thác | SLV-104 Hòm kỹ thuật vỡ | 32,5 | 88 | 1305 | 715 |  |
| Vật khai thác | SLV-105 Tấm vỏ lớn | 61,2 | 52,2 | 2217 | 786 |  |
| Vật khai thác | SLV-104 Hòm kỹ thuật vỡ | 54,5 | 80,6 | 1721 | 569 |  |
| Vật khai thác | SLV-104 Hòm kỹ thuật vỡ | 56 | 83 | 1708 | 530 |  |
| Vùng | Ember Mooring | 20 | 36 | 1863 | 1360 | x từ 0 đến 40, y từ 24 đến 48, cố định, không hazard |

## 02-khu-giua

Vành đai ngoài, khu Giữa. 1 u = 20 px. Đổi sang px: X = 1920 + 20 x 0,7071 x (x - y - 72), Y = 1080 - 20 x 0,5 x (x + y - 169). Vùng chơi: x từ 80 đến 160, y từ 0 đến 96.

| Loại | Vật | x (u) | y (u) | X ảnh (px) | Y ảnh (px) | Ghi chú |
|---|---|---|---|---|---|---|
| Hazard | H01 Mảnh trôi | 140 | 29 | 2472 | 1080 | từ x 122 y 29 tới x 158 y 29 |
| Hazard, chỗ có thể có | H03 Ống xì | 148,4 | 60 | 2152 | 686 | từ x 142,4 y 60 tới x 154,4 y 60 |
| Hazard, chỗ có thể có | H01 Mảnh trôi | 100 | 43,5 | 1701 | 1335 | từ x 82 y 43,5 tới x 118 y 43,5 |
| Hazard, chỗ có thể có | H01 Mảnh trôi | 140 | 7,6 | 2774 | 1294 | từ x 122 y 7,6 tới x 158 y 7,6 |
| Hazard, chỗ có thể có | H02 Cáp chập | 98,8 | 17,25 | 2055 | 1610 | từ x 98,8 y 20 tới x 98,8 y 14,5 |
| Hazard | H01 Mảnh trôi | 138,75 | 78 | 1761 | 603 | từ x 122 y 78 tới x 155,5 y 78 |
| Hazard | H02 Cáp chập | 148,1 | 84 | 1808 | 449 | từ x 144,6 y 85,1 tới x 151,6 y 82,9 |
| Hazard, chỗ có thể có | H01 Mảnh trôi | 100 | 91 | 1029 | 860 | từ x 82 y 91 tới x 118 y 91 |
| Vật cản, xác | G-X03:V1 | 84 | 23,25 | 1761 | 1698 | 8 x 2,5 u, cao 2,4 u |
| Vật cản, xác | G-X03:V2 | 99 | 22,5 | 1984 | 1555 | 22 x 5 u, cao 2,4 u |
| Vật cản, xác | G-X03:V3 | 115 | 23,1 | 2201 | 1389 | 10 x 2,6 u, cao 2,4 u |
| Vật cản, xác | G-X03:V4 | 109 | 14,6 | 2237 | 1534 | 2,2 x 12,4 u, cao 1,6 u |
| Vật cản, xác | G-X03:V5 | 101 | 9,5 | 2196 | 1665 | 14 x 2,2 u, cao 1,6 u |
| Vật cản, xác | G-X02:V1 | 124 | 0,6 | 2647 | 1524 | 8 x 2 u, cao 2,4 u |
| Vật cản, xác | G-X02:V2 | 140 | 1,6 | 2859 | 1354 | 24 x 5,2 u, cao 2,4 u |
| Vật cản, xác | G-X02:V3 | 156 | 0,6 | 3099 | 1204 | 8 x 2,4 u, cao 2,4 u |
| Vật cản, xác | G-X02:V4 | 130,5 | 17,2 | 2504 | 1293 | 6 x 1,4 u, cao 1,2 u |
| Vật cản, xác | G-X02:V5 | 150 | 17,2 | 2780 | 1098 | 7 x 1,4 u, cao 1,2 u |
| Vật cản, xác | G-X02:V6 | 128,2 | 15,9 | 2490 | 1329 | 1,4 x 1,4 u, cao 1,2 u |
| Vật cản, xác | G-X02:V7 | 152,8 | 15,9 | 2838 | 1083 | 1,4 x 1,4 u, cao 1,2 u |
| Vật cản, xác | G-O01:V1 | 85,5 | 24,75 | 1761 | 1667 | 11 x 2,5 u, cao 2,4 u |
| Vật cản, xác | G-O01:V2 | 100 | 25,5 | 1955 | 1515 | 18 x 5 u, cao 2,4 u |
| Vật cản, xác | G-O01:V3 | 114,5 | 24,9 | 2169 | 1376 | 11 x 3 u, cao 2,4 u |
| Vật cản, xác | G-O01:V4 | 92 | 32 | 1750 | 1530 | 2 x 9 u, cao 1,6 u |
| Vật cản, xác | G-O01:V5 | 108 | 32 | 1977 | 1370 | 2 x 9 u, cao 1,6 u |
| Vật cản, xác | G-O01:V6 | 91,2 | 36,6 | 1674 | 1492 | 1,8 x 3 u, xoay -20 độ, cao 1,6 u |
| Vật cản, xác | G-O01:V7 | 108,8 | 36,6 | 1923 | 1316 | 1,8 x 3 u, xoay 20 độ, cao 1,6 u |
| Vật cản, đá | G-M01:V1 | 130,5 | 36 | 2238 | 1105 | tròn, bán kính 2, cao 2 u |
| Vật cản, đá | G-M01:V2 | 134 | 41,9 | 2204 | 1011 | tròn, bán kính 1,8, cao 1,98 u |
| Vật cản, đá | G-M01:V3 | 146 | 41,9 | 2374 | 891 | tròn, bán kính 1,8, cao 1,98 u |
| Vật cản, đá | G-M01:V4 | 149,5 | 36 | 2507 | 915 | tròn, bán kính 2, cao 2 u |
| Vật cản, đá | G-M01:V5 | 140 | 32,8 | 2418 | 1042 | tròn, bán kính 1,3, cao 1,43 u |
| Vật cản, xác | G-M01:V6 | 123 | 46,8 | 1979 | 1072 | 6 x 2,4 u, cao 2,4 u |
| Vật cản, xác | G-M01:V7 | 157,5 | 46 | 2479 | 735 | 5 x 4 u, cao 2,4 u |
| Vật cản, đá | G-M01:V8 | 154,5 | 46,5 | 2429 | 760 | tròn, bán kính 1,5, cao 1,65 u |
| Vật cản, xác | AN-CINDER:V1 | 82 | 70,5 | 1064 | 1245 | 4 x 5 u, cao 2,4 u |
| Vật cản, xác | AN-CINDER:V2 | 100 | 68,75 | 1344 | 1083 | 32 x 8,5 u, cao 2,4 u |
| Vật cản, xác | AN-CINDER:V3 | 118 | 71 | 1566 | 880 | 4 x 4 u, cao 2,4 u |
| Vật cản, xác | AN-CINDER:V4 | 100 | 60,5 | 1460 | 1165 | 14 x 9 u, cao 1,6 u |
| Vật cản, xác | AN-CINDER:V5 | 91,5 | 64,2 | 1288 | 1213 | 6 x 3 u, xoay 25 độ, cao 1,6 u |
| Vật cản, xác | AN-CINDER:V6 | 108,5 | 64,2 | 1528 | 1043 | 6 x 3 u, xoay -25 độ, cao 1,6 u |
| Vật cản, xác | G-M04:V1 | 139 | 60 | 2019 | 780 | 4,6 x 4,6 u, xoay 45 độ, cao 1,6 u |
| Vật cản, đá | G-M04:V2 | 129 | 55 | 1948 | 930 | tròn, bán kính 1,3, cao 1,43 u |
| Vật cản, đá | G-M04:V3 | 149,5 | 54 | 2252 | 735 | tròn, bán kính 1,4, cao 1,54 u |
| Vật cản, xác | G-M04:V4 | 156,8 | 49,8 | 2415 | 704 | 6,4 x 3,6 u, cao 2,4 u |
| Vật cản, xác | G-M04:V5 | 123 | 70,5 | 1644 | 835 | 6 x 3 u, cao 2,4 u |
| Vật cản, xác | G-M03-L:V1 | 85 | 72,8 | 1074 | 1192 | 10 x 2,8 u, cao 2,4 u |
| Vật cản, xác | G-M03-L:V2 | 98 | 73 | 1255 | 1060 | 16 x 4 u, cao 2,4 u |
| Vật cản, xác | G-M03-L:V3 | 113 | 72,8 | 1470 | 912 | 14 x 2,4 u, cao 2,4 u |
| Vật cản, xác | G-M03-L:V4 | 92 | 77,5 | 1107 | 1075 | 3,6 x 9 u, cao 1,6 u |
| Vật cản, xác | G-M03-L:V5 | 109 | 76,7 | 1359 | 913 | 6 x 7,4 u, cao 1,6 u |
| Vật cản, đá | G-M03-L:V6 | 100 | 84,5 | 1121 | 925 | tròn, bán kính 1,2, cao 1,32 u |
| Vật cản, xác | G-T01:V1 | 127 | 95 | 1354 | 550 | 14 x 4 u, cao 2,4 u |
| Vật cản, xác | G-T01:V2 | 139,5 | 95,2 | 1528 | 423 | 11 x 2,4 u, cao 2,4 u |
| Vật cản, xác | G-T01:V3 | 152,5 | 95,2 | 1712 | 293 | 15 x 3,2 u, cao 2,4 u |
| Vật cản, xác | G-T01:V4 | 159 | 76 | 2076 | 420 | 4 x 8 u, cao 2,4 u |
| Vật cản, xác | G-T01:V5 | 159,2 | 84 | 1965 | 338 | 2,4 x 8 u, cao 2,4 u |
| Vật cản, xác | G-T01:V6 | 159,1 | 92 | 1851 | 259 | 3,4 x 8 u, cao 2,4 u |
| Vật cản, xác | G-T01:V7 | 144 | 89,6 | 1671 | 434 | 2 x 9 u, cao 1,6 u |
| Vật cản, xác | G-T01:V8 | 155 | 82,4 | 1928 | 396 | 7 x 2 u, cao 1,6 u |
| Vật khai thác | SLV-102 Mạch quặng sắt | 102,5 | 31 | 1913 | 1435 |  |
| Vật khai thác | SLV-104 Hòm kỹ thuật vỡ | 105,5 | 13,5 | 2203 | 1580 |  |
| Vật khai thác | SLV-105 Tấm vỏ lớn | 103 | 12,5 | 2182 | 1615 |  |
| Vật khai thác | SLV-102 Mạch quặng sắt | 86,5 | 76,5 | 1043 | 1140 |  |
| Vật khai thác | SLV-102 Mạch quặng sắt | 84 | 78 | 987 | 1150 |  |
| Vật khai thác | SLV-103 Tảng băng trôi | 141,5 | 36,2 | 2391 | 993 |  |
| Vật khai thác | SLV-105 Tấm vỏ lớn | 156 | 18 | 2853 | 1030 |  |
| Vật khai thác | SLV-104 Hòm kỹ thuật vỡ | 155,4 | 20,4 | 2811 | 1012 |  |
| Vật khai thác | SLV-103 Tảng băng trôi | 126 | 52,5 | 1941 | 985 |  |
| Vật khai thác | SLV-103 Tảng băng trôi | 128,5 | 51,6 | 1989 | 969 |  |
| Vật khai thác | SLV-104 Hòm kỹ thuật vỡ | 155,5 | 88,8 | 1845 | 327 |  |
| Bình nạp | Oxygen Cache | 103 | 18 | 2104 | 1560 |  |
| Cửa | Cửa vào Station Cinder | 100 | 56 | 1524 | 1210 | cạnh nam vỏ xác 32 x 16 u, x từ 84 đến 116, y từ 56 đến 72. Cửa rộng 4 u |

## 03-khu-xa

Vành đai ngoài, khu Xa. 1 u = 20 px. Đổi sang px: X = 1920 + 20 x 0,7071 x (x - y - 156), Y = 1080 - 20 x 0,5 x (x + y - 252). Vùng chơi: x từ 160 đến 240, y từ 0 đến 96. Rạn vụn từ x = 240 đến 248.

| Loại | Vật | x (u) | y (u) | X ảnh (px) | Y ảnh (px) | Ghi chú |
|---|---|---|---|---|---|---|
| Hazard, chỗ có thể có | H01 Mảnh trôi | 223 | 67 | 1920 | 700 | từ x 208 y 67 tới x 238 y 67 |
| Hazard | H03 Ống xì | 174,6 | 82,6 | 1015 | 1028 | từ x 174,6 y 76,6 tới x 174,6 y 88,6 |
| Hazard, chỗ có thể có | H01 Mảnh trôi | 220 | 19 | 2556 | 1210 | từ x 202 y 19 tới x 238 y 19 |
| Hazard | H01 Mảnh trôi | 180 | 18,2 | 2002 | 1618 | từ x 162 y 18,2 tới x 198 y 18,2 |
| Hazard, chỗ có thể có | H03 Ống xì | 183,74 | 6,26 | 2224 | 1700 | từ x 179,5 y 10,5 tới x 187,99 y 2,02 |
| Hazard, chỗ có thể có | H03 Ống xì | 228,4 | 36 | 2435 | 956 | từ x 222,4 y 36 tới x 234,4 y 36 |
| Hazard, chỗ có thể có | H02 Cáp chập | 184,2 | 33,65 | 1843 | 1422 | từ x 184,2 y 31,4 tới x 184,2 y 35,9 |
| Hazard | H03 Ống xì | 208,4 | 91 | 1374 | 606 | từ x 202,4 y 91 tới x 214,4 y 91 |
| Hazard | H02 Cáp chập | 216,8 | 83,9 | 1593 | 593 | từ x 216,8 y 81,6 tới x 216,8 y 86,2 |
| Vật cản, xác | G-M02-L:V1 | 164,5 | 22,8 | 1718 | 1727 | 9 x 4,4 u, cao 2,4 u |
| Vật cản, xác | G-M02-L:V2 | 175 | 23,15 | 1861 | 1619 | 12 x 2,7 u, cao 2,4 u |
| Vật cản, xác | G-M02-L:V3 | 185 | 22,7 | 2009 | 1523 | 8 x 4,6 u, cao 2,4 u |
| Vật cản, xác | G-M02-L:V4 | 194,5 | 22,9 | 2141 | 1426 | 11 x 3 u, cao 2,4 u |
| Vật cản, xác | G-M02-L:V5 | 175,5 | 10,4 | 2049 | 1741 | 13 x 2 u, xoay 22 độ, cao 1,6 u |
| Vật cản, đá | G-M02-L:V6 | 190,5 | 12,6 | 2230 | 1569 | tròn, bán kính 1,2, cao 1,32 u |
| Vật cản, xác | G-M02-L:V7 | 197 | 1,3 | 2481 | 1617 | 6 x 2,6 u, cao 2,4 u |
| Vật cản, đá | G-M01-L:V1 | 210,5 | 12 | 2521 | 1375 | tròn, bán kính 2, cao 2 u |
| Vật cản, đá | G-M01-L:V2 | 214 | 6,1 | 2654 | 1399 | tròn, bán kính 1,8, cao 1,98 u |
| Vật cản, đá | G-M01-L:V3 | 226 | 6,1 | 2824 | 1279 | tròn, bán kính 1,8, cao 1,98 u |
| Vật cản, đá | G-M01-L:V4 | 229,5 | 12 | 2790 | 1185 | tròn, bán kính 2, cao 2 u |
| Vật cản, đá | G-M01-L:V5 | 220 | 15,2 | 2610 | 1248 | tròn, bán kính 1,3, cao 1,43 u |
| Vật cản, xác | G-M01-L:V6 | 203 | 1,2 | 2568 | 1558 | 6 x 2,4 u, cao 2,4 u |
| Vật cản, xác | G-M01-L:V7 | 237,5 | 2 | 3044 | 1205 | 5 x 4 u, cao 2,4 u |
| Vật cản, đá | G-M01-L:V8 | 234,5 | 1,5 | 3009 | 1240 | tròn, bán kính 1,5, cao 1,65 u |
| Vật cản, xác | G-X01-L:V1 | 165,5 | 24,7 | 1705 | 1698 | 11 x 2,6 u, cao 2,4 u |
| Vật cản, xác | G-X01-L:V2 | 178,5 | 24,7 | 1889 | 1568 | 15 x 3,4 u, cao 2,4 u |
| Vật cản, xác | G-X01-L:V3 | 193 | 24,7 | 2094 | 1423 | 14 x 2,2 u, cao 2,4 u |
| Vật cản, xác | G-X01-L:V4 | 166,5 | 47,3 | 1400 | 1462 | 13 x 2,2 u, cao 2,4 u |
| Vật cản, xác | G-X01-L:V5 | 181 | 47,3 | 1605 | 1317 | 16 x 3,4 u, cao 2,4 u |
| Vật cản, xác | G-X01-L:V6 | 194,5 | 47,3 | 1796 | 1182 | 11 x 2,6 u, cao 2,4 u |
| Vật cản, xác | G-X01-L:V7 | 172,2 | 28,4 | 1747 | 1594 | 1,6 x 6 u, cao 1,6 u |
| Vật cản, xác | G-X01-L:V8 | 184,2 | 28,4 | 1917 | 1474 | 1,6 x 6 u, cao 1,6 u |
| Vật cản, xác | G-X01-L:V9 | 174,8 | 43,4 | 1572 | 1418 | 1,6 x 6 u, cao 1,6 u |
| Vật cản, xác | G-X01-L:V10 | 187,2 | 43,4 | 1747 | 1294 | 1,6 x 6 u, cao 1,6 u |
| Vật cản, xác | G-M04-L:V1 | 219 | 36 | 2302 | 1050 | 4,6 x 4,6 u, xoay 45 độ, cao 1,6 u |
| Vật cản, đá | G-M04-L:V2 | 209 | 41 | 2090 | 1100 | tròn, bán kính 1,3, cao 1,43 u |
| Vật cản, đá | G-M04-L:V3 | 229,5 | 42 | 2365 | 885 | tròn, bán kính 1,4, cao 1,54 u |
| Vật cản, xác | G-M04-L:V4 | 236,8 | 46,2 | 2409 | 770 | 6,4 x 3,6 u, cao 2,4 u |
| Vật cản, xác | G-M04-L:V5 | 203 | 25,5 | 2224 | 1315 | 6 x 3 u, cao 2,4 u |
| Vật cản, xác | G-O02:V1 | 198,8 | 52,5 | 1783 | 1087 | 3,6 x 9 u, cao 2,4 u |
| Vật cản, xác | G-O02:V2 | 198,25 | 60 | 1669 | 1018 | 5,5 x 6 u, cao 2,4 u |
| Vật cản, xác | G-O02:V3 | 196,9 | 67,5 | 1544 | 956 | 7,8 x 9 u, cao 2,4 u |
| Vật cản, xác | G-O02:V4 | 166,5 | 50 | 1361 | 1435 | 13 x 6 u, cao 2,4 u |
| Vật cản, xác | G-O02:V5 | 181 | 49,3 | 1576 | 1297 | 16 x 3,4 u, cao 2,4 u |
| Vật cản, xác | G-O02:V6 | 194,5 | 48,7 | 1776 | 1168 | 11 x 3,4 u, cao 2,4 u |
| Vật cản, đá | G-O02:V7 | 181,5 | 56,5 | 1482 | 1220 | tròn, bán kính 1,9, cao 2 u |
| Vật cản, đá | G-O02:V8 | 188 | 62,5 | 1489 | 1095 | tròn, bán kính 1,8, cao 1,98 u |
| Vật cản, đá | G-M05:V1 | 204,2 | 51 | 1880 | 1048 | 9,6 x 6 u, cao 2 u |
| Vật cản, đá | G-M05:V2 | 200,5 | 60 | 1701 | 995 | 3 x 12 u, cao 2 u |
| Vật cản, đá | G-M05:V3 | 202,75 | 69 | 1605 | 883 | 6,5 x 6 u, cao 2 u |
| Vật cản, đá | G-M05:V4 | 209 | 53,6 | 1912 | 974 | tròn, bán kính 1,6, cao 1,76 u |
| Vật cản, đá | G-M05:V5 | 204 | 65 | 1680 | 910 | tròn, bán kính 1,8, cao 1,98 u |
| Vật cản, đá | G-M05:V6 | 202,4 | 54,6 | 1804 | 1030 | tròn, bán kính 1,6, cao 1,76 u |
| Vật cản, đá | G-M05:V7 | 227 | 59 | 2090 | 740 | tròn, bán kính 1,8, cao 1,98 u |
| Vật cản, đá | G-M05:V8 | 233 | 54 | 2245 | 730 | tròn, bán kính 1,4, cao 1,54 u |
| Vật cản, xác | G-M05:V9 | 237,4 | 70,8 | 2070 | 518 | 5,2 x 2,4 u, cao 2,4 u |
| Vật cản, xác | G-H03:V1 | 166,25 | 75,5 | 997 | 1183 | 14,5 x 7 u, cao 2,4 u |
| Vật cản, xác | G-H03:V2 | 166 | 84 | 873 | 1100 | 13 x 10 u, cao 2,4 u |
| Vật cản, xác | G-H03:V3 | 166,5 | 92,5 | 760 | 1010 | 15 x 7 u, cao 2,4 u |
| Vật cản, xác | G-H03:V4 | 193,5 | 76 | 1376 | 905 | 15 x 8 u, cao 2,4 u |
| Vật cản, xác | G-H03:V5 | 197,2 | 84 | 1315 | 788 | 6,4 x 8 u, cao 2,4 u |
| Vật cản, xác | G-H03:V6 | 193,25 | 92 | 1146 | 748 | 15,5 x 8 u, cao 2,4 u |
| Vật cản, xác | G-H03:V7 | 174,2 | 75,8 | 1105 | 1100 | 3,4 x 1,6 u, cao 1,6 u |
| Vật cản, xác | G-T02-L:V1 | 200,9 | 92 | 1254 | 671 | 3,4 x 8 u, cao 2,4 u |
| Vật cản, xác | G-T02-L:V2 | 200,8 | 84 | 1366 | 752 | 2,4 x 8 u, cao 2,4 u |
| Vật cản, xác | G-T02-L:V3 | 201,2 | 76 | 1484 | 828 | 4,4 x 8 u, cao 2,4 u |
| Vật cản, xác | G-T02-L:V4 | 207 | 95,2 | 1295 | 578 | 14 x 2,4 u, cao 2,4 u |
| Vật cản, xác | G-T02-L:V5 | 221 | 95 | 1496 | 440 | 14 x 4 u, cao 2,4 u |
| Vật cản, xác | G-T02-L:V6 | 234 | 95,25 | 1676 | 308 | 12 x 2,5 u, cao 2,4 u |
| Vật cản, xác | G-T02-L:V7 | 210 | 80,6 | 1544 | 694 | 16,6 x 2 u, cao 1,6 u |
| Vật khai thác | SLV-105 Tấm vỏ lớn | 195 | 29 | 2061 | 1360 |  |
| Vật khai thác | SLV-105 Tấm vỏ lớn | 193 | 30,5 | 2012 | 1365 |  |
| Vật khai thác | SLV-105 Tấm vỏ lớn | 181,2 | 43,8 | 1657 | 1350 |  |
| Vật khai thác | SLV-103 Tảng băng trôi | 182,6 | 14,4 | 2093 | 1630 |  |
| Vật khai thác | SLV-102 Mạch quặng sắt | 185 | 13,8 | 2135 | 1612 |  |
| Vật khai thác | SLV-103 Tảng băng trôi | 165,5 | 7 | 1955 | 1875 |  |
| Vật khai thác | SLV-101 Mảnh vỡ trôi | 187 | 53,4 | 1603 | 1196 |  |
| Vật khai thác | SLV-102 Mạch quặng sắt | 189,4 | 53 | 1643 | 1176 |  |
| Vật khai thác | SLV-104 Hòm kỹ thuật vỡ | 189 | 85,5 | 1178 | 855 |  |
| Vật khai thác | SLV-102 Mạch quặng sắt | 208,5 | 44,4 | 2035 | 1071 |  |
| Vật khai thác | SLV-103 Tảng băng trôi | 206 | 43,5 | 2012 | 1105 |  |
| Vật khai thác | SLV-103 Tảng băng trôi | 228,5 | 29 | 2535 | 1025 |  |
| Vật khai thác | SLV-102 Mạch quặng sắt | 221,5 | 11,8 | 2679 | 1267 |  |
| Vật khai thác | SLV-103 Tảng băng trôi | 218 | 12 | 2627 | 1300 |  |
| Vật khai thác | SLV-102 Mạch quặng sắt | 206 | 10 | 2486 | 1440 |  |
| Vật khai thác | SLV-102 Mạch quặng sắt | 207,5 | 62 | 1772 | 905 |  |
| Vật khai thác | SLV-102 Mạch quặng sắt | 205 | 61 | 1750 | 940 |  |
| Vật khai thác | SLV-103 Tảng băng trôi | 204,6 | 85 | 1405 | 704 |  |
| Vật khai thác | SLV-104 Hòm kỹ thuật vỡ | 207 | 86,2 | 1422 | 668 |  |
| Bình nạp | Oxygen Cache | 204 | 58,5 | 1772 | 975 |  |
| Beacon | Recall Beacon | 209 | 32 | 2217 | 1190 | vòng nét đứt là tầm kích 1,5 u |
| Tường | Rạn vụn | 244 | 48 | 2486 | 680 | x từ 240 đến 248, y từ 0 đến 96, chặn cứng |

## 04-tong-the-chuong-1

Tổng thể map chương 1. 1 u = 10 px. Đổi sang px: X = 1920 + 10 x 0,7071 x (x - y - 56), Y = 1080 - 10 x 0,5 x (x + y - 152). Vùng chơi: x từ 0 đến 240, y từ 0 đến 96. Bảng chỉ ghi các mốc chính. Vật khác tra tọa độ x, y ở ba khung khu rồi đổi bằng công thức trên.

| Loại | Vật | x (u) | y (u) | X ảnh (px) | Y ảnh (px) | Ghi chú |
|---|---|---|---|---|---|---|
| Lối về | Recovery Corridor | -3 | 36 | 1248 | 1675 | x từ -6 đến 0, y từ 0 đến 96. Bề rộng 6 u là số tạm, TBD-07 |
| Trạm | Vỏ Station Ember | -23 | 30,5 | 1146 | 1802 | x từ -40 đến -6, y từ 14 đến 47 |
| Cửa | Cửa khí | 0 | 36 | 1269 | 1660 | điểm ra vào (0, 36). Lòng 4 u giữa hai trụ thấp, không vòm |
| Bình nạp | Oxygen Cache | 103 | 18 | 2125 | 1235 |  |
| Bình nạp | Oxygen Cache | 204 | 58,5 | 2553 | 528 |  |
| Beacon | Recall Beacon | 209 | 32 | 2776 | 635 | vòng nét đứt là tầm kích 1,5 u |
| Cửa | Cửa vào Station Cinder | 100 | 56 | 1835 | 1060 | cạnh nam vỏ xác 32 x 16 u, x từ 84 đến 116, y từ 56 đến 72. Cửa rộng 4 u |
| Tường | Rạn vụn | 244 | 48 | 2910 | 380 | x từ 240 đến 248, y từ 0 đến 96, chặn cứng |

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
