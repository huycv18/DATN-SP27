# Đợt 45: đưa giọng Ngọc Huyền vào game (GD-128, 2026-12-26)

Lead chọn một giọng Ngọc Huyền cho mọi vai, tên trạm đọc "Em Bơ". 38 file gốc nằm ở `am-thanh/goc/giong/VO_*.wav` (48 kHz, đã cân tiếng, câu cần lọc bộ đàm đã lọc sẵn). Thư mục này không vào git, chép lại từ `ban-chay/chi-de-thu/ngoc-huyen` hoặc chạy `tools/am-thanh/doc_vieneu.py`. Giọng của VieNeu-TTS, Apache-2.0, được dùng thương mại.

1. Nén 38 câu cùng cách với bộ SFX, để thành bộ riêng, dưới 1,5 MB. Chỉ nạp sau khi đã vào trạm, không làm chậm lúc mở trang.
2. 18 câu trong cảnh (`src/data/thoai.mjs`): phát khi câu hiện, bấm qua câu thì dừng tiếng ngay. Dùng nhóm `giong` có sẵn của bộ phát, tiếng khác tự hạ 6 dB.
3. 20 câu ngắn (`ban-giao/long-tieng/kich-ban-thu.md` mục 4): phát ngẫu nhiên trong nhóm cùng tình huống. Cùng nhóm cách nhau ít nhất 20 giây, hai giọng không chồng nhau, câu trong cảnh được ưu tiên, cảnh báo Oxy sắp cạn cắt được câu khác. Không phát câu đang có chữ khác trên màn cùng ý.
4. Cài đặt có thanh "Giọng nói" 0 tới 100, tắt được.

Xong khi: phép kiểm cho mỗi mã trong `thoai.mjs` đều có tiếng, luật không chồng giọng, và bấm qua thì im. Không làm khung nào quá 4 ms lúc giải nén.
