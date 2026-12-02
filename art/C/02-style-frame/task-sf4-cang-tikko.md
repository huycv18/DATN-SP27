# Concept art số 4: style frame cảng giờ giao thương, tàu Tikko cập bến

Ngày 2026-11-27. Theo cấu trúc `task-sf1-vanh-dai-ngoai.md`. Làm sau khi SF1 xong bước 3 và 4 (bảng màu, thước đo), dùng lại cách vẽ của SF1. Chỗ GDD không tả hình ghi "đề xuất của art".

## Bức này vẽ gì

| Mục | Giá trị |
|---|---|
| Mốc của cảnh | **Giờ giao thương sau khi lên Hạng cảng 2, vào ngày lẻ**, co-op 2 người. TA02 chỉ mở từ Hạng cảng 2 (`gdd/he-thong/tram-va-cang.md` bảng 2.5). Giờ giao thương đầu tiên chỉ có tàu TA01 và không có đơn đặt trước (luật 67), cảnh đó nằm ở K01 |
| Cảnh | Giờ giao thương ở cánh cảng trạm Ember. Tàu Loose Bolt (TA01) của Tikko vừa cập cửa neo 2, kẹp neo đang đóng, vạch màu cửa neo sáng. Cửa neo 1 có tàu vội Oru (TA02) chờ hàng, cửa neo 3 trống. Hai tàu chờ ngoài xếp ở mép trên. Nguyễn Việt (PC-1) cầm thùng chạy trên sàn bến, Jonas Weber (PC-2) đứng ở quầy |
| Vì sao chọn cảnh này | Một khung có đủ tín hiệu của giờ giao thương khi cảng đã đông tàu: số và màu cửa neo, ô quầy, thùng, bong bóng món, thanh kiên nhẫn, bơm khí |
| Khổ, góc nhìn | 1920x1080, isometric theo `art/art-style-chung.md` mục 9. Mặt bằng lấy từ UI-40 (`projects/game-moi/ux/de-xuat-topdown/UI-40.svg`, Lead duyệt 2026-11-23), dựng lại trên lưới thoi. Xem mục "Bố cục" về cỡ |
| Màu vùng | Cảng: ấm như trạm, đèn tàu thương nhân làm điểm nhấn (`C/04-bang-mau/cau-truc-bang-mau.md` lớp 2) |
| File làm việc | `art/C/02-style-frame/sf4-cang-tikko.psd` |

## Bố cục

### Mặt bằng (giữ nguyên số, không tự đổi vì sim giờ giao thương dựa vào đó)

Nguồn: `gdd/he-thong/tram-va-cang.md` mục 2.6b, luật 23 tới 28. Gốc x ở mép tây cánh cảng, chạy tây sang đông.

| Điểm | x (u) | Ghi chú |
|---|---|---|
| Ô quầy 1, 2, 3 | 1,89, 3,06, 4,24 | Quầy cảng 3 ô, mỗi ô cùng số cùng màu một cửa neo |
| Cửa neo 1, 2, 3 | 9,23, 12,57, 15,91 | Bến 1, thẳng hàng dọc mép bắc hành lang bến |
| Đường chạy | Thẳng, không góc rẽ, không vật cản từ ô 1 tới cửa neo 3 | Đặt đồ trang trí trên đường này là đổi quãng chạy, cấm |
| Sàn bến phía bắc đường mép | khoảng 2,9 u (UI-40 G2) | Chỗ tàu nằm |
| Sàn chạy phía nam | 5,7 u (UI-40 G3), khung thấy ít nhất 3 u | Người chơi tránh nhau ở đây |
| Kho | Phía nam quầy, chỉ là hình, có thể ra ngoài khung | |

### Đặt lên lưới thoi

- Trục tây đông của cảng chạy chéo xuống phải: quầy ở trên trái, cửa neo 3 ở dưới phải. Phía bắc là chéo lên phải, nên tàu nằm trên phải mỗi cửa neo và tàu cập từ mép trên màn hình chéo vào. Người chơi ở phía nam (dưới trái đường mép) nên luôn đứng trước tàu, không bị tàu che.
- Chọn hướng này vì hướng ngược lại (cửa neo 3 ở trên phải) chồng bong bóng tàu lên mép trên, phải thu nhỏ thêm (bảng dưới).
- Nguồn sáng chính trên trái như SF1. Vũng sáng dưới mỗi cửa neo và trên quầy.

### Vấn đề cỡ: isometric 45 độ không chứa trọn cảng ở Việt 108 px

Luật: quầy và 3 cửa neo nằm trong một màn, camera cố định ở tâm cảng (`ux-ui.md` luật 5, `ky-thuat.md` luật 43). Ở top-down, ô 1 tới cửa neo 3 dài 14,03 u nằm ngang, vừa 1920 px. Lưới thoi xoay trục đó thành đường chéo, nên bề dọc tăng. Đo bằng script (vùng chơi 1920 x 870 px giữa dải HUD 84 và 126 px, thấy từ 0,9 u trước ô 1 tới 0,9 u sau cửa neo 3, sàn nam 3 u, tàu bắc 2,9 u, tàu cao 1,6 u cộng bong bóng 1,4 u):

| Camera xoay quanh trục đứng | Thu nhỏ cần | Việt cao (px) | Ghi chú |
|---|---|---|---|
| 0 độ (top-down, Lead chốt) | 1,00 | 108 | Như UI-40 |
| 20 độ | 1,00 | 108 | Không còn là lưới thoi 1,41 nhưng vẫn thấy 2 mặt bên |
| 25 độ | 0,95 | 102 | |
| 30 độ | 0,88 | 95 | |
| 45 độ, cửa neo 3 dưới phải (hướng đã chọn) | 0,74 | 80 | Dưới mức đọc 72 px mỗi u ở 720p của GDD |
| 45 độ, cửa neo 3 trên phải | 0,63 | 68 | |

Giữ Việt 108 px ở 45 độ thì khung chỉ chứa được từ x khoảng 9 u, tức 3 cửa neo mà mất cả quầy.

**Cách làm cho bức này (đề xuất của art, chờ Lead):** khung chính vẽ 45 độ, thu cả cảnh 0,74 (Việt 80 px), thấy trọn quầy và 3 cửa neo đúng luật một màn. Trong bước 10, một trong 3 phác thảo vẽ ở camera xoay 20 độ, Việt 108 px, để Lead so hai cách. Không vẽ khung cắt mất quầy vì sẽ che đúng chỗ isometric vướng luật.

### Lớp cảnh (từ xa tới gần)

| Lớp PSD | Nội dung | Mức chi tiết |
|---|---|---|
| `bg` | Không gian tím chàm `#1E1C3D`, vụn mờ của The Wake, không nét | Tối nhất, 0 tới 1 px nét |
| `tau-cho` | 2 tàu chờ ngoài ở mép trên, chỉ thấy nửa dưới, vòng chờ đếm giây (UI-40: 14 s, 9 s) | Nét 1 px, tối hơn tàu đã cập |
| `tau` | Loose Bolt ở cửa neo 2, tàu vội Oru ở cửa neo 1, ống kẹp neo | Nét 2 px, đèn tàu ở lớp `glow` |
| `ben` | Mép bắc hành lang bến, 3 cửa neo có cột số, vạch màu trên sàn, kẹp neo | Nét 2 px |
| `san` | Sàn bến, quầy 3 ô, thùng, kho phía nam | Nét 2 px, phẳng để đèn engine làm phần còn lại |
| `nhan-vat` | Việt cầm thùng ở giữa sàn, Jonas cạnh ô quầy 1, Tikko đứng trên boong tàu | Nét 3 px |
| `glow` | Đèn trạm cam, vạch cửa neo, đèn tàu, viền thùng | Lớp riêng cho dev làm lại bằng đèn Unity |
| `hud` | HUD mẫu theo UI-40, xuất bản có và không HUD | |

## Những gì cần có trong khung

| Thứ | GDD ghi | Cần vẽ (phần không có trong GDD là đề xuất của art) |
|---|---|---|
| Tikko (TR-1) | Oru, 0,7 u, thân tròn nhỏ, bốn tay mảnh, đội thùng tôn làm mũ, da nâu tro, bộ đồ vá chằng, túi phế liệu đeo đầy, hổ phách nhạt `#C2A77E`. Biểu cảm: tò mò, mê mẩn, bối rối, mặc cả, vui (`ho-so-nhan-vat.md` dòng 105) | Tư thế "mê mẩn": hai tay trên vẫy, hai tay dưới ôm túi. 0,7 u = 76 px ở cỡ 108, 56 px ở cỡ 0,74, nên silhouette chỉ dựa vào thân tròn và thùng tôn |
| Loose Bolt (TA01) | Tàu gom phế liệu, nhỏ, chắp vá, cập bến lệch, động cơ lọc xọc (`cot-truyen.md` mục 7, dòng "Tàu đầu tiên"). Tàu ăn khớp màu và hình khối của chủng (`ho-so-nhan-vat.md` dòng 115). Không có mô tả hình khối | Đề xuất của art: thân tròn bầu như Tikko, ghép từ tấm vỏ tàu khác màu (kem, đỏ rỉ của bãi vỡ), một tấm còn số hiệu Cradle, chùm ăng-ten và lưới đựng phế liệu treo ngoài. Tàu "là nhà" (`cot-truyen.md` dòng 574): một ô cửa sổ sáng, dây phơi đồ nhỏ. Mũi tàu lệch khỏi tâm cửa neo khoảng 10 độ để đọc "cập bến lệch". Màu chủ hổ phách nhạt cùng Tikko. Cỡ đề xuất khoảng 3 u ngang, cao không quá 1,6 u để không che bong bóng |
| Tàu vội (TA02) | Dân Oru vãng lai, rig Oru biến thể màu | Đề xuất của art: cùng ngôn ngữ chắp vá nhưng gọn, thân dài hơn, có ống xả lớn gợi "vội" |
| Cửa neo 1, 2, 3 | Số lớn kèm màu, bộ màu khác nhau cả độ sáng cho người mù màu (`tram-va-cang.md` mục 7, `ux-ui.md` luật 30) | Cột số đứng ở mép bắc, số cao ít nhất 0,6 u, số tối trên bảng sáng hoặc ngược lại theo bảng màu dưới. Vạch màu chạy trên sàn tới mép bến. Kẹp neo cửa neo 2 đang đóng, vạch sáng nhất |
| Quầy cảng 3 ô | Mỗi ô cùng số cùng màu một cửa neo. Thùng ra ô 3 giây sau khi tàu cập (luật 25) | Ô 2 có thùng viền màu cửa neo 2 và số 2. Ô 1 có thùng cho tàu vội |
| Thùng Việt cầm | Mang 1 thùng, tốc độ không đổi (luật 26) | Thùng viền màu cửa neo 3 theo UI-40 ("Cầm Cáp, cửa neo 3"), hoặc đổi sang cửa neo 2 cho khớp cảnh. Chọn một, khớp HUD |
| Bong bóng món | Trên tàu, không bao giờ bị che (`ux-ui.md` luật 29) | Bong bóng Loose Bolt: hình thùng "Đồ Trái Đất" (CGO-109), nhãn "Đặt trước". Chỉ đúng khi Loose Bolt là **tàu thứ 9** của lịch và cảnh ở **ngày lẻ**. Từ ngày có Súng lưới, ngày chẵn đổi sang lồng sống CGO-121 (luật 71). Thanh kiên nhẫn có vạch 2/3 và 1/3 |
| Chip bơm khí | "Bơm khí!" cạnh bong bóng (HCH-12) | Ở tàu vội cửa neo 1 |
| Việt, Jonas | Việt: nam, khoảng 29 tuổi, 1,0 u, khối tròn, tóc đen búi gọn, cam `#F26B1D`. Jonas: nam, khoảng 34 tuổi, 1,1 u, khối vuông, vai rộng, tay và bàn tay to, đeo kính, tóc nâu rối, râu lún phún, lam xám nhấn lam ngọc `#1FB5D6` (`gdd/he-thong/ho-so-nhan-vat.md` mục 2b.1) | Jonas cao hơn Việt. Việt tách khỏi đèn cam của trạm bằng độ sáng và nét (`art-style-chung.md` mục 5) |

## Bảng màu

| Nhóm | Hex | Nguồn |
|---|---|---|
| Nền không gian | `#1E1C3D` | `art-style-chung.md` mục 5 |
| Sàn và vách cảng | Ấm, trầm, độ bão hòa thấp, chọn khi vẽ | Bảng màu lớp 2 |
| Đèn trạm | Cam ấm, chọn khi vẽ, dùng chung với SF3 | |
| Tikko, Loose Bolt | `#C2A77E` chủ đạo | Đã chốt, `ho-so-nhan-vat.md` |
| Cửa neo 1 | `#9EFAD4` bạc hà, sáng nhất (L 0,80) | Đề xuất, đã kiểm máy |
| Cửa neo 2 | `#BFA6F2` oải hương, giữa (L 0,45) | Đề xuất, đã kiểm máy |
| Cửa neo 3 | `#B90DF2` tím, tối nhất (L 0,17) | Đề xuất, đã kiểm máy |

Kiểm máy ngày 2026-11-27 (script tạm của phiên SF4, giả lập mù màu Machado 2009): cả 3 màu đạt tương phản từ 3:1 với nền `#1E1C3D` và bảng số tối `#16121A`. Từng cặp tương phản độ sáng từ 1,6 trở lên, nên chuyển đen trắng vẫn tách. Khoảng cách màu nhỏ nhất giữa hai cửa neo là ΔE 42 ở cả 4 kiểu nhìn (thường, protan, deutan, tritan). Không màu nào lệch dưới 20 độ hue với màu có nghĩa ở cảng (4 slot, đỏ vàng xanh của thanh kiên nhẫn, hổ phách Tikko, xanh ngọc Driftlife) mà lại gần độ sáng. Đỏ bị cấm hẳn. Khi vẽ, artist thêm 3 màu vào `C/04-bang-mau/kiem-mau.py` và chạy lại, rồi kiểm Proof Setup trong Photoshop ở bước 16.

Hạn chế đã biết: cửa neo 2 và 3 cùng họ tím (lệch 25 độ hue, phân biệt chủ yếu bằng độ sáng) và gần bậc hiếm 4 `#C77DFF`. Lý do: màu tối mà vẫn đạt 3:1 trên nền tối chỉ còn họ tím. Số lớn là tín hiệu chính, màu là phụ.

## Ánh sáng

| Nguồn | Vai | Ghi chú |
|---|---|---|
| Directional chính, trên trái | Hình khối | Cùng hướng SF1 |
| Đèn trạm cam ấm | Vũng sáng trên quầy và dọc đường chạy | Nền giữ trầm, cam chỉ là ánh đèn |
| Vạch cửa neo | Mỗi cửa neo một vũng sáng màu riêng, cửa neo có tàu vừa cập sáng nhất | Emissive, lớp `glow` |
| Đèn tàu thương nhân | Điểm nhấn: cửa sổ ấm của Loose Bolt, đèn hông tàu vội | Theo bảng màu lớp 2 "đèn tàu làm điểm nhấn" |
| Không gian phía bắc | Lạnh, tối, vụn mờ | Ngược với cảng ấm, để tàu đọc là "từ ngoài vào" |

Màu rực (vạch cửa neo, viền thùng, bong bóng, đèn tàu) không quá 10% màn hình.

## Các bước (đi lại bước 10 tới 17 của SF1, thêm 2 bước thiết kế)

| Bước | Làm gì | Ra file | Giờ |
|---|---|---|---|
| 9a | Thiết kế Tikko 1 tư thế và Loose Bolt 2 góc (cập bến, nhìn từ trên chéo), tàu vội 1 góc | `05-nhan-vat/tikko-sf4.png`, `06-moi-truong/tau-oru-sf4.png` | 7 |
| 9b | Kit cảng: cột số cửa neo, kẹp neo, ô quầy, thùng có viền 3 màu, mảnh sàn và vách hành lang bến 2 hướng | `06-moi-truong/kit-cang-sf4.psd` | 6 |
| 10 | 3 phác thảo đen trắng: 2 cái ở 45 độ (cỡ 0,74), 1 cái ở camera xoay 20 độ (Việt 108 px) | `sf4-thumb.png` | 3 |
| 11 - 15 | Như SF1: nét, màu phẳng, sáng, chiều sâu, HUD theo UI-40 | `sf4-cang-tikko.psd` | 15 |
| 16 | Kiểm 4 ô như SF1, thêm: che màu đi chỉ còn số vẫn biết cửa neo nào, 3 màu cửa neo tách trong cả 3 kiểu mù màu | `sf4-kiem.png` | 2 |
| 17 | Trang trình Lead kèm các câu dưới | `sf4-trinh-lead.md` | 1 |
| **Tổng** | | | **khoảng 34 giờ, 4,5 ngày** |

Xong khi: thu về 1280x720 vẫn đọc được trong 1 giây theo thứ tự giờ còn lại, bong bóng tàu, người chơi, danh mục (thứ tự đọc của UI-40), và cả 4 ô kiểm đạt.

## Câu cần Lead trả lời

| # | Câu | Đề xuất của art |
|---|---|---|
| 1 | Cảng ở isometric 45 độ phải thu cả cảnh còn 0,74 (Việt 80 px, dưới mức đọc của GDD) để giữ luật quầy và 3 cửa neo trong một màn. Chọn: (a) 45 độ thu 0,74, (b) camera xoay 20 độ giữ 108 px, (c) top-down như đã chốt, (d) cho camera giờ giao thương lướt, phải sửa `ux-ui.md` luật 5 và `ky-thuat.md` luật 43 | Xem 2 phác thảo bước 10 rồi chọn. Art nghiêng (b) vì giữ cả thước đo lẫn luật |
| 2 | Duyệt bộ 3 màu cửa neo `#9EFAD4`, `#BFA6F2`, `#B90DF2` (hai màu cùng họ tím, tách bằng độ sáng) | Duyệt, vì số lớn mới là tín hiệu chính |
| 3 | Hình Loose Bolt và tàu vội (GDD chưa tả hình tàu, `boi-canh-cho-art.md` A3) | Theo bảng "Những gì cần có", gd-quan ghi lại vào GDD sau khi duyệt |
| 4 | Thùng Việt cầm giao cửa neo 3 (khớp UI-40) hay cửa neo 2 (khớp tàu Tikko vừa cập) | Cửa neo 2, sửa HUD mẫu thành "Cầm Đồ Trái Đất, cửa neo 2" |

## Lưu ý

- Tên đúng GDD: giờ giao thương, cửa neo, quầy cảng, ô quầy, thùng, bơm khí, kiên nhẫn, Tally, Loose Bolt, Tikko. Không gọi "quán", "khách".
- **Đơn đặt trước của Tikko, đã đối chiếu 2026-12-02:** chương 1 mỗi ngày có 1 đơn, ở tàu thứ 9, là TA01 (`tram-va-cang.md` luật 71). "Đồ Trái Đất" đúng vì cảnh ở ngày lẻ. CGO-109 cũng là món mê của TA01 (bảng 2.4). Giữ nguyên nội dung đơn.
- **Chỗ cảnh còn lệch GDD, chờ quyết, chưa đổi bố cục:**
  - Thứ tự tàu khớp được: 7 tàu đã xong, tàu vội là tàu thứ 8, Loose Bolt là tàu thứ 9, trùng số "Tàu 7/25" ở UI-40. Thời gian và tổng số tàu thì không khớp. Theo luật 70 và bảng "Cấu hình lịch", tính theo giãn cách trung bình: chơi đơn có 25 tàu, tàu thứ 9 tới khoảng giây 74. Cảnh này có 2 người nên có 55 tàu, tàu thứ 9 tới khoảng giây 35, đồng hồ còn khoảng 4:25. UI-40 ghi còn 2:41.
  - Cửa neo 3 trống nhưng có 2 tàu chờ ngoài. Theo luật 23, tàu chỉ chờ ngoài khi mọi cửa neo đều bận.
  - Loose Bolt vừa cập nhưng thùng của tàu đã ra quầy. Theo luật 25, thùng ra sau khi tàu cập 3 giây.
  - Cửa neo 3 trống thì không có thùng giao cho cửa neo 3 (luật 24, 32). Nếu Việt cầm thùng của cửa neo 2 (câu 4) thì ô quầy 2 phải trống, vì mỗi tàu chỉ gọi 1 thùng (luật 24).
- **Trang phục, chờ quyết:** GDD ghi trong trạm nhân vật mặc đồ trạm xám than, có mảng màu slot ở vai và ống tay (`gdd/he-thong/ho-so-nhan-vat.md` mục 2b.1). Brief này đang tả và tính tương phản theo màu cam của bộ đồ ngoài, chưa đổi.
- Isometric là hướng concept của artist, khác top-down 45 độ Lead chốt 2026-11-23. Câu 1 ở trên là chỗ hai hướng vướng nhau rõ nhất, nên trình cùng SF4.
