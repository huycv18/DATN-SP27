# Đợt 32: bố cục lại Home và Cài đặt (GD-115)

GDM viết 2026-12-25. Lead: "Cần sửa lại hệ thống bố cục UI ở Home, Setting". Lead đã duyệt mẫu: "Dựng theo mẫu".
Mẫu: `ban-giao/ui-concept/mau-home.jpg`, `mau-cai-dat.jpg`. Mẫu ghép nhanh, chỉ lấy bố cục. Khung, nút, màu dùng bộ UI đang có.

## Đang hỏng chỗ nào

| Màn | Vấn đề |
|---|---|
| Home | Bảng 8 dòng phím to hơn cả menu, chiếm góc dưới trái và đọc như tờ hướng dẫn |
| | Logo, câu giới thiệu, lần lưu, nút, bảng phím là năm khối rời, khoảng trống giữa nút và bảng phím không có nhịp |
| | Lần lưu là dòng chữ lơ lửng, không gắn với nút Chơi tiếp |
| | Mọi nút cùng cỡ, không có Thoát |
| Cài đặt | Hộp nhỏ giữa màn, bốn dòng không nhóm, thêm mục là phải làm lại |
| | Mọi thứ đều là hai mũi tên, kể cả bật tắt |
| | Không giải thích mục đó làm gì, không xem trước |
| | Chọn nhân vật nằm trong Cài đặt |
| | Mở từ Home thì nền lộ cảnh bay phía sau, không phải tranh Home |

## Hệ thống chung cho hai màn

- Lề trái phải 120 px. Lề này dùng cho mọi màn toàn màn hình không phải HUD.
- **Thanh đáy** cao 84 px: phím thao tác bên trái, Esc hoặc phiên bản bên phải. Mọi màn cùng một chỗ, người chơi không phải tìm.
- Mục đang chọn: vạch cam bên trái, nền cam nhạt. Không chỉ dựa vào màu.
- Dùng được trọn bằng bàn phím, chuột, tay cầm.

## Home (1920 x 1080)

| Phần | x | y |
|---|---|---|
| Cột trái, canh giữa theo chiều dọc | 120-720 | 180-900 |
| Logo rộng 600 | 120-720 | 205-272 |
| Thẻ Chơi tiếp: ảnh trạm, ngày, buổi, chương | 120-720 | 340-488 |
| Mục chữ, mỗi mục cao 70 | 120-720 | 516 trở xuống |
| Tranh nền | Toàn màn, tối dần về bên trái | |

1. Thứ tự: Chơi tiếp, Thế giới mới, Cách chơi, Cài đặt, Thoát. Bản web ẩn Thoát.
2. Chưa có bản lưu: thẻ cam là "Bắt đầu", kèm câu "Trạm hỏng rồi. Ra ngoài nhặt đồ về sửa.". Bản lưu hỏng: thẻ báo lỗi, focus ở Thế giới mới.
3. Chuyến đang dở: thẻ có dòng cảnh báo mất đồ của chuyến.
4. Bảng phím dời vào **Cách chơi**, cùng nội dung với thẻ Điều khiển trong Cài đặt.
5. Chọn Việt hay Niamh dời sang bước Thế giới mới.
6. Chơi cùng bạn thêm vào sau Thế giới mới khi co-op chạy được, không phải xếp lại.

## Cài đặt (toàn màn hình)

| Phần | x | y |
|---|---|---|
| Tên màn | 120 | 56-120 |
| Cột nhóm | 120-450 | 176-936 |
| Danh sách, khung trắng ngà | 490-1340 | 176-936 |
| Giải thích và xem trước, khung navy | 1376-1800 | 176-936 |

1. Bốn nhóm ở demo: **Hiển thị** (toàn màn hình, độ sáng, cỡ giao diện, hiện số khung hình), **Điều khiển** (bảng phím, chỉ xem), **Trò chơi** (gợi ý cho người mới), **Trợ năng** (giảm chuyển động). Bản Unity thêm nhóm **Âm thanh** và Đổi phím. Nhóm chưa có mục chạy được thì không hiện.
2. Kiểu điều khiển theo loại: bật tắt dùng công tắc kèm chữ Bật hoặc Tắt, khoảng giá trị dùng thanh kéo kèm số, lựa chọn ít dùng dãy ô.
3. Đổi là thấy ngay và tự lưu. R trả mục đang chọn về mặc định.
4. Cột phải đổi theo mục đang chọn: tên, hình xem trước nếu có, một hai câu, giá trị mặc định.
5. Nền: mở từ Home thì là tranh Home, mở từ Tạm dừng thì là cảnh đang chơi, đều phủ tối 80%.
6. Độ sáng là mục mới (PROPOSED), vì khu Xa sắp tối gần đen. Chỉ đổi độ sáng cảnh, không đổi giao diện.

## Ai làm

1. gd-ux: sửa U2.16, U2.17 của `ux-tung-man.md`, thêm màn Cách chơi, chữ mới vào `strings.tsv`, `ux-ui.md`.
2. Tech Lead: dựng vào Demo, sau phần màu và bụi theo khoảng cách.
3. FigCraft: `ui-concept-v2.figcraft` đang mở cho Lead sửa tay. Hỏi Lead trước khi ghi, nếu Lead đang sửa thì thêm khung mới ở file riêng.

## Đạt khi

Người mới mở game bấm vào chơi trong 3 giây. Tìm ra và đổi cỡ chữ trong 10 giây. Mọi mục dùng được không cần chuột. Cỡ giao diện 125% không tràn khung.

## Bản 2 (Lead 2026-12-25): "Làm UI nó được đẹp hơn, Màn Setting thêm chi tiết hơn. Màn Home đưa bố cục vào chính giữa"

Mẫu: `ban-giao/ui-concept/mau-home-v2.jpg`, `mau-cai-dat-v2.jpg`. **Lead duyệt: "Dựng theo mẫu" (2026-12-25).** Thay bố cục Home và phần trang trí Cài đặt ở trên, luật thao tác giữ nguyên.

**Home cân giữa:** logo rộng 820 ở y 58, trạm Ember giữa màn, thẻ Chơi tiếp cam 560 x 128 ở y 622, dưới là Thế giới mới, rồi Cách chơi và Cài đặt cạnh nhau. Việt bên trái, Niamh bên phải, quay vào giữa, ghép từ hình đã chốt. Nền mới: `art/C/18-ui/nen-home/nen-home.png` (ảnh AI, concept).

**Cài đặt:** thẻ nhóm có icon và dòng phụ, mỗi mục có icon và một dòng giải thích ngắn, khung phải có hình so sánh trước sau, đang đặt, mặc định, khoảng chỉnh, mức tốn máy.

| Nhóm | Mục (mục mới in đậm) |
|---|---|
| Hiển thị | **Mức nhanh** (Nhẹ máy, Cân bằng, Đẹp nhất), Toàn màn hình, Độ sáng, **Khung nhìn** (Gần 5,0, Vừa 5,7, Xa 6,5), **Bụi không gian** (Ít, Vừa, Dày), **Đèn và quầng sáng**, Cỡ giao diện, Hiện số khung hình |
| Điều khiển | Bảng phím, **Giữ hay bấm** cho thao tác giữ phím |
| Trò chơi | Gợi ý, **Hiện tên vật nhặt**, **Tự tạm dừng khi rời cửa sổ** |
| Trợ năng | Giảm chuyển động, **Giảm nhấp nháy**, **Viền vật nhặt đậm** |

Chỉ hiện mục đã chạy được. Mục nào chưa làm kịp thì ẩn, không để mục giả. Mọi giá trị là PROPOSED.
