# Bộ phận có khớp cho sinh vật (GD-149)

Người viết: Art Lead, 2026-12-29. Mỗi con một ảnh gom và một bảng JSON ở `greybox-web/anh/sinh-vat/`. Sinh bằng `art/C/30-khop-sinh-vat/cat.py`, đừng sửa tay. Unity dùng lại được cả hai file.

| Trường | Nghĩa |
|---|---|
| `pxPerU` | Mật độ của ảnh bộ phận, 432, gấp đôi tấm cũ để xoay không mờ. Mọi số px dưới đây cùng mật độ này |
| `khung.w`, `khung.h`, `khung.neo` | Khung của tấm nghỉ đang dùng (`DL-xxx_drift`), neo là điểm đặt vào vị trí con vật. Mọi góc bằng 0 thì ráp ra đúng tấm nghỉ |
| `boPhan[].o` | Chỗ của bộ phận trong ảnh gom: x, y, rộng, cao |
| `dat` | Góc trên trái của bộ phận trong khung |
| `xoay` | Điểm khớp trong khung |
| `cha` | Bộ phận cha, xoay cha thì con xoay theo. `null` là gốc |
| `z` | Thứ tự vẽ, nhỏ vẽ trước |
| `goc` | Khoảng xoay an toàn, độ, dương là theo chiều kim đồng hồ. Quá đó thì lộ mép vẽ bù |

Cách ghép một bộ phận: ma trận cha, dời tới `xoay`, xoay, co theo trục ngang nếu cần, dời ngược `xoay`, vẽ ở `dat`. Khép cánh bằng cách co theo trục ngang trước khi xoay, tới 0,42 vẫn đẹp. Hàm mẫu: `rap()` trong `cat.py`.

## Driftmoth, DL-G01

Bảy bộ phận: `than` (gốc), `canhTruocT`, `canhTruocP`, `canhSauT`, `canhSauP`, `rauT`, `rauP`. T, P là trái, phải trên hình. Ráp lại khớp tranh gốc 98,8% số điểm. Góc của sáu dáng thử nằm ở `DANG` trong `to_kiem.py`, lấy làm số khởi đầu.

Bộ nhớ: ảnh gom 256 x 140 là 140 KB, thay năm tấm 144 x 128 tổng 360 KB.

Tấm chết `DL-G01_dead` nhuộm xám, dùng cùng bộ phận thì mã giảm độ no màu.
