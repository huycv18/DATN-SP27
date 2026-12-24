# ART-43: trang bị mặc trên người, bậc 0 và 1

Ngày 2026-12-24. Ảnh AI, concept, GDM duyệt 2026-12-24. Lead chọn vòi Thruster bậc 0 ngày 2026-12-24 (ART-50). Đủ bốn tờ 1920x1080.

**ART-64, 2026-12-24: đổi sang đồ ngoài mới, chưa duyệt.** Bốn tờ đã dựng lại từ `../nhan-vat/chinh/gen/`, không sinh ảnh. Mục này thắng khi khác các mục dưới.

- Ba lô bậc 0 của Việt nhỏ hơn bản cũ nhiều, nên bình đôi và vòi lớn thu còn khoảng 0,8. Niamh cũng vậy. Giáp, túi lắp lại theo thân mới.
- Vòi bậc 0 liền đáy ba lô, không còn là lớp riêng. `khong-voi0` chỉ tắt luồng phụt. `manh/voi-b0-lien` là vòi này cắt rời, dùng khi đeo bình mà chưa có vòi lớn. `manh/voi-b0` là vòi đồ cũ, giữ vì `../nhan-vat/voi.py` còn đọc.
- Màu slot trên mảnh lấy trung vị từ hình mới: Việt (253, 133, 40), Niamh (212, 96, 155).
- `kiem.py` thôi so với tờ turnaround cũ, thay bằng kiểm bốn góc cùng chiều cao, cùng đường chân.
- Bảng số ở mục "Đã kiểm" bên dưới là của đồ cũ, chạy lại `kiem.py viet` và `kiem.py niamh` để có số mới.

| File | Lượt sinh | Trạng thái |
|---|---|---|
| `to-manh-roi.png` | 1/4 | GDM duyệt |
| `viet-bac-0-1.png` | 0/4, lắp bằng code | GDM duyệt |
| `niamh-bac-0-1.png` | 0/4, lắp bằng code | GDM duyệt |
| `to-kiem-lap.png` | 0/4, lắp bằng code | GDM duyệt |

## Tám mảnh

| Trục | Bậc 0 | Bậc 1 |
|---|---|---|
| Bình Oxy | `ba-lo-b0`, cắt từ hình đã duyệt | `binh-b1-sau`, `binh-b1-nghieng`: bình đôi, hai nắp van, hai đai |
| Suit | Không có mảnh, là bộ đồ vải đã duyệt | `giap-vai-b1`, `giap-nguc-b1`, `giap-dui-b1`: thép xám, không đổi màu slot |
| Thruster | `voi-b0`, `phut-b0`: có ngay từ cấp 0, Lead chọn | `voi-b1`, `phut-b1` |
| Cargo | `tui-b0`, cắt từ hình đã duyệt | `tui-b1`: thân xám vải, dây và khóa navy, buộc sau hông phải |

Mảnh là PNG nền trong ở `manh/`, một bộ dùng chung cho hai người. Màu nhấn đổi theo slot bằng `doi_slot()`.

## Vòi bậc 0 là lớp riêng

Màu thép tối theo `VOI_DAM` trong `tach_manh.py`, để tách khỏi ba lô và hông trắng (GDM, ART-50). Vòi là lớp riêng, gắn sát đáy ba lô, lửa ngắn và dừng ở phần trên hông. Đeo cùng bình đôi thì vòi nằm trên mặt dưới của bình. Chạy `python ghep_to.py viet khong-voi0` (hoặc `niamh`, `kiem`) thì ra tờ có đuôi `-khong-voi0`, không đè tờ hiện tại. Ô vòi ở `to-manh-roi.png` vẫn còn, bỏ thì sửa tay trong `to_manh()`.

## Mảnh bậc 1 làm gì với hình đã duyệt

- Bình thay ba lô: xóa phần ba lô thấy được, giữ đèn và ăng ten. Góc nghiêng vẽ nối cần ăng ten xuống sau bình.
- Túi lớn thay túi đùi: xóa túi và dây cũ, lấp vải đùi, vẽ lại một đoạn viền đùi.
- Túi bậc 0 đeo cùng giáp: tấm đùi bên phải dịch vào trong 13 đến 22 px để không khuất sau túi (góc trước và 3/4).
- Vòi lớn đeo cùng ba lô bậc 0: nhấc lên 14 đến 18 px cho sát đáy ba lô.

## Đã kiểm bằng `kiem.py`

- Bậc 0, tắt vòi, so với `../nhan-vat/ref/turnaround-*-chua-voi.png` (tờ đã duyệt, trước khi gắn vòi): 9 điểm ảnh mép lệch quá 2 trên 255, tính cả tám hình.
- Mặt và ký hiệu của cả hai người không đổi ở cả 16 tổ hợp mảnh, góc trước và 3/4.
- Diện tích còn thấy của mỗi mảnh khi đeo đủ bốn, so với đeo riêng. Ô ghi 100% là không bị che:

| Người, góc | Bình Oxy | Suit | Thruster | Cargo |
|---|---|---|---|---|
| Việt, trước | 100% | 97% | 100% | 100% |
| Việt, 3/4 | 100% | 100% | 92% | 100% |
| Việt, nghiêng | 100% | 100% | 100% | 100% |
| Việt, sau | 100% | 74% | 100% | 77% |
| Niamh, trước | 93% | 100% | 100% | 100% |
| Niamh, 3/4 | 100% | 100% | 83% | 100% |
| Niamh, nghiêng | 100% | 100% | 100% | 100% |
| Niamh, sau | 100% | 51% | 100% | 76% |

- Số điểm ảnh khác bậc 0 ở cỡ thật trong game, từng mảnh đeo riêng:

| Người, góc | Bình Oxy | Suit | Thruster | Cargo |
|---|---|---|---|---|
| Việt 108 px, trước | 257 | 520 | 143 | 178 |
| Việt 108 px, 3/4 | 291 | 529 | 502 | 173 |
| Việt 108 px, nghiêng | 521 | 281 | 626 | 190 |
| Việt 108 px, sau | 913 | 240 | 557 | 150 |
| Niamh 86 px, trước | 89 | 180 | 73 | 115 |
| Niamh 86 px, 3/4 | 109 | 142 | 153 | 120 |
| Niamh 86 px, nghiêng | 129 | 69 | 226 | 87 |
| Niamh 86 px, sau | 247 | 58 | 210 | 70 |

Niamh cao 86 px vì GDD ghi cao 0,80 u, bằng 0,8 lần Việt.

## Lỗi và điểm yếu còn lại

- Góc sau: bình che giáp vai (Art Lead chấp nhận với Việt). Niamh bị nhiều hơn, còn thấy một nửa, vì vai hẹp hơn bình.
- Góc sau: vòi lớn che gần một phần tư túi.
- Tô đen: giáp bậc 1 gần như không đổi dáng, nhận ra nhờ màu. GDM đã chấp nhận (2026-12-24).
- Tô đen: túi bậc 1 chỉ rõ ở góc sau.
- Góc trước: vòi khuất sau hông. Bậc 1 nhận ra nhờ luồng phụt hai bên chân, bậc 0 không thấy.
- Giáp dùng một hình cho mọi góc, chỉ co, lật và xoay, chưa vẽ riêng phối cảnh.
- Mảnh bậc 0 cắt từ tờ 455 px nên nhỏ, chỉ đủ xem concept.

## Chạy lại

`tach_manh.py` tách `gen/manh-a-1.png` thành mảnh. `python ghep_to.py manh|viet|niamh|kiem` ghép tờ. `python kiem.py viet|niamh` kiểm. Chỗ gắn và vùng che nằm ở `cho_gan.py`, thứ tự lớp ở `lap.py`. Sinh ảnh bằng `C/_gen/gen_concept.py`, cần đặt biến `CODEX_EXE` vì app Codex bản mới không còn nằm trong `LOCALAPPDATA`. Prompt ở `prompt/`, ảnh tham chiếu ở `ref/`.
