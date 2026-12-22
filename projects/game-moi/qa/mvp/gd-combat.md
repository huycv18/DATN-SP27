# GD-083: tiêu chí MVP hàng 44 tới 54 (gd-combat)

Ngày 2026-12-23, nhánh `claude-g15`. Kết quả: 4 THIẾT KẾ ĐẠT (46, 50, 51, 53), 4 CHỜ BUILD (45, 47, 48, 49), 3 THIẾU (44, 52, 54).

Viết tắt nguồn: CB là `gdd/he-thong/combat-driftlife.md`, NC là `gdd/he-thong/nguoi-choi.md`, VP là `gdd/he-thong/vat-pham.md`, SIM là `tools/ket-qua/sim-combat.md`.

SIM là bản chạy ngày 2026-11-20, chưa chạy lại trong đợt này. File còn tên loài và tên dải cũ (Barnacle Maw, Gần). Tham số `tools/tham-so/combat.json` không đổi từ commit cf0a034, GTĐ loài MVP trong SIM khớp VP:213-215. Đã nhờ gd-tech chạy lại, số ở hàng 46, 50, 52, 53 chờ xác nhận.

## Bảng chấm

| STT | Tên | Kết quả | Bằng chứng | Việc còn lại |
|---|---|---|---|---|
| 44 | Báo trước đòn | THIẾU | Đạt: Lao chích 0,7 s (CB:345), Lao cắn 0,7 s, Phóng điện vòng 2,5 u 1,0 s (CB:346-347), Scrapmaw húc 1,0 s, lõi 4 u 1,3 s (CB:405). Hình và tiếng: CB:119, CB:626-627. Chưa đạt: quét xúc tu nón 120 độ tầm 4 u chỉ 0,8 s, luật 8 (CB:119) không nói đòn nón tính là hẹp hay vùng | Đề xuất Đ1. Sau khi chốt, dev cần build có đủ 6 đòn để kiểm hình và tiếng |
| 45 | Miễn sát thương và Lướt | CHỜ BUILD | Luật 2 (CB:113), luật 4 (CB:115), E2 (CB:538), thứ tự khung (CB:259). Khớp NC:61, NC:120, NC:286 | Dev cần scene thử cho hai đòn trúng cùng khung và ghi log Oxy, thời điểm trúng, thời điểm lướt |
| 46 | Choáng và hệ số giảm | THIẾT KẾ ĐẠT | Luật 13, 17 (CB:127, CB:131). Trần theo luật: Choáng 4 s rồi miễn 2 s nên tối đa 40 trên 60 giây, tức 66,7%, dưới 70% với mọi loài và mọi số người. SIM mục 3: 18 đến 32% ở 4 người | SIM chỉ đo loài cỡ M, L Sau MVP, chưa đo 3 loài cỡ S của MVP. Đề xuất Đ5 |
| 47 | Bắt sống cỡ nhỏ | CHỜ BUILD | Luật 19 tới 21 (CB:140-148), E4 (CB:540), E5 (CB:541), E18 (CB:554). Lớp Nhẹ hệ số 1,00: NC:70 | Dev cần Súng lưới, Lồng mẫu, bầy từ 5 con cỡ S, và nút đặt lồng còn 1 chỗ |
| 48 | Chất lượng mẫu | CHỜ BUILD | Luật 22, 23 (CB:149-150), khớp luật M3 (VP:62) | Dev cần đặt được Sinh lực con vật ở 70%, 69%, 30%, 29% rồi bắt, và Kết nhanh một con đang Choáng |
| 49 | Ghim lồng | CHỜ BUILD | Luật 25 (CB:152), khớp NC:107 | Dev cần lồng 3 con khác sao, ghim lồng rồi để Ngạt hết 12 giây. Tiêu chí chỉ đúng khi món ghim là Lồng mẫu, xem Đ5 |
| 50 | Bắt sống giá trị hơn hạ | THIẾT KẾ ĐẠT | K9 với Lưới cuộn định mức, tính lại từ VP:213-215: Driftmoth 1,50, Skitter Ray 1,50, Sting Krill 1,60. Ròng mỗi phút (SIM mục 2) Súng lưới 1,33, 3,41, 1,08, bắt tay 1,10, 2,71, 1,02. MVP không có loài cỡ M bắt được | Sting Krill tính 1/3 Lưới cuộn mỗi con. Bắn trượt hoặc chỉ dính 1 con thì tỉ lệ còn khoảng 1,10. Theo dõi số con dính mỗi phát ở playtest |
| 51 | Loài và boss MVP | THIẾT KẾ ĐẠT | Nhãn MVP đúng 4 loài DL-G01, G02, G04, G05 (CB:20-24) và BS-1 (CB:39). Arc Eel chỉ hạ: CB:24, CB:526, `Enemy.tsv`. Map ghi MVP 4 loài: `map.md`:420 | Khi có build: kiểm bảng sinh không gọi ID nào mang nhãn Sau MVP |
| 52 | Boss Scrapmaw chơi một mình | THIẾU | Hạ một mình P50 là 1,8, 1,2, 1,0 phút (tệ, trung bình, tốt), xong 100%: đạt. Xua đi P50 là 1,3, 0,8, 0,7 phút (CB:425-431): trung bình và tốt dưới 1 phút. Cửa không khóa, hồi đầy sau 10 giây: luật 36 (CB:180), đạt | Đề xuất Đ2, Đ3, Đ4 |
| 53 | Co-op chia hệ số | THIẾT KẾ ĐẠT | Tính lại từ công thức CB:589, CB:596: Vành đai ngoài 1, 1,54, 1,88, 2,11, boss 1, 1,6, 2,2, 2,8, gánh kiểu chia 1,00 ở mọi số người. SIM mục 4 ra 1,00 | Khi có build 2 người: kiểm hệ số tính lúc kẻ địch sinh ra và lúc vào phòng boss |
| 54 | Né đòn trong prototype | THIẾU | `tools/prototype/bay.html`:67 đặt báo trước 0,5 s, tiêu chí cần 0,7 s và 1,0 s. Dòng 294 chỉ có vùng tròn, không có đòn hẹp, và tính lần né bằng lướt là né được. Chưa có lần thử với người mới trong `qa/playtest/2026-11-23` | Đề xuất Đ6, rồi thử với người mới |

## GD-061: cắt xong Dây nối khi Scrapmaw còn từ nửa Sinh lực

**GDD đã trả lời, không cần luật mới.** Đã có ở CB:405, ca biên E21 (CB:557), điểm tự quyết 23 (CB:762, log GDM 116) và `Enemy.tsv`:109.

| Tình huống | Luật hiện hành |
|---|---|
| Cắt đoạn đầu khi còn từ 50% Sinh lực | Được. Đoạn đã cắt giữ tới hết trận, boss không đổi hành vi |
| Cắt đoạn thứ hai khi còn từ 50% | Không được. Gốc Dây nối hiện dấu khóa, giữ Tương tác không chạy |
| Cắt đoạn thứ hai khi dưới 50% | Boss bỏ đi |
| Boss hồi đầy (phòng trống quá 10 giây) | Dây nối về lại 2 đoạn |

Vì vậy không có trường hợp cắt xong cả Dây nối mà boss còn từ nửa Sinh lực. Đề nghị GDM đóng việc này.

## Đề xuất cho GDM

Chưa sửa gì trong GDD hay TSV, vì đều là đổi số, đổi luật hoặc đụng TSV.

| Mã | Vấn đề | Đề xuất | Ảnh hưởng |
|---|---|---|---|
| Đ1 | Quét xúc tu 0,8 s không đủ để bay ra ở chỗ xấu nhất. Đứng cách boss 2,14 u thì phải bay 2,26 u (gồm bán kính người 0,4 u), mất 0,81 s kể cả phản xạ 0,27 s | Báo trước quét 0,8 lên 1,0 s. Thêm vào luật 8: đòn nón tầm trên 3 u cần ít nhất 1,0 s | CB, `Enemy.tsv`:108, hàng 44 của Checklist. SIM dùng xác suất né nên không đổi số |
| Đ2 | Xua đi ngắn hơn 1 phút vì boss bỏ đi từ dưới 50% Sinh lực. Câu "cần cùng lượng giao chiến như hạ" ở CB:405 không khớp số đo | Giữ luật, sửa tiêu chí: hạ 1 đến 2 phút, Xua đi 0,5 đến 2 phút. Bỏ câu đó trong CB và `Enemy.tsv`:109. Lý do: boss chỉ đánh một lần nên không lặp để kiếm lợi được, và truyện muốn Xua đi là lựa chọn thật (`cot-truyen.md`:329). Phương án khác: hạ mốc cắt đoạn hai xuống 25%, phải chạy lại sim | Checklist, CB, `Enemy.tsv` |
| Đ3 | Dev chưa đủ số để dựng Scrapmaw: thiếu thời gian Đánh và Hồi của từng đòn, tốc độ đuổi ở pha 2. Bảng 3.4b chỉ có Driftlife | Khởi điểm, ước: quét Đánh 0,3 Hồi 0,8, húc Đánh 0,5 (5 u ở 10 u/s) Hồi 1,0, lõi Đánh 0,3, tốc độ đuổi 4,5 u/s như Arc Eel, chậm hơn người chơi 6,0 u/s | CB 3.4b, `Enemy.tsv` |
| Đ4 | Hàng 52 ghi "beacon trong phòng". Luật 36 và `map.md`:241 đặt beacon B3 ngoài phòng, cách cửa D1 6 u | Sửa chữ thành "beacon ngay ngoài phòng" | Checklist |
| Đ5 | Hai chỗ chữ TSV dễ hiểu sai | Hàng 49 thêm "khi món ghim là Lồng mẫu". Hàng 46 đổi "đo được 18 đến 32%" theo số mới nếu gd-tech đo thêm loài cỡ S | Checklist |
| Đ6 | Prototype chưa thử được tiêu chí 54 | gd-tech thêm hai chế độ thử: đòn hẹp 0,7 s (dải nửa rộng 1,0 u) và vùng tròn 2,5 u 1,0 s. Đếm riêng lần né có lướt, vì tiêu chí nghiệm thu 8 và 9 (CB:680-681) đòi né bằng bay thường | `tools/prototype/bay.html`, kịch bản playtest |

## Cách kiểm

- Đọc trực tiếp các dòng đã dẫn trên bản hiện tại.
- Hệ số co-op, tỉ lệ K9, trần Bất lực và thời gian bay ra tính lại bằng script tạm. Công thức bay ra: phản xạ 0,27 s, gia tốc 18 u/s2, tốc độ tối đa 6 u/s, bán kính người 0,4 u. Cùng công thức ra 0,92 s cho vùng 2,5 u, khớp CB:276.
- `selftest.mjs`: 45 phép kiểm ĐẠT.
- gd-combat không chạy sim, theo luật chung của brief.
