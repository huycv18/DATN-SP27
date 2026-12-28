# GDD hệ thống: Vật phẩm, công thức, sản phẩm bán, trang bị

Project: game-moi | Chủ sở hữu: gd-items | Trạng thái: viết lại 2026-12-23 theo gói bàn giao 22/12, chờ QA | Nguồn: `../../config/DecisionRegister.csv`, `../../nguon/goi-2212/`, `../00-khung-game.md` (K1, K3, K9, K19, K30, K31, K32, K35)

## Tóm tắt

Hệ thống này định nghĩa mọi thứ người chơi nhặt, khai thác, chế, mang và bán: tài nguyên, mẫu Driftlife, trang bị, công thức Xưởng, sản phẩm Fabricator và linh kiện động cơ. Nó nối Expedition với trạm: mỗi thứ mang về đều có chỗ dùng ở sửa khoang, chế, nâng cấp hoặc bán (K19). Phụ thuộc: [combat-driftlife.md](combat-driftlife.md), [map.md](map.md), [nguoi-choi.md](nguoi-choi.md), [tram-va-cang.md](tram-va-cang.md), [kinh-te-tien-trinh.md](kinh-te-tien-trinh.md).

## Hiện hành

- ID là khóa duy nhất. Tiền tố: RES tài nguyên thô, SLV điểm khai thác, SMP mẫu chết và loot boss, LIV mẫu sống, BPS mẫu sinh thiết, BIO sản phẩm nuôi, FED thức ăn nuôi, COM vật liệu tinh chế, CON vật tiêu hao, CGO sản phẩm bán, ENG linh kiện động cơ, BPR Blueprint, STY vật truyện, BNG buồng ngủ đông, TOL trang bị và chìa, UPG nâng cấp, RCP công thức.
- MVP (chương 1): 6 tài nguyên thô, điểm khai thác SLV-101 đến 105, 111, 112, 5 vật liệu tinh chế, 4 loài Driftlife (mẫu chết và mẫu sống riêng từng loài), 10 họ sản phẩm bán, 6 trang bị, 1 mốc nâng cấp mỗi track trang bị và Suit (D-C1-08, 12, 15, 17).
- Sau MVP: nội dung chương 2 đến 5 giữ ở mức REFERENCE.
- Số của chương 1 (kg, rơi, độ bền, công thức, giây chế, chỉ số trang bị) lấy từ [bộ số chương 1](../../config/chuong-1/README.md), nhãn PROPOSED trừ ô ghi khác. Số của chương 2 đến 5 chưa có (TBD-13, TBD-17, TBD-18, TBD-23).
- GTĐ là giá trị nội bộ để so sánh vật phẩm (RES-101 bằng 1,0), nhãn REFERENCE. Không phải Tally. Giá do [kinh-te-tien-trinh.md](kinh-te-tien-trinh.md) giữ.
- Đổi số chương 1 thì sửa CSV trong `config/chuong-1/`, rồi chạy `tools/dong-bo-chuong-1.mjs` để chép vào các bảng giữa dấu `<!--B:...-->` của file này và các tab Salvage, ITEM LIST, Recipe, Shop. Phần Sau MVP sửa tay. `sim/vat-pham.mjs` đã ngừng dùng.

## 1. Mục đích với người chơi

- Người chơi cảm thấy: nhặt được gì cũng biết để làm gì. Cargo tính bằng kg nên mỗi lần nhặt là một lựa chọn. Về trạm, vật liệu biến thành khoang sống lại, trang bị mạnh hơn hoặc hàng lên tàu.
- Quyết định chính: nhặt gì khi Cargo sắp đầy, hạ hay bắt sống, mang trang bị nào trong 3 ô tự chọn, dùng vật liệu để sửa, chế hay bán (K19).
- Phục vụ pillar: CP2 (giới hạn kg), CP3 (đánh đổi sửa, chế, bán), CP4 (nâng cấp tuyến tính).
- 30 giây đầu: bay tới mảnh vỡ trôi, bấm nhặt, thấy kg Cargo tăng. Khoan mạch quặng bằng Mining Drill. Giữ phím mở hòm kỹ thuật. Gặp Driftmoth thì bắn Plasma Tether.

## 2. Luật

### 2.1 Vật phẩm, Cargo và kho

| Nhóm | Chứa ở đâu | Tính kg | Khi chuyến thất bại |
|---|---|---|---|
| Tài nguyên thô, mẫu chết, mẫu sống, mẫu sinh thiết | Cargo trong chuyến, kho ở trạm | Có | Giữ đúng 1 đơn vị người chơi chọn, mất phần còn lại |
| Vật tiêu hao | Cargo, kho | Có | Như trên |
| Vật liệu tinh chế, linh kiện ENG, Blueprint | Kho | Có nếu nằm trong Cargo | Đã vào kho thì không mất |
| Vật nhiệm vụ, loot truyện của boss | Cargo | Có | Luôn lấy lại được |
| Vật manh mối | Tự ghi vào Sổ tay | Không | Không mất |
| Vật kéo (BNG) | Kéo bằng Tether, ngoài Cargo | Không | Theo map nhánh |
| Trang bị | Toolbelt hoặc sở hữu cá nhân | Không | Không mất |
| Sản phẩm bán (CGO) | Fabricator, tay người chơi, kho | Không có ngoài trạm | Không áp dụng |

**L1. Cargo (K3, D-EXP-18, 42. LOCKED).** Cargo chỉ giới hạn bằng kg. Tài nguyên, mẫu chết và mẫu sống dùng chung. Vượt kg thì không nhặt thêm được, vật vẫn nằm tại chỗ. Đầy Cargo không làm chậm và không tăng hao Oxy. Sức chứa tăng qua nâng cấp, mức tăng lớn hơn ở cấp cao, số ô hiển thị không đổi. Số kg theo cấp ở [nguoi-choi.md](nguoi-choi.md). Toolbelt, thả và nhặt lại đồ cũng ở file đó (K32).

Ví dụ: "Cargo còn 0,3 kg. Mảnh vỏ 0,5 kg không nhặt được, dây cáp 0,4 kg cũng không, bo mạch 0,3 kg thì vừa."

**L2. Cân nặng cá thể (D-EXP-36. LOCKED).** Cân nặng từng con khác nhau. Hình không to nhỏ theo cân, chỉ lệch cỡ ngẫu nhiên 0,88 đến 1,12 (LOCKED 2026-12-26). Mẫu chết và mẫu sống giữ loài và kg riêng từng cá thể, mẫu sống giữ thêm số sao. kg tính bằng gram nguyên ở runtime (I-CFG-07, PROPOSED).

**L3. Kho (K35, D-ST-01, 02. LOCKED).** Kho dùng chung cả nhóm, không giới hạn số lượng. Loot tự vào kho khi cả nhóm kết thúc chuyến. Tài nguyên xếp chồng, mẫu sống lưu riêng loài, sao, kg. Kho có tìm kiếm và lọc. Mẫu sống không hết hạn và là nguyên liệu của Fabricator. Luật cam kết nguyên liệu trước phiên bán ở [tram-va-cang.md](tram-va-cang.md).

**L4. Vật truyện (K2, K33).** Vật nhiệm vụ thật (loot Scrapmaw, mảnh lõi dẫn đường, mẫu mang dấu săn bắt, hộp ghi hành trình, bản đồ sao thật, gói tin mật) không bao giờ mất vĩnh viễn: mất trong chuyến thì xuất hiện lại ở nơi lấy (LOCKED với loot boss, D-EXP-32). Không tự phân bổ khi Craft Missing, không bán. Vật manh mối tự vào Sổ tay. Danh sách truyện và nơi đặt ở [cot-truyen.md](cot-truyen.md) và [map.md](map.md).

### 2.2 Nhặt, mở hòm và khai thác

```mermaid
flowchart LR
  A["Phát hiện nguồn"] --> B{"Loại nguồn"}
  B -->|"Phế liệu rời"| C["Bấm nhặt"]
  B -->|"Salvage Container"| D["Giữ phím mở"]
  B -->|"Node"| E{"Đúng dụng cụ và đủ bậc?"}
  E -->|"Không"| F["Không trừ độ bền"]
  E -->|"Có"| G["Mỗi hit trừ Mining Damage"]
  G -->|"Độ bền về 0"| H["Loot vật lý xuất hiện"]
  D --> H
  C --> I{"Còn đủ kg?"}
  H --> I
  I -->|"Có"| J["Vào Cargo"]
  I -->|"Không"| K["Nằm lại tới hết chuyến"]
```

**S1. Nhặt tay (D-EXP-09. LOCKED).** Phế liệu rời phải bấm tương tác mới nhặt, bay ngang qua không tự hút. Một lần bấm là thao tác đề xuất (PROPOSED).

**S2. Salvage Container (D-EXP-10. LOCKED).** Giữ phím tương tác để mở, không có minigame. Loại gia cố đòi đúng dụng cụ và bậc (SLV-112, 203, 303). Thả phím giữa chừng thì chưa mở. Mỗi hòm mở một lần mỗi chuyến, loot quay một lần (PROTOTYPE). Thời gian giữ TBD.

**S3. Node (D-EXP-11. LOCKED).** Node có độ bền. Mỗi hit của dụng cụ hợp lệ trừ Mining Damage. Độ bền về 0 thì node vỡ và loot rơi ra. Rời tầm giữa chừng thì độ bền đã trừ giữ nguyên trong chuyến đó (PROPOSED). Độ bền, Mining Damage, nhịp hit: TBD (TBD-13).

**S4. Hard gate (D-EXP-12. LOCKED).** Bậc dụng cụ thấp hơn độ cứng của node, hoặc sai loại dụng cụ, thì hit không gây Mining Damage. Người chơi phải thấy lý do ngay (dụng cụ nào, bậc mấy). Vùng đã mở vẫn vào được dù chưa khai thác được node cứng (K6).

Ví dụ: "Mũi khoan chạm mạch cobalt, tóe lửa rồi bật ra, màn hình ghi cần Drill bậc 2. Tôi nhớ chỗ này để quay lại."

**S5. Dụng cụ theo vật liệu (D-EXP-13. LOCKED).** Mining Drill cho khoáng. Thermal Cutter cho băng. Salvage Cutter cho xác gắn cứng.

**S6. Đồng khai thác (D-EXP-14. LOCKED).** Nhiều người đánh chung một node, damage cộng dồn. Loot không nhân theo số người. Loot dùng chung trên mặt đất, ai nhặt trước vào Cargo người đó, host xác nhận một lần để không nhân đôi (PROPOSED).

**S7. Sinh lại (K8. REFERENCE).** Node và hòm sinh theo chuyến, không sinh lại trong cùng chuyến, không cạn qua các ngày. Loot quay một lần mỗi nguồn theo một trong ba kiểu: chắc chắn, theo trọng số, theo xác suất độc lập (I-CFG-07, PROPOSED). Vị trí và mật độ do [map.md](map.md) giữ.

### 2.3 Mẫu Driftlife và phẩm cấp

**M1. Chết hay sống (K9, D-C1-11. LOCKED).** Cách bắt, sát thương và cứu vãn khi lệch ngắm ở [combat-driftlife.md](combat-driftlife.md). Kết quả về mặt vật phẩm:
- HP về 0 trước khi bắt xong: 1 mẫu chết của đúng loài đó. Không có mô sinh học dùng chung.
- Bắt được: 1 mẫu sống của loài đó, số sao theo HP còn lại.
- Cá thể không vào được Cargo vì quá kg: cách xử lý TBD (TBD-12).

**M2. Bốn cấp phẩm (D-C1-12 đến 14. LOCKED cấu trúc).** Mẫu chết thường, sống 1 sao, sống 2 sao, sống 3 sao. Sản phẩm làm ra mang đúng cấp của mẫu đầu vào. Cùng một model, chỉ đổi viền màu, sao và nhãn (I-C1-10, PROPOSED). Ở chương 1 cả bốn loài có đủ 4 cấp, Arc Eel cần Tether cấp 2 (LOCKED D-GDD-02). Loài của chương sau không mặc định có đủ.

<!--B:LONG-->
| Họ sản phẩm | Loài | Chết | Sống 1 sao | Sống 2 sao | Sống 3 sao | Nhãn |
|---|---|---|---|---|---|---|
| CGO-151 | Driftmoth | SMP-111 | LIV-111, HP dưới 30% | LIV-111, HP 30 đến dưới 70% | LIV-111, HP từ 70% | MVP |
| CGO-152 | Skitter Ray | SMP-112 | LIV-112, HP dưới 30% | LIV-112, HP 30 đến dưới 70% | LIV-112, HP từ 70% | MVP |
| CGO-153 | Sting Krill | SMP-113 | LIV-113, HP dưới 30% | LIV-113, HP 30 đến dưới 70% | LIV-113, HP từ 70% | MVP |
| CGO-154 | Arc Eel | SMP-114 | LIV-114, HP dưới 30% | LIV-114, HP 30 đến dưới 70% | LIV-114, HP từ 70% | MVP |
<!--/B:LONG-->

Ví dụ: "Con Skitter Ray còn hơn 70% HP khi dính tether, vào Cargo là 3 sao. Chiều nay tàu gọi Hàng Skitter Ray 3 sao thì tôi có sẵn nguyên liệu."

**M3. Sinh thiết và nuôi (Sau MVP, REFERENCE).** Loài cỡ L không bắt sống, lấy mẫu sinh thiết (BPS) bằng Kim sinh thiết. Nuôi Driftlife cho sản phẩm nuôi (BIO) và cần thức ăn (FED), luật khoang ở [tram-va-cang.md](tram-va-cang.md) (K16). Thức ăn làm từ mẫu chết bất kỳ loài của dải (PROPOSED).

**M4. Boss (K33, D-C1-10. LOCKED).** Scrapmaw chỉ có một cách thắng và rơi loot vật lý SMP-191, vật nhiệm vụ cần cho động cơ giai đoạn 1. BS-2 rơi SMP-291 (REFERENCE). BS-3 và BS-4 rơi linh kiện (RES-305, RES-401). BS-5 mở vật truyện STY-501 và STY-502 (REFERENCE).

### 2.4 Trang bị

**E1. Sáu trang bị MVP (D-C1-15. LOCKED).** Toolbelt cố định 4 ô: ô 1 luôn là Plasma Tether, 3 ô còn lại chọn vũ khí hoặc dụng cụ (K32). Containment Gun để Sau MVP.

<!--B:TOOL-->
| ID | Trang bị | Vai trò | Cách mở | Sở hữu | Track nâng cấp | Chỉ số trọng tâm | Nhãn |
|---|---|---|---|---|---|---|---|
| TOL-601 | Plasma Tether | Vũ khí mặc định: gây damage và bắt | Có từ đầu | Mỗi người, ô 1 bắt buộc | UPG-TET | Damage, Capture Power, tầm, nhịp | MVP |
| TOL-602 | Stasis Gun | Làm tê liệt, không sát thương | BPR-111 rồi mua ở thẻ Nâng cấp (UPG-STA-1), hoặc tìm thấy | Cá nhân | UPG-STA | Stasis Power, thời gian choáng, đạn | MVP |
| TOL-603 | Plasma Rifle | Vũ khí combat | BPR-112 rồi mua ở thẻ Nâng cấp (UPG-RIF-1), hoặc tìm thấy | Cá nhân | UPG-RIF | Damage, nhịp, đạn | MVP |
| TOL-604 | Mining Drill | Khai thác khoáng | Có từ đầu | Cá nhân | UPG-DRL | Mining Damage, nhịp, bậc | MVP |
| TOL-605 | Thermal Cutter | Khai thác băng | Mua ở thẻ Nâng cấp (UPG-THC-1), sau phiên bán đầu | Cá nhân | UPG-THC | Mining Damage, nhịp, bậc | MVP |
| TOL-606 | Salvage Cutter | Cắt xác gắn cứng, mở hòm gia cố | Mua ở thẻ Nâng cấp (UPG-SVC-1), sau phiên bán đầu | Cá nhân | UPG-SVC | Mining Damage, nhịp, bậc | MVP |
| TOL-607 | Containment Gun | Bắt loài chuyên dụng | TBD | Cá nhân | - | TBD | Sau MVP |
| TOL-401 | Bộ kích nguồn | Chìa mở cửa khóa nguồn ở Cinder | RCP-205 | Chung cả nhóm | - | - | MVP |
| TOL-402 | Máy cắt thân tàu | Chìa vào Cradle Interior | BPR-105, RCP-206 | Chung cả nhóm | - | - | Sau MVP |
<!--/B:TOOL-->

**E2. Mở khóa và sở hữu (D-EXP-22, 39, 43, D-C1-16. LOCKED).**
- Plasma Tether và Mining Drill có từ đầu, mỗi người một bộ.
- Thermal Cutter và Salvage Cutter: thẻ Nâng cấp bán cho cả nhóm sau phiên bán đầu (Lead 2026-12-28).
- Stasis Gun và Plasma Rifle: mở bằng Blueprint, nhiệm vụ hoặc khám phá. Ở chương 1 cả hai Blueprint nằm trong Station Cinder: BPR-111 ở phòng của Ingrid (C3), BPR-112 ở phòng của Linh (C5), nên ai đi hết truyện cũng gặp (LOCKED D-GDD-09). Mất trong chuyến thất bại thì Blueprint xuất hiện lại tại chỗ cũ (PROPOSED).
- Mở khóa một lần cho cả nhóm. Mỗi người tự mua hoặc tự tìm trang bị của mình. Người này mua không làm người kia tự có.
- Trang bị nhặt được trong chuyến dùng ngay và mang về để sở hữu lâu dài. Chỉ thành sở hữu khi thoát thành công, nhặt trùng món đã có thì không tự lên cấp (I-CFG-09, PROPOSED). Đổi chỗ, chuyển cho đồng đội, và có được chọn làm món giữ khi thất bại hay không: TBD (TBD-16).
- Trang bị đã sở hữu không có độ bền, không mất khi thất bại.

**E3. Đạn (D-EXP-21. LOCKED).** Plasma Tether không giới hạn đạn. Vũ khí phụ nạp đầy miễn phí đầu mỗi Expedition. Hết đạn thì không bắn được tới khi nhặt đạn trên map. Đổi ô không nạp lại. Số đạn đầu chuyến: Stasis Gun 6, Plasma Rifle 12. Mỗi hộp đạn nhặt được cho 2 và 4 (PROPOSED).

**E4. Nâng cấp tuyến tính (K30, D-EXP-44, D-C1-17. LOCKED).** Mỗi trang bị tăng cấp theo một đường, không chia nhánh, không phân điểm. Chương 1 mỗi track có một mốc đáng kể (lên cấp 2), chương sau có thể thêm cấp. Bốn món không có từ đầu thêm mốc mua món (bậc 0 lên 1), trả bằng Tally và vật liệu tinh chế, mua xong tự vào ô trống của Toolbelt. Cấp nâng cấp trang bị là của riêng từng người.

**E5. Chỉ số trọng tâm.** Plasma Tether theo cấp (PROTOTYPE, ReferenceValues). Cấp 2 là mốc chương 1, sát thương giữ 3 và nhịp giữ 0,8 như cấp 1, vì Lead chốt nâng cấp chỉ tăng sức bắt, tầm và cấp loài (LOCKED D-GDD-01, gói ghi 4 và 0,75). Cấp 3 đến 5 còn là số của gói, tăng tới 9 nên trái D-GDD-01. Làm chương 2 thì đặt lại: loài 10 HP muốn còn cửa 3 sao thì sát thương không được quá 3.

| Cấp | Damage mỗi hit | Capture Power | Tầm (u) | Nhịp bắn (giây) | Hệ số thời gian bắt | Capture Tier |
|---|---|---|---|---|---|---|
| 1 | 3 | 15 | 7 | 0,8 | 1,00 | 1 |
| 2 | 3 | 25 | 8 | 0,8 | 0,95 | 2 |
| 3 | 5 | 40 | 9 | 0,7 | 0,90 | 3 |
| 4 | 7 | 60 | 10 | 0,65 | 0,85 | 4 |
| 5 | 9 | 85 | 11 | 0,6 | 0,80 | 5 |

| Trang bị | Cấp 1 | Cấp 2 | Nhãn |
|---|---|---|---|
| Stasis Gun | Damage 0 (LOCKED). Tê liệt 3 giây, nhịp 1,0 giây, tầm 8 u, 6 đạn | Tê liệt 4 giây, nhịp 0,9 giây, tầm 9 u, 8 đạn | PROPOSED |
| Plasma Rifle | Damage 16, nhịp 1,5 giây, tầm 11 u, 12 đạn | Damage 20, nhịp 1,5 giây, tầm 11 u, 15 đạn | PROPOSED |
| Mining Drill, Thermal Cutter, Salvage Cutter | Mining Damage 10 mỗi 0,5 giây, tầm 2 u, bậc 1 | Mining Damage 16 mỗi 0,5 giây, tầm 2,5 u, bậc 2 | PROPOSED |

Stasis dùng lại được không giới hạn số lần (D-EXP-28). Hành vi trong combat và miễn nhiễm theo loài ở [combat-driftlife.md](combat-driftlife.md).

**E6. Chìa.** Bộ kích nguồn (TOL-401) mở cửa khóa nguồn trong Station Cinder. Máy cắt thân tàu (TOL-402, Sau MVP) mở vách vào Cradle Interior. Chìa là mở khóa chung, không chiếm ô Toolbelt, không cần mang theo (REFERENCE).

**E7. Dáng bảy món (LOCKED hướng dáng, Lead 2026-12-25, tờ dáng `art/C/20-vu-khi/hai-tay-v1.png`).** Mọi món cầm hai tay, trừ Bộ kích nguồn. Cầm hai tay không đổi tốc độ bay và Dash.

| Món | Dáng | Lúc dùng thấy gì (PROPOSED) |
|---|---|---|
| Plasma Tether | Súng phóng vác hông, ba ngón kẹp ở đầu | Luồng năng lượng bám con vật |
| Stasis Gun | Súng gây mê, nòng dài, bầu nén dưới nòng, kim có đuôi | Kim bay ra, cắm vào thân, tia điện lan từ kim |
| Plasma Rifle | Súng bắn tỉa, nòng dài, ống ngắm lớn, báng tì vai | Chớp nòng lớn, một tia mảnh thẳng |
| Mining Drill | Mũi khoan xoắn lớn | Mũi quay, đá vụn |
| Thermal Cutter | Lưỡi nung cán dài | Lưỡi đỏ rực, hơi nước |
| Salvage Cutter | Máy cưa đĩa có tấm chắn | Đĩa quay, tia lửa phun thành quạt, vết cắt dài dần |
| Bộ kích nguồn | Hộp nguồn xách tay, hai kẹp | Xách một tay, kẹp vào cửa khóa nguồn |

#### Giật lùi khi bắn

Ngoài không gian không có chỗ tựa chân, bắn là bị đẩy ngược lại. Mỗi súng một lực. Nguồn số: `config/chuong-1/RecoilProfile.csv` (PROTOTYPE, Lead đã chơi trên bản web đợt 26, Lead có thể chỉnh).

| Mỗi phát | Plasma Tether | Stasis Gun | Plasma Rifle |
|---|---|---|---|
| Người lùi ngược hướng bắn | 0,06 u (1,2 u/s) | 0,28 u (2,6 u/s) | 0,38 u (3,0 u/s) |
| Súng thụt về rồi trả lại | 0,08 u trong 0,12 giây | 0,16 u trong 0,25 giây | 0,19 u trong 0,30 giây |
| Thân ngả ra sau | 6 độ trong 0,2 giây | 16 độ trong 0,4 giây | 18 độ trong 0,45 giây |
| Rung màn hình riêng của súng | Không | Không | Không |

- Cột Plasma Rifle là số mới (PROPOSED, GD-116), chưa ai chơi thử. Quãng lùi tính như hai súng kia: bình phương lực đẩy chia cho hai lần độ hãm 12 u/s2. Bắn đều tay thì vẫn lùi trung bình 0,25 u mỗi giây như bản cũ.
- Người lùi là thật, có trong mô phỏng. Đang giữ phím bay thì lực đẩy còn một nửa. Đang Dash thì không lùi.
- Chặn ở vách như mọi chuyển động khác. Lùi sẽ đưa người vào sát hazard dưới 0,3 u thì bỏ phần lùi, giữ các lớp còn lại.
- Không làm lệch hướng ngắm, không ngắt thao tác, không tốn Oxy.
- Plasma Tether đang giữ luồng thì không giật theo nhịp. Khoan và cắt không lùi, chỉ rung tay.
- Bật Giảm chuyển động: tắt rung màn hình, giữ người lùi và súng thụt.

### 2.5 Công thức và Xưởng

**C1. Chế tức thời (K35, D-ST-03. LOCKED).** Tinh chế, chế vật tiêu hao và nâng cấp (kể cả mua trang bị) ở Xưởng xong ngay khi xác nhận, làm hàng loạt được (trừ trang bị, nâng cấp, sửa khoang). Không có hàng đợi và không chờ qua ngày. Giao dịch nguyên tử: host trừ đủ nguyên liệu rồi trả kết quả đúng một lần, thiếu một món thì không trừ gì.

**C2. Độ sâu chuỗi (D-ST-04. LOCKED).** Công thức cơ bản dùng tài nguyên thô. Công thức cao hơn dùng vật liệu tinh chế cộng thứ khác. Nâng cấp dùng vật liệu tinh chế cộng Tally (Lead 2026-12-28). Thẻ Chế chỉ còn tinh chế, vật tiêu hao và Bộ kích nguồn. Chuỗi Xưởng sâu nhất hiện là 2 bước (thô, tinh chế, thành phẩm).

**C3. Craft Missing (D-ST-04. LOCKED, chi tiết PROPOSED I-CFG-08).** Khi thiếu vật liệu tinh chế, bấm Craft Missing: xem trước kế hoạch gồm món sẽ tinh chế và nguyên liệu bị trừ, chọn nguyên liệu thay thế nếu công thức cho nhóm loài (gợi ý món GTĐ thấp trước), xác nhận một lần cho cả kế hoạch. Không tự lấy vật nhiệm vụ. Không đổi luật đạn.

Ví dụ: "Mua Stasis Gun thiếu hai thỏi sắt. Tôi bấm Craft Missing, thấy nó sẽ nung 4 quặng, đồng ý một phát là xong cả súng."

**C4. Công thức.** RCP-211 đến 214 là vật liệu của bốn mốc UPG-THC-1, SVC-1, STA-1, RIF-1. Nguyên liệu của Thermal Cutter và Salvage Cutter chỉ dùng thứ lấy được bằng tay, hòm và Mining Drill, theo điều kiện ở mục 5. Số lượng của chương 1 là PROPOSED.

<!--B:RECIPE-->
| Recipe ID | Tên | Nơi chế | Đầu vào | Đầu ra | Mở bằng | Nhãn |
|---|---|---|---|---|---|---|
| RCP-101 | Ép tấm thép | Xưởng | 3 x RES-101 | 1 x COM-101 | Cứu Ingrid, sửa Xưởng | MVP |
| RCP-102 | Bện dây dẫn | Xưởng | 3 x RES-102 | 1 x COM-102 | Cứu Ingrid, sửa Xưởng | MVP |
| RCP-103 | Luyện thỏi sắt | Xưởng | 2 x RES-103 | 1 x COM-103 | Cứu Ingrid, sửa Xưởng | MVP |
| RCP-104 | Phục hồi mạch | Xưởng | 2 x RES-104, 1 x RES-102 | 1 x COM-104 | Cứu Ingrid, sửa Xưởng | MVP |
| RCP-105 | Lọc băng | Xưởng | 2 x RES-105 | 1 x COM-105 | Cứu Ingrid, sửa Xưởng | MVP |
| RCP-131 | Nạp Bình Oxy nhỏ | Xưởng | 1 x COM-105, 1 x COM-101 | 1 x CON-101 | Cứu Ingrid, sửa Xưởng | MVP |
| RCP-205 | Chế Bộ kích nguồn | Xưởng | 8 x RES-101, 6 x RES-102, 2 x RES-104 | 1 x TOL-401 | Sau khi sửa Xưởng | MVP |
| RCP-211 | Mua Thermal Cutter | Xưởng, thẻ Nâng cấp | 2 x COM-101, 1 x COM-102 | 1 x TOL-605 | Phiên bán đầu, 150 Tally | MVP |
| RCP-212 | Mua Salvage Cutter | Xưởng, thẻ Nâng cấp | 2 x COM-101, 2 x COM-102 | 1 x TOL-606 | Phiên bán đầu, 150 Tally | MVP |
| RCP-213 | Mua Stasis Gun | Xưởng, thẻ Nâng cấp | 2 x COM-103, 1 x COM-104, 1 x COM-101 | 1 x TOL-602 | Blueprint Stasis Gun (BPR-111), 250 Tally | MVP |
| RCP-214 | Mua Plasma Rifle | Xưởng, thẻ Nâng cấp | 2 x COM-103, 2 x COM-104 | 1 x TOL-603 | Blueprint Plasma Rifle (BPR-112), 350 Tally | MVP |
| RCP-151 | Ép tấm hợp kim chịu nhiệt | Xưởng | 3 x RES-201 | 1 x COM-201 | Chương 2 | Sau MVP |
| RCP-152 | Luyện thỏi cobalt | Xưởng | 2 x RES-202 | 1 x COM-202 | Chương 2 | Sau MVP |
| RCP-153 | Chế mạch cảm biến | Xưởng | 1 x RES-204, 1 x COM-104 | 1 x COM-203 | Chương 2 | Sau MVP |
| RCP-154 | Pha dung dịch lạnh | Xưởng | 2 x RES-203 | 1 x COM-204 | Chương 2 | Sau MVP |
| RCP-161 | Ép tấm giáp Warden | Xưởng | 3 x RES-301 | 1 x COM-301 | Chương 3 | Sau MVP |
| RCP-162 | Mài phiến kính | Xưởng | 2 x RES-302 | 1 x COM-302 | Chương 3 | Sau MVP |
| RCP-163 | Cuộn plasma | Xưởng | 2 x RES-303 | 1 x COM-303 | Chương 3 | Sau MVP |
| RCP-164 | Nạp lõi nguội | Xưởng | 1 x RES-304, 1 x COM-204 | 1 x COM-304 | Chương 3 | Sau MVP |
| RCP-134 | Trộn Keo vá | Xưởng | 2 x COM-101, 1 x SMP-113 | 2 x CON-104 | Chương 3 | Sau MVP |
| RCP-135 | Lắp Cầu chì dự phòng | Xưởng | 1 x COM-104, 1 x SMP-114 | 2 x CON-105 | Chương 3 | Sau MVP |
| RCP-137 | Chế Kim sinh thiết | Phòng nghiên cứu | 1 x COM-104, 1 x COM-105 | 2 x CON-107 | Chương 2 | Sau MVP |
| RCP-171 | Pha thức ăn nuôi Vành đai ngoài | Khoang sinh quyển | 2 x mẫu chết bất kỳ loài của Vành đai ngoài | 4 x FED-101 | Chương 2 | Sau MVP |
| RCP-271 | Pha thức ăn nuôi Vành đai trong | Khoang sinh quyển | 2 x mẫu chết bất kỳ loài của Vành đai trong | 4 x FED-201 | Chương 2 | Sau MVP |
| RCP-371 | Pha thức ăn nuôi Vùng trung tâm | Khoang sinh quyển | 2 x mẫu chết bất kỳ loài của Vùng trung tâm | 4 x FED-301 | Chương 3 | Sau MVP |
| RCP-141 | Sao bản dữ liệu | Khoang liên lạc | 1 x COM-104 | 1 x CGO-131 | Chương 3 | Sau MVP |
| RCP-206 | Chế Máy cắt thân tàu | Xưởng | 1 x COM-301, 1 x COM-303, 1 x COM-104 | 1 x TOL-402 | BPR-105 | Sau MVP |
| RCP-207 | Ghép Lõi dẫn hướng rời bãi vỡ | Xưởng | 1 x STY-501, 1 x STY-401, 2 x COM-203 | 1 x ENG-105 | Chương 5 | Sau MVP |
| RCP-601 | Chế Hàng phế liệu | Fabricator | 4 x RES-101 | 1 x CGO-101 | Khám phá nguyên liệu | MVP |
| RCP-602 | Chế Hàng cáp | Fabricator | 4 x RES-102 | 1 x CGO-102 | Khám phá nguyên liệu | MVP |
| RCP-603 | Chế Hàng quặng | Fabricator | 2 x RES-103 | 1 x CGO-103 | Khám phá nguyên liệu | MVP |
| RCP-604 | Chế Hàng băng | Fabricator | 2 x RES-105 | 1 x CGO-104 | Khám phá nguyên liệu | MVP |
| RCP-609 | Chế Hàng đồ Trái Đất | Fabricator | 1 x RES-106 | 1 x CGO-109 | Khám phá nguyên liệu | MVP |
| RCP-613 | Chế Hàng nước tinh khiết | Fabricator | 1 x COM-105 | 1 x CGO-113 | Khám phá nguyên liệu | MVP |
| RCP-651 | Chế Hàng Driftmoth | Fabricator | 1 x SMP-111 hoặc LIV-111 | 1 x CGO-151 | Khám phá nguyên liệu | MVP |
| RCP-652 | Chế Hàng Skitter Ray | Fabricator | 1 x SMP-112 hoặc LIV-112 | 1 x CGO-152 | Khám phá nguyên liệu | MVP |
| RCP-653 | Chế Hàng Sting Krill | Fabricator | 1 x SMP-113 hoặc LIV-113 | 1 x CGO-153 | Khám phá nguyên liệu | MVP |
| RCP-654 | Chế Hàng Arc Eel | Fabricator | 1 x SMP-114 hoặc LIV-114 | 1 x CGO-154 | Khám phá nguyên liệu | MVP |
| RCP-711 | Chế Hàng cơ khí | Fabricator | TBD x COM-101 | 1 x CGO-111 | Theo chương | Sau MVP |
| RCP-712 | Chế Hàng điện tử | Fabricator | TBD x COM-102 | 1 x CGO-112 | Theo chương | Sau MVP |
| RCP-721 | Chế Hàng hợp kim | Fabricator | TBD x COM-201 | 1 x CGO-211 | Theo chương | Sau MVP |
| RCP-722 | Chế Hàng cảm biến | Fabricator | TBD x COM-203 | 1 x CGO-212 | Theo chương | Sau MVP |
| RCP-723 | Chế Hàng dung dịch lạnh | Fabricator | TBD x COM-204 | 1 x CGO-213 | Theo chương | Sau MVP |
| RCP-731 | Chế Hàng giáp | Fabricator | TBD x COM-301 | 1 x CGO-311 | Theo chương | Sau MVP |
| RCP-732 | Chế Hàng plasma | Fabricator | TBD x COM-303 | 1 x CGO-312 | Theo chương | Sau MVP |
| RCP-733 | Chế Hàng lõi nguội | Fabricator | TBD x COM-304 | 1 x CGO-313 | Theo chương | Sau MVP |
| RCP-741 | Chế Hàng linh kiện Cradle | Fabricator | TBD x RES-401 | 1 x CGO-411 | Theo chương | Sau MVP |
| RCP-751 | Chế Hàng linh kiện Warden | Fabricator | TBD x RES-305 | 1 x CGO-511 | Theo chương | Sau MVP |
| RCP-742 | Chế Hàng tin mật | Fabricator | 1 sản phẩm Vùng trung tâm, 1 x STY-701 | 1 x CGO-421 | Chương 4 | Sau MVP |
<!--/B:RECIPE-->

### 2.6 Sản phẩm bán

**P1. Một công thức, một sản phẩm (K13, D-TRADE-01, 08. LOCKED).** Fabricator chế từng sản phẩm một theo đơn. Người chơi nạp nguyên liệu trước phiên. Menu, đơn, giao hàng và dịch vụ ở [tram-va-cang.md](tram-va-cang.md). Giá cố định theo loại và cấp, ở [kinh-te-tien-trinh.md](kinh-te-tien-trinh.md).

**P2. Họ sản phẩm (D-C1-12. LOCKED cấu trúc, danh sách chương 1 PROPOSED).** Họ phi sinh học theo vật liệu, họ sinh học theo loài. Menu nhóm theo họ và hiện số lượng từng cấp, đơn đã chọn cấp thì giao đúng cấp (I-C1-03, PROPOSED). `alloy_crate_demo` và hai dòng cạnh nó trong ReferenceValues chỉ là ví dụ minh họa, không phải danh sách.

**P3. Mở công thức bán (I-C1-09. PROPOSED).** Công thức mở dần khi khám phá nguyên liệu và chức năng. Không cần Blueprint cho từng món, không khóa bằng Hạng cảng.

<!--B:CGOTHUNG-->
| Sản phẩm | Tên | Recipe ID | Nguyên liệu vào | Số lượng | Giây chế | Nhãn |
|---|---|---|---|---|---|---|
| CGO-101 | Hàng phế liệu | RCP-601 | RES-101 | 4 | 7 | MVP |
| CGO-102 | Hàng cáp | RCP-602 | RES-102 | 4 | 7 | MVP |
| CGO-103 | Hàng quặng | RCP-603 | RES-103 | 2 | 10 | MVP |
| CGO-104 | Hàng băng | RCP-604 | RES-105 | 2 | 8 | MVP |
| CGO-109 | Hàng đồ Trái Đất | RCP-609 | RES-106 | 1 | 15 | MVP |
| CGO-113 | Hàng nước tinh khiết | RCP-613 | COM-105 | 1 | 11 | MVP |
| CGO-151 | Hàng Driftmoth | RCP-651 | SMP-111 hoặc LIV-111 | 1 | 7 | MVP |
| CGO-152 | Hàng Skitter Ray | RCP-652 | SMP-112 hoặc LIV-112 | 1 | 14 | MVP |
| CGO-153 | Hàng Sting Krill | RCP-653 | SMP-113 hoặc LIV-113 | 1 | 10 | MVP |
| CGO-154 | Hàng Arc Eel | RCP-654 | SMP-114 hoặc LIV-114 | 1 | 20 | MVP |
| CGO-111 | Hàng cơ khí | RCP-711 | COM-101 | TBD | TBD | Sau MVP |
| CGO-112 | Hàng điện tử | RCP-712 | COM-102 | TBD | TBD | Sau MVP |
| CGO-211 | Hàng hợp kim | RCP-721 | COM-201 | TBD | TBD | Sau MVP |
| CGO-212 | Hàng cảm biến | RCP-722 | COM-203 | TBD | TBD | Sau MVP |
| CGO-213 | Hàng dung dịch lạnh | RCP-723 | COM-204 | TBD | TBD | Sau MVP |
| CGO-311 | Hàng giáp | RCP-731 | COM-301 | TBD | TBD | Sau MVP |
| CGO-312 | Hàng plasma | RCP-732 | COM-303 | TBD | TBD | Sau MVP |
| CGO-313 | Hàng lõi nguội | RCP-733 | COM-304 | TBD | TBD | Sau MVP |
| CGO-411 | Hàng linh kiện Cradle | RCP-741 | RES-401 | TBD | TBD | Sau MVP |
| CGO-511 | Hàng linh kiện Warden | RCP-751 | RES-305 | TBD | TBD | Sau MVP |
| CGO-421 | Hàng tin mật | RCP-742 | 1 sản phẩm Vùng trung tâm và STY-701 | TBD | TBD | Sau MVP |
<!--/B:CGOTHUNG-->

Hàng chương 2 đến 5 giữ các họ phi sinh học (REFERENCE). Sản phẩm sinh học của các loài chương 2 đến 5 và sản phẩm nuôi sẽ cấp mã theo loài khi làm chương. CGO-131 là bản sao dữ liệu, làm ở Khoang liên lạc, không qua Fabricator.

### 2.7 Vật liệu sửa khoang và động cơ

**R1 (K11, D-C1-16, 18).** Sửa khoang trừ vật liệu một lần. Luật sửa ở [tram-va-cang.md](tram-va-cang.md). Kho, Cửa khí và Buồng ngủ đông chạy sẵn nên không có vật liệu sửa. Vật liệu chương 1 dưới đây là PROPOSED, đã tăng theo D-GDD-05, tổng 95,8 kg thô. Các chương sau REFERENCE. Chỗ từng dùng mô sinh học chung nay nhận mẫu chết bất kỳ loài của dải (PROPOSED). Hạch Scrapmaw chỉ còn dùng cho động cơ giai đoạn 1 (PROPOSED).

<!--B:REPAIR-->
| Khoang hoặc mốc | Ghi chú | Vật liệu đề xuất | Nhãn |
|---|---|---|---|
| Khoang neo | Chương 1, việc sửa đầu tiên, trước khi có Xưởng | 14 x RES-101, 6 x RES-102, 1 x RES-104 | MVP |
| Xưởng | Chương 1, sau khi cứu Ingrid | 14 x RES-101, 7 x RES-103, 2 x RES-104, 4 x RES-102 | MVP |
| Khoang liên lạc | Chương 1, sau khi cứu Linh | 3 x RES-104, 8 x RES-103, 4 x RES-102 | MVP |
| Cảng | Chương 1, 3 dock và Fabricator | 16 x RES-101, 6 x RES-103, 6 x RES-102, 2 x RES-104 | MVP |
| Động cơ chính, giai đoạn 1 | Chương 1 | 1 x ENG-101, 1 x SMP-191, 8 x COM-101, 8 x COM-103 | MVP |
| Khoang dẫn đường và bến Skiff | Chương 2 | 1 x RES-204, 3 x RES-202, 1 x STY-102 | Sau MVP |
| Phòng nghiên cứu | Chương 2 | 3 x RES-203, 2 x RES-202, 2 x mẫu chết bất kỳ loài của Vành đai trong | Sau MVP |
| Khoang sinh quyển | Chương 2 | 4 x RES-203, 1 x RES-204, 4 x mẫu chết bất kỳ loài của Vành đai trong | Sau MVP |
| Động cơ chính, giai đoạn 2 | Chương 2 | 1 x ENG-102, 4 x COM-201, 2 x COM-202 | Sau MVP |
| Bến mở rộng và tiện ích cảng | Chương 3 | 4 x RES-301, 2 x RES-302, 2 x RES-304, 1 x BPR-106 | Sau MVP |
| Động cơ chính, giai đoạn 3 | Chương 3 | 1 x ENG-103, 3 x COM-301, 2 x COM-302 | Sau MVP |
| Động cơ chính, giai đoạn 4 | Chương 4 | 1 x ENG-104, 3 x RES-305, 2 x RES-401 | Sau MVP |
| Động cơ chính, giai đoạn 5 | Chương 5 | 1 x ENG-105, 3 x RES-305, 3 x RES-401 | Sau MVP |
<!--/B:REPAIR-->

**R2. Vật liệu lấy được trước công cụ (D-C1-16. LOCKED).** Kiểm bằng script trên bảng dữ liệu, chỉ cho phép tay, hòm không khóa, Plasma Tether và Mining Drill:

<!--B:CHECK-->
| Hạng mục | Nguyên liệu | Trang bị cần thêm ngoài Tether và Drill | Kết quả |
|---|---|---|---|
| Khoang neo | RES-101 Mảnh vỏ Cradle | Không | Đạt |
| Khoang neo | RES-102 Dây cáp đứt | Không | Đạt |
| Khoang neo | RES-104 Bo mạch cháy | Không | Đạt |
| Xưởng | RES-101 Mảnh vỏ Cradle | Không | Đạt |
| Xưởng | RES-103 Quặng sắt thiên thạch | Không | Đạt |
| Xưởng | RES-104 Bo mạch cháy | Không | Đạt |
| Xưởng | RES-102 Dây cáp đứt | Không | Đạt |
| Khoang liên lạc | RES-104 Bo mạch cháy | Không | Đạt |
| Khoang liên lạc | RES-103 Quặng sắt thiên thạch | Không | Đạt |
| Khoang liên lạc | RES-102 Dây cáp đứt | Không | Đạt |
| Cảng | RES-101 Mảnh vỏ Cradle | Không | Đạt |
| Cảng | RES-103 Quặng sắt thiên thạch | Không | Đạt |
| Cảng | RES-102 Dây cáp đứt | Không | Đạt |
| Cảng | RES-104 Bo mạch cháy | Không | Đạt |
| Động cơ chính, giai đoạn 1 | ENG-101 Van tiết lưu | Không | Đạt |
| Động cơ chính, giai đoạn 1 | COM-101 Tấm thép nén | Không | Đạt |
| Động cơ chính, giai đoạn 1 | COM-103 Thỏi sắt | Không | Đạt |
| Động cơ chính, giai đoạn 1 | SMP-191 Hạch thủ lĩnh Scrapmaw | Không | Đạt |
<!--/B:CHECK-->

**R3.** ENG-101 (Van tiết lưu) mua ở Shop, mở sau tutorial Giờ giao thương. Qua chương 1 cần van, loot Scrapmaw và vật liệu động cơ (K25). ENG-102 đến 104 mua ở Shop, ENG-105 chế từ vật truyện (REFERENCE).

### 2.8 Vòng đời vật phẩm

```mermaid
stateDiagram-v2
  [*] --> TrênMap
  TrênMap --> Cargo: nhặt
  Cargo --> TrênMap: thả
  Cargo --> Kho: cả nhóm kết thúc chuyến
  Cargo --> Mất: thất bại, không được chọn giữ
  Kho --> VậtLiệu: chế ở Xưởng
  VậtLiệu --> Kho
  Kho --> Fabricator: nạp trước phiên bán
  Fabricator --> ThànhPhẩm: chế theo đơn
  Fabricator --> Mất: chưa dùng khi hết phiên
  ThànhPhẩm --> Tàu: giao đúng loại và cấp
  ThànhPhẩm --> Kho: hết phiên chưa giao
  Kho --> Dùng: sửa khoang, nâng cấp
```

## 3. Tham số

| Tên | Giá trị | Nhãn | Nguồn |
|---|---|---|---|
| Ô Toolbelt | 4 (1 Tether, 3 tự chọn) | LOCKED | D-EXP-40 |
| Giới hạn kho | Không giới hạn | LOCKED | D-ST-01 |
| Ngưỡng sao mẫu sống | 3 sao từ 70% HP, 2 sao từ 30%, còn lại 1 sao | REFERENCE | ReferenceValues QualityTier |
| Hệ số giá trị sao | 1,0 / 1,25 / 1,5 | REFERENCE | ReferenceValues QualityTier |
| Hệ số giá trị mẫu chết | 0,58 đến 0,67 tùy loài | PROPOSED | [kinh-te-tien-trinh.md](kinh-te-tien-trinh.md) mục 3.3 |
| kg sáu tài nguyên Vành đai ngoài | Xem bảng ITEM | PROTOTYPE | ReferenceValues ItemDefinition |
| kg vật phẩm khác | Chương 1: xem bảng ITEM. Chương 2 đến 5: TBD | PROPOSED, TBD-17 | `config/chuong-1/ItemDefinition.csv`, `CreatureStats.csv` |
| Độ bền node, Mining Damage, thời gian giữ hòm | 90 đến 120, 10 mỗi 0,5 giây, 3 giây | PROPOSED | `config/chuong-1/ResourceNode.csv`, `MiningToolStats.csv` |
| Số lượng nguyên liệu, giây chế mỗi sản phẩm | Chương 1: bảng ở mục 2.6, từ 7 đến 20 giây. Chương 2 đến 5: TBD | PROPOSED, TBD-23 | `config/chuong-1/TradeProduct.csv` |

### Loài và vật phẩm của loài

<!--B:SPECIES-->
| Số | Mã gd-combat | Tên | Dải | Cỡ | Mẫu chết | Mẫu sống hoặc sinh thiết | Sản phẩm nuôi | Sản phẩm bán | Nhãn |
|---|---|---|---|---|---|---|---|---|---|
| 111 | DL-G01 | Driftmoth | Vành đai ngoài | S | SMP-111 | LIV-111 | BIO-111 | CGO-151 | MVP |
| 112 | DL-G02 | Skitter Ray | Vành đai ngoài | S | SMP-112 | LIV-112 | BIO-112 | CGO-152 | MVP |
| 113 | DL-G04 | Sting Krill | Vành đai ngoài | S | SMP-113 | LIV-113 | BIO-113 | CGO-153 | MVP |
| 114 | DL-G05 | Arc Eel | Vành đai ngoài | M | SMP-114 | LIV-114 | BIO-114 | CGO-154 | MVP |
| 115 | DL-G03 | Latchjaw | Vành đai ngoài | M | SMP-115 | LIV-115 | - | cấp mã khi làm chương | Sau MVP |
| 211 | DL-M01 | Shepherd Whale | Vành đai trong | L | - | BPS-211 | - | cấp mã khi làm chương | Sau MVP |
| 212 | DL-M02 | Lumen Jelly | Vành đai trong | M | SMP-212 | LIV-212 | BIO-212 | cấp mã khi làm chương | Sau MVP |
| 213 | DL-M03 | Orebiter | Vành đai trong | M | SMP-213 | LIV-213 | BIO-213 | cấp mã khi làm chương | Sau MVP |
| 214 | DL-M04 | Needlefin | Vành đai trong | S | SMP-214 | LIV-214 | BIO-214 | cấp mã khi làm chương | Sau MVP |
| 215 | DL-M05 | Gulper | Vành đai trong | L | SMP-215 | BPS-215 | - | cấp mã khi làm chương | Sau MVP |
| 311 | DL-X01 | Prism Wisp | Vùng trung tâm | S | SMP-311 | LIV-311 | BIO-311 | cấp mã khi làm chương | Sau MVP |
| 312 | DL-X02 | Mirror Mantis | Vùng trung tâm | M | SMP-312 | LIV-312 | - | cấp mã khi làm chương | Sau MVP |
| 313 | DL-X03 | Storm Siphon | Vùng trung tâm | L | SMP-313 | BPS-313 | - | cấp mã khi làm chương | Sau MVP |
| 314 | DL-X04 | Shardbrood Queen | Vùng trung tâm | L | SMP-314 | BPS-314 | - | cấp mã khi làm chương | Sau MVP |
| 315 | DL-X05 | Shardbrood Hatchling | Vùng trung tâm | S | SMP-315 | LIV-315 | BIO-315 | cấp mã khi làm chương | Sau MVP |
<!--/B:SPECIES-->

### Điểm khai thác

Vật liệu công thức RCP-213 là REFERENCE chuyển từ công thức dụng cụ choáng cũ. SLV-101 là phế liệu rời, SLV-104, 111, 112, 203, 303 là Salvage Container, còn lại là node. Trọng số, số lượng rơi và độ bền của chương 1 là PROPOSED. SLV-104 rút 2 loại khác nhau, xuất phát từ `broken_crate_demo` của ReferenceValues rồi nâng tỉ lệ bo mạch, vì bốn việc sửa đầu chương đều cần nó. Độ cứng là PROTOTYPE. Chương 2 đến 5 vẫn REFERENCE.

Cỡ hình theo cạnh dài (PROPOSED): SLV-101 0,7 u, SLV-102 1,5 u, SLV-103 1,4 u, SLV-104 0,8 u, SLV-105 2,2 u, SLV-111 0,75 u, SLV-112 1,1 u. Điểm khai thác không chắn đường bay. SLV-105 không vẽ dài hơn 2,2 u, vì chỗ đặt trong Xác lớn chỉ cách nhau từ 2 u.

<!--B:NODE-->
| SLV ID | Tên | Dải | Cách lấy | Dụng cụ | Độ cứng | Độ bền | Số lần quay | Bảng rơi (ID, trọng số, số lượng) | Nhãn |
|---|---|---|---|---|---|---|---|---|---|
| SLV-101 | Mảnh vỡ trôi / Loose Scrap | Vành đai ngoài | Bấm nhặt | Tay | - | - | 1 | RES-101 w60 x2, RES-102 w40 x2 | MVP |
| SLV-102 | Mạch quặng sắt / Iron Vein | Vành đai ngoài | Đánh node | Mining Drill | 1 | 90 | 1 | RES-103 w100 x2 | MVP |
| SLV-103 | Tảng băng trôi / Ice Chunk | Vành đai ngoài | Đánh node | Thermal Cutter | 1 | 90 | 1 | RES-105 w100 x2 | MVP |
| SLV-104 | Hòm kỹ thuật vỡ / Broken Tech Crate | Vành đai ngoài | Giữ để mở (Salvage Container) | Tay | - | giữ 3 giây | 2 | RES-104 w35 x1, RES-102 w25 x2-3, RES-101 w25 x2-3, RES-106 w15 x1 | MVP |
| SLV-105 | Tấm vỏ lớn / Hull Plate | Vành đai ngoài | Đánh node | Salvage Cutter | 1 | 120 | 1 | RES-101 w100 x4 | MVP |
| SLV-111 | Hòm kỹ thuật Seed | Vành đai ngoài | Giữ để mở (Salvage Container) | Tay | - | giữ 3 giây | 3 | RES-104 w35 x1-2, RES-102 w25 x2-3, RES-101 w25 x2-3, RES-106 w15 x1-2 | MVP |
| SLV-112 | Kho hàng Seed gia cố | Vành đai ngoài | Giữ để mở (Salvage Container) | Salvage Cutter | 2 | giữ 3 giây | 3 | RES-104 w35 x2, RES-103 w35 x2, RES-106 w30 x2 | MVP |
| SLV-201 | Mạch quặng cobalt | Vành đai trong | Đánh node | Mining Drill | 2 | TBD | 1 | RES-202 w100 x2 | Sau MVP |
| SLV-202 | Tảng băng tinh | Vành đai trong | Đánh node | Thermal Cutter | 2 | TBD | 1 | RES-203 w100 x2 | Sau MVP |
| SLV-203 | Hòm Cradle | Vành đai trong | Giữ để mở (Salvage Container) | Salvage Cutter | 2 | - | 2 | RES-204 w25 x1, RES-201 w45 x2, RES-104 w30 x2 | Sau MVP |
| SLV-204 | Tấm hợp kim trôi | Vành đai trong | Đánh node | Salvage Cutter | 1 | TBD | 3 | RES-201 w100 x1 | Sau MVP |
| SLV-301 | Mạch kính nebula | Vùng trung tâm | Đánh node | Mining Drill | 3 | TBD | 1 | RES-302 w100 x2 | Sau MVP |
| SLV-302 | Túi khí plasma đông | Vùng trung tâm | Đánh node | Thermal Cutter | 3 | TBD | 1 | RES-303 w100 x2 | Sau MVP |
| SLV-303 | Hòm Warden | Vùng trung tâm | Giữ để mở (Salvage Container) | Salvage Cutter | 3 | - | 2 | RES-304 w30 x1, RES-301 w70 x2 | Sau MVP |
<!--/B:NODE-->

### Nâng cấp

Cột vật liệu chỉ ghi vật liệu, Tally ở [kinh-te-tien-trinh.md](kinh-te-tien-trinh.md). Track Oxy, Cargo, Thruster, Suit dùng chung cả nhóm và bắt đầu ở cấp 0. Track trang bị là của riêng từng người và bắt đầu ở cấp 1. Vật liệu của chương 1 là PROPOSED, các chương sau là REFERENCE chuyển từ bảng cũ hoặc TBD.

UPG-ENV-1 (Suit cấp 1) là mốc chương 1 (LOCKED D-C1-17). Tác dụng: giảm 10% Oxy mất do đòn, hazard và môi trường (PROPOSED). Nguyên liệu chỉ lấy ở Vành đai ngoài: 3 COM-101, 1 COM-105, thêm 600 Tally (PROPOSED).

<!--B:UPG-->
| Nâng cấp | Track | Cấp đạt tới | Đầu vào (vật liệu) | Mở ở | Nhãn |
|---|---|---|---|---|---|
| UPG-OXY-1 | Oxy | 1 | 4 x COM-101, 2 x COM-105 | Chương 1 | MVP |
| UPG-BAG-1 | Cargo | 1 | 3 x COM-102, 2 x COM-101 | Chương 1 | MVP |
| UPG-THR-1 | Thruster | 1 | 2 x COM-103, 1 x COM-104, 1 x COM-101 | Chương 1 | MVP |
| UPG-THC-1 | Thermal Cutter | 1 | 2 x COM-101, 1 x COM-102 | Chương 1 | MVP |
| UPG-SVC-1 | Salvage Cutter | 1 | 2 x COM-101, 2 x COM-102 | Chương 1 | MVP |
| UPG-STA-1 | Stasis Gun | 1 | 2 x COM-103, 1 x COM-104, 1 x COM-101 | Chương 1 | MVP |
| UPG-RIF-1 | Plasma Rifle | 1 | 2 x COM-103, 2 x COM-104 | Chương 1 | MVP |
| UPG-TET-2 | Plasma Tether | 2 | 2 x COM-103, 1 x COM-104, 1 x COM-102 | Chương 1 | MVP |
| UPG-DRL-2 | Mining Drill | 2 | 2 x COM-103, 2 x COM-101, 1 x COM-102 | Chương 1 | MVP |
| UPG-THC-2 | Thermal Cutter | 2 | 2 x COM-101, 2 x COM-102 | Chương 1 | MVP |
| UPG-SVC-2 | Salvage Cutter | 2 | 2 x COM-103, 2 x COM-101 | Chương 1 | MVP |
| UPG-STA-2 | Stasis Gun | 2 | 2 x COM-104, 1 x COM-102 | Chương 1 | MVP |
| UPG-RIF-2 | Plasma Rifle | 2 | 2 x COM-103, 2 x COM-104 | Chương 1 | MVP |
| UPG-ENV-1 | Suit | 1 | 3 x COM-101, 1 x COM-105 | Chương 1 | MVP |
| UPG-OXY-2 | Oxy | 2 | 2 x COM-201, 2 x COM-204 | Chương 2 | Sau MVP |
| UPG-BAG-2 | Cargo | 2 | 2 x COM-201, 2 x COM-102, 2 x COM-101 | Chương 2 | Sau MVP |
| UPG-THR-2 | Thruster | 2 | 1 x COM-202, 1 x COM-203 | Chương 2 | Sau MVP |
| UPG-DRL-3 | Mining Drill | 3 | 2 x COM-202, 2 x COM-103 | Chương 2 | Sau MVP |
| UPG-TET-3 | Plasma Tether | 3 | 1 x COM-203, 1 x COM-202 | Chương 2 | Sau MVP |
| UPG-OXY-3 | Oxy | 3 | 1 x COM-302, 1 x COM-301 | Chương 3 | Sau MVP |
| UPG-BAG-3 | Cargo | 3 | 1 x COM-303, 1 x COM-301, 1 x COM-104 | Chương 3 | Sau MVP |
| UPG-THR-3 | Thruster | 3 | 1 x COM-304, 1 x COM-302 | Chương 3 | Sau MVP |
| UPG-ENV-2 | Suit | 2 | 1 x COM-301, 1 x COM-304, 1 x COM-203 | Chương 3 | Sau MVP |
| UPG-OXY-4 | Oxy | 4 | 1 x COM-302, 1 x COM-304, 1 x COM-303, 1 x RES-401 | Chương 4 đến 5 | Sau MVP |
| UPG-BAG-4 | Cargo | 4 | 1 x COM-303, 1 x COM-304, 1 x COM-301, 1 x RES-401 | Chương 4 đến 5 | Sau MVP |
| UPG-ENV-3 | Suit | 3 | 1 x COM-301, 1 x COM-302, 1 x COM-304, 1 x RES-401 | Chương 4 | Sau MVP |
<!--/B:UPG-->

### Danh mục vật phẩm

<!--B:ITEM-->
| Item ID | Tên (VI / EN [TẠM]) | Nhóm | Độ hiếm | kg | GTĐ | Dải | Nguồn nhận | Nguồn tiêu | Nhãn |
|---|---|---|---|---|---|---|---|---|---|
| RES-101 | Mảnh vỏ Cradle / Hull Shard | Phế liệu | Thường | 0,5 | 1,0 | Vành đai ngoài | SLV-101, SLV-104, SLV-105, SLV-111 | RCP-101, RCP-205, Sửa: Khoang neo, Sửa: Xưởng, Sửa: Cảng, RCP-601 | MVP |
| RES-102 | Dây cáp đứt / Frayed Cable | Phế liệu | Thường | 0,4 | 1,2 | Vành đai ngoài | SLV-101, SLV-104, SLV-111 | RCP-102, RCP-104, RCP-205, Sửa: Khoang neo, Sửa: Xưởng, Sửa: Khoang liên lạc, Sửa: Cảng, RCP-602 | MVP |
| RES-103 | Quặng sắt thiên thạch / Meteoric Iron Ore | Khoáng | Thường | 1,2 | 2,2 | Vành đai ngoài | SLV-102, SLV-112 | RCP-103, Sửa: Xưởng, Sửa: Khoang liên lạc, RCP-603, Sửa: Cảng | MVP |
| RES-104 | Bo mạch cháy / Scorched Circuit | Linh kiện | Ít gặp | 0,3 | 3,0 | Vành đai ngoài | SLV-104, SLV-111, SLV-112, SLV-203 | RCP-104, RCP-205, Sửa: Khoang neo, Sửa: Xưởng, Sửa: Khoang liên lạc, Sửa: Cảng | MVP |
| RES-105 | Băng nước đục / Murky Ice | Băng | Thường | 1 | 2,0 | Vành đai ngoài | SLV-103 | RCP-105, RCP-604 | MVP |
| RES-106 | Đồ Trái Đất vụn / Earth Trinkets | Phế liệu | Ít gặp | 0,5 | 2,5 | Vành đai ngoài | SLV-104, SLV-111, SLV-112 | RCP-609 | MVP |
| RES-201 | Hợp kim nóng chảy / Fused Alloy | Phế liệu | Ít gặp | TBD | 3,0 | Vành đai trong | SLV-203, SLV-204 | RCP-151 | Sau MVP |
| RES-202 | Quặng cobalt / Cobalt Ore | Khoáng | Ít gặp | TBD | 6,0 | Vành đai trong | SLV-201 | RCP-152, Sửa: Khoang dẫn đường và bến Skiff, Sửa: Phòng nghiên cứu | Sau MVP |
| RES-203 | Băng tinh / Clear Ice | Băng | Ít gặp | TBD | 5,0 | Vành đai trong | SLV-202 | RCP-154, Sửa: Phòng nghiên cứu, Sửa: Khoang sinh quyển | Sau MVP |
| RES-204 | Lõi cảm biến / Sensor Core | Linh kiện | Hiếm | TBD | 9,0 | Vành đai trong | SLV-203 | RCP-153, Sửa: Khoang dẫn đường và bến Skiff, Sửa: Khoang sinh quyển | Sau MVP |
| RES-301 | Hợp kim Warden / Warden Alloy | Phế liệu | Hiếm | TBD | 8,0 | Vùng trung tâm | SLV-303 | RCP-161, Sửa: Bến mở rộng và tiện ích cảng | Sau MVP |
| RES-302 | Kính nebula / Nebula Glass | Khoáng | Hiếm | TBD | 16,0 | Vùng trung tâm | SLV-301 | RCP-162, Sửa: Bến mở rộng và tiện ích cảng | Sau MVP |
| RES-303 | Băng plasma / Plasma Ice | Băng | Hiếm | TBD | 14,0 | Vùng trung tâm | SLV-302 | RCP-163 | Sau MVP |
| RES-304 | Lõi năng lượng nguội / Cold Core | Linh kiện | Hiếm | TBD | 10,0 | Vùng trung tâm | SLV-303 | RCP-164, Sửa: Bến mở rộng và tiện ích cảng | Sau MVP |
| RES-305 | Linh kiện Warden / Warden Part | Linh kiện | Hiếm | TBD | 12,0 | Vùng trung tâm | Boss BS-3 và đơn vị The Wardens | Sửa: Động cơ chính, giai đoạn 4, Sửa: Động cơ chính, giai đoạn 5, RCP-751 | Sau MVP |
| RES-401 | Linh kiện Cradle / Cradle Part | Linh kiện | Đặc biệt | TBD | 20,0 | Cradle Interior | Boss BS-4 và Cradle Interior | UPG-OXY-4, UPG-BAG-4, UPG-ENV-3, Sửa: Động cơ chính, giai đoạn 4, Sửa: Động cơ chính, giai đoạn 5, RCP-741 | Sau MVP |
| SMP-111 | Mẫu chết Driftmoth / Driftmoth Carcass | Mẫu chết | Ít gặp | 1 đến 1,6 | 4,0 | Vành đai ngoài | Driftmoth bị hạ | RCP-171, RCP-651 | MVP |
| LIV-111 | Mẫu sống Driftmoth / Driftmoth Live Specimen | Mẫu sống | Ít gặp | 1 đến 1,6 | 5,1 | Vành đai ngoài | Bắt sống Driftmoth bằng TOL-601 | Nuôi (chương 2), RCP-651 | MVP |
| BIO-111 | Sản phẩm nuôi Driftmoth / Driftmoth Farm Yield | Sản phẩm nuôi | Thường | TBD | 3,0 | Vành đai ngoài | Khoang sinh quyển nuôi LIV-111 | Sản phẩm của loài (cấp mã khi làm chương) | Sau MVP |
| SMP-112 | Mẫu chết Skitter Ray / Skitter Ray Carcass | Mẫu chết | Ít gặp | 1,4 đến 2,2 | 4,0 | Vành đai ngoài | Skitter Ray bị hạ | RCP-171, RCP-652 | MVP |
| LIV-112 | Mẫu sống Skitter Ray / Skitter Ray Live Specimen | Mẫu sống | Ít gặp | 1,4 đến 2,2 | 5,7 | Vành đai ngoài | Bắt sống Skitter Ray bằng TOL-601 | Nuôi (chương 2), RCP-652 | MVP |
| BIO-112 | Sản phẩm nuôi Skitter Ray / Skitter Ray Farm Yield | Sản phẩm nuôi | Thường | TBD | 3,0 | Vành đai ngoài | Khoang sinh quyển nuôi LIV-112 | Sản phẩm của loài (cấp mã khi làm chương) | Sau MVP |
| SMP-113 | Mẫu chết Sting Krill / Sting Krill Carcass | Mẫu chết | Ít gặp | 0,8 đến 1,2 | 4,0 | Vành đai ngoài | Sting Krill bị hạ | RCP-134, RCP-171, RCP-653 | MVP |
| LIV-113 | Mẫu sống Sting Krill / Sting Krill Live Specimen | Mẫu sống | Ít gặp | 0,8 đến 1,2 | 4,0 | Vành đai ngoài | Bắt sống Sting Krill bằng TOL-601 | Nuôi (chương 2), RCP-653 | MVP |
| BIO-113 | Sản phẩm nuôi Sting Krill / Sting Krill Farm Yield | Sản phẩm nuôi | Thường | TBD | 3,0 | Vành đai ngoài | Khoang sinh quyển nuôi LIV-113 | Sản phẩm của loài (cấp mã khi làm chương) | Sau MVP |
| SMP-114 | Mẫu chết Arc Eel / Arc Eel Carcass | Mẫu chết | Ít gặp | 6 đến 9 | 5,0 | Vành đai ngoài | Arc Eel bị hạ | RCP-135, RCP-171, RCP-654 | MVP |
| LIV-114 | Mẫu sống Arc Eel / Arc Eel Live Specimen | Mẫu sống | Ít gặp | 6 đến 9 | 30,7 | Vành đai ngoài | Bắt sống Arc Eel bằng TOL-601 | Nuôi (chương 2), RCP-654 | MVP |
| BIO-114 | Sản phẩm nuôi Arc Eel / Arc Eel Farm Yield | Sản phẩm nuôi | Thường | TBD | 3,0 | Vành đai ngoài | Khoang sinh quyển nuôi LIV-114 | Sản phẩm của loài (cấp mã khi làm chương) | Sau MVP |
| SMP-115 | Mẫu chết Latchjaw / Latchjaw Carcass | Mẫu chết | Ít gặp | TBD | 5,0 | Vành đai ngoài | Latchjaw bị hạ | Sản phẩm của loài (cấp mã khi làm chương), RCP-171 | Sau MVP |
| LIV-115 | Mẫu sống Latchjaw / Latchjaw Live Specimen | Mẫu sống | Ít gặp | TBD | 16,9 | Vành đai ngoài | Bắt sống Latchjaw bằng TOL-601 | Sản phẩm của loài (cấp mã khi làm chương), Phòng nghiên cứu (chương 2) | Sau MVP |
| BPS-211 | Mẫu sinh thiết Shepherd Whale / Shepherd Whale Biopsy | Mẫu sinh thiết | Hiếm | TBD | 25,0 | Vành đai trong | Sinh thiết Shepherd Whale bằng CON-107 | Phòng nghiên cứu (chương 2), Sản phẩm của loài (cấp mã khi làm chương) | Sau MVP |
| SMP-212 | Mẫu chết Lumen Jelly / Lumen Jelly Carcass | Mẫu chết | Ít gặp | TBD | 10,0 | Vành đai trong | Lumen Jelly bị hạ | Sản phẩm của loài (cấp mã khi làm chương), RCP-271, Sửa: Phòng nghiên cứu, Sửa: Khoang sinh quyển | Sau MVP |
| LIV-212 | Mẫu sống Lumen Jelly / Lumen Jelly Live Specimen | Mẫu sống | Ít gặp | TBD | 25,9 | Vành đai trong | Bắt sống Lumen Jelly bằng TOL-601 | Sản phẩm của loài (cấp mã khi làm chương), Nuôi (chương 2) | Sau MVP |
| BIO-212 | Sản phẩm nuôi Lumen Jelly / Lumen Jelly Farm Yield | Sản phẩm nuôi | Thường | TBD | 7,0 | Vành đai trong | Khoang sinh quyển nuôi LIV-212 | Sản phẩm của loài (cấp mã khi làm chương) | Sau MVP |
| SMP-213 | Mẫu chết Orebiter / Orebiter Carcass | Mẫu chết | Ít gặp | TBD | 10,0 | Vành đai trong | Orebiter bị hạ | Sản phẩm của loài (cấp mã khi làm chương), RCP-271, Sửa: Phòng nghiên cứu, Sửa: Khoang sinh quyển | Sau MVP |
| LIV-213 | Mẫu sống Orebiter / Orebiter Live Specimen | Mẫu sống | Ít gặp | TBD | 28,9 | Vành đai trong | Bắt sống Orebiter bằng TOL-601 | Sản phẩm của loài (cấp mã khi làm chương), Nuôi (chương 2) | Sau MVP |
| BIO-213 | Sản phẩm nuôi Orebiter / Orebiter Farm Yield | Sản phẩm nuôi | Thường | TBD | 7,0 | Vành đai trong | Khoang sinh quyển nuôi LIV-213 | Sản phẩm của loài (cấp mã khi làm chương) | Sau MVP |
| SMP-214 | Mẫu chết Needlefin / Needlefin Carcass | Mẫu chết | Ít gặp | TBD | 10,0 | Vành đai trong | Needlefin bị hạ | Sản phẩm của loài (cấp mã khi làm chương), RCP-271, Sửa: Phòng nghiên cứu, Sửa: Khoang sinh quyển | Sau MVP |
| LIV-214 | Mẫu sống Needlefin / Needlefin Live Specimen | Mẫu sống | Ít gặp | TBD | 10,3 | Vành đai trong | Bắt sống Needlefin bằng TOL-601 | Sản phẩm của loài (cấp mã khi làm chương), Nuôi (chương 2) | Sau MVP |
| BIO-214 | Sản phẩm nuôi Needlefin / Needlefin Farm Yield | Sản phẩm nuôi | Thường | TBD | 7,0 | Vành đai trong | Khoang sinh quyển nuôi LIV-214 | Sản phẩm của loài (cấp mã khi làm chương) | Sau MVP |
| SMP-215 | Mẫu chết Gulper / Gulper Carcass | Mẫu chết | Ít gặp | TBD | 10,0 | Vành đai trong | Gulper bị hạ | Sản phẩm của loài (cấp mã khi làm chương), RCP-271, Sửa: Phòng nghiên cứu, Sửa: Khoang sinh quyển | Sau MVP |
| BPS-215 | Mẫu sinh thiết Gulper / Gulper Biopsy | Mẫu sinh thiết | Hiếm | TBD | 19,5 | Vành đai trong | Sinh thiết Gulper bằng CON-107 | Phòng nghiên cứu (chương 2), Sản phẩm của loài (cấp mã khi làm chương) | Sau MVP |
| SMP-311 | Mẫu chết Prism Wisp / Prism Wisp Carcass | Mẫu chết | Ít gặp | TBD | 18,0 | Vùng trung tâm | Prism Wisp bị hạ | Sản phẩm của loài (cấp mã khi làm chương), RCP-371 | Sau MVP |
| LIV-311 | Mẫu sống Prism Wisp / Prism Wisp Live Specimen | Mẫu sống | Ít gặp | TBD | 33,5 | Vùng trung tâm | Bắt sống Prism Wisp bằng TOL-601 | Sản phẩm của loài (cấp mã khi làm chương), Nuôi (chương 2) | Sau MVP |
| BIO-311 | Sản phẩm nuôi Prism Wisp / Prism Wisp Farm Yield | Sản phẩm nuôi | Thường | TBD | 14,0 | Vùng trung tâm | Khoang sinh quyển nuôi LIV-311 | Sản phẩm của loài (cấp mã khi làm chương) | Sau MVP |
| SMP-312 | Mẫu chết Mirror Mantis / Mirror Mantis Carcass | Mẫu chết | Ít gặp | TBD | 18,0 | Vùng trung tâm | Mirror Mantis bị hạ | Sản phẩm của loài (cấp mã khi làm chương), RCP-371 | Sau MVP |
| LIV-312 | Mẫu sống Mirror Mantis / Mirror Mantis Live Specimen | Mẫu sống | Ít gặp | TBD | 69,5 | Vùng trung tâm | Bắt sống Mirror Mantis bằng TOL-601 | Sản phẩm của loài (cấp mã khi làm chương), Phòng nghiên cứu (chương 2) | Sau MVP |
| SMP-313 | Mẫu chết Storm Siphon / Storm Siphon Carcass | Mẫu chết | Ít gặp | TBD | 18,0 | Vùng trung tâm | Storm Siphon bị hạ | Sản phẩm của loài (cấp mã khi làm chương), RCP-371 | Sau MVP |
| BPS-313 | Mẫu sinh thiết Storm Siphon / Storm Siphon Biopsy | Mẫu sinh thiết | Hiếm | TBD | 32,1 | Vùng trung tâm | Sinh thiết Storm Siphon bằng CON-107 | Phòng nghiên cứu (chương 2), Sản phẩm của loài (cấp mã khi làm chương) | Sau MVP |
| SMP-314 | Mẫu chết Shardbrood Queen / Shardbrood Queen Carcass | Mẫu chết | Ít gặp | TBD | 18,0 | Vùng trung tâm | Shardbrood Queen bị hạ | Sản phẩm của loài (cấp mã khi làm chương), RCP-371 | Sau MVP |
| BPS-314 | Mẫu sinh thiết Shardbrood Queen / Shardbrood Queen Biopsy | Mẫu sinh thiết | Hiếm | TBD | 32,1 | Vùng trung tâm | Sinh thiết Shardbrood Queen bằng CON-107 | Phòng nghiên cứu (chương 2), Sản phẩm của loài (cấp mã khi làm chương) | Sau MVP |
| SMP-315 | Mẫu chết Shardbrood Hatchling / Shardbrood Hatchling Carcass | Mẫu chết | Ít gặp | TBD | 18,0 | Vùng trung tâm | Shardbrood Hatchling bị hạ | Sản phẩm của loài (cấp mã khi làm chương), RCP-371 | Sau MVP |
| LIV-315 | Mẫu sống Shardbrood Hatchling / Shardbrood Hatchling Live Specimen | Mẫu sống | Ít gặp | TBD | 23,0 | Vùng trung tâm | Bắt sống Shardbrood Hatchling bằng TOL-601 | Sản phẩm của loài (cấp mã khi làm chương), Nuôi (chương 2) | Sau MVP |
| BIO-315 | Sản phẩm nuôi Shardbrood Hatchling / Shardbrood Hatchling Farm Yield | Sản phẩm nuôi | Thường | TBD | 14,0 | Vùng trung tâm | Khoang sinh quyển nuôi LIV-315 | Sản phẩm của loài (cấp mã khi làm chương) | Sau MVP |
| SMP-191 | Hạch thủ lĩnh Scrapmaw / Scrapmaw Core | Loot boss | Đặc biệt | 2 | 25,0 | Vành đai ngoài | Boss Scrapmaw | Sửa: Động cơ chính, giai đoạn 1 | MVP |
| SMP-291 | Hạch Tempest Gulper / Tempest Gulper Core | Loot boss | Đặc biệt | TBD | 60,0 | Vành đai trong | Boss Tempest Gulper | Dùng ở chương 2 (chỗ dùng TBD) | Sau MVP |
| COM-101 | Tấm thép nén / Pressed Plate | Vật liệu tinh chế | Thường | 1,5 | 3,9 | Vành đai ngoài | RCP-101 | RCP-131, RCP-213, RCP-134, UPG-OXY-1, UPG-BAG-1, UPG-THR-1, UPG-DRL-2, UPG-BAG-2, Sửa: Động cơ chính, giai đoạn 1, RCP-711, RCP-211, RCP-212, UPG-THC-2, UPG-SVC-2, UPG-ENV-1 | MVP |
| COM-102 | Dây dẫn bện / Braided Conductor | Vật liệu tinh chế | Thường | 1,2 | 4,7 | Vành đai ngoài | RCP-102 | UPG-BAG-1, UPG-TET-2, UPG-DRL-2, UPG-BAG-2, RCP-712, RCP-211, RCP-212, UPG-THC-2, UPG-STA-2 | MVP |
| COM-103 | Thỏi sắt / Iron Ingot | Vật liệu tinh chế | Thường | 2,4 | 5,9 | Vành đai ngoài | RCP-103 | RCP-213, UPG-THR-1, UPG-TET-2, UPG-DRL-2, UPG-DRL-3, Sửa: Động cơ chính, giai đoạn 1, RCP-214, UPG-SVC-2, UPG-RIF-2 | MVP |
| COM-104 | Mạch phục hồi / Restored Circuit | Vật liệu tinh chế | Thường | 1 | 10,4 | Vành đai ngoài | RCP-104 | RCP-213, RCP-153, RCP-135, RCP-137, RCP-141, RCP-206, UPG-THR-1, UPG-TET-2, UPG-BAG-3, RCP-214, UPG-STA-2, UPG-RIF-2 | MVP |
| COM-105 | Nước tinh khiết / Purified Water | Vật liệu tinh chế | Thường | 2 | 5,2 | Vành đai ngoài | RCP-105 | RCP-131, RCP-137, UPG-OXY-1, RCP-613, UPG-ENV-1 | MVP |
| COM-201 | Tấm hợp kim chịu nhiệt / Heat Alloy Plate | Vật liệu tinh chế | Hiếm | TBD | 11,7 | Vành đai trong | RCP-151 | UPG-OXY-2, UPG-BAG-2, Sửa: Động cơ chính, giai đoạn 2, RCP-721 | Sau MVP |
| COM-202 | Thỏi cobalt / Cobalt Ingot | Vật liệu tinh chế | Hiếm | TBD | 16,2 | Vành đai trong | RCP-152 | UPG-THR-2, UPG-DRL-3, UPG-TET-3, Sửa: Động cơ chính, giai đoạn 2 | Sau MVP |
| COM-203 | Mạch cảm biến / Sensor Circuit | Vật liệu tinh chế | Hiếm | TBD | 27,2 | Vành đai trong | RCP-153 | RCP-207, UPG-THR-2, UPG-TET-3, UPG-ENV-2, RCP-722 | Sau MVP |
| COM-204 | Dung dịch lạnh / Coolant | Vật liệu tinh chế | Hiếm | TBD | 13,0 | Vành đai trong | RCP-154 | RCP-164, UPG-OXY-2, RCP-723 | Sau MVP |
| COM-301 | Tấm giáp Warden / Warden Armor Plate | Vật liệu tinh chế | Hiếm | TBD | 31,2 | Vùng trung tâm | RCP-161 | RCP-206, UPG-OXY-3, UPG-BAG-3, UPG-ENV-2, UPG-BAG-4, UPG-ENV-3, Sửa: Động cơ chính, giai đoạn 3, RCP-731 | Sau MVP |
| COM-302 | Phiến kính / Glass Slab | Vật liệu tinh chế | Hiếm | TBD | 43,2 | Vùng trung tâm | RCP-162 | UPG-OXY-3, UPG-THR-3, UPG-OXY-4, UPG-ENV-3, Sửa: Động cơ chính, giai đoạn 3 | Sau MVP |
| COM-303 | Cuộn plasma / Plasma Coil | Vật liệu tinh chế | Hiếm | TBD | 37,8 | Vùng trung tâm | RCP-163 | RCP-206, UPG-BAG-3, UPG-OXY-4, UPG-BAG-4, RCP-732 | Sau MVP |
| COM-304 | Lõi nguội nạp / Charged Cold Core | Vật liệu tinh chế | Hiếm | TBD | 32,2 | Vùng trung tâm | RCP-164 | UPG-THR-3, UPG-ENV-2, UPG-OXY-4, UPG-BAG-4, UPG-ENV-3, RCP-733 | Sau MVP |
| CON-101 | Bình Oxy nhỏ / Spare Canister | Vật tiêu hao | Ít gặp | 1 | 9,1 | Vành đai ngoài | RCP-131 | Dùng trong chuyến để hồi Oxy | MVP |
| CON-104 | Keo vá / Sealant Patch | Vật tiêu hao | Thường | TBD | 5,9 | Vùng trung tâm | RCP-134 | Sự cố trạm (chương 3) | Sau MVP |
| CON-105 | Cầu chì dự phòng / Spare Fuse | Vật tiêu hao | Ít gặp | TBD | 7,7 | Vùng trung tâm | RCP-135 | Sự cố trạm (chương 3) | Sau MVP |
| CON-107 | Kim sinh thiết / Biopsy Needle | Vật tiêu hao | Ít gặp | TBD | 7,8 | Vành đai trong | RCP-137 | Lấy mẫu sinh thiết | Sau MVP |
| FED-101 | Thức ăn nuôi Vành đai ngoài / Near Feed | Thức ăn nuôi | Thường | TBD | 0,8 | Vành đai ngoài | RCP-171 | Nuôi Driftlife | Sau MVP |
| FED-201 | Thức ăn nuôi Vành đai trong / Mid Feed | Thức ăn nuôi | Thường | TBD | 2,0 | Vành đai trong | RCP-271 | Nuôi Driftlife | Sau MVP |
| FED-301 | Thức ăn nuôi Vùng trung tâm / Far Feed | Thức ăn nuôi | Thường | TBD | 4,5 | Vùng trung tâm | RCP-371 | Nuôi Driftlife | Sau MVP |
| CGO-101 | Hàng phế liệu / Scrap Goods | Sản phẩm bán | Thường | - | - | Vành đai ngoài | Fabricator (RCP-601) | Bán ở Giờ giao thương | MVP |
| CGO-102 | Hàng cáp / Cable Goods | Sản phẩm bán | Thường | - | - | Vành đai ngoài | Fabricator (RCP-602) | Bán ở Giờ giao thương | MVP |
| CGO-103 | Hàng quặng / Ore Goods | Sản phẩm bán | Thường | - | - | Vành đai ngoài | Fabricator (RCP-603) | Bán ở Giờ giao thương | MVP |
| CGO-104 | Hàng băng / Ice Goods | Sản phẩm bán | Thường | - | - | Vành đai ngoài | Fabricator (RCP-604) | Bán ở Giờ giao thương | MVP |
| CGO-109 | Hàng đồ Trái Đất / Earth Trinket Goods | Sản phẩm bán | Thường | - | - | Vành đai ngoài | Fabricator (RCP-609) | Bán ở Giờ giao thương | MVP |
| CGO-113 | Hàng nước tinh khiết / Purified Water Goods | Sản phẩm bán | Thường | - | - | Vành đai ngoài | Fabricator (RCP-613) | Bán ở Giờ giao thương | MVP |
| CGO-151 | Hàng Driftmoth / Driftmoth Goods | Sản phẩm bán | Thường | - | - | Vành đai ngoài | Fabricator (RCP-651) | Bán ở Giờ giao thương | MVP |
| CGO-152 | Hàng Skitter Ray / Skitter Ray Goods | Sản phẩm bán | Thường | - | - | Vành đai ngoài | Fabricator (RCP-652) | Bán ở Giờ giao thương | MVP |
| CGO-153 | Hàng Sting Krill / Sting Krill Goods | Sản phẩm bán | Thường | - | - | Vành đai ngoài | Fabricator (RCP-653) | Bán ở Giờ giao thương | MVP |
| CGO-154 | Hàng Arc Eel / Arc Eel Goods | Sản phẩm bán | Thường | - | - | Vành đai ngoài | Fabricator (RCP-654) | Bán ở Giờ giao thương | MVP |
| CGO-111 | Hàng cơ khí / Mechanical Goods | Sản phẩm bán | Hiếm | - | - | Vành đai ngoài | Fabricator (RCP-711) | Bán ở Giờ giao thương | Sau MVP |
| CGO-112 | Hàng điện tử / Electronics Goods | Sản phẩm bán | Hiếm | - | - | Vành đai ngoài | Fabricator (RCP-712) | Bán ở Giờ giao thương | Sau MVP |
| CGO-211 | Hàng hợp kim / Alloy Goods | Sản phẩm bán | Hiếm | - | - | Vành đai trong | Fabricator (RCP-721) | Bán ở Giờ giao thương | Sau MVP |
| CGO-212 | Hàng cảm biến / Sensor Goods | Sản phẩm bán | Hiếm | - | - | Vành đai trong | Fabricator (RCP-722) | Bán ở Giờ giao thương | Sau MVP |
| CGO-213 | Hàng dung dịch lạnh / Coolant Goods | Sản phẩm bán | Hiếm | - | - | Vành đai trong | Fabricator (RCP-723) | Bán ở Giờ giao thương | Sau MVP |
| CGO-311 | Hàng giáp / Armor Goods | Sản phẩm bán | Hiếm | - | - | Vùng trung tâm | Fabricator (RCP-731) | Bán ở Giờ giao thương | Sau MVP |
| CGO-312 | Hàng plasma / Plasma Goods | Sản phẩm bán | Hiếm | - | - | Vùng trung tâm | Fabricator (RCP-732) | Bán ở Giờ giao thương | Sau MVP |
| CGO-313 | Hàng lõi nguội / Cold Core Goods | Sản phẩm bán | Hiếm | - | - | Vùng trung tâm | Fabricator (RCP-733) | Bán ở Giờ giao thương | Sau MVP |
| CGO-411 | Hàng linh kiện Cradle / Cradle Parts Goods | Sản phẩm bán | Hiếm | - | - | Vùng trung tâm | Fabricator (RCP-741) | Bán ở Giờ giao thương | Sau MVP |
| CGO-511 | Hàng linh kiện Warden / Warden Parts Goods | Sản phẩm bán | Hiếm | - | - | Vùng trung tâm | Fabricator (RCP-751) | Bán ở Giờ giao thương | Sau MVP |
| CGO-131 | Bản sao dữ liệu / Data Copy | Sản phẩm bán | Hiếm | - | 20,9 | Vành đai ngoài | Khoang liên lạc (RCP-141), RCP-141 | Bán ở Giờ giao thương | Sau MVP |
| CGO-421 | Hàng tin mật / Dispatch Goods | Sản phẩm bán | Hiếm | - | - | Vùng trung tâm | Fabricator (RCP-742) | Giao mạng lưới ở Giờ giao thương | Sau MVP |
| ENG-101 | Van tiết lưu / Throttle Valve | Linh kiện động cơ | Đặc biệt | 5 | - | - | Shop | Sửa: Động cơ chính, giai đoạn 1 | MVP |
| ENG-102 | Buồng đốt tái chế / Recycled Combustor | Linh kiện động cơ | Đặc biệt | TBD | - | - | Shop | Sửa: Động cơ chính, giai đoạn 2 | Sau MVP |
| ENG-103 | Cuộn ổn định từ / Magnetic Stabilizer | Linh kiện động cơ | Đặc biệt | TBD | - | - | Shop | Sửa: Động cơ chính, giai đoạn 3 | Sau MVP |
| ENG-104 | Bơm nhiên liệu Veyl / Veyl Fuel Pump | Linh kiện động cơ | Đặc biệt | TBD | - | - | Shop | Sửa: Động cơ chính, giai đoạn 4 | Sau MVP |
| ENG-105 | Lõi dẫn hướng rời bãi vỡ / Exit Guide Core | Linh kiện động cơ | Đặc biệt | TBD | - | - | RCP-207 | Sửa: Động cơ chính, giai đoạn 5 | Sau MVP |
| BPR-105 | Blueprint Máy cắt thân tàu / Hull Cutter Blueprint | Blueprint | Hiếm | 0 | - | - | Hòm ở Station Flint | Mở RCP-206 | Sau MVP |
| BPR-106 | Blueprint tiện ích cảng / Port Utility Blueprint | Blueprint | Hiếm | 0 | - | - | Nhiệm vụ của Trưởng cảng (PROPOSED) | Sửa: Bến mở rộng và tiện ích cảng | Sau MVP |
| BPR-111 | Blueprint Stasis Gun / Stasis Gun Blueprint | Blueprint | Ít gặp | 0 | - | Vành đai ngoài | Station Cinder, C3 | Mở mua Stasis Gun (UPG-STA-1) | MVP |
| BPR-112 | Blueprint Plasma Rifle / Plasma Rifle Blueprint | Blueprint | Ít gặp | 0 | - | Vành đai ngoài | Station Cinder, C5 | Mở mua Plasma Rifle (UPG-RIF-1) | MVP |
| STY-101 | Nhật ký trạm / Station Log | Vật manh mối | Đặc biệt | 0 | - | - | Station Cinder | Sổ tay | MVP |
| STY-102 | Mảnh lõi dẫn đường Cinder / Cinder Nav Core Fragment | Vật nhiệm vụ | Đặc biệt | TBD | - | - | Station Cinder | Nộp về trạm, Sửa: Khoang dẫn đường và bến Skiff | MVP |
| STY-103 | Mảnh lõi dẫn đường Wick / Wick Nav Core Fragment | Vật nhiệm vụ | Đặc biệt | TBD | - | - | Station Wick | Nộp về trạm | Sau MVP |
| STY-104 | Manh mối lõi dẫn đường Flint / Flint Nav Core Clue | Vật manh mối | Đặc biệt | 0 | - | - | Station Flint | Sổ tay | Sau MVP |
| STY-105 | Manh mối lõi dẫn đường Cradle / Cradle Nav Core Clue | Vật manh mối | Đặc biệt | 0 | - | - | Cradle Interior | Sổ tay | Sau MVP |
| STY-111 | Bản tin trong máy liên lạc Cinder / Cinder Comm Message | Vật manh mối | Đặc biệt | 0 | - | - | Station Cinder | Sổ tay | MVP |
| STY-211 | Mảng vỏ thân Wick / Wick Hull Panel | Vật manh mối | Đặc biệt | 0 | - | - | Station Wick | Sổ tay | Sau MVP |
| STY-212 | Sổ trực Lantern / Lantern Watch Log | Vật manh mối | Đặc biệt | 0 | - | - | Station Lantern | Sổ tay | Sau MVP |
| STY-213 | Bản Lodestar Survey treo tường ở Lantern / Lantern Lodestar Survey Copy | Vật manh mối | Đặc biệt | 0 | - | - | Station Lantern | Sổ tay | Sau MVP |
| STY-301 | Mẫu mang dấu săn bắt Wardens / Hunt-marked Sample | Vật nhiệm vụ | Đặc biệt | TBD | - | - | Station Flint | Nộp về trạm | Sau MVP |
| STY-311 | Bản ghi chuyển tin The Lattice và sổ hải trình / Lattice Relay Record | Vật manh mối | Đặc biệt | 0 | - | - | Cốt truyện | Sổ tay | Sau MVP |
| STY-312 | Lời tuyên bố khu bảo hộ / Protected Zone Declaration | Vật manh mối | Đặc biệt | 0 | - | - | Cốt truyện | Sổ tay | Sau MVP |
| STY-313 | Xác máy thu hoạch / Harvester Wreck | Vật manh mối | Đặc biệt | 0 | - | - | Cốt truyện | Sổ tay | Sau MVP |
| STY-401 | Hộp ghi hành trình Cradle / Cradle Flight Recorder | Vật nhiệm vụ | Đặc biệt | TBD | - | - | Cradle Interior | Nộp về trạm, RCP-207 | Sau MVP |
| STY-411 | Vết vũ khí trên vỏ Cradle / Weapon Scars on Cradle Hull | Vật manh mối | Đặc biệt | 0 | - | - | Cradle Interior | Sổ tay | Sau MVP |
| STY-412 | Hiến chương định cư United Accord / United Accord Settlement Charter | Vật manh mối | Đặc biệt | 0 | - | - | Cradle Interior | Sổ tay | Sau MVP |
| STY-414 | Bản gốc Lodestar Survey / Original Lodestar Survey | Vật manh mối | Đặc biệt | 0 | - | - | Cradle Interior | Sổ tay | Sau MVP |
| STY-501 | Bản đồ sao thật / True Star Chart | Vật nhiệm vụ | Đặc biệt | TBD | - | - | Warden Rig | Nộp về trạm, RCP-207 | Sau MVP |
| STY-502 | Lệnh phục kích Cradle mang dấu Daskel / Daskel-Marked Ambush Order | Vật manh mối | Đặc biệt | 0 | - | - | Warden Rig | Sổ tay | Sau MVP |
| STY-601 | Thẻ tên buồng ngủ đông / Cryo Pod Nameplate | Vật manh mối | Đặc biệt | 0 | - | - | Station Cinder | Treo ở khoang ngủ đông | MVP |
| STY-701 | Gói tin mật / Sealed Dispatch | Vật nhiệm vụ | Đặc biệt | TBD | - | - | Khoang liên lạc | Fabricator (RCP-742), RCP-742 | Sau MVP |
| BNG-101 | Buồng ngủ đông (có người) / Cryo Pod | Vật kéo | Đặc biệt | - | - | Vành đai ngoài | Station Cinder | Đưa về trạm để cứu người | MVP |
| BNG-102 | Kén thoát hiểm của Ilsume / Ilsume Escape Pod | Vật kéo | Đặc biệt | - | - | Vùng trung tâm | Cốt truyện chương 3 | Đưa về trạm để cứu Sevra | Sau MVP |
<!--/B:ITEM-->

## 4. Trường hợp biên

| Trường hợp | Luật |
|---|---|
| Cargo còn thiếu vài gram | Không nhặt, hiện số kg còn thiếu. Vật nằm lại tới hết chuyến |
| Node vỡ khi cả nhóm đầy Cargo | Loot nằm tại chỗ tới hết chuyến, không biến mất sớm |
| Dụng cụ đúng loại nhưng thiếu bậc | Không trừ độ bền, có tín hiệu báo cần bậc |
| Hai người cùng đánh một node | Damage cộng dồn, một bộ loot |
| Hai người cùng nhặt một vật | Host chỉ trao cho một người |
| Hai người cùng bấm chế dùng chung nguyên liệu | Host xử lý lần lượt, người sau thiếu thì bị từ chối, không trừ gì |
| Craft Missing mà kho đổi trước khi xác nhận | Hủy kế hoạch, hiện lại bản xem trước |
| Thất bại khi đang mang loot Scrapmaw | Loot xuất hiện lại ở khu boss, boss không hồi sinh |
| Thất bại khi đang mang trang bị vừa nhặt | Chưa thành sở hữu (PROPOSED). Trang bị đã sở hữu từ trước không mất |
| Hết đạn vũ khí phụ | Vũ khí không bắn, ô vẫn giữ, nhặt đạn trên map thì dùng tiếp |
| Đổi trang bị đã bắn nửa băng rồi đổi lại | Giữ số đạn cũ |
| Mất kết nối giữa chuyến | Theo luật C10 ở khung: quá hạn thì tính như thất bại |
| Công thức đòi mẫu chết bất kỳ loài của dải | Người chơi chọn loài, gợi ý con GTĐ thấp trước |

## 5. Ràng buộc vật lý của luật

| Ràng buộc | Lý do |
|---|---|
| Không công thức nào cho ra tài nguyên thô | Không có vòng lặp tạo giá trị |
| Công cụ không được cần nguyên liệu mà chỉ chính nó khai thác được | Tránh khóa cứng. Thermal Cutter không được đòi băng hay nước tinh khiết |
| Đồ thị công thức, sửa khoang và mốc truyện không có vòng | D-C1-16, kiểm bằng script khi điền số TBD |
| Băng và nước tinh khiết chỉ có sau Thermal Cutter | Sản phẩm CGO-104, CGO-113, UPG-OXY-1 và UPG-ENV-1 chỉ có sau khi mua Thermal Cutter, tức sau phiên bán đầu |
| Mỗi vật phẩm vật lý phải có kg lớn hơn 0 | Cargo chỉ giới hạn bằng kg |

## Co-op

Đúng với 1 đến 4 người, MVP kiểm ở 1 và 2 người.
- Chung: kho, mở khóa, Blueprint, công thức, nâng cấp Oxy, Cargo, Thruster, Suit (C3).
- Riêng: Cargo trong chuyến, trang bị, cấp trang bị, đạn, Loadout.
- Không công thức nào cần đúng N người. Loot không nhân theo số người, mật độ tài nguyên theo số người do [map.md](map.md) giữ.
- Ai cũng dùng được kho chung, không biểu quyết (C4). Chia Oxy và cứu người ngạt ở [nguoi-choi.md](nguoi-choi.md).

## 6. Yêu cầu cho engineer và tool

- Schema theo Master Config: ItemDefinition, ResourceNode, SalvageContainer, MiningToolStats, EquipmentDefinition, EquipmentLevelStats, RecipeDefinition, Ingredient, RecipeOutput, TradeProduct, LootTable. Ô trống là chưa có giá trị, không phải 0.
- ResourceNode: BelowTierDamageMultiplier bằng 0, AllowSimultaneousMining đúng, LootMultiplierByPlayerCount bằng 1.
- RecipeDefinition: ExecutionMode Instant cho Xưởng, FabricatorJob cho sản phẩm, đầu ra đúng 1 đơn vị. Công thức sản phẩm sinh học nhận nhóm {mẫu chết, mẫu sống} của một loài, QualityMode Inherit.
- ItemInstance của mẫu: loài, sao, gram.
- Đồng bộ co-op: host giữ độ bền node, trạng thái hòm, loot trên mặt đất, kho.
- Sự kiện đề xuất: `item_pickup`, `node_break`, `container_open`, `craft_confirm`, `gate_blocked` (dụng cụ, bậc). gd-tech ghi ở [ky-thuat.md](ky-thuat.md).
- Kiểm khi nhập data: ID duy nhất, mọi nguyên liệu có trong ITEM LIST, mọi vật phẩm có nguồn và chỗ dùng, không vòng phụ thuộc.
- Sim cũ đọc các bảng này đã chuyển vào `tools/luu-tru/` hoặc viết cho luật cũ (`sim/economy/`). Kết quả của chúng không còn là bằng chứng.

## 7. Art, UI, tutorial, audio

| Sự kiện | Hình | Âm | Tutorial | Nhãn |
|---|---|---|---|---|
| Nhặt | Vật bay vào người, kg Cargo nhảy số | Tiếng nhặt cao dần theo độ hiếm | Bấm để nhặt | MVP |
| Mở hòm | Vòng giữ phím, nắp bật | Tiếng chốt | Giữ để mở | MVP |
| Đánh node | Nứt dần theo độ bền còn lại, mảnh văng | Tiếng hit, tiếng vỡ | Khoan quặng | MVP |
| Cắt bằng Salvage Cutter | Đĩa cưa quay, tia lửa phun thành quạt theo chiều đĩa, vết cắt dài dần theo độ bền đã mất | Đĩa cưa rít, trầm xuống khi ăn vào kim loại | Tháo tấm vỏ | MVP, PROPOSED |
| Thiếu bậc hoặc sai dụng cụ | Tia lửa bật ra, biểu tượng dụng cụ và bậc | Tiếng kim loại chát | Lần đầu chạm | MVP |
| Cargo đầy | Số kg đỏ, vật nảy ra | Cảnh báo ngắn | Thả đồ | MVP |
| Chế xong | Vật hiện ngay trên bàn Xưởng | Tiếng máy ngắn | Chế vật liệu đầu tiên | MVP |
| Phẩm cấp | Cùng model, viền màu, sao, nhãn chữ | - | Chú giải trong Menu | MVP |

Mọi ID trong bảng ITEM và TOOL cần icon 2D. Trang bị 6 món cần sprite cầm hai tay. Không làm model riêng cho từng cấp phẩm (D-C1-13). Trạng thái quan trọng có hình kèm màu.

## 7b. Cảm giác

- Tham chiếu cảm giác Dave the Diver: nhặt trả lời ngay, đánh node thấy tiến độ. Không lấy asset.
- PROTOTYPE: phản hồi nhặt dưới 0,1 giây, mỗi hit có rung và mảnh văng, vỡ node có khựng ngắn.
- Phản tham chiếu: thanh tiến độ đứng yên để chờ.

## 8. Đo và nghiệm thu

Đo ở playtest: kg và số món mang về mỗi chuyến, tỉ lệ chuyến kết thúc vì Cargo so với Oxy (D-EXP-67), số lần chạm hard gate, món nào không ai nhặt, trang bị nào không ai mang, thời gian từ thiếu vật liệu tới chế xong.

Nghiệm thu (đạt hoặc không):
1. Bay qua phế liệu không tự nhặt.
2. Dụng cụ thiếu bậc đánh 20 hit, độ bền không đổi.
3. Hai người đánh một node nhanh hơn một người, số loot bằng nhau.
4. Với Tether và Drill, lấy đủ vật liệu sửa Khoang neo và Xưởng.
5. Chế và nâng cấp xong ngay, thiếu một món thì kho không đổi.
6. Người 1 mua Thermal Cutter, người 2 không tự có.
7. Sản phẩm mang đúng cấp của mẫu đầu vào.
8. Mọi nguyên liệu trong tab Recipe có trong ITEM LIST.

## 9. Lệch khỏi tham chiếu (Dave the Diver)

| Điểm | Dave | The Novent | Lý do |
|---|---|---|---|
| Sức chứa | kg, quá tải bơi chậm | kg, đầy thì không nhặt thêm, không phạt | Giữ đơn giản (D-EXP-02) |
| Khai thác | Ít trọng tâm | Node theo dụng cụ chuyên biệt, hard gate | Lý do để quay lại vùng cũ sau nâng cấp |
| Vũ khí | Nhiều biến thể, nhánh | 6 món, nâng cấp một đường | Vừa sức 1 artist và 4 dev |
| Công thức món | Cấp món riêng | Cấp theo chất lượng mẫu, cùng model | Ít art, thưởng kỹ năng bắt |

## 10. Câu hỏi mở

| # | Câu hỏi | Phương án | Ai quyết |
|---|---|---|---|
| 1 | Arc Eel bắt sống được ở chương 1 không, cần Tether cấp mấy? | Cho bắt với Tether cấp 2, đúng tinh thần D-EXP-19 | Lead chọn Tether cấp 2, D-GDD-02 |
| 2 | Blueprint BPR-111, 112 lấy ở đâu trong chương 1? | A: một từ hòm SLV-112, một từ nhiệm vụ sau tutorial bán. B: cả hai ở Shop | Lead chọn đặt trong Station Cinder, D-GDD-09 |
| 3 | SLV-112 đòi Salvage Cutter cấp 2 có hợp với chương 1 không? | Giữ làm phần thưởng quay lại Cinder (PROPOSED), hoặc hạ xuống bậc 1 | gd-world |
| 4 | Nguyên liệu mua Thermal Cutter, Salvage Cutter, Plasma Rifle | Chỉ dùng tài nguyên lấy được bằng tay, hòm và Drill | Đã đặt số thử ở mục 2.5, chờ playtest |
| 5 | Mẫu cá thể nặng hơn Cargo còn lại lúc bắt xong | A: thả thành vật trôi nhặt sau. B: không cho bắt | gd-combat (TBD-12) |

## Lịch sử thay đổi

| Ngày | Thay đổi | Lý do | Ai |
|---|---|---|---|
| 2026-11-20 | Bản đủ đầu tiên, thay Danh mục sơ bộ | Brief GD-025 | gd-items |
| 2026-11-20 | Đợt 4 sau QA GD-031: K9 sinh thiết 0,45, K26 bình Oxy, đúng 1 kiện chế (CGO-113), kiện lớn lại theo túi 80 Khối, The Scattering | Biên bản GD-031, brief đợt 4 | gd-items |
| 2026-11-20 | Dán 3 tab Salvage, ITEM LIST, Recipe lên Sheet (GD-032), đối chiếu KHỚP | Brief đợt 5 | gd-items |
| 2026-11-20 | Đợt 6 phản diện mới (GD-033): thêm STY-701, CGO-421, RCP-422 (luật C7), BNG-102, đổi STY-301, 412, 502, bỏ ý bản khảo sát bị giấu, sửa nguồn STY-501 và 502, kén ngoài K2 | Brief đợt 6, phiếu QA GD-033 | gd-items |
| 2026-11-20 | Đợt 9 GD-052: bán theo thùng (1 kiện = 2,5 thùng, lồng không chia), bỏ cỡ Nhỏ Vừa Lớn, bỏ tốc độ mang, bỏ máy đóng kiện và kệ kiện trong giờ giao thương, đóng thùng tự động lúc Mở giao thương (G2, G3, G4), sửa tab ITEM LIST và Recipe | Lead chốt giờ giao thương theo khung Dave, brief đợt 9 | gd-items |
| 2026-11-20 | Luật M4: nhãn BS-2 đến BS-5, STY-501, STY-502 đổi từ MVP sang Sau MVP (khớp combat BO8) | Phiếu QA GD-038 N1 | gd-items |
| 2026-11-20 | Bảng biên: host thoát về "điểm lưu gần nhất" thay "lần lưu đầu ngày" (khớp K23, C10) | Phiếu QA GD-038 N2 | gd-items |
| 2026-11-23 | Sửa câu văn theo đánh giá humanizer (production/reports/2026-11-23-humanizer-gdd.md): bỏ lịch sử trong thân luật, phủ định thừa, câu chốt lặp. Không đổi luật, số, ID. Chuyển xuống đây: ENG-105 từng tên "Lõi dẫn hướng Solace", đổi theo khung mới (Solace là mồi). Bỏ R(N) bằng N mũ 0,36, vì gd-world chỉ ra hai núm cho cùng một việc là thừa. SLV-101 bản trước nhặt tay nhanh gấp 2,5 lần khoan về GTĐ mỗi giây, đã giảm lượng, còn khoảng 1,2 lần, tỉ lệ này không đổi khi nhân đôi giây khai thác ở GD-030 | Rà văn phong GDD | gd-items |
| 2026-11-23 | Theo rà chéo Sheet nhóm C (qa/2026-11-23-ra-cheo-C.md): số icon vector khoảng 155 theo ITEM LIST. Không đổi luật | Rà văn phong GDD | gd-items |
| 2026-11-23 | Theo rà chéo Sheet nhóm B: sim/vat-pham.mjs chỉ ghi Nuôi ở nguồn tiêu mẫu sống của loài nuôi được, sinh lại khối ITEM (LIV-115 Latchjaw, LIV-312 Mirror Mantis). Không đổi luật | Rà văn phong GDD | gd-items |
| 2026-11-23 | Mục tiêu K9 tỉ lệ ròng mẫu sống so với hạ đổi 1,5 đến 2,0 thành 1,2 đến 2 lần (dòng 16, 60, 191, 592, 628, 642, 669, 715). sim/vat-pham.mjs đổi khoảng kiểm LIV sang 1,2 đến 2,0. Số k hiện dùng giữ 1,5, không đổi ID | Log GDM tự quyết dòng 110, khung mục 9 | gd-items |
| 2026-12-23 | Viết lại theo gói bàn giao 22/12. Đổi trang bị sang TOL-601 đến 607, công thức chế trang bị RCP-211 đến 214, Blueprint BPR-111, 112. Sản phẩm một công thức một đơn vị (RCP-6xx, 7xx), họ sinh học theo loài CGO-151 đến 154. Cargo tính kg, bỏ đơn vị Khối và cổng mềm chậm gấp 4 (hard gate). Mô chung SMP-101, 201, 301 và SMP-192, 292 gỡ, mẫu chết theo loài. Gỡ TOL-102, 201, 202, 203, 211, 301, 501, CON-102, 103, 106, BPR-101 đến 103, UPG-MIN, HAR, NET, RACK, CGO-105, 106, 107, 121, 141, 206, 207, 221, 306, 307, 321, RCP đóng kiện và đóng lồng, RCP-201 đến 204, 208, 132, 133, 136. Bỏ mục Kho cấp 2. Đổi tên SLV-103, 202 và COM-105. sim/vat-pham.mjs ngừng dùng | Brief đợt 14, D-EXP-09 đến 44, D-ST-01 đến 04, D-C1-11 đến 17 | gd-items |
| 2026-12-23 | GD-087: điền số thử chương 1 theo `config/chuong-1/`, chạy sim. Nhãn PROPOSED | Lead duyệt 11 đề xuất đợt 14 | GDM |
| 2026-12-24 | Ghi cỡ hình bảy điểm khai thác chương 1 | GDM duyệt concept vật phẩm 24/12, đo chồng hình trên chunk Xác lớn | GDM |
| 2026-12-24 | Ba hòm SLV-104, 111, 112 nhỏ lại còn 0,8, 0,75 và 1,1 u | Đồ vật phải đúng tỉ lệ với người (Lead), bảng `ban-giao/art/ti-le-do-vat.md` | GDM |
| 2026-12-24 | Đợt 26: giật lùi khi bắn, mỗi súng một lực (2.4). Số PROTOTYPE | Lead chơi bản web | gd-tech |
| 2026-12-25 | GD-116: số Plasma Rifle theo dáng bắn tỉa (E3, E5, giật lùi), thêm E7 dáng bảy món và cách cầm hai tay, hiệu ứng Salvage Cutter là máy cưa đĩa. Luật mở hòm và số Tê liệt không đổi | Lead chốt dáng 25/12 | gd-combat |
