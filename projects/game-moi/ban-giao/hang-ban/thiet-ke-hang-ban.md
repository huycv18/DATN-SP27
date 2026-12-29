# Thiết kế hàng bán chương 1 (GD-183)

gd-quan chủ trì, gd-story góp phần khách, 2026-12-29. Trạng thái: PROPOSED, chờ Lead duyệt. Chưa sửa GDD, config, mã, chưa vẽ gì. Thay cho `bang-mon-gd183.md`.

## Tóm tắt cho Lead

**Ý chính:** tàu nào ghé Ember cũng đang hỏng một thứ và nhìn thấy được. Người chơi nhận ra nó hỏng gì, giao đúng món, rồi thấy con tàu được chữa ngay trước mắt.

**Vì sao có người ghé mua:** dân Oru sống luôn trên tàu, lang thang trong bãi vỡ nhiều tuần, không có cảng nhà để quay về. Tàu nhỏ không có xưởng. Ember đứng yên, sáng đèn, có máy chế, và lấy được thứ nơi khác không có: xác Cradle và Driftlife.

**Chín món:**

| Món | Tàu đang bị gì | Làm từ |
|---|---|---|
| Bộ vá vỏ | Vỏ thủng, xì hơi trắng | Mảnh vỏ |
| Cáp kéo tàu | Kéo một khối xác bằng sợi dây sắp đứt | Dây cáp, quặng sắt |
| Lõi lọc khí | Kính buồng lái mờ đục màu vàng | Driftmoth, quặng sắt |
| Phao dẫn đường | Đèn pha quét loạn, lượn vòng mãi mới vào được | Bo mạch, dây cáp |
| Tấm chắn nhiệt | Mũi tàu cháy sém, còn đỏ | Skitter Ray, mảnh vỏ |
| Bình đẩy | Trôi nghiêng, ống đuôi chỉ khạc tia lửa | Băng, mảnh vỏ |
| Thuốc tê | Người lái quấn băng ở tay, đèn khoang chớp đỏ chậm | Sting Krill, băng |
| Pin khởi động | Tắt hết đèn, còn một bóng chập chờn | Arc Eel, bo mạch |
| Hòm hai đáy | Tikko hé cửa hầm hàng, ngó trước ngó sau | Đồ Trái Đất, mảnh vỏ |

Hòm hai đáy là hàng lén: có lệnh cấm chở đồ của loài người ra khỏi bãi vỡ, nên chỉ Tikko dám mua.

**Trong phiên có gì để giỏi lên:** tàu cập bến chỉ hiện chỗ hỏng, chưa hiện tên món. Đọc đúng và giao trước khi tàu phải nói ra thì được thưởng. Không đọc được thì bấm hỏi, tàu nói ngay, chỉ mất phần thưởng đó. Trong mô hình, khoảng 8 trên 10 lần giao hàng có từ hai tàu đang chờ, nên câu "món này của tàu nào" luôn có thật.

**Số đo:** bộ chín món giao 18 tới 21 đơn mỗi phiên, ngang hiện nay (15 tới 21). Menu nặng nhất còn 0,2 đơn hỏng, hiện nay là 1,8. Đây là phép tính trên mô hình, chưa chơi thật. Tiền chưa cân: giá thử đang làm ra nhiều hơn hiện nay, gd-economy chỉnh sau khi Lead duyệt ý.

**Cần Lead quyết:**

| # | Câu hỏi | Đề xuất |
|---|---|---|
| 1 | Chín món này đã đúng hướng "người ta ghé vào mua vì cần" chưa | Duyệt cả chín. Yếu nhất là Phao dẫn đường, lý do ở mục 2 |
| 2 | Tàu cập bến có hiện ngay tên món như hiện nay không | Không, chỉ hiện chỗ hỏng, bấm hỏi mới hiện. GDM nghiêng về giữ thẻ như cũ. So hai cách ở mục 5 |
| 3 | Có giữ hàng lén chỉ Tikko mua không | Có. Đây là món duy nhất có chuyện để kể |

Không câu nào trong ba câu trên phá một quyết định đã khóa.

## 1. Ai ghé

Chương 1 chỉ có dân Oru: Tikko và những tàu Oru không tên. Để nhìn tàu mà đoán được, chia tàu không tên thành bốn nghề. Mỗi nghề là một màu cộng một món đồ gắn trên cùng thân tàu đang có, không vẽ tàu mới.

| Tàu | Làm gì trong bãi vỡ | Nhìn ra bằng | Hay thiếu | Ghé khi |
|---|---|---|---|---|
| Tikko (Loose Bolt) | Gom phế liệu, gom hộ đồ Trái Đất cho một nhà sưu tầm giấu mặt | Tàu đã quen | Hòm hai đáy, Cáp kéo tàu, Lõi lọc khí, Bộ vá vỏ | Từ tối ngày 1 |
| Tàu kéo xác | Kéo khối xác lớn ra chỗ trống để tháo | Màu gỉ, móc kéo sau đuôi | Cáp kéo tàu, Bộ vá vỏ, Tấm chắn nhiệt, Phao dẫn đường | Từ tối bán tạm |
| Tàu đẽo băng | Đẽo băng ở vùng lạnh, gần ổ Driftlife | Màu lam, mũi khoan trước | Bình đẩy, Tấm chắn nhiệt, Thuốc tê, Pin khởi động | Đủ ba dock |
| Tàu chở cả nhà | Cả nhà sống trên một con tàu cũ | Màu kem, dây phơi đồ trên nóc | Lõi lọc khí, Thuốc tê, Bộ vá vỏ | Đủ ba dock |
| Tàu nhặt vụn | Lượn nhanh nhặt đồ rơi, luôn đang trễ | Màu cát, lưới nhặt hai bên | Pin khởi động, Bình đẩy, Phao dẫn đường | Đủ ba dock |

"Luôn đang trễ" là tính của tàu vãng lai đã có trong GDD. Bốn nghề, màu và đồ gắn là đề xuất mới. Không có tàu chở khách hay đoàn tàu buôn: dân Oru tàu nhỏ, đi lẻ, và bãi vỡ đang bị The Wardens canh.

Ở các tối bán tạm chỉ có Bộ vá vỏ, nên chỉ có Tikko và tàu kéo xác ghé, tàu nào cũng thủng vỏ.

**Chương sau (không làm bây giờ):** cùng cách này áp được cho mọi tàu đã có trong GDD. Lamplighter hay rò vỏ, Iron Keel cần cáp kéo, Stayfast thiếu khí thở, Tàu đơn gấp cần bình đẩy, Glasswing tìm con còn sống. Riêng Tàu lạ của Maro không hỏng gì cả. Người chơi quen đọc tàu sẽ thấy lạ trước khi truyện nói ra.

## 2. Chín món và phép thử bến đỗ

Ba câu: (1) còn ba ngày mới tới chỗ kế, có chịu ghé và trả tiền không, (2) vì sao mua ở Ember, (3) dùng ngay chuyến này và thấy được không.

| Món | 1. Không có thì sao | 2. Vì sao ở Ember | 3. Giao xong thấy gì |
|---|---|---|---|
| Bộ vá vỏ | Khí rò hết trước khi tới nơi | Bãi vỡ đầy mảnh nhọn. Vỏ Cradle dày hơn vỏ tàu Oru, vá bằng nó là chắc | Tấm vá ốp lên lỗ, hết xì hơi |
| Cáp kéo tàu | Đứt dây là mất cả khối xác, tức là mất công nhiều ngày | Cáp Cradle vốn để giữ những khối nặng cả trạm | Sợi cáp mới căng thẳng, khối xác thôi lắc |
| Lõi lọc khí | Cả tàu thở bụi, ho, rồi ngạt | Cánh Driftmoth giữ được bụi mịn, chúng chỉ sống quanh đây | Kính trong lại, thấy người lái |
| Phao dẫn đường | Lạc vào chỗ có Scrapmaw hoặc đâm mảnh trôi | Muốn đánh dấu lối thì cần một điểm đứng yên. Cả vùng chỉ có Ember neo lại | Đèn pha đứng yên, chiếu thẳng một hướng |
| Tấm chắn nhiệt | Lần cọ mảnh vỡ sau là cháy tới buồng lái | Da Skitter Ray tản nhiệt, chúng lướt sát mảnh vỡ mà không bỏng | Mũi tàu hết đỏ, có một lớp da tím sẫm |
| Bình đẩy | Trôi giữa bãi, không dừng được | Băng trong bãi hóa hơi là đẩy được tàu, Ember có máy nén vào bình | Ống đuôi phụt đều, tàu thẳng lại |
| Thuốc tê | Người lái đau quá không giữ nổi cần | Gai Sting Krill làm tê. Đây cũng là con vừa chích họ | Đèn đỏ tắt, người lái giơ tay lành lại |
| Pin khởi động | Tàu chết máy ngay tại dock | Arc Eel tích điện trong thân, một con đủ khởi động một tàu | Đèn sáng dần từ đuôi lên mũi |
| Hòm hai đáy | Tikko không chết, nhưng mất mối khách lớn nhất | Đồ Trái Đất chỉ có trong xác Cradle | Tikko mở ra ngắm, đội thử lên đầu, rồi đóng nắp giả lại |

**Hai chỗ yếu, nói thẳng:**
- **Hòm hai đáy** không qua được câu 1 với mọi tàu, chỉ qua với Tikko. Giữ vì chỉ Tikko mua nó, và nếu bỏ thì đồ Trái Đất nhặt về không dùng vào việc gì.
- **Phao dẫn đường** là món khó hiểu nhất khi nhìn hình. Nó chỉ đánh dấu lối trong bãi, không phải bản đồ và không chỉ đường tới Solace. Nếu Lead thấy gượng thì bỏ, còn tám món. Khi đó bo mạch chỉ còn dùng cho Pin khởi động.

**Vai trò riêng của bốn loài:** Driftmoth lọc bụi, Skitter Ray chịu nóng, Sting Krill làm tê, Arc Eel tích điện. Hai loài sau khớp với đòn đánh đã có trong game: gai Sting Krill làm người chơi khựng lại, Arc Eel phóng điện. Hai loài trước là đề xuất mới, gd-combat và gd-story cần xem.

## 3. Nhìn tàu đoán đơn

### 3.1. Ba lớp, càng gần càng chắc

| Lớp | Thấy lúc nào | Chắc tới đâu |
|---|---|---|
| Nghề (màu và đồ gắn) | Tàu còn ở xa | Đoán trúng trung bình 62%, tùy menu từ 38 tới 75%. Đoán bừa là 25% |
| Chỗ hỏng | Tàu tới gần, lúc chờ ngoài và lúc trượt vào dock | Chắc chắn |
| Tàu nói ra (thẻ như hiện nay) | Khi bấm hỏi, giao sai, hoặc kiên nhẫn còn 25% | Chắc chắn |

62% tính trên đủ 126 cách chọn 4 trong 9 món, giả sử người chơi luôn đoán món hay gặp nhất của nghề đó.

### 3.2. Vì sao không phá luật tàu gọi ngẫu nhiên

D-TRADE-13 (đã khóa) ghi món được chọn ngẫu nhiên đều, không theo nhóm khách. Thiết kế này giữ nguyên, chỉ đổi thứ tự:

1. Tàu sắp hiện ra. Game rút đều một món trong menu còn suất, đúng như nay.
2. Game chọn một nghề hợp với món đó theo bảng ở mục 1.
3. Tàu hiện ra với màu của nghề đó và chỗ hỏng của món đó.

Mỗi món vẫn được gọi nhiều như nhau. Người chơi thì thấy "tàu đẽo băng không bao giờ gọi cáp kéo". Hòm hai đáy chỉ hợp với Tikko, nên nó có trong menu là Tikko sẽ ghé nhiều lần. Vẫn không có dự báo trước phiên (D-TRADE-14).

Có một thay đổi nhỏ: món được rút và giữ suất từ lúc tàu hiện ra, không đợi tới lúc vào dock. Tàu chờ ngoài bỏ đi thì suất trả lại menu, không phạt. Đã thử trong mô hình, số đơn giao không đổi (20,7 so với 20,6).

### 3.3. Quy tắc cho dấu hiệu

- Chỉ là hiệu ứng nhỏ trên hình tàu đang có. Không thêm bảng, không thêm chữ.
- Mỗi dấu hiệu khác nhau về cả hình lẫn vị trí, không chỉ khác màu: đuôi (cáp, đẩy), mũi (chắn nhiệt, phao), thân (vá), kính lái (lọc khí, thuốc tê), cả tàu (pin), hầm hàng (hòm). Bật Giảm chuyển động thì vẫn đọc được bằng hình.
- Trong một phiên chỉ có tối đa bốn dấu hiệu, vì menu có bốn ô, và đó là bốn món người chơi vừa tự chọn.
- **Dạy không cần chữ:** lần đầu gặp một dấu hiệu, tàu nói ra món luôn. Người chơi thấy hai thứ cạnh nhau một lần, từ lần sau tự đọc.
- **Đừng lẫn với dịch vụ:** cảng đã có ba dịch vụ là nạp năng lượng, vá vỏ, chẩn đoán. Một tàu không nhờ dịch vụ trùng với chỗ hỏng của đơn: tàu cần Pin thì không nhờ nạp năng lượng, tàu cần Bộ vá thì không nhờ vá vỏ, tàu cần Phao thì không nhờ chẩn đoán. Dấu dịch vụ giữ biểu tượng cũ ở mép dock.

## 4. Món, sao và chuyến đi ngày mai

### 4.1. Công thức

| Món | Công thức | Giây chế | Giá thử | Mở khi (cần đủ ba dock, trừ Bộ vá) |
|---|---|---|---|---|
| Bộ vá vỏ | 4 mảnh vỏ | 7 | 35 | Tối ngày 1 |
| Cáp kéo tàu | 3 dây cáp, 1 quặng sắt | 8 | 65 | Có sẵn đồ |
| Lõi lọc khí | 1 Driftmoth, 1 quặng sắt | 8 | 80 | Bắt hoặc hạ được Driftmoth |
| Phao dẫn đường | 1 bo mạch, 2 dây cáp | 10 | 70 | Có sẵn đồ |
| Tấm chắn nhiệt | 1 Skitter Ray, 2 mảnh vỏ | 12 | 120 | Bắt hoặc hạ được Skitter Ray |
| Hòm hai đáy | 1 đồ Trái Đất, 2 mảnh vỏ | 12 | 110 | Nhặt được đồ Trái Đất |
| Bình đẩy | 2 băng, 2 mảnh vỏ | 10 | 75 | Có Thermal Cutter |
| Thuốc tê | 1 Sting Krill, 1 băng | 10 | 100 | Có Thermal Cutter |
| Pin khởi động | 1 Arc Eel, 1 bo mạch | 16 | 275 | Hạ được Arc Eel. Muốn có sao thì cần Tether cấp 2 |

Giá thử là tổng giá bán riêng nguyên liệu cộng khoảng 30%, trừ Bộ vá giữ giá hiện nay. Món có Driftlife tính 2 sao. Bo mạch chưa có giá bán nên tạm lấy 35. Giá này chỉ để chạy mô hình.

Đơn đầu của Tikko vẫn là 4 mảnh vỏ, 35 Tally, giữ nguyên.

### 4.2. Số sao nghĩa là gì

Một câu chung: **con vật càng lành lúc bắt thì món dùng càng lâu.** Khớp với luật đang có: sao tính theo máu còn lại khi bắt.

| Món | Từ con đã chết | 3 sao |
|---|---|---|
| Lõi lọc khí | Cánh rách, lọc được vài ngày | Cánh nguyên, lọc cả mùa |
| Tấm chắn nhiệt | Da thủng, chịu được một lần cọ | Da liền, chịu được nhiều lần |
| Thuốc tê | Nọc loãng, đỡ tới tối | Nọc đặc, đỡ tới khi lành |
| Pin khởi động | Đủ nổ máy một lần | Chạy được cả chuyến |

Tàu gọi đúng một mức sao, như luật hiện nay. Mức sao luôn hiện cạnh chỗ hỏng, chỉ tên món là bị giấu, vì không nhìn hình mà đoán ra sao được. Hết con 3 sao thì mức đó hết suất, không tự thay bằng con thấp hơn. Năm món không có Driftlife thì không có sao.

### 4.3. Mỗi món kéo người chơi tới một kiểu chuyến

| Món muốn bán tối mai | Phải đi đâu | Kiểu chuyến |
|---|---|---|
| Bộ vá vỏ, Lõi lọc khí | Khu Gần. Driftmoth là 66% số nhóm ở đây | An toàn, nhanh |
| Cáp kéo tàu | Khu Gần và Giữa, hành lang có hòm và bãi trống có quặng | Vơ đều tay, nặng túi |
| Tấm chắn nhiệt | Khu Gần và Giữa ban ngày (khoảng 30%). Ban đêm ở khu Gần lên 57% | Đuổi bắt, hoặc **đi đêm** |
| Phao dẫn đường, Hòm hai đáy | Hòm trong Station Cinder. Hòm gia cố ở đó cho đồ Trái Đất gấp đôi tỉ lệ thường | Vào sâu trong Cinder |
| Bình đẩy | Bãi trống ở mọi khu có băng, hai cụm lớn ở khu Xa thì chắc chắn có | Cần Thermal Cutter, đi xa thì chắc ăn |
| Thuốc tê | Khu Xa (29%), Giữa (18%) | Đi xa và đụng cả đàn |
| Pin khởi động | Khu Xa (25%), quanh xác tàu có điện | Một con nguy hiểm, một món đắt nhất |

Tỉ lệ là phần trong số nhóm Driftlife của khu, lấy từ `config/chuong-1/SpawnEntry.csv`.

**Quyết định thật ở đây:** đi đêm thì tối đó không bán. Người chơi đổi một phiên lấy Skitter Ray cho phiên sau. Còn Arc Eel nặng 6 tới 9 kg, một con chiếm gần một phần ba túi 30 kg, nên đi săn pin là bỏ lại nhiều thứ khác.

**Để kế hoạch không bị quên:** game đã có ghim công thức. Cho ghim cả món bán, khi ra ngoài thấy còn thiếu nguyên liệu gì.

**Rủi ro bán hết đồ sửa trạm:** động cơ giai đoạn 1 cần 24 mảnh vỏ và 16 quặng sắt. Mảnh vỏ có trong bốn món, quặng sắt trong hai món. Màn chuẩn bị nên ghi "còn cần cho động cơ" cạnh hai thứ này. Bo mạch thì không còn phòng nào cần khi đã bán được Pin và Phao, chỉ tranh với nâng cấp.

## 5. Người chơi quyết định gì

### 5.1. Trước phiên

| Quyết định | Hôm nay | Thiết kế mới |
|---|---|---|
| Chọn bốn món | Lấy bốn món đắt nhất đang có | Vẫn xét giá, thêm hai câu: bốn món có quá chậm không, và mình có đọc nổi bốn dấu hiệu đó không |
| Nạp bao nhiêu | Một nguyên liệu, tính nhẩm | Hai món tranh nhau một thứ. Ví dụ 5 bo mạch chia cho Pin và Phao |
| Giữ hay bán | Ít khi phải nghĩ | Mảnh vỏ còn phải để dành cho động cơ |

### 5.2. Trong phiên

| Quyết định | Vì sao có thật |
|---|---|
| Món trên quầy là của tàu nào | Khoảng 8 trên 10 lần giao có từ hai tàu đang chờ |
| Giao ngay hay hỏi cho chắc | Giao đúng khi chưa hỏi thì được thưởng. Giao sai thì tàu lắc đầu và nói ra món, hàng còn trên tay, chỉ mất thưởng |
| Rảnh tay làm gì | Nhìn hàng chờ: sắp tới toàn món lâu thì đi làm mát hoặc nhận dịch vụ, sắp tới món nhanh thì đứng gần quầy |

**Thưởng đọc đúng:** thử 10% giá món, cộng vào tip. Trong mô hình, người trung bình có 77 tới 99% số đơn giao được trước khi tàu tự nói ra (kiên nhẫn còn 25%), nên người đọc giỏi được thêm khoảng 6 tới 8% Tally cả phiên. Đủ để thấy, không đủ để ai không đọc bị nghèo.

### 5.3. Ý của GDM: thẻ vẫn hiện như cũ, đọc sớm thì chế trước

**Nhận xét: nên có dấu hiệu trên tàu, không nên lấy việc chế trước làm phần thưởng.** Đã thử bốn cách:

| Cách | Người chơi được gì | Đo trên mô hình | Kết luận |
|---|---|---|---|
| Có dấu hiệu, thẻ hiện ngay như nay | Đẹp hơn, không được gì thêm | Không đổi | Dấu hiệu thành trang trí, sau vài tối người chơi lại chỉ đọc thẻ |
| Có dấu hiệu, tự chọn tàu chờ nào vào trước | Xếp món nhanh, món lâu xen nhau | Tally đổi từ -2 tới +5% | Bỏ. Cuối cùng tàu nào cũng được phục vụ |
| Có dấu hiệu, cho máy chế trước | Hàng có sẵn khi tàu vừa cập | Đoán đúng hết: một người +5 tới 9%, hai người +1 tới 3% | Bỏ ở chương 1. Trái D-TRADE-01 (máy chỉ chế khi có đơn) và co-op gần như không được gì |
| **Có dấu hiệu, giấu tên món tới khi hỏi** | Thưởng cho người nhận ra đúng tàu | +6 tới 8% cho người đọc đúng | **Đề xuất** |

Ai không để ý vẫn chơi bình thường: tới gần tàu, bấm hỏi là thẻ hiện như cũ. Cài đặt có mục "Luôn hiện thẻ đơn" cho người khó nhìn hoặc không thích đoán.

**Nếu Lead chọn giữ thẻ như cũ** thì phần còn lại của tài liệu vẫn dùng được: chín món, chữa tàu trước mắt, chuyến đi theo món. Chỉ mất phần thưởng đọc đúng.

### 5.4. Cùng một phiên, hai người chơi

Ví dụ minh họa, tự xếp theo giây chế ở mục 4, không phải số đo. Menu: Bộ vá vỏ, Lõi lọc khí, Tấm chắn nhiệt, Pin khởi động.

| Giây | Chuyện xảy ra | Người mới | Người giỏi |
|---|---|---|---|
| 0:05 | Tàu chở cả nhà cập dock 1, kính vàng đục | Lại gần, bấm hỏi. "Lõi lọc khí" | Thấy kính đục, đứng sẵn ở quầy |
| 0:12 | Tàu nhặt vụn cập dock 2, tối đèn | Đang nhìn máy | Biết là Pin, lâu 16 giây |
| 0:13 | Lõi lọc khí ra quầy | Lấy, giao đúng. Kính trong lại | Giao luôn, có thưởng |
| 0:21 | Tàu kéo xác cập dock 3, xì hơi trắng | Chạy sang hỏi dock 2, rồi dock 3 | Biết sau Pin là Bộ vá. Còn 8 giây rảnh, đi nén chất thải (2,5 giây) |
| 0:29 | Pin ra quầy, hai tàu đang chờ | Nhớ lộn, đem sang dock 3. Tàu lắc đầu | Đem thẳng dock 2. Đèn sáng từ đuôi lên mũi |
| 0:36 | Bộ vá ra quầy | Vừa giao xong Pin, quay lại lấy | Giao, có thưởng |
| 1:00 | Ba dock đầy, máy bắt đầu đỏ | Vẫn chạy giao, chưa thấy máy đỏ | Nhìn hàng chờ: hai tàu tới đều tối đèn. Đi làm mát ngay lúc máy đang chế món lâu |
| 1:30 | Tàu ở dock 1 nhờ vá vỏ thêm sau khi nhận hàng | Nhận, trong lúc quầy có hai món | Từ chối, vì đang có hai tàu còn nửa kiên nhẫn |
| 2:00 | Máy quá nóng | Máy đứng, giờ mới chạy tới van | Máy vẫn chạy |
| 2:30 | Tàu tối đèn hết kiên nhẫn | Mất đơn Pin, đơn đắt nhất. Tàu lết đi, vẫn tối đèn | Đã giao từ 20 giây trước |
| 3:00 | Nhìn lại | Hỏi gần hết các tàu, hiểu vì sao mất đơn Pin | Hỏi một lần, đọc đúng các tàu còn lại |

Người mới không bị phạt vì không biết. Họ thua ở chỗ chạy thừa và nhớ lộn, và cả hai đều tập được.

## 6. Giao xong thì thấy gì

Đây là phần thưởng chính, nên đi trước con số Tally.

1. Hàng rời tay người chơi, bay vào tàu.
2. Chỗ hỏng được chữa trong khoảng 1 giây, theo cột "Giao xong thấy gì" ở mục 2.
3. Người lái phản ứng: vẫy tay, bấm còi. Sau đó Tally mới bay lên.
4. Tàu rời bến trong tình trạng lành. Bay thẳng, sáng đèn.

**Không giao kịp:** tàu rời bến vẫn hỏng, chậm và lệch. Không thêm hình phạt nào ngoài luật hiện nay. Nhìn thấy nó lết đi là đủ.

**Giá phải trả:** tàu ở lại dock thêm 1 giây, từ 2 thành 3. Đã đo: số đơn giao đổi không quá 0,1, Tally đổi dưới 1,5%.

**Việc cho Art, nếu Lead duyệt:** một dấu hiệu là một lớp vẽ đè bật tắt được, "chữa" chủ yếu là tắt lớp đó. Cần chín lớp chỗ hỏng, bốn bộ đồ gắn theo nghề, và vài mảnh còn lại sau khi chữa (tấm vá, cáp mới, lớp da). Chín hình món vẽ sau. Dễ lẫn nhất là Bộ vá và Bình đẩy, vì đều có thứ phụt ra khỏi tàu: hơi vá ở giữa thân và đi ra liên tục, tia lửa ở đuôi và ngắt quãng.

## 7. Tới ngày 10 còn gì mới

Nói thật trước: theo mô hình, người trung bình xong chương 1 khoảng ngày 7 tới 9 và chỉ có 2 tới 4 phiên đủ ba dock. Người mới khoảng ngày 8 tới 10. Người mua hết nâng cấp tới ngày 12, có 7 phiên. Vì vậy cái mới xếp theo phiên, không theo ngày.

| Phiên | Cái mới | Lấy từ đâu |
|---|---|---|
| Tối hướng dẫn | Con tàu đầu tiên được chữa: Tikko thủng vỏ, giao Bộ vá, hết xì hơi | Phiên đã có |
| Các tối bán tạm | Tàu kéo xác, tàu Oru đầu tiên không phải Tikko, cùng một chỗ hỏng | Luật đã có |
| Đủ ba dock, lần 1 | Sáu món làm được ngay, bảy nếu đã hạ được Arc Eel. Chọn bốn. Bốn nghề xuất hiện. Dấu hiệu nào gặp lần đầu cũng có tàu nói hộ | Mới |
| Lần 2 | Dấu hiệu gặp rồi thì phải tự đọc. Tàu bắt đầu nhờ dịch vụ, tức là một tàu có hai chuyện cùng lúc | Giai đoạn hoạt động đã có |
| Lần 3 | Bình đẩy và Thuốc tê nếu đã mua Thermal Cutter | Mốc nâng cấp đã có |
| Lần 4 trở đi | Pin khởi động có sao nếu đã có Tether cấp 2 | Mốc nâng cấp đã có |

Hai thứ nhỏ giữ cho những tối sau không giống nhau:

- **Khách quen:** tàu từng được chữa quay lại với dấu cũ còn trên thân, ví dụ tấm vá hay lớp da tím ở mũi. Không có luật gì thêm, chỉ để người chơi thấy việc mình làm còn ở đó.
- **Tàu nặng hơn:** sau khi hạ Scrapmaw, khu trong mở ra và tàu dám đi sâu hơn. Một số tàu có thêm vết xước, vết cháy cũ cạnh chỗ hỏng thật. Chỗ hỏng thật luôn đang động, vết cũ thì đứng yên. Đây là bậc khó cao nhất, cần thử tay trước khi giữ.

## 8. Món đã loại

| Món | Vì sao |
|---|---|
| Chảo sắt, Chuông gió, Võng lưới, Túi da đuối | Không ai dừng tàu giữa bãi vỡ để mua |
| Đài radio, Đèn bướm đêm | Có cũng tốt, không có cũng không sao |
| Mắm krill, Khẩu phần | Lương thực hợp lý, nhưng ăn xong không thấy con tàu đổi gì |
| Nước khoáng, Nước làm mát | Dấu hiệu trùng với Tấm chắn nhiệt (đều là nóng), và đọc ra vẫn là nguyên liệu đóng chai |
| Lò sưởi khoang | Đủ ba câu, nhưng làm từ đồ Trái Đất thì vướng lệnh cấm. Hòm hai đáy dùng chính lệnh cấm đó nên hay hơn |
| Đèn hiệu | Gộp vào Phao dẫn đường, hai món trùng việc |

## 9. Phụ lục: số đo và việc phải làm

### 9.1. Số đo

Hàm `phien()` của `sim/chuong-1.mjs`, chạy trên bản sao ở thư mục tạm, 400 lượt mỗi hàng, seed 183, 22 suất, món có Driftlife tính 2 sao, kho đủ hàng. Giá thử ở mục 4.1.

| Menu | Người | Giao | Đơn hỏng | Tàu bỏ đi | Máy chạy | Tally, giá thử |
|---|---|---|---|---|---|---|
| Hiện nay: phế liệu, cáp, quặng, Driftmoth | 1 | 20,9 | 0,0 | 3,3 | 54% | 1.037 |
| Hiện nay: đồ Trái Đất, Skitter Ray, Sting Krill, Arc Eel | 1 | 15,4 | 1,8 | 7,6 | 79% | 1.627 |
| Bộ vá, Cáp, Lọc khí, Phao | 1 | 20,6 | 0,0 | 3,6 | 56% | 1.571 |
| Chắn nhiệt, Lọc khí, Cáp, Hòm | 1 | 19,8 | 0,0 | 4,8 | 66% | 2.224 |
| Thuốc tê, Bình đẩy, Chắn nhiệt, Bộ vá | 1 | 19,9 | 0,0 | 4,8 | 65% | 1.983 |
| Pin, Hòm, Chắn nhiệt, Thuốc tê | 1 | 18,0 | 0,2 | 6,8 | 76% | 3.158 |
| Pin, Hòm, Chắn nhiệt, Thuốc tê | 1, người mới | 15,8 | 0,6 | 8,6 | 68% | 2.715 |
| Pin, Hòm, Chắn nhiệt, Thuốc tê | 2 | 19,9 | 0,1 | 13,3 | 84% | 3.508 |

Hạn chế: mô hình coi người chơi luôn biết món của từng tàu, nên chưa tính thời gian đọc hay nhầm. Kiên nhẫn và tốc độ đọc phải thử bằng tay.

### 9.2. Quyết định khóa đã soát

| Quyết định | Có chạm không |
|---|---|
| D-TRADE-13 món chọn ngẫu nhiên đều | Không. Rút món trước, chọn tàu sau |
| D-TRADE-14 không dự báo | Không. Chỉ thấy khi tàu đã hiện ra |
| D-TRADE-01 máy chỉ chế khi có đơn | Không, vì không chọn cách chế trước |
| D-TRADE-08, 21, 30 một tàu một món, giao cho tàu nào gọi đúng cũng được, giá cố định | Không. Thưởng đọc đúng nằm ở tip, không đổi giá |
| D-C1-12 mỗi loài có nhóm hàng riêng | Không. Mỗi loài đúng một món |

Có một chỗ phải sửa chữ, không phải sửa quyết định: `ho-so-nhan-vat.md` đang ghi "không thương nhân nào có sở thích hàng".

### 9.3. Nếu Lead duyệt

| Vai | Việc |
|---|---|
| gd-economy | Cân lại giá để Tally mỗi phiên lệch không quá 10% so với 1.168 tới 1.189, đã gồm thưởng đọc đúng. `lapMenu()` trong sim chỉ đọc nguyên liệu đầu tiên của công thức, phải sửa trước khi đo |
| gd-items | Đổi công thức, tên, mã CGO |
| gd-ux | Nút hỏi, thẻ ẩn, mức sao cạnh chỗ hỏng, mục "Luôn hiện thẻ đơn", ghim món bán. Danh sách đơn ở mép màn cũng phải ẩn tên món, không thì lộ hết |
| gd-story | Bốn nghề, lời Tikko về hàng lén |
| gd-combat | Xem lý do sinh học của Driftmoth và Skitter Ray |
| Dev | Món có Driftlife đang bỏ qua nguyên liệu thứ hai (`trade/menu.mjs`, hàm `craftable` và `planMenu`). Rút món lúc tàu hiện ra. Lớp chỗ hỏng và cảnh chữa |
| Art | Sau cùng, theo mục 6 |

Một người nghiên cứu đang viết `nghien-cuu-hang-ban.md`. Khi có file đó, đối chiếu lại mục 2.
