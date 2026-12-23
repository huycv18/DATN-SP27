# ART-40: Ingrid, Linh, Daskel, Maro

Ngày 2026-12-24. Ảnh AI, concept. GDM duyệt Ingrid 2026-12-24 (cả tóc vàng rơm, tuổi 45 đến 50, cách tính 0,95 u). Linh, Daskel, Maro đang làm.

| Tờ (1920x1080) | Lượt sinh | Tự soi |
|---|---|---|
| `turnaround-ingrid.png` | 4/4 | Đạt, còn lỗi ở dưới |

## Ingrid làm thế nào

| Bước | File |
|---|---|
| Khung dáng khóa tỉ lệ | `khung_ingrid.py` ra `khung-ingrid.png` |
| Lượt 1: dáng đúng, mặt đọc ra nam, vải thô. Dùng làm mẫu đồ | `gen/ingrid-xoay-a-1.png` |
| Lượt 2: vải sạch, mắt lệch cách vẽ. Bỏ | `gen/ingrid-xoay-b-1.png` |
| Lượt 3: vẽ lại từ khung mới, ref là tờ xoay của Việt và Niamh. Lấy phần thân | `gen/ingrid-xoay-c-1.png` |
| Lượt 4: chỉ sửa mặt trên ba đầu phóng to, ghép lại | `ghep_mat.py`, `gen/ingrid-mat-d-1.png`, ra `gen/ingrid-xoay-d.png` |
| Ghép tờ, kéo tạp dề về `#6A8DB8`, vải về `#DEDEDC` | `ghep_xoay.py ingrid` |

Prompt ở `prompt/`. Bản đã gửi từng lượt nằm ở `gen/prompt-*.txt`.

## Tự chọn vì GDD chưa tả

- Tóc vàng rơm, tuổi trạc 45 đến 50, da sáng hơi ửng.
- Cuộn đồ nghề màu nâu vàng sau lưng, để đai công cụ đọc được ở góc nghiêng và góc sau.
- Cờ lê bên hông phải, búa bên hông trái.
- Miếng vá số buồng nằm trên ngực trái tạp dề, số "03-A" đặt bằng code (Art Lead đưa số 24/12).
- 0,95 u tính tới đỉnh búi tóc.

## Lỗi còn lại

- Tô đen nhìn thẳng: vai rộng và búi tóc rõ, còn đai công cụ chỉ là hai chỗ phình ở hông. Góc nghiêng thì rõ nhờ cuộn đồ.
- Góc 3/4 xoay ít, GDM chấp nhận.
- Găng còn miếng đệm nhỏ ở mu bàn tay, prompt đã yêu cầu bỏ.
- Kính bảo hộ che gần hết trán, khi làm biểu cảm phải chừa chỗ cho mày.
- Mặt bình thường hơi cười. Vẽ xong biểu cảm ô "bình thường" (miệng ngang) thì ghép mặt đó về tờ này, không sinh lại.
