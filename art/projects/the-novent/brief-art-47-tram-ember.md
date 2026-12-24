# ART-47: Trạm Ember lúc hỏng, lúc đã sửa, và phòng Cảng

Art Lead giao 2026-12-24. GDM duyệt. Phần cuối của nhóm 6 trong `../projects/game-moi/ban-giao/art/muc-tieu-concept-art.md`. Gộp luôn chặng 3 của ART-39.

## Đọc trước, chỉ các chỗ này

- `C/16-concept-art-v2/khung-map/README.md` mục 06 và khung `06-ember.png`. Hình học ở `tram/ember_hinh.py`
- `../projects/game-moi/gdd/he-thong/tram-va-cang.md`: bảng khoang KH01 đến KH13, luật T2, T43, mục 7 bảng art
- `../projects/game-moi/ban-giao/art/sua-concept-art-v2-dot-1.md` mục 1, 7, 8 và dòng quầy Shop. `dot-2` mục 4
- `C/16-concept-art-v2/tram/ghi-chu.md`, `C/16-concept-art-v2/ember-canh/ghi-chu.md`

## Tờ phải giao

| Tờ | Cách làm | Phải có |
|---|---|---|
| `tram/04-cat-mai-v3.png`, Ember lúc hỏng | Sửa từ v2, không đổi hình học | Buồng ngủ đông: một buồng mở còn sáng, ba buồng kia nắp kim loại kín, biển tên trống, không đèn. Xưởng, Khoang neo, Liên lạc, Cảng: vách nứt, vài mảnh vỡ, máy tắt, vẫn chừa lối đi. Liên lạc có quầy Shop |
| `tram/05-cat-mai-da-sua.png`, cuối chương 1 | Sửa từ v3, cùng góc nhìn để so được | KH04, 05, 06, 07 chạy, sáng ấm. KH13 mới xong một trong năm phần. Ba buồng ngủ đông vẫn tắt. Thêm chỗ cho Ingrid và Linh ở khu hồi sức |
| `tram/06-cang.png`, phòng Cảng | Khung khối trước, GPT đồ nét sau | Fabricator, Máy nén, Van làm mát là ba dáng khác hẳn nhau. Quầy có ba chỗ. Ba dock chữ U đối diện máy. Một ô nhỏ: kẹp dock mở, đóng, kẹt. Một ô nhỏ: Fabricator nguội, nóng, quá nhiệt |
| `ember-canh/so-sanh-v2.png` và hai cảnh SF2, SF3 bản 2 | Sửa từ bản đã duyệt | Buồng tắt đổi sang nắp kim loại. Việt 108 px, Niamh 86 px, nhìn xiên 45 độ, đồ trong trạm. SF2 bỏ đèn đỏ |

## Luật

- Hỏng: tối, lạnh, vẫn thấy lối đi. Đã sửa: sáng ấm.
- **Ít đổ nát, ít chi tiết, cấu trúc không nổi hơn nhân vật (Lead).** Mảnh vỡ dồn sát vách, không rải giữa phòng.
- Đỏ chỉ dùng cho dock kẹt và Fabricator quá nhiệt, vì đó là lúc người chơi phải xử lý. Không dùng lục acid `#7CFC3A`.
- Ở cỡ thật 108 px mỗi u, tô đen vẫn phân biệt được ba máy ở Cảng.
- Không đổi mặt và trang phục Việt, Niamh. Chưa có dáng xiên 45 độ mặc đồ trong trạm thì được sinh một lượt, giữ đúng hình đã duyệt ở `nhan-vat/`.
- Không vẽ chữ trong ảnh sinh. Prompt không ghi tên game, tên người.

## Giao

Tối đa 4 lượt sinh mỗi tờ. Giữ mọi file cũ. Cập nhật `ghi-chu.md` ở hai thư mục. Nhãn "Ảnh AI, concept, chưa duyệt". Không sửa GDD, không commit.

Làm `04-cat-mai-v3` và `06-cang` trước, gửi Art Lead soi. Đạt thì làm hai tờ còn lại.
