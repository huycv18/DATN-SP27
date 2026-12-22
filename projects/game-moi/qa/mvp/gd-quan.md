# GD-083: tiêu chí MVP của trạm và giờ giao thương (gd-quan)

Ngày chấm: 2026-12-23. Brief: `briefs/dot13-chot-thiet-ke-mvp.md`. Hàng 81 tới 101, 131 tới 134, 136.

**Tổng:** 26 hàng. THIẾT KẾ ĐẠT 7, CHỜ BUILD 15, THIẾU 3, Sau MVP 1 (hàng 136, không chấm).

Viết tắt: TVC là `gdd/he-thong/tram-va-cang.md`, SIM là `tools/ket-qua/sim-ca-cang.md`. Số dòng theo bản làm việc ngày chấm.

Về số sim: SIM ghi hash tham số b2cdb991, tham số hiện tại ra hash 229ee66f. `git diff 24ce202 HEAD` trên `ca-cang.json` và `sim-ca-cang.mjs` chỉ thấy đổi chữ ("ca cảng" thành "giờ giao thương"), không đổi số hay công thức. Sim chưa chạy lại trong đợt này, đã nhờ gd-tech. Các hàng ghi (R) đạt theo SIM hiện có và phải xem lại nếu bản chạy lại ra số khác.

## Nhóm 1: giờ giao thương

| STT | Tên | Kết quả | Bằng chứng | Việc còn lại |
|---|---|---|---|---|
| 81 | Giờ giao thương chương 1 một người | THIẾT KẾ ĐẠT (R) | SIM:185: 24,7 trên 25 tàu (99%), rảnh 14%, 230 giây. Cấu hình ở TVC:410 | gd-tech chạy lại sim. Khi có build: một người chơi thật một giờ giao thương 25 tàu |
| 82 | Giờ đến tàu | THIẾU | Tàu đầu giây 2 và trần 300 giây đúng (TVC:199, TVC:139, SIM:184 tới 195 chạm trần 0%). "Mọi tàu tới trong 225 giây" không đúng: luật 70 cho mỗi khoảng lệch 22% mà không chặn tổng. Xem bảng T1 | Đề xuất Đ1, GDM quyết |
| 83 | Giờ giao thương chương 1 với 1 đến 4 người | THIẾT KẾ ĐẠT (R) | SIM:185, 188, 191, 194 khớp đủ 16 số của tiêu chí | gd-tech chạy lại sim. Phần 3 và 4 người là Sau MVP (TVC:412, 413) nhưng cột Phiên bản ghi MVP |
| 84 | Thời lượng giờ giao thương | THIẾT KẾ ĐẠT (R) | SIM:184 tới 195: 228 tới 256 giây ở trễ 1 tới 3 giây, chạm trần 0%. Trễ 2 giây là 230 tới 252 giây | Số này đo với danh mục đủ hàng. Hết danh mục thì kết thúc sớm (TVC:139), giờ giao thương đầu chỉ 23 tới 33 giây (TVC:196). Đề xuất Đ4 |
| 85 | Số tàu theo số người | THIẾT KẾ ĐẠT (R) | TVC:410 tới 413 và TVC:128: 25, 55, 55, 60 tàu, luôn 3 cửa neo. SIM:38, 65, 86, 108 (mục 2) đều đạt mục tiêu | gd-tech chạy lại sim |
| 86 | Tàu rời chưa giao | CHỜ BUILD | TVC:137 (luật 32), TVC:223, 224, TVC:433. Ba lý do rời có trong sự kiện `ship_left_unserved`, `ky-thuat.md:188` | Dev cần log Tally, danh mục, điểm cảng trước và sau khi tàu rời theo cả ba lý do |
| 87 | Nghỉ giao thương | CHỜ BUILD | TVC:124 (luật 19), TVC:189 (luật 63), TVC:194 (luật 65), TVC:437 | Dev cần nút Nghỉ bán, log kho và trạng thái cửa khí tới ngày mới |
| 88 | Nhặt thùng đồng thời, 2 người | CHỜ BUILD | TVC:236, TVC:435, `ky-thuat.md:240` | Dev cần hai máy gửi yêu cầu nhặt cùng một thùng trong cùng một nhịp của host |
| 89 | Giờ giao thương đầu tiên | CHỜ BUILD | TVC:196 (luật 67), `ux-ui.md:475`. SIM:25 tới 27: 2 tàu xong, 23, 28, 33 giây | Dev cần thế giới mới có ít nhất 2 thùng phế liệu trong kho. Kho chỉ đủ 1 thùng thì có 1 tàu, tiêu chí chưa ghi ngoại lệ này (Đ4) |
| 90 | Mở giao thương | CHỜ BUILD | TVC:193, 194 (luật 64, 65), TVC:189 (luật 63), TVC:463, 464 | Dev cần co-op 2 người, một người còn ngoài chuyến, và log mở giao thương |
| 91 | Điểm cảng | THIẾT KẾ ĐẠT (R) | TVC:154 (luật 40), không nhân theo số người. SIM:185, 188, 191, 194: 46, 102, 105, 111 điểm | gd-tech chạy lại sim. Khi có build: log điểm từng tàu |
| 92 | Lồng sinh vật sống ở chương 1 | CHỜ BUILD | TVC:200 (luật 71): tàu thứ 9, ngày chẵn lồng sống, ngày lẻ đồ Trái Đất. Trước khi có Súng lưới thì mọi ngày là đồ Trái Đất | Chưa có sim nào sinh lịch 100 ngày, SIM chỉ thử đơn đồ Trái Đất. Dev cần bộ sinh lịch có seed để in 100 ngày |
| 131 | Danh mục bán | THIẾU | Trần 4 loại, chặn theo kho, danh mục rỗng: đủ (TVC:125, TVC:377, TVC:425). Trừ kho thì mâu thuẫn: TVC:547 và tiêu chí trừ đúng số thùng nhân 0,4 kiện, `vat-pham.md:90` đóng nguyên kiện và giữ thùng thừa. Xem bảng T2 | Đề xuất Đ2, Đ3, GDM quyết. Đã hỏi gd-items |
| 132 | Giao sai cửa neo | CHỜ BUILD | TVC:131 (luật 26), TVC:232, TVC:430 | Dev cần hai tàu ở hai cửa neo và log kiên nhẫn trước, sau khi giao sai |
| 133 | Bơm khí | CHỜ BUILD | TVC:133 (luật 28), `ux-ui.md` HCH-12. Luật 28 trước đây thiếu chữ "thả phím", đã sửa | Dev cần log bơm khí và tỉ lệ tàu bật lúc cập trên ít nhất vài trăm tàu |
| 134 | Tip | THIẾT KẾ ĐẠT (R) | TVC:136 (luật 31). SIM:185, 188, 191, 194: tip kể cả bơm khí 26, 26, 29, 29% | gd-tech chạy lại sim. Tiêu chí chỉ nêu tip cơ bản, chưa nêu nhân 2 của Tàu vội và của đồ Trái Đất với Tikko (Đ4) |
| 136 | Cửa neo thứ 4 | Sau MVP | TVC:128, TVC:262 | Không chấm đợt này |

## Nhóm 2: trạm

| STT | Tên | Kết quả | Bằng chứng | Việc còn lại |
|---|---|---|---|---|
| 93 | Nhóm hàng | THIẾT KẾ ĐẠT | `validate-gdd.mjs` chạy 2026-12-23: 10 file, 391 ID, 0 lỗi, có kiểm nhóm hàng ở dòng 186. Đếm riêng: 29 ID CGO ở `vat-pham.md`, 29 ID ở TVC:68 tới 82, khớp hết, không ID nào ở hai nhóm | Không |
| 94 | Sửa khoang | CHỜ BUILD | TVC:99 (luật 3), TVC:451, 452. Vật liệu 6 việc sửa chương 1 ở `vat-pham.md` mục 2.7 | Dev cần một khoang hỏng, kho thiếu rồi đủ vật liệu, và log tiến độ khi thả phím |
| 95 | Người vớt | CHỜ BUILD | TVC:116, 117 (luật 14, 15), TVC:103 (luật 7), khớp `cot-truyen.md:179` | Dev cần buồng ngủ đông kéo được, sang ngày, và quest sửa khoang |
| 96 | Hạng cảng | CHỜ BUILD | TVC:154, 155 (luật 40, 41). Ngưỡng khớp `kinh-te-tien-trinh.md` mục 3.5. Sim kinh tế ở đó: đủ điểm Hạng 2 ngày 7, Hạng 3 ngày 8 (chưa chạy lại, máy này không có Python). Luật 41 trước đây chưa nói ngưỡng tính trên tổng điểm, đã ghi rõ | Dev cần log điểm và hạng qua nhiều giờ giao thương, có một lần chạm trần chương |
| 97 | Sang ngày khi co-op | CHỜ BUILD | TVC:185, 186 (luật 59, 60), K23 ở `00-khung-game.md:161` | Dev cần 2 máy, một máy không bấm gì |
| 98 | Ra chuyến khi co-op | THIẾU | TVC:187 (luật 61) và C5 ở `00-khung-game.md:178`: không trả lời thì tính là ở lại. `ky-thuat.md:91` ghi không trả lời là đồng ý cho cả xác nhận ra chuyến, dev đọc file đó sẽ làm sai | gd-tech sửa `ky-thuat.md:91`, đã nhắn. Sửa xong thì hàng này thành CHỜ BUILD |
| 99 | Chuyến thứ 3 bị chặn | CHỜ BUILD | TVC:189 (luật 63), K22 ở `00-khung-game.md:160`, `nguoi-choi.md:263` | Dev cần đi đủ 2 chuyến rồi thử cửa khí |
| 100 | Chế trước khi co-op ra chuyến | CHỜ BUILD | TVC:176 tới 179 (luật 53 tới 56), C9 ở `00-khung-game.md:180`. Công thức thử: RCP-105 lọc băng 12 giây | Dev cần 2 người, một người về sớm, xưởng và danh mục nháp |
| 101 | Người vào sau | CHỜ BUILD | TVC:188 (luật 62), `cot-truyen.md:640` tới 643, `nguoi-choi.md:268` | Dev cần người thứ hai vào một thế giới tạo cho 1 người |

## Số đo cho hàng THIẾU

**T1. Giờ đến theo luật 70, 100000 lịch mỗi cỡ.** Tính riêng công thức giãn cách, không chạy cả sim.

| Số tàu | Tàu cuối tới, trung bình | Tàu cuối muộn nhất | Lịch có tàu sau giây 225 | Số tàu trễ mỗi lịch |
|---|---|---|---|---|
| 25 | 218,0 giây | 240,2 giây | 10,6% | 0,11 |
| 55 | 222,9 giây | 238,6 giây | 29,2% | 0,35 |
| 60 | 223,2 giây | 239,0 giây | 31,8% | 0,39 |

Sinh số không cố định seed, chạy lại lệch khoảng 0,3 điểm phần trăm và 1 giây ở cột muộn nhất. Cách tính lại: tàu đầu ở giây 2, mỗi tàu sau cộng `225 / n * (0,78 + 0,44 * ngẫu nhiên)`, đúng dòng `plan.push` và dòng cộng `t` của `tools/sim-ca-cang.mjs`.

**T2. Một thùng (0,4 kiện) tính ra nguyên liệu, kiện MVP.** Đầu vào mỗi kiện lấy ở `vat-pham.md` khối RECIPE.

| Kiện | Nguyên liệu mỗi kiện | Nguyên liệu mỗi thùng |
|---|---|---|
| CGO-101 phế liệu | 14 | 5,6 |
| CGO-102 cáp | 11 | 4,4 |
| CGO-103 quặng | 6 | 2,4 |
| CGO-104 băng | 7 | 2,8 |
| CGO-105 mô sinh học | 9 | 3,6 |
| CGO-106 đặc sản | 3 | 1,2 |
| CGO-109 đồ Trái Đất | 5 | 2,0 |
| CGO-113 nước tinh khiết | 2 | 0,8 |

Chỉ đồ Trái Đất ra số nguyên. Bảy loại còn lại không trừ kho đúng 0,4 kiện được.

## Đề xuất, chưa sửa vì đụng luật hoặc TSV

| Mã | Hàng | Đề xuất | Vì sao |
|---|---|---|---|
| Đ1 | 82 | Luật 70 thêm: giờ đến nào vượt giây 225 thì lấy giây 225. gd-tech thêm cùng chỗ kẹp vào sim rồi chạy lại | Giữ được cam kết của tiêu chí. Trung bình chưa tới 0,4 tàu mỗi lịch bị dời |
| Đ2 | 131 | Theo luật G2: lúc Mở giao thương đóng nguyên kiện, làm tròn lên, thùng thừa ở lại kho. Luật 21 cộng thùng thừa trong kho vào số thùng làm được. Sửa TVC:547 và tiêu chí 131 theo | Nguyên liệu là số nguyên. Không mất hàng của người chơi |
| Đ3 | 131 | Lồng giao RCP-126: Thông dịch viên đưa vào lồng lúc Mở giao thương, không tốn thời gian. Sửa `vat-pham.md:90`, `vat-pham.md:352` và tab Recipe | TVC:73 và tab Customer đã ghi vậy, `vat-pham.md` ghi người chơi làm 8 giây. K13 giao việc đóng hàng cho Thông dịch viên |
| Đ4 | 84, 89, 134 | Bổ sung chữ cho tiêu chí: 84 thêm "danh mục đủ hàng, trừ giờ giao thương đầu", 89 thêm "1 tàu nếu kho chỉ đủ 1 thùng", 134 thêm hệ số nhân 2 | Người chấm build đọc nguyên văn sẽ chấm sai |

## Lệch thấy thêm, ngoài các hàng được giao

| Chỗ | Lệch | Ai |
|---|---|---|
| `ky-thuat.md:118, 241, 394` với TVC:226, 444 | Người cầm thùng rớt mạng: một bên thùng rơi xuống sàn, một bên thùng về ô quầy | gd-tech, đã nhắn |
| `ky-thuat.md:75, 239` với TVC:217, 485 và `cot-truyen.md:781` | Lịch tàu sinh lúc mở giao thương hay đầu ngày. Bảng tàu buổi sáng cần lịch có từ đầu ngày | gd-tech, đã nhắn |
| `ux-ui.md`, câu dẫn bản vẽ UI-14 | Ghi giờ giao thương đầu "có danh mục trống", trong khi luật 67 và FTUE 8 ghi danh mục chọn sẵn phế liệu | gd-ux |
| TVC:104 với TVC:274, 329 | Kho không giới hạn, nên kho cấp 2 (MVP, tốn 8 RES-101 và 3 RES-103) chưa có tác dụng gì được ghi | GDM quyết: cho một tác dụng hoặc bỏ khỏi MVP |

## Đã sửa trong đợt này

| File | Dòng | Sửa |
|---|---|---|
| TVC | 133 | Luật 28: thêm "thả phím" cạnh "rời cửa neo" |
| TVC | 155 | Luật 41: ghi rõ ngưỡng tính trên tổng điểm, lên hạng không trừ điểm |
| TVC | cuối file | Một dòng lịch sử 2026-12-23 |
