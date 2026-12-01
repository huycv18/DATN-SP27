# Phác nhanh Driftlife MVP và Scrapmaw theo art style mới

Ngày 2026-11-27. Đây là phác thảo để chốt hình khối và cách đọc, chưa phải concept hoàn chỉnh. Luật style lấy từ `art/art-style-chung.md`, hình theo `../ngon-ngu-hinh.md` và `../brief-tung-loai.md`.

| File | Xem gì |
|---|---|
| `01-dan-hang-ti-le.png` | 5 hình cạnh Noor, đúng tỉ lệ 1080p (1 u = 108 px), hướng chéo xuống, lưới sàn thoi isometric |
| `02-to-den.png` | Bản tô đen để kiểm silhouette |
| `03-tat-phat-quang.png` | Tắt lớp phát quang, chỉ còn base color |
| `04-phong-to.png` | Phóng to 4 loài và Noor để xem nét, khối, chỗ phát quang |
| `05-arc-eel-bao-truoc.png` | Khung giữa pha Báo trước của 2 đòn Arc Eel |
| `ve-phac-thao.mjs` | Script vẽ. Sửa số rồi chạy `node ve-phac-thao.mjs` để sinh lại SVG và PNG |

## Cách vẽ đã áp

| Luật style | Áp thế nào |
|---|---|
| Nét mực ngả sắc vùng | Nét ngoài 3 px màu `#0D0B24` (chàm rất tối), nét chi tiết nhỏ 2 px |
| 3 tông cộng viền sáng | Mỗi khối có viền sáng, sáng, giữa, tối. Mảng tối cắt cứng, không chuyển mềm. Sáng chính từ trên trái |
| Chi tiết nhỏ nhất 4 px | Mắt, chấm, đốm phát quang đều từ 4 px trở lên ở cỡ 1080p |
| Phát quang lớp riêng | Lớp emissive tách khỏi base color, có bloom và vũng sáng hắt xuống sàn. Tắt lớp này vẫn còn màu nền của đốm |
| Mắt kẻ địch sáng | Chỉ Sting Krill và Arc Eel có mắt sáng. Loài hiền mắt tối |
| Điểm đỏ hoặc vàng nhỏ | Chấm đỏ trầm ở ngòi Sting Krill (chờ G4) và ở hàm Arc Eel. Chỉ sáng lên khi báo trước |
| Góc nhìn | Camera (45, 45, 0) orthographic. Vòng tròn trên sàn là ellipse tỉ lệ 0,71 |

## Đọc ra gì

| Loài | Hình gốc | Hiền hay săn mồi đọc bằng |
|---|---|---|
| Driftmoth | Tròn, hai cánh lớn bầu | Không góc nhọn, mắt tối, màu lam lạnh |
| Skitter Ray | Thoi dẹt, đuôi roi dài | Không có vũ khí, đuôi cho cảm giác nhanh |
| Sting Krill | Phẩy nhỏ, đầu góc cạnh, ngòi cong | Mắt cuống sáng, ngòi có chấm đỏ, vỏ tím ấm hơn loài hiền |
| Arc Eel | Đường dài chữ S, vây lưng răng cưa | Mắt sáng, chấm đỏ ở hàm, hai dải điện dọc sườn |
| Scrapmaw | Vòng đốt cuộn quanh lõi, miệng giác hút | Phế liệu đỏ và kem trên lưng, vòng răng, 3 Neo xúc tu ra sàn |

## Chỗ còn mở

| Chỗ | Ghi chú |
|---|---|
| Hướng vẽ | Chỉ vẽ chéo xuống, quay mặt xuống trái. Số hướng chưa chốt (`art-style-chung.md` mục 9) |
| Màu báo đòn | Lao cắn vàng, Phóng điện vòng đỏ theo đề xuất G3, gd-combat chưa chốt |
| Độ dài vệt hướng Lao cắn | Vẽ 2,7 u là giả định, GDD chưa có tầm lao |
| Màu lõi năng lượng Scrapmaw | Trắng xanh là gợi ý, tránh đỏ và hổ phách vì trùng báo đòn (G12) |
| Skitter Ray | Ở góc chéo này cánh trên và mũi gần thẳng hàng nên thân trông như tam giác. Khi vẽ thật nên cong mép cánh lên hoặc nghiêng thân để thấy rõ hình thoi |
| Noor | Hình giữ chỗ để so cỡ, không phải thiết kế nhân vật |
