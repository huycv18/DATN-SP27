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

Bảy bộ phận: `than` (gốc), `canhTruocT`, `canhTruocP`, `canhSauT`, `canhSauP`, `rauT`, `rauP`. T, P là trái, phải trên hình. Ghép lại khớp tranh gốc 98,8% số điểm. Góc của sáu dáng thử nằm ở `DANG` trong `to_kiem.py`, lấy làm số khởi đầu.

Bộ nhớ: ảnh gom 256 x 140 là 140 KB, thay năm tấm 144 x 128 tổng 360 KB.

Tấm chết `DL-G01_dead` nhuộm xám, dùng cùng bộ phận thì mã giảm độ no màu.

## Scrapmaw, BS-1

Ba bảng: `BS-1-p1` (13 bộ phận), `BS-1-p2` (22), `BS-1-day` (4, dùng chung cho hai pha). Động tác theo `briefs/dot57-dong-tac-scrapmaw.md`.

Ba trường thêm:

| Trường | Nghĩa |
|---|---|
| `an` | Mặc định không vẽ. `khoang` và `loi` chỉ bật từ lúc vỏ bắt đầu mở |
| `truc` | Hướng của bản lề, độ so với trục dọc. Co bề ngang thì co vuông góc với bản lề này: xoay `truc`, co, xoay ngược `truc`. Không có thì là 0 |
| `buoc` | Chỉ có ở đốt lặp. Xếp đốt kế cách đốt trước đúng `buoc` px, vẽ đè lên phần dư 24 px. Đốt nằm ngang, gốc bên trái |

| Mã trong bảng động tác | Bộ phận |
|---|---|
| P1-THAN | `BS-1-p1`: `khucDuoi` (gốc), `khucGiua` bên trái, `khucPhai` bên phải, `khucSau` vòng sau trụ. Thở: từng khúc phóng 1,03 tới 1,05, lệch pha nhau. `cut` là cục cụt để giật |
| P1-DAU | `dau` gồm cổ, vỏ sắt, ống, hộp. Bốn lớp miệng là con của `dau`: `hong`, `rangTrong`, `vanh`, `rangNgoai`. Há: phóng `rangNgoai` 1,1. Ngậm: `rangNgoai` 0,84, `rangTrong` 0,7. Nhìn trái: lật ngang `dau` về âm 0,94. Dời được khoảng 28 px (0,4 u) mỗi phía, ngẩng 24 độ |
| Trụ phòng | `loi` để sáng theo nhịp, `napLoi` là nắp, chỉ lộ khi đầu ngẩng, `de` là đế |
| P1-CANG | `BS-1-day`: `dotCang` xếp nối, `mong` ở ngọn. Màu da thường, rộng 0,74 u |
| P1-XT1 tới XT3 đã đứt | `BS-1-day`: `dotXT` xếp nối, `dauDut` ở ngọn, rộng 0,85 u. Lúc còn căng giữ ba tấm `BS-1_NEO-*` đang có |
| P2-DAU, P2-THAN, P2-DUOI | `BS-1-p2`: `dau`, `than` và `dot1`, `duoi1` tới `duoi3`. Chuỗi cha con từ `than` ra đuôi |
| P2-VO-T, P2-VO-P, P2-LOI | `voT`, `voP`, `khoang` và `loi`. Mở vỏ là lật như cánh cửa: co ngang từ 1 về khoảng âm 0,8 quanh bản lề `truc`, không phải xoay |
| P2-C1 tới C3 | `c1`, `c2`, `c3`, mỗi cái `Goc`, `Khuyu`, `Mong`. Đâm ở pha 2 thì ẩn `c1Khuyu`, `c1Mong`, nối `dotCang` và `mong` từ khớp khuỷu |

- Tranh đã duyệt của pha 2 chỉ vẽ ba càng, càng thứ tư khuất sau thân nên không có hình. Đề ghi bốn càng: nếu cần đủ bốn thì vẽ lại `c1` ở sau thân.
- Dáng "Khựng" dựng từ `BS-1-p2` có góc sẵn trong `DANG`, không giống hẳn tấm `BS-1_p2_stagger` cuộn tròn.
- Vết nứt lõi: `nut1`, `nut2`, `nut3` là con của `loi`, mặc định ẩn, bật cộng dồn mỗi nấc một lớp.
- Vỏ văng và mảnh lõi lúc chết: dùng `voP` và `loi` thu nhỏ.

## Dáng cảnh giác dùng chung ảnh

`DL-G01-alert.json`, `DL-G02-alert.json`, `DL-G04-alert.json` trỏ cùng ảnh gom với dáng nghỉ, thêm `nghi` là góc đứng yên của từng bộ phận. Dáng bỏ chạy của Driftmoth và Skitter Ray khép hẳn cánh, dựng từ bộ phận không giống tranh, nên giữ tấm cũ hoặc dùng dáng nghỉ đập cánh nhanh. Arc Eel cảnh giác khác màu, chưa có ảnh gom riêng.

## Skitter Ray, Sting Krill, Arc Eel

| Con | Bộ phận | Ghép lại khớp tranh gốc |
|---|---|---|
| `DL-G02` | `than`, hai râu cuộn `sungT`, `sungP`, ba dải uốn `duoiDai`, `vayTDai`, `vayPDai` | 88,6%, lệch ở mép vì đuôi và vây được duỗi ra rồi uốn lại |
| `DL-G04` | `than`, `dau`, `dot2`, `dot3`, `duoi`, `quat`, hai càng `cangGan`, `cangXa`, `canhTruoc`, `canhSau`, ba chân, hai râu | 98,9% |
| `DL-G05` | `dau`, `ham`, `vayNguc`, `thanDai` | Không đo, vì thân dựng lại từ dáng duỗi thẳng |

**Lớp viền sáng (`vien`).** Skitter Ray và Sting Krill trong game có viền sáng quanh cả con. File `<mã>-vien.webp` cùng chỗ `o` với ảnh gom. Vẽ hết mọi bộ phận bằng ảnh viền trước, rồi vẽ lại mọi bộ phận bằng ảnh thường, cùng ma trận. Như vậy viền chỉ nằm ở mép ngoài, không cắt ngang thân.

**Dải uốn liền (`doan`).** Thân Arc Eel (`thanDai`), đuôi và hai vây Skitter Ray là dải nằm ngang trong ảnh gom, gốc ở `xoay`, chia `doan` khúc đều nhau. Mã vẽ từng lát đứng, mỗi lát xoay theo hướng tại chỗ đó. Đổi so với bản 2026-12-29 sáng: góc bắt đầu từ 0 ngay tại gốc nên gốc dải luôn liền với bộ phận cha.

| Trường | Nghĩa |
|---|---|
| `doan` | Số khúc |
| `lat` | [bề rộng lát, phần chồng thêm], px |
| `huong` | Góc của dải lúc rời gốc, độ. Không có thì là 0 |
| `nghi` | Danh sách góc cộng thêm ở từng khúc để ra dáng đứng yên |

- Hướng tại khoảng cách s = `huong` + tổng của (nghi i + góc động i) nhân kẹp((s - i x L) / L, 0, 1), L là chiều dài một khúc.
- Điểm kế tiếp = điểm trước + bề rộng lát theo hướng đó. Vẽ từ ngọn về gốc. Phần trước gốc vẽ một mảnh, theo `huong`.
- Skitter Ray luôn cộng `nghi` vì đó là dáng của tranh. Arc Eel: `nghi` là dáng cuộn chữ S, bơi thẳng thì không cộng, chuyển dáng thì trộn từ 1 về 0.
- Hàm mẫu: `uon()` và `rap()` trong `cat.py`. Arc Eel khoảng 155 lát, Skitter Ray khoảng 130 lát, vẽ hai lần nếu có lớp viền. Giảm số lát khi con nhỏ trên màn hoặc máy yếu.

Càng, đầu đỏ và điện tím lúc báo đòn là mã phủ màu, không có trong bộ phận. Vòng điện quanh Arc Eel vẫn lấy từ hiệu ứng đang có.

Thân Arc Eel: đoạn sát cổ lấy từ chính tranh dáng nghỉ nên sọc và mép bụng liền với đầu, phần còn lại lấy từ dáng bị bắt.
