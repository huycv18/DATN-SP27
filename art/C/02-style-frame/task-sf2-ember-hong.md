# Concept art số 2: style frame trạm Ember lúc hỏng - các bước làm

Ngày 2026-11-27. Mục tiêu: ra **một** bức concept art trạm Ember lúc mới tỉnh dậy, để Lead duyệt cùng 3 bức còn lại. Bức này là nửa "trước" của cặp trước và sau với SF3 (`task-sf3-ember-sua.md`, cùng thư mục). Hai bức dùng **cùng một góc máy, cùng một bản nét kiến trúc**, chỉ khác lớp trạng thái và ánh sáng. Số giờ là ước lượng cho 1 artist.

## Bức này vẽ gì

| Mục | Giá trị |
|---|---|
| Cảnh | Nguyễn Việt (PC-1, bộ đồ cam) vừa về từ chuyến đầu, đứng ở cửa Khoang neo hỏng, sắp sửa lần đầu. Trạm tối, chỉ còn ánh lạnh lọt qua cửa sổ vỡ ở vỏ bắc và vài đèn chờ cam rất nhỏ ở Buồng ngủ đông, Cửa khí. Khoang neo, Khoang liên lạc, Động cơ chính chết đèn, đầy mảnh vỡ. Ngoài mép trạm thấy bãi vỡ The Wake quay chậm |
| Khoảnh khắc | Đúng cảnh của UI-10: người chơi đứng ở cửa Khoang neo (hỏng, mục tiêu hiện tại), gợi ý "Giữ E sửa" (`projects/game-moi/ux/de-xuat-topdown/README.md` mục UI-10) |
| Nhân vật | Nguyễn Việt, nam, khoảng 29 tuổi, 1,0 u, khoảng 5,5 đầu, khối tròn, tóc đen dài ngang vai búi gọn (`gdd/he-thong/ho-so-nhan-vat.md` mục 2b.1) |
| Tình trạng trạm | **Tối, cũ, có vết mòn, không trắng sạch.** Ember hỏng nặng nên thức muộn nhiều năm. Vỏ và sàn sờn, rỉ, có miếng vá, vẽ bằng mảng lớn từ 4 px, không rải chi tiết vụn. Không vẽ như phòng thí nghiệm mới |
| Cảm giác cần ra | Lạnh, im, bị bỏ rơi, nhưng có một điểm ấm nhỏ để bám vào. Người xem phải muốn thắp sáng chỗ này |
| Vì sao chọn cảnh này | Tín hiệu tiến trình chính của game là trạm ấm dần theo số khoang sửa xong (`tram-va-cang.md` mục 7 dòng "Khoang sửa xong", `boi-canh-cho-art.md` mục 3 dòng Station Ember). Bức này đặt mức 0 của thang ấm đó |
| Khổ, góc nhìn | 1920x1080, isometric theo `art/art-style-chung.md` mục 9. Thông số chính xác ở mục "Góc máy" dưới đây, SF3 dùng y nguyên |
| Mặt bằng | Lấy từ UI-10 (Lead duyệt 2026-11-23): cột 1 tới 3 của sơ đồ `tram-va-cang.md` mục 2.6b, dựng lại trên lưới thoi. Chỉ lấy mặt bằng, không lấy góc camera của UI-10 |
| File làm việc | `art/C/02-style-frame/sf2-ember-hong.psd` |

## Góc máy (dùng chung với SF3, không đổi)

| Thông số | Giá trị |
|---|---|
| Camera Unity | Rotation (45, 45, 0), orthographic, 108 px mỗi u. Không thử nghiêng 50 tới 55 độ ở bức này, để SF2 và SF3 chồng khít |
| Tâm khung | Chân Việt ở (960, 540), đứng giữa ngưỡng cửa Khoang neo, giống UI-10 |
| Hướng thế giới trên màn hình | Tây xuống trái, đông lên phải, bắc lên trái, nam xuống phải. Hành lang chính chạy chéo từ dưới trái (đầu tây, Động cơ chính) lên trên phải (về phía Xưởng, Kho, Cảng) |
| Ô sàn 1 x 1 u | Hình thoi rộng 153 px, cao 108 px |
| Chiều cao vật đứng | 108 px mỗi u, như UI-10 (tường thấp 0,8 u cao 86 px). Việt cao 108 px |
| Mặt thấy được của vật | Mặt trên, mặt tây (quay xuống trái màn hình) và mặt nam (quay xuống phải màn hình) |
| Công thức đặt điểm (để tự tính thêm) | Gốc tọa độ ở tâm hành lang cột 2, x tăng về đông, z tăng về bắc, h là độ cao (u). Màn x = 960 + 76,4 nhân (x - z - 1,5). Màn y = 540 - 54 nhân (x + z + 1,5) - 108 nhân h |

Kích thước phòng theo UI-10 và giả định G5 của nó: mỗi khoang rộng 5,74 u (tây đông), sâu 6 u (bắc nam), bước cột 5,93 u, hành lang rộng 3 u, khe cửa 2 u ở giữa mỗi khoang.

### Điểm mốc trên màn hình (px, mặt sàn, h = 0)

| Điểm | x, y | Ghi chú |
|---|---|---|
| Cửa Khoang neo, chân Việt | 960, 540 | Tâm khung |
| Cửa Khoang dẫn đường | 731, 378 | Đối diện cửa Khoang neo qua hành lang |
| Cửa Cửa khí | 507, 860 | |
| Cửa Bến Skiff | 278, 698 | |
| Cửa Buồng ngủ đông | 1413, 220 | |
| Cửa Khoang liên lạc | 1184, 58 | Sát mép trên |
| Tâm hành lang ở đầu tây (mặt Động cơ chính) | 173, 934 | |
| Tâm hành lang ở cột 2 | 845, 459 | Hành lang tiếp tục lên trên phải ra ngoài khung |

Bốn góc sàn mỗi khoang (tây, bắc, đông, nam). Góc ngoài khung vẫn ghi để nối đường nét cho đúng:

| Khoang | Góc tây | Góc bắc | Góc đông | Góc nam |
|---|---|---|---|---|
| Khoang neo | 741, 695 | 1179, 385 | 1638, 709 | 1199, 1019 |
| Cửa khí | 288, 1015 | 726, 705 | 1185, 1029 | 746, 1339 (ngoài) |
| Buồng ngủ đông | 1194, 375 | 1632, 65 | 2091, 389 (ngoài) | 1652, 699 |
| Khoang dẫn đường | 53, 209 | 492, -101 (ngoài) | 950, 223 | 512, 533 |
| Bến Skiff | -400, 529 (ngoài) | 39, 219 | 497, 543 | 58, 853 |
| Khoang liên lạc | 506, -111 (ngoài) | 945, -421 (ngoài) | 1403, -97 (ngoài) | 965, 213 |
| Động cơ chính (khối 3 x 3 u, cao 2,5 u) | -171, 1015 (ngoài) | 58, 853 | 288, 1015 | 58, 1177 (ngoài) |

Đỉnh Động cơ chính (h 2,5 u): góc đông ở 288, 745, góc bắc ở 58, 583. Vỏ bắc ngoài của trạm (z 7,7) có chân đi qua -201, 367 và 716, -281. Vỏ nam ngoài (z -7,7) có chân đi qua 1204, 1037 và 1663, 713, kéo dài cắt mép phải ở y khoảng 532.

## Bố cục

| Vùng màn hình | Thấy gì |
|---|---|
| Giữa | Việt ở cửa Khoang neo, vòng sáng mục tiêu dưới chân, nhìn chéo xuống phải vào khoang |
| Dưới phải (phần tư lớn nhất) | Khoang neo trọn vẹn: tời neo vỡ, cáp đứt, dầm sập. Đây là khoang chính của bức |
| Phải | Buồng ngủ đông khoảng 90%: 1 buồng mở còn ánh cam yếu, 3 hòm nắp kim loại kín, khu hồi sức trống |
| Góc dưới phải | Mép cắt của vỏ nam, ngoài đó là khoảng không và mảnh vỡ The Wake quay chậm bên dưới trạm |
| Trên trái | Vỏ bắc ngoài cao, có cửa sổ vỡ và một lỗ thủng. Ánh lạnh từ đây chéo xuống phải, đổ vũng sáng ở hành lang gần Việt |
| Trái | Khoang dẫn đường và Bến Skiff (khóa, chưa mở ở chương này), tối hẳn, ít chi tiết |
| Góc dưới trái | Khối Động cơ chính chết, tối, làm khung tiền cảnh |
| Dưới giữa | Nửa trong của Cửa khí, có một đèn chờ cam nhỏ |
| Trên phải | Hành lang chạy ra khỏi khung về phía Xưởng, Kho, Cảng. Một góc Khoang liên lạc ở mép trên |

Thứ tự mắt người xem: Việt và vòng mục tiêu, Khoang neo hỏng, ánh cam của buồng ngủ đông đang mở, cửa sổ vỡ và bãi vỡ quay ngoài kia, hành lang tối dẫn đi xa.

Chừa HUD theo vị trí UI-10: trên phải (mục tiêu), dưới phải (sơ đồ trạm thu nhỏ). Không đặt chi tiết quan trọng ở 2 vùng này. Vùng dưới phải trùng phần khoảng không ngoài vỏ nam, nên tự nhiên trống.

## Những khoang hiện trong khung

Trạng thái lúc đầu game theo `tram-va-cang.md` luật 6: trước khi Khoang neo hoạt động, chỉ Cửa khí, Kho, Buồng ngủ đông dùng được.

| Khoang | ID | Phạm vi | Trạng thái ở SF2 | Thấy bao nhiêu | Vẽ gì |
|---|---|---|---|---|---|
| Khoang neo | KH04 | MVP | Hỏng, mục tiêu | Trọn | Tời neo lớn (trống tời đường kính khoảng 2,4 u, cao 1,6 u) giữa phòng, cáp neo đứt nằm cuộn lỏng, đầu cáp trôi ra ngoài qua cổng cáp ở giữa tường nam của khoang, tâm cổng tại (1419, 864). SF3 dùng đúng cổng này cho cáp căng. Bàn điều khiển chết, màn hình nứt. Một dầm trần sập chéo qua phòng. Cửa kẹt mở một nửa |
| Buồng ngủ đông và khu hồi sức | KH01 | MVP | Dùng được, đèn chờ | Khoảng 90% | 4 buồng nằm thành hàng (mỗi buồng khoảng 1 x 2,2 u, cao 0,9 u). Buồng của Việt có nắp kính đang mở, lòng buồng còn ánh cam yếu và hơi lạnh bốc. 3 buồng tắt đã đóng thành hòm: nắp kim loại kín che hết mặt kính, biển tên gắn trên nắp để trống (chữ do game đặt). Ba hòm dùng chung một asset, không đèn, có vết mòn (`cot-truyen.md` mục 2.6, 2.7). Khu hồi sức là 2 khung đỡ trống |
| Cửa khí | KH02 | MVP | Dùng được, đèn chờ | Khoảng 65%, nửa sát hành lang | Cửa trong của khoang khí, giá nạp Oxy, một đèn chờ cam nhỏ trên khung cửa |
| Động cơ chính | KH13 | MVP | Hỏng | Khoảng 55%, mặt tây và mặt nam | Khối máy 3 x 3 u cao 2,5 u chặn đầu tây hành lang. Ống xả nứt, vỏ cháy sém, không một đèn nào sáng |
| Khoang liên lạc | KH06 | MVP | Hỏng | Khoảng 25%, góc sát cửa | Cửa kẹt, một phần bàn ăng ten và màn hình chết thấy qua khe cửa |
| Xưởng | KH05 | MVP | Hỏng | Dưới 15%, sát mép trên phải | Mép tường, khung cửa kẹt tối, vài mảnh vỡ ở khe cửa. Vẫn tách lớp `do-xuong-hong` và `manh-vo-xuong` vì SF3 ẩn 2 lớp này khi Xưởng đã sửa |
| Khoang dẫn đường | KH08 | Sau MVP | Khóa | Gần trọn | Cửa sập kín. Bàn sao chết. Ít chi tiết, tông tối nhất khung |
| Bến Skiff | KH09 | Sau MVP | Khóa | Khoảng 60% | Cửa sập kín. Giá đỡ tàu nhỏ trống. Ít chi tiết |

Ngoài khung: Kho (KH03), Cảng (KH07). Cảng thuộc SF4.

Quy ước phân biệt trạng thái bằng hình, không cần UI: khoang **hỏng sửa được** thì cửa kẹt mở, có mảnh vỡ. Khoang **khóa** thì cửa sập kín, gần như không thấy bên trong. Khoang **dùng được** thì có ít nhất một đèn chờ cam.

## Lớp cảnh

Mỗi lớp là một nhóm riêng trong PSD. Cột "Chung SF3" là lớp phiên SF3 chép sang dùng nguyên, không vẽ lại.

| Nhóm lớp | Chứa gì | Chung SF3 |
|---|---|---|
| `ref-luoi` | Lưới thoi 1 u, đường bao khoang theo bảng điểm mốc. Ẩn khi xuất | Có |
| `bg-khong-gian` | Nền tím chàm, sao vệt cung (trạm đang xoay) | Không, SF3 đổi khi trạm đã neo |
| `bg-manh-vo` | Mảnh vỡ The Wake xa, thấy qua cửa sổ vỡ và dưới mép vỏ nam. Mờ, không nét, có vệt nhòe theo chiều quay | Không |
| `kien-truc-line`, `kien-truc-flat` | Sàn, tường thấp, khung cửa, vỏ bắc ngoài, mép cắt vỏ nam, khối Động cơ chính | Có |
| `cua-<khoang>` | Cánh cửa mỗi khoang (kẹt, sập kín, mở) | Có, SF3 đổi khoang nào đã sửa |
| `do-<khoang>-hong` | Đồ đạc trạng thái hỏng của từng khoang (tời neo vỡ, bàn chết, 3 hòm) | Không, SF3 thay bằng `do-<khoang>-sua` |
| `manh-vo-<khoang>` | Mảnh vỡ trong từng khoang và ngoài hành lang, mỗi khoang một lớp | Không, SF3 xóa lớp của khoang đã sửa |
| `nhan-vat` | Việt | Tùy SF3 |
| `shade` | Bóng khối 2 tới 3 tông | Có phần kiến trúc |
| `glow-hong` | Đèn chờ cam, ánh lạnh cửa sổ, vòng mục tiêu | Không |
| `vet-sang`, `suong` | Vệt sáng xuyên cửa sổ, sương lạnh sát sàn | Không |
| `hud` | HUD mẫu | Không |

Tên lớp theo khoang, giữ đúng chữ để SF3 bật tắt: `khoang-neo`, `buong-ngu-dong`, `cua-khi`, `dong-co`, `lien-lac`, `xuong`, `dan-duong`, `ben-skiff`. Ví dụ `do-khoang-neo-hong`, `manh-vo-xuong`. Khoang nào có trong khung cũng có đủ cặp `do-<khoang>-hong` và `manh-vo-<khoang>`, kể cả khi chỉ thấy một góc. Mảnh vỡ ngoài hành lang để lớp `manh-vo-hanh-lang`, mảnh vỡ trôi dưới vỏ nam để trong `bg-manh-vo`.

Cách làm này khớp `C/04-bang-mau/cau-truc-bang-mau.md` lớp 3: trạm đổi trạng thái chủ yếu bằng đèn, chỉ vẽ thêm đồ đạc và mảnh vỡ thay đổi, không vẽ lại kiến trúc.

## Bảng màu

Lớp 2 "Trạm Ember lúc hỏng" trong `cau-truc-bang-mau.md`: xám xanh lạnh, tối, đèn chớp. Hex đề xuất lấy từ phác thảo của artist `C/06-moi-truong/phac-thao-style/03-tram-ember-hong.svg`, chốt sau khi chạy `python art/C/04-bang-mau/kiem-mau.py`.

| Nhóm | Hex | Nguồn |
|---|---|---|
| Không gian ngoài trạm | `#1E1C3D`, chỗ sâu `#0C0A22` | `art-style-chung.md` mục 5, phác thảo 03 |
| Nét | `#0C0A22` (chàm rất tối, không dùng đen trung tính) | `art-style-chung.md` mục 2 |
| Kiến trúc trạm 3 tông và viền sáng | Tối `#17142F`, giữa `#272244`, sáng `#383158`, viền `#4A4272` | Phác thảo 03, đề xuất |
| Mảng vỏ đỏ rỉ (nhấn, không ở sát Việt) | `#64302F`, `#9A4636`, `#C8654A` | Phác thảo 03, ref Lead "vỏ tàu đỏ kem có rỉ" |
| Ánh lạnh qua cửa sổ, sao | `#C9C6FF` | Phác thảo 03, đề xuất |
| Đèn hỏng chớp (lạnh) | `#9CB8FF` | Phác thảo 03, đề xuất |
| Đèn chờ cam ấm | `#FFA84A` | Phác thảo 03, đề xuất. Cùng màu đèn SF3 sẽ dùng, chỉ khác lượng |
| Việt | `#F26B1D` | Đã chốt, slot 1 |
| Vòng mục tiêu ở cửa Khoang neo | `#FFF4D6` | Lớp 1: trắng ấm là "tương tác được" |
| Driftmoth ngoài cửa sổ | `#80C5C8` | Lớp 1 |

Không dùng: đỏ `#FF3B30` và vàng hổ phách `#FFB020` cho đèn trạm (đó là màu báo đòn), cặp màu The Wardens, 3 màu slot còn lại. Không đèn khẩn cấp đỏ, vì đỏ là nguy hiểm trong lớp 1. Trạm hỏng đọc bằng bóng tối và mảnh vỡ, không bằng đèn đỏ.

### Ngân sách diện tích (đo trên lớp flat cộng glow)

| Thứ | Diện tích khung |
|---|---|
| Tối (kiến trúc, khoang khóa, không gian) | Từ 85% |
| Ánh lạnh (cửa sổ, vệt sáng, vũng sáng lạnh) | 5 tới 8% |
| Ánh cam ấm (đèn chờ, lòng buồng ngủ đông mở) | Tối đa 3%. Đây là mức 0 của thang ấm, SF3 phải nhiều hơn rõ |
| Màu rực có nghĩa (Việt, vòng mục tiêu, Driftmoth) | Tối đa 3% |

## Ánh sáng

| Nguồn | Hướng, vị trí | Màu | Vai trò |
|---|---|---|---|
| Sáng chính | Từ trên trái màn hình, như SF1. Mặt trên sáng nhất, mặt tây (trái) sáng vừa, mặt nam (phải) tối | `#C9C6FF` rất nhạt | Giữ hình khối, đồng bộ hướng sáng cả 4 bức |
| Vệt sáng xuyên cửa sổ vỡ | Từ vỏ bắc ngoài (trên trái) chéo xuống phải, 2 tới 3 vệt. Một vệt đổ vũng sáng lạnh trên hành lang cạnh Việt | `#C9C6FF` | Vũng sáng dẫn mắt kiểu Death's Door. Mép vệt có bóng kép mờ về một phía để gợi trạm đang xoay |
| Đèn chờ Buồng ngủ đông | Lòng buồng của Việt, 1 đèn nhỏ ở bàn buồng | `#FFA84A` | Điểm ấm lớn nhất khung, vẫn nhỏ |
| Đèn chờ Cửa khí | 1 đèn trên khung cửa trong | `#FFA84A` | Điểm ấm thứ hai |
| Đèn hỏng chớp | 1 dải đèn sàn hành lang còn chớp, ở đoạn giữa Việt và Buồng ngủ đông | `#9CB8FF` | Gợi "đèn chớp" của lớp 2, không thêm cái thứ hai |
| Đèn ngực bộ đồ Việt (đề xuất mới) | Nón sáng hẹp từ ngực Việt chiếu vào Khoang neo | `#C9C6FF`, độ mờ thấp | Kéo mắt từ Việt vào khoang mục tiêu. Engine làm bằng spot light gắn nhân vật, xem Giả định |
| Driftmoth ngoài cửa sổ | 2 tới 3 con nhỏ trôi ngoài lỗ thủng vỏ bắc | `#80C5C8` | Điểm lạnh có sự sống, gợi sinh vật bị mảnh vỡ hút tới |
| Sương lạnh | Sát sàn ở khoang hỏng và Động cơ chính | Ngả `#272244` | Chiều sâu, xa thì nhạt |

Trạm đang xoay chậm (`tram-va-cang.md` luật 6: hình nền trôi). Chọn một chiều xoay là **chiều kim đồng hồ nhìn từ trên** và giữ đúng cho sao vệt, mảnh vỡ ngoài và bóng kép của vệt sáng. Báo phiên SF3 chiều này vì SF3 là lúc đã neo, trạm đứng yên.

## Những gì cần có trong khung

| Có | Kiểm |
|---|---|
| Việt cao 108 px, chân ở (960, 540), hướng chéo xuống phải | Đúng tọa độ, tách khỏi nền khi chuyển đen trắng |
| Vòng mục tiêu trắng ấm ở cửa Khoang neo | Là thứ duy nhất trong cảnh có viền trắng ấm |
| Khoang neo hỏng trọn vẹn: tời, cáp đứt ra ngoài vỏ, bàn chết, dầm sập | Nhìn 1 giây biết "phòng này hỏng và là việc cần làm" |
| Buồng ngủ đông: 1 buồng mở có ánh cam, 3 hòm nắp kim loại kín, khu hồi sức trống | Hòm che hết mặt kính, biển tên để trống. Không thấy bên trong hòm |
| Vết mòn, rỉ, miếng vá trên vỏ, sàn và máy | Nhìn là biết trạm cũ. Không mảng nào trắng sạch |
| Cửa khí với một đèn chờ | |
| Động cơ chính tối ở góc dưới trái | Không đèn |
| 2 khoang khóa cửa sập kín | Tối nhất khung, ít chi tiết nhất |
| Vỏ bắc ngoài cao 2,4 u có cửa sổ vỡ, lỗ thủng, vệt sáng lạnh | |
| Mép cắt vỏ nam, thấy độ dày vỏ, ngoài là khoảng không | |
| Sao vệt cung và mảnh vỡ nhòe cùng một chiều quay | |
| Mảnh vỡ trong trạm ở mọi khoang hỏng và rải trên hành lang | Cùng tông kiến trúc, không viền trắng ấm, không phát sáng, không giống đồ nhặt được |
| Tường trong thấp 0,8 u, khung cửa 2 u | |

| Không được có | Vì sao |
|---|---|
| Đèn đỏ, đèn vàng hổ phách trong trạm | Trùng màu báo đòn của lớp 1 |
| Tia lửa vàng hay cáp tóe điện | Trùng hình hazard Cáp chập ngoài Vành đai ngoài |
| Xác, mặt hoặc dáng người ở 3 hòm | Người trong 3 buồng đó đã mất, hòm đóng kín nên không thấy bên trong (`cot-truyen.md` mục 2.6, 2.7). Mất mát kể bằng chiếc hòm. Xem G8 |
| Chữ trên biển tên của hòm | Tên do game đặt, không vẽ vào ảnh |
| Trạm trắng, mới, sạch | Ember cũ và hỏng nặng |
| Mảnh vỡ có viền sáng hoặc nằm một mình như vật nhặt | Lẫn với salvage |
| Thương nhân, tàu, Cảng | Thuộc SF4 |
| Chữ "DẢI GẦN" hay tên cũ trên HUD | Tên cũ đã bỏ |

---

## Nhìn nhanh: 4 giai đoạn, 18 bước

| Giai đoạn | Nói ngắn | Gồm bước | Xong thì có | Thời gian |
|---|---|---|---|---|
| A. Chuẩn bị | Ảnh tham khảo nội thất trạm, lưới thoi và mặt bằng | 1 - 3 | Bảng ảnh, tấm lưới | 0,5 ngày |
| B. Vẽ từng thứ riêng | Kit kiến trúc trạm, đồ đạc 3 khoang chính, mảnh vỡ | 4 - 9 | 6 tờ thiết kế | 2 ngày |
| C. Ghép thành cảnh | Phác, nét, màu, sáng, không gian, HUD | 10 - 15 | Bức concept art | 2,5 ngày |
| D. Kiểm và nộp | Kiểm, so cặp với SF3, trình Lead | 16 - 18 | Bức đã kiểm, trang trình Lead | 0,5 ngày |
| **Tổng** | | **18 bước** | | **khoảng 5,5 ngày** |

Dùng lại của SF1: màu (bước 3) và thước đo (bước 4), Việt (bước 5). Phần nào SF1 chưa có thì làm ở bước tương ứng dưới đây.

## Giai đoạn A - Chuẩn bị (0,5 ngày)

| Bước | Làm gì | Ra file | Xong khi | Giờ |
|---|---|---|---|---|
| 1 | Đọc file này, `tram-va-cang.md` mục 2.6b và 7, `boi-canh-cho-art.md` mục 3 dòng Station Ember. Mở UI-10 bằng trình duyệt để thấy mặt bằng gốc | Không | Nói được bằng một câu bức này cần cảm giác gì | 1 |
| 2 | Gom bảng ảnh số 2 (SF1 đã dùng số 1, 3, 4): nội thất tàu vũ trụ tối bị bỏ, buồng ngủ đông, tời và cơ cấu neo, cửa khí, vỏ thủng nhìn ra không gian, cảnh nội thất isometric có tường thấp. Lọc còn 8 tới 12 ảnh, ghi "lấy gì" trên từng ảnh, ghi nguồn | `01-moodboard/bang-2-tram.png`, thêm dòng vào `nguon.md` | Ảnh nào cũng trả lời được "lấy gì" | 2 |
| 3 | Dựng lưới thoi 1 u trên khổ 1920x1080 theo mục "Góc máy". Vẽ đường bao 7 khoang, hành lang, Động cơ chính theo bảng điểm mốc. Nếu SF1 chưa có màu trạm thì thêm các hex ở mục Bảng màu vào `kiem-mau.py` và chạy | Lớp `ref-luoi` trong PSD, xuất `sf2-luoi.png` | Điểm mốc khớp bảng, sai không quá 4 px | 1 |

Gửi `sf2-luoi.png` cho phiên SF3 ngay khi xong bước 3, để SF3 dựng trên cùng lưới.

## Giai đoạn B - Vẽ từng thứ riêng (2 ngày)

Bản thiết kế, chưa phải asset game. Vẽ đúng góc máy: thấy mặt trên, mặt tây, mặt nam. Mỗi vật 3 tông cộng viền sáng, chi tiết nhỏ nhất 4 px, tối đa 1 họa tiết nhận diện (`art-style-chung.md` mục 2).

| Bước | Vẽ gì | Yêu cầu | Ra file | Giờ |
|---|---|---|---|---|
| 4 | Kit kiến trúc trạm | 2 loại tấm sàn, tường thấp 0,8 u theo 2 hướng (hướng thứ hai lật gương), vật liệu tối, cũ, có mảng mòn và miếng vá, khung cửa 2 u ở 3 trạng thái (kẹt mở, sập kín, mở bình thường), đoạn vỏ bắc ngoài 2,4 u có cửa sổ và 1 lỗ thủng, mép cắt vỏ nam thấy độ dày | `06-moi-truong/kit-tram-sf2.psd` | 5 |
| 5 | Khoang neo hỏng | Tời neo, cáp đứt, bàn điều khiển chết, dầm sập. Vẽ trên mặt sàn thoi đúng cỡ khoang 5,74 x 6 u | `06-moi-truong/khoang-neo-hong.png` | 4 |
| 6 | Buồng ngủ đông | 1 buồng mở, 1 hòm nắp kim loại kín có biển tên để trống (đặt 3 lần), 2 khung hồi sức trống. Buồng mở có lớp glow riêng | `06-moi-truong/buong-ngu-dong-hong.png` | 3 |
| 7 | Động cơ chính hỏng | Khối 3 x 3 x 2,5 u, chỉ cần mặt tây, mặt nam, mặt trên | `06-moi-truong/dong-co-hong.png` | 2 |
| 8 | Bộ mảnh vỡ trong trạm | 6 tới 8 mảnh: tấm trần, dầm cong, thùng đổ, bó cáp, mảnh kính. Cùng tông kiến trúc, đặt cạnh 1 món salvage của SF1 bước 8 để chắc là khác hẳn | `06-moi-truong/manh-vo-tram.png` | 2 |
| 9 | Việt | Dùng hướng chéo xuống từ SF1 bước 5. Chưa có thì vẽ riêng hướng này, tư thế đứng nhìn vào phòng | `05-nhan-vat/viet-sf2.png` (nếu vẽ mới) | 0 tới 2 |

## Giai đoạn C - Ghép thành cảnh (2,5 ngày)

Mỗi bước là một nhóm lớp riêng theo bảng Lớp cảnh.

| Bước | Làm gì | Lớp PSD | Xong khi | Giờ |
|---|---|---|---|---|
| 10 | 3 phác thảo đen trắng khổ nhỏ. Góc máy đã cố định, nên 3 bản chỉ thử 3 cách đặt cửa sổ vỡ, vệt sáng và vũng sáng. Chọn 1 | `sf2-thumb.png` (file riêng) | Mắt đi đúng thứ tự ở mục Bố cục | 3 |
| 11 | Phác nét 1920x1080 trên `ref-luoi`, ráp các mảnh bước 4 tới 9. Nét kiến trúc tách riêng khỏi nét đồ đạc và mảnh vỡ | `kien-truc-line`, `do-<khoang>-hong`, `manh-vo-<khoang>` | Điểm mốc khớp bảng. Gửi `kien-truc-line` cho phiên SF3 | 4 |
| 12 | Tô màu phẳng theo mục Bảng màu | `kien-truc-flat` và flat từng nhóm | Đạt ngân sách diện tích | 3 |
| 13 | Đánh sáng: sáng chính từ trên trái, bóng 2 tới 3 tông. Đèn chờ, ánh lạnh, vòng mục tiêu, đèn chớp ở lớp riêng để dev làm lại bằng đèn Unity | `shade`, `glow-hong`, `vet-sang` | Tắt `glow-hong` vẫn đọc được hình khối | 5 |
| 14 | Không gian và chuyển động: nền, sao vệt cung, mảnh vỡ nhòe cùng chiều kim đồng hồ, sương sát sàn | `bg-khong-gian`, `bg-manh-vo`, `suong` | Nhìn là biết trạm đang xoay, không cần chữ | 3 |
| 15 | HUD mẫu theo vị trí UI-10: mục tiêu HUD-13 "Sửa Khoang neo" trên phải, sơ đồ trạm thu nhỏ HCH-10 dưới phải, gợi ý "Giữ E sửa" cạnh Việt. Không vẽ khối Chờ nhóm và Tally (đầu game, chơi đơn). Xuất 2 bản có và không HUD | `hud` | HUD không che Việt, Khoang neo, buồng ngủ đông mở | 2 |

## Giai đoạn D - Kiểm và nộp (0,5 ngày)

### Bước 16. Kiểm 5 cách (2 giờ)

1. Thu về 1280x720: nhận ra Việt, vòng mục tiêu, Khoang neo hỏng trong 1 giây.
2. Chuyển đen trắng: Việt và vòng mục tiêu tách khỏi nền.
3. Kiểm mù màu (View > Proof Setup > Color Blindness): vòng mục tiêu vẫn khác đèn chờ cam.
4. Đo diện tích ánh cam ấm: tối đa 3% khung. Đo màu rực có nghĩa: tối đa 3%.
5. Nếu SF3 đã có bản flat: chồng SF2 lên SF3 bằng chế độ Difference. Phần kiến trúc phải đen gần hết (trùng khít), chỉ đồ đạc, mảnh vỡ, đèn được khác.

- **Ra file:** `sf2-kiem.png` ghép các ô (gốc, 720p, đen trắng, mù màu, chồng SF3 nếu có)
- **Xong khi:** mọi ô đạt. Ô nào không đạt thì quay lại bước 12 tới 14

### Bước 17. Viết trang trình Lead (1 giờ)

- Viết chung một trang với SF3 nếu được, vì Lead cần xem hai bức cạnh nhau. Không được thì `sf2-trinh-lead.md` dẫn sang trang của SF3.
- Nêu: mức 0 của thang ấm (số % cam), cách phân biệt hỏng, khóa, dùng được bằng hình, chiều xoay.
- Kèm các câu ở mục "Câu cần Lead trả lời" bên dưới, câu nào cũng có đề xuất.

### Bước 18. Nộp (1 giờ)

- Xuất `sf2-ember-hong.png` và `sf2-ember-hong-hud.png`.
- Commit và push nhánh `feature/artist`, báo Lead. PSD nặng thì cân nhắc Git LFS trước khi commit.

---

## Câu cần Lead trả lời

| # | Câu | Đề xuất của artist | Nếu Lead chọn khác |
|---|---|---|---|
| 1 | Camera isometric (45, 45, 0) hay giữ top-down 45 độ đã chốt 2026-11-23? Câu này đã có ở `art-style-chung.md` mục 7, bức này phụ thuộc nó | Isometric | Vẽ lại lớp `kien-truc-line` và bảng điểm mốc theo UI-10 gốc, đồ đạc và ánh sáng giữ được |
| 2 | Ở góc isometric, tường nào cũng che phòng phía sau nó (không chỉ tường bắc như ở top-down). Cho mọi tường trong và vỏ phía gần camera thấp 0,8 u, chỉ vỏ bắc ngoài cao đủ 2,4 u? UI-10 mới duyệt tường thấp cho mặt bắc phòng phía bắc | Có, mọi tường trong 0,8 u | Tường cao có dither theo `ky-thuat.md` luật 40, đẹp hơn nhưng phụ thuộc shader |
| 3 | `tram-va-cang.md` mục 2.6b đặt Động cơ chính ở "hàng hành lang, cột 1, chặn đầu tây", nhưng Cửa khí và Bến Skiff cũng ở cột 1 và mở cửa ra hành lang. Động cơ nằm ở đâu? | Khối 3 x 3 u nằm phía tây cột 1, hành lang vẫn chạy qua cột 1 để vào Cửa khí và Bến Skiff | Nếu động cơ chiếm chỗ hành lang ở cột 1 thì Cửa khí và Bến Skiff mở vào phòng máy, phải dời góc dưới trái của khung. Câu này cũng cần gd-world xác nhận |

## Giả định

| Mã | Giả định | Ai kiểm |
|---|---|---|
| G1 | Cỡ khoang 5,74 x 6 u, hành lang 3 u, khe cửa 2 u, lấy từ UI-10 (giả định G5 của UI-10) | gd-world |
| G2 | Vỏ bắc ngoài cao 2,4 u, tường trong 0,8 u | Lead, câu 2 |
| G3 | Ngoài mép vỏ nam thấy khoảng không và bãi vỡ bên dưới, thay cho vùng đen "ngoài biên mặt bằng" của UI-10 | Dev khi kẹp camera |
| G4 | Đèn ngực bộ đồ Việt là đề xuất mới của art, GDD chưa có. Bỏ được mà bức vẫn đứng, vũng sáng lạnh ở hành lang vẫn dẫn mắt | Dev, gd-character |
| G5 | Chơi đơn: 1 buồng mở. Chơi đơn có 3 hòm. Co-op 2 người thì 2 buồng mở và 2 hòm, không đổi bố cục | Artist |
| G6 | Khoang khóa vẽ cửa sập kín. GDD chỉ ghi "khung tối và một dòng gợi ý truyện" (`tram-va-cang.md` luật 7) | gd-ux |
| G7 | Chiều xoay của trạm là chiều kim đồng hồ nhìn từ trên. GDD không ghi chiều | Artist |
| G8 | **Đã đóng.** Lead chốt 2026-11-26: "khi chết thì cho đóng hòm hết", "Đổi sang hòm". Chơi đơn có 3 hòm nắp kim loại kín, biển tên gắn trên nắp, tên do game đặt. Nguồn: `projects/game-moi/DECISIONS.md` ngày 2026-11-26, `cot-truyen.md` mục 2.6 và 2.7 | Xong |

## Lưu ý

- **Góc nhìn:** isometric là hướng concept của artist, khác top-down 45 độ Lead chốt 2026-11-23, artist trình Lead sau (`art-style-chung.md` mục 7).
- **Cặp với SF3:** không đổi góc máy, tâm khung, bảng điểm mốc hay chiều xoay mà không báo phiên SF3. Đổi một bên là hỏng cặp trước và sau.
- **Trang phục, chờ quyết:** GDD ghi trong trạm nhân vật mặc đồ trạm xám than, có mảng màu slot ở vai và ống tay (`gdd/he-thong/ho-so-nhan-vat.md` mục 2b.1). Brief này đang tả và tính tương phản theo màu cam của bộ đồ ngoài, chưa đổi.
- Tên gọi đúng GDD: Station Ember (Ember), Khoang neo, Buồng ngủ đông, Cửa khí, Khoang liên lạc, Động cơ chính, Khoang dẫn đường, Bến Skiff, The Wake, Driftmoth.
