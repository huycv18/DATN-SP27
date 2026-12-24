# Chân đế mới, nhóm Cinder (ART-58)

`ti_le_cinder.py` sinh ra từ `khai-bao-D.json`. Tâm là (x, z) trên map trạm, dài theo x, rộng theo z, đơn vị u. Cao là chiều cao khối dùng để xếp thứ tự vẽ, không phải chiều cao trên màn.

| Mã hình | Vật | Tâm cũ | Chân cũ | Cao cũ | Tâm mới | Chân mới | Cao mới | Hệ số | Ghi chú |
|---|---|---|---|---|---|---|---|---|---|
| `PH-C1_tu-do` | Tủ đồ | Dính nền | Chưa khai | Chưa khai | (2,81, 11,59) | 3,26 x 0,74 | 1,6 | 0,8 | Mỗi cánh rộng 0,8 u. Chiều cao đo ở cạnh trước là 1,13 u trên màn |
| `PH-C6_ban-may` | Bàn máy | Dính nền | Chưa khai | Chưa khai | (42,28, 11,47) | 2,2 x 0,61 | 0,94 | 0,72 | Trước dính nền nên chưa có va chạm. Mặt bàn cao 0,57 u |
| `PH-C2_tru-nguon` | Trụ nguồn cạnh D1 | Dính nền | Chưa khai | Chưa khai | (33,91, 11,62) | 0,84 x 0,52 | 1,05 | 0,7 | Ổ cắm trước to hơn đầu Việt. C2 và C5 vẽ cùng một trụ, va chạm lấy số ở C5 |
| `PH-C3_be-nhat-ky` | Máy nhật ký | (11,91, 19,92) | 1,19 x 0,81 | 1,2 | (11,91, 19,93) | 0,71 x 0,49 | 0,72 | 0,6 | Mặt máy cao 0,55 u |
| `PH-C5_tru-nguon` | Trụ nguồn cạnh D1 | (34,1, 11,53) | 1,2 x 0,75 | 1,5 | (33,89, 11,43) | 0,84 x 0,53 | 1,05 | 0,7 | Ổ cắm trước to hơn đầu Việt. C2 và C5 vẽ cùng một trụ, va chạm lấy số ở C5 |
| `PH-C7_o-V1` | Ổ V1 | (57,95, 12,93) | 0,83 x 0,83 | 0,5 | (58, 13) | 0,58 x 0,58 | 0,35 | 0,7 | GDM chưa cho số, thu 0,7 |
| `PH-C7_ghe-1` | Ghế đứng | (60,8, 13,82) | 0,4 x 0,4 | 1,3 | (61,83, 13,38) | 0,21 x 0,21 | 0,69 | 0,53 | Cao 0,9 u trên màn. Cách bàn lái 0,9 u, Việt đứng lọt |
| `PH-C7_ghe-2` | Ghế đổ | (60,51, 11,54) | 1,6 x 0,97 | 0,9 | (61,14, 11,57) | 0,85 x 0,51 | 0,48 | 0,53 | Dời lại gần bàn lái |
| `PH-C7_be-M3` | Máy liên lạc M3 | (59,88, 17,88) | 0,89 x 1,21 | 1,5 | (59,98, 17,99) | 0,58 x 0,78 | 0,98 | 0,65 | Mặt máy cao 0,56 u |
| `PH-C7_ban-lai` | Bàn lái | (62,82, 12,91) | 1,2 x 3,08 | 1,1 | (63,32, 12,91) | 0,96 x 2,46 | 0,88 | 0,8 | Lưng dời sát vách cửa sổ, tâm dọc giữ nguyên |

## Buồng ngủ đông

| Mã hình | Dài x rộng cũ | Dài x rộng mới | Hệ số |
|---|---|---|---|
| `POD-INGRID` | 1,6 x 0,8 | 1,4 x 0,7 | 0,875 |
| `POD-LINH` | 1,6 x 0,8 | 1,4 x 0,7 | 0,875 |
| `POD-tat` | 1,6 x 0,8 | 1,4 x 0,7 | 0,875 |

Tâm bốn buồng trên map không đổi.
