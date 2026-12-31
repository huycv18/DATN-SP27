# 8. Accessibility: chọn mức và kiểm

Dùng khi: kickoff phần UX của một sản phẩm (chọn mức), khi viết spec một màn (ghi yêu cầu theo mức), và khi chấm spec hay build (checklist cuối file).

Kết luận trước: mỗi sản phẩm chọn một trong ba mức Cơ bản, Tiêu chuẩn, Toàn diện. art-ux đề xuất, Huy chốt bằng lời. Game PC mặc định đề xuất **Tiêu chuẩn**; chỉ hạ xuống Cơ bản khi có lý do ghi rõ (prototype, game không có chữ chạy và không có input thời gian thực).

Phạm vi file này: yêu cầu theo mức. Số sàn layout (safe area, ultrawide, Steam Deck, cỡ vùng bấm) nằm ở `6-so-nen-tang-pc.md`. Cơ chế rebind, glyph, đổi thiết bị nằm ở `7-input-va-rebind.md`. Ở đây chỉ nêu "phải có" và link sang.

## 1. Ba mức

| Mức | Gồm | Công sức | Hợp với |
|---|---|---|---|
| Cơ bản | Chữ đọc được ở cỡ mặc định, không dùng màu làm tín hiệu duy nhất, âm lượng tách kênh, không có nguy cơ co giật do nhấp nháy, pause được mọi lúc | Thấp, chủ yếu là ràng buộc thiết kế | Prototype, vertical slice nội bộ |
| Tiêu chuẩn | Cơ bản, cộng: rebind toàn bộ, chỉnh cỡ chữ và UI scale, subtitle có tên người nói và nền, hold đổi sang toggle, thời gian chờ chỉnh được, giảm rung màn và nhấp nháy, tutorial xem lại được | Vừa, có việc code riêng | Mọi bản bán trên Steam |
| Toàn diện | Tiêu chuẩn, cộng: high contrast mode, tùy biến subtitle đầy đủ, caption cho âm thanh quan trọng, chỉ báo hướng âm, mono audio, dời vị trí HUD, chế độ hỗ trợ độ khó | Cao, cần kiến trúc UI hỗ trợ từ đầu | Game nhiều chữ, nhiều âm thanh mang thông tin, hoặc nhắm Xbox / Game Pass |

Bỏ mức "Exemplary" của nguồn (thêm audit bên thứ ba, ngân sách chuyên gia): vượt sức team nhỏ. Cần thứ gì của mức đó thì nâng riêng từng mục ở mục 4.

## 2. Yêu cầu theo nhóm

Ký hiệu: **x** là bắt buộc ở mức đó. Mức cao hơn kế thừa mức thấp hơn.

### Thị giác

| Yêu cầu | Cơ bản | Tiêu chuẩn | Toàn diện | Số sàn, nguồn |
|---|---|---|---|---|
| Chữ mặc định đạt cỡ sàn ở mọi màn (menu, HUD, toast, lỗi, loading có thông tin) | x | x | x | Bảng mục 3 |
| Tương phản chữ và phần tử quan trọng đạt sàn | x | x | x | Bảng mục 3 |
| Màu không phải tín hiệu duy nhất: mỗi tín hiệu màu có thêm icon, hình, chữ hoặc pattern | x | x | x | XAG 102, GAG |
| Chữ đè lên gameplay có nền, viền hoặc bóng để tương phản giữ được trên mọi khung | x | x | x | XAG 102 |
| Chỉnh cỡ chữ tới 200% không mất nội dung, chỉ cuộn một chiều | | x | x | XAG 101 |
| UI scale riêng cho HUD và menu | | x | x | Giới hạn layout ở `6-so-nen-tang-pc.md` |
| Có ít nhất một font sans serif; font cách điệu thì có font thường thay thế | | x | x | XAG 101 |
| Preset mù màu (protanopia, deuteranopia, tritanopia) cho mọi phần tử mã hóa bằng màu | | x | x | XAG 102 |
| High contrast mode, mọi phần tử UI đạt 7:1 | | | x | XAG 102 |
| Người chơi tự chọn màu chữ, màu nền chữ | | | x | XAG 102 |

### Thính giác

| Yêu cầu | Cơ bản | Tiêu chuẩn | Toàn diện | Số sàn, nguồn |
|---|---|---|---|---|
| Âm lượng tách kênh: nhạc, SFX, thoại, UI | x | x | x | GAG |
| Subtitle cho mọi lời thoại, bật được trước khi phát âm thanh đầu tiên | x | x | x | XAG 104 |
| Subtitle ghi tên người nói khi đổi người; màu người nói chỉ là tín hiệu phụ | | x | x | XAG 104 |
| Subtitle có nền đặc chỉnh opacity 0-100%, tối đa 2 dòng, dòng không quá 40 ký tự | | x | x | XAG 104 |
| Subtitle chỉnh cỡ tới 200%, có ảnh xem trước trong màn cài đặt | | x | x | XAG 104 |
| Không có thông tin quan trọng chỉ truyền bằng âm thanh | | x | x | GAG |
| Caption cho âm thanh quan trọng (ví dụ `<tiếng bước chân>`), bật tắt riêng từng loại | | | x | XAG 104 |
| Chỉ báo hướng âm: mũi tên cạnh caption hoặc chỉ báo mép màn | | | x | XAG 104 |
| Mono audio | | | x | GAG |

### Vận động

| Yêu cầu | Cơ bản | Tiêu chuẩn | Toàn diện | Số sàn, nguồn |
|---|---|---|---|---|
| Pause được ở mọi trạng thái gameplay, kể cả cutscene và tutorial | x | x | x | Mẫu Donchitos, quy ước |
| Không thao tác thiết yếu nào bắt bấm hai nút cùng lúc mà không có cách bấm lần lượt | x | x | x | GAG |
| Rebind toàn bộ action cho bàn phím, chuột, tay cầm; cảnh báo trùng; khôi phục mặc định | | x | x | Cơ chế ở `7-input-va-rebind.md` |
| Mọi action dạng hold có tùy chọn toggle | | x | x | GAG |
| Không bắt bấm nhanh liên tục: có tùy chọn giữ nút hoặc bấm một lần thay cho bấm dồn | | x | x | GAG; ngưỡng ở mục 3 |
| Thời gian chờ chỉnh được: QTE, cửa sổ timing, popup tự đóng | | x | x | GAG; ngưỡng ở mục 3 |
| Chỉnh độ nhạy, deadzone, đảo trục X và Y riêng | | x | x | `7-input-va-rebind.md` |
| Dời vị trí từng khối HUD | | | x | GAG |

### Nhận thức

| Yêu cầu | Cơ bản | Tiêu chuẩn | Toàn diện | Số sàn, nguồn |
|---|---|---|---|---|
| Cảnh báo nhạy sáng; không quá 3 lần nháy mỗi giây | x | x | x | WCAG 2.3.1 |
| Tutorial đã tắt thì xem lại được ở mục Help trong menu | | x | x | Mẫu Donchitos, quy ước |
| Mục tiêu hiện tại luôn tra được, hiện đủ chữ chứ không chỉ một marker | | x | x | GAG; ngưỡng ở mục 3 |
| Tắt hoặc giảm rung màn, camera bob, motion blur, animation lặp trong menu | | x | x | GAG (chuyển động nền), mẫu CCGS |
| Chế độ giảm nhấp nháy cho VFX | | x | x | GAG |
| Mô tả rõ từng tùy chọn trong màn cài đặt (On khác Minimal ở chỗ nào) | | x | x | XAG 104 |
| Hỗ trợ độ khó tách tham số (sát thương, tốc độ, thời gian) | | | x | GAG |

## 3. Số sàn có nguồn

Nhãn theo luật studio: **Có nguồn** là đã đọc trang gốc ngày 2026-11-23. **Quy ước** là số lấy từ mẫu của nguồn gom, chưa có tài liệu chính, coi là Giả định cho tới khi playtest.

| Mục | Số | Nguồn | Nhãn |
|---|---|---|---|
| Cỡ chữ PC, 1080p | >= 18 px chiều cao thân chữ (từ đáy phần dưới tới đỉnh phần trên) | [XAG 101](https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/101) | Có nguồn |
| Cỡ chữ PC, 4K | >= 36 px | XAG 101 | Có nguồn |
| Cỡ chữ console và TV, 1080p / 4K | >= 26 px / 52 px | XAG 101 | Có nguồn |
| Chữ trong glyph, icon | Cùng sàn với chữ thường, scale theo chữ tới 200% | XAG 101 | Có nguồn |
| Scale chữ | Tới 200% cỡ sàn, không mất nội dung | XAG 101 | Có nguồn |
| Khối chữ trên 2 dòng | Dòng <= 80 ký tự, giãn dòng >= 1.5, giãn chữ >= 0.12 em, giãn từ >= 0.16 em | XAG 101 | Có nguồn |
| Tương phản chữ thường và phần tử mang thông tin | >= 4.5:1 | [XAG 102](https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/102) | Có nguồn |
| Tương phản chữ lớn (PC: >= 36 px ở 1080p) và phần tử lớn | >= 3:1 | XAG 102 | Có nguồn |
| Tương phản chữ trên phần tử bị khóa, chưa mở | >= 3:1 | XAG 102 | Có nguồn |
| High contrast mode | >= 7:1 mọi phần tử UI | XAG 102 | Có nguồn |
| Đo tương phản trên nền không đặc | Đo với vùng nền tương phản thấp nhất | XAG 102 | Có nguồn |
| Subtitle | Tối đa 2 dòng (3 khi đặc biệt), dòng <= 40 ký tự, nền opacity 0-100% | [XAG 104](https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/104) | Có nguồn |
| Nhấp nháy | <= 3 lần mỗi giây | [WCAG 2.3.1](https://www.w3.org/WAI/WCAG21/Understanding/three-flashes-or-below-threshold.html) | Có nguồn |
| Hệ số cửa sổ timing | 0.5x-3.0x, mặc định 1.0x | Mẫu Donchitos | Quy ước |
| Bấm dồn | Trên 3 lần mỗi giây kéo dài thì phải có cách thay | Mẫu Donchitos | Quy ước |
| Popup có thông tin cần làm | Không tự đóng dưới 5 giây; tốt nhất là chờ người chơi xác nhận | Mẫu Donchitos | Quy ước |
| Tra mục tiêu hiện tại | Trong tối đa 2 lần bấm | Mẫu Donchitos | Quy ước |

Đo cỡ chữ: chụp ảnh ở đúng độ phân giải, đo từ đỉnh ascender tới đáy descender. Mockup HTML đo bằng CSS font-size sẽ lớn hơn chiều cao thân chữ một chút, nên số đạt sát sàn coi là chưa chắc. Cỡ chữ Steam Deck (1280x800) xem `6-so-nen-tang-pc.md`.

Danh sách đầy đủ của Game Accessibility Guidelines (GAG): https://gameaccessibilityguidelines.com/full-list/

## 4. Chọn mức và ghi vào đâu

1. art-ux trả lời 4 câu, mỗi câu một dòng:
   - Rào cản lớn nhất của thể loại là gì: chữ nhiều (thị giác), phản xạ và hold (vận động), âm thanh mang thông tin (thính giác), nhiều hệ thống cùng lúc (nhận thức)?
   - Kênh phát hành: Steam, Steam Deck Verified, Xbox?
   - Sức team: mục nào của mức cao hơn cần kiến trúc UI ngay từ đầu (UI scale, dời HUD, high contrast)? Làm sau thì tốn gấp nhiều lần.
   - Hạ một mức thì mất nhóm người chơi nào, nói cụ thể.
2. Ghi đề xuất vào `projects/<slug>/de-xuat/accessibility.md`: mức đề xuất, lý do 3-5 câu, mục nâng riêng (vượt mức), mục bỏ có chủ ý (dưới mức) kèm rủi ro.
3. Huy chốt bằng lời. CPO ghi vào `projects/<slug>/so-hien-hanh.md`, dòng `Accessibility: <mức>` kèm ngày và danh sách mục nâng hoặc bỏ. Chưa chốt thì mọi spec ghi "mức: chưa chốt" và review chấm chiều này là CHƯA ĐÁNH GIÁ (`9-review.md`).

## 5. Ghi vào spec màn

Mỗi spec (`3-spec-man-va-hud.md`) có một khối accessibility. Mức đọc từ `so-hien-hanh.md`, không chép từ tin nhắn.

```
## Accessibility
Mức: Tiêu chuẩn (so-hien-hanh.md, chốt YYYY-MM-DD)
Mục nâng riêng áp dụng cho màn này: ...
Chữ nhỏ nhất trên màn: <px> ở 1920x1080, phần tử: ...
Cặp màu tương phản thấp nhất: <tỉ lệ>, ở đâu
Hành vi khi chữ 200% và UI scale lớn nhất: ...
Thứ tự focus (bàn phím, tay cầm): xem bảng input
```

Thêm hai bảng khi màn có các thứ này:

| Phần tử | Tín hiệu màu | Nghĩa | Tín hiệu thứ hai (icon, hình, chữ) |
|---|---|---|---|

| Âm thanh | Báo gì | Thay thế nhìn thấy được | Cần caption |
|---|---|---|---|

Mục bỏ có chủ ý ghi một dòng "Không làm: ..., vì ..., rủi ro ..." ở cuối khối.

## 6. Checklist kiểm

Kiểm trên build hoặc mockup ở viewport mục tiêu (1920x1080, cộng ultrawide và 1280x800 nếu trong phạm vi). Máy chấm đạt chưa đủ, phải soi mắt.

| # | Kiểm | Cách | Mức |
|---|---|---|---|
| 1 | Chữ nhỏ nhất của từng màn đạt sàn | Chụp màn, đo chiều cao thân chữ | Cơ bản |
| 2 | Mọi cặp chữ và nền đạt 4.5:1 hoặc 3:1 | Colour Contrast Analyser, đo trên vùng nền tệ nhất | Cơ bản |
| 3 | Bỏ màu vẫn hiểu | Chuyển ảnh màn sang thang xám, rồi chạy Color Oracle hoặc Coblis 3 kiểu mù màu | Cơ bản |
| 4 | Pause được ở mọi trạng thái | Thử pause trong cutscene, tutorial, popup, loading | Cơ bản |
| 5 | Không cảnh nào quá 3 lần nháy mỗi giây | Quay video VFX mạnh nhất, đếm khung | Cơ bản |
| 6 | Chữ 200% và UI scale lớn nhất không vỡ layout | Mở từng màn ở mức lớn nhất | Tiêu chuẩn |
| 7 | Rebind hết action sang phím khác rồi chơi qua tutorial | Theo `7-input-va-rebind.md` | Tiêu chuẩn |
| 8 | Bật toggle cho mọi hold, chơi hết đoạn có hold | Không đoạn nào còn bắt giữ nút | Tiêu chuẩn |
| 9 | Subtitle: đủ lời, có tên người nói, nền, tối đa 2 dòng | So với script thoại | Tiêu chuẩn |
| 10 | Tắt âm thanh vẫn chơi được | Chơi 10 phút không tiếng | Tiêu chuẩn |
| 11 | Tutorial đã tắt mở lại được; mục tiêu tra được | Thử từ pause menu | Tiêu chuẩn |
| 12 | Tắt rung màn thì hết rung | Chơi đoạn có rung mạnh nhất | Tiêu chuẩn |
| 13 | High contrast mode đạt 7:1 | Đo như mục 2 | Toàn diện |
| 14 | Caption âm thanh và chỉ báo hướng đúng phía | Phát âm ở trái, phải, sau | Toàn diện |

Kết quả ghi theo khuôn `9-review.md`, mỗi dòng kèm nhãn Đã đo (số đo, ảnh, ngày) hoặc Chưa đo.
