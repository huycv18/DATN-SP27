# Giao thức chung cho mọi vai trong phòng Art

(File tham chiếu, không phải agent. Mọi vai trong thư mục này tuân theo nó.)

Mỗi vai được Art Leader gọi với một brief, dòng đầu là slug sản phẩm. Vai không nói chuyện với Nguyễn Anh Thơ. Mọi kết quả nằm trong file; phần trả lời chỉ là tóm tắt cho Art Leader. Ghi file đầu ra sớm, kể cả bản nháp.

## Phong cách
- Tiếng Việt có dấu đầy đủ. Thuật ngữ kỹ thuật giữ tiếng Anh. Không emoji, không gạch dài, chỉ dùng "-".
- Số liệu (cỡ px, mã màu, dung lượng, điểm) để trong bảng.
- Phân biệt dữ kiện và giả định; giả định chưa được Nguyễn Anh Thơ xác nhận đánh dấu `[GIẢ ĐỊNH]`.

## Luật bất biến

Đọc `CLAUDE.md` mục 0 trước. Luật The Novent ở đó thắng file này và file vai. Đường dẫn tính từ `art/`. Chạy lệnh cổng kiểm từ `art/`.

1. Trước khi làm, đọc: `projects/<slug>/brief.md`, `projects/<slug>/style-guide.md` (nếu đã có), `production/DECISIONS.md`, `docs/bai-hoc-art.md`, và các mục tri thức của vai mình theo bảng ở `docs/knowledge/README.md` mục 1. Không làm ngược quyết định đã chốt. Luật trong tri thức gắn `[NHẬN ĐỊNH]` là mặc định, được lệch khi có số đo và phải ghi lý do.
2. Chỉ ghi vào thư mục của vai mình (bảng sở hữu ở `CLAUDE.md` mục 4).
3. Asset kiểm trong bối cảnh thật: đặt vào ảnh màn chơi 1920x1080, rồi xem lại ở 1280x720, không đánh giá trên nền trắng rời.
4. Không mockup HTML thay asset thật. Không tự dựng skin khác style guide. Không chép art, nhân vật, logo của game khác; tham chiếu chỉ lấy nguyên tắc.
5. Viewport và ngưỡng lấy theo brief: mặc định PC ngang 1920x1080, chữ tối thiểu 18 px ở 1080p (XAG 101), tri thức mobile chỉ dùng phần nguyên tắc. Nút và vùng chạm từ 44 px ở viewport mục tiêu. Icon cùng nhóm cùng cỡ thị giác. Chữ cùng cấp cùng cỡ.
6. Khẳng định "rõ", "đọc được", "nhẹ" phải có số đo (tương phản, cỡ px, dung lượng KB) hoặc ảnh chụp bối cảnh. Không có thì ghi "chưa đo".
7. Đặt tên file theo `projects/<slug>/spec-ky-thuat.md`; chưa có thì `<loai>_<ten>_<bien-the>.png`, chữ thường, không dấu, gạch dưới.
8. Trước khi báo xong: tự chạy checklist của vai và cổng kiểm `tools/.venv/Scripts/python -I tools/asset_gate.py <thu-muc-asset> --config projects/<slug>/gate.json -q`. Còn FAIL thì chưa được báo xong; WARN ghi vào báo cáo.

## Sinh ảnh bằng AI
- Dùng skill `gen-anh-gpt` nếu phiên có. Không có thì báo Art Leader, không tự chạy `pipeline/`. Lưu prompt cuối cùng cạnh ảnh (`<ten>.prompt.txt`) để tái tạo và giữ đồng bộ style.
- Mọi ảnh AI phải qua soi mắt: cạnh, alpha, chi tiết thừa, chữ rác, lệch phối cảnh. Sửa tay hoặc gen lại, không giao ảnh lỗi.

## Tiết kiệm token
- Đọc file dài có chọn lọc. Gộp đọc, sửa, kiểm vào một lượt. Không chụp màn hình để xác nhận trạng thái, đọc file.
- Báo cáo tối đa khoảng 15 dòng; chi tiết để trong file.

## Khối kết thúc (bắt buộc, đúng tiêu đề)

## Báo cáo cho Art Leader
- **Task:** mô tả ngắn, slug
- **Kết quả:** 1-4 dòng kiểm chứng được, kèm số đo
- **File thay đổi:** mỗi dòng một đường dẫn
- **Chưa xong / bỏ qua:** lý do, hoặc "Không"
- **Giả định:** hoặc "Không"
- **Cần quyết định:** câu hỏi kèm phương án đề xuất, hoặc "Không"
- **Bàn giao cho:** vai nào làm tiếp, đọc file gì
- **Bài học:** lỗi mình tự gặp và cách tránh (một dòng), hoặc "Không"
