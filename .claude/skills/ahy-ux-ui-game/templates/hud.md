# Spec HUD: [Tên game]

> Trạng thái: Đề xuất | Huy đã duyệt | Đã bàn giao unity
> Một file cho cả game, ghi ở `projects/<slug>/ux/spec/hud.md`
> Nền tảng và input: [PC chuột bàn phím, tay cầm; 16:9, 21:9; Steam Deck nếu có]
> GDD liên quan: [mọi GDD hệ thống có thông tin lên HUD]
> Số lấy từ: `so-hien-hanh.md` ngày [__]
> Người viết: art-ux - Cập nhật: [ngày]

Hướng dẫn: mục HUD ở `../references/3-spec-man-va-hud.md`. Làm theo thứ tự: triết lý, kiểm kê, rồi mới tới vùng. Menu, pause, inventory dùng `spec-man.md`. Mọi khẳng định gắn nhãn: Đã đo / Có nguồn / Suy ra / Giả định / Chưa biết.

## 1. Triết lý HUD

- Quan hệ của game với thông tin trên màn: [một câu, ví dụ "thế giới là giao diện, phải nhìn đi chỗ khác để sống sót là HUD đã hỏng"]
- Mặc định khi lưỡng lự: Ẩn | Hiện | Theo ngữ cảnh
- Luật cần thiết: một phần tử HUD được giữ khi [___].

## 2. Kiểm kê thông tin

GDD hệ thống: N = [__]. GDD có mục UI: [__]/N. GDD không có mục UI, đã hỏi designer: [danh sách].

| Thông tin | Hệ thống (GDD) | Luôn hiện | Theo ngữ cảnh | Khi gọi | Ẩn (thế giới, âm thanh) | Lý do |
|---|---|---|---|---|---|---|
| [Máu] | [`gdd/combat.md`] | [x] | | | | [___] |
| [Mục tiêu] | [___] | | [x] | | | [___] |

Mâu thuẫn với triết lý (nếu có): [___].

## 3. Vùng màn

Khung tham chiếu 16:9, 1920x1080. Vùng giữa 40% mỗi chiều để trống.

```
+--------------------------------------------------------------+
| TL [A] máu, tài nguyên     TC [B] mục tiêu      TR [C] đạn    |
|                                                              |
|                 +--------------------------+                 |
|                 |   GIỮA [D] tâm ngắm,     |                 |
|                 |   prompt tương tác       |                 |
|                 +--------------------------+                 |
|                                                              |
| BL [E] minimap        BC [F] phụ đề, gợi ý     BR [G] thông báo |
+--------------------------------------------------------------+
```

| Vùng | Vị trí | Phần tử | Tối đa cùng lúc | Neo khi 21:9, 32:9 | Neo khi 16:10, Steam Deck |
|---|---|---|---|---|---|
| A | Trên trái | [___] | [__] | [mép màn / mép vùng 16:9] | [___] |

Safe area và luật neo: `../references/6-so-nen-tang-pc.md`.

## 4. Phần tử

| Mã | Phần tử | Vùng | Luôn hiện | Kích hoạt hiện | Field / event (GDD mục) | Cỡ tối thiểu ở 1080p | Thay cho màu |
|---|---|---|---|---|---|---|---|
| A1 | [Thanh máu] | A | [Có] | [-] | [___] | [___] | [số, icon, nhấp nháy] |

Mỗi phần tử một khối:

**A1 [Tên]**
- Hình dạng: [thanh, số, icon, bản đồ]; hướng đầy
- Cập nhật: [theo event nào; nội suy bao lâu; nháy khi đổi lớn]
- Mức khẩn: [Thường / Chú ý / Nguy / Hết], dấu hiệu từng mức không chỉ bằng màu
- Tương tác: [chỉ hiển thị / có]
- Người chơi chỉnh: [ẩn, độ mờ, cỡ, dời chỗ]

## 5. Khi nào hiện, khi nào ẩn

| Ngữ cảnh | Hiện | Ẩn | Đổi dạng | Chuyển vào |
|---|---|---|---|---|
| Nhịp thường, khám phá | [___] | [___] | [___] | [mờ dần, Giả định ms] |
| Hành động chính | [___] | [___] | [___] | [bật ngay] |
| Hội thoại, cutscene | [phụ đề] | [mọi phần tử gameplay] | - | [___] |
| Menu, pause mở | - | [tất cả] | - | [___] |
| Chết, thua | [màn thua, spec riêng] | [tất cả] | - | [___] |
| Loading | [chỉ báo tải] | [tất cả] | - | [___] |
| Tutorial | [như ngữ cảnh đang có + prompt] | - | [___] | [___] |

## 6. Mức ưu tiên

| Mã | Mức | Lý do | Kênh thay thế khi ẩn |
|---|---|---|---|
| [___] | Giữ chắc / Nên giữ / Có thể ẩn / Luôn ẩn khi hết hiệu lực | [___] | [âm thanh, tín hiệu thế giới, không có] |

Đây là thứ tự bỏ phần tử khi vượt ngân sách.

## 7. Thông báo

| Loại | Hệ thống | Vùng | Thời lượng | Tối đa cùng lúc | Ưu tiên | Xếp hàng | Tắt được |
|---|---|---|---|---|---|---|---|
| [Nhặt đồ] | [___] | G | [Giả định ms] | [__] | Thấp | [FIFO, gộp nếu cùng loại trong khoảng ngắn] | Không |
| [Cảnh báo nguy] | [___] | [___] | Tới khi hết nguy | 1 | Cao nhất | Không bao giờ xếp hàng | Không |

Luật hàng đợi:
1. Đang hành động chính thì giữ loại [___], thả ra khi [___].
2. Cùng loại tới gần nhau thì gộp thành một ("x3").
3. Loại [___] luôn hiện ngay, không gộp, không chờ.

## 8. Ngân sách chiếm màn

| Dòng | Giới hạn | Nhãn | Đo được | Đạt |
|---|---|---|---|---|
| Phần tử hiện cùng lúc | [8] | Giả định | [__] | [ ] |
| Diện tích, nhịp thường | [12%] | Giả định | [__] | [ ] |
| Diện tích, hành động chính | [22%] | Giả định | [__] | [ ] |
| Diện tích trong vùng giữa 40% | [5%] | Giả định | [__] | [ ] |

Thêm phần tử mới phải ghi: dòng nào bị ảnh hưởng, tổng mới, phần tử nào lùi lại.

## 9. Tùy chọn người chơi

| Tùy chọn | Khoảng | Mặc định | Ở tab settings |
|---|---|---|---|
| Cỡ HUD | [___] | [100%] | Gameplay |
| Độ mờ HUD | [___] | [___] | Gameplay |
| Bật tắt từng phần tử | [mã] | [___] | Gameplay |
| Cỡ phụ đề, nền phụ đề | [___] | [___] | Accessibility |

## 10. Tiêu chí nghiệm thu

- [ ] Mọi phần tử nằm trong safe area ở 16:9, 16:10, 21:9[, Steam Deck]
- [ ] Không hai phần tử nào chồng nhau ở bất kỳ ngữ cảnh nào ở mục 5
- [ ] Given ngữ cảnh [___], Then chỉ các phần tử ghi ở mục 5 hiện ra
- [ ] Diện tích HUD dưới giới hạn mục 8 ở cả hai ngữ cảnh, đo trên ảnh chụp 1080p
- [ ] Given hai thông báo tới cùng lúc, Then xử lý đúng luật hàng đợi mục 7
- [ ] Mức khẩn của [A1] nhận ra được khi bật chế độ mù màu hoặc ảnh xám

## 11. Câu hỏi mở

| Câu hỏi | Ai trả lời | Phương án nghiêng về |
|---|---|---|
| [___] | [Huy / designer / unity] | [___] |
