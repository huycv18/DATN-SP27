# Nhịp bán chương 1: web so với sim (2026-12-23)

**Kết luận:** web thu khoảng một nửa sim vì máy chơi thử không bắt Driftlife và nạp ít suất. Web không lệch luật thu tiền, chưa cần chỉnh giá.

| | Web (máy chơi thử, seed 3, 7, 12) | Sim (tb_can_than, chỉ van, 400 lượt) |
|---|---|---|
| Suất nạp mỗi phiên | Phiên đầu 2 đến 3, phiên sau 11 đến 20 | 22 |
| Đơn giao | Bằng số suất nạp | 19,3 đến 19,4 |
| Đơn hỏng | 0 | 0,1 đến 0,4 |
| Giá hàng trung bình mỗi đơn | Khoảng 39 Tally | 63 đến 72 Tally |
| Thu mỗi phiên | Phiên đầu 117 đến 219, phiên sau 461 đến 872 | Khoảng 1500 |
| Hàng bán | CGO-101, 102, 109 | Khoảng 2/3 số suất là mẫu Driftlife sống |
| Số phiên thường, ngày xong | 4 phiên, ngày 12 đến 13 | 2 phiên, ngày 7 |

Đổi chéo menu (Tally mỗi phiên):

| Menu | Chạy trên web | Chạy trên sim |
|---|---|---|
| Của sim, phiên 1 (40 mẫu) | 1536 | 1517 |
| Của sim, phiên 2 (40 mẫu) | 1379, máy chơi không làm dịch vụ | 1508, trong đó dịch vụ 137 |
| Của web, 9 menu x 40 lượt | Xem bảng trên | 692 |

**Chưa chứng minh**
- Sim cho mỗi chuyến bắt khoảng 8 mẫu (239 giây, có Bộ kích nguồn). Chưa có người thật thử, sim có thể lạc quan ở đây.
- Tally chi cho thứ khác chưa đo riêng.

Script đo nằm ở thư mục tạm của phiên Tech Lead, không vào repo. Việc tiếp: chờ Lead chơi thử.
