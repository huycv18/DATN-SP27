# Sim trận Scrapmaw (GD-148, GD-164)

Chạy bằng `sim/scrapmaw.mjs`, 1500 chuỗi mỗi hồ sơ. Trừ chỗ ghi khác thì chỉ Plasma Tether cấp 1, không Oxy Cell. Vào phòng còn 292 Oxy khi bay thẳng từ Cửa khí, 255 khi có ghé nhặt đồ. Mục 4 và 5 dùng mức 255. Oxy tính đủ thở 1 mỗi giây, Dash 4 mỗi cú, và trúng đòn. Hai cáp chập H02 trong phòng tắt suốt trận. Phép tính trên mô hình, không phải playtest.

## 1. Đứng yên một chỗ

| Bộ đòn | Neo còn | Cú trúng đầu, chỗ lâu nhất (giây) | Khoảng trống dài nhất giữa hai cú (giây) | Chỗ không bao giờ trúng |
|---|---|---|---|---|
| Mới | 3 | 2,32 | 3,00 | 0 trên 652 ô |
| Mới | 2 | 2,32 | 2,20 | 0 trên 652 ô |
| Mới | 1 | 2,32 | 2,20 | 0 trên 652 ô |
| Mới | Pha 2 | 2,50 | 8,44 | 0 trên 652 ô |

## 1b. Dụ cú đâm vách từ mọi chỗ

Pha 2. Người chơi giữ một chỗ, chỉ rời ra để né rồi quay lại, không bắn. Mỗi ô 0,5 u thử 4 lần, mỗi lần 90 giây.

| Số ô | Ô không dụ được | Giây tới cú đâm vách đầu, P50 | P90 | Lâu nhất | Ô lâu nhất (x, z) | Số cú đâm trong 90 giây, ô ít nhất | P50 |
|---|---|---|---|---|---|---|---|
| 688 | 0 | 9,2 | 14,5 | 39,5 | 43,0, 6,5 | 5 | 8 |

## 2. Né bằng bay thường

| Đòn | Báo trước (giây) | Bay ra từ chỗ tệ nhất (giây) | Còn lại để phản ứng (giây) |
|---|---|---|---|
| `scrapmaw_stab` | 1,0 | 0,38 | 0,62 |
| `scrapmaw_whip` | 1,1 | 0,38 | 0,72 |
| `scrapmaw_sweep_near` | 1,3 | 0,59 | 0,71 |
| `scrapmaw_charge_long` | 1,0 | 0,51 | 0,49 |
| `scrapmaw_charge_repeat` | 1,0 | 0,51 | 0,49 |
| `scrapmaw_charge_wall` | 1,1 | 0,51 | 0,59 |
| `scrapmaw_tail` | 1,0 | 0,47 | 0,53 |
| `scrapmaw_room_discharge` | 1,3 | 0,76 | 0,54 |

## 3. Trận theo hồ sơ

| Hồ sơ | Vũ khí | Oxy lúc vào phòng | Thắng lần 1 | Lần 2, trong số còn thử | Lần 3, trong số còn thử | Thắng ở lần thứ, P50 | P90 | Phút trận thắng P50 | P90 | Phút pha 1 P50 | Cú trúng mỗi trận thắng P50 | Cú trúng mỗi trận thua P50 | Oxy còn khi thắng P50 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Mới | Tether | 292 | 2% | 32% | 61% | 3 | 4 | 1,9 | 2,1 | 0,5 | 7 | 15 | 31 |
| Trung bình | Tether | 292 | 78% | 96% | 100% | 1 | 2 | 1,7 | 1,9 | 0,5 | 5 | 9 | 52 |
| Giỏi | Tether | 292 | 100% | - | - | 1 | 1 | 1,4 | 1,7 | 0,5 | 2 | - | 113 |
| Mới | Tether và Rifle cấp 1 | 292 | 53% | 94% | 100% | 1 | 2 | 1,3 | 1,5 | 0,5 | 11 | 19 | 67 |
| Trung bình | Tether và Rifle cấp 1 | 292 | 100% | 100% | - | 1 | 1 | 1,2 | 1,4 | 0,5 | 5 | 8 | 115 |
| Giỏi | Tether và Rifle cấp 1 | 292 | 100% | - | - | 1 | 1 | 1,1 | 1,2 | 0,5 | 1 | - | 152 |
| Mới | Tether | 255 | 0% | 11% | 27% | 4 | 6 | 1,8 | 2,0 | 0,5 | 4 | 10 | 21 |
| Trung bình | Tether | 255 | 48% | 74% | 86% | 2 | 3 | 1,7 | 1,8 | 0,5 | 4 | 7 | 32 |
| Giỏi | Tether | 255 | 99% | 100% | - | 1 | 1 | 1,4 | 1,7 | 0,5 | 2 | 4 | 77 |
| Mới | Tether và Rifle cấp 1 | 255 | 36% | 81% | 93% | 2 | 3 | 1,3 | 1,5 | 0,5 | 9 | 16 | 47 |
| Trung bình | Tether và Rifle cấp 1 | 255 | 98% | 100% | - | 1 | 1 | 1,2 | 1,4 | 0,5 | 5 | 9 | 79 |
| Giỏi | Tether và Rifle cấp 1 | 255 | 100% | - | - | 1 | 1 | 1,1 | 1,2 | 0,5 | 1 | - | 115 |

## 3b. Cú đâm vách, vào phòng 292 Oxy, chỉ Tether

Phần trăm tính trên số lần Scrapmaw định ra cú đâm. Đâm vách và đâm trụ là lộ lõi, các cột kia thì không.

| Hồ sơ | Đâm vách | Đâm trụ | Trúng người | Trụ che, bỏ cú | Đổi thành cú hãm vì đầu đường là cửa D2 | Số lần lộ lõi mỗi trận thắng P50 | Cách người lúc đâm, P50 (u) | P90 |
|---|---|---|---|---|---|---|---|---|
| Mới | 67% | 3% | 16% | 7% | 5% | 8 | 3,6 | 6,1 |
| Trung bình | 74% | 5% | 8% | 7% | 6% | 7 | 3,7 | 6,3 |
| Giỏi | 79% | 5% | 2% | 8% | 6% | 6 | 3,5 | 6,4 |

## 3c. Đứng sát trụ cả pha 2 cho nó húc trụ

Chỉ Tether. Người chơi luôn đứng giữa Scrapmaw và trụ, chỉ rời ra để né. So với cách chơi thường ở lần thử đầu.

| Hồ sơ | Oxy lúc vào phòng | Thắng lần 1, chơi thường | Thắng lần 1, sát trụ | Lần lộ lõi do đâm trụ, chơi thường | Sát trụ | Cú trúng mỗi trận P50, chơi thường | Sát trụ |
|---|---|---|---|---|---|---|---|
| Mới | 292 | 2% | 5% | 3% | 66% | 17 | 17 |
| Mới | 255 | 0% | 1% | 3% | 66% | 15 | 15 |
| Trung bình | 292 | 78% | 75% | 6% | 61% | 6 | 7 |
| Trung bình | 255 | 48% | 48% | 5% | 59% | 6 | 7 |
| Giỏi | 292 | 100% | 100% | 6% | 71% | 2 | 3 |
| Giỏi | 255 | 99% | 97% | 6% | 71% | 2 | 3 |

## 3d. Thua thì lần sau báo đòn lâu hơn

Chỉ Tether, không Oxy Cell, đánh tới khi thắng, nhiều nhất 12 lần. Mỗi lần thua cộng 0,05 giây vào thời gian báo, tối đa 0,20 giây. Lần đầu không đổi.

| Hồ sơ | Oxy lúc vào phòng | Cộng thời gian báo | Thắng ở lần thứ, P50 | P90 | Chưa thắng sau 12 lần |
|---|---|---|---|---|---|
| Mới | 292 | Không | 4 | 11 | 5,4% |
| Mới | 292 | Có | 3 | 4 | 0,0% |
| Mới | 255 | Không | 11 | hơn 12 | 45,4% |
| Mới | 255 | Có | 4 | 6 | 0,0% |
| Trung bình | 292 | Không | 1 | 2 | 0,0% |
| Trung bình | 292 | Có | 1 | 2 | 0,0% |
| Trung bình | 255 | Không | 2 | 3 | 0,0% |
| Trung bình | 255 | Có | 2 | 3 | 0,0% |

## 4. Oxy của trận thua, hồ sơ trung bình

| Thở theo thời gian | Trúng đòn | Dash | Cú trúng nặng nhất |
|---|---|---|---|
| 102 | 60 | 95 | 11 |

Cú trúng theo đòn, mọi trận trung bình, mỗi trận: `scrapmaw_stab` 1,9, `scrapmaw_charge_long` 1,2, `scrapmaw_charge_wall` 0,6, `scrapmaw_charge_repeat` 0,5, `scrapmaw_whip` 0,5, `scrapmaw_tail` 0,1, `scrapmaw_room_discharge` 0,1.

## 4b. Mốc game thật

Xúc tu 21, vào phòng 292 Oxy, chỉ Tether, cáp chập tắt.

| Nguồn | Giây tới lúc thắng | Oxy còn |
|---|---|---|
| Script né không trễ của Dev 3, ba trận | 70, 71, 83 | 163, 146, 169 |
| Hồ sơ giỏi trong sim, P10 / P50 / P90 | 69 / 80 / 94 | 97 / 133 / 164 |

## 5. Đổi điều kiện

| Điều kiện | Hồ sơ | Thắng lần 1 | Thắng ở lần thứ, P50 | P90 |
|---|---|---|---|---|
| Mang 2 Oxy Cell | Mới | 11% | 2 | 3 |
| Mang 2 Oxy Cell và bình Oxy cấp 1 | Mới | 61% | 1 | 2 |
| Bình Oxy cấp 1 | Mới | 26% | 2 | 2 |
| Mang 2 Oxy Cell | Trung bình | 94% | 1 | 1 |
| Dash bằng một nửa | Trung bình | 43% | 2 | 2 |
| Hai cáp chập vẫn bật | Trung bình | 28% | 2 | 4 |
| Đứng ôm sát Scrapmaw cả trận | Trung bình | 45% | 2 | 3 |
| Đứng ôm sát Scrapmaw cả trận | Giỏi | 98% | 1 | 1 |
| Phản ứng chậm thêm 0,1 giây | Trung bình | 18% | 2 | 4 |
| Phản ứng nhanh hơn 0,1 giây | Trung bình | 71% | 1 | 2 |
| Đọc hụt nhiều hơn 25% | Trung bình | 31% | 2 | 3 |
| Đọc hụt ít hơn 25% | Trung bình | 66% | 1 | 2 |

## 6. Đích

Đạt cả, xét ở mức 255 Oxy: đứng yên không quá 4 giây, đòn nào cũng né được bằng bay thường, ô nào cũng dụ được cú đâm vách, trung bình vào 292 thắng lần đầu 60 tới 80%, trung bình chỉ Tether thắng ở lần 2 hoặc 3 trong 1,5 đến 2 phút và còn từ 25 Oxy, người mới không mang bình thắng ở lần 5 trở xuống và dưới 1% chưa thắng sau 12 lần, trận thua do nhiều cú trúng, ôm sát không dễ hơn đứng xa, đứng sát trụ không dễ hơn chơi thường quá 5 điểm phần trăm.
