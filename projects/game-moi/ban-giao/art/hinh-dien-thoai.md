# Bộ hình nhẹ cho điện thoại (GD-151)

Người viết: Art Lead, 2026-12-29. Đã có script và đã thử, chưa xuất vào repo. Khuôn file chờ Tech Lead chốt.

Kết luận: bộ nửa cỡ giảm một nửa dung lượng tải và gần hai phần ba bộ nhớ hình, nhìn trên điện thoại không khác bộ gốc.

| | Bộ gốc | Bộ nhẹ |
|---|---|---|
| Tải hết | 50,0 MB | 25,0 MB |
| Mở hết cùng lúc | 2.530 MB | 912 MB |
| Phòng nặng nhất, C2 | 252 MB | 63 MB |
| Bến Ember | 203 MB | 51 MB |

Game chỉ mở hình quanh người nên không bao giờ mở hết. Số thật lúc chơi chưa đo.

## Từng nhóm

| Nhóm | File | Tải, gốc và nhẹ (MB) | Mở, gốc và nhẹ (MB) | Cách xuất |
|---|---|---|---|---|
| Cảnh: ngoài vách | 196 | 11,1 và 4,3 | 685 và 171 | Nửa cỡ, còn 54 px mỗi u |
| Cảnh: lớp đèn | 291 | 2,2 và 1,0 | 504 và 126 | Nửa cỡ |
| Cảnh: sàn, nền | 125 | 6,9 và 2,7 | 352 và 88 | Nửa cỡ |
| Vật rời, khối | 168 | 5,6 và 3,5 | 210 và 121 | Nửa cỡ nếu từ 108 px mỗi u, không thì giữ |
| Cảnh: lớp sâu | 57 | 7,6 và 2,4 | 141 và 35 | Nửa cỡ |
| Cảnh: vật L1 | 229 | 3,1 và 1,5 | 140 và 35 | Nửa cỡ |
| Tranh màn, chân dung | 46 | 4,2 và 2,2 | 127 và 59 | Rộng từ 1000 px thì nửa cỡ |
| Nhân vật | 16 | 2,5 và 1,8 | 112 và 92 | Hình phủ 3D nửa cỡ, tấm nhiều ô giữ |
| Splash | 12 | 1,2 và 0,3 | 84 và 21 | Nửa cỡ |
| Sinh vật, tấm cũ và bộ phận | 42 | 1,0 và 0,8 | 31 và 19 | Driftlife tấm cũ nửa cỡ. Scrapmaw và bộ phận khớp giữ |
| Giao diện, icon | 211 | 1,6 và 1,6 | 39 và 39 | Giữ |
| Không khai trong bảng | 139 | 3,1 và 3,1 | 106 và 106 | Giữ. Phần lớn là tấm cũ ở `tam-concept/`, nghi game không dùng, soát lại trước khi gói |

## Chất lượng

Chạy game với hai bộ, chụp C2 và KH05 cùng chỗ (`art/C/31-hinh-dien-thoai/so-hai-bo.png`). Trên điện thoại vẽ 2 px thật mỗi px: C2 lệch thấy được 0,1% số điểm, KH05 0,7%. Bộ nhẹ không dùng cho PC.

## Cách dùng

- Xuất: `python -B -X utf8 art/C/31-hinh-dien-thoai/xuat_nho.py <thư mục ra> [phòng]`, cả bộ mất vài phút. Ra `anh/` cùng tên file và một `bang-anh.json` riêng, trong đó `pxPerU`, `anchorUp` của hình rời đã chia đôi. `px` của hình cảnh giữ cỡ gốc vì khung tính theo số đó.
- Cân lại: `python -B -X utf8 art/C/31-hinh-dien-thoai/do.py [thư mục anh]`.
- Thử trong game không cần chép vào repo: `node tools/canh/chup_so.mjs <thư mục ra> <thư mục anh nhẹ>`.

## Phải chốt với Tech Lead

1. Mức Nhẹ máy đã tự thu hình cảnh còn nửa cỡ lúc mở (`nong.mjs`), nên riêng bộ nhớ của hình cảnh thì bật mức này là đủ. Bộ nhẹ thêm ba thứ mức đó không làm: tải nhẹ một nửa, không phải mở cỡ gốc rồi mới thu, và thu cả hình rời với hình phủ nhân vật. Dùng cả hai cùng lúc không bị thu hai lần, vì mức Nhẹ máy tính theo `px` gốc trong bảng.
2. Để bộ nhẹ ở đâu và chọn lúc nào. Đề xuất: thư mục `anh-nho/` cùng tên file, chọn lúc mở trang theo màn chạm, xuất lúc gói bản web chứ không commit 1.500 file.
3. Tấm nhân vật nhiều ô (`*-2d`, Ingrid, Linh) ghi cứng cỡ ô trong mã. Nhóm này mở ra 85 MB, hình phủ 3D chỉ 27 MB. Thu được nếu mã đọc cỡ ô từ hình, hoặc chỉ nạp người đang chơi.
