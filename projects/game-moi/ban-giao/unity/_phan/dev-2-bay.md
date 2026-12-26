# Dev 2: lỗi đã gặp ở bay, Oxy, dụng cụ, túi đồ, nhân vật 3D, tay cầm

## Bay và Oxy

| Hiện tượng | Nguyên nhân | Cách tránh ở Unity | Nguồn (mã commit hoặc brief) |
|---|---|---|---|
| Dash hoặc vật bay nhanh chui qua vách mỏng | Dời cả đoạn một lần rồi mới xét va chạm | Quét theo bước con không quá nửa bán kính, hoặc SphereCast. Giữ phép kiểm 1000 cú Dash ngẫu nhiên | `player/collision.mjs`, `test/player.test.mjs` |
| Kẹt ở góc lõm hẹp, bị đẩy qua lại | Hai tiếp xúc đẩy ngược nhau | Còn lún thì lùi về điểm trống xa nhất trên đoạn vừa đi. Thêm gỡ kẹt sau 2 giây | `player/collision.mjs` |
| Quãng phanh và quãng trôi lệch khi đổi tần số bước | Tích phân bằng vận tốc cuối bước | Dùng vận tốc trung bình của bước, chạy trong bước cố định | `player/movement.mjs` |
| Đảo chiều lúc nhanh lúc chậm | Gia tốc đảo chiều áp cả bước dù vận tốc đã đổi dấu giữa bước | Tách bước tại lúc thành phần theo phím về 0 | `player/movement.mjs` (`steer`) |
| Vừa về trạm vẫn bị dòng rìa cuốn, hoặc dịch chuyển xong bị đẩy tiếp | Lực rìa còn giữ từ chỗ cũ | Xóa mọi vận tốc ngoài khi đổi cảnh, hết chuyến, dịch chuyển | `player/index.mjs` (`stopMotion`, `xoaRia`) |
| Số phím giữ bị ăn hai lần (qua cổng xong móc luôn buồng) | E vẫn đang giữ khi việc mới xuất hiện dưới chân | Sau việc đổi chỗ phải nhả phím mới nhận tiếp | `player/interact.mjs` (`eLock`) |
