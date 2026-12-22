# GDD hệ thống: Master Config (dữ liệu, công cụ chỉnh số, đường vào Unity)

Vai giữ: gd-tech. Cập nhật 2026-12-23, đợt 14. Bản đọc của `config/Master-Config-Specification.md` cho GD, Dev và Art. Muốn tra từng trường thì mở `config/FieldRegistry.csv`, file này không chép lại.

## Tóm tắt

Master Config là nơi giữ mọi con số của game: Oxy, giá, sát thương, thời gian chế, số tàu. GDD nói luật chạy thế nào, Master Config nói luật đó đang dùng số bao nhiêu. GD chỉnh số trên Google Sheet hoặc Config Editor, máy kiểm lỗi, người duyệt xem phần thay đổi, rồi mới xuất một bản JSON không sửa được nữa cho Unity đọc.

Nhờ vậy đổi giá một món không cần sửa code, và khi playtest có người báo lỗi thì biết đúng bản số nào đang chạy.

## Hiện hành

| Mục | Giá trị | Nhãn | Nguồn |
|---|---|---|---|
| Nơi nhập số | Google Sheets và Config Editor riêng | LOCKED | GD-CONFIG-01 |
| Thứ Unity đọc | Bản chụp JSON đã publish, không đọc Google Sheets khi chơi | LOCKED | GD-CONFIG-01 |
| Cách viết ngược từ Editor lên Sheet có kiểm revision | Theo mục 2.1 | PROPOSED | I-CFG-01 |
| Màn mặc định cho GD | Focus Editor: ít trường, tên dễ hiểu, ẩn ID và schema | LOCKED | GD-CONFIG-02 |
| Số bảng, số trường | 129 bảng, 1347 trường, 8 nhóm CFG | PROPOSED | `config/TableRegistry.csv` |
| Số giá trị tham chiếu | 175 | theo nhãn từng dòng | `config/ReferenceValues.csv` |
| Số quy tắc kiểm | 42 (V-001 đến V-042) | PROPOSED | `config/ValidationRules.csv` |
| Bảng lớp sâu, bóng, che khuất | 5 bảng, nằm ngoài 129 bảng trên | theo nhãn từng dòng | `config/VisualDepth.csv`, TBD-MAP-04 |
| Bộ nhập vào Unity, sim production | Chưa có | TBD | TBD-01, TBD-32 |

Phạm vi MVP: kiến trúc và schema dựng đủ cho năm chương, nhưng chỉ điền dữ liệu thật cho chương 1. Giới hạn của MVP là Art, không phải hệ thống (GD-SCOPE-01).

## 1. Mục đích

- **GD** chỉnh cân bằng mà không chờ Dev, và thấy ngay số nào là luật đã chốt, số nào mới là số thử.
- **Dev** có một hợp đồng dữ liệu cố định để viết code đọc, không phải đoán tên trường.
- **Art** biết nội dung nào đang hoạt động, nội dung nào mới là chỗ giữ, để không làm asset sớm.
- **QA** đối chiếu được build với đúng một phiên bản số.

## 2. Luật

### 2.1 Đường đi của một con số `MVP`

```mermaid
flowchart LR
  A[Google Sheet Master Config] --> B[Config Editor tạo bản nháp]
  B --> C[Máy kiểm: 42 quy tắc]
  C -->|Có Error hoặc Critical| B
  C --> D[Mô phỏng]
  D --> E[Người duyệt xem phần thay đổi]
  E --> F[Publish bản JSON không sửa được]
  F --> G[Unity nhập, host chạy]
  B -->|Viết ngược, có kiểm revision| A
  G --> H[Dữ liệu playtest]
  H --> B
```

1. **Bắt đầu:** GD mở một bản nháp từ một revision cố định của Sheet. Bản nháp không ảnh hưởng game đang chạy. PROPOSED I-CFG-01.
2. **Kiểm:** Editor kiểm kiểu dữ liệu, ID, liên kết, rồi kiểm nghĩa (luật khóa, công thức vòng lặp, đường tiến trình). Có lỗi mức Error hoặc Critical thì không publish được. Warning thì người duyệt phải ghi đã xem. PROPOSED, `config/ValidationRules.csv`.
3. **Mô phỏng:** chạy thử với nhiều kiểu người chơi và cùng bộ seed để so trước và sau. Kết quả chỉ để tham khảo, tool không tự sửa số. PROPOSED I-CFG-21.
4. **Publish:** xuất bản chụp có số phiên bản và mã hash. Bản đã publish không sửa, muốn đổi thì publish bản mới. LOCKED GD-CONFIG-01.
5. **Kết thúc:** Unity nhập bản chụp. Trong lúc chơi game không gọi Google Sheets và không chạy công thức của Sheets. LOCKED GD-CONFIG-01.
6. **Trường hợp đặc biệt:** Sheet đã bị người khác sửa trong lúc bản nháp mở thì Editor hiện so sánh ba bên (bản gốc, bản nháp, bản trên Sheet) và chờ người chọn, không tự ghi đè. PROPOSED I-CFG-01, V-005.

Ví dụ: "Tôi thấy Driftmoth chết quá nhanh nên không kịp bắt. Tôi mở Driftmoth trong Focus Editor, tăng HP, bấm kiểm. Máy báo Warning vì ngưỡng 3 sao giờ khó đạt hơn. Tôi xem lại, chấp nhận, gửi duyệt. Bản số mới vào build sau, bản cũ vẫn còn để quay lại."

### 2.2 Tám nhóm CFG `MVP`

Mỗi nhóm là một mảng dữ liệu. GDD hệ thống giữ luật, bảng CFG giữ số cho luật đó.

| Nhóm | Bảng, trường | Để làm gì | Bảng chính | GDD tương ứng |
|---|---|---|---|---|
| CFG-01 Nền tảng | 7, 61 | Điều kiện, đường cong, hiệu ứng, ghi đè, phiên bản. Các nhóm khác dùng lại | ConditionDefinition, CurveDefinition, CurvePoint, EffectDefinition, OverrideRule, ConfigManifest, SchemaField | File này |
| CFG-02 Người chơi và sinh tồn | 10, 96 | Di chuyển, Dash, Oxy, ngạt, cứu đồng đội, đường thoát, kéo vật nhiệm vụ | PlayerMovement, DashProfile, OxygenProfile, OxygenConsumable, OxygenCache, PlayerRescueProfile, ExtractionProfile, TowProfile, ExpeditionRules | [nguoi-choi.md](nguoi-choi.md) |
| CFG-03 Map | 13, 141 | Zone, chunk, Landmark, điểm sinh, hazard, minimap, hệ số co-op theo nhóm nội dung | ZoneDefinition, ChunkDefinition, MapLayout, Landmark, SpawnProfile, SpawnEntry, SpawnScalingProfile, HazardProfile, NavigationProfile | [map.md](map.md) |
| CFG-04 Driftlife, combat, trang bị | 29, 320 | Loài, HP, cân nặng, AI, đòn, điều kiện bắt, sao, boss, vũ khí, dụng cụ, đạn, node và container | CreatureDefinition, CreatureStats, CaptureProfile, QualityProfile, AttackPattern, BossDefinition, EquipmentLevelStats, StasisProfile, ResourceNode, SalvageContainer | [combat-driftlife.md](combat-driftlife.md), [vat-pham.md](vat-pham.md) |
| CFG-05 Vật phẩm, công thức, nâng cấp | 15, 131 | Vật phẩm và kg, bảng loot, công thức, các bậc nâng cấp, bảo vệ vật nhiệm vụ | ItemDefinition, LootTable, RecipeDefinition, Ingredient, UpgradeTrack, UpgradeLevel, SuitStats, CargoStats, QuestProtection | [vat-pham.md](vat-pham.md), [kinh-te-tien-trinh.md](kinh-te-tien-trinh.md) |
| CFG-06 Trạm và Shop | 15, 174 | Pha trong ngày, khoang, sửa chữa, người sống sót, Shop, các giai đoạn động cơ | DayPhase, DailyRules, ModuleDefinition, RoomDefinition, Repair, NPCDefinition, ShopCatalog, ShopEntry, EngineStage | [tram-va-cang.md](tram-va-cang.md), [cot-truyen.md](cot-truyen.md) |
| CFG-07 Giờ giao thương | 28, 285 | Phiên bán, menu, Fabricator, tàu, bảy hoạt động, dịch vụ, tip, uy tín, Hạng cảng | TradeSession, Menu, Fabricator, TradeProduct, Ship, DemandProfile, ServiceProfile, PatienceProfile, Reputation, PortRank | [tram-va-cang.md](tram-va-cang.md) |
| CFG-08 Kinh tế và tiến trình | 12, 139 | Tally, giá, chương, mốc, mục tiêu thời lượng, kịch bản mô phỏng, danh sách quy tắc kiểm | Currency, PriceProfile, ChapterDefinition, Milestone, Objective, EconomyTarget, SimulationScenario, ValidationRule | [kinh-te-tien-trinh.md](kinh-te-tien-trinh.md), [cot-truyen.md](cot-truyen.md) |

- Bốn bảng Crew (CrewDefinition, CrewRecruitment, CrewSalary, CrewSkill) nằm trong CFG-07 nhưng là Sau MVP. Bảng có sẵn trong schema, không có dòng hoạt động (LOCKED D-TRADE-35).
- ChapterBudget, CoopEconomyTarget, EconomyTarget, PlayerBehavior, ResourceBalance, SimulationScenario, ValidationRule và SchemaField chỉ phục vụ công cụ thiết kế. Game không đọc các bảng này để chặn hay dẫn người chơi.
- Config chỉ chứa định nghĩa. HP hiện tại, tồn kho, Tally đang có là dữ liệu lưu của người chơi, xem [ky-thuat.md](ky-thuat.md) mục 2.3b.

### 2.3 Nhãn trạng thái của một con số `MVP`

| Nhãn | Nghĩa | GD được làm gì |
|---|---|---|
| LOCKED | Luật Lead đã chốt, hoặc hằng số diễn đạt luật đó | Không sửa trong Editor. Muốn đổi thì Lead đổi quyết định trước |
| REFERENCE | Số từ GDD cũ hoặc nghiên cứu | Dùng để thử, xem lại trước khi làm thật |
| PROTOTYPE | Số mẫu để dựng bản thử | Sửa tự do, phải đo rồi mới chốt |
| TBD | Trường đã có, số chưa có | Điền khi có quyết định, ghi mã trong `config/TBD-Register.csv` |
| SCHEMA | Kiểu, định danh, quan hệ | Dev sửa, kèm đổi SchemaVersion |
| DERIVED | Máy tính ra từ số khác | Không nhập tay |

- Ô trống nghĩa là chưa có số, không phải 0. Editor phải hiện hai trường hợp này khác nhau.
- Số REFERENCE hay PROTOTYPE không tự thành số chính thức. Trước khi publish bản phát hành phải có người duyệt từng dòng (V-042).
- Trong GDD còn có nhãn PROPOSED: đề xuất của agent hoặc GDM, Lead chưa chốt.

### 2.4 Ghi đè theo phạm vi `MVP`

Một số có giá trị gốc và có thể khác đi ở chương, vùng, pha hay số người khác. PROPOSED I-CFG-02.

1. **Thứ tự áp:** gốc, chương, vùng, pha, vùng cộng pha, co-op. Cái sau đè cái trước.
2. **Cách áp:** mặc định là thay hẳn. Cộng hoặc nhân chỉ dùng cho trường số nằm trong danh sách cho phép.
3. **Phạm vi:** một dòng ghi đè chỉ đụng một trường của một dòng dữ liệu, không dùng ký hiệu đại diện.
4. **Xung đột:** hai dòng ghi đè cùng phạm vi, cùng trường là lỗi (V-004). Thứ tự dòng trong Sheet không quyết định ai thắng.
5. **Không ghi đè được:** ID, số DERIVED, số diễn đạt luật LOCKED.

Mỗi loại số chỉ có một bảng làm chủ, nơi khác chỉ tham chiếu:

| Loại số | Bảng làm chủ |
|---|---|
| Giá mua, giá bán, chi phí Tally | PriceProfile |
| Nguyên liệu và lượng loot | Ingredient, LootEntry |
| Hệ số HP, kháng bắt, boss theo số người | CombatScalingProfile |
| Hệ số mật độ tài nguyên và Driftlife theo số người | SpawnScalingProfile |

Ví dụ: "Ban đêm ở Vành đai ngoài tôi muốn nhiều Arc Eel hơn. Tôi thêm một dòng ghi đè cho Vành đai ngoài cộng pha Tối, đổi trọng số của Arc Eel. Ban ngày và các vùng khác giữ nguyên."

### 2.5 Phiên bản, quay lại bản cũ, chuyển đổi `MVP`

| Số phiên bản | Tăng khi | Ai dùng |
|---|---|---|
| ConfigVersion | Đổi số cân bằng | Ghi trong bản lưu, trong sự kiện playtest |
| SchemaVersion | Thêm, bớt, đổi kiểu trường | Bộ nhập Unity |
| SaveVersion | Đổi cách lưu trạng thái người chơi | Hệ lưu |

1. Mỗi bản publish có manifest: phiên bản, mã hash và danh sách asset phụ thuộc. PROPOSED, bảng ConfigManifest.
2. Host và mọi máy khách phải cùng mã hash mới vào được phiên. Lệch thì từ chối ngay ở bước vào và hiện hai số phiên bản, xem [ky-thuat.md](ky-thuat.md) mục 4. PROPOSED.
3. Phiên bản được ghim từ lúc xuất phát tới khi kết toán chuyến, và từ lúc mở tới lúc đóng Giờ giao thương. Giữa chừng không đổi số. PROPOSED, V-041.
4. Quay lại bản cũ là chọn một bản đã publish trước đó. Không sửa đè bản đang có. PROPOSED.
5. Đổi hoặc bỏ một ID thì phải có bảng chuyển đổi ID cũ sang ID mới. Bản lưu gặp ID không biết thì báo, không xóa im lặng. Cách làm chi tiết là TBD-02.

### 2.6 Focus Editor: GD thấy gì `MVP`

LOCKED GD-CONFIG-02: màn mặc định chỉ hiện tham số quan trọng, có tên dễ hiểu, có đơn vị, tăng giảm trực tiếp.

| Nhóm trên màn GD | Ví dụ thứ chỉnh được |
|---|---|
| Player | Oxy tối đa, tốc độ bay, độ dài Dash |
| Expedition Map | Mật độ từng nhóm nội dung, sát thương hazard |
| Driftlife | HP, cân nặng, tốc độ, ngưỡng bắt |
| Boss | Thời lượng cửa sổ yếu, sát thương đòn |
| Equipment | Sát thương, số đạn, bậc dụng cụ |
| Product, Recipe | Nguyên liệu, thời gian chế, giá bán |
| Station và Shop | Vật liệu sửa khoang, giá và số lượng hàng |
| Trade Hour | Số tàu, kiên nhẫn, thời lượng phiên |
| Progression, Economy | Chi phí nâng cấp, mục tiêu thời lượng |

| Thứ ẩn ở màn mặc định | Tìm ở đâu |
|---|---|
| ID, khóa liên kết, tên trường kỹ thuật | Advanced |
| Độ chính xác, kiểu dữ liệu, danh sách cho phép ghi đè | Advanced |
| Nguồn, mã quyết định, ghi chú | Advanced, mở được từ từng trường |
| Dòng LOCKED | Hiện mờ có biểu tượng khóa, bấm vào thấy mã quyết định (PROPOSED) |

Bản V2 hiện có khoảng 106 tham số, mỗi đối tượng từ 1 đến 4 trường.

### 2.7 Quy tắc kiểm `MVP`

Danh sách đủ ở [ValidationRules.csv](../../config/ValidationRules.csv). Critical và Error chặn publish, Warning cần người duyệt ghi đã xem.

| Nhóm | Quy tắc | Bắt điều gì |
|---|---|---|
| Nền tảng | V-001 đến V-006 | ID trùng, liên kết gãy, sửa luật đã khóa, ghi đè xung đột, phiên bản sai, đường cong không hợp lệ |
| Sinh tồn và chuyến | V-007 đến V-009 | Oxy và chia Oxy sai điều kiện, một người bị kết toán hai lần, giữ hơn một món khi thất bại |
| Map | V-010 đến V-013 | Mục tiêu không tới được, hazard không có đường tránh, phân bố trống hoặc dồn cục, truyện chính bắt đi đêm |
| Combat và trang bị | V-014 đến V-020 | Loài bắt buộc nhưng không bắt được, 3 sao không thể đạt, boss không thắng được, đòn không né được, Toolbelt sai 4 ô, đào sai bậc dụng cụ |
| Vật phẩm và nâng cấp | V-021 đến V-025 | Vật không có kg, công thức tạo tài nguyên vô hạn, chế trừ hai lần, nâng cấp nhảy bậc, vật không có chỗ dùng |
| Trạm và Shop | V-026 đến V-029 | Sửa khoang vòng tròn, người sống sót bị nhân đôi, linh kiện bắt buộc hết hàng, chuyển pha sai |
| Giờ giao thương | V-030 đến V-037 | Bán vượt menu, Fabricator chạy hơn một việc, heat và waste sai, dịch vụ phạt nhầm, tiền cộng hai lần, tụt Highest Rank, tàu vượt sức cảng |
| Tiến trình và lưu | V-038 đến V-042 | Kẹt tiến trình, mua đi bán lại lãi vô hạn, lệch mục tiêu thời lượng, giao dịch không an toàn khi mạng gửi lại, trường bắt buộc còn trống |

42 quy tắc này là danh sách việc cần code, chưa chạy trong Unity. `tools/validate-gdd.mjs` là tool khác: nó kiểm chữ và mã trong GDD, không kiểm số trong Master Config.

### 2.8 Bảng bổ sung cho lớp sâu `MVP`

Năm bảng sau thêm theo D-MAP-01, chưa nằm trong 129 bảng của bản đặc tả. Số ở [VisualDepth.csv](../../config/VisualDepth.csv), nghĩa của từng số ở [do-sau-thi-giac.md](do-sau-thi-giac.md).

| Bảng | Giữ gì |
|---|---|
| LayerVisualProfile | Độ cao, parallax, sương, trần sáng, mờ, độ no màu của từng lớp L0 đến L4 và nền trời |
| ShadowVisualProfile | Cỡ, độ đậm, độ nhòe của bóng theo khoảng cách tới mặt nhận |
| OcclusionVisualProfile | Giới hạn che của L0, viền người chơi, những thứ luôn phải thấy |
| MapVisualDepthProfile | Map nào dùng lớp sâu nào. Trạm và cảng không dùng lớp sâu |
| GD_VisualDepth | Bản gọn cho GD theo khu: độ phủ gần và xa, sương, tỉ lệ xác tàu, tốc độ trôi |

- Hai ô còn trống: thời gian chuyển mặt nhận bóng (ReceiverTransition) và thời gian mờ vật che (FadeDuration). TBD-MAP-01.
- Đưa năm bảng này vào Sheet, Config Editor và bộ nhập Unity là việc TBD-MAP-04.

### 2.9 Hai Google Sheet, mỗi cái giữ gì

PROPOSED, chờ Lead xác nhận:

| Sheet | Giữ | Người đọc chính | Khi hai nơi lệch |
|---|---|---|---|
| Sheet GDD (25 tab) | Luật viết cho người đọc, mô tả, wireframe, tiêu chí | Lead, cả nhóm | Lệch luật thì theo GDD hệ thống |
| Sheet Master Config | Số chạy trong game và ID | GD chỉnh số, Dev | Lệch số thì theo Master Config, sửa lại Sheet GDD |

- Sheet GDD có nhắc một con số thì đó là bản để đọc. Đổi số bắt đầu ở Master Config.
- Thư mục `config/` trong repo là bản chụp của Master Config để GDD và Dev tra, không tự ghi ngược lên Sheet.

## 3. Tham số

File này không có số cân bằng riêng. Bảng dưới là các ngưỡng của chính công cụ.

| Tham số | Giá trị | Nhãn | Nguồn |
|---|---|---|---|
| Số trường mỗi đối tượng ở Focus Editor | 1 đến 4 | REFERENCE | Bản V2, `nguon/goi-2212/Config-Editor-and-Google-Sheets.md` |
| Mức lỗi chặn publish | Error, Critical | PROPOSED | `config/ValidationRules.csv` |
| Đơn vị khối lượng khi chạy | gram, số nguyên. Màn hình hiện kg | PROPOSED | I-CFG-07 |
| Dấu thập phân trong dữ liệu | dấu chấm, CSV UTF-8 | PROPOSED | Đặc tả mục 2 |
| Số seed mỗi lần mô phỏng | chưa có | TBD | TBD-32 |

## 4. Trường hợp biên

| Tình huống | Xử lý |
|---|---|
| Hai GD cùng sửa một dòng | Người viết ngược sau thấy so sánh ba bên, chọn từng ô |
| Dòng hoạt động trỏ tới dòng đang tắt | V-002 báo Error, không publish |
| Nội dung chương 2 đến 5 chưa có asset | Để trạng thái chưa hoạt động, không publish, không cần điền số giả |
| Bản thử thiếu asset | Dùng asset giữ chỗ đã được Art hoặc Dev duyệt. Bản phát hành thiếu asset bắt buộc thì chặn |
| Publish bản mới khi đang có người chơi | Phiên đang chạy giữ bản đã ghim, bản mới dùng từ chuyến hoặc phiên sau |
| Bản lưu cũ có ID đã bỏ | Chuyển theo bảng đổi ID. Không có trong bảng thì báo và giữ nguyên bản lưu (TBD-02) |
| Số người dùng nhập vượt miền cho phép | Editor báo ngay ở ô, không chờ tới lúc publish |

## 5. Ràng buộc

- Không đọc Google Sheets trong lúc chơi (GD-CONFIG-01).
- Không có script tự do trong config. Điều kiện và hiệu ứng chọn từ danh sách Dev đã đăng ký.
- Không sửa luật bằng cách đổi số. Ví dụ Fabricator luôn làm một món mỗi lúc (D-TRADE-02), không có ô để đổi thành hai.
- Kết quả mô phỏng không dùng để đổi độ khó của người chơi trong lúc chơi (I-CFG-21).
- Giá không có hệ số theo số người (D-ECO-03).

## 6. Yêu cầu cho engineer

| Việc | Xong khi | Mã |
|---|---|---|
| Chốt tên trường, ánh xạ cột Sheet, cách kiểm revision | Sửa một ô ở Editor, thấy đúng ô đó đổi trên Sheet, revision lệch thì không ghi | TBD-01, TBD-C1-08 |
| Bộ nhập JSON vào Unity | Nhập rồi xuất lại ra đúng nội dung cũ, không mất trường | TBD-01 |
| Manifest và hash | Đổi một số thì hash đổi, cùng dữ liệu thì cùng hash trên mọi máy | TBD-02 |
| 42 quy tắc kiểm | Mỗi quy tắc có một ca đạt và một ca lỗi | TBD-01 |
| Chuyển đổi bản lưu | Bản lưu của phiên bản trước mở được, không mất vật phẩm | TBD-02 |
| Năm bảng lớp sâu | Có trong Sheet, Editor và bộ nhập | TBD-MAP-04 |

Trước khi có bộ nhập, Dev được dựng bản thử bằng số chép tay từ `config/ReferenceValues.csv` và `config/Chapter-1-Balance-Overlay.csv`, nhưng phải đặt trong một asset dữ liệu, không viết thẳng vào code (PROPOSED).

## 7. Art, UI, audio

- Art không nhập số vào Master Config. Art cần xem cột trạng thái nội dung để biết thứ nào đang hoạt động.
- Mỗi asset có một ID dùng chung giữa Master Config và catalog của build. Đổi tên file không đổi ID.
- Phẩm cấp sản phẩm dùng chung model, chỉ đổi viền, màu, sao và nhãn (D-C1-13, D-C1-14).

## 7b. Cảm giác

Đây là công cụ nội bộ. Cảm giác cần có: GD đổi một số, thấy hậu quả trong vài giây, và không sợ làm hỏng game vì luôn quay lại được.

## 8. Đo và nghiệm thu

Hiện trạng thật ngày 2026-12-23. Chưa có dòng nào trong bảng này được coi là xong:

| Thành phần | Đã có | Chưa có |
|---|---|---|
| Sheet Master Config | Có [Google Sheet](https://docs.google.com/spreadsheets/d/1FNtvbgD6Von9cC1BJW7k20b3qoFi1yAq6ahHWoxfoVo/edit) với các bảng và số tham chiếu | Số riêng của chương 1 chưa nhập vào Sheet (TBD-C1-08) |
| Config Editor V2 | Có [trang web](https://the-novent-config-editor.ikame-global-8100.chatgpt.site), màn Focus, sửa nháp, 6 mô phỏng sơ bộ | Viết ngược lên Sheet chưa kiểm hết đường đi (TBD-C1-08) |
| Quy tắc kiểm | Có danh sách 42 quy tắc | Chưa có bộ kiểm chạy đủ 42 quy tắc |
| Mô phỏng | Có 6 mô phỏng sơ bộ trong Editor | Chưa có sim chuyến, phiên bán, cả chương ở mức dùng được (TBD-32) |
| Unity | Chưa có gì | Bộ nhập, manifest, kiểm hash (TBD-01, TBD-02) |

Tiêu chí nghiệm thu:

| Tiêu chí | Cách đo |
|---|---|
| Đổi một số từ Sheet tới build không cần sửa code | Đổi HP Driftmoth, publish, mở build thấy số mới |
| Không mất dữ liệu khi đi vòng | Sheet sang JSON sang Unity sang JSON, so sánh giống hệt |
| Luật khóa không sửa được | Thử sửa một dòng LOCKED, Editor từ chối và chỉ ra mã quyết định |
| Quay lại bản cũ được | Publish hai bản, chọn lại bản đầu, build dùng đúng số bản đầu |
| GD dùng được không cần Dev | Một GD chưa đọc schema tự đổi giá một món và gửi duyệt được |

## 9. Lệch tham chiếu

Không có game tham chiếu cho phần này. Dave the Diver chỉ là tham chiếu gameplay.

## 10. Câu hỏi mở

| Câu hỏi | Phương án | Mã |
|---|---|---|
| Phân vai hai Google Sheet | Sheet GDD giữ luật, Master Config giữ số | Lead duyệt, D-GDD-08 |
| Ai được publish | Đề xuất: Lead hoặc GDM duyệt, một người bấm | TBD-01 |
| Điều kiện chuyển đổi bản lưu khi đổi config giữa hai bản phát hành | Chờ Dev đề xuất | TBD-02 |
| Bảng lớp sâu nhập vào CFG-03 hay thành nhóm riêng | Đề xuất CFG-03 vì gắn với map | TBD-MAP-04 |

## Co-op

- Số người ảnh hưởng qua hệ số riêng từng nhóm nội dung ở CombatScalingProfile, SpawnScalingProfile và TradeCoopProfile (D-EXP-51, D-EXP-61, C8).
- Cả nhóm dùng đúng một bản config, là bản của host. Hash lệch thì không vào phiên.

## Lịch sử thay đổi

| Ngày | Đổi | Vì sao |
|---|---|---|
| 2026-12-23 | Tạo file, đợt 14 | Schema dữ liệu gom về Master Config, thay phần schema viết riêng trong `ky-thuat.md` |
