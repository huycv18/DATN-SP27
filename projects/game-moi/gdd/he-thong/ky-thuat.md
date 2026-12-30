# GDD hệ thống: Kỹ thuật (co-op, lưu, sinh map, camera, Event Tracking)

Project: game-moi | Vai giữ: gd-tech | Cập nhật 2026-12-23, đợt 14 | Nguồn luật: [khung](../00-khung-game.md) K1 đến K36, C1 đến C10

## Tóm tắt

File này nói với 4 Dev cách làm cho luật chơi chạy đúng trên máy: co-op ai nắm quyền trạng thái nào, lưu lúc nào, map sinh ra sao từ seed, camera isometric dựng thế nào, và playtest ghi lại những sự kiện gì.

Ba ý chính:
- Máy của host là nguồn sự thật. Mọi thứ đổi kho, Tally, loot hay kết quả chuyến là một giao dịch, làm trọn hoặc không làm gì, và chỉ tính một lần.
- Cùng seed, cùng phiên bản config thì mọi máy dựng ra cùng một map.
- Số cân bằng nằm ở Master Config, xem [master-config.md](master-config.md). File này chỉ giữ số của mạng, camera và công cụ.

## Hiện hành

| Mục | Giá trị | Nhãn | Nguồn |
|---|---|---|---|
| Mô hình mạng | Host nắm quyền, listen server, không có máy chủ riêng | PROPOSED | C2 |
| Số người | 1 đến 4, MVP có co-op 2 người | LOCKED | C1 |
| Đổi tài sản chung | Host trừ đúng một lần, không biểu quyết | LOCKED | D-EXP-64 |
| Kết toán chuyến | Mỗi người đúng một lần, kho nhận khi cả nhóm kết thúc | LOCKED | D-EXP-56, D-ST-01 |
| Mất kết nối giữa chuyến | Giữ chỗ 15 giây, quá hạn tính là thất bại | LOCKED | P-GDM-07, C10 |
| Tự lưu | Sau chuyến, sau Giờ giao thương, lúc ngủ | REFERENCE | K23 |
| Sinh map | Host chọn seed, thử tối đa 20 lần rồi dùng map dựng tay | PROPOSED, theo bản web | I-CFG-03, bảng MapLayout |
| Camera | Isometric Rotation (45, 45, 0), orthographic, một camera cho cả game | LOCKED | Lead 2026-12-20, `DECISIONS.md` |
| Thư viện mạng | Dev chọn, bảng so sánh ở mục 6.3 | TBD | mục 10 |
| Sim cân bằng | Có sim chương 1 một người, `sim/chuong-1.mjs`, đọc `config/chuong-1/`. Sim cũ đã vào `tools/luu-tru/` | PROPOSED | GD-087, TBD-32 |

## 1. Mục đích với người chơi

- Đồng đội bay mượt, nhặt đồ phản hồi ngay trên máy mình.
- Không mất đồ hay nhân đôi đồ vì hai người bấm cùng lúc hoặc vì mạng gửi lại.
- Rớt mạng 15 giây rồi vào lại thì chơi tiếp được. Rút mạng không phải là cách để giữ đồ.
- Vào giữa buổi chơi thì biết mình đang chờ gì, không phải đoán.

## 2. Luật

### 2.1 Dữ liệu vào game `MVP`

1. Mọi số cân bằng và ID vào Unity bằng bản JSON đã publish từ Master Config. Bảng, trường, thứ tự ghi đè, kiểm lỗi và phiên bản nằm ở [master-config.md](master-config.md). File này không định nghĩa bảng thứ hai (LOCKED GD-CONFIG-01).
2. Dữ liệu người chơi (kho, Tally, tiến trình) là bản lưu, không phải config. Xem mục 2.3b.
3. Code không viết thẳng số cân bằng. Chưa có bộ nhập thì đặt số vào một asset dữ liệu (PROPOSED).

### 2.2 Ai nắm quyền trạng thái nào `MVP`

9. **Mô hình:** host là máy của người tạo thế giới (C2). Máy khách gửi yêu cầu, host kiểm và trả kết quả. PROPOSED.
10. **Phân quyền:**

| Hệ thống | Trạng thái | Ai nắm | Cách gửi | Luật gốc |
|---|---|---|---|---|
| Di chuyển | Vị trí, vận tốc, hướng ngắm, Dash | Máy của người đó, host kiểm tốc độ | Theo nhịp ở mục 3, máy khác nội suy | [nguoi-choi.md](nguoi-choi.md) 2.1 |
| Oxy | Lượng Oxy từng người, hao nền, trúng đòn, bình, cache | Host. Máy khách hiện dự đoán | Khi đổi và định kỳ | K1, D-EXP-03 |
| Oxy | Số lần dùng cache, tổng đã hồi bằng bình trong chuyến | Host | Sự kiện | K26 |
| Ngạt | Đồng hồ ngạt, lượng Oxy đang chia, thoát ngạt, chết | Host | Sự kiện và định kỳ | D-EXP-60, C6 |
| Thoát chuyến | Đang giữ Recall Beacon, đã thoát, lối đã dùng | Host | Sự kiện | D-EXP-58, D-EXP-59 |
| Cargo | Món và kg của từng người | Host | Giao dịch | K3 |
| Đồ dưới đất | Vị trí, còn hay đã nhặt | Host | Sự kiện | D-EXP-41 |
| Khai thác | Độ bền node, đã vỡ, đã sinh loot | Host cộng damage của mọi người | Sự kiện | D-EXP-11, D-EXP-14 |
| Salvage Container | Đã mở, kết quả roll | Host, roll một lần | Sự kiện | D-EXP-10 |
| Driftlife | HP, trạng thái, vị trí, mục tiêu | Host | Định kỳ, nội suy | [combat-driftlife.md](combat-driftlife.md) |
| Bắt | Ai đang giữ Tether vào con nào, tiến độ, khoảng cứu vãn | Host. Máy bắn vẽ tia ngay | Hướng ngắm định kỳ, kết quả là sự kiện | I-CFG-04, I-CFG-05 |
| Stasis | Thời gian còn lại, làm mới khi trúng lại | Host | Sự kiện | I-CFG-06 |
| Đạn | Đạn của từng trang bị trong chuyến | Host | Sự kiện | D-EXP-21 |
| Boss | Phase, bộ phận, HP nội bộ, reset | Host | Sự kiện | D-EXP-31 |
| Vật kéo | Buồng ngủ đông và vật nhiệm vụ | Host, nhận lực kéo từ từng người | Định kỳ | D-EXP-62 |
| Map | Seed, khe đã dùng, POI đã phát hiện | Host | Seed gửi một lần, sau đó gửi phần đổi | I-CFG-03, D-EXP-49 |
| Hazard | Pha chu kỳ | Tính từ seed và giờ host | Không gửi | D-EXP-52 |
| Ngày | Pha hiện tại, ai Ready, pha đã dùng | Host | Sự kiện | K22, D-EXP-65 |
| Kho, Tally | Số lượng, ví chung | Host | Giao dịch | D-EXP-64, D-ST-01 |
| Xưởng, sửa khoang, Shop | Chế, nâng cấp, sửa, stock trong ngày | Host | Giao dịch | D-ST-03, D-ST-06, D-ST-07 |
| Trang bị cá nhân | Món sở hữu, cấp, Loadout | Host lưu theo người, chủ được chọn | Giao dịch | D-EXP-43 |
| Giờ giao thương | Menu, hàng đợi Fabricator, đơn, dock, dịch vụ, đồng hồ | Host | Sự kiện, đồng hồ theo giờ host | mục 2.5 |
| Truyện | Mốc, manh mối, người sống sót | Host | Sự kiện | [cot-truyen.md](cot-truyen.md) |
| Ping, menu, cài đặt | | Từng máy | Ping gửi, còn lại không | C7 |

11. **Giao dịch.** Mọi thao tác đổi tài sản đi qua cùng một đường:
   - Bắt đầu: máy khách gửi yêu cầu kèm một mã giao dịch riêng. Máy khách được hiện kết quả dự đoán.
   - Host kiểm đủ điều kiện trên đúng một ảnh chụp của kho, rồi trừ và cộng trong cùng một bước. Thiếu một thứ thì không trừ gì.
   - Kết thúc: host trả kết quả. Bị từ chối thì máy khách lùi lại và hiện lý do.
   - Mạng gửi lại cùng mã thì host trả kết quả cũ, không làm lần hai (PROPOSED, V-041, sổ TransactionLedger).

Các thao tác dùng đường này: nhặt, thả, trao đồ, chế, Craft Missing, nâng cấp, sửa khoang, mua ở Shop, nạp nguyên liệu vào Fabricator, giao hàng, hoàn thành dịch vụ, kết toán chuyến.

Ví dụ: "Tôi và bạn cùng bấm nâng cấp bằng lô thép cuối cùng. Bấm của bạn tôi tới host trước nên bạn được nâng. Máy tôi hiện Không đủ vật liệu, thép không bị trừ hai lần."

### 2.2b Co-op trong Expedition `MVP`

| Tình huống | Host làm gì | Nhãn, nguồn |
|---|---|---|
| Xuất phát | Chờ mọi người online Ready. Host được mời người không phản hồi ra khỏi phiên, số người tính lại, người đó vào lại được bằng lời mời mới (LOCKED D-GDD-06). Khóa số người, phiên bản config và seed cho cả chuyến | LOCKED D-EXP-65 |
| Chia Oxy | Mỗi nhịp trừ người cho và cộng người nhận cùng một lượng. Đồng hồ ngạt chỉ dừng ở nhịp có lượng chuyển lớn hơn 0 | LOCKED D-EXP-60. Lượng chia TBD-05 |
| Hai người cùng chia cho một người | Cộng cả hai lượng, không vượt dung lượng người nhận. Ai có lượng chuyển thật thì mới bị trừ | PROPOSED, TBD-05 |
| Nhiều người cùng khai thác một node | Cộng damage của mọi dụng cụ hợp lệ. Nhát làm vỡ sinh loot đúng một lần, không nhân theo số người | LOCKED D-EXP-14 |
| Hai người cùng nhặt một món | Yêu cầu tới trước được nhận. Người sau thấy món biến mất và tay trống | PROPOSED |
| Hai người cùng bắn Tether vào một con | Damage của cả hai đều tính. Ai được mẫu khi bắt xong là TBD-12 | TBD |
| Đang bắt thì HP về 0 | Tính chết trước, thành mẫu chết | LOCKED D-EXP-16 |
| Một người thoát | Khóa Cargo của người đó, dừng hao Oxy, chuyển sang xem. Chưa cộng vào kho | LOCKED D-EXP-59 |
| Người cuối cùng thoát hoặc chết | Kết toán từng người một lần, rồi cộng vào kho và mở trạm | LOCKED D-EXP-56, V-008 |

```mermaid
flowchart TD
  A[Mọi người Ready] --> B[Host khóa seed, config, số người]
  B --> C[Chuyến chạy]
  C --> D{Từng người}
  D -->|Corridor hoặc Beacon| E[Đã thoát: khóa Cargo]
  D -->|Oxy 0, không cứu kịp| F[Thất bại: chọn giữ 1 đơn vị]
  E --> G[Xem đồng đội còn ngoài]
  F --> G
  G --> H{Còn ai ở ngoài}
  H -->|Còn| G
  H -->|Hết| I[Kết toán mỗi người một lần]
  I --> J[Kho nhận loot, lưu, mở trạm]
```

**Xem đồng đội.** Người đã thoát hoặc đã chết nhận hình theo camera của một đồng đội còn sống, đổi người xem được khi còn từ 2 người (đổi người là PROPOSED). Họ không gửi input nào ngoài ping và đổi người xem. Ping khi đang xem: đề xuất tắt cho người chết theo D-EXP-57, cho phép với người đã thoát (PROPOSED).

### 2.3 Vào phiên, rời phiên, mất kết nối `MVP`

12. **Slot.** Host cấp mã slot 1 đến 4 khi vào lần đầu và lưu vào thế giới. Vào lại thì nhận ra bằng ID người chơi của nền tảng, không có tài khoản riêng của game. Người mới lấy nhân vật trống đầu tiên theo thứ tự Việt, Niamh, Jonas, Mei. Số slot, màu và ký hiệu của từng nhân vật giữ nguyên, nên MVP dùng Slot 1 và Slot 4. Hết slot thì từ chối với lời "Phòng đầy". Mã hash của config lệch với host thì từ chối trước khi cấp slot. REFERENCE.
13. **Vào giữa chừng.** Đang ở trạm thì vào ngay. Đang có Expedition thì ở màn chờ và xem được, vào trạm khi chuyến kết thúc (REFERENCE C2, TBD-06). Đang Giờ giao thương thì vào phụ được ngay, số tàu của phiên không đổi (PROPOSED).
14. **Số người dùng cho hệ số.** Lấy một lần lúc thứ đó được sinh, không đổi tới khi hết (LOCKED D-EXP-51, D-EXP-61 về hệ số riêng, thời điểm lấy là PROPOSED).

| Ngữ cảnh | Lấy số người lúc |
|---|---|
| Mật độ tài nguyên, Driftlife | Xuất phát |
| HP, Capture Resistance, boss | Con đó hoặc trận đó được sinh. Boss reset thì lấy lại |
| Số tàu trong phiên | Mở Giờ giao thương |

Giá và tốc độ Fabricator không đổi theo số người (LOCKED D-ECO-03, D-TRADE-23).

15. **Chủ động rời giữa chuyến:** tính là thất bại như K2, giữ 1 đơn vị (LOCKED P-GDM-07). Vắng người chọn thì host tự chọn món theo quy tắc còn mở ở TBD-06. Rời khi ở trạm thì không mất gì.
16. **Mất kết nối giữa chuyến** (LOCKED P-GDM-07, TBD-06):
   - Bắt đầu khi host không nhận gói nào trong thời gian phát hiện ở mục 3.
   - Trong 15 giây: nhân vật đứng yên, không nhận sát thương, Oxy đóng băng. Đang Ngạt thì đồng hồ ngạt cũng đóng băng.
   - Vào lại kịp: nhận lại nhân vật và đồ đang mang.
   - Quá hạn: tính là thất bại như luật 15.
   - Mỗi người được giữ chỗ tối đa 1 lần mỗi chuyến. Lần thứ hai tính thất bại ngay, để rút mạng không thành cách dừng đồng hồ ngạt.
   - Người rớt là người cuối còn ở ngoài thì cả nhóm chờ hết 15 giây đó.
17. **Host thoát hoặc mất kết nối:** phiên kết thúc với mọi người. Thế giới về điểm lưu gần nhất, đồ của chuyến dở mất, pha của chuyến dở vẫn tính đã dùng (REFERENCE K23, LOCKED C10). Không chuyển host sang máy khác (PROPOSED, mục 10).

Ví dụ: "Mạng tôi chập. Trên máy bạn, tôi đứng im có biểu tượng chờ. Tôi vào lại sau 9 giây, vẫn đủ đồ. Lát sau rớt lần nữa, lần này tôi về trạm với đúng một món."

### 2.3b Lưu `MVP`

18. **Khi nào lưu:** sau mỗi chuyến khi cả nhóm đã kết thúc, sau Giờ giao thương, và lúc ngủ. Không có lưu tay (REFERENCE K23).
18b. **Seed của chuyến** tính từ seed thế giới, ngày và pha. Cùng thế giới, cùng ngày, cùng pha thì ra cùng map (PROTOTYPE, trường SeedStrategy).
18c. **Đánh dấu pha đã dùng ngay lúc xuất phát.** Khi các máy đã dựng xong map và khớp nhau (luật 48), host ghi nhanh pha đó là đã dùng rồi mới cho chuyến bắt đầu. Thoát game giữa chuyến rồi mở lại thì mất đồ của chuyến dở và đi tiếp từ pha sau, không đi lại được pha đó để dò map (REFERENCE K23, cách ghi là PROPOSED). Chuyến thất bại cũng dùng mất pha (LOCKED R02-DAY, K22).
19. **File lưu** nằm trên máy host, mỗi thế giới một file. Máy khách chỉ giữ cài đặt, phím và tiến độ hướng dẫn của mình (PROPOSED).
20. **Ghi an toàn:** ghi file tạm rồi đổi tên đè lên file chính, giữ một bản `.bak` của lần trước. File chính hỏng thì mở `.bak` và báo người chơi. Ghi lỗi 3 lần liền thì báo rõ sẽ lùi về điểm nào. Ghi nhanh ở luật 18c lỗi 3 lần thì không cho xuất phát (PROPOSED).
21. **Phiên bản:** file lưu ghi SaveVersion và ConfigVersion. Bản build mới chuyển đổi có ghi log, không chuyển được thì giữ nguyên file và báo, không xóa im lặng (TBD-02).
22. **Lưu những gì** (hợp đồng khái niệm từ đặc tả Master Config mục 3, tên trường Dev chốt ở TBD-02):

| Nhóm | Giữ |
|---|---|
| WorldSave | Mã thế giới, seed, chương, ngày, pha, pha đã dùng, Tally, RP hiện tại, Highest Rank, cờ truyện, SaveVersion, ConfigVersion |
| PlayerSave | Theo slot: tên, ngoại hình, vũ khí và dụng cụ sở hữu, cấp, Loadout, Oxy đang có (thiếu trường thì coi là đầy, T39h) |
| WorldUpgradeState | Cấp chung của Suit, Oxy, Thruster, Cargo |
| WarehouseStack | Loại và số lượng của vật phẩm gộp được |
| SpecimenInstance | Từng mẫu sống: loài, sao, khối lượng tính bằng gram, đang ở đâu |
| StationState | Trạng thái khoang, người sống sót đã cứu, stock Shop trong ngày, giai đoạn động cơ |
| Bản đồ | Landmark đã biết, cửa và đường tắt đã mở ở map nhánh, boss đã hạ |

ExpeditionInstance và TradeInstance chỉ sống trong phiên, không ghi ra file (PROPOSED). TransactionLedger ghi cùng file lưu để lần mở sau không cộng lại giao dịch cũ.

### 2.4 Event Tracking cho playtest `MVP`

23. Game ghi sự kiện ra file JSON Lines trên máy, mỗi phiên một file trong thư mục lưu. Không gửi mạng. Người chơi thử gửi file khi được hỏi (PROPOSED).
24. Trường chung của mọi sự kiện: `session_id`, `world_id`, `world_seed`, `build`, `config_version`, `t` (giây từ đầu phiên), `play_seconds_total`, `day`, `phase`, `chapter`, `n_players`, `slot`. Bảng dưới chỉ ghi tham số riêng.
25. Sự kiện do host nắm (kinh tế, Giờ giao thương, combat, truyện) chỉ máy host ghi. Sự kiện của người chơi (Oxy, Dash, giao diện, mạng) máy nào tự ghi máy đó. Gộp các file theo `session_id` không đếm trùng.
26. Tên sự kiện tiếng Anh snake_case. Mỗi sự kiện trả lời một câu hỏi playtest ở cột Dùng để. Không trả lời câu nào thì không thêm.
27. Bảng này là nguồn. Tab Event Tracking sinh ra từ đây bằng `tools/xuat-event-tracking.mjs`, bỏ cột Nguồn. Tham số và kiểu ghép theo thứ tự, mỗi tham số một kiểu.

| No | Group | Event Name | When To Send | Event Params Key | Dùng để | Value Type | Phiên bản | Nguồn |
|---|---|---|---|---|---|---|---|---|
| 1 | Session | session_start | Mở thế giới | is_host, input_device | Bao nhiêu phiên, chơi bằng thiết bị gì | bool, string | MVP | mục 2.4 |
| 2 | Session | session_end | Thoát hoặc rớt | reason (quit, host_lost, crash), minutes | Một phiên dài bao lâu, rớt mạng bao nhiêu | string, float | MVP | luật 17 |
| 3 | Session | player_join | Có người vào phiên | player_id, joined_in (station, expedition, trade), wait_seconds | Vào giữa chừng phải chờ bao lâu | string, string, float | MVP | luật 13 |
| 4 | Session | player_leave | Có người rời phiên | player_id, left_in (station, expedition, trade), reason (quit, timeout) | Người chơi rời lúc nào, vì sao | string, string, string | MVP | luật 15 |
| 5 | Session | save_written | Tự lưu xong, hoặc ghi nhanh pha đã dùng lúc xuất phát | save_point (after_trip, after_trade, sleep, phase_mark), ms | Lưu có chậm không | string, int | MVP | luật 18 |
| 6 | Session | save_failed | Một lần ghi lưu lỗi | save_point, attempt | Lưu lỗi bao nhiêu lần | string, int | MVP | luật 20 |
| 7 | Day | day_start | Bắt đầu ngày mới | tally, materials_value | Nhóm bắt đầu ngày với bao nhiêu của cải | int, float | MVP | R02-DAY |
| 8 | Day | phase_end | Xong một pha Sáng, Chiều hoặc Tối | activity (expedition, trade, night_expedition, skip), minutes | Pha nào hay bị bỏ, buổi tối người chơi chọn gì | string, float | MVP | K22, D-C1-07 |
| 9 | Day | day_end | Cả nhóm vào buồng ngủ | minutes, trips | Một ngày dài bao lâu, có mấy chuyến | float, int | MVP | R02-DAY |
| 10 | Trip | trip_start | Cả nhóm Ready và xuất phát | trip_seed, fallback_map | Chuyến nào chạy map nào, map dựng tay phải dùng thay bao nhiêu lần | int, bool | MVP | luật 47 |
| 11 | Trip | player_trip_start | Mỗi người rời trạm | player_id, suit_levels, loadout | Người chơi mang trang bị gì | string, string, string | MVP | `nguoi-choi.md` mục 6 |
| 12 | Trip | zone_enter | Vào một dải | player_id, zone_id, band (near, mid, far) | Người chơi đi xa tới đâu | string, string, string | MVP | D-C1-06 |
| 13 | Trip | zone_exit | Ra khỏi một dải | player_id, zone_id, seconds | Ở mỗi dải bao lâu | string, string, float | MVP | D-C1-06 |
| 14 | Trip | player_oxy_threshold | Oxy qua 50, 25, 10, 0% | player_id, threshold, trip_seconds | Cảnh báo có đủ sớm để quyết quay về không | string, int, float | MVP | D-EXP-05 |
| 15 | Trip | player_oxy_restore | Hồi Oxy bằng bình hoặc cache | player_id, source (tank, cache), amount | Nguồn hồi nào được dùng, có thừa không | string, string, float | MVP | D-EXP-04 |
| 16 | Trip | player_oxy_share | Một lần chia Oxy kết thúc | from, to, amount, timer_paused_seconds | Đồng đội có cứu nhau không, mất bao nhiêu Oxy | string, string, float, float | MVP | D-EXP-60 |
| 17 | Trip | player_hit | Người chơi trúng đòn hoặc hazard | player_id, source_id, oxy_lost, source_on_screen | Thứ gì ăn Oxy nhiều nhất, có bị đánh từ ngoài màn không | string, string, float, bool | MVP | D-EXP-24 |
| 18 | Trip | player_dash | Dash | player_id, oxy_cost, avoided_hit | Dash dùng để né hay để đi đường dài | string, float, bool | MVP | D-EXP-23 |
| 19 | Trip | player_suffocate_start | Oxy về 0 khi chơi co-op | player_id, cargo_kg, nearest_ally | Ngạt xảy ra ở đâu, đồng đội có ở gần không | string, float, float | MVP | C6 |
| 20 | Trip | player_suffocate_end | Hết ngạt | player_id, result (rescued, self_exit, dead), seconds | Tỉ lệ cứu được trong thời gian ngạt | string, string, float | MVP | C6, TBD-05 |
| 21 | Trip | player_cargo_full | Không nhặt được vì đủ kg | player_id, cargo_kg, trip_seconds | Chuyến kết vì Cargo hay vì Oxy | string, float, float | MVP | D-EXP-67 |
| 22 | Trip | player_item_drop | Thả đồ | player_id, item_id, qty, kg | Người chơi bỏ gì để lấy gì | string, string, int, float | MVP | D-EXP-41 |
| 23 | Trip | player_item_trade | Trao đồ xong | from, to, item_id, qty | Co-op có trao đồ không | string, string, string, int | MVP | `nguoi-choi.md` 2.5 |
| 24 | Trip | beacon_seen | Phát hiện Recall Beacon | player_id, beacon_id, trip_seconds | Beacon có dễ tìm không | string, string, float | MVP | D-EXP-49 |
| 25 | Trip | player_recall_start | Bắt đầu giữ Recall Beacon | player_id, beacon_id | Beacon có được dùng không | string, string | MVP | K4 |
| 26 | Trip | player_recall_end | Recall xong hoặc bị hủy | player_id, done, cancel_reason | Recall bị hủy vì sao | string, bool, string | MVP | K4 |
| 27 | Trip | player_extract | Thoát thành công | player_id, route (corridor, beacon), oxy_left, cargo_kg, trip_seconds | Về lối nào, còn bao nhiêu Oxy và chỗ trống | string, string, float, float, float | MVP | D-EXP-58 |
| 28 | Trip | player_fail | Thất bại | player_id, reason (oxy, left, disconnect), kept_item, lost_value, auto_pick | Tỉ lệ thất bại, mất bao nhiêu, giữ món gì | string, string, string, float, bool | MVP | D-EXP-07, D-EXP-68 |
| 29 | Trip | player_spectate | Hết thời gian xem đồng đội | player_id, state (exited, dead), seconds | Người về trước hoặc chết sớm phải chờ bao lâu | string, string, float | MVP | D-EXP-57 |
| 30 | Trip | tow_end | Thôi kéo vật nhiệm vụ | item_id, pullers, seconds, delivered | Một mình có kéo về được không | string, int, float, bool | MVP | D-EXP-62 |
| 31 | Trip | branch_enter | Vào map nhánh | player_id, branch_id | Bao giờ người chơi vào map nhánh | string, string | MVP | K7 |
| 32 | Trip | branch_exit | Ra khỏi map nhánh | player_id, branch_id, minutes | Mỗi lần vào map nhánh dài bao lâu | string, string, float | MVP | K7 |
| 33 | Trip | branch_unlock | Mở cửa hoặc khu trong map nhánh | branch_id, lock_id | Thứ tự mở khu có đúng ý đồ không | string, string | MVP | D-C1-05 |
| 34 | Trip | hazard_warn | Hazard bắt đầu báo trước gần người chơi | hazard_id, warn_seconds, on_screen | Báo trước có nằm trong màn không | string, float, bool | MVP | D-EXP-53, mục 2.6 |
| 35 | Trip | trip_end | Cả nhóm kết thúc chuyến | minutes, exited, failed, team_value | Thời lượng chuyến, tỉ lệ về được | float, int, int, float | MVP | D-EXP-66 |
| 36 | Item | item_pickup | Nhặt xong | player_id, item_id, qty, source_id | Nhặt gì, ở đâu, theo số người | string, string, int, string | MVP | D-EXP-09 |
| 37 | Item | node_break | Node vỡ | node_id, tool_id, hits, miners | Khai thác mất mấy nhát, có mấy người cùng làm | string, string, int, int | MVP | D-EXP-11, D-EXP-14 |
| 38 | Item | gate_blocked | Đánh node bằng dụng cụ sai loại hoặc thấp bậc | player_id, node_id, tool_id, need_tier | Người chơi có hiểu vì sao không khai thác được không | string, string, string, int | MVP | D-EXP-12 |
| 39 | Item | container_open | Mở xong Salvage Container | player_id, container_id, seconds | Container có đáng mở không | string, string, float | MVP | D-EXP-10 |
| 40 | Item | field_gear_found | Nhặt được trang bị trong chuyến | player_id, gear_id, duplicate | Trang bị nhặt được có được dùng không | string, string, bool | MVP | D-EXP-39, TBD-16 |
| 41 | Item | item_craft | Chế xong ở Xưởng | recipe_id, qty, craft_missing | Công thức nào được dùng, có dùng Craft Missing không | string, int, bool | MVP | D-ST-03, D-ST-04 |
| 42 | Item | upgrade_bought | Nâng cấp xong | track_id, level, scope (shared, personal) | Nâng cấp nào được chọn trước | string, int, string | MVP | D-EXP-63, D-C1-19 |
| 43 | Combat | capture_start | Plasma Tether bắt đầu bắt | player_id, creature_id, hp_pct | Người chơi bắt đầu bắt khi con vật còn bao nhiêu HP | string, string, float | MVP | D-EXP-16 |
| 44 | Combat | capture_grace | Lệch ngắm hoặc quá tầm trong lúc bắt | player_id, creature_id, recovered, seconds | Khoảng cứu vãn có đủ dài không | string, string, bool, float | MVP | D-EXP-20 |
| 45 | Combat | creature_captured | Bắt sống xong | creature_id, stars, hp_left_pct, kg, seconds | Bắt mất bao lâu, được mấy sao | string, int, float, float, float | MVP | D-EXP-17 |
| 46 | Combat | capture_failed | Bắt hỏng | creature_id, reason (aim_lost, out_of_range, hp_high, tier_low) | Bắt có quá khó không, hỏng vì sao | string, string | MVP | D-EXP-19, D-EXP-20 |
| 47 | Combat | creature_killed | Driftlife chết | creature_id, weapon_id, seconds, during_capture | Hạ so với bắt, có lỡ tay giết khi đang bắt không | string, string, float, bool | MVP | D-EXP-16 |
| 48 | Combat | creature_stasis | Stasis Gun trúng | player_id, creature_id, reapplied | Stasis có bị dùng để khóa liên tục không | string, string, bool | MVP | D-EXP-28 |
| 49 | Combat | ammo_empty | Hết đạn trang bị phụ | player_id, weapon_id, trip_seconds | Đạn có đủ cho một chuyến không | string, string, float | MVP | D-EXP-21 |
| 50 | Combat | boss_start | Vào trận boss | boss_id, attempt | Cần mấy lần thử | string, int | MVP | D-EXP-31 |
| 51 | Combat | boss_phase | Boss chuyển phase | boss_id, boss_phase_no, seconds | Phase nào kéo dài | string, int, float | MVP | D-C1-09 |
| 52 | Combat | boss_end | Trận boss kết thúc | boss_id, result (defeated, abandoned, team_down), seconds | Trận dài bao lâu, bỏ trận bao nhiêu | string, string, float | MVP | D-C1-10 |
| 53 | Port | trade_start | Mở Giờ giao thương | menu_types, menu_qty, materials_value, setup_seconds | Người chơi chọn menu thế nào, mất bao lâu | int, int, float, float | MVP | D-TRADE-09, D-TRADE-11 |
| 54 | Port | ship_docked | Tàu vào dock | ship_type, dock, wait_seconds | Tàu chờ ngoài bao lâu | string, int, float | MVP | D-TRADE-22 |
| 55 | Port | order_placed | Tàu gọi món | ship_type, product_id, grade, patience_max | Món nào được gọi, có đều theo loại không | string, string, string, float | MVP | D-TRADE-05, D-TRADE-13 |
| 56 | Port | order_end | Đơn kết thúc | ship_type, product_id, result (delivered, patience_out, closed), patience_left_pct, player_id, tip | Tỉ lệ đơn giao được, ai giao, tip bao nhiêu | string, string, string, float, string, int | MVP | D-TRADE-20, D-TRADE-21 |
| 57 | Port | fabricator_job | Fabricator làm xong một món | product_id, grade, queue_seconds, make_seconds, output (order, storage) | Máy có là nút thắt không | string, string, float, float, string | MVP | D-TRADE-02, D-TRADE-06 |
| 58 | Port | fabricator_stop | Fabricator dừng rồi chạy lại | reason (heat, waste, output_full), seconds | Máy dừng vì gì, bao lâu | string, float | MVP | I-CFG-15 |
| 59 | Port | activity_done | Xong một hoạt động ở cảng | player_id, activity (delivery, waste, cooling, dock_reset, recharging, hull_repair, diagnostics), seconds, success | Hoạt động nào mất thời gian, hay hỏng | string, string, float, bool | MVP | D-TRADE-16 |
| 60 | Port | service_result | Một yêu cầu dịch vụ kết thúc | service_id, timing (before, after), result (completed, declined, failed), seconds | Dịch vụ có đáng nhận không | string, string, string, float | MVP | D-TRADE-17, D-TRADE-19 |
| 61 | Port | port_player_idle | Hết Giờ giao thương, mỗi người một dòng | player_id, idle_seconds, trade_seconds | Có ai không có việc làm không | string, float, float | MVP | D-TRADE-36 |
| 62 | Port | trade_end | Kết toán Giờ giao thương | seconds, ships, orders_done, tally, tip, rp_delta, materials_lost | Một phiên lãi bao nhiêu, bỏ phí bao nhiêu nguyên liệu | float, int, int, int, int, int, float | MVP | D-TRADE-12, D-TRADE-31 |
| 63 | Port | port_rank_change | Hạng cảng lên hoặc xuống | rank_from, rank_to, highest_rank | Bao lâu lên hạng, có hay tụt không | int, int, int | MVP | D-TRADE-32 |
| 64 | Port | incident | Sự cố ở trạm bắt đầu hoặc xong | incident_id, state, seconds | Sự cố có thú vị hay chỉ phiền | string, string, float | Sau MVP | `tram-va-cang.md` |
| 65 | Station | room_repaired | Sửa xong một khoang | room_id, repair_level | Nhịp sửa trạm theo ngày | string, int | MVP | D-ST-06 |
| 66 | Station | survivor_awake | Người sống sót tỉnh | survivor_id | Bao giờ cứu được từng người | string | MVP | D-ST-05 |
| 67 | Station | creature_born | Con non sinh ở khoang nuôi | species_id | Nhịp nuôi Driftlife | string | Sau MVP | K16 |
| 68 | Economy | tally_gain | Nhận Tally | source (product, tip, service), amount | Tally đến từ đâu | string, int | MVP | K18 |
| 69 | Economy | tally_spend | Tiêu Tally | sink (engine_part, upgrade, shop), item_id, amount | Người chơi mua van trước hay nâng cấp trước | string, string, int | MVP | D-C1-19 |
| 70 | Story | story_beat_done | Xong một mốc truyện | beat_id | Thời lượng chương, mốc nào làm người chơi khựng | string | MVP | `cot-truyen.md` |
| 71 | Story | cutscene_skipped | Bỏ qua cảnh | scene_id, line_index | Cảnh có dài quá không | string, int | MVP | `cot-truyen.md` |
| 72 | Story | clue_picked | Nhặt manh mối | clue_id | Manh mối có bị bỏ sót không | string | MVP | `cot-truyen.md` |
| 73 | Story | quest_item_lost | Vật nhiệm vụ bị mất và hiện lại chỗ cũ | item_id, respawn_place | Luật lấy lại vật nhiệm vụ có chạy đúng không | string, string | MVP | D-EXP-07, D-EXP-32 |
| 74 | UX | ux_tutorial_step | Bước hướng dẫn hiện, xong hoặc bị bỏ | step_id, state, seconds | Bước nào người chơi mắc | string, string, float | MVP | `ux-ui.md` |
| 75 | UX | ux_screen_open | Mở một màn | screen_id, device | Màn nào hay mở, mở lúc nào trong ngày | string, string | MVP | `ux-ui.md` |
| 76 | UX | ux_input_device_change | Đổi giữa bàn phím chuột và tay cầm | from, to | Tỉ lệ dùng tay cầm | string, string | MVP | `ux-ui.md` |
| 77 | UX | ux_settings_change | Đổi một cài đặt | key, value | Cài đặt nào hay bị đổi | string, string | MVP | `ux-ui.md` |
| 78 | UX | ux_dead_end | Đứng yên ở một màn trên 20 giây | screen_id, idle_seconds | Màn nào làm người chơi bí | string, float | MVP | `ux-ui.md` |
| 79 | Net | net_hold_start | Bắt đầu giữ chỗ cho người mất kết nối | player_id, hold_in (station, expedition, trade) | Rớt mạng bao nhiêu, lúc nào | string, string | MVP | luật 16 |
| 80 | Net | net_hold_end | Hết giữ chỗ | player_id, result (rejoined, failed), seconds | 15 giây có đủ để vào lại không | string, string, float | MVP | luật 16 |
| 81 | Net | net_rollback | Máy khách lùi lại sau dự đoán sai | action, ms | Lùi lại có hiếm không | string, int | MVP | luật 11 |
| 82 | Net | transaction_rejected | Host từ chối một giao dịch | player_id, action, reason | Người chơi tranh nhau kho hay loot bao nhiêu lần | string, string, string | MVP | luật 11 |
| 83 | Net | net_reject_hash | Từ chối vào phiên vì khác phiên bản | build_host, build_client | Người chơi có hay lệch phiên bản không | string, string | MVP | luật 12 |
| 84 | Net | net_rtt | Mỗi 30 giây | player_id, rtt_ms | Độ trễ thật của người chơi thử | string, int | MVP | mục 3 |

### 2.5 Đồng bộ Giờ giao thương `MVP`

Luật chơi ở [tram-va-cang.md](tram-va-cang.md). Mục này chỉ nói host phải giữ gì cho đúng.

28. **Mở phiên:** host kiểm mọi người đã về trạm, chụp số người và Current Rank, trừ nguyên liệu của cả menu trong một giao dịch. Thiếu nguyên liệu cho một dòng menu thì không mở và chỉ ra dòng đó (LOCKED D-TRADE-11, cách chụp là PROPOSED I-CFG-13).
29. **Hạn mức:** số đã bán cộng số đang giữ chỗ không bao giờ vượt số trong menu. Tàu gọi món thì giữ chỗ 1. Tàu rời thì trả chỗ (LOCKED D-TRADE-10).
30. **Fabricator:** một máy, một món mỗi lúc, làm theo thứ tự đơn đến (LOCKED D-TRADE-02, D-TRADE-04). Trước khi bắt đầu một món, host giữ sẵn chỗ cho thành phẩm và waste. Bấm hủy hay tàu rời không dừng món đang làm (LOCKED D-TRADE-06, cách giữ chỗ là PROPOSED I-CFG-14).
31. **Giao hàng:** người chơi giao cho tàu nào cũng được, miễn đúng loại và đúng phẩm cấp (LOCKED D-TRADE-21, phẩm cấp PROPOSED I-C1-03). Hai người cùng giao cho một đơn thì yêu cầu tới trước được nhận, người sau giữ lại món trên tay. Giao xong một đơn thì host tính lại hàng đợi, bỏ món chưa làm mà không còn ai cần.
32. **Bảy hoạt động:** mỗi hoạt động có đúng một người làm một lúc, trừ khi [tram-va-cang.md](tram-va-cang.md) cho phép cùng làm. Host giữ người đang làm và tiến độ (PROPOSED). Heat và waste cộng một lần theo việc của Fabricator, không cộng theo số người.
33. **Dịch vụ** đi qua các trạng thái: Đề nghị, Đã nhận, Xong, Từ chối, Hỏng. Từ chối không bị phạt (LOCKED D-TRADE-19). Hỏng chỉ xảy ra sau khi đã nhận (PROPOSED I-CFG-16).
33b. **Đóng phiên:** hết giờ thì không nhận giao, không nhận đơn và không bắt đầu món mới. Món đang làm chạy nốt và vào kho. Thành phẩm vào kho, nguyên liệu đã nạp mà chưa dùng mất hết. Tally, tip và RP cộng một lần trong một giao dịch (LOCKED D-TRADE-20, D-TRADE-12. Món đang làm dở là PROPOSED I-CFG-17, TBD-27).

```mermaid
sequenceDiagram
  participant K as Máy khách
  participant H as Host
  H->>H: Tàu gọi món, giữ chỗ 1 trong menu
  H->>H: Fabricator làm xong, món ra khay
  K->>H: Lấy món, mã giao dịch A
  H-->>K: Được, món trên tay bạn
  K->>H: Giao cho tàu ở dock 2, mã giao dịch B
  H->>H: Kiểm đúng loại, đúng phẩm cấp, đơn còn mở
  H-->>K: Xong, cộng Tally và tip một lần
  K->>H: Mạng gửi lại mã B
  H-->>K: Trả kết quả cũ, không cộng nữa
```

### 2.6 Camera isometric và dựng cảnh `MVP`

Một camera cho ngoài không gian, trạm và cảng. Mỗi máy tự chạy camera của mình, camera không gửi qua mạng. Số px: `demo-gameplay/spec-canh-bay-ngoai.md` mục 1.

34. **Dựng cảnh:** cảnh 3D trong Unity. Nhân vật người chơi (Việt, Niamh, Jonas, Mei) và món đang cầm trên tay là model 3D (LOCKED, Lead 2026-12-24 và 2026-12-25). Boss Scrapmaw cũng là model 3D (LOCKED, Lead 2026-12-29 "Đổi sang 3D"). Mọi asset khác là 2D, gồm Driftlife, trụ lõi và tấm neo trong phòng boss. Mặt phẳng chơi là XZ (y = 0), cũng là lớp L1. +X chạy lên phải màn, +Z chạy lên trái màn, thẳng lên màn là đường chéo +X +Z. Trạm Ember ở phía -X nên nằm góc dưới trái. 1 u là 1 đơn vị Unity, nhân vật cao 1 u. Mọi tốc độ, tầm, bán kính trong GDD là u trên mặt phẳng này.
35. **Camera:** Rotation (45, 45, 0) cố định, orthographic, người chơi không xoay được (LOCKED, Lead 2026-12-20).
   - Camera cách tâm nhìn 40 u dọc hướng nhìn, tức lệch (-20, +28,3, -20). Near 0,3, far 120.
   - Ở 1920 x 1080, size 5,7 (LOCKED 2026-12-25, bỏ chỉnh khung nhìn trong Cài đặt): 1 đơn vị màn là 95 px. Điểm lệch (dX, dZ) so với tâm và cao h u rơi vào `sx = 960 + (dX - dZ) x 67`, `sy = 540 - (dX + dZ) x 47,4 - h x 67`.
   - Điều khiển theo trục màn: phím phải đi (+X, -Z), phím lên đi (+X, +Z), đã chuẩn hóa. Chi tiết ở [nguoi-choi.md](nguoi-choi.md) 2.7b.
   - Bay dọc màn trông chậm hơn bay ngang khoảng 0,71 lần vì mặt phẳng nghiêng. Không bù tốc độ, để khoảng cách giữ đúng u.
    - Đang cầm súng tầm trên 10 u (Plasma Rifle) và ngắm gần mép màn thì camera trượt về phía con trỏ, vừa đủ để điểm cuối tầm cộng 0,7 u nằm trong khung, tối đa 4 u. Tầm 11 u thì trượt 3,64 u khi ngắm lên hoặc xuống, 1,57 u khi ngắm sang ngang (PROPOSED). Tính theo vị trí con trỏ trên màn, không theo khoảng cách từ người tới con trỏ, nếu không camera sẽ nhảy thay vì trượt. Buông ra thì trượt về.
    - Trạm Ember và Station Cinder cũng dùng size 5,7 ở mọi phòng, không đổi cỡ khi qua cửa (PROTOTYPE, từ bản 133, GD-146). Cảng chỉ đổi sang 6,5 khi phiên bán bắt đầu, để ba tàu vừa một màn. Trận Scrapmaw dùng 6 (PROPOSED, GD-148).
    - **Màn chạm dùng cỡ riêng** (PROPOSED, GD-156, GD-160): size 3,6 ngoài không gian và Cinder, 4,2 khi trên tay là Stasis Gun hoặc Plasma Rifle, 4,2 trong trạm Ember, 4,6 trong trận Scrapmaw (ở 4,2 có tới một phần năm số lần lao ở pha 2 không thấy thân nó). Camera bám sát người, không nhìn trước, không trượt theo hướng ngắm: Lead chóng mặt vì bản 140 làm vậy (2026-12-29). Tâm camera lắc so với người không quá 45 px và trôi không quá 90 px mỗi giây ở vùng chơi 962 x 325. Tốc độ, tầm, sát thương giữ chung với máy tính.
36. **Sprite đứng:** thương nhân, Driftlife, Scrapmaw, vật nhặt, tàu, máy là sprite quay cùng góc camera nên không méo, cao h u ra h x 95 px trên màn. Pivot ở chân. Hitbox, tầm và vùng báo đòn tính theo điểm chân trên XZ. Vật cứng (xác tàu, vỏ, băng) vẽ thấy mặt trên và hai mặt bên, cao h u ra h x 67 px trên màn.
36b. **Bóng theo khoảng cách:** công thức ở [do-sau-thi-giac.md](do-sau-thi-giac.md) mục 4.3. Cách làm:
   - Mỗi vật ở L1 bắn một tia thẳng xuống mỗi khung, chỉ nhìn layer riêng `MatNhanBong` (trigger của mảnh L2, L3). Mặt đầu tiên trong 5 u là mặt nhận, đặt một quad bóng ở đó.
   - Trong trạm và cảng, sàn là mặt nhận, d = 0: bóng 100% cỡ, đậm 60%, không nhòe.
   - Bóng lệch theo hướng sáng từ trên trái 0,16 x d u theo (+X, -Z) (PROTOTYPE).
   - Bóng của L2 đến L4 vẽ sẵn trong art, không tính lúc chạy.
   - Người chơi có thêm vòng màu slot. Không vẽ vạch nối xuống bóng hay dấu hướng xuống (Lead bỏ 2026-12-29, GD-157).
36c. **Nhân vật người chơi là model 3D, hiện như một sprite (PROPOSED).**
   - Mỗi model ở layer riêng, camera chính không vẽ. Một camera phụ orthographic cùng Rotation (45, 45, 0) vẽ model ra RenderTexture nền trong suốt. Ảnh đó đặt vào cảnh trên một quad quay cùng góc camera, pivot ở điểm chân, cùng Sorting Layer với sprite đứng.
   - Lý do: sprite không ghi độ sâu, model có. Vẽ model thẳng vào cảnh thì model đè lên mọi sprite, còn bật kiểm độ sâu với quad thì đầu người đứng sau vách lòi ra trước vách. Đưa model về một ảnh thì luật 37, 40 và bóng dùng chung một đường với sprite. Bản web đã ghép theo cách này.
   - Cỡ: đứng thẳng, Việt 1,0 u phải ra 95 px và Niamh 0,94 u ra 89 px trên màn 1080p ở size 5,7, lệch không quá 2 px. Camera chúc 45 độ làm model đúng tỉ lệ bị thấp đi, nên phóng đều cả model tới khi số đo trên màn đúng. Đo lại cho từng model trong Unity (bản web đo được hệ số 1,105 cho Việt và 1,17 cho Niamh bản cũ 0,80 u, chỉ để tham khảo).
   - RenderTexture đủ rộng cho tư thế nghiêng và Dash (bản web lấy khung vuông cạnh 1,9 u), vẽ gấp đôi cỡ trên màn rồi thu lại. Model không đổ bóng Unity, vẫn dùng quad bóng của luật 36b.
   - Va chạm không đổi: trụ bán kính 0,4 u ở luật 39.

| Ca thử thứ tự che | Đạt khi |
|---|---|
| Người đứng sát trước vách | Vách không che phần nào của người |
| Người đứng sát sau vách | Vách che người, đầu và tay không lòi ra trước vách. Lỗ khoét luật 40 lộ người |
| Bay dọc phía sau, rồi phía trước một xác tàu dài cắt lát | Không lát nào vẽ sai thứ tự, không nhấp nháy khi qua mối nối |
| Hai người chồng nhau | Người chân gần camera che người kia, đổi chỗ thì đổi thứ tự. Cùng k thì không nhấp nháy |
| Người đứng sau mảnh L0 | Thấy viền nét đứt màu slot đúng theo hình model, đúng tư thế đang diễn |
| Lỗ khoét quanh người sau vật cao | Lỗ bám theo người, model không bị shader dither làm mờ theo |
| Chiều cao trên màn | Đo ảnh chụp 1080p: Việt 95 px, Niamh 89 px, lệch không quá 2 px |

37. **Thứ tự vẽ trong một lớp:** vật có X + Z nhỏ hơn (chân gần camera hơn) vẽ sau, che vật có X + Z lớn hơn. Khóa sắp xếp k = -(X + Z) tại điểm chân, k lớn vẽ sau.
   - Ảnh của nhân vật model 3D (luật 36c) sắp như một sprite chân ở điểm chân của người đó. Hai người cùng k thì slot nhỏ vẽ sau, để không nhấp nháy (PROPOSED).
   - Cài bằng Transparency Sort Mode Custom Axis hướng (1, 0, 1), hoặc gán Sorting Order = làm tròn(-(X + Z) x 100).
   - Ca thử chốt dấu: hai sprite chân ở (0, 0) và (-1, -1), sprite ở (-1, -1) phải che sprite kia.
   - Vật dài nhiều ô thì cắt thành lát 1 u dọc trục X hoặc Z, mỗi lát một pivot ở góc gần camera nhất.
   - Sàn, bóng, tô vùng báo đòn và hazard vẽ trước mọi sprite đứng của L1.
38. **Sàn và nền:** sàn, vùng báo đòn, hazard là tile hoặc quad phẳng trên XZ. Tilemap dùng Cell Swizzle XZY. Ô 1 u hiện thành thoi 134 x 95 px. Artist vẽ texture vuông, Unity tự ra thoi. Vùng tròn bán kính r hiện thành ellipse cao bằng 0,71 lần rộng, artist không vẽ ellipse tay. Nền sao là một quad đi theo camera, UV cuộn 5%.
39. **Vật lý:** Physics 3D, collider là trụ hoặc hộp đứng trên XZ, khóa y và khóa xoay x, z. Mọi khoảng cách tính phẳng, bỏ y. Mạng chỉ gửi (x, z). L0, L2, L3, L4 không có collider chơi (LOCKED D-MAP-01).
40. **Che khuất.** Hai kiểu, tách theo lớp:
   - **L0 (tiền cảnh)** che thật, không trong suốt theo người chơi. Danh sách thứ luôn phải thấy xuyên qua L0 ở [do-sau-thi-giac.md](do-sau-thi-giac.md) mục 4.2 (LOCKED D-MAP-01). Dev vẽ viền slot của người chơi và đồng đội thêm một lượt sau L0, chỉ vẽ nét. Nét lấy từ mép alpha của ảnh model (luật 36c), không vẽ model lần hai (PROPOSED). Dấu nguồn đòn, viền vùng báo đòn, hazard, đồng đội đang ngạt, objective và UI trong cảnh vẽ ở Sorting Layer Overlay. Kẻ địch không tấn công không có viền. Mảnh L0 che một thứ thiết yếu mà lượt vẽ sau không đủ đọc thì mảnh đó mờ đi (PROTOTYPE, thời gian mờ TBD-MAP-01).
   - **Vật cao ở L1** (vách, xác tàu, máy) nằm trên layer Occluder. Mỗi khung, máy bắn tia từ điểm chân người chơi về phía camera. Bị vật nào che thì vật đó cắt một ellipse 5 x 3,5 đơn vị màn quanh người bằng shader dither, alpha 0,35, mờ trong 0,15 giây, trả lại sau 0,25 giây (PROTOTYPE). Cắt một lỗ chứ không mờ cả vật, để vách dài không mất hình.
   - Cả hai chỉ là hình. Không đổi va chạm, đạn, AI hay tầm nhìn của Driftlife.
40b. **Ngắm chuột vào sprite cao:** sprite đứng che phần mặt phẳng phía sau nó, nên ngắm theo điểm con trỏ chiếu xuống đất sẽ lệch. Mỗi khung bắn tia từ con trỏ vào quad của sprite trên layer Targetable, bỏ qua L0 và sinh vật cảnh. Model người chơi không nằm trên layer Targetable nên luật này không đổi.
   - Trúng Driftlife cỡ L hoặc boss: ngắm vào tâm hitbox trên XZ.
   - Cỡ S và M: giữ ngắm theo điểm con trỏ chiếu xuống XZ.
   - Trúng nhiều con: lấy con có X + Z nhỏ nhất.
   - Gamepad ngắm theo hướng cần, không dùng tia.
   - Plasma Tether kiểm lệch ngắm theo đúng hướng ngắm sau khi áp luật này, để hình và kết quả bắt khớp nhau (PROPOSED).
41. **Camera co-op ngoài không gian:** mỗi máy tính khung chứa mọi người còn trong chuyến (đang bay, kéo vật, giữ Recall, Ngạt, giữ chỗ). Không tính người đã thoát hay đã chết.
   - Đổi sang trục màn: u = (X - Z)/1,414 là ngang, v = (X + Z)/1,414 là dọc. Hộp bao tính theo (u, v), không theo X, Z.
   - Size = lớn nhất của Zmin, (Δu + 8)/3,56, (Δv + 8)/2,83, không quá Zmax.
   - Bám theo bằng SmoothDamp 0,25 giây, zoom đổi tối đa 3 size mỗi giây, vùng chết 1 u.
42. **Khi đội quá xa:** hộp bao vượt Δu 24 u hoặc Δv 17,5 u thì camera đứng ở Zmax và giữ người của máy đó trong 60% giữa màn. Đồng đội ngoài màn có mũi tên ở mép, kèm biểu tượng Ngạt nếu đang ngạt. Không chia màn, không kéo người lại gần, không giới hạn khoảng cách.
42b. **Khi xem đồng đội:** máy của người đã thoát hoặc đã chết dùng khung của người đang được xem, tính theo luật 41 và 42 với người đó là người của máy (LOCKED D-EXP-57 về việc xem theo camera đồng đội, cách tính là PROPOSED).
43. **Trạm và cảng:** cùng góc camera, Zmin, bám người của máy đó, kẹp trong biên mặt bằng. Giờ giao thương dùng camera cố định ở tâm cảng.
   - Cảng chữ U, ba dock đối diện Fabricator và khu bảo trì, lối đi chung ở giữa (LOCKED D-TRADE-22). Phòng đặt theo trục X và Z như mọi phòng khác, trục từ Fabricator tới dock chính chạy theo +X, chéo lên phải trên màn (LOCKED P-GDM-04, Lead 2026-12-24).
   - Điều kiện vừa một màn ở Zmin: phòng dài L, sâu D hiện cao (L + D) x 41,5 px cộng vách 1,4 u là 82 px, rộng (L + D) x 58,7 px. Chừa chỗ cho tàu và HUD thì L + D không quá 21 u (PROPOSED), đang dùng 13 x 8 u, ra 954 px cao và 1.234 px ngang. Mặt bằng thật là TBD-20, TBD-C1-06.
   - Sàn cảng nằm đúng lưới thế giới, dùng Tilemap như luật 38, không cần GameObject xoay riêng. Vật đứng sắp theo luật 37.
44. **Vì sao orthographic:** khoảng cách trên màn đều mọi chỗ nên người chơi đo tầm đòn bằng mắt được, sprite không đổi cỡ theo xa gần, tile ghép khít, zoom co-op chỉ là một số. Cái mất là phối cảnh, bù bằng hệ lớp sâu.

| Tham số camera | Khởi điểm | Khoảng an toàn | Nhãn, ghi chú |
|---|---|---|---|
| Góc, phép chiếu | (45, 45, 0), orthographic | cố định | LOCKED, Lead 2026-12-20 |
| Zmin | 5,7 | Cố định | LOCKED 2026-12-25. Mặt phẳng thấy được 20,3 x 16,1 u |
| Zmax | 9 | 8 đến 11 | PROTOTYPE. Mặt phẳng thấy được 32,0 x 25,5 u |
| Tầm nhìn quanh người ở Zmin | 8,06 u tới mép trên, dưới. 10,13 u tới mép trái, phải | không dưới 7 u | Tính từ size. Đủ cho Vành đai ngoài. Vùng cần 10 u thì phải size từ 7,1 (7,07 làm tròn), size 5,7 còn thiếu 1,94 u theo chiều dọc, Sau MVP (TBD-MAP-03) |
| Lề hộp bao | 4 u | 3 đến 6 | PROTOTYPE |
| Làm mượt | 0,25 giây | 0,15 đến 0,4 | PROTOTYPE |
| Tốc độ zoom | 3 size mỗi giây | 1,5 đến 5 | PROTOTYPE |
| Vùng chết | 1 u | 0,5 đến 2 | PROTOTYPE |
| Kẹp người của máy | 60% giữa màn | 50 đến 70% | PROTOTYPE |

### 2.7 Yêu cầu cho art và dev từ camera

| Ai | Yêu cầu |
|---|---|
| Artist 2D | Hai con số khác nhau: vẽ asset theo 108 px mỗi u (giữ nguyên), game hiện ở 95 px mỗi u trên màn 1080p (camera size 5,7). Sprite nhìn xiên 45 độ từ trên xuống, thấy đỉnh đầu, không vẽ nhìn ngang. Nhân vật cao 1 u vẽ 108 px (hiện trên màn 95 px), pivot ở chân. Nhân vật người chơi không vẽ sprite: Art đưa tranh 2D ba góc thẳng và ảnh mặt để dựng model ([nguoi-choi.md](nguoi-choi.md) 7c). Vật cứng thấy mặt trên và hai mặt bên. Vùng báo đòn là đĩa tròn trên texture vuông. Sàn là texture vuông 1 u. Không vẽ bóng cho vật ở L1. Bóng của L2 đến L4 vẽ sẵn |
| Dev | Camera phụ vẽ từng model người chơi ra ảnh trong suốt (luật 36c), Camera orthographic, script co-op tính hộp bao theo (u, v), sắp thứ tự theo k = -(X + Z), dither cho vật cao ở L1, lượt vẽ viền sau L0, script bóng, script parallax, tint sương theo lớp, Tilemap XZY |

### 2.8 Vẽ hệ lớp sâu `MVP`

Luật, số từng lớp và mật độ theo khu ở [do-sau-thi-giac.md](do-sau-thi-giac.md). Mục này chỉ nói cách vẽ. Trạm và cảng không có lớp sâu.

| Việc | Cách làm | Nhãn |
|---|---|---|
| Sorting Layer | Từ dưới lên: Nền trời, L4, L3, L2, L1, L0, Overlay. Bóng nằm cuối L2 và L3, sàn nằm đầu L1 | PROPOSED |
| Đặt lớp | Mỗi lớp một GameObject cha ở đúng độ cao Y. Sprite cùng góc camera | PROPOSED |
| Parallax | Mỗi khung dịch GameObject cha thêm (1 - hệ số) nhân độ dời camera trên XZ. Camera orthographic tự nó không có parallax | PROPOSED |
| Material | Mỗi lớp một material dùng chung một shader sprite, bốn tham số `_Blur`, `_Saturation`, `_Contrast`, `_Brightness`, cộng tint sương. Số lấy từ LayerVisualProfile | PROPOSED |
| Nhòe | Bake vào sprite hoặc nhòe trong shader. Dev đo rồi chọn cách rẻ hơn | TBD-MAP-01 |
| Viền sau L0 | Vẽ nét thêm một lượt bằng stencil hoặc layer vẽ sau L0 | PROPOSED |
| Sinh vật cảnh | Sprite Driftlife tô bóng đen, chạy theo đường có sẵn. Không collider, không AI, không ở layer Targetable, không gửi mạng, mỗi máy tự chạy từ seed cảnh | PROPOSED |
| Công tắc debug | Tắt từng lớp, in phần trăm màn bị L0 che | PROPOSED |

**Ngân sách vẽ:**

| Mục | Mức | Nhãn |
|---|---|---|
| Vật L1 có bóng động mỗi cảnh | khoảng 40 | PROTOTYPE, con số dự tính, chưa đo |
| Draw call và thời gian vẽ mỗi khung cho năm lớp | chưa có số | TBD-MAP-01. Dev đo trên cảnh graybox đủ năm lớp ở máy yếu nhất định hỗ trợ rồi đặt trần |
| Số material của lớp sâu | một material mỗi lớp | PROPOSED, để gộp lệnh vẽ theo lớp |
| Sprite của L2 đến L4 | chung một atlas mỗi khu | PROPOSED |

**Cổng đo ảnh:** `demo-gameplay/do-do-noi-lop.py` đo mật độ cạnh và tương phản của L2 đến L4 so với L1 theo trần ở [do-sau-thi-giac.md](do-sau-thi-giac.md) mục 4.4. Hiện chỉ chạy trên ảnh demo. Có build thì chụp ba ảnh cùng một cảnh bằng culling mask (chỉ lớp sâu, chỉ L1, chỉ nền trời) rồi đưa vào cùng script.

### 2.9 Sinh map theo seed `MVP`

Luật nội dung map ở [map.md](map.md). Mục này là các bước máy phải làm (PROPOSED I-CFG-03).

45. **Seed:** host tính seed theo luật 18b lúc cả nhóm Ready, gửi seed cho mọi máy. Mỗi máy tự dựng map. Bộ sinh dùng bộ số ngẫu nhiên riêng, không dùng `UnityEngine.Random` chung và không phụ thuộc thứ tự khung hình.
46. **Các bước:** đặt Landmark và khung cố định, nối đường, ghép chunk, kiểm đi lại được, đặt nội dung theo spawn marker của từng nhóm, đặt hazard, rồi kiểm lần cuối.
47. **Kiểm lần cuối.** Không đạt thì thử seed phụ kế tiếp, tối đa 20 lần (PROPOSED, bản web đang dùng), hết lượt thì dùng map dựng tay:
   - Từ mọi mục tiêu bắt buộc có đường tới Recovery Corridor, không cần dụng cụ nào người chơi chưa có (V-010).
   - Hazard trên đường chính có đường tránh thật, đủ rộng cho nhân vật (LOCKED D-EXP-53, V-011).
   - Nội dung không dồn hết vào một góc, không có vùng trống quá lớn (V-012).
48. **Đối chiếu giữa các máy:** dựng xong, mỗi máy gửi mã hash của bố cục. Lệch với host thì không vào chuyến, ghi lỗi và về trạm, pha chưa bị tính (PROPOSED).
49. **Trong chuyến:** không sinh lại tài nguyên hay Driftlife (REFERENCE K8). Host gửi phần đã đổi, ví dụ node đã vỡ.
50. **Qua chuyến sau:** Landmark đã biết giữ trên bản đồ, phần động dựng lại (LOCKED D-EXP-49). Vùng đã mở sương cũng giữ mãi trong ván, sáng y như lúc vừa mở (LOCKED, Lead 2026-12-29, GD-170). Bản đồ map nhánh dựng tay giữ hết.

```mermaid
flowchart TD
  A[Host tính seed từ thế giới, ngày, pha] --> B[Đặt Landmark và khung cố định]
  B --> C[Ghép chunk, đặt nội dung, đặt hazard]
  C --> D{Kiểm đường về, đường tránh, độ phủ}
  D -->|Đạt| E[Gửi seed, các máy cùng dựng]
  D -->|Không đạt, chưa đủ 20 lần| B
  D -->|Hết 20 lần| F[Dùng map dựng tay]
  F --> E
  E --> G{Hash các máy khớp host}
  G -->|Khớp| H[Vào chuyến]
  G -->|Lệch| I[Ở lại trạm, ghi lỗi, không mất pha]
```

- Bản greybox dùng lưới 12 x 14, có 144 ô nằm trong hình dáng map (PROPOSED I-C1-01, `map.md` 3.1). Bộ mẫu chunk và map dựng tay thay thế là TBD-07, TBD-C1-02.
- Map nhánh dựng tay, không dùng bộ sinh. Chỉ tài nguyên thường trong đó sinh theo seed.

## 3. Tham số

Số cân bằng ở Master Config. Bảng này là số của mạng và công cụ. Số camera ở mục 2.6.

| Tham số | Khởi điểm | Khoảng an toàn | Tăng thì | Giảm thì | Nhãn, nguồn |
|---|---|---|---|---|---|
| Gửi vị trí người chơi | 20 lần mỗi giây | 15 đến 30 | Mượt hơn, tốn băng thông | Giật | PROPOSED, chỉnh khi chọn thư viện mạng |
| Trễ nội suy | 100 ms | 50 đến 150 | Mượt, hình trễ | Giật khi mất gói | PROPOSED |
| Gửi trạng thái Driftlife | 10 lần mỗi giây | 5 đến 20 | Bám sát hơn, tốn băng thông | Tether khó bám trên máy khách | PROPOSED, đo cùng TBD-12 |
| Phát hiện mất kết nối | 4 giây không có gói | 3 đến 5 | Ít báo nhầm | Phát hiện nhanh | PROPOSED |
| Dung sai kiểm tốc độ | 15% trên tốc độ tối đa cộng lực ngoài | 10 đến 25% | Ít kéo giật | Chặt hơn | PROPOSED |
| Thời hạn host trả lời một giao dịch | 250 ms | 150 đến 500 | Chịu mạng kém | Phản hồi nhanh | PROPOSED |
| Giữ chỗ khi mất kết nối | 15 giây | 10 đến 30 | Dễ vào lại | Đồng đội ít phải chờ | LOCKED P-GDM-07, TBD-06 |
| Số lần giữ chỗ mỗi người mỗi chuyến | 1 | 1 đến 2 | Tha thứ mạng kém | Chặn rút mạng để dừng ngạt | PROPOSED |
| Số người tối đa | 4 | cố định | | | LOCKED C1 |
| Số lần thử sinh map | 40 | từ 1 | Ít phải dùng map dựng tay, chờ lâu hơn | Vào chuyến nhanh | REFERENCE, MapLayout |
| Ghi lưu lỗi liên tiếp thì báo | 3 lần | cố định | | | PROPOSED |

## 4. Trường hợp biên

| Tình huống | Xử lý |
|---|---|
| Hai người cùng nhặt một món trong cùng một khung | Yêu cầu tới host trước được nhận, người sau tay trống, món không nhân đôi |
| Mạng gửi lại yêu cầu nâng cấp | Cùng mã giao dịch thì trả kết quả cũ, không trừ lần hai |
| Host rớt giữa lúc chia Oxy | Phiên kết thúc, về điểm lưu gần nhất (luật 17) |
| Người cho Oxy rớt mạng khi đang chia | Lượng chuyển về 0 nên đồng hồ ngạt của người kia chạy tiếp |
| Cả nhóm chết cùng lúc | Kết toán từng người, mỗi người giữ 1 đơn vị, rồi về trạm |
| Người cuối thoát đúng lúc đồng đội hết 12 giây ngạt | Host xử theo thứ tự nhận được, mỗi người một kết quả, chỉ kết toán khi cả hai đã có kết quả |
| Hai người dùng hai lối thoát khác nhau | Hợp lệ. Chuyến kết thúc khi người sau thoát |
| Người đang kéo buồng ngủ đông mất kết nối | Buồng nằm lại tại chỗ, người khác kéo tiếp được |
| Cargo đầy đúng lúc bắt xong | Kết quả là TBD-12. Đề xuất: mẫu nằm tại chỗ như đồ rơi, không mất |
| Khách rớt giữa Giờ giao thương khi đang cầm món | Món về khay Fabricator, người khác lấy được (PROPOSED) |
| Máy khách khác phiên bản config | Từ chối ở bước vào, hiện hai số phiên bản |
| Map trên máy khách khác host | Hash bố cục lệch, không vào chuyến (luật 48) |
| File lưu hỏng khi mở | Mở `.bak`, báo lùi về điểm lưu trước (luật 20) |
| Thoát game giữa chuyến rồi mở lại | Mất đồ chuyến dở, pha đã dùng (luật 18c) |
| Thoát game giữa Giờ giao thương | Về trạm, pha Tối tính là đã dùng, nguyên liệu đã nạp bị mất. Tally, RP và thành phẩm của phần đã chơi không được ghi (LOCKED P-GDM-14) |

## 5. Ràng buộc

| Ràng buộc | Lý do |
|---|---|
| Băng thông không phải nút thắt ở 4 người | Vị trí 3 người khác, 20 lần mỗi giây, cỡ 30 byte một gói là dưới 10 KB mỗi giây. Ước tính, chưa đo và chưa tính Driftlife |
| Sinh map phải cho cùng kết quả trên mọi máy | Cùng seed, cùng phiên bản config, bộ số ngẫu nhiên riêng |
| Host xử vật lý của Driftlife và vật kéo theo nhịp cố định | Kết quả không đổi theo tốc độ khung của từng máy |
| Từ 2 người không có tạm dừng toàn cục | C7. Mở menu ngoài không gian vẫn hao Oxy |
| Lớp hình không ảnh hưởng luật | Tắt hết L0, L2, L3, L4 thì kết quả với cùng seed không đổi (LOCKED D-MAP-01) |

## 6. Yêu cầu cho engineer

### 6.1 Máy chấm có sẵn

| Lệnh | Làm gì |
|---|---|
| `node projects/game-moi/tools/validate-gdd.mjs` | Kiểm chéo ID, tên, mã đã gỡ, từ đã bỏ, mã quyết định trong mọi GDD và TSV. Thoát 1 khi có lỗi. Danh sách kiểm ở `tools/README.md` |
| `node projects/game-moi/tools/selftest.mjs` | Tự kiểm mọi tool |
| `node projects/game-moi/tools/xuat-event-tracking.mjs` | Sinh tab Event Tracking từ bảng mục 2.4 |

### 6.2 Việc kỹ thuật tiếp theo, chưa làm

| Việc | Xong khi | Mã |
|---|---|---|
| Bộ nhập config, manifest, hash | Theo [master-config.md](master-config.md) mục 6 | TBD-01, TBD-02 |
| Khung giao dịch dùng chung | Gửi lại 1000 yêu cầu trùng mã, kho không lệch một đơn vị | V-041 |
| Bộ sinh map và bộ kiểm | Chạy nhiều seed, mọi map đạt luật 47, ghi tỉ lệ phải dùng map dựng tay | TBD-07, TBD-C1-02 |
| Bản thử Plasma Tether qua mạng | Người chơi khách bắt được Driftlife ở độ trễ 100 ms mà không thấy lệch | TBD-12 |
| Sim chuyến, combat, phiên bán, cả chương | Chạy theo số của Master Config, có seed, có ca tính tay, so với playtest | TBD-32 |

Chỉ được trích số từ `tools/ket-qua/sim-chuong-1.md`, kèm chữ "phép tính trên mô hình". Số sim trước 22/12 không dùng làm bằng chứng (P-GDM-06).

### 6.3 Chọn thư viện mạng

Đề xuất **Netcode for GameObjects** với Unity Services Multiplayer (PROPOSED). Nhóm Dev quyết, bảng dưới để cân. Chi phí Relay dài hạn chưa tính.

Kiểm giá và giấy phép trên trang chính thức trước khi chọn.

| Lựa chọn | Hợp với game này vì | Cần cân |
|---|---|---|
| Netcode for GameObjects, Unity Relay, Lobby | Của Unity, có relay vượt NAT sẵn | Relay và Lobby trả theo lượng dùng, game bán đứt vẫn tốn tiền lâu dài |
| Mirror | Mã nguồn mở, cộng đồng lớn, có transport cho Steam | Tự lo relay hoặc dùng của Steam |
| FishNet | Mã nguồn mở, có sẵn dự đoán phía máy khách | Cộng đồng nhỏ hơn, tự lo relay |
| Photon Fusion | Có relay và dự đoán sẵn, làm nhanh | Trả theo số người online cùng lúc suốt đời game |
| Steam Networking Sockets làm transport | Relay và mời bạn của Steam, không thêm phí khi bán trên Steam | Gắn với Steam, đa nền tảng cần thêm một lớp |

Ba câu Dev cần trả lời trước: có bán ngoài Steam không, có chơi chéo nền tảng không, ai trong 4 Dev đã làm co-op Unity.

## 7. Art, UI, audio

- UI: trạng thái mạng của từng đồng đội (ổn, trễ, đang giữ chỗ), màn chờ khi vào giữa chuyến, màn xem đồng đội, thông báo host thoát, thông báo lệch phiên bản. Vị trí do [ux-ui.md](ux-ui.md) đặt.
- Từ chối giao dịch phải nói lý do bằng một dòng ngắn, ví dụ "Vật liệu vừa được dùng".
- Audio: một tiếng khi đồng đội mất kết nối và một tiếng khi vào lại (PROPOSED).

## 7b. Cảm giác

- Bấm là thấy phản hồi trên máy mình trong khung kế tiếp, không chờ host.
- Lùi lại phải hiếm. Khi có, món đồ biến mất gọn kèm lý do, không nhảy hình.
- Người đang cứu đồng đội phải thấy đồng hồ ngạt dừng thật, không giật qua lại giữa dừng và chạy.

## 8. Đo và nghiệm thu

| Tiêu chí | Cách đo | Cần build |
|---|---|---|
| Tool tự kiểm đạt | `selftest.mjs` thoát 0 | Không |
| GDD sạch | `validate-gdd.mjs` thoát 0 | Không |
| Bảng sự kiện và tab khớp nhau | `xuat-event-tracking.mjs --kiem` thoát 0 | Không |
| Không nhân đôi loot | Hai người cùng nhặt một món 1000 lần, đúng một người nhận mỗi lần | Có |
| Giao dịch chịu được mạng xấu | 100 lần nhặt, chế, giao với gói bị lặp và mất, tổng tài sản không đổi | Có |
| Đồng hồ ngạt đúng | Người cho giữ phím nhưng Oxy đã cạn: đồng hồ người kia phải chạy | Có |
| Kết toán một lần | Hai người thoát hai lối cách nhau dưới 1 giây, kho cộng đúng một lần mỗi người | Có |
| Giữ chỗ | Vào lại trong 15 giây đủ đồ. Quá 15 giây còn 1 đơn vị | Có |
| Thoát giữa chuyến | Mở lại thấy pha đã dùng, kho như trước chuyến | Có |
| Lưu an toàn | Tắt nguồn giữa lúc ghi, mở lại được bản trước | Có |
| Map giống nhau | 100 seed, hash bố cục khớp giữa hai máy | Có |
| Đòn từ ngoài màn | Tỉ lệ `player_hit` có `source_on_screen` sai không quá 5% (PROTOTYPE) | Có |
| Báo trước trong màn | `hazard_warn` có `on_screen` đúng từ 90% (PROTOTYPE) | Có |
| Đọc được nhân vật ở Zmax | Nhân vật còn 60 px ở 1080p (Zmax 9, bằng 63% cỡ 95 px ở Zmin), người chơi chỉ đúng mình trong ảnh chụp | Có |

## 9. Lệch tham chiếu

| Dave the Diver | The Novent | Vì sao |
|---|---|---|
| Chơi một mình | Co-op online, host nắm quyền | Co-op là một cách chơi chính (C1) |
| Theo lời người chơi, có thể lưu trước khi lặn rồi nạp lại để thử | Tự lưu, đánh dấu pha đã dùng ngay lúc xuất phát | Thử lại miễn phí làm mất rủi ro của chuyến đi |

## 10. Câu hỏi mở

| Câu hỏi | Phương án đề xuất | Ai trả lời, mã |
|---|---|---|
| Thư viện mạng nào | Bảng 6.3 | Dev |
| Host thoát có chuyển host không | Không. Chỉ xem lại nếu thư viện chọn có sẵn | Dev, GDM |
| Vắng người thì giữ món nào khi thất bại | Host tự lấy món có giá trị nội bộ cao nhất, vật nhiệm vụ không tính | TBD-06 |
| Hai người cùng bắn, ai được mẫu | Người đang giữ Tether lúc bắt xong. Không ai giữ Cargo của người khác | TBD-12 |
| Thoát game giữa Giờ giao thương có được thử lại không | Không. Pha Tối tính là đã dùng, nguyên liệu đã nạp bị mất | Đã chọn, P-GDM-14 |
| Trần draw call cho năm lớp | Đo trên graybox rồi đặt | TBD-MAP-01 |
| Có bù tốc độ khi bay dọc màn không | Không bù, xem lại sau playtest | GDM |

## Co-op

Phần co-op của file này nằm ở mục 2.2 đến 2.3 (quyền, giao dịch, rời phiên) và 2.5 (Giờ giao thương). Không luật kỹ thuật nào cần đúng một số người. Chơi một mình dùng cùng đường xử lý: máy đó vừa là host vừa là người chơi, tạm dừng được, và Oxy về 0 là thất bại ngay (LOCKED D-EXP-06).

## Lịch sử thay đổi

| Ngày | Thay đổi | Lý do | Ai |
|---|---|---|---|
| 2026-11-20 | Bản đủ đầu tiên: schema, đồng bộ co-op, Event Tracking, máy chấm | GD-030 | gd-tech |
| 2026-11-20 | Sửa theo QA GD-031 vòng 1: luật rời phiên và mất kết nối theo C10, bỏ điểm lưu tạm theo K23, thêm mục 2.3b trường file save và ghi an toàn, bảng quyền thêm xác nhận, bộ đếm ngày, vật kéo, trao đồ, hazard, Giữ chỗ. Định nghĩa N theo ngữ cảnh, luật slot. Schema thêm ItemGroupData, ShopEntryData, EnemyData (gộp DL và WD), ClueData, ItemInstance, trường thiếu ở tàu, boss, dải, hazard, map nhánh, nâng cấp một hệ ID UPG. Nguồn chuẩn là markdown trong repo. 18 sự kiện mới gồm nhóm Net, trường chung session_id và play_seconds_total. Tham số mạng, tiêu chí co-op và lưu, cột chi phí netcode | `qa/GD-031-ky-thuat.md` | gd-tech |
| 2026-11-20 | Sửa theo QA GD-031 vòng 2: bỏ câu kết luận sim, chỉ trỏ file kết quả. `ItemGroupData` thành MVP. Thêm giá lồng theo loài ở `ItemData`, cấu trúc `OrderInstance`, `OrderLine`. Định nghĩa tài khoản của mã slot. 64 sự kiện, sự kiện UX đánh số từ 65. Mô tả validator và exporter theo nguồn markdown | `qa/GD-031-ky-thuat.md` | gd-tech |
| 2026-11-20 | Đợt 4 theo khung sửa lần 5: K23 ba điểm tự lưu (sau chuyến, sau giờ giao thương, lúc ngủ) và seed bố cục theo ngày và số thứ tự chuyến (luật 18, 18b), host thoát về điểm lưu gần nhất (C10), host chặn trao và thả đồ khi ngạt (K27), host giữ trần Oxy hồi từ vật tiêu hao (K26). Sim chuyến áp trần K26. Validator thêm kiểm Sundering và chữ chờ GDM | `briefs/dot4-gdm-chot-sau-qa.md`, log 62 đến 75 | gd-tech |
| 2026-11-20 | Sửa nhẹ vòng cuối V1 đến V6: biên file save hỏng, trường vật tiêu hao ở `ItemData`, `dongChuong` ở `StoryBeatData`, `AreaData` cho A01 đến A05, sự kiện save_written và save_failed, câu hỏi mở Giữ chỗ về trạng thái đề xuất | `qa/GD-031-ky-thuat.md` vòng cuối | gd-tech |
| 2026-11-20 | Đợt 9 (GD-054): giờ giao thương theo khung Dave. Sim giờ giao thương viết lại (N người chia việc, quét số tàu và cửa neo, 3 kiểu danh mục, bơm khí). Mục 2.5 mới. Sự kiện giờ giao thương 30 đến 37 viết lại, thêm 72 và 73. Schema ShipTypeData, dữ liệu động của giờ giao thương đổi sang thùng, danh mục | Lead chốt giờ giao thương theo khung Dave | gd-tech |
| 2026-11-20 | Đợt 9 vòng 2 (GD-054): sim nối giaThung của gd-economy, độ gọi nhân hệ số hàng hay gọi (luật 24), Tàu vội chỉ gọi băng và khoáng, bơm khí 50% lúc cập (luật 28), giờ giao thương 300 giây (luật 34), giờ giao thương đầu (luật 67). So sánh cửa neo hiện hành, 4 cửa, 3 cửa thùng 1 giây. Mục đo: 6 kiểu danh mục, Tàu vội, đồ Trái Đất và đơn đặt trước. Khóa PortTuning cập nhật | Lead chốt giờ giao thương, gd-quan sửa luật | gd-tech |
| 2026-11-23 | Sửa câu văn theo đánh giá humanizer (production/reports/2026-11-23-humanizer-gdd.md): bỏ lịch sử trong thân luật, phủ định thừa, câu chốt lặp. Không đổi luật, số, ID | Đánh giá humanizer | GDM |
| 2026-11-23 | GD-074 (đợt 10, Lead chốt Art top-down 45 độ): thêm mục 2.6 và 2.7 camera, dựng 3D với asset 2D, thứ tự vẽ, che khuất, camera co-op. Đổi trường vị trí khoang trên RoomData sang `viTriMatBang`. Sự kiện 53 thêm `on_screen`. Luật 43: camera giờ giao thương cố định ở tâm cảng, đã kiểm với 2.6b. Luật 40b: ngắm chuột vào sprite cao (L, boss) quy về tâm hitbox trên XZ. Không đổi luật chơi, số GDD | Lead chốt Art 2026-11-23 | gd-tech |
| 2026-11-23 | Theo rà chéo Sheet nhóm C (qa/2026-11-23-ra-cheo-C.md): tally_gain nguồn ship đổi thành preorder, tham số lưu đổi sang tiếng Anh save_point, attempt. Không đổi luật | Đánh giá humanizer | GDM |
| 2026-11-23 | Lead chốt "Thoát giữa chuyến vẫn tính là một chuyến": thêm luật 18c (ghi nhanh `soChuyenDaDi` lúc qua cửa khí), làm rõ luật 17, 18, 18b, thêm giá trị `trip_start` cho `save_point` của `save_written`, sửa dòng thử host thoát. Không đổi luật khách rời (C10) và số khác | DECISIONS 2026-11-23 | gd-tech |
| 2026-11-23 | Mục 9: thêm dòng so cách lưu của Dave (A5 lời người chơi, A6 chưa kiểm) với luật 18, 18c, 19, 20. Không đổi luật | Lead giao sửa 8 chỗ lệch mục 9 (production/reports/2026-11-23-teardown-dot12.md) | gd-research |
| 2026-12-20 | Đợt 11 camera isometric và lớp sâu (Lead chốt): mục 2.6 viết lại cho Rotation (45, 45, 0): trục màn hình, công thức chiếu px, luật 36b bóng theo khoảng cách và vạch thả (thay bóng giả), luật 37 sort theo -(X + Z), luật 38 tile thoi, luật 40 lớp 0 che thật + viền slot + dấu nguồn đòn (dither chỉ còn cho vật cao lớp 1), 40b ngắm bỏ qua lớp 0, luật 41 đến 43 hộp bao theo trục màn (u, v) và vùng nhìn tính lại (12,57 x 10,0 u theo X, Z), cảng 14,03 u có điều kiện L + S <= 20 u và cách gỡ dời tâm 2,98 u. Bảng tham số, mục 2.7 cập nhật, mục 2.8 mới hệ lớp sâu. Không đổi luật chơi và số GDD | Lead chốt 2026-12-20 | gd-tech |
| 2026-12-20 | Đợt 11b sửa QA và môi trường đa dạng: L3 luật 43 ghi hướng hàng cảng chưa chốt (log GDM 124), giữ phép tính hai phương án. L11 ghi lề dọc là tổng hai phía. Mục 2.8 thêm bảng trần nén thị giác theo lớp, cách làm Unity (4 tham số shader theo lớp), cổng đo ảnh 20% và 22%, việc chuyển cổng sang build, và cách dựng thiên thạch và sinh vật cảnh. Không đổi số có nguồn | QA đợt 11, Lead xem ảnh v5 2026-12-20 | gd-tech |
| 2026-12-20 | Lead chốt hướng hàng quầy tới cửa neo "ngang màn như UI-40" (đường chéo +X -Z): luật 43 chỉ giữ phương án này, tính lại khung (14,03 x 108 = 1515 px, lề 1,87 u mỗi bên, S <= 14,14 u), bỏ cách dời tâm 2,98 u và bám người, thêm ghi chú dev Tilemap con xoay Y 45 độ cho cánh cảng. Không đổi số có nguồn | Lead chốt 2026-12-20, log GDM 124 | gd-tech |
| 2026-12-20 | Đợt 12 Sơ cứu (Lead chốt): thêm sự kiện 74 player_first_aid_start và 75 player_first_aid_end như Event Tracking.tsv, sự kiện 15 player_oxy_share chỉ còn Chia Oxy cho đồng đội còn tỉnh, bảng quyền (host nhận Sơ cứu và chia nửa Oxy). Sim chuyến: được cứu thì Oxy người Ngạt bằng nửa Oxy người cứu (thay `oxyThoatNgat` 30), thêm giữ F 3 giây, Oxy người cứu [GIẢ ĐỊNH] 60% bình. Không đổi số khác | Lead chốt 2026-12-20 | gd-tech |
| 2026-12-23 | Đợt 14, viết lại theo gói bàn giao 2026-12-22: bỏ schema viết riêng (chuyển sang `master-config.md`), bỏ khung giờ giao thương kiểu Dave và Sơ cứu, thêm giao dịch nguyên tử, chia Oxy liên tục, khai thác chung, xem đồng đội, kết toán một lần, đồng bộ Fabricator, sinh map theo seed. Hạn chuyến đổi từ số chuyến sang pha. Phần lớp sâu rút gọn, số chuyển sang `do-sau-thi-giac.md`. Event Tracking viết lại còn 84 sự kiện. Bỏ mục Điểm tự quyết và Phản biện khung. Sim cũ hết hiệu lực | `briefs/dot14-theo-goi-2212.md`, GD-SRC-01 | gd-tech |
| 2026-12-23 | GD-092: mục Slot, người vào sau lấy nhân vật trống theo thứ tự Việt, Niamh, Jonas, Mei thay cho slot trống thấp nhất | DECISIONS 2026-12-23 | Tech Lead |
| 2026-12-24 | Sinh map thử tối đa 40 lần, greybox dùng 6 x 4 chunk | `map.md` mục 3.1, 3.8 | gd-world |
| 2026-12-24 | Greybox dùng 12 x 8 chunk | `map.md` mục 3.1 | gd-world |
| 2026-12-24 | Lead chốt camera size 6,5 thay 5 sau khi bay thử bản web: luật 35, 36, 38, 43, bảng Zmin và tầm nhìn, yêu cầu Artist tính lại theo 83 px mỗi u trên màn. Quy cách vẽ asset 108 px mỗi u không đổi. Luật 41, 42 và Zmax 9 giữ nguyên | DECISIONS 2026-12-24 | gd-tech |
| 2026-12-24 | Lead chốt nhân vật người chơi là model 3D, asset khác 2D: luật 34, 36, 37, 40, 40b, mục 2.7 sửa, thêm luật 36c (ghép model qua RenderTexture, cỡ trên màn, ca thử che) nhãn PROPOSED. Không đổi va chạm | DECISIONS 2026-12-24 | gd-tech |
| 2026-12-24 | Niamh cao 0,94 u, ra 78 px trên màn 1080p | Lead lấy bản hình mới, `ho-so-nhan-vat.md` | GDM |
| 2026-12-24 | Luật 43: cảng đặt theo trục X, Z, bỏ GameObject xoay Y 45 độ, điều kiện vừa một màn là dài cộng sâu không quá 21 u | Lead chốt xoay chéo cảng | GDM |
| 2026-12-24 | Camera ngoài không gian, trạm và Cinder size 5,7 thay 6,5 (PROPOSED), cảng giữ 6,5, trượt theo Rifle tối đa 2 u (2.6 và các chỗ dẫn) | Lead: "nhân vật giờ lại hơi nhỏ" | gd-tech |
| 2026-12-25 | GD-116: camera trượt theo Plasma Rifle vừa đủ thấy cuối tầm, tối đa 4 u thay 2 u (luật 35, PROPOSED) | Tầm 11 u vượt mép trên và mép dưới 8,06 u | gd-combat |
| 2026-12-28 | GD-144: Jonas và Mei là model 3D trong MVP | Lead 2026-12-28, DECISIONS | gd-character |
