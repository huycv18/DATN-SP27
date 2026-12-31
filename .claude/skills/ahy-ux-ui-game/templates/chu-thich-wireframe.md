# Chú thích wireframe: <màn>

<!-- Đặt cạnh projects/<slug>/ux/wireframe/<man>.svg, cùng tên, đuôi .md.
     Cách làm: references/4-wireframe.md. Mỗi số badge trong SVG có đúng một dòng ở bảng 1.
     Mã phần tử bất biến: chữ in hoa theo vùng + số + biến thể chữ thường (A1, D7, K4b).
     Phần tử bỏ đi thì mã đó nghỉ hẳn, không dùng lại; phần tử mới thêm ở cuối. -->

![<màn>](<man>.svg)

| Mục | Giá trị |
|---|---|
| Phiên bản | v1 |
| Ngày | |
| Anchor | `../anchor/<man>/ANATOMY.md` |
| Trạng thái vẽ | mặc định / căng (ghi trạng thái nào) |
| Kết quả `validate_wireframe.py` | PASS / FAIL (dán dòng đầu) |

## 1. Bảng chú thích

| Số badge | Mã | Phần tử | Vị trí | Hiện khi | Hành vi | Trạng thái | Ghi chú |
|---|---|---|---|---|---|---|---|
| 1 | A1 | | góc trên trái | luôn | | mặc định, focus, disabled | |
| 2 | | | | | | | |

Cột:
- **Hành vi**: viết kiểm được, dạng "khi ... thì ..., trong ... ms". Không viết "nhanh", "mượt".
- **Trạng thái**: liệt kê trạng thái phần tử có. Chi tiết từng trạng thái ở bảng 2.
- **Ghi chú**: lý do UX một dòng, số liên quan kèm nhãn (Đã đo / Có nguồn / Suy ra / Giả định / Chưa biết). Số chưa chốt ghi `[CHỜ CHỐT]` và trỏ tới `de-xuat/`.

## 2. Trạng thái (phần tử tương tác)

Không truyền trạng thái chỉ bằng màu. Không áp dụng thì ghi "không có".

| Mã | Mặc định | Hover / focus | Nhấn | Đã chọn | Disabled / khóa | Đang tải | Rỗng | Lỗi |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | |

## 3. Input

| Hành động | Chuột | Bàn phím | Tay cầm |
|---|---|---|---|
| | | | |

Focus mặc định khi mở màn: ___ . Luật điều hướng và focus: `6-so-nen-tang-pc.md`. Bảng phím và rebind: `7-input-va-rebind.md`.

## 4. Câu hỏi mở

| # | Câu hỏi | Ai trả lời | Hạn |
|---|---|---|---|
| | | | |
