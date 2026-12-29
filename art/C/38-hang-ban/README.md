# Bộ hàng bán mới và tàu hỏng (GD-183, đợt 84)

Chưa hình nào vào game, chờ Lead xem. Vẽ lại từ `goc/` bằng năm script, chạy `python -B -X utf8 <tên>.py`.

| Script | Tờ xem | Xuất ra `xuat/` |
|---|---|---|
| `mon.py` | `to-mon.png`, `thu-mu-mon.png` cho gd-qa | Bảy món, 128 px |
| `hong.py` | `to-hong.png` | `tau/<tàu>-<món>-hong.webp`, `-lanh.webp`, bảng `tau.json` |
| `nghe.py` | `to-nghe.png` | `tau/keo-xac`, `deo-bang`, `ca-nha`, `nhat-vun` |
| `goi.py` | | Dồn mọi lớp tàu vào `tau-hong.webp` và `tau-hong.json`, tự kiểm ráp lại |
| `fizzo.py` | `to-fizzo.png` | Phác, chưa phải hình dùng |

## Ghép lớp

- Mọi lớp và bốn tàu nghề cùng khung 460 x 372. Hình tàu cũ đặt ở (72, 104) của khung.
- Bốn nghề dùng chung thân TA02, nên lớp chỗ hỏng `TA02-*` đè lên tàu nào cũng khớp.
- Lớp `cap` vẽ sau tàu. Sáu lớp còn lại vẽ trước tàu.
- Tàu quay hướng kia thì lật ngang cả khung.
- Chữa xong: tắt lớp `hong`, bật lớp `lanh`. Tấm vá và chụp mũi giữ tới khi tàu rời. Vệt sáng ở kính, quầng đèn chỉ hiện khoảng nửa giây. Thuốc tê không có lớp `lanh`.
- Khói vá phụt liên tục, tia lửa đuôi chớp ngắt quãng.
- Vào game chỉ chép hai file `tau-hong.*`, không chép 30 file lẻ. Mã món: `CGO-101` Bộ vá vỏ, `115` Cáp kéo tàu, `116` Bình đẩy, `161` Lõi lọc khí, `162` Tấm chắn nhiệt, `163` Thuốc tê, `164` Pin khởi động.
- **Chưa chép đè `CGO-101` trong `anh/` và chưa gỡ chín hình cũ** (102, 103, 104, 109, 113, 151 tới 154) cho tới khi mã bản 148 đã đổi, nếu không bản 147 hỏng.
