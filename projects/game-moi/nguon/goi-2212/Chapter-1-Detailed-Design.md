# THE NOVENT — CHAPTER 1: TỈNH DẬY
**Checkpoint D-C1-19 | 22/12/2026**  
**Status:** 7/7 nhóm hoàn thành hướng thiết kế; 19 lựa chọn/định hướng GD, 15 mục tự duyệt/đề xuất. Không phải production content dataset.

## C1-01 — Progression & Content Unlock
Chapter 1 nối vòng Expedition với khôi phục Ember, cứu Ingrid/Linh, học Trade Hour và đánh Scrapmaw. Sau Engine stage 1, tiến vào Chapter 2 theo story milestone.

```mermaid
flowchart TD
 A[Thức dậy trên Ember] --> B[Expedition và sửa neo]
 B --> C[Vào Cinder: cứu Ingrid]
 C --> D[Sửa Workshop]
 D --> E[Chế Bộ kích nguồn]
 E --> F[Vào khu kế tiếp Cinder: cứu Linh]
 F --> G[Sửa liên lạc và cảng]
 G --> H[Trade tutorial: giao thành công đơn đầu]
 H --> I[Manh mối Scrapmaw]
 H --> J[Shop mở Van tiết lưu]
 H --> K[Night Expedition tùy chọn]
 I --> L[Hạ Scrapmaw: loot nhiệm vụ]
 J --> M[Kiếm Tally và mua van]
 L --> N[Engine stage 1]
 M --> N
 O[Nguyên vật liệu Engine stage 1] --> N
 N --> P[Story và Chapter 2]
```

- Ba khu Cinder dùng cùng map handcrafted, mở tuần tự do điều kiện truyện, không bắt buộc số lượt ghé. D-C1-05 mới ưu tiên hơn thứ tự Linh/boss/two-visits trong GDD cũ.
- Ingrid & Linh tỉnh ngay ngày cứu. Workshop và Port/Comms được repair mở chức năng. Nếu đúng pha, Trade có thể mở cùng ngày, không đợi lịch thương nhân ngày sau.
- Tutorial giao thành công mở manh mối boss, van được mua trước boss, đêm trở thành lựa chọn. Chuẩn bị chiến đấu/kinh doanh song song, không khóa qua rank, số ngày hay quota số phiên.
- Thiết bị cơ bản và vật liệu sẵn trước repair; tất cả recipe/milestone cần validate DAG và reachable resources. Các mốc chính khác từ GDD (như sóng Lantern cuối chương) giữ làm tham chiếu cần tích hợp đúng trong dependency dataset, không tự bổ sung hard gate.
- 7 Trade activities được đào tạo theo bối cảnh, không dồn cùng tutorial. Agent đề xuất sequence test: Delivery → Waste/Cooling → Reset/Recharging → Hull/Diagnostics. Đây không phải lịch theo ngày hoặc thứ tự runtime cứng đã khóa.

## C1-02 — Map & Environment
| Khu vực | Cảm giác | Phân bố ý đồ (chưa phải số) |
|---|---|---|
| Gần | An toàn, dễ quay về | Scrap rời, container, Driftmoth, Skitter Ray |
| Giữa | Nhiều cấu trúc, đường vòng | Khoáng/cáp/băng tùy loại node, mix species, Cinder cố định |
| Xa | Rủi ro hơn, giá trị cao | Tài nguyên/POI có giá trị, Sting Krill, Arc Eel, đường quay về dài |
| Cinder | Map nhánh cố định | Khu Ingrid → khu Linh → khu Scrapmaw và vật nhiệm vụ |

Tham chiếu quy luật độ sâu từ Dave the Diver nhưng chuyển thành độ xa ở isometric, không sao chép map/art. Mỗi vùng có ecological distribution riêng nhưng cùng loại resource vẫn có thể ở nhiều zone. Anchor cố định, loot/node/sinh vật và môi trường động procedural; fog UI, minimap/world map, Recovery Corridor và Beacon theo D-EXP-45–55.
- Greybox 4×3 chunk (prototype, không production map); Cinder giữa, landmark/corridor giữ định hướng.
- Hazard concept: mảnh vụn chuyển động; cáp chập điện; vent giúp di chuyển và/hoặc có lợi ích tài nguyên. Mỗi hazard trên route chính có bypass; kích thước, telegraph, damage Oxy, tốc độ, chu kỳ, phần thưởng, tỉ lệ và route cần test.
- Night dùng cùng 4 loài và asset, đổi phân bố/mật độ/encounter; không mặc định toàn map nguy hiểm hơn, không thêm loài chỉ cho ban đêm. Night tùy chọn thay Trade, không quest bắt buộc.
- GD config: số lượng và phân bố resource/node/loot/spawn theo zone/phase; hazard count/chance/damage/interval; tỷ lệ từng loài, co-op multiplier theo nhóm; corridor và travel length. Các connector/seed/ID là Advanced.

## C1-03 — Driftlife & Boss
| Loài | Behavior direction | Zone chính | HP tham chiếu |
|---|---|---|---:|
| Driftmoth | Thụ động, theo đàn | Gần | 10 |
| Skitter Ray | Bỏ chạy | Gần/Giữa | 20 |
| Sting Krill | Phản công, theo đàn | Giữa/Xa | 10 |
| Arc Eel | Giữ lãnh thổ, tấn công | Xa | 80 |

D-C1-08 giữ bốn loài MVP; HP ở trên là GDD reference, chưa tune theo capture/combat mới. Cấu hình từng species theo modular AI; detection hướng/phạm vi, aggro, speed, attack damage/telegraph/recovery, résistance/capture power, kg, schooling count, night/zone weighting, loot. Khả năng bắt sống và cấp thiết bị chính xác của các loài (đặc biệt Arc Eel) cần kiểm tra, không mặc định đều bắt được ngay.

Scrapmaw:
1. Phase 1 dùng Plasma Tether phá 3 điểm neo. Đọc vị trí/telegraph, tận dụng việc bay và né.
2. Phase 2 lõi/weakpoint lộ theo cửa sổ; attack để hạ. Không thanh HP boss hiển thị; phản hồi bằng vỡ điểm neo, vết thương, animation, audio và hành vi.
3. Chỉ một victory path, không repel thắng thay. Bỏ trận reset khi boss chưa chết. Đã hạ không respawn. Loot vật lý, quest loot protected/recoverable nếu mất; loot thường theo Keep One Item.
TBD: HP/durability mỗi phần, damage, cooldown, attack pattern, window length, thời lượng trận, hành vi Co-op, điểm rơi loot và khả năng solo trang bị cơ bản; không áp gear gate ép nâng cấp.

## C1-04 — Item, Recipe & Loot
- Mỗi loài có mẫu chết riêng, mẫu sống riêng; không gộp biomass chung. Họ sản phẩm theo loài, cộng các họ tài nguyên phi sinh học. Tên cụ thể/danh sách sản phẩm, công thức và yield cần tạo dataset. GDD cũ có nhóm scrap, cáp, quặng, băng, đồ Trái Đất, nước tinh khiết, mô sinh học, đặc sản; dùng làm tham chiếu để chuyển đổi, không import nguyên luật kiện/thùng/lồng cũ.
- D-C1-13 người dùng chọn A rồi sửa thành **B**. Phẩm cấp khác nhau bằng cùng model/asset, đổi theme/viền màu/sao/nhãn. D-C1-14 bốn cấp: dead thường, live 1 sao, live 2 sao, live 3 sao. HP còn lại quyết định sao khi bắt, curve/threshold và hệ số giá phải test, không mặc định con nào cũng có đủ 4 variant active.
- Các lớp dữ liệu: specimen instance giữ species+quality+kg; item stack theo item/type/quality khi phù hợp; recipe đầu vào cụ thể, product variant đúng quality, price cố định từng loại/cấp. Menu UI nhóm họ, số lượng theo grade, giao đúng variant đặt. Không định giá động theo ngày, không bonus trọng số chọn họ đắt. Agent đề xuất random đều họ eligible rồi variant còn quota để tránh có 4 cấp bị gọi gấp 4; xác minh chi tiết thuật toán khi đưa vào simulator.
- Nguyên liệu/mẫu sống commit vào Fabricator trước phiên, 100% unused loss cuối phiên, output đã làm giữ lại. Workshop recipe cơ bản dùng thô, nâng cao tinh chế + đầu vào khác; Craft Missing, batch và atomically confirm. Không cần asset riêng mọi grade.
- Baseline GDD thresholds 3 sao ≥70%, 2 sao 30–<70%, 1 sao <30% và multipliers cũ 1/1,25/1,5 là reference; ví dụ 1/1,2/1,5/2 từng minh họa 4 tier không được phê duyệt. Không dùng làm production.
- GD config: kg, resource drop count, tỉ lệ loot, recipe amounts/output, quality thresholds, fixed price per grade, production seconds. Quest item protection, ownership/reference IDs kỹ thuật ở advanced.

## C1-05 — Equipment & Upgrade
| Equipment | Role | Unlock direction |
|---|---|---|
| Plasma Tether | Default, damage/capture | Từ đầu |
| Mining Drill | Khai thác khoáng | Từ đầu |
| Thermal Cutter | Khai thác băng | Workshop sau Ingrid |
| Salvage Cutter | Attached salvage | Workshop sau Ingrid |
| Stasis Gun | Choáng, không damage | Blueprint/nhiệm vụ/khám phá |
| Plasma Rifle | Combat | Blueprint/nhiệm vụ/khám phá |

Containment Gun đưa sang post-MVP. Toolbelt 1 default + 3 tự chọn, số ô không nâng cấp. Đảm bảo vật liệu sửa neo/xưởng lấy được bằng nhặt/Drill/containers trước khi các tool khác mở. Người chơi được phép vào zone đã mở với gear thấp, có thể không khai thác node tier cao, rủi ro cao. Không gear gate cho boss.
- Chapter 1 một nâng cấp đáng kể mỗi track. Không áp giới hạn này cho toàn 5 chapter. Oxy 330→450 reference; Cargo 30→40kg prototype; tăng speed thruster, damage/tầm/capture power/hiệu suất từng tool, giá trị cần test. Tether 3→4 từng minh họa, không lock.
- Shared suit/oxy/thruster/cargo; cá nhân weapon/tool/level/ownership. Chế và nâng cấp xong ngay tại Workshop; dùng ngân sách kho/ví chung, host atomically debit. Secondary ammo refill miễn phí mỗi Expedition, ammo pickup, không refund/refill đổi slot.
- GD config focus: số Oxy, dung tích, tốc độ, mining damage, damage, fire rate/reload, tầm, capture power, resistance, ammo, giá và nguyên liệu, bậc node. Advanced chứa full schema và chỉ số chuyên biệt.

## C1-06 — Station & Trade Hour

**D-C1-18 cuối B:** trạm lắp ghép quanh trung tâm, silhouette và nội thất cùng được thiết kế. Không phải A hành lang dài được đề xuất cuối của agent. Station một tầng, module cố định, có từ đầu nhưng chức năng mở dần, không free build; reuse Art kit giữa Seed Stations thay layout/màu/mức hư.
```mermaid
flowchart TB
 A[Ngủ đông / hồi sức] --- H[Trung tâm kết nối]
 B[Kho] --- H
 C[Workshop] --- H
 D[Airlock] --- H
 E[Neo] --- H
 F[Comms / Shop] --- H
 G[Engine] --- H
 H --- P[Trade Port]
 P --> U[Fabricator + khu bảo trì]
 P --> Q[Dock 1 / Dock 2 / Dock 3: bố trí chữ U]
```
Sơ đồ công năng, không phải tọa độ/layout Art cuối. Port giữ U-shaped: 3 dock đối diện Fabricator và khu maintenance. Cần greybox hướng tiếp cận, khoảng cách, đường vòng, vị trí room, camera, art modules.

7 hoạt động có mặt trong MVP: Delivery, Waste Disposal, Cooling, Dock Reset, Recharging, Hull Repair, Diagnostics. Mở dần bối cảnh; scripted đơn đầu, các phiên sau RNG demand. Thời lượng tham chiếu 300s, cửa sổ đến 225s, Solo 25 khách tiềm năng, 2P 34; shared capacity Fabricator, tránh chi phí scale giá. Khi phục vụ thành công có giá bán và thưởng nếu hợp lệ; RP current/highest tách; không rank gate. Tham số chi tiết 7 gameplay ở CFG-07, mọi duration/heat/waste/cooldown/reward phải thử nghiệm trên build.

## C1-07 — Economy & Game Balance
**D-C1-19 B:** có sự đánh đổi ưu tiên giữa đầu tư gear và tiến trình, không ép grind. Tally 0 từ đầu, nguồn Trade, không phí duy trì, thất bại không mất tiền, ví chung chuyển sang chương sau. Giá cố định. Van tiết lưu mở sau tutorial; động cơ cần cả van + loot boss + vật liệu. Không hard gate về số ngày, số phiên, rank hoặc bắt buộc upgrade.

### Baseline thử nghiệm
Xem Chapter-1-Balance-Overlay.csv cho status từng giá trị. Ví dụ:
- Van tiết lưu 2.000 Tally (đề xuất, GDD cũ 1.850); Oxy/Cargo 930 mỗi track, thruster 650, tool 300–600 tùy món; các giá chưa là production values.
- 4–6 phút/chuyến, Solo 90–120 phút/chapter, tỷ trọng 60/40; Co-op nhanh có kiểm soát, không giới hạn cứng.
- Giả định mô phỏng sơ bộ (không phải simulation đo được): 18 đơn giao thành công/phiên × 65 Tally/đơn × 1,15 thưởng ≈ 1.346 Tally, tutorial 60, story time baseline 65 phút, chu kỳ kiếm tiền bổ sung 16 phút.
- Cash-only formula: revenue = round(sold × avg price × 1.15); cost = valve + optional gear; sessions = max(0, ceil((cost − 60)/revenue)); estimated minutes = 65 + sessions × 16.
| Case minh họa (Solo) | Chi phí (Tally) | Phiên thường cần (ước tính, không gate) | Thời gian (ước tính) |
|---|---:|---:|---:|
| Chỉ mua van | 2.000 | 2 | 97 phút |
| Van + Oxy | 2.930 | 3 | 113 phút |
| Van + Oxy + Cargo | 3.860 | 3 | 113 phút |

Ước tính chỉ kiểm tra sức mua, không mô phỏng nguồn nguyên liệu, RNG, thời gian thực, khả năng giao hàng với 7 hoạt động, invalid menu, thất bại Expedition, phí upgrade riêng, tích lũy/tăng hiệu suất sau khi nâng cấp, overlap thời gian truyện/kiếm tiền, co-op. Không đánh giá cân bằng cuối từ bảng này. Việc giả định 65/16 phút không tạo quota ngày hoặc Trade.
- Công cụ balance cần sim Expedition supply & risk; Shop/recipe consumption; 7-activity Trade event sim; campaign graph & time; Solo, cautious, average, greedy, skilled, 2P; telemetry.
- Key metric: từng chuyến travel/gather/encounter/Oxy/cargo constraints; yield per trip và survival; số đơn đủ hàng, thời gian rảnh/áp lực/served/left/output/waste, gross/net Tally; thời gian sửa module, first tutorial, mua upgrade, hạ boss, engine; số giờ/ngày thực (chỉ đo, không rào cản). Đo failure rate mục tiêu; kiểm no-softlock cho tất cả story paths.

## Tiến độ
7/7 nhóm hoàn tất hướng thiết kế; chưa nhập C1 content rows vào Master Sheet/Editor. Bước tiếp theo: xây dựng Chapter 1 Content & Balance Dataset với từng node/resource/creature/boss/item/recipe/upgrade/module/quest/product/service & giá thật để chạy thử, mapping full schema, GD Focus UI chỉ show cần thiết. Không nghiên cứu lại 19 câu đã chốt. TBD chi tiết: 01-Current-Design/TBD-Register-Current.csv.
