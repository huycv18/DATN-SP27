# Bộ giao diện ART-56

Vẽ bằng code, không sinh ảnh. Chạy trong thư mục này: `python -B -X utf8 <script>`. Hình ra ở `projects/game-moi/greybox-web/anh/ui/`, số liệu là px ở 1080p.

| Script | Ra gì |
|---|---|
| `ve.py` | Bộ vẽ dùng chung: nét mực, đường may, hạt giấy, hàm `keo` thử kéo giãn. Không ra hình |
| `bo.py` | Bốn khung `khung-*.webp`, `khai-bao-ui.json` |
| `bo2.py` | Nút, focus, tab, ô, Cargo, Oxy, nhãn phím, thẻ tên, `huy-hieu-*`, `khai-bao-ui-2.json` |
| `bo3.py` | Thành phần thêm cho U2: dòng, thẻ, nút nhỏ, chấm cấp, sao, cảnh báo, thanh cuộn, đồ HUD cảng, miếng nền HUD, `khai-bao-ui-3.json` |
| `to_bo2.py <ảnh chụp 1920x1080>` | `to-thanh-phan.png`, đọc từ hình đã xuất nên chạy sau `bo2.py` và `bo3.py` |
| `to_bo3.py <ảnh chụp 1920x1080>` | `to-thanh-phan-u2.png` |
| `dau.py` | Huy hiệu trên tranh trạm, dấu World Map, sương ở `dau/`, `to-kiem-dau.png` |
| `tranh.py [tram\|map]` | Tranh nền không chữ và vùng bấm ở `tranh/`, `to-kiem-tranh-*.png` |

## Thêm một thành phần

1. Trong `bo3.py`, viết một hàm trả về ảnh rồi gắn `@mon("ten", ...)` ở trên. Tên này là tên file và tên trong bảng khai.
2. Kéo giãn được thì khai `slice` (trên, phải, dưới, trái), `outset`, `min`. Dùng lớp `O(w, h, L, Ly)`: `w` bằng góc trái cộng `L` cộng góc phải, `h` bằng góc trên cộng một bội của `Ly` cộng góc dưới.
3. Sọc, đường may phải có nhịp chia hết cho `L` và `Ly`. Chi tiết riêng như tam giác, khuy phải nằm gọn trong góc.
4. Cỡ cố định thì khai `hop` là cỡ hộp nội dung, không cần `slice`.
5. Có màu chữ mới thì thêm cặp màu vào phép kiểm trong `ghi()`.
6. Chạy `bo3.py`, rồi thêm món đó vào `main()` của `to_bo3.py`. Báo `AssertionError` là hở mạch lát, tương phản dưới 4,5 hoặc quá dung lượng: sửa hình, đừng nới ngưỡng.

## Quy ước

- Khung lùi lại, chỉ cam và Oxy nổi. Vàng, đỏ chỉ cho cảnh báo và thiếu đồ.
- Mỗi trạng thái khác ở hình, không chỉ ở màu: khóa là sọc, trống là nét đứt, đang chọn có tam giác.
- `huy-hieu-du` dùng trên mọi khung. `huy-hieu-thieu` cho khung trắng ngà, `huy-hieu-thieu-navy` cho khung navy.
- Trong bảng khai: `dich` là độ dời (nút trỏ dời cả nút, nút bấm chỉ dời chữ), `kem` là hình đặt chồng lên, `neoKem` là chỗ đặt, `khi` là lúc dùng hình đó.
- Dòng danh sách chỉ đặt trên khung navy. Cả thư mục `anh/ui/` phải dưới 3 MB (GDM nâng 2026-12-24), `bo3.py` tự kiểm.
