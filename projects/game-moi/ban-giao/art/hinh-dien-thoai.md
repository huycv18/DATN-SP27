# Bộ hình nhẹ cho điện thoại (GD-151)

Người viết: Art Lead, 2026-12-29. GDM đã duyệt chất lượng, Tech Lead đã chốt khuôn gói. Phần Art xong, Dev 2 nối vào `gom.mjs` và `main.mjs` ở bước 4 của GD-151. Không xuất hàng loạt, không commit hình sinh ra.

Kết luận: bộ nhẹ gồm 23 gói theo vùng, một mục lục và một bảng hình, tải hết 26,4 MB. Không có file hình lẻ nào thêm vào bản web. Cả bản web lên khoảng 460 file, dưới trần 512. Cộng cỡ file thì phần tải trước Home khoảng 6,3 MB nếu chỉ nạp người đang chọn, 7,6 MB nếu nạp cả bốn người, đều dưới đích 10 MB. Chưa đo bằng trình duyệt trên điện thoại.

## Khuôn gói (Tech Lead chốt 2026-12-29)

- Chỗ để: `anh/nho/`. Có `<gói>.json` dạng `{ tên hình: data URI }`, `goi.json` dạng `{ gói: [tên hình] }` và `bang-anh.json`. Gói quá 5 MB thì script dừng để tách.
- Tên hình ghi đủ đường dẫn, là tên đại diện của nhóm hình trùng từng byte sau `gopTrung`. Mỗi hình chỉ nằm ở một gói.
- Chọn lúc mở trang theo màn chạm. Trên máy tính ép thử bằng `?hinh=nho`.

Art giữ file xếp gói ở `art/C/31-hinh-dien-thoai/xep-goi.json`. Cột Mở là khi mở hết hình trong gói cùng lúc.

| Gói | Có gì | Hình | Gói (MB) | Mở (MB) |
|---|---|---|---|---|
| `home` | Tranh Home, thẻ trạm, dáng đứng lúc chọn người | 10 | 0,77 | 9,8 |
| `viet`, `niamh`, `jonas`, `mei` | Hình phủ 3D và tấm nhiều ô của từng người | 4 mỗi gói | 0,37 tới 0,54 | 13 tới 14 |
| `nguoi-tram` | Chân dung, Ingrid và Linh trên trạm, Tikko | 17 | 0,64 | 18,2 |
| `tranh-man` | Tranh trạm, bản đồ, khoang, các buổi tối | 23 | 2,49 | 48,8 |
| `tram-ngu` | KH01 | 13 | 0,26 | 10,2 |
| `tram-giua` | Trung tâm | 103 | 0,83 | 27,4 |
| `tram-cua-kho` | KH02, KH03 | 31 | 0,56 | 18,9 |
| `tram-xuong` | KH04, KH05, KH06 | 109 | 1,30 | 43,3 |
| `tram-may` | KH13 | 60 | 0,57 | 18,6 |
| `tram-cang` | KH07 và đồ ở cảng | 81 | 1,19 | 36,3 |
| `ben` | Bến Ember, vỏ trạm nhìn từ ngoài | 119 | 2,50 | 57,6 |
| `ngoai-chung` | Đá, xác tàu, mảnh trôi, hố, lớp sâu, buồng cứu hộ | 92 | 2,78 | 92,6 |
| `ngoai-khu` | Tranh riêng của tám khu Vành đai ngoài | 57 | 3,25 | 35,2 |
| `ngoai-keel` | Keel | 16 | 0,91 | 23,3 |
| `cinder-ngoai` | Vỏ Cinder nhìn từ ngoài | 9 | 0,65 | 23,6 |
| `cinder-1` | C1, C2 | 134 | 1,88 | 76,8 |
| `cinder-2` | C3, C5 | 77 | 1,33 | 50,4 |
| `cinder-3` | C6, C7 | 89 | 1,34 | 49,3 |
| `vat-sinh-vat` | Đồ rơi, dụng cụ, Driftlife | 50 | 0,35 | 4,1 |
| `boss` | Scrapmaw và lõi | 23 | 0,88 | 13,9 |

**Hình để ngoài gói.** Trong 26 hình lẻ của bản trước, 17 hình đã vào gói. Chín lớp tranh splash thì bỏ bản nhẹ, dùng luôn file của bản PC.

| Nhóm | Vì sao không vào gói |
|---|---|
| Splash, logo | `index.html` gọi thẳng trước khi có mã, lúc đó chưa đọc được gói |
| Giao diện, icon | `gom.mjs` đã nhúng sẵn vào CSS, bảng hình và `icon.json` |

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
| Tấm 2D của bốn người chơi (`*-2d`) | Ba phần tư, 144 px một ô. Điện thoại vẽ một ô cỡ 130 tới 145 px nên nửa cỡ thì mờ. Mã đọc cỡ ô từ bề rộng hình (18f08a59) |
| Tấm nhiều ô của Ingrid, Linh | Giữ, `src/tram/ve.mjs` vẫn cắt ô theo cỡ px ghi trong mã |
| Scrapmaw, bộ phận khớp, giao diện, icon, chân dung | Giữ, thu nữa là mờ |

Hình phải giữ nguyên cỡ dù to nằm ở `GIU_CO` trong `xuat_nho.py`, mỗi dòng kèm lý do. Tên trong danh sách không còn khớp hình nào thì script dừng.

## Chất lượng

Chạy game với hai bộ, chụp C2 và KH05 cùng chỗ (`art/C/31-hinh-dien-thoai/so-hai-bo.png`). Trên điện thoại vẽ 2 px thật mỗi px: C2 lệch thấy được 0,1% số điểm, KH05 0,7%. Bốn người chơi cũng đã chụp ở hai chỗ đó: bản 3D không thấy khác, bản 2D mềm hơn một chút. Các vùng khác chưa chụp. Bộ nhẹ không dùng cho PC.

## Cách dùng

- Xuất: `python -B -X utf8 art/C/31-hinh-dien-thoai/xuat_nho.py <thư mục ra> [phòng]`, cả bộ mất vài phút. Ra `anh/` cùng tên file và một `bang-anh.json` riêng, trong đó `pxPerU`, `anchorUp` của hình rời đã chia đôi. `px` của hình cảnh giữ cỡ gốc vì khung tính theo số đó.
- Đóng gói: `node art/C/31-hinh-dien-thoai/goi.mjs <thư mục ra> [thư mục anh/nho]`, không có thư mục cuối thì chỉ in bảng cân. Dev gọi thẳng được hàm `dongGoi(bang, doc, them)`, hàm này dùng lại `gopTrung` của bản PC. Có hình mới chưa xếp gói, hoặc mẫu không khớp hình nào, thì script dừng và báo tên.
- Cân lại: `python -B -X utf8 art/C/31-hinh-dien-thoai/do.py [thư mục anh]`.
- Thử trong game không cần chép vào repo: `node tools/canh/chup_so.mjs <thư mục ra> <thư mục anh nhẹ>`.

## Lưu ý cho Dev 2

- Mức Nhẹ máy đã tự thu hình cảnh còn nửa cỡ lúc mở (`nong.mjs`). Dùng cả hai cùng lúc không bị thu hai lần, vì mức đó tính theo `px` gốc trong bảng.
- Bảng nhẹ không chạy qua `gopNho`: hình nhỏ đã nằm trong gói theo vùng, chạy nữa là sai gói.
- `goi.mjs` bỏ `icons` và `giaoDien` khỏi bảng khi cân. Lúc nối vào `gom.mjs` thì đưa bảng đã nhúng hai phần này như bản PC.
