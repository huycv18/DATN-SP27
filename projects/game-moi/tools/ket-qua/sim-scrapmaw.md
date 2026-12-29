# Sim trận Scrapmaw (GD-148, GD-164)

Chạy bằng `sim/scrapmaw.mjs`, 1500 chuỗi mỗi hồ sơ. Trừ chỗ ghi khác thì chỉ Plasma Tether cấp 1, không Oxy Cell. Vào phòng còn 292 Oxy khi bay thẳng từ Cửa khí, 255 khi có ghé nhặt đồ. Mục 4 và 5 dùng mức 255. Oxy tính đủ thở 1 mỗi giây, Dash 4 mỗi cú, và trúng đòn. Hai cáp chập H02 trong phòng tắt suốt trận. Phép tính trên mô hình, không phải playtest.

## 1. Đứng yên một chỗ

| Bộ đòn | Neo còn | Cú trúng đầu, chỗ lâu nhất (giây) | Khoảng trống dài nhất giữa hai cú (giây) | Chỗ không bao giờ trúng |
|---|---|---|---|---|
| Mới | 3 | 2,32 | 3,00 | 0 trên 652 ô |
| Mới | 2 | 2,32 | 2,20 | 0 trên 652 ô |
| Mới | 1 | 2,32 | 2,20 | 0 trên 652 ô |
| Mới | Pha 2 | 2,50 | 8,54 | 0 trên 652 ô |

## 1b. Dụ cú đâm vách từ mọi chỗ

Pha 2. Người chơi giữ một chỗ, chỉ rời ra để né rồi quay lại, không bắn. Mỗi ô 0,5 u thử 4 lần, mỗi lần 90 giây.

| Số ô | Ô không dụ được | Giây tới cú đâm vách đầu, P50 | P90 | Lâu nhất | Ô lâu nhất (x, z) | Số cú đâm trong 90 giây, ô ít nhất | P50 |
|---|---|---|---|---|---|---|---|
| 688 | 0 | 9,1 | 16,2 | 65,2 | 46,5, 6,0 | 2 | 7 |

## 2. Né bằng bay thường

| Đòn | Báo trước (giây) | Bay ra từ chỗ tệ nhất (giây) | Còn lại để phản ứng (giây) |
|---|---|---|---|
| `scrapmaw_stab` | 1,0 | 0,38 | 0,62 |
| `scrapmaw_whip` | 1,1 | 0,38 | 0,72 |
| `scrapmaw_sweep_near` | 1,3 | 0,59 | 0,71 |
| `scrapmaw_charge_long` | 1,0 | 0,51 | 0,49 |
| `scrapmaw_charge_repeat` | 1,0 | 0,51 | 0,49 |
| `scrapmaw_charge_wall` | 1,2 | 0,51 | 0,69 |
| `scrapmaw_tail` | 1,0 | 0,47 | 0,53 |
| `scrapmaw_room_discharge` | 1,3 | 0,76 | 0,54 |

## 3. Trận theo hồ sơ

| Hồ sơ | Vũ khí | Oxy lúc vào phòng | Thắng lần 1 | Lần 2, trong số còn thử | Lần 3, trong số còn thử | Thắng ở lần thứ, P50 | P90 | Phút trận thắng P50 | P90 | Phút pha 1 P50 | Cú trúng mỗi trận thắng P50 | Cú trúng mỗi trận thua P50 | Oxy còn khi thắng P50 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Mới | Tether | 292 | 6% | 19% | 29% | 4 | hơn 8 | 1,8 | 2,0 | 0,5 | 10 | 14 | 21 |
| Trung bình | Tether | 292 | 77% | 87% | 91% | 1 | 2 | 1,8 | 2,0 | 0,5 | 5 | 8 | 46 |
| Giỏi | Tether | 292 | 100% | 100% | - | 1 | 1 | 1,5 | 1,8 | 0,5 | 2 | 4 | 105 |
| Mới | Tether và Rifle cấp 1 | 292 | 75% | 89% | 85% | 1 | 2 | 1,3 | 1,5 | 0,5 | 12 | 18 | 61 |
| Trung bình | Tether và Rifle cấp 1 | 292 | 100% | - | - | 1 | 1 | 1,2 | 1,4 | 0,5 | 4 | - | 116 |
| Giỏi | Tether và Rifle cấp 1 | 292 | 100% | - | - | 1 | 1 | 1,1 | 1,3 | 0,5 | 1 | - | 149 |
| Mới | Tether | 255 | 1% | 5% | 7% | hơn 8 | hơn 8 | 1,7 | 1,9 | 0,5 | 8 | 11 | 14 |
| Trung bình | Tether | 255 | 45% | 58% | 66% | 2 | 3 | 1,7 | 1,9 | 0,5 | 4 | 6 | 27 |
| Giỏi | Tether | 255 | 98% | 100% | - | 1 | 1 | 1,5 | 1,7 | 0,5 | 2 | 4 | 69 |
| Mới | Tether và Rifle cấp 1 | 255 | 54% | 75% | 78% | 1 | 3 | 1,3 | 1,4 | 0,5 | 11 | 15 | 39 |
| Trung bình | Tether và Rifle cấp 1 | 255 | 98% | 100% | - | 1 | 1 | 1,2 | 1,4 | 0,5 | 4 | 9 | 80 |
| Giỏi | Tether và Rifle cấp 1 | 255 | 100% | - | - | 1 | 1 | 1,1 | 1,3 | 0,5 | 1 | - | 112 |

## 3b. Cú đâm vách, vào phòng 292 Oxy, chỉ Tether

Phần trăm tính trên số lần Scrapmaw định ra cú đâm. Đâm vách là lộ lõi, bốn cột kia thì không.

| Hồ sơ | Đâm vách | Trúng người | Trụ che, bỏ cú | Đổi thành cú hãm vì đầu đường là cửa D2 | Đổi thành cú hãm vì vướng trụ | Số lần lộ lõi mỗi trận thắng P50 | Cách người lúc đâm, P50 (u) | P90 |
|---|---|---|---|---|---|---|---|---|
| Mới | 65% | 10% | 16% | 4% | 3% | 7 | 3,8 | 6,5 |
| Trung bình | 71% | 4% | 15% | 5% | 4% | 7 | 3,7 | 6,4 |
| Giỏi | 76% | 1% | 14% | 5% | 4% | 6 | 3,6 | 6,4 |

## 4. Oxy của trận thua, hồ sơ trung bình

| Thở theo thời gian | Trúng đòn | Dash | Cú trúng nặng nhất |
|---|---|---|---|
| 105 | 57 | 95 | 11 |

Cú trúng theo đòn, mọi trận trung bình, mỗi trận: `scrapmaw_stab` 2,0, `scrapmaw_charge_long` 1,3, `scrapmaw_charge_repeat` 0,7, `scrapmaw_whip` 0,5, `scrapmaw_charge_wall` 0,3, `scrapmaw_tail` 0,2, `scrapmaw_room_discharge` 0,2.

## 4b. Mốc game thật

Xúc tu 21, vào phòng 292 Oxy, chỉ Tether, cáp chập tắt.

| Nguồn | Giây tới lúc thắng | Oxy còn |
|---|---|---|
| Script né không trễ của Dev 3, ba trận | 70, 71, 83 | 163, 146, 169 |
| Hồ sơ giỏi trong sim, P10 / P50 / P90 | 71 / 85 / 100 | 83 / 126 / 160 |

## 5. Đổi điều kiện

| Điều kiện | Hồ sơ | Thắng lần 1 | Thắng ở lần thứ, P50 | P90 |
|---|---|---|---|---|
| Mang 2 Oxy Cell | Mới | 24% | 2 | 4 |
| Mang 2 Oxy Cell và bình Oxy cấp 1 | Mới | 84% | 1 | 2 |
| Bình Oxy cấp 1 | Mới | 48% | 2 | 3 |
| Mang 2 Oxy Cell | Trung bình | 94% | 1 | 1 |
| Dash bằng một nửa | Trung bình | 52% | 1 | 2 |
| Hai cáp chập vẫn bật | Trung bình | 29% | 2 | 5 |
| Đứng ôm sát Scrapmaw cả trận | Trung bình | 24% | 2 | 4 |
| Đứng ôm sát Scrapmaw cả trận | Giỏi | 95% | 1 | 1 |
| Phản ứng chậm thêm 0,1 giây | Trung bình | 23% | 2 | 5 |
| Phản ứng nhanh hơn 0,1 giây | Trung bình | 60% | 1 | 3 |
| Đọc hụt nhiều hơn 25% | Trung bình | 39% | 2 | 4 |
| Đọc hụt ít hơn 25% | Trung bình | 59% | 1 | 3 |

## 6. Đích

Đạt cả, xét ở mức 255 Oxy: đứng yên không quá 4 giây, đòn nào cũng né được bằng bay thường, ô nào cũng dụ được cú đâm vách, trung bình vào 292 thắng lần đầu 60 tới 80%, trung bình chỉ Tether thắng ở lần 2 hoặc 3 trong 1,5 đến 2 phút và còn từ 25 Oxy, người mới mang hai bình thắng ở lần 5 trở xuống, trận thua do nhiều cú trúng, ôm sát không dễ hơn đứng xa.
