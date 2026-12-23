# Brief ART-02 - Scrapmaw, sửa theo GDD 22/12, phần phác (slug: the-novent)

Người giao: Art Leader, 2026-12-23. Người làm: phiên `art-scrapmaw`. Lên màu chờ ART-15 được duyệt.

## Mục tiêu
Phác mảng xám đủ để người chưa biết game chỉ đúng chỗ phải bắn ở từng pha, và không nhầm lõi của Scrapmaw với lõi năng lượng của phòng.

## Đọc trước
- `../projects/game-moi/gdd/he-thong/combat-driftlife.md` mục 2.12 (luật 66 đến 72) và mục 7
- `C/07-driftlife-boss/scrapmaw/scrapmaw-v4-1.png` (đã duyệt): **giữ dáng con vật**, pha 1 quấn lõi phòng, 3 neo
- `C/07-driftlife-boss/luat-style-sinh-vat.md`, `projects/the-novent/style-guide.md`

## Đổi gì so với bản đã duyệt

| Chỗ | Bản cũ | Bản mới | Mã |
|---|---|---|---|
| Lõi yếu | Chưa có trong thân | Nằm sau lớp vỏ trước ngực, chỉ lộ theo cửa sổ | D-GDD-07 |
| Pha 2 | Còn dây nối vào lõi phòng | Rời tổ, bay tự do, không dây | D-C1-09 |
| Cách kết | Có tờ xua đi | Bỏ. Chỉ có một cách kết: lõi vỡ | D-C1-10 |

## Đầu ra, ghi vào `C/07-driftlife-boss/art-02/`
1. `lop-vo-nguc.png`: 4 trạng thái cùng góc nhìn: đóng, bật ra lộ lõi, sắp khép, lõi vỡ. Đưa 2 cách mở vỏ khác nhau.
2. `neo.png`: một điểm neo xúc tu, 3 trạng thái nguyên, rạn, đứt. Vẽ để xoay, lật dùng cho ba vị trí.
3. `hai-pha.png`: 1920x1080, góc isometric, pha 1 và pha 2 đặt cạnh nhau, có Việt cao 108 px để so cỡ, có lõi phòng.
4. `ghi-chu.md` và file nguồn.

## Tiêu chí xong
- Phân biệt được 4 trạng thái vỏ ở ảnh xám 1280x720.
- Lõi trong thân và lõi phòng khác nhau ở hình, không chỉ ở màu.
- Không dùng vàng, đỏ làm màu nhận diện (dành cho báo đòn).

## Giới hạn
Chỉ mảng xám và tối đa một màu nhấn cho lõi. Chưa vẽ sprite, VFX.
