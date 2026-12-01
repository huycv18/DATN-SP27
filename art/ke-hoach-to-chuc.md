# Tổ chức phần art - The Novent

Ngày 2026-12-01. Người đọc chính: CPO art. Đây là đề xuất, chưa phải luật. Luật art nằm ở `art/art-style-chung.md`, quyết định của Lead nằm ở `projects/game-moi/DECISIONS.md`.

Giả định: nhóm có 1 Artist 2D, không có người làm 3D (`CLAUDE.md`). Art làm trên nhánh `feature/artist`. Repo chưa có mốc ngày cho art.

## 1. Kết luận

Tiết kiệm nhất là làm ba việc, theo thứ tự:

1. Chốt hai câu Lead đang treo (camera, nhân vật 3D) trước khi vẽ thêm style frame và kit. Hai câu này quyết định số hình phải vẽ.
2. Đưa binary ra khỏi việc làm trực tiếp trên git, dọn bản thử. Art đang chiếm 368 MB nhưng chỉ 22 file được git theo dõi.
3. Giữ tổ chức ở mức một artist, một phiên AI mỏng, script kiểm. Không dựng bộ 8 vai `iartgame`. Với một người, mỗi vai thêm là thêm phiên, thêm lượt đọc chéo và thêm token.

## 2. Hiện trạng

| Mục | Số liệu | Nguồn |
|---|---|---|
| Asset trong tab Assets | 96 dòng: 66 MVP, 30 Sau MVP | `projects/game-moi/gdd/sheet/Assets.tsv` |
| Asset MVP ưu tiên Highest hoặc High | 52 (27 Highest, 25 High) | cùng file |
| Nhân vật chính | 25 clip x 3 hướng = 75 bộ hình, 21 biến thể đồ, 4 skin | `art/de-xuat-toi-uu-art.md` |
| Icon | 155 | `art/huong-dan-concept-tong-the.md` |
| File ảnh và PSB trong `art/` | 237 | đếm trong thư mục |
| File log và prompt sinh ảnh | 120 | đếm trong thư mục |
| Dung lượng `art/` | 368 MB | `du` |
| File art được git theo dõi | 22 | `git ls-files art` |
| Thư mục trong `art/C/` | 11. Lộ trình 10 phần chưa có `11-vu-khi-trang-bi` | `art/C/`, `art/huong-dan-concept-tong-the.md` |

## 3. Việc chặn, xử lý trước

| # | Việc | Vì sao chặn | Đề xuất |
|---|---|---|---|
| 1 | Camera: artist vẽ isometric (`art-style-chung.md` mục 9). Lead đã chốt top-down 45 độ không xoay (DECISIONS 2026-11-23) | Đổi camera thì làm lại spec camera, bố cục trạm UI-10, cảng UI-40, kit môi trường và số hướng nhân vật | Gửi Lead một tin kèm bảng so sánh số hình. Chưa có trả lời thì không vẽ tiếp style frame 02 và kit 06 |
| 2 | Nhân vật chính và boss 3D: artist đề xuất, Lead đã chốt "không có model 3D" (2026-11-23) | 3D bỏ được 75 bộ hình nhưng cần người dựng, rig 3D, và cả cảnh đổi sang đèn 3D | Không có người 3D thì chọn rig 2D (phương án C trong `de-xuat-toi-uu-art.md`). Gửi cùng tin với câu 1 |
| 3 | Binary trong git: 368 MB, chưa có `.gitattributes` | Mỗi PNG được commit vào lịch sử vĩnh viễn. Hai máy không gộp được file PSB khi cùng sửa | Chọn phương án ở mục 5 |
| 4 | Lộ trình 10 phần thiếu `11-vu-khi-trang-bi` (52 file) | Chưa rõ thư mục này thuộc lô nào | Đối chiếu với `Assets.tsv`, xếp vào đúng ưu tiên |

## 4. Vai và tổ chức

| Vai | Ai | Làm gì | Khi nào | Model |
|---|---|---|---|---|
| CPO art | Bạn | Chốt ưu tiên, gom câu hỏi gửi Lead, duyệt từng lô, quyết cắt phạm vi | Mỗi lô một lần | - |
| Artist 2D | Artist | Vẽ moodboard, style frame, nhân vật, kit, icon, texture VFX | Hằng ngày | - |
| Phiên art | Một phiên Claude mỏng | Viết brief, README từng phần, bảng việc, đối chiếu lô với GDD | Khi có việc | Sonnet |
| Script kiểm | `dem-*.mjs`, `kiem-mau.py`, `kiem-sf1.py` | Đếm file, kiểm tương phản, đúng kích thước 1920x1080, đủ file trong thư mục | Mỗi lần nộp lô | Không tốn token |
| Phòng GD | gd-character, gd-world, gd-items, gd-quan | Giữ luật và tab Sheet. Tab Assets do GDM giữ phần yêu cầu, art thuộc người làm art | Khi lô đổi yêu cầu | Theo phòng |

Quy tắc đi kèm:

- AI không vẽ asset cuối trong game. Tạo ảnh bằng AI chỉ dùng cho moodboard và thử ý (`de-xuat-toi-uu-art.md` mục 5).
- Phiên art không đọc cả thư mục 368 MB mỗi lần. Đọc README từng phần và manifest của lô.
- Mỗi lô có một trang liệt kê thứ Lead cần chọn hoặc duyệt, theo mẫu trong `huong-dan-concept-tong-the.md` mục 3.

## 5. Quản lý file: dung lượng và đồng bộ

Chọn một trong hai phương án cho binary:

| Phương án | Ưu | Nhược | Hợp khi |
|---|---|---|---|
| A. Binary để ngoài git, lưu Google Drive. Git giữ md, script, manifest và file đã chốt nhỏ | Repo nhẹ, lịch sử không phình | Tự đồng bộ Drive. Phiên Claude không đọc trực tiếp ảnh trong repo | Repo public và art chưa công bố |
| B. Git LFS cho `*.png`, `*.webp`, `*.psb`, `*.jpg` trong `art/` | Giữ nguyên quy trình hiện tại, hai máy đồng bộ qua git | Mỗi máy phải cài LFS. Tốn quota LFS | Repo private và cần cả hai máy làm trực tiếp |

`CLAUDE.md` ghi repo public từ 2026-11-19. Chưa xác nhận được (máy này chưa có `gh`). Cần kiểm trên GitHub trước khi chọn.

Áp dụng cho mọi phương án:

- Bản thử gom vào `art/_thu/` theo từng phần, và thư mục này không đưa vào git. Gồm `sf1-ai-thu`, `sf2-ai-thu`, `ghep-*`, `phac-thao-style` (có ở 6 phần), `gpt-buong-*` v1 tới v4.
- Thêm `art/_thu/` và `*.log` vào `.gitignore`. Chưa làm, chờ CPO đồng ý.
- Mỗi lô chốt commit một lần, chỉ gồm file đã duyệt.
- File PSB chỉ một máy sửa tại một thời điểm. README phần ghi máy đang giữ.

## 6. Lộ trình theo lô

Lô 1 cũ trong `huong-dan-concept-tong-the.md` có một chỗ sai: turnaround nhân vật phụ thuộc số hướng, mà số hướng phụ thuộc camera. Tách lại như sau.

| Lô | Nội dung | Chờ gì | Gate kiểm |
|---|---|---|---|
| 1a | Bảng màu (`C/04`), moodboard tham chiếu trạm và cảng (`C/01`), icon mẫu mỗi nhóm (`C/09`) | Không chờ gì | `kiem-mau.py`, `dem-*.mjs` |
| 1b | Silhouette, bảng biểu cảm nhân vật chính, Tikko, Driftmoth, Sting Krill, Scrapmaw (`C/05`, `C/07`) | Không chờ camera. Silhouette chốt trước, turnaround chờ | Đọc được ở 72 px mỗi u. Đen trắng tách nền |
| 2 | Style frame 4 khung 1920x1080 (`C/02`), turnaround 3 hướng hoặc số hướng đã chọn | Lead trả lời camera và 3D | `kiem-sf1.py`, Lead duyệt |
| 3 | Kit môi trường (`C/06`), đủ clip nhân vật, 155 icon, texture VFX (`C/10`), `C/11` | Lô 2 được duyệt | Script đếm, gd-qa đối chiếu Assets |
| Sau MVP | 30 asset Low | Lead mở phạm vi | Chỉ ghi backlog, không vẽ |

## 7. Tiết kiệm công, không giảm độ đẹp

Lấy từ `de-xuat-toi-uu-art.md`, đã được tóm lại đây để phiên art khỏi đọc lại:

- Ánh sáng do engine làm. Artist chỉ thêm normal map và emissive.
- Vẽ một lần, dùng nhiều lần: kit mảnh ghép, decal, texture lặp.
- Đổi màu thay vì vẽ mới: biến thể Driftlife, tàu, skin co-op, bậc hiếm.
- Chi tiết đặt đúng chỗ: dày ở nhân vật và vật tương tác, trơn ở sàn và tường xa.
- VFX dùng engine, artist chỉ vẽ texture dùng chung.

Không cắt: silhouette và biểu cảm nhân vật, Driftlife phát sáng, báo trước đòn, trạm ấm dần khi sửa khoang.

## 8. Rủi ro

| Rủi ro | Dấu hiệu | Phòng |
|---|---|---|
| Lead chưa trả lời camera | Style frame 02 chờ quá một lô | Không vẽ tiếp isometric đến khi có trả lời. Lô 1a và 1b vẫn chạy |
| Repo public chứa art chưa công bố | Chưa xác nhận visibility | Kiểm trên GitHub, chọn phương án A nếu public |
| Hai máy cùng sửa binary | Conflict PSB khi merge | Mục 5, một máy giữ một file tại một lúc |
| Phiên AI tốn token vì đọc cả thư mục | Phiên đọc hàng trăm file ảnh | README và manifest, không đọc ảnh nếu không cần |
| Chưa có mốc ngày | Không xếp được lịch lô | CPO cho mốc |

## 9. Cần CPO quyết

1. Gửi Lead tin hai câu (camera, 3D) kèm bảng số hình. Đề xuất gửi ngay, và chọn rig 2D nếu không có người 3D.
2. Chọn phương án A hoặc B ở mục 5, sau khi xác nhận repo public hay private.
3. Mốc ngày cho art, để xếp lô.

Chưa làm: chưa đổi `.gitignore`, chưa chuyển file, chưa commit.
