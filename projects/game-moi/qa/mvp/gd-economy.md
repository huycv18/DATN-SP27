# GD-083: gd-economy chấm tiêu chí MVP hàng 8, 9, 22, 135 và soát sim kinh tế sau đợt 12

Người chấm: gd-economy, 2026-12-23, nhánh `claude-g15`, HEAD `1e196b6`. Đường dẫn tính từ `projects/game-moi/`.

**Kết luận:** 4 trên 4 hàng THIẾT KẾ ĐẠT. Đợt 12 không làm cũ số nào của 4 hàng này. Không cần cài Python để chạy lại sim kinh tế vì đợt 12.

## 1. Bảng chấm

| STT | Tên | Kết quả | Bằng chứng | Việc còn lại |
|---|---|---|---|---|
| 8 | Chương 1 dài | THIẾT KẾ ĐẠT | Một người, kịch bản trung bình: 1,77 giờ, đóng ngày 8 (`gdd/he-thong/kinh-te-tien-trinh.md` khối `moc-chuong` mục 8.1, `sim/economy/ket-qua.json`). Mục tiêu 1,5 đến 2 giờ, đo ở một người, kịch bản trung bình theo khung mục 9. Số in ngày 2026-11-23, đầu vào không đổi tới nay (mục 2) | Không chặn. Người chơi thật chờ build (event `chuong_xong`). Rủi ro ở mục 4 |
| 9 | Tally là tiền duy nhất | THIẾT KẾ ĐẠT | `gdd/00-khung-game.md:156` (K18), `gdd/he-thong/kinh-te-tien-trinh.md:37` và luật 2 ngay dưới. Script 3 quét 52 file trong `gdd`, `strings`, `book`, `wiki` theo 21 từ khóa tiền và XP: mọi kết quả là câu cấm, định nghĩa Tally, tên âm thanh "tiếng xu", chữ "lên cấp" của trang bị, hoặc bảng so với Dave the Diver. Không có loại tiền khác | Không. Luật 2 chặt hơn tiêu chí: Tally chỉ đến từ giờ giao thương |
| 22 | Ngày sớm nhất xong chuỗi mốc | THIẾT KẾ ĐẠT | Sàn 7, 5, 8, 3, 3 ở `cot-truyen.md` mục 5 khớp `san_ngay_truyen` trong `sim/economy/tham-so.json`. Sim chặn cứng: `sim/economy/sim-kinh-te.py:412`. Bảng `moc-chuong`: chương 1 đóng ngày 7 với 2 tới 4 người ở cả 3 kịch bản, ngày 8 (trung bình, tốt) và 9 (tệ) với một người | Không cho MVP. Sàn là đầu vào của sim, nên sim không tự chứng minh chuỗi mốc cần 7 ngày. Phần đó là bảng tính tay của gd-story. Lệch ở chương 4, xem mục 4 |
| 135 | Giá thùng chương 1 | THIẾT KẾ ĐẠT | Script 2 tính lại từ GTĐ trong `vat-pham.md`: 37 giá (26 kiện, 11 lồng) khớp công thức, bảng 3.1 và `gdd/sheet/Shop.tsv`, 0 lệch. MVP: phế liệu 42, cáp 40, quặng 40, băng 42, mô sinh học 54, nước tinh khiết 64, đồ Trái Đất 76, đặc sản Vành đai ngoài 80. Lồng Driftmoth 65, Skitter Ray 75, Sting Krill 55. Hệ số 5 bậc khớp `tham-so.json` | Không. Lồng Arc Eel 400 nằm ngoài khoảng 55 đến 75, nhưng bắt sống Arc Eel là Sau MVP nên không tính |

## 2. Sim kinh tế có cũ sau đợt 12 không

**Không, với mọi số về thời lượng, ngày, giá và Tally một giờ giao thương.** Chỉ 1 ô tham khảo lệch 0,14%.

Đợt 12 đổi gì: Sơ cứu thay "Oxy thoát ngạt 30" bằng nửa Oxy người cứu, cộng 3 giây giữ F (`tools/sim-chuyen.mjs`, `tools/tham-so/chuyen.json`). Nhánh code này chỉ chạy khi có đồng đội, nên số một người giữ nguyên.

Script 1 đọc `sim-chuyen.md` trước và sau đợt 12 bằng đúng regex của `sim-kinh-te.py`:

| Sim kinh tế đọc | Dùng vào đâu | Số ô | Ô đổi |
|---|---|---|---|
| Phút và GTĐ một chuyến, trung bình, một người (`TECH`) | Mô hình chính, ngân sách, mọi giá mua | 5 chương | 0 |
| Mỗi người so với một mình, trung bình (`MOI_NGUOI`) | Mô hình co-op | 20 | 0 |
| GTĐ mỗi người theo kịch bản và số người (`TRIP`) | Chỉ hai bảng tham khảo `tally-ca`, `kho-thung` | 60 | 16, chỉ ở 2 tới 4 người |

Ô `TRIP` đổi nhiều nhất là chương 3, kịch bản tệ:

| Số người | Trước | Sau | Lệch |
|---|---|---|---|
| 2 | 619,8 | 630,0 | +1,65% |
| 3 | 628,2 | 638,6 | +1,66% |
| 4 | 623,0 | 629,6 | +1,06% |

Hai bảng đó chỉ dùng chương 1 (đủ 3 kịch bản) và chương 2 tới 5 kịch bản trung bình, nên các ô trên không vào bảng nào. Script 3 tính lại hai bảng:

| Bảng | Kết quả với số mới |
|---|---|
| `kho-thung` | 28 ô, 0 ô đổi sau làm tròn. Tính bằng số cũ thì ra đúng bản đã in |
| `tally-ca` | 1 ô đổi: tệ, 3 người, "Hai chuyến đầy túi" 6617 thành khoảng 6626. Cột phần trăm vẫn 48% |

Đầu vào khác từ lần chạy sim kinh tế (commit `8957aa8`, 2026-11-23) tới nay:

| Đầu vào | Thay đổi |
|---|---|
| 5 bảng ITEM, REPAIR, NODE, SPECIES, UPG của `vat-pham.md` | Chỉ đổi tên vùng, 0 dòng lệch số |
| `sim-ca-cang.md` | Không đổi |
| `sim/economy/tham-so.json` | Chỉ đổi tên và chữ |

GDD kinh tế khớp `ket-qua.json`: 24 khối và 100 biến, 0 lệch.

## 3. Có cần chạy lại sim-kinh-te.py không

**Không cần vì đợt 12.** Chưa chạy lại được, kết luận trên dựa vào so đầu vào và tính lại hai bảng bị chạm. Hướng lệch dự kiến nếu chạy: thời lượng, ngày, giá đứng yên vì cùng seed và cùng đầu vào, chỉ ô 6617 ở trên nhích lên.

Cần Python khi có một trong các việc sau:
- Đổi số trong `tham-so.json`, GTĐ trong `vat-pham.md`, hoặc `TECH`, `MOI_NGUOI` của sim chuyến đổi.
- Muốn chạy đủ cổng `--selftest` và `--ghi` của mục 8.7 trước khi đóng băng số cho dev. Việc này làm được ở máy công ty.

## 4. Rủi ro và đề xuất, không chặn MVP

| Điểm | Số | Đề xuất |
|---|---|---|
| Kịch bản tệ, một người, chương 1 quá dài | 2,37 giờ, quá trần 2 giờ 18%, tức quá cả mức lệch 15% (2,3 giờ) | Giữ số. Tiêu chí đo ở kịch bản trung bình. Theo dõi ở playtest: người mới có thể gần kịch bản tệ hơn |
| Sim chương 4 không chạm sàn 3 ngày | Nhanh nhất là 4 ngày, vì sim chỉ cho 1 chuyến map nhánh mỗi ngày trong khi luật 14 và K22 cho 2, chương 4 cần 4 chuyến | Sau MVP. Lần chạy sim sau thì cho 2 chuyến nhánh mỗi ngày rồi đo lại chương 4. Chương 1 chỉ cần 2 chuyến trong 7 ngày nên không bị chạm |
| Người cứu mất nửa Oxy | Sim chuyến chưa mô phỏng phần mất của người cứu, sim kinh tế dùng hệ số ngạt co-op riêng 0,5 `[GIẢ ĐỊNH]` | Đo ở build co-op 2 người. Không ảnh hưởng hàng 8 vì hàng đó đo một người |

## 5. Cách kiểm lại

Script và hai file cũ để so nằm ở thư mục ghi chú chung, `gd-economy-kiem/`. Chạy từ `projects/game-moi/` bằng Node của VS Code, chỉ đọc, không ghi file:

| Script | Tham số |
|---|---|
| `1-so-o-sim-kinh-te-doc.mjs` | `sc-old.md`, `tools/ket-qua/sim-chuyen.md`, `vp-old.md`, `gdd/he-thong/vat-pham.md` |
| `2-gia-va-gdd.mjs` | Không |
| `3-tinh-lai-hai-bang.mjs` | `sc-old.md`, `tools/ket-qua/sim-chuyen.md` |

`sc-old.md` lấy từ `1e196b6~1`, `vp-old.md` lấy từ `8957aa8`.

## 6. File khác đã sửa

`gdd/he-thong/kinh-te-tien-trinh.md:19`: thêm dấu chấm thiếu giữa "cộng 10 Tally" và "Sim đo tip". Không đổi luật hay số.
