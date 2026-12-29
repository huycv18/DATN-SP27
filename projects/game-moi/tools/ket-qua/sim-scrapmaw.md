# Sim trận Scrapmaw (GD-148, GD-164, GD-167)

Chạy bằng `sim/scrapmaw.mjs`, 1500 chuỗi mỗi hồ sơ. Trừ chỗ ghi khác thì chỉ Plasma Tether cấp 1, không Oxy Cell. Vào phòng còn 322 Oxy khi bay thẳng từ Cửa khí, 285 khi có ghé nhặt đồ. Mục 4 và 5 dùng mức 285. Oxy tính đủ thở 1 mỗi giây, Dash 4 mỗi cú, và trúng đòn. Hai cáp chập H02 trong phòng tắt suốt trận. Phép tính trên mô hình, không phải playtest.

## 1. Đứng yên một chỗ

| Bộ đòn | Neo còn | Cú trúng đầu, chỗ lâu nhất (giây) | Khoảng trống dài nhất giữa hai cú (giây) | Chỗ không bao giờ trúng |
|---|---|---|---|---|
| Mới | 3 | 2,32 | 3,00 | 0 trên 652 ô |
| Mới | 2 | 2,32 | 2,20 | 0 trên 652 ô |
| Mới | 1 | 2,32 | 2,20 | 0 trên 652 ô |
| Mới | Pha 2 | 10,74 | 8,74 | 0 trên 652 ô |

## 1b. Dụ cú đâm vách từ mọi chỗ

Pha 2. Người chơi giữ một chỗ, chỉ rời ra để né rồi quay lại, không bắn. Mỗi ô 0,5 u thử 4 lần, mỗi lần 90 giây.

| Số ô | Ô không dụ được | Giây tới cú đâm vách đầu, P50 | P90 | Lâu nhất | Ô lâu nhất (x, z) | Số cú đâm trong 90 giây, ô ít nhất | P50 |
|---|---|---|---|---|---|---|---|
| 688 | 0 | 10,6 | 21,9 | 52,9 | 43,0, 6,5 | 2 | 6 |

## 2. Né bằng bay thường

| Đòn | Báo trước (giây) | Bay ra từ chỗ tệ nhất (giây) | Còn lại để phản ứng (giây) |
|---|---|---|---|
| `scrapmaw_stab` | 1,0 | 0,38 | 0,62 |
| `scrapmaw_whip` | 1,1 | 0,38 | 0,72 |
| `scrapmaw_sweep_near` | 1,3 | 0,59 | 0,71 |
| `scrapmaw_charge_long` | 1,3 | 0,63 | 0,62 |
| `scrapmaw_charge_repeat` | 1,3 | 0,63 | 0,62 |
| `scrapmaw_charge_wall` | 1,4 | 0,63 | 0,77 |
| `scrapmaw_tail` | 1,0 | 0,47 | 0,53 |
| `scrapmaw_room_discharge` | 1,3 | 0,76 | 0,54 |

## 3. Trận theo hồ sơ

| Hồ sơ | Vũ khí | Oxy lúc vào phòng | Thắng lần 1 | Lần 2, trong số còn thử | Lần 3, trong số còn thử | Thắng ở lần thứ, P50 | P90 | Phút trận thắng P50 | P90 | Phút pha 1 P50 | Cú trúng mỗi trận thắng P50 | Cú trúng mỗi trận thua P50 | Oxy còn khi thắng P50 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Mới | Tether | 322 | 17% | 55% | 74% | 2 | 3 | 2,0 | 2,2 | 0,5 | 8 | 14 | 35 |
| Trung bình | Tether | 322 | 85% | 93% | 88% | 1 | 2 | 1,8 | 2,1 | 0,5 | 6 | 9 | 60 |
| Giỏi | Tether | 322 | 100% | 100% | - | 1 | 1 | 1,5 | 1,9 | 0,5 | 3 | 9 | 121 |
| Mới | Tether và Rifle cấp 1 | 322 | 88% | 98% | 100% | 1 | 2 | 1,4 | 1,7 | 0,5 | 11 | 17 | 83 |
| Trung bình | Tether và Rifle cấp 1 | 322 | 99% | 100% | - | 1 | 1 | 1,2 | 1,5 | 0,5 | 5 | 11 | 136 |
| Giỏi | Tether và Rifle cấp 1 | 322 | 100% | - | - | 1 | 1 | 1,2 | 1,4 | 0,5 | 2 | - | 167 |
| Mới | Tether | 285 | 5% | 24% | 41% | 3 | 5 | 2,0 | 2,2 | 0,5 | 6 | 11 | 24 |
| Trung bình | Tether | 285 | 62% | 77% | 79% | 1 | 2 | 1,8 | 2,0 | 0,5 | 5 | 8 | 38 |
| Giỏi | Tether | 285 | 97% | 98% | 100% | 1 | 1 | 1,5 | 1,8 | 0,5 | 3 | 7 | 86 |
| Mới | Tether và Rifle cấp 1 | 285 | 76% | 93% | 100% | 1 | 2 | 1,4 | 1,6 | 0,5 | 10 | 15 | 57 |
| Trung bình | Tether và Rifle cấp 1 | 285 | 98% | 100% | - | 1 | 1 | 1,2 | 1,5 | 0,5 | 5 | 9 | 99 |
| Giỏi | Tether và Rifle cấp 1 | 285 | 100% | - | - | 1 | 1 | 1,2 | 1,4 | 0,5 | 2 | - | 130 |

## 3b. Cú đâm vách, vào phòng 322 Oxy, chỉ Tether

Phần trăm tính trên số lần Scrapmaw định ra cú đâm. Đâm vách và đâm trụ là lộ lõi, các cột kia thì không.

| Hồ sơ | Đâm vách | Đâm trụ | Trúng người | Trụ che, bỏ cú | Đổi thành cú hãm vì đầu đường là cửa D2 | Số lần lộ lõi mỗi trận thắng P50 | Cách người lúc đâm, P50 (u) | P90 |
|---|---|---|---|---|---|---|---|---|
| Mới | 70% | 0% | 10% | 15% | 3% | 8 | 3,8 | 5,5 |
| Trung bình | 76% | 0% | 6% | 13% | 3% | 7 | 3,8 | 5,6 |
| Giỏi | 79% | 0% | 5% | 12% | 4% | 6 | 3,8 | 5,5 |

## 3c. Đứng sát trụ cả pha 2 cho nó húc trụ

Chỉ Tether. Người chơi luôn đứng giữa Scrapmaw và trụ, chỉ rời ra để né. So với cách chơi thường ở lần thử đầu.

| Hồ sơ | Oxy lúc vào phòng | Thắng lần 1, chơi thường | Thắng lần 1, sát trụ | Lần lộ lõi do đâm trụ, chơi thường | Sát trụ | Cú trúng mỗi trận P50, chơi thường | Sát trụ |
|---|---|---|---|---|---|---|---|
| Mới | 322 | 17% | 8% | 0% | 52% | 15 | 17 |
| Mới | 285 | 5% | 2% | 0% | 50% | 14 | 15 |
| Trung bình | 322 | 85% | 53% | 0% | 68% | 6 | 9 |
| Trung bình | 285 | 62% | 31% | 0% | 67% | 6 | 9 |
| Giỏi | 322 | 100% | 75% | 0% | 73% | 3 | 7 |
| Giỏi | 285 | 97% | 60% | 0% | 73% | 3 | 7 |

## 3d. Thua thì lần sau báo đòn lâu hơn

Chỉ Tether, không Oxy Cell, đánh tới khi thắng, nhiều nhất 12 lần. Mỗi lần thua cộng 0,05 giây vào thời gian báo, tối đa 0,25 giây. Lần đầu không đổi.

| Hồ sơ | Oxy lúc vào phòng | Cộng thời gian báo | Thắng ở lần thứ, P50 | P90 | Chưa thắng sau 12 lần |
|---|---|---|---|---|---|
| Mới | 322 | Không | 3 | 6 | 0,1% |
| Mới | 322 | Có | 2 | 4 | 0,0% |
| Mới | 285 | Không | 5 | 12 | 8,7% |
| Mới | 285 | Có | 3 | 5 | 0,0% |
| Trung bình | 322 | Không | 1 | 2 | 0,0% |
| Trung bình | 322 | Có | 1 | 2 | 0,0% |
| Trung bình | 285 | Không | 1 | 3 | 0,0% |
| Trung bình | 285 | Có | 1 | 2 | 0,0% |

## 4. Oxy của trận thua, hồ sơ trung bình

| Thở theo thời gian | Trúng đòn | Dash | Cú trúng nặng nhất |
|---|---|---|---|
| 113 | 68 | 105 | 11 |

Cú trúng theo đòn, mọi trận trung bình, mỗi trận: `scrapmaw_stab` 2,1, `scrapmaw_charge_long` 1,4, `scrapmaw_charge_wall` 0,5, `scrapmaw_whip` 0,5, `scrapmaw_charge_repeat` 0,5, `scrapmaw_tail` 0,4, `scrapmaw_room_discharge` 0,2.

## 4b. Mốc game thật

Xúc tu 21, vào phòng 292 Oxy, chỉ Tether, cáp chập tắt.

| Nguồn | Giây tới lúc thắng | Oxy còn |
|---|---|---|
| Script né không trễ của Dev 3, ba trận | 70, 71, 83 | 163, 146, 169 |
| Hồ sơ giỏi trong sim, P10 / P50 / P90 | 74 / 88 / 105 | 57 / 107 / 148 |

## 5. Đổi điều kiện

| Điều kiện | Hồ sơ | Thắng lần 1 | Thắng ở lần thứ, P50 | P90 |
|---|---|---|---|---|
| Mang 2 Oxy Cell | Mới | 43% | 2 | 3 |
| Mang 2 Oxy Cell và bình Oxy cấp 1 | Mới | 91% | 1 | 1 |
| Bình Oxy cấp 1 | Mới | 66% | 1 | 2 |
| Mang 2 Oxy Cell | Trung bình | 97% | 1 | 1 |
| Dash bằng một nửa | Trung bình | 75% | 1 | 2 |
| Hai cáp chập vẫn bật | Trung bình | 44% | 2 | 3 |
| Đứng ôm sát Scrapmaw cả trận | Trung bình | 12% | hơn 8 | hơn 8 |
| Đứng ôm sát Scrapmaw cả trận | Giỏi | 25% | 3 | 7 |
| Phản ứng chậm thêm 0,1 giây | Trung bình | 39% | 2 | 3 |
| Phản ứng nhanh hơn 0,1 giây | Trung bình | 77% | 1 | 2 |
| Đọc hụt nhiều hơn 25% | Trung bình | 55% | 1 | 3 |
| Đọc hụt ít hơn 25% | Trung bình | 71% | 1 | 2 |

## 6. Đích

Đạt cả, xét ở mức 285 Oxy: đứng yên không quá 4 giây, đòn nào cũng né được bằng bay thường, ô nào cũng dụ được cú đâm vách, trung bình thắng lần đầu 60 tới 80%, trung bình chỉ Tether thắng ở lần 1 hoặc 2 trong 1,5 đến 2 phút và còn từ 25 Oxy, người mới không mang bình thắng ở lần 4 trở xuống và dưới 1% chưa thắng sau 12 lần, trận thua do nhiều cú trúng, ôm sát không dễ hơn đứng xa, đứng sát trụ không dễ hơn chơi thường quá 5 điểm phần trăm.
