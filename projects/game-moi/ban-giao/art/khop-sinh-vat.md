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

## Scrapmaw, BS-1

Ba bảng: `BS-1-p1` (2 bộ phận), `BS-1-p2` (19), `BS-1-day` (4, dùng chung cho hai pha). Động tác theo `briefs/dot57-dong-tac-scrapmaw.md`.

Hai trường thêm:

| Trường | Nghĩa |
|---|---|
| `an` | Mặc định không vẽ. `khoang` và `loi` chỉ bật từ lúc vỏ bắt đầu mở |
| `buoc` | Chỉ có ở đốt lặp. Xếp đốt kế cách đốt trước đúng `buoc` px, vẽ đè lên phần dư 24 px. Đốt nằm ngang, gốc bên trái |

| Mã trong bảng động tác | Bộ phận |
|---|---|
| P1-THAN, P1-DAU | `BS-1-p1`: `than`, `dau`. Hàm mở là phóng `dau` tới 1,1 |
| P1-CANG | `BS-1-day`: `dotCang` xếp nối, `mong` ở ngọn. Màu da thường, rộng 0,74 u |
| P1-XT1 tới XT3 đã đứt | `BS-1-day`: `dotXT` xếp nối, `dauDut` ở ngọn, rộng 0,85 u. Lúc còn căng giữ ba tấm `BS-1_NEO-*` đang có |
| P2-DAU, P2-THAN, P2-DUOI | `BS-1-p2`: `dau`, `than` và `dot1`, `duoi1` tới `duoi3`. Chuỗi cha con từ `than` ra đuôi |
| P2-VO-T, P2-VO-P, P2-LOI | `voT`, `voP`, `khoang` và `loi`. Mở vỏ là lật như cánh cửa: co ngang từ 1 về âm 0,8 quanh điểm khớp, không phải xoay |
| P2-C1 tới C3 | `c1`, `c2`, `c3`, mỗi cái `Goc`, `Khuyu`, `Mong`. Đâm ở pha 2 thì ẩn `c1Khuyu`, `c1Mong`, nối `dotCang` và `mong` từ khớp khuỷu |

- Tranh đã duyệt của pha 2 chỉ vẽ ba càng, càng thứ tư khuất sau thân nên không có hình. Đề ghi bốn càng: nếu cần đủ bốn thì vẽ lại `c1` ở sau thân.
- Dáng "Khựng" dựng từ `BS-1-p2` có góc sẵn trong `DANG`, không giống hẳn tấm `BS-1_p2_stagger` cuộn tròn.
- Vỏ văng và mảnh lõi lúc chết: dùng `voP` và `loi` thu nhỏ.
