# K18 và K13: ghi chú đợt gen v6

Ngày 2026-12-02. Gen bằng `C/_gen/gen_concept.py`, style ref mặc định là bản v6. Chỉ dựa chữ trong GDD và file art dạng chữ. Prompt từng ảnh lưu cạnh ảnh (`prompt-<tên>.txt`).

## Đợt 2 (mở lại sau khi duyệt dáng trạm K02 v3)

Dáng trạm: `../v6-k02-k03/k02-v3-1.png` (Ember khối vòm dẹt, 4 cánh pin, chảo ăng-ten, vòng cửa khí lớn ở đầu đông). Người dùng yêu cầu sơ đồ ghép đủ khoang vào dáng này, tuân thủ isometric và top-down 45 độ khi vào game.

| File | Là gì | Ref |
|---|---|---|
| `so-do-ember-v1-1.png` | Mặt bằng phẳng nhìn thẳng từ trên xuống, đủ 8 khoang theo `tram-va-cang.md` mục 2.6b, nằm trong đường viền vỏ k02-v3. Thiếu cửa nối KH02 | k02-v3, v6 |
| `so-do-ember-v2-1.png` | **Bản dùng, người dùng duyệt 2026-12-02** ("Sơ đồ trạm oke rồi triển khai tiếp"), làm khung cho K18. Như v1, thêm cửa nối giữa KH02 Cửa khí và KH04 Khoang neo (bằng `--edit`) | v1, v6 |
| `ember-cat-iso-v1-1.png` | Ember cắt mái nhìn isometric theo đúng mặt bằng v2, nội thất cơ bản ở trạng thái hỏng. Vách thấp, vỏ và vật liệu đồng bộ k02-v3, sáng và sạch hơn bản xám tối cũ, vẫn có dấu hỏng (đèn tắt, tấm nứt, mảnh vỡ, cáp, khung đỏ mép sàn, kính buồng nứt) | v2, k02-v3, v6 |

Số lần gen đợt 2: 3 ảnh (mặt bằng, sửa cửa, isometric), còn 1 trong trần 4. Không vẽ lại K13.

### Camera trong game: CHƯA CHỐT

Người dùng muốn tuân thủ isometric và top-down 45 độ khi vào game. Artist vẽ isometric, Lead chốt top-down 45 độ không xoay (2026-11-23). Mặt bằng không phụ thuộc camera. Bản cắt mái là isometric. Bản top-down 45 độ của cùng cắt mái chưa vẽ.

### Đối chiếu mặt bằng với GDD (`tram-va-cang.md` 2.6b, `map.md` dòng 560)

| Điều | Mặt bằng v2 | Khớp |
|---|---|---|
| Hành lang chính tây sang đông, Động cơ chính chặn đầu tây | Đúng | Có |
| Hàng nam: Cửa khí, Khoang neo, Buồng ngủ đông và Hồi sức, Xưởng, Kho | Đúng thứ tự tây sang đông | Có |
| Hàng bắc: Khoang liên lạc ở cột 3, bốn ô còn lại là Sau MVP | Bốn ô tối gạch chéo, mã KH09, KH08, KH10, KH11 | Có |
| Cánh cảng nối đầu đông: quầy 3 ô rồi 3 cửa neo thẳng hàng dọc mép bắc | Có, số 1, 2, 3 với vạch xanh lam, hổ phách, ngọc lam | Có (màu là gợi ý của art) |
| Hai nhánh bến 2 và bến 3 | Hai mấu xám mã KH12, phía bắc và nam | Có |
| Khung vỏ khoảng 40 x 24 u | Tỉ lệ vỏ khoảng 5:3, nhưng thanh 10 u trên ảnh là danh nghĩa (vỏ đo ra khoảng 60 u theo thanh). Cánh cảng dài khoảng 21 u theo thanh, GDD ghi 14 u | Lệch số đo, đúng hình |
| Cửa khí KH02 | GDD đặt ở nam cột 1 và mở ra hành lang. Ở đây KH02 nằm dưới khối động cơ nên không chạm hành lang, nối qua KH04 | Lệch nhẹ, cần GDM và gd-world xem |
| Vòng cửa khí lớn ở đầu đông của k02-v3 | Dùng làm cổng nối thân trạm với cánh cảng. Cửa khí ra ngoài chuyến bay là cửa tròn nhỏ ở cong tây nam KH02 | Giả định của art |
| Chảo ăng-ten | Đặt trên mái Khoang liên lạc KH06 | Giả định của art |
| Bốn nắp tròn trên mái k02-v3 | Hiểu là mái của buồng ngủ đông, 4 buồng đúng GDD | Giả định của art |

## Ảnh đợt 1 (tờ rời, bản thử, không dùng tiếp)

| Mã | File | Nội dung |
|---|---|---|
| K18 tờ 1 | `k18a-v1-1.png` | KH01 Buồng ngủ đông, KH02 Cửa khí, KH03 Kho, KH04 Khoang neo. Mỗi khoang hai hàng: HỎNG và HOẠT ĐỘNG. Dải dưới là quy tắc ĐANG NÂNG CẤP (LV1, UPGRADING, LV2) vẽ trên Kho |
| K18 tờ 2 | `k18b-v1-1.png` | KH05 Xưởng, KH06 Khoang liên lạc, KH07 Cảng bến 1, KH13 Động cơ chính. Hai hàng HỎNG và HOẠT ĐỘNG |
| K13 (top-down) | `k13-v1-1.png` | Cinder: C1 lối vào (cửa khí hỏng), C3 khoang ngủ đông trái, C6 khoang máy. Dải dưới "SHARED KIT" so buồng, cửa khí, tấm vách của Ember và Cinder |

Số lần gen: 4 ảnh (3 top-down, 1 isometric K13). Đã chạm trần 4. Một lần chạy đầu lỗi 401 Unauthorized của Codex, 0 tool call, chạy lại ngay thì được. Không có quota.

## Quy tắc chung ĐANG NÂNG CẤP (đề xuất của art, GDD chỉ ghi "Giàn giáo, thanh tiến độ")

- Khoang giữ nguyên đèn và đồ bên trong, vì GDD ghi đang nâng cấp vẫn đủ chức năng cấp hiện tại.
- Giàn giáo cột mảnh có thanh chéo bao quanh khối khoang, thanh tiến độ chia đoạn nổi phía trên.
- Xong thì bỏ giàn giáo, khoang thêm một chi tiết nhìn thấy được (ở mẫu là thêm một hàng kệ và một thùng).

## Ngôn ngữ chung họ Seed Station (thống nhất với tờ K02 của phiên khác)

- Vách và sàn là tấm ghép có gân, cửa khí tròn hai cánh có vạch cảnh báo, buồng ngủ đông bo tròn nắp kín. Ember xám ấm, rỉ nâu, đèn cam nhỏ. Cinder xám than, bồ hóng, đèn xanh trắng lạnh.
- Hư hại ở Cinder để ngỏ nguyên nhân: bẻ cong, rách, mảnh vỡ, không có lỗ đạn hay vết cắt. Đúng luật mục 6 của kế hoạch.
- Hòm Cinder: buồng tắt chỉ có nắp kín và biển tên để trống, không vẽ xác người.
- Không dùng cặp trắng xương và lục acid.

## Camera

Người dùng chốt isometric ngày 2026-12-02 (nguyên văn: "Isometric"). **Khác Lead** (top-down 45 độ không xoay, 2026-11-23). Hướng concept của artist, trình Lead sau.

| Ảnh | Camera |
|---|---|
| `k18a-v1-1.png`, `k18b-v1-1.png`, `k13-v1-1.png` | Top-down 45 độ (bản đầu, giữ lại để so) |
| `k13-iso-v1-1.png` | Isometric: sàn là hình thoi, thấy hai vách xa, vật thấy mặt trên và hai mặt bên |

K18 chưa có bản isometric: trần 4 lần gen chỉ còn 1 lần, đã dùng cho K13. Cần thêm 2 lần gen (k18a và k18b isometric) nếu PO muốn. Prompt gốc có sẵn trong thư mục, chỉ thay đoạn CAMERA.

## Chỗ khác GDD hoặc GDD chưa ghi (cho Art Leader và GDM)

| # | Chỗ | Ghi chú |
|---|---|---|
| 1 | "8 khoang Ember" | Lấy 8 khoang MVP theo `boi-canh-cho-art.md`: Buồng ngủ đông, Cửa khí, Kho, Khoang neo, Xưởng, Khoang liên lạc, Cảng, Động cơ chính. Bảng danh mục GDD ghi 7 khoang có ở chương 1 (KH01 đến KH07) cộng KH13 giai đoạn 1 |
| 2 | Vị trí khoang trên mặt bằng | GDD cho Động cơ chính chặn đầu tây hành lang, Cảng ở cánh đông. Tờ này vẽ từng khoang rời, không vẽ ghép mặt bằng nên chưa kiểm vị trí tương đối |
| 3 | Cảng KH07 | Vẽ như một phòng có 3 cửa neo số 1, 2, 3 thẳng hàng dọc vách bắc, quầy 3 ô và băng chuyền ở phía trước. GDD tả cánh cảng là hành lang bến dài 14 u, tàu cập từ phía trên màn hình. Khối ở đây chỉ để thấy ngôn ngữ vật liệu, chưa đúng tỉ lệ. Màu cửa neo (xanh lam, hổ phách, ngọc lam) là gợi ý của art, GDD chưa chốt màu, chỉ yêu cầu khác nhau cả độ sáng |
| 4 | Động cơ chính KH13 | Năm đoạn vòng xếp chồng thể hiện 5 giai đoạn. Chỉ đoạn thấp nhất sáng khi hoạt động, theo "MVP giai đoạn 1". Hình khối là đề xuất của art |
| 5 | Màu đèn buồng chạy ở Cinder | GDD ghi buồng chạy là "đèn nhịp chậm, bíp đều", chưa ghi màu. Tờ này dùng xanh lơ nhạt. Màu đèn khi buồng về trạm "đổi màu" chưa chốt |
| 6 | Màu cột Recall Beacon ở C1 | GDD ghi "cột sáng", chưa ghi màu. Tờ này dùng trắng lạnh |
| 7 | C6 tổ boss | Vẽ ba neo xúc tu ở giữa vách bắc, vách đông và vách nam (vách nam là mép cắt thấp), mỗi neo có rễ mềm trùng. Quanh lõi có ổ dây và phế liệu quấn. Chưa vẽ thân Scrapmaw, để K14. Hai Cáp chập ở góc trên trái và dưới phải sàn, xa lõi. Cửa D1 ở vách tây. Chưa vẽ đường kính vòng đỏ báo đòn vì đó là VFX |
| 8 | C1 lối vào | Vẽ phần bên trong cửa khí hỏng và beacon B1. Chưa vẽ vỏ ngoài xác Cinder nhìn từ Ember Mooring, vì đã có ở tờ K02 |
| 9 | C3 | Có đủ hai buồng (Ingrid chạy, một buồng tắt M1), khe nhật ký M4 trên vách trái, lối nối 3 u ở vách nam bên trái, vách sập C4 bên phải. C5 dùng lại bố cục này theo kế hoạch |

## Lỗi còn lại (chưa sửa, hết lượt gen cần thiết)

| # | Lỗi | Mức |
|---|---|---|
| 1 | Ba tờ vẽ có đổ sáng mềm và vết bẩn kết cấu, không phẳng một tông bóng như v6. Đọc được hình khối nhưng lệch "màu phẳng, không gradient". Nếu PO muốn đúng v6 thì sửa bằng `--edit` hoặc gen lại có chỉ dẫn mạnh hơn | Trung bình |
| 2 | Nét viền đậm và mật độ chi tiết cao hơn nét mảnh của v6 | Nhẹ |
| 3 | Chữ nhãn tờ K13 dải dưới do máy thêm (ví dụ "Ember Cryo Pod"), prompt không yêu cầu | Nhẹ |
| 4 | Trong tờ K18 hàng HOẠT ĐỘNG cả 4 buồng KH01 đều là pod, chưa phân "1 mở, 3 hòm" như lúc tỉnh dậy. Đây là trạng thái phòng, không phải cảnh tỉnh dậy | Ghi nhận |
