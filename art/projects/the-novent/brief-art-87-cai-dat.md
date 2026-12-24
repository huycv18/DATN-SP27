# Brief ART-87 - Màn Cài đặt (UI-51)

Người giao: phiên quản lý phòng Artist, 2026-12-25. Người làm: phiên `viet-niamh-cs`, chỉ bằng code, không sinh ảnh.
Lời người dùng, kèm hình bố cục: "dựa theo cái bố cục này làm cho t UIUX về setting nhưng là bằng tiếng việt tất nhé".

## Lấy từ hình (`C/08-ui-art/cai-dat/ref/bo-cuc.png`)
Khung viền mảnh lớn giữa màn, tiêu đề nằm cắt ngang cạnh trên, hàng năm thẻ mục, mỗi dòng có tên bên trái và giá trị kẹp giữa hai mũi tên bên phải, nút quay lại ở góc dưới trái trong khung. Thẻ và dòng đang chọn sáng hẳn, còn lại mờ. Không lấy hình bàn tay, font và nền của họ. Hình `C/08-ui-art/setting/` là mẫu cũ, thôi dùng.

## Nội dung, tiếng Việt toàn bộ
Tiêu đề **CÀI ĐẶT**. Cột "Nguồn": GDD là chuỗi có sẵn ở `ux-ui.md`, Mới là tên phòng Art đặt, chờ người giữ giao diện xem.

| Thẻ | Dòng và giá trị mẫu | Nguồn |
|---|---|---|
| **Giao diện** | Cỡ chữ: Vừa. Cỡ giao diện: 100%. Giảm chuyển động: Tắt. Giảm nhấp nháy và rung: Tắt. Ngôn ngữ: Tiếng Việt | GDD, trừ Ngôn ngữ |
| **Điều khiển** | Đổi phím (mở màn riêng, có dấu mũi tên phải thay cho hai mũi tên). Hỗ trợ ngắm: Nhẹ. Rung tay cầm: Bật. Giữ thành bật: Tắt | GDD |
| **Âm thanh** | Âm lượng tổng: 80. Nhạc: 70. Hiệu ứng: 80. Cảnh báo: 100. Chú thích âm: Bật | GDD. Bốn dòng đầu có thêm vạch mức dưới số |
| **Hình ảnh** | Độ phân giải: 1920 x 1080. Chế độ cửa sổ: Toàn màn hình. Đồng bộ dọc: Bật. Khử răng cưa: Cao. Giới hạn khung hình: 60 | Mới, theo hình mẫu |
| **Lối chơi** | Gợi ý hướng dẫn: Bật | GDD |

Đáy khung: trái **Quay lại**, phải **Mặc định**. Dưới khung là gợi ý phím: Q và E đổi thẻ, lên xuống chọn dòng, trái phải đổi giá trị, Esc quay lại. Phím dùng kiểu thẻ phím của menu.
Thẻ Lối chơi chỉ có một dòng: để trống phần còn lại, không bịa thêm mục.

## Hình thức
- Cùng bộ với `menu-chinh/`: Montserrat, ngà, đang chọn vàng cam của logo kèm tam giác, nền là khoang của menu làm tối 75%. Khung ngà 2 px, góc có đinh tán nhỏ và đường chỉ khâu như khung HUD để ra chất đồ cứu hộ.
- Dòng đang chọn sáng cả tên, giá trị và hai mũi tên. Giá trị ở đầu hoặc cuối dải thì mũi tên bên đó mờ. Trạng thái không chỉ dựa vào màu.
- Chữ nhỏ nhất 20 px, chữ mờ vẫn đạt tương phản 4,5. Khung lề tối thiểu 3%.

## Ra `C/08-ui-art/cai-dat/`
`cai-dat-v1.png` (thẻ Hình ảnh như hình mẫu, dòng Độ phân giải đang chọn, 1920 x 1080), `cai-dat-cac-the.png` (đủ năm thẻ trên một tờ), `dung.py`, `ghi-chu.md`. Soi thêm ở 1280 x 720. Không commit.
