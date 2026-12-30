# Màn menu theo bản 6 của Thơ (GD-194)

Lead chọn bản của Thơ ngày 2026-12-30. Mẫu gốc: `origin/feature/artist`, `art/C/08-ui-art/menu-chinh/menu-v6.png`. Xem trước: `to-menu.png`.

| File trong `xuat/` | Cỡ | Dùng để |
|---|---|---|
| `menu-nen.webp` | 1920 x 1080, 93 KB | Nền máy tính, không chữ |
| `menu-nen-nhe.webp` | 1280 x 720, 39 KB | Nền điện thoại, cùng tranh |
| `menu-net-phan.webp` | 760 x 50 | Nét phấn trắng dưới logo |
| `menu-vet-chon.webp` | 530 x 80 | Vệt tím sau mục đang chọn |
| `menu-gach-cam.webp` | 220 x 30 | Gạch cam dưới chữ đang chọn |
| `menu-mui-ten.webp` | 40 x 36 | Mũi tên trước mục đang chọn |
| `vi-tri.json` | | Bảng dưới đây, dạng máy đọc |

Logo dùng `anh/the-novent-logo.png` sẵn có trong game.

## Nền

`object-fit: cover; object-position: 100% 60%`, màu nền `#07091E` phía sau. Từ 16:9 tới 3:1 đều phủ kín và bình kính thấy trọn từ nắp tới đế, không cần vẽ nối.

## Vị trí và cỡ chữ

Máy tính tính theo khung 1920 x 1080, điện thoại tính theo CSS px. y là tâm dòng chữ.

| | 1920 x 1080 | 844 x 390 | 750 x 260 |
|---|---|---|---|
| Logo x, y, rộng | 150, 300, 690 | 44, 62, 300 | 44, 18, 250 |
| Nét phấn, góc trái trên | 116, 377 | 29, 95 | 31, 45 |
| Tỉ lệ các hình nét | 1 | 0,62 | 0,55 |
| Chơi tiếp: y, cỡ, cao vùng bấm | 459, 40, 60 | 142, 25, 46 | 82, 23, 42 |
| Dòng phụ: y, cỡ | 513, 22 | 170, 15 | 109, 14 |
| Thế giới mới: y, cỡ, cao vùng bấm | 565, 30, 56 | 206, 19, 44 | 138, 18, 40 |
| Cách chơi: y | 621 | 250 | 178 |
| Cài đặt: y | 677 | 294 | 218 |

Riêng nét phấn, chiều ngang co theo logo (rộng logo chia 690), chiều cao theo tỉ lệ hình nét.

Ba dòng cuối cùng cỡ chữ và vùng bấm. Chữ Montserrat: Chơi tiếp và mục đang chọn 700, còn lại 500.

## Màu và mục đang chọn

- Chữ thường `#F3EFE6`, đang chọn `#FBA526`, dòng phụ `#B0B0CC`. Tương phản thấp nhất đo được 6,4.
- Mục đang chọn lùi vào 48 x tỉ lệ. So với mép trái cột chữ và tâm dòng (nhân tỉ lệ): vệt tím ở (-60, -40), mũi tên ở (-3, -18). Gạch cam bắt đầu trước chữ 18, mép trên thấp hơn tâm dòng 0,35 lần cỡ chữ, kéo ngang tới dài hơn chữ 40.
- Dòng phụ luôn thẳng hàng với dòng trên nó.
- Chưa có ván lưu: dòng đầu là Bắt đầu, không có Thế giới mới, hai dòng còn lại dời lên một hàng.
- Máy có tai thỏ bên trái: cộng `env(safe-area-inset-left)` vào x của cả cột chữ.

## Khác bản của Thơ

- Bỏ Tham gia và Thoát, thêm Cách chơi (GDM quyết).
- Phông Montserrat của game thay Space Grotesk.
- Dòng phụ và ba mục dưới to hơn chút, giãn hơn để dễ bấm.
- Hai góc phím bấm ở đáy phải dùng thanh phím sẵn có của game, chưa vẽ trong mẫu.
