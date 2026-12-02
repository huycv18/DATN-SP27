# Danh sách loài, hoạt ảnh và bộ hình

Ngày 2026-11-27. Tài liệu tra cứu cho artist, không phải luật, không thay GDD.

**Kết luận:** GDD có 15 loài Driftlife, 4 đơn vị The Wardens, 5 boss. MVP chỉ cần vẽ 4 loài (Driftmoth, Skitter Ray, Sting Krill, Arc Eel) và boss Scrapmaw: 40 hoạt ảnh, 114 bộ hình. Tab Assets đang ghi 8 hoạt ảnh mỗi loài (32), nhưng đếm theo hành vi GDD thì 4 loài MVP cần 24, khác nhau từng loài (mục 7, chỗ G1).

## Cách đọc

| Ký hiệu | Nghĩa |
|---|---|
| `CB` | `projects/game-moi/gdd/he-thong/combat-driftlife.md` |
| `MAP`, `TRAM`, `HS`, `KT` | `map.md`, `tram-va-cang.md`, `ho-so-nhan-vat.md`, `ky-thuat.md` cùng thư mục `gdd/he-thong/` |
| `Enemy`, `Assets` | `projects/game-moi/gdd/sheet/Enemy.tsv`, `Assets.tsv` |
| Số sau tên file | Số dòng trong file đó, đọc ngày 2026-11-27 |
| GDD ghi | Chép hoặc tóm đúng điều GDD đã viết |
| Gợi ý cho art | Của người soạn, GDD chưa ghi. Artist tự quyết, Lead duyệt |
| Bộ hình | Một hoạt ảnh vẽ ở một hướng. Quy ước tối thiểu 3 hướng vẽ (lên, xuống, ngang), lật gương cho trái phải (`CB` 221) |

Số đếm trong file này in bằng script, không đếm tay:

```
node art/C/07-driftlife-boss/dem-loai.mjs
```

Script đọc thẳng bảng Danh mục sơ bộ (`CB` 18 tới 43), bảng 3.4 (`CB` 314 tới 330) và 3.4b (`CB` 336 tới 352), rồi tự kiểm: 15 Driftlife, 4 The Wardens, 5 boss, MVP đúng 4 loài và 1 boss (khớp tiêu chí nghiệm thu 7, `CB` 673). Lần chạy 2026-11-27: Tự kiểm ĐẠT.

## 1. Đếm loài

| Nhóm | Cả game | MVP | Sau MVP | Nguồn |
|---|---|---|---|---|
| Driftlife | 15 | 4 | 11 | `CB` 20 tới 34, `00-khung-game.md` 298 |
| Đơn vị The Wardens | 4 | 0 | 4 | `CB` 35 tới 38 |
| Boss | 5 | 1 | 4 | `CB` 39 tới 43 |

## 2. Mọi loài và boss trong GDD

GDD ghi, cột nào cũng có nguồn ở cột cuối. Cột Đòn lấy từ `CB` 3.4b (336 tới 352) và 3.7 (399 tới 403).

| ID | Tên | Nhãn | Vùng | Cỡ | Kiểu hành vi | Đòn | Bắt sống | Nguồn |
|---|---|---|---|---|---|---|---|---|
| DL-G01 | Driftmoth | MVP | Vành đai ngoài, quanh mảnh vỡ nhỏ, đàn 4 tới 6 | S | Hiền, trôi thành đám | Không có | Có (Súng lưới hoặc tay khi bất lực) | `CB` 20, 53, 316, 370 |
| DL-G02 | Skitter Ray | MVP | Vành đai ngoài, không neo, 1 tới 2 con | S | Chạy trốn | Không có | Có | `CB` 21, 54, 317, 371 |
| DL-G04 | Sting Krill | MVP | Vành đai ngoài, không neo, bầy 5 tới 8 | S | Đi bầy | Lao chích 4 Oxy | Có | `CB` 23, 55, 319, 339, 373 |
| DL-G05 | Arc Eel | MVP (chỉ hạ) | Vành đai ngoài, xác có điện hoặc cạnh Cáp chập, 1 con | M | Giữ lãnh thổ, miễn choáng | Lao cắn 8 Oxy, Phóng điện vòng 15 Oxy | Chỉ khi Ngủ, Sau MVP | `CB` 24, 56, 320, 340, 341, 374 |
| DL-G03 | Latchjaw | Sau MVP | Vành đai ngoài, bám mảnh vỡ cỡ vừa, giả làm vật salvage | M | Phục kích | Đớp 12 Oxy | Có, cạy khi bất lực | `CB` 22, 57, 318, 338, 372 |
| DL-M01 | Shepherd Whale | Sau MVP | Vành đai trong, kèm 1 đàn Lumen Jelly | L | Hiền khổng lồ, không hạ được | Va chạm đẩy lùi, 0 Oxy | Không, chỉ sinh thiết | `CB` 25, 58, 321, 342, 375 |
| DL-M02 | Lumen Jelly | Sau MVP | Vành đai trong, đàn 3 tới 5 | M | Hiền, chạm thì bỏng | Tiếp xúc bỏng 5 Oxy | Có | `CB` 26, 59, 322, 343, 376 |
| DL-M03 | Orebiter | Sau MVP | Vành đai trong, thiên thạch khoáng | M | Giữ lãnh thổ, ăn khoáng | Húc 14 Oxy | Có | `CB` 27, 60, 323, 344, 377 |
| DL-M04 | Needlefin | Sau MVP | Vành đai trong, bầy 8 tới 12 | S | Đi bầy, săn mồi, đổi màu đỏ trước khi lao | Lao gai 5 Oxy | Có | `CB` 28, 61, 324, 345, 378 |
| DL-M05 | Gulper | Sau MVP | Vành đai trong, đơn | L | Săn mồi, nuốt | Đớp 15 Oxy, Nuốt 8 Oxy | Không, chỉ sinh thiết | `CB` 29, 62, 325, 346, 347, 379 |
| DL-X01 | Prism Wisp | Sau MVP | Vùng trung tâm, trong mây khí, đàn 2 tới 3 | S | Chạy trốn, chỉ thấy khi người đứng yên | Không có | Có | `CB` 30, 63, 326, 380 |
| DL-X02 | Mirror Mantis | Sau MVP | Vùng trung tâm, bám mảnh vỡ | M | Phục kích, mặt trước dội đạn | Chém 18 Oxy | Chỉ khi ngủ | `CB` 31, 64, 327, 348, 381 |
| DL-X03 | Storm Siphon | Sau MVP | Vùng trung tâm, vùng cố định | L | Giữ lãnh thổ, hút Oxy | Vùng hút 12 Oxy | Không, chỉ sinh thiết | `CB` 32, 65, 328, 349, 382 |
| DL-X04 | Shardbrood Queen | Sau MVP | Vùng trung tâm, tổ trên xác lớn | L | Đẻ bầy liên tục | Đẻ bầy, Húc 16 Oxy | Không, chỉ sinh thiết | `CB` 33, 66, 329, 350, 351, 383 |
| DL-X05 | Shardbrood Hatchling | Sau MVP | Vùng trung tâm, đàn 4 tới 6 hoặc từ tổ | S | Đi bầy, con của DL-X04 | Cắn 5 Oxy | Có | `CB` 34, 67, 330, 352, 384 |
| WD-01 | Warden Harvester | Sau MVP | Vùng trung tâm từ chương 3, tuần tra | M | Máy bắt Driftlife (drone), giữ một Driftlife trong lưới năng lượng | Đẩy 0 Oxy khi bị chắn | Không | `CB` 35, 73, 166, 390 |
| WD-02 | Warden Lancer | Sau MVP | Vùng trung tâm, đứng canh | M | Lính có khiên trước | Tia 12 Oxy | Không | `CB` 36, 74, 228, 391 |
| WD-03 | Warden Snarer | Sau MVP | Vùng trung tâm, đi cùng 1 WD-01 | M | Lính bắn lưới trói người | Lưới trói | Không | `CB` 37, 75, 167, 392 |
| WD-04 | Warden Collector | Sau MVP | Vùng trung tâm, đi theo đường cố định | Boss nhỏ | Tàu thu gom, thả drone, 2 động cơ là điểm yếu | Tháp tia 15 Oxy | Không | `CB` 38, 76, 393 |
| BS-1 | Scrapmaw | MVP | Station Cinder, khoang máy C6 sau cửa D1 (Cửa khóa nguồn), phòng 16 x 12 u | Boss | Driftlife làm tổ quanh lõi năng lượng, 2 pha | Quét xúc tu 8, húc 10, lõi phóng điện 8 Oxy, phun Sting Krill | Hai cách kết: hạ hoặc xua đi | `CB` 39, 80, 399, 434, 440 tới 452, `MAP` 210, 211, 622 |
| BS-2 | Tempest Gulper | Sau MVP | Station Lantern, vành ngoài | Boss | Gulper đầu đàn, 2 pha | Hút, nuốt kiện hàng | Hai cách kết | `CB` 40, 400 |
| BS-3 | Warden Reaper | Sau MVP | Station Flint, khoang hàng thành trạm thu | Boss | Máy săn bắt Driftlife, 2 pha | Lưỡi gặt quét 18 Oxy, drone | Hạ | `CB` 41, 401 |
| BS-4 | Cradle Custodian | Sau MVP | Cradle Interior, Lõi máy | Boss | Hệ an ninh Cradle, 3 pha | Tia quét | Hạ | `CB` 42, 402 |
| BS-5 | Daskel | Sau MVP | Warden Rig, Command Deck | Boss | Độc tài Sennar, 3 pha, khuất phục không giết | Lưới trói người | Khuất phục | `CB` 43, 403 |

Ghi chú về The Wardens: lính (Lancer, Snarer) là người Sennari mặc giáp, dùng chung rig Sennari của phần nhân vật (`HS` 126, `Assets` 71). Harvester là máy, Collector là tàu. Phần lính nằm ở phiên nhân vật, file này chỉ liệt kê.

## 3. Hoạt ảnh từng Driftlife

Quy tắc script, mọi điều đều theo GDD:

| Hoạt ảnh | Có khi | Nguồn |
|---|---|---|
| Trôi | Mọi loài | `CB` 235, 636 |
| Chạy | Kiểu Hiền và Chạy trốn | Bảng trạng thái `CB` 239 |
| Cảnh giác | Kiểu Giữ lãnh thổ và Săn mồi | `CB` 236 |
| Báo trước, Đánh, Hồi | Mỗi đòn có báo trước một bộ ba. Đòn không báo trước (Đẻ bầy) một hoạt ảnh. Đòn tiếp xúc bằng thân (Va chạm, Tiếp xúc bỏng) không có hoạt ảnh riêng | `CB` 119, 237, 336 tới 352, 636 |
| Choáng | Trừ loài miễn choáng (Arc Eel) và không hạ được (Shepherd Whale) | `CB` 132, 240, 320, 321 |
| Ngủ | Trừ loài miễn mê. Luôn là Sau MVP vì Súng gây mê mở chương 2 | `CB` 128, 241 |
| Bị lưới quấn | Cỡ M và L, vì Súng lưới (MVP) trúng con cỡ M trở lên thì quấn 2 s | `CB` 147 |
| Bị hạ | Trừ loài không hạ được | `CB` 244, 629 |

| ID | Tên | Nhãn loài | Dòng GDD | Hoạt ảnh MVP | Số MVP | Hoạt ảnh Sau MVP | Số Sau MVP |
|---|---|---|---|---|---|---|---|
| DL-G01 | Driftmoth | MVP | 20 | Trôi, Chạy, Choáng, Bị hạ | 4 | Ngủ | 1 |
| DL-G02 | Skitter Ray | MVP | 21 | Trôi, Chạy, Choáng, Bị hạ | 4 | Ngủ | 1 |
| DL-G03 | Latchjaw | Sau MVP | 22 | Không | 0 | Trôi, Báo trước Đớp, Đớp, Hồi Đớp, Choáng, Ngủ, Bị lưới quấn, Bị hạ | 8 |
| DL-G04 | Sting Krill | MVP | 23 | Trôi, Báo trước Lao chích, Lao chích, Hồi Lao chích, Choáng, Bị hạ | 6 | Ngủ | 1 |
| DL-G05 | Arc Eel | MVP (chỉ hạ) | 24 | Trôi, Cảnh giác, Báo trước Lao cắn, Lao cắn, Hồi Lao cắn, Báo trước Phóng điện vòng, Phóng điện vòng, Hồi Phóng điện vòng, Bị lưới quấn, Bị hạ | 10 | Ngủ | 1 |
| DL-M01 | Shepherd Whale | Sau MVP | 25 | Không | 0 | Trôi, Chạy, Bị lưới quấn | 3 |
| DL-M02 | Lumen Jelly | Sau MVP | 26 | Không | 0 | Trôi, Chạy, Choáng, Ngủ, Bị lưới quấn, Bị hạ | 6 |
| DL-M03 | Orebiter | Sau MVP | 27 | Không | 0 | Trôi, Cảnh giác, Báo trước Húc, Húc, Hồi Húc, Choáng, Ngủ, Bị lưới quấn, Bị hạ | 9 |
| DL-M04 | Needlefin | Sau MVP | 28 | Không | 0 | Trôi, Báo trước Lao gai, Lao gai, Hồi Lao gai, Choáng, Ngủ, Bị hạ | 7 |
| DL-M05 | Gulper | Sau MVP | 29 | Không | 0 | Trôi, Cảnh giác, Báo trước Đớp, Đớp, Hồi Đớp, Báo trước Nuốt, Nuốt, Hồi Nuốt, Choáng, Ngủ, Bị lưới quấn, Bị hạ | 12 |
| DL-X01 | Prism Wisp | Sau MVP | 30 | Không | 0 | Trôi, Chạy, Choáng, Ngủ, Bị hạ | 5 |
| DL-X02 | Mirror Mantis | Sau MVP | 31 | Không | 0 | Trôi, Báo trước Chém, Chém, Hồi Chém, Choáng, Ngủ, Bị lưới quấn, Bị hạ | 8 |
| DL-X03 | Storm Siphon | Sau MVP | 32 | Không | 0 | Trôi, Cảnh giác, Báo trước Vùng hút, Vùng hút, Hồi Vùng hút, Choáng, Ngủ, Bị lưới quấn, Bị hạ | 9 |
| DL-X04 | Shardbrood Queen | Sau MVP | 33 | Không | 0 | Trôi, Đẻ bầy, Báo trước Húc, Húc, Hồi Húc, Choáng, Ngủ, Bị lưới quấn, Bị hạ | 9 |
| DL-X05 | Shardbrood Hatchling | Sau MVP | 34 | Không | 0 | Trôi, Báo trước Cắn, Cắn, Hồi Cắn, Choáng, Ngủ, Bị hạ | 7 |

Không tính thành hoạt ảnh riêng (dùng lại khung có sẵn, gợi ý cho art): con S nằm trong Lồng mẫu dùng khung Trôi thu nhỏ, con S bị Lao từ móc dây kéo về dùng khung Choáng, Bị bắt là hiệu ứng lưới và con vật biến mất (`CB` 243), phản ứng miễn choáng của Arc Eel là VFX (`Assets` 21).

## 4. Boss Scrapmaw (BS-1, MVP)

GDD ghi cơ chế ở `CB` 399, hướng vẽ ở `CB` 229: pha 1 một tư thế cuộn quanh lõi, không cần hướng. Pha 2 theo quy ước 3 hướng. Xúc tu Neo và Dây nối là sprite kéo giãn nằm trên mặt phẳng.

| Hoạt ảnh | Số hướng vẽ | Dòng GDD |
|---|---|---|
| Pha 1 Cuộn quanh lõi (nghỉ) | 1 | 399 |
| Pha 1 Báo trước quét xúc tu | 1 | 399 |
| Pha 1 Quét xúc tu | 1 | 399 |
| Pha 1 Hồi quét | 1 | 399 |
| Pha 1 Phun Sting Krill | 1 | 399 |
| Pha 1 Giật khi một Neo đứt | 1 | 399 |
| Pha 1 Choáng 4 s (thân lộ ra) | 1 | 399 |
| Chuyển pha: rời lõi, gầm, miễn 2 s | 1 | 183 |
| Pha 2 Bơi đuổi | 3 | 399 |
| Pha 2 Báo trước húc | 3 | 399 |
| Pha 2 Húc | 3 | 399 |
| Pha 2 Hồi húc | 3 | 399 |
| Pha 2 Dính phóng điện của lõi | 3 | 399 |
| Pha 2 Choáng 6 s | 3 | 399 |
| Bị hạ | 3 | 181 |
| Bỏ đi (Xua đi) | 3 | 181 |

| Vật dựng trận | Số trạng thái | Dòng GDD |
|---|---|---|
| Lõi năng lượng: nghỉ, sáng dần 1,3 s, phóng điện | 3 | 447 |
| Neo xúc tu (x3 cùng hình): căng, bị Lao từ móc, đứt | 3 | 449 |
| Dây nối: căng đủ 2 đoạn, còn 1 đoạn, đứt đoạn văng ra sàn, gốc có dấu khóa | 4 | 448 |

Con do Scrapmaw phun là chính loài Sting Krill (`CB` 180, 399), dùng lại sprite Sting Krill, không vẽ mới.

## 5. Tổng bộ hình MVP

| Phần | Hoạt ảnh | Bộ hình |
|---|---|---|
| 4 Driftlife MVP | 24 | 72 |
| Scrapmaw | 16 | 32 |
| Vật dựng trận Scrapmaw (trạng thái) | 10 | 10 |
| Cộng MVP | 40 | 114 |

So với tab Assets: 4 loài x 8 hoạt ảnh = 32 (`Assets` 11 tới 14). Script ra 24. Lệch vì 8 hoạt ảnh là danh sách chung của `CB` 636, không trừ loài không có đòn và tính cả Ngủ là việc Sau MVP (chỗ G1).

Gợi ý cho art: nếu ba trạng thái bất lực (Choáng, Bị lưới quấn, Bị hạ) chỉ vẽ một hướng (con vật đứng yên, trôi chậm theo quán tính, `CB` 129) thì 4 loài MVP còn 56 bộ hình thay vì 72. Cần dev xác nhận không bị giật hướng khi chuyển trạng thái.

## 6. Sau MVP, chưa đếm đủ

| Nhóm | Đã đếm | Chưa đếm vì |
|---|---|---|
| 11 Driftlife Sau MVP và phần Ngủ của 4 loài MVP | 87 hoạt ảnh, 261 bộ hình | |
| 4 đơn vị The Wardens | Không | `CB` 636 chỉ nói "mỗi loài", không có danh sách hoạt ảnh cho máy và lính. Lính dùng rig Sennari ở phần nhân vật (`HS` 126) |
| 4 boss Sau MVP | Không | `CB` 400 tới 403 chỉ có cơ chế, chưa có quy ước hướng vẽ như BS-1 ở `CB` 229 |

## 7. Chỗ GDD còn trống hoặc mâu thuẫn

Nhãn: MVP là chặn việc vẽ chương 1. Sau MVP chỉ ghi để không quên.

| # | Nhãn | Chỗ | File, dòng | Chi tiết | Ai quyết |
|---|---|---|---|---|---|
| G1 | MVP | Số hoạt ảnh mỗi loài | `Assets` 11 tới 14, `CB` 636 so với `CB` 233 tới 244 | Assets ghi 8 hoạt ảnh mỗi loài theo danh sách chung. Driftmoth và Skitter Ray không có đòn (`CB` 316, 317) nên không có Báo trước, Đánh, Hồi, cũng không có Cảnh giác, nhưng cần Chạy (`CB` 239) mà danh sách chung không có. Arc Eel có 2 đòn nên cần 10. Ngủ là Sau MVP (`CB` 128) mà vẫn nằm trong 8. Script ra 4, 4, 6, 10 | gd-combat xác nhận danh sách ở `CB` 636, GDM sửa tab Assets |
| G2 | MVP | Trạng thái Bị lưới quấn của Arc Eel | `CB` 147 so với `CB` 616 tới 634 | Luật 20 cho Súng lưới (MVP) trúng con cỡ M thì quấn 2 s, giảm 70% tốc độ. Mục 7 không có dòng hình cho trạng thái này. Arc Eel là loài M duy nhất của MVP | gd-combat |
| G3 | MVP | Khi nào báo đòn vàng, khi nào đỏ | `CB` 620, 625 so với `CB` 119 | GDD ghi "vàng thường, đỏ đòn lớn" nhưng không định nghĩa đòn lớn. Tutorial chỉ dạy "Sáng đỏ là sắp đánh". Gợi ý: đỏ cho đòn vùng hoặc đòn từ 15 Oxy (lấy mốc sẵn có của luật 8). Khi đó MVP: Lao chích 4 và Lao cắn 8 là vàng, Phóng điện vòng 15 là đỏ, Scrapmaw quét 8 và húc 10 là vàng, lõi phóng điện là đỏ (khớp "vòng đỏ" ở `CB` 399). Câu tutorial nên dạy cả vàng | gd-combat (quy tắc), gd-ux (câu tutorial) |
| G4 | MVP | Sting Krill có điểm đỏ hoặc vàng không | `CB` 636 so với `Assets` 13 | `CB` 636 chỉ cho kiểu Săn mồi và Giữ lãnh thổ có điểm. Sting Krill là kiểu Đi bầy (`CB` 23) nhưng có đòn. Assets lại ghi Sting Krill "điểm đỏ hoặc vàng báo săn mồi" | gd-combat |
| G5 | MVP | Màu phát quang Driftlife trùng màu slot | `HS` 344, `art/C/04-bang-mau/cau-truc-bang-mau.md` 49 | Xanh ngọc `#80C5C8` của Driftlife lệch hue 8 độ với lam ngọc `#1FB5D6` của slot 2 (Jonas). gd-combat chưa xác nhận tránh màu slot | gd-combat, gd-character xác nhận. Artist chọn cách xử lý |
| G6 | MVP | Số đo thân và hitbox | `CB` 217, `art/C/02-style-frame/task-sf1-vanh-dai-ngoai.md` 77 tới 86 | GDD chỉ có cỡ S, M, L. Hitbox do gd-tech ghi vào data, chưa có số. Đề xuất số đo ở `ngon-ngu-hinh.md` mục 2 | Artist đề xuất, gd-tech ghi data, gd-combat duyệt |
| G7 | MVP | Skitter Ray trong ảnh mẫu to hơn cỡ S | `projects/game-moi/art/gameplay-dai-gan-bai-vo.png`, `CB` 21, 148 | Đo thô trên ảnh mẫu: cá đuối dài khoảng 2 lần chiều cao Noor. Cỡ S phải nhét được 3 con vào một Lồng mẫu (`CB` 148) | Artist theo GDD (cỡ S). Lead quyết nếu muốn giữ cỡ trong ảnh mẫu |
| G8 | MVP | Hình dáng Scrapmaw | `CB` 39, 399, `Enemy` 106 tới 109 | GDD chỉ có cơ chế (cuộn quanh lõi, 3 Neo xúc tu, Dây nối, phun Sting Krill), không có mô tả hình, cỡ thân. Đề xuất ở `brief-tung-loai.md` mục 5 | Artist đề xuất, gd-combat duyệt |
| G9 | MVP | Chuyển pha khi Neo chưa đứt hết | `CB` 399, 183 | Pha 1 hết khi đứt hết 3 Neo hoặc Sinh lực dưới 50%. Nếu sang pha 2 do Sinh lực mà còn Neo, GDD không nói Neo còn lại làm gì (tự đứt, nhả ra, biến mất). Art cần biết để vẽ tư thế chuyển pha | gd-combat |
| G10 | MVP | Phun Sting Krill không có báo trước | `CB` 399 | Phun không gây sát thương nên luật 8 không bắt buộc báo trước. Nhưng thiếu hình thì Krill hiện ra bất ngờ. Gợi ý: họng phồng và sáng nhẹ màu phát quang 0,5 s, không dùng vàng đỏ | gd-combat |
| G11 | MVP | Màu điện | `CB` 341, 399, `MAP` 382, ảnh mẫu bãi vỡ | GDD không ghi màu tia điện (Arc Eel, lõi, Cáp chập). Ảnh mẫu vẽ Cáp chập xanh trắng, gần xanh dương choáng `#3D7BFF`. Con vật dính điện rồi choáng (Scrapmaw pha 2) thì hai màu chồng nhau | Artist, gd-combat duyệt |
| G12 | MVP | Đèn phòng C6 và màu tín hiệu | `art/C/04-bang-mau/cau-truc-bang-mau.md` 13, 66 | Bảng màu lớp 2 đề xuất Station Cinder có đèn khẩn cấp đỏ. Lớp 1 cấm đỏ trang trí tiền cảnh. Phòng boss có vòng đỏ của lõi và báo đòn trên Scrapmaw | Artist (bảng màu lớp 2) |
| G13 | MVP | Bị hạ là "vỡ ra" | `CB` 244, 629 | Driftlife là sinh vật sống, bối cảnh coi chúng vừa là hàng hóa vừa đáng thương (`art/boi-canh-cho-art.md` 97). "Vỡ ra" dễ thành máu me. Gợi ý ở `ngon-ngu-hinh.md` mục 3 | Artist đề xuất, Lead duyệt |
| G14 | Sau MVP | Driftlife sổng làm gì | `CB` 710 tới 716 so với `TRAM` 163, 348 | `CB`: lang thang qua các khoang, nuốt và giữ hàng trong khoang đang đứng. `TRAM`: chạy ra khu cảng, ôm thùng trên quầy. Hoạt ảnh "nuốt" hay "ôm thùng" khác nhau | gd-quan, gd-combat |
| G15 | Sau MVP | 3 biến thể giáp lính The Wardens | `HS` 126, `Assets` 71 so với `CB` 35 tới 38 | Có 3 biến thể giáp theo loại đơn vị, "gd-combat cấp danh sách", chưa có. Chỉ 2 đơn vị là lính (Lancer, Snarer). Harvester là máy, Collector là tàu | gd-combat, gd-character |
| G16 | Sau MVP | Shepherd Whale có bị lưới quấn không | `CB` 147, 321 | Luật 20 áp cho mọi con M trở lên, nhưng Shepherd Whale miễn sát thương, choáng, mê | gd-combat |
| G17 | Sau MVP | Vòng Ngủ tím trùng bậc hiếm 4 tím | `CB` 241, 626, `art/C/04-bang-mau/cau-truc-bang-mau.md` 34 | Ngủ cũng là trạng thái trên con vật như choáng. Nên kiểm cặp này khi làm Súng gây mê | Artist |
| G18 | Sau MVP | Hướng vẽ của 4 boss Sau MVP và The Wardens | `CB` 221 tới 229 | Chỉ BS-1, Mirror Mantis, Warden Lancer có ghi riêng. Chưa đếm được bộ hình | gd-combat |

Đã ghi ở `art/boi-canh-cho-art.md`, không lặp ở đây: con bọ cạp cam trong ảnh mẫu không phải loài nào của GDD (B3, không lấy làm loài), chữ "Barge" còn sót ở `CB` 701 (C2).
