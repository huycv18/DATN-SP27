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

#### Sinh hoạt trong trạm (GD-182, đợt 82)

Ingrid và Linh là model 3D và đi lại trong trạm (LOCKED, Lead 2026-12-29). Số và lịch là PROPOSED. Chỉ có sáu việc, không có nhu cầu, tâm trạng hay hệ mô phỏng.

| # | Việc | Khi nào | Hết khi |
|---|---|---|---|
| 1 | Làm việc ở chỗ của mình | Mặc định | 25 đến 45 giây thì chọn việc 2 hoặc làm tiếp |
| 2 | Đi một vòng: tới một chỗ hay tới, đứng 6 đến 12 giây, quay về | Sau mỗi 60 đến 90 giây làm việc | Về tới chỗ làm |
| 3 | Gặp người kia: dừng, quay mặt nhìn nhau 3 giây | Cách nhau dưới 1,2 u, không quá một lần mỗi 60 giây | Hết 3 giây, làm tiếp việc đang dở |
| 4 | Ngoái nhìn người chơi: chỉ xoay đầu, tối đa 70 độ, mất 0,3 giây, không dừng việc | Người chơi gần nhất dưới 2 u | Người chơi ra ngoài 2,5 u |
| 5 | Nói chuyện: dừng, quay cả người về người hỏi trong 0,4 giây | Người chơi bấm nói | Đóng khung thoại, chờ 1 giây rồi làm tiếp |
| 6 | Nghỉ cuối ngày: đứng hoặc ngồi ở phòng của mình | Cuối ngày | Sang ngày mới |

| Buổi | Ingrid | Linh |
|---|---|---|
| Sáng, Chiều | Ở Xưởng | Ở Khoang liên lạc |
| Tối, có phiên bán | Ở Xưởng | Ở bàn liên lạc suốt phiên, không đi vòng |
| Tối, xong phiên hoặc đã bỏ qua hay đi đêm về | Việc 6 | Việc 6 |
| Phòng của người đó chưa sửa | Ở cạnh buồng của mình ở KH01 (GD-136), chỉ làm việc 3, 4, 5 và đứng hoặc ngồi nhìn quanh | Như Ingrid |

| Nét | Ingrid | Linh |
|---|---|---|
| Chỗ làm | Trước lò và thùng phế liệu, hoặc kệ phụ tùng | Đầu bàn liên lạc có tai nghe, hoặc trước màn hình sóng |
| Động tác làm việc | Đập búa 4 đến 6 nhát, đo, thỉnh thoảng lau trán | Bấm bảng, áp tay vào tai nghe đứng nghe, gật đầu |
| Chỗ hay tới | Bàn bản đồ ở Trung tâm (nhìn bản đồ hoặc ngồi ghế xếp), bảng lớn phía bắc, Khoang liên lạc | Ghế xếp quanh bàn bản đồ, bảng lớn phía bắc, Xưởng. Ở phòng mình thì ra xem màn hình sóng |
| Ở chỗ tới | Đứng chống hông nhìn, hoặc ngồi nghỉ | Đứng nghiêng đầu nhìn, hoặc ngồi xem máy bảng |
| Dáng đi (nền GD-168, mục 7.4) | Theo cột Jonas nhưng nhanh và dứt hơn: 1,2 u/s, gót đặt nặng, tay vung ít, nhìn thẳng | Theo cột Niamh: 1,4 u/s, bước nhẹ, cứ 3 đến 5 giây ngoái nhìn một bên trong 0,6 giây |

Không làm phiền người chơi:

1. Chức năng phòng mở ở máy, NPC đang ở đâu cũng dùng được.
2. Người chơi đi xuyên qua NPC (LOCKED T5). Dev bỏ vùng chặn tròn 0,45 u quanh NPC (`CHAN_NPC`, GD-136) khi làm đợt này, vì người đi lại mà chặn sẽ chắn đường.
3. Điểm đứng cách điểm bấm máy và cửa ít nhất 0,8 u. Chỗ cấm dừng vẫn được đi ngang, không dừng quá 2 giây: ô in dấu chân trước bàn chế, khoảng sàn trước chỗ mua hàng, mọi cửa và bậc cửa, lối ra Cảng, trước buồng đang mở (chỗ bấm Ngủ). Cuối ngày đứng hoặc ngồi, không diễn cảnh nằm ngủ (T15). Trạm chưa có cửa sổ trong tranh nên không có việc nhìn ra cửa sổ.
4. Khi mũi tên mục tiêu chỉ vào một người hoặc người đó có thoại truyện chờ nói: đứng yên ở chỗ làm (phòng chưa sửa thì cạnh buồng), đi về đó nếu đang ở ngoài, mũi tên chỉ sẵn vào chỗ làm.
5. Không tìm được đường hoặc quá giờ dự kiến 5 giây thì bỏ việc, về chỗ làm. Lúc vào cảnh trạm, NPC đã đứng sẵn ở chỗ theo buổi, không diễn đường đi.
6. Co-op: máy host quyết chỗ đứng và việc đang làm, mọi máy thấy như nhau. Ngoái nhìn tính theo người chơi gần nhất.

Ingrid mang theo gì và chiếm bao nhiêu chỗ (`art/C/37-ingrid-3d/README.md`):

- Cờ lê lớn 0,8 u để lại ở Xưởng, dựa cạnh chỗ làm. Rời phòng thì đi tay không, không vác, không kéo lê.
- Ingrid ngang 0,67 u tính cả hai tay, tay dang chừng 20 độ khi đi. Qua cửa thì đi giữa cửa. Đứng cạnh người khác thì tâm hai người cách nhau ít nhất 0,9 u.

Ví dụ: chiều ngày 2, Ingrid gõ xong một lượt búa rồi đi ra Trung tâm. Gặp Linh ở giữa đường, hai người nhìn nhau 3 giây. Việt chạy tới, Ingrid chỉ liếc theo. Việt bấm nói thì Ingrid dừng và quay lại.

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
| WD-P2 | Maro | Gián điệp của Daskel săn Sevra, chỉ huy toán bắt cóc. Người Sennari, giả thương nhân của một thương hội Sennari không có thật (tàu TA08), hai lần cập bến khi còn cải trang, lộ mặt ở N4 khi chỉ huy toán bắt cóc (C3.8) | 1,7 u khi cải trang (lưng gù, khúm núm), 1,8 u sau khi lộ | Cải trang: dáng thương nhân Sennari, áo mận chín lưng gù, cổ quạt lớn xám ngọc sau đầu, sạch hơn hẳn thương nhân thật. Lộ mặt: dáng cao gầy, áo dài cài chéo trơn cùng kiểu Daskel, cấp thấp hơn | Khi cải trang: áo mận không vết, đường lục acid mờ 10 phần trăm ở gáy, chi tiết thưởng cho người tinh ý, không ai cần nó để hiểu truyện (CP1). Lộ mặt: cởi áo cải trang, áo xanh tím, lục sáng ở cổ và huy hiệu The Wardens. Da trắng ngọc, tóc xám đá chải ngược, mặt dài cằm nhọn, mũi thẳng. Khi cải trang da ngả hồng, mắt mở to, cười hết miệng. Hình: `turnaround-maro-cai-trang-v4.png`, `turnaround-maro-lo-mat-v5.png`, `bieu-cam-maro-v6.png` ở `art/C/16-concept-art-v2/nguoi/chinh/` | Mận chín `#5B3A55` và xám ngọc `#9DB0A8`, lục acid mờ khi cải trang. Xanh tím `#7078A0`, lục acid sáng khi lộ | Vồn vã, hào phóng, hỏi quá nhiều, khi lộ mặt thì phẳng lặng, soi mói | Sau MVP |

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
| Số động tác ngoài không gian | 18, thêm 9 lớp dụng cụ (MVP) | 16 đến 22 | Tốn art | Thiếu phản hồi | Art | ước (bảng 7), chốt khi artist có bản thử |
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

Yêu cầu chung: nhân vật người chơi là model 3D dựng từ tranh 2D (Lead 2026-12-24), Ingrid và Linh đứng trong trạm cũng là model 3D, cùng bộ xương và cách tô với người chơi, theo đúng tranh 2D đã duyệt, không mang màu slot (Lead 2026-12-29). Chân dung trong khung thoại và thương nhân (Tikko ở trên tàu) giữ 2D vector. Rig xương, bóng đổ phẳng 2 mức, viền theo màu tối của vùng, bảng màu theo mục 3. Thời lượng clip theo giây (ước), loop ghi chú.

Nhân vật người chơi là model 3D quay theo hướng (`nguoi-choi.md` 7c), mỗi động tác làm một lần trên bộ xương chung, không nhân theo hướng vẽ (GD-150, `briefs/dot58-xuong-va-chuyen-dong.md`). Ngoài không gian nhân vật lơ lửng, không động tác nào có chân chạm sàn. Toàn bộ số trong 7.1 và 7.2 là PROPOSED, trừ thời gian và tốc độ đã có ở `nguoi-choi.md`, `vat-pham.md` và config.

Luật chung cho mọi động tác:

1. Lệnh ăn ngay ở khung 0. Di chuyển, Dash, bắn, đạn ra, đổi món và thời gian giữ phím không chờ hình. "Đà (hình)" là phần chỉ vẽ, chạy chồng lên lúc lệnh đã có hiệu lực.
2. Lực đi từ xương dẫn, mỗi khớp ra xa trễ thêm 0,02 đến 0,04 giây: hông, cột sống, bả vai, tay. Đầu và đồ đi kèm về sau cùng.
3. Ngắt: "bất cứ lúc nào" nghĩa là trộn sang động tác mới trong 0,1 giây từ đúng tư thế đang có, không nhảy về tư thế gốc. Trúng đòn, ngạt và gục đè lên mọi động tác.
4. Chân trụ trượt không quá 0,05 u (`nguoi-choi.md` 2.8). Tay luôn nằm đúng chỗ nắm của món đang cầm, súng dài đủ hai tay. Mọi món cầm hai tay, trừ Bộ kích nguồn.
5. Giảm chuyển động: biên độ lắc của đầu, thân thở và đồ đi kèm còn 30%, giữ tư thế nói lên việc đang làm.

### 7.1 Bảng động tác dùng chung

Cột khung: đà, đỉnh, vượt, về, tính bằng giây từ lúc bắt đầu. Động tác lặp ghi theo một vòng.

Trong trạm:

| # | Động tác | Khi nào chạy | Lặp | Giây | Khung chính | Ngắt | Xương dẫn |
|---|---|---|---|---|---|---|---|
| S1 | Đứng thở | Đứng yên | Lặp | 2,0 | Hít: ngực nâng ở 0,8. Vượt: vai lên trễ 0,1. Về: thở ra tới 2,0, gối chùng nhẹ | Bất cứ lúc nào | Cột sống giữa |
| S2 | Cử chỉ riêng | Đứng yên 5 giây, không chạy khi đang điều khiển, tắt được | Một lần | 2,0 | Đà 0,3, đỉnh 0,9, vượt 1,1, về 2,0 (nội dung ở 7.2) | Bất cứ lúc nào | Hông |
| S3 | Bắt đầu đi | Từ đứng sang có hướng | Một lần | 0,2 | Đà (hình) 0,05 hông hạ, đỉnh 0,12 thân ngả tới, vượt 0,16, về nhịp S4 ở 0,2 | Bất cứ lúc nào | Hông |
| S4 | Đi | Đi 1,4 u/s | Lặp | Theo quãng đường, gốc 1,6 bước đôi mỗi giây | Gót chạm, lún, chân qua, nhổm. Tay ngược chân, vai xoay ngược hông | Bất cứ lúc nào | Hông |
| S5 | Chạy nhẹ | Giữ hướng quá 1 giây (2,3 u/s), và giờ giao thương (4,75 u/s) | Lặp | Theo quãng đường, gốc 2,0 | Đạp, rời đất ngắn, tiếp đất, gối nhún. Thân ngả 8 độ, khuỷu gập 80 độ | Bất cứ lúc nào | Hông |
| S6 | Dừng | Thả hướng | Một lần | 0,3 | Đà: không. Đỉnh 0,08 chân trước ghim, hông hạ. Vượt 0,16 thân và đầu đổ tới. Về 0,3 | Bất cứ lúc nào | Hông |
| S7 | Quay tại chỗ | Đổi mặt khi đứng (540 độ/s) | Một lần | 0,35 cho 180 độ | Đà (hình) 0,04 đầu quay trước, đỉnh 0,17 thân, vượt 0,27, về 0,35 chân xoay theo | Bất cứ lúc nào | Đầu rồi hông |
| S8 | Ngoặt khi đi | Đổi hướng quá 45 độ | Một lần, chồng lên S4, S5 | 0,25 | Đầu nhìn hướng mới ở 0,05, thân nghiêng vào cua 8 độ ở 0,12, vượt 0,18, về 0,25 | Bất cứ lúc nào | Đầu rồi cột sống |
| S9 | Bấm máy | Tương tác với máy | Một lần | 0,5 | Đà 0,08 vai lùi, đỉnh 0,18 ngón chạm, vượt 0,24 ấn sâu, về 0,5 | Bất cứ lúc nào | Bả vai |
| S10 | Nhặt | Nhặt vật trên sàn hoặc bàn | Một lần | 0,4 | Đà (hình) 0,05 mắt nhìn vật, đỉnh 0,18 gối gập, tay tới. Vượt 0,26, về 0,4 | Bất cứ lúc nào | Hông |
| S11 | Bưng hàng | Cầm thành phẩm, đứng hoặc đi (còn 85% tốc độ) | Lặp | Theo S4, S5 | Lưng ngả sau 6 độ, khuỷu sát sườn, thùng nhún trễ 0,05 sau hông, bước ngắn | Bất cứ lúc nào | Hông |
| S12 | Giao hàng | Giao thành phẩm cho tàu | Một lần | 0,4 | Đà 0,08 thùng kéo vào bụng, đỉnh 0,2 đưa hai tay ra, vượt 0,28, về 0,4 | Bất cứ lúc nào | Hông |
| S13 | Kéo cần | Cần gạt | Một lần | 0,6 | Đà 0,12 vươn tay nắm cần, đỉnh 0,3 dồn trọng tâm ra sau, vượt 0,38 cần nảy, về 0,6 | Bất cứ lúc nào | Hông |
| S14 | Nói chuyện | Đang mở thoại (nhân vật không có lời) | Lặp | 1,5 | Gật ở 0,3, dồn chân ở 0,8, một tay đưa nhẹ ở 1,1, về 1,5 | Bất cứ lúc nào | Đầu |
| S15 | Nằm trong buồng | Trước khi tỉnh | Lặp | 3,0 | Nằm, ngực phập phồng, đầu nghiêng nhẹ | Khi tỉnh | Cột sống giữa |
| S16 | Tỉnh dậy | Rời buồng ngủ đông | Một lần | 3,0 | Đà 0,6 ngón tay động, đỉnh 1,6 ngồi dậy, vượt 1,9 chúi đầu, về 3,0 đứng | Theo cảnh mở | Cột sống dưới |
| S17 | Mặc bộ đồ | Ra chuyến | Một lần | 1,0 | Đà 0,15, đỉnh 0,5 sập mũ, vượt 0,65 vai nhún, về 1,0 | Theo chuyển cảnh | Bả vai |

Ngoài không gian:

| # | Động tác | Khi nào chạy | Lặp | Giây | Khung chính | Ngắt | Xương dẫn |
|---|---|---|---|---|---|---|---|
| K1 | Lơ lửng | Không đẩy, đã dừng | Lặp | 2,0 (đứng yên 5 giây thì chen S2) | Nhấp nhô ±0,2 u, xoay nhẹ ±4 độ, hai chân lệch pha, tay thả lỏng | Bất cứ lúc nào | Hông |
| K2 | Đẩy đi tám hướng | Có hướng bay. Một bộ trộn theo góc giữa hướng bay và hướng mặt | Lặp | 0,8 | Vào: đà (hình) 0,05 thân gập, đỉnh 0,15 ngả theo lực đẩy 10 độ, vượt 0,22, về 0,3. Chân thả trễ 0,1 | Bất cứ lúc nào | Cột sống dưới (chỗ đeo bộ đẩy) |
| K3 | Đổi hướng | Đẩy lệch quá 90 độ so với đà trôi | Một lần | 0,35 | Đà: không. Đỉnh 0,1 hông bẻ sang trước, chân văng theo đà cũ. Vượt 0,22, về 0,35 | Bất cứ lúc nào | Hông |
| K4 | Hãm khi thả tay | Tự chạy lúc buông phím hay cần, dừng sau 0,3 giây. Biên theo tốc độ lúc buông, trôi chậm thì không diễn | Một lần | 0,5 | Đỉnh 0,08 chân văng tới trước, thân ngả ngược, tay dang, vòi đẩy phụt ngược một nhịp kèm tiếng xì ngắn. Vượt 0,2 thân lắc trả. Về 0,5 còn xoay nhẹ | Bất cứ lúc nào, bấm hướng mới là ngắt | Hông |
| K5 | Dash | Lao 0,22 giây | Một lần | 0,45 | Đà (hình) 0,03 co người khi đã lao, đỉnh 0,1 duỗi thẳng, tay ép sát. Vượt 0,25 chân quăng. Về 0,45 | Sau 0,22 giây thì bất cứ lúc nào | Cột sống dưới |
| K6 | Va đá | Chạm vách khi đang bay | Một lần | 0,3 | Đỉnh 0,06 bên chạm co lại, tay đỡ. Vượt 0,15 bật đầu. Về 0,3 | Bất cứ lúc nào | Bộ phận chạm, rồi cột sống |
| K7 | Trúng đòn | Mất Oxy vì đòn | Một lần | 0,3 | Đỉnh 0,06 gập bụng, bật theo hướng đòn. Vượt 0,14 đầu và tay văng. Về 0,3 | Dash, đòn mới | Cột sống giữa |
| K8 | Ngạt | Oxy về 0 ở co-op | Lặp | 1,5 | Hai tay ôm cổ mũ, người co, run nhỏ, chân đạp yếu | Khi được cứu, thoát, gục | Cột sống trên |
| K9 | Uống Oxy | Giữ G (bình 1,5 giây) và Cache (2,0 giây) | Một lần, dài bằng thời gian giữ | 1,5 hoặc 2,0 | Đà 0,2 tay xuống đai, đỉnh 0,5 đưa bình lên cổ mũ và giữ, vượt: ngực phồng khi đầy, về 0,2 | Thả phím, trúng đòn, Dash | Bả vai |
| K10 | Recall | Giữ F 5 giây | Lặp, mạnh dần | 1,0 mỗi vòng | Một tay giơ cao, tay kia giữ món, người rung tăng dần, khung cuối duỗi thẳng | Thả phím, trúng đòn, ra xa | Bả vai |
| K11 | Kéo buồng ngủ đông | Đang gắn dây kéo | Lặp | 0,8 | Người đổ về trước, một tay vòng sau giữ dây, chân đạp luân phiên, giật nhẹ khi dây căng | Thả dây, ngạt | Hông |
| K12 | Qua cửa khí | Cảnh cửa khí | Một lần | 1,0 | Đà 0,15 tay bám khung cửa, đỉnh 0,45 kéo người qua, vượt 0,65 chân quăng theo, về 1,0 | Theo chuyển cảnh, không kéo dài cảnh | Bả vai rồi hông |
| K13 | Nhặt | Bấm E | Một lần | 0,2 | Đỉnh 0,08 tay rảnh với tới, mắt theo. Về 0,2 | Bất cứ lúc nào | Bả vai |
| K14 | Chia Oxy | Giữ V gần đồng đội | Lặp | 0,8 | Một tay đặt lên bộ đồ bạn, đầu nghiêng nhìn, thân đưa theo nhịp nạp | Thả phím, trúng đòn | Bả vai |
| K15 | Trao đồ | Giữ E 0,5 giây | Một lần | 0,5 | Đà 0,1, đỉnh 0,3 đưa tay, về 0,5 | Một người ngạt, thả phím | Bả vai |
| K16 | Được cứu | Đạt ngưỡng thoát ngạt | Một lần | 1,0 | Đà 0,15 còn co, đỉnh 0,4 ưỡn ngực hít, vượt 0,6 tay dang, về 1,0 | Di chuyển | Cột sống giữa |
| K17 | Gục và thất bại | Hết đồng hồ ngạt hoặc hết Oxy khi chơi một mình | Một lần | 1,5 | Đỉnh 0,4 người giật duỗi, vượt 0,7 tay chân buông, về 1,5 trôi xoay chậm | Không | Cột sống giữa |
| K18 | Ping chỉ tay | Ping | Một lần | 0,3 | Đỉnh 0,1 tay chỉ, vượt 0,16, về 0,3 | Bất cứ lúc nào, khi đang giữ súng dài thì chỉ quay đầu | Bả vai |

Dụng cụ và vũ khí (thân trên chạy riêng, chồng lên di chuyển):

| # | Động tác | Khi nào chạy | Lặp | Giây | Khung chính | Ngắt | Xương dẫn |
|---|---|---|---|---|---|---|---|
| V1 | Cầm | Có món ở tay, không dùng | Lặp | 2,0 | Súng chúc xuống 20 độ, khuỷu lỏng, súng trễ theo thân 0,05 | Bất cứ lúc nào | Cột sống trên |
| V2 | Ngắm | Đang dùng trang bị, giữ thêm 0,4 giây sau khi thôi | Lặp | Liên tục | Đầu quay trước, rồi ngực, rồi tay. Ba đốt sống chia góc xoay, hông theo khi lệch quá 60 độ. Đường đạn bám con trỏ ngay, không chờ thân | Bất cứ lúc nào | Cột sống trên |
| V3 | Bắn | Bấm bắn | Một lần | Tether 0,3, Stasis 0,4, Rifle 0,6 | Đà: không, đạn ra khung 0. Đỉnh 0,05 súng thụt. Vượt 0,12. Về ở hết thời lượng | Phát sau, đổi món, Dash | Bả vai (Tether: hông) |
| V4 | Giật | Sau mỗi phát | Một lần, chồng lên V3 | Stasis 0,4, Rifle 0,45, Tether 0,2 | Người lùi, súng thụt, thân ngả đúng bảng "Giật lùi khi bắn" (`vat-pham.md` 2.4). Đầu trễ 0,04, chân văng trễ 0,08 | Phát sau | Cột sống giữa |
| V5 | Hết đạn | Bấm bắn khi hết đạn | Một lần | 0,3 | Đỉnh 0,06 bóp cò, súng không thụt, đầu liếc xuống súng ở 0,15, về 0,3 | Đổi món, bất cứ lúc nào | Đầu |
| V6 | Đổi món | Phím 1 đến 4 | Một lần | 0,25 | Hình món mới hiện ở khung 0. Đỉnh 0,08 xoay vai đưa lên, vượt 0,16, về 0,25 | Bắn ngay được | Bả vai |
| V7 | Giữ luồng Tether | Đang bắt | Lặp | 0,8 | Vác ngang hông hai tay, hai chân đạp, người ngả sau, căng dần theo thanh bắt, rung tăng khi mất ổn định. Đứt: giật ngược 0,15 | Thả phím | Hông |
| V8 | Khoan | Giữ dùng Mining Drill | Lặp | 0,5 (một nhát 10 sát thương) | Đà (hình) 0,08 chỉ ở vòng đầu, đỉnh 0,15 ghì tới, rung nhỏ, về 0,5 | Thả phím, rời tầm | Cột sống giữa |
| V9 | Cắt | Giữ dùng Thermal hoặc Salvage Cutter | Lặp | 0,5 | Thermal: kéo lưỡi nung theo đường dài. Salvage: đè đĩa cưa xuống, người rung theo đĩa | Thả phím, rời tầm | Cột sống giữa |

Bộ kích nguồn xách một tay, dùng S9 với tay còn lại. Mỗi dòng S, K, V là một clip hoặc một lớp trộn trên bộ xương chung. Clip của NPC ở trạm (bước xuống từ xuồng hoặc Skiff, Amara và Yusuf, 2,0 giây, Sau MVP) không thuộc bảng này.

### 7.2 Nét riêng từng người

Cùng thời lượng và điểm ngắt ở 7.1, chỉ khác biên độ và độ trễ của hình. Số PROPOSED. Số của Việt và Niamh bắt đầu từ bảng `KIEU` đang chạy (`greybox-web/src/nhan-vat/buoc.mjs`).

| Nét | Việt | Niamh | Jonas | Mei |
|---|---|---|---|---|
| Tính cách lên hình | Chắc, mở vai | Gọn, để ý chung quanh | Nặng, chậm một nhịp | Nhún, nhanh |
| Nhịp bước (nhân nhịp gốc) | 0,91 | 1,03 | 1,05 đến 1,1, đi thì luôn có một chân chạm đất | 1,18 |
| Độ nhún hông khi đi (nhân) | 0,8 | 0,85 | 1,2, lún sâu khi gót chạm | 1,4, bật lên |
| Hai chân cách nhau (nhân) | 1,75 | 0,8 | 1,15 vì hông đã rộng, mũi mở ra | 0,9 |
| Tay cách thân | 0,3 rad, vai mở | 0 rad, khuỷu sát | 0,45 rad, ôm vòng ngoài bụng | 0,15 rad, cẳng tay vểnh |
| Trễ thân trên sau hông | 0,05 giây | 0,04 giây | 0,12 giây | 0,02 giây |
| Quay đầu | Cằm hơi ngẩng, quay cùng ngực, 0,12 giây | Đầu đi trước 0,08 giây, lúc đứng liếc hai bên mỗi 4 giây | Đầu và vai quay một khối, 0,2 giây | Quay nhanh 0,08 giây, nghiêng đầu 8 độ, vượt đà |
| Cử chỉ đứng yên (S2) | Đấm nhẹ nắm tay vào lòng bàn tay, vươn vai, ngẩng nhìn xa | Liếc đồng hồ Oxy ở cổ tay, gãi gáy, xoay vai | Khoanh tay trên bụng, đứng lâu, đẩy gọng kính | Vỗ balo hai cái (trong trạm không balo thì vỗ hai bên hông), nhún, ngó quanh |
| Trúng đòn (K7) | Gồng, lùi vai 0,7 biên, về thẳng ngay | Co người che mặt, liếc về phía đòn | Bụng nảy, người xoay chậm, về có hai nhịp | Văng cả người, tay chân xòe, biên 1,3 |
| Đồ đi kèm lắc | Vạt áo ngang hông trễ 0,06, đèn đeo ngực đung đưa ±8 độ, búi tóc gần như đứng | Tóc dài bốn đốt trễ 0,08 mỗi đốt, ±25 độ, không cắt vào thân, hộp bên hông ±6 độ | Bụng nảy 4% sau hông 0,1, quai yếm giãn, hai bình và đèn xách lắc chậm ±5 độ | Váy xòe tới +20% khi xoay và dừng, tóc bob nảy, móc treo xích ±30 độ |

Ngoài không gian cả bốn có cụm bộ đẩy lắc trễ 0,05 giây, ±3 độ. Vùng va chạm, tốc độ và chỉ số giống nhau cho cả bốn (luật 10).

### 7.3 Câu kiểm bằng mắt khi soi clip

Trả lời có hoặc không. Câu nào "không" thì trả lại.

1. Đi và chạy, tua chậm: chân đang trụ có đứng yên trên sàn không (không trượt)?
2. Bắt đầu, dừng và ngoặt: hông có đi trước, rồi ngực, đầu và tay theo sau không?
3. Dừng lại: tay, đầu hoặc đồ đi kèm có còn đà rồi mới yên không?
4. Ngắt giữa chừng (đang giao hàng thì bỏ đi, đang đi thì quay ngược): có chuyển mượt, không nhảy tư thế không?
5. Mọi góc và mọi động tác với súng dài: hai tay có nằm đúng chỗ nắm, không tay nào xuyên thân hay xuyên súng không?
6. Gập khuỷu và gối hết cỡ, cỡ phóng to: khớp có liền, không hở, không bẹp không?
7. Tô đen, bốn người đi cạnh nhau ở cỡ trong game: có chỉ đúng được ai là ai không?
8. Ngoài không gian, ở cỡ trong game: chân có thả trễ, dừng rồi còn trôi xoay nhẹ, và bấm phím thì người đáp ngay không?

### 7.4 Góc khớp đi và chạy (GD-168)

Thay số góc của S4 và S5 ở 7.1. Mỗi ô là khoảng đạt, Dev viết phép kiểm trước rồi mới dựng. Mọi khoảng là PROPOSED: tâm khoảng tựa trên nguồn ở cuối mục, độ rộng và phần chia theo từng người là của gd-character. Tốc độ, nhịp bước và va chạm giữ nguyên.

Cách đo (độ, đo trên mô phỏng 60 khung mỗi giây, lấy một vòng bước sau khi đã đều):

- Đùi: góc đoạn hông - gối so với phương thẳng đứng, mặt phẳng dọc hướng đi, dương là ra trước.
- Gối: độ gập, 0 là duỗi thẳng.
- Cổ chân: góc bàn chân so với ống chân, 0 là vuông góc, dương là mũi nhấc lên.
- Khuỷu: độ gập, 0 là tay thẳng. Độ chúi: trục ngực so với phương thẳng đứng.
- Pha của một chân: chạm đất (chân vừa đặt), lún (gối gập lớn nhất lúc trụ), đạp (khung cuối còn chạm sàn), đưa chân (chân trên không, lấy đỉnh cả vòng).
- Bay: phần của một vòng mà cả hai chân rời đất.

Đi 1,4 u/s:

| Pha, khớp | Việt | Niamh | Jonas | Mei |
|---|---|---|---|---|
| Chạm: đùi | 25 đến 36 | 20 đến 30 | 25 đến 36 | 20 đến 30 |
| Chạm: gối | 3 đến 15 | 3 đến 12 | 5 đến 18 | 3 đến 12 |
| Chạm: cổ chân | -5 đến 8 | -5 đến 5 | -8 đến 8 | -5 đến 5 |
| Lún: gối | 12 đến 27 | 10 đến 20 | 18 đến 30 | 12 đến 25 |
| Đạp: đùi (âm là ra sau) | -55 đến -4 | -35 đến -4 | -55 đến -4 | -35 đến -4 |
| Đạp: gối | 5 đến 45 | 5 đến 45 | 5 đến 40 | 5 đến 45 |
| Đạp: cổ chân | -25 đến -8 | -25 đến -10 | -18 đến -5 | -28 đến -12 |
| Đưa chân: gối đỉnh | 55 đến 70 | 55 đến 68 | 50 đến 65 | 62 đến 75 |
| Đưa chân: đùi đỉnh | 26 đến 38 | 22 đến 32 | 25 đến 36 | 25 đến 36 |
| Khuỷu, trung bình | 30 đến 45 | 25 đến 40 | 30 đến 50 | 35 đến 50 |
| Độ chúi | 1 đến 4 | 1 đến 4 | 0 đến 3 | 2 đến 5 |
| Bay | 0% | 0% | 0% | 0 đến 3% |

Chạy nhẹ 2,3 u/s:

| Pha, khớp | Việt | Niamh | Jonas | Mei |
|---|---|---|---|---|
| Chạm: đùi | 22 đến 35 | 20 đến 32 | 22 đến 34 | 18 đến 30 |
| Chạm: gối | 12 đến 25 | 12 đến 22 | 15 đến 28 | 12 đến 25 |
| Chạm: cổ chân | 0 đến 15 | 0 đến 12 | 0 đến 12 | -5 đến 10 |
| Lún: gối | 35 đến 50 | 32 đến 45 | 40 đến 55 | 35 đến 50 |
| Đạp: đùi | -45 đến -4 | -30 đến -4 | -48 đến -4 | -28 đến -4 |
| Đạp: gối | 5 đến 35 | 5 đến 30 | 5 đến 38 | 5 đến 30 |
| Đạp: cổ chân | -30 đến -12 | -30 đến -15 | -22 đến -8 | -35 đến -18 |
| Đưa chân: gối đỉnh | 80 đến 100 | 80 đến 95 | 70 đến 90 | 85 đến 105 |
| Đưa chân: đùi đỉnh | 30 đến 45 | 28 đến 40 | 25 đến 38 | 35 đến 48 |
| Khuỷu, trung bình | 80 đến 95 | 75 đến 90 | 70 đến 88 | 90 đến 105 |
| Độ chúi | 5 đến 9 | 4 đến 8 | 4 đến 8 | 7 đến 11 |
| Bay | 25 đến 40% | 22 đến 32% | 15 đến 38% | 18 đến 30% |

Chạy ở Cảng 4,75 u/s:

| Pha, khớp | Việt | Niamh | Jonas | Mei |
|---|---|---|---|---|
| Chạm: đùi | 25 đến 40 | 22 đến 35 | 25 đến 42 | 20 đến 34 |
| Chạm: gối | 15 đến 30 | 15 đến 28 | 18 đến 32 | 15 đến 30 |
| Chạm: cổ chân | -5 đến 15 | -5 đến 12 | -16 đến 12 | -10 đến 10 |
| Lún: gối | 35 đến 52 | 32 đến 48 | 40 đến 65 | 35 đến 52 |
| Đạp: đùi | -50 đến -4 | -35 đến -4 | -52 đến -4 | -32 đến -4 |
| Đạp: gối | 5 đến 35 | 5 đến 30 | 5 đến 38 | 5 đến 30 |
| Đạp: cổ chân | -35 đến -15 | -35 đến -18 | -25 đến -10 | -40 đến -20 |
| Đưa chân: gối đỉnh | 95 đến 115 | 95 đến 110 | 85 đến 105 | 100 đến 120 |
| Đưa chân: đùi đỉnh | 45 đến 60 | 40 đến 55 | 38 đến 52 | 48 đến 62 |
| Khuỷu, trung bình | 85 đến 105 | 80 đến 100 | 75 đến 95 | 95 đến 112 |
| Độ chúi | 9 đến 15 | 8 đến 13 | 7 đến 12 | 10 đến 16 |
| Bay | 45 đến 65% | 45 đến 60% | 40 đến 58% | 40 đến 58% |

Tay, đầu và nhịp (mọi tốc độ):

| Mục | Việt | Niamh | Jonas | Mei |
|---|---|---|---|---|
| Khuỷu trễ sau vai | 0,030 đến 0,045 giây | 0,030 đến 0,040 giây | 0,040 đến 0,050 giây | 0,030 đến 0,035 giây |
| Cổ tay trễ sau khuỷu | 0,030 đến 0,045 giây | 0,030 đến 0,040 giây | 0,040 đến 0,050 giây | 0,030 đến 0,035 giây |
| Khuỷu đổi trong một vòng, đi | 10 đến 20 | 8 đến 18 | 8 đến 16 | 15 đến 28 |
| Khuỷu đổi trong một vòng, chạy | 18 đến 32 | 15 đến 28 | 12 đến 25 | 22 đến 38 |
| Biên nhún đầu chia biên nhún hông | 0,4 đến 0,6 | 0,4 đến 0,6 | 0,45 đến 0,65 | 0,5 đến 0,7 |

Chỉnh sau khi dựng (GD-168, 1469d47e): "đạp" đo ở khung cuối mũi chân còn ghim. Bàn chân model quá ngắn nên gót nhấc không nâng được cổ chân, muốn gối gập 25 độ ở khung đó thì phải hạ hông thành ngồi xổm. Vì vậy "đạp: gối" chỉ còn chặn dưới 5 độ và "đạp: đùi" chỉ đòi đùi đã ra sau ít nhất 4 độ, độ gập khi rời đất do hàng "đưa chân" giữ. Jonas chạy ở Cảng được lún sâu hơn vì chân ngắn nhất.

Thứ tự phải giữ khi chỉnh, để bốn người còn khác nhau: Jonas gập gối lúc lún nhiều nhất và đùi, gối lúc đưa chân thấp nhất. Mei gối lúc đưa chân và khuỷu cao nhất. Niamh khuỷu gọn hơn Việt. Đỉnh khuỷu, rồi cổ tay, luôn đến sau đỉnh vai.

Người chân ngắn: trên model trạm, tổng đùi và ống chân so với chiều cao là Jonas 0,32, Việt 0,37, Niamh 0,49, Mei 0,55. Nhịp bước giữ nguyên nên Việt và Jonas phải quét chân rộng hơn người thật. Vì vậy khoảng "Đạp: đùi" của hai người rộng về phía sau, còn phía trước vẫn chặt. Để đùi trước không vượt khoảng, đặt chân xuống gần người hơn (khoảng 0,3 quãng chạm ở trước hông, hiện là 0,4). Jonas chạy tăng quãng chạm để bớt bay. Ô nào dựng không ra khi giữ chân trụ không trượt thì Dev báo số đo được, không tự nới.

Nguồn (đo trên người trưởng thành, không phải dáng cách điệu):

| Số dùng | Nguồn |
|---|---|
| Đi 1,2 m/s và chạy 3,2 m/s: gối đưa chân đỉnh khoảng 60 và 90 (chạy nước rút 105), gối lúc trụ khi chạy khoảng 45 rồi còn 25 khi đạp, chạm đất bằng gót, chúi tăng theo tốc độ, đầu và thân trên gần như yên | [Novacheck 1998, The biomechanics of running, Gait and Posture 7](https://www.henriquetateixeira.com.br/up_artigo/the_biomechanics_of_running_1998_novacheck_ba0bo4.pdf) |
| Đi: hông gập đỉnh 28 đến 36, gối trụ đỉnh 36 đến 39, gối đưa chân đỉnh 71 | [Alrawashdeh và cộng sự 2022, 25 người](https://pmc.ncbi.nlm.nih.gov/articles/PMC8919661/) |
| Chạy 5,1 đến 5,8 m/s: gối chạm đất 17 đến 19, gối lún 34 đến 39, gối đạp 16 đến 18 | [García-Pinillos và cộng sự, 18 người](https://pmc.ncbi.nlm.nih.gov/articles/PMC6742619/) |
| Khuỷu: đi trung bình khoảng 36, chạy khoảng 92 | [Yegian và cộng sự 2019, 8 người](https://journals.biologists.com/jeb/article/222/13/jeb197228/2704/Straight-arm-walking-bent-arm-running-gait) |

Chưa có nguồn số, là số của gd-character: cổ chân, đùi lúc đạp, độ chúi, độ trễ tay (lấy theo đề đợt 70) và tỉ lệ nhún đầu.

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
| Ingrid | Idle 2,0 loop, Đập búa 0,8 loop, Đo 0,6, Vui khi sửa được 1,0, Đi (lặp), Ngồi nghỉ 3,0 loop | 6 | 5 (bình thường, bực, tập trung, vui, mệt) | MVP |
| Linh | Idle 2,0 loop, Bấm bảng 0,8 loop, Đứng nghe 1,5 loop, Cười ngượng 0,8, Đi (lặp), Ngồi nghỉ 3,0 loop | 6 | 5 (bình thường, lịch sự, bối rối, lo, cười ngượng) | MVP |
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
| CHR-ANIM | Động tác người chơi (bảng 7.1: trạm, không gian, dụng cụ) | 17, 18 và 9 | MVP |
| CHR-ANIM-PC-IDLE | Clip idle riêng 4 preset (bảng 7.2) | 4 | MVP |
| CHR-PROP-HOM | Hòm buồng ngủ đông của người đã mất: buồng đóng nắp kim loại kín, biển tên trên nắp, tên là chữ của game. Một asset dùng chung cho mọi buồng tắt | 1 | MVP |
| CHR-ANIM-NPC | Clip riêng Ingrid, Linh, Tikko | 18 (bảng dưới) | MVP |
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
| 2026-12-28 | GD-150: mục 7 thay bảng clip người chơi bằng bảng động tác (7.1), nét riêng bốn người (7.2), tám câu kiểm (7.3). Không đổi tốc độ, tầm, nhịp bắn. NPC giữ nguyên | Lead 2026-12-28, brief đợt 58 | gd-character |
| 2026-12-29 | GD-144: Maro theo ba tờ mặt mới của Thơ ngày 25/12, bỏ "mũi phẳng". Dáng, áo, màu giữ nguyên. Tờ còn ghi "chưa duyệt" | Brief đợt 55 | Art Lead |
| 2026-12-29 | GD-168: thêm mục 7.4, khoảng góc khớp đi, chạy nhẹ, chạy ở Cảng cho bốn người, độ trễ tay, tỉ lệ nhún đầu, kèm nguồn | Đợt 70, chạy nhẹ mà đùi nhấc như nước rút | gd-character |
| 2026-12-29 | GD-172: động tác Phanh thành động tác hãm tự chạy khi thả tay | Lead bỏ phanh | gd-character |
| 2026-12-29 | GD-168: nới hàng đạp và 8 ô theo số đo bản dựng 1469d47e | Chân và bàn chân model ngắn, giữ nhịp bước và không ngồi xổm | gd-character |
| 2026-12-29 | GD-182: Ingrid và Linh thành model 3D, thêm luật sinh hoạt (2b.2), thêm clip đi và ngồi nghỉ | Lead 2026-12-29 | gd-character |
