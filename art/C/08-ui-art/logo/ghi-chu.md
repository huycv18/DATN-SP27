# ART-32: logo The Novent

Vẽ bằng path trong VectorCraft, không dùng phông, không dò từ ref, không dùng công cụ tạo ảnh. Trạng thái: xong một lượt, chờ góp ý.

| File | Là gì |
|---|---|
| `xem-logo.png` | Hai phương án trên nền chàm. Dưới là bản phẳng 200 px trên nền tối và nền sáng |
| `logo-1.*` | Một dòng ngang |
| `logo-2.*` | THE nhỏ nằm trên NOVENT, canh mép trái. Mép phải của THE trùng mép phải lòng O |
| `*-phang.*` | Một màu `#FBA526`, không rỉ |
| `nguon/logo-*.vectorcraft` | Nguồn từng bản, chữ đã gộp thành một khối |
| `nguon/logo-*-chu-roi.vectorcraft` | Từng chữ là một path riêng có tên, dùng khi cần sửa chữ |
| `nguon/gen.awk` | Tọa độ chữ và rỉ, sinh ra file lệnh cho VectorCraft |

## Lưới chữ

| Mục | Giá trị (đơn vị, chữ cao 300) |
|---|---|
| Nét ngang, nét đứng | 76, 88 |
| Góc vát | 28 x 28, 45 độ, góc dưới bên trái |
| Khe giữa hai chữ, khe chữ E | 28, 36 |
| Khoảng cách THE và NOVENT, phương án 1 | 160 |
| Cỡ THE ở phương án 2 | 53% của NOVENT |
| Màu bản đầy đủ | `#FDBA2C` tới `#F0781C`, từ trên xuống |

## Khác ref

- N đầu giữ kiểu thiếu nét dọc phải, nét chéo thành chân nối vào O. N thứ hai có đủ nét dọc phải và tách khỏi E và T, để đọc ra NT.
- O, V, E liền nét ngang trên. N đầu nối với O ở phía dưới, giống ref.

## Kiểm

- Đọc ra THE NOVENT ở bề ngang 200 px, cả hai phương án, nền tối và nền sáng.
- Mở lại bốn SVG bằng VectorCraft, hình đúng, không có chữ dạng text, không ảnh nhúng. Chưa thử ở phần mềm khác.
- Rỉ là lỗ thủng thật.

## Lưu ý

- Màu vàng cam trên nền sáng có độ tương phản thấp. Nền sáng nên dùng bản phẳng đổi sang chàm `#151D59`, có trong `xem-logo.png`, chưa xuất thành file riêng.
- Dưới khoảng 400 px nên dùng bản phẳng, vì hạt rỉ nhỏ hơn một điểm ảnh.
- Vàng cam của logo gần màu cam của Việt. Khi đặt lên poster phải xem lại hai chỗ này cạnh nhau.

## Lead chốt 2026-12-23: dùng nguyên logo của Lead

Hai phương án ở trên chỉ giữ để tra. Bản dùng là `lead/the-novent-logo.png`, tách nền từ `projects/game-moi/ban-giao/logo/the-novent-logo-lead.png`, 1292 x 144, cắt từ điểm (186, 396) của ảnh gốc, giữ cỡ gốc. Bảng kiểm: `lead/kiem.png`.

- Đã thử `Color to Alpha` của PhotoCraft: trùng gốc nhưng còn chấm chàm quanh chữ trên nền sáng, do nhiễu nén trong ảnh gốc. Bản dùng làm bằng script `nguon/tach-nen-lead/`.
- Điểm ảnh cách mép và lỗ quá 2 px giữ nguyên như gốc. Trong 2 px sát mép, màu được tính lại từ vàng cam, nâu rỉ và chàm, nên khác gốc ở phần nhiễu nén.
- Ở 300 dpi, 1292 px chỉ in được bề ngang khoảng 11 cm.
