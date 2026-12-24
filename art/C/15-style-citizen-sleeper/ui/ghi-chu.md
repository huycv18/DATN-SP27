# UI theo cách vẽ nhân vật Citizen Sleeper (2026-12-23)

> **Bản cũ, không dùng nữa.** Chuẩn giao diện từ 2026-12-24 là `../../18-ui/` (Lead duyệt). Hình, màu, phông, nhân vật trong thư mục này đã lỗi thời. Giữ lại để tra cách làm.

Vai `art-ui`, làm trực tiếp với artist. Trạng thái: **chờ artist chọn**. Chưa duyệt, chưa qua art-critic, chưa commit. Hướng concept của artist, trình Lead sau.

Khung, nút, thanh, nhãn và chữ **dựng bằng code** (`muc.py`, `dung_ui_cs.py`), không sinh ảnh. Nhân vật và nền trong các màn là **ảnh AI** của phiên khác, phải khai báo nếu dùng trong game.

Dựng lại từ gốc repo:

```powershell
python -X utf8 -I art/C/15-style-citizen-sleeper/ui/dung_ui_cs.py
```

## Bản trình

| File | Là gì |
|---|---|
| `to-so-sanh-1920x1080.png` | Tờ so sánh: 4 màn mốc và mới, Oxy 3 mức (có bản bỏ màu), nút 4 trạng thái |
| `man-hud-1080.png`, `man-hud-thap-1080.png`, `man-hud-nguy-1080.png` | HUD trong game, Oxy đầy, thấp, nguy hiểm |
| `man-hop-thoai-1080.png` | Hộp thoại Ingrid ở xưởng |
| `man-menu-1080.png` | Menu chính |
| `man-ho-so-1080.png` | Hồ sơ Niamh |
| `png/` | Từng món nền trong: khung panel, nút chính và phụ (thường, trỏ, bấm, khóa), thanh Oxy, thanh túi, tấm đo, chân dung Việt, nhãn tên, phím, cụm HUD ghép đủ chữ |
| `kiem-720p.png`, `kiem-may.txt` | Kiểm 1280x720 và kiểm máy |

## Học gì từ UI của Citizen Sleeper (xem ảnh trên Steam, chỉ học cách làm)

| # | Điều rút ra | Áp ở đây |
|---|---|---|
| 1 | Nét tay và chi tiết dồn ở nhân vật, khung UI phẳng và lùi lại | Lòng khung phẳng, nét chỉ ở viền, đường may, góc |
| 2 | Tên rất to, đậm, đứng sát nhân vật, kèm một dòng nhỏ | Hồ sơ giữ tên to |
| 3 | Một màu nhấn cho thứ đang chọn, phần còn lại trung tính | Cam là màu thao tác chính |
| 4 | Trạng thái không chỉ bằng màu (họ dùng khấc rời và chữ) | Oxy nguy: đổi hình bằng sọc, vết nứt, tam giác cảnh báo, vạch quanh chân dung, viền màn |
| 5 | Kẻ mảnh, dấu góc như bản vẽ kỹ thuật | Đường may nét đứt, đinh tán, dấu x nhỏ |

Chất nét lấy từ nhân vật của mình: mực navy hơi rung, bóng một mảng đổi sắc, trắng `#F3EFE6`, hạt giấy, đinh tán và ống gân như hộp ngực bộ đồ.

## Kiểm máy

| Kiểm | Kết quả |
|---|---|
| Chữ nhỏ nhất | 18 px ở 1080p, 12 px ở 720p |
| Tương phản chữ và nền thấp nhất | 4,83 (81 dòng chữ, 0 dòng dưới 4,5) |
| Oxy nguy khi bỏ màu | Nhận ra được, xem dải xám trong tờ so sánh |

## Phần tạm trong các màn

| Màn | Đang tạm |
|---|---|
| HUD | Nền `../map/01-ember-mooring-v2-1.png` (phiên map đang vẽ). Việt `viet-ngoai-d1-1` |
| Hộp thoại | Cả nền xưởng và Ingrid là bản cũ 12-10, chưa có bản theo style mới |
| Menu | Nền `ember-cs-v2`, Việt `viet-ngoai-d1-1`, Niamh `niamh-ngoai-v3-mau` |
| Hồ sơ | Niamh `niamh-ngoai-v3-mau`. Mặt Mei, Jonas cắt từ ảnh cũ v24 |

## Khác ảnh mốc

| Chỗ | Đổi | Vì sao |
|---|---|---|
| Menu | Nhân vật đứng cạnh máy tính bảng, không còn cầm | Máy bảng vẽ lại, tay trong tranh cũ không khớp. Cần phiên vẽ key art nếu giữ dáng cầm |
| Menu | Logo mới THENOVENT artist đưa 2026-12-23 (lấy từ `../poster/logo.py`) | Quyết định mới nhất |
| Khung, hộp thoại | Lòng trắng giấy, chữ navy (mốc: lòng navy, chữ trắng) | Giống mảng trắng của bộ đồ, tương phản cao |
| HUD | Thêm ống gân từ chân dung sang tấm Túi, tên VIỆT thành nhãn may | Chi tiết lấy từ bộ đồ |
| Hồ sơ | Mảng hồng đậm một nấc `#B8247F` | Chữ trắng trên `#D6309B` chỉ đạt khoảng 4,4 |

## Chưa làm, còn lỗi

- Chỉ có nút chính và nút phụ. Toggle, slider, checkbox, tab, ô item, focus tay cầm của bộ 12-10 chưa vẽ lại.
- PNG xuất đúng cỡ, **chưa 9-slice**: nét rung và hạt sẽ méo nếu Unity kéo giãn. Cần cỡ cố định, hoặc vẽ lại cạnh kiểu lặp được.
- Nét dựng bằng code đều tay hơn nét trên nhân vật. Chốt hướng rồi artist nên vẽ tay lại khung chính.
- Mép cắt nhân vật còn vài đốm sáng nhỏ (ảnh tạm, chưa tách tay).
- Màu hồng Niamh chưa chốt giữa `#D6309B` và `#FC2977`.
