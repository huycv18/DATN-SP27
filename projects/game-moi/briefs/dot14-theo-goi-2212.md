# Đợt 14: đưa GDD về đúng gói bàn giao 22/12

Slug: `game-moi`. GDM điều phối. Ngày 2026-12-23.

## Mục tiêu
Lead gửi gói bàn giao 22/12 và chốt: "Dùng theo tài liệu ko theo repo". Mỗi vai viết lại file GDD của mình để nó mô tả đúng thiết kế hiện hành, là nguồn duy nhất cho Game Design, Dev và Art.

## Đọc trước, theo thứ tự ưu tiên
1. `projects/game-moi/gdd/00-khung-game.md`: khung mới, luật K và C, bảng đổi ID (8b), từ đã bỏ (cuối mục 10), MVP (12). Không trái file này.
2. `projects/game-moi/config/DecisionRegister.csv`: lọc các mã liên quan tới hệ thống của mình. Đây là nguồn cao nhất.
3. `projects/game-moi/nguon/goi-2212/`: `The-Novent-Current-Design.md`, `Chapter-1-Detailed-Design.md`, `Conflict-Resolution-and-ChangeLog.md`, `06-Expedition-Detailed-Design.md` (map và combat), `05-Trade-Hour-Core-Design.txt` (giờ giao thương).
4. `projects/game-moi/config/`: `ReferenceValues.csv`, `Chapter-1-Balance-Overlay.csv`, `TBD-Register.csv`, và mục của mình trong `Master-Config-Specification.md` (grep tiêu đề `## `, `#### <Tên bảng>`).
5. File GDD hiện tại của mình.

## Cách viết lại
- Giữ khuôn mục: Tóm tắt, Hiện hành, 1 Mục đích, 2 Luật, 3 Tham số, 4 Trường hợp biên, 5 Ràng buộc, 6 Yêu cầu cho engineer, 7 Art, UI, audio, 7b Cảm giác, 8 Đo và nghiệm thu, 9 Lệch tham chiếu, 10 Câu hỏi mở, Lịch sử thay đổi. Mục Co-op riêng nếu có.
- Bỏ hẳn các mục "Điểm tự quyết", "Phản biện khung" và mọi đoạn kể lại đợt làm việc cũ. Lịch sử thay đổi giữ bảng cũ ở cuối, thêm một dòng cho đợt này.
- Mỗi luật nói đủ: khi nào kích hoạt, diễn ra thế nào, kết thúc khi nào, trường hợp đặc biệt. Luật quan trọng có một ví dụ ngắn bằng lời người chơi. Luồng nhiều bước thì vẽ mermaid. Chỗ nối hệ thống khác thì link tới file và mục đó.
- Mỗi luật và mỗi số ghi nhãn: LOCKED, PROTOTYPE, REFERENCE, PROPOSED, TBD, kèm mã nguồn (D-..., I-..., TBD-...). Nhãn theo sổ quyết định và ReferenceValues, không tự nâng.
- Số: chỉ lấy từ gói, từ config, hoặc giữ số cũ của GDD khi luật của nó không đổi (ghi REFERENCE). Không bịa số mới. Thiếu số thì ghi TBD và mã TBD.
- Kết quả sim cũ hết hiệu lực. Xóa khỏi thân bài, không trích làm bằng chứng.
- Giữ nội dung cũ khi gói không nói tới và không trái luật mới, nhất là nội dung chương 2 đến 5. Ghi Sau MVP và REFERENCE, bỏ phần dính luật đã gỡ. Không cắt chiều sâu vì lý do MVP.
- Không chép lại luật của hệ thống khác. Một luật chỉ nằm ở một file, file khác link tới.
- Mã đã gỡ ở khung 8b chỉ còn trong Lịch sử thay đổi. Từ đã bỏ ở khung mục 10 cũng vậy.
- Gặp mâu thuẫn không giải được từ các nguồn trên: không tự chọn, ghi vào mục 10 kèm phương án và báo trong báo cáo.

## Văn phong
Tiếng Việt có dấu, câu trực tiếp, chủ động, người làm game đọc một lần là hiểu. Thuật ngữ kỹ thuật giữ tiếng Anh. Không emoji, không gạch dài, chỉ dùng "-", không dấu chấm phẩy. Số để trong bảng.

## Tab Sheet (file TSV)
- Vai giữ tab nào thì sửa luôn `gdd/sheet/<Tab>.tsv` cho khớp GDD mới. Giữ nguyên hàng header, số cột, cách ghi xuống dòng `\n` trong ô, cột STT là số thứ tự.
- Tab là bản cho người đọc ngoài phòng: không ghi mã nội bộ (D-, K, TOL-...) và không gạch dài. Cột Phiên bản giữ cách ghi cũ. Hàng thuộc luật đã gỡ thì xóa hoặc thay.
- Không đụng Google Sheet thật.

## Kỹ thuật trên máy này
- Không có node và python trong PATH. Chạy script: `ELECTRON_RUN_AS_NODE=1 "$HOME/AppData/Local/Programs/Microsoft VS Code/Code.exe" <file.mjs>`.
- Có hai thư mục "Tài liệu" khác mã Unicode. Chỉ đọc và ghi file repo bằng Bash với đường dẫn tương đối, sau `cd "$(git rev-parse --show-toplevel)"`. Không dùng Write hay Edit với đường dẫn tuyệt đối gõ tay. Ghi file dài thành nhiều khối heredoc nối tiếp (`cat > f <<'E'`, rồi `cat >> f <<'E'`).
- Chỉ sửa file của mình. Không commit, không push, không đổi nhánh.
- Script nháp để ở thư mục scratchpad, không để trong repo.

## Tự kiểm trước khi báo xong
1. `validate-gdd.mjs` không còn lỗi thuộc file của mình (lỗi do file khác chưa xong thì ghi lại).
2. grep file mình: không còn từ và mã đã bỏ ngoài Lịch sử thay đổi, không còn `—`, `;`.
3. Mọi mã D- trích dẫn có thật trong sổ quyết định và đúng nghĩa.

## Báo cáo cho GDM (tối đa 25 dòng)
File đã sửa. Thay đổi lớn, mỗi dòng: cũ, mới, mã nguồn. Mâu thuẫn tìm thấy và cách xử lý. Điểm cần Lead quyết. Việc vai khác phải sửa theo.
