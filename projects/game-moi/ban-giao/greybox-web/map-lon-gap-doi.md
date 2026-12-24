# Vành đai ngoài lớn gấp đôi

Đã thay bằng [map-gap-bon.md](map-gap-bon.md) ngày 2026-12-24.

Lead 2026-12-24: "map cần làm lớn hơn nữa". GDM hiểu là vùng chơi có nội dung của map ngoài. Khoảng trống quanh viền đã nới ngày 23/12 và giữ nguyên. Station Cinder và Station Ember giữ cỡ cũ. Mọi số dưới đây là PROPOSED.

## Số mới

| Thứ | Cũ | Mới |
|---|---|---|
| Lưới chunk 40 x 24 u | 4 cột x 3 hàng | 6 cột x 4 hàng, thêm một hàng ở phía bắc |
| Vùng chơi | 160 x 72 u | 240 x 96 u, gấp đôi diện tích |
| Khu Gần, Giữa, Xa | Cột 1. Cột 2, 3. Cột 4 | Cột 1, 2. Cột 3, 4. Cột 5, 6 |
| Recovery Corridor | y từ 0 đến 72 | y từ 0 đến 96 |
| Rạn vụn | x từ 160 đến 168 | x từ 240 đến 248, y từ 0 đến 96 |
| Ember Mooring, cửa khí | Cột 1, y từ 24 đến 48 | Giữ nguyên tọa độ |
| Lối vào Cinder | Cột 3, y từ 48 đến 72 | Giữ nguyên tọa độ. Phía bắc vẫn đóng |
| Ô động | 10 | 22 |
| Kho chunk | 16, mỗi chunk tối đa 1 lần | 16 chunk và bản lật bắc nam của chúng. Mỗi bản tối đa 1 lần, bản gốc và bản lật không đứng kề nhau |
| Mật độ vật khai thác và Driftlife | Như nhau ở mọi khu | Nhân 0,6 ở Gần, 0,8 ở Giữa, 1,4 ở Xa. Rải đều thì người chơi đầy túi ở khu Gần, không ra tới khu Xa. Ember Mooring không nhân |
| Oxygen Cache | 1, ở Giữa hoặc Xa | 2, một ở Giữa, một ở Xa |
| Recall Beacon | Theo luật cũ | Theo luật cũ, luôn có một Beacon ở khu Xa |

Lật bắc nam để có thêm chỗ lạ mà Art không phải vẽ thêm chunk nào. Khối đặt xoay góc lệch chỉ lật vị trí, giữ góc xoay để dùng lại sprite. Giữ tọa độ Cinder để quãng kéo buồng của Ingrid và Linh không đổi.

## Phải còn đúng

- Chuyến chương 1 dài 4 đến 6 phút (LOCKED D-EXP-66).
- Thất bại dưới 5% khi cẩn thận, 15 đến 40% khi tham (LOCKED D-EXP-68).
- Cả Oxy và Cargo đều là lý do kết thúc chuyến (LOCKED D-EXP-67).
- Từ mọi chỗ về được Corridor. Khe hở ít nhất 3 u. Dưới 1% số lần sinh phải dùng map dự phòng.

Số nào không đạt thì chỉnh mật độ hoặc hazard ở khu Xa trước, không đổi Oxy và tốc độ bay. Vẫn không đạt thì báo GDM kèm số đo.

## Ai làm file nào

| Ai | File |
|---|---|
| gd-world | `gdd/he-thong/map.md`, `config/chuong-1/SpawnEntry.csv` và `sim/chuong-1.mjs` nếu cần, bản nháp tab Zone trong `gdd/sheet/` |
| Tech Lead | `ban-giao/greybox-web/`, `greybox-web/`, `tools/kiem-greybox*.mjs`, `art/C/16-concept-art-v2/khung-map/` khung 01 đến 04 |

Map dự phòng do Tech Lead chọn bằng bộ sinh map, gửi bảng 24 ô cho gd-world chép vào `map.md` mục 6.4.
