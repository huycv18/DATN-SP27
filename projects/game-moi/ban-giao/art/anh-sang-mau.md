# Số ánh sáng bốn nơi mẫu (GD-120, ART-72)

game-moi. Phòng Art, 2026-12-25. Trạng thái: PROPOSED, chờ Art Leader và Lead duyệt.

Ảnh trước và sau ở `art/C/21-anh-sang/`: `trung-tam-hong.png`, `trung-tam-da-sua.png`, `ben-ember.png`, `phong-scrapmaw.png`. Nửa trái là ảnh chụp trong game, nửa phải là cùng ảnh đó phủ sáng tối bằng `art/C/20-boi-canh/anh_sang.py`. Đây là ảnh mẫu để dò số, chưa phải kết quả của bộ vẽ trong game.

Tên cột và mã nơi theo `config/chuong-1/SceneLight.csv` và `LightSource.csv`. Phòng Art không sửa hai file đó. Tech Lead chép số từ đây khi được duyệt. Tọa độ là tọa độ thế giới (u), góc theo độ.

## Đổi ở lượt 2 (sau khi GDM duyệt hướng Trung tâm hỏng)

`config/` đang giữ số lượt 1. Các dòng cần chép lại:

| Mã | Lượt 1 | Lượt 2 |
|---|---|---|
| hub-hong-cua-khi | 0,85 | 1,00, trùng số GDM đã tăng |
| hub-hong-dong | 0,85 | 0,60, nhường cho hai lối ra |
| hub-hong-cang | Chưa có | Thêm, đèn dẫn hướng ở mép lối sang Cảng |
| hub-hong-bang, hub-hong-khoa, hub-hong-ban | Chỉ có vách | Một nhóm lam nhạt: vách trạng thái, bảng khóa cửa đông, bàn điều phối |
| hub-hong-tay | 0,50 | Bỏ, để giữ bốn nguồn phụ |
| BEN-EMBER, Ambient | 0,50 | 0,38 |
| BEN-EMBER, OutsideAmbient | 0,40 | 0,30 |
| BEN-EMBER, SunStrength | 0,30 | 0,22 |
| ember-cua-khi | 0,85 | 1,30 |
| ember-vong | 0,62 | 0,95 |

## SceneLight

| SceneLightID | Ambient | AmbientColor | OutsideAmbient | CornerDark | SunDirDeg | SunShadow | Ghi chú |
|---|---|---|---|---|---|---|---|
| HUB-hong | 0,58 | #8092CD | 0,62 | 0,16 | | | Chàm lạnh |
| HUB-da-sua | 0,70 | #C4B0D6 | 0,55 | 0,10 | | | Tím ấm, ngoài phòng tối hơn trong để phòng thành chỗ trú |
| BEN-EMBER | 0,38 | #8096D7 | 0,30 | 0 | -30 | 0,92 | Nắng cộng thêm 0,22 màu #BECDFF, dốc 1,75 xuống mỗi 1 u ngang. Ra xa bến giảm dần tới một nửa sau 13 u |
| C6 | 0,40 | #9680D6 | 0,30 | 0,16 | | | Tím đen |

Ambient là hệ số nhân lên tranh trước khi cộng đèn. Mức đo được sau khi cộng đèn, trừ người và vật giữ sáng:

| Nơi | Chỗ đo | Tối nhất (5%) | Sáng nhất (95%) | Yêu cầu trong brief |
|---|---|---|---|---|
| Trung tâm hỏng | Sàn | 0,23 trong bóng bàn | 1,52 | Chỗ tối nhất khoảng 30% |
| Trung tâm đã sửa | Sàn | 0,57 | 1,33 | Chỗ tối nhất khoảng 60% |
| Bến Ember | Trung bình cả bến 0,69, ngoài bến 0,31 | | | Nền khoảng 45%, ra xa tối dần |
| Phòng Scrapmaw | Sàn | 0,24 | 1,23 | Khoảng 25% |

Độ sáng trung bình của sàn: Trung tâm hỏng 38, đã sửa 70 (thang 0 đến 255), gần gấp đôi.

## LightSource

Vai: C là nguồn chính, P là nguồn phụ.

| LightSourceID | SceneLightID | Vai | X | Z | Height | Radius | Color | Strength | ShadowStrength | Nhấp nháy | Trạng thái phòng |
|---|---|---|---|---|---|---|---|---|---|---|---|
| hub-hong-kh01 | HUB-hong | C | -4,8 | 6,2 | 1,35 | 7,4 | #FF9E4A | 1,75 | 0,92 | Chập chờn nhẹ, sụt tối đa 15%, chu kỳ 3,7 giây | Chưa sửa |
| hub-hong-cua-khi | HUB-hong | P | 2,0 | 4,1 | 0,9 | 2,7 | #FF9E4A | 1,00 | 0 | Không | Chưa sửa |
| hub-hong-cang | HUB-hong | P | 0,7 | -1,5 | 0,6 | 2,6 | #FF9E4A | 0,90 | 0 | Không | Chưa sửa |
| hub-hong-dong | HUB-hong | P | 2,1 | 1,2 | 0,9 | 2,7 | #FF9E4A | 0,60 | 0 | Không | Chưa sửa |
| hub-hong-bang | HUB-hong | P, nhóm lam | -0,1 | 4,8 | 1,4 | 3,0 | #5C8EFF | 0,55 | 0 | Không | Chưa sửa |
| hub-hong-khoa | HUB-hong | P, nhóm lam | 0,5 | 1,7 | 0,8 | 2,8 | #7FB4FF | 0,50 | 0 | Không | Chưa sửa |
| hub-hong-ban | HUB-hong | P, nhóm lam | -3,8 | -2,2 | 0,8 | 2,8 | #7FB4FF | 0,50 | 0 | Không | Chưa sửa |
| hub-sua-am | HUB-da-sua | C | -2,9 | 2,4 | 2,2 | 7,6 | #FFC48A | 0,72 | 0,75 | Không | Đã sửa |
| hub-sua-holo | HUB-da-sua | P | -2,9 | 2,4 | 0,9 | 3,1 | #60B0FF | 0,42 | 0 | Thở chậm, lệch 6%, chu kỳ 6 giây | Đã sửa |
| hub-sua-bang | HUB-da-sua | P | -0,1 | 4,8 | 1,4 | 2,8 | #78A8FF | 0,30 | 0 | Không | Đã sửa |
| hub-sua-kh01 | HUB-da-sua | P | -4,9 | 7,4 | 0,9 | 2,7 | #FFAA5C | 0,40 | 0 | Không | Đã sửa |
| hub-sua-dong | HUB-da-sua | P | 2,1 | 1,2 | 0,9 | 2,7 | #FFAA5C | 0,40 | 0 | Không | Đã sửa |
| ember-cua-khi | BEN-EMBER | C | 0,2 | 36,0 | 0,9 | 6,0 | #FFB060 | 1,30 | 0 | Không | Mọi lúc |
| ember-vong | BEN-EMBER | C | 3,4 | 36,0 | -1,6 | 6,2 | #70ACFF | 0,95 | 0 | Không | Mọi lúc |
| ember-cau | BEN-EMBER | P | 6,1 | 31,8 | 2,7 | 4,2 | #FF9642 | 0,60 | 0 | Đèn quay, chu kỳ 2,4 giây | Mọi lúc |
| ember-quet | BEN-EMBER | P | 2,7 | 31,4 | -0,9 | 3,0 | #70ACFF | 0,50 | 0 | Không | Mọi lúc |
| ember-nha | BEN-EMBER | P | -7,6 | 36,4 | 0,5 | 4,2 | #FFB060 | 0,55 | 0 | Không | Mọi lúc |
| ember-nha-nam | BEN-EMBER | P | -9,0 | 25,5 | 2,2 | 4,6 | #FFB060 | 0,35 | 0 | Không | Mọi lúc |
| ember-phao-1..4 | BEN-EMBER | P | theo từng phao | | 0 | 2,8 | #FFCE8C | 0,42 | 0 | Theo nhịp phao sẵn có | Mọi lúc |
| c6-loi | C6 | C | 48,0 | 6,0 | 1,5 | 9,2 | #FFB054 | 1,55 | 0,97 | Không. Báo phóng thì tăng dần, xem dưới | Còn Scrapmaw |
| c6-neo-bac | C6 | P | 48,0 | 11,6 | 1,5 | 2,9 | #78BEFF | theo neo | 0 | Theo trạng thái neo | Còn Scrapmaw |
| c6-neo-nam | C6 | P | 48,0 | 0,3 | 1,5 | 2,9 | #78BEFF | theo neo | 0 | Theo trạng thái neo | Còn Scrapmaw |
| c6-neo-dong | C6 | P | 55,6 | 6,0 | 1,5 | 2,9 | #78BEFF | theo neo | 0 | Theo trạng thái neo | Còn Scrapmaw |

Bến Ember tính nguồn phụ theo nhóm: cẩu, cổng quét, cửa sổ trạm, phao. Cửa khí và vòng đáp nằm sát nhau nên đọc thành một vùng sáng.

Màn hình trong Trung tâm hỏng: mặt màn tự sáng lam nhạt #7FB4FF, cộng thêm 0,95 cho hai bàn máy và 0,50 cho vách. Màu mặt màn trộn nửa về xám để không xanh gắt. Đèn ở mép lối sang Cảng đã vẽ trên trụ bắc của lối đi và nằm trong lớp `sang` của `HUB-hong`, mảnh `Đèn trụ bắc lối sang Cảng`.

Bốn nhịp nhấp nháy trong bảng là đề xuất theo ý kể chuyện. Ảnh tĩnh không kiểm được nhịp, cần xem trong game.

### Đèn neo và trụ lõi

| Trạng thái neo | Strength |
|---|---|
| Nguyên | 1,00 |
| Rạn | 0,55, chập chờn |
| Vỡ | 0 |

Khi Scrapmaw báo phóng, c6-loi tăng từ 1,55 lên khoảng 2,1 trong đúng thời gian báo đòn rồi về lại. Mức 2,1 chưa có ảnh mẫu. Vùng báo đòn vẫn vẽ trên lớp sáng và giữ màu của nó.

## Bóng đổ

| Đối tượng | Dài | Đậm ở chân | Cách tắt |
|---|---|---|---|
| Đồ đạc | 4,6 lần chiều cao, tối đa 4,2 u, ở Trung tâm hỏng. 2,7 lần, tối đa 3,8 u, ở Trung tâm đã sửa | Theo ShadowStrength của nguồn chính | Bắt đầu ngay chân vật, rộng bằng bề ngang vật, nhạt và nhòe dần ra xa |
| Người, trong phòng | Khoảng một thân người | 0,72 bản hỏng, 0,50 bản đã sửa | Cùng cách, quay khi đi quanh đèn |
| Người, ngoài trời | Rơi thẳng xuống, không dời theo nắng, đúng `do-sau-thi-giac.md` 4.3 | 0,62 trong ảnh mẫu, cao hơn 40% của luật 4.3 | Bầu dục dẹt, nhòe 3 px |
| Vật trên bến | Theo chiều cao thật từng điểm ảnh, một hướng nắng | 0,92 của phần nắng | Mép nhòe 3 px |
| Scrapmaw | 4,6 đến 8,2 u, 11 ngón nhọn dần | 0,97 của ánh trụ | Tỏa quanh trụ, hai ngón dài nhất hướng về cửa vào |

Bóng Scrapmaw nên là một hình vẽ sẵn đặt trên sàn, quay nhẹ 2 đến 3 độ theo nhịp thở. Dựng từ khung chặn tròn của nó sẽ chỉ ra một vệt tròn.

Người có thêm viền sáng mỏng màu của nguồn chính ở phía quay về đèn, 1 đến 2 px.

## Giữ nguyên độ sáng

Người, vật nhặt, thùng thưởng, Scrapmaw và neo, chữ, biểu tượng khóa, mũi tên chỉ đường, vùng báo đòn. Mặt đèn và màn hình vẽ sẵn không tối đi theo nền.

### Lớp `sang` phải tự sáng

Mọi mảnh ở lớp `sang` của file cảnh là đèn vẽ sẵn: khối tối không được phủ lên chúng, ở mọi nơi. Bến Ember dễ sai nhất ở các dải này:

| Mảnh trong `BEN-EMBER` | Là gì |
|---|---|
| Đèn mép sàn, đường nối | Dải đèn cam và vạch lam chạy quanh mép bến |
| Đèn vòng đáp, Vòng LED cửa khí, Đèn cửa khí | Vùng sáng chính |
| Đèn Cụm A đến H, Màn điều khiển, Màn cổng quét | Đèn và màn trên máy |
| Đèn cọc neo, Đèn cẩu, Đèn tháp 1 đến 4, Cửa sổ trạm, Cửa sổ Cradle | Đèn mốc |

Tranh dưới lớp `sang` đã hạ sẵn ở chỗ có đèn (30% ở bến, 50% trong phòng), nên chỉ cộng lớp `sang` lên nền đã tối thì đèn vẫn yếu. Đèn đạt khi độ sáng mặt đèn lúc bật khối tối không dưới 90% lúc tắt.

Ánh hổ phách rơi lên sàn tím phải trộn khoảng 60% về độ sáng xám trước khi nhân màu. Nhân thẳng thì sàn ra nâu đỏ, dễ lẫn với màu nguy hiểm.

## Khung chân hai vách nam ở Trung tâm

Khung (`foot`) của hai vách khai thẳng theo trục x, còn vách vẽ nằm ngang trên màn. Đã quét mọi chỗ đi được trong Trung tâm, đếm chỗ người đè lên hình vách mà vẽ sai thứ tự. Số giống nhau ở `HUB-hong` và `HUB-da-sua`.

| Vách | Chỗ người đè lên hình | Vẽ sai thứ tự, khung nay | Vẽ sai thứ tự, khung mới |
|---|---|---|---|
| Vách nam [4,6x0,4] | 251 | 211, người đứng sau vách mà vẽ đè lên vách, ví dụ ở x -5,86, z -3,27 | 35, chỉ ở hai trụ đầu vách |
| Vách nam lối sang Cảng [2,2x2,2] | 246 | 0 | 0 |

Khung đúng, bốn đỉnh [x, z]:

| Vách | foot |
|---|---|
| Vách nam | [-9.27, 0.18], [-5.75, -3.35], [-5.56, -3.16], [-9.09, 0.37] |
| Vách nam lối sang Cảng | [-0.41, -2.31], [2.19, -4.91], [2.37, -4.72], [-0.23, -2.12] |

Vách nam phải sửa. Vách lối sang Cảng đang che đúng, chỉ cần sửa nếu sau này cho vách đổ bóng.

## Mọi nơi còn lại (soạn sẵn, chưa bật, chờ Lead)

27 dòng nơi, 106 đèn: tám phòng Ember (sáu phòng có cả bản hỏng), năm phòng Cinder và tám vùng ngoài trời. Mỗi nơi một nguồn chính, tối đa bốn nguồn phụ. Dòng "Nguồn chính" ở cột Note.

Ảnh soi: `art/C/21-anh-sang/to-ember.png`, `to-cinder.png`, `to-ngoai-troi.png`. Ba tờ này chụp bằng chính bộ vẽ của game với các dòng dưới đây nạp tạm trong trình duyệt ẩn, `config/` không đổi. Nạp lại: `python -B -X utf8 den_noi.py <file.json>` rồi thêm `sang=<file.json>` vào `chup_tram.mjs` hoặc `quet_map.mjs`, ba script ở `art/C/20-boi-canh/`.

### Phải có trước khi bật

| Chỗ | Vì sao |
|---|---|
| C4 không có dòng riêng | C4 là khối sập, không vào được. Ánh xanh ngọc của nó nằm ở hai đèn `c3-khe-c4` và `c5-khe-c4` |
| Vùng ngoài trời cần game chọn nơi theo vùng | `render.mjs` hiện chỉ bật ánh sáng ngoài trời trong 14 u quanh bến. Ảnh soi đã mượn mã bến để chụp |
| Đèn vùng ngoài trời cần theo lớp sâu | Đèn của vùng gắn vào hình ở lớp L2, L3, còn bộ vẽ đặt đèn ở tầm bay. Camera trôi thì đèn lệch khỏi hình. Số dưới đây chỉ đúng khi tâm khung ở chỗ chụp. Đề xuất thêm cột lớp cho LightSource |
| Mỗi vùng mới có đèn ở một chỗ | Đèn đặt quanh một điểm nhấn của vùng để chốt màu. Rải khắp vùng làm sau khi Lead duyệt màu |
| Vật chứa nguồn chính không đổ bóng của chính nó | Đèn nằm trong máy phân loại ở Cảng và cột holo ở C7, nên khối máy ra mảng tối vuông cạnh. Ba dòng này để ShadowStrength 0,55 cho đúng mức test, ảnh soi chụp lúc còn 0,40, 0,35 và 0,12 |
| Strength trên 1 | Bộ vẽ chuyển phần vượt 1 sang làm cháy sáng, tăng rất nhanh. Ngoài trời giữ dưới 1,8, màu ấm giữ dưới 1,55 vì cao hơn thì ngả đỏ |
| Càng xa trạm càng tối | Game đã tối dần theo khoảng cách, nên Ambient các vùng chỉ giảm nhẹ từ 0,80 xuống 0,72 |

Chỗ tâm khung khi chụp vùng: VG1 73;52, VG2 166;52, VG3 235;111, VG4 192;-31, VG5 333;16, VG6 372;147, VG7 469;20, VG8 383;-47.

Xưởng lúc hỏng lấy đèn khẩn làm nguồn chính vì lò đang tắt. Lò thành nguồn chính khi đã sửa.

### SceneLight

| SceneLightID | Ambient | AmbientColor | OutsideAmbient | CornerDark | SunDirDeg | SunShadow | SunStrength | SunRadius | PlayerShadow | ShadowPerHeight | Note |
|---|---|---|---|---|---|---|---|---|---|---|---|
| KH01-hong | 0,56 | #8092CD | 0,58 | 0,14 |  |  |  |  | 0,72 | 2,7 | Buồng ngủ đông |
| KH01-da-sua | 0,68 | #C4B0D6 | 0,55 | 0,1 |  |  |  |  | 0,5 | 2,7 | Buồng ngủ đông |
| KH02-da-sua | 0,62 | #C4B0D6 | 0,55 | 0,1 |  |  |  |  | 0,5 | 2,7 | Cửa khí |
| KH03-da-sua | 0,62 | #C4B0D6 | 0,55 | 0,1 |  |  |  |  | 0,5 | 2,7 | Kho |
| KH04-hong | 0,54 | #8092CD | 0,58 | 0,14 |  |  |  |  | 0,72 | 2,7 | Khoang neo |
| KH04-da-sua | 0,68 | #C4B0D6 | 0,55 | 0,1 |  |  |  |  | 0,5 | 2,7 | Khoang neo |
| KH05-hong | 0,54 | #8092CD | 0,58 | 0,14 |  |  |  |  | 0,72 | 2,7 | Xưởng |
| KH05-da-sua | 0,68 | #C4B0D6 | 0,55 | 0,1 |  |  |  |  | 0,5 | 2,7 | Xưởng |
| KH06-hong | 0,54 | #8092CD | 0,58 | 0,14 |  |  |  |  | 0,72 | 2,7 | Khoang liên lạc |
| KH06-da-sua | 0,68 | #C4B0D6 | 0,55 | 0,1 |  |  |  |  | 0,5 | 2,7 | Khoang liên lạc |
| KH07-hong | 0,54 | #8092CD | 0,58 | 0,14 |  |  |  |  | 0,72 | 2,7 | Cảng |
| KH07-da-sua | 0,7 | #C4B0D6 | 0,55 | 0,1 |  |  |  |  | 0,5 | 2,7 | Cảng |
| KH13-hong | 0,52 | #8092CD | 0,58 | 0,14 |  |  |  |  | 0,72 | 2,7 | Động cơ |
| KH13-da-sua | 0,66 | #C4B0D6 | 0,55 | 0,1 |  |  |  |  | 0,5 | 2,7 | Động cơ |
| C1 | 0,5 | #8A84D2 | 0,34 | 0,16 |  |  |  |  | 0,72 | 2,7 | Cửa khí hỏng |
| C2 | 0,46 | #8A84D2 | 0,34 | 0,16 |  |  |  |  | 0,72 | 2,7 | Hành lang trục |
| C3 | 0,46 | #8A84D2 | 0,34 | 0,16 |  |  |  |  | 0,72 | 2,7 | Khoang ngủ đông trái |
| C5 | 0,44 | #8A84D2 | 0,34 | 0,16 |  |  |  |  | 0,72 | 2,7 | Khoang ngủ đông phải |
| C7 | 0,46 | #8A84D2 | 0,34 | 0,16 |  |  |  |  | 0,72 | 2,7 | Khoang lái |
| VG1 | 0,8 | #A9A2E0 | 0,8 | 0 | -30 | 0,45 | 0,1 | 17 | 0,5 | 2,2 | Vũng Neo |
| VG2 | 0,8 | #A39CDE | 0,8 | 0 | -30 | 0,45 | 0,1 | 17 | 0,5 | 2,2 | Vịnh Cinder |
| VG3 | 0,8 | #A09CDC | 0,8 | 0 | -30 | 0,45 | 0,1 | 17 | 0,5 | 2,2 | Bãi Xẻ |
| VG4 | 0,8 | #9A9CDC | 0,8 | 0 | -30 | 0,45 | 0,1 | 17 | 0,5 | 2,2 | Lạch Dài |
| VG5 | 0,78 | #8E96D2 | 0,78 | 0 | -30 | 0,45 | 0,1 | 17 | 0,5 | 2,2 | Vực Trống |
| VG6 | 0,76 | #8C98D4 | 0,76 | 0 | -30 | 0,45 | 0,1 | 17 | 0,5 | 2,2 | Ngón Bắc |
| VG7 | 0,74 | #8890CC | 0,74 | 0 | -30 | 0,45 | 0,1 | 17 | 0,5 | 2,2 | Mũi Đông |
| VG8 | 0,72 | #848CCC | 0,72 | 0 | -30 | 0,45 | 0,1 | 17 | 0,5 | 2,2 | Móc Nam |

### LightSource

| LightSourceID | SceneLightID | X | Z | Height | Radius | Color | Strength | ShadowStrength | Desaturate | FlickerKind | FlickerSeconds | FlickerDepth | Note |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| kh01-hong-buong | KH01-hong | -8,5 | 9,2 | 0,5 | 4,6 | #A9D4FF | 1,15 | 0,8 | 0 |  | 0 | 0 | Nguồn chính: dãy buồng ngủ đông |
| kh01-hong-den-tay | KH01-hong | -7,9 | 11,8 | 1,6 | 2,4 | #FFB26A | 0,6 | 0 | 0 |  | 0 | 0 | Đèn vách tây |
| kh01-hong-den-giua | KH01-hong | -4,2 | 10,4 | 2,0 | 2,4 | #FFB26A | 0,55 | 0 | 0 |  | 0 | 0 | Đèn vách sau |
| kh01-hong-den-dong | KH01-hong | -3,2 | 8,4 | 1,6 | 2,2 | #FFB26A | 0,5 | 0 | 0 |  | 0 | 0 | Đèn cạnh cửa |
| kh01-da-sua-buong | KH01-da-sua | -8,5 | 9,2 | 0,5 | 4,6 | #A9D4FF | 1,15 | 0,55 | 0 |  | 0 | 0 | Nguồn chính: dãy buồng ngủ đông |
| kh01-da-sua-den-tay | KH01-da-sua | -7,9 | 11,8 | 1,6 | 2,4 | #FFB26A | 0,6 | 0 | 0 |  | 0 | 0 | Đèn vách tây |
| kh01-da-sua-den-giua | KH01-da-sua | -4,2 | 10,4 | 2,0 | 2,4 | #FFB26A | 0,55 | 0 | 0 |  | 0 | 0 | Đèn vách sau |
| kh01-da-sua-den-dong | KH01-da-sua | -3,2 | 8,4 | 1,6 | 2,2 | #FFB26A | 0,5 | 0 | 0 |  | 0 | 0 | Đèn cạnh cửa |
| kh02-da-sua-vong-cua | KH02-da-sua | 6,0 | 3,9 | 1,1 | 4,4 | #CFE2FF | 1,2 | 0,7 | 0 |  | 0 | 0 | Nguồn chính: vòng cửa ra ngoài |
| kh02-da-sua-den-tay | KH02-da-sua | 3,0 | 5,7 | 1,6 | 2,2 | #FFB26A | 0,6 | 0 | 0 |  | 0 | 0 | Đèn cạnh tủ đồ bay |
| kh02-da-sua-den-sau | KH02-da-sua | 5,7 | 5,3 | 2,0 | 2,4 | #FFB26A | 0,6 | 0 | 0 |  | 0 | 0 | Hai đèn vách sau |
| kh02-da-sua-den-dong | KH02-da-sua | 6,7 | 2,9 | 1,4 | 2,0 | #FFB26A | 0,5 | 0 | 0 |  | 0 | 0 | Đèn cạnh vòng cửa |
| kh02-da-sua-bang | KH02-da-sua | 5,3 | 4,9 | 1,0 | 1,8 | #7FB4FF | 0,4 | 0 | 0 |  | 0 | 0 | Bảng điều khiển |
| kh03-da-sua-den-cua | KH03-da-sua | 4,1 | 1,6 | 2,0 | 4,6 | #FFB26A | 1,15 | 0,7 | 0,3 |  | 0 | 0 | Nguồn chính: đèn cửa nâng |
| kh03-da-sua-ke | KH03-da-sua | 6,1 | -0,1 | 1,0 | 2,6 | #7FB4FF | 0,5 | 0 | 0 |  | 0 | 0 | Dải LED kệ hàng |
| kh03-da-sua-bang | KH03-da-sua | 3,8 | 1,2 | 1,2 | 1,9 | #7FB4FF | 0,4 | 0 | 0 |  | 0 | 0 | Bảng số lượng |
| kh03-da-sua-den-dong | KH03-da-sua | 6,6 | -1,8 | 1,5 | 2,0 | #FFB26A | 0,5 | 0 | 0 |  | 0 | 0 | Đèn vách đông |
| kh03-da-sua-ban | KH03-da-sua | 4,5 | -2,7 | 0,7 | 1,8 | #7FB4FF | 0,35 | 0 | 0 |  | 0 | 0 | Bàn băng chuyền |
| kh04-hong-toi | KH04-hong | -6,2 | -5,5 | 1,8 | 4,0 | #FF9E4A | 1,1 | 0,8 | 0,3 | Broken | 3,1 | 0,3 | Nguồn chính: đèn trên tời, chập chờn |
| kh04-hong-den-sau | KH04-hong | -4,5 | -3,7 | 1,6 | 2,2 | #FFB26A | 0,55 | 0 | 0 |  | 0 | 0 | Đèn vách sau |
| kh04-hong-man | KH04-hong | -3,3 | -6,4 | 1,3 | 2,2 | #7FB4FF | 0,45 | 0 | 0 | Broken | 2,3 | 0,5 | Màn lực kéo nhiễu |
| kh04-hong-den-tay | KH04-hong | -7,3 | -3,9 | 1,1 | 1,8 | #FFB26A | 0,4 | 0 | 0 |  | 0 | 0 | Đèn vách tây |
| kh04-da-sua-toi | KH04-da-sua | -6,2 | -5,5 | 1,8 | 4,8 | #FFB26A | 1,25 | 0,55 | 0,3 |  | 0 | 0 | Nguồn chính: đèn trên tời |
| kh04-da-sua-den-sau | KH04-da-sua | -4,5 | -3,7 | 1,6 | 2,4 | #FFB26A | 0,5 | 0 | 0 |  | 0 | 0 | Đèn vách sau |
| kh04-da-sua-man | KH04-da-sua | -3,3 | -6,4 | 1,3 | 2,4 | #7FB4FF | 0,5 | 0 | 0 |  | 0 | 0 | Màn lực kéo |
| kh04-da-sua-den-tay | KH04-da-sua | -7,3 | -3,9 | 1,1 | 2,0 | #FFB26A | 0,45 | 0 | 0 |  | 0 | 0 | Đèn vách tây |
| kh05-hong-den-khan | KH05-hong | -0,1 | 10,1 | 1,7 | 4,6 | #FF9E4A | 1,3 | 0,8 | 0,3 | Broken | 3,1 | 0,3 | Nguồn chính: đèn khẩn, vì lò đang tắt |
| kh05-hong-man | KH05-hong | -2,4 | 11,9 | 0,9 | 2,0 | #7FB4FF | 0,4 | 0 | 0 | Broken | 2,7 | 0,5 | Màn lò nhiễu |
| kh05-hong-led | KH05-hong | -1,2 | 9,6 | 0 | 2,2 | #7FB4FF | 0,35 | 0 | 0 | Broken | 3,1 | 0,3 | Dải LED còn sót |
| kh05-da-sua-lo | KH05-da-sua | -3,7 | 11,8 | 0,9 | 5,0 | #FF8A3C | 1,6 | 0,6 | 0,3 | Breathe | 4 | 0,12 | Nguồn chính: lò tinh chế đang cháy |
| kh05-da-sua-tay-may | KH05-da-sua | -1,4 | 11,3 | 1,0 | 2,6 | #D9E6FF | 0,45 | 0 | 0 |  | 0 | 0 | Đèn bàn chế tạo |
| kh05-da-sua-man | KH05-da-sua | -2,4 | 11,9 | 0,9 | 2,0 | #7FB4FF | 0,4 | 0 | 0 |  | 0 | 0 | Màn lò |
| kh05-da-sua-ke | KH05-da-sua | 0,3 | 7,9 | 0,8 | 2,2 | #7FB4FF | 0,35 | 0 | 0 |  | 0 | 0 | Kệ thành phẩm |
| kh06-hong-man | KH06-hong | 1,3 | -5,9 | 1,5 | 4,4 | #7FB4FF | 1,05 | 0,8 | 0 | Broken | 2,1 | 0,35 | Nguồn chính: dãy màn liên lạc, nhiễu |
| kh06-hong-den-sau | KH06-hong | 0,3 | -4,0 | 2,1 | 2,6 | #FFB26A | 0,6 | 0 | 0 |  | 0 | 0 | Đèn vách sau |
| kh06-hong-tu-may | KH06-hong | 0,6 | -7,6 | 0,6 | 1,8 | #7FB4FF | 0,35 | 0 | 0 |  | 0 | 0 | Tủ máy |
| kh06-hong-led | KH06-hong | -0,3 | -5,6 | 0 | 1,6 | #7FB4FF | 0,35 | 0 | 0 | Broken | 3,1 | 0,3 | Dải LED còn sót |
| kh06-da-sua-man | KH06-da-sua | 1,3 | -5,9 | 1,5 | 5,0 | #9CCBFF | 1,25 | 0,55 | 0 |  | 0 | 0 | Nguồn chính: dãy màn liên lạc |
| kh06-da-sua-den-sau | KH06-da-sua | 0,3 | -4,0 | 2,1 | 2,8 | #FFB26A | 0,6 | 0 | 0 |  | 0 | 0 | Đèn vách sau |
| kh06-da-sua-quay | KH06-da-sua | -2,1 | -5,3 | 0,9 | 2,8 | #FFB26A | 0,7 | 0 | 0 |  | 0 | 0 | Quầy bán |
| kh06-da-sua-cua-so | KH06-da-sua | -3,7 | -5,6 | 0,4 | 1,8 | #FFB26A | 0,4 | 0 | 0 |  | 0 | 0 | Đèn vách nam |
| kh06-da-sua-tu-may | KH06-da-sua | 0,6 | -7,6 | 0,6 | 1,8 | #7FB4FF | 0,35 | 0 | 0 |  | 0 | 0 | Tủ máy |
| kh07-hong-phan-loai | KH07-hong | 3,6 | -6,9 | 0,7 | 4,6 | #FF9E4A | 1,2 | 0,55 | 0,3 | Broken | 3,1 | 0,3 | Nguồn chính: máy phân loại, cháy cầm chừng |
| kh07-hong-den-trai | KH07-hong | 6,9 | -6,0 | 1,7 | 2,8 | #FFB26A | 0,6 | 0 | 0 |  | 0 | 0 | Đèn vách sau bên trái |
| kh07-hong-led | KH07-hong | 4,8 | -7,9 | 0,6 | 1,8 | #7FB4FF | 0,35 | 0 | 0 | Broken | 3,1 | 0,3 | Dải LED còn sót |
| kh07-da-sua-phan-loai | KH07-da-sua | 3,6 | -6,9 | 0,7 | 5,4 | #FFB26A | 1,3 | 0,55 | 0,3 |  | 0 | 0 | Nguồn chính: máy phân loại |
| kh07-da-sua-den-trai | KH07-da-sua | 6,9 | -6,0 | 1,7 | 3,0 | #FFB26A | 0,6 | 0 | 0 |  | 0 | 0 | Đèn vách sau bên trái |
| kh07-da-sua-den-phai | KH07-da-sua | 9,7 | -8,9 | 1,7 | 3,0 | #FFB26A | 0,65 | 0 | 0 |  | 0 | 0 | Đèn vách sau bên phải |
| kh07-da-sua-khay | KH07-da-sua | 5,1 | -7,9 | 0,6 | 2,2 | #7FB4FF | 0,45 | 0 | 0 |  | 0 | 0 | Bảng đơn và khay |
| kh13-hong-buong-dot | KH13-hong | -11,9 | 1,1 | 0,8 | 4,4 | #FF9E4A | 1,05 | 0,8 | 0,3 | Broken | 3,1 | 0,3 | Nguồn chính: buồng đốt cháy leo lét |
| kh13-hong-den-dong | KH13-hong | -9,6 | 1,6 | 1,7 | 2,6 | #FFB26A | 0,6 | 0 | 0 |  | 0 | 0 | Đèn vách sau |
| kh13-hong-lo-rach | KH13-hong | -10,9 | 2,9 | 1,5 | 3,0 | #8FB8FF | 0,6 | 0 | 0 |  | 0 | 0 | Ánh ngoài trời lọt lỗ rách |
| kh13-hong-den-tay | KH13-hong | -14,3 | 4,0 | 1,4 | 2,0 | #FFB26A | 0,45 | 0 | 0 |  | 0 | 0 | Đèn vách tây |
| kh13-da-sua-buong-dot | KH13-da-sua | -11,9 | 1,1 | 0,8 | 5,6 | #FF8A3C | 1,4 | 0,6 | 0,3 | Breathe | 3 | 0,1 | Nguồn chính: buồng đốt |
| kh13-da-sua-den-dong | KH13-da-sua | -9,6 | 1,6 | 1,7 | 2,8 | #FFB26A | 0,6 | 0 | 0 |  | 0 | 0 | Đèn vách sau |
| kh13-da-sua-man | KH13-da-sua | -10,6 | 2,6 | 1,5 | 2,4 | #7FB4FF | 0,5 | 0 | 0 |  | 0 | 0 | Màn bơm |
| kh13-da-sua-den-tay | KH13-da-sua | -14,3 | 4,0 | 1,4 | 2,2 | #FFB26A | 0,5 | 0 | 0 |  | 0 | 0 | Đèn vách tây |
| c1-cua-hong | C1 | -0,0 | 6,4 | 0,3 | 6,6 | #9DA8FF | 1,45 | 0,85 | 0 |  | 0 | 0 | Nguồn chính: ánh lam hắt qua cửa hỏng |
| c1-cuu-ho | C1 | 8,5 | 8,4 | 2,3 | 3,0 | #FF9E4A | 0,75 | 0 | 0 | Spin | 2,4 | 0,6 | Đèn cứu hộ |
| c1-tram-kiem | C1 | 4,0 | 11,5 | 1,0 | 2,6 | #7FB4FF | 0,5 | 0 | 0 |  | 0 | 0 | Trạm kiểm đồ |
| c1-cong | C1 | 7,3 | 7,2 | 0,8 | 2,4 | #A9D4FF | 0,45 | 0 | 0 |  | 0 | 0 | Vòng cổng sang C2 |
| c1-bang-van | C1 | 7,8 | 2,8 | 1,2 | 2,2 | #7FB4FF | 0,4 | 0 | 0 |  | 0 | 0 | Bảng van |
| c2-den-khan | C2 | 13,8 | 11,8 | 2,0 | 7,0 | #FF9E4A | 1,5 | 0,85 | 0,3 | Broken | 3,1 | 0,3 | Nguồn chính: đèn khẩn |
| c2-may-tay | C2 | 7,4 | 10,3 | 1,0 | 2,8 | #A9D4FF | 0,5 | 0 | 0 |  | 0 | 0 | Dãy máy cửa C1 |
| c2-ban-dieu-phoi | C2 | 26,5 | 12,2 | 1,2 | 3,2 | #7FB4FF | 0,6 | 0 | 0 |  | 0 | 0 | Bảng máy cạnh lối sang D1 |
| c2-san-kinh | C2 | 21,4 | 1,9 | 0 | 3,0 | #7FB4FF | 0,35 | 0 | 0 |  | 0 | 0 | Sàn kính và băng |
| c2-vach-nam | C2 | 33,0 | 0,1 | 0,4 | 3,0 | #7FB4FF | 0,35 | 0 | 0 |  | 0 | 0 | Dải máy vách nam |
| c3-be-buong | C3 | 18,1 | 15,2 | 0,4 | 5,6 | #CFE2FF | 1,35 | 0,8 | 0 |  | 0 | 0 | Nguồn chính: bệ hai buồng |
| c3-khe-c4 | C3 | 24,1 | 16,9 | 0,8 | 3,4 | #46C8B4 | 0,6 | 0 | 0 | Breathe | 5 | 0,25 | Ánh xanh ngọc lọt khe C4 |
| c3-may-tay | C3 | 13,7 | 23,6 | 1,0 | 3,0 | #7FB4FF | 0,5 | 0 | 0 |  | 0 | 0 | Dãy ống và màn vách bắc |
| c3-san-kinh | C3 | 16,8 | 18,9 | 0 | 3,0 | #7FB4FF | 0,3 | 0 | 0 |  | 0 | 0 | Dải sàn kính |
| c3-ban | C3 | 9,5 | 16,6 | 0,7 | 2,0 | #7FB4FF | 0,35 | 0 | 0 |  | 0 | 0 | Bàn trực |
| c5-buong-linh | C5 | 35,8 | 18,8 | 0,4 | 5,0 | #BFE3FF | 1,4 | 0,8 | 0 |  | 0 | 0 | Nguồn chính: buồng của Linh |
| c5-bang | C5 | 30,5 | 22,0 | 0,6 | 4,2 | #8CCBFF | 0,8 | 0 | 0 |  | 0 | 0 | Vách băng |
| c5-buong-2 | C5 | 29,8 | 20,6 | 0,3 | 2,4 | #A9D4FF | 0,45 | 0 | 0 |  | 0 | 0 | Buồng thứ hai |
| c5-khe-c4 | C5 | 23,5 | 19,8 | 0,8 | 3,0 | #46C8B4 | 0,55 | 0 | 0 | Breathe | 5 | 0,25 | Ánh xanh ngọc lọt khe C4 |
| c5-tu-dong | C5 | 36,7 | 13,0 | 0,6 | 2,2 | #7FB4FF | 0,35 | 0 | 0 |  | 0 | 0 | Dải hút hơi |
| c7-holo | C7 | 59,6 | 6,5 | 0,9 | 5,4 | #7CC4FF | 1,4 | 0,55 | 0 | Breathe | 6 | 0,08 | Nguồn chính: cột holo |
| c7-ban-lai | C7 | 63,9 | 12,8 | 1,0 | 3,2 | #7FB4FF | 0,6 | 0 | 0 |  | 0 | 0 | Dãy bàn lái |
| c7-tu-truc | C7 | 64,0 | 6,0 | 1,0 | 3,0 | #FFB26A | 0,4 | 0 | 0 |  | 0 | 0 | Dãy tủ trực |
| c7-vong | C7 | 58,9 | 13,7 | 0 | 2,6 | #A9D4FF | 0,35 | 0 | 0 |  | 0 | 0 | Vòng sàn |
| c7-be | C7 | 59,8 | 18,7 | 0,6 | 2,4 | #7FB4FF | 0,4 | 0 | 0 |  | 0 | 0 | Bệ phía bắc |
| vg1-den | VG1 | 71,1 | 50,7 | 0 | 6,2 | #FFB47A | 1,4 | 0 | 0 |  | 0 | 0 | Nguồn chính: đèn cam trong vệt thủng mạn tàu |
| vg1-may | VG1 | 75,9 | 54,3 | 0,5 | 3,6 | #FFB47A | 1,05 | 0 | 0 |  | 0 | 0 | Cụm máy lộ |
| vg1-man | VG1 | 72,0 | 61,0 | 0,5 | 3,0 | #FFB47A | 1,05 | 0 | 0 |  | 0 | 0 | Tủ máy phía tây |
| vg2-cao-1 | VG2 | 166,0 | 52,0 | 0 | 6 | #FFC673 | 1,5 | 0 | 0 |  | 0 | 0 | Nguồn chính: vệt cào, đoạn giữa |
| vg2-cao-2 | VG2 | 161,3 | 53,8 | 0 | 3,8 | #FFC673 | 1,3 | 0 | 0 |  | 0 | 0 | Vệt cào, đoạn tây |
| vg2-cao-3 | VG2 | 171,0 | 50,2 | 0 | 3,8 | #FFC673 | 1,3 | 0 | 0 |  | 0 | 0 | Vệt cào, đoạn đông |
| vg3-nha-tren | VG3 | 235,1 | 112,5 | 0 | 6 | #FFEBD2 | 1,55 | 0 | 0 |  | 0 | 0 | Nguồn chính: tầng phòng ở |
| vg3-bep | VG3 | 231,9 | 110,6 | 0 | 3,4 | #FFEBD2 | 1,2 | 0 | 0 |  | 0 | 0 | Tầng bếp |
| vg3-ban-an | VG3 | 236,5 | 107,8 | 0 | 3,4 | #FFEBD2 | 1,2 | 0 | 0 |  | 0 | 0 | Dãy bàn |
| vg3-may-chu | VG3 | 230,6 | 107,6 | 0 | 2,8 | #FFEBD2 | 1,2 | 0 | 0 |  | 0 | 0 | Tầng máy |
| vg4-cot-1 | VG4 | 196,0 | -30,8 | 0 | 5,4 | #6CDCCD | 1,75 | 0 | 0 | Breathe | 3 | 0,3 | Nguồn chính: cột tín hiệu giữa đường ray |
| vg4-cot-2 | VG4 | 197,7 | -34,5 | 0 | 3,2 | #6CDCCD | 1,55 | 0 | 0 | Breathe | 3 | 0,3 | Cột tín hiệu phía đông |
| vg4-cot-3 | VG4 | 191,1 | -31,2 | 0 | 3,2 | #6CDCCD | 1,55 | 0 | 0 | Breathe | 3 | 0,3 | Cột tín hiệu phía nam |
| vg4-cot-4 | VG4 | 187,4 | -28,1 | 0 | 3,0 | #6CDCCD | 1,55 | 0 | 0 | Breathe | 3 | 0,3 | Cột tín hiệu phía tây |
| vg5-long-ho | VG5 | 339,4 | 14,3 | 0 | 10 | #94ACD0 | 1,8 | 0 | 0 | Breathe | 9 | 0,2 | Nguồn chính: ánh từ lòng hố |
| vg5-mep | VG5 | 326,3 | 15,8 | 0 | 3,6 | #94ACD0 | 1,0 | 0 | 0 |  | 0 | 0 | Mép hố |
| vg6-o-bang | VG6 | 367,3 | 145,4 | 0 | 6,6 | #9CD8FF | 1,6 | 0 | 0 |  | 0 | 0 | Nguồn chính: ổ băng |
| vg6-bang-bac | VG6 | 372,9 | 152,3 | 0 | 3,6 | #9CD8FF | 1,3 | 0 | 0 |  | 0 | 0 | Băng trên vách đá |
| vg6-tinh-the | VG6 | 375,0 | 145,3 | 0 | 3,0 | #9CD8FF | 1,3 | 0 | 0 |  | 0 | 0 | Tinh thể |
| vg7-led | VG7 | 467,8 | 18,9 | 0 | 6,4 | #EAF1FF | 1,62 | 0 | 0 | Broken | 3,1 | 0,3 | Nguồn chính: một đoạn LED còn chạy |
| vg7-chao | VG7 | 471,9 | 19,3 | 0 | 2,6 | #EAF1FF | 1,0 | 0 | 0 |  | 0 | 0 | Chảo thu |
| vg8-may-lanh | VG8 | 383,4 | -41,5 | 0 | 7 | #6A98FF | 1,7 | 0 | 0 | Breathe | 7 | 0,15 | Nguồn chính: máy lạnh |
| vg8-cot-bang | VG8 | 387,2 | -48,3 | 0 | 4,0 | #6A98FF | 1,4 | 0 | 0 |  | 0 | 0 | Cột băng |
| vg8-re-cap | VG8 | 379,5 | -50,4 | 0 | 3,4 | #6A98FF | 1,4 | 0 | 0 |  | 0 | 0 | Rễ cáp |
