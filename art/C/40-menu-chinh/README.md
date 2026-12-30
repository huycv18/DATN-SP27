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

## Lớp để làm động (GD-200)

`python -B -X utf8 tach.py` cắt từ đúng tranh nền. Từ GD-203 lớp Driftlife và lớp tắt đèn làm ở cỡ gấp đôi: mép mảng và nét viền dựng lại bằng code, dáng và màu lấy từ tranh. So nét ở mật độ máy thật: `to-net-doi.png` (bản 158, bản mới trên điện thoại 3x, bản mới trên màn 2560). Xem mẫu chuyển động: `xem-dong.webp`, tờ soi: `to-dong.png`.

| File trong `xuat-dong/` | Cỡ | Là gì |
|---|---|---|
| `menu-nen.webp` | 1920 x 1080, 82 KB | Nền không còn Driftlife, máy tính và điện thoại dùng chung. Tranh của Thơ chỉ có cỡ này, không có nguồn lớn hơn |
| `menu-dong.webp` | 1024 x 447, 79 KB | Atlas mọi lớp, máy tính và điện thoại dùng chung |
| `vi-tri-dong.json` | 4 KB | Ô trong atlas, chỗ đặt, tâm xoay, điểm tóe lửa. Mọi số theo khung 1920 x 1080 |

- Thứ tự vẽ: nền, `sang-binh`, con ở xa, khói và bụi, ba con gần, lớp tắt đèn, tia lửa. Cắt khói và bụi trong khung `binh`.
- Mỗi con có ba mảnh, vẽ hai cánh trước rồi tới thân. Cánh xoay quanh `truc`, trong khoảng 10 độ. Hơn nữa thì hở gốc cánh.
- Con ở xa dùng chung bộ `xa-*`, đặt ở hai chỗ trong mục `xa` (`to`: phóng, `lat`: lật ngang).
- `sang-binh` cộng sáng (screen hoặc lighter), độ đậm 0 tới 0,3. `to` là 4 nghĩa là phóng gấp bốn khi đặt.
- `tat-*` phủ thường. Độ đậm 0 là đèn sáng như tranh, 1 là tắt hẳn. Đèn đế nên dao động 0 tới 0,35, đèn thùng và màn hình thỉnh thoảng chớp.
- Hình trong atlas vẽ gấp đôi: `to` là 0,5, tức đặt lên nền với nửa số điểm ảnh của ô. `tai` và `truc` vẫn theo khung 1920.
- Canvas phải vẽ đúng mật độ điểm ảnh của máy, vẽ nửa cỡ rồi kéo lên thì vẫn vỡ.
- Nền phải vào game cùng lúc với atlas, vào trước thì bình trống.
- Bật giảm chuyển động: vẽ ba con đứng yên ở `tai`, bỏ chớp và lửa.
