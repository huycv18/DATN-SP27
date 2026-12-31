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

## Dồn việc sang Codex và Gemini

Lead 2026-12-31: "Giảm lượng tiêu token trên Claude chuyển sang tận dụng token từ Codex và Gemini". Lúc đó hạn mức tuần của Claude đã dùng 74%, làm mới tối 2027-01-04 (giờ UTC 17:00).

| Ai | Làm việc gì |
|---|---|
| Claude | Nói với Lead, chốt luật, chia việc, lỗi khó, soát kết quả bằng diff và test, ghép nhánh, cắt bản, đưa lên link |
| Codex (GPT) | 1. Vẽ và sửa ảnh. 2. Còn lượt thì: viết test, đổi chữ hàng loạt, sửa code đã rõ file và rõ cách làm, đọc log dài rồi tóm tắt |
| Gemini | Có từ 2026-12-31 (Antigravity CLI, gói Starter, chưa rõ hạn mức). Đọc tài liệu dài, soát GDD chéo file, soát chữ. Nhận xét ảnh thì chưa thử |

1. **Ảnh và chữ của Codex chung một hạn mức.** Hết lượt thì dừng cả hai, nên việc ảnh đang chặn Lead đi trước. Đo thật: một việc code cỡ GD-215 tốn khoảng 40% hạn mức Codex, nên chỉ giao code khi không còn ảnh chờ vẽ, và chỉ việc nhỏ trong một hai file.
2. **Đề cho Codex phải tự đứng được:** file nào, đổi gì, test nào phải đạt, cấm đụng gì. Ghi rõ "bạn là thợ sửa code, không phải GDM, không commit, không push", vì `AGENTS.md` là bản cũ và viết cho vai GDM.
3. **Chạy:** `C=$(bash .claude/skills/gpt-bridge/scripts/find-codex.sh)`, rồi `"$C" exec -C <worktree riêng> -c sandbox_mode="workspace-write" -c model_reasoning_effort="low" -o <file trả lời> - < <file đề>`. Đã thử sửa một file nhỏ, chạy được (2026-12-31). Không mở sandbox rộng hơn.
4. **Claude chỉ đọc diff và dòng kết quả test**, không đọc log của Codex. Hỏng hai lần thì Claude làm lấy.
5. **Không gửi đi:** khóa, email, tranh gốc của artist, thứ không nằm trong repo công khai, trừ ảnh do GPT vẽ và ảnh chụp game.
6. **Tối đa 2 Dev Claude cùng lúc** (thay số 3 ở trên) tới khi hạn mức tuần làm mới.
7. **Ảnh trình Lead chỉ gửi một nơi:** Art Lead soi rồi báo GDM tên file, GDM gửi Lead. Art Lead không gửi trùng.
8. **Chạy Gemini:** chép file cần soát vào một thư mục nháp, đứng trong đó, `P=$(ls -d "$HOME"/AppData/Local/Microsoft/WinGet/Packages/Google.Anti*/agy.exe)`, rồi `"$P" --mode plan --sandbox --print-timeout 140s -p "<đề>" </dev/null`. Đã thử một file, 31 giây. Chỉ cho đọc, không cho sửa file dự án, không tắt hỏi quyền. Mỗi lần gọi là một việc lẻ do Claude giao, không chạy lặp tự động. Kết quả là gợi ý, Claude kiểm lại trước khi sửa.

## Chạy xuyên suốt: mốc 70% và 90%

Lead 2026-12-31: "khi Claude tới 70% thì chuyển sang chế độ tiết kiệm, tận dụng tối đa token từ Gemini và Codex và nhớ là gemini cx cần bàn giao khi gần hết lưu lượng, tự động chạy lại codex và Gemini khi chúng dc làm mới token. Khi Claude đạt 90% thì không làm task mới nữa mà làm bàn giao cho tài khoản khác. Hệ thống này đảm bảo công việc dc thực hiện xuyên suốt mà ko ngắt quãng." Áp cho mọi phiên. Lấy số cao hơn giữa khung 5 giờ và khung tuần.

| Ai | Đã dùng | Làm gì |
|---|---|---|
| Claude | Dưới 70% | Tối đa 2 Dev Claude. Việc rõ cách làm vẫn đẩy sang hàng chờ |
| Claude | 70% | Còn 1 Dev Claude. Đọc dài, soát, viết test, sửa rõ file: đưa hết vào hàng chờ. Claude chỉ chia việc, soát diff, gộp nhánh. Không mở gói cỡ L |
| Claude | 90% | Không nhận việc mới. Commit phần đã xong, đưa việc giao được vào hàng chờ, cập nhật `production/BAN-GIAO.md`, báo GDM rồi dừng. GDM báo Lead mở tài khoản khác |
| Codex, Gemini | 70% | Script tự chuyển sang model nhẹ |
| Codex, Gemini | 90% | Script tự dừng, giữ phần đã viết, chờ làm mới rồi chạy tiếp đúng chỗ dở |

1. **Xem hạn mức Claude** bằng công cụ `get_usage`: GDM và hai Lead xem trước mỗi gói việc, phiên khác không cần.
2. **Giao việc cho Codex, Gemini qua hàng chờ:** đặt một file vào `C:/Users/AHy/the-novent-luu-tru/hang-cho/cho/`. Cách viết ở đầu `projects/game-moi/tools/dieu-phoi/hang_cho.py`. Kết quả ở `hang-cho/xong/<tên>/tra-loi.md`. Cách này thay điều 8 cũ "không chạy lặp tự động": mỗi việc vẫn do Claude giao, script chỉ chạy lại việc bị ngắt vì hết hạn mức.
3. Gemini chỉ đọc. Codex chỉ được ghi trong `F:/wt/` hoặc `hang-cho/nhap/`. Không bên nào commit, Claude soát rồi mới gộp. Codex làm web cũ vẫn dùng `tools/codex/dev.sh`.
4. **Hàng chờ vẫn chạy khi Claude hết hạn mức**, miễn máy bật và app Claude mở. Nên trước mốc 90% xếp sẵn việc vào đó.
5. `production/BAN-GIAO.md` là bàn giao sống: xong gói nào sửa phần của mình ngay, không đợi tới 90%.
