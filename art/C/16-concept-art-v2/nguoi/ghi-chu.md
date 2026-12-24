# ART-40: Ingrid, Linh, Daskel, Maro

Ngày 2026-12-24. Ảnh AI, concept. GDM duyệt Ingrid 2026-12-24 (cả tóc vàng rơm, tuổi 45 đến 50, cách tính 0,95 u). GDM duyệt mặt và dáng Linh, Daskel, Maro hai dạng cùng ngày, gồm mũ trùm và huy hiệu ba vạch. GDM duyệt bốn tờ biểu cảm và tờ dáng nằm cùng ngày.

| Tờ (1920x1080) | Lượt sinh | Tự soi |
|---|---|---|
| `turnaround-ingrid.png` | 4/4 | Đạt, còn lỗi ở dưới |
| `turnaround-linh.png` | 2/4 | Đạt |
| `turnaround-daskel.png` | 3/4 | Đạt |
| `turnaround-maro-cai-trang.png` | 4/4 | Đạt |
| `turnaround-maro-lo-mat.png` | 2/4 | Đạt |
| `bieu-cam-ingrid.png` | 1/4 | Đạt |
| `bieu-cam-linh.png` | 1/4 | Đạt |
| `bieu-cam-daskel.png` | 1/4 | Đạt |
| `bieu-cam-maro.png` | 2/4 | Đạt |
| `nam-buong-ingrid-linh.png` | 1/4 | Đạt |
| `so-co.png` | 0 (ghép bằng code) | Đạt, tô đen phân biệt được cả bảy dáng ở 108 px một u |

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
- Mặt bình thường trước hơi cười, đã thay bằng mặt miệng ngang của tờ biểu cảm.

## Linh, Daskel, Maro làm thế nào

Khung dáng: `khung_ba_nguoi.py` ra `khung-<tên>.png`, nền xám đậm để áo xám và trắng xương không chìm. Ref: khung, `gen/ingrid-xoay-d.png`, tờ xoay đồ trạm của Việt. Ghép: `ghep_xoay.py <tên>`, `ghep_so_co.py`.

| Dáng | Lượt | Ảnh dùng |
|---|---|---|
| Linh | 1: đạt mặt và dáng, dây tai nghe quá dày, áo nhiều vết xước. 2: sửa ba chỗ đó | `gen/linh-xoay-b-1.png` |
| Daskel | 1: đọc ra váy xòe (khung `khung-daskel-a.png`). 2: ra giáp, tấm hông phồng (khung `khung-daskel.png`). 3: hông phẳng, eo thẳng | `gen/daskel-xoay-c-1.png` |
| Maro cải trang | 1: bỏ, xem dưới (khung `khung-maro-cai-trang-a.png`). 2: mũ trùm mới, mặt đọc ra nữ. 3: sửa mặt theo bản lộ mặt | `gen/maro-cai-trang-c-1.png` |
| Maro lộ mặt | 1: đạt, giáp lấy theo tờ Daskel | `gen/maro-lo-mat-a-1.png` |

`khung_ba_nguoi.py` bản hiện tại vẽ Daskel theo hông phẳng. Hai khung cũ giữ lại dạng ảnh.

## Khăn đổi thành mũ trùm (GDM đồng ý 2026-12-24)

- GDD ghi Maro cải trang "che đầu bằng khăn". Lượt 1 vẽ khăn quấn đúng chữ thì ra khăn trùm kiểu Hồi giáo, mũi khoằm, trên một thương nhân gian: đọc ra khuôn mẫu chế giễu dân tộc và tôn giáo có thật. Đã đổi thành mũ trùm vải xếp nếp nghi lễ ngả về sau, mũi nhỏ phẳng.

## Tự chọn vì GDD chưa tả

- Linh: trạc 30 tuổi, tai nghe đội trên đầu, dây vắt cổ. Áo khoác `#D0D1D6`, đậm hơn vải của Ingrid một bậc để tách nền. Đồ liền bên trong xám đá.
- Daskel: 2,0 u tính tới đỉnh vòng sáng, đầu thấp hơn khoảng 0,03 u. Huy hiệu xem mục sửa ở dưới.
- Maro: da trắng ngọc `#E2EAE4`, tóc xám đá chải ngược, mày mảnh. Khăn và lớp áo trong `#7E8380`.

## Sửa theo góp ý Art Lead 2026-12-24

- `sua_giap.py` (code): huy hiệu The Wardens thành ba vạch đứng, vạch giữa dài hơn, lục `#7CFC3A` (hình thoi trùng ký hiệu của Niamh). Gáy Daskel navy, chừa mép mặt nạ trắng. Maro lộ mặt đủ ba băng eo ở góc sau. Góc nghiêng không vẽ huy hiệu.
- Mũi Maro góc nghiêng cả hai dạng: 1 lượt sinh (`gen/maro-mui-1.png`), ghép lại mặt bằng `thay()` trong `ghep_mat.py`. Tính vào lượt của Maro lộ mặt, thành 2/4.
- Mũ Maro cải trang, lượt 4/4 (`gen/maro-mu-1.png`): nếp xếp nhô lên thấy được từ góc trước và sau, mũ dừng ở hàm, cổ trong màu navy nên không còn đọc ra khăn trùm đầu.
- Ảnh dùng để ghép tờ: `gen/daskel-xoay-d.png`, `gen/maro-lo-mat-b.png`, `gen/maro-cai-trang-d.png`. Nhãn "Đỉnh khăn" thành "Đỉnh mũ".

## Biểu cảm Ingrid

- `bieu-cam-ingrid.png`: 1/4 lượt (`gen/bieu-cam-ingrid-a-1.png`), ghép bằng `ghep_bieu_cam.py`. GDM duyệt 2026-12-24.
- Ô "Mệt": ảnh sinh có chân mày xếch thành buồn, đã lấy chân mày ô "Bình thường" và thêm quầng mắt nhẹ bằng code.
- Mặt bình thường (miệng ngang) sinh cùng lượt ở ba góc, đã ghép về `turnaround-ingrid.png` (`gen/ingrid-xoay-e.png`). Phần còn lại của tờ giữ theo bản GDM duyệt.

## Biểu cảm Linh, Daskel, Maro và dáng nằm (GDM duyệt 2026-12-24)

Ghép: `ghep_bieu_cam.py <tên>`, `ghep_buong.py`. Khung đưa vào máy vẽ: `khung-bieu-cam-*.png`, `khung-buong.png`, `khung-buong-nguoi.png`.

- Linh: ô "Bối rối" áp tay vào tai nghe để nghe rõ. Chấm lấm tấm trên áo lọc bằng code. Ô "Bình thường" miệng ngang, còn turnaround giữ mặt cười nhẹ vì GDM đã duyệt mặt đó, không ghép về.
- Daskel: bình thản là đầu thẳng, vòng tròn đều. Khinh miệt là ngửa đầu, vòng nghiêng theo, phẩy tay. Cuồng tín là vòng to có tia, mặt nạ nứt sáng lục, hai tay giơ. Giận lạnh là cúi đầu, vai dựng, vòng tụt xuống và tối, nắm tay. Chỉ ô cuồng tín có vết nứt. Giữ nền xám để thấy vầng sáng. Huy hiệu đặt bằng code, ô giận lạnh bị nắm tay che.
- Maro: lượt 1 ô "Vồn vã" vẽ hai tay chụm đầu ngón, mắt híp, đọc ra khuôn mẫu chế giễu con buôn có thật nên bỏ. Lượt 2 vẽ lại riêng ô đó: hai tay mở rộng, mắt mở. Bốn ô kia lấy ở lượt 1.
- Dáng nằm: ngửa, chân duỗi, hai tay đặt trên bụng, ba dây đai. Bỏ găng, đai công cụ và máy bảng khi ngủ, giữ kính và tai nghe để nhận ra người. Buồng là bản "Đang mở" đã duyệt ở `../tram/02-buong-ngu-dong-v1.png`. Đèn trong lòng buồng đổi từ hổ phách sang xanh ngọc bằng code (`den_ngoc` trong `ghep_buong.py`, GDM 2026-12-24).

## Lỗi còn lại của ba người

- Linh góc 3/4: miếng số khuất nửa sau ngực nên chỉ thấy "05". Tờ so cỡ không in số vì quá nhỏ.
- Linh đang cười nhẹ ở mặt bình thường, hợp tính "cười lịch sự".
- Đường lục 10% ở gáy Maro cải trang chỉ thấy khi phóng to, đúng ý chi tiết thưởng.
