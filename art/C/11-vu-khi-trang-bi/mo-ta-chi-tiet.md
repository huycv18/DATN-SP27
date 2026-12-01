# Mô tả chi tiết từng dụng cụ, kèm ảnh concept AI

Ngày 2026-12-01. Hướng concept của artist, trình Lead sau. Chức năng và số lấy từ `danh-sach.md` (có nguồn GDD). Hình dáng, vật liệu, màu, câu chuyện là **gợi ý art**, GDD chưa ghi. Ảnh AI ở `phac-thao-ai/` chỉ để chốt ý, artist vẽ lại bằng tay theo `art/art-style-chung.md`.

**Kết luận:** 10 tờ concept. Gồm 6 món MVP, 3 món Sau MVP và 1 tờ chung cho 4 vật tiêu hao. Bộ đồ nghề có hai họ: đồ phát sẵn của Seed Station và đồ Ingrid tự chế. Món nào cũng nhận ra bằng phần đầu. Màu phát sáng chỉ có 3 màu, mỗi màu một nghĩa: trắng ấm là "kéo về, thu về", xanh dương là choáng, xanh ngọc là sinh vật sống.

## 1. Luật chung khi vẽ

| Mục | Quy ước | Nguồn |
|---|---|---|
| Góc nhìn | Isometric kiểu Death's Door, camera (45, 45, 0), sáng chính từ trên trái | `art-style-chung.md` mục 9 |
| Nét, khối | Nét mực đậm ngả chàm `#16132E`, khối góc cạnh, 3 tông cộng 1 viền sáng, tối đa 1 họa tiết nhận diện mỗi món | `art-style-chung.md` mục 2 |
| Thân kim loại | Kem `#F0E4C6`, `#CBB892`, bóng `#7D7080`. Be `#D6BE98`, `#A88E6C` | Ref AI của Lead |
| Rỉ, mảng nhấn | Đỏ cam rỉ bão hòa thấp `#C27A5A`, `#93503F`, `#57323F`. Giữ tối hơn cam slot của Noor | Ref AI của Lead |
| Tay cầm, dây quấn | Tím than `#6A6070`, `#463E50`, `#2A2538` | Gợi ý |
| Phát sáng (lớp riêng có bloom) | Trắng ấm `#FFF4D6` cho dây, lưới, mũi khoan, đèn trạng thái. Xanh dương `#3D7BFF` chỉ cho Dùi xung. Xanh ngọc `#80C5C8` chỉ cho sinh vật trong Lồng mẫu | Bảng màu lớp 1 |
| Không dùng | Đỏ `#FF3B30` và hổ phách `#FFB020` (dành cho báo đòn địch). Sọc vàng đen. 4 màu slot. Cặp trắng xương và lục acid của The Wardens | Bảng màu lớp 1 |
| Câu chuyện chung | Đồ nghề làm ra cho thuộc địa trên Solace, giờ dùng để sống sót giữa bãi vỡ | Gợi ý, ý "đồ nghề khai hoang bị dùng sai mục đích" artist đã giữ |

Hai họ dụng cụ:

| Họ | Món | Dấu hình |
|---|---|---|
| Đồ phát sẵn của Seed Station | Lao từ, Dụng cụ khai thác | Vỏ đúc liền, góc vát, một dải rỉ có số hiệu in stencil, sơn mòn ở chỗ cầm |
| Đồ Ingrid chế | Dùi xung, Súng lưới, Lồng mẫu, Bộ kích nguồn, các món Sau MVP | Tấm thép tán đinh, dây bện quấn tay cầm, bảng mạch để hở có một đèn, kẹp ống. Nhìn ra được vật liệu trong công thức chế |

Bậc nâng cấp chỉ chồng thêm mảnh lên hình bậc 1. Không vẽ lại cả món, không đổi màu thân. Mỗi bậc thêm một vạch khắc ở đuôi.

## 1b. Dùng dụng cụ thế nào (GDD ghi)

Phím chung (`HT/nguoi-choi.md`:188 tới 205):

| Hành động | Bàn phím và chuột | Gamepad |
|---|---|---|
| Ngắm | Con trỏ chuột, ngắm tự do 360 độ, không khóa mục tiêu | Cần phải, có hỗ trợ ngắm |
| Dùng dụng cụ | Chuột trái | RT |
| Đổi ô dụng cụ | Phím 1 tới 4, bánh xe chuột | D-pad trái, phải |
| Tương tác (bắt tay, gắn Phao kéo, Kim sinh thiết, mở cửa) | E | A |
| Kết nhanh (giữ 0,6 s) | Q | B |
| Dùng vật tiêu hao | G | D-pad xuống |

Luật dùng:

| Luật | Nguồn |
|---|---|
| Đai dụng cụ bậc 0 có 3 ô: ô 1 Dụng cụ khai thác, ô 2 Lao từ, ô 3 **chọn một** giữa Dùi xung và Súng lưới. Ô 4 và 5 mở bằng nâng cấp đai | `HT/nguoi-choi.md`:151 |
| Chọn bộ dụng cụ ở trạm (Xưởng hoặc tủ dụng cụ). Ngoài không gian chỉ đổi được ô đang cầm | `HT/nguoi-choi.md`:150 |
| Dụng cụ không tốn Oxy. Cái giá là nhịp bắn, độ nóng và vật tiêu hao | `HT/nguoi-choi.md`:152 |
| Chỉ dùng ngoài không gian và trong map nhánh, trong trạm không dùng | `HT/combat-driftlife.md`:118 |
| Không gây hại đồng đội. Riêng Lao từ trúng đồng đội thì kéo họ về | `HT/combat-driftlife.md`:117 |
| Trúng đòn thì hủy mọi thao tác đang giữ phím (bắt tay, Kim sinh thiết, cạy) | `HT/combat-driftlife.md`:114 |
| Sao của mẫu sống tính theo Sinh lực còn lại lúc bắt: từ 70% là 3 sao, 30 tới dưới 70% là 2 sao, dưới 30% là 1 sao. Nên **gây sát thương trước khi bắt sẽ làm mẫu xấu đi** | `HT/combat-driftlife.md`:149 |

Phối hợp các món (suy từ luật trên):

| Muốn | Làm | Đổi lại |
|---|---|---|
| Bắt cỡ S nhanh, mẫu 3 sao | Bắn Súng lưới khi con vật còn khỏe | Tốn 1 Lưới cuộn mỗi phát |
| Bắt cỡ S không tốn đạn | Dùi xung cho Choáng, rồi giữ E 1,5 s | Chậm hơn, phải áp sát |
| Nguyên liệu 2 sao | Dùi xung cho Choáng, rồi giữ Q 0,6 s (Kết nhanh) | Con vật bị hạ |
| Nguyên liệu 1 sao | Bắn Lao từ tới khi hạ | Nhanh, không cần dụng cụ thứ ba |
| Cứu đồng đội đang gặp nguy | Bắn Lao từ vào đồng đội để kéo họ về | Mất nhịp đánh |
| Đưa con cỡ M về trạm (Sau MVP) | Làm Bất lực bằng Dùi xung hoặc Súng gây mê, rồi gắn Phao kéo | Tốn 1 Phao kéo |

## 2. Món MVP

### Lao từ (TOL-211)

| Mục | Nội dung |
|---|---|
| GDD ghi | 10 sát thương, nhịp 0,8 s, tầm 8 u. Trúng con cỡ S hoặc vật thì móc dây, giữ phím để kéo về. Trúng đồng đội thì kéo đồng đội. Có từ đầu, ô 2 |
| Tác dụng chính | Món đánh xa duy nhất có sát thương trong bộ khởi điểm. Kéo vật trôi và con cỡ S về phía mình (gom đồ ở xa, lôi một con ra khỏi đàn). Kéo đồng đội ra khỏi chỗ nguy hiểm. Bậc 3 kéo được cả con cỡ M đang Bất lực |
| Cách dùng | Phím 2 để cầm. Ngắm bằng chuột, bấm chuột trái để bắn, nhịp 0,8 s, tầm 8 u. Trúng con S, vật hoặc đồng đội thì dây móc vào, giữ phím để kéo về. GDD ghi "giữ để kéo" nhưng chưa ghi rõ giữ phím nào. Bắn con vật định bắt sống sẽ làm giảm sao của mẫu |
| Câu chuyện (gợi ý) | Gốc là súng móc neo hàng hóa khi tàu cập cảng thuộc địa. Đầu từ để hút thùng hàng kim loại, mũi lao để cắm vào vật không nhiễm từ |
| Hình | Dài, thẳng nhất bộ, 0,55 u (59 px trên tay ở 1080p). Thân kem đúc liền, vát góc. Một dải rỉ quanh giữa thân có số hiệu stencil. Đuôi là tay cầm tím than quấn dây. Dưới thân có trống cuộn dây thép tròn. Đầu là đĩa từ tròn viền rỉ, mũi lao có ngạnh nhô ra từ tâm đĩa |
| Họa tiết nhận diện | Đĩa từ tròn ôm mũi lao |
| Phát sáng | Đèn trạng thái trắng ấm trên lưng thân. Dây cáp lúc căng phát trắng ấm. Đĩa từ lóe trắng ấm khi trúng |
| Bậc 2 (MVP) | Ốp tấm thép tán đinh hai bên thân (Thỏi sắt), cuộn dây bện quấn quanh trống (Dây dẫn bện), một bảng mạch nhỏ ở hông (Mạch phục hồi). 2 vạch khắc |
| Bậc 3 (Sau MVP) | Ốp cobalt ánh xám lạnh, một ống kính cảm biến nhỏ cạnh đĩa từ (Mạch cảm biến), đĩa từ to hơn vì kéo được con cỡ M. 3 vạch khắc |
| Lúc dùng | Hai tay ngang hông. Bắn ra thì mũi lao bay thẳng kéo theo dây. Lúc giữ để kéo thì dây căng sáng, thân súng giật ngược về phía người |

### Dụng cụ khai thác (TOL-102)

| Mục | Nội dung |
|---|---|
| GDD ghi | Khoan khoáng và băng có độ cứng 1 tới 3, nạy hòm có cấp khóa 1 tới 3. Bậc thấp hơn độ cứng thì chậm gấp 4. Đã gộp dụng cụ nạy cũ vào món này. Có từ đầu, ô 1 |
| Tác dụng chính | Nguồn tài nguyên chính của mỗi chuyến: khoan khoáng và băng để lấy nguyên liệu, nạy hòm để lấy đồ. Bậc dụng cụ quyết định mở được khoáng và hòm nào ở tốc độ thường. Thấp hơn độ cứng thì vẫn khoan được nhưng chậm gấp 4 |
| Cách dùng | Phím 1 để cầm. Bay tới trong khoảng 2,0 u, ngắm vào điểm khai thác, giữ chuột trái khoảng 3 tới 7 s ở bậc 1. Thả phím hoặc rời tầm thì hủy. Vừa khoan vừa bay được (`HT/nguoi-choi.md`:160) |
| Câu chuyện (gợi ý) | Gốc là máy khoan lấy lõi đất cho thuộc địa. Mũi khoan ống rỗng để rút mẫu, móc nạy để mở nắp hộp mẫu |
| Hình | Thân dày như hộp, 0,45 u (49 px). Trên lưng có quai xách. Hộp động cơ kem có một dải rỉ. Cổ rỉ nối với mũi khoan xoắn ống rỗng màu thép. Ngay dưới mũi có móc nạy cong ngược màu be |
| Họa tiết nhận diện | Mũi khoan xoắn đi cùng móc nạy |
| Phát sáng | Đèn trạng thái trắng ấm. Lúc khoan thì đầu mũi nóng lên trắng ấm và văng bụi khoáng. Không dùng cam đỏ vì trùng màu báo đòn |
| Bậc 2 (MVP) | Tấm thép tán đinh ốp hộp động cơ, dây bện quấn cổ. Nhanh gấp 1,4. 2 vạch khắc |
| Bậc 3 (Sau MVP) | Mũi khoan thay bằng cobalt ánh lạnh, ốp thêm khối sắt đặc. Nhanh gấp 1,9. 3 vạch khắc |
| Lúc dùng | Hai tay ép mũi vào điểm khai thác. Chỉ thân trên làm việc, chân và bộ đẩy vẫn bay vì khai thác không chặn Bay |

### Súng lưới (TOL-202)

| Mục | Nội dung |
|---|---|
| GDD ghi | Bắt tối đa 3 con cỡ S trong vùng nổ bán kính 1,5 u, tầm 7 u, nạp lại 3 s, tốn 1 Lưới cuộn mỗi phát. Trúng con cỡ M trở lên thì quấn 2 s chứ không bắt. Ingrid chế ở chương 1 |
| Tác dụng chính | Bắt sống nhanh tới 3 con cỡ S trong một phát, không cần làm Choáng trước. Với con cỡ M trở lên thì lưới quấn 2 s làm chậm 70%, dùng để thoát thân hoặc giữ chân |
| Cách dùng | Phím 3 để cầm (ở bậc 0, ô 3 phải chọn giữa món này và Dùi xung). Ngắm vào đàn cỡ S trong 7 u, bấm chuột trái. Mỗi phát tốn 1 Lưới cuộn, nạp lại 3 s. Con bị bắt bay vào Lồng mẫu. Bắn lúc con vật còn đầy Sinh lực để được mẫu 3 sao |
| Câu chuyện | GDD ghi Ingrid không chịu được việc phá hỏng thứ còn nguyên vẹn, nên chế Súng lưới để mang sinh vật về mà không làm nát (`cot-truyen.md`:319) |
| Hình | 0,4 u (43 px). Miệng loe như cái phễu, rộng hơn thân, vành miệng có 4 cục chì nhỏ. Thân be ghép tấm tán đinh. Hông có hộp Lưới cuộn tròn dẹt màu rỉ, nhìn thấy lõi cuộn. Tay cầm quấn dây bện. Trên thân có một bảng mạch để hở với một đèn |
| Họa tiết nhận diện | Miệng phễu loe |
| Phát sáng | Đèn trạng thái trắng ấm, tắt khi đang nạp lại. Lưới bay ra là sợi trắng ấm, bốn góc có chì |
| Bậc 2 (Sau MVP) | Miệng phễu to hơn, thêm vòng gia cố bằng sắt, thêm cuộn dây bện. Vùng lưới 2,2 u. 2 vạch khắc |
| Lúc dùng | Hai tay ngang hông như Lao từ. Lưới bung tròn rồi chụp xuống, sinh vật cỡ S bị gói lại |

### Dùi xung (TOL-201)

| Mục | Nội dung |
|---|---|
| GDD ghi | 0 sát thương, 20 điểm Choáng, nón 60 độ trước mặt, tầm 2,5 u, nhịp 0,5 s. Dùng 12 lần liên tiếp thì nóng, nghỉ 4 s. Ingrid chế ở chương 1 |
| Tác dụng chính | Làm con vật Choáng 4 s. Con đang Choáng không di chuyển, không ra đòn, nên đây vừa là bước chuẩn bị để bắt hay hạ, vừa là cách tự vệ. Không gây sát thương nên không làm giảm sao của mẫu |
| Cách dùng | Phím 3 để cầm (ở bậc 0, ô 3 phải chọn giữa món này và Súng lưới). Áp sát trong 2,5 u, bấm chuột trái phóng nón 60 độ. Mỗi lần cộng 20 điểm Choáng, nhịp 0,5 s. Thanh Choáng đầy thì con vật Choáng 4 s. Sau đó giữ E 1,5 s để bắt tay vào Lồng mẫu, hoặc giữ Q 0,6 s để Kết nhanh lấy nguyên liệu 2 sao. Mỗi lần con vật tỉnh, lần Choáng sau khó hơn (ngưỡng nhân 1,5, trần 3) |
| Câu chuyện (gợi ý, cần gd-story xác nhận) | Ingrid gỡ tụ điện của máy sốc tim ở phòng y tế trạm. Dùng để choáng rồi bắt sống, không để giết |
| Hình | Ngắn nhất bộ, 0,35 u (38 px), cầm một tay. Cán tím than quấn dây. Đốc be. Thân rỉ có ống tụ điện tròn và một bảng mạch hở. Đầu chẻ thành hai chấu kem song song, chừa khe hở ở giữa |
| Họa tiết nhận diện | Hai chấu và khe hở giữa chúng. Khe phải rộng ít nhất 6 px ở cỡ trên tay |
| Phát sáng | Xanh dương `#3D7BFF`, cùng màu vòng choáng: tia điện giữa hai chấu, nón xung 60 độ. Lúc quá nóng thì tia tắt, khe thông hơi đỏ rỉ tối (không phải đỏ báo đòn) |
| Bậc | Không có bậc |
| Lúc dùng | Một tay đâm ngắn về hướng ngắm, tay kia để tự do |

### Lồng mẫu (TOL-501)

| Mục | Nội dung |
|---|---|
| GDD ghi | Mở ra khi bắt con đầu tiên. Chứa tối đa 3 con cỡ S. Người bắt kéo theo, là vật kéo lớp Nhẹ, không làm chậm. Mỗi người 1 lồng, không chiếm ô dụng cụ |
| Tác dụng chính | Chở mẫu sống cỡ S về trạm, vì mẫu sống không vào túi. Cũng là giới hạn bắt sống: mỗi người tối đa 3 con S mỗi chuyến |
| Cách dùng | Không cần bấm gì. Lồng tự mở khi bắt con đầu tiên (bằng Súng lưới hoặc bắt tay) rồi tự bay theo người bắt. Không làm chậm, không chiếm túi |
| Câu chuyện (gợi ý) | Lồng là chỗ ấp, đối lập với lồng thu hoạch của The Wardens ở Station Flint. Khung bo tròn, có nước. Lồng Flint thì song sắt thẳng, lạnh, sạch |
| Hình | Khoảng 0,5 u. Trụ ngắn nằm ngang, khung be, 4 đai rỉ chia trụ thành 3 ngăn tròn có kính. Trên lưng có ống nước trong màu băng (Khối nước tinh khiết). Một đầu có quai kéo, dây nối về đai người chơi |
| Họa tiết nhận diện | Ba ô kính tròn xếp hàng |
| Phát sáng | Lồng không tự sáng. Ánh sáng đến từ con vật bên trong, màu xanh ngọc `#80C5C8` |
| Trạng thái | Rỗng (ô tối), 1 con, đầy 3 con |
| Lúc dùng | Lơ lửng sau lưng người chơi theo dây, lắc nhẹ theo quán tính khi người chơi đổi hướng |

### Bộ kích nguồn (TOL-401)

| Mục | Nội dung |
|---|---|
| GDD ghi | Mở cửa D1 khóa nguồn ở Station Cinder. Dùng lại ở chương 2 để bật điện khoang ngủ đông Station Wick. Không cần mang theo, không chiếm ô. Nhóm đã có thì ai chạm cửa cũng mở. Là công thức đầu tiên của Xưởng sau khi vớt Kỹ sư. Chế thẳng từ phế liệu thô: Mảnh vỏ Cradle, Dây cáp đứt, Bo mạch cháy |
| Tác dụng chính | Là chìa của một cổng cứng trong tiến trình: không có thì không vào được phần sau Station Cinder ở chương 1, không bật được khoang ngủ đông Station Wick ở chương 2. Không có chế độ đi chậm hay đường vòng |
| Cách dùng | Chế ở Xưởng một lần cho cả nhóm. Không cần mang theo, không chiếm ô. Bất kỳ ai trong nhóm chạm vào cửa là mở |
| Câu chuyện | Món chế vội trong đêm đầu, thô hơn mọi món Ingrid làm về sau |
| Hình | 0,3 u. Hộp ghép từ mảnh vỏ Cradle màu đỏ rỉ, còn sót mảng sơn kem. Mặt hộp là bo mạch cháy, cạnh mép xém đen. Hai sợi cáp đứt nối lại bằng băng keo, đầu là hai kẹp cá sấu |
| Họa tiết nhận diện | Hai kẹp cáp |
| Phát sáng | Một đèn trắng ấm trên bo mạch. Lúc kẹp vào cửa thì có tia lửa trắng ấm |
| Hiện ở đâu | Không cầm trên tay. Là prop trên bàn Xưởng, và là cảnh ngắn kẹp vào bảng điện cửa D1 |

## 3. Món Sau MVP

| Món | GDD ghi | Hình (gợi ý) | Phát sáng |
|---|---|---|---|
| Súng gây mê (TOL-203) | 60 điểm Mê, tác dụng sau 1,5 s, nhịp 3,0 s, tầm 10 u, tốn 1 Ống gây mê mỗi phát. Bản thiết kế có từ nghiên cứu Sting Krill, chương 2 | 0,5 u. Nòng mảnh dài hơn Súng lưới. Trên lưng có ống thuốc trong nằm dọc, thấy chất lỏng trắng sữa. Báng ngắn bọc dây bện. Gốc gợi ý là súng tiêm thú y | Không có, chỉ đèn trạng thái trắng ấm |
| Máy quét xung (TOL-301) | Hiện điểm khai thác trong bán kính. Note nhắc bậc 2 hiện hạng, bậc 3 hiện Driftlife, nhưng Upgrade chưa có dòng nào cho 2 bậc này | 0,3 u. Đĩa ăng-ten tròn, nhìn từ cạnh thành hình chữ D. Cán ngắn, một màn hình nhỏ hình tròn | Vòng xung trắng ấm lan ra từ đĩa |
| Máy cắt thân tàu (TOL-402) | Mở vách vào Cradle Interior. Không cần mang theo. Bản thiết kế từ chương 3, dùng ở chương 4 | Khung cắt to gắn lên vách, đĩa cắt tròn, hai chân bám từ tính. Là prop cảnh, không cầm tay | Đường cắt nóng trắng ấm trên vách |

| Món | Tác dụng chính | Cách dùng |
|---|---|---|
| Súng gây mê | Làm con vật Ngủ 12 s từ xa (tầm 10 u), cho loài lớn hoặc nguy hiểm không nên áp sát. Là bước chuẩn bị cho Phao kéo (cỡ M) và Kim sinh thiết (cỡ L) | Bấm chuột trái, nhịp 3,0 s, tốn 1 Ống gây mê. Trúng rồi 1,5 s sau mới cộng 60 điểm Mê. Đánh vào con đang Ngủ thì nó tỉnh ngay, đòn đầu gấp đôi sát thương. Máy của The Wardens miễn mê (`HT/combat-driftlife.md`:128 tới 132) |
| Máy quét xung | Tìm điểm khai thác quanh mình. Note ghi bậc 2 hiện cả hạng, bậc 3 hiện cả Driftlife | GDD chưa ghi cách kích hoạt (bấm hay chạy liên tục) và bán kính, gd-world và gd-ux giữ (`HT/vat-pham.md`:279) |
| Máy cắt thân tàu | Chìa của cổng cứng vào Cradle Interior ở chương 4 | Như Bộ kích nguồn: chế một lần cho cả nhóm, không mang theo, chạm vách là mở |

## 4. Vật tiêu hao đi cùng dụng cụ

| Món | Nhãn | GDD ghi | Hình (gợi ý) |
|---|---|---|---|
| Lưới cuộn (CON-102) | MVP | Đạn Súng lưới, 1 mỗi phát, 1 Khối trong túi, mỗi mẻ chế ra 10 | Hộp tròn dẹt màu rỉ, nhìn thấy lõi lưới cuộn, khớp đúng hộp ở hông Súng lưới |
| Ống gây mê (CON-103) | Sau MVP | Đạn Súng gây mê, chiết từ Đặc sản Driftmoth | Ống thủy tinh có hai nắp kim loại, chất lỏng trắng sữa |
| Phao kéo (CON-106) | Sau MVP | Gắn lên con cỡ M đang Bất lực (giữ Tương tác 1 s), 3 s sau đưa con vật về kho trạm | Phao tròn có 3 chân kẹp và một bộ đẩy nhỏ, đèn trắng ấm nhấp nháy |
| Kim sinh thiết (CON-107) | Sau MVP | Lấy mẫu loài cỡ L (giữ Tương tác 2 s), không hạ con vật | Kim rỗng dài có ống chứa mẫu trong suốt và tay bấm |

| Món | Tác dụng chính | Cách dùng |
|---|---|---|
| Lưới cuộn | Đạn của Súng lưới. Hết thì Súng lưới không bắn được | Tự trừ 1 mỗi phát. Chế ở Xưởng, mỗi mẻ 10 cái, mang trong túi |
| Ống gây mê | Đạn của Súng gây mê | Tự trừ 1 mỗi phát |
| Phao kéo | Đưa con cỡ M về kho trạm mà không phải kéo, vì cỡ M không vào được Lồng mẫu | Làm con M Bất lực, bay sát vào, giữ E 1 s. Phao tự đưa con vật về sau 3 s. Loài DL-G03 phải cạy trước (giữ E 1,5 s) |
| Kim sinh thiết | Lấy mẫu loài cỡ L, vốn không bắt sống được. Con vật không bị hạ, tỉnh dậy rồi bỏ đi. Mẫu luôn 3 sao | Làm con L Bất lực (trừ loài hiền), bay sát vào, giữ E 2 s. Mẫu vào túi |

## 5. Ảnh concept AI

Sinh bằng GPT qua Codex. Script `phac-thao-ai/sinh-anh.mjs` ghi prompt rồi gọi máy sinh ảnh. Ảnh tham chiếu style là `C/01-moodboard/ref-3-style.webp`. Mỗi tờ gồm hình chính nhìn chéo xuống, hình cạnh, các bậc (nếu có), trạng thái lúc dùng và một silhouette đen ở cỡ nhỏ.

| Tờ | File |
|---|---|
| Lao từ | `phac-thao-ai/01-lao-tu.png` |
| Dụng cụ khai thác | `phac-thao-ai/02-dung-cu-khai-thac.png` |
| Súng lưới | `phac-thao-ai/03-sung-luoi.png` |
| Dùi xung | `phac-thao-ai/04-dui-xung.png` |
| Lồng mẫu | `phac-thao-ai/05-long-mau.png` |
| Bộ kích nguồn | `phac-thao-ai/06-bo-kich-nguon.png` |
| Súng gây mê | `phac-thao-ai/07-sung-gay-me.png` |
| Máy quét xung | `phac-thao-ai/08-may-quet-xung.png` |
| Máy cắt thân tàu | `phac-thao-ai/09-may-cat-than-tau.png` |
| Vật tiêu hao | `phac-thao-ai/10-vat-tieu-hao.png` |

Bản hiện tại đã giảm khoảng một phần ba chi tiết (2026-12-01). Bản trước lưu ở `phac-thao-ai/v1/`. Bản có khung mô tả bên phải ở `phac-thao-ai/co-mo-ta/`, ghép bằng `phac-thao-ai/ghep-mo-ta.mjs`.

Ảnh AI hay lệch ở các chỗ sau, artist cần soát: chi tiết dày hơn mức 1 họa tiết, màu phát sáng bị kéo sang cam, góc nhìn không đúng isometric, các tờ khác nhau về nét vì sinh riêng từng tờ.
