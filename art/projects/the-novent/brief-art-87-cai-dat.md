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

# Bản 3, 2026-12-25 (phần này thắng phần trên)

Người dùng, xem `cai-dat-v2.png`: "background đang trông kỳ quặc quá, làm 1 bối cảnh mới đi, góc isometric ấy. phần nào trong khoang cũng được thêm nhiều chi tiết lên. cái khung làm cho nó thành các nét như brush phấn dc không kiểu nó bụi bụi ấy."

## Khung nét phấn (làm ngay, bằng code)
- Viền khung là nét cọ phấn: dày mỏng không đều 4 tới 9 px, mép sần, đứt hạt, hai đầu nét tõe và vượt góc một chút như vạch tay, bụi phấn rơi lấm tấm quanh nét. Bỏ đinh tán tròn và đường chỉ khâu.
- Gạch chân thẻ đang chọn và vệt nền của dòng đang chọn cũng là vệt phấn quệt ngang, vệt nền mỏng để chữ vẫn rõ. Mũi tên và tam giác là nét phấn đặc.
- Lòng khung như mặt bảng đã lau: xanh đêm khoảng 85%, có vệt phấn mờ, mép tan bụi thay vì cắt thẳng.
- **Chữ giữ Montserrat sạch**, không làm sần, tương phản vẫn từ 4,5. Tiêu đề CÀI ĐẶT được sần rất nhẹ.
- Hạt phấn sinh bằng nhiễu có hạt giống cố định, dựng lại ra y hệt.

## Nền mới (sau 09:27, một lượt sinh, một lượt bù)
Khoang liên lạc của Ember (KH06), isometric 45 độ, phủ kín khung, hai hình mẫu ở `C/16-concept-art-v2/boi-canh-moi/ref/`: góc nhìn, tỉ lệ theo `goc-nhin-game.webp`, nét và màu theo `style.webp`. Chọn khoang này vì đầy núm, cần gạt, màn hình, hợp với việc chỉnh cài đặt.
- **Dày chi tiết:** dãy bàn điều khiển nhiều núm và cần gạt, tường màn hình xanh lam cỡ khác nhau, tủ máy có đèn, chân đế ăng ten chảo, quầy đồ của Shop với hộp và lọ, ống và máng cáp chạy dọc vách, cáp cuộn trên sàn, nắp sàn, vạch sơn, ghế xoay, tai nghe treo, chậu cây lá hồng tím, giấy ghi chú, cốc.
- Khung cài đặt che giữa màn (x 260 tới 1660, y 120 tới 940), nên chi tiết đẹp nhất xếp ở hai bên, dải trên và dải dưới. Giữa phòng là sàn trống.
- Không người, không giao diện, không chữ hay số đọc được.
- Ngoài khung hạ sáng khoảng 35%, vẫn nhìn rõ đồ đạc. Trong khung thấy mờ qua lớp phấn, không đè chữ.

## Ra
Ngay: `cai-dat-v3-khung-phan.png`, nền tạm là phần Khoang liên lạc cắt từ `C/16-concept-art-v2/tram/05-cat-mai-da-sua.png` phóng to, làm mờ. Sau: `nen-lien-lac-iso.png`, `cai-dat-v3.png`, `cai-dat-cac-the-v3.png`.

## Góp ý sau khi xem khung phấn, 2026-12-25
Người dùng: "ok đó. nhưng backgroung đằng sau t cần thu nhỏ không gian hơn để nhìn không gian nó rộng hơn ấy và nhiều chi tiết hơn". **Khung nét phấn chốt.** Nền kéo camera ra xa: thấy trọn Khoang liên lạc và hai khoang kề bên, người chỉ cao khoảng 1/20 khung, ít nhất 60 món đồ nhỏ đọc được. Nền không làm mờ như bản tạm.
