# Bỏ neo, phần hình (GD-212, GD-208)

Lead duyệt cách gọi thay neo 2026-12-31. Hình dưới đây **GDM duyệt 2026-12-31, đã giao Tech Lead, chưa vào game**.

| File | Là gì |
|---|---|
| `to-bo-neo.png` | Tờ trước và sau: Khoang hãm xoay (KH04) hỏng và đã sửa, bến phía bắc, bến phía nam, cảnh C1.2 |
| `vong-thu.webp` | Phim thử cảnh C1.2, 8,8 giây |
| `goc/` | Tranh GPT sửa từ chính ảnh ghép lớp của game, `voi.png` là vòi và khí cho C1.2 |
| `canh_vong.py` | Dựng `xuat/neo-canh.webp`, `xuat/neo-canh.json` thế chỗ file cùng tên trong game. `neo.mjs` đọc được, không phải sửa mã vẽ. Test đang kiểm lớp `mong` thì phải sửa |

| `to-sua.png` | Hai chỗ GDM yêu cầu sửa: máy lúc hỏng và đã sửa trong tranh trạm trùng cỡ, trùng chỗ, và nền sao C1.2 kín suốt cảnh |
| `to-rap.png` | Ráp lại từ lớp đã tách, đúng như game sẽ vẽ: khoang hỏng, đã sửa, bến bắc, bến nam, tranh trạm nhìn từ trên |
| `tach_neo.py`, `sua_canh.py` | Cắt lớp từ tranh, dán vào ba file cảnh `.pcraft`. Lớp cắt rời chỉ là bước giữa, không giữ trong git |
| `tranh_nho.py` | Tranh cửa sổ sửa, tranh trạm nhìn từ trên và mảnh che -> `xuat/nho/`, tên và cỡ như file cũ |

Đưa vào game:

- `xuat/canh/`: ba bảng `KH04-hong.json`, `KH04-da-sua.json`, `BEN-EMBER.json` và 15 hình mới, xuất từ file cảnh đã sửa. Chép đè vào `anh/canh/`, rồi chạy `tools/gop-anh.mjs`. Mọi lớp khác giữ nguyên hình và số. Chân của Bộ vòi hãm và Vòi xả đúng bằng chân tời và ròng rọc cũ. Số thứ tự lớp của bến lùi đi vì bỏ bốn lớp, nên tìm lớp theo tên.
- `xuat/nho/`: chép đè vào `anh/ui/tranh/` (bốn file `tram-*`) và `anh/tam-concept/D/` (hai file `KH04_*`). `tram-che.json` không đổi.
- `xuat/neo-canh.webp`, `neo-canh.json`, `neo-xa.webp`: chép vào `anh/ui/tranh/`. `neo-xa.webp` là file mới, phải thêm vào `MO_DAU` trong `artifact/gom.mjs`.
- Test phải sửa: `test/tram.test.mjs` khoảng dòng 1172 đang kiểm lớp `mong`.

Còn chờ: lớp xa của C1.2 và ảnh mở màn còn dáng tàu mẹ cũ, vẽ lại sau khi Lead chọn dáng.
