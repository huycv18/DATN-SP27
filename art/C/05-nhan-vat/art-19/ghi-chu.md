# ART-19 - Niamh mặc EVA và chân dung

Phiên `art-niamh-eva`, 2026-12-23, bản 2. Vẽ mới bằng SVG, mặt theo `../art-16/`, khối bộ đồ theo mốc `../../02-style-frame/art-15/hai-nhan-vat.png`. Chờ Art Leader và `art-critic` chấm.

## File

| File | Là gì |
|---|---|
| `niamh-eva.png` | Bản chính, đội mũ, đang bay. 1871x2000, nền trong suốt |
| `niamh-eva-khong-net.png` | Cùng hình, tắt nét viền và nét trong. Mi, mày, đường môi giữ lại vì là mảng của mặt |
| `niamh-chan-dung.png` | Nửa người, bỏ mũ ôm bên tay, tóc xõa. 1871x2000, nền trong suốt, mép dưới cắt ở đầu đùi |
| `thu-nho.png` | 108, 72 và 324 px trên `#121236`: màu, xám, tô đen, dáng trắng |
| `nguon/*.html` | Nguồn vector tự đứng, mở bằng trình duyệt. Đổi `NET=1` thành `NET=0` để tắt nét |

## Sáu góp ý của Art Leader

| Góp ý | Đã sửa |
|---|---|
| Mũ rời cổ | Đáy mũ thành vành xám liền vòng cổ, đè lên cổ áo, hết khe |
| Bình trôi | Bình gắn khung ba lô bằng hai đai kẹp, vai trái che một phần thân bình |
| Bóng gợn | Mỗi khối một mảng bóng, một mép gọn, sáng từ trên trái |
| Ngón như que | Găng dày, 3 khối ngón và ngón cái, có cổ găng |
| Ủng nhọn | Mũi tròn, ngắn, có đế, tách khỏi ống chân |
| Hông trống, túi lơ lửng | Áo có vạt và một đường may, che chỗ nối đùi. Hai quai túi quấn qua đai |

## Số đo

| Mục | Kết quả |
|---|---|
| Hồng tím trên bộ đồ, không tính mũ (gồm bình Oxy, ba lô, găng, túi) | 38,5%, ngưỡng 30% |
| Hồng tím trên cả hình, tính cả mũ và kính | 32,1% |
| Hồng tím trên chân dung, tính cả tóc | 14,2% |
| Chiều cao hình bản chính | 1724 px |

Hai số đầu đo trên bản không nét, chân dung đo trên bản có nét. Đếm điểm ảnh họ `#D6309B`, `#9C2078`, `#EE6FBE`.

## Chọn khi vẽ

| Chỗ | Làm gì |
|---|---|
| Ống dẫn Oxy | Bỏ, vì mốc ART-15 không có |
| Màu thêm ngoài bảng [GIẢ ĐỊNH] | Lòng mũ `#38446E`, `#27305A`. Kim loại sáng `#A9B4C9`. Vệt sáng bình và ủng `#EE6FBE`. Tóc sáng `#D2602F`, tóc sâu `#54190F`. Phấn mắt `#CF7F87`, má `#F6B7B4` |
| Túi hông ở chân dung | Mũ che, không vẽ |
| Tàn nhang | Chỉ có ở chân dung, theo GDD. Tranh artist chưa có |

## Còn yếu

- Tô đen: dáng bay, mũ và bình rõ, nhưng hình tam giác của Niamh không đọc ra ngay.
- Ở 72 px còn thấy tóc đỏ, mảng hồng và bình nghiêng. Hai ký hiệu ◇ gần như mất.
- Nét rất sạch và đều, máy móc hơn nét tay của artist ở ART-16.
- Chân dung: tay chống hông đặt hơi thấp, khối bắp tay tròn nên chỗ nối vai còn giống ống ghép.

## Đã kiểm

- Bản toàn thân đặt cạnh mốc ART-15 và ART-16: cùng bộ đồ, cùng hướng sáng, cùng hồng tím.
- Phóng to mặt, mũ, găng, hông, cổ ủng để tìm khe hở và nét thừa, đã sửa những chỗ thấy.
- Xuất lại từ `nguon/` ra đúng từng byte hai ảnh `niamh-eva.png` và `niamh-chan-dung.png`.
- `asset_gate.py`: chưa chạy, máy không có Python. Chưa đặt vào cảnh 1920x1080.
