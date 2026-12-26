# Dev 2: bay, lướt, Oxy, bình, dụng cụ, khai thác, túi đồ, nhân vật 3D, tay cầm

Số đọc từ mã và bảng đang chạy. Mã web ở `projects/game-moi/greybox-web/`. Bảng chuyến bay ở `ban-giao/greybox-web/greybox-map.json` (dưới đây gọi là `map.json`), bảng chương 1 ở `config/chuong-1/`. Mô phỏng chạy bước cố định 50 bước/giây (dt 0,02 giây). Đơn vị: u (nhân vật cao 1 u), Oxy tính điểm.

## Bay và lướt

**Làm gì:** bay 8 hướng trên mặt phẳng, có quán tính, phanh được, lướt ngắn để né. Thân quay theo hướng bay, chỉ quay về con trỏ khi đang dùng dụng cụ.

| Mục | Nội dung |
|---|---|
| Luật | `gdd/he-thong/nguoi-choi.md` 2.1, 2.7, 2.7b. Quán tính, phanh, ngắm độc lập LOCKED (D-EXP-01). Tốc độ PROTOTYPE, số còn lại REFERENCE, miễn hại của Dash LOCKED (D-EXP-23) |
| Mã web | `src/player/index.mjs` (`step`, `move`), `player/movement.mjs` (`approach`, `steer`), `player/collision.mjs` (`sweep`), `core/input.mjs` (`moveVector`) |
| Số | `map.json`: `PlayerMovement`, `PlayerExtra`, `DashProfile`, `TempValues`. `ThamSoDon.csv` (tốc độ theo cấp), `RecoilProfile.csv` |
| Phải làm | Bay quán tính, phanh, hãm, đảo chiều, Dash, va vật cản, nới góc, tự gỡ kẹt, giật lùi khi bắn, ngắm và quay mặt theo việc đang làm. Số theo bảng dưới |
| Co-op | `ky-thuat.md` mục 3 (PROPOSED): máy của người đó tính vị trí, vận tốc, hướng ngắm, Dash. Host kiểm tốc độ. Máy khác nội suy. Trúng đòn, đẩy, choáng do host quyết rồi gửi về máy chủ nhân vật |
| Phép kiểm chép sang được | `test/player.test.mjs`: "ca 1" đến "ca 6b", "Dash theo hướng bay", "Dash: Oxy phải lớn hơn chi phí", "ca 5", "nới góc", "nêm", "tự gỡ kẹt", "map thật: 1000 cú Dash". `test/keo-buong.test.mjs`: đang kéo không Dash, trúng đòn lúc qua cổng. Chú ý: các ca tính tay dùng số đóng băng trong bảng `SO` đầu file test (tốc độ 6 u/s, quay mặt 720 độ/giây, cache 1 lần), đổi theo số đang chạy |
| Web khác GDD | Xem bảng dưới |

| Số | Giá trị |
|---|---|
| Tốc độ tối đa (Thruster cấp 0, cấp 1) | 4,8 u/s, 5,2 u/s |
| Gia tốc, hãm khi buông phím, phanh | 18, 12, 36 u/s2 |
| Hệ số gia tốc khi đảo chiều | 1,5 |
| Dash: tốc độ, thời gian, hồi (cấp 0, cấp 1), giá Oxy, miễn hại | 15 u/s, 0,22 giây (11 bước), 1,2 và 1,1 giây (tính từ đầu cú), 4, 0,2 giây (10 bước) |
| Bán kính thân, nới góc, trượt vách, gỡ kẹt sau | 0,4 u, 0,25 u, bật, 2 giây |
| Trần lực ngoài | 12 u/s |
| Tốc độ quay mặt | 1200 độ/giây (PROPOSED) |
| Giữ hướng ngắm sau lần dùng dụng cụ cuối | 0,4 giây (PROPOSED) |

Ở 4,8 u/s thì: đạt tốc độ sau 0,27 giây, buông phím trôi thêm 0,96 u, phanh trôi 0,32 u, Dash đi 3,3 u (buông phím sau đó tổng 4,26 u, phanh tổng 3,62 u).

**Công thức:**
- `approach(v, đích, a, dt)`: v đi thẳng về đích, mỗi bước tối đa a.dt. Quãng đi của bước dùng vận tốc trung bình (đầu + cuối)/2, chạm đích giữa bước thì tính đúng phần còn lại. Nhờ vậy quãng dừng khớp v2/2a.
- Phím: vectơ dài 0 hoặc 1 (chéo đã chuẩn hóa). Không phím: đích 0, hãm 12. Có phím: đích = hướng x tốc độ tối đa, gia tốc 18. Nếu thành phần vận tốc theo hướng phím còn âm thì gia tốc 18 x 1,5 cho tới lúc nó về 0, rồi lại 18.
- Phanh đang giữ: đích 0, hãm 36, bỏ qua phím.
- Vị trí mới = vị trí + (vận tốc tự bay + lực ngoài).dt. Lực ngoài = kẹp(luồng + cú đẩy, 12) + lực rìa map (phần rìa không bị kẹp, thuộc map, xem mục Map, Driftlife, combat, Scrapmaw).
- Luồng (hazard `flow`): đặt ngay khi ở trong, ra khỏi thì tắt dần 12 u/s2. Cú đẩy: giữ đủ `pushTime` rồi tắt dần 12 u/s2.
- Giật lùi khi bắn: vận tốc tự bay trừ hướng bắn x `PushSpeed` (đang giữ phím thì x 0,5). Bỏ qua khi đang Dash hoặc khi trôi lùi sẽ chui vào dải hazard.
- Va chạm: hình tròn, chia bước con không quá nửa bán kính. Chạm vách thì bỏ thành phần vận tốc đâm vào, hai vách thành nêm thì dừng. Lấn góc không quá 0,25 u thì lách qua, giữ tốc độ.

**Thứ tự trong một bước mô phỏng** (cả thế giới: params, game, map, hazard, gear, creature, player. Vì gear chạy trước player nên đạn dùng vị trí người của bước trước). Riêng `player.step`:
1. Trừ đồng hồ hồi Dash, miễn hại, choáng, khựng.
2. Quay mặt. Áp giật lùi. Xét bấm Dash. Tính vận tốc tự bay, lực ngoài, rồi quét va chạm. Hết Dash thì cắt vận tốc về tốc độ tối đa. Gỡ kẹt.
3. Kéo buồng theo dây.
4. Phát hiện Beacon, đổi khu, ra vào Recovery Corridor.
5. Hủy việc đang giữ nếu ra quá tầm.
6. Tương tác (E, F, G). Nếu về trạm ở bước này thì dừng tại đây, bỏ qua sát thương.
7. Xét trúng đòn.
8. Trừ Oxy.
9. Cảnh báo Oxy.
10. Ghi trạng thái ra cho HUD và hình.
11. Oxy bằng 0 thì thất bại.

**Ca biên đã có phép kiểm:** Dash cần Oxy lớn hơn giá (bằng cũng không được). Miễn hại của Dash chặn mất Oxy, cú hất, Choáng, không chặn luồng đẩy. Đang kéo vật thì không Dash. Qua cổng trúng đòn cùng bước thì vẫn mất Oxy nhưng không bị đẩy sang cảnh mới.

| Trạng thái | Do đâu | Mất gì |
|---|---|---|
| Choáng (`stunTime`) | Hazard có ghi Choáng | Không bay, phanh, Dash, dùng dụng cụ, giữ việc. Vẫn trôi và giảm tốc, vẫn ngắm |
| Khựng (`hitStun`) | Đòn sinh vật | Không bay, phanh, Dash, không bắn phát mới. Luồng Tether đang giữ vẫn bám, việc đang giữ không vì khựng mà hủy |
| Đang kéo buồng | Móc dây | Tốc độ x 0,625, Oxy x 1,25, không Dash |

| Web khác GDD | Theo bên nào |
|---|---|
| `nguoi-choi.md` 2.1 luật 6 còn ghi "bay thường 6 u tốn 1 Oxy", 2.7b còn ghi quãng trôi 1,5 u, quãng phanh 0,5 u | Theo web: 4,8 u tốn 1 Oxy, trôi 0,96 u, phanh 0,32 u |
| GDD 2.6: Thruster cấp 1 gia tốc 20. Web chỉ đổi tốc độ và hồi Dash, gia tốc giữ 18 | Theo web, giữ 18 (GDM 2026-12-26). GDD đã sửa |

## Oxy, bình, cache và đường về

**Làm gì:** Oxy là thanh sống duy nhất, tụt đều theo thời gian. Hết là thất bại. Hồi giữa chuyến chỉ có bình mang theo và cache trên map. Về bằng Recovery Corridor hoặc Recall Beacon.

| Mục | Nội dung |
|---|---|
| Luật | `nguoi-choi.md` 2.2, 2.3, 2.10. Chỉ có Oxy LOCKED (D-EXP-03), không tự hồi LOCKED (D-EXP-04), cảnh báo không tính đường về LOCKED (D-EXP-05) |
| Mã web | `src/player/index.mjs` (`step`, `takeHits`, `warn`, `finish`), `player/interact.mjs` (`updateInteract`) |
| Số | `map.json`: `OxygenProfile`, `OxygenConsumable`, `OxygenCache`, `OxyWarningProfile`, `ExtractionProfile`. `ThamSoDon.csv` (dung lượng theo cấp, hệ số Suit) |
| Phải làm | Cả hệ thống: thanh Oxy, hao, ba cảnh báo, bình, cache, hai đường về, thất bại. Co-op cần thêm Ngạt và Chia Oxy |
| Co-op | Host giữ Oxy, số lần dùng cache, tổng đã hồi bằng bình, Recall, đã thoát. Máy khách hiện dự đoán (`ky-thuat.md` mục 3, PROPOSED) |
| Phép kiểm chép sang được | `test/player.test.mjs`: "ca Oxy", "ca 7", "ca 8", "ca 9", các phép "Recall", "Corridor", "bình", "Cache" |
| Web khác GDD | Xem bảng dưới |

| Số | Giá trị |
|---|---|
| Dung lượng (cấp 0, cấp 1) | 330, 450 |
| Hao nền | 1 điểm/giây |
| Ngưỡng cảnh báo | 50%, 25% (bíp mỗi 1,5 giây), 10% (bíp mỗi 0,7 giây) |
| Bình Oxy | Giữ G 1,5 giây, hồi 40, mang tối đa 2, tổng hồi bằng bình không quá 25% dung lượng, nặng 1,0 kg mỗi bình |
| Cache | Giữ E 2 giây, hồi 60, mỗi cache một lần, tối đa 4 lần mỗi chuyến, tầm 1,5 u |
| Recall Beacon | Thấy trong 30 u, đứng trong 1,5 u, giữ F 5 giây, ra quá 2,5 u thì hủy, 3 điểm mỗi chuyến |
| Hệ số Suit cấp 1 | Sát thương sinh vật và hazard vào Oxy x 0,9 |

**Công thức mỗi bước:** Oxy = Oxy - hao nền (1) x hệ số môi trường (1) x (đang kéo ? 1,25 : 1) x dt - giá Dash - tổng sát thương. Dưới 0,000001 thì bằng 0. Không âm, không vượt dung lượng. Bình hồi min(40, 25% dung lượng - đã hồi bằng bình, dung lượng - Oxy) và vẫn mất cả bình.

**Cảnh báo Oxy, đúng như bản web đang vẽ và kêu:**

| Còn | Cột Oxy | Chữ và viền | Tiếng |
|---|---|---|---|
| 50% | Khí đổi sang hình có sọc, vẫn màu lam | Một dấu tam giác, không có chữ. Viền sáng lên một lần trong 0,6 giây | Một tiếng bíp và một câu của Trạm Ember, không lặp |
| 25% | Vẫn sọc lam, vỏ cột đổi hình | "Oxy thấp". Bốn góc màn có nét đứt, viền và tam giác nháy theo nhịp 1,5 giây | Bíp lặp mỗi 1,5 giây, một câu của Trạm Ember |
| 10% | Khí đỏ, vỏ đổi hình lần nữa | "Sắp hết Oxy". Viền đỏ không tắt hẳn, nháy theo nhịp 0,7 giây. Số Oxy to hơn | Bíp lặp mỗi 0,7 giây. Câu của Trạm Ember cắt được câu đang nói |

Cột **không** chuyển vàng ở 50%. Bật Giảm chuyển động thì bỏ nháy, chữ vẫn hiện. Ngưỡng ở `OxyWarningProfile`, nhịp bíp ở `GreyboxRules`.

**Ca biên đã có phép kiểm:**
- Cảnh báo phát một lần khi tụt qua ngưỡng, hồi lên trên ngưỡng rồi tụt lại thì phát lại (phần phát lại chưa có phép kiểm).
- Recall giữ xong đúng bước trúng đòn hoặc Oxy về 0: tính là thoát.
- Bấm E ở Corridor đúng bước Oxy về 0: tính là thoát.
- Nút về trạm chỉ bật sau khi đã rời Corridor một lần.
- Đòn hazard hủy mọi việc đang giữ. Đòn sinh vật hủy giữ Recall, bình, cache, trụ nguồn, việc giữ khác chỉ hủy nếu đòn thuộc nhóm ngắt tương tác (`HitReaction.csv`). Hủy bình thì bình chưa mất.
- Một lúc chỉ một việc giữ. Thứ tự ưu tiên: Recall, bình, cổng, móc buồng, trụ nguồn, bắt tay, cache, khai thác (đọc từ mã, chưa có phép kiểm riêng).
- Sau khi qua cổng, móc hay thả buồng phải nhả E mới giữ tiếp. Uống bình xong phải nhả G.

| Web khác GDD | Theo bên nào |
|---|---|
| Web chỉ chơi một người: chưa có Ngạt, Chia Oxy, Ping, Trao đồ | Theo GDD 2.3.2 và 2.5. Số Chia Oxy REFERENCE, chốt cuối TBD-05 |
| GDD 2.2 có vùng môi trường hao x 2,5 và x 4. Web chỉ có vùng thường x 1 | MVP chỉ làm vùng thường. Hai mức kia làm sau MVP, số chưa chạy thử (GDM 2026-12-26) |
| GDD 2.7 có hỗ trợ ngắm, gán lại mọi phím. Web chưa có | Theo GDD |

## Dụng cụ, bắn và bắt

**Làm gì:** bốn ô trang bị, ô 1 luôn là Plasma Tether. Bắn Tether vào con vật, nó đủ yếu thì giữ ngắm để bắt sống. Stasis Gun làm tê liệt, Plasma Rifle bắn chết.

| Mục | Nội dung |
|---|---|
| Luật | `nguoi-choi.md` 2.4.2, 2.4.3. `vat-pham.md`, `combat-driftlife.md` (tầm, ngưỡng bắt, sao). Bốn ô LOCKED (D-EXP-40), một hành động vừa đánh vừa bắt LOCKED (D-EXP-16), không thanh năng lượng hay minigame LOCKED (D-EXP-15) |
| Mã web | `src/gear/index.mjs` (`step`, `use`, `fireTether`, `updateBeam`, `capture`), `gear/geometry.mjs`, `gear/c1.mjs`, `gear/so-tam.mjs` |
| Số | `EquipmentLevelStats.csv`, `CaptureProfile.csv`, `StasisProfile.csv`, `RecoilProfile.csv`. Ngưỡng sao 30% và 70% còn nằm trong `gear/so-tam.mjs` |
| Phải làm | Tia ngắm, hồi bắn, đạn, luồng bắt với khoảng cứu vãn, sao, bắt tay lúc tê liệt, giật lùi |
| Co-op | Host giữ ai đang bắt con nào, tiến độ, khoảng cứu vãn, thời gian Stasis, đạn. Máy bắn vẽ tia ngay, gửi hướng ngắm định kỳ (`ky-thuat.md` mục 3) |
| Phép kiểm chép sang được | `test/trang-bi.test.mjs` (Toolbelt, Tether, Stasis, bắt tay, vật cản chắn). `test/gong-suc.test.mjs` là camera phóng khi Tether kéo |
| Web khác GDD | Web chưa có nhặt đạn trên map (GDD: LOCKED D-EXP-21, theo GDD, lượng ở cột `AmmoPickupAmount`). Containment Gun là sau MVP |

| Dụng cụ (cấp 1, cấp 2) | Sát thương | Nhịp (giây) | Tầm (u) | Đạn mỗi chuyến | Khác |
|---|---|---|---|---|---|
| Plasma Tether `TOL-601` | 3, 3 | 0,8 | 7, 8 | vô hạn | Sức bắt 15, 25. Bậc bắt 1, 2. Thời gian bắt x 1, x 0,95 |
| Stasis Gun `TOL-602` | 0 | 1,0, 0,9 | 8, 9 | 6, 8 | Tê liệt 3, 4 giây x hệ số loài |
| Plasma Rifle `TOL-603` | 16, 20 | 1,5 | 11 | 12, 15 | Mỗi lần nhấn một phát. Chỉ trúng con đã vào khung hình |

**Công thức:**
- Trúng: con đầu tiên trên tia từ người theo hướng ngắm, trong tầm, còn sống, không bị vật cản hay cửa đóng chắn. Bán kính trúng là thân (`hitRadius`), khác bán kính va chạm.
- Được giữ luồng khi: loài có hồ sơ bắt, bậc Tether >= `MinCaptureTier`, HP/HP tối đa <= `MaxCaptureHPRatio`, sức bắt >= kháng. Kháng = `CaptureResistance` x (sàn + (1 - sàn) x HP/HP tối đa), sàn = `ResistanceAtZeroHP`.
- Tiến độ += dt / (`CaptureDuration` x hệ số Tether). Đủ 1 thì bắt được.
- Luồng hợp lệ khi: còn giữ chuột, đang cầm Tether, cách <= `CaptureRange`, không bị chắn, không Choáng, và góc lệch <= max(`TrackingAngleTolerance`, asin(bán kính thân / khoảng cách)).
- Lệch thì khoảng cứu vãn (`GracePeriod`) tụt theo giờ, hết thì con vật thoát, HP đã mất giữ nguyên. Giữ đúng liên tục `GraceRecoveryTime` thì khoảng cứu vãn đầy lại. Tiến độ không lùi.
- Sao lúc bắt bằng Tether theo HP còn lại: >= 70% là 3 sao, >= 30% là 2 sao, còn lại 1 sao.
- Bắt tay: con đang tê liệt, loài cho phép, đứng trong `HandCaptureRange`, giữ E đủ `HandCaptureDuration`.

**Thứ tự trong một bước** (`gear.step`, chạy trước creature và player): đổi ô, trừ hồi, dùng dụng cụ đang cầm (Choáng hoặc Khựng thì không), cập nhật luồng, trôi đồ rơi, ghi trạng thái.

**Ca biên:** đổi ô giữa lúc giữ thì luồng tính như lệch ngắm. Phát mới trúng con đang giữ thì giữ nguyên tiến độ, trúng con khác thì con cũ thoát. HP về 0 trước khi bắt xong thì được mẫu chết. Thủ lĩnh và neo chỉ bắn phá, không bắt. Đòn thuộc nhóm ngắt bắt (`HitReaction.csv`) làm mất luồng.

## Khai thác

**Làm gì:** cầm đúng dụng cụ, giữ chuột vào mỏ, mỏ vỡ thì đồ rơi ra. Hòm thì giữ E. Phế liệu rời và đồ rơi thì bấm E.

| Mục | Nội dung |
|---|---|
| Luật | `vat-pham.md`, `nguoi-choi.md` 2.5. Nhặt bằng tay, không tự hút LOCKED (D-EXP-09), hòm cần dụng cụ dùng Toolbelt (LOCKED D-EXP-10) |
| Mã web | `gear/index.mjs` (`mine`, `onNodeDone`), `gear/nguon.mjs` (`toolReason`, `containerReason`), `map/index.mjs` (nghe `node:damage`), `player/interact.mjs` |
| Số | `MiningToolStats.csv`, `ResourceNode.csv`, `LootEntry.csv`, `LootGroup.csv`, `map.json` `NodeInteraction` |
| Phải làm | Độ bền mỏ, nhịp khoan, điều kiện dụng cụ và bậc, hòm, đồ rơi, dòng báo "cần Drill", "đầy kg" |
| Co-op | Host cộng damage của mọi người, quyết vỡ, roll loot một lần |
| Phép kiểm chép sang được | `test/trang-bi.test.mjs`: "Drill: 9 nhịp", "nhả nút giữa chừng", "sai dụng cụ hay thiếu bậc", "hòm giữ E 3 giây", "hòm gia cố". `test/vo-node.test.mjs` là hình mỏ vỡ |
| Web khác GDD | Hòm gia cố chỉ cần có dụng cụ đúng bậc trong Toolbelt, không bắt cầm trên tay (giữ như web, GDM 2026-12-26) |

| Dụng cụ (cấp 1, cấp 2) | Mở được | Sát thương mỗi nhịp | Nhịp | Tầm |
|---|---|---|---|---|
| Drill `TOL-604` | Mineral | 10, 16 | 0,5 giây | 2, 2,5 u |
| Thermal Cutter `TOL-605` | Ice | 10, 16 | 0,5 giây | 2, 2,5 u |
| Salvage Cutter `TOL-606` | FixedWreck | 10, 16 | 0,5 giây | 2, 2,5 u |

Mỏ độ bền 90 (SLV-102, 103) vỡ sau 4,5 giây ở cấp 1, độ bền 120 (SLV-105) sau 6 giây. Bán kính trúng mỏ khi khoan 0,6 u. Hòm giữ E 3 giây. `NodeInteraction.HoldSeconds` của mỏ (4,5 và 6 giây) chỉ dùng ở chế độ Bay thử, chơi thật thì mỏ phải khoan. Đổi sang mỏ khác thì nhịp đếm lại, độ bền đã mất vẫn giữ tới hết chuyến.

## Túi đồ (Cargo)

**Làm gì:** chỉ giới hạn bằng kg. Đầy thì đồ nằm lại, không phạt gì.

| Mục | Nội dung |
|---|---|
| Luật | `nguoi-choi.md` 2.4.1. Chỉ giới hạn kg, mang đầy không phạt LOCKED (D-EXP-02), vật thả nằm tới hết chuyến LOCKED (D-EXP-41) |
| Mã web | `gear/cargo.mjs`, `gear/nguon.mjs` (`pickDrop`), `gear/index.mjs` (`cargo:drop`) |
| Số | `ItemDefinition.csv` cột `UnitWeightKg`, `ThamSoDon.csv` `CargoStats`, `FloatRule.csv` |
| Phải làm | Sức chứa theo kg, cộng bằng gam nguyên. Mẫu sống lưu loài, sao, kg riêng từng con |
| Co-op | Host giữ Cargo từng người và đồ dưới đất, nhặt là một giao dịch (hai người cùng bấm chỉ một người được) |
| Phép kiểm chép sang được | `test/trang-bi.test.mjs`: "phế liệu rời bấm E", "bắt lúc đầy kg", "bình Oxy mang theo tính kg", "Blueprint trong hòm" |
| Web khác GDD | Giữ 1 món khi thất bại do module game làm (mục Trạm, cảng, truyện, UI) |

| Số | Giá trị |
|---|---|
| Sức chứa (cấp 0, cấp 1) | 30 kg, 40 kg |
| Lưới hiển thị | 6 x 4 |
| Đồ vừa rơi | Văng 1,2 u/s, chậm dần, đứng sau 1 giây, không xuyên vật cản |

**Công thức và thứ tự:** cộng kg bằng số nguyên gam. kg đang mang = chồng đồ + mẫu vật + số bình x 1,0. Blueprint và dụng cụ nặng 0. Nhặt chồng thì lấy vừa bao nhiêu lấy bấy nhiêu, phần dư nằm yên. Mẫu vật thì được cả con hoặc không. Bắt được con mà túi không đủ thì mẫu sống trôi tại chỗ. Phế liệu rời thừa thì rơi lại kèm "đầy kg".

## Nhân vật 3D

**Làm gì:** người chơi là model 3D (Việt, Niamh), mọi thứ khác là 2D. Mỗi người hai bộ đồ: EVA ngoài không gian, đồ trạm trong trạm và cảng. Dáng đổi theo việc đang làm, cầm đúng món đang chọn và đúng bậc.

| Mục | Nội dung |
|---|---|
| Luật | `nguoi-choi.md` 7c (model 3D LOCKED, Lead 2026-12-24), `ho-so-nhan-vat.md` mục 7 (dáng, cỡ), `ky-thuat.md` luật 36c (ghép qua camera phụ, PROPOSED) |
| Mã web | `src/nhan-vat/`: `dung.mjs`, `so-do.mjs`, `khoi.mjs` (dựng model), `dang.mjs` (góc khớp theo trạng thái), `viec.mjs` (đang làm gì), `buoc.mjs` (bước chân), `vu-khi.mjs` (súng và dụng cụ), `index.mjs`. Đọc `NHAN-VAT-3D.md`, mục "Sang Unity" |
| Số | `dung.mjs` `NGUOI` (cỡ), `ThamSoDon.csv` `StationMovement` (đi, chạy), `RecoilProfile.csv` (giật súng) |
| Phải làm | Model, rig, hoạt ảnh cho 2 người x 2 bộ đồ, model 6 dụng cụ x 2 bậc, máy trạng thái chọn dáng. Model đã có: dùng GLB của Việt, Niamh và dụng cụ trong `04_Hinh/NhanVat3D`, có xương và clip. Chưa mở thử trong Unity |
| Co-op | Hình tính ở từng máy từ trạng thái nhận được (vị trí, vận tốc, hướng ngắm, việc đang giữ, món đang cầm, choáng). Không gửi dáng qua mạng |
| Phép kiểm chép sang được | `test/nhan-vat.test.mjs`: cỡ và chân chạm sàn, "vẽ model không đổi mô phỏng", "hai bàn tay khóa đúng chỗ nắm", "chân trụ trượt dưới 0,05 u", "vũ khí bậc 2" |
| Web khác GDD | Không thấy. Model web dựng bằng code từ tranh, Unity cần model và rig thật (bảng "Sang Unity") |

| Số | Giá trị |
|---|---|
| Chiều cao đo trên màn | Việt 1,0 u, Niamh 0,94 u. Model dựng cao hơn: x 1/0,905 và x 0,8/0,684 (camera chúc 45 độ làm người ngắn đi) |
| Vùng va chạm | Tròn bán kính 0,4 u cho mọi người, không theo model |
| Đi trong trạm | Đi 1,4 u/s, giữ hướng 1 giây thì chuyển dần trong 0,5 giây sang chạy 2,3 u/s. Gia tốc 16,7, dừng 25 u/s2 |
| Ở cảng giờ giao thương | 4,75 u/s, bưng thùng x 0,85 |
| Vũ khí | Xoay không quá 720 độ/giây, hai tay bám đúng chỗ nắm, nòng chỉ đúng hướng ngắm. Gốc model súng ở chỗ tay phải |

Dáng cần có (tên trạng thái, không phải tên clip): lơ lửng, cử chỉ riêng khi đứng yên 5 giây (lặp mỗi 8 giây, mỗi người một kiểu), lấy đà, bay, vào cua, hãm, Dash, giữ luồng Tether, giật súng, khoan, cắt, nhặt, mở hòm, kéo buồng, Recall, uống Oxy, trúng đòn, choáng, ngạt. Ở sàn: đứng, đi, chạy, bưng, giao.

**Thứ tự mỗi khung vẽ:** đọc việc đang làm, chọn dáng đích, làm mượt từ dáng cũ, cộng xung (giật, trúng đòn), đặt chân (chỉ khi ở sàn, sau làm mượt để chân không trượt), đặt súng theo hướng ngắm, rồi vẽ.

**Ca biên:** đang bay thì người ngả về hướng bay dù mặt quay hướng khác. Ngạt thì model ngả màu. Tay trái rời súng khi đang nhặt, kéo buồng, ngạt hoặc đang giữ việc khác ngoài khai thác và kích nguồn. Cài đặt "Giảm chuyển động" tắt rung và cử chỉ.

## Điều khiển và tay cầm

**Làm gì:** bàn phím và chuột chơi được trọn game. Tay cầm ở bản web mới đi được trong màn UI.

| Mục | Nội dung |
|---|---|
| Luật | `nguoi-choi.md` 2.7, 2.7b, `ux-ui.md`. Bảng phím và tay cầm ở GDD 2.7 |
| Mã web | `src/core/input.mjs` (phím, chuột, giữ hay bấm), `src/ui/tay-cam.mjs` (tay cầm cho UI) |
| Số | Trong mã |
| Phải làm | Bộ action theo bảng GDD 2.7 cho cả chuột phím và tay cầm, gán lại được (trừ Esc, Start). Tay cầm lúc bay và đi trạm phải làm mới, web không có mã để tra |
| Co-op | Input ở máy mình, không gửi phím thô. Gửi kết quả theo bảng quyền ở `ky-thuat.md` mục 3 |
| Phép kiểm chép sang được | `test/nen.test.mjs`: "input: đủ 8 hướng", "phím bay theo màn". `test/ui.test.mjs`: "Giữ hay bấm", "Tay cầm", "Bảng phím ở Cài đặt". `test/player.test.mjs`: "hướng thân" |
| Web khác GDD | Web thiếu: tay cầm khi chơi, gán lại phím, V (Chia Oxy), T (Ping) |

| Phím web | Việc | Kiểu |
|---|---|---|
| W A S D, mũi tên | Bay, đi | giữ |
| Chuột, chuột trái, con lăn, 1 đến 4 | Ngắm, dùng dụng cụ, đổi ô | trỏ, nhấn hoặc giữ, nhấn |
| Shift, Space | Dash, phanh | nhấn, giữ |
| E, F, G | Tương tác, Recall, bình Oxy | E vừa nhấn vừa giữ, F và G giữ |
| R | Từ chối dịch vụ ở cảng | nhấn |

Hướng phím đọc theo màn rồi xoay 45 độ sang mặt phẳng: W = (0,707, 0,707), D = (0,707, -0,707) theo (X, Z). Cài đặt "Giữ hay bấm" (trợ năng): bấm một lần thay cho giữ, bấm lại hoặc xong việc thì nhả, 0,3 giây không có việc gì thì tự nhả. Bấm một lần được ghi lại cho tới bước mô phỏng kế, không mất giữa hai bước. Rời cửa sổ thì nhả hết.

Tay cầm trong màn UI của web (bố cục Xbox): A chọn, B và Start thoát hoặc Tạm dừng, X là R, LB, RB là Q, E, LT, RT phóng bản đồ, D-pad và cần trái đi giữa các nút (ngưỡng 0,6, giữ 0,4 giây thì lặp mỗi 0,12 giây).
