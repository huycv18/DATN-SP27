# Vệt sáng chỉ đường và nút X (GD-206, GD-205, bản 160)

Thử trên ảnh chụp trạm: `to-chi-duong.png`. Chạy lại: `python -B -X utf8 ve_chi_duong.py <ảnh trạm>`.

| File trong `xuat/` | Cỡ | Là gì |
|---|---|---|
| `chi-vet.webp` | 200 x 104 | Một vệt, vẽ nằm trên mặt sàn, 216 px bằng 1 u, đầu tròn quay về +x |
| `chi-dich.webp` | 368 x 368 | Bốn góc ngàm trên sàn ở chỗ đứng cuối đường, 216 px bằng 1 u |
| `nut-dong-thuong`, `-tro`, `-bam` | 192 x 198 | Nút X, hiện 59 x 61 px thì phần nhìn thấy đúng 48 x 48. Vùng chạm từ 48 |

## Đặt vệt lên sàn

Hướng đi trong thế giới là (dx, dz) dài 1, c = 108 x 0,7071 x tỉ lệ camera, d = 54 x tỉ lệ camera:

`g.transform((dx - dz) * c / 216, -(dx + dz) * d / 216, (-dz - dx) * c / 216, -(dx - dz) * d / 216, X, Y)` rồi `drawImage` với tâm hình ở (0, 0).

- Cách nhau 0,9 u. Đoạn đầu ở chân cũng dùng `chi-vet`, cách chân 0,8 u, vệt cuối dừng trước `chi-dich` 1 u.
- Đường bo góc ở cửa bán kính khoảng 0,6 u, vệt quay theo tiếp tuyến.
- Vẽ ngay sau sàn, dưới đồ đạc và người. Hòa màu thường, vì `lighter` làm vệt chìm trên sàn sáng.
- Độ đậm nền 0,55. Một sóng sáng lên 1 chạy từ chân tới đích, 3 u mỗi giây, cách nhau 5 u. Bật giảm chuyển động thì đứng yên ở 0,8.
- `chi-dich` đậm 0,7 tới 1, nhịp 1,2 giây. Người bước vào thì mờ đi trong 0,3 giây.
- Màu bạc hà lấy theo dấu mục tiêu đang dùng trong trạm. Có vệt rồi thì bỏ mũi tên rơi trên đầu bảng tên, giữ bảng tên.

## Nút X

Góc phải trên của bảng, tâm nút trùng góc bảng rồi lùi vào 20 px mỗi chiều. Màn thấp 750 x 260 giữ nguyên cỡ, không thu. Miếng vải navy viền sáng nên nổi trên cả bảng ngà lẫn bảng navy.
