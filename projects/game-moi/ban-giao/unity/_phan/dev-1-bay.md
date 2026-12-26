# Dev 1: lỗi đã gặp ở âm thanh và nhạc

| Hiện tượng | Nguyên nhân | Cách tránh ở Unity | Nguồn (mã commit hoặc brief) |
|---|---|---|---|
| Tiếng rít không dứt, khoảng 28 tiếng mỗi giây | Hai đàn Driftlife trùng mã, bộ phát so khung theo mã nên khung nào cũng thấy đổi trạng thái | Mã con vật duy nhất, tiếng gắn với sự kiện, bộ chặn quá 8 lần/giây và chồng tối đa 4 | `1a8bfa27`, `29f63c92`, `briefs/dot51-phoi-hop-125.md` |
| Lỗi trên lọt qua mọi phép kiểm | Test chạy trên map đóng băng không có hình dạng thật | Có phép kiểm chạy đúng dữ liệu game đang dùng | `briefs/dot51-phoi-hop-125.md` |
| Cú bấm đầu ở Home không có tiếng | Âm chỉ mở được sau lần bấm đầu, lúc đó gói tiếng còn đang giải nén | Nạp sẵn tiếng giao diện cùng màn Home, không chung gói lớn | `4c3553af`, `86edd571` |
| Người để thanh về 0 vẫn nghe vài tiếng lúc mở | Phát bù trước khi áp mức đã lưu | Áp mức trong Cài đặt trước khi phát tiếng đầu tiên | `index.mjs` `moRa` |
| Mở bài ngoài không gian thì khựng khoảng 0,2 s và tốn thêm 75 MB | Vang bằng đáp ứng xung dài 6 s | Đo bộ nhớ và thời gian khung trước khi dùng Convolution dài. Unity dùng WAV đã có vang sẵn | `2985bc55` |
| Bước ra cửa khí mà nhạc ngoài vào ngay, không có khoảng lặng | Giữa hai nơi có một đoạn không thuộc bài nào, mã quên bài trước đó | Nhớ bài có thật gần nhất, không nhớ "không bài" | `7c4333e1`, `test/nhac-nen.test.mjs` |
| Ngoài không gian nghe ầm, mất cảm giác vắng | Nền và tiếng thép chồng lên bộ đẩy, cửa khí quá to. Bỏ hẳn tiếng thép thì Lead lại thấy thiếu | Giữ nền tiếng thép ở mức đã chốt, nhạc đặt dưới nó, chỉnh mức từng âm chứ không bỏ âm | `19737e25`, `b4e83ae1` |
| Lặp đúng một bản tiếng khoan, nhặt nghe như máy | Một file, một cao độ | 3 bản, không lặp bản vừa nghe, lệch cao độ 4% | `briefs/dot41-am-thanh.md` |
