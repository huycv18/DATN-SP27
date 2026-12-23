# Brief ART-17 - Ba hình thử môi trường cho greybox web (slug: the-novent)

Người giao: Art Leader, 2026-12-23, theo yêu cầu GDM chuyển từ Lead: dựng nền và map có hình thật trong greybox, chưa cần sinh vật. Người làm: phiên `art-bai-vo`. **Làm trước ART-03.**

## Mục tiêu
Ba file PNG nạp thẳng vào greybox web, thay hình cho 104 khối xác tàu và 19 thiên thạch tròn. Lead xem trong bản web rồi mới cho vẽ tiếp.

## Đọc trước
- `../projects/game-moi/ban-giao/art/quy-cach-nap-hinh.md`: cả file, là luật kỹ thuật
- `projects/the-novent/style-guide.md` mục 2 dòng 1, 3, 7 và mục 3
- Greybox đang chạy trên máy này: `http://127.0.0.1:8797/greybox-web/`, mở để xem cỡ và góc. Chỉ xem, không sửa code

## Ba hình

| File | Cỡ (px) | Nội dung | Phải đạt |
|---|---|---|---|
| `ENV-07_a.png` | 872 x 956, gồm mép trong suốt 4 px | Thiên thạch r = 2 u, h = 2,2 u, đã xiên theo góc camera. Khối vát mặt phẳng, sáng từ trên trái, mặt trái sáng hơn mặt phải. Tâm chân đế cách mép dưới khoảng 309 px | Chân lấp kín elip chân đế 864 x 610. Không nhô ra ngoài quá 54 px, nếu nhô thì nới khung và ghi lại số |
| `ENV-03_top_a.png` | 864 x 864 | Mặt trên xác tàu nhìn thẳng góc: tấm vỏ, đường ghép, vết xước nhẹ. Không lỗ thủng, đèn, chữ, để dành cho mảnh chắp. Ánh sáng đều | Ghép 3 x 3 không thấy đường nối |
| `ENV-03_side_a.png` | 864 x 540 | Mặt bên xác tàu nhìn thẳng góc, ánh sáng đều. Code tự làm tối trái, phải và cắt phía dưới | Ghép ngang 3 lần không thấy đường nối. Phần nhận diện nằm ở 1,2 u trên cùng (259 px), vì khối thấp nhất chỉ cao vậy |

Mã ENV-07 và ENV-03 GDM đã chốt 2026-12-23. Bốn mép của hai texture vẽ đơn giản, giữ file nguồn, để sau này vẽ được biến thể b ghép khít với a. Chưa vẽ b.

## Cách vẽ
- Xác tàu họ `#364272`, `#4E5A8A`, thiên thạch xanh xám cùng họ. Giao đủ sáng, code tự giảm sáng.
- Môi trường không viền. Không vẽ bóng rơi. Không airbrush.
- Mặt lớn để trống, chi tiết thưa. Code cho mỗi khối lệch điểm bắt đầu, nhưng 96 trên 104 khối dài hơn 4 u và 33 khối dài hơn 12 u, nên một khối dài vẫn lặp trong chính nó (Tech Lead đếm). Vì vậy **không đặt chi tiết quá nổi** (chữ, lỗ lớn, vệt màu lạ), nhìn vào sẽ thấy lặp.
- Không màu slot, vàng, đỏ, `#EDEBE0`, `#7CFC3A`. Không logo, chữ, cờ.

## Đầu ra, ghi vào `C/06-moi-truong/art-17/`
1. Ba file trên và file nguồn.
2. `thu-ghep.png` 1920x1080: tự ghép hai texture lên 4 khối hộp cỡ khác nhau theo góc camera, có mặt trái 82%, mặt phải 56%, có một khối dài 12 u để xem độ lặp, thêm 3 thiên thạch cỡ khác nhau, nền `#121236`, bóng người cao 108 px. Thêm bản xám.
3. `lap.png`: mặt trên ghép 3 x 3, mặt bên ghép ngang 3.
4. `ghi-chu.md`: bảng giao file đúng mẫu mục 5 của quy cách, chỗ khó vẽ, chỗ còn xấu.

Chưa chép vào `greybox-web/anh/`. Art Leader kiểm xong mới chép.

## Tiêu chí xong
- Đúng cỡ file, hai cạnh chia hết cho 4, nền trong suốt sạch không viền trắng.
- Ở ảnh ghép 1280x720 phân biệt ngay xác tàu với đá, và bóng người nổi hơn cả hai.

## Giới hạn
Chưa vẽ mảnh chắp (mục 3b), biến thể, L0, L2 đến L4. Không commit, không push.
