# Mảnh nối cho khung rộng (GD-155, ART-89)

Art Lead, 2026-12-29. Dành cho Dev 2. Tranh cũ không đổi file nào, mảnh chỉ nạp khi khung rộng hơn 16:9 (`rongHon: 1.78`).

**Luật soi (GDM, 2026-12-29): mọi mảnh nối phải soi ở cỡ thật trước khi gửi.** Cắt riêng từng chỗ nối, xem ở 1:1 hoặc phóng gấp đôi, chạy hết chiều cao tranh. Ảnh thu nhỏ không tính: vết cắt ở Home đã lọt qua cả Art Lead và GDM vì chỉ xem ảnh thu nhỏ.

| Cảnh | Mảnh | Cỡ px | Tải | Khi mở | Trần |
|---|---|---|---|---|---|
| Cảng | `canh/KH07-giao-thuong-rong/` trai, phai | 910 x 1498 mỗi mảnh | 150 KB | 10,9 MB | 12 MB |
| Home | `tam-concept/nen/nen-home-trai.webp`, `nen-home-noi-phai.webp` | 590 x 941 và 730 x 941 | 110 KB | 4,9 MB | 5 MB |
| Bến Ember | `canh/BEN-EMBER-rong/` trai, khe, phu | xem `bang.json` | 251 KB | 9,6 MB | 10 MB |

Bản nhẹ thu nửa cỡ bằng `xuat_nho.py`, đã chạy thử: Cảng 2,7 MB, bến 2,4 MB, Home 1,3 MB khi mở. Không gói nào quá 5 MB.

## Cảng

Xem mục cuối của [cang-giao-thuong.md](cang-giao-thuong.md).

## Home

- Tranh 1672 x 941 vẽ rộng 1920. Mảnh cao bằng tranh, đặt như bảng dưới.

| Mảnh | Rộng trên khung 1920 x 1080 | Mép trái của mảnh | Lớp |
|---|---|---|---|
| `nen-home-trai` | 677,5 | mép trái tranh trừ 677,5 | dưới hoặc trên tranh đều được |
| `nen-home-noi-phai` | 838,3 | mép phải tranh trừ 160,8 | TRÊN tranh, dưới nhân vật |

- Mảnh phải có nền trong suốt ở phần chờm 160,8 px. Tranh cũ bị cắt giữa sàn và lan can ở đúng mép, nên đường nối phải lùi vào trong. Đặt dưới tranh thì vết cắt vẫn lộ.
- `nen-home-phai.webp` là bản cũ có vết cắt, đổi xong thì bỏ.
- Ba tấm phải phóng cùng tâm và cùng tỷ lệ, vì màn trình chiếu có phóng từ 1,07 về 1,01 (`trinh-chieu.mjs`, hàm `home`).
- Bỏ lớp tan mép `.ui-goc.rong .ui-man-lop .ui-nen-tranh` cho Home khi đã có hai mảnh, nếu không chỗ nối bị tối thành hai vệt.
- Mảnh đã tối dần sẵn ra ngoài.
- `khai-bao-nen.json` đang ghi `nen-home-phai`, đổi sang file mới rồi chạy lại `gop-anh.mjs`.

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

Bến Ember đã chụp trong game ở chỗ xuất phát, 962 x 325, có ánh sáng thật. Cảng và bến Ember đã soi trên ảnh trong game của Dev 2 ở hai cỡ, đạt. Home còn chờ ảnh sau khi đổi mảnh phải. Nối xong gửi Art Lead ảnh 962 x 325 và 2560 x 1080.
