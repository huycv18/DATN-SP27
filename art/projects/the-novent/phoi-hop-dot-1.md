# Phối hợp đợt 1 - 7 phiên Artist chạy song song (slug: the-novent)

Art Leader, 2026-12-23. Lead yêu cầu Art Leader không tự vẽ, chỉ điều phối các phiên làm nhiều asset song song. Mỗi phiên đọc file này trước, rồi đọc brief của mình.

## 1. Ai làm gì

| Phiên | Việc | Brief | Thư mục được ghi, không ghi chỗ khác |
|---|---|---|---|
| `art-niamh` | ART-16 hoàn thiện tranh Niamh | `projects/the-novent/brief-art-16-niamh.md` | `C/05-nhan-vat/art-16/` |
| `art-viet` | **ART-18 Việt đồ trạm, rồi ART-20 Việt EVA** | `projects/the-novent/brief-art-18-20-viet.md` | `C/05-nhan-vat/art-18/`, `C/05-nhan-vat/art-20/` |
| `art-niamh-eva` | **ART-19 Niamh EVA, chân dung** | `projects/the-novent/brief-art-19-niamh-eva.md` | `C/05-nhan-vat/art-19/` |
| `art-canh-mau` | ART-15 cảnh thử style | `projects/the-novent/brief-art-15-thu-style.md` | `C/02-style-frame/art-15/` |
| `art-trang-bi` | ART-01 6 trang bị, Bộ kích nguồn, phần bóng đen | `projects/the-novent/brief-art-01-trang-bi.md` | `C/11-vu-khi-trang-bi/art-01/` |
| `art-scrapmaw` | ART-02 Scrapmaw, phần phác | `projects/the-novent/brief-art-02-scrapmaw.md` | `C/07-driftlife-boss/art-02/` |
| `art-bai-vo` | **ART-17 ba hình thử, làm trước** | `projects/the-novent/brief-art-17-ba-hinh-thu.md` | `C/06-moi-truong/art-17/` |
| `art-bai-vo` | ART-03 kit bãi vỡ và lớp sâu, phần khối, làm sau | `projects/the-novent/brief-art-03-bai-vo.md` | `C/06-moi-truong/art-03/` |

Mọi phiên làm vai `art-concept`: đọc `.claude/agents/_art-protocol.md`, `.claude/agents/art-concept.md`, `CLAUDE.md` mục 0, `projects/the-novent/style-guide.md`.

**Lead 2026-12-23: nhân vật làm trước.** Bốn phiên nhân vật (`art-niamh`, `art-viet`, `art-niamh-eva`, `art-canh-mau`) là đường găng, theo `projects/the-novent/style-nhan-vat.md`. ART-01, ART-02, ART-17 làm nốt phần đang dở rồi dừng. ART-03 tạm dừng.

## 2. Luật chung

- Không sửa `production/BACKLOG.md`, `production/DECISIONS.md`, `style-guide.md`, brief, GDD. Thấy sai thì ghi vào báo cáo.
- Không commit, không push, không xóa file không phải mình tạo. Phiên khác đang sửa file ở cùng bản checkout này.
- **Không gửi tranh hay nội dung dự án ra dịch vụ ngoài** (Canva, Figma, Vercel, web sinh ảnh). Lead chưa chọn công cụ sinh ảnh. Vẽ bằng bộ ArtCraft ngay trên máy (Lead chỉ định 2026-12-23), xem `tools/ve-bang-artcraft.md`.
- Board style của Lead chỉ được xem, không chép hình, không đồ lại, không đưa vào repo: `C:/Users/AHy/AppData/Local/Temp/claude/s/435069398445/scratchpad/pur/` (`images-12` Niamh, `images-13` cảnh). Mất file thì theo style guide.
- Tự xem ảnh mình vẽ ở cỡ thật rồi sửa, ít nhất 2 vòng. Còn xấu thì ghi thẳng còn xấu ở đâu.
- Đọc GDD: gốc repo là thư mục cha của `art/`.

## 3. Cách vẽ và xuất ảnh trên laptop G15

Máy không có Python, Node, Codex CLI. Cách đã chạy thử 2026-12-23, khoảng 2 giây một ảnh:

**Từ 2026-12-23 vẽ theo `tools/ve-bang-artcraft.md`. Các bước 1, 2 dưới đây là cách cũ, chỉ dùng khi ArtCraft không làm được.**

1. Viết SVG hoặc HTML có canvas vào scratchpad của phiên. Sửa trên tranh có sẵn thì chép PNG vào cùng chỗ, vẽ `<img>` hoặc `drawImage` rồi phủ path lên.
2. Xuất: `powershell -NoProfile -ExecutionPolicy Bypass -File tools/xuat-anh.ps1 -Html a.html -Png a.png -W 1920 -H 1080`. Nền trong suốt nếu trang không tô nền. Xóa PNG cũ do mình tạo trước khi xuất lại, script chờ file mới hiện ra.
3. Xem ảnh bằng Read ở scratchpad, đạt thì chép PNG và file SVG hoặc HTML nguồn vào thư mục của việc.
4. Đường dẫn có chữ "Tài liệu" hai kiểu mã Unicode nên Read, Write, Edit thẳng vào repo hay lỗi. Dùng Bash: `cd "$(git rev-parse --show-toplevel)/art"` rồi `cp`, heredoc.
5. Đo màu, ảnh xám, thu nhỏ: `getImageData` trong canvas, hoặc PowerShell `System.Drawing`. `asset_gate.py` không chạy được ở máy này, ghi "chưa chạy" trong báo cáo.

## 4. Báo cáo

Kết thúc bằng khối `## Báo cáo cho Art Leader` theo `_art-protocol.md`. Art Leader mở ảnh kiểm, gọi `art-critic` chấm, rồi trình Nguyễn Anh Thơ và Lead.
