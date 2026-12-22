# Đợt 15 game-moi: dán 23 tab bản mới lên Google Sheet GDD, làm song song (GD-086)

Lead, 2026-12-23: "Dán 23 tab bản mới đè lên Google Sheet GDD cho tôi giao nhiều phiên dán song song cho nhanh".
Sheet ID `1NayaWIuhGD9p3Czlff9sCubY610Ksye4bo97R_QqPdE`. Nguồn: `gdd/sheet/<Tab>.tsv`, đã qua cổng máy và QA. Mọi brief gửi trước ngày 23/12 hết hiệu lực.

## Ai dán tab nào

Chia theo chủ tab, có dời vài tab để các phiên xong gần cùng lúc.

| Phiên | Tab |
|---|---|
| gd-story | GAME STORY, OVERVIEW |
| gd-character | Player, Assets |
| gd-combat | Enemy, CORE LOOP |
| gd-items | ITEM LIST, Salvage |
| gd-world | Zone, Day, TRACKING |
| gd-quan | Customer, AUDIO ASSETS LIST |
| gd-economy | ECONOMIC, Shop, Upgrade, PROCESSING, Balance Sheet |
| gd-ux | WIREFRAME, Tutorials |
| gd-tech | Event Tracking, Recipe |
| gd-qa | MVP Criteria Checklist |

## Các bước cho từng tab

1. **Sao lưu.** Tải bản đang có trên Sheet về `luu-tru/sheet-truoc-dan-2026-12-23/<Tab>.csv` qua `https://docs.google.com/spreadsheets/d/<ID>/export?format=csv&gid=<gid>` (gid ở `tools/tham-so/sheet.json`). Chưa có bản sao lưu đủ hàng thì không ghi gì lên Sheet.
2. **Tìm chỗ sửa tay.** So bản sao lưu với `git show HEAD:./gdd/sheet/<Tab>.tsv`. Ô khác là ô có người sửa thẳng trên Sheet. Vẫn dán đè theo lời Lead, nhưng liệt kê các ô đó trong báo cáo. Hộp ghi chú (comment, note) không xóa.
3. **Ghi bằng connector Google Sheets.**
   - Đọc TSV bằng hàm `docTsv` trong `tools/doi-chieu-sheet.mjs`: nó đổi `\n` thành xuống dòng thật và hiểu ô bọc ngoặc kép.
   - Hủy gộp ô từ hàng 3 trở xuống trong bề rộng bảng trước khi ghi, vì ghi vào ô đang gộp thì mất chữ.
   - Ghi header vào hàng 2, dữ liệu từ hàng 3. Không đụng hàng 1. Riêng OVERVIEW bắt đầu từ hàng 1, chỉ ghi các ô khác nguồn, giữ nguyên gộp ô và màu.
   - Chữ ghi kiểu RAW, số thuần ghi kiểu số. Ô bắt đầu bằng `=IMAGE(` ghi kiểu công thức.
   - Bảng dài thì chia khúc, chép nguyên văn từng ô, không tóm tắt, không sửa chữ.
   - Hàng cũ thừa bên dưới trong bề rộng bảng thì xóa nội dung và viền. Cột ngoài bảng có chữ thì để nguyên và báo.
4. **Định dạng.** Trừ OVERVIEW, chạy ở gốc repo `tools/dinh-dang-sheet.mjs <ra.json> "<Tab>"`, rồi gửi JSON đó qua `update_spreadsheet`. File ra để ở thư mục tạm.
5. **Đối chiếu.** `tools/doi-chieu-sheet.mjs --tab "<Tab>"` phải ra KHỚP, 0 ô lệch, 0 hàng thừa. Chưa khớp thì sửa ô lệch rồi chạy lại.

## Giới hạn

- Chỉ ghi vào tab của mình. Không đụng Ref, List Tasks, Playtest Report, Bugs Report và các tab v0.1. Không chép nội dung tab Ref ra đâu.
- Không sửa TSV, GDD, config, tool. Thấy nguồn sai thì ghi vào báo cáo. Chỉ tạo file ở thư mục sao lưu và thư mục tạm.
- Không commit, không push, không đổi quyền chia sẻ của Sheet, không xóa hay đổi tên tab.
- 10 phiên dùng chung hạn mức connector: gộp nhiều ô vào một lệnh, bị báo quá hạn mức thì chờ một phút rồi gửi lại.
- Máy không có node. Chạy script: `ELECTRON_RUN_AS_NODE=1 "$HOME/AppData/Local/Programs/Microsoft VS Code/Code.exe" <script>`, trong Git Bash, từ `cd "$(git rev-parse --show-toplevel)"`. Dùng đường dẫn tương đối, vì có một thư mục "Tài liệu" trùng tên khác bảng mã.
- Không có connector hoặc bị từ chối quyền thì dừng, báo KẸT kèm nguyên văn lỗi. Không tìm đường khác.

## Báo cáo

`## Báo cáo cho GDM`, dòng đầu `GD-086 <vai> XONG` hoặc `KẸT`. Mỗi tab một dòng: số hàng, kết quả đối chiếu, các ô có người sửa tay bị đè, việc còn sót.
