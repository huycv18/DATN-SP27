# Unity: số đo gốc trước khi chuyển đổi (U-001, U-002, U-004)

Ngày 2026-12-31, GDM chạy trên laptop. Bản: `F:/The-Novent`, nhánh `feat/web-164-port` ở `e723968` (đúng bản cuối của Hào, luật theo web 130). Unity 6000.3.15f1, Windows.

| Kiểm | Kết quả |
|---|---|
| Console sau khi nạp | 0 lỗi, 0 cảnh báo |
| EditMode | 1345 đạt, 0 trượt, 7 bỏ qua, 37 giây |
| Bot chơi hết chương 1, 6 seed | 6/6 đạt |
| Bot bay tới hết Oxy | Đạt |

| Seed | Hết chương ở ngày | Số chuyến | Oxy thấp nhất | Tally cuối | Hạ Scrapmaw (giây) | Một chuyến trung bình (giây) |
|---|---|---|---|---|---|---|
| 1 | 4 | 8 | 48 | 856 | 39 | 149 |
| 2 | 4 | 8 | 86 | 694 | 50 | 171 |
| 3 | 4 | 8 | 48 | 523 | 49 | 165 |
| 4 | 5 | 10 | 96 | 654 | 49 | 166 |
| 5 | 4 | 8 | 51 | 696 | 49 | 159 |
| 6 | 4 | 8 | 47 | 732 | 39 | 144 |

Chưa làm: chơi tay trong Play Mode, đo tốc độ khung, thử hai máy.

Unity tự thêm mục Android, WebGL, UWP vào khoảng 1.470 file `.meta` vì máy có cài ba gói đó. Không commit. Khi commit ở The-Novent thì add theo đường dẫn từng file.

# Nhật ký bot

## Chapter_PlayedFromTheFirstDay_ReachesTheEnd(1)

```
Day 1 Morning trip [Gather]: Returned after 234s, Oxy left 96 (lowest 96), 0 hits -0, caches 0, nodes 19, cargo 29.1kg: RES-102x13 RES-101x12 RES-104x2 RES-103x14 RES-106x1 
Day 1 Afternoon trip [Gather]: Returned after 185s, Oxy left 129 (lowest 129), 2 hits -16, caches 0, nodes 19, cargo 29.8kg: RES-102x6 RES-101x14 RES-103x17 
Day 1 Evening: milestone C1.2
Day 1 Evening: repaired KH04
Day 2 Morning: milestone C1.3
Day 2 Afternoon: milestone C1.4
Day 2 Morning trip [RescueIngrid, LootCinder]: Returned after 228s, Oxy left 73 (lowest 73), 3 hits -28, caches 0, nodes 19, cargo 29.6kg: BPR-111x1 RES-101x21 RES-102x18 RES-104x6 RES-103x8 RES-106x1 | Cinder at Oxy 308 | delivered POD-INGRID at Oxy 257 
Day 2 Afternoon: milestone C1.5
Day 2 Afternoon: repaired KH05
Day 2 Afternoon: crafted TOL-401
Day 2 Evening: milestone C1.6
Day 2 Afternoon trip [RescueLinh, LootCinder]: Returned after 247s, Oxy left 48 (lowest 48), 4 hits -32, caches 0, nodes 19, cargo 27.7kg: RES-104x8 RES-106x5 RES-101x28 RES-102x16 BPR-112x1 RES-103x2 | Cinder at Oxy 300 | powered D1 | delivered POD-LINH at Oxy 220 
Day 2 Evening: repaired KH06
Day 2 Evening: milestone C1.7
Day 2 Evening: repaired KH07
Day 2 Evening: crafted TOL-603
Day 2 Evening: crafted TOL-606
Day 2 Sleep: milestone C1.8
Day 2 port [Tutorial]: CGO-101x1 -> 1/1 orders, services 0, +35 Tally (0 -> 35), rep 3
Day 3 Morning trip [FightBoss]: Returned after 80s, Oxy left 186 (lowest 186), 5 hits -52, caches 0, nodes 1, cargo 5.6kg: RES-101x6 RES-104x2 SMP-191x1 | Cinder at Oxy 308 | anchors down after 20s, Oxy 243 | Scrapmaw down after 39s, Oxy 200 
Day 3 Afternoon trip [Hunt]: Returned after 60s, Oxy left 270 (lowest 270), 0 hits -0, caches 0, nodes 7, cargo 28.9kg: RES-102x4 RES-101x8 RES-103x2 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 | caught EMBER:C1:4 | caught EMBER:C1:1 | caught EMBER:C1:0 | caught EMBER:C1:3 | caught 0-5:D4:2 | caught 0-5:D4:7 | caught 0-5:D4:0 | caught 0-5:D4:1 | caught 0-5:D4:5 | caught 0-5:D4:6 | caught 0-5:D4:3 | caught 0-5:D4:4 | caught 0-4:D1:5 | caught 0-4:D1:0 | caught 0-4:D1:2 
Day 3 port [Stage1]: CGO-109x7 CGO-151:3x15 CGO-102x5 -> 23/26 orders, services 0, +1289 Tally (35 -> 1324), rep 51
Day 4 Morning trip [Hunt]: Returned after 67s, Oxy left 263 (lowest 263), 0 hits -0, caches 0, nodes 8, cargo 29.6kg: RES-101x8 RES-102x8 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 | caught EMBER:C1:4 | caught EMBER:C1:5 | caught EMBER:C1:2 | caught EMBER:C1:1 | caught EMBER:C1:0 | caught 0-5:D2:0 | caught 0-5:D2:6 | caught 0-5:D2:8 | caught 0-5:D2:3 | caught 0-5:D2:7 | caught 0-5:D2:1 | caught 0-7:D4:4 | caught 0-7:D4:1 | caught EMBER:C1:6 | caught 0-5:D2:4 | caught 0-5:D2:5 | caught 0-5:D2:2 
Day 4 Afternoon trip [Hunt]: Returned after 92s, Oxy left 238 (lowest 238), 0 hits -0, caches 0, nodes 11, cargo 29.9kg: RES-101x22 RES-102x4 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G02*3 DL-G02*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 | caught EMBER:C1:9 | caught EMBER:C1:0 | caught EMBER:C1:3 | caught EMBER:C1:2 | caught EMBER:C1:5 | caught 0-8:D2:2 | caught 0-8:D2:0 | caught 1-7:D1:2 | caught 1-7:D1:1 | caught 1-7:D1:5 | caught 1-7:D1:0 | caught 1-7:D1:3 | caught 1-7:D1:4 
Day 4 port [Stage2]: CGO-152:3x2 CGO-151:3x28 CGO-101x2 CGO-102x3 -> 25/26 orders, services 8, +1532 Tally (1324 -> 2856), rep 127
Day 4 Sleep: bought the valve
Day 4 Sleep: milestone C1.9
Day 4 Sleep: repaired ENG1

Seed 1: day 4, trips 8, lowest Oxy 48, Tally 856
```

## Chapter_PlayedFromTheFirstDay_ReachesTheEnd(2)

```
Day 1 Morning trip [Gather]: Returned after 234s, Oxy left 96 (lowest 96), 0 hits -0, caches 0, nodes 19, cargo 29.1kg: RES-102x13 RES-101x12 RES-104x2 RES-103x14 RES-106x1 
Day 1 Afternoon trip [Gather]: Returned after 302s, Oxy left 88 (lowest 88), 0 hits -0, caches 1, nodes 22, cargo 29.2kg: RES-102x14 RES-101x29 RES-103x6 RES-104x3 RES-106x2 
Day 1 Evening: milestone C1.2
Day 1 Evening: repaired KH04
Day 2 Morning: milestone C1.3
Day 2 Afternoon: milestone C1.4
Day 2 Morning trip [RescueIngrid, LootCinder]: Returned after 220s, Oxy left 92 (lowest 92), 2 hits -16, caches 0, nodes 17, cargo 28.9kg: BPR-111x1 RES-104x5 RES-101x21 RES-102x11 RES-103x10 RES-106x1 | Cinder at Oxy 308 | delivered POD-INGRID at Oxy 257 
Day 2 Afternoon: milestone C1.5
Day 2 Afternoon: repaired KH05
Day 2 Afternoon: crafted TOL-401
Day 2 Evening: milestone C1.6
Day 2 Afternoon trip [RescueLinh, LootCinder]: Returned after 217s, Oxy left 86 (lowest 86), 3 hits -24, caches 0, nodes 18, cargo 29.3kg: RES-101x22 RES-106x6 RES-104x7 BPR-112x1 RES-102x9 RES-103x8 | Cinder at Oxy 308 | powered D1 | delivered POD-LINH at Oxy 228 
Day 2 Evening: repaired KH06
Day 2 Evening: milestone C1.7
Day 2 Evening: repaired KH07
Day 2 Evening: crafted TOL-603
Day 2 Evening: crafted TOL-606
Day 2 Sleep: milestone C1.8
Day 2 port [Tutorial]: CGO-101x1 -> 1/1 orders, services 0, +35 Tally (0 -> 35), rep 3
Day 3 Morning trip [FightBoss]: Returned after 92s, Oxy left 154 (lowest 154), 5 hits -60, caches 0, nodes 1, cargo 6.6kg: RES-101x6 RES-104x2 SMP-191x1 DL-G04*0 | Cinder at Oxy 307 | anchors down after 20s, Oxy 242 | Scrapmaw down after 50s, Oxy 169 
Day 3 Afternoon trip [Hunt]: Returned after 130s, Oxy left 201 (lowest 201), 0 hits -0, caches 0, nodes 9, cargo 29.5kg: RES-101x11 RES-102x4 RES-104x1 RES-103x4 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G02*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 | lost EMBER:C1:3 | lost EMBER:C1:2 | caught D1-2:C:1 | caught D1-2:C:0 | caught D1-2:C:5 | caught D1-2:C:3 | caught D1-2:C:4 | caught D1-2:C:2 | caught 1-3:D2:1 | caught 1-4:D3:4 | caught 1-4:D3:6 | caught 1-4:D3:0 | caught 1-4:D3:2 | caught 1-4:D3:3 | caught 1-4:D3:1 
Day 3 port [Stage1]: CGO-152:3x1 CGO-109x10 CGO-151:3x12 CGO-102x4 -> 20/22 orders, services 0, +1239 Tally (35 -> 1274), rep 53
Day 4 Morning trip [Hunt]: Returned after 110s, Oxy left 220 (lowest 220), 0 hits -0, caches 0, nodes 8, cargo 28.9kg: RES-102x12 RES-101x2 RES-103x2 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G02*3 DL-G02*3 DL-G02*3 DL-G02*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 | caught EMBER:C1:5 | caught D1-1:C:1 | caught D1-1:C:4 | caught D1-1:C:0 | caught D1-1:C:5 | caught D1-1:C:2 | caught 0-5:D2:2 | caught 0-5:D2:1 | caught 0-4:D1:1 | caught 0-4:D1:0 | caught 1-4:D1:5 | caught 1-4:D1:4 | caught 1-4:D1:6 | caught 1-4:D1:1 | caught 1-4:D1:0 
Day 4 Afternoon trip [Hunt]: Returned after 62s, Oxy left 269 (lowest 269), 0 hits -0, caches 0, nodes 4, cargo 29.9kg: RES-102x4 RES-101x8 RES-104x1 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 | caught EMBER:C1:6 | caught EMBER:C1:2 | caught EMBER:C1:4 | caught D1-2:C:7 | caught EMBER:C1:0 | caught D1-2:C:8 | caught D1-2:C:9 | caught EMBER:C1:1 | caught D1-2:C:1 | caught D1-2:C:2 | caught D1-2:C:0 | caught D1-3:C:0 | caught D1-3:C:2 | caught D1-3:C:6 | caught D1-3:C:3 | caught D1-3:C:4 | caught D1-3:C:1 | caught 1-7:D1:6 | caught 1-7:D1:8 
Day 4 port [Stage2]: CGO-152:3x4 CGO-151:3x30 CGO-102x4 CGO-153:0x1 -> 22/23 orders, services 6, +1420 Tally (1274 -> 2694), rep 110
Day 4 Sleep: bought the valve
Day 4 Sleep: milestone C1.9
Day 4 Sleep: repaired ENG1

Seed 2: day 4, trips 8, lowest Oxy 86, Tally 694
```

## Chapter_PlayedFromTheFirstDay_ReachesTheEnd(3)

```
Day 1 Morning trip [Gather]: Returned after 234s, Oxy left 96 (lowest 96), 0 hits -0, caches 0, nodes 19, cargo 29.1kg: RES-102x13 RES-101x12 RES-104x2 RES-103x14 RES-106x1 
Day 1 Afternoon trip [Gather]: Returned after 260s, Oxy left 70 (lowest 70), 0 hits -0, caches 0, nodes 19, cargo 29.2kg: RES-101x20 RES-102x9 RES-103x12 RES-104x4 
Day 1 Evening: milestone C1.2
Day 1 Evening: repaired KH04
Day 2 Morning: milestone C1.3
Day 2 Afternoon: milestone C1.4
Day 2 Morning trip [RescueIngrid, LootCinder]: Returned after 243s, Oxy left 70 (lowest 70), 2 hits -16, caches 0, nodes 19, cargo 29.3kg: BPR-111x1 RES-101x28 RES-102x11 RES-104x5 RES-106x2 RES-103x7 | Cinder at Oxy 308 | delivered POD-INGRID at Oxy 257 
Day 2 Afternoon: milestone C1.5
Day 2 Afternoon: repaired KH05
Day 2 Afternoon: crafted TOL-401
Day 2 Evening: milestone C1.6
Day 2 Afternoon trip [RescueLinh, LootCinder]: Returned after 255s, Oxy left 48 (lowest 48), 3 hits -24, caches 0, nodes 18, cargo 27.0kg: RES-106x6 RES-102x14 RES-104x6 BPR-112x1 RES-101x14 RES-103x8 | Cinder at Oxy 308 | powered D1 | delivered POD-LINH at Oxy 228 
Day 2 Evening: repaired KH06
Day 2 Evening: milestone C1.7
Day 2 Evening: repaired KH07
Day 2 Evening: crafted TOL-603
Day 2 Evening: crafted TOL-606
Day 2 Sleep: milestone C1.8
Day 2 port [Tutorial]: CGO-101x1 -> 1/1 orders, services 0, +35 Tally (0 -> 35), rep 3
Day 3 Morning trip [FightBoss]: Returned after 92s, Oxy left 158 (lowest 158), 5 hits -60, caches 0, nodes 1, cargo 6.7kg: RES-101x6 RES-104x2 SMP-191x1 DL-G04*0 | Cinder at Oxy 308 | anchors down after 20s, Oxy 243 | Scrapmaw down after 49s, Oxy 174 
Day 3 Afternoon trip [Hunt]: Returned after 72s, Oxy left 258 (lowest 258), 0 hits -0, caches 0, nodes 6, cargo 29.2kg: RES-101x6 RES-102x6 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 | caught EMBER:C1:4 | caught EMBER:C1:1 | caught EMBER:C1:3 | caught EMBER:C1:2 | caught EMBER:C1:5 | caught D1-2:C:3 | caught D1-2:C:0 | caught D1-2:C:8 | caught D1-2:C:6 | caught D1-2:C:5 | caught 1-5:D1:6 | caught 1-5:D1:4 | caught D1-2:C:4 | caught 1-5:D1:5 | caught 1-5:D1:1 | caught 1-5:D1:0 | caught 1-5:D1:2 | caught D1-3:C:8 
Day 3 port [Stage1]: CGO-109x9 CGO-151:3x18 CGO-102x4 CGO-153:0x1 -> 21/22 orders, services 0, +1204 Tally (35 -> 1239), rep 57
Day 4 Morning trip [Hunt]: Returned after 80s, Oxy left 250 (lowest 250), 0 hits -0, caches 0, nodes 7, cargo 29.4kg: RES-102x8 RES-101x4 RES-103x2 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G02*3 DL-G02*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 | caught EMBER:C1:3 | caught EMBER:C1:6 | caught EMBER:C1:0 | caught EMBER:C1:2 | caught EMBER:C1:7 | caught 0-7:D2:4 | caught 0-7:D2:0 | caught 0-7:D2:1 | caught 0-7:D2:6 | caught D1-2:C:1 | caught D1-2:C:0 | caught EMBER:C1:5 | caught EMBER:C1:8 | caught EMBER:C1:4 | caught EMBER:C1:1 | caught 0-4:D2:8 
Day 4 Afternoon trip [Hunt]: Returned after 85s, Oxy left 245 (lowest 245), 0 hits -0, caches 0, nodes 9, cargo 29.7kg: RES-102x10 RES-101x8 RES-103x2 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 | caught EMBER:C1:0 | caught EMBER:C1:2 | caught EMBER:C1:3 | caught EMBER:C1:4 | caught EMBER:C1:6 | caught EMBER:C1:5 | caught D1-2:C:4 | caught D1-2:C:5 | caught D1-2:C:6 | caught D1-2:C:0 | caught D1-2:C:3 | caught D1-2:C:1 | caught 1-4:D1:9 | caught 1-4:D1:4 | caught 1-4:D1:1 
Day 4 port [Stage2]: CGO-152:3x2 CGO-151:3x29 CGO-102x5 -> 21/21 orders, services 6, +1284 Tally (1239 -> 2523), rep 123
Day 4 Sleep: bought the valve
Day 4 Sleep: milestone C1.9
Day 4 Sleep: repaired ENG1

Seed 3: day 4, trips 8, lowest Oxy 48, Tally 523
```

## Chapter_PlayedFromTheFirstDay_ReachesTheEnd(4)

```
Day 1 Morning trip [Gather]: Returned after 234s, Oxy left 96 (lowest 96), 0 hits -0, caches 0, nodes 19, cargo 29.1kg: RES-102x13 RES-101x12 RES-104x2 RES-103x14 RES-106x1 
Day 1 Afternoon trip [Gather]: Returned after 209s, Oxy left 121 (lowest 121), 0 hits -0, caches 0, nodes 19, cargo 29.3kg: RES-102x15 RES-101x8 RES-103x15 RES-104x1 RES-106x2 
Day 1 Evening: milestone C1.2
Day 1 Evening: repaired KH04
Day 2 Morning: milestone C1.3
Day 2 Afternoon: milestone C1.4
Day 2 Morning trip [RescueIngrid, LootCinder]: Returned after 200s, Oxy left 113 (lowest 113), 2 hits -16, caches 0, nodes 17, cargo 29.3kg: BPR-111x1 RES-106x4 RES-102x15 RES-104x4 RES-101x9 RES-103x13 | Cinder at Oxy 308 | delivered POD-INGRID at Oxy 257 
Day 2 Afternoon: milestone C1.5
Day 2 Afternoon: repaired KH05
Day 2 Afternoon trip [Gather]: Returned after 210s, Oxy left 120 (lowest 120), 0 hits -0, caches 0, nodes 20, cargo 30.0kg: RES-101x15 RES-102x10 RES-103x14 RES-104x4 RES-106x1 
Day 2 Evening: crafted TOL-401
Day 3 Afternoon: milestone C1.6
Day 3 Morning trip [RescueLinh, LootCinder]: Returned after 203s, Oxy left 100 (lowest 100), 3 hits -24, caches 0, nodes 18, cargo 29.4kg: RES-102x21 RES-106x5 RES-104x5 BPR-112x1 RES-101x10 RES-103x10 | Cinder at Oxy 308 | powered D1 | delivered POD-LINH at Oxy 228 
Day 3 Afternoon: repaired KH06
Day 3 Afternoon: milestone C1.7
Day 3 Afternoon: repaired KH07
Day 3 Afternoon: crafted TOL-603
Day 3 Afternoon trip [Gather]: Returned after 218s, Oxy left 104 (lowest 104), 0 hits -0, caches 0, nodes 22, cargo 28.9kg: RES-101x21 RES-102x15 RES-106x2 RES-104x2 RES-103x9 
Day 3 Evening: crafted TOL-606
Day 3 Sleep: milestone C1.8
Day 3 port [Tutorial]: CGO-101x1 -> 1/1 orders, services 0, +35 Tally (0 -> 35), rep 3
Day 4 Morning trip [FightBoss]: Returned after 91s, Oxy left 167 (lowest 167), 5 hits -60, caches 0, nodes 1, cargo 7.8kg: RES-101x6 RES-104x2 SMP-191x1 DL-G04*0 DL-G04*0 | Cinder at Oxy 308 | anchors down after 20s, Oxy 243 | Scrapmaw down after 49s, Oxy 190 
Day 4 Afternoon trip [Hunt]: Returned after 95s, Oxy left 235 (lowest 235), 0 hits -0, caches 0, nodes 10, cargo 29.6kg: RES-102x8 RES-101x6 RES-104x2 RES-103x4 RES-106x1 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 | caught EMBER:C1:4 | caught EMBER:C1:0 | caught EMBER:C1:1 | caught EMBER:C1:5 | caught EMBER:C1:6 | caught 1-5:D1:7 | caught 1-5:D1:0 | caught 1-5:D1:4 | caught 1-5:D1:1 | caught 1-5:D1:2 | caught 1-5:D1:8 | caught 0-4:D2:2 | caught 0-4:D2:0 | caught 0-4:D2:1 
Day 4 port [Stage1]: CGO-109x16 CGO-103x11 CGO-151:3x14 CGO-102x15 -> 21/22 orders, services 0, +1186 Tally (35 -> 1221), rep 59
Day 5 Morning trip [Hunt]: Returned after 75s, Oxy left 255 (lowest 255), 0 hits -0, caches 0, nodes 8, cargo 29.2kg: RES-102x8 RES-101x4 RES-106x1 RES-104x1 RES-103x2 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 | caught EMBER:C1:4 | caught EMBER:C1:2 | caught EMBER:C1:0 | caught EMBER:C1:6 | caught EMBER:C1:7 | caught EMBER:C1:1 | caught 0-7:D2:2 | caught 0-7:D2:0 | caught 0-7:D2:1 | caught 0-7:D2:3 | caught 0-7:D2:7 | caught D1-2:C:0 | caught D1-2:C:6 | caught EMBER:C1:5 | caught D1-2:C:4 | caught D1-2:C:2 
Day 5 Afternoon trip [Hunt]: Returned after 123s, Oxy left 207 (lowest 207), 0 hits -0, caches 0, nodes 9, cargo 29.0kg: RES-102x8 RES-101x6 RES-103x4 DL-G02*3 DL-G02*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 | lost EMBER:C1:9 | lost EMBER:C1:2 | lost EMBER:C1:3 | caught D1-2:C:0 | caught D1-2:C:1 | caught 0-4:D1:5 | caught 0-4:D1:6 | caught 0-4:D1:2 | caught 0-4:D1:7 | caught 0-4:D1:4 | caught 0-4:D1:8 | caught 1-4:D2:6 | caught 1-4:D2:0 | caught 1-4:D2:8 | caught 1-4:D2:4 | caught 1-4:D2:1 
Day 5 port [Stage2]: CGO-152:3x2 CGO-109x1 CGO-103x3 CGO-151:3x27 -> 23/24 orders, services 4, +1433 Tally (1221 -> 2654), rep 122
Day 5 Sleep: bought the valve
Day 5 Sleep: milestone C1.9
Day 5 Sleep: repaired ENG1

Seed 4: day 5, trips 10, lowest Oxy 96, Tally 654
```

## Chapter_PlayedFromTheFirstDay_ReachesTheEnd(5)

```
Day 1 Morning trip [Gather]: Returned after 234s, Oxy left 96 (lowest 96), 0 hits -0, caches 0, nodes 19, cargo 29.1kg: RES-102x13 RES-101x12 RES-104x2 RES-103x14 RES-106x1 
Day 1 Afternoon trip [Gather]: Returned after 210s, Oxy left 120 (lowest 120), 0 hits -0, caches 0, nodes 18, cargo 29.8kg: RES-101x19 RES-102x3 RES-104x2 RES-106x1 RES-103x15 
Day 1 Evening: milestone C1.2
Day 1 Evening: repaired KH04
Day 2 Morning: milestone C1.3
Day 2 Afternoon: milestone C1.4
Day 2 Morning trip [RescueIngrid, LootCinder]: Returned after 261s, Oxy left 51 (lowest 51), 2 hits -16, caches 0, nodes 19, cargo 28.4kg: BPR-111x1 RES-106x4 RES-104x6 RES-101x22 RES-102x4 RES-103x10 | Cinder at Oxy 308 | delivered POD-INGRID at Oxy 257 
Day 2 Afternoon: milestone C1.5
Day 2 Afternoon: repaired KH05
Day 2 Afternoon: crafted TOL-401
Day 2 Evening: milestone C1.6
Day 2 Afternoon trip [RescueLinh, LootCinder]: Returned after 234s, Oxy left 57 (lowest 57), 4 hits -36, caches 0, nodes 19, cargo 28.9kg: RES-106x6 RES-102x15 RES-104x5 BPR-112x1 RES-101x20 RES-103x7 | Cinder at Oxy 308 | powered D1 | delivered POD-LINH at Oxy 228 
Day 2 Evening: repaired KH06
Day 2 Evening: milestone C1.7
Day 2 Evening: repaired KH07
Day 2 Evening: crafted TOL-603
Day 2 Evening: crafted TOL-606
Day 2 Sleep: milestone C1.8
Day 2 port [Tutorial]: CGO-101x1 -> 1/1 orders, services 0, +35 Tally (0 -> 35), rep 3
Day 3 Morning trip [FightBoss]: Returned after 92s, Oxy left 170 (lowest 170), 4 hits -48, caches 0, nodes 1, cargo 6.4kg: RES-101x6 RES-104x2 SMP-191x1 DL-G04*0 | Cinder at Oxy 308 | anchors down after 20s, Oxy 243 | Scrapmaw down after 49s, Oxy 186 
Day 3 Afternoon trip [Hunt]: Returned after 69s, Oxy left 261 (lowest 261), 0 hits -0, caches 0, nodes 8, cargo 29.0kg: RES-102x8 RES-101x6 RES-103x2 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 | caught EMBER:C1:6 | caught EMBER:C1:1 | caught EMBER:C1:5 | caught EMBER:C1:7 | caught EMBER:C1:4 | caught 0-5:D1:2 | caught 0-5:D1:0 | caught EMBER:C1:3 | caught 0-5:D1:1 | caught 0-5:D1:5 | caught 0-5:D1:3 | caught 0-5:D1:4 | caught 1-5:D2:2 | caught 0-5:D1:6 | caught 1-5:D2:1 | caught 1-5:D2:3 
Day 3 port [Stage1]: CGO-109x12 CGO-151:3x16 CGO-102x2 CGO-153:0x1 -> 22/25 orders, services 0, +1296 Tally (35 -> 1331), rep 45
Day 4 Morning trip [Hunt]: Returned after 100s, Oxy left 230 (lowest 230), 0 hits -0, caches 0, nodes 8, cargo 29.8kg: RES-102x10 RES-101x4 RES-103x2 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 | caught EMBER:C1:3 | caught EMBER:C1:2 | caught EMBER:C1:6 | caught EMBER:C1:1 | caught EMBER:C1:4 | caught 0-5:D2:0 | caught 0-5:D2:1 | caught 0-5:D2:2 | caught 0-5:D2:4 | caught 0-5:D2:6 | caught 0-5:D2:3 | lost 0-5:D2:9 | caught 0-5:D1:2 | caught 0-5:D1:5 | caught 0-5:D1:4 | caught 0-5:D1:0 | caught 0-5:D1:1 | caught EMBER:C1:0 
Day 4 Afternoon trip [Hunt]: Returned after 75s, Oxy left 255 (lowest 255), 0 hits -0, caches 0, nodes 7, cargo 29.9kg: RES-102x2 RES-101x10 RES-103x2 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G02*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 | caught EMBER:C1:7 | caught EMBER:C1:8 | caught EMBER:C1:6 | caught EMBER:C1:9 | caught EMBER:C1:2 | caught EMBER:C1:4 | caught D1-2:C:4 | caught EMBER:C1:1 | caught D1-2:C:0 | caught D1-2:C:2 | caught D1-2:C:8 | caught D1-2:C:1 | caught 0-5:D1:0 | caught 0-4:D4:5 | caught 0-4:D4:4 | caught 0-4:D4:1 | caught 0-4:D4:2 
Day 4 port [Stage2]: CGO-152:3x1 CGO-151:3x33 CGO-102x3 -> 23/23 orders, services 6, +1365 Tally (1331 -> 2696), rep 117
Day 4 Sleep: bought the valve
Day 4 Sleep: milestone C1.9
Day 4 Sleep: repaired ENG1

Seed 5: day 4, trips 8, lowest Oxy 51, Tally 696
```

## Chapter_PlayedFromTheFirstDay_ReachesTheEnd(6)

```
Day 1 Morning trip [Gather]: Returned after 234s, Oxy left 96 (lowest 96), 0 hits -0, caches 0, nodes 19, cargo 29.1kg: RES-102x13 RES-101x12 RES-104x2 RES-103x14 RES-106x1 
Day 1 Afternoon trip [Gather]: Returned after 176s, Oxy left 154 (lowest 154), 0 hits -0, caches 0, nodes 19, cargo 29.0kg: RES-102x12 RES-101x10 RES-103x16 
Day 1 Evening: milestone C1.2
Day 1 Evening: repaired KH04
Day 2 Morning: milestone C1.3
Day 2 Afternoon: milestone C1.4
Day 2 Morning trip [RescueIngrid, LootCinder]: Returned after 168s, Oxy left 145 (lowest 145), 2 hits -16, caches 0, nodes 17, cargo 28.8kg: BPR-111x1 RES-104x7 RES-101x18 RES-102x13 RES-106x1 RES-103x10 | Cinder at Oxy 308 | delivered POD-INGRID at Oxy 257 
Day 2 Afternoon: milestone C1.5
Day 2 Afternoon: repaired KH05
Day 2 Afternoon: crafted TOL-401
Day 2 Evening: milestone C1.6
Day 2 Afternoon trip [RescueLinh, LootCinder]: Returned after 248s, Oxy left 47 (lowest 47), 4 hits -32, caches 0, nodes 17, cargo 25.2kg: RES-104x5 RES-106x9 RES-101x28 BPR-112x1 RES-102x7 RES-103x2 | Cinder at Oxy 308 | powered D1 | delivered POD-LINH at Oxy 228 
Day 2 Evening: repaired KH06
Day 2 Evening: milestone C1.7
Day 2 Evening: repaired KH07
Day 2 Evening: crafted TOL-603
Day 2 Evening: crafted TOL-606
Day 2 Sleep: milestone C1.8
Day 2 port [Tutorial]: CGO-101x1 -> 1/1 orders, services 0, +35 Tally (0 -> 35), rep 3
Day 3 Morning trip [FightBoss]: Returned after 81s, Oxy left 177 (lowest 177), 6 hits -56, caches 0, nodes 1, cargo 5.6kg: RES-101x6 RES-104x2 SMP-191x1 | Cinder at Oxy 308 | anchors down after 20s, Oxy 243 | Scrapmaw down after 39s, Oxy 196 
Day 3 Afternoon trip [Hunt]: Returned after 84s, Oxy left 246 (lowest 246), 0 hits -0, caches 0, nodes 9, cargo 28.9kg: RES-102x8 RES-101x6 RES-103x4 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G02*3 | caught EMBER:C1:1 | caught EMBER:C1:5 | caught EMBER:C1:0 | caught EMBER:C1:6 | caught EMBER:C1:3 | caught EMBER:C1:9 | caught 0-7:D1:6 | caught 0-7:D1:5 | caught 0-7:D1:3 | caught 0-7:D1:0 | caught 0-7:D1:2 | caught 0-7:D1:4 | caught 0-7:D1:1 | caught 1-8:D2:1 
Day 3 port [Stage1]: CGO-152:3x1 CGO-109x11 CGO-151:3x13 CGO-102x4 -> 20/23 orders, services 0, +1252 Tally (35 -> 1287), rep 44
Day 4 Morning trip [Hunt]: Returned after 94s, Oxy left 236 (lowest 236), 0 hits -0, caches 0, nodes 8, cargo 29.4kg: RES-102x8 RES-101x12 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 | caught EMBER:C1:0 | caught EMBER:C1:5 | caught EMBER:C1:1 | caught EMBER:C1:4 | caught EMBER:C1:9 | caught D1-2:C:6 | caught D1-2:C:3 | caught D1-2:C:1 | caught D1-2:C:7 | caught D1-2:C:4 | caught 1-4:D2:1 | caught 1-4:D2:5 | caught 1-4:D2:4 | caught 1-4:D2:3 | caught 1-4:D2:2 
Day 4 Afternoon trip [Hunt]: Returned after 68s, Oxy left 262 (lowest 262), 0 hits -0, caches 0, nodes 7, cargo 29.4kg: RES-101x8 RES-103x2 RES-102x4 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G02*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G01*3 DL-G02*3 DL-G01*3 DL-G02*3 | caught EMBER:C1:0 | caught EMBER:C1:4 | caught EMBER:C1:2 | caught EMBER:C1:5 | caught 0-7:D3:3 | caught 0-7:D3:7 | caught 0-7:D2:1 | caught 0-7:D3:5 | caught 0-7:D3:2 | caught 0-7:D3:6 | caught 0-7:D3:0 | caught 0-7:D3:1 | caught D1-2:C:2 | caught EMBER:C1:1 | caught D1-2:C:1 
Day 4 port [Stage2]: CGO-152:3x3 CGO-151:3x28 CGO-102x3 -> 23/23 orders, services 6, +1445 Tally (1287 -> 2732), rep 111
Day 4 Sleep: bought the valve
Day 4 Sleep: milestone C1.9
Day 4 Sleep: repaired ENG1

Seed 6: day 4, trips 8, lowest Oxy 47, Tally 732
```

## Trip_OxygenRunsOut_KeepsOneThingAndTheDayGoesOn

```
Day 1 Morning trip [Gather]: OutOfOxygen after 330s, Oxy left 0 (lowest 0), 0 hits -0, caches 0, nodes 19, cargo 29.1kg: RES-102x13 RES-101x12 RES-104x2 RES-103x14 RES-106x1 
Day 1 Afternoon trip [Gather]: OutOfOxygen after 322s, Oxy left 0 (lowest 0), 1 hits -8, caches 0, nodes 19, cargo 29.8kg: RES-102x6 RES-101x14 RES-103x17 

```
