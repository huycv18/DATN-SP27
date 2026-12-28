# Sim trận Scrapmaw (GD-148)

Chạy bằng `sim/scrapmaw.mjs`, 300 chuỗi mỗi hồ sơ. Trừ chỗ ghi khác thì chỉ Plasma Tether cấp 1, không Oxy Cell, bình 330. Phép tính trên mô hình, không phải playtest.

## 1. Đứng yên một chỗ

| Bộ đòn | Neo còn | Cú trúng đầu, chỗ lâu nhất (giây) | Khoảng trống dài nhất giữa hai cú (giây) | Chỗ không bao giờ trúng |
|---|---|---|---|---|
| Bản 130 | 3 | không bao giờ | không bao giờ | 472 trên 652 ô |
| Mới | 3 | 2,32 | 3,00 | 0 trên 652 ô |
| Mới | 2 | 2,32 | 1,90 | 0 trên 652 ô |
| Mới | 1 | 2,32 | 1,90 | 0 trên 652 ô |
| Mới | Pha 2 | 2,58 | 10,62 | 0 trên 652 ô |

## 2. Né bằng bay thường

| Đòn | Báo trước (giây) | Bay ra từ chỗ tệ nhất (giây) | Còn lại để phản ứng (giây) |
|---|---|---|---|
| `scrapmaw_stab` | 1,0 | 0,38 | 0,62 |
| `scrapmaw_whip` | 0,8 | 0,38 | 0,42 |
| `scrapmaw_sweep_near` | 1,3 | 0,59 | 0,71 |
| `scrapmaw_charge_long` | 1,0 | 0,51 | 0,49 |
| `scrapmaw_charge_repeat` | 0,8 | 0,51 | 0,29 |
| `scrapmaw_tail` | 1,0 | 0,47 | 0,53 |
| `scrapmaw_room_discharge` | 1,3 | 0,76 | 0,54 |

## 3. Trận theo hồ sơ

| Hồ sơ | Vũ khí | Oxy lúc vào phòng | Thắng lần 1 | Lần 2, trong số còn thử | Lần 3, trong số còn thử | Thắng ở lần thứ, P50 | P90 | Phút trận thắng P50 | P90 | Phút pha 1 P50 | Cú trúng mỗi trận thắng P50 | Cú trúng mỗi trận thua P50 | Oxy còn khi thắng P50 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Mới | Tether | 249 | 0% | 3% | 7% | 9 | hơn 8 | 2,0 | 2,2 | 0,6 | 12 | 17 | 17 |
| Trung bình | Tether | 259 | 15% | 38% | 69% | 3 | 4 | 2,1 | 2,4 | 0,5 | 6 | 11 | 37 |
| Giỏi | Tether | 267 | 91% | 96% | 100% | 1 | 1 | 2,0 | 2,3 | 0,5 | 3 | 7 | 74 |
| Mới | Tether và Rifle cấp 1 | 249 | 1% | 35% | 53% | 3 | 5 | 1,5 | 1,8 | 0,6 | 13 | 19 | 36 |
| Trung bình | Tether và Rifle cấp 1 | 259 | 65% | 92% | 100% | 1 | 2 | 1,5 | 1,8 | 0,5 | 8 | 13 | 65 |
| Giỏi | Tether và Rifle cấp 1 | 267 | 100% | - | - | 1 | 1 | 1,3 | 1,6 | 0,5 | 3 | - | 128 |

## 4. Oxy của trận thua, hồ sơ trung bình

| Thời gian trôi | Trúng đòn | Dash | Cú trúng nặng nhất |
|---|---|---|---|
| 120 | 85 | 56 | 10 |

Cú trúng theo đòn, mọi trận trung bình, mỗi trận: `scrapmaw_stab` 2,7, `scrapmaw_charge_repeat` 2,7, `scrapmaw_whip` 1,9, `scrapmaw_charge_long` 1,4, `scrapmaw_room_discharge` 0,6, `scrapmaw_tail` 0,0.

## 5. Đổi điều kiện

| Điều kiện | Hồ sơ | Thắng lần 1 | Thắng ở lần thứ, P50 | P90 |
|---|---|---|---|---|
| Mang 2 Oxy Cell | Mới | 3% | 3 | 6 |
| Mang 2 Oxy Cell và bình Oxy cấp 1 | Mới | 15% | 2 | 3 |
| Bình Oxy cấp 1 | Mới | 5% | 3 | 6 |
| Mang 2 Oxy Cell | Trung bình | 58% | 1 | 2 |
| Đứng ôm sát Scrapmaw cả trận | Trung bình | 15% | 3 | 4 |
| Đứng ôm sát Scrapmaw cả trận | Giỏi | 94% | 1 | 1 |
| Phản ứng chậm thêm 0,1 giây | Trung bình | 8% | 3 | 6 |
| Phản ứng nhanh hơn 0,1 giây | Trung bình | 23% | 2 | 4 |
| Đọc hụt nhiều hơn 25% | Trung bình | 9% | 3 | 5 |
| Đọc hụt ít hơn 25% | Trung bình | 24% | 2 | 4 |

## 6. Đích

Đạt cả: đứng yên không quá 4 giây, đòn nào cũng né được bằng bay thường, trung bình thắng ở lần 2 hoặc 3 trong 1,5 đến 2,5 phút cả khi có Rifle, trận thua do nhiều cú trúng, ôm sát không dễ hơn đứng xa.
