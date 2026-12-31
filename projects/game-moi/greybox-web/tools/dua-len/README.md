# Đưa một bản lên link

GDM là người duy nhất đưa bản lên. Chỉ làm khi Tech Lead báo **"xong hết"** kèm mã cây (test đạt, mọi lượt chơi thử xong). Lead cho sẵn: "xong từ cứ tự đẩy lên ko cần hỏi". Vẫn hỏi Lead khi test rớt, khi bản đổi hình hay luật đã chốt mà Lead chưa đồng ý, và khi đăng lại wiki.

Chạy ở gốc repo. `N` số bản, `H` mã cây, `T` thư mục nháp của Tech Lead (có `gom-N` và `webN/DATN-SP27/choi`), `S` thư mục nháp của GDM, `D` thư mục này. Lệnh lâu thì chạy nền.

1. `bash $D/gom-lai.sh $N $H $T $S` phải in `KHOP`.
2. `diff -rq $S/b$N/gom $T/web$N/DATN-SP27/choi` chỉ được khác `.gom`, `index.html`, `icon-*.png`, `manifest.webmanifest`.
3. `python -X utf8 -I $D/lap.py <gói bản trước> $S/b$N/gom x`: không được có dòng `BAN`.
4. **Trang GitHub:** `bash $D/day-choi.sh $N $T/web$N/DATN-SP27 $S` phải ra `lech []`. Trang: https://huycv18.github.io/DATN-SP27/choi/ . Wiki ở gốc nhánh `gh-pages` không đụng.
5. **Link Claude (Artifact):** `get_artifact` lấy version, `publish_files` với `base_version`, `shared_live` đúng giá trị `read` đang có, nhãn "Bản N", danh sách file và file xóa ở bước 3. Rồi `list_files`, lưu kết quả ra file, chạy `python -X utf8 -I $D/danh-sach.py <file đó> $S/b$N/gom`, phải `dang 0` và ba danh sách rỗng. Chép kết quả thành `artifact/da-dang.json`.
6. Ghi `projects/game-moi/DECISIONS.md` (số bản, mã cây, có gì mới, chưa thử gì), `production/BACKLOG.md`, commit.
7. Đẩy nguồn: `git fetch`, kiểm main đi thẳng từ origin, xem file thêm không có tranh gốc artist, ảnh tham khảo, `.env`, khóa, email. Rồi `bash $D/day-main.sh <commit> $S`.
8. Báo Lead ngắn: có gì mới, link, chưa thử gì.

**Artifact là của tài khoản đã tạo nó.** Đổi tài khoản Claude thì không cập nhật được link cũ: tạo Artifact mới (một lần tối đa 256 file, 64 MB nên chia hai lượt), hoặc chỉ dùng trang GitHub. Trang GitHub không phụ thuộc tài khoản Claude, ván lưu của người chơi ở đó cũng không mất.

Script `gom-lai.sh` và `lap.py` đã chạy lại với bản 161 ngày 2026-12-31, khớp. `day-choi.sh` mới kiểm cú pháp sau khi đổi tham số, lần đầu dùng thì đọc kỹ đầu ra.
