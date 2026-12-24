# gd-qa: chơi tay bản Demo web, lượt chơi mới tới hết chương 1 (2026-12-24)

## Kết luận: ĐẠT về lỗi chặn chơi

Chơi được từ thế giới mới tới màn "Hết chương 1" (7 ngày, 14 chuyến, 3 lần thất bại, 1 phiên giao thương), không gặp lỗi chặn chơi. Các tiêu chí khác của `demo-web.md` (tải dưới 10 giây, 60 fps, người mới tự xong chuyến đầu) **chưa đo**.

## Bản đã thử

Server đang được Tech Lead sửa cùng lúc, trang tải lại vài lần. Đoạn đầu tới xong đơn hướng dẫn: `57740b5` tới `b3a9920` kèm thay đổi chưa commit. Đoạn gom vật liệu tới hết chương: `16cfbac` tới `49ce4ad` kèm thay đổi chưa commit. Mở bằng `http://127.0.0.1:8797/greybox-web/`.

## Cách chơi và chỗ đã tua

| Việc | Cách làm |
|---|---|
| Điều khiển | Script trong trang phát sự kiện phím và chuột thật, tự tìm đường. Nút menu bấm bằng `click()` trên DOM |
| Gom vật liệu | Một đoạn chạy tốc độ 3x |
| Tua tiền và vật liệu | Sửa thẳng kho: Mảnh vỏ Cradle thành 45, Quặng sắt thành 24, Băng nước đục thành 4, Tally 35 thành 2150 rồi 3200. Từ đó chế tấm và thỏi, nâng Bình Oxy, mua Van tiết lưu, 2 Bình Oxy nhỏ |
| Scrapmaw | Hạ thật, ở lượt có 2 Bình Oxy nhỏ. Lượt trước còn 18/75 HP thì hết Oxy, một lượt nữa hỏng do script của tôi |

## Đoạn đã qua

Thế giới mới, cảnh tỉnh dậy, chuyến đầu (nhặt, container, khoan, về qua hành lang), ngủ, sửa Khoang neo, Cinder, cứu Ingrid, Xưởng, chế đồ, cửa D1, cứu Linh, liên lạc và cảng, đơn hướng dẫn, chết vì hết Oxy (giữ 1 đơn vị), nâng cấp, mua van, hạ Scrapmaw, nhặt lõi, về bằng Recall Beacon, lắp động cơ, thoại Bram, màn Hết chương 1, Chơi tiếp. Tải lại trang giữa chuyến và sau kết chương đều giữ bản lưu.

## Lỗi

Ảnh ở `C:\Users\AHy\AppData\Local\Temp\claude\s\860399564191\scratchpad\qa-demo\` (thư mục tạm).

### Khó chịu

| # | Lỗi | Tái hiện | Ảnh |
|---|---|---|---|
| K1 | Bảng phím ở màn mở đầu ghi "E: Nhặt, mở, về trạm", nhưng Recall Beacon phải giữ F. Bảng cũng thiếu G (bình Oxy) | Mở trang, đọc bảng phím, rồi tới Beacon trong Cinder | man-mo-dau.jpg |
| K2 | Buổi tối trước đơn hướng dẫn, mục tiêu không bảo đi ngủ. Cửa khí chỉ có "Đi đêm" bị khóa | Về trạm sau pha Chiều khi chưa có cảng | (không ảnh) |
| K3 | Thoại kết chương hiện trên nền Station Cinder của chuyến vừa xong (thấy xác Scrapmaw, minimap), trong khi đang ở trạm | Hạ Scrapmaw, về bằng Beacon, lắp động cơ | thoai-ket-chuong-tren-canh-cinder.jpg |
| K4 | Chữ "vỏ cứng, không tác dụng" đè lên gợi ý "Shift để né" | Đánh Scrapmaw pha 2, bắn khi lõi đóng | chu-de-len-goi-y-shift.jpg |
| K5 | Nhân vật bị buồng ngủ đang kéo che kín | Móc buồng của Ingrid rồi bay | nhan-vat-bi-pod-che.jpg |
| K6 | Mũi tên chỉ hướng màu vàng đè lên chữ "E Thả buồng" | Kéo buồng về điểm thả | mui-ten-de-chu.jpg |

### Nhỏ

| # | Lỗi | Ghi chú |
|---|---|---|
| N1 | Lộ mã "B1" cho người chơi ("kéo về B1", "Buồng đã đưa về B1: 0/2"), trên cảnh không có nhãn B1 | `src/game/index.mjs:553`, `src/tools/logic.mjs:258`. vao-cinder-B1.jpg |
| N2 | Ô "Buồng đã đưa về B1: 2/2" còn mãi sau khi đã cứu đủ, kể cả khi đánh trùm | Mọi chuyến Cinder sau C1.6 |
| N3 | Chữ nội bộ "Số thử, còn có thể đổi", "Chuyến đêm (số thử)" | `src/ui/man/buoi-toi.mjs:16`, `src/tools/tram.mjs:127` |
| N4 | Nhãn vật rơi và tên quái rất nhỏ | nhan-do-roi-nho.jpg |
| N5 | "Đủ nếu tinh chế" đi kèm dấu X đỏ | du-neu-tinh-che-dau-x.jpg |
| N6 | Gợi ý "Đủ vật liệu thì xác nhận sửa" hiện cả khi chưa đủ | `tut.t12` |
| N7 | Dụng cụ vừa chế không tự đeo vào ô trống | Người mới dễ ra ngoài thiếu đồ |
| N8 | Đã nhặt lõi Scrapmaw, mục tiêu vẫn ghi "còn thiếu: lõi" tới khi về trạm | Đếm theo kho, không đếm Cargo |
| N9 | Cảng còn khối greybox, chữ và icon đơn hàng đè lên tàu | Thấy ở bản đầu (`b3a9920`), chưa xem lại bản sau. cang-khoi-hop.jpg, order-de-len-tau.jpg |

Không gặp: kẹt vật chặn vô hình, đi xuyên tường, hình lệch va chạm (kiểm lớp phủ va chạm ở một xác tàu lớn). Ảnh vỡ và lỗi `ERR_CONNECTION_REFUSED` trong console chỉ xảy ra lúc server tắt (hai lần), không phải lỗi game.

## Ba điều làm người mới bối rối nhất

1. Buổi tối không biết phải làm gì: mục tiêu nói việc dài hạn, không nói "đi ngủ", và Buồng ngủ đông không có nhãn (K2).
2. Về trạm bằng phím nào: E ở hành lang, F ở Beacon, bảng phím chỉ ghi E (K1).
3. Đang bay không biết còn thiếu bao nhiêu và "B1" là chỗ nào: mục tiêu trong chuyến chỉ kể tên món, số đếm chỉ thấy ở trạm (N1).

## Chưa thử

- fps và thời gian tải: khung trình duyệt bị ẩn nên số không có giá trị. Cần đo trên G15 có người nhìn.
- Người mới thật: tôi đã đọc tài liệu và mã, nên mức khó và chỗ bí ở trên là suy đoán, cần playtest.
- Độ khó Scrapmaw: script bắn kém hơn người, không dùng kết quả này để cân số.
- Phiên giao thương thường (chỉ chơi đơn hướng dẫn), đi đêm, Driftlife, nâng cấp ngoài Bình Oxy, Stasis Gun, Plasma Rifle, khu sau D3.
- Âm thanh.

## Việc đã đụng ngoài game

- Bản lưu ở origin `127.0.0.1:8797` bị ghi đè bằng lượt thử. Bản cũ sao ở `localStorage` khóa `novent.choi.qa-bak`.
- Server tắt giữa chừng, tôi bật lại bằng preview "greybox". Lệnh này tự mở một tab `localhost:8797`: tôi đóng ngay ở màn mở đầu, không bấm gì. Server đó tôi đã tắt khi chơi xong, phiên nào cần thì bật lại.
- Không sửa code.
