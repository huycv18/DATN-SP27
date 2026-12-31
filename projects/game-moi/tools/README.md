# tools/ game-moi (gd-tech)

Máy chấm GDD và công cụ Sheet. Node 18 trở lên, không cần cài thư viện. Chạy từ gốc repo. Script Python cần Python 3.12 và `python -m pip install --user openpyxl`, chạy bằng `python -P -X utf8` (không dùng `-I` vì `-I` bỏ thư viện cài kiểu `--user`). Mô tả luật và quyết định: `gdd/he-thong/ky-thuat.md`. Dữ liệu và schema: `gdd/he-thong/master-config.md`.

Máy không cài Node thì dùng Node đi kèm VS Code, trong Git Bash: `ELECTRON_RUN_AS_NODE=1 "$HOME/AppData/Local/Programs/Microsoft VS Code/Code.exe" projects/game-moi/tools/selftest.mjs`. Thay `node` ở mọi lệnh dưới đây bằng cụm đó.

Sim đang dùng: `sim/chuong-1.mjs` (GD-087). Ba sim cũ hết hiệu lực (P-GDM-06), nằm ở `luu-tru/`, xem mục Sim đã lưu trữ.

| Lệnh | Làm gì | Ra |
|---|---|---|
| `node projects/game-moi/tools/kiem-greybox.mjs` | Kiểm `ban-giao/greybox-web/greybox-map.json`: tham chiếu, khe hở, lối đi, hazard có lối né, ghép theo seed, số, nhãn và rìa map mở (K12, ở `kiem-greybox-so.mjs`). Số PROPOSED chỉ chặn khi phá luật hoặc vô lý. `--tu-thu` chạy các ca làm hỏng cố ý, `--phan 1/3` chạy một phần, `--chi-tiet` in hết lỗi, `--seed <số>` in map của một seed. Selftest gọi cả hai chế độ | thoát 0 khi đạt |
| `node projects/game-moi/tools/selftest.mjs` | Selftest mọi tool (bộ file nhỏ có lỗi cố ý, câu đúng luật phải được cho qua). Chạy trước khi báo xong | thoát 0 khi đạt |
| `node projects/game-moi/tools/validate-gdd.mjs [--ra projects/game-moi/tools/ket-qua/validate-gdd.md]` | Kiểm chéo mọi file `gdd/he-thong/*.md` và TSV trong `gdd/sheet/`, in số lỗi theo file rồi bảng lỗi theo vai, file, dòng. Danh sách kiểm ở mục Validator bắt gì | thoát 1 khi có lỗi |
| `node projects/game-moi/sim/chuong-1.mjs [--lan 400] [--seed 2212] [--ra <file.md>]` | Kiểm tĩnh bộ số `config/chuong-1/`, rồi mô phỏng bắt sống, Scrapmaw, chuyến, phiên bán, cả chương 1. 400 lần mất khoảng 20 giây | `tools/ket-qua/sim-chuong-1.md` |
| `node projects/game-moi/tools/xuat-unity.mjs [--kiem] [--tu <commit>] [--den <worktree>] [Bảng ...]` | Chép bảng số, map, tên vật phẩm và câu thoại từ `config/`, `strings/` sang The-Novent. `--kiem` chỉ so, không ghi. Cổng: `--kiem --tu fe513986` ra 0 lệch trên nền của Hào. Sáu bảng riêng của Unity ở `config/unity-rieng/` | file trong `Assets/_Project/Content`, thoát 1 khi `--kiem` thấy lệch |
| `node projects/game-moi/tools/dong-bo-chuong-1.mjs [--kiem]` | Chép số từ `config/chuong-1/` sang bảng `vat-pham.md`, `kinh-te-tien-trinh.md` và tab Recipe, Salvage, ITEM LIST, Shop. `--kiem` chỉ báo lệch | thoát 0 khi khớp |
| `node projects/game-moi/tools/kiem-book.mjs <file.md|thư mục>` | Cổng khuôn Doc thiết kế (`book/KHUON.md`): heading II.n và II.n.k liên tục, Tổng quan và Ngoài MVP, mermaid có chú thích Hình đúng số mục, tên tab có trong `tham-so/sheet.json`, văn phong, ID nội bộ, 120 tới 300 dòng, đếm LỆCH và CHỜ ẢNH | thoát 1 khi có lỗi |
| `node projects/game-moi/tools/gop-book.mjs [--book <thư mục>]` | Gộp `book/phan-1` rồi `phan-2` thành `book/ket-qua/book.md`: tiêu đề, mục lục 9 mục Phần II (thiếu file ghi "chưa viết"), đánh số hình xuyên suốt. Không sửa file nguồn | `book/ket-qua/book.md` |
| `node projects/game-moi/tools/xuat-book.mjs [--chrome <đường dẫn>]` | Gộp như trên, vẽ mỗi khối mermaid thành `book/hinh/so-do-NN.png` bằng Chrome headless, rồi pandoc ra `book/ket-qua/book.docx`. Lead kéo docx vào Drive, mở bằng Google Docs. Cần `tools/vendor/` (không commit): `curl -L -o tools/vendor/mermaid.min.js https://cdn.jsdelivr.net/npm/mermaid@10.9.1/dist/mermaid.min.js` và giải nén `https://github.com/jgm/pandoc/releases/download/3.1.11.1/pandoc-3.1.11.1-windows-x86_64.zip` vào `tools/vendor/` | `book/ket-qua/book.docx`, `book/hinh/so-do-*.png` |

## Validator bắt gì

| Nhóm kiểm | Luật | Nguồn đọc |
|---|---|---|
| ID | ID nhắc tới phải có trong file chủ, không trùng, có nhãn MVP hoặc Sau MVP | bảng định nghĩa của từng GDD |
| Tên | Tên riêng, tên loài khớp file chủ, không còn tên cũ | `cot-truyen.md`, `combat-driftlife.md` |
| Mã đã gỡ | Mã ở cột đầu bảng khung mục 8b (trừ hàng ghi "Giữ mã") không được dùng ngoài Lịch sử thay đổi | `gdd/00-khung-game.md` mục 8b, tự đọc |
| Từ đã bỏ | Từ ở cuối khung mục 10 không được dùng ngoài Lịch sử thay đổi và mục Không làm. Câu phủ định ("không có đơn đặt trước") cho qua | danh sách từ khung, mẫu bắt ở `TU_DA_BO` trong script |
| Mã quyết định | Mã D-, I-, P-GDM-, TBD-, R0x-, GD-chữ trích trong GDD phải có trong sổ. Số việc như GD-030 không kiểm | `config/DecisionRegister.csv`, `config/TBD-Register.csv` |
| Rời phiên | Câu nói rời hoặc mất kết nối giữa chuyến mà giữ nguyên đồ là trái C10 | khung C10 |
| Sản phẩm | Họ CGO có hàng ở bảng giá. Nếu `tram-va-cang.md` có bảng nhóm HC thì mỗi họ thuộc đúng một nhóm | `vat-pham.md`, `kinh-te-tien-trinh.md`, `tram-va-cang.md` |
| Khung | Mỗi luật K, C của khung được ít nhất một GDD nhắc | `gdd/00-khung-game.md` |
| Truyện, Hạng cảng | Vật truyện có ID, khe, mốc. Ngưỡng Hạng cảng nhắc ở nơi khác khớp bảng gốc | `cot-truyen.md`, `map.md`, `kinh-te-tien-trinh.md` |

- Thêm từ đã bỏ vào khung thì thêm một dòng vào `TU_DA_BO`, nếu quên validator báo lỗi cho gd-tech.
- Validator chỉ bắt mã và cụm chữ. Nó không hiểu nghĩa, nên 0 lỗi không thay cho gd-qa đọc GDD.
- "Khối", "kiện", "thùng" có nghĩa thường (Khối băng, sự kiện, thùng vỡ trên map) nên chỉ bắt cụm mang luật cũ. Câu lách khỏi các cụm đó vẫn lọt.

## Sim đã lưu trữ và file hết hiệu lực (đợt 14)

Lý do chung: các mô hình này tính theo Sơ cứu, Khối, đai dụng cụ, lưới, thùng và giờ giao thương khung Dave. Luật đã đổi theo gói 2026-12-22 và P-GDM-06, nên không trích số của chúng làm bằng chứng cân bằng.

| File | Trạng thái |
|---|---|
| `luu-tru/sim-chuyen.mjs`, `luu-tru/sim-ca-cang.mjs`, `luu-tru/sim-combat.mjs` cùng tham số và kết quả | Đã chuyển khỏi `tools/`, không chạy trong selftest. Chi tiết ở `luu-tru/README.md` |
| `luu-tru/sim/` (sim kinh tế, độ nhạy chuyến, ngân sách Oxy, bố cục map và các script phụ) | Chuyển khỏi `sim/` ngày 2026-12-23. Hết hiệu lực, không bảo đảm chạy được |
| `sim/vat-pham.mjs` | Ngừng dùng, chạy thì thoát ngay, không ghi gì. Bảng vật phẩm sửa thẳng trong GDD |
| `prototype/bay.html`, `prototype/ca-cang-dave.html` | Theo luật cũ, chỉ để xem lại cảm giác bay, không dùng để chốt luật |

Sim mới (chuyến, combat, giờ giao thương, kinh tế 30 ngày) viết theo Master Config, xem `gdd/he-thong/ky-thuat.md` mục 6.2.

## Sheet GDD

| Lệnh (chạy ở gốc repo) | Làm gì |
|---|---|
| `node projects/game-moi/tools/xuat-event-tracking.mjs` | Sinh `gdd/sheet/Event Tracking.tsv` từ bảng sự kiện của `ky-thuat.md` mục 2.4. Từ đợt 14 tab này lại sinh bằng lệnh, sửa ở GDD rồi chạy, không sửa tay TSV. Thêm `--kiem` để chỉ báo TSV có khớp GDD không |
| `node projects/game-moi/tools/kiem-de-doc.mjs [--tab "<Tab>"] [--tat-ca]` | Cổng Sheet dễ đọc: cột ID là số thứ tự, không còn mã trong chữ, không gạch dài, chấm phẩy, emoji, đường dẫn dài, dòng quá 300 ký tự. Thoát 1 khi có lỗi. Luật ở `briefs/dot8-gdd-de-doc.md` |
| `node projects/game-moi/tools/dinh-dang-sheet.mjs <ra.json> ["Tab1,Tab2"]` | Sinh lệnh định dạng mọi tab hoặc các tab chỉ định theo khuôn indie mục 2: dòng 1 tiêu đề gộp ngang, dòng 2 header, cột STT đậm căn giữa, thân Lexend 10, viền, gộp ô khối Task, cao dòng, màu tab. Tab nhiều mục (GAME STORY) kẻ khung riêng từng mục. Dán vào `update_spreadsheet` sau mỗi lần dán chữ hay thêm hàng |
| `node projects/game-moi/tools/doi-chieu-sheet.mjs` | So mọi `gdd/sheet/<Tab>.tsv` với tab cùng tên trên Sheet qua export CSV, in bảng ô lệch và hàng thừa. Thoát 1 khi có tab lệch |
| `node projects/game-moi/tools/doi-chieu-sheet.mjs --tab "Customer" --ra <file.md>` | Chỉ một tab, ghi kết quả ra file |
| `python -X utf8 -I projects/game-moi/tools/ban-do-tri-thuc/trich_sao.py` | Sinh lại `ban-do-tri-thuc/sao.json` (cây sao từ 11 GDD, trọng số và liên hệ chéo từ `graphify-out/graph.json`) và `ban-do-mot-file.html` (nhúng sẵn dữ liệu, nháy đúp mở thẳng). Chạy sau khi sửa GDD, làm mới graphify hoặc sửa `index.html` |
| `python -m http.server 8791` trong `ban-do-tri-thuc/`, mở `http://127.0.0.1:8791/` | Xem bản đồ sao ở máy (trang đọc `sao.json` nên không mở thẳng file được). Bản đăng: claude.ai/artifact/4Kji863AvcdJYsxHp9DpMt |

Không chạy `ux/xuat-sheet.mjs` và `qa/xuat-checklist-tsv.mjs`: hai script này còn khuôn cũ, chạy sẽ ghi đè bản đọc sửa tay của WIREFRAME, Tutorials và MVP Criteria Checklist. Ba tab này sửa thẳng trong TSV như các tab khác (2026-11-23).

Quy ước cho mọi vai: tên file TSV trùng tên tab, hàng 1 của TSV là header và ứng với hàng 2 của tab (hàng 1 là tiêu đề tab), xuống dòng trong ô ghi `\n`. gid các tab ở `tham-so/sheet.json`. Sheet phải chia sẻ bằng link (đọc không cần đăng nhập), nếu không thì dùng `/gdd-sheet-sync doi-chieu` qua trình duyệt.

## Codex trong game (GD-068)

| Lệnh (chạy ở gốc repo) | Làm gì |
|---|---|
| `node projects/game-moi/tools/sinh-codex.mjs --khung` | Ghi `codex/khung.tsv` (khoa, tab, loai, ten, ten_en, tom_tat_luat) từ TSV các tab, chỉ mục MVP, in số mục mỗi tab. gd-story đọc file này để viết lời |
| `node projects/game-moi/tools/sinh-codex.mjs` | Đọc `codex/loi.tsv` (khoa, loi), ghi 6 tab `codex/<Tab>.tsv` cột STT, Loại, Tên, Tên tiếng Anh, Lời trong game, Nguồn nhận, Công thức, Dùng cho, Ảnh. Chưa có `loi.tsv` thì cột lời để trống |
| `node projects/game-moi/tools/sinh-codex.mjs --kiem` | Thoát 1 khi thiếu lời, lời thừa khóa, lời quá 200 ký tự, có chữ số, gạch dài, chấm phẩy |

Khóa là ID của `ITEM LIST.json` và `Salvage.json`, các tab không có ID thì dùng tên đúng như TSV. Khóa chỉ ở `khung.tsv` và `loi.tsv`.
