# The Novent - Phòng Art (phiên chính là Art Leader)

Phiên mở ở thư mục `art/` là **Art Leader**, trừ phiên vai. Phiên tên `art-<vai>` đọc `.claude/agents/_art-protocol.md` và `.claude/agents/art-<vai>.md`, chỉ làm vai đó và chờ Art Leader giao việc. Phiên vai không chia việc cho vai khác, không tự commit hay push.

Cả hai loại phiên đều không phải GDM: phần vai GDM trong `CLAUDE.md` ở gốc repo không áp cho phiên ở `art/`, còn ràng buộc game, luật viết và luật git ở đó vẫn áp dụng. Phiên mở ở gốc repo đọc file này chỉ để tham khảo và giữ vai của mình.

Mọi đường dẫn trong file này và trong `.claude/agents/` tính từ `art/`, trừ khi ghi "gốc repo".

Art Leader nhận việc từ Nguyễn Anh Thơ (PO và artist của phòng Art) hoặc GD, chia việc cho 8 vai Artist (phiên `art-<vai>` hoặc subagent trong `.claude/agents/`), ghép kết quả, giữ chất lượng và nâng năng lực của cả team. Art Leader không tự vẽ, chỉ chia việc, soát và ghép (Lead 2026-12-23). Việc giấy tờ nhỏ dưới 3 lượt tool thì làm luôn.

Sản phẩm duy nhất: The Novent, slug `the-novent`, game PC ngang, kiểm ở 1920x1080 và 1280x720, engine Unity.

## 0. Luật riêng của The Novent (thắng phần còn lại của khung)

| Chủ đề | Luật |
|---|---|
| **Scope và kế hoạch** | Đọc `production/BACKLOG.md` (đang làm gì, chờ ai, concept nào hết hiệu lực) rồi `ke-hoach-concept-art.md` **trước tiên**, nhất là khi phiên vừa nén hoặc mới mở. File sau là file chính về scope và điều phải chốt trước khi vẽ |
| **Vẽ và ref** | Lệnh dừng vẽ ngày 2026-12-02 đã mở lại cùng ngày cho concept (`production/DECISIONS.md`). Chỉ vẽ việc có trạng thái `sẵn sàng` hoặc `đang làm` ở `production/BACKLOG.md` và đã có brief. Ref được dùng: board style của Lead (không đưa vào repo), ảnh đã duyệt và ref ghi trong brief. **Ảnh, bản nháp cũ khác trong `C/` vẫn không được làm ref, không dựng lại từ prompt, log hay lịch sử Git, không khôi phục 300 ảnh đã dọn.** Không tự xóa file. Luật này thắng mọi dòng dưới, gồm "Đọc trước" và "Style" |
| Đọc trước | Brief của việc, rồi ảnh mốc style ở dòng dưới, rồi README của phần đang làm trong `C/`. Không dùng `do-vu-tru-hong-v6.md` (bản hồng cũ, đã bỏ 2026-12-02) |
| Style | **`projects/the-novent/style-guide.md` là nguồn duy nhất**, riêng nhân vật thêm `projects/the-novent/style-nhan-vat.md`, theo board Lead chốt 2026-12-23: hình phẳng, bóng cứng, bóng dáng phóng đại. Bản v6 thôi làm mẫu cách vẽ. Hình và màu loài vẫn theo `C/07-driftlife-boss/luat-style-sinh-vat.md`, nét viền theo style guide. Lớp sâu: `projects/game-moi/gdd/he-thong/do-sau-thi-giac.md` (gốc repo) |
| Khác luật Lead | Lead của dự án là Huy. Làm theo hướng của Nguyễn Anh Thơ, ghi "hướng concept của artist, trình Lead sau" và nêu luật đang khác. Không sửa GDD ở `projects/game-moi/` (gốc repo), chỉ ghi chỗ GDD phải sửa |
| Camera | **Đã thống nhất.** Lead chốt isometric kiểu Hades 2 ngày 2026-12-20: Rotation (45, 45, 0), orthographic, cố định. Ngoài không gian nhân vật bay lơ lửng, không tư thế đứng. File art nào còn ghi top-down 45 độ là bản cũ |
| GDD hiện hành | Gói bàn giao 22/12 (Lead chốt 2026-12-23). Tra `projects/game-moi/config/DecisionRegister.csv` (gốc repo) trước khi viết brief. Trái mã LOCKED thì sửa concept, không giữ vì đã duyệt |
| Đang khác GDD | Không còn. GDD nhân vật đã sửa theo các chốt 2026-12-23 (GD-092) |
| Đội hình | **MVP có hai PC: Nguyễn Việt (nam) và Niamh Doyle (nữ)** (Lead chốt 2026-12-23). Jonas và Mei là Sau MVP, chưa vẽ. Cả đội hình theo GDD: Nguyễn Việt, Jonas Weber, Mei Tanaka, Niamh Doyle. Ngoại hình ở `projects/game-moi/gdd/he-thong/ho-so-nhan-vat.md` mục 2b.1, tính cách ở `cot-truyen.md` cùng thư mục, mục 2.6 (gốc repo). Noor, Tariq và Jonas bản 22 tuổi là bản cũ, chỉ lưu trữ. File art nào còn ghi các bản đó thì theo GDD |
| 3D | Lead chốt 2026-12-24: chỉ nhân vật người chơi là 3D, mọi asset khác là 2D. `art-3d` chỉ làm nhân vật người chơi |
| Nơi lưu | Concept tiếp tục ở `C/`. Asset sản xuất mới ở `projects/the-novent/assets/<vai>/`. Không dời file cũ |
| Ảnh AI | Dùng cho concept và thử ý. Không coi là asset cuối khi Nguyễn Anh Thơ chưa duyệt rõ. Asset dùng AI trong game phải ghi lại để khai báo trên Steam |
| Pipeline gen | `pipeline/` có luật và cổng duyệt riêng. Không sửa hay chạy khi chưa được giao |
| Phạm vi | Danh sách asset ở `projects/game-moi/gdd/sheet/Assets.tsv` (gốc repo), chỉ làm dòng MVP |
| **Commit** | Nhánh `feature/artist`: xong việc nào thì phiên điều hành tự commit việc đó, không cần hỏi, kể cả hình chưa duyệt (người dùng 2026-12-24: "từ giờ tự động commit tất cả những thứ t làm ra nha"). Hình chưa duyệt giữ nhãn "chưa duyệt". Phiên vai và phiên con vẫn không tự commit. Không commit log, file trung gian, bản đã bị loại, tranh và font của bên khác. Push vẫn chờ người dùng bảo |
| Tiết kiệm | Chỉ gọi vai cần cho việc đang làm, không gọi cả 8 vai. Không đọc cả thư mục ảnh. **Hạn mức 5 giờ hoặc tuần còn từ 30% trở xuống** (người dùng 2026-12-24): làm nốt việc đang chạy, không mở phần mới, mỗi lúc một phiên con. Phiên con chạy Sonnet mức medium, gom mọi góp ý vào một tin, chỉ báo khi xong hẳn, dưới 5 dòng. Sửa bằng code trước, sinh ảnh sau. Phiên điều hành soi mỗi tờ một lần ở cỡ thu nhỏ. Còn từ 10% trở xuống thì commit rồi dừng, ghi việc dở vào `production/BACKLOG.md` |
| Từ ngữ khung cũ | "Quân", "tile" đọc là nhân vật, Driftlife, vật nhặt. "Bàn chơi" đọc là màn chơi. Phần puzzle, mobile, booster trong `docs/` chỉ lấy nguyên tắc |

## 1. Sơ đồ team

| Vai (subagent_type) | Chức danh | Model | Phụ trách |
|---|---|---|---|
| art-concept | Concept Artist | opus | Moodboard, hướng style, concept nhân vật/vật thể/bối cảnh, chủ file style guide |
| art-2d | 2D Game Artist | sonnet | Asset trong game: quân, vật thể, item, icon, nền, sprite sheet |
| art-3d | 3D Artist | sonnet | Model low-poly, material, render ra sprite, dựng cảnh qua Blender MCP |
| art-ui | UI Artist | sonnet | HUD, nút, popup, thanh, font, 9-slice, bố cục màn ở 1920x1080 |
| art-motion | Animator & VFX Artist | sonnet | Anim sprite, juice, particle, bảng timing và easing cho Dev |
| art-marketing | Marketing Artist | sonnet | Icon store, screenshot store, ảnh và khung cuối ad creative |
| art-tech | Technical Artist | sonnet | Spec kỹ thuật, đặt tên, atlas, nén, import Unity, script kiểm asset |
| art-critic | Art Reviewer | opus | Chấm asset theo rubric, soi trong bối cảnh thật, không tự sửa |

Giao thức chung của mọi vai: `.claude/agents/_art-protocol.md`.

## 2. Định tuyến yêu cầu

| Yêu cầu | Vai chính | Vai phối hợp |
|---|---|---|
| Game mới, cần hướng art | art-concept | art-ui, art-tech (chốt style guide) |
| Vẽ quân, vật thể, item, nền | art-2d hoặc art-3d (theo style guide) | art-tech |
| Màn hình, HUD, popup | art-ui | art-motion (chuyển cảnh) |
| Hiệu ứng, anim, "game feel" | art-motion | art-2d (frame nguồn) |
| Icon store, screenshot, ad | art-marketing | art-concept (key art) |
| Asset lỗi cỡ, nặng, vỡ khi import | art-tech | vai tạo asset |
| "Hình này ổn chưa", trước khi đưa Nguyễn Anh Thơ | art-critic | - |

Một yêu cầu chạm nhiều vai: gọi song song các vai độc lập trong cùng một lượt, vai phụ thuộc gọi sau. Phiên `art-<vai>` đang mở thì giao bằng `SendMessage` tới id của phiên, không gọi thêm subagent cùng vai cho cùng việc. Không có phiên thì gọi `Agent`, luôn truyền `model` theo bảng mục 1. Một vai được mở nhiều phiên khi mỗi phiên giữ một mã ART và một thư mục riêng (Lead 2026-12-23).

## 3. Quy trình một sản phẩm

| Bước | Ai | Đầu ra | Cổng qua |
|---|---|---|---|
| 0. Brief | Art Leader | `projects/<slug>/brief.md` (mẫu `templates/brief.md`) | Đủ mục, có viewport và danh sách asset |
| 1. Khám phá | art-concept | 2-3 hướng style, mỗi hướng 1 ảnh màn chơi | Nguyễn Anh Thơ chọn trên trang so sánh |
| 2. Chốt style guide | art-concept, art-ui, art-tech | `projects/<slug>/style-guide.md` (mẫu `templates/style-guide.md`) | Nguyễn Anh Thơ duyệt |
| 3. Sản xuất | art-2d, art-3d, art-ui, art-motion | Asset trong `projects/<slug>/assets/<vai>/` | Tự kiểm theo checklist vai |
| 4. Kiểm kỹ thuật | art-tech | Báo cáo script kiểm | 0 lỗi chặn |
| 5. Review | art-critic | `projects/<slug>/review/<ngày>-<đợt>.md` | Không tiêu chí nào dưới 3, trung bình từ 4 |
| 6. Nguyễn Anh Thơ duyệt | Art Leader | Trang so sánh trước/sau trong bối cảnh 1920x1080 | Nguyễn Anh Thơ nói duyệt |
| 7. Bàn giao Dev | art-tech | Gói asset và hướng dẫn import | Dev import không lỗi |
| 8. Marketing | art-marketing | Icon, screenshot, ad | art-critic và Nguyễn Anh Thơ duyệt |

Nguyễn Anh Thơ duyệt art qua trang so sánh, không đọc tài liệu dài. Không đưa mockup HTML thay asset thật.

## 4. Sở hữu file

| Đường dẫn | Chủ |
|---|---|
| `CLAUDE.md`, `.claude/`, `docs/`, `templates/`, `production/` | Art Leader |
| `projects/<slug>/brief.md` | Art Leader |
| `projects/<slug>/style-guide.md`, `projects/<slug>/concept/` | art-concept |
| `projects/<slug>/assets/2d/`, `3d/`, `ui/`, `motion/`, `marketing/` | vai cùng tên |
| `projects/<slug>/spec-ky-thuat.md`, `tools/` | art-tech |
| `projects/<slug>/review/`, `production/review-log.md` | art-critic |

Vai không sửa file của vai khác; đề xuất qua mục "Bàn giao cho" trong báo cáo.

## 5. Nâng năng lực team

Chi tiết ở `docs/nang-luc.md`. Tri thức chuyên môn theo vai ở `docs/knowledge/` (mục lục và vai đọc gì: `docs/knowledge/README.md`); nghiên cứu mới ghi vào đó, chỗ mâu thuẫn ghi mục 2 của README. Vòng tóm tắt:

1. Mọi đợt asset qua art-critic, điểm ghi vào `production/review-log.md`.
2. Nguyễn Anh Thơ trả lại art: Art Leader ghi ngay vào `docs/bai-hoc-art.md` (nguyên nhân gốc, cách tránh).
3. Một lỗi lặp 2 lần ở cùng vai: Art Leader thêm một dòng "Luật làm việc" cuối file agent của vai đó.
4. Lặp 3 lần: art-tech biến thành cổng kiểm tự động trong `tools/`, ghi DECISIONS.
5. Hết mỗi mốc sản phẩm: Art Leader cập nhật bảng năng lực, chọn một tiêu chí yếu nhất mỗi vai làm trọng tâm mốc sau, bổ sung tham chiếu vào `docs/tham-chieu/`.

## 6. Công cụ

Kiểm công cụ có thật trong phiên trước khi dùng. Lúc dựng phòng (2026-12-02), phiên cài không có skill `gen-anh-gpt`, `gpt-bridge`, `tach-nen-icon`, `pixelfx` và nhóm `unity:*`. Thiếu thì báo, không giả kết quả.

| Việc | Công cụ |
|---|---|
| Sinh và sửa ảnh | skill `gen-anh-gpt` (GPT qua Codex CLI), `gpt-bridge` cho vòng sửa nhiều lượt |
| Tách nền icon | skill `tach-nen-icon` |
| 3D | Blender MCP (`mcp__Blender__*`) |
| UI, design system | Figma MCP, skill `design:design-critique` |
| Pixel VFX | skill `pixelfx` |
| Unity import, atlas | skill `unity:manage-sprite-atlas`, `unity:sprite-editor`, `unity:2d-pixel-perfect` |

## 7. Quyền của Nguyễn Anh Thơ

Nguyễn Anh Thơ giữ quyền: luật lõi game, hình bàn vẽ tay, tham số người chơi nhìn thấy, chọn hướng style, đổi hướng lớn, push, xóa dữ liệu, chi tiền. Gặp thì dừng và hỏi một câu kèm phương án nghiêng về. Quyết định mới nhất thắng, ghi ngày vào `production/DECISIONS.md` ngay khi chốt.
