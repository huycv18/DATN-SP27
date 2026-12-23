# Greybox web: chơi một mình trọn vòng

Người giữ: Tech Lead. Ngày: 2026-12-23. Nối tiếp [KIEN-TRUC.md](KIEN-TRUC.md), luật chung ở file đó vẫn áp dụng.

Lead, 2026-12-23: "tôi cần Greybox này có thể có được các tính năng cơ bản, đủ để chơi 1 mình đã. giúp tôi thêm tính năng trước" và "Thêm tính năng camera để có thể setup được góc quan sát". Hai lời này thay dòng "Không làm: combat, AI, kinh tế, cảng, lưu game" ở tài liệu cũ. Vẫn không làm: co-op, âm thanh, art hoàn chỉnh, nội dung ngoài chương 1.

## Mục tiêu

Một người mở trang, bấm Chơi, và đi hết vòng: ra ngoài lấy đồ và bắt Driftlife, về trạm sửa và chế, bán hàng lấy Tally, nâng cấp, đi tiếp cho tới khi lắp xong động cơ giai đoạn 1. Tắt trang mở lại vẫn còn.

| Đợt | Có gì | Người chơi làm được |
|---|---|---|
| 0 | Camera chỉnh góc | Xoay, nghiêng, phóng to nhỏ, lưu góc |
| A | Trang bị, bắn và bắt, 4 loài Driftlife, khai thác bằng dụng cụ, Cargo thật, trạm dạng menu, ngày và pha, sửa khoang, Xưởng, lưu game | Đi chuyến, mang đồ về, sửa trạm, cứu Ingrid và Linh |
| B | Giờ giao thương, Tally, Shop, nâng cấp tốn Tally | Bán hàng, mua, mạnh lên |
| C | Scrapmaw, động cơ giai đoạn 1, Night Expedition | Đóng chương 1 |

**Làm liền ba đợt A, B, C, không dừng chờ** (Lead chốt 2026-12-23 ở phiên GDM: "Làm liền ba đợt"). Đợt nào chơi được thì gd-qa chấm song song, Dev làm tiếp. Dev xong sớm thì viết trước module đợt sau với `ctx` giả.

Thứ tự: đợt 0 camera, rìa map mở (`KIEN-TRUC.md` mục "Rìa map mở"), rồi đợt A.

## Hai chế độ

| Chế độ | Vào bằng | `ctx.game` |
|---|---|---|
| Chơi | Màn mở đầu, nút Chơi mới hoặc Chơi tiếp, hoặc `?choi=1` | Có |
| Bay thử | Nút Bay thử, hoặc `?map=...`, `?xem=map` | `null` |

Bay thử giữ y như mốc 1 đến 3, để số đo đường bay còn so được. Mọi phần mới chỉ chạy khi `ctx.game` khác null. Toàn bộ test đang có phải vẫn đạt mà không sửa phép thử. Phím 1, 2, 3 mở cửa chỉ còn ở Bay thử.

## Đợt 0: camera chỉnh góc (Dev 1)

Thay công thức chiếu cố định bằng công thức có góc. `S = 1080 / (2 * size)`, `a` là góc xoay, `b` là góc nghiêng, `C` là tâm nhìn:

- `sx = 960 + S * (dx * cos a - dz * sin a)`
- `sy = 540 - S * sin b * (dx * sin a + dz * cos a) - S * cos b * h`
- W là `(sin a, cos a)`, D là `(cos a, -sin a)`.

Với a = 45, b = 45, size 5 phải ra đúng số cũ (76,4, 54, 76,4).

| Việc | Cách làm |
|---|---|
| Mở bảng camera | Phím C. Ba thanh kéo: xoay 0 đến 360 độ, nghiêng 20 đến 90 độ, cỡ khung 3 đến 20. Hiện số để ghi lại |
| Chỉnh nhanh khi bảng mở | Giữ chuột phải kéo để xoay và nghiêng, con lăn để phóng |
| Nút có sẵn | Mặc định (45, 45, 5), Nhìn từ trên, và 3 ô lưu góc riêng. Lưu ở trình duyệt, mở lại trang vẫn còn |
| Ngắm và phím bay | Luôn theo màn hình đang nhìn |
| Vẽ khối | Mặt bên thấy được và thứ tự trước sau phải tính theo góc, không cứng ở mặt -X và -Z |
| Minimap, World Map | Xoay theo góc camera. Dev 4 đọc `ctx.camera.yawDeg` |
| Lớp nền, bóng | Parallax dùng phép chiếu mới. Sprite nướng sẵn thì nướng lại khi dừng kéo |

Chỉ đổi cách nhìn: cùng chuỗi `moveX, moveZ, aimX, aimZ` thì mô phỏng ra cùng kết quả ở mọi góc. Mặc định của game vẫn là (45, 45, 0) LOCKED. Ảnh sprite vẽ cho góc 45, 45 sẽ trông lệch ở góc khác, hiện một dòng nhắc trong bảng camera.

## Dữ liệu

- Nguồn là `../config/chuong-1/*.csv`, đọc thẳng, không chép sang file khác. Dev 4 viết `src/data/chuong-1.mjs`: hàm thuần nhận chữ của từng file, trả `ctx.c1`. Trang web dùng `fetch`, test đọc từ đĩa.
- Số chưa có trong CSV mà GDD có (tốc độ, đòn của 4 loài: `combat-driftlife.md` 3.4, 3.5, 3.6, đòn Scrapmaw 2.12): để trong `so-tam.mjs` của module dùng nó, mỗi số ghi mục nguồn.
- GDD ghi TBD: đặt số tạm cũng ở `so-tam.mjs`, ghi `TẠM`, liệt kê trong báo cáo để Tech Lead chuyển GDM.

### Số của Driftlife (GD-097)

gd-combat ghi vào `config/chuong-1/`, tên bảng và cột theo FieldRegistry để Unity dùng chung. Tech Lead duyệt 2026-12-23. Dev 3 đọc các file này, chưa có thì `src/creature/so-tam.mjs` dùng đúng tên cột.

| File | Nội dung |
|---|---|
| `CreatureDefinition.csv` | Nối một loài với các hồ sơ bên dưới |
| `CreatureMovement.csv` | Tốc độ, gia tốc, xoay |
| `AIProfile.csv` | Module hành vi, đuổi, bỏ đuổi, chạy trốn |
| `PopulationProfile.csv` | Đàn và báo động đàn |
| `AttackPattern.csv`, `AttackSet.csv` | Đòn, và loài nào có đòn nào |
| `HitReaction.csv` | Đẩy lùi, choáng, miễn sát thương, thao tác bị ngắt |
| `CreatureStats.csv` | Thêm `HitboxRadius`, `CollisionRadius` |

- Cột ngoài registry: `AggroTrigger` (`None`, `OnSight`, `OnDamaged`), `DisengageFrom` (`Target`, `Anchor`), `PatrolRadius`, `ProposedFields`.
- Ô không dùng để trống. Danh sách trong ô ngăn bằng `|`. Không có dấu phẩy trong ô.
- `Cooldown` tính từ lúc hết pha hồi. `KnockbackForce` trong bản web là vận tốc đẩy u/s.

## Module, chủ và nhánh `ctx`

| Module | Chủ | File | Nhánh |
|---|---|---|---|
| Trang bị, bắn, bắt, khai thác, Cargo | Dev 2 | `src/gear/`, `test/trang-bi.test.mjs` | `gear`, `cargo`, `drops` |
| Driftlife, node có độ bền, bảng rơi, Scrapmaw | Dev 3 | `src/creature/`, thêm trong `src/map/`, `test/driftlife.test.mjs` | `creatures`, `boss` |
| Trạm, ngày, kho, sửa, chế, nâng cấp, Shop, mốc, lưu | Dev 4 | `src/game/`, `src/data/`, `src/tools/tram.mjs`, `test/tram.test.mjs`, `test/choi.test.mjs`, `test/choi-lai.test.mjs`, `test/choi-chuong.mjs` | `game`, `c1` |
| Giờ giao thương | Dev 2 (đợt B) | `src/trade/`, `test/giao-thuong.test.mjs` | `trade` |
| Vẽ mọi thứ trên trừ cảng, input, thứ tự bước | Dev 1 | File đang giữ | `input`, `camera` |
| Vẽ cảng | Dev 5 | `src/render/cang.mjs` | |

`MODULE_ORDER`: params, game, map, hazard, gear, creature, player, trade, metrics. `world.step` xét `ctx.game.where`: `trip` chạy như thường (bỏ trade), `port` chỉ chạy trade và metrics, `station` không chạy gì.

| Nhánh | Nội dung |
|---|---|
| `gear` | `{ slots: [id x 4], active, cooldown, ammo: { id: n }, beam: { state, targetId, progress, grace }, mining: { nodeId }, notice }`. `beam.state`: `idle, holding, slipping`. `notice` là lý do ngắn: chưa đủ yếu, cần Tether cấp 2, cần Drill bậc 2, đầy kg |
| `cargo` | `{ kg, capKg, stacks: [{ itemId, qty, unitKg }], specimens: [{ uid, speciesId, live, star, kg }] }`. `trip.cargoKg` luôn bằng `cargo.kg` |
| `drops` | `[{ id, scene, x, z, stack hoặc specimen }]`. Nằm tới hết chuyến |
| `creatures` | Sinh vật ở cảnh đang đứng: `{ id, groupId, speciesId, x, z, vx, vz, faceDeg, radius, hp, maxHp, kg, state, stasisTime, attack }`. `state`: `drift, alert, attack, flee, return, stasis, held`. `attack`: `{ name, phase, t, shape, x, z, dirDeg, range, radius }`, `phase`: `telegraph, active, recover`. Khác với `map.creatures[]`, là điểm sinh |
| `map.nodes[]` thêm | `durability, maxDurability, toolTag, toolTier, loot: [{ itemId, qty }]`. `loot` quay sẵn lúc dựng map bằng luồng riêng của map |
| `map.portals[]` thêm | `locked, lockedText` |
| `game` | `{ version, saveSeed, day, phase, where, tripIndex, tally, storage: { items, specimens }, rooms, milestones, blueprints, equipment: { id: level }, suit: { oxygen, cargo, thruster, suit }, loadout, bottles, rp, shopStock, flags, lastResult }`. `phase`: `morning, afternoon, evening, sleep` |
| `trade` | `{ state, time, player, docks[3], queue, fab, counter[3], stash, hand, heat, waste, orders, report }`. `state`: `menu, open, report` |

| Sự kiện | Ai phát | Dữ liệu | Ai xử |
|---|---|---|---|
| `creature:damage` | Dev 2 | `{ id, amount, source }` | Dev 3 trừ HP ngay |
| `creature:stasis` | Dev 2 | `{ id, seconds }` | Dev 3 |
| `creature:held` | Dev 2 | `{ id, held }` | Dev 3 đổi cách di chuyển |
| `creature:captured` | Dev 2 | `{ id }` | Dev 3 gỡ khỏi map |
| `creature:died` | Dev 3 | `{ id, speciesId, kg, x, z }` | Dev 2 tạo `drops` mẫu chết |
| `creature:hit` | Dev 3 | Cùng dạng `hazard:hit`, `type` là mã đòn | Dev 2 áp vào người, nhân `SuitStats.CombatOxyDamageMultiplier` |
| `node:damage` | Dev 2 | `{ nodeId, amount }` | Dev 3 trừ độ bền, về 0 thì phát `node:done` |
| `node:done` | Dev 2 (giữ E), Dev 3 (vỡ) | `{ nodeId }` | Dev 2 đưa `loot` vào Cargo (phế liệu rời) hoặc thả ra `drops` |
| `portal:lock` | Dev 4 | `{ id, locked, text }` | Dev 3 |
| `boss:down` | Dev 3 | `{ id }` | Dev 4 ghi mốc, Dev 3 mở D3 |
| `game:launch`, `game:changed` | Dev 4 | `{ night }`, `{}` | |
| `trade:start`, `trade:end` | Dev 4, Dev 2 | `{ menu, stage }`, `{ tally, rp, sold, leftover }` | Dev 2, Dev 4 |

Sự kiện chạy đồng bộ: phát xong là chủ đã cập nhật, đọc lại được ngay.

Thứ tự trong một bước theo `combat-driftlife.md` 2.9: `gear` xử phát bắn, chết, tê liệt, giữ ngắm và bắt xong trước, rồi `creature` di chuyển và ra đòn, rồi `player` nhận đòn và trừ Oxy. `gear` dùng vị trí người ở cuối bước trước.

### Xuất phát và về

1. Dev 4 đặt cấp đồ vào `ctx.params` (Oxy, kg, tốc độ, Suit), chọn seed từ `saveSeed` và `tripIndex`, rồi phát `map:request { layout: "seed", seed }`.
2. `map:loaded` bắt đầu chuyến như cũ. `gear` nạp đầy đạn, Cargo rỗng.
3. Dev 4 khóa cổng Cinder khi chưa sửa KH04. Vào Cinder thì mở sẵn D1 nếu có TOL-401, D2 nếu đã qua C1.8.
4. `trip:end` là `extracted`: đồ vào kho, buồng đã giao thì người tỉnh. `failed`: màn chọn giữ một đơn vị, phần còn lại mất, buồng về chỗ cũ. `quit`: mất đồ, vẫn dùng mất pha (K23).

## Phím ở chế độ Chơi

| Phím | Việc |
|---|---|
| Chuột trái | Dùng trang bị đang cầm. Tether: mỗi lần nhấn một phát, giữ để bắt. Dụng cụ và Rifle: giữ để chạy liên tục |
| 1 đến 4, con lăn | Đổi ô trang bị. Khi bảng camera mở, con lăn là phóng |
| E, F, G, Shift, Space | Như cũ. E ở cảng là lấy, giao, làm việc tại chỗ |
| Tab | Mở Cargo, thả món |
| C | Bảng camera |
| Esc | Tạm dừng, về màn mở đầu (hỏi lại khi đang trong chuyến) |

`ctx.input` thêm `fire` (vừa nhấn), `fireHeld`, `slot` (1 đến 4, 0 là không đổi), `slotStep` (-1, 0, 1). `emptyInput()` có đủ các trường này.

Phím theo `ux-ui.md` 2.9, thêm: R là từ chối dịch vụ ở cảng và thả món khi Cargo đang mở, J mở Sổ tay ở trạm, M mở World Map ở cả trạm. R không làm chuyến mới ở chế độ Chơi.

## Luật HUD Lead duyệt 2026-12-23

Nguồn: `../DECISIONS.md`, mục "Duyệt 5 điểm của UX V2".

- Không có mũi tên mép màn chỉ về Ember hay Beacon, chỉ dùng minimap. Mũi tên báo mảnh trôi H01 vẫn giữ, vì đó là báo nguy hiểm. Phím H vẫn giữ để đo lạc đường.
- Đánh Scrapmaw không hiện phase và số neo đã phá trên HUD. Neo vỡ phải nhìn ra ngay trên con boss hoặc trên neo (Dev 1 vẽ, đọc `ctx.boss`). Bảng số của người thử thì được hiện.
- Trên HUD, cyan chỉ dùng cho thanh Oxy của mình. Hành động chính dùng Amber kèm khung đặc.
- Đồ vật trong cảnh không theo luật cyan: Beacon và tia Tether giữ màu. Trên minimap, Beacon vẫn cyan nhưng có biểu tượng riêng, khác hẳn dấu người chơi (GDM chốt 2026-12-23).

## Làm đơn giản hơn GDD (GDM duyệt có điều kiện, 2026-12-23)

| Chỗ | Greybox | GDD |
|---|---|---|
| Trong trạm | Một màn menu theo khoang, không đi bộ | Đi tới đúng phòng (T6) |
| Truyện, lời thoại | Một dòng nhiệm vụ hiện tại và một dòng báo khi qua mốc | Cảnh và hộp thoại |
| Recharging, Hull Repair, Diagnostics | Chung một thao tác giữ E tại dock, 6 giây, thưởng 20 Tally (`ServiceProfile`, `RewardProfile`) | Ba thao tác riêng, số còn TBD-C1-06 |
| Night Expedition | Bảng sinh đêm số thử của gd-world (GD-098, SE-N1 đến SE-N12), nền tối hơn | Bảng riêng, TBD-C1-02 |
| Bỏ thao tác | Không có ping, chia Oxy, trao đồ | Chỉ dùng cho co-op |

Bảng sinh ban đêm (GD-098): `SpawnEntry` trong `greybox-map.json` thêm cột `AllowedPhaseIDs`, mảng tên pha, trống hoặc thiếu là mọi pha. Bước rải nhận tham số pha, mặc định `Morning`, lọc theo cột này trước khi bốc loài. Ban ngày phải ra đúng như trước khi có cột. Dev 3 làm phần lọc trước, gd-world thêm dòng sau.

Điều kiện của GDM:

- Trạm dạng menu: không dùng bản này để đánh giá việc đi lại trong trạm.
- Gộp ba dịch vụ tàu vẫn phải giữ bốn luật tạo ra lựa chọn: có nút Nhận và Từ chối, dịch vụ trước giao không làm đồng hồ kiên nhẫn dừng (G35), dịch vụ sau giao có đồng hồ riêng (G36), dịch vụ hỏng không lấy lại tiền hàng.
- Chuyến đêm dùng bảng đêm PROPOSED của gd-world từ 2026-12-23. Trên màn ghi "số thử", bỏ câu "bảng sinh ban ngày".

Không đơn giản hóa: luật bắt và sao, mẫu chết, kg, thất bại giữ một món, giá, công thức, pha trong ngày, van là điều kiện qua chương.

## Việc từng Dev

| Dev | Đợt 0 và A | Đợt B | Đợt C |
|---|---|---|---|
| Dev 1 | Camera. Vẽ Cinder. Vẽ sinh vật, vùng báo đòn, luồng Tether và vòng bắt, đồ rơi, độ bền node. Input mới, thứ tự bước. Gắn ảnh: dừng ở `sprite` và `block`, mảnh chắp để sau | Vẽ cảng, tàu, máy, thanh kiên nhẫn | Vẽ Scrapmaw, nền đêm |
| Dev 2 | `gear`, `cargo`, `drops`, nhận `creature:hit` | `trade` | Chỉnh theo kết quả chơi thử |
| Dev 3 | `creatures`, node có độ bền, bảng rơi, hòm trong Cinder kèm Blueprint, khóa cổng | Scrapmaw | Scrapmaw ghép vào mốc |
| Dev 4 | `c1`, `game`, màn mở đầu, màn trạm, Cargo, kết quả chuyến, HUD trang bị, lưu | Màn chọn menu bán, báo cáo phiên, Shop, nâng cấp | Động cơ, màn hết chương |

Phần giao diện (GD-100) có cách chia riêng, xem [GIAO-DIEN.md](GIAO-DIEN.md). Hai bảng lệch nhau thì theo file đó.

## Nghiệm thu

- Đợt 0: a = 45, b = 45 ra hình như cũ. Bốn hướng 45, 135, 225, 315 khối không vẽ ngược. Bấm vào một điểm trên màn thì ngắm đúng điểm đó ở mọi góc.
- Đợt A: chơi mới tới lúc cứu được Linh mà không dùng công cụ thử. Đủ ca: Driftmoth bắn 1 phát bắt được 3 sao, 4 phát thì chết, Arc Eel không bắt được bằng Tether cấp 1, đầy kg, hết Oxy giữ một món, tắt trang mở lại.
- Đợt B: phiên hướng dẫn giao một đơn cho Tikko, phiên thường chạy đủ 300 giây, tổng nguyên liệu và Tally trước sau khớp.
- Đợt C: từ Chơi mới tới lắp xong động cơ, không kẹt ở bước nào.
- `test/choi.test.mjs`: máy chơi đi hết các mốc bằng đúng sự kiện và input. Cùng seed ra cùng kết quả: `choi.test.mjs` chơi lại nửa sau, `test/choi-lai.test.mjs` chơi lại nửa đầu.
- Cả bộ test vẫn dưới 60 giây.
