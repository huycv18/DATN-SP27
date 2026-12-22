# Bộ số thử chương 1 (GD-087)

Số để dựng và chơi thử chương 1. Mỗi dòng có cột Status: LOCKED, PROTOTYPE, REFERENCE giữ theo gói bàn giao 22/12, PROPOSED là số GDM đặt ngày 23/12/2026. Lead mới duyệt hướng (D-GDD-01, 02, 05), chưa duyệt từng con số PROPOSED.

## Sửa số thế nào

1. Sửa CSV ở đây. Dấu thập phân là dấu chấm, không dùng dấu phẩy trong ô.
2. Chạy `node projects/game-moi/sim/chuong-1.mjs --lan 400 --ra projects/game-moi/tools/ket-qua/sim-chuong-1.md`. Mục 1 của bản in phải ghi "Không lỗi".
3. Chạy `node projects/game-moi/tools/dong-bo-chuong-1.mjs` để chép sang `vat-pham.md`, `kinh-te-tien-trinh.md` và các tab Recipe, Salvage, ITEM LIST, Shop.
4. Sửa tay phần chữ có nhắc số ở `combat-driftlife.md`, `map.md`, `tram-va-cang.md`, tab Enemy, Customer, Upgrade, Balance Sheet.

## File

| File | Nội dung | Cột thêm ngoài FieldRegistry |
|---|---|---|
| `ItemDefinition.csv` | Tên, kg | |
| `ResourceNode.csv`, `LootGroup.csv`, `LootEntry.csv` | Độ bền, dụng cụ, bảng rơi | `Kind`, `OpenHoldDuration`: node gộp chung với hòm |
| `SpawnEntry.csv` | Tỷ lệ node theo loại chunk, loài theo khu, ban ngày | `ChunkType` |
| `CreatureStats.csv` | HP, kg, số con, tầm và góc nhìn | `MinGroupSize`, `MaxGroupSize`, `DetectionRadius`, `DetectionAngle`, `GroupFleeEnabled`: gốc ở bảng spawn và cảm nhận |
| `CaptureProfile.csv`, `StasisProfile.csv` | Bắt sống, Tê liệt | `ResistanceAtZeroHP`: đầu cuối của đường cong kháng, kháng đi thẳng từ đầy HP tới 0 |
| `EquipmentLevelStats.csv`, `MiningToolStats.csv` | Chỉ số cấp 1 và 2 | `AmmoCapacity`, `AmmoPickupAmount`, `EquipmentID`, `Level` |
| `Ingredient.csv` | Vật liệu mọi công thức, sửa khoang, nâng cấp | `Use` |
| `TradeProduct.csv` | Giá, giây chế, nhiệt, chất thải | `PriceBase`, `PriceDead`, `PriceStar1` đến `PriceStar3`: thay `PriceProfileID` |
| `UpgradeLevel.csv`, `ShopEntry.csv` | Giá nâng cấp, hàng Shop | `PriceAmount`, `TargetID`, `Effect` |
| `ThamSoDon.csv` | Tham số bảng một hàng, dạng dài: Table, RowID, Field, Value | `VulnerableDurationA`, `VulnerableDurationB`, `AttackInterval`, `OxyDamage`, `BaitInterval` của boss, `MaxTipRatio` (25% giá, thay số Tally cố định của `MaxTipPerOrder`), `ServiceDuration` (chỉ cho sim) |
| `PlayerBehavior.csv` | Hồ sơ người chơi giả định của sim. Không đưa vào game | |

## Trước khi nhập vào Master Config

Bộ này đủ số để cân bằng, chưa đủ trường để publish. Dev hoặc gd-tech phải bổ sung:

- Trường bắt buộc không phải số cân bằng: icon, prefab, tag, `StackMode`, `UsageProfileID`, `ProductPrefabID`, `HitboxRadius`, `CollisionRadius`, `DamageVisualThresholds`, `DisplayOrder`.
- Tách bảng gộp: giá sang `PriceProfile`, đường cong kháng sang bảng curve, hòm ra khỏi `ResourceNode`, đòn boss sang bảng attack.
- Bảng chưa có dòng nào: Milestone, Quest, Condition (TBD-C1-01), Shape map và spawn ban đêm (TBD-C1-02), tham số riêng của Recharging, Hull Repair, Diagnostics (TBD-C1-06).
