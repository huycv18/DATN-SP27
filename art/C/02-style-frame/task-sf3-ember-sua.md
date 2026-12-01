# Concept art số 3: style frame trạm Ember đã sửa vài khoang - các bước làm

Ngày 2026-11-29. Mục tiêu: ra **một** bức cho Lead duyệt, cho thấy tín hiệu tiến trình chính của game là trạm ấm dần. SF3 là bản "sau" của SF2 (`task-sf2-ember-hong.md`): cùng góc máy, cùng khung, cùng chỗ đứng của Việt, cùng lớp kiến trúc. Đặt SF2 và SF3 chồng lên nhau, chỉ khoang đã sửa và ánh sáng đổi. Người xem phải chỉ ra khoang đã sửa trong 3 giây mà không cần đọc chữ. Số giờ là ước lượng cho 1 artist.

## Bức này vẽ gì

| Mục | Giá trị |
|---|---|
| Cảnh | Cùng chỗ với SF2. Nguyễn Việt (PC-1) đứng ở ngưỡng cửa Khoang neo vừa sửa xong, quay chéo lên phải về phía Khoang liên lạc (việc tiếp theo). Khoang neo sau lưng Việt sáng cam ấm, sàn sạch, tời neo chạy, cáp neo căng ra ngoài vỏ nam. Ingrid đi ngang hành lang về phía Xưởng, cuối hành lang phía trên phải có ánh cam của Xưởng tràn ra. Phía trái khung vẫn chết: Động cơ chính, Khoang dẫn đường, Bến Skiff tối như SF2. Khoang liên lạc ở mép trên còn hỏng, đèn chớp lạnh |
| Mốc truyện | Sáng ngày Linh vừa tỉnh, sau mốc C1.6 (`gdd/he-thong/cot-truyen.md` dòng 296 tới 302). Khoang neo Hoạt động (C1.2, trạm ngừng xoay), Xưởng Hoạt động (C1.5), Linh vừa giao quest sửa Khoang liên lạc. Động cơ chính chưa lắp giai đoạn 1. Cảng chưa sửa |
| Nhân vật | Nguyễn Việt, nam, khoảng 29 tuổi, 1,0 u, khoảng 5,5 đầu, khối tròn, tóc đen dài ngang vai búi gọn (`gdd/he-thong/ho-so-nhan-vat.md` mục 2b.1) |
| Vì sao chọn cảnh này | Mục 7 của `gdd/he-thong/tram-va-cang.md`: khoang sửa xong thì sáng dần từ tối, mảnh vỡ biến mất, người vớt bước vào. Khoang neo là khoang lớn nhất trong khung SF2 và là khoang đầu tiên sửa được (luật 6), nên cặp SF2 và SF3 là đúng khoảnh khắc "trước và sau" của cùng một khoang, như `boi-canh-cho-art.md` mục 3 yêu cầu |
| Khổ, góc nhìn | 1920x1080, isometric theo `art/art-style-chung.md` mục 9. Đây là hướng concept của artist, Lead chốt top-down 45 độ ngày 2026-11-23, artist trình lại sau |
| File làm việc | `art/C/02-style-frame/sf3-ember-sua.psd`, nhân bản từ `sf2-ember-hong.psd` |

## Góc máy: dùng nguyên của SF2

Không tự tính lại. Mọi số ở mục "Góc máy" của `task-sf2-ember-hong.md` (đã thống nhất với phiên SF2 ngày 2026-11-29):

| Thông số | Giá trị |
|---|---|
| Camera Unity | Rotation (45, 45, 0), orthographic, 108 px mỗi u. Không thử nghiêng 50 tới 55 độ |
| Tâm khung | Chân Việt ở (960, 540), ngưỡng cửa Khoang neo |
| Hướng trên màn hình | Tây xuống trái, đông lên phải, bắc lên trái, nam xuống phải |
| Điểm mốc, góc sàn từng khoang, công thức chiếu | Bảng của SF2. Lớp `ref-luoi` chép sang dùng nguyên |

Điểm SF3 cần thêm, tính bằng công thức của SF2 (x về đông, z về bắc, gốc ở tâm hành lang cột 2):

| Điểm | x, z (u) | Màn (px) | Dùng cho |
|---|---|---|---|
| Tâm sàn Khoang neo | 0, -4,5 | 1189, 702 | Tời neo |
| Cổng cáp neo, giữa vỏ nam Khoang neo | 0, -7,5 | 1419, 864 | Cáp neo căng chạy xuống phải ra khoảng không |
| Chân Ingrid | 3,5, 0,5 | 1075, 243 | Ingrid trong hành lang |
| Hành lang ra khỏi mép trên | 8, 0 | 1457, 27 | Chỗ ánh cam của Xưởng tràn vào khung |

## Khoang trong khung và trạng thái

Khoang và phần trăm thấy được giữ như SF2. Chỉ cột trạng thái đổi.

| Khoang | Thấy bao nhiêu | SF2 | SF3 | Đổi gì so với SF2 |
|---|---|---|---|---|
| Khoang neo KH04 | Trọn | Hỏng, mục tiêu | **Đã sửa** | Đổi hết: mảnh vỡ, đồ, cửa, ánh sáng. Xem bảng dưới |
| Xưởng KH05 | Dưới 15%, mép trên phải | Hỏng | **Đã sửa** | Mép tường và khung cửa nhận ánh cam. Ánh cam tràn ra hành lang ở mép trên |
| Buồng ngủ đông KH01 | Khoảng 90% | Dùng được, đèn chờ | Dùng được, đèn chờ | Buồng mở của Việt và 3 hòm nắp kim loại kín giữ nguyên như SF2, biển tên để trống. Khu hồi sức: 2 khung đỡ của SF2 nay có buồng của Ingrid và Linh, nắp mở vì hai người đã tỉnh. Đèn giữ như SF2 |
| Cửa khí KH02 | Khoảng 65% | Dùng được, đèn chờ | Dùng được, đèn chờ | Không đổi |
| Khoang liên lạc KH06 | Khoảng 25%, mép trên | Hỏng | **Hỏng, mục tiêu mới** | Đồ giữ nguyên. Đèn chớp lạnh `#9CB8FF` chuyển vào khe cửa để mắt thấy đây là việc tiếp theo |
| Động cơ chính KH13 | Khoảng 55%, góc dưới trái | Hỏng | Hỏng | Không đổi. Giai đoạn 1 chưa lắp |
| Khoang dẫn đường KH08 | Gần trọn | Khóa | Khóa | Không đổi |
| Bến Skiff KH09 | Khoảng 60% | Khóa | Khóa | Không đổi |

Kết quả bố cục: nửa phải khung (Khoang neo, Buồng ngủ đông, đoạn hành lang về phía Xưởng) ấm và sống. Nửa trái (Động cơ chính, Khoang dẫn đường, Bến Skiff, vỏ bắc có cửa sổ vỡ) vẫn lạnh và chết như SF2. Đây là tương phản chính của bức.

Giữ nguyên những khoang không đổi là có chủ ý: đặt cạnh SF2 thì mắt chỉ dừng ở chỗ khác nhau, tức là khoang đã sửa.

### Khoang neo: trước và sau

| Thứ | SF2 (hỏng) | SF3 (đã sửa) |
|---|---|---|
| Mảnh vỡ | Dầm trần sập chéo, mảnh vụn khắp sàn | Không còn. Sàn sạch, dầm trần lắp lại |
| Tời neo | Trống tời vỡ, cáp đứt cuộn lỏng | Trống tời nguyên, có đèn trạng thái sáng, cáp quấn chặt trên trống |
| Cáp neo | Đầu cáp trôi lỏng ra ngoài qua cổng vỏ nam | Cáp căng thẳng từ trống tời qua cổng (1419, 864) ra khoảng không, xuống phải. Đọc ngay là "trạm đã neo" |
| Bàn điều khiển | Chết, màn hình nứt | Màn hình sáng, chữ và vạch đơn giản, không vẽ chữ đọc được |
| Cửa | Kẹt mở một nửa | Mở hẳn |
| Ánh sáng | Không đèn | 2 tới 3 đèn cam trên mép vách và trên tời. Vũng sáng ấm trên sàn, ánh tràn qua cửa thành vệt hình thang trên hành lang, ngay dưới chân Việt |

### Quy ước 4 trạng thái (khớp SF2)

| Trạng thái | Nhận ra bằng |
|---|---|
| Đã sửa | Cửa mở hẳn, sàn sạch, máy có đèn trạng thái, cam ấm đầy, ánh tràn ra hành lang |
| Dùng được | Cửa mở, ít mảnh vỡ, 1 đèn chờ cam nhỏ, không tràn ra hành lang |
| Hỏng, sửa được | Cửa kẹt mở, mảnh vỡ, tối lạnh, có thể có đèn chớp lạnh |
| Khóa | Cửa sập kín, gần như không thấy bên trong, tối nhất khung |

Tia lửa, đèn chớp ở khoang hỏng vẽ lạnh, không vẽ cam, để cam chỉ có nghĩa là "sống".

## Ngoài vỏ trạm

| Vùng | SF2 | SF3 |
|---|---|---|
| Sao (`bg-khong-gian`) | Vệt cung, trạm xoay chiều kim đồng hồ nhìn từ trên | Điểm tròn, đứng yên. Trạm đã neo từ C1.2 |
| Góc dưới phải, dưới vỏ nam (`bg-manh-vo`) | Mảnh vỡ The Wake quay chậm, có vệt nhòe | Sạch quanh Khoang neo: chỉ còn vụn xa mờ, không vệt nhòe. Cáp neo căng đi xuống giữa khoảng không. 1 tới 2 mảnh trôi gần vỏ bắt ánh cam hắt ra từ Khoang neo |
| Trên trái, vỏ bắc ngoài | Cửa sổ vỡ, lỗ thủng, mảnh vỡ ngoài | Giữ nguyên, vì khoang phía đó chưa sửa. Vệt sáng lạnh qua cửa sổ vẫn có nhưng mép sắc, không bóng kép (trạm đứng yên) |
| Driftmoth ngoài lỗ thủng | 2 tới 3 con | Giữ như SF2 |

## Lớp PSD

Theo cách chia lớp của SF2. Lớp "Chung" chép sang không vẽ lại.

| Nhóm lớp | SF3 làm gì |
|---|---|
| `ref-luoi`, `kien-truc-line`, `kien-truc-flat` | Chung, giữ nguyên |
| `shade` phần kiến trúc | Chung, giữ nguyên |
| `cua-khoang-neo` | Đổi sang mở hẳn. Cửa các khoang khác giữ nguyên |
| `do-khoang-neo-hong` | Ẩn, thay bằng `do-khoang-neo-sua` (bước 4) |
| `manh-vo-khoang-neo` | Ẩn |
| `manh-vo-hanh-lang` | Xóa phần mảnh vỡ ở đoạn hành lang trước Khoang neo, giữ phần ở nửa trái |
| `manh-vo-xuong`, `do-xuong-hong` | Ẩn, thêm mép ánh cam ở khung cửa Xưởng |
| `do-buong-ngu-dong-hong` | Giữ nguyên buồng mở của Việt và 3 hòm. Thêm buồng đã mở nắp của Ingrid và Linh ở khu hồi sức (lớp `do-hoi-suc-sua`) |
| `manh-vo-<khoang>`, `do-<khoang>-hong` các khoang còn lại (`cua-khi`, `dong-co`, `lien-lac`, `dan-duong`, `ben-skiff`) | Chung, giữ nguyên |
| `bg-khong-gian`, `bg-manh-vo` | Vẽ lại theo mục "Ngoài vỏ trạm" |
| `glow-hong` | Thay bằng `glow-sua`: giữ đèn chờ Buồng ngủ đông, Cửa khí, ánh lạnh cửa sổ. Thêm đèn Khoang neo, ánh tràn, ánh Xưởng, dải đèn sàn hành lang |
| `vet-sang`, `suong` | Bỏ bóng kép. Sương lạnh chỉ còn ở nửa trái và Động cơ chính, Khoang neo không sương |
| `nhan-vat` | Việt tư thế mới, thêm Ingrid |
| `hud` | Theo mục HUD dưới đây |

## Bảng màu

Base color kiến trúc giống SF2 từng pixel (`#17142F`, `#272244`, `#383158`, viền `#4A4272`). Cảm giác ấm đến từ đèn và lớp glow, không tô lại sàn. Đây cũng là cách game làm: đèn đổi bằng engine, không vẽ lại sprite (`C/04-bang-mau/cau-truc-bang-mau.md` lớp 2).

| Vai trò | Hex | Nguồn |
|---|---|---|
| Đèn trạm Ember | `#FFA84A` | Cùng màu đèn chờ của SF2, chỉ khác lượng. Hue 31, lệch Việt 9 độ, tách bằng độ sáng |
| Đèn chớp khoang hỏng | `#9CB8FF` | SF2 |
| Ánh lạnh cửa sổ, sáng chính | `#C9C6FF` | SF2 |
| Việt | `#F26B1D` | Đã chốt, slot 1 |
| Ingrid | `#6A8DB8` xanh cobalt trầm | `ho-so-nhan-vat.md`. Lạnh giữa vùng ấm, nổi tự nhiên |
| Vòng mục tiêu | `#FFF4D6` | Lớp 1 |

Màu đích sau khi đánh sáng, đo trên ảnh xuất (đề xuất, chỉnh khi vẽ): sàn Khoang neo ấm khoảng `#4A3A30`, mặt tường ấm khoảng `#5C4636`, vũng ngay dưới đèn khoảng `#7A5A40`.

Tương phản tính bằng công thức của `kiem-mau.py` (ngưỡng 3,0 cho phần tử đồ họa):

| Nền | Việt `#F26B1D` | Ingrid `#6A8DB8` | Đèn `#FFA84A` |
|---|---|---|---|
| Kiến trúc tối `#17142F` | 5,9 | 5,2 | 9,3 |
| Kiến trúc giữa `#272244` | 4,9 | 4,4 | 7,8 |
| Kiến trúc sáng `#383158` | 3,9 | 3,5 | 6,3 |
| Sàn ấm `#4A3A30` | 3,6 | 3,2 | 5,6 |
| Tường ấm `#5C4636` | 2,9 (thấp) | 2,6 (thấp) | 4,6 |
| Vũng dưới đèn `#7A5A40` | 2,1 (thấp) | 1,8 (thấp) | 3,3 |

Hệ quả: Việt đứng trên vệt ánh tràn ở hành lang, không đứng trong vũng ngay dưới đèn và không có mặt tường ấm sau lưng ở góc nhìn này. Phía Việt quay vào Khoang neo (dưới phải) nhận ánh cam, phía trên trái có viền lạnh `#C9C6FF`, để bộ đồ cam không chìm vào đèn cam (`art-style-chung.md` mục 5).

### Ngân sách diện tích (đo trên lớp flat cộng glow, so với SF2)

| Thứ | SF2 | SF3 |
|---|---|---|
| Tối (kiến trúc, khoang khóa, không gian) | Từ 85% | 60 tới 70% |
| Ánh lạnh (cửa sổ, vệt sáng, đèn chớp) | 5 tới 8% | 4 tới 6%, chỉ nửa trái và Khoang liên lạc |
| Ánh cam ấm (đèn, vũng sáng, ánh tràn) | Tối đa 3% | 15 tới 20%. Trong đó vật phát sáng thật (bóng đèn, màn hình, đèn trạng thái) không quá 5% |
| Màu rực có nghĩa (Việt, vòng mục tiêu, Driftmoth) | Tối đa 3% | Tối đa 3% |

## Ánh sáng

| Nguồn | Hướng, vị trí | Màu | Vai trò |
|---|---|---|---|
| Sáng chính | Từ trên trái, như SF1 và SF2 | `#C9C6FF` rất nhạt | Giữ hình khối, viền lạnh trên trái của vật |
| Đèn Khoang neo | 2 tới 3 điểm: trên tời, trên mép vách | `#FFA84A` đầy | Điểm ấm lớn nhất khung. Vũng sáng trên sàn và vệt hình thang qua cửa ra hành lang dưới chân Việt |
| Ánh Xưởng | Từ ngoài mép trên phải, quanh (1457, 27) | `#FFA84A` | Ánh tràn dọc hành lang về phía khung, gợi "phía trước còn sống". Ingrid đi về phía ánh này |
| Dải đèn sàn hành lang | Đoạn giữa Việt và Buồng ngủ đông (SF2 để chớp lạnh) | `#FFA84A`, sáng đều, yếu | Đề xuất của art: sửa Khoang neo kéo theo điện đoạn hành lang đó. Nối ánh Khoang neo với ánh Xưởng thành một đường ấm |
| Đèn chờ Buồng ngủ đông, Cửa khí | Như SF2 | `#FFA84A` | Giữ nguyên lượng, để thấy khác với khoang đã sửa |
| Đèn chớp Khoang liên lạc | Khe cửa kẹt | `#9CB8FF` | Điểm lạnh duy nhất ở nửa phải, kéo mắt về việc tiếp theo |
| Vệt sáng cửa sổ vỡ | Vỏ bắc, chéo xuống phải | `#C9C6FF` | Giữ ở nửa trái, mép sắc |
| Đèn ngực Việt | Nón hẹp từ ngực về phía Khoang liên lạc | `#C9C6FF`, mờ | Giả định G4 của SF2. Bỏ được |

## Thứ tự mắt người xem

1. Việt ở tâm, trên vệt ánh cam tràn ra từ Khoang neo.
2. Khoang neo sáng, sàn sạch, cáp neo căng ra ngoài: thứ vừa đổi so với SF2.
3. Đường ấm dọc hành lang tới Ingrid và ánh Xưởng ở mép trên phải.
4. Đèn chớp lạnh ở Khoang liên lạc: việc tiếp theo.
5. Nửa trái vẫn tối: còn nhiều việc.

## Những gì phải có trong khung

| Thứ | Ở đâu | Bắt buộc | Ghi chú |
|---|---|---|---|
| Việt | Chân ở (960, 540) | Có | Hướng vẽ chéo lên, đi bộ, quay về Khoang liên lạc. Dùng tờ thiết kế Việt của SF1 bước 5 |
| Ingrid Halvorsen | Chân ở (1075, 243), giữa hành lang | Có | 0,95 u = 103 px. Thấp, rộng vai, tóc búi cao, kính bảo hộ đẩy lên trán, tạp dề thợ, găng da, đai công cụ lớn. Đồ Seed Station xám nhạt có số hiệu buồng, nhấn cobalt `#6A8DB8`. Hướng vẽ chéo lên, vác một hộp đồ nghề, đi về phía Xưởng. Không đứng trong Xưởng vì Xưởng gần như ngoài khung |
| Khoang neo đã sửa | Dưới phải | Có | Theo bảng "trước và sau" |
| Cáp neo căng | Từ tời qua (1419, 864) ra khoảng không | Có | Dấu hiệu "trạm đã neo" |
| Ánh Xưởng | Mép trên phải | Có | |
| 2 buồng hồi sức mở | Buồng ngủ đông | Có | Ingrid và Linh đã tỉnh |
| 3 hòm | Buồng ngủ đông | Có | Dùng nguyên lớp của SF2. Không đèn, vẫn đóng kín khi trạm được sửa |
| Mọi khoang còn lại như SF2 | | Có | Không đổi |
| Linh Tran | Không có | Không | Bản nâng cao nếu dư giờ: Linh đứng ở cửa Khoang liên lạc, nhưng cửa đó sát mép trên (1184, 58), dễ bị cắt đầu |
| Jonas (co-op) | Không có | Không | Một người chơi, như SF2 |

## HUD (lớp `hud`, xuất 2 bản)

Theo UI-10, chỉ những phần tử đúng với mốc truyện này. Vị trí giữ như SF2.

| Phần tử | Vị trí | Nội dung |
|---|---|---|
| HUD-13 mục tiêu | Trên phải | "Sửa Khoang liên lạc" |
| Vòng mục tiêu | Cửa Khoang liên lạc (1184, 58), bị mép trên cắt một phần | Ellipse 0,71, `#FFF4D6` |
| HCH-10 sơ đồ trạm thu nhỏ | Dưới phải | 8 khoang MVP, khoang sống sáng cam, khoang hỏng tối, đúng trạng thái trong cảnh |

Không vẽ gợi ý "Giữ E sửa" (đã sửa xong), Tally, Hạng cảng, khối Chờ nhóm. Ánh Xưởng ở mép trên phải nằm dưới khối mục tiêu: giữ ánh đó mờ để chữ HUD vẫn đọc được.

---

## Các bước làm

Cần có trước: SF1 bước 3 và 4 (màu, thước đo), tờ Việt (SF1 bước 5), PSD của SF2 ít nhất xong lớp kiến trúc. Chưa có PSD SF2 thì làm bước 1 tới 4 trước.

| Giai đoạn | Bước | Làm gì | Ra file | Xong khi | Giờ |
|---|---|---|---|---|---|
| A. Chuẩn bị | 1 | Đọc `task-sf2-ember-hong.md` (góc máy, lớp), mục 7 và 2.6b của `tram-va-cang.md`, mốc C1.1 tới C1.7 của `cot-truyen.md` | | Nói được SF3 khác SF2 ở những lớp nào | 1 |
| A | 2 | Thêm `#FFA84A` và các màu đích ấm vào `kiem-mau.py`, chạy | Bảng hex vào `C/04-bang-mau/cau-truc-bang-mau.md` | Không còn dòng THẤP ở cặp nhân vật và nền nhân vật đứng | 1 |
| B. Vẽ riêng | 3 | Tờ thiết kế Ingrid: 2 hướng chéo, tư thế đi vác hộp đồ nghề, tô đen vẫn nhận ra ở 103 px | `C/05-nhan-vat/ingrid-sf3.png` | Đặt cạnh Việt thấy khác dáng ngay | 4 |
| B | 4 | Đồ "đã sửa" của Khoang neo: tời nguyên có đèn, cáp căng, bàn điều khiển sáng, dầm trần lắp lại. Buồng hồi sức mở | `C/06-moi-truong/kit-sf3.psd` | Cùng khối và cỡ với bản hỏng của SF2, chỉ khác tình trạng và đèn | 4 |
| C. Ghép | 5 | Nhân bản `sf2-ember-hong.psd` thành `sf3-ember-sua.psd`. Ẩn và thay lớp theo bảng "Lớp PSD" | `cua-`, `do-`, `manh-vo-` | Chồng lên SF2: kiến trúc trùng từng pixel | 2 |
| C | 6 | Vẽ lại `bg-khong-gian`, `bg-manh-vo`: sao điểm, dọn mảnh vỡ dưới vỏ nam, cáp neo xuống khoảng không | `bg-` | Không còn vệt nhòe. Nửa trên trái vẫn như SF2 | 2 |
| C | 7 | Đánh sáng theo bảng ánh sáng, phát sáng ở `glow-sua` | `shade`, `glow-sua`, `vet-sang`, `suong` | Tắt `glow-sua` vẫn đọc được hình khối. Nửa phải ấm, nửa trái lạnh rõ khi thu nhỏ | 5 |
| C | 8 | Đặt Việt và Ingrid, viền hai phía cho Việt | `nhan-vat` | Việt và Ingrid nổi ở 720p | 2 |
| C | 9 | Lớp HUD, xuất bản có và không HUD | `hud` | HUD không che Việt, Ingrid, Khoang neo | 1 |
| D. Kiểm và nộp | 10 | Kiểm như SF1 bước 16 (gốc, 720p, đen trắng, mù màu), thêm ô 5: SF2 và SF3 cạnh nhau. Đo diện tích cam ấm | `sf3-kiem.png` ghép 5 ô | Ô đen trắng vẫn thấy 4 mức trạng thái. Ô cạnh nhau: người chưa biết game chỉ đúng Khoang neo đã sửa trong 3 giây. Cam ấm 15 tới 20% | 2 |
| D | 11 | Trang trình Lead: bức này chốt cách thể hiện trạm ấm dần và cách chia lớp khoang, kèm câu hỏi dưới đây | `sf3-trinh-lead.md` | Câu nào cũng có đề xuất | 1 |
| D | 12 | Xuất `sf3-ember-sua.png`, `sf3-ember-sua-hud.png`, trình cùng SF2 thành một cặp | | | 0,5 |
| **Tổng** | | | | | **khoảng 25,5 giờ, hơn 3 ngày** |

## Câu cần Lead trả lời

Câu đổi góc nhìn sang isometric và câu tường thấp 0,8 u đã có ở `task-sf2-ember-hong.md` (câu 1, 2), không hỏi lại.

| Số | Câu hỏi | Đề xuất của artist |
|---|---|---|
| 1 | "Trạm ấm dần" là cả trạm ấm lên theo số khoang sống (một lớp màu chung tăng dần), hay chỉ khoang đã sửa và hành lang sát nó sáng lên? GDD ghi cả hai ý: "cam ấm tăng theo số khoang sống" và "khoang sửa xong thì sáng dần" | Chỉ khoang đã sửa và đoạn hành lang sát nó. Không có lớp ấm chung toàn trạm, để khoang chưa sửa vẫn tối hẳn và tương phản rõ. Cảm giác "cả trạm ấm dần" tự đến khi số khoang sáng tăng |
| 2 | Khoang sửa xong "đổi hình" tới đâu? GDD luật 4 ghi "mặt bằng trạm đổi hình khoang đó", bảng màu ghi "đèn đổi bằng engine, không vẽ lại sprite" | Kiến trúc không đổi. Mỗi khoang có lớp mảnh vỡ (tắt khi sửa) và đồ đạc 2 bản (hỏng, sửa). Đèn đổi bằng engine. Không vẽ lại cả khoang |
| 3 | Sửa một khoang có kéo theo đèn đoạn hành lang sát nó không? GDD không ghi | Có. Dải đèn sàn đoạn hành lang trước khoang đã sửa sáng đều, nối các khoang sống thành một đường ấm dẫn mắt |

## Lưu ý

- **Góc nhìn:** isometric theo `art/art-style-chung.md` mục 9, hướng concept của artist, khác top-down 45 độ Lead chốt 2026-11-23, artist trình Lead sau.
- **Khớp SF2:** không đổi góc máy, tâm khung, điểm mốc, base color kiến trúc mà không báo phiên SF2. Đổi một bên là hỏng cặp trước và sau.
- **Số phòng:** 5,74 x 6 u, hành lang 3 u là giả định G1 của SF2 (theo G5 của UI-10), gd-world còn được đổi.
- **Trang phục, chờ quyết:** GDD ghi trong trạm nhân vật mặc đồ trạm xám than, có mảng màu slot ở vai và ống tay (`gdd/he-thong/ho-so-nhan-vat.md` mục 2b.1). Brief này đang tả và tính tương phản theo màu cam của bộ đồ ngoài, chưa đổi.
- **Tên gọi đúng GDD:** Station Ember (Ember), Khoang neo, Khoang liên lạc, Khoang dẫn đường, Bến Skiff, Buồng ngủ đông, khu hồi sức, Cửa khí, Xưởng, Động cơ chính, Ingrid Halvorsen, Linh Tran, The Wake, Driftmoth.
