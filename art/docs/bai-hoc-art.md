# Bài học phòng Art

Mỗi lần Nguyễn Anh Thơ trả lại art hoặc art-critic ghi "tái phạm": thêm một dòng. Mọi vai đọc file này trước khi làm.

| Ngày | Lỗi | Nguyên nhân gốc | Cách tránh |
|---|---|---|---|
| trước 2026-11 | Icon to bất thường, chữ to nhỏ không đều | Không đặt cạnh nhau trong bối cảnh | Bảng cỡ px và ảnh bối cảnh 380 px cho mọi đợt |
| trước 2026-11 | Mockup HTML thay asset thật | Muốn nhanh có hình | Chỉ giao asset thật đúng cỡ |
| trước 2026-11 | Skin theo art tự dựng | Không bám style guide đã duyệt | Đọc style guide trước khi vẽ; đổi hướng phải hỏi |
| trước 2026-11 | Nút dưới 44 px, bàn lệch khỏi giữa | Không đo ở viewport mục tiêu | Đo ở 380 px, ghi số |
| trước 2026-11 | Layout đặc hoặc quá đơn giản, cột công cụ bị "Photoshop hóa" | Thêm trang trí thay vì phân cấp | Một hành động chính mỗi màn, UI sạch kiểu iPhone |
| 2026-10-20 | Vật thể đặc biệt chỉ đổi mặt quân, bàn vẫn rối | Vẫn trông như quân | Vật thể khác vai trò phải khác hình bóng hẳn |
| 2026-11-06 | Giao thức chỉ viết cho mobile 380 px, sản phẩm PC phải tự đổi ngưỡng | Không có luật viewport theo brief | Luật 5 của giao thức: viewport và ngưỡng lấy theo brief |
| 2026-11-09 | Bàn lệch giữa, booster nổi hơn gameplay, ống lem nhem | Để GPT tự đặt bố cục; icon 3D nhiều màu cỡ to; sửa ảnh GPT nhiều vòng làm bẩn chất liệu | Căn giữa bằng PIL theo khung đo; booster cỡ khoảng 16% chiều ngang như game tham chiếu; sau 3-4 vòng sửa thì có một vòng riêng làm sạch chất liệu, hoặc chỉ ghép vùng đổi vào ảnh gốc |
| 2026-11-09 | Tự đổi booster Ring 3D sang nút trắng icon nâu khi đổi style nền và ống | Suy diễn từ ảnh ref không có booster, coi là được phép đổi cả phần đã chốt | Chỉ đổi đúng phần Nguyễn Anh Thơ nói; phần đã chốt giữ nguyên, muốn đổi thì hỏi trước |
| 2026-12-15 | Thầy chỉ xem tờ A4 tổng hợp (maiin.pdf) và chê "lặt nhặt, nhìn cũ, không hiện đại, không mới mẻ" | Tờ có khoảng 9 khối, khác cỡ, khác khung (hộp trắng, khung góc sci-fi, ảnh trần), không lưới, logo lặp 2 lần, không ảnh chính. Mỗi khối một style (logo cartoon dày, nhân vật vector phẳng, bối cảnh isometric tối, icon bóng). Nền gradient tím sang xanh trời và khung góc kiểu template | Tờ trình chỉ 1 ảnh chính chiếm khoảng nửa tờ, tối đa 4 nhóm, chung một lưới, một kiểu khung, một màu nền. Mọi ảnh trên tờ phải cùng style, không đúng style thì bỏ |

## 2026-12-22 - Gen mất cấu trúc khi đổi style và bố cục cùng lượt (lối đi v11 đến v14)
- Hiện tượng: mỗi bản vừa đổi style vừa sửa bố cục, GPT vẽ lại cả cảnh, tới v14 mất góc isometric và cấu trúc khối của người dùng.
- Nguyên nhân gốc: một lượt gen gộp nhiều trục thay đổi, mỗi lượt lấy bản AI trước làm gốc nên lệch dồn.
- Cách tránh: một lượt chỉ đổi một trục. Đổi style thì prompt "trace-over, cấm dời vật". Luôn quay về bản người dùng đã chọn làm gốc. Chồng nét với bản gốc để kiểm trước khi gửi.

## 2026-12-24 - Nhân vật phụ mang tỉ lệ người thường, quái chỉnh từ bản yếu hơn (đợt 1 chỉnh nhân vật)
- Hiện tượng: Ingrid, Linh đứng cạnh Việt, Niamh như từ game khác. Linh đọc ra y tá, bác sĩ. Quái bản mới kém bản đã duyệt trước đó.
- Nguyên nhân gốc: đề bài chỉ dẫn link style, không chép quy tắc tạo hình vào phần việc. Điều hành soi lỗi nhỏ (búa, số buồng) mà không so tỉ lệ. Bộ sáu trạng thái đổi dáng so với bản người dùng duyệt, điều hành lấy luôn làm gốc.
- Cách tránh: đề bài nhân vật nào cũng có bảng tỉ lệ đầu, eo, hông, cổ chân và tờ trình có số đo cạnh Việt, Niamh. Che tên, hỏi "người này làm nghề gì" trước khi trình. Trước khi chỉnh, đặt mọi bản cũ cạnh nhau và chọn bản người dùng đã duyệt làm gốc.
