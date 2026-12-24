# Demo web đợt D4: người mới tự chơi được

gd-ux viết 2026-12-24 theo brief của GDM. Mọi thứ trong file là PROPOSED. Không đổi luật, số hay GDD. Nền: `demo-web.md`, `ux-ui.md` 2.9, 2.10, `map.md` 2.14.

## 1. Màn mở đầu (dùng lại UI-01 đang có)

Từ trên xuống, căn trái để không che Station Ember trong hình nền (GDM duyệt 2026-12-24):

| Khối | Nội dung |
|---|---|
| Logo | Hình đang có, rộng tối đa 540 px |
| Câu giới thiệu | "Trạm hỏng rồi. Ra ngoài nhặt đồ về sửa." |
| Nút | Như bản hiện có: "Chơi tiếp" (khi có bản lưu), "Thế giới mới", "Cài đặt" |
| Bảng phím | Hai cột, 6 dòng dưới đây, luôn hiện, không bấm được |
| Chân trang | "Cần bàn phím và chuột." |

| Phím | Việc |
|---|---|
| W A S D | "Bay" |
| Chuột | "Ngắm, giữ chuột trái để dùng đồ" |
| E | "Nhặt, mở, về trạm" |
| Shift, Space | "Lướt nhanh, phanh" |
| Tab, M | "Túi đồ, bản đồ" |
| Esc | "Tạm dừng" |

## 2. Chỉ dẫn hiện thế nào

1. Một thanh chữ ở giữa đáy màn, ngay trên Toolbelt. Mỗi lúc một dòng, tối đa 40 ký tự (`ux-ui.md` 2.10).
2. Không khóa điều khiển, không dừng game. Bước chỉ để đọc tắt sau 8 giây.
3. Làm được rồi thì không hiện nữa. Làm trước khi được nhắc thì coi như đã học.
4. Bước cần thao tác: 20 giây chưa làm thì đích sáng nhấp nháy, chữ giữ nguyên. Không chặn, không nhắc bằng hộp.
5. Đang có cảnh báo Oxy hay báo đòn thì câu cảnh báo chiếm thanh, câu cũ quay lại sau.
6. Đã xem bước nào thì lưu vào bản lưu. Cài đặt "Tắt gợi ý" tắt được, trừ lời nhắc phím cạnh vật.

## 3. Chuyến đầu, từng thao tác

{move}, {interact} là phím đang gán, lấy theo bảng 2.9.

| # | Khi nào hiện | Chữ hiện ra | Tắt khi | Làm sai hoặc bỏ qua |
|---|---|---|---|---|
| 1 | Cảnh tỉnh dậy đang chạy | "Bấm {skip} để bỏ qua cảnh" | Cảnh xong | Xem hết cũng được |
| 2 | Cảnh xong, đang ở trạm | "{move} đi tới điểm sáng" | Tới điểm sáng | Đi chỗ khác thì điểm sáng vẫn còn |
| 3 | Tới điểm sáng | "Mục tiêu ở góc phải, {notebook} Sổ tay" | Sau 8 giây | Không cần mở Sổ tay |
| 4 | Đứng ở Cửa khí lần đầu | "Chọn đồ ở Cửa khí rồi Sẵn sàng" | Rời trạm | Đóng màn thì câu hiện lại khi quay lại |
| 5 | Ra ngoài lần đầu, vòng sáng cách 12 u | "{move} để bay tới vòng sáng" | Chạm vòng | Bay lệch thì mũi tên nhỏ chỉ về vòng |
| 6 | Trượt quá vòng đầu | "Giữ {brake} để dừng gọn" | Dừng trong vòng hai | Trượt qua thì vòng đứng yên chờ. 20 giây thì bỏ bước |
| 7 | Phế liệu đầu tiên trong tầm | "{interact} để nhặt phế liệu" | Nhặt được 1 món | Bay đi thì câu ẩn, lại gần thì hiện |
| 8 | Nhặt đủ 3 món | "{bag} mở Cargo, tính bằng kg" | Mở túi 1 lần | Sau 8 giây thì thôi |
| 9 | Cạnh cục quặng đầu tiên | "Bấm {slot} để cầm khoan" rồi "Giữ {tool} để khoan cho tới khi vỡ" | Vỡ 1 cục | Cầm sai đồ thì hiện câu đầu. Bỏ đi thì lần sau nhắc lại |
| 10 | Cạnh thùng đầu tiên | "Giữ {interact} để mở container" | Mở xong | Thả sớm thì vòng chạy lại từ đầu |
| 11 | Đủ đồ sửa Khoang neo, hoặc Oxy còn nửa | "Bay về hành lang sáng, bấm {interact}" | Về tới trạm | Minimap giữ dấu hành lang tới khi về |

Ô quặng ở bước 9 phải nằm trên đường từ vòng sáng tới chỗ lấy đồ sửa. Số ô cầm khoan lấy theo ô thật trên Toolbelt.

## 4. Lần đầu gặp

| # | Khi nào hiện | Chữ hiện ra | Tắt khi | Làm sai hoặc bỏ qua |
|---|---|---|---|---|
| Khai thác | Xem bước 9, 10 |  |  |  |
| Driftlife | Con đầu tiên trong tầm Tether | "Giữ {tool} để Tether bám con vật" | Bám trúng 1 lần | Bắn hụt thì câu vẫn còn |
| Đang bắt | Vòng bắt đầy lần đầu | "Giữ bám tới khi đầy vòng để bắt" | Bắt được, hoặc con vật chết 1 lần | Thả sớm thì vòng hạ, thử con khác |
| Lệch | Vòng rung lần đầu | "Vòng rung: ngắm theo trước khi thoát" | Kéo lại được hoặc nó thoát | Không phạt |
| Báo đòn | Đòn báo trước đầu tiên | "Thấy báo đòn thì {dash} để né" | Né được 1 đòn | Trúng đòn thì lần báo sau nhắc lại |
| Sau lướt | Lần lướt đầu | "Mỗi lần Dash tốn Oxy" | Sau 8 giây |  |
| Oxy | Ra ngoài được 15 giây | "Oxy vừa là thời gian, vừa là mạng" | Sau 8 giây hoặc nhặt món đầu |  |
| Oxy còn nửa | Oxy 50% lần đầu | "Oxy còn nửa. Tính đường về đi." | Sau 8 giây | Thanh Oxy vẫn đổi màu như cũ |
| Oxy sắp hết | Oxy 25%, lần nào cũng hiện | "Oxy sắp hết. Về ngay!" | Sau 8 giây hoặc đã về |  |
| Rìa map | Bị dòng cuốn đẩy lần đầu | "Xa quá bị dòng cuốn đẩy vào đấy." | Sau 8 giây | Không cần làm gì |
| Miệng ngách | Thấy miệng ngách đang mở lần đầu | "Hốc có đèn là bên trong có đồ." | Vào ngách hoặc sau 8 giây | Bỏ qua được |
| Recall Beacon | Thấy Beacon đầu tiên | "Giữ {recall} ở Beacon để về" | Về được hoặc hủy 1 lần | Thả F thì dừng, không mất gì |
| Về trạm | Lần về đầu, đủ đồ | "Đủ vật liệu thì xác nhận sửa" | Sửa xong | Thiếu đồ thì màn khoang ghi rõ thiếu gì |
| Sửa xong | Sau lần sửa đầu | "{map} mở bản đồ" | Mở bản đồ 1 lần | Sau 8 giây |
| Bán hàng | Mở cảng lần đầu | "Nạp mà không dùng sẽ mất" | Bấm Mở bán | Đóng màn thì lần sau hiện lại |
|  | Tàu đầu vào dock | "Tàu chờ có hạn, xem thanh trên tàu" | Sau 8 giây hoặc lấy hàng |  |
|  | Món đầu làm xong | "{interact} lấy thành phẩm đã xong" | Lấy được | Tàu đơn đầu không bỏ đi |
|  | Đang cầm món đầu | "{interact} giao cho tàu đúng món" | Giao xong | Giao sai dock thì không mất món |
|  | Báo cáo phiên đầu | "Xem phần Mất để biết đã phí gì" | Bấm Tiếp tục |  |

Cinder, Xưởng và Scrapmaw dùng tiếp các bước đã có ở `ux-ui.md` 2.10, không viết thêm.

## 5. Màn thua và màn kết chương

**Thua một chuyến** (dùng UI-35 đang có): giữ nguyên bố cục, thêm một dòng dưới tên màn: "Chọn 1 món giữ, còn lại mất". Bấm "Giữ món này" thì sang màn đã về trạm, thêm dòng "Không sao, chuyến sau đi tiếp.".

**Kết chương** (dùng màn Hết chương 1 đang có): giữ ba dòng số liệu, thay dòng "Greybox dừng ở đây" bằng ba dòng:

1. "Hết bản chơi thử. Cảm ơn bạn đã chơi!"
2. "Bạn bí ở đâu? Thích đoạn nào?"
3. "Kể cho người gửi link này nghe nhé."

Nút giữ như cũ. Không có ô nhập, không gửi gì đi, không thu thông tin cá nhân.

## 6. Danh sách chữ

"đã có" là lấy nguyên văn từ `strings/strings.tsv`. Tên nút và lời nhắc cạnh vật của bản web không liệt kê lại.

| Mã chuỗi | Chữ | Nguồn |
|---|---|---|
| demo.intro | Trạm hỏng rồi. Ra ngoài nhặt đồ về sửa. | mới |
| demo.pc | Cần bàn phím và chuột. | mới |
| demo.key.move | Bay | mới |
| demo.key.mouse | Ngắm, giữ chuột trái để dùng đồ | mới |
| demo.key.interact | Nhặt, mở, về trạm | mới |
| demo.key.dash | Lướt nhanh, phanh | mới |
| demo.key.bag | Túi đồ, bản đồ | mới |
| demo.key.esc | Tạm dừng | mới |
| tut.t30 | Bấm {skip} để bỏ qua cảnh | đã có |
| tut.t01 | {move} đi tới điểm sáng | đã có |
| tut.t02 | Mục tiêu ở góc phải, {notebook} Sổ tay | đã có |
| tut.t03 | Chọn đồ ở Cửa khí rồi Sẵn sàng | đã có |
| tut.t04 | {move} để bay tới vòng sáng | đã có |
| tut.t05 | Giữ {brake} để dừng gọn | đã có |
| tut.t07 | {interact} để nhặt phế liệu | đã có |
| tut.t11 | {bag} mở Cargo, tính bằng kg | đã có |
| demo.drill | Bấm {slot} để cầm khoan | mới |
| tut.t08 | Giữ {tool} để khoan cho tới khi vỡ | đã có |
| tut.t38 | Giữ {interact} để mở container | đã có |
| demo.return | Bay về hành lang sáng, bấm {interact} | mới |
| tut.t13 | Giữ {tool} để Tether bám con vật | đã có |
| tut.t19 | Giữ bám tới khi đầy vòng để bắt | đã có |
| tut.t39 | Vòng rung: ngắm theo trước khi thoát | đã có |
| tut.t14 | Thấy báo đòn thì {dash} để né | đã có |
| tut.t31 | Mỗi lần Dash tốn Oxy | đã có |
| tut.t06 | Oxy vừa là thời gian, vừa là mạng | đã có |
| demo.oxy50 | Oxy còn nửa. Tính đường về đi. | mới |
| demo.oxy25 | Oxy sắp hết. Về ngay! | mới |
| demo.rim | Xa quá bị dòng cuốn đẩy vào đấy. | mới |
| demo.nook | Hốc có đèn là bên trong có đồ. | mới |
| tut.t15 | Giữ {recall} ở Beacon để về | đã có |
| tut.t12 | Đủ vật liệu thì xác nhận sửa | đã có |
| tut.t32 | {map} mở bản đồ | đã có |
| tut.t21 | Nạp mà không dùng sẽ mất | đã có |
| tut.t22 | Tàu chờ có hạn, xem thanh trên tàu | đã có |
| tut.t23 | {interact} lấy thành phẩm đã xong | đã có |
| tut.t24 | {interact} giao cho tàu đúng món | đã có |
| tut.t26 | Xem phần Mất để biết đã phí gì | đã có |
| tut.t53 | Chọn 1 món giữ, còn lại mất | đã có |
| demo.fail | Không sao, chuyến sau đi tiếp. | mới |
| demo.end.thanks | Hết bản chơi thử. Cảm ơn bạn đã chơi! | mới |
| demo.end.ask | Bạn bí ở đâu? Thích đoạn nào? | mới |
| demo.end.how | Kể cho người gửi link này nghe nhé. | mới |

## 7. Kịch bản chơi thử cho gd-qa

Ba người chưa từng thấy game, chơi riêng từng người trên máy có chuột. Người xem chỉ nói "cứ làm theo ý bạn", không chỉ. Người chơi nói ra điều mình đang nghĩ. Không ghi tên, chỉ ghi Người 1, 2, 3.

| Đo | Cách ghi | Đạt |
|---|---|---|
| Mở link tới lúc bay được | Đồng hồ bấm tay, gồm cả cảnh mở đầu | Ghi số, không chấm |
| Nhặt món đầu | Giây tính từ lúc ra ngoài | Dưới 60 giây |
| Khoan vỡ cục đầu | Có hay không, thử mấy lần | Cả 3 làm được |
| Về tới trạm | Có hay không, Oxy còn bao nhiêu | Cả 3 về được, thua rồi về lần hai cũng tính |
| Sửa xong Khoang neo | Phút thứ mấy | Cả 3 làm được, không hỏi |
| Câu chỉ dẫn không ai đọc | Sau buổi hỏi "lúc nãy chữ đáy màn nói gì" | Ghi lại để bỏ hoặc đổi |

Tính là **kẹt** khi có một trong các việc sau, ghi phút, chỗ đứng và câu người chơi nói:

1. 60 giây không tiến gần việc đang ghi ở mục tiêu.
2. Hỏi người xem, hoặc định tắt trang.
3. Bấm sai một phím từ 3 lần liền.
4. Thua chuyến mà không nói được vì sao thua.

Xong buổi hỏi ba câu: Oxy hết thì sao? Muốn về thì làm gì? Việc tiếp theo là gì?

## 8. Chỗ lệch và đề xuất

| Chỗ lệch | Đề xuất |
|---|---|
| Bản web chưa hiện câu tut.* nào | D4 làm thanh chữ ở mục 2, đọc từ `strings.tsv` |
| tut.t09 ghi "hành lang thu hồi", màn bản đồ ghi "Recovery Corridor", người mới không nối được hai tên | Demo dùng demo.return, chỉ vào hành lang sáng trên màn. GDD giữ nguyên tới khi chốt tên |
| `ux-ui.md` 2.10 chưa có bước cho rìa map, miệng ngách, Oxy 50% và 25% | Thử ở Demo, ổn thì thêm vào 2.10 |
| T09 ghi "xác nhận" khi về, bản web chỉ cần bấm E | Giữ như bản web |
| Nút "Thế giới mới" là chữ của co-op, Demo chơi một mình | Giữ. Nếu cả 3 người chơi thử khựng ở đây thì đổi thành "Chơi mới" |
