# K18 và K13: ghi chú đợt gen v6

Ngày 2026-12-02. Gen bằng `C/_gen/gen_concept.py`, style ref mặc định là bản v6. Chỉ dựa chữ trong GDD và file art dạng chữ. Prompt từng ảnh lưu cạnh ảnh (`prompt-<tên>.txt`).

## Đợt 2 (mở lại sau khi duyệt dáng trạm K02 v3)

Dáng trạm: `../v6-k02-k03/k02-v3-1.png` (Ember khối vòm dẹt, 4 cánh pin, chảo ăng-ten, vòng cửa khí lớn ở đầu đông). Người dùng yêu cầu sơ đồ ghép đủ khoang vào dáng này, tuân thủ isometric và top-down 45 độ khi vào game.

| File | Là gì | Ref |
|---|---|---|
| `so-do-ember-v1-1.png` | Mặt bằng phẳng nhìn thẳng từ trên xuống, đủ 8 khoang theo `tram-va-cang.md` mục 2.6b, nằm trong đường viền vỏ k02-v3. Thiếu cửa nối KH02 | k02-v3, v6 |
| `so-do-ember-v2-1.png` | **Bản dùng, người dùng duyệt 2026-12-02** ("Sơ đồ trạm oke rồi triển khai tiếp"), làm khung cho K18. Như v1, thêm cửa nối giữa KH02 Cửa khí và KH04 Khoang neo (bằng `--edit`) | v1, v6 |
| `ember-cat-iso-v1-1.png` | Ember cắt mái nhìn isometric theo đúng mặt bằng v2, nội thất cơ bản ở trạng thái hỏng. Vách thấp, vỏ và vật liệu đồng bộ k02-v3, sáng và sạch hơn bản xám tối cũ, vẫn có dấu hỏng (đèn tắt, tấm nứt, mảnh vỡ, cáp, khung đỏ mép sàn, kính buồng nứt) | v2, k02-v3, v6 |

Số lần gen đợt 2: 3 ảnh (mặt bằng, sửa cửa, isometric), còn 1 trong trần 4. Không vẽ lại K13.

### Camera trong game: CHƯA CHỐT

Người dùng muốn tuân thủ isometric và top-down 45 độ khi vào game. Artist vẽ isometric, Lead chốt top-down 45 độ không xoay (2026-11-23). Mặt bằng không phụ thuộc camera. Bản cắt mái là isometric. Bản top-down 45 độ của cùng cắt mái chưa vẽ.

### Đối chiếu mặt bằng với GDD (`tram-va-cang.md` 2.6b, `map.md` dòng 560)

| Điều | Mặt bằng v2 | Khớp |
|---|---|---|
| Hành lang chính tây sang đông, Động cơ chính chặn đầu tây | Đúng | Có |
| Hàng nam: Cửa khí, Khoang neo, Buồng ngủ đông và Hồi sức, Xưởng, Kho | Đúng thứ tự tây sang đông | Có |
| Hàng bắc: Khoang liên lạc ở cột 3, bốn ô còn lại là Sau MVP | Bốn ô tối gạch chéo, mã KH09, KH08, KH10, KH11 | Có |
| Cánh cảng nối đầu đông: quầy 3 ô rồi 3 cửa neo thẳng hàng dọc mép bắc | Có, số 1, 2, 3 với vạch xanh lam, hổ phách, ngọc lam | Có (màu là gợi ý của art) |
| Hai nhánh bến 2 và bến 3 | Hai mấu xám mã KH12, phía bắc và nam | Có |
| Khung vỏ khoảng 40 x 24 u | Tỉ lệ vỏ khoảng 5:3, nhưng thanh 10 u trên ảnh là danh nghĩa (vỏ đo ra khoảng 60 u theo thanh). Cánh cảng dài khoảng 21 u theo thanh, GDD ghi 14 u | Lệch số đo, đúng hình |
| Cửa khí KH02 | GDD đặt ở nam cột 1 và mở ra hành lang. Ở đây KH02 nằm dưới khối động cơ nên không chạm hành lang, nối qua KH04 | Lệch nhẹ, cần GDM và gd-world xem |
| Vòng cửa khí lớn ở đầu đông của k02-v3 | Dùng làm cổng nối thân trạm với cánh cảng. Cửa khí ra ngoài chuyến bay là cửa tròn nhỏ ở cong tây nam KH02 | Giả định của art |
| Chảo ăng-ten | Đặt trên mái Khoang liên lạc KH06 | Giả định của art |
| Bốn nắp tròn trên mái k02-v3 | Hiểu là mái của buồng ngủ đông, 4 buồng đúng GDD | Giả định của art |

## Đợt 3 (người dùng duyệt sơ đồ: "Sơ đồ trạm oke rồi triển khai tiếp")

Khung chuẩn: `so-do-ember-v2-1.png` và `ember-cat-iso-v1-1.png`. Trần 5 lần gen, **đã dùng hết 5**. Camera: isometric cùng góc với `ember-cat-iso-v1`. Camera trong game (isometric hay top-down 45 độ của Lead) vẫn chưa chốt.

| File | Là gì | Trạng thái |
|---|---|---|
| `k18-iso-a-v1-1.png` | KH01, KH02, KH03, KH04, hai hàng HỎNG và HOẠT ĐỘNG, dải quy tắc ĐANG NÂNG CẤP (LV1, UPGRADING, LV2) | Isometric đúng góc, sáng sạch đúng. **Lỗi KH03** (xem dưới) |
| `k18-iso-b-v1-1.png` | KH05, KH06, KH07, KH13, hai hàng HỎNG và HOẠT ĐỘNG, kèm 2 ô khoang trống gạch chéo (Sau MVP, KH08 đến KH11) | Dùng được |
| `so-do-cinder-v1-1.png` | Mặt bằng Cinder, bản đầu. Ba mũi tên cửa trên vách C6 bị vẽ nhầm là cửa | Bỏ |
| `so-do-cinder-v2-1.png` | **Mặt bằng Cinder, bản dùng.** Sửa bằng `--edit`: ba mũi tên thành ba kẹp neo xúc tu ở vách bắc, nam, đông của C6, vách đặc | Dùng được |
| `cinder-cat-iso-v1-1.png` | Cinder cắt mái, trạng thái vỡ | **Lỗi camera** (xem dưới) |

### Lỗi còn lại, cần thêm lần gen (ngoài trần 5, chờ PO cho)

| # | Lỗi | Mức | Cách sửa |
|---|---|---|---|
| 1 | `cinder-cat-iso-v1`: gần như là mặt bằng phẳng có chút độ sâu, không phải isometric, không cùng góc với `ember-cat-iso-v1`. Nội dung phòng và cửa đúng | Cao | Gen lại 1 lần, nói rõ sàn hình thoi và hai vách xa như đã làm với K13 isometric, hoặc `--edit` từ `so-do-cinder-v2` với tả camera mạnh hơn |
| 2 | `k18-iso-a`: cột KH03 Kho vẽ đồ của Xưởng (bàn thợ, máy chế, giá dụng cụ) cộng vài kệ và thùng. Dải quy tắc nâng cấp vẽ trên cùng phòng này nên cũng sai nhãn. Ba cột còn lại đúng | Trung bình | Gen lại hoặc `--edit` chỉ cột KH03 và dải: Kho chỉ có kệ, thùng, xe nâng, lưới sàn |
| 3 | `k18-iso-a` KH02: nhìn như cửa hình tròn ở vách xa trái, cửa nối sang KH04 có mũi tên nhưng nhỏ | Nhẹ | Giữ |

### Đối chiếu Cinder với `map.md` 6.5 và `combat-driftlife.md`

| Điều | Mặt bằng v2 | Khớp |
|---|---|---|
| Hai dãy song song, vách giữa kín, chỉ thông ở lối nối đầu trái C2 (3 u) và ở C7 | Đúng. Lối nối C2 sang C3 có mũi tên | Có |
| Dãy nam: C1, C2, D1, C6. Dãy bắc: C3, C4, C5, C8. C7 chiếm cả hai dãy ở đầu đông | Đúng thứ tự | Có |
| C4 vách sập chặn C3 sang C5, không phá được | Một đống tấm đè, không có cửa | Có |
| C5 chỉ vào từ C8, không có cửa xuống dãy nam | Đúng, cửa C8 sang C5 ở đầu tây C8 | Có |
| C6 cửa tây là D1, vách C6 sang C7 kín | D1 nối C2 và C6. Vách C6 sang C7 đặc | Có |
| C6: lõi ở tâm, 3 neo xúc tu giữa vách bắc, nam, đông, 2 Cáp chập | Đúng, sau khi sửa. Hai Cáp chập ở góc trên trái và dưới phải sàn | Có |
| C3 và C5 dùng cùng kit, mỗi phòng hai buồng, một chạy một tắt | Đúng, cùng bố cục | Có |
| Beacon B1 ở C1, B3 ở C2 cuối đông, B2 ở C7 | Đủ ba ô beacon | Có |
| Khe M4 ở C3 (STY-101), khe M3 và V1 ở C7 | C3 có một khe trên vách trái. C7 có hai khe vách. Chưa gán nhãn M, V | Một phần |
| Nội thất 64 x 24 u, tỉ lệ 8:3 | Vỏ kéo dài 8:3 theo yêu cầu, **khác vỏ Ember 5:3 và khác vỏ ngoài 32 x 16 u của `map.md` dòng 563** (lệch B5 trong `boi-canh-cho-art.md`). Cần gd-world quyết phần vỏ ngoài | Lệch có chủ đích |
| Buồng chạy có hình người nằm trong kính | Cả hai buồng chạy (Ingrid, Linh) có bóng người mờ trong kính. Buồng tắt không có | Ghi nhận: kế hoạch cấm xác người và mặt người ở buồng tắt, buồng chạy không cấm nhưng nên xác nhận |

### Đối chiếu K18 isometric với `tram-va-cang.md`

- Mỗi khoang có đúng đồ riêng theo chức năng (trừ lỗi KH03 ở trên). HỎNG: đèn tắt, tấm nứt, mảnh vỡ, cáp, khung đỏ mép sàn. HOẠT ĐỘNG: đèn bật, vũng sáng cam, gọn. Khớp bảng "Hỏng, Hoạt động" của GDD.
- Đang nâng cấp: giàn giáo và thanh tiến độ như GDD ghi, khoang vẫn sáng và đủ đồ.
- KH13 Động cơ chính: năm vòng, chỉ vòng thấp nhất sáng khi hoạt động (MVP giai đoạn 1).
- KH07: 3 cửa neo số 1, 2, 3 với vạch xanh lam, hổ phách, ngọc lam (màu là gợi ý của art).
- Khoang Sau MVP (KH08 đến KH11): hai ô trống gạch chéo, một đóng một mở cửa.

## Đợt 4: ảnh tổng thể kiểu map gameplay (ưu tiên trước các việc K18 khác)

Góp ý người dùng: cần 1 ảnh tổng thể đủ ổn, giống map gameplay. Trần 3 lần gen, đã dùng 2 (gen và sửa).

| File | Là gì | Trạng thái |
|---|---|---|
| `ember-gameplay-v1-1.png` | 16:9 (1672 x 941), Ember cắt mái isometric cùng góc `ember-cat-iso-v1`, nền không gian tím chàm | Thiếu số 1, 2, 3 trên cửa neo, trạm sát mép ảnh (cánh pin trên và dưới gần chạm mép) |
| `ember-gameplay-v2-1.png` | **Bản dùng.** Sửa `--edit` từ v1: thu trạm còn khoảng 80 phần trăm chừa lề, thêm số 1, 2, 3 | Dùng được |

Nội dung bản v2:
- Khoang hoạt động (nội thất ấm, đèn bật): KH01 Buồng ngủ đông, KH02 Cửa khí, KH03 Kho, KH04 Khoang neo, KH05 Xưởng. Khoang chưa sửa (hỏng): KH06 Khoang liên lạc, KH07 Cảng, KH13 Động cơ chính. Bốn ô bắc Sau MVP đóng tối gạch chéo, hai mấu KH12 xám.
- Việt (cam, tay chống hông) đứng ở Xưởng cạnh bàn xưởng. Niamh (hồng tím) đứng ở Buồng ngủ đông cạnh các buồng. Đồ trạm trắng theo `../../05-nhan-vat/v6-k08/do-tram-v2-1.png`.
- Vật tương tác thấy được: buồng ngủ đông, bàn xưởng, màn liên lạc, kệ kho (kệ kho có viền sáng nhạt).
- Không HUD, không chữ ngoài số cửa neo. Lề không gian quanh trạm để chừa chỗ HUD.

Giả định về trạng thái (art tự chọn, GDM xem): mở Buồng ngủ đông, Cửa khí, Kho (có sẵn), Khoang neo, Xưởng, theo mốc SF3 trong kế hoạch (Khoang neo và Xưởng hoạt động). Khoang liên lạc, Cảng, Động cơ chính còn hỏng.

Soi với mặt bằng và GDD:

| Điều | Kết quả |
|---|---|
| Vị trí khoang khớp `so-do-ember-v2-1.png` (thứ tự tây sang đông, hàng nam, hàng bắc, cánh cảng) | Khớp |
| Động cơ chính chặn đầu tây hành lang, 5 vòng | Khớp |
| Cánh cảng nối qua vòng cửa khí lớn ở đầu đông, 3 cửa neo thẳng hàng dọc mép bắc, quầy 3 ô | Khớp |
| Mọi vật nằm trên sàn, không vật lơ lửng | Không thấy vật lơ lửng |
| Tỉ lệ người: cao khoảng bằng chiều dài một buồng ngủ đông, cao hơn bàn xưởng, bằng khoảng khe cửa | Hợp lý. Người nhỏ (khoảng 70 px cao ở khổ 1672 x 941), đọc được nhưng nhỏ, ở 1920 x 1080 khoảng 80 px |
| Thực tế GDD: 1 u là 108 px ở 1080p và Ember khoảng 40 x 24 u | Ở ảnh này trạm vừa trọn khung nên 1 u chỉ còn khoảng 30 px. Ảnh này là tổng quan, không phải khung camera thật. Camera chơi chỉ thấy khoảng 17,8 u ngang (`ky-thuat.md`) |
| Mức chi tiết và nét như trạm K02 v3 | Gần. Vẫn có đổ sáng mềm ở nền sàn, hơi chi tiết hơn v6 |
| Buồng ngủ đông ở hàng Hoạt động đều có nắp kính sáng, chưa thể hiện "1 buồng mở, 3 hòm" của lúc tỉnh dậy | Ghi nhận, ảnh là trạng thái khoang, không phải cảnh tỉnh dậy |

Lỗi còn lại: chưa có. Còn 1 lần gen trong trần đợt này.

## Ảnh đợt 1 (tờ rời, bản thử, không dùng tiếp)

| Mã | File | Nội dung |
|---|---|---|
| K18 tờ 1 | `k18a-v1-1.png` | KH01 Buồng ngủ đông, KH02 Cửa khí, KH03 Kho, KH04 Khoang neo. Mỗi khoang hai hàng: HỎNG và HOẠT ĐỘNG. Dải dưới là quy tắc ĐANG NÂNG CẤP (LV1, UPGRADING, LV2) vẽ trên Kho |
| K18 tờ 2 | `k18b-v1-1.png` | KH05 Xưởng, KH06 Khoang liên lạc, KH07 Cảng bến 1, KH13 Động cơ chính. Hai hàng HỎNG và HOẠT ĐỘNG |
| K13 (top-down) | `k13-v1-1.png` | Cinder: C1 lối vào (cửa khí hỏng), C3 khoang ngủ đông trái, C6 khoang máy. Dải dưới "SHARED KIT" so buồng, cửa khí, tấm vách của Ember và Cinder |

Số lần gen: 4 ảnh (3 top-down, 1 isometric K13). Đã chạm trần 4. Một lần chạy đầu lỗi 401 Unauthorized của Codex, 0 tool call, chạy lại ngay thì được. Không có quota.

## Quy tắc chung ĐANG NÂNG CẤP (đề xuất của art, GDD chỉ ghi "Giàn giáo, thanh tiến độ")

- Khoang giữ nguyên đèn và đồ bên trong, vì GDD ghi đang nâng cấp vẫn đủ chức năng cấp hiện tại.
- Giàn giáo cột mảnh có thanh chéo bao quanh khối khoang, thanh tiến độ chia đoạn nổi phía trên.
- Xong thì bỏ giàn giáo, khoang thêm một chi tiết nhìn thấy được (ở mẫu là thêm một hàng kệ và một thùng).

## Ngôn ngữ chung họ Seed Station (thống nhất với tờ K02 của phiên khác)

- Vách và sàn là tấm ghép có gân, cửa khí tròn hai cánh có vạch cảnh báo, buồng ngủ đông bo tròn nắp kín. Ember xám ấm, rỉ nâu, đèn cam nhỏ. Cinder xám than, bồ hóng, đèn xanh trắng lạnh.
- Hư hại ở Cinder để ngỏ nguyên nhân: bẻ cong, rách, mảnh vỡ, không có lỗ đạn hay vết cắt. Đúng luật mục 6 của kế hoạch.
- Hòm Cinder: buồng tắt chỉ có nắp kín và biển tên để trống, không vẽ xác người.
- Không dùng cặp trắng xương và lục acid.

## Camera

Người dùng chốt isometric ngày 2026-12-02 (nguyên văn: "Isometric"). **Khác Lead** (top-down 45 độ không xoay, 2026-11-23). Hướng concept của artist, trình Lead sau.

| Ảnh | Camera |
|---|---|
| `k18a-v1-1.png`, `k18b-v1-1.png`, `k13-v1-1.png` | Top-down 45 độ (bản đầu, giữ lại để so) |
| `k13-iso-v1-1.png` | Isometric: sàn là hình thoi, thấy hai vách xa, vật thấy mặt trên và hai mặt bên |

K18 chưa có bản isometric: trần 4 lần gen chỉ còn 1 lần, đã dùng cho K13. Cần thêm 2 lần gen (k18a và k18b isometric) nếu PO muốn. Prompt gốc có sẵn trong thư mục, chỉ thay đoạn CAMERA.

## Chỗ khác GDD hoặc GDD chưa ghi (cho Art Leader và GDM)

| # | Chỗ | Ghi chú |
|---|---|---|
| 1 | "8 khoang Ember" | Lấy 8 khoang MVP theo `boi-canh-cho-art.md`: Buồng ngủ đông, Cửa khí, Kho, Khoang neo, Xưởng, Khoang liên lạc, Cảng, Động cơ chính. Bảng danh mục GDD ghi 7 khoang có ở chương 1 (KH01 đến KH07) cộng KH13 giai đoạn 1 |
| 2 | Vị trí khoang trên mặt bằng | GDD cho Động cơ chính chặn đầu tây hành lang, Cảng ở cánh đông. Tờ này vẽ từng khoang rời, không vẽ ghép mặt bằng nên chưa kiểm vị trí tương đối |
| 3 | Cảng KH07 | Vẽ như một phòng có 3 cửa neo số 1, 2, 3 thẳng hàng dọc vách bắc, quầy 3 ô và băng chuyền ở phía trước. GDD tả cánh cảng là hành lang bến dài 14 u, tàu cập từ phía trên màn hình. Khối ở đây chỉ để thấy ngôn ngữ vật liệu, chưa đúng tỉ lệ. Màu cửa neo (xanh lam, hổ phách, ngọc lam) là gợi ý của art, GDD chưa chốt màu, chỉ yêu cầu khác nhau cả độ sáng |
| 4 | Động cơ chính KH13 | Năm đoạn vòng xếp chồng thể hiện 5 giai đoạn. Chỉ đoạn thấp nhất sáng khi hoạt động, theo "MVP giai đoạn 1". Hình khối là đề xuất của art |
| 5 | Màu đèn buồng chạy ở Cinder | GDD ghi buồng chạy là "đèn nhịp chậm, bíp đều", chưa ghi màu. Tờ này dùng xanh lơ nhạt. Màu đèn khi buồng về trạm "đổi màu" chưa chốt |
| 6 | Màu cột Recall Beacon ở C1 | GDD ghi "cột sáng", chưa ghi màu. Tờ này dùng trắng lạnh |
| 7 | C6 tổ boss | Vẽ ba neo xúc tu ở giữa vách bắc, vách đông và vách nam (vách nam là mép cắt thấp), mỗi neo có rễ mềm trùng. Quanh lõi có ổ dây và phế liệu quấn. Chưa vẽ thân Scrapmaw, để K14. Hai Cáp chập ở góc trên trái và dưới phải sàn, xa lõi. Cửa D1 ở vách tây. Chưa vẽ đường kính vòng đỏ báo đòn vì đó là VFX |
| 8 | C1 lối vào | Vẽ phần bên trong cửa khí hỏng và beacon B1. Chưa vẽ vỏ ngoài xác Cinder nhìn từ Ember Mooring, vì đã có ở tờ K02 |
| 9 | C3 | Có đủ hai buồng (Ingrid chạy, một buồng tắt M1), khe nhật ký M4 trên vách trái, lối nối 3 u ở vách nam bên trái, vách sập C4 bên phải. C5 dùng lại bố cục này theo kế hoạch |

## Lỗi còn lại (chưa sửa, hết lượt gen cần thiết)

| # | Lỗi | Mức |
|---|---|---|
| 1 | Ba tờ vẽ có đổ sáng mềm và vết bẩn kết cấu, không phẳng một tông bóng như v6. Đọc được hình khối nhưng lệch "màu phẳng, không gradient". Nếu PO muốn đúng v6 thì sửa bằng `--edit` hoặc gen lại có chỉ dẫn mạnh hơn | Trung bình |
| 2 | Nét viền đậm và mật độ chi tiết cao hơn nét mảnh của v6 | Nhẹ |
| 3 | Chữ nhãn tờ K13 dải dưới do máy thêm (ví dụ "Ember Cryo Pod"), prompt không yêu cầu | Nhẹ |
| 4 | Trong tờ K18 hàng HOẠT ĐỘNG cả 4 buồng KH01 đều là pod, chưa phân "1 mở, 3 hòm" như lúc tỉnh dậy. Đây là trạng thái phòng, không phải cảnh tỉnh dậy | Ghi nhận |
