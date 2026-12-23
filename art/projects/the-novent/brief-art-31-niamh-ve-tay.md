# Brief ART-31 - Niamh vẽ bằng VectorCraft, dáng giữa A và B (slug: the-novent)

Người giao: Art Leader, 2026-12-23. Người làm: phiên `art-niamh`. Việt chờ Niamh được duyệt.

## Lead và Artist đã nói
- Lead: "Giao Art vẽ bằng PhotoCraft hoặc VectorCraft trước chứ ko gen thẳng rồi giao lại cho Tech Lead gắn vào game". Không tạo ảnh bằng GPT.
- Lead về hai bản nét A, B: "cái thì tròn quá cái thì nhọn quá".
- Lead trước đó: giữ tỉ lệ cơ thể, dáng, khuôn mặt của Thơ, thay trang phục.
- Artist: Flat Color và Line Art làm nền, ít tông, ranh giới rõ, đường góc cạnh có chủ đích, không render 3D.

## Đọc trước
- Luật vẽ và bảng màu: `brief-art-28-vong-2.md`, mục "Luật vẽ". Bỏ mục "Cách làm" và phần hai bản tỉ lệ.
- Công cụ: `tools/ve-bang-artcraft.md`.
- Tranh gốc: `C/05-nhan-vat/tranh-tho-2026-12-23/niamh.png`, PSD `C:/Users/AHy/Downloads/charac1-P3.psd` (chỉ đọc), các lớp bạn đã tách ở ART-25.
- Phác tham khảo: `C/05-nhan-vat/art-28/vong-2/cac-luot/net-a-luot2.png` (tròn), `net-b-luot2.png` (nhọn). Form trang phục: `C/05-nhan-vat/art-28/niamh.png`.

## Dáng ở giữa
Khung, tỉ lệ, tư thế theo tranh gốc của Thơ. Mỗi khối có một bên cong và một bên thẳng, chỗ đổi hướng thì gãy góc.

| Chỗ | Làm |
|---|---|
| Vai bên phải ảnh | Góc nhọn hất lên cao như tranh gốc, không vọt cao như B |
| Khuỷu, cổ găng, gối, miệng ủng, cổ chân | Gãy góc rõ |
| Hông, đùi | Cong lớn, liền, gãy một lần ở chỗ rộng nhất và một lần khi chụm về gối |
| Tóc | Cong dài như A, đầu lọn nhọn, vài chỗ gãy ở khúc ngoặt |
| Ngón tay | Mảnh thon nhọn, bớt sắc như dao so với B |
| Mũi ủng | Nhọn vừa như tranh gốc, không thành kim như B |

## Cách vẽ
1. Vẽ mới trong VectorCraft từ tranh gốc đặt mờ bên dưới. Phác A, B chỉ để nhìn, không dò tự động, không đưa ảnh GPT vào hình giao.
2. **Mặt:** bám lớp nét của Thơ trong PSD. Mống đen đặc trong lòng trắng, nhìn lệch, gạch mi, nốt ruồi, môi nhỏ.
3. **Nét:** xanh đen, đậm nhạt trong cùng một nét bằng width profile, vài chỗ đứt, gạch bóng ngắn ở nếp gấp, dưới tóc, dưới cổ áo. Viền ngoài dày hơn nét trong.
4. **Màu:** mỗi bộ phận một màu nền, một màu bóng cắt bằng pathfinder. Highlight vàng nhạt chỉ ở vài khối lớn, cùng một hướng sáng. Không gradient ở bất cứ lớp nào, da mặt dùng tối đa 3 mảng phẳng.
5. Lớp có tên theo bộ phận, mỗi bộ phận có nét, bóng, màu riêng: đầu, tóc trước, tóc sau, thân, áo khoác, tay trái, tay phải, chân trái, chân phải, đai túi, ba lô. Dùng lại được khi vẽ góc khác.

## Hai mốc báo
1. **Nét xong:** `net.png`, và `so-sanh-net.png` đặt cạnh tranh gốc. Nhắn Art Leader ngay rồi tô tiếp, không chờ.
2. **Màu xong:** `niamh.png` nền trong, `niamh-nen.png` trên một mảng màu phẳng, `so-sanh.png`, `can-canh.png` (mặt, găng, đùi, tóc phóng 200%), `thu-nho.png` (108 px và 72 px), nguồn `.vectorcraft`, `.psd`, `ghi-chu.md`.
Tất cả ở `C/05-nhan-vat/art-31/`.

## Tự kiểm
- Bóng đen toàn thân đặt lên tranh gốc: lệch chủ yếu ở trang phục, không ở người.
- Đếm màu trong từng bộ phận đúng bảng. File không có đối tượng gradient hay blur.
- Che trang phục, hỏi: có thấy tròn đều hay nhọn đều không. Nếu có, chưa đạt.

Không commit, không push, không xóa file, không gửi tranh ra dịch vụ ngoài.
