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
| Gợi ý phím | Phím vẽ ngay trong nút. Không có dòng nhắc phím riêng ở đáy màn |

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

## U1.3 Trạm Station Ember (UI-10)

**Vào để:** thấy trạm đang hỏng gì và đi vào khoang cần làm tiếp.

**Đọc:** 1 khoang có dấu mục tiêu trên tranh, 2 thẻ mục tiêu, 3 ngày và Tally. **Bỏ được:** lưới chín thẻ, câu mô tả dưới từng khoang, chữ "Hoạt động", ô Trung tâm, nhãn "Chương 1", dòng phím ở đáy.

Tranh: `tram/04-cat-mai-v3.png` phủ 1:1 cả màn, **bản không nhãn**. Khoang đã sửa thì đắp mảng cùng chỗ cắt từ `tram/05-cat-mai-da-sua.png` (hai tờ lệch 0,00 u).

| Phần | x | y |
|---|---|---|
| "Station Ember", "Ngày 1, Sáng" | 58-520 | 32-96 |
| Tally | 900-1090 | 40-88 |
| Nút J Sổ tay, Tab Kho, M Bản đồ, Esc Menu | 1110-1862 | 40-88 |
| Thẻ mục tiêu: một câu tối đa 2 dòng, tối đa 3 dòng vật liệu | 1344-1862 | 112-352 |

| Khoang | Khung ước lượng x | y | Mũi tên trái, phải, lên, xuống |
|---|---|---|---|
| KH01 Buồng ngủ đông | 198-498 | 258-540 | -, KH02, KH05, KH13 |
| KH05 Xưởng | 390-690 | 114-360 | KH01, KH02, -, KH01 |
| KH02 Cửa khí | 864-1110 | 154-396 | KH05, KH03, -, KH06 |
| KH03 Kho | 1020-1258 | 262-510 | KH02, KH07, KH02, KH06 |
| KH07 Cảng | 1218-1878 | 372-756 | KH03, -, KH03, KH06 |
| KH06 Liên lạc, Shop | 1020-1302 | 594-840 | KH04, KH07, KH03, KH04 |
| KH04 Khoang neo | 806-1110 | 696-960 | KH13, KH06, KH02, - |
| KH13 Động cơ chính | 234-658 | 666-1020 | -, KH04, KH01, - |

Khung chữ nhật chỉ để chỉ chỗ, vùng bấm thật đi theo viền tường trên tranh (Art xuất mask hoặc đa giác). Trung tâm không bấm.

| Trạng thái khoang | Trên tranh | Chữ |
|---|---|---|
| Chạy | Sáng đèn ấm | Không |
| Hỏng | Tối, huy hiệu cờ lê 48 px | Không, trỏ vào mới hiện |
| Đủ vật liệu để sửa | Huy hiệu cờ lê đổi thành dấu ✓ tròn | "Sửa được" |
| Khóa (chưa cứu người) | Huy hiệu ổ khóa | Lý do khi trỏ vào |
| Mục tiêu | Mũi tên ▼ 56 px nhún trên khoang, viền tường sáng nét đứt | Tên khoang luôn hiện |
| Trỏ, focus | Viền tường 4 px liền, khoang sáng hơn, thẻ tên bật lên | Tên và một dòng: mở được gì hoặc thiếu gì |
| Lỗi lưu | Dải chữ dưới tiêu đề x 58-700, y 104-148 | "Chưa lưu được" |

Trạng thái trống và chọn không có: bấm là vào ngay.

**Phím và chuột:** mở màn focus ở khoang mục tiêu. Mũi tên theo bảng, Enter hoặc bấm để vào. Tab Kho, J Sổ tay, M bản đồ, Esc menu. Đóng màn khoang thì focus về đúng khoang đó.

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
| Menu còn lại: icon và số | 96-260 | 150-480 |
| Giờ còn lại | 840-1080 | 54-110 |
| Tally phiên | 1620-1824 | 54-110 |
| Một dòng gợi ý | 560-1360 | 970-1026 |
| Đơn, dịch vụ | Trên tàu | Đơn trái, dịch vụ phải, kiên nhẫn dưới đơn |
| Chất thải, nhiệt | Cạnh máy | Thanh dọc, chữ từ ngưỡng (chất thải 70%) |
| Đang cầm | Trên đầu người | Icon 56 |
| Thẻ tại chỗ (UI-46) | Cạnh thiết bị, rộng 280 | Tên việc, thanh, "Giữ E" |

Kiên nhẫn ba mức: vạch đặc, vạch sọc, nhấp nháy kèm tam giác. Máy kẹt: biểu tượng tam giác lớn trên máy và lý do một dòng. Dock ngoài khung: thẻ nhỏ ở mép cùng phía.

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

## U2.16 Màn mở đầu (UI-01), căn trái

GDM đã đổi sang căn trái. Nội dung theo `demo-d4.md` mục 1.

| Phần | x | y |
|---|---|---|
| Logo | 96-736 | 90-400 |
| Câu giới thiệu | 96-736 | 420-460 |
| Nút, rộng 420, cao 72 | 96-516 | 500-760 |
| Bảng phím | 96-736 | 800-1026 |
| Tranh nền | 760-1920 | 0-1080 |

Focus: "Chơi tiếp", chưa có bản lưu thì "Thế giới mới". Esc không làm gì.

## U2.17 Tạm dừng (UI-50), cài đặt (UI-51)

**Tạm dừng.** Vào để quay lại chơi hoặc rời đi. Cột trái x 96-516, y 260-760, cảnh sau tối 60%: Tiếp tục (chính, focus), Sổ tay, Cài đặt, Về màn mở đầu. Esc đóng.

**Cài đặt.** Vào để chỉnh cho dễ nhìn. K2: mỗi dòng tên bên trái, giá trị bên phải có hai mũi tên. Trái phải đổi giá trị, thấy ngay. Chỉ hiện mục đã chạy được. Esc đóng.

## U2.18 Xác nhận (UI-54) và ngủ (UI-44), K2 thu gọn x 640-1280, y 340-740

**Xác nhận.** Câu hỏi cỡ 30, tối đa hai dòng hệ quả có số. Quay lại bên trái, nhận focus, là nút chính. Nút làm việc đó bên phải, viền cảnh báo, ghi đúng việc ("Ghi đè", "Thả"). Esc là Quay lại.

**Ngủ.** "Ngày {n}" sang "Ngày {n+1}" cỡ 56, một dòng nhắc pha chưa dùng. Đang lưu thì nút tắt kèm "Đang lưu". Focus: Ngủ.

## Còn mở

| Chỗ | Đang làm | Cần |
|---|---|---|
| UI-12 bỏ ô tìm | 7 cột | Thêm lại khi số món vượt 40 |
