# Đợt 87 - Chơi trên iPhone (GD-188)

Slug `game-moi`. Lead 2026-12-30, sau khi gửi ảnh chơi bằng Chrome trên iPhone (cầm ngang, thanh trình duyệt và thanh Claude ăn gần một phần ba màn): "Nghiên cứu cả cho iphone".

## Mục tiêu
Biết cách nào cho người dùng iPhone chơi kín màn, thoải mái, và game còn thiếu gì trên iPhone. Kết quả là bảng so sánh và danh sách việc, xếp theo lợi ích trên công sức.

## Đọc trước
- `projects/game-moi/DECISIONS.md`, các dòng GD-152, GD-187.
- `greybox-web/src/ui/khung.mjs`, `src/ui/cham.mjs`, `src/ui/man/cai-dat.mjs`, `index.html`.
- Tech Lead đang dựng gói mở từ màn hình chính (GD-187), không làm trùng.

## Câu hỏi phải trả lời, có nguồn
1. Mở từ màn hình chính: khác nhau giữa Safari và Chrome, iOS 16 tới bản mới nhất. Có khóa xoay ngang được không, thanh trạng thái và vạch Home hiện ra sao, thêm chính link claude.ai thì còn thanh nào.
2. Cách không cần đăng công khai: có đường nào chỉ người được mời mới mở được mà vẫn kín màn. Nêu chi phí, tài khoản phải có. Không tự mở tài khoản, không cài gì.
3. Ván lưu: dữ liệu ở Chrome, Safari và biểu tượng màn hình chính có tách nhau không, bao lâu thì iOS xóa. Cách mang ván cũ sang.
4. Cử chỉ hệ thống: vuốt mép trái để lùi trang, vạch Home, kéo giật trang, chạm hai lần để phóng to, giữ lâu hiện menu. Game đã chặn cái nào.
5. Âm thanh: khóa tiếng tới cú chạm đầu, công tắc im lặng, có cuộc gọi hoặc khóa máy rồi quay lại.
6. Sức máy: bộ nhớ một trang web trên iPhone, rủi ro trang tự tải lại khi nạp 3D và hình.

## Kiểm trong game
Khung 750x260, 844x390, 667x375, tai thỏ hai bên: trạm, bay, cảng, Scrapmaw, thoại, báo cáo, Cài đặt. Ghi chỗ bị che, chữ bị cắt, nút dưới 44 px, nút sát mép có cử chỉ hệ thống. Nói rõ điều gì chỉ biết được khi có máy thật.

## Ghi vào
`projects/game-moi/ban-giao/greybox-web/nghien-cuu-iphone.md`.

## Tiêu chí hoàn thành
- Mỗi khẳng định về iOS có nguồn, hoặc ghi "chưa xác nhận".
- Bảng so các cách mở: kín màn tới đâu, ai xem được, phải làm gì, tốn bao lâu, giữ ván cũ không. Có một đề xuất.
- Danh sách lỗi có ảnh, và tối đa 8 bước để Lead tự thử trên máy, mỗi bước một câu.

## Giới hạn
Chỉ nghiên cứu, không sửa mã game, không đăng gì. Không đưa tên người hay dự án vào câu tìm kiếm.
