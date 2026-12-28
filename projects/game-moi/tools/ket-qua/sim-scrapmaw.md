# Sim trận Scrapmaw (GD-148)

Chạy bằng `sim/scrapmaw.mjs`, 1500 chuỗi mỗi hồ sơ. Trừ chỗ ghi khác thì chỉ Plasma Tether cấp 1, không Oxy Cell. Vào phòng còn 292 Oxy khi bay thẳng từ Cửa khí, 255 khi có ghé nhặt đồ. Mục 4 và 5 dùng mức 255. Oxy tính đủ thở 1 mỗi giây, Dash 4 mỗi cú, và trúng đòn. Hai cáp chập H02 trong phòng tắt suốt trận. Phép tính trên mô hình, không phải playtest.

## 1. Đứng yên một chỗ

| Bộ đòn | Neo còn | Cú trúng đầu, chỗ lâu nhất (giây) | Khoảng trống dài nhất giữa hai cú (giây) | Chỗ không bao giờ trúng |
|---|---|---|---|---|
| Mới | 3 | 2,32 | 3,00 | 0 trên 652 ô |
| Mới | 2 | 2,32 | 2,20 | 0 trên 652 ô |
| Mới | 1 | 2,32 | 2,20 | 0 trên 652 ô |
| Mới | Pha 2 | 2,58 | 10,52 | 0 trên 652 ô |

## 2. Né bằng bay thường

| Đòn | Báo trước (giây) | Bay ra từ chỗ tệ nhất (giây) | Còn lại để phản ứng (giây) |
|---|---|---|---|
| `scrapmaw_stab` | 1,0 | 0,38 | 0,62 |
| `scrapmaw_whip` | 1,1 | 0,38 | 0,72 |
| `scrapmaw_sweep_near` | 1,3 | 0,59 | 0,71 |
| `scrapmaw_charge_long` | 1,0 | 0,51 | 0,49 |
| `scrapmaw_charge_repeat` | 1,0 | 0,51 | 0,49 |
| `scrapmaw_tail` | 1,0 | 0,47 | 0,53 |
| `scrapmaw_room_discharge` | 1,3 | 0,76 | 0,54 |

## 3. Trận theo hồ sơ

| Hồ sơ | Vũ khí | Oxy lúc vào phòng | Thắng lần 1 | Lần 2, trong số còn thử | Lần 3, trong số còn thử | Thắng ở lần thứ, P50 | P90 | Phút trận thắng P50 | P90 | Phút pha 1 P50 | Cú trúng mỗi trận thắng P50 | Cú trúng mỗi trận thua P50 | Oxy còn khi thắng P50 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Mới | Tether | 292 | 2% | 18% | 35% | 4 | 7 | 1,9 | 2,1 | 0,5 | 10 | 15 | 29 |
| Trung bình | Tether | 292 | 71% | 87% | 89% | 1 | 2 | 1,8 | 2,0 | 0,5 | 6 | 9 | 49 |
| Giỏi | Tether | 292 | 100% | 100% | - | 1 | 1 | 1,6 | 1,9 | 0,5 | 2 | 2 | 104 |
| Mới | Tether và Rifle cấp 1 | 292 | 33% | 64% | 83% | 2 | 3 | 1,5 | 1,7 | 0,5 | 12 | 18 | 53 |
| Trung bình | Tether và Rifle cấp 1 | 292 | 97% | 100% | - | 1 | 1 | 1,4 | 1,6 | 0,5 | 5 | 11 | 94 |
| Giỏi | Tether và Rifle cấp 1 | 292 | 100% | - | - | 1 | 1 | 1,3 | 1,4 | 0,5 | 2 | - | 137 |
| Mới | Tether | 255 | 0% | 7% | 14% | 6 | hơn 8 | 1,8 | 2,0 | 0,5 | 8 | 12 | 18 |
| Trung bình | Tether | 255 | 44% | 59% | 73% | 2 | 3 | 1,7 | 1,9 | 0,5 | 4 | 7 | 30 |
| Giỏi | Tether | 255 | 97% | 100% | - | 1 | 1 | 1,6 | 1,9 | 0,5 | 2 | 4 | 68 |
| Mới | Tether và Rifle cấp 1 | 255 | 18% | 48% | 66% | 2 | 4 | 1,4 | 1,6 | 0,5 | 9 | 15 | 35 |
| Trung bình | Tether và Rifle cấp 1 | 255 | 89% | 100% | - | 1 | 2 | 1,3 | 1,6 | 0,5 | 5 | 9 | 62 |
| Giỏi | Tether và Rifle cấp 1 | 255 | 100% | 100% | - | 1 | 1 | 1,3 | 1,4 | 0,5 | 2 | 6 | 100 |

## 4. Oxy của trận thua, hồ sơ trung bình

| Thở theo thời gian | Trúng đòn | Dash | Cú trúng nặng nhất |
|---|---|---|---|
| 106 | 62 | 89 | 11 |

Cú trúng theo đòn, mọi trận trung bình, mỗi trận: `scrapmaw_stab` 2,4, `scrapmaw_charge_repeat` 1,3, `scrapmaw_charge_long` 1,1, `scrapmaw_whip` 0,5, `scrapmaw_room_discharge` 0,3, `scrapmaw_tail` 0,0.

## 4b. Mốc game thật

Xúc tu 21, vào phòng 292 Oxy, chỉ Tether, cáp chập tắt.

| Nguồn | Giây tới lúc thắng | Oxy còn |
|---|---|---|
| Script né không trễ của Dev 3, ba trận | 70, 71, 83 | 163, 146, 169 |
| Hồ sơ giỏi trong sim, P10 / P50 / P90 | 76 / 93 / 111 | 85 / 121 / 156 |

## 5. Đổi điều kiện

| Điều kiện | Hồ sơ | Thắng lần 1 | Thắng ở lần thứ, P50 | P90 |
|---|---|---|---|---|
| Mang 2 Oxy Cell | Mới | 9% | 3 | 4 |
| Mang 2 Oxy Cell và bình Oxy cấp 1 | Mới | 54% | 1 | 2 |
| Bình Oxy cấp 1 | Mới | 24% | 2 | 3 |
| Mang 2 Oxy Cell | Trung bình | 91% | 1 | 1 |
| Dash bằng một nửa | Trung bình | 41% | 2 | 3 |
| Hai cáp chập vẫn bật | Trung bình | 30% | 2 | 4 |
| Đứng ôm sát Scrapmaw cả trận | Trung bình | 41% | 2 | 3 |
| Đứng ôm sát Scrapmaw cả trận | Giỏi | 96% | 1 | 1 |
| Phản ứng chậm thêm 0,1 giây | Trung bình | 19% | 2 | 4 |
| Phản ứng nhanh hơn 0,1 giây | Trung bình | 63% | 1 | 2 |
| Đọc hụt nhiều hơn 25% | Trung bình | 29% | 2 | 4 |
| Đọc hụt ít hơn 25% | Trung bình | 54% | 1 | 3 |

## 6. Đích

Đạt cả, xét ở mức 255 Oxy: đứng yên không quá 4 giây, đòn nào cũng né được bằng bay thường, trung bình chỉ Tether thắng ở lần 2 hoặc 3 trong 1,5 đến 2 phút và còn từ 30 Oxy, người mới mang hai bình thắng ở lần 5 trở xuống, trận thua do nhiều cú trúng, ôm sát không dễ hơn đứng xa.
