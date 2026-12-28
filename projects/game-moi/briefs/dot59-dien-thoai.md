# Đợt 59: bản web chơi được trên điện thoại (GD-151)

Người giao: GDM, 2026-12-29. Slug: game-moi. Nhánh: main.

Lời Lead 2026-12-29: "Triển khai làm trên mobile". Thay lời 2026-12-26 "cứ làm PC trước".

GDM hiểu là: **bản web hiện tại mở bằng trình duyệt điện thoại là chơi được bằng tay, cùng một link, cùng một mã nguồn.** Không phải app trên cửa hàng, không phải Unity mobile. Luật chơi, số và nội dung giữ như PC. Bản PC vẫn là bản chính, không được xấu đi hay chậm đi vì việc này.

## Đích

- Điện thoại cầm ngang. Cầm dọc thì hiện lời nhắc xoay máy.
- Người mới chơi hết chương 1 chỉ bằng hai ngón cái, không cần bàn phím.
- Máy đích (PROPOSED): Android tầm trung 6 GB RAM, trình duyệt Chrome, và iPhone từ đời 12, Safari. Trung bình từ 30 hình mỗi giây, không tự tải lại trang vì hết bộ nhớ trong 30 phút.
- Tự nhận ra màn chạm. Cắm tay cầm hay bàn phím thì nút trên màn ẩn đi.

## Điều khiển (khởi điểm, gd-ux chốt)

| Việc | Trên màn chạm |
|---|---|
| Bay, đi | Cần trái nổi, hiện ở chỗ ngón cái đặt xuống |
| Ngắm và bắn | Cần phải: kéo là ngắm, kéo quá nửa là bắn, thả là dừng. Có hút nhẹ về mục tiêu gần hướng ngắm |
| Giữ luồng Tether để bắt | Giữ cần phải. Độ hút mạnh hơn khi đang giữ luồng, để ngón tay run không mất con vật |
| Dash, Phanh | Hai nút cạnh ngón phải |
| Tương tác, khoan, mở hòm | Một nút theo ngữ cảnh, chỉ hiện khi có việc để làm, ghi tên việc |
| Đổi món | Bấm thẳng vào ô Toolbelt |
| Bình Oxy, bản đồ, Sổ tay, tạm dừng | Nút nhỏ ở mép trên |
| Màn Kho, Xưởng, Shop, Cảng | Bấm và vuốt trực tiếp, không cần con trỏ |

Mọi vùng bấm tối thiểu 48 x 48 px theo màn điện thoại, tránh tai thỏ và vạch dưới. Không nút nào che nhân vật, thanh Oxy hay cảnh báo.

## Giao diện

Chữ phổ biến 26 px trên khung 1920, lên máy 844 x 390 chỉ còn khoảng 11 px. Cần một bố cục riêng cho màn thấp: chữ thân tối thiểu 14 px thật, ẩn bớt chữ hướng dẫn, thẻ dài thì cuộn. Không thu nhỏ nguyên bố cục PC.

## Hiệu năng và tải

- Bản 130 giữ 395 MB hình và khoảng 1.109 MB ở card. Đích cho điện thoại (PROPOSED): hình dưới 180 MB, card dưới 400 MB, bằng bộ hình nửa cỡ, vẽ ở độ phân giải thấp hơn, chỉ nạp vùng quanh người, bớt lớp sâu và bụi.
- Vào chơi được sau dưới 10 MB tải đầu tiên.
- Chuyển sang app khác rồi quay lại: game tạm dừng, không mất chuyến đang chơi. Đây là bản lưu tạm trên máy, không đổi luật mất đồ khi chủ động thoát. Thấy phải đổi luật LOCKED thì dừng và báo GDM.
- Tiếng phải chạy sau cú chạm đầu tiên trên iPhone.

## Các bước

| Bước | Ai | Ra gì |
|---|---|---|
| 1a | gd-ux | `ux/dien-thoai.md`: khung HUD, vị trí nút theo mm và px, luật cần ảo và hút mục tiêu, bố cục các màn Kho, Xưởng, Shop, Cảng, Bản đồ, thoại. Kèm một trang wireframe HTML mở được trên điện thoại |
| 1b | Dev | Đo bản 131 ở khung 844 x 390 và 915 x 412 giả lập máy yếu: bộ nhớ, nhịp khung, chỗ vỡ giao diện. Dựng cần trái, cần phải, Dash trong `src/core/input.mjs`, để chung một cửa vào với chuột phím |
| 2 | Dev | Một chuyến bay trọn vẹn bằng tay: ra ngoài, đào, bắt Driftmoth, về |
| 3 | Dev | Đủ màn trong trạm và phiên bán ở Cảng |
| 4 | Dev | Boss, bộ hình nhẹ, lưu khi chuyển app, dọn lỗi |
| 5 | gd-qa | Bấm hết chương bằng thao tác chạm giả lập, chụp mọi màn ở hai cỡ |

Từ bước 2, mỗi bước xong thì vào bản cập nhật gần nhất trên link chơi. Bản PC phải qua đủ cổng như thường.

Chúng ta không có điện thoại thật để thử, chỉ giả lập được. Cảm giác tay, nhiệt máy và Safari thật phải nhờ Lead mở link trên máy của Lead, ghi rõ điều này trong báo cáo.

## Thứ tự và máy

GD-147 và bản 131 vẫn đi trước. Sau đó một Dev riêng làm GD-151 song song với bản 132. Vì RAM chỉ chịu hai phiên nặng, bản 133 và 134 (xương, diễn hoạt) sẽ chậm lại. GD-150 bước 1 vẫn làm xen khi trống chỗ.
