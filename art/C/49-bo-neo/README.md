# Bỏ neo, phần hình (GD-212, GD-208)

Lead duyệt cách gọi thay neo 2026-12-31. Hình dưới đây chờ GDM xem, **đã tách lớp, chưa vào game**.

| File | Là gì |
|---|---|
| `to-bo-neo.png` | Tờ trước và sau: Khoang hãm xoay (KH04) hỏng và đã sửa, bến phía bắc, bến phía nam, cảnh C1.2 |
| `vong-thu.webp` | Phim thử cảnh C1.2, 8,8 giây |
| `goc/` | Tranh GPT sửa từ chính ảnh ghép lớp của game, `voi.png` là vòi và khí cho C1.2 |
| `canh_vong.py` | Dựng `xuat/neo-canh.webp`, `xuat/neo-canh.json` thế chỗ file cùng tên trong game. `neo.mjs` đọc được, không phải sửa mã vẽ. Test đang kiểm lớp `mong` thì phải sửa |

| `to-rap.png` | Ráp lại từ lớp đã tách, đúng như game sẽ vẽ: khoang hỏng, đã sửa, bến bắc, bến nam, tranh trạm nhìn từ trên |
| `tach_neo.py` | Cắt lớp KH04 và BEN-EMBER -> `xuat/lop-*.webp`, `xuat/lop.json` |
| `tranh_nho.py` | Tranh cửa sổ sửa, tranh trạm nhìn từ trên và mảnh che -> `xuat/nho/`, tên và cỡ như file cũ |

Đưa vào game:

- `xuat/lop.json`: mỗi cảnh có `bo` là lớp phải bỏ và `thay` là lớp đổi hình, kèm `anchor` mới và `ten` mới để thay chữ neo, tời. Chân đế trong ngoặc giữ nguyên nên vật cản và thứ tự trước sau không đổi.
- `xuat/nho/*`: chép đè vào `anh/ui/tranh/` (bốn file `tram-*`) và `anh/tam-concept/D/` (hai file `KH04_*`). `tram-che.json` không đổi.
- `xuat/neo-canh.*`: chép đè vào `anh/ui/tranh/`.
- Phải làm cùng lúc với file cảnh `.pcraft`, không thì lần xuất sau hình tời quay lại.
- Chỗ cụm bình khí trên bến vẫn là vật cản như tời cũ. Hai cọc neo bỏ hẳn.

Còn chờ: lớp xa của C1.2 và ảnh mở màn còn dáng tàu mẹ cũ, vẽ lại sau khi Lead chọn dáng.
