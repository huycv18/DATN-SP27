# GDD hệ thống: Hồ sơ nhân vật (người chơi, người vớt, thương nhân, The Wardens)

Project: game-moi | Chủ sở hữu: gd-character | Trạng thái: bản đủ, đã sửa đợt 4 sau phiếu GD-031 (2026-11-20), đợt 11 camera isometric (2026-12-20), đợt 14 theo gói bàn giao 22/12 (2026-12-23) | Nguồn: khung mục 3, 7, 10, K12, C2, C10, `../../config/DecisionRegister.csv`, `cot-truyen.md` (Danh mục sơ bộ của gd-story), `story/game-story-v3.md`, brief GD-023 việc 8

## Tóm tắt

Hồ sơ cho art và cho gd-story: mỗi nhân vật có vai, ngoại hình, silhouette, màu nhận diện, biểu cảm cần có và yêu cầu art 2D vector. Ngoại hình và silhouette là của gd-character. Tính cách, lời thoại, mâu thuẫn riêng là của gd-story (`cot-truyen.md`), file này chỉ trích phần cần cho art. Hành vi ở cảng của thương nhân là của gd-quan. Chỉ số người chơi nằm ở `nguoi-choi.md`. Tầng: trình bày. Ưu tiên: bản đầu.

## Hiện hành

| Mục | Giá trị | Nhãn |
|---|---|---|
| Người chơi | 4 preset gắn 4 slot màu, mỗi preset một silhouette riêng, đổi tên được | Cả bốn chọn được trong MVP (Lead 2026-12-28) |
| Người vớt | 5 người theo K12, tên theo gd-story | Ingrid và Linh MVP, ba người còn lại Sau MVP |
| Thương nhân The Veyl | 5 chủng tộc, mỗi chủng một thương nhân có tên | Tikko MVP, bốn người còn lại Sau MVP |
| The Wardens (chế độ và quân của Daskel, người Sennari) | Daskel (độc tài Sennar, boss BS-5), Maro (gián điệp của Daskel), lính The Wardens | Sau MVP |
| Sevra Ilvane (người thừa kế, giả làm Ilsume) | Một nhân vật hai trạng thái: TR-2 thương nhân che mạng, NP-5 người thừa kế bỏ mạng | Sau MVP |
| Người phụ | Odile, Bram, Elias, Wren | Sau MVP, Bram chỉ giọng qua sóng ở chương 1 |
| Rig | Một rig xương chung cho nhân loại, 4 skin người chơi, người vớt dùng cùng rig | MVP |
| Phong cách | 2D vector, bóng đổ phẳng 2 mức, nét viền theo màu tối của vùng | Chốt khung |

Danh mục sơ bộ (để vai khác đọc): nhân vật người chơi mã PC-1 đến PC-4 (preset Việt, Jonas, Mei, Niamh), người vớt mã RS-1 đến RS-5 (Ingrid, Linh, Rafa, Amara, Yusuf), thương nhân mã TR-1 đến TR-5 (Tikko, Ilsume, Dromm, Vaeth, Nhem). The Wardens mã WD-P1 và WD-P2 (Daskel, Maro, không trùng mã WD-01 đến WD-04 là đơn vị chiến đấu của gd-combat), người phụ mã NP-1 đến NP-4 (Odile, Bram, Elias, Wren). NP-5 là Sevra Ilvane, trạng thái thứ hai của TR-2 Ilsume (cùng một nhân vật). Chủng tộc: Sennari là chủng của Daskel, Sevra, Maro và lính The Wardens, không thêm chủng mới.

## 1. Mục đích với người chơi

- Người chơi nhận ra đồng đội trong co-op ở cỡ 95 điểm ảnh cao trên màn 1080p (nhân vật cao 1 u, camera size 5,7 thấy 20,3 u ngang, asset vẫn vẽ 108 điểm ảnh) trong một liếc, kể cả khi ping, bay nhanh, hay có Driftlife che bớt.
- Người vớt và thương nhân là chỗ đặt giọng hài nhẹ (B9). Hình dáng phải gợi được tính cách.
- Phục vụ pillar CP1 (khám phá) và CP5 (vũ trụ kể chuyện qua thứ bạn vớt được): màu và chi tiết ngoại hình mang manh mối, ví dụ kẻ cải trang sạch hơn thương nhân thật.
- 30 giây đầu: người chơi thấy 1 đến 4 buồng và màu cùng hình slot trên bộ đồ của mình. Ingrid và Linh chưa xuất hiện, họ lần đầu hiện ở mốc C1.4 và C1.6 của `cot-truyen.md` (khi vớt từ Station Cinder).

## 2. Luật (quy ước chung, áp cho mọi hồ sơ)

1. Thang tỉ lệ `MVP`: người trưởng thành cao 1 u. Mỗi hồ sơ ghi chiều cao theo u. Cỡ hiển thị mục tiêu 108 điểm ảnh một u trên màn 1080p, nguồn vẽ gấp 4 lần.
2. Silhouette test `MVP`: tô đen cả nhóm trong cùng cảnh, ở cỡ hiển thị, phải phân biệt từng nhân vật trong 1 giây. Mỗi nhân vật có ít nhất hai đặc điểm ngoại hình nhận ra được khi tô đen (hình mũ, tỉ lệ thân, đồ mang sau lưng, phụ kiện).
3. Màu `MVP`: mỗi nhân vật có một màu nhận diện (nhấn lớn) và tối đa 6 màu chính cộng 2 màu nhấn nhỏ. Bão hòa luôn là kênh S của HSV, đo bằng công cụ lấy mẫu màu. Người chơi dùng nhấn từ 70% ở mảng màu slot trên bộ EVA trắng. Vải trắng của đồ trạm và EVA theo hình là `#F5ECE0` (ngả ấm), khác The Wardens ở chỗ không đi cặp với lục acid. Người vớt và thương nhân dùng nhấn tới 45%. Áo, giáp và cờ của chế độ The Wardens dùng tông tối xanh tím nhấn lục acid, viền trắng xương. Lục acid không ai khác dùng. Sevra khi bỏ mạng không dùng cặp này.
4. Rig `MVP`: một bộ xương chung cho nhân loại, chung mọi clip (từ 2026-12-24 người chơi là model 3D còn người vớt là 2D, hai bên có còn chung rig hay không: TBD). Chiều cao preset (0,8 đến 1,2 u) là scale đều của rig, chênh tối đa 20% quanh 1,0 u. Mỗi preset người chơi được chỉnh riêng tỉ lệ xương đầu, vai, hông, tay, chân trong khoảng 0,8 đến 1,25 lần (bảng Tỉ lệ preset ở 2b.1, Lead duyệt 2026-11-26, `de-xuat-4-pc-vai-tam-ly.md`). Riêng PC-1 Việt và PC-4 Niamh: hình thiết kế, chân dung và hình dựng 3D theo tỉ lệ của hình chốt ở `art/C/16-concept-art-v2/nhan-vat/chinh/` (Lead 2026-12-24). PC-2 Jonas và PC-3 Mei theo hình của Thơ ngày 2026-12-28 trên nhánh `feature/artist`, cùng thư mục. Phần còn lại phân biệt bằng hoán đổi bộ phận (mũ, bình Oxy, túi, phụ kiện). Trước khi vẽ hết clip, artist chạy thử Mang thành phẩm, Kéo vật, Ngạt trên cả 4 preset để kiểm méo. Chủng tộc The Veyl mỗi chủng một rig riêng, mức độ đơn giản. Ngoại lệ ghi tên: Wren (0,6 u) dùng rig trẻ em riêng đơn giản.
5. Bộ đồ `MVP bậc 0 và 1`: người chơi lắp mảnh theo 4 trục (bình Oxy, Suit, bộ đẩy, Cargo) ở `nguoi-choi.md` mục 2.6, mỗi bậc là một biến thể mảnh, không vẽ lại cả nhân vật. Toolbelt cố định 4 ô nên không có biến thể theo số ô (LOCKED D-EXP-40). Cấp vũ khí và dụng cụ là của từng người, hình thiết bị do `vat-pham.md` giữ.
6. Màu và hình slot `MVP`: slot gán cố định theo slot, không theo người, hiện trên HUD đồng đội và ping kèm hình để không chỉ dựa vào màu: Slot 1 ▽ cam `#F26B1D`, Slot 2 ○ lam ngọc `#1FB5D6`, Slot 3 □ vàng chanh `#D8E21F`, Slot 4 ◇ hồng tím `#D6309B`. Việt đổi từ ○ sang ▽, Jonas nhận ○ (2026-12-24). Bảng này là nguồn duy nhất, `ux-ui.md` đọc từ đây.
    Màu slot cũng dùng cho viền nét đứt khi người chơi bị lớp 0 che và cho vòng tầm bay (ellipse trên mặt phẳng lớp 1) ngoài không gian (`nguoi-choi.md` mục 7). Hex không đổi, vẫn đọc từ bảng này.
7. Nguồn tính cách `MVP`: tính cách, nghề, quốc gia, mâu thuẫn, quest theo `cot-truyen.md`.
8. Solace `MVP`: là thông tin mồi, kết game mở (B4, B9, K10). Hồ sơ không viết Solace là đích thật hay giả. Riêng Odile (NP-1) giữ niềm tin "tới Solace" tới hết chương 3 và mất niềm tin ở chương 4 (log 73, `cot-truyen.md`). Hồ sơ của mọi nhân vật khác không gắn đích Solace.
9. Co-op `MVP`: không nhân vật nào cần đúng N người chơi để hiện diện (C4). Chơi 1 người thì ba buồng còn lại tắt, tên trên buồng lấy từ các preset chưa dùng.
10. Hình không đổi luật `MVP`: chiều cao, tỉ lệ xương từng preset (luật 4) và silhouette chỉ là hình. Va chạm, tầm nhặt, vùng trúng giữ bán kính 0,4 u cho mọi preset (công bằng co-op).
11. Slot và người vào sau `MVP`: người tỉnh dậy ban đầu chọn preset, mỗi preset một slot, không trùng. Người vào sau lấy preset trống đầu tiên theo thứ tự Việt, Niamh, Jonas, Mei (giữ nguyên slot, màu, ký hiệu của preset đó), và bắt buộc đặt tên mới. MVP dùng ngoại hình gốc của preset đó, biến thể B (đổi tóc, râu hoặc kính) là Sau MVP (PROPOSED, log GDM 136). Buồng tắt vẫn tắt với tên mặc định của preset, người vào sau là người khác, không lấp buồng. Đánh đổi ở MVP: người vào sau có thể giống hệt người trên buồng đã tắt, chỉ khác tên. Hết slot thì hiện "Phòng đầy" (xem `nguoi-choi.md` 2.9).
12. Màu cùng cảnh `MVP`: hai nhân vật cùng cảnh phải khác nhau từ 25 độ Hue hoặc từ 25 điểm bão hòa hoặc từ 25 điểm sáng (V của HSV). Bộ màu đã kiểm bằng script cho cả 20 nhân vật, 0 cặp trượt.

13. Người cứu tỉnh ngay trong ngày được cứu `MVP` (LOCKED D-ST-05). Sửa khoang người đó phụ trách thì mở chức năng.

### 2a. Số đo màu cùng cảnh của dàn MVP (2026-12-23)

Màu đo: Việt `#F26B1D`, Niamh `#D6309B` (mảng slot trên EVA và viền, cổ, dải nhấn của đồ trạm), Ingrid `#6A8DB8`, Linh `#8A7FC9`, Tikko `#C2A77E`. Luật 12 (HSV, mắt thường): cả 10 cặp đạt. Cột sau là ΔE CIEDE2000, mù màu giả lập theo Machado 2009 mức 1,0, "xám" là chỉ còn độ sáng. Ngưỡng 10 lấy theo phép kiểm của Art (PROPOSED), số dưới ngưỡng in đậm. Jonas và Mei chưa đo.

| Cặp | Mắt thường | Protan | Deutan | Tritan | Xám |
|---|---|---|---|---|---|
| Việt - Niamh | 41,6 | 50,4 | 39,9 | 10,4 | 10,1 |
| Việt - Ingrid | 43,9 | 45,3 | 48,9 | 58,5 | **3,2** |
| Việt - Linh | 44,2 | 51,0 | 53,0 | 37,5 | **3,9** |
| Việt - Tikko | 23,2 | 17,3 | 13,8 | 20,3 | **7,1** |
| Niamh - Ingrid | 38,0 | 16,4 | **8,3** | 55,7 | **6,9** |
| Niamh - Linh | 24,5 | 14,4 | 11,6 | 37,2 | **6,2** |
| Niamh - Tikko | 46,7 | 45,0 | 31,3 | 24,9 | 17,1 |
| Ingrid - Linh | 11,3 | **5,4** | **3,6** | 14,7 | **0,7** |
| Ingrid - Tikko | 34,9 | 35,4 | 38,6 | 39,0 | 10,3 |
| Linh - Tikko | 41,3 | 40,9 | 42,1 | 27,7 | 10,9 |

Kết luận: không dựa vào màu để phân biệt. Cặp Việt và Niamh sát ngưỡng ở tritan và xám, nên phải tách bằng (1) silhouette (Việt vai rất rộng, Niamh hông rộng và người mảnh. Trong trạm: tóc búi và tóc thả dài qua gối. Chiều cao 1,0 u và 0,94 u gần bằng nhau nên không dùng để phân biệt), (2) ký hiệu ▽ và ◇ trên ngực, không chỉ trên HUD. Hai người chung một mẫu đồng phục ngoài không gian nên mũ và ba lô không dùng để phân biệt. Các cặp có NPC dưới ngưỡng tách bằng silhouette ở mục 2b.

## 2b. Hồ sơ từng nhân vật

### 2b.1 Nhân vật người chơi (PC-1 đến PC-4) và người vào sau

Vai: người sống sót của Ember, kíp vận hành trạm, không ai là chuyên gia (chuyên gia là những người vớt). Bộ đồ có màu và hình slot. Người tỉnh dậy ban đầu chọn một preset và đổi tên được, preset không ai chọn rơi vào buồng hỏng là người đã chết, tên trên buồng giữ tên mặc định. Nhân vật người chơi không có lời thoại riêng. Người vào sau theo luật 11 mục 2 (đặt tên mới, không lấp buồng tắt, biến thể B là Sau MVP).

| Mã | Slot, màu nhận diện | Tên mặc định | Vai truyện | Vai trong nhóm | Chiều cao | Silhouette (khi tô đen) | Ngoại hình | Nhãn |
|---|---|---|---|---|---|---|---|---|
| PC-1 | Slot 1 ▽, cam Ember `#F26B1D` | Nguyễn Việt | Kíp vận hành trạm | Người truyền lửa | 1,0 u | Tam giác ngược, dáng chuẩn làm mốc: đầu rất nhỏ, vai và bắp tay rất to, eo nhỏ, chân thuôn thành chữ V. Ngoài không gian: mũ bầu kính, ba lô có đèn tròn và ăng-ten gập | Tóc búi gọn sau gáy. Trong trạm: áo khoác chần bông trắng lót và cổ cam mở phanh, ▽ trên ngực áo, áo lót navy không tay, quần liền thân trắng tuột nửa trên buộc tay áo ngang hông, một tay áo đẩy quá khuỷu, dây vải cam ở cổ tay, đèn tròn đeo chéo ngực, quần không túi, bốt navy đế cam. Ngoài: đồng phục chung (mô tả dưới bảng), mảng cam | MVP |
| PC-2 | Slot 2 ○, lam ngọc `#1FB5D6` | Jonas Weber | Kíp vận hành trạm | Chỗ dựa | 0,94 u | Hình tròn: thân tròn to ngang, đầu nhỏ, tay và bàn tay to, chân ngắn. Ngoài không gian: mũ bầu kính, hai bình sau lưng, đèn xách | Gọng kính, tóc nâu rối, ký hiệu ○. Trong trạm: quần yếm trắng viền lam, áo len cổ lọ navy xắn tay, bốt navy đế lam. Ngoài: bộ EVA trắng chần phồng, tấm vai ngực lam ngọc, đai chéo sẫm | MVP |
| PC-3 | Slot 3 □, vàng chanh `#D8E21F` | Mei Tanaka | Kíp vận hành trạm | Cây hài | 0,82 u | Dáng mảnh: tay chân mảnh, váy xếp tấm xòe từ eo. Ngoài không gian: mũ bầu kính có hai đèn tròn như tai, hai bình sau lưng, đèn xách | Tóc bob xoăn nâu, kẹp tóc vàng chanh, ký hiệu □. Trong trạm: bộ liền thân trắng, áo gile phồng vàng chanh, váy xếp tấm, bốt navy đế vàng chanh. Ngoài: cùng váy, tấm ngực vàng chanh, găng sẫm | MVP |
| PC-4 | Slot 4 ◇, hồng tím `#D6309B` | Niamh Doyle | Kíp vận hành trạm | Bộ não | 0,94 u | Thấp hơn Việt một chút, đầu nhỏ, eo rất nhỏ, hông rất rộng, tay chân mảnh thuôn. Trong trạm thêm tóc thả dài qua gối. Ngoài không gian: mũ bầu kính, ba lô có đèn tròn và ăng-ten gập | Trong trạm: tóc thả dài qua gối, đuôi tỏa lọn mềm, bộ liền thân trắng ôm kéo khóa kín, cổ đứng hồng tím, gile bốc hàng navy vai độn viền hồng tím, hai miếng ◇ ở ngực, thẻ tên trơn, túi ngực cài bút, đai navy, hộp danh sách kiểm bên hông, dải hồng tím ở bắp tay và đùi, đệm gối, bốt navy cổ hồng tím. Ngoài: tóc gọn trong mũ, đồng phục chung, mảng hồng tím | MVP |

Đồng phục ngoài không gian dùng chung cho Việt và Niamh, may theo vóc, khác màu slot, ký hiệu và màu phụ kiện: mũ bầu kính vỏ trắng vành màu slot, hai đèn vuông, vòng cổ kim loại, tấm vai ngực màu slot mang ký hiệu, hộp điều khiển có đồng hồ áp nối ống về ba lô, ba lô nắp màu slot có đèn tròn và ăng-ten gập, khớp vải sẫm ở vai và khuỷu, vòng kim loại ở bắp tay, cổ tay, eo, dải màu slot ở bắp tay và đùi, đai, túi đùi, găng và bốt màu sẫm, đệm gối, cổ bốt màu slot. Phụ kiện sẫm của Việt là navy `#4B4B69`, của Niamh là xám than `#50505F`. Màu slot trên vải: Việt `#FF7828`, Niamh hồng trầm `#D25E98`. Màu slot trên giao diện, vòng chân và ký hiệu vẫn là `#F26B1D` và `#D6309B`. Dưới đáy ba lô có một vòi đẩy nhỏ bằng thép xám ngay từ cấp 0, lửa đẩy ngắn màu xanh lam nhạt. Lên Thruster cấp 1 thì thay bằng vòi lớn (LOCKED, Lead 2026-12-24).

Tỉ lệ preset (luật 4). Đồ trong trạm, mặt, dáng và tỉ lệ cơ thể của Việt và Niamh theo `turnaround-viet-v2.png`, `turnaround-niamh-v2.png` ở `art/C/16-concept-art-v2/nhan-vat/chinh/` (Lead 2026-12-24, thay bốn hình `style-citizen-sleeper/`). Đồ ngoài không gian theo `turnaround-viet-ngoai-v2.png`, `turnaround-niamh-ngoai-v3-3.png`, dáng bay theo `do-ngoai-hai-nguoi-chot-7.png` cùng thư mục. Áp cho hình thiết kế, chân dung và model 3D. Số tạo hình dưới bảng. Jonas và Mei cũng theo hình (Lead 2026-12-28):

| Preset | Vai trong nhóm | Hình khối | Chiều cao | Đầu | Bề rộng vai | Hông | Tay, bàn tay | Chân |
|---|---|---|---|---|---|---|---|---|
| PC-1 Việt | Người truyền lửa | Theo hình | 1,0 u | theo hình | theo hình | theo hình | theo hình | theo hình |
| PC-2 Jonas | Chỗ dựa | Tròn | 0,94 u | theo hình | theo hình | theo hình | theo hình | theo hình |
| PC-3 Mei | Cây hài | Mảnh, chi tiết vuông | 0,82 u | theo hình | theo hình | theo hình | theo hình | theo hình |
| PC-4 Niamh | Bộ não | Theo hình | 0,94 u | theo hình | theo hình | theo hình | theo hình | theo hình |

Tỉ lệ tạo hình (đo trên bộ hình `style-citizen-sleeper/` cũ, bộ mới chưa đo lại, lệch thì theo hình mới. Tính trên chiều cao người):

| Preset | Đầu | Eo | Hông |
|---|---|---|---|
| PC-1 Việt | Khoảng 1/13 | Nhỏ, ở 45% chiều cao tính từ đỉnh đầu | Khoảng 22% chiều cao |
| PC-4 Niamh | Khoảng 1/9 | Khoảng 1/3 bề ngang hông | Trái 12,6%, phải 11,2% chiều cao tính từ giữa eo |

Niamh cao 0,94 u cả trong trạm và ngoài không gian. PC-1 và PC-4: áo quần sạch, không mòn, vá, bẩn. NPC nhân loại (người vớt, người phụ) vẫn khoảng 5,5 đầu, thân gọn khỏe.

Chưa thử tô đen hình mới ở cỡ hiện trên màn 95 px (1080p) và 63 px (720p). Bản thử cỡ 140 px của Art: mặt chỉ còn mảng, nhận ra nhau nhờ dáng, tóc và màu. Phải thử lại khi có model trong game cùng clip.

Thứ tự chiều cao: Việt 1,0, Jonas và Niamh 0,94, Mei 0,82. Hai PC nữ không cao hơn hai PC nam (Lead 2026-11-26). Dáng MVP: Việt vai rộng eo nhỏ, Niamh hông rộng tay chân mảnh. Jonas tròn, tay to. Mei thấp nhất, dáng mảnh. Hình slot ▽ ○ □ ◇ là icon UI, không phải hình khối thân.

Nhân dạng để art dựng (khớp `cot-truyen.md` khối GD-079, GD-079 Lead chốt 2026-11-25: bốn PC ngang nhau về luật, không vai trò hay kỹ năng riêng, 2 nam 2 nữ, không ai da màu, PC-1 là nam chính người Việt Nam):

| Mã | Tên, quốc gia | Giới tính, tuổi | Da | Tóc | Nét mặt khi bình thường |
|---|---|---|---|---|---|
| PC-1 | Nguyễn Việt, Việt Nam | Nam, khoảng 29 | Sáng ấm (`#FDBE97`) | Nâu đen (`#413844`), dài, búi gọn sau gáy, vài lọn xõa | Mắt sáng và thẳng, cười nửa miệng, cằm hơi ngẩng |
| PC-2 | Jonas Weber, Đức | Nam, khoảng 34 | Sáng | Nâu rối, râu lún phún | Mắt hiền sau kính, hơi gù khi nghe, gật chậm |
| PC-3 | Mei Tanaka, Nhật Bản | Nữ, khoảng 26 | Sáng | Nâu đậm, bob xoăn | Mắt to tròn, má phồng khi tập trung, cười toe rồi nghĩ ra trò khác |
| PC-4 | Niamh Doyle, Ireland | Nữ, khoảng 36 | Sáng | Nâu lạnh (`#654F51`), rất dài, trong trạm thả qua gối, ngoài trạm gọn trong mũ | Mặt mềm, mày hơi nhíu, mắt liếc như đang tính, nhìn xuống khi bị khen |

Cả bốn dùng chung rig, chung chỉ số, chung kỹ năng. Ngoại hình ở bảng trên chỉ là hình, không chi tiết nào gợi vai gameplay.

Trong trạm: nhân vật không mặc bộ đồ ngoài, mặc đồ trạm riêng theo tính cách (mô tả ở bảng PC-1, PC-4), nền trắng `#F5ECE0` và navy, màu slot ở cổ, lót, viền và dải nhấn. Phân biệt trong và ngoài (PROPOSED): trong trạm không mũ, không ba lô, thấy rõ tóc. Mặt thấy rõ nên cần biểu cảm đầy đủ. Theo hình mới (Lead 2026-12-24), thay luật đồ trạm không mặc trắng 2026-12-23.

Biểu cảm cần có (8, mặt thấy trong trạm và qua tấm kính mũ ngoài không gian): bình thường, vui, lo, đau (trúng đòn), sợ và ngạt, mệt, quyết tâm, ngạc nhiên. Cảm xúc phụ cho emote: vẫy, ngón cái (hai emote MVP).

Yêu cầu art: rig chung, 4 skin. Mỗi người có hai bộ màu (bộ đồ ngoài và đồ trạm), mỗi bộ tối đa 6 màu chính cộng 2 nhấn. Biến thể bộ đồ: bình Oxy 5 bậc, Suit 4 cấp, bộ đẩy 4 bậc, Cargo 5 bậc, xem bảng 7. Đai Toolbelt 4 ô là chi tiết cố định trên skin.

### 2b.2 Người vớt (RS-1 đến RS-5), mở tính năng trạm (K12)

Người vớt là NPC. Ingrid, Linh, Rafa được kéo từ buồng ngủ đông của xác trạm nên mặc đồ Seed Station (xám nhạt, mòn, mang số hiệu buồng). Amara và Yusuf đang thức ở Lantern và Veyl Waypost, mặc đồ nghề của họ (blouse, áo phản quang). Mỗi người một nhấn trầm. Tính cách, quest: `cot-truyen.md`.

| Mã | Tên | Vai | Chiều cao | Silhouette (khi tô đen) | Ngoại hình | Màu nhận diện | Biểu cảm cần có | Nhãn |
|---|---|---|---|---|---|---|---|---|
| RS-1 | Ingrid Halvorsen | Kỹ sư, mở xưởng | 0,95 u | Thấp và rộng vai, tóc búi cao, đai công cụ lớn và kính bảo hộ đẩy lên trán | Trạc 45 đến 50 tuổi, tóc vàng rơm. Tay áo xắn tới khuỷu, găng da, tạp dề thợ xanh, vết dầu, mỗi vai một túi hộp, số buồng 03-A trước ngực. Cờ lê khổng lồ dài khoảng 0,8 u, vác vai. Chiều cao tính tới đỉnh búi tóc | Xanh cobalt trầm `#6A8DB8` | Bình thường, bực, tập trung, vui khi sửa được, mệt | MVP |
| RS-2 | Linh Tran | Thông dịch viên, mở khoang liên lạc | 1,05 u | Gầy cao, tai nghe vành lớn, áo khoác xòe tới gối, khăn choàng, máy bảng cầm tay | Trạc 30 tuổi. Tóc bob, tai nghe tím có micro, áo khoác chần của trạm màu trắng ngà viền tím, khăn choàng tím dệt họa tiết sóng âm, số buồng 05-A trước ngực | Tím chàm trầm `#8A7FC9` | Bình thường, lịch sự, bối rối trước thương nhân, lo, cười ngượng | MVP |
| RS-3 | Rafael Ortega (Rafa) | Hoa tiêu, mở khoang dẫn đường | 1,1 u | Dáng thẳng, mũ lưỡi trai hoa tiêu, khăn quàng dài buông sau lưng | Ria nhẹ, áo hoa tiêu có dây vai, bản đồ cuộn đeo lưng | Đỏ gạch trầm `#B8665C` | Bình thường, mơ màng nhìn bản đồ, tự tin, hoảng, hài hước | Sau MVP |
| RS-4 | Amara Okafor | Nhà sinh học, mở nghiên cứu và nuôi | 1,0 u | Áo blouse dài, tóc xù lớn có kẹp, hộp mẫu đeo ngực | Blouse ngả vàng, găng cao su, kính lúp gập trên cổ, sổ ghi mẫu kẹp tay | Lục thẫm trầm `#6FA88A` | Bình thường, tò mò sáng mắt, buồn (cú lật Driftlife), giận, dịu dàng khi nuôi | Sau MVP |
| RS-5 | Yusuf Demir | Trưởng cảng, thêm bến và tiện ích cảng | 1,15 u | Vai to, mũ cứng có đèn, áo phản quang, bộ đàm trước ngực | Râu rậm, cốc trà hay cầm tay, găng, áo phản quang bạc màu | Olive trầm `#9AA06A` | Bình thường, cau có, quát điều phối, hài lòng khi tàu đi đúng giờ, lo | Sau MVP |

Tính cách trích từ `cot-truyen.md` để art đặt dáng và biểu cảm:

| Tên | Nghề, quốc gia | Tính cách | Gợi ý cho dáng và mặt |
|---|---|---|---|
| Ingrid | Kỹ sư, Na Uy, làm giàn khoan biển | Thẳng, khô, làm trước nói sau, đùa không đổi nét mặt | Mặt ít biểu cảm, vai và tay to, đùa chỉ ở mắt |
| Linh | Thông dịch viên, Việt Nam | Nhanh miệng, khéo, giữ thể diện cho cả hai bên, dịch quá trung thực | Nghiêng đầu, tay hay chen vào, cười lịch sự |
| Rafa | Hoa tiêu, Chile | Mơ mộng, mê tín với sao, sợ chịu trách nhiệm cho đường đi | Mắt hay nhìn lên, nói vòng, hay chạm bùa trên cổ |
| Amara | Nhà sinh học, Nigeria | Tỉ mỉ, ấm, nói chuyện với mẫu vật | Cúi sát mẫu, tay nhẹ, nghiêm hẳn khi nói tuyệt chủng |
| Yusuf | Trưởng cảng, Thổ Nhĩ Kỳ | Ồn ào, hiếu khách, mặc cả là niềm vui, quát và pha trà | Dáng to, tay vung, hay cầm cốc trà |

Yêu cầu art người vớt: dùng cùng rig xương người chơi, hoán đổi bộ phận, bảng 6 màu chính cộng 1 nhấn trầm. Clip riêng: Ingrid (đập búa, đo), Linh (bấm bảng, đứng nghe), Rafa (trải bản đồ), Amara (soi mẫu), Yusuf (vẫy tay điều phối). Clip "thức dậy từ buồng ngủ đông" dùng chung cho Ingrid, Linh, Rafa (khác mặt). Amara và Yusuf dùng clip "bước xuống từ xuồng hoặc Skiff" (Sau MVP).

Chương xuất hiện và chức năng K12 đầy đủ:

| Tên | Chương | Khoang, chức năng K12 |
|---|---|---|
| Ingrid | 1 | Xưởng: chế và nâng cấp trang bị |
| Linh | 1 | Khoang liên lạc: gọi tàu, mở giờ giao thương, shop |
| Rafa | 2 | Khoang dẫn đường: mở dải, Skiff |
| Amara | 2 | Nghiên cứu và nuôi Driftlife |
| Yusuf | 3 | Thêm bến và tiện ích cảng |

### 2b.3 Thương nhân The Veyl (TR-1 đến TR-5)

Mỗi chủng một rig và hình khối riêng, để người chơi đọc chủng tộc từ xa rồi mới đến tên. Tính cách theo `cot-truyen.md`. Tính cách chỉ đổi lời, dáng và biểu cảm: không thương nhân nào có sở thích hàng, giá riêng hay mặc cả được. Món mỗi tàu gọi chọn đồng đều trong các loại còn khả dụng và giá cố định (LOCKED D-TRADE-13, D-TRADE-30, luật ở `tram-va-cang.md`). "Mặc cả" ở bảng clip là diễn, không phải cơ chế. Tàu: Tikko TA01, Ilsume TA04, Vaeth TA05, Dromm TA06, Nhem TA10, Maro TA08 (Bram TA03).

| Mã | Tên | Chủng | Chiều cao, tỉ lệ | Silhouette | Ngoại hình | Màu nhận diện | Tính cách (gd-story) | Biểu cảm cần có | Nhãn |
|---|---|---|---|---|---|---|---|---|---|
| TR-1 | Tikko | Oru | 0,7 u, tròn | Thân tròn nhỏ, bốn tay mảnh, đội hộp tôn làm mũ | Da nâu tro, bộ đồ vá chằng, túi đựng phế liệu đeo đầy | Hổ phách nhạt `#C2A77E` | Kẻ mê đồ Trái Đất, quý thứ con người coi là rác, hiểu sai công dụng | Tò mò, mê mẩn, bối rối, mặc cả, vui | MVP |
| TR-2 | Ilsume (tên giả của Sevra Ilvane, trạng thái 1: thương nhân che mạng) | Sennari | 1,6 u, thon | Áo choàng dài nhiều lớp nghi lễ, mũ nhọn cao, mạng che kín mặt | Da trắng ngọc, tay dài, vòng cổ nghi thức, giọng bà lão trang trọng (giả). Dưới áo là dáng người trẻ | Hồng rượu trầm `#A5667A` | Trọng nghi thức, mỗi giao dịch có chuỗi lễ dài (vỏ bọc). Sợ bị nhận ra, đúng mực, lo giấu sau lễ nghi | Trang nghiêm, sốt ruột bị che giấu, hài lòng, bối rối khi lễ bị phá, giật mình khi nghe tên Daskel | Sau MVP |
| TR-3 | Dromm | Brakk | 1,8 u cao, 1,6 u rộng, thân khối | Hình vuông lớn, giáp đá, đầu nhỏ chìm giữa vai | Một mắt lớn, da xám đá có vân kim loại | Xám đá `#6E6A66` nhấn đồng `#B87333` | Ít lời, không bao giờ nói thẳng giá, mặc cả bằng ánh nhìn | Im lặng, nhìn xuống, nhướng mắt, gật rất nhỏ | Sau MVP |
| TR-4 | Vaeth | Aelith | 1,3 u, uyển chuyển | Tua mềm như sứa quanh thân, bể thủy tinh nhỏ đeo vai | Da trong mờ, tua phát sáng, bể chứa một sinh vật nhỏ sống | Oải hương `#CBA6E4` | Nhà sưu tầm sinh vật, coi Driftlife còn sống quý hơn Tally | Mê say, thương cảm, giận khi thấy Driftlife bị hạ | Sau MVP |
| TR-5 | Nhem | Kesh | 1,0 u, lơ lửng | Thân dẹt trôi, nhiều mắt nhỏ, bó dây cáp mạng buông dưới | Da xám đen, mắt trắng nhỏ như điểm sáng, dây cáp có đèn | Xám đen nhấn đỏ tươi nhỏ `#D8382C` | Dân buôn tin, giữ The Lattice, câu ngắn hai vế, áy náy về thông tin giả | Nhìn nghiêng, im lặng, sợ, dè dặt, thú nhận | Sau MVP |

Sevra (NP-5, trạng thái 2, xem mục 2b.5) lộ ra ở cuối chương 3 (C3.8). Từ đó Ilsume không còn che mạng trong trạm.

Ghé cảng từ: Tikko chương 1 (và TA02 là dân Oru vãng lai không tên, dùng rig Oru, biến thể màu), Ilsume chương 2, Vaeth chương 2, Dromm chương 3, Nhem chương 3, Maro chương 3 (hai lần cập bến khi còn cải trang, lộ mặt khi chỉ huy toán bắt cóc Sevra ở N4, mốc C3.8).

Yêu cầu art thương nhân: tàu của mỗi chủng cần màu và hình khối ăn khớp với chủng (yêu cầu tab Assets cho tàu do gd-quan lấy từ hồ sơ này và danh sách tàu). Mỗi chủng cần 6 clip: Idle, Nói, Mặc cả (gật hoặc lắc), Vui, Bối rối, Rời đi.

### 2b.4 The Wardens: chế độ của Daskel (WD-P1, WD-P2, lính)

Đơn vị chiến đấu (WD-01 đến WD-04) do gd-combat giữ, là lính Sennari mặc giáp của chế độ (không thêm chủng tộc, dùng rig Sennari, mặt che bằng mũ giáp). The Wardens là chế độ và quân của Daskel. File này giữ Daskel và Maro. Ngôn ngữ hình: sạch, nhẵn, đối xứng, kỷ luật, đối lập với thương nhân lấm lem và với mạng lưới cách mạng của Sevra (đồ chắp vá). Màu chung của chế độ: tím đêm `#3E3E60` và xanh tím `#7078A0`, nhấn lục acid `#7CFC3A` (đường sáng), viền và gấu trắng xương `#EDEBE0`. Tông tối dễ chìm vào trời đêm và mặt xác tàu, nên trước khi vẽ lính và boss phải thử ở cỡ 83 px mỗi u trên nền map thật. Huy hiệu: ba vạch đứng song song, vạch giữa dài hơn, màu lục acid. Không dùng hình thoi vì trùng ký hiệu slot của Niamh.

| Mã | Tên | Vai | Chiều cao | Silhouette | Ngoại hình | Màu nhận diện | Biểu cảm cần có | Nhãn |
|---|---|---|---|---|---|---|---|---|
| WD-P1 | Daskel, danh xưng tự phong First Warden | Độc tài cầm quyền Sennar, đứng đầu The Wardens, boss BS-5 (chương 3 đến 5, qua lời Maro và tín hiệu, tới Warden Rig ở chương 5). Ghét loài người vì cha là sĩ quan chết trong cuộc chiến vũ trụ đầu tiên giữa các hành tinh (tên cuộc chiến ở `cot-truyen.md` mục Tên mới), cái nhìn phiến diện của hắn | 2,0 u tính tới đỉnh vòng sáng (cao hơn Ilsume nhờ giáp và bục), rất gầy | Cao, tay dài quá gối, vòng sáng có gai sau gáy (halo), mặt nạ nhẵn nửa lục nửa đen, vai giáp lưỡi dao đối xứng | Áo dài cài chéo xanh tím không một vết bẩn, đường lục acid chạy dọc áo, áo choàng loang từ tím đêm xuống gấu trắng xương, huy hiệu chế độ trên ngực, không thấy mắt. Sạch vì hắn tin mình đang dọn dẹp | Tím đêm, xanh tím và lục acid | Bình thản, khinh miệt nhẹ, cuồng tín (mặt nạ nứt khi mất bình tĩnh), thương hại giả, giận lạnh khi nhắc tên Sevra hay cha mình | Sau MVP |
| WD-P2 | Maro | Gián điệp của Daskel săn Sevra, chỉ huy toán bắt cóc. Người Sennari, giả thương nhân của một thương hội Sennari không có thật (tàu TA08), hai lần cập bến khi còn cải trang, lộ mặt ở N4 khi chỉ huy toán bắt cóc (C3.8) | 1,7 u khi cải trang (lưng gù, khúm núm), 1,8 u sau khi lộ | Cải trang: dáng thương nhân Sennari, áo mận chín lưng gù, cổ quạt lớn xám ngọc sau đầu, sạch hơn hẳn thương nhân thật. Lộ mặt: dáng cao gầy, áo dài cài chéo trơn cùng kiểu Daskel, cấp thấp hơn | Khi cải trang: áo mận không vết, đường lục acid mờ 10 phần trăm ở gáy, chi tiết thưởng cho người tinh ý, không ai cần nó để hiểu truyện (CP1). Lộ mặt: cởi áo cải trang, áo xanh tím, lục sáng ở cổ và huy hiệu The Wardens. Da trắng ngọc, tóc xám đá chải ngược, mũi phẳng | Mận chín `#5B3A55` và xám ngọc `#9DB0A8`, lục acid mờ khi cải trang. Xanh tím `#7078A0`, lục acid sáng khi lộ | Vồn vã, hào phóng, hỏi quá nhiều, khi lộ mặt thì phẳng lặng, soi mói | Sau MVP |

Lính The Wardens: một bộ giáp tông tối xanh tím đường lục acid dùng chung rig Sennari, mũ giáp che mặt, 3 biến thể theo loại đơn vị (gd-combat cấp danh sách). Yêu cầu art: Maro cần hai biến thể (cải trang và lộ mặt) dùng chung rig Sennari, đổi lớp phủ. Tàu của Maro cần sạch bất thường trong cảng (gd-quan lấy làm manh mối). Daskel là boss BS-5 nên ngoài 6 clip hội thoại (Idle, Nói, Chỉ tay, Giận, Rút, Rời) cần danh sách clip chiến đấu và cỡ boss do gd-combat cấp (`combat-driftlife.md`), Sau MVP.

### 2b.5 Người phụ (NP-1 đến NP-4) và Sevra (NP-5), Sau MVP

| Mã | Tên | Vai | Chiều cao | Silhouette | Màu nhận diện | Biểu cảm tối thiểu | Nhãn |
|---|---|---|---|---|---|---|---|
| NP-1 | Odile Laurent | Trưởng trạm Lantern, chương 2 | 1,0 u | Gọn, tóc bạc, áo khoác Lantern dài, gậy đèn | Lục đèn pin trầm `#7FAE7A` | Bình thường, nghiêm, mệt, quát | Sau MVP |
| NP-2 | Bram Kowalski | Trưởng xuồng tiếp tế Lantern, tàu TA03, chương 1 qua sóng, chương 2 hiện hình | 1,2 u | Vóc to, râu, mũ nồi, thùng hàng sau lưng | Nâu sẫm `#6B5640` | Bình thường, than thở, vui, xin thêm | MVP (chỉ giọng), Sau MVP (hiện hình) |
| NP-3 | Elias Vance | Thủ lĩnh The Remainers, chương 3 | 1,15 u | Cao gầy, áo bạc màu, băng tay cũ | Xám bạc `#8C95A0` | Bình thường, khắc nghiệt, sợ giấu | Sau MVP |
| NP-4 | Wren | Đứa trẻ sinh trên The Raft, chương 3 và kết | 0,6 u | Rất nhỏ, đầu tròn, áo thùng thình vá | Xanh lá nhạt `#E4F0D0` | Bình thường, tò mò, ngạc nhiên, vui | Sau MVP |
| NP-5 | Sevra Ilvane (trạng thái 2 của TR-2 Ilsume) | Người thừa kế hợp pháp của Ilvane (Steward of Sennar, cha của Sevra, bị Daskel lật đổ, chết trong giam cầm). Giả làm Ilsume để trốn Daskel. Người chơi cứu ở cuối chương 3 (C3.8), hộ tống ở chương 5, nhận tọa độ thật | 1,6 u | Bỏ mạng và mũ nhọn, thân thon cùng rig Sennari với Ilsume, khuôn mặt trẻ, tóc buộc gọn, dáng thẳng hơn dáng bà lão giả | Hồng rượu trầm `#A5667A` (cùng Ilsume), thêm nhấn nhỏ là huy hiệu nhà Ilvane ở cổ áo, không dùng xanh tím và lục acid của The Wardens | Bình thường, kiệt sức, sợ, quyết tâm, đau buồn khi nhắc cha, nhẹ nhõm khi được nhận ra | Sau MVP |

## 3. Tham số

| Tên | Khởi điểm | Khoảng an toàn | Tăng thì | Giảm thì | Nhóm tác động | Nguồn |
|---|---|---|---|---|---|---|
| Điểm ảnh mỗi u khi vẽ asset | 108 | 72 đến 130 | Chi tiết rõ | Silhouette khó đọc | Art | quy cách vẽ, không đổi theo camera. Trên màn camera size 5,7 hiện 95 (1080p), 63 (720p) |
| Chiều cao nhân loại | 0,8 đến 1,2 u | 0,8 đến 1,3 | Nhân vật lớn | Nhỏ | Silhouette | ước |
| Màu chính mỗi nhân vật | 6 | 4 đến 8 | Mịn hơn | Dễ đọc hơn | Art | ước |
| Màu nhấn nhỏ mỗi nhân vật | 2 | 1 đến 3 | Chi tiết | Gọn | Art | ước |
| Bão hòa nhấn người chơi (S của HSV) | từ 70% (đo 78 đến 88%) | 65% đến 90% | Nổi bật | Mờ | Nhận diện co-op | ước, đo bằng script |
| Bão hòa nhấn NPC (S của HSV) | tới 45% (đo 5 đến 42%) | 30% đến 55% | Dễ nhầm với người chơi | Hơi nhạt | Nhận diện | ước |
| Chênh scale rig giữa preset | tối đa 20% quanh 1,0 u | 10% đến 25% | Khác biệt rõ | Dễ trùng | Rig | ước |
| Số biểu cảm người chơi | 8 | 6 đến 10 | Tốn art | Thiếu cảm xúc | Art | ước |
| Số clip ngoài không gian | 17 (MVP) | 14 đến 20 | Tốn art | Thiếu phản hồi | Art | ước (bảng 7), chốt khi artist có bản thử |
| Số clip trong trạm | 8 | 6 đến 10 | Tốn art | Thiếu | Art | ước |

## 4. Trường hợp biên

| Ca | Xử lý |
|---|---|
| Chơi 1 người, ba buồng tắt | Tên trên buồng lấy từ ba preset chưa dùng, hiện ở cảnh mở |
| Người vào sau trùng slot với nhân vật đã rời | Nhận lại đúng nhân vật cũ nếu cùng tài khoản, không thì preset trống đầu tiên khác theo thứ tự ở luật 11 |
| Hai người chơi cùng chọn một màu | Không cho, màu gắn slot, slot gắn nhân vật |
| Màu nhận diện trùng giữa NPC và Driftlife | Đề xuất gd-combat dùng gam lục lam phát quang và tím sẫm cho Driftlife, tránh cam, vàng chanh, hồng tím và lục acid. gd-combat chưa xác nhận, nếu không đổi thì chấp nhận và kiểm ở review art |
| Vỏ bộ đồ cấp cao đổi màu bộ đồ | Không đổi màu slot, chỉ thêm tấm giáp xám |
| Maro lộ mặt ở N4 (C3.8) | Hiện biến thể lộ mặt khi chỉ huy toán bắt cóc. Ở cảng Maro chỉ xuất hiện trong dáng cải trang (gd-quan, TA08 hai lần cập bến) |
| Người chơi đổi tên | Tên đổi được, hồ sơ không đổi (màu, silhouette, nghề không đổi theo tên) |
| Hai nhân vật người chơi chồng lên nhau khi cùng ở cảng | Đi xuyên nhau (xem `nguoi-choi.md`), màu slot phân biệt |
| Bộ đồ nhiều biến thể cùng lúc | 4 trục độc lập, mỗi mảnh vẽ không che mảnh khác (kiểm lắp thử mọi tổ hợp bậc đầu và bậc cuối) |
| Nhân vật chìm vào nền không gian tối | Nhân vật có viền sáng mảnh 2 điểm ảnh khi ngoài không gian |
| Cảnh trong trạm cỡ khác ngoài không gian | Giữ 108 điểm ảnh một u, nếu camera trạm khác thì silhouette test lại (UI quyết, `ux-ui.md`) |
| Người vào sau khi đã có đủ 4 nhân vật lưu | Hiện "Phòng đầy", host xóa nhân vật người đã rời để nhường slot |
| Người vào sau mang ngoại hình trùng người đã chết trên buồng tắt | MVP: ngoại hình gốc và tên mới bắt buộc, buồng tắt giữ tên mặc định, chấp nhận hai người trông giống nhau. Sau MVP: dùng biến thể B |

## 5. Ràng buộc vật lý của luật

- Một artist 2D cho cả game (khung). Rig chung, skin ghép mảnh vừa sức một artist cho 4 người chơi cộng 5 người vớt.
- Silhouette phải đọc ở 108 điểm ảnh cao: chi tiết dưới 4 điểm ảnh không tính là đặc điểm nhận diện.
- Co-op 4 người cùng màn trong trạm: 4 màu slot, 5 nhấn người vớt, vẫn phải đọc, nên cặp màu bão hòa cao và bão hòa thấp đã chia để không nhầm.
- Hồ sơ không cần đúng N người chơi (luật 9).

## 6. Yêu cầu cho engineer / tool

| Mục | Yêu cầu |
|---|---|
| Rig | Một prefab xương chung cho nhân loại, skin theo preset, bộ phận hoán đổi theo ID mảnh (ví dụ `part_oxy_0`) |
| Màu slot | Đọc từ bảng slot (4 mã hex) để dùng cho HUD, ping, viền đồng đội |
| Biến thể bộ đồ | Gắn mảnh theo cấp Suit, Oxy, Thruster, Cargo chung của nhóm (`nguoi-choi.md` mục 2.6) |
| Biểu cảm | Hoán đổi bộ phận mặt theo sự kiện (trúng đòn, ngạt, cứu, nhặt vật hiếm) |
| Dữ liệu | Hồ sơ nhân vật ở dạng ScriptableObject (`CharacterProfile`): ID, tên, màu, preset, chiều cao. Tiền tố PC, RS, TR, WD-P cho MVP và sau, NP chưa đưa vào ScriptableObject (Sau MVP) |
| Tên | Tên người chơi đổi được, lưu theo nhân vật |

## 7. Yêu cầu cho art, UI, tutorial, audio (gửi GDM để vào tab Assets)

Yêu cầu chung: nhân vật người chơi là model 3D dựng từ tranh 2D (Lead 2026-12-24), NPC và thương nhân là 2D vector. Rig xương, bóng đổ phẳng 2 mức, viền theo màu tối của vùng, bảng màu theo mục 3. Thời lượng clip theo giây (ước), loop ghi chú.

Nhân vật người chơi là model 3D quay theo hướng (`nguoi-choi.md` 7c), nên mỗi clip chỉ làm một lần trên rig, không nhân theo hướng vẽ. Ngoài không gian 17 clip, trong trạm 7 clip MVP. Ngoài không gian nhân vật lơ lửng, không clip nào có chân chạm sàn.

Clip nhân vật người chơi ngoài không gian (mỗi clip dùng cho 4 skin):

| # | Clip | Thời lượng | Loop | Nhãn |
|---|---|---|---|---|
| 1 | Idle trôi | 2,0 | Có | MVP |
| 2 | Bay (4 nghiêng theo hướng, blend) | 0,8 | Có | MVP |
| 3 | Hãm | 0,3 | Không | MVP |
| 4 | Lướt | 0,25 | Không | MVP |
| 5 | Nhặt | 0,2 | Không | MVP |
| 6 | Khai thác (Drill, Cutter) | 0,8 | Có | MVP |
| 7 | Bắn vũ khí | 0,4 | Không | MVP |
| 8 | Kéo vật | 0,8 | Có | MVP |
| 9 | Kích Recall | 1,0 | Có | MVP |
| 10 | Chia Oxy | 0,8 | Có | MVP |
| 11 | Trao đồ | 0,5 | Không | MVP |
| 12 | Trúng đòn | 0,3 | Không | MVP |
| 13 | Ngạt | 1,5 | Có | MVP |
| 14 | Được cứu | 1,0 | Không | MVP |
| 15 | Gục và thất bại | 1,5 | Không | MVP |
| 16 | Ping chỉ tay | 0,3 | Không | MVP |
| 17 | Bắn Plasma Tether (giữ, kéo theo mục tiêu) | 0,5 | Không | MVP |

Dáng đã dựng trên bản web (đợt 26, dựng bằng khớp, hòa giữa hai dáng 0,1 đến 0,2 giây, PROTOTYPE, Lead đã chơi trên bản web đợt 26, Lead có thể chỉnh). Mô phỏng, tầm, va chạm và thời gian dùng đồ không đổi theo dáng:

| Clip | Phải thấy gì |
|---|---|
| 1 Idle trôi | Người thả lơ lửng. Sau 5 giây đứng yên có cử chỉ riêng: Việt vươn vai nhìn xa, Niamh liếc đồng hồ Oxy ở cổ tay |
| 2 Bay | Lấy đà thì gập người đẩy tới, vào cua thì nghiêng vào trong |
| 3 Hãm | Chân đưa ra trước, tay dang |
| 4 Lướt | Duỗi thẳng, tay ép sát người, vòi phụt dài |
| 5 Nhặt | Với tay tới vật |
| 6 Khai thác | Hai tay ghì cả ba món. Khoan: rung nhỏ. Thermal Cutter: kéo lưỡi nung theo đường dài. Salvage Cutter: đè đĩa cưa xuống, người rung theo đĩa |
| 7 Bắn vũ khí | Hai tay giữ súng, thân ngả ra sau, tay co, mạnh theo súng (`vat-pham.md` 2.4). Plasma Rifle tì vai, ngả mạnh nhất |
| 8 Kéo vật | Người đổ về trước, tay vòng ra sau giữ dây, chân đạp |
| 9 Kích Recall | Giơ tay lên cao |
| 12 Trúng đòn | Gập bụng 0,25 giây, bật theo hướng đòn |
| 13 Ngạt | Hai tay ôm, người run |
| 17 Bắn Plasma Tether | Súng phóng vác ngang hông, hai tay giữ, hai chân đạp, người ngả sau, căng dần theo thanh bắt |

Mọi trang bị cầm hai tay, trừ Bộ kích nguồn (LOCKED hướng dáng, Lead 2026-12-25). Dáng hai tay của clip 6, 7, 17 chưa dựng trên bản web. Các clip khác giữ dáng đã dựng, món đang cầm nằm ở tay sau (PROPOSED).

Ở cảng: đứng thì có thở, bưng thùng thì ngả lưng và bước ngắn, giao hàng thì đưa hai tay ra. Chưa dựng riêng: 10 Chia Oxy, 11 Trao đồ, 14 Được cứu, 15 Gục, 16 Ping.

Clip trong trạm (isometric, đi 8 hướng, model quay theo hướng đi, `nguoi-choi.md` 7c):

| # | Clip | Thời lượng | Loop | Nhãn |
|---|---|---|---|---|
| 1 | Idle | 2,0 | Có | MVP |
| 2 | Đi | 0,8 | Có | MVP |
| 4 | Mang thành phẩm (đi) | 0,8 | Có | MVP |
| 5 | Lấy và giao thành phẩm | 0,4 | Không | MVP |
| 6 | Tương tác | 0,5 | Không | MVP |
| 7 | Mặc bộ đồ | 1,0 | Không | MVP |
| 8 | Thức dậy từ buồng ngủ đông | 3,0 | Không | MVP |
| 9 | Bước xuống từ xuồng hoặc Skiff (Amara, Yusuf) | 2,0 | Không | Sau MVP |

Clip idle đứng tại chỗ riêng từng preset (GD-079, thay clip Idle chung ở dòng 1 khi đứng yên trong trạm, 2,0 giây loop, tắt được trong tùy chọn, không chạy khi đang điều khiển). Buồng của preset không ai chọn đóng nắp thành hòm dùng chung có biển tên, bấm vào hiện dòng ở `cot-truyen.md` mục "Dòng trên buồng đã tắt":

| Preset | Clip idle | Nhãn |
|---|---|---|
| PC-1 Việt | Đấm nhẹ nắm tay vào lòng bàn tay, vươn vai rồi ngẩng nhìn ra xa | MVP |
| PC-2 Jonas | Khoanh tay đứng yên lâu, thỉnh thoảng đẩy gọng kính dù kính không trượt | MVP |
| PC-3 Mei | Vỗ balo hai cái, nhún tại chỗ rồi xoay tròn nhìn quanh | MVP |
| PC-4 Niamh | Liếc đồng hồ Oxy, gãi gáy khi thấy mình bị nhìn, rồi xoay vai | MVP |

Biến thể mảnh bộ đồ (xem `nguoi-choi.md` mục 2.6):

| Trục | Số biến thể | Mô tả hình | MVP cần |
|---|---|---|---|
| Bình Oxy | 5 | Từ một bình nhỏ tới ba bình ghép | Bậc 0 và 1 |
| Suit | 4 | Từ vải trơn tới giáp dày | Cấp 0 và 1 |
| Bộ đẩy | 4 | Từ một vòi tới hai vòi lớn, phụt sáng hơn | Bậc 0 và 1 |
| Cargo | 5 | Từ túi nhỏ tới túi lớn buộc ngoài | Bậc 0 và 1 |

Clip riêng NPC MVP (rig nhân loại cho Ingrid và Linh, rig Oru cho Tikko):

| Nhân vật | Clip (giây, loop) | Số clip | Biểu cảm | Nhãn |
|---|---|---|---|---|
| Ingrid | Idle 2,0 loop, Đập búa 0,8 loop, Đo 0,6, Vui khi sửa được 1,0 | 4 | 5 (bình thường, bực, tập trung, vui, mệt) | MVP |
| Linh | Idle 2,0 loop, Bấm bảng 0,8 loop, Đứng nghe 1,5 loop, Cười ngượng 0,8 | 4 | 5 (bình thường, lịch sự, bối rối, lo, cười ngượng) | MVP |
| Tikko | Idle 1,5 loop, Nói 1,0 loop, Mặc cả 0,8, Vui 0,8, Bối rối 0,8, Rời đi 1,2 | 6 | 5 (tò mò, mê mẩn, bối rối, mặc cả, vui) | MVP |

Danh sách yêu cầu để GDM đưa vào tab Assets:

| Mã Assets | Việc | Số lượng | Nhãn |
|---|---|---|---|
| CHR-PC | Skin người chơi (rig chung) | 4 | MVP |
| CHR-RS | Người vớt (Ingrid, Linh MVP) | 2 MVP, 5 tổng | MVP |
| CHR-TR | Thương nhân (Tikko MVP) | 1 MVP, 5 tổng | MVP |
| CHR-WD | Daskel, Maro (hai biến thể), giáp lính The Wardens (3 biến thể) | 6 | Sau MVP |
| CHR-SEVRA | Sevra và Ilsume: một rig Sennari, hai lớp phủ (che mạng, bỏ mạng), 5 biểu cảm trạng thái 2, clip Idle, Nói, Chạy trốn, Kiệt sức, Bị kéo trong kén | 2 lớp phủ, 4 clip | Sau MVP |
| CHR-NP | Người phụ | 4 | Sau MVP |
| CHR-FACE | Biểu cảm người chơi | 8 | MVP |
| CHR-PART | Mảnh bộ đồ theo 4 trục | 18 biến thể tổng (5, 4, 4, 5), MVP cần 8 (bình 2, Suit 2, bộ đẩy 2, Cargo 2) | MVP |
| CHR-ANIM | Clip người chơi ngoài và trong trạm | 17 và 8 (cộng 1 Sau MVP) | MVP |
| CHR-ANIM-PC-IDLE | Clip idle riêng 4 preset (bảng trên) | 4 | MVP |
| CHR-PROP-HOM | Hòm buồng ngủ đông của người đã mất: buồng đóng nắp kim loại kín, biển tên trên nắp, tên là chữ của game. Một asset dùng chung cho mọi buồng tắt | 1 | MVP |
| CHR-ANIM-NPC | Clip riêng Ingrid, Linh, Tikko | 14 (bảng dưới) | MVP |
| CHR-RIG | Rig nhân loại, rig Oru (Tikko, TA02), rig trẻ em (Wren) | 2 MVP, 3 tổng | MVP |
| CHR-TA02 | Biến thể màu Oru không tên cho TA02 | 1 | MVP |
| CHR-FACE-B | Biến thể B của 4 preset cho người vào sau | 4 | Sau MVP |

## 7b. Cảm giác (game feel)

- Tham chiếu: khách và người của Dave the Diver có hồ sơ riêng và hài hước từ tính cách [theo `15-character.md` mục 4, nguồn 16 và 18], Spiritfarer cho cách tính cách lộ qua cử chỉ [nguồn 15 của `15-character.md`]. Mượn đúng khoảnh khắc nhận ra nhân vật qua dáng.
- Phản tham chiếu: không để nhân vật khác nhau chỉ ở màu da hay màu áo (lỗi hai loài khách giống nhau trong playbook).
- Phản hồi nhân vật: biểu cảm đổi trong 1 khung hình khi có sự kiện (đau, sợ, cứu), không có độ trễ lên mặt.

## 8. Cách đo thành công và tiêu chí nghiệm thu

Tiêu chí nghiệm thu (gd-qa pass hoặc fail):
1. Silhouette test: tô đen 4 preset người chơi cạnh nhau ở 108 điểm ảnh một u, 5 người dùng thử phân biệt đúng 4 nhân vật trong 1 giây ở ít nhất 90% lượt. Lặp ở 1280x720 (72 điểm ảnh một u) với cùng ngưỡng 90% `MVP`.
2. Tô đen người vớt và thương nhân MVP (Ingrid, Linh, Tikko), mỗi nhân vật nhận ra đúng vai ở ít nhất 80% lượt `MVP`. Phần còn lại Sau MVP.
3. Mỗi nhân vật có từ 1 đến 6 màu chính cộng tối đa 2 nhấn, đo bằng công cụ lấy mẫu màu, và bão hòa (S của HSV) đúng khoảng mục 3 `MVP`.
4. Lắp thử bộ đồ ở bậc 0 và bậc cuối của mọi trục: không mảnh nào che hoặc cắt mảnh khác. `MVP` chỉ tới bậc cuối có art MVP (bậc 1 của bình, Suit, bộ đẩy, Cargo), bậc còn lại Sau MVP.
5. `MVP` Hai nhân vật bất kỳ trong cùng cảnh cách nhau từ 25 độ Hue, hoặc chênh bão hòa từ 25 điểm, hoặc chênh sáng từ 25 điểm (luật 12). Đo lại bằng script khi artist đổi màu.
6. `MVP` Mọi nhân vật MVP có đủ clip trong bảng mục 7. Biểu cảm: người chơi đủ 8, Ingrid, Linh, Tikko đủ 5 theo bảng mục 7.

## 9. Lệch khỏi tham chiếu

| Mục | Tham chiếu | Mình lệch ở đâu | Bằng chứng |
|---|---|---|---|
| Người mở tính năng | Dave: mỗi NPC mở một tính năng, quest hoặc chương [D10][D8] | Người vớt NPC mở tính năng, nhưng cũng có chủ đề vớt từ buồng ngủ đông (K12) | Khung K12 do Lead chốt |
| Khách có hồ sơ | Dave có VIP và khách khó tính có backstory [nguồn 16 và 18 của `15-character.md`] | Thương nhân The Veyl có chủng tộc và silhouette riêng, đọc từ xa | Silhouette test mục 8 |
| Nhân vật chính | Dave một nhân vật cố định | 4 preset slot màu cho co-op, đổi tên được | C1, C2 do Lead và GDM chốt |

## 10. Câu hỏi mở

| # | Câu hỏi | Đề xuất | Ai quyết |
|---|---|---|---|
| 1 | Người chơi vào sau có dùng cảnh Skiff hoặc xuồng Bram cần art riêng không | Dùng clip Thức dậy từ buồng ngủ đông và nền buồng, không clip riêng (cảnh tối đa 3 câu, bỏ qua được) | gd-story, GDM |
| 2 | Người vào sau dùng preset có sẵn hay tùy chỉnh ngoại hình | MVP dùng preset, tùy chỉnh Sau MVP | GDM |
| 3 | Camera trạm có cùng tỉ lệ 108 điểm ảnh một u không | Giữ, chốt cùng gd-ux | gd-ux |
| 4 | Quốc gia gốc của người vớt và thương nhân ảnh hưởng đến đồ mặc không | Chỉ chi tiết nhỏ (hoa văn), không đổi silhouette | gd-story |
| 5 | Tàu của từng chủng Veyl cần hồ sơ hình riêng | Có, gd-quan giữ danh sách tàu, gd-character cấp màu và hình khối | gd-quan |
| 6 | Có thêm phong cách chữ cho tên người chơi trên đầu không | Có, màu slot, cỡ nhỏ | gd-ux |

## Co-op 1 đến 4 người

| Mục | 1 người | 2 người | 3 người | 4 người |
|---|---|---|---|---|
| Nhân vật hiển thị | 1 preset, 3 buồng tắt có tên preset khác | 2 preset, 2 buồng tắt | 3 preset, 1 buồng tắt | 4 preset, không buồng tắt |
| Art cần | Cả bốn preset (MVP) | Cả bốn preset (MVP) | Cả bốn preset | Cả bốn preset |
| Màu và hình slot theo thứ tự vào sau | ▽ cam | Thêm ◇ hồng tím | Thêm ○ lam ngọc | Thêm □ vàng chanh |
| Người vào sau | Preset trống đầu tiên (Việt, Niamh, Jonas, Mei), ngoại hình gốc (biến thể B Sau MVP), đặt tên mới | Như vậy | Như vậy | "Phòng đầy", không vào được |
| Người rời phiên | Không áp | Nhân vật đứng ở khoang buồng ngủ đông, không điều khiển | Như 2 người | Như 2 người |
| Người vớt, thương nhân | Như nhau | Như nhau | Như nhau | Như nhau |

Kiểm: không hồ sơ nào đổi theo số người ngoài số preset hiển thị và số buồng tắt.

## Lịch sử thay đổi

| Ngày | Thay đổi | Lý do | Ai |
|---|---|---|---|
| 2026-11-20 | Bản đủ đầu tiên | GD-023 | gd-character |
| 2026-11-20 | Khớp lượt 1b: preset người chơi là kíp vận hành trạm, tính cách và tàu theo gd-story, Maro giả Sennari, Solace là mồi, gỡ dấu chờ gd-story | GD-023 1b | gd-character |
| 2026-11-20 | Đợt 4 sau GD-031: bộ màu sinh lại và kiểm bằng script (HSV), hình slot, luật slot và người vào sau, luật chiều cao không đổi va chạm, Odile giữ niềm tin tới chương 4, clip bắt sống MVP, bảng clip và biểu cảm NPC MVP, 108 điểm ảnh một u, nhãn MVP | GD-023 Đ4 | gd-character |
| 2026-11-20 | Đợt 6 phản diện mới: Daskel là độc tài Sennar, Sevra (NP-5) gộp với Ilsume hai trạng thái, Maro là gián điệp của Daskel, lính The Wardens là người Sennari, bỏ ý tham lam hơn loài người và đạo đức giả | GD-033 | gd-character |
| 2026-11-23 | Sửa câu văn theo đánh giá humanizer (production/reports/2026-11-23-humanizer-gdd.md): bỏ lịch sử trong thân luật, phủ định thừa, câu chốt lặp. Không đổi luật, số, ID. Chuyển xuống đây: The Wardens không còn là một chủng tộc, là chế độ và quân của Daskel | Rà văn phong GDD | gd-character |
| 2026-11-25 | Đội hình bốn PC mới: PC-1 Lê Quốc Bảo (nam Việt Nam), PC-4 Niamh Doyle (nữ Ireland), bảng giới tính, tuổi, da, tóc, nét mặt, bỏ râu và hộp y tế PC-4 (đổi túi dụng cụ thường), thêm 4 clip idle và 4 vật để lại vào yêu cầu art mục 7, bốn PC ngang nhau về luật | GD-079 | gd-character |
| 2026-11-25 | Lead đặt tên PC-1 là Nguyễn Việt (gọi ngắn Việt), thay Lê Quốc Bảo | GD-079 | GDM |
| 2026-11-25 | PC-4 đổi dáng: cao và mảnh, vai hẹp, bỏ vai rất rộng. Lead xem concept: "PC-4 đô con quá, cô ấy là phụ nữ mà" | GD-078 | GDM |
| 2026-11-26 | Niamh từ 1,2 u xuống 0,98 u, vẫn dáng cao mảnh nhưng thấp hơn Việt và Jonas. Lead: "nữ dáng người cao nhưng đừng để nó cao hơn mấy thằng đàn ông chứ" | Lead xem bảng so dáng bản 4 | GDM |
| 2026-11-26 | Tỉ lệ chung đổi sang khoảng 5,5 đầu, thân gọn khỏe, bàn tay và giày cỡ thường. Lead xem bản 3: "giờ thì người bị to quá béo béo" | Lead xem concept bản 3 | GDM |
| 2026-11-26 | Tỉ lệ chung chắc, khoảng 4,5 đầu, theo ảnh mẫu Lead. Niamh bỏ "rất cao gầy, chân tay dài", bảng Tỉ lệ preset của Niamh về gần chuẩn (đầu 1,0, chân 1,05). Lead: "kiểu như này đẹp mà, người kiểu kia dài ngoằng ấy" | Lead xem concept bản 2 | GDM |
| 2026-11-26 | Khung 4 vai tâm lý: cột Vai trong nhóm, silhouette theo hình khối (tròn, vuông, tròn phóng đại, tam giác), bảng Tỉ lệ preset, luật 4 cho chỉnh tỉ lệ xương riêng từng preset 0,8 đến 1,25 lần, nét mặt và clip idle mới. Không đổi chỉ số, va chạm, slot, màu | Lead duyệt `de-xuat-4-pc-vai-tam-ly.md` | GDM |
| 2026-11-26 | Bỏ CHR-PROP-PC (4 vật để lại, 2 MVP), thay bằng CHR-PROP-HOM (1 hòm dùng chung có biển tên). Lead: "khi chết thì cho đóng hòm hết" | GD-078 | GDM |
| 2026-12-20 | Đợt 11 camera isometric và lớp sâu (Lead chốt): bỏ "top-down 3 hướng" ở mục 7, thay bằng đề xuất cách A (2 hướng vẽ, 50 bộ mỗi skin, chưa chốt), clip 2 và 3 của trạm ghi theo cách chốt, thêm câu ngoài không gian lơ lửng, ghi màu slot dùng cho viền khi bị lớp 0 che và vòng tầm bay. Không đổi số, màu, chỉ số | Lead chốt 2026-12-20, brief đợt 11 | gd-character |
| 2026-12-20 | Đợt 12 Sơ cứu (Lead chốt): clip 10 ghi Chia Oxy và Sơ cứu dùng chung clip. Không đổi số khác | Lead chốt 2026-12-20, brief đợt 12 | gd-character |
| 2026-12-23 | GD-083: tiêu chí 4 ghi phạm vi bậc ở MVP theo cột Notes của checklist, tiêu chí 6 tách biểu cảm người chơi (8) và NPC (5) theo bảng mục 7. Không đổi luật, số | GD-083 | gd-character |
| 2026-12-23 | Đợt 14: mảnh bộ đồ còn 4 trục (bỏ đai dụng cụ, Toolbelt cố định 4 ô), MVP cần 8 mảnh gồm Suit cấp 1 (một mốc nâng cấp mỗi trục), clip đổi theo Plasma Tether, Chia Oxy, gục và thất bại, mang thành phẩm thay clip Sơ cứu và mang thùng, thương nhân không có sở thích hàng hay mặc cả, người cứu tỉnh cùng ngày. Bỏ mục Điểm tự quyết, Phản biện khung, Lệch cần vai khác sửa | GD-SRC-01, D-EXP-40, D-C1-17, D-TRADE-13, D-TRADE-30, D-ST-05 | gd-character |
| 2026-12-23 | GD-092: MVP dùng Việt và Niamh, Jonas và Mei Sau MVP. Đồ trạm màu slot, bộ EVA trắng có mảng slot, đồ sạch. Niamh: hông rộng (tỉ lệ 1,1 PROPOSED), sprite tóc gọn, chân dung tóc dài. Người vào sau lấy preset trống theo thứ tự Việt, Niamh, Jonas, Mei. Thêm mục 2a số đo màu | Lead chốt ở phiên Art 2026-12-23, DECISIONS | gd-character |
| 2026-12-23 | GD-092 log GDM 136: MVP người vào sau dùng ngoại hình gốc của preset trống, biến thể B Sau MVP. Đánh đổi: có thể giống người trên buồng đã tắt, chỉ khác tên | Không thêm art cho MVP | gd-character |
| 2026-12-23 | GD-101: tranh artist là chuẩn mặt, dáng, tỉ lệ cho Việt và Niamh (hình thiết kế, chân dung, 3D, chưa áp sprite). Thêm số đo tranh, sửa luật 4, bảng Tỉ lệ preset, silhouette PC-1 và PC-4. Jonas, Mei chờ Lead | Lead chốt ở phiên Art 2026-12-23 | gd-character |
| 2026-12-23 | Tóc Niamh nâu đỏ thành cam, mô tả đồ trạm của Việt và Niamh, đai túi balo màu đen | Lead chốt màu Niamh, dáng Việt ở phiên Art, ART-31 | GDM |
| 2026-12-24 | Ký hiệu slot: Việt ○ thành ▽, Jonas △ thành ○ | Lead "Đổi sang tam giác", theo hình nhân vật mới | GDM |
| 2026-12-24 | Ngoại hình Việt và Niamh theo bốn hình đã chốt ở `style-citizen-sleeper/`: Niamh 0,80 u, tóc nâu lạnh, đồ trạm mới, một đồng phục ngoài chung, thay chuẩn tranh artist và luật không mặc trắng | Lead: "Sửa theo hình", "Nghe này cứ theo hình mới nhé" | gd-character |
| 2026-12-24 | Bỏ tàn nhang của Niamh, hình chuẩn không có | Lead: "Nghe này cứ theo hình mới nhé" | GDM |
| 2026-12-24 | Thêm chi tiết ngoại hình theo concept: tuổi, tóc và số buồng của Ingrid, Linh. Maro đội mũ trùm thay khăn, mũi phẳng. Hình huy hiệu The Wardens | GDM duyệt concept 24/12 | GDM |
| 2026-12-24 | Đồ ngoài không gian có vòi đẩy nhỏ dưới đáy ba lô từ cấp 0 | Lead: "Thêm vòi nhỏ" | GDM |
| 2026-12-24 | Nhân vật người chơi là model 3D: mục 7 bỏ số hướng vẽ sprite, lật gương và clip đi theo hướng riêng, giữ danh sách clip. Chung rig với người vớt: TBD | DECISIONS 2026-12-24 | gd-tech |
| 2026-12-24 | Ingrid thêm cờ lê khổng lồ và túi hộp ở vai. Linh mặc áo khoác của trạm, khăn choàng tím | Hình chốt của nhánh Art, GDM duyệt, Lead cho lấy về main | GDM |
| 2026-12-24 | Việt, Niamh, Daskel, Maro theo hình mới của nhánh Art: Niamh 0,94 u, tóc thả qua gối. Việt bỏ túi đùi. The Wardens đổi sang tông tối xanh tím nhấn lục. Maro lộ mặt 1,8 u, áo cải trang mận chín | Lead: "Lấy các bản art mới đi nhé" | GDM |
| 2026-12-24 | Đồ ngoài không gian theo hình mới của nhánh Art: phụ kiện của Niamh xám than, hồng trên vải trầm hơn màu slot giao diện | Lead: "Oke follow theo Art mới nhé", "sửa lại hết đi cho đồng bộ" | GDM |
| 2026-12-24 | Dáng đã dựng trên bản web khớp danh sách clip (mục 7). Cỡ trên màn theo camera 5,7 | Đợt 26 phần D | gd-tech |
| 2026-12-25 | GD-116: dáng cầm hai tay cho clip 6, 7, 17 (mục 7) | Lead chốt dáng bảy vũ khí | gd-combat |
| 2026-12-28 | GD-144: Jonas 0,94 u dáng tròn, Mei 0,82 u dáng mảnh tóc bob xoăn nâu, ngoại hình theo hình Thơ, cả hai vào MVP. Bốn người chỉ khác hình. Việt, Niamh giữ nguyên | Lead 2026-12-28, DECISIONS | gd-character |
