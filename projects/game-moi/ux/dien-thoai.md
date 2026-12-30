# Chơi trên điện thoại (GD-151 bước 1a, PROPOSED)

gd-ux, 2026-12-29. Đề: `briefs/dot59-dien-thoai.md`. Wireframe chạm thử: [dien-thoai.html](dien-thoai.html). Luật chơi và số giữ như PC, chỉ đổi cách bấm và cách bày.

**Đã thay một phần (GD-152, 2026-12-29): Lead muốn cảnh phủ kín màn, xem `briefs/dot60-ti-le-man-hinh.md`. Vị trí nút theo mép màn thật ở file này vẫn dùng.**

**Kết luận cũ: giữ khung game 16:9, đặt nút theo mép màn thật (dùng luôn hai dải đen hai bên), giao diện chữ tính bằng px thật, không phóng theo khung 1920.**

## 0. Ba điều Dev cần biết trước

| Điều | Vì sao | Làm |
|---|---|---|
| Lớp giao diện đang phóng theo bề rộng khung / 1920 (`ui/lop.mjs`) | Ở 844 x 390 khung còn 693 px, chữ 22 còn khoảng 8 px | Màn chạm: không `scale`, thêm lớp `.dt` có CSS riêng theo px |
| Tai thỏ và vạch dưới | Nút sát mép bấm trượt | `viewport-fit=cover`, mọi mép cộng `env(safe-area-inset-*)` |
| Safari có thanh địa chỉ thì chiều cao thấp hơn 390 | Chưa đo, có thể còn khoảng 340 | Dùng `100dvh`, mọi bố cục phải vừa ở cao 320 |

Lề an toàn dùng để vẽ (giả định, chạy thật thì đọc `env()`): 844 x 390 là trái phải 47, dưới 21. 915 x 412 là trái phải 32, dưới 16. Quy đổi mm khoảng 5,8 px mỗi mm (suy ra từ máy 6,1 inch).

## 1. HUD lúc bay

Tọa độ là tâm phần tử (x, y), px. L, R là mép an toàn trái phải, B là mép an toàn dưới.

| Phần tử | Cỡ px (mm) | Neo | 844 x 390 | 915 x 412 |
|---|---|---|---|---|
| Oxy: số và cột | 190 x 36 | L+12, trên 8 | 154, 26 | 139, 26 |
| Túi đồ (đổi ở GD-154, mục 1b) | 60 x 60 | R-222, B-38 | 575, 331 | 646, 358 |
| Bình Oxy, giữ để dùng, chỉ khi có bình | 48 x 48 (8,3) | phải Oxy | 283, 32 | 268, 32 |
| Minimap, chạm mở Bản đồ | 112 x 80 | R-8, trên 8 | 733, 48 | 819, 48 |
| Tạm dừng | 48 x 48 (8,3) | trái Minimap | 645, 32 | 731, 32 |
| Mục tiêu, một dòng | 14 px chữ | dưới Minimap | 733, 102 | 819, 102 |
| Toolbelt 4 ô | ô 48 x 48, hở 4 | giữa, B-4 | x 320 tới 524, y 341 | x 355 tới 559, y 367 |
| Cần trái (bóng mờ khi chưa chạm) | đế 112 (19), núm 48 | L+60, B-72 | 107, 297 | 92, 324 |
| Cần phải | đế 112, núm 48 | R-60, B-72 | 737, 297 | 823, 324 |
| Dash | 64 x 56 (11 x 9,7) | R-156, B-92 | 641, 277 | 727, 304 |
| Nút ngữ cảnh | 128 x 52 | R-68, B-169 | 729, 200 | 815, 227 |

- Vùng ngón cái trái: x từ L tới L+270, y dưới 90. Đặt ngón ở đâu trong đó thì cần hiện ở đó.
- Vùng ngón cái phải: x từ R-270 tới R, y dưới 140, trừ hai nút.
- Vùng cấm đặt nút: hai dải tai thỏ, dải vạch dưới, ô giữa 260 x 180 quanh nhân vật.
- Cảnh báo Oxy (HUD-21): viền bốn góc như PC, chữ đặt giữa trên, y 20. Không đè nút nào.
- Màn cao dưới 360 px thì dòng mục tiêu chuyển sang trái, ngay dưới Oxy (GD-154, mục 1b).
- Đang bay không có nút Sổ tay (PC cũng chỉ mở ở trạm). Ở trạm, chỗ Minimap thay bằng Sổ tay, Kho, Bản đồ, mỗi nút 48.

## 1b. GD-154: HUD mới, màn thấp và nền sáng

Cỡ 962 x 325 là vùng chơi trên máy Lead. Lề giả định trái phải 32, dưới 16 (chạy thật đọc `env()`), nên R = 930, B = 309.

| Phần tử ở 962 x 325 | Tâm | Ghi chú |
|---|---|---|
| Oxy, thanh có hình bình ở đầu | 139, 26 | số nằm trên tấm nền, cột Oxy chạy dưới số |
| Mục tiêu, một dòng, rộng tối đa 200 | dưới Oxy, y 62 | chỗ ô kg cũ, còn trên vùng cần trái (y từ 90) |
| Minimap, Tạm dừng | 866, 48 và 778, 32 | như cũ |
| Nút ngữ cảnh | 862, 140 | đỉnh 114, không đè Minimap |
| Dash | 774, 217 | 64 x 56. Một mình trên đường chéo phía trên trái cần phải, cách vành cần 8 px (GD-172) |
| Cần phải | 870, 237 | |
| Túi đồ | 708, 271 | |
| Toolbelt | x 379 tới 583, y 281 | |

- **Túi đồ rời góc trái sang ngón phải.** Ở góc trái thì mở túi phải nhấc ngón đang bay. Nút là hình túi có mức đầy dâng theo kg, số "14/30" cỡ 14, kg làm tròn xuống (30/30 chỉ hiện khi đầy thật), số lẻ xem trong túi. Đầy thì viền vàng và dấu ▲.
- Dash là hình, chữ 14 ở dưới hình, trong cùng nút 64 x 56. Ở trạm, nút Chạy đứng cùng cột với Dash (R-156), trên thanh nút của trạm, giữ để chạy (GD-205).
- Nút bình Oxy là hình bình và số bình còn (ví dụ 2), không ghi chữ "Bình".
- Cần: đang nghỉ mờ, đang giữ thì viền sáng.
- Đọc trên nền sáng (cảnh phủ kín hai bên, GD-152): mọi chữ và hình HUD nằm trên tấm nền đặc từ 85% (navy `#1B2050`), viền sáng 2 px và viền tối ngoài 1 px (`#0C0F2C`). Không đặt chữ thẳng lên cảnh, kể cả mục tiêu và cảnh báo. Cần đang nghỉ mờ 45% nhưng viền tối giữ 100%. Chữ `#EAF1FF` trên nền này, dưới là trắng, còn tương phản khoảng 8:1 (tính).

## 2. Luật cần và nút

### Cần trái
| Số | Giá trị |
|---|---|
| Vùng chết | 8 px |
| Hành trình núm | 48 px, kéo quá thì đế trôi theo ngón |
| Đầu ra khi bay | ra khỏi vùng chết là đủ lực, như phím, hướng tự do 360 độ |
| Đầu ra ở trạm, cảng | theo độ kéo, đủ lực ở 36 px |

### Cần phải
- Kéo quá 16 px là ngắm, quá 24 px là bắn hoặc dùng dụng cụ (`fireHeld`, vừa qua ngưỡng thì gửi một `fire`). Dưới 20 px thì nhả. Thả ngón là dừng.
- Chạm không kéo thì không bắn.

### Độ hút (chỉ màn chạm)
Góc lệch e là góc giữa hướng kéo và hướng tới mục tiêu. Góc bắn = e x (1 - lực hút) khi e nằm trong cửa sổ, ngoài cửa sổ giữ nguyên e. Chỉ xét mục tiêu trong tầm dụng cụ.

| Lúc | Cửa sổ | Lực hút | Chọn mục tiêu |
|---|---|---|---|
| Bắn thường, Tether chưa bám | 25 độ | 0,5 | e nhỏ nhất |
| Đang giữ luồng Tether | 50 độ | 0,6 | khóa con đang bám, không nhảy sang con khác |
| Khoan, cắt | 35 độ | 1 | node gần nhất |
| Scrapmaw | 35 độ | 0,6 | điểm neo trước, rồi lõi khi hở, không hút vào giáp |

Đang giữ luồng, ngón được lệch tới dung sai của loài chia 0,4: DL-G02 35 độ, DL-G05 40, DL-G04 45, DL-G01 50. Thứ tự khó dễ giữ như PC. Grace, tầm và thời gian bắt không đổi.

### Dash, ô Toolbelt
- Dash bấm một lần. Không đủ Oxy thì nút mờ, có dấu ✕. Không có nút phanh, thả cần trái là tự hãm (GD-172).
- Chạm ô Toolbelt là đổi đồ. Ô đang cầm viền cam.

### Nút ngữ cảnh
| Việc đang có | Chữ trên nút | Cách bấm |
|---|---|---|
| Nhặt | Nhặt | chạm |
| Hòm, buồng ngủ, bắt tay | Mở, Kéo, Bắt | giữ, vòng đầy quanh nút |
| Node trong tầm, chưa cầm đúng dụng cụ | Cầm khoan (hoặc dao cắt) | chạm để đổi ô |
| Node trong tầm, đã cầm | Khoan | giữ, tự ngắm node |
| Recall Beacon | Về trạm | giữ, thả là hủy |
| Hành lang thu hồi | Về trạm | chạm |
| Chỗ E ở trạm | tên việc đang dùng cho E | chạm |

- Không có việc thì ẩn. Nhiều việc cùng lúc thì lấy đúng việc mà phím E đang chọn.
- Đang giữ mà ngón trượt ra ngoài quá 32 px mới tính là nhả.
- Cài đặt "Bấm phím" (bấm một lần thay cho giữ) áp cả cho nút này và cần phải.

### Scrapmaw
Dash luôn hiện. Nút ngữ cảnh chỉ hiện khi có việc. Không thêm thanh máu hay bảng phase (LOCKED D-EXP-30).

### Cảng, lúc giao hàng
- Chỉ có cần trái, nút ngữ cảnh, và nút Từ chối (48, trên nút ngữ cảnh) khi đứng ở dock có dịch vụ. Cần phải, Dash ẩn.
- Chữ nút nêu đúng việc và đích: "Lấy Gel Oxy", "Giao tàu 2", "Giữ: Nén rác", "Giữ: Làm mát", "Giữ: Nạp".
- Nạp năng lượng: giữ rồi thả trong vùng sáng. Thanh vẽ ở trên tàu nên ngón không che.
- Bảng chẩn đoán: chạm thẳng module, ô tối thiểu 48.

### Chung
- Mỗi ngón gắn với phần tử nó đặt xuống (`pointerId`). `pointercancel`, chuyển app, xoay dọc: nhả hết và tạm dừng.
- `touch-action: none` trên khung game, chặn cuộn, phóng và nhấn giữ hiện menu.
- Cả hai cần đi vào cùng `input` với chuột phím (`core/input.mjs`). Có phím hoặc tay cầm thì ẩn nút chạm, chạm lại thì hiện.

## 3. Bố cục màn thấp

Chung: đầu màn 48 px (tên, Tally, Đóng 48 x 48), thân cuộn dọc, nút chính ghim đáy cao 48. Chữ thân 14, phụ 13 không dùng cho chữ cần đọc, tên màn 18. Bỏ thanh đáy gợi ý phím, ô phím trên nút, câu hướng dẫn lặp, ảnh trang trí.

| Màn | Giữ | Bỏ | Cuộn |
|---|---|---|---|
| Kho | lưới ô 56 bên trái, chi tiết bên phải rộng 280, "Dùng cho" | chữ mô tả dài | lưới và chi tiết cuộn riêng |
| Xưởng | hai thẻ Chế, Nâng cấp. Danh sách trái 240, chi tiết phải, vật liệu có/cần, số lượng − + 48 | hình trước và sau bậc (chỉ giữ một hình) | hai cột cuộn riêng, nút Chế ghim đáy |
| Shop | danh sách, giá, đang có, nút Mua | hình lớn còn 72 px | như Xưởng |
| Khoang (sửa) | tên, mở được gì, ba nhóm có/thiếu, nút Sửa | tranh khoang to | thân cuộn |
| Cảng | góc trên trái: món đang có (icon 40 và số). Giữa trên: giờ. Góc trên phải: Tally, Tạm dừng. Thẻ gọi món trên tàu chữ 14 | khung menu to, gợi ý phím | không cuộn |
| Túi đồ lúc bay | xem mục 3b | | |
| Bản đồ | tràn màn, kéo một ngón, chụm hai ngón, ba nút + − Trọn, nút X góc phải trên (GD-205) | chú giải luôn mở (gom vào nút Chú giải) | không |
| Sổ tay | xem mục 3e | | |
| Thoại | dải đáy cao 132, chân dung 96, tên, câu. Chạm dải là Tiếp. Bỏ qua ở góc trên phải | che tối toàn màn đậm | câu dài thì cuộn |
| Tạm dừng | Tiếp tục, Sổ tay, Cài đặt, Về màn mở đầu, một cột giữa 260 x 48 | dòng phím | không |

Cửa khí, báo cáo buổi tối, Cài đặt, chuẩn bị bán theo cùng khuôn: một đầu, thân cuộn, nút chính ghim đáy. Cài đặt thêm "Cỡ nút" 100, 115, 130% và "Đổi bên hai cần" (đề xuất, làm ở bước 3). Đổi phím ẩn trên màn chạm.

### 3b. Túi đồ lúc bay (GD-154)

Bảng neo mép phải. Cỡ và mảnh theo `ban-giao/art/ui-dien-thoai.md` (rộng 374 ở 962 x 325), số dưới đây là bố cục khi soạn: rộng 362, từ y 8 tới B-4 (cao khoảng 297 ở 962 x 325, 357 ở 844 x 390). Mép trái của bảng ở x 564 và 431, không che nhân vật.

```
+-----------------------------+
| [dây đai cân ####--] | Tên  |
| [o][o][o]            | ★★   |
| [o][o][o]            | Trống x kg
| [o][o][o]            | [−] 2 [+]
| [  Đóng, hình túi  ] | [ THẢ ]
+-----------------------------+
   cột lưới 180          cột việc 156
```

| Phần | Luật |
|---|---|
| Lưới | ô 56, hở 6, ba cột. Thấy 9 ô ở cao 325, 12 ô ở 390, hơn thì vuốt dọc. Kéo quá 8 px là vuốt, không tính là chọn. Quá số ô nhìn thấy thì có thanh cuộn mảnh 3 px ở mép phải lưới |
| Ô | hình vật phẩm to, số ở góc, sao của Driftlife, dấu ✕ mẫu chết, dấu cờ lê cho món đang cần sửa phòng. Không có chữ tên |
| Chọn sẵn | món đầu theo thứ tự nên thả (như `cargo.mjs` đang xếp), nên đa số trường hợp không phải với lên lưới |
| Cột việc | chữ rộng dưới 140 px ở cỡ 14 (khoảng 17 ký tự một dòng), tên món (tối đa 2 dòng), sao, "Trống {x} kg" (chỉ điện thoại, x là chỗ trống sau khi thả đúng số đang chọn, đổi theo − +, kg hiện tại đã có ở dây đai), − số + (nút 48, giữ thì chạy), nút Thả 148 x 56 sát đáy. Món một cái thì ẩn − + |
| Đóng | nút dưới cột lưới, tâm R-222, B-38, đúng chỗ nút túi. Một chỗ vừa mở vừa đóng |
| Chạm ra ngoài | đóng. Trừ vùng cần trái (x dưới L+270): chạm ở đó là bay |
| Mở, đóng | trượt từ phải 0,15 giây, Giảm chuyển động thì hiện ngay. Thời gian vẫn chạy |
| Đang mở | cần trái, Oxy, mục tiêu, cảnh báo còn. Minimap, Tạm dừng (bảng phủ đúng chỗ), cần phải, Dash, nút ngữ cảnh, Toolbelt ẩn. Đang giữ luồng hay khoan thì nhả |
| Bình Oxy mang theo | hiện thành một ô trong lưới (hình `CON-101`, số bình còn), xếp cuối, vì kg của bình đã tính vào túi. Chọn ô này thì cột việc ghi tên, "Dùng nút bình", không có − + và nút Thả (bình không thả được, giữ như hiện nay). Chỉ còn bình thì ô bình được chọn sẵn. Dùng hết thì ô biến mất |
| Lỗi | đang ngạt hay hết chuyến: Thả mờ, dòng lý do thay dòng "Trống {x} kg". Túi trống (không món nào, không bình nào): hình khoang rỗng, "Túi trống", "Trống {x} kg", không có nút Thả |

Kiểm tay một ngón (ngón cái phải, ngón trái giữ cần bay suốt), tính trên bố cục, chưa thử trên máy:

| Việc | Chạm | Tâm ở 962 x 325 | Cách nút túi |
|---|---|---|---|
| Mở | 1 | 708, 271 | 0 |
| Chọn món khác (không bắt buộc) | 1 | cột x 602 tới 726, y từ 76 | tới khoảng 210 px |
| Chỉnh số | 0 tới vài | 852, 215 | 155 px |
| Thả | 1 | 852, 281 | 144 px |
| Đóng | 1 | 708, 271 | 0 |

Rủi ro: lúc túi mở không Dash được, phải đóng trước (một chạm, 0,15 giây). Ô trên cùng bên trái của lưới là chỗ xa ngón nhất, khoảng 70 mm từ góc máy.

### 3c. Kho, Đã về trạm, Xưởng, Shop (GD-154)

Thay ba dòng Kho, Xưởng, Shop ở bảng mục 3. Luật, số và máy tính giữ nguyên. Khung lấy từ `ban-giao/art/ui-dien-thoai.md`.

```
+--[ tên màn . Tally ]-------------------+-------------+
| [o][o][o][o][o][o][o][o][o][o]         | hình, tên   |
| [o][o][o][o][o][o][o][o][o][o]         | chi tiết    |
| [o][o][o][o][o][o][o][o][o][o]         | [vật liệu]  |
| [thẻ lọc ..................][  Đóng  ] | [NÚT CHÍNH] |
+----------------------------------------+-------------+
```

| Phần | Mảnh | 962 x 325 | 844 x 390 |
|---|---|---|---|
| Khung ngoài | `dt-khung-bat`, phủ vùng an toàn | x 32 tới 930 | x 47 tới 797 |
| Đầu màn | `dt-khung-nap`: tên màn, Tally | y từ 5 | y từ 5 |
| Lưới ô (Kho) | `dt-khung-ngan`, ô `dt-o-*` 56, hở 6, cuộn dọc, thanh 3 px | 10 cột x 3 hàng | 7 cột x 4 hàng |
| Thẻ ngang (Shop, Xưởng) | `dt-the-ngang` cao 56, hở ngang 12, hở dọc 8, chia đều bề ngang vùng trái, cuộn dọc khi quá hàng thấy được | 3 cột x 3 hàng, rộng 194 | 3 cột, rộng 156 |
| Cột việc, rộng 260 | `dt-khung-hong`, chữ tối | x 670 tới 930 | x 537 tới 797 |
| Đóng, một chỗ cho Kho, Xưởng, Shop | `dt-nut-vai-*` 120 x 54, ngay trái cột việc | x 544, y 247 | x 411, y 307 |
| Thẻ lọc, thẻ tab | `dt-nut-vai-*`, đang chọn dùng `-bam`, chữ được xuống hai dòng | dải trái nút Đóng | như bên |
| Nút chính | `dt-nut-thuong`, `-khoa`, 240 x 54, sát đáy cột | tâm x 800 | tâm x 667 |

| Màn | Ô hoặc thẻ | Cột việc | Nút chính | Thẻ |
|---|---|---|---|---|
| Kho | hình, số ở `dt-nhan`, sao, `dt-chet` | hình 74, tên, Đang có, kg mỗi đơn vị, "Dùng cho" tối đa 3 dòng | không | Tất cả và các nhóm đang có đồ |
| Xưởng, Chế | thẻ: hình, tên, "Đủ" hay "Thiếu". Thiếu thì hình mờ 55% | hình 48 cạnh tên, "Trong kho đang có", hàng ô vật liệu, − số + | Chế. Chế phần thiếu được thì nút thành "Chế phần thiếu" | Chế, Nâng cấp |
| Xưởng, Nâng cấp | thẻ: hình, tên, "Đủ", "Thiếu" hay "Tối đa". Khóa thêm `huy-hieu-khoa` | hình 48 cạnh tên, hiệu ứng, hàng ô vật liệu | "Nâng cấp - {x} Tally". Tinh chế phần thiếu được thì nút thành "Tinh chế phần thiếu", giá ghi ở dòng trên | như trên |
| Shop | thẻ: hình, tên, giá (chữ đỏ khi không đủ Tally), hết hàng thì mờ, "Hết" thay giá, `huy-hieu-can-sua` cho món cần cho động cơ | hình 74, tên, Trong kho đang có, "Có {x}, mua xong còn {y}" | "Mua - {x} Tally" | không |

- **Thẻ Shop, Xưởng:** hình 44 bên trái, bên phải là tên cỡ 14 (tối đa 2 dòng) và một dòng giá hoặc đủ thiếu. Đang chọn dùng `dt-the-ngang-chon`. Số đo ở `ban-giao/art/ui-dien-thoai.md`, mục "Thẻ ngang". Mỗi màn khoảng 7 món nên lưới ô 56 để trống phần lớn, còn thẻ cho đọc tên mà không phải chạm. Kho giữ lưới ô vì nhiều món.
- **Ô vật liệu** (Xưởng): ô 56, tối đa bốn ô hở 4, `dt-nhan` ghi "có/cần". Món thiếu có viền đỏ `#B3261E` 3 px và số đỏ. Đủ thì không viền. Chạm ô hiện tên món. Dưới hàng ô là dòng đỏ sẵn có, ví dụ "Thiếu 810 Tally, 4 Tấm thép nén".
- Hộp hỏi chế phần thiếu giữ nguyên nội dung, khung `dt-khung-bat`, nút đồng ý ở đúng chỗ nút chính.
- Lúc mở chọn sẵn món đầu. Kho trống, Shop không có hàng: một câu giữa lưới, cột việc ẩn, Đóng giữ chỗ.

#### Đã về trạm

Không có Đóng, nút thoát duy nhất là Tiếp tục ở chỗ nút chính.

| Phần | Luật |
|---|---|
| Đầu màn | "Đã về trạm - Ngày {n}", "Mang về kho: {x} kg" |
| Đồ mang về | thẻ `dt-khung-hong` 120 x 130: hình 96 (cỡ lớn nhất, đừng vẽ to hơn), số, sao hoặc `dt-chet`. Xếp giữa vùng trái, một hàng tối đa 5 thẻ ở 962 (3 ở 844), hơn thì xuống hàng và cuộn |
| Chuyến trống | `dt-ba-lo-rong` cỡ lớn giữa vùng trái, "Chuyến trống" |
| Cột việc | "Giờ làm được gì", một câu chính, rồi mốc đạt và vật nhiệm vụ nếu có, nút Tiếp tục |
| Chọn một món giữ lại | cùng khuôn: chạm thẻ để chọn (viền cam), cột việc ghi món giữ và "Các món còn lại sẽ mất", nút "Giữ món này" |

Câu chính lấy dòng đầu tiên đúng, chỉ đọc dữ liệu sẵn có (`kiemSua`, công thức, nâng cấp), không thêm luật:

| Thứ tự | Khi | Câu |
|---|---|---|
| 1 | Mục tiêu là sửa khoang và đủ đồ | "Đủ đồ sửa {khoang}." |
| 2 | Mục tiêu là sửa khoang, còn thiếu | "Còn thiếu {n} {món} để sửa {khoang}." (món thiếu đầu tiên) |
| 3 | Có nâng cấp đủ vật liệu và Tally | "Đủ đồ nâng cấp {tên}." |
| 4 | Còn lại | "Đồ đã vào Kho." |

Mảnh: không cần mảnh mới. Viền đỏ và làm mờ là CSS. Hình vật phẩm ở 96 px: Art Lead đã soi 6 món ở nét 2, dùng được, hơi mềm. Máy nét 3 chưa soi.

Chưa thử trên máy. Rủi ro: ở 844 chữ trong thẻ Shop, Xưởng chỉ rộng khoảng 90 px, tên dài có thể bị cắt.

### 3d. Cài đặt, Tạm dừng (GD-154)

Thay dòng Tạm dừng ở bảng mục 3 và phần Cài đặt ở đoạn dưới bảng. Mục, giá trị, mặc định và thứ tự giữ nguyên như `cai-dat.mjs`, `tam-dung.mjs`. Máy tính giữ nguyên. Không cần mảnh mới.

#### Cài đặt

```
+--[ Cài đặt ]---------------------------+-------------+
| Tỉ lệ khung hình      [‹] Tự động  [›] | tên mục     |
| Chế độ màn hình       [‹] Cửa sổ   [›] | một câu     |
| Độ sáng          [−] ====o==== [+] 100%| giải thích  |
| Chất lượng hình       [‹] Tự động  [›] |             |
| [Hình ảnh][Âm thanh][...][  Đóng  ]    |[VỀ MẶC ĐỊNH]|
+----------------------------------------+-------------+
```

| Phần | Luật | 962 x 325 | 844 x 390 |
|---|---|---|---|
| Khung, đầu màn, cột phải, Đóng | như Kho (mục 3c). Đóng thay Quay lại, về đúng chỗ đã mở | Đóng x 544, y 247 | x 411, y 307 |
| Thẻ trang | bốn thẻ ở dải dưới như thẻ lọc của Kho, đang chọn `dt-the-chon`. Thay Q, E | mỗi thẻ khoảng 118 x 54 | khoảng 84 x 54, chữ hai dòng |
| Hàng | cả danh sách nằm trên một tấm `dt-khung-nap`, hàng cao 49 ngăn bằng nét chỉ khâu, tên mục cỡ 14 bên trái, điều khiển bên phải. Hàng đang chọn có `dau-chon` cam ở mép trái, tên đậm 800 (cột phải đang nói về mục này). Cuộn dọc trong tấm, thanh 3 px | tấm 610 x 196 ở y 46, thấy 4 hàng | y 46 tới 303, thấy 5 hàng |
| Chọn một trong vài giá trị | `‹` và `›` là `dt-nut-vai-*` nhìn 40 x 40, vùng chạm 48 x 48, giá trị ở giữa rộng 150. Chạm giá trị cũng sang giá trị kế | | |
| Thanh kéo | `dt-tru-*`, `dt-cong-*` hai đầu (nhìn 40, chạm 48), mỗi lần một bước. Giữa là rãnh `dt-dai-ranh`, phần đã kéo `dt-dai-cam`, núm `dt-dai-khoa` cao 28, vùng chạm cao 48, kéo ngang là chỉnh, kéo dọc là cuộn. Số % ngoài bên phải, cách nút + ít nhất 8 | thanh 150 | thanh 120 |
| Cột phải | tên mục đang chọn, câu giải thích cỡ 14 (câu sẵn có). Đáy cột là "Về mặc định" (`dt-nut-vai-*` 240 x 54), thay phím R, áp cho mục đang chọn | | |
| Đang kéo Độ sáng | khung và cột mờ còn 25% để thấy cảnh phía sau, hàng Độ sáng giữ rõ. Nhả tay thì hiện lại | | |

- Trang Hình ảnh: Chế độ màn hình, Tỉ lệ khung hình đứng đầu (GD-187, bản 151), tiếp là Độ sáng, Chất lượng hình, Tốc độ khung hình, Cỡ chữ và nút (hai mục cuối phải cuộn ở 962).
- Trang Điều khiển: trên màn chạm ẩn bảng phím. Chữ "Giữ phím", "Bấm phím" ghi là "Giữ nút", "Bấm nút".
- Chế độ màn hình bị chặn thì hàng mờ, câu giải thích sẵn có ở cột phải.
- Cỡ chữ và nút trên 100%: hàng được cao thêm, chấp nhận thấy ít hơn 4 hàng.

Số và hình mẫu: `ban-giao/art/ui-dien-thoai.md` mục "Cài đặt, hàng và thanh kéo", `art/C/32-ui-dien-thoai/cai-dat.png`.

#### Tạm dừng

| Phần | Luật |
|---|---|
| Khung | `dt-khung-bat` 320 x 290 giữa màn, `dt-khung-nap` ghi "Tạm dừng", cảnh phía sau tối đi |
| Nút | một cột, 260 x 54, hở 8: Tiếp tục (`dt-nut-thuong`), Sổ tay, Cài đặt, Về màn mở đầu (`dt-nut-vai-*`). Không cuộn |
| Hỏi "Thoát chuyến?" | hộp hỏi như mục 3c, nút đồng ý không nằm chỗ nút Về màn mở đầu |
| Phím | bỏ dòng phím |

Chưa thử trên máy.

### 3e. Sổ tay (PROPOSED, theo kiểu Cài đặt 3d)

Thay bố cục máy tính thu nhỏ đang chạy (chữ 9 đến 10 px). Nội dung, mục và thứ tự giữ như `so-tay.mjs`. Máy tính giữ nguyên. Không cần mảnh mới.

```
+--[ Sổ tay ]------------------------------------------+
| danh sách dòng  | tên dòng                           |
|>Hình vẽ Tikko   | Linh đọc được: trong xác Cinder... |
| Tỉnh dậy     v  | [hình, chạm để phóng to]           |
| [Mục tiêu][Driftlife][Công thức][Cách chơi][  Đóng  ]|
+------------------------------------------------------+
```

| Phần | Luật | 962 x 325 | 844 x 390 |
|---|---|---|---|
| Khung, đầu màn | như Cài đặt và Kho (mục 3c) | x 32 tới 930 | x 47 tới 797 |
| Thẻ mục | dải dưới như thẻ trang của Cài đặt, đang chọn `dt-the-chon`, thay cột mục bên trái. Chỉ hiện thẻ đã có nội dung (Driftlife khi kho có mẫu, Công thức khi có Xưởng, như đang chạy), không hiện thẻ trống | y 247, cao 54 | y 307, cao 54 |
| Đóng | `dt-nut-vai-*` 120 x 54, góc phải dải dưới | x 798 | x 665 |
| Danh sách dòng | tấm `dt-khung-nap`, hàng cao 49 ngăn bằng nét chỉ khâu, chữ 14, `dau-chon` cam ở dòng đang chọn, dòng xong có dấu tích, cuộn dọc | rộng 260 | rộng 220 |
| Nội dung | khung trắng, tên 16 đậm, chữ 14, cuộn dọc | phần còn lại | phần còn lại |
| Dòng có hình | chữ đứng trên, hình đứng dưới, hình cao tối đa phần còn lại (ít nhất 120), chạm để phóng to trọn màn | | |

Câu Linh dịch đứng trên tờ hình nên mở ra là thấy, không phải cuộn. Hình vật phẩm ở đầu dòng (dòng Công thức, Driftlife) giữ như đang chạy. Đóng nằm góc phải, lệch chỗ của Cài đặt và Kho vì màn này không có cột phải. Ảnh phác: `ux/wireframe-png/so-tay/962.png`, dựng bằng `ux/ve-so-tay.py`.

## 4. Chữ nhắc và dạy đầu game

Giữ nguyên câu `tut.*`, chỉ đổi bảng tên phím (`data/chi-dan.mjs` `PHIM`, `tachChu` đã nhận bảng riêng). Ô phím vẽ thành hình nút giống trên màn.

| Khóa | PC | Màn chạm |
|---|---|---|
| `{move}` | W A S D | Cần trái |
| `{tool}` | Chuột trái | Cần phải |
| `{interact}` | E | tên nút ngữ cảnh đang hiện |
| `{dash}` | Shift | Dash |
| `{bag}` | Tab | Cargo |
| `{map}` | M | Bản đồ nhỏ |
| `{notebook}` | J | Sổ tay |
| `{recall}` | F | Về trạm |
| `{slot}` | 1 đến 4 | ô khoan |

Câu viết cứng tên phím, cần bản chạm (chữ đề xuất, chưa thêm vào `strings.tsv`):

| Đang là | Màn chạm |
|---|---|
| UI_TIP_01 | Chạm Dash để lướt, thả cần để dừng |
| UI_TIP_03 | Giữ Về trạm ở Recall Beacon để về |
| UI_TIP_04 | Chạm Cargo xem túi, chạm bản đồ nhỏ để mở |
| UI_SLEEP_NEXT | Chạm để chơi tiếp |
| `hint.svc.recharge` | Giữ Nạp, thả khi thanh vào vùng sáng |
| `lbl.diag.keys` | Chạm module có tín hiệu lạ |
| `prompt.release` | Thả tay để hủy |
| `MO_DAU.chan`, `lbl.need_kbm` | ẩn trên màn chạm |
| Bảng Cách chơi (`MO_DAU.phim`) | bảng nút chạm có hình |
| Cầm dọc | Xoay ngang máy để chơi |

Ba bước dạy, mỗi bước xong bằng việc làm thật, không bằng nút OK:

| Bước | Lúc | Hình và chữ | Xong khi |
|---|---|---|---|
| 1 Bay | vào T04 | bóng cần trái nhấp nháy, bàn tay kéo. "Đặt ngón cái trái rồi kéo để bay" | tới vòng sáng |
| 2 Ngắm và dùng đồ | node đầu (T08) | mũi tên từ cần phải về node. "Kéo cần phải về phía quặng, giữ cho vỡ" | node vỡ |
| 3 Nút ngữ cảnh | vật rơi đầu (T07) | nút Nhặt nhấp nháy. "Nút này đổi theo việc trước mặt" | nhặt xong |

Dash dạy ở đúng câu PC đang dạy.

## 5. Nghiệm thu bước sau
- Hai cỡ 844 x 390, 915 x 412 và cao 320: không nút nào đè nhau, đè Oxy, cảnh báo hay nhân vật.
- Mọi vùng bấm từ 48 x 48 px thật, chữ thân từ 14 px thật.
- Giữ cần trái, cần phải và bấm Dash cùng lúc: cả ba nhận.
- Chuyển app lúc đang giữ cần: quay lại không trôi, game đang tạm dừng.
- PC: không đổi hình, không đổi ngắm.

Chưa biết, phải thử trên máy thật của Lead: cảm giác ngón, độ hút 0,6 có quá dễ không, chiều cao thật trong Safari.
