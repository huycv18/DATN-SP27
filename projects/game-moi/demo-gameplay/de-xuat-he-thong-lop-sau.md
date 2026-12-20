# Đề xuất: hệ thống lớp sâu ngoài không gian

Ngày 2026-12-20. GDM trình Lead, chưa chốt. Nguồn ý: Lead "đặt nhân vật trong một không gian 3 chiều... các vật thể trôi nổi xa gần thì bóng cũng thay đổi kích thước... tạo ra chiều sâu", và "không mặc định là 5 lớp, đề xuất sao cho hoàn chỉnh". Hình kiểm: `graybox-lop/graybox-lop-sau.png` (cảnh) và `graybox-lop/mat-cat.png` (mặt cắt ngang).

**Kết luận:** Dùng 4 lớp nội dung cộng 1 nền trời: lớp 0 tiền cảnh, lớp 1 lớp chơi, lớp 2 xác gần, lớp 3 xác xa, lớp 4 vực. Chỉ lớp 1 có luật chơi. Chiều sâu do 4 thứ tạo ra: bóng đổi theo khoảng cách, sương theo lớp, parallax theo lớp, và độ sáng giảm dần. Thêm lớp nữa thì mắt không tách được, vì mỗi bậc sương dưới khoảng 20% thì nhìn như nhau.

## 1. Vì sao 4 lớp cộng nền trời

| Cân nhắc | Hệ quả |
|---|---|
| Camera ortho không có phối cảnh, vật ở mọi lớp cùng cỡ trên màn | Lớp phải tách bằng sương, độ sáng, độ nhòe, parallax và bóng, không bằng cỡ vật |
| Nghiêng 45 độ: mỗi 1 u chênh cao làm hình lệch xuống 76 px | Bóng từ lớp 1 chỉ đọc được khi mặt nhận cách tối đa khoảng 5 u (lệch 380 px). Sâu hơn thì bóng xa người, không ai hiểu là bóng của ai |
| Mắt tách được khoảng 4 bậc sương (15, 45, 75%) trên nền tối | Dưới lớp chơi tối đa 3 lớp |
| Phía trên lớp chơi | 1 lớp tiền cảnh là đủ. Nhiều hơn thì che màn chơi |
| Nhóm 1 artist | Mỗi lớp thêm là thêm một bộ mảnh xác. 4 lớp tái dùng được kit: lớp 3 và 4 dùng lại mảnh lớp 2 phóng to, tô tối |

## 2. Bảng lớp

| Lớp | Độ cao (u) | Nội dung | Va chạm, tương tác | Nhận bóng từ lớp 1 | Sương | Parallax | Độ sáng tối đa | Mật độ trên một màn |
|---|---|---|---|---|---|---|---|---|
| 0 Tiền cảnh | +2,5 tới +4 | Mảnh xác, dây cáp, bụi lớn trôi qua | Không va chạm. Che thật nhân vật và tầm nhìn (Lead 2026-12-20), xem mục 2b | Không | 0%, nhòe 3 px | 1,25 | 35% (tối, gần như bóng đen) | 0 tới 2 mảnh |
| 1 Lớp chơi | 0 (vật nhấp nhô hình ảnh ±0,2) | Người chơi, Driftlife, vật nhặt, vật kéo, hazard, Xác lớn, Recall Beacon, cửa khí | Toàn bộ luật chơi, mặt phẳng 8 hướng | Đổ bóng | 0% | 1,0 | 100%, có viền sáng | Theo `map.md` |
| 2 Xác gần | -1,5 tới -2,5 | Tấm vỏ, sàn tàu, dầm, đèn hỏng còn sáng | Không | Có, mặt nhận chính | 15% | 0,85 | 60%, không viền sáng vật nhặt | Phủ 25 tới 40% màn, còn khe hở |
| 3 Xác xa | -4 tới -5 | Khoang tàu vỡ, khung sườn lớn, đèn nhỏ | Không | Có, chỉ khi không có lớp 2 bên dưới, bóng nhỏ và mờ | 45% | 0,65 | 40% | 20 tới 35% màn |
| 4 Vực | -8 tới -12 | Thân tàu mẹ khổng lồ, xương sống, Driftlife cỡ lớn bơi xa làm cảnh | Không | Không | 75% | 0,4 | 25% | 1 tới 2 khối lớn |
| Nền trời | vô cực | Tinh vân, sao, vành tàu mẹ ở chân trời | Không | Không | | 0,05 (quad nền sao đã có ở luật 38) | | |

### 2b. Lớp 0 che thật

Lead 2026-12-20: "Lớp 0 sẽ che đi nhân vật hoặc tầm nhìn đó nhé". Lớp 0 không tự cắt hình như luật 40. Nó che thật, tạo cảm giác bị mảnh xác che khuất. Để không thành bất công, giữ 4 luật:

| Luật | Vì sao |
|---|---|
| Người chơi bị che vẫn hiện viền màu slot xuyên qua (nét đứt, không tô) | Không mất nhân vật của mình. Đồng đội cũng thấy nhau |
| Vùng báo đòn, chỉ báo mép và vật nhặt đang ghim vẽ đè lên lớp 0 | Luật combat bắt mọi đòn phải báo trước được trên màn (`combat-driftlife.md` luật 8) |
| Kẻ địch bị che không hiện viền | Đây là chỗ lớp 0 tạo rủi ro thật: Driftlife có thể ẩn sau mảnh xác, nhưng đòn của nó vẫn báo trước |
| Lớp 0 trôi qua (parallax 1,25 và trôi chậm), không đứng yên che một chỗ, tối đa che 15% màn cùng lúc | Che là khoảnh khắc, không phải vùng mù cố định |

Câu hỏi mở cho gd-combat: có cho Driftlife phục kích (Latchjaw, Sau MVP) dùng lớp 0 làm chỗ nấp không. Nếu có thì đòn phục kích phải báo trước bằng tiếng và chỉ báo mép.

### 2c. Môi trường đa dạng: xác tàu, thiên thạch, sinh vật cảnh (Lead 2026-12-20)

| Lớp | Xác tàu | Thiên thạch | Sinh vật cảnh |
|---|---|---|---|
| 0 | Dầm, cáp | Đá nhỏ 0,5 tới 1,5 u trôi qua mép | Bóng đen nhòe của bầy nhỏ hoặc vây lớn lướt qua mép, tối đa 1 lần mỗi 20 giây, không qua tâm màn |
| 1 | Xác lớn, mảnh vỡ nhỏ (đã có) | Thiên thạch là vật cản (1 tới 4 u) hoặc mỏ khoáng SLV-102 khai thác bằng Dụng cụ khai thác TOL-102 (gd-world sửa 2026-12-20, theo `map.md` điểm neo thiên thạch khoáng) | Driftlife thật, tương tác được |
| 2 | Tấm vỏ, dầm | Mảng thiên thạch 1 tới 3 u, cụm 3 tới 7 viên | Bầy Driftlife nhỏ dạng bóng mờ trôi chậm |
| 3 | Khoang vỡ, khung sườn | Thiên thạch 3 tới 8 u | Bầy cá đuối hoặc lươn lớn dạng bóng |
| 4 | Thân tàu mẹ | Thiên thạch khổng lồ 10 tới 25 u | 1 sinh vật khổng lồ bơi rất chậm, điểm nhấn thỉnh thoảng (Sau MVP) |

Tỉ lệ diện tích khuyên dùng cho lớp 2 và 3 ở mỗi dải: 50% xác tàu, 35% thiên thạch, 15% khoảng trống có sinh vật cảnh. gd-world chốt theo dải.

Sinh vật cảnh không bao giờ dùng màu xanh ngọc phát sáng của Driftlife, không có viền, không có mắt sáng, không có hoạt ảnh báo trước. Artist dùng lại sprite Driftlife, tô bóng đen và làm nhòe, không vẽ mới (trừ sinh vật khổng lồ lớp 4, Sau MVP).

### 2d. Nén thị giác lớp sâu (trần đo được)

Lead: lớp dưới không được nổi quá, làm rối và mỏi mắt. Mỗi lớp có trần sau, áp cho cả xác tàu, thiên thạch và sinh vật cảnh:

| Trần | Lớp 0 | Lớp 1 | Lớp 2 | Lớp 3 | Lớp 4 |
|---|---|---|---|---|---|
| Độ nhòe (px ở 1080p) | 3 | 0 | 1,5 | 3 | 6 |
| Độ bão hòa so với lớp 1 | 30% | 100% | 55% | 35% | 20% |
| Tương phản nội bộ (độ lệch chuẩn độ sáng trong một vật) | 6% | không trần | 8% | 5% | 3% |
| Độ sáng tối đa (đã có ở bảng lớp) | 35% | 100% | 60% | 40% | 25% |
| Đèn, phát quang | Không | Có | Chấm nhỏ, độ sáng tối đa 50% | Chấm rất nhỏ, 30% | Một quầng lõi rất mờ |
| Nét viền | Không | 2 px | Không | Không | Không |
| Tốc độ trôi trên màn | tùy | theo luật | tối đa 0,3 u/s | 0,2 u/s | 0,1 u/s |
| Nhấp nháy | Không | Có | Không | Không | Không |

Cổng đo (`demo-gameplay/do-do-noi-lop.py`, gd-tech chuyển sang build sau): đo trên ảnh cuối, dùng khung làm mặt nạ tách điểm ảnh lớp sâu và lớp chơi, bỏ HUD. Mật độ cạnh (gradient trung bình) của lớp 2 tới 4 không quá 20% của lớp 1. Tương phản cục bộ (độ lệch chuẩn độ sáng trong ô 16 px) không quá 22% của lớp 1. Trần hiệu chỉnh theo ảnh GPT v5 Lead chê nổi quá: ảnh đó đo được 28% và 32%, trần lấy khoảng 70%.

Luật đọc màn: chỉ lớp 1 có viền sáng vật nhặt, màu báo đòn và màu slot. Lớp 2 tới 4 không có Driftlife đánh được, không có vật nhặt. Người chơi không bao giờ phải đoán thứ gì tương tác được.

## 3. Luật bóng theo khoảng cách

Mỗi vật ở lớp 1 bắn một tia thẳng xuống. Mặt đầu tiên nó gặp trong 5 u là mặt nhận bóng. Gọi d là khoảng cách tới mặt đó.

| Thông số | Công thức | d = 2 (lớp 2) | d = 4,5 (lớp 3) | d > 5 |
|---|---|---|---|---|
| Cỡ bóng so với bề rộng vật | max(0,4, 1 - d/8) | 75% | 44% | không bóng |
| Độ đậm | max(0,12, 0,6 x (1 - d/6)) | 40% | 15% | |
| Độ nhòe | 1,5 px mỗi u | 3 px | 7 px | |
| Lệch theo hướng sáng (trên trái) | 0,16 x d u theo +X, -Z | 0,32 u | 0,72 u | |
| Lệch xuống trên màn | 76 px mỗi u | 153 px | 344 px | |

Bóng là quy ước tạo hình chứ không theo vật lý: ánh sáng song song thì bóng không đổi cỡ, nhưng bóng nhỏ và nhòe dần là dấu hiệu "càng cao" mà người chơi đọc ngay. Chỉ vật lớp 1 đổ bóng động. Bóng của lớp 2 tới 4 vẽ sẵn trong art.

Riêng người chơi có thêm:
- Vòng màu slot ở tầm bay.
- Vạch đứt nối xuống bóng, chỉ khi d ≤ 5 u.
- Không có mặt nhận thì chỉ còn vòng màu, kèm một dấu mờ nhỏ hướng xuống, để người chơi biết bên dưới là vực.

## 4. Theo vùng (giả định, gd-world chốt khi dựng map)

| Vùng | Lớp 2 | Lớp 3 | Lớp 4 | Cảm giác |
|---|---|---|---|---|
| Vành đai ngoài | Thưa, 25% | 20% | Vành tàu mẹ xa | Thoáng, nhiều vực |
| Vành đai trong | 40% | 35% | Khoang tàu lớn | Chật, nhiều bóng, nhiều mốc |
| Vùng trung tâm | 30%, có đèn đỏ | 30% | Lõi tàu mẹ phát sáng | Đáy sáng từ dưới lên |

## 5. Cách dev làm trong Unity

| Việc | Cách | Chi phí |
|---|---|---|
| Đặt lớp | Mỗi lớp một GameObject cha, đặt độ cao Y theo bảng. Sprite và khối đều là 2D, cùng góc camera | Thấp |
| Parallax | Script dịch mỗi lớp cha theo (1 - hệ số) nhân độ dời của camera trên mặt XZ. Camera ortho tự nó không có parallax | Thấp, 1 script |
| Sương | Tô màu theo lớp bằng material tint (MaterialPropertyBlock), không cần fog thật | Thấp |
| Bóng | Mỗi vật lớp 1 raycast xuống mỗi khung, đặt một quad bóng (sprite ellipse) theo công thức mục 3. Khoảng 40 vật mỗi cảnh | Thấp |
| Lớp 0 che thật, người chơi hiện viền | Render người chơi thêm một lượt viền (stencil hoặc layer vẽ sau lớp 0, chỉ vẽ nét). Vùng báo đòn và UI thế giới vẽ sau lớp 0 | Thấp |
| Co-op zoom | Zoom đổi orthographic size, mọi lớp co giãn như nhau, parallax giữ nguyên | Không thêm |

## 6. Phải sửa nếu Lead chốt

`ky-thuat.md` mục 2.6, 2.7 (thêm bảng lớp, thay luật 36 bóng giả bằng luật bóng mục 3), `map.md` (mật độ lớp theo vùng, kit mảnh xác), `art/art-style-chung.md` (sương, độ sáng theo lớp, do Art Leader sửa), `Assets.tsv` (kit xác lớp 2 tới 4).

## 7. Không thuộc đề xuất

Nhân vật lặn xuống lớp 2 tới 4 để lấy đồ (thêm trục độ cao cho di chuyển) là đổi luật lõi. Đề xuất này giữ lớp 1 là nơi duy nhất có luật chơi.
