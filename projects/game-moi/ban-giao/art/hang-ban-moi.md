# Hình bộ hàng bán mới (GD-183)

Lead duyệt cả bốn tờ hình 2026-12-29. Bảy hình món vào bản 148, tàu hỏng và lành vào bản 149. Tờ xem ở `art/C/38-hang-ban/to-*.png`.

## Bản 148: bảy món và bong bóng Tikko

Chạy trong cùng một commit với mã. Chạy sớm hơn thì bản 147 mất hình hàng.

1. Kiểm trước: `python -B -X utf8 art/C/38-hang-ban/vao_game.py`
2. Làm thật: thêm chữ `that` vào cuối lệnh trên.
3. Ở `projects/game-moi`: `node tools/gop-anh.mjs`, rồi thêm `--kiem`.

Lệnh này chép bảy hình, gỡ chín hình cũ, sửa `khai-bao-B.json`, thay `ui/bong-tikko.webp`. Số ô và cỡ ô bong bóng giữ nguyên.

| Mã | Món |
|---|---|
| CGO-101 | Bộ vá vỏ, thay Hàng phế liệu |
| CGO-115 | Cáp kéo tàu |
| CGO-116 | Bình đẩy |
| CGO-161 | Lõi lọc khí |
| CGO-162 | Tấm chắn nhiệt |
| CGO-163 | Thuốc tê |
| CGO-164 | Pin khởi động |

Mã phải đổi cùng lúc:

- `maTrong` ở `render/cang-hud.mjs` đang thay thùng bằng hình nguyên liệu trên điện thoại. Bỏ đi, mọi nơi vẽ hình món.
- Bảng hình vẽ tay dự phòng ở đầu `cang-hud.mjs` còn mười mã cũ, đổi sang bảy mã mới.
- Lời đọc màn hình của bong bóng (`aria-label`) nếu có nhắc phế liệu.

## Bản 149: tàu hỏng, tàu vừa chữa, bốn nghề

Hai file `tau-hong.webp` và `tau-hong.json` ở `art/C/38-hang-ban/xuat/`. Cách ghép lớp ở `art/C/38-hang-ban/README.md`. Lớp Thuốc tê có thể đổi sau khi gd-qa thử với người lạ, tên lớp giữ nguyên.

Fizzo mới là phác, chưa có hình dùng.
