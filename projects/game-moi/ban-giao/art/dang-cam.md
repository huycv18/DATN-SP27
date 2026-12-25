# Dáng cầm vũ khí cho model 3D (ART-73, GD-122)

Trạng thái: chờ Art Lead duyệt. File này do `art/C/23-dang-cam/dang_cam.py` ghi, đừng sửa tay. Hình: `rifle-dang.png`, `rifle-khoi.png`, `tether-dang.png`, `tether-khoi.png` cùng thư mục. Bản máy đọc: `dang-cam.json`, có đủ khối của từng món để dựng thẳng.

## Đọc số thế nào

- Số đo người lấy từ `src/nhan-vat/so-do.mjs`, bộ `viet-ngoai`. **1 u ở đây là chiều cao model, chưa nhân `bu`.** Gắn món vào trong cây khớp thì nó tự to theo người.
- **Trục người** là khớp `xoay`: gốc ở giữa hai khớp hông, x dương về bên trái người, y lên, z ra hướng ngắm. Tay phải là tay sau.
- **Trục món:** gốc ở tay cầm sau, s dọc nòng ra trước, h lên.
- Góc khuỷu 180 độ là tay duỗi thẳng.

## Tay có với tới không

Tay Việt từ khớp vai tới lòng bàn tay dài 0,366 u, hai khớp vai cách nhau 0,313 u, nên tay trái mất phần lớn tầm với chỉ để vòng qua ngực. Hai chỗ nắm trên tranh ở ngoài tầm, đã dời về gần báng:

| Món | Cách đáy báng, trên tranh thu về cỡ mới (u): tay sau / tay trước | Đã dời (u): tay sau / tay trước |
|---|---|---|
| Plasma Rifle | 0,234 / 0,429 | 0,155 / 0,275 |
| Plasma Tether | 0,150 / 0,363 | 0,115 / 0,245 |

- Rifle: báng ngắn lại, nòng dài thêm cho đủ 0,95 u. **Tay trước đổi chỗ với bình plasma**, giờ tay trước nằm sau bình.
- Tether: báng ngắn lại, tay cầm trước lùi về giữa thân, tì vai hẹp hơn để lọt nách.

## Plasma Rifle, dài 0,95 u

| Điểm trên món | s, dọc nòng (u) | h, lên (u) |
|---|---|---|
| Lòng bàn tay sau | 0,000 | -0,014 |
| Lòng bàn tay trước | 0,120 | -0,014 |
| Đáy báng, giữa đệm | -0,155 | 0,034 |
| Đầu nòng, chỗ tia ra | 0,795 | 0,060 |

| Số, trục người x / y / z (u) | Lúc chờ | Lúc dùng |
|---|---|---|
| Tay sau | -0,075 / 0,150 / 0,200 | -0,127 / 0,238 / 0,201 |
| Tay trước | 0,008 / 0,081 / 0,252 | -0,127 / 0,238 / 0,321 |
| Đáy báng (lúc dùng là chỗ tì vai) | -0,159 / 0,278 / 0,147 | -0,127 / 0,286 / 0,046 |
| Đầu nòng | 0,513 / -0,245 / 0,568 | -0,127 / 0,312 / 0,996 |
| Tâm món | 0,186 / 0,032 / 0,363 | -0,127 / 0,318 / 0,521 |
| Khớp vai phải | -0,148 / 0,307 / -0,053 | -0,121 / 0,316 / -0,068 |
| Khớp khuỷu phải | -0,150 / 0,148 / 0,041 | -0,179 / 0,180 / 0,043 |
| Khớp vai trái | 0,155 / 0,307 / 0,028 | 0,136 / 0,297 / 0,111 |
| Khớp khuỷu trái | 0,103 / 0,159 / 0,126 | 0,012 / 0,210 / 0,216 |
| Hướng nòng: chúc / lệch sang trái (độ) | 35 / 58 | 0 / 0 |
| Góc khuỷu phải / trái (độ) | 116 / 152 | 102 / 143 |
| Bắp tay phải / trái mở so với phương đứng (độ) | 31 / 37 | 43 / 62 |
| Vai tới lòng bàn tay, phải / trái (tối đa 0,366 u) | 0,307 / 0,350 | 0,280 / 0,342 |
| Thân xoay, vai trái ra trước (`than.rotation.y`, độ) | -15 | -35 |
| Cả người ngả tới (`nga`, độ, âm là ngả sau) | 0 | 6 |
| Đầu: lệch khỏi hướng ngắm về phải / nghiêng sang phải / cúi (độ) | 0 / 0 / 8 | 5 / 16 / 4 |

## Plasma Tether, dài 0,70 u

| Điểm trên món | s, dọc nòng (u) | h, lên (u) |
|---|---|---|
| Lòng bàn tay sau | 0,000 | -0,014 |
| Lòng bàn tay trước | 0,130 | -0,012 |
| Đáy báng, giữa đệm | -0,115 | 0,068 |
| Đầu nòng, chỗ tia ra | 0,466 | 0,066 |

| Số, trục người x / y / z (u) | Lúc chờ | Lúc dùng |
|---|---|---|
| Tay sau | -0,130 / 0,140 / 0,130 | -0,130 / 0,180 / 0,072 |
| Tay trước | -0,051 / 0,097 / 0,224 | -0,130 / 0,182 / 0,202 |
| Đáy báng | -0,181 / 0,256 / 0,069 | -0,130 / 0,262 / -0,043 |
| Đầu nòng | 0,169 / 0,056 / 0,486 | -0,130 / 0,260 / 0,538 |
| Tâm món | -0,006 / 0,155 / 0,277 | -0,130 / 0,260 / 0,247 |
| Khớp vai phải | -0,129 / 0,307 / -0,090 | -0,121 / 0,285 / -0,152 |
| Khớp khuỷu phải | -0,176 / 0,135 / -0,040 | -0,220 / 0,149 / -0,076 |
| Khớp vai trái | 0,142 / 0,307 / 0,067 | 0,136 / 0,316 / 0,025 |
| Khớp khuỷu trái | 0,093 / 0,142 / 0,133 | 0,019 / 0,201 / 0,110 |
| Hướng nòng: chúc / lệch sang trái (độ) | 20 / 40 | 0 / 0 |
| Góc khuỷu phải / trái (độ) | 100 / 129 | 87 / 148 |
| Bắp tay phải / trái mở so với phương đứng (độ) | 22 / 26 | 43 / 52 |
| Vai tới lòng bàn tay, phải / trái (tối đa 0,366 u) | 0,276 / 0,325 | 0,248 / 0,346 |
| Thân xoay, vai trái ra trước (`than.rotation.y`, độ) | -30 | -35 |
| Cả người ngả tới (`nga`, độ, âm là ngả sau) | 0 | -10 |
| Đầu: lệch khỏi hướng ngắm về phải / nghiêng sang phải / cúi (độ) | 5 / 0 / 6 | -3 / 0 / -10 |

## Đã kiểm

| Kiểm | Kết quả |
|---|---|
| Lòng bàn tay tới chỗ nắm | 0 u ở cả bốn dáng (IK hai khớp, khớp vai không phải dời) |
| Khuỷu | Bốn dáng từ 87 tới 152 độ, khuỷu luôn thấp hơn vai |
| Khuỷu phải cách mặt thân, lúc dùng | Rifle 0,056 u, Tether 0,113 u |
| Báng ép vào ngực, vai | Rifle 0,022 u, Tether 0,024 u, coi như đồ mềm bị ép |
| Bắp tay trái lấn vào ngực | Rifle 0,044 u, Tether 0,059 u. Tay buông thẳng đã lấn sẵn 0,023 u |
| Khung xương Niamh, cùng hai chỗ nắm | Với tới. Khuỷu trái lúc dùng: Rifle 163 độ, hơi thẳng, Tether 133 độ |

## Lưu ý khi dựng

- Khuỷu trái của Rifle thấp hơn thân súng nhưng lệch sang trái 0,14 u, không nằm thẳng dưới súng. Vai rộng nên không đưa vào thẳng được.
- Rifle lúc dùng: mũ nghiêng 16 độ cho mép phải chạm mép trong ống ngắm. Dáng hiện chưa có góc nghiêng đầu này, cần thêm trục z cho khớp `dau`.
- Số của Niamh chưa có bảng riêng, tờ này chỉ vẽ Việt.
- Đường may, đinh, đèn, đệm má trên thân: lấy theo tranh, khối ở đây chỉ giữ hình và cỡ.
