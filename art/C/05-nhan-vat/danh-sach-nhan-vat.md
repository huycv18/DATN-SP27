# Danh sách nhân vật cần thiết kế

Ngày 2026-11-27. Mọi nhân vật có tên trong GDD, chia MVP và Sau MVP, mỗi người cần những tờ gì, thứ tự vẽ. Tên, mã, chiều cao, nhãn lấy từ GDD. Cột "Tờ cần vẽ" và "Thứ tự" là đề xuất của người soạn file này, không phải GDD.

**Kết luận:** MVP cần thiết kế 5 nhân vật và 1 biến thể màu: Noor, Jonas, Ingrid, Linh, Tikko, và tàu vội TA02 (dân Oru đổi màu). Vẽ Noor trước vì style frame đầu tiên cần Noor. Nên phác silhouette cả 4 nhân vật chính ngay từ đầu dù Mei và Tariq là Sau MVP, để MVP không chốt một dáng làm khó hai người sau. Một câu GDD chưa trả lời có thể thêm việc cho MVP: người trong buồng tắt có hiện hình không (mục 4).

Nguồn chung: `projects/game-moi/gdd/he-thong/ho-so-nhan-vat.md` (viết tắt HS). Chiều cao quy ra mét và px tính bằng `node art/C/05-nhan-vat/dem-hoat-anh.mjs`, lấy 1 u = 1m67 theo `de-xuat-4-nhan-vat.md` dòng 25.

## 1. Các loại tờ

| Mã | Tờ | Nội dung | Ai cần |
|---|---|---|---|
| TA | Turnaround 3 hướng | Xuống, ngang, lên ở góc top-down 45 độ, đứng trên thước u, pivot ở chân (`projects/game-moi/gdd/he-thong/ky-thuat.md` dòng 249) | Mọi nhân vật có sprite trong game |
| SI | Silhouette | Tô đen cạnh cả nhóm ở 108 px và 60 px mỗi u | Mọi nhân vật |
| BC | Biểu cảm | Bộ mặt theo danh sách GDD, hướng xuống và ngang | Mọi nhân vật có biểu cảm trong GDD |
| BD | Bộ đồ ngoài chia mảnh | Mảnh theo 5 trục nâng cấp, lắp thử bậc đầu và bậc cuối | 4 nhân vật chính |
| DT | Đồ trạm | Turnaround đồ trạm (người chơi có hai bộ màu, HS dòng 63) | 4 nhân vật chính |
| CD | Chân dung | Chân dung cho hộp thoại "có tên và chân dung người nói" (`projects/game-moi/gdd/he-thong/cot-truyen.md` dòng 848, `gdd/sheet/Assets.tsv` dòng 67) | NPC có lời thoại. Người chơi không có lời thoại riêng (HS dòng 50) |
| TT | Tư thế clip riêng | 2 tới 4 khung chính của mỗi clip riêng | NPC có clip riêng |
| BT | Biến thể | Biến thể B, lớp phủ, đổi màu | Ai có biến thể trong GDD |

## 2. MVP

| Thứ tự | Mã | Tên | Vai | Cao (u) | Quy ra m | px ở 108 px/u | Rig | Tờ cần vẽ | Clip riêng GDD | Biểu cảm GDD | Nguồn |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | PC-1 | Noor Haddad | Người chơi, slot 1 ○ cam | 1,00 (bản 6) | 1,67 | 108 | Nhân loại | TA bộ đồ ngoài, SI, BD, BC, DT | Dùng chung 25 clip người chơi | 8 | HS dòng 54, `de-xuat-4-nhan-vat.md` dòng 21 tới 29 |
| 2 | PC-2 | Jonas Weber | Người chơi, slot 2 △ lam ngọc | 1,05 (bản 6) | 1,76 | 113 | Nhân loại | TA, SI, BD, BC, DT | Như Noor | 8 | HS dòng 55 |
| 3 | RS-1 | Ingrid Halvorsen | Người vớt, kỹ sư, mở Xưởng, chương 1 | 0,95 | 1,59 | 103 | Nhân loại, hoán đổi bộ phận | TA, SI, BC, CD, TT | 4: Idle, Đập búa, Đo, Vui khi sửa được | 5 | HS dòng 71, 245 |
| 4 | RS-2 | Linh Tran | Người vớt, thông dịch viên, mở Khoang liên lạc, chương 1 | 1,05 | 1,75 | 113 | Nhân loại | TA, SI, BC, CD, TT | 4: Idle, Bấm bảng, Đứng nghe, Cười ngượng | 5 | HS dòng 72, 246 |
| 5 | TR-1 | Tikko | Thương nhân Oru, khách đầu tiên, tàu TA01 Loose Bolt | 0,70 | 1,17 | 76 | Oru (rig riêng) | TA, SI, BC, CD, TT | 6: Idle, Nói, Mặc cả, Vui, Bối rối, Rời đi | 5 | HS dòng 105, 247 |
| 6 | TA02 | Dân Oru vãng lai không tên (tàu vội) | Biến thể màu của Tikko | 0,70 | 1,17 | 76 | Oru | BT (đổi màu) | Dùng clip Tikko | | HS dòng 113, 264, `Assets.tsv` dòng 4 |
| | NP-2 | Bram Kowalski | Trưởng xuồng Lantern, chương 1 chỉ có giọng qua sóng | 1,20 | 2,00 | 130 | | Không vẽ trong MVP | | | HS dòng 18, 133 |

Ghi chú MVP:

| Mục | Nội dung | Nguồn |
|---|---|---|
| Preset MVP | GDD ghi preset 1 và 2 (Noor, Jonas). Bản 6 để Lead quyết lại. File này theo GDD tới khi Lead nói khác | HS dòng 13, `de-xuat-4-nhan-vat.md` dòng 210 |
| Clip người chơi | 25 clip dùng chung cho mọi skin trên một rig, nên Jonas không tốn thêm clip, chỉ tốn skin, mảnh ôm thân và biểu cảm | HS dòng 253, 261 |
| Ingrid và Linh lần đầu hiện | Mốc C1.4 và C1.6, khi vớt từ Station Cinder. Cần thêm clip chung "Thức dậy từ buồng ngủ đông" (khác mặt) | HS dòng 29, 87 |
| Trang phục người vớt | Ingrid, Linh mặc đồ Seed Station xám nhạt, mòn, mang số hiệu buồng, mỗi người một nhấn trầm | HS dòng 67 |
| Tikko ở cảng | Chân dung còn dùng ở màn "Tàu hôm nay" | `projects/game-moi/gdd/he-thong/tram-va-cang.md` dòng 355 |

## 3. Sau MVP

| Nhóm | Mã | Tên | Vai | Cao (u) | Quy ra m | px ở 108 px/u | Rig | Tờ cần vẽ | Clip, biểu cảm GDD | Nguồn |
|---|---|---|---|---|---|---|---|---|---|---|
| Người chơi | PC-3 | Mei Tanaka | Slot 3 □ vàng chanh | 0,90 (bản 6) | 1,50 | 97 | Nhân loại | TA, SI, BD, BC, DT | Clip chung, 8 biểu cảm | HS dòng 56 |
| Người chơi | PC-4 | Tariq Bello | Slot 4 ◇ hồng tím | 1,08 (artist đổi 2026-11-27) | 1,80 | 117 | Nhân loại | TA, SI, BD, BC, DT | Clip chung, 8 biểu cảm | HS dòng 57 |
| Người chơi | | Biến thể B của 4 preset | Người vào sau | | | | Nhân loại | BT | | HS dòng 43, 265 |
| Người vớt | RS-3 | Rafael Ortega (Rafa) | Hoa tiêu, chương 2 | 1,10 | 1,84 | 119 | Nhân loại | TA, SI, BC, CD, TT | Trải bản đồ, 5 biểu cảm | HS dòng 73, 87 |
| Người vớt | RS-4 | Amara Okafor | Nhà sinh học, chương 2 | 1,00 | 1,67 | 108 | Nhân loại | TA, SI, BC, CD, TT | Soi mẫu, bước xuống xuồng, 5 biểu cảm | HS dòng 74, 87 |
| Người vớt | RS-5 | Yusuf Demir | Trưởng cảng, chương 3 | 1,15 | 1,92 | 124 | Nhân loại | TA, SI, BC, CD, TT | Vẫy tay điều phối, bước xuống xuồng, 5 biểu cảm | HS dòng 75, 87 |
| Thương nhân | TR-2 / NP-5 | Ilsume, trạng thái 2 là Sevra Ilvane | Sennari, che mạng rồi bỏ mạng ở C3.8 | 1,60 | 2,67 | 173 | Sennari | TA mỗi lớp phủ, SI, BC (5 và 6), CD, TT, BT | Idle, Nói, Chạy trốn, Kiệt sức, Bị kéo trong kén | HS dòng 106, 136, 257 |
| Thương nhân | TR-3 | Dromm | Brakk | 1,80 cao, 1,6 rộng | 3,01 | 194 | Brakk | TA, SI, BC, CD | 6 clip chủng, 4 biểu cảm | HS dòng 107, 115 |
| Thương nhân | TR-4 | Vaeth | Aelith, bể thủy tinh có sinh vật sống | 1,30 | 2,17 | 140 | Aelith | TA, SI, BC, CD | 6 clip chủng, 3 biểu cảm | HS dòng 108, 115 |
| Thương nhân | TR-5 | Nhem | Kesh, thân dẹt lơ lửng | 1,00 | 1,67 | 108 | Kesh | TA, SI, BC, CD | 6 clip chủng, 5 biểu cảm | HS dòng 109, 115 |
| The Wardens | WD-P1 | Daskel | Độc tài Sennar, boss BS-5 | 2,00 | 3,34 | 216 | Sennari | TA, SI, BC, CD | 6 clip hội thoại, clip chiến đấu do gd-combat cấp, 5 biểu cảm | HS dòng 123, 126 |
| The Wardens | WD-P2 | Maro | Gián điệp, tàu TA08 | 1,70 cải trang, 2,00 lộ mặt | 2,84 | 184 | Sennari | TA hai lớp phủ, SI, BC, CD, BT | 5 biểu cảm | HS dòng 124, 126 |
| The Wardens | WD-01 tới WD-04 | Lính The Wardens | Đơn vị chiến đấu của gd-combat | | | | Sennari | TA mỗi biến thể giáp, SI | 3 biến thể giáp | HS dòng 119, 126 |
| Người phụ | NP-1 | Odile Laurent | Trưởng trạm Lantern, chương 2 | 1,00 | 1,67 | 108 | Nhân loại | TA, SI, BC, CD | 4 biểu cảm | HS dòng 132 |
| Người phụ | NP-2 | Bram Kowalski | Hiện hình ở chương 2 | 1,20 | 2,00 | 130 | Nhân loại | TA, SI, BC, CD | 4 biểu cảm | HS dòng 133 |
| Người phụ | NP-3 | Elias Vance | Thủ lĩnh The Remainers, chương 3 | 1,15 | 1,92 | 124 | Nhân loại | TA, SI, BC, CD | 3 biểu cảm | HS dòng 134 |
| Người phụ | NP-4 | Wren | Đứa trẻ trên The Raft | 0,60 | 1,00 | 65 | Trẻ em (rig riêng) | TA, SI, BC, CD | 4 biểu cảm | HS dòng 135, 36 |
| Không vẽ | | Steward Ilvane | Cha của Sevra, chết trước khi game bắt đầu | | | | | Không cần hình | | `art/boi-canh-cho-art.md` mục 5 |

Mét ở cột "Quy ra m" chỉ để artist hình dung. Người ngoài hành tinh không cần giống người thật, Ilsume 1,6 u nghĩa là cao hơn Noor 60%.

## 4. Chỗ GDD chưa rõ, ảnh hưởng tới danh sách

| # | Câu hỏi | Vì sao quan trọng | Đề xuất | Ai quyết |
|---|---|---|---|---|
| 1 | Người trong buồng tắt có hiện hình không | Chơi 1 người thì 3 buồng tắt mang tên preset khác, preset không ai chọn là người đã chết (HS dòng 50, 306). Nếu thấy người trong buồng thì Mei và Tariq cần ít nhất một sprite nằm trong buồng ngay ở MVP | Buồng tắt chỉ có kính mờ và thẻ tên, không thấy người. Không tốn art Mei, Tariq ở MVP | gd-character, GDM |
| 2 | Số rig cả game | HS dòng 263 ghi "2 MVP, 3 tổng" (nhân loại, Oru, trẻ em). HS dòng 36 ghi mỗi chủng The Veyl một rig, cộng rig Sennari cho The Wardens. Đếm theo dòng 36 là 7 rig: nhân loại, trẻ em, Oru, Sennari, Brakk, Aelith, Kesh | Sửa HS dòng 263 thành "2 MVP, 7 tổng" | gd-character |
| 3 | Bram ở chương 1 có chân dung ở dòng radio không | GDD chỉ ghi "dòng radio ở mép màn hình" (`cot-truyen.md` dòng 848) | Radio không chân dung ở MVP, chỉ tên và màu nâu sẫm của Bram | gd-ux |
| 4 | NPC vẽ mấy hướng | Bảng clip NPC không ghi hướng (HS dòng 241 tới 247). Người chơi vẽ 3 hướng | Ingrid, Linh đứng tại khoang: 1 hướng (xuống). Tikko: tùy cách hiện ở cảng | gd-character, gd-quan |
| 5 | Chân dung có biểu cảm không | Hộp thoại có chân dung (`cot-truyen.md` dòng 848), NPC có 3 tới 6 biểu cảm, GDD không nói biểu cảm hiện ở sprite hay ở chân dung | Biểu cảm vẽ trên chân dung là chính, sprite chỉ đổi 2 tới 3 mặt vì ở 108 px mặt chỉ khoảng 25 px | gd-ux, gd-character |

## 5. Thứ tự vẽ đề xuất

| Bước | Việc | Vì sao trước |
|---|---|---|
| 1 | Noor: TA bộ đồ ngoài 3 hướng ở tư thế bay | Style frame Vành đai ngoài cần Noor (`art/C/02-style-frame/task-sf1-vanh-dai-ngoai.md` dòng 95) |
| 2 | Phác silhouette thô cả 4 nhân vật chính cạnh nhau, kiểm ở 108 và 60 px mỗi u | Tiêu chí nghiệm thu tô đen 4 preset cạnh nhau (HS dòng 276). Khóa sớm cách tách Jonas với Noor (cùng mũ tròn) và Jonas với Tariq (gần bằng chiều cao), xem `doi-chieu-gdd.md` dòng 17 và 19 |
| 3 | Noor: BD mảnh bậc 0 và 1, rồi BC, DT | MVP cần 9 biến thể mảnh (HS dòng 260) |
| 4 | Jonas: TA, BD, BC, DT | Preset MVP thứ hai |
| 5 | Ingrid, rồi Linh: TA, SI, BC, CD, TT | Cùng rig nhân loại, xuất hiện ở chương 1 theo thứ tự C1.4 rồi C1.6 |
| 6 | Tikko: TA, SI, BC, CD, TT, rồi đổi màu TA02 | Rig mới (Oru), tới cảng ở mốc C1.8 (`tram-va-cang.md` dòng 51) |
| 7 | Sau MVP: Mei, Tariq, rồi người vớt và thương nhân theo chương xuất hiện | Theo nhãn GDD |
