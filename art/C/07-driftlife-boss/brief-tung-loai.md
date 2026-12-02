# Brief từng loài MVP và boss Scrapmaw

Ngày 2026-11-27. Tài liệu tra cứu cho artist, không phải luật. Ký hiệu nguồn giống `danh-sach-loai.md` (`CB` là `combat-driftlife.md`, `MAP` là `map.md`, số sau là dòng). `bang-mau` là `art/C/04-bang-mau/cau-truc-bang-mau.md`, `sf1` là `art/C/02-style-frame/task-sf1-vanh-dai-ngoai.md`. Số đo, ngôn ngữ hình, cách vẽ trạng thái chung ở `ngon-ngu-hinh.md`.

**Kết luận:** Vẽ theo thứ tự Driftmoth, Arc Eel (cần cho style frame `sf1` bước 6, 7), rồi Sting Krill, Skitter Ray, cuối cùng Scrapmaw. Mỗi mục chia hai bảng: "GDD ghi" có nguồn, và "Gợi ý cho art" artist tự quyết. Trong GDD, không loài MVP nào làm được bằng đổi màu loài khác (mỗi loài một kiểu hành vi). Giảm tải nằm ở biến thể trong đàn, sprite dùng chung của boss, lớp phủ lưới (mục 6).

| Thứ tự | Loài | Ưu tiên tab Assets | Vì sao trước |
|---|---|---|---|
| 1 | Driftmoth | Highest (`Assets` 11) | `sf1` bước 6. Loài người chơi gặp đầu tiên (`CB` 106) |
| 2 | Arc Eel | Medium (`Assets` 14) | `sf1` bước 7. Cảnh "sáng lên sắp phóng điện" của style frame (`art/boi-canh-cho-art.md` 101) |
| 3 | Sting Krill | Highest (`Assets` 13) | Có đòn, cũng là con Scrapmaw phun |
| 4 | Skitter Ray | High (`Assets` 12) | |
| 5 | Scrapmaw | Medium (`Assets` 15) | Cần Sting Krill xong trước |

## 1. Driftmoth (DL-G01)

### GDD ghi

| Điều | Giá trị | Nguồn |
|---|---|---|
| Nhãn, cỡ, kiểu | MVP, cỡ S, Hiền, trôi thành đám | `CB` 20 |
| Ở đâu | Vành đai ngoài, quanh mảnh vỡ nhỏ, đàn 4 tới 6 con. Có cả trong hành lang C2 của Station Cinder | `CB` 53, `MAP` 206 |
| Hành vi | Trôi quanh mảnh vỡ, ăn bụi kim loại, không phản ứng với người. Bị đánh thì bơi ra xa 6 u | `CB` 189, 370 |
| Tốc độ | Trôi 1,5 u/s, bơi ra xa 3,0 u/s | `CB` 356 |
| Chỉ số | Sinh lực 10, vùng phát hiện 4 u, không có đòn | `CB` 316 |
| Vì sao người chơi quan tâm | Con nuôi đầu tiên, sinh phấn sinh học. Một phát Lao từ là hạ | `CB` 370 |
| Khoảnh khắc đầu | Một đám Driftmoth trôi quanh mảnh vỡ, người chơi bắn thử Lao từ, con trúng nổ ra mẫu mô | `CB` 106 |
| Màu | Hiền màu lạnh | `CB` 636 |
| Ảnh mẫu Lead duyệt | Đàn bướm phát sáng xanh ngọc | `art/boi-canh-cho-art.md` 98 |
| Style frame | Dáng tròn, màu lạnh, phát sáng, 3 tư thế trôi, thêm 1 bản đổi màu để thử biến thể bằng đổi hue | `sf1` 96 |

### Gợi ý cho art

| Mục | Gợi ý |
|---|---|
| Tham chiếu | Sea butterfly (thân tròn, đôi "cánh" là chân bơi), Sea angel (lõi màu thấy qua da trong mờ). Nguồn ở `ngon-ngu-hinh.md` mục 4 |
| Silhouette | Thân giọt nước nhỏ, một đôi cánh lớn rộng gấp 2 lần thân. Hai râu ngắn dày (râu mảnh sẽ mất ở 54 px). Không gai, không góc nhọn |
| Cỡ | Sải cánh 0,5 u, tức 54 px ở 1080p |
| Màu lớp 2 | Thân trầm, tối hơn nền tím chàm một bậc để tách bằng viền sáng. Gân cánh và lõi bụng phát quang xanh ngọc `#80C5C8` (chờ G5 về màu slot 2) |
| Màu lớp 1 | Không có vàng, đỏ ở bất kỳ trạng thái nào (không có đòn). Choáng: vòng xanh dương trên sàn |
| Chi tiết gắn với gameplay | Bụi sáng rơi nhẹ sau mỗi nhịp đập cánh: gợi "phấn sinh học" người chơi nhận khi nuôi (`CB` 370). Là hạt VFX, không vẽ vào sprite |
| Điểm báo đòn | Không có |

### Tư thế cần vẽ

| Hoạt ảnh | Nhãn | Tư thế chính | Ghi chú |
|---|---|---|---|
| Trôi | MVP | Cánh lên, cánh ngang, cánh xuống | Chính là 3 tư thế trôi của `sf1` bước 6. Phát quang thở chậm |
| Chạy | MVP | Cánh khép sát thân, thân chúi về hướng bay | Bơi ra xa 6 u khi bị đánh. Vệt bụi sáng phía sau |
| Choáng | MVP | Cánh cụp, thân lật nghiêng, trôi xoay chậm | Phát quang tắt về khoảng 30% |
| Bị hạ | MVP | Cánh tách khỏi thân, lõi tắt, bụi sáng tan | Không máu. Mẫu mô rơi ra là icon riêng viền trắng ấm |
| Ngủ | Sau MVP | Cánh xòe phẳng, thân rủ | |

Biến thể trong đàn: đổi hue khoảng 10 độ hai phía và đổi cỡ 0,9 tới 1,1 lần cho từng con, không vẽ thêm. Bản đổi màu của `sf1` bước 6 là để thử đúng việc này.

## 2. Arc Eel (DL-G05)

### GDD ghi

| Điều | Giá trị | Nguồn |
|---|---|---|
| Nhãn, cỡ, kiểu | MVP (chỉ hạ), cỡ M, Giữ lãnh thổ | `CB` 24 |
| Ở đâu | Vành đai ngoài, 1 con, neo ở xác có điện hoặc cạnh Cáp chập (H02). Mảnh Xác lớn và mảnh có H02 | `CB` 56, `MAP` 598 |
| Hành vi | Tuần quanh điểm neo. Thấy người thì Cảnh giác (quay mặt, đe dọa), người còn trong vùng 2 s thì đánh. Rời vùng lãnh thổ 10 u thì quay về | `CB` 191, 236 |
| Tốc độ | Tuần 2,0 u/s, đuổi 4,5 u/s | `CB` 360 |
| Chỉ số | Sinh lực 80, miễn choáng, ngưỡng mê 90, vùng phát hiện 7 u | `CB` 320 |
| Đòn 1: Lao cắn | Lao thẳng 5 u với 12 u/s, va chạm đầu, 8 Oxy. Báo trước 0,7 s, đánh 0,4 s, hồi 0,8 s, hồi chiêu 3 s, cần vé | `CB` 340 |
| Đòn 2: Phóng điện vòng | Tròn bán kính 2,5 u quanh thân, 15 Oxy. Báo trước 1,0 s, đánh 0,3 s, hồi 1,2 s, hồi chiêu 8 s, đòn vùng không cần vé | `CB` 341 |
| Miễn choáng | Dùi xung làm nó sáng thêm, kèm biểu tượng miễn | `CB` 374, 630 |
| Khắc chế | Đánh trong lúc hồi sau phóng điện, né vòng điện bằng lướt | `CB` 374 |
| Bắt sống | Ở MVP chỉ hạ. Bắt từ chương 2 khi Ngủ | `CB` 24, 374 |
| Khoảnh khắc đầu | Vài giây sau đám Driftmoth, một Arc Eel sáng lên báo trước rồi phóng điện, người chơi mất Oxy | `CB` 106 |
| Màu | Lãnh thổ có điểm đỏ hoặc vàng. Báo trước: thân sáng màu đòn | `CB` 620, 636 |
| Trạng thái thêm ở MVP | Súng lưới trúng con M thì quấn 2 s, giảm 70% tốc độ | `CB` 147 |
| Style frame | Dáng nhọn, dài. 2 trạng thái: bình thường và đang báo trước (thân sáng vàng). Nhìn 1 giây phải hiểu "sắp đánh" | `sf1` 97 |

### Gợi ý cho art

| Mục | Gợi ý |
|---|---|
| Tham chiếu | Electric eel (cơ quan điện dọc thân), Oarfish (vây lưng chạy suốt thân, chỉ lấy hình), Barbeled dragonfish (đầu, hàm, hàng photophore). Nguồn ở `ngon-ngu-hinh.md` mục 4 |
| Silhouette | Đường dài uốn chữ S, đầu to hơn cổ một chút, hàm dưới nhô. Vây lưng mảnh nằm sát khi tuần, dựng thành răng cưa khi Cảnh giác. Đuôi thon nhọn |
| Cỡ | Thân dài 2,0 u, tức 216 px ở 1080p. Chiều cao hình vẽ dưới 0,6 u |
| Màu lớp 2 | Thân xanh than sẫm, sáng hơn nền một bậc. Hai dải cơ quan điện dọc sườn và mắt phát quang xanh ngọc |
| Điểm báo đòn (lớp 1) | Lao cắn: một chấm nhỏ trầm ở hàm. Phóng điện vòng: dải điện dọc sườn. Đây cũng là "điểm đỏ hoặc vàng" của loài lãnh thổ: chấm nhỏ, trầm, đứng yên khi chưa báo trước (`bang-mau` 57) |
| Báo trước Lao cắn | Hàm sáng vàng hổ phách `#FFB020` rồi lan ra cả đầu và thân trong 0,7 s. Engine vẽ vệt hướng mờ trên sàn (`CB` 219) |
| Báo trước Phóng điện vòng | Dải sườn sáng dần rồi cả thân sáng, nhấp nháy nhanh dần trong 1,0 s. Engine vẽ viền vùng bán kính 2,5 u trên sàn. Màu vàng hay đỏ chờ G3. Nếu theo đề xuất ở G3 (đòn vùng là đỏ) thì dùng đỏ `#FF3B30` |
| Miễn choáng | Trúng Dùi xung thì bùng sáng xanh ngọc gần trắng trong một nhịp ngắn, không dùng vàng đỏ để không đọc thành báo trước |
| Tia điện | GDD chưa có màu (G11). Tránh xanh dương gần màu choáng |

### Tư thế cần vẽ

| Hoạt ảnh | Nhãn | Tư thế chính | Ghi chú |
|---|---|---|---|
| Trôi (tuần) | MVP | Thân uốn sóng ngang, vây lưng nằm | Là trạng thái "bình thường" của `sf1` bước 7 |
| Cảnh giác | MVP | Đầu ngóc về phía người, thân cuộn chữ S chặt, vây lưng dựng răng cưa, mắt sáng hơn | Không đổi sang vàng đỏ. Kéo dài 2 s |
| Báo trước Lao cắn | MVP | Thân co về sau như lò xo, hàm hé, hàm sáng vàng lan ra | Là trạng thái "đang báo trước" của `sf1` bước 7 |
| Lao cắn | MVP | Thân duỗi thẳng, hàm mở hết | Vệt chuyển động. Giữ màu đòn tới hết 0,4 s |
| Hồi Lao cắn | MVP | Thân thẳng chùng, hàm khép, phát quang về 50% | 0,8 s mở sơ hở |
| Báo trước Phóng điện vòng | MVP | Thân cuộn thành vòng gần kín quanh tâm, dải sườn sáng dần | Hình vòng trên thân báo trước hình vòng trên sàn |
| Phóng điện vòng | MVP | Thân bung ra, tia điện tỏa mọi phía | Tia là VFX |
| Hồi Phóng điện vòng | MVP | Thân duỗi mềm, dải điện tối hẳn | 1,2 s, lúc GDD khuyên đánh, phải đọc là đang yếu |
| Bị lưới quấn | MVP | Thân giãy chậm, cuộn nửa | Lưới là lớp phủ dùng chung (mục 6) |
| Bị hạ | MVP | Thân tách 3 tới 4 đốt, dải điện chớp hai lần rồi tắt | Không máu |
| Ngủ | Sau MVP | Thân duỗi thẳng trôi, vây lưng nằm | |

Đề nghị cho style frame: vẽ bản báo trước Lao cắn bằng vàng đúng như `sf1` bước 7, thêm một bản báo trước Phóng điện vòng bằng đỏ để Lead chọn khi trả lời G3. Cảnh phóng điện là cảnh `art/boi-canh-cho-art.md` 101 gợi ý.

## 3. Sting Krill (DL-G04)

### GDD ghi

| Điều | Giá trị | Nguồn |
|---|---|---|
| Nhãn, cỡ, kiểu | MVP, cỡ S, Đi bầy | `CB` 23 |
| Ở đâu | Vành đai ngoài, bầy 5 tới 8 con, không neo. Scrapmaw phun 2 con mỗi lần trong trận | `CB` 55, 399 |
| Hành vi | Bầy bỏ qua người tới khi một con bị đánh, rồi cả bầy trong 8 u lao vào từng con một theo vé | `CB` 193, 373 |
| Vé tấn công | Mỗi người 2 vé ở Vành đai ngoài, nên cùng lúc tối đa 2 con đánh một người, các con khác lượn quanh cách 4 u | `CB` 120 |
| Tốc độ | Trôi 2,5 u/s, đuổi 4,5 u/s, bỏ đuổi 12 u | `CB` 359 |
| Chỉ số | Sinh lực 10 mỗi con, vùng phát hiện 5 u | `CB` 319 |
| Đòn: Lao chích | Lao thẳng 4 u với 10 u/s, va chạm thân, 4 Oxy. Báo trước 0,7 s, đánh 0,4 s, hồi 0,6 s, hồi chiêu 4 s, cần vé | `CB` 339 |
| Vì sao người chơi quan tâm | Nuôi cần từ 2 con, cho vỏ giáp nhỏ | `CB` 373 |
| Màu | Điểm đỏ hoặc vàng chưa rõ có áp cho kiểu Đi bầy không (G4) | `CB` 636, `Assets` 13 |

### Gợi ý cho art

| Mục | Gợi ý |
|---|---|
| Tham chiếu | Mantis shrimp (tôm tít) là chính: thân nằm ngang nhiều đốt, đuôi quạt, mắt cuống, cặp móng gai gập trước đầu. Antarctic krill chỉ lấy photophore dưới thân và cách đi bầy dày. Artist chốt 2026-12-01 |
| Silhouette | Tôm tít nhỏ cách điệu thành sinh vật ngoài hành tinh. Nửa sau: thân dài thấp nằm ngang, đuôi quạt phẳng (không cong lên lưng, tránh đọc thành bọ cạp). Nửa trước là chỗ nhận diện: mai đầu thành mào nhọn có đường phát quang, hai móng liềm lớn cuộn hai bên đầu có hàng gai trong, vảy râu thành cánh buồm trong mờ có gân phát quang, mắt cuống có vạch sáng ngang, râu dài vuốt ra sau. Theo ảnh tôm tít artist gửi (`concept-hoan-thien/ref/tom-tit-nua-tren.png`), 2026-12-01 |
| Cỡ | Thân dài 0,4 u, tức 43 px ở 1080p. Nhỏ nhất trong 4 loài |
| Màu lớp 2 | Vỏ giáp đốt màu trầm, photophore bụng xanh ngọc nhạt hơn Driftmoth để hai loài không lẫn khi cùng màn |
| Điểm báo đòn | Đầu cặp móng gai. Nếu G4 cho loài Đi bầy có điểm thì đặt chấm nhỏ trầm ở đầu móng |
| Báo trước | Thân thu thấp, cặp móng gai giương ra sau tích lực, đầu móng sáng vàng rồi lan ra nửa thân trước trong 0,7 s, rồi lao thẳng. Vì vé giới hạn 2 con, người chơi chỉ thấy 1 tới 2 con sáng giữa khối tối của bầy: đúng là thứ cần đọc |
| Bầy | Một bầy phải đọc như một khối nguy hiểm trước khi đọc từng con (`art/boi-canh-cho-art.md` 100). Đổi hue nhỏ và cỡ 0,9 tới 1,1 lần cho từng con, các con đổi hướng gần cùng lúc |

### Tư thế cần vẽ

| Hoạt ảnh | Nhãn | Tư thế chính | Ghi chú |
|---|---|---|---|
| Trôi | MVP | Chân bơi quạt nhịp, thân hơi cong | |
| Báo trước Lao chích | MVP | Gập cong chữ C, ngòi chĩa về hướng lao | |
| Lao chích | MVP | Duỗi thẳng thành mũi tên | Vệt chuyển động |
| Hồi Lao chích | MVP | Trôi chậm, thân ngửa nhẹ | 0,6 s |
| Choáng | MVP | Cuộn tròn, chân co | |
| Bị hạ | MVP | Vỏ tách 2 mảnh, photophore tắt | Vỏ giáp nhỏ là vật rơi |
| Ngủ | Sau MVP | Duỗi thẳng, trôi ngửa | |

## 4. Skitter Ray (DL-G02)

### GDD ghi

| Điều | Giá trị | Nguồn |
|---|---|---|
| Nhãn, cỡ, kiểu | MVP, cỡ S, Chạy trốn | `CB` 21 |
| Ở đâu | Vành đai ngoài, 1 tới 2 con, không neo | `CB` 54 |
| Hành vi | Thấy người thì lướt ra xa nhanh hơn người chơi bậc 0, không bao giờ đánh | `CB` 190, 371 |
| Tốc độ | Trôi 2,0 u/s. Lướt 7,8 u/s trong 3 s, nghỉ 2 s | `CB` 357 |
| Chỉ số | Sinh lực 20, vùng phát hiện 6 u | `CB` 317 |
| Vì sao người chơi quan tâm | Đơn cảng Driftlife sống giá cao, nuôi ra màng. Khắc chế: Súng lưới, dồn vào góc mảnh vỡ, co-op người lùa người chặn | `CB` 371 |
| Ảnh mẫu Lead duyệt | Cá đuối phát sáng xanh ngọc, có chấm | `art/boi-canh-cho-art.md` 99 |

### Gợi ý cho art

| Mục | Gợi ý |
|---|---|
| Tham chiếu | Spotted eagle ray (thân thoi, chấm lưng, đuôi roi), Mobula (bơi bùng tốc độ) |
| Silhouette | Thoi dẹt, hai mép cánh nhọn ra sau, đuôi roi dài gấp rưỡi thân. Mép cánh mỏng trong mờ (gợi "màng" người chơi lấy được) |
| Cỡ | Sải cánh 0,9 u, tức 97 px. Ảnh mẫu vẽ to hơn nhiều (G7) |
| Màu | Màu lạnh. Thân trầm, chấm lưng phát quang xanh ngọc như ảnh mẫu. Không có vàng đỏ |
| Đọc nhịp chạy | Hai tư thế đối lập rõ: lướt là khép cánh thành mũi tên kéo vệt, nghỉ 2 s là xòe phẳng hết cỡ. Lúc xòe là lúc dễ bắn, phải đọc ngay |
| Điểm báo đòn | Không có |

### Tư thế cần vẽ

| Hoạt ảnh | Nhãn | Tư thế chính | Ghi chú |
|---|---|---|---|
| Trôi | MVP | Vỗ cánh sóng chậm, đuôi lượn. Gồm cả tư thế xòe phẳng lúc nghỉ 2 s | |
| Chạy | MVP | Khép cánh thành mũi tên, đuôi kéo thẳng | Vệt chuyển động dài |
| Choáng | MVP | Lật nghiêng thấy bụng, cánh cong lên | |
| Bị hạ | MVP | Cánh rách mép, chấm sáng tắt lần lượt | Không máu |
| Ngủ | Sau MVP | Cánh rủ, đuôi duỗi | |

## 5. Boss Scrapmaw (BS-1)

### GDD ghi

| Điều | Giá trị | Nguồn |
|---|---|---|
| Là gì | Boss chương 1, Driftlife làm tổ quanh lõi năng lượng | `CB` 39 |
| Ở đâu | Station Cinder, C6 Khoang máy sau cửa D1 (Cửa khóa nguồn). Phòng 16 x 12 u, cạnh dài đông tây, D1 ở cạnh tây | `CB` 434, 444, `MAP` 210, 622 |
| Vật trong phòng | Lõi năng lượng ở tâm (48, 6). 3 Neo xúc tu giữa vách bắc (48, 12), nam (48, 0), đông (56, 6), cách lõi 6, 6, 8 u. 2 Cáp chập. Vách đông sang C7 đóng tới khi boss kết | `CB` 447 tới 450, `MAP` 622 |
| Sinh lực | 600 một mình, 2 pha, mục tiêu 1 tới 2 phút | `CB` 399 |
| Hướng vẽ | Pha 1 một tư thế cuộn quanh lõi, không cần hướng. Pha 2 theo quy ước 3 hướng. Xúc tu Neo và Dây nối là sprite kéo giãn nằm trên mặt phẳng | `CB` 229 |
| Xúc tu | Neo và Dây nối không chặn đường bay, không gây sát thương khi chạm | `CB` 452 |
| Boss chung | Miễn Dùi xung và Súng gây mê. Chuyển pha theo Sinh lực, miễn sát thương 2 s, có báo trước rõ | `CB` 181, 183 |
| Chuyển pha (hình) | Boss gầm, màn tối viền, khung chậm 0,3 s. Tên boss hiện ở lần gặp đầu | `CB` 631 |
| Hitstop | Đứt Neo 4 tới 6 khung | `CB` 647 |
| Rơi | Hạ: Hạch thủ lĩnh Vành đai ngoài cộng 5 mô sinh học. Xua đi: Mẫu boss Vành đai ngoài cộng 2 mô | `CB` 80 |

Cơ chế từng pha, chép từ `CB` 399:

| Pha | Kéo dài | Thân | Đòn và sự kiện | Cách làm bất lực |
|---|---|---|---|---|
| 1 | Từ đầy tới khi đứt hết 3 Neo hoặc Sinh lực dưới 50% | Quấn quanh lõi, giữ bằng 3 Neo xúc tu trên vách. Thân chỉ nhận sát thương khi Choáng vì xúc tu quấn che thân | Quét xúc tu nón 120 độ tầm 4 u, 8 Oxy, báo trước 0,8 s, hồi chiêu 4 s. Phun 2 Sting Krill, hồi chiêu 20 s, tối đa 3 con sống | Bắn Lao từ vào một Neo, giữ 2 s để giật đứt. Mỗi Neo đứt thì Choáng 4 s |
| 2 | Tới khi hạ hoặc xua đi | Rời lõi, nhận sát thương mọi lúc, nối với lõi bằng một Dây nối (xúc tu dài, gốc cố định sát lõi). Đuổi người chơi, không phun bầy | Lao húc thẳng 5 u với 10 u/s, 10 Oxy, báo trước 1,0 s, hồi chiêu 5 s. Lõi phóng điện vòng bán kính 4 u mỗi 10 s, 8 Oxy, báo trước 1,3 s bằng lõi sáng dần và vòng đỏ trên sàn | Dụ boss vào vùng lõi lúc lõi sáng: dính phóng điện thì Choáng 6 s |

| Cách kết | GDD ghi | Hình GDD đã ghi | Nguồn |
|---|---|---|---|
| Hạ | Sinh lực về 0 bằng Lao từ | Con vật vỡ, nguyên liệu trôi ra | `CB` 399, 629 |
| Xua đi | Dây nối có 2 đoạn. Mỗi lần boss Choáng 6 s, Tương tác giữ 3 s ở gốc Dây nối (tầm 1,5 u) cắt 1 đoạn. Đoạn hai chỉ cắt được khi Sinh lực dưới 50%. Cắt đoạn hai thì boss bỏ đi | Đoạn đứt văng ra nằm trên sàn, Dây nối ngắn lại thấy rõ, hitstop 4 khung. Chưa cắt được thì gốc hiện dấu khóa, vòng giữ phím không chạy | `CB` 399, 632 |

GDD không có mô tả hình dáng, chất liệu, cỡ thân của Scrapmaw (G8).

### Gợi ý cho art: Scrapmaw là gì

Ý tưởng: một Driftlife dạng lươn có xúc tu, đã chui vào khoang máy, quấn lấy lõi năng lượng để hút năng lượng, và gắn phế liệu của trạm lên thân làm giáp. Tên ghép "scrap" (phế liệu) và "maw" (miệng lớn) nên hai thứ phải thấy ngay: lớp phế liệu và cái miệng.

| Mục | Gợi ý |
|---|---|
| Tham chiếu | Vampire squid (màng xúc tu trùm che thân), Decorator crab (gắn vật lạ lên vỏ), Lamprey (miệng tròn nhiều vòng răng). Nguồn ở `ngon-ngu-hinh.md` mục 4 |
| Cấu trúc | Thân lươn to, đầu là một miệng tròn kiểu giác hút. Quanh cổ có 3 xúc tu dài làm Neo và 2 xúc tu ngắn tự do để quét (tầm 4 u). Đuôi là một xúc tu dài cắm vào lõi: ở pha 1 nằm khuất trong khối cuộn, ở pha 2 lộ ra thành Dây nối. Như vậy "Xua đi = ngắt khỏi tổ" (`CB` 181) có lý do nhìn thấy được: cắt đuôi khỏi lõi là cắt nguồn ăn |
| Lớp phế liệu | Tấm vỏ trạm, ống, mảnh lưới tản nhiệt gắn chồng trên lưng, màu vỏ tàu Vành đai ngoài (đỏ kem be có rỉ, trầm, `bang-mau` 65). Không có viền trắng ấm để không bị đọc thành đồ nhặt được (`bang-mau` 16) |
| Phần sống | Thịt giữa các tấm phế liệu tối, phát quang xanh ngọc theo đường gân, sáng hơn khi gần lõi |
| Điểm yếu pha 1 | Bụng giữa khối cuộn. Bình thường bị 2 xúc tu ngắn và màng che kín. Khi Choáng thì màng mở ra lộ bụng phát quang, đây là lúc thân nhận sát thương |
| Cỡ | Pha 1 khối cuộn đường kính 4 u quanh lõi. Pha 2 thân dài 5 u không tính Dây nối, cao hình vẽ khoảng 2 u (`ngon-ngu-hinh.md` mục 2) |
| Điểm báo đòn | Quét: gốc 2 xúc tu ngắn sáng vàng (engine vẽ vệt nón trên sàn). Húc: vòng răng quanh miệng sáng vàng. Lõi phóng điện: lõi sáng dần chuyển đỏ, vòng đỏ trên sàn (GDD đã ghi đỏ). Màu theo G3 |
| Phun Sting Krill | GDD chưa có báo trước (G10). Gợi ý: họng phồng, phát quang xanh ngọc sáng dần 0,5 s rồi nhả 2 con |
| Màu phòng | Station Cinder theo đề xuất lớp 2 là nâu than, tia lửa cam (`bang-mau` 66). Tránh đèn đỏ hay vàng hổ phách trong phòng C6 vì trùng vòng đỏ của lõi và báo đòn (G12) |

### Gợi ý cho art: tư thế từng pha

Pha 1, một hướng vẽ (nhìn từ camera, đầu hướng về phía nam là phía người chơi thường đứng):

| Hoạt ảnh | Tư thế chính | Ghi chú |
|---|---|---|
| Cuộn quanh lõi (nghỉ) | Thân cuộn kín quanh lõi, lõi lộ một phần sáng ở giữa. 3 Neo căng ra bắc, nam, đông. 2 xúc tu ngắn và màng che bụng. Thân thở theo nhịp sáng của lõi | Số Neo còn lại (3, 2, 1) thể hiện bằng ẩn sprite Neo, không vẽ lại thân |
| Báo trước quét xúc tu | Một xúc tu ngắn giơ lên cong về sau, gốc sáng vàng | 0,8 s |
| Quét xúc tu | Xúc tu quét ngang theo nón 120 độ | |
| Hồi quét | Xúc tu rũ xuống sàn | |
| Phun Sting Krill | Đầu ngửa, họng phồng rồi há | Krill dùng sprite Sting Krill |
| Giật khi một Neo đứt | Cả khối cuộn giật về phía đối diện Neo vừa đứt, miệng há | Hitstop 4 tới 6 khung (`CB` 647) |
| Choáng 4 s | Màng và 2 xúc tu ngắn bung ra, lộ bụng phát quang, đầu gục | Vòng xanh dương trên sàn. Phải khác hẳn tư thế nghỉ vì chỉ lúc này đánh được |

Chuyển pha, một hướng vẽ:

| Hoạt ảnh | Tư thế chính | Ghi chú |
|---|---|---|
| Rời lõi, gầm, miễn 2 s | Khối cuộn bung, thân vươn ra khỏi lõi, miệng há rộng gầm, đuôi vẫn cắm lõi và kéo căng thành Dây nối. Thân phủ một lớp sáng mờ nhấp nháy suốt 2 s miễn sát thương | Neo còn lại khi sang pha 2 do Sinh lực dưới 50% làm gì: chờ G9. Gợi ý: Neo nhả khỏi vách rồi co về thân |

Pha 2, ba hướng vẽ (lên, xuống, ngang):

| Hoạt ảnh | Tư thế chính | Ghi chú |
|---|---|---|
| Bơi đuổi | Thân lươn uốn sóng, đầu đi trước, Dây nối kéo sau đuôi | Dây nối là sprite kéo giãn từ gốc sát lõi tới đuôi |
| Báo trước húc | Đầu thu về sau, thân cong cánh cung, vòng răng sáng vàng | 1,0 s. Engine vẽ vệt hướng trên sàn |
| Húc | Thân duỗi thẳng, miệng há | Vệt chuyển động |
| Hồi húc | Đầu lắc, thân chùng | Mở sơ hở |
| Dính phóng điện của lõi | Thân co giật, tia điện chạy trên các tấm phế liệu | Nối thẳng sang Choáng 6 s |
| Choáng 6 s | Nằm sấp, xúc tu duỗi, phế liệu trên lưng lệch | Vòng xanh dương. Gốc Dây nối lúc này tương tác được: gợi ý vòng trắng ấm ở gốc (màu "tương tác được", `bang-mau` 16), dấu khóa nếu chưa đủ điều kiện |
| Bị hạ | Phế liệu rụng khỏi thân thành vật trôi, phát quang tắt dần từ đầu tới đuôi, thân xẹp | Không máu |
| Bỏ đi (Xua đi) | Đoạn Dây nối cuối đứt, thân co lại, lùi ra mép phòng rồi khuất | Hướng rút đi chưa có trong GDD. Gợi ý: chui qua khe vách, không qua cửa D1 người chơi đang đứng |

Vật dựng trận (vẽ cùng đợt, sprite đứng yên hoặc kéo giãn):

| Vật | Trạng thái | Gợi ý |
|---|---|---|
| Lõi năng lượng | Nghỉ, sáng dần 1,3 s, phóng điện | Thiết bị của Seed Station, hình trụ có vòng tản nhiệt. Nghỉ phát quang xanh ngọc, báo trước chuyển dần sang đỏ |
| Neo xúc tu (x3) | Căng, bị Lao từ móc, đứt | Một đoạn xúc tu lặp kéo giãn cộng một đầu giác bám vào vách. Lúc bị móc: đầu giác sáng và rung. Lúc đứt: đầu còn bám vách, đoạn đứt co về thân |
| Dây nối | Căng đủ 2 đoạn, còn 1 đoạn, đoạn đứt văng ra sàn, gốc có dấu khóa | Dùng chung đoạn lặp với Neo. Giữa hai đoạn có một khớp phát quang để người chơi đếm được "2 đoạn". Đoạn đứt nằm lại trên sàn tới hết trận (`CB` 632) |

## 6. Giảm tải bằng đổi màu và dùng chung

GDD cấm vùng mới chỉ khác màu mà không có thứ mới (`bang-mau` 73), và 4 loài MVP khác kiểu hành vi, nên không loài MVP nào là bản đổi màu của loài khác. Những chỗ dùng được:

| Thứ | Cách | Nhãn | Nguồn hoặc lý do |
|---|---|---|---|
| Từng con trong đàn Driftmoth, bầy Sting Krill | Đổi hue khoảng 10 độ và cỡ 0,9 tới 1,1 lần bằng shader | MVP | `sf1` 96, `art/de-xuat-toi-uu-art.md` 13 |
| Sting Krill do Scrapmaw phun | Dùng nguyên sprite Sting Krill | MVP | Cùng loài (`CB` 180, 399) |
| Neo xúc tu x3 và Dây nối | Một đoạn xúc tu lặp kéo giãn, chỉ khác phần đầu | MVP | Sprite kéo giãn (`CB` 229) |
| Bị lưới quấn | Một lớp phủ lưới chung cho mọi loài M, L, co giãn theo khung sprite | MVP | Gợi ý, tránh vẽ lưới vào từng loài |
| Con S trong Lồng mẫu, con S bị Lao từ kéo | Dùng lại khung Trôi, Choáng | MVP | `danh-sach-loai.md` mục 3 |
| Choáng, Bị lưới quấn, Bị hạ chỉ vẽ 1 hướng | Từ 72 xuống 56 bộ hình cho 4 loài MVP | MVP | Cần dev xác nhận (`danh-sach-loai.md` mục 5) |
| Tempest Gulper từ Gulper | Cùng thân phóng to, đổi màu, thêm 2 túi khí bên sườn | Sau MVP | GDD gọi là "Gulper đầu đàn" và cơ chế đánh 2 túi khí bên sườn (`CB` 40, 400). Cặp duy nhất trong GDD làm được theo cách này |
| Con non trong khoang nuôi | Thu nhỏ khoảng 0,6 lần con trưởng thành | Sau MVP | `tram-va-cang.md` 520 |
| Shardbrood Queen và Hatchling | Cùng ngôn ngữ hình (mẹ con), không cùng sprite vì khác cỡ L và S | Sau MVP | `CB` 33, 34 |
| Lính The Wardens | Một rig Sennari, đổi lớp giáp | Sau MVP | `ho-so-nhan-vat.md` 126, phần nhân vật |
