# Thiết kế hàng bán chương 1 (GD-183)

gd-quan chủ trì, gd-story góp phần khách, 2026-12-29. Trạng thái: PROPOSED, chờ Lead duyệt. Chưa sửa GDD, config, mã, chưa vẽ gì. Thay cho `bang-mon-gd183.md`.

## Tóm tắt cho Lead

**Ember là ngọn đèn duy nhất đứng yên trong bãi vỡ. Ai hỏng thì ghé vào, ai trôi thì mình ra kéo về.**

Khách là dân Oru: sống luôn trên tàu, lang thang nhiều tuần, không có cảng nhà, tàu nhỏ không có xưởng. Ember có máy chế và lấy được thứ nơi khác không có: xác Cradle và Driftlife.

| Vai | Tàu tới vì | Người chơi làm | Thấy gì |
|---|---|---|---|
| Bán | Sắp thiếu một thứ | Giao đúng món | Tàu đi tiếp được |
| Sửa | Đang hỏng | Giao phụ tùng, lắp giúp nếu tàu nhờ | Chỗ hỏng lành ngay trước mắt |
| Cứu | Không tự tới được | Ban ngày kéo tàu trôi về, tối nó thành khách | Con tàu tối đen sáng đèn lại |
| Khách VIP | Không thiếu gì, chỉ muốn một thứ | Hiểu ra họ thật sự cần gì, làm món riêng | Một người đổi khác, và một mẩu chuyện |

**Tám món.** Mỗi món có một dấu hiệu nhìn thấy trên tàu:

| Món | Vai | Tàu đang bị gì | Làm từ |
|---|---|---|---|
| Bộ vá vỏ | Sửa | Vỏ thủng, xì hơi trắng | Mảnh vỏ |
| Lõi lọc khí | Sửa | Kính buồng lái mờ đục màu vàng | Driftmoth, quặng sắt |
| Tấm chắn nhiệt | Sửa | Mũi tàu cháy sém, còn đỏ | Skitter Ray, mảnh vỏ |
| Pin khởi động | Sửa, Cứu | Tắt hết đèn, còn một bóng chập chờn | Arc Eel, bo mạch |
| Bình đẩy | Bán | Trôi nghiêng, ống đuôi chỉ khạc tia lửa | Băng, mảnh vỏ |
| Cáp kéo tàu | Bán | Kéo một khối xác bằng sợi dây sắp đứt | Dây cáp, quặng sắt |
| Thuốc tê | Bán | Tàu bay giật từng nhịp như lái một tay, cửa treo tấm vải sọc | Sting Krill, băng |
| Hòm hai đáy | Bán | Tikko hé cửa hầm hàng, ngó trước ngó sau. Đây là hàng lén, chỉ Tikko dám mua | Đồ Trái Đất, mảnh vỏ |

**Giỏi lên ở đâu:** tàu cập bến chỉ hiện chỗ hỏng, chưa hiện tên món. Nhận ra và giao luôn thì được thưởng. Không nhận ra thì bấm hỏi, tàu nói ngay, chỉ mất phần thưởng. Về sau có tàu mang hai dấu hiệu, phải nghĩ xem cái nào gây ra cái nào.

**Khách VIP đầu tiên là Moa:** bà xin một ngọn đèn cháy thật lâu, thật ra để được thôi canh xác tàu của chồng.

**Nói thẳng:**
- Giá thử đang ra gấp 1,5 tới 2,7 lần mức Tally đích. Phải hạ trước khi làm.
- Số đơn giao vẫn ngang hiện nay, nhưng đó là phép tính. Chưa ai chơi thử việc đọc tàu, và nghiên cứu chưa tìm thấy game bán hàng nào làm kiểu này. Cần một bản thử thô trước khi vẽ.

**Cần Lead quyết:**

| # | Câu hỏi | Đề xuất |
|---|---|---|
| 1 | Tám món này đã đúng là thứ người ta ghé vào mua vì cần chưa | Duyệt cả tám. Hòm hai đáy là món duy nhất khách muốn chứ không thiếu, giữ vì có chuyện để kể |
| 2 | Tàu cập bến có hiện ngay tên món như nay không | Không, bấm hỏi mới hiện. **Hiện ngay** thì dễ, nhưng dấu hiệu thành trang trí. **Bấm hỏi** thì nhận ra tàu thành kỹ năng, đổi lại người mới phải bấm thêm một nút. GDM nghiêng về hiện ngay |
| 3 | Thêm nội dung mới nào vào MVP | Làm: tám món, dấu hiệu, nối dịch vụ, và Pim (một tàu trôi để cứu). Còn sức thì làm Moa. Sau MVP: Nuri, Hoku, tàu trôi mỗi ngày |

## 1. Ai ghé

Chương 1 chỉ có dân Oru: Tikko và những tàu Oru không tên. Để nhìn tàu mà đoán được, chia tàu không tên thành bốn nghề. Mỗi nghề là một màu cộng một món đồ gắn trên cùng thân tàu đang có, không vẽ tàu mới.

| Tàu | Làm gì trong bãi vỡ | Nhìn ra bằng | Hay thiếu | Ghé khi |
|---|---|---|---|---|
| Tikko (Loose Bolt) | Gom phế liệu, gom hộ đồ Trái Đất cho một nhà sưu tầm giấu mặt | Tàu đã quen | Hòm hai đáy, Cáp kéo tàu, Lõi lọc khí, Bộ vá vỏ | Từ tối ngày 1 |
| Tàu kéo xác | Kéo khối xác lớn ra chỗ trống để tháo | Màu gỉ, móc kéo sau đuôi | Cáp kéo tàu, Bộ vá vỏ, Tấm chắn nhiệt | Từ tối bán tạm |
| Tàu đẽo băng | Đẽo băng ở vùng lạnh, gần ổ Driftlife | Màu lam, mũi khoan trước | Bình đẩy, Tấm chắn nhiệt, Thuốc tê, Pin khởi động | Đủ ba dock |
| Tàu chở cả nhà | Cả nhà sống trên một con tàu cũ | Màu kem, dây phơi đồ trên nóc | Lõi lọc khí, Thuốc tê, Bộ vá vỏ | Đủ ba dock |
| Tàu nhặt vụn | Lượn nhanh nhặt đồ rơi, luôn đang trễ | Màu cát, lưới nhặt hai bên | Pin khởi động, Bình đẩy, Cáp kéo tàu | Đủ ba dock |

"Luôn đang trễ" là tính của tàu vãng lai đã có trong GDD. Bốn nghề, màu và đồ gắn là đề xuất mới. Không có tàu chở khách hay đoàn tàu buôn: dân Oru tàu nhỏ, đi lẻ, và bãi vỡ đang bị The Wardens canh.

Ở các tối bán tạm chỉ có Bộ vá vỏ, nên chỉ có Tikko và tàu kéo xác ghé, tàu nào cũng thủng vỏ.

**Chương sau (không làm bây giờ):** cùng cách này áp được cho mọi tàu đã có trong GDD. Lamplighter hay rò vỏ, Iron Keel cần cáp kéo, Stayfast thiếu khí thở, Tàu đơn gấp cần bình đẩy, Glasswing tìm con còn sống. Riêng Tàu lạ của Maro không hỏng gì cả. Người chơi quen đọc tàu sẽ thấy lạ trước khi truyện nói ra.

## 2. Tám món và phép thử bến đỗ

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
| Hòm hai đáy | Tikko không chết, nhưng mất mối khách lớn nhất | Đồ Trái Đất chỉ có trong xác Cradle | Tikko mở ra ngắm, đội thử lên đầu, rồi đóng nắp giả lại |

**Chỗ yếu nhất, nói thẳng:** Hòm hai đáy không qua được câu 1 với mọi tàu, chỉ qua với Tikko. Đó là món khách muốn, không phải món khách thiếu. gd-qa cũng đề nghị đưa nó ra khỏi menu. Tôi tạm giữ vì bỏ nó thì đồ Trái Đất nhặt về không dùng vào việc gì. Nếu Lead thấy lạc khỏi bảy món kia, có thể chuyển nó thành việc riêng của Tikko ngoài giờ bán, như khách đặc biệt.

**Vai trò riêng của bốn loài:** Driftmoth lọc bụi, Skitter Ray chịu nóng, Sting Krill làm tê, Arc Eel tích điện. Hai loài sau khớp với đòn đánh đã có trong game: gai Sting Krill làm người chơi khựng lại, Arc Eel phóng điện. Hai loài trước là đề xuất mới, gd-combat và gd-story cần xem.

## 3. Nhìn tàu đoán đơn

### 3.1. Thấy gì, lúc nào

| Lúc | Thấy gì | Biết gì |
|---|---|---|
| Tàu chờ ngoài xa | Bóng tàu nhỏ | Chưa biết gì, chỉ biết còn khách |
| Tàu quay đầu vào dock (khoảng 3 giây) | Màu nghề, đồ gắn và chỗ hỏng | Nhìn chỗ hỏng là chắc. Chỉ nhìn nghề thì đoán trúng trung bình 62%, đoán bừa là 25% |
| Tàu đậu trong dock | Như trên, cộng mức sao cần | Đủ để giao |
| Tàu nói ra (thẻ như hiện nay) | Tên món | Khi bấm hỏi, giao sai, hoặc kiên nhẫn còn 25% |

62% tính trên đủ 70 cách chọn 4 trong 8 món, giả sử người chơi luôn đoán món hay gặp nhất của nghề đó.

### 3.2. Vì sao không phá luật tàu gọi ngẫu nhiên

D-TRADE-13 (đã khóa) ghi món được chọn ngẫu nhiên đều trong các loại còn khả dụng, không theo nhóm khách. Thiết kế này giữ nguyên, chỉ thêm một bước sau đó:

1. Tàu quay đầu vào dock. Game rút đều một món trong menu còn suất và giữ suất, như nay.
2. Game chọn một nghề hợp với món đó theo bảng ở mục 1.
3. Tàu hiện màu của nghề đó và chỗ hỏng của món đó. Kiên nhẫn vẫn chỉ chạy khi kẹp neo đã đóng.

Mỗi món vẫn được gọi nhiều như nhau. Người chơi thì thấy "tàu đẽo băng không bao giờ gọi cáp kéo". Vẫn không có dự báo trước phiên (D-TRADE-14). Mọi suất đã bán hoặc đang giữ thì tàu ngoài không vào dock nữa, tới khi có suất trả lại hoặc phiên đóng, nên không bao giờ có tàu vào dock mà không mang chỗ hỏng.

**Chỉ có một Tikko.** Hòm hai đáy chỉ hợp với Tikko, nên khi Tikko đang ở dock thì món này tạm không rút được, tàu kế tiếp rút trong các món còn lại. Tikko rời bến thì nó rút lại được. Nếu menu chỉ còn suất Hòm mà Tikko đang ở dock, tàu sau chờ ngoài tới khi Tikko đi. Vì vậy đừng nạp nhiều Hòm: bao nhiêu suất là vừa thì chưa đo.

### 3.3. Quy tắc cho dấu hiệu

- Chỉ là hiệu ứng nhỏ trên hình tàu đang có. Không thêm bảng, không thêm chữ.
- Mỗi dấu hiệu khác nhau về cả hình lẫn vị trí, không chỉ khác màu: đuôi (cáp, đẩy), mũi (chắn nhiệt), thân (vá), kính lái (lọc khí), cửa (thuốc tê), cả tàu (pin), hầm hàng (hòm). Chỉ một món báo bằng đèn là Pin. Bật Giảm chuyển động thì vẫn đọc được bằng hình.
- Trong một phiên chỉ có tối đa bốn dấu hiệu, vì menu có bốn ô, và đó là bốn món người chơi vừa tự chọn.
- **Dạy không cần chữ:** lần đầu gặp một dấu hiệu, tàu nói ra món luôn. Người chơi thấy hai thứ cạnh nhau một lần, từ lần sau tự đọc. Lần đầu đó vẫn được thưởng.
- **Đừng lẫn với dịch vụ:** dịch vụ đi theo món (mục 7.1) và phần lớn chỉ hiện sau khi giao, lúc chỗ hỏng đã lành. Dấu dịch vụ giữ biểu tượng cũ ở mép dock.

### 3.4. Dấu phụ: cùng một dấu hiệu, khác câu trả lời

Nếu một dấu hiệu luôn là một món thì thuộc xong là hết chơi. Từ phiên đủ ba dock thứ ba, một số tàu mang hai dấu hiệu cùng lúc. Chỉ một cái là gốc, cái kia do nó gây ra. Chữa phần ngọn thì hỏng lại.

| Nhìn thấy | Dễ tưởng là | Thật ra cần | Vì sao |
|---|---|---|---|
| Tối đèn, kính vàng đục | Pin khởi động | Lõi lọc khí | Máy nghẹt bụi nên tự tắt |
| Vỏ thủng xì hơi, mép lỗ còn đỏ | Bộ vá vỏ | Tấm chắn nhiệt | Vá vào thì lại cháy thủng |
| Trôi nghiêng, dây kéo đứt quấn ở đuôi | Bình đẩy | Cáp kéo tàu | Ống đẩy bị dây kẹt, không phải hết hơi |

- Chỉ có ba cặp, không thêm nữa ở chương 1. Người chơi suy ra được, không phải tra cứu.
- Chỉ hiện khi menu có cả hai món của cặp đó, vì thiếu một món thì không có gì để nhầm.
- Lần đầu gặp mỗi cặp, tàu tự nói ra món, như luật dạy ở 3.3.
- Món vẫn được rút đều trước. Game chỉ chọn cách hiện: tàu cần Lõi lọc khí thì có lúc hiện một dấu, có lúc hiện hai.
- Tỉ lệ thử: một phần tư số tàu có thể mang cặp. Chưa đo, phải chơi thử.

## 4. Món, sao và chuyến đi ngày mai

### 4.1. Công thức

| Món | Công thức | Giây chế | Giá thử | Mở khi (cần đủ ba dock, trừ Bộ vá) |
|---|---|---|---|---|
| Bộ vá vỏ | 4 mảnh vỏ | 7 | 35 | Tối ngày 1 |
| Cáp kéo tàu | 3 dây cáp, 1 quặng sắt | 8 | 65 | Có sẵn đồ |
| Lõi lọc khí | 1 Driftmoth, 1 quặng sắt | 8 | 80 | Bắt hoặc hạ được Driftmoth |
| Tấm chắn nhiệt | 1 Skitter Ray, 2 mảnh vỏ | 12 | 120 | Bắt hoặc hạ được Skitter Ray |
| Hòm hai đáy | 1 đồ Trái Đất, 2 mảnh vỏ | 12 | 110 | Nhặt được đồ Trái Đất |
| Bình đẩy | 2 băng, 2 mảnh vỏ | 10 | 75 | Có Thermal Cutter |
| Thuốc tê | 1 Sting Krill, 1 băng | 10 | 100 | Có Thermal Cutter |
| Pin khởi động | 1 Arc Eel, 1 bo mạch | 16 | 275 | Hạ được Arc Eel. Muốn có sao thì cần Tether cấp 2 |

Giá thử là tổng giá bán riêng nguyên liệu cộng khoảng 30%, trừ Bộ vá giữ giá hiện nay. Món có Driftlife tính 2 sao. Bo mạch hiện không có món bán riêng nên tạm lấy 35. Giá này chỉ để chạy mô hình.

Đơn đầu của Tikko vẫn là 4 mảnh vỏ, 35 Tally, giữ nguyên.

### 4.2. Số sao nghĩa là gì

Một câu chung: **con vật càng lành lúc bắt thì món dùng càng lâu.** Khớp với luật đang có: sao tính theo máu còn lại khi bắt.

| Món | Từ con đã chết | 3 sao |
|---|---|---|
| Lõi lọc khí | Cánh rách, lọc được vài ngày | Cánh nguyên, lọc cả mùa |
| Tấm chắn nhiệt | Da thủng, chịu được một lần cọ | Da liền, chịu được nhiều lần |
| Thuốc tê | Nọc loãng, đỡ tới tối | Nọc đặc, đỡ tới khi lành |
| Pin khởi động | Đủ nổ máy một lần | Chạy được cả chuyến |

Tàu gọi đúng một mức sao, như luật hiện nay. Mức sao luôn hiện cạnh chỗ hỏng, chỉ tên món là bị giấu, vì không nhìn hình mà đoán ra sao được. Hết con 3 sao thì mức đó hết suất, không tự thay bằng con thấp hơn. Bốn món không có Driftlife thì không có sao.

### 4.3. Mỗi món kéo người chơi tới một kiểu chuyến

| Món muốn bán tối mai | Phải đi đâu | Kiểu chuyến |
|---|---|---|
| Bộ vá vỏ, Lõi lọc khí | Khu Gần. Driftmoth là 66% số nhóm ở đây | An toàn, nhanh |
| Cáp kéo tàu | Khu Gần và Giữa, hành lang có hòm và bãi trống có quặng | Vơ đều tay, nặng túi |
| Tấm chắn nhiệt | Khu Gần và Giữa ban ngày (khoảng 30%). Ban đêm ở khu Gần lên 57% | Đuổi bắt, hoặc **đi đêm** |
| Hòm hai đáy, bo mạch cho Pin | Hòm trong Station Cinder. Hòm gia cố ở đó cho đồ Trái Đất gấp đôi tỉ lệ thường | Vào sâu trong Cinder |
| Bình đẩy | Bãi trống ở mọi khu có băng, hai cụm lớn ở khu Xa thì chắc chắn có | Cần Thermal Cutter, đi xa thì chắc ăn |
| Thuốc tê | Khu Xa (29%), Giữa (18%) | Đi xa và đụng cả đàn |
| Pin khởi động | Khu Xa (25%), quanh xác tàu có điện | Một con nguy hiểm, một món đắt nhất |

Tỉ lệ là phần trong số nhóm Driftlife của khu, lấy từ `config/chuong-1/SpawnEntry.csv`.

**Quyết định thật ở đây:** đi đêm thì tối đó không bán. Người chơi đổi một phiên lấy Skitter Ray cho phiên sau. Còn Arc Eel nặng 6 tới 9 kg, một con chiếm gần một phần ba túi 30 kg, nên đi săn pin là bỏ lại nhiều thứ khác.

**Để kế hoạch không bị quên:** game đã có ghim công thức. Cho ghim cả món bán, khi ra ngoài thấy còn thiếu nguyên liệu gì.

**Rủi ro bán hết đồ sửa trạm:** động cơ giai đoạn 1 cần 24 mảnh vỏ và 16 quặng sắt. Mảnh vỏ có trong bốn món, quặng sắt trong hai món. Màn chuẩn bị nên ghi "còn cần cho động cơ" cạnh hai thứ này. Bo mạch thì không còn phòng nào cần khi đã bán được Pin, chỉ tranh với nâng cấp.

## 5. Người chơi quyết định gì

### 5.1. Trước phiên

| Quyết định | Hôm nay | Thiết kế mới |
|---|---|---|
| Chọn bốn món | Lấy bốn món đắt nhất đang có | Vẫn xét giá, thêm hai câu: bốn món có quá chậm không, và mình có đọc nổi bốn dấu hiệu đó không |
| Nạp bao nhiêu | Một nguyên liệu, tính nhẩm | Hai món tranh nhau một thứ. Ví dụ 7 băng chia cho Bình đẩy (2 mỗi bình) và Thuốc tê (1 mỗi liều) |
| Giữ hay bán | Ít khi phải nghĩ | Mảnh vỏ còn phải để dành cho động cơ |

### 5.2. Trong phiên

| Quyết định | Vì sao có thật |
|---|---|
| Món trên quầy là của tàu nào | Khoảng 8 trên 10 lần giao có từ hai tàu đang chờ |
| Giao ngay hay hỏi cho chắc | Giao đúng khi chưa hỏi thì được thưởng. Giao sai thì tàu lắc đầu và nói ra món, hàng còn trên tay, chỉ mất thưởng |
| Rảnh tay làm gì | Nhìn ba dock là biết máy sắp làm gì. Đang có tàu tối đèn thì máy bận 16 giây với Pin: đi làm mát hoặc nhận dịch vụ. Toàn món nhanh thì đứng gần quầy |

**Thưởng cho giao kịp, không chỉ cho món đắt.** Hai khoản, đều nằm ở tip:

- **Tip theo kiên nhẫn**, như hiện nay: giao càng sớm càng nhiều, tối đa 25% giá món.
- **Thưởng đọc đúng**, mới: một số cố định cho mỗi tàu, thử 5 Tally, món rẻ hay đắt như nhau. Nhờ vậy nhận ra một tàu cần Bộ vá cũng đáng như nhận ra tàu cần Pin.

Trong mô hình, người trung bình giao được 77 tới 99% số đơn trước khi tàu tự nói ra (kiên nhẫn còn 25%). Tính ra người đọc giỏi được thêm khoảng 70 tới 100 Tally một phiên, tức 6 tới 9% mức đích. Đủ để thấy, không đủ để ai không đọc bị nghèo.

| Trường hợp | Có thưởng không |
|---|---|
| Giao đúng, chưa ai hỏi | Có |
| Đã hỏi, đã giao sai một lần, hoặc tàu đã tự nói ra | Không, giá và tip như hiện nay |
| Bật "Luôn hiện thẻ đơn" | Không |
| Hai người chơi | Vào ví chung. Một người hỏi thì thẻ hiện cho cả hai |
| Phiên hướng dẫn và các tối bán tạm | Không. Chỉ có một món nên không có gì để đọc |

### 5.3. Ý của GDM: thẻ vẫn hiện như cũ, đọc sớm thì chế trước

**Nhận xét: nên có dấu hiệu trên tàu, không nên lấy việc chế trước làm phần thưởng.** Đã thử bốn cách:

| Cách | Người chơi được gì | Đo trên mô hình | Kết luận |
|---|---|---|---|
| Có dấu hiệu, thẻ hiện ngay như nay | Đẹp hơn, không được gì thêm | Không đổi | Dấu hiệu thành trang trí, sau vài tối người chơi lại chỉ đọc thẻ |
| Thấy chỗ hỏng từ ngoài xa, tự chọn tàu nào vào trước | Xếp món nhanh, món lâu xen nhau | Tally đổi từ -2 tới +5% | Bỏ. Cuối cùng tàu nào cũng được phục vụ |
| Có dấu hiệu, cho máy chế trước | Hàng có sẵn khi tàu vừa cập | Đoán đúng hết: một người +5 tới 9%, hai người +1 tới 3% | Bỏ ở chương 1. Trái D-TRADE-01 (máy chỉ chế khi có đơn) và co-op gần như không được gì |
| **Có dấu hiệu, giấu tên món tới khi hỏi** | Thưởng cho người nhận ra đúng tàu | Khoảng +6 tới 9% cho người đọc đúng | **Đề xuất** |

Ai không để ý vẫn chơi bình thường: tới gần tàu, bấm hỏi là thẻ hiện như cũ. Cài đặt có mục "Luôn hiện thẻ đơn" cho người khó nhìn hoặc không thích đoán, chỉ mất phần thưởng.

**Nếu Lead chọn giữ thẻ như cũ** thì phần còn lại của tài liệu vẫn dùng được: tám món, chữa tàu trước mắt, chuyến đi theo món. Chỉ mất phần thưởng đọc đúng.

### 5.4. Cùng một phiên, hai người chơi

Ví dụ minh họa, tính tay theo giây chế ở mục 4 và luật nhiệt hiện nay (máy chạy thì nóng 3 mỗi giây, cảnh báo ở 60, dừng ở 100, chạy lại dưới 70, làm mát bằng tay hạ 15 mỗi giây). Trên mức cảnh báo, bản web hiện cho máy chạy chậm còn 0,75. Bảng chỉ kể hai phút đầu của phiên năm phút. Menu: Bộ vá vỏ, Lõi lọc khí, Tấm chắn nhiệt, Pin khởi động.

| Giây | Chuyện xảy ra | Người mới | Người giỏi |
|---|---|---|---|
| 0:05 | Tàu chở cả nhà đậu dock 1, kính vàng đục. Máy bắt đầu làm Lõi lọc khí | Lại gần, bấm hỏi: "Lõi lọc khí" | Thấy kính đục, đứng sẵn ở quầy |
| 0:12 | Tàu nhặt vụn đậu dock 2, tối đèn | Chưa để ý | Biết là Pin, máy sắp bận 16 giây |
| 0:13 | Lõi lọc khí ra quầy | Giao đúng, không thưởng vì đã hỏi | Giao đúng, có thưởng. Kính trong lại |
| 0:17 | Máy đang làm Pin, nhiệt 36 | Chạy sang dock 2 hỏi | Làm mát 3 giây, nhiệt về 0 |
| 0:21 | Tàu kéo xác đậu dock 3, xì hơi trắng | Chạy sang dock 3 hỏi | Biết sau Pin là Bộ vá, quay lại quầy |
| 0:25 | Nhiệt của người mới chạm 60 | Máy đỏ, chạy chậm lại, chưa để ý | Nhiệt mới 15 |
| 0:29 | Pin xong, hai tàu đang chờ | Pin ra lúc 0:30. Nhớ lộn, đem sang dock 3, tàu lắc đầu | Đem thẳng dock 2. Đèn sáng từ đuôi lên mũi |
| 0:36 | Tới lượt Bộ vá, rồi Tấm chắn cho tàu mới ở dock 1 | Vừa giao xong Pin. Bộ vá vẫn chưa ra | Bộ vá ra quầy, giao, có thưởng, rồi làm mát lần nữa |
| 0:38 | Nhiệt của người mới chạm 100 | Máy đứng khi Bộ vá gần xong. Khoảng 10 giây sau mới tới van | Máy vẫn chạy |
| 0:48 | | Đang làm mát. Bộ vá ra lúc 0:51, Tấm chắn khoảng 1:04 | Tấm chắn ra quầy, sớm hơn người mới khoảng 15 giây |
| 1:20 | Một tàu tối đèn nữa vào dock 2 | Máy còn nợ hai món phía trước | Máy làm Pin ngay |
| 1:30 | Tàu ở dock 1 nhận Bộ vá xong, nhờ hàn giúp | Nhận, trong lúc quầy có hai món | Nhận, vì máy đang bận Pin tới 1:36 |
| 2:05 | Tàu tối đèn hết 45 giây kiên nhẫn | Mất đơn Pin, đơn đắt nhất. Tàu lết đi, vẫn tối đèn | Đã giao từ khoảng 1:40 |

Người mới không bị phạt vì không biết. Họ thua ở chỗ chạy thừa, nhớ lộn và quên máy nóng, và cả ba đều tập được.

## 6. Giao xong thì thấy gì

Đây là phần thưởng chính, nên đi trước con số Tally.

1. Hàng rời tay người chơi, bay vào tàu.
2. Chỗ hỏng được chữa trong khoảng 1 giây, theo cột "Giao xong thấy gì" ở mục 2.
3. Người lái phản ứng: vẫy tay, bấm còi. Sau đó Tally mới bay lên.
4. Tàu rời bến trong tình trạng lành. Bay thẳng, sáng đèn.

**Không giao kịp:** tàu rời bến vẫn hỏng, chậm và lệch. Không thêm hình phạt nào ngoài luật hiện nay. Nhìn thấy nó lết đi là đủ.

**Giá phải trả:** tàu ở lại dock thêm 1 giây, từ 2 thành 3. Đã đo: gần như không đổi số đơn và Tally.

**Việc cho Art, nếu Lead duyệt:** một dấu hiệu là một lớp vẽ đè bật tắt được, "chữa" chủ yếu là tắt lớp đó. Cần tám lớp chỗ hỏng, bốn bộ đồ gắn theo nghề, và vài mảnh còn lại sau khi chữa (tấm vá, cáp mới, lớp da). Tám hình món vẽ sau. Tàu của Pim rộng không quá 3 u, dài không quá 5 u để kéo lọt. Dấu hiệu dễ lẫn nhất là Bộ vá và Bình đẩy, vì đều có thứ phụt ra khỏi tàu: hơi vá ở giữa thân và đi ra liên tục, tia lửa ở đuôi và ngắt quãng.

## 7. Ba vai: Bán, Sửa, Cứu

### 7.1. Sửa: nối món với dịch vụ

Cảng đã có ba dịch vụ (nạp năng lượng, vá vỏ, chẩn đoán) nhưng đang rời khỏi món bán: tàu mua cáp rồi nhờ vá vỏ, không ai hiểu vì sao. Nối lại thành một việc liền mạch:

| Dịch vụ | Đi sau món nào | Chuyện diễn ra |
|---|---|---|
| Vá vỏ (Hull Repair) | Bộ vá vỏ, Tấm chắn nhiệt, Cáp kéo tàu | Vừa đưa tấm vá, tàu nhờ hàn giúp từng điểm |
| Nạp năng lượng (Recharging) | Pin khởi động, Bình đẩy | Vừa đưa pin, tàu nhờ mồi cho nổ máy |
| Chẩn đoán (Diagnostics) | Lõi lọc khí | Lắp xong, tàu nhờ dò xem chạy đúng chưa |
| Chẩn đoán, **trước khi giao** | Món nào cũng được | Tàu không có dấu hiệu gì, chính chủ tàu cũng không biết hỏng đâu. Chẩn đoán xong thì chỗ hỏng hiện ra |

Thuốc tê và Hòm hai đáy không kéo theo dịch vụ nào.

Dòng cuối là chỗ hợp nhất với việc nhìn dấu hiệu: bình thường người chơi tự đọc bệnh, gặp ca khó thì dùng máy. Chẩn đoán kiểu này vẫn từ chối được như luật cũ. Từ chối thì bấm hỏi, tàu kể triệu chứng và thẻ hiện ra.

**Tàu lành hai bậc:** giao đúng món là đủ để đi tiếp, chỗ hỏng hết. Làm thêm dịch vụ thì lành hẳn: tấm vá phẳng lì, đèn sáng hết cỡ. Bỏ qua dịch vụ không bị phạt.

**Có quá tải không:** không, nếu giữ tần suất dịch vụ như hiện nay. Đo với menu Bộ vá, Cáp, Lọc khí, Chắn nhiệt:

| Tàu nhờ dịch vụ | Người mới, đơn giao | Trung bình, đơn giao | Người mới, Tally thử |
|---|---|---|---|
| Không bao giờ | 19,9 | 21,4 | 1.635 |
| Như nay: 15% trước giao, 25% sau giao | 18,1 | 20,3 | 1.568 |
| Mọi tàu sau khi giao | 14,3 | 16,4 | 1.381 |

Vì vậy dịch vụ chỉ đổi **nội dung**, không đổi **số lần**. Bắt mọi tàu làm đủ hai bước thì người mới mất 21% số đơn so với hiện nay. Hai người chơi thì khác: họ làm kịp cả hai bước, tiền tăng 17%. Muốn cho co-op nhiều dịch vụ hơn thì để sau, khi đã chơi thử.

### 7.2. Cứu: tàu trôi ngoài bãi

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
- Đơn của Pim là đơn dựng sẵn, như đơn đầu tiên của Tikko. Đây là ngoại lệ một lần, các đơn khác vẫn chọn ngẫu nhiên.
- Pim đi được là nhờ Arc Eel, con nguy hiểm nhất chương 1. Con đã chết cũng làm pin được, nên người chơi yếu tay vẫn cứu được.

**Chỗ đặt (gd-world đo trên 60 map):** ngay sau cổng Tháp Đôi, cách cửa khí 80 u, kéo về khoảng 27 giây. Đường về không có hazard cắt ngang, hai bên trống ít nhất 3,4 u.

**Phần chưa có:** mã hiện chỉ kéo được vật trong Station Cinder. Kéo một con tàu ngoài bãi là mã mới, Tech Lead cần ước lượng.

**Vee, tàu Patch Home** là ca mẫu cho vai Sửa: mẹ và ba đứa nhỏ, hệ khí hỏng. Không cần luật mới: một tàu chở cả nhà có tên, gọi Lõi lọc khí rồi nhờ chẩn đoán. Chỉ tốn chân dung và vài câu thoại, làm khi còn sức.

**Để sau MVP:** mỗi ngày một tàu trôi khác nhau. Phần này cần nhiều tàu, nhiều chỗ đặt, luật chọn tàu nào, và cân tiền thưởng để kéo tàu không lời hơn đi nhặt đồ.

## 8. Khách đặc biệt

Khách thường **thiếu**. Khách đặc biệt **muốn**, và tàu của họ chạy tốt. gd-story viết người, đủ bốn tầng và lời thoại ở `khach-dac-biet.md`. Phần dưới là món, độ khó và cách họ tới.

### 8.1. Họ tới và quay lại thế nào

1. Một tối, sau bảng tổng kết, bến tắt bớt đèn và một con tàu lạ cập vào. Cảnh ngắn, không nằm trong giờ bán.
2. Họ nói điều mình muốn rồi đi. Công thức hiện ra ở Xưởng, ghim được như mọi công thức.
3. Món này **chế ở Xưởng**, không qua Fabricator, không vào menu. Làm xong thì nằm trong kho.
4. Tối nào trong kho có món đó, họ quay lại nhận. Không hẹn ngày, không hạn, không phạt.

Cách này không cần đơn đặt trước, không chiếm suất bán, không chiếm thời gian phiên. Người bỏ qua buổi bán tối đó vẫn gặp được họ.

### 8.2. Ba người, món và độ khó

| | Moa, tiễn chồng | Nuri, cần chỗ để về | Hoku, xin được tha thứ |
|---|---|---|---|
| Món | Đèn tiễn | Cáp neo | Đài nghe tiếng người |
| Công thức | 1 Driftmoth còn sống 3 sao, 1 mảnh vỏ tàu Teo | 2 dây dẫn bện, 2 thỏi sắt | 1 đồ Trái Đất, 1 bo mạch, 1 Arc Eel |
| Khó ở đâu | Phải tìm đúng một xác tàu, và bắt một con không làm nó đau | Hai bước: tinh chế ở Xưởng rồi mới bện. Dùng đúng thứ mình cần cho động cơ và nâng cấp | Gom ba thứ hiếm cùng lúc |
| Vật mới phải làm | Xác tàu Teo, mảnh vỏ | Không | Không |
| Đề xuất | **Người đầu tiên, chương 1 nếu còn sức** | Người thứ hai. Tôi nghiêng về sau MVP | Sau MVP, còn dính nội dung chưa duyệt về đêm Cradle vỡ |

**Vì sao Moa trước:** khó vì phải để ý và nhẹ tay, không phải vì cày. Driftmoth là loài dễ nhất, người mới cũng bắt được 3 sao trong 85% số lần. Cái khó là nghĩ ra phải đi tìm con tàu của Teo.

**Chỗ của xác tàu Teo:** trong Bãi Tàu Vỡ, cách cửa khí 242 u, giữ phím nhặt tay khoảng 3 giây, không cần dụng cụ phải mua, lấy được cả ngày lẫn đêm (gd-world). Đèn trên xác tàu không thấy được từ xa, vì khung hình chỉ rộng khoảng 8 tới 10 u quanh người chơi. Vì vậy Moa phải nói tên Bãi Tàu Vỡ, và bản đồ có dấu. Mảnh vỏ là vật nhiệm vụ: lấy một lần, thua chuyến thì nó về lại chỗ cũ.

**Khi nào gặp:** tối sau phiên đủ ba dock đầu tiên, khoảng ngày 5 tới 6. Không chặn mốc nào nên không kéo dài chương với người bỏ qua. Người làm hết tốn thêm khoảng một chuyến.

**Thưởng:** thứ không mua được. Tiếng tăm (RP), một mẩu chuyện, và ngọn đèn của Moa: ra khỏi cửa khí là thấy một chấm sáng đứng yên. Không trả nhiều Tally hơn.

**Lưu ý khi dựng:** xác tàu Teo cách cửa khí 242 u, xa hơn khung hình rất nhiều. Chấm sáng thấy lúc ra khỏi cửa khí phải vẽ ở lớp nền xa, không phải ngọn đèn thật.

**Nói thẳng:** nếu nhóm chỉ đủ sức cho một thứ, chọn Pim, bỏ Moa. Pim dạy người chơi rằng ban ngày cứu được khách cho ban đêm, việc đó đổi cách chơi. Moa để lại cảm xúc, nhưng phần lớn người chơi chỉ có 2 tới 4 phiên đủ ba dock, dễ xong chương trước khi gặp lại bà.

### 8.3. Ước lượng phần việc

Tính theo số thứ phải làm mới, chưa quy ra ngày. Tech Lead cần xem lại.

| Phần | Cơ chế mới | Hình mới | Lời thoại |
|---|---|---|---|
| Tám món và dấu hiệu | Chọn nghề sau khi rút món, thẻ ẩn, nút hỏi, thưởng, lớp chỗ hỏng | 8 lớp chỗ hỏng, 4 bộ đồ gắn, 8 hình món | Ít |
| Nối dịch vụ | Bảng món đi với dịch vụ, chẩn đoán trước khi giao | Không | Không |
| Pim | Kéo vật ngoài bãi, đơn dựng sẵn, tàu đậu cạnh cảng | 1 tàu tối đèn, 1 chân dung | 2 tới 4 câu |
| Moa | Cảnh sau tổng kết, công thức riêng ở Xưởng, chờ có món thì quay lại | 1 tàu, 1 chân dung, 1 xác tàu có đèn, 1 hình món | 6 câu |
| Tàu trôi mỗi ngày | Bộ sinh tàu trôi, cân thưởng | Nhiều tàu | Nhiều |

## 9. Tới ngày 10 còn gì mới

Nói thật trước: theo mô hình, người trung bình xong chương 1 khoảng ngày 7 tới 9 và chỉ có 2 tới 4 phiên đủ ba dock. Người mới khoảng ngày 8 tới 10. Người mua hết nâng cấp tới ngày 12, có 7 phiên. Vì vậy cái mới xếp theo phiên, không theo ngày.

| Phiên | Cái mới | Lấy từ đâu |
|---|---|---|
| Tối hướng dẫn | Con tàu đầu tiên được chữa: Tikko thủng vỏ, giao Bộ vá, hết xì hơi | Phiên đã có |
| Các tối bán tạm | Tàu kéo xác, tàu Oru đầu tiên không phải Tikko, cùng một chỗ hỏng | Luật đã có |
| Đủ ba dock, lần 1 | Năm món làm được ngay, sáu nếu đã hạ được Arc Eel. Chọn bốn. Bốn nghề xuất hiện. Dấu hiệu nào gặp lần đầu cũng có tàu nói hộ | Mới |
| Lần 2 | Dấu hiệu gặp rồi thì phải tự đọc. Tàu bắt đầu nhờ lắp giúp sau khi giao. Ban ngày có thể gặp tàu của Pim | Giai đoạn hoạt động đã có, cộng Pim |
| Lần 3 | Tàu hai dấu hiệu. Bình đẩy và Thuốc tê nếu đã mua Thermal Cutter | Mục 3.4, mốc nâng cấp đã có |
| Lần 4 trở đi | Pin khởi động có sao nếu đã có Tether cấp 2 | Mốc nâng cấp đã có |

Hai thứ nhỏ giữ cho những tối sau không giống nhau:

- **Khách quen:** tàu từng được chữa quay lại với dấu cũ còn trên thân, ví dụ tấm vá hay lớp da tím ở mũi. Không có luật gì thêm, chỉ để người chơi thấy việc mình làm còn ở đó.
- **Tàu hai dấu hiệu:** từ phiên thứ ba, ba cặp ở mục 3.4. Hợp truyện: tàu dám đi sâu hơn thì về nát hơn.

## 10. Món đã loại

| Món | Vì sao |
|---|---|
| Chảo sắt, Chuông gió, Võng lưới, Túi da đuối | Không ai dừng tàu giữa bãi vỡ để mua |
| Đài radio, Đèn bướm đêm | Có cũng tốt, không có cũng không sao |
| Mắm krill, Khẩu phần | Lương thực hợp lý, nhưng ăn xong không thấy con tàu đổi gì |
| Nước khoáng, Nước làm mát | Dấu hiệu trùng với Tấm chắn nhiệt (đều là nóng), và đọc ra vẫn là nguyên liệu đóng chai |
| Lò sưởi khoang | Đủ ba câu, nhưng làm từ đồ Trái Đất thì vướng lệnh cấm. Hòm hai đáy dùng chính lệnh cấm đó nên hay hơn |
| Phao dẫn đường, Đèn hiệu | Khó hiểu nhất khi nhìn hình, và dấu hiệu "đèn quét loạn" dễ lẫn với Pin. gd-qa đọc bằng mắt người lạ cũng thấy gượng |

## 11. Phụ lục: số đo và việc phải làm

### 11.1. Số đo

Chạy lại bằng `node projects/game-moi/ban-giao/hang-ban/do-phien.mjs`. Script dùng nguyên hàm `phien()` của `sim/chuong-1.mjs`, không sửa file sim. 400 lượt mỗi hàng, seed 183, 22 suất, món có Driftlife tính 2 sao, kho đủ hàng. Giá thử ở mục 4.1.

| Menu | Người | Giao | Đơn hỏng | Tàu bỏ đi | Máy chạy | Tally, giá thử |
|---|---|---|---|---|---|---|
| Hiện nay: phế liệu, cáp, quặng, Driftmoth | 1 | 20,8 | 0,0 | 3,6 | 53% | 1.033 |
| Hiện nay: đồ Trái Đất, Skitter Ray, Sting Krill, Arc Eel | 1 | 15,6 | 1,8 | 7,5 | 79% | 1.650 |
| Bộ vá, Cáp, Lọc khí, Chắn nhiệt | 1 | 20,3 | 0,0 | 4,6 | 59% | 1.811 |
| Chắn nhiệt, Lọc khí, Cáp, Hòm | 1 | 19,6 | 0,0 | 5,3 | 66% | 2.212 |
| Thuốc tê, Bình đẩy, Chắn nhiệt, Bộ vá | 1 | 19,8 | 0,0 | 5,1 | 64% | 1.975 |
| Pin, Hòm, Chắn nhiệt, Thuốc tê | 1 | 17,9 | 0,2 | 6,9 | 75% | 3.144 |
| Pin, Hòm, Chắn nhiệt, Thuốc tê | 1, người mới | 15,8 | 0,6 | 8,6 | 67% | 2.719 |
| Pin, Hòm, Chắn nhiệt, Thuốc tê | 2 | 20,0 | 0,1 | 13,8 | 84% | 3.530 |

Hạn chế: mô hình coi người chơi luôn biết món của từng tàu, nên chưa tính thời gian đọc hay nhầm. Kiên nhẫn và tốc độ đọc phải thử bằng tay. Mô hình cũng chưa có luật chỉ một Tikko. Hai nhóm số không chạy lại được từ script này, vì phải sửa hàm phiên trong bản sao: tỉ lệ 77 tới 99% ở mục 5.2 và bảng so bốn cách ở mục 5.3.

### 11.2. Quyết định khóa đã soát

| Quyết định | Có chạm không |
|---|---|
| D-TRADE-13 món chọn ngẫu nhiên đều | Không. Rút món trước, chọn nghề sau. Lúc Tikko ở dock thì Hòm không khả dụng, các món còn lại vẫn đều nhau |
| D-TRADE-05, 10 kiên nhẫn và giữ suất | Kiên nhẫn không đổi. Suất giữ sớm hơn khoảng 3 giây, từ lúc tàu quay đầu vào dock. Luật chi tiết G19 phải sửa chữ |
| D-TRADE-14 không dự báo | Không. Chỉ thấy khi tàu đã hiện ra |
| D-TRADE-01 máy chỉ chế khi có đơn | Không, vì không chọn cách chế trước |
| D-TRADE-08, 21, 30 một tàu một món, giao cho tàu nào gọi đúng cũng được, giá cố định | Không. Thưởng đọc đúng nằm ở tip, không đổi giá |
| D-C1-12 mỗi loài có nhóm hàng riêng | Không. Mỗi loài đúng một món |
| D-TRADE-16, D-GDD-04 đủ bảy hoạt động trong chương 1 | Không bỏ hoạt động nào. Nếu menu không có món kéo theo vá vỏ hay nạp năng lượng thì phiên đó không gặp dịch vụ đó. Chẩn đoán thì lúc nào cũng có thể gặp |
| D-TRADE-19 dịch vụ từ chối được, không phạt | Không đổi |
| D-EXP-62 kéo vật bằng dây riêng | Dùng đúng luật này cho tàu của Pim, chỉ thêm một loại vật kéo |

Có một chỗ phải sửa chữ, không phải sửa quyết định: `ho-so-nhan-vat.md` đang ghi "không thương nhân nào có sở thích hàng". Thiết kế này vẫn đúng câu đó về luật, nhưng người chơi sẽ thấy ngược lại.

### 11.3. Nếu Lead duyệt

| Vai | Việc |
|---|---|
| gd-economy | Cân lại giá để Tally mỗi phiên lệch không quá 10% so với 1.168 tới 1.189, đã gồm thưởng đọc đúng. `lapMenu()` trong sim chỉ đọc nguyên liệu đầu tiên của công thức, phải sửa trước khi đo |
| gd-items | Đổi công thức, tên, mã CGO |
| gd-ux | Nút hỏi, thẻ ẩn, mức sao cạnh chỗ hỏng, mục "Luôn hiện thẻ đơn", ghim món bán. Danh sách đơn ở mép màn cũng phải ẩn tên món, không thì lộ hết |
| gd-story | Bốn nghề, lời Tikko về hàng lén, Pim, Moa |
| gd-world | Chỗ đặt tàu trôi của Pim, xác tàu Teo |
| gd-combat | Xem lý do sinh học của Driftmoth và Skitter Ray |
| Dev | Món có Driftlife đang bỏ qua nguyên liệu thứ hai (`trade/menu.mjs`, hàm `craftable` và `planMenu`). Rút món lúc tàu hiện ra. Lớp chỗ hỏng và cảnh chữa |
| Art | Sau cùng, theo mục 6 |

### 11.4. Đối chiếu với nghiên cứu

Nguồn đầy đủ ở `nghien-cuu-hang-ban.md`.

| Nghiên cứu nói | Tài liệu này |
|---|---|
| Tàu và trạm thật thiếu nhất là lọc khí, vá rò khí, ắc quy khởi động, nhiên liệu sạch | Trùng bốn món: Lõi lọc khí, Bộ vá vỏ, Pin khởi động, Bình đẩy |
| Tín hiệu ngoài đời nhìn một lần là phân biệt được, dùng cả hình lẫn màu | Mục 3.3 |
| Chất lượng nên đến từ cách bắt | Mục 4.2 |
| Khách đặc biệt nói một điều, cần một điều khác. Khó vì một việc cụ thể, không vì số lượng | Moa, mục 8 |
| Chưa thấy game bán hàng nào cho nhìn tàu từ ngoài rồi đoán món | Là chỗ trống, cũng có nghĩa là **chưa ai chứng minh nó vui**. Phải làm bản thử trước khi vẽ đủ tám món |
| Game mà mỗi dấu hiệu chỉ có một đáp án thì thuộc rồi là hết chơi | Rủi ro thật của thiết kế này, xem dưới |

**Rủi ro thuộc bài:** tám dấu hiệu, mỗi phiên bốn, người chơi thuộc hết sau chừng ba phiên. Ở chương 1 thì vừa đủ, vì phần lớn chỉ có 2 tới 4 phiên. Sang chương 2 thì thiếu. Ba thứ giữ cho nó chưa cạn: ba cặp dấu phụ (mục 3.4), chẩn đoán với tàu không có dấu hiệu, và món mới theo chương. Nếu bản thử cho thấy chán sớm hơn thì tăng phần chẩn đoán, không thêm dấu hiệu.

**Bản thử nên làm trước:** bốn dấu hiệu trên hai hình tàu đang có, vẽ thô, bật tắt được thẻ đơn. Hỏi người chơi một câu: có thấy mình đang cứu tàu không, hay chỉ thấy thẻ bị giấu đi.
