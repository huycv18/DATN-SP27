# ART-81 - Sáu tiểu cảnh làm nét - 2026-12-25

Ảnh AI, chưa duyệt. Mỗi cụm một lượt sinh, không dùng lượt bù. Chạy lại: `python -X utf8 -I gen/sinh.py` rồi `gen/tach.py`.

| File | Là gì |
|---|---|
| `1..6-*.png` | Nền trắng ngà, khoảng 1200-1330 px |
| `1..6-*-trong.png` | Nền trong suốt |
| `so-mau.png` | Mẫu, bản mới, bản tách nền đặt trên nền tối |

- `-trong.png`: xuất từ mặt nạ vật (`psd/lop.py`), vật đục hoàn toàn, tháp mờ đục hẳn.
- Không làm `@2x`.

## Phần 2 bản nhanh

`psd/<cảnh>.psd` sáu file, mỗi vật một nhóm hai lớp `Nét` và `Màu` (hiệu ứng và tháp mờ chỉ có `Màu`). Ảnh soi `psd/soi-lop.png`. Chạy lại: `python -X utf8 -I psd/lop.py`. Không sinh thêm ảnh.

- Gộp PSD so hình gốc (psd-tools): lệch trung bình 0.6 tới 1.5 mức, 0.3 tới 1.8% điểm lệch quá 12. Chưa mở bằng Photoshop.
- Không vẽ bù: dời hay ẩn một vật thì phía sau trống.
- Đa giác khoanh tay: mép giữa hai vật có chỗ lệch vài px hoặc dính mảnh của vật bên.
- Tháp mờ trên nền tối: đỉnh và chân răng cưa, mất phần sương nhạt dần.
- Cảnh 5: vòng sáng trên nền tối đứt nét ở vài chỗ, hai chấm đen nhỏ ở chân tia sáng.
