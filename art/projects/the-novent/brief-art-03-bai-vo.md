# Brief ART-03 - Kit bãi vỡ và lớp sâu, phần khối (slug: the-novent)

Người giao: Art Leader, 2026-12-23. Người làm: phiên `art-bai-vo`. Lên màu cuối chờ ART-15 được duyệt.

## Mục tiêu
Bộ khối ghép được cho Vành đai ngoài, đúng cách vát mặt phẳng của style guide, và một ảnh ghép thử chứng minh lớp chơi L1 luôn nổi nhất.

## Đọc trước
- `../projects/game-moi/gdd/he-thong/do-sau-thi-giac.md` mục 3, 4, 7
- `projects/the-novent/style-guide.md` mục 2 dòng 3 và mục 3 (màu)
- `../projects/game-moi/gdd/sheet/Assets.tsv` STT 54, 66, 67

## Bộ khối

| Nhóm | Số lượng | Ghi chú |
|---|---|---|
| Mảnh xác L2 | 8 | Tấm vỏ, sàn tàu, dầm, cáp, đèn hỏng, ống. L3 dùng lại bằng cách phóng to, tô tối |
| Mảnh xác L3 | 2 | Khoang vỡ, khung sườn |
| Vành tàu mẹ L4 | 1 | Khối rất lớn, chìm trong sương |
| Thiên thạch | 6 | 4 vật cản cỡ 1 đến 4 u, 1 có vân quặng, 1 thiên thạch xa |

Tỉ lệ: 1 u bằng 108 px trên màn 1080p. Cỡ file, điểm neo, hướng sáng từng lớp theo `../projects/game-moi/ban-giao/art/quy-cach-nap-hinh.md` mục 2 đến 4 (L0 đến L2: 216 px mỗi u, L3: 108, L4: 54). Khối giao đủ sáng, độ tối từng lớp chỉ áp ở ảnh ghép thử. Môi trường không viền. Mỗi khối: mặt trên sáng nhất, một mặt bên vừa, một mặt bên tối, tối đa một đốm sáng nhỏ. Mọi khối cùng một hướng sáng, cùng góc isometric. Mảnh trang trí không được giống vật nhặt được.

## Đầu ra, ghi vào `C/06-moi-truong/art-03/`
1. `kit-bai-vo.png`: cả bộ 17 khối có tên và cỡ, thêm từng khối thành PNG nền trong suốt ở `khoi/`.
2. `ghep-thu-1920.png` và bản 1280x720: đủ L0 đến L4 và nền trời, có bóng người cao 108 px đặt ở L1.
3. `ghep-thu-xam.png` kèm bảng độ sáng cao nhất từng lớp.
4. `ghi-chu.md` và file nguồn.

## Tiêu chí xong
- Số đo cho thấy không vật nào ở L0, L2, L3, L4 vượt trần sáng của lớp mình.
- Bóng đen của 6 thiên thạch và 8 mảnh xác không trùng nhau.
- Ghép 17 khối ra hai bố cục khác nhau mà không thấy lặp rõ.
- Không logo, cờ, phù hiệu thật.
