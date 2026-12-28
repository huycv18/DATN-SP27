# Sim trận Scrapmaw (GD-148)

Chạy bằng `sim/scrapmaw.mjs`, 300 chuỗi mỗi hồ sơ. Trừ chỗ ghi khác thì chỉ Plasma Tether cấp 1, không Oxy Cell, bình 330. Phép tính trên mô hình, không phải playtest.

## 1. Đứng yên một chỗ

| Bộ đòn | Neo còn | Cú trúng đầu, chỗ lâu nhất (giây) | Khoảng trống dài nhất giữa hai cú (giây) | Chỗ không bao giờ trúng |
|---|---|---|---|---|
| Bản 130 | 3 | không bao giờ | không bao giờ | 472 trên 652 ô |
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
| Mới | Tether | 249 | 0% | 7% | 23% | 5 | hơn 8 | 2,2 | 2,4 | 0,6 | 11 | 16 | 23 |
| Trung bình | Tether | 259 | 38% | 64% | 82% | 2 | 3 | 2,1 | 2,4 | 0,5 | 6 | 10 | 38 |
| Giỏi | Tether | 267 | 100% | - | - | 1 | 1 | 2,0 | 2,3 | 0,5 | 1 | - | 106 |
| Mới | Tether và Rifle cấp 1 | 249 | 14% | 56% | 74% | 2 | 4 | 1,6 | 1,9 | 0,6 | 12 | 20 | 47 |
| Trung bình | Tether và Rifle cấp 1 | 259 | 91% | 92% | 100% | 1 | 1 | 1,5 | 1,9 | 0,5 | 7 | 11 | 84 |
| Giỏi | Tether và Rifle cấp 1 | 267 | 100% | - | - | 1 | 1 | 1,3 | 1,6 | 0,5 | 1 | - | 162 |

## 4. Oxy của trận thua, hồ sơ trung bình

| Thời gian trôi | Trúng đòn | Dash | Cú trúng nặng nhất |
|---|---|---|---|
| 132 | 69 | 59 | 9 |

Cú trúng theo đòn, mọi trận trung bình, mỗi trận: `scrapmaw_stab` 2,9, `scrapmaw_charge_repeat` 2,1, `scrapmaw_charge_long` 1,7, `scrapmaw_whip` 0,7, `scrapmaw_room_discharge` 0,5, `scrapmaw_tail` 0,0.

## 5. Đổi điều kiện

| Điều kiện | Hồ sơ | Thắng lần 1 | Thắng ở lần thứ, P50 | P90 |
|---|---|---|---|---|
| Mang 2 Oxy Cell | Mới | 6% | 3 | 4 |
| Mang 2 Oxy Cell và bình Oxy cấp 1 | Mới | 41% | 2 | 3 |
| Bình Oxy cấp 1 | Mới | 13% | 2 | 4 |
| Mang 2 Oxy Cell | Trung bình | 89% | 1 | 2 |
| Đứng ôm sát Scrapmaw cả trận | Trung bình | 35% | 2 | 3 |
| Đứng ôm sát Scrapmaw cả trận | Giỏi | 99% | 1 | 1 |
| Phản ứng chậm thêm 0,1 giây | Trung bình | 14% | 2 | 4 |
| Phản ứng nhanh hơn 0,1 giây | Trung bình | 72% | 1 | 2 |
| Đọc hụt nhiều hơn 25% | Trung bình | 25% | 2 | 3 |
| Đọc hụt ít hơn 25% | Trung bình | 49% | 2 | 3 |

## 6. Đích

Đạt cả: đứng yên không quá 4 giây, đòn nào cũng né được bằng bay thường, trung bình thắng ở lần 2 hoặc 3 trong 1,5 đến 2,5 phút cả khi có Rifle, trận thua do nhiều cú trúng, ôm sát không dễ hơn đứng xa.
