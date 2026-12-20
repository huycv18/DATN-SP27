game-moi - Đợt 11: sửa GDD theo camera isometric và hệ thống lớp sâu (Lead chốt 2026-12-20)

## Mục tiêu

Lead chốt hai điều ngày 2026-12-20 (`DECISIONS.md` mục "2026-12-20 - Camera isometric kiểu Hades 2..."):
1. Camera đổi từ top-down 45 độ không xoay sang isometric kiểu Hades 2: Rotation (45, 45, 0), orthographic, cố định, một camera cho trạm, cảng, ngoài không gian.
2. Ngoài không gian dùng hệ thống lớp sâu: lớp 0 tiền cảnh che thật, lớp 1 lớp chơi (duy nhất có luật chơi), lớp 2, 3, 4 bên dưới, nền trời. Bóng theo khoảng cách tới mặt nhận trong 5 u. Nhân vật bay lơ lửng, không đứng.

Mỗi vai sửa GDD hệ thống mình giữ cho hết câu trái với hai điều trên. **Không đổi luật chơi trên mặt phẳng 8 hướng, không đổi số đã có nguồn** (tốc độ, tầm, bán kính, thời gian báo trước giữ nguyên, vì u trên mặt phẳng không đổi). Chỉ đổi cách thể hiện, trục màn hình, phép chiếu và những gì suy ra từ đó.

## Đọc trước (mọi vai)

- `projects/game-moi/DECISIONS.md` mục 2026-12-20, `projects/game-moi/so-hien-hanh.md` dòng Art
- `projects/game-moi/demo-gameplay/de-xuat-he-thong-lop-sau.md` (luật lớp, bóng, lớp 0, Unity) - nguồn chuẩn của đợt
- `projects/game-moi/demo-gameplay/spec-canh-bay-ngoai.md` mục 1 (phép chiếu isometric, công thức px)
- Hình: `demo-gameplay/graybox-lop/graybox-lop-sau.png`, `demo-gameplay/graybox-lop/mat-cat.png`

## Số phép chiếu dùng chung (từ spec mục 1)

| Thông số | Giá trị |
|---|---|
| Camera | Rotation (45, 45, 0), ortho, size 5 ở Zmin |
| Sprite cao h u | h x 108 px |
| 1 u trên mặt phẳng theo X hoặc Z | 76,4 px ngang và 54 px dọc. Ô 1 u là hình thoi 153 x 108 px |
| Đĩa bán kính r | ellipse rộng 2r x 108, cao 2r x 76 px (không đổi so với top-down) |
| 1 u chênh độ cao | lệch 76,4 px dọc trên màn |
| Trục màn hình | +X lên phải, +Z lên trái. Lên màn hình là +X +Z |
| Vùng nhìn mặt phẳng ở Zmin | gd-tech tính lại (hình chữ nhật màn hình chiếu xuống mặt phẳng là hình thoi xoay), ghi vào `ky-thuat.md` |

## Phân việc

| Vai | File | Việc chính |
|---|---|---|
| gd-tech | `gdd/he-thong/ky-thuat.md` | Mục 2.6, 2.7: luật 35 camera, 36 bóng (thay bằng luật bóng theo khoảng cách và vạch thả), 37 thứ tự vẽ, 38 tile thoi, 40 che khuất (lớp 0 che thật, người chơi hiện viền, vùng báo đòn vẽ đè), 41 tới 44 camera co-op, bảng tham số và vùng nhìn tính lại. Thêm mục hệ thống lớp sâu (lớp, parallax, sương, cách làm Unity). Bảng giao việc art và dev mục 2.7 |
| gd-world | `gdd/he-thong/map.md`, `gdd/sheet/Zone.tsv` | Trục màn hình, vùng nhìn, phép tính chỉ báo mép, bán kính tầm nhìn tối thiểu (tính lại theo vùng nhìn mới), mật độ lớp 2 tới 4 theo vùng, kit mảnh xác lớp sâu. Ember ở -X nay là góc dưới trái màn |
| gd-character | `gdd/he-thong/nguoi-choi.md`, `gdd/he-thong/ho-so-nhan-vat.md`, `gdd/sheet/Player.tsv` | Điều khiển 8 hướng theo trục màn hình khi camera xoay 45 độ (nói rõ phím lên đi hướng nào trên mặt phẳng), câu "dọc màn hình chậm hơn 0,71" tính lại, tư thế bay lơ lửng, số hướng vẽ nhân vật (art-style-chung mục 9 có 4 phương án), viền màu slot khi bị lớp 0 che |
| gd-combat | `gdd/he-thong/combat-driftlife.md` | Mục 2.9 và chỗ ghi top-down: hướng sprite, vùng báo trước vẽ đè lên lớp 0, kẻ địch có thể ẩn sau lớp 0 nhưng đòn vẫn báo trước, câu hỏi mở về Driftlife phục kích dùng lớp 0 (Sau MVP), che khuất sprite cao |
| gd-quan | `gdd/he-thong/tram-va-cang.md` | Camera trạm và cảng isometric (không có lớp sâu trong trạm, chỉ ngoài cửa sổ hoặc ngoài cảng nếu có), mặt bằng phòng dựng trên lưới thoi |
| gd-ux | `gdd/he-thong/ux-ui.md`, `gdd/sheet/WIREFRAME.tsv` | Chỉ báo mép theo trục mới, viền người chơi khi bị che, vạch thả và vòng tầm bay, HUD không đổi vị trí |
| GDM | `gdd/00-khung-game.md`, `gdd/sheet/OVERVIEW.tsv` | Dòng góc nhìn, phong cách |

## Ghi vào

- Chỉ file của vai mình ở bảng trên. Mỗi file thêm một dòng lịch sử sửa cuối file: ngày 2026-12-20, "Đợt 11 camera isometric và lớp sâu (Lead chốt)", tóm tắt chỗ đổi.
- Không sửa file vai khác. Thấy chỗ vai khác cần sửa thì ghi vào báo cáo.
- Không dán Sheet. GDM dán sau khi gd-qa ĐẠT.

## Tiêu chí hoàn thành

- `grep -n "top-down\|Rotation (45, 0, 0)\|bóng giả" <file>` chỉ còn trong dòng lịch sử hoặc câu ghi "thay bởi". 
- Không số nào có nguồn bị đổi. Số mới (vùng nhìn, phép tính chỉ báo mép) có phép tính ghi trong file.
- Chạy `node projects/game-moi/tools/validate-gdd.mjs` không thêm lỗi mới so với trước khi sửa.
- Trả `## Báo cáo cho GDM`: file đã sửa, số dòng đổi, số mới kèm phép tính, câu hỏi mở, chỗ vai khác cần sửa.

## Giới hạn

- Không đổi luật lõi (8 hướng trên một mặt phẳng, Oxy, combat). Nhân vật không lặn xuống lớp 2 tới 4.
- Không đọc ảnh trong `art/C/` làm nguồn luật.
- Văn phong: tiếng Việt có dấu, không emoji, không gạch dài, không dấu chấm phẩy.
