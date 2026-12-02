# Danh sách sự kiện cần hiệu ứng (VFX) theo GDD

Ngày 2026-11-27. Bản nghiên cứu của art, chưa phải luật. Chỉ liệt kê sự kiện GDD đã ghi, không thêm sự kiện mới.

**Kết luận:** GDD hiện hành có 96 sự kiện cần hiệu ứng nhìn thấy được, 79 thuộc MVP. Nhóm nặng nhất là Môi trường và hazard (26) và Combat (23). Phần lớn hiệu ứng MVP dựng được từ 14 texture dùng chung (`bo-texture-dung-chung.md`), artist không cần vẽ riêng từng sự kiện.

## 1. Cách đọc

| Cột | Nghĩa |
|---|---|
| GDD ghi | Trích nguyên văn đúng dòng nguồn. Đây là phần đã có trong GDD. Mọi gợi ý của art nằm ở 3 file còn lại, không nằm ở cột này |
| Nguồn | `file:dòng`. File GDD hệ thống ở `projects/game-moi/gdd/he-thong/`, khung ở `projects/game-moi/gdd/`, Assets ở `projects/game-moi/gdd/sheet/` |
| Assets STT | Số STT của dòng trong tab Assets (`Assets.tsv`, dòng file = STT cộng 1). Trống là GDD có ghi nhưng tab Assets chưa có dòng riêng |
| Phạm vi | Theo nhãn của luật hoặc dòng Assets. MVP là trọn chương 1 |

Tiêu chí chọn dòng: hình có chuyển động, ánh sáng, hạt, chớp, rung hoặc đổi trạng thái trên màn. Icon tĩnh, font, glyph, khung UI, màn danh mục, Shop không tính (thuộc `08-ui-art` và `09-icon`).

Kiểm bằng máy: `node art/C/10-vfx/dem-vfx.mjs` (từ gốc repo). Script đọc bảng mục 2, mở đúng dòng nguồn, báo lỗi nếu trích dẫn không còn khớp GDD, kiểm mọi dòng VFX của tab Assets đều có mặt, rồi in bảng đếm mục 3.

## 2. Danh sách

| # | Sự kiện | Nhóm | Phạm vi | GDD ghi | Nguồn | Assets STT |
|---|---|---|---|---|---|---|
| 1 | Báo trước đòn: thân con vật sáng | Combat | MVP | Thân con vật sáng màu đòn (vàng thường, đỏ đòn lớn) | combat-driftlife.md:620 | 15 |
| 2 | Báo trước đòn vùng: viền vùng trúng trên sàn | Combat | MVP | Đòn vùng hiện viền vùng mờ suốt pha Báo trước | combat-driftlife.md:219 | 15 |
| 3 | Báo trước đòn nón và đòn lao: vệt hướng trên sàn | Combat | MVP | Đòn nón và đòn lao thẳng hiện thêm vệt hướng mờ trên mặt phẳng | combat-driftlife.md:219 | 15 |
| 4 | Đòn từ ngoài màn: mũi tên mép màn | Combat | MVP | Mũi tên ở mép màn chỉ hướng kẻ địch | combat-driftlife.md:621 | 15 |
| 5 | Driftlife Cảnh giác | Combat | MVP | Mắt hoặc thân đổi màu | combat-driftlife.md:236 | |
| 6 | Driftlife Chạy | Combat | MVP | Vệt chuyển động | combat-driftlife.md:239 | |
| 7 | Driftlife phát quang thường trực | Combat | MVP | Driftlife phát quang để đọc được trên nền tối | 00-khung-game.md:288 | 10 |
| 8 | Arc Eel tỏa điện | Combat | MVP | hiệu ứng điện | Assets.tsv:14 | 13 |
| 9 | Người chơi trúng đòn | Combat | MVP | Nhân vật nháy trắng 2 khung, thanh Oxy tụt có vệt đỏ phần mất, rung màn nhẹ | combat-driftlife.md:622 | 16 |
| 10 | Miễn sát thương sau trúng đòn | Combat | MVP | Nhân vật nhấp nháy 0,8 s | combat-driftlife.md:623 | 16 |
| 11 | Lao từ trúng | Combat | MVP | Hitstop 3 khung, tia lửa, dây căng | combat-driftlife.md:624 | 17 |
| 12 | Choáng | Combat | MVP | Vòng xanh dương quanh con vật, sao quay, đồng hồ vòng đếm ngược | combat-driftlife.md:625 | 18 |
| 13 | Miễn choáng (Arc Eel trúng Dùi xung) | Combat | MVP | Dùi xung làm nó sáng thêm | combat-driftlife.md:630 | 20 |
| 14 | Bắt được | Combat | MVP | Súng lưới co lại, mẫu bay vào lồng, hiện số sao | combat-driftlife.md:627 | 22 |
| 15 | Hạ Driftlife (cả Kết nhanh) | Combat | MVP | Con vật vỡ, nguyên liệu trôi ra có viền sáng | combat-driftlife.md:629 | 19 |
| 16 | Chuyển pha boss | Combat | MVP | Boss gầm, màn tối viền, khung chậm 0,3 s | combat-driftlife.md:631 | 21 |
| 17 | Neo xúc tu BS-1 đứt | Combat | MVP | đứt Neo boss 4 đến 6 khung | combat-driftlife.md:647 | 14 |
| 18 | Lõi BS-1 phóng điện vòng | Combat | MVP | báo trước 1,3 bằng lõi sáng dần, vòng đỏ trên sàn hiện bán kính | combat-driftlife.md:399 | 14 |
| 19 | Cắt Dây nối BS-1 | Combat | MVP | đoạn đứt văng ra nằm trên sàn | combat-driftlife.md:632 | 14 |
| 20 | Ngủ | Combat | Sau MVP | Vòng tím, bong bóng Z, đồng hồ vòng | combat-driftlife.md:626 | |
| 21 | Phao kéo bay về | Combat | Sau MVP | Phao bật đèn, kéo con vật bay về hướng trạm, có vệt | combat-driftlife.md:628 | 79 |
| 22 | Bị lưới The Wardens trói | Combat | Sau MVP | Súng lưới năng lượng đỏ quấn nhân vật | combat-driftlife.md:633 | 80 |
| 23 | Dấu săn bắt trên Driftlife | Combat | Sau MVP | Vết lưới năng lượng và vết cắt của quân The Wardens | combat-driftlife.md:634 | 80 |
| 24 | Bay | Di chuyển | MVP | Bộ đẩy phụt theo hướng ngược | nguoi-choi.md:374 | 23 |
| 25 | Hãm | Di chuyển | MVP | Bộ đẩy phụt ngược hướng đang trôi, bụi băng nhỏ | nguoi-choi.md:375 | 23 |
| 26 | Lướt | Di chuyển | MVP | Vệt mờ 3 khung, phụt lớn | nguoi-choi.md:376 | 23 |
| 27 | Túi nặng | Di chuyển | MVP | Bộ đẩy phụt lớn hơn, nhân vật cúi | nguoi-choi.md:385 | 23 |
| 28 | Kéo vật | Di chuyển | MVP | Dây nối, vật bám theo | nguoi-choi.md:115 | |
| 29 | Ngạt | Di chuyển | MVP | Viền tối, đồng hồ vòng quanh đầu, nhân vật co, túi mở | nguoi-choi.md:379 | 24 |
| 30 | Chia Oxy | Di chuyển | MVP | Dây sáng nối hai bộ đồ, hạt sáng chạy theo dây | nguoi-choi.md:380 | 25 |
| 31 | Được cứu | Di chuyển | MVP | Quầng sáng 2 giây | nguoi-choi.md:381 | 25 |
| 32 | Bị kéo về | Di chuyển | MVP | Dây kéo về hướng trạm, bình mờ dần | nguoi-choi.md:382 | 26 |
| 33 | Về tới cửa khí | Di chuyển | MVP | Cảnh vào khoang, Oxy đầy lại | ux-ui.md:521 | |
| 34 | Nhặt | Nhặt và khai thác | MVP | Vật bay vào người, số đếm cộng lên HUD | vat-pham.md:598 | 35 |
| 35 | Khai thác điểm | Nhặt và khai thác | MVP | Thanh tiến độ trên điểm, tia khoan, mảnh vụn bay | vat-pham.md:599 | 35 |
| 36 | Khai thác xong | Nhặt và khai thác | MVP | Mảnh vụn nổ, vật nhả ra có viền | ux-ui.md:514 | 35 |
| 37 | Cổng mềm (dụng cụ yếu) | Nhặt và khai thác | MVP | Thanh tiến độ chậm, biểu tượng khóa nửa mở | vat-pham.md:600 | 35 |
| 38 | Túi đầy | Nhặt và khai thác | MVP | vật phẩm thừa bật ra | vat-pham.md:601 | 35 |
| 39 | Vật manh mối chờ nhặt | Nhặt và khai thác | MVP | Phát sáng nhẹ, có một dấu riêng dùng chung cả game | cot-truyen.md:832 | 63 |
| 40 | Hazard H01 Mảnh trôi | Môi trường và hazard | MVP | Vệt bụi phía trước 1,5 giây | map.md:381 | 41 |
| 41 | Hazard H02 Cáp chập | Môi trường và hazard | MVP | Tia lửa nhỏ 1 giây | map.md:382 | 41 |
| 42 | Hazard H03 Ống xì | Môi trường và hazard | MVP | Hơi trắng 1 giây | map.md:383 | 41 |
| 43 | Chỉ báo mép màn của hazard | Môi trường và hazard | MVP | Chỉ báo ở mép màn hình cho H01, H04, H07 | map.md:636 | 41 |
| 44 | Người chơi trúng hazard | Môi trường và hazard | MVP | trúng hazard thì nhân vật nháy và bị đẩy | map.md:649 | |
| 45 | Qua ranh dải | Môi trường và hazard | MVP | Đổi màu nền, hạt bụi môi trường đổi | map.md:631 | 46 |
| 46 | Rạn vụn | Môi trường và hazard | MVP | chớp nhẹ ở khe khi dải mở | map.md:637 | 42 |
| 47 | Mốc cố định | Môi trường và hazard | MVP | đèn nháy riêng của mỗi xác | map.md:639 | 40 |
| 48 | Thấy Recall Beacon | Môi trường và hazard | MVP | Cột sáng từ beacon | map.md:633 | 43 |
| 49 | Đang giữ Recall Beacon | Môi trường và hazard | MVP | Vòng tiến độ quanh nhân vật | map.md:634 | 43 |
| 50 | Giữ Recall Beacon bị hủy | Môi trường và hazard | MVP | Vòng vỡ | map.md:635 | 43 |
| 51 | Kích Recall xong | Môi trường và hazard | MVP | Vòng đầy, chớp sáng rồi cắt cảnh về trạm | ux-ui.md:522 | 43 |
| 52 | Kéo buồng ngủ đông | Môi trường và hazard | MVP | Dây kéo, buồng phát sáng nhịp tim | map.md:640 | 45 |
| 53 | Buồng ngủ đông còn chạy trong map nhánh | Môi trường và hazard | MVP | Đèn buồng nhịp chậm | cot-truyen.md:829 | 62 |
| 54 | Bóng giả dưới chân sprite đứng | Môi trường và hazard | MVP | bóng giả (sprite ellipse dẹt | ky-thuat.md:249 | |
| 55 | Vật cao che người chơi | Môi trường và hazard | MVP | shader dither cắt một ellipse quanh người | ky-thuat.md:253 | |
| 56 | Hazard H04 Dòng đá vụn | Môi trường và hazard | Sau MVP | vạch đỏ theo làn, tiếng rền | map.md:384 | 83 |
| 57 | Hazard H05 Băng nứt | Môi trường và hazard | Sau MVP | Vết nứt sáng 1,5 giây | map.md:385 | 83 |
| 58 | Hazard H06 Dòng trôi | Môi trường và hazard | Sau MVP | Hạt bụi chảy thành dòng | map.md:386 | 83 |
| 59 | Hazard H07 Bùng tinh vân | Môi trường và hazard | Sau MVP | Sáng dần 2 giây | map.md:387 | 83 |
| 60 | Hazard H08 Vùng nhiễu | Môi trường và hazard | Sau MVP | Màn hình nhiễu ở mép | map.md:388 | 83 |
| 61 | Hazard H09 Hàng rào cắt | Môi trường và hazard | Sau MVP | Tia mờ 1 giây | map.md:389 | 83 |
| 62 | Vào dải thiếu cấp vỏ | Môi trường và hazard | Sau MVP | Viền màn hình theo màu môi trường | map.md:632 | 84 |
| 63 | Skiff đi | Môi trường và hazard | Sau MVP | Cảnh xuồng tách bến, bay qua các dải | map.md:641 | 85 |
| 64 | Vào Vùng trung tâm lần đầu | Môi trường và hazard | Sau MVP | Liên lạc nhiễu, bóng một cỗ máy rất lớn | cot-truyen.md:840 | 93 |
| 65 | Hộ tống kén của Sevra | Môi trường và hazard | Sau MVP | Kén của Sevra có đèn tín hiệu riêng | cot-truyen.md:843 | |
| 66 | Tỉnh dậy (C1.1) | Trạm và cảng | MVP | Buồng mở, hơi lạnh | cot-truyen.md:827 | 62 |
| 67 | Neo trạm (C1.2) | Trạm và cảng | MVP | đèn trạm sáng thêm | cot-truyen.md:828 | 62 |
| 68 | Buồng về tới trạm | Trạm và cảng | MVP | Buồng đặt vào khu hồi sức, đèn đổi màu | cot-truyen.md:830 | 62 |
| 69 | Đánh thức người vớt | Trạm và cảng | MVP | buồng mở trong trạm, nhân vật bước ra | cot-truyen.md:831 | 62 |
| 70 | Khoang sửa xong | Trạm và cảng | MVP | Khoang sáng dần từ tối, mảnh vỡ biến mất | tram-va-cang.md:506 | 47 |
| 71 | Khoang mở tính năng | Trạm và cảng | MVP | Khoang sáng đèn, có người đứng trong | cot-truyen.md:833 | 64 |
| 72 | Động cơ chính xong một giai đoạn | Trạm và cảng | MVP | động cơ hiện thêm một phần sáng đèn | tram-va-cang.md:110 | 37 |
| 73 | Sóng của Lantern (C1.9) | Trạm và cảng | MVP | đèn khoang liên lạc nhấp theo giọng nói | cot-truyen.md:835 | 65 |
| 74 | Chế tại xưởng | Trạm và cảng | MVP | Máy ép, lò, hàng đợi | vat-pham.md:603 | 36 |
| 75 | Mở giao thương, đóng thùng | Trạm và cảng | MVP | Thùng xếp ra quầy thành hàng nhỏ theo màu loại hàng trong 1 giây | tram-va-cang.md:507 | 36 |
| 76 | Tàu cập cửa neo | Trạm và cảng | MVP | kẹp neo đóng, vạch màu cửa neo sáng | tram-va-cang.md:508 | 48 |
| 77 | Thùng ra quầy | Trạm và cảng | MVP | thùng nảy lên ở ô quầy | ux-ui.md:527 | 50 |
| 78 | Bơm khí xong | Trạm và cảng | MVP | hơi khí chạy lên tàu | ux-ui.md:531 | 50 |
| 79 | Giao thùng | Trạm và cảng | MVP | Thùng trượt vào khoang hàng, giá và tip bay lên hai màu | tram-va-cang.md:512 | 50 |
| 80 | Giao sai cửa neo | Trạm và cảng | MVP | Thùng bật nhẹ về tay, cửa neo đúng nháy màu | tram-va-cang.md:513 | 52 |
| 81 | Tàu rời sau khi giao | Trạm và cảng | MVP | pháo sáng nhỏ nếu tip cao | ux-ui.md:533 | |
| 82 | Tàu rời chưa giao | Trạm và cảng | MVP | Thương nhân lắc đầu, bong bóng tắt | tram-va-cang.md:514 | 52 |
| 83 | Nâng cấp bộ đồ hoàn thành | Trạm và cảng | MVP | Bộ đồ đổi hình theo trục | vat-pham.md:606 | 37 |
| 84 | Sự cố | Trạm và cảng | Sau MVP | Đèn đỏ nháy ở cửa neo hoặc ô quầy | tram-va-cang.md:519 | 88 |
| 85 | Driftlife sinh con non | Trạm và cảng | Sau MVP | Con non cạnh bố mẹ trong ô | tram-va-cang.md:520 | 89 |
| 86 | Oxy chạm 10% | UI | MVP | Viền màn hình đỏ, thở dốc | nguoi-choi.md:92 | 58 |
| 87 | Oxy chạm vạch đủ về | UI | MVP | Chữ ĐỦ VỀ sáng 2 giây | ux-ui.md:520 | |
| 88 | Dùng vật tiêu hao | UI | MVP | Nhân vật nâng bình lên cổ, thanh Oxy dâng | nguoi-choi.md:387 | 27 |
| 89 | Thanh Choáng trên Driftlife (HUD-18) | UI | MVP | Thanh Choáng và dấu Bất lực trên Driftlife | ux-ui.md:234 | |
| 90 | Vòng tiến độ thao tác giữ (HUD-14) | UI | MVP | Vòng tiến độ thao tác giữ | ux-ui.md:230 | 54 |
| 91 | Kiên nhẫn tàu dưới 1/3 | UI | MVP | nhấp nháy tối đa 3 lần mỗi giây | ux-ui.md:532 | 50 |
| 92 | Nhận Tally | UI | MVP | Số cộng bay từ nơi nhận | ux-ui.md:535 | 50 |
| 93 | Tổng kết giao thương | UI | MVP | Tally chạy số 1,5 giây | ux-ui.md:536 | 53 |
| 94 | Lên Hạng cảng | UI | MVP | Bảng hạng sáng | tram-va-cang.md:518 | 53 |
| 95 | Hết danh mục | UI | MVP | Bảng danh mục ở HUD tắt dần | tram-va-cang.md:517 | |
| 96 | Học bản thiết kế | UI | Sau MVP | Bản vẽ mở ra | vat-pham.md:607 | 90 |

## 3. Số đếm (in bởi `dem-vfx.mjs`)

<!-- dem-vfx:bat-dau -->
| Nhóm | MVP | Sau MVP | Tổng |
|---|---|---|---|
| Combat | 19 | 4 | 23 |
| Di chuyển | 10 | 0 | 10 |
| Nhặt và khai thác | 6 | 0 | 6 |
| Môi trường và hazard | 16 | 10 | 26 |
| Trạm và cảng | 18 | 2 | 20 |
| UI | 10 | 1 | 11 |
| **Tổng** | **79** | **17** | **96** |

Tab Assets: 18 trên 18 dòng có chữ VFX hoặc hiệu ứng đã có mặt, bảng trỏ tới 45 STT. Trích dẫn khớp GDD: 96 trên 96 dòng.
<!-- dem-vfx:het -->

## 4. Chỗ GDD còn trống hoặc mâu thuẫn

Art không tự chọn bên. Cột Đề xuất là gợi ý để người quyết đỡ mất công, chưa phải luật.

| # | Vấn đề | File, dòng | Ảnh hưởng tới VFX | Đề xuất | Ai quyết |
|---|---|---|---|---|---|
| G1 | Trúng đòn nháy trắng bao lâu: combat ghi "2 khung", người chơi ghi "0,1 giây" (6 khung ở 60 khung mỗi giây) | combat-driftlife.md:622, nguoi-choi.md:378, ux-ui.md:518 (theo 2 khung) | Độ dài chớp trắng trên sprite nhân vật | 2 khung ở 60 khung mỗi giây (khoảng 33 ms), khớp 2 nguồn. Nhấp nháy miễn sát thương 0,8 s đã nối tiếp ngay sau | gd-combat cùng gd-character |
| G2 | Rung màn khi trúng đòn: 7b combat chỉ rung với đòn từ 15 Oxy, nhưng bảng mục 7 combat và người chơi ghi rung với mọi lần trúng | combat-driftlife.md:648, combat-driftlife.md:622, nguoi-choi.md:378, nguoi-choi.md:400, ux-ui.md:540 | Dev không biết bật rung cho đòn nhỏ (Lao chích 4, Lao cắn 8) hay không | Theo 7b và quy tắc ux-ui: chỉ rung từ 15 Oxy và khi chuyển pha boss. Đòn dưới 15 Oxy chỉ có chớp trắng và vệt đỏ thanh Oxy | gd-combat |
| G3 | Chưa định nghĩa "đòn lớn" (đỏ) khác "đòn thường" (vàng) theo ngưỡng nào. Lõi BS-1 trừ 8 Oxy nhưng GDD ghi vòng đỏ | combat-driftlife.md:620, combat-driftlife.md:399 | Không chọn được màu báo trước cho từng đòn | Đỏ cho đòn vùng và đòn từ 15 Oxy, vàng cho phần còn lại. MVP thành: đỏ là Phóng điện vòng Arc Eel và lõi BS-1, vàng là Lao chích, Lao cắn, quét xúc tu, lao húc BS-1. Bảng ở `ngon-ngu-hinh-vfx.md` mục 2 | gd-combat |
| G4 | Style frame số 1 vẽ Arc Eel "sắp phóng điện" bằng vàng `#FFB020`, trong khi Phóng điện vòng là đòn vùng 15 Oxy, theo mọi cách đọc ở G3 đều là đỏ | art/C/02-style-frame/task-sf1-vanh-dai-ngoai.md bước 3 và bước 7, combat-driftlife.md:341 | Bức chuẩn cho mọi asset sẽ dạy sai màu | Chốt G3 trước. Nếu theo đề xuất G3 thì vẽ Arc Eel đỏ `#FF3B30`, hoặc đổi cảnh thành Lao cắn (vàng) | Artist sau khi gd-combat chốt G3 |
| G5 | Vòng tiến độ Kích Recall nằm quanh nhân vật hay quanh Beacon | map.md:634 và ux-ui.md:230 (quanh nhân vật), nguoi-choi.md:383 và nguoi-choi.md:116 (quanh Beacon) | Đặt vòng sai chỗ thì hai bản dựng khác nhau | Vòng tiến độ là HUD-14 quanh nhân vật như mọi thao tác giữ. Ở Beacon chỉ có vòng bán kính kích 1,5 u vẽ phẳng trên sàn, không chạy tiến độ | gd-ux cùng gd-world |
| G6 | Cáp chập làm người chơi "choáng 0,5 giây" nhưng không có hình cho người chơi bị choáng. Vòng xanh dương đã dành cho Driftlife đang choáng (cơ hội) | map.md:382, art/C/04-bang-mau/cau-truc-bang-mau.md lớp 1 | Dùng nhầm vòng xanh dương sẽ đổi nghĩa màu | Tia điện nhỏ chạy trên bộ đồ 0,5 s (dùng lại texture tia điện), không dùng vòng xanh dương | gd-world cùng gd-character |
| G7 | Bắt bằng tay (Tương tác giữ 1,5 s) chưa có dòng hình. Mục 7 chỉ ghi hình cho Súng lưới | combat-driftlife.md:136 (luật 19), combat-driftlife.md:627 | Thiếu hiệu ứng cho cách bắt rẻ nhất | Vòng HUD-14 trong lúc giữ, kết thúc dùng chung đoạn cuối của Bắt được (mẫu bay vào lồng, hiện số sao) | gd-combat |
| G8 | Hạ thường cho nguyên liệu 1 sao, Kết nhanh cho 2 sao, nhưng hiệu ứng hai cách giống nhau | combat-driftlife.md:629, ux-ui.md:516, combat-driftlife.md:150 (luật 23) | Người chơi không thấy Kết nhanh đáng hơn | Giữ chung một hiệu ứng vỡ, thêm số sao bay lên giống Bắt được | gd-combat |
| G9 | Khung chậm 0,3 s khi chuyển pha boss trong co-op: chậm cả mô phỏng hay chỉ là hình. GDD chỉ nói hitstop không dừng mô phỏng chung | combat-driftlife.md:631, combat-driftlife.md:575 | Dev không biết làm bằng Time.timeScale hay chỉ chậm hoạt ảnh | Chỉ là hình trên mỗi máy, như hitstop. Boss đã miễn sát thương 2 giây lúc chuyển pha nên không ai bị đánh oan | gd-combat cùng dev |
| G10 | Choáng dùng "sao quay", Bắt được cũng "hiện số sao" chất lượng. Hai thứ cùng hình sao gần nhau trên một con vật | combat-driftlife.md:625, combat-driftlife.md:627 | Người chơi có thể đọc sao choáng thành sao chất lượng | Sao choáng vẽ dạng tia lửa 4 cánh màu xanh dương, sao chất lượng 5 cánh trắng ấm. Chỉ là cách vẽ, không đổi luật | Artist |
| G11 | Màu báo trước của hazard chưa ghi (H01 vệt bụi, H02 tia lửa, H03 hơi trắng). Lớp 1 bảng màu ghi vàng là "hazard sắp kích" | map.md:381 tới 383, art/C/04-bang-mau/cau-truc-bang-mau.md lớp 1 | Mũi tên mép của hazard không biết màu gì | Hazard trừ Oxy (H01, H02) báo trước vàng, mũi tên mép vàng. H03 không trừ Oxy nên hơi trắng, không cần màu cảnh báo | gd-world |
| G12 | Thanh kiên nhẫn ghi "xanh trên 2/3". Xanh dương đã dành cho choáng | tram-va-cang.md:510 | Lẫn nghĩa màu nếu UI dùng xanh dương | Xanh lục | gd-ux |
| G13 | Đèn trạm khi Mất điện, đèn khẩn cấp lúc trạm hỏng: GDD có trạng thái Hỏng của khoang (tối, khung đỏ) nhưng không ghi đèn có nháy không | ux-ui.md:1007, tram-va-cang.md:209 | Nháy liên tục ở trạm lúc hỏng dễ vượt ngưỡng chớp | Đèn khoang hỏng tắt hẳn hoặc đỏ tĩnh, không nháy. Nháy chỉ dành cho sự cố (Sau MVP) | gd-quan |
| G14 | `art/C/10-vfx/README.md` trỏ Assets "dòng 15 tới 22 và 30". Tab Assets hiện tại có VFX ở STT 13, 15 tới 27, 35, 50, 79, 80. STT 30 nay là Icon vector băng | art/C/10-vfx/README.md, projects/game-moi/gdd/sheet/Assets.tsv | Người đọc README mở nhầm dòng | Sửa README trỏ về file này | Artist (phiên giữ README) |
| G15 | Trúng hazard thì "nhân vật nháy" nhưng không nói có miễn sát thương 0,8 s và nhấp nháy như trúng đòn Driftlife | map.md:649, combat-driftlife.md:113 | Không biết dùng chung chuỗi hiệu ứng trúng đòn không | Dùng chung chuỗi Trúng đòn (chớp trắng, vệt đỏ Oxy). Phần miễn sát thương cho hazard là luật, cần gd-world xác nhận | gd-world cùng gd-combat |
