# Lỗi đã gặp: nền tảng, ghép bản, cách làm (Tech Lead)

| Hiện tượng | Nguyên nhân | Cách tránh ở Unity | Nguồn |
|---|---|---|---|
| Tiếng rít kéo dài suốt chuyến, 15% số chuyến bị | Hai đàn Driftlife trùng mã. Hệ thống âm thanh so máu khung trước với khung này theo mã, nên tưởng con vật mất máu liên tục | Mã thực thể do một chỗ cấp và kiểm trùng lúc sinh. Âm thanh nghe sự kiện, không so trạng thái từng khung | `1a8bfa27`, `29f63c92` |
| Bộ kiểm đạt hết mà game vẫn lỗi | Phép kiểm chơi trên dữ liệu rút gọn, thiếu một bảng mà game thật có nạp | Có ít nhất một phép kiểm chơi trọn chương trên đúng dữ liệu của bản build | `9b45e9ef` |
| Ingrid và Linh tàng hình trong bản đóng gói, dù mọi phép kiểm đạt | Bước đóng gói dựng lại bảng hình và làm rơi hai dòng thêm tay | Danh sách tài nguyên sinh ra từ một nguồn, không sửa tay. Chụp ảnh từ đúng bản build trước khi giao | `dcf07ee7` |
| Vật cản ban đêm thành tấm xanh phẳng ở hai khu, khu còn lại trông ổn | Chỉ xem một khu rồi giao | Thay đổi về hình phải xem đủ mọi khu, cả ngày và đêm | `3f8bb822`, `6fa82b47` |
| Số đo bộ nhớ đẹp hơn thật (286 MB thay vì 465) | Game tự hạ chất lượng khi máy bận, đúng lúc đang đo | Khóa mức chất lượng khi đo. Ghi mức đó cạnh con số | `c60297a5` |
| Màn chờ đứng ở 73% | Cảnh ẩn sau màn chờ chiếm hết chỗ giải nén, trong khi màn chờ đợi hình của chính nó | Việc nạp có thứ tự ưu tiên. Cảnh chưa hiện thì chưa nạp | `c79aa5a0` |
| Bấm vào chơi nhanh thì thấy hình khối thay cho người | Thư viện và hình nạp sau, chưa có gì thay thế | Tài nguyên của cảnh kế phải sẵn trước khi mở cảnh | `4129aa2e` |
| Màn hình tần số cao chạy nửa nhịp dù máy còn dư sức | Bộ tự chỉnh hạ mức chỉ vì một cú khựng lúc nạp cảnh | Tự chỉnh chất lượng phải bỏ qua lúc nạp, và chờ vài lần xét liền nhau | `core/nhip-khung.mjs` |
| Vật đi giật trên màn 144 Hz | Luật 50 bước mỗi giây, vẽ không nội suy | Nội suy mọi vật di chuyển, không chỉ người chơi | `core/noi-suy.mjs` |
| Nhạc vào làm khựng 200 ms và tốn 60 MB | Tiếng vang dựng bằng mẫu dài ngay lúc đang chơi | Dựng trước lúc chuyển cảnh, hoặc dùng hiệu ứng sẵn của Audio Mixer | `2985bc55` |
