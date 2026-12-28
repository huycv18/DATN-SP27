# Sim trận Scrapmaw (GD-148)

Chạy bằng `sim/scrapmaw.mjs`, 300 chuỗi mỗi hồ sơ. Chỉ Plasma Tether cấp 1, không Oxy Cell, bình 330. Phép tính trên mô hình, không phải playtest.

## 1. Đứng yên một chỗ

| Bộ đòn | Neo còn | Cú trúng đầu, chỗ lâu nhất (giây) | Khoảng trống dài nhất giữa hai cú (giây) | Chỗ không bao giờ trúng |
|---|---|---|---|---|
| Bản 130 | 3 | không bao giờ | không bao giờ | 472 trên 652 ô |
| Mới | 3 | 2,32 | 3,00 | 0 trên 652 ô |
| Mới | 2 | 2,32 | 1,90 | 0 trên 652 ô |
| Mới | 1 | 2,32 | 1,90 | 0 trên 652 ô |
| Mới | Pha 2 | 2,58 | 10,52 | 0 trên 652 ô |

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

| Hồ sơ | Oxy lúc vào phòng | Thắng lần 1 | Lần 2, trong số còn thử | Lần 3, trong số còn thử | Thắng ở lần thứ, P50 | P90 | Phút trận thắng P50 | P90 | Phút pha 1 P50 | Cú trúng mỗi trận thắng P50 | Cú trúng mỗi trận thua P50 | Oxy còn khi thắng P50 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Mới | 249 | 0% | 3% | 12% | 8 | hơn 8 | 1,8 | 2,0 | 0,5 | 10 | 15 | 22 |
| Trung bình | 259 | 31% | 54% | 71% | 2 | 3 | 1,7 | 2,0 | 0,5 | 6 | 11 | 58 |
| Giỏi | 267 | 96% | 100% | - | 1 | 1 | 1,6 | 1,9 | 0,4 | 2 | 7 | 112 |

## 4. Oxy của trận thua, hồ sơ trung bình

| Thời gian trôi | Trúng đòn | Dash | Cú trúng nặng nhất |
|---|---|---|---|
| 107 | 103 | 51 | 12 |

Cú trúng theo đòn, mọi trận trung bình, mỗi trận: `scrapmaw_stab` 2,7, `scrapmaw_charge_repeat` 2,3, `scrapmaw_whip` 1,7, `scrapmaw_charge_long` 1,4, `scrapmaw_room_discharge` 0,4, `scrapmaw_tail` 0,0.

## 5. Đổi điều kiện

| Điều kiện | Hồ sơ | Thắng lần 1 | Thắng ở lần thứ, P50 | P90 |
|---|---|---|---|---|
| Mang 2 Oxy Cell | Mới | 0% | 3 | 6 |
| Mang 2 Oxy Cell và bình Oxy cấp 1 | Mới | 16% | 2 | 3 |
| Bình Oxy cấp 1 | Mới | 1% | 3 | 4 |
| Mang 2 Oxy Cell | Trung bình | 60% | 1 | 2 |
| Đứng ôm sát Scrapmaw cả trận | Trung bình | 32% | 2 | 3 |
| Đứng ôm sát Scrapmaw cả trận | Giỏi | 97% | 1 | 1 |
| Phản ứng chậm thêm 0,1 giây | Trung bình | 14% | 3 | 4 |
| Phản ứng nhanh hơn 0,1 giây | Trung bình | 39% | 2 | 3 |
| Đọc hụt nhiều hơn 25% | Trung bình | 17% | 2 | 4 |
| Đọc hụt ít hơn 25% | Trung bình | 44% | 2 | 3 |

## 6. Đích

Đạt cả: đứng yên không quá 4 giây, đòn nào cũng né được bằng bay thường, trung bình thắng ở lần 2 hoặc 3 trong 1,5 đến 2,5 phút, trận thua do nhiều cú trúng, ôm sát không dễ hơn đứng xa.
