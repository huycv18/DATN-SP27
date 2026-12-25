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

## Bước 2: cả game, có kiểu đèn

Lead duyệt bật cho cả game 2026-12-25. Số hiện hành nằm ở hai file CSV đúng cột của `config/chuong-1/`, đủ 31 nơi và 128 đèn, kể cả bốn nơi mẫu. Chép nguyên hai file là đủ:

- `projects/game-moi/ban-giao/art/anh-sang/SceneLight.csv`
- `projects/game-moi/ban-giao/art/anh-sang/LightSource.csv`

Bảng số ở các mục trên là của lượt trình mẫu, chỉ để tra lý do. Đổi số thì sửa `art/C/20-boi-canh/den_noi_so.py` rồi chạy `den_noi.py`. Tech Lead đã chỉnh thẳng trong config thì config là bản đúng.

### Kiểu đèn (cột FlickerKind)

| Khóa | Kiểu trong brief | Số đèn | Dùng ở |
|---|---|---|---|
| Static | Tĩnh | 76 (59%) | Đèn dẫn lối, dải đèn, đèn trần còn tốt |
| Breathe | Thở | 16 | Máy chạy ở phòng đã sửa, buồng ngủ đông, khe C4, băng và máy lạnh |
| Flicker | Lập lòe | 15 | Phòng hỏng, năm phòng Cinder, tầng bếp VG3, đoạn LED VG7 |
| Dying | Le lói | 11 | Dải LED sót ở phòng hỏng, xác tàu và khu Xa |
| Screen | Màn hình | 6 | Màn nhiễu ở phòng hỏng, bảng máy C2, dãy bàn lái C7 |
| Pulse | Nhịp | 4 | Đèn cẩu bến, đèn cứu hộ C1, cột tín hiệu VG4 |

Khóa tiếng Anh là đề xuất. FlickerSeconds và FlickerDepth để trống vì số của từng kiểu nằm ở `LightFlicker.csv`. Mỗi nơi tối đa hai đèn Flicker, script tự kiểm. Đèn có ShadowStrength trên 0 là nguồn chính, ngoài trời là dòng có Note "Nguồn chính": hai loại này không được tắt hẳn. Phao do game tự thêm, nên để kiểu Pulse.

### Đổi so với ba tờ ghép

| Chỗ | Trước | Nay |
|---|---|---|
| Nền các phòng đã sửa, Cửa khí và Kho | 0,62 đến 0,70 | 0,78 đến 0,87 |
| Màu nền phòng đã sửa | #C4B0D6 | #EACBC4, sàn ngả ấm |
| Buồng ngủ đông | Hai bản gần giống nhau | Hỏng 0,46, đèn vách lụi. Đã sửa 0,95, ánh ấm cả phòng. Sàn sáng gấp gần hai lần |
| C2 | Nền 0,46 | 0,51, thêm đèn Flicker yếu ở trạm chia nguồn, bỏ đèn sàn kính để giữ bốn nguồn phụ |

### Việc bên bộ vẽ

| Chỗ | Vì sao |
|---|---|
| C4 không có dòng riêng | C4 là khối sập, không vào được. Ánh xanh ngọc của nó nằm ở hai đèn `c3-khe-c4` và `c5-khe-c4` |
| Vùng ngoài trời cần game chọn nơi theo vùng | `render.mjs` hiện chỉ bật ánh sáng ngoài trời trong 14 u quanh bến. Ảnh ghép đã mượn mã bến để chụp |
| Đèn vùng ngoài trời cần theo lớp sâu | Đèn của vùng gắn vào hình ở lớp L2, L3, còn bộ vẽ đặt đèn ở tầm bay. Camera trôi thì đèn lệch khỏi hình. Số dưới đây chỉ đúng khi tâm khung ở chỗ chụp. Đề xuất thêm cột lớp cho LightSource |
| Mỗi vùng mới có đèn ở một chỗ | Đèn đặt quanh một điểm nhấn của vùng để chốt màu. Rải khắp vùng làm sau khi Lead duyệt màu |
| Vật chứa nguồn chính không đổ bóng của chính nó | Đèn nằm trong máy phân loại ở Cảng và cột holo ở C7, nên khối máy ra mảng tối vuông cạnh. Ba dòng này để ShadowStrength 0,55 cho đúng mức test, ảnh soi chụp lúc còn 0,40, 0,35 và 0,12 |
| Strength trên 1 | Bộ vẽ chuyển phần vượt 1 sang làm cháy sáng, tăng rất nhanh. Ngoài trời giữ dưới 1,8, màu ấm giữ dưới 1,55 vì cao hơn thì ngả đỏ |
| Càng xa trạm càng tối | Game đã tối dần theo khoảng cách, nên Ambient các vùng chỉ giảm nhẹ từ 0,80 xuống 0,72 |

Chỗ tâm khung khi chụp vùng: VG1 73;52, VG2 166;52, VG3 235;111, VG4 192;-31, VG5 333;16, VG6 372;147, VG7 469;20, VG8 383;-47.

Xưởng lúc hỏng lấy đèn khẩn làm nguồn chính vì lò đang tắt. Lò thành nguồn chính khi đã sửa.
