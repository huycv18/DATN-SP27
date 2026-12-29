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

**Lúc chuyển pha và lúc chết (soi clip bản 132, 29/12).** Bỏ hai chỗ đang thay cả con bằng một tranh đứng im. Dùng luôn tấm khớp `BS-1-p2`, không cần hình mới. Ảnh: `art/C/30-khop-sinh-vat/soi-scrapmaw-2.jpg`. Các dáng này mới ghép tĩnh, chưa chạy trong game.

Tranh `BS-1_transition` có cái đầu to gấp 1,84 lần đầu ở pha 2, nên hết 2 giây là trùm nhỏ lại đột ngột. Mã đang bù 1,29 lần, chưa đủ.

| Giây từ lúc vỡ tổ | Dáng | Cỡ | Vị trí |
|---|---|---|---|
| 0 tới 0,12 | Chớp cam như hiện tại, bên dưới đã là dáng lấy đà của pha 2 (thân co) | 1,35 | Trước trụ lõi, nhấc 0,8 u |
| 0,12 tới 0,3 | Bung sang dáng gầm, vượt đà 15% rồi về | 1,35 | Như trên |
| 0,3 tới 1,35 | Gầm: run như cuối lúc lấy đà, đuôi quật qua lại 10 độ | 1,35 | Như trên |
| 1,35 tới 1,6 | Lấy đà | 1,35 | Như trên |
| 1,6 tới 2 | Nhảy xuống bằng dáng lao | 1,35 về 1 | Bay tới chỗ đứng đầu pha 2, chạm sàn đúng giây thứ 2 |

| Dáng mới | Góc |
|---|---|
| Gầm | than -16, dau -14, dot1 -14, duoi1 -22, duoi2 -26, duoi3 -30, c1Goc -40, c1Khuyu -24, c2Goc 34, c2Khuyu 20, c3Goc -36, c3Khuyu -24 |
| Chết, hất lên | Như dáng khựng, đổi than -24, dau -20, c1Goc -40, c2Goc 30, c3Goc -34, duoi1 -20, duoi2 -26, duoi3 -30 |
| Chết, gục | Như dáng khựng, đổi than 30, dau 34, c1Goc 50, c1Khuyu 40, c2Goc 30, c3Goc 44, dot1 -10, duoi1 -24, duoi2 -30, duoi3 -30 |

Lúc chết: hất lên 0,1 giây, giữ 0,15, gục 0,3, rồi đổi sang tranh xác `BS-1_dead` đúng lúc mảnh vỡ bung. Nhãn Nhặt hiện sau khi đã đổi sang xác.

**Trùm sát vách nam.** Càng được chìa qua mép vách thấp. Đồ thấp đặt sát vách đó (ống, hộp, bình) cũng vẽ dưới trùm, để cả con nằm chung một lớp.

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
- Hàm mẫu: `uon()` và `rap()` trong `cat.py`, bản JS ở mục Cách vẽ dải uốn cuối tờ. Arc Eel khoảng 155 lát, Skitter Ray khoảng 130 lát, vẽ hai lần nếu có lớp viền. Giảm số lát khi con nhỏ trên màn hoặc máy yếu.

Càng, đầu đỏ và điện tím lúc báo đòn là mã phủ màu, không có trong bộ phận. Vòng điện quanh Arc Eel vẫn lấy từ hiệu ứng đang có.

Thân Arc Eel: đoạn sát cổ lấy từ chính tranh dáng nghỉ nên sọc và mép bụng liền với đầu, phần còn lại lấy từ dáng bị bắt.

**Số dáng sửa sau khi soi trong game (29/12).** Đã chạy thử trong game bằng cách thay số lúc mở trang, mã trong repo chưa đổi. Ảnh trước và sau: `art/C/30-khop-sinh-vat/soi-dai-uon.jpg`.

| Con, dáng | Đang có | Đổi thành |
|---|---|---|
| Cả hai con | `nhipLoai` ở `dung-cu.mjs` vẫn uốn cả tấm (`uon` 0,05) khi con đã có khớp | Có khớp thì `uon` là 0. Uốn cả tấm cắt hình thành dải dọc, làm mép thân Arc Eel răng cưa |
| Arc Eel, trôi | Cuộn chữ S, mỗi khúc chỉ lệch 4 độ, vòng 2,2 giây | Vòng 3,2 giây, bốn mốc ở bảng dưới. Con nào lệch nhịp thì đang duỗi hay đang cuộn khác nhau |
| Skitter Ray, chạy trốn, `duoiDai` | 8, 12, 14, 16, 18, 18, 14, 10, đứng yên một phía | Quật hai bên: 2, 4, 6, 8, 8, 6, 4, 2 rồi đổi dấu |
| Skitter Ray, tê liệt, `duoiDai` | 8, 14, 20, 24, 26, 24, 20, 12 | 4, 7, 10, 12, 13, 12, 10, 6. Đuôi thôi khép thành vòng |

Arc Eel lúc trôi: góc mỗi khúc = sóng 12 độ trừ đi một phần dáng nghỉ (`nghi` trong bảng của con này).

| Mốc | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Phần dáng nghỉ trừ đi | 0,15 | 0,45 | 0,75 | 0,45 |
| Pha của sóng | 0 | 0,25 | 0,5 | 0,75 |

## Cách vẽ dải uốn

Hàm JS chép dùng được ngay: `art/C/30-khop-sinh-vat/uon.mjs`, có `latUon()` tính vị trí từng lát và `veUon()` vẽ. Đã vẽ thử bằng canvas trong Edge ở bốn dáng (hai con, đứng yên và đang uốn), khớp hàm gốc từ 99,4% tới 99,8% số điểm.

Các bước cho một bộ phận có `doan`:

1. Đưa canvas về hệ tọa độ của bộ phận **cha**, tức gọi `bien()` với cha. Đừng gọi `bien()` với chính dải: `nghi` của dải là danh sách, cộng vào góc sẽ ra NaN và dải biến mất.
2. Gọi `veUon(c, b, anh, goc, nghi)`. `goc` là danh sách góc động của từng khúc, độ, thiếu thì tính là 0. `nghi` là 1 với Skitter Ray, với Arc Eel là 1 lúc cuộn và 0 lúc bơi thẳng.
3. Có lớp viền thì vẽ mọi bộ phận của cả con bằng ảnh viền trước, dải cũng gọi `veUon` với ảnh viền, rồi mới vẽ lại tất cả bằng ảnh thường. Đừng vẽ viền rồi ảnh thường cho từng bộ phận, viền sẽ cắt ngang thân.
4. Thứ tự giữa các bộ phận vẫn theo `z`. Trong một dải thì vẽ lát ở ngọn trước, lát ở gốc sau cùng, để phần chồng luôn bị lát gần gốc hơn che.

**Điểm nối.** Lát đầu tiên bắt đầu đúng ở `xoay`. Mỗi lát rộng `lat[0]`, vẽ dư thêm `lat[1]` về phía ngọn để không hở lúc cong. Phần ảnh nằm trước `xoay` là một mảnh liền, luôn theo `huong`, không uốn, nên chỗ dính với cha không bao giờ gãy. Góc của khúc đầu tăng dần từ 0 nên không có nếp gập ở gốc.

**Ví dụ số: `duoiDai` của Skitter Ray.** `o` = [159, 262, 325, 87], `dat` = [332, 171], `xoay` = [350,05, 222,45], `huong` = -65,37, `doan` = 8, `lat` = [6, 8].

- Gốc dải trong ảnh ở cột 350,05 - 332 = 18,05 và hàng 222,45 - 171 = 51,45.
- Một khúc dài L = (325 - 18,05) / 8 = 38,37 px. Tất cả là 53 lát.

| Lát | Cột cắt trong ảnh | Rộng | Đứng yên: x, y, góc | Mỗi khúc cộng 10 độ: x, y, góc |
|---|---|---|---|---|
| 0, trước gốc | 0 | 26,05 | 342,53, 238,86, -65,37 | 342,53, 238,86, -65,37 |
| 1 | 18,05 | 14 | 350,05, 222,45, -65,37 | 350,05, 222,45, -64,59 |
| 2 | 24,05 | 14 | 352,55, 217,00, -65,36 | 352,62, 217,03, -63,02 |
| 10 | 72,05 | 14 | 373,00, 173,58, -61,10 | 378,72, 176,91, -46,24 |
| 25 | 162,05 | 14 | 425,48, 100,75, -44,03 | 456,45, 134,83, -5,72 |
| 52, ngọn | 324,05 | 0,95 | 559,05, 9,92, -29,67 | 598,07, 199,19, 50,33 |

Ở ngọn, góc lệch đúng 80 độ, bằng 8 khúc nhân 10 độ. Mỗi lát vẽ bằng: dời tới x, y, xoay theo góc, rồi `drawImage(anh, o.x + cột, o.y, rộng, 87, 0, -51,45, rộng, 87)`.

**Góc để bơi.** Cho sóng chạy từ gốc ra ngọn: góc khúc i = biên độ x sin(2 x pi x (t / chu kỳ - i / số khúc)). Góc cộng dồn nên biên độ mỗi khúc nhỏ thôi. Số thử đẹp: Arc Eel bơi thẳng [-14, -8, 10, 24, 20, -4, -26, -26, -4, 22], đuôi Skitter Ray quẫy về một phía [8, 12, 14, 16, 18, 18, 14, 10].

**Tốc độ.** Vẽ cả con ở cỡ gốc trong Edge ẩn mất khoảng 0,7 tới 4,7 ms một lần trên máy này, số thô, chưa đo trong game. Vẽ thẳng 30 con mỗi khung là quá nặng, nên dựng sẵn các khung vào kho như `createKhop` đang làm với hai con đầu.

## Scrapmaw phase 2 cỡ mới (GD-167)

Hình phase 2 xuất lại ở 108 px mỗi u cho cỡ phóng 1,67 lần. Nét tô lại bằng AI rồi nắn khớp từng điểm về hình cũ, nên dáng, tên bộ phận, bộ phận cha, thứ tự vẽ và điểm xoay giữ nguyên theo tỉ lệ.

**Cỡ mới nằm sẵn trong bảng hình.** `pxPerU` của bộ này đã tính theo cỡ phóng, nên con vật tự to lên 1,67 lần. Mã đừng nhân thêm.

| | Cũ | Mới, máy tính | Mới, điện thoại |
|---|---|---|---|
| Tấm khớp `BS-1-p2.webp` | 512 x 528 px, 69 KB | 1024 x 840 px, 181 KB | 1024 x 312 px, 84 KB |
| Năm hình rời và bản lật | 188 KB | 439 KB | 171 KB |
| Tổng phase 2 | 257 KB | 620 KB | 254 KB |
| Khung con vật trong bảng khớp | 490 x 411 px | 893 x 749 px | 496 x 416 px |

- Lề quanh canvas ghép (`LE_TRUM`, 96 px) phải tăng theo, khoảng 1,62 u nhân `pxPerU` của hình. Giữ 96 px thì càng và đuôi bị cắt lúc vươn.
- Khuỷu tay và gốc đuôi đã làm mềm chỗ nối, xoay không còn gãy bậc màu.
- Điện thoại có tấm khớp và bảng khớp riêng ở `art/C/31-hinh-dien-thoai/thay/`. `xuat_nho.py` tự lấy, không phải làm gì thêm.
- Hình cũ giữ ở `art/C/30-khop-sinh-vat/pha2-cu/`, hình nét ở `pha2-net/`. Xuất lại: `cat.py BS-1-p2`, thêm `nho` cho bản điện thoại.
