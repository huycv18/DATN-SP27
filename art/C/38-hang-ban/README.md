# Bộ hàng bán mới và tàu hỏng (GD-183, đợt 84)

Chưa hình nào vào game, chờ Lead xem. Vẽ lại từ `goc/` bằng bốn script, chạy `python -B -X utf8 <tên>.py`.

| Script | Tờ xem | Xuất ra `xuat/` |
|---|---|---|
| `mon.py` | `to-mon.png`, `thu-mu-mon.png` cho gd-qa | Bảy món, 128 px |
| `hong.py` | `to-hong.png` | `tau/<tàu>-<món>-hong.webp`, `-lanh.webp`, bảng `tau.json` |
| `nghe.py` | `to-nghe.png` | `tau/keo-xac`, `deo-bang`, `ca-nha`, `nhat-vun` |
| `fizzo.py` | `to-fizzo.png` | Phác, chưa phải hình dùng |

## Ghép lớp

- Mọi lớp và bốn tàu nghề cùng khung 460 x 372. Hình tàu cũ đặt ở (72, 104) của khung.
- Bốn nghề dùng chung thân TA02, nên lớp chỗ hỏng `TA02-*` đè lên tàu nào cũng khớp.
- Lớp `cap` vẽ sau tàu. Sáu lớp còn lại vẽ trước tàu.
- Tàu quay hướng kia thì lật ngang cả khung.
- Chữa xong: tắt lớp `hong`, bật lớp `lanh`. Tấm vá và chụp mũi giữ tới khi tàu rời. Vệt sáng ở kính, quầng đèn chỉ hiện khoảng nửa giây. Thuốc tê không có lớp `lanh`.
- Khói vá phụt liên tục, tia lửa đuôi chớp ngắt quãng.
