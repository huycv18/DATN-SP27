# UX từng màn theo Concept Art v2

gd-ux viết 2026-12-24 theo `briefs/dot25-ux-ui-theo-concept-art.md`. Lead duyệt hướng này ngày 2026-12-24, đây là bản chính của bố cục từng màn (`ux-ui.md` 2.14 dẫn sang). Tọa độ đổi được sau khi chơi thử. Luật, chữ, phím, màu và phông theo `ux-ui.md`.

## Chung cho mọi màn

| Mục | Quy ước |
|---|---|
| Cỡ thiết kế | 1920 x 1080, tọa độ ghi x trái-phải, y trên-dưới, đơn vị px |
| Lề | HUD và thứ bám theo vật 96 x 54. Màn đầy và hộp 58 x 32 |
| Cỡ chữ | Số chính 56, tên màn 42, tên khung 30, chữ thường 22, nhỏ nhất 20 |
| Trỏ vào | Nhấc lên 4 px, viền dày thêm 2 px |
| Focus phím | Bốn góc ngoặc ngoài khung, luôn thấy. Chuột trỏ đâu thì focus theo đó |
| Đang chọn | Viền đậm và dấu tam giác bên trái |
| Khóa | Biểu tượng ổ khóa, nền sọc chéo, lý do viết ngay dưới |
| Thiếu đồ | Dấu ✕ và "{có}/{cần}". Đủ thì dấu ✓ |
| Lỗi | Dải chữ có biểu tượng tam giác sát nút vừa bấm, rung khung 0,2 giây |
| Gợi ý phím | Phím vẽ ngay trong nút. Không có dòng nhắc phím riêng ở đáy màn, trừ khung K4 (có thanh đáy) |
| Nút, thẻ đang chọn (Home, Cài đặt, Tạm dừng) | Nút và thẻ nhóm: tô cam đặc, chữ navy. Dòng trong danh sách Cài đặt: viền cam, nền cam nhạt. Dùng thay cho góc ngoặc |

## U1.1 HUD ngoài không gian (UI-30)

**Vào để:** biết còn sống được bao lâu mà không rời mắt khỏi chỗ đang bay.

**Đọc:** 1 cột Oxy, 2 cảnh báo nếu có, 3 Cargo. **Bỏ được:** chữ tên trang bị trên ô (chỉ hiện 2 giây khi đổi ô), "/330" cỡ lớn (thu còn 22), dòng mục tiêu khi không đổi.

| Phần | x | y | Hiện khi |
|---|---|---|---|
| Cột Oxy (khí cụ, D-UI-01) | 96-176 | 660-1026 | Luôn |
| Số Oxy, số to và tổng nhỏ | 188-428 | 930-1026 | Luôn |
| Cargo thu gọn: icon túi, "6/30 kg" | 188-380 | 870-918 | Luôn |
| Cargo mở: thêm thanh kg | 188-480 | 850-918 | 3 giây sau khi kg đổi, hoặc đầy |
| Cảnh báo Oxy | 96-480 | 600-648 | 50% trở xuống |
| Toolbelt 4 ô 96 x 96, cách 8 | 756-1164 | 930-1026 | Luôn |
| Thanh chỉ dẫn (`demo-d4.md`) | 560-1360 | 862-910 | Khi có câu |
| Minimap 300 x 212 (bảng `MapDisplay`) | 1524-1824 | 54-266 | Luôn |
| Mục tiêu, tối đa 2 dòng, căn phải | 1344-1824 | 282-346 | 6 giây khi đổi hoặc nhặt đúng đồ, sau đó còn biểu tượng cờ 40 px |
| Tên khu | 720-1200 | 54-102 | 2 giây khi qua ranh |
| Thông báo nhặt, tối đa 3 dòng | 1500-1824 | 720-880 | 2 giây |
| Bình Oxy mang theo | 188-428 | 820-862 | Có bình hoặc đã dùng bình |
| Đồng đội (co-op): hình slot, tên, thanh Oxy | 58-420 | 200-420 | Từ 2 người |
| Số ping (co-op) | 1700-1824 | 990-1026 | Đang có ping |
| Vùng trống | 480-1440 | 270-810 | Chỉ có thứ bám theo vật (lời nhắc, vòng giữ, vòng bắt) |

Phần cố định phủ khoảng 9% màn.

| Oxy | Hình cột | Chữ |
|---|---|---|
| Trên 50% | Vạch đặc | Không |
| 50% | Vạch sọc chéo, tam giác cạnh cột, một tiếng báo | Không |
| 25% | Vạch sọc, khung cột dày gấp đôi, bíp mỗi 1,5 giây | "Oxy thấp" |
| 10% | Khung sọc mảnh chạy quanh cột, viền màn tối đỏ, số to hơn 1,2 lần | "Sắp hết Oxy" |

| Trạng thái | Đổi hình |
|---|---|
| Ô đang cầm | 112 x 112, nhô lên 8 px. Tên trang bị hiện trên dải, căn giữa, không nhét trong ô |
| Ô không cầm | Mờ 50%. Cả dải mờ 60% sau 4 giây không đổi, không bắn |
| Ô trống | Khung nét đứt |
| Hết đạn | Số 0 kèm dấu gạch chéo trên icon |
| Cargo đầy | Thanh sọc, chữ "Đầy" |

**Phím:** HUD không nhận chuột, không focus. 1-4 và con lăn đổi ô, Tab mở Cargo, M mở bản đồ, Esc tạm dừng.

## U1.2 Cargo (UI-31)

**Vào để:** biết còn chở được bao nhiêu và thả món nào trước.

**Đọc:** 1 số kg còn trống, 2 món đầu danh sách, 3 nút Thả. **Bỏ được:** dải 4 ô trang bị (đã có trên HUD), tên "Khối lượng", nút cộng trừ khi món chỉ có 1.

Panel bên phải x 1152-1824, y 96-984. Game vẫn chạy, Toolbelt và người chơi vẫn thấy.

| Phần | x | y | Nội dung |
|---|---|---|---|
| Đầu | 1184-1792 | 120-160 | "Cargo", nút Đóng (Tab) bên phải |
| Số chính | 1184-1560 | 176-240 | "Còn 12 kg" cỡ 56 |
| Thanh | 1184-1792 | 250-278 | Thanh kg, chữ "18/30 kg" |
| Danh sách | 1184-1792 | 300-820 | Dòng cao 72, cách 2: icon 56, tên, "x6", tổng kg của chồng căn phải. 7 dòng, cuộn |
| Đáy | 1184-1792 | 840-960 | Tên món đang chọn, bộ - số +, "Thả xong còn {x} kg trống", nút Thả (R) |

**Thứ tự danh sách** (chỉ là cách xếp để hiện): mẫu chết, rồi đồ không thuộc mục tiêu (chồng nặng trước), cuối cùng đồ mục tiêu đang cần, có ghim và chữ "Đang cần".

| Trạng thái | Đổi hình |
|---|---|
| Thường | Dòng phẳng |
| Trỏ, focus | Theo quy ước chung |
| Chọn | Tam giác trái, dòng nhấc, đáy panel đổi theo |
| Khóa | Đang ngạt hoặc chuyến đã kết thúc: nút Thả có ổ khóa và lý do |
| Trống | Hình túi rỗng, "Túi trống", số chính là sức chứa |
| Đầy | Số chính "Đầy", thanh sọc, tam giác |
| Thiếu đồ | Dòng đồ mục tiêu ghi "{có}/{cần}" thay cho "x{n}" |
| Lỗi | Không nhặt được vì quá kg: panel không tự mở, chữ "Đầy kg" trên vật |

**Phím và chuột:** mở bằng Tab, focus vào dòng đầu. Lên xuống đổi dòng, trái phải chỉnh số, R hoặc Enter trên nút để thả. Bấm chuột chọn dòng. Tab hoặc Esc đóng. Thả xong focus ở lại dòng đó, hết món thì xuống dòng kế.

## U1.3 Trạm Station Ember (UI-10), đi lại được

PROPOSED, theo `briefs/dot27-di-trong-tram.md`. Đi bộ W A S D, camera đứng yên, cả trạm một màn. Thay bản bấm chọn khoang.

**Vào để:** thấy trạm đang hỏng gì và đi tới phòng cần làm tiếp.

**Đọc:** 1 mũi tên mục tiêu trên phòng, 2 thẻ mục tiêu, 3 ngày và Tally. Sơ đồ trạm thu nhỏ (HCH-10) không vẽ vì cả trạm đã trên màn.

Tranh: `greybox-web/anh/ui/tranh/tram-hong.webp` và `tram-da-sua.webp` phủ 1:1, từng phòng lấy theo trạng thái. Vùng phòng theo `khoang.json`.

### HUD, không che phòng nào

| Phần | x | y | Hiện khi |
|---|---|---|---|
| "Station Ember", "Ngày 1, Sáng" | 58-370 | 32-96 | Luôn |
| Tally | 58-370 | 112-156 | Luôn |
| Lỗi lưu "Chưa lưu được" | 58-370 | 176-216 | Khi lỗi |
| Thanh chỉ dẫn (`demo-d4.md`) | 400-1100 | 40-96 | Khi có câu |
| Nút J Sổ tay, Tab Kho, M Bản đồ, Esc Menu | 1130-1862 | 40-88 | Luôn |
| Thẻ mục tiêu: một câu, tối đa 3 dòng vật liệu | 1344-1862 | 112-344 | Luôn |
| Ready cả nhóm (HTR-05, co-op): "Sẵn sàng {a}/{b}", mỗi người một dòng, đã sẵn sàng thì ✓, chưa thì "Chưa sẵn sàng" | 1480-1862 | 800-960 | Có người Ready |
| "Đã lưu" | 1640-1862 | 976-1026 | 2 giây sau khi lưu |

Trong trạm không có Toolbelt, Oxy, Cargo.

### Phòng

"Chỗ E" là điểm trên đồ dùng. Đứng cách điểm đó 1 u (83 px) thì hiện lời nhắc ngay trên đầu người, không che mặt. Phòng hỏng dùng cùng điểm. Bảng tên căn giữa tại điểm ghi, cao 40 px.

| Phòng | Chỗ E | Lời nhắc khi chạy | Lời nhắc khi hỏng | Bảng tên |
|---|---|---|---|---|
| Buồng ngủ đông | 335, 450 | "E Ngủ" | Không hỏng | 346, 262 |
| Xưởng | 485, 270 | "E Chế đồ" | "E Sửa Xưởng" | 540, 132 |
| Cửa khí | 1020, 260 | "E Chuẩn bị ra ngoài" | Không hỏng | 985, 156 |
| Kho | 1180, 390 | "E Mở Kho" | Không hỏng | 1135, 276 |
| Liên lạc, Shop | 1200, 665 | "E Mua hàng" | "E Sửa Liên lạc" | 1165, 610 |
| Khoang neo | 965, 870 | Không có | "E Sửa Khoang neo" | 955, 700 |
| Động cơ chính | 450, 830 | Không có | "E Sửa Động cơ" | 455, 664 |
| Cảng | 1190, 555 (đầu hành lang) | Không có, đi qua là sang màn cảng | "E Sửa Cảng" | 1540, 390 |

Ingrid đứng ở Xưởng, Linh ở khoang liên lạc: tới gần hiện "E Nói chuyện". Cạnh cả người và đồ thì lấy cái gần hơn.

| Tên phòng hiện khi | Ghi gì |
|---|---|
| Người đang ở trong phòng | Tên |
| Phòng là mục tiêu | Tên, dù đứng đâu |
| Chuột trỏ vào phòng | Tên và một dòng: chạy thì làm được gì, hỏng thì thiếu gì, khóa thì vì sao. Viền tường sáng 4 px |

Bấm chuột vào phòng: người tự đi tới chỗ E, tới nơi vẫn phải bấm E. Bấm W A S D thì bỏ đường đang đi.

| Trạng thái | Trên tranh | Chữ |
|---|---|---|
| Chạy | Sáng đèn ấm | Không |
| Hỏng | Phần tranh hỏng, huy hiệu cờ lê 48 px tại `huy_hieu` | Khi trỏ hoặc đứng trong |
| Sửa được | Huy hiệu đổi thành dấu ✓ tròn | "Sửa được" dưới tên |
| Khóa | Huy hiệu ổ khóa | Lý do khi trỏ hoặc đứng trong |
| Mục tiêu | ▼ 56 px nhún trên bảng tên, viền tường sáng nét đứt. Đã vào phòng thì ▼ chuyển lên chỗ E, hiện lời nhắc thì ẩn | Tên |
| Trống: không còn việc | ▼ ở Buồng ngủ đông | Thẻ ghi về ngủ |

Từ xa chỉ xem (D-ST-08): J Sổ tay, Tab Kho, M bản đồ mở ở chế độ đọc, nút làm việc tắt kèm "Tới {phòng} để làm". Esc menu. Đóng màn thì người đứng nguyên chỗ cũ.

Tranh hỏng không tải được thì dùng màn bấm chọn cũ.

### Mục tiêu theo lúc trong ngày

Xét từ trên xuống, lấy dòng đầu đúng. Thay cho các câu dài trong `nhiemVu`. Dòng vật liệu thiếu vẫn nằm dưới câu.

| Khi | Câu trên thẻ | ▼ ở |
|---|---|---|
| Hết pha trong ngày | "Về buồng ngủ đông để qua ngày" | Buồng ngủ đông |
| Phòng đang cần đã đủ vật liệu | "Đủ đồ rồi. Đi sửa {phòng}" | Phòng đó |
| Tối, sửa xong cảng, chưa giao đơn đầu | "Ra cảng, giao đơn đầu cho Tikko" | Cảng |
| Tối, chưa giao đơn đầu, không còn việc | "Về buồng ngủ đông để qua ngày" | Buồng ngủ đông |
| Tối, đã giao đơn đầu | "Tối: bán hàng, đi đêm hoặc đi ngủ" | Cảng |
| Chiều, chỉ còn chờ tối để giao đơn đầu | "Ngủ một giấc ngắn chờ cảng mở" | Buồng ngủ đông |
| Thiếu đồ sửa Khoang neo | "Ra Cửa khí kiếm đồ sửa Khoang neo" | Cửa khí |
| Chưa cứu Ingrid | "Vào Cinder, kéo buồng Ingrid về" | Cửa khí |
| Thiếu đồ sửa Xưởng | "Ra ngoài kiếm đồ sửa Xưởng" | Cửa khí |
| Chưa có Bộ kích nguồn, đủ đồ chế | "Chế Bộ kích nguồn ở Xưởng" | Xưởng |
| Chưa có Bộ kích nguồn, thiếu đồ chế | "Ra ngoài kiếm đồ chế Bộ kích nguồn" | Cửa khí |
| Chưa cứu Linh | "Vào Cinder, kéo buồng Linh về" | Cửa khí |
| Thiếu đồ sửa Liên lạc hoặc Cảng | "Ra ngoài kiếm đồ sửa {phòng}" | Cửa khí |
| Đủ Tally, chưa có Van tiết lưu | "Mua Van tiết lưu ở Shop" | Liên lạc, Shop |
| Thiếu Tally cho Van tiết lưu | "Kiếm Tally để mua Van tiết lưu" | Cửa khí |
| Chưa có lõi Scrapmaw | "Hạ Scrapmaw, lấy lõi cho Động cơ" | Cửa khí |
| Còn thiếu vật liệu Động cơ | "Kiếm vật liệu lắp Động cơ" | Cửa khí |
| Đã lắp Động cơ | "Hết chương 1" | Không có |

## U1.4 Hộp thoại truyện (UI-53)

**Vào để:** nghe người đang đứng trước mặt nói, không mất chỗ mình đang ở.

**Đọc:** 1 chân dung, 2 câu nói, 3 nút Tiếp. **Bỏ được:** nút Bỏ qua cỡ to (thu thành chữ kèm Esc), khung quanh chân dung, lớp tối phủ cả màn.

| Phần | x | y |
|---|---|---|
| Chân dung nửa người, không khung | 58-538 | 420-1080 |
| Hộp lời | 440-1862 | 790-1032 |
| Thẻ tên, gối mép trên hộp | 580-900 | 762-814 |
| Câu nói, cỡ 32, tối đa 2 dòng | 580-1780 | 846-940 |
| Bỏ qua (Esc) | 1380-1540 | 960-1012 |
| Tiếp | 1620-1832 | 952-1012 |

Người nói là NPC đứng bên trái. Việt và Niamh đứng bên phải, lật bố cục. Cảnh phía sau chỉ tối dần ở 35% đáy màn. Art cần chân dung nửa người cao ít nhất 660 px, hình hiện có chỉ là đầu.

| Trạng thái | Đổi hình |
|---|---|
| Thường | Tiếp có focus sẵn |
| Trỏ, focus | Theo quy ước chung |
| Câu cuối | Chữ nút đổi thành "Xong" |
| Thiếu chân dung | Bóng người màu trơn, giữ thẻ tên |

Chọn, khóa, trống, thiếu đồ, lỗi không áp dụng.

**Phím và chuột:** Enter, E, Space hoặc bấm bất kỳ đâu để sang câu. Esc bỏ cả cảnh. Game đứng trong lúc mở.

## U1.5 World Map (UI-33)

**Vào để:** biết mình đang đâu, lối về hướng nào, chỗ nào chưa đi.

**Đọc:** 1 dấu mình, 2 trạm Ember và Recovery Corridor, 3 vùng còn sương. **Bỏ được:** khung chú giải lớn, mọi câu tả ở hẻm và ngách khi không trỏ vào.

| Phần | x | y |
|---|---|---|
| "Bản đồ" | 58-360 | 32-96 |
| Oxy, chỉ khi đang bay | 1540-1862 | 32-96 |
| Tranh map | 58-1522 | 112-1022 |
| Chú giải, chỉ loại đang có trên map | 1546-1862 | 112-620 |
| Nút Đóng (M) | 1700-1862 | 970-1022 |

Tranh lấy từ `map-ngoai/tong-the-chuong-1.png`, **bản không chữ**, cắt đúng phạm vi x 0-480, y -123 đến 218 u.

| Thứ trên map | Hình | Hiện khi |
|---|---|---|
| Mình | ▽ (hoặc hình slot) mũi theo hướng bay, vòng nhịp | Luôn |
| Đồng đội | Hình slot | Co-op |
| Station Ember, Recovery Corridor | Biểu tượng nhà, dải phao | Luôn |
| Lối vào Cinder | Cửa vuông | Đã biết |
| Recall Beacon | Cột sáng, chưa bật thì viền rỗng | Đã thấy trong chuyến |
| Ngách | Vòng tròn số, ngách đóng có ✕ | Đã thấy miệng trong chuyến |
| Vùng | Tên tiếng Anh. Câu tả tiếng Việt chỉ ở vùng đang đứng và chỗ đang trỏ, chọn | Đã vào |
| Hẻm, ngách, cụm mốc, The Keel | Chỉ tên. Câu tả khi trỏ hoặc chọn | Đã biết. Cụm mốc lớn và The Keel: đã tới gần thân khối (ngưỡng ở `gdd/he-thong/map.md`) |
| Sương | Lớp mây giấy đục, có gạch nét, mép mềm | Chưa tới |
| Viền map | Nét đứt mờ, vẽ trên sương | Luôn |

Không vẽ tài nguyên, sinh vật, đường đi, ước lượng Oxy (D-EXP-49).

| Trạng thái | Đổi hình |
|---|---|
| Thường | Như trên |
| Trỏ, focus lên địa danh | Vòng viền và thẻ tên kèm câu tả |
| Trống (chuyến đầu) | Sương gần kín, chỉ thấy quanh Ember, Ember và mình |
| Lỗi tải tranh | Nền trơn và viền vùng vẽ bằng nét như bản hiện tại |

Chọn, khóa, thiếu đồ không áp dụng.

**Phím và chuột:** M mở, M hoặc Esc đóng. Mũi tên đi qua các địa danh đã biết theo thứ tự từ tây sang đông: phải hoặc xuống là kế tiếp, trái hoặc lên là trước đó, hết thì quay vòng. Mở màn chưa chọn gì. Không đặt đánh dấu (TBD-10). Đang bay thì game vẫn chạy.

## U2 Ba khung dùng lại

Màn U2 dựng trên ba khung dưới. Trạng thái và phím theo mục "Chung cho mọi màn", mỗi màn chỉ ghi phần khác.

| Khung | Phần | x | y |
|---|---|---|---|
| K1 ba cột | Đầu: tên màn trái, Tally và nút Đóng phải | 58-1862 | 32-96 |
| | Cột danh sách | 58-600 | 120-940 |
| | Cột chi tiết (khung trắng ngà) | 624-1420 | 120-940 |
| | Cột hành động | 1444-1862 | 120-940 |
| | Đáy: nút chính bên phải | 1444-1862 | 968-1048 |
| K2 hộp giữa | Hộp, cảnh sau tối 50% | 560-1360 | 220-860 |
| | Hàng nút đáy hộp: lui trái, chính phải | 600-1320 | 764-832 |
| K3 kết quả | Tiêu đề căn giữa | 360-1560 | 90-170 |
| | Nội dung | 288-1632 | 210-900 |
| | Nút chính | 800-1120 | 940-1012 |
| K4 toàn màn hình có thanh đáy | Tên màn, cỡ 42 | 120 trở đi | 56-120 |
| | Nội dung | 120-1800 | 176-936 |
| | Thanh đáy cao 84: phím thao tác bên trái, Esc hoặc phiên bản bên phải, lề 120. Gợi ý phím bấm chuột được | 0-1920 | 996-1080 |

K4 dùng cho Home, Thế giới mới, Cài đặt, Cách chơi. Thanh đáy đổi sang hình nút tay cầm khi lần bấm gần nhất là tay cầm. Lề 120 là của K4, các khung K1 đến K3 giữ nguyên.

Phím chung: mũi tên đi trong cột, trái phải đổi cột, Enter làm, Esc lui. Chuột bấm thẳng. Mở màn thì focus ở thứ người chơi cần nhất, ghi ở từng màn.

## U2.1 Kho (UI-12), K1

**Vào để:** xem mình đang có gì và nó dùng vào đâu.
**Đọc:** 1 lưới món, 2 số lượng, 3 "dùng cho". **Bỏ được:** ô tìm (chưa đủ món để cần), kg mỗi đơn vị trên thẻ (chỉ ở chi tiết).

| Cột | Nội dung |
|---|---|
| Trái x 58-300 | Nhóm: Tất cả, Vật liệu, Linh kiện, Mẫu sống, Mẫu chết, Vật tư. Nhóm trống thì ẩn |
| Giữa x 324-1420 | Lưới thẻ 150 x 170, 7 cột, cuộn. Thẻ: icon 96, tên món, số lượng, sao (`ux-ui.md` mục 7: ô kho luôn kèm tên) |
| Phải | Tên, số lượng, kg, "Dùng cho" tối đa 4 dòng |

Trống: hình kệ rỗng, "Kho chưa có gì. Ra ngoài nhặt về." Focus: thẻ đầu. Đóng bằng Esc hoặc Tab.

## U2.2 Xưởng (UI-13), K1

**Vào để:** biết chế được gì ngay và còn thiếu gì.
**Đọc:** 1 dấu đủ, thiếu ở danh sách, 2 vật liệu, 3 nút Chế. **Bỏ được:** chữ "Đủ", "Thiếu" viết đầy trên từng dòng (dùng ✓ và ✕), mô tả dài của thành phẩm.

| Cột | Nội dung |
|---|---|
| Trên x 58-600, y 120-176 | Thẻ Chế, Nâng cấp |
| Trái, y 192-940 | Công thức, dòng cao 72: icon, tên, ✓ hoặc ✕ hoặc ổ khóa |
| Giữa | Hình thành phẩm 240, rồi từng vật liệu: icon, "{có}/{cần}", ✓ hoặc ✕ |
| Phải | Bộ - số +, "Chế" (chính), "Chế phần thiếu" khi thiếu bán thành phẩm |

Thiếu: nút Chế tắt, lý do một dòng ngay trên. Xong: dải "{item} đã chế xong" y 956, 2 giây. Focus: công thức đầu tiên đủ vật liệu.

## U2.3 Nâng cấp (UI-16), K1

**Vào để:** chọn một chỉ số để mạnh lên.
**Đọc:** 1 trước và sau, 2 giá, 3 nút. **Bỏ được:** câu tả hiệu ứng khi đã có hai số.

| Cột | Nội dung |
|---|---|
| Trái | Track: icon nâng cấp, tên, chấm cấp (đặc là đã có). Hai nhóm "Của bạn", "Chung cả nhóm" |
| Giữa | Số trước, mũi tên, số sau, cỡ 56 |
| Phải | Vật liệu, Tally, "Nâng cấp" |

Hết cấp: chấm đầy, "Tối đa", không có nút. Nâng xong: số sau nhảy vào chỗ số trước, chấm cấp đầy thêm một. Focus: track đầu tiên nâng được.

## U2.4 Shop (UI-15), K1

**Vào để:** mua thứ không nhặt được, nhất là van cho động cơ.
**Đọc:** 1 món cần cho chương, 2 giá, 3 còn lại sau khi mua. **Bỏ được:** "còn {n} hôm nay" khi còn nhiều hơn 1.

| Cột | Nội dung |
|---|---|
| Trái x 58-900 | Dòng cao 88: icon, tên, giá căn phải. Món tiến trình nằm đầu, có ghim |
| Giữa và phải x 924-1862 | Icon lớn, tên, công dụng một dòng, "Có {a}, mua xong còn {b}", nút "Mua" |

Hết hàng: dòng gạch chéo, "Hết hôm nay". Thiếu tiền: giá kèm ✕, "Còn thiếu {n} Tally". Trống: "Hôm nay không có hàng". Focus: món tiến trình.

## U2.5 Cửa khí (UI-11), K1

**Vào để:** chọn đồ mang theo rồi ra ngoài.
**Đọc:** 1 bốn ô đang đeo, 2 nút đi, 3 Oxy và kg. **Bỏ được:** mô tả món khi không focus, nút World Map cỡ to (thu thành "M Bản đồ" ở đầu màn).

| Phần | x | y |
|---|---|---|
| Trang bị đang có, lưới 2 cột | 58-600 | 120-940 |
| Nhân vật đứng, bốn ô 1-4 quanh người | 624-1420 | 120-800 |
| Oxy {n}, Cargo {n} kg | 624-1420 | 830-920 |
| Món đang focus: tên, một dòng | 1444-1862 | 120-520 |
| "Sẵn sàng" | 1444-1862 | 968-1048 |

Ô 1 khóa (Tether). Ô trống nét đứt. Món đã đeo có ✓. Đêm chưa mở: nút "Đi đêm" khóa kèm lý do. Focus: nút Sẵn sàng. Phím 1-4 chọn ô.

## U2.6 Sửa khoang (UI-17), K2

**Vào để:** sửa một khoang và biết sửa xong được gì.
**Đọc:** 1 "Mở: {thứ}", 2 vật liệu, 3 nút Sửa. **Bỏ được:** trạng thái "Hỏng".

Trong hộp từ trên: hình khoang đã sửa (cắt từ tranh 05) 360 x 220, tên khoang, "Mở: {thứ}", vật liệu "{có}/{cần}" từng dòng, Quay lại và Sửa.
Thiếu: Sửa tắt, "Không đủ vật liệu". Khóa: ổ khóa và tên người cần cứu, không có nút Sửa. Xong: hộp đóng, khoang trên tranh sáng dần trong 1 giây. Focus: Sửa khi đủ, Quay lại khi thiếu.

## U2.7 Động cơ (UI-18), K2 nới rộng x 288-1632

**Vào để:** xem còn thiếu gì để sang chương.
**Đọc:** 1 ba ô điều kiện, 2 nơi kiếm, 3 nút lắp. **Bỏ được:** đoạn giải thích.

Ba ô 400 x 360 ngang hàng: Van tiết lưu, Lõi Scrapmaw, Vật liệu. Mỗi ô: icon lớn, ✓ hoặc ✕, một dòng "Mua ở Shop", "Hạ Scrapmaw", "Nhặt ngoài bãi vỡ". Bấm ô chưa xong không đi đâu. Đủ ba: nút "Lắp giai đoạn" sáng và nhận focus.

## U2.8 Sổ tay (UI-19), K1

**Vào để:** nhớ lại việc đang làm và điều đã học.
**Đọc:** 1 mục tiêu hiện tại, 2 danh sách, 3 nội dung. **Bỏ được:** ngày đạt của từng mốc (để trong nội dung).

Cột trái là thẻ mục có icon, x 58-300. Danh sách x 324-800. Nội dung khung trắng ngà x 824-1862, chữ rộng tối đa 720. Mốc xong có ✓. Mục chưa có gì thì ẩn. Focus: "Mục tiêu hiện tại". J hoặc Esc đóng.

## U2.9 Chọn buổi tối (UI-38), K3

**Vào để:** chọn một trong ba việc cho tối nay.
**Đọc:** 1 ba tranh, 2 tên, 3 một dòng. **Bỏ được:** đoạn mô tả.

Ba thẻ 420 x 520 ở x 306-726, 750-1170, 1194-1614, y 240-760: Giờ giao thương (tranh cảng), Đi đêm (tranh map đêm), Ngủ (tranh buồng). Thẻ khóa: sọc, ổ khóa, lý do. Focus: thẻ đúng mục tiêu chương, không có thì Giờ giao thương. Trái phải, Enter, Esc về trạm. Không có nút chính riêng.

## U2.10 Chuẩn bị bán (UI-14), K1

**Vào để:** chọn bán gì, hiểu nạp thừa là mất.
**Đọc:** 1 Menu đang chọn, 2 cảnh báo mất, 3 Mở bán. **Bỏ được:** phẩm cấp viết chữ (dùng sao), giá lặp ở cột Menu.

| Cột | Nội dung |
|---|---|
| Trái | Món làm được, theo họ: icon, tên, giá, "tối đa {n}". Enter thêm vào Menu |
| Giữa | Menu 4 ô cố định, ô trống nét đứt, mỗi ô bộ - số + và Bỏ |
| Phải | Nguyên liệu sẽ nạp, dải cảnh báo tam giác "Nguyên liệu nạp mà không dùng sẽ mất" (`lbl.loss_warning`, 2 dòng) luôn hiện |
| Đáy | Quay lại (trái x 58-300), "Mở bán" (phải) |

Trống: "Không đủ nguyên liệu cho món nào". Menu rỗng: Mở bán tắt, "Chọn ít nhất một món". Mở bán qua hộp xác nhận. Đơn hướng dẫn: Menu chọn sẵn, không bỏ được.

## U2.11 HUD cảng (UI-40)

**Vào để:** biết tàu nào cần gì và máy có kẹt không.
**Đọc:** 1 đơn trên tàu, 2 thanh kiên nhẫn, 3 giờ còn lại. **Bỏ được:** dòng gợi ý khi không có gì kẹt, tên món dạng chữ trên đơn (dùng icon), Menu còn lại dạng chữ (icon và số).

| Phần | x | y |
|---|---|---|
| Menu còn lại: icon và số | 96-262 | neo đáy 1026, mọc lên |
| Giờ còn lại, cuối phiên thêm "Ngừng nhận tàu" ở hàng dưới | 96-340 | 54-150 |
| Tally phiên, kèm "+{n} Tally" hoặc "Tàu chờ ngoài: {n}" trên cùng một hàng, mỗi lúc một thứ ("+{n} Tally" hiện 1,5 giây), ô nới sang trái | 1380-1824 | 54-110 |
| Một dòng gợi ý, ẩn khi đang hiện câu hướng dẫn | 560-1360 | 970-1026 |
| Đơn, dịch vụ | Trên tàu | Đơn trái, dịch vụ phải, kiên nhẫn dưới đơn |
| Chất thải, nhiệt | Cạnh máy và khay | Thanh dọc không chữ. Cần làm gì thì thêm tam giác trên đúng chỗ đó |
| Bảng máy (mới) | 286-600 | 880-1026 |
| Đang cầm | Trên đầu người | Icon 56 |
| Thẻ tại chỗ (UI-46) | Cạnh thiết bị, rộng 280 | Tên việc, thanh, "Giữ E" |

Kiên nhẫn ba mức: vạch đặc, vạch sọc, nhấp nháy kèm tam giác. Máy kẹt: biểu tượng tam giác lớn trên máy và lý do một dòng. Dock ngoài khung: thẻ nhỏ ở mép cùng phía.

Xếp lại khu máy (PROPOSED, Art Lead góp ý 2026-12-24), để chữ không đè máy và đè nhau:
- Bảng máy nằm ngoài sàn, khung chỉ khâu, bốn dòng: "Fabricator" và trạng thái (chỉ sáu chữ: "Đang chế", "Chờ đơn", "Máy nóng", "Quá nhiệt", "Khay đầy", "Quầy đầy", cách gỡ nằm ở dòng gợi ý), "Nhiệt" kèm thanh ngang và số, "Chất thải" kèm thanh ngang và số, "Chờ chế" và icon (không có món thì chỉ còn chữ "Chờ chế"). Phiên hướng dẫn chưa có nhiệt, chất thải thì ẩn hai dòng đó.
- Quanh máy chỉ còn thanh dọc, vòng tiến độ, hình món. "Làm mát", "Quầy", "Ô cất: {n}" giữ nguyên.
- Chữ trên sàn ("Dock {n}: ...") đổi sang màu chữ sáng, viền tối.
- Thẻ đơn, thẻ dịch vụ, lời nhắc E, thẻ tại chỗ dùng khung chỉ khâu như các màn khác, giữ nguyên cỡ. Thẻ đang chờ bấm E có thêm viền cam.

## U2.12 Báo cáo phiên (UI-43), K3

**Vào để:** biết lời bao nhiêu và đã phí gì.
**Đọc:** 1 Tổng Tally, 2 Mất, 3 đơn giao được. **Bỏ được:** dòng doanh thu, tip, dịch vụ bằng 0, câu "Quyền đã mở không bị thu hồi" (chỉ hiện khi Hạng tụt).

Tổng Tally cỡ 56 ở y 230-310. Dưới là hai khung: trái "Kiếm được" (đơn, doanh thu, tip, dịch vụ, uy tín và Hạng), phải "Mất" viền tam giác (nguyên liệu nạp thừa, tàu bỏ đi). Hàng icon thành phẩm về kho dưới cùng. Không mất gì thì khung phải ghi "Không phí gì". Focus: Tiếp tục.

## U2.13 Thua chuyến (UI-35), K3

**Vào để:** chọn một món giữ lại.
**Đọc:** 1 "Chọn 1 món giữ lại", 2 lưới món, 3 cái sẽ mất. **Bỏ được:** danh sách "Mất" bằng chữ (làm mờ và gạch trên lưới là đủ).

Lưới thẻ x 288-1280, khung kết quả x 1304-1632: món đang chọn cỡ lớn, "Vật nhiệm vụ không mất", "Không sao, chuyến sau đi tiếp." sau khi bấm. Món không chọn mờ 50% có dấu ✕. Không đồng hồ, Esc không đóng. Trống: "Không có gì để mất" và Tiếp tục. Focus: món giá trị nhất, chọn sẵn.

## U2.14 Về tới trạm (UI-36), K3

**Vào để:** thấy mang về được gì.
**Đọc:** 1 lưới đồ, 2 tổng kg, 3 đồ mục tiêu đã đủ chưa. **Bỏ được:** tên ngày và pha.

Tiêu đề "Đã về trạm, {kg} kg". Lưới icon lớn hiện lần lượt 0,1 giây mỗi món. Nếu có mục tiêu sửa: dải "{khoang}: {có}/{cần}" dưới lưới, đủ thì ✓ và "Sửa được rồi". Trống: "Chuyến trống". Enter tiếp tục.

## U2.15 Kết chương, K3

**Vào để:** biết đã xong chương 1.
**Đọc:** 1 cảnh động cơ sáng, 2 ba số liệu, 3 lời mời góp ý. Nền là tranh `tram/05`. Ba số liệu cỡ 42 ngang hàng, ba câu cuối theo `demo-d4.md` mục 5. Nút "Chơi tiếp" (chính) và "Về màn mở đầu".

## U2.16 Home (UI-01), K4 không tên màn, cân giữa

Lead duyệt mẫu `mau-home-v2.jpg` ngày 2026-12-25. Tọa độ đo từ mẫu. Nền `art/C/18-ui/nen-home/nen-home.png` (concept), trạm Ember giữa màn, Việt trái, Niamh phải, quay vào giữa.

| Phần | x | y |
|---|---|---|
| Logo rộng 820 | 550-1370 | 58-146 |
| Trạm Ember | 500-1470 | 153-592 |
| Việt | 357-567 | 561-768 |
| Niamh | 1353-1548 | 610-789 |
| Thẻ Chơi tiếp 560 x 128 | 680-1240 | 622-750 |
| Trong thẻ: ảnh trạm 140 x 88 | 705-845 | 642-730 |
| Trong thẻ: "Chơi tiếp" cỡ 36, dưới là dòng bản lưu cỡ 20 | 867-1220 | 646-726 |
| Thế giới mới, cao 60, chữ giữa | 680-1240 | 763-823 |
| Cách chơi | 680-953 | 837-897 |
| Cài đặt | 967-1240 | 837-897 |
| Thanh đáy: "↑ ↓ Chọn", "Enter Vào", phải "Demo chương 1" | 120-1800 | 996-1080 |

Bản Unity thêm Thoát: hàng dưới chia ba nút bằng nhau (Cách chơi, Cài đặt, Thoát) trong x 680-1240 (PROPOSED, mẫu không có).

| Trạng thái | Thẻ và nút | Focus khi mở |
|---|---|---|
| Có bản lưu | "Chơi tiếp", "Ngày {n}, buổi {buổi}. Chương {c}" | Thẻ |
| Chuyến đang dở | Thêm dòng thứ ba kèm tam giác "Chuyến dở sẽ mất đồ và mất pha {buổi}", được xuống hai dòng | Thẻ |
| Chưa có bản lưu | Không ảnh, chữ giữa thẻ: "Bắt đầu" và "Trạm hỏng rồi. Ra ngoài nhặt đồ về sửa.". Bấm sang U2.16b. Ẩn "Thế giới mới", hàng Cách chơi và Cài đặt dời lên y 763-823 | Thẻ |
| Bản lưu hỏng | Thẻ nền navy viền cảnh báo, không ảnh: tam giác, "Không đọc được bản lưu", "Tạo thế giới mới sẽ ghi đè bản này". Không bấm được | Thế giới mới |
| Đang đọc bản lưu | Vòng quay giữa thẻ | Chưa đặt |

Nút đang focus tô cam đặc, chữ navy. Thẻ Chơi tiếp mất focus thì nền navy, viền cam.

| Đang ở | ↑ | ↓ | ← → |
|---|---|---|---|
| Thẻ | - | Thế giới mới | - |
| Thế giới mới | Thẻ | Cách chơi | - |
| Cách chơi, Cài đặt | Thế giới mới | - | Đổi qua lại hai nút |

Nút nào đang ẩn hay không bấm được thì focus bước qua. Enter vào, Esc không làm gì. Tay cầm: D-pad hoặc cần trái, A. Chuột trỏ đâu focus đó.

Câu "Cần bàn phím và chuột." và bảng phím nằm ở Cách chơi. Chơi cùng bạn (Tham gia) thêm cạnh "Thế giới mới" khi co-op chạy được.

## U2.16b Thế giới mới, chọn nhân vật (UI-02), K4

Vào để chọn Việt hay Niamh rồi bắt đầu. Nền là tranh Home phủ tối 80%.

| Phần | x | y |
|---|---|---|
| Tên màn "Thế giới mới" | 120 | 56-120 |
| Thẻ Việt: hình toàn thân, tên cỡ 30, ▽ | 520-940 | 200-780 |
| Thẻ Niamh: hình toàn thân, tên cỡ 30, ◇ | 980-1400 | 200-780 |
| "Hai người bay và làm việc như nhau." cỡ 22, giữa | 520-1400 | 800-832 |
| Nút "Bắt đầu" | 760-1160 | 864-936 |
| Thanh đáy: "← → Chọn", "Enter Bắt đầu", phải "Esc Quay lại" | 120-1800 | 996-1080 |

Focus: thẻ Việt, lần sau là thẻ đã chọn lần trước. Thẻ đang chọn viền cam 4 px và dấu ✓ góc trên. ← → đổi thẻ, Enter bắt đầu. Chuột bấm thẻ chỉ chọn, rê qua không đổi thẻ, bấm "Bắt đầu" mới vào. Tay cầm: D-pad, A bắt đầu, B quay lại.

Đang có bản lưu (kể cả bản hỏng): "Bắt đầu" mở UI-54 "Ghi đè bản lưu cũ?", focus "Quay lại", nút kia "Ghi đè". Quay lại thì ở lại màn này.

Phím N đổi nhân vật trong lúc chơi chỉ còn ở chế độ thử (dev).

## U2.16c Cách chơi (UI-55), K4

Vào để xem phím. Nền như U2.16b.

| Phần | x | y |
|---|---|---|
| Tên màn "Cách chơi" | 120 | 56-120 |
| Khung trắng ngà, bảng phím một cột, dòng cao 72 | 535-1385 | 176-848 |
| "Cần bàn phím và chuột." (bản web) | 535-1385 | 868-900 |
| Thanh đáy: phải "Esc Quay lại" | 120-1800 | 996-1080 |

Bảng phím là một khối dùng chung với Cài đặt, nhóm Điều khiển. Chỉ xem, không có focus. Esc hoặc B quay lại, focus về mục "Cách chơi".

| Phím | Việc |
|---|---|
| W A S D | Bay |
| Chuột trái | Dùng đồ đang cầm |
| E | Nhặt, mở, về ở hành lang |
| Shift, Space | Lướt nhanh, phanh |
| F | Giữ: về ở Recall Beacon |
| G | Giữ: dùng bình Oxy |
| Tab, M | Túi đồ, bản đồ |
| Esc | Tạm dừng |

## U2.17 Tạm dừng (UI-50), Cài đặt (UI-51)

**Tạm dừng.** Vào để quay lại chơi hoặc rời đi. Lead chốt ngày 2026-12-25: cột nút ở giữa màn, không để sang trái. Mẫu `mau-tam-dung-v2.jpg`. Cảnh đang chơi phủ tối, ẩn hết HUD, không có dòng nhiệm vụ (HUD đã có). Tiêu đề "Tạm dừng" giữa màn, tâm y 307. Nút cùng kiểu và cùng bề ngang Home (560, x 680-1240): Tiếp tục cao 92 (y 387-479, focus, cam), Sổ tay, Cài đặt, Về màn mở đầu cao 68, cách nhau 14. Thanh đáy giữa: Lên, Xuống "Chọn", Enter "Vào", Esc "Tiếp tục". Esc hoặc Start đóng. Chơi từ 2 người: thêm "Mời bạn" sau Sổ tay và dòng "Thời gian vẫn chạy" dưới nút cuối, cùng ở giữa.

**Cài đặt.** K4. Lead duyệt mẫu `mau-cai-dat-v2.jpg` ngày 2026-12-25. Mở từ Home nền là tranh Home, mở từ Tạm dừng nền là cảnh đang chơi, đều phủ tối 80%. Tọa độ đo từ mẫu.

| Phần | x | y |
|---|---|---|
| Icon bánh răng và "Cài đặt" cỡ 46 | 120-355 | 56-112 |
| Vạch trang trí | 376-1586 | 84 |
| "Tự lưu trên máy này" cỡ 20, canh phải | 1606-1800 | 70-96 |
| Thẻ nhóm 340 x 96: icon, tên cỡ 26, dòng phụ cỡ 18 (tối đa hai dòng) | 120-460 | 152, 260, 368, 476 |
| Khung danh sách trắng ngà | 494-1371 | 152-984 |
| Dòng Mức nhanh, luôn ở đầu nhóm Hiển thị | 528-1336 | 172-228 |
| Tiêu đề phụ kèm vạch đứt | 528-1336 | cao 36 |
| Dòng mục cao 76: icon 30, tên cỡ 22, dòng phụ cỡ 18, điều khiển canh phải | 528-1336 | xếp tiếp |
| Khung navy | 1406-1800 | 152-984 |
| Khung navy: tên mục cỡ 30 | 1432-1773 | 184-220 |
| Hình trước sau 340 x 268, vạch chia giữa, nhãn hai góc dưới | 1432-1773 | 232-500 |
| Câu giải thích cỡ 22, tối đa bốn dòng | 1432-1773 | 518-640 |
| Bảng "Đang đặt", "Mặc định", "Khoảng chỉnh", "Tốn máy" (ba vạch) | 1432-1773 | 660-850 |
| Thanh đáy: "Q E Đổi nhóm", "↑ ↓ Chọn mục", "← → Chỉnh", "R Về mặc định", phải "Esc Quay lại" | 120-1800 | 996-1080 |

Cỡ 18 chỉ dùng cho dòng phụ của màn này (theo mẫu), cao hơn thì tốt, không nhỏ hơn.

**Khung co theo nội dung** (2026-12-25, GDM). Khung trắng ngà cao theo số mục của nhóm: lề dưới dòng cuối bằng lề trên dòng đầu (17), tối đa 152-984, dài hơn thì cuộn. Nhóm ba mục cao 264 (y 152-416). Phần còn lại để lộ tranh nền. Khung navy co theo nội dung của nó, đáy cách dòng cuối của bảng 17, không buộc bằng khung trắng. Mục không có hình thì bảng nằm ngay dưới câu giải thích, cách 40.

**Hình xem trước riêng từng mục.** Gợi ý cho người mới: hai dải 340 x 133 xếp trên dưới, cùng một cảnh, trên "Tắt" không có gì, dưới "Bật" có Thanh chỉ dẫn. Viền vật nhặt đậm: trái "Tắt" vật không viền, phải "Bật" vật có viền trắng, cùng một cảnh. Giảm chuyển động không cần hình. Không dùng lại hình Độ sáng cho mục khác.

**Cuộn.** Danh sách dài hơn khung thì khung giữa cuộn: thanh cuộn rộng 6 ở x 1354-1360, mép còn nội dung thì mờ dần và có ▲ hoặc ▼. Focus đi tới đâu danh sách tự cuộn tới đó, lăn chuột và kéo thanh cũng được. Mức nhanh cuộn cùng danh sách. Không có nội dung thừa thì không hiện thanh. Hai khung bên đứng yên.

| Thao tác | Bàn phím | Tay cầm | Chuột |
|---|---|---|---|
| Đổi nhóm | Q, E | LB, RB | Bấm thẻ nhóm |
| Chọn mục | ↑ ↓ (qua luôn tiêu đề phụ) | D-pad, cần trái | Trỏ |
| Chỉnh | ← →, Enter lật công tắc | D-pad, A | Bấm công tắc, ô, kéo thanh |
| Về mặc định mục đang chọn | R | X | Bấm "Về mặc định" |
| Quay lại | Esc | B | Bấm "Quay lại" |

Focus khi mở: dòng Mức nhanh. Đổi nhóm thì focus dòng đầu. Esc trả về đúng màn và mục đã mở. Đổi là thấy ngay và tự lưu theo máy. Trình duyệt chặn lưu thì giữ trong phiên. Chỉ hiện mục đã chạy được, nhóm không còn mục nào thì ẩn. Công tắc luôn kèm chữ "Bật" hoặc "Tắt". Bảng phím chỉ xem, không có focus.

Mọi giá trị là PROPOSED. Mục mới ghi (mới). "Tốn máy" 1 thấp, 2 vừa, 3 cao, mục không tốn máy thì ẩn dòng đó. Hình: trái là mức thấp nhất hoặc Tắt, phải là đang đặt. Chưa có hình thì ẩn khung hình.

| Nhóm, phần | Mục | Kiểu | Giá trị | Mặc định | Dòng phụ | Câu giải thích | Hình | Tốn máy |
|---|---|---|---|---|---|---|---|---|
| Hiển thị, đầu | Mức nhanh (mới) | Dãy ô | Nhẹ máy, Cân bằng, Đẹp nhất | Cân bằng | - | Đặt nhanh bụi và đèn theo sức máy. Chỉnh tay từng mục vẫn được. | Có | 1, 2, 3 theo ô |
| Hiển thị, Màn hình | Toàn màn hình | Công tắc | Tắt, Bật | Web Tắt, Unity Bật | Phủ kín, ẩn thanh trình duyệt (Unity: "Phủ kín màn hình") | Phủ game kín màn hình. Tắt để chơi trong cửa sổ. | Không | 1 |
| Hiển thị, Màn hình | Độ sáng | Thanh kéo kèm số | 40-100%, bước 10 | 60% | Chỉ đổi cảnh, không đổi giao diện | Kéo tới khi vừa đủ nhìn thấy tảng đá ở góc tối. Khu Xa rất tối nên hãy chỉnh ở đây trước. | Có | 1 |
| Hiển thị, Màn hình | Khung nhìn (mới) | Dãy ô | Gần (5,0), Vừa (5,7), Xa (6,5) | Vừa | Gần thì người to, xa thì thấy rộng | Đổi độ rộng khung hình khi bay. Ở cảng khung giữ nguyên. | Có | 1, 2, 2 |
| Hiển thị, Cảnh | Bụi không gian (mới) | Dãy ô | Ít, Vừa, Dày | Vừa | Ba tầng bụi trôi trước và sau người | Bụi cho thấy mình đang trôi nhanh chậm. Giảm nếu máy yếu. | Có | 1, 2, 3 |
| Hiển thị, Cảnh | Đèn và quầng sáng (mới) | Công tắc | Tắt, Bật | Bật | Đèn LED, màn hình, quặng phát sáng | Quầng sáng quanh đèn, màn hình và quặng. Tắt để nhẹ máy. | Có | 2 |
| Hiển thị, Giao diện | Cỡ giao diện | Dãy ô | 90, 100, 110, 125% | 100% | Phóng chữ và nút | Phóng to hoặc thu nhỏ chữ và nút. Vị trí các khung giữ nguyên. | Không | - |
| Hiển thị, Giao diện | Hiện số khung hình | Công tắc | Tắt, Bật | Tắt | Góc trên phải khi vào game | Hiện số khung hình mỗi giây ở góc trên phải. | Không | - |
| Điều khiển | Giữ hay bấm (mới) | Dãy ô | Giữ, Bấm | Giữ | Cho khoan, mở, bắt, về trạm | Chọn Bấm thì bấm một lần để làm, bấm lần nữa để dừng. Thời gian làm không đổi. | Không | - |
| Điều khiển | Bảng phím | Bảng chỉ xem | - | - | - | Các phím đang dùng. Bản này chưa đổi phím được. | Không | - |
| Trò chơi | Gợi ý cho người mới | Công tắc | Tắt, Bật | Bật | Một dòng chỉ cách làm | Hiện một dòng chỉ cách làm khi gặp việc mới. Nhắc phím ở chỗ bấm thì luôn hiện. | Có | - |
| Trò chơi | Hiện tên vật nhặt (mới) | Công tắc | Tắt, Bật | Bật | Tên trên vật ở gần | Hiện tên vật trong tầm nhặt. Tắt thì chỉ còn nhắc phím. | Có | - |
| Trò chơi | Tự tạm dừng khi rời cửa sổ (mới) | Công tắc | Tắt, Bật | Bật | Chỉ khi chơi một mình | Chuyển sang cửa sổ khác thì game tạm dừng. Chơi cùng bạn thì thời gian vẫn chạy. | Không | - |
| Trợ năng | Giảm chuyển động | Công tắc | Tắt, Bật | Theo máy | Bớt rung và trôi | Bớt rung và chuyển động trôi trên màn. Nên bật nếu bạn dễ chóng mặt. | Không | - |
| Trợ năng | Giảm nhấp nháy (mới) | Công tắc | Tắt, Bật | Tắt | Đèn và cảnh báo sáng đều | Đèn và cảnh báo đang chớp chuyển sang sáng đều. | Không | - |
| Trợ năng | Viền vật nhặt đậm (mới) | Công tắc | Tắt, Bật | Tắt | Dễ thấy đồ trong chỗ tối | Vẽ viền dày quanh vật nhặt được. | Có | 1 |

| Mức nhanh | Bụi không gian | Đèn và quầng sáng |
|---|---|---|
| Nhẹ máy | Ít | Tắt |
| Cân bằng | Vừa | Bật |
| Đẹp nhất | Dày | Bật |

Mức nhanh chỉ đặt hai mục trên. Chỉnh tay ra bộ khác thì không ô nào sáng. R ở dòng Mức nhanh về Cân bằng. Một trong hai mục chưa làm được thì ẩn cả Mức nhanh.

| Thẻ nhóm | Dòng phụ |
|---|---|
| Hiển thị | Màn hình, cảnh, giao diện |
| Điều khiển | Phím, chuột, giữ hay bấm |
| Trò chơi | Gợi ý, nhãn, tạm dừng |
| Trợ năng | Chuyển động, nhấp nháy, màu |

Độ sáng: 60% là đúng màu Art vẽ, hệ số sáng là giá trị chia 60 (40% nhân 0,67, 100% nhân 1,67). Cỡ giao diện 90% không kéo chữ xuống dưới cỡ đã ghi ở trên.

Mục thêm ở bản Unity (PROPOSED), cùng kiểu dòng:

| Nhóm | Mục | Kiểu | Giá trị | Mặc định | Câu giải thích | Xem trước |
|---|---|---|---|---|---|---|
| Âm thanh | Âm lượng tổng | Thanh kéo | 0-100%, bước 10 | 80% | Chỉnh mọi âm trong game. | Phát tiếng mẫu khi thả |
| Âm thanh | Nhạc | Thanh kéo | 0-100%, bước 10 | 70% | Chỉ chỉnh nhạc nền. | Nghe nhạc đang phát |
| Âm thanh | Hiệu ứng | Thanh kéo | 0-100%, bước 10 | 80% | Tiếng dụng cụ, va chạm và sinh vật. | Phát tiếng mẫu khi thả |
| Âm thanh | Cảnh báo | Thanh kéo | 0-100%, bước 10 | 100% | Bíp Oxy thấp và các tiếng báo nguy. | Phát tiếng mẫu khi thả |
| Âm thanh | Chú thích âm | Công tắc | Tắt, Bật | Tắt | Hiện chữ cho âm quan trọng, kèm hướng phát ra. | Có: một chú thích mẫu |
| Điều khiển | Đổi phím | Mở UI-52 | - | - | Gán lại phím và nút tay cầm. | Không |
| Điều khiển | Rung tay cầm | Công tắc | Tắt, Bật | Bật | Tay cầm rung khi va chạm và báo nguy. | Rung thử khi bật |
| Trợ năng | Hỗ trợ ngắm | Công tắc | Tắt, Bật | Tắt | Tia dụng cụ tự hút nhẹ vào mục tiêu gần. | Không |

## U2.18 Xác nhận (UI-54) và ngủ (UI-44), K2 thu gọn x 640-1280, y 340-740

**Xác nhận.** Câu hỏi cỡ 30, tối đa hai dòng hệ quả có số. Quay lại bên trái, nhận focus, là nút chính. Nút làm việc đó bên phải, viền cảnh báo, ghi đúng việc ("Ghi đè", "Thả"). Esc là Quay lại.

**Ngủ.** "Ngày {n}" sang "Ngày {n+1}" cỡ 56, một dòng nhắc pha chưa dùng. Đang lưu thì nút tắt kèm "Đang lưu". Focus: Ngủ.

## Sơ đồ luồng

PROPOSED. Nguồn cho trang 1 của FigCraft. Mã màn theo `ux-ui.md` 2.2, chỉ màn MVP.

### Một ngày

```mermaid
flowchart LR
  T["UI-10 Trạm, Sáng"] -->|"E ở Cửa khí"| C["UI-11 Cửa khí"]
  C -->|"Sẵn sàng"| CH["Một chuyến"]
  CH -->|"về trạm, sang Chiều"| T2["UI-10 Trạm, Chiều"]
  T2 -->|"E ở Cửa khí"| C
  T2 -->|"hết chuyến Chiều"| T3["UI-10 Trạm, Tối"]
  T3 -->|"chọn việc buổi tối"| H["UI-38 Chọn buổi tối"]
  H -->|"Giờ giao thương"| S["Phiên bán"]
  H -->|"Đi đêm"| C
  H -->|"Bỏ qua"| N["UI-44 Ngủ và lưu"]
  S -->|"về trạm"| T3
  T3 -->|"E ở Buồng ngủ đông"| N
  N -->|"ngày mới"| T
```

### Một chuyến

```mermaid
flowchart TD
  C["UI-11 Cửa khí"] -->|"Sẵn sàng"| O["UI-30 HUD ngoài không gian"]
  O <-->|"Tab"| CG["UI-31 Cargo"]
  O <-->|"M"| MAP["UI-33 World Map"]
  O -->|"E ở hành lang hoặc giữ F ở Beacon"| V["UI-36 Về tới nơi thoát"]
  O -->|"Oxy về 0, chơi một mình"| F["UI-35 Chọn 1 món giữ"]
  V --> T["UI-10 Trạm"]
  F --> T
```

### Một phiên bán

```mermaid
flowchart TD
  T["UI-10 Trạm, Tối"] -->|"đi qua hành lang cảng"| P["UI-14 Chuẩn bị bán"]
  P -->|"Mở bán"| X["UI-54 Xác nhận"]
  X -->|"Quay lại"| P
  X -->|"Mở bán"| H["UI-40 HUD cảng"]
  H <-->|"E tại máy"| I["UI-46 Tương tác tại chỗ"]
  H -->|"hết tàu"| R["UI-43 Báo cáo phiên"]
  R -->|"Tiếp tục"| T2["UI-10 Trạm"]
```

### Co-op 2 người

```mermaid
flowchart TD
  M["UI-01 Menu chính"] -->|"chủ phòng"| A["UI-02 Tạo thế giới"]
  M -->|"khách"| B["UI-04 Tham gia"]
  A --> T["UI-10 Trạm, hai người đi lại"]
  B --> T
  T -->|"một người E ở Cửa khí"| C["UI-11, chờ đủ 2 Sẵn sàng"]
  C --> O["UI-30 HUD"]
  O -->|"Oxy về 0"| N["UI-34 Ngạt"]
  N -->|"được cứu"| O
  N -->|"hết giờ"| F["UI-35 Chọn 1 món giữ"]
  O -->|"thoát hợp lệ"| V["UI-36 Về tới nơi thoát"]
  N -->|"tự tới vùng thoát"| V
  F --> W["UI-37 Chờ đồng đội"]
  V --> W
  W -->|"cả hai xong"| S["UI-39 Tổng kết"]
  S -->|"Tiếp tục"| T
```

## Còn mở

| Chỗ | Đang làm | Cần |
|---|---|---|
| UI-12 bỏ ô tìm | 7 cột | Thêm lại khi số món vượt 40 |
| Ảnh xem trước Độ sáng | Web tạm dùng tranh đi đêm | Art đưa ảnh khu Xa |
| Nhiều thế giới, xóa thế giới (UI-01) | Mẫu đã duyệt chỉ có một bản lưu, "Thế giới mới" ghi đè | Bản Unity nhiều thế giới cần thêm màn chọn, chưa vẽ |
| Tên thế giới, số người (UI-02) | Demo chỉ chọn nhân vật | Vẽ thêm khi làm co-op |
