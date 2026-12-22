# Kết quả QA: GD-085 game-moi - cập nhật GDD theo gói bàn giao 22/12

Kết luận: **ĐẠT** - không có lỗi Nặng, không thấy chỗ kẹt tiến trình, còn 2 lỗi Vừa (mỗi lỗi sửa một dòng) và 6 lỗi Nhẹ.
Môi trường: đọc tài liệu trong working tree nhánh `claude-g15`, chưa commit, ngày 2026-12-23. Kiểm bằng Bash (grep, awk). Không có build, không chạy sim.
Đường dẫn dưới đây tính từ `projects/game-moi/`.

## Theo tiêu chí hoàn thành

| # | Tiêu chí | Kết quả | Bằng chứng |
|---|---|---|---|
| 1 | Hàng LOCKED trong DecisionRegister có mặt đúng trong GDD | Đạt | 147 hàng LOCKED. 142 hàng được dẫn mã nguyên dạng trong khung, GDD hệ thống hoặc `so-hien-hanh.md`. D-TRADE-07, 27, 34 được dẫn dạng gộp ("D-TRADE-02, 07", "24, 27", "26, 33, 34"). R01-LOOP có nội dung, ghi dưới mã D-R01-01. GD-WORK-01 là quy tắc làm việc, không phải luật game. Không tìm thấy quyết định bị viết sai nghĩa ở các đoạn đã đọc |
| 2 | Nhãn đúng, số ngoài gói có nhãn PROPOSED | Đạt, còn lỗi nhãn | V1, N1, N2, N3 |
| 3 | Không mâu thuẫn chéo | Còn 2 chỗ lệch | V1, V2. Mốc C1.1 đến C1.9, cửa D2, TA02, phẩm cấp mẫu, hạng cảng 0, 70, 150, 300, 500, người cứu, bảng phím (trừ aim assist) khớp ở các chỗ đã đối chiếu |
| 4 | Không kẹt tiến trình chương 1 | Đạt | Đi C1.1 đến C1.9. Vật liệu sửa neo và Xưởng lấy được trước Thermal và Salvage Cutter. Bộ kích nguồn chỉ cần RES-101, 102, 104. Đơn tutorial được cấp nguyên liệu (P-GDM-13). D2 mở ở C1.8. Van bán ở Shop từ C1.8, Tally có nguồn từ cùng mốc. Scrapmaw hạ được chỉ bằng Plasma Tether |

Ghi chú: brief nhắc "C1.1 đến C1.12", còn repo chỉ có mốc C1.1 đến C1.9. Không file nào trong `gdd/` dùng C1.10 đến C1.12. Dãy C1-01 đến C1-19 trong gói là mã quyết định, không phải mốc truyện.

## Lỗi

| # | Mức | Nơi | Trích | Nguồn đúng | Cách sửa | Ai sửa |
|---|---|---|---|---|---|---|
| V1 | Vừa | `gdd/he-thong/combat-driftlife.md:50` và `gdd/he-thong/nguoi-choi.md:249` | "lệch tối đa 6 độ ... (REFERENCE)" so với "aim assist kéo nhẹ trong nón 15 độ" | `config/Master-Config-Specification.md:1112`: `AimAssistAngle` để null, nhãn TBD. Gói và `ReferenceValues.csv` không có số nào | Cả hai file ghi một giá trị chung là TBD, hoặc một số thử gắn PROPOSED và chỉ giữ ở một file | gd-combat, gd-character |
| V2 | Vừa | `gdd/he-thong/cot-truyen.md:333` | "BS-2 xong (hạ hoặc xua)" | `gdd/he-thong/map.md:331` "sau khi hạ BS-2", `combat-driftlife.md:332` chỉ tả một đường hạ, khung mục 10 (dòng 262) bỏ từ "xua boss" | Đổi điều kiện thành "BS-2 đã hạ", giữ ý nhánh khác ở câu hỏi mở dòng 884 | gd-story |
| N1 | Nhẹ | `gdd/he-thong/nguoi-choi.md:138, 520, 521, 524` | Số 12 giây, 5 giây, 4 Oxy đứng cạnh nhãn LOCKED D-EXP-06, 45, 23 | Mã LOCKED chỉ chốt cơ chế. `SuffocationDuration` 12 là REFERENCE (Master-Config dòng 465) | Thêm "số REFERENCE" sau nhãn | gd-character |
| N2 | Nhẹ | `gdd/he-thong/tram-va-cang.md:729` và `:328` | "Từ chối dịch vụ, bỏ phiên, tàu chưa đặt đơn bỏ đi, 0, LOCKED". G18 ghi "LOCKED D-TRADE-31" cho luật hàng chờ ngoài dock | Chỉ phần từ chối là LOCKED (D-TRADE-19). D-TRADE-31 chỉ chốt uy tín tăng giảm. `kinh-te-tien-trinh.md` mục 3.5 ghi đúng cách tách | Tách nhãn: phần còn lại PROPOSED hoặc REFERENCE | gd-quan |
| N3 | Nhẹ | `gdd/00-khung-game.md:84` và `gdd/he-thong/ux-ui.md:38, 39` | Ô "Không" bỏ qua pha Sáng nằm trong bảng mang nhãn "LOCKED R02-DAY". "LOCKED theo quy trình phòng", "LOCKED theo Art Direction" | Pha Sáng không bỏ qua là P-GDM-11, PROPOSED. Hai luật UX không có mã quyết định | Ghi (PROPOSED P-GDM-11) trong ô. Đổi hai nhãn UX thành quy tắc phòng, không dùng chữ LOCKED | GDM, gd-ux |
| N4 | Nhẹ | `gdd/he-thong/tram-va-cang.md:1131` | "Khung mục 4 ghi có" | Khung mục 4 hiện ghi Không | Đóng câu hỏi 9 hoặc sửa thành quá khứ | gd-quan |
| N5 | Nhẹ | `gdd/00-khung-game.md:312` | "không có đồng hồ thật (K23)" | K23 là tự lưu. Luật ngày là mục 4, K22 | Đổi mã dẫn thành "khung mục 4" | GDM |
| N6 | Nhẹ | `gdd/00-khung-game.md`, tab OVERVIEW | Không thấy ràng buộc thời gian phát triển 6 tháng | `nguon/goi-2212/The-Novent-R01-Game-Foundation.md:19`, người dùng xác nhận. Gói ghi "có thể cập nhật", không phải quyết định LOCKED | Thêm một dòng ở bảng ràng buộc | GDM |

## Rủi ro đã ghi trong GDD, không tính lỗi

| Việc | Nơi | Vì sao GDM nên nhìn |
|---|---|---|
| Người chơi nhanh có thể qua chương 1 mà chưa gặp Hull Repair và Diagnostics, trong khi cả bảy hoạt động là MVP (D-TRADE-16) | `tram-va-cang.md` mục B11 và câu hỏi 5 (TBD-28) | Cần Lead quyết trước khi build |
| Stasis Gun và Plasma Rifle thuộc MVP nhưng chưa có nguồn nhận cụ thể | `vat-pham.md:129` (TBD-C1-05) | Không chặn mốc nào, nhưng người chơi có thể không bao giờ cầm được |

## Bỏ qua / không chạy được

| Phần | Vì sao |
|---|---|
| Đối chiếu nghĩa từng dòng cho cả 147 quyết định | Đã kiểm có mặt bằng máy cho đủ 147. Kiểm nghĩa bằng cách đọc các đoạn luật liên quan, không lập bảng từng dòng |
| `tram-va-cang.md` Phần C và mục 6 đến 9, thân `ho-so-nhan-vat.md`, `do-sau-thi-giac.md`, `master-config.md`, phần sau của `map.md`, `cot-truyen.md`, `ux-ui.md` | Chỉ soát bằng grep, chưa đọc trọn |
| Các tab Sheet TSV | Chỉ grep mã nội bộ, gạch dài và vài số chính. Không đối chiếu từng ô |
| `validate-gdd.mjs`, sim, build | Không chạy. Brief chỉ yêu cầu soát tài liệu, chưa có sim theo luật mới |
