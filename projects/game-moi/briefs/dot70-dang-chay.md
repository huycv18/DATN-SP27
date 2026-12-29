# Đợt 70: dáng chạy của bốn nhân vật (GD-168)

Slug: `game-moi`. Người giao: GDM, 2026-12-29. Nhánh: main. Sau bản 146, không chen vào boss và phần mở đầu.

Lead gửi bài về 7 bước làm chu kỳ chạy 3D, bảo đọc để có thêm insight. Tóm tắt và đối chiếu: `docs/knowledge/indie/dong-tac-3d-7-buoc.md`.

## Đo trên mã đang chạy (`dong-tac.mjs`, mô phỏng 60 khung mỗi giây)

| Chạy trong trạm, 2,3 u/s | Việt | Niamh | Jonas | Mei |
|---|---|---|---|---|
| Đùi nhấc tới trước, độ | 77 | 57 | 92 | 62 |
| Gối gập lúc thu chân, đỉnh, độ | 118 | 104 | 137 | 112 |
| Thời gian cả hai chân rời đất | 37% | 28% | 52% | 19% |
| Cẳng tay trễ sau cánh tay | 17 ms | 0 | 17 ms | 0 |
| Đầu nhún so với hông | bằng nhau | bằng nhau | bằng nhau | bằng nhau |

Đọc ra: đây là chạy nhẹ mà đùi nhấc cao như chạy nước rút, nặng nhất ở Jonas, người lẽ ra nặng và chậm nhất. Nguyên nhân: chân thu đang vẽ đường cho cổ chân rồi tính ngược lên hông. Tay vung như một khúc liền. Đi bộ của Việt và Jonas cũng nhấc đùi cao (44 và 50 độ).

## Việc

1. **gd-character:** tìm nguồn đáng tin về cơ sinh học đi bộ và chạy nhẹ. Lập bảng bốn pha chạy (chạm đất, lún, đạp, bay), mỗi pha góc hông, gối, cổ chân, khuỷu, độ chúi, cho từng người. Người dáng thấp, chân ngắn thì chỉnh theo tỉ lệ. Ghi vào `ho-so-nhan-vat.md` mục 7, kèm nguồn.
2. **Dev đã làm GD-150:** viết phép kiểm từ bảng đó trước. Chân thu dẫn từ hông (FK), chỉ hòa sang IK ở phần tư cuối để chạm đúng chỗ. Chân trụ giữ IK. Vai, khuỷu, cổ tay trễ dần 0,03 tới 0,05 giây mỗi khớp. Đầu nhún còn khoảng một nửa hông.
3. Giữ nguyên tốc độ, nhịp bước, tính riêng bốn người và mọi phép kiểm đang đạt.

## Xong khi

- Phép kiểm theo bảng đạt ở cả bốn người, ba tốc độ.
- Clip cũ và mới cạnh nhau, cỡ thật và tua chậm. GDM soi, Lead xem.
