# Bố cục chữ menu chính (GD-202)

Hai phương án, chờ Lead chọn. So sánh: `to-so-sanh.png`, chụp trong game thật. `a.css` và `b.css` là số chạy được: chèn sau `kieu.mjs` là ra đúng hình, khi dựng thật thì chép số vào luật gốc và bỏ `!important`.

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
