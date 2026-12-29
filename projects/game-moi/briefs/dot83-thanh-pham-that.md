# Đợt 83: hàng bán là thành phẩm trộn từ nhiều nguyên liệu (GD-183)

## CẬP NHẬT 2026-12-29, thay phần "Ví dụ hướng nghĩ" và "Ai làm" ở dưới

Lead xem bảng mười món đầu: "tôi nghĩ là cần đi sâu vào thiết kế, bỏ mấy cái đồ khá là xàm như chảo sắt, chông gió,... đi. Thử cái đồ gì mà ngta sẽ ghé vào trạm để mua về tàu mình nó hợp lý ấy. Làm xong Doc rồi triển khai vẽ sau".

Lỗi của lượt đầu: đi từ nguyên liệu ra đồ vật. Lượt này đi từ khách: tàu nào ghé, đang thiếu gì, thiếu thì chuyện gì xảy ra, rồi mới tới món và công thức.

**Phép thử bến đỗ, mọi món phải qua cả ba câu:**
1. Thuyền trưởng còn ba ngày nữa mới tới cảng kế. Họ có chịu tốn thời gian ghé và trả tiền cho món này không?
2. Vì sao mua ở Ember chứ không tự làm hay mua chỗ khác? Câu trả lời phải dính tới bãi vỡ Cradle hoặc Driftlife.
3. Tàu dùng nó ngay trong chuyến này, thấy được bằng mắt.

**Nhóm nhu cầu để xuất phát (GDM gợi ý, vai được đổi):**

| Nhu cầu của tàu | Thiếu thì sao | Món thử | Nguyên liệu thử |
|---|---|---|---|
| Đẩy tàu | Trôi giữa bãi | Bình đẩy | Băng, vỏ bình từ mảnh vỏ |
| Điện | Tắt máy, tắt sưởi | Pin khởi động | Arc Eel, bo mạch |
| Khí thở | Ngạt | Lõi lọc khí | Driftmoth (cánh lọc bụi), quặng sắt |
| Nước | Khát, máy nóng | Nước làm mát | Băng, quặng |
| Vỏ tàu | Rò khí | Bộ vá vỏ | Mảnh vỏ, cáp |
| Neo, kéo | Không cập được, không kéo được xác tàu | Cáp kéo tàu | Dây cáp, quặng |
| Che chắn | Cháy vỏ, nhiễm xạ | Tấm chắn nhiệt | Da Skitter Ray, mảnh vỏ |
| Dẫn đường | Lạc trong bãi vỡ | Đèn hiệu | Driftmoth phát sáng, bo mạch |
| Y tế | Người bị thương không trụ nổi | Thuốc tê | Nọc Sting Krill, nước tinh khiết |
| Lương thực | Đói | Khẩu phần | Skitter Ray, băng |
| Hàng hiếm cho khách giàu | Không thiếu, nhưng chỉ Ember có | Di vật Cradle | Đồ Trái Đất |

**Tài liệu phải có:**
1. Ai ghé: mỗi loại tàu đang có trong GDD, họ làm nghề gì, vì sao qua đây, hay thiếu gì, ghé lúc nào.
2. Bảng món cuối, 8 tới 10 món, mỗi món kèm ba câu trả lời của phép thử bến đỗ.
3. Mỗi loại tàu gọi món nào nhiều, món nào không bao giờ gọi. Nhìn tàu là đoán được đơn, đó là kỹ năng người chơi học được.
4. Công thức, thời gian chế, mở khi nào. Mỗi loài Driftlife có vai trò riêng, vì sao bộ phận đó của nó làm được việc này.
5. Người chơi quyết định gì trước phiên và trong phiên mà hôm nay chưa có.
6. Kinh tế: gd-economy đo sau khi Lead duyệt ý, giá nâng cấp giữ nguyên.
7. Món đã loại và vì sao.

**Người viết:** gd-quan chủ trì, vì món đi từ khách. gd-items góp công thức. gd-story góp lý do từng loại tàu qua đây. Một file: `ban-giao/hang-ban/thiet-ke-hang-ban.md`, viết để Lead đọc một lượt là hiểu, tối đa ba trang.

**Khung ba vai của trạm.** Lead: "Chúng ta vừa sửa chữa, cứu hộ và bán hàng ở trạm".

| Vai | Tàu tới với | Trạm làm gì | Đã có trong GDD | Còn phải nghĩ |
|---|---|---|---|---|
| Bán | Còn chạy tốt, sắp hết thứ gì đó | Giao đúng món | Toàn bộ giờ bán | Món từ nhu cầu thật |
| Sửa | Hỏng thấy được bằng mắt | Giao đúng phụ tùng, rồi làm dịch vụ | Recharging, Hull Repair, Diagnostics (LOCKED D-TRADE-15, 16, D-C1-04) | Nối món với dịch vụ: Bộ vá vỏ đi với Hull Repair, Pin khởi động đi với Recharging |
| Cứu | Không tự tới được, đang trôi ngoài bãi | Ban ngày tìm thấy, kéo về hoặc mang đồ tới chữa | Kéo buồng ngủ đông, hành lang thu hồi | Một tàu cứu được ban ngày thì tối thành khách, trả hậu hoặc thành khách quen |

Vai Cứu nối ban ngày với ban đêm, là chỗ game hiện còn thiếu. Nhưng nó là nội dung mới, có thể vượt MVP: tài liệu phải tách rõ phần làm được ngay bằng cơ chế đang có và phần để sau, kèm ước lượng công.

**Khách đặc biệt.** Lead: "Trong Dave họ có khách hàng VIP khách đó tới vì những món hàng đặc biệt và khó chế tạo". Rồi Lead chỉnh: "Không bạn phải đào vào nhu cầu của Khách hàng VIP là gì? họ đâu cần sửa một cái gì hỏng đúng ko".

Khách thường tới vì **thiếu** thứ để đi tiếp. Khách đặc biệt tới vì **muốn** một thứ, và lý do nằm ở đời họ, không nằm ở con tàu. Tàu của họ chạy tốt. Đào từng người theo bốn tầng:

1. Họ nói họ muốn gì.
2. Thật ra họ cần gì. Hai câu này nên lệch nhau.
3. Vì sao chỉ Ember làm được: dính tới Cradle, Driftlife, hay việc trạm có người Trái Đất.
4. Nhận món xong thì họ đổi thế nào, người chơi thấy gì.

Các loại khao khát để đào, không phải danh sách chốt:

| Khao khát | Người thử | Món thử | Vì sao khó |
|---|---|---|---|
| Tiễn biệt | Bà Oru muốn tiễn chồng, ông mất cùng con tàu còn nằm trong bãi vỡ | Đèn tiễn: Driftmoth 3 sao trong khung làm từ vỏ chính con tàu của ông | Phải tìm đúng xác tàu đó, con vật phải sống và nguyên |
| Sở hữu thứ không ai có | Nhà sưu tầm giàu, nói giọng chê bai | Một món Trái Đất chạy lại được, ví dụ máy hát | Đồ Trái Đất hiếm, cần điện sạch của Arc Eel, và là hàng cấm |
| Hiểu biết | Người nghiên cứu Driftlife, ở một mình quá lâu | Bể sống cho Skitter Ray 3 sao | Bắt không để trầy, giữ sống tới tối |
| Tự hào | Thuyền trưởng đua, muốn phá kỷ lục cuối đời | Lõi đẩy đặt riêng | Ghép hai món khó |
| Nhớ nhà | Người từng làm việc với phái bộ con người | Một mùi, một tiếng, một món ăn của ngày đó | Phải lần theo manh mối trong Cinder |

- Tới như một dịp: tối đó bến khác hẳn, tàu đẹp, có câu mở đầu riêng. Không nằm trong thẻ đơn thường.
- Họ nói ra điều họ muốn rồi hẹn quay lại khi có. Không dự báo tàu, không bảng đơn, không hạn giờ, không phạt.
- Phần thưởng là danh tiếng của trạm và một mẩu chuyện, không phải nhiều Tally hơn.
- Chương 1 một tới hai người. Pim và Vee của gd-story chuyển sang vai Cứu và Sửa, vẫn rất tốt ở đó.

**Chưa vẽ gì cho tới khi Lead duyệt tài liệu.**

## Đề gốc

Slug: `game-moi`. Lead 2026-12-29, xem mười hình hàng mới của GD-180: "Mấy cái này thôi quá nó không giống mặt hàng lắm nhỉ kiểu các nguyên liệu thôi khi mix với nhau ra một cái thành phẩm nào đó, giống trong Dave ấy. Đồng ý là các món có thể chế tạo ra các đồ cơ bản vậy game mình có các đồ thành phẩm khi mix với nhau chưa?"

## Hiện trạng

Chưa có. Mười mã CGO đều là một loại nguyên liệu ra một món (`config/chuong-1/Ingredient.csv`, RCP-601 tới 654). Tên cũng là tên nguyên liệu: Hàng cáp, Hàng băng. Vì vậy vẽ kiểu gì cũng ra nguyên liệu. Luật C2 (D-ST-04, LOCKED) đã cho phép công thức cao dùng nhiều thứ, nên không phải phá luật nào.

## Mục tiêu

Mỗi món bán là một đồ vật làm ra để dùng, nhìn hình là biết nó là gì, và phần lớn cần trộn hai nguyên liệu. Trộn phế liệu với Driftlife để cả hai thứ người chơi mang về đều cần nhau.

## Luật đề xuất

1. 10 tới 12 món cho chương 1. Hai tới ba món cơ bản một nguyên liệu cho ngày đầu, còn lại hai nguyên liệu, tối đa ba. Không chế hai bước.
2. Mỗi con Driftlife vào ít nhất một món trộn. Mỗi vật liệu vào ít nhất hai món, để hết một thứ thì đổi món được.
3. Món là đồ mà dân Oru và khách tàu cần dùng. Tên ngắn, tối đa ba từ, không bắt đầu bằng "Hàng".
4. Giá món trộn cao hơn tổng giá từng nguyên liệu bán riêng 20 tới 40%, để trộn luôn đáng nhưng tốn công chuẩn bị hơn.
5. Số sao của con sống vẫn quyết giá món có nó.
6. Đơn đầu của Tikko vẫn chỉ cần phế liệu.
7. Giữ mã CGO cũ khi còn hợp nghĩa. Menu bốn ô, Fabricator, cách nạp nguyên liệu trước phiên giữ nguyên.
8. Đồ dành cho sửa trạm không bị món bán hút hết: đo.

Ví dụ hướng nghĩ, vai được đổi hết: đèn lồng Driftmoth (Driftmoth và phế liệu), pin Arc Eel (Arc Eel và cáp), nước khoáng lạnh (băng và quặng), miếng vá tàu (phế liệu), hộp nhạc Trái Đất (đồ Trái Đất và cáp).

## Ai làm

| Bước | Vai | Ra gì |
|---|---|---|
| 1 | gd-items | Bảng món: tên, vì sao khách cần, nguyên liệu, hình dáng một câu, thời gian chế, giá tạm |
| 2 | gd-quan | Người chơi có xoay kịp trong phiên không, menu và thẻ đơn đọc được không |
| 3 | gd-economy | Tally mỗi phiên, phút cả chương, có kẹt vật liệu sửa trạm không. Giá nâng cấp giữ nguyên |
| 4 | GDM | Trình Lead bảng món |
| 5 | Art Lead | Vẽ theo bảng món đã duyệt, dùng luật hình của đợt 80 |

## Tiêu chí

- Đọc tên và nhìn hình thì biết là đồ gì, không cần giải thích.
- Tally mỗi phiên của người trung bình lệch không quá 10% so với hiện nay (1.168 tới 1.189).
- Không đổi GDD, config, mã tới khi Lead duyệt bảng món.
