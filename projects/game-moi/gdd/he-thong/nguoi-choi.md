# GDD hệ thống: Người chơi (nhân vật ngoài không gian và trong trạm)

Project: game-moi | Chủ sở hữu: gd-character | Trạng thái: viết lại 2026-12-23 theo gói bàn giao 22/12/2026 (đợt 14) | Nguồn: `../00-khung-game.md` (K1 đến K4, K22, K26, K27, K30, K32, C1 đến C10), `../../config/DecisionRegister.csv`, `../../nguon/goi-2212/06-Expedition-Detailed-Design.md`, `../../config/ReferenceValues.csv`, `../../config/TBD-Register.csv`, `../../config/Master-Config-Specification.md` (CFG-02, CFG-05)

## Tóm tắt

Người chơi là một người sống sót mặc bộ đồ không gian. Ngoài không gian họ bay 8 hướng trên một mặt phẳng với quán tính nhẹ, ngắm độc lập với hướng bay, tiêu một chỉ số duy nhất là Oxy (vừa là thời gian vừa là sinh lực), mang đồ trong Cargo giới hạn bằng kg và cầm 4 ô Toolbelt. Ở trạm họ đi bộ 8 hướng trên mặt bằng isometric. File này giữ luật điều khiển, Oxy, ngạt và cứu, Cargo, Toolbelt, kéo vật, thoát chuyến và nâng cấp bộ đồ. Sát thương, bắt sống và đòn đánh ở [combat-driftlife.md](combat-driftlife.md). Chỉ số vật phẩm và dụng cụ ở [vat-pham.md](vat-pham.md). Vùng, hazard và điểm sinh ở [map.md](map.md). Giá nâng cấp ở [kinh-te-tien-trinh.md](kinh-te-tien-trinh.md).

Nhãn trong file: LOCKED, PROTOTYPE, REFERENCE, PROPOSED, TBD như `../00-khung-game.md`. Ô chưa có số ghi TBD, không phải 0.

## Hiện hành

| Mục | Hiện hành | Nhãn, nguồn |
|---|---|---|
| Sinh lực | Chỉ có Oxy, không HP, stamina, nhiệt | LOCKED D-EXP-03 |
| Oxy ban đầu và sau một nâng cấp | 360 và 480 từ bản 148 (trước đó 330 và 450). Hao nền 1 điểm/giây, nhân theo quãng cách trạm (2.2) | LOCKED, Lead 2026-12-29 (GD-179) |
| Di chuyển | Quán tính có trợ lực, thả tay là tự hãm, không có nút phanh, ngắm độc lập | LOCKED D-EXP-01, bỏ phanh LOCKED (Lead 2026-12-29) |
| Tốc độ, gia tốc, giảm tốc | 4,8 u/s, 18, 16 u/s2 | Tốc độ PROTOTYPE, Lead giảm 20% ngày 2026-12-25, gia tốc REFERENCE (06 mục 2), giảm tốc 16 PROPOSED (GD-172) |
| Dash | 15 u/s trong 0,22 giây, tốn 4 Oxy, hồi 1,2 giây, miễn sát thương ở đầu | LOCKED D-EXP-23 (miễn sát thương), số REFERENCE |
| Cảnh báo Oxy | Theo ngưỡng, không tính đường về | LOCKED D-EXP-05 (cần đối chiếu nguyên văn, TBD-04) |
| Cargo | Chỉ giới hạn kg, mang đầy không bị phạt. 30 kg rồi 40 kg | LOCKED D-EXP-02, kg PROTOTYPE |
| Toolbelt | 4 ô cố định: 1 Plasma Tether, 3 tự chọn | LOCKED D-EXP-40 |
| Solo Oxy về 0 | Thất bại ngay | LOCKED D-EXP-06 |
| Co-op Oxy về 0 | Ngạt, đồng đội Chia Oxy hoặc tự tới vùng thoát | LOCKED D-EXP-06, D-EXP-60 |
| Thất bại | Chọn giữ đúng 1 đơn vị vật phẩm | LOCKED D-EXP-07 |
| Thoát chuyến | Recovery Corridor hoặc Recall Beacon | LOCKED D-EXP-08, D-EXP-45 |
| Nhóm | Ready cả nhóm mới đi, cả nhóm kết thúc mới dùng trạm | LOCKED D-EXP-56, D-EXP-65 |
| Nâng cấp | Tuyến tính. Suit, Oxy, Thruster, Cargo chung cả nhóm | LOCKED D-EXP-44, D-EXP-63 |

## Danh mục sơ bộ (để vai khác đọc)

Trục nâng cấp bộ đồ, chung cả nhóm (C3):

| Mã | Tên trục | Đổi gì | MVP (chương 1) |
|---|---|---|---|
| T-OXY | Oxy | Dung lượng Oxy | MVP, một mốc |
| T-VO | Suit | Chịu môi trường và giảm sát thương vào Oxy | MVP, một mốc |
| T-DAY | Thruster | Tốc độ, gia tốc, hồi chiêu Dash | MVP, một mốc |
| T-TUI | Cargo | Sức chứa kg | MVP, một mốc |

Trạng thái ngoài không gian: Bay, Dash, Kéo vật, Kích Recall, Trúng đòn, Ngạt, Đã chết, Đã thoát.

Thao tác: Bay, Dash, Ngắm, Dùng trang bị, Đổi ô Toolbelt, Nhặt, Thả, Tương tác, Kéo vật, Kích Recall, Chia Oxy, Dùng bình Oxy, Dùng Oxygen Cache, Trao đồ, Ping, Mở Cargo, Minimap và World Map.

Đơn vị: u là đơn vị thế giới (nhân vật cao 1 u), Oxy tính theo điểm (1 điểm bằng 1 giây hao nền), sức chứa tính bằng kg.

## 1. Mục đích với người chơi

- Cảm thấy: người sống sót giỏi nghề, điều khiển chuẩn. Mỗi giây ở ngoài và mỗi lần Dash đều trả bằng Oxy.
- Quyết định: nhặt thêm hay quay về (Oxy, kg), thoát ở Corridor hay tìm Recall Beacon, Dash hay bay, dùng bình ngay hay để dành, chia Oxy cho bạn hay giữ, thả món nào để lấy món khác, giữ đơn vị nào khi thất bại.
- Pillar: CP2 (Oxy là thời gian và sinh lực, Cargo giới hạn, thoát đúng chỗ), CP4 (nâng cấp tuyến tính), CP1 (đi xa hơn mỗi khi nâng cấp).
- 30 giây đầu: ra khỏi cửa khí, đẩy phím thấy nhân vật đáp ngay, buông phím thấy trôi một đoạn ngắn rồi tự hãm và dừng, ngắm một mảnh phế liệu, bấm nhặt, thấy kg tăng và thanh Oxy tụt đều.
- Ý đồ cảm giác: trôi nhẹ nhưng dừng đúng chỗ muốn. Đẩy là đi, buông là trôi một đoạn ngắn rồi tự dừng.
- Thứ kết thúc chuyến là Oxy hay Cargo tùy hoạt động, không để một giới hạn quyết định mọi chuyến (LOCKED D-EXP-67). Chuyến chương 1 nhắm 4 đến 6 phút (LOCKED D-EXP-66).

## 2. Luật

### 2.1 Di chuyển ngoài không gian

1. Bay 8 hướng: bàn phím W A S D cho 8 hướng rời rạc (chéo được chuẩn hóa), tay cầm dùng cần analog. Đi chéo không nhanh hơn. Hướng tính trên mặt phẳng X Z theo trục màn hình của camera isometric (mục 2.7b). Không có trục độ cao (LOCKED D-EXP-45, khung mục 1).
2. Ngắm độc lập với hướng bay: chuột hoặc cần phải quyết hướng bắn, bay lùi vẫn bắn tới trước được (LOCKED D-EXP-01). Thân quay theo hướng bay, rê chuột không làm người xoay (LOCKED, Lead 2026-12-24). Chỉ khi dùng trang bị thì thân quay về phía con trỏ (tay cầm: hướng cần phải) và giữ thêm 0,4 giây sau khi thôi dùng rồi mới quay lại theo hướng bay (0,4 giây PROPOSED). Đứng yên thì giữ hướng quay cuối.
3. Đẩy là gia tốc ngay, không độ trễ nạp lực. Đẩy ngược hướng đang trôi thì gia tốc nhân 1,5 để đảo chiều gọn (REFERENCE).
4. Thả tay là tự hãm (LOCKED, Lead 2026-12-29): buông phím hay cần thì giảm tốc 16 u/s2 (PROPOSED, chỉnh khi chơi thử). Từ tốc độ tối đa bậc 0 dừng sau 0,3 giây và đi thêm 0,72 u (tính ở 4,8 u/s). Không tốn Oxy. Lúc buông, động tác hãm tự chạy: chân văng tới trước, thân ngả ngược, vòi đẩy phụt ngược một nhịp, tiếng xì ngắn. Mạnh nhẹ theo tốc độ lúc buông, trôi chậm thì không diễn, bấm hướng mới thì ngắt ngay.
5. Không có thao tác phanh (LOCKED, Lead 2026-12-29): không nút trên điện thoại, không phím Space, không nút LT, không trạng thái Phanh. Cần dừng gấp thì đẩy ngược hướng đang trôi (luật 3). Space và LT để trống. Choáng, luồng khí đẩy và dòng cuốn ở rìa giữ số riêng và không diễn hãm.
6. Dash (Shift trái hoặc RB): lao 15 u/s trong 0,22 giây (đi khoảng 3,3 u) theo hướng đang đẩy, đứng yên thì theo hướng thân đang quay (luật 2). Tốn 4 Oxy, hồi 1,2 giây ở bậc 0, tính từ đầu cú Dash (PROPOSED, log GDM 130). Chỉ Dash được khi Oxy lớn hơn chi phí Dash, không đủ thì bấm nghe tiếng báo và không Dash (PROPOSED, log GDM 130). Khoảng đầu cú Dash miễn sát thương (mốc thử 0,2 giây), không né trọn cả thời gian (LOCKED D-EXP-23, số REFERENCE). Dash xong thì vận tốc cắt về tốc độ tối đa theo hướng đó rồi giảm tốc như thường (REFERENCE). Dash tốn 4 Oxy cho 3,3 u, bay thường 4,8 u tốn 1 Oxy, nên Dash để né và vào đúng điểm, không để đi đường dài. Bảng config: `DashProfile`.
7. Va chạm: nhân vật là hình tròn bán kính 0,4 u. Chạm tường thì mất thành phần vận tốc vuông góc và trượt dọc tường (PROTOTYPE `WallSlide`). Va tường không mất Oxy. Corner correction 0,25 u để không kẹt góc (PROTOTYPE).
8. Lực ngoài (vent, dòng đẩy của hazard, `map.md`) cộng vào vận tốc, phần do lực ngoài gây ra chặn ở 12 u/s (PROTOTYPE `ExternalForceSpeedCap`). Trần này không áp cho Dash, cũng không áp cho dòng đẩy ở rìa map: bay tự do 4 u ngoài rìa, rồi đẩy vào 18 u/s, lên lực trong 0,3 giây, đưa vào sâu 8 u, nhả lái ở 6 u (LOCKED, Lead 2026-12-24, số đang chạy ở `greybox-map.json` `MapBounds.OpenRim`, luật ở `map.md` 2.14).
9. Kẹt vào địa hình quá 2 giây thì tự đẩy ra điểm trống gần nhất (REFERENCE).
10. Tư thế ngoài không gian: lơ lửng, không đứng, không chân chạm sàn. Idle trôi nhấp nhô hình ảnh ±0,2 u, không đổi vòng va chạm. Khi bay thân nghiêng 10 độ theo hướng đẩy.
11. Nhân vật ở lớp L1 (lớp chơi) của hệ thống lớp sâu và không lặn xuống lớp khác. Độ cao chỉ là hình ảnh (LOCKED D-MAP-01, [do-sau-thi-giac.md](do-sau-thi-giac.md)).
12. Túi đầy không làm chậm, không giảm gia tốc, không tăng hao Oxy (LOCKED D-EXP-02). Chỉ kéo vật và trạng thái Ngạt làm giảm tốc.
13. Choáng (đòn hoặc hazard có ghi Choáng, `map.md`): không bay, Dash, dùng trang bị và không làm thao tác giữ nào. Không nhặt được đồ. Vẫn trôi theo đà và giảm tốc 12 u/s2 (số riêng của Choáng, không diễn hãm), vẫn xoay ngắm, vẫn ping được, vẫn hao Oxy (PROPOSED, log GDM 132, 134).
14. Bị đẩy (lực ngoài) không phải trúng đòn nên không hủy thao tác giữ. Bị đẩy ra ngoài bán kính hủy của thao tác thì vẫn hủy (PROPOSED, log GDM 132).

Ví dụ: "Con Arc Eel lao tới, tôi Dash ngang, trượt qua đúng lúc răng nó khép, mất 4 Oxy thay vì một cú cắn."

### 2.2 Oxy (K1)

1. Oxy là thanh duy nhất của người chơi ngoài không gian, mỗi người một thanh riêng. Không có HP, stamina hay nhiệt (LOCKED D-EXP-03).
2. Hao nền 1 điểm mỗi giây suốt thời gian ở ngoài, kể cả đứng yên, đang hãm, khai thác hay giữ phím (REFERENCE `BaseConsumption`). Đang đứng ở trạm thì không hao.
2b. **Càng xa trạm hao càng nhanh** (LOCKED, Lead 2026-12-29, GD-179, từ bản 148). Hao nền nhân hệ số theo quãng cách thẳng tới cửa khí Ember, áp cả lúc đi và lúc về:

| Quãng cách (u) | Tới 80 | 160 | 240 | 320 | 400 | Từ 480 |
|---|---|---|---|---|---|---|
| Hệ số | 1 | 1,05 | 1,1 | 1,15 | 1,2 | 1,25 |

   - Mốc gốc là 80, 240 và 480 u, giữa hai mốc nối thẳng nên không nhảy bậc ở ranh khu. Trong Station Cinder và mọi map nhánh, hệ số luôn là 1.
   - Chỉ nhân hao nền. Không nhân Oxy mất vì đòn, hazard hay Dash. Kéo vật và môi trường xấu nhân chồng lên hệ số này.
   - Suit cấp 1 bớt một nửa phần hao thêm: 1,25 còn 1,125, 1,1 còn 1,05 (PROPOSED).
   - HUD báo bằng dấu cạnh số mét, tính trên tổng hệ số thật sau khi Suit bớt, gồm cả kéo vật và môi trường: từ 1,1 một dấu, từ 1,2 hai dấu. Chưa có Suit thì là từ 240 u và 400 u. Có Suit cấp 1 thì một dấu từ 400 u và không có hai dấu nếu chỉ do đi xa. Dấu báo và luật này phải bật cùng một bản.
   - Ví dụ: đứng ở 400 u hai phút thì mất 144 Oxy, ở cạnh trạm mất 120.
3. Hao môi trường: vùng môi trường xấu nhân hao nền. Hệ số tham chiếu: thường 1, xuống cấp 2,5, khắc nghiệt 4 (REFERENCE, `EnvironmentProfile`). Suit giảm hệ số này bao nhiêu là TBD (`SuitStats.EnvironmentResistanceProfileID`, TBD-19). Vùng đã mở luôn vào được, trang bị thấp chỉ làm đắt (LOCKED D-EXP-46). Một sự kiện không bị tính hai lần.
4. Cộng thêm theo hành động: Dash trừ 4 Oxy. Kéo vật nhân hao (mục 2.5). Trúng đòn hoặc chạm hazard trừ thẳng số Oxy của đòn đó sau khi Suit giảm. Số sát thương do `combat-driftlife.md` và `map.md` đặt. Phản ứng trúng đòn khác nhau theo loại đòn (LOCKED D-EXP-24, chi tiết TBD-14).
5. Oxy không âm và không vượt dung lượng.
6. Không tự hồi khi đứng yên (LOCKED D-EXP-04). Ngoài chuyến, về trạm thì bình giữ mức còn lại, người chơi tự bơm ở Cửa khí ([tram-va-cang.md](tram-va-cang.md) T39, LOCKED Lead 2026-12-30). Trong chuyến chỉ có ba nguồn, đều hữu hạn:

| Nguồn | Cách dùng | Số | Nhãn |
|---|---|---|---|
| Bình Oxy nhỏ mang theo | Giữ G 1,5 giây | Hồi 40, tối đa 2 bình mỗi chuyến, tổng hồi bằng bình không quá 25% dung lượng | REFERENCE (K26). Tỷ lệ 25% PROTOTYPE trong `OxygenConsumable` |
| Emergency Oxygen Cache trên map | Giữ E tại cache | Hồi 60, giữ 2 giây. Khi chơi một người, mỗi chuyến có bốn điểm, hai ở khu Giữa, hai ở khu Xa, mỗi điểm dùng một lần | Lượng hồi PROTOTYPE, còn lại PROPOSED. Co-op TBD-05 |
| Đồng đội chia | Giữ V (mục 2.3) | Xem mục 2.3 | TBD-05 |

7. Bình Oxy nhỏ: chỉ tự dùng. Hủy khi trúng đòn, thả phím hoặc Dash (bình chưa tiêu). Không dùng khi Ngạt (LOCKED D-EXP-06) hoặc khi Oxy đã đầy. Lần dùng chạm trần 25% hay dung lượng thì chỉ hồi phần còn lại và bình vẫn tiêu.
8. Cache: mỗi người giữ riêng, số lần hữu hạn. Cache dùng chung hay mỗi người một phần khi co-op là TBD-05. Cache do `map.md` đặt.
9. Cảnh báo theo ngưỡng dung lượng (LOCKED D-EXP-05, ngưỡng PROTOTYPE `OxyWarningProfile`). Game không vẽ đường về, không ước lượng Oxy cần để về, không ép rút (LOCKED D-EXP-05, D-EXP-49). Từ 50% Oxy có dấu chỉ hướng thẳng về (HUD-23 ở ux-ui.md, LOCKED Lead 2026-12-30). Người chơi tự chọn đường và tự quyết.

| Ngưỡng | Hiển thị | Âm |
|---|---|---|
| 50% | Hiện tam giác cảnh báo, cột Oxy có sọc | Một tiếng khi vừa chạm, không lặp (PROPOSED, log GDM 133) |
| 25% | Chữ "Oxy thấp", bốn góc màn viền vàng đứt nét | Bíp lặp mỗi 1,5 giây |
| 10% | Chữ "Sắp hết Oxy", viền màn hình đỏ theo nhịp, số to, thở dốc | Bíp lặp mỗi 0,7 giây |

10. Oxy chạm 0: Solo là thất bại ngay (mục 2.3.1). Co-op là Ngạt (mục 2.3.2). Chạm 0 khi chưa giữ xong Recall thì hủy Recall rồi xử như trên. Giữ xong đúng cùng lúc Oxy về 0 thì tính là đã thoát.

Ví dụ: "Còn đỏ nhấp nháy. Tôi nhìn bản đồ, hành lang về còn xa, Beacon gần hơn. Tôi bỏ mẻ quặng thứ ba."

### 2.3 Oxy về 0: thất bại, Ngạt, cứu (K2, K27, C6)

#### 2.3.1 Solo

1. Oxy về 0 là thất bại ngay, không có Ngạt (LOCKED D-EXP-06).
2. Màn chọn giữ đúng 1 đơn vị vật phẩm trong Cargo (một đơn vị, không phải cả chồng). Phần loot thường còn lại mất hẳn (LOCKED D-EXP-07). Cách chọn và thời gian chọn là TBD-06.
3. Không mất: trang bị đã sở hữu, nâng cấp, kho chung, Tally, ghi chép truyện. Không phí, không nợ. Vật nhiệm vụ không mất vĩnh viễn, lấy lại được (LOCKED D-EXP-07, `RespawnLostQuestItem`).
4. Đơn vị đã giữ vào kho khi nhóm kết thúc chuyến (Solo là ngay lúc đó). Nhân vật về trạm với bình 0, bơm ở Cửa khí trước chuyến sau (T39). Pha trong ngày đã dùng (K22).

```mermaid
stateDiagram-v2
  [*] --> Bay
  Bay --> ThatBai : Oxy về 0
  Bay --> DaThoat : tới Recovery Corridor hoặc Recall xong
  ThatBai --> Tram : chọn giữ 1 đơn vị
  DaThoat --> Tram : giữ toàn bộ Cargo
  Tram --> [*]
```

#### 2.3.2 Co-op (từ 2 người)

1. Oxy về 0 thì vào Ngạt. Đồng hồ Ngạt 12 giây (REFERENCE). Oxy đang 0 thì không hao thêm.
2. Khi Ngạt chỉ làm được ba việc: di chuyển, nhận Oxy, thoát ở vùng thoát (LOCKED D-EXP-06, `SuffocationAllowedActions`). Không dùng Tether hay vũ khí, không Dash, không bình Oxy, không Recall Beacon, không nhặt hay thả đồ, vật đang kéo tự rời (K27). Tốc độ còn khoảng 40% (REFERENCE).
3. Người Ngạt không bị AI nhắm tới và không nhận thêm sát thương (REFERENCE, khớp `combat-driftlife.md`).
4. Chia Oxy: một đồng đội còn Active đứng trong tầm 1,5 u giữ V, Oxy chảy liên tục từ người cho sang người nhận. Đồng hồ Ngạt chỉ dừng khi Oxy đang chuyển thật (LOCKED D-EXP-60). Thả phím, ra khỏi tầm, trúng đòn hoặc người cho chạm mức tối thiểu thì ngừng chảy và đồng hồ chạy tiếp từ số còn lại. Người nhận giữ số Oxy đã nhận (PROPOSED).
5. Người nhận đủ ngưỡng thoát Ngạt thì về Bay, được miễn sát thương 2 giây (REFERENCE). Ngưỡng thoát, tốc độ chia và mức Oxy tối thiểu của người cho là TBD-05. Số thử trong `PlayerRescueProfile`:

| Tham số | Số thử | Nhãn |
|---|---|---|
| Tầm chia (`ShareRange`) | 1,5 u | REFERENCE |
| Tốc độ chia (`ShareTransferRate`) | 10 điểm/giây | REFERENCE, chốt cuối TBD-05 |
| Ngưỡng thoát Ngạt (`RescueThreshold`) | 30 điểm | REFERENCE, chốt cuối TBD-05 |
| Người cho không xuống dưới (`DonorMinimum`) | 20 điểm | REFERENCE, chốt cuối TBD-05 |

6. Tự thoát: người Ngạt chạm Recovery Corridor trong 12 giây thì tính là thoát thành công, giữ toàn bộ Cargo (LOCKED D-EXP-06, 12 giây là REFERENCE, "vùng thoát". Điều kiện chi tiết TBD-05). Recall Beacon không dùng được khi Ngạt.
7. Đồng hồ về 0 thì chết. Người chết xem theo camera của đồng đội còn sống, không tương tác (LOCKED D-EXP-57). Tính là thất bại: chọn giữ 1 đơn vị như 2.3.1 (chọn ngay khi chết, PROPOSED, chi tiết TBD-06). Không hồi sinh giữa chuyến.
8. Cả nhóm chết hết thì chuyến kết thúc, mỗi người giữ đơn vị đã chọn.

```mermaid
stateDiagram-v2
  [*] --> Bay
  Bay --> Ngat : Oxy về 0
  Ngat --> Ngat : nhận Oxy, đồng hồ dừng khi đang chuyển thật
  Ngat --> Bay : đạt ngưỡng thoát ngạt
  Ngat --> DaThoat : chạm Recovery Corridor
  Ngat --> DaChet : đồng hồ về 0
  Bay --> DaThoat : Recovery Corridor hoặc Recall
  DaThoat --> XemCho : chờ cả nhóm
  DaChet --> XemCho : xem theo camera đồng đội
  XemCho --> Tram : người cuối cùng kết thúc
```

Ví dụ: "Bạn tôi về 0, tôi thả tay cho dừng sát bên, giữ V. Đồng hồ của cô ấy đứng. Tôi trúng một cú đâm, tay rời phím, đồng hồ chạy tiếp."

### 2.4 Cargo và Toolbelt (K3, K32)

#### 2.4.1 Cargo

1. Cargo giới hạn duy nhất bằng kg. Không giới hạn số ô, mang đầy không bị phạt (LOCKED D-EXP-02, D-EXP-41A). Sức chứa theo cấp ở mục 2.6.
2. Tài nguyên, mẫu chết và mẫu sống dùng chung một Cargo (LOCKED D-EXP-18). Vật nhiệm vụ nhỏ (như SMP-191) cũng vào Cargo và tính kg như món khác. Vật nhiệm vụ lớn phải kéo (như buồng ngủ đông) nằm ngoài Cargo, không tính kg (LOCKED D-EXP-62, mục 2.5). Cả hai loại không bao giờ mất vĩnh viễn. Trang bị ở Toolbelt không tính kg.
3. Giao diện danh sách, dài thì cuộn (PROPOSED 2026-12-26, thay lưới 6 x 4). Không xoay, không xếp hình. Trang bị hiển thị riêng phía trên lưới.
4. Xếp chồng: tài nguyên cùng loại gộp một ô, vật tiêu hao gộp được. Mẫu sống gộp theo loài và sao nhưng mỗi cá thể lưu loài, sao và kg riêng. Mẫu sống và mẫu chết không gộp với nhau.
5. Nhặt thủ công: ngắm hoặc đứng gần rồi bấm nhặt, không tự hút khi bay ngang (LOCKED D-EXP-09). Một lần bấm là đề xuất, tầm và thời gian nhặt TBD (`InventoryRules`).
6. Vượt kg thì không nhặt được, vật nằm nguyên tại chỗ, hiện "Đầy kg". Không mất gì.
7. Thả: người chơi thả từng món hoặc theo số lượng. Vật thả nằm tại chỗ tới hết chuyến của cả nhóm, ai cũng nhặt lại được, không tự biến mất (LOCKED D-EXP-41). Cách chọn đúng cá thể trong một chồng mẫu sống chốt cùng UI.
8. Đồ trong Cargo chỉ thành của trạm khi về tới nơi. Kho chung nhận khi cả nhóm kết thúc chuyến (K35).
9. Vật manh mối (tài liệu truyện) ghi vào Sổ tay ngay khi nhặt, không tính kg và không mất (REFERENCE, `vat-pham.md`).

Ví dụ: "Tôi còn 1 kg, gặp con 3 sao nặng hơn. Tôi thả chồng phế liệu ra, bắt con đó, rồi nhờ bạn lượm phế liệu."

#### 2.4.2 Toolbelt và trang bị

1. 4 ô cố định suốt game: ô 1 luôn là Plasma Tether, 3 ô còn lại tự chọn vũ khí hoặc dụng cụ, không tách quota theo loại (LOCKED D-EXP-38, D-EXP-40). Không có nâng cấp số ô.
2. Chọn Loadout ở trạm trong pha chuẩn bị. Ngoài không gian đổi ô đang cầm bằng phím 1 đến 4 hoặc bánh xe (D-pad trên tay cầm).
3. Bộ MVP: Plasma Tether, Stasis Gun, Plasma Rifle, Mining Drill, Thermal Cutter, Salvage Cutter (LOCKED D-C1-15). Mở dần: ban đầu Tether và Mining Drill, Thermal Cutter và Salvage Cutter mua ở thẻ Nâng cấp sau phiên bán đầu, Stasis Gun và Plasma Rifle từ Blueprint, nhiệm vụ hoặc khám phá (LOCKED D-C1-16). Containment Gun là Sau MVP. Chỉ số ở `vat-pham.md`, luật đánh ở `combat-driftlife.md`.
4. Trang bị phụ nạp đầy đạn miễn phí đầu mỗi chuyến, hết đạn thì không dùng được, nhặt đạn trên map. Đổi ô hay đổi trang bị không tự nạp lại (LOCKED D-EXP-21). Plasma Tether không giới hạn đạn.
5. Trang bị tìm thấy trong chuyến dùng được ngay và mang về thì sở hữu lâu dài (LOCKED D-EXP-39). Đề xuất: chỉ thành sở hữu lâu dài khi thoát thành công, thay trang bị cũ ngoài map thì quyền sở hữu món cũ vẫn ở trạm (PROPOSED, 06 mục 6).
6. Đổi chỗ ngoài map, trang bị trùng, cấp của trang bị nhặt được, và Keep One Item có áp cho trang bị mới hay không: TBD-16.
7. Unlock, Blueprint, công thức dùng chung cả nhóm. Trang bị chế được, quyền sở hữu, cấp nâng cấp và Loadout riêng từng người (LOCKED D-EXP-43). Mở công thức không tự phát trang bị cho người khác.
8. Dụng cụ không tốn Oxy. Trang bị đã sở hữu không mất khi thất bại.
9. Mọi trang bị cầm hai tay, trừ Bộ kích nguồn. Chỉ là dáng: tốc độ bay, Dash, ngắm và mọi thao tác không đổi (LOCKED hướng dáng, Lead 2026-12-25, `vat-pham.md` E7).
10. Plasma Rifle mỗi lần nhấn một phát (PROPOSED, `combat-driftlife.md` luật 37b).

#### 2.4.3 Plasma Tether: thao tác người chơi

1. Một hành động bắn vừa gây sát thương vừa tạo cơ hội bắt. HP về 0 trước khi bắt xong thì được mẫu chết (LOCKED D-EXP-16).
2. Giữ nút bắn và giữ ngắm, con kháng cự thì người chơi di chuyển theo nó. Không có thanh năng lượng hay minigame tách rời (LOCKED D-EXP-15).
3. Lệch ngắm hoặc quá tầm thì dây chuyển sang trạng thái không ổn định. Chỉnh kịp thì bắt tiếp, không kịp thì con vật thoát và phải bắn lại (LOCKED D-EXP-20). Thời gian cứu vãn, tầm, tốc độ bắn và ngưỡng bắt ở `combat-driftlife.md` (TBD-12).

### 2.5 Tương tác và kéo vật

| Thao tác | Đầu vào | Giữ | Tầm | Hủy khi | Ghi chú |
|---|---|---|---|---|---|
| Nhặt | E | Một lần bấm (đề xuất) | TBD | Cargo đầy kg | 2.4.1 |
| Mở Salvage Container | E giữ | Theo loại (TBD) | Theo `vat-pham.md` | Thả phím, rời tầm | Loại cần dụng cụ thì dùng Toolbelt (LOCKED D-EXP-10) |
| Khai thác, cắt | Giữ Dùng trang bị | Theo độ bền node | Theo dụng cụ | Thả phím, rời tầm | Luật ở `vat-pham.md` |
| Bắn bắt | Giữ Dùng trang bị (Tether) | Liên tục | Theo `combat-driftlife.md` | Thả phím, mất ngắm quá hạn | 2.4.3 |
| Kéo vật nhiệm vụ | E giữ | 0,4 giây | 1,5 u | E lần nữa để thả, Ngạt | Mục dưới |
| Kích Recall | F giữ | 5 giây | 1,5 u tới Beacon | Thả phím, trúng đòn, ra quá 2,5 u | 2.10 |
| Return to Station tại Corridor | E | Xác nhận (PROPOSED) | Trong Corridor | Rời Corridor trước khi xác nhận | 2.10 |
| Chia Oxy | V giữ | Liên tục | 1,5 u | Thả phím, rời tầm, trúng đòn, người cho chạm mức tối thiểu | 2.3 |
| Dùng Oxygen Cache | E giữ | 2 giây (PROPOSED) | TBD | Thả phím, trúng đòn | 2.2 |
| Dùng bình Oxy | G giữ | 1,5 giây | Bản thân | Trúng đòn, thả phím, Dash, Ngạt | 2.2 |
| Trao đồ | E giữ gần đồng đội, chọn món | 0,5 giây | 1,5 u | Một trong hai người Ngạt | REFERENCE. Cũng có thể thả cho bạn nhặt |
| Ping | T (mở vòng chọn) | Không | Toàn map | Hết 8 giây | REFERENCE, 4 loại: Tới đây, Cảnh báo, Cần Oxy, Tìm thấy. Tối đa 3 ping mỗi người |

Nhiều đích cùng trong tầm của E thì ưu tiên theo thứ tự (PROPOSED): lối map nhánh, vật cần kéo, cache, container, Trao đồ, vật rơi. Lối map nhánh: giữ E 1 giây (REFERENCE, khóa và điều kiện ở `map.md`).

Kéo vật nhiệm vụ (LOCKED D-EXP-62): nối bằng dây kéo vật lý ngoài Cargo, không chiếm kg. Đây không phải Plasma Tether. Một mình kéo được, thêm người thì nhanh hơn. Vật kéo MVP là buồng ngủ đông (`cot-truyen.md`). Số ở `TowProfile` (PROTOTYPE):

| Tham số | Số | Ghi chú |
|---|---|---|
| Tầm gắn, thời gian gắn | 1,5 u, 0,4 giây | |
| Chiều dài dây | 3 u | Độ cứng và giảm dao động TBD |
| Hệ số tốc độ 1, 2, 3, 4 người cùng kéo | 0,625, 0,80, 0,90, 0,95 (giữ tốc độ kéo một mình 3 u/s sau khi giảm tốc độ bay 20%, 2026-12-25) | 3 và 4 người là profile tương lai |
| Hệ số hao Oxy khi kéo | 1,25 | Áp cho người đang kéo |
| Dash khi kéo | Không | |
| Bán kính điểm tiếp nhận | 3 u | |

Vật kéo ở trong điểm tiếp nhận khi người cuối thoát thì tính là mang về. Người kéo Ngạt hoặc thoát mà vật còn xa thì vật nằm lại chỗ thả, người khác kéo tiếp được. Hết chuyến mà vật chưa về thì chuyến sau nó ở vị trí gốc (REFERENCE, khớp `cot-truyen.md`).

### 2.6 Nâng cấp bộ đồ (K30)

1. Mỗi trục là một đường thẳng, không nhánh, không phân điểm (LOCKED D-EXP-44). Chương 1 có một mốc đáng kể cho mỗi trục, chương sau không bị giới hạn (LOCKED D-C1-17).
2. Suit, Oxy, Thruster, Cargo nâng cấp chung cả nhóm: mua một lần, mọi người cùng lên (LOCKED D-EXP-63). Cấp vũ khí và dụng cụ riêng từng người, do `vat-pham.md`.
3. Nâng cấp làm ở Xưởng, có hiệu lực ngay, host trừ tài nguyên và Tally chung đúng một lần, không cần biểu quyết (LOCKED D-EXP-64, D-ST-03). Không nâng cấp giữa chuyến.
4. Giá và nguyên liệu ở `kinh-te-tien-trinh.md` và `vat-pham.md`.

| Trục | Bậc 0 | Bậc 1 | Bậc 2 | Bậc 3 | Bậc 4 |
|---|---|---|---|---|---|
| Oxy (dung lượng), từ bản 148 | 360 LOCKED (GD-179, trước là 330) | 480 LOCKED (GD-179, trước là 450) | 600 PROTOTYPE | 780 PROTOTYPE | 1000 PROTOTYPE |
| Cargo (kg) | 30 PROTOTYPE | 40 PROTOTYPE | 55 PROTOTYPE | 75 PROTOTYPE | 100 PROTOTYPE |
| Thruster: tốc độ, gia tốc | 4,8 u/s PROTOTYPE, 18 REFERENCE | 5,2 PROTOTYPE, 18 REFERENCE | 5,6, 22 REFERENCE cũ | 6,0, 24 REFERENCE cũ | Không có |
| Thruster: hồi Dash | 1,2 giây REFERENCE | 1,1 giây REFERENCE | 1,0 giây REFERENCE cũ | 0,9 giây REFERENCE cũ | Không có |
| Thruster: Oxy mỗi Dash | 4 REFERENCE | 4 REFERENCE cũ | 3,5 REFERENCE cũ | 3 REFERENCE cũ | Không có |
| Suit: bớt phần hao thêm do đi xa, từ bản 148 | 0% | 50% PROPOSED (GD-179) | Đặt khi làm chương 2 | Đặt khi làm chương 3 | Không có |
| Suit: giảm sát thương vào Oxy | 0% REFERENCE cũ | 10% PROPOSED (bản cũ 5%) | Đặt lại khi làm chương 2 (bản cũ 10%) | Đặt lại khi làm chương 3 (bản cũ 15%) | Không có |

- Bậc 2 trở lên là Sau MVP. Nhãn "cũ" nghĩa là giữ từ GDD trước 22/12, chưa kiểm với luật mới (TBD-19).
- Suit còn có hệ số chống hazard, chống đòn, kháng đẩy và nhãn môi trường phù hợp (`SuitStats`, PROTOTYPE, mặc định không giảm). Số Suit thực tế là TBD-19.
- Cấp Suit nên dùng cho từng dải (Sau MVP, REFERENCE): Vành đai ngoài 0, Vành đai trong 1, Vùng trung tâm 2, Cradle và Warden Rig 3. Cấp thấp vẫn vào được (LOCKED D-EXP-46).
- Một trục mỗi bậc tăng tốc độ tối đa dưới 9% để tay không phải học lại.

### 2.7 Điều khiển

| Hành động | Bàn phím và chuột | Tay cầm (bố cục Xbox) |
|---|---|---|
| Bay | W A S D, mũi tên là phím phụ | Cần trái |
| Ngắm (quay thân khi dùng trang bị, luật 2) | Con trỏ chuột | Cần phải, hỗ trợ ngắm nhẹ, thử 6 độ mỗi bên (PROPOSED, TBD-12) |
| Dùng trang bị, bắn | Chuột trái | RT |
| Đổi ô Toolbelt | 1 đến 4, bánh xe | D-pad trái và phải |
| Dash | Shift trái | RB |
| Tương tác, Nhặt, Kéo, Trao đồ, Cache, Về trạm | E | A |
| Kích Recall (giữ) | F | Giữ Y |
| Chia Oxy (giữ) | V | Giữ X |
| Dùng bình Oxy | G | D-pad xuống |
| Thả đồ | Trong màn Cargo | Trong màn Cargo |
| Mở Cargo | Tab | Back |
| Minimap, World Map | M | LB |
| Ping | T | D-pad lên |
| Menu | Esc | Start |

Mọi phím gán lại được, trừ Esc và Start. Chơi một mình tạm dừng được từ menu, từ 2 người không tạm dừng toàn cục (C7, REFERENCE). Mở Cargo và bản đồ không dừng thời gian. Màn Cargo, HUD và bản đồ ở [ux-ui.md](ux-ui.md) và `map.md`. Bản đồ chỉ hiện thứ đã khám phá, không chỉ đường (K28).

### 2.7b Điều khiển theo camera isometric

Camera Rotation (45, 45, 0), orthographic, cố định, người chơi không xoay được, dùng chung cho trạm, cảng và ngoài không gian. Phím đọc theo màn hình rồi xoay 45 độ sang mặt phẳng X Z. +X chạy lên phải, +Z chạy lên trái. Ember ở phía -X, góc dưới trái màn.

| Phím (cần trái) | Hướng trên màn | Vector đơn vị (X, Z) |
|---|---|---|
| W | Lên | (0,707, 0,707) |
| S | Xuống | (-0,707, -0,707) |
| D | Phải | (0,707, -0,707) |
| A | Trái | (-0,707, 0,707) |
| W + D | Chéo lên phải | (1, 0) |
| W + A | Chéo lên trái | (0, 1) |
| S + D | Chéo xuống phải | (0, -1) |
| S + A | Chéo xuống trái | (-1, 0) |

1. Phím nhấn được đọc theo màn rồi chuẩn hóa thành vector dài 1 trên mặt phẳng, nên mọi số tốc độ, gia tốc, giảm tốc, Dash tính theo u trên mặt phẳng.
2. Cần trái analog: xoay vector cần 45 độ, giữ độ lớn. Cần phải và chuột ngắm cũng tính hướng trên mặt phẳng.
3. Ngắm chuột: chiếu ngược con trỏ về mặt phẳng lớp 1 (độ cao 0). Với (dx, dy) là độ lệch px của con trỏ so với nhân vật (dy dương là xuống màn): dX = (dx / 67 - dy / 47,4) / 2 và dZ = (-dy / 47,4 - dx / 67) / 2 (số của camera size 5,7).
4. Dash không đẩy phím thì theo hướng thân đang quay (luật 2).

Tốc độ thấy trên màn 1080p (95 px mỗi u chiều cao, camera size 5,7, PROPOSED) ở 4,8 u/s:

| Đi theo | Px trên màn mỗi u | Px mỗi giây | So với ngang màn | Dash 3,3 u (px) |
|---|---|---|---|---|
| Ngang màn (A, D) | 94,7 | 455 | 1,00 | 313 |
| Trục X hoặc Z (hai phím) | 82,0 | 394 | 0,87 | 271 |
| Dọc màn (W, S) | 67,0 | 322 | 0,71 | 221 |

Mắt thấy đi dọc chậm hơn đi ngang dù tốc độ thật bằng nhau. Prototype đo bằng u, không bằng px. Quãng trôi sau khi thả 0,72 u ra 68 px ngang và 48 px dọc.

### 2.8 Trong trạm

1. Trạm một tầng, cụm module quanh trung tâm, nhìn bằng cùng camera (LOCKED D-C1-18, D-ST-06). Nhân vật đi bộ 8 hướng trên mặt phẳng, quay mặt theo hướng đi, không ngắm, không nhảy, không leo.
2. Đi bộ 1,4 u/s là mặc định, chạy 2,3 u/s khi người chơi tự bật: giữ Shift, nút Chạy trên điện thoại, giữ RB trên tay cầm (Lead 2026-12-29, GD-161, thôi tự chuyển sang chạy) (PROPOSED, Lead trả lại 5,5 rồi 3,0 u/s vì quá nhanh, 2026-12-25). Cảng trong giờ giao thương chạy 4,75 u/s ngay, bưng thùng còn 85%. Bước chân khớp quãng đường, chân trụ không trượt quá 0,05 u. Số ở `StationMovement`.
3. Trong trạm không có Oxy, không Ngạt, không sát thương, không dùng trang bị.
4. Kho, Xưởng, Shop, Giờ giao thương (cầm thành phẩm giao tàu và bảy hoạt động) theo [tram-va-cang.md](tram-va-cang.md). Người chơi làm tay toàn bộ ở MVP.
5. Người chơi không va chạm nhau, đi xuyên nhau.
6. Không ai dùng trạm khi còn người trong chuyến (LOCKED D-EXP-56). Chỉ khi người cuối cùng kết thúc thì trạm mở lại cho mọi người.

### 2.9 Đi chuyến, vào sau và rời phiên

1. Một ngày có tối đa một chuyến ở mỗi pha Sáng, Chiều, Tối (K22, LOCKED R02-DAY). Chuyến thất bại vẫn dùng mất pha. Luật ngày ở `../00-khung-game.md` mục 4.
2. Mọi người đang online bấm Ready thì mới xuất phát. Đi cả nhóm, về cả nhóm, không ai ở lại trạm (LOCKED D-EXP-56, D-EXP-65).
3. Thế giới giữ tối đa 4 nhân vật (4 slot màu), thuộc host (C1, C2). Người vào sau lấy preset trống đầu tiên theo thứ tự Việt, Niamh, Jonas, Mei (màu và slot đi theo preset), là người sống sót vớt về, đặt tên mới (`cot-truyen.md`, `ho-so-nhan-vat.md` luật 11). Trang bị ban đầu của người vào sau là Plasma Tether và Mining Drill (PROPOSED, theo D-C1-16), còn lại tự chế từ công thức chung. Bộ đồ theo cấp chung.
4. Người vào giữa lúc nhóm đang ở ngoài thì chờ tới khi chuyến kết thúc (C2, TBD-06).
5. Hết slot thì hiện "Phòng đầy". Host xóa nhân vật của người đã rời lâu để nhường slot (REFERENCE).
6. Mất kết nối giữa chuyến: giữ chỗ 15 giây, nhân vật đứng yên, bất tử, Oxy đóng băng (C10, LOCKED P-GDM-07, số trong `ExpeditionRules.ReconnectGraceDuration` còn TBD-06). Quá hạn hoặc khách chủ động rời thì tính là thất bại như K2, giữ 1 đơn vị (người chọn hay game tự chọn khi vắng mặt là TBD-06).
7. Host thoát hoặc chơi một mình thoát giữa chuyến: thế giới về điểm lưu gần nhất, đồ trong chuyến dở mất và pha đó vẫn tính đã dùng (C10, K23 REFERENCE).

### 2.10 Thoát chuyến (K4)

1. Chỉ thoát ở hai nơi hợp lệ, không thoát từ vị trí bất kỳ (LOCKED D-EXP-08, D-EXP-45).
2. Recovery Corridor: hành lang dọc rìa gần bãi vỡ, không phải một cửa. Vào bất kỳ đâu trong hành lang, xác nhận Return to Station rồi chuyển cảnh ngắn (cách xác nhận là PROPOSED, 06 mục 7). Từ lúc xác nhận thì tính là đã thoát: Oxy ngừng hao, không nhận sát thương. Xác nhận đúng khung Oxy về 0 vẫn tính là thoát, giữ toàn bộ Cargo (PROPOSED, log GDM 129). Bề rộng hành lang và thời gian chuyển cảnh TBD (TBD-07).
3. Recall Beacon (số REFERENCE, `ExtractionProfile`): chương 1 có 3 điểm mỗi chuyến (PROPOSED), một ở khu Giữa, hai ở khu Xa, vị trí đổi, phát hiện trong 30 u rồi chia sẻ cho nhóm. Đứng trong 1,5 u, giữ F 5 giây, vẫn hao Oxy. Hủy khi thả phím, trúng đòn hoặc ra quá 2,5 u. Dùng được nhiều lần, mỗi người kích riêng.
4. Mỗi người trong nhóm được thoát bằng lối khác nhau (LOCKED D-EXP-58).
5. Người thoát thành công giữ toàn bộ Cargo, ngừng hao Oxy, chờ hoặc xem đồng đội, không quay lại chuyến và không dùng trạm cho tới khi cả nhóm kết thúc (LOCKED D-EXP-59).
6. Chuyến kết thúc khi mọi người đã thoát hoặc chết. Khi đó kho chung nhận loot một lần, rồi mọi người về trạm.

```mermaid
flowchart TD
  A["Đang ở ngoài"] --> B{"Thoát ở đâu"}
  B -->|"Recovery Corridor"| C["Xác nhận Return to Station"]
  B -->|"Recall Beacon"| D["Giữ F 5 giây, vẫn hao Oxy"]
  C --> E["Đã thoát, giữ Cargo"]
  D -->|"xong"| E
  D -->|"trúng đòn, thả phím, ra quá 2,5 u"| A
  E --> F{"Còn ai ở ngoài"}
  F -->|"còn"| G["Chờ, xem đồng đội"]
  G --> F
  F -->|"hết"| H["Kho chung nhận loot, cả nhóm về trạm"]
```

## 3. Tham số

Số cuối nằm ở Master Config (CFG-02, CFG-05). Bảng này là số khởi điểm đang dùng.

| Bảng config | Trường | Khởi điểm | Nhãn |
|---|---|---|---|
| OxygenProfile | OxygenCapacity bậc 0 đến 4 | 360, 480, 600, 780, 1000. Bản 147 trở về trước bậc 0 và 1 là 330, 450 | LOCKED (bậc 0, 1, GD-179), PROTOTYPE (2 đến 4) |
| OxygenProfile | BaseConsumption | 1 điểm/giây | REFERENCE |
| OxygenDistance | Distance, ConsumptionMultiplier | 80 u: 1. 240 u: 1,1. 480 u: 1,25. Từ bản 148 | LOCKED (GD-179) |
| SuitStats cấp 1 | DistanceOxyReduction | 0,5. Từ bản 148 | PROPOSED (GD-179) |
| OxygenHudRule | OneMarkMultiplier, TwoMarkMultiplier | 1,1 và 1,2. Từ bản 148 | PROPOSED (GD-179) |
| OxygenProfile | PassiveRegen, CargoConsumptionMultiplier | 0, 1 | LOCKED |
| EnvironmentProfile | Hệ số thường, xuống cấp, khắc nghiệt | 1, 2,5, 4 | REFERENCE |
| OxyWarningProfile | Low, Critical, Emergency | 0,5, 0,25, 0,1 | PROTOTYPE |
| OxygenConsumable | RestoreAmount, UseHoldDuration, MaxCarryPerTrip | 40, 1,5 giây, 2 | REFERENCE |
| OxygenConsumable | TotalRestoreCapRatio | 0,25 | PROTOTYPE (K26) |
| OxygenConsumable | UsableWhenSuffocating | false | LOCKED |
| OxygenCache | RestoreAmount | 60 | PROTOTYPE, số minh họa |
| OxygenCache | UseDuration, UseLimitPerTrip, SpawnProfileID | 2 giây, 4 (tổng số điểm mỗi chuyến, mỗi điểm một lần), chưa có | PROPOSED, co-op TBD-05 |
| PlayerMovement | MaxMoveSpeed, Acceleration | 4,8, 18 (bậc 1: 5,2, 18) | REFERENCE |
| PlayerMovement | Deceleration (choáng, luồng, cú đẩy, giật súng) | 12 | REFERENCE |
| PlayerMovement | BrakeDeceleration (tự hãm khi thả tay) | 16 | PROPOSED |
| PlayerMovement | TurnSpeed | 1200 độ/giây, nửa vòng 0,15 giây (đang chạy trên bản web) | PROPOSED, TBD-03 |
| PlayerMovement | WallSlide, CornerCorrection, ExternalForceSpeedCap | bật, 0,25 u, 12 u/s | PROTOTYPE |
| PlayerMovement | CargoSpeedMultiplier | 1 | LOCKED |
| DashProfile | DashSpeed, DashDuration, DashCooldown, DashOxyCost | 15, 0,22, 1,2, 4 | REFERENCE |
| DashProfile | InvulnerabilityDuration | 0,2 giây | REFERENCE |
| PlayerRescueProfile | SuffocationDuration, SuffocationMoveMultiplier | 12 giây, 0,4 | REFERENCE |
| PlayerRescueProfile | ShareRange, ShareTransferRate, RescueThreshold, DonorMinimum | 1,5 u, 10, 30, 20 | REFERENCE, chốt TBD-05 |
| PlayerRescueProfile | PostRescueInvulnerability | 2 giây | REFERENCE |
| TowProfile | Xem mục 2.5 | | PROTOTYPE |
| CargoStats | CapacityKg bậc 0 đến 4 | 30, 40, 55, 75, 100 | PROTOTYPE |
| SuitStats | Hệ số chống hazard, combat, kháng đẩy | 1, 1, 0 | PROTOTYPE, giá trị theo bậc TBD-19 |
| InventoryRules | Cách hiển thị | Danh sách có cuộn | PROPOSED |
| InventoryRules | PickupInteractionRadius, Duration | TBD | TBD |
| InventoryRules | InventorySlotCapEnabled, DropDespawnWithinTrip | false, false | LOCKED |
| ToolbeltRules | SlotCount, MandatoryTetherSlots, SelectableSlots | 4, 1, 3 | LOCKED |
| ExpeditionRules | RetainedUnitCount | 1 | LOCKED |
| ExpeditionRules | ReconnectGraceDuration | 15 giây đề xuất | TBD-06 |
| ExtractionProfile | BeaconCount, phát hiện, kích, hủy, giữ | 1, 30 u, 1,5 u, 2,5 u, 5 giây | REFERENCE |
| ExtractionProfile | CorridorWidth, ReturnTransitionDuration | TBD | TBD-07 |

Tham số chỉ ở file này (REFERENCE, giữ từ GDD cũ): bán kính va chạm 0,4 u, đảo chiều 1,5 lần, tự gỡ kẹt 2 giây, tốc độ đi trong trạm theo mục 2.8. Đệm input Dash 0,12 giây là PROTOTYPE. Số camera ở `ky-thuat.md`.

Công thức:

| Tên | Công thức |
|---|---|
| Hao Oxy mỗi giây | hao nền x hệ số môi trường x hệ số kéo vật (1 hoặc 1,25) |
| Oxy mất thêm | chi phí Dash, hoặc sát thương đòn hay hazard sau khi Suit giảm |
| Trần hồi từ bình | 25% x dung lượng Oxy của người đó |
| Tốc độ tối đa thật | tốc độ bậc x hệ số kéo (1 nếu không kéo) x 0,4 nếu Ngạt |

Núm chỉnh chính: dung lượng Oxy (độ dài chuyến), kg (mang về bao nhiêu), thời gian Ngạt và tốc độ chia (độ khoan dung co-op). Chỉnh bằng sim và playtest (TBD-32).

## 4. Trường hợp biên

| Ca | Xử lý |
|---|---|
| Oxy về 0 đúng khung Recall hoàn tất | Recall thắng, tính là thoát (REFERENCE, thứ tự xử lý ở mục 6) |
| Đòn trúng đúng khung thao tác giữ hoàn tất (Recall, bình Oxy, cache) | Đã giữ đủ thời gian trong khung đó thì tính là xong, đòn xử sau. Recall xong là đã thoát nên không nhận đòn. Trúng khi chưa giữ đủ thì hủy (PROPOSED, log GDM 128) |
| Xác nhận Return to Station đúng khung Oxy về 0 | Tính là đã thoát, giữ toàn bộ Cargo (PROPOSED, log GDM 129) |
| Oxy về 0 do hao nền, không do đòn | Như mọi trường hợp về 0 |
| Solo, Oxy về 0 ngay sát Corridor nhưng chưa vào | Thất bại, không có Ngạt |
| Co-op, chỉ còn một người Active rồi người đó Ngạt | Vẫn có Ngạt, không ai chia được, chỉ còn cách tới Corridor (PROPOSED) |
| Người đã thoát muốn quay lại cứu | Không được (D-EXP-59) |
| Cả hai cùng Ngạt cạnh nhau | Không ai chia được (người cho phải còn Active), mỗi người tự tới Corridor |
| Hai người cùng chia cho một người | Cho phép, Oxy cộng dồn (PROPOSED, tốc độ chốt TBD-05) |
| Người cho chạm mức tối thiểu giữa lúc chia | Ngừng chảy, đồng hồ Ngạt chạy tiếp |
| Dùng bình khi Oxy gần đầy hoặc chạm trần 25% | Hồi phần còn lại, bình vẫn tiêu |
| Bị đánh giữa lúc dùng bình hay cache, chưa giữ đủ | Hủy, chưa tiêu |
| Cargo đầy, mẫu vừa bắt không vừa kg | Mẫu nằm lại tại chỗ như vật rơi (PROPOSED, chi tiết TBD-12) |
| Mở Cargo giữa lúc bị đánh | Không dừng thời gian, màn mở như lớp chồng |
| Thả đồ rồi chết | Đồ đã thả nằm lại cho đồng đội nhặt tới hết chuyến |
| Chết khi Cargo rỗng | Không có gì để giữ, bỏ màn chọn |
| Trang bị mới nhặt, thất bại | Chưa thành sở hữu (PROPOSED). Có giữ bằng 1 đơn vị được không là TBD-16 |
| Chết hoặc thất bại khi đang giữ vật nhiệm vụ không chọn giữ | Vật lấy lại được ở vị trí gốc |
| Thoát Corridor khi đang kéo vật ngoài bán kính tiếp nhận | Vật ở lại, hiện cảnh báo trước khi xác nhận (PROPOSED) |
| Nhặt cùng một vật hai người cùng lúc | Host xác nhận một lần, không nhân đôi |
| Rớt mạng đúng lúc Ngạt | Giữ chỗ, đồng hồ Ngạt dừng, quá hạn thì tính thất bại (C10) |
| Nâng cấp khi còn người trong chuyến | Không thể, trạm chỉ mở khi cả nhóm kết thúc |

## 5. Ràng buộc vật lý của luật

- Tốc độ tối đa ở mọi bậc không quá 8 u/s để mảnh bãi vỡ và lối hẹp còn đọc được (REFERENCE).
- Camera orthographic size 5,7 (PROPOSED) thấy 20,3 u theo ngang màn, 16,1 u theo dọc màn, 22,8 u theo trục X hoặc Z. Số chốt ở `ky-thuat.md`.
- Chia Oxy cần từ 2 người. Solo không có Ngạt, chỉ có thất bại.
- Ngạt luôn kết thúc: tổng thời gian đồng hồ chạy không quá 12 giây, phần dừng do chia Oxy bị giới hạn bởi Oxy của người cho.
- Mọi đường trên map về được Recovery Corridor không cần dụng cụ đặc biệt (PROPOSED, 06 mục 7, do `map.md` giữ).

## 6. Yêu cầu cho engineer / tool

Đầu vào: input (bay, Dash, ngắm, hành động), bậc bộ đồ chung, Loadout, danh sách vật phẩm với kg, TowProfile, profile Oxy. Đầu ra: vị trí, vận tốc, Oxy, Cargo, trạng thái, sự kiện.

Trạng thái người chơi: Active, Suffocating, Recovered, Dead, Exited (CFG-02). Exited không hao Oxy và không quay lại. Chỉ khi mọi người Dead hoặc Exited mới settle.

Thứ tự xử lý mỗi khung vật lý (REFERENCE): nhận input, cập nhật vận tốc, va chạm, tương tác giữ (Recall, Chia Oxy, bình, cache: giữ đủ thời gian thì hoàn tất ngay ở bước này), hao Oxy, áp sát thương (hủy thao tác giữ chưa đủ), kiểm Oxy về 0, kiểm đồng hồ Ngạt. Host quyết: trừ Oxy chia, Ngạt, chết, nhặt, thả, giữ 1 đơn vị, trừ kho và Tally đúng một lần.

| Sự kiện (gửi gd-tech cho Event Tracking) | Tham số |
|---|---|
| player_trip_start | player_id, slot, bậc bộ đồ, loadout, số người, pha |
| player_oxy_threshold | player_id, ngưỡng (50, 25, 10, 0), giây trong chuyến |
| player_oxy_restore | player_id, nguồn (bình, cache, chia), lượng hồi thật |
| player_oxy_share | từ, tới, điểm đã chuyển, thời gian đồng hồ dừng |
| player_suffocate_start, player_suffocate_end | player_id, kết thúc (cứu, tự thoát, chết) |
| player_dash | player_id, vị trí |
| player_hit | player_id, nguồn, Oxy mất |
| player_cargo_full, player_item_drop | player_id, vật, kg |
| player_recall_start, player_recall_end | player_id, hoàn tất hay hủy, lý do |
| player_extract | player_id, lối (corridor, beacon), Oxy còn, kg |
| player_fail | player_id, đơn vị giữ, giá trị mất |

- Số chỉnh được không build lại, nạp từ config (một profile cho mỗi bảng ở mục 3).
- Đổi luật thì đổi cùng lúc: GDD này, Master Config, tab Player, HUD (`ux-ui.md`), sim (`ky-thuat.md`).
- Đồng bộ co-op ở `ky-thuat.md`.

## 7. Yêu cầu cho art, UI, tutorial, audio

| Sự kiện | Hình | Âm | Text, tutorial | Ưu tiên |
|---|---|---|---|---|
| Bay | Bộ đẩy phụt ngược hướng, thân nghiêng 10 độ | Xì nhẹ theo tốc độ | "Bay" | Cao |
| Tự hãm khi thả tay | Chân văng tới, thân ngả ngược, phụt ngược một nhịp, mạnh theo tốc độ | Xì ngắn | Không có bài gợi ý | Cao |
| Dash | Vệt mờ, phụt lớn | Vút ngắn | "Dash tốn Oxy" | Cao |
| Oxy thấp | Thanh đổi màu theo ngưỡng 50, 25, 10 (không có vạch đủ để về), từ 50% có dấu chỉ về HUD-23 | Bíp theo ngưỡng | Gợi ý lần đầu ở 50%: câu T62 và dấu HUD-23 | Cao |
| Trúng đòn | Phản ứng khác nhau theo loại đòn, Oxy tụt thấy được | Theo đòn | Không | Cao |
| Ngạt | Viền tối, đồng hồ vòng, co người. Đồng đội thấy chỉ báo vị trí | Thở yếu, tim đập | "Chờ chia Oxy hoặc tới hành lang" | Cao |
| Chia Oxy | Dây sáng nối hai bộ đồ, hạt chạy theo chiều Oxy, đồng hồ đổi màu khi đang dừng | Tiếng nạp ấm | "Đang chia Oxy" | Cao |
| Thất bại | Màn chọn 1 đơn vị, phần còn lại mờ đi | Tiếng tắt dần | "Chọn một món giữ lại" | Cao |
| Xem đồng đội | Camera theo đồng đội, khung "Đang xem" | Âm nền nhỏ | Tên người đang xem | Cao |
| Nhặt, thả | Vật bay vào khi bấm, vật thả nằm lại có viền | Tick theo độ hiếm | "Bấm E để nhặt" | Cao |
| Cargo | Danh sách, thanh kg, cảnh báo đầy kg | Click | "Đầy kg, thả bớt" | Cao |
| Bình, Cache | Nâng bình lên cổ, thanh Oxy dâng, hiện số bình còn | Xì nạp ấm | "Hồi từ bình có trần" | Trung bình |
| Kéo vật | Dây kéo căng theo vật | Tiếng dây | "Giữ E để kéo" | Cao |
| Recall | Vòng nạp quanh Beacon | Bíp tăng dần 5 giây | "Giữ F" | Cao |
| Corridor | Dải sáng dọc rìa gần | Chuông nhẹ khi vào | "Về trạm" | Cao |
| Lơ lửng | Idle trôi ±0,2 u, chu kỳ 2 giây, không vòng dưới chân đứng | Xì rất nhẹ | Không | Cao |
| Bị lớp L0 che | Viền nét đứt màu slot theo silhouette, chỉ lộ phần bị che. Người chơi, đồng đội, cứu đồng đội luôn đọc được (LOCKED D-MAP-01) | Không | Không | Cao |
| Vòng tầm bay | Ellipse màu slot r 0,4 u trên lớp L1 (`do-sau-thi-giac.md`). Bỏ vạch thả 2026-12-29 | Không | Không | Trung bình |

Phản hồi bật tắt được từng lớp khi thử. Chi tiết art nhân vật ở [ho-so-nhan-vat.md](ho-so-nhan-vat.md) mục 7.

### 7c. Hướng quay nhân vật (model 3D)

Nhân vật người chơi là model 3D (LOCKED, Lead 2026-12-24), nên không có hướng vẽ sprite và không lật gương. Ngoài không gian model quay theo hướng bay, chỉ quay về con trỏ khi dùng trang bị (luật 2). Trong trạm model quay theo hướng đi (mục 2.8). Cách ghép model vào cảnh 2D ở `ky-thuat.md` luật 36c. Hướng ngắm thật vẫn đọc từ vạch ngắm.

## 7b. Cảm giác (game feel)

- Tham chiếu: Dave the Diver (điều khiển trực tiếp, Oxy tụt nhanh khi trúng đòn), Celeste (tha thứ ngầm: corner correction, đệm input).
- Phản tham chiếu: quán tính trôi 2 đến 3 giây, điều khiển trễ khiến Dash vào đòn, phạt khi mang nhiều.
- Đẩy tới gia tốc thấy được trong 1 khung, Dash phản hồi trong 2 khung, động tác hãm bắt đầu trong 1 khung sau khi thả. Camera theo `ky-thuat.md`.
- Trúng đòn rung nhỏ, Chia Oxy không rung, cảnh báo 10% dùng âm và viền.

## 8. Cách đo thành công và tiêu chí nghiệm thu

| Chỉ số | Mục tiêu | Nhãn |
|---|---|---|
| Thời gian chuyến chương 1 | 4 đến 6 phút | LOCKED D-EXP-66 |
| Chuyến thất bại, chơi cẩn thận và chơi tham | Dưới 5% và 15 đến 40% | LOCKED D-EXP-68 |
| Thứ kết thúc chuyến | Cả Oxy và kg đều xuất hiện, không cái nào chiếm mọi chuyến | LOCKED D-EXP-67 |

Tiêu chí nghiệm thu (gd-qa chấm đạt hoặc trả lại):

1. Người thử thả tay để dừng cách điểm đích tối đa 0,7 u ở trên 90% lượt.
2. Hành lang rộng 1,5 u dài 20 u: từ lượt thứ 3 trở đi ít nhất 90% lượt không chạm tường.
3. Không có trạng thái cụt: mô phỏng chuỗi Ngạt, chia, chết, thoát, rớt mạng thì luôn có đường ra.
4. Solo: Oxy về 0 không bao giờ vào Ngạt. Co-op: đồng hồ Ngạt chỉ đứng khi có Oxy chuyển, thả V thì chạy tiếp ngay.
5. Thất bại giữ đúng 1 đơn vị, 0 Tally, 0 trang bị sở hữu, 0 nâng cấp bị mất.
6. Cargo đầy không đổi tốc độ, gia tốc hay hao Oxy. Vượt kg không nhặt được.
7. Vật thả còn nguyên tại chỗ tới khi cả nhóm kết thúc.
8. Bình Oxy: tổng hồi trong chuyến không vượt 25% dung lượng, không dùng được khi Ngạt.
9. Không ai dùng được trạm khi còn người Active hoặc Suffocating.

## 9. Lệch khỏi tham chiếu (Dave the Diver)

| Mục | Dave the Diver | Mình lệch | Lý do |
|---|---|---|---|
| Oxy | Hao nhanh khi bị tấn công, hết thì dive kết thúc | Solo giống. Co-op có 12 giây Ngạt để cứu | LOCKED D-EXP-06, số REFERENCE |
| Thoát | Escape Pod giữ 6 giây | Recovery Corridor dọc rìa, Recall Beacon giữ 5 giây | LOCKED D-EXP-45, số REFERENCE |
| Quá tải | Bơi chậm khi quá tải | Không phạt, chỉ chặn nhặt khi vượt kg | LOCKED D-EXP-02 |
| Co-op | Không có | Chia Oxy, thả và trao đồ, kéo chung, ping | Khung C1 đến C10 |
| Né | Không có Dash tốn Oxy | Dash 4 Oxy, miễn sát thương ngắn | LOCKED D-EXP-23, số REFERENCE |

## 10. Câu hỏi mở

| # | Câu hỏi | Đề xuất | Mã |
|---|---|---|---|
| 1 | Greybox tốc độ, gia tốc, giảm tốc khi thả, trượt tường, Dash và i-frame có đúng tay không | Dựng prototype với số mục 3 | TBD-03 |
| 2 | Nguyên văn D-EXP-05 (Basic Warning hay có ngưỡng ước lượng đường về) | Giữ Basic Warning như sổ quyết định | TBD-04 |
| 3 | Tốc độ chia, ngưỡng thoát Ngạt, mức tối thiểu người cho, cache (số, lượng, thời gian, chung hay riêng), nhiều người cùng chia | Thử 10, 30, 20 trước | TBD-05 |
| 4 | Người Ngạt thoát ở Corridor cần điều kiện gì (chạm là đủ hay phải xác nhận) | Chạm là đủ, không xác nhận | TBD-05 |
| 5 | Màn chọn giữ 1 đơn vị: thời gian chọn, mặc định khi hết giờ, khi vắng mặt. Vào giữa chuyến, nối lại | Mặc định món giá trị cao nhất, giữ chỗ 15 giây | TBD-06 |
| 6 | Đổi trang bị ngoài map, trang bị trùng, cấp của trang bị nhặt, giữ 1 đơn vị có áp cho trang bị không | Chỉ sở hữu khi thoát, trùng thì không tạo bản thứ hai | TBD-16 |
| 7 | Suit giảm hệ số môi trường bao nhiêu theo bậc | Bậc đủ thì về 1, thiếu thì theo hệ số profile | TBD-19 |
| 8 | Master Config ghi 10, 30, 20 là REFERENCE còn khung ghi mức chia và ngưỡng là TBD-05 | File này coi là số thử, chốt cuối TBD-05 | TBD-05 |

## Co-op 1 đến 4 người

Mọi luật đúng với 1 đến 4 người, thêm người là thêm tay (C1, C4). MVP là Solo và 2 người.

| Mục | 1 người | 2 người (MVP) | 3, 4 người (Sau MVP) |
|---|---|---|---|
| Oxy | Riêng, về 0 là thất bại | Riêng, có Ngạt và Chia Oxy | Như 2 người |
| Cargo, Toolbelt, cấp trang bị | Riêng | Riêng | Riêng |
| Kho, Tally, Blueprint, truyện, bản đồ | Chung | Chung | Chung |
| Suit, Oxy, Thruster, Cargo | Chung, mua một lần | Chung | Chung |
| Kéo vật | 0,50 | 0,65 | 0,80, 0,95 |
| Tạm dừng | Được | Không | Không |
| Xuất phát | Một mình Ready | Cả hai Ready | Mọi người online Ready |
| Kết thúc | Thoát hoặc thất bại | Cả nhóm thoát hoặc chết | Như 2 người |
| Rời hoặc rớt | Về điểm lưu | Khách: thất bại sau 15 giây. Host: về điểm lưu | Như 2 người |

Số người đổi mật độ, HP, Capture Resistance, boss và số tàu bằng hệ số riêng ở hệ thống khác (LOCKED D-EXP-51, D-EXP-61). Không số nào ở mục 3 đổi theo số người.


## Lịch sử thay đổi

| Ngày | Thay đổi | Lý do | Ai |
|---|---|---|---|
| 2026-11-20 | Bản đủ đầu tiên | GD-023 | gd-character |
| 2026-11-20 | Khớp lượt 1b: K2 ngoại lệ (vật manh mối, vật nhiệm vụ), C9, Solace là mồi, gỡ dấu chờ các vai đã có file, đai dụng cụ 3, 4, 5 ô, đơn vị Khối | GD-023 1b | gd-character |
| 2026-11-20 | Lượt 2b: túi 80, 100, 126, 168, 216 Khối, bình 330, 450, 600, 780, 1000, ghim lồng mẫu giữ con sao cao nhất, C5 30 giây, mục tiêu bị kéo về hai mức, đổi ID theo gd-items (bỏ TOL-101) | GD-023 2b, log 54 đến 60 | gd-character |
| 2026-11-20 | Đợt 4 sau GD-031: C10 và K23 thay "Về an toàn giữ nguyên túi" khi thoát hoặc mất kết nối, K26 trần CON-101 kèm thao tác Dùng vật tiêu hao (phím G), K27 cấm trao và thả đồ khi ngạt, K22 tối đa 2 chuyến mỗi ngày, bảng phím khớp ux-ui (Q, M, J, Tab, ghim R3), Lướt và trần 12 u/s, Oxy chạm 0 giữa Recall, thả vật 30 giây, gỡ mọi dấu chờ, sửa số lỗi nhẹ | GD-023 Đ4 | gd-character |
| 2026-11-20 | Đợt 9 lượt giao thương kiểu Dave (GD-051): bỏ luật mang kiện và 3 hàng tốc độ mang kiện theo cỡ, thay bằng mang 1 thùng, tốc độ không đổi, không khiêng chung, không đặt xuống, nhặt giao bằng E hoặc Space, giữ E 1 giây bơm khí, bấm chuột tự chạy tới. Người về sớm (C9) chế trước ở xưởng, bỏ đóng kiện trước | Lead chốt giờ giao thương theo khung bán sushi của Dave | gd-character |
| 2026-11-23 | Sửa câu văn theo đánh giá humanizer (production/reports/2026-11-23-humanizer-gdd.md): bỏ lịch sử trong thân luật, phủ định thừa, câu chốt lặp. Không đổi luật, số, ID. Thang cũ túi 20 Khối, bình 300 làm gần 100% chuyến kết thúc vì đầy túi, chương 1 chỉ dài khoảng 1,5 phút nên đã đổi (log 54) | Đánh giá humanizer GDD | gd-character |
| 2026-11-23 | Theo rà chéo Sheet nhóm B (qa/2026-11-23-ra-cheo-B.md): mục 2.7 ghi rõ mọi phím gán lại được trừ Esc và Start, khớp ux-ui.md mục 2.9. Không đổi luật | Đánh giá humanizer GDD | gd-character |
| 2026-11-23 | GD-072: góc nhìn top-down 45 độ. Trạm đi 8 hướng trên mặt bằng thay đi ngang và leo thang, bỏ tham số tốc độ leo thang 3,5 u/s (không còn thang), thêm mục 7c hướng sprite. Số khác giữ nguyên | Lead chốt Art 2026-11-23 | gd-character |
| 2026-11-23 | Mục 9: dòng Túi đồ ghi Dave cũng bơi chậm khi quá tải (B2, B6), khác thật là phạt thêm Oxy. Dòng Oxy nhắc Sea People Bracelet (B1). Không đổi luật | Lead giao sửa 8 chỗ lệch mục 9 (production/reports/2026-11-23-teardown-dot12.md) | gd-research |
| 2026-12-20 | Đợt 11 camera isometric và lớp sâu (Lead chốt): camera Rotation (45, 45, 0) thay top-down. Thêm mục 2.7b (W lên màn hình là +X +Z, hướng chéo phím là đúng trục, phép tính tốc độ trên màn 648, 561 và 458 px/s, ngắm chuột chiếu về mặt phẳng), 2.1 điểm 11 và 12 (tư thế bay lơ lửng, ở lớp 1), 2.8 trạm trên lưới thoi, mục 5 vùng nhìn, mục 7 thêm hàng Lơ lửng, Bị lớp 0 che, Vòng tầm bay và vạch thả, 7c viết lại (đề xuất cách A, chưa chốt). Không đổi số tốc độ, Lướt, Oxy | Lead chốt 2026-12-20, brief đợt 11 | gd-character |
| 2026-12-20 | Đợt 11b sửa QA và môi trường đa dạng: L1 vùng nhìn là hình chữ nhật xoay 45 độ (mục 5, câu hỏi 5), L6 Lướt 3,3 u ngang màn hình 356 px, L7 vòng tầm bay r 0,4 u đã chốt (G) log 122, L8 "không vòng dưới chân đứng (không tính vòng tầm bay)". Không đổi số | QA đợt 11 | gd-character |
| 2026-12-20 | Đợt 12 Sơ cứu (Lead chốt): Sơ cứu (F, 3 giây, 1,5 u, người cứu từ 60 Oxy, người Ngạt nhận nửa Oxy người cứu, hủy khi thả phím, rời tầm, trúng đòn, Lướt) thay Chia Oxy làm cách cứu người Ngạt. Bỏ luật đồng hồ Ngạt dừng và ngưỡng 30 Oxy. V chỉ chia Oxy cho đồng đội còn tỉnh. Cập nhật 2.3, 2.5, 2.7, bảng trạng thái, tham số, biên, sự kiện, art, nghiệm thu, tự quyết. Nguyên văn theo `Player.tsv` | Lead chốt 2026-12-20, brief đợt 12 | gd-character |
| 2026-12-23 | GD-083 chốt thiết kế MVP, sửa chữ: hàng bảng cảnh báo "đủ về" lệch cột, biên thoát khi Ngạt thêm ca một mình và host (C10, K23), tiêu chí 5 thêm ca hết đồng hồ giữa lúc Sơ cứu, mức tăng tốc tối đa 8,3%, số sim chuyến mục 5. Không đổi luật | GD-083 | gd-character |
| 2026-12-23 | GD-081 lỗi Q3: vòng nạp Sơ cứu quanh người cứu theo `Assets.tsv`. GD-083 hàng 20: buồng chưa về trạm thì chuyến sau ở vị trí gốc, khớp `cot-truyen.md` luật 5 và checklist | gd-qa, gd-story | gd-character |
| 2026-12-23 | Bỏ số camera nhìn trước 1,5 u và trễ 0,15 giây: số camera chỉ ở `ky-thuat.md` mục 2.6, MVP không nhìn trước (log GDM 126) | GD-083 | gd-character |
| 2026-12-23 | Đợt 14: viết lại theo gói bàn giao 22/12. Bỏ Sơ cứu (cứu bằng Chia Oxy liên tục), bỏ ngạt khi Solo, bỏ ghim món (chọn 1 đơn vị lúc thất bại), túi Khối và phạt tải thành Cargo kg, đai dụng cụ 3 đến 5 ô thành Toolbelt 4 ô, nhặt tự động thành nhặt thủ công, đồ thả 30 giây thành nằm tới hết chuyến, cửa khí thành Recovery Corridor, bỏ vạch đủ về, đi cả nhóm về cả nhóm, thêm Oxygen Cache, spectator, dây kéo vật nhiệm vụ. Gỡ mã TOL-102, TOL-201, TOL-202, TOL-203, TOL-211, TOL-501, CON-102, CON-103, UPG-RACK, trục T-DUNGCU, mục Điểm tự quyết, Phản biện khung, Lệch cần vai khác sửa. Bỏ số sim cũ | GD-SRC-01, DecisionRegister, brief đợt 14 | gd-character |
| 2026-12-23 | GD-087: điền số thử chương 1 theo `config/chuong-1/`, chạy sim. Nhãn PROPOSED | Lead duyệt 11 đề xuất đợt 14 | GDM |
| 2026-12-23 | GD-091: ghi log GDM 128 đến 133 cho greybox, nhãn PROPOSED: thao tác giữ đủ thời gian thắng đòn cùng khung (đổi thứ tự xử lý ở mục 6, bỏ ca "đòn thắng Recall"), xác nhận ở Recovery Corridor cùng khung Oxy 0 là thoát, Dash cần Oxy lớn hơn chi phí và hồi tính từ đầu cú, Choáng và bị đẩy, bíp 50% chỉ một tiếng, Choáng giảm tốc như buông phím và không nhặt được | GD-088, log GDM 128, 129, 130, 132, 133, 134 | gd-character |
| 2026-12-23 | GD-092: người vào sau lấy preset trống theo thứ tự Việt, Niamh, Jonas, Mei thay cho slot trống thấp nhất | DECISIONS 2026-12-23 | gd-character |
| 2026-12-23 | Mục 2.4.1: bỏ câu "vật nhiệm vụ quản lý riêng". Vật nhỏ như SMP-191 vào Cargo và tính kg, vật kéo nằm ngoài Cargo, cả hai không mất vĩnh viễn | Log GDM 143 | gd-character |
| 2026-12-24 | Emergency Oxygen Cache: hai điểm mỗi chuyến, một ở Giữa, một ở Xa, mỗi điểm một lần | `map.md` mục 3.1, 3.8 | gd-world |
| 2026-12-24 | Emergency Oxygen Cache: bốn điểm mỗi chuyến, hai ở Giữa, hai ở Xa. Recall Beacon: ba điểm | `map.md` mục 3.7, 3.8 | gd-world |
| 2026-12-24 | Lead chốt sau khi bay thử: camera size 6,5 (2.7b và mục 5 tính lại), thân quay theo hướng bay và chỉ quay về con trỏ khi dùng trang bị (luật 2, 6, bảng phím), dòng đẩy rìa map không tính vào trần lực ngoài 12 u/s (luật 8) | DECISIONS 2026-12-24 | gd-tech |
| 2026-12-24 | Lead chốt nhân vật người chơi là model 3D: 7c bỏ số hướng vẽ sprite và lật gương, thay bằng model quay theo hướng | DECISIONS 2026-12-24 | gd-tech |
| 2026-12-24 | Camera size 5,7 (PROPOSED): công thức ngắm, tốc độ trên màn (2.7b, mục 5). Dáng đã dựng ghi ở `ho-so-nhan-vat.md` mục 7 | Lead thấy nhân vật nhỏ ở 6,5 | gd-tech |
| 2026-12-25 | GD-116: cầm hai tay, Plasma Rifle mỗi lần nhấn một phát (2.4.2). Tốc độ bay và Dash không đổi | Lead chốt dáng bảy vũ khí | gd-combat |
| 2026-12-29 | GD-172: bỏ phanh (nút, Space, LT, trạng thái). Thả tay tự hãm 16 u/s2 (từ 12), có động tác hãm. Tiêu chí dừng đúng chỗ đổi thành thả tay, cách đích 0,7 u | Lead 2026-12-29, đợt 74 | gd-character |
| 2026-12-29 | GD-179, từ bản 148: Oxy hao theo quãng cách trạm (2.2 ý 2b), bình 360 và 480, Suit cấp 1 bớt một nửa phần hao thêm, ngưỡng dấu báo trên HUD | Lead đồng ý, `production/reports/2026-12-29-gd179-oxy-va-do-toi.md` | gd-world |
| 2026-12-30 | GD-211: về trạm không tự đầy Oxy, bơm tay ở Cửa khí | Lead "Cho bơm tay" | gd-character |
