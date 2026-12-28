# Bộ hình nhẹ cho điện thoại (GD-151)

Người viết: Art Lead, 2026-12-29. GDM đã duyệt chất lượng, Tech Lead đã chốt khuôn gói. Phần Art xong, Dev 2 nối vào `gom.mjs` và `main.mjs` ở bước 4 của GD-151. Không xuất hàng loạt, không commit hình sinh ra.

Kết luận: bộ nhẹ gồm 44 gói và một bảng hình, tải hết 26,9 MB. Cả bản web lên khoảng 480 file, dưới trần 512. Cộng cỡ file thì phần tải trước Home khoảng 6,1 MB nếu chỉ nạp người đang chọn, 7,8 MB nếu nạp cả bốn người, đều dưới đích 10 MB. Chưa đo bằng trình duyệt trên điện thoại.

## Khuôn gói (Tech Lead chốt 2026-12-29)

- `anh-nho/bang-anh.json` và `anh-nho/goi/<tên gói>.json`, mỗi gói là `{ "tên hình": "data:image/webp;base64,..." }` như `anh/canh/<cảnh>.json`. Tối đa 45 gói, gói quá 5 MB thì tách. Script dừng khi vượt một trong hai mức.
- Chọn lúc mở trang theo màn chạm. Trên máy tính ép thử bằng `?hinh=nho`.
- Hình cảnh giữ đúng 32 gói như bản PC, trong gói bỏ phần `canh/<cảnh>/` ở đầu tên. Hình rời ghi đủ đường dẫn.

12 gói hình rời, Art giữ ở `art/C/31-hinh-dien-thoai/xep-goi.json`:

| Gói | Có gì | Hình | MB trong gói |
|---|---|---|---|
| `home` | Tranh Home, thẻ trạm, dáng đứng lúc chọn người | 10 | 0,77 |
| `viet`, `niamh`, `jonas`, `mei` | Hình phủ 3D và tấm nhiều ô của từng người | 4 mỗi gói | 0,47 tới 0,73 |
| `nguoi-tram` | Chân dung, Ingrid và Linh trên trạm, Tikko | 13 | 0,62 |
| `tranh-man` | Tranh trạm, bản đồ, khoang, các buổi tối | 23 | 2,49 |
| `cang` | Đồ ở cảng | 24 | 0,10 |
| `ngoai-troi` | Đá, xác tàu, mảnh trôi, hố, lớp sâu, vỏ trạm và vỏ Cinder | 106 | 4,26 |
| `vat-roi` | Đồ rơi, dụng cụ, buồng cứu hộ | 35 | 0,27 |
| `sinh-vat` | Driftlife | 18 | 0,12 |
| `scrapmaw` | Scrapmaw và lõi | 23 | 0,88 |

Gói cảnh nặng nhất: `mon` 3,25, `BEN-EMBER` 2,20, `C2` 1,36. Các gói cảnh khác dưới 0,8 MB.

**Hình không gói.** Splash và logo do `index.html` gọi thẳng trước khi có mã, còn giao diện và icon đã được `gom.mjs` nhúng sẵn. Cả bốn dùng chung với bản PC.

## Bộ nhớ khi mở hết hình của một nơi

Game chỉ mở hình quanh người nên số thật thấp hơn. Chưa gồm nhân vật và giao diện.

| Nơi | MB |
|---|---|
| Trạm, mọi phòng | 155 |
| Vành đai ngoài, cả đồ rơi và Driftlife | 155 |
| Cinder, mọi phòng | 177 |
| Bến Ember | 58 |

Đích 180 MB phải đo lúc chơi thật mới chắc.

## 138 file không khai trong bảng

Script gom bản web chỉ lấy hình có trong bảng, nên 138 file này vốn đã nằm ngoài gói web và cũng không vào bộ nhẹ. Tên từng file, cỡ và chỗ khác trong repo có nhắc tới: `art/C/31-hinh-dien-thoai/khong-khai.txt`. Tech Lead soát mã, Lead đồng ý rồi mới xóa. Tới lúc đó giữ nguyên.

## Hình nào thu, hình nào giữ

| Nhóm | Cách xuất |
|---|---|
| Hình cảnh, mọi lớp | Nửa cỡ, còn 54 px mỗi u |
| Vật rời, Driftlife tấm cũ | Nửa cỡ nếu từ 108 px mỗi u, không thì giữ |
| Hình phủ nhân vật 3D | Nửa cỡ |
| Tranh màn rộng từ 1000 px | Nửa cỡ, trừ hai dòng dưới |
| Tranh trạm `tram:hong`, `tram:da-sua`, nền trời | Giữ, mã vẽ theo cỡ thật của file nên thu là hỏng khung |
| Tấm nhiều ô: `*-2d`, Ingrid, Linh | Giữ tới khi Dev 2 sửa mã đọc cỡ ô từ bề rộng hình, lúc đó thu nốt |
| Scrapmaw, bộ phận khớp, giao diện, icon, chân dung | Giữ, thu nữa là mờ |

## Chất lượng

Chạy game với hai bộ, chụp C2 và KH05 cùng chỗ (`art/C/31-hinh-dien-thoai/so-hai-bo.png`). Trên điện thoại vẽ 2 px thật mỗi px: C2 lệch thấy được 0,1% số điểm, KH05 0,7%. Các vùng khác chưa chụp. Bộ nhẹ không dùng cho PC.

## Cách dùng

- Xuất: `python -B -X utf8 art/C/31-hinh-dien-thoai/xuat_nho.py <thư mục ra> [phòng]`, cả bộ mất vài phút. Ra `anh/` cùng tên file và một `bang-anh.json` riêng, trong đó `pxPerU`, `anchorUp` của hình rời đã chia đôi. `px` của hình cảnh giữ cỡ gốc vì khung tính theo số đó.
- Đóng gói: `node art/C/31-hinh-dien-thoai/goi.mjs <thư mục ra> [thư mục anh-nho]`, không có thư mục cuối thì chỉ in bảng cân. Dev gọi thẳng được hàm `dongGoi(bang, doc, them)`, hàm này dùng lại `gopTrung` của bản PC. Có hình mới chưa xếp gói, hoặc mẫu không khớp hình nào, thì script dừng và báo tên.
- Cân lại: `python -B -X utf8 art/C/31-hinh-dien-thoai/do.py [thư mục anh]`.
- Thử trong game không cần chép vào repo: `node tools/canh/chup_so.mjs <thư mục ra> <thư mục anh nhẹ>`.

## Lưu ý cho Dev 2

- Mức Nhẹ máy đã tự thu hình cảnh còn nửa cỡ lúc mở (`nong.mjs`). Dùng cả hai cùng lúc không bị thu hai lần, vì mức đó tính theo `px` gốc trong bảng.
- Bảng nhẹ không chạy qua `gopNho`: hình nhỏ đã nằm trong gói hình rời, chạy nữa là sai gói.
- `goi.mjs` bỏ `icons` và `giaoDien` khỏi bảng khi cân. Lúc nối vào `gom.mjs` thì đưa bảng đã nhúng hai phần này như bản PC.
