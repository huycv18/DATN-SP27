# Lịch sử các bản web

Dựng tự động bằng `tools/lich-su-ban.py`. Mới nhất ở trên. "Người chơi thấy" lấy từ ghi chú bản, chỉ ghi dòng mới so với bản trước.

## Bản 128, 2026-12-26 19:13 (649d8d84)

**Người chơi thấy**

- Nhạc vào không còn làm khựng hình, nhẹ máy hơn khi bay ngoài không gian
- Bay tới cửa Station Cinder đỡ khựng trên máy không có card đồ họa

<details><summary>6 thay đổi mã và số</summary>

- b5378f03 Nhạc nền: trang nghe thử có bảng điều khiển, lớp Nhà bớt to (GD-140)
- 70052ec4 GD-136: Ingrid và Linh có vùng chặn 0,45 u không bịt lối, chân dung cắt ngang đáy khung chữ
- 280640e1 Không card: cầm dụng cụ bậc 2 thì tay đúng hình bậc 2 (đợt 51)
- 154d04b9 Nhạc nền chặng 2: lớp Nhà, dàn trạm theo khoang, Oxy thấp, lớp Nguy hiểm, sáu câu nhấn (GD-140)
- 2985bc55 Nhạc nền: tiếng vang bằng vòng trễ thay ConvolverNode, bớt chừng 60 MB bộ nhớ và hết khựng lúc mở bài (GD-140)
- 1ef27be8 Không card: bay tới cửa Cinder bớt khựng, khung nặng nhất từ 70 tới 92 còn 47 tới 55 ms CPU (GD-130)

</details>

## Bản 127, 2026-12-26 18:57 (c56ae926)

**Người chơi thấy**

- Có nhạc nền: trong trạm ấm và thong thả, ngoài không gian thưa và rộng, càng bay xa càng dày thêm. Chỉnh to nhỏ ở thanh Nhạc trong Cài đặt
- Nói chuyện trong trạm giữ nguyên căn phòng đang đứng, chỉ hiện chân dung và khung chữ
- Bay đêm thấy rõ đá, xác tàu và vách phải tránh, nét vẽ giữ nguyên
- Station Cinder: sàn không hiện trễ khi máy đang bận

<details><summary>6 thay đổi mã và số</summary>

- 445b87d4 GD-139: mái tàu lớn đêm chỉ nhỉnh hơn nền, xác tàu vốn tối không tối thêm (bản 127)
- 7c4333e1 Nhạc nền chặng 1: game tự chơi bản A từ nốt, lớp theo khu, khoảng lặng, qua cửa khí (GD-140)
- 95d8145c Nền phòng Cinder không về trễ khi máy quá tải: bóp CPU 4 lần vẫn 0 khung thiếu sàn (GD-130)
- 6fa82b47 GD-139: vật cản ban đêm giữ hình gốc tối nhẹ, bỏ lớp phủ xanh làm mất nét (bản 127)
- d0d828e6 GD-135: đóng World Map thì thu tấm ảnh về 0 ngay, khỏi nằm trong bộ nhớ đợi trình duyệt dọn
- 51292f92 GD-135: thả tấm bản đồ cũ ngay khi dựng lại ảnh, khỏi nằm trong bộ nhớ đợi trình duyệt dọn

</details>

## Bản 126, 2026-12-26 18:24 (6c2cd77c)

**Người chơi thấy**

- Ingrid và Linh sống trên trạm: cứu về là thấy đứng ở khoang của mình, lại gần bấm E để nói chuyện
- Chẩn đoán tàu phải nhìn kỹ sóng mới ra module lỗi. Vá vỏ thấy rõ người đang đứng đâu
- Hết khựng ngay sau khi vào Home, chọn Niamh rồi vào chơi ngay là thấy đúng người

<details><summary>11 thay đổi mã và số</summary>

- b0d59d5c GD-136: thoại trong trạm giữ cảnh phòng đang đứng, tối 30%, camera nhích khỏi khung chữ, bỏ tranh toàn cảnh cũ
- 86edd571 Cú bấm đầu ở Home có tiếng: gói bo-home.json tải ngay khi Home đủ hình, và được đóng vào gói Artifact (GD-135)
- 4c3553af Âm: tiếng bấm ra gói bo-home.json tải sớm, cú bấm đầu được phát bù trong 0,3 giây (GD-135)
- 3f8bb822 GD-139: ban đêm vật cản sáng ít nhất 1,6 lần nền, mép trên có ánh hắt
- 73f13904 GD-136: hình Ingrid và Linh nét hơn, thu ô mượt chất lượng cao và đặt trúng điểm ảnh
- 51176704 GD-136: Ingrid và Linh giữ màu và viền dưới lớp đèn như người chơi, chỗ đứng ở Buồng ngủ đông tách ra để ô Nói chuyện không che người kia
- 7fc8c600 GD-136: nối hình ART-83 của Ingrid và Linh, viền chung cả người, chỗ đứng theo ảnh duyệt, ô Nói chuyện nổi trên đầu họ
- 4129aa2e Chọn người kia rồi vào chơi ngay không còn khối trụ: hình người đó tải trước mọi thứ khác sau Home, tấm chưa về thì mượn tấm đã có (GD-129)
- 58a810f5 Dịch vụ tàu: sóng chẩn đoán phải nhìn mới ra, dấu vá vỏ lùi về phía tàu không che người (GD-137)
- 8ada7074 GD-136: vẽ Ingrid và Linh theo khuôn ART-83 (thân dưới đứng yên, thở, động tác, hướng trước sau), hai file tạm
- 47319e33 Vũ khí dựng mỗi khung một món, hết khựng ngay sau Home (đợt 51)

</details>

## Bản 125, 2026-12-26 17:48 (df12d1ec)

**Người chơi thấy**

- Cảng: ba dịch vụ tàu có ba cách chơi. Nạp năng lượng canh thả đúng vùng sáng, vá từng điểm hở trên thân tàu, tìm module lỗi
- Nâng cấp ở Xưởng là đổi ngay hình dụng cụ cầm trên tay
- Mở trang tới Home nhanh hơn khoảng 1 giây ở mạng 20 Mbps
- Cỡ chữ 125% hết đè ở Kho, Shop, Xưởng, Sổ tay, Báo cáo
- Một tiếng bị gọi dồn dập thì tự nhỏ lại, không còn thành tiếng rít

<details><summary>9 thay đổi mã và số</summary>

- c27e55ac Bản 125: ba dịch vụ tàu, thẻ đơn Dock 2 không còn nằm dưới ô Tally, chữ dịch vụ trong strings.tsv
- 3a0405aa Lỗi mở trang nói tiếng Việt, không hiện "Failed to fetch" (đợt 51)
- 2ae47e47 GD-136: Ingrid và Linh đứng ở khoang của mình trên trạm, nói chuyện được (hình tạm)
- 10afa6cd Tới Home nhanh hơn khoảng 1,1 giây ở 20 Mbps: chỉ chờ một tấm hình nhân vật, thư viện 3D và icon nạp sau Home (đợt 51)
- a890c4d0 GD-137: ba dịch vụ tàu, mỗi dịch vụ một cách chơi (nạp năng lượng, vá vỏ, chẩn đoán)
- d2fb76d3 Hình phẳng bậc 2 cho máy không card, sáu món (đợt 51)
- 1b73c0d5 Vũ khí bậc 2 cầm trên tay đúng dáng bậc 2, sáu món (đợt 51)
- bf1bfd8e Chữ 125%: dòng báo rộng theo cỡ chữ, hết đè lên khung ở Kho, Shop, Xưởng, Sổ tay, Báo cáo
- 29f63c92 Đợt 51: tiếng dồn không còn thành tiếng rít

</details>

## Bản 124, 2026-12-26 17:11 (48464b25)

**Người chơi thấy**

- Trả lại tiếng thép rên, va xa và tiếng thở lúc bay ngoài không gian

<details><summary>1 thay đổi mã và số</summary>

- b4e83ae1 Trả lại tiếng thép rên, va xa, tiếng thở và mức âm cũ ngoài không gian (GD-127)

</details>

## Bản 123, 2026-12-26 17:05 (25c5ff7a)

**Người chơi thấy**

- Hết tiếng rít kéo dài sau khi bắn trúng Driftlife, bắn trúng con nào thì đúng con đó mất máu

<details><summary>1 thay đổi mã và số</summary>

- 1a8bfa27 Sửa tiếng trúng đòn kêu mãi: hai đàn Driftlife trùng mã ở ranh hai khu (GD-127)

</details>

## Bản 122, 2026-12-26 16:29 (e2ddc031)

**Người chơi thấy**

- Ra ngoài không gian nghe êm hơn
- Hết khựng khi từ Station Cinder bay ra ngoài, ra bến và bay tới Cinder nhẹ hơn
- Ember có 16 mảnh vỡ trôi ở tầng giữa, ban đêm bóng nhân vật rõ hơn
- Bấm vào chơi là thấy trạm ngay, không còn chờ khi mạng chậm
- Gói nhẹ hơn: file Demo từ 69 còn 48 MB

<details><summary>5 thay đổi mã và số</summary>

- 19737e25 Ngoài không gian nghe êm: bỏ tiếng thép rên, chỉ nghe thở khi Oxy dưới 50%, hạ bộ đẩy và cửa khí (GD-127)
- 0f8b3e79 Hết khựng lúc từ Cinder ra lại ngoài, ra bến và bay tới cửa Cinder nhẹ hơn (GD-130)
- 48e316c9 Bấm vào chơi là thấy trạm ngay: Home che kín thì không vẽ cảnh bên dưới, hình trạm tải trước bến và Cinder (GD-134)
- 95c251c0 GD-133 bản 122: bóng người trên sàn đậm như 121, máy không card giảm mảnh khu Xa
- 9d3772e1 GD-133 bản 122: mảnh trôi dùng 16 hình ART-82, vệt sáng đêm dưới bóng, bật lại mảnh

</details>

## Bản 121, 2026-12-26 15:18 (4d8a74eb)

**Người chơi thấy**

- Mở trang có ba tranh đổi ngẫu nhiên, thanh phần trăm và mẹo chơi, vào Home là đủ hình
- Ngủ có màn chuyển ngày, báo Đã lưu. Bỏ qua pha có dải báo đổi buổi
- Đổi nơi mà phải chờ hình thì hiện logo và thanh chạy thay cho màn đen
- Ember: thấy bóng nhân vật rơi xuống tàu lớn bên dưới, sinh vật lớp sâu sáng rõ hơn

<details><summary>4 thay đổi mã và số</summary>

- 526de364 Tắt mảnh trôi tầng giữa chờ hình mới ART-82, ghi chú bản 121 (GD-133)
- 31426db3 GD-133: mảnh trôi ra khối, bóng tàu lớn vẽ đúng chỗ và đậm hơn, bóng đàn nhạt hơn bóng người
- c79aa5a0 Màn splash kèm loading, tranh đổi ngẫu nhiên, màn chuyển ngày khi ngủ, logo chờ thay màn đen trơn (GD-134)
- 985fd9b3 GD-133: mảnh trôi tầng giữa, bóng nhân vật trên sàn tranh và tàu lớn, đàn lớp sâu sáng và dày hơn

</details>

## Bản 120, 2026-12-26 13:19 (7e0a88c4)

**Người chơi thấy**

- Ember có đàn sinh vật và bóng Skitter Ray bơi ở lớp sâu dưới chân
- Station Cinder: khối sập nối liền phòng C3 và C5, hai trụ cổng vòm phòng C1 sạch, hết cụm van lơ lửng, vách ẩn thì đèn trên vách ẩn theo
- Đỡ khựng khi bay tới Station Cinder trên máy không có card đồ họa

<details><summary>4 thay đổi mã và số</summary>

- 2a91e699 Đèn gắn trên vách ẩn thì ẩn cùng vách, ghi chú bản 120 (ART-68, GD-130, GD-132)
- fb1d8fbd Hình sàn luôn được giải nén trước, đổi nơi thì thả ngay hình nơi cũ, hình vật rời quanh bến đủ rồi mới sáng màn (GD-130)
- 14397e72 Qua lại sáu phòng Cinder không còn khung nào thiếu hình (GD-130)
- 77a8dfc6 Không card: bay tới cửa Cinder hết cú khựng 0,2 giây (GD-130)

</details>

## Bản 119, 2026-12-26 11:08 (153b3021)

**Người chơi thấy**

- Mượt gấp đôi trên màn hình tần số cao: mức Tự động từng chạy nửa nhịp dù máy còn dư sức
- Đèn trên sàn Cảng và bến không còn vẽ đè lên người, đèn phòng sau không còn sáng xuyên vách ở Station Cinder
- Station Cinder: phòng C6, C7 hết cảnh đồ vật vẽ đè lên vách phòng bên

<details><summary>8 thay đổi mã và số</summary>

- d448b500 Bản 119: mức Tự động chạy đủ nhịp màn hình, từng về nửa nhịp trên máy còn dư sức (GD-130)
- eccfab16 Thêm nong.thaCu(luc): đổi nơi thì thả ngay hình và canvas phụ không còn dùng, cả hình đang giải nén dở (GD-130)
- bbdffd2b GD-132: đánh dấu vật cảnh cho hai màu đàn lớp sâu
- b47eff24 Lúc vừa ra bến bớt 138 MB canvas: viền và bản pha màu ra khỏi màn là thả ngay khi quá trần (GD-130)
- 311dcff8 GD-132: đàn tránh boong phẳng sáng, đàn đầu chuyến đậm hơn, Skitter Ray to và chậm hơn
- 95ddd7af GD-132: đàn lớp sâu ra dáng bướm, thêm bóng Skitter Ray, đường bơi chọn qua chỗ hở (chờ duyệt hình)
- 8286731f Đèn sàn không còn vẽ đè lên người, đèn phòng sau không còn sáng xuyên vách phòng trước, thước chung đo bộ nhớ hình (GD-130, ART-68)
- 984862ef Đêm đã ổn định thì chỉ giữ bản pha đêm, thả hình gốc, sang ngày nạp lại dần (GD-130)

</details>

## Bản 118, 2026-12-26 10:22 (3a5bda99)

**Người chơi thấy**

- Thêm 25 tiếng: cửa mở đóng, Fabricator, dụng cụ cắt và tiếng quái
- Station Cinder: phòng C2 giữ khung cửa khi cửa mở, hết đồ lơ lửng trên vách, hết quầng sáng lạc trên đỉnh vách
- Đỡ tốn bộ nhớ card đồ họa lúc đang bay, vào Cinder êm hơn trên máy không có card

<details><summary>10 thay đổi mã và số</summary>

- 09973b9a GD-132: đàn lớp sâu về đúng thứ tự dưới sàn và sương, trôi chậm khi giảm chuyển động
- d8d864c2 Bản 118: tắt đàn sinh vật lớp sâu chờ duyệt hình, bảng tin
- 9b29d9ec GD-130: bỏ phần thử WebGL, đo không đạt ngưỡng 1,5 lần
- 3e85ced7 Canvas phụ cho pha màu và viền giữ tối đa 45 MB, trước là 70 (GD-130)
- 617f0a0e GD-132: đàn lớp sâu hết bị tranh nền che, tô sáng hơn, tính con thật một lần mỗi khung
- 887ed77b Chớp cạnh cửa D1 ở C2 kéo vào trong phòng, hết quầng sáng trên đỉnh vách (ART-79)
- c0430abd Lớp đèn mọi phòng chỉ giữ phần có nét, lớp sâu đã pha sương thì thả hình gốc (GD-130)
- 5395395c Không có card: vào Cinder dựng cảnh từng dải lúc màn tối, khung dài nhất 84 còn 34 ms (GD-130)
- a759b9c7 GD-127: SFX đợt 2, thêm 25 âm (41 file) và nối vào game
- 93e2e8d6 GD-132: sinh vật sống ở các lớp sâu

</details>

## Bản 117, 2026-12-26 09:32 (ec9af90f)

**Người chơi thấy**

- Nhân vật có giọng đọc: lời thoại, radio và câu nhắc theo tình huống. Chỉnh to nhỏ ở Cài đặt, trang Âm thanh, dòng Giọng nói
- Đi trong trạm nghe tiếng bước chân
- Đỡ tốn bộ nhớ: về trạm thì thả hình của chuyến bay, hình phòng chỉ giữ phần có nét, bản đồ lớn chỉ dựng lúc mở
- Ra bến êm hơn: màn tối một nhịp, dựng xong cảnh mới mở, không vẽ dở trước mắt
- Station Cinder: vách phòng C6 liền mạch, khung cửa vẫn còn khi cửa đã mở
- Cài đặt: Chất lượng hình có mức Tự động. Xưởng: danh sách nâng cấp dùng hình dụng cụ mới
- Đỡ khựng lúc ra bến và qua cửa: chuyến kế được chuẩn bị sẵn khi còn trong trạm

<details><summary>7 thay đổi mã và số</summary>

- 684b3b9d Bỏ chỗ trống cho hình C3, C5, C6, C7, trần kho hình 330 còn 180 MB (GD-130)
- f8fe6dfb Ra bến dựng cảnh từng bước lúc màn tối, bản đồ bớt 40 MB, Xưởng dùng hình dụng cụ mới, mức Tự động trong Cài đặt (GD-130)
- 9ecd3475 GD-128: giọng đọc và tiếng bước chân vào game
- 2c55f5b8 Về trạm thì thả hình của chuyến bay, bay về gần cửa khí thì nạp lại hình trạm trước (GD-130)
- e2e33b05 Hình phòng C2 chỉ giữ phần có nét, trả ngay bộ nhớ giải nén, bớt rác mỗi khung khi bay ngoài trời (GD-130)
- 56569f8a GD-128: lời thoại chương 1 kiểu nói miệng vào game, strings và GDD
- 07e04e8b Nạp trước cả hình lớp sâu và vỏ tàu quanh Cinder, bay ngoài trời không còn chỗ trống ở mép màn (GD-130)

</details>

## Bản 116, 2026-12-26 00:36 (65312c58)

**Người chơi thấy**

- Mượt hơn nhiều khi trình duyệt không dùng được card đồ họa: trong trạm và Station Cinder nhanh gấp mấy lần, hình cũng nét hơn
- Sinh vật, buồng đang kéo và người ở Cảng di chuyển mượt theo màn hình, không còn nhảy từng nấc
- Hết khựng lúc ra bến và qua cửa: chuyến kế được chuẩn bị sẵn khi còn trong trạm
- Kéo sinh vật bằng Plasma Tether thì camera phóng dần theo sức kéo, bắt được thì đẩy thêm một nhịp rồi về cỡ cũ
- Cài đặt có thêm Tốc độ khung hình: Tự động, 60 hoặc Theo màn hình
- Mở trang nhanh hơn, màn tải hiện phần trăm

<details><summary>5 thay đổi mã và số</summary>

- bcb6e169 Mượt hơn khi không có card đồ họa: tấm đệm cuộn cho sàn và lớp sâu, nội suy sinh vật, nhịp khung theo sức máy, mở trang nhanh hơn (GD-130)
- d930524a Camera phóng dần khi Tether kéo con vật, bắt được thì đẩy thêm rồi về đúng cỡ cũ (GD-131)
- f603a3b3 Hết khựng lúc ra bến và qua cửa: dựng map chuyến kế từ lúc ở trạm, việc nặng qua hàng chờ 4 ms mỗi khung (GD-130)
- 3d3bc409 Dòng báo tăng tốc phần cứng nằm ở chân màn Home, không che nút (GD-129)
- 15e21e54 GD-130: phần thử trộn đèn bằng WebGL2, chưa đo

</details>

## Bản 115, 2026-12-26 00:14 (00f634c1)

**Người chơi thấy**

- Nhẹ máy hơn: hình cảnh chỉ nạp ở chỗ đang đứng, máy vẽ không kịp thì game tự giảm độ nét cảnh, chữ và nút vẫn nét
- Nhân vật không còn biến thành khối trụ khi trình duyệt không vẽ được 3D: có hình 2D thay vào, vẫn đi, chạy và bay đủ hướng
- Trình duyệt đang tắt tăng tốc phần cứng thì game tự vào mức Nhẹ máy và chỉ cách bật lại
- Dụng cụ nâng lên bậc 2 đổi icon ở thanh dụng cụ, Kho, Xưởng và Cửa khí. Màn nâng cấp đặt hai bậc cạnh nhau để thấy khác gì
- Trong Station Cinder hết khựng hình khi sang phòng mới

<details><summary>7 thay đổi mã và số</summary>

- 8c0840f2 Vẽ đủ nhịp màn như trước, dòng báo tăng tốc phần cứng xuống dưới cụm nút (GD-129)
- 1b042fe5 Vừa ra bến thì phủ tối tới khi đủ hình, không lộ khối (GD-129)
- 13777a7a Mạng chậm thì bến Ember tối một nhịp chứ không ra khối, hình bến chuẩn bị từ khoang Cửa khí, Nhẹ máy dùng hình cảnh nửa cỡ (GD-129)
- 9532a2bf Nhân vật không còn ra khối trụ khi thiếu WebGL, tự hạ chất lượng khi máy chậm, lớp sáng nhẹ hơn (GD-129)
- f7677456 Hình cảnh chỉ tải và giải nén ở chỗ đang đứng, chép lên card rồi bỏ bản trong bộ nhớ trang, canvas phụ có hạn mức MB (GD-129)
- 0028573e Icon dụng cụ đổi theo bậc đang có, màn nâng cấp đặt hai bậc cạnh nhau (GD-114, ART-75)
- b1429529 Hết khựng trong Cinder: giữ sẵn hình cảnh đã giải nén quanh màn, giải nén ở luồng nền, lâu không vẽ thì thả (GD-121)

</details>

## Bản 114, 2026-12-25 21:43 (a0886e8a)

**Người chơi thấy**

- Chớp xa sáng hơn, và mỗi lần lóe thì mép đá, mép thân tàu quay về phía chớp ánh lên một viền sáng mảnh

<details><summary>1 thay đổi mã và số</summary>

- 86a4a903 Viền sáng ở mép vật quay về chớp xa, độ sáng chớp xa ban đêm theo bảng đèn (GD-126, ART-79)

</details>

## Bản 113, 2026-12-25 21:30 (6889dd81)

**Người chơi thấy**

- Chớp sáng gọn hơn: một đốm lóe đúng chỗ dây đứt, tia lửa hết viền đen, chớp xa chỉ hiện ở khe nhìn thấy nền sâu nên không còn làm trắng mặt sàn

<details><summary>2 thay đổi mã và số</summary>

- addff642 Chớp xa sáng hơn khoảng 1,5 lần, tờ so có và không chớp ngày đêm (GD-126, ART-79)
- 65aee8ff Chớp gần một lõi sáng ở đúng chỗ đứt, tia lửa hết viền mực, chớp xa ban đêm sáng hơn một phần ba và dày đúng gấp đôi (GD-126, ART-79)

</details>

## Bản 112, 2026-12-25 21:19 (a6ff98bb)

**Người chơi thấy**

- Driftlife đông gấp hơn hai lần, ngay ngoài bến đã thấy đàn Driftmoth
- Quái biết bay vòng qua đá và xác tàu. Dụ nó lao trúng đá thì nó choáng một nhịp
- Có âm thanh: bộ đẩy, Dash, phanh, khoan, bắn, bắt sinh vật, trúng đòn, bíp Oxy, tiếng thở trong mũ, tàu cập Cảng và nút bấm. Chỉnh to nhỏ ở Cài đặt, trang Âm thanh. Đây là bộ âm thử
- Màn hình hỏng trong trạm thỉnh thoảng xé hình như tivi cũ mất sóng

<details><summary>10 thay đổi mã và số</summary>

- 06f670ed Chớp xa ở khe Vũng Neo, một chỗ chớp trong lòng The Keel (GD-126, ART-78, ART-79)
- 66f70b8e Chớp xa chỉ ở khe thấy nền sâu, xanh tím; chớp gần rọi vào mặt rắn; ảnh và video duyệt (GD-126, ART-79)
- 5853645c Nối âm thanh vào game, trang Âm thanh trong Cài đặt, map chuyến đầu mới vì quái đông hơn, tia lửa trôi theo lớp (GD-127, GD-125, GD-126)
- 5b7cdae3 Bỏ phần quái trôi vào lại trong chuyến, Lead giữ luật cũ (D-EXP-50, GD-125)
- 3cd89144 Chớp: kéo đèn mép hố Vực Trống về đúng mép rách (GD-126, ART-79)
- 06a08748 Chớp: Vực Trống và Ngón Bắc thêm đèn lập lòe, thay video khu Xa (GD-126, ART-79)
- 73c41124 Chớp: dời đúng chỗ hỏng trong tranh, chỉnh độ gắt, video ba nơi (GD-126, ART-79)
- b9026587 Màn hình hỏng xé hình 0,2 giây, chớp ở lớp sâu thôi vẽ vệt sáng trên sàn (GD-126)
- 36377097 Quái vòng qua vật cản, lao trúng đá thì choáng, đông gấp 2,2 lần và rải theo đường bay (GD-125)
- 538bbf7a SFX đợt 1: 18 âm mẫu tự tạo, bộ phát và trang nghe thử, chưa nối vào game (GD-127)

</details>

## Bản 111, 2026-12-25 20:46 (8843fb0b)

**Người chơi thấy**

- Bay vào lòng xác tàu The Keel thấy sống tàu, sườn tàu và đèn lồng, không còn là mảng sàn trống
- Đèn hỏng chập chờn dày hơn. Thêm chớp sáng: dây điện đứt lóe lên văng tia lửa, chớp xa sau lớp mây làm hiện bóng xác tàu. Bật Giảm nhấp nháy trong Cài đặt thì tắt hết

<details><summary>6 thay đổi mã và số</summary>

- cf0f5070 Ánh sáng: 43 chỗ chớp ở nơi hỏng, 12 chớp xa, thêm đèn lập lòe (GD-126, ART-79)
- b0c21078 Nối cảnh lòng The Keel: thôi lát ô vân, ánh sáng đổi dần ở hai miệng lạch (ART-78)
- fa8daeb3 Lòng The Keel: đèn, script dựng, mẫu nối và bàn giao (ART-78)
- 49dc74b4 Đèn hỏng chập dày hơn, thêm chớp gần và chớp xa, cả khung không quá ba lần sáng tối mỗi giây (GD-126)
- f5185eb2 Ánh sáng: hạ đèn chính Lạch Dài và Vực Trống, ban đêm hết cháy trắng (GD-120, ART-72)
- d4b19db1 Màn tỉnh dậy còn một lời nhắc Esc, bảng Fabricator chừa khoảng giữa thanh và số

</details>

## Bản 110, 2026-12-25 20:13 (ec013fb2)

**Người chơi thấy**

- Việt đi, chạy, đứng đều thẳng lưng, nghiêng cả người theo bước chứ không gập ở hông. Màn tỉnh dậy có ảnh kín khung
- Cảng lúc giao thương có cảnh thật: cùng căn phòng với lúc đi bộ, ba cửa neo mở ra bến, đèn cửa sáng khi có tàu vào, máy nóng quá thì hừng cam. Hai loại tàu nhìn dáng là phân biệt được

<details><summary>1 thay đổi mã và số</summary>

- 363516b5 Cảng giờ giao thương dùng cảnh thật, Việt thẳng lưng, màn tỉnh dậy kín khung, mép sương bản đồ mềm hơn (GD-123, GD-124, ART-77)

</details>

## Bản 109, 2026-12-25 19:56 (6654e3b2)

**Người chơi thấy**

- Bản đồ (M) phóng to thu nhỏ được: lăn chuột quanh con trỏ hoặc bấm + và -, giữ chuột trái để kéo, 0 về trọn bản đồ. Phóng lên thì hiện thêm tên các chỗ. Bản đồ Station Cinder cũng vậy
- Đi trong trạm chậm lại, thong thả hơn. Việt có dáng đi mới: bước rộng, vai đánh theo bước, tay nắm. Đi men vách chéo không còn bị khựng
- Mỗi lối ra trong trạm có một ngọn đèn dẫn hướng

<details><summary>4 thay đổi mã và số</summary>

- 9db03543 World Map phóng to và kéo được, đi trong trạm chậm lại, dáng đi mới của Việt, hết khựng ở vách chéo (GD-124)
- 3e92c25e Ánh sáng: đèn lối ra Khoang neo, Khoang liên lạc, Cảng, Động cơ rộng và rõ hơn (GD-120, ART-72)
- 7a294009 Hai tàu thương nhân vẽ lại, script và số ánh sáng Cảng giờ giao thương (GD-123, ART-76)
- f88a25f2 Ánh sáng: đèn dẫn hướng ở lối ra mọi phòng trong trạm, nhường chỗ bằng bốn đèn trang trí (GD-120, ART-72)

</details>

## Bản 108, 2026-12-25 18:40 (e6466a3e)

**Người chơi thấy**

- Bay ngoài không gian chậm lại 20%, quái đuổi và chạy trốn cũng chậm theo cùng tỉ lệ. Hiệu ứng mới cho quái, Scrapmaw, trạm và cảnh vật

<details><summary>5 thay đổi mã và số</summary>

- 89e9eadc Kéo buồng giữ 3 u/s sau khi giảm tốc độ bay, chỉnh hai test theo tốc độ mới
- 63b1c85d Bay ngoài không gian chậm lại 20%, quái và luồng xì giảm theo cùng tỉ lệ
- bff2e647 Bắn súng thôi rung màn, lõi vỡ chỉ sáng quanh lõi, khoáng sản lấp lánh rõ hơn, hơi cửa khí phụt ở hai trụ (GD-121, ART-74)
- d28d8399 Khí đẩy lúc bay đều nhỏ và trong hơn, tia lửa neo vỡ trắng ngà (GD-121, ART-74)
- 784af7c0 Hiệu ứng cảnh vật: khoáng sản lấp lánh, Beacon dò sóng, cửa khí xì hơi, sóng sáng sau khi sửa phòng, tàu cập bến (GD-121)

</details>

## Bản 107, 2026-12-25 18:11 (6628034f)

**Người chơi thấy**

- Nút Đo tốc độ máy ở màn mở đầu: chạy 20 giây qua ba nơi rồi hiện số hình mỗi giây và tên card, chụp màn hình gửi lại là đủ
- Màn trình chiếu dùng ánh sáng mới, bước bóc lớp hiện rõ trước và sau khi có đèn

<details><summary>7 thay đổi mã và số</summary>

- 47fc76ca Ánh sáng ngoài trời: vũng sáng rõ ở tám vùng, thêm 13 đèn dọc đường bay VG3 tới VG8, nền giữa các vũng hạ 10% (GD-120, ART-72)
- da29fceb Trang đo tốc độ máy 20 giây qua ba nơi, dựng sẵn model lúc mở game cho khỏi khựng (GD-120)
- 89df98c3 Ánh sáng: thêm đèn dọc đường VG1 và VG2, chỉnh các phòng hỏng, Cửa khí và Kho (GD-120, ART-72)
- a478bb1b Khựng hình và rung màn theo bảng, chớp trúng đòn nhẹ quanh chỗ trúng, con chết còn nguyên thân, tia điện và mảnh vỏ mới, Arc Eel quầng lam (GD-121)
- 3e7aca23 Ánh sáng: nền phòng đã sửa bớt nâu, Cảng hỏng sáng hơn một bậc (GD-120, ART-72)
- 1f683ee6 Trình chiếu với ánh sáng mới: cảnh trong trạm nhân sáng cho máy chiếu, bước bóc lớp hiện đủ ánh sáng (GD-117, GD-120)
- ac66bc42 Khí đẩy và cụm khí Dash không bị lớp ánh sáng nhuộm tím (GD-121)

</details>

## Bản 106, 2026-12-25 17:52 (da77027e)

**Người chơi thấy**

- Ánh sáng và bóng đổ cho cả game: mọi phòng trong trạm, Cảng, Station Cinder và tám vùng ngoài trời. Đi từ nơi này sang nơi khác thì sáng tối đổi dần
- Đèn sống hơn: có đèn đứng yên, đèn thở chậm, đèn hỏng chập chờn tóe tia lửa, đèn le lói sắp tắt, đèn báo hiệu theo nhịp, màn hình rung nhẹ. Sửa xong phòng thì đèn bật lên lần lượt

<details><summary>4 thay đổi mã và số</summary>

- 58f1b85f Nguồn chính ngoài trời không tắt hẳn, phao sáng theo nhịp, đèn lòng hố theo lớp L4, bỏ xác tàu tự sinh ở vùng đã có tranh (GD-120, GD-113)
- 51bdbfc1 Khí đẩy thành luồng liền ngược hướng bay, bóng Dash theo màu người chơi, kính mũ mờ khi Oxy thấp, ba lô lóe viền (GD-121, ART-74)
- d79c491a Ánh sáng cho cả game: mọi phòng, Cảng, Cinder, tám vùng. Sáu kiểu đèn, chuyển êm giữa các nơi, đèn bật lần lượt sau khi sửa (GD-120)
- a94bfaa4 Hiệu ứng Driftlife và Scrapmaw: vạch báo đòn, đòn ra, vết thương, chết, neo rạn và vỡ, lõi lộ, lõi vỡ (GD-121)

</details>

## Bản 105, 2026-12-25 17:32 (760c4256)

**Người chơi thấy**

- Bay ngoài trời mượt hơn: máy tính ít việc hơn khoảng bốn lần mỗi khung hình. Mức hình Nhẹ tắt luôn lớp ánh sáng mới cho máy yếu
- Bay sau thân tàu: chỗ nhìn xuyên quanh người tan mềm ở mép, thấy người rõ hơn

<details><summary>3 thay đổi mã và số</summary>

- 165e6d93 Cửa D1 trượt hai cánh sau hồ quang và sóng sáng, ba chỗ Art góp ý, kính mũ mờ hơi thở, tia lửa đèn chập (GD-121, ART-74)
- 71e641b8 Mức hình Nhẹ tắt lớp ánh sáng, bản tin bản 105 (GD-120)
- b4732cd9 Vẽ ngoài trời nhanh gấp bốn: bỏ qua vật ngoài màn trước khi tính, hỏi thiết lập giảm chuyển động một lần (GD-120)

</details>

## Bản 104, 2026-12-25 17:22 (24f60169)

**Người chơi thấy**

- Cả bảy vũ khí và dụng cụ giờ là 3D, cầm bằng tay thật: chờ thì ôm sát thân, ngắm thì tì vai hay kẹp hông, Dash thì ép dọc người. Nòng chỉ đúng hướng bắn
- Cửa D1 trong Cinder mở bằng tay: đứng ở trụ cắm nguồn, giữ E 1,5 giây

<details><summary>6 thay đổi mã và số</summary>

- 421b539e VFX nhóm B: khí đẩy, phanh, Dash hai bóng mờ, trúng đòn rò khí, thở gấp khi Oxy thấp, nhặt, thả đồ, nhận Oxy. Chớp nòng bám nòng súng 3D (GD-121)
- b8457c6a Người bị thân tàu che: lỗ nhìn xuyên tan dần ở mép, thân tàu còn 25% ở giữa (GD-113)
- c2cbe11e Bảy vũ khí và dụng cụ đều là 3D trong tay nhân vật, cỡ nhỏ lại, ôm sát lúc chờ, ép dọc thân lúc Dash (GD-122)
- 770c5488 Model nhân vật cho lấy tấm hình vừa vẽ, để làm bóng mờ lúc Dash (GD-121)
- acfc10bf Plasma Rifle và Plasma Tether dựng 3D trong tay nhân vật, hai tay khóa chỗ nắm, đầu nòng lấy từ model (GD-122)
- 937f1fb6 Cửa D1 mở bằng tay: giữ E 1,5 giây ở trụ cắm nguồn, hồ quang rồi sóng sáng chạy sang cửa, lưu lại, bản lưu đã cứu Linh coi như mở (GD-121)

</details>

## Bản 103, 2026-12-25 17:06 (2b667e17)

**Người chơi thấy**

- Hiệu ứng vũ khí vẽ lại: nét vuốt nhọn, quầng mềm, chớp nòng dài hơn, dây Tether dày hơn và kéo con vật về phía nòng
- Ánh sáng và bóng đổ mới, chạy thử ở ba nơi: Trung tâm trạm, bến Ember và phòng Scrapmaw. Các nơi khác chưa đổi. Muốn tắt thì mở bảng F8, mục Hiện, bỏ chọn Ánh sáng và bóng đổ

<details><summary>3 thay đổi mã và số</summary>

- a24b90ae VFX nhóm A lượt 2 theo góp ý GDM và Art: nét vuốt nhọn, quầng mềm, chớp nòng dài, dây dày, con vật bị hút về nòng, nòng thẳng hướng bắn (GD-121, ART-74)
- 7655f74f Đèn vẽ sẵn ở lớp sang giữ nguyên độ sáng khi nền tối, theo đúng hình (GD-120, ART-72)
- de36a7ec Bật ánh sáng và bóng đổ ở ba nơi mẫu, vật nhặt sáng theo đúng hình, viền sáng, luồng bụi, chuyển êm 0,9 giây, công tắc ở F8 (GD-120)

</details>

## Bản 102, 2026-12-25 16:52 (4c27a7ec)

**Người chơi thấy**

- Hiệu ứng mới cho bảy món vũ khí và dụng cụ: Plasma Tether xoắn hai sợi, Plasma Rifle có vòng dội ở nòng, Stasis Gun có vệt kim
- Trong trạm mới bước là đi bộ, giữ hướng một giây thì chạy nhẹ. Bàn chân bám sàn, thân thẳng, tay vung theo bước, tóc Niamh đung đưa từng khúc. Vào phòng nhỏ khung hình chỉ lại gần chút ít và đổi êm

<details><summary>7 thay đổi mã và số</summary>

- 70396a38 Khôi phục ba dòng ánh sáng trong render.mjs: bản 64506f5a cần chúng, 1989340b trả nhầm (GD-120, GD-121)
- 1989340b Trả ba dòng ánh sáng đang làm dở trong render.mjs về bản trước, lỡ cuốn vào 66720a12 (GD-121)
- 64506f5a Đi bộ hai nhịp, dáng tay và gối theo góc GDM chốt, tóc Niamh bốn khúc. Ánh sáng thử theo số của Art, vẫn tắt (GD-119, GD-120)
- 66720a12 VFX nhóm A đủ bảy món, đèn tạm cho lớp ánh sáng, lục giác Tê liệt thay vòng cũ của HUD-20 (GD-121)
- ddf15218 Ánh sáng: chừa chỗ nhận nguồn sáng tạm từ hiệu ứng (GD-120, GD-121)
- b664e76f Hệ thống VFX chạy bằng bảng VfxProfile: Plasma Rifle và Plasma Tether, trang xem sáu khung (GD-121)
- 5dcf54e5 Bản thử ánh sáng và bóng đổ ở ba nơi, mặc định tắt (GD-120)

</details>

## Bản 101, 2026-12-25 16:40 (58f7c68e)

**Người chơi thấy**

- Đi trong trạm chậm lại và có đà, bàn chân bám sàn đúng theo quãng đường, thân xoay dần, đầu quay trước. Vào phòng nhỏ khung hình chỉ lại gần chút ít và đổi êm

<details><summary>1 thay đổi mã và số</summary>

- 36154b28 Đi bộ trong trạm: chân ghim sàn theo quãng đường, có đà và xoay dần, khung phòng nhỏ êm hơn (GD-119)

</details>

## Bản 100, 2026-12-25 15:37 (c371a869)

<details><summary>2 thay đổi mã và số</summary>

- c9215dc2 Trình chiếu: logo lên cao, không đè lên hai nhân vật (GD-117)
- 200e5b31 Trình chiếu: bỏ dòng tên đồ án, tên nhóm, thêm lệnh quay video (GD-117)

</details>

## Bản 99, 2026-12-25 13:04 (57be563d)

**Người chơi thấy**

- Home và màn trình chiếu dùng Việt và Niamh bản mới nhất trong đồ ngoài không gian, có khí đẩy sau lưng

<details><summary>1 thay đổi mã và số</summary>

- 81a57d04 Home và trình chiếu dùng Việt, Niamh bản chốt của Thơ (GD-117)

</details>

## Bản 98, 2026-12-25 12:05 (a76d36ce)

**Người chơi thấy**

- Plasma Rifle thành súng bắn tỉa: mỗi lần nhấn một phát 16 sát thương, ngắm ra mép thì camera trượt theo. Kim Stasis Gun bay rồi cắm trên thân. Đĩa cưa Salvage Cutter quay, vết cắt dài dần
- Bảy vũ khí và dụng cụ dáng mới, tia bắn ra đúng đầu nòng, icon trong ô dụng cụ to rõ hơn
- Dây điện chặn đường vẽ thành tia điện có nhánh, lúc tắt chỉ còn hai cọc. Màn trình chiếu bay qua bốn nơi mới, cùng tông màu với các cảnh khác

<details><summary>4 thay đổi mã và số</summary>

- cd7e7010 Vũ khí mới vào Demo: Rifle bắn tỉa, camera trượt vừa đủ tầm, kim Stasis Gun, đĩa cưa Salvage Cutter (GD-116)
- 2c251155 Icon ô dụng cụ to hết ô, số đạn có viền chữ (ART-69)
- 4f42ebaf Tia bắn ra đúng đầu nòng của bảy dụng cụ dáng mới (ART-69)
- 291f934a Trình chiếu cảnh 4 bay qua bốn nơi mới cùng tông, dây điện H02 thành tia điện (GD-117, GD-118)

</details>

## Bản 97, 2026-12-25 11:44 (1f61dbc7)

**Người chơi thấy**

- Trận Scrapmaw có đồ thật: ba neo gắn vách nứt rồi vỡ, trụ lõi sáng dồn lên lúc báo phóng, đứng sau trụ thì nó vòng qua chứ không kẹt. Tường Shatterline và vỏ ngoài Cinder vẽ mới
- Khu xa quanh East Point sáng hơn, đọc được nền mà vẫn là chỗ tối nhất map
- Màn trình chiếu chạy lặp 80 giây đủ sáu cảnh, thêm cảnh bóc lớp tranh từ khối dựng tới ánh sáng. Bật chế độ thử rồi bấm Màn trình chiếu

<details><summary>5 thay đổi mã và số</summary>

- 6600341d Scrapmaw pha 2 vòng quanh trụ lõi thay vì ép vào trụ (GD-118)
- e0f70d71 Trụ lõi Scrapmaw đổi hình lúc báo phóng và lúc phóng (GD-118)
- 0da81e75 Trạm: có cảnh tách lớp thì không ghép tranh cũ nữa, hết khựng lúc vào Trung tâm (GD-117)
- 37b92ede Trình chiếu cảnh 5: bóc lớp bến Ember từ khối dựng tới ánh sáng (GD-117)
- 28cf959d Khu xa sáng hơn, bỏ mảnh che trạm kiểu cũ, trần gói hình 48 MB (GD-113)

</details>

## Bản 96, 2026-12-25 11:26 (e26a7454)

**Người chơi thấy**

- Màn trình chiếu chạy lặp cho buổi trình bày: bến Ember, trạm hỏng sáng đèn trở lại, bay qua bốn vùng, logo. Bật chế độ thử rồi bấm Màn trình chiếu
- Trong Station Cinder cả sáu phòng có cảnh thật, vỏ ngoài trạm vẽ mới, chín cụm máy giữa phòng chặn người

<details><summary>2 thay đổi mã và số</summary>

- 6900752c Trình chiếu: đưa hình phòng trạm lên card dần, hết khựng lúc đổi cảnh (GD-117)
- a4ec9462 Màn trình chiếu đồ án: khung chạy lặp và cảnh 1, 2, 3, 4, 6 (GD-117)

</details>

## Bản 95, 2026-12-25 10:32 (37411586)

**Người chơi thấy**

- Khoan xong quặng, băng hay tấm vỏ thì nó vỡ thành mảnh, bung ra, trôi chậm rồi tan dần. Không còn đống vụn nằm lại

<details><summary>1 thay đổi mã và số</summary>

- 94e56f7b Khoáng sản khai thác xong thì vỡ thành mảnh, bung ra, trôi rồi tan dần (Lead 2026-12-25)

</details>

## Bản 94, 2026-12-25 06:04 (202f7eba)

**Người chơi thấy**

- Phía nam bến Ember: vỏ trạm vẽ lại, hết khối trắng kiểu cũ


## Bản 93, 2026-12-25 05:47 (a957fa1f)

**Người chơi thấy**

- Hẻm giữa các vùng ngoài trời có cảnh nền, hết đá xanh phẳng kiểu cũ, trừ quanh East Point. Mỗi nóc phòng trong trạm có dấu hiệu riêng

<details><summary>1 thay đổi mã và số</summary>

- dac04688 Tắt mảnh tự rải ngoài trời trừ East Point, dải mờ giữa hai vùng còn 4 u, quét MAP chỉ trong ranh (GD-113)

</details>

## Bản 92, 2026-12-25 05:39 (ade27841)

**Người chơi thấy**

- Khung nét đứt chỉ phòng cần tới ôm đúng nóc phòng đó. Game nhẹ bộ nhớ hơn khoảng 165 MB

<details><summary>2 thay đổi mã và số</summary>

- 0f5873fd Ảnh vật cản của bản đồ còn 4 px mỗi u, bớt 165 MB bộ nhớ (GD-113)
- 038278bd Trạm: khung nét đứt ôm đúng nóc phòng mục tiêu, không vẽ khi đang đứng trong phòng đó (GD-113)

</details>

## Bản 91, 2026-12-25 05:17 (da3abe99)

**Người chơi thấy**

- Vào phòng nhỏ trong trạm thì khung hình lại gần, ra Trung tâm thì lùi ra. Bảng tên phòng nằm ngoài vách, không đè lên đồ. Đứng sau máy vẫn thấy bóng người

<details><summary>1 thay đổi mã và số</summary>

- 1884b0e8 Trạm: khung hình lại gần trong phòng nhỏ, bảng tên ra ngoài vách, người sau máy vẫn thấy bóng (GD-113)

</details>

## Bản 90, 2026-12-25 04:59 (8b555fb8)

**Người chơi thấy**

- Trung tâm lúc còn hỏng cũng có cảnh mới. Khu Xa sáng hơn một chút cho thấy sườn đá. Đường về trạm chỉ còn hai hàng phao và một vệt sáng mờ

<details><summary>2 thay đổi mã và số</summary>

- c316c918 Trạm: lót cảnh ngoài vách Trung tâm dưới phòng chưa phủ hết khung (GD-113)
- 7f7a208e Số lớp sâu vào config, khu Xa sáng thêm, tắt mảnh tự rải sát vùng có tranh, dải Corridor chỉ còn phao và vệt mờ (GD-113)

</details>

## Bản 89, 2026-12-25 04:37 (a6269936)

**Người chơi thấy**

- Cả chín phòng của Station Ember có cảnh mới khi đã sửa: bàn holo, tay máy, tời, dãy máy chủ, động cơ. Đứng phòng nào phòng đó mở, phòng bên chỉ thấy nóc

<details><summary>1 thay đổi mã và số</summary>

- 2377b900 Trạm Ember: nối cảnh bảy phòng còn lại, máy trong phòng chặn người (GD-113)

</details>

## Bản 88, 2026-12-25 04:19 (0162165a)

**Người chơi thấy**

- Sửa xong Xưởng thì Trung tâm và Xưởng của Station Ember có cảnh mới: bàn holo, vách màn hình, dãy máy, tay máy. Đứng phòng nào phòng đó mở, phòng bên chỉ thấy nóc

<details><summary>1 thay đổi mã và số</summary>

- a88540b3 Trạm Ember: Trung tâm và Xưởng dùng cảnh tách lớp, mờ dần khi qua cửa, máy chặn người (GD-113)

</details>

## Bản 87, 2026-12-25 04:12 (b58b2154)

**Người chơi thấy**

- Bảy vùng ngoài trời có cảnh riêng, nét và đủ màu như bến Ember: mạn Cradle, trạm Cinder, khu ở xẻ đôi, đường ray, hố lớn, vách đá phía bắc, cụm máy lạnh phía nam

<details><summary>2 thay đổi mã và số</summary>

- 6beb09c2 Trạm: số Tally có nền. Hình mở trượt thì thử lại một lần (GD-113)
- e133c75c Ngoài trời: tranh lớp sâu giữ nét và màu, tắt mảnh tự rải ở vùng đã có tranh, vùng khác không lấn sang (GD-113)

</details>

## Bản 86, 2026-12-25 04:02 (5c2fc9a2)

**Người chơi thấy**

- Phòng C1 của Station Cinder có cảnh thật: dãy máy, tủ đồ, cửa vòm sáng đèn, ngoài vách là khoang kỹ thuật và xác tàu. Đụng được vào máy


## Bản 85, 2026-12-25 03:49 (6d40d40f)

**Người chơi thấy**

- Càng xa trạm càng tối hẳn ở lớp sâu, không còn màn xám. Bụi thành vệt mềm nằm xiên

<details><summary>1 thay đổi mã và số</summary>

- 2388ad77 Lớp sâu tối dần theo khoảng cách, bụi nằm xiên. Hình đặt nhiều chỗ dùng chung một bản (GD-113)

</details>

## Bản 84, 2026-12-25 03:27 (2e408c54)

**Người chơi thấy**

- Đi bộ trong Station Ember: đi bằng W A S D hoặc bấm chuột vào phòng, tới nơi bấm E để dùng phòng. Không còn màn bấm chọn khoang
- Cài đặt gọn lại còn ba trang. Tay cầm dùng được ở mọi màn. Rời cửa sổ thì game tự tạm dừng
- Bốn vùng ngoài trời có cảnh mới: mạn Cradle ngay ngoài bến, Wrecker's Reach với khu ở xẻ đôi, và hai vùng kế bên
- Màn đầu và Cài đặt làm lại lần nữa: tranh Ember mới, Việt và Niamh bay hai bên.

<details><summary>8 thay đổi mã và số</summary>

- 83e8c928 Không khí ngoài trạm: bỏ màn xám, lớp sâu tối dần theo khoảng cách (GD-113)
- d3f53789 Cài đặt: bảng phím thêm 1 đến 4 và R, ghi hai việc để sau (GD-115)
- a9381a0c Home và Tạm dừng: nút đang chọn tô cam đặc, mỗi lúc một nút, rê chuột cũng là chọn (GD-115)
- edd91f9f Cài đặt bản 3: ba trang, tám mục, tay cầm dùng được ở mọi màn, rời cửa sổ thì tự tạm dừng (GD-115)
- eef8761c Cài đặt: Hiện tên vật nhặt (GD-115)
- 306d800f Tạm dừng ở giữa màn, ẩn hết HUD khi dừng. Trạm: nhãn phòng tránh HUD, mép sàn không khuất sau vách (GD-115, đợt 27)
- 5f02f7d5 Trạm: cỡ tranh và gốc tọa độ đọc từ dữ liệu, nhận được tranh nới mép của Art, mốc đi 4,5 giây (đợt 27)
- 63ded252 Đi bộ trong Station Ember thay màn bấm chọn khoang (đợt 27)

</details>

## Bản 83, 2026-12-25 02:31 (b39077e9)

**Người chơi thấy**

- Quanh Station Cinder không còn khoảng đen, ngoài vách phòng là vỏ tàu tối

<details><summary>3 thay đổi mã và số</summary>

- 5b5b9deb Trạm: 55 px mỗi u, khung chừa 100 px cho HUD, vào cảng bằng E, ẩn Nói chuyện (đợt 27)
- 42e35d61 Đi lại trong Station Ember: mặt nạ sàn, tự tìm đường, che trước sau, chưa nối vào game (đợt 27)
- 18bc3b84 Mỗi khung hình kín cảnh: vỏ tàu quanh Cinder, công cụ quét chỗ trống, file phòng có biên camera (GD-113)

</details>

## Bản 82, 2026-12-25 02:22 (39993eda)

**Người chơi thấy**

- Bến Ember có cảnh thật: sàn bến, cẩu, băng chuyền, giàn ăng ten, trạm sáng đèn và mặt vỏ Cradle bên dưới. Bay được ra sau cẩu, cẩu và tủ cao chặn người

<details><summary>1 thay đổi mã và số</summary>

- d1272cc5 Gói Artifact dồn hình mỗi cảnh vào một file, vì tối đa 512 file một bản

</details>

## Bản 81, 2026-12-25 02:12 (45041a25)

**Người chơi thấy**

- Màn đầu và Cài đặt làm lại lần nữa: tranh Ember mới, Việt và Niamh bay hai bên. Cài đặt có thêm khung nhìn xa gần, lượng bụi, đèn, giữ hay bấm, giảm nhấp nháy
- Chọn Việt hay Niamh khi tạo thế giới mới. Bảng phím nằm ở mục Cách chơi

<details><summary>1 thay đổi mã và số</summary>

- cf649dec Home, Cài đặt bản 2 theo mẫu Lead duyệt, nối chín mục mới vào cảnh (GD-115)

</details>

## Bản 80, 2026-12-25 01:55 (efc1c6e4)

**Người chơi thấy**

- Bến Ember có cảnh thật: sàn bến, cẩu, băng chuyền, giàn ăng ten, trạm sáng đèn và mặt vỏ Cradle bên dưới
- Camera dừng ở mép cảnh quanh bến và trong Station Cinder, người đi tiếp ra mép màn

<details><summary>1 thay đổi mã và số</summary>

- f1c7a0a5 Bến Ember dùng tranh thật của Art, camera dừng ở biên cảnh (GD-113)

</details>

## Bản 79, 2026-12-25 01:45 (88fe7dc8)

<details><summary>2 thay đổi mã và số</summary>

- 2674c507 Món động theo tên lớp: chớp, chạy, quay, và bóng sàn đi cùng món (GD-113)
- 0a11bb67 File cảnh cho tám vùng, bốn hẻm, cụm mốc, và kho món dùng chung (GD-113)

</details>

## Bản 78, 2026-12-25 01:27 (2c1d62ae)

**Người chơi thấy**

- Màn đầu và Cài đặt làm lại: nút Chơi tiếp to, chọn Việt hay Niamh khi tạo thế giới mới, bảng phím nằm ở Cách chơi. Cài đặt có thêm độ sáng cảnh, bốn cỡ chữ, toàn màn hình, số khung hình

<details><summary>1 thay đổi mã và số</summary>

- aa56caa0 Home, Cài đặt, Cách chơi, chọn nhân vật theo mẫu Lead duyệt (GD-115)

</details>

## Bản 77, 2026-12-25 01:22 (8a46757b)

**Người chơi thấy**

- Càng bay xa trạm càng tối: gần nhà nền chàm sáng nhiều sao, khu Xa gần đen và dày bụi. Mỗi vùng có thêm một màu riêng

<details><summary>1 thay đổi mã và số</summary>

- 91070689 Càng xa trạm càng tối: nền, sao, tinh vân, bụi theo khoảng cách (GD-113, 30.0b)

</details>

## Bản 76, 2026-12-25 01:12 (3fdfb162)


## Bản 75, 2026-12-25 01:05 (2a081654)

**Người chơi thấy**

- Bay ra ngoài không còn chỉ thấy nền xanh trống: xác tàu và đá ở lớp dưới dày hơn, sáng hơn, ba khu nhìn khác nhau
- Đứng ở cửa khí thì khung hình lệch về phía trạm, thấy các khoang của Ember ngay dưới chân
- Kính mũ của Việt và Niamh mở cao hơn, nhìn từ trên xuống thấy trọn mặt
- Cảng dễ đọc hơn: trạng thái máy, nhiệt, chất thải gom vào một bảng, dấu tam giác chỉ đúng chỗ phải tới. Tiền vừa nhận và số tàu chờ nằm cùng hàng với Tally
- Bay đêm ở khu Giữa gặp nhiều Sting Krill và Arc Eel hơn
- Việt và Niamh có bộ đồ ngoài không gian mới. Khí đẩy màu xanh phụt ra từ đáy bình sau lưng, Dash thì dài gấp đôi
- Tên vật rơi chữ to hơn, chỉ hiện khi tới gần. Chuyến về tay không thì không còn dòng Mang về kho
- Nhân vật to hơn trên màn. Cầm Plasma Rifle ngắm ra mép thì khung hình trượt theo con trỏ
- Bảng phím ghi đủ F và G, chỗ thả buồng gọi là Bến kéo, buồng đang kéo không che kín người nữa
- Nhặt được lõi thì mục tiêu bảo mang về trạm, không báo thiếu nữa
- Bắn có lực: người bị đẩy lùi, súng thụt về, nòng lóe sáng, con trúng đạn xê đi. Ba món giật khác nhau, Stasis Gun mạnh nhất
- Sting Krill bơi thành đàn: con đầu dẫn, con sau bám, quay mặt theo hướng bơi
- Bớt chữ trên màn: tên sinh vật chỉ hiện khi ngắm, khi bắt và lần đầu gặp. Mẫu chết báo bằng một dòng nhỏ
- Việt và Niamh có dáng riêng cho từng việc: lấy đà, vào cua, hãm, Dash, giữ luồng Tether, khoan, cắt, nhặt, kéo buồng, gọi Recall, trúng đòn, bưng hàng
- Đứng yên năm giây thì Việt vươn vai, Niamh liếc đồng hồ Oxy
- Sinh vật có con to con nhỏ, xa xa có bóng từng đàn bơi ngang
- Không gian sống động hơn: sinh vật, đồ rơi, hòm, quặng, phao và tàu đều trôi dập dềnh, mỗi loại một nhịp
- Sinh vật bơi chậm lại. Trúng đòn thì khựng, yếu máu thì chậm, bị kéo thì chậm dần
- Bấm Sẵn sàng thì hiện Đang mở cửa khí trong lúc chờ, bấm thêm không sao. Từ Station Cinder ra ngoài không còn khựng
- Chế độ thử (Ctrl + Alt + D) hiện số khung hình mỗi giây và số thấp nhất ở mép trên màn
- Vùng báo đòn cùng màu với thân: đòn lao, cắn màu vàng, đòn vùng màu đỏ. Nét đứt là sắp đánh, nét liền là đang đánh
- Chạy mượt hơn trên máy yếu: phần tính va chạm của sinh vật nhanh hơn khoảng 27 lần
- Máy, quầy, ô cất, chỗ làm mát và khay chất thải ở cảng giờ chặn người, đi chéo thì trượt dọc cạnh
- Driftlife giữ dáng ra đòn cho tới khi hết vùng nguy hiểm
- Niamh cao gần bằng Việt. Ở cảng Niamh thả tóc dài, tóc bay theo khi đi, Việt bỏ túi đùi
- Cảng xoay chéo, cùng góc nhìn với bãi vỡ và Station Cinder. Đơn của tàu nằm ngoài vách cạnh dock, không che lối đi
- Hình mới của Ingrid, Linh, Niamh và bốn loài Driftlife
- Đồ vật trong Station Cinder và ngoài bãi vỡ đúng cỡ so với người: ghế, bàn lái, hòm, kho, buồng ngủ
- Cảng: thanh kiên nhẫn đổi hình ở nửa và ở phần tư cuối, thanh nhiệt và chất thải có vạch ngưỡng
- Màn Tạm dừng và Cài đặt có bố cục mới, Cài đặt đổi bằng mũi tên trái phải
- World Map: viền map nét đứt trên lớp mây, tới gần ngách, hẻm hay mốc lớn thì có tên. Mũi tên hoặc trỏ chuột để đọc câu tả, tên không đè nhau
- Việt và Niamh đúng chiều cao, dụng cụ nằm đúng trong tay ở mọi hướng. Bảng Cargo không che ô dụng cụ
- Bố cục mới cho Kho, Xưởng, Shop, cửa khí, sổ tay, sửa khoang, buổi tối, chuẩn bị bán, báo cáo, kết chương và màn mở đầu
- Cửa khí: thấy nhân vật mặc bộ đồ, bốn ô dụng cụ quanh người. Buổi tối: ba thẻ tranh để chọn. Sửa động cơ: ba cột việc, chỉ rõ còn thiếu gì
- Mũi tên mục tiêu ở trạm chỉ về cửa khí khi còn thiếu vật liệu, đủ rồi mới chỉ vào khoang cần sửa
- Demo đợt 4: có chỉ dẫn từng bước cho người mới ở đáy màn, làm được rồi thì không nhắc lại. Tắt được trong Cài đặt
- Màn mở đầu có bảng phím. Chuyến đầu luôn là một map chọn sẵn, đủ quặng, hòm và Driftmoth gần trạm
- Giao diện mới: khung trắng ngà và navy có đường may, nút cam, cột Oxy và ô dụng cụ theo bộ hình của Art, áp cho mọi màn
- Cargo là danh sách, món nên thả đứng đầu, đồ mục tiêu đang cần có ghim. World Map có sương mây, vào vùng nào mới hiện tên vùng đó
- Trạm là tranh mặt cắt bấm thẳng vào khoang, World Map nằm trên tranh map có sương
- Hộp thoại nằm ở đáy màn với chân dung lớn. HUD gọn lại, chỉ mở to khi có thay đổi. Phông chữ mới
- Trong Station Cinder: tủ, trụ nguồn, bệ và bàn lái đã chắn đường
- Nền xa là bóng xác tàu, không còn khối cạnh thẳng. Đèn vách và đèn hiệu trên Station Cinder. Ống xì thổi thành vệt khí
- Dụng cụ nằm trong tay phải, khoan thì hai tay. Tên và máu Driftlife nằm trên khung bắt
- Đánh Scrapmaw: Minimap thu nhỏ, hình không thò ra ngoài phòng. Bram hiện bộ đàm khi nói
- Cảng có hình máy, quầy, dock và hai loại tàu. Màn mở đầu và màn kết chương có tranh nền, Tikko có hình khi nói, nâng cấp có icon
- Màn thua và màn kết chương có lời mới
- Demo đợt 3: bên trong Station Cinder có hình đủ sáu phòng, phòng sau cửa khóa thì chưa thấy
- Scrapmaw có hình cho cả hai pha, lúc thoát tổ, lúc hở lõi và lúc gục. Màn rung khi nó đổi pha
- Màn trạm có tranh từng khoang, hỏng và đã sửa khác nhau. Ingrid và Linh có chân dung khi nói
- Demo đợt 2: mọi món đồ có icon ở Kho, Cargo, Xưởng, Shop, cửa khí, cảng và lúc nhặt được
- Tay cầm đúng dụng cụ đang chọn, khoan có tia và tia lửa, bắn có vệt sáng. Quặng nứt dần rồi vỡ, đồ rơi ra nhìn là biết món gì
- Driftmoth đập cánh, Skitter Ray lượn, Sting Krill giật, Arc Eel uốn mình. Trúng đòn thì chớp trắng
- Thân tàu ra xác tàu: cạnh vát, viền mực, đường ghép tấm, đầu gãy lộ boong bên trong
- Đá và mảnh ở nền xa tối và mờ hẳn, nhìn là biết không đâm vào được
- Đường về trạm là dải sáng xanh nhạt, đèn miệng ngách tỏa quầng mềm. Lời nhắc phím nằm dưới chân, không che người
- Nhân vật quay theo hướng bay, chỉ nhìn về con trỏ khi đang bắn, khoan hoặc bắt
- Con trỏ là dấu ngắm nhỏ. Đứng yên mà Dash thì lao theo hướng người đang nhìn
- World Map hiện rõ hình dáng vùng bay từ đầu. Khu gần trạm thoáng đá hơn
- Demo đợt 1: ngoài trời đã có hình thật thay khối xám, từ trạm Ember, xác tàu, đá, The Keel, Shatterline tới lối vào Cinder. Driftlife và điểm khai thác cũng có hình tạm
- Theo góp ý bay thử: camera lùi xa hơn, tới viền map bị đẩy mạnh và sâu vào trong hơn, nhân vật đứng yên thì trôi lơ lửng
- Vành đai ngoài có hình dáng mới: ba vũng nối bằng hẻm, viền cong, mười ngách để khám phá, chui được qua bụng tàu lớn. Mở bản đồ (M) để xem tên từng vùng
- Mỗi chuyến giờ là một bố cục khác: xác tàu, đá, đồ và Driftlife đổi chỗ, bảy trong mười ngách mở. Ngách mở có đèn ở miệng, ngách đóng bị đá bịt
- Khu Gần và Giữa nhiều đồ hơn một chút
- Nền thoáng hơn và khác nhau theo khu: quanh trạm và khu Gần trời trống, khu Giữa có thân tàu dài bên dưới, khu Xa là đá trôi thành cụm
- Station Cinder: vật nhiệm vụ trong khoang lái không còn chắn lối vào, kho lớn phòng boss dời chỗ
- Cửa khí của trạm có hai trụ thấp hai bên, lối ra vào giữa hai trụ rộng 4 u
- Càng ra xa càng nhiều đồ và sinh vật, khu Gần trạm thưa hơn trước
- Bản trước: Vành đai ngoài rộng gấp đôi, 240 x 96 u: thêm hai cột và một hàng ở phía bắc, hai Oxygen Cache
- Station Cinder theo bản vẽ mới: cửa C1 còn 4 u, cửa sang khoang lái nhỏ lại và nằm sát góc bắc, kho lớn ở góc đông nam phòng boss
- Việt và Niamh dựng lại chi tiết theo đúng nét vẽ của Art, bấm N để đổi người, vòng chân và vạch ngắm đổi màu theo người
- Phiên bán đầu tiên: tàu của Tikko đậu thêm 1 giây để kịp đọc lời thoại
- Chơi được trọn chương 1, từ tỉnh dậy tới lắp xong động cơ
- HUD mới lúc bay
- Driftlife và khách ở cảng còn là hình khối
- Số liệu chương 1 còn là số thử


