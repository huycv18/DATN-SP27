# Storyboard VFX bằng chữ

Ngày 2026-11-27. Bản nghiên cứu của art, chưa phải luật. 10 hiệu ứng MVP quan trọng nhất, từng khung theo thời gian. Texture T01 tới T14 theo `bo-texture-dung-chung.md`, màu theo `ngon-ngu-hinh-vfx.md` mục 2, số sự kiện (#) theo `danh-sach-vfx.md`.

**Kết luận:** Thứ tự ưu tiên theo style frame số 1 (`art/C/02-style-frame/task-sf1-vanh-dai-ngoai.md`): Arc Eel báo trước rồi phóng điện (SB1), Driftmoth phát sáng và viền đồ nhặt được (SB2), rồi tới chuỗi combat và Recall Beacon. Mọi mốc thời gian của GDD giữ nguyên, phần chia khung bên trong là gợi ý.

Cách đọc: cột Nguồn ghi `file:dòng` khi khung đó GDD đã ghi, ghi "Gợi ý" khi art tự đặt. Khung tính ở 60 khung mỗi giây (combat 7b: 3 khung bằng 50 ms). Âm chỉ ghi khi GDD có.

## Danh sách

| SB | Hiệu ứng | Sự kiện | Có trong style frame số 1 |
|---|---|---|---|
| SB1 | Arc Eel báo trước rồi Phóng điện vòng | #1, #2, #8 | Có |
| SB2 | Driftmoth phát sáng và viền đồ nhặt được | #7, #15, #36 | Có |
| SB3 | Lao từ trúng và hạ Driftmoth | #11, #15 | Có (30 giây đầu combat) |
| SB4 | Người chơi trúng đòn | #9, #10 | Có (người chơi mất vài điểm Oxy) |
| SB5 | Báo trước đòn lao (vàng) | #1, #3 | Không |
| SB6 | Choáng | #12 | Không |
| SB7 | Bắt được bằng Súng lưới | #14 | Không |
| SB8 | Nhặt và khai thác | #34 tới #36 | Có (Noor đang nhặt đồ) |
| SB9 | Recall Beacon | #48 tới #51 | Không |
| SB10 | Chuyển pha boss Scrapmaw | #16, #17, #18 | Không |

## SB1. Arc Eel báo trước rồi Phóng điện vòng

GDD: Phóng điện vòng là tròn bán kính 2,5 u quanh thân, 15 Oxy, Báo trước 1,0 s, Đánh 0,3 s, Hồi 1,2 s, hồi chiêu 8 s, đòn vùng không cần vé (combat-driftlife.md:341). Cảnh trong style frame: "Một Arc Eel sáng lên báo trước rồi phóng điện" (combat-driftlife.md:106).

Màu: GDD chưa định nghĩa đòn lớn (G3). Theo đề xuất G3 đòn này là đỏ. Task style frame đang ghi vàng (G4). Bảng dưới viết "màu đòn" để dùng được cả hai cách khi Lead hoặc gd-combat chốt.

| Thời điểm | Khung | Hình | Màu | Âm | Nguồn |
|---|---|---|---|---|---|
| Trước đòn | | Arc Eel tuần quanh xác có điện. Vài tia điện nhỏ (T05 nhỏ) chạy dọc thân mỗi 0,5 tới 1 s | Trắng lõi, viền xanh ngọc của loài | | Tuần quanh xác có điện: combat-driftlife.md:374. Tia: Gợi ý |
| 0 | 0 | Bắt đầu Báo trước. Thân bật sáng màu đòn. Đĩa bán kính 2,5 u hiện trên sàn quanh thân, mép đậm, lòng mờ 30% | Màu đòn | Âm tích ngắn, bắt đầu | Thân sáng, viền vùng: combat-driftlife.md:620. Âm: combat-driftlife.md:620. Độ mờ: Gợi ý |
| 0 tới 0,1 s | 0 tới 6 | Đĩa và thân lên độ rõ tối đa, không mờ dần từ 0 | Màu đòn | | Gợi ý (`ngon-ngu-hinh-vfx.md` 4.1) |
| 0,1 tới 1,0 s | 6 tới 60 | Vòng thứ hai (T02) co từ mép đĩa vào thân, chạm thân đúng khung 60. Tia điện dọc thân dày dần. Thân đập sáng tối đa 3 nhịp | Màu đòn | Âm tích cao dần | Âm: combat-driftlife.md:620. Vòng co, nhịp: Gợi ý |
| 1,0 s | 60 | Đánh. Đĩa và vòng tắt. Tia điện (T05 to) tỏa ra phủ đĩa, bloom đỉnh, point light lóe | Trắng lõi, viền màu đòn | | Gợi ý |
| 1,0 tới 1,3 s | 60 tới 78 | Tia điện nhấp 2 lần rồi tắt. Người chơi trong đĩa: chạy SB4 (15 Oxy nên có rung màn) | | | Đánh 0,3 s: combat-driftlife.md:341. Rung từ 15 Oxy: combat-driftlife.md:648 |
| 1,3 tới 2,5 s | 78 tới 150 | Hồi. Thân tối hơn lúc thường, không tia điện. Đây là sơ hở để đánh | Xám tối | | Hồi 1,2 s: combat-driftlife.md:341. Đánh lúc hồi: combat-driftlife.md:374. Thân tối: Gợi ý |
| Sau 2,5 s | | Tia điện nhỏ trở lại như trước đòn | | | Gợi ý |

Khoảnh khắc nên vẽ cho style frame: khoảng 0,6 s (khung 36). Thân sáng màu đòn, đĩa đủ rõ, vòng co đã vào nửa đường. Người xem thấy ngay "sắp đánh" và "đánh chỗ nào".

## SB2. Driftmoth phát sáng và viền đồ nhặt được (trạng thái thường)

GDD: Driftmoth hiền, trôi thành đám 4 tới 6 con quanh mảnh vỡ nhỏ, không phản ứng (combat-driftlife.md:53, :370). Driftlife phát quang để đọc được trên nền tối (00-khung-game.md:288). Hiền màu lạnh (combat-driftlife.md:636). Vật rơi khi hạ có viền sáng (combat-driftlife.md:629).

| Thứ | Hình | Màu | Nhịp | Nguồn |
|---|---|---|---|---|
| Thân Driftmoth | Emissive map trên cánh và thân, bloom nhẹ | Xanh ngọc `#80C5C8` đề xuất | Sáng dịu lên xuống chu kỳ 2 tới 3 s, mỗi con lệch pha | Phát quang: 00-khung-game.md:288. Nhịp: Gợi ý |
| Quầng đám | Một point light chung cho cả đám, không mỗi con một đèn | Như trên, cường độ thấp | Tĩnh | Gợi ý, tiết kiệm đèn |
| Hạt quanh đám | 3 tới 5 chấm T01 rơi rớt chậm như phấn | Như trên, alpha 30% | Trôi chậm | Gợi ý |
| Vật nhặt được trôi | Shader viền mảnh quanh sprite vật | Trắng ấm `#FFF4D6` đề xuất | Đứng yên, không nhấp nháy | Viền sáng: combat-driftlife.md:629. Đứng yên để khác báo đòn: `cau-truc-bang-mau.md` |
| Mảnh vụn trang trí | Không viền, không sáng, chỉ ở hậu cảnh | Màu trầm của vùng | | `art/dinh-huong-art.md` mục 2 |

Kiểm: thu về 1280 x 720 rồi chuyển đen trắng. Driftmoth sáng hơn nền, vật nhặt được có viền, mảnh vụn không có viền.

## SB3. Lao từ trúng và hạ Driftmoth

GDD: Lao từ 10 sát thương, nhịp 0,8 s, tầm 8 u (combat-driftlife.md:302). Driftmoth Sinh lực 10 (combat-driftlife.md:316), nên một phát là hạ. "Người chơi bắn Lao từ thử, con trúng nổ ra mẫu mô" (combat-driftlife.md:106).

| Thời điểm | Khung | Hình | Màu | Âm | Nguồn |
|---|---|---|---|---|---|
| 0 | 0 | Bắn: lao bay thẳng, dây cáp (T11) kéo theo sau | Màu kim loại, gợi ý nhấn màu slot ở đầu lao | | Gợi ý |
| Lao chạm | 0 | Tia lửa (T04) bung ở điểm chạm. Driftmoth lóe sáng trắng 1 khung | Trắng, cam | Âm xuyên | Tia lửa: combat-driftlife.md:624. Âm: combat-driftlife.md:624. Lóe: Gợi ý (tảo phát quang lóe khi bị chạm, `ngon-ngu-hinh-vfx.md` mục 8) |
| Chạm tới +3 khung | 0 tới 3 | Hitstop 3 khung: Driftmoth và người bắn đứng hình | | | combat-driftlife.md:624 |
| +3 khung | 3 | Sinh lực về 0: hạ. Thân vỡ thành 6 tới 8 mảnh sinh học (T09) tỏa ra, kèm chấm sáng T01 | Xanh ngọc của loài | Âm vỡ trầm | Con vật vỡ: combat-driftlife.md:629. Âm: combat-driftlife.md:629. Số mảnh: Gợi ý |
| +3 khung tới +0,4 s | 3 tới 27 | Mảnh và chấm sáng tắt dần, không rơi, bay thẳng chậm lại | Xanh ngọc nhạt dần | | Gợi ý |
| +0,15 s | 9 | Nguyên liệu (mẫu mô) hiện ở chỗ con vật, có viền sáng, trôi chậm | Viền trắng ấm | | Nguyên liệu trôi ra có viền sáng: combat-driftlife.md:629. Kết nhanh 0,15 s: ux-ui.md:516 |
| Sau đó | | Vật rơi trôi 60 giây rồi biến mất. Gợi ý: 5 giây cuối mờ nhấp nháy chậm 1 lần mỗi giây | | | 60 giây: combat-driftlife.md:611. Mờ cuối: Gợi ý |

Kết nhanh (giữ 0,6 s trên con Bất lực) dùng chung chuỗi từ khung "Sinh lực về 0", không có hitstop đầu. G8: gợi ý thêm số sao bay lên vì Kết nhanh cho 2 sao.

## SB4. Người chơi trúng đòn

GDD: đẩy lùi theo hướng đòn, mất điều khiển 0,25 s, miễn sát thương 0,8 s tính từ lúc trúng (combat-driftlife.md:113). Phản hồi trong 1 khung (ux-ui.md:518).

| Thời điểm | Khung | Hình | Màu | Âm | Nguồn |
|---|---|---|---|---|---|
| 0 | 0 | Nhân vật chớp trắng. Biểu cảm đau đổi ngay. Tia lửa nhỏ (T04) ở điểm va. Bị đẩy lùi | Trắng | Âm va đập mũ, tiếng thở gấp | Nháy trắng: combat-driftlife.md:622. Biểu cảm 1 khung: ho-so-nhan-vat.md:271. Âm: combat-driftlife.md:622. Tia: Gợi ý |
| 0 | 0 | Thanh Oxy tụt, phần mất có vệt đỏ rồi rút dần | Đỏ | | combat-driftlife.md:622 |
| 0 tới 2 khung | 0 tới 2 | Hết chớp trắng | | | 2 khung: combat-driftlife.md:622. Mâu thuẫn với 0,1 giây ở nguoi-choi.md:378 (G1) |
| 0 tới 0,1 s | 0 tới 6 | Rung màn biên độ nhỏ, chỉ khi đòn từ 15 Oxy | | | combat-driftlife.md:648, nguoi-choi.md:400 (G2) |
| 0 tới 0,25 s | 0 tới 15 | Mất điều khiển, bộ đẩy không phụt | | | Mất điều khiển: combat-driftlife.md:113. Không phụt: Gợi ý |
| 2 khung tới 0,8 s | 2 tới 48 | Nhấp nháy miễn sát thương: alpha 100% và 40% khoảng 8 lần mỗi giây, không tắt hẳn | | | Nhấp nháy 0,8 s: combat-driftlife.md:623. Nhịp: Gợi ý (`ngon-ngu-hinh-vfx.md` mục 7) |
| 0,8 s | 48 | Hết nhấp nháy | | | combat-driftlife.md:113 |

Lần đầu trúng đòn hiện chữ "Bị đánh mất Oxy" (combat-driftlife.md:622). Oxy về 0 thì vào Ngạt (#29).

## SB5. Báo trước đòn lao (vàng): Arc Eel Lao cắn

GDD: lao thẳng 5 u với 12 u/s, va chạm đầu, 8 Oxy, Báo trước 0,7 s, Đánh 0,4 s, Hồi 0,8 s (combat-driftlife.md:340). Sting Krill Lao chích dùng cùng chuỗi, dài 4 u, 10 u/s (combat-driftlife.md:339).

| Thời điểm | Khung | Hình | Màu | Âm | Nguồn |
|---|---|---|---|---|---|
| 0 | 0 | Thân sáng màu đòn. Vệt chevron (T03) dài 5 u hiện trên sàn theo hướng lao, cuộn về phía trước | Vàng hổ phách theo đề xuất G3 | Âm tích ngắn, cao dần | Thân sáng, vệt hướng: combat-driftlife.md:620, :219. Âm: combat-driftlife.md:620 |
| 0 tới 0,7 s | 0 tới 42 | Vệt đứng yên đúng hướng đã khóa. Chevron cuộn nhanh dần | Vàng | | Gợi ý |
| Nếu ngoài màn | 0 | Mũi tên mép màn hiện cùng khung 0, giữ hết pha Báo trước | Vàng | Âm báo trước theo hướng (stereo) | combat-driftlife.md:621 |
| 0,7 s | 42 | Đánh. Vệt tắt, con vật lao, trail T10 sau thân | Màu loài | | Gợi ý |
| 0,7 tới 1,1 s | 42 tới 66 | Lao 5 u. Trúng thì SB4 (8 Oxy, không rung) | | | combat-driftlife.md:340, :648 |
| 1,1 tới 1,9 s | 66 tới 114 | Hồi, thân tối hơn thường | Xám tối | | Hồi 0,8 s: combat-driftlife.md:340. Tối: Gợi ý |

## SB6. Choáng

GDD: thanh Choáng đầy thì Choáng 4 s, con vật không di chuyển chủ động, trôi chậm theo quán tính (combat-driftlife.md:127, :129). Hình: "Vòng xanh dương quanh con vật, sao quay, đồng hồ vòng đếm ngược", âm "Âm điện xẹt rồi ù" (combat-driftlife.md:625). Phản hồi 0,1 s (ux-ui.md:517). Choáng là ngắt rõ ràng, con vật đơ hẳn (combat-driftlife.md:646).

| Thời điểm | Khung | Hình | Màu | Âm | Nguồn |
|---|---|---|---|---|---|
| Dùi xung trúng | 0 | Tia điện nhỏ (T05) bám thân. Thanh Choáng HUD-18 tăng | Trắng xanh | | HUD-18: ux-ui.md:234. Tia: Gợi ý |
| Thanh đầy | 0 | Thân chớp xanh dương 2 khung. Vòng xanh dương (T02) hiện trên sàn quanh chân, nở từ 1,3 lần về 1 lần cỡ trong 0,1 s | Xanh dương | Âm điện xẹt | Vòng, âm: combat-driftlife.md:625. Chớp, nở: Gợi ý |
| 0 tới 0,1 s | 0 tới 6 | Hoạt ảnh Choáng: thân co, đơ hẳn | | | Thân co: combat-driftlife.md:240 |
| 0,1 s tới 4 s | 6 tới 240 | 3 sao 4 cánh (T14) quay trên đầu. Đồng hồ vòng (radial fill) quanh vòng xanh dương rút dần trong 4 s | Xanh dương | Âm ù | Sao quay, đồng hồ: combat-driftlife.md:625. Sao 4 cánh để khác sao chất lượng: Gợi ý (G10) |
| 3 tới 4 s | 180 tới 240 | Vòng nhấp nháy chậm 2 lần mỗi giây báo sắp tỉnh | Xanh dương | | Gợi ý |
| 4 s | 240 | Tỉnh. Vòng và sao tắt trong 0,1 s | | | 4 s: combat-driftlife.md:127 |

Arc Eel miễn choáng: không có chuỗi này. Thay bằng thân sáng thêm mỗi lần trúng Dùi xung và dấu miễn (T14), âm dội, lần đầu hiện "Con này không choáng được, chưa có cách bắt" (combat-driftlife.md:630).

## SB7. Bắt được bằng Súng lưới

GDD: Súng lưới tầm 7 u, nạp lại 3 s, mỗi phát 1 Lưới cuộn (combat-driftlife.md:306). Bắt tối đa 3 con cỡ S trong vùng nổ bán kính 1,5 u (combat-driftlife.md:147). Hình "Súng lưới co lại, mẫu bay vào lồng, hiện số sao", âm "pốp" vui và hợp âm ngắn theo số sao (combat-driftlife.md:627). Phản hồi 0,3 s ước (ux-ui.md:515).

| Thời điểm | Khung | Hình | Màu | Âm | Nguồn |
|---|---|---|---|---|---|
| 0 | 0 | Bắn: gói lưới (T12 khung 1) bay thẳng | Trắng xám | | Gợi ý |
| Chạm điểm nổ | 0 | Lưới bung (T12 khung 2) thành tròn bán kính 1,5 u, phẳng trên sàn | Trắng xám | | Bán kính 1,5 u: combat-driftlife.md:147. Bung: Gợi ý |
| +0,1 s | 6 | Lưới co lại quanh từng con bị bắt (tối đa 3 con gần tâm nhất) | | Âm pốp | Co lại: combat-driftlife.md:627. 3 con gần tâm: combat-driftlife.md:534 (E4) |
| +0,1 tới +0,3 s | 6 tới 18 | Mẫu thu nhỏ bay cong vào Lồng mẫu người bắn, trail T10 | Màu loài | | Bay vào lồng: combat-driftlife.md:627. 0,3 s: ux-ui.md:515 |
| +0,3 s | 18 | Lồng sáng nhẹ. Số sao (1 tới 3 sao 5 cánh, T14) hiện trên lồng 0,8 s | Trắng ấm | Hợp âm ngắn theo số sao | Số sao, hợp âm: combat-driftlife.md:627. 0,8 s: Gợi ý |
| Lồng đầy | | Không bắt, con vật vẫn bất lực, thông báo lồng đầy. Gợi ý: lưới bật ra khỏi con vật, không co | | | combat-driftlife.md:535 (E5). Bật ra: Gợi ý |
| Trúng con cỡ M trở lên | | Lưới quấn 2 giây, tốc độ giảm 70%, không bắt | | | combat-driftlife.md:147 |

Bắt bằng tay (giữ 1,5 s trên con Bất lực) chưa có hình trong GDD (G7). Gợi ý: vòng HUD-14 trong lúc giữ, xong thì dùng chung đoạn từ "+0,1 s".

## SB8. Nhặt và khai thác

GDD: khai thác bằng giữ Dùng dụng cụ, bậc 1 khoảng 3 tới 7 s (nguoi-choi.md:160), điểm khoan 6 tới 14 s ở bậc 1 nên cần rung nhẹ và mảnh vụn (vat-pham.md:614). Nhặt tự động trong bán kính 1,2 u, vật bay vào 0,2 s (nguoi-choi.md:146). Ghi chú: hai dòng ghi thời gian khai thác bậc 1 khác nhau (3 tới 7 s và 6 tới 14 s), không ảnh hưởng VFX vì thanh tiến độ chạy theo số trong data.

| Thời điểm | Hình | Màu | Âm | Nguồn |
|---|---|---|---|---|
| Bắt đầu giữ | Tia khoan (Line Renderer) từ đầu dụng cụ tới điểm. Thanh tiến độ trên điểm | Trắng, điểm sáng đầu khoan | Tiếng khoan | vat-pham.md:599 |
| Trong lúc khoan | Tia lửa (T04) và vụn (T07) bay ra ở điểm chạm. Điểm rung nhẹ | Màu vật liệu | | Mảnh vụn bay: vat-pham.md:599. Rung nhẹ: vat-pham.md:614 |
| Cổng mềm | Thanh chạy chậm, biểu tượng khóa nửa mở (T14) | | Tiếng khoan ì ạch | vat-pham.md:600 |
| Xong (trong 0,2 s) | Mảnh vụn (T08) nổ, vật nhả ra có viền | Viền trắng ấm | Tiếng vỡ | ux-ui.md:514, vat-pham.md:615 |
| Nhặt (0,1 s tới phản hồi) | Vật hút vào theo cong 0,2 s, trail ngắn T10. Số cộng lên HUD-09 | | Tick, cao độ theo độ hiếm | nguoi-choi.md:384, vat-pham.md:598, ux-ui.md:513 |
| Túi đầy | Vật nảy ra khỏi người, thanh Khối đỏ, chữ "Túi đầy" | Đỏ ở HUD | Tiếng cảnh báo ngắn | vat-pham.md:601, nguoi-choi.md:145 |

## SB9. Recall Beacon

GDD: phát hiện bán kính 30 u, kích bằng giữ F 5 s trong bán kính 1,5 u, hủy khi thả phím, trúng đòn hoặc rời quá 2,5 u, vật đang kéo trong 3 u đi theo (map.md:415 tới 418, nguoi-choi.md:116). Cảm giác: "kéo người chơi đi trong một nhịp sáng ngắn rồi cắt về trạm" (map.md:647).

| Thời điểm | Hình | Màu | Âm | Nguồn |
|---|---|---|---|---|
| Vào bán kính 30 u lần đầu | Cột sáng (T13) dựng từ beacon, ghim lên la bàn | Trắng ấm | Tiếng bíp phát hiện | map.md:633 |
| Đứng trong 1,5 u | Vòng bán kính kích vẽ phẳng trên sàn quanh beacon | Trắng ấm, mờ | | Gợi ý (G5) |
| Giữ F, 0 tới 5 s | Vòng tiến độ HUD-14 quanh nhân vật đầy dần. Nhân vật chùng tay. Hạt sáng (T01) hút từ beacon về nhân vật, dày dần | Trắng ấm | Âm tăng dần, bíp tăng theo 5 s | Vòng quanh nhân vật: map.md:634 (G5). Chùng tay, bíp: nguoi-choi.md:383. Hạt: Gợi ý |
| Bị hủy | Vòng vỡ thành cung (T02 biến thể 2) bay ra, tắt trong 0,2 s | | Tiếng tắt | map.md:635 |
| 5 s xong | Vòng đầy, cột sáng phủ nhân vật và vật kéo trong 3 u, chớp sáng một lần, sóng lan (T02) | Trắng | Bíp tăng dần rồi cắt | ux-ui.md:522 |
| Sau chớp | Cắt cảnh về trạm | | | ux-ui.md:522 |

## SB10. Chuyển pha boss Scrapmaw

GDD: pha 1 kết thúc khi đứt hết 3 Neo hoặc Sinh lực dưới 50%. Mỗi Neo đứt thì Scrapmaw Choáng 4 s. Pha 2 rời lõi, lõi phóng điện vòng bán kính 4 u mỗi 10 s, báo trước 1,3 s bằng lõi sáng dần và vòng đỏ trên sàn (combat-driftlife.md:399). Lúc chuyển pha boss miễn sát thương 2 s và có báo trước rõ (combat-driftlife.md:183). Hình "Boss gầm, màn tối viền, khung chậm 0,3 s", âm "Nhạc boss đổi đoạn", tên boss hiện ở lần gặp đầu (combat-driftlife.md:631).

| Thời điểm | Khung | Hình | Màu | Âm | Nguồn |
|---|---|---|---|---|---|
| Neo cuối đứt | 0 | Hitstop 4 tới 6 khung. Tia lửa (T04) và mảnh (T08) ở chân Neo, xúc tu văng khỏi tường | Cam, trắng | | Hitstop: combat-driftlife.md:647. Tia, mảnh: Gợi ý |
| 0 tới 0,15 s | 0 tới 9 | Màn tối viền vào từ mép (vignette), không vào khu giữa | Đen tím | | Màn tối viền: combat-driftlife.md:631. 0,15 s: Gợi ý |
| 0 tới 0,3 s | 0 tới 18 | Khung chậm 0,3 s. Boss gầm. Rung màn biên độ nhỏ | | Nhạc boss đổi đoạn | combat-driftlife.md:631, :648. Chỉ là hình trên từng máy: Gợi ý (G9) |
| 0 tới 2 s | 0 tới 120 | Boss miễn sát thương: gợi ý viền trắng mờ quanh thân suốt 2 s. Boss rời lõi | Trắng mờ | | Miễn 2 s: combat-driftlife.md:183. Viền: Gợi ý |
| 2 s | 120 | Viền tắt, vignette lui hết. HUD-17 đổi "Pha 2/2" | | | HUD-17: ux-ui.md:233 |
| Pha 2, mỗi 10 s | | Lõi sáng dần 1,3 s, đĩa đỏ bán kính 4 u trên sàn, vòng co vào lõi (T02), tia điện (T05 to) khi Đánh | Đỏ | | combat-driftlife.md:399. Vòng co: Gợi ý |

Cắt Dây nối ở pha 2: hitstop 4 khung, đoạn đứt văng nằm trên sàn, Dây nối ngắn lại thấy rõ, âm dây đứt trầm. Đoạn thứ hai bị khóa: dấu khóa (T14) ở gốc, vòng giữ phím không chạy, âm cạch từ chối (combat-driftlife.md:632).
