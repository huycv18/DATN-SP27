# Đợt 13 game-moi: chốt thiết kế MVP để bàn giao dev (2026-12-23)

Lead: "tôi muốn bạn quản lý, điều phối và phân task cho các phiên dưới để đảm bảo về workflow và task chính được hoàn thành nhanh chóng."
Nguồn việc: `production/BACKLOG.md` GD-065, GD-081 tới GD-083.

## Mục tiêu

Dev đã merge khung game, bay, camera, kho đồ, ngày, mạng vào nhánh `dev` của The-Novent tới 2026-12-03. Ngày 2026-12-20 Lead đổi camera isometric, thêm lớp sâu và Sơ cứu. Đợt này trả lời ba câu:
1. Code đang có lệch GDD ở đâu (GD-082).
2. GDD sau đợt 11b và 12 còn lỗi không (GD-081).
3. 136 tiêu chí MVP: dòng nào phần thiết kế đã đạt, dòng nào phải chờ build, dòng nào GDD còn thiếu (GD-083).

## Ai làm gì

Số hàng là cột STT của `gdd/sheet/MVP Criteria Checklist.tsv`.

| Mã | Agent | Phiên (id) | Việc, làm theo thứ tự | Ghi vào |
|---|---|---|---|---|
| GD-082, GD-083, GD-065 | gd-tech | local_a6e96dcb-c8d3-4652-8862-9be97e532db0 | 1. Đối chiếu code với GDD. 2. Hàng 118 tới 130. 3. Hướng dẫn Sheet sang ScriptableObject | `ban-giao/doi-chieu-code-gdd.md`, `qa/mvp/gd-tech.md`, `ban-giao/huong-dan-sheet-sang-so.md` |
| GD-081, GD-083 | gd-qa | local_ab70545c-40c2-4f31-b973-e2c207aeec2f | 1. Nghiệm thu đợt 11b và 12. 2. Hàng 1 tới 7. 3. Chấm cuốn chiếu file của các vai | `qa/GD-081-dot11b-dot12.md`, `qa/mvp/gd-qa.md`, `qa/GD-083-tong-hop.md` |
| GD-083 | gd-story | local_dbb62bb8-8407-42ed-b2d7-30c25539a0df | Hàng 10 tới 21 | `qa/mvp/gd-story.md` |
| GD-083 | gd-character | local_f39c49cb-28fc-4fb6-b7f2-303d8a8decb8 | Hàng 23 tới 43 | `qa/mvp/gd-character.md` |
| GD-083 | gd-combat | local_67c58a1d-da69-4354-b34c-0c87b5e7a9e6 | Hàng 44 tới 54 | `qa/mvp/gd-combat.md` |
| GD-083 | gd-items | local_78114c53-e000-49b6-8cec-e8cd4672b6d8 | Hàng 55 tới 69 | `qa/mvp/gd-items.md` |
| GD-083 | gd-world | local_cb5b7225-79b7-4108-8e9f-bcef7b086bea | Hàng 70 tới 80 | `qa/mvp/gd-world.md` |
| GD-083 | gd-quan | local_79b3d9b1-535a-4184-9e05-063fc2722912 | Hàng 81 tới 101, 131 tới 134, 136 | `qa/mvp/gd-quan.md` |
| GD-083 | gd-economy | local_7670cc89-29c8-452c-9d87-0c7b70d58086 | Hàng 8, 9, 22, 135. Thêm: số sim chuyến đổi ở đợt 12 có làm sim kinh tế cũ đi không, đổi đầu vào nào | `qa/mvp/gd-economy.md` |
| GD-083 | gd-ux | local_c54daee8-0cab-4205-a55a-d0e2cc1ad4a7 | Hàng 102 tới 117 | `qa/mvp/gd-ux.md` |

## GD-083: cách làm của vai

Mỗi hàng ghi một dòng trong bảng: STT, Tên, Kết quả, Bằng chứng, Việc còn lại.

| Kết quả | Khi nào |
|---|---|
| THIẾT KẾ ĐẠT | Luật và số đủ, khớp tiêu chí. Bằng chứng là `file:dòng` hoặc lệnh kèm số in ra |
| CHỜ BUILD | Luật đủ nhưng chỉ chơi hoặc chạy build mới chấm được. Ghi dev cần có gì để thử, một câu. Cột Cách kiểm ghi "Máy" mà thật ra cần build thì vẫn xếp vào đây |
| THIẾU | GDD, TSV hoặc sim thiếu, mâu thuẫn, hoặc số không đạt tiêu chí |

- Mọi hàng đều kiểm lại trên bản hiện tại, không chép kết quả QA cũ.
- THIẾU mà chỉ là chữ sai hoặc sót luật Lead đã chốt: sửa luôn trong GDD hệ thống của mình, ghi dòng đã sửa. Cần đổi số, đổi luật hoặc đụng TSV: không sửa, ghi đề xuất.
- Hàng cần số của vai khác: hỏi thẳng vai đó.
- Xong thì báo gd-qa đường dẫn file. gd-qa soi mọi hàng THIẾU, mọi hàng đạt bằng sim và ít nhất 1 phần 4 số hàng còn lại, trả lỗi thẳng cho tác giả.
- Không ai đổi cột Status trong TSV. GDM quyết sau khi có `GD-083-tong-hop.md`.

## GD-081: nghiệm thu đợt 11b và 12

- Theo `briefs/dot11b-sua-qa-va-moi-truong.md`, `briefs/dot12-so-cuu.md` và lỗi L1 tới L11 trong `production/reports/2026-12-20-qa-dot11.md`.
- Soát thêm luật cứu người cũ còn sót trong toàn `gdd/`, `strings/`, `book/`, `wiki/`, và 8 TSV có Sơ cứu khớp `nguoi-choi.md`.
- Lỗi gửi thẳng vai giữ file. ĐẠT hoặc TRẢ LẠI kèm bằng chứng.

## GD-082: đối chiếu code với GDD

- Nguồn: repo `huyhao27/The-Novent`, nhánh `dev`, và PR 27 đang mở. Chỉ đọc bằng `gh` hoặc clone nông vào scratchpad của phiên. Không push, không mở PR hay issue, không bình luận trên repo đó.
- So với `ky-thuat.md`, `nguoi-choi.md`, `vat-pham.md`, `map.md`, `00-khung-game.md`: camera (45, 45, 0) và Zmin, W lên màn hình là +X +Z, tốc độ và gia tốc, Oxy và Ngạt, Sơ cứu, túi và đai dụng cụ, năm pha ngày, lưu, chunk map, lớp sâu.
- Bảng: Hệ thống, GDD nói gì (`file:dòng`), code đang gì (`file:dòng`, commit), mức (chặn, nên sửa, chưa làm), đề xuất. Chỉ nêu việc chưa làm nếu thuộc MVP.
- Cuối file: 5 việc dev nên làm trước, và GD-066 (ảnh build) đã có scene nào dùng được chưa.

## GD-065: hướng dẫn Sheet sang ScriptableObject

- Theo đúng cấu trúc thật của The-Novent (thư mục, module, config có sẵn), không tự đặt kiến trúc mới. Ví dụ trọn một item MVP từ hàng Sheet tới asset và cách thử.
- Ảnh Editor: máy này không có Unity, để chỗ `[CHỜ ẢNH]` và ghi cần chụp gì. Bước chưa chạy thử được phải ghi rõ.

## Luật chung

- Nhánh `claude-g15`, mọi phiên chung một thư mục. Không commit, không đổi nhánh, không push, không stash. GDM commit.
- Chỉ sửa file ở cột Ghi vào của mình và GDD hệ thống mình giữ. Không đụng Google Sheet, TSV, `so-hien-hanh.md`, DECISIONS, BACKLOG.
- Máy này không có Node và Python trong PATH. Chạy script `.mjs` bằng Node có sẵn trong VS Code, từ gốc repo:
  `ELECTRON_RUN_AS_NODE=1 "$HOME/AppData/Local/Programs/Microsoft VS Code/Code.exe" projects/game-moi/tools/selftest.mjs`
  GDM đã thử: selftest 45 ĐẠT, validate-gdd 0 lỗi. Không cài thêm phần mềm. Script `.py` chưa chạy được: ghi "chưa chạy lại", không đoán số.
- Script ghi đè file kết quả trong `tools/ket-qua/`: chỉ gd-tech chạy sim. Vai khác cần sim thì đọc kết quả có sẵn hoặc nhờ gd-tech.
- Không mở phạm vi ngoài MVP. Thấy luật có vấn đề thì phản biện trong báo cáo.
- Văn phong Lead: tiếng Việt có dấu, không emoji, không gạch dài, không dấu chấm phẩy.
- Bất đồng không tự gỡ được mới báo GDM. Xong hết việc thì báo GDM một tin, dòng đầu `GD-### XONG|KẸT: <một câu>`, kèm khối `## Báo cáo cho GDM` dưới 15 dòng.
- Máy G15 có hai thư mục "Tài liệu" khác mã Unicode. Tạo file mới bằng Bash với đường dẫn tương đối, ghi xong chạy `git status --short -uall` phải thấy file. Không xóa thư mục lạc, GDM dọn cuối đợt.
