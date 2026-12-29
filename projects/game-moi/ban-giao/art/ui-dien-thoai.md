# Mảnh giao diện điện thoại (GD-154, ART-88)

Art Lead, 2026-12-29. GDM đã duyệt hai hình mẫu. Dành cho Dev 2.

**61 mảnh `greybox-web/anh/ui/dt-*.webp`, 284 KB, cỡ và phần cắt ở `anh/ui/khai-bao-dt.json`.** Ba hình trong `art/C/32-ui-dien-thoai/` (`tui-mo.png`, `hud-bay.png`, `trang-thai.png`) ghép chỉ từ các mảnh này, nên làm đúng bảng là ra đúng hình. Code ghép mẫu: `mau.py` cùng thư mục.

## Đọc bảng khai

Mọi số là px màn thật, trừ `cat` là px của file hình. Hình nét gấp 2, đúng độ nét máy của Lead, dùng luôn cho bản nhẹ.

| Trường | Nghĩa |
|---|---|
| `hop` | cỡ hộp nội dung của mảnh cỡ cố định |
| `tran` | hình tràn ra ngoài hộp: trên, phải, dưới, trái |
| `loai: khung` | khung co giãn: `border-image: url() <cat> fill / <vien>px / <tran>px round`. Không nhỏ hơn `nho` |
| `loai: lat` | lặp ngang |
| `long` | vùng bên trong để đặt khí Oxy hoặc mức đầy: x, y, rộng, cao |
| `dung` | dùng cho việc gì |

## Khung co giãn, dùng lại cho Kho, Đã về trạm, Xưởng, Shop

| Mảnh | Chỗ dùng | Chữ |
|---|---|---|
| `dt-khung-bat` | khung ngoài của cả bảng, vải bạt viền cam | `#1D2045` |
| `dt-khung-ngan` | vùng chứa lưới ô hoặc danh sách, viền răng khóa kéo | `#EAF1FF` |
| `dt-khung-hong` | cột chi tiết, có nẹp cam ở trên | `#1D2045` |
| `dt-khung-nap` | đầu bảng: tên màn, Tally, dây đai cân | `#1D2045` |
| `dt-tam`, `dt-tam-tron` | tấm nền HUD, bản trơn cho dòng chữ cao 26 | `#EAF1FF` |
| `dt-nut-thuong`, `-bam`, `-khoa` | nút cam | `#1D2045` |
| `dt-nut-vai-thuong`, `-bam` | nút phụ, thẻ chưa chọn | `#EAF1FF` |
| `dt-the-chon` | thẻ đang chọn: Tất cả, Chế. Chữ dời xuống 2 px | `#1D2045` |

Lúc đang chạm (`-bam`), chữ và hình trong nút dời xuống 2 px.

### Thẻ ngang cho Shop và Xưởng, cao 56

Dùng `dt-the-ngang`, đang chọn thì `dt-the-ngang-chon` (chữ và hình dời xuống 2 px). Hai mảnh này chỉ có chỉ khâu ở hai cạnh bên, nên tên hai dòng không chạm chỉ. Hình mẫu: `art/C/32-ui-dien-thoai/the-ngang.png`.

| Phần | Số |
|---|---|
| Thẻ | 194 x 56 ở 962, khoảng 146 x 56 ở 844. Hở ngang 12, hở dọc 8 |
| Hình món | 44, tâm cách mép trái 30 |
| Chữ | cỡ 14, từ x 58. Tên đậm 700, giá hoặc đủ thiếu đậm 600, thiếu thì `#B3261E` |
| Tên hai dòng | vẫn đủ chỗ cho dòng giá, dòng cách nhau 14 px |

### Cài đặt, hàng và thanh kéo

Hình mẫu: `art/C/32-ui-dien-thoai/cai-dat.png`. Mọi hàng nằm trên MỘT tấm `dt-khung-nap`, ngăn nhau bằng đường chỉ khâu, không để mỗi hàng một khung: khung cao 48 hở 2 thì viền chồng lên nhau, và nút 48 tràn ra ngoài khung.

| Phần | Số ở 962 x 325 |
|---|---|
| Tấm nền | `dt-khung-nap` ở 46, 46, cỡ 610 x 196, danh sách cuộn bên trong |
| Hàng | cao 49, ngăn bằng nét đứt 1 px `#8C89AB`, nét 5 hở 4 |
| Hàng đang chọn | `ui/dau-chon.webp` cao 18 ở mép trái, tên mục đậm 800. Hàng khác đậm 600 |
| Nút `‹` `›` và − + | nhìn 40 x 40, vùng chạm vẫn 48 x 48. `‹` `›` dùng `dt-nut-vai-*`, chữ cỡ 24 đậm 800 |
| Thanh kéo | rãnh `dt-dai-ranh` cao 18, phần đã kéo `dt-dai-cam`, núm `dt-dai-khoa` 12 x 28. Vùng chạm cao 48 |
| Số % | cách nút + ít nhất 8 px |

## Túi đồ mở, vị trí ở 962 x 325

| Mảnh | x, y | Rộng x cao |
|---|---|---|
| `dt-quai`, ba cái, vẽ trước tiên | 595, 707, 875, y 0 | 18 x 30 |
| `dt-khung-bat` | 562, 26 | 374 x 290 |
| `dt-khung-ngan` | 571, 46 | 186 x 186 |
| `dt-o-co`, `-chon`, `-trong` | 574 + 62 mỗi cột, 48 + 62 mỗi hàng | 56 x 56 |
| `dt-khung-nap` | 566, 5 | 196 x 36 |
| `dt-dai-ranh`, ruột `dt-dai-*` ở trong | 576, 14 | 108 x 18 |
| `dt-dai-khoa` | tâm ở mức kg, y 9 | 12 x 28 |
| `dt-nut-vai-thuong` (Đóng) | 573, 243 | 182 x 58 |
| `dt-khoa-cai`, hai cái, đè lên nút Đóng, không nhận chạm | 583 và 725, y 237 | 20 x 47 |
| `dt-khung-hong` | 768, 24 | 159 x 284 |
| `dt-tru-*`, `dt-cong-*` | 776 và 868, y 191 | 48 x 48 |
| `dt-nut-thuong` (Thả) | 773, 247 | 149 x 54 |

- Ô đủ hàng thì vẽ, thiếu món thì để `dt-o-trong`. Hình món cỡ 46, món đang chọn 49, ở cột chi tiết 74.
- `dt-nhan` là nhãn số lượng, cao 17, góc dưới phải ô. Chỉ có một cái thì không hiện nhãn và ẩn − +.
- Góc trên trái ô: `huy-hieu-can-sua` 21 px cho món đang cần, `sao-dac` 16 px cho Driftlife sống, `dt-chet` cho mẫu chết.
- Dây đai: dưới 80% `dt-dai-nga`, từ 80% `dt-dai-cam`, đầy hẳn `dt-dai-day`. Ngưỡng 80% GDM đã duyệt.

Cột phải ghi "Trống {x} kg": chỗ trống sau khi thả đúng số đang chọn (GDM chốt, `ux/dien-thoai.md` mục 3b). Hình món vẽ to nhất 96 px.

| Trạng thái | Đổi gì |
|---|---|
| Túi trống | chín ô trống, cột phải là `dt-ba-lo-rong` chữ "Túi trống" và "Trống {x} kg", không có nút Thả |
| Đầy hẳn | dây đai sọc vàng |
| Thả bị khóa | `dt-nut-khoa` kèm `huy-hieu-khoa`, − + bản `-khoa`, lý do màu `#B3261E` thay dòng "Trống {x} kg" |
| Mẫu chết | `dt-chet` ở góc ô và cạnh chữ "Mẫu chết" ở cột phải |

## HUD lúc bay

Tâm từng nút theo `ux/dien-thoai.md` mục 1b.

- **Oxy:** `dt-oxy-vo-du` đặt ở 32, 7. Khí đặt ở 76, 31,6, cắt bề rộng theo bội 7 px (5%), làm tròn lên. Khí `du` khi trên 50%, `thap` từ 50%, `nguy` từ 10%. Vỏ `nguy` cũng từ 10%.
- **Nút túi:** thứ tự vẽ là `dt-nut-tui-*`, dải mức đầy, `dt-ba-lo`, số. Dải nằm trong `long` (4, 4, 52 x 37), dâng từ đáy, màu `#6C78C8`, từ 80% màu `#F26B1D`, có vạch sáng 1,5 px ở mép trên. Tô bằng CSS, không có hình.
- **Số kg trên nút túi làm tròn xuống.** 30/30 chỉ hiện khi đầy thật, cùng lúc với `dt-nut-tui-day` và `dt-day`. Trong túi mở thì giữ số lẻ.
- **Phanh, Dash:** 64 x 56, hình có sẵn trong mảnh, chữ cỡ 14 đậm 600 ở tâm x 32, y 41,5. Tâm nút dời trái 4 px (Phanh 785, Dash 777) để mép phải không đè đế cần. Không đủ Oxy thì `dt-dash-khoa`.
- **Chạy trong trạm (GD-161):** `dt-chay-tat` nền chàm, chữ màu sáng. `dt-chay-bat` nền cam, chữ màu mực. Cỡ, lề và chỗ đặt chữ như Dash. Hình bật đã có màu cam sẵn, bỏ lớp nhuộm bằng CSS.
- **Cần:** `dt-de-*` và `dt-num-*` bản `nghi` và `giu`. Bản nghỉ đã mờ sẵn, đừng đặt thêm opacity.
- **Dụng cụ:** `dt-dai-lung` ở 363, 265, bốn ô `dt-dc-*` ở 379 + 52 mỗi ô, y 257, hình dụng cụ 38 px. Số đạn để trong `dt-nhan` ở góc dưới phải ô, như số lượng trong túi.

### Nút ngữ cảnh

Một khung `dt-nut-*` 128 x 52 cho mọi việc, chỉ đổi hình và chữ. Chữ cỡ 16 đậm 800, không vừa thì cỡ 14 hai dòng. Đã thử chữ dài nhất đang có trong code: "cần Mining Drill bậc 2", "Chuẩn bị ra ngoài", "Chế và nâng cấp", đều vừa.

| Việc | Hình |
|---|---|
| Khoan, Cắt, Cầm khoan, Cầm dao cắt | hình dụng cụ, 36 px |
| Nhặt, Lấy, Nhận việc | `dt-h-nhat` |
| Thả, Đặt, Cất | `dt-h-tha` |
| Bắt | `dt-h-bat` |
| Mở, Mở Kho | `dt-h-mo` |
| Kéo | `dt-h-keo` |
| Cắm nguồn, Nạp | `dt-h-nguon` |
| Về trạm | `dt-h-ve` |
| Qua cổng, Vào cảng | `dt-h-cong` |
| Việc khác, và khi bị khóa | không hình, chữ chiếm cả nút |

## Lưu ý

- `artifact/gom.mjs` chỉ nhúng hình có tên trong `giaoDien` của `bang-anh.json`. Muốn vào đó thì thêm `ui/khai-bao-dt.json` vào danh sách bảng giao diện trong `tools/gop-anh.mjs`, bỏ `huy-hieu-can-sua` khỏi `CHUA_DUNG`, rồi chạy lại. Nhúng thẳng thì bản gói nặng thêm khoảng 340 KB. Muốn máy tính khỏi tải thì xếp các mảnh vào một gói.
- Chưa chạy trong trình duyệt và chưa xem trên điện thoại thật. Phép ghép kiểm bằng Python theo đúng cách `border-image round` lát hình.
- Hình đổi thì sửa `art/C/32-ui-dien-thoai/manh.py` rồi chạy lại, đừng sửa tay file webp.
