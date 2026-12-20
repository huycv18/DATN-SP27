# Spec ảnh demo gameplay: chuyến bay ngoài Vành đai ngoài

Ngày 2026-12-20. Chủ: GDM. Mục đích: ảnh cho nhóm (4 dev, artist) hình dung màn chơi ngoài không gian. Không phải concept art, không phải asset. Mọi số lấy từ GDD, dòng nào là giả định ghi [GĐ].

| Bản | Cách làm | File | Trạng thái |
|---|---|---|---|
| Claude v1, GPT v2 | Camera top-down 45 độ không xoay, nhân vật đứng | `claude-v1/`, `bay-ngoai-v2-*.png` | Bỏ: Lead 2026-12-20 đổi sang isometric, nhân vật bay |
| Claude v2 | SVG dựng theo tọa độ u, chiếu isometric đúng camera, hình vẽ giản lược | `claude-v2/canh.html`, `claude-v2/canh-bay-ngoai.png` | Khung bố cục hiện hành |
| GPT v3 | Lấy Claude v2 làm ảnh sửa, ảnh v6 và K09 làm mẫu style | `prompt-bay-ngoai-v3.txt`, `bay-ngoai-v3-*.png` | Bản gửi nhóm |

## 1. Camera và phép chiếu

Nguồn: `DECISIONS.md` 2026-12-20 (Lead: isometric như góc cam Hades 2, nhân vật bay ngoài không gian), số tạm theo `art/art-style-chung.md` mục 9. gd-tech chốt lại ở `ky-thuat.md` 2.6.

| Thông số | Giá trị |
|---|---|
| Camera | Rotation (45, 45, 0), orthographic, cố định, người chơi không xoay được |
| Ảnh, zoom | 1920 x 1080, Zmin, orthographic size 5 |
| Sprite (người, Driftlife, vật nhặt nhỏ) | Quay mặt camera, cao h u là h x 108 px |
| Mặt phẳng chơi | Trục +X chạy lên phải màn hình, +Z lên trái. 1 u theo X hoặc Z ra 76 px ngang và 54 px dọc. Ô 1 u là hình thoi 153 x 108 px |
| Vật cứng (xác tàu, mảnh vỡ, tấm vỏ, băng) | Khối 3D chiếu xoay 45 độ, thấy mặt trên và hai mặt bên. Cao h u ra h x 76 px |
| Đĩa trên mặt phẳng (vùng báo trước, vùng lưới) | Tròn bán kính r thành ellipse rộng 2r x 108, cao 2r x 76 px |
| Ngoài không gian | Mọi thứ lơ lửng. Nhân vật tư thế bay nghiêng theo hướng đi, chân duỗi về sau. Bản v3 bỏ hết bóng, đã thay bởi hệ thống lớp sâu (mục 8, `de-xuat-he-thong-lop-sau.md`): bóng rơi xuống mặt nhận gần nhất trong 5 u, người chơi có vòng tầm bay và vạch thả |
| Ánh sáng | Một nguồn từ trên trái. Mặt bên quay về tây nam sáng vừa, mặt quay đông nam tối hơn, mặt trên sáng nhất |

Công thức: với (dX, dZ) là khoảng cách tới tâm camera và h là độ cao, `sx = 960 + (dX - dZ) x 76,4`, `sy = 540 - (dX + dZ) x 54 - h x 76,4`.

## 2. Vật trong cảnh

Tọa độ tính từ tâm camera (u), script in ra khi render. Ember ở phía tây (-X), trên màn hình là góc dưới trái.

| Vật | Mã | (dX, dZ) u | Cỡ GDD | Cỡ trên ảnh | Đang làm gì | Nguồn cỡ |
|---|---|---|---|---|---|---|
| Nguyễn Việt | PC-1 | (-2,0, 0,1) | Cao 1,0 u | 108 px | Bay chúi người sang đông, bộ đẩy phụt mạnh, Lao từ móc dây kéo tấm vỏ | `ho-so-nhan-vat.md` 2b.1 |
| Jonas Weber | PC-2 | (2,2, 0,1) | Cao 1,1 u | 119 px | Lơ lửng hơi ngả sau, bắn Súng lưới vào đám Driftmoth | như trên |
| Tấm vỏ đang bị kéo | SLV-105 | (0,7, -2,7) | 1,25 x 0,75 u, dày 0,22 u [GĐ] | khối khoảng 150 x 110 px | Dây từ trường xanh ngọc từ nòng Lao từ, nhãn "E Kéo" | `map.md` 3.3 |
| Đám Driftmoth | DL-G01 | quanh (5,5, -1,2), 5 con | Sải cánh 0,5 u | 54 px | 3 con trong lưới, 2 con ngoài | `art/C/07-driftlife-boss/brief-tung-loai.md` |
| Vùng nổ Súng lưới | | (4,9, -1,6) | Bán kính 1,5 u | ellipse 324 x 229 px | Lưới bung | `combat-driftlife.md` luật 20 |
| Mảnh vỡ nhỏ | | (7,0, -1,3) | 1,1 x 1 u, cao 0,5 u [GĐ] | | Điểm neo Driftmoth | |
| Xác lớn | G-X01 | (-0,5, 7,4) | 6 x 3 u, cao 1,4 u [GĐ] | lấn mép trên trái, nằm dưới HUD | Khoang vỡ lộ khung sườn | `map.md` 3.3 |
| Arc Eel | DL-G05 | (-3,5, 4,8) | Thân 2,0 u | 216 px | Báo trước Phóng điện vòng, thân sáng, tia điện | `brief-tung-loai.md` |
| Vùng báo Phóng điện vòng | | (-3,5, 4,8) | Bán kính 2,5 u | ellipse 540 x 382 px | Viền đỏ cam nét đứt, Việt ở ngoài vùng | `combat-driftlife.md` |
| Bầy Sting Krill | DL-G04 | quanh (0,5, -6,5), 4 con | Thân 0,4 u | 43 px | 1 con Báo trước Lao chích về phía Việt, vạch 4 u (410 px trên màn) | `brief-tung-loai.md` |
| Skitter Ray | DL-G02 | (-6,0, -0,3) | Sải cánh 0,9 u | 97 px | Chạy trốn | `brief-tung-loai.md` |
| Mảnh trôi (hazard) | H01 | (-7,1, 3,0) | Bán kính 1 u, cao 0,8 u [GĐ] | | Trôi theo +X, vệt bụi báo phía trước | `map.md` H01 |
| Vật nhặt | SLV | Phế liệu (0,1, -0,4), (-2,0, -1,7). Tinh thể (-1,0, 3,2). Băng (-4,3, -0,9) | 0,3 u, băng 0,7 u [GĐ] | 30 tới 110 px | Viền sáng vàng | `vat-pham.md` |
| Đèn cửa khí Ember | | góc dưới trái, ngoài màn | | quầng cam | Điểm ấm duy nhất | `art-style-chung.md` mục 1 |

## 3. HUD (theo wireframe UI-30, phóng 1,5 lần từ 1280 x 720)

| Mã | Vị trí | Nội dung |
|---|---|---|
| HUD-01/02 | trên trái | OXY còn 52%, vạch đỏ "Vạch đủ về" ở 22%, "187 · ~3:07 · x1,0" |
| HUD-03 | dưới Oxy | TÚI, "56/80 · Nặng: -6% tốc độ, hao +6%" |
| HUD-04, 15 | dưới Túi | GHIM: Mảnh lõi (hiếm), Còn hồi 82 Oxy |
| HUD-07 | dưới Ghim | △ Jonas, Oxy đồng đội 61 |
| HUD-11 | giữa trên | VÀNH ĐAI NGOÀI, Dải Gần |
| HUD-13 | trên phải | Mục tiêu: Sửa Khoang neo |
| HUD-09 | phải | +3 Phế liệu, +1 Băng |
| HUD-06 | mép trái dưới | mũi tên chéo xuống trái, Ember 240 u (Ember ở phía tây, góc dưới trái) |
| Beacon | mép phải | Beacon 85 u |
| HUD-05 | giữa dưới | 1 Lao từ (đang chọn), 2 Dùi xung, 3 Súng lưới · 6 |
| HUD-12, 08 | hai góc dưới | Cần: Phế liệu x4. Ping 3 |
| HUD-10/14 | cạnh tấm vỏ | vòng tiến độ, phím E, Kéo |

## 4. Định hướng art

Nguồn: `art/art-style-chung.md` mục 1 tới 5 và 10, style nhân vật bản v6 (`art/C/05-nhan-vat/style-ref-anime/dan-4-pc-v6-1.png`), Driftlife K09 đã duyệt.

| Mục | Luật |
|---|---|
| Nền | Tím chàm `#1E1C3D`, sao mờ, sương tinh vân nhiều lớp, vành tàu mẹ vỡ ở rất xa |
| Ánh sáng | Một nguồn chính từ trên trái, viền sáng ở mép phía nguồn, vệt sáng chéo |
| Màu rực | 5 tới 10% màn: cam Việt `#F26B1D`, lam ngọc Jonas `#1FB5D6` ở vai và mũ, Driftlife `#80C5C8`, vật nhặt, vùng báo đòn, UI |
| Vỏ tàu | Đỏ, kem, be có rỉ, độ bão hòa thấp, khối góc cạnh |
| Nét | 2 px, màu vùng tối còn 38%, không đen |
| Độ sáng | VFX và vùng báo đòn sáng nhất, nhân vật thứ hai, nền tối nhất |
| Nhân vật | Việt: mũ tròn, ăng-ten chữ L bên phải, bình Oxy vuông ngang. Jonas: mũ vuông bo góc, vai rộng, bình Oxy dài dọc lưng |

## 5. Chỗ lệch cần biết

| Chỗ | Ghi chú |
|---|---|
| GDD chưa sửa theo camera mới | `ky-thuat.md` 2.6, 2.7 (luật 35 camera, 36 bóng giả, 38 đĩa), `map.md`, `nguoi-choi.md` (8 hướng theo trục màn hình), `ux-ui.md`. Ảnh này đi trước GDD |
| Đồng đội | Jonas (MVP). Concept art đợt 1 vẽ Niamh, GDD để Niamh ở Sau MVP |
| Cỡ [GĐ] | Tấm vỏ, mảnh vỡ, Xác lớn, vật nhặt, chiều cao khối chưa có trong GDD |

## 6. Lệnh gen GPT v3

Chạy ở gốc repo.

```
python -I art/C/_gen/gen_concept.py --edit --prompt-file projects/game-moi/demo-gameplay/prompt-bay-ngoai-v3.txt --out-dir projects/game-moi/demo-gameplay --name bay-ngoai-v3 --ref projects/game-moi/demo-gameplay/claude-v2/canh-bay-ngoai.png --ref art/C/05-nhan-vat/style-ref-anime/dan-4-pc-v6-1.png --ref art/C/07-driftlife-boss/v6-k09/k09-to-bo-v6-1.png
```

Kiểm: dò lệch với Claude v2 dưới 20 px, Việt cao 100 tới 116 px, chữ HUD đúng từng dấu, không có bóng đổ hay chân chạm sàn.

## 7. Kết quả GPT v3 (2026-12-20)

| Kiểm | Kết quả |
|---|---|
| Cỡ ảnh GPT trả | 1672 x 941, phóng Lanczos lên 1920 x 1080 ở `bay-ngoai-v3-1920.png` |
| Lệch bố cục so với Claude v2 | 0 px ở bước dò 4 px, tương quan cạnh 0,75 |
| Camera | Isometric, khối xác tàu, tấm vỏ, đá, băng thấy mặt trên và hai mặt bên |
| Bay | Việt bay ngang chúi về trước, chân duỗi sau. Jonas lơ lửng có bộ đẩy phụt. Không sàn, không bóng đổ |
| Chữ HUD | Đúng từng dấu ở mọi ô đã soi |
| Thêm bớt vật | Không thêm vật lạ |

Ảnh AI, chỉ để nhóm hình dung, không dùng làm asset.

## 8. Chiều sâu 3 lớp (Claude v3, GPT v4, 2026-12-20)

Lead xem v3: "Nó không có chiều sâu, ko biết tham chiếu của nhân vật ra sao với không gian vũ trụ như này". Bản v3 bỏ hết bóng nên không còn mốc. Cách sửa, GDM đề xuất, chờ Lead xem:

| Lớp | Độ cao | Thể hiện | Va chạm |
|---|---|---|---|
| Tiền cảnh | y +3 u | Mảnh xác tối, nhòe ở mép màn | Không |
| Lớp chơi | y 0 | Người, Driftlife, vật nhặt, vùng báo đòn. Sáng rõ nhất | Có, mặt phẳng 8 hướng |
| Tầng xác | y -2,2 u (từ -2,2 tới -2,6) | Tấm vỏ, dầm tàu mẹ, sương tím chàm, khe nhìn xuống vực sao | Không |

Đọc độ cao: bóng mềm của mọi vật bay rơi xuống tầng xác, lệch xuống phải theo hướng sáng, chỉ hiện trên mặt tấm. Người chơi có vạch đứt nối xuống bóng, vòng màu slot ở tầm bay, lưới định vị mờ bán kính 3,6 u.

| Kiểm GPT v4 | Kết quả |
|---|---|
| Lệch bố cục so với Claude v3 | 0 px, tương quan cạnh 0,73 |
| Chữ HUD | Đúng từng dấu |
| Chỗ chưa ổn | Tấm vỏ bị kéo và khối băng trông như đặt trên tấm xác bên dưới, vì nằm ngay trên tấm và bóng sát chân. Nếu dùng tiếp thì nâng vật lên hoặc dời tấm xác |

File: `claude-v3/`, `prompt-bay-ngoai-v4.txt`, `bay-ngoai-v4-1920.png`.

## 9. Graybox (2026-12-20)

`graybox/canh.html`, `graybox/graybox-bay-ngoai.png`. Cùng camera, tọa độ, cỡ với v4. Khối xám trơn, người chơi là capsule rộng 0,45 u cao đúng 1 u và 1,1 u, Driftlife là proxy ellipse đúng cỡ GDD, lưới 1 u toàn mặt phẳng, trục +X đông +Z bắc, nhãn tên và cỡ trên mọi vật, vùng đòn ghi bán kính và thời gian báo trước, HUD dạng khung. Màu chỉ để phân vai. Dùng làm mốc cho gd-world và dev khi dựng greybox Unity.

Figma: file Wireframe MVP, trang "The Novent / Demo màn hình", frame "Demo gameplay · Bay ngoài Vành đai ngoài (isometric)" (node 111:364), có ảnh v4, hàng Chiều sâu, hàng Graybox.

## 10. Claude v4 và GPT v5 theo hệ thống lớp sâu đã chốt (2026-12-20)

Khung `claude-v4/` dựng đủ lớp 0 tới lớp 4 theo `de-xuat-he-thong-lop-sau.md`. Bóng tính theo mặt nhận gần nhất trong 5 u. Lớp 0 che Jonas, Jonas hiện viền màu slot. Prompt `prompt-bay-ngoai-v5.txt`.

| Kiểm GPT v5 | Kết quả |
|---|---|
| Lệch bố cục so với Claude v4 | 0 px, tương quan cạnh 0,70 |
| Chữ HUD | GPT viết sai "Súng lưới · 6" thành "Sủng lưới · 6". Đã vá trên `bay-ngoai-v5-1920.png` bằng Segoe UI Semibold. Ảnh gốc `bay-ngoai-v5-1.png` vẫn còn lỗi |
| Lớp | Lớp 0 nhòe che Jonas, lớp 2 và 3 chìm dần, xương sống tàu mẹ ở vực |

Figma: ảnh chính của bảng demo đã thay bằng v5.

## 11. Claude v5 và GPT v6: thiên thạch, sinh vật cảnh, nén thị giác (2026-12-20)

Lead xem v5: lớp dưới nổi quá, môi trường cần đa dạng (thiên thạch to nhỏ), thêm sinh vật cảnh trên dưới nhưng nhòe mờ. Khung `claude-v5/` có thiên thạch ở mọi lớp (mỏ khoáng ở lớp 1), sinh vật cảnh dạng bóng ở lớp 0, 2, 3, 4, và bộ lọc nhòe, bão hòa, tương phản theo lớp. Prompt `prompt-bay-ngoai-v6.txt`.

Cổng đo `do-do-noi-lop.py` (đo trên ảnh cuối, khung làm mặt nạ, bỏ HUD). Trần hiệu chỉnh theo ảnh v5 Lead chê.

| Ảnh | Mật độ cạnh lớp sâu / lớp chơi | Tương phản cục bộ lớp sâu / lớp chơi | Kết quả |
|---|---|---|---|
| GPT v5 (Lead chê nổi quá) | 28% | 32% | mốc chê |
| GPT v6 thô | 20% | 24% | trượt tương phản 2 điểm |
| GPT v6 qua giả lập shader lớp (`gia-lap-shader-lop.py`, tương phản 0,8, bão hòa 0,8 trong mặt nạ lớp sâu) | 17% | 21% | đạt (trần 20%, 22%) |

Bản gửi nhóm: `bay-ngoai-v6-shader.png`. Giả lập shader là đúng bước engine sẽ làm ở `ky-thuat.md` mục 2.8, ảnh thô vẫn giữ ở `bay-ngoai-v6-1920.png`. Bố cục lệch 0 px so với khung, chữ HUD đúng.
