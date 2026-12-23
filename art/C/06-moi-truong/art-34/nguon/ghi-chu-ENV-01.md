# ENV-01 nền trời, bản a (ART-34)

Ảnh giao `giao/ENV-01_a.png`, 3176 x 1968, PNG 8 bit, không có px trong suốt. File gốc `nguon/ENV-01_a.pcraft` và `nguon/ENV-01_a.psd`. Vẽ hoàn toàn bằng PhotoCraft, không dùng ảnh GPT.

## Lớp và màu (từ dưới lên)

| Nhóm | Lớp | Màu | Nội dung |
|---|---|---|---|
| mau-nen | mau | #131938 | Nền xanh đen |
| tinh-van | mau | #1B1E45 | Mảng lớn, dồn góc trên phải |
| tinh-van | sang | #232450 | Mảng thứ hai, nằm trong mảng trên |
| sao | nho | #3F4A7E | 80 sao |
| sao | vua | #66719F | 24 sao |
| sao | lon | #A3ADD0 | 7 sao bốn cánh |
| vanh-tau-xa | mau | #0F1433 | Vành tàu mẹ gãy, một bóng khối |

Mọi lớp là hình vector tô một màu, không lớp nào là raster. Không có lớp `net` và `bong` vì nền xa không nét.

## Bốn phép kiểm

| Phép kiểm | Kết quả |
|---|---|
| Mở lại từ đĩa bằng PhotoCraft | Cả hai file mở được, đủ 4 nhóm và 7 lớp |
| Đổi màu `tinh-van/sang` | Chỉ vùng x 2250 đến 3175, y 0 đến 609 đổi |
| Tắt nhóm `vanh-tau-xa` | Chỉ vùng x 983 đến 2990, y 0 đến 599 đổi, bên dưới không thủng |
| Xuất lại PNG từ .pcraft và .psd | Cả hai lệch 0 px so với ảnh giao |

File .psd mới mở lại bằng PhotoCraft, chưa thử bằng Photoshop.

## Kiểm với Niamh cao khoảng 106 px (ảnh `ENV-01-thu-niamh.png`, khung góc trên phải)

| Tương phản với | #131938 | #1B1E45 | #232450 | #0F1433 |
|---|---|---|---|---|
| Da | 12.3 | 11.4 | 10.5 | 12.9 |
| Áo | 3.9 | 3.6 | 3.3 | 4.1 |
| Tóc | 3.4 | 3.1 | 2.9 | 3.5 |
| Đồ trong | 1.7 | 1.6 | 1.5 | 1.8 |

Các mảng nền chênh nhau 1.05 đến 1.18 so với màu nền chính, nên nền không tranh với người. 4 màu mảng lớn chiếm 99.7% ảnh, phần còn lại là sao và mép khử răng cưa.

Dựng lại: chạy `ENV-01-dung/hinh.ps1` rồi `bash dung.sh .` trong thư mục đó. Đổi màu ở dòng `$Mau`.

---

# Bản b (theo góp ý của Art Leader, dùng bản này)

File: `giao/ENV-01_b.png`, `nguon/ENV-01_b.pcraft`, `nguon/ENV-01_b.psd`. Bản a giữ nguyên.

Chỉ hai lớp trong nhóm `tinh-van` đổi hình. Màu, nền, sao và vành tàu giữ nguyên bản a. Tinh vân giờ là một mảng chính có mép quét chéo với hai khấc to nhỏ lệch nhau, thêm một mảng phụ sáng hơn ở góc trên phải với một khấc. Trong khung 1920 x 1080 ở góc trên phải thấy hai mép: một mép chính chéo xuống và một mép phụ ngắn.

| Phép kiểm | Kết quả |
|---|---|
| Mở lại từ đĩa bằng PhotoCraft | Cả hai file mở được, đủ 4 nhóm và 7 lớp, đều là hình vector |
| Đổi màu `tinh-van/sang` | Chỉ vùng x 2619 đến 3175, y 0 đến 504 đổi |
| Tắt nhóm `vanh-tau-xa` | Chỉ vùng x 983 đến 2990, y 0 đến 599 đổi, bên dưới không thủng |
| Xuất lại PNG từ .pcraft và .psd | Cả hai lệch 0 px so với ảnh giao |

Tương phản với Niamh như bảng của bản a vì màu không đổi. Ảnh thử: `ENV-01-thu-niamh-b.png`. Script dựng: `ENV-01-dung-b/`.
