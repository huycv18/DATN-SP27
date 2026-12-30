# Bố cục chữ menu chính (GD-202)

Lead chọn A ngày 2026-12-30, rồi xin đẩy cột vào trong và giảm cỡ chữ: số đang dùng là `a2.css`, mục Lượt 2 ở cuối. So sánh: `to-so-sanh.png`, chụp trong game thật. `a.css` và `b.css` là số chạy được: chèn sau `kieu.mjs` là ra đúng hình, khi dựng thật thì chép số vào luật gốc và bỏ `!important`.

Số tính theo khung 1920 x 1080, điện thoại theo CSS px. Vị trí là góc trái trên. Điện thoại cộng thêm `env(safe-area-inset-left)` vào x như hiện nay, bản thử chưa cộng.

| | A 1920 | A 844 | A 750 | B 1920 | B 844 | B 750 |
|---|---|---|---|---|---|---|
| Logo x, y, rộng | 150, 305, 620 | 56, 40, 300 | 56, 7, 210 | 120, 104, 880 | 52, 36, 380 | 52, 16, 280 |
| Mục chính: y, cỡ chữ | 456, 54 | 101, 29 | 40, 23 | 450, 66 | 174, 32 | 94, 26 |
| Dòng phụ: cỡ chữ | 24 | 15 | 13, cùng hàng | 26 | 15 | 14 |
| Mục phụ: y dòng đầu, cỡ chữ | 588, 36 | 169, 20 | 86, 18 | 598, 38 | 248, 20 | 152, 18 |
| Vùng bấm cao | 62 | 44 | 40 | 66 | 46 | 42 |
| Khoảng tách nhóm | 24, trước Thoát 22 | 8 | 0 | 22 | 10 | 6 |
| Neo | đỉnh | đỉnh | đỉnh | đáy, cách 218 | đáy, cách 50 | đáy, cách 24 |

- Cả hai: bốn dòng chữ và logo chung một mép trái. Mũi tên và vệt chọn nằm ngoài mép, chọn mục nào chữ cũng không nhảy. Dòng phụ sáng hơn (`#C9C9DE`).
- B trên điện thoại xếp mục phụ thành lưới hai cột (184 và 130, màn thấp 160 và 110). Phím và tay cầm phải đi được trái phải: `benHome` nhận sẵn hàng nhiều nút.
- B chưa có ván lưu thì cụm mục vẫn neo đáy, khoảng trống phía trên dài thêm một dòng.
- Đã đo ở sáu trạng thái: chữ không chạm lòng bình kính, không tràn màn, vùng bấm không chồng nhau.

## Lượt 2 (`a2.css`, trước và sau: `to-luot-2.png`)

| | 1920 x 1080 | 844 x 390 | 750 x 260 |
|---|---|---|---|
| Mép trái cột (x) | 250 | 84 | 76 |
| Logo y, rộng | 305, 560 | 46, 270 | 9, 190 |
| Mục chính y, cỡ chữ | 462, 45 | 107, 25 | 42, 21 |
| Dòng phụ cỡ chữ | 22 | 14 | 13, cùng hàng |
| Mục phụ y dòng đầu, cỡ chữ | 582, 31 | 172, 18 | 82, 17 |
| Vùng bấm cao | 58 | 44 | 40 |

- Màn rộng hơn 16:9: x cộng thêm 70% phần dư mỗi bên, để cột vẫn ở giữa khoảng trống.
- Tai thỏ: x lấy số lớn hơn giữa số trong bảng và 44 cộng tai thỏ, không cộng dồn.
- 750 x 260: dòng phụ dài thì xuống hai hàng, ngắt đều, dừng trước nắp bình.
