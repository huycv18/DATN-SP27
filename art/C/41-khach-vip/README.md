# Khách VIP: Elonko và Trumbo (GD-195)

Lead đặt tên ngày 2026-12-30: Fizzo thành **Elonko**, Dobu thành **Trumbo**. Tên file trong `goc/` có chỗ còn theo tên cũ.

| Lệnh | Ra |
|---|---|
| `python -B -X utf8 xuat.py` | `xuat/`, tờ soi `to-xuat.png` |
| `python -B -X utf8 xuat.py TÊN` | Đổi chữ trên biển đèn, không phải vẽ lại tàu |
| `python -B -X utf8 xuat.py game` | Chép vào `greybox-web/anh/` và khai báo, rồi chạy `node tools/gop-anh.mjs` ở `projects/game-moi` |
| `python -B -X utf8 to_vip.py` | Tờ phác ban đầu `to-vip.png` |

| Hình | Khóa trong game | Ghi chú |
|---|---|---|
| Tàu Elonko | `PORT-VIP1`, `PORT-VIP1_doc` | 108 px mỗi u, `anchorUp` 45, cùng cỡ tàu Oru |
| Tàu Elonko, nhìn từ đuôi | `PORT-VIP1_sau`, `PORT-VIP1_sau_doc` | Dùng khi bay ra xa: `_sau` mũi hướng lên phải (+x), `_sau_doc` mũi hướng lên trái (+z). Hai bản thường mũi hướng xuống trái (-x) và xuống phải (-z) |
| Tàu Trumbo | `PORT-VIP2`, `PORT-VIP2_doc` | Bản `_doc` lật thân nhưng chữ trên biển vẫn đọc xuôi, đừng lật hình bằng mã |
| Chân dung | `elonko:vui`, `elonko:hut_hang`, `trumbo:vui`, `trumbo:hut_hang` | 512 x 512, chạm đáy khung |
| Biển rời | `xuat/bien-ten.webp`, `xuat/tau-bien-trong.webp` | Không vào game, để ghép lại khi cần |
| Bảng tên ngoài trạm | `ENV-BANG-VIP2` | Đứng ở x = -0,2, z = 41,2, `anchorUp` 117, trên vách sau của bến. Vẽ sau tháp giàn, trước hay sau vách đều được. Không chặn đường, không đổ bóng lên sàn |
| Icon món bảng tên | `QST-DOBU` | 128 x 128, chữ cái đầu của tên |
| Icon Lõi đẩy đặt riêng | `QST-FIZZO` | 128 x 128, loa phụt lắp ngược lên trên, lươn điện trong bình kính |

Bảng ghép thử trong cảnh: `to-bang.png`. Chữ trên bảng và trên icon cũng đổi theo TÊN khi chạy `xuat.py TÊN`, lớp chữ rời là `xuat/bang-chu.webp`, bảng trống là `goc/bang-trong.webp`.

Bản điện thoại do `C/31-hinh-dien-thoai/xuat_nho.py` tự thu, không có file riêng.

Cả hai là nhân vật gốc, người Oru cùng chủng với Tikko: da nâu tro nhăn, miệng rộng, bốn tay ba ngón. Không vẽ theo mặt người thật, không tên, logo, cờ, mũ hay khẩu hiệu. Prompt gửi máy vẽ cũng không có tên người thật.

## Nét nhận dạng

Lead bỏ ghế trên nóc cả hai tàu ngày 2026-12-30 ("bỏ ghế đi"). Tờ phác `to-vip.png` còn ghế, chỉ để tra. Khổ file giữ như cũ.

| | Elonko, ông trùm tên lửa | Trumbo, vua chốt kèo |
|---|---|---|
| Giữ từ bản đã duyệt | Thân, mặt cháy một bên, râu, tư thế, ống tên lửa sau lưng, bình chữa cháy giấu sau lưng | Nhân vật mới |
| Thêm | Áo khoác da đen cháy sém, áo thun đen tự vẽ tên lửa, bảng điều khiển dán băng keo, kính gắn mảnh vỡ, xấp vé thò ra túi áo | Vest vai gấp đôi người, cà vạt đỏ chấm đất, tóc vàng như ngọn sóng, đai ốc mạ vàng ở mọi ngón |
| Bỏ | Mũ bay, khăn vé, áo xanh | |
| Tàu | Tàu cũ, mũi móp vì tự lái đâm dock, dính mảnh cản vàng đen, hộp tự lái nhìn lệch hướng | Mạ vàng tróc, cửa cung điện có cột giả nứt, biển đèn TRUMBO |

`goc/*.webp`: bốn hình gốc GPT vẽ, nền xanh phẳng.
