# GD-083 - gd-story chấm hàng 10 tới 21 (cốt truyện)

Ngày 2026-12-23, nhánh `claude-g15`, bản file trong thư mục làm việc (chưa commit gì). Đường dẫn tính từ `projects/game-moi/`. Không sửa GDD, TSV hay sim nào.

| Kết quả | Số hàng | Hàng |
|---|---|---|
| THIẾT KẾ ĐẠT | 5 | 10, 11, 12, 13, 14 |
| CHỜ BUILD | 3 | 17, 20, 21 |
| THIẾU | 4 | 15, 16, 18, 19 |

| STT | Tên | Kết quả | Bằng chứng | Việc còn lại |
|---|---|---|---|---|
| 10 | Solace chỉ là mồi | THIẾT KẾ ĐẠT | `gdd/he-thong/cot-truyen.md:58`, `:78`, `:264`. `gdd/00-khung-game.md:13`, `gdd/sheet/GAME STORY.tsv:119`, `gdd/sheet/OVERVIEW.tsv:33`. Các chỗ viết "tới Solace" đều là niềm tin hoặc mục tiêu của nhân vật trước chương 4, kết game đi tới tọa độ do Sevra trao (`cot-truyen.md` mốc C5.6 tới C5.8) | Không |
| 11 | Mốc và vật truyện mỗi chương | THIẾT KẾ ĐẠT | Đếm bằng `awk` trên bảng mục 2.5: mốc 9, 8, 8, 7, 8. Vật truyện 4, 6, 6, 5, 2. `tools/validate-gdd.mjs` in "Lỗi: 0", gồm kiểm khe vật truyện có trong `map.md` | Không |
| 12 | Vật truyện đủ khe và mốc | THIẾT KẾ ĐẠT | `ELECTRON_RUN_AS_NODE=1 Code.exe tools/validate-gdd.mjs`: "Đọc 10 file, 391 ID định nghĩa. Lỗi: 0". Luật kiểm 12 (`tools/validate-gdd.mjs:258-285`): có ID STY, khe có trên map, mốc hiện có định nghĩa | Validator chạy trên GDD. Kiểm lại trên dữ liệu game khi gd-tech xuất data |
| 13 | Quest người vớt | THIẾT KẾ ĐẠT | `cot-truyen.md:326-327` (Ingrid: xưởng KH05. Linh: KH06 và KH07), mốc C1.7 `:302` đòi cả hai khoang. `gdd/he-thong/tram-va-cang.md:117` (luật 15). `gdd/00-khung-game.md:148` (K12) | Không |
| 14 | Không còn tên cũ | THIẾT KẾ ĐẠT | Tìm `Hollower`, `Sundering` trong `gdd/00-khung-game.md`, `gdd/he-thong/*.md`, `gdd/sheet/*.tsv`, `strings/strings.tsv`, bỏ mục lịch sử, câu hỏi mở, tên game, lệch khỏi tham chiếu: 0 kết quả | Thư mục `story/` còn bản nháp cũ có tên cũ, không phải GDD |
| 15 | Giới hạn thoại | THIẾU | Phần đã có đạt: 39 câu `VO_` dài nhất 62 ký tự (hộp thoại, trần 80), 24 dòng `SO_` dài nhất 58 (trần 60), 5 thẻ chương dài nhất 22 (trần 40), 0 chữ số. Phần thiếu: GDD chưa có bảng chuỗi thoại của chương 1, `cot-truyen.md` mục 13 ghi "Đây là câu mẫu để giữ giọng, chưa phải bảng chuỗi của game", `strings/strings.tsv` chỉ có khuôn `story.box`, `story.radio`, `story.bubble`, `story.line` (dòng 185-187, 198) | gd-story viết bảng chuỗi thoại MVP: cảnh các mốc C1.1 tới C1.9, cảnh đánh thức Ingrid và Linh, lời radio (C1.1, cửa D1), lời theo trạng thái 4 biến thể (luật 14), lời Tikko ở cảng (luật 15), lời bong bóng C1.8. Sau đó đếm lại |
| 16 | Thoại đúng số người tỉnh dậy | THIẾU | Câu mẫu và dòng Sổ tay hiện có không gọi số người (2 kết quả máy bắt là "các người" ở `VO_SER_02`, `VO_SER_03`, Daskel nói về loài người, đúng). Cảnh tỉnh dậy có biến thể 1, 2-3, 4 người (`cot-truyen.md` mục 2.7). Cùng lỗ hổng hàng 15: lời chương 1 chưa viết nên chưa chấm được "không câu nào sai" | Đi cùng bảng chuỗi ở hàng 15. `VO_ING_02` ("Trừ người", ngữ cảnh nhìn buồng tắt) phải gắn nơi phát ở Station Cinder, vì 4 người thì Ember không có buồng tắt (biên 11) |
| 17 | Che tên người nói | CHỜ BUILD | Giọng đủ để thử: bảng từ khóa và `VO_ING_01-03`, `VO_LIN_01-03` ở `cot-truyen.md` mục 13 | Không cần build, cần người đọc ngoài phòng: đưa 6 câu che tên cùng mô tả người vớt, mỗi người vớt đúng từ 2 trên 3 |
| 18 | Sổ tay chương 1 | THIẾU | Có 9 dòng tóm tắt `SO_C1_1_TT` tới `SO_C1_9_TT` và mục tiêu C1.2 tới C1.9. Sau khi C1.9 xong không có dòng mục tiêu: mốc kế tiếp C2.1 là `Sau MVP`, dòng chương 2 tới 5 "viết khi dựng chương đó" (mục 13). Trái `cot-truyen.md` luật 10 và tiêu chí "luôn có một dòng mục tiêu" | Lead hoặc GDM chốt bản MVP làm gì sau C1.9. Đề xuất: thêm một dòng mục tiêu chỉ dùng cho bản MVP, ví dụ `SO_MVP_MT` "Hết phần chơi thử. Trạm vẫn mở để chơi tiếp." (dưới 60 ký tự, không chạm nội dung Sau MVP) |
| 19 | Biết việc kế tiếp | THIẾU | `cot-truyen.md:897` đo sau C1.9, nhưng ở MVP không có việc kế tiếp nào được định nghĩa (cùng nguyên nhân hàng 18). Người chơi thử không có đáp án đúng để nói | Chốt hàng 18 rồi đổi tiêu chí theo một trong hai: (a) đo ngay trước C1.9, sau mốc C1.7 hoặc C1.8, (b) giữ sau C1.9 và đáp án là dòng hết phần chơi thử. Đề xuất (a), vì đo được việc người chơi có đọc được hướng đi hay không |
| 20 | Bị kéo về khi đang kéo buồng | CHỜ BUILD | Luật khớp: `cot-truyen.md:162` (luật 5), `:746` (biên 2), `:757` (biên 13), `gdd/he-thong/nguoi-choi.md:355` (gd-character sửa ngày 2026-12-23, trước đó ghi buồng nằm lại chỗ thả) | Dev cần build có Station Cinder, buồng của Ingrid kéo được và ép được trạng thái bị kéo về. `vat-pham.md:37` ("điểm cũ") nên được gd-items làm rõ, không chặn |
| 21 | Mốc và manh mối khi co-op | CHỜ BUILD | Luật đủ: `cot-truyen.md` luật 4 (ghi Sổ tay cả nhóm), luật 19 (mỗi người xem mỗi cảnh nhiều nhất một lần), mục 2.2 và 11. `ux-ui.md:156` Sổ tay chung của nhóm | Dev cần build 2 máy có Station Cinder, vật `STY-101` nhặt được, Sổ tay UI-19 đồng bộ |

## Phản biện

- Hàng 15, 16: cột Status trong TSV dễ bị hiểu là chỉ chờ chạy script. Thực tế toàn bộ lời chương 1 chưa viết, đây là việc nội dung còn lại lớn nhất của hệ thống cốt truyện cho MVP và dev cần nó trước khi dựng hộp thoại. Đề xuất GDM mở task riêng.
- Hàng 18, 19: MVP dừng ở chương 1 nhưng luật 10 hứa "luôn biết việc kế tiếp". Cần một điểm kết bản MVP, đây là quyết định phạm vi.
