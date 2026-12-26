# Dev 3: bản đồ, điểm sinh, hazard, Driftlife, combat, Scrapmaw

Đọc ở HEAD ngày 2026-12-26. Mã web ở `projects/game-moi/greybox-web/`, số ở `config/chuong-1/*.csv` và `ban-giao/greybox-web/*.json`.

## Chung cho mọi hệ thống

- Mô phỏng chạy **50 bước mỗi giây** (`dt` = 0,02 s), mặt phẳng XZ, đơn vị u.
- Thứ tự module trong một bước: tham số, game, **map, hazard, gear (bắn và bắt), creature**, người chơi, giao thương, đo, trạm (`src/core/world.mjs` `MODULE_ORDER`).
- Sự kiện là đồng bộ: phát là bên nghe chạy xong ngay trong lệnh phát.
- Hazard và gear chạy trước người chơi, nên dùng vị trí người ở cuối bước trước.
- Ngẫu nhiên: mulberry32, mỗi nguồn một luồng riêng bằng `fork(khóa)` (FNV-1a trên `"seed:khóa"`), ở `src/core/rng.mjs`. Thêm một lần bốc ở luồng này không làm đổi luồng khác.
- File game thật nạp: `greybox-map.json` cộng `map-dang-a.json` (hình dáng) và `ban-giao/art/map-dang-a-ten.json` (tên). Thiếu `map-dang-a.json` thì ra bản đồ chunk cũ, không còn dùng.

## Bản đồ Vành đai ngoài (Ember)

**Làm gì:** mỗi chuyến một bãi xác tàu mới quanh các mốc đứng yên. Người chơi nhớ được viền, vùng, hẻm, cụm mốc, còn chi tiết bên trong đổi.

| Mục | Nội dung |
|---|---|
| Luật | `gdd/he-thong/map.md` 2.1, 2.9, 2.14, 3.11. Hình dáng LOCKED, mọi số PROPOSED |
| Mã web | `src/map/dang.mjs` `dungDan`, `src/map/ghep-dang.mjs` `ghepDang`, `src/map/index.mjs` |
| Số | `map-dang-a.json` (viền 489 đỉnh, 902 vật cố định, 4 khoảng đặc, 10 ngách), `greybox-map.json` (32 chunk, marker, trọng số), hằng số trong mã ở bảng cuối mục |
| Unity đang có | Có định dạng mảnh: `ChunkLayout.cs`, `MapChunk.cs`, một prefab mẫu. Chưa có bộ ghép. Luật cổng và marker đã đổi, `lech-voi-unity.md` mục 14 và 16 |
| Phải làm | bộ sinh map, nạp hình dáng cố định, va chạm, fog và map (phần hiển thị hỏi Dev 4, Dev 5) |
| Co-op | Host chọn seed và pha. Máy khách dựng lại từ seed, hoặc host gửi kết quả. Dựng lại thì phải khớp tuyệt đối: cùng thứ tự bốc số, cùng phép tính (web dùng số double) |
| Phép kiểm chép sang được | `test/dang-a.test.mjs`: cùng seed cùng map, mọi thứ trong viền và ngoài khối, đủ mười ngách và ba khu có Driftlife, Bụng Tàu bay xuyên được, 300 chuyến không trùng mã. `test/san-loi.test.mjs`: đi săn trên đúng dữ liệu đang chạy |
| Web khác GDD | Đàn cố định của cụm mốc (`SpawnEntry` `SE-TW-4`, `LO-3`, `BR-4`, `ST-3`, `ST-4`, `CV-4`, mục 2.4 ý 9) không được sinh trên map có hình dáng, chỉ có đàn ở trạm `SE-EM-2`. Mục này PROPOSED nên đang theo web. Hỏi GDM nếu muốn đủ. Ban đêm chưa có bảng tài nguyên riêng, dùng bảng ngày (mục 3.9 cũng ghi vậy) |

**Công thức:**
- Seed chuyến: chuyến đầu tiên của lượt chơi luôn là 47 (map đủ chỗ cho hướng dẫn). Từ chuyến 2: `h = saveSeed XOR (tripIndex * 0x9E3779B1)`, `h = (h XOR (h >>> 16)) * 0x85EBCA6B`, `seed = h XOR (h >>> 13)`, tất cả trên 32 bit không dấu.
- Số lấy phần lẻ: `floor(x) + 1 nếu r() < phần lẻ`.
- Chunk mỗi ô: trọng số `ZoneTypeWeights[khu][loại] / số chunk cùng loại còn hợp lệ`.

| Khu | OpenArea | Corridor | CreatureNest | LargeWreck | RewardArea |
|---|---|---|---|---|---|
| Gần | 60 | 15 | 15 | 10 | 0 |
| Giữa | 20 | 30 | 15 | 30 | 5 |
| Xa | 30 | 15 | 18 | 25 | 12 |

**Thứ tự sinh một chuyến** (`ghepDang`, thử tối đa 20 lần, lần k dùng `seed + k * 0x9E3779B9`, hết lượt thì dùng map ví dụ và ghi `usedFallback`):

1. Chọn 7 ngách mở: `NG-4` (Bụng Tàu) luôn mở, thêm 1 ở Gần, 2 ở Giữa, 3 ở Xa.
2. Dựng danh sách chỗ phải trống: tròn bán kính 20 quanh cửa khí (0, 36), khoảng trước lối vào Cinder, miệng ngách (nửa bề rộng + 3), node cố định (bán kính 2), phòng trong ngách, đường chính (rộng 5,5), đường phụ (rộng 4).
3. Đặt vật cố định, vỏ trạm, Rạn vụn, đá bịt miệng 3 ngách đóng.
4. Bốc chunk cho từng ô ghép (67 ô). Hai ô kề không cùng chunk gốc, không cùng `RiskTag` High. Chunk đặt nghiêng 8 đến 24 độ, trái hoặc phải.
5. Đặt từng vật cản của chunk, riêng từng vật: trong viền, ngoài khoảng đặc và lòng Bụng Tàu, không chạm chỗ phải trống, khe với vật khác ít nhất 3 u (chạm hẳn thì được, trừ mốc cố định). Ở khu Gần bỏ trước 80% thiên thạch.
6. Thêm cụm đá lẻ: Gần 1, Giữa 5, Xa 40. Mỗi cụm 4 đến 7 viên bán kính 1 đến 2,6, viên sau dính viên trước, cao bằng 1,1 lần bán kính, cả cụm hợp lệ mới đặt.
7. Loang trên lưới 1 u, thân rộng 3 u, từ (6, 36). Mọi ngách đang mở phải tới được (trong 5 u), không thì thử lại.
8. Node và hazard cố định của cụm mốc, ngách đang mở.
9. Lọc marker của chunk: trong viền, cách khối ít nhất 0,8 u, tới được. Ô dựng tay dùng điểm trống: điểm lẻ là tài nguyên, cứ 6 điểm một điểm Driftlife.
10. 3 Recall Beacon: một ở Giữa cột 6 đến 12, một ở Xa cột 1 đến 10, một ở Xa cột 11 hoặc 12, cách nhau ít nhất `BeaconMinColumnGap` cột. Thiếu chỗ thì thử lại.
11. Hazard: theo `HazardChunkRatio` từng khu, chunk RewardArea chọn trước. Cách Beacon 8 u, xa miệng ngách, mảnh trôi không xuyên vật cản. Sau đó nếu hazard chặn mất lối tới ngách hay Beacon thì bỏ dần hazard không cố định, bỏ từ cái đặt sau cùng.
12. Oxygen Cache: ngách mở giữ cache của nó, rồi bù cho đủ 2 ở Giữa và 2 ở Xa.
13. Tài nguyên: mỗi ô `số = lấy phần lẻ(marker * 0,25 * hệ số khu)`, gom cụm tối đa 3 node trong 4 u, phế liệu rời tối đa 25% marker.
14. Driftlife (mục Driftlife bên dưới).
15. Ngách mở: bớt của khu đó đúng số node thưởng trong ngách, để tổng không đổi.
16. Mốc nhìn ở khu Gần và Giữa.

Hệ số khu (`SpawnProfile`): Gần 0,8, Giữa 0,8, Xa 1,05. Tỷ lệ hazard: 10%, 30%, 40%.

**Ca biên đã có phép kiểm:** cùng seed ra y hệt, khác seed ra khác, ngách đóng bị bịt và không lộ trên bản đồ, không vật trùng mã. Đường dùng map dự phòng khi hết lượt chưa có phép kiểm trên map có hình dáng.

**Số còn trong mã** (`src/map/ghep-dang.mjs`, chưa có trong CSV):

| Tên | Giá trị | Nghĩa |
|---|---|---|
| `KHE` | 3 u | khe nhỏ nhất giữa hai vật |
| `DUONG_CHINH`, `LOI_PHU` | 2,75 và 2 u | nửa bề rộng lối trống |
| `GOC` | 8 đến 24 độ | chunk nằm nghiêng |
| `LAN_THU` | 20 | số lượt ghép |
| `CUM_DA` | 1, 5, 40 | cụm đá lẻ Gần, Giữa, Xa |
| `BOT_DA` | 0,8 | phần thiên thạch bỏ ở khu Gần |
| `MO` | 1, 2, 3 | ngách mở thêm Gần, Giữa, Xa |
| cửa khí | tâm (0, 36), trống bán kính 20 | |

## Viền map và dòng cuốn

**Làm gì:** bay quá viền thì có 4 u bay tự do, rồi bị dòng đẩy ngược vào gần chỗ vừa ra. Phía đông là Rạn vụn, va chạm cứng.

| Mục | Nội dung |
|---|---|
| Luật | `map.md` 2.14 ý 7 đến 10. Cỡ lực Lead đã chốt (PROTOTYPE) |
| Mã web | `src/map/ria.mjs` `lucRia` (người chơi gọi mỗi bước) |
| Số | `greybox-map.json` `MapBounds.OpenRim` |
| Unity đang có | Chưa có |
| Phải làm | tính trong viền theo đa giác, lực cuốn, Recovery Corridor |
| Co-op | mỗi máy tính cho người của mình, host kiểm vị trí |
| Phép kiểm chép sang được | `test/ria.test.mjs`, `test/ria-nguoi-choi.test.mjs` |
| Web khác GDD | không |

Số đang chạy: đẩy 18 u/s, đủ lực sau 0,3 s, đưa vào sâu 8 u, nhả khi đã vào 6 u, hãm 72 u/s², kéo ngang tối đa 0,9, vùng chết ngang 0,2 u, phím bay nhân 0,5 khi đang bị cuốn, biên cứng cách viền cuốn 8 u.

**Thứ tự một bước:**
1. Còn trong dải tự do thì ghi lại chỗ đứng (đó là chỗ sẽ cuốn về).
2. Vừa ra khỏi dải thì bật dòng cuốn.
3. Nhả khi đã vào đủ sâu, hoặc gần như không nhích quá 0,2 s (đích nằm sau một khối), hoặc ở hẻm hẹp đã qua đường giữa.
4. Đang cuốn thì tốc độ tăng dần tới 18, hết cuốn thì giảm theo 72 u/s².

## Chuyến đi, hai cảnh và Station Cinder

**Làm gì:** mỗi chuyến có map ngoài và map Cinder dựng cùng lúc. Vào Cinder qua cửa cố định, chuyến vẫn chạy.

| Mục | Nội dung |
|---|---|
| Luật | `map.md` 2.7, 2.10.1, 6.5 |
| Mã web | `src/map/index.mjs`, `src/map/build.mjs` `buildCinder`, `src/map/loot.mjs` |
| Số | `greybox-map.json` `CinderScene` (64 x 24, 37 vách, 6 khu C1 đến C7, 3 cửa, 3 Beacon, 4 hazard), `CinderEntrance`, `ThamSoDon.csv` `PowerSocket` |
| Unity đang có | Có `SceneFlow.cs`: MainMenu, Station, Expedition, chỉ host đổi cảnh. Chưa có cảnh Cinder, `lech-voi-unity.md` mục 12 |
| Phải làm | cảnh Cinder, chuyển cảnh, cửa, hòm, loot, trạng thái giữ giữa các chuyến |
| Co-op | host giữ cửa, hòm, node, loot, cache. Mỗi người tự đổi cảnh (hỏi Tech Lead: hai người ở hai cảnh thì host mô phỏng cả hai) |
| Phép kiểm chép sang được | `test/cinder.test.mjs`, phần cổng và cửa trong `test/map.test.mjs`, phần hòm và Blueprint trong `test/driftlife.test.mjs` |
| Web khác GDD | không thấy |

| Cửa, cổng | Mở khi |
|---|---|
| Lối vào Cinder | đã sửa Khoang neo (`KH04`), giữ 1 s ở vùng cổng |
| D1 | có Bộ kích nguồn `TOL-401`, giữ E 1,5 s ở trụ cắm nguồn, cách trụ tối đa 1,6 u. Cánh bắt đầu trượt sau 0,8 s, trượt 0,4 s, qua nửa đường thì hết chặn. Mở mãi |
| D2 | vào Cinder khi đã có mốc C1.8 |
| D3 | hạ Scrapmaw |

Loot quay một lần lúc dựng chuyến, mỗi node một luồng con `loot` / mã node, nên mở trước hay sau cũng ra cùng món. Hòm C3 luôn thêm `BPR-111`, hòm C5 luôn thêm `BPR-112`, đã đem về thì không cho lại.

Ở trạm, web dựng sẵn map chuyến kế, chia nhỏ mỗi khung 4 ms, để lúc ra bến không khựng.

## Hazard

**Làm gì:** ba thứ cản đường theo nhịp: mảnh trôi (H01), cáp chập (H02), ống xì (H03). Luôn có đường né.

| Mục | Nội dung |
|---|---|
| Luật | `map.md` 2.3, 3.5 |
| Mã web | `src/hazard/index.mjs` `step`, `check`, `src/hazard/phase.mjs` |
| Số | `greybox-map.json` `HazardProfile`, `HazardMotion`, `TempValues` |
| Unity đang có | Chưa có. `SpawnSlotKind.Hazard` mới là chỗ đánh dấu |
| Phải làm | ba loại, sự kiện trúng, mũi tên mép màn cho H01 (phần hình) |
| Co-op | pha và vị trí là hàm thuần của số bước, mọi máy tự tính được. Trúng đòn thì máy của người bị trúng báo, host trừ Oxy (hỏi Tech Lead) |
| Phép kiểm chép sang được | `test/map.test.mjs`: 10 chu kỳ H02 và H03, lệch pha, H01, số lần trúng |
| Web khác GDD | GDD nói Driftlife cũng trúng mảnh trôi (REFERENCE), web chỉ xét người chơi. Hỏi GDM |

| | H01 | H02 | H03 |
|---|---|---|---|
| Hình | tròn bán kính 1, trôi 2 u/s từ đầu này tới đầu kia rồi lặp | dải rộng 0,5 giữa hai đầu | dải rộng 3, dài 12 |
| Nghỉ, hoạt động, báo trước (s) | trôi liên tục | 3,5 / 1,5 / 1 | 3 / 3 / 1 |
| Oxy | 8 | 12 | 0 |
| Đẩy | 4 u/s ra xa tâm mảnh | không | 3,2 u/s theo luồng, liên tục khi còn trong |
| Choáng | 0 | 0,5 s | 0 |
| Trúng lại | sau 2 s | 1 lần mỗi lần phóng | đếm một lần lúc bước vào |

**Công thức:** `tổng = bước + offset/dt`, `u = tổng mod (nghỉ + hoạt động)`. `u >= nghỉ` là đang gây hại, `u >= nghỉ - báo trước` là báo trước. `offset` của hazard sinh theo seed là `(thứ tự * 0,37) mod 1` giây. Chạm khi khoảng cách từ người tới hình nhỏ hơn bán kính thân (0,4).

**Thứ tự một bước, cho từng hazard:** tính pha và vị trí, rồi xét chạm, rồi phát `hazard:hit` (mã, loại, `hitKey` theo chu kỳ, Oxy, đẩy, choáng). Người miễn sát thương không bị H01, H02. H03 vẫn đẩy.

## Điểm sinh và Driftlife: rải đàn

| Mục | Nội dung |
|---|---|
| Luật | `map.md` 2.4, 3.9 |
| Mã web | `src/map/ghep-dang.mjs` phần Driftlife, `src/creature/index.mjs` `spawnGroup` |
| Số | `SpawnEntry.csv`, `greybox-map.json` `SpawnRules`, `SpawnProfile`, `CreatureToken` |
| Phép kiểm chép sang được | `test/ne-vat-can.test.mjs` (sinh cách vật cản 1 u, không sinh lại trong chuyến) |

| Loài | Đàn | Gần ngày / đêm | Giữa ngày / đêm | Xa ngày / đêm |
|---|---|---|---|---|
| Driftmoth `DL-G01` | 6 đến 10 | 66 / 32 | 40 / 48 | 23 / 35 |
| Skitter Ray `DL-G02` | 2 đến 3 | 31 / 57 | 29 / 16 | 23 / 40 |
| Sting Krill `DL-G04` | 6 đến 9 | 2 / 9 | 18 / 22 | 29 / 7 |
| Arc Eel `DL-G05` | 1 | 1 / 2 | 13 / 14 | 25 / 18 |

(% số đàn của khu. Ngày là Sáng và Chiều, đêm là chuyến Tối.)

**Thứ tự rải đàn, lần lượt Gần, Giữa, Xa:**
1. Trước đó đặt một đàn Driftmoth cách cửa khí 12 đến 16 u, lệch tối đa 40 độ.
2. Lấy marker Driftlife của khu, cách Beacon và cache 3 u. Marker sát vật cản (dưới 1,7 u) thì dời tối đa 4 u.
3. Số đàn = lấy phần lẻ(số marker * 0,69 * hệ số khu). Hang Sáng mở thì lấy 1 đàn Arc Eel từ phần của khu Xa.
4. Rải dọc đường bay chính trước: cứ 20 u một điểm, xác suất 95%, bỏ nếu đã có đàn trong 12 u, lệch đường 3 đến 6,5 u. Chỉ loài không cần chỗ bám riêng.
5. Thiếu marker thì thêm chỗ thoáng, cách đàn khác 9 u.
6. Phần còn lại: **bốc loài trước, rồi mới tìm marker có tag hợp** (Arc Eel cần `PoweredWreck`). Bốc 4 marker, lấy marker xa các đàn đã đặt nhất.
7. Đánh mã duy nhất cho từng đàn (xem lỗi trùng mã ở `dev-3-bay.md`).

Luật chặn: Sting Krill và Arc Eel cách cửa khí ít nhất 40 u. Khu Gần tối đa 1 đàn Sting Krill mỗi ô.

**Trong đàn:** bán kính rải = lớn hơn trong `1,5` và `khoảng cách đàn * sqrt(số con) * 0,6`. Mỗi con bốc 12 chỗ cách vật cản 1 u, không được thì 12 chỗ không chạm, không được nữa thì đứng ở điểm sinh. Cân nặng đều trong `[MinWeight, MaxWeight]`.

## Driftlife: hành vi

**Làm gì:** bốn loài, mỗi loài một kiểu: Driftmoth chỉ chạy khi bị bắn, Skitter Ray thấy là lướt đi, Sting Krill cả đàn phản công khi một con bị đánh, Arc Eel giữ lãnh thổ.

| Mục | Nội dung |
|---|---|
| Luật | `combat-driftlife.md` 2.2, 2.8, 3.4 đến 3.7 (nhãn từng dòng, phần lớn REFERENCE và PROPOSED) |
| Mã web | `src/creature/index.mjs` `step`, `behavior.mjs` `think`, `attackStep`, `provoke`, `separate`, `duong.mjs`, `geometry.mjs` |
| Số | `CreatureDefinition`, `CreatureStats`, `CreatureMovement`, `AIProfile`, `PopulationProfile`, `CreatureSlow`, `AttackPattern`, `AttackSet`, `HitReaction` (CSV) |
| Unity đang có | chưa có (đề đợt 54) |
| Phải làm | cả hệ thống. Nên giữ cách ghép hành vi theo bảng, không viết AI riêng từng loài (D-EXP-37 LOCKED) |
| Co-op | host mô phỏng toàn bộ, gửi vị trí, hướng, trạng thái, pha đòn, HP. Máy khách chỉ nội suy và vẽ |
| Phép kiểm chép sang được | `test/driftlife.test.mjs`, `test/ne-vat-can.test.mjs` |
| Web khác GDD | Chọn mục tiêu nhiều người và hệ số 2 người (đàn đông 1,3 lần) chưa làm. Web chơi một người |

Kiểu hành vi suy ra từ bảng: có đòn và `AggroTrigger = OnSight` là giữ lãnh thổ, có đòn khác là phản công đàn, không đòn mà có `Patrol` là nhát, còn lại là hiền.

| Loài | HP | Thấy (tầm, góc) | Bơi / đuổi / chạy (u/s) | Đòn | Bỏ đuổi |
|---|---|---|---|---|---|
| Driftmoth | 10 | 4, 360 độ (chỉ thấy người thì không phản ứng) | 0,9 / - / 2,2 | không | chạy 2 s |
| Skitter Ray | 20 | 6, 200 độ | 1,3 / - / 4,3 | không | chạy 3 s, nghỉ 2 s |
| Sting Krill | 10 | 5, 160 độ | 1,6 / 2,7 / - | lao 4 u ở 10 u/s, 4 Oxy, báo 0,7 s | cách người 12 u |
| Arc Eel | 80 | 7, 140 độ | 1,3 / 2,7 / - | lao 5 u (8 Oxy, báo 0,7 s), phóng điện 2,5 u (15 Oxy, báo 1 s) | cách điểm neo 10 u |

**Trạng thái:** `idle` (trôi), `alert` (đe dọa), `engage` (đuổi, đánh), `flee`, `rest`, `return`, thêm `held` (đang bị bắt), `stasis` (tê liệt rồi tỉnh lại). Mọi trạng thái đều có lối ra theo thời gian hay khoảng cách.

**Công thức tốc độ** (không áp cho cú lao):
`k = (1 - (1 - HitFactor) * khựng_còn / HitRecoverTime) * hệ số yếu máu * hệ số bị kéo`, rồi lấy `max(k, MinFactor)`. Bị kéo: đi từ `CaptureMoveSpeedMultiplier` tới `HeldEndFactor` theo tiến độ bắt.

**Đòn:** Báo trước (còn xoay theo người, hết thì khóa hướng, `StartTelegraph` khóa từ đầu) rồi Đánh rồi Hồi, hồi chiêu tính từ lúc xong. Mỗi đòn trúng tối đa một lần. Trúng xong có khoảng miễn `PostHitInvulnerability`, đòn khác trong khoảng đó chỉ đẩy. Cú lao đâm vật cản thì choáng thêm 0,6 s.

**Thứ tự một bước:**
1. Lọc con cần tính: con đang trôi thong thả cách người quá 40 u thì đứng yên.
2. Trong mỗi đàn, con còn trôi đứng đầu danh sách dẫn đàn.
3. Từng con: trừ các đồng hồ, tính hệ số chậm, rồi chọn một nhánh: tê liệt, đang tỉnh, đang ra đòn, đang bị giữ, hoặc suy nghĩ (`think`).
4. Ép trong phòng nếu con đó do boss gọi.
5. Scrapmaw chạy.
6. Đẩy các con cùng đàn cho khỏi chồng: khe tối thiểu `max(tổng bán kính, SeparationDistance)`, mỗi con lùi nửa.

Phát hiện, mất, chết xảy ra qua sự kiện từ gear (`creature:damage`, `creature:held`, `creature:stasis`, `creature:captured`), áp ngay lúc phát, trước bước của creature.

**Đường đi:** cứ 0,2 s kiểm một lần: bơi thẳng được thì bơi thẳng, không thì đi theo đường tìm trên lưới 1 u (tối đa 1400 ô). Chỉ tìm lại đường khi chưa có đường, khi kẹt, hay khi đích dời quá 1,5 u. Nhích dưới 30% quãng đáng lẽ đi trong 0,5 s là kẹt, đổi phía. Kẹt quá 3 s thì bỏ đuổi. Ở Unity dùng được NavMesh hay lưới riêng, miễn giữ ba số này.

**Số còn trong mã** (`src/creature/so-tam.mjs`, `behavior.mjs`): rải tối thiểu 1,5 u, cách vật cản lúc sinh 1 u, ngủ khi cách người 40 u, trôi 2 u khi bảng không ghi, giữ khoảng 2 u khi chờ hồi chiêu, dò đường mỗi 0,2 s, nhìn trước 1,2 u, chừa mép 0,12 u.

## Combat: bắn, bắt, tê liệt

**Làm gì:** một phát Tether vừa gây sát thương vừa thử bắt. Hết HP là mẫu chết, bắt được lúc sống là mẫu sống 1 đến 3 sao. Stasis Gun làm tê liệt không sát thương. Plasma Rifle bắn tỉa.

| Mục | Nội dung |
|---|---|
| Luật | `combat-driftlife.md` 2.1, 2.3 đến 2.7, 2.9, 2.10. Bắt trước khi chết, sao theo HP, Grace Period LOCKED (D-EXP-15 đến 20) |
| Mã web | `src/gear/index.mjs` `fireTether`, `updateBeam`, `captureReason`, `capture` |
| Số | `EquipmentLevelStats`, `CaptureProfile`, `StasisProfile`, `RecoilProfile` (CSV) |
| Unity đang có | chưa có (đề đợt 54) |
| Phải làm | cả hệ thống. Khai thác và túi đồ xem phần Dev 2 |
| Co-op | máy người bắn gửi hướng ngắm, bấm, giữ. Host quyết trúng, sát thương, tiến độ, Grace, bắt được. Chớp nòng, tia vẽ ngay ở máy người bắn |
| Phép kiểm chép sang được | `test/trang-bi.test.mjs` |
| Web khác GDD | Hệ số 2 người (Capture Resistance 1,15) chưa làm |

| Trang bị | Sát thương | Nhịp (s) | Tầm (u) | Đạn mỗi chuyến |
|---|---|---|---|---|
| Plasma Tether cấp 1 / 2 | 3 / 3 | 0,8 / 0,8 | 7 / 8 | vô hạn |
| Stasis Gun cấp 1 / 2 (tê 3 / 4 s) | 0 | 1,0 / 0,9 | 8 / 9 | 6 / 8 |
| Plasma Rifle cấp 1 / 2 | 16 / 20 | 1,5 | 11 | 12 / 15 |

| Loài | Cấp Tether | Kháng | HP tối đa để bắt | Giữ (s) | Góc (độ) | Tầm giữ (u) | Grace (s) |
|---|---|---|---|---|---|---|---|
| Driftmoth | 1 | 8 | 100% | 1,2 | 20 | 8 | 1,0 |
| Skitter Ray | 1 | 12 | 75% | 2,5 | 14 | 9 | 0,6 |
| Sting Krill | 1 | 10 | 100% | 1,6 | 18 | 8 | 0,8 |
| Arc Eel | 2 | 24 | 75% | 4,0 | 16 | 9 | 0,8 |

**Công thức:**
- Được bắt khi `cấp Tether >= MinCaptureTier`, `HP/HPmax <= MaxCaptureHPRatio`, và `CapturePower >= kháng * (sàn + (1 - sàn) * HP/HPmax)`, sàn 0,5. `CapturePower` 15 ở cấp 1, 25 ở cấp 2.
- Tiến độ mỗi bước hợp lệ: `+ dt / (CaptureDuration * hệ số súng)`.
- Sao: `HP/HPmax >= 0,7` ba sao, `>= 0,3` hai sao, còn lại một sao.
- Tê liệt: `giây súng * StasisDurationMultiplier`, sau đó tỉnh 0,4 s (Arc Eel 0,6).

**Trúng đạn:** con đầu tiên trên tia ngắm, trong tầm, theo `HitboxRadius`, không bị vật cản hay cửa đóng chắn. Rifle bỏ qua con chưa vào khung hình. Vì vậy ở co-op host cần biết khung hình người bắn (hỏi Tech Lead).

**Thứ tự một bước (gear):**
1. Trừ hồi chiêu, đổi ô (đổi ô là rời luồng).
2. Nếu không khựng do đòn: bắn. Súng và Tether bắn khi nhấn (một phát), dụng cụ khai thác chạy khi giữ.
3. Phát Tether: trừ HP ngay, chết thì xong. Còn sống thì xét bắt. Bắn trượt hay trúng con khác trong lúc đang giữ thì con đang giữ thoát.
4. Cập nhật giữ: hợp lệ khi không choáng, đang giữ nút, đang cầm Tether, trong tầm giữ, góc lệch không quá `max(góc cho phép, góc nửa thân con vật)`, không bị chắn. Hợp lệ liên tục `GraceRecoveryTime` thì Grace đầy lại. Không hợp lệ thì trừ Grace, hết là thoát.
5. Tiến độ đủ thì bắt. Không đủ chỗ trong Cargo thì mẫu sống trôi tại chỗ.

Đòn sinh vật xử ở bước creature, sau gear. Nên bắt xong cùng bước bị đánh thì vẫn giữ mẫu (GDD 2.9, PROPOSED).

**Bắt tay:** con đang tê liệt, loài có `HandCaptureDuration`, giữ E trong tầm 1,5 u. Arc Eel không bắt tay được.

**Số còn trong mã** (`src/gear/so-tam.mjs`): ngưỡng sao 0,3 và 0,7, dòng lý do hiện 2 s, thẻ phản hồi 2 s, bán kính trúng node khi khoan 0,6 u.

## Scrapmaw

**Làm gì:** boss ở khoang C6 của Cinder. Pha 1 phá ba neo bằng Tether, pha 2 đánh lõi khi nó lộ.

| Mục | Nội dung |
|---|---|
| Luật | `combat-driftlife.md` 2.11 (gồm ý 62b đến 62d), 2.12. Hai pha, ba neo, điều kiện thắng LOCKED (D-C1-09, 10), số PROPOSED |
| Mã web | `src/creature/boss.mjs` |
| Số | `ThamSoDon.csv` (`BossDefinition`, `BossPart`, `BossPhase`), `AttackPattern.csv` `scrapmaw_*` |
| Unity đang có | chưa có (đề đợt 54) |
| Phải làm | cả trận. Đường đi boss vòng quanh trụ lõi, lõi phòng phóng điện |
| Co-op | host giữ toàn bộ trạng thái trận |
| Phép kiểm chép sang được | các phép "Scrapmaw ..." trong `test/driftlife.test.mjs` |
| Web khác GDD | Hệ số 2 người (HP boss và neo 1,6) có trong CSV (`CombatScalingProfile`) nhưng web chưa áp. Ba ý mới ngày 2026-12-26 (PROPOSED, GDM) web chưa làm, Unity làm theo GDD: **62b** pha 2 quay mặt theo hướng bay và khóa hướng lúc báo trước cú lao (web luôn quay về phía người, còn xoay tới hết báo trước). **62c** Sting Krill được gọi chui ra từ tổ 0,5 s, chưa đánh nhưng đã nhận sát thương (web hiện ra cạnh lõi phòng và đe dọa ngay). **62d** xác giữ 0,4 s con nhỏ, 0,5 s Arc Eel, 1,5 s Scrapmaw, đồ rơi ngay, va chạm và đòn tắt từ khung đầu (web không giữ xác, chỉ phát hiệu ứng) |

| Số | Giá trị |
|---|---|
| Neo | 3 cái, 24 HP mỗi neo, chỉ Tether làm hỏng |
| Lõi | 75 HP, bán kính trúng 1,0 |
| Quét | nón 120 độ tầm 4, 8 Oxy, báo 1,3 s, mỗi 4 s |
| Gọi Sting Krill | 2 con mỗi 20 s, tối đa 3 con sống |
| Chuyển pha | 2 s, không ra đòn |
| Lao | 5 u ở 10 u/s, 10 Oxy, báo 1,0 s, mỗi 6 s |
| Bay giữa hai cú lao | 2,4 u/s, dừng áp sát ở 3 u |
| Cửa sổ A (lao trượt) | 2,5 s |
| Phòng phóng điện | tâm lõi phòng, bán kính 4, báo 1,3 s, mỗi 18 s |
| Cửa sổ B (trúng điện) | khựng và lộ lõi 6 s |
| Bỏ trận | phòng không còn ai 10 s thì reset, con gọi ra biến mất |

**Thứ tự một bước:** đếm phòng trống, rồi nếu chưa đánh mà người vào phòng (hoặc bắn trúng) thì vào pha 1. Pha 1: gọi Krill, quét. Chuyển pha: đếm 2 s, thân nhỏ lại (1,8 xuống 1,4), rời tổ, cú lao đầu sau 1 s, lõi phòng sẵn sàng sau 8 s. Pha 2: đang khựng thì đứng, không thì lao hoặc bay vòng quanh trụ lõi tới người, rồi xét lõi phòng phóng.

**Hạ xong:** mở D3, `BOX-C6` thành hòm mở được, rơi loot tại chỗ boss gồm `SMP-191` (luôn đúng một). Chuyến sau nếu chưa đem `SMP-191` về thì đặt lại.

**Số còn trong mã** (`src/creature/so-tam.mjs` `BOSS`, `boss.mjs`): bán kính quấn tổ 1,8, thân rời tổ 1,4, neo lùi vào 0,5, dừng áp sát 3, lõi phòng chờ 8 s.
