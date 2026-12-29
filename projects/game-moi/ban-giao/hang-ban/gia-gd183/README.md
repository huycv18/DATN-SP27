# Giá bảy món (GD-183, bước cân giá)

gd-economy, 2026-12-29. Trạng thái: chọn phương án A, đồ sửa trạm giữ như nay (Lead 2026-12-29 "Giữ như nay"). Phương án B bỏ. Chưa sửa `config/chuong-1/`. Giá nâng cấp và van giữ nguyên.

**Kết luận:** bộ giá dưới đây đưa Tally mỗi phiên của người trung bình về 1.193 tới 1.290, bằng mức 10% quanh 1.170 (trần 1.287). Nhưng món trộn ăn thêm Mảnh vỏ và Quặng, nên chương dài thêm khoảng 11 tới 16 phút. Muốn giữ người trung bình mua Oxy dưới 120 phút thì phải giảm đồ sửa trạm (phương án B).

## Bảng giá

| Món | Chết | 1 sao | 2 sao | 3 sao | Giây chế |
|---|---|---|---|---|---|
| Bộ vá vỏ | 35, không có sao | | | | 7 |
| Cáp kéo tàu | 50, không có sao | | | | 8 |
| Bình đẩy | 55, không có sao | | | | 10 |
| Lõi lọc khí | 30 | 40 | 50 | 55 | 8 |
| Tấm chắn nhiệt | 45 | 60 | 75 | 90 | 12 |
| Thuốc tê | 40 | 55 | 70 | 80 | 10 |
| Pin khởi động | 110 | 150 | 185 | 220 | 16 |

Bộ vá giữ 35 vì đơn đầu phải mua đủ một bình Oxy 35 Tally.

## Số đo

400 lượt mỗi ô, `sim/chuong-1.mjs`. Món được rút và suất được giữ lúc gọi tàu vào, trước khi cập dock, như bản 148 sẽ làm. Đổi chỗ này gần như không đổi số. Người chơi chừa đủ đồ động cơ rồi mới bán. A là giá trên, đồ sửa trạm như nay. B là giá trên và đồ sửa trạm giảm.

| Người chơi, mua gì | Tally mỗi phiên: nay, A, B | Phút P50: nay, A, B |
|---|---|---|
| Trung bình, chỉ van | 1.171, 1.193, 1.068 | 93, 105, 95 |
| Trung bình, Oxy | 1.165, 1.263, 1.165 | 114, 126, 114 |
| Trung bình, Oxy và Cargo | 1.193, 1.290, 1.197 | 125, 141, 133 |
| Trung bình, bốn dụng cụ | 1.124, 1.215, 1.129 | 110, 123, 112 |
| Trung bình, mua hết | 1.268, 1.345, 1.281 | 198, 210, 202 |
| Mới, chỉ van | 981, 1.032, 951 | 127, 143, 132 |
| Giỏi, chỉ van | 1.362, 1.286, 1.191 | 74, 85, 74 |

- **Vì sao dài hơn:** ngay sau khi sửa xong Cảng, kho hết Quặng và Mảnh vỏ. Trước đây vẫn bán được Driftlife một mình, giờ Lõi lọc khí thiếu Quặng, Tấm chắn nhiệt thiếu Mảnh vỏ. Đo 60 lượt: trung bình 1,8 tối không đủ 8 suất để mở bán, trước là 0,05.
- **Đoạn chỉ thiếu tiền, P90:** 31 tới 43 phút ở A, 29 tới 43 ở B, nay 13 tới 42. Vượt ngưỡng 25 phút ở cả A và B.
- **Nâng giá không thay được B:** giá cao hơn khoảng một phần tư ra 1.499 tới 1.615 Tally, vượt mức 10%, mà vẫn 103, 118, 131 phút (60 lượt).

## Phương án B, đồ sửa trạm

| Việc | Nay | B |
|---|---|---|
| Xưởng | 7 Quặng | 4 Quặng |
| Khoang liên lạc | 8 Quặng | 2 Quặng |
| Cảng | 8 Mảnh vỏ, 8 Quặng | 4 Mảnh vỏ, 2 Quặng |
| Động cơ giai đoạn 1 | 8 Tấm thép nén, 8 Thỏi sắt | 5 Tấm thép nén, 5 Thỏi sắt |

Các nguyên liệu khác giữ nguyên.

## Bo mạch, băng và kẹt

- Bo mạch: không món thường nào tranh với việc sửa trạm, vì Pin cần Arc Eel. Ở A có 1 trên 400 lượt người mới thiếu 1 bo mạch sau 15 chuyến, ở B không có lượt nào.
- Băng: không phòng nào cần, chỉ nâng cấp cần. Sau phiên bán, kho thiếu băng cho nâng cấp đang nhắm ở 6% số phiên khi mua Oxy (A), nay là 27%.
- Người chơi bán trước, không chừa đồ động cơ: không ai kẹt, nhưng chương dài thêm khoảng 10 phút (60 lượt, giá gần A).
- Mua đồ ở Shop rồi chế bán lại: không lời với món nào không có Driftlife.

## Phải để ý

- **Menu Pin với kho đầy hàng ra khoảng 2.090 Tally một phiên**, menu thường 1.306 tới 1.459 (400 lượt, 2 sao). Trong chương 1 Pin chỉ có ở khoảng 11% số phiên của người mua hết, nên chưa làm lệch trung bình.
- Mã trong hai bộ CSV theo bảng mã chính thức ở `../thiet-ke-hang-ban.md` mục 4.1.
- Đồ Trái Đất hiện không bán được, sim tính bằng 0 Tally. Phần Fizzo chưa đo.
- Sim không có chuyến đêm, co-op cả chương và luật nghề của tàu. Chưa playtest.

## Chạy lại

`TradeProduct.csv` và `Ingredient.csv` ở thư mục này là phương án A, ở `giam-do-sua/` là B. Chép đè vào `config/chuong-1/` là dùng được. Đo mà không sửa config, từ gốc repo:

```
C1_CONFIG=projects/game-moi/ban-giao/hang-ban/gia-gd183 node projects/game-moi/sim/chuong-1.mjs
```
