# Hoạt ảnh quái cần vẽ

Hiện mỗi trạng thái của Driftlife và Scrapmaw là **một hình tĩnh**, bản web làm nó sống bằng cách co, lắc, uốn hình. File này ghi mỗi trạng thái dài bao lâu và cần mấy khung để người vẽ và Dev Unity làm khớp nhau.

- **Thời gian** lấy từ bảng số và mã, nguồn ở cột cuối. Phần lớn còn nhãn REFERENCE, PROPOSED, sẽ còn chỉnh.
- **Số khung, cột Ưu tiên, nhịp vẽ: PROPOSED**, là đề xuất của phòng Art, chưa ai duyệt.
- Danh sách trạng thái theo `combat-driftlife.md` mục 2.8 và 7.

## Bốn luật chung

1. **Bảng số quyết định thời gian, không phải clip.** Pha Báo trước, Đánh, Hồi co giãn theo `AttackPattern.csv`. Sát thương do mã xét theo pha, đừng gắn vào Animation Event của clip, vì số còn đổi.
2. **Gây sát thương suốt pha Đánh**, mỗi đòn trúng tối đa một lần. Pha Báo trước và Hồi không gây gì (`behavior.mjs` `attackStep`, `strike`).
3. **Khung cuối của Báo trước giữ lại** tới khi đòn ra, để người chơi kịp đọc. Thân sáng màu đòn: vàng `#FFB020` cho đòn hẹp, đỏ `#FF3B30` cho đòn vùng và nón tầm trên 3 u.
4. **Mọi khung của một con cùng cỡ ảnh và cùng pivot.** Driftlife vẽ quay sang trái, máy tự lật. Đổi trạng thái thì vẽ cùng cỡ đầu, đừng để con vật đổi cỡ giữa hai trạng thái. Chuyện con to con nhỏ là do máy: mỗi con phóng hình ngẫu nhiên 0,88 tới 1,12 lúc sinh ra, giữ nguyên tới hết đời, va chạm không đổi (Lead chốt 2026-12-26).

| Con | Cỡ khung hiện tại | PPU | Pivot (x, y từ đáy) |
|---|---|---|---|
| Driftmoth | 144 x 128 | 216 | 0,5 và 0,5 |
| Skitter Ray | 308 x 260 | 216 | 0,5 và 0,5 |
| Sting Krill | 132 x 108 | 216 | 0,5 và 0,5 |
| Arc Eel | 520 x 336 | 216 | 0,5 và 0,5 |
| Scrapmaw | Mỗi dáng một cỡ | 70,54 ở pha 1, 99 ở pha 2 | Xem `AssetManifest.csv` |

Clip mới của Scrapmaw nên gom về một cỡ khung cho mỗi pha.

## Đòn: thời gian và sát thương

Nguồn: `AttackPattern.csv`. Riêng nhịp của Scrapmaw ở `ThamSoDon.csv`, dòng `BossPhase`.

| Đòn | Báo trước | Đánh | Hồi | Hồi chiêu hoặc nhịp | Oxy | Vùng | Phản ứng của người chơi |
|---|---|---|---|---|---|---|---|
| Sting Krill lao chích `krill_charge` | 0,7 s | 0,4 s | 0,6 s | 4 s sau khi xong | 4 | Thẳng 4 u, 10 u/s | `light` |
| Arc Eel lao cắn `eel_bite` | 0,7 s | 0,4 s | 0,8 s | 3 s sau khi xong | 8 | Thẳng 5 u, 12 u/s, đi thật 4,8 u | `heavy` |
| Arc Eel phóng điện `eel_electric` | 1,0 s | 0,3 s | 1,2 s | 8 s sau khi xong | 15 | Vòng 2,5 u | `area_blast` |
| Scrapmaw quét `scrapmaw_sweep` | 1,3 s | 0,3 s | 0,8 s | Mỗi 4 s | 8 | Nón 120 độ, 4 u | `area_blast` |
| Scrapmaw lao `scrapmaw_charge` | 1,0 s | 0,5 s | 2,5 s | Mỗi 6 s | 10 | Thẳng 5 u, 10 u/s | `heavy` |
| Lõi phòng phóng điện `scrapmaw_room_discharge` | 1,3 s | 0,3 s | 0 | Mỗi 18 s | 8 | Vòng 4 u | `area_blast` |

Dáng người chơi khi trúng đòn (`HitReaction.csv`):

| Nhóm | Bị đẩy | Mất điều khiển | Miễn sát thương sau đó |
|---|---|---|---|
| `light` | 0,15 s | 0,25 s | 0,8 s |
| `heavy` | 0,2 s | 0,35 s | 1,0 s |
| `area_blast` | 0,3 s | 0,5 s | 1,2 s |

Sting Krill và Arc Eel lao trúng vật cản thì pha Đánh dừng ngay, choáng thêm 0,6 s rồi mới Hồi (`CreatureMovement.csv` `WallStunDuration`).

## Driftmoth, DL-G01

Hiền, không có đòn. Bị bắn thì cả đám bơi ra xa.

| Trạng thái | Hình đang có | Dài trong game | Số khung | Lặp | Khung gây sát thương | Ưu tiên | Nguồn |
|---|---|---|---|---|---|---|---|
| Trôi | `DL-G01_drift` | Không giới hạn. Web vỗ cánh 0,45 s một nhịp | 6 | Có | Không | 2 | `dung-cu.mjs` `nhipLoai` |
| Chạy | `DL-G01_flee` | 2 s, một nhịp cánh 0,26 s | 4 | Có | Không | 2 | `AIProfile` `FleeDuration`, `nhipLoai` |
| Đang bị giữ | Chưa có, dùng `drift` | 1,2 s với Tether cấp 1, 1,14 s cấp 2 | 4 | Có | Không | 3 | `CaptureProfile` `CaptureDuration` x `EquipmentLevelStats` `CaptureDurationMultiplier` |
| Tê liệt, lúc vào | `DL-G01_stasis` | 3 s với súng cấp 1, 4 s cấp 2, giữ khung cuối | 2 | Không | Không | 3 | `EquipmentLevelStats` `StasisDuration` x `StasisProfile` |
| Tê liệt, lúc tỉnh | Chưa có, giữ `stasis` | 0,4 s | 2 | Không | Không | 3 | `StasisProfile` `WakeRecoveryDuration` |
| Chết | `DL-G01_dead` | 0,4 s rồi giữ khung cuối tới khi được nhặt (PROPOSED) | 4 | Không | Không | 3 | `combat-driftlife.md` 62d. Đồ rơi, tắt va chạm và đòn ngay khung đầu |

`DL-G01_alert` có hình nhưng không bao giờ hiện, vì loài không có đòn thì không vào Cảnh giác (`behavior.mjs` `provoke`). Không cần vẽ thêm.

## Skitter Ray, DL-G02

Thấy người là lướt đi, không bao giờ đánh.

| Trạng thái | Hình đang có | Dài trong game | Số khung | Lặp | Khung gây sát thương | Ưu tiên | Nguồn |
|---|---|---|---|---|---|---|---|
| Trôi, cả lúc nghỉ 2 s sau khi chạy | `DL-G02_drift` | Không giới hạn. Web lượn 1,43 s một nhịp | 8 | Có | Không | 2 | `nhipLoai`, `AIProfile` `FleeRestDuration` |
| Chạy | `DL-G02_flee` | 3 s, một nhịp lượn 0,84 s | 6 | Có | Không | 2 | `AIProfile` `FleeDuration`, `nhipLoai` |
| Đang bị giữ | Chưa có, dùng `drift` | 2,5 s với Tether cấp 1, 2,38 s cấp 2 | 4 | Có | Không | 3 | Như Driftmoth |
| Tê liệt, lúc vào | `DL-G02_stasis` | 3 s hoặc 4 s, giữ khung cuối | 2 | Không | Không | 3 | Như Driftmoth |
| Tê liệt, lúc tỉnh | Chưa có, giữ `stasis` | 0,4 s | 2 | Không | Không | 3 | Như Driftmoth |
| Chết | `DL-G02_dead` | 0,4 s rồi giữ khung cuối (PROPOSED) | 4 | Không | Không | 3 | Như Driftmoth |

`DL-G02_alert` cũng không bao giờ hiện, cùng lý do. Đây là con duy nhất đã có file tách bộ phận (`DL-G02-skitter-ray.pcraft`).

## Sting Krill, DL-G04

Đi bầy 6 tới 9 con. Đánh một con là cả bầy quay lại.

| Trạng thái | Hình đang có | Dài trong game | Số khung | Lặp | Khung gây sát thương | Ưu tiên | Nguồn |
|---|---|---|---|---|---|---|---|
| Trôi, và quay về | `DL-G04_drift` | Không giới hạn. Web giật 0,63 s một nhịp | 6 | Có | Không | 2 | `nhipLoai`, `behavior.mjs` `think` |
| Cảnh giác | `DL-G04_alert` | 0,3 s, con thứ n trong bầy chờ thêm n x 0,25 s, giữ khung cuối | 3 | Không | Không | 1 | `AIProfile` `AggroDelay`, `PopulationProfile` `GroupAlertDelay` |
| Đuổi và lượn chờ hồi chiêu | Chưa có riêng, dùng `alert` | Tới khi ra đòn hoặc bỏ đuổi, một nhịp 0,37 s | 4 | Có | Không | 2 | `render.mjs` `poseOf`, `nhipLoai` |
| Chui ra từ tổ Scrapmaw | Chưa có | 0,5 s, chưa đánh | 4 | Không | Không | 2 | `combat-driftlife.md` 62c |
| Lao chích | `DL-G04_attack` cho Báo trước và Đánh, `alert` cho Hồi | 0,7 + 0,4 + 0,6 s | 9, chia 4 + 2 + 3 | Không | 5 tới 6 | 1 | `AttackPattern` `krill_charge` |
| Đang bị giữ | Chưa có, dùng `drift` | 1,6 s với Tether cấp 1, 1,52 s cấp 2 | 4 | Có | Không | 3 | Như Driftmoth |
| Tê liệt, lúc vào | `DL-G04_stasis` | 3 s hoặc 4 s, giữ khung cuối | 2 | Không | Không | 3 | Như Driftmoth |
| Tê liệt, lúc tỉnh | Chưa có, giữ `stasis` | 0,4 s | 2 | Không | Không | 3 | Như Driftmoth |
| Chết | `DL-G04_dead` | 0,4 s rồi giữ khung cuối (PROPOSED) | 4 | Không | Không | 3 | Như Driftmoth |

Choáng vì đâm vật cản dùng khung 7 của clip Lao chích, giữ thêm 0,6 s. `DL-G04_flee` chỉ là tên khác của `alert`, loài này không chạy.

## Arc Eel, DL-G05

Đi một mình, giữ lãnh thổ. Chỉ Tether cấp 2 bắt được.

| Trạng thái | Hình đang có | Dài trong game | Số khung | Lặp | Khung gây sát thương | Ưu tiên | Nguồn |
|---|---|---|---|---|---|---|---|
| Trôi, và quay về | `DL-G05_drift` | Không giới hạn. Web uốn thân 1,26 s một nhịp | 8 | Có | Không | 2 | `nhipLoai`, `behavior.mjs` `think` |
| Cảnh giác | `DL-G05_alert` | 0,6 s | 4 | Không | Không | 1 | `AIProfile` `AggroDelay` |
| Đuổi và lượn chờ hồi chiêu | Chưa có riêng, dùng `alert` | Tới khi ra đòn hoặc bỏ đuổi, một nhịp 0,74 s | 8 | Có | Không | 2 | `render.mjs` `poseOf`, `nhipLoai` |
| Lao cắn | `DL-G05_attack` cho Báo trước và Đánh, `alert` cho Hồi | 0,7 + 0,4 + 0,8 s | 10, chia 4 + 3 + 3 | Không | 5 tới 7 | 1 | `AttackPattern` `eel_bite` |
| Phóng điện | `DL-G05_attack2` cho Báo trước và Đánh, `alert` cho Hồi | 1,0 + 0,3 + 1,2 s | 11, chia 5 + 3 + 3 | Không | 6 tới 8 | 1 | `AttackPattern` `eel_electric` |
| Đang bị giữ | Chưa có, dùng `drift` | 3,8 s với Tether cấp 2 | 6 | Có | Không | 3 | `CaptureProfile`: 4,0 s x 0,95, `MinCaptureTier` 2 |
| Tê liệt, lúc vào | `DL-G05_stasis` | 1,8 s với súng cấp 1, 2,4 s cấp 2, giữ khung cuối | 2 | Không | Không | 3 | `StasisProfile` hệ số 0,6 |
| Tê liệt, lúc tỉnh | Chưa có, giữ `stasis` | 0,6 s | 2 | Không | Không | 3 | `StasisProfile` `WakeRecoveryDuration` |
| Chết | `DL-G05_dead` | 0,5 s rồi giữ khung cuối (PROPOSED) | 5 | Không | Không | 3 | Như Driftmoth |

Choáng vì đâm vật cản dùng khung 8 của clip Lao cắn. `DL-G05_flee` chỉ là tên khác của `alert`.

**Phải sửa khi vẽ lại:** hai dáng `drift` và `alert` đang to hơn bốn dáng còn lại, nên đầu con lươn nhỏ đi khoảng một phần tư lúc nó ra đòn. Bộ khung mới vẽ mọi dáng cùng cỡ đầu.

## Scrapmaw, BS-1: thân

Người vào phòng là trận bắt đầu ngay, không có dáng ngủ (`boss.mjs` `step`).

| Trạng thái | Hình đang có | Dài trong game | Số khung | Lặp | Khung gây sát thương | Ưu tiên | Nguồn |
|---|---|---|---|---|---|---|---|
| Pha 1, quấn tổ | `BS-1_p1` | Tới khi vỡ ba neo. Web cho thở 3,14 s một nhịp | 8 | Có | Không | 2 | `render.mjs` `songOf` |
| Quét xúc tu | `BS-1_p1_attack` cho Báo trước và Đánh, `p1` cho Hồi | 1,3 + 0,3 + 0,8 s | 14, chia 6 + 4 + 4 | Không | 7 tới 10 | 1 | `AttackPattern` `scrapmaw_sweep` |
| Giật khi mất một neo | Chưa có, chỉ có hiệu ứng | Chưa có số. Đề xuất 0,45 s bằng vòng sóng đang có | 4 | Không | Không | 3 | `VfxProfile` `boss_recoil` |
| Chuyển pha, rời tổ | `BS-1_transition` | 2 s, không nhận sát thương | 10 | Không | Không | 2 | `ThamSoDon` `TransitionDuration` |
| Pha 2, bay đuổi | `BS-1_p2` | Tới lần lao kế tiếp, bay 2,4 u/s | 8 | Có | Không | 2 | `boss.mjs` `phase2`, `CreatureMovement` |
| Lao húc | `BS-1_p2_attack`, `BS-1_p2_attack_trai` | 1,0 + 0,5 s. Trúng người thì Hồi 2,5 s vẫn giữ dáng lao | 11, chia 5 + 3 + 3 | Không | 6 tới 8 | 1 | `AttackPattern` `scrapmaw_charge`, `phong.mjs` `dangBoss` |
| Lao trượt, lộ lõi | `BS-1_p2_open` | 2,5 s: bật vỏ, đập nhịp, khép vỏ | 10, chia 3 + 4 lặp + 3 | Đoạn giữa | Không | 1 | `ThamSoDon` `VulnerableDurationA` |
| Khựng vì trúng điện, lộ lõi | `BS-1_p2_stagger` | 6 s: ngã, đập nhịp, gượng dậy | 12, chia 3 + 6 lặp + 3 | Đoạn giữa | Không | 1 | `ThamSoDon` `VulnerableDurationB` |
| Chết | `BS-1_dead` | 1,5 s rồi nằm lại (PROPOSED) | 8 | Không | Không | 2 | `combat-driftlife.md` 62d, `VfxProfile` `boss_death_plate` |

- Lõi đập 1 nhịp mỗi giây, hai giây cuối nhanh dần tới 3 nhịp để báo sắp khép (`hieu-ung-song.mjs` `nhipLoi`). Đoạn lặp phải chạy nhanh dần theo, không phát đều.
- Pha 2 quay mặt theo hướng bay, lúc báo trước cú lao thì khóa hướng, không xoay theo người nữa (`combat-driftlife.md` 62b, PROPOSED). Bản web chưa làm: chỉ cú lao có hai hướng, các dáng khác luôn quay một phía. Bộ khung vẽ một phía rồi lật ngang.
- Gọi hai Sting Krill mỗi 20 s ở pha 1 chưa có dáng riêng cho Scrapmaw. Hai con chui ra từ tổ trong 0,5 s, chưa đánh nhưng đã nhận sát thương được (`combat-driftlife.md` 62c, PROPOSED). Bản web chưa làm, hai con hiện ra đột ngột (`boss.mjs` `phase1`).

## Scrapmaw: ba neo và lõi của phòng

Mỗi neo 24 HP. Neo bắc và neo đông là một hình lật ngang, chỉ khác độ dài xúc tu, nên chỉ cần vẽ hai bộ: neo nam và neo bắc.

| Bộ phận | Hình đang có | Dài trong game | Số khung | Lặp | Khung gây sát thương | Ưu tiên | Nguồn |
|---|---|---|---|---|---|---|---|
| Neo rạn, còn từ 12 HP trở xuống | `BS-1_NEO-*_cracked` | Tức thì, giữ khung cuối | 4, mỗi bộ 2 | Không | Không | 3 | `phong.mjs` `nutNeo`, `ThamSoDon` `PartHP` |
| Neo vỡ, xúc tu văng | `BS-1_NEO-*_broken` | Chưa có số. Đề xuất 0,45 s, web khựng hình 0,084 s lúc vỡ | 8, mỗi bộ 4 | Không | Không | 1 | `VfxProfile` `boss_break_spark`, `hold_break` |
| Lõi phòng nạp rồi phóng | `CORE_phong_charge`, `CORE_phong_fire` | 1,3 + 0,3 s, lần đầu sau 8 s của pha 2 | 9, chia 6 + 3 | Không | 7 tới 9 | 1 | `AttackPattern` `scrapmaw_room_discharge`, `so-tam.mjs` `coreDelay` |

Lõi phòng lúc chờ và neo lúc nguyên giữ hình tĩnh, không vẽ thêm.

## Ba mức, làm từ mức 1 (PROPOSED)

Cột Ưu tiên ở các bảng trên chính là ba mức này. **Chỉ có mức 1 là đã làm được game**, các trạng thái còn lại dùng hình tĩnh sẵn có, cộng rung và co như bản web.

| Mức | Là gì | Số khung |
|---|---|---|
| **1. Bắt buộc** | Báo trước, đòn, lộ lõi: người chơi phải đọc được để né và đánh trả | 101 |
| **2. Nên có** | Vòng bơi, chuyển pha, Scrapmaw chết, Sting Krill chui ra | 88 |
| **3. Đẹp thêm** | Bị giữ, tê liệt, tỉnh, chết của bốn loài, neo rạn | 59 |

| Con | Mức 1 | Mức 2 | Mức 3 | Cộng |
|---|---|---|---|---|
| Driftmoth | 0 | 10 | 12 | 22 |
| Skitter Ray | 0 | 14 | 12 | 26 |
| Sting Krill | 12 | 14 | 12 | 38 |
| Arc Eel | 25 | 16 | 15 | 56 |
| Scrapmaw thân | 47 | 34 | 4 | 85 |
| Scrapmaw neo và lõi phòng | 17 | 0 | 4 | 21 |
| **Cộng** | 101 | 88 | 59 | **248** |

## Không cần vẽ khung

| Việc | Bản web làm bằng |
|---|---|
| Trúng đạn | Khựng 0,05 s, xê 0,15 s theo hướng bắn, bóp thân 0,2 s, lóe trắng 0,15 s (`VfxProfile` `hold_struck`, `FloatRule` `HitShiftTime`, `render.mjs`) |
| Bắt được | Thân co thành khối sáng rồi bị hút về nòng trong 0,25 s (`VfxProfile` `tether_caught`) |
| Vết thương ở 70% và 30% HP | Giọt và khói. GDD mục 7 muốn thêm lớp phủ vết thương dùng chung, chưa có hình |
| Vùng báo đòn, tia điện, bụi, vệt lao | `VfxProfile.csv`, vẽ bằng hiệu ứng |
| Con vật ở lớp sâu | Dùng lại khung Trôi của Driftmoth, Skitter Ray và khung Bay đuổi của Scrapmaw, tô thành bóng (`song-sau.mjs`) |

## Chưa chốt

**Vẽ từng khung hay gắn xương:** chờ Lead và Dev Unity. Art và GDM đề xuất gắn xương cho các vòng bơi (66 khung ở mức 2), vẽ từng khung cho đòn, vì nhóm có một artist. Skitter Ray thử trước vì đã tách bộ phận, các con khác phải tách lớp trước khi gắn xương. Mức 1 vẽ từng khung ở cả hai cách, nên bắt đầu được ngay.
