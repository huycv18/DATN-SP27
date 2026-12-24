# SF2 và SF3, hai cảnh Ember (2026-12-24)

**Ảnh AI (GPT), concept, người dùng duyệt 2026-12-24. Phải khai báo nếu dùng trong game.** Hướng của artist, trình Lead sau.

## Bản 2 (ART-47, 2026-12-24)

Trạng thái: GDM duyệt 2026-12-24. Bản 1 giữ nguyên bên dưới để tra.

| File | Là gì | Lượt sinh |
|---|---|---|
| `sf2-ember-hong-v2.png` | SF2, bỏ đèn đỏ, buồng tắt nắp kim loại | 1/4 (`gen/sf2-v2-1.png`) |
| `sf3-ember-da-sua-v2.png` | SF3, buồng tắt nắp kim loại | 2/4 (`gen/sf3-v2-1.png` đặt buồng, `gen/sf3-v3-1.png` đưa đồ rời về đúng tỉ lệ người) |
| `so-sanh-v2.png` | Hai cảnh cạnh nhau | 0 |

- Khung cắt vào khoảng 12% so với bản 1 để đúng cỡ trong game, 108 px mỗi u. Tường và lối đi lệch bản 1 0,00 u.
- Việt 108 px, Niamh 86 px, mặc đồ trong trạm, nhìn xiên 45 độ. Cắt từ `../tram/gen/nguoi-tram-a-1.png`, cùng chỗ đứng ở hai cảnh, bóng mềm dưới chân, không còn viền sáng quanh đầu.
- Đỉnh tường và buồng tắt hạ sáng bằng code để người sáng hơn cấu trúc.
- Ở SF3, bản 1 vẽ cốc, chăn, chậu cây, thùng và xe đồ quá to so với người. Bản 2 bỏ cốc và chăn, thu nhỏ các món còn lại.
- Hai buồng tắt và mép một buồng mở trong khung khớp cả lúc chơi một người và hai người.
- Lỗ thủng của Xưởng ở SF2 nằm vách sau, ở tờ `../tram/04-cat-mai-v3.png` nằm vách phải. Cả hai theo bản đã duyệt, chưa thống nhất.
- Chạy lại: `ghep_v2.py khung`, `bash ../tram/gen.sh <prompt> <tên ra> <ref>`, `ghep_v2.py`. Prompt ở `prompt/`.

## Bản trình

| File | Là gì | Ảnh gốc | Lượt vẽ |
|---|---|---|---|
| `sf2-ember-hong-v1.png` | SF2, Ember lúc hỏng | `sf2-v1-1.png` (từ khung code) | 1 |
| `sf3-ember-da-sua-v1.png` | SF3, Ember đã sửa | `sf3-v1-1.png` (`--edit` từ SF2) | 1 |
| `so-sanh-sf2-sf3.png` | Hai cảnh cạnh nhau | | 0 |

Khung trong tranh: trung tâm kết nối, KH05 Xưởng (trái), KH02 Cửa khí (phải), rìa KH01 và KH03. Cùng hình học `../tram/ember_hinh.py`.

**Khoang được sửa: KH05 Xưởng**, vì người chơi sửa nó ngay sau khi cứu Ingrid (mốc C1.5) và nó nằm phía xa camera nên thấy trọn đồ bên trong.

Việt 140 px, Niamh 112 px (0,8), ghép từ hình đã chốt, cùng chỗ đứng ở hai cảnh. Chỉnh độ sáng và tông theo cảnh, thêm bóng dưới chân. Để đầu tách khỏi sàn (đọc được ở 960x540): viền ấm quanh tóc và vai, sàn sau đầu tối nhẹ, đầu sáng hơn một nấc.

Chạy lại: `canh.py`, `cat_nv.py`, `ghep.py sf2 sf2-v1-1.png sf2-ember-hong-v1.png`, `ghep.py sf3 sf3-v1-1.png sf3-ember-da-sua-v1.png`, `so_sanh.py`. Prompt: `prompt-sf2-v1.txt`, `prompt-sf3-v1.txt`.

## Lỗi còn lại

- Đầu đã thấy ở 960x540 nhưng mặt chỉ đọc được khi phóng to. Viền sáng hơi nổi, nhìn gần giống viền chọn nhân vật.
- Nhân vật giữ dáng đứng của tờ thiết kế (nhìn gần ngang), không theo góc isometric từ trên xuống, và hai người không tương tác.
- Hai người ít ăn ánh sáng cảnh, nhất là ở SF3, còn hơi giống dán lên.
- SF2: trung tâm vẫn khá thoáng và sáng so với mức "tối", mảnh vỡ dồn ở mép.
- Buồng ngủ đông ở rìa trái bị cắt, chỉ thấy vài buồng.

## Chỗ GDD chưa chốt

- Kích thước phòng, vị trí cửa: TBD-20.
- Dọn và lắp đèn ở trung tâm trong SF3 là trang trí, GDD không có luật sửa trung tâm.
- Chương 1 còn sửa KH04, KH06, KH07 và KH13 giai đoạn 1, không nằm trong khung này.
