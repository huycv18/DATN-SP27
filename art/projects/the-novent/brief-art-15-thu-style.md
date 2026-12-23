# Brief ART-15 - Thử style mới trên một cảnh (slug: the-novent)

Người giao: Art Leader, 2026-12-23. Người làm: phiên `art-canh-mau`. Không chờ ART-16, cảnh này mặc EVA nên không trùng đồ trạm. Nhân vật lấy từ bản Niamh và Việt artist đang vẽ, sau khi sửa theo `review/2026-12-23-wip-niamh-viet.md`.

## Mục tiêu
Một cảnh game 1920x1080 đủ người, sinh vật, đồ cầm tay và môi trường theo style guide mới. Cảnh này duyệt xong thì thành ảnh mốc cho mọi asset sau.

## Đọc trước
- `projects/the-novent/style-guide.md`, cả file
- `../projects/game-moi/gdd/he-thong/ho-so-nhan-vat.md` mục 2a (số đo màu) và 2b.1 (dáng, mũ, bình Oxy từng người). Đã sửa theo các chốt 2026-12-23
- Board `REF THENOVENT.pur`: ảnh 13 (cảnh), ảnh 12 (Niamh). Hỏi Lead hoặc artist để lấy file
- `../projects/game-moi/gdd/he-thong/do-sau-thi-giac.md` mục 3 (lớp L0 đến L4)
- `C/07-driftlife-boss/luat-style-sinh-vat.md` bảng 3 (màu Driftmoth)

## Trong cảnh

| Món | Yêu cầu |
|---|---|
| Nguyễn Việt | Cao 108 px, đang bay, thấy mặt qua mũ. Mũ tròn có ăng-ten chữ L, bình Oxy vuông ngang rộng. EVA trắng lạnh, cam `#F26B1D` từ 30% diện tích, **mảng ngang**, ○ trên ngực và ba lô. Cầm Plasma Tether |
| Niamh Doyle | Cao 106 px (0,98 u), bay cạnh Việt, tóc gọn trong mũ. Mũ đáy phẳng kính vát góc, bình Oxy nghiêng trên vai. EVA trắng lạnh, hồng tím `#D6309B` từ 30% diện tích, **mảng chéo**, ◇ trên ngực và ba lô |
| Driftmoth | Hình đã duyệt ở K09, vẽ lại theo style guide |
| Môi trường L1 | 1 mảnh xác, 1 khối băng, 1 thiên thạch |
| Lớp sâu | L0, L2, L3, L4 và nền trời theo trần sáng |

Kèm 1 chân dung Niamh nửa người, tỉ lệ kéo dài, để kiểm hai bộ tỉ lệ vẫn nhận ra cùng một người.

## Đầu ra, ghi vào `C/02-style-frame/art-15/`
1. 3 phác đen trắng của cảnh, khác bố cục. Lên màu nháp luôn bản mình đề xuất để kịp trình, ghi rõ là nháp. Artist chọn phác khác thì lên màu lại.
2. Cảnh màu 1920x1080, bản thu về 1280x720, bản xám, và bản màu slot 3% để so.
3. Chân dung Niamh.
4. `ghi-chu.md`: % diện tích màu slot, tương phản nhân vật với nền, chỗ khác style guide.

## Tiêu chí xong
- Ở 1280x720 chỉ ra được ngay đâu là Việt, đâu là người thứ hai, đâu là Driftmoth.
- Chuyển ảnh sang xám, ở 1280x720: nhân vật vẫn tách khỏi nền, và vẫn chỉ đúng ai là Việt, ai là Niamh. Màu không giúp được: cặp này chỉ đạt 10,1 ở ảnh xám và 10,4 khi mù màu tritan, ngưỡng 10.
- **Che ký hiệu ○ ◇ đi vẫn phân biệt được.** Ở 720p nhân vật cao 72 px, ký hiệu trên ngực chỉ còn vài px, nên mũ, bình Oxy và hướng mảng màu phải gánh chính.
- Không vật nào ở L0, L2 đến L4 sáng hơn L1.
- `art-critic` chấm: không tiêu chí nào dưới 3, trung bình từ 4. Nguyễn Anh Thơ và Lead duyệt.

## Trình Lead cùng một lượt với cảnh

| # | Câu | Đề xuất | Cho Lead xem gì |
|---|---|---|---|
| 1 | Mảng màu slot chiếm bao nhiêu bộ EVA | Từ 30%. GDM cũng nghiêng về mức này. Niamh trong board chỉ khoảng 3% | Hai bản cùng cảnh: 3% và 30% |
| 2 | Dáng Niamh hông rộng (1,1) hay cao, mảnh như Lead muốn 2026-11-26 | Sprite giữ mảnh, chân dung theo tranh mới | Sprite và chân dung đặt cạnh nhau |
| 3 | Đồ sạch: đúng ý Lead không, có áp cho NPC không | Người chơi sạch. NPC giữ dấu nghề: Tikko vá, Ingrid vết dầu | Cảnh ART-15, NPC trả lời bằng lời |

Bản 3% ở câu 1 chỉ cần đổi mảng màu trên hai nhân vật, không vẽ lại cảnh.

## Giới hạn
Tối đa 4 lần sinh ảnh. Không đưa ref của họa sĩ khác vào máy sinh ảnh. Không dùng logo NASA, cờ, phù hiệu thật. Không commit, không push.
