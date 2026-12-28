# Sim trận Scrapmaw (GD-148)

Chạy bằng `sim/scrapmaw.mjs`, 500 chuỗi mỗi hồ sơ. Trừ chỗ ghi khác thì chỉ Plasma Tether cấp 1, không Oxy Cell, vào phòng còn 255 Oxy. Oxy tính đủ thở 1 mỗi giây, Dash 4 mỗi cú, trúng đòn, và hai cáp chập H02 trong phòng 12 mỗi lần chạm. Phép tính trên mô hình, không phải playtest.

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
| Mới | Tether | 255 | 1% | 8% | 19% | 6 | hơn 8 | 1,7 | 1,9 | 0,4 | 8 | 11 | 18 |
| Trung bình | Tether | 255 | 43% | 57% | 67% | 2 | 3 | 1,6 | 1,9 | 0,4 | 4 | 6 | 33 |
| Giỏi | Tether | 255 | 96% | 100% | - | 1 | 1 | 1,5 | 1,8 | 0,4 | 1 | 3 | 70 |
| Mới | Tether và Rifle cấp 1 | 255 | 27% | 58% | 55% | 2 | 4 | 1,3 | 1,5 | 0,4 | 9 | 14 | 37 |
| Trung bình | Tether và Rifle cấp 1 | 255 | 91% | 91% | 100% | 1 | 1 | 1,2 | 1,5 | 0,4 | 4 | 8 | 71 |
| Giỏi | Tether và Rifle cấp 1 | 255 | 100% | 100% | - | 1 | 1 | 1,2 | 1,3 | 0,4 | 1 | 4 | 105 |

## 4. Oxy của trận thua, hồ sơ trung bình

| Thở theo thời gian | Trúng đòn | Dash | Cáp chập | Cú trúng nặng nhất |
|---|---|---|---|---|
| 102 | 57 | 81 | 16 | 11 |

Cú trúng theo đòn, mọi trận trung bình, mỗi trận: `scrapmaw_stab` 2,1, `scrapmaw_charge_repeat` 1,3, `scrapmaw_charge_long` 1,1, `scrapmaw_whip` 0,4, `scrapmaw_room_discharge` 0,2, `scrapmaw_tail` 0,1.

## 5. Đổi điều kiện

| Điều kiện | Hồ sơ | Thắng lần 1 | Thắng ở lần thứ, P50 | P90 |
|---|---|---|---|---|
| Mang 2 Oxy Cell | Mới | 10% | 3 | 4 |
| Mang 2 Oxy Cell và bình Oxy cấp 1 | Mới | 54% | 1 | 2 |
| Bình Oxy cấp 1 | Mới | 23% | 2 | 3 |
| Mang 2 Oxy Cell | Trung bình | 90% | 1 | 2 |
| Dash bằng một nửa | Trung bình | 44% | 2 | 3 |
| Đứng ôm sát Scrapmaw cả trận | Trung bình | 38% | 2 | 3 |
| Đứng ôm sát Scrapmaw cả trận | Giỏi | 96% | 1 | 1 |
| Phản ứng chậm thêm 0,1 giây | Trung bình | 21% | 2 | 5 |
| Phản ứng nhanh hơn 0,1 giây | Trung bình | 69% | 1 | 2 |
| Đọc hụt nhiều hơn 25% | Trung bình | 32% | 2 | 4 |
| Đọc hụt ít hơn 25% | Trung bình | 60% | 1 | 3 |

## 6. Đích

Đạt cả: đứng yên không quá 4 giây, đòn nào cũng né được bằng bay thường, trung bình chỉ Tether thắng ở lần 2 hoặc 3 trong 1,5 đến 2 phút và còn từ 30 Oxy, người mới mang hai bình thắng ở lần 5 trở xuống, trận thua do nhiều cú trúng, ôm sát không dễ hơn đứng xa.
