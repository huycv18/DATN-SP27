# Thiết kế hàng bán chương 1 (GD-183)

gd-quan chủ trì, gd-story góp phần khách, 2026-12-29. Trạng thái: bảy món và hướng LOCKED (Lead "Duyệt" 2026-12-29). Giá, giây chế và phần Elonko còn PROPOSED. Chưa sửa GDD, config, mã. Thay cho `bang-mon-gd183.md`.

## Tóm tắt cho Lead

**Ember là ngọn đèn duy nhất đứng yên trong bãi vỡ. Ai hỏng thì ghé vào, ai trôi thì mình ra kéo về.**

Khách là dân Oru: sống luôn trên tàu, lang thang nhiều tuần, không có cảng nhà, tàu nhỏ không có xưởng. Ember có máy chế và lấy được thứ nơi khác không có: xác Cradle và Driftlife.

| Vai | Tàu tới vì | Người chơi làm | Thấy gì |
|---|---|---|---|
| Bán | Sắp thiếu một thứ | Giao đúng món | Tàu đi tiếp được |
| Sửa | Đang hỏng | Giao phụ tùng, lắp giúp nếu tàu nhờ | Chỗ hỏng lành ngay trước mắt |
| Cứu (sau MVP) | Không tự tới được | Ban ngày kéo tàu trôi về, tối nó thành khách | Con tàu tối đen sáng đèn lại |
| Khách VIP | Không thiếu gì, chỉ muốn một thứ | Chế món đặt riêng, khó hơn hẳn. Hai người: Elonko, trùm tên lửa, rồi Trumbo, vua chốt kèo (Lead chốt 2026-12-30) | Tên lửa lần đầu chạy mà không nổ |

**Bảy món.** Mỗi món là một chỗ hỏng nhìn thấy được trên tàu:

| Món | Vai | Tàu đang bị gì | Làm từ |
|---|---|---|---|
| Bộ vá vỏ | Sửa | Vỏ thủng, xì hơi trắng | Mảnh vỏ |
| Lõi lọc khí | Sửa | Kính buồng lái mờ đục | Driftmoth, quặng sắt |
| Tấm chắn nhiệt | Sửa | Mũi tàu cháy sém, còn đỏ | Skitter Ray, mảnh vỏ |
| Pin khởi động | Sửa | Tắt hết đèn, còn một bóng chập chờn | Arc Eel, bo mạch |
| Bình đẩy | Bán | Trôi nghiêng, ống đuôi chỉ khạc tia lửa | Băng, mảnh vỏ |
| Cáp kéo tàu | Bán | Kéo một khối xác bằng sợi dây sắp đứt | Dây cáp, quặng sắt |
| Thuốc tê | Bán | Tàu bay giật từng nhịp như lái một tay, cửa treo tấm vải sọc | Sting Krill, băng |

**Chơi khác hôm nay ở đâu:**
- Tàu còn đang vào dock là đã thấy nó hỏng gì. Ai để ý thì chuẩn bị trước vài giây. Thẻ đơn vẫn hiện khi tàu cập, nên ai không để ý vẫn chơi như thường.
- Giao xong, con tàu được chữa trước mắt người chơi rồi mới rời bến. Đây là phần thưởng chính.
- Mỗi món kéo người chơi tới một kiểu chuyến: gần an toàn, đi đêm, đi xa, hay săn con nguy hiểm.

**Nói thẳng:**
- **Tiền:** giá thử ra 1.811 tới 3.038 Tally một phiên, gấp **1,5 tới 2,6 lần** hiện nay (khoảng 1.170). Phải hạ giá trước khi làm.
- **Độ khó:** số đơn giao ngang hiện nay, nhưng đó là phép tính, chưa chơi thật.
- **Đọc tàu:** không cho lợi thế lớn, vì thẻ hiện ngay sau đó. Giá trị của nó là làm con tàu có chuyện, không phải làm khó người chơi.

**Còn treo:** đồ Trái Đất giờ có chỗ dùng là Lõi đẩy của Elonko, nhưng chỉ 3 món. Cả chương nhặt được nhiều hơn thế, nên đề xuất cho rơi ít đi ở ngoài bãi (mục 8.6).

**Cần Lead quyết:** bảy món này đã đúng là thứ người ta ghé vào mua vì cần chưa? Đề xuất duyệt cả bảy, rồi gd-economy cân giá.

**Làm lúc nào:** bảy món, dấu hiệu, cảnh chữa tàu, nối dịch vụ và Elonko làm trong chương 1. Elonko thêm khoảng 3 phút (ước). Cứu tàu trôi cần mã mới nên để sau MVP, trừ khi Tech Lead thấy rẻ.

## 1. Ai ghé

Chương 1 chỉ có dân Oru: Tikko và những tàu Oru không tên. Để mỗi con tàu có lai lịch, chia tàu không tên thành bốn nghề. Mỗi nghề là một màu cộng một món đồ gắn trên cùng thân tàu đang có, không vẽ tàu mới. Ở khung điện thoại 962x325, tàu chỉ rộng khoảng 56 px, nên màu là chính, đồ gắn chỉ thấy rõ trên máy tính.

| Tàu | Làm gì trong bãi vỡ | Nhìn ra bằng | Hay thiếu | Ghé khi |
|---|---|---|---|---|
| Tikko (Loose Bolt) | Gom phế liệu, gom hộ đồ Trái Đất cho một nhà sưu tầm giấu mặt | Tàu đã quen | Cáp kéo tàu, Lõi lọc khí, Bộ vá vỏ | Từ tối ngày 1 |
| Tàu kéo xác | Kéo khối xác lớn ra chỗ trống để tháo | Màu gỉ, móc kéo sau đuôi | Cáp kéo tàu, Bộ vá vỏ, Tấm chắn nhiệt | Từ tối bán tạm |
| Tàu đẽo băng | Đẽo băng ở vùng lạnh, gần ổ Driftlife | Màu lam, mũi khoan trước | Bình đẩy, Tấm chắn nhiệt, Thuốc tê, Pin khởi động | Đủ ba dock |
| Tàu chở cả nhà | Cả nhà sống trên một con tàu cũ | Màu kem, dây phơi đồ trên nóc | Lõi lọc khí, Thuốc tê, Bộ vá vỏ | Đủ ba dock |
| Tàu nhặt vụn | Lượn nhanh nhặt đồ rơi, luôn đang trễ | Màu cát, lưới nhặt hai bên | Pin khởi động, Bình đẩy, Cáp kéo tàu | Đủ ba dock |

"Luôn đang trễ" là tính của tàu vãng lai đã có trong GDD. Bốn nghề, màu và đồ gắn là đề xuất mới. Không có tàu chở khách hay đoàn tàu buôn: dân Oru tàu nhỏ, đi lẻ, và bãi vỡ đang bị The Wardens canh.

Ở các tối bán tạm chỉ có Bộ vá vỏ, nên chỉ có Tikko và tàu kéo xác ghé, tàu nào cũng thủng vỏ.

Mỗi lúc chỉ có một Tikko ở cảng. Món nào Tikko hay gọi cũng có nghề khác gọi được, nên khi Tikko đang ở dock thì tàu sau là nghề khác.

**Chương sau (không làm bây giờ):** cùng cách này áp được cho mọi tàu đã có trong GDD. Lamplighter hay rò vỏ, Iron Keel cần cáp kéo, Stayfast thiếu khí thở, Tàu đơn gấp cần bình đẩy, Glasswing tìm con còn sống. Riêng Tàu lạ của Maro không hỏng gì cả. Người chơi quen đọc tàu sẽ thấy lạ trước khi truyện nói ra.

## 2. Bảy món và phép thử bến đỗ

Ba câu: (1) còn ba ngày mới tới chỗ kế, có chịu ghé và trả tiền không, (2) vì sao mua ở Ember, (3) dùng ngay chuyến này và thấy được không.

| Món | 1. Không có thì sao | 2. Vì sao ở Ember | 3. Giao xong thấy gì |
|---|---|---|---|
| Bộ vá vỏ | Khí rò hết trước khi tới nơi | Bãi vỡ đầy mảnh nhọn. Vỏ Cradle dày hơn vỏ tàu Oru, vá bằng nó là chắc | Tấm vá ốp lên lỗ, hết xì hơi |
| Cáp kéo tàu | Đứt dây là mất cả khối xác, tức là mất công nhiều ngày | Cáp Cradle vốn để giữ những khối nặng cả trạm | Sợi cáp mới căng thẳng, khối xác thôi lắc |
| Lõi lọc khí | Cả tàu thở bụi, ho, rồi ngạt | Cánh Driftmoth giữ được bụi mịn, chúng chỉ sống quanh đây | Kính trong lại, thấy người lái |
| Tấm chắn nhiệt | Lần cọ mảnh vỡ sau là cháy tới buồng lái | Da Skitter Ray tản nhiệt, chúng lướt sát mảnh vỡ mà không bỏng | Mũi tàu hết đỏ, có một lớp da tím sẫm |
| Bình đẩy | Trôi giữa bãi, không dừng được | Băng trong bãi hóa hơi là đẩy được tàu, Ember có máy nén vào bình | Ống đuôi phụt đều, tàu thẳng lại |
| Thuốc tê | Người lái đau quá không giữ nổi cần | Gai Sting Krill làm tê. Đây cũng là con vừa chích họ | Tấm vải sọc được kéo vào, tàu rời bến bay êm |
| Pin khởi động | Tàu chết máy ngay tại dock | Arc Eel tích điện trong thân, một con đủ khởi động một tàu | Đèn sáng dần từ đuôi lên mũi |

Cả bảy qua được ba câu. Mạnh nhất là Cáp kéo tàu, Bộ vá vỏ và Lõi lọc khí.

**Hệ quả cần biết:** đồ Trái Đất không còn dùng cho món thường nào. Chỗ dùng duy nhất là Lõi đẩy của Elonko (mục 8.6).

**Vai trò riêng của bốn loài:** Driftmoth lọc bụi, Skitter Ray chịu nóng, Sting Krill làm tê, Arc Eel tích điện. Hai loài sau khớp với đòn đánh đã có trong game: gai Sting Krill làm người chơi khựng lại, Arc Eel phóng điện. Hai loài trước là đề xuất mới, gd-combat và gd-story cần xem.

## 3. Nhìn tàu biết nó hỏng gì

### 3.1. Thấy gì, lúc nào

| Lúc | Thấy gì | Biết gì |
|---|---|---|
| Tàu chờ ngoài xa | Bóng tàu nhỏ | Còn khách, chưa biết họ cần gì |
| Tàu quay đầu vào dock (khoảng 3 giây) | Màu nghề và chỗ hỏng | Nhìn chỗ hỏng là biết món |
| Tàu đã cập | Thêm thẻ đơn như hiện nay, có tên món và mức sao | Đủ để giao |

### 3.2. Vì sao không phá luật tàu gọi ngẫu nhiên

D-TRADE-13 (đã khóa) ghi món được chọn ngẫu nhiên đều trong các loại còn khả dụng, không theo nhóm khách. Thiết kế này giữ nguyên, chỉ thêm một bước chọn hình sau đó:

1. Tàu quay đầu vào dock. Game rút đều một món trong menu còn suất, như nay.
2. Game chọn một nghề hợp với món đó theo bảng ở mục 1. Tikko đang ở dock hoặc đang vào dock thì không chọn lại Tikko.
3. Tàu hiện màu của nghề đó và chỗ hỏng của món đó. Đơn, thẻ và kiên nhẫn vẫn bắt đầu khi tàu cập xong.

Mỗi món vẫn được gọi nhiều như nhau. Người chơi thì thấy "tàu đẽo băng không bao giờ gọi cáp kéo". Vẫn không có dự báo trước phiên (D-TRADE-14).

Trong khoảng 3 giây tàu trượt vào, nếu suất vừa rút bị tàu khác lấy mất thì sao? Không xảy ra: suất được tính cho tàu này ngay lúc rút. Hết suất thì tàu ngoài không vào dock, nên không có tàu nào vào mà không mang chỗ hỏng.

### 3.3. Quy tắc cho dấu hiệu

- Chỉ là hiệu ứng nhỏ trên hình tàu đang có. Không thêm bảng, không thêm chữ.
- Mỗi dấu hiệu khác nhau về cả hình lẫn vị trí, không chỉ khác màu: đuôi (cáp, đẩy), mũi (chắn nhiệt), thân (vá), kính lái (lọc khí), cửa (thuốc tê), cả tàu (pin). Chỉ một món báo bằng đèn là Pin. Bật Giảm chuyển động thì vẫn đọc được bằng hình.
- Trong một phiên chỉ có tối đa bốn dấu hiệu, vì menu có bốn ô, và đó là bốn món người chơi vừa tự chọn.
- **Đã thử ở cỡ thật:** vẽ thô bảy dấu lên hình tàu đang có, thu về khung 962x325 (`thu-dau-hieu-962x325.png`). Cả bảy phân biệt được với nhau và với tàu lành. Ba chỗ phải sửa khi vẽ thật: tia lửa của Bình đẩy quá mỏng. Kính đục màu vàng trông như vật gắn thêm và chìm trên tàu vàng của Tikko, nên đổi sang nâu xám. Tấm vải sọc của Thuốc tê nhìn rõ nhưng chưa gợi được "người lái đang đau". Phần chuyển động chưa thử.
- **Dạy không cần chữ:** thẻ hiện ngay sau dấu hiệu, nên người chơi tự ghép hai thứ sau vài tàu.
- **Đừng lẫn với dịch vụ:** dịch vụ đi theo món (mục 7.1) và phần lớn chỉ hiện sau khi giao, lúc chỗ hỏng đã lành. Dấu dịch vụ giữ biểu tượng cũ ở mép dock.

## 4. Món, sao và chuyến đi ngày mai

### 4.1. Công thức

| Món | Công thức | Giây chế | Giá thử | Mở khi (cần đủ ba dock, trừ Bộ vá) |
|---|---|---|---|---|
| Bộ vá vỏ | 4 mảnh vỏ | 7 | 35 | Tối ngày 1 |
| Cáp kéo tàu | 3 dây cáp, 1 quặng sắt | 8 | 65 | Có sẵn đồ |
| Lõi lọc khí | 1 Driftmoth, 1 quặng sắt | 8 | 80 | Bắt hoặc hạ được Driftmoth |
| Tấm chắn nhiệt | 1 Skitter Ray, 2 mảnh vỏ | 12 | 120 | Bắt hoặc hạ được Skitter Ray |
| Bình đẩy | 2 băng, 2 mảnh vỏ | 10 | 75 | Có Thermal Cutter |
| Thuốc tê | 1 Sting Krill, 1 băng | 10 | 100 | Có Thermal Cutter |
| Pin khởi động | 1 Arc Eel, 1 bo mạch | 16 | 275 | Hạ được Arc Eel. Muốn có sao thì cần Tether cấp 2 |

**Giá đã cân** (gd-economy, PROPOSED) nằm ở `gdd/he-thong/kinh-te-tien-trinh.md` mục 3.3, thấp hơn cột giá thử. Cột giá thử giữ lại để đọc số đo ở mục 11.1.

Giá thử là tổng giá bán riêng nguyên liệu cộng khoảng 30%, trừ Bộ vá giữ giá hiện nay. Món có Driftlife tính 2 sao. Bo mạch hiện không có món bán riêng nên tạm lấy 35. Giá này chỉ để chạy mô hình.

Đơn đầu của Tikko vẫn là 4 mảnh vỏ, 35 Tally, giữ nguyên.

**Mã, để mọi vai dùng chung (GDM và Tech Lead chốt).** Chỉ Bộ vá vỏ giữ mã cũ, vì công thức và giá không đổi. Sáu món kia dùng mã mới, không tái dùng mã cũ, để hàng cũ trong bản lưu không biến thành món khác.

| Mã | Công thức | Món |
|---|---|---|
| CGO-101 | RCP-601 | Bộ vá vỏ (trước là Hàng phế liệu) |
| CGO-115 | RCP-615 | Cáp kéo tàu |
| CGO-116 | RCP-616 | Bình đẩy |
| CGO-161 | RCP-661 | Lõi lọc khí |
| CGO-162 | RCP-662 | Tấm chắn nhiệt |
| CGO-163 | RCP-663 | Thuốc tê |
| CGO-164 | RCP-664 | Pin khởi động |

Bỏ khỏi menu: CGO-102, 103, 104, 109, 113, 151, 152, 153, 154.

**Bản lưu cũ:** thành phẩm mang mã đã bỏ đổi về nguyên liệu của công thức cũ. Món từ Driftlife trả lại mẫu vật đúng loài: cấp chết trả mẫu chết, n sao trả mẫu sống n sao, cân nặng lấy giữa khoảng của loài. Mã đã bỏ cũng gỡ khỏi menu đã lưu và công thức đang ghim. CGO-101 giữ nguyên. Không ai được lợi, không ai mất gì.

### 4.2. Số sao nghĩa là gì

Một câu chung: **con vật càng lành lúc bắt thì món dùng càng lâu.** Khớp với luật đang có: sao tính theo máu còn lại khi bắt.

| Món | Từ con đã chết | 3 sao |
|---|---|---|
| Lõi lọc khí | Cánh rách, lọc được vài ngày | Cánh nguyên, lọc cả mùa |
| Tấm chắn nhiệt | Da thủng, chịu được một lần cọ | Da liền, chịu được nhiều lần |
| Thuốc tê | Nọc loãng, đỡ tới tối | Nọc đặc, đỡ tới khi lành |
| Pin khởi động | Đủ nổ máy một lần | Chạy được cả chuyến |

Tàu gọi đúng một mức sao và mức đó hiện trên thẻ, như luật hiện nay. Hết con 3 sao thì mức đó hết suất, không tự thay bằng con thấp hơn. Ba món không có Driftlife thì không có sao.

### 4.3. Mỗi món kéo người chơi tới một kiểu chuyến

| Món muốn bán tối mai | Phải đi đâu | Kiểu chuyến |
|---|---|---|
| Bộ vá vỏ, Lõi lọc khí | Khu Gần. Driftmoth là 66% số nhóm ở đây | An toàn, nhanh |
| Cáp kéo tàu | Khu Gần và Giữa, hành lang có hòm và bãi trống có quặng | Vơ đều tay, nặng túi |
| Tấm chắn nhiệt | Khu Gần và Giữa ban ngày (khoảng 30%). Ban đêm ở khu Gần lên 57% | Đuổi bắt, hoặc **đi đêm** |
| Pin khởi động, phần bo mạch | Hòm kỹ thuật ở mọi khu, hòm trong Station Cinder cho nhiều hơn mỗi lần | Vào sâu trong Cinder |
| Bình đẩy | Bãi trống ở mọi khu có băng, hai cụm lớn ở khu Xa thì chắc chắn có | Cần Thermal Cutter, đi xa thì chắc ăn |
| Thuốc tê | Khu Xa (29%), Giữa (18%) | Đi xa và đụng cả đàn |
| Pin khởi động | Khu Xa (25%), quanh xác tàu có điện | Một con nguy hiểm, một món đắt nhất |

Tỉ lệ là phần trong số nhóm Driftlife của khu, lấy từ `config/chuong-1/SpawnEntry.csv`.

**Quyết định thật ở đây:** đi đêm thì tối đó không bán. Người chơi đổi một phiên lấy Skitter Ray cho phiên sau. Còn Arc Eel nặng 6 tới 9 kg, một con chiếm gần một phần ba túi 30 kg, nên đi săn pin là bỏ lại nhiều thứ khác.

**Để kế hoạch không bị quên:** game đã có ghim công thức. Cho ghim cả món bán, khi ra ngoài thấy còn thiếu nguyên liệu gì.

**Rủi ro bán hết đồ sửa trạm:** động cơ giai đoạn 1 cần 24 mảnh vỏ và 16 quặng sắt. Mảnh vỏ có trong ba món, quặng sắt trong hai món. Màn chuẩn bị nên ghi "còn cần cho động cơ" cạnh hai thứ này. Bo mạch thì không còn phòng nào cần khi đã bán được Pin, chỉ tranh với nâng cấp.

## 5. Người chơi quyết định gì

### 5.1. Trước phiên

| Quyết định | Hôm nay | Thiết kế mới |
|---|---|---|
| Chọn bốn món | Lấy bốn món đắt nhất đang có | Vẫn xét giá, thêm một câu: bốn món đó có quá chậm cho máy không. Chỉ thành lựa chọn thật khi có món thứ năm, tức là đã hạ được Arc Eel hoặc có Thermal Cutter. Trước đó bốn món cho bốn ô |
| Nạp bao nhiêu | Một nguyên liệu, tính nhẩm | Hai món tranh nhau một thứ. Ví dụ 7 băng chia cho Bình đẩy (2 mỗi bình) và Thuốc tê (1 mỗi liều) |
| Giữ hay bán | Ít khi phải nghĩ | Mảnh vỏ còn phải để dành cho động cơ |

### 5.2. Trong phiên

| Quyết định | Vì sao có thật |
|---|---|
| Giao tàu nào trước | Khoảng 8 trên 10 lần giao có từ hai tàu đang chờ |
| Rảnh tay làm gì | Nhìn ba dock là biết máy sắp làm gì. Có tàu tối đèn đang vào thì máy sắp bận 16 giây với Pin: đi làm mát hoặc nhận dịch vụ. Toàn món nhanh thì đứng gần quầy |
| Nhận dịch vụ hay thôi | Dịch vụ giờ nối với món vừa giao (mục 7.1), nên biết trước tàu nào hay nhờ việc gì |

**Thưởng cho giao kịp:** giữ tip như hiện nay, giao càng sớm càng nhiều, tối đa 25% giá món. Không thêm khoản thưởng nào.

### 5.3. Các cách đã cân

| Cách | Đo trên mô hình | Kết luận |
|---|---|---|
| **Thấy chỗ hỏng khi tàu vào, thẻ hiện khi tàu cập** | Không đổi nhịp phiên | **GDM chốt.** Dễ chơi, chỉ phải sửa chữ về lúc giữ suất |
| Giấu tên món, bấm hỏi mới hiện, đoán đúng có thưởng | Người đọc đúng được thêm khoảng 6 tới 9% | Bỏ. Thêm một nút và một trạng thái cho người mới. Máy chế theo thứ tự đơn, nên người chơi giao theo thứ tự tàu đến là gần như luôn đúng, không cần đọc dấu hiệu |
| Thấy chỗ hỏng từ xa, tự chọn tàu nào vào trước | Tally đổi từ -2 tới +5% | Bỏ. Cuối cùng tàu nào cũng được phục vụ |
| Tàu mang hai dấu hiệu, phải suy ra cái nào là gốc | Chưa đo | Bỏ. Thẻ đã hiện tên món nên không còn gì để suy, và gd-qa chỉ ra cả ba cặp thử đều suy được ra món khác |
| Cho máy chế trước khi có đơn | Một người +5 tới 9%, hai người +1 tới 3% | Bỏ. Trái D-TRADE-01 |

### 5.4. Cùng một phiên, hai người chơi

Ví dụ minh họa, tính tay theo giây chế ở mục 4 và luật nhiệt hiện nay (máy chạy thì nóng 3 mỗi giây, cảnh báo ở 60, dừng ở 100, chạy lại dưới 70, làm mát bằng tay hạ 15 mỗi giây). Trên mức cảnh báo, bản web hiện cho máy chạy chậm còn 0,75. Bảng chỉ kể hai phút đầu của phiên năm phút. Menu: Bộ vá vỏ, Lõi lọc khí, Tấm chắn nhiệt, Pin khởi động.

| Giây | Chuyện xảy ra | Người mới | Người giỏi |
|---|---|---|---|
| 0:05 | Tàu chở cả nhà đậu dock 1, kính mờ đục. Máy bắt đầu làm Lõi lọc khí | Đọc thẻ, đứng chờ ở quầy | Biết từ lúc tàu đang vào, đứng sẵn ở quầy |
| 0:12 | Tàu nhặt vụn đậu dock 2, tối đèn | Nhìn máy | Thấy tối đèn từ 0:09, biết máy sắp bận 16 giây |
| 0:13 | Lõi lọc khí ra quầy | Giao. Kính trong lại | Giao. Kính trong lại |
| 0:17 | Máy đang làm Pin, nhiệt 36 | Quay về quầy đứng chờ Pin | Làm mát 3 giây, nhiệt về 0 |
| 0:21 | Tàu kéo xác đậu dock 3, xì hơi trắng | Chạy sang dock 3 xem thẻ | Biết sau Pin là Bộ vá, quay lại quầy |
| 0:25 | Nhiệt của người mới chạm 60 | Máy đỏ, chạy chậm lại, chưa để ý | Nhiệt mới 15 |
| 0:29 | Pin xong | Pin ra lúc 0:30, giao dock 2 | Giao dock 2. Đèn sáng từ đuôi lên mũi |
| 0:36 | Tới lượt Bộ vá, rồi Tấm chắn cho tàu mới ở dock 1 | Đứng chờ, Bộ vá vẫn chưa ra | Bộ vá ra quầy, giao, rồi làm mát lần nữa |
| 0:38 | Nhiệt của người mới chạm 100 | Máy đứng khi Bộ vá gần xong. Khoảng 10 giây sau mới tới van | Máy vẫn chạy |
| 0:48 | | Đang làm mát. Bộ vá ra lúc 0:51, Tấm chắn khoảng 1:04 | Tấm chắn ra quầy, sớm hơn người mới khoảng 15 giây |
| 1:20 | Một tàu tối đèn nữa vào dock 2 | Máy còn nợ hai món phía trước | Máy làm Pin ngay |
| 1:30 | Tàu ở dock 1 nhận Tấm chắn nhiệt xong, nhờ hàn giúp | Nhận, trong lúc quầy có hai món | Nhận, vì máy đang bận Pin tới 1:36 |
| 2:05 | Tàu tối đèn hết 45 giây kiên nhẫn | Mất đơn Pin, đơn đắt nhất. Tàu lết đi, vẫn tối đèn | Đã giao từ khoảng 1:40 |

Người giỏi không hơn ở chỗ đoán. Họ hơn ở chỗ dùng vài giây biết trước để làm việc khác đúng lúc.

## 6. Giao xong thì thấy gì

Đây là phần thưởng chính, nên đi trước con số Tally.

1. Hàng rời tay người chơi, bay vào tàu.
2. Chỗ hỏng được chữa trong khoảng 1 giây, theo cột "Giao xong thấy gì" ở mục 2.
3. Người lái phản ứng: vẫy tay, bấm còi. Sau đó Tally mới bay lên.
4. Tàu rời bến trong tình trạng lành. Bay thẳng, sáng đèn.

**Không giao kịp:** tàu rời bến vẫn hỏng, chậm và lệch. Không thêm hình phạt nào ngoài luật hiện nay. Nhìn thấy nó lết đi là đủ.

**Giá phải trả:** tàu ở lại dock thêm 1 giây, từ 2 thành 3. Đã đo: gần như không đổi số đơn và Tally.

**Việc cho Art, nếu Lead duyệt:** một dấu hiệu là một lớp vẽ đè bật tắt được, "chữa" chủ yếu là tắt lớp đó. Cần bảy lớp chỗ hỏng, bốn bộ đồ gắn theo nghề, và vài mảnh còn lại sau khi chữa (tấm vá, cáp mới, lớp da). Bảy hình món vẽ sau. Dấu hiệu dễ lẫn nhất là Bộ vá và Bình đẩy, vì đều có thứ phụt ra khỏi tàu: hơi vá ở giữa thân và đi ra liên tục, tia lửa ở đuôi và ngắt quãng.

## 7. Ba vai: Bán, Sửa, Cứu

### 7.1. Sửa: nối món với dịch vụ

Cảng đã có ba dịch vụ (nạp năng lượng, vá vỏ, chẩn đoán) nhưng đang rời khỏi món bán: tàu mua cáp rồi nhờ vá vỏ, không ai hiểu vì sao. Nối lại thành một việc liền mạch:

| Dịch vụ | Đi sau món nào | Chuyện diễn ra |
|---|---|---|
| Vá vỏ (Hull Repair) | Bộ vá vỏ, Tấm chắn nhiệt, Cáp kéo tàu | Vừa đưa tấm vá, tàu nhờ hàn giúp từng điểm |
| Nạp năng lượng (Recharging) | Pin khởi động, Bình đẩy | Vừa đưa pin, tàu nhờ mồi cho nổ máy |
| Chẩn đoán (Diagnostics) | Lõi lọc khí | Lắp xong, tàu nhờ dò xem chạy đúng chưa |

Thuốc tê không kéo theo dịch vụ nào. Bảng này áp cho dịch vụ nhờ **sau khi giao**. Dịch vụ nhờ trước khi giao vẫn chọn trong cả ba loại như hiện nay, nên phiên nào cũng có thể gặp đủ ba.

**Tàu lành hai bậc:** giao đúng món là đủ để đi tiếp, chỗ hỏng hết. Làm thêm dịch vụ thì lành hẳn: tấm vá phẳng lì, đèn sáng hết cỡ. Bỏ qua dịch vụ không bị phạt.

**Có quá tải không:** không, nếu giữ tần suất dịch vụ như hiện nay. Đo với menu Bộ vá, Cáp, Lọc khí, Chắn nhiệt:

| Tàu nhờ dịch vụ | Người mới, đơn giao | Trung bình, đơn giao | Người mới, Tally thử |
|---|---|---|---|
| Không bao giờ | 19,9 | 21,4 | 1.635 |
| Như nay: 15% trước giao, 25% sau giao | 18,1 | 20,3 | 1.568 |
| Mọi tàu sau khi giao | 14,3 | 16,4 | 1.381 |

Vì vậy dịch vụ chỉ đổi **nội dung**, không đổi **số lần**. Bắt mọi tàu làm đủ hai bước thì người mới mất 21% số đơn so với hiện nay. Hai người chơi thì khác: họ làm kịp cả hai bước, tiền tăng 17%. Muốn cho co-op nhiều dịch vụ hơn thì để sau, khi đã chơi thử.

### 7.2. Cứu: tàu trôi ngoài bãi (sau MVP)

**Để sau MVP, trừ khi Tech Lead thấy rẻ:** mã hiện chỉ kéo được vật trong Station Cinder, kéo một con tàu ngoài bãi là mã mới. Phần dưới là thiết kế để sẵn.

Đây là chỗ ban ngày và ban đêm chạm nhau. Bản đầu chỉ có một con tàu dựng sẵn.

**Pim, tàu Old Kettle.** Người Oru già, đẽo băng một mình. Máy đông cứng, trôi nhiều ngày.

| Lúc | Chuyện gì xảy ra |
|---|---|
| Ban ngày, sau khi đủ ba dock | Người chơi thấy một tàu tối đen trôi chậm, còn một bóng đèn chập chờn. Trùng dấu hiệu của Pin khởi động, nên ai từng bán pin là hiểu ngay |
| Kéo về | Cùng luật với dây kéo buồng ngủ đông: gắn 0,4 giây, một mình kéo 3 u mỗi giây, hai người nhanh hơn. Kéo tới lối thoát như kéo buồng |
| Tối đó và các tối sau | Old Kettle nằm cạnh cảng, vẫn tối, không chiếm dock |
| Tối nào menu có Pin | Pim vào dock đầu tiên và gọi Pin. Giao xong, đèn sáng từ đuôi lên mũi |
| Về sau | Pim thành khách quen: một tàu đẽo băng có tên, thỉnh thoảng ghé như mọi tàu |

- Không gặp, không kéo, hay thả giữa đường đều không sao. Hôm sau tàu vẫn ở chỗ cũ, giống luật buồng ngủ đông.
- Pim không phải điều kiện của mốc truyện nào.
- Đơn của Pim là đơn dựng sẵn, như đơn đầu tiên của Tikko. Đây là **ngoại lệ một lần của D-TRADE-13**, cần Lead duyệt khi làm. Đơn này chiếm một suất Pin trong menu.
- Pim nhận Pin mức sao nào cũng được, kể cả từ con đã chết.
- Kéo về là được cảm ơn và một ít RP ngay, không phải đợi có Pin. Trong kho sẵn một Pin thì đưa thẳng cho Pim được, ngoài giờ bán.
- Pim đi được là nhờ Arc Eel, con nguy hiểm nhất chương 1. Con đã chết cũng làm pin được, nên người chơi yếu tay vẫn cứu được.

**Chỗ đặt (gd-world đo trên 60 map):** ngay sau cổng Tháp Đôi, cách cửa khí 80 u, kéo về khoảng 27 giây. Đường về không có hazard cắt ngang, hai bên trống ít nhất 3,4 u.

**Cỡ tàu:** rộng không quá 3 u, dài không quá 5 u để kéo lọt.

**Vee, tàu Patch Home** là ca mẫu cho vai Sửa: mẹ và ba đứa nhỏ, hệ khí hỏng. Không cần luật mới: một tàu chở cả nhà có tên, gọi Lõi lọc khí rồi nhờ chẩn đoán. Chỉ tốn chân dung và vài câu thoại, làm khi còn sức.

**Xa hơn nữa:** mỗi ngày một tàu trôi khác nhau. Phần này cần nhiều tàu, nhiều chỗ đặt, luật chọn tàu nào, và cân tiền thưởng để kéo tàu không lời hơn đi nhặt đồ.

## 8. Khách VIP: Elonko, trùm tên lửa

Lead chốt người ngày 2026-12-29. Lời thoại và ngoại hình do gd-story giữ ở `khach-dac-biet.md`. Mục này là món, cách tới, cảnh và thưởng, đều PROPOSED.

Khách thường **thiếu**. Elonko **muốn**: một cái lõi đẩy mạnh tới mức chính ông cũng sợ. Thứ ông thật sự cần là một người dám nói rằng ống xả lắp ngược.

### 8.1. Món: Lõi đẩy đặt riêng

| | |
|---|---|
| Công thức | 1 Arc Eel, 3 đồ Trái Đất, 1 bo mạch |
| Làm ở đâu | Xưởng, làm một lần. Không qua Fabricator, không vào menu |
| Mỗi thứ để làm gì | Arc Eel cho cú nổ máy. Bo mạch giữ nhịp. Đồ Trái Đất là mảnh máy của giống loài từng bay thật, cũng là thứ duy nhất trong tên lửa của Elonko không tự chế |
| Arc Eel mức nào | Con đã chết cũng được. Con sống 3 sao thì tên lửa bay hai vòng thay vì một |

**Khác đề xuất của GDM ở hai chỗ:**

1. **Không ghép từ Pin khởi động và Bình đẩy.** Hai món này là hàng của Fabricator, chỉ ra lò khi có đơn trong giờ bán. Người chơi không chủ động làm ra được, chỉ có khi bán ế. Bắt ghép chúng là bắt người chơi cố ý bán hỏng. Dùng thẳng nguyên liệu thô thì cùng ý mà không kẹt.
2. **Không bắt buộc Arc Eel 3 sao.** Bắt sống Arc Eel cần Tether cấp 2, giá 450 Tally. Trong mô hình, người mua Tether 2 trước van xong chương muộn hơn khoảng 5 phút (99 so với 94). Để 3 sao thành phần thưởng thêm thì người giỏi vẫn có lý do, còn người khác không bị kéo dài chương.

**Khó ở đâu:** Arc Eel là con nguy hiểm nhất chương 1, và nặng 6 tới 9 kg trong túi 30 kg. Đồ Trái Đất nằm nhiều nhất trong Station Cinder: một hòm thường ở đó có 57% khả năng có, trung bình 0,86 món mỗi hòm. Tới lúc gặp Elonko, người chơi đã vào Cinder hai lần nên thường đã có sẵn vài món.

### 8.2. Tới lúc nào, đứng ở đâu

| Lúc | Chuyện gì xảy ra |
|---|---|
| Lần đầu | Tối có phiên đủ ba dock đầu tiên, sau bảng tổng kết. Khoảng phút 50 với người trung bình |
| Đứng ở đâu | Tên lửa lơ lửng **ngoài mép cảng phía dock 3**, góc phải dưới màn, đuôi còn bốc khói. Tọa độ thử (5, -5,5) u, tính từ giữa cảng (PROPOSED). Không đứng sau dock 2 vì chỗ đó nằm dưới ô Tally và nút tạm dừng (GD-186). Không cập, không chiếm dock, vì chính Linh không cho cập |
| Nói xong | Elonko bay đi. Công thức hiện ở Xưởng, ghim được như mọi công thức |
| Khi chưa có món | Ông không vào cảng và không có cảnh nào. Cứ vài tối, giữa giờ bán, có một tiếng nổ nhỏ, một vệt khói ở nền xa và một câu trên loa (ba câu ở `khach-dac-biet.md`). Đủ để nhớ, không bắt bấm gì |
| Khi kho đã có món | Lần kế tiếp có bảng tổng kết hoặc vào Buồng ngủ đông thì ông tới nhận. Chế xong sau bảng tổng kết thì gặp ngay lúc đi ngủ tối đó |
| Tối không bán | Cảnh chạy khi người chơi vào Buồng ngủ đông, qua loa trạm |

- Mỗi tối tối đa một cảnh. Có cảnh truyện chính thì Elonko nhường sang tối sau.
- Không hạn, không phạt. Kết chương mà chưa làm thì Elonko vẫn chờ.
- Không cần đơn đặt trước, không chiếm suất bán hay thời gian phiên.

### 8.3. Giao xong thì thấy gì

1. Ingrid bảo lật ống xả lại. Elonko im một nhịp.
2. Tên lửa nổ máy. Khung hình rung nhẹ, ai cũng chờ nó nổ.
3. Nó **không nổ**. Nó bay từ phía dock 3 thành một vòng gọn quanh cảng, cách mép sàn khoảng 2 u, kéo vệt sáng dài qua cả ba dock, rồi về chỗ cũ.
4. Elonko đứng nhìn, hơi thất vọng.

**Khung hình của cảnh (PROPOSED):** camera đặt giữa cảng, đứng yên, cỡ 6,5 trên mọi máy, đặt sẵn từ lúc cảnh mở ra. HUD ẩn cả cảnh. Lúc tên lửa bay thì cất hộp thoại, bay xong mới nói tiếp. Đo ở 962 x 325, tính cả thân tên lửa cao 1,8 u:

| Khung | Vòng bay theo chiều dọc màn 325 px | Thấy trọn không |
|---|---|---|
| Cỡ 6,5, đứng giữa cảng | 10 tới 315 | Có |
| Cỡ 5,4 bám theo người, như giờ bán trên điện thoại | -21 tới 346, hoặc lệch hơn | Không, bị cắt trên và dưới |

Chỗ đứng ở khung 6,5 là (667, 169), thân tên lửa vừa nằm trên hộp thoại (hộp thoại bắt đầu từ khoảng 201). Đây là phép tính từ camera của bản web, chưa thử bằng tay.

Các lần ghé sau, tên lửa vẫn nổ một phát nhỏ lúc tới, phụt khói đen rồi bay tiếp. Chỉ để vui: không hỏng gì, không đẩy ai, không ngắt việc đang làm. Bật Giảm chuyển động thì bỏ rung.

### 8.4. Thưởng

Không trả Tally. Hai thứ không mua được:

- **Vé số 18 đi Solace**, treo ở Trung tâm. Elonko đã "thành công ngoài dự kiến" mười bảy lần, vé này là chỗ có ghế.
- **Tiếng tăm:** ông đi khoe khắp bãi vỡ. Cộng một lần 15 RP (số thử). Hạng 2 cần 70 RP và một phiên thường được khoảng 45, nên 15 RP là một phần ba phiên. Ai đang có từ 55 RP thì lên Hạng 2 luôn, không sao. RP không khóa truyện (D-ECO-01), nên người bỏ qua Elonko không thiệt gì cho chương.

Đã cân mà không chọn: cho Elonko chở người chơi bay nhanh ra bãi. Rất hợp nhân vật, nhưng trùng việc của Skiff ở chương 2 và phải cân lại cả chuyến bay.

### 8.5. Thêm bao nhiêu phút

| Phần | Phút | Nguồn |
|---|---|---|
| Hai cảnh chính, 13 câu thoại và một vòng bay. Câu trên loa chạy trong giờ bán nên không cộng | 1,5 | Ước theo số câu |
| Đi hạ một Arc Eel, ghép vào chuyến đang bay | 1 | Ước. Tether cấp 1 cần khoảng 21 giây bắn, cộng né đòn |
| Chế và đi lại trong trạm | 0,5 | Ước |
| **Cộng** | **khoảng 3** | Chưa đo bằng sim cả chương |

Phần lớn rơi vào khoảng sau khi hạ boss, lúc người trung bình chỉ còn chờ đủ tiền mua van (đoạn này dài 13 tới 19 phút trong mô hình). Vì vậy với nhiều người Elonko lấp chỗ trống chứ không kéo dài. Nếu giữ công thức bắt buộc 3 sao thì cộng thêm khoảng 5 phút nữa.

### 8.6. Đồ Trái Đất: mới giải quyết một phần

Elonko dùng 3 món, một lần. Cả chương người chơi nhặt được nhiều hơn thế: mỗi chuyến trung bình khoảng 0,5 món, mười một chuyến là 5 tới 6, cộng các hòm trong Cinder. Phần còn lại vẫn nằm trong kho.

Đề xuất: gd-items giảm tỉ lệ đồ Trái Đất trong hòm thường ngoài bãi, giữ nguyên trong Cinder. Như vậy nó thành thứ hiếm phải vào Cinder mới có, đúng với Elonko hơn. Đổi cái gì vào chỗ trống đó thì gd-items và gd-economy quyết.

### 8.7. Ước lượng phần việc của cả tài liệu

Tính theo số thứ phải làm mới, chưa quy ra ngày. Tech Lead cần xem lại.

| Phần | Cơ chế mới | Hình mới | Lời thoại |
|---|---|---|---|
| Bảy món và dấu hiệu | Chọn nghề sau khi rút món, lớp chỗ hỏng, cảnh chữa | 7 lớp chỗ hỏng, 4 màu và đồ gắn, 7 hình món | Ít |
| Nối dịch vụ | Bảng món đi với dịch vụ | Không | Không |
| Elonko | Công thức riêng ở Xưởng, cảnh sau tổng kết, chờ kho có món thì quay lại | 1 tên lửa, 1 chân dung, 1 hình lõi đẩy, 1 tấm vé, cảnh bay một vòng | 13 câu |
| Pim (sau MVP) | Kéo vật ngoài bãi, đơn dựng sẵn, tàu đậu cạnh cảng | 1 tàu tối đèn, 1 chân dung | 2 tới 4 câu |
| Tàu trôi mỗi ngày (sau MVP) | Bộ sinh tàu trôi, cân thưởng | Nhiều tàu | Nhiều |

## 8b. Khách VIP thứ hai: Trumbo (PROPOSED, GD-195)

Vua chốt kèo người Oru: thứ gì cũng phải to nhất và mang tên ông. Thứ ông thật sự cần là một người thích mình không vì tiền. Lời và ngoại hình ở `khach-dac-biet.md` (tên cũ Dobu).

| Khung | Luật |
|---|---|
| Món | Bảng tên khổng lồ chịu nhiệt: 2 Skitter Ray còn sống 3 sao, 4 mảnh vỏ. Chế một lần ở Xưởng, không qua Fabricator. Không thêm nguyên liệu mới |
| Ghé lần đầu | Sau bảng tổng kết của một phiên đủ ba dock, sớm nhất là phiên kế tiếp sau tối Elonko ghé lần đầu. Không cần giao xong cho Elonko |
| Đứng ở đâu | Ngoài mép cảng phía dock 3, chỗ của Elonko. Không chiếm dock |
| Một tối một khách | Cả hai cùng tới hạn thì Elonko trước, Trumbo sang tối sau. Cảnh truyện chính vẫn được ưu tiên |
| Chờ bao lâu | Không hạn, không phạt. Kho có bảng tên thì lần kế tiếp có bảng tổng kết hoặc lúc đi ngủ ông tới nhận |
| Tối không bán | Cảnh chạy qua loa trạm ở Buồng ngủ đông, như Elonko |
| Nhận xong | 180 Tally và 15 RP một lần (số thử). Bảng không lọt cửa tàu ông nên ở lại, treo ngoài trạm: ra khỏi cửa khí là thấy chữ TRUMBO. Sau đó ông ghé chỉ để ngồi |

**Tiền:** không có công thức riêng. Nguyên liệu bằng đúng hai Tấm chắn nhiệt 3 sao, nên trả 2 x 90 Tally (`kinh-te-tien-trinh.md` mục 3.3). Một tối bán đủ ba dock ra khoảng 1.170 tới 1.290 Tally, nên 180 là khoảng 14 tới 15%, không vượt nguồn thu một tối. Người chơi không lời hơn so với bán hai tấm chắn (còn mất tip), cái được thêm là RP và tấm bảng.

**Lệch với lời thoại, cần gd-story sửa:** Ingrid đang báo giá 200 và Trumbo đòi 400. Đề xuất đổi thành "Một trăm tám mươi" và "Ba trăm sáu mươi". Ông vẫn đòi trả gấp đôi, Ingrid chỉ nhận 180.

**Vì sao 3 sao bắt buộc được, khác Elonko:** Skitter Ray bắt được bằng Tether cấp 1. Trong mô hình người trung bình ra 3 sao 68%, người mới 56%, nên chừng ba tới bốn con là đủ hai. Con dưới 3 sao vẫn bán được bình thường.

**Phần thêm:** khoảng 2 phút vào chương (ước, chưa sim). Mới phải làm: tàu, chân dung, hình bảng tên và bảng treo ngoài trạm ở lớp nền. Mã trong game giữ `dobu`, tên hiển thị khai một chỗ như Elonko.

## 9. Tới ngày 10 còn gì mới

Nói thật trước: theo mô hình, người trung bình xong chương 1 khoảng ngày 7 tới 9 và chỉ có 2 tới 4 phiên đủ ba dock. Người mới khoảng ngày 8 tới 10. Người mua hết nâng cấp tới ngày 12, có 7 phiên. Vì vậy cái mới xếp theo phiên, không theo ngày.

| Phiên | Cái mới | Lấy từ đâu |
|---|---|---|
| Tối hướng dẫn | Con tàu đầu tiên được chữa: Tikko thủng vỏ, giao Bộ vá, hết xì hơi | Phiên đã có |
| Các tối bán tạm | Tàu kéo xác, tàu Oru đầu tiên không phải Tikko, cùng một chỗ hỏng | Luật đã có |
| Đủ ba dock, lần 1 | Bốn món làm được ngay (Bộ vá, Cáp, Lọc khí, Chắn nhiệt), năm nếu đã hạ được Arc Eel. Bốn nghề xuất hiện | Mới |
| Lần 2 | Tàu bắt đầu nhờ lắp giúp sau khi giao | Giai đoạn hoạt động đã có |
| Lần 3 | Bình đẩy và Thuốc tê nếu đã mua Thermal Cutter | Mốc nâng cấp đã có |
| Lần 4 trở đi | Pin khởi động có sao nếu đã có Tether cấp 2 | Mốc nâng cấp đã có |

Một thứ nhỏ giữ cho những tối sau không giống nhau:

- **Khách quen:** tàu từng được chữa quay lại với dấu cũ còn trên thân, ví dụ tấm vá hay lớp da tím ở mũi. Không có luật gì thêm, chỉ để người chơi thấy việc mình làm còn ở đó.

## 10. Món đã loại

| Món | Vì sao |
|---|---|
| Chảo sắt, Chuông gió, Võng lưới, Túi da đuối | Không ai dừng tàu giữa bãi vỡ để mua |
| Đài radio, Đèn bướm đêm | Có cũng tốt, không có cũng không sao |
| Mắm krill, Khẩu phần | Lương thực hợp lý, nhưng ăn xong không thấy con tàu đổi gì |
| Nước khoáng, Nước làm mát | Dấu hiệu trùng với Tấm chắn nhiệt (đều là nóng), và đọc ra vẫn là nguyên liệu đóng chai |
| Lò sưởi khoang | Đủ ba câu, nhưng làm từ đồ Trái Đất thì vướng lệnh cấm. Hòm hai đáy dùng chính lệnh cấm đó nên hay hơn |
| Hòm hai đáy | Là thứ khách muốn, không phải thứ khách thiếu. Cất lại, có thể dùng cho khách VIP sau |
| Phao dẫn đường, Đèn hiệu | Khó hiểu nhất khi nhìn hình, và dấu hiệu "đèn quét loạn" dễ lẫn với Pin. gd-qa đọc bằng mắt người lạ cũng thấy gượng |

## 11. Phụ lục: số đo và việc phải làm

### 11.1. Số đo

Chạy lại bằng `node projects/game-moi/sim/ban-hang.mjs`. Script dùng nguyên hàm `phien()` của `sim/chuong-1.mjs`, không sửa file sim. 400 lượt mỗi hàng, seed 183, 22 suất, món có Driftlife tính 2 sao, kho đủ hàng. Giá thử ở mục 4.1.

| Menu | Người | Giao | Đơn hỏng | Tàu bỏ đi | Máy chạy | Tally, giá thử |
|---|---|---|---|---|---|---|
| Hiện nay: phế liệu, cáp, quặng, Driftmoth | 1 | 20,8 | 0,0 | 3,6 | 53% | 1.033 |
| Hiện nay: đồ Trái Đất, Skitter Ray, Sting Krill, Arc Eel | 1 | 15,6 | 1,8 | 7,5 | 79% | 1.650 |
| Bộ vá, Cáp, Lọc khí, Chắn nhiệt | 1 | 20,3 | 0,0 | 4,6 | 59% | 1.811 |
| Chắn nhiệt, Lọc khí, Cáp, Bình đẩy | 1 | 19,9 | 0,0 | 5,2 | 63% | 2.057 |
| Thuốc tê, Bình đẩy, Chắn nhiệt, Bộ vá | 1 | 19,8 | 0,0 | 5,1 | 64% | 1.975 |
| Pin, Chắn nhiệt, Thuốc tê, Bình đẩy | 1 | 18,2 | 0,2 | 6,8 | 74% | 3.038 |
| Pin, Chắn nhiệt, Thuốc tê, Bình đẩy | 1, người mới | 16,2 | 0,6 | 8,2 | 66% | 2.635 |
| Pin, Chắn nhiệt, Thuốc tê, Bình đẩy | 2 | 20,6 | 0,1 | 13,5 | 84% | 3.485 |

Mức một phiên hiện nay khi chạy cả chương là 1.168 tới 1.189 Tally (`tools/ket-qua/sim-chuong-1.md`). Bộ giá thử ra gấp 1,5 tới 2,6 lần mức đó.

Hạn chế: mô hình cho kho đủ hàng, và chưa có luật chỉ một Tikko. Bảng so các cách ở mục 5.3 và con số "8 trên 10 lần giao có từ hai tàu đang chờ" không chạy lại được từ script này, vì phải sửa hàm phiên trong bản sao.

### 11.2. Quyết định khóa đã soát

| Quyết định | Có chạm không |
|---|---|
| D-TRADE-13 món chọn ngẫu nhiên đều | Không. Rút món trước, chọn nghề sau |
| D-TRADE-05, 10 kiên nhẫn và giữ suất | Có, nhẹ. Đơn và kiên nhẫn vẫn bắt đầu khi tàu cập, nhưng suất được giữ sớm khoảng 3 giây, từ lúc tàu quay đầu vào dock. Đã sửa chữ ở G8, G19, G20, G62 của `tram-va-cang.md` |
| D-TRADE-14 không dự báo | Không. Chỉ thấy khi tàu đã hiện ra |
| D-TRADE-01 máy chỉ chế khi có đơn | Không, vì không chọn cách chế trước |
| D-TRADE-08, 21, 30 một tàu một món, giao cho tàu nào gọi đúng cũng được, giá cố định | Không |
| D-C1-12 mỗi loài có nhóm hàng riêng | Không. Mỗi loài đúng một món |
| D-TRADE-16, D-GDD-04 đủ bảy hoạt động trong chương 1 | Không bỏ hoạt động nào. Dịch vụ nhờ trước khi giao vẫn chọn trong cả ba loại |
| D-TRADE-19 dịch vụ từ chối được, không phạt | Không đổi |
| D-EXP-62 kéo vật bằng dây riêng | Không. Tàu của Pim dùng đúng luật này, để sau MVP. Đơn dựng sẵn của Pim thì là ngoại lệ của D-TRADE-13, phải xin Lead lúc đó |

Có một chỗ phải sửa chữ, không phải sửa quyết định: `ho-so-nhan-vat.md` đang ghi "không thương nhân nào có sở thích hàng". Thiết kế này vẫn đúng câu đó về luật, nhưng người chơi sẽ thấy ngược lại.

### 11.3. Nếu Lead duyệt

| Vai | Việc |
|---|---|
| gd-economy | Cân lại giá để Tally mỗi phiên lệch không quá 10% so với 1.168 tới 1.189. `lapMenu()` trong sim chỉ đọc nguyên liệu đầu tiên của công thức, phải sửa trước khi đo |
| gd-items | Đổi công thức, tên, mã CGO. Công thức Lõi đẩy, tỉ lệ rơi đồ Trái Đất |
| gd-ux | Bỏ chữ "Hàng ...", ghim món bán, ghi "còn cần cho động cơ" ở màn chuẩn bị |
| gd-story | Bốn nghề, lời Elonko. Đã soát: dùng đồ loài người trong bãi vỡ không vướng lệnh cấm, tên lửa chỉ bay trong bãi, và trước hết chương 3 không ai nghi ngờ Solace |
| gd-combat | Xem lý do sinh học của Driftmoth và Skitter Ray |
| Dev | Món có Driftlife đang bỏ qua nguyên liệu thứ hai (`trade/menu.mjs`, hàm `craftable` và `planMenu`). Chọn món lúc tàu quay đầu vào dock. Lớp chỗ hỏng và cảnh chữa |
| Art | Sau cùng, theo mục 6 |

### 11.4. Đối chiếu với nghiên cứu

Nguồn đầy đủ ở `nghien-cuu-hang-ban.md`.

| Nghiên cứu nói | Tài liệu này |
|---|---|
| Tàu và trạm thật thiếu nhất là lọc khí, vá rò khí, ắc quy khởi động, nhiên liệu sạch | Trùng bốn món: Lõi lọc khí, Bộ vá vỏ, Pin khởi động, Bình đẩy |
| Tín hiệu ngoài đời nhìn một lần là phân biệt được, dùng cả hình lẫn màu | Mục 3.3 |
| Chất lượng nên đến từ cách bắt | Mục 4.2 |
| Khách đặc biệt nói một điều, cần một điều khác. Khó vì một việc cụ thể, không vì số lượng | Elonko, mục 8 |
| Chưa thấy game bán hàng nào cho nhìn tàu từ ngoài rồi đoán món | Thiết kế không dựa vào việc đoán: thẻ vẫn hiện khi tàu cập, nên không đoán được cũng không sao |
| Mỗi dấu hiệu chỉ có một đáp án thì thuộc rồi là hết chơi | Dấu hiệu ở đây là phần kể chuyện, không phải câu đố, nên thuộc rồi vẫn không mất gì. Cái mới đến từ món mở dần và khách quen (mục 9) |

**Bản thử nên làm trước khi vẽ:** bốn dấu hiệu và cảnh chữa tàu, vẽ thô trên hai hình tàu đang có. Hỏi người chơi một câu: có thấy mình vừa sửa được một con tàu không.
