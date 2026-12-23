# ART-17 - Ba hình thử môi trường (ghi chú giao file)

Phiên `art-bai-vo`, vai `art-concept`, 2026-12-23. Trạng thái: xác tàu có ba biến thể a, b, c trộn theo ô 4 u, chờ Art Leader kiểm. `ENV-07_a` giữ nguyên. Chưa chép vào `greybox-web/anh/`.

**Kết luận:** ba biến thể ghép cạnh nhau theo thứ tự nào cũng liền, dải 40 px sát mép giống nhau từng pixel. Trộn 60, 25, 15 thì nhịp lặp 4 u của chỗ hỏng gần như hết. Khối hẹp hơn 4 u bị cắt mất nửa chi tiết, muốn hiện trọn thì code canh ô vào giữa khối (mục Việc cho Tech Lead).

## Bảng giao file

| File | Kiểu | Cỡ (px) | Tâm chân đế cách mép dưới (px) | Chân đế (u) | Nội dung |
|---|---|---|---|---|---|
| `ENV-07_a.png` | Sprite | 928 x 972 | **332** | r = 2 | Mọi thiên thạch tròn |
| `ENV-03_top_a.png`, `ENV-03_side_a.png` | Khối | 864 x 864, 864 x 540 | | | Trơn: tấm lệch cỡ, mòn nhẹ |
| `ENV-03_top_b.png`, `ENV-03_side_b.png` | Khối | 864 x 864, 864 x 540 | | | Vết rách dài, tấm bong lệch |
| `ENV-03_top_c.png`, `ENV-03_side_c.png` | Khối | 864 x 864, 864 x 540 | | | Mất cả tấm, lộ khung sườn |

Tỉ lệ 216 px mỗi u. Khung thiên thạch lớn hơn 872 x 956 trong brief vì đá nhô khỏi chân đế, số neo đổi từ 309 thành 332. `nguon/bang-anh-mau.json` mới khai bản a, cách khai biến thể chờ Tech Lead.

## Ảnh kiểm

| File | Xem gì |
|---|---|
| `lap.png` | 6 x 3 ô mặt trên trộn 11 a, 4 b, 3 c, và một dải mặt bên |
| `lap-b.png` | Như trên, toàn b |
| `thu-ghep.png`, `thu-ghep-1280.png`, `thu-ghep-xam.png` | Cảnh ghép có khối dài 12,6 u và khối nhỏ 2 x 2 u |
| `thu-ghep-toan-b.png` | Cảnh ghép toàn b, phương án dự phòng |
| `thu-ghep-canh-giua.png` | Cảnh ghép khi canh ô vào giữa khối hẹp |
| `chup-greybox-xac.png` | Code vẽ thật trên bản sao greybox. Trộn ô được mô phỏng bằng một tấm 4 x 4 ô, độ phân giải 72 px mỗi u, vì code trộn chưa có |

## Mép chung của mọi biến thể

Biến thể mới (d, e) phải giữ đúng bảng này. Các tấm chạm mép ô bị khóa trong `nguon/xac.js` (`KT` cho mặt trên, `KS` cho mặt bên), chỉ phần giữa được chia lại.

| Hình | Mép | Khe cắt mép tại (px) |
|---|---|---|
| Mặt trên | Trái, phải | y = 119, 316, 652, 765 |
| Mặt trên | Trên, dưới | x = 212, 430, 658 |
| Mặt bên | Trái, phải | y = 110, 315, mép rách dưới y = 430 |

Không chỗ hỏng nào chạm mép ô. Phần tối của b và c trên mặt trên nằm trong x 214 đến 632, y 233 đến 579. Mặt bên: vết rách và lỗ nằm trong 1,2 u trên cùng, riêng mép dưới lởm chởm ở khoảng 1,7 u trở xuống.

## Số đo (`nguon/do.ps1`)

| Mục | a | b | c | Yêu cầu |
|---|---|---|---|---|
| Người so với tấm lành mặt trên | 3,54 | 3,54 | 3,54 | Từ 3 |
| Tấm lành chiếm mặt trên | 92% | 88% | 82% | |
| Phần tối chiếm mặt trên | 0,5% | 4,1% | 7,5% | |
| Mặt trên so với nền | 4,2 | 4,1 | 4,0 | |
| Mặt trái 82%, 1,2 u trên: người, nền | 5,1 và 3,0 | 5,0 và 3,1 | 5,6 và 2,8 | |
| Mặt phải 56%, 1,2 u trên: người, nền | 8,3 và 1,9 | 8,3 và 1,9 | 8,9 và 1,7 | |
| Pixel trong suốt | 0 | 0 | 0 | 0 |

Mối nối giữa hai ô, đo đủ 9 cặp (aa, ab, ac, ba...): chênh màu 0,2 theo chiều ngang, 0,1 theo chiều dọc, mặt bên 0,4, trên thang 255. Pixel khác a trong dải 40 px sát mép: 0 ở cả b và c.

Đá (không đổi): chân đế 864 x 610 trống 2 trên 414.633 px, nhô ngang 27 px, dưới 19 px. Người so với đá 5,9, đá so với nền 2,6. Tương phản tính theo WCAG, bóng người `#E8EEF5`, nền `#121236`.

## Việc cho Tech Lead

- Khối rộng 2 đến 2,2 u chỉ thấy khoảng nửa ô tính từ góc khối, nên vết rách và lỗ ở giữa ô bị cắt đôi. Canh tâm ô vào tâm khối theo chiều nào hẹp hơn 4 u thì hiện trọn. So `thu-ghep.png` với `thu-ghep-canh-giua.png`.
- Ảnh thử ghép các ô theo pixel nguyên vào một canvas rồi mới chiếu iso. Vẽ từng ô riêng với phép chiếu có thể hở khe mảnh giữa hai ô, chưa thử.
- Greybox web vẽ viền đen quanh khối hộp. Style guide ghi môi trường không viền, nên cần bỏ viền khi khối đã có hình.
- Nhân tối 56% làm mặt phải hơi xám. Nhân tối kèm ngả chàm có thể đẹp hơn, chưa thử.

## Chỗ còn xấu

- Lưới khe tấm vẫn lặp mỗi 4 u vì mép phải giống nhau. Trên mảng rộng 6 x 3 ô nhìn kỹ thì thấy, trên khối thật rộng 2,2 u thì khó thấy.
- Toàn b dùng được nếu phải dự phòng: ghép liền, đọc ra xác tàu rách. Nhưng khối dài lộ rõ cùng một vết rách mỗi 4 u.
- Khối vẫn là hộp vuông, viền ngoài thẳng, chờ mảnh chắp ENV-04 đến ENV-06.
- Khối toàn ô a trông còn khá lành. Khối ngắn chỉ có 1 đến 2 ô nên theo tỉ lệ 60% sẽ có nhiều khối không vỡ chỗ nào.
- 19 thiên thạch dùng chung một hình và một vết nứt, đứng gần nhau là thấy giống.
- 96 px trên cùng của khung thiên thạch để trống, vì đỉnh đá thụt vào so với trụ collider.

## Đã sửa qua các vòng

| Vòng | Thấy gì | Sửa |
|---|---|---|
| 1 đến 5 | Bản trơn: bỏ dần lỗ, nẹp, lưới thông gió để khối dài không lộ nhịp | Lead muốn vỡ hơn |
| 6 đến 8 | Bản vỡ một tấm: lỗ giống phô mai, rồi giống sân lát đá, rồi lặp mỗi 4 u | Chuyển sang ba biến thể. Bản này lưu ở `nguon/ban-vo-cu/`, có chỗ hỏng chạy qua mép nên không trộn được |
| 9 | Tách a, b, c, khóa tấm ở mép, dồn chỗ hỏng vào giữa ô | Tấm ở mép chênh sáng tạo thành sọc đều |
| 10 | Giảm chênh sáng giữa các tấm | Sọc hết rõ |
| 11 | Art Leader: màu hơi xanh dương sáng, các lỗ cùng dáng chữ thập | Hạ bão hòa 12 và sáng 3 bằng PhotoCraft, cùng một mức cho cả sáu hình. Lỗ chữ thập là của bản vỡ cũ, b mới chỉ còn một vết rách dài và một lỗ, dáng khác nhau |

## Làm lại hình

Hình dựng trước khi có chỉ định dùng ArtCraft nên giữ nguyên theo lời Art Leader. Bước màu và bước kiểm mép (dời nửa ô) làm bằng PhotoCraft. `nguon/photocraft/` có `.pcraft` và `.psd` của từng hình, gồm một lớp hình và một lớp chỉnh màu `ha-mau-lam-thep`. Tấm, khung và lỗ chưa tách lớp riêng. Biến thể mới thì vẽ bằng VectorCraft, bám bảng mép chung.

Các file trong `nguon/` là HTML vẽ bằng canvas, không dùng ảnh ngoài. Chép cả thư mục vào scratchpad kèm `art/tools/xuat-anh.ps1`, chạy `bash xuat.sh` rồi `do.ps1`. Xác tàu: `xac.js` vẽ cả ba biến thể qua `ve('a' hoặc 'b' hoặc 'c', 'top' hoặc 'side')`, `tron.js` trộn ô cho ảnh thử. Hình đá: đổi số trong `rng(77)` hoặc mảng `parts` của `ENV-07_a.html`.

Cổng `asset_gate.py`: chưa chạy, máy không có Python.
