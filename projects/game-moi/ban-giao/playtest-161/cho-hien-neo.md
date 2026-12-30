# GD-212 · Neo của trạm Ember

**14 chỗ chữ, 1 câu giọng đọc, 22 chỗ hình, 5 chi tiết cảnh động, 0 tiếng riêng xác định phải đổi.**

Đếm theo vị trí hiển thị hoặc lớp hình. Phụ đề và bản thu tính riêng. Tờ hình dùng chung tính một lần, chuyển động tính riêng. Tính cả dấu dự phòng và nền phòng cần kiểm tra khi thay thiết bị. Mục 5 và 6 ngoài tổng.

Đường dẫn tính từ projects/game-moi. Mã, ảnh, âm thanh, test và artifact thuộc greybox-web. Tên tệp mã viết gọn từ src, tên test từ test. Số dòng tính từ 1. Dấu trống ở cột test nghĩa là chưa thấy kiểm đúng nội dung đó.

## 1. Chữ hiện trên màn

| Tệp và dòng | Chữ hoặc hình nguyên văn | Nơi và lúc thấy | Kiểu | Test đối chiếu |
| --- | --- | --- | --- | --- |
| data/thoai.mjs:20 | Neo đã hỏng. Trạm đang trôi. | Tỉnh dậy UI-05, phụ đề cuối sau câu mất tín hiệu | Chữ | tram.test.mjs:913 dùng câu mẫu |
| game/muc-tieu.mjs:45 | Sửa Khoang neo cho tàu ghé | Sổ tay, mục tiêu hiện tại trước sửa, tools/tram.mjs:277 | Chữ |  |
| game/muc-tieu.mjs:45 | Ra Cửa khí kiếm đồ sửa Khoang neo | HUD trạm ban ngày khi thiếu đồ | Chữ | tram.test.mjs:328 |
| game/muc-tieu.mjs:74 | Đủ đồ rồi. Đi sửa Khoang neo | HUD trạm khi đủ đồ, ghép tên phòng | Chữ | tram.test.mjs:338 |
| game/so-tam.mjs:5 | Khoang neo | Bảng tên khi trỏ, nhìn qua cửa hoặc chỉ đường ngoài khung trước và sau sửa, tools/tram.mjs:92 và tram/ve.mjs:593 | Chữ | tram-di.test.mjs:567 kiểm bảng với tên giả |
| tram/ve.mjs:609 | Tới: Khoang neo | Mũi tên chỉ đích từ phòng khác, ghép tên phòng | Chữ |  |
| tools/tram.mjs:240 | Khoang neo | Tiêu đề cửa sổ sửa, ui/man/khoang.mjs:15, lấy tên từ game/so-tam.mjs:5 | Chữ |  |
| tram/index.mjs:29 | Sửa Khoang neo | Nhắc tương tác ở điểm sửa phòng hỏng, dòng 385 | Chữ |  |
| tools/tram.mjs:332 | Đủ đồ sửa Khoang neo. | Chỉ dẫn khi đủ vật liệu | Chữ | tram.test.mjs:1090 |
| tools/tram.mjs:334 | Còn thiếu ${t.qty} ${game.tenVat(ctx, t.itemId)} để sửa ${KHOANG[id].ten}. | Chỉ dẫn khi thiếu vật liệu, ghép Khoang neo | Chữ | tram.test.mjs:1088 kiểm 4 RES-102 |
| game/index.mjs:495 | Cần sửa Khoang neo | Ngoài trạm, cổng vào Cinder còn khóa | Chữ | tram.test.mjs:207, trang-bi.test.mjs:517,521 |
| game/index.mjs:604 | Cần sửa Khoang neo | Buổi tối, lý do chưa mở được phiên giao thương | Chữ | tram.test.mjs:1103 |
| game/so-tam.mjs:14 | Hãm trôi và neo | Sổ tay, mốc đã đạt sau C1.2, tools/tram.mjs:278 | Chữ |  |
| game/index.mjs:312 | Đạt mốc: Hãm trôi và neo | Thông báo đạt C1.2, ghép tên mốc vào HUD qua tools/tram.mjs:101 | Chữ |  |

## 2. Giọng đọc

| Tệp và dòng | Chữ hoặc hình nguyên văn | Nơi và lúc thấy | Kiểu | Test đối chiếu |
| --- | --- | --- | --- | --- |
| am-thanh/bo-giong.json:1 | VO_EMB_11 · Neo đã hỏng. Trạm đang trôi. | Trạm Ember đọc câu cuối lúc tỉnh dậy, data/thoai.mjs:20 và strings/strings.tsv:415 | Giọng đọc |  |

## 3. Hình và cảnh động

| Tệp và dòng | Chữ hoặc hình nguyên văn | Nơi và lúc thấy | Kiểu | Test đối chiếu |
| --- | --- | --- | --- | --- |
| anh/canh/KH04-hong.json:86 | Đèn tời | Trạm trước sửa | Hình |  |
| anh/canh/KH04-hong.json:102 | Đèn ròng rọc | Trạm trước sửa | Hình |  |
| anh/canh/KH04-hong.json:169 | Ròng rọc [0,8x0,8 cao 1,2] | Trạm trước sửa | Hình |  |
| anh/canh/KH04-hong.json:204 | Tời [1,7x1,5 cao 1,7] | Trạm trước sửa | Hình |  |
| anh/canh/KH04-hong.json:239 | KH04 nền | Trạm trước sửa, kiểm chi tiết vẽ liền nền | Hình |  |
| anh/canh/KH04-da-sua.json:35 | Đèn tời | Trạm sau sửa | Hình |  |
| anh/canh/KH04-da-sua.json:51 | Đèn ròng rọc | Trạm sau sửa | Hình |  |
| anh/canh/KH04-da-sua.json:102 | Ròng rọc [0,8x0,8 cao 1,2] | Trạm sau sửa | Hình |  |
| anh/canh/KH04-da-sua.json:137 | Tời [1,7x1,5 cao 1,7] | Trạm sau sửa | Hình |  |
| anh/canh/KH04-da-sua.json:172 | KH04 nền | Trạm sau sửa, kiểm chi tiết vẽ liền nền | Hình |  |
| anh/canh/BEN-EMBER.json:422 | Đèn Cụm H Tời và cáp neo | Bay gần bến Ember | Hình |  |
| anh/canh/BEN-EMBER.json:745 | Đèn cọc neo | Bay gần bến Ember | Hình |  |
| anh/canh/BEN-EMBER.json:1245 | Cọc neo bắc [2,2x0,9 cao 1] | Bay gần bến Ember | Hình |  |
| anh/canh/BEN-EMBER.json:1280 | Cọc neo nam [2,2x0,9 cao 1] | Bay gần bến Ember | Hình |  |
| anh/canh/BEN-EMBER.json:1395 | Tay đỡ cọc neo nam | Bay gần bến Ember | Hình |  |
| anh/canh/BEN-EMBER.json:1635 | Cụm H Tời và cáp neo | Bay gần bến Ember | Hình |  |
| anh/canh/BEN-EMBER.json:1651 | Cụm H Tời và cáp neo | Bay gần bến Ember | Hình |  |
| anh/canh/BEN-EMBER.json:1715 | Tay đỡ cọc neo bắc | Bay gần bến Ember | Hình |  |
| anh/ui/tranh/khai-bao-tranh.json:160 | tam-concept/D/KH04_repaired.webp | Cửa sổ sửa kể cả trước sửa. HUD khi đích là KH04 và thiếu hình vật liệu, ui/man/khoang.mjs:15, tram/hud.mjs:39,41, ui/hinh-vat.mjs:93 | Hình |  |
| tools/ve.mjs:339–353 | EmberMooring · mỏ neo vẽ bằng nét và cung tròn | Bản đồ lớn và nhỏ, dấu dự phòng tại bến khi thiếu map-nha | Hình | so-do.test.mjs:312,314 kiểm loại dấu |
| tools/tram.mjs:382 | Station Ember · ký hiệu mỏ neo | Chú giải bản đồ lớn, dự phòng khi thiếu map-nha | Hình |  |
| anh/ui/tranh/neo-canh.json:567 | ui/tranh/neo-canh.webp | Tờ hình móng và dây trong C1.2, ui/man/neo.mjs:55–66,89 | Hình | tram.test.mjs:1167 kiểm đóng gói |
| anh/ui/tranh/neo-canh.json:15 | xa · splash/ngu-dong-xa.webp | C1.2 sau sửa, bãi vỡ lướt qua cho thấy trạm xoay rồi hãm | Cảnh động | tram.test.mjs:1168–1170 kiểm tệp |
| anh/ui/tranh/neo-canh.json:80 | cap · dây kéo thẳng từ điểm tu tới chuôi móng, lặp hình theo chiều dài | C1.2 từ 1,8 giây, ui/man/neo.mjs:85–95 | Cảnh động |  |
| anh/ui/tranh/neo-canh.json:91 | mong · Từ 2,2 giây móng dính vào xác tàu, cùng độ dời với lớp xa | C1.2 móng phóng ra rồi bám xác tàu | Cảnh động | tram.test.mjs:1165 kiểm vị trí |
| anh/ui/tranh/neo-canh.json:417 | toiTrong · nháy một nhịp lúc neo cắm, rồi tối khi đêm xuống | C1.2 ánh sáng trong phòng, ghi chú dòng 459 | Cảnh động |  |
| anh/ui/tranh/neo-canh.json:556 | rung · luc 2.2 | C1.2 máy quay rung khi móng cắm, ui/man/neo.mjs:57–61 | Cảnh động |  |

## 4. Tiếng

Chưa thấy tiếng riêng cho móng cắm trong C1.2. Âm phòng và tiếng sửa chung ở mục 6.

## 5. Mã và tên trong dữ liệu

Giữ mã nội bộ. Tên lớp dùng để tìm hình khi thay tranh.


| Tệp và dòng | Chữ hoặc hình nguyên văn | Nơi và lúc thấy | Kiểu | Test đối chiếu |
| --- | --- | --- | --- | --- |
| ui/man/neo.mjs:1,34 | neo.mjs · ui/tranh/neo-canh.json | C1.2 dài 8,8 giây, không chữ hay giọng. tools/tram.mjs:12,585 chọn màn neo, data/thoai.mjs:22 để trống | Mã | tram.test.mjs:569,970,1162–1167 |
| artifact/gom.mjs:63 | ui/tranh/neo-canh.webp · ui/tranh/neo-canh.json | Đóng gói cảnh sửa xong | Mã | tram.test.mjs:1167 |
| artifact/da-dang.json:198,313–314,370–372 | src/ui/man/neo.mjs · KH04_broken.webp · KH04_repaired.webp · KH04-da-sua.json · KH04-da-sua--KH04-hong.json · KH04-hong.json | Danh sách bản đã đăng | Mã |  |
| game/so-tam.mjs:5 | KH04 · RPR-KH04 | Mã phòng và công thức. game/index.mjs:32,324,462–463 lưu trạng thái, chuyển tối và đổi hạt bản đồ. map/index.mjs:145–152,288 dùng trạng thái này | Mã | tram.test.mjs:57,97–105,129,568, chi-dan.test.mjs:403 |
| data/cai-dat.mjs:14,31 | daNeo | Cờ đã từng sửa, tools/chi-dan.mjs:169. Gợi ý dòng 95–97 dùng KH04 | Mã |  |
| tools/cheat-mau.mjs:3–10 | KH04 | Mẫu lưu thử và bản lưu test/du-lieu/luu/2026-12-23-ngay-1-sang.json:1 | Mã |  |
| tram/du-lieu.mjs:10,16,23 | KH04 | Vật cản, vùng phòng, huy hiệu. tram/index.mjs:48 chọn cảnh theo trạng thái | Mã | tram-di.test.mjs:363 |
| anh/ui/tranh/khoang.json:1 | KH04 · Khoang neo | Bảng vùng tranh trạm, tram/sinh-du-lieu.mjs:11 đọc bảng, tên hiển thị lấy từ game/so-tam.mjs:5 | Mã |  |
| anh/ui/tranh/tram-che.json:1 | KH04-dong-bac · KH04-toi · KH04-tay-nam · KH04-dong-nam · KH04-cua-trai · KH04-cua-phai · KH04-tru | Mảnh che hong và da_sua | Mã |  |
| anh/tam-concept/D/khai-bao-D-ember.json:33,41,125–127 | KH04_broken · KH04_repaired | Tên tranh phòng, anh/ui/tranh/khai-bao-tranh.json:159–161 | Mã |  |
| anh/tam-concept/A/khai-bao-A.json:45,56 | map-ngoai/kit/ember-coc-neo-v1.png · map-ngoai/kit/ember-coc-neo-v2.png | Tên nguồn cọc neo | Mã |  |
| anh/bang-anh.json:2293,2688,3272,3311,3450,3750,3770,3850 | BEN-EMBER | Chỉ mục lớp bến ở mục 3 | Mã |  |
| config/chuong-1/SceneLight.csv:10–11 | KH04-hong · KH04-da-sua · Khoang neo (ART-72) | Ánh sáng phòng. LightSource.csv:171 có kh04-hong-chop | Mã |  |
| test/du-lieu/greybox-map.json:905,909,1023,1076 | LM-MOORING · MA-MOORING · AN-EMBER · EmberMooring · ember_mooring | Mốc bến, ô cố định, dấu và độ phủ. tools/logic.mjs:268, tools/ve.mjs:403,426, render/lop.mjs:269, render/render.mjs:65 | Mã | so-do.test.mjs:306–314,577, nen.test.mjs:342–343 |
| config/chuong-1/SpawnEntry.csv:39–40 | EmberMooring | Vùng sinh vật và tài nguyên, ThamSoDon.csv:20 cũng nhắc Ember Mooring | Mã |  |
| am-thanh/index.mjs:47 | KH04 · AMB_Room_Anchor | Tên âm nền phòng trong am-thanh/bo-am.json:1 | Mã |  |
| am-thanh/nhac.mjs:16,33 | bass · KH04 · sua:KH04 | Bè nhạc và đoạn sửa phòng | Mã |  |

## 6. Cần hỏi

Cần chốt phạm vi địa danh, bản thử, bản tin và thiết bị của dock. Các mẫu giao diện cuối bảng chỉ tính nếu có màn xem mẫu.


| Tệp và dòng | Chữ hoặc hình nguyên văn | Nơi và lúc thấy | Kiểu | Test đối chiếu |
| --- | --- | --- | --- | --- |
| strings/strings.tsv:371 | VO_EMB_01 · Trạm Ember đây, trạm đang trôi, vẫn chưa neo lại được. | UI-05 trong bảng chữ, thiếu bản thu trong bộ giọng | Chữ, giọng đọc |  |
| strings/strings.tsv:416 | VO_EMB_14 · Việc cần làm ngay: sửa neo. Vật liệu ở ngoài cửa khí. | UI-05 trong bảng chữ, thiếu bản thu trong bộ giọng | Chữ, giọng đọc |  |
| strings/strings.tsv:420 | intro.k4 · Neo đứt. Trạm trôi mãi, không tàu nào cập được. | Cần xác nhận bản mở đầu dùng câu này. data/thoai.mjs:16–20 chỉ có VO_EMB_08 đến VO_EMB_11 | Chữ |  |
| strings/strings.tsv:421 | intro.k5 · Muốn neo lại thì ra ngoài nhặt đồ về sửa. | Cùng nhóm mở đầu UI-05 | Chữ |  |
| tools/logic.mjs:266 | Ember Anchorage | Viền vùng bản đồ lớn, hỏi có đổi địa danh không | Chữ | ghep.test.mjs:124, so-do.test.mjs:476 |
| anh/ui/tranh/map-vung.json:1 | Vũng Neo · Mooring Basin | Tên vùng bản đồ, config/chuong-1/SceneLight.csv:25 và SpaceZoneTint.csv:2. Chưa rõ chữ nào được vẽ | Chữ |  |
| ui/man/ban-do.mjs:77 | Ember Mooring · ký hiệu mỏ neo | Mẫu chú giải khi đang bay. Bản chạy dùng Station Ember tại tools/tram.mjs:382 | Chữ, hình |  |
| tools/cheat.mjs:93 | Sửa neo xong | Chọn mẫu C1.2 trong bảng thử | Chữ |  |
| tools/cheat.mjs:275 | Cần sửa Khoang neo | Bảng thử, lý do khóa Mở phiên bán ngay | Chữ |  |
| artifact/ban-tin.json:56 | Mở đầu mới: chuyến đầu nhặt đủ đồ sửa Khoang neo, tối ngày 1 Tikko ghé mua hàng luôn | Bản tin phát hành, cần xác nhận nơi người chơi đọc | Chữ |  |
| anh/ui/tranh/khai-bao-tranh.json:161 | tam-concept/D/KH04_broken.webp | Tranh hỏng dự phòng, hai chỗ gọi hinhKhoang đã thấy đều truyền false | Hình |  |
| anh/canh/KH04-hong.json:3 | Màn lực kéo nhiễu (chớp 5) | Phòng hỏng, cần xem nội dung trên hình | Hình |  |
| anh/canh/HUB-hong.json:447,514 | Đèn trụ cửa Khoang neo · Trụ cửa Khoang neo [0,4x0,4 cao 1,4] | Cửa phòng từ sảnh hỏng. Bản đã sửa tại HUB-da-sua.json:275,342. Hỏi có biểu tượng trên trụ không | Hình | tram-di.test.mjs:373 kiểm trụ |
| trinh-chieu.mjs:29 | KH04 | Cảnh 3 trình chiếu 3,5 giây, dùng lớp phòng, cần xác nhận phạm vi phát hành | Cảnh động |  |
| am-thanh/bo-am.json:1 | AMB_Room_Anchor · SFX_Repair_Confirm | Âm nền phòng và tiếng xác nhận sửa. Cần nghe xem có tiếng dây, tời hay móng cắm riêng không | Tiếng |  |
| render/cang-hud.mjs:129 | Dock 2: khóa neo kẹt | Cảng khi dock kẹt, số thay đổi | Chữ | cang.test.mjs:175 kiểm cả dấu tam giác |
| render/cang-hud.mjs:161 | Mở khóa neo | Thanh thao tác đặt lại dock | Chữ |  |
| ui/man/cang.mjs:86 | Có tàu chờ: tới dock 2, giữ E để mở khóa neo | Cảng có tàu chờ, dock kẹt, số thay đổi. Bản chạm dùng giữ nút Mở khóa | Chữ |  |
| anh/canh/KH07-giao-thuong.json:3,19,35,382–557 | Đèn cửa neo 3 · Đèn cửa neo 2 · Đèn cửa neo 1 · Trụ neo 1 trái · Trụ neo 1 phải · Trụ neo 2 trái · Trụ neo 2 phải · Trụ neo 3 trái · Trụ neo 3 phải | Cảng khi bán hàng. Đèn theo tàu tại render/cang.mjs:139, config/chuong-1/LightSource.csv:161–163. Mảnh KH07-neo-3 và hai nửa trái phải tại anh/ui/tranh/tram-che.json:1 | Hình | cang.test.mjs:157 kiểm tên đèn |
| render/hieu-ung-canh.mjs:60 | ship_clamp · Kẹp neo đóng | Tàu cập xong, tia lửa tại kẹp, config/chuong-1/VfxProfile.csv:156 | Cảnh động | vfx.test.mjs:364,368 |
| anh/ui/tranh/neo-canh.json:397 | denBao · dock 3 | C1.2 đèn báo bật lúc 5,42 giây. Bóng Tikko ghé theo anh/ui/bong-tikko.json:21 | Cảnh động | giao-thuong.test.mjs:531–532 |
| am-thanh/bo-am.json:1 | SFX_Ship_Dock · SFX_Ship_Dock_TA01 · SFX_Ship_Dock_TA02 · SFX_Dock_Timer · SFX_Dock_Stuck · SFX_Dock_Reset | Cảng, tàu cập, đếm giờ, kẹt và mở lại dock | Tiếng |  |
| artifact/ban-tin.json:180 | Cảng lúc giao thương có cảnh thật: cùng căn phòng với lúc đi bộ, ba cửa neo mở ra bến, đèn cửa sáng khi có tàu vào, máy nóng quá thì hừng cam. Hai loại tàu nhìn dáng là phân biệt được | Bản tin về cửa neo ở cảng. Dòng 175 chỉ nhắc tàu cập Cảng | Chữ |  |
| ui/hud.mjs:321 | Sửa Khoang neo | Mẫu HUD | Chữ |  |
| tram/hud.mjs:110 | Lấy Mảnh vỏ Cradle, Dây cáp, Bo mạch về sửa Khoang neo | Mẫu HUD trạm | Chữ |  |
| ui/man/so-tay.mjs:41 | Lấy Mảnh vỏ Cradle, Dây cáp, Bo mạch về sửa Khoang neo | Mẫu Sổ tay | Chữ |  |
| ui/man/kho.mjs:125 | Sửa Khoang neo | Mẫu công dụng trong kho | Chữ |  |
| ui/man/khoang.mjs:33 | Khoang neo | Mẫu sửa phòng | Chữ |  |
| ui/man/buoi-toi.mjs:62 | Cần sửa Khoang neo | Mẫu buổi tối | Chữ |  |
| ui/man/thoai.mjs:65 | Khoang neo đã sửa xong. | Mẫu thoại | Chữ |  |
| ui/man/tinh-day.mjs:104 | Neo đã hỏng. Trạm đang trôi. | Mẫu tỉnh dậy | Chữ |  |
| ui/man/neo.mjs:143 | Tối ngày sửa neo | Tên mẫu cảnh | Chữ |  |
