# ART-01 - ghi chú (phần bóng đen và mảng xám)

art-concept, 2026-12-23. Vẽ bằng SVG và canvas trên máy, không dùng AI sinh ảnh, không gửi ra ngoài. Chưa lên màu, chờ ART-15.

**Kết luận:** đề xuất Plasma Tether phác A "Bầu thu". Người đọc mù phân biệt đủ 6 món ở 108 px và 72 px, chỉ đúng món bắt và món giết. Stasis Gun và Thermal Cutter còn khó đoán công dụng khi chưa có màu tia.

## Ảnh

| File | Là gì |
|---|---|
| `to1-tether-3-phac.png` | 3 phác Tether, bản A được đề xuất |
| `to2-bo-7-mang-xam.png` | Bộ 7 món cùng thước với Việt, kèm bản cấp 2 |
| `to3-bong-den-cam-tay.png` | 6 món trên tay Việt, 108 px và 72 px, 3 hướng, thêm hàng mảng xám trên nền tối |
| `to3b-che-ten-108.png`, `to3b-che-ten-72.png`, `to2b-che-ten-mang-xam.png` | Bản che tên, xáo thứ tự, để thử với người thật. Đáp án ở cuối file |
| `nguon/` | File nguồn. Vào `nguon/`, chạy `../../../../tools/xuat-anh.ps1 -Html to-2.html -Png a.png -W 2560 -H 1640`. Các tờ khác 1920x1080, tờ che tên cầm tay 1800x1000, `to-2b` 1800x900, `do.html` 2200x640 in số đo |

## Vì sao chọn A

| Phác | Được | Mất |
|---|---|---|
| A. Bầu thu | Hình cầu nên hướng nào cũng nhận ra. Thấy ngay mẫu nằm trong bầu, khớp "con vật thu vào thiết bị" | Kính cong cần một đốm sáng, thêm một lớp mẫu bên trong |
| B. Vòng thu | Lỗ vòng rất rõ khi nhìn ngang | Trùng hình với vòng nung của Thermal Cutter |
| C. Găng thu | Gọn nhất | Ở 108 px chỉ như cánh tay to, đổi ô phải tháo găng |

## Các vòng sửa

| Vòng | Thấy gì | Đã sửa |
|---|---|---|
| 1 | Stasis giống cung nỏ, Rifle giống súng quân đội, kẹp của Bộ kích nguồn hỏng dáng | Bỏ đầu lưỡi liềm, báng ống uốn quấn vải, pin tháo từ máy khoan, ống dẫn hở, vẽ lại kẹp |
| 2 | Bầu Tether đặt trên lưng máy bị đầu và ngực Việt che gần hết ở góc isometric | Dời bầu ra trước tay cầm, thẳng trục với miệng phát |
| 3 | Hình và chữ chồng nhau, khối quay ngang bị mờ | Xếp lại tờ, sửa cách tô khối |
| 4 | Người đọc mù tưởng Stasis là món bắt vì miệng loe, Rifle là que chích điện | Chỉ Tether còn miệng loe. Stasis thành đầu trống tù. Rifle bỏ đầu chĩa, tì vai |
| 5 | Ở bản xám, 6 ống Stasis giống ống nghiệm, bầu Tether rỗng nhìn như quả cầu năng lượng | Đạn thành vỏ đặc, bầu có mẫu bên trong |

## Thử che tên

Người đọc là subagent mới, không biết dự án, mỗi lượt một người khác. Đây chưa phải người thật.

| Lượt | Ảnh | Kết quả |
|---|---|---|
| 1, bản vòng 3 | Bóng đen 108 px xuống phải, và 72 px lên phải | Ghép đúng 6/6 món giữa hai ảnh, độ chắc cao. Đoán công dụng chỉ đúng 2/6 |
| 2, bản vòng 4 | Bóng đen 108 px | Đúng 4/6: bắt, giết, khoan chắc cao, cắt chắc vừa. Đổi chỗ Stasis và Thermal |
| 2, bản vòng 4 | Mảng xám không tên | Đúng 4/6. Đổi chỗ Stasis và Tether, tưởng Stasis là món bắt |
| 3, bản vòng 5 | Mảng xám không tên | Đúng 6/6. Bắt và khoan chắc cao, cắt chắc vừa. Giết, làm co cứng, tan băng chắc thấp |

Từ lượt 2, đề cho biết có đúng một món mỗi loại. Hình 72 px chưa thử lại sau vòng 4.

## Số đo

Phần thò ra ngoài thân Việt, tính theo chiều ngang, px:

| Món | Dài so với Việt | 108 px, xuống phải | 108 px, ngang | 108 px, lên phải | 72 px, xuống phải |
|---|---|---|---|---|---|
| Plasma Tether | 0,38 | 26 | 42 | 40 | 18 |
| Stasis Gun | 0,51 | 39 | 52 | 50 | 26 |
| Plasma Rifle | 0,80 | 43 | 66 | 55 | 29 |
| Mining Drill | 0,60 | 33 | 54 | 42 | 23 |
| Thermal Cutter | 0,61 | 35 | 55 | 43 | 24 |
| Salvage Cutter | 0,62 | 39 | 57 | 46 | 26 |

Cặp giống nhau nhất ở mọi hướng là Thermal và Salvage, khác nhau 374 px vuông ở 108 px xuống phải, khoảng 6% bóng Việt. Hai món chung thân nên chỉ khác ở đầu.

## Chỗ tự đề xuất

| Chỗ | Đề xuất | Nhãn |
|---|---|---|
| Cỡ các món | Bảng trên. GDD không ghi cỡ | [GIẢ ĐỊNH] |
| Tether có 3 đèn trên thân | Báo số sao của mẫu vừa bắt | [GIẢ ĐỊNH], cần GD gật |
| Bầu Tether giữ hình mẫu | Hiện một lúc sau khi bắt, rồi rỗng. Con trong bầu chỉ là hình tạm, không phải loài nào | [GIẢ ĐỊNH] |
| Tư thế | Tether một tay, Stasis và 3 dụng cụ khai thác hai tay, Rifle tì vai. Tư thế khác nhau giúp nhận ra món | [GIẢ ĐỊNH], ảnh hưởng số bộ animation |
| Rifle | Dùng lại cục pin của máy khoan | [GIẢ ĐỊNH] |
| Cấp 2 | Tether: nẹp bầu và vòng miệng. Stasis: 2 viên đạn thêm ở hông, khớp 8 đạn của GDD. Rifle: vòng tản nhiệt. Ba dụng cụ khai thác: một vòng cổ chung | [GIẢ ĐỊNH] |

## Chỗ khác brief hoặc GDD

- Bộ kích nguồn không vẽ bản cấp 2: GDD không cho món này track nâng cấp.
- Bộ kích nguồn giữ cấu tạo K16 (hộp, quai, đồng hồ, 4 đèn, dây hai bên, hai kẹp), vẽ lại nhìn thẳng và mảng phẳng cho khớp tờ. K16 dùng đỏ và lục sáng, brief cấm đỏ làm màu nhận diện, nên phải chọn lại màu.
- Khoan giữ dáng K16: quai trên, tay cầm trước, pin dưới, mũi côn.

## Lỗi còn lại

- Hướng quay thẳng về phía người xem hoặc quay lưng, dụng cụ chồng lên thân, bóng đen khó đọc. Hướng này phải dựa vào độ sáng, màu và tia.
- Stasis và Thermal chưa tự nói được công dụng. Dự tính nhờ màu tia và hiệu ứng, kiểm lại khi lên màu.
- Rifle vẫn hơi giống súng quân đội ở phần nòng và thân.
- Tay cầm súng và cò của Tether, Stasis, Rifle dùng chung một hình, còn đơn điệu.
- Việt chỉ là hình so cỡ: mặt, tay, nếp vải còn cứng, tóc búi khuất trong mũ, đai chưa đủ 4 ô, đang đứng thẳng chứ chưa bay. Không dùng làm mẫu nhân vật.
- Việt ở tờ 3 là khối đơn giản chiếu theo camera (45, 45, 0) để kiểm bóng, không phải sprite. Không có ăng-ten trong phép quy cỡ 108 px.
- Kẹp của Bộ kích nguồn còn nhỏ.
- `asset_gate.py` chưa chạy, máy không có Python.

## Đáp án tờ che tên

| File | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| `to3b-che-ten-108.png` | Mining Drill | Plasma Rifle | Thermal Cutter | Plasma Tether | Salvage Cutter | Stasis Gun |
| `to3b-che-ten-72.png` | Thermal Cutter | Plasma Rifle | Stasis Gun | Salvage Cutter | Mining Drill | Plasma Tether |
| `to2b-che-ten-mang-xam.png` | Salvage Cutter | Plasma Tether | Plasma Rifle | Stasis Gun | Thermal Cutter | Mining Drill |
