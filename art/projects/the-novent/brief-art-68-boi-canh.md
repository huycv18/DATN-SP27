# ART-68: bối cảnh cho map và phòng, mẫu 30.1

Art Lead viết 2026-12-25. Ưu tiên cao nhất của Lead. Đề bài gốc: `projects/game-moi/briefs/dot30-boi-canh.md`, đọc hết trước. Lời Lead: "Map chưa có bối cảnh và chưa có các chi tiết bối cảnh. Các phòng cũng trống và chả có bối cảnh gì hết", "Đưa Map vào PhotoCraft rồi dựng ấy". File này chỉ ghi phần Art thêm.

**Tối đa hai phiên.** `art-bai-vo` ngoài không gian, `art-viet` trong phòng. ART-67 tạm dừng.

## Luật đứng trên hết: cảnh kín, không góc trống

Lead 2026-12-25: "thôi đừng gen ảnh như này nữa, ý tôi là khi mình di chuyển nhân vật trong màn game, ví dụ là trong trạm, thì ko thể có những khoảng trống như này ở góc được, nó nên là một scene game ấy". Đề bài gốc, mục "Mỗi khung hình là một cảnh kín, không có góc trống".

- Người đi tới đâu trong vùng đi được thì khung hình cũng phải kín hình. Khổ vẽ là vùng đi được cộng một màn hình (20,2 x 11,4 u).
- C1, C2: ngoài vách là khoang kỹ thuật của Cinder: vách cắt dày, ống, cáp, giàn, nóc phòng bên sập, vỏ rách nhìn ra xác tàu. Tối hơn trong phòng hai bậc.
- Bến Ember: góc trên trái là vỏ trạm và giàn ăng ten, góc dưới phải là mạn Cradle và giàn đỡ bến. Không nền xanh trơn.
- Trạm Ember: giữa các phòng và quanh rìa là vỏ, ống, giàn, tấm pin.
- Có lớp tiền cảnh tối ở mép dưới và hai góc, thuộc nhóm `L0 Tiền cảnh`.
- GPT ra 1672 x 941, cảnh lớn vẽ nhiều ô chồng mép 15% rồi ghép.
- **Không gửi Lead khối xám nữa.** Khối là đồ nội bộ. Hình trình Lead là cảnh đã vẽ kín 1920 x 1080.

## Bước 0: bản khối xám, duyệt trước khi vẽ nét

Lead 2026-12-25, sau khung bến Ember bản đầu: "Các đồ vẫn ít, lặt nhặt và thiếu tính liên kết với nhau quá". Từ giờ mỗi nơi nộp bản khối xám trước, đúng camera, có người mẫu, có đủ cụm và đường nối. Bến Ember nộp hai phương án. Luật ở đề bài gốc, mục "Dựng theo cụm máy nối nhau, không rải đồ lẻ": cụm rộng 3 đến 6 u chung khung, hai cụm cạnh nhau nối bằng ít nhất hai thứ thật, cụm lấp ít nhất 60% chu vi, giữa để trống, không món nào đứng một mình. Khung bến Ember bản đầu chỉ giữ ánh sáng, nền Cradle, góc nhìn, cách vẽ.

## Bước 1: tranh khung, GDM duyệt rồi mới tách món

| Tranh | Phiên | Cỡ | Nền để vẽ lên |
|---|---|---|---|
| Mooring Basin quanh cửa khí | `art-bai-vo` | 1920 x 1080, camera 5,7, tức 94,7 px mỗi u | Bến Ember đúng chỗ trong `map.md`, sàn và trụ cửa khí hình đang dùng |
| Wrecker's Reach (khu Giữa) và South Hook (khu Xa) | `art-bai-vo`, ngay sau Mooring Basin | như trên | Ba khung cạnh nhau phải thấy gần tới xa: càng xa càng tối, càng dày bụi. Mã màu ở đề bài gốc |
| C1 cùng đầu C2 | `art-viet` | như trên | Hình phòng `anh/tam-concept/D/PH-C1_nen.webp`, `PH-C2_nen.webp` |
| Trung tâm và Xưởng của Ember, bản hỏng và đã sửa | `art-viet`, sau C1 | 1920 x 1080, 95 px mỗi u, camera 5,7 trượt nhẹ theo người | `anh/ui/tranh/tram-hong.webp`, `tram-da-sua.webp` |

- Việt cao 1 u đứng trong mọi tranh, hình xiên `map-ngoai/gen/nguoi-xien-v2.png` (ngoài trời), `nguoi_tram` (trong Ember).
- Góc nhìn, sàn, vách, vật cản, vật nhặt và máy có chức năng giữ nguyên vị trí. Chỉ thêm đồ.
- **Tiêu chí số một cho phòng**, Lead 2026-12-25: "Bố cảnh là khi đi vào căn phòng là biết được chức năng căn phòng đó là gì". Mỗi phòng một vật chính to nhất, sáng nhất, thấy ngay từ cửa, quanh nó là đồ đi kèm đúng việc đó. Bảng vật chính từng phòng ở đề bài gốc, mục "Nhìn vào phòng là biết phòng để làm gì". Đồ không liên quan tới việc của phòng thì bỏ. Kể chuyện đứng sau tiêu chí này.
- **Chọn món theo câu chuyện của nơi đó** ở bảng "Mỗi nơi một câu chuyện", không rải đồ chung chung. Mỗi khung: một hình lớn, ba vật vừa, tám chi tiết nhỏ trở lên, dồn thành cụm, có chỗ nghỉ mắt.
- GPT vẽ lên bản khối đã duyệt, cách làm và mức lượt ở `art/production/cach-lam-voi-gpt.md` (Lead 2026-12-25). Ảnh mẫu đưa vào chỉ lấy hình đã duyệt trong `art/C/16-concept-art-v2/`. Prompt không ghi tên game, tên người, tên họa sĩ. Sinh ra lệch nét hoặc lệch góc thì chỉ lấy từng món rồi ghép bằng code lên nền thật.
- Station Ember: tranh gốc 83 px mỗi u, game phóng lên 95. Món mới và phần sàn vẽ thêm làm ở 166 px mỗi u trở lên để phóng không mờ. Khung gửi duyệt cắt đúng 95 px mỗi u (GDM 2026-12-25).
- **Lớp công nghệ bắt buộc**, Lead 2026-12-25: "Bối cảnh không gian đang thiếu đi nhiều yếu tố công nghệ vũ trụ quá". Mỗi phòng ít nhất ba màn hình, hai cụm máy, dải LED nửa chu vi, 12 đèn báo, cáp nối máy. Không gỗ, không thùng phuy. Màn hình, đèn, holo ở lớp Ánh sáng riêng. Bảng máy từng phòng ở đề bài gốc.
- Vẽ món theo cách tách được: mỗi món trọn vẹn, không dính món khác.

## Tự kiểm trước khi gửi

1. Thu về 480 px, chuyển xám: người thấy trước, vật nhặt thứ hai, bối cảnh sau cùng.
2. Đặt cạnh ba hòm SLV-104, 111, 112: không món nào nhìn nhầm thành hòm nhặt được.
3. Không món nào nằm trên đường bay, đường kéo buồng, lối cửa, trước đồ dùng cần bấm E. Món có va chạm chỉ đứng sát vách.
4. Không vách nào trơn quá 2 u. Che tên phòng, nhìn 2 giây gọi được phòng để làm gì.
5. Đặt cạnh tranh đã duyệt cùng nơi: cùng nét, cùng màu.

Gửi Art Lead: tranh khung, bản xám 480 px, và danh sách món kèm cỡ theo u, lớp (`Sàn`, `L1 Đồ`, `L0`, `L2`, `L3`, `L4`, `Ánh sáng`), có va chạm không, món nào dùng lại được ở nơi khác.

## Bước 2: tách món, sau khi duyệt

- Cách làm như `do_vat.py` và chuẩn hòm SLV-111: đường viền kín, vẽ trọn, màu phẳng, bóng và sáng riêng. Món nhỏ gom nhiều món một file.
- Mỗi nơi một file cảnh `.pcraft` đúng nhóm lớp ở mục "Dựng trong PhotoCraft" của đề bài, 108 px mỗi u. File khởi đầu của Tech Lead ở `file-craft/PhotoCraft/canh/`, luật ở `projects/game-moi/ban-giao/art/file-canh.md`. Bóng đổ của món là lớp riêng đi theo món, không vẽ liền vào sàn.
- Bảng món `DEC-###` do gd-world viết ở `ban-giao/art/boi-canh-tung-noi.md`. Chưa có thì đặt mã tạm, đổi sau.
- Trong Station Ember, đồ thêm vào phải chừa mặt nạ sàn `tram-san-*.png`. Món che người thì thêm mảnh vào `tram-che.json` bằng `tram_di.py`.

Lời Lead 2026-12-23 vẫn giữ cho vật cản: gọn, ít đổ nát. Phần giàu lên là đồ quanh nó.

Máy thiếu bộ nhớ: mỗi phiên một tiến trình Python. Không commit, không mở trình duyệt.

## Trạm Ember ở 55 px mỗi u (GDM duyệt 2026-12-25)

- Buồng ngủ đông vẽ lại nhỏ 2/3: dài 1,4 đến 1,5 u, rộng 0,65 u, cùng cỡ với buồng ở Cinder. Quầy Shop, bàn máy liên lạc, bệ thùng Kho, băng ghế Cửa khí cũng vẽ thấp lại theo bảng cuối mục 3.3 của `boi-canh-tung-noi.md`. Số trong bảng là đo mắt, đo lại trên tranh trước khi vẽ.
- Bàn và tủ trong Xưởng giữ cỡ đang có trong tranh.
- Làm cùng lúc vẽ lại từng phòng, không thành đợt riêng. Chỗ trống ra dành cho cụm máy và lối đi.
- Mặt nạ sàn, lớp che phải tính lại theo 55 px bằng `tram_di.py`.

## Bố cục đã duyệt

Bến Ember phương án 2, C1, C2 (thêm ray, máng cáp, LED, tấm vá, băng loang trên sàn). GDM duyệt 2026-12-25. Lead chốt bến Ember phương án 2 cùng ngày, chưa nói về C1, C2. GPT vẽ nét lên khối, mẫu không khí ở `art/C/20-boi-canh/anh-map/`.

## Chỉn chu rồi mới trình (Lead 2026-12-25)

Lead xem hai ô đầu của bến Ember: "ảnh được đó chứ cứ vẽ cho chỉnh chu đi rồi báo tôi". Không gửi Lead bản dở, ô lẻ hay câu hỏi giữa chừng. Mọi cảnh phải qua đủ:

1. Các ô liền mạch, không lộ mối ghép, nét và độ sáng đều nhau.
2. Máy nối nhau đúng, không chi tiết vô nghĩa do máy sinh ra, không ô nào còn khối xám.
3. Kín khung ở mọi vị trí camera, có tiền cảnh.
4. Thu 480 px chuyển xám, người và vật nhặt vẫn nổi trước cảnh.

Thứ tự: bến Ember, C1, C2, rồi Trung tâm và Xưởng. Bến xong thì gửi GDM soi và chuyển Tech Lead đưa vào Demo.

## File đặt vị trí cho vùng ngoài trời (Tech Lead 2026-12-25)

Làm sau bến Ember, thứ tự VG3 Wrecker's Reach, VG8 South Hook, rồi các vùng khác, hẻm, cụm mốc. File ở `file-craft/PhotoCraft/canh/`: VG1 đến VG8, HM1 đến HM4, sáu LM-. Cách dùng: mục "Vùng, hẻm, cụm mốc" của `projects/game-moi/ban-giao/art/file-canh.md`.

- Món vẽ thật ở `canh/mon/<mã>.pcraft`, 108 px mỗi u, mỗi file một món. Trong file vùng thả hình thu nhỏ, tên lớp bắt đầu bằng mã đó.
- Đặt trong ranh màu của đúng lớp: vàng L2, cam L3, hồng L4. Ngoài ranh thì người chơi không thấy.
- Độ sáng của món chọn theo nền trong file vùng: gần trạm chàm sáng, khu Xa gần đen.
- Đuôi tên (chạy), (quay) và bóng đi cùng món: chờ Tech Lead báo xong mới dùng.

## Đặt tên lớp động và bóng (Tech Lead 2026-12-25)

Bảng đầy đủ ở `projects/game-moi/ban-giao/art/file-canh.md`. Thay dòng "chờ Tech Lead báo xong" ở mục trên.

- `Đèn (chớp 3)`: 3 giây một lần. Nhóm `Màn sơ đồ (chạy 2)`: lớp con hiện lần lượt từ dưới lên trong 2 giây, lớp con tên bắt đầu bằng `Nền` luôn hiện.
- `Quạt (quay 6)` quay hướng về người xem, `Quạt sàn (quay nằm 6)` cho hình nằm trên sàn. Trụ đỡ là món khác.
- Lớp `Bóng sàn` trong nhóm của món: màu tối, độ đục thấp, không dùng chế độ hòa trộn.
- Mỗi khung hình chỉ sáu chỗ gần giữa màn nhất được động, nên chọn chỗ nói lên công dụng của cụm. Chu kỳ từ 1 giây trở lên.
- Món trong `canh/mon/` chỉ nhận hình tĩnh, món động đặt thẳng trong file vùng.
- Trạm Ember nhìn từ ngoài: x từ -40 đến -6, y từ 14 đến 47, cao 3,2 u, cửa khí ở (0; 36).

## Dây chuyền ba phiên (2026-12-25, Lead muốn nhanh hơn)

| Phiên | Việc | Thứ tự |
|---|---|---|
| art-bai-vo | Vẽ ngoài không gian | Xong bến Ember, rồi Wrecker's Reach, South Hook, Cinder Bay, Long Channel, North Spur, East Point, The Great Hollow |
| art-viet | Vẽ phòng | C1, C2, Trung tâm, Xưởng, C3, C5, C6, C7, các phòng Ember còn lại |
| art-trang-bi | Tách lớp, dựng `.pcraft` cho hai phiên kia. Vũ khí khi rảnh | C1 trước |

- Art Lead soi đạt thì tách lớp và chuyển Tech Lead luôn. Không chờ GDM.
- Ngoài vách mọi phòng Cinder dùng chung một bộ vỏ, ống, giàn, lấy từ tranh C1.
- Mỗi vùng ngoài không gian: hai đến ba tấm nền lớn và một cụm đinh, còn lại ghép từ kho món `canh/mon/`. Không làm khối xám, dùng file vùng làm hình dẫn.
- Tiền cảnh không được là mảng đặc một màu, nhìn thành góc trống. Tranh đã kín hình thì khỏi thêm.

## Dồn sang ngoài không gian (Lead 2026-12-25, thay mục Dây chuyền ba phiên)

Lead: "Phần bối cảnh còn phải làm cả phần bên ngoài không gian nữa đấy ko phải mỗi cái phòng đâu nhé".

| Phiên | Việc | Hàng đợi |
|---|---|---|
| art-bai-vo | VG1 ngoài bến, VG3, VG5, VG6 | `LUOT=2` |
| art-trang-bi | Tách nốt C1, song song VG2, VG4, VG8, VG7 | `LUOT=2` |
| art-viet | C2, C3, C5, C6, C7, rồi phòng Ember | `LUOT=1` |

- Phiên nào vẽ phiên đó tách lớp.
- Mỗi vùng ba tranh: một nền lớn L3 theo dòng "Hình lớn", rộng hơn khung hình để ghép và trôi chậm. Hai cụm CUM ở L2 theo mục 4.3, tách nền trong, để ở `canh/mon/`. Hướng nhận ra theo từng vùng trong `boi-canh-tung-noi.md`.
- Chuẩn nét và độ chi tiết: bến Ember `art/C/20-boi-canh/canh-ben/`. Vẽ sáng ở mức gốc, game tự nhuộm tối theo khoảng cách.
- Hẻm và ngách dùng lại món của hai vùng hai đầu.
- Soi: khung 5,7 ở ba điểm bất kỳ trong vùng, không góc trống, trừ lòng hố của The Great Hollow. Che tên vùng vẫn nhận ra vùng.
- VG1, VG2 gửi Art Lead soi và báo GDM kèm khung hình thật. Sáu vùng sau Art Lead tự duyệt.
- Xong vùng nào giao vùng đó, kèm bảng tọa độ đặt hình L3, L2: `projects/game-moi/ban-giao/art/dat-hinh-ngoai-troi.md`.

## Art tự ghép vùng ngoài trời vào game (Lead muốn tăng tốc, GDM 2026-12-25)

Không chờ Tech Lead. Cách đặt món: `projects/game-moi/ban-giao/art/file-canh.md`, mục "Vùng, hẻm, cụm mốc". Lưu file vùng rồi chạy `node tools/canh/xuat.mjs VGx`.

| Phiên | Ghép | Vẽ nốt chạy nền |
|---|---|---|
| art-bai-vo | VG1, rồi VG6 | |
| art-trang-bi | VG2, rồi VG4, VG7 | VG4, VG7, cụm máy lạnh VG8 |
| art-canh-mau | VG3, rồi VG5, VG8 | |

Mỗi vùng trước khi báo:

1. Giữ khóa ở mục 3, đứng ở `projects/game-moi`, chạy `node tools/canh/kiem-vung.mjs VGx` (vừa xuất xong thì thêm `--khong-xuat`). Lệnh tự xuất, quét chỗ trống, đo ms, cân dung lượng, in ĐẠT hoặc RỚT và lưu ba khung 1920 x 1080. Tự soi thêm viền xanh lá sót.
2. Dưới khoảng 1,2 MB sau nén. Trần cả game 40 MB. Món lặp dùng chung, lớp L3 giảm cỡ vì lớp này mờ sương.
3. **Xuất và commit phải giữ khóa,** vì ba phiên cùng ghi `anh/bang-anh.json`: `mkdir C:/Users/Public/gpt-hang-doi/khoa-xuat` được thì mới xuất, commit xong thì `rmdir`. Không được thì chờ, đừng xóa khóa của phiên khác. Quá 10 phút thì hỏi Art Lead.
4. Chỉ commit hình xuất và khai báo của đúng vùng đó, không push. Không sửa `greybox-web/src/` hay `tools/`. Cần luật code mới thì bỏ qua hiệu ứng đó, ghi lại, đi tiếp.
5. Nhắn Tech Lead một dòng "VGx sẵn sàng đăng", nhắn Art Lead kèm đường dẫn ba khung. Mỗi vùng một tin. Art Lead soi rồi báo GDM.

6. Mỗi vùng, món lớn chỉ dùng một lần. Lần hai thì lật, cắt đôi hoặc giấu một phần sau tấm vỏ.
7. Chừa chỗ quanh vật cản cố định, quặng và phế liệu, đừng để chúng đè lên cụm.

8. Bốn chỗ hở nhất map (Tech Lead quét, seed 267): (172; 160) hở 19% khung, (109; -8) 18%, (130; -71) 8%, (361; -71) 7%. Chỗ nào nằm trong vùng của mình thì đặt hình lớn vào đó trước.

9. Soi và trình bằng ảnh thật của `kiem-vung.mjs`, không bằng khung dựng thử. Trong game hình khác hẳn khung dựng.
10. Thứ tự loạt GPT sáng 25/12 (mở lại 9:18): ba tờ thân tàu và đá, hai lát cắt VG3 sửa mép, vg7-nen-da, chín cụm giữa phòng Cinder, rồi các phòng Ember còn thiếu, tinh vân.

Máy còn khoảng 2,4 GB RAM trống: mỗi phiên một tiến trình Python, không giữ tranh lớn trong bộ nhớ.

## Mỗi lúc một phiên (Lead 2026-12-25, thay các mục chia phiên ở trên)

Lead: "giờ thì bước vào giai đoạn làm việc bình thường để tránh việc tiêu thụ quá nhiều ram". Chỉ `art-bai-vo` chạy, các phiên khác nghỉ. GPT tối đa hai lượt cùng lúc, `chay.sh` đã đặt sẵn. Lệnh nặng chạy từng cái một.

Thứ tự: (1) thân tàu và đá ở mặt bay, (2) VG1, VG2, VG3 đẹp trong game thật, (3) C3, C2, (4) Trung tâm, Xưởng, (5) VG4 đến VG8, (6) C5, C6, C7, các phòng Ember còn lại, (7) tinh vân, hẻm, ngách, (8) vũ khí ART-69, hình UI ART-70.

Loạt GPT sáng 25/12 chỉ ba tờ thân tàu và đá, xong mới tới C3, C2.

Việc dở các phiên khác để lại:

**art-viet, phòng** (đường dẫn tính từ `art/C/20-boi-canh/`, 03:20 ngày 25/12):

- **Trung tâm, Xưởng:** đã tách lớp vào `canh/HUB-da-sua.pcraft`, `KH05-da-sua.pcraft`. Còn chạy `xuat.mjs` từng mã rồi nhắn Tech Lead. Dựng lại bằng `tach_phong.py`, `kiem-vung.mjs` chưa nhận hai mã này.
- **Ember còn lại:** KH01 đến KH04, KH06, KH07, KH13 có tranh `<mã>-kin.png`, chưa tách lớp. KH01 thiếu cánh cửa, KH07 còn hai mẩu thừa che tạm.
- **Cinder:** C1 xong. C2, C3, C5, C6, C7 có tranh bản đầu trên máy (chưa commit vì sẽ sửa), hình dẫn bản dày dựng bằng `cinder2.py`. Chưa viết bước ghép ô sàn: chỉ lấy sàn và vách sập, giữ máy sát vách.
- **Loạt GPT soạn sẵn trong `gpt/`:** `loat-cinder-a.tsv` 10 lượt, ghép xong mới chạy `loat-cinder-b.tsv` 4 lượt. Riêng C3: dòng 1, 2 của a, rồi dòng 1 của b. `loat-ember-9.tsv` 9 lượt (nóc mới `noc-02`, sửa KH01, KH07, sáu bản lúc hỏng), chạy `LUOT=1`.
- **Điều phải giữ khi làm Cinder:** chín cụm giữa phòng CUM-99 đến 107 (`boi-canh-tung-noi.md` 3.2, 6) vẽ rời, chân đúng khung va chạm. CUM-106 không ghi Solace, CUM-103 không người, không máu. Đặt sẵn buồng ngủ đông khi soi. Sàn dày chi tiết phẳng, có lớp trên đầu mờ được. C4 là kim loại đổ, không phải bê tông. C2 không dải trơn quá 5 u. Vạch dẫn C5 đi theo x = 31,5 rồi rẽ đông ở y = 17,6. C6 chỉ có sàn phẳng, để tối.

**art-trang-bi, vùng ngoài trời và vũ khí** (đường dẫn tính từ `art/C/20-boi-canh/`, 03:45 ngày 25/12):

- **C1:** xong, trong git (a3c70ad, 6f7ed24), dựng lại bằng `tach_c1.py`, bản dự phòng `file-craft/PhotoCraft/canh-khoi/C1-tach.pcraft`.
- **VG2:** đã vào game (d6c090f). Còn một bản vá chưa xuất: một tấm nền lộ điểm chụm vệt cào sai chỗ gần (160; 12), đã sửa trong `dat_vg2.py`. Chạy `python -B -X utf8 dua_vao_game.py VG2` (tự chờ khóa, ghép, kiểm, commit, trả khóa). Kiểm báo hở nhiều ở (94; 30) có thể do ảnh chưa nạp xong lúc quét, đo lại khi máy rảnh.
- **VG4:** đã vào game (d6c090f), 0,64 MB, hở 1 trong 122 khung ở (222; -103). Bảng đặt `dat_vg4.py`. Khung thật ở `vung/khung-that/VG4-1..3.jpg`, chưa ai duyệt.
- **VG7:** thiếu đúng một tranh `vg7-nen-da`, loạt sẵn `gpt/vung/loat-vg7-nen-da.tsv`. Có tranh thì chạy `cat_xanh.py vung/vg7-nen-da.png`, `dat_vg7.py`, rồi `dua_vao_game.py VG7`. Bảng đặt chưa thử lần nào.
- **VG8:** đủ tranh, cụm máy lạnh đã vào kho `canh/mon/vg8-cum-dinh.pcraft`. art-canh-mau ghép.
- **Vũ khí ART-69:** khối tám dáng hai tay, kim rời, điểm cầm và prompt đã xong, xem `art/C/20-vu-khi/khoi-hai-tay.png` và `ghi-chu.md` cùng thư mục. Chưa vẽ tranh nào, cần 2 đến 4 lượt GPT. Lead chưa duyệt khối.

**art-canh-mau, VG3, VG5, VG8** (đường dẫn tính từ `art/C/20-boi-canh/`, 25/12). Cả ba đã vào game trước khi có lệnh dừng, art-bai-vo nhận tiếp. Bảng đặt là `dat-vung-358.json`, sửa trong `dat_358.py` rồi chạy `dat_358.py VGx` và `dat_358.py ghep VGx` (giữ khóa trước). Khung thật ở `that/`.

- **VG3** (8f4953c): sáu cụm đọc rõ. Còn phải chỉnh: dời tấm nền L2 sát ranh VG6 (thấy khi đứng ở (357; 107)), thay hai lát cắt khi có bản sửa mép răng tem, thả lớp xa `vung/cat/xa-cradle.png`. Hai chỗ (172; 160), (271; 85) chưa soi bằng khung thật.
- **VG5** (568db0b): lòng hố để trống, hai cụm mép rách, hai bờ đá. Còn phải chỉnh: dời tấm nền L2 sát ranh VG6 (thấy khi đứng ở (415; 129) và (357; 107)), chưa có lớp xa. Đá xa game tự rải hiện thành khối xanh ở (372; 10), Tech Lead đã nhận tin.
- **VG8** (52dfc13): máy lạnh ở (376; -32), hai búi rễ cáp, hai cụm cột băng. Còn phải chỉnh: hình VG4, VG5 trôi lấn vào vùng, chưa có lớp xa. Cả ba vùng rải tấm nền ở L2, khác luật mới của gd-world (tối đa một cụm L2 mỗi khung, dài không quá 9 u), cần Art Lead chốt giữ hay bỏ.

## Art Lead chốt lúc 04:00 ngày 25/12

- Tấm nền ở L2: giữ tới khi game bỏ nhòe và sương xám ở L3. Lúc đó dời nền về L3, L2 chỉ còn một cụm mỗi khung theo luật gd-world.
- Dung lượng: VG3, VG5 được tới 1,7 MB, vì trần cả game đã là 40 MB và hình dùng chung với vùng khác.
- Tới 9:20, việc không cần GPT: đưa Trung tâm, Xưởng vào Demo, rồi tách lớp KH01, KH02, KH03, KH04, KH06, KH07, KH13 từng phòng một.
- 9:20: thân tàu và đá (ba tờ), rồi `loat-cinder-a.tsv`.
- Cửa Cinder nhìn từ ngoài (VG2-3) còn hình cũ, vẽ cùng loạt Cinder.

## Bản hỏng của trạm Ember đứng đầu hàng (GDM 2026-12-25, thay thứ tự ở trên)

Người chơi mới thấy trạm hỏng suốt 30 phút đầu, mà tranh đẹp đều là bản đã sửa.

1. Trung tâm hỏng, rồi Xưởng hỏng, dựng từ bản đã sửa, không cần GPT: tắt đèn, màn tắt hoặc nhiễu, bàn holo tối và nứt, sàn bật tấm, dây thõng, vụn dồn góc, băng ở góc, vài đèn khẩn hổ phách. Phần ngoài vách giữ nguyên.
2. Khoang neo, Khoang liên lạc, Cảng, Động cơ theo cùng cách.
3. 9:20: vẽ lại chỗ tắt đèn chưa ra đồ hỏng (sáu bản hỏng trong `gpt/loat-ember-9.tsv`), rồi thân tàu và đá, rồi C3, C2.

- Tắt đèn mà vẫn phải biết phòng để làm gì: máy chính của phòng còn một nguồn sáng yếu chiếu vào, bóng dáng đọc được ở 480 px xám.
- Người và vật bấm được phải sáng hơn nền. Không tối tới mức thành mảng đen.
- Bản hỏng và bản đã sửa chung mốc, chung vị trí máy, để lúc sửa xong chỉ đổi lớp.

**Sau bản hỏng: nóc phòng Ember có dấu hiệu riêng (GDM 2026-12-25).** Nóc đang chung một kiểu hộp rải đều nên lặp dễ thấy. Mỗi nóc một vật lớn nói lên phòng bên dưới: ăng ten trên Khoang liên lạc, ống khói trên Xưởng, tời trên Khoang neo, bình Oxy và đèn trên Cửa khí, miệng xả trên Động cơ, cửa thang nâng hàng trên Kho, giàn lạnh trên Phòng ngủ đông. Bớt hộp nhỏ. Làm cùng lượt `noc-02` trong `gpt/loat-ember-9.tsv`, sửa đề bài trước khi chạy. Trong phòng nhỏ camera sẽ kéo gần 4,2, Trung tâm và Cảng giữ 5,7.

**Lấp hẻm và rìa map (GDM 2026-12-25), làm sau các phòng hỏng, không cần GPT.** Đo lại không tính bụi và sao: 40% khung ngoài trời còn ít nhất một ô trời trống 3 u, 3 trong 248 khung trống quá nửa, đều ở mép dưới map. Ghép nền L3 cho bốn hẻm HM1 đến HM4, rìa dưới map (z quanh 221), quanh (240; 20) và (320; -80). Dùng lại tấm vỏ, bãi xác của hai vùng hai đầu, lật và cắt cho khỏi lặp. Kiểm bằng `node tools/canh/kiem-vung.mjs MAP`. Đích: không khung nào trống quá 15%, trừ lòng The Great Hollow.

**Đặt tên lớp đèn (Tech Lead 2026-12-26, bản 120).** Đèn mang tên món nào thì ẩn cùng món đó. Game so tên sau khi bỏ "Đèn" hoặc "Đèn và màn" và "PH-<phòng>_", ví dụ "Đèn và màn ngang-cua" theo "PH-C1_ngang-cua". Đèn cần sáng cả khi vách ẩn thì đặt tên khác tên vách. Đèn sàn, vách, máy vẫn chung lớp "sang", vách và đồ đứng phải khai chân đúng chỗ vì game so trước sau theo chân.
