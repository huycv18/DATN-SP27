# THE NOVENT — MASTER CONFIG SPECIFICATION

**Phiên bản:** 1.0-draft · 22/12/2026  
**Đối tượng:** Game Designer, Developer, Art, QA · **Phạm vi:** CFG-01 đến CFG-08, chuẩn bị toàn bộ năm Chapter.

## 1. Mục tiêu và phạm vi

Tài liệu này tổng hợp các nghiên cứu của The Novent thành **hợp đồng dữ liệu phục vụ cân bằng**, không phải một bản thay đổi luật gameplay. Từ đây có thể sinh Google Sheets, Config Editor, bộ validator, simulator và JSON runtime. Cần phân biệt thiết kế kiến trúc đầy đủ với số lượng asset/content được sản xuất. MVP giới hạn chủ yếu bởi Art, không ép giản lược hệ thống; vẫn giữ các hệ thống và địa chỉ tham số để phát triển 5 Chapter. Crew ở post-MVP theo quyết định trước.

**Nguồn ưu tiên:** (1) lựa chọn trực tiếp của GD trong phiên tiếp nối; (2) Handover Prompt và checkpoint 06, cùng quyết định D-TRADE của R05; (3) nghiên cứu R01–R04, GDD gốc dùng đối chiếu; (4) CFG-01–08 và đề xuất triển khai. GDD gốc có giá trị tham chiếu, không tự động phục hồi mọi luật cũ. D-EXP-49–68, Station và Economy được tóm tắt từ phiên nghiên cứu tiếp nối; không coi câu diễn giải là nguyên văn. D-EXP-05 có điểm cần đối chiếu; D-EXP-50/55 cần đối chiếu nội dung nguyên văn. Quyết định được giữ nguyên, các chi tiết triển khai không được xem là gameplay mới đã phê duyệt.

### Phân loại dữ liệu

| Status | Ý nghĩa / hành động |
|---|---|
| LOCKED | Luật đã chốt hoặc hằng số biểu đạt luật; không mở override làm đổi luật. Với giá trị target, không dùng để chặn runtime. |
| REFERENCE | Dữ liệu từ GDD/nghiên cứu hoặc baseline tham khảo; review trước khi sản xuất. |
| PROTOTYPE | Dữ liệu mẫu/đề xuất của agent, chỉnh được; chưa phê duyệt, phải test. |
| TBD | Thiếu giá trị cụ thể; có trường dữ liệu sẵn, cần GD/Dev/Art chốt. |
| SCHEMA | Kiểu, định danh, quan hệ, metadata, cấu trúc hoặc hành vi triển khai; chưa phải dữ liệu content. |
| DERIVED | Kết quả tính toán; không là input độc lập. |

Một Default trống nghĩa là chưa có mặc định, **không phải 0**; JSON null chỉ hợp lệ nếu field nullable hoặc optional theo ngữ cảnh. Required=true yêu cầu giá trị khi row hoạt động; không ép row content chưa sản xuất điền dữ liệu giả. Một giá trị reference không tự biến thành production default. Trường LOCKED/DERIVED không chỉnh trực tiếp trong balance editor; thay đổi luật cần review quyết định. Cột Allowed mô tả miền hợp lệ ở mức spec, không phải biểu thức code đang chạy. CSV giữ EnumValues và DefaultJSON rõ ràng.

## 2. Kiến trúc Google Sheets — Config Editor — Unity

```mermaid
flowchart LR
  A[Google Sheets: authoring] --> B[Typed import + schema + draft]
  B --> C[Config Editor: table / curve / graph / map]
  C --> D[Validate + simulate]
  D --> E[Review diff + approval]
  E --> F[Publish immutable JSON snapshot]
  F --> G[Unity import + host runtime]
  C --> H[Writeback with revision check]
  H --> A
  G --> I[Playtest telemetry]
  I --> C
```

- Một sheet tương ứng một bảng; ổn định tên cột, ID không phụ thuộc row number. PK là chuỗi immutable. FK nhập bằng ID, Editor hiển thị NameKey cạnh ID. Mỗi bảng có row status ở lớp authoring manifest (Draft/Review/Approved/Disabled), không dùng presentation label làm khóa.
- Chỉ dữ liệu server/host đã validate mới được runtime tải. Unity nhận snapshot theo version, asset reference ánh xạ catalog của build. Không gọi Sheets trực tiếp trong gameplay, không dùng công thức Sheets ở runtime.
- Editor tạo draft từ một revision cố định; import sheet → normalize → parse → diff → validation. Khi writeback nếu revision đầu vào khác thì mở 3-way diff, không tự overwrite. Lock vùng PK và metadata; ghi log theo user/version.
- Phân tách ConfigVersion (receipt cho balance), SchemaVersion (shape), SaveVersion (state). Publish xuất manifest, snapshot hash và dependency assets. Host phải thống nhất hash với client, pin version suốt chuyến/session; không đổi rule lúc đang xử lý. Rollback chọn snapshot trước; migration phải chuyển ID có kiểm chứng, không xoá dữ liệu im lặng.
- Tương lai hỗ trợ content Inactive/Planned không publish. Asset thiếu ở prototype có thể dùng placeholder do Art/Dev duyệt; thiếu asset bắt buộc trong release thì block. Một lần publish chỉ bao gồm tập row đủ điều kiện và dependency closure.
- Dữ liệu type map/list lưu JSON trong ô, số sử dụng locale độc lập (dấu chấm thập phân), bool TRUE/FALSE hoặc true/false khi nhập, CSV UTF-8. Enum và FK dropdown sinh từ registry; tên tiếng Việt/English đặt riêng translation keys.

### Quy tắc ưu tiên và phạm vi override (đề xuất triển khai)
Base → Chapter → Zone → Phase → ZonePhase → Coop. OverrideRule chỉ đụng một field của một row rõ ràng, với scope và combine mode được phép. REPLACE mặc định; ADD/MULTIPLY cho trường số có whitelist. Không override derived, IDs, quyết định khóa. Hai override ngang mức cùng scope/key là lỗi; không dùng thứ tự dòng làm ưu tiên. Canonical tham số có một chủ sở hữu: giá ở PriceProfile, nguồn nguyên liệu ở Ingredient/LootEntry, HP scale ở CombatScalingProfile, spawn scale ở SpawnScalingProfile; override không nhân lại hệ số canonical. Khi có cost hay unit cần chuyển đổi, thực hiện ở importer/mô phỏng bằng quy tắc duy nhất.

## 3. Mô hình database và save

Đây là **logical relational configuration database**. Không yêu cầu nhất thiết phải dùng SQL tại runtime. Các bảng cha/con như RecipeDefinition→Ingredient/RecipeOutput, LootTable→LootGroup→LootEntry, QualityProfile→QualityTier, CurveDefinition→CurvePoint, UpgradeTrack→UpgradeLevel; list FK được biểu diễn trong Sheet bằng JSON array, có thể chuẩn hóa sang junction table nếu lưu SQL. FK polymorphic ghi rõ type/discriminator trong mô tả; Dev phải triển khai kiểm tra theo handler (TBD-01). Dữ liệu tham chiếu nhiều hướng (ví dụ Ship↔Merchant) không đồng nghĩa vòng điều kiện gây softlock; graph prerequisite phải acyclic.

```mermaid
flowchart TD
  CH[Chapter / Milestone] --> MAP[Zone / Map / Spawn]
  CH --> ST[Station / Engine / Shop]
  MAP --> C[Creature / Resource / Loot]
  C --> I[ItemDefinition]
  I --> R[Recipe / Upgrade]
  R --> ST
  ST --> TH[Trade Session / Menu / Product]
  TH --> P[Price / Currency / Rank]
  P --> ST
  ST --> CH
  CFG[Condition / Curve / Effect / Override] -.-> MAP
  CFG -.-> R
  CFG -.-> TH
```

**Runtime state không phải config:** schema save riêng dưới đây là contract khái niệm để Dev triển khai. Config chỉ là definition/profile; không ghi HP hiện tại, tồn kho hiện tại, nhịp khách thực tế hoặc RP của người chơi vào Sheet.

| Entity runtime | Khóa / trường chính | Giao dịch, ràng buộc |
|---|---|---|
| WorldSave | WorldID, SaveVersion, ConfigVersion, ChapterID, dayIndex, phase, sharedTally, currentRP, highestRank, storyFlags | Host authority; daily transition idempotent. |
| PlayerSave | PlayerID, WorldID, ownedEquipmentIDs, equipmentLevels, preferences | Gear cá nhân, tiến độ suit thống nhất từ world. |
| WorldUpgradeState | WorldID, shared track/level | Suit/Oxy/Thruster/Cargo dùng chung. |
| WarehouseStack | WorldID, ItemID, quantity | Nonnegative integer; không lẫn mẫu khác quality. |
| SpecimenInstance | InstanceID, CreatureID, qualityTier, actualMassGrams, owner/location | Dùng một instance một lần; không mất uniqueness khi deposit. |
| StationState | ModuleID→state, rescuedNPC flags, shop day/stock, unlocked room/function | Không reset do rejoin. |
| ExpeditionInstance | SessionID, version, mapSeed, chapter, phase, party, map state, oxygen, cargo/drop entities, player state, quest tether | Settlement đúng một lần; version pinned. |
| TradeInstance | SessionID, version, time, dock/order/service status, menu quotas, committed material, output/reservations, heat/waste, RP delta | Menu stock debit một lần, delivery/service credit một lần. |
| TransactionLedger | TransactionID, world/session, effect type, payload hash, committed flag | Replay-safe, atomic trừ nguyên liệu + grant; recovery qua save. |
| SimulationRun | RunID, version, seed, scenario, profile, raw event/metric | Chỉ công cụ, không save gameplay thực. |

## 4. CFG-02 — Player & Survival

- Movement theo profile (max speed, acceleration, braking, slide/turn); dash riêng cooldown, duration, speed, hit response. Điều chỉnh feel không chèn thanh HP/stamina mới. Oxy là ngân sách sống sót và thời gian. Tổng hao oxy = rate cơ bản × hệ số môi trường × modifier hợp lệ × thời gian + các khoản action/hit; không double-charge một event.
- Cảnh báo Oxy basic theo checkpoint, không GPS ước lượng lượng cần quay về. Oxy refill ở Station; cache/consumable/chia oxy có lượng, cap, thời gian tương tác và điều kiện; pause đếm ngạt chỉ có transfer thực tế. Không cứu: camera đồng đội, không thêm tác động gameplay.
- State machine Active → Suffocating → Recovered hoặc Dead; Active có thể Exit. Exited không hao oxy và không quay lại chuyến. Party tất cả đã kết thúc (Exited/Dead) → settle → Station; không vào Station sớm. Loot giữ/mất theo quyết định EXP, item nhiệm vụ được bảo vệ theo QuestProtection, không tự thêm phạt mất tiền.
- Carry kg, không dùng đơn vị Khối cũ; item thường gram nguyên, specimen có khối lượng instance. Oxy và cargo là hai giới hạn có sức nặng khác nhau theo hoạt động. Towing vật nhiệm vụ nằm ngoài Cargo, solo khả thi, coop nhanh hơn. Kiểm thử từ cận 0 Oxy, hai người chia, all dead, disconnect, hai lối thoát.

## 5. CFG-03 — Map, Navigation & Discovery

Map chính Anchored Procedural: landmark/entry/exit và prerequisite cố định; chunk/corridor có connector và ràng buộc hình học; branch handcrafted vẫn có kiểu riêng. Host sinh seed deterministic theo cấu hình. Pipeline chọn layout → đặt anchor → nối route → lắp chunk → validate walkable → phân phối marker theo zone/depth/day-night → hazard/opportunity → kiểm reachability/coverage → retry/fallback. Không bảo đảm bằng cách spawn mọi thứ ở mọi khu. Map UI chia discovery chung; Fog chỉ hiển thị trên UI, landmark đã biết giữ theo rule, dynamic geography reset; không đánh dấu mọi node/sinh vật.

Per content group: count baseline × hệ số phase/zone/coop đã resolve; stochastic rounding có seed, clamp theo min/max và occupancy. Rarity dùng weight có condition, kiểm số lượng có thể tiếp cận. Hazard trên đường chính **phải có đường né khả thi**, kiểm đường né theo clearance, không chỉ kiểm kết nối abstract. Ban đêm đổi phân bố nội dung, không nhân toàn bộ damage hoặc mặc định khó hơn. Không bắt buộc night để hoàn tuyến chính. World visualizer cần xem chunk graph, anchor, shortest path, detour, density heatmap, day/night overlay, range flood-fill, nhiều seed; map phải tồn tại ở cả solo và coop.

## 6. CFG-04 — Driftlife, Combat & Equipment

Mỗi creature có definition, stats, movement, AI, population, capture, attack set, quality và stasis. Tách damage vào Oxy người chơi với HP nội bộ của creature; không hiện thanh HP creature/boss theo rule cũ đã chốt. Boss tách phase/part/condition và mechanics registry; không biến số liệu Scrapmaw cũ thành final moveset. Equipment có per-level rows tuyệt đối, tách ammo/capture/mining và field drop; không áp cùng progression lên tất cả tool. Tether ammo vô hạn, Stasis Gun không gây damage, tool durability không tự mở lại. Khóa trạng thái gear cá nhân vs suit shared. HP/resistance/boss scaling chọn lọc, không blanket scaling.

Capture simulator: resolve species/tier/method eligibility; giả lập hit damage một lần, HP ratio, resistance curve theo HP, capture power, tracking interval/grace/recovery và outcome. Phương án kỹ thuật deterministic cần được kiểm tại ngưỡng HP, power, tier; không roll RNG ngoài thiết kế. Capture quality xác định theo HP ratio khi hoàn thành, chọn tier có lower-bound cao nhất không vượt ratio. Mẫu tham khảo 1/2/3 sao (0/.3/.7) × (1/1.25/1.5) cần xác minh/balance. Nếu một tool có damage khiến mọi lần capture đầu tiên đều giết creature thì báo red flag, kể cả khi power lý thuyết đủ. Test capture thành công, hết ammo, break tracking, stasis miễn nhiễm, cargo đầy, nhiều người cùng thao tác. Tool simulator hiển thị số hit để bắt/giết, số resource tiêu, tier/quality khả thi, time-to-capture, hit window, TTK nội bộ; không làm mới UI game.

## 7. CFG-05 — Item, Recipe & Upgrade

- ItemDefinition là ID canonical; category, physical mass, value, localization, icon; ItemUsage chỉ đích dùng. Raw/refined/product/quest/specimen/gear khác semantics, Tally không là vật phẩm cargo. Mẫu sống khác mẫu chết và khác quality; recipe có eligibility cụ thể.
- LootTable có group, roll mode và entry; WeightedOne, independent chance, guaranteed xử lý riêng. Weighted draws chuẩn hóa weight trong pool đủ điều kiện; count có min/max. Tính EV analytical cho group đơn giản; sampling kiểm pity/unique/dedup và conditional entry. Không giả định mọi lần drop độc lập.
- Chuỗi craft là DAG có input và output riêng. Craft Missing tạo bản preview BOM, chọn nguyên liệu thay thế hợp lệ, trừ trên kho chung nguyên tử; không trừ hai lần phần raw được dùng ở nhiều nhánh. Recipe loop báo lỗi; craft Workshop tức thời, bulk; sản xuất Trade có duration riêng ở TradeProduct.
- UpgradeTrack phân scope, level linear; UpgradeLevel giữ cost và stat refs. Cost vật liệu + Tally khi có; level table lưu absolute numbers, không cộng lại mỗi level. Tách CargoStats/SuitStats khỏi equipment. Simulator: recursive raw BOM (tối ưu substitution), cost Tally, EV loot, số trip theo kg và Oxy, thời gian hoàn vốn, bottleneck resource/trade. Thiết kế không khóa nguyên liệu quan trọng sau chính món cần craft nó.

## 8. CFG-06 — Station & Shop

Station fixed một tầng, phòng vật lý có trong build, module/function unlock dần. Cứu NPC thành công tỉnh cùng ngày; sửa module với prerequisite, trừ chi phí nguyên tử lúc confirm, animation không là timer kinh tế. Không decay; kho chung vô hạn, deposit tại group end, không collision teammate. Xem thông tin từ xa; hành động tại nơi tương ứng theo rule. Workshop, Engine, Comms, Trade dùng ConditionDefinition và EffectDefinition.

Shop giá cố định, inventory theo game-day; mandatory engine component đảm bảo sau unlock, vật tư thường stock giới hạn, không có sell-back/rare/boss. PriceProfile không scale theo rank/co-op. Mỗi lần Restock đúng một lần khi new day; không dùng đồng hồ OS; rank không là mandatory gate cho linh kiện động cơ. UI preview prereq và chi phí bằng ItemID/Tally; highest rank chỉ giữ quyền lợi tùy chọn. Chạy đường tiến trình qua NPC, repair, mở shop, upgrade, engine; cảnh báo vòng khóa hoặc thời gian chờ stock không chủ đích. Daily morning expedition → optional afternoon → tối Trade hoặc Night Expedition hoặc skip; group-ready đúng pha, no global Station clock.

## 9. CFG-07 — Trade Hour: 7 hoạt động

| Hoạt động | Profile chính | Tham số / kiểm thử trọng tâm |
|---|---|---|
| Delivery | Delivery, TradeProduct | tốc độ di chuyển/handling, pickup/delivery radius/duration, quota, matching exact ProductID, credit một lần |
| Waste | Waste | capacity, waste/job, warning/critical, disposal, interruption, reserve capacity |
| Cooling | Cooling | heat/job, heat rate, passive/manual cool, speed curve, pause/resume hysteresis |
| Dock Reset | DockReset | reset chance, điều kiện jam, interactions, time, per-dock concurrency |
| Recharging | Recharging | charge rate, hold/release, target window, speed profile, reset/errors |
| Hull Repair | HullRepair | anchor count/range, progress per point, duration, interruption, difficulty |
| Diagnostics | Diagnostics, DiagnosticSignalPattern | module, normal/anomaly cues, scan, feedback, selection complexity |

Flow: chuẩn bị menu (type + quota) → mở session, commit nguyên liệu → sinh demand theo Current Rank/coop/variation/curve → queue/dock → optional pre-service → main order → optional post-service → depart/reset. Giá cố định, merchant không có sở thích hàng, eligible product type chọn uniformly. Tài nguyên đã commit mà chưa dùng mất 100%, sản phẩm hoàn thành giữ lại; không mở hệ thống dự báo khách trước session. Tồn sản phẩm ưu tiên reserve, kiểm output/waste capacity trước start. Fabricator 1 máy, 1 job, FIFO nhu cầu hợp lệ; order hủy không hủy mẻ đang chạy. Một sản phẩm không được giao cho hai order.

Heat progress = active seconds × resolved heat rate - cooling per tick; production progress tích lũy theo speed curve. Waste chỉ cộng theo production event, không cộng lại trên retry. Nếu overheated pause/resume theo threshold khác nhau; tắt khi vượt capacity, xử lý waste. Pre-service dùng main clock, post-service có clock riêng. Offered/Accepted/Declined/Failed/Completed rõ ràng; decline thủ công không bị phạt, penalty khi thất bại sau accept phân biệt. Hard close: không nhận giao/thêm job sau giờ; đề xuất settle mẻ đang chạy vào warehouse; chưa chốt edge cases. Revenue Tally + RP chỉ ghi nhận đúng một lần theo order/service; tips độc lập, không nhân giá theo coop. RP có floor, Highest Rank giữ unlock; rank điều chỉnh nhu cầu sau này, không chặn main progression.

Simulator event-driven: mỗi event có t, session, actor, dock, orderId, productId, machine state, service state; queue customer arrivals, dock occupancy, player travel/task, timers, machine work/interrupt/release, hard close. Cũng cần chạy batch theo profile skill/strategy và player count với seed giống nhau. Output: potential/arrived/accepted/completed/failed orders, wait/queue/dock/machine idle, utilization/throughput, revenue by source, cost/wasted material, heat/waste interruptions, duration/separate service completion, tip/RP delta, idle time, bottleneck. Prototype 300s, arrival window 225s, 25 solo/34 two-player khách chỉ tham chiếu R05, không là giá trị final. Demand không được đồng nhất với actual sales.

## 10. CFG-08 — Economy và progression 5 Chapter

Mục tiêu GD: toàn bộ solo 12–15h; Chapter1 1,5–2h; các chuyến Ch1 4–6 phút, Ch5 10–12 phút. Cautious failure <5%; greedy 15–40%; co-op nhanh hơn có kiểm soát, giá giữ cố định. Không dùng số ngày/chuyến/Trade làm cổng nhân tạo. ChapterBudget là vector chi phí theo từng ItemID + Tally + story time; không gom mọi vật liệu thành một currency giả.

| Chapter | Total playtime (min) | Expedition target (min/trip) | Status |
|---|---:|---:|---|
| 1 | 90–120 | 4–6 | GD chốt target |
| 2 | 120–150 | 5–7 | Đề xuất |
| 3 | 150–180 | 6–9 | Đề xuất |
| 4 | 150–210 | 8–10 | Đề xuất |
| 5 | 210–240 | 10–12 | Thời lượng chương đề xuất; trip GD chốt |
| Tổng | 720–900 | — | GD chốt target tổng; phân bổ Ch2–5 chưa duyệt |

**Luồng mô phỏng toàn game:** snapshot → khởi tạo save → expedition (đường, oxy, cargo, capture/mining, loot, failure) → settle → budget & decision policy (repair/craft/upgrade/shop) → Trade hoặc night → settle RP/Tally/stock → đánh giá milestone → mở chapter → lặp đến ending hoặc technical cap. Không nhảy qua constraint bằng phép tính mỗi ngày thu trung bình. So sánh cùng seed và cùng behavior giữa version; phân tách causal effect và thay đổi tương tác.

3 lớp mô phỏng: (1) analytical per row/recipe/loot/curve; (2) discrete event expedition/trade và các task; (3) campaign simulation nhiều ngày với state save. Dùng Beginner/Average/Expert × Cautious/Balanced/Greedy × Solo/Coop. Bot policy chỉ để test, không tự adaptive difficulty game thật. 200 iteration kiểm nhanh, 1000 deep test là gợi ý; seed cố định và batch reproducible. Báo P10/P50/P90 cả thời gian hoàn thành, số lần thất bại, trip/day, số Trade, Tally và inventory theo checkpoint, rarity bottleneck, % softlock, upgrade adoption, tỷ lệ co-op/solo, thời gian rỗi. Run chưa hoàn thành phải thống kê censored, không loại bỏ thất bại khỏi metric. Phân tích sensitivity từng tham số và paired seeds, sau đó phối hợp nhiều tham số, không tối ưu một KPI phá trải nghiệm. Thu telemetry Playtest để calibration, không coi giá trị placeholder là dữ liệu chơi thật.

**Kiểm kinh tế:** nguồn Accessible → supply per trip & per hour → demand mandatory/optional/trade → scarcity. Dòng Tally balance = initial + product/service/tip income - shop/recipe/upgrade costs. Giá mua-craft-sell vòng lặp phải được cảnh báo nếu lợi nhuận/giờ lấn át Expedition; không cấm blanket mọi tuyến có lợi. Bảo đảm recovery path (Oxy refill, minimum demand, mandatory stock, quest protection) kể cả sau thua nhiều. Reachability xét AND/OR, lượng cần, unique token, prerequisite, không chỉ có cạnh graph. Đo target affordability, time to next meaningful unlock, investment payback. Nếu lệch KPI, ưu tiên sửa đúng bottleneck và chạy lại; không chèn gate ngày/chuyến.

## 11. Config Editor — yêu cầu chức năng

| Workspace | Chức năng và đầu ra |
|---|---|
| Data browser | nhóm CFG, table grid/filter/search, row editor theo kiểu, FK picker, multi-edit, history, status + source và note; ngăn sửa lock |
| Curve editor | point grid, graph preview, interpolation/clamp, unit, threshold monotonic/constraint |
| World editor | map/chunk/anchor/connector visualize, spawn seed preview, overlay density và bypass validation |
| Combat lab | damage/resistance/HP/quality/tier/time-to-capture, attack timing, coop comparison |
| Item/economy lab | BOM tree, recipe dependency và substitution, crate/loot EV, upgrade curve, per-chapter budgets |
| Station/quest graph | room/module/NPC/Shop/Engine prerequisite, daily phase preview, stock simulation/reachability |
| Trade lab | 7 hoạt động, timeline dock/machine/player, quota/heat/waste, service and RP, batch/export |
| Campaign lab | clone scenario, seed set, policy, chart P10/P50/P90, bottleneck, sensitivity, baseline compare |
| Validation center | critical/error block publish; warning cần acknowledge; issue row+field+rule, fix/undo/rerun |
| Release manager | revision diff, review approval, publish immutable JSON, asset checks, export snapshot/hash/rollback |

Mỗi workspace có read-only computed values, confidence/source, và edit input rõ ràng. Config Editor không tự sửa tham số sản xuất chỉ vì simulation output lệch target. Dev có thể code tool và simulator sớm; Art chỉ cần placeholder hợp lệ để kiểm gameplay và cấu trúc.

## 12. Validation và triển khai

Import stage: kiểm kiểu, ID, required, enum, unit/precision, PK/FK, asset, cross-field. Semantic stage: kiểm các invariants quyết định, list >= required, condition cycles, recipe/upgrade/engine reachability và resource coverage. Simulation stage: batch metrics, target deviation, route economics, performance. Release gate: Critical/Error block; Warning cần disposition; lock rule không disable. Mỗi lỗi trả rule ID + row/field + actual value + expected + gợi ý xử lý. ValidationRules.csv quy định 42 handler cần code; không phải validator đã thực thi trong Unity.

Lộ trình kỹ thuật đề xuất: 
1. Tạo Sheet workbook theo header-only templates; các bảng registry/decision/reference/TBD riêng. Import phân nhóm, dropdown FK, lock metadata. Chỉ điền active MVP tables và dependency closure.
2. Build typed parser/importer/version/validation; tạo Unity config definitions và asset manifest. 
3. Build Editor base grid, FK, curve và diff; sau đó domain visualizers và simulators.
4. Điền dữ liệu thực Ch1 bằng art placeholders/greybox; checkpoint playtest lấy telemetry; calibrate và chốt các TBD.
5. Mở dữ liệu Ch2–5 qua cùng schema, không cần viết lại hệ thống. Publish snapshot sau khi validated và review; giữ old config cho rollback.

## 13. Danh mục bảng và data dictionary

Cấu trúc được đề xuất làm nền cho Dev. Các trường Required/Key/DataType/Unit/Default/Allowed/Precision/Editable/OverrideScope/CombineMode/Ref/Source và Status đầy đủ trong FieldRegistry.csv hoặc MasterConfig_Schema.json; các bảng phía dưới có từng trường, chú thích và nguồn để đọc độc lập. PK có mẫu ID ổn định. Nullable thể hiện ở cột Req = No. Các trường ref/refs mang tên bảng đích trong type; type string có discriminator ghi trong mô tả yêu cầu handler khi import. Các số mặc định chỉ dùng theo status; không tự publish.

| CFG | Domain | Bảng | Fields |
| --- | --- | --- | --- |
| CFG-01 | Config Foundation & Editor | 7 | 61 |
| CFG-02 | Player & Survival | 10 | 96 |
| CFG-03 | Map Generation & World | 13 | 141 |
| CFG-04 | Driftlife, Combat & Equipment | 29 | 320 |
| CFG-05 | Item, Recipe & Upgrade | 15 | 131 |
| CFG-06 | Station & Shop | 15 | 174 |
| CFG-07 | Trade Hour | 28 | 285 |
| CFG-08 | Economy, Progression & Validation | 12 | 139 |


### CFG-01 — Config Foundation & Editor


#### ConditionDefinition

Node predicate typed, không chạy script tự do. **PK:** `ConditionDefinitionID` · **Nguồn:** CFG-05/06/08 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ConditionDefinitionID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-05/06/08] |
| Type | — | enum:All,Any,ChapterReached,ZoneUnlocked,MapDiscovered,QuestCompleted,MilestoneCompleted,NPCRescued,ModuleRepaired,ModuleLevelReached,BossDefeated,BlueprintDiscovered,EquipmentOwned,EquipmentLevelReached,SuitLevelReached,InventoryAtLeast,TallyAtLeast,HighestPortRankReached,CurrentPortRankReached,TradeTutorialCompleted | — | Yes | — | enum | SCHEMA | Yes / NONE | Predicate hoặc composite. [CFG-05/06/08] |
| SubjectScope | — | enum:World,Player | — | Yes | World | enum | SCHEMA | Yes / NONE | Đối tượng xét. [CFG-05/06/08] |
| TargetID | — | string | — | No | null | resolve theo Type; không arbitrary code | SCHEMA | Yes / NONE | Entity tham chiếu. [CFG-05/06/08] |
| Threshold | — | int | — | No | null | >=0 khi dùng | SCHEMA | Yes / NONE | Số lượng/cấp. [CFG-05/06/08] |
| Children | FK | refs:ConditionDefinition | — | Yes | [] | All/Any nonempty; acyclic | SCHEMA | Yes / NONE | Node con. [CFG-05/06/08] |


#### ConfigManifest

Version immutable, schema và nguồn release. **PK:** `ConfigManifestID` · **Nguồn:** CFG-01 / GD-CONFIG-01 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ConfigManifestID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-01 / GD-CONFIG-01] |
| SchemaVersion | — | string | — | Yes | — | semver/version dương | SCHEMA | Yes / NONE | Version cấu trúc. [CFG-01 / GD-CONFIG-01] |
| ConfigVersion | — | string | — | Yes | — | unique immutable | SCHEMA | Yes / NONE | Version snapshot. [CFG-01 / GD-CONFIG-01] |
| ParentVersion | — | string | — | No | null | version đã tồn tại hoặc null | SCHEMA | Yes / NONE | Theo dõi history. [CFG-01 / GD-CONFIG-01] |
| SheetRevision | — | string | — | Yes | — | revision/hash có thể xác minh | SCHEMA | Yes / NONE | Base revision chống ghi đè. [CFG-01 / GD-CONFIG-01] |
| SnapshotHash | — | string | — | Yes | — | SHA256 | DERIVED | No / NONE | Hash canonical JSON. [CFG-01 / GD-CONFIG-01] |
| ReleaseStatus | — | enum:Draft,Validated,Published | — | Yes | Draft | enum | SCHEMA | Yes / NONE | Chỉ Published được dùng runtime. [CFG-01 / GD-CONFIG-01] |
| CreatedAt | — | string | UTC | Yes | — | ISO8601 | SCHEMA | Yes / NONE | Thời gian tạo. [CFG-01 / GD-CONFIG-01] |
| CreatedBy | — | string | — | Yes | — | ID collaborator; không chứa secret | SCHEMA | Yes / NONE | Người tạo. [CFG-01 / GD-CONFIG-01] |
| ChangeReason | — | string | — | Yes | — | nonempty khi publish | SCHEMA | Yes / NONE | Lý do chỉnh balance. [CFG-01 / GD-CONFIG-01] |


#### CurveDefinition

Đường cong typed dùng lại cho resistance, heat, tip, spawn. **PK:** `CurveID` · **Nguồn:** CFG-01/04/07 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CurveID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-01/04/07] |
| DomainUnit | — | string | — | Yes | — | unit declared | SCHEMA | Yes / NONE | Đơn vị X. [CFG-01/04/07] |
| RangeUnit | — | string | — | Yes | — | unit declared | SCHEMA | Yes / NONE | Đơn vị Y. [CFG-01/04/07] |
| Interpolation | — | enum:Linear,Step | — | Yes | Linear | enum | PROTOTYPE | Yes / NONE | Nội suy. [CFG-01/04/07] |
| ClampOutsideDomain | — | bool | — | Yes | true | bool | PROTOTYPE | Yes / NONE | Clamp thay extrapolate. [CFG-01/04/07] |


#### CurvePoint

Hàng điểm của một curve; X tăng nghiêm ngặt. **PK:** `CurvePointID` · **Nguồn:** CFG-01 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CurvePointID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-01] |
| CurveID | FK | ref:CurveDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Curve sở hữu. [CFG-01] |
| X | — | decimal | domain | Yes | — | finite, unique per curve | SCHEMA | Yes / NONE | Tọa độ đầu vào. [CFG-01] |
| Y | — | decimal | range | Yes | — | finite, profile constraints | SCHEMA | Yes / NONE | Đầu ra. [CFG-01] |


#### EffectDefinition

Module effect typed do code đăng ký, không arbitrary script. **PK:** `EffectDefinitionID` · **Nguồn:** CFG-01/05/06/08 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| EffectDefinitionID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-01/05/06/08] |
| EffectType | — | enum:Unlock,GrantItem,GrantEquipment,SetMilestone,SetModule,OpenZone,ShowDialogue,RevealLandmark,RestoreStoryToken | — | Yes | — | registered typed handler | SCHEMA | Yes / NONE | Loại tác động. [CFG-01/05/06/08] |
| TargetID | — | string | — | Yes | — | resolve type | SCHEMA | Yes / NONE | Entity đích. [CFG-01/05/06/08] |
| Quantity | — | int | đơn vị | No | null | >=1 khi grant | SCHEMA | Yes / NONE | Số lượng. [CFG-01/05/06/08] |
| Scope | — | enum:World,Player | — | Yes | World | enum | SCHEMA | Yes / NONE | Đối tượng. [CFG-01/05/06/08] |
| ExecuteOnce | — | bool | — | Yes | true | true nếu story/grant unique | PROTOTYPE | Yes / NONE | Idempotent. [CFG-01/05/06/08] |


#### OverrideRule

Override whitelist, không wildcard hoặc thay luật khóa. **PK:** `OverrideRuleID` · **Nguồn:** CFG-01 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| OverrideRuleID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-01] |
| TargetTable | — | string | — | Yes | — | registry table | SCHEMA | Yes / NONE | Bảng đích. [CFG-01] |
| TargetRowID | — | string | — | Yes | — | existing row ID | SCHEMA | Yes / NONE | Row base. [CFG-01] |
| FieldID | FK | ref:SchemaField | — | Yes | — | field overridable | SCHEMA | Yes / NONE | Trường điều chỉnh. [CFG-01] |
| Scope | — | enum:Chapter,Zone,Phase,ZonePhase,Coop | — | Yes | — | whitelist | SCHEMA | Yes / NONE | Tầng override. [CFG-01] |
| ChapterID | FK | ref:ChapterDefinition | — | No | null | required nếu Chapter | SCHEMA | Yes / NONE | Context. [CFG-01] |
| ZoneID | FK | ref:ZoneDefinition | — | No | null | required nếu Zone/ZonePhase | SCHEMA | Yes / NONE | Context. [CFG-01] |
| PhaseID | FK | ref:DayPhase | — | No | null | required nếu Phase/ZonePhase | SCHEMA | Yes / NONE | Context. [CFG-01] |
| PlayerCount | — | int | người | No | null | >=1; required nếu Coop | SCHEMA | Yes / NONE | Context. [CFG-01] |
| CombineMode | — | enum:REPLACE,ADD,MULTIPLY | — | Yes | REPLACE | whitelist field | SCHEMA | Yes / NONE | Cách merge. [CFG-01] |
| ValueJSON | — | string | — | Yes | — | JSON type hợp lệ | SCHEMA | Yes / NONE | Giá trị. [CFG-01] |
| Enabled | — | bool | — | Yes | true | bool | SCHEMA | Yes / NONE | Bật rule. [CFG-01] |


#### SchemaField

Metadata từng trường (CSV registry là nguồn schema draft). **PK:** `SchemaFieldID` · **Nguồn:** CFG-01 / CFG-08 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SchemaFieldID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-01 / CFG-08] |
| TableName | — | string | — | Yes | — | table tồn tại | SCHEMA | Yes / NONE | Tên bảng. [CFG-01 / CFG-08] |
| ColumnName | — | string | — | Yes | — | unique trong bảng | SCHEMA | Yes / NONE | Tên field. [CFG-01 / CFG-08] |
| DataType | — | string | — | Yes | — | int, decimal, bool, enum, id, ref, list, asset, string, vector; typed | SCHEMA | Yes / NONE | Kiểu dữ liệu. [CFG-01 / CFG-08] |
| Unit | — | string | — | Yes | — | đơn vị canonical | SCHEMA | Yes / NONE | Đơn vị. [CFG-01 / CFG-08] |
| DefaultJSON | — | string | — | No | null | JSON hợp kiểu hoặc null | SCHEMA | Yes / NONE | Default nếu được duyệt/định nghĩa. [CFG-01 / CFG-08] |
| Required | — | bool | — | Yes | true | bool | SCHEMA | Yes / NONE | Không cho null nếu true. [CFG-01 / CFG-08] |
| MinValue | — | decimal | field unit | No | null | min<=max | SCHEMA | Yes / NONE | Miền hợp lệ. [CFG-01 / CFG-08] |
| MaxValue | — | decimal | field unit | No | null | min<=max | SCHEMA | Yes / NONE | Miền hợp lệ. [CFG-01 / CFG-08] |
| Precision | — | string | — | No | null | độ chính xác hợp lý | SCHEMA | Yes / NONE | Làm tròn khi export. [CFG-01 / CFG-08] |
| AllowedEnumValues | — | strings | — | Yes | [] | unique | SCHEMA | Yes / NONE | Whitelist enum. [CFG-01 / CFG-08] |
| OverrideScopes | — | strings | — | Yes | [] | whitelist | SCHEMA | Yes / NONE | Scope cho phép. [CFG-01 / CFG-08] |
| AllowedCombineModes | — | enumlist:REPLACE,ADD,MULTIPLY | — | Yes | [] | chỉ số cho ADD/MULTIPLY | SCHEMA | Yes / NONE | Cách hợp nhất. [CFG-01 / CFG-08] |
| Status | — | enum:LOCKED,REFERENCE,PROTOTYPE,TBD,SCHEMA,DERIVED,VALIDATED | — | Yes | SCHEMA | enum | SCHEMA | Yes / NONE | Phân biệt dữ liệu. [CFG-01 / CFG-08] |
| Editable | — | bool | — | Yes | true | false với LOCKED/DERIVED | SCHEMA | Yes / NONE | Cho chỉnh trực tiếp. [CFG-01 / CFG-08] |
| DecisionID | — | string | — | No | null | decision register | SCHEMA | Yes / NONE | Nguồn quyết định. [CFG-01 / CFG-08] |
| ValidationRuleIDs | FK | refs:ValidationRule | — | Yes | [] | IDs tồn tại | SCHEMA | Yes / NONE | Ràng buộc. [CFG-01 / CFG-08] |
| Description | — | string | — | Yes | — | nonempty | SCHEMA | Yes / NONE | Ý nghĩa. [CFG-01 / CFG-08] |


### CFG-02 — Player & Survival


#### DashProfile

Dash ngắn có i-frame theo D-EXP-23. **PK:** `DashProfileID` · **Nguồn:** 06 §2/4; CFG-02 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DashProfileID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [06 §2/4; CFG-02] |
| DashSpeed | — | decimal | u/s | Yes | 15 | >0 | REFERENCE | Yes / NONE | Tốc độ dash. [06 §2/4; CFG-02] |
| DashDuration | — | decimal | s | Yes | 0.22 | >0 | REFERENCE | Yes / NONE | Thời lượng. [06 §2/4; CFG-02] |
| DashCooldown | — | decimal | s | Yes | 1.2 | >=0 | REFERENCE | Yes / NONE | Hồi chiêu. [06 §2/4; CFG-02] |
| DashOxyCost | — | decimal | Oxy | Yes | 4 | >=0 | REFERENCE | Yes / NONE | Chi phí Oxy. [06 §2/4; CFG-02] |
| InvulnerabilityDuration | — | decimal | s | Yes | 0.2 | 0<=x<=DashDuration | REFERENCE | Yes / NONE | I-frame đầu dash. [06 §2/4; CFG-02] |
| DashDirectionMode | — | enum:MovementOrAim | — | Yes | MovementOrAim | enum | PROTOTYPE | Yes / NONE | Theo hướng đi, đứng yên theo aim. [06 §2/4; CFG-02] |


#### ExpeditionRules

Luật nhóm, thất bại và settlement. **PK:** `ExpeditionRulesID` · **Nguồn:** D-EXP-06/07/41/56–65; CFG-02 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ExpeditionRulesID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-06/07/41/56–65; CFG-02] |
| AllOnlineReadyToDepart | — | bool | — | Yes | true | true | LOCKED | No / NONE | Ready cả nhóm. [D-EXP-06/07/41/56–65; CFG-02] |
| StationUnlockedOnlyAfterGroupEnds | — | bool | — | Yes | true | true | LOCKED | No / NONE | Chờ mọi player ended. [D-EXP-06/07/41/56–65; CFG-02] |
| RetainedUnitCount | — | int | unit | Yes | 1 | =1 | LOCKED | No / NONE | Giữ 1 đơn vị khi fail. [D-EXP-06/07/41/56–65; CFG-02] |
| RetainOwnedEquipment | — | bool | — | Yes | true | true | LOCKED | No / NONE | Không mất gear cũ. [D-EXP-06/07/41/56–65; CFG-02] |
| RetainWarehouseAndTally | — | bool | — | Yes | true | true | LOCKED | No / NONE | Không mất kho/Tally. [D-EXP-06/07/41/56–65; CFG-02] |
| RespawnLostQuestItem | — | bool | — | Yes | true | true | LOCKED | No / NONE | Không mất truyện vĩnh viễn. [D-EXP-06/07/41/56–65; CFG-02] |
| DepositOnGroupEnd | — | bool | — | Yes | true | true | LOCKED | No / NONE | Chốt secure cargo khi group end. [D-EXP-06/07/41/56–65; CFG-02] |
| ReconnectGraceDuration | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Timeout mạng cần thống nhất. [D-EXP-06/07/41/56–65; CFG-02] |


#### ExtractionProfile

Recovery Corridor + Recall Beacon. **PK:** `ExtractionProfileID` · **Nguồn:** D-EXP-08/45/58/59; 06 §2; CFG-02 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ExtractionProfileID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-08/45/58/59; 06 §2; CFG-02] |
| CorridorLayoutID | FK | ref:MapLayout | — | Yes | — | existing | SCHEMA | Yes / NONE | Hình học vùng thoát. [D-EXP-08/45/58/59; 06 §2; CFG-02] |
| CorridorWidth | — | decimal | u | Yes | — | >0 | TBD | Yes / NONE | Bề rộng corridor. [D-EXP-08/45/58/59; 06 §2; CFG-02] |
| RecallDiscoveryRadius | — | decimal | u | Yes | 30 | >0 | REFERENCE | Yes / NONE | Tầm phát hiện. [D-EXP-08/45/58/59; 06 §2; CFG-02] |
| RecallActivationRange | — | decimal | u | Yes | 1.5 | >0 | REFERENCE | Yes / NONE | Tầm kích. [D-EXP-08/45/58/59; 06 §2; CFG-02] |
| RecallCancelRange | — | decimal | u | Yes | 2.5 | >=activation | REFERENCE | Yes / NONE | Ra xa hủy. [D-EXP-08/45/58/59; 06 §2; CFG-02] |
| RecallHoldDuration | — | decimal | s | Yes | 5 | >0 | REFERENCE | Yes / NONE | Giữ để thoát. [D-EXP-08/45/58/59; 06 §2; CFG-02] |
| RecallOxyDrain | — | bool | — | Yes | true | true | REFERENCE | Yes / NONE | Vẫn hao Oxy. [D-EXP-08/45/58/59; 06 §2; CFG-02] |
| InterruptOnDamage | — | bool | — | Yes | true | bool | REFERENCE | Yes / NONE | Hủy khi trúng đòn. [D-EXP-08/45/58/59; 06 §2; CFG-02] |
| InterruptOnRelease | — | bool | — | Yes | true | bool | REFERENCE | Yes / NONE | Hủy thả phím. [D-EXP-08/45/58/59; 06 §2; CFG-02] |
| BeaconCount | — | int | điểm | Yes | 1 | >=0 | REFERENCE | Yes / NONE | Baseline Outer Belt. [D-EXP-08/45/58/59; 06 §2; CFG-02] |
| BeaconReusable | — | bool | — | Yes | true | bool | REFERENCE | Yes / NONE | Mỗi người kích riêng. [D-EXP-08/45/58/59; 06 §2; CFG-02] |
| ReturnTransitionDuration | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Animation chuyển cảnh. [D-EXP-08/45/58/59; 06 §2; CFG-02] |
| SeparateExitAllowed | — | bool | — | Yes | true | true | LOCKED | No / NONE | Mỗi player có thể chọn lối khác. [D-EXP-58] |
| NoReentry | — | bool | — | Yes | true | true | LOCKED | No / NONE | Đã extract không vào lại. [D-EXP-59] |
| SecureLootOnExtraction | — | bool | — | Yes | true | true | LOCKED | No / NONE | Bảo toàn loot khi thoát. [D-EXP-59] |


#### OxyWarningProfile

Cảnh báo theo ngưỡng, không GPS/estimated return. **PK:** `OxyWarningProfileID` · **Nguồn:** D-EXP-05; CFG-02 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| OxyWarningProfileID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-05; CFG-02] |
| LowThreshold | — | decimal | ratio | Yes | 0.5 | 0<low<1 | PROTOTYPE | Yes / NONE | Ngưỡng thấp. [D-EXP-05; CFG-02] |
| CriticalThreshold | — | decimal | ratio | Yes | 0.25 | 0<critical<low | PROTOTYPE | Yes / NONE | Ngưỡng nguy cấp. [D-EXP-05; CFG-02] |
| EmergencyThreshold | — | decimal | ratio | Yes | 0.1 | 0<emergency<critical | PROTOTYPE | Yes / NONE | Ngưỡng khẩn cấp. [D-EXP-05; CFG-02] |
| WarningSFX | — | asset | — | No | null | asset tồn tại nếu dùng | TBD | Yes / NONE | Âm cảnh báo. [D-EXP-05; CFG-02] |
| EstimatedReturnOxy | — | bool | — | Yes | false | false theo checkpoint | LOCKED | No / NONE | Không dự báo Oxy về; đối chiếu transcript nếu nghiệm thu. [D-EXP-05/49] |


#### OxygenCache

Cache hữu hạn ngoài map. **PK:** `OxygenCacheID` · **Nguồn:** D-EXP-04; CFG-02 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| OxygenCacheID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-04; CFG-02] |
| RestoreAmount | — | decimal | Oxy | Yes | 60 | >0 | PROTOTYPE | Yes / NONE | Lượng hồi minh họa. [D-EXP-04; CFG-02] |
| UseDuration | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Thời gian tương tác. [D-EXP-04; CFG-02] |
| UseLimitPerTrip | — | int | lần | Yes | — | >=1 | TBD | Yes / NONE | Hữu hạn. [D-EXP-04; CFG-02] |
| SpawnProfileID | FK | ref:SpawnProfile | — | Yes | — | existing | SCHEMA | Yes / NONE | Nguồn spawn. [D-EXP-04; CFG-02] |


#### OxygenConsumable

Bình mang theo, tham chiếu item. **PK:** `OxygenConsumableID` · **Nguồn:** 06 §2; CFG-02 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| OxygenConsumableID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [06 §2; CFG-02] |
| ItemID | FK | ref:ItemDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Bình. [06 §2; CFG-02] |
| RestoreAmount | — | decimal | Oxy | Yes | 40 | >0 | REFERENCE | Yes / NONE | Hồi mỗi bình. [06 §2; CFG-02] |
| UseHoldDuration | — | decimal | s | Yes | 1.5 | >=0 | REFERENCE | Yes / NONE | Thời gian dùng. [06 §2; CFG-02] |
| MaxCarryPerTrip | — | int | unit | Yes | 2 | >=0 | REFERENCE | Yes / NONE | Giới hạn riêng consumable, không cap slot. [06 §2; CFG-02] |
| TotalRestoreCapRatio | — | decimal | ratio | Yes | 0.25 | 0..1 | PROTOTYPE | Yes / NONE | Giới hạn tổng hồi bằng bình mang theo trong chuyến. [06 §2; CFG-02] |
| UsableWhenSuffocating | — | bool | — | Yes | false | false | LOCKED | No / NONE | Không dùng khi ngạt. [D-EXP-06] |


#### OxygenProfile

Oxy hợp nhất: thời gian và sinh mạng. **PK:** `OxygenProfileID` · **Nguồn:** D-EXP-03–06; 06 §2; CFG-02 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| OxygenProfileID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-03–06; 06 §2; CFG-02] |
| OxygenCapacity | — | decimal | Oxy | Yes | 360 | >0 | REFERENCE | Yes / NONE | Dung lượng theo level. [D-EXP-03–06; 06 §2; CFG-02] |
| BaseConsumption | — | decimal | Oxy/s | Yes | 1 | >0 | REFERENCE | Yes / NONE | Hao nền. [D-EXP-03–06; 06 §2; CFG-02] |
| EnvironmentProfileID | FK | ref:EnvironmentProfile | — | No | null | existing | SCHEMA | Yes / NONE | Hệ số vùng. [D-EXP-03–06; 06 §2; CFG-02] |
| WarningProfileID | FK | ref:OxyWarningProfile | — | Yes | — | existing | SCHEMA | Yes / NONE | Ngưỡng cảnh báo. [D-EXP-03–06; 06 §2; CFG-02] |
| PassiveRegen | — | decimal | Oxy/s | Yes | 0 | =0 | LOCKED | No / NONE | Không tự hồi khi đứng yên. [D-EXP-04] |
| SeparatePlayerHP | — | bool | — | Yes | false | false | LOCKED | No / NONE | Không HP riêng. [D-EXP-03] |
| SeparateStamina | — | bool | — | Yes | false | false | LOCKED | No / NONE | Không stamina. [D-EXP-03] |
| CargoConsumptionMultiplier | — | decimal | ratio | Yes | 1 | =1 | LOCKED | No / NONE | Không hao Oxy do tải. [D-EXP-02] |
| SoloZeroOxyFailure | — | bool | — | Yes | true | true | LOCKED | No / NONE | Solo 0 Oxy thất bại. [D-EXP-06] |


#### OxygenDistance

Hao Oxy nhanh dần khi đi xa trạm, nội suy giữa các mốc. **PK:** `OxygenDistanceID` · **Nguồn:** Lead 2026-12-29 GD-179 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| OxygenDistanceID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [Lead 2026-12-29 GD-179] |
| Distance | — | decimal | u | Yes | — | >=0 và tăng dần theo hàng | LOCKED | Yes / NONE | Quãng cách tới trạm của mốc. Gần hơn mốc đầu thì lấy mốc đầu; xa hơn mốc cuối thì giữ mốc cuối. [Lead 2026-12-29 GD-179] |
| ConsumptionMultiplier | — | decimal | ratio | Yes | 1 | >=1 | LOCKED | Yes / NONE | Hệ số hao Oxy tại mốc. [Lead 2026-12-29 GD-179] |


#### PlayerMovement

Bay isometric assisted inertia, aim độc lập. **PK:** `PlayerMovementID` · **Nguồn:** D-EXP-01/02; 06 §2; CFG-02 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PlayerMovementID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-01/02; 06 §2; CFG-02] |
| MaxMoveSpeed | — | decimal | u/s | Yes | 6 | >0 | REFERENCE | Yes / Chapter | Tốc độ bay tối đa. [D-EXP-01/02; 06 §2; CFG-02] |
| Acceleration | — | decimal | u/s² | Yes | 18 | >0 | REFERENCE | Yes / Chapter | Gia tốc. [D-EXP-01/02; 06 §2; CFG-02] |
| Deceleration | — | decimal | u/s² | Yes | 12 | >0 | REFERENCE | Yes / NONE | Giảm tốc khi thả input. [D-EXP-01/02; 06 §2; CFG-02] |
| BrakeDeceleration | — | decimal | u/s² | Yes | 16 | >=Deceleration | REFERENCE | Yes / NONE | Giảm tốc khi thả phím hay cần để tự hãm (GD-172). [D-EXP-01/02; 06 §2; CFG-02] |
| TurnSpeed | — | decimal | deg/s | Yes | — | >0 | TBD | Yes / NONE | Tốc độ đổi hướng. [D-EXP-01/02; 06 §2; CFG-02] |
| AimIndependent | — | bool | — | Yes | true | true | LOCKED | No / NONE | Ngắm độc lập hướng bay. [D-EXP-01] |
| WallSlide | — | bool | — | Yes | true | bool | PROTOTYPE | Yes / NONE | Trượt tường. [D-EXP-01/02; 06 §2; CFG-02] |
| CornerCorrection | — | decimal | u | Yes | 0.25 | >=0 | PROTOTYPE | Yes / NONE | Tránh kẹt góc. [D-EXP-01/02; 06 §2; CFG-02] |
| ExternalForceSpeedCap | — | decimal | u/s | Yes | 12 | >0 | PROTOTYPE | Yes / NONE | Giới hạn tác động lực ngoài. [D-EXP-01/02; 06 §2; CFG-02] |
| CargoSpeedMultiplier | — | decimal | ratio | Yes | 1 | =1 | LOCKED | No / NONE | Không phạt tải. [D-EXP-02] |


#### PlayerRescueProfile

Co-op suffocation và share liên tục. **PK:** `PlayerRescueProfileID` · **Nguồn:** D-EXP-06/56–60; CFG-02 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PlayerRescueProfileID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-06/56–60; CFG-02] |
| SuffocationDuration | — | decimal | s | Yes | 12 | >0 | REFERENCE | Yes / NONE | Thời gian cứu. [D-EXP-06/56–60; CFG-02] |
| SuffocationMoveMultiplier | — | decimal | ratio | Yes | 0.4 | 0..1 | REFERENCE | Yes / NONE | Giảm tốc. [D-EXP-06/56–60; CFG-02] |
| ShareRange | — | decimal | u | Yes | 1.5 | >0 | REFERENCE | Yes / NONE | Tầm share. [D-EXP-06/56–60; CFG-02] |
| ShareTransferRate | — | decimal | Oxy/s | Yes | 10 | >0 | REFERENCE | Yes / NONE | Tốc độ truyền. [D-EXP-06/56–60; CFG-02] |
| RescueThreshold | — | decimal | Oxy | Yes | 30 | >0; <= capacity | REFERENCE | Yes / NONE | Mốc thoát ngạt. [D-EXP-06/56–60; CFG-02] |
| DonorMinimum | — | decimal | Oxy | Yes | 20 | >=0 | REFERENCE | Yes / NONE | Oxy tối thiểu của người cho. [D-EXP-06/56–60; CFG-02] |
| PostRescueInvulnerability | — | decimal | s | Yes | 2 | >=0 | REFERENCE | Yes / NONE | Bảo vệ sau cứu. [D-EXP-06/56–60; CFG-02] |
| PauseTimerOnlyOnActualTransfer | — | bool | — | Yes | true | true | LOCKED | No / NONE | Chỉ pause khi transfer >0. [D-EXP-60] |
| SuffocationAllowedActions | — | enumlist:Move,ReceiveOxy,RecoveryExit | — | Yes | ["Move","ReceiveOxy","RecoveryExit"] | không dash/weapon/recall/consumable/tow | LOCKED | No / NONE | Hành động khi ngạt. [D-EXP-06] |
| SpectateOnDeath | — | bool | — | Yes | true | true | LOCKED | No / NONE | Theo camera đồng đội sống, không tương tác. [D-EXP-57] |


#### TowProfile

Tether vật lý cho mission object, không phải Plasma Tether capture. **PK:** `TowProfileID` · **Nguồn:** D-EXP-62; CFG-02 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TowProfileID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-62; CFG-02] |
| AttachRange | — | decimal | u | Yes | 1.5 | >0 | PROTOTYPE | Yes / NONE | Tầm gắn. [D-EXP-62; CFG-02] |
| AttachDuration | — | decimal | s | Yes | 0.4 | >=0 | PROTOTYPE | Yes / NONE | Thời gian gắn. [D-EXP-62; CFG-02] |
| RopeLength | — | decimal | u | Yes | 3 | >0 | PROTOTYPE | Yes / NONE | Chiều dài dây. [D-EXP-62; CFG-02] |
| Stiffness | — | decimal | — | Yes | — | >=0 | TBD | Yes / NONE | Độ cứng kéo. [D-EXP-62; CFG-02] |
| Damping | — | decimal | — | Yes | — | >=0 | TBD | Yes / NONE | Giảm dao động. [D-EXP-62; CFG-02] |
| SoloSpeedMultiplier | — | decimal | ratio | Yes | 0.5 | >0..1 | PROTOTYPE | Yes / NONE | Tốc độ kéo 1P. [D-EXP-62; CFG-02] |
| TwoPlayerSpeedMultiplier | — | decimal | ratio | Yes | 0.65 | >=solo<=1 | PROTOTYPE | Yes / NONE | Tốc độ kéo 2P. [D-EXP-62; CFG-02] |
| ThreePlayerSpeedMultiplier | — | decimal | ratio | Yes | 0.8 | >=2P<=1 | PROTOTYPE | Yes / NONE | Profile tương lai. [D-EXP-62; CFG-02] |
| FourPlayerSpeedMultiplier | — | decimal | ratio | Yes | 0.95 | >=3P<=1 | PROTOTYPE | Yes / NONE | Profile tương lai. [D-EXP-62; CFG-02] |
| TowOxyMultiplier | — | decimal | ratio | Yes | 1.25 | >=1 | PROTOTYPE | Yes / NONE | Hao Oxy kéo. [D-EXP-62; CFG-02] |
| DashWhileTowing | — | bool | — | Yes | false | bool | PROTOTYPE | Yes / NONE | Không dash khi kéo. [D-EXP-62; CFG-02] |
| ReceiptRadius | — | decimal | u | Yes | 3 | >0 | PROTOTYPE | Yes / NONE | Điểm tiếp nhận. [D-EXP-62; CFG-02] |
| CountsAsCargo | — | bool | — | Yes | false | false | LOCKED | No / NONE | Ngoài Cargo. [D-EXP-62] |


### CFG-03 — Map Generation & World


#### ChunkDefinition

Pool chunk kỹ thuật; không tạo dungeon room giả. **PK:** `ChunkDefinitionID` · **Nguồn:** D-EXP-47/48; CFG-03 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ChunkDefinitionID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-47/48; CFG-03] |
| ChunkType | — | enum:OpenArea,Corridor,CreatureNest,LargeWreck,RewardArea | — | Yes | — | enum | SCHEMA | Yes / NONE | Loại chunk. [D-EXP-47/48; CFG-03] |
| PrefabID | — | asset | — | Yes | — | valid | TBD | Yes / NONE | Asset. [D-EXP-47/48; CFG-03] |
| Weight | — | decimal | weight | Yes | 1 | >=0 | PROTOTYPE | Yes / Zone,Phase | Trọng số chọn. [D-EXP-47/48; CFG-03] |
| AllowedZoneIDs | FK | refs:ZoneDefinition | — | Yes | [] | nonempty when enabled | SCHEMA | Yes / NONE | Zone. [D-EXP-47/48; CFG-03] |
| DepthTags | — | strings | — | Yes | [] | valid tags | SCHEMA | Yes / NONE | Vị trí sâu/nông. [D-EXP-47/48; CFG-03] |
| AllowedRotations | — | ints | deg | Yes | [0] | multiples of 90 if supported | PROTOTYPE | Yes / NONE | Xoay phù hợp geometry. [D-EXP-47/48; CFG-03] |
| MaxUsesPerLayout | — | int | chunk | No | null | >=1 or null | SCHEMA | Yes / NONE | Giới hạn lặp. [D-EXP-47/48; CFG-03] |
| ConnectorIDs | FK | refs:Connector | — | Yes | [] | matching edges | SCHEMA | Yes / NONE | Điểm nối. [D-EXP-47/48; CFG-03] |
| SpawnMarkerIDs | FK | refs:SpawnMarker | — | Yes | [] | existing | SCHEMA | Yes / NONE | Marker. [D-EXP-47/48; CFG-03] |
| RiskTag | — | enum:Low,Medium,High | — | Yes | Low | enum | PROTOTYPE | Yes / NONE | Độ rủi ro. [D-EXP-47/48; CFG-03] |
| Tags | — | strings | — | Yes | [] | stable | SCHEMA | Yes / NONE | Habitat/metadata. [D-EXP-47/48; CFG-03] |


#### Connector

Kết nối geometry theo chunk; không door mặc định. **PK:** `ConnectorID` · **Nguồn:** CFG-03 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ConnectorID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-03] |
| ChunkID | FK | ref:ChunkDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Chunk. [CFG-03] |
| Position | — | vec2 | u | Yes | — | edge | SCHEMA | Yes / NONE | Vị trí tương đối. [CFG-03] |
| Facing | — | decimal | deg | Yes | — | 0..360 | SCHEMA | Yes / NONE | Hướng. [CFG-03] |
| PassageWidth | — | decimal | u | Yes | 8 | >0 | REFERENCE | Yes / NONE | Kích thước. [CFG-03] |
| CompatibleTags | — | strings | — | Yes | [] | valid | SCHEMA | Yes / NONE | Nối hợp lệ. [CFG-03] |


#### EnvironmentProfile

Hazard nền/oxy theo zone, không dùng HP riêng. **PK:** `EnvironmentProfileID` · **Nguồn:** CFG-02/03; D-EXP-46 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| EnvironmentProfileID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-02/03; D-EXP-46] |
| EnvironmentTag | — | string | — | Yes | — | stable | SCHEMA | Yes / NONE | Loại môi trường. [CFG-02/03; D-EXP-46] |
| BaseOxyMultiplier | — | decimal | ratio | Yes | 1 | >=0 | REFERENCE | Yes / Chapter,Zone,Phase,ZonePhase | Hệ số hao nền; 1/2.5/4 tham chiếu. [CFG-02/03; D-EXP-46] |
| SuitMitigationCurveID | FK | ref:CurveDefinition | — | No | null | nonnegative | TBD | Yes / NONE | Giảm hao theo tier. [CFG-02/03; D-EXP-46] |
| EnvironmentVFXID | — | asset | — | No | null | valid asset | TBD | Yes / NONE | Hiệu ứng. [CFG-02/03; D-EXP-46] |


#### HazardProfile

Chướng ngại + cơ hội, đường né luôn có. **PK:** `HazardProfileID` · **Nguồn:** D-EXP-52/53; CFG-03 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| HazardProfileID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-52/53; CFG-03] |
| PrefabID | — | asset | — | Yes | — | valid | TBD | Yes / NONE | Model. [D-EXP-52/53; CFG-03] |
| HazardType | — | enum:MovingDebris,ElectricCable,Vent,Custom | — | Yes | — | registered | SCHEMA | Yes / NONE | Hành vi. [D-EXP-52/53; CFG-03] |
| Shape | — | enum:Circle,Cone,Line,Polygon | — | Yes | — | enum | SCHEMA | Yes / NONE | Vùng hiệu lực. [D-EXP-52/53; CFG-03] |
| Radius | — | decimal | u | No | null | >=0 | TBD | Yes / NONE | Bán kính. [D-EXP-52/53; CFG-03] |
| Length | — | decimal | u | No | null | >=0 | TBD | Yes / NONE | Chiều dài. [D-EXP-52/53; CFG-03] |
| Width | — | decimal | u | No | null | >=0 | TBD | Yes / NONE | Chiều rộng. [D-EXP-52/53; CFG-03] |
| TelegraphDuration | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Cảnh báo. [D-EXP-52/53; CFG-03] |
| ActiveDuration | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Thời gian hoạt động. [D-EXP-52/53; CFG-03] |
| Cooldown | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Chu kỳ. [D-EXP-52/53; CFG-03] |
| OxyDamage | — | decimal | Oxy | Yes | — | >=0 | TBD | Yes / Zone,Phase | Damage; không blanket scale. [D-EXP-52/53; CFG-03] |
| HitInterval | — | decimal | s | Yes | — | >0 | TBD | Yes / NONE | Tần suất va chạm. [D-EXP-52/53; CFG-03] |
| KnockbackProfileID | FK | ref:HitReaction | — | No | null | existing | SCHEMA | Yes / NONE | Phản ứng. [D-EXP-52/53; CFG-03] |
| MovementBoostMultiplier | — | decimal | ratio | Yes | 1 | >=0 | PROTOTYPE | Yes / NONE | Cơ hội hỗ trợ di chuyển. [D-EXP-52/53; CFG-03] |
| AllowedTargets | — | strings | — | Yes | ["Player"] | typed tags | PROTOTYPE | Yes / NONE | Đối tượng. [D-EXP-52/53; CFG-03] |
| RequiredBypass | — | bool | — | Yes | true | true | LOCKED | No / NONE | Luôn đường né hợp lệ. [D-EXP-53] |
| SafetyClearance | — | decimal | u | Yes | — | >=0 | TBD | Yes / NONE | Khoảng né. [D-EXP-52/53; CFG-03] |
| VFXID | — | asset | — | No | null | valid | TBD | Yes / NONE | Feedback. [D-EXP-52/53; CFG-03] |
| SFXID | — | asset | — | No | null | valid | TBD | Yes / NONE | Audio. [D-EXP-52/53; CFG-03] |


#### Landmark

Anchor/POI đặc biệt; position cố định hoặc discovery. **PK:** `LandmarkID` · **Nguồn:** D-EXP-48/49; CFG-03 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| LandmarkID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-48/49; CFG-03] |
| LayoutID | FK | ref:MapLayout | — | Yes | — | existing | SCHEMA | Yes / NONE | Layout chứa. [D-EXP-48/49; CFG-03] |
| LandmarkType | — | enum:RecoveryCorridor,Station,Story,SpecialPOI,Beacon | — | Yes | — | enum | SCHEMA | Yes / NONE | Loại. [D-EXP-48/49; CFG-03] |
| Position | — | vec2 | u | Yes | — | within layout | TBD | Yes / NONE | Vị trí anchor. [D-EXP-48/49; CFG-03] |
| PrefabID | — | asset | — | No | null | asset valid | TBD | Yes / NONE | Asset. [D-EXP-48/49; CFG-03] |
| IsPermanent | — | bool | — | Yes | true | bool | SCHEMA | Yes / NONE | Marker vĩnh viễn khi đã biết. [D-EXP-48/49; CFG-03] |
| DiscoveryRadius | — | decimal | u | Yes | — | >=0 | TBD | Yes / NONE | Tầm reveal. [D-EXP-48/49; CFG-03] |
| UnlockConditionID | FK | ref:ConditionDefinition | — | No | null | existing | SCHEMA | Yes / NONE | Điều kiện. [D-EXP-48/49; CFG-03] |


#### MapAnchorInstance

Anchor position trong layout; khóa instance theo story. **PK:** `MapAnchorInstanceID` · **Nguồn:** D-EXP-48; CFG-03 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| MapAnchorInstanceID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-48; CFG-03] |
| LayoutID | FK | ref:MapLayout | — | Yes | — | existing | SCHEMA | Yes / NONE | Layout. [D-EXP-48; CFG-03] |
| LandmarkID | FK | ref:Landmark | — | Yes | — | existing | SCHEMA | Yes / NONE | Anchor. [D-EXP-48; CFG-03] |
| GridPosition | — | vec2 | chunk | Yes | — | inside grid | TBD | Yes / NONE | Cell. [D-EXP-48; CFG-03] |
| Rotation | — | decimal | deg | Yes | 0 | compatible with connector | PROTOTYPE | Yes / NONE | Xoay. [D-EXP-48; CFG-03] |


#### MapLayout

Anchored procedural map / branch map handcrafted. **PK:** `MapLayoutID` · **Nguồn:** 06 §7; CFG-03 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| MapLayoutID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [06 §7; CFG-03] |
| GenerationMode | — | enum:AnchoredProcedural,Handcrafted | — | Yes | AnchoredProcedural | AnchoredProcedural for expedition layout; Handcrafted for branch; enum | SCHEMA | Yes / NONE | Phân loại layout, không đảo thiết kế Anchored Procedural của map chính. [D-EXP-48] |
| GridColumns | — | int | chunk | Yes | 4 | >=1 | REFERENCE | Yes / NONE | Lưới kỹ thuật. [06 §7; CFG-03] |
| GridRows | — | int | chunk | Yes | 3 | >=1 | REFERENCE | Yes / NONE | Lưới kỹ thuật. [06 §7; CFG-03] |
| ChunkWidth | — | decimal | u | Yes | 40 | >0 | REFERENCE | Yes / NONE | Kích thước chunk. [06 §7; CFG-03] |
| ChunkHeight | — | decimal | u | Yes | 24 | >0 | REFERENCE | Yes / NONE | Kích thước chunk. [06 §7; CFG-03] |
| MinPassageWidth | — | decimal | u | Yes | 3 | >0 | PROTOTYPE | Yes / NONE | Lối hẹp tối thiểu. [06 §7; CFG-03] |
| MainPassageWidth | — | decimal | u | Yes | 6 | >=min | PROTOTYPE | Yes / NONE | Lối chính. [06 §7; CFG-03] |
| ConnectorWidth | — | decimal | u | Yes | 8 | >0 | REFERENCE | Yes / NONE | Điểm nối kỹ thuật không phải cửa. [06 §7; CFG-03] |
| MinimumAlternateRoutes | — | int | route | Yes | 1 | >=0; hazard bypass bắt buộc | PROTOTYPE | Yes / NONE | Đường vòng. [06 §7; CFG-03] |
| MaxAdjacentHighRiskChunks | — | int | chunk | Yes | 1 | >=0 | PROTOTYPE | Yes / NONE | Giới hạn cụm nguy hiểm. [06 §7; CFG-03] |
| MaxRepeatedDynamicChunkRatio | — | decimal | ratio | Yes | 0.5 | 0..1 | PROTOTYPE | Yes / NONE | Kiểm đa dạng. [06 §7; CFG-03] |
| MaxGenerationAttempts | — | int | lần | Yes | 20 | >=1 | REFERENCE | Yes / NONE | Sau đó fallback hợp lệ. [06 §7; CFG-03] |
| FallbackLayoutAssetID | — | asset | — | Yes | — | reachable layout | TBD | Yes / NONE | Map fallback. [06 §7; CFG-03] |
| SeedStrategy | — | enum:WorldDay | — | Yes | WorldDay | enum | PROTOTYPE | Yes / NONE | Seed ổn định host. [06 §7; CFG-03] |
| AnchorIDs | FK | refs:Landmark | — | Yes | [] | required anchors exist | SCHEMA | Yes / NONE | Điểm cố định. [06 §7; CFG-03] |


#### NavigationProfile

UI-only Fog & shared discovery. **PK:** `NavigationProfileID` · **Nguồn:** D-EXP-49; CFG-03 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| NavigationProfileID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-49; CFG-03] |
| MinimapEnabled | — | bool | — | Yes | true | true | LOCKED | No / NONE | Minimap. [D-EXP-49; CFG-03] |
| WorldMapEnabled | — | bool | — | Yes | true | true | LOCKED | No / NONE | World map. [D-EXP-49; CFG-03] |
| FogUIOnly | — | bool | — | Yes | true | true | LOCKED | No / NONE | Không che world gameplay. [D-EXP-49; CFG-03] |
| RevealRadius | — | decimal | u | Yes | — | >0 | TBD | Yes / NONE | Scope reveal. [D-EXP-49; CFG-03] |
| ShareDiscovery | — | bool | — | Yes | true | true | LOCKED | No / NONE | Co-op chia sẻ. [D-EXP-49; CFG-03] |
| ResetDynamicEachTrip | — | bool | — | Yes | true | true | LOCKED | No / NONE | Dynamic làm mới. [D-EXP-49; CFG-03] |
| PersistKnownLandmarks | — | bool | — | Yes | true | true | LOCKED | No / NONE | Giữ anchor. [D-EXP-49; CFG-03] |
| ShowCorridorZoneTeammates | — | bool | — | Yes | true | true | LOCKED | No / NONE | Hiện thông tin định hướng. [D-EXP-49; CFG-03] |
| ShowOrdinaryResourcesCreatures | — | bool | — | Yes | false | false | LOCKED | No / NONE | Không hiện loot/quái thường. [D-EXP-49; CFG-03] |
| ShowPOIOnlyAfterDiscovery | — | bool | — | Yes | true | true | LOCKED | No / NONE | POI/Beacon phát hiện. [D-EXP-49; CFG-03] |
| ManualPinEnabled | — | bool | — | Yes | true | bool | PROTOTYPE | Yes / NONE | Pin thủ công đề xuất. [D-EXP-49; CFG-03] |
| AutoRouteEnabled | — | bool | — | Yes | false | false | LOCKED | No / NONE | Không GPS. [D-EXP-49; CFG-03] |


#### SpawnEntry

Dòng content eligible theo zone/depth/phase. **PK:** `SpawnEntryID` · **Nguồn:** CFG-03 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SpawnEntryID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-03] |
| SpawnProfileID | FK | ref:SpawnProfile | — | Yes | — | existing | SCHEMA | Yes / NONE | Bảng sở hữu. [CFG-03] |
| ContentType | — | enum:ResourceNode,CreatureDefinition,HazardProfile,Landmark,OxygenCache,FieldEquipmentDrop,SalvageContainer | — | Yes | — | enum | SCHEMA | Yes / NONE | Loại. [CFG-03] |
| ContentID | — | string | — | Yes | — | resolve type | SCHEMA | Yes / NONE | ID entity. [CFG-03] |
| Weight | — | decimal | weight | Yes | 1 | >=0 | PROTOTYPE | Yes / Chapter,Zone,Phase,ZonePhase | Trọng số chọn. [CFG-03] |
| MinCount | — | int | entity | Yes | 0 | >=0 | PROTOTYPE | Yes / NONE | Số tối thiểu. [CFG-03] |
| MaxCount | — | int | entity | No | null | >=min or null | TBD | Yes / NONE | Số tối đa. [CFG-03] |
| RequiredHabitatTags | — | strings | — | Yes | [] | valid | SCHEMA | Yes / NONE | Habitat. [CFG-03] |
| DepthTags | — | strings | — | Yes | [] | valid | SCHEMA | Yes / NONE | Depth. [CFG-03] |
| AllowedPhaseIDs | FK | refs:DayPhase | — | Yes | [] | empty=all valid | SCHEMA | Yes / NONE | Pha. [CFG-03] |
| UnlockConditionID | FK | ref:ConditionDefinition | — | No | null | existing | SCHEMA | Yes / NONE | Gate. [CFG-03] |
| RarityID | — | string | — | No | null | presentation/rarity group | SCHEMA | Yes / NONE | Phân nhóm, không tự đặt xác suất. [CFG-03] |


#### SpawnMarker

Điểm đặt entity; marker của chunk. **PK:** `SpawnMarkerID` · **Nguồn:** CFG-03; D-EXP-50 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SpawnMarkerID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-03; D-EXP-50] |
| ChunkID | FK | ref:ChunkDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Chunk. [CFG-03; D-EXP-50] |
| LocalPosition | — | vec2 | u | Yes | — | walkable/valid | SCHEMA | Yes / NONE | Vị trí. [CFG-03; D-EXP-50] |
| MarkerType | — | enum:Resource,Creature,Hazard,POI,Beacon,Cache,Equipment | — | Yes | — | enum | SCHEMA | Yes / NONE | Nhóm nội dung. [CFG-03; D-EXP-50] |
| HabitatTags | — | strings | — | Yes | [] | match entry | SCHEMA | Yes / NONE | Môi trường. [CFG-03; D-EXP-50] |
| SpawnRadius | — | decimal | u | Yes | — | >=0 | TBD | Yes / NONE | Bán kính đặt vật. [CFG-03; D-EXP-50] |
| MinSpacing | — | decimal | u | Yes | 2 | >=0 | PROTOTYPE | Yes / NONE | Khoảng cách. [CFG-03; D-EXP-50] |
| ClusterAllowed | — | bool | — | Yes | false | bool | PROTOTYPE | Yes / NONE | Cụm. [CFG-03; D-EXP-50] |


#### SpawnProfile

Budget theo group, weighted marker, coverage; no respawn. **PK:** `SpawnProfileID` · **Nguồn:** D-EXP-50/51/54/55; 06 §8; CFG-03 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SpawnProfileID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-50/51/54/55; 06 §8; CFG-03] |
| ZoneID | FK | ref:ZoneDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Zone. [D-EXP-50/51/54/55; 06 §8; CFG-03] |
| PhaseID | FK | ref:DayPhase | — | No | null | phase eligible | SCHEMA | Yes / NONE | Day/Night. [D-EXP-50/51/54/55; 06 §8; CFG-03] |
| ResourceMarkerFillRatio | — | decimal | ratio | Yes | 0.4 | 0..1 | REFERENCE | Yes / Zone,Phase,ZonePhase,Coop | Baseline solo. [D-EXP-50/51/54/55; 06 §8; CFG-03] |
| CreatureMarkerFillRatio | — | decimal | ratio | Yes | 0.4 | 0..1 | REFERENCE | Yes / Zone,Phase,ZonePhase,Coop | Baseline solo. [D-EXP-50/51/54/55; 06 §8; CFG-03] |
| HazardChunkRatio | — | decimal | ratio | Yes | 0.3 | 0..1 | REFERENCE | Yes / Zone,Phase,ZonePhase | Baseline. [D-EXP-50/51/54/55; 06 §8; CFG-03] |
| RareInnerRatio | — | decimal | ratio | Yes | 0.05 | 0..1 | REFERENCE | Yes / NONE | Tỷ lệ hiếm nửa trong theo GDD cũ; kiểm lại hướng depth, không khóa. [D-EXP-50/51/54/55; 06 §8; CFG-03] |
| RareOuterRatio | — | decimal | ratio | Yes | 0.15 | 0..1 | REFERENCE | Yes / NONE | Tỷ lệ hiếm nửa ngoài theo GDD cũ; kiểm lại hướng depth, không khóa. [D-EXP-50/51/54/55; 06 §8; CFG-03] |
| ScrapMaxRatio | — | decimal | ratio | Yes | 0.25 | 0..1 | PROTOTYPE | Yes / NONE | Không độc chiếm pool. [D-EXP-50/51/54/55; 06 §8; CFG-03] |
| MinClusterSize | — | int | entity | Yes | 2 | >=1 | PROTOTYPE | Yes / NONE | Số thành viên cụm tối thiểu. [D-EXP-50/51/54/55; 06 §8; CFG-03] |
| MaxClusterSize | — | int | entity | Yes | 3 | >=min | PROTOTYPE | Yes / NONE | Số tối đa. [D-EXP-50/51/54/55; 06 §8; CFG-03] |
| ClusterRadius | — | decimal | u | Yes | 4 | >0 | PROTOTYPE | Yes / NONE | Bán kính. [D-EXP-50/51/54/55; 06 §8; CFG-03] |
| MinCoverageRatio | — | decimal | ratio | Yes | — | 0..1 | TBD | Yes / NONE | Coverage tối thiểu. [D-EXP-50/51/54/55; 06 §8; CFG-03] |
| MaxEmptyArea | — | decimal | u² | Yes | — | >=0 | TBD | Yes / NONE | Khoảng trống. [D-EXP-50/51/54/55; 06 §8; CFG-03] |
| BudgetPerGroup | — | map:int | entity | Yes | — | nonnegative counts per group | TBD | Yes / NONE | Giới hạn từng loại. [D-EXP-50/51/54/55; 06 §8; CFG-03] |
| EntryIDs | FK | refs:SpawnEntry | — | Yes | [] | existing | SCHEMA | Yes / NONE | Pool spawn. [D-EXP-50/51/54/55; 06 §8; CFG-03] |
| RespawnWithinExpedition | — | bool | — | Yes | false | false ambient | LOCKED | No / NONE | Không respawn ambient; summon boss riêng. [D-EXP-50] |


#### SpawnScalingProfile

Hệ số co-op độc lập theo content group. **PK:** `SpawnScalingProfileID` · **Nguồn:** D-EXP-51; CFG-03 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SpawnScalingProfileID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-51; CFG-03] |
| PlayerCount | — | int | người | Yes | — | >=1 | SCHEMA | Yes / NONE | Quy mô lúc xuất phát. [D-EXP-51; CFG-03] |
| ResourceMultiplier | — | decimal | ratio | Yes | 1 | >=0 | PROTOTYPE | Yes / Coop | Tài nguyên. [D-EXP-51; CFG-03] |
| CreatureMultiplier | — | decimal | ratio | Yes | 1 | >=0 | PROTOTYPE | Yes / Coop | Sinh vật. [D-EXP-51; CFG-03] |
| HazardMultiplier | — | decimal | ratio | Yes | 1 | >=0 | PROTOTYPE | Yes / Coop | Hazard. [D-EXP-51; CFG-03] |
| POIMultiplier | — | decimal | ratio | Yes | 1 | >=0 | PROTOTYPE | Yes / Coop | POI. [D-EXP-51; CFG-03] |
| CacheMultiplier | — | decimal | ratio | Yes | 1 | >=0 | PROTOTYPE | Yes / Coop | Cache. [D-EXP-51; CFG-03] |


#### ZoneDefinition

Layered Debris Belt, natural connectivity; story gate. **PK:** `ZoneDefinitionID` · **Nguồn:** D-EXP-45–55; 06 §7; CFG-03 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ZoneDefinitionID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-45–55; 06 §7; CFG-03] |
| NameKey | — | string | — | Yes | — | localization key | SCHEMA | Yes / NONE | Tên zone. [D-EXP-45–55; 06 §7; CFG-03] |
| OrderIndex | — | int | — | Yes | — | >=0 unique | SCHEMA | Yes / NONE | Thứ tự từ Station. [D-EXP-45–55; 06 §7; CFG-03] |
| UnlockConditionID | FK | ref:ConditionDefinition | — | No | null | world story condition | SCHEMA | Yes / NONE | Mở zone. [D-EXP-45–55; 06 §7; CFG-03] |
| LayoutID | FK | ref:MapLayout | — | Yes | — | existing | SCHEMA | Yes / NONE | Map layout. [D-EXP-45–55; 06 §7; CFG-03] |
| ChunkPoolIDs | FK | refs:ChunkDefinition | — | Yes | [] | nonempty khi active | SCHEMA | Yes / NONE | Pool chunk. [D-EXP-45–55; 06 §7; CFG-03] |
| SpawnProfileID | FK | ref:SpawnProfile | — | Yes | — | existing | SCHEMA | Yes / NONE | Phân bố spawn. [D-EXP-45–55; 06 §7; CFG-03] |
| EnvironmentProfileID | FK | ref:EnvironmentProfile | — | Yes | — | existing | SCHEMA | Yes / NONE | Môi trường. [D-EXP-45–55; 06 §7; CFG-03] |
| NavigationProfileID | FK | ref:NavigationProfile | — | Yes | — | existing | SCHEMA | Yes / NONE | Fog/marker. [D-EXP-45–55; 06 §7; CFG-03] |
| RecommendedSuitTier | — | int | tier | Yes | — | >=0 | TBD | Yes / NONE | Mốc sống sót, không khóa tuyệt đối zone đã mở. [D-EXP-45–55; 06 §7; CFG-03] |
| NightSpawnProfileID | FK | ref:SpawnProfile | — | No | null | optional | TBD | Yes / NONE | Phân bố đêm riêng. [D-EXP-45–55; 06 §7; CFG-03] |
| HazardProfileIDs | FK | refs:HazardProfile | — | Yes | [] | existing | SCHEMA | Yes / NONE | Hazard khả dụng. [D-EXP-45–55; 06 §7; CFG-03] |
| CoopProfileID | FK | ref:SpawnScalingProfile | — | Yes | — | existing | SCHEMA | Yes / NONE | Scale riêng theo nhóm. [D-EXP-45–55; 06 §7; CFG-03] |


### CFG-04 — Driftlife, Combat & Equipment


#### AIProfile

Thư viện hành vi, không attack ticket. **PK:** `AIProfileID` · **Nguồn:** D-EXP-25/26/34/37; CFG-04 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AIProfileID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-25/26/34/37; CFG-04] |
| BehaviorModules | — | enumlist:Idle,Patrol,Flee,Chase,Attack,Return,GroupAlert | — | Yes | [] | nonempty | SCHEMA | Yes / NONE | Các module enabled. [D-EXP-25/26/34/37; CFG-04] |
| DetectionRadius | — | decimal | u | Yes | — | >=0 | TBD | Yes / NONE | Tầm phát hiện. [D-EXP-25/26/34/37; CFG-04] |
| DetectionAngle | — | decimal | deg | Yes | — | 0..360 | TBD | Yes / NONE | Góc theo loài. [D-EXP-25/26/34/37; CFG-04] |
| HearingRadius | — | decimal | u | No | null | >=0 | TBD | Yes / NONE | Optional hearing. [D-EXP-25/26/34/37; CFG-04] |
| RequiresLineOfSight | — | bool | — | Yes | true | bool | PROTOTYPE | Yes / NONE | Tầm nhìn. [D-EXP-25/26/34/37; CFG-04] |
| DetectionConfirmTime | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Độ trễ. [D-EXP-25/26/34/37; CFG-04] |
| AggroDelay | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Độ trễ tấn công. [D-EXP-25/26/34/37; CFG-04] |
| ChaseRadius | — | decimal | u | Yes | — | >=0 | TBD | Yes / NONE | Phạm vi. [D-EXP-25/26/34/37; CFG-04] |
| TerritoryRadius | — | decimal | u | Yes | — | >=0 | TBD | Yes / NONE | Lãnh thổ. [D-EXP-25/26/34/37; CFG-04] |
| DisengageDistance | — | decimal | u | Yes | — | >=0 | TBD | Yes / NONE | Khoảng bỏ đuổi. [D-EXP-25/26/34/37; CFG-04] |
| DisengageDelay | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Thời gian bỏ. [D-EXP-25/26/34/37; CFG-04] |
| MemoryDuration | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Nhớ target. [D-EXP-25/26/34/37; CFG-04] |
| RetargetInterval | — | decimal | s | Yes | — | >0 | TBD | Yes / NONE | Tái nhắm. [D-EXP-25/26/34/37; CFG-04] |
| TargetStrategy | — | enum:Nearest,RecentAttacker,SpeciesSpecific | — | Yes | Nearest | enum | PROTOTYPE | Yes / NONE | Chọn mục tiêu. [D-EXP-25/26/34/37; CFG-04] |
| FleeDuration | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Thời gian chạy trốn. [D-EXP-25/26/34/37; CFG-04] |
| FleeRestDuration | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Thời gian nghỉ. [D-EXP-25/26/34/37; CFG-04] |
| AttackTicketEnabled | — | bool | — | Yes | false | false | LOCKED | No / NONE | Tấn công độc lập. [D-EXP-25] |


#### AmmoPickup

Nhặt đạn ngoài map, chỉ tương thích thiết bị. **PK:** `AmmoPickupID` · **Nguồn:** D-EXP-21; CFG-04 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AmmoPickupID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-21; CFG-04] |
| PickupItemID | FK | ref:ItemDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Token pickup. [D-EXP-21; CFG-04] |
| CompatibleEquipmentIDs | FK | refs:EquipmentDefinition | — | Yes | [] | nonempty | SCHEMA | Yes / NONE | Tương thích. [D-EXP-21; CFG-04] |
| AmmoPickupAmount | — | int | viên | Yes | — | >0 | TBD | Yes / NONE | Lượng đạn. [D-EXP-21; CFG-04] |


#### AmmoProfile

Đạn theo instance; nạp đầy đầu chuyến miễn phí. **PK:** `AmmoProfileID` · **Nguồn:** D-EXP-15/21; CFG-04 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AmmoProfileID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-15/21; CFG-04] |
| AmmoMode | — | enum:Infinite,Limited | — | Yes | — | Tether=Infinite | SCHEMA | Yes / NONE | Loại. [D-EXP-15/21; CFG-04] |
| AmmoCapacity | — | int | viên | No | null | >=1 limited; null infinite | TBD | Yes / NONE | Dung tích. [D-EXP-15/21; CFG-04] |
| AmmoCostPerUse | — | int | viên | Yes | — | >=0; >0 limited | TBD | Yes / NONE | Tiêu hao. [D-EXP-15/21; CFG-04] |
| RefillOnDeparture | — | bool | — | Yes | true | true limited | LOCKED | No / NONE | Nạp free đầu chuyến. [D-EXP-15/21; CFG-04] |
| RefillOnSwitch | — | bool | — | Yes | false | false | LOCKED | No / NONE | Không refill đổi gear. [D-EXP-15/21; CFG-04] |
| AmmoDropTableID | FK | ref:LootTable | — | No | null | existing | TBD | Yes / NONE | Loot đạn. [D-EXP-15/21; CFG-04] |


#### AttackPattern

Telegraph, active, recovery; hit reaction per attack. **PK:** `AttackPatternID` · **Nguồn:** D-EXP-24; CFG-04 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AttackPatternID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-24; CFG-04] |
| AttackType | — | enum:Dash,Line,Cone,Area,Projectile,Contact | — | Yes | — | enum | SCHEMA | Yes / NONE | Loại. [D-EXP-24; CFG-04] |
| SelectionWeight | — | decimal | weight | Yes | 1 | >=0 | PROTOTYPE | Yes / NONE | Chọn đòn. [D-EXP-24; CFG-04] |
| MinActivationRange | — | decimal | u | Yes | 0 | >=0 | PROTOTYPE | Yes / NONE | Tầm nhỏ nhất. [D-EXP-24; CFG-04] |
| MaxActivationRange | — | decimal | u | Yes | — | >=Min | TBD | Yes / NONE | Tầm lớn nhất. [D-EXP-24; CFG-04] |
| AttackLength | — | decimal | u | No | null | >=0 when used | TBD | Yes / NONE | Chiều dài. [D-EXP-24; CFG-04] |
| AttackWidth | — | decimal | u | No | null | >=0 when used | TBD | Yes / NONE | Bề rộng. [D-EXP-24; CFG-04] |
| AttackRadius | — | decimal | u | No | null | >=0 when used | TBD | Yes / NONE | Bán kính. [D-EXP-24; CFG-04] |
| AttackAngle | — | decimal | deg | No | null | 0..360 | TBD | Yes / NONE | Góc. [D-EXP-24; CFG-04] |
| AttackMoveSpeed | — | decimal | u/s | No | null | >=0 | TBD | Yes / NONE | Tốc độ lao. [D-EXP-24; CFG-04] |
| OxyDamage | — | decimal | Oxy | Yes | — | >=0 | TBD | Yes / Chapter,Zone,Coop | Damage Oxy. [D-EXP-24; CFG-04] |
| TelegraphDuration | — | decimal | s | Yes | — | >=0; validate avoidability | TBD | Yes / NONE | Báo trước. [D-EXP-24; CFG-04] |
| ActiveDuration | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Thời gian gây hit. [D-EXP-24; CFG-04] |
| RecoveryDuration | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Hồi sau đòn. [D-EXP-24; CFG-04] |
| Cooldown | — | decimal | s | Yes | — | >=0 | TBD | Yes / Coop | Hồi chiêu. [D-EXP-24; CFG-04] |
| HitInterval | — | decimal | s | No | null | >0 if multihit | TBD | Yes / NONE | Khoảng hit. [D-EXP-24; CFG-04] |
| MaxHitsPerTarget | — | int | hit | Yes | 1 | >=1 | PROTOTYPE | Yes / NONE | Số hit. [D-EXP-24; CFG-04] |
| TargetLockTiming | — | enum:StartTelegraph,EndTelegraph,Active | — | Yes | EndTelegraph | enum | PROTOTYPE | Yes / NONE | Khóa aim. [D-EXP-24; CFG-04] |
| CanTrackDuringTelegraph | — | bool | — | Yes | true | bool | PROTOTYPE | Yes / NONE | Xoay. [D-EXP-24; CFG-04] |
| AttackInterruptRules | — | strings | — | Yes | [] | typed | TBD | Yes / NONE | Điều kiện ngắt. [D-EXP-24; CFG-04] |
| HitReactionProfileID | FK | ref:HitReaction | — | Yes | — | existing | SCHEMA | Yes / NONE | Reaction. [D-EXP-24; CFG-04] |
| TelegraphVFXID | — | asset | — | No | null | asset valid | TBD | Yes / NONE | Cảnh báo hình. [D-EXP-24; CFG-04] |
| TelegraphSFXID | — | asset | — | No | null | asset valid | TBD | Yes / NONE | Cảnh báo âm. [D-EXP-24; CFG-04] |


#### AttackSet

Danh sách đòn có thể sử dụng. **PK:** `AttackSetID` · **Nguồn:** CFG-04 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AttackSetID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-04] |
| AttackIDs | FK | refs:AttackPattern | — | Yes | [] | existing | SCHEMA | Yes / NONE | Pool. [CFG-04] |


#### BossDefinition

Core mechanic riêng, nhiều phase/parts/defeat. **PK:** `BossDefinitionID` · **Nguồn:** D-EXP-29–32; CFG-04 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| BossDefinitionID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-29–32; CFG-04] |
| NameKey | — | string | — | Yes | — | localized | SCHEMA | Yes / NONE | Tên. [D-EXP-29–32; CFG-04] |
| MaxHP | — | decimal | HP | No | null | >0 if HP based | TBD | Yes / NONE | HP ẩn. [D-EXP-29–32; CFG-04] |
| ArenaLayoutID | FK | ref:MapLayout | — | Yes | — | handcrafted | SCHEMA | Yes / NONE | Arena. [D-EXP-29–32; CFG-04] |
| StartConditionID | FK | ref:ConditionDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Điều kiện bắt đầu. [D-EXP-29–32; CFG-04] |
| PhaseIDs | FK | refs:BossPhase | — | Yes | [] | nonempty | SCHEMA | Yes / NONE | Phase. [D-EXP-29–32; CFG-04] |
| PartIDs | FK | refs:BossPart | — | Yes | [] | existing | SCHEMA | Yes / NONE | Bộ phận. [D-EXP-29–32; CFG-04] |
| DefeatConditionIDs | FK | refs:BossMechanicCondition | — | Yes | [] | nonempty | SCHEMA | Yes / NONE | Điều kiện kết thúc. [D-EXP-29–32; CFG-04] |
| BossMechanicID | — | string | — | Yes | — | registered handler | TBD | Yes / NONE | Core. [D-EXP-29–32; CFG-04] |
| StasisProfileID | FK | ref:StasisProfile | — | Yes | — | existing | SCHEMA | Yes / NONE | Kháng. [D-EXP-29–32; CFG-04] |
| ResetDelay | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Bỏ trận. [D-EXP-29–32; CFG-04] |
| NormalLootTableID | FK | ref:LootTable | — | Yes | — | existing | SCHEMA | Yes / NONE | Loot thường. [D-EXP-29–32; CFG-04] |
| StoryLootTableID | FK | ref:LootTable | — | Yes | — | existing | SCHEMA | Yes / NONE | Loot truyện. [D-EXP-29–32; CFG-04] |
| CoopScalingProfileID | FK | ref:CombatScalingProfile | — | Yes | — | existing | SCHEMA | Yes / NONE | Scale. [D-EXP-29–32; CFG-04] |
| ProgressFeedbackProfileID | — | string | — | Yes | — | visual/audio profile | TBD | Yes / NONE | Feedback. [D-EXP-29–32; CFG-04] |
| ShowHealthBar | — | bool | — | Yes | false | false | LOCKED | No / NONE | Không thanh HP boss. [D-EXP-29–32; CFG-04] |
| ResetUndefeated | — | bool | — | Yes | true | true | LOCKED | No / NONE | Reset HP/parts/phase/mechanic. [D-EXP-29–32; CFG-04] |
| RespawnDefeated | — | bool | — | Yes | false | false | LOCKED | No / NONE | Không hồi sinh. [D-EXP-29–32; CFG-04] |


#### BossMechanicCondition

Typed runtime boss predicates, không arbitrary scripts. **PK:** `BossMechanicConditionID` · **Nguồn:** CFG-04 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| BossMechanicConditionID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-04] |
| PredicateType | — | enum:HPBelow,PartBroken,AllPartsBroken,MechanicCount,EnvironmentTrigger,All,Any | — | Yes | — | registered | SCHEMA | Yes / NONE | Loại. [CFG-04] |
| TargetID | — | string | — | No | null | resolve boss context | SCHEMA | Yes / NONE | Target. [CFG-04] |
| Threshold | — | decimal | — | No | null | nonnegative | TBD | Yes / NONE | Mốc. [CFG-04] |
| Children | FK | refs:BossMechanicCondition | — | Yes | [] | acyclic | SCHEMA | Yes / NONE | Composite. [CFG-04] |


#### BossPart

Weakpoint/part riêng; reset cùng trận. **PK:** `BossPartID` · **Nguồn:** CFG-04 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| BossPartID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-04] |
| BossID | FK | ref:BossDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Boss. [CFG-04] |
| PartHP | — | decimal | HP | No | null | >0 if destructible | TBD | Yes / NONE | HP. [CFG-04] |
| PartDamageMultiplier | — | decimal | ratio | Yes | 1 | >=0 | PROTOTYPE | Yes / NONE | Damage. [CFG-04] |
| RequiredEquipmentTags | — | strings | — | Yes | [] | valid | SCHEMA | Yes / NONE | Gear. [CFG-04] |
| RequiredEquipmentTier | — | int | tier | No | null | >=1 | TBD | Yes / NONE | Tier. [CFG-04] |
| InteractionDuration | — | decimal | s | No | null | >=0 | TBD | Yes / NONE | Giữ tương tác. [CFG-04] |
| InteractionRange | — | decimal | u | No | null | >0 | TBD | Yes / NONE | Tầm. [CFG-04] |
| VulnerableDuration | — | decimal | s | No | null | >=0 | TBD | Yes / NONE | Cửa sổ. [CFG-04] |
| BreakConditionID | FK | ref:BossMechanicCondition | — | No | null | existing | SCHEMA | Yes / NONE | Phá. [CFG-04] |
| OnBreakEffectID | FK | ref:EffectDefinition | — | No | null | typed | SCHEMA | Yes / NONE | Hiệu ứng. [CFG-04] |
| ResetWithBoss | — | bool | — | Yes | true | true if reversible part | LOCKED | No / NONE | Reset trận chưa hạ. [CFG-04] |


#### BossPhase

Phase có điều kiện typed và set đòn riêng. **PK:** `BossPhaseID` · **Nguồn:** CFG-04 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| BossPhaseID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-04] |
| BossID | FK | ref:BossDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Boss. [CFG-04] |
| PhaseIndex | — | int | — | Yes | — | >=1 | SCHEMA | Yes / NONE | Thứ tự. [CFG-04] |
| EnterConditionIDs | FK | refs:BossMechanicCondition | — | Yes | [] | existing | SCHEMA | Yes / NONE | Điều kiện vào. [CFG-04] |
| ExitConditionIDs | FK | refs:BossMechanicCondition | — | Yes | [] | existing | SCHEMA | Yes / NONE | Điều kiện ra. [CFG-04] |
| ConditionLogic | — | enum:All,Any | — | Yes | All | enum | SCHEMA | Yes / NONE | AND/OR. [CFG-04] |
| TransitionDuration | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Thời lượng. [CFG-04] |
| TransitionInvulnerability | — | decimal | s | Yes | — | 0<=x<=TransitionDuration | TBD | Yes / NONE | I-frame. [CFG-04] |
| AvailableAttackSetID | FK | ref:AttackSet | — | Yes | — | existing | SCHEMA | Yes / NONE | Đòn. [CFG-04] |
| MovementProfileID | FK | ref:CreatureMovement | — | No | null | existing | SCHEMA | Yes / NONE | Di chuyển. [CFG-04] |
| ActivePartIDs | FK | refs:BossPart | — | Yes | [] | existing | SCHEMA | Yes / NONE | Part. [CFG-04] |
| VulnerabilityProfileID | — | string | — | No | null | typed profile | TBD | Yes / NONE | Điểm yếu. [CFG-04] |
| EnvironmentalMechanicID | — | string | — | No | null | registered handler | TBD | Yes / NONE | Môi trường. [CFG-04] |
| SummonCreatureID | FK | ref:CreatureDefinition | — | No | null | existing | SCHEMA | Yes / NONE | Triệu hồi riêng boss. [CFG-04] |
| SummonCount | — | int | entity | Yes | 0 | >=0 | PROTOTYPE | Yes / NONE | Số lần. [CFG-04] |
| SummonInterval | — | decimal | s | No | null | >0 if count>0 | TBD | Yes / NONE | Nhịp. [CFG-04] |
| SummonCap | — | int | entity | Yes | 0 | >=count if active | PROTOTYPE | Yes / NONE | Cap. [CFG-04] |
| PhaseVFXID | — | asset | — | No | null | valid | TBD | Yes / NONE | Visual. [CFG-04] |
| PhaseSFXID | — | asset | — | No | null | valid | TBD | Yes / NONE | Audio. [CFG-04] |


#### CaptureMethodModifier

Per method special equipment; extension to avoid forcing all capture methods same HP rule. **PK:** `CaptureMethodModifierID` · **Nguồn:** D-EXP-19/28; CFG-04 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CaptureMethodModifierID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-19/28; CFG-04] |
| CaptureProfileID | FK | ref:CaptureProfile | — | Yes | — | existing | SCHEMA | Yes / NONE | Loài. [D-EXP-19/28; CFG-04] |
| Method | — | enum:Tether,StasisHand,Specialist | — | Yes | — | allowed in profile | SCHEMA | Yes / NONE | Cách bắt. [D-EXP-19/28; CFG-04] |
| RequiredEquipmentIDs | FK | refs:EquipmentDefinition | — | Yes | [] | existing | SCHEMA | Yes / NONE | Trang bị bắt buộc. [D-EXP-19/28; CFG-04] |
| MinimumTierOverride | — | int | tier | No | null | >=1 | TBD | Yes / NONE | Tier riêng phương thức. [D-EXP-19/28; CFG-04] |
| MaxHPRatioOverride | — | decimal | ratio | No | null | 0..1 | TBD | Yes / NONE | Ngưỡng riêng nếu cần cân bằng sao. [D-EXP-19/28; CFG-04] |
| ResistanceCurveOverrideID | FK | ref:CurveDefinition | — | No | null | valid | TBD | Yes / NONE | Curve riêng. [D-EXP-19/28; CFG-04] |
| RequiresStasis | — | bool | — | Yes | false | true for StasisHand | SCHEMA | Yes / NONE | Yêu cầu trạng thái. [D-EXP-19/28; CFG-04] |


#### CaptureProfile

Eligibility deterministic + tracking; per method per species. **PK:** `CaptureProfileID` · **Nguồn:** D-EXP-15–20; CFG-04 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CaptureProfileID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-15–20; CFG-04] |
| CanCaptureAlive | — | bool | — | Yes | true | bool | SCHEMA | Yes / NONE | Loài có thể bắt. [D-EXP-15–20; CFG-04] |
| AllowedCaptureMethods | — | enumlist:Tether,StasisHand,Specialist | — | Yes | [] | nonempty if capturable | SCHEMA | Yes / NONE | Phương thức. [D-EXP-15–20; CFG-04] |
| MinCaptureTier | — | int | tier | Yes | — | >=1 | TBD | Yes / NONE | Hard equipment gate. [D-EXP-15–20; CFG-04] |
| CaptureResistance | — | decimal | point | Yes | — | >=0 | TBD | Yes / Chapter,Zone,Coop | Kháng cơ bản. [D-EXP-15–20; CFG-04] |
| ResistanceCurveID | FK | ref:CurveDefinition | — | Yes | — | domain hp ratio; y>=0 | PROTOTYPE | Yes / NONE | Kháng theo HP. [D-EXP-15–20; CFG-04] |
| MaxCaptureHPRatio | — | decimal | ratio | Yes | — | 0..1 | TBD | Yes / NONE | Ngưỡng HP bắt. [D-EXP-15–20; CFG-04] |
| CaptureDuration | — | decimal | s | Yes | — | >0 | TBD | Yes / Coop | Thời gian tracking. [D-EXP-15–20; CFG-04] |
| CaptureMoveSpeedMultiplier | — | decimal | ratio | Yes | — | >=0 | TBD | Yes / NONE | Vùng vẫy. [D-EXP-15–20; CFG-04] |
| StruggleProfileID | FK | ref:CaptureStruggle | — | No | null | existing | SCHEMA | Yes / NONE | Hành vi vùng vẫy. [D-EXP-15–20; CFG-04] |
| PullResistance | — | decimal | ratio | Yes | — | >=0 | TBD | Yes / NONE | Kháng kéo. [D-EXP-15–20; CFG-04] |
| TrackingAngleTolerance | — | decimal | deg | Yes | — | 0..180 | TBD | Yes / NONE | Sai lệch hướng. [D-EXP-15–20; CFG-04] |
| CaptureRange | — | decimal | u | Yes | — | >0 | TBD | Yes / NONE | Tầm. [D-EXP-15–20; CFG-04] |
| GracePeriod | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Thời gian mất aim cho phép. [D-EXP-15–20; CFG-04] |
| GraceRecoveryTime | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Tracking ổn định để khôi phục grace; proposal. [D-EXP-15–20; CFG-04] |
| TrackingProgressRate | — | decimal | progress/s | Yes | — | >0 | TBD | Yes / NONE | Nếu dùng progress; không nhân đôi CaptureDuration. [D-EXP-15–20; CFG-04] |
| HandCaptureDuration | — | decimal | s | No | null | >=0 | TBD | Yes / NONE | Bắt tay sau Stasis. [D-EXP-15–20; CFG-04] |
| HandCaptureRange | — | decimal | u | No | null | >0 | TBD | Yes / NONE | Tầm bắt tay. [D-EXP-15–20; CFG-04] |
| QualityProfileID | FK | ref:QualityProfile | — | Yes | — | existing | SCHEMA | Yes / NONE | Sao mẫu sống. [D-EXP-15–20; CFG-04] |
| DamageBeforeEligibility | — | bool | — | Yes | true | true | LOCKED | No / NONE | HP=0 chết trước khi capture. [D-EXP-16] |


#### CaptureStruggle

Kéo/kháng, grace pause/resume. **PK:** `CaptureStruggleID` · **Nguồn:** CFG-04 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CaptureStruggleID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-04] |
| StruggleInterval | — | decimal | s | Yes | — | >0 | TBD | Yes / NONE | Khoảng vùng vẫy. [CFG-04] |
| StruggleAcceleration | — | decimal | u/s² | Yes | — | >=0 | TBD | Yes / NONE | Gia tốc. [CFG-04] |
| DirectionWeights | — | map:decimal | weight | Yes | — | nonnegative weights | TBD | Yes / NONE | Phân bố hướng. [CFG-04] |
| CapturePullSpeed | — | decimal | u/s | Yes | — | >=0 | TBD | Yes / NONE | Kéo sinh vật nhỏ. [CFG-04] |
| InterruptConditions | — | strings | — | Yes | [] | typed handlers only | TBD | Yes / NONE | Điều kiện ngắt. [CFG-04] |
| GraceProgressPolicy | — | enum:PauseResume | — | Yes | PauseResume | enum | PROTOTYPE | Yes / NONE | Tạm dừng grace; hết grace reset. [CFG-04] |


#### CombatScalingProfile

Chọn lọc multiplier theo entity và player count. **PK:** `CombatScalingProfileID` · **Nguồn:** D-EXP-61; CFG-04 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CombatScalingProfileID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-61; CFG-04] |
| PlayerCount | — | int | người | Yes | — | >=1 | SCHEMA | Yes / NONE | Quy mô. [D-EXP-61; CFG-04] |
| HPScale | — | decimal | ratio | Yes | 1 | >0 | PROTOTYPE | Yes / NONE | HP. [D-EXP-61; CFG-04] |
| CaptureResistanceScale | — | decimal | ratio | Yes | 1 | >=0 | PROTOTYPE | Yes / NONE | Kháng bắt. [D-EXP-61; CFG-04] |
| StasisDurationScale | — | decimal | ratio | Yes | 1 | >=0 | PROTOTYPE | Yes / NONE | Stasis. [D-EXP-61; CFG-04] |
| CaptureDurationScale | — | decimal | ratio | Yes | 1 | >0 | PROTOTYPE | Yes / NONE | Thời gian. [D-EXP-61; CFG-04] |
| GroupSizeScale | — | decimal | ratio | Yes | 1 | >=0 | PROTOTYPE | Yes / NONE | Đàn (không nhân tổng spawn lần hai). [D-EXP-61; CFG-04] |
| AttackCooldownScale | — | decimal | ratio | Yes | 1 | >0 | PROTOTYPE | Yes / NONE | CD. [D-EXP-61; CFG-04] |
| OxyDamageScale | — | decimal | ratio | Yes | 1 | >=0 | PROTOTYPE | Yes / NONE | Damage. [D-EXP-61; CFG-04] |
| BossHPScale | — | decimal | ratio | Yes | 1 | >0 | PROTOTYPE | Yes / NONE | HP boss. [D-EXP-61; CFG-04] |
| BossPartHPScale | — | decimal | ratio | Yes | 1 | >0 | PROTOTYPE | Yes / NONE | Part. [D-EXP-61; CFG-04] |
| BossInteractionDurationScale | — | decimal | ratio | Yes | 1 | >0 | PROTOTYPE | Yes / NONE | Mechanic. [D-EXP-61; CFG-04] |
| BossSummonCountScale | — | decimal | ratio | Yes | 1 | >=0 | PROTOTYPE | Yes / NONE | Summon. [D-EXP-61; CFG-04] |


#### CreatureDefinition

Root loài Driftlife: stats/AI/capture/loot. **PK:** `CreatureDefinitionID` · **Nguồn:** D-EXP-15–37; CFG-04 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CreatureDefinitionID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-15–37; CFG-04] |
| NameKey | — | string | — | Yes | — | localized | SCHEMA | Yes / NONE | Tên. [D-EXP-15–37; CFG-04] |
| PrefabID | — | asset | — | Yes | — | asset valid | TBD | Yes / NONE | Model/animation. [D-EXP-15–37; CFG-04] |
| UnlockConditionID | FK | ref:ConditionDefinition | — | No | null | exists | SCHEMA | Yes / NONE | Mở. [D-EXP-15–37; CFG-04] |
| HabitatTags | — | strings | — | Yes | [] | valid | SCHEMA | Yes / NONE | Môi trường. [D-EXP-15–37; CFG-04] |
| SizeCategory | — | enum:S,M,L | — | Yes | — | enum | SCHEMA | Yes / NONE | Nhóm kích thước không đổi theo kg. [D-EXP-15–37; CFG-04] |
| StatsProfileID | FK | ref:CreatureStats | — | Yes | — | existing | SCHEMA | Yes / NONE | Chỉ số. [D-EXP-15–37; CFG-04] |
| MovementProfileID | FK | ref:CreatureMovement | — | Yes | — | existing | SCHEMA | Yes / NONE | Di chuyển. [D-EXP-15–37; CFG-04] |
| AIProfileID | FK | ref:AIProfile | — | Yes | — | existing | SCHEMA | Yes / NONE | AI. [D-EXP-15–37; CFG-04] |
| PopulationProfileID | FK | ref:PopulationProfile | — | Yes | — | existing | SCHEMA | Yes / NONE | Đàn. [D-EXP-15–37; CFG-04] |
| CaptureProfileID | FK | ref:CaptureProfile | — | Yes | — | existing | SCHEMA | Yes / NONE | Bắt. [D-EXP-15–37; CFG-04] |
| StasisProfileID | FK | ref:StasisProfile | — | Yes | — | existing | SCHEMA | Yes / NONE | Tê liệt. [D-EXP-15–37; CFG-04] |
| AttackSetID | FK | ref:AttackSet | — | No | null | optional passive | SCHEMA | Yes / NONE | Tấn công. [D-EXP-15–37; CFG-04] |
| LiveSampleItemID | FK | ref:ItemDefinition | — | No | null | required if capturable | SCHEMA | Yes / NONE | Mẫu sống. [D-EXP-15–37; CFG-04] |
| DeathLootTableID | FK | ref:LootTable | — | Yes | — | existing | SCHEMA | Yes / NONE | Loot khi hạ. [D-EXP-15–37; CFG-04] |
| CoopScalingProfileID | FK | ref:CombatScalingProfile | — | Yes | — | existing | SCHEMA | Yes / NONE | Scale. [D-EXP-15–37; CFG-04] |


#### CreatureMovement

Movement theo loài. **PK:** `CreatureMovementID` · **Nguồn:** CFG-04 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CreatureMovementID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-04] |
| PatrolSpeed | — | decimal | u/s | Yes | — | >=0 | TBD | Yes / NONE | Tuần tra. [CFG-04] |
| ChaseSpeed | — | decimal | u/s | Yes | — | >=0 | TBD | Yes / NONE | Đuổi. [CFG-04] |
| FleeSpeed | — | decimal | u/s | Yes | — | >=0 | TBD | Yes / NONE | Trốn. [CFG-04] |
| Acceleration | — | decimal | u/s² | Yes | — | >=0 | TBD | Yes / NONE | Tăng tốc. [CFG-04] |
| Deceleration | — | decimal | u/s² | Yes | — | >=0 | TBD | Yes / NONE | Giảm tốc. [CFG-04] |
| TurnSpeed | — | decimal | deg/s | Yes | — | >=0 | TBD | Yes / NONE | Xoay. [CFG-04] |
| DriftSpeed | — | decimal | u/s | Yes | — | >=0 | TBD | Yes / NONE | Trôi. [CFG-04] |
| ReturnSpeed | — | decimal | u/s | Yes | — | >=0 | TBD | Yes / NONE | Quay về. [CFG-04] |


#### CreatureStats

Sinh lực và cân nặng cá thể. **PK:** `CreatureStatsID` · **Nguồn:** D-EXP-27/36; CFG-04 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CreatureStatsID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-27/36; CFG-04] |
| MaxHP | — | decimal | HP | Yes | — | >0 | TBD | Yes / Chapter,Zone,Coop | HP loài. [D-EXP-27/36; CFG-04] |
| HitboxRadius | — | decimal | u | Yes | — | >0 | TBD | Yes / NONE | Hitbox. [D-EXP-27/36; CFG-04] |
| CollisionRadius | — | decimal | u | Yes | — | >=0 | TBD | Yes / NONE | Collision. [D-EXP-27/36; CFG-04] |
| KnockbackMultiplier | — | decimal | ratio | Yes | 1 | >=0 | PROTOTYPE | Yes / NONE | Kháng đẩy. [D-EXP-27/36; CFG-04] |
| KnockbackRecoveryTime | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Hồi điều khiển. [D-EXP-27/36; CFG-04] |
| MinWeight | — | decimal | kg | Yes | — | >0 | TBD | Yes / NONE | Kg cá thể thấp. [D-EXP-27/36; CFG-04] |
| MaxWeight | — | decimal | kg | Yes | — | >=MinWeight | TBD | Yes / NONE | Kg cá thể cao. [D-EXP-27/36; CFG-04] |
| WeightDistribution | — | enum:Fixed,Uniform,Weighted | — | Yes | Uniform | enum | PROTOTYPE | Yes / NONE | Đường phân bố kg. [D-EXP-27/36; CFG-04] |
| VisualScaleVariesWithWeight | — | bool | — | Yes | false | false | LOCKED | No / NONE | Không đổi hình theo kg. [D-EXP-36] |
| HealOnDisengage | — | bool | — | Yes | false | false | LOCKED | No / NONE | Không reset HP trong trip. [D-EXP-27] |


#### EquipmentDefinition

Root weapon/tool; personal ownership, shared unlock. **PK:** `EquipmentDefinitionID` · **Nguồn:** D-EXP-21/22/38–44; CFG-04 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| EquipmentDefinitionID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-21/22/38–44; CFG-04] |
| NameKey | — | string | — | Yes | — | localization | SCHEMA | Yes / NONE | Tên. [D-EXP-21/22/38–44; CFG-04] |
| Category | — | enum:Weapon,Tool,Hybrid | — | Yes | — | enum | SCHEMA | Yes / NONE | Loại. [D-EXP-21/22/38–44; CFG-04] |
| BehaviorID | — | string | — | Yes | — | registered handler | SCHEMA | Yes / NONE | Module code. [D-EXP-21/22/38–44; CFG-04] |
| UnlockConditionID | FK | ref:ConditionDefinition | — | No | null | existing | SCHEMA | Yes / NONE | Mở. [D-EXP-21/22/38–44; CFG-04] |
| AcquisitionMethods | — | enumlist:Starter,Quest,Craft,Blueprint,Discovery | — | Yes | [] | nonempty when enabled | SCHEMA | Yes / NONE | Nguồn. [D-EXP-21/22/38–44; CFG-04] |
| CraftRecipeID | FK | ref:RecipeDefinition | — | No | null | existing | SCHEMA | Yes / NONE | Công thức. [D-EXP-21/22/38–44; CFG-04] |
| UpgradeTrackID | FK | ref:UpgradeTrack | — | No | null | existing | SCHEMA | Yes / NONE | Linear. [D-EXP-21/22/38–44; CFG-04] |
| EquipTime | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Thời gian equip. [D-EXP-21/22/38–44; CFG-04] |
| SwitchCooldown | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Hồi đổi. [D-EXP-21/22/38–44; CFG-04] |
| CanFindInExpedition | — | bool | — | Yes | false | bool | PROTOTYPE | Yes / NONE | Field drop. [D-EXP-21/22/38–44; CFG-04] |
| PrefabID | — | asset | — | Yes | — | valid | TBD | Yes / NONE | Model. [D-EXP-21/22/38–44; CFG-04] |
| IconID | — | asset | — | Yes | — | valid | TBD | Yes / NONE | Icon. [D-EXP-21/22/38–44; CFG-04] |
| VFXProfileID | — | string | — | No | null | asset/profile | TBD | Yes / NONE | Hiệu ứng. [D-EXP-21/22/38–44; CFG-04] |
| SFXProfileID | — | string | — | No | null | asset/profile | TBD | Yes / NONE | Âm. [D-EXP-21/22/38–44; CFG-04] |
| AnimationProfileID | — | string | — | No | null | asset/profile | TBD | Yes / NONE | Animation. [D-EXP-21/22/38–44; CFG-04] |
| OwnershipScope | — | enum:Personal | — | Yes | Personal | enum | LOCKED | No / NONE | Cá nhân. [D-EXP-43/63] |
| DurabilityEnabled | — | bool | — | Yes | false | false | LOCKED | No / NONE | Không durability trang bị. [06 §1] |


#### EquipmentLevelStats

Chỉ số tuyệt đối mỗi cấp, only applicable fields. **PK:** `EquipmentLevelStatsID` · **Nguồn:** CFG-04; D-EXP-44 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| EquipmentLevelStatsID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-04; D-EXP-44] |
| EquipmentID | FK | ref:EquipmentDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Trang bị. [CFG-04; D-EXP-44] |
| Level | — | int | tier | Yes | — | >=0; unique per equipment | SCHEMA | Yes / NONE | Bậc. [CFG-04; D-EXP-44] |
| DamagePerHit | — | decimal | HP | No | null | >=0; 0 Stasis | TBD | Yes / NONE | Damage. [CFG-04; D-EXP-44] |
| FireInterval | — | decimal | s | No | null | >0 | TBD | Yes / NONE | Nhịp bắn/đánh. [CFG-04; D-EXP-44] |
| EffectiveRange | — | decimal | u | No | null | >0 | TBD | Yes / NONE | Tầm. [CFG-04; D-EXP-44] |
| ProjectileSpeed | — | decimal | u/s | No | null | >0 | TBD | Yes / NONE | Tốc độ. [CFG-04; D-EXP-44] |
| HitRadius | — | decimal | u | No | null | >0 | TBD | Yes / NONE | Hitbox. [CFG-04; D-EXP-44] |
| BeamWidth | — | decimal | u | No | null | >0 | TBD | Yes / NONE | Beam. [CFG-04; D-EXP-44] |
| SpreadAngle | — | decimal | deg | No | null | 0..180 | TBD | Yes / NONE | Độ tản. [CFG-04; D-EXP-44] |
| AimAssistAngle | — | decimal | deg | No | null | 0..180 | TBD | Yes / NONE | Hỗ trợ aim. [CFG-04; D-EXP-44] |
| PierceCount | — | int | entity | No | null | >=0 | TBD | Yes / NONE | Xuyên. [CFG-04; D-EXP-44] |
| MaxTargetsPerShot | — | int | entity | No | null | >=1 | TBD | Yes / NONE | Số mục tiêu. [CFG-04; D-EXP-44] |
| CapturePower | — | decimal | point | No | null | >=0 | TBD | Yes / NONE | Sức bắt. [CFG-04; D-EXP-44] |
| CaptureTier | — | int | tier | No | null | >=1 | TBD | Yes / NONE | Tier. [CFG-04; D-EXP-44] |
| CaptureDurationMultiplier | — | decimal | ratio | No | null | >0 | TBD | Yes / NONE | Thời gian bắt. [CFG-04; D-EXP-44] |
| PullForce | — | decimal | force | No | null | >=0 | TBD | Yes / NONE | Lực kéo. [CFG-04; D-EXP-44] |
| StasisDuration | — | decimal | s | No | null | >=0 | TBD | Yes / NONE | Tê liệt. [CFG-04; D-EXP-44] |
| StasisPower | — | decimal | point | No | null | >=0 | TBD | Yes / NONE | Hiệu lực. [CFG-04; D-EXP-44] |
| AmmoProfileID | FK | ref:AmmoProfile | — | No | null | required if limited | SCHEMA | Yes / NONE | Đạn. [CFG-04; D-EXP-44] |
| MiningProfileID | FK | ref:MiningToolStats | — | No | null | required if mining | SCHEMA | Yes / NONE | Mining. [CFG-04; D-EXP-44] |


#### FieldEquipmentDrop

Gear nhặt dùng ngay; permanent grant sau extract đề xuất. **PK:** `FieldEquipmentDropID` · **Nguồn:** D-EXP-39/43; CFG-04 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FieldEquipmentDropID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-39/43; CFG-04] |
| EquipmentID | FK | ref:EquipmentDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Trang bị. [D-EXP-39/43; CFG-04] |
| GrantLevel | — | int | tier | Yes | — | valid lvl | TBD | Yes / NONE | Cấp nhặt. [D-EXP-39/43; CFG-04] |
| UseImmediately | — | bool | — | Yes | true | true | LOCKED | No / NONE | Dùng ngay. [D-EXP-39/43; CFG-04] |
| PermanentOnSuccessfulExtraction | — | bool | — | Yes | true | bool | PROTOTYPE | Yes / NONE | Cấp lâu dài khi thoát. [D-EXP-39/43; CFG-04] |
| DuplicatePolicy | — | enum:KeepExisting,GrantExplicitLevel | — | Yes | KeepExisting | enum | PROTOTYPE | Yes / NONE | Không tự nâng cấp; còn cần review duplicate. [D-EXP-39/43; CFG-04] |


#### FieldPickupRules

Loose scrap/manual loot, persistent physical drops. **PK:** `FieldPickupRulesID` · **Nguồn:** D-EXP-09/41; CFG-04/05 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FieldPickupRulesID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-09/41; CFG-04/05] |
| PickupRadius | — | decimal | u | Yes | — | >0 | TBD | Yes / NONE | Tầm nhặt. [D-EXP-09/41; CFG-04/05] |
| PickupMode | — | enum:Manual | — | Yes | Manual | enum | LOCKED | No / NONE | Không tự hút. [D-EXP-09/41; CFG-04/05] |
| PickupHoldDuration | — | decimal | s | Yes | 0 | >=0 | PROTOTYPE | Yes / NONE | Tap cho loose scrap. [D-EXP-09/41; CFG-04/05] |
| WorldDropDuration | — | enum:UntilGroupEnd | — | Yes | UntilGroupEnd | enum | LOCKED | No / NONE | Không timer 30s. [D-EXP-09/41; CFG-04/05] |


#### HitReaction

Mỗi nhóm đòn có reaction riêng. **PK:** `HitReactionID` · **Nguồn:** D-EXP-24; CFG-04 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| HitReactionID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-24; CFG-04] |
| KnockbackForce | — | decimal | engine force | Yes | — | >=0 | TBD | Yes / NONE | Đẩy lùi. [D-EXP-24; CFG-04] |
| KnockbackDuration | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Thời gian đẩy. [D-EXP-24; CFG-04] |
| ControlLockDuration | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Mất điều khiển. [D-EXP-24; CFG-04] |
| PostHitInvulnerability | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | I-frame sau hit. [D-EXP-24; CFG-04] |
| InterruptCapture | — | bool | — | Yes | false | bool | PROTOTYPE | Yes / NONE | Ngắt capture. [D-EXP-24; CFG-04] |
| InterruptMining | — | bool | — | Yes | false | bool | PROTOTYPE | Yes / NONE | Ngắt mining. [D-EXP-24; CFG-04] |
| InterruptInteraction | — | bool | — | Yes | false | bool | PROTOTYPE | Yes / NONE | Ngắt tương tác. [D-EXP-24; CFG-04] |
| InterruptOxygenShare | — | bool | — | Yes | false | bool | PROTOTYPE | Yes / NONE | Ngắt share. [D-EXP-24; CFG-04] |
| CameraShakeIntensity | — | decimal | ratio | Yes | — | >=0 | TBD | Yes / NONE | Rung. [D-EXP-24; CFG-04] |
| CameraShakeDuration | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Thời lượng. [D-EXP-24; CFG-04] |
| HitstopDuration | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Visual hitstop, không freeze host clock. [D-EXP-24; CFG-04] |
| HitVFXID | — | asset | — | No | null | asset | TBD | Yes / NONE | Feedback. [D-EXP-24; CFG-04] |
| HitSFXID | — | asset | — | No | null | asset | TBD | Yes / NONE | Audio. [D-EXP-24; CFG-04] |


#### MiningToolStats

Hit based, tool chuyên dụng hard gate. **PK:** `MiningToolStatsID` · **Nguồn:** D-EXP-11–14; CFG-04 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| MiningToolStatsID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-11–14; CFG-04] |
| MiningTier | — | int | tier | Yes | — | >=1 | TBD | Yes / NONE | Tier. [D-EXP-11–14; CFG-04] |
| CompatibleResourceTags | — | strings | — | Yes | [] | nonempty | SCHEMA | Yes / NONE | Khoáng/băng/salvage. [D-EXP-11–14; CFG-04] |
| MiningDamage | — | decimal | durability/hit | Yes | — | >0 | TBD | Yes / NONE | Damage. [D-EXP-11–14; CFG-04] |
| MiningHitInterval | — | decimal | s | Yes | — | >0 | TBD | Yes / NONE | Nhịp. [D-EXP-11–14; CFG-04] |
| MiningRange | — | decimal | u | Yes | — | >0 | TBD | Yes / NONE | Tầm. [D-EXP-11–14; CFG-04] |
| MiningHitRadius | — | decimal | u | Yes | — | >=0 | TBD | Yes / NONE | Hitbox. [D-EXP-11–14; CFG-04] |
| MovementWhileMining | — | decimal | ratio | Yes | — | 0..1 | TBD | Yes / NONE | Hệ số. [D-EXP-11–14; CFG-04] |
| InterruptConditions | — | strings | — | Yes | [] | typed | TBD | Yes / NONE | Ngắt. [D-EXP-11–14; CFG-04] |


#### PopulationProfile

Cá thể/đàn lightweight schooling. **PK:** `PopulationProfileID` · **Nguồn:** D-EXP-33/35; CFG-04 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PopulationProfileID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-33/35; CFG-04] |
| PopulationType | — | enum:Individual,Group,School | — | Yes | Individual | enum | SCHEMA | Yes / NONE | Loại. [D-EXP-33/35; CFG-04] |
| MinGroupSize | — | int | entity | Yes | 1 | >=1 | PROTOTYPE | Yes / NONE | Số tối thiểu. [D-EXP-33/35; CFG-04] |
| MaxGroupSize | — | int | entity | Yes | 1 | >=min | PROTOTYPE | Yes / NONE | Số tối đa. [D-EXP-33/35; CFG-04] |
| GroupRadius | — | decimal | u | Yes | — | >=0 | TBD | Yes / NONE | Vùng nhóm. [D-EXP-33/35; CFG-04] |
| SeparationDistance | — | decimal | u | Yes | — | >=0 | TBD | Yes / NONE | Giãn cách. [D-EXP-33/35; CFG-04] |
| CohesionWeight | — | decimal | weight | Yes | — | >=0 | TBD | Yes / NONE | Tụ nhóm. [D-EXP-33/35; CFG-04] |
| AlignmentWeight | — | decimal | weight | Yes | — | >=0 | TBD | Yes / NONE | Cùng hướng. [D-EXP-33/35; CFG-04] |
| SeparationWeight | — | decimal | weight | Yes | — | >=0 | TBD | Yes / NONE | Tránh chồng. [D-EXP-33/35; CFG-04] |
| GroupRegroupTime | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Tập hợp. [D-EXP-33/35; CFG-04] |
| GroupAggroEnabled | — | bool | — | Yes | false | bool | PROTOTYPE | Yes / NONE | Phản công đàn. [D-EXP-33/35; CFG-04] |
| GroupAlertRadius | — | decimal | u | Yes | — | >=0 | TBD | Yes / NONE | Tầm báo. [D-EXP-33/35; CFG-04] |
| GroupAlertDelay | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Độ trễ. [D-EXP-33/35; CFG-04] |
| GroupFleeEnabled | — | bool | — | Yes | false | bool | PROTOTYPE | Yes / NONE | Chạy trốn cùng đàn. [D-EXP-33/35; CFG-04] |


#### QualityProfile

Quy tắc sao mẫu sống theo HP tại thời điểm bắt. **PK:** `QualityProfileID` · **Nguồn:** D-EXP-17; 06 §4; CFG-04 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| QualityProfileID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-17; 06 §4; CFG-04] |
| NameKey | — | string | — | Yes | — | localization key | SCHEMA | Yes / NONE | Tên profile chất lượng [D-EXP-17; 06 §4; CFG-04] |


#### QualityTier

Threshold row của QualityProfile; lower bound inclusive. **PK:** `QualityTierID` · **Nguồn:** CFG-04; D-EXP-17 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| QualityTierID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-17; 06 §4; CFG-04] |
| StarCount | — | int | star | Yes | — | 1..3 baseline; unique within group | SCHEMA | Yes / NONE | Tier. [D-EXP-17; 06 §4; CFG-04] |
| QualityProfileID | FK | ref:QualityProfile | — | Yes | — | existing profile | SCHEMA | Yes / NONE | Profile sở hữu tier. [D-EXP-17; 06 §4; CFG-04] |
| MinHPRatio | — | decimal | ratio | Yes | — | 0..1; sorted no overlap | TBD | Yes / NONE | Mốc sao. [D-EXP-17; 06 §4; CFG-04] |
| ValueMultiplier | — | decimal | ratio | Yes | — | >0 | REFERENCE | Yes / NONE | Giá trị nội bộ; không tự đổi fixed price. [D-EXP-17; 06 §4; CFG-04] |


#### ResourceNode

Node durability và loot vật lý. **PK:** `ResourceNodeID` · **Nguồn:** D-EXP-11–14; CFG-04 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ResourceNodeID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-11–14; CFG-04] |
| RequiredToolTags | — | strings | — | Yes | [] | nonempty | SCHEMA | Yes / NONE | Tool. [D-EXP-11–14; CFG-04] |
| RequiredMiningTier | — | int | tier | Yes | — | >=1 | TBD | Yes / NONE | Tier gate. [D-EXP-11–14; CFG-04] |
| MaxDurability | — | decimal | durability | Yes | — | >0 | TBD | Yes / NONE | Độ bền node. [D-EXP-11–14; CFG-04] |
| LootTableID | FK | ref:LootTable | — | Yes | — | existing | SCHEMA | Yes / NONE | Loot. [D-EXP-11–14; CFG-04] |
| HitVFXID | — | asset | — | No | null | valid | TBD | Yes / NONE | Hit. [D-EXP-11–14; CFG-04] |
| BreakVFXID | — | asset | — | No | null | valid | TBD | Yes / NONE | Vỡ. [D-EXP-11–14; CFG-04] |
| DamageVisualThresholds | — | decimals | ratio | Yes | [] | 0..1 sorted | TBD | Yes / NONE | Hư hỏng. [D-EXP-11–14; CFG-04] |
| BelowTierDamageMultiplier | — | decimal | ratio | Yes | 0 | =0 | LOCKED | No / NONE | Hard gate. [D-EXP-12] |
| AllowSimultaneousMining | — | bool | — | Yes | true | true | LOCKED | No / NONE | Cộng damage chung. [D-EXP-14] |
| LootMultiplierByPlayerCount | — | decimal | ratio | Yes | 1 | =1 | LOCKED | No / NONE | Không nhân loot mỗi node. [D-EXP-14/51] |


#### SalvageContainer

Hold to open, roll một lần; manual pickup. **PK:** `SalvageContainerID` · **Nguồn:** D-EXP-09/10; CFG-04 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SalvageContainerID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-09/10; CFG-04] |
| PrefabID | — | asset | — | Yes | — | valid | TBD | Yes / NONE | Model. [D-EXP-09/10; CFG-04] |
| OpenHoldDuration | — | decimal | s | Yes | — | >0 | TBD | Yes / NONE | Thời gian mở. [D-EXP-09/10; CFG-04] |
| InteractionRadius | — | decimal | u | Yes | — | >0 | TBD | Yes / NONE | Tầm. [D-EXP-09/10; CFG-04] |
| RequiredToolTags | — | strings | — | Yes | [] | optional | SCHEMA | Yes / NONE | Dụng cụ nếu có. [D-EXP-09/10; CFG-04] |
| RequiredTier | — | int | tier | No | null | >=1 | TBD | Yes / NONE | Gate tùy loại. [D-EXP-09/10; CFG-04] |
| LootTableID | FK | ref:LootTable | — | Yes | — | existing | SCHEMA | Yes / NONE | Loot. [D-EXP-09/10; CFG-04] |
| OpenOncePerTrip | — | bool | — | Yes | true | true | PROTOTYPE | Yes / NONE | Không roll lại. [D-EXP-09/10; CFG-04] |


#### StasisProfile

No damage; tái áp dụng không cap chung. **PK:** `StasisProfileID` · **Nguồn:** D-EXP-28; CFG-04 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| StasisProfileID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-28; CFG-04] |
| StasisImmune | — | bool | — | Yes | false | bool | PROTOTYPE | Yes / NONE | Miễn nhiễm theo loài. [D-EXP-28; CFG-04] |
| StasisResistance | — | decimal | ratio | Yes | — | >=0 | TBD | Yes / NONE | Kháng. [D-EXP-28; CFG-04] |
| StasisDurationMultiplier | — | decimal | ratio | Yes | 1 | >=0 | PROTOTYPE | Yes / NONE | Thời lượng. [D-EXP-28; CFG-04] |
| CanCaptureDuringStasis | — | bool | — | Yes | false | bool | SCHEMA | Yes / NONE | Bắt tay nếu hợp lệ. [D-EXP-28; CFG-04] |
| StasisDriftSpeed | — | decimal | u/s | Yes | — | >=0 | TBD | Yes / NONE | Trôi. [D-EXP-28; CFG-04] |
| ReapplyMode | — | enum:Refresh,Extend,KeepGreater | — | Yes | Refresh | enum | PROTOTYPE | Yes / NONE | Đề xuất refresh theo hiệu lực mới. [D-EXP-28; CFG-04] |
| WakeRecoveryDuration | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Phục hồi. [D-EXP-28; CFG-04] |
| InterruptAttackOnStasis | — | bool | — | Yes | true | bool | PROTOTYPE | Yes / NONE | Ngắt đòn. [D-EXP-28; CFG-04] |
| UniversalReapplicationCap | — | bool | — | Yes | false | false | LOCKED | No / NONE | Không giới hạn lần chung. [D-EXP-28] |


#### ToolbeltRules

4 slot cố định chung weapon/tool. **PK:** `ToolbeltRulesID` · **Nguồn:** D-EXP-38/40 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ToolbeltRulesID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-38/40] |
| SlotCount | — | int | slot | Yes | 4 | =4 | LOCKED | No / NONE | 4 ô. [D-EXP-38/40] |
| MandatoryTetherSlots | — | int | slot | Yes | 1 | =1 | LOCKED | No / NONE | Tether. [D-EXP-38/40] |
| SelectableSlots | — | int | slot | Yes | 3 | =3 | LOCKED | No / NONE | 3 ô tự chọn. [D-EXP-38/40] |
| EquipmentCountsAsCargo | — | bool | — | Yes | false | false | LOCKED | No / NONE | Không tính kg. [D-EXP-38/40] |


### CFG-05 — Item, Recipe & Upgrade


#### CargoStats

Capacity kg theo cấp, không đổi số ô. **PK:** `CargoStatsID` · **Nguồn:** D-EXP-42/63; CFG-05 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CargoStatsID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-42/63; CFG-05] |
| Level | — | int | tier | Yes | — | >=0 | SCHEMA | Yes / NONE | Cấp. [D-EXP-42/63; CFG-05] |
| CapacityKg | — | decimal | kg | Yes | — | >0; increasing | TBD | Yes / NONE | Dung lượng. [D-EXP-42/63; CFG-05] |


#### Ingredient

Exact item, group/tag selectors; allocation shared stock. **PK:** `IngredientID` · **Nguồn:** CFG-05 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| IngredientID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-05] |
| RecipeID | FK | ref:RecipeDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Công thức. [CFG-05] |
| SelectorType | — | enum:ExactItem,ItemGroup,Tag | — | Yes | ExactItem | enum | SCHEMA | Yes / NONE | Chọn. [CFG-05] |
| RequiredItemID | FK | ref:ItemDefinition | — | No | null | required ExactItem | SCHEMA | Yes / NONE | Item. [CFG-05] |
| AllowedItemGroupID | FK | ref:ItemGroup | — | No | null | required ItemGroup | SCHEMA | Yes / NONE | Group. [CFG-05] |
| RequiredTags | — | strings | — | Yes | [] | nonempty Tag | SCHEMA | Yes / NONE | Filter. [CFG-05] |
| RequiredQuantity | — | int | unit | Yes | — | >=1 | TBD | Yes / NONE | Số lượng. [CFG-05] |
| MinQualityTier | — | int | star | No | null | >=1 | TBD | Yes / NONE | Sao tối thiểu. [CFG-05] |
| ExactQualityTier | — | int | star | No | null | >=MinQualityTier | TBD | Yes / NONE | Sao đúng. [CFG-05] |
| ConsumeMode | — | enum:Consume,CheckOnly | — | Yes | Consume | CheckOnly only explicit conditions | PROTOTYPE | Yes / NONE | Tiêu hao. [CFG-05] |
| AllocationPriority | — | int | — | Yes | 0 | integer | PROTOTYPE | Yes / NONE | Đề xuất dùng ít giá trị trước, confirm. [CFG-05] |


#### InventoryRules

Cargo riêng, Warehouse chung vô hạn; UI grid không cap. **PK:** `InventoryRulesID` · **Nguồn:** D-EXP-02/18/41/41A/42; D-ST-01 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| InventoryRulesID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-02/18/41/41A/42; D-ST-01] |
| WarehouseUnlimited | — | bool | — | Yes | true | true | LOCKED | No / NONE | Không 999. [D-EXP-02/18/41/41A/42; D-ST-01] |
| WarehouseShared | — | bool | — | Yes | true | true | LOCKED | No / NONE | Kho chung. [D-EXP-02/18/41/41A/42; D-ST-01] |
| InventorySlotCapEnabled | — | bool | — | Yes | false | false | LOCKED | No / NONE | Chỉ kg. [D-EXP-02/18/41/41A/42; D-ST-01] |
| DisplayGridColumns | — | int | ô | Yes | 6 | >=1 | PROTOTYPE | Yes / NONE | Hiển thị. [D-EXP-02/18/41/41A/42; D-ST-01] |
| DisplayGridRows | — | int | ô | Yes | 4 | >=1 | PROTOTYPE | Yes / NONE | Hiển thị. [D-EXP-02/18/41/41A/42; D-ST-01] |
| ManualPickup | — | bool | — | Yes | true | true | LOCKED | No / NONE | Nhặt thủ công. [D-EXP-02/18/41/41A/42; D-ST-01] |
| PickupInteractionRadius | — | decimal | u | Yes | — | >0 | TBD | Yes / NONE | Tầm nhặt. [D-EXP-02/18/41/41A/42; D-ST-01] |
| PickupInteractionDuration | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Một lần bấm đề xuất. [D-EXP-02/18/41/41A/42; D-ST-01] |
| DropDespawnWithinTrip | — | bool | — | Yes | false | false | LOCKED | No / NONE | Thả tồn đến end group. [D-EXP-02/18/41/41A/42; D-ST-01] |
| LiveSpecimenCountsAsCargo | — | bool | — | Yes | true | true | LOCKED | No / NONE | Mẫu sống tính kg. [D-EXP-02/18/41/41A/42; D-ST-01] |
| AutoDepositOnGroupEnd | — | bool | — | Yes | true | true | LOCKED | No / NONE | Deposit khi nhóm kết thúc. [D-EXP-02/18/41/41A/42; D-ST-01] |
| StorageExpiryEnabled | — | bool | — | Yes | false | false | LOCKED | No / NONE | Mẫu sống không expiry. [D-EXP-02/18/41/41A/42; D-ST-01] |


#### ItemDefinition

Item master; giá trị nội bộ khác Tally; kg canonical. **PK:** `ItemDefinitionID` · **Nguồn:** D-EXP-02/07/18/41A; D-ST-01/02; CFG-05 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ItemDefinitionID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-02/07/18/41A; D-ST-01/02; CFG-05] |
| NameKey | — | string | — | Yes | — | localization | SCHEMA | Yes / NONE | Tên. [D-EXP-02/07/18/41A; D-ST-01/02; CFG-05] |
| DescriptionKey | — | string | — | No | null | localization | SCHEMA | Yes / NONE | Mô tả. [D-EXP-02/07/18/41A; D-ST-01/02; CFG-05] |
| Category | — | enum:RawMaterial,RefinedMaterial,LiveSpecimen,BiologicalMaterial,Consumable,Component,QuestItem,Blueprint,TradeProduct,AmmoPickup | — | Yes | — | enum | SCHEMA | Yes / NONE | Loại. [D-EXP-02/07/18/41A; D-ST-01/02; CFG-05] |
| Subcategory | — | string | — | No | null | stable tag | SCHEMA | Yes / NONE | Nhóm. [D-EXP-02/07/18/41A; D-ST-01/02; CFG-05] |
| Tags | — | strings | — | Yes | [] | stable | SCHEMA | Yes / NONE | Material tags. [D-EXP-02/07/18/41A; D-ST-01/02; CFG-05] |
| RarityID | — | string | — | No | null | presentation group | SCHEMA | Yes / NONE | Không suy xác suất. [D-EXP-02/07/18/41A; D-ST-01/02; CFG-05] |
| IconID | — | asset | — | Yes | — | valid | TBD | Yes / NONE | Icon. [D-EXP-02/07/18/41A; D-ST-01/02; CFG-05] |
| WorldPrefabID | — | asset | — | No | null | required if field pickup | TBD | Yes / NONE | Prefab. [D-EXP-02/07/18/41A; D-ST-01/02; CFG-05] |
| WeightMode | — | enum:Fixed,Individual,NonCargoToken | — | Yes | Fixed | Individual lấy actual weight từ CreatureStats khi capture; Fixed physical uses UnitWeightKg; NonCargoToken chỉ token UI/unlock. | SCHEMA | Yes / NONE | Cách cân. [D-EXP-02/07/18/41A; D-ST-01/02; CFG-05] |
| UnitWeightKg | — | decimal | kg | No | null | >0 physical; null individual | TBD | Yes / NONE | Khối lượng một unit, export gram. [D-EXP-02/07/18/41A; D-ST-01/02; CFG-05] |
| StackMode | — | enum:ByItem,ByQuality,Individual | — | Yes | ByItem | enum | SCHEMA | Yes / NONE | Gộp UI/instance. [D-EXP-02/07/18/41A; D-ST-01/02; CFG-05] |
| QualityProfileID | FK | ref:QualityProfile | — | No | null | if sample | SCHEMA | Yes / NONE | Profile. [D-EXP-02/07/18/41A; D-ST-01/02; CFG-05] |
| InternalValue | — | decimal | point | No | null | >=0 | TBD | Yes / NONE | GTD interne. [D-EXP-02/07/18/41A; D-ST-01/02; CFG-05] |
| UnlockConditionID | FK | ref:ConditionDefinition | — | No | null | existing | SCHEMA | Yes / NONE | Mở nội dung. [D-EXP-02/07/18/41A; D-ST-01/02; CFG-05] |
| UsageProfileID | FK | ref:ItemUsage | — | Yes | — | existing | SCHEMA | Yes / NONE | Cách dùng. [D-EXP-02/07/18/41A; D-ST-01/02; CFG-05] |
| QuestProtectionProfileID | FK | ref:QuestProtection | — | No | null | required if story token | SCHEMA | Yes / NONE | Bảo vệ. [D-EXP-02/07/18/41A; D-ST-01/02; CFG-05] |
| Enabled | — | bool | — | Yes | false | active needs complete assets/data | PROTOTYPE | Yes / NONE | Bật nội dung. [D-EXP-02/07/18/41A; D-ST-01/02; CFG-05] |


#### ItemGroup

Nhóm nguyên liệu thay thế được. **PK:** `ItemGroupID` · **Nguồn:** CFG-05 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ItemGroupID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-05] |
| AllowedItemIDs | FK | refs:ItemDefinition | — | Yes | [] | nonempty if active | SCHEMA | Yes / NONE | Danh sách. [CFG-05] |
| RequiredTags | — | strings | — | Yes | [] | valid | SCHEMA | Yes / NONE | Filter tag. [CFG-05] |


#### ItemUsage

Quy tắc sử dụng, nguồn nhận suy từ graph. **PK:** `ItemUsageID` · **Nguồn:** CFG-05 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ItemUsageID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-05] |
| AllowedUsage | — | enumlist:Craft,Repair,Upgrade,TradeIngredient,Consume,Quest,Unlock,Ammo | — | Yes | [] | registered usage | SCHEMA | Yes / NONE | Cách dùng. [CFG-05] |
| CanDrop | — | bool | — | Yes | true | bool | PROTOTYPE | Yes / NONE | Thả vật lý. [CFG-05] |
| CanTrade | — | bool | — | Yes | false | bool | SCHEMA | Yes / NONE | Cho làm nguyên liệu Trade, không bán ngược Shop. [CFG-05] |
| CanAutoAllocate | — | bool | — | Yes | true | false for quest items | PROTOTYPE | Yes / NONE | Chọn nguyên liệu tự động có preview. [CFG-05] |
| MaxCarryPerTrip | — | int | unit | No | null | >=0 nếu đặc biệt | TBD | Yes / NONE | Cap riêng consumable, không cap số ô. [CFG-05] |


#### LootEntry

Tỷ lệ và số lượng, không lấy từ Rarity. **PK:** `LootEntryID` · **Nguồn:** CFG-05 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| LootEntryID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-05] |
| LootGroupID | FK | ref:LootGroup | — | Yes | — | existing | SCHEMA | Yes / NONE | Group. [CFG-05] |
| ItemID | FK | ref:ItemDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Vật phẩm. [CFG-05] |
| DropChance | — | decimal | ratio | No | null | 0..1 when independent | TBD | Yes / Chapter,Zone,Phase,ZonePhase | Xác suất. [CFG-05] |
| Weight | — | decimal | weight | No | null | >=0 weighted | TBD | Yes / Chapter,Zone,Phase,ZonePhase | Trọng số. [CFG-05] |
| MinQuantity | — | int | unit | Yes | 1 | >=1 | PROTOTYPE | Yes / NONE | Số thấp. [CFG-05] |
| MaxQuantity | — | int | unit | Yes | 1 | >=min | PROTOTYPE | Yes / NONE | Số cao. [CFG-05] |
| QuantityDistribution | — | enum:Fixed,Uniform,Weighted | — | Yes | Fixed | enum | PROTOTYPE | Yes / NONE | Phân bố; weighted implementation pending. [CFG-05] |
| QualityProfileID | FK | ref:QualityProfile | — | No | null | if applicable | SCHEMA | Yes / NONE | Chất lượng. [CFG-05] |
| EntryConditionID | FK | ref:ConditionDefinition | — | No | null | existing | SCHEMA | Yes / NONE | Điều kiện. [CFG-05] |
| IsUniqueStoryReward | — | bool | — | Yes | false | true needs token | SCHEMA | Yes / NONE | Unique. [CFG-05] |


#### LootGroup

Guaranteed, Weighted, IndependentChance. **PK:** `LootGroupID` · **Nguồn:** CFG-05 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| LootGroupID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-05] |
| LootTableID | FK | ref:LootTable | — | Yes | — | existing | SCHEMA | Yes / NONE | Bảng. [CFG-05] |
| RollMode | — | enum:Guaranteed,Weighted,IndependentChance | — | Yes | — | enum | SCHEMA | Yes / NONE | Kiểu. [CFG-05] |
| MinRollCount | — | int | roll | Yes | 1 | >=0 | PROTOTYPE | Yes / NONE | Số lượt. [CFG-05] |
| MaxRollCount | — | int | roll | Yes | 1 | >=min | PROTOTYPE | Yes / NONE | Số lượt. [CFG-05] |
| RollWithReplacement | — | bool | — | Yes | true | weighted only | PROTOTYPE | Yes / NONE | Cho quay trùng. [CFG-05] |
| EntryIDs | FK | refs:LootEntry | — | Yes | [] | existing | SCHEMA | Yes / NONE | Dòng. [CFG-05] |


#### LootTable

Bảng loot, group chứa các kiểu roll. **PK:** `LootTableID` · **Nguồn:** CFG-05 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| LootTableID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-05] |
| LootGroupIDs | FK | refs:LootGroup | — | Yes | [] | nonempty | SCHEMA | Yes / NONE | Nhóm. [CFG-05] |
| RollOncePerSourceInstance | — | bool | — | Yes | true | true | PROTOTYPE | Yes / NONE | Không reroll reconnect. [CFG-05] |


#### QuestProtection

Physical quest items recoverable, journal persistent. **PK:** `QuestProtectionID` · **Nguồn:** D-EXP-07/32; CFG-05 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| QuestProtectionID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-07/32; CFG-05] |
| ProtectionMode | — | enum:RecoverAtSource,PermanentJournal,Ordinary | — | Yes | — | quest physical uses RecoverAtSource | SCHEMA | Yes / NONE | Bảo vệ. [D-EXP-07/32; CFG-05] |
| RecoveryLocationID | — | string | — | No | null | valid landmark/map point | SCHEMA | Yes / NONE | Vị trí hồi. [D-EXP-07/32; CFG-05] |
| RecoveryConditionID | FK | ref:ConditionDefinition | — | No | null | existing | SCHEMA | Yes / NONE | Điều kiện. [D-EXP-07/32; CFG-05] |
| UniqueStoryTokenID | — | string | — | Yes | — | unique per world | SCHEMA | Yes / NONE | Chống duplicate. [D-EXP-07/32; CFG-05] |
| CanUseInRecipe | — | bool | — | Yes | false | explicit quest recipe only | PROTOTYPE | Yes / NONE | Không auto consume. [D-EXP-07/32; CFG-05] |
| CanDrop | — | bool | — | Yes | true | bool | PROTOTYPE | Yes / NONE | Thả. [D-EXP-07/32; CFG-05] |
| CanTrade | — | bool | — | Yes | false | false for story mandatory | LOCKED | No / NONE | Không bán vật truyện. [D-EXP-07/32; CFG-05] |


#### RecipeDefinition

Công thức instant Workshop / one-unit Fabricator. **PK:** `RecipeDefinitionID` · **Nguồn:** D-ST-03/04; D-TRADE-01/02/07; CFG-05 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| RecipeDefinitionID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-ST-03/04; D-TRADE-01/02/07; CFG-05] |
| NameKey | — | string | — | Yes | — | localization | SCHEMA | Yes / NONE | Tên. [D-ST-03/04; D-TRADE-01/02/07; CFG-05] |
| RecipeCategory | — | enum:Refine,Craft,Equipment,Upgrade,Repair,Engine,Trade | — | Yes | — | enum | SCHEMA | Yes / NONE | Loại. [D-ST-03/04; D-TRADE-01/02/07; CFG-05] |
| StationModuleID | FK | ref:ModuleDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Phòng thao tác. [D-ST-03/04; D-TRADE-01/02/07; CFG-05] |
| RequiredModuleLevel | — | int | tier | Yes | 1 | >=0 | PROTOTYPE | Yes / NONE | Cấp. [D-ST-03/04; D-TRADE-01/02/07; CFG-05] |
| UnlockConditionID | FK | ref:ConditionDefinition | — | No | null | existing | SCHEMA | Yes / NONE | Điều kiện. [D-ST-03/04; D-TRADE-01/02/07; CFG-05] |
| IngredientIDs | FK | refs:Ingredient | — | Yes | [] | nonempty unless explicit free grant | SCHEMA | Yes / NONE | Đầu vào. [D-ST-03/04; D-TRADE-01/02/07; CFG-05] |
| OutputIDs | FK | refs:RecipeOutput | — | Yes | [] | nonempty or owning repair/upgrade effect | SCHEMA | Yes / NONE | Đầu ra. [D-ST-03/04; D-TRADE-01/02/07; CFG-05] |
| PriceProfileID | FK | ref:PriceProfile | — | No | null | Tally cost if any | SCHEMA | Yes / NONE | Chi phí; null=0. [D-ST-03/04; D-TRADE-01/02/07; CFG-05] |
| ExecutionMode | — | enum:Instant,FabricatorJob | — | Yes | — | Trade=FabricatorJob; others Instant | SCHEMA | Yes / NONE | Cách thực hiện. [D-ST-03/04; D-TRADE-01/02/07; CFG-05] |
| BulkCraftEnabled | — | bool | — | Yes | true | false for Trade job/upgrade/repair | PROTOTYPE | Yes / NONE | Bulk Workshop. [D-ST-03/04; D-TRADE-01/02/07; CFG-05] |
| AutoCraftEligible | — | bool | — | Yes | true | false for Trade/protected grants | PROTOTYPE | Yes / NONE | Craft Missing. [D-ST-03/04; D-TRADE-01/02/07; CFG-05] |
| OwnershipScope | — | enum:Shared,Personal | — | Yes | Shared | gear personal | SCHEMA | Yes / NONE | Đầu ra. [D-ST-03/04; D-TRADE-01/02/07; CFG-05] |
| Enabled | — | bool | — | Yes | false | requires completed data | PROTOTYPE | Yes / NONE | Bật. [D-ST-03/04; D-TRADE-01/02/07; CFG-05] |


#### RecipeOutput

Typed outputs, không giả item equipment. **PK:** `RecipeOutputID` · **Nguồn:** CFG-05 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| RecipeOutputID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-05] |
| RecipeID | FK | ref:RecipeDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Công thức. [CFG-05] |
| OutputType | — | enum:Item,EquipmentGrant,Upgrade,Unlock | — | Yes | Item | enum | SCHEMA | Yes / NONE | Loại. [CFG-05] |
| TargetID | — | string | — | Yes | — | resolve output type | SCHEMA | Yes / NONE | Đối tượng. [CFG-05] |
| Quantity | — | int | unit | Yes | 1 | >=1; Trade exactly 1 | PROTOTYPE | Yes / NONE | Số lượng. [CFG-05] |
| QualityMode | — | enum:Fixed,Inherit | — | Yes | Fixed | enum; inherit explicit | PROTOTYPE | Yes / NONE | Chất lượng. [CFG-05] |
| FixedQualityTier | — | int | star | No | null | >=1 if used | TBD | Yes / NONE | Sao. [CFG-05] |
| GrantLevel | — | int | tier | No | null | >=0 if equipment | TBD | Yes / NONE | Cấp. [CFG-05] |
| Destination | — | enum:Warehouse,PersonalEquipment,SharedProgression,FabricatorOutput | — | Yes | — | match output type | SCHEMA | Yes / NONE | Nơi nhận. [CFG-05] |


#### SuitStats

Profile bậc Suit, không cấm zone mở chỉ vì suit thấp. **PK:** `SuitStatsID` · **Nguồn:** D-EXP-46/63; CFG-05 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SuitStatsID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-46/63; CFG-05] |
| SuitTier | — | int | tier | Yes | — | >=0 | TBD | Yes / NONE | Bậc. [D-EXP-46/63; CFG-05] |
| EnvironmentResistanceProfileID | FK | ref:CurveDefinition | — | No | null | valid | TBD | Yes / NONE | Bảo hộ. [D-EXP-46/63; CFG-05] |
| HazardOxyDamageMultiplier | — | decimal | ratio | Yes | 1 | >=0 | PROTOTYPE | Yes / NONE | Chống hazard. [D-EXP-46/63; CFG-05] |
| CombatOxyDamageMultiplier | — | decimal | ratio | Yes | 1 | >=0 | PROTOTYPE | Yes / NONE | Chống combat. [D-EXP-46/63; CFG-05] |
| KnockbackResistance | — | decimal | ratio | Yes | 0 | 0..1 | PROTOTYPE | Yes / NONE | Kháng đẩy. [D-EXP-46/63; CFG-05] |
| CompatibleEnvironmentTags | — | strings | — | Yes | [] | descriptive/recommended | SCHEMA | Yes / NONE | Môi trường phù hợp. [D-EXP-46/63; CFG-05] |
| DistanceOxyReduction | — | decimal | ratio | Yes | 0 | 0..1 | PROTOTYPE | Yes / NONE | Phần hao thêm do đi xa được bớt. 0 là không bớt. [Lead 2026-12-29 GD-179] |


#### UpgradeLevel

Chi phí exact level từ recipe; stat absolute per level. **PK:** `UpgradeLevelID` · **Nguồn:** D-EXP-44/63/64; CFG-05 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| UpgradeLevelID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-44/63/64; CFG-05] |
| UpgradeTrackID | FK | ref:UpgradeTrack | — | Yes | — | existing | SCHEMA | Yes / NONE | Trục. [D-EXP-44/63/64; CFG-05] |
| FromLevel | — | int | tier | Yes | — | >=0 | SCHEMA | Yes / NONE | Cấp hiện tại. [D-EXP-44/63/64; CFG-05] |
| ToLevel | — | int | tier | Yes | — | =FromLevel+1 | SCHEMA | Yes / NONE | Cấp đích. [D-EXP-44/63/64; CFG-05] |
| PreviousUpgradeID | FK | ref:UpgradeLevel | — | No | null | contiguous | SCHEMA | Yes / NONE | Bậc trước. [D-EXP-44/63/64; CFG-05] |
| UnlockConditionID | FK | ref:ConditionDefinition | — | No | null | existing | SCHEMA | Yes / NONE | Mở. [D-EXP-44/63/64; CFG-05] |
| RequiredModuleID | FK | ref:ModuleDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Phòng. [D-EXP-44/63/64; CFG-05] |
| CostRecipeID | FK | ref:RecipeDefinition | — | Yes | — | existing; instant | SCHEMA | Yes / NONE | Chi phí. [D-EXP-44/63/64; CFG-05] |
| TargetStatProfileIDs | — | strings | — | Yes | [] | typed refs by Track; absolute | SCHEMA | Yes / NONE | Stat đạt được, không cộng dồn. [D-EXP-44/63/64; CFG-05] |
| EffectUnlockIDs | FK | refs:EffectDefinition | — | Yes | [] | existing | SCHEMA | Yes / NONE | Mở khả năng. [D-EXP-44/63/64; CFG-05] |
| VisualVariantID | — | asset | — | No | null | valid | TBD | Yes / NONE | Art optional. [D-EXP-44/63/64; CFG-05] |


#### UpgradeTrack

Linear theo trục shared/personal. **PK:** `UpgradeTrackID` · **Nguồn:** D-EXP-42–44/63; CFG-05 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| UpgradeTrackID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-42–44/63; CFG-05] |
| TargetType | — | enum:Oxy,Suit,Thruster,Cargo,Equipment,Module | — | Yes | — | no Toolbelt/warehouse capacity | SCHEMA | Yes / NONE | Trục. [D-EXP-42–44/63; CFG-05] |
| TargetID | — | string | — | Yes | — | resolve target | SCHEMA | Yes / NONE | Đối tượng. [D-EXP-42–44/63; CFG-05] |
| OwnershipScope | — | enum:Shared,Personal | — | Yes | — | Equipment Personal; Suit/Oxy/Thruster/Cargo/Module Shared | SCHEMA | Yes / NONE | Scope theo TargetType; validator khóa Equipment Personal và Suit/Oxy/Thruster/Cargo/Module Shared. [D-EXP-42–44/63; CFG-05] |
| InitialLevel | — | int | tier | Yes | 0 | >=0 | PROTOTYPE | Yes / NONE | Bậc đầu. [D-EXP-42–44/63; CFG-05] |
| MaxLevel | — | int | tier | Yes | — | >=initial | TBD | Yes / NONE | Bậc tối đa. [D-EXP-42–44/63; CFG-05] |
| LevelIDs | FK | refs:UpgradeLevel | — | Yes | [] | contiguous | SCHEMA | Yes / NONE | Các cấp. [D-EXP-42–44/63; CFG-05] |


### CFG-06 — Station & Shop


#### DailyRules

Shared transitions; no global real-time timer. **PK:** `DailyRulesID` · **Nguồn:** R02; D-EXP-56/65; D-ST-06/07 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DailyRulesID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [R02; D-EXP-56/65; D-ST-06/07] |
| StationGlobalClock | — | bool | — | Yes | false | false | LOCKED | No / NONE | Không ép thời gian. [R02; D-EXP-56/65; D-ST-06/07] |
| MaxExpeditionPerDay | — | int | chuyến | Yes | 3 | =3 via morning/afternoon/night alternative | LOCKED | No / NONE | Hai ngày + đêm thay Trade. [R02; D-EXP-56/65; D-ST-06/07] |
| EveningTradeNightExclusive | — | bool | — | Yes | true | true | LOCKED | No / NONE | Chọn một. [R02; D-EXP-56/65; D-ST-06/07] |
| AllOnlineReadyForSleep | — | bool | — | Yes | true | true | LOCKED | No / NONE | Nhóm ready. [R02; D-EXP-56/65; D-ST-06/07] |
| SkipNeedsGroupReady | — | bool | — | Yes | true | bool | PROTOTYPE | Yes / NONE | Đề xuất xác nhận nhóm. [R02; D-EXP-56/65; D-ST-06/07] |
| RefillOxyOnReturn | — | bool | — | Yes | true | true | LOCKED | No / NONE | Refill sau group end. [R02; D-EXP-56/65; D-ST-06/07] |


#### DayPhase

Non-clock phase graph, trade OR night. **PK:** `DayPhaseID` · **Nguồn:** R02; D-EXP-56/65; D-ST-06; CFG-06 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DayPhaseID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [R02; D-EXP-56/65; D-ST-06; CFG-06] |
| PhaseType | — | enum:Morning,Afternoon,EveningChoice,TradeActive,NightExpedition,EndDay | — | Yes | — | enum | SCHEMA | Yes / NONE | Pha. [R02; D-EXP-56/65; D-ST-06; CFG-06] |
| PhaseOrder | — | int | — | Yes | — | >=0 | SCHEMA | Yes / NONE | Thứ tự. [R02; D-EXP-56/65; D-ST-06; CFG-06] |
| AvailableActions | — | strings | — | Yes | [] | registered | SCHEMA | Yes / NONE | Action. [R02; D-EXP-56/65; D-ST-06; CFG-06] |
| ExpeditionAllowed | — | bool | — | Yes | false | per phase | SCHEMA | Yes / NONE | Ra chuyến. [R02; D-EXP-56/65; D-ST-06; CFG-06] |
| TradeAllowed | — | bool | — | Yes | false | evening choice only | SCHEMA | Yes / NONE | Mở trade. [R02; D-EXP-56/65; D-ST-06; CFG-06] |
| SkipAllowed | — | bool | — | Yes | false | afternoon/evening | SCHEMA | Yes / NONE | Bỏ qua. [R02; D-EXP-56/65; D-ST-06; CFG-06] |
| NextPhaseIDs | FK | refs:DayPhase | — | Yes | [] | valid transitions | SCHEMA | Yes / NONE | Pha sau. [R02; D-EXP-56/65; D-ST-06; CFG-06] |
| TransitionConditionID | FK | ref:ConditionDefinition | — | No | null | existing | SCHEMA | Yes / NONE | Điều kiện. [R02; D-EXP-56/65; D-ST-06; CFG-06] |
| LightingProfileID | — | string | — | No | null | profile | TBD | Yes / NONE | Ánh sáng. [R02; D-EXP-56/65; D-ST-06; CFG-06] |
| ExpeditionSpawnProfileID | FK | ref:SpawnProfile | — | No | null | optional override | SCHEMA | Yes / NONE | Spawn. [R02; D-EXP-56/65; D-ST-06; CFG-06] |
| OnEnterEffectIDs | FK | refs:EffectDefinition | — | Yes | [] | existing | SCHEMA | Yes / NONE | Vào. [R02; D-EXP-56/65; D-ST-06; CFG-06] |
| OnExitEffectIDs | FK | refs:EffectDefinition | — | Yes | [] | existing | SCHEMA | Yes / NONE | Rời. [R02; D-EXP-56/65; D-ST-06; CFG-06] |


#### EngineStage

Năm giai đoạn, story gate; không rank/min-day gate. **PK:** `EngineStageID` · **Nguồn:** D-ECO-01/02; CFG-06 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| EngineStageID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-ECO-01/02; CFG-06] |
| StageIndex | — | int | — | Yes | — | 1..5 unique | SCHEMA | Yes / NONE | Thứ tự. [D-ECO-01/02; CFG-06] |
| ChapterID | FK | ref:ChapterDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Chapter. [D-ECO-01/02; CFG-06] |
| PreviousStageID | FK | ref:EngineStage | — | No | null | acyclic | SCHEMA | Yes / NONE | Trước. [D-ECO-01/02; CFG-06] |
| UnlockConditionID | FK | ref:ConditionDefinition | — | Yes | — | story based | SCHEMA | Yes / NONE | Mở. [D-ECO-01/02; CFG-06] |
| RequiredMaterialRecipeID | FK | ref:RecipeDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Chi phí vật liệu. [D-ECO-01/02; CFG-06] |
| RequiredEnginePartID | FK | ref:ItemDefinition | — | Yes | — | existing reachable | SCHEMA | Yes / NONE | Linh kiện. [D-ECO-01/02; CFG-06] |
| RequiredBossRewardGroupID | FK | ref:ItemGroup | — | No | null | existing if applicable | SCHEMA | Yes / NONE | Reward boss. [D-ECO-01/02; CFG-06] |
| RequiredQuestConditionID | FK | ref:ConditionDefinition | — | No | null | meaningful prereq | SCHEMA | Yes / NONE | Quest. [D-ECO-01/02; CFG-06] |
| VisualProfileID | FK | ref:VisualState | — | No | null | existing | SCHEMA | Yes / NONE | Art. [D-ECO-01/02; CFG-06] |
| OnCompleteEffectIDs | FK | refs:EffectDefinition | — | Yes | [] | idempotent | SCHEMA | Yes / NONE | Mở. [D-ECO-01/02; CFG-06] |
| ChapterCompletionConditionID | FK | ref:ConditionDefinition | — | Yes | — | no artificial rank/day gate | SCHEMA | Yes / NONE | Đóng chương. [D-ECO-01/02; CFG-06] |


#### InteractionPoint

Contextual actions; remote read vs execute in room. **PK:** `InteractionPointID` · **Nguồn:** D-ST-08; CFG-06 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| InteractionPointID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-ST-08; CFG-06] |
| RoomID | FK | ref:RoomDefinition | — | No | null | valid | SCHEMA | Yes / NONE | Phòng. [D-ST-08; CFG-06] |
| Position | — | vec2 | u | Yes | — | walkable reachable | SCHEMA | Yes / NONE | Anchor. [D-ST-08; CFG-06] |
| TargetFunctionID | — | string | — | Yes | — | registered | SCHEMA | Yes / NONE | Chức năng. [D-ST-08; CFG-06] |
| InteractionRadius | — | decimal | u | Yes | — | >0 | TBD | Yes / NONE | Tầm. [D-ST-08; CFG-06] |
| InteractionAngle | — | decimal | deg | No | null | 0..360 | TBD | Yes / NONE | Góc. [D-ST-08; CFG-06] |
| Priority | — | int | — | Yes | 0 | integer | PROTOTYPE | Yes / NONE | Ưu tiên. [D-ST-08; CFG-06] |
| InteractionMode | — | enum:Tap,Hold,Confirm | — | Yes | Tap | enum | PROTOTYPE | Yes / NONE | Loại. [D-ST-08; CFG-06] |
| HoldDuration | — | decimal | s | No | null | >=0 if Hold | TBD | Yes / NONE | Giữ. [D-ST-08; CFG-06] |
| RequiresOperationalModule | — | bool | — | Yes | true | bool | PROTOTYPE | Yes / NONE | Gate. [D-ST-08; CFG-06] |
| RequiredConditionID | FK | ref:ConditionDefinition | — | No | null | existing | SCHEMA | Yes / NONE | Gate khác. [D-ST-08; CFG-06] |
| ValidDayPhases | FK | refs:DayPhase | — | Yes | [] | eligible | SCHEMA | Yes / NONE | Pha. [D-ST-08; CFG-06] |
| PromptKey | — | string | — | Yes | — | localized | SCHEMA | Yes / NONE | Gợi ý. [D-ST-08; CFG-06] |
| LockedReasonKey | — | string | — | No | null | localized | SCHEMA | Yes / NONE | Lý do khóa. [D-ST-08; CFG-06] |
| MultiplayerMode | — | enum:Concurrent,AtomicExclusive | — | Yes | AtomicExclusive | enum | PROTOTYPE | Yes / NONE | Transaction. [D-ST-08; CFG-06] |
| CancelOnMove | — | bool | — | Yes | true | bool | PROTOTYPE | Yes / NONE | Ngắt. [D-ST-08; CFG-06] |


#### ModuleDefinition

Room chức năng, repair mở nhanh, no decay. **PK:** `ModuleDefinitionID` · **Nguồn:** D-ST-03/05/06; CFG-06 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ModuleDefinitionID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-ST-03/05/06; CFG-06] |
| RoomID | FK | ref:RoomDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Phòng. [D-ST-03/05/06; CFG-06] |
| BehaviorID | — | string | — | Yes | — | registered | SCHEMA | Yes / NONE | Module. [D-ST-03/05/06; CFG-06] |
| InitialState | — | enum:Damaged,Operational | — | Yes | — | enum | SCHEMA | Yes / NONE | Ban đầu. [D-ST-03/05/06; CFG-06] |
| InitialLevel | — | int | tier | Yes | 0 | >=0 | PROTOTYPE | Yes / NONE | Cấp. [D-ST-03/05/06; CFG-06] |
| MaxLevel | — | int | tier | Yes | — | >=initial | TBD | Yes / NONE | Max. [D-ST-03/05/06; CFG-06] |
| RepairID | FK | ref:Repair | — | No | null | required if damaged mandatory | SCHEMA | Yes / NONE | Chi phí. [D-ST-03/05/06; CFG-06] |
| RequiredNPCIDs | FK | refs:NPCDefinition | — | Yes | [] | existing | SCHEMA | Yes / NONE | NPC. [D-ST-03/05/06; CFG-06] |
| FunctionUnlockIDs | FK | refs:EffectDefinition | — | Yes | [] | existing | SCHEMA | Yes / NONE | Mở. [D-ST-03/05/06; CFG-06] |
| UpgradeTrackID | FK | ref:UpgradeTrack | — | No | null | existing | SCHEMA | Yes / NONE | Upgrade. [D-ST-03/05/06; CFG-06] |
| VisualStateProfileID | FK | ref:VisualState | — | No | null | existing | SCHEMA | Yes / NONE | Art. [D-ST-03/05/06; CFG-06] |
| RequiredForProgression | — | bool | — | Yes | false | bool | SCHEMA | Yes / NONE | Bắt buộc. [D-ST-03/05/06; CFG-06] |
| AvailablePhaseIDs | FK | refs:DayPhase | — | Yes | [] | eligible | SCHEMA | Yes / NONE | Pha. [D-ST-03/05/06; CFG-06] |
| DecayEnabled | — | bool | — | Yes | false | false | LOCKED | No / NONE | Không tự hỏng. [D-ST-03/05/06; CFG-06] |


#### NPCDefinition

Survivor chức năng; không needs/crew salary. **PK:** `NPCDefinitionID` · **Nguồn:** D-ST-05/09; CFG-06 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| NPCDefinitionID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-ST-05/09; CFG-06] |
| NameKey | — | string | — | Yes | — | localized | SCHEMA | Yes / NONE | Tên. [D-ST-05/09; CFG-06] |
| RoleID | — | string | — | Yes | — | role | SCHEMA | Yes / NONE | Vai trò. [D-ST-05/09; CFG-06] |
| CharacterAssetID | — | asset | — | Yes | — | valid | TBD | Yes / NONE | Model. [D-ST-05/09; CFG-06] |
| PortraitAssetID | — | asset | — | No | null | valid | TBD | Yes / NONE | Portrait. [D-ST-05/09; CFG-06] |
| IntroductionConditionID | FK | ref:ConditionDefinition | — | No | null | existing | SCHEMA | Yes / NONE | Mở. [D-ST-05/09; CFG-06] |
| RescueProfileID | FK | ref:NPCRescueProfile | — | No | null | existing | SCHEMA | Yes / NONE | Cứu. [D-ST-05/09; CFG-06] |
| AssignedModuleIDs | FK | refs:ModuleDefinition | — | Yes | [] | existing | SCHEMA | Yes / NONE | Phụ trách. [D-ST-05/09; CFG-06] |
| RecoveryPointID | — | string | — | Yes | — | anchor | SCHEMA | Yes / NONE | Điểm hồi. [D-ST-05/09; CFG-06] |
| WorkPointID | — | string | — | Yes | — | anchor | SCHEMA | Yes / NONE | Điểm làm việc. [D-ST-05/09; CFG-06] |
| DialogueProfileID | — | string | — | No | null | asset/profile | TBD | Yes / NONE | Hội thoại. [D-ST-05/09; CFG-06] |
| QuestGrantIDs | FK | refs:Milestone | — | Yes | [] | existing | SCHEMA | Yes / NONE | Quest. [D-ST-05/09; CFG-06] |
| UnlockEffectIDs | FK | refs:EffectDefinition | — | Yes | [] | existing | SCHEMA | Yes / NONE | Mở. [D-ST-05/09; CFG-06] |
| InteractionRadius | — | decimal | u | Yes | — | >0 | TBD | Yes / NONE | Tương tác. [D-ST-05/09; CFG-06] |
| IdleAnimationProfileID | — | string | — | No | null | asset/profile | TBD | Yes / NONE | Idle. [D-ST-05/09; CFG-06] |


#### NPCRescueProfile

Cứu buồng ngủ đông, tỉnh ngay sau group return. **PK:** `NPCRescueProfileID` · **Nguồn:** D-ST-05; D-EXP-56/62; CFG-06 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| NPCRescueProfileID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-ST-05; D-EXP-56/62; CFG-06] |
| NPCID | FK | ref:NPCDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Người. [D-ST-05; D-EXP-56/62; CFG-06] |
| RescueMapID | FK | ref:MapLayout | — | Yes | — | existing | SCHEMA | Yes / NONE | Map. [D-ST-05; D-EXP-56/62; CFG-06] |
| RescueLocationID | — | string | — | Yes | — | anchor | SCHEMA | Yes / NONE | Vị trí. [D-ST-05; D-EXP-56/62; CFG-06] |
| CryopodPrefabID | — | asset | — | Yes | — | valid | TBD | Yes / NONE | Buồng. [D-ST-05; D-EXP-56/62; CFG-06] |
| TowProfileID | FK | ref:TowProfile | — | Yes | — | existing | SCHEMA | Yes / NONE | Kéo. [D-ST-05; D-EXP-56/62; CFG-06] |
| RecoveryLocationID | — | string | — | Yes | — | anchor | SCHEMA | Yes / NONE | Tiếp nhận. [D-ST-05; D-EXP-56/62; CFG-06] |
| WakeMode | — | enum:Immediate | — | Yes | Immediate | enum | LOCKED | No / NONE | Không qua đêm. [D-ST-05; D-EXP-56/62; CFG-06] |
| WakeAnimationDuration | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Animation. [D-ST-05; D-EXP-56/62; CFG-06] |
| RescueCompletionEffectID | FK | ref:EffectDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Ghi nhận. [D-ST-05; D-EXP-56/62; CFG-06] |
| InitialQuestID | FK | ref:Milestone | — | No | null | existing | SCHEMA | Yes / NONE | Quest. [D-ST-05; D-EXP-56/62; CFG-06] |
| RestorePodOnFailedRescue | — | bool | — | Yes | true | true | LOCKED | No / NONE | Không mất vĩnh viễn. [D-ST-05; D-EXP-56/62; CFG-06] |
| UniqueRescueTokenID | — | string | — | Yes | — | unique | SCHEMA | Yes / NONE | Không cứu trùng. [D-ST-05; D-EXP-56/62; CFG-06] |


#### Repair

Confirm atomic -> operational, animation cosmetic. **PK:** `RepairID` · **Nguồn:** D-ST-06; CFG-06 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| RepairID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-ST-06; CFG-06] |
| TargetModuleID | FK | ref:ModuleDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Module. [D-ST-06; CFG-06] |
| PrerequisiteConditionID | FK | ref:ConditionDefinition | — | No | null | existing | SCHEMA | Yes / NONE | Gate. [D-ST-06; CFG-06] |
| RequiredNPCIDs | FK | refs:NPCDefinition | — | Yes | [] | existing | SCHEMA | Yes / NONE | NPC. [D-ST-06; CFG-06] |
| CostRecipeID | FK | ref:RecipeDefinition | — | Yes | — | existing instant | SCHEMA | Yes / NONE | Chi phí vật liệu/Tally. [D-ST-06; CFG-06] |
| TargetModuleLevel | — | int | tier | Yes | 1 | >=1 | PROTOTYPE | Yes / NONE | Cấp sau sửa. [D-ST-06; CFG-06] |
| AnimationDuration | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Animation ngắn. [D-ST-06; CFG-06] |
| UnlockEffectIDs | FK | refs:EffectDefinition | — | Yes | [] | existing | SCHEMA | Yes / NONE | Mở. [D-ST-06; CFG-06] |
| QuestProgressEffectIDs | FK | refs:EffectDefinition | — | Yes | [] | existing | SCHEMA | Yes / NONE | Quest. [D-ST-06; CFG-06] |
| RepairSFXID | — | asset | — | No | null | valid | TBD | Yes / NONE | Âm. [D-ST-06; CFG-06] |
| RepairVFXID | — | asset | — | No | null | valid | TBD | Yes / NONE | VFX. [D-ST-06; CFG-06] |


#### RestockProfile

Reset mỗi game day, không reconnect/restock exploit. **PK:** `RestockProfileID` · **Nguồn:** D-ST-07; CFG-06 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| RestockProfileID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-ST-07; CFG-06] |
| RestockTrigger | — | enum:NewGameDay | — | Yes | NewGameDay | enum | LOCKED | No / NONE | Sang ngày. [D-ST-07; CFG-06] |
| RestockMode | — | enum:ResetToConfiguredStock | — | Yes | ResetToConfiguredStock | enum | PROTOTYPE | Yes / NONE | Không cộng dồn. [D-ST-07; CFG-06] |
| RestockScope | — | enum:SharedWorld | — | Yes | SharedWorld | enum | LOCKED | No / NONE | Stock chung. [D-ST-07; CFG-06] |
| RestockOnReturn | — | bool | — | Yes | false | false | LOCKED | No / NONE | Không về chuyến. [D-ST-07; CFG-06] |
| RestockOnReconnect | — | bool | — | Yes | false | false | LOCKED | No / NONE | Không reconnect. [D-ST-07; CFG-06] |
| RestockOnPlayerJoin | — | bool | — | Yes | false | false | LOCKED | No / NONE | Không join. [D-ST-07; CFG-06] |
| RestockOnShopReopen | — | bool | — | Yes | false | false | LOCKED | No / NONE | Không mở lại. [D-ST-07; CFG-06] |


#### RoomDefinition

Room hình học tách Module chức năng. **PK:** `RoomDefinitionID` · **Nguồn:** D-ST-09; CFG-06 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| RoomDefinitionID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-ST-09; CFG-06] |
| StationLayoutID | FK | ref:StationLayout | — | Yes | — | existing | SCHEMA | Yes / NONE | Station. [D-ST-09; CFG-06] |
| RoomType | — | string | — | Yes | — | approved room category | SCHEMA | Yes / NONE | Loại. [D-ST-09; CFG-06] |
| RoomBounds | — | polygon | u | Yes | — | walkable valid | TBD | Yes / NONE | Ranh giới. [D-ST-09; CFG-06] |
| InteractionPointIDs | FK | refs:InteractionPoint | — | Yes | [] | existing | SCHEMA | Yes / NONE | Tương tác. [D-ST-09; CFG-06] |
| ModuleIDs | FK | refs:ModuleDefinition | — | Yes | [] | existing | SCHEMA | Yes / NONE | Module trong phòng. [D-ST-09; CFG-06] |
| NPCWorkPointIDs | — | strings | — | Yes | [] | anchors | SCHEMA | Yes / NONE | Điểm làm việc. [D-ST-09; CFG-06] |
| FunctionalPropIDs | — | strings | — | Yes | [] | anchors/asset | SCHEMA | Yes / NONE | Props. [D-ST-09; CFG-06] |
| NavigationMarkerID | — | string | — | No | null | valid | TBD | Yes / NONE | Marker. [D-ST-09; CFG-06] |
| DamagedVisualProfileID | FK | ref:VisualState | — | No | null | existing | SCHEMA | Yes / NONE | Hỏng. [D-ST-09; CFG-06] |
| OperationalVisualProfileID | FK | ref:VisualState | — | No | null | existing | SCHEMA | Yes / NONE | Hoạt động. [D-ST-09; CFG-06] |


#### ShopCatalog

Shop tại Comms, một ví/stock nhóm. **PK:** `ShopCatalogID` · **Nguồn:** D-ST-07; D-ECO-01; CFG-06 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ShopCatalogID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-ST-07; D-ECO-01; CFG-06] |
| LocationModuleID | FK | ref:ModuleDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Phòng. [D-ST-07; D-ECO-01; CFG-06] |
| ShopkeeperNPCID | FK | ref:NPCDefinition | — | No | null | existing | SCHEMA | Yes / NONE | NPC. [D-ST-07; D-ECO-01; CFG-06] |
| UnlockConditionID | FK | ref:ConditionDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Mở. [D-ST-07; D-ECO-01; CFG-06] |
| ShopEntryIDs | FK | refs:ShopEntry | — | Yes | [] | existing | SCHEMA | Yes / NONE | Catalog. [D-ST-07; D-ECO-01; CFG-06] |
| AvailablePhaseIDs | FK | refs:DayPhase | — | Yes | [] | eligible | SCHEMA | Yes / NONE | Pha. [D-ST-07; D-ECO-01; CFG-06] |
| RestockProfileID | FK | ref:RestockProfile | — | Yes | — | existing | SCHEMA | Yes / NONE | Stock. [D-ST-07; D-ECO-01; CFG-06] |
| SellToShopEnabled | — | bool | — | Yes | false | false | LOCKED | No / NONE | Không bán ngược. [D-ST-07; D-ECO-01; CFG-06] |
| SharedStock | — | bool | — | Yes | true | true | LOCKED | No / NONE | Chung. [D-ST-07; D-ECO-01; CFG-06] |


#### ShopEntry

Hàng tiến trình bảo đảm; vật tư giới hạn hằng game day. **PK:** `ShopEntryID` · **Nguồn:** D-ST-07; D-ECO-01; CFG-06 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ShopEntryID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-ST-07; D-ECO-01; CFG-06] |
| ShopCatalogID | FK | ref:ShopCatalog | — | Yes | — | existing | SCHEMA | Yes / NONE | Shop. [D-ST-07; D-ECO-01; CFG-06] |
| ItemID | FK | ref:ItemDefinition | — | No | null | exactly one of Item/Grant | SCHEMA | Yes / NONE | Item. [D-ST-07; D-ECO-01; CFG-06] |
| GrantEffectID | FK | ref:EffectDefinition | — | No | null | exactly one of Item/Grant | SCHEMA | Yes / NONE | Unlock. [D-ST-07; D-ECO-01; CFG-06] |
| PurchaseQuantity | — | int | unit | Yes | 1 | >=1 | PROTOTYPE | Yes / NONE | Số lượng. [D-ST-07; D-ECO-01; CFG-06] |
| PriceProfileID | FK | ref:PriceProfile | — | Yes | — | fixed purchase price | SCHEMA | Yes / NONE | Giá. [D-ST-07; D-ECO-01; CFG-06] |
| UnlockConditionID | FK | ref:ConditionDefinition | — | No | null | mandatory no rank | SCHEMA | Yes / NONE | Mở. [D-ST-07; D-ECO-01; CFG-06] |
| StockMode | — | enum:LimitedDaily,GuaranteedRequired,Unique | — | Yes | — | enum | SCHEMA | Yes / NONE | Nguồn cung. [D-ST-07; D-ECO-01; CFG-06] |
| DailyStockLimit | — | int | unit | No | null | >=0 if limited | TBD | Yes / NONE | Cap ngày. [D-ST-07; D-ECO-01; CFG-06] |
| LifetimePurchaseLimit | — | int | unit | No | null | >=1 if unique | TBD | Yes / NONE | Cap tiến trình, không chặn recovery. [D-ST-07; D-ECO-01; CFG-06] |
| RequiredForProgression | — | bool | — | Yes | false | bool | SCHEMA | Yes / NONE | Bắt buộc. [D-ST-07; D-ECO-01; CFG-06] |
| HideAfterPurchase | — | bool | — | Yes | false | bool | PROTOTYPE | Yes / NONE | Ẩn nếu đã mua. [D-ST-07; D-ECO-01; CFG-06] |
| DisplayCategory | — | string | — | Yes | — | valid | SCHEMA | Yes / NONE | Nhóm. [D-ST-07; D-ECO-01; CFG-06] |
| DisplayOrder | — | int | — | Yes | 0 | integer | PROTOTYPE | Yes / NONE | Sắp xếp. [D-ST-07; D-ECO-01; CFG-06] |
| Enabled | — | bool | — | Yes | false | complete data | PROTOTYPE | Yes / NONE | Bật. [D-ST-07; D-ECO-01; CFG-06] |


#### StationLayout

Mặt bằng một tầng cố định, chức năng mở dần. **PK:** `StationLayoutID` · **Nguồn:** D-ST-08/09; CFG-06 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| StationLayoutID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-ST-08/09; CFG-06] |
| LayoutPrefabID | — | asset | — | Yes | — | valid | TBD | Yes / NONE | Prefab. [D-ST-08/09; CFG-06] |
| WalkableAreaID | — | asset | — | Yes | — | navmesh/polygon | TBD | Yes / NONE | Vùng đi. [D-ST-08/09; CFG-06] |
| FloorCount | — | int | floor | Yes | 1 | =1 | LOCKED | No / NONE | Một tầng. [D-ST-08/09; CFG-06] |
| RoomIDs | FK | refs:RoomDefinition | — | Yes | [] | existing | SCHEMA | Yes / NONE | Danh sách phòng. [D-ST-08/09; CFG-06] |
| CorridorWidth | — | decimal | u | Yes | — | >0 | TBD | Yes / NONE | Hành lang. [D-ST-08/09; CFG-06] |
| PlayerSpawnPointID | — | string | — | Yes | — | valid anchor | SCHEMA | Yes / NONE | Điểm đầu. [D-ST-08/09; CFG-06] |
| ReturnSpawnPointID | — | string | — | Yes | — | valid anchor | SCHEMA | Yes / NONE | Về. [D-ST-08/09; CFG-06] |
| RecoverySpawnPointID | — | string | — | Yes | — | valid anchor | SCHEMA | Yes / NONE | Hồi sức. [D-ST-08/09; CFG-06] |
| CameraProfileID | — | string | — | Yes | — | valid profile | TBD | Yes / NONE | Camera. [D-ST-08/09; CFG-06] |
| NavigationProfileID | — | string | — | Yes | — | valid profile | TBD | Yes / NONE | Minimap. [D-ST-08/09; CFG-06] |
| LightingProfileID | — | string | — | Yes | — | valid profile | TBD | Yes / NONE | Ánh sáng. [D-ST-08/09; CFG-06] |


#### StationMovement

Movement station, không Oxy/weapon. **PK:** `StationMovementID` · **Nguồn:** D-ST-08; CFG-06 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| StationMovementID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-ST-08; CFG-06] |
| MoveSpeed | — | decimal | u/s | Yes | 5.5 | >0 | REFERENCE | Yes / NONE | Tốc độ. [D-ST-08; CFG-06] |
| RoomCameraSize | — | decimal | u | Yes | 4.2 | >0 | PROPOSED | Yes / NONE | Cỡ khung camera khi đứng trong phòng nhỏ. Chưa dán lên Sheet. [GDM 2026-12-25] |
| RoomCameraSeconds | — | decimal | s | Yes | 0.4 | >0 | PROPOSED | Yes / NONE | Thời gian đổi cỡ khung khi qua cửa. Chưa dán lên Sheet. [GDM 2026-12-25] |
| Acceleration | — | decimal | u/s² | Yes | — | >0 | TBD | Yes / NONE | Tăng tốc. [D-ST-08; CFG-06] |
| Deceleration | — | decimal | u/s² | Yes | — | >0 | TBD | Yes / NONE | Giảm tốc. [D-ST-08; CFG-06] |
| TurnSpeed | — | decimal | deg/s | Yes | — | >=0 | TBD | Yes / NONE | Xoay. [D-ST-08; CFG-06] |
| TeammateCollision | — | bool | — | Yes | false | false | LOCKED | No / NONE | Đi xuyên nhau. [D-ST-08; CFG-06] |
| OxyConsumption | — | decimal | Oxy/s | Yes | 0 | =0 | LOCKED | No / NONE | Không hao. [D-ST-08; CFG-06] |
| WeaponUsage | — | bool | — | Yes | false | false | LOCKED | No / NONE | Không dùng combat. [D-ST-08; CFG-06] |


#### NodeBreakVisual

Khoáng sản vỡ tản, trôi rồi tan sau khi khai thác, chỉ là hình. **PK:** `NodeBreakVisualID` · **Nguồn:** GDM 2026-12-25 · **Scope:** SYSTEM_FOUNDATION. Chưa dán lên Sheet.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| NodeBreakVisualID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. [GDM 2026-12-25] |
| ShardCountMin | — | int | mảnh | Yes | 6 | >0 | PROPOSED | Yes / NONE | Số mảnh ít nhất. [GDM 2026-12-25] |
| ShardCountMax | — | int | mảnh | Yes | 9 | >0 | PROPOSED | Yes / NONE | Số mảnh nhiều nhất. [GDM 2026-12-25] |
| CrumbCountMin | — | int | hạt | Yes | 8 | >0 | PROPOSED | Yes / NONE | Số hạt vụn ít nhất. [GDM 2026-12-25] |
| CrumbCountMax | — | int | hạt | Yes | 12 | >0 | PROPOSED | Yes / NONE | Số hạt vụn nhiều nhất. [GDM 2026-12-25] |
| BurstSeconds | — | decimal | s | Yes | 0.3 | >0 | PROPOSED | Yes / NONE | Thời gian bung ra. [GDM 2026-12-25] |
| BurstDistanceMin | — | decimal | u | Yes | 0.6 | >0 | PROPOSED | Yes / NONE | Bung gần nhất. [GDM 2026-12-25] |
| BurstDistanceMax | — | decimal | u | Yes | 1.4 | >0 | PROPOSED | Yes / NONE | Bung xa nhất. [GDM 2026-12-25] |
| DriftSpeedMin | — | decimal | u/s | Yes | 0.1 | >0 | PROPOSED | Yes / NONE | Trôi chậm nhất sau khi bung. [GDM 2026-12-25] |
| DriftSpeedMax | — | decimal | u/s | Yes | 0.2 | >0 | PROPOSED | Yes / NONE | Trôi nhanh nhất sau khi bung. [GDM 2026-12-25] |
| EndScale | — | decimal | x | Yes | 0.7 | >0 | PROPOSED | Yes / NONE | Cỡ mảnh lúc tan hết. [GDM 2026-12-25] |
| FadeStartSeconds | — | decimal | s | Yes | 1.5 | >0 | PROPOSED | Yes / NONE | Bắt đầu mờ. [GDM 2026-12-25] |
| LifeSeconds | — | decimal | s | Yes | 4 | >0 | PROPOSED | Yes / NONE | Tan hết. [GDM 2026-12-25] |
| CalmLifeSeconds | — | decimal | s | Yes | 1 | >0 | PROPOSED | Yes / NONE | Bật Giảm chuyển động: mảnh đứng yên và tan trong thời gian này. [GDM 2026-12-25] |
| FlashSeconds | — | decimal | s | Yes | 0.08 | >0 | PROPOSED | Yes / NONE | Chớp sáng lúc vỡ, tắt khi bật Giảm nhấp nháy. [GDM 2026-12-25] |
| MaxShards | — | int | mảnh | Yes | 40 | >0 | PROPOSED | Yes / NONE | Trần số mảnh cùng lúc, quá thì bỏ mảnh cũ nhất. [GDM 2026-12-25] |


#### VisualState

Reusable art states; bottleneck Art, không buộc model mới. **PK:** `VisualStateID` · **Nguồn:** CFG-06 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| VisualStateID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-06] |
| ActivePropIDs | — | strings | — | Yes | [] | asset/anchor | SCHEMA | Yes / NONE | Hiện. [CFG-06] |
| InactivePropIDs | — | strings | — | Yes | [] | disjoint active | SCHEMA | Yes / NONE | Ẩn. [CFG-06] |
| MaterialVariantID | — | asset | — | No | null | valid | TBD | Yes / NONE | Material. [CFG-06] |
| LightIntensity | — | decimal | ratio | Yes | — | >=0 | TBD | Yes / NONE | Sáng. [CFG-06] |
| LightColor | — | string | — | Yes | — | hex/RGB | TBD | Yes / NONE | Màu. [CFG-06] |
| AmbientSFXID | — | asset | — | No | null | valid | TBD | Yes / NONE | Âm. [CFG-06] |
| OperationalVFXID | — | asset | — | No | null | valid | TBD | Yes / NONE | VFX. [CFG-06] |
| RepairAnimationID | — | asset | — | No | null | valid | TBD | Yes / NONE | Animation. [CFG-06] |
| RepairAnimationDuration | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Chỉ trình bày, không trì hoãn state. [CFG-06] |


### CFG-07 — Trade Hour


#### ActivityUnlock

Progressive complexity; all seven MVP, no forced day count. **PK:** `ActivityUnlockID` · **Nguồn:** D-TRADE-15/16; CFG-07 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ActivityUnlockID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-TRADE-15/16; CFG-07] |
| ActivityType | — | enum:Delivery,Waste,Cooling,DockReset,Recharging,HullRepair,Diagnostics | — | Yes | — | all 7 supported | SCHEMA | Yes / NONE | Hoạt động. [D-TRADE-15/16; CFG-07] |
| UnlockConditionID | FK | ref:ConditionDefinition | — | No | null | meaningful progression | SCHEMA | Yes / NONE | Mở. [D-TRADE-15/16; CFG-07] |
| TutorialSequenceID | — | string | — | No | null | tutorial ID | TBD | Yes / NONE | Hướng dẫn. [D-TRADE-15/16; CFG-07] |
| FirstEncounterProfileID | — | string | — | No | null | profile | TBD | Yes / NONE | Lần đầu. [D-TRADE-15/16; CFG-07] |
| DifficultyProfileID | — | string | — | No | null | registered profile | TBD | Yes / NONE | Độ khó. [D-TRADE-15/16; CFG-07] |
| DifficultyCurveID | FK | ref:CurveDefinition | — | No | null | optional | TBD | Yes / NONE | Đường cong. [D-TRADE-15/16; CFG-07] |
| RequiredForTradeCompletion | — | bool | — | Yes | false | paid services optional | PROTOTYPE | Yes / NONE | Bắt buộc nếu activity core. [D-TRADE-15/16; CFG-07] |


#### Cooling

Activity 03 — heat slows/pauses; passive cooling when idle. **PK:** `CoolingID` · **Nguồn:** D-TRADE-16; CFG-07 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CoolingID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-TRADE-16; CFG-07] |
| MaxHeat | — | decimal | heat | Yes | 100 | >0 | PROTOTYPE | Yes / NONE | Mức max. [D-TRADE-16; CFG-07] |
| InitialHeat | — | decimal | heat | Yes | 0 | 0..max | PROTOTYPE | Yes / NONE | Ban đầu. [D-TRADE-16; CFG-07] |
| DefaultHeatGainPerActiveSecond | — | decimal | heat/s | Yes | 3 | >=0 | PROTOTYPE | Yes / NONE | Fallback; nếu product khai HeatGenerated thì dùng rate suy ra, không cộng đôi. [D-TRADE-16; CFG-07] |
| PassiveCoolingRate | — | decimal | heat/s | Yes | 1 | >0 | PROTOTYPE | Yes / NONE | Nguội khi idle. [D-TRADE-16; CFG-07] |
| ManualCoolingRate | — | decimal | heat/s | Yes | 15 | >0 | PROTOTYPE | Yes / NONE | Giữ làm mát. [D-TRADE-16; CFG-07] |
| HeatWarningThreshold | — | decimal | heat | Yes | 60 | 0..overheat | PROTOTYPE | Yes / NONE | Nóng. [D-TRADE-16; CFG-07] |
| OverheatThreshold | — | decimal | heat | Yes | 100 | <=max | PROTOTYPE | Yes / NONE | Tạm dừng. [D-TRADE-16; CFG-07] |
| ResumeHeatThreshold | — | decimal | heat | Yes | 70 | <overheat | PROTOTYPE | Yes / NONE | Tiếp tục. [D-TRADE-16; CFG-07] |
| ProductionSpeedCurveID | FK | ref:CurveDefinition | — | Yes | — | nonnegative; 0 at overheat | SCHEMA | Yes / NONE | Curve. [D-TRADE-16; CFG-07] |
| InteractionRadius | — | decimal | u | Yes | — | >0 | TBD | Yes / NONE | Tầm. [D-TRADE-16; CFG-07] |
| ManualCoolingWhileProducing | — | bool | — | Yes | true | bool | PROTOTYPE | Yes / NONE | Làm mát khi chạy. [D-TRADE-16; CFG-07] |
| ConcurrentCoolingLimit | — | int | người | Yes | 1 | >=1 | PROTOTYPE | Yes / NONE | Đồng thời. [D-TRADE-16; CFG-07] |


#### CrewDefinition

FUTURE ONLY: handcrafted member, no implementation requirement MVP. **PK:** `CrewDefinitionID` · **Nguồn:** D-TRADE-24–28/33–35; R05 · **Scope:** POST_MVP.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CrewDefinitionID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-TRADE-24–28/33–35; R05] |
| NameKey | — | string | — | Yes | — | localized | SCHEMA | Yes / NONE | Tên. [D-TRADE-24–28/33–35; R05] |
| Archetype | — | enum:Cargo,Maintenance,Service,Generalist | — | Yes | — | enum | PROTOTYPE | Yes / NONE | Vai trò. [D-TRADE-24–28/33–35; R05] |
| Mobility | — | decimal | u/s | Yes | — | >0 | TBD | Yes / NONE | Di chuyển. [D-TRADE-24–28/33–35; R05] |
| Efficiency | — | decimal | ratio | Yes | — | >0 | TBD | Yes / NONE | Hiệu suất. [D-TRADE-24–28/33–35; R05] |
| Proficiency | — | decimal | ratio | Yes | — | >=0 | TBD | Yes / NONE | Chất lượng. [D-TRADE-24–28/33–35; R05] |
| SkillIDs | FK | refs:CrewSkill | — | Yes | [] | existing | SCHEMA | Yes / NONE | Kỹ năng. [D-TRADE-24–28/33–35; R05] |
| SalaryProfileID | FK | ref:CrewSalary | — | Yes | — | existing | SCHEMA | Yes / NONE | Lương. [D-TRADE-24–28/33–35; R05] |
| CharacterAssetID | — | asset | — | No | null | valid | TBD | Yes / NONE | Art. [D-TRADE-24–28/33–35; R05] |


#### CrewRecruitment

FUTURE ONLY: pool handcrafted and fixed slots. **PK:** `CrewRecruitmentID` · **Nguồn:** D-TRADE-24/27/28/35 · **Scope:** POST_MVP.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CrewRecruitmentID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-TRADE-24/27/28/35] |
| CandidateIDs | FK | refs:CrewDefinition | — | Yes | [] | handcrafted | SCHEMA | Yes / NONE | Danh sách. [D-TRADE-24/27/28/35] |
| RecruitPriceProfileID | FK | ref:PriceProfile | — | Yes | — | existing | TBD | Yes / NONE | Phí. [D-TRADE-24/27/28/35] |
| UnlockConditionID | FK | ref:ConditionDefinition | — | No | null | existing | SCHEMA | Yes / NONE | Mở. [D-TRADE-24/27/28/35] |
| CandidateAvailabilityDelay | — | decimal | game day | Yes | — | >=0 | TBD | Yes / NONE | Chờ ứng viên đề xuất, chưa khóa. [D-TRADE-24/27/28/35] |


#### CrewSalary

FUTURE ONLY: salary at settlement, unrestricted debt. **PK:** `CrewSalaryID` · **Nguồn:** D-TRADE-26/33/34/35 · **Scope:** POST_MVP.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CrewSalaryID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-TRADE-26/33/34/35] |
| SalaryPerSession | — | int | Tally | Yes | — | >=0 | TBD | Yes / NONE | Lương người tham gia. [D-TRADE-26/33/34/35] |
| ChargeOnlyActiveCrew | — | bool | — | Yes | true | true | LOCKED | No / NONE | Chỉ người làm. [D-TRADE-26/33/34/35] |
| PaymentTiming | — | enum:PostSession | — | Yes | PostSession | enum | LOCKED | No / NONE | Cuối phiên. [D-TRADE-26/33/34/35] |
| DebtAllowed | — | bool | — | Yes | true | true | LOCKED | No / NONE | Nợ nếu thiếu. [D-TRADE-26/33/34/35] |
| DebtBlocksCrew | — | bool | — | Yes | false | false | LOCKED | No / NONE | Không khóa. [D-TRADE-26/33/34/35] |


#### CrewSkill

FUTURE ONLY: autonomous tasks & training. **PK:** `CrewSkillID` · **Nguồn:** D-TRADE-25/27/35 · **Scope:** POST_MVP.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CrewSkillID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-TRADE-25/27/35] |
| ActivityType | — | enum:Delivery,Waste,Cooling,DockReset,Recharging,HullRepair,Diagnostics | — | Yes | — | enum | SCHEMA | Yes / NONE | Task. [D-TRADE-25/27/35] |
| Level | — | int | tier | Yes | — | >=0 | TBD | Yes / NONE | Cấp. [D-TRADE-25/27/35] |
| EfficiencyMultiplier | — | decimal | ratio | Yes | — | >0 | TBD | Yes / NONE | Tốc độ. [D-TRADE-25/27/35] |
| SuccessRate | — | decimal | ratio | Yes | — | 0..1 | TBD | Yes / NONE | Tỷ lệ thực hiện. [D-TRADE-25/27/35] |
| TrainingPriceProfileID | FK | ref:PriceProfile | — | No | null | existing | TBD | Yes / NONE | Chi phí. [D-TRADE-25/27/35] |


#### Delivery

Activity 01 — product delivery. **PK:** `DeliveryID` · **Nguồn:** D-TRADE-21; CFG-07 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DeliveryID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-TRADE-21; CFG-07] |
| PickupInteractionRadius | — | decimal | u | Yes | — | >0 | TBD | Yes / NONE | Tầm lấy. [D-TRADE-21; CFG-07] |
| PickupDuration | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Lấy. [D-TRADE-21; CFG-07] |
| DeliveryInteractionRadius | — | decimal | u | Yes | — | >0 | TBD | Yes / NONE | Tầm giao. [D-TRADE-21; CFG-07] |
| DeliveryDuration | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Giao. [D-TRADE-21; CFG-07] |
| CarryCapacity | — | int | unit | Yes | 1 | >=1 | PROTOTYPE | Yes / NONE | Một unit đề xuất. [D-TRADE-21; CFG-07] |
| CarryMovementMultiplier | — | decimal | ratio | Yes | 1 | >0 | PROTOTYPE | Yes / NONE | Không giảm theo mặc định. [D-TRADE-21; CFG-07] |
| CanReturnProduct | — | bool | — | Yes | true | bool | PROTOTYPE | Yes / NONE | Trả quầy. [D-TRADE-21; CFG-07] |
| ReturnInteractionDuration | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Thời gian. [D-TRADE-21; CFG-07] |
| ProductMatchingMode | — | enum:ExactTradeProductID | — | Yes | ExactTradeProductID | enum | LOCKED | No / NONE | Đúng loại, không cần đúng order FIFO. [D-TRADE-21; CFG-07] |
| WrongDeliveryConsumesItem | — | bool | — | Yes | false | false | PROTOTYPE | Yes / NONE | Giao sai không mất. [D-TRADE-21; CFG-07] |
| DeliveryRewardTrigger | — | enum:Delivered | — | Yes | Delivered | once per order | LOCKED | No / NONE | Ghi nhận một lần. [D-TRADE-21; CFG-07] |
| DeliveryAnimationID | — | asset | — | No | null | valid | TBD | Yes / NONE | Animation. [D-TRADE-21; CFG-07] |
| DeliverySFXID | — | asset | — | No | null | valid | TBD | Yes / NONE | Audio. [D-TRADE-21; CFG-07] |


#### DemandProfile

Demand independent from product price/preference. **PK:** `DemandProfileID` · **Nguồn:** D-TRADE-13/14/32/36; CFG-07 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DemandProfileID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-TRADE-13/14/32/36; CFG-07] |
| ChapterID | FK | ref:ChapterDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Chapter. [D-TRADE-13/14/32/36; CFG-07] |
| RankID | FK | ref:PortRank | — | Yes | — | existing | SCHEMA | Yes / NONE | Current rank. [D-TRADE-13/14/32/36; CFG-07] |
| BasePotentialCustomers | — | int | tàu | Yes | 25 | >=1 | REFERENCE | Yes / Chapter,Coop | Solo tham chiếu. [D-TRADE-13/14/32/36; CFG-07] |
| DemandVariation | — | decimal | ratio | Yes | 0.15 | 0..1 | REFERENCE | Yes / NONE | ±15%. [D-TRADE-13/14/32/36; CFG-07] |
| DemandRandomDistribution | — | enum:Uniform,Triangular | — | Yes | Uniform | enum | PROTOTYPE | Yes / NONE | Random controlled. [D-TRADE-13/14/32/36; CFG-07] |
| DemandMinimum | — | int | tàu | Yes | — | >=1 if trade open | TBD | Yes / NONE | Floor phục hồi. [D-TRADE-13/14/32/36; CFG-07] |
| ArrivalCurveID | FK | ref:CurveDefinition | — | Yes | — | nonnegative weight in time | SCHEMA | Yes / NONE | Đường thời gian. [D-TRADE-13/14/32/36; CFG-07] |
| MinArrivalInterval | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Khoảng spawn. [D-TRADE-13/14/32/36; CFG-07] |
| MaxBurstSize | — | int | tàu | Yes | — | >=1 | TBD | Yes / NONE | Cap burst. [D-TRADE-13/14/32/36; CFG-07] |
| OuterQueueCapacity | — | int | tàu | Yes | — | >=0 | TBD | Yes / NONE | Vùng chờ. [D-TRADE-13/14/32/36; CFG-07] |
| OutsideQueueTimeout | — | decimal | s | No | null | >=0 | TBD | Yes / NONE | Rời nếu chờ lâu chưa đặt đơn. [D-TRADE-13/14/32/36; CFG-07] |
| DockAssignmentMode | — | enum:FirstAvailable,CompatibleNearest | — | Yes | FirstAvailable | enum | PROTOTYPE | Yes / NONE | Chọn dock. [D-TRADE-13/14/32/36; CFG-07] |


#### DiagnosticSignalPattern

Typed data for readable diagnostics; no generic random guessing. **PK:** `DiagnosticSignalPatternID` · **Nguồn:** CFG-07 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DiagnosticSignalPatternID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-07] |
| ModuleTag | — | string | — | Yes | — | matching ship module | SCHEMA | Yes / NONE | Module. [CFG-07] |
| SignalType | — | enum:Wave,Value,Indicator | — | Yes | Wave | enum | PROTOTYPE | Yes / NONE | Mẫu hiển thị. [CFG-07] |
| NormalCurveID | FK | ref:CurveDefinition | — | Yes | — | valid | TBD | Yes / NONE | Tín hiệu thường. [CFG-07] |
| AnomalyCurveID | FK | ref:CurveDefinition | — | Yes | — | valid distinguishable | TBD | Yes / NONE | Tín hiệu lỗi. [CFG-07] |
| CueAssetID | — | asset | — | No | null | valid | TBD | Yes / NONE | Hiệu ứng. [CFG-07] |


#### Diagnostics

Activity 07 — select module with readable anomaly. **PK:** `DiagnosticsID` · **Nguồn:** D-TRADE-16; CFG-07 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DiagnosticsID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-TRADE-16; CFG-07] |
| DisplayedModuleCount | — | int | module | Yes | 6 | >=1 | PROTOTYPE | Yes / NONE | Số module. [D-TRADE-16; CFG-07] |
| MinFaultyModuleCount | — | int | module | Yes | 1 | >=1 | PROTOTYPE | Yes / NONE | Số lỗi. [D-TRADE-16; CFG-07] |
| MaxFaultyModuleCount | — | int | module | Yes | 1 | >=min <=displayed | PROTOTYPE | Yes / NONE | Số lỗi. [D-TRADE-16; CFG-07] |
| SignalPatternProfileID | — | string | — | Yes | — | registered pattern set | TBD | Yes / NONE | Tín hiệu. [D-TRADE-16; CFG-07] |
| AnomalyTypeIDs | — | strings | — | Yes | [] | nonempty | TBD | Yes / NONE | Kiểu lỗi. [D-TRADE-16; CFG-07] |
| AnomalyIntensity | — | decimal | ratio | Yes | — | >=0, distinguishable | TBD | Yes / NONE | Độ rõ. [D-TRADE-16; CFG-07] |
| SignalUpdateRate | — | decimal | Hz | Yes | — | >0 | TBD | Yes / NONE | Tần suất. [D-TRADE-16; CFG-07] |
| CorrectSelectionsRequired | — | int | module | Yes | — | <=faulty count | TBD | Yes / NONE | Số đáp án. [D-TRADE-16; CFG-07] |
| WrongSelectionPolicy | — | enum:RetryWithFeedback | — | Yes | RetryWithFeedback | enum | PROTOTYPE | Yes / NONE | Báo sai. [D-TRADE-16; CFG-07] |
| WrongSelectionDelay | — | decimal | s | Yes | 0.5 | >=0 | PROTOTYPE | Yes / NONE | Độ trễ. [D-TRADE-16; CFG-07] |
| FeedbackProfileID | — | string | — | No | null | profile | TBD | Yes / NONE | Feedback. [D-TRADE-16; CFG-07] |
| RewardProfileID | FK | ref:RewardProfile | — | Yes | — | existing | SCHEMA | Yes / NONE | Thưởng. [D-TRADE-16; CFG-07] |


#### DockReset

Activity 04 — lock reset after departure. **PK:** `DockResetID` · **Nguồn:** D-TRADE-16/22; CFG-07 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DockResetID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-TRADE-16/22; CFG-07] |
| Enabled | — | bool | — | Yes | false | progression | SCHEMA | Yes / NONE | Bật theo mở. [D-TRADE-16/22; CFG-07] |
| DefaultResetChance | — | decimal | ratio | Yes | 0.25 | 0..1 | PROTOTYPE | Yes / NONE | Chance. [D-TRADE-16/22; CFG-07] |
| ResetInteractionDuration | — | decimal | s | Yes | 1.5 | >0 | PROTOTYPE | Yes / NONE | Giữ. [D-TRADE-16/22; CFG-07] |
| ResetInteractionRadius | — | decimal | u | Yes | — | >0 | TBD | Yes / NONE | Tầm. [D-TRADE-16/22; CFG-07] |
| ResetOnSuccessfulDeparture | — | bool | — | Yes | true | bool | PROTOTYPE | Yes / NONE | Sau giao. [D-TRADE-16/22; CFG-07] |
| ResetOnFailedDeparture | — | bool | — | Yes | true | bool | PROTOTYPE | Yes / NONE | Sau fail. [D-TRADE-16/22; CFG-07] |
| ConcurrentResetLimitPerDock | — | int | người | Yes | 1 | >=1 | PROTOTYPE | Yes / NONE | Đồng thời. [D-TRADE-16/22; CFG-07] |


#### Fabricator

FIFO one job, demand resolver; finish in-progress. **PK:** `FabricatorID` · **Nguồn:** D-TRADE-01–07/20/21/23; CFG-07/08 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FabricatorID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-TRADE-01–07/20/21/23; CFG-07/08] |
| QueueMode | — | enum:FIFO | — | Yes | FIFO | enum | LOCKED | No / NONE | FIFO công việc hợp lệ. [D-TRADE-01–07/20/21/23; CFG-07/08] |
| ConcurrentJobLimit | — | int | job | Yes | 1 | =1 | LOCKED | No / NONE | Một job. [D-TRADE-01–07/20/21/23; CFG-07/08] |
| OutputCapacity | — | int | unit | Yes | 3 | >=1 | REFERENCE | Yes / NONE | Số hàng quầy. [D-TRADE-01–07/20/21/23; CFG-07/08] |
| QueueCapacity | — | int | job | No | null | >=1 if cap | TBD | Yes / NONE | Tùy giới hạn chờ. [D-TRADE-01–07/20/21/23; CFG-07/08] |
| RequiresOutputSpace | — | bool | — | Yes | true | true | PROTOTYPE | Yes / NONE | Reserve trước start. [D-TRADE-01–07/20/21/23; CFG-07/08] |
| WasteSystemProfileID | FK | ref:Waste | — | Yes | — | existing | SCHEMA | Yes / NONE | Waste. [D-TRADE-01–07/20/21/23; CFG-07/08] |
| CoolingSystemProfileID | FK | ref:Cooling | — | Yes | — | existing | SCHEMA | Yes / NONE | Heat. [D-TRADE-01–07/20/21/23; CFG-07/08] |
| ProductionSpeedMultiplier | — | decimal | ratio | Yes | 1 | >0; no coop override | PROTOTYPE | Yes / NONE | Năng suất base. [D-TRADE-01–07/20/21/23; CFG-07/08] |
| AutoStartNextJob | — | bool | — | Yes | true | true | LOCKED | No / NONE | Khi nhu cầu hợp lệ. [D-TRADE-01–07/20/21/23; CFG-07/08] |
| OverheatInterruptPolicy | — | enum:PauseResume | — | Yes | PauseResume | enum | PROTOTYPE | Yes / NONE | Giữ tiến trình khi quá nhiệt. [D-TRADE-01–07/20/21/23; CFG-07/08] |
| FinishInProgressOnOrderCancel | — | bool | — | Yes | true | true | LOCKED | No / NONE | Không hủy vì hết nhu cầu. [D-TRADE-01–07/20/21/23; CFG-07/08] |
| FinishInProgressOnClosing | — | bool | — | Yes | true | true proposed | PROTOTYPE | Yes / NONE | Kết toán giữ output, không giao sau hết giờ. [D-TRADE-01–07/20/21/23; CFG-07/08] |


#### HullRepair

Activity 06 — marked anchors; no crafting materials by default. **PK:** `HullRepairID` · **Nguồn:** D-TRADE-16; CFG-07 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| HullRepairID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-TRADE-16; CFG-07] |
| MinDamagePoints | — | int | point | Yes | 2 | >=1 | PROTOTYPE | Yes / NONE | Số min. [D-TRADE-16; CFG-07] |
| MaxDamagePoints | — | int | point | Yes | 4 | >=min, <=valid anchors | PROTOTYPE | Yes / NONE | Số max. [D-TRADE-16; CFG-07] |
| DamageAnchorIDs | — | strings | — | Yes | [] | valid ship anchors | TBD | Yes / NONE | Vị trí. [D-TRADE-16; CFG-07] |
| RepairDurationPerPoint | — | decimal | s | Yes | 1.2 | >0 | PROTOTYPE | Yes / NONE | Giữ từng điểm. [D-TRADE-16; CFG-07] |
| PointDifficultyProfileID | — | string | — | No | null | profile | TBD | Yes / NONE | Điểm khó. [D-TRADE-16; CFG-07] |
| RequiredRepairOrder | — | bool | — | Yes | false | bool | PROTOTYPE | Yes / NONE | Không thứ tự mặc định. [D-TRADE-16; CFG-07] |
| ProgressPersistence | — | enum:KeepCompletedPoints | — | Yes | KeepCompletedPoints | enum | PROTOTYPE | Yes / NONE | Giữ điểm xong. [D-TRADE-16; CFG-07] |
| InteractionHitRadius | — | decimal | u/UI | Yes | — | >0 | TBD | Yes / NONE | Tầm. [D-TRADE-16; CFG-07] |
| WrongPointFeedbackProfileID | — | string | — | No | null | profile | TBD | Yes / NONE | Feedback. [D-TRADE-16; CFG-07] |
| RewardProfileID | FK | ref:RewardProfile | — | Yes | — | existing | SCHEMA | Yes / NONE | Thưởng. [D-TRADE-16; CFG-07] |


#### Menu

Type + quantity; commit once; uniform eligible product types. **PK:** `MenuID` · **Nguồn:** D-TRADE-09–13; D-ST-02; CFG-07 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| MenuID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-TRADE-09–13; D-ST-02; CFG-07] |
| MaxProductTypes | — | int | type | Yes | 4 | >=1 | REFERENCE | Yes / NONE | Số loại. [D-TRADE-09–13; D-ST-02; CFG-07] |
| AllowedProductIDs | FK | refs:TradeProduct | — | Yes | [] | eligible | SCHEMA | Yes / NONE | Danh sách. [D-TRADE-09–13; D-ST-02; CFG-07] |
| MinQuantityPerProduct | — | int | unit | Yes | 1 | >=1 | PROTOTYPE | Yes / NONE | Tối thiểu. [D-TRADE-09–13; D-ST-02; CFG-07] |
| MaxQuantityPerProduct | — | int | unit | No | null | >=min | TBD | Yes / NONE | Giới hạn nếu có. [D-TRADE-09–13; D-ST-02; CFG-07] |
| ExistingProductPriority | — | bool | — | Yes | true | true | PROTOTYPE | Yes / NONE | Ưu tiên thành phẩm tồn. [D-TRADE-09–13; D-ST-02; CFG-07] |
| CommitmentMode | — | enum:OnOpenTrade | — | Yes | OnOpenTrade | enum | LOCKED | No / NONE | Trừ kho khi mở. [D-TRADE-09–13; D-ST-02; CFG-07] |
| UnusedMaterialLossRatio | — | decimal | ratio | Yes | 1 | =1 | LOCKED | No / NONE | Mất 100% đã cam kết chưa dùng. [D-TRADE-09–13; D-ST-02; CFG-07] |
| ExistingProductCarryover | — | bool | — | Yes | true | true | LOCKED | No / NONE | Thành phẩm giữ. [D-TRADE-09–13; D-ST-02; CFG-07] |
| SelectionMode | — | enum:UniformEligibleTypes | — | Yes | UniformEligibleTypes | enum | LOCKED | No / NONE | Không preference/price bias. [D-TRADE-09–13; D-ST-02; CFG-07] |
| QuotaHardLimit | — | bool | — | Yes | true | true | LOCKED | No / NONE | Sold <= quota. [D-TRADE-09–13; D-ST-02; CFG-07] |


#### Merchant

Handcrafted merchant; không sở thích hàng. **PK:** `MerchantID` · **Nguồn:** D-TRADE-13/32; CFG-07 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| MerchantID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-TRADE-13/32; CFG-07] |
| NameKey | — | string | — | Yes | — | localization | SCHEMA | Yes / NONE | Tên. [D-TRADE-13/32; CFG-07] |
| PortraitID | — | asset | — | No | null | valid | TBD | Yes / NONE | Ảnh. [D-TRADE-13/32; CFG-07] |
| DialogueProfileID | — | string | — | No | null | profile | TBD | Yes / NONE | Hội thoại. [D-TRADE-13/32; CFG-07] |
| ShipIDs | FK | refs:Ship | — | Yes | [] | existing | SCHEMA | Yes / NONE | Tàu. [D-TRADE-13/32; CFG-07] |
| AppearanceConditionID | FK | ref:ConditionDefinition | — | No | null | existing | SCHEMA | Yes / NONE | Điều kiện. [D-TRADE-13/32; CFG-07] |
| AppearanceWeightByRank | — | map:decimal | weight | Yes | — | >=0 by rank ID | TBD | Yes / NONE | Tần suất theo rank. [D-TRADE-13/32; CFG-07] |
| TutorialEncounterID | — | string | — | No | null | valid tutorial | TBD | Yes / NONE | TUT. [D-TRADE-13/32; CFG-07] |
| ServiceProfileID | FK | ref:ServiceProfile | — | No | null | existing | SCHEMA | Yes / NONE | Service. [D-TRADE-13/32; CFG-07] |


#### PatienceProfile

Order timer starts when ordered, pre-service shares clock. **PK:** `PatienceProfileID` · **Nguồn:** D-TRADE-05/18; CFG-07 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PatienceProfileID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-TRADE-05/18; CFG-07] |
| BaseOrderPatience | — | decimal | s | Yes | — | >0 | TBD | Yes / NONE | Kiên nhẫn chính. [D-TRADE-05/18; CFG-07] |
| OrderPatienceVariation | — | decimal | ratio | Yes | — | 0..1 | TBD | Yes / NONE | Dao động. [D-TRADE-05/18; CFG-07] |
| PostServicePatience | — | decimal | s | Yes | — | >0 | TBD | Yes / NONE | Đồng hồ riêng. [D-TRADE-05/18; CFG-07] |
| WarningThreshold | — | decimal | ratio | Yes | — | 0..1 | TBD | Yes / NONE | Cảnh báo. [D-TRADE-05/18; CFG-07] |
| CriticalThreshold | — | decimal | ratio | Yes | — | 0..warning | TBD | Yes / NONE | Nguy cấp. [D-TRADE-05/18; CFG-07] |
| WarningVFXID | — | asset | — | No | null | valid | TBD | Yes / NONE | Hình. [D-TRADE-05/18; CFG-07] |
| WarningSFXID | — | asset | — | No | null | valid | TBD | Yes / NONE | Âm. [D-TRADE-05/18; CFG-07] |
| PatienceModifierByShip | — | decimal | ratio | Yes | 1 | >0 | PROTOTYPE | Yes / NONE | Theo tàu. [D-TRADE-05/18; CFG-07] |
| PatienceModifierByProgression | — | decimal | ratio | Yes | 1 | >0 | PROTOTYPE | Yes / NONE | Theo tiến trình. [D-TRADE-05/18; CFG-07] |
| PreServicePausesOrderTimer | — | bool | — | Yes | false | false | LOCKED | No / NONE | Không dừng trước giao. [D-TRADE-05/18; CFG-07] |
| PostServiceOwnTimer | — | bool | — | Yes | true | true | LOCKED | No / NONE | Sau giao timer riêng. [D-TRADE-05/18; CFG-07] |


#### PortLayout

U-shaped shared capacity. **PK:** `PortLayoutID` · **Nguồn:** D-TRADE-02/22/23; R05; CFG-07 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PortLayoutID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-TRADE-02/22/23; R05; CFG-07] |
| StationLayoutID | FK | ref:StationLayout | — | Yes | — | existing | SCHEMA | Yes / NONE | Station. [D-TRADE-02/22/23; R05; CFG-07] |
| DockCount | — | int | dock | Yes | 3 | >=1; MVP=3 | REFERENCE | Yes / NONE | Số cửa. [D-TRADE-02/22/23; R05; CFG-07] |
| DockPositionIDs | — | strings | — | Yes | [] | count = DockCount | SCHEMA | Yes / NONE | Anchor. [D-TRADE-02/22/23; R05; CFG-07] |
| FabricatorCount | — | int | machine | Yes | 1 | =1 | LOCKED | No / NONE | Một máy. [D-TRADE-02/22/23; R05; CFG-07] |
| FabricatorID | FK | ref:Fabricator | — | Yes | — | existing | SCHEMA | Yes / NONE | Máy. [D-TRADE-02/22/23; R05; CFG-07] |
| OutputPickupPointIDs | FK | refs:InteractionPoint | — | Yes | [] | reachable | SCHEMA | Yes / NONE | Pickup. [D-TRADE-02/22/23; R05; CFG-07] |
| WasteStationPointID | FK | ref:InteractionPoint | — | Yes | — | reachable | SCHEMA | Yes / NONE | Waste. [D-TRADE-02/22/23; R05; CFG-07] |
| CoolingStationPointID | FK | ref:InteractionPoint | — | Yes | — | reachable | SCHEMA | Yes / NONE | Cooling. [D-TRADE-02/22/23; R05; CFG-07] |
| ServiceInteractionPointIDs | FK | refs:InteractionPoint | — | Yes | [] | per dock | SCHEMA | Yes / NONE | Service/reset. [D-TRADE-02/22/23; R05; CFG-07] |
| WalkableAreaID | — | asset | — | Yes | — | valid | TBD | Yes / NONE | Vùng đi. [D-TRADE-02/22/23; R05; CFG-07] |
| CameraProfileID | — | string | — | Yes | — | profile | TBD | Yes / NONE | Camera. [D-TRADE-02/22/23; R05; CFG-07] |
| PlayerCollision | — | bool | — | Yes | false | false | LOCKED | No / NONE | Đi xuyên nhau. [D-TRADE-02/22/23; R05; CFG-07] |


#### PortRank

Current demand, Highest permanent unlock. **PK:** `PortRankID` · **Nguồn:** D-TRADE-31/32; CFG-07 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PortRankID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-TRADE-31/32; CFG-07] |
| RankIndex | — | int | rank | Yes | — | >=1 unique | SCHEMA | Yes / NONE | Cấp. [D-TRADE-31/32; CFG-07] |
| RequiredRP | — | int | RP | Yes | — | >=0 increasing | TBD | Yes / NONE | Ngưỡng. [D-TRADE-31/32; CFG-07] |
| DemandProfileIDs | FK | refs:DemandProfile | — | Yes | [] | per chapter | SCHEMA | Yes / NONE | Nhu cầu. [D-TRADE-31/32; CFG-07] |
| MerchantPoolIDs | FK | refs:Merchant | — | Yes | [] | eligible | SCHEMA | Yes / NONE | Tàu. [D-TRADE-31/32; CFG-07] |
| ServiceFrequencyProfileID | FK | ref:ServiceProfile | — | No | null | existing | SCHEMA | Yes / NONE | Tần suất. [D-TRADE-31/32; CFG-07] |
| PermanentUnlockIDs | FK | refs:EffectDefinition | — | Yes | [] | monotonic | SCHEMA | Yes / NONE | Mở vĩnh viễn. [D-TRADE-31/32; CFG-07] |
| CrewSlotCount | — | int | slot | Yes | 0 | >=0; post MVP | TBD | Yes / NONE | Crew tương lai. [D-TRADE-31/32; CFG-07] |


#### Recharging

Activity 05 — charge hold/release target. **PK:** `RechargingID` · **Nguồn:** D-TRADE-16; CFG-07 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| RechargingID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-TRADE-16; CFG-07] |
| ChargeInitialProgress | — | decimal | ratio | Yes | 0 | 0..1 | PROTOTYPE | Yes / NONE | Ban đầu. [D-TRADE-16; CFG-07] |
| ChargeFillSpeed | — | decimal | ratio/s | Yes | 0.4 | >0 | PROTOTYPE | Yes / NONE | Tốc độ nạp. [D-TRADE-16; CFG-07] |
| ChargeTargetCenter | — | decimal | ratio | Yes | 0.75 | 0..1 | PROTOTYPE | Yes / NONE | Tâm vùng. [D-TRADE-16; CFG-07] |
| ChargeTargetWidth | — | decimal | ratio | Yes | 0.18 | >0..1; bounds inside 0..1 | PROTOTYPE | Yes / NONE | Độ rộng. [D-TRADE-16; CFG-07] |
| TargetVariation | — | decimal | ratio | Yes | — | >=0 preserves bounds | TBD | Yes / NONE | Biến động. [D-TRADE-16; CFG-07] |
| RequiredSuccessfulCycles | — | int | cycle | Yes | 1 | >=1 | PROTOTYPE | Yes / NONE | Chu kỳ. [D-TRADE-16; CFG-07] |
| RetryAllowed | — | bool | — | Yes | true | bool | PROTOTYPE | Yes / NONE | Thử lại còn thời gian. [D-TRADE-16; CFG-07] |
| RetryDelay | — | decimal | s | Yes | 0.5 | >=0 | PROTOTYPE | Yes / NONE | Độ trễ. [D-TRADE-16; CFG-07] |
| WrongReleasePolicy | — | enum:RestartCycle | — | Yes | RestartCycle | enum | PROTOTYPE | Yes / NONE | Làm lại. [D-TRADE-16; CFG-07] |
| InputHoldMode | — | enum:HoldRelease | — | Yes | HoldRelease | enum | PROTOTYPE | Yes / NONE | Thao tác. [D-TRADE-16; CFG-07] |
| RewardProfileID | FK | ref:RewardProfile | — | Yes | — | existing | SCHEMA | Yes / NONE | Thưởng. [D-TRADE-16; CFG-07] |


#### Reputation

Dynamic RP, settle Rank at session end. **PK:** `ReputationID` · **Nguồn:** D-TRADE-31/32; R05; CFG-07 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ReputationID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-TRADE-31/32; R05; CFG-07] |
| OrderSuccessRP | — | int | RP | Yes | 2 | >=0 | REFERENCE | Yes / NONE | Giao thành công. [D-TRADE-31/32; R05; CFG-07] |
| FastDeliveryBonusRP | — | int | RP | Yes | 1 | >=0 | REFERENCE | Yes / NONE | Thưởng nhanh. [D-TRADE-31/32; R05; CFG-07] |
| ServiceSuccessRP | — | int | RP | Yes | 1 | >=0 | REFERENCE | Yes / NONE | Dịch vụ. [D-TRADE-31/32; R05; CFG-07] |
| OrderFailureRP | — | int | RP | Yes | -4 | <=0 | REFERENCE | Yes / NONE | Fail đơn đã nhận. [D-TRADE-31/32; R05; CFG-07] |
| ServiceFailureRP | — | int | RP | Yes | — | <=0 | TBD | Yes / NONE | Đã accept thất bại, proposal. [D-TRADE-31/32; R05; CFG-07] |
| DeclinedServiceRP | — | int | RP | Yes | 0 | =0 | LOCKED | No / NONE | Từ chối. [D-TRADE-31/32; R05; CFG-07] |
| SkippedSessionRP | — | int | RP | Yes | 0 | =0 | LOCKED | No / NONE | Bỏ phiên. [D-TRADE-31/32; R05; CFG-07] |
| UnacceptedCustomerRP | — | int | RP | Yes | 0 | =0 | LOCKED | No / NONE | Tàu chưa nhận. [D-TRADE-31/32; R05; CFG-07] |
| MinRP | — | int | RP | Yes | 0 | >=0 | PROTOTYPE | Yes / NONE | Floor. [D-TRADE-31/32; R05; CFG-07] |
| UpdateRankAtSettlement | — | bool | — | Yes | true | bool | PROTOTYPE | Yes / NONE | Không đổi demand mid-session. [D-TRADE-31/32; R05; CFG-07] |


#### RewardProfile

Tip và service reward, fixed product price riêng. **PK:** `RewardProfileID` · **Nguồn:** D-TRADE-30; CFG-07 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| RewardProfileID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-TRADE-30; CFG-07] |
| TipEligibilityConditionID | FK | ref:ConditionDefinition | — | No | null | runtime typed condition | TBD | Yes / NONE | Điều kiện tip. [D-TRADE-30; CFG-07] |
| TipCalculationMode | — | enum:FixedAmount,PriceRatio | — | Yes | FixedAmount | enum | PROTOTYPE | Yes / NONE | Cách tính. [D-TRADE-30; CFG-07] |
| TipSpeedCurveID | FK | ref:CurveDefinition | — | No | null | nonnegative | TBD | Yes / NONE | Tốc độ/remaining. [D-TRADE-30; CFG-07] |
| MaxTipPerOrder | — | int | Tally | Yes | — | >=0 | TBD | Yes / NONE | Cap. [D-TRADE-30; CFG-07] |
| ServiceBaseReward | — | int | Tally | Yes | — | >=0 | TBD | Yes / NONE | Thưởng dịch vụ. [D-TRADE-30; CFG-07] |
| ServiceQualityBonusCurveID | FK | ref:CurveDefinition | — | No | null | optional no mandatory new mechanic | TBD | Yes / NONE | Thưởng theo chất lượng. [D-TRADE-30; CFG-07] |
| CurrencyRoundingMode | — | enum:Floor,Round,Ceil | — | Yes | Round | enum | PROTOTYPE | Yes / NONE | Tally nguyên. [D-TRADE-30; CFG-07] |


#### ServiceDifficultyEntry

Per service profile mapping. **PK:** `ServiceDifficultyEntryID` · **Nguồn:** CFG-07 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ServiceDifficultyEntryID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-07] |
| ServiceProfileID | FK | ref:ServiceProfile | — | Yes | — | existing | SCHEMA | Yes / NONE | Profile. [CFG-07] |
| ServiceType | — | enum:Recharging,HullRepair,Diagnostics | — | Yes | — | eligible | SCHEMA | Yes / NONE | Loại. [CFG-07] |
| ActivityProfileID | — | string | — | Yes | — | resolve by ServiceType | SCHEMA | Yes / NONE | Ref typed. [CFG-07] |
| Weight | — | decimal | weight | Yes | 1 | >=0 | PROTOTYPE | Yes / NONE | Chance conditional; canonical override of map weights. [CFG-07] |


#### ServiceProfile

Sequential pre/post, service offered vs accepted. **PK:** `ServiceProfileID` · **Nguồn:** D-TRADE-17–19; CFG-07 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ServiceProfileID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-TRADE-17–19; CFG-07] |
| PreDeliveryRequestChance | — | decimal | ratio | Yes | — | 0..1 | TBD | Yes / NONE | Chance trước giao. [D-TRADE-17–19; CFG-07] |
| PostDeliveryRequestChance | — | decimal | ratio | Yes | — | 0..1 | TBD | Yes / NONE | Chance sau giao. [D-TRADE-17–19; CFG-07] |
| MaxPreDeliveryServices | — | int | service | Yes | 1 | >=0 | PROTOTYPE | Yes / NONE | Baseline. [D-TRADE-17–19; CFG-07] |
| MaxPostDeliveryServices | — | int | service | Yes | 1 | >=0 | PROTOTYPE | Yes / NONE | Baseline. [D-TRADE-17–19; CFG-07] |
| AllowedServiceTypes | — | enumlist:Recharging,HullRepair,Diagnostics | — | Yes | [] | unlocked only | SCHEMA | Yes / NONE | Loại. [D-TRADE-17–19; CFG-07] |
| ServiceSelectionWeights | — | map:decimal | weight | Yes | — | nonnegative | TBD | Yes / NONE | Trọng số. [D-TRADE-17–19; CFG-07] |
| ServiceDifficultyProfileID | — | string | — | Yes | — | typed profile per service | TBD | Yes / NONE | Độ khó. [D-TRADE-17–19; CFG-07] |
| AvailabilityConditionID | FK | ref:ConditionDefinition | — | No | null | existing | SCHEMA | Yes / NONE | Mở. [D-TRADE-17–19; CFG-07] |
| ServicePatienceProfileID | FK | ref:PatienceProfile | — | Yes | — | existing | SCHEMA | Yes / NONE | Kiên nhẫn. [D-TRADE-17–19; CFG-07] |
| Sequential | — | bool | — | Yes | true | true | LOCKED | No / NONE | Không dồn. [D-TRADE-17–19; CFG-07] |
| ManualDeclinePenalty | — | int | RP | Yes | 0 | =0 | LOCKED | No / NONE | Từ chối không phạt. [D-TRADE-17–19; CFG-07] |


#### Ship

Loại tàu và interaction anchor. **PK:** `ShipID` · **Nguồn:** D-TRADE-08/13/17; CFG-07 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ShipID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-TRADE-08/13/17; CFG-07] |
| ShipPrefabID | — | asset | — | Yes | — | valid | TBD | Yes / NONE | Model. [D-TRADE-08/13/17; CFG-07] |
| MerchantID | FK | ref:Merchant | — | Yes | — | existing | SCHEMA | Yes / NONE | Thương nhân. [D-TRADE-08/13/17; CFG-07] |
| ShipCategory | — | string | — | Yes | — | category | SCHEMA | Yes / NONE | Loại. [D-TRADE-08/13/17; CFG-07] |
| UnlockConditionID | FK | ref:ConditionDefinition | — | No | null | existing | SCHEMA | Yes / NONE | Mở. [D-TRADE-08/13/17; CFG-07] |
| ArrivalWeight | — | decimal | weight | Yes | 1 | >=0 | PROTOTYPE | Yes / Chapter | Chọn ship, không ảnh hưởng chọn hàng. [D-TRADE-08/13/17; CFG-07] |
| CompatibleDockTags | — | strings | — | Yes | [] | compatible dock exists | SCHEMA | Yes / NONE | Neo. [D-TRADE-08/13/17; CFG-07] |
| DockingDuration | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Cập. [D-TRADE-08/13/17; CFG-07] |
| UndockingDuration | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Rời. [D-TRADE-08/13/17; CFG-07] |
| OrderPatienceProfileID | FK | ref:PatienceProfile | — | Yes | — | existing | SCHEMA | Yes / NONE | Kiên nhẫn. [D-TRADE-08/13/17; CFG-07] |
| ServiceRequestProfileID | FK | ref:ServiceProfile | — | Yes | — | existing | SCHEMA | Yes / NONE | Service. [D-TRADE-08/13/17; CFG-07] |
| DockResetChance | — | decimal | ratio | No | null | 0..1 | TBD | Yes / NONE | Override reset. [D-TRADE-08/13/17; CFG-07] |
| DamagePointIDs | — | strings | — | Yes | [] | anchors exist | TBD | Yes / NONE | Hull spots. [D-TRADE-08/13/17; CFG-07] |
| DiagnosticModuleIDs | — | strings | — | Yes | [] | modules exist | TBD | Yes / NONE | Diagnostics. [D-TRADE-08/13/17; CFG-07] |
| VisualProfileID | — | string | — | No | null | profile | TBD | Yes / NONE | Visual. [D-TRADE-08/13/17; CFG-07] |
| OrderQuantity | — | int | unit | Yes | 1 | =1 | LOCKED | No / NONE | Một đơn chính một unit. [D-TRADE-08/13/17; CFG-07] |


#### TradeCoopProfile

Scale demand/services, giữ công suất và giá. **PK:** `TradeCoopProfileID` · **Nguồn:** D-TRADE-23; D-ECO-03; CFG-07 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TradeCoopProfileID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-TRADE-23; D-ECO-03; CFG-07] |
| PlayerCount | — | int | người | Yes | — | >=1 | SCHEMA | Yes / NONE | Quy mô khi bắt đầu. [D-TRADE-23; D-ECO-03; CFG-07] |
| CustomerDemandMultiplier | — | decimal | ratio | Yes | 1 | >0 | PROTOTYPE | Yes / NONE | Tàu. [D-TRADE-23; D-ECO-03; CFG-07] |
| ServiceRequestMultiplier | — | decimal | ratio | Yes | 1 | >=0 | PROTOTYPE | Yes / NONE | Tần suất. [D-TRADE-23; D-ECO-03; CFG-07] |
| ArrivalCurveOverrideID | FK | ref:CurveDefinition | — | No | null | existing | TBD | Yes / NONE | Nhịp khác. [D-TRADE-23; D-ECO-03; CFG-07] |
| OrderPatienceMultiplier | — | decimal | ratio | Yes | 1 | >0 | PROTOTYPE | Yes / NONE | Kiên nhẫn nếu cần. [D-TRADE-23; D-ECO-03; CFG-07] |
| DockResetFrequencyMultiplier | — | decimal | ratio | Yes | 1 | >=0; clamp chance | PROTOTYPE | Yes / NONE | Reset. [D-TRADE-23; D-ECO-03; CFG-07] |
| FabricatorSpeedMultiplier | — | decimal | ratio | Yes | 1 | =1 | LOCKED | No / NONE | Không scale máy. [D-TRADE-23; D-ECO-03; CFG-07] |
| ProductPriceMultiplier | — | decimal | ratio | Yes | 1 | =1 | LOCKED | No / NONE | Không scale giá. [D-TRADE-23; D-ECO-03; CFG-07] |
| PlayerRoleLock | — | bool | — | Yes | false | false | LOCKED | No / NONE | Không class/role bắt buộc. [D-TRADE-23; D-ECO-03; CFG-07] |


#### TradeProduct

Canonical product production stats + fixed price, recipe refs. **PK:** `TradeProductID` · **Nguồn:** D-TRADE-01/02/07/30; CFG-05/07 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TradeProductID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-TRADE-01/02/07/30; CFG-05/07] |
| OutputItemID | FK | ref:ItemDefinition | — | Yes | — | category TradeProduct | SCHEMA | Yes / NONE | Thành phẩm. [D-TRADE-01/02/07/30; CFG-05/07] |
| RecipeID | FK | ref:RecipeDefinition | — | Yes | — | Trade one output unit | SCHEMA | Yes / NONE | Công thức. [D-TRADE-01/02/07/30; CFG-05/07] |
| UnlockConditionID | FK | ref:ConditionDefinition | — | No | null | existing | SCHEMA | Yes / NONE | Mở. [D-TRADE-01/02/07/30; CFG-05/07] |
| PriceProfileID | FK | ref:PriceProfile | — | Yes | — | Sell context fixed | SCHEMA | Yes / NONE | Giá. [D-TRADE-01/02/07/30; CFG-05/07] |
| ProductionDuration | — | decimal | s | Yes | — | >0 | TBD | Yes / NONE | Giây công ở tốc độ chuẩn. [D-TRADE-01/02/07/30; CFG-05/07] |
| HeatGenerated | — | decimal | heat/job | Yes | — | >=0 | TBD | Yes / NONE | Nhiệt kỳ vọng tại tốc độ chuẩn: rate=heat/duration. [D-TRADE-01/02/07/30; CFG-05/07] |
| WasteGenerated | — | decimal | waste/job | Yes | — | >=0 <=capacity | TBD | Yes / NONE | Chất thải mỗi mẻ. [D-TRADE-01/02/07/30; CFG-05/07] |
| HandlingProfileID | FK | ref:Delivery | — | Yes | — | existing | SCHEMA | Yes / NONE | Lấy/giao. [D-TRADE-01/02/07/30; CFG-05/07] |
| ProductPrefabID | — | asset | — | Yes | — | valid | TBD | Yes / NONE | Model. [D-TRADE-01/02/07/30; CFG-05/07] |


#### TradeSession

Session duration và arrival window; snapshot start. **PK:** `TradeSessionID` · **Nguồn:** D-TRADE-14/20/36; R05; CFG-07 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TradeSessionID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-TRADE-14/20/36; R05; CFG-07] |
| SessionDuration | — | decimal | s | Yes | 300 | >0 | REFERENCE | Yes / NONE | Thời gian hard closing. [D-TRADE-14/20/36; R05; CFG-07] |
| ArrivalWindowStart | — | decimal | s | Yes | 0 | >=0 | REFERENCE | Yes / NONE | Bắt đầu spawn. [D-TRADE-14/20/36; R05; CFG-07] |
| ArrivalWindowEnd | — | decimal | s | Yes | 225 | <=SessionDuration | REFERENCE | Yes / NONE | Kết thúc spawn. [D-TRADE-14/20/36; R05; CFG-07] |
| LateOrderAcceptanceCutoff | — | decimal | s | Yes | — | >=0; <=duration | TBD | Yes / NONE | Không nhận order quá sát cutoff. [D-TRADE-14/20/36; R05; CFG-07] |
| MenuProfileID | FK | ref:Menu | — | Yes | — | existing | SCHEMA | Yes / NONE | Menu. [D-TRADE-14/20/36; R05; CFG-07] |
| DemandProfileID | FK | ref:DemandProfile | — | Yes | — | existing | SCHEMA | Yes / NONE | Nhu cầu. [D-TRADE-14/20/36; R05; CFG-07] |
| TutorialProfileID | — | string | — | No | null | typed tutorial | TBD | Yes / NONE | Phiên hướng dẫn. [D-TRADE-14/20/36; R05; CFG-07] |
| ActivityUnlockIDs | FK | refs:ActivityUnlock | — | Yes | [] | IDs per 7 activities | SCHEMA | Yes / NONE | Danh sách mở hoạt động. [D-TRADE-14/20/36; R05; CFG-07] |
| PortLayoutID | FK | ref:PortLayout | — | Yes | — | existing | SCHEMA | Yes / NONE | Layout. [D-TRADE-14/20/36; R05; CFG-07] |
| HardClosing | — | bool | — | Yes | true | true | LOCKED | No / NONE | Không giao/new job sau hết giờ. [D-TRADE-14/20/36; R05; CFG-07] |


#### Waste

Activity 02 — disposal; reserve capacity at start. **PK:** `WasteID` · **Nguồn:** D-TRADE-16; CFG-07 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| WasteID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-TRADE-16; CFG-07] |
| WasteCapacity | — | decimal | point | Yes | 100 | >0 | PROTOTYPE | Yes / NONE | Dung tích. [D-TRADE-16; CFG-07] |
| InitialWaste | — | decimal | point | Yes | 0 | 0..capacity | PROTOTYPE | Yes / NONE | Ban đầu. [D-TRADE-16; CFG-07] |
| WarningThreshold | — | decimal | ratio | Yes | 0.7 | 0..1 | PROTOTYPE | Yes / NONE | Cảnh báo. [D-TRADE-16; CFG-07] |
| CriticalThreshold | — | decimal | ratio | Yes | 0.9 | >=warning<=1 | PROTOTYPE | Yes / NONE | Nguy cấp. [D-TRADE-16; CFG-07] |
| DefaultWastePerProduct | — | decimal | point | Yes | 10 | 0..capacity | PROTOTYPE | Yes / NONE | Fallback nếu product không có override; publish phải resolve. [D-TRADE-16; CFG-07] |
| DisposalDuration | — | decimal | s | Yes | 2.5 | >0 | PROTOTYPE | Yes / NONE | Giữ nén. [D-TRADE-16; CFG-07] |
| WasteRemovedPerCycle | — | decimal | point | Yes | 100 | >0 | PROTOTYPE | Yes / NONE | Lượng bỏ. [D-TRADE-16; CFG-07] |
| InteractionRadius | — | decimal | u | Yes | — | >0 | TBD | Yes / NONE | Tầm. [D-TRADE-16; CFG-07] |
| InterruptPolicy | — | enum:ResetIncomplete,KeepProgress | — | Yes | ResetIncomplete | enum | PROTOTYPE | Yes / NONE | Ngắt. [D-TRADE-16; CFG-07] |
| ConcurrentDisposalLimit | — | int | người | Yes | 1 | >=1 | PROTOTYPE | Yes / NONE | Đồng thời. [D-TRADE-16; CFG-07] |
| DisposalTallyReward | — | int | Tally | Yes | 0 | =0 | LOCKED | No / NONE | Không thưởng. [D-TRADE-16; CFG-07] |


### CFG-08 — Economy, Progression & Validation


#### ChapterBudget

Derived cost composition, not gameplay gate. **PK:** `ChapterBudgetID` · **Nguồn:** CFG-08 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ChapterBudgetID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-08] |
| ChapterID | FK | ref:ChapterDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Chapter. [CFG-08] |
| CostReferenceIDs | — | strings | — | Yes | [] | resolve Recipe/Upgrade/Repair/Shop/Engine | SCHEMA | Yes / NONE | Chi phí. [CFG-08] |
| Category | — | enum:MandatoryMaterial,MandatoryTally,OptionalInvestment,StoryTime | — | Yes | — | enum | SCHEMA | Yes / NONE | Nhóm. [CFG-08] |
| MandatoryConditionID | FK | ref:ConditionDefinition | — | No | null | existing | SCHEMA | Yes / NONE | Bắt buộc. [CFG-08] |
| TargetAffordability | — | decimal | ratio | Yes | — | 0..1 or diagnostic | TBD | Yes / NONE | Mức dễ mua. [CFG-08] |
| ExpectedPurchaseRate | — | decimal | ratio | Yes | — | 0..1 | TBD | Yes / NONE | Optional adoption. [CFG-08] |
| TargetPaybackTime | — | decimal | min | Yes | — | >=0 | TBD | Yes / NONE | Hoàn vốn. [CFG-08] |
| CostGrowthWarningThreshold | — | decimal | ratio | Yes | — | >=0 | TBD | Yes / NONE | Cảnh báo. [CFG-08] |
| DerivedRawDemand | — | map:int | unit | Yes | — | computed by resolver | DERIVED | No / NONE | Tổng theo ItemID. [CFG-08] |
| DerivedTallyDemand | — | int | Tally | Yes | — | computed price refs | DERIVED | No / NONE | Tổng Tally. [CFG-08] |


#### ChapterDefinition

5 chapter; time ranges are balance targets, never gates. **PK:** `ChapterDefinitionID` · **Nguồn:** D-EXP-66; D-ECO-02/04; CFG-08 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ChapterDefinitionID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-66; D-ECO-02/04; CFG-08] |
| ChapterIndex | — | int | — | Yes | — | 1..5 unique | SCHEMA | Yes / NONE | Thứ tự. [D-EXP-66; D-ECO-02/04; CFG-08] |
| NameKey | — | string | — | Yes | — | localized | SCHEMA | Yes / NONE | Tên. [D-EXP-66; D-ECO-02/04; CFG-08] |
| TargetPlaytimeMin | — | decimal | min | Yes | — | >0 | TBD | Yes / NONE | Mục tiêu. [D-EXP-66; D-ECO-02/04; CFG-08] |
| TargetPlaytimeMax | — | decimal | min | Yes | — | >=min | TBD | Yes / NONE | Mục tiêu. [D-EXP-66; D-ECO-02/04; CFG-08] |
| TargetExpeditionDurationMin | — | decimal | s | Yes | — | >0 | TBD | Yes / NONE | Chuyến. [D-EXP-66; D-ECO-02/04; CFG-08] |
| TargetExpeditionDurationMax | — | decimal | s | Yes | — | >=min | TBD | Yes / NONE | Chuyến. [D-EXP-66; D-ECO-02/04; CFG-08] |
| ZoneUnlockIDs | FK | refs:ZoneDefinition | — | Yes | [] | existing | SCHEMA | Yes / NONE | Zone. [D-EXP-66; D-ECO-02/04; CFG-08] |
| BranchMapIDs | FK | refs:MapLayout | — | Yes | [] | existing | SCHEMA | Yes / NONE | Map nhánh. [D-EXP-66; D-ECO-02/04; CFG-08] |
| MandatoryMilestoneIDs | FK | refs:Milestone | — | Yes | [] | nonempty | SCHEMA | Yes / NONE | Bắt buộc. [D-EXP-66; D-ECO-02/04; CFG-08] |
| OptionalContentIDs | — | strings | — | Yes | [] | valid | SCHEMA | Yes / NONE | Optional. [D-EXP-66; D-ECO-02/04; CFG-08] |
| EngineStageID | FK | ref:EngineStage | — | Yes | — | existing | SCHEMA | Yes / NONE | Giai đoạn. [D-EXP-66; D-ECO-02/04; CFG-08] |
| EconomyTargetProfileID | FK | ref:EconomyTarget | — | Yes | — | existing | SCHEMA | Yes / NONE | Target. [D-EXP-66; D-ECO-02/04; CFG-08] |
| DifficultyProfileID | — | string | — | No | null | typed | TBD | Yes / NONE | Profile. [D-EXP-66; D-ECO-02/04; CFG-08] |
| CoopEconomyProfileID | FK | ref:CoopEconomyTarget | — | Yes | — | existing | SCHEMA | Yes / NONE | Target coop. [D-EXP-66; D-ECO-02/04; CFG-08] |


#### CoopEconomyTarget

Diagnostic targets, do not scale price or shared costs. **PK:** `CoopEconomyTargetID` · **Nguồn:** D-ECO-03; CFG-08 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CoopEconomyTargetID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-ECO-03; CFG-08] |
| PlayerCount | — | int | người | Yes | — | >=1 | SCHEMA | Yes / NONE | Số người. [D-ECO-03; CFG-08] |
| TargetCompletionTimeRatioMin | — | decimal | ratio | Yes | 0.8 | >0 | PROTOTYPE | Yes / NONE | 2P đề xuất. [D-ECO-03; CFG-08] |
| TargetCompletionTimeRatioMax | — | decimal | ratio | Yes | 0.95 | >=min | PROTOTYPE | Yes / NONE | 2P đề xuất. [D-ECO-03; CFG-08] |
| PersonalUpgradeAdoptionRate | — | decimal | ratio | Yes | — | 0..1 | TBD | Yes / NONE | Tỷ lệ nâng cấp cá nhân. [D-ECO-03; CFG-08] |
| ExpectedSharedResourceYield | — | decimal | unit/trip | Yes | — | >=0 | TBD | Yes / NONE | Target. [D-ECO-03; CFG-08] |
| ExpectedTradeRevenue | — | decimal | Tally/session | Yes | — | >=0 | TBD | Yes / NONE | Target. [D-ECO-03; CFG-08] |
| ExpectedCoordinationEfficiency | — | decimal | ratio | Yes | — | >=0 | TBD | Yes / NONE | Target. [D-ECO-03; CFG-08] |


#### Currency

Single Tally; wallet shared, never negative MVP. **PK:** `CurrencyID` · **Nguồn:** D-ECO-01/03; CFG-08 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CurrencyID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-ECO-01/03; CFG-08] |
| Precision | — | int | digits | Yes | 0 | =0 | LOCKED | No / NONE | Số nguyên. [D-ECO-01/03; CFG-08] |
| InitialBalance | — | int | Tally | Yes | — | >=0 | TBD | Yes / NONE | Số đầu. [D-ECO-01/03; CFG-08] |
| MinimumBalance | — | int | Tally | Yes | 0 | =0 | LOCKED | No / NONE | Không âm MVP. [D-ECO-01/03; CFG-08] |
| SharedCurrency | — | bool | — | Yes | true | true | LOCKED | No / NONE | Chung. [D-ECO-01/03; CFG-08] |
| LostOnExpeditionFailure | — | bool | — | Yes | false | false | LOCKED | No / NONE | Không mất. [D-ECO-01/03; CFG-08] |
| DynamicMarketPrice | — | bool | — | Yes | false | false | LOCKED | No / NONE | Giá cố định. [D-ECO-01/03; CFG-08] |
| CoopPriceMultiplier | — | decimal | ratio | Yes | 1 | =1 | LOCKED | No / NONE | Không scale. [D-ECO-01/03; CFG-08] |


#### EconomyTarget

KPI targets, not runtime gates. **PK:** `EconomyTargetID` · **Nguồn:** D-EXP-66/67/68; D-ECO-04; R05; CFG-08 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| EconomyTargetID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-EXP-66/67/68; D-ECO-04; R05; CFG-08] |
| FullGameSoloTimeMin | — | decimal | min | Yes | 720 | >0 | LOCKED | No / NONE | Mục tiêu toàn game. [D-EXP-66/67/68; D-ECO-04; R05; CFG-08] |
| FullGameSoloTimeMax | — | decimal | min | Yes | 900 | >=min | LOCKED | No / NONE | Mục tiêu toàn game. [D-EXP-66/67/68; D-ECO-04; R05; CFG-08] |
| CautiousFailureRateMax | — | decimal | ratio | Yes | 0.05 | 0..1 | LOCKED | No / NONE | Target <5%. [D-EXP-66/67/68; D-ECO-04; R05; CFG-08] |
| GreedyFailureRateMin | — | decimal | ratio | Yes | 0.15 | 0..1 | LOCKED | No / NONE | Target. [D-EXP-66/67/68; D-ECO-04; R05; CFG-08] |
| GreedyFailureRateMax | — | decimal | ratio | Yes | 0.4 | >=min<=1 | LOCKED | No / NONE | Target. [D-EXP-66/67/68; D-ECO-04; R05; CFG-08] |
| ExpeditionTimeShare | — | decimal | ratio | Yes | 0.6 | 0..1 | REFERENCE | Yes / NONE | Định hướng, không quota. [D-EXP-66/67/68; D-ECO-04; R05; CFG-08] |
| OrderCompletionMin | — | decimal | ratio | Yes | 0.85 | 0..1 | REFERENCE | Yes / NONE | Test. [D-EXP-66/67/68; D-ECO-04; R05; CFG-08] |
| PlayerIdleTimeMax | — | decimal | ratio | Yes | 0.2 | 0..1 | REFERENCE | Yes / NONE | Test. [D-EXP-66/67/68; D-ECO-04; R05; CFG-08] |
| FabricatorUtilizationMin | — | decimal | ratio | Yes | 0.65 | 0..1 | REFERENCE | Yes / NONE | Test. [D-EXP-66/67/68; D-ECO-04; R05; CFG-08] |
| FabricatorUtilizationMax | — | decimal | ratio | Yes | 0.9 | >=min<=1 | REFERENCE | Yes / NONE | Test. [D-EXP-66/67/68; D-ECO-04; R05; CFG-08] |
| TradeWasteRateMax | — | decimal | ratio | Yes | 0.15 | 0..1 | REFERENCE | Yes / NONE | Test. [D-EXP-66/67/68; D-ECO-04; R05; CFG-08] |
| OptionalServiceCompletionMin | — | decimal | ratio | Yes | 0.5 | 0..1 | REFERENCE | Yes / NONE | Test. [D-EXP-66/67/68; D-ECO-04; R05; CFG-08] |
| OptionalServiceCompletionMax | — | decimal | ratio | Yes | 0.85 | >=min<=1 | REFERENCE | Yes / NONE | Test. [D-EXP-66/67/68; D-ECO-04; R05; CFG-08] |
| RevenueProductShare | — | decimal | ratio | Yes | 0.65 | 0..1; targets sum=1 | REFERENCE | Yes / NONE | Giả thuyết. [D-EXP-66/67/68; D-ECO-04; R05; CFG-08] |
| RevenueTipShare | — | decimal | ratio | Yes | 0.15 | 0..1 | REFERENCE | Yes / NONE | Giả thuyết. [D-EXP-66/67/68; D-ECO-04; R05; CFG-08] |
| RevenueServiceShare | — | decimal | ratio | Yes | 0.2 | 0..1 | REFERENCE | Yes / NONE | Giả thuyết. [D-EXP-66/67/68; D-ECO-04; R05; CFG-08] |


#### Milestone

Story linear prerequisites; meaningful objectives, no min days. **PK:** `MilestoneID` · **Nguồn:** D-ECO-02; CFG-08 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| MilestoneID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-ECO-02; CFG-08] |
| ChapterID | FK | ref:ChapterDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Chapter. [D-ECO-02; CFG-08] |
| PreviousMilestoneID | FK | ref:Milestone | — | No | null | acyclic | SCHEMA | Yes / NONE | Mốc trước. [D-ECO-02; CFG-08] |
| ActivationConditionID | FK | ref:ConditionDefinition | — | No | null | existing | SCHEMA | Yes / NONE | Bắt đầu. [D-ECO-02; CFG-08] |
| CompletionConditionID | FK | ref:ConditionDefinition | — | Yes | — | reachable | SCHEMA | Yes / NONE | Hoàn thành. [D-ECO-02; CFG-08] |
| ObjectiveIDs | FK | refs:Objective | — | Yes | [] | existing | SCHEMA | Yes / NONE | Mục tiêu. [D-ECO-02; CFG-08] |
| IsMandatory | — | bool | — | Yes | true | bool | SCHEMA | Yes / NONE | Bắt buộc. [D-ECO-02; CFG-08] |
| UnlockEffectIDs | FK | refs:EffectDefinition | — | Yes | [] | idempotent | SCHEMA | Yes / NONE | Mở. [D-ECO-02; CFG-08] |
| DialogueSequenceID | — | string | — | No | null | asset/profile | TBD | Yes / NONE | Hội thoại. [D-ECO-02; CFG-08] |
| CutsceneID | — | asset | — | No | null | valid | TBD | Yes / NONE | Scene. [D-ECO-02; CFG-08] |
| JournalEntryID | — | string | — | Yes | — | localized | SCHEMA | Yes / NONE | Sổ tay. [D-ECO-02; CFG-08] |
| CompletionScope | — | enum:Shared,Personal | — | Yes | Shared | story shared | SCHEMA | Yes / NONE | Scope. [D-ECO-02; CFG-08] |
| Repeatable | — | bool | — | Yes | false | false for main story | LOCKED | No / NONE | Một lần. [D-ECO-02; CFG-08] |


#### Objective

Objective typed; journal progression. **PK:** `ObjectiveID` · **Nguồn:** CFG-08 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ObjectiveID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-08] |
| MilestoneID | FK | ref:Milestone | — | Yes | — | existing | SCHEMA | Yes / NONE | Mốc. [CFG-08] |
| ConditionID | FK | ref:ConditionDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Predicate. [CFG-08] |
| DescriptionKey | — | string | — | Yes | — | localized | SCHEMA | Yes / NONE | UI. [CFG-08] |
| Required | — | bool | — | Yes | true | bool | SCHEMA | Yes / NONE | Bắt buộc. [CFG-08] |
| DisplayOrder | — | int | — | Yes | 0 | integer | PROTOTYPE | Yes / NONE | Thứ tự. [CFG-08] |


#### PlayerBehavior

Simulation only; no adaptive difficulty runtime. **PK:** `PlayerBehaviorID` · **Nguồn:** CFG-07/08 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PlayerBehaviorID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-07/08] |
| SkillProfile | — | enum:Beginner,Average,Expert | — | Yes | — | enum | SCHEMA | Yes / NONE | Kỹ năng. [CFG-07/08] |
| StrategyProfile | — | enum:Cautious,Balanced,Greedy | — | Yes | — | enum | SCHEMA | Yes / NONE | Chiến lược. [CFG-07/08] |
| NavigationEfficiency | — | decimal | ratio | Yes | — | >0 | TBD | Yes / NONE | Đi đường. [CFG-07/08] |
| ReactionTimeDistribution | — | string | — | Yes | — | typed distribution | TBD | Yes / NONE | Độ trễ. [CFG-07/08] |
| CombatHitRate | — | decimal | ratio | Yes | — | 0..1 | TBD | Yes / NONE | Bắn trúng. [CFG-07/08] |
| DodgeSuccessRate | — | decimal | ratio | Yes | — | 0..1 | TBD | Yes / NONE | Né. [CFG-07/08] |
| CaptureTrackingAccuracy | — | decimal | ratio | Yes | — | 0..1 | TBD | Yes / NONE | Tracking. [CFG-07/08] |
| LootPriorityPolicy | — | string | — | Yes | — | registered sim policy | TBD | Yes / NONE | Loot. [CFG-07/08] |
| CargoFillTarget | — | decimal | ratio | Yes | — | 0..1 | TBD | Yes / NONE | Mức đầy. [CFG-07/08] |
| ReturnOxygenThreshold | — | decimal | Oxy | Yes | — | >=0 | TBD | Yes / NONE | Ngưỡng về (simulation, not UI marker). [CFG-07/08] |
| RiskTolerance | — | decimal | ratio | Yes | — | 0..1 | TBD | Yes / NONE | Rủi ro. [CFG-07/08] |
| NightExpeditionFrequency | — | decimal | ratio | Yes | — | 0..1 | TBD | Yes / NONE | Night. [CFG-07/08] |
| TradeMenuPolicy | — | string | — | Yes | — | registered sim policy | TBD | Yes / NONE | Menu. [CFG-07/08] |
| TradeTaskEfficiency | — | decimal | ratio | Yes | — | >0 | TBD | Yes / NONE | Task. [CFG-07/08] |
| TaskSwitchDelay | — | decimal | s | Yes | — | >=0 | TBD | Yes / NONE | Đổi việc. [CFG-07/08] |
| DeliveryPriorityPolicy | — | string | — | Yes | — | registered sim policy | TBD | Yes / NONE | Giao. [CFG-07/08] |
| CoolingPriorityThreshold | — | decimal | ratio | Yes | — | 0..1 | TBD | Yes / NONE | Heat. [CFG-07/08] |
| WastePriorityThreshold | — | decimal | ratio | Yes | — | 0..1 | TBD | Yes / NONE | Waste. [CFG-07/08] |
| ServiceAcceptanceRate | — | decimal | ratio | Yes | — | 0..1 | TBD | Yes / NONE | Nhận. [CFG-07/08] |
| ServiceSuccessRate | — | decimal | ratio | Yes | — | 0..1 | TBD | Yes / NONE | Thành công. [CFG-07/08] |
| UpgradePriorityPolicy | — | string | — | Yes | — | registered sim policy | TBD | Yes / NONE | Đầu tư. [CFG-07/08] |
| CoopCoordinationEfficiency | — | decimal | ratio | Yes | — | >=0 | TBD | Yes / NONE | Coop. [CFG-07/08] |


#### PriceProfile

Canonical fixed price (buy/sell/cost), referenced everywhere. **PK:** `PriceProfileID` · **Nguồn:** D-TRADE-30; D-ST-07; D-ECO-03; CFG-08 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PriceProfileID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [D-TRADE-30; D-ST-07; D-ECO-03; CFG-08] |
| Context | — | enum:ShopBuy,TradeSell,RecipeCost,Recruit,Training | — | Yes | — | enum | SCHEMA | Yes / NONE | Loại giao dịch. [D-TRADE-30; D-ST-07; D-ECO-03; CFG-08] |
| PriceAmount | — | int | Tally | Yes | — | >=0 | TBD | Yes / NONE | Giá. [D-TRADE-30; D-ST-07; D-ECO-03; CFG-08] |
| PurchaseQuantity | — | int | unit | Yes | 1 | >=1 | PROTOTYPE | Yes / NONE | Số lượng đơn giá. [D-TRADE-30; D-ST-07; D-ECO-03; CFG-08] |
| CurrencyID | FK | ref:Currency | — | Yes | — | Tally only | SCHEMA | Yes / NONE | Tiền. [D-TRADE-30; D-ST-07; D-ECO-03; CFG-08] |


#### ResourceBalance

Supply demand by item and chapter; never synthetic currency. **PK:** `ResourceBalanceID` · **Nguồn:** CFG-05/08 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ResourceBalanceID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-05/08] |
| ItemID | FK | ref:ItemDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Nguồn. [CFG-05/08] |
| ChapterID | FK | ref:ChapterDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Chapter. [CFG-05/08] |
| TargetSupplyPerTrip | — | decimal | unit/trip | Yes | — | >=0 | TBD | Yes / NONE | Sản lượng. [CFG-05/08] |
| TargetSupplyPerHour | — | decimal | unit/h | Yes | — | >=0 | TBD | Yes / NONE | Theo thời gian. [CFG-05/08] |
| MandatoryDemand | — | decimal | unit | Yes | — | computed, no double count | DERIVED | No / NONE | Bắt buộc. [CFG-05/08] |
| OptionalDemand | — | decimal | unit | Yes | — | computed | DERIVED | No / NONE | Tùy chọn. [CFG-05/08] |
| TradeDemand | — | decimal | unit | Yes | — | computed | DERIVED | No / NONE | Trade. [CFG-05/08] |
| TargetScarcityRatio | — | decimal | ratio | Yes | — | >=0 | TBD | Yes / NONE | Khan hiếm. [CFG-05/08] |
| MinimumAccessibleSourceCount | — | int | source | Yes | — | >=0 | TBD | Yes / NONE | Đa dạng. [CFG-05/08] |
| ExpectedWasteRatio | — | decimal | ratio | Yes | — | 0..1 | TBD | Yes / NONE | Thất thoát. [CFG-05/08] |
| ResourceRole | — | enum:Core,Gate,Optional,Trade | — | Yes | — | enum | SCHEMA | Yes / NONE | Vai trò. [CFG-05/08] |
| BalancePriority | — | enum:Low,Normal,High | — | Yes | Normal | enum | PROTOTYPE | Yes / NONE | Ưu tiên. [CFG-05/08] |


#### SimulationScenario

Batch seeds/version/profile, no actual simulated result provided. **PK:** `SimulationScenarioID` · **Nguồn:** CFG-08 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SimulationScenarioID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-08] |
| ConfigVersionID | FK | ref:ConfigManifest | — | Yes | — | existing | SCHEMA | Yes / NONE | Snapshot. [CFG-08] |
| SeedList | — | ints | — | Yes | [] | nonempty and reproducible | SCHEMA | Yes / NONE | Seeds. [CFG-08] |
| IterationCount | — | int | lượt | Yes | 200 | >=1; 1000 deep test | PROTOTYPE | Yes / NONE | Số lượt. [CFG-08] |
| PlayerProfileID | FK | ref:PlayerBehavior | — | Yes | — | existing | SCHEMA | Yes / NONE | Bot. [CFG-08] |
| PlayerCount | — | int | người | Yes | 1 | >=1 | PROTOTYPE | Yes / NONE | Số người. [CFG-08] |
| StartChapterID | FK | ref:ChapterDefinition | — | Yes | — | existing | SCHEMA | Yes / NONE | Chapter. [CFG-08] |
| InitialInventory | — | map:int | unit | Yes | — | valid ItemIDs, nonnegative | TBD | Yes / NONE | Kho test. [CFG-08] |
| InitialTally | — | int | Tally | Yes | 0 | >=0 | PROTOTYPE | Yes / NONE | Ví test, không initial game. [CFG-08] |
| TargetMilestoneID | FK | ref:Milestone | — | Yes | — | existing | SCHEMA | Yes / NONE | Mục tiêu. [CFG-08] |
| SimulationMaxTime | — | decimal | min | Yes | — | >0; tech cap only | TBD | Yes / NONE | Cap chạy. [CFG-08] |
| MetricIDs | — | strings | — | Yes | [] | registered metrics | SCHEMA | Yes / NONE | Output. [CFG-08] |
| CompareVersionID | FK | ref:ConfigManifest | — | No | null | existing | SCHEMA | Yes / NONE | So sánh. [CFG-08] |


#### ValidationRule

Typed validators; error/critical block publish. **PK:** `ValidationRuleID` · **Nguồn:** CFG-08 · **Scope:** SYSTEM_FOUNDATION.

| Field | Key | Type | Unit | Req | Default | Allowed | Status | Edit / Scope | Ý nghĩa & nguồn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ValidationRuleID | PK | id | — | Yes | — | ID duy nhất, immutable; ^[A-Za-z][A-Za-z0-9_:-]*$ | SCHEMA | Yes / NONE | Định danh ổn định của hàng. Không tái sử dụng ID đã xóa. [CFG-08] |
| HandlerKey | — | string | — | Yes | — | unique handler key | SCHEMA | Yes / NONE | Unique handler key; không trùng PK. [CFG-08] |
| Severity | — | enum:Info,Warning,Error,Critical | — | Yes | — | enum | SCHEMA | Yes / NONE | Mức. [CFG-08] |
| PredicateHandler | — | string | — | Yes | — | registered handler | SCHEMA | Yes / NONE | Code validator không arbitrary script. [CFG-08] |
| Threshold | — | decimal | — | No | null | unit specified by rule | TBD | Yes / NONE | Ngưỡng warning. [CFG-08] |
| Enabled | — | bool | — | Yes | true | cannot disable locked invariant | SCHEMA | Yes / NONE | Bật. [CFG-08] |
| Blocking | — | bool | — | Yes | true | true for Error/Critical | SCHEMA | Yes / NONE | Chặn publish. [CFG-08] |


## 14. Decision Register — lựa chọn GD và đề xuất triển khai

Các bản ghi từ checkpoint là nội dung quyết định, không nghiên cứu lại. Những quyết định có nguồn tổng hợp phiên trước cần đối chiếu nguyên văn nếu đặc tả ảnh hưởng implementation. I-CFG là phương án kỹ thuật tự đề xuất, không phải duyệt mới từ GD.

| ID | Phương án | Nội dung | Trạng thái | Nguồn |
| --- | --- | --- | --- | --- |
| D-EXP-01 | B · Assisted Inertia | Quán tính nhẹ, tự giảm tốc khi thôi điều khiển, có phanh chủ động; di chuyển phản hồi tốt, ngắm độc lập với hướng bay. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-02 | C · Capacity-only Inventory | Kg chỉ giới hạn lượng đồ mang về; không giảm tốc, gia tốc hoặc tăng hao Oxy do túi đầy. Vật kéo đặc biệt (buồng ngủ đông) cần nghiên cứu riêng. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-03 | A · Unified Oxygen | Oxy vừa là thời gian thám hiểm vừa là sinh lực; đòn trúng trừ Oxy, không có thanh HP/stamina riêng. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-04 | C · Hybrid Oxygen Recovery | Bình Oxy mang theo, Emergency Oxygen Cache hữu hạn ngoài map và chia Oxy cho đồng đội; không tự hồi Oxy khi đứng yên. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-05 | A · Basic Oxygen Warning | Cảnh báo Oxy theo ngưỡng; không tính tuyến đường hay lượng Oxy cần để về, không buộc rút lui. Xem ghi chú đối chiếu ở cuối tài liệu. | CHỐT theo checkpoint; cần đối chiếu nguyên văn | Handover 06, mục 2/9 |
| D-EXP-06 | C · Co-op Only Suffocation | Solo Oxy = 0 thì thất bại; Co-op có thời gian ngạt để đồng đội cứu bằng chia Oxy hoặc tới vùng thoát. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-07 | B · Keep One Item | Khi thất bại chọn giữ một đơn vị vật phẩm (không phải cả stack), mất loot thường còn lại; trang bị đã sở hữu, nâng cấp, tài nguyên kho và ghi chép truyện không mất. Vật nhiệm vụ không mất vĩnh viễn. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-08 | B · Location-based Extraction | Chỉ thoát tại vị trí hợp lệ: lối về cố định và Recall Beacon. D-EXP-45 cập nhật lối về chính thành Recovery Corridor; không cho thoát từ mọi vị trí. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-09 | B · Manual Pickup | Tương tác để nhặt Loose Scrap; không tự hút vật phẩm chỉ vì đi qua. Một lần bấm là đề xuất thao tác nhanh, cần test. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-10 | A · Hold to Open | Salvage Container mở bằng giữ tương tác; tùy loại có yêu cầu dụng cụ/khóa; không thêm minigame cho container thường. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-11 | B · Hit-based Mining | Dụng cụ gây Mining Damage theo hit, node có durability; vỡ khi durability về 0 rồi sinh loot. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-12 | A · Hard Gate | Nếu bậc dụng cụ thấp hơn độ cứng node thì không gây mining damage. Bỏ soft gate khai thác chậm x4 trong GDD cũ. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-13 | B · Specialized Mining Tools | Mining Drill cho khoáng, Thermal Cutter cho băng, Salvage Cutter cho attached salvage. Tên và danh sách chỉ số còn cần rà soát. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-14 | B · Simultaneous Mining | Đồng đội được đánh cùng node nếu dụng cụ hợp lệ, damage cộng dồn; không nhân loot theo số người. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-15 | D · Tracking & Movement | Plasma Tether mặc định, bắn luồng năng lượng thay cho dây/harpoon vật lý. Sinh vật nhỏ có thể bị hút vào; sinh vật kháng cự cần giữ ngắm và di chuyển theo nó; không thêm thanh năng lượng/heat/stamina hoặc minigame tách rời. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-16 | Unified Damage & Capture | Cùng một hành động bắn vừa gây damage vừa tạo điều kiện bắt. HP về 0 trước thì chết; loài khó cần làm yếu đến ngưỡng có thể bắt; thất bại phải bắn lại, gây thêm damage. Loài vượt khả năng bắt có thể chỉ nhận damage. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-17 | C · Hybrid Quality | Mẫu sống và mẫu chết khác nhau; HP còn lại lúc bắt quyết định sao của mẫu sống. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-18 | Unified Weight-based Inventory | Mẫu sống, mẫu chết và tài nguyên dùng chung Inventory theo kg; bỏ lồng mẫu riêng dùng cho sinh vật thông thường. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-19 | Progressive Capture Limitation | Nâng cấp Plasma Tether giúp mở rộng loài bắt được; một số loài cần trang bị chuyên dụng. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-20 | Grace Period | Lệch ngắm/vượt phạm vi trong lúc bắt tạo trạng thái không ổn định; chỉnh kịp thì tiếp tục, không thì thoát và phải bắn lại. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-21 | A · Per-expedition Ammo (Revised) | Secondary weapon nạp đầy miễn phí đầu Expedition; hết đạn không sử dụng được, có thể nhặt đạn trong map; đổi vũ khí linh hoạt, không tự refill khi đổi. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-22 | Hybrid Weapon Unlock | Mở khóa bằng tiến trình, nhiệm vụ, Blueprint/crafting và khám phá. D-EXP-39 bổ sung thiết bị nhặt được dùng ngay, có thể sở hữu vĩnh viễn. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-23 | B · Invulnerability Dash | Dash có khoảng miễn sát thương ngắn, không phải cơ chế né hoàn toàn cả thời gian. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-24 | C · Attack-dependent Hit Reaction | Phản ứng trúng đòn phụ thuộc loại đòn, không dùng một kiểu hit reaction cho tất cả. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-25 | A · Independent Attack | Sinh vật tấn công độc lập theo AI của chúng; loại bỏ Attack Ticket giới hạn số kẻ được phép đánh. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-26 | B · Creature-dependent Disengagement | Thời điểm bỏ đuổi phụ thuộc đặc tính loài. Không áp dụng một luật disengage duy nhất. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-27 | A · Persistent Health | HP Driftlife thường đã bị gây sát thương được giữ trong chuyến, không tự reset chỉ vì bỏ giao tranh. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-28 | A · Unlimited Reapplication | Có thể tái áp dụng Stasis; không mặc định giới hạn số lần lên một sinh vật. Chi tiết miễn nhiễm theo loài và thời gian cần đối chiếu. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-29 | C · Hybrid Boss | Mỗi boss có Core Mechanic riêng, kết hợp combat, trang bị, di chuyển/Dash. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-30 | Boss-specific Defeat Mechanics | Boss có thể dùng Health-based, Part Destruction, Weak-point, Environmental và multi-phase. Không thanh HP boss hiển thị; thể hiện tiến độ qua vết thương, animation, audio, hành vi, phase. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-31 | A · Full Reset | Bỏ trận thì boss chưa bị hạ reset HP, bộ phận, phase và mục tiêu cơ chế; boss đã hạ không hồi sinh. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-32 | C · Protected Physical Loot | Boss tạo loot vật lý nhặt vào Inventory theo kg. Loot thường theo Keep One Item; loot truyện bị mất xuất hiện lại ở khu boss, boss không cần hồi sinh. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-33 | B · Lightweight Schooling | Driftlife theo đàn dùng hành vi nhóm đơn giản, không mô phỏng từng cá thể quá phức tạp. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-34 | B · Directional Detection | Phát hiện mục tiêu theo hướng và phạm vi nhận biết của sinh vật, không mặc định toàn hướng cho mọi loài. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-35 | C · Hybrid Population | Kết hợp sinh vật đơn lẻ và nhóm/quần thể theo loài, môi trường; không coi các thông số số lượng là đã khóa. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-36 | D · Weight-only Variation | Cùng loài cùng kích thước hình ảnh, chỉ cân nặng cá thể biến thiên. Không thêm scale visual theo cân nặng. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-37 | Modular AI | Driftlife thường dùng thư viện hành vi chung, cấu hình theo loài; boss có kiến trúc riêng. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-38 | Shared Toolbelt | Vũ khí và dụng cụ cùng dùng số ô Toolbelt, không tách quota theo loại. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-39 | C · Permanent Field Equipment | Trang bị tìm thấy trong Expedition có thể dùng ngay và mang về để sở hữu lâu dài. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-40 | C · Fixed Toolbelt | 4 ô cố định từ đầu đến cuối game; 1 ô Plasma Tether, 3 ô tự chọn vũ khí/dụng cụ; bỏ upgrade số ô. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-41 | C · Persistent World Drop | Đồ thả tồn tại tại vị trí đến hết Expedition của nhóm; có thể nhặt lại hoặc để đồng đội nhặt; không tự hủy sau 30s. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-41A | Grid-based Weight Inventory | Giao diện lưới, Equipment riêng phía trên theo cảm hứng Dave the Diver. Số ô hiển thị mặc định, không giới hạn sức chứa theo ô; kg là giới hạn duy nhất. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-42 | B · Scaling Capacity | Sức chứa tăng qua nâng cấp, mức tăng lớn hơn ở cấp cao; không tăng số ô hiển thị. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-43 | Shared Unlock & Personal Equipment | Unlock/Blueprint/công thức chung; trang bị chế tạo, quyền sở hữu, cấp nâng cấp và lựa chọn Loadout riêng từng người. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-44 | A · Linear Upgrade | Mỗi trang bị tăng cấp theo lộ trình cố định; không phân bổ stat riêng hoặc nhánh nâng cấp. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-45 | A · Layered Debris Belt | Các lớp bãi vỡ nối tiếp; dùng Modular Procedural Generation và Recovery Corridor tương đương mặt biển. Isometric trên mặt phẳng, không thêm di chuyển độ cao. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-46 | C · Hybrid Progression Gate | Cốt truyện mở lối tới zone; trang bị quyết định khả năng sống sót và khai thác hiệu quả. Vùng đã mở vẫn vào được khi trang bị chưa đủ, nhưng rủi ro cao. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-47 | C · Hybrid Natural Connectivity | Không gian thoáng kết hợp xác tàu, thiên thạch, mảnh vỡ tạo lối hẹp/đường vòng/khu bí mật. Chunk là đơn vị kỹ thuật; không hiện như dungeon phòng nối cửa. | CHỐT | Handover 06, mục 2–7 |
| D-EXP-48 | C · Anchored Procedural Map | Giữ Landmark và bộ khung định hướng cố định, thay đổi địa hình và nội dung xung quanh giữa các chuyến. | CHỐT | Handover 06, mục 2–7 |
| D-TRADE-01 | A · Automatic Production | Production Method: Fabricator tự chế tạo khi có đơn hợp lệ, đủ nguyên liệu; người chơi lấy và giao thành phẩm. | CHỐT | R05 — Decision Register |
| D-TRADE-02 | A · One at a Time | Production Capacity: Một máy, một sản phẩm đang chế tạo tại một thời điểm. | CHỐT | R05 — Decision Register |
| D-TRADE-03 | Dedicated Fabricator | Production Facility: Fabricator ở cảng, tách Workshop; không bắt buộc mọi nguyên liệu đi qua Workshop. | CHỐT | R05 — Decision Register |
| D-TRADE-04 | A · FIFO | Production Queue: Thứ tự sản xuất theo đơn đến trước; điều phối lại nhu cầu khi giao hàng cùng loại. | CHỐT | R05 — Decision Register |
| D-TRADE-05 | Khi tàu đặt hàng | Patience Start: Không bắt đầu đồng hồ kiên nhẫn từ buổi sáng; đề xuất đơn được đặt tại cửa neo. | CHỐT | R05 — Decision Register |
| D-TRADE-06 | B · Finish In-progress | Order Cancellation: Hủy yêu cầu chưa sản xuất khi không còn nhu cầu; hoàn thành sản phẩm đang chế tạo, giữ thành phẩm. | CHỐT | R05 — Decision Register |
| D-TRADE-07 | B · Product-specific | Production Duration: Mỗi sản phẩm có thời gian riêng, chưa chốt số. | CHỐT | R05 — Decision Register |
| D-TRADE-08 | A · One Unit | Order Quantity: Mỗi tàu một đơn chính, một đơn vị sản phẩm; có thể yêu cầu dịch vụ bổ sung. | CHỐT | R05 — Decision Register |
| D-TRADE-09 | B · Type + Quantity | Menu Configuration: Chọn loại sản phẩm và số lượng tối đa ngay trước mở bán. | CHỐT | R05 — Decision Register |
| D-TRADE-10 | A · Hard Quantity Limit | Quantity Limit: Giữ chỗ khi nhận đơn; giải phóng khi hủy. Tổng số bán không vượt Menu. | CHỐT | R05 — Decision Register |
| D-TRADE-11 | A · Material Commitment | Material Commitment: Nạp đủ nguyên liệu cho số suất cần chế tạo vào Fabricator khi mở Trade Hour. | CHỐT | R05 — Decision Register |
| D-TRADE-12 | A · 100% Loss | Unused Materials: Nguyên liệu đã nạp nhưng chưa dùng mất hoàn toàn cuối phiên; không trả Tally hay vật phẩm. Thành phẩm giữ lại. | CHỐT | R05 — Decision Register |
| D-TRADE-13 | A · Random Selection | Product Selection: Chọn ngẫu nhiên đồng đều theo loại hàng còn khả dụng; không ưu tiên sở thích, giá, nhóm thương nhân. | CHỐT | R05 — Decision Register |
| D-TRADE-14 | B · Variable Demand | Customer Demand: Số tàu tiềm năng dao động quanh mức trung bình theo progression và số người chơi, không dự báo trước. | CHỐT | R05 — Decision Register |
| D-TRADE-15 | B · Progressive Complexity | Gameplay Complexity: Mở khóa dần hoạt động, tránh đưa toàn bộ độ phức tạp ngay từ đầu. | CHỐT | R05 — Decision Register |
| D-TRADE-16 | All Six | Auxiliary Activities: Waste Disposal, Cooling, Dock Reset, Recharging, Hull Repair, Diagnostics đều thuộc MVP. | CHỐT | R05 — Decision Register |
| D-TRADE-17 | B · Sequential | Service Requests: Yêu cầu dịch vụ lần lượt trước hoặc sau giao hàng, không dồn tất cả cùng lúc. | CHỐT | R05 — Decision Register |
| D-TRADE-18 | B · Phase-based | Service Patience: Trước giao hàng, đồng hồ đơn chính vẫn chạy. Sau giao, dịch vụ có đồng hồ riêng. | CHỐT | R05 — Decision Register |
| D-TRADE-19 | B · Manual Rejection | Service Rejection: Có thể chủ động từ chối mà không phạt tiền/uy tín. Trước giao tiếp tục chờ hàng; sau giao tàu rời đi. | CHỐT | R05 — Decision Register |
| D-TRADE-20 | A · Hard Closing | Closing Method: Hết giờ dừng bán, tàu rời cảng; không bắt đầu đơn mới. Thành phẩm giữ lại, nguyên liệu dư mất. | CHỐT | R05 — Decision Register |
| D-TRADE-21 | B · Interchangeable | Product Assignment: Giao hàng đúng loại cho bất kỳ tàu nào yêu cầu; FIFO sản xuất không ép FIFO giao. | CHỐT | R05 — Decision Register |
| D-TRADE-22 | B · U-shaped | Port Layout: Ba cửa neo đối diện Fabricator và khu bảo trì, lối đi chung ở giữa. | CHỐT | R05 — Decision Register |
| D-TRADE-23 | A · Shared Capacity | Co-op Production: Không tăng tốc độ máy theo số người; phối hợp để khai thác công suất tốt hơn. | CHỐT | R05 — Decision Register |
| D-TRADE-24 | A · Recruitment | Crew Recruitment: Tuyển qua hệ thống liên lạc bằng Tally; tách khỏi cứu NPC cốt truyện. | CHỐT | R05 — Decision Register |
| D-TRADE-25 | B · Autonomous | Crew Assignment: Nhân viên tự tìm công việc phù hợp kỹ năng, không yêu cầu người chơi đặt ưu tiên. | CHỐT | R05 — Decision Register |
| D-TRADE-26 | C · Per-session | Crew Salary: Chỉ trả lương nhân viên tham gia phiên bán. | CHỐT | R05 — Decision Register |
| D-TRADE-27 | A · Handcrafted | Crew Generation: Nhân vật và lộ trình kỹ năng thiết kế sẵn, ứng viên được chọn từ danh sách. | CHỐT | R05 — Decision Register |
| D-TRADE-28 | A · Fixed Slots | Crew Capacity: Số slot tùy mức phát triển cảng, không thay đổi theo số người chơi. | CHỐT | R05 — Decision Register |
| D-TRADE-29 | B · Contextual | Interaction Presentation: UI nhỏ cạnh nhân vật/thiết bị; thời gian cảng tiếp tục chạy. | CHỐT | R05 — Decision Register |
| D-TRADE-30 | A · Fixed Pricing | Product Pricing: Giá mỗi sản phẩm cố định; không biến động theo ngày hay cung cầu. | CHỐT | R05 — Decision Register |
| D-TRADE-31 | B · Dynamic | Reputation System: Uy tín có thể tăng/giảm theo hiệu suất; có thể tụt hạng. | CHỐT | R05 — Decision Register |
| D-TRADE-32 | B · Permanent Unlock, Dynamic Demand | Rank Downgrade: Current Rank ảnh hưởng cơ hội kinh doanh; Highest Rank bảo vệ quyền đã mở khóa. | CHỐT | R05 — Decision Register |
| D-TRADE-33 | B · Post-session | Salary Payment: Thanh toán cuối phiên từ doanh thu và Tally sở hữu; phần thiếu thành nợ. | CHỐT | R05 — Decision Register |
| D-TRADE-34 | A · Unrestricted Debt | Debt Consequences: Vẫn dùng được nhân viên khi có nợ; nợ được tích lũy và thanh toán bằng thu nhập tương lai. | CHỐT | R05 — Decision Register |
| D-TRADE-35 | A · Manual-only MVP | Crew MVP Scope: Crew Management, AI, lương và nợ chuyển sang Post-MVP. | CHỐT | R05 — Decision Register |
| D-TRADE-36 | B · Balanced Pressure | Difficulty Philosophy: Có thời gian kiểm soát và cao điểm xen kẽ; tối ưu doanh thu là phần thưởng cho thành thạo. | CHỐT | R05 — Decision Register |
| D-EXP-49 | B — Discovery Navigation | Minimap và World Map; Fog of War chỉ trên UI; chia sẻ khám phá; giữ landmark đã biết, reset địa hình động; hiện corridor, zone, teammate; Beacon/POI sau phát hiện; không đánh dấu tài nguyên/sinh vật thường, không GPS/ước lượng Oxy về. | CHỐT | Phiên nghiên cứu tiếp nối; lựa chọn GD và tổng hợp ngữ cảnh (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-EXP-50 | B — Controlled distribution | Spawn marker theo zone và kiểm coverage; random có kiểm soát, phân bố có khác biệt địa lý, không đồng nhất mọi khu. | TỔNG HỢP PHIÊN TRƯỚC — cần đối chiếu nguyên văn | Phiên nghiên cứu tiếp nối; lựa chọn GD và tổng hợp ngữ cảnh (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-EXP-51 | B — Independent scaling | Co-op chỉnh mật độ tài nguyên, sinh vật và nhóm nội dung bằng hệ số riêng, không scale đồng loạt. | CHỐT | Phiên nghiên cứu tiếp nối; lựa chọn GD và tổng hợp ngữ cảnh (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-EXP-52 | B — Hazard + opportunity | Hazard vừa là chướng ngại vừa tạo cơ hội, như vent hỗ trợ di chuyển hoặc lợi ích tài nguyên. | CHỐT | Phiên nghiên cứu tiếp nối; lựa chọn GD và tổng hợp ngữ cảnh (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-EXP-53 | B — Main route + bypass | Hazard có thể ở đường chính nhưng luôn có cách né tránh hợp lệ, không ép chịu damage. | CHỐT | Phiên nghiên cứu tiếp nối; lựa chọn GD và tổng hợp ngữ cảnh (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-EXP-54 | B — Night distribution | Ban đêm đổi phân bố nội dung, không mặc định toàn bộ nguy hiểm hơn. | CHỐT | Phiên nghiên cứu tiếp nối; lựa chọn GD và tổng hợp ngữ cảnh (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-EXP-55 | B — Optional night content | Nội dung riêng ban đêm có thể tồn tại; không buộc nhiệm vụ chính đi đêm. | TỔNG HỢP PHIÊN TRƯỚC — cần đối chiếu nguyên văn | Phiên nghiên cứu tiếp nối; lựa chọn GD và tổng hợp ngữ cảnh (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-EXP-56 | Quy tắc riêng của GD | Đi cả nhóm, về cả nhóm; không được tương tác Station trước khi cả nhóm kết thúc Expedition. | CHỐT | Phiên nghiên cứu tiếp nối; lựa chọn GD và tổng hợp ngữ cảnh (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-EXP-57 | Quy tắc riêng của GD | Ngạt không được cứu và chết: spectator theo camera đồng đội còn sống; không tương tác. | CHỐT | Phiên nghiên cứu tiếp nối; lựa chọn GD và tổng hợp ngữ cảnh (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-EXP-58 | B | Các player có thể thoát bằng lối khác nhau. | CHỐT | Phiên nghiên cứu tiếp nối; lựa chọn GD và tổng hợp ngữ cảnh (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-EXP-59 | A | Player thoát thành công giữ loot, ngừng hao Oxy, chờ/spectate cho đến khi nhóm kết thúc; không quay lại chuyến. | CHỐT | Phiên nghiên cứu tiếp nối; lựa chọn GD và tổng hợp ngữ cảnh (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-EXP-60 | B | Chia Oxy liên tục; chỉ khi có transfer thực tế mới tạm dừng đếm ngạt. | CHỐT | Phiên nghiên cứu tiếp nối; lựa chọn GD và tổng hợp ngữ cảnh (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-EXP-61 | B | Co-op scale chọn lọc HP/Resistance/Boss; không blanket scale toàn bộ sinh vật. | CHỐT | Phiên nghiên cứu tiếp nối; lựa chọn GD và tổng hợp ngữ cảnh (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-EXP-62 | B | Kéo vật nhiệm vụ bằng tether vật lý ngoài Cargo; Solo hoàn thành được, Co-op nhanh hơn. | CHỐT | Phiên nghiên cứu tiếp nối; lựa chọn GD và tổng hợp ngữ cảnh (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-EXP-63 | A | Suit/Oxy/Thruster/Cargo upgrade chung; weapon/tool và cấp nâng cấp riêng. | CHỐT | Phiên nghiên cứu tiếp nối; lựa chọn GD và tổng hợp ngữ cảnh (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-EXP-64 | A | Tự do dùng kho chung để craft/nâng cấp; Host kiểm tra trừ đúng một lần, không yêu cầu biểu quyết cho từng khoản. | CHỐT | Phiên nghiên cứu tiếp nối; lựa chọn GD và tổng hợp ngữ cảnh (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-EXP-65 | A | Tất cả player online Ready mới xuất phát. | CHỐT | Phiên nghiên cứu tiếp nối; lựa chọn GD và tổng hợp ngữ cảnh (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-EXP-66 | B | Thời lượng chuyến mục tiêu đầu game Ch.1 4–6 phút, cuối game Ch.5 10–12 phút. | CHỐT | Phiên nghiên cứu tiếp nối; lựa chọn GD và tổng hợp ngữ cảnh (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-EXP-67 | B | Oxy và Cargo giới hạn tùy hoạt động; không thiết kế một giới hạn thống trị mọi loại chuyến. | CHỐT | Phiên nghiên cứu tiếp nối; lựa chọn GD và tổng hợp ngữ cảnh (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-EXP-68 | B | Mục tiêu playtest cẩn thận thất bại dưới 5%, tham/mạo hiểm 15–40%. | CHỐT | Phiên nghiên cứu tiếp nối; lựa chọn GD và tổng hợp ngữ cảnh (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-ST-01 | A | Kho chung không giới hạn; tự deposit khi nhóm hoàn tất; stack tài nguyên, mẫu sống lưu loài/sao/kg riêng; tìm kiếm/lọc. | CHỐT | Phiên nghiên cứu Station; lựa chọn GD (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-ST-02 | B | Live specimen là nguyên liệu Fabricator; nguyên liệu cam kết chưa dùng mất 100%; thành phẩm giữ lại; kho chung, không hết hạn; Biosphere post-MVP. | CHỐT | Phiên nghiên cứu Station; lựa chọn GD (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-ST-03 | A | Workshop craft/refine/upgrade tức thời, bulk; nguyên liệu/tài nguyên chung, gear cá nhân; giao dịch nguyên tử. | CHỐT | Phiên nghiên cứu Station; lựa chọn GD (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-ST-04 | B | Recipe cơ bản từ raw; cao cấp từ refined + nguyên liệu khác; kiểm độ sâu chuỗi; Craft Missing, preview; nâng cấp dùng vật liệu + Tally nếu có; không thay luật ammo. | CHỐT | Phiên nghiên cứu Station; lựa chọn GD (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-ST-05 | A | NPC cứu thành công tỉnh ngay trong ngày; sửa module phụ trách để mở chức năng. | CHỐT | Phiên nghiên cứu Station; lựa chọn GD (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-ST-06 | B | Tiến trình chính theo prerequisite; phục hồi tùy chọn linh hoạt; confirm trừ vật liệu một lần + animation ngắn; không decay; refill Oxy, ngủ cả nhóm ready. | CHỐT | Phiên nghiên cứu Station; lựa chọn GD (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-ST-07 | B | Shop kết hợp linh kiện tiến trình và vật tư thông thường có hạn mỗi game day; giá cố định, không rare/boss, không bán ngược, stock chung; linh kiện bắt buộc bảo đảm khi mở; Highest Rank giữ quyền lợi tùy chọn; mở Trade cùng ngày nếu đủ điều kiện pha. | CHỐT | Phiên nghiên cứu Station; lựa chọn GD (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-ST-08 | B | Xem inventory/quest/map/recipe từ xa ở Station, hành động chính tại phòng tương ứng; teammate không collision. | CHỐT | Phiên nghiên cứu Station; lựa chọn GD (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-ST-09 | A | Station một tầng bố cục cố định, phòng có trong build đi vào từ đầu, chức năng mở dần; NPC chức năng không needs. | CHỐT | Phiên nghiên cứu Station; lựa chọn GD (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-ECO-01 | B | Linh kiện động cơ mua bằng Tally + story milestone, không yêu cầu Port Rank; giữ linh kiện chế tạo ở giai đoạn cuối nếu đúng nguồn. | CHỐT | Phiên nghiên cứu Economy; lựa chọn GD (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-ECO-02 | B | Không áp sàn ngày/số lần Trade để kéo dài; giữ prerequisite truyện có ý nghĩa như tutorial, quest và engine stage. | CHỐT | Phiên nghiên cứu Economy; lựa chọn GD (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-ECO-03 | B | Co-op nhanh hơn có kiểm soát qua sản lượng và nhu cầu; giá cố định không scale theo nhóm. | CHỐT | Phiên nghiên cứu Economy; lựa chọn GD (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| D-ECO-04 | B | Mục tiêu toàn game Solo 12–15 giờ; Ch.1 MVP 1,5–2 giờ; đo bằng playtest. | CHỐT | Phiên nghiên cứu Economy; lựa chọn GD (tóm tắt, không trích nguyên văn; đối chiếu nếu triển khai khác) |
| GD-SCOPE-01 | Chỉ thị GD | Giới hạn MVP chủ yếu ở Art, không giản lược kiến trúc system/config vì Dev dùng AI; chuẩn bị profile và schema cho toàn bộ năm chương. Crew vẫn post-MVP theo D-TRADE-35. | CHỐT | Lời GD trong phiên tiếp nối |
| GD-CONFIG-01 | Google Sheets + Config Editor riêng | Sheets là nguồn authoring; Editor chuyên dụng có draft, visualizer, validation, simulation, version/diff; JSON snapshot runtime, Unity importer. | CHỐT | Lời GD và CFG-01 |
| GD-WORK-01 | Tự duyệt chi tiết nhỏ | GD duyệt quyết định gameplay lớn; Agent tự duyệt lựa chọn triển khai nhỏ, ghi rõ proposal; không nghiên cứu lại phần đã hoàn thành. | CHỐT | Lời GD trong phiên tiếp nối |
| R02-DAY | Daily loop | Morning Expedition; Afternoon có thể bỏ qua; tối chọn Trade Hour hoặc Night Expedition hoặc bỏ qua; không đồng hồ Station toàn cục, không preorder/dự báo; sang pha sau khi chuyến hoàn tất. | CHỐT | R02 — Daily Loop |
| R01-LOOP | Tỷ trọng định hướng | Expedition ~60% / Station + Trade ~40%; không ép quota thời gian từng ngày. | CHỐT | R01/R02/R06 |
| I-CFG-01 | Source of truth | Sheets authoring + Editor draft/writeback revision check; JSON immutable snapshot; runtime not Sheets. | ĐỀ XUẤT TRIỂN KHAI — không phải lựa chọn GD mới | CFG-01–08; Agent tự duyệt/đề xuất triển khai |
| I-CFG-02 | Overrides | Base -> Chapter -> Zone -> Phase -> ZonePhase -> Coop; exact row/field whitelist; replace/add/multiply explicit; duplicate conflicts error. | ĐỀ XUẤT TRIỂN KHAI — không phải lựa chọn GD mới | CFG-01–08; Agent tự duyệt/đề xuất triển khai |
| I-CFG-03 | Map generation | Host deterministic seed, controlled budget per group, retries fallback; validate path and coverage. | ĐỀ XUẤT TRIỂN KHAI — không phải lựa chọn GD mới | CFG-01–08; Agent tự duyệt/đề xuất triển khai |
| I-CFG-04 | Capture formula | Effective resistance = base resistance × HP curve; damage first then tier/method/HP/power check; deterministic, no separate RNG. | ĐỀ XUẤT TRIỂN KHAI — không phải lựa chọn GD mới | CFG-01–08; Agent tự duyệt/đề xuất triển khai |
| I-CFG-05 | Tracking | Damage per shot once; grace pause/resume, recovery interval before refill; no progress after escape. | ĐỀ XUẤT TRIỂN KHAI — không phải lựa chọn GD mới | CFG-01–08; Agent tự duyệt/đề xuất triển khai |
| I-CFG-06 | Stasis | Refresh duration by new hit, no universal stacking/time escalation; species immunity allowed. | ĐỀ XUẤT TRIỂN KHAI — không phải lựa chọn GD mới | CFG-01–08; Agent tự duyệt/đề xuất triển khai |
| I-CFG-07 | Loot/quantity | Three roll modes; integer gram runtime; stored item instances vs stack display; deterministic once per source. | ĐỀ XUẤT TRIỂN KHAI — không phải lựa chọn GD mới | CFG-01–08; Agent tự duyệt/đề xuất triển khai |
| I-CFG-08 | Craft Missing | Preview dependency plan and choose substitute materials; atomically confirm entire plan; low value priority suggestion. | ĐỀ XUẤT TRIỂN KHAI — không phải lựa chọn GD mới | CFG-01–08; Agent tự duyệt/đề xuất triển khai |
| I-CFG-09 | Owned duplicate gear | Field gear grant only successful extraction proposed; duplicate no automatic level upgrade; swap and keep-one edge cases open. | ĐỀ XUẤT TRIỂN KHAI — không phải lựa chọn GD mới | CFG-01–08; Agent tự duyệt/đề xuất triển khai |
| I-CFG-10 | Station repair | Atomic commit at confirm; animation presentation only; no decay. | ĐỀ XUẤT TRIỂN KHAI — không phải lựa chọn GD mới | CFG-01–08; Agent tự duyệt/đề xuất triển khai |
| I-CFG-11 | Shop restock | Reset to configured daily cap, not accumulation, no restock rejoin; mandatory stock separate. | ĐỀ XUẤT TRIỂN KHAI — không phải lựa chọn GD mới | CFG-01–08; Agent tự duyệt/đề xuất triển khai |
| I-CFG-12 | Shared skip | Skip phase needs online group confirmation; UX pending. | ĐỀ XUẤT TRIỂN KHAI — không phải lựa chọn GD mới | CFG-01–08; Agent tự duyệt/đề xuất triển khai |
| I-CFG-13 | Trade demand | Controlled arrival curve, snapshot player count/current rank; no forecast. | ĐỀ XUẤT TRIỂN KHAI — không phải lựa chọn GD mới | CFG-01–08; Agent tự duyệt/đề xuất triển khai |
| I-CFG-14 | Trade queue | Demand resolver FIFO; reserve output/waste capacity; no pause on vanished demand for started job; no duplicate. | ĐỀ XUẤT TRIỂN KHAI — không phải lựa chọn GD mới | CFG-01–08; Agent tự duyệt/đề xuất triển khai |
| I-CFG-15 | Heat/Waste | Heat per active second; speed curve + hysteresis; idle cooling; waste after completion, check capacity before start. | ĐỀ XUẤT TRIỂN KHAI — không phải lựa chọn GD mới | CFG-01–08; Agent tự duyệt/đề xuất triển khai |
| I-CFG-16 | Paid services | Explicit Offered/Accepted/Completed/Declined/Failed, pre/main same timer, post own timer. Recharging hold/release; repair marked points; diagnostics readable anomaly. | ĐỀ XUẤT TRIỂN KHAI — không phải lựa chọn GD mới | CFG-01–08; Agent tự duyệt/đề xuất triển khai |
| I-CFG-17 | Hard closing | Finish started job into warehouse on settlement; no sales after closing; unstarted jobs cancel, committed unused loss. | ĐỀ XUẤT TRIỂN KHAI — không phải lựa chọn GD mới | CFG-01–08; Agent tự duyệt/đề xuất triển khai |
| I-CFG-18 | Rank | Apply RP delta at session settlement; Current Rank affects later demand, Highest preserves unlock; demand floor. | ĐỀ XUẤT TRIỂN KHAI — không phải lựa chọn GD mới | CFG-01–08; Agent tự duyệt/đề xuất triển khai |
| I-CFG-19 | Activity unlock | TUT Delivery; stage1 Waste/Cooling; stage2 Reset/Recharging; stage3 Hull/Diagnostics for testing; stages meaningful milestones not days. | ĐỀ XUẤT TRIỂN KHAI — không phải lựa chọn GD mới | CFG-01–08; Agent tự duyệt/đề xuất triển khai |
| I-CFG-20 | Economy targets | Independent cost vectors + Tally + story time; prototype per chapter ranges and 2P 80–95% time ratio. | ĐỀ XUẤT TRIỂN KHAI — không phải lựa chọn GD mới | CFG-01–08; Agent tự duyệt/đề xuất triển khai |
| I-CFG-21 | Simulation | Analytical, event session, campaign; paired seeds, multiple player profiles; diagnostics not adaptive difficulty. | ĐỀ XUẤT TRIỂN KHAI — không phải lựa chọn GD mới | CFG-01–08; Agent tự duyệt/đề xuất triển khai |
| I-CFG-22 | Art scope | Use variants/behavior profiles/placeholder references in prototype; no forced full Art content; disabled rows for future content. | ĐỀ XUẤT TRIỂN KHAI — không phải lựa chọn GD mới | CFG-01–08; Agent tự duyệt/đề xuất triển khai |


## 15. Reference value register — dữ liệu mẫu / target / TBD

Mỗi row dưới đây là một cell fixture, **không phải row hoàn chỉnh**. RowID dùng để liên kết mẫu; phải điền PK/FK và các trường required trước thực thi. Chỉ các giá trị ghi LOCKED biểu đạt rule/target cụ thể.

| Table | Row ID | Field | Value | Status | Source | Note |
| --- | --- | --- | --- | --- | --- | --- |
| OxygenProfile | oxy_lv0 | OxygenCapacity | 360 | LOCKED | Lead 2026-12-29 GD-179 | GDD gốc 330 |
| OxygenProfile | oxy_lv1 | OxygenCapacity | 480 | LOCKED | Lead 2026-12-29 GD-179 | GDD gốc 450 |
| OxygenProfile | oxy_lv2 | OxygenCapacity | 600 | PROTOTYPE | CFG-02/05 — baseline đề xuất | 330/450 từ GDD gốc; các cấp sau baseline tổng hợp, chưa cân bằng. |
| OxygenProfile | oxy_lv3 | OxygenCapacity | 780 | PROTOTYPE | CFG-02/05 — baseline đề xuất | 330/450 từ GDD gốc; các cấp sau baseline tổng hợp, chưa cân bằng. |
| OxygenProfile | oxy_lv4 | OxygenCapacity | 1000 | PROTOTYPE | CFG-02/05 — baseline đề xuất | 330/450 từ GDD gốc; các cấp sau baseline tổng hợp, chưa cân bằng. |
| PlayerMovement | thruster_lv0 | MaxMoveSpeed | 6 | REFERENCE | GDD II.2.7 / CFG-05 |  |
| PlayerMovement | thruster_lv0 | Acceleration | 18 | REFERENCE | GDD II.2.7 / CFG-05 |  |
| DashProfile | dash_lv0 | DashCooldown | 1.2 | REFERENCE | GDD II.2.7 / CFG-05 |  |
| PlayerMovement | thruster_lv1 | MaxMoveSpeed | 6.5 | REFERENCE | GDD II.2.7 / CFG-05 |  |
| PlayerMovement | thruster_lv1 | Acceleration | 20 | REFERENCE | GDD II.2.7 / CFG-05 |  |
| DashProfile | dash_lv1 | DashCooldown | 1.1 | REFERENCE | GDD II.2.7 / CFG-05 |  |
| CargoStats | cargo_lv0 | CapacityKg | 30 | PROTOTYPE | CFG-05 mockup | Không dùng Khối cũ; chưa chốt kg. |
| CargoStats | cargo_lv1 | CapacityKg | 40 | PROTOTYPE | CFG-05 mockup | Không dùng Khối cũ; chưa chốt kg. |
| CargoStats | cargo_lv2 | CapacityKg | 55 | PROTOTYPE | CFG-05 mockup | Không dùng Khối cũ; chưa chốt kg. |
| CargoStats | cargo_lv3 | CapacityKg | 75 | PROTOTYPE | CFG-05 mockup | Không dùng Khối cũ; chưa chốt kg. |
| CargoStats | cargo_lv4 | CapacityKg | 100 | PROTOTYPE | CFG-05 mockup | Không dùng Khối cũ; chưa chốt kg. |
| EnvironmentProfile | normal | BaseOxyMultiplier | 1 | REFERENCE | CFG-02 baseline |  |
| EnvironmentProfile | degraded | BaseOxyMultiplier | 2.5 | REFERENCE | CFG-02 baseline |  |
| EnvironmentProfile | severe | BaseOxyMultiplier | 4 | REFERENCE | CFG-02 baseline |  |
| CreatureStats | driftmoth | MaxHP | 10 | REFERENCE | GDD II.4.6 | Không dùng lại combat cũ. |
| AIProfile | driftmoth | DetectionRadius | 4 | REFERENCE | GDD II.4.6 |  |
| CreatureStats | skitter_ray | MaxHP | 20 | REFERENCE | GDD II.4.6 | Không dùng lại combat cũ. |
| AIProfile | skitter_ray | DetectionRadius | 6 | REFERENCE | GDD II.4.6 |  |
| CreatureStats | sting_krill | MaxHP | 10 | REFERENCE | GDD II.4.6 | Không dùng lại combat cũ. |
| AIProfile | sting_krill | DetectionRadius | 5 | REFERENCE | GDD II.4.6 |  |
| CreatureStats | arc_eel | MaxHP | 80 | REFERENCE | GDD II.4.6 | Không dùng lại combat cũ. |
| AIProfile | arc_eel | DetectionRadius | 7 | REFERENCE | GDD II.4.6 |  |
| AttackPattern | krill_charge | OxyDamage | 4 | REFERENCE | GDD II.4.6 / CFG-04 |  |
| AttackPattern | krill_charge | TelegraphDuration | 0.7 | REFERENCE | GDD II.4.6 / CFG-04 |  |
| AttackPattern | krill_charge | RecoveryDuration | 0.6 | REFERENCE | GDD II.4.6 / CFG-04 |  |
| AttackPattern | krill_charge | Cooldown | 4 | REFERENCE | GDD II.4.6 / CFG-04 |  |
| AttackPattern | eel_bite | OxyDamage | 8 | REFERENCE | GDD II.4.6 / CFG-04 |  |
| AttackPattern | eel_bite | TelegraphDuration | 0.7 | REFERENCE | GDD II.4.6 / CFG-04 |  |
| AttackPattern | eel_bite | RecoveryDuration | 0.8 | REFERENCE | GDD II.4.6 / CFG-04 |  |
| AttackPattern | eel_bite | Cooldown | 3 | REFERENCE | GDD II.4.6 / CFG-04 |  |
| AttackPattern | eel_electric | OxyDamage | 15 | REFERENCE | GDD II.4.6 / CFG-04 |  |
| AttackPattern | eel_electric | TelegraphDuration | 1 | REFERENCE | GDD II.4.6 / CFG-04 |  |
| AttackPattern | eel_electric | RecoveryDuration | 1.2 | REFERENCE | GDD II.4.6 / CFG-04 |  |
| AttackPattern | eel_electric | Cooldown | 8 | REFERENCE | GDD II.4.6 / CFG-04 |  |
| QualityTier | live_star_1 | StarCount | 1 | REFERENCE | 06 §4; GDD II.4.4 | Capture HP at completion, lower bound inclusive. |
| QualityTier | live_star_1 | MinHPRatio | 0 | REFERENCE | 06 §4; GDD II.4.4 | Capture HP at completion, lower bound inclusive. |
| QualityTier | live_star_1 | ValueMultiplier | 1 | REFERENCE | 06 §4; GDD II.4.4 | Capture HP at completion, lower bound inclusive. |
| QualityTier | live_star_2 | StarCount | 2 | REFERENCE | 06 §4; GDD II.4.4 | Capture HP at completion, lower bound inclusive. |
| QualityTier | live_star_2 | MinHPRatio | 0.3 | REFERENCE | 06 §4; GDD II.4.4 | Capture HP at completion, lower bound inclusive. |
| QualityTier | live_star_2 | ValueMultiplier | 1.25 | REFERENCE | 06 §4; GDD II.4.4 | Capture HP at completion, lower bound inclusive. |
| QualityTier | live_star_3 | StarCount | 3 | REFERENCE | 06 §4; GDD II.4.4 | Capture HP at completion, lower bound inclusive. |
| QualityTier | live_star_3 | MinHPRatio | 0.7 | REFERENCE | 06 §4; GDD II.4.4 | Capture HP at completion, lower bound inclusive. |
| QualityTier | live_star_3 | ValueMultiplier | 1.5 | REFERENCE | 06 §4; GDD II.4.4 | Capture HP at completion, lower bound inclusive. |
| EquipmentLevelStats | tether_lv1 | DamagePerHit | 3 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | tether_lv1 | CapturePower | 15 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | tether_lv1 | EffectiveRange | 7 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | tether_lv1 | FireInterval | 0.8 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | tether_lv1 | CaptureDurationMultiplier | 1 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | tether_lv1 | CaptureTier | 1 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | tether_lv2 | DamagePerHit | 4 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | tether_lv2 | CapturePower | 25 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | tether_lv2 | EffectiveRange | 8 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | tether_lv2 | FireInterval | 0.75 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | tether_lv2 | CaptureDurationMultiplier | 0.95 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | tether_lv2 | CaptureTier | 2 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | tether_lv3 | DamagePerHit | 5 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | tether_lv3 | CapturePower | 40 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | tether_lv3 | EffectiveRange | 9 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | tether_lv3 | FireInterval | 0.7 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | tether_lv3 | CaptureDurationMultiplier | 0.9 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | tether_lv3 | CaptureTier | 3 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | tether_lv4 | DamagePerHit | 7 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | tether_lv4 | CapturePower | 60 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | tether_lv4 | EffectiveRange | 10 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | tether_lv4 | FireInterval | 0.65 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | tether_lv4 | CaptureDurationMultiplier | 0.85 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | tether_lv4 | CaptureTier | 4 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | tether_lv5 | DamagePerHit | 9 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | tether_lv5 | CapturePower | 85 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | tether_lv5 | EffectiveRange | 11 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | tether_lv5 | FireInterval | 0.6 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | tether_lv5 | CaptureDurationMultiplier | 0.8 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | tether_lv5 | CaptureTier | 5 | PROTOTYPE | CFG-04 example | Kiểm tra capture impossibility khi damage quá cao. |
| EquipmentLevelStats | stasis_gun_base | DamagePerHit | 0 | LOCKED | Handover 06 §4 | Stasis Gun không damage. |
| AmmoProfile | plasma_tether | AmmoMode | Infinite | LOCKED | D-EXP-15/21 |  |
| CombatScalingProfile | boss_2p_demo | BossHPScale | 1.6 | PROTOTYPE | CFG-04 example |  |
| CombatScalingProfile | regular_2p_demo | CaptureResistanceScale | 1.15 | PROTOTYPE | CFG-04 example |  |
| SpawnScalingProfile | 2p_demo | CreatureMultiplier | 1.3 | REFERENCE | GDD II.3.4 / CFG-03 | Không bắt buộc mọi group có cùng scale. |
| HazardProfile | moving_debris | OxyDamage | 8 | PROTOTYPE | CFG-03 example |  |
| HazardProfile | electric_cable | OxyDamage | 12 | PROTOTYPE | CFG-03 example |  |
| HazardProfile | vent | OxyDamage | 0 | PROTOTYPE | CFG-03 example |  |
| ItemDefinition | cradle_scrap | UnitWeightKg | 0.5 | PROTOTYPE | CFG-05 mockup |  |
| ItemDefinition | cradle_scrap | InternalValue | 1 | REFERENCE | GDD II.5.2 |  |
| ItemDefinition | broken_cable | UnitWeightKg | 0.4 | PROTOTYPE | CFG-05 mockup |  |
| ItemDefinition | broken_cable | InternalValue | 1.2 | REFERENCE | GDD II.5.2 |  |
| ItemDefinition | iron_ore | UnitWeightKg | 1.2 | PROTOTYPE | CFG-05 mockup |  |
| ItemDefinition | iron_ore | InternalValue | 2.2 | REFERENCE | GDD II.5.2 |  |
| ItemDefinition | burnt_board | UnitWeightKg | 0.3 | PROTOTYPE | CFG-05 mockup |  |
| ItemDefinition | burnt_board | InternalValue | 3 | REFERENCE | GDD II.5.2 |  |
| ItemDefinition | cloudy_ice | UnitWeightKg | 1 | PROTOTYPE | CFG-05 mockup |  |
| ItemDefinition | cloudy_ice | InternalValue | 2 | REFERENCE | GDD II.5.2 |  |
| ItemDefinition | earth_relic | UnitWeightKg | 0.5 | PROTOTYPE | CFG-05 mockup |  |
| ItemDefinition | earth_relic | InternalValue | 2.5 | REFERENCE | GDD II.5.2 |  |
| LootEntry | broken_crate_burnt_board | Weight | 30 | REFERENCE | GDD II.5.2; CFG-05 simulator |  |
| LootEntry | broken_crate_burnt_board | MinQuantity | 1 | REFERENCE | GDD II.5.2; CFG-05 simulator |  |
| LootEntry | broken_crate_burnt_board | MaxQuantity | 1 | REFERENCE | GDD II.5.2; CFG-05 simulator |  |
| LootEntry | broken_crate_broken_cable | Weight | 30 | REFERENCE | GDD II.5.2; CFG-05 simulator |  |
| LootEntry | broken_crate_broken_cable | MinQuantity | 2 | REFERENCE | GDD II.5.2; CFG-05 simulator |  |
| LootEntry | broken_crate_broken_cable | MaxQuantity | 2 | REFERENCE | GDD II.5.2; CFG-05 simulator |  |
| LootEntry | broken_crate_cradle_scrap | Weight | 25 | REFERENCE | GDD II.5.2; CFG-05 simulator |  |
| LootEntry | broken_crate_cradle_scrap | MinQuantity | 2 | REFERENCE | GDD II.5.2; CFG-05 simulator |  |
| LootEntry | broken_crate_cradle_scrap | MaxQuantity | 2 | REFERENCE | GDD II.5.2; CFG-05 simulator |  |
| LootEntry | broken_crate_earth_relic | Weight | 15 | REFERENCE | GDD II.5.2; CFG-05 simulator |  |
| LootEntry | broken_crate_earth_relic | MinQuantity | 1 | REFERENCE | GDD II.5.2; CFG-05 simulator |  |
| LootEntry | broken_crate_earth_relic | MaxQuantity | 1 | REFERENCE | GDD II.5.2; CFG-05 simulator |  |
| LootGroup | broken_crate_demo | MinRollCount | 2 | REFERENCE | GDD II.5.2 |  |
| LootGroup | broken_crate_demo | MaxRollCount | 2 | REFERENCE | GDD II.5.2 |  |
| Ingredient | steel_plate_in_cradle_scrap | RequiredItemID | cradle_scrap | REFERENCE | GDD II.5.6 |  |
| Ingredient | steel_plate_in_cradle_scrap | RequiredQuantity | 3 | REFERENCE | GDD II.5.6 |  |
| RecipeOutput | steel_plate_out | Quantity | 1 | REFERENCE | GDD II.5.6 |  |
| Ingredient | braided_wire_in_broken_cable | RequiredItemID | broken_cable | REFERENCE | GDD II.5.6 |  |
| Ingredient | braided_wire_in_broken_cable | RequiredQuantity | 3 | REFERENCE | GDD II.5.6 |  |
| RecipeOutput | braided_wire_out | Quantity | 1 | REFERENCE | GDD II.5.6 |  |
| Ingredient | iron_ingot_in_iron_ore | RequiredItemID | iron_ore | REFERENCE | GDD II.5.6 |  |
| Ingredient | iron_ingot_in_iron_ore | RequiredQuantity | 2 | REFERENCE | GDD II.5.6 |  |
| RecipeOutput | iron_ingot_out | Quantity | 1 | REFERENCE | GDD II.5.6 |  |
| Ingredient | restored_circuit_in_burnt_board | RequiredItemID | burnt_board | REFERENCE | GDD II.5.6 |  |
| Ingredient | restored_circuit_in_burnt_board | RequiredQuantity | 2 | REFERENCE | GDD II.5.6 |  |
| Ingredient | restored_circuit_in_broken_cable | RequiredItemID | broken_cable | REFERENCE | GDD II.5.6 |  |
| Ingredient | restored_circuit_in_broken_cable | RequiredQuantity | 1 | REFERENCE | GDD II.5.6 |  |
| RecipeOutput | restored_circuit_out | Quantity | 1 | REFERENCE | GDD II.5.6 |  |
| Ingredient | pure_water_in_cloudy_ice | RequiredItemID | cloudy_ice | REFERENCE | GDD II.5.6 |  |
| Ingredient | pure_water_in_cloudy_ice | RequiredQuantity | 2 | REFERENCE | GDD II.5.6 |  |
| RecipeOutput | pure_water_out | Quantity | 1 | REFERENCE | GDD II.5.6 |  |
| Ingredient | oxy_upgrade_lv1_steel_plate | RequiredQuantity | 4 | REFERENCE | GDD II.5.5; CFG-05 |  |
| Ingredient | oxy_upgrade_lv1_pure_water | RequiredQuantity | 2 | REFERENCE | GDD II.5.5; CFG-05 |  |
| PriceProfile | oxy_upgrade_lv1 | PriceAmount | 930 | REFERENCE | GDD II.7.4 | Không còn rank gate và budget cũ; re-sim. |
| PriceProfile | thruster_upgrade_lv1 | PriceAmount | 650 | REFERENCE | GDD II.7.4 | Không còn rank gate và budget cũ; re-sim. |
| PriceProfile | engine_throttle_valve | PriceAmount | 1850 | REFERENCE | GDD II.7.4 | Không còn rank gate và budget cũ; re-sim. |
| PriceProfile | alloy_crate_demo_sell | PriceAmount | 60 | REFERENCE | R05 section 08 | Ví dụ, không chốt danh sách sản phẩm. |
| TradeProduct | alloy_crate_demo | ProductionDuration | 4 | REFERENCE | R05 section 08 |  |
| PriceProfile | circuit_demo_sell | PriceAmount | 100 | REFERENCE | R05 section 08 | Ví dụ, không chốt danh sách sản phẩm. |
| TradeProduct | circuit_demo | ProductionDuration | 7 | REFERENCE | R05 section 08 |  |
| PriceProfile | tech_device_demo_sell | PriceAmount | 180 | REFERENCE | R05 section 08 | Ví dụ, không chốt danh sách sản phẩm. |
| TradeProduct | tech_device_demo | ProductionDuration | 15 | REFERENCE | R05 section 08 |  |
| DemandProfile | solo_base_demo | BasePotentialCustomers | 25 | REFERENCE | R05 section 08 |  |
| TradeCoopProfile | 2p_demo | CustomerDemandMultiplier | 1.36 | REFERENCE | R05 section 08 | 34/25 — không dùng 55 khách cũ. |
| PortRank | rank_demo_1 | RequiredRP | 0 | REFERENCE | R05 RP simulator | Ngưỡng thử nghiệm, chưa chốt |
| PortRank | rank_demo_2 | RequiredRP | 70 | REFERENCE | R05 RP simulator | Ngưỡng thử nghiệm, chưa chốt |
| PortRank | rank_demo_3 | RequiredRP | 150 | REFERENCE | R05 RP simulator | Ngưỡng thử nghiệm, chưa chốt |
| PortRank | rank_demo_4 | RequiredRP | 300 | REFERENCE | R05 RP simulator | Ngưỡng thử nghiệm, chưa chốt |
| PortRank | rank_demo_5 | RequiredRP | 500 | REFERENCE | R05 RP simulator | Ngưỡng thử nghiệm, chưa chốt |
| ChapterDefinition | ch01 | TargetPlaytimeMin | 90 | LOCKED | D-ECO-04 | Mục tiêu balance đã chọn, không điều kiện runtime; chỉ giữ đúng ngữ cảnh chapter. |
| ChapterDefinition | ch01 | TargetPlaytimeMax | 120 | LOCKED | D-ECO-04 | Mục tiêu balance đã chọn, không điều kiện runtime; chỉ giữ đúng ngữ cảnh chapter. |
| ChapterDefinition | ch01 | TargetExpeditionDurationMin | 240 | LOCKED | D-EXP-66 | Mục tiêu balance đã chọn, không điều kiện runtime; chỉ giữ đúng ngữ cảnh chapter. |
| ChapterDefinition | ch01 | TargetExpeditionDurationMax | 360 | LOCKED | D-EXP-66 | Mục tiêu balance đã chọn, không điều kiện runtime; chỉ giữ đúng ngữ cảnh chapter. |
| ChapterDefinition | ch02 | TargetPlaytimeMin | 120 | PROTOTYPE | CFG-08 proposal | Target, không gate. |
| ChapterDefinition | ch02 | TargetPlaytimeMax | 150 | PROTOTYPE | CFG-08 proposal | Target, không gate. |
| ChapterDefinition | ch02 | TargetExpeditionDurationMin | 300 | PROTOTYPE | CFG-08 proposal | Target, không gate. |
| ChapterDefinition | ch02 | TargetExpeditionDurationMax | 420 | PROTOTYPE | CFG-08 proposal | Target, không gate. |
| ChapterDefinition | ch03 | TargetPlaytimeMin | 150 | PROTOTYPE | CFG-08 proposal | Target, không gate. |
| ChapterDefinition | ch03 | TargetPlaytimeMax | 180 | PROTOTYPE | CFG-08 proposal | Target, không gate. |
| ChapterDefinition | ch03 | TargetExpeditionDurationMin | 360 | PROTOTYPE | CFG-08 proposal | Target, không gate. |
| ChapterDefinition | ch03 | TargetExpeditionDurationMax | 540 | PROTOTYPE | CFG-08 proposal | Target, không gate. |
| ChapterDefinition | ch04 | TargetPlaytimeMin | 150 | PROTOTYPE | CFG-08 proposal | Target, không gate. |
| ChapterDefinition | ch04 | TargetPlaytimeMax | 210 | PROTOTYPE | CFG-08 proposal | Target, không gate. |
| ChapterDefinition | ch04 | TargetExpeditionDurationMin | 480 | PROTOTYPE | CFG-08 proposal | Target, không gate. |
| ChapterDefinition | ch04 | TargetExpeditionDurationMax | 600 | PROTOTYPE | CFG-08 proposal | Target, không gate. |
| ChapterDefinition | ch05 | TargetPlaytimeMin | 210 | PROTOTYPE | CFG-08 proposal | Target, không gate. |
| ChapterDefinition | ch05 | TargetPlaytimeMax | 240 | PROTOTYPE | CFG-08 proposal | Target, không gate. |
| ChapterDefinition | ch05 | TargetExpeditionDurationMin | 600 | LOCKED | D-EXP-66 | Mục tiêu balance đã chọn, không điều kiện runtime; chỉ giữ đúng ngữ cảnh chapter. |
| ChapterDefinition | ch05 | TargetExpeditionDurationMax | 720 | LOCKED | D-EXP-66 | Mục tiêu balance đã chọn, không điều kiện runtime; chỉ giữ đúng ngữ cảnh chapter. |
| ModuleDefinition | airlock | InitialState | Operational | REFERENCE | GDD II.6.2; CFG-06 |  |
| ModuleDefinition | warehouse | InitialState | Operational | REFERENCE | GDD II.6.2; CFG-06 |  |
| ModuleDefinition | recovery | InitialState | Operational | REFERENCE | GDD II.6.2; CFG-06 |  |
| ModuleDefinition | anchor | InitialState | Damaged | REFERENCE | GDD II.6.2; CFG-06 |  |
| ModuleDefinition | workshop | InitialState | Damaged | REFERENCE | GDD II.6.2; CFG-06 |  |
| ModuleDefinition | comms | InitialState | Damaged | REFERENCE | GDD II.6.2; CFG-06 |  |
| ModuleDefinition | port | InitialState | Damaged | REFERENCE | GDD II.6.2; CFG-06 |  |
| ModuleDefinition | main_engine | InitialState | Damaged | REFERENCE | GDD II.6.2; CFG-06 |  |


## 16. Validation rule register

| Rule ID | Group | Severity | Handler | Requirement |
| --- | --- | --- | --- | --- |
| V-001 | CFG-01 | Error | unique_pk | ID duy nhất, immutable, không recycle; required type/range/nullable/enum đúng. |
| V-002 | CFG-01 | Error | valid_fk | Mọi FK/polymorphic ID/asset/localization required của row active tồn tại; không active row trỏ tới disabled mandatory. |
| V-003 | CFG-01 | Critical | locked_invariant | Không chỉnh luật LOCKED trái Decision Register; thay luật cần phê duyệt và schema/version change. |
| V-004 | CFG-01 | Error | override_conflict | Chỉ whitelist; đúng scope, exact row/field, deterministic ordering; trùng scope error; validate effective values. |
| V-005 | CFG-01 | Error | snapshot_integrity | Schema/version/hash hợp lệ; Sheets revision conflict không tự overwrite; publish chỉ khi validation green. |
| V-006 | CFG-01 | Error | curve_constraint | X unique sorted; Y finite; clamp/out-of-range; constraints per usage. |
| V-007 | CFG-02 | Error | oxy_rescue_constraints | Threshold, donor minimum, timer, dash iframe hợp lệ; solo no suffocation, 2P pause chỉ transfer >0. |
| V-008 | CFG-02 | Critical | expedition_settlement_once | Mỗi player secure/fail đúng một lần; không reentry, no Station before group end, không trùng deposit/loot. |
| V-009 | CFG-02 | Critical | inventory_invariants | Oxy unified, weight-only Cargo, giữ 1 unit khi fail, owned gear/warehouse/Tally không mất. |
| V-010 | CFG-03 | Critical | map_reachable | Anchors/mandatory objectives accessible và route về corridor không cần tool gate ngoài yêu cầu; fallback hợp lệ. |
| V-011 | CFG-03 | Critical | hazard_bypass | Đường chính có hazard phải có cách tránh hợp lệ không chịu damage bắt buộc. |
| V-012 | CFG-03 | Warning | spawn_coverage | Budget theo group, marker compatibility, cluster spacing, empty area, density/repetition; không nhân scale trùng. |
| V-013 | CFG-03 | Critical | night_optional | Không main-story dependency buộc Night Expedition-only content. |
| V-014 | CFG-04 | Critical | capture_possible | Loài bắt buộc có đường bắt với thiết bị khả dụng; HP=0 ưu tiên chết; damage không vô tình làm mất mọi capture path. |
| V-015 | CFG-04 | Warning | quality_unreachable | Ngưỡng HP/damage/curve làm sao cao không thể đạt; GD xác nhận nếu chủ đích. |
| V-016 | CFG-04 | Critical | boss_reachable | Boss solo khả thi, mọi phase có đường thoát/defeat, không bắt buộc gear chưa mở. |
| V-017 | CFG-04 | Critical | boss_story_recovery | Boss đã hạ không respawn; story token nếu mất có thể lấy lại, chống duplicate. |
| V-018 | CFG-04 | Warning | attack_avoidable | Telegraph, shape, player speed/dash, geometry và reaction time; không coi phép tính là playtest. |
| V-019 | CFG-04 | Error | equipment_invariants | Fixed4 slot, Tether infinite, Stasis damage0, refill limited đầu chuyến, không refill switch, không durability. |
| V-020 | CFG-04 | Error | mining_hard_gate | Below tier=0; tool tags/tier; simultaneous shared damage; one loot emission. |
| V-021 | CFG-05 | Error | item_values | Physical kg >0, fixed grams; qty integer; live specimen actual kg and quality per instance; no expiry. |
| V-022 | CFG-05 | Critical | recipe_cycle_exploit | Không vòng lặp tạo tài nguyên/Tally vô hạn trái thiết kế; check alternate inputs/cycles và lãi thực. |
| V-023 | CFG-05 | Critical | craft_atomic | Allocate cùng stock snapshot, không nguyên liệu trùng, không negative, idempotent, đúng scope. |
| V-024 | CFG-05 | Error | linear_upgrade | From->To contiguous, valid target absolute stats; đúng ownership, no toolbelt/warehouse cap upgrade. |
| V-025 | CFG-05 | Warning | unused_item_or_cost_jump | Item không nguồn/không nơi dùng, cost spike, chain depth, scarce inputs, auto-craft quest protection. |
| V-026 | CFG-06 | Critical | repair_dependency | Anchor/Workshop trước mở có nguồn raw; graph không vòng tròn; room và interaction reachable. |
| V-027 | CFG-06 | Critical | npc_unique | Rescue token duy nhất; NPC wake same group return, restore pod nếu fail, no duplicate. |
| V-028 | CFG-06 | Critical | mandatory_shop_part | Linh kiện bắt buộc không rank gate, không hết stock vĩnh viễn, đúng story, không fake source rare/boss. |
| V-029 | CFG-06 | Error | day_transition | Ready/sleep, tối trade XOR night, restock exactly once per day, không OS clock/rejoin. |
| V-030 | CFG-07 | Critical | menu_commitment | Quota sold+reserved<=menu, nguồn raw không dùng trùng; trừ once; unused loss100%, output carryover. |
| V-031 | CFG-07 | Critical | fabricator_queue | 1 job, FIFO valid requests; output/waste reserve; finish started on cancel; no sale/new job after close. |
| V-032 | CFG-07 | Error | cooling_waste | Heat thresholds sorted, resume achievable, waste per job<=capacity, no double heat add. |
| V-033 | CFG-07 | Critical | service_patience | Sequential requests; before main clock, after own; manual reject no penalties; accepted failures distinct. |
| V-034 | CFG-07 | Error | service_anchor_signal | Hull anchors count valid; diagnostics cues distinguishable; charge window valid. |
| V-035 | CFG-07 | Critical | revenue_once | Order/product/tip/service settled exactly once; report not double credit; fixed price/no coop speed boost. |
| V-036 | CFG-07 | Critical | rank_floor | RP minimum and positive demand floor; Highest Rank monotonic; no price change; no unlock loss. |
| V-037 | CFG-07 | Warning | trade_capacity | Patience vs feasible tasks, arrival vs machine/dock/player capacity, waste/idle/service/rate diagnostics. |
| V-038 | CFG-08 | Critical | progression_reachable | Reachability AND/OR + quantity and unique tokens; no mandatory day/count/rank artificial gate; positive recovery path. |
| V-039 | CFG-08 | Warning | economy_arbitrage | Shop buy-craft-trade net rate and stock effect vs expedition, not blanket forbid positive route. |
| V-040 | CFG-08 | Warning | campaign_target | Compare P10/P50/P90 and fail rate per skill/strategy/solo-coop; target deviation is not runtime gate. |
| V-041 | CFG-08 | Critical | save_network_atomic | Host transaction IDs, replay-safe, config snapshot pinned per activity, migration no silent deletion/duplication. |
| V-042 | CFG-08 | Error | required_tbd | Mọi field required của active production row có giá trị/asset; Prototype/Reference phải review, không mặc định publish. |


## 17. TBD Register

YES nghĩa là block release của phạm vi liên quan (không nhất thiết block tất cả prototype/Chapter khác); REVIEW cần soát quyết định nguồn, NO không blocker, POST_MVP chưa sản xuất.

| ID | Group | Topic | Blocking | Owner | Requirement |
| --- | --- | --- | --- | --- | --- |
| TBD-01 | CFG-01 | Schema implementation & sync | YES | Dev/GD | Finalize names, typed polymorphic refs, API, revision conflict flow, sheet column mapping, publish/importer. |
| TBD-02 | CFG-01 | Save / config migration | YES | Dev | Version manifest/hash, ID migration, schema compatibility, old save restore, host disconnect. |
| TBD-03 | CFG-02 | Movement tuning | YES | GD/Dev | Greybox speed, acceleration, brake, wall slide, corner correction, dash timing and i-frame; no separate HP/stamina. |
| TBD-04 | CFG-02 | Oxygen warning transcript | REVIEW | GD | D-EXP-05 latest checkpoint Basic Warning; old conflicting summary estimated threshold; confirm only if needed before final acceptance. |
| TBD-05 | CFG-02 | Survival recovery | YES | GD | Oxy capacity per level, sink, cache count/amount, consumable cap, share threshold, tow/recall values, extraction while suffocating and rescue timer. |
| TBD-06 | CFG-02 | Failure & reconnect | YES | Dev/GD | Keep-one UI selection/timeout, failed all-team settlement, disconnect/rejoin and owned/new gear cases. |
| TBD-07 | CFG-03 | Layout & anchor geometry | YES | GD/Art/Dev | Chunk templates and anchors, corridor shape, passage clearance, branch paths, fallback maps, grid greybox. |
| TBD-08 | CFG-03 | Spawn population & distribution | YES | GD | Per zone/day/night content pool, coverage, min/max, rare depths, per-group coop, occupancy, risk/reward. |
| TBD-09 | CFG-03 | Hazards | YES | GD/Art | Hazard types, damage, warning, geometry and bypass verification, opportunities. |
| TBD-10 | CFG-03 | Map UI | NO | GD/UX | Reveal radius, minimap scale, icons, manual pin, accessibility. |
| TBD-11 | CFG-04 | Creature roster/art scope | YES | GD/Art | 4 prototype species reference; exact MVP species, full 15 species content, habitat, attacks, stats/weight/AI. |
| TBD-12 | CFG-04 | Capture balance | YES | GD | Per-method eligibility curve/power/tier and damage, tracking time, grace, one owner/co-op claim, cargo full outcome. Validate no unintended kill and quality thresholds. |
| TBD-13 | CFG-04 | Equipment roster & levels | YES | GD/Art | Stats, ammo capacities & drops, unlocks, weapon concept Containment Gun/Plasma Rifle not approved scope, tool durability disabled. |
| TBD-14 | CFG-04 | Stasis & hit reaction | YES | GD | Duration/resistance/immunity, exact hit reaction by attack, i-frame/knockback/interrupt. |
| TBD-15 | CFG-04 | Boss mechanics & art | YES | GD/Art/Dev | Scrapmaw old harpoon/core mechanics not final; define phases, parts, defeat, reset delay, boss loot and all future bosses; no visible HP. |
| TBD-16 | CFG-04 | Field equipment ownership | YES | GD/Dev | Swap/duplicate/transfer, found gear level, keep-one eligibility, shared unlock on successful discovery, ammo instance. |
| TBD-17 | CFG-05 | Item and kg catalog | YES | GD/Art | Final item IDs/tags, actual kg, icon, internal value, stack metadata, sources/uses, live/dead distinct. |
| TBD-18 | CFG-05 | Loot and recipes | YES | GD | Per-node/creature/containers loot probabilities, quantity, recipes, alternate material allocation, depth and quality value balance. |
| TBD-19 | CFG-05 | Upgrade spine | YES | GD | Per-level absolute stat/cost/reachability, shared suit and personal gear, linear; Cargo kg no Khối. |
| TBD-20 | CFG-06 | Station greybox | YES | GD/Art | Room layout, paths, interactions, visuals, initial module dependencies, optional room scope. |
| TBD-21 | CFG-06 | NPC & repair costs | YES | GD/Art | Exact rescue maps/anchors, role mappings, dialogue, repair costs and visuals. NPC wakes same day. |
| TBD-22 | CFG-06 | Shop & engine stages | YES | GD | Prices, stock per day, catalog, required story milestones, part IDs for stages 2–5; final crafted part source check. No mandatory rank. |
| TBD-23 | CFG-07 | Trade products and ships | YES | GD/Art | Exact catalog, recipe, fixed price, production duration, heat/waste, merchant pool, anchors and patience. |
| TBD-24 | CFG-07 | Trade timing and pressure | YES | GD | Arrival curve, demand 25/34 refs, ±15%, 300/225 refs, dock cycle, late-order cutoff, menu/output limits. |
| TBD-25 | CFG-07 | Seven activity tuning | YES | GD/UX | Playable greybox for all 7, heat/waste distinction, reset probability, charge window, repair targets, diagnostic cues. |
| TBD-26 | CFG-07 | Service accept/fail semantics | YES | GD/UX | Confirm offered/accepted UI, accepted abort vs decline, pre-service timeout, RP costs, sequential counts, tip formula. |
| TBD-27 | CFG-07 | Hard closing and output | YES | Dev/GD | Finalize active job into warehouse, storage return overflow, stock/waste reservation release, settlement and rejoin. |
| TBD-28 | CFG-07 | Reputation | YES | GD | Rank thresholds, demand floor, reward/penalty, Highest vs Current, activity progression and tutorial trigger. |
| TBD-29 | CFG-07 | Crew post-MVP | POST_MVP | GD/Dev | Recruitment, training, AI/task priority, slot progression, salary/debt repayment priority, exact data. |
| TBD-30 | CFG-08 | Economy calibration | YES | GD | Actual budgets by ItemID & Tally for 5 chapters, chapter durations, skill/strategy, co-op speed advantage, optional upgrades vs mandatory. |
| TBD-31 | CFG-08 | Story gates | YES | GD | Confirm full story milestone and reward graph after changed engine/rank/phase rules; no min days/trade repetitions. |
| TBD-32 | CFG-08 | Simulation & telemetry | YES | GD/Dev | Implement real event/campaign simulator, calibrated behavior, seed sets, measure playtest; no fake results from prototypes. |
| TBD-33 | CFG-08 | Content coverage & release | YES | GD/Art/Dev | Mark active content and Art dependency, confirm asset IDs; schema supports whole game but production rows for Chapter1 first. |


## 18. Source manifest và kiểm tra

Handover gốc không bị chỉnh sửa. SourceManifest.csv liệt kê file và SHA256 để đối chiếu; không bao gồm tài liệu ngoài dự án. Kết quả kiểm tra dưới đây chỉ là static schema integrity, không xác nhận mọi rule gameplay đúng hoặc chạy game/mô phỏng.

| Path | Bytes | SHA256 |
| --- | --- | --- |
| 06-Expedition-Detailed-Design.md | 26409 | a030ad475a5b1240d3e3b0d6010b61b2225286fe5138ed2b5c9c1abb279f79a0 |
| Original-Sources/The-Novent-Tong-Hop-2.md | 52502 | c36a66b60592708fa543b85f12737126ff2e11928a1b35efe668a103e0a1d283 |
| Original-Sources/The-Novent-tong-hop-1.md | 255268 | f11d91ec5d72e25fa1891971998cd596b67cd46e487c50e226cdb8717e083e99 |
| README.md | 2088 | 37c82f9b851d24153569843a449505ce0db6278b948024eaf2c2373e1ff27eeb |
| Research/01-Game-Foundation.html | 27116 | fcdd647b81aa6d8280e905f23f94a8a538326f702faf1d3e4bad55d9fab2d93b |
| Research/02-Core-Gameplay-Daily-Loop.html | 14202 | e04916b1738d3a74e19de84e10584774c80a7918510b74d38b87e65a108646e1 |
| Research/03-Expedition-Core-Direction.html | 11538 | a56afc3196c2669434233045ef1e033052bca0eeeea1ce5544deeb42c93f9590 |
| Research/04-Station-Core-Direction.html | 11046 | 4aa14d862d4cb59fedff357a506d7780bb9421d830abcc88e80a0de0340c9c6d |
| Research/05-Trade-Hour-Core-Design.html | 73655 | 49dd25b6e592213fe6e631c60ee77ec921d5f0970503c2fc480b5b3eb95b1009 |
| Research/06-Expedition-Detailed-Design.html | 32552 | 84e3c32baa5518c2a91b1f20f2c882092254d601a1231c6074c3160f67d21fa2 |
| Research/The-Novent-R01-Game-Foundation.md | 16664 | c4b65ff39fc4d3aa66abc8aa63158ca60391967e6990928ad76fb5774a5e3320 |
| Research/index.html | 3787 | a80cd777d174422a68424c764d9cd76d3055eaf9e6d294230c1ab9d45075819d |
| The-Novent-Prompt-Handover.md | 6616 | c688053d1772b222d8a5452a641a84cc9e61e52727a79fc800420c65b40e40ed |


- PASS | Unique tables
- PASS | Unique fields per table
- PASS | Exactly one matching primary key per table
- PASS | All declared foreign key targets exist
- PASS | All field statuses valid
- PASS | All typed defaults parse; enums match allowed set
- PASS | Reference fixtures map to actual fields; unmatched: []
- PASS | Unique reference cell addresses
- PASS | Unique decision IDs
- PASS | 69 Expedition, 36 Trade, 9 Station, 4 Economy decisions
- PASS | Unique validation and TBD IDs


**Quy mô:** 130 bảng, 1365 fields, 145 bản ghi decision/directive/proposal, 175 giá trị/target tham chiếu, 42 validation rules, 33 nhóm TBD.


### Giới hạn của bản bàn giao

Đây là master specification và seed schema, chưa phải config đầy đủ giá trị production. Các field label, tên bảng, default kỹ thuật, override, state contract và phân bổ prototype là đề xuất triển khai có thể cần Dev/GD review. Các ước lượng số trị không được xác nhận playtest; simulator ở mức thiết kế, chưa có code hoặc output thực. Không tạo/sửa Google Sheets thật, không triển khai Unity/Editor, không chỉnh Handover hay GDD.
