# UX từng màn theo Concept Art v2

gd-ux viết 2026-12-24 theo `briefs/dot25-ux-ui-theo-concept-art.md`. Bố cục và thứ tự đọc ở đây là PROPOSED, thay `ux-ui.md` 2.14 khi U1 chốt. Luật, chữ và phím vẫn theo `ux-ui.md`. Màu, phông, khung do Art Lead quyết.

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
| Minimap vuông | 1584-1824 | 54-294 | Luôn |
| Mục tiêu một dòng | 1344-1824 | 310-350 | 6 giây khi đổi hoặc nhặt đúng đồ, sau đó còn biểu tượng cờ 40 px |
| Tên khu | 720-1200 | 54-102 | 2 giây khi qua ranh |
| Thông báo nhặt, tối đa 3 dòng | 1500-1824 | 720-880 | 2 giây |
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
| Ô đang cầm | 112 x 112, nhô lên 8 px |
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
| Số chính | 1184-1500 | 176-240 | "Còn 12 kg" cỡ 56 |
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
| Tally | 1150-1330 | 40-88 |
| Nút J Sổ tay, Tab Kho, M Bản đồ, Esc | 1350-1862 | 40-88 |
| Thẻ mục tiêu: một câu, tối đa 3 dòng vật liệu | 1344-1862 | 112-352 |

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
| Vùng | Tên tiếng Anh, dưới là câu tả tiếng Việt (Lead 2026-12-24) | Đã vào |
| Hẻm, ngách, cụm mốc | Chỉ tên. Câu tả khi trỏ | Đã biết |
| Sương | Lớp mây giấy đục, có gạch nét, mép mềm | Chưa tới |

Không vẽ tài nguyên, sinh vật, đường đi, ước lượng Oxy (D-EXP-49).

| Trạng thái | Đổi hình |
|---|---|
| Thường | Như trên |
| Trỏ, focus lên địa danh | Vòng viền và thẻ tên kèm câu tả |
| Trống (chuyến đầu) | Sương gần kín, chỉ thấy quanh Ember, Ember và mình |
| Lỗi tải tranh | Nền trơn và viền vùng vẽ bằng nét như bản hiện tại |

Chọn, khóa, thiếu đồ không áp dụng.

**Phím và chuột:** M mở, M hoặc Esc đóng. Mũi tên đi qua các địa danh đã biết để đọc. Không đặt đánh dấu (TBD-10). Đang bay thì game vẫn chạy.
