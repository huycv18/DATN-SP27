# Spec màn: [Tên màn]

> Trạng thái: Đề xuất | Huy đã duyệt | Đã bàn giao unity
> Mã màn: [M__ trong `ux/luong.md`] - Tên dùng trong code: [`InventoryScreen`]
> Mức: Gọn | Đầy đủ
> Nền tảng và input: [PC chuột bàn phím, tay cầm; Steam Deck nếu có]
> GDD liên quan: [`gdd/<file>.md` mục UI]
> Số lấy từ: `so-hien-hanh.md` ngày [__]
> Người viết: art-ux - Cập nhật: [ngày]

Hướng dẫn từng mục: `../references/3-spec-man-va-hud.md`. Mục nào Gọn chỉ cần dòng đánh dấu (Gọn). Mọi khẳng định gắn nhãn: Đã đo / Có nguồn / Suy ra / Giả định / Chưa biết.

## 1. Mục đích

Người chơi mở màn này để [___].
Nếu màn này khó dùng thì [___].

## 2. Bối cảnh khi tới

- Giai đoạn journey: [Lần mở đầu | Định hướng | Thành thạo đầu | Đào sâu | Phiên thứ N]
- Vừa làm gì trước đó: [___]
- Tới chủ động hay bị đẩy vào: [___]. Trạng thái: [bình tĩnh | căng | vừa thua]

## 3. Vị trí, lối vào, lối ra

Đường dẫn: [Main menu] > [Pause] > [màn này]. Loại: Full screen | Overlay | Modal.

| Lối vào | Kích hoạt | Mang theo dữ liệu gì |
|---|---|---|
| [M__] | [nút, phím, sự kiện game] | [___] |

| Lối ra | Kích hoạt | Đổi gì không lùi được |
|---|---|---|
| [M__] | [Esc, B, nút Xong] | [không có / ghi save] |

(Đầy đủ) Đoạn mô tả luồng qua màn: [3-5 câu].

## 4. Bố cục

### 4.1 Thứ bậc thông tin

1. [Thấy đầu tiên, vì sao]
2. [Thứ hai]
3. [Để sau tab, cuộn hay nút]

### 4.2 Wireframe

Khung 16:9 tham chiếu 1920x1080. File wireframe: [`ux/wireframe/<man>.svg`], vẽ theo `../references/4-wireframe.md`.

```
+------------------------------------------------------------+
| A1 Tiêu đề                                   A2 [X] Đóng    |
+-------------------+----------------------------------------+
| B1 {Danh sách}    | C1 {Chi tiết mục đang chọn}            |
|  > mục đang focus |                                        |
|    mục           ...                                       |
+-------------------+----------------------------------------+
| D1 Gợi ý phím: [Esc] Quay lại  [Enter] Chọn                 |
+------------------------------------------------------------+
```

Màn rộng hơn 16:9: [neo vào đâu, phần dư làm gì]. Focus khi mở: [mã phần tử], kể cả lúc rỗng.

### 4.3 Component

| Mã | Component | Vùng | Nội dung | Tương tác | Dùng lại component có sẵn |
|---|---|---|---|---|---|
| A1 | Tiêu đề | A | [___] | Không | [tên / mới] |
| B1 | Danh sách | B | [___] | Có | [___] |

Mã bất biến: bỏ phần tử thì nghỉ mã, phần tử mới thêm cuối.

## 5. Trạng thái

| Trạng thái | Khi nào | Nhìn thấy gì (chữ, icon, không chỉ màu) | Hành vi đổi gì | Đường thoát |
|---|---|---|---|---|
| Mặc định | Mở bình thường | - | - | - |
| Empty | [chưa có dữ liệu] | [microcopy] | [focus về đâu] | [___] |
| Đang tải | [___] | [___] | [input nào bị khóa] | [___] |
| Lỗi | [___] | [microcopy nói chuyện gì xảy ra, làm gì tiếp] | [___] | [___] |
| Khóa, lần đầu | [___] | [___] | [___] | [___] |

## 6. Tương tác

(Gọn) Gạch đầu dòng: hành động, phím, kết quả.

(Đầy đủ) Bảng input parity:

| Hành động | Chuột | Bàn phím | Tay cầm | Phản hồi (hình, tiếng) | Kết quả |
|---|---|---|---|---|---|
| Chọn mục | Click | Enter / Space | South (A) | [___] | [___] |
| Quay lại | - | Esc | East (B) | [___] | [M__] |
| Đổi tab | Click tab | Q / E | LB / RB | [___] | [___] |

- Thứ tự focus: [theo thứ tự đọc từng vùng]. Modal giữ focus bên trong: [có/không].
- Hover và focus khác nhau thế nào: [___]. Chuột phải, cuộn: [___].
- Rút tay cầm khi màn đang mở: [___].

## 7. Dữ liệu và event

| Mã | Field hiển thị (GDD mục) | Event cập nhật (GDD mục) | UI đề xuất, GDD chưa có | Định dạng | Khi thiếu dữ liệu |
|---|---|---|---|---|---|
| B1 | [___] | [___] | [___] | [___] | [___] |

| Hành động người chơi | Event bắn ra | Payload | Hệ thống nhận | Ghi save, economy? |
|---|---|---|---|---|
| [___] | [___] | [___] | [___] | [có/không] |

Màn không ghi thẳng vào state của hệ thống nào; mọi thay đổi đi qua event.

## 8. Chuyển cảnh

| Chuyển | Kích hoạt | Kiểu | Thời lượng | Giảm chuyển động |
|---|---|---|---|---|
| Vào | [___] | [mờ dần, trượt] | [Giả định ms] | [hiện ngay] |
| Ra | [___] | [___] | [___] | [___] |

## 9. Accessibility và localization

- Contrast chữ trên nền: [mức đã chốt ở `8-accessibility.md`]
- Thông tin không chỉ bằng màu: [mã phần tử và cách bổ sung]
- Cỡ chữ nhỏ nhất ở 1080p: [___]; phóng chữ tới [___] không vỡ
- Chữ dài nhất và giới hạn ký tự: [mã, số ký tự, tràn thì xuống dòng / co / cuộn]

## 10. Tiêu chí nghiệm thu

- [ ] Given [trigger], When [___], Then màn hiện khung đầu trong [Giả định ms]
- [ ] Given màn đang mở, When nhấn Esc hoặc East, Then về [M__]
- [ ] Given [không có dữ liệu], When mở màn, Then hiện empty state với chữ "[___]" và focus ở [mã]
- [ ] Given chỉ dùng tay cầm, When điều hướng, Then tới được mọi phần tử tương tác và focus luôn nhìn thấy
- [ ] Given [mục đích chính], When [___], Then [___]
- [ ] Hiển thị đúng ở 16:9, 16:10, 21:9, không chồng, không cắt chữ

## 11. Câu hỏi mở

| Câu hỏi | Ai trả lời | Phương án nghiêng về |
|---|---|---|
| [___] | [Huy / designer / unity] | [___] |

## Bàn giao unity

- Asset cần: [mã: icon, khung, font, âm thanh, animation]
- Tuning knobs: [tham số, khoảng, mặc định]
- Field, event còn thiếu trong GDD: [danh sách, đã báo designer ngày __]
