# GD-083 - gd-qa, hàng 1 tới 7 (2026-12-23)

Chưa có người chấm độc lập: gd-qa tự chấm và tự nghiệm thu.

| STT | Tên | Kết quả | Bằng chứng | Việc còn lại |
|---|---|---|---|---|
| 1 | Một ngày chương 1 | THIẾU | `tools/ket-qua/sim-chuyen.md` mục 1: chương 1 một người trung bình P50 4,4 phút. `tools/ket-qua/sim-ca-cang.md`: N = 1, 25 tàu, 230 giây. Tổng 2 x 4,4 + 3,83 = 12,6 phút, sàn cho phép 15 x 0,85 = 12,75 (thiếu 0,1 phút, kém 16%). Hai người: 2 x 4,3 + 4,18 = 12,8 phút, vừa đạt. `kinh-te-tien-trinh.md:425` ghi 15,6 phút và "Đạt" vì cộng thêm 3 phút chuẩn bị (giả định), tiêu chí chỉ cộng hai sim | Mức thấp. GDM chốt (chạm số Lead duyệt thì hỏi Lead): tính cả 3 phút ở trạm vào tiêu chí, hoặc giữ tiêu chí và chỉnh độ dài. Đo lại phút ở trạm khi có build |
| 2 | Tối đa 2 chuyến một ngày | CHỜ BUILD | `00-khung-game.md:160` (K22), `tram-va-cang.md` luật 63 và 65, `nguoi-choi.md:350`, `ux-ui.md` HTR-02 | Dev cần cửa khí có bộ đếm chuyến và nút mở giao thương để thử chuyến thứ ba và ra ngoài sau khi mở |
| 3 | Sang ngày và lưu | CHỜ BUILD | `00-khung-game.md:161` (K23), `ky-thuat.md` luật 18 và 18c, `tram-va-cang.md` luật 60 | Dev cần buồng ngủ, ba điểm lưu và ghi số chuyến lúc qua cửa khí, thử thoát ở 4 thời điểm (`ky-thuat.md:467`) |
| 4 | Thoát giữa chuyến | CHỜ BUILD | `00-khung-game.md:181` (C10), `nguoi-choi.md:125, 126, 271, 272, 373, 374`, `ky-thuat.md` luật 15 tới 17 | Dev cần 2 máy, giả lập mất mạng quá và dưới 15 giây, host thoát |
| 5 | Hết Oxy | CHỜ BUILD | `00-khung-game.md:136` (K2), `nguoi-choi.md:107` ("đúng 1 món ghim"), `Player.tsv` dòng 12, `CORE LOOP.tsv` hàng Bị kéo về | Dev cần Oxy, Ngạt 12 giây, màn ghim UI-34 và kiểm Tally không đổi |
| 6 | Chơi một mình trọn chương 1 | CHỜ BUILD | `00-khung-game.md:172, 174` (C1), `combat-driftlife.md:565`, `map.md:776`, `cot-truyen.md:957`. Grep "cần 2 người", "chỉ co-op" trong `gdd/he-thong` chỉ ra các câu cấm | Cần build trọn chương 1 để một người playtest, gồm boss Scrapmaw |
| 7 | Co-op 2 người | CHỜ BUILD | `00-khung-game.md:178, 180, 182` (C5, C9, C7), `ux-ui.md` luật 8 và 27, `ux-ui.md:1114`, `nguoi-choi.md:538` | Dev cần host và khách online chơi đủ một ngày |

Tổng: 6 CHỜ BUILD, 1 THIẾU (hàng 1), 0 THIẾT KẾ ĐẠT.
