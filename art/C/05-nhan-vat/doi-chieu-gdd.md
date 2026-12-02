# Đối chiếu bản 6 với GDD

Ngày 2026-11-27. So `de-xuat-4-nhan-vat.md` (bản 6, artist chốt khung) với GDD hiện hành. Không sửa khung bản 6, không sửa GDD. Chỗ lệch ghi đề xuất xử lý và ai quyết.

**Kết luận:** Tên, màu slot, hình slot, bão hòa, va chạm, biến thể B khớp GDD. Lệch chính nằm ở cột silhouette của GDD (chiều cao Jonas, Tariq, dáng, mũ, bình Oxy, vật riêng): bản 6 đúng với số mảnh bộ đồ GDD đã tính, cột silhouette của GDD thì không. Ba điểm mới cần quyết: Noor và Jonas cùng mũ tròn trong MVP, Jonas và Tariq gần bằng chiều cao, và clip riêng của bản 6 làm tăng tải hoạt ảnh.

## Cách đọc

| Viết tắt | File |
|---|---|
| B6 | `art/C/05-nhan-vat/de-xuat-4-nhan-vat.md` |
| PT | `art/C/05-nhan-vat/phan-tich-nhom-nhan-vat.md` |
| RM | `art/C/05-nhan-vat/README.md` |
| HS | `projects/game-moi/gdd/he-thong/ho-so-nhan-vat.md` |
| NC | `projects/game-moi/gdd/he-thong/nguoi-choi.md` |
| CT | `projects/game-moi/gdd/he-thong/cot-truyen.md` |
| KT | `projects/game-moi/gdd/he-thong/ky-thuat.md` |
| KG | `projects/game-moi/gdd/00-khung-game.md` |
| PL, AS | `projects/game-moi/gdd/sheet/Player.tsv`, `Assets.tsv` |
| SF1 | `art/C/02-style-frame/task-sf1-vanh-dai-ngoai.md` |
| Số đếm | `art/C/05-nhan-vat/dem-hoat-anh.mjs` (chạy `node art/C/05-nhan-vat/dem-hoat-anh.mjs`) |

| Kết quả | Nghĩa |
|---|---|
| Khớp | Bản 6 và GDD nói cùng một điều |
| Lệch | Hai bên nói khác nhau, cần một người quyết |
| GDD chưa có | Bản 6 thêm điều GDD chưa ghi, không mâu thuẫn |
| GDD tự lệch | Hai chỗ trong GDD nói khác nhau, không liên quan bản 6 |

Cột "Đề xuất" là gợi ý của người soạn file này, không phải GDD.

## 1. Tên và vai

| # | Mục | Bản 6 | GDD | Kết quả | Đề xuất | Ai quyết |
|---|---|---|---|---|---|---|
| 1 | Tên 4 người | Noor Haddad, Jonas Weber, Mei Tanaka, Tariq Bello (B6:21) | Cùng 4 tên, mã PC-1 tới PC-4 (HS:22, HS:54 tới 57, CT:120) | Khớp | | |
| 2 | Tên nhóm | "tổ" (B6:29) | "Tổ Ember" (CT:1017) | Khớp | Gọi "tổ Ember" trong mọi tờ vẽ | |
| 3 | Vai truyện | "cả tổ là học viên trẻ" (B6:202). Quá khứ: Jonas huấn luyện viên trại hè, Tariq võ sĩ nghiệp dư, Mei thần đồng (B6:113, 131, 150) | "kíp vận hành trạm, không ai là chuyên gia, chuyên gia là người vớt" (HS:50, CT:541). "không có nghề riêng" (CT:120) | Lệch nhẹ | Không mâu thuẫn ý "không chuyên gia", nhưng "học viên" là nghĩa mới. Quá khứ trước khi lên Cradle không chạm luật | gd-story, Lead (đã ghi ở B6:202) |
| 4 | Tuổi | 19, 22, 16, 18 (B6:23) | Không có cột tuổi (HS:52) | GDD chưa có | Thêm cột tuổi vào HS mục 2b.1 | gd-character, gd-story |
| 5 | Giới tính | Noor nữ, Jonas nam, Mei nữ, Tariq nam (B6:23) | Không ghi. Tariq "Râu ngắn trong mũ" (HS:57) | GDD chưa có | Không mâu thuẫn | gd-character |
| 6 | Mei 16 tuổi trong truyện có chiến tranh, bắt cóc | Thiết kế trong sáng, đồ kín (B6:176) | Không ghi | GDD chưa có | gd-story xem lại cảnh nặng có Mei | gd-story |

## 2. Màu

| # | Mục | Bản 6 | GDD | Kết quả | Đề xuất | Ai quyết |
|---|---|---|---|---|---|---|
| 7 | Màu và hình slot | ○ cam `#F26B1D`, △ lam ngọc `#1FB5D6`, □ vàng chanh `#D8E21F`, ◇ hồng tím `#D6309B` (B6:22) | Cùng 4 hex và 4 hình, là nguồn duy nhất (HS:38 luật 6, PL:29, KG:288) | Khớp | | |
| 8 | Số màu mỗi nhân vật | Tối đa 6 chính cộng 2 nhấn (RM:10) | Như vậy, mỗi bộ (bộ đồ ngoài, đồ trạm) tính riêng (HS:35, HS:63, KG:289) | Khớp | Bản 6 chưa ghi số màu từng người. Artist đo bằng công cụ lấy mẫu màu khi vẽ (HS:278 tiêu chí 3) | artist |
| 9 | Bão hòa người chơi | Từ 70% (RM:10) | "từ 70%" (HS:35, KG:289) nhưng "S từ 78%" (HS:320) và "đo 78 đến 88%" (HS:146) | Khớp. GDD tự lệch 70 và 78 | Script đo 4 hex: S = 88, 86, 86, 78. Đạt cả hai ngưỡng, nên lệch 70 và 78 không ảnh hưởng vẽ | gd-character sửa HS:320 về một số |
| 10 | Bão hòa NPC | Tới 45% (RM:10) | Tới 45% (HS:35, HS:147) | Khớp | | |
| 11 | Độ lớn mảng màu slot | Jonas: lam ngọc chỉ ở viền kính, đèn mũ, mảng vai (B6:123). Mei mảng vàng chanh nhỏ, Tariq mảng hồng tím lớn (B6:167) | Màu nhận diện là "nhấn lớn" (HS:35) | Lệch nhẹ | Lý do của bản 6 có số: lam ngọc lệch Driftlife xanh ngọc 8 độ hue (`art/C/04-bang-mau/cau-truc-bang-mau.md` dòng 49). Giữ ý bản 6, nhưng đặt một sàn diện tích màu slot giống nhau cho 4 người và kiểm ở 60 px mỗi u (dòng 22) | gd-character |
| 12 | Đồ trạm | Noor áo liền quần, Jonas áo khoác, Mei hoodie, Tariq áo ba lỗ, đều xám than. Chỉ Tariq có khăn hồng tím (B6:100, 117, 135, 154) | Đồ trạm xám than "với một mảng màu slot ở vai và ống tay" (HS:59) | Lệch | Thêm mảng màu slot ở vai và ống tay cho Noor, Jonas, Mei. Tariq không có ống tay nên khăn hồng tím thay mảng vai | artist |
| 13 | Viền sáng ngoài không gian | Không nhắc | "viền sáng mảnh 2 điểm ảnh khi ngoài không gian" (HS:166) | Bản 6 chưa ghi | Thêm vào tờ vẽ bộ đồ ngoài. 2 px ở cỡ hiển thị, tức 8 px ở nguồn vẽ x4 | artist |
| 14 | Vỏ cấp cao | Không nhắc | "Không đổi màu slot, chỉ thêm tấm giáp xám" (HS:161) | Bản 6 chưa ghi | Ghi vào tờ mảnh bộ đồ | artist |

## 3. Tỉ lệ, dáng, silhouette

| # | Mục | Bản 6 | GDD | Kết quả | Đề xuất | Ai quyết |
|---|---|---|---|---|---|---|
| 15 | Định nghĩa 1 u | 1 u = 1m67 = Noor (B6:25) | "người trưởng thành cao 1 u" (HS:33) | Khớp | Hệ quả cho NPC: Linh 1,05 u là 1m75, Yusuf 1,15 u là 1m92, Bram 1,2 u là 2m00 (`danh-sach-nhan-vat.md`) | |
| 16 | Chiều cao | Noor 1,00, Jonas 1,05, Mei 0,90 u (B6:25). Tariq 1m80, 1,08 u (artist đổi 2026-11-27, `ho-so-4-nhan-vat.md`) | Noor 1,0, Jonas 1,1, Mei 0,9, Tariq 1,2 u (HS:54 tới 57, PL:29) | Lệch Jonas, Tariq | Cả 4 vẫn trong 0,9 tới 1,2 u (HS:36 luật 4). Sửa HS:55, HS:57, PL:29 theo bản 6 | gd-character (B6:203) |
| 17 | Jonas và Tariq gần bằng nhau | 1,05 và 1,08 u (Tariq đổi lên 1m80 ngày 2026-11-27), nguyên tắc phân biệt có chiều cao (B6:12) | Mỗi nhân vật cần ít nhất hai đặc điểm nhận ra khi tô đen (HS:34 luật 2) | Rủi ro | Chênh 4 px ở 108 px mỗi u (script), còn 3 px khi camera lùi xa. Chiều cao chỉ phụ, khối thân tam giác ngược và thang ngược cũng gần nhau. Phải tách bằng mũ và độ rộng vai (xem `brief-ve-nhan-vat-chinh.md` mục 3) | artist, gd-character |
| 18 | Dáng, khối thân | Noor đồng hồ cát, Jonas tam giác ngược, Mei quả lê, Tariq thang ngược (B6:26 tới 27) | Noor "vai vuông", Jonas "dáng cao chữ nhật", Mei "nhỏ gọn đầu tương đối lớn", Tariq "vai rất rộng" (HS:54 tới 57) | Lệch Noor, Jonas. Khớp Mei, Tariq | Sửa cột silhouette HS theo bản 6 | gd-character (B6:204) |
| 19 | Mũ | Noor tròn đều, ăng-ten L bên phải. Jonas tròn, kính hướng lên, huy hiệu. Mei bát úp dẹt, ăng-ten cảm biến. Tariq đáy phẳng, gờ hai bên, vết lõm (B6:98, 115, 133, 152) | Noor mũ tròn, ăng-ten L phải. Jonas "mũ vuông bo góc". Mei "mũ trứng có chóp sáng". Tariq "mũ tròn đáy phẳng" (HS:54 tới 57) | Khớp Noor, Tariq. Lệch Jonas, Mei | Phản biện: góc top-down 45 độ thấy mũ và vai rõ nhất. Bản 6 cho Noor và Jonas, hai preset MVP (HS:13), cùng mũ tròn. Huy hiệu dưới 4 px không tính là đặc điểm (HS:174). Đề xuất Jonas giữ mũ vuông bo góc của GDD, hoặc đổi Noor sang dáng mũ khác hẳn | artist đề xuất, gd-character duyệt |
| 20 | Bình Oxy làm dấu nhận diện | Không dùng (B6:174, B6:206) | Mỗi preset một bình khác (HS:54 tới 57), "đồ mang sau lưng" là một đặc điểm (HS:34) | Lệch. GDD tự lệch | Bình là trục nâng cấp chung cả nhóm (HS:37 luật 5, NC:19). CHR-PART chỉ 21 biến thể (HS:260) khi 4 skin dùng chung bình. Bình riêng mỗi người thì T-OXY cần 5 x 4 = 20 bình thay 5. Bản 6 đúng với con số GDD. Sửa cột silhouette HS | gd-character |
| 21 | Vật riêng | Noor dải vải đỏ, đồng hồ cơ. Jonas máy ảnh, vòng tay dây dù. Mei kính tròn, máy quét. Tariq băng quấn tay, hộp sơ cứu (B6:99, 116, 134, 153) | Noor "đai dụng cụ chéo ngực", Jonas "gọng kính", Mei "balo tròn nhỏ", Tariq "hộp y tế đeo hông" (HS:54 tới 57) | Lệch, trừ hộp của Tariq | Đai dụng cụ cũng là trục nâng cấp T-DUNGCU (NC:37), cùng vấn đề dòng 20. Phần lớn vật riêng của bản 6 dưới 4 px ở 108 px mỗi u nên chỉ đọc ở chân dung và cận cảnh, không tính vào silhouette | gd-character (B6:208) |
| 22 | Tóc | Noor đuôi ngựa cao (đồ trạm, B6:100). Mei và Tariq chưa ghi tóc gốc | Noor "tóc đen búi dưới mũ", Mei "tóc ngắn bồng", Tariq "râu ngắn" (HS:54, 56, 57) | Lệch nhỏ | Artist ghi tóc gốc cả 4 người trên turnaround, gd-character sửa HS theo | artist, gd-character |
| 23 | Biến thể B | Noor tóc ngang vai và sẹo, Jonas tóc buộc chỏm và râu, Mei hai chỏm và kính vuông, Tariq cạo trọc và sẹo (B6:105, 122, 140, 159) | Đổi tóc, râu hoặc kính, Sau MVP (HS:43 luật 11, HS:265) | Khớp | | |
| 24 | Va chạm | 0,4 u cho mọi người (B6:31) | 0,4 u (HS:42 luật 10, PL:3) | Khớp | | |
| 25 | Cỡ đọc silhouette | 72 px mỗi u (RM:10) | 108 px ở 1080p, 72 px ở 720p (HS:33, HS:276, KG:289) | Khớp | | |
| 26 | Cỡ khi camera co-op lùi xa | Không nhắc | Zmax size 9 làm sprite còn 56% (KT:267): 60 px mỗi u ở 1080p, 40 px ở 720p. Tiêu chí silhouette chỉ đo ở 108 và 72 px (HS:276) | GDD tự lệch | Co-op 2 người là lúc cần nhận đồng đội nhất. Thêm một lần thử silhouette ở 60 px mỗi u | gd-character, gd-tech |

## 4. Rig, hướng vẽ, hoạt ảnh

| # | Mục | Bản 6 | GDD | Kết quả | Đề xuất | Ai quyết |
|---|---|---|---|---|---|---|
| 27 | Rig | Một rig, scale riêng từng xương (B6:175, B6:205) | Một rig chung, chiều cao là "scale đồng đều của rig" (HS:19, HS:36 luật 4) | Lệch | Giữ chung cấu trúc và tên xương để mọi clip dùng chung 4 skin. Độ dài xương đặt riêng trong từng skin. Dev thử một clip trên 2 skin khác độ dài xương trước khi artist rig cả 4 | gd-character, dev (B6:205) |
| 28 | 3 hướng vẽ | Không ghi | Lên, xuống, ngang. Ngang lật gương. Thêm hướng chéo thì gd-character ghi lý do trước (NC:393, HS:193) | Khớp. SF1 lệch | SF1:95 ghi Noor "3 hướng (xuống, chéo, lên)". Đổi "chéo" thành "ngang" cho khớp GDD, trừ khi có lý do ghi trước | artist |
| 29 | Chi tiết lệch một bên khi lật gương | Ăng-ten chữ L bên phải, dải vải tay trái, tóc dựng một bên, vết lõm mũ (B6:98, 99, 151, 152) | Ăng-ten "bên phải" (HS:54). Hướng ngang lật gương (HS:193) | GDD tự lệch | Lật gương làm ăng-ten sang trái khi quay mặt bên kia. Đề xuất chấp nhận đổi bên và không dùng "bên phải" làm luật nhận diện. Cách tốn hơn: vẽ riêng mảnh đầu hướng trái (thêm 1 mảnh mỗi người) | artist, gd-character |
| 30 | Biểu cảm | Biểu cảm đặc trưng: Noor vui, giận, lo, quyết tâm. Jonas vui, lo, quyết tâm. Mei nghĩ ra, hậu đậu, tập trung. Tariq giận, vui, bảo vệ (B6:104, 121, 139, 158) | 8 biểu cảm: bình thường, vui, lo, đau, sợ và ngạt, mệt, quyết tâm, ngạc nhiên (HS:61, AS:5) | Lệch: "giận" chưa có | Giữ 8 của GDD làm bộ chung, biểu cảm đặc trưng là cách mỗi người diễn 8 cái đó. Thêm "giận" thành 9, vẫn trong khoảng 6 tới 10 (HS:149) | gd-character |
| 31 | Emote vẫy | Mỗi người một kiểu vẫy (B6:103, 120, 138, 157) | Vẫy và ngón cái là hai emote MVP (HS:61), clip người chơi dùng chung 4 skin (AS:7) | Lệch | Vẫy riêng là 4 clip riêng thay 1 clip chung. Số ở `brief-ve-nhan-vat-chinh.md` mục 9 | gd-character, Lead |
| 32 | Idle | Mỗi người một idle (B6:102, 119, 137, 156) | Idle trôi và Idle trạm, mỗi cái một clip cho 4 skin (HS:199, HS:221) | Lệch | Đề xuất: Idle chung giữ nguyên, idle riêng chỉ là clip hiếm chạy sau vài giây đứng yên trong trạm, vẽ 1 hướng | gd-character |
| 33 | Emote theo cặp, nét ngược | 6 emote cặp (B6:52 tới 57), nét ngược có hoạt ảnh (B6:83 tới 86) | Không có | GDD chưa có | Script đếm: 20 clip riêng cho 4 người, 9 clip cho MVP 2 người. Chia theo phạm vi MVP như B6:177 | gd-character, gd-ux, Lead (B6:209) |
| 34 | Emote vẫy, ngón cái trong bảng clip | | Emote MVP (HS:61) nhưng không có trong 17 clip ngoài và 8 clip trạm (HS:195 tới 229, AS:7 tới 8) | GDD tự lệch | Thêm 2 dòng vào bảng clip HS mục 7 và AS | gd-character |
| 35 | Đếm clip đi trong trạm | | "Đi ngang" và "Đi lên và đi xuống" mỗi cái tính 3 hướng (HS:222, HS:223, AS:8) | GDD tự lệch | Hai clip là một chu kỳ đi chia theo hướng: 3 bộ hình, không phải 6. Trạm cần 21 bộ thay 24 (script) | gd-character |
| 36 | Mảnh bộ đồ khi 4 dáng khác nhau | 4 khối thân khác nhau (B6:27) | 21 biến thể, MVP 9, vẽ một lần cho 4 skin (HS:260) | Lệch | Vỏ và đai ôm theo thân nên phải vẽ theo dáng: 42 biến thể cả game, 12 cho MVP 2 người (script). Bình, bộ đẩy, túi gắn sau lưng vẫn dùng chung | gd-character, Lead (tải) |
| 37 | Số hướng của NPC | | Bảng clip NPC không ghi hướng (HS:241 tới 247) | GDD chưa có | Ingrid ở Xưởng, Linh ở Khoang liên lạc đứng tại chỗ: đề xuất 1 hướng (xuống). Tikko tùy cách hiện ở cảng | gd-character, gd-quan |
| 38 | Đai dụng cụ trong MVP | | MVP bậc 0 và 1 (NC:37, HS:239, HS:260) nhưng NC:185 chỉ kể T-OXY, T-DAY, T-TUI | GDD tự lệch | Theo bảng: đai bậc 0 và 1 là MVP, NC:185 sót | gd-character |

## 5. Phong cách và phạm vi

| # | Mục | Bản 6 | GDD | Kết quả | Đề xuất | Ai quyết |
|---|---|---|---|---|---|---|
| 39 | Phong cách vẽ | Prompt: "bold outer outline, 2-3 tone cel shading" (B6:188). Định hướng art: khối 2 tới 3 tông, nét ngoài dày (`art/dinh-huong-art.md` dòng 25 tới 26) | "2D vector, bóng đổ phẳng 2 mức, nét viền theo màu tối của vùng", nhãn "Chốt khung" (HS:20, HS:191) | Lệch | Đã ghi ở `art/boi-canh-cho-art.md` mục 7 B1. Brief dùng tạm cách của GDD (viền theo màu tối của vùng, 2 mức bóng) cho tới khi Lead chốt | Lead |
| 40 | Preset MVP | Lead quyết sau (B6:13 nguyên tắc 5, B6:210). PT:30 nghiêng về Noor và Mei | Preset 1 và 2 (Noor, Jonas) là MVP (HS:13, HS:253, AS:2) | Lệch | GDD đã có nhãn. Brief giả định Noor và Jonas cho tới khi Lead nói khác | Lead |
| 41 | Vai trong PT | PT gán Mei thủ lĩnh, Noor bộ não, Tariq cây hài, Jonas chỗ dựa, và gợi ý Jonas vai giáp dày (PT:46 tới 49, PT:57) | | Lệch trong tài liệu artist | Bản 6 đổi vai: Mei trí tuệ, Jonas tinh thần, Tariq sức mạnh, Tariq vai giáp dày (B6:29, B6:168). PT viết trước bản 6. Lấy bản 6, PT chỉ đọc phần quy luật | artist |
| 42 | Tính cách không tác động gameplay | Nguyên tắc 1, 3 (B6:9, B6:11) | Không ai có lợi thế gameplay (HS:42 luật 10) | Khớp | | |

## 6. Việc cần sửa, gom theo người

| Ai | Dòng ở file này | Việc |
|---|---|---|
| gd-character | 4, 5, 9, 16, 18, 19, 20, 21, 22, 26, 29, 30, 34, 35, 36, 37, 38 | Sửa cột silhouette, chiều cao, vật riêng ở HS mục 2b.1 và PL:29 theo bản 6. Thêm tuổi, giới tính. Sửa bảng clip và số mảnh. Quyết "giận" và sàn diện tích màu slot |
| artist | 8, 12, 13, 14, 17, 19, 22, 28, 29, 41 | Mảng slot đồ trạm, viền sáng 2 px, tách Jonas với Noor và Tariq, sửa "chéo" ở SF1 |
| gd-story | 3, 4, 6 | "Học viên", tuổi, cảnh nặng có Mei |
| dev, gd-tech | 26, 27 | Thử clip trên skin khác độ dài xương, thử silhouette ở Zmax |
| Lead | 3, 31, 33, 36, 39, 40 | Phong cách vẽ, preset MVP, có làm clip riêng theo tính cách trong MVP không |
| artist | 43 tới 47, 49 | Cập nhật bản 6 theo hồ sơ tay |

## 7. Hồ sơ tay 2026-11-27 so với bản 6

Nguồn: `ho-so-tay-4-nhan-vat.png` (viết tắt HT), artist viết tay ngày 2026-11-27. Tuổi, chiều cao, dáng, hình khối trùng bản 6 (B6:23 tới 27). GDD chưa có cột tính cách cho người chơi (HS:52), nên cả mục này là "GDD chưa có", người giữ là gd-story và gd-character (B6:207).

| # | Mục | Bản 6 | Hồ sơ tay | Kết quả | Đề xuất | Ai quyết |
|---|---|---|---|---|---|---|
| 43 | Ai là cây hài | Tariq "hài một cách không cố ý", giận "kiểu hài" (B6:149, B6:158). PT:48 cũng xếp Tariq là cây hài | Jonas "hay cười, cây hài chính". Tariq không còn ghi hài | Đổi | Bản 6 sửa mục 5 của Tariq (tính cách, biểu cảm giận, idle đá máy) để bỏ chất hài, chuyển sang Jonas. Brief mục 5 đã theo hồ sơ tay | artist |
| 44 | Điểm yếu của Jonas | "Liều, thiếu kế hoạch" (B6:40), cặp Noor và Jonas dựa vào việc "Noor giữ Jonas khỏi liều" (B6:52) | Nhược chỉ còn né tránh, không để lộ mình buồn. Ưu thêm "linh hoạt" | Đổi | Nếu Jonas không còn liều thì cặp Noor và Jonas ở B6 mục 3 mất một chiều đỡ. Đề xuất: Noor đỡ Jonas bằng cách nhìn thẳng vào chuyện xấu thay Jonas (Noor nghĩ quá nhiều, Jonas né tránh, B6:79 đã ghi hai người là hai cực) | artist, gd-story |
| 45 | Nét ngược | Mỗi người một nét ngược lật dấu vẻ ngoài, lộ dần qua truyện (B6:68 tới 86) | Gộp thẳng vào ưu và nhược: Mei "bình tĩnh nhất lúc nguy cấp" và Tariq "dịu dàng với thứ mong manh" thành ưu, Noor "sợ mất người" và Jonas "né tránh" thành nhược | Khớp nội dung, đổi cách trình bày | Giữ hoạt ảnh nét ngược của B6 mục 4 vì nội dung không đổi | artist |
| 46 | Mei | Hậu đậu, hơi tự ti (B6:130) | Nhược: yếu, nhỏ, hậu đậu, sợ hãi. Mô tả: cute, học thức | Đổi nhẹ | "Sợ hãi" cạnh "bình tĩnh nhất lúc nguy cấp" cần một luật bật rõ để không đọc thành mâu thuẫn. Đề xuất giữ mốc của B6:85: sợ chuyện thường ngày, bình tĩnh khi Oxy cả nhóm thấp hoặc có người đang ngạt | artist, gd-story |
| 47 | Jonas | Lạc quan, nhiệt huyết, thân thiện, hay cổ vũ (B6:112) | Thêm linh hoạt, tinh tế, chỗ dựa tinh thần | Thêm | Khớp với thế mạnh "Tinh thần" (B6:29) | artist |
| 48 | Cân bằng trên giấy | Nguyên tắc 1: 4 người ngang nhau (B6:9) | Jonas 6 ưu, 2 nhược. Mei 2 ưu, 4 nhược | Khớp | Artist xác nhận ngày 2026-11-27: danh sách ưu nhược chỉ là ví dụ để nhìn rõ tính cách, không phải số đếm, 4 người đã ngang nhau. Không đổi | artist (đã quyết) |
| 49 | Tariq mô tả | "Nóng như lửa, nhưng là người đầu tiên đứng chắn" (B6:148) | Ô mô tả để trống | Thiếu | Điền một dòng mô tả cho đủ 4 người như nhau | artist |
