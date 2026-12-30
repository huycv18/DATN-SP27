# Chế độ tiết kiệm token

Lead bật ngày 2026-12-30: "Đưa cả tổ chức chuyển sang chế độ tiết kiệm token". Áp cho mọi phiên tới khi Lead tắt.

1. **Chỉ làm việc đã giao.** Thấy lỗi khác thì ghi một dòng vào `production/BACKLOG.md`, không tự mở việc.
2. **Chỉ nhắn khi xong, kẹt hoặc cần quyết.** Tối đa 5 dòng. Không báo tiến độ, không xác nhận đã nhận tin.
3. **Tối đa 3 Dev chạy cùng lúc.** Gộp việc nhỏ cùng file vào một lượt.
4. **Đọc ít.** Tìm bằng grep rồi đọc đúng đoạn. Không đọc lại file vừa sửa, không in cả file hay log dài.
5. **Ảnh:** một ảnh ghép cho mỗi việc. Chụp ở 750x260 trước, cỡ khác chỉ khi bố cục đổi ở cỡ đó.
6. **Test:** mỗi commit chạy file test liên quan. Trọn bộ chạy một lần trên đúng cây cắt bản, không được bỏ. Không bỏ bước đối chiếu gói và quét lộ thông tin.
7. **Không gọi subagent, không xin ý kiến thứ hai.** gd-qa chỉ soát khi đổi luật hoặc trước khi đăng ra ngoài.
8. **Model:** mặc định Sonnet, mức medium. Opus chỉ GDM, Tech Lead, Art Lead, cũng ở medium. Lỗi khó quá hai lần thử thì báo để nâng tạm.
9. **Ít bản hơn, mỗi bản nhiều việc hơn.** Không cắt bản chỉ để có một sửa nhỏ, trừ lỗi làm kẹt người chơi.
10. **Xong một bản thì xóa ngữ cảnh phiên**, việc còn dở ghi vào file trước.
