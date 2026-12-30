# GDD hệ thống: Độ sâu thị giác

Project: game-moi | Vai giữ: gd-world (GDM viết bản đầu) | Trạng thái: hiện hành từ 2026-12-23 | Nguồn: D-MAP-01, `config/VisualDepth.csv`, `demo-gameplay/de-xuat-he-thong-lop-sau.md`

## Tóm tắt

Ngoài không gian có 5 lớp hình, đánh số L0 đến L4, cộng nền trời. Chỉ L1 có luật chơi. Các lớp còn lại tạo cảm giác bay lơ lửng giữa một bãi vỡ sâu, không thêm chướng ngại, không thêm chỗ nấp và không đổi độ khó. L0 được phép che kẻ địch lúc chúng chưa tấn công, nhưng mọi thông tin sống còn luôn đọc được. Đây là phương án B, che khuất có kiểm soát (LOCKED D-MAP-01).

## Hiện hành

| Mục | Trạng thái |
|---|---|
| Năm lớp, chỉ L1 có gameplay, cách L0 che khuất | LOCKED D-MAP-01 |
| Độ cao, sương, parallax, bóng, mật độ | PROTOTYPE, đo trên build (TBD-MAP-01, TBD-MAP-02) |
| Latchjaw nấp sau L0, camera nhìn 10 u từ Vành đai trong | Sau MVP (TBD-MAP-03) |
| Đồng bộ bảng Visual Depth giữa Sheet, Editor và Unity | TBD-MAP-04 |

## 1. Mục đích và cảm giác

- Người chơi thấy mình lơ lửng trên một vực sâu, không phải trượt trên sàn.
- Nhìn một lần biết thứ gì chạm được. Không ai phải đoán một mảnh vỡ có chặn đường hay không.
- Phục vụ CP1 (tò mò, choáng ngợp) và CP2 (có rủi ro bị che tầm nhìn nhưng không chết oan).

## 2. Hai loại chiều sâu

| | Chiều sâu thị giác | Chiều sâu gameplay |
|---|---|---|
| Là gì | Các lớp hình trên và dưới mặt phẳng chơi | Độ xa so với Station Ember |
| Trục | Độ cao của lớp, từ L0 xuống L4 | Khoảng cách ngang: Gần, Giữa, Xa rồi các dải sau |
| Ảnh hưởng | Cảm giác không gian, độ dễ đọc | Tài nguyên, sinh vật, rủi ro, đường về |
| Người chơi di chuyển được không | Không. Không lặn xuống, không bay lên | Có, đây là chuyến đi |
| Luật ở đâu | File này | [map.md](map.md) |

Đổi số ở file này không được làm đổi spawn, độ khó, AI hay đường đi (LOCKED D-MAP-01).

## 3. Năm lớp

```
  mắt nhìn (camera isometric, orthographic)
      |
  L0  +2,5 đến +4 u    tiền cảnh: dầm, cáp, đá nhỏ. Che thật, trôi qua nhanh
  L1   0 u             MẶT PHẲNG CHƠI: người chơi, Driftlife, loot, hazard, vật cản
  L2  -1,5 đến -2,5 u  xác gần: tấm vỏ, sàn tàu, thiên thạch nhỏ. Nhận bóng
  L3  -4 đến -5 u      xác xa: khoang vỡ, khung sườn. Nhận bóng
  L4  -8 đến -12 u     vực: thân tàu mẹ, khối lớn chìm trong sương
  Nền trời             tinh vân, sao
```

![Mặt cắt các lớp](../../demo-gameplay/graybox-lop/mat-cat.png)

![Cảnh graybox đủ các lớp](../../demo-gameplay/graybox-lop/graybox-lop-sau.png)

| Lớp | Nội dung | Parallax | Sương | Trần sáng | Nhòe (px, 1080p) | Bão hòa | Viền | Trôi tối đa |
|---|---|---|---|---|---|---|---|---|
| L0 | Dầm, cáp, đá 0,5 đến 1,5 u, bóng sinh vật lướt mép. 0 đến 2 mảnh mỗi màn | 1,25 | 0% | 35% | 3 | 30% | Không | |
| **L1** | Mọi thứ có luật chơi | 1 | 0% | 100% | 0 | 100% | 2 px | Theo luật |
| L2 | Tấm vỏ, sàn, dầm, đèn hỏng, thiên thạch 1 đến 3 u | 0,85 | 15% | 60% | 1,5 | 55% | Không | 0,3 u/s |
| L3 | Khoang vỡ, khung sườn, thiên thạch 3 đến 8 u | 0,65 | 45% | 40% | 3 | 35% | Không | 0,2 u/s |
| L4 | Thân tàu mẹ, 1 đến 2 khối mỗi màn | 0,4 | 75% | 25% | 6 | 20% | Không | 0,1 u/s |
| Nền trời | Tinh vân, sao, vành tàu mẹ ở chân trời | 0,05 | | | | | | |

Tất cả số trong bảng là PROTOTYPE. Camera orthographic nên vật ở mọi lớp cùng cỡ trên màn. Chiều sâu đến từ bốn thứ: bóng, sương, parallax và độ sáng giảm dần.

## 4. Luật

### 4.1 Chỉ L1 có gameplay (LOCKED)

- L0, L2, L3, L4 không va chạm, không chặn đạn, không có điểm sinh, không có vật nhặt, không có Driftlife đánh hay bắt được.
- Các lớp đó không đổi AI, không đổi việc phát hiện người chơi, không đổi những gì bản đồ đã khám phá.
- Chỉ L1 được dùng viền vật nhặt, màu báo đòn và màu slot người chơi.
- Muốn một mảnh vỡ thành chỗ nấp hay vật cản thì đặt nó ở L1.

### 4.2 L0 che khuất (LOCKED)

Khi một mảnh L0 trôi qua trước một vật ở L1:

| Vật bị che | Người chơi thấy gì |
|---|---|
| Người chơi và đồng đội | Viền nét đứt màu slot, xuyên qua L0 |
| Kẻ địch không tấn công | Bị che thật, không viền. Đây là rủi ro có chủ ý |
| Kẻ địch đang ra đòn | Dấu nguồn đòn: vòng nét đứt quanh hitbox, từ lúc Báo trước tới hết pha đánh |
| Vùng báo đòn và hướng đòn | Luôn vẽ đè lên L0 |
| Hazard | Luôn đọc được |
| Đồng đội đang ngạt và nút cứu | Luôn đọc được |
| Objective và tương tác thiết yếu | Luôn đọc được |
| Loot thường, node thường | Bị che thật |

- L0 không đứng yên một chỗ. Mảnh phải trôi qua do người chơi và camera di chuyển.
- L0 che tối đa 15% màn hình cùng lúc (PROTOTYPE, giới hạn thử). Vượt trần thì bớt mảnh.
- Mảnh L0 che một thông tin thiết yếu thì tự mờ đi (PROTOTYPE). Thời gian mờ là TBD, ô config còn trống.

Ví dụ: người chơi đang khoan quặng thì một thanh dầm trôi qua góc trái và phủ lên một con Arc Eel. Lúc nó còn bơi tuần, người chơi không thấy nó. Nó bắt đầu lấy đà thì vòng nét đứt hiện lên xuyên qua thanh dầm cùng vệt báo hướng lao, người chơi vẫn đủ thời gian Dash.

### 4.3 Bóng theo khoảng cách (PROTOTYPE)

Mỗi vật ở L1 đổ bóng thẳng xuống mặt đầu tiên gặp trong 5 u: L2, hoặc L3 nếu bên dưới không có L2. Gọi d là khoảng cách tới mặt đó.

Số đang chạy từ bản 131 (GD-143, PROTOTYPE), bảng `ShadowVisualProfile` trong `config/VisualDepth.csv`:

| Thông số | Công thức | Sàn, d = 0,25 | Mảnh trôi L2, d = 2 | Tàu lớn L3, tính như d = 4 | d lớn hơn 5 |
|---|---|---|---|---|---|
| Cỡ so với bề rộng vật | max(0,5, 1 - d/10) | 98% | 80% | 60% | Không bóng |
| Độ đậm | max(0,2, 0,353 x (1 - d/11)) x 2,1 | 72% | 61% | 47% | Không bóng |
| Độ nhòe, trên bóng rộng 128 px | 3 px cộng 3,3 px mỗi u | 4 px | 10 px | 16 px | |

- Vật dập dềnh lên cao (4.4b) thì d cộng thêm độ cao lúc đó nhân 6 (`HeightGain`), xuống thấp thì trừ: bóng co, nhòe, nhạt theo nhịp của vật. Chỗ bóng rơi không đổi.
- Đồ rơi ra cũng có bóng. Bề rộng bóng theo cỡ thật của vật.

- Người chơi có thêm vòng màu slot bán kính 0,4 u ở tầm bay. Không có vạch nối xuống bóng (Lead bỏ 2026-12-29, GD-157).
- Bên dưới là vực thì chỉ còn vòng màu.
- Bóng Driftlife bằng 45% độ đậm của người, trên sàn 29%, để bóng người luôn dễ tìm nhất. Thứ tự nhận: sàn tranh, mảnh trôi, tàu lớn L3 trong tranh (bóng rơi ở sâu 2,5 u). Ngoài các mặt đó là khoảng không, không có bóng.
- Ban đêm và trên tàu lớn, đèn bộ đồ hắt một vệt sáng nhạt quanh bóng người để bóng không chìm vào nền tối.
- L4 không nhận bóng. Bay từ mặt nhận này sang mặt khác thì bóng cũ mờ đi, bóng mới rõ dần trong 0,25 giây.

### 4.4 Chống rối mắt

- L2 đến L4 có mật độ cạnh tối đa 20% và tương phản cục bộ tối đa 22% so với L1 (PROTOTYPE). Vành đai ngoài không dùng một trần tương phản: ở khu Gần và Giữa xác tàu là bóng tối trên nền sáng, ở khu Xa thì sáng hơn nền, độ rõ do sương quyết định (5.1, PROPOSED).
- Sinh vật cảnh là sprite Driftlife tô một màu và làm nhòe. Ở L2 của Vành đai ngoài màu này sáng hơn nền một chút để nhìn ra được (PROPOSED), ở lớp khác là bóng đen. Không viền, không mắt sáng, không dùng màu báo tương tác.
- Sinh vật cảnh ở L0 cách nhau ít nhất 20 giây và chỉ lướt qua mép màn (PROTOTYPE).
- Cần đo ở nhiều độ phân giải, ban ngày và ban đêm, solo và co-op (TBD-MAP-02).

### 4.4b Vật trôi và dập dềnh

Một hàm chung cho mọi vật, mỗi loại một hồ sơ ở `config/chuong-1/FloatProfile.csv`, luật chung ở `FloatRule.csv` (PROTOTYPE, Lead đã chơi trên bản web đợt 26, Lead có thể chỉnh). Chỉ là hình: vị trí mô phỏng, va chạm, tầm nhặt, ngắm và chỗ bóng rơi đứng yên, bóng chỉ co và nhạt theo độ cao (4.3).

| Hồ sơ | Lên xuống (u) | Chu kỳ (giây) | Lắc hoặc xoay | Nét riêng |
|---|---|---|---|---|
| Vật nhỏ rơi ra, vật nhặt | 0,10 | 2,6 | Lắc 12 độ | |
| Mẫu chết | 0,08 | 3,4 | Xoay 8 độ mỗi giây | |
| Hòm, buồng ngủ đông | 0,05 | 4,5 | Lắc 4 độ | |
| Quặng, băng, mảnh lớn | 0,03 | 6 | Lắc 1,5 độ | |
| Driftmoth | 0,14 | 1,8 | Lắc 8 độ | Co ngang 12% khi vỗ cánh |
| Skitter Ray | 0,08 | 2,4 | Nghiêng tới 14 độ khi rẽ | |
| Sting Krill | 0,06 | 1,2 | Lắc 6 độ | Mỗi con một pha |
| Arc Eel | 0,07 | 3,0 | Lắc 3 độ | |
| Tàu ở dock | 0,04 | 5 | Lắc 1 độ | |
| Phao | 0,05 | 4 | Lắc 5 độ | |

- Một làn sóng chung dài 14 u, pha theo vị trí trên map, nên các vật gần nhau nhấp nhô nối tiếp.
- Mạnh theo khu: Gần 1, Giữa 1,1, Xa 1,3. Lên xuống không quá 0,2 u.
- Con đang Tê liệt: lên xuống nhân 1,5, chu kỳ nhân 2, xoay 10 độ mỗi giây.
- Bật Giảm chuyển động: còn 0,3.
- Ngoại lệ có đổi mô phỏng: đồ vừa rơi ra văng 1,2 u/s rồi chậm dần, dừng hẳn sau 1 giây.
- Đứng yên hẳn: xác tàu, vách, cửa tròn và trụ cửa khí, miệng ống và dấu hiệu của Recovery Corridor, Recall Beacon, Oxygen Cache, mọi thứ trong trạm. Phải có thứ đứng yên thì mới thấy vật khác đang trôi.
- Lớp L2 và L3 có bóng đàn sinh vật bơi ngang, dùng lại hình Driftlife, chỉ sáng hơn nền một chút, mờ hẳn khi ở gần con thật.

### 4.5 Phạm vi áp dụng

- Áp cho The Wake và map nhánh. Trạm và cảng không có lớp sâu (`UseDeepLayersInActiveStation = FALSE`, PROTOTYPE).
- Trong Station Cinder, L2 là sàn khoang, L3 và L4 chỉ thấy qua lỗ thủng vỏ tàu, L0 là dầm trần và dây cáp.
- Trang trí của các lớp gắn sẵn trong từng chunk và sinh cùng chunk, không quay ngẫu nhiên riêng.

## 5. Tham số theo khu vực

| Tham số | Vành đai ngoài | Ember Mooring | Vành đai trong | Vùng trung tâm |
|---|---|---|---|---|
| Phạm vi | MVP | MVP | Sau MVP | Sau MVP |
| L2 phủ | Theo khu, bảng dưới | 28%, tính cả sàn bến 17% (PROPOSED) | 40% | 30% |
| L3 phủ | Theo khu, bảng dưới | 30%, bằng khu Gần (PROPOSED) | 35% | 30% |
| Sương L2, L3, L4 | Theo khoảng cách, mục 5.1 | Theo khoảng cách, mục 5.1 | 15, 45, 75% | 15, 45, 75% |
| Tỷ lệ xác tàu, còn lại là thiên thạch | Theo khu, bảng dưới | 60% | 45% | 70% |
| Hệ số trôi | 1 | 1 | 1 | 1 |
| Cảm giác | Xác tàu khổng lồ trôi ngay bên dưới | Quen thuộc, gần nhà | Chật, nhiều bóng, nhiều mốc | Sáng từ đáy lên |

Vành đai ngoài chia theo khu, để nhìn nền là biết đang ở khu nào (PROPOSED). Số mới đã chạy trên bản web, thay bản thoáng 4 và 6, 8 và 12, 12 và 14% vì Lead thấy map trống. Mảng L3 to, dài 9 đến 15 u, để gần như khung hình nào cũng có ít nhất một hình lớn. Không rải khối nhỏ đều khắp màn hình.

| Khu | L2 phủ | L3 phủ | Tỷ lệ xác tàu | Cỡ mảnh L2 | Nhìn thấy gì |
|---|---|---|---|---|---|
| Gần | 12% | 30% | 60% | 2 đến 5 u | Mặt vỏ tàu lớn trôi bên dưới, mảnh lẻ thưa |
| Giữa | 16% | 35% | 90% | 4 đến 12 u | Bóng thân tàu dài nằm bên dưới |
| Xa | 16% | 30% | 15% | 2 đến 8 u | Đá trôi thành cụm, chừa khoảng trống |

Ba mức đi kèm (PROPOSED):

- Khu Giữa: cạnh ngắn của mảnh L2 bằng 0,2 đến 0,35 cạnh dài, để ra dáng thân tàu. Khu Gần 0,4 đến 0,8, khu Xa 0,6 đến 0,9.
- Khu Xa: mỗi cụm 3 đến 6 mảnh.
- Dải 8 u ngay ngoài mép map: L2 tối đa 12%, L3 tối đa 14%, không dày hơn khu bên cạnh, rồi thưa dần khi ra xa.

### 5.1 Càng xa trạm càng tối

Lead 2026-12-25: đi xa phải thấy tối hơn, bụi dày hơn, như lặn sâu. Số ở `config/chuong-1/SpaceMood.csv` và `SpaceZoneTint.csv` (PROPOSED, đã chạy trên bản web). Thang đo là khoảng cách thẳng tới cửa khí Ember. Giữa hai mốc nội suy thẳng, ngoài hai đầu giữ nguyên.

Bảng dưới là số **từ bản 148** (Lead đồng ý 2026-12-29, GD-179). Khu Giữa sáng hơn bản 147 để độ tối dốc đều từ gần tới xa, thay vì tối hết ngay ở khu Giữa. Đêm gần trạm tối hơn để đêm vẫn tối hơn ban ngày ở cuối khu Xa. Số bản 147 nằm trong `config/chuong-1/SpaceMood.csv` cho tới khi bản 148 đổi cùng lượt với mã.

| Khoảng cách (u) | 60 | 250 | 435 |
|---|---|---|---|
| Nền, trên màn | `#3A4A9C` | `#303B88` | `#182250` |
| Nền, dưới màn | `#27336F` | `#20296A` | `#0E1538` |
| Sao | 100% | 35% | 8% |
| Tinh vân | 80% | 45% | 30% |
| Bụi sau vật, ngang người, trước người | 8, 2,5, 0% | 16, 5, 2,5% | 28, 7, 4% |
| Tối mép màn | 0% | 10% | 26% |
| Đêm, nhân độ sáng nền | 0,4 | 0,5 | 0,6 |
| Sương L2, số trong config | 0% | 5% | 12% |
| Sương L3, số trong config | 15% | 17% | 28% |
| Sương L4, số trong config | 45% | 45% | 50% |
| Sương thật trên L3, vì sương L2 phủ chồng lên | 15% | 21% | 37% |
| Sương thật trên L4, vì sương L2 và L3 phủ chồng lên | 53% | 57% | 68% |
| Nhân tối lớp sâu, `DepthDarkPercent`, áp lên L2 | 0% | 6% | 13% |
| Nhân tối thật trên L3, L4 và nền trời, vì áp hai lần | 0% | 12% | 24% |
| Vật cản và cảnh L1 tối đi, theo chỗ đứng của vật | 0% | 8% | 18% |

- **Sâu và xa thể hiện bằng tối, không bằng màn xám** (GDM 2026-12-25). Bụi là những vệt mềm nằm xiên, giữa hai vệt nhìn thấy cảnh trong.
- Chỉ nền và cảnh tối đi. Người, vật nhặt, sinh vật, hazard, báo đòn và giao diện giữ độ sáng. Tầm nhìn và độ khó không đổi.
- Độ sáng trung bình của khung hình, đo trên bản web, thang 0 đến 255. Đích là ban ngày giảm dần, và 460 u ban ngày không tối hơn 38 u ban đêm:

| Quãng cách (u) | 38 | 95 | 155 | 230 | 320 | 400 | 460 |
|---|---|---|---|---|---|---|---|
| Ngày, bản 147 | 41 | 42 | 30 | 23 | 22 | 26 | 21 |
| Ngày, bản 148 | 41 | 43 | 34 | 31 | 29 | 31 | 25 |
| Đêm, bản 148 | 24 | 31 | 24 | 21 | 22 | 28 | 20 |

- Bụi trước người chừa tròn 1,5 u quanh người chơi.
- Tám vùng có màu phụ trộn 10 đến 20% vào nền, bảng ở `ban-giao/art/boi-canh-tung-noi.md` mục 4.1.
- Station Cinder không dùng bảng này, giữ sương 15, 45, 75%.

Nhãn: PROTOTYPE. Nguồn đầy đủ của độ phủ và lớp: [config/VisualDepth.csv](../../config/VisualDepth.csv).

GD chỉnh ở tab `GD_VisualDepth` của Master Config: độ phủ L2 và L3, sương, tỷ lệ xác tàu, trôi, trần che L0, cường độ bóng, cự ly nhận bóng. Các bảng `LayerVisualProfile`, `ShadowVisualProfile`, `OcclusionVisualProfile`, `MapVisualDepthProfile` nằm ở phần Advanced.

## 6. Trường hợp biên

| Trường hợp | Xử lý | Nhãn |
|---|---|---|
| Hai mảnh L0 chồng nhau vượt 15% | Không sinh mảnh thứ hai cho tới khi mảnh đầu ra khỏi màn | PROPOSED |
| Người chơi đứng yên dưới mảnh L0 | Mảnh có tốc độ trôi riêng nên vẫn đi qua. Viền slot luôn hiện | PROPOSED |
| Bốn người đứng chồng nhau dưới L0 | Mỗi người giữ viền màu slot của mình, người điều khiển vẽ trên cùng | PROPOSED |
| Loot nhiệm vụ bị che | Tính là objective, luôn đọc được | LOCKED D-MAP-01 |
| Bóng rơi vào khe giữa hai mảnh L2 | Lấy mặt L3 nếu còn trong 5 u, không thì bỏ bóng | PROTOTYPE |
| Driftlife nấp sau L0 để phục kích | Không có ở MVP. Latchjaw chờ quyết định | TBD-MAP-03 |

## 7. Yêu cầu

**Dev**
- Tách dữ liệu hình và dữ liệu luật. Không component gameplay nào đọc lớp L0, L2, L3, L4.
- Thứ tự vẽ từ dưới lên: nền trời, L4, L3, L2, bóng, L1, L0, viền slot, dấu nguồn đòn, vùng báo đòn, UI. Chi tiết shader và ngân sách vẽ ở [ky-thuat.md](ky-thuat.md).
- Có công tắc debug tắt từng lớp và in phần trăm màn bị L0 che.

**Art (MVP, số hình là ước tính, REFERENCE)**

| Kit | Hình mới | Dùng lại |
|---|---|---|
| Xác tàu L2 | 8 | Đổi tint theo khu |
| Xác tàu L3 | 2 | 8 mảnh L2 phóng to, tô tối |
| Khối vực L4 | 1, vành tàu mẹ | |
| Tiền cảnh L0 | 0 | Dầm, cáp của L2 và đá của L1, tô gần đen |
| Thiên thạch | 6 | L2 dùng lại hình của L1 |
| Sinh vật cảnh | 0 | Sprite Driftlife của khu |

**UX**: viền slot, dấu nguồn đòn và vùng báo đòn phải khác nhau về hình chứ không chỉ về màu, để người mù màu đọc được (PROPOSED).

## 8. Đo và nghiệm thu

| Phép kiểm | Đạt khi | Nhãn |
|---|---|---|
| Tắt hết L0, L2, L3, L4 | Kết quả gameplay với cùng seed không đổi | LOCKED D-MAP-01 |
| Đo che màn | L0 không vượt 15% ở mọi khung hình | PROTOTYPE |
| Người chơi trúng đòn khi kẻ địch bị che | Vẫn chỉ ra được đòn tới từ đâu | PROPOSED |
| Hỏi người chơi mới "vật nào chạm được" trên 10 ảnh | Trả lời đúng gần hết. Ngưỡng cần đặt khi playtest | TBD-MAP-02 |

## 9. Liên kết

[map.md](map.md) đặt nội dung vào chunk. [combat-driftlife.md](combat-driftlife.md) giữ pha báo đòn. [ux-ui.md](ux-ui.md) giữ viền và chỉ báo. [ky-thuat.md](ky-thuat.md) giữ camera và cách vẽ. [master-config.md](master-config.md) giữ cách chỉnh số.

## 10. Câu hỏi mở

| Mã | Câu hỏi | Phạm vi |
|---|---|---|
| TBD-MAP-01 | Số parallax, bóng, độ phủ, thời gian mờ, mật độ cạnh, tương phản trên camera thật | MVP |
| TBD-MAP-02 | Độ dễ đọc khi đông người, ban đêm, nhiều độ phân giải | MVP |
| TBD-MAP-03 | Latchjaw nấp sau L0. Tầm nhìn 10 u trong khi camera chỉ thấy khoảng 7 u | Sau MVP |
| TBD-MAP-04 | Sheet, Config Editor và Unity importer cho các bảng Visual Depth | MVP |

## Lịch sử thay đổi

| Ngày | Thay đổi | Nguồn |
|---|---|---|
| 2026-12-20 | Lead chốt hệ thống lớp sâu, luật nằm rải ở map, combat, kỹ thuật | `demo-gameplay/de-xuat-he-thong-lop-sau.md` |
| 2026-12-23 | Gom thành một GDD. Thêm bảo vệ hazard, cứu đồng đội, objective khi bị L0 che. Thêm nhãn và tham số từ Master Config | D-MAP-01 |
| 2026-12-24 | Đợt 26: vật trôi và dập dềnh, danh sách vật đứng yên, bóng đàn ở L2 và L3 (4.4b) | `briefs/dot26-song-dong.md`, số ở `config/chuong-1` |
| 2026-12-25 | Độ phủ L2, L3 mới theo khu và ở bến (5), vì map đang trống. Trần sáng, nhòe giữ số cũ | GD-113, Tech Lead chạy trên bản web `86f875e` |
| 2026-12-25 | Thêm 5.1: nền, bụi, sương, độ tối theo khoảng cách. Vành đai ngoài bỏ trần tương phản chung (4.4) | GD-113, Tech Lead chạy trên bản web `9107068` |
| 2026-12-26 | Bóng rơi được lên sàn tranh và tàu lớn L3, số bóng mới (4.3) | GD-133, `briefs/dot47-tang-giua-va-bong.md` |
| 2026-12-28 | Bóng to nhỏ, rõ mờ, đậm nhạt theo mặt nhận và độ cao, số mới (4.3) | GD-143, Lead 2026-12-28 |
