# K08 nhân vật: Việt và Niamh

Ngày 2026-12-24. Ảnh AI, concept, duyệt 2026-12-24. Gốc là bốn hình đã chốt ở `C/05-nhan-vat/style-citizen-sleeper/`, giữ mặt, dáng, trang phục, màu.

| Tờ (1920x1080) | Lượt sinh | Tự soi |
|---|---|---|
| `turnaround-viet.png` | 2/4 | Đạt |
| `turnaround-niamh.png` | 2/4 | Đạt |
| `do-tram-hai-nguoi.png` | 0/4, dùng thẳng hai hình đã chốt | Đạt |
| `bieu-cam-hai-nguoi.png` | 2/4 | Đạt |

## Đã kiểm

- Bốn góc mỗi hàng cao đúng 455 px, chung đường chân và eo. Eo trong ảnh sinh lệch tối đa 2,5 px, đã căn lại bằng code.
- Góc 3/4 và nghiêng nhìn thấy bên phải nhân vật. Góc sau đảo bên đúng cho đèn, túi, ăng ten, hộp danh sách kiểm. Hộp của Niamh ở hông trái nên góc nghiêng bị che.
- Màu nhấn kéo về cam `#F26B1D` và hồng tím `#D6309B`, vải trắng `#F5ECE0`. Da Việt ở tờ biểu cảm lệch không quá 2 đơn vị mỗi kênh so với hình đã chốt.
- Niamh bình thường: mày ngang, mắt nhìn thẳng, miệng khép ngang. Niamh lo: đầu mày nhướn và chụm, mắt mở to nhìn xuống, miệng hé lộ răng.

## Lỗi còn lại

- Niamh góc 3/4 đồ trạm còn mày hơi buồn vì theo đúng hình đã chốt, khác mặt bình thường ở tờ biểu cảm.
- Hai tờ turnaround để hai người cao bằng nhau cho dễ soi. Tỉ lệ thật xem tờ đồ trạm: Niamh cao 0,8 lần Việt.
- Góc nhìn 3/4 thân xoay ít, gần với góc trước. Đủ để đọc đồ, chưa đủ để dựng hình khối.
- Góc sau đồ ngoài của Việt có mẩu nắp ba lô thừa, đã xóa bằng code.
- Dáng bước của Niamh để đợt sau.

## Hướng của artist, trình Lead sau

- Đồ trong trạm mặc trắng, nhấn màu slot. Luật Lead 2026-12-23: đồ trạm mang màu slot, không mặc trắng.
- Ký hiệu của Việt là tam giác ngược. GDD ghi hình tròn cho Slot 1, tam giác thuộc Slot 2.

## Đã chọn

Mặt bình thường của Niamh là bản mày ngang ở tờ biểu cảm (người dùng duyệt 2026-12-24).

## Chạy lại

`khung_viet.py`, `khung_niamh.py` dựng khung dáng. `ghep_xoay.py viet|niamh`, `ghep_do_tram.py`, `ghep_bieu_cam.py` ghép tờ. Khung cắt ở `hang_xoay.py`, prompt ở `prompt/`, ảnh sinh ở `gen/`.
