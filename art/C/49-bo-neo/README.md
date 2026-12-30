# Bỏ neo, phần hình (GD-212, GD-208)

Lead duyệt cách gọi thay neo 2026-12-31. Hình dưới đây chờ GDM xem, **chưa vào game, chưa tách lớp**.

| File | Là gì |
|---|---|
| `to-bo-neo.png` | Tờ trước và sau: Khoang hãm xoay (KH04) hỏng và đã sửa, bến phía bắc, bến phía nam, cảnh C1.2 |
| `vong-thu.webp` | Phim thử cảnh C1.2, 8,8 giây |
| `goc/` | Tranh GPT sửa từ chính ảnh ghép lớp của game, `voi.png` là vòi và khí cho C1.2 |
| `canh_vong.py` | Dựng `xuat/neo-canh.webp`, `xuat/neo-canh.json` thế chỗ file cùng tên trong game. `neo.mjs` đọc được, không phải sửa mã vẽ. Test đang kiểm lớp `mong` thì phải sửa |

Còn phải làm khi GDM gật:

- KH04: tách `Tời` thành `Bộ vòi hãm`, `Ròng rọc` thành `Vòi xả`, tách đèn của hai món, giữ chân đế và vật cản cũ. Tranh GPT lệch vài phần trăm so với ảnh gốc, phải căn lại lúc cắt.
- Bến: thay lớp Cụm H, bỏ cọc neo, tay đỡ và đèn của chúng, vá phần nền bị che. Cụm bình khí đặt đúng chỗ tời cũ vì chỗ đó vẫn là vật cản.
- Tranh trạm nhìn từ trên (`tram-da-sua`, `tram-hong`) còn tời ở ô KH04.
- Lớp xa của C1.2 và ảnh mở màn còn dáng tàu mẹ cũ, vẽ lại sau khi Lead chọn dáng.
