# GD-181: rà bộ câu hướng dẫn (đề xuất của gd-ux, chờ Lead)

Kết luận: ngày 1 còn 5 câu dạy, cộng 3 câu cảnh báo chỉ hiện khi gặp chuyện. Phần còn lại thay bằng dấu hiệu ngay trong cảnh. Không thêm màn, không thêm hộp thoại.

## Ngày 1 sau khi sửa

| # | Mã | Câu mới (điện thoại) | Số từ | Tắt khi |
|---|---|---|---|---|
| 1 | T01 | Đi tới vòng sáng | 4 | tới vòng |
| 2 | T06 | Hết Oxy là thua chuyến | 5 | 8 giây hoặc nhặt món đầu |
| 3 | T08 | Giữ Khoan tới khi vỡ | 5 | vỡ 1 node |
| 4 | T09 | Bay về hành lang sáng | 5 | về tới trạm |
| 5 | T23 | Lấy hàng, giao cho tàu | 5 | giao xong |
| Cảnh báo | T62 | Oxy còn nửa. Tính đường về. | 6 | 8 giây |
| Cảnh báo | T63 | Oxy sắp hết. Về ngay! | 6 | 8 giây hoặc đã về |
| Cảnh báo | T60 | Xa quá bị đẩy vào | 5 | 8 giây |

Máy tính đổi tên nút thành ô phím, vẫn không quá 6 từ.

## Mọi câu của ngày 1

| Mã | Câu đang có | Bỏ thì tự hiểu được không | Kết luận | Dấu hiệu trong cảnh |
|---|---|---|---|---|
| T01 | đi tới điểm sáng | không, câu đầu tiên | giữ, rút | vòng sáng đã có |
| T02 | Mục tiêu ở góc phải | được | bỏ | ô mục tiêu nháy khi đổi |
| T03 | Chọn đồ ở Cửa khí rồi Sẵn sàng | được | thay | nút Sẵn sàng nhấp nháy |
| T04 | bay tới vòng sáng | được, vừa đi trong trạm xong | thay | vòng sáng, cần trái nhấp nháy |
| T06 | Oxy vừa là thời gian, vừa là mạng | không | giữ, rút | |
| T07 | nhặt phế liệu | được, nút ghi Nhặt | thay | nút việc nảy, món sáng viền |
| T11 | mở Cargo | được | thay | ô kg nảy mỗi lần nhặt |
| demo.drill | cầm khoan | được | thay | ô khoan nhấp nháy khi đứng cạnh quặng |
| T08 | khoan tới khi vỡ | không | giữ, rút | |
| T38 | giữ để mở container | được, nút ghi Giữ | thay | vòng giữ đầy dần quanh nút |
| T09 | hành lang thu hồi | không | giữ, rút | dấu hướng đã có |
| T12 | xác nhận sửa | được | thay | nút Sửa sáng, mũi tên ở Khoang neo |
| T21 | Bấm Mở bán | được | thay | nút Mở bán nhấp nháy |
| T22 | Tàu chờ có hạn | đơn đầu không hết giờ | dời sang phiên bán thường đầu tiên | |
| T23, T24 | lấy thành phẩm, giao | chưa chắc | gộp thành 1 | vòng sáng chuyển từ quầy sang dock |
| T31 | Dash tốn Oxy | được | thay | thanh Oxy nháy đoạn vừa mất |
| T61 | Hốc có đèn | được | bỏ | đèn ở miệng hốc đã có |
| T64 | Tikko bán bình Oxy | được, nút ghi tên và giá | bỏ | |
| T65 | Hình của Tikko nằm trong Sổ tay | được | thay | tờ hình bay vào nút Sổ tay |
| demo.run | chạm nút Chạy | được | thay | nút Chạy nhấp nháy |

Câu trong trận boss và T62, T63 giữ nguyên luật. Câu từ ngày 2 trở đi rà tiếp sau khi Lead duyệt cách làm này.

## Vì sao phải sửa neo, bán ở đâu

Tiêu chí của gd-qa hỏi hai điều này, mà bỏ T12 thì không còn câu nào nói. Đề xuất ghi vào ô mục tiêu (không tính là câu hướng dẫn): "Sửa Khoang neo cho tàu ghé". Bán ở đâu thì cảnh tàu vào dock đã nói.

## Ý 3: thứ tự T04 và T07 (vào bản 147)

Nhặt được món đầu là T04 tắt, và đứng cạnh phế liệu thì T07 đứng trên T04. Mã: `greybox-web/src/tools/chi-dan.mjs`, `tut.t04` thêm `|| s.dem.nhat > 0` vào `xong`, chuyển `tut.t07` lên trên `tut.t04` trong `BUOC`.

## Ý 4: con Driftmoth đầu tiên

gd-combat: làm được, không phá luật LOCKED nào. Số và hành vi ở luật 45a của [combat-driftlife.md](../gdd/he-thong/combat-driftlife.md) (PROPOSED, chưa sim, chưa chơi thử): con đó đứng yên, không chạy, chỉ một lần mỗi thế giới. Máu, sát thương, sao giữ như thường.

Con này gặp sau khi sửa neo, tức ngày 2, không tính vào số câu ngày 1. Đi kèm một câu duy nhất, thay cho T13, T19, T39:

| Mã | Câu | Số từ | Dấu trỏ | Tắt khi |
|---|---|---|---|---|
| T13 | Giữ Tether tới đầy vòng | 5 | ghim đúng con đó, từ 7 u | bắt được, con đó chết hoặc hết giờ |

T19 bỏ (vòng đầy dần đã nói). T39 bỏ (vòng rung là dấu hiệu).
