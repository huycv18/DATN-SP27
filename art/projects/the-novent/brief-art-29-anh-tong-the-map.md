# Brief ART-29 - Ảnh tổng thể các map theo hướng style mới, tạo bằng GPT (slug: the-novent)

Người giao: Art Leader, 2026-12-23. Người làm: phiên `art-bai-vo`. Lời Lead: "Đồng thời gen ảnh các map cho tôi dạnh ảnh để nhìn tổng thể."

## Đọc trước
- `huong-style-moi.md`.
- Bố cục: `projects/game-moi/gdd/he-thong/map.md` mục 2.1, 2.3, 6.4, 6.5. Trạm và cảng: `tram-va-cang.md` (bố cục cụm module quanh trung tâm, 8 chức năng chương 1, cảng là khu riêng).
- Skill `gpt-bridge:gpt-bridge`, chế độ `tai-cho`. Máy không có Python: bỏ bước cần Python, tự mở ảnh xem.

## Bảy ảnh ngang, góc nhìn chéo từ trên như trong game

| # | File | Phải thấy |
|---|---|---|
| 1 | `01-toan-canh.png` | Trạm người chơi ở mép trái, hành lang đèn dẫn chạy dọc trước trạm, bãi vỡ dày dần sang phải, trạm hỏng lớn ở phía trên bên phải giữa, tường mảnh vỡ ở mép phải |
| 2 | `02-khu-gan.png` | Thưa, dễ thở, còn thấy trạm và hai hàng đèn dẫn, mảnh vụn, thùng hàng |
| 3 | `03-khu-giua.png` | Đông, thân tàu gãy, nhiều lối luồn, cáp phóng điện, băng, cửa vào trạm hỏng |
| 4 | `04-khu-xa.png` | Dày, tối, xác lớn, đồ giá trị phát sáng cạnh chỗ nguy hiểm, tường mảnh vỡ |
| 5 | `05-tram-cinder.png` | Mặt cắt nhìn từ trên, không có trần: cửa khí hỏng, hành lang trục, hai khoang ngủ đông có vách sập ở giữa, khoang máy có lõi và ba neo, khoang lái ở đầu phải |
| 6 | `06-tram-ember.png` | Mặt cắt nhìn từ trên: các khoang quanh trung tâm, chỗ đã sửa sáng ấm, chỗ hỏng còn tối |
| 7 | `07-khu-cang.png` | Quầy và khu giao thương, bến có tàu khách ngoài hành tinh neo, đèn nhiều màu |

## Cách làm
1. Ảnh bố cục: chụp bản web `http://127.0.0.1:8797/greybox-web/?xem=map` cho ảnh 1 đến 4, và vẽ khối đơn giản theo sơ đồ GDD cho ảnh 5 đến 7. Cắt bỏ chữ, tên, giao diện trước khi gửi.
2. Làm ảnh 3 trước để định cách vẽ. Tự kiểm thấy đúng hướng thì dùng làm ref cho các ảnh còn lại, chạy tối đa 3 job song song.
3. Prompt tiếng Anh, mô tả phong cách bằng chữ. Không ghi tên game, tên trạm, tên người. Không gửi tranh của Thơ hay ba ảnh mẫu. Đường dẫn ảnh gửi đi không chứa tên tài khoản máy, ví dụ `C:/Users/Public/gen-art-map/`.
4. Có một người mặc đồ vũ trụ thật nhỏ trong ảnh 2 đến 7 để thấy tỉ lệ.

## Kiểm
Không gian bay lơ lửng: không mặt đất, đường xá, bầu trời xanh. Thấy lối đi và khoảng trống để bay. Bảy ảnh cùng một thế giới. Không chữ, logo. Mỗi ảnh tối đa 2 vòng.

## Đầu ra
`C/06-moi-truong/art-29/`, kèm `cac-vong/` có prompt, `tong-hop.png` ghép bảy ảnh, `ghi-chu.md` ghi "Ảnh AI (GPT), để xem hướng, chưa phải asset". Có ảnh nào đạt báo ngay ảnh đó.

## Giới hạn
Không commit, không push. Không đụng `projects/game-moi/`. GPT từ chối hoặc hết hạn mức thì dừng, báo đúng dòng lỗi.

## Góp ý của Lead sau bảy ảnh đầu (2026-12-23)
"Giảm đổ nát và giảm mức độ chi tiết, độ nổi bật của các vật thể cấu trúc trong game." Luật ở mục "Vật thể cấu trúc trong game" của `huong-style-moi.md`, thay chỉ dẫn "đậm hơn" trước đó. Giữ nguyên bố cục. Số vòng tính lại từ đầu, tối đa 2 vòng mỗi ảnh.
Kiểm: thu ảnh về 480 px ngang, chuyển xám, vật nhìn thấy đầu tiên phải là người, đồ nhặt hoặc cửa, không phải xác tàu.
