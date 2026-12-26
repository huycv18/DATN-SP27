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

## Dụng cụ, khai thác, túi đồ

| Hiện tượng | Nguyên nhân | Cách tránh ở Unity | Nguồn (mã commit hoặc brief) |
|---|---|---|---|
| Đứng sát con vật thì luồng bắt báo lệch dù ngắm đúng thân | Ngưỡng góc cố định, ở gần thân chiếm góc rộng hơn ngưỡng | Ngưỡng = max(góc hồ sơ, asin(bán kính thân / khoảng cách)) | `gear/index.mjs` (`updateBeam`) |
| Rifle tầm 11 u hạ con ngoài màn, người chơi không thấy gì | Tầm dài hơn nửa khung hình theo chiều dọc | Chỉ xét con có điểm chân trong khung của người bắn. Co-op: xét theo camera của người bắn | `gear/index.mjs` (`firstHit`), `combat-driftlife.md` 37c |
| Túi báo còn chỗ lệch 0,001 kg | Cộng số thực nhiều lần | Cộng bằng gam nguyên | `gear/cargo.mjs` |
| Dòng "cần dụng cụ" treo mãi trên HUD | Ghi chữ thẳng, không hẹn giờ tắt | Mọi dòng lý do đi qua một hàm có hạn 2 giây | `gear/index.mjs` (`note`) |
| Đồ rơi mỗi lần phát lại văng một nơi | Lấy hướng ngẫu nhiên | Hướng tính từ số thứ tự đồ rơi. Co-op cũng nhờ vậy khỏi gửi hướng | `gear/cargo.mjs` (`addDrop`) |
| Đang giữ luồng thì người giật lùi liên tục | Mỗi nhịp 0,8 giây tính là một phát | Chỉ giật ở phát mở luồng | `gear/index.mjs` (`fireTether`) |
| Đổi cảnh xong thẻ phản hồi và luồng còn trỏ vị trí cũ | Trạng thái gear không xóa khi đổi cảnh | Đổi cảnh, hết chuyến thì bỏ luồng, mỏ đang khoan, thẻ phản hồi | `gear/index.mjs` (`scene:changed`) |
| Con đã bắt hay đã chết hiện lại giữa chuyến | Điểm sinh tự đầy lại | Trống tới hết chuyến (D-EXP-50) | df02e5a8, 5b7cdae3 |

## Nhân vật 3D và điều khiển

| Hiện tượng | Nguyên nhân | Cách tránh ở Unity | Nguồn (mã commit hoặc brief) |
|---|---|---|---|
| Vừa rời Home thì khựng | Dựng hết model súng trong một khung | Dựng mỗi khung một món, hoặc nạp sẵn lúc màn chờ. Làm nóng shader trước khi ra ngoài | 47319e33 |
| Lần đầu ra ngoài khựng khoảng 0,2 tới 0,4 giây | Shader biên dịch và ngữ cảnh đồ họa mở lúc đang chơi | Shader warmup, mở camera phụ từ lúc splash | `nhan-vat/index.mjs` (`dungSan`), GD-130 |
| Đổi người rồi vào chơi ngay thấy khối trụ thay người | Hình chưa tải xong | Tải người được chọn trước mọi thứ, chưa có thì mượn hình đã có, không bao giờ vẽ khối | 4129aa2e, GD-129 |
| Nâng cấp bậc 2 mà tay vẫn cầm hình bậc 1 | Model trên tay không theo bậc, đường dự phòng cũng vậy | Bậc là một phần khóa chọn model, kiểm cả icon, model, đường dự phòng | 1b73c0d5, 280640e1 |
| Chân trượt khi đi, dừng thì chân nhảy | Hoạt ảnh chạy theo giờ, không theo quãng đường | Pha bước theo quãng đi, ghim chân trụ (Foot IK), đo trượt dưới 0,05 u | GD-119, `nhan-vat/buoc.mjs` |
| Mặt model quay ngược hướng nhìn | Trục Z của map web ngược với three.js | Unity trục trái tay: chép công thức hướng phải thử lại cả bốn hướng, không chép dấu | `nhan-vat/dang.mjs` (`gocMat`) |
| Người trông thấp và lùn | Camera chúc 45 độ | Dựng cao hơn theo hệ số, đo lại trên màn | `nhan-vat/dung.mjs` |
| Lead chê model "sơ sài và xấu" | Khối trơn hai màu | Phủ nét vẽ của Art lên model, giữ viền mực | `NHAN-VAT-3D.md` "Ghi chú người dựng" |
| Rê chuột làm người xoay theo, nhìn chóng mặt | Thân quay theo con trỏ mọi lúc | Chỉ quay về con trỏ khi dùng dụng cụ, giữ 0,4 giây (Lead 2026-12-24) | `player/index.mjs` (`AIM_HOLD`) |
