# Bộ số thử chương 1 (GD-087)

Số để dựng và chơi thử chương 1. Mỗi dòng có cột Status: LOCKED, PROTOTYPE, REFERENCE giữ theo gói bàn giao 22/12, PROPOSED là số GDM đặt ngày 23/12/2026. Lead mới duyệt hướng (D-GDD-01, 02, 05), chưa duyệt từng con số PROPOSED.

## Sửa số thế nào

1. Sửa CSV ở đây. Dấu thập phân là dấu chấm, không dùng dấu phẩy trong ô.
2. Chạy `node projects/game-moi/sim/chuong-1.mjs --ra projects/game-moi/tools/ket-qua/sim-chuong-1.md`. Mục 1 của bản in phải ghi "Không lỗi".
3. Chạy `node projects/game-moi/tools/dong-bo-chuong-1.mjs` để chép sang `vat-pham.md`, `kinh-te-tien-trinh.md` và các tab Recipe, Salvage, ITEM LIST, Shop.
4. Sửa tay phần chữ có nhắc số ở `combat-driftlife.md`, `map.md`, `tram-va-cang.md`, tab Enemy, Customer, Upgrade, Balance Sheet.

## File

| File | Nội dung | Cột thêm ngoài FieldRegistry |
|---|---|---|
| `ItemDefinition.csv` | Tên, kg | |
| `ResourceNode.csv`, `LootGroup.csv`, `LootEntry.csv` | Độ bền, dụng cụ, bảng rơi | `Kind`, `OpenHoldDuration`: node gộp chung với hòm |
| `SpawnEntry.csv` | Tỷ lệ node theo loại chunk, loài theo khu, ban ngày | `ChunkType` |
| `FirstTripNode.csv` | Chỗ nhặt và đồ rơi cố định của chuyến đầu (map.md 2.4.1). `LootFixed`: `ItemID:số`, cách nhau bằng dấu chấm phẩy. Kiểm bằng `tools/kiem-chuyen-dau.mjs` | bảng mới (GD-166), chưa vào registry |
| `CreatureStats.csv` | HP, kg, số con, tầm và góc nhìn | `MinGroupSize`, `MaxGroupSize`, `DetectionRadius`, `DetectionAngle`, `GroupFleeEnabled`: gốc ở bảng spawn và cảm nhận |
| `CreatureDefinition.csv` | Nối một loài với các hồ sơ bên dưới. `AttackSetID` trống là loài không có đòn | |
| `CreatureMovement.csv` | Tốc độ, gia tốc, xoay của 4 loài và Scrapmaw pha 2 | |
| `AIProfile.csv` | Phát hiện, đuổi, bỏ đuổi, chạy trốn | `AggroTrigger`: `None`, `OnSight`, `OnDamaged`. `DisengageFrom`: `Target` (cách người chơi), `Anchor` (cách điểm neo). `PatrolRadius` |
| `CreatureSlow.csv` | Hệ số tốc độ khi trúng đòn, yếu máu, bị kéo. Các hệ số nhân nhau, có sàn. Đổi mô phỏng | bảng mới (đợt 26), chưa vào registry |
| `FloatProfile.csv`, `FloatRule.csv` | Trôi và dập dềnh của từng loại vật, luật chung. Chỉ là hình, trừ `DropSpeed` và `DropDriftTime` | bảng mới (đợt 26), chưa vào registry |
| `SpaceMood.csv`, `SpaceZoneTint.csv` | Màu nền, sao, tinh vân, bụi, sương lớp sâu, tối mép màn theo khoảng cách thẳng tới cửa khí Ember (u), và màu phụ của tám vùng. Giữa hai mốc nội suy thẳng. Chỉ là hình. Nạp lại trang là thấy | bảng mới (GD-113), chưa vào registry |
| `RecoilProfile.csv` | Giật lùi khi bắn, mỗi trang bị một dòng. `PushSpeed`, `MovingFactor`, `HazardMargin` đổi mô phỏng, còn lại chỉ là hình. Lùi được `PushSpeed² / (2 x độ hãm 12)` u | bảng mới (đợt 26), chưa vào registry |
| `VfxProfile.csv` | Hiệu ứng (GD-121), mỗi dòng một lớp của một hiệu ứng. Chỉ là hình. `Event` là sự kiện của game (`gear:shot`...) hoặc trạng thái đọc mỗi khung (`beam:hold`, `gear:empty`...). `SourceID`, `Result` trống là nhận mọi món, mọi kết quả. `Beat`: `Windup`, `Peak`, `Fade`. `Anchor`: `Muzzle` đầu nòng, `Target` chỗ tới, `Path` nối hai chỗ. `Shape` có sẵn ở `greybox-web/src/render/vfx.mjs`. `Count` là số hạt một lần, với trạng thái kéo dài là số hạt mỗi giây. `DirectionDeg` 0 là theo hướng bắn, 180 là bắn ngược. `Size`, `SizeEnd` tính bằng u, `Speed` u/s, `SpinDegPerSec` là tốc độ xoay hướng văng của trạng thái kéo dài, `ColorRamp` đi từ lúc sinh tới lúc tàn, ngăn bằng `\|`. `LightRadius` là bán kính sáng (u) gửi cho lớp ánh sáng GD-120. Xem thử: `greybox-web/xem-vfx.html` | bảng mới (GD-121), chưa vào registry |
| `PopulationProfile.csv` | Đàn và báo động đàn. Số con ở `CreatureStats.csv` | |
| `AttackPattern.csv`, `AttackSet.csv` | Đòn của 4 loài và Scrapmaw, và bộ đòn | |
| `HitReaction.csv` | Người chơi trúng đòn: đẩy lùi, mất điều khiển, miễn sát thương, thao tác bị ngắt | |
| `CaptureProfile.csv`, `StasisProfile.csv` | Bắt sống, Tê liệt | `ResistanceAtZeroHP`: đầu cuối của đường cong kháng, kháng đi thẳng từ đầy HP tới 0 |
| `EquipmentLevelStats.csv`, `MiningToolStats.csv` | Chỉ số cấp 1 và 2 | `AmmoCapacity`, `AmmoPickupAmount`, `EquipmentID`, `Level` |
| `Ingredient.csv` | Vật liệu mọi công thức, sửa khoang, nâng cấp | `Use` |
| `TradeProduct.csv` | Giá, giây chế, nhiệt, chất thải | `PriceBase`, `PriceDead`, `PriceStar1` đến `PriceStar3`: thay `PriceProfileID` |
| `UpgradeLevel.csv`, `ShopEntry.csv` | Giá nâng cấp, hàng Shop | `PriceAmount`, `TargetID`, `Effect` |
| `ThamSoDon.csv` | Tham số bảng một hàng, dạng dài: Table, RowID, Field, Value | `VulnerableDurationA`, `VulnerableDurationB`, `AttackInterval`, `OxyDamage`, `BaitInterval`, `PartCount`, `HitboxRadius` của boss, `MaxTipRatio` (25% giá, thay số Tally cố định của `MaxTipPerOrder`), `ServiceDuration` (chỉ cho sim) |
| `OxygenDistance.csv` | Hệ số nhân hao Oxy nền theo quãng cách thẳng tới cửa khí Ember (u). Giữa hai mốc nối thẳng, ngoài hai đầu giữ nguyên. Map nhánh luôn là 1. Luật ở nguoi-choi.md 2.2 | bảng mới (GD-179), chưa vào registry |
| `PlayerBehavior.csv` | Hồ sơ người chơi giả định của sim. Không đưa vào game | |

### Quy ước của các bảng Driftlife và Scrapmaw

- Số lấy từ `gdd/he-thong/combat-driftlife.md`, mục nguồn ở cột `Source`. `Status` là nhãn của số lấy từ GDD. Cột có tên trong `ProposedFields` là số tạm PROPOSED, chưa duyệt.
- Ô không dùng để trống. Danh sách trong ô ngăn bằng `|`.
- `KnockbackForce` là vận tốc đẩy u/s, giữ trong `KnockbackDuration` giây. FieldRegistry đang ghi đơn vị "engine force", bản web và bộ số này dùng u/s.
- `Cooldown` tính từ lúc hết pha Hồi. Ba đòn của Scrapmaw để trống `Cooldown`: nhịp ra đòn theo `BossPhase.AttackInterval`, tính từ đầu đòn này tới đầu đòn sau, phòng phóng điện theo `BossPhase.BaitInterval`.
- `DetectionRadius`, `DetectionAngle`, `GroupFleeEnabled` chỉ nằm ở `CreatureStats.csv`.
- Bộ đòn của Scrapmaw (GD-148) nằm ở các dòng `BS-1-P1-N3`, `BS-1-P1-N2`, `BS-1-P1-N1` (số neo còn lại) `BS-1-P2-LOI`, `BS-1-P2-LOI-NUA` (lõi còn từ nửa trở xuống), `BS-1-XT` (độ bền xúc tu) và `BS-1-LOI-NAC` (cửa sổ, nấc rạn) của `ThamSoDon.csv`. Cột thêm ngoài FieldRegistry: `CrackStages` (số nấc rạn của lõi), `FollowUpAttackSetID` (đòn nối, đánh hết theo thứ tự), `ClosingAttackSetID` (đòn khép sau khi vỏ khép). Luật lộ lõi mới (GD-164) thêm `WallStopGap`, `BackstepRun`, `BackstepSpeed` ở `AttackPattern.csv` (khoảng hãm trước vách, đà tối thiểu và tốc độ lùi lấy đà của cú lao) `VulnerableDuration` của `BS-1-LOI-NAC` (giây lộ lõi), và `ReboundDistance`, `ReboundDuration` của `BS-1-P2` (dội ngược sau cú đâm). `RetryTelegraphStep`, `RetryTelegraphMax` của `BossDefinition` `BS-1` là phần cộng vào thời gian báo sau mỗi lần thua. Hàng `VulnerableDurationA`, `VulnerableDurationB`, bộ `scrapmaw_p2_follow`, `scrapmaw_p2_follow_2` chỉ còn cho tới khi mã đổi theo luật mới. Sát thương chỉ ở `AttackPattern.csv`. Kiểm số bằng `sim/scrapmaw.mjs`.

## Trước khi nhập vào Master Config

Bộ này đủ số để cân bằng, chưa đủ trường để publish. Dev hoặc gd-tech phải bổ sung:

- Trường bắt buộc không phải số cân bằng: icon, prefab, tag, `StackMode`, `UsageProfileID`, `ProductPrefabID`, `DamageVisualThresholds`, `DisplayOrder`.
- Tách bảng gộp: giá sang `PriceProfile`, đường cong kháng sang bảng curve, hòm ra khỏi `ResourceNode`.
- Bảng chưa có dòng nào: Milestone, Quest, Condition (TBD-C1-01), Shape map và spawn ban đêm (TBD-C1-02), tham số riêng của Recharging, Hull Repair, Diagnostics (TBD-C1-06).
