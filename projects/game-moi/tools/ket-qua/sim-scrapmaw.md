# Sim trận Scrapmaw (GD-148)

Chạy bằng `sim/scrapmaw.mjs`, 500 chuỗi mỗi hồ sơ. Trừ chỗ ghi khác thì chỉ Plasma Tether cấp 1, không Oxy Cell, vào phòng còn 255 Oxy. Oxy tính đủ thở 1 mỗi giây, Dash 4 mỗi cú, và trúng đòn. Hai cáp chập H02 trong phòng tắt suốt trận. Phép tính trên mô hình, không phải playtest.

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
| Mới | Tether | 255 | 0% | 9% | 14% | 6 | hơn 8 | 1,8 | 2,0 | 0,5 | 8 | 12 | 18 |
| Trung bình | Tether | 255 | 41% | 64% | 74% | 2 | 3 | 1,7 | 2,0 | 0,5 | 4 | 7 | 30 |
| Giỏi | Tether | 255 | 97% | 100% | - | 1 | 1 | 1,6 | 1,9 | 0,5 | 2 | 4 | 66 |
| Mới | Tether và Rifle cấp 1 | 255 | 17% | 55% | 67% | 2 | 4 | 1,4 | 1,6 | 0,5 | 9 | 15 | 35 |
| Trung bình | Tether và Rifle cấp 1 | 255 | 89% | 100% | - | 1 | 2 | 1,3 | 1,6 | 0,5 | 5 | 9 | 62 |
| Giỏi | Tether và Rifle cấp 1 | 255 | 100% | 100% | - | 1 | 1 | 1,3 | 1,4 | 0,5 | 2 | 6 | 100 |

## 4. Oxy của trận thua, hồ sơ trung bình

| Thở theo thời gian | Trúng đòn | Dash | Cú trúng nặng nhất |
|---|---|---|---|
| 106 | 63 | 88 | 11 |

Cú trúng theo đòn, mọi trận trung bình, mỗi trận: `scrapmaw_stab` 2,3, `scrapmaw_charge_repeat` 1,4, `scrapmaw_charge_long` 1,1, `scrapmaw_whip` 0,5, `scrapmaw_room_discharge` 0,3, `scrapmaw_tail` 0,0.

## 5. Đổi điều kiện

| Điều kiện | Hồ sơ | Thắng lần 1 | Thắng ở lần thứ, P50 | P90 |
|---|---|---|---|---|
| Mang 2 Oxy Cell | Mới | 6% | 3 | 4 |
| Mang 2 Oxy Cell và bình Oxy cấp 1 | Mới | 54% | 1 | 2 |
| Bình Oxy cấp 1 | Mới | 24% | 2 | 3 |
| Mang 2 Oxy Cell | Trung bình | 92% | 1 | 1 |
| Dash bằng một nửa | Trung bình | 41% | 2 | 3 |
| Hai cáp chập vẫn bật | Trung bình | 30% | 2 | 4 |
| Vào phòng còn 292 Oxy | Mới | 1% | 4 | 8 |
| Vào phòng còn 292 Oxy | Trung bình | 72% | 1 | 2 |
| Đứng ôm sát Scrapmaw cả trận | Trung bình | 44% | 2 | 3 |
| Đứng ôm sát Scrapmaw cả trận | Giỏi | 96% | 1 | 1 |
| Phản ứng chậm thêm 0,1 giây | Trung bình | 20% | 2 | 4 |
| Phản ứng nhanh hơn 0,1 giây | Trung bình | 60% | 1 | 3 |
| Đọc hụt nhiều hơn 25% | Trung bình | 30% | 2 | 3 |
| Đọc hụt ít hơn 25% | Trung bình | 55% | 1 | 3 |

## 6. Đích

Đạt cả: đứng yên không quá 4 giây, đòn nào cũng né được bằng bay thường, trung bình chỉ Tether thắng ở lần 2 hoặc 3 trong 1,5 đến 2 phút và còn từ 30 Oxy, người mới mang hai bình thắng ở lần 5 trở xuống, trận thua do nhiều cú trúng, ôm sát không dễ hơn đứng xa.
