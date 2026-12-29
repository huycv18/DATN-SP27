# GDD hệ thống: Combat, bắt Driftlife, loài, The Wardens, boss

Project: game-moi | Vai giữ: gd-combat | Trạng thái: hiện hành từ 2026-12-23, hướng thiết kế đủ, phần lớn số cân bằng còn TBD | Nguồn: `../../config/DecisionRegister.csv` (D-EXP-15 đến 37, 50 đến 54, 61, D-C1-06 đến 11, 14 đến 16, D-MAP-01), `../../nguon/goi-2212/06-Expedition-Detailed-Design.md` mục 4 và 5, `../../nguon/goi-2212/Chapter-1-Detailed-Design.md` C1-03, bảng CFG-04 của `../../config/Master-Config-Specification.md`

Nhãn LOCKED, PROTOTYPE, REFERENCE, PROPOSED, TBD đọc theo [khung game](../00-khung-game.md). Cột "Nhãn" trong bảng danh mục chỉ ghi phạm vi MVP hay Sau MVP. Ô ghi TBD là chưa có số, không phải bằng 0.

| Đại lượng | Đơn vị |
|---|---|
| Oxy | điểm. Hao nền 1 điểm mỗi giây, nên trúng đòn 8 Oxy là mất 8 giây thở ([nguoi-choi.md](nguoi-choi.md)) |
| HP của Driftlife và boss | số nội bộ, không hiện lên màn hình |
| Khoảng cách | u, người chơi cao 1 u, đo trên mặt phẳng chơi L1 |
| Capture Power, Capture Resistance | điểm |

## Tóm tắt

Người chơi chỉ có một thanh Oxy và luôn mang theo Plasma Tether. Một phát Tether vừa gây sát thương vừa thử bắt. Con vật hết HP thì thành mẫu chết, bắt được khi còn sống thì thành mẫu sống 1 đến 3 sao theo HP còn lại. Vì vậy câu hỏi của mọi cuộc gặp là bắn thêm một phát nữa hay dừng lại và giữ ngắm. Stasis Gun bắn kim làm con vật tê liệt mà không gây sát thương, Plasma Rifle là súng bắn tỉa để hạ từ xa. Chương 1 có 4 loài Driftlife và boss Scrapmaw. 11 loài, 4 đơn vị The Wardens và 4 boss còn lại là Sau MVP, giữ ý tưởng để làm tiếp.

## Hiện hành

| Mục | Luật ngắn | Trạng thái |
|---|---|---|
| Bắt bằng Plasma Tether | Sát thương trước, rồi mới xét bắt. Giữ ngắm và bay theo tới khi xong | LOCKED D-EXP-15, 16 |
| Chết trước khi bắt xong | HP về 0 luôn thắng, con vật thành mẫu chết của đúng loài | LOCKED D-EXP-16, D-C1-11 |
| Chất lượng | Mẫu chết 1 loại, mẫu sống 1, 2, 3 sao theo HP còn lại | LOCKED D-EXP-17, D-C1-14. Ngưỡng 30% và 70% là REFERENCE |
| Lệch ngắm hoặc quá tầm | Có Grace Period, hết thì con vật thoát | LOCKED D-EXP-20 |
| Loài nào bắt được | Driftmoth, Skitter Ray, Sting Krill bằng Tether cấp 1. Arc Eel cần Tether cấp 2 | LOCKED D-EXP-19, D-GDD-02 |
| Stasis Gun | Không sát thương, dùng lại không giới hạn số lần | LOCKED D-EXP-28 |
| Sinh vật tấn công | Mỗi con tự quyết theo AI của nó, không có hạn mức số con được đánh cùng lúc | LOCKED D-EXP-25 |
| HP Driftlife | Đã mất thì giữ nguyên tới hết chuyến | LOCKED D-EXP-27 |
| Boss | Cơ chế riêng, không thanh HP, bỏ trận thì reset, đã hạ thì không quay lại | LOCKED D-EXP-29 đến 32 |
| Scrapmaw | Phá 3 điểm neo bằng Plasma Tether rồi đánh lõi khi lộ. Một cách thắng | LOCKED D-C1-09, 10 |
| Loài MVP | Driftmoth, Skitter Ray, Sting Krill, Arc Eel, dùng cho cả ngày và đêm | LOCKED D-C1-08 |
| Mọi con số về Capture Resistance, thời gian bắt, tê liệt, HP boss | Chương 1 có số thử ở mục 3.3 và 3.9. Chương 2 đến 5 chưa có | PROPOSED, TBD-11, TBD-15 |

## 1. Mục đích với người chơi

- Cảm giác: tôi là người sống sót khéo tay. Tôi đọc con vật, chọn đúng lúc dừng bắn, và lấy được thứ mình cần với ít Oxy nhất.
- Quyết định mỗi lần gặp Driftlife: bắt sống (đáng giá hơn, phải đứng gần và giữ ngắm), hạ (chắc ăn, được mẫu chết), hay né (giữ Oxy cho việc khác). Hai hoạt động Driftlife Capture và Driftlife Hunting đều tùy chọn (LOCKED R03-ACTIVITIES).
- Pillar phục vụ: CP2 (mỗi đòn trúng là mất giây thở, mỗi phát bắn thêm là rủi ro mất mẫu sống), CP4 (nâng cấp Tether mở thêm loài bắt được), CP1 (mỗi loài một hành vi phải đọc), CP5 (mỗi boss một cơ chế).
- 30 giây đầu: một đám Driftmoth trôi quanh mảnh vỡ, không đánh. Người chơi bắn thử một phát, luồng sáng bám vào một con, giữ ngắm và bơi theo thì nó bị hút về và thành mẫu sống. Bắn quá tay thì nó chết, thân còn nguyên, thành mẫu chết. Hai kết quả đó dạy trọn luật bắt.

## 2. Luật

### 2.1 Trúng đòn, né và ngắm

1. **Sát thương lên người chơi trừ thẳng vào Oxy** (LOCKED D-EXP-03, K1). Không có thanh HP hay stamina của người chơi. Oxy về 0 thì xử theo K2 ở [nguoi-choi.md](nguoi-choi.md).
2. **Phản ứng khi trúng tùy loại đòn** (LOCKED D-EXP-24). Mỗi đòn trỏ tới một nhóm phản ứng (bảng 3.6): đẩy lùi bao xa, mất điều khiển bao lâu, được miễn sát thương bao lâu sau đó, và có ngắt việc đang làm hay không. Ví dụ: gai Sting Krill chỉ làm khựng một nhịp, còn cú phóng điện của Arc Eel hất người chơi ra xa.
3. **Ngắt thao tác do nhóm phản ứng quyết định.** Có bốn công tắc riêng: đang bắt, đang khai thác, đang tương tác, đang chia Oxy. Mặc định cả bốn đều tắt (PROTOTYPE, bảng HitReaction). Không ngắt trực tiếp thì cú đẩy lùi vẫn có thể làm lệch ngắm và đưa cuộc bắt vào Grace Period.
4. **Dash có một khoảng miễn sát thương ngắn ở đầu**, không phải cả cú Dash (LOCKED D-EXP-23). Số ở [nguoi-choi.md](nguoi-choi.md).
5. **Ngắm tự do, độc lập với hướng bay** (LOCKED D-EXP-01). Không khóa mục tiêu. Gamepad có hỗ trợ ngắm nhẹ, kéo về mục tiêu gần tâm ngắm nhất. Góc hỗ trợ thử 6 độ mỗi bên (PROPOSED, TBD-12).
6. **Không có sát thương đồng đội** (C1 không PvP). Tether, Stasis Gun và Plasma Rifle đi qua đồng đội như không có ai (PROPOSED).
7. **Người đang ngạt không bị nhắm và không nhận sát thương** (REFERENCE, đi cùng K27).
8. **Trong trạm không dùng được vũ khí** (REFERENCE).

### 2.2 Đòn của sinh vật

9. **Mọi đòn có ba pha: Báo trước, Đánh, Hồi** (REFERENCE, trường TelegraphDuration, ActiveDuration, RecoveryDuration của AttackPattern). Báo trước có cả hình và tiếng. Vùng trúng chỉ gây sát thương trong pha Đánh. Pha Hồi là lúc con vật hở sườn.
10. **Đòn phải né được** (V-018). Báo trước không ngắn hơn mức tối thiểu ở bảng 3.5. Người chơi né được bằng bay thường, Dash là cách né thoải mái hơn. Đòn nón tầm trên 3 u tính như đòn vùng cùng tầm (PROPOSED).
11. **Hướng đòn khóa ở cuối pha Báo trước** (PROTOTYPE, TargetLockTiming là EndTelegraph). Trong pha đó con vật vẫn xoay theo mục tiêu.
12. **Đòn chạm không có pha Báo trước** nhưng chỉ xảy ra khi người chơi tự bay vào con vật, và không quá 5 Oxy mỗi lần (REFERENCE).
13. **Mỗi con tấn công độc lập** (LOCKED D-EXP-25). Không có luật giới hạn bao nhiêu con được đánh cùng lúc. Sức ép của một đàn được chỉnh bằng số con, hồi chiêu, độ trễ phản công và thời gian miễn sát thương sau khi trúng.

Ví dụ: bắn một con Sting Krill, cả đàn quay lại. Chúng đổi màu rồi lao vào từng con một vì mỗi con có nhịp riêng, chứ không phải vì game bắt chúng xếp hàng. Bay ngang một nhịp là né được phần lớn đàn.

### 2.3 Plasma Tether: một phát bắn

Plasma Tether (TOL-601) là vũ khí mặc định, luôn ở ô cố định của Toolbelt, không tốn đạn (LOCKED D-EXP-15, 21, 40). Nó bắn luồng năng lượng, không phải dây hay mũi lao vật lý. Không có thanh năng lượng, không quá nhiệt, không minigame tách rời (LOCKED D-EXP-15).

```mermaid
flowchart TD
  A["Nhấn bắn, luồng trúng con vật"] --> B["Trừ HP một lần theo DamagePerHit"]
  B --> C{"HP còn trên 0?"}
  C -->|"Không"| D["Chết: rơi mẫu chết của loài"]
  C -->|"Có"| E{"Loài này bắt được bằng Tether, và cấp Tether đủ?"}
  E -->|"Không"| F["Chỉ nhận sát thương, báo không bắt được"]
  E -->|"Có"| G{"HP đã xuống tới ngưỡng bắt?"}
  G -->|"Chưa"| H["Báo chưa đủ yếu, phải bắn tiếp"]
  G -->|"Rồi"| I{"Capture Power từ mức kháng hiệu lực trở lên?"}
  I -->|"Không"| H
  I -->|"Có"| J["Đang bắt: luồng bám vào con vật"]
```

14. **Sát thương tính trước, một lần cho mỗi phát** (LOCKED D-EXP-16, PROPOSED I-CFG-05 cho phần "một lần"). Giữ ngắm sau đó không gây thêm sát thương.
15. **HP về 0 thì chết**, dù phát đó đủ sức bắt (LOCKED D-EXP-16, trường DamageBeforeEligibility).
16. **Còn sống thì xét bắt theo đúng thứ tự** (PROPOSED I-CFG-04): loài và cách bắt, cấp Tether so với cấp tối thiểu của loài, HP còn lại so với ngưỡng HP của loài, cuối cùng là Capture Power so với Capture Resistance. Trượt ở bước nào thì dừng ở bước đó và báo đúng lý do.
17. **Kết quả không có may rủi** (PROPOSED I-CFG-04). Cùng con vật, cùng HP, cùng cấp Tether thì luôn ra cùng kết quả.
18. **Con càng yếu càng dễ bắt.** Capture Resistance gốc của loài nhân với một đường cong theo HP còn lại (PROPOSED I-CFG-04, hình đường cong là TBD-12). Loài khó còn có ngưỡng HP riêng, phải làm yếu tới đó mới xét bắt (LOCKED D-EXP-16).
19. **Loài vượt khả năng của Tether chỉ nhận sát thương** (LOCKED D-EXP-16, 19). Nâng cấp Tether mở thêm loài, một số loài cần trang bị chuyên dụng.
20. **Mỗi lần nhấn là một phát.** Giữ nút để giữ luồng đang bám, không tự bắn phát kế (PROPOSED). Riêng với Scrapmaw, giữ nút thì bắn tiếp, xem luật 66b. Lý do: loài 10 HP chết sau 4 phát Tether cấp 1, tự bắn liên tục sẽ giết mẫu ngoài ý muốn.

### 2.4 Giữ ngắm và bay theo

```mermaid
stateDiagram-v2
  [*] --> TuDo
  TuDo --> TuDo: Trúng Tether, chưa đủ điều kiện bắt
  TuDo --> DangBat: Trúng Tether, đủ điều kiện bắt
  TuDo --> TeLiet: Trúng Stasis Gun
  TeLiet --> TuDo: Hết thời gian tê liệt
  TeLiet --> DangBat: Trúng Tether, đủ điều kiện bắt
  TeLiet --> BatDuoc: Bắt tay xong, nếu loài cho phép
  DangBat --> ChaoDao: Lệch ngắm hoặc quá tầm
  ChaoDao --> DangBat: Chỉnh lại trước khi hết Grace Period
  ChaoDao --> TuDo: Hết Grace Period, con vật thoát
  DangBat --> BatDuoc: Đủ thời gian giữ ngắm
  TuDo --> Chet: HP về 0
  TeLiet --> Chet: HP về 0
  DangBat --> Chet: HP về 0 do đồng đội bắn
  ChaoDao --> Chet: HP về 0 do đồng đội bắn
  BatDuoc --> [*]
  Chet --> [*]
```

21. **Đang bắt.** Người chơi giữ luồng trên con vật và bay theo nó (LOCKED D-EXP-15). Loài nhỏ bị hút dần về phía người chơi. Loài kháng cự vùng vẫy, đổi hướng và kéo giãn khoảng cách. Người chơi vẫn bay và Dash bình thường. Đổi trang bị hoặc thả nút là bỏ luồng, tính như lệch ngắm (PROPOSED).
22. **Tiến độ chỉ chạy khi ngắm còn hợp lệ**: góc lệch trong giới hạn, khoảng cách trong tầm bắt, không có vật cản ở L1 chắn giữa (phần vật cản là PROPOSED). Đủ thời gian thì bắt được.
23. **Grace Period.** Lệch ngắm hoặc quá tầm thì cuộc bắt chao đảo: tiến độ dừng, đồng hồ Grace Period chạy (LOCKED D-EXP-20). Chỉnh kịp thì chạy tiếp từ chỗ dừng. Grace Period dùng dở không đầy lại ngay, phải giữ ổn định một lúc mới hồi (PROPOSED I-CFG-05).
24. **Con vật thoát** khi hết Grace Period. Tiến độ về 0, HP đã mất giữ nguyên, con vật chạy hoặc phản công theo loài. Muốn bắt lại phải bắn lại, tức mất thêm HP (LOCKED D-EXP-16, 20).
25. **Con đang bị bắt không ra đòn mới** (PROPOSED). Đòn đã vào pha Đánh thì chạy hết. Đồng loại quanh đó vẫn đánh bình thường.

Ví dụ: người chơi bám được một con Skitter Ray. Nó ngoặt gấp sau một tấm vỏ tàu, vòng sáng quanh nó chuyển sang chớp. Người chơi Dash qua mép tấm vỏ, đưa tâm ngắm trở lại và vòng sáng chạy tiếp. Lần ngoặt thứ hai tới ngay sau đó, Grace Period chưa kịp hồi, nó giật ra và lao đi với vết thương vẫn còn.

### 2.5 Ba kết quả

| Kết quả | Khi nào | Người chơi nhận | Sau đó |
|---|---|---|---|
| Bắt được | Giữ ngắm đủ thời gian, hoặc bắt tay xong | Mẫu sống của loài, 1 đến 3 sao | Con vật rời map |
| Chết | HP về 0 do bất kỳ nguồn nào | Mẫu chết của đúng loài, rơi ra thành vật nhặt tay | Thân còn nguyên, buông lơi, màu xỉn |
| Thoát | Hết Grace Period | Không gì | Con vật còn đó với HP hiện có |

26. **Sao chốt lúc bắt xong** theo HP còn lại chia HP tối đa (LOCKED D-EXP-17). Ngưỡng tính cả mốc dưới: từ 70% là 3 sao, từ 30% là 2 sao, thấp hơn là 1 sao (REFERENCE).
27. **Mẫu chết chỉ có một cấp** và luôn theo loài, không gộp thành mô sinh học chung (LOCKED D-C1-11, 14).
28. **Mẫu sống và mẫu chết đều vào Cargo, tính bằng kg** (LOCKED D-EXP-18). Mỗi cá thể có cân nặng riêng trong khoảng của loài, hình vẽ không to nhỏ theo cân (LOCKED D-EXP-36), chỉ lệch cỡ ngẫu nhiên 0,88 đến 1,12 (LOCKED 2026-12-26). Mẫu sống giữ kg riêng và không chết trong chuyến.
29. **Cargo không đủ chỗ lúc bắt xong**: mẫu sống trôi tại chỗ như vật đã thả, nằm tới hết chuyến, ai còn chỗ thì nhặt (PROPOSED, dựa trên D-EXP-41, chờ TBD-12).
30. **Mẫu chết nhặt tay** như mọi vật rơi khác (LOCKED D-EXP-09).

**Ví dụ tính bằng số thử.** Driftmoth có 10 HP (REFERENCE). Tether cấp 1: sát thương 3, Capture Power 15, nhịp 0,8 giây (PROTOTYPE).

| Sau phát | HP còn | Tỷ lệ | Bắt xong lúc này thì được | Nếu bắn tiếp |
|---|---|---|---|---|
| 1 | 7 | 70% | 3 sao, sát đúng ngưỡng | Xuống 2 sao |
| 2 | 4 | 40% | 2 sao | Xuống 1 sao |
| 3 | 1 | 10% | 1 sao | Chết |
| 4 | 0 | 0% | Mẫu chết | |

Phát đầu chỉ dẫn tới Đang bắt khi ở mức 70% HP, Capture Resistance đã nhân đường cong không quá 15. Người chơi để tuột sau phát đầu thì lần bắt lại chỉ còn tối đa 2 sao. Với chuyến 2 người, kháng nhân 1,15 (PROTOTYPE), nên Tether cấp 1 chỉ thắng được kháng gốc sau đường cong tới 13,04.

### 2.6 Ca bất khả thi: con vật chết trước khi bắt được

Đây là rủi ro phải thử đầu tiên khi có build (TBD-12, V-014, V-015). Vì mỗi phát vừa bắt vừa gây sát thương, một loài HP thấp có thể không còn mức HP nào vừa sống vừa bắt được. Có ba dạng:

| Dạng | Xảy ra khi | Người chơi thấy |
|---|---|---|
| Không bắt được | Ngưỡng HP của loài thấp hơn mức HP sống sót cuối cùng, hoặc Capture Power không thắng kháng ở bất kỳ mức HP nào còn sống | Báo chưa đủ yếu, bắn thêm một phát thì nó chết |
| Không đạt 3 sao | Một phát lấy hơn 30% HP tối đa | Bắt ngay phát đầu vẫn chỉ 2 sao hoặc thấp hơn |
| Nâng cấp làm mẫu xấu đi | Tether cấp sau mạnh tay hơn trong khi HP loài giữ nguyên | Vừa mua nâng cấp thì hết bắt được Driftmoth 3 sao |

Phép tính từ sát thương từng cấp, chưa phải playtest. Cấp 2 theo D-GDD-01 (gói ghi 4, khi đó Driftmoth hết cửa 3 sao). Cấp 3 đến 5 còn là số của gói, phải đặt lại khi làm chương 2:

| Tether | Sát thương | HP tối thiểu của loài để còn cửa 3 sao | Driftmoth, Sting Krill (10 HP) | Skitter Ray (20 HP) | Arc Eel (80 HP) |
|---|---|---|---|---|---|
| Cấp 1 | 3 | 10 | Chết ở phát 4. Tốt nhất 3 sao | Chết ở phát 7. Tốt nhất 3 sao | Chết ở phát 27 |
| Cấp 2 | 3 | 10 | Như cấp 1 | Như cấp 1 | Như cấp 1 |
| Cấp 3 | 5 | 16,67 | Chết ở phát 2. Tốt nhất 2 sao | Chết ở phát 4. Tốt nhất 3 sao | Chết ở phát 16 |
| Cấp 4 | 7 | 23,33 | Chết ở phát 2. Tốt nhất 2 sao | Chết ở phát 3. Tốt nhất 2 sao | Chết ở phát 12 |
| Cấp 5 | 9 | 30 | Chết ở phát 2. Tốt nhất 1 sao | Chết ở phát 3. Tốt nhất 2 sao | Chết ở phát 9 |

31. **Điều kiện dữ liệu**: mỗi loài được đánh dấu bắt sống phải còn ít nhất một mức HP vừa sống vừa đủ điều kiện bắt, với mọi cấp trang bị người chơi có thể cầm khi gặp loài đó. Công cụ mô phỏng báo đỏ khi vi phạm (PROPOSED, theo CFG-04).
32. **Bốn núm chỉnh khi gặp ca này**, theo thứ tự nên thử (PROPOSED): giữ sát thương Tether gần như phẳng qua các cấp và chỉ tăng Capture Power, tầm, cấp bắt. Tăng HP loài nhỏ. Nới đường cong kháng ở HP cao để bắt được ngay phát đầu. Dùng đường Stasis Gun rồi bắt tay, vốn không gây sát thương.

### 2.7 Vai của từng vũ khí

Tên, cách mở, công thức và chỉ số từng cấp nằm ở [vat-pham.md](vat-pham.md). Mục này giữ hành vi và công thức.

| Trang bị | Sát thương | Bắt sống | Đạn | Dùng khi | Phạm vi |
|---|---|---|---|---|---|
| Plasma Tether (TOL-601) | Có, một lần mỗi phát | Có, giữ ngắm | Vô hạn, LOCKED | Mọi lúc. Đủ để qua cả chương 1 | MVP |
| Stasis Gun (TOL-602) | 0, LOCKED | Mở đường bắt tay cho loài nhỏ | Có hạn, nạp đầy đầu chuyến | Giữ con vật đứng yên, tạo cửa sổ đánh, thoát thân | MVP |
| Plasma Rifle (TOL-603) | Có, 16 mỗi phát ở cấp 1 (PROPOSED) | Không, chỉ cho mẫu chết | Có hạn, nạp đầy đầu chuyến | Hạ Arc Eel từ xa, tỉa bớt đàn trước khi chúng tới, đánh lõi boss | MVP |
| Containment Gun (TOL-607) | TBD-13 | Bắt loài khó, cơ chế TBD-13 | TBD-13 | Loài vượt khả năng Tether | Sau MVP, LOCKED D-C1-15 |

**Stasis Gun**: kiểu súng gây mê, bắn kim mang năng lượng (hướng dáng LOCKED, Lead 2026-12-25). Kim chỉ là hình, cách tính trúng và số Tê liệt không đổi (PROPOSED).

33. **Trúng thì con vật vào Tê liệt**: không di chuyển chủ động, không ra đòn, chỉ trôi chậm. Đòn đang trong pha Báo trước bị hủy (PROTOTYPE, InterruptAttackOnStasis). Không mất HP (LOCKED).
34. **Dùng lại không giới hạn số lần** trên cùng một con (LOCKED D-EXP-28). Phát trúng mới đặt lại đồng hồ về đủ thời gian, không cộng dồn, và không yếu dần theo số lần (PROPOSED I-CFG-06). Thứ chặn việc giữ con vật mãi mãi là số đạn.
35. **Miễn nhiễm theo loài** được phép có (PROPOSED I-CFG-06). Loài nào, kháng bao nhiêu, bao lâu là TBD-14.
36. **Bắt tay**: loài nhỏ đang Tê liệt thì bay tới giữ tương tác để bắt (gói thiết kế, 06 mục 4). Loài phải bật cả hai cờ: StasisHand trong cách bắt và CanCaptureDuringStasis. Hết Tê liệt giữa lúc giữ thì hỏng, con vật trở lại tự do (PROPOSED). Thời gian và tầm bắt tay là TBD-12.
37. **Hai đường bắt phải cùng có lý do dùng.** Bắt tay không mất HP nên con còn đầy HP luôn ra 3 sao. Đường này được cân bằng bằng đạn hữu hạn, một ô Toolbelt và việc phải áp sát (PROPOSED). Config cho phép đặt ngưỡng HP và cấp riêng cho từng cách bắt nếu nó trội quá.

**Plasma Rifle**: kiểu súng bắn tỉa (hướng dáng LOCKED, Lead 2026-12-25). Xa hơn Tether, chậm, mạnh từng phát, ít đạn, đổi lấy cơ hội mẫu sống (PROPOSED, TBD-13). Không trận nào bắt buộc phải có (I-C1-14, V-016).

37b. **Mỗi lần nhấn là một phát**, giữ nút không bắn tiếp (PROPOSED). Lý do: cả chuyến chỉ có 12 viên, giữ quá tay là mất 8% số đạn.
37c. **Không bắn trúng thứ người chơi không được báo là có ở đó** (PROPOSED). Trên máy tính, ngắm gần mép màn thì camera trượt để cuối tầm nằm trong khung ([ky-thuat.md](ky-thuat.md) luật 35), và Plasma Rifle không trúng con có điểm chân còn ngoài khung. Phần này lo lúc đang bay nhanh, lúc bật Giảm chuyển động và màn hình tỉ lệ khác. Trên màn chạm camera không trượt, thay vào đó có dấu đích ở mép màn: có dấu thì phát bắn trúng đủ tầm. Luật của dấu ở mục Camera gần trên điện thoại, 2.10.
37d. **Một phát hạ được Driftmoth và Sting Krill ngay ở cấp 1 là ý đồ** (PROPOSED). Hai loài có 10 HP, nên muốn tránh thì mỗi phát phải dưới 10 sát thương và súng không còn là súng bắn tỉa. Cái giá là mất hẳn mẫu sống của con đó. Hạ một con Sting Krill bằng một phát vẫn làm cả đàn báo động.

| Số phát trúng để hạ (`sim/chuong-1.mjs`) | HP | Rifle cấp 1 | Rifle cấp 2 | Tether cấp 1 |
|---|---|---|---|---|
| Driftmoth, Sting Krill | 10 | 1 | 1 | 4 |
| Skitter Ray | 20 | 2 | 1 | 7 |
| Arc Eel | 80 | 5 | 4 | 27 |
| Lõi Scrapmaw | 75 | 5 | 4 | 25 |

**Đạn**

38. Vũ khí có hạn đạn được **nạp đầy miễn phí đầu mỗi chuyến** (LOCKED D-EXP-21). Hết đạn thì vũ khí đó không bắn được cho tới khi nhặt được đạn trên map.
39. **Đổi ô hay đổi vũ khí không nạp lại đạn** (LOCKED D-EXP-21). Số đạn đi theo món vũ khí, kể cả khi thả xuống rồi nhặt lại (PROPOSED).
40. Sức chứa, số đạn mỗi lần nhặt và nơi rơi đạn là TBD-13.

**Dụng cụ khai thác** (Mining Drill, Thermal Cutter, Salvage Cutter) không gây sát thương lên Driftlife và boss (PROPOSED, gói chỉ định nghĩa Mining Damage lên node).

### 2.8 AI Driftlife thường

41. **Thư viện hành vi chung, cấu hình theo loài** (LOCKED D-EXP-37). Module có sẵn: Idle, Patrol, Flee, Chase, Attack, Return, GroupAlert. Thêm loài mới là ghép module và số, không viết AI mới. Boss có kiến trúc riêng.
42. **Phát hiện theo hướng và tầm của loài** (LOCKED D-EXP-34). Không mặc định loài nào cũng thấy đủ 360 độ. Người chơi vòng ra sau lưng một con có góc nhìn hẹp thì tới gần được. Vật cản ở L1 chặn tầm nhìn (PROTOTYPE). Vật ở L0 thì không (LOCKED D-MAP-01).
43. **Bỏ đuổi theo loài** (LOCKED D-EXP-26). Mỗi loài có khoảng cách, độ trễ và cách quay về riêng (bảng 3.4).
44. **HP đã mất không hồi trong chuyến** (LOCKED D-EXP-27), kể cả khi người chơi bỏ đi rồi quay lại. Bắn dở một con Arc Eel, chạy về lấy hơi rồi trở lại vẫn thấy vết thương cũ.
45. **Đàn dùng hành vi nhóm nhẹ** (LOCKED D-EXP-33): tụ lại, cùng hướng, tránh chồng nhau, cùng báo động. Không mô phỏng hệ sinh thái.
45a. **Con Driftmoth dạy bắt** (PROPOSED, GD-181). Ngoại lệ của luật 24 và 45, một lần mỗi thế giới, co-op dùng chung một lần.
    - Chọn con: sau khi sửa Khoang neo và người chơi có mang Tether, con Driftmoth gần nhất lúc người chơi vào cách 7 u. Chọn rồi thì giữ đúng con đó, dấu hướng dẫn cũng chỉ vào nó.
    - Đứng yên tối đa 20 giây, chỉ đếm khi người chơi ở trong 7 u. Hết giờ thì nó trở lại hành vi thường.
    - Trong lúc đó nó không bỏ chạy, kể cả khi bị bắn, tuột luồng hay con cùng đám bị bắn. Các con khác trong đám vẫn tản ra. Nó không dẫn đàn.
    - Đang bị giữ thì vẫn bị hút về phía người. HP, sát thương, thời gian giữ, Grace Period và sao theo luật thường, bắn quá tay thì vẫn chết.
    - Tính là đã dùng khi con đó bị bắt, chết, hoặc hết 20 giây. Bay ngang rồi đi thì chuyến sau vẫn còn. Bản lưu cũ đã từng bắt Driftlife thì coi như đã dùng.
46. **Số lượng trộn cá thể lẻ và đàn** theo loài và môi trường (LOCKED D-EXP-35). Nơi đặt và mật độ do [map.md](map.md) giữ. Nguyên tắc rải có kiểm soát theo zone là LOCKED D-EXP-50.
47. **Đêm dùng đúng 4 loài của ngày**, đổi tỷ lệ và nơi xuất hiện, không mặc định nguy hiểm hơn (LOCKED D-C1-08, D-EXP-54).
48. **Chọn mục tiêu**: mặc định nhắm người gần nhất (PROTOTYPE). Loài phản công nhắm người vừa đánh nó, nhớ trong 3 giây (REFERENCE).
49. **Sinh theo chuyến**, không sinh lại trong cùng chuyến, không cạn qua các ngày (REFERENCE K8). Không phạt người chơi hạ nhiều.
49b. **Có vật chắn thì vòng qua** (PROPOSED, GD-125). Áp cho mọi loài ở mọi lúc bơi: tuần, đuổi, chạy trốn, quay về, bơi theo đàn. Con vật đi đường ngắn nhất quanh vật cản và giữ phía đã chọn. Nhích không được quá 0,5 giây thì đổi phía. Kẹt quá 3 giây thì bỏ đuổi và quay về. Đàn tách ra vòng qua hai bên rồi nhập lại.
49c. **Lao trúng vật cản thì khựng**, choáng thêm 0,6 giây trước pha Hồi, có vụn bật ra (PROPOSED, GD-125). Đứng trước tảng đá rồi né là cách tạo lúc đánh trả. Áp cho Sting Krill và Arc Eel, không áp cho Scrapmaw. Số ở `CreatureMovement.csv`: `StuckRepathTime`, `StuckGiveUpTime`, `WallStunDuration`.

Sáu kiểu hành vi dùng làm khuôn cấu hình (REFERENCE):

| Kiểu | Module | Khi thấy người chơi | Khi bị đánh | Bỏ đuổi |
|---|---|---|---|---|
| Hiền | Idle, Flee | Bỏ qua | Bơi ra xa 6 u rồi trôi tiếp | Không đuổi |
| Chạy trốn | Patrol, Flee | Lướt ra xa một quãng, nghỉ, rồi lướt tiếp | Như khi thấy người, không bao giờ đánh | Không đuổi |
| Giữ lãnh thổ | Patrol, Chase, Attack, Return | Đe dọa, người còn trong vùng thì tấn công | Tấn công kẻ gây đòn, kể cả ngoài vùng phát hiện | Theo khoảng cách tới điểm neo |
| Săn mồi | Patrol, Chase, Attack, Return | Đuổi và tấn công | Tấn công | Theo khoảng cách tới nơi phát hiện |
| Đi bầy | Patrol, GroupAlert, Chase, Attack, Return | Bỏ qua nếu chưa bị đánh | Cả bầy gần đó cùng phản công | Theo khoảng cách |
| Phục kích | Idle, Attack | Người tới sát thì ra đòn | Đánh rồi bám lại | Không đuổi |

Trạng thái của Driftlife thường. Phần bắt đã vẽ ở 2.4.

| Trạng thái | Vào khi | Ra khi | Người chơi thấy |
|---|---|---|---|
| Trôi | Sinh ra, hoặc về tới chỗ cũ | Thấy người, bị đánh | Hoạt ảnh nghỉ |
| Cảnh giác | Thấy người, loài có module Attack | Hết độ trễ, hoặc người rời vùng | Quay mặt lại, thân đổi màu, tiếng gằn |
| Tấn công | Hết Cảnh giác, hoặc bị đánh | Xong pha Hồi | Báo trước, Đánh, Hồi |
| Chạy | Loài có module Flee gặp người hoặc bị đánh | Hết thời gian chạy | Vệt chuyển động |
| Tê liệt | Trúng Stasis Gun | Hết giờ, sau đó có khoảng tỉnh lại | Thân co, vòng sáng cạn dần |
| Đang bắt, Chao đảo | Theo 2.4 | Theo 2.4 | Luồng bám, vòng tiến độ |
| Quay về | Bỏ đuổi | Về tới chỗ cũ | Bơi về, giữ nguyên vết thương |

Mọi trạng thái đều có lối ra theo thời gian hoặc khoảng cách.

### 2.9 Thứ tự xử lý trong một khung hình

Host xử lý theo thứ tự này (PROPOSED, trừ bước 2):

1. Trừ HP theo mọi phát trúng trong khung.
2. HP về 0 thì chết và rơi mẫu chết. Cuộc bắt đang chạy trên con đó hủy (LOCKED D-EXP-16).
3. Áp Tê liệt.
4. Xét điều kiện bắt cho các phát Tether trúng con còn sống.
5. Cập nhật giữ ngắm: hợp lệ thì cộng tiến độ, không hợp lệ thì trừ Grace Period.
6. Tiến độ đủ thì bắt được, tính sao, xét chỗ trong Cargo.
7. Áp đòn của sinh vật lên người chơi: xét miễn sát thương, trừ Oxy, đẩy lùi, ngắt thao tác.
8. Oxy về 0 thì xử theo K2.

Bắt xong ở bước 6 thì giữ mẫu, dù người đó trúng đòn ở bước 7 của cùng khung.

### 2.10 Combat trên mặt phẳng L1

50. **Chỉ L1 có combat** (LOCKED D-MAP-01, K34). Vị trí, đường đạn, vùng trúng và đẩy lùi đều nằm trên mặt phẳng này, không có đòn trên đầu hay dưới chân. Trong map nhánh cũng vậy.
51. **L0 không chặn gì**: không chặn luồng Tether, đạn, đường bay hay tầm phát hiện, không làm đổi AI (LOCKED D-MAP-01).
52. **L0 được che kẻ địch khi nó chưa tấn công.** Từ lúc vào Báo trước tới hết pha Đánh, dấu nguồn đòn, vùng trúng và hướng đòn luôn vẽ đè lên L0 (LOCKED D-MAP-01).
53. **Con đang bị bắt và boss luôn đọc được** dù bị L0 che, tính là tương tác thiết yếu (PROPOSED).
54. **Đòn từ ngoài màn** có mũi tên ở mép màn và âm định hướng, hiện từ đầu pha Báo trước (REFERENCE). Mũi tên chỉ vào vị trí chiếu trên màn hình, không theo góc trên mặt phẳng.
55. **Vùng trúng vẽ phẳng trên mặt phẳng chơi**: nón, tròn, đường lao. Đòn nón và đòn lao có thêm vệt hướng, vì sprite chỉ có vài hướng vẽ nên thân con vật không chỉ đúng hướng đòn (PROPOSED).
56. **Vòng va chạm nằm trên mặt phẳng**, tâm ở vị trí của con vật, không theo chiều cao hình vẽ. Trỏ chuột vào hình của con cỡ lớn thì ngắm vào tâm vòng va chạm của nó. Cách tính ở [ky-thuat.md](ky-thuat.md).
57. **Sinh vật cảnh** ở L0 và L2 đến L4 chỉ là hình. Không bắn trúng, không bắt, không tấn công. Cách phân biệt bằng hình nằm ở [do-sau-thi-giac.md](do-sau-thi-giac.md).

Hai loài Sau MVP cần thêm dấu hướng vẽ phẳng quanh chân: mặt gương của Mirror Mantis và khiên trước của Warden Lancer (PROPOSED). Sprite vài hướng không đủ cho người chơi biết mình đã vòng ra sau chưa. Loài phục kích nấp sau L0 là TBD-MAP-03.

#### Camera gần trên điện thoại (GD-156, GD-160)

Theo đề `briefs/dot65-camera-va-di-chay.md` phần A: camera khóa thẳng vào người, không nhìn trước, không trượt theo ngắm. Khung 3,6, cầm Stasis Gun hoặc Plasma Rifle thì 4,2, đổi êm trong 0,8 giây khi đổi món. Tính ngày 2026-12-29 ở khung 962 x 325, camera chạy bằng mã của bản 141 (`6b53b218`). Chưa thử trên máy thật.

**Bị đánh từ ngoài màn: đạt** (PROPOSED). 24.872 lượt trúng đòn của Arc Eel và Sting Krill, ở hai cỡ khung, lúc đang đổi món, đang giữ luồng Tether, bật Giảm chuyển động, và ở mép cảnh nơi camera dừng lại: không lượt nào con vật khuất màn hay khuất HUD mà thiếu mũi tên của luật 54. Người ở giữa màn nên mũi tên luôn cùng phía với con vật, trừ góc phòng Cinder (2% thời gian con vật khuất). Driftmoth và Skitter Ray không có đòn.

**Tầm bắn thật khi ngắm thẳng lên hoặc xuống.** Đo bằng mã bắn thật của bản web, tính từ tâm người tới tâm con vật. Ngắm ngang thì món nào cũng thấy và trúng đủ tầm.

| Món | Tầm | Khung | Thấy tới | Trúng tới, Sting Krill | Trúng tới, Arc Eel |
|---|---|---|---|---|---|
| Tether cấp 1 | 7 u | 3,6 | 5,1 u | 7,3 u | 7,7 u |
| Tether cấp 2 | 8 u | 3,6 | 5,1 u | 8,3 u | 8,7 u |
| Stasis cấp 1 | 8 u | 4,2 | 5,9 u | 8,3 u | 8,7 u |
| Stasis cấp 2 | 9 u | 4,2 | 5,9 u | 9,3 u | 9,7 u |
| Rifle cấp 1 và 2 | 11 u | 4,2 | 5,9 u | **5,9 u** | **5,9 u** |

- Trong mã, luật 37c chỉ chặn Plasma Rifle. Tether và Stasis vẫn trúng con chưa thấy.
- Rifle mất gần nửa tầm khi ngắm lên hoặc xuống, còn ngắn hơn cả Tether. Chỉ 36% số hướng ngắm giữ đủ 11 u.
- Lùi khung không cứu được: muốn đủ 11 u mọi hướng thì khung phải 8,2, nhân vật nhỏ hơn cả bản 139.

**Dấu đích ở mép màn** (PROPOSED, GDM chọn 2026-12-29), chỉ cho màn chạm. Bù phần tầm bị khuất mà camera không động:

1. **Hiện khi nào**: đang ngắm, và con đầu tiên mà đường ngắm chạm trong tầm món đang cầm có điểm chân ở ngoài khung hoặc nằm dưới HUD. Riêng xúc tu của Scrapmaw thì xét chỗ đường ngắm chạm trên xúc tu, không xét chân neo. Vật cản chặn đường ngắm thì không hiện. Thôi ngắm, hoặc đường ngắm rời con đó, thì tắt ngay. Hết đạn thì không hiện. Đang chờ nhịp bắn thì vẫn hiện, để dấu không nháy.
2. **Mỗi lúc một dấu**, đúng con sẽ trúng nếu bắn lúc này. Không dò con khác quanh đó.
3. **Hình**: hình loài, đặt ở mép màn theo hướng con vật, tránh các ô HUD. Không ghi khoảng cách, không ghi tên. Loài chưa có hình, như Scrapmaw, thì chỉ có vòng ngắm và chấm giữa.
4. **Không lẫn với mũi tên báo đòn** (luật 54). Mũi tên nghĩa là "nó đánh mình", dấu này nghĩa là "mình bắn được nó", nên khác hình và khác màu. Một con vừa ra đòn vừa bị ngắm thì hiện cả hai, đứng cạnh nhau, mũi tên giữ chỗ trước.
5. **Có dấu thì trúng đủ tầm**: Plasma Rifle trúng tới 11 u ở mọi hướng. Bắn mà không ngắm thì không có dấu, và vẫn chặn con ngoài khung như trên máy tính.
6. **Plasma Tether và Stasis Gun cũng hiện dấu**. Hai món này vốn đã trúng con chưa thấy, nên dấu chỉ để người chơi biết, không đổi tầm. Dụng cụ khai thác không có dấu.

Đã có trong mã đủ các luật trên từ `8f061db4`. Kiểm bằng 40.000 cảnh ngẫu nhiên có một tới năm con, có vật cản: 4.236 phát trúng con khuất đều có dấu, dấu luôn đúng con bị trúng, không dấu nào thừa, đè HUD hay hiện lúc hết đạn. 585 thế ngắm vào xúc tu Scrapmaw: chỉ hiện dấu khi chỗ ngắm khuất màn.

**Scrapmaw, khung 4,6: đạt** (PROPOSED, GDM chọn 4,6 vì ở 4,2 có tới một phần năm số lần lao không thấy thân nó). Tính bằng mã thật `3c29cd93`. "Đạt" là lúc báo đòn thì người chơi ở trong khung và thấy ngay ít nhất một chỗ né. Cách đặt camera trong trận, chỉ cho màn chạm:

1. Lệch về phía Scrapmaw tối đa 4 u. Pha 2, khi người chơi đứng trong 4,4 u quanh lõi phòng thì tối đa 1,5 u, để thấy đường ra khỏi vùng phóng điện.
2. Phần lệch trôi không quá 60 px thật mỗi giây.
3. Chân người chơi cách đáy màn ít nhất 72 px thật, cách mép trên ít nhất 52 px thật, để không nằm dưới dãy ô trang bị.

| Đòn | Thấy chỗ né ở 4,6 | Thấy thân Scrapmaw ở 4,6 |
|---|---|---|
| Đâm càng, pha 1 | 100% | 100% |
| Đâm càng, pha 2 | 100% | 93% |
| Quật xúc tu | 100% | 100% |
| Quét càng | 100% | 100% |
| Lao băng phòng, cú một | 100% | 91% |
| Lao băng phòng, cú hai và cú ba | 100% | 85% |
| Quét đuôi | 100% | 100% |
| Lõi phòng phóng điện | 100% | 99% |

Tính trên 47.190 thế đứng ngẫu nhiên: người đứng yên, đang bay, hoặc vừa Dash. Lúc thân Scrapmaw ở ngoài màn thì vệt báo vẫn chạy qua người chơi và có mũi tên của luật 54. Chân người chơi không lần nào nằm dưới dãy ô trang bị. Lõi phòng phóng điện: dưới 0,1% thế đứng, khi người chơi vừa bay hoặc Dash vào vùng, thì chỗ né gần nhất hiện chậm tới 0,3 giây, nhưng lúc nào cũng thấy ngay một chỗ né khác xa hơn không quá 1,8 u. Bản 141 còn dùng khung 5, cũng đạt.

**Pha 2 dùng khung riêng 5,4, lệch tối đa 6 u** (PROPOSED, GD-167). Bảng trên đo với thân pha 2 cũ. Hình mới rộng 6,5 u, ở khung 4,6 thì người chơi né ra góc xa là Scrapmaw tụt khỏi mép dưới. Chỉ cho màn chạm, máy tính giữ khung 6:

1. Cỡ khung 5,4. Không lùi xa hơn: từ 5,8 trở lên thì pha 2 trông lại nhỏ hơn pha 1 (ở khung 4,6), và người chơi nhỏ hơn bản 139 (khung 5,7).
2. Tâm nhìn vẫn nằm giữa người chơi và Scrapmaw, nhưng lệch được tới 6 u thay vì 4 u.
3. Lúc lõi lộ thì bỏ giới hạn 1,5 u quanh lõi phòng, vì phòng không phóng điện lúc đó. Hết lộ thì về như cũ.
4. Trần trôi 60 px thật mỗi giây của phần lệch, và khoảng giữ chân khỏi mép, không đổi.
5. Đổi từ 4,6 sang 5,4 sau khi Scrapmaw đáp xuống, đừng lùi trong lúc nó đang vươn ra vì sẽ làm mất cảm giác nó lớn lên.

Đo bằng mã camera thật, chỉ ở pha 2:

| Tình huống | Thấy gì | Khung 4,6 lệch 4 | Khung 5,4 lệch 6 |
|---|---|---|---|
| Đang báo đòn, thế đứng ngẫu nhiên | Trọn miệng | 90% | 96% |
| Như trên | Người chơi và một chỗ né | 100% | 100% |
| Lõi lộ, người chơi vào bắn như trong sim | Trọn lõi | 98 tới 100% | 100% |
| Lõi lộ, người chơi cố chạy ra góc xa nhất, 2 giây đầu | Trọn lõi | 86% | 92% |
| Như trên, 3 giây sau | Trọn lõi | 53% | 56% |
| Như trên, 3 giây sau | Ít nhất nửa thân | 63% | 82% |

Chạy hẳn ra góc xa thì không khung nào giữ được cả hai: phòng rộng hơn màn, mà trần trôi thì phải giữ. Lúc đó người chơi cách nó hơn 7 u, Tether cũng không tới. Hai dấu dưới đây lo phần còn khuất:

- **Đòn từ ngoài màn**: mũi tên mép màn của luật 54, đã có.
- **Dấu lõi** (PROPOSED, chưa có trong mã): lõi đang lộ mà tim lõi ở ngoài màn, cách mép màn chưa tới 0,9 u, hoặc nằm dưới dãy ô trang bị, thì hiện một dấu lõi sáng ở mép màn theo hướng nó, tránh các ô HUD. Dấu đập theo nhịp lõi, một giây cuối đập nhanh. Thấy lại lõi thì tắt ngay. Không ghi số, không ghi giây. Đang ngắm vào Scrapmaw mà có cả dấu đích của luật 37c thì chỉ hiện dấu lõi.

### 2.11 Luật chung của boss

58. **Mỗi boss một cơ chế lõi riêng**, kết hợp combat, trang bị, di chuyển và Dash (LOCKED D-EXP-29). Boss chỉ có ở map nhánh (K7), mỗi chương một boss (REFERENCE).
59. **Cách hạ tùy boss**: theo HP, phá bộ phận, điểm yếu, dùng môi trường, nhiều pha (LOCKED D-EXP-30).
60. **Không có thanh HP boss** (LOCKED D-EXP-30, K33). Người chơi đọc tiến độ qua bộ phận vỡ, vết thương, động tác, âm thanh và đổi pha. Mọi mốc tiến độ phải có ít nhất một dấu hình và một dấu tiếng (PROPOSED).
61. **Bỏ trận thì reset toàn bộ** (LOCKED D-EXP-31): HP, bộ phận, pha, sinh vật boss gọi ra, mọi mục tiêu cơ chế. Bỏ trận là không còn người chơi nào trong phòng quá 10 giây (REFERENCE), hoặc cả nhóm kết thúc chuyến. Người đang ngạt trong phòng vẫn tính là còn người.
62. **Cửa phòng boss không khóa** (REFERENCE). Rút lúc nào cũng được. Boss và con nó gọi ra không rời phòng.
62b. **Scrapmaw pha 2 quay mặt theo hướng bay** (PROPOSED). Lúc báo trước cú lao thì khóa hướng, không xoay theo người nữa, để người chơi đọc và né được.
62c. **Sting Krill do Scrapmaw gọi chui ra từ tổ** (PROPOSED, không còn dùng vì trận đã bỏ gọi Krill, xem 2.12), mất 0,5 giây. Trong lúc chui ra chúng chưa đánh và đã nhận sát thương được.
62d. **Xác lúc chết** (PROPOSED, chỉ là hình): 0,4 giây với con nhỏ, 0,5 giây với Arc Eel, 1,5 giây với Scrapmaw. Đồ rơi ra ngay, không chờ hết hoạt ảnh. Va chạm và đòn tắt ngay từ khung đầu.
63. **Boss đã hạ không hồi sinh** (LOCKED D-EXP-31).
64. **Loot boss là vật nhặt tay, tính kg** (LOCKED D-EXP-32). Loot thường theo luật giữ 1 món khi thất bại. Loot truyện được bảo vệ: mất thì xuất hiện lại ở khu boss, boss không cần sống lại. Không bao giờ có hai bản cùng lúc (V-017).
65. **Thắng được một mình bằng trang bị cơ bản** (V-016, I-C1-14). Không cơ chế nào cần hai người đứng hai chỗ cùng lúc. Không bắt nâng cấp trước boss (LOCKED D-C1-19).

### 2.12 BS-1 Scrapmaw (MVP)

Một con Driftlife lớn làm tổ trong Khoang máy của Station Cinder, quấn thân quanh lõi năng lượng của phòng và bám vào vách bằng ba điểm neo. Khu này mở sau khi giao xong đơn tutorial của Giờ giao thương (LOCKED D-C1-01, 02, 05). Đường vào ở [map.md](map.md). Trong file này "lõi" là phần yếu trong thân Scrapmaw, khác với "lõi năng lượng của phòng" (PROPOSED, xem câu hỏi Q8).

```mermaid
stateDiagram-v2
  [*] --> Cho
  Cho --> Pha1: Người chơi vào phòng
  Pha1 --> Pha1: Vỡ một điểm neo, còn neo khác
  Pha1 --> ChuyenPha: Vỡ đủ 3 điểm neo
  ChuyenPha --> Pha2Kin: Scrapmaw rời tổ, hết miễn sát thương
  Pha2Kin --> Pha2Lo: Lao đầu vào vách hoặc trụ lõi
  Pha2Lo --> Pha2Kin: Hết giờ lộ, hoặc lõi rạn một nấc
  Pha2Lo --> DaHa: Lõi vỡ
  Pha1 --> Cho: Bỏ trận, reset
  Pha2Kin --> Cho: Bỏ trận, reset
  Pha2Lo --> Cho: Bỏ trận, reset
  DaHa --> [*]
```

66. **Pha 1, phá 3 điểm neo bằng Plasma Tether** (LOCKED D-C1-09). Mỗi điểm neo cùng xúc tu của nó là một bộ phận có độ bền riêng, chỉ Tether làm nó hỏng. Phá theo thứ tự nào cũng được. Bắn vào thân không có tác dụng, thân chớp xám và nảy tia để nói điều đó (PROPOSED). Xúc tu đang căng không chặn người bay qua và không chặn luồng Tether (PROPOSED). Mỗi neo vỡ: xúc tu đứt văng ra, Scrapmaw gầm và lộ thêm một mảng thân.
66a. **Bắn chỗ nào trên xúc tu cũng trúng** (PROPOSED, GD-147, có từ bản 131). Cả đoạn từ chân neo tới sát thân nhận sát thương Tether như nhau và trừ chung vào một độ bền. Con trỏ chỉ vào hình xúc tu hay tấm neo là tính trúng, dù hình vẽ cao hơn mặt sàn. Tỷ lệ trúng đo được lên 81 đến 91%, trước đó dưới 25%. Bắn xúc tu bằng súng khác thì hiện dòng "xúc tu chỉ đứt bằng Plasma Tether".
66d. **Chỉ chuột vào hình Scrapmaw là ngắm vào nó** (PROPOSED, GD-169, có trong mã từ `89cee094`). Cả pha 2, con trỏ nằm trên hình thân, đầu hay khoang ngực thì đường ngắm đi về tâm thân, dù chỗ đó vẽ cao hơn mặt sàn. Lý do: vùng trúng lõi là vòng 1,6 u trên sàn, còn lõi của hình 3D cao chừng 2,5 u, nên chỉ đúng vào lõi thì chỉ 44% số hướng đứng là bắn trúng. Áp cho cả hình 2D và 3D, và cả lúc vỏ khép để tia nảy xám hiện đúng trên thân. Càng và đuôi không tính. Mã dùng một vòng tròn trên màn bán kính 2,4 u, tâm nâng 0,4 u so với chân tâm thân (`SO_TAM.hinhThan`). Vòng này trùm được lõi của hình 3D, nhưng chưa tới đầu nó lúc ngồi dựng, nên khi bật bản 3D phải nâng tâm vòng lên. Tầm bắn và trụ chắn đường ngắm giữ nguyên. Màn chạm và tay cầm ngắm theo hướng nên không đổi.
66b. **Giữ nút bắn thì Tether bắn tiếp vào Scrapmaw** theo nhịp 0,8 giây (PROPOSED, GD-147, có từ bản 131). Áp cho cả xúc tu, thân và lõi. Đây là ngoại lệ của luật 20, vì Scrapmaw không bắt được nên không có mẫu nào để giết nhầm.
66c. **Hai cáp chập H02 trong Khoang máy tắt khi đánh Scrapmaw** (PROPOSED, GDM duyệt 2026-12-29). Tắt từ lúc trận vào pha 1, bật lại khi trận reset, Scrapmaw chết thì tắt luôn. Lý do trong truyện: Scrapmaw siết lõi năng lượng, hút hết điện của phòng. Lý do thiết kế: vệt báo đòn đã kín phòng, thêm tia điện thì người chơi mất Oxy vì thứ không phải boss.
67. **Chuyển pha.** Neo thứ ba vỡ thì Scrapmaw rời tổ. Trong lúc chuyển nó miễn sát thương 2 giây (REFERENCE), không ra đòn.
68. **Pha 2, đánh lõi khi lộ** (LOCKED D-C1-09). Scrapmaw bay và lao vào người chơi. Lõi nằm sau lớp vỏ, chỉ lộ khi nó lao đầu vào vách hoặc trụ lõi phòng (luật 69). Lúc vỏ khép, đòn vào nó không có tác dụng (PROPOSED). Lúc lõi lộ, mọi vũ khí gây sát thương đều được, Tether là đủ.
68a. **Lõi rạn bốn nấc** (PROPOSED, GD-148). Mỗi nấc là một phần tư độ bền. Rạn tới nấc nào thì vỏ khép ngay dù còn giờ lộ, sát thương thừa bị bỏ, và Scrapmaw ra đòn khép. Lõi còn từ nửa trở xuống thì mỗi lượt nó lao ba cú thay vì hai. Nấc rạn cho người chơi đọc được tiến độ mà không cần thanh HP, và giữ cho súng mạnh không kết trận trong hai ba lần lộ lõi.
68b. **Scrapmaw đánh theo lượt** (PROPOSED, GD-148). Một lượt có đòn mở, rồi các đòn nối, ở pha 2 có thêm đòn khép sau khi vỏ khép. Đòn mở và đòn khép lấy đòn đầu tiên hợp tầm trong bộ, đọc từ trái sang. Đòn nối đánh hết theo thứ tự. Lượt mới bắt đầu khi đủ nhịp tính từ đầu lượt trước, lượt chưa xong thì chờ xong. Không có đòn nào hợp thì pha 1 chờ, pha 2 bay tiếp tới khi có.
68c. **Mỗi neo vỡ thì lượt dài thêm một cú quật** (PROPOSED). Xúc tu vừa đứt thành thứ nó quật người chơi. Lúc neo vỡ, đòn đang ra bị hủy và Scrapmaw gầm 1,5 giây, không đánh. Đó là nhịp thở thưởng cho người vừa phá được neo.
68d. **Đòn của Scrapmaw khóa hướng ngay từ đầu Báo trước**, trừ đòn quét càng (PROPOSED). Vệt báo hiện ở đâu thì đòn rơi đúng ở đó, nên đứng yên là trúng, rời vệt là thoát. Đây là ngoại lệ của luật 11, đi cùng luật 62b.
68e. **Nấp sau trụ lõi phòng thì Scrapmaw không lao** (PROPOSED), nó đâm càng qua trụ rồi bay vòng. Nấp sau trụ là khi trên đường lao nó sẽ húc trụ trước lúc chạm tới người. Húc trụ là khi tâm đường lao lệch tâm trụ dưới 2 u (bán kính trụ cộng nửa bán kính thân), lệch nhiều hơn thì thân trượt theo mép trụ. Muốn nó húc trụ để lộ lõi, người chơi phải đứng giữa nó và trụ rồi né, không nấp mà ăn sẵn được.
69. **Lõi chỉ lộ khi Scrapmaw lao đầu vào vách phòng** (LOCKED, Lead chốt 2026-12-29) **hoặc vào trụ lõi phòng** (PROPOSED, GDM). Không còn cách nào khác. Người chơi chỉ cần học một câu: dụ nó đâm vào vật cứng rồi bắn lõi. Luật 69a, 69c tới 69g dưới đây là PROPOSED (GD-164).
69a. **Hai loại cú lao** (PROPOSED). Mỗi lượt có một hoặc hai **cú hãm**, rồi một **cú đâm vách** ở cuối. Lõi còn từ nửa trở xuống thì hai cú hãm.
   - *Cú hãm* không bao giờ chạm vách hay húc trụ: nó chống càng dừng lại khi đầu còn cách vách hoặc trụ 1,5 u, đo dọc đường lao. Càng chống tới tận vách hoặc trụ, nên người đứng kẹt ở giữa vẫn trúng. Không có câu này thì ép sát tường là né được mọi cú hãm.
   - *Cú đâm vách* chạy hết đà tới vách hoặc trụ. Lấy đà 1,4 giây thay vì 1,25 giây, có gầm. Đường lao ngắn hơn 4 u thì trong lúc lấy đà nó lùi thẳng ra sau với tốc độ 5 u/s cho đủ 4 u, vướng trụ hay vách thì dừng lùi.
69c. **Húc trúng là lộ, không húc là không lộ** (PROPOSED). Đầu chạm vách hoặc trụ thì cú lao hết ngay và lõi lộ 5 giây tính từ lúc chạm, rồi vỏ khép và nó ra đòn khép. Đồ gắn sát vách, như bàn máy, tính là vách. Cú đâm trúng người chơi thì nó hãm ngay trước khi chạm, không lộ. Người chơi đang được miễn sát thương vì vừa trúng cú trước thì vẫn tính là trúng, chỉ không mất Oxy. Dash lách qua thì không tính là trúng, nó chạy tiếp tới vách.
69d. **Cú đâm chỉ ra khi đầu đường có vật cứng** (PROPOSED). Xét lúc khóa hướng. Đầu đường lọt vào cửa D2, vốn rộng 6 u và không có vách, thì nó đổi thành cú hãm rồi ngắm lại, nhiều nhất hai lần mỗi lượt. Lần thứ ba vẫn là cửa thì nó nhắm vào khung cửa gần người hơn, tâm thân vào trong mép cửa 0,7 u.
69e. **Cú lao nhắm vào chỗ thân nó tới được gần người chơi nhất** (PROPOSED). Người ép sát vách thì đường lao chạy dọc theo vách, không cắm vào vách ngay trước mũi.
69f. **Điện của lõi phòng chỉ đánh người chơi** (PROPOSED). Trúng Scrapmaw thì không khựng, không lộ lõi. Trước đây nó tự phóng rồi thưởng cho người chơi dù họ không làm gì. Lõi của Scrapmaw đang lộ thì phòng không phóng điện, đang báo dở thì hủy, để người chơi vào bắn được cả khi nó nằm gần trụ.
69g. **Húc xong thì Scrapmaw dội ngược và ngửa lên** (PROPOSED). Nó dội 2,8 u theo hướng ngược cú lao trong 0,3 giây, vướng trụ hay vách thì dừng sớm hơn. Trong lúc dội thân xoay và ngửa để ngực quay về camera, vỏ bung, lõi lộ hẳn suốt 5 giây. Dội ra không gây sát thương. Không ngửa thì ở góc nhìn 45 độ đầu nó che gần hết lõi, và thân nằm sát vách thì người chơi không có chỗ vào bắn.
69b. **Pha 2, có vật chắn giữa Scrapmaw và người chơi** (trụ lõi phòng) thì nó đuổi vòng quanh trụ, không ép thẳng vào trụ (PROPOSED, có từ bản Demo 97). Đo trong Demo với bộ đòn cũ: bot chỉ dùng Tether cấp 1 hạ Scrapmaw trong 97 đến 99 giây, mất 237 đến 247 Oxy. Chưa có người chơi tay.
70. **Một điều kiện thắng duy nhất: lõi vỡ** (LOCKED D-C1-10). Không có cách kết khác.
71. **Loot**: SMP-191 Hạch thủ lĩnh Vành đai ngoài, là vật nhiệm vụ cần cho động cơ giai đoạn 1 (LOCKED D-C1-03), được bảo vệ theo luật 64. Loot thường của Scrapmaw: 6 RES-101 và 2 RES-104 (PROPOSED).
72. **Không có tổn thất ngoài Oxy khi thua**: ngạt hoặc hết Oxy trong phòng xử theo K2 như mọi nơi.
72a. **Thua rồi thì lần sau Scrapmaw báo đòn lâu hơn một chút** (PROPOSED, GD-164). Mỗi lần thua cộng 0,05 giây vào thời gian báo của mọi đòn trong trận, kể cả lõi phòng phóng điện, tối đa 0,25 giây sau năm lần thua. Không đổi sát thương, độ bền, thời gian lộ lõi hay nhịp lượt.
   - *Tính là thua*: chuyến hỏng vì hết Oxy hoặc ngạt trong lúc trận đang diễn ra, từ pha 1 tới pha 2. Bỏ ra khỏi phòng cho trận reset, tắt game giữa chừng, hay dùng bảng cheat thì không tính.
   - Số lần thua lưu theo bản lưu, đọc một lần lúc trận bắt đầu, không đổi giữa trận. Chơi 2 người thì lấy của bản lưu chủ phòng. Hạ được Scrapmaw thì thôi dùng, vì nó không sống lại.
   - Không hiện gì ra màn, không có dòng nào nhắc.

Ví dụ: người chơi vào phòng, thấy ba xúc tu căng từ thân Scrapmaw tới vách. Bắn vào thân chỉ nảy tia. Bắn vào xúc tu thì nó rạn. Lần lượt cả ba đứt, con vật rơi khỏi tổ và lao tới. Người chơi né sang bên, nó chống càng dừng trước vách rồi quay đầu. Lần này nó gầm, lùi lại lấy đà. Người chơi đứng quay lưng về phía vách trống, chờ nó phóng rồi né. Nó húc thẳng đầu vào vách, dội ngược ra, ngửa bụng, vỏ ngực nứt bung và một lõi sáng đập bên trong. Vài phát trúng, vỏ sập lại, cái đuôi quét một vòng đuổi người đứng gần. Lặp thêm vài lần, lõi vỡ, hạch rơi ra giữa phòng.

**Bộ đòn** (PROPOSED, GD-148). Lead chơi bản 130 và chê tầm đánh gần, tù, gần như không đe dọa. Bảng cũ chỉ quét 4 u ở pha 1 và lao 5 u ở pha 2, sim cho thấy 472 trên 652 chỗ đứng trong phòng không bao giờ trúng đòn. Ba đòn mới là Đâm càng, Quật xúc tu, Quét đuôi.

| Đòn | Pha | Hình, tầm | Oxy | Báo trước (giây) | Đánh (giây) | Màu báo | Cách né |
|---|---|---|---|---|---|---|---|
| Đâm càng (mới) | 1 và 2 | Đường thẳng 12 u từ thân ra, rộng 1,6 u, khi người đứng từ 4 u trở ra. Với tới mọi góc phòng | 9 | 1,0 | 0,25 | Vàng | Bay ngang ra khỏi vệt, chừng 1,2 u |
| Quét càng | 1 | Nón 120 độ, 4 u, khi người đứng trong 4 u | 11 | 1,3 | 0,3 | Đỏ | Bay lùi ra khỏi 4 u |
| Quật xúc tu (mới) | 1 | Đường thẳng 12 u, rộng 1,6 u, nhắm vào chỗ người vừa né tới | 7 | 1,1 | 0,25 | Vàng | Né tiếp, đừng dừng lại ngắm sau cú né đầu |
| Lao băng phòng, cú hãm một | 2 | Thẳng 14 u, 14 u/s, rộng 4 u theo thân. Dừng trước vách hoặc trụ 1,5 u, càng chống tới nơi | 9 | 1,25 | Tới hết đường, hoặc trước vách hay trụ | Vàng | Bay ngang chừng 2,4 u. Ép sát vách không thoát |
| Lao băng phòng, cú hãm hai | 2, lõi còn từ nửa trở xuống | Như trên, nhắm lại từ chỗ nó vừa dừng | 9 | 1,25 | Như trên | Vàng | Bay ngang ngay khi nó quay đầu |
| Đâm vách (mới) | 2 | Thẳng tới vách hoặc trụ, dài nhất 17 u, 14 u/s, rộng 4 u. Lùi lấy đà cho đủ 4 u | 9 | 1,4, có gầm | Tới khi húc hoặc trúng người | Vàng | Đứng quay lưng về phía vách trống hoặc trụ, bay ngang khi nó phóng. Nó húc thì lõi lộ 5 giây |
| Quét đuôi (mới) | 2 | Vòng 3,6 u quanh tâm thân, khi người đứng trong 4 u lúc vỏ khép | 11 | 1,0 | 0,3 | Đỏ | Bay ra trước khi vỏ khép |
| Lõi năng lượng phòng phóng điện | 2 | Vòng 4 u quanh tâm phòng | 8 | 1,3 | 0,3 | Đỏ | Bay ra khỏi vòng. Không ảnh hưởng tới Scrapmaw |

Bỏ đòn gọi 2 Sting Krill (PROPOSED). Bảng cũ đã ghi có thể bỏ. Krill lao cũng báo vệt vàng, chồng lên vệt của đòn đâm thì không đọc được nữa.

**Nhịp đổi theo số neo còn lại** (PROPOSED):

| Trạng thái | Một lượt gồm | Nhịp lượt (giây) | Người chơi thấy gì |
|---|---|---|---|
| Còn 3 neo | Đâm càng, hoặc Quét càng khi đứng gần | 3 | Một cú, né xong bắn được hai ba phát |
| Còn 2 neo | Đòn mở, rồi 1 Quật xúc tu | 3,4 | Né xong phải né tiếp |
| Còn 1 neo | Đòn mở, rồi 2 Quật xúc tu | 3,8 | Ba cú liền, vừa bay vừa bắn |
| Pha 2, lõi còn trên nửa | Một cú hãm, một cú đâm vách, lộ lõi, rồi Quét đuôi hoặc Đâm càng | 5 | Né, dụ nó đâm vách, áp vào bắn lõi, rút ra trước khi vỏ khép |
| Pha 2, lõi còn từ nửa trở xuống | Hai cú hãm, một cú đâm vách, lộ lõi, rồi Quét đuôi hoặc Đâm càng | 5 | Như trên, phải né thêm một cú mới được bắn |

Số nằm ở `config/chuong-1/`: `AttackPattern.csv`, `AttackSet.csv`, và các dòng `BS-1-P1-N3`, `BS-1-P1-N2`, `BS-1-P1-N1`, `BS-1-P2-LOI`, `BS-1-P2-LOI-NUA`, `BS-1-XT`, `BS-1-LOI-NAC` của `ThamSoDon.csv`. Mã đọc thẳng các hàng này từ `f74c1e23`. Luật 69 tới 69g có trong mã từ `b7f58b5f`, luật 72a từ `fc7fc1d0` và `b68bf5ec`, gd-qa đã chấm đạt (GD-164). Thân pha 2 to có trong mã từ `10b85177`:

- `AttackType` `Line` là vùng đứng yên dài `AttackLength` tính từ mép thân, rộng `AttackWidth`, thân không di chuyển, vật cản và trụ không chặn.
- `AvailableAttackSetID` là đòn mở, `FollowUpAttackSetID` là đòn nối, `ClosingAttackSetID` là đòn khép.
- `StartTelegraph` khóa thẳng vào người chơi. Cú hãm chạm trụ thì sang pha Hồi ngay.
- `WallStopGap` là khoảng hãm trước vách của cú lao, bằng 0 là cú đâm vách. `BackstepRun`, `BackstepSpeed` là đà tối thiểu và tốc độ lùi lấy đà. `VulnerableDuration` của `BS-1-LOI-NAC` là giây lộ lõi.
- `RecoveryDuration` của cú đâm vách chỉ dùng khi nó trúng người.
- `ReboundDistance`, `ReboundDuration` của `BS-1-P2` là quãng và giây dội ngược sau khi húc.
- `RetryTelegraphStep`, `RetryTelegraphMax` của `BS-1` là phần cộng vào thời gian báo sau mỗi lần thua và trần của nó (luật 72a). Hình lấy đà phải chạy theo thời gian báo thật của đòn, không theo số viết sẵn trong mã.

Động tác hình của từng đòn, bản 3D cả hai pha: `briefs/dot66-dong-tac-3d.md`. Bản 2D dự phòng: `briefs/dot57-dong-tac-scrapmaw.md`.

Cỡ (PROPOSED): pha 1 cao 5,1 u, cả vòng quấn rộng khoảng 5,3 u trên màn. Đây là cỡ hình, vùng va chạm và vùng trúng không đổi. Pha 2 rộng khoảng 6,5 u, cao 6,8 u trên màn, miệng bằng pha 1 (GD-167, Lead chê bản cũ bé hơn pha 1).

**Vùng va chạm pha 2** (PROPOSED, GD-167) to theo hình nhưng không theo hết. Đứng ngoài vệt báo là an toàn, dù hình càng hay đuôi có phủ qua:

| Số | Trước | Nay |
|---|---|---|
| Bán kính thân | 1,4 u | 2 u |
| Bề rộng vệt lao | 2,8 u | 4 u |
| Bán kính trúng lõi khi lộ | 1 u | 1,6 u |
| Quét đuôi, bán kính vòng | 3 u | 3,6 u |
| Khoảng thôi áp sát người | 3 u | 3,6 u |
| Chỗ đáp khi rời tổ, tính từ tâm trụ về phía cửa | 2,6 u | 3,2 u |
| Khoảng hãm, khoảng dội, đà tối thiểu | 1,5, 2,8, 4 u | Giữ nguyên |

Không to hơn 2 u được: lối giữa trụ lõi phòng và vách chỉ còn trống 0,8 u, từ 2,1 u trở lên bắt đầu có cú đâm vướng trụ mà không lộ lõi. Thử trên mã game ở bán kính 2 u: 612 ô, mỗi ô hai lần, ô nào cũng dụ được cú húc, lâu nhất 30 giây. Bay ngẫu nhiên 20 phút trận thì nó không đứng kẹt lần nào, thân không lún vào vách hay trụ. Vệt lao rộng thêm nên phải bay xa thêm 0,6 u để né, bù bằng thời gian báo của ba cú lao.

Camera trong trận (PROPOSED): cỡ khung lùi từ 5,7 ra 6 và lệch về phía Scrapmaw, tối đa 4 u, để thấy trọn thân nó mà người chơi không ra mép màn. Hết trận thì về khung thường. Trên điện thoại cỡ khung là 4,6 ở pha 1 và 5,4 ở pha 2, với cách đặt riêng ở mục 2.10.

Số thử của trận (PROPOSED): mỗi xúc tu 27, lõi 72 chia bốn nấc, reset sau 10 giây không còn ai trong phòng. Tether cấp 1 gây 3 mỗi phát mỗi 0,8 giây, nên một xúc tu đứt sau 9 phát trúng và lõi vỡ sau 24 phát trúng, mỗi nấc 6 phát. HP cũ 600 cần 200 phát trúng, dài hơn nhiều mục tiêu 1,5 đến 2 phút (PROPOSED), nên đã bỏ. Scrapmaw miễn nhiễm Tê liệt để Stasis Gun không bỏ qua được cơ chế lộ lõi.

**Mọi số đo của trận trong mục này là đo trước bản 148, bình 330, lực hãm lúc thả tay 36.** Từ bản 148 bình là 360 (GD-179), nên cùng đường bay thì vào phòng còn khoảng 322 khi bay thẳng và 285 khi có ghé nhặt đồ, thay cho 292 và 255. Lực hãm nay là 16 (GD-172), làm trận khó hơn một chút ở cùng mức Oxy. Bình to hơn bù lại nhiều hơn phần đó. Đo lại phần thắng ngay lần đầu, chỉ Tether, không Oxy Cell, 800 chuỗi mỗi ô:

| Hồ sơ | Bay thẳng, bảng cũ (292, hãm 36) | Bay thẳng, bản 148 (322, hãm 16) | Ghé nhặt đồ, bảng cũ (255, hãm 36) | Ghé nhặt đồ, bản 148 (285, hãm 16) |
|---|---|---|---|---|
| Mới | 9% | 19 tới 22% | 1% | 6 tới 7% |
| Trung bình | 77% | 84 tới 87% | 43% | 61 tới 62% |
| Giỏi | 100% | 99 tới 100% | 96% | 97 tới 98% |

Người trung bình bay thẳng vượt đích 60 tới 80% thắng lần đầu. Số đòn giữ nguyên, GDM chưa quyết có chỉnh không. Báo cáo đầy đủ: `production/reports/2026-12-29-gd179-oxy-va-do-toi.md` mục 6.

Sim trận (`sim/scrapmaw.mjs`, 1500 chuỗi mỗi hồ sơ, bản in đủ ở `tools/ket-qua/sim-scrapmaw.md`). Không Oxy Cell. Vào phòng còn 292 Oxy là bay thẳng từ Cửa khí tới (Dev 3 đo thật), 255 là có ghé nhặt đồ dọc đường. Tỷ lệ trúng xúc tu 81, 86, 91% theo hồ sơ, lấy từ phép đo của GD-147. Cách người chơi phản ứng và quen đòn dần là giả định của sim, chưa có người chơi tay:

| Hồ sơ | Vũ khí | Oxy lúc vào phòng | Thắng lần 1 | Lần 2, trong số còn thử | Lần 3, trong số còn thử | Thắng ở lần thứ, P50 | P90 | Phút trận thắng P50 | P90 | Phút pha 1 P50 | Cú trúng mỗi trận thắng P50 | Cú trúng mỗi trận thua P50 | Oxy còn khi thắng P50 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Mới | Tether | 292 | 9% | 36% | 59% | 3 | 4 | 1,9 | 2,1 | 0,5 | 6 | 12 | 28 |
| Trung bình | Tether | 292 | 77% | 89% | 95% | 1 | 2 | 1,8 | 2,0 | 0,5 | 5 | 8 | 47 |
| Giỏi | Tether | 292 | 100% | 100% | - | 1 | 1 | 1,5 | 1,8 | 0,5 | 2 | 6 | 99 |
| Mới | Tether và Rifle cấp 1 | 292 | 80% | 95% | 88% | 1 | 2 | 1,4 | 1,6 | 0,5 | 10 | 15 | 67 |
| Trung bình | Tether và Rifle cấp 1 | 292 | 100% | 100% | - | 1 | 1 | 1,2 | 1,4 | 0,5 | 4 | 11 | 114 |
| Giỏi | Tether và Rifle cấp 1 | 292 | 100% | - | - | 1 | 1 | 1,1 | 1,3 | 0,5 | 2 | - | 139 |
| Mới | Tether | 255 | 1% | 10% | 21% | 4 | 7 | 1,9 | 2,1 | 0,5 | 4 | 8 | 18 |
| Trung bình | Tether | 255 | 43% | 67% | 67% | 2 | 3 | 1,7 | 1,9 | 0,5 | 3 | 6 | 28 |
| Giỏi | Tether | 255 | 96% | 92% | 100% | 1 | 1 | 1,5 | 1,8 | 0,5 | 2 | 5 | 63 |
| Mới | Tether và Rifle cấp 1 | 255 | 59% | 87% | 97% | 1 | 2 | 1,3 | 1,5 | 0,5 | 9 | 13 | 43 |
| Trung bình | Tether và Rifle cấp 1 | 255 | 97% | 95% | 100% | 1 | 1 | 1,2 | 1,4 | 0,5 | 4 | 8 | 77 |
| Giỏi | Tether và Rifle cấp 1 | 255 | 100% | - | - | 1 | 1 | 1,1 | 1,3 | 0,5 | 2 | - | 102 |

Cùng sim, vào phòng còn 255 Oxy, khi đổi điều kiện, chỉ dùng Tether trừ chỗ ghi khác:

| Điều kiện | Hồ sơ | Thắng lần 1 | Thắng ở lần thứ, P50 | P90 |
|---|---|---|---|---|
| Mang 2 Oxy Cell | Mới | 33% | 2 | 3 |
| Mang 2 Oxy Cell và bình Oxy cấp 1 | Mới | 91% | 1 | 1 |
| Bình Oxy cấp 1 | Mới | 58% | 1 | 2 |
| Mang 2 Oxy Cell | Trung bình | 94% | 1 | 1 |
| Dash bằng một nửa | Trung bình | 54% | 1 | 2 |
| Hai cáp chập vẫn bật | Trung bình | 25% | 2 | 5 |
| Đứng ôm sát Scrapmaw cả trận | Trung bình | 44% | 2 | 3 |
| Đứng ôm sát Scrapmaw cả trận | Giỏi | 97% | 1 | 1 |
| Phản ứng chậm thêm 0,1 giây | Trung bình | 24% | 2 | 4 |
| Phản ứng nhanh hơn 0,1 giây | Trung bình | 55% | 1 | 3 |
| Đọc hụt nhiều hơn 25% | Trung bình | 35% | 2 | 3 |
| Đọc hụt ít hơn 25% | Trung bình | 55% | 1 | 3 |

**Oxy của trận** gồm ba phần: thở 1 mỗi giây, Dash 4 mỗi cú, và trúng đòn. Các số đo trong đoạn này là đo trước bản 148, bình 330. Hai cáp chập đã tắt (luật 66c). Lúc cáp còn bật, bot chỉ Tether trong game thật, vào phòng 255 Oxy ở tám chỗ đứng, tốn 2,1 đến 3,1 Oxy mỗi giây, thắng 7 trên 8 lượt trong 70 đến 99 giây, riêng cáp lấy 12 đến 48 Oxy mỗi trận vì bot không biết né cáp. Khi cáp đã tắt và xúc tu còn 21, script né bằng chuột phím của Dev 3 vào phòng 292 Oxy, thắng cả ba trận trong 70 đến 83 giây, còn 146 đến 169 Oxy. Đây là mốc trên cho người chơi giỏi: cùng điều kiện, hồ sơ giỏi trong sim mất 93 giây ở P50, 76 giây ở P10. Với xúc tu 27, bot vào phòng 330 Oxy thắng trong 86 giây, còn 156 Oxy, mới đo một trận.

**Có dụ được cú đâm từ mọi chỗ không** (sim GD-167): có. Người chơi giữ một chỗ trong pha 2, chỉ rời ra để né rồi quay lại. Cả 688 ô 0,5 u đều có cú đâm, một nửa số ô trong 5 giây, 90% số ô trong 17 giây, lâu nhất 41 giây. Ba ô ngay miệng cửa D2 không bao giờ dụ được nếu thiếu câu nhắm vào khung cửa ở luật 69d. Trong trận thường của người trung bình, 79% số lần Scrapmaw định đâm là húc vách, 6% trúng người, 10% bỏ vì người nấp sau trụ, 4% ngắm lại vì đầu đường là cửa. Húc trụ gần như không tự xảy ra, chỉ có khi người chơi cố ý dụ.

**Đứng sát trụ cả trận có dễ hơn không** (sim GD-167): không, còn khó hơn. Người chơi luôn đứng giữa Scrapmaw và trụ thì nửa tới ba phần tư số lần lộ lõi là do húc trụ, nhưng thân to hơn nên chỗ né ở đó chật:

| Hồ sơ | Oxy lúc vào phòng | Thắng lần 1, chơi thường | Thắng lần 1, sát trụ | Lần lộ lõi do đâm trụ, chơi thường | Sát trụ | Cú trúng mỗi trận P50, chơi thường | Sát trụ |
|---|---|---|---|---|---|---|---|
| Mới | 292 | 9% | 1% | 0% | 51% | 14 | 16 |
| Mới | 255 | 1% | 0% | 0% | 48% | 12 | 14 |
| Trung bình | 292 | 77% | 51% | 0% | 66% | 6 | 8 |
| Trung bình | 255 | 43% | 24% | 0% | 65% | 6 | 7 |
| Giỏi | 292 | 100% | 96% | 0% | 77% | 2 | 3 |
| Giỏi | 255 | 96% | 87% | 0% | 76% | 2 | 3 |

Hai thứ giữ cho lối này không trội: đứng đó vẫn phải né từng cú, và lõi phòng phóng điện đúng vùng đó. Nếu chơi thật thấy trội, cách chặn đề xuất là cho lõi phòng phóng điện ngay sau khi lõi Scrapmaw khép ở gần trụ.

Lõi lộ 5 giây, trừ 0,4 giây kịp ngắm, thì Tether cấp 1 bắn được 6 phát là 18 sát thương, đúng một nấc lõi. Rifle cấp 1 cần 2 phát cho một nấc, cấp 2 cần 1 phát. Cấp nào cũng phải qua ít nhất 4 lần lộ lõi mới vỡ. Có Rifle thì trận còn khoảng 1,2 phút, ngắn hơn đích, coi là phần thưởng của trang bị (PROPOSED). Tether vẫn không thừa: chỉ Tether cắt được ba xúc tu, và Tether một mình vẫn thắng.

Trận thua của người trung bình là do hết Oxy sau chừng 6 tới 8 cú trúng, cú nặng nhất 11 Oxy, không có cú nào hạ ngay. Hơn nửa số Oxy mất là do thở và Dash. Oxy lúc vào phòng quyết định nhiều: có ghé nhặt đồ, còn 255, thì người trung bình thắng ngay lần đầu 43% số lượt, bay thẳng tới, còn 292, thì 77%. Người mới chỉ có Tether, không mang bình, thắng ở khoảng lần thứ ba khi còn 292, lần thứ tư khi còn 255. Còn 255 mà mang 2 Oxy Cell thì lần thứ hai. Trận 2 người chưa đo lại với bộ đòn này.

**Vì sao cần luật 72a** (sim GD-167). Không có nó thì người mới vào phòng còn 255 Oxy cần chừng 9 lần, và 34% chưa thắng sau 12 lần:

| Hồ sơ | Oxy lúc vào phòng | Cộng thời gian báo | Thắng ở lần thứ, P50 | P90 | Chưa thắng sau 12 lần |
|---|---|---|---|---|---|
| Mới | 292 | Không | 3 | 7 | 1,4% |
| Mới | 292 | Có | 3 | 4 | 0,0% |
| Mới | 255 | Không | 9 | hơn 12 | 33,8% |
| Mới | 255 | Có | 4 | 7 | 0,6% |
| Trung bình | 292 | Không | 1 | 2 | 0,0% |
| Trung bình | 292 | Có | 1 | 2 | 0,0% |
| Trung bình | 255 | Không | 2 | 4 | 0,0% |
| Trung bình | 255 | Có | 2 | 3 | 0,0% |

Đã thử cả lộ lõi lâu hơn và nhịp lượt chậm hơn. Nhịp chậm hơn gần như không giúp, vì ở pha 2 một lượt vốn đã dài hơn nhịp. Lộ lâu hơn có giúp, nhưng phải thêm tới 1,5 giây mới đủ, người chơi dễ nhận ra. Thêm 0,05 giây báo đòn là 3 khung hình ở 60 Hz, trúng đúng chỗ người mới thua là phản ứng không kịp. Sim cả chương lúc đặt luật, với thân pha 2 cũ (200 lượt mỗi dòng): số lần đánh ở P50 của người mới từ 10 tới 12 xuống 4, P90 từ 32 xuống 7, tỷ lệ xong chương từ 94 tới 96% lên 100%.

### 2.13 The Wardens (Sau MVP, REFERENCE)

Lính chế độ của Daskel, có mặt ở Vùng trung tâm từ chương 3. Lính là người Sennari mặc giáp chế độ, không phải cả chủng tộc. Nơi đặt do [map.md](map.md) giữ.

73. **Khác Driftlife ở bốn điểm**: dùng vũ khí bắn xa, phối hợp nhóm, có khiên theo hướng, không bắt sống được.
74. **Vật rơi**: RES-305 Linh kiện Warden và RES-301 Hợp kim Warden. Đây là nguồn duy nhất của hai thứ này.
75. **Warden Harvester** đang giữ một Driftlife trong lưới năng lượng. Hạ nó thì con vật được thả ở trạng thái Tê liệt 6 giây, bắt được ngay nếu trang bị đủ cấp.
76. **Warden Snarer** bắn lưới năng lượng trói người chơi tối đa 2 giây rồi tự tan, mỗi giây mất 2 Oxy. Một mình luôn thoát được (C1). Cách thoát sớm là TBD: luật cũ "Dash ba lần" không khớp hồi chiêu Dash 1,2 giây (REFERENCE), vì ba lần Dash cần ít nhất 2,4 giây, lâu hơn cả thời gian trói.
77. **Toán bắt cóc Sevra Ilvane** (mốc C3.8, do Maro chỉ huy) gồm 2 Warden Lancer, 1 Warden Snarer, 2 Warden Harvester, áp mạn tàu của Ilsume. Maro không chiến đấu, rút đi khi toán bị hạ. Toán không quay lại sau khi đã cứu Sevra.

Dấu săn bắt: từ Vành đai trong, một số cá thể Driftlife mang vết lưới năng lượng và vết cắt trên thân. Dấu chỉ là hình, không đổi HP, hành vi hay cách bắt. Ý nghĩa truyện ở [cot-truyen.md](cot-truyen.md).

### 2.14 Bốn boss Sau MVP (REFERENCE)

Giữ ý tưởng cơ chế để chương sau có chỗ bắt đầu. Bộ đòn, HP, pha và cách hạ phải viết lại khi mở phạm vi (TBD-15). Luật chung ở 2.11 áp cho cả bốn.

78. **BS-2 Tempest Gulper** (chương 2, vành ngoài Station Lantern). Gulper đầu đàn vây trạm, nuốt container tiếp tế trôi quanh. Pha 1: khi nó há miệng hút (báo trước 1,2 giây), người chơi đưa một container dễ nổ vào miệng thì nó khựng 5 giây. Pha 2: nó hút liên tục, người chơi nấp vào mảnh vỡ và đánh hai túi khí bên sườn. Cách đưa container vào miệng là TBD, vì Plasma Tether không kéo vật.
79. **BS-3 Warden Reaper** (chương 3, khoang hàng Station Flint). Máy săn hút Driftlife vào ba khoang chứa. Pha 1: phá từng khoang để thả chúng ra, chúng quay lại đánh máy. Đòn chính là lưỡi gặt quét: 18 Oxy, báo trước 1,0 giây, hồi chiêu 5 giây, kèm máy Warden Harvester. Pha 2: máy bật khiên, phá khiên bằng lõi nổ có sẵn trong phòng. Cách đưa lõi nổ tới máy là TBD.
80. **BS-4 Cradle Custodian** (chương 4, Lõi máy của Cradle Interior). Hệ an ninh điều khiển cửa và tia quét. Tia quét báo trước bằng đường đỏ 1,0 giây. Người chơi phá bốn rơ le theo thứ tự hiện trên bảng điều khiển trong phòng, mỗi rơ le mở một đoạn hành lang. Pha 3 lộ lõi của hệ thống.
81. **BS-5 Daskel** (chương 5, Command Deck của Warden Rig). Pha 1: khiên sống nhờ bốn ống nhốt Driftlife, giải thoát hết ống thì khiên tắt. Pha 2: Daskel dùng lưới bắt người chơi như bắt Driftlife, trói tối đa 5 giây. Pha 3: sàn vỡ dần trong 90 giây rồi dừng ở vùng nhỏ nhất, chỗ đứng hẹp lại nhưng không thua vì hết giờ. Daskel tự tới bãi vỡ để bắt Sevra, tổ Ember giữ chân hắn trong lúc The Kindling nổi dậy ở Sennar. Truyện cần Daskel bị bắt sống chứ không chết, xem câu hỏi Q9.

### 2.15 Kén của Sevra Ilvane (Sau MVP, REFERENCE)

82. Sevra nằm trong kén thoát hiểm BNG-102, xuất hiện ở hai mốc: C3.8 (hạ hết toán bắt cóc, giữ tương tác 2 giây để gỡ kén khỏi mạn tàu rồi kéo về Ember) và C5.1 (hộ tống từ cửa Veyl Waypost tới cửa The Hearth). Kén là vật nhiệm vụ kéo ngoài Cargo theo luật kéo của [nguoi-choi.md](nguoi-choi.md) (LOCKED D-EXP-62).
83. Kén không bị nhắm, không nhận sát thương. Warden Snarer ưu tiên bắn người đang kéo, nên đồng đội phải che.
84. Người kéo vào Ngạt thì kén nằm lại chỗ đó, người khác kéo tiếp. Ở C3.8 kén đi theo người kích Recall Beacon. Ở C5.1 thì không: kén nằm lại, và giữa các chuyến được lưu ở beacon cố định gần nhất đã qua. Sevra không chết, không có thất bại vĩnh viễn.

### 2.16 Driftlife sổng trong trạm (Sau MVP, REFERENCE)

Đi cùng khoang nuôi, vốn là Sau MVP (K16). Luật sự cố do [tram-va-cang.md](tram-va-cang.md) giữ, mục này chỉ cấp hành vi. Trong trạm không có Oxy giảm, không có sát thương, không dùng vũ khí. Con vật sổng không chết và không mất.

| Kiểu loài sổng | Hành vi trong trạm | Cách người chơi xử |
|---|---|---|
| Hiền | Đi lang thang qua các khoang | Lại gần, giữ tương tác 0,8 giây để tóm |
| Chạy trốn | Chạy khỏi người trong 3 u, trốn vào góc | Dồn vào góc, hoặc hai người chặn hai cửa |
| Đi bầy | Ba con tách ra ba khoang | Tóm từng con |
| Giữ lãnh thổ | Đứng chặn cửa một khoang, đẩy người ra | Dùng thức ăn nuôi để dụ, rồi tóm |

## 3. Tham số

### 3.1 Danh mục

Cột "Bắt sống" ghi cấp Tether thấp nhất bắt được loài đó (LOCKED D-GDD-02).

| ID | Tên | Dải | Cỡ | Kiểu | Bắt sống | Mẫu chết | Mẫu sống hoặc sinh thiết | Nhãn |
|---|---|---|---|---|---|---|---|---|
| DL-G01 | Driftmoth | Vành đai ngoài | S | Hiền, trôi thành đám | Tether cấp 1 | SMP-111 | LIV-111 | MVP |
| DL-G02 | Skitter Ray | Vành đai ngoài | S | Chạy trốn | Tether cấp 1 | SMP-112 | LIV-112 | MVP |
| DL-G03 | Latchjaw | Vành đai ngoài | M | Phục kích, bám mảnh vỡ | TBD-11 | SMP-115 | LIV-115 | Sau MVP |
| DL-G04 | Sting Krill | Vành đai ngoài | S | Đi bầy, phản công | Tether cấp 1 | SMP-113 | LIV-113 | MVP |
| DL-G05 | Arc Eel | Vành đai ngoài | M | Giữ lãnh thổ | Tether cấp 2 | SMP-114 | LIV-114 | MVP |
| DL-M01 | Shepherd Whale | Vành đai trong | L | Hiền khổng lồ, không hạ được | Câu hỏi Q7 | Không | BPS-211 | Sau MVP |
| DL-M02 | Lumen Jelly | Vành đai trong | M | Hiền, chạm thì bỏng | TBD-11 | SMP-212 | LIV-212 | Sau MVP |
| DL-M03 | Orebiter | Vành đai trong | M | Giữ lãnh thổ, ăn khoáng | TBD-11 | SMP-213 | LIV-213 | Sau MVP |
| DL-M04 | Needlefin | Vành đai trong | S | Đi bầy, săn mồi | TBD-11 | SMP-214 | LIV-214 | Sau MVP |
| DL-M05 | Gulper | Vành đai trong | L | Săn mồi, nuốt | Câu hỏi Q7 | SMP-215 | BPS-215 | Sau MVP |
| DL-X01 | Prism Wisp | Vùng trung tâm | S | Chạy trốn, ẩn trong mây khí | TBD-11 | SMP-311 | LIV-311 | Sau MVP |
| DL-X02 | Mirror Mantis | Vùng trung tâm | M | Phục kích, dội đạn mặt trước | TBD-11 | SMP-312 | LIV-312 | Sau MVP |
| DL-X03 | Storm Siphon | Vùng trung tâm | L | Giữ lãnh thổ, hút Oxy | Câu hỏi Q7 | SMP-313 | BPS-313 | Sau MVP |
| DL-X04 | Shardbrood Queen | Vùng trung tâm | L | Đẻ bầy liên tục | Câu hỏi Q7 | SMP-314 | BPS-314 | Sau MVP |
| DL-X05 | Shardbrood Hatchling | Vùng trung tâm | S | Đi bầy, con của DL-X04 | TBD-11 | SMP-315 | LIV-315 | Sau MVP |
| WD-01 | Warden Harvester | Vùng trung tâm, từ chương 3 | M | Máy bắt Driftlife | Không | Không | Không | Sau MVP |
| WD-02 | Warden Lancer | Vùng trung tâm, từ chương 3 | M | Lính có khiên trước | Không | Không | Không | Sau MVP |
| WD-03 | Warden Snarer | Vùng trung tâm, từ chương 3 | M | Lính bắn lưới năng lượng vào người chơi | Không | Không | Không | Sau MVP |
| WD-04 | Warden Collector | Vùng trung tâm, từ chương 3 | Boss nhỏ | Tàu thu gom, thả máy | Không | Không | Không | Sau MVP |
| BS-1 | Scrapmaw | Station Cinder, Khoang máy | Boss | Driftlife làm tổ quanh lõi năng lượng của phòng | Không | Không | Không | MVP |
| BS-2 | Tempest Gulper | Station Lantern, vành ngoài | Boss | Gulper đầu đàn vây trạm | Không | Không | Không | Sau MVP |
| BS-3 | Warden Reaper | Station Flint, khoang hàng | Boss | Máy săn bắt Driftlife | Không | Không | Không | Sau MVP |
| BS-4 | Cradle Custodian | Cradle Interior, Lõi máy | Boss | Hệ an ninh bị cài lại | Không | Không | Không | Sau MVP |
| BS-5 | Daskel | Warden Rig, Command Deck | Boss | Độc tài của Sennar | Không | Không | Không | Sau MVP |

Tên và mã giữ nguyên từ bản trước (REFERENCE). Riêng 4 loài và boss MVP là LOCKED D-C1-08, 09. Kg, công dụng và giá của mẫu nằm ở [vat-pham.md](vat-pham.md), của bốn loài MVP là số thử (PROPOSED).

### 3.2 Bắt và Tê liệt, số chung

| Tham số (bảng config) | Giá trị | Tăng thì | Giảm thì | Nhãn |
|---|---|---|---|---|
| Sát thương, Capture Power, tầm, nhịp của Tether theo cấp | [vat-pham.md](vat-pham.md) giữ. Cấp 1: 3, 15, 7 u, 0,8 giây | Hạ nhanh, bắt loài khó, đứng xa | Ngược lại | PROTOTYPE, TBD-13 |
| Ngưỡng 2 sao, 3 sao (QualityTier) | 30%, 70% | Khó có mẫu đẹp | 3 sao thành mặc định | REFERENCE |
| Thời gian giữ ngắm (CaptureDuration) | Theo loài, bảng ở 3.3 | Bắt căng, dễ tuột | Bắn trúng là xong | PROPOSED |
| Góc lệch cho phép, tầm giữ (AllowedAimAngle, MaxCaptureDistance) | Theo loài, bảng ở 3.3 | Dễ giữ | Khó giữ, nhất là gamepad | PROPOSED |
| Grace Period, thời gian hồi (GracePeriod, GraceRecoveryTime) | Theo loài, bảng ở 3.3 | Tha thứ | Tuột ngay | PROPOSED |
| Lực hút con nhỏ, tốc độ con vật lúc bị bắt | Theo loài, bảng ở 3.3 | Bắt nhanh, con vật bớt chạy | Phải bay theo nhiều | PROPOSED |
| Bắt tay khi Tê liệt: tầm, thời gian | Theo loài, bảng ở 3.3 | Phải áp sát lâu | Đường Stasis trội | PROPOSED |
| Thời gian Tê liệt | 3 giây ở cấp 1, 4 giây ở cấp 2, nhân hệ số loài | Dễ khóa, dễ bắt tay | Stasis vô dụng | PROPOSED |
| Tốc độ trôi khi Tê liệt, thời gian tỉnh lại | 0,3 u/s và 0,4 giây. Arc Eel 0,2 u/s và 0,6 giây | Khó bắt tay | Dễ bắt tay | PROPOSED |

### 3.3 Hồ sơ bắt của 4 loài MVP

Mỗi ô là một trường của CaptureProfile hoặc CaptureStruggleProfile. Ý đồ và số đều là PROPOSED. Số ở bảng thứ hai.

| Loài | Cách vùng vẫy (ý đồ) | Cách bắt thử nghiệm | Kháng, ngưỡng HP, cấp Tether | Nhãn |
|---|---|---|---|---|
| Driftmoth | Gần như không. Bị hút thẳng về | Tether, hoặc Stasis rồi bắt tay | Phải bắt được từ phát đầu bằng Tether cấp 1, vì đây là loài dạy luật bắt | PROPOSED, D-GDD-02 |
| Skitter Ray | Ngoặt gấp, tăng tốc từng đoạn | Tether, hoặc Stasis trước rồi Tether | Khó vì giữ ngắm, không vì kháng cao | PROPOSED, D-GDD-02 |
| Sting Krill | Giằng ngắn, cả đàn lao vào người đang bắt | Tether sau khi tách con, Stasis để giữ bớt đàn | Khó vì đàn, không vì con | PROPOSED, D-GDD-02 |
| Arc Eel | Kéo về phía điểm neo, giằng mạnh | Tether cấp 2, làm yếu tới ngưỡng rồi giữ ngắm | Phần thưởng của lần nâng Tether đầu tiên | PROPOSED, D-GDD-02 |

Số thử của bốn loài (PROPOSED, `config/chuong-1/CaptureProfile.csv`, `StasisProfile.csv`, `CreatureStats.csv`):

| Trường | Driftmoth | Skitter Ray | Sting Krill | Arc Eel |
|---|---|---|---|---|
| Cấp Tether tối thiểu (LOCKED D-GDD-02) | 1 | 1 | 1 | 2 |
| Capture Resistance khi đầy HP, giảm đều còn một nửa khi gần hết HP | 8 | 12 | 10 | 24 |
| Phải làm yếu tới mức HP | Không cần | 75% | Không cần | 75% |
| Thời gian giữ ngắm (giây) | 1,2 | 2,5 | 1,6 | 4,0 |
| Góc lệch cho phép (độ) | 20 | 14 | 18 | 16 |
| Tầm giữ (u) | 8 | 9 | 8 | 9 |
| Grace Period, thời gian hồi (giây) | 1,0 và 0,5 | 0,6 và 0,8 | 0,8 và 0,6 | 0,8 và 1,0 |
| Hệ số tốc độ con vật lúc bị bắt | 0,5 | 0,7 | 0,6 | 0,6 |
| Bắt tay khi Tê liệt: thời gian, tầm | 1,0 giây, 1,5 u | 1,5 giây, 1,5 u | 1,0 giây, 1,5 u | Không được |
| Hệ số thời gian Tê liệt | 1 | 1 | 1 | 0,6 |
| Góc nhìn (độ) | 360 | 200 | 160 | 140 |
| kg mỗi con | 1,0 đến 1,6 | 1,4 đến 2,2 | 0,8 đến 1,2 | 6 đến 9 |

Sim với người chơi trung bình: tỉ lệ 3 sao là 89%, 70%, 74% và 90% theo thứ tự cột. Người mới: 84%, 55%, 63%, 75%. Arc Eel cao vì 80 HP chia cho 3 sát thương mỗi phát nên dễ dừng đúng chỗ. Cái khó của nó là né đòn, sim chỉ tính bằng Oxy mất. Phải thử tay trên build trước khi tin các tỉ lệ này.

### 3.4 Chỉ số và di chuyển

HP là số nội bộ. Số ở bảng này là REFERENCE từ bản trước, riêng tốc độ của bốn loài MVP là PROTOTYPE, Lead đã chơi trên bản web đợt 26, Lead có thể chỉnh (`config/chuong-1/CreatureMovement.csv`). Sim chương 1 chưa tính tốc độ sinh vật. Các loài khác chờ TBD-11. Tốc độ người chơi 6 u/s ([nguoi-choi.md](nguoi-choi.md)).

| Loài | HP | Vùng phát hiện | Tốc độ thường | Tốc độ đuổi hoặc chạy | Bỏ đuổi khi | Số con mỗi điểm sinh |
|---|---|---|---|---|---|---|
| DL-G01 Driftmoth | 10 | 4 u | 0,9 | 2,2 khi bị đánh | Không đuổi | 6 đến 10 |
| DL-G02 Skitter Ray | 20 | 6 u | 1,3 | 4,3 trong 3 giây, nghỉ 2 giây | Không đuổi | 2 đến 3 |
| DL-G03 Latchjaw | 60 | 2 u | Đứng yên khi bám | Không đuổi | Không đuổi | 1 |
| DL-G04 Sting Krill | 10 | 5 u | 1,6 | 2,7 | Cách 12 u | 6 đến 9 |
| DL-G05 Arc Eel | 80 | 7 u | 1,3 | 2,7 | Cách điểm neo 10 u | 1 |
| DL-M01 Shepherd Whale | Không hạ được | Không | 1,5 | 3,0 | Không đuổi | 1, kèm một đàn Lumen Jelly |
| DL-M02 Lumen Jelly | 50 | Không | 1,5 | 3,0 | Không đuổi | 3 đến 5 |
| DL-M03 Orebiter | 120 | 6 u | 2,0 | 4,5 | Cách điểm neo 10 u | 1 |
| DL-M04 Needlefin | 12 | 8 u | 2,5 | 4,5 | Cách 12 u | 8 đến 12 |
| DL-M05 Gulper | 300 | 10 u | 2,5 | 5,0 | Cách 18 u | 1 |
| DL-X01 Prism Wisp | 25 | 6 u | 2,0 | 7,8 trong 3 giây, nghỉ 2 giây | Không đuổi | 2 đến 3 |
| DL-X02 Mirror Mantis | 140 | 3 u | Đứng yên khi bám | Không đuổi | Không đuổi | 1 |
| DL-X03 Storm Siphon | 400 | 9 u | 2,0 | 4,5 | Cách điểm neo 10 u | 1 |
| DL-X04 Shardbrood Queen | 350 | 10 u | 1,0 | 3,0 | Cách tổ 10 u | 1 mẹ, 3 con |
| DL-X05 Shardbrood Hatchling | 15 | 6 u | 2,5 | 4,5 | Cách 12 u | 4 đến 6 |

- Góc nhìn của bốn loài MVP ở bảng 3.3 (PROPOSED). Các loài khác chưa có số (TBD-11). Bản trước ngầm coi là 360 độ, trái với D-EXP-34.
- Arc Eel phát hiện ở 7 u, đúng bằng tầm Tether cấp 1. Người chơi không bắn trước được từ ngoài tầm nhìn của nó, trừ khi góc nhìn hẹp.
- Skitter Ray chạy 4,3 u/s, chậm hơn người chơi (4,8 u/s). Tốc độ đuổi và chạy trốn của bốn loài và Scrapmaw giảm 20% cùng lượt với người chơi (2026-12-25), cú lao giữ nguyên. Bay thẳng đuổi kịp được, cái khó còn lại là giữ ngắm khi nó đổi hướng.
- Gia tốc (u/s2): Driftmoth 4, Skitter Ray 12, Sting Krill 8, Arc Eel 6. Tốc độ cú lao, thời gian báo đòn và Scrapmaw giữ nguyên.

#### Chậm lại khi trúng đòn, yếu máu, bị kéo

Nguồn số: `config/chuong-1/CreatureSlow.csv` (PROTOTYPE, Lead đã chơi trên bản web đợt 26, Lead có thể chỉnh). Hệ số nhân vào tốc độ, không áp cho cú lao và Scrapmaw.

| Lúc | Hệ số | Ghi chú |
|---|---|---|
| Trúng một phát | 0,5, hồi dần về 1 trong 0,6 giây | Arc Eel 0,7. Trúng liên tục thì tính lại từ đầu, không cộng dồn |
| Máu dưới 70% | 0,9 | |
| Máu dưới 30% | 0,7 | |
| Đang bị kéo | Từ hệ số giữ của loài (bảng 3.3) giảm đều tới 0,35 khi thanh bắt đầy | |
| Nhân các hệ số | Không thấp hơn 0,25 | |

Hình đi kèm: trúng đòn thì thân khựng và xê 0,12 u theo hướng bắn rồi trả lại (Arc Eel 0,05 u, Scrapmaw chỉ lóe), nhịp nhấp nhô chậm theo máu, bị kéo thì thân duỗi về phía luồng và giật nhẹ.

#### Bơi thành đàn và màu vùng đòn

- Sting Krill, Driftmoth và Skitter Ray khi đang bơi thong thả thì một con dẫn đầu, các con sau bám chỗ của mình sau lưng và giữ cùng hướng, lạc xa thì bơi thẳng về. Độ bám theo `CohesionWeight`, `AlignmentWeight` ở `PopulationProfile.csv`, chặt nhất ở Sting Krill. Đầu con vật chúc theo hướng bơi (PROTOTYPE, Lead đã chơi trên bản web đợt 26, Lead có thể chỉnh).
- Mỗi con lệch cỡ trong khoảng 0,88 đến 1,12, chỉ là hình, va chạm giữ nguyên. LOCKED 2026-12-26, Lead: "Giữ to nhỏ khác nhau", thay phần cỡ hình của D-EXP-36. Độ lệch là ngẫu nhiên, không theo cân nặng, không báo sức mạnh hay phẩm cấp.
- Vùng báo đòn cùng màu với nháy trên thân: đòn hẹp vàng `#FFB020`, đòn vùng và đòn nón tầm trên 3 u đỏ `#FF3B30`. Báo trước viền nét đứt và nền nhạt, đang gây đòn viền liền và nền đậm.

### 3.5 Đòn

| Loại đòn | Báo trước tối thiểu | Né bằng | Nhãn |
|---|---|---|---|
| Hẹp, dưới 15 Oxy | 0,7 giây | Bay ngang | REFERENCE |
| Hẹp, từ 15 Oxy | 0,8 giây | Bay ngang | REFERENCE |
| Vùng từ bán kính 2 đến 3 u | 1,0 giây | Bay ra | REFERENCE |
| Vùng trên 3 đến 4 u | 1,3 giây | Bay ra | REFERENCE |
| Vùng trên 4 u | Phải có cách chống khác ngoài bay ra | Bám mảnh vỡ, phá nguồn | REFERENCE |

Các mức này đo trên prototype bay cũ, phải thử lại trên build (V-018). Đơn vị bảng dưới: Oxy, u, giây. Toàn bộ là REFERENCE. Sim chương 1 dùng đúng các số của loài MVP.

| Loài | Đòn | Hình, tầm | Oxy | Báo trước | Đánh | Hồi | Hồi chiêu |
|---|---|---|---|---|---|---|---|
| DL-G03 | Đớp | Nón 90 độ, 2 u | 12 | 0,7 | 0,2 | 0,8 | 3 |
| DL-G04 | Lao chích | Thẳng 4 u, 10 u/s | 4 | 0,7 | 0,4 | 0,6 | 4 |
| DL-G05 | Lao cắn | Thẳng 5 u, 12 u/s | 8 | 0,7 | 0,4 | 0,8 | 3 |
| DL-G05 | Phóng điện | Vòng 2,5 u quanh thân | 15 | 1,0 | 0,3 | 1,2 | 8 |
| DL-M01 | Va chạm | Thân, chỉ đẩy lùi | 0 | Không | | | |
| DL-M02 | Bỏng | Thân, khi người chạm vào | 5 | Không | | | 1 |
| DL-M03 | Húc | Thẳng 6 u, 10 u/s | 14 | 0,7 | 0,6 | 1,0 | 4 |
| DL-M04 | Lao gai | Thẳng 5 u, 12 u/s | 5 | 0,7 | 0,4 | 0,6 | 5 |
| DL-M05 | Đớp | Nón 90 độ, 3 u | 15 | 0,8 | 0,3 | 1,0 | 4 |
| DL-M05 | Nuốt | Hút nón 60 độ 5 u, giữ người 2 giây | 8 | 1,0 | 1,5 rồi 2 | 2,0 | 12 |
| DL-X02 | Chém | Nón 120 độ, 2,5 u | 18 | 0,8 | 0,2 | 0,8 | 3 |
| DL-X03 | Vùng hút | Vòng 6 u, kéo về tâm 4 u/s | 12 | 1,0 | 4,0 | 6,0 | 10 |
| DL-X04 | Đẻ bầy | Sinh 3 con, tối đa 9 con sống | 0 | Không | | | 8 |
| DL-X04 | Húc | Thẳng 5 u, 9 u/s | 16 | 0,8 | 0,5 | 1,2 | 5 |
| DL-X05 | Cắn | Nón 60 độ, 1,5 u | 5 | 0,7 | 0,2 | 0,5 | 3 |

Sức ép của đàn Sting Krill, phép tính cho trường hợp xấu nhất: 9 con cùng đánh trúng hết thì một lượt mất 36 Oxy, và theo chu kỳ 5,7 giây là 6,32 Oxy mỗi giây. Với khoảng miễn sát thương 0,8 giây sau mỗi lần trúng, trần là 5 Oxy mỗi giây. Đây là lý do độ trễ phản công của từng con (GroupAlertDelay) và nhóm phản ứng phải được chỉnh cùng nhau.

### 3.6 Nhóm phản ứng khi người chơi trúng đòn

Cách chia nhóm là PROPOSED. Số là TBD-14, trừ ô có ghi.

| Nhóm | Dùng cho | Mất điều khiển | Đẩy lùi | Miễn sát thương sau đó | Ngắt thao tác |
|---|---|---|---|---|---|
| Nhẹ | Lao chích, bỏng, cắn | 0,25 giây (REFERENCE) | Ngắn | 0,8 giây (REFERENCE) | Không |
| Nặng | Lao cắn, húc, chém, đớp | TBD | Rõ | TBD | Đề xuất ngắt khai thác và tương tác |
| Hất vùng | Phóng điện, đòn vùng của boss | TBD | Ra xa tâm | TBD | Đề xuất ngắt cả bốn thao tác |
| Giữ | Nuốt, lưới trói | Theo đòn | Không | TBD, tính từ lúc được thả | Ngắt cả bốn thao tác |

### 3.7 Hồ sơ loài

Mỗi loài có một hành vi riêng, một lý do bắt sống và một lý do hạ (REFERENCE, phần MVP theo D-C1-08).

| ID | Tên | Hành vi riêng | Bắt sống để | Hạ để | Khắc chế | Người chơi học gì |
|---|---|---|---|---|---|---|
| DL-G01 | Driftmoth | Trôi thành đám quanh mảnh vỡ, không phản ứng | Mẫu sống đầu tiên | Mẫu chết dễ lấy | Bất kỳ | Dừng bắn đúng lúc |
| DL-G02 | Skitter Ray | Thấy người thì lướt đi, không bao giờ đánh | Mẫu sống khó bắt hơn | Nhanh gọn khi hết kiên nhẫn | Tới từ sau lưng, dồn vào góc, Stasis Gun | Giữ ngắm và bay theo |
| DL-G03 | Latchjaw | Giả làm xác tàu, người lại gần 2 u thì đớp | Tuyến keo còn sống | Vỏ khoáng | Bắn từ xa trước khi lại gần | Không vơ mọi thứ trông như đồ nhặt |
| DL-G04 | Sting Krill | Bỏ qua người cho tới khi một con bị đánh, rồi cả đàn phản công | Bắt từng con trong lúc bị quấy | Dọn đàn lấy nhiều mẫu chết | Rút ra ngoài 12 u, Stasis Gun, Plasma Rifle | Đánh một con là đánh cả đàn |
| DL-G05 | Arc Eel | Tuần quanh xác có điện, đuổi kẻ xâm nhập | Bắt được bằng Tether cấp 2 (D-GDD-02) | Mẫu chết giá trị nhất chương 1 (90 Tally một sản phẩm, PROPOSED) | Né vòng điện bằng Dash, đánh lúc nó hồi, bỏ chạy 10 u | Đọc báo trước, biết lúc nào nên bỏ |
| DL-M01 | Shepherd Whale | Trôi chậm khổng lồ, loài nhỏ bám theo | Mẫu sinh thiết | Không hạ được | Tiếp cận chậm | Không phải con nào cũng để đánh |
| DL-M02 | Lumen Jelly | Phát sáng soi vùng tối, chạm thì bỏng | Gel phát quang | Ít gel hơn | Giữ khoảng cách | Khoảng cách |
| DL-M03 | Orebiter | Gặm thiên thạch khoáng, để yên 60 giây thì mất một phần khoáng | Nuôi ra khoáng tinh | Cứu mỏ khoáng ngay | Hạ hoặc bắt nhanh | Combat tranh tài nguyên với thời gian |
| DL-M04 | Needlefin | Bầy săn mồi bao vây, đổi đỏ trước khi lao | Nuôi ra gai | Gai, vỏ giáp | Đứng sát mảnh vỡ để bớt hướng bị lao | Chọn chỗ đứng |
| DL-M05 | Gulper | Đuổi, há miệng hút rồi nuốt | Câu hỏi Q7 | Bụng chứa phế liệu và linh kiện đã nuốt | Né lúc há miệng, Stasis Gun giữa pha hút | Kẻ săn mồi lớn đáng để hạ |
| DL-X01 | Prism Wisp | Ẩn trong mây khí, chỉ thấy khi người đứng yên | Mẫu hiếm nhất dải | Tinh thể lăng kính | Đứng yên quan sát | Kiên nhẫn đổi lấy hàng hiếm |
| DL-X02 | Mirror Mantis | Mặt trước dội đạn về người bắn | Nghiên cứu, không nuôi | Vỏ gương | Vòng ra sau, mặt gương quay 120 độ mỗi giây | Vị trí quan trọng hơn số phát |
| DL-X03 | Storm Siphon | Giữ vùng, hút người và Oxy theo chu kỳ | Câu hỏi Q7 | Lõi khí | Nấp sau mảnh vỡ, đánh khi nó nghỉ | Hazard sống |
| DL-X04 | Shardbrood Queen | Đẻ bầy liên tục, hạ mẹ thì bầy tan | Câu hỏi Q7 | Túi trứng | Bỏ qua bầy, đánh mẹ | Ưu tiên mục tiêu |
| DL-X05 | Shardbrood Hatchling | Bầy con, tan khi mẹ bị hạ | Dễ bắt nhất dải | Vỏ giáp nhỏ | Tách khỏi mẹ | Bắt nhiều con liên tiếp |

### 3.8 Đơn vị The Wardens (Sau MVP, REFERENCE)

| ID | Tên | HP | Khiên | Đòn | Hành vi | Khắc chế |
|---|---|---|---|---|---|---|
| WD-01 | Warden Harvester | 80 | Không | Không đánh người, chỉ đẩy khi bị chắn | Bắt một Driftlife rồi kéo về Warden Collector | Hạ để thả con vật |
| WD-02 | Warden Lancer | 120 | Phía trước, chặn hết | Tia: 12 Oxy, báo trước 0,7, hồi chiêu 2,5 | Giữ khoảng cách 6 u, quay khiên về người gần nhất | Vòng ra sau, hoặc dụ Driftlife giữ lãnh thổ vào |
| WD-03 | Warden Snarer | 90 | Không | Lưới trói. Gọi 1 Warden Harvester mỗi 15 giây | Giữ 8 u, ưu tiên người đang kéo vật hoặc đang bắt | Ưu tiên hạ trước |
| WD-04 | Warden Collector | 600 | Giáp toàn thân, 2 động cơ là điểm yếu, mỗi cái 150 | Tia: 15 Oxy, báo trước 1,0, hồi chiêu 6. Thả 2 Warden Harvester mỗi 20 giây | Trôi theo đường cố định, tối đa 1 mỗi chuyến | Phá cả 2 động cơ thì tàu rút, thả 3 đến 5 Driftlife đang Tê liệt |

Kháng Tê liệt của từng đơn vị là TBD-14. HP cũ đặt theo vũ khí đã bỏ nên phải tính lại.

### 3.9 Boss

| ID | Tên | Chương | HP | Pha | Loot | Phòng cần có | Thời lượng mục tiêu một mình | Nhãn |
|---|---|---|---|---|---|---|---|---|
| BS-1 | Scrapmaw | 1 | Lõi 72, mỗi xúc tu 27 (PROPOSED) | 2 | SMP-191 bảo vệ, thêm 6 RES-101 và 2 RES-104 (PROPOSED) | 3 điểm neo trên tường, lõi năng lượng giữa phòng, 16 x 12 u | 1,5 đến 2 phút (PROPOSED, GD-148) | MVP |
| BS-2 | Tempest Gulper | 2 | TBD-15 | 2 | SMP-291 bảo vệ, phế liệu nó đã nuốt | Container trôi, mảnh vỡ để nấp, 32 x 20 u | 3 đến 5 phút | Sau MVP |
| BS-3 | Warden Reaper | 3 | TBD-15 | 2 | RES-305 | 3 khoang chứa, lõi nổ, 28 x 16 u | 4 đến 6 phút | Sau MVP |
| BS-4 | Cradle Custodian | 4 | TBD-15 | 3 | RES-401 | 4 rơ le, bảng điều khiển, 32 x 24 u | 4 đến 6 phút | Sau MVP |
| BS-5 | Daskel | 5 | TBD-15 | 3 | Vật truyện theo [cot-truyen.md](cot-truyen.md) | 4 ống nhốt, sàn vỡ theo đoạn, 36 x 24 u | 6 đến 9 phút | Sau MVP |

Số thử của BS-1 ở mục 2.12. Bộ đòn của hai pha cũng ở 2.12, chờ chơi thử. Tọa độ phòng do [map.md](map.md) giữ. Ba neo đặt ở tường bắc, nam và đông, không đặt ở tường tây vì đó là cửa vào (REFERENCE). Khoảng cách từ chỗ đứng an toàn tới mỗi neo phải nằm trong tầm 7 u của Tether cấp 1 (PROPOSED).

### 3.10 Công thức

| Công thức | Nghĩa | Ví dụ |
|---|---|---|
| Kháng hiệu lực = Capture Resistance gốc x đường cong(HP còn / HP tối đa) x hệ số số người | Bắt được khi Capture Power từ mức này trở lên | Gốc sau đường cong 13, 2 người: 13 x 1,15 = 14,95, Tether cấp 1 (15) vừa đủ |
| Thời gian giữ ngắm = CaptureDuration của loài x hệ số của Tether x hệ số số người | Tether cấp cao bắt nhanh hơn | Hệ số cấp 1 là 1, cấp 5 là 0,8 (PROTOTYPE) |
| Số phát để hạ = làm tròn lên(HP / sát thương) | Bắn thuần, chưa tính trượt | Arc Eel 80 HP, Tether cấp 1: 27 phát, 20,8 giây |
| HP tối thiểu để còn cửa 3 sao = sát thương / 0,3 | Dưới mức này phát đầu đã làm mất 3 sao | Tether cấp 2: 4 / 0,3 = 13,33 |
| Thời gian Tê liệt = thời gian của súng x hệ số loài | Trúng lại thì đặt về đủ, không cộng | PROPOSED, số ở 3.2 và 3.3 |

Dạng công thức là PROPOSED I-CFG-04, 06.

## 4. Trường hợp biên

| # | Ca | Phán quyết | Nhãn |
|---|---|---|---|
| E1 | Oxy còn 3, trúng đòn 8 | Về 0, không có Oxy âm. Xử theo K2 | LOCKED K2 |
| E2 | Hai đòn trúng cùng khung | Đòn đầu trừ Oxy và mở khoảng miễn sát thương. Đòn sau chỉ đẩy lùi | REFERENCE |
| E3 | Phát Tether vừa đủ sức bắt vừa làm HP về 0 | Con vật chết, rơi mẫu chết | LOCKED D-EXP-16 |
| E4 | Đồng đội bắn chết con mình đang bắt | Cuộc bắt hủy, rơi mẫu chết | LOCKED D-EXP-16 |
| E5 | Hai người cùng đủ điều kiện bắt một con | Người bám trước giữ lượt. Người sau chỉ gây sát thương và thấy dấu "đang có người bắt" | PROPOSED, TBD-12 |
| E6 | Cargo đầy khi bắt xong | Mẫu sống nằm lại tại chỗ như vật đã thả, tới hết chuyến | PROPOSED, TBD-12 |
| E7 | Người đang bắt vào Ngạt | Luồng tắt, con vật thoát, giữ HP hiện có | PROPOSED |
| E8 | Người đang bắt trúng đòn | Theo nhóm phản ứng. Không ngắt thì cú đẩy lùi có thể đưa vào Grace Period | LOCKED D-EXP-24 |
| E9 | Con đang bị bắt chui sau vật cản L1 | Tính như mất ngắm, Grace Period chạy | PROPOSED |
| E10 | Con đang bị bắt trôi sau mảnh L0 | Vẫn hợp lệ, viền con vật vẽ đè lên L0 | LOCKED D-MAP-01 cho phần không chặn |
| E11 | Hết Tê liệt giữa lúc bắt tay | Hỏng, con vật tự do trở lại | PROPOSED |
| E12 | Bắn Stasis vào con miễn nhiễm | Kim nảy ra, có dấu miễn nhiễm, vẫn tốn đạn | PROPOSED |
| E13 | Bốn người bắn Stasis liên tục một con | Được. Chi phí là đạn của cả bốn người | LOCKED D-EXP-28 |
| E14 | Người kích Recall bị đàn lao tới | Trúng đòn là hủy Recall, theo [nguoi-choi.md](nguoi-choi.md) | REFERENCE |
| E15 | Người bắt rớt mạng | Cuộc bắt hủy, con vật thoát, giữ HP | PROPOSED |
| E16 | Ngạt trong phòng boss, đồng đội còn đánh | Boss không nhắm người ngạt, trận chạy tiếp, không reset | REFERENCE |
| E17 | Người cuối rời phòng Scrapmaw rồi quay lại trong 10 giây | Trận tiếp tục. Quá 10 giây thì 3 neo mọc lại, về pha 1 | LOCKED D-EXP-31 cho phần reset, 10 giây REFERENCE |
| E18 | Hạ Scrapmaw rồi chuyến thất bại, SMP-191 chưa về trạm | Xuất hiện lại ở khu boss chuyến sau, Scrapmaw không sống lại | LOCKED D-EXP-32 |
| E19 | Hai người cùng nhặt SMP-191 | Chỉ một bản. Người bấm trước giữ | PROPOSED, V-017 |
| E20 | Cả nhóm vào phòng Scrapmaw khi Stasis Gun và Plasma Rifle hết đạn | Vẫn thắng được bằng Plasma Tether | V-016 |
| E21 | Mirror Mantis dội phát Tether về người bắn | Người bắn mất Oxy bằng nửa sát thương của phát đó (Sau MVP) | REFERENCE |
| E22 | Warden Harvester bị hạ khi đang giữ loài cỡ L (Sau MVP) | Con vật được thả, Tê liệt 6 giây | REFERENCE |

## 5. Ràng buộc

- Mỗi loài đánh dấu bắt sống phải còn đường bắt với mọi cấp trang bị khả dụng (V-014). V-014 đã qua với bộ số chương 1. V-015 thì đã báo: bảng 2.6 cho thấy loài 10 HP mất cửa 3 sao từ Tether cấp 2.
- Không cơ chế boss nào cần hai người cùng lúc. Ba neo phá lần lượt được.
- Tether không có thanh giới hạn, nên thứ chặn người chơi đứng xa bắn mãi là Oxy, tầm bắn và đòn của con vật. Loài nào không gây áp lực thì phải có giá trị thấp hơn (PROPOSED).
- HP con nhỏ tăng theo số người làm phát đầu lấy ít phần trăm hơn, tức 3 sao dễ hơn trong co-op. Muốn tránh thì giữ HP loài nhỏ và chỉ tăng kháng.

## Co-op 1 đến 4 người

Số người đổi từng nhóm bằng hệ số riêng, không nhân đều (LOCKED D-EXP-51, 61, C8). Bảng CombatScalingProfile.

| Chỉ số | 1 người | 2 người (MVP) | 3, 4 người (Sau MVP) | Nhãn |
|---|---|---|---|---|
| HP Driftlife | 1 | TBD-12 | TBD | TBD |
| Capture Resistance | 1 | 1,15 | TBD | PROTOTYPE |
| Thời gian giữ ngắm, thời gian Tê liệt | 1 | 1 | 1 | PROTOTYPE, mặc định của config |
| Số Driftlife một chuyến | 1 | 1,3 | Theo [map.md](map.md) | REFERENCE |
| HP boss | 1 | 1,6 | 2,2 và 2,8 | PROTOTYPE cho 2 người, còn lại REFERENCE |
| Độ bền neo | 1 | 1,6, cùng hệ số HP boss | TBD-15 | PROPOSED cho 2 người |
| Số Krill boss gọi | 1 | TBD-15 | TBD-15 | TBD |
| Oxy mất mỗi đòn, hồi chiêu của con vật | 1 | 1 | 1 | PROTOTYPE, mặc định của config |

- Hệ số lấy theo số người lúc nhóm khởi hành. Boss lấy theo số người ngoài không gian lúc trận bắt đầu, giữ tới hết trận (PROPOSED).
- Mẫu bắt được vào Cargo của người bắt. Mẫu chết và loot boss là vật nhặt chung, ai nhặt nấy giữ.
- Chia vai tự nhiên: một người làm yếu, một người giữ ngắm. Một người bắn Stasis Gun, một người bắt tay. Không cách nào bắt buộc.
- Host giữ HP, tiến độ bắt, Grace Period, Tê liệt, trạng thái boss. Chi tiết ở [ky-thuat.md](ky-thuat.md).

## 6. Yêu cầu cho engineer

| Bảng config | Dùng cho luật | File giữ số |
|---|---|---|
| CreatureDefinition, CreatureStats, CreatureMovement | 3.1, 3.4 | File này |
| AIProfile, PopulationProfile | 2.8, 3.4 | File này. Mật độ và điểm đặt ở map.md |
| AttackSet, AttackPattern, HitReaction | 2.1, 2.2, 3.5, 3.6 | File này |
| CaptureProfile, CaptureStruggle, CaptureMethodModifier, QualityTier | 2.3 đến 2.6, 3.2, 3.3 | File này |
| StasisProfile | 2.7 | File này |
| BossDefinition, BossPhase, BossPart | 2.11, 2.12, 3.9 | File này |
| CombatScalingProfile | Co-op | File này |
| AmmoProfile, AmmoPickup, EquipmentLevelStats | 2.7 | vat-pham.md |

- Mỗi phát Tether có mã phát riêng, chỉ trừ HP một lần dù luồng còn hiện trên màn (PROPOSED I-CFG-05).
- Lý do không bắt được phải là một giá trị trả về rõ ràng cho UI: không bắt được loài này, cấp Tether thiếu, chưa đủ yếu, chưa đủ lực, đang có người bắt.
- `AttackTicketEnabled` khóa ở FALSE (LOCKED D-EXP-25).
- Công cụ mô phỏng bắt cho GD: chọn loài, HP, cấp Tether, góc, khoảng cách, thời gian giữ, số người, in ra đường đi từng phát và kết quả (theo CFG-04). Phải in được bảng như mục 2.6.
- Sự kiện cho UI, audio và tracking (tên PROPOSED): `player_hit`, `tether_hit`, `capture_start`, `capture_unstable`, `capture_success`, `capture_escape`, `creature_killed`, `stasis_applied`, `boss_part_broken`, `boss_phase_changed`, `boss_reset`, `boss_defeated`.
- Đổi luật ở file này thì cùng đổi: tab Enemy, [vat-pham.md](vat-pham.md), [nguoi-choi.md](nguoi-choi.md), [ux-ui.md](ux-ui.md), [ky-thuat.md](ky-thuat.md), sim combat.

## 7. Art, UI, audio

Không hiện HP bằng số hay thanh ở Driftlife và boss. Mọi thông tin dưới đây phải đọc được khi tắt tiếng và khi mù màu, nên luôn đi cặp hình dạng với màu (PROPOSED).

| Sự kiện | Hình | Âm | Phạm vi |
|---|---|---|---|
| Báo trước đòn | Thân sáng màu đòn: vàng cho đòn hẹp (đòn thường), đỏ cho đòn vùng và đòn nón tầm trên 3 u (đòn lớn). Đòn vùng có viền vùng, đòn nón và lao có vệt hướng | Tiếng cao dần, khác nhau theo loài | MVP |
| Đòn từ ngoài màn | Mũi tên ở mép màn | Âm theo hướng | MVP |
| Đường ngắm chạm con ngoài khung, chỉ màn chạm | Dấu có hình loài ở mép màn, khác mũi tên báo đòn | Không | MVP |
| Người chơi trúng đòn | Nháy trắng 2 khung, thanh Oxy tụt có vệt đỏ | Va vào mũ, thở gấp | MVP |
| Tether trúng, chưa bắt được | Tia nảy ngắn, con vật chớp vết thương. Ký hiệu khác nhau cho "chưa đủ yếu" và "không bắt được" | Tiếng xẹt cụt | MVP |
| Đang bắt | Luồng dày sáng màu xanh coban nối tay với con vật, vòng tiến độ cùng màu quanh con vật | Âm nền cao dần theo tiến độ | MVP |
| Chao đảo | Luồng mảnh và chớp, vòng chuyển nét đứt và co lại theo Grace Period | Âm rung, đứt quãng | MVP |
| Bắt được | Con vật thu vào thiết bị, hiện 1 đến 3 sao | Hợp âm ngắn theo số sao | MVP |
| Thoát | Luồng đứt, con vật giật ra | Tiếng đứt trầm | MVP |
| Chết | Thân còn nguyên, buông lơi, màu xỉn, trôi chậm và có viền nhặt | Trầm, tắt dần | MVP |
| Mức thương tích | Ba mức vết thương đổi đúng ở ngưỡng 70% và 30%, để người chơi đoán số sao | Không | MVP, PROPOSED |
| Plasma Rifle bắn | Chớp nòng lớn, một tia mảnh thẳng từ nòng tới chỗ trúng rồi tan. Mỗi phát một tia, không bắn thành chuỗi | Một tiếng đanh, nặng, có đuôi vang | MVP, PROPOSED |
| Tê liệt | Kim cắm trên thân, tia điện chạy từ kim, thân co cứng, vòng sáng tím nhạt cạn dần theo thời gian. Tỉnh thì kim rơi ra và tan | Kim cắm phập, ù nhẹ, tắt khi tỉnh | MVP |
| Miễn nhiễm Tê liệt | Kim nảy ra, dấu miễn nhiễm | Tiếng dội | MVP |
| Neo Scrapmaw rạn, vỡ | Vết rạn lan dần, xúc tu đứt văng | Rạn, rồi gầm | MVP |
| Lõi rạn một nấc | Thêm một vết nứt lớn trên lõi, mảnh vụn văng, vỏ sập lại | Tiếng nứt lớn, rồi vỏ đóng | MVP, PROPOSED |
| Bắn thân khi chưa hở | Chớp xám, tia nảy | Tiếng kim loại cụt | MVP |
| Lõi lộ, lõi khép | Vỏ bật ra, lõi đập sáng nhanh dần trước khi khép | Nhịp đập to dần | MVP |
| Dấu săn bắt trên thân một số cá thể | Vết lưới năng lượng, vết cắt | Không | Sau MVP |
| Bị trói lưới của The Wardens | Lưới lục acid quấn người | Điện rè | Sau MVP |

- Animation mỗi loài: trôi, cảnh giác, báo trước từng đòn, đánh, hồi, Tê liệt, bị bắt, chết. Thêm ba mức thương tích bằng lớp phủ chung để đỡ vẽ.
- Số hướng vẽ theo quy ước art, mỗi loài một silhouette khác nhau rõ ở cỡ nhỏ.
- HUD của cuộc bắt và dấu boss do [ux-ui.md](ux-ui.md) giữ. Không có thanh HP boss ở HUD (LOCKED K33).
- Tutorial cần dạy ở chương 1: bắn và giữ ngắm, dừng bắn đúng lúc, Dash né đòn, Stasis Gun khi vừa có, phá neo.

## 7b. Cảm giác

- Bắn trúng: khựng 2 đến 3 khung. Neo vỡ, lõi vỡ: 4 đến 6 khung (REFERENCE). Khựng chỉ là hiệu ứng trên máy người bắn, không dừng mô phỏng.
- Giữ ngắm phải thấy như giằng co: luồng căng khi con vật kéo, rung tay cầm tăng khi gần mất ngắm (PROPOSED).
- Rung màn chỉ khi trúng đòn từ 15 Oxy và khi boss đổi pha, có tùy chọn tắt (REFERENCE).
- Tether trúng và đang kéo: camera phóng gần dần theo tiến độ bắt, tối đa 14%, rung nhẹ ở đoạn cuối, bắt được hay tuột thì bung về (Lead yêu cầu 2026-12-26, số PROTOTYPE, chi tiết ở `briefs/dot44-gong-suc.md`). Chỉ là hình, không đổi luật bắt.
- Không thành game bắn súng không gian: ít đạn trên màn, không nổ lớn liên tục. Người chơi là người sống sót (REFERENCE).

## 8. Đo và nghiệm thu

| # | Phép kiểm | Đạt khi | Nhãn |
|---|---|---|---|
| 1 | Bảng phát bắn cho mọi loài MVP x mọi cấp Tether có thể có ở chương 1 | Loài đánh dấu bắt sống luôn còn đường bắt | V-014 |
| 2 | Tốt nhất có thể đạt mấy sao, theo loài và cấp Tether | Không loài nào mất 3 sao sau khi nâng cấp Tether, trừ khi GD ghi là chủ đích | V-015 |
| 3 | Người chơi mới bắt Driftmoth đầu tiên | Hiểu vì sao được hoặc mất mẫu sống mà không cần giải thích. Ngưỡng đặt khi playtest | TBD-12 |
| 4 | Giữ ngắm Skitter Ray bằng chuột và bằng gamepad | Làm được bằng cả hai. Đo tỷ lệ thoát | TBD-12 |
| 5 | Né từng đòn MVP bằng bay thường | Né được sau vài lần thử. Ghi tỷ lệ | V-018 |
| 6 | Đàn 8 Sting Krill với một người | Oxy mất đo được, có đường rút | Số thử ở 3.3 đến 3.5 |
| 7 | Tỷ lệ bắt so với hạ, theo loài và trang bị | Cả hai đều được dùng, không đường nào chiếm gần hết | PROPOSED |
| 8 | Hạ Scrapmaw một mình chỉ với Plasma Tether cấp 1 | Làm được | V-016 |
| 8b | Đứng yên một chỗ bất kỳ trong phòng Scrapmaw ở pha 1 | Trúng đòn trong 4 giây, ở mọi số neo còn lại. Sim: lâu nhất 3 giây | PROPOSED, GD-148 |
| 9 | Bỏ trận Scrapmaw ở mỗi pha, hạ rồi mất loot | Reset đủ, không hồi sinh, loot truyện hiện lại đúng một bản | V-017 |
| 10 | Người chơi mô tả Scrapmaw còn bao nhiêu mà không có thanh HP | Đọc đúng pha và số neo còn lại | PROPOSED |
| 11 | Tắt L0 | Kết quả combat không đổi | LOCKED D-MAP-01 |

Sim combat của luật trước không còn giá trị. Sim mới cần dựng lại từ bảng config ở mục 6.

## 9. Lệch tham chiếu

Dữ kiện Dave the Diver từ `docs/knowledge/indie/06-dave-the-diver-cau-truc.md` và `docs/knowledge/indie/20-combat.md`.

| Dave the Diver | The Novent | Vì sao |
|---|---|---|
| Trúng đòn mất Oxy, hết Oxy là hết lượt lặn [D14] | Giữ | Pillar CP2 |
| Bắt sống bằng Net Gun hoặc drone kèm Tranquilizer [D8][D11] | Một thiết bị mặc định vừa gây sát thương vừa bắt | Bớt món phải mang, đưa quyết định vào từng phát bắn |
| Cá bị bắn chết giảm hạng, bắt sống giữ hạng cao (theo review và guide) | Sao theo HP lúc bắt xong | Một luật cho mọi loài và mọi trang bị |
| Hush Dart làm cá ngủ rồi bơi lại thu [B9][D11] | Stasis Gun làm Tê liệt ngay, không sát thương, có đạn | Vai kiểm soát rõ, dùng được cả để thoát thân |
| Net Gun không bắt được cá lớn [B9] | Loài khó cần Tether cấp cao hoặc trang bị chuyên dụng, và game nói rõ lý do | Giới hạn nhìn thấy được |
| Góc ngắm hẹp, combat bị nhận xét chậm và lặp ở một số review [B7][B8] | Ngắm tự do 360 độ, giữ ngắm và bay theo | Bay tự do trên mặt phẳng, kẻ địch tới từ mọi phía |
| Boss đầu tiên là Giant Squid [B4], nguồn khác tả cổng mở khác [B11] | Mỗi chương một boss cơ chế riêng, không thanh HP | Boss gắn nhịp truyện |
| Một người chơi | 1 đến 4 người, hệ số riêng từng nhóm | C8 |

## 10. Câu hỏi mở

| # | Câu hỏi | Phương án và đề xuất | Mã |
|---|---|---|---|
| Q1 | Loài MVP nào bắt sống được, Arc Eel có không | A: cả bốn. B: ba loài nhỏ bằng Tether cấp 1, Arc Eel cần Tether nâng cấp. C: Arc Eel chỉ hạ ở chương 1. Lead chọn B | D-GDD-02 |
| Q2 | Sát thương Tether tăng theo cấp hay giữ gần phẳng | Lead chọn gần phẳng, chỉ tăng Capture Power, tầm và cấp bắt. Số từng cấp ở bảng số chương 1 | D-GDD-01 |
| Q3 | Đường cong kháng, thời gian giữ ngắm, Grace Period, góc và tầm giữ | Đã đặt số thử ở 3.3. Chỉnh sau khi có prototype giữ ngắm | TBD-12 |
| Q4 | Cargo đầy lúc bắt xong, và hai người cùng bắt một con | Đề xuất như luật 29 và ca E5 | TBD-12 |
| Q5 | Stasis: số phản ứng từng nhóm đòn | Thời gian và kháng đã có số thử ở 3.2 và 3.3. Không loài MVP nào miễn nhiễm hoàn toàn, riêng Scrapmaw miễn nhiễm | TBD-14 |
| Q6 | Scrapmaw: HP lõi, độ bền neo, cách lộ lõi, bộ đòn | Đã đặt số thử ở 2.12: mỗi xúc tu 27, lõi 72 chia bốn nấc. Lead chốt 2026-12-29: chỉ lộ lõi khi lao đầu vào vách. GDM thêm trụ lõi phòng, lộ 5 giây (GD-164). Chờ chơi thử trên bản 145 | TBD-15 |
| Q7 | Loài cỡ L và mẫu sinh thiết (BPS, CON-107): gói 22/12 không nói tới | A: giữ sinh thiết làm đường riêng cho cỡ L. B: bỏ sinh thiết, cỡ L bắt bằng Containment Gun hoặc chỉ hạ. Chưa cần chốt vì là Sau MVP | TBD-11 |
| Q8 | "Lõi" ở D-C1-09 là phần yếu trong thân Scrapmaw hay lõi năng lượng của phòng | Lead chọn phần trong thân. Lõi năng lượng của phòng còn nguyên | D-GDD-07 |
| Q9 | Truyện chương 5 cần Daskel bị bắt sống. Có cho một boss kết bằng khuất phục không | Đề xuất: vẫn một đường thắng, chỉ khác cảnh kết. Không trái D-C1-10, vì mã đó chỉ nói Scrapmaw | TBD-15 |
| Q10 | Latchjaw nấp sau L0, tầm nhìn 10 u so với camera 7 u | Quyết khi mở chương 2 | TBD-MAP-03 |
| Q11 | Truyện còn để ngỏ một nhánh kết khác cho Tempest Gulper ngoài hạ (mốc C2.2, câu hỏi 1 của [cot-truyen.md](cot-truyen.md)) | Đề xuất chỉ một cách hạ, cho đồng nhất với Scrapmaw. File này đang viết theo hướng đó | TBD-15 |
| Q12 | Trên điện thoại, Plasma Rifle ngắm lên hoặc xuống chỉ trúng tới 5,9 u trong tầm 11 u. Bù thế nào mà camera không trôi | Đã đóng. GDM chọn dấu đích ở mép màn, luật ở 2.10 và 37c. Không chọn: để tầm ngắn, hoặc khung 5,7 khi cầm Rifle | GD-160 |

## Lịch sử thay đổi

| Ngày | Thay đổi | Lý do | Ai |
|---|---|---|---|
| 2026-12-29 | Mục 2.12: ghi chú các bảng sim trận đo trước bản 148 với bình 330 và lực hãm 36, thêm bảng đo lại phần thắng lần đầu. Không đổi số đòn | Bình lên 360 (GD-179), lực hãm xuống 16 (GD-172), gd-qa và gd-world nêu | gd-combat |
| 2026-12-29 | Luật 45a: con Driftmoth đầu tiên sau khi sửa neo đứng yên tối đa 20 giây và không bỏ chạy, một lần mỗi thế giới. Số chưa sim, chưa chơi thử | Dạy bắt bằng tình huống thay cho câu chữ, GDM duyệt qua gd-ux (GD-181) | gd-combat |
| 2026-12-29 | Luật 66d: chỉ chuột vào hình Scrapmaw ở pha 2 là ngắm vào tâm thân | Lõi của hình 3D cao 2,5 u, chỉ vào lõi mà bắn trượt. GDM duyệt cho bản 146 (GD-169) | gd-combat |
| 2026-12-29 | Mục 2.12: vùng va chạm pha 2 to theo hình mới, bán kính thân 1,4 thành 2 u, vệt lao 4 u, lõi 1,6 u, quét đuôi 3,6 u. Báo cú hãm 1,0 thành 1,25 giây, cú đâm 1,1 thành 1,4. Trần luật 72a 0,2 thành 0,25 giây. Mục 2.10: khung điện thoại pha 2 là 5,4, lệch tối đa 6 u, thêm dấu lõi. Chạy lại sim | Lead chê pha 2 bé, không đáng sợ bằng pha 1 (GD-167) | gd-combat |
| 2026-12-29 | Luật 72a: mỗi lần thua Scrapmaw thì lần sau báo đòn lâu hơn 0,05 giây, tối đa 0,2. Chạy lại bảng sim, lần đánh đầu không đổi | Sim chương cho người mới 9 tới 12 lần đánh, 4 tới 7% kẹt chương. GDM đặt đích không quá 5 lần và dưới 1% kẹt (GD-164) | gd-combat |
| 2026-12-29 | Mục 2.12: húc trụ lõi phòng cũng lộ lõi, cú hãm dừng trước cả trụ, luật 68e xét theo việc húc trụ trước khi tới người. Thêm luật 69g dội ngược và ngửa lên. Lấy đà cú đâm 1,2 thành 1,1 giây để giữ độ khó. Cỡ hình pha 1 từ 3 thành 4,24 u | GDM bổ sung GD-164, Art Lead đo đầu che lõi, cỡ theo hình trong game và khối 3D | gd-combat |
| 2026-12-29 | Mục 2.12: Scrapmaw chỉ lộ lõi khi lao đầu vào vách. Viết lại luật 68e, 69, thêm 69a, 69c tới 69f. Bỏ cửa sổ B (điện lõi phòng). Cú đầu hãm trước vách 1,5 u, cú cuối đâm vách, lấy đà 1,2 giây, lộ 4,8 thành 5 giây. Chạy lại sim | Lead chơi bản 143, chê boss tự mở lõi (GD-164) | gd-combat |
| 2026-12-29 | Khung trận Scrapmaw trên điện thoại từ 4,2 thành 4,6, chạy lại bảng | GDM chọn giữa 4,2 và 5 để thấy thân Scrapmaw nhiều hơn (GD-156) | gd-combat |
| 2026-12-29 | Dấu đích: kiểm mã đạt, thêm luật cho xúc tu Scrapmaw, lúc hết đạn và loài chưa có hình | Dev 5 xong mã `51997151` và hỏi ba điểm (GD-160) | gd-combat |
| 2026-12-29 | Soát trận Scrapmaw khung 4,2 trên mã thật, đạt. Cập nhật bảng thấy thân | Dev 1 xong mã `38eb2fd4` (GD-156) | gd-combat |
| 2026-12-29 | Soát camera điện thoại trên mã thật của bản 141, đạt | Dev 1 xong mã `6b53b218` (GD-160) | gd-combat |
| 2026-12-29 | Luật 37c viết lại, thêm luật dấu đích ở mép màn cho màn chạm, đóng Q12 | GDM chọn cách bù tầm Plasma Rifle, Lead muốn bớt chi tiết thừa nên không ghi khoảng cách (GD-160) | gd-combat |
| 2026-12-29 | Camera trên điện thoại bỏ nhìn trước và bỏ trượt theo ngắm, trận Scrapmaw khung 4,2. Thêm bảng tầm bắn thật và đề xuất dấu đích ở mép màn cho Rifle | Lead chóng mặt ở bản 140 (GD-160) | gd-combat |
| 2026-12-29 | Camera trên điện thoại: soát lại ở size 3,6, trận Scrapmaw từ 5 xuống 3,6 kèm ba thay đổi cách đặt camera. Không đổi số đòn | Lead muốn nhân vật to hơn, GDM giao (GD-156) | gd-combat |
| 2026-12-29 | Mục Camera gần trên điện thoại: mũi tên luật 54 đã có và báo đủ, trần trượt giữ 3,5 u | Kiểm lại mã `3ccbd66f` của Dev 5 (GD-156) | gd-combat |
| 2026-12-29 | Thêm mục Camera gần trên điện thoại ở 2.10. Không đổi số đòn | GDM giao soát camera size 5 và 4,2 (GD-156) | gd-combat |
| 2026-12-29 | Độ bền xúc tu 21 thành 27 | GDM chốt sau ba trận đo thật của Dev 3, trận ngắn hơn đích (GD-148) | gd-combat |
| 2026-12-29 | Luật 66c: hai cáp chập ở Khoang máy tắt khi đánh Scrapmaw. Chạy lại bảng sim, số trận giữ nguyên | GDM duyệt, cáp lấy 12 đến 48 Oxy mỗi trận của bot (GD-148) | gd-combat |
| 2026-12-29 | Mục 2.12: bộ đòn mới của Scrapmaw (Đâm càng, Quật xúc tu, Quét đuôi, lao băng phòng hai cú), đánh theo lượt, nhịp đổi theo số neo, luật 68b đến 68e. Lõi rạn bốn nấc, lõi 75 thành 72, xúc tu 24 thành 21, cân theo mức Oxy đo trong game. Camera trận cỡ 6. Sửa luật 69: cửa sổ A mở sau cú lao cuối, 4,8 giây, nấp sau trụ thì không mở, cửa sổ B nạp 12 giây. Luật 66a, 66b chép cách trúng đạn đã có trong mã (GD-147). Bỏ gọi Sting Krill. Sim theo không gian thay bảng sim cũ | Lead chơi bản 130 chê boss tầm gần, tù, không đe dọa (GD-148) | gd-combat |
| 2026-12-25 | Luật 49b, 49c: sinh vật vòng qua vật cản, lao trúng vật cản thì choáng thêm 0,6 giây. Đàn đông hơn: Driftmoth 6 đến 10, Skitter Ray 2 đến 3, Sting Krill 6 đến 9 (3.4) | Lead chơi thử thấy Arc Eel kẹt vào đá và quái quá ít (GD-125) | GDM giao, Dev 5 |
| 2026-12-25 | GD-116: Plasma Rifle thành súng bắn tỉa (2.7 luật 37b đến 37d, bảng số phát), sát thương 8 thành 16, nhịp 0,4 thành 1,5 giây, 24 thành 12 đạn ở cấp 1. Stasis Gun bắn kim (2.7, mục 7). Chép lại số sim Scrapmaw (2.12) | Lead chốt dáng bảy vũ khí 25/12, brief `dot35-so-vu-khi-moi.md` | gd-combat |
| 2026-12-25 | Luật 69b: Scrapmaw pha 2 đuổi vòng quanh trụ lõi phòng | GDM giao, GD-118 | gd-combat |
| 2026-12-24 | Chốt màu báo đòn theo loại đòn: hẹp vàng, vùng đỏ. Ghi cỡ Scrapmaw hai pha, càng vung ở đòn quét, màu vòng tê liệt và luồng bắt (2.12, bảng phản hồi) | GDM trả lời Art Lead khi duyệt concept 24/12 | GDM |
| 2026-12-24 | Luật 66: xúc tu đang căng không chặn người và luồng Tether | Khe giữa vòng quét và vách chỉ 2 u, chặn thì người chơi kẹt ở nửa tây phòng | GDM |
| 2026-12-23 | Mục 2.12, bảng đòn Scrapmaw: nhịp lao 5 thành 6 giây, nhịp phóng điện 10 thành 18 giây, báo trước quét xúc tu 0,8 thành 1,3 giây. Cột Hồi chiêu đổi tên thành Nhịp | GD-097. Bảng đòn lệch với luật 69 và số sim, báo trước cũ dưới mức tối thiểu của luật 10. GDM duyệt dùng thử | gd-combat |
| 2026-12-23 | Đợt 14, viết lại toàn bộ theo gói bàn giao 22/12. Bắt sống chuyển từ lưới, choáng, mê sang Plasma Tether, Grace Period, 4 cấp mẫu. Thêm Stasis Gun, Plasma Rifle. Bỏ vé tấn công, Kết nhanh, sinh thiết là luật hiện hành (giữ REFERENCE), cách kết xua boss, số sim cũ. Scrapmaw còn một đường thắng: 3 neo rồi lõi, không thanh HP. Boss và loài Sau MVP giữ ý tưởng, nhãn REFERENCE | GD-SRC-01, D-EXP-15 đến 37, D-C1-06 đến 16, D-MAP-01 | gd-combat |
| 2026-11-20 | Tạo bản đủ đầu tiên | GD-024 | gd-combat |
| 2026-11-20 | Mục 7 hàng "Bắt được" thành MVP khớp luật 19 đến 21. Mục 5 câu khóa choáng ghi kết quả S3 đã đo thay cho "chưa đo" | Soát khi viết GDD con bản đọc GD-036 | gd-combat |
| 2026-11-20 | Mục 2.8 và luật 42 khớp `map.md` đã chốt: C3.8 về Ember qua beacon hoặc cửa khí, C5.1 từ cửa N4 tới cửa The Hearth, kén không theo beacon khi hộ tống, lưu ở beacon gần nhất giữa các chuyến | Tin gd-world, QA map L2 L3 | gd-combat |
| 2026-11-20 | QA GD-033: luật 34 lưới trói tự tan sau 2 giây, người kéo vật Nặng chờ hoặc thả vật, thêm E20. Luật 40 ghi BNG-102 và gỡ kén 2 giây. BS-5 pha 3 bỏ "đánh lõi", ghi rõ sàn vỡ không gây thua. Sửa sót "dấu thu hoạch" | Phiếu `qa/GD-033-combat-driftlife.md` | gd-combat |
| 2026-11-20 | Đợt 6, tên của gd-story: X là Daskel (độc tài Sennar), Y là Sevra Ilvane. Toán bắt cóc do Maro chỉ huy ở C3.8. Mục 2.8 đổi thành kéo kén của Sevra (vật kéo lớp Nặng, không bị nhắm). BS-5 ở Command Deck, kết là khuất phục và bắt giữ, bỏ đồ rơi bản đồ sao và bản khảo sát | Tin gd-story GD-033 | gd-combat |
| 2026-11-20 | Đợt 6 phản diện mới (phần không cần tên): Dấu săn bắt theo B6 mới, The Wardens là quân của X, toán bắt cóc Y chương 3 (luật 44), Y trong combat khi hộ tống (luật 40 đến 43) | Brief đợt 6, khung sửa lần 6, log 84 đến 92 | gd-combat |
| 2026-11-20 | Đợt 4: K9 sửa lần 5 (sinh thiết ngoài K9, log 66), K27 cho Lồng mẫu khi Ngạt, C10 cho rớt mạng, K23 lưu trạng thái boss | Brief đợt 4, khung sửa lần 5 | gd-combat |
| 2026-11-20 | BS-1 húc pha 2 từ 12 xuống 10 Oxy để người tệ một mình đạt Oxy P50 dưới 330 | Tin gd-tech, sim S5 tách nguồn Oxy | gd-combat |
| 2026-11-20 | 6b Vành đai ngoài theo k(N) mới (0,30). Luật 36: Driftlife do boss sinh ra không rời phòng, lối sau phòng đóng tới khi boss kết thúc | Tin gd-world, QA map lỗi 8 | gd-combat |
| 2026-11-20 | BS-1 giảm phun Krill (2 con, hồi chiêu 20, tối đa 3 sống). Mục tiêu S5 tách người trung bình và người tệ. Chép lại 3.8, S4 | Tin gd-tech: người tệ một mình vượt Oxy | gd-combat |
| 2026-11-20 | Mirror Mantis ngưỡng mê 280, ghi tốc độ quay mặt gương. BS-1 pha 2 thân nhận sát thương mọi lúc. Chép lại 3.8, S4 từ sim mới | Tin gd-tech: sim đọc 3.4b, S5 quá nặng | gd-combat |
| 2026-11-20 | Thêm Lao từ bậc 2, bậc 3 | Tin gd-items, QA lỗi 8 (UPG-HAR không có hiệu ứng) | gd-combat |
| 2026-11-20 | QA vòng 2: bảng 3.2 bắt tay 1,5 s, luật 24 ghi trừ vật tiêu hao, S2 đồng bộ "Hai thước đo", 6b gom bảng hệ số và thêm hàng cỡ S vào kết quả S4, E9 theo luật 36, báo trước đòn vùng trên 3 u là 1,3 s, tiêu chí 10, bảng 3.8 và S4 chép bằng script | Phiếu GD-031 vòng 2 | gd-combat |
| 2026-11-20 | Sau sim S2, S5: ngưỡng mê Mirror Mantis 210. BS-1 Sinh lực 600, đòn nhẹ hơn, mục tiêu 1 đến 2 phút, Xua đi cần 2 lần cắt và Sinh lực dưới 50%. 3.8 lấy bảng sim mới có cột đường bắt | Tin gd-tech | gd-combat |
| 2026-11-20 | Luật 8 thêm chỉ báo mép màn cho đòn từ ngoài màn | Tin gd-ux | gd-combat |
| 2026-11-20 | Driftlife sổng nuốt và giữ hàng, không làm mất hàng | Tin gd-quan, luật 46 `tram-va-cang.md` | gd-combat |
| 2026-11-20 | Luật 36 trỏ tới beacon cố định ngoài mỗi phòng boss | Tin gd-world, `map.md` 2.5.7 | gd-combat |
| 2026-11-20 | QA vòng 1 (GD-031): tách thước đo K9 và ròng mỗi phút, bỏ "kéo chậm", bắt tay 1,5 s, Arc Eel MVP chỉ hạ, 3.4b đòn và di chuyển, boss miễn dụng cụ và hệ số co-op, BS-1 viết lại, cửa phòng boss không khóa, Mẫu boss theo `vat-pham.md`, DR viết lại, E18, E19, tiêu chí 9 | Phiếu `qa/GD-031-combat-driftlife.md` | gd-combat |
| 2026-11-20 | Cập nhật số S3, S4 theo sim tự đọc k(N) từ `map.md` | Tin gd-tech | gd-combat |
| 2026-11-20 | Ghi kết quả S4 có cột bắt dồn, nhận không đổi số | Tin gd-tech | gd-combat |
| 2026-11-20 | Cập nhật bảng 6b theo k(N) mới của gd-world (Vành đai ngoài 0,27, Vành đai trong 0,25, Vùng trung tâm 0,38) | Tin gd-world | gd-combat |
| 2026-11-20 | Hệ số Sinh lực và ngưỡng Driftlife theo số người đổi thành N chia k(N) của từng dải | k(N) của gd-world đổi theo dải | gd-combat |
| 2026-11-20 | 3.8 lấy số từ sim chính thức của gd-tech (có Chạy trốn, giá mẫu mới). Arc Eel ròng 1,57 đạt. Nhận Mantis 1,82 và loài Chạy trốn cao | Tin gd-tech | gd-combat |
| 2026-11-20 | Súng gây mê 60 điểm mỗi 3 s, ngưỡng mê Arc Eel 90, Mirror Mantis 150. Viết lại 3.8 theo sim có bay tới và vật tiêu hao | Tin gd-tech: hai loài bắt bằng mê ròng âm | gd-combat |
| 2026-11-20 | Báo trước tối thiểu theo prototype bay: đòn hẹp 0,7 s, đòn vùng 1,0 s. Nâng các đòn 0,5 và 0,6 s lên 0,7 s, phóng điện Arc Eel 1,0 s | Tin gd-tech GD-030 | gd-combat |
| 2026-11-20 | Luật 25: ghim Lồng mẫu chỉ giữ 1 con | Tin gd-economy, lỗ hổng K2 | gd-combat |
| 2026-11-20 | Sửa S2 theo sim của gd-tech: ngưỡng choáng và mê cỡ M lên khoảng 1,5 lần Sinh lực, Dùi xung 20 điểm, Súng gây mê 40 điểm mỗi 2 s. Viết lại 3.8 theo số sim | Sim GD-030: bắt áp đảo hạ 5 tới 8 lần mỗi phút | gd-combat |
| 2026-11-20 | Kết nhanh tách khỏi Tương tác, thêm E17 | Tin gd-ux: trùng phím với bắt tay cỡ S | gd-combat |
| 2026-11-20 | Luật 10 và E9: người Ngạt hoặc Được cứu không bị nhắm, không nhận sát thương. Bỏ số ô dụng cụ khỏi 3.3, trỏ về `nguoi-choi.md` | Lệch số 6 của gd-character | gd-combat |
| 2026-11-20 | Thêm Súng lưới bậc 2 (UPG-NET-2) theo `vat-pham.md` | Tin gd-items | gd-combat |
| 2026-11-20 | Hệ số co-op chốt với gd-world: Sinh lực và ngưỡng Driftlife +22% mỗi người, k(N) 0,47 của gd-world, thêm dòng kiểm gánh mỗi người | Tin gd-world, hai hệ số nhân chồng | gd-combat |
| 2026-11-20 | Đợt 1b: Súng lưới cỡ S và Lồng mẫu thành MVP từ chương 1 (log 49). Sinh lực Driftlife co-op +40% mỗi người theo mục tiêu mới (log 50). Thêm 3.8 thời gian bắt so với hạ, đổi đề sim S2, S4 | Brief đợt 1b, khung sửa lần 2 | gd-combat |
| 2026-11-20 | Thay mọi chỗ chờ gd-items bằng ID chốt trong `vat-pham.md` (BPS, SMP-192, 291, 292, RES-301, 305, 401, STY-501, CON-106, 107, TOL-501) | Tin gd-items | gd-combat |
| 2026-11-20 | Nơi đặt boss theo `map.md` 2.10 (gd-world chốt): BS-2 về Station Lantern, BS-4 ở Lõi máy, thêm hệ số số Driftlife theo N | Tin gd-world | gd-combat |
| 2026-11-20 | Thêm bảng điểm sinh và rơi, đổi tên dụng cụ theo ID gd-items, mẫu sống đi trong Lồng mẫu kéo theo thay vì vào túi, đặt boss chương 2 và 3 vào SS-3 và SS-4 | Tin của gd-world, gd-items, gd-story | gd-combat |
| 2026-11-20 | BS-5 rơi bản đồ sao thật | Khung đổi: Solace là mồi, chương 5 lấy bản đồ sao ở Warden Rig (DECISIONS 2026-11-20) | gd-combat |
| 2026-11-23 | Sửa câu văn theo đánh giá humanizer (production/reports/2026-11-23-humanizer-gdd.md): bỏ lịch sử trong thân luật, phủ định thừa, câu chốt lặp. Không đổi luật, số, ID | Đánh giá humanizer GDD | gd-combat |
| 2026-11-23 | BS-1 luật cắt Dây nối khi Sinh lực còn từ 50%: đoạn hai khóa, đoạn đã cắt giữ tới hết trận, boss không đổi hành vi. Thêm E21, tự quyết 23, dòng hình và âm ở mục 7 | Log GDM 116, QA GD-061 nhóm C | gd-combat |
| 2026-11-23 | GD-073 góc nhìn top-down 45 độ: thêm mục 2.9 (mặt phẳng chơi, hitbox, ngắm, vùng trúng và vệt hướng, hướng sprite, che khuất), mặt bằng phòng BS-1 ở 3.7, mục 7 hình Báo trước và Art, bảng sự cố đổi "mặt cắt" thành "mặt bằng", mục 9 lý do ngắm 360 độ. Không đổi luật, số, ID | Lead chốt Art 2026-11-23, brief đợt 10 | gd-combat |
| 2026-11-23 | Theo rà chéo Sheet nhóm B (qa/2026-11-23-ra-cheo-B.md): WD-04 và BS-3 rơi Linh kiện Warden (đúng tên trong ITEM LIST), bỏ chữ hiếm. Không đổi luật | Đánh giá humanizer GDD | gd-combat |
| 2026-11-23 | Mục 9: dòng cỡ L so Hush Dart bắt được thú lớn (B9), thêm dòng boss (B4, B11 lệch nhau), dòng Súng lưới ghi chưa đọc lại được thảo luận Steam. Không đổi luật | Lead giao sửa 8 chỗ lệch mục 9 (production/reports/2026-11-23-teardown-dot12.md) | gd-research |
| 2026-12-20 | Đợt 11 camera isometric và lớp sâu (Lead chốt): Hiện hành và mục 2.9 đổi sang camera Rotation (45, 45, 0) và trục màn hình +X lên phải, +Z lên trái. Thêm hàng Lớp sâu (Driftlife lớp 2 tới 4 chỉ là cảnh, lớp 0 không chặn gì), hitbox theo vị trí XZ lớp 1, kiểm lại luật 40b ky-thuat (sprite cao h che 1,41h u, như cũ), hướng sprite theo hướng chiếu lên màn, vùng báo trước vẽ đè lên lớp 0, dấu nguồn đòn khi kẻ địch bị lớp 0 che, chỉ báo mép theo vị trí chiếu. Mặt bằng BS-1 thêm cách đọc trục. Mục 7 Art, mục 9 đổi chữ góc nhìn. Thêm Q6. Không đổi luật, số, ID | DECISIONS 2026-12-20, brief đợt 11 | gd-combat |
| 2026-12-20 | Đợt 11b sửa QA và môi trường đa dạng: dấu nguồn đòn đổi nhãn [GIẢ ĐỊNH] thành (G) theo log 123 (QA L4). Mục 2.9 tách hàng Sinh vật cảnh (không đánh, không bắt, không chặn đạn, không Báo trước, không xanh ngọc) và hàng cách phân biệt với Driftlife lớp 1. Mục 7 Art đổi câu Driftlife cảnh theo 2c. Không đổi luật, số, ID | Lead 2026-12-20 (xem ảnh v5), brief đợt 11b | gd-combat |

### Số BS-1 trước sim S5 (chuyển từ mục 3, 2026-11-23)

Kết quả S5 lần đầu cho BS-1 (sim của gd-tech) và các thay đổi sau đó, chờ gd-tech chạy lại S5:

| Chỉ số | Bản cũ | Kết quả sim bản cũ | Hiện hành |
|---|---|---|---|
| Sinh lực | 400 | Hạ một người trung bình 0,9 phút (P50), quá ngắn | 600 |
| Đòn quét, húc, phóng điện (Oxy) | 12, 16, 12 | Oxy P90 người tệ đánh một mình 385, vượt bình chương 1 (330) | 8, 10, 8 |
| Thời lượng mục tiêu | 2 đến 4 phút | Không vừa bình Oxy chương 1 cộng đường đi | 1 đến 2 phút |
| Xua đi | 1 lần cắt | 0,4 phút, là đường tắt | 2 lần cắt Dây nối, lần hai khi Sinh lực dưới 50% |
| Thân ở pha 2 | Chỉ nhận sát thương khi Choáng (lần sim thứ hai đọc như vậy) | Hạ một người trung bình 3,3 phút P50, Oxy P90 710. Người tệ 7,9 phút | Nhận sát thương mọi lúc. Chỉ pha 1 cần Choáng |
| Phun Krill ở pha 1 | 3 con mỗi lần, hồi chiêu 15, tối đa 6 sống | Pha 2 bắn được mọi lúc: thời lượng đạt (người trung bình một mình 1,3 phút P50, Oxy P90 229). Người tệ một mình vẫn tốn Oxy P90 456, phần lớn do quét và Krill | 2 con mỗi lần, hồi chiêu 20, tối đa 3 sống |
| Húc ở pha 2 | 12 Oxy | Sau khi giảm Krill: người tệ một mình Oxy P50 344, vẫn trên 330. Tách nguồn: Krill 97, húc 92, phóng điện 33, quét 20. Thử húc 10 ra 329 | 10 Oxy. Thời lượng người trung bình một mình 1,2 phút, Oxy P90 210. Xua đi một mình xong trong 10 phút: người tệ 80%, trung bình 90%, phần còn lại vẫn hạ được |
| 2026-12-23 | GD-087: điền số thử chương 1 theo `config/chuong-1/`, chạy sim. Nhãn PROPOSED | Lead duyệt 11 đề xuất đợt 14 | GDM |
| 2026-12-24 | Driftlife chết còn nguyên thân, thay con vật vỡ ra. Chỉ đổi hình và âm, luật bắt giữ nguyên | Hình chốt của nhánh Art, DECISIONS 2026-12-24 | GDM |
| 2026-12-24 | Đợt 26: tốc độ và gia tốc bốn loài MVP, chậm khi trúng đòn, yếu máu, bị kéo, bơi thành đàn, màu vùng đòn (3.4). Số PROTOTYPE | Lead chơi bản web rồi bảo làm tiếp | gd-tech |
