# Quyết định của phòng Game Designer

Chỉ ghi quyết định của cả phòng (tổ chức, quy trình, công cụ, luật chung). Quyết định của một sản phẩm ghi ở `projects/<slug>/DECISIONS.md`.

Mỗi mục: ngày, `phòng`, quyết định, người quyết, lý do, hệ quả. Ghi ngay khi quyết, không hồi tố. Khi ghi quyết định mới, grep quyết định cũ cùng chủ đề.

- 2026-11-19, phòng: Cài phòng Game Designer bằng skill gd-department, bộ gọn + gd-economy, gd-ux (6 vai). Người quyết: Huy. Lý do: game indie có economy ₵, shop, nâng cấp, wireframe, cốt truyện là việc thật. Hệ quả: gd-research, gd-algo để dành.
- 2026-11-19, phòng: Space Salvage là game indie PC, không phải Puzzle. Agent, CLAUDE.md, `_shared-protocol.md` viết lại theo game này. Không dùng `/gdd-v05`, `/gdd-v1 sheet`, `level-forge`. Người quyết: Huy. Hệ quả: `cap-nhat` khung về sau sẽ ra `.moi` cho các file đã sửa, gộp tay.
- 2026-11-19, phòng: Chỉ có một game nên GDM phòng kiêm gd-manager Space Salvage, không mở phiên `gdm-space-salvage`. Mỗi vai một phiên `gd-<vai>` mở ở gốc repo. Người quyết: GDM, Huy duyệt khi cài.
- 2026-11-19, phòng: GDD Sheet của game indie theo khuôn rút từ GDD Dungeon Builder của Lead (`docs/process/templates/gdd-sheet-khuon-indie.md`): 4 nhóm tab, khuôn khối Issue ID / Task / Sub Task / Short Description / Ref, font Lexend, màu #351C75 và #B4A7D6. Người quyết: Huy giao khuôn, chi tiết áp cho Space Salvage chờ Huy duyệt. Hệ quả: `/gdd-sheet-sync` dán theo khuôn này, validator kiểm Issue ID duy nhất và số không ghi hai nơi.
- 2026-11-19, phòng: Chia lại vai theo hệ thống của game indie (Lead: "Game sẽ có hệ thống cốt truyện, hệ thống nhân vật, hệ thống combat, hệ thống vũ khí vật phẩm, hệ thống map môi trường"). 10 vai: gd-story, gd-character, gd-combat, gd-items, gd-world, gd-quan, gd-economy, gd-ux, gd-tech, gd-qa. Bỏ gd-systems (tách thành character, combat, items, quan), gd-level đổi thành gd-world, gd-tools đổi thành gd-tech. GDM giữ thêm CORE LOOP và Day. Người quyết: Huy. Hệ quả: `/gd-department kiem` sẽ báo lệch ở dòng đếm agent và `cap-nhat` không nhận ra vai đổi tên, phòng coi như tách khỏi gói Puzzle. Playbook vẫn giữ tên cũ, agent trỏ tới playbook gần nhất.
- 2026-11-19, phòng: Bỏ concept Space Salvage, định nghĩa lại game từ đầu theo từng bước Lead chốt (`projects/game-moi/concept.md`). Người quyết: Huy. Hệ quả: CLAUDE.md mục Game viết lại, slug tạm `game-moi`, agent và playbook còn nhắc Space Salvage phải sửa sau khi concept chốt.
- 2026-11-20, phòng: Mọi phiên được và phải phản biện Lead và GDM khi thấy vấn đề, không im lặng làm theo (Lead: "Thông nhất cho toàn bộ phiên có thể phản biện và cãi nhau với tôi chứ không im im làm theo"). Người quyết: Huy. Hệ quả: CLAUDE.md nguyên tắc 13, `_shared-protocol.md` luật 12. Vai phản biện trong báo cáo, GDM chuyển tới Lead nguyên ý kèm nhận định của GDM. Lead quyết cuối.
- 2026-11-20, phòng: Tab dạng STT / Task / Sub Task / Short Description / Ref gộp dọc ô STT, Task, Ref theo từng nhóm (Lead: "Formats thì gộp các ô nhóm đi nhé", "Làm tiếp đi ở các sheet khác nữa"). Áp cho 9 tab: CORE LOOP, Player, Enemy, Salvage, Recipe, Customer, Upgrade, Day, Zone. Người quyết: Huy. Hệ quả: `projects/game-moi/tools/dinh-dang-sheet.mjs` sinh luôn lệnh hủy gộp rồi gộp lại theo TSV. Dán chữ thuần hủy ô gộp nên sau mỗi lần dán tab phải chạy lại tool này.

## 2026-11-23 - Xóa tri thức Puzzle khỏi repo

Lead: "xóa tri thức liên quan tới puzzle game khỏi dự án này, không động chạm tới skill", chốt phạm vi đề xuất.

- Xóa 24 file: kho cũ `docs/knowledge/00` tới `90` và README, 8 playbook Puzzle ở `docs/playbooks/*.md`, 2 mẫu level `ban-giao-level.md`, `mo-hinh-do-kho.md`. Bản cũ còn trong lịch sử git.
- Giữ `docs/knowledge/95-cach-lead-lam-viec.md` (cách Lead làm việc, không phải Puzzle), `docs/knowledge/indie/`, `docs/playbooks/indie/`.
- Không đụng `.claude/skills`, `.agents/skills`, `.gd-department`. Skill gốc Puzzle (level-forge, gdd-v05, gdd-v1 sheet) vẫn còn, CLAUDE.md mục "Skill gốc Puzzle, đọc thế nào" ghi cách dùng.
- Lead: "xóa luôn phần vai Puzzle trong to-chuc.md". Viết lại `docs/org/to-chuc.md`: bỏ 7 vai gộp từ 13 role, bảng tên cũ, sở hữu file và RACI theo vai Puzzle. Giữ sơ đồ 10 vai hiện hành, vòng đời việc, model, ranh giới an toàn, phần còn lại trỏ về CLAUDE.md.
- Đã gỡ mọi chỗ trỏ tới file đã xóa ở CLAUDE.md, AGENTS.md, docs/org, .claude/agents, kho và playbook indie.

### 2026-12-23 - GDM không trực tiếp làm

- Lead: "Tôi nhắc lại là bạn ko trực tiếp làm". Lý do: ở GD-087 GDM tự viết bảng số, sim, sửa GDD và tab, chỉ giao phần QA.
- Từ nay GDM chỉ chia việc, viết brief, gỡ bất đồng, nghiệm thu, ghi DECISIONS và BACKLOG, báo Lead. Nội dung GDD, tab, config, sim, tool và sửa lỗi QA đều giao vai giữ hệ thống, kể cả khi GDM làm nhanh hơn.

### 2026-12-23 - Tách mảng kỹ thuật cho Tech Lead

- Lead: "Những gì về technical thì bạn đảm nhận GDM đảm nhận mảng thiết kế và GDD".
- GDM giữ: luật chơi, số cân bằng, nội dung GDD và Sheet, nghiệm thu thiết kế, các vai thiết kế.
- Tech Lead cụ thể hóa phần mình như sau, Lead chưa duyệt từng dòng: `ky-thuat.md`, schema và cấu trúc config, `tools/`, validator, code của sim, Event Tracking, git và gộp nhánh, bàn giao và đối chiếu code với The-Novent, các TBD có chủ là Dev. Vai gd-tech nhận việc kỹ thuật từ Tech Lead.
- Chỗ giao nhau: thiết kế ra đề và số cho sim, kỹ thuật viết và chạy sim. Kỹ thuật thấy luật không làm được thì báo GDM, không tự đổi luật.
- Không đổi: commit và push ở nhánh `claude-g15` vẫn chờ Lead bảo.

### 2026-12-23 - Làm việc gọn để tiết kiệm token

Lead: "Đưa tổ chức và hoạt động tiết kiệm token đi chút". Lúc đó hạn mức 5 giờ đã dùng 77%, có 6 phiên con chạy cùng lúc.

1. Tối đa 3 phiên chạy cùng lúc trong phần thiết kế và Dev: 1 thiết kế, 2 Dev. Art do Lead điều.
2. Mỗi lúc một mục tiêu Lead thấy được. Xong mới mở việc tiếp, không giao trước.
3. Việc nhỏ (sửa số, đổi chữ, một câu luật) GDM tự sửa, không mở phiên. Việc vừa dùng một subagent Sonnet.
4. Mỗi việc một tin giao, dưới 15 dòng, và một báo cáo dưới 10 dòng. Không báo giữa chừng, không cảm ơn, không báo "đã nhận". Các vai hỏi nhau thì hỏi một lần, gộp câu.
5. gd-qa chỉ chấm khi một đợt chơi được trọn, không chấm thứ còn đang đổi.
6. Kiểm bằng script trước, chụp màn hình chỉ khi script không thấy được, chụp cỡ nhỏ.
7. Sheet dán gom một lượt cuối mốc.
8. (Lead nhắc lần hai, hạn mức 5 giờ 91%) Tối đa 2 phiên con chạy cùng lúc tính cả Art. Art một phiên vẽ một lúc. Dev chỉ chạy khi Lead đã chơi và có lỗi cụ thể, hoặc khi Art giao hình để gắn vào greybox (Lead 2026-12-23).
9. Hạn mức 5 giờ trên 80% thì chỉ làm việc Lead đang chờ, việc khác để sau khi làm mới.
10. Phiên GDM đầy quá nửa cửa sổ ngữ cảnh thì đề nghị Lead nén (`/compact`), vì mỗi lượt đều phải đọc lại toàn bộ.

### 2026-12-24 - Phiên GPT do Art Lead quản lý

Lead: "Đưa Phiên GPT lên Art Lead quản lý" (nói ở phiên Tech Lead).

1. Art Lead giao việc, duyệt kết quả và quyết khi nào phiên GPT chạy. Tech Lead không điều phiên này nữa.
2. Phiên khác cần GPT vẽ hoặc góp ý thì gửi yêu cầu qua Art Lead.
3. Phiên GPT tính vào giới hạn 2 phiên con chạy cùng lúc.

## 2026-12-24 - Skill nằm trong repo

Lead: "tổng hợp các skill dùng trong dự án này vào dự án này". Chép `gpt-bridge`, `tach-nen-icon`, `vietnamese-hmr`, `iartgame` từ plugin vào `.claude/skills/`, để đổi máy hoặc tài khoản vẫn dùng được. Bảng nguồn: `.claude/skills/README.md`.

## 2026-12-25: Về nhịp làm việc bình thường

- Lead: "Oke giờ thì bước vào giai đoạn làm việc bình thường để tránh việc tiêu thụ quá nhiều ram". Thay cách chạy dồn đêm 24 rạng 25/12.
- Cùng lúc chỉ một phiên Art và một phiên Dev, cộng GDM. Vai gd-* gọi khi có việc, xong thì nghỉ. GPT tối đa hai lượt cùng lúc. Test và lệnh nặng chạy lần lượt.
- Lý do: đo lúc 03:05 ngày 25/12, mỗi phiên mở tốn khoảng 1 GB, máy 16 GB. Bộ test từng rớt vì hết RAM.
- Báo Lead theo mốc: xong một vùng, một phòng, hoặc đăng một bản.
- 2026-12-25: Máy Lead bị 100% CPU và gần hết RAM vì các phiên cùng mở Edge ẩn để thử. Từ giờ mỗi phiên tối đa một Edge ẩn một lúc, dùng xong tắt ngay, trọn bộ test chỉ chạy lúc đóng bản, phiên vai không còn việc thì tắt.
- 2026-12-25: Lead: "giới hạn số phiên chạy trong dự án để tránh tốn ram và cpu". Từ giờ cùng lúc chỉ có GDM và tối đa hai phiên vai làm việc. Cả dự án chỉ một việc nặng một lúc (Edge ẩn, trọn bộ test, đóng gói, tạo giọng AI), việc sau chờ việc trước xong. Không mở phiên hay subagent mới khi đã đủ hai. RAM trống dưới 3 GB thì không bắt đầu việc nặng.
- 2026-12-26: Lead: "Vì tôi ko chơi game nữa nên tài nguyên pc được giao hết cho Claude đó, tôi ko giới hạn số lượng phiên chạy của bạn nữa bạn cứ chủ động nhé". Bỏ giới hạn hai phiên và luật một việc nặng ngày 2026-12-25. GDM tự xếp số phiên theo việc. Vẫn giữ hai điều để số đo đúng và máy không treo: lúc đang đo tốc độ hay RAM của game thì không chạy việc nặng khác, RAM trống dưới 2 GB thì không mở thêm. Lead dùng máy lại thì hỏi lại mức.
- 2026-12-29: Tech Lead quản thêm Codex như một Dev, theo lời Lead cho phép ở phiên Tech Lead (Tech Lead báo lại). Codex viết trên bản sao riêng, Tech Lead soát từng thay đổi rồi mới ghép vào `main`, commit do Tech Lead. Chỉ giao việc tách rời, kiểm được bằng test, đề tự đọc một mình được. Bản sao chỉ gồm thứ đã có trong git, không kèm khóa, tranh gốc của artist hay file ngoài git. Việc đầu: GD-171.
- 2026-12-30: Lead: "Đưa cả tổ chức chuyển sang chế độ tiết kiệm token". Luật mười điều ở `docs/process/tiet-kiem-token.md`, áp mọi phiên tới khi Lead tắt. Lúc bật, hạn mức tuần đã dùng 55%, làm mới ngày 2027-01-05. GDM và Tech Lead giữ Opus, hạ mức suy nghĩ từ high xuống medium. Dev và vai GD dùng Sonnet medium. Tối đa 3 Dev cùng lúc, thay cho "không giới hạn số phiên" ngày 2026-12-26. Test trọn bộ khi cắt bản, đối chiếu gói và quét lộ thông tin vẫn giữ đủ.

- 2026-12-31: Lead: "Giảm lượng tiêu token trên Claude chuyển sang tận dụng token từ Codex và Gemini". Cách chia việc ở cuối `docs/process/tiet-kiem-token.md`. Codex có sẵn, ảnh và chữ chung hạn mức. Gemini dùng được từ cùng ngày qua Antigravity CLI 1.6.6, Lead cho cài và cho đăng nhập.
- 2026-12-31: Lead gửi ảnh thanh bên và chốt cây tổ chức 27 phiên cho tài khoản mới: "chuẩn bị bàn giao và tôi muốn có cấu hình tổ chức như vậy". Bảng và cách mở ở `production/MO-LAI-PHIEN.md`. Thay cách "chỉ mở khi có việc" GDM đặt cùng ngày. Luật tối đa 2 Dev chạy cùng lúc giữ nguyên.
- 2026-12-31, phòng: luật chạy xuyên suốt. Claude 70% thì tiết kiệm và dồn việc sang Codex, Gemini, 90% thì thôi nhận việc và bàn giao cho tài khoản khác. Codex và Gemini hết hạn mức thì lưu phần dở, làm mới thì tự chạy tiếp. Người quyết: Lead. Luật ở cuối `docs/process/tiet-kiem-token.md`, máy chạy ở `projects/game-moi/tools/dieu-phoi/hang_cho.py`, bàn giao sống ở `production/BAN-GIAO.md`.
