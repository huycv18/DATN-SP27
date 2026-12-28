# Bộ hình nhẹ cho điện thoại (GD-151)

Người viết: Art Lead, 2026-12-29. GDM đã duyệt chất lượng. Đã có script xuất và script xếp gói, chưa xuất vào repo. Khuôn gói chờ Tech Lead chốt.

Kết luận: bộ nhẹ gộp được thành 16 gói theo vùng, cộng 26 hình lẻ và một bảng hình. Cả bản web lên 478 file, dưới trần 512. Cộng cỡ file thì phần tải trước Home khoảng 6,4 MB, dưới đích 10 MB. Chưa đo bằng trình duyệt trên điện thoại.

## Gói theo vùng

Mở MB là khi mở hết hình trong gói cùng lúc. Game chỉ mở hình quanh người nên số thật thấp hơn.

| Gói | Có gì | Hình | Tải (MB) | Mở (MB) |
|---|---|---|---|---|
| `tram-ngu` | Phòng ngủ KH01 | 13 | 0,19 | 10,2 |
| `tram-giua` | Trung tâm, và hình nhiều phòng trạm dùng chung | 103 | 0,62 | 27,4 |
| `tram-cua-kho` | KH02, KH03 | 31 | 0,42 | 18,9 |
| `tram-xuong` | KH04, KH05, KH06 | 109 | 0,97 | 43,3 |
| `tram-may` | KH13 | 60 | 0,43 | 18,6 |
| `tram-cang` | KH07 và đồ ở cảng | 81 | 0,89 | 36,3 |
| `ben` | Bến Ember, vỏ trạm nhìn từ ngoài | 119 | 1,87 | 57,6 |
| `ngoai-chung` | Đá, mảnh trôi, xác tàu, hố, lớp sâu | 104 | 2,57 | 99,9 |
| `ngoai-khu` | Tranh riêng của tám khu Vành đai ngoài | 45 | 1,94 | 27,9 |
| `ngoai-keel` | Keel | 16 | 0,68 | 23,3 |
| `cinder-ngoai` | Vỏ Cinder nhìn từ ngoài | 9 | 0,49 | 23,6 |
| `cinder-1` | C1, C2, và hình nhiều phòng Cinder dùng chung | 134 | 1,41 | 76,8 |
| `cinder-2` | C3, C5 | 77 | 0,99 | 50,4 |
| `cinder-3` | C6, C7 | 89 | 1,00 | 49,3 |
| `vat-sinh-vat` | Đồ rơi, dụng cụ, Driftlife | 54 | 0,27 | 4,1 |
| `boss` | Scrapmaw và lõi | 23 | 0,66 | 13,9 |
| Tổng | | 1.067 | 15,41 | 581,5 |

- Tám khu Vành đai ngoài gộp một gói, vì từng khu chỉ 0,16 tới 0,35 MB, tách ra tốn thêm bảy file mà không nhanh hơn mấy.
- Mở hết mọi gói `ngoai-*` cùng `vat-sinh-vat` là 155 MB, mở hết mọi gói `tram-*` cũng 155 MB. Cinder mở hết là 177 MB, chưa tính `cinder-ngoai`. Còn nhân vật và giao diện cộng thêm, nên đích 180 MB phải đo lúc chơi thật mới chắc.
- Hình nhúng dạng chữ trong gói JSON nặng thêm một phần ba so với cột Tải, trước khi máy chủ nén.

## Tải trước Home

| Phần | MB |
|---|---|
| Mã game, trang, phông, dữ liệu, bảng hình | 3,5 |
| Logo, một tranh splash, tranh Home | 0,7 |
| Hình 2D bốn người ở trạm | 1,1 |
| Gói `tram-ngu` và `tram-giua` dạng JSON | 1,1 |
| Tổng | 6,4 |

Số trên cộng từ cỡ file, mã chưa rút gọn vì máy này thiếu công cụ rút gọn. Chưa tính âm thanh 5 MB, thư viện 3D 2,3 MB và icon 0,5 MB: ba thứ này tải sau.

## 139 file không khai trong bảng

Script gom bản web (`artifact/gom.mjs`) chỉ lấy hình có trong bảng, nên 138 file đã nằm ngoài gói web sẵn, không cần loại gì thêm. File còn lại là logo, game có dùng. Tôi đã gom thử bản web và đối chiếu từng tên. 138 file giữ nguyên trong repo.

| Thư mục | File |
|---|---|
| `tam-concept/D` (tấm cũ) | 77 |
| `tam-concept/chan-dung` | 18 |
| `tam-concept/E` | 15 |
| Còn lại | 28 |

## Hình nào thu, hình nào giữ

| Nhóm | Cách xuất |
|---|---|
| Hình cảnh, mọi lớp | Nửa cỡ, còn 54 px mỗi u |
| Vật rời, Driftlife tấm cũ | Nửa cỡ nếu từ 108 px mỗi u, không thì giữ |
| Hình phủ nhân vật 3D, splash | Nửa cỡ |
| Tranh màn rộng từ 1000 px | Nửa cỡ, trừ hai dòng dưới |
| Tranh trạm `tram:hong`, `tram:da-sua`, nền trời | Giữ, mã vẽ theo cỡ thật của file nên thu là hỏng khung |
| Tấm nhiều ô: `*-2d`, Ingrid, Linh | Giữ, mã ghi cứng cỡ ô |
| Scrapmaw, bộ phận khớp, giao diện, icon, chân dung | Giữ, thu nữa là mờ |

Hình lẻ nửa cỡ (26 file, 0,95 MB): hình phủ 3D 8, splash 9, tranh màn 9. Hình giữ nguyên thì dùng chung file với bản PC.

## Chất lượng

Chạy game với hai bộ, chụp C2 và KH05 cùng chỗ (`art/C/31-hinh-dien-thoai/so-hai-bo.png`). Trên điện thoại vẽ 2 px thật mỗi px: C2 lệch thấy được 0,1% số điểm, KH05 0,7%. Các vùng khác chưa chụp. Bộ nhẹ không dùng cho PC.

## Cách dùng

- Xuất: `python -B -X utf8 art/C/31-hinh-dien-thoai/xuat_nho.py <thư mục ra> [phòng]`, cả bộ mất vài phút. Ra `anh/` cùng tên file và một `bang-anh.json` riêng, trong đó `pxPerU`, `anchorUp` của hình rời đã chia đôi. `px` của hình cảnh giữ cỡ gốc vì khung tính theo số đó.
- Xếp gói: `python -B -X utf8 art/C/31-hinh-dien-thoai/goi.py <thư mục ra>`, in bảng trên và ghi `goi.json` dạng `{ gói: [file] }`. Hình trùng từng byte chỉ ghi một tên. Có phòng mới mà chưa xếp vùng thì script dừng và báo tên phòng.
- Cân lại: `python -B -X utf8 art/C/31-hinh-dien-thoai/do.py [thư mục anh]`.
- Thử trong game không cần chép vào repo: `node tools/canh/chup_so.mjs <thư mục ra> <thư mục anh nhẹ>`.

## Phải chốt với Tech Lead

1. Khuôn gói. Đề xuất dùng đúng khuôn gói cảnh đang có: `anh/nho/<gói>.json` dạng `{ tên hình: dữ liệu }`, `gom.mjs` tự xuất lúc gói bản web, không commit hình. `noiHinh` trong `main.mjs` tra thêm hình nào ở gói nào.
2. Hình trùng từng byte: bảng nhẹ phải trỏ về một tên, như `gopTrung` trong `soat-hinh.mjs` đang làm với bản PC.
3. Mức Nhẹ máy đã tự thu hình cảnh còn nửa cỡ lúc mở (`nong.mjs`). Dùng cả hai cùng lúc không bị thu hai lần, vì mức đó tính theo `px` gốc trong bảng.
4. Tấm nhân vật nhiều ô mở ra 85 MB nếu nạp cả sáu người. Đề nghị chỉ nạp người đang chơi.
