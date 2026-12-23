# SF2 và SF3, hai cảnh Ember (2026-12-24)

**Ảnh AI (GPT), concept, người dùng duyệt 2026-12-24. Phải khai báo nếu dùng trong game.** Hướng của artist, trình Lead sau.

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
