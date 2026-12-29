# Mảnh nối cho khung rộng (GD-155, ART-89)

Art Lead, 2026-12-29. Dành cho Dev 2. Tranh cũ không đổi file nào, mảnh chỉ nạp khi khung rộng hơn 16:9 (`rongHon: 1.78`).

| Cảnh | Mảnh | Cỡ px | Tải | Khi mở | Trần |
|---|---|---|---|---|---|
| Cảng | `canh/KH07-giao-thuong-rong/` trai, phai | 910 x 1498 mỗi mảnh | 150 KB | 10,9 MB | 12 MB |
| Home | `tam-concept/nen/nen-home-trai.webp`, `nen-home-phai.webp` | 590 x 941 mỗi mảnh | 78 KB | 4,4 MB | 5 MB |
| Bến Ember | `canh/BEN-EMBER-rong/` trai, khe, phu | xem `bang.json` | 251 KB | 9,6 MB | 10 MB |

Bản nhẹ thu nửa cỡ bằng `xuat_nho.py` sau khi mảnh có tên trong bảng hình. Riêng Home rộng dưới 1.000 px nên script giữ nguyên cỡ.

## Cảng

Xem mục cuối của [cang-giao-thuong.md](cang-giao-thuong.md).

## Home

- Tranh 1672 x 941 vẽ rộng 1920, nên mỗi mảnh rộng 677,5 px trên khung 1080 và đặt sát hai mép tranh. Mảnh cao bằng tranh.
- Ba tấm phải phóng cùng tâm và cùng tỷ lệ, vì màn trình chiếu có phóng từ 1,07 về 1,01 (`trinh-chieu.mjs`, hàm `home`).
- Bỏ lớp tan mép `.ui-goc.rong .ui-man-lop .ui-nen-tranh` cho Home khi đã có hai mảnh, nếu không chỗ nối bị tối thành hai vệt.
- Mảnh đã tối dần sẵn ra ngoài.
- Hai mảnh chưa ghi trong `khai-bao-nen.json`, để `gop-anh.mjs` không đổi kết quả trước khi bạn nối. Tên khóa đề xuất: `nen-home-trai`, `nen-home-phai`.

## Bến Ember, mép trái

- `bang.json` nằm trong thư mục con, khóa `canh:wake:rong`. Thứ tự vẽ từng mảnh:

| Mảnh | Chỗ trong `canh:wake` | Lấp gì |
|---|---|---|
| `trai`, `khe` | trước mọi lớp BEN-EMBER | dải trái phía dưới, và khoảng hở tối dưới mái vòm |
| `phu` | ngay SAU lớp ghi ở trường `sau`, tức "Khoang trạm sau 4" | trọn mái vòm trái và thân tàu cạnh nó, che nửa vòm cũ và nét nâu của mép rách cũ |

- Ba mái vòm còn lại vẽ sau nên vẫn đè lên `phu`. Đặt sai chỗ là lộ hai mái vòm chồng nhau.
- Các mảnh thêm 300 px so với mép cắt -4533, tới x -4833.
- Code chèn mẫu, đã chạy được trong game: `art/C/20-boi-canh/chup_ben.mjs`.
- Sửa `MEP_BEN.x` trong `core/camera.mjs` từ -4533 thành -4833, giữ `y0` -2177, `y1` 223. Ở chỗ xuất phát camera không còn phải đẩy. Bay xa hơn về phía trái thì vẫn đẩy như bản 136.
- Mép trái của mảnh cắt thẳng, dựa vào việc camera không lộ quá -4833.

## Chưa kiểm

Bến Ember đã chụp trong game ở chỗ xuất phát, 962 x 325, có ánh sáng thật. Cảng và Home mới là ảnh ghép ngoài game. Nối xong gửi Art Lead ảnh 962 x 325 và 2560 x 1080.
