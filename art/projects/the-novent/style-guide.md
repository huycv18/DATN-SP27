# Style guide - The Novent

> **2026-12-23: phần nhân vật trong file này hết hiệu lực.** Lead chốt bỏ định hướng cũ, theo tranh của Thơ. Dùng `style-nhan-vat.md`. Phần môi trường cũng đang đổi, đọc `huong-style-moi.md`. File này viết lại sau khi Lead chọn ảnh.

Nguồn style duy nhất của phòng Art từ 2026-12-23. Lead chốt hướng theo board `REF THENOVENT.pur` (lời Lead: "đây là style Art mà chúng ta sẽ đi theo"). Các luật dưới là Art Leader đọc từ board. Tranh artist đang vẽ thắng khi khác board. Góp ý tranh đang vẽ: `review/2026-12-23-wip-niamh-viet.md`.

**Kết luận:** Hình phẳng cắt mảng, bóng cứng, bóng dáng phóng đại, nền chàm lạnh. Thay bản v6 (anime, nét mảnh đều) ở cách vẽ. Thiết kế đã duyệt (loài, dụng cụ, trạm) giữ nguyên hình, chỉ đổi cách vẽ khi lên asset.

## 1. Board có gì

Board nằm ở máy Lead và artist, không đưa vào repo: repo public, phần lớn ảnh là của họa sĩ khác. Đánh số theo thứ tự ảnh trong file.

| Nhóm | Ảnh | Là gì | Dùng để |
|---|---|---|---|
| **Mẫu của dự án** | 12, 13 | Niamh áo phi hành gia trắng, và cảnh bãi vỡ 1920x1080 có Jonas | **Đích phải đạt** |
| Phác của dự án | 11 | Mặt Niamh | Cách cắt mảng mặt, tóc |
| Hình khối | 5, 6, 7 | Dàn 5 người thân hình cực khác nhau, 4 phác đầu, 9 chân dung | Bóng dáng phóng đại, khuôn mặt khác nhau |
| Chất đồ | 1, 2, 3, 4 | Nhân vật cyberpunk, áo khoác, mũ, túi, dây | Lớp đồ, phụ kiện, phối màu, ánh sáng hắt |
| Đồ thật | 8, 9, 10 | Ảnh bộ đồ EVA, bảng điều khiển trước ngực | Cấu tạo đúng: vòng cổ, găng, hộp ngực, đồng hồ áp suất |

Ref ngoài chỉ để học cách làm. Không chép thiết kế, không đồ lại, không đưa vào máy sinh ảnh làm ảnh style. Không dùng logo NASA, cờ, phù hiệu nhiệm vụ.

## 2. Luật vẽ

| # | Mục | Luật |
|---|---|---|
| 1 | Nét viền | Nét mảnh, mang màu tối của vùng bên trong, không đen. Theo tranh Niamh và Việt artist đang vẽ, khớp GDD `ho-so-nhan-vat.md` mục phong cách. Áp cho nhân vật, sinh vật, đồ cầm tay. Môi trường không viền như ảnh 13. Ở sprite nét gần như mất, nên mảng phải tự tách bằng độ sáng |
| 2 | Bóng | Màu nền cộng 1 đến 2 tông bóng, mép cứng. Không airbrush trên nhân vật và vật thể |
| 3 | Vật thể, đá, băng | Khối vát mặt phẳng: mặt trên sáng nhất, một mặt bên vừa, một mặt bên tối. Tối đa một đốm sáng nhỏ mỗi khối |
| 4 | Hình khối | Một hình lớn chủ đạo cho mỗi nhân vật, đọc được khi tô đen. Tóc, áo, ba lô là mảng lớn, không vẽ từng sợi |
| 5 | Mặt | Mắt nặng mí, mi đậm, mũi là một mảng bóng, môi là một hình. Mỗi người một dáng mặt, không dùng chung mặt anime |
| 6 | Bộ đồ ngoài không gian (EVA) | Nền trắng lạnh, có mảng màu slot (mục 4). Cấu tạo theo bộ EVA thật: vòng cổ, vòng khớp tay, hộp ngực có đồng hồ, ba lô. Vải phồng, nếp gấp lớn |
| 6b | Đồ mặc trong trạm | Màu slot làm màu chính, phần còn lại là tông tối cùng họ màu, như áo hồng và quần mận của Niamh. Việt là họ cam. Không mặc trắng, để nhìn là biết đang ở trong hay ngoài (Lead chốt 2026-12-23) |
| 7 | Chi tiết | Mặt lớn để trống. Chi tiết dồn vào hộp ngực, khớp, ba lô |
| 8 | Ánh sáng hắt | Hai tông màu đổi trên áo như ref 1 và 2 chỉ dùng cho chân dung, key art. Sprite trong game không dùng |

## 3. Màu

| Chỗ | Màu đo trên mẫu |
|---|---|
| Nền không gian | Chàm `#121236`, `#121E42`. Khoảng 61% diện tích cảnh là vùng tối |
| Xác tàu, đá | Xanh xám `#364272`, `#4E5A8A` |
| Tinh vân | Tím rực, mảng cứng mép răng cưa, chỉ ở góc khung |
| Băng, vết nứt | Lam nhạt, sáng nhất trong môi trường |
| Bộ đồ EVA | Trắng lạnh hơn nền, bóng xám. Vòng khớp, găng xám |
| Màu rực | Dưới 2% diện tích cảnh |

Hai luật giữ từ GDD:
- 4 màu slot giữ nguyên hex.
- Trắng xương `#EDEBE0` và lục acid `#7CFC3A` là của The Wardens. Trắng của bộ đồ người chơi phải ngả lạnh, không ngả vàng. GDD tạm lấy `#E8EEF5`, chỉ cách trắng xương 8 đến 9 (ngưỡng 10), nên The Wardens phải nhận ra bằng lục acid và dáng giáp.

## 4. Hai bộ tỉ lệ

Board có hai tỉ lệ khác hẳn nhau, nên tách theo chỗ dùng.

| Chỗ dùng | Mẫu | Đo trên mẫu | Luật |
|---|---|---|---|
| Sprite trong game | Jonas ở ảnh 13 | Cao khoảng 104 px, khoảng 4 đầu theo góc nhìn từ trên | Dáng chắc, đầu và ba lô to. Thiết kế 5,5 đầu theo số Lead chốt 2026-11-26, chỉnh khi thử trong cảnh |
| Chân dung, hội thoại, key art | Niamh ở ảnh 12 | Khoảng 9,7 đầu | Được kéo dài, phóng đại |

**Màu slot trên sprite:** từ 30% diện tích bộ đồ [GIẢ ĐỊNH, chốt ở ART-15]. Niamh ở ảnh 12 chỉ có khoảng 3%, thu về 108 px thì viền hồng còn 1 đến 2 px. Bốn người cùng đồ trắng sẽ không phân biệt được trong co-op. Jonas ở ảnh 13 có khoảng 42% và đọc tốt. Trắng trên nền chàm đạt tương phản khoảng 15:1, nên bộ đồ trắng giải được chỗ Niamh v6 bị chìm nền (3,69:1).

## 5. Không lấy từ hai mẫu

| Chỗ | Vì sao | Làm thay |
|---|---|---|
| Jonas đứng thẳng, có bóng dưới chân | GDD: ngoài không gian nhân vật bay lơ lửng | Dáng bay, bóng rơi xuống lớp L2, L3 |
| Jonas không đội mũ ngoài không gian | Trái bối cảnh, Oxy là chỉ số sống | Đội mũ kính trong, thấy mặt |
| Tóc Niamh to gấp nhiều lần thân | Không vào mũ được, che bình Oxy, thêm việc animation | Tóc xõa chỉ ở chân dung và key art. Sprite tóc gọn |
| Tiền cảnh lam sáng ở mép dưới ảnh 13 | Lớp L0 có trần sáng 35% | Tối lại theo `do-sau-thi-giac.md` mục 3 (gốc repo) |

## 6. Còn hiệu lực từ tài liệu cũ

- `do-sau-thi-giac.md`: lớp sâu, độ tối, độ nhòe. Viền 2 px của L1 trong `config/VisualDepth.csv` là viền do engine vẽ, nhãn PROTOTYPE. Art không vẽ sẵn viền này.
- `C/07-driftlife-boss/luat-style-sinh-vat.md`: hình loài, màu loài, mức chi tiết, luật báo đòn. Luật 1 đổi: nét theo màu tối của vùng, thay nét nâu đen chung.
- `art-style-chung.md`: chỉ còn mục 9, số đo camera.
- `C/05-nhan-vat/style-ref-anime/dan-4-pc-v6-1.png`: chỉ còn để xem đồ mang theo và màu từng người, không theo nét và mặt.
