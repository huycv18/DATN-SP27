# Object nền và map cho greybox web (GD-093)

Người viết: gd-world, 2026-12-23. Người nhận: Art Lead. Cỡ file, điểm neo, tên file, nơi để: [quy-cach-nap-hinh.md](quy-cach-nap-hinh.md) của Tech Lead.

## 1. Tóm tắt

**Kết luận:** cả danh sách có 60 món, tạm bỏ 4 món từ 2026-12-23 (ENV-02, 05, 06, 10). Phải vẽ mới 62 hình và chỉnh lại 17 hình từ hình đã có. Xong đợt 1 thì map bay thử hết khối xám và nhìn ra bãi vỡ của tàu mẹ. Đợt 1 cần 28 hình vẽ mới, vì khối hộp dùng texture chung thay cho hình riêng từng khối.

| Đợt | Món có hình | Vẽ mới | Chỉnh lại | Xong thì thấy gì |
|---|---|---|---|---|
| 0 | 2 | 3 | 0 | Xác tàu và thiên thạch trên map hết xám. Lead nhìn rồi mới vẽ tiếp |
| 1 | 27 | 28 | 4 | Map dự phòng hết khối xám, trừ sinh vật và người chơi |
| 2 | 17 | 18 | 6 | Đỡ lặp hình, từng chỗ có nét riêng, node đổi hình khi khai thác, đủ cho map ghép theo seed |
| 3 | 13 | 13 | 7 | Nội thất Station Cinder |
| **Cộng** | | 62 | 17 | |

**Đổi 2026-12-23, sau khi Lead chốt style nhân vật và cho làm map.** Lời Lead cho map: "Giảm đổ nát và giảm mức độ chi tiết, độ nổi bật của các vật thể cấu trúc trong game." Vì vậy bỏ khung lộ, dầm gãy, ống cáp thòng, sàn lưới thủng, và mỗi khối xác tàu chỉ còn tối đa một chỗ vỡ. Lead muốn lấy lại món nào thì mở lại dòng đó. Lý do và cách làm: `../../briefs/dot22-map-boi-canh.md`.

Một món có thể nằm ở nhiều đợt. "Chỉnh lại" là đổi tông, thêm vết nứt hay tắt đèn trên hình đã vẽ, rồi xuất thành file riêng.

Đợt 1 chia ba nhịp. Dừng sau nhịp nào cũng được, món chưa có hình vẫn hiện khối như cũ:

| Nhịp | Món | Vẽ mới | Chỉnh lại | Xong thì thấy gì |
|---|---|---|---|---|
| 1A | ENV-01, 04, 08, 09, 11, hình b của ENV-07 | 7 | 0 | Nền trời, lớp sâu, xác tàu có chỗ vỡ gọn. Lúc này map đã nhìn trọn |
| 1B | ENV-12 đến 20 | 9 | 3 | Ember, Mooring, Corridor, Cinder |
| 1C | ENV-21 đến 32 | 12 | 1 | Node, container, Beacon, Cache, ba hazard |

**Bối cảnh, cho người chưa đọc GDD.** The Wake là bãi vỡ quanh xác một con tàu mẹ khổng lồ. Người chơi mặc đồ phi hành gia, bay từ trạm nhỏ Station Ember ở góc dưới trái, đi lên bên phải để nhặt phế liệu. Càng xa trạm càng vắng ánh đèn ấm. Giữa đường có Station Cinder, một trạm cùng họ với Ember đã chết. Về trạm bằng Recovery Corridor, dải đèn chạy sát Ember, hoặc bằng Recall Beacon ở phía xa.

Không có trong danh sách: sinh vật, Scrapmaw, NPC, người chơi, icon, UI, minimap, nội thất Ember, mọi thứ sau MVP. Recovery Shuttle (Assets 61) cũng để ngoài, vì greybox không có khối nào cho nó.

## 2. Quy cách chung

| Mục | Luật | Nguồn |
|---|---|---|
| Camera | Chúc 45 độ, xoay 45 độ, không phối cảnh, không xoay được. Màn 1920 x 1080 thấy vùng 17,8 x 14,1 u | `ky-thuat.md` 2.6 |
| Đơn vị | 1 u là chiều cao người chơi | Mô tả greybox 1 |
| Công thức chiếu | Điểm lệch (dx, dz) so với tâm màn, cao h: ngang 76,4 x (dx - dz), dọc 54 x (dx + dz) + 76,4 x h, tính bằng px và đi lên. 1 u theo bề ngang màn là 108 px | `greybox-web/KIEN-TRUC.md`, mục Tọa độ và chiếu |
| Cỡ hiện của hộp w x d x h | Rộng 76,4 x (w + d), cao 54 x (w + d) + 76,4 x h | Suy từ công thức trên |
| Cỡ hiện của trụ r, h | Rộng 216 x r, cao 152,8 x r + 76,4 x h | Như trên |
| Mặt nhìn thấy | Mặt trên, mặt trái (hướng tây) và mặt phải (hướng nam). Mặt đông và bắc luôn khuất | Như trên |
| Hướng sáng | Từ trên trái. Mặt trên sáng nhất, mặt trái vừa, mặt phải tối | `ky-thuat.md` 2.6, style guide mục 2 |
| Màu, cách vẽ | Theo style guide của phòng Art. File này không đặt màu mới | `art/projects/the-novent/style-guide.md` |
| Trần độ sáng | L0 35%, L1 100%, L2 60%, L3 40%, L4 25%. Code tự giảm, Art giao đủ sáng | `do-sau-thi-giac.md` mục 3, quy cách mục 4 |
| Bóng, viền | Không vẽ kèm trong hình | Quy cách mục 4 |
| Lật hình | L1 không lật. L2, L3, L4 được lật | Quy cách mục 4 |
| Màu để dành | Không dùng 4 màu slot, trắng xương, lục acid, vàng hổ phách của báo đòn | Style guide mục 3, brief ART-17 |

Năm lớp, từ dưới lên: L4 là vực sâu, L3 là xác xa, L2 là xác gần và nhận bóng, L1 là lớp chơi, L0 là tiền cảnh lướt qua trước mặt. Chỉ L1 chạm được.

Cách đọc bảng món:
- Cỡ thật ghi rộng x sâu x cao, theo trục của map. Cỡ file đã gồm mép trong suốt 4 px mỗi bên với sprite và mảnh chắp.
- Kiểu hình: Khối là texture phẳng, Sprite là hình đã xiên, Sàn là texture nhìn từ trên, Mảnh chắp gắn vào mép khối.
- Số lần tính trên map dự phòng, là map bay thử của mốc 1. Số của L0, L2, L3, L4 tính từ độ phủ, gồm cả một vòng ngoài rìa map.
- Cỡ của node, đèn phao, đầu cáp, ống xì, đồ nội thất Cinder là gd-world đề xuất (PROPOSED). Greybox đang vẽ mọi node bằng khối 0,8 u.

## 3. Bảng object

### Đợt 0: ba hình thử

Art đang vẽ theo ART-17.

| Mã | Tên | Lớp | Kiểu hình | Cỡ thật (u) | Cỡ hiện (px, 1080p) | Cỡ file (px) | Vẽ mới | Chỉnh lại | Số lần trên map | Va chạm | Dòng Assets | Mã ART |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| ENV-07 | Thiên thạch | L1, L2, L0 | Sprite | tròn r 2, cao 2,2 | 432 x 474 | 872 x 956 | 1 | 0 | 12 ở L1, khoảng 630 ở L2 | Rắn ở L1 | 67 | ART-17 (hình a), rồi ART-03 |
| ENV-03 | Vỏ tàu mẹ | L1 | Khối | Ô 4 x 4, mặt bên 4 x 2,5 | Ô mặt trên 611 x 432 | 864 x 864, 864 x 540 | 2 | 0 | 42 khối vách, cộng Rạn vụn | Rắn | 54 | ART-17 (hình a), rồi ART-03 |

| Món | Tả hình | Trạng thái và bản |
|---|---|---|
| ENV-07 Thiên thạch | Tảng đá một khối đặc, 6 đến 8 mặt vát lớn. Mặt trên sáng nhất, mặt trái vừa, mặt phải tối. Hình a theo brief ART-17. Hình b vuông vai, nứt một khe chéo. Hình c dẹt, đỉnh lệch hẳn về trái. Không có vân màu, để khác mạch quặng ENV-22. Chân tảng gần tròn để lấp kín chân đế | a ở đợt 0, b ở đợt 1, c ở đợt 2 |
| ENV-03 Vỏ tàu mẹ | Mặt trên: vài tấm vỏ lớn lệch cỡ, đường ghép, xước nhẹ. Mặt bên: tấm vỏ xếp ngang, phần nhận diện nằm trong 1,2 u trên cùng vì khối thấp nhất chỉ cao vậy. Không lỗ thủng, đèn, chữ. Các thứ đó để cho mảnh chắp | Mặt trên a, mặt bên a. Đợt 2 thêm mặt trên b để đỡ lặp |

### Đợt 1: map nhìn trọn

Vẽ theo thứ tự trong bảng, riêng ENV-17, 30, 32 để sau cùng (mục 6 dòng 1). ENV-07 thêm hình b vẽ cùng nhịp 1A: 1 hình mới.

| Mã | Tên | Lớp | Kiểu hình | Cỡ thật (u) | Cỡ hiện (px, 1080p) | Cỡ file (px) | Vẽ mới | Chỉnh lại | Số lần trên map | Va chạm | Dòng Assets | Mã ART |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| ENV-01 | Nền trời | Sky | Nền | Không áp dụng | 1920 x 1080 thấy một lúc | 2880 x 1728. Rìa mở cần tối thiểu 3176 x 1968 | 1 | 0 | 1, đứng sau cả map | Không | 66 | ART-03, mở rộng |
| ENV-02 | Khoang lộ khung | L1 | Khối | Ô 4 x 4, mặt bên 4 x 2,5 | Ô mặt trên 611 x 432 | 864 x 864, 864 x 540 | 0, tạm bỏ | 0 | 20 khối giữa đường bay, dùng ENV-03 | Rắn | 54 | ART-03, mở rộng |
| ENV-04 | Mép rách | L1 | Mảnh chắp | mép 2, phủ xuống tối đa 1 | 172 x 198 | 352 x 404 | 2 | 0 | Tối đa 1 mảnh mỗi khối | Không | 54 | ART-03, mở rộng |
| ENV-05 | Dầm gãy | L1 | Mảnh chắp | mép 1, phủ xuống tối đa 1 | 96 x 144 | 200 x 296 | 0, tạm bỏ | 0 | 0 | Không | 54 | ART-03, mở rộng |
| ENV-06 | Ống và cáp | L1 | Mảnh chắp | mép 2, phủ xuống tối đa 1 | 172 x 198 | 352 x 404 | 0, tạm bỏ | 0 | 0 | Không | 54 | ART-03, mở rộng |
| ENV-08 | Đốt vành tàu mẹ | L4 | Sprite | 16 x 5 x 2 | 1604 x 1287 | 812 x 652 | 1 | 0 | 1 đến 2 mỗi màn, 28 cả map | Không | 66 | ART-03, giữ nguyên |
| ENV-09 | Tấm vỏ rách | L2, L3 | Sprite | 2,2 x 1,6 x 0,4 | 290 x 236 | 592 x 480 | 1 | 0 | Khoảng 320 ở L2 | Không | 66 | ART-03, giữ nguyên |
| ENV-10 | Mảnh sàn vỡ | L2, L3 | Sprite | 2 x 1,7 x 0,4 | 283 x 230 | 576 x 472 | 0, tạm bỏ | 0 | 0, thay bằng ENV-09 và ENV-11 | Không | 66 | ART-03, giữ nguyên |
| ENV-11 | Bó dầm | L2, L3, L0 | Sprite | 3 x 1 x 0,6 | 306 x 262 | 620 x 532 | 1 | 0 | Khoảng 320 ở L2, cộng một phần của L0 | Không | 66 | ART-03, giữ nguyên |
| ENV-12 | Vỏ trạm Ember | L1 | Khối | Ô 4 x 4, mặt bên 4 x 2,5 | Ô mặt trên 611 x 432 | 864 x 864, 864 x 540 | 2 | 0 | 1 khối 34 x 33 u | Rắn | 57 | ART-05, làm phần vật liệu trước |
| ENV-13 | Cửa khí Ember | L1 | Sprite | 4 x 4 x 1,2 | 611 x 524 | 1232 x 1056 | 1 | 0 | 1, đề xuất tại [-8, 36], trên nóc cao 2,4 u | Không | 57 | ART-05, mở rộng |
| ENV-14 | Sàn bến | L2 | Sàn | 4 x 4, phẳng | 611 x 432 | 864 x 864 | 1 | 0 | 1 tấm 16 x 10 u, tức 10 ô, tại [4, 36] | Không | 57 | ART-05, mở rộng |
| ENV-15 | Cọc neo Mooring | L1 | Sprite | 2,1 x 1 x 0,85 | 237 x 232 | 488 x 476 | 1 | 0 | 2 | Rắn | 57 | ART-05, mở rộng |
| ENV-16 | Đèn phao Corridor | L1 | Sprite | tròn r 0,2, cao 0,6 | 43 x 76 | 96 x 164 | 1 | 0 | 46: hai hàng x = -6 và x = 0, z từ 2 đến 94, cách 4 u, bỏ hai phao sát trụ cửa khí ở (0, 34) và (0, 38) | Không | 60 | ART-21 |
| ENV-17 | Vệt dẫn Corridor | L1, phẳng | Sàn | 6 x 6, phẳng | 917 x 648 | 1296 x 1296 | 1 | 0 | 16 ô, dải 6 x 96 u | Trigger | 60 | ART-21 |
| ENV-18 | Vỏ Station Cinder | L1 | Khối | Ô 4 x 4, mặt bên 4 x 2,5 | Ô mặt trên 611 x 432 | 864 x 864, 864 x 540 | 0 | 2 | 4 khối ở AN-CINDER | Rắn | 57 | ART-10, mở rộng |
| ENV-19 | Cửa vào Cinder | L1 | Sprite | 4 x 0,6 x 2,4 | 351 x 432 | 712 x 872 | 1 | 0 | 1, tại [100, 56] | Trigger | 57 | ART-10, mở rộng |
| ENV-20 | Đèn nháy Cinder | L1 | Sprite | 3 x 1 x 0,3 | 306 x 239 | 620 x 488 | 1 | 1 | 1, tại [100, 68], cao 2,5 u | Không | 57 | ART-10, mở rộng |
| ENV-21 | Mảnh vỡ trôi, SLV-101 | L1 | Sprite | 0,7 x 0,5 x 0,4 | 92 x 95 | 192 x 200 | 1 | 0 | 7 | Không | 38 | ART-22 |
| ENV-22 | Mạch quặng sắt, SLV-102 | L1 | Sprite | tròn r 0,7, cao 0,9 | 151 x 176 | 312 x 360 | 1 | 0 | 5 | Không | 46 | ART-22 |
| ENV-23 | Tảng băng trôi, SLV-103 | L1 | Sprite | tròn r 0,7, cao 0,9 | 151 x 176 | 312 x 360 | 1 | 0 | 3 | Không | 47 | ART-22 |
| ENV-24 | Hòm kỹ thuật vỡ, SLV-104 | L1 | Sprite | 1 x 0,7 x 0,6 | 130 x 138 | 268 x 284 | 1 | 0 | 5 | Không | 49 | ART-22 |
| ENV-25 | Tấm vỏ lớn, SLV-105 | L1 | Sprite | 1,8 x 0,4 x 1,2 | 168 x 210 | 348 x 432 | 1 | 0 | 4 | Không | 48 | ART-22 |
| ENV-26 | Recall Beacon | L1 | Sprite | tròn r 0,4, cao 2 | 86 x 214 | 184 x 436 | 1 | 0 | 1 | Không | 62 | ART-23 |
| ENV-27 | Oxygen Cache | L1 | Sprite | tròn r 0,4, cao 1 | 86 x 138 | 184 x 284 | 1 | 1 | 1 | Không | 51 | ART-23 |
| ENV-28 | Mảnh trôi, H01 | L1 | Sprite | tròn r 1, cao 1 | 216 x 229 | 440 x 468 | 1 | 0 | 2 đường trôi | Trigger | 58 | ART-13, mở lại |
| ENV-29 | Đầu cáp chập, H02 | L1 | Sprite | tròn r 0,35, cao 0,8 | 76 x 115 | 160 x 240 | 1 | 0 | 4, mỗi hazard hai đầu | Không | 58 | ART-13, mở lại |
| ENV-30 | Tia điện, H02 | L1, phẳng | Sàn | 4 x 0,5, phẳng | 344 x 243 | 864 x 108 | 1 | 0 | 2, dài 4,5 và 7,5 u | Trigger khi phóng | 58 | ART-13, mở lại |
| ENV-31 | Miệng ống xì, H03 | L1 | Sprite | 1,4 x 2,2 x 0,8 | 275 x 256 | 560 x 520 | 1 | 0 | 1, trên nóc khối G-H02:V8, miệng ở mép đông của khối | Không | 58 | ART-13, mở lại |
| ENV-32 | Luồng khí, H03 | L1, phẳng | Sàn | 4 x 3, phẳng | 535 x 378 | 864 x 648 | 1 | 0 | 1 dải 12 x 3 u, 3 ô | Trigger khi thổi | 58 | ART-13, mở lại |
| ENV-33 | Rạn vụn, rìa đông | L1 | Khối, Sprite | 8 x 96, cao 2,4 | `ran-a` 1411 x 1240, `ran-b` 1384 x 1313 | TBD | 2 | 0 | 8 cụm chân 8 x 12 u, mỗi file đặt 4 lần | Rắn | 59 | ART-03, mở rộng |
| ENV-35 | Xác xa: khoang vỡ, khung sườn | L3 | Sprite | 7 x 5 x 1,6 | 917 x 770 | 928 x 780 | 0 | 0 | 1 đến 2 mỗi màn | Không | 66 | ART-03, giữ nguyên |
| ENV-36 | Tiền cảnh | L0 | Sprite | 0,5 đến 1,5 | Theo món dùng lại | Không có file | 0 | 0 | 0 đến 2 mỗi màn | Không | 66 | ART-03, giữ nguyên |

| Món | Tả hình | Trạng thái và bản |
|---|---|---|
| ENV-01 Nền trời | Nền chàm tối phẳng, sao thưa ba cỡ. Tinh vân tím là mảng cứng mép răng cưa, dồn ở góc trên phải. Bóng vành tàu mẹ gãy nằm mờ ở phía trên. Ở Ember người chơi thấy góc dưới trái của tranh, bay ra khu Xa thì thấy góc trên phải. Vì vậy góc dưới trái để yên, chi tiết tăng dần về góc trên phải | 1 tranh. File gốc giữ sao, tinh vân, vành tàu thành ba lớp |
| ENV-02 Khoang lộ khung (tạm bỏ) | Cùng con tàu với ENV-03 nhưng đã mất lớp vỏ ngoài. Mặt trên: lưới khung sườn vuông, vài ô còn tấm sàn, các ô khác tối và sâu. Mặt bên: cột khung đứng cách đều, giữa các cột là vách trong nhạt hơn vỏ ngoài | Mặt trên, mặt bên |
| ENV-04 Mép rách | Một vết gãy lớn, 2 đến 3 cạnh thẳng gãy góc, không răng cưa, không dây hay khung thò ra. Mép gãy sáng hơn mặt vỏ một bậc. Bản trái và bản phải là hai dáng khác nhau | Trái 2 u, phải 2 u |
| ENV-05 Dầm gãy (tạm bỏ) | Đầu một dầm chữ I thò ra khỏi mép khối, gãy vát, kèm một thanh giằng cong. Dáng gọn và thẳng, khác răng nhọn của ENV-04 | Trái 1 u, phải 1 u |
| ENV-06 Ống và cáp (tạm bỏ) | Hai ống song song chạy theo mép khối, một ống gãy ở giữa. Một bó cáp ba sợi vắt từ ống xuống mặt bên, đầu tua. Không có lõi đồng sáng hay tia lửa, để khác cáp chập ENV-29 | Phải 2 u |
| ENV-08 Đốt vành tàu mẹ | Một đốt của vành tàu mẹ khổng lồ: thân dầm dày, ba xương sườn ngang, một mảng vỏ còn dính. Hai đầu gãy lởm chởm để đặt nối tiếp mà không cần khớp. Chỉ cần mảng khối, vì code sẽ làm nhòe và tối | 1 đốt. Lặp, lật ngang và nghiêng nhẹ để ra cung vành |
| ENV-09 Tấm vỏ rách | Một mảnh vỏ vỡ rời, dáng đa giác lệch 5 đến 6 cạnh, viền gãy cả vòng, một góc cong lên. Không có hai cạnh song song, để không nhìn ra gạch lát sàn. Mặt trên trống và nhẵn vì đây là chỗ nhận bóng của người chơi | 1 |
| ENV-10 Mảnh sàn vỡ (tạm bỏ) | Một mảnh sàn lưới bị xé, dáng gần tam giác, viền gãy, thủng một lỗ lớn lệch tâm nhìn xuyên xuống vực. Một cạnh còn hai đoạn ống ngắn thò ra. Khác ENV-09 ở lỗ thủng và mặt lưới | 1 |
| ENV-11 Bó dầm | Hai dầm chữ I bắt chéo nhau thành góc hẹp, một dây cáp quấn quanh chỗ giao. Dáng dài và mảnh, đọc được khi tô đen hết, vì ở L0 gần như chỉ còn bóng | 1 |
| ENV-12 Vỏ trạm Ember | Họ Seed Station, lấy vật liệu từ ảnh K02 đã duyệt: tấm vỏ lớn xám ấm, sạch, mép bo, khe ghép mảnh. Mặt trên: tấm lục giác lớn, vài nắp kỹ thuật nhỏ. Mặt bên: vỏ nhẵn, mỗi 4 u một ô đèn nhỏ màu ấm. Sạch và lành, đối lập hẳn với ENV-03 | Mặt trên, mặt bên |
| ENV-13 Cửa khí Ember | Vành cửa khí tròn dày gắn nửa chìm trên nóc vỏ, có mái che nhô về phía đông. Cửa quay về hướng khuất camera, nên người chơi chỉ thấy lưng vành, nóc mái và ánh đèn ấm hắt ra ở mép trên phải | 1 |
| ENV-14 Sàn bến | Sàn kim loại xám ấm của trạm, ô lớn 2 u, sọc dẫn mờ ở giữa. Mặt trống, vì nó nằm ngay dưới cửa khí để hiện bóng người chơi | 1 |
| ENV-15 Cọc neo Mooring | Bệ neo tàu thấp và dài: đế hộp, hai trụ tròn ngắn, một vòng dây neo quấn quanh. Vật liệu xám ấm của trạm, một đèn nhỏ màu ấm ở đầu. Nhìn là biết đồ của trạm, không phải mảnh vỡ | 1 |
| ENV-16 Đèn phao Corridor | Phao đèn nhỏ lơ lửng: thân trụ ngắn, thân trắng có vành cam của Ember, đèn trắng sáng đều. Phải khác hẳn đèn xác tàu màu hổ phách, thưa và có cái tắt | 1. Quầng sáng đề nghị code vẽ |
| ENV-17 Vệt dẫn Corridor | Lớp sáng mờ trong suốt. Hai mép dọc có vạch sáng trắng, giữa là các chấm nhỏ xếp hướng về trạm. Phần giữa gần như trong hẳn, để không lẫn với sàn đặc | 1, lặp được theo chiều dọc |
| ENV-18 Vỏ Station Cinder | Chính là vỏ Ember ENV-12 đã chết: tối và lạnh hơn, ám khói, đèn tắt, vài tấm vỏ nứt. Không vẽ lỗ thủng lớn vì ô lặp mỗi 4 u. Đặt cạnh Ember phải nhận ra cùng một họ trạm | Mặt trên, mặt bên, chỉnh từ ENV-12 |
| ENV-19 Cửa vào Cinder | Vành cửa khí tròn cùng kiểu ENV-13 nhưng thấy mặt trước, cửa quay xuống phía dưới phải màn hình. Cánh cửa kẹt mở một nửa, bên trong tối đen, một vệt sáng lạnh lọt ra. Vành cao hơn nóc khối phía sau 0,8 u để thấy từ xa | 1 |
| ENV-20 Đèn nháy Cinder | Thanh đèn hiệu gãy một đầu nằm trên nóc vỏ, ba bóng, chỉ bóng giữa còn sáng trắng lạnh. Đây là mốc nhìn từ xa, nên bóng đó là điểm sáng nhất của cả xác | Sáng (mới), tắt (chỉnh) |
| ENV-21 Mảnh vỡ trôi, SLV-101 | Cùng dáng với icon phế liệu ở Assets 38, vẽ xiên theo góc camera. Một mảnh vỏ tàu 4 cạnh lởm chởm, một mặt còn sơn, quấn một đoạn cáp đứt chữ S. Nhỏ, nhặt gọn trong một tay. Mặt sơn sáng hơn hẳn ENV-03 để không chìm vào xác | a ở đợt 1. Đợt 2 thêm b: bó cáp là chính, mảnh vỏ là phụ |
| ENV-22 Mạch quặng sắt, SLV-102 | Tảng đá cùng chất với ENV-07 nhưng thấp và chẻ đôi, giữa khe lộ vân quặng ánh kim dày, chạy từ đỉnh xuống chân. Vân chiếm khoảng một phần ba mặt trên, là dấu duy nhất để biết đá này khai thác được | Nguyên ở đợt 1. Nứt (chỉnh) và vỡ (mới) ở đợt 2 |
| ENV-23 Tảng băng trôi, SLV-103 | Cụm 4 đến 5 tinh thể băng nhọn mọc chụm từ một gốc, nửa đục nửa trong. Màu lam nhạt, sáng nhất trong môi trường. Dáng nhọn và đứng, trái với dáng tròn thấp của ENV-22 | Nguyên ở đợt 1. Nứt (chỉnh) và vỡ (mới) ở đợt 2 |
| ENV-24 Hòm kỹ thuật vỡ, SLV-104 | Hòm chữ nhật bo góc, đai kim loại ở hai đầu, khóa to giữa mặt trước. Nắp móp và hé một bên, thấy khe tối. Vẽ vết móp, vết vỡ thành lớp riêng, bỏ lớp đó đi là ra hòm Seed ENV-52 | Đóng ở đợt 1, mở ở đợt 2 |
| ENV-25 Tấm vỏ lớn, SLV-105 | Một tấm vỏ tàu cong dựng nghiêng, hai chốt gắn ở chân, một đường cắt đứt đoạn chạy quanh. Mặt sơn còn nguyên, phẳng và sáng, nên khác mọi mép rách quanh nó | Nguyên ở đợt 1. Nứt (chỉnh) và khung trống sau khi tháo (mới) ở đợt 2 |
| ENV-26 Recall Beacon | Cột mảnh cao gấp đôi người, ba chân gập, đầu là vòng tròn hở có lõi sáng. Vật cao và mảnh duy nhất trên map, đọc được khi tô đen. Ánh sáng lạnh, khác màu ấm của trạm | Bật ở đợt 1. Tắt (chỉnh) ở đợt 3, cho hai Beacon trong Cinder. Cột sáng và vòng tiến độ đề nghị code vẽ |
| ENV-27 Oxygen Cache | Bình khí đứng một mình, thân tròn mập, van tay quay trên đỉnh, đồng hồ to ở mặt trước. Dáng trụ tròn, khác hẳn hòm chữ nhật ENV-24. Một dải đèn dọc thân cho biết còn khí | Còn (mới), cạn (chỉnh): tắt đèn, van bật ra |
| ENV-28 Mảnh trôi, H01 | Khối xác tàu vo tròn: tấm vỏ, dầm và đá ép vào nhau, gai dầm chĩa ra 5 đến 6 phía. Dáng xù và nhiều gai, để không nhầm với thiên thạch đứng yên ENV-07 | 1 |
| ENV-29 Đầu cáp chập, H02 | Đầu cáp to bằng bắp tay, vỏ cao su toác ra thành ba múi, lõi đồng trần sáng ở giữa. Dáng gần đối xứng quanh trục đứng, vì cáp chạy theo nhiều hướng mà chỉ có một hình | 1. Tia lửa báo trước đề nghị code vẽ |
| ENV-30 Tia điện, H02 | Một tia sét gãy khúc, lõi gần trắng, viền ngoài đậm, hai nhánh con ngắn. Hai đầu dải khớp nhau để lặp theo chiều dài | 1. Lật dọc dải này để tia nhấp nháy |
| ENV-31 Miệng ống xì, H03 | Đoạn ống to nằm ngang, đai siết hai đầu, miệng loe hướng lên phải màn hình. Miệng quay về phía khuất camera, nên chỉ thấy lưng ống, vành loe và chân đỡ | a thổi về +X ở đợt 1. b thổi về +Z ở đợt 2, chỉ G-H03 cần |
| ENV-32 Luồng khí, H03 | Các vệt khí dài song song, đậm ở giữa, tan ở hai mép dọc. Trong khoảng một nửa, vẫn thấy vật phía dưới. Vệt nhọn về hướng thổi | 1. Cuộn hình theo hướng thổi. Hơi báo trước lấy lại hình này, mờ hơn |
| ENV-33 Rạn vụn, rìa đông | Hình riêng: tấm vỏ dựng xiên, chồng sát thành một bờ mảnh vỡ dày dài 96 u. Không dùng lại khối ENV-03, để người chơi không lẫn với xác tàu bay vòng qua được | Vẽ mới |
| ENV-35 Xác xa: khoang vỡ, khung sườn | Hình a là khoang tàu hình hộp vỡ một góc, thấy hai tầng sàn bên trong. Hình b là khung sườn trần của thân tàu, năm xương cong song song. Mảng lớn, ít nét, vì code sẽ làm nhòe | Đợt 1 dùng ENV-09, 10, 11 phóng 2,5 lần. Đợt 2 thêm a, b |
| ENV-36 Tiền cảnh | Dùng ENV-11 và ENV-07 thu nhỏ, code tô gần đen | Dùng lại |

### Đợt 2: phần còn lại của Vành đai ngoài

Vẽ theo thứ tự này: ENV-35, 37, 38, rồi ENV-07 c và ENV-03 mặt trên b, rồi trạng thái node, còn lại sau cùng. ENV-41 và ENV-31 b chỉ cần khi web ghép map theo seed.

| Mã | Tên | Lớp | Kiểu hình | Cỡ thật (u) | Cỡ hiện (px, 1080p) | Cỡ file (px) | Vẽ mới | Chỉnh lại | Số lần trên map | Va chạm | Dòng Assets | Mã ART |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| ENV-37 | Cánh tàu gãy | L1 | Sprite | 13 x 2 x 1,6, xoay 22 độ | 748 x 1096 | 1400 x 2048 | 1 | 0 | 1, thay khối G-M02:V5 | Rắn | 54 | ART-03, mở rộng |
| ENV-38 | Khối máy xì hơi | L1 | Sprite | 4,6 x 4,6 x 1,6, xoay 45 độ | 497 x 474 | 1004 x 956 | 1 | 0 | 1, thay khối G-M04:V1 | Rắn | 54 | ART-03, mở rộng |
| ENV-39 | Cánh pin Seed | L1, ngoài vùng bay | Sprite | 6 x 2,5 x 0,3 | 649 x 482 | 1308 x 972 | 1 | 1 | Đề xuất 2 cho Ember, 1 cho Cinder | Không | 57 | ART-05, mở rộng |
| ENV-40 | Chảo ăng-ten Seed | L1 | Sprite | tròn r 1, cao 1,8 | 216 x 290 | 440 x 592 | 1 | 1 | Đề xuất 1 trên nóc Ember, 1 trên nóc Cinder | Không | 57 | ART-05, mở rộng |
| ENV-41 | Vách đá | L1 | Khối | Ô 4 x 4, mặt bên 4 x 2,5 | Ô mặt trên 611 x 432 | 864 x 864, 864 x 540 | 1 | 1 | 0. Chỉ có ở G-M05, khi ghép map theo seed | Rắn | 67 | ART-03, mở rộng |
| ENV-42 | Tấm vỏ cong | L2, L3 | Sprite | 2 x 1,6 x 0,8 | 275 x 256 | 560 x 520 | 1 | 0 | Chia phần với ENV-09, 10, 11 | Không | 66 | ART-03, giữ nguyên |
| ENV-43 | Bó cáp và đèn hỏng | L2, L3, L0 | Sprite | 2,6 x 1,2 x 0,6 | 290 x 251 | 592 x 512 | 1 | 0 | Chia phần với ENV-09, 10, 11 | Không | 66 | ART-03, giữ nguyên |
| ENV-44 | Vệt bụi báo trước, H01 | L1, phẳng | Sàn | 3 x 2, phẳng | 382 x 270 | 648 x 432 | 1 | 0 | 2, đi trước ENV-28 | Không | 58 | ART-13, mở lại |

| Món | Tả hình | Trạng thái và bản |
|---|---|---|
| ENV-37 Cánh tàu gãy | Một cánh tàu dài nằm chéo, gốc dày, mũi mỏng dần, một phần ba phía mũi mất vỏ còn trơ sườn. Là nét nhận ra chỗ này. Đúng 216 px mỗi u thì hình cao 2200 px, quá trần 2048, nên giao ở 93% cỡ | 1 |
| ENV-38 Khối máy xì hơi | Cỗ máy vuông đứng một mình, một mặt nhìn thẳng ra người chơi. Mặt trước có quạt tròn lớn, nóc có bốn ống ngắn, góc phải có vết nứt | 1 |
| ENV-39 Cánh pin Seed | Tấm pin lục giác dài trên cánh tay giàn, đúng dáng K02 đã duyệt | Lành (mới), gãy (chỉnh) |
| ENV-40 Chảo ăng-ten Seed | Chảo tròn trên chân khớp, đúng dáng K02 đã duyệt, ngửa về phía trên trái | Lành (mới), cong (chỉnh) |
| ENV-41 Vách đá | Mặt đá liền cùng chất với ENV-07: các mảng vát lớn, khe nứt chạy xuyên mép để lặp được. Không có đường thẳng dài nào | Mặt trên (mới). Mặt bên cắt 4 x 2,5 u từ chính hình đó (chỉnh) |
| ENV-42 Tấm vỏ cong | Mảnh thân tàu cong như mảnh vỏ trứng úp nghiêng, thấy cả mặt trong tối có gân | 1 |
| ENV-43 Bó cáp và đèn hỏng | Khung đèn vỡ kéo theo một chùm cáp dài uốn sóng. Mảnh duy nhất ở lớp sâu có đường cong mềm | 1 |
| ENV-44 Vệt bụi báo trước, H01 | Đám bụi và mảnh vụn li ti kéo thành vệt, đậm ở đầu gần mảnh trôi, tan dần về phía trước | 1. Đợt 1 code tự vẽ vệt này |

Món đã có, thêm hình ở đợt 2:

| Món | Vẽ mới | Chỉnh lại | Các bản |
|---|---|---|---|
| ENV-03 Vỏ tàu mẹ | 1 | 0 | Mặt trên a, mặt bên a. Đợt 2 thêm mặt trên b để đỡ lặp |
| ENV-07 Thiên thạch | 1 | 0 | a ở đợt 0, b ở đợt 1, c ở đợt 2 |
| ENV-21 Mảnh vỡ trôi, SLV-101 | 1 | 0 | a ở đợt 1. Đợt 2 thêm b: bó cáp là chính, mảnh vỏ là phụ |
| ENV-22 Mạch quặng sắt, SLV-102 | 1 | 1 | Nguyên ở đợt 1. Nứt (chỉnh) và vỡ (mới) ở đợt 2 |
| ENV-23 Tảng băng trôi, SLV-103 | 1 | 1 | Nguyên ở đợt 1. Nứt (chỉnh) và vỡ (mới) ở đợt 2 |
| ENV-24 Hòm kỹ thuật vỡ, SLV-104 | 1 | 0 | Đóng ở đợt 1, mở ở đợt 2 |
| ENV-25 Tấm vỏ lớn, SLV-105 | 1 | 1 | Nguyên ở đợt 1. Nứt (chỉnh) và khung trống sau khi tháo (mới) ở đợt 2 |
| ENV-31 Miệng ống xì, H03 | 1 | 0 | a thổi về +X ở đợt 1. b thổi về +Z ở đợt 2, chỉ G-H03 cần |
| ENV-35 Xác xa: khoang vỡ, khung sườn | 2 | 0 | Đợt 1 dùng ENV-09, 10, 11 phóng 2,5 lần. Đợt 2 thêm a, b |

### Đợt 3: Station Cinder

Chờ greybox mốc 2 bay được rồi mới vẽ. Thêm một hình chỉnh lại: ENV-26 bản tắt.

| Mã | Tên | Lớp | Kiểu hình | Cỡ thật (u) | Cỡ hiện (px, 1080p) | Cỡ file (px) | Vẽ mới | Chỉnh lại | Số lần trên map | Va chạm | Dòng Assets | Mã ART |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| ENV-45 | Sàn khoang Cinder | L2 | Sàn | 4 x 4, phẳng | 611 x 432 | 864 x 864 | 2 | 0 | 77 ô | Không | 55 | ART-10, giữ nguyên |
| ENV-46 | Vách khoang Cinder | L1 | Khối | Ô 4 x 4, mặt bên 4 x 2,5 | Ô mặt trên 611 x 432 | 864 x 864, 864 x 540 | 2 | 0 | 14 đoạn, tổng 197 u | Rắn | 55 | ART-10, giữ nguyên |
| ENV-47 | Khoang sập kín | L1 | Khối | 8 x 12 và 16 x 12, cao 1,2 | Theo món dùng lại | Không có file | 0 | 0 | 2 khối: W6, W7 | Rắn | 55 | ART-10, giữ nguyên |
| ENV-48 | Vách sập có khe, C4 | L1 | Khối | Ô 4 x 4, mặt bên 4 x 2,5 | Ô mặt trên 611 x 432 | 864 x 540 | 1 | 0 | 1 khối 2 x 12 u: W8 | Rắn | 56 | ART-10, giữ nguyên |
| ENV-49 | Cửa D1, D2, D3 | L1 | Khối, Sprite | D1, D2: 6 x 0,4 x 1,2. D3: 3 x 0,4 x 1,2 | 489 x 437 | Cánh 1296 x 260, D3 648 x 260, trụ 132 x 352 | 2 | 1 | 3 cánh, 6 trụ | Rắn khi đóng | 56 | ART-10, giữ nguyên |
| ENV-50 | Cửa ra The Wake | L1 | Sprite | rộng 6 | Theo món dùng lại | Không có file | 0 | 0 | 1 | Trigger | 56 | ART-10, giữ nguyên |
| ENV-51 | Buồng ngủ đông | L1 | Sprite | 2 x 0,9 x 0,8 | 222 x 218 | 452 x 444 | 1 | 1 | 4: hai còn chạy, hai đã tắt | Không | 64 | ART-10, dùng dáng K03 đã duyệt |
| ENV-52 | Hòm kỹ thuật Seed, SLV-111 | L1 | Sprite | 1 x 0,7 x 0,6 | 130 x 138 | 268 x 284 | 0 | 2 | 4, tính cả hòm cố định ở C5 | Không | 49 | ART-22 |
| ENV-53 | Kho Seed gia cố, SLV-112 | L1 | Sprite | 1,3 x 0,9 x 0,8 | 168 x 180 | 348 x 368 | 0 | 2 | 1 | Không | 49 | ART-22 |
| ENV-54 | Lõi năng lượng | L1 | Sprite | tròn r 1, cao 1,6 | 216 x 275 | 440 x 560 | 1 | 0 | 1 | Rắn, r 1 u | 55 | ART-10, khớp với ART-02 |
| ENV-55 | Giá buồng trống | L1 | Sprite | 2,2 x 1 x 1 | 244 x 249 | 500 x 508 | 1 | 0 | Đề xuất 4, chưa có trong JSON | TBD | 55 | ART-10, giữ nguyên |
| ENV-56 | Bàn điều khiển khoang lái | L1 | Sprite | 3 x 1 x 1,1 | 306 x 300 | 620 x 612 | 1 | 0 | Đề xuất 1, chưa có trong JSON | TBD | 55 | ART-10, giữ nguyên |
| ENV-57 | Cụm máy và ống | L1 | Sprite | 2,4 x 1,2 x 1,2 | 275 x 286 | 560 x 584 | 1 | 0 | Đề xuất 2, chưa có trong JSON | TBD | 55 | ART-10, giữ nguyên |
| ENV-58 | Vật manh mối | L1 | Sprite | 0,5 x 0,4 x 0,3 | 69 x 72 | 148 x 152 | 1 | 0 | 3: M4, M3, V1 | Không | 99 | ART-04 giữ icon, đây là hình trên map |
| ENV-59 | Điểm neo Scrapmaw | L1 | Sprite | Theo ART-02 | Theo ART-02 | Theo ART-02 | 0 | 0 | 3 | Không | 20 | ART-02, giữ nguyên |

| Món | Tả hình | Trạng thái và bản |
|---|---|---|
| ENV-45 Sàn khoang Cinder | Sàn khoang Seed Station: ô 2 u, rãnh thoát, ít hoa văn. Bản b thủng một lỗ lớn, thấy L3 và L4 bên dưới | a nguyên, b thủng |
| ENV-46 Vách khoang Cinder | Vách trong dày 0,4 u, cao 1,2 u. Mặt bên: tấm ốp nhạt, một gờ tay vịn ngang, một ô bảng điện tắt mỗi 4 u. Mặt trên: lõi vách bị cắt, hai mép sáng | Mặt trên, mặt bên |
| ENV-47 Khoang sập kín | Mặt trên lấy của ENV-18, mặt bên lấy của ENV-46 | Dùng lại |
| ENV-48 Vách sập có khe, C4 | Mặt bên: tấm vách và dầm đổ chồng, giữa có khe nứt dọc lọt ánh đèn của buồng bên kia. Mặt trên lấy của ENV-03 | Chỉ vẽ mặt bên |
| ENV-49 Cửa D1, D2, D3 | Cánh cửa trượt hai tấm khép ở giữa, sọc gờ ngang, ổ khóa tròn chỗ khép. Trụ cửa là cột vuông có đèn trạng thái, đứng hai bên và ở lại khi cửa mở | Cánh đóng và trụ (mới), cánh có ổ cấp nguồn cho D1 (chỉnh). D2 rung thì code làm |
| ENV-50 Cửa ra The Wake | Hai trụ của ENV-49, ở giữa để trống nhìn ra không gian | Dùng lại |
| ENV-51 Buồng ngủ đông | Kén nằm bo tròn, nắp kính một phần ba phía đầu, bảng nhịp tim bên hông. Buồng còn chạy đèn xanh ngọc. Biển tên để trống, chữ do game đặt | Còn chạy (mới), đã tắt (chỉnh) |
| ENV-52 Hòm kỹ thuật Seed, SLV-111 | Cùng dáng ENV-24 nhưng lành, vuông vắn, đèn khóa còn sáng | Đóng, mở, cả hai chỉnh từ ENV-24 |
| ENV-53 Kho Seed gia cố, SLV-112 | ENV-52 lớn hơn, thêm hai đai thép bắt chéo và ổ khóa kép ở mặt trước | Đóng, mở, cả hai chỉnh từ ENV-52 |
| ENV-54 Lõi năng lượng | Trụ lõi đứng giữa khoang máy, lồng khung bốn thanh, bên trong là khối sáng yếu. Phải khác lõi yếu trong ngực Scrapmaw | 1 |
| ENV-55 Giá buồng trống | Khung đỡ buồng ngủ đông không còn buồng, hai càng kẹp mở, ống nối rủ xuống | 1 |
| ENV-56 Bàn điều khiển khoang lái | Bàn chữ nhật vát, ba màn hình chết, một ghế đổ bên cạnh | 1 |
| ENV-57 Cụm máy và ống | Bơm tròn, hai ống to đi vào vách, đồng hồ áp suất lớn | 1 |
| ENV-58 Vật manh mối | Tấm bảng dữ liệu mỏng lơ lửng, viền phát sáng nhẹ. Một hình dùng chung cho mọi manh mối | 1 |
| ENV-59 Điểm neo Scrapmaw | Đã nằm trong ART-02, danh sách này không tính hình | ART-02 giao |

### Cảnh ngoài rìa: chờ Lead bay thử

Lead cho thử rìa map mở ở bắc, nam và hai bên trạm (GD-095, `briefs/dot18-ria-map-mo.md`). Hai món dưới đây không cần hình mới và **không thuộc đợt 1 bắt buộc**. Lead chốt rìa mở thì vẽ ENV-44 sớm hơn, vì dải bụi lặp hình đó. Lead giữ rìa cũ thì trải các mảnh của ENV-34 sát biên và bỏ ENV-60.

| Mã | Tên | Lớp | Kiểu hình | Cỡ thật (u) | Cỡ hiện (px, 1080p) | Cỡ file (px) | Vẽ mới | Chỉnh lại | Số lần trên map | Va chạm | Dòng Assets | Mã ART |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| ENV-34 | Mảnh vỡ ngoài rìa, thưa dần | L2, L3, L0 | Sprite | Theo món dùng lại | Theo món dùng lại | Không có file | 0 | 0 | Khoảng 170 mảnh L2, dải 0 đến 12 u ngoài rìa | Không, bay tự do | 66 | ART-03, mở rộng |
| ENV-60 | Dải bụi chảy ngược | L1 phẳng, L2 | Sàn, Sprite | Theo món dùng lại | Theo món dùng lại | Không có file | 0 | 0 | Dải 12 đến 30 u ngoài rìa | Đẩy về map, không chặn cứng | Chưa có dòng | Chưa có mã |

| Món | Tả hình | Trạng thái và bản |
|---|---|---|
| ENV-34 Mảnh vỡ ngoài rìa, thưa dần | Rải ENV-07, 09, 10, 11 nối tiếp trong map, dày ở mép rồi thưa dần tới hết ở 12 u. Chỉ đặt ở lớp nền và tiền cảnh, vì vật ở L1 trông như chạm được. Càng ra xa càng thấy vực | Dùng lại |
| ENV-60 Dải bụi chảy ngược | Lặp ENV-44 thành nhiều vệt so le, đầu đậm hướng về map, kèm ENV-21 và ENV-07 thu nhỏ trôi cùng chiều. Càng ra ngoài vệt càng dày và càng nhanh, để người chơi thấy sức đẩy trước khi bị đẩy. Phía sau là vực và vành tàu ENV-08 | Dùng lại |

## 4. Khối nào dùng hình nào

### 4.1 Bộ texture

| Bộ | Dùng cho | Hình vẽ mới | Vì sao tách hay gộp |
|---|---|---|---|
| ENV-03 Vỏ tàu mẹ | Vách, khối góc, Rạn vụn | 2 | Cùng một con tàu. Rạn vụn khác đi nhờ đá xếp trên nóc |
| ENV-02 Khoang lộ khung | Tạm bỏ, khối giữa đường bay dùng ENV-03 | 0 | Khung lộ trái lời Lead giảm đổ nát. Hai loại khối cùng luật va chạm nên không mất thông tin chơi |
| ENV-12 Vỏ Ember | Station Ember | 2 | Mốc cố định, phải sạch và ấm |
| ENV-18 Vỏ Cinder | Station Cinder nhìn từ ngoài | 0, chỉnh lại 2 | Cùng họ với Ember nên lấy lại hình |
| ENV-41 Vách đá | Ba khối đá hình hộp ở G-M05 | 1, chỉnh lại 1 | Xem mục 4.3 |

Ở bảng 4.2, mọi khối ghi cột ENV-02 dùng hình ENV-03 cho tới khi Lead mở lại ENV-02.

### 4.2 Bảng gán vật cản

Mọi vật cản đều gán được. V1, V2... là mã vật cản trong từng chunk ở `greybox-map.json`. Chunk là một khoảnh map 40 x 24 u.

| Chunk | ENV-03 | ENV-02 | ENV-07 | ENV-15 | ENV-18 | ENV-41 |
|---|---|---|---|---|---|---|
| AN-EMBER | - | - | V3, V4 | V1, V2 | - | - |
| AN-CINDER | V1, V3 | - | - | - | V2, V4, V5, V6 | - |
| G-M01 | V6, V7 | - | V1, V2, V3, V4, V5, V8 | - | - | - |
| G-M02 | V1, V2, V3, V4, V7 | V5 | V6 | - | - | - |
| G-M03 | V1, V2, V3 | V4, V5 | V6 | - | - | - |
| G-M04 | V4, V5 | V1 | V2, V3 | - | - | - |
| G-H01 | V1, V2, V3, V4, V5, V6, V7 | - | - | - | - | - |
| G-H02 | V1, V2, V3, V4, V5, V6 | V7, V8 | - | - | - | - |
| G-O01 | V1, V2, V3 | V4, V5, V6, V7 | - | - | - | - |
| G-X01 | V1, V2, V3, V4, V5, V6 | V7, V8, V9, V10 | - | - | - | - |
| G-X02 | V1, V2, V3 | V4, V5, V6, V7 | - | - | - | - |
| G-X03 | V1, V2, V3 | V4, V5 | - | - | - | - |
| **Map dự phòng** | 42 | 20 | 12 | 2 | 4 | 0 |
| G-M05 | V9 | - | V4, V5, V6, V7, V8 | - | - | V1, V2, V3 |
| G-H03 | V1, V2, V3, V4, V5, V6 | V7 | - | - | - | - |
| G-O02 | V1, V2, V3, V4, V5, V6 | - | V7, V8 | - | - | - |
| G-O03 | V1, V2, V3 | V4, V5, V6, V7 | - | - | - | - |
| G-T01 | V1, V2, V3, V4, V5, V6 | V7, V8 | - | - | - | - |
| G-T02 | V1, V2, V3, V4, V5, V6 | V7 | - | - | - | - |
| **Cả kho** | 70 | 28 | 19 | 2 | 4 | 3 |

Đợt 2, khối G-M02:V5 đổi từ ENV-02 sang ENV-37, khối G-M04:V1 đổi sang ENV-38.

| Đếm bằng script | Map dự phòng | Cả kho 18 chunk |
|---|---|---|
| Vật cản | 80 | 126 |
| Hộp xác tàu, hộp đá, trụ tròn | 68, 0, 12 | 104, 3, 19 |
| Tổ hợp cỡ, cao, góc | 66 | 97 |
| Hộp xoay lệch lưới, không gắn mảnh chắp | 6 | 10 |

Lệch giữa hình và vùng va chạm:

| Kiểu | Lệch |
|---|---|
| Khối hộp | 0 theo cách dựng, vì code ép texture đúng cỡ, đúng góc |
| Thiên thạch | Bề ngang 0 vì phóng đúng bán kính, từ 60% đến 100% cỡ gốc. Chiều cao lệch tối đa 0,2 u |
| Phần Art vẽ nhô ra | Tối đa 0,25 u, theo quy cách |

### 4.3 Ba khối đá hình hộp ở G-M05

V1 (9,6 x 6 u), V2 (3 x 12 u) và V3 (6,5 x 6 u) là đá nhưng hình hộp, cao 2 u, nằm sát rìa tây của chunk. ENV-07 không phủ được. Đề xuất vẽ **một** texture đá liền mạch, mặt bên cắt ra từ chính nó.

| Cách | Hình vẽ mới | Nhận xét |
|---|---|---|
| **Một texture, cắt dùng cho mặt bên** | 1 | Đá không có hướng trên dưới, code đã tự làm tối hai mặt bên. Đề xuất |
| Hai texture riêng | 2 | Đẹp hơn một chút, không đáng một hình |
| Dùng ENV-03 | 0 | Vịnh đá biến thành vách tàu, mất nét nhận ra |
| Xếp nhiều ENV-07 | 0 | Bờ đá lồi lõm, lệch vùng va chạm quá 0,25 u |

G-M05 không có trong map dự phòng nên việc này để đợt 2.

### 4.4 Mảnh chắp gắn vào đâu

Hai hình của ENV-04, một cho mép trái, một cho mép phải, cách gắn theo quy cách mục 3b. Mỗi khối tối đa một mảnh. ENV-05 và ENV-06 tạm bỏ.

| Mảnh | Trái | Phải | Góc | Gắn vào | Không gắn vào |
|---|---|---|---|---|---|
| ENV-04 Mép rách | Có | Có | | ENV-03, ENV-18, Rạn vụn | Ember |

### 4.5 Loại khối của greybox và món tương ứng

| Khối trong mô tả greybox mục 3 | Món |
|---|---|
| `Wreck` | ENV-03, cọc neo ENV-15, vỏ Cinder ENV-18 |
| `Asteroid` | ENV-07, riêng khối hộp ENV-41 |
| Vỏ trạm Ember | ENV-12, cửa khí ENV-13 |
| Rạn vụn | ENV-33 |
| Tường tàng hình | Đang thử thay bằng rìa mở, dùng ENV-34 và ENV-60. Chờ Lead bay thử |
| Recovery Corridor | ENV-17, đèn ENV-16 |
| Node SLV-101 đến 105 | ENV-21 đến 25 |
| H01, H02, H03 | ENV-28, ENV-29 và 30, ENV-31 và 32 |
| Recall Beacon, Oxygen Cache | ENV-26, ENV-27 |
| Cửa vào Cinder, cửa D1 đến D3 | ENV-19, ENV-49 |
| Người chơi, Driftlife | Ngoài phạm vi |

### 4.6 Rải mảnh L2 để không ra sàn nhà

Mảng L2 trong greybox to và khít, nhìn như sàn. Độ phủ giữ nguyên theo luật (25%, Ember Mooring 40%), chỉ đổi cỡ và cách rải. Số dưới đây là PROPOSED, chốt ở GD-095.

| Mục | Đề xuất |
|---|---|
| Cỡ mảnh | Cạnh dài 2 đến 3 u, viền gãy cả vòng, không dáng chữ nhật |
| Số mảnh mỗi màn | Khoảng 18,8, ở Mooring khoảng 30,1 |
| Khe | Mảnh cách nhau ít nhất 0,5 u, thấy L3, L4 bên dưới. Mooring phủ dày hơn nên khe hẹp hơn, chưa đo |
| Độ cao | Mảnh cạnh nhau lệch cao, trong khoảng -2,5 đến -1,5 u |
| Ngoại lệ | Sàn bến ENV-14 dưới cửa khí giữ là sàn liền |

## 5. Dùng lại

| Hình gốc | Làm gì | Ra món nào |
|---|---|---|
| ENV-07 | Phóng 60% đến 100% | Mọi thiên thạch tròn ở L1 |
| ENV-07 | Thu nhỏ, lật | Đá của L2, L0, cảnh ngoài rìa ENV-34 |
| ENV-44 | Lặp so le | Dải bụi chảy ngược ENV-60 |
| ENV-07 | Xếp trên nóc | Rạn vụn ENV-33 |
| ENV-09, 10, 11 | Lật ngang, thành 6 dáng | Mảnh xác L2 |
| ENV-09, 10, 11 | Phóng 2,5 lần, lật | Toàn bộ L3 ở đợt 1 |
| ENV-11, 43 | Thu nhỏ, tô gần đen | Tiền cảnh L0, dầm trần trong Cinder |
| ENV-08 | Lặp, lật, nghiêng nhẹ | Cung vành tàu mẹ |
| ENV-12 | Đổi tông, ám khói | Vỏ Cinder ENV-18 |
| ENV-24 | Bỏ lớp vết vỡ, thêm khóa | Hòm Seed ENV-52, kho gia cố ENV-53 |
| ENV-32 | Giảm độ đậm, cắt ngắn | Hơi báo trước của ống xì |
| ENV-28, 29, 30, 26 | Giữ nguyên | Hazard và Beacon trong Cinder |
| Tất cả | Đổi tint bằng code | Ba khu Gần, Giữa, Xa và ban đêm (Assets 65) |

So với ART-03: mảnh xác L2 giảm từ 8 xuống 5, vì L2 được lật. Mảnh L3 giữ 2, vành tàu giữ 1. Sáu thiên thạch còn 3 hình ENV-07 và 1 tảng quặng ENV-22, thiên thạch xa lấy ENV-07 làm tối. Phần thêm là texture, mảnh chắp và nền trời.

## 6. Chưa chốt và câu hỏi

| # | Việc | Đang làm tạm | Ai quyết |
|---|---|---|---|
| 1 | Bản web hiện chưa nhận hình cho H02, H03 và Corridor | Để ENV-17, 30, 32 vẽ cuối đợt 1 | Tech Lead |
| 2 | Món không có tọa độ trong JSON: ENV-13, 16, 33, 39, 40 | Vị trí đề xuất nằm trong bảng. Cần thêm dòng vào `LandmarkDecor` | GDM, gd-world |
| 3 | Mép đông và bắc của khối không có loại mảnh chắp nào. Vách phía nam và phía tây quay đúng hai mép đó về chỗ bay, nên cạnh ấy vẫn thẳng tắp | Xem ở đợt 0. Xấu thì thêm một loại mảnh cho mép sau | Lead xem, Tech Lead |
| 4 | Dáng Ember chờ Lead chọn ở ART-05 | Đợt 1 chỉ vẽ vật liệu, không vẽ dáng. Chọn dáng khác thì texture vẫn dùng được [GIẢ ĐỊNH] | Lead |
| 5 | Cửa khí Ember và miệng ống xì quay về phía khuất camera | Vẽ lưng và ánh sáng hắt | Art Lead |
| 6 | Hazard ART-13 đang để sau | Cần mở lại, hazard nằm trong lời Lead "đủ được object" [GIẢ ĐỊNH] | Art Lead, GDM |
| 7 | Rìa mở ở bắc, nam và hai bên trạm, thay tường tàng hình | ENV-34, ENV-60, không hình mới. Chờ Lead bay thử | Lead |
| 8 | Độ cao sàn Cinder và chỗ đặt ENV-55, 56, 57 | TBD | gd-world, mốc 2 |
| 9 | Bề rộng Corridor 6 u là số tạm | TBD-07. ENV-17 vẽ theo 6 u, đổi bề rộng thì phóng lại | GDM |
| 10 | Bộ ENV-12 dùng lại được cho vỏ Seed Station sau MVP hay không | Chưa tính | Sau MVP |
| 11 | SLV-101 thuộc Assets 38, dòng đó ghi phế liệu trôi ngoài map dùng cùng hình với icon | ENV-21 giữ dáng của icon nhưng vẽ xiên theo camera, vì icon nhìn thẳng | Art Lead |
| 12 | Mã ví dụ ở quy cách mục 5 (ENV-12_floor, ENV-20_used, ENV-30_left) không khớp món cùng mã ở đây | Theo mã của file này | Tech Lead sửa ví dụ |
| 13 | Style chờ ART-15 | Đợt 1 phác khối trước, lên màu khi ART-15 được duyệt | Art Lead |
| 14 | Cỡ nền trời. Rìa cũ cần 2832 x 1724 px. Rìa mở cho camera ra thêm 30 u thì cần 3176 x 1968 px, bản 2880 x 1728 bị thiếu | Lên màu ENV-01 sau khi Lead chốt rìa | Tech Lead sửa quy cách |

Chưa kiểm: chưa ghép thử hình nào vào web, nên số hình trên là theo đếm và suy luận, chưa ai nhìn thấy kết quả. Thời gian vẽ chưa ước.
