# K08 v6: Việt và Niamh (ghi chú gen, 2026-12-02)

**Người dùng duyệt 2026-12-02** ("Duyệt nhóm 1 và commit"): `do-tram-v2-1.png`, `bieu-cam-v2-1.png`, `turnaround-viet-v1-1.png`, `turnaround-niamh-v3b-1.png`. Các bản v1 và bản trung gian giữ trên máy, không commit.

| Tờ | File | Trạng thái |
|---|---|---|
| 1. Đồ trạm cả hai | `do-tram-v1-1.png` (prompt `prompt-do-tram-v1.txt`) | Xong, đạt |
| 2. 4 biểu cảm mỗi người (bình thường, vui, lo, quyết tâm) | `bieu-cam-v1-1.png` (prompt `prompt-bieu-cam-v1.txt`) | Xong, đạt. Việt hàng trên, Niamh hàng dưới. Lo của Niamh hơi nhẹ so với Việt (lông mày ít nhíu), sửa bằng `--edit` nếu muốn |

| 1b. Đồ trạm bản sửa theo yêu cầu người dùng | `do-tram-v2-1.png` (sửa `--edit` từ v1) | Xong. **Thay v1.** Đồ trạm trắng sạch, màu slot nhiều hơn |

| 2b. 4 biểu cảm, đồ trắng | `bieu-cam-v2-1.png` (sửa `--edit` từ v1, ref `do-tram-v2`) | Xong. **Thay bản v1.** 8 ô đã đổi sang đồ trắng có cổ, đường giữa thân, vai màu slot. Mặt và biểu cảm giữ nguyên, lo của Niamh nhíu rõ hơn chút |
| 3. Turnaround Việt | `turnaround-viet-v1-1.png` | Xong. 4 góc (chính diện, 3/4, nghiêng, sau), hàng trên đồ ngoài (không mũ), hàng dưới đồ trạm. Có đường gióng đầu, vai, eo, gối, chân |
| 3. Turnaround Niamh | `turnaround-niamh-v3b-1.png` (v3 sửa từ v2, v3b sửa góc nghiêng từ v3) | Xong. **Bản dùng là v3b**, thay v2. Tóc phủ ra ngoài bình Oxy ở góc nghiêng và sau (bình nằm dưới tóc), hàng dưới, chính diện và 3/4 giữ nguyên. v2 trước đó: ◇ chính diện đồ trạm, tàn nhang rõ hơn. Chi tiết dưới |

Soi turnaround: chiều cao và đường gióng khớp giữa 4 góc, hai hàng cùng cỡ. Việt: bình Oxy vuông thấy ở 3/4, nghiêng, sau, đai và túi dụng cụ thấy ở sau. Niamh: bình Oxy trụ nghiêng trên vai thấy đủ ở 3/4, nghiêng, sau, túi dụng cụ hông thấy ở chính diện, 3/4 và nghiêng. Ký hiệu slot ở hàng đồ ngoài nhất quán (ẩn đúng khi vai quay đi).
Niamh v3b, bình Oxy dưới tóc: góc sau thấy tóc phủ gần hết, chỉ lộ hai nút xám nhỏ ở mép vai. Góc nghiêng thấy một phần nhỏ bình sau gáy ở trên vai, giá đỡ gần như không thấy. Bình **khó đọc** ở hai góc này vì tóc che gần hết, đúng ý "tóc phủ ngoài bình" nhưng turnaround kém rõ hình bình. Nếu dev cần thấy hình bình ở góc sau thì thêm một ảnh phụ không tóc (vén tóc) hoặc chỉ hình bình riêng. v3 (không `b`) bỏ mất bình ở góc nghiêng nên không dùng.
Lỗi còn lại ở turnaround (cả hai, hàng đồ trạm): góc nghiêng vẽ ký hiệu slot trên vai nhìn thấy, trong khi chính diện đặt ký hiệu ở vai bên kia, nên ở góc nghiêng và sau lẽ ra ẩn. Góc sau hàng đồ trạm không có ký hiệu, đúng. Tàn nhang Niamh rất nhạt ở cỡ turnaround. Việt hàng dưới thiếu bàn tay giữ chi tiết găng (đúng, đồ trạm không găng). Sửa bằng `--edit` nếu người dùng coi là cần.

## Chỗ khác GDD (đã ghi DECISIONS bởi Art Leader, theo người dùng 2026-12-02)
- GDD: đồ trạm xám than, mảng slot ở vai và ống tay. v2: nền **trắng**, slot thêm ở cổ áo, đường dọc thân giữa, đai eo, sọc ngoài ống quần, cổ tay áo, đế giày. GDD phải sửa, phòng Art không sửa.
- GDD: đồ có vết mòn, vá, bẩn. v2: sạch hoàn toàn, không bẩn, không rách, không vá. Từ nay mọi trang phục nhân vật vẽ sạch.

## Lệch còn lại
- Tờ biểu cảm v1 đã được thay bằng v2 (đồ trắng).
- Tàn nhang của Niamh ở v2 rất nhạt khi nhìn cả người (v1 cũng nhạt). Tờ biểu cảm thấy rõ. Sửa bằng `--edit` nếu cần.
- Việt vẫn có cổ áo cam, nên mảng cam ở cổ nổi hơn ở Niamh; không sai.

Số lần gen đã dùng: 9 thành công (3 ở lượt đồ trắng; 1 ở lượt sửa Niamh v2; 2 ở lượt tóc phủ bình v3 và v3b, trần 2, hết). 2 lần lỗi đăng nhập không tính.

## Phần còn thiếu K08 (idle, mảnh bộ đồ, mũ Niamh)

| Việc | File | Trạng thái |
|---|---|---|
| Idle Việt | `idle-viet-v1-1.png` | Xong. 5 khung, đồ ngoài và mũ: 1 đứng, 2 nắm tay đưa lên lòng bàn tay, 3 đấm nhẹ vào lòng bàn tay, 4 vươn vai, 5 ngẩng nhìn xa |
| Idle Niamh | `idle-niamh-v2-1.png` (sửa `--edit` từ `idle-niamh-v1-1.png`) | Xong, **bản dùng là v2**. 5 khung, đồ ngoài và mũ hồng tím: 1 chính diện đứng (mẫu mũ chính diện), 2 liếc đồng hồ Oxy, 3 gãi gáy khi thấy bị nhìn, 4 xoay vai, 5 đứng nghỉ. v2 thêm bình Oxy trên vai và đặt lại ký hiệu ◇ cho khớp turnaround |
| Mảnh bộ đồ MVP | `manh-bo-do-v1-1.png` | Xong, còn lỗi nhãn ở góc 3/4 (dưới). Việt không mũ, 4 hình: 3/4 thấp, 3/4 cao, sau thấp, sau cao, mỗi mảnh có nhãn TANK, THRUSTER, BAG, TOOL BELT, SUIT |

Đối chiếu GDD (CHR-PART, 9 biến thể MVP) trên tờ mảnh bộ đồ:

| Trục | Bậc thấp (0) | Bậc cao (1) | Khớp GDD |
|---|---|---|---|
| Bình Oxy | một bình nhỏ vuông | hai bình vuông ghép ngang | Có (GDD bình nhỏ tới ba bình ghép) |
| Vỏ | vải trơn | giữ nguyên (cấp 0, ghi "same for both") | Có (MVP chỉ cấp 0) |
| Bộ đẩy | một vòi nhỏ | hai vòi lớn, đầu vòi phát sáng | Có |
| Túi | một túi nhỏ ở hông | túi lớn buộc ngoài ở hông | Có |
| Đai dụng cụ | 3 ô | 4 ô | Có (GDD 3, 4 ô) |

Màu slot không đổi giữa hai bậc, đổi bậc chỉ đổi hình và số lượng. Các mảnh không che nhau ở góc sau. Đủ 9 biến thể: 2 bình, 1 vỏ, 2 bộ đẩy, 2 túi, 2 đai.

Lỗi còn lại, chưa sửa (hết trần 4 lần gen):
- `manh-bo-do-v1`, hình 3/4 cao: nhãn "THRUSTER" chỉ nhầm vào túi, góc 3/4 không thấy bộ đẩy ở cả hai bậc, bình hai ngăn ở bậc cao cũng khó thấy ở 3/4. Dùng hai hình góc sau để đọc bộ đẩy và bình. Sửa bằng `--edit` nếu cần.
- `idle-niamh-v2`: khung 5 ký hiệu ◇ nằm vai bên phải ảnh trong khi khung 1, 2, 4 ở bên trái. Khung 3 bị tay che nên chỉ thấy một phần. Bình Oxy thấy rõ hơn ở khung 2, 3, 5. Tóc chưa phủ bình ở chính diện.
- Idle Việt khung 2 và 3 gần giống nhau (khác nhau ở khoảng cách giữa nắm tay và lòng bàn tay).

Chỗ khác GDD:
- GDD ghi clip idle chạy khi đứng yên trong trạm, bản vẽ này vẽ ở bộ đồ ngoài có mũ theo yêu cầu người dùng. Idle trong trạm (đồ trạm trắng, không mũ) chưa vẽ.
- Mũ Niamh: GDD ghi mũ đáy phẳng, kính vát góc. Bản này dùng mẫu mũ tròn của Việt đổi sang hồng tím, **bỏ ăng-ten chữ L** (ăng-ten là dấu riêng của Việt) để dáng hai người còn khác nhau khi tô đen. Thêm lại ăng-ten nếu người dùng muốn giống hệt.
- Đồng hồ Oxy: GDD chỉ ghi "liếc đồng hồ Oxy", chưa có chi tiết. Vẽ thành màn hình tròn nhỏ buộc ở cẳng tay trái Niamh. Việt không có.
- Tóc dài buông của Niamh chảy ra từ vành mũ xuống vai, chưa chắc hợp lý với mũ kín, cần người dùng xem.
- Chữ nhãn trên tờ mảnh bộ đồ viết tiếng Anh vì sinh ảnh dễ sai dấu tiếng Việt.

Số lần gen lượt này: 4 trên 4 (idle Việt, idle Niamh v1, mảnh bộ đồ, idle Niamh v2). Tổng 13 thành công.

## Chọn 3 biểu cảm phụ
GDD có 8 biểu cảm, "4 chính" không ghi rõ là bốn nào. Chọn bình thường, vui, lo, quyết tâm theo `C/05-nhan-vat/demo-pc/prompt.md`. Đổi được nếu người dùng muốn bốn khác.

## Tờ 1, đối chiếu GDD
- Đúng: xám than, mảng slot cam (Việt, ○) và hồng tím (Niamh, ◇) ở vai và ống tay, không mũ, không bình Oxy. Niamh tóc dài thẳng buông, có mái, có tàn nhang (nhạt), không cao hơn Việt.
- Chi tiết thêm ngoài GDD (không mâu thuẫn): túi ngực, túi đùi, miếng vá và vết bẩn trên đồ trạm. Cổ áo sơ mi.
- Việt tóc búi thấp như v6.
- Tàn nhang Niamh khá nhạt ở cỡ nhỏ, nếu cần rõ hơn thì sửa bằng `--edit`.
- Chưa vẽ idle và mảnh bộ đồ MVP (ngoài việc được giao lượt này).
