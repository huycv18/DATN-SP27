# Ghép trang phục lên dáng pose ảnh 1, lần 1

Ngày 2026-12-01. Công cụ: Canva generate-image, hai ảnh tham chiếu.

| Mục | Giá trị |
|---|---|
| Ảnh tham chiếu 1 (dáng pose, nhân vật) | ref-1-pose.png, media MAHcc7dtXRQ |
| Ảnh tham chiếu 2 (trang phục) | ref-2-trang-phuc.png, media MAHcc8lhBVY |
| Prompt gửi đi | tạo trang phục này vào ảnh trên và giữ nguyên dáng pose của ảnh trên |
| Tỉ lệ | PORTRAIT_1_2 |
| Kết quả | media MAHcc9weRCQ (chỉ có ảnh thu nhỏ, chưa có bản gốc trong repo) |

## Đánh giá

- Trang phục: đạt. Áo trắng xanh cổ đứng, dây đai chéo, thắt lưng, găng xanh đậm một tay, ủng cao đều có.
- Dáng pose: không đạt. Ảnh ra nhân vật quay lưng, hai tay buông xuống. Ảnh 1 là nhân vật quay 3/4 sang phải, tay trái dang ra.
- Tóc navy và bảng màu xanh trắng giữ được.

## Việc tiếp theo

- Chạy lại bằng pipeline GPT của repo (kiểu gpt-ref2), prompt ghi rõ góc thân và tay như trong thư mục trang-phuc-cam/gpt-ref2. Pipeline này chạy trên máy công ty qua Codex, máy này không có Codex CLI.
