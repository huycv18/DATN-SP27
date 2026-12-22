# GD-083: chấm thiết kế tiêu chí MVP hàng 23 tới 43 (gd-character, 2026-12-23)

Kết quả: 2 THIẾT KẾ ĐẠT, 13 CHỜ BUILD, 6 THIẾU (28, 29, 31, 35, 36, 41). Không đổi Status trong TSV.
Viết tắt: NC = `gdd/he-thong/nguoi-choi.md`, HS = `gdd/he-thong/ho-so-nhan-vat.md`, SIM = `tools/ket-qua/sim-chuyen.md` (sinh 2026-12-20T15:45Z, hash tham số 4506ddff, seed 1, 2000 chuyến mỗi ô, không chạy lại).

| STT | Tên | Kết quả | Bằng chứng | Việc còn lại |
|---|---|---|---|---|
| 23 | Di chuyển 8 hướng và Hãm | CHỜ BUILD | NC:58, NC:60 (Hãm 36 u/s2, từ 6,0 u/s đi thêm 0,5 u) | Dev cần cảnh có điểm đích và log khoảng cách dừng |
| 24 | Hành lang hẹp | CHỜ BUILD | NC:489 (rộng 1,5 u, dài 20 u, từ 5 người thử, từ lần 3 trở đi ít nhất 90% lượt không chạm) | Dev cần cảnh hành lang và đếm chạm tường. TSV viết gọn "không chạm tường sau 3 lần thử", đề xuất chép theo NC:489 |
| 25 | Tham số trong khoảng an toàn | CHỜ BUILD | NC mục 3 (từ NC:278): rà tay, mọi số khởi điểm nằm trong khoảng an toàn | Dev cần `PlayerTuning` chỉnh được, ghi lý do và ngày thử khi lệch |
| 26 | Không kẹt trạng thái | CHỜ BUILD | Bảng trạng thái NC mục 2.3: mỗi trạng thái có đường ra, Ngạt tối đa 12 giây (NC:129), tự gỡ kẹt địa hình (NC mục 2.1 điểm 9). Chưa có sim trạng thái | Dev cần bot chạy 1000 chuyến trên build (NC:491) |
| 27 | Sơ cứu | CHỜ BUILD | NC:105, NC:168, NC:492, `gdd/sheet/Player.tsv` dòng 8 và 12, sự kiện `player_first_aid_start` và `_end` trong `Event Tracking.tsv`. Đủ 4 ý của tiêu chí | Dev cần 2 client và hiện Oxy hai bên trước và sau. "Trừ hao 3 giây" tính theo hao thực của người cứu (môi trường và tải có nhân, NC mục 2.2 điểm 3 và 6), test ở vùng đủ cấp và túi dưới 60% thì bằng 3 điểm |
| 28 | Bị kéo về | THIẾU | NC:107 và NC:151 (giữ 1 món ghim, không mất Tally). Lỗ: `ux-ui.md` HUD-04 có trạng thái "Chưa ghim". Không luật nào nói ghim chuyển sang đâu khi món ghim rời túi (thả, trao, dùng), và ghim tự đổi có đè ghim tay không. Khi đó túi còn đồ mà giữ 0 món | Đề xuất luật (cần GDM): túi còn đồ thì luôn có 1 món ghim, món ghim rời túi thì tự ghim món hiếm nhất còn lại, ghim tay giữ nguyên tới khi món đó rời túi. Kèm: NC:151 và `vat-pham.md`:43 ghi "1 vật đang kéo" gồm cả buồng ngủ đông, còn NC mục 4 và `cot-truyen.md` luật 5 ghi buồng chưa về trạm thì chuyến sau ở vị trí gốc, tức bị kéo về không mang được buồng về. Đề xuất chỉ lồng mẫu ghim được (gd-items cùng sửa) |
| 29 | Thoát game khi đang ngạt | THIẾU | Tiêu chí ghi chung "chỉ giữ đúng 1 món ghim". K23 và C10 (`00-khung-game.md`:161, 181), NC:271: chỉ khách giữ 1 món. Chơi một mình hoặc host thoát thì về điểm lưu, giữ 0 món của chuyến | Đã sửa NC:372 cho đủ ca. Đề xuất sửa TSV: "Khách thoát khi đang ngạt thì giữ đúng 1 món ghim. Một mình hoặc host thoát thì về điểm lưu, chuyến vẫn tính" |
| 30 | Bình Oxy bậc 0 và 1 | CHỜ BUILD | NC:183 và bảng 2.6 (330, 450 Oxy, 80, 100 Khối), khớp `Player.tsv` và `Upgrade.tsv` (330 lên 450) | Dev cần nút đổi bậc và HUD hiện Oxy, tải |
| 31 | Tỉ lệ bị kéo về vì ngạt | THIẾU | SIM mục 2, một người, chương 1 đến 5: cẩn thận (trung bình) 1, 1, 3, 0, 0% đạt. Tham 10, 36, 41, 29, 13%: chương 1, 3, 5 ngoài 15 đến 40%. MVP là chương 1: một người 10%, 2 người 2% (SIM mục 1) | `so-hien-hanh.md` đã ghi chấp nhận lệch, đo lại ở playtest, nhưng số đó là một người. Đề xuất GDM: chấm hàng này bằng playtest 2 người, hoặc gd-tech và gd-world chỉnh cho chương 1 |
| 32 | Thời lượng chuyến chương 1 | THIẾT KẾ ĐẠT | SIM mục 1, kịch bản trung bình: 1 người P50 4,4 phút (P10 đến P90 4,0 đến 4,7), 2 người 4,3 phút (3,7 đến 4,7) | Lưu ý: kịch bản tốt 2 người P50 3,8 phút, dưới khung. SIM chỉ đo map tổng, chưa có map nhánh và vớt người. Đo lại trên build |
| 33 | Ghim món trước lần ngạt đầu | CHỜ BUILD | NC:484, T11 (`ux-ui.md`, `Tutorials.tsv`), sự kiện `ux_pin_changed` có `source` (auto, player) | Dev cần ghi sự kiện đó. Cần GDM chốt "ghim" là người chơi tự đổi: game đã ghim sẵn, người hài lòng với món mặc định sẽ không đổi nên 70% khó đạt |
| 34 | Cứu nhau khi co-op | CHỜ BUILD | NC mục 8, đo từ `player_choking_start` và `player_choking_end.result = rescued`. SIM không chứng minh được: giả định sẵn 50% đồng đội tới kịp (`chuyen.json` pCuuMoiDongDoi), chỉ mô phỏng một người | Dev cần 2 người và 2 sự kiện. Rủi ro của luật mới: người cứu phải từ 60 Oxy và tới nơi trong 9 giây đầu, theo dõi tỉ lệ hủy |
| 35 | Bình Oxy nhỏ không phá cân bằng | THIẾU | Trần có: tối đa 2 bình, 25% dung lượng mỗi chuyến (NC mục 2.2 điểm 7, K26). SIM mục 3c chỉ in P50 và tỉ lệ kéo về (chương 1, 2 bình: trung bình 4,3 phút), không in tỉ lệ chuyến dài vượt khung | Đã nhờ gd-tech in tỉ lệ chuyến trên 6 phút ở chương 1 khi mang 0 và 2 bình |
| 36 | Nhận diện 4 preset người chơi | THIẾU | TSV ghi 106 px một u. HS:33, HS:312 và DECISIONS 2026-12-20 ghi 108 px. TSV cũng thiếu lần lặp ở 72 px (720p) | Đề xuất sửa TSV thành 108 px, thêm 72 px. `ux-ui.md` mục Điểm tự quyết còn nhắc 106 (gd-ux). Sau khi sửa số thì là CHỜ BUILD (cần silhouette preset 1, 2) |
| 37 | Nhận diện người vớt và thương nhân | CHỜ BUILD | HS:313 và HS mục 2b (silhouette Ingrid, Linh, Tikko) | Cần art tô đen ba nhân vật và người thử |
| 38 | Bảng màu mỗi nhân vật | CHỜ BUILD | HS:314. Tính HSV màu nhận diện: Việt S=88, Jonas 86 (từ 70%), Ingrid 42, Linh 37, Tikko 35 (tới 45%), đạt | Cần sprite thật để đếm màu chính và lấy mẫu |
| 39 | Lắp thử bộ đồ | CHỜ BUILD | HS:315 và bảng biến thể mục 7 (MVP 9 mảnh: bình 2, vỏ 1, bộ đẩy 2, túi 2, đai 2) | Đã sửa HS:315: ở MVP "bậc cuối" là bậc cuối có art MVP, khớp cột Notes. Cần art mảnh |
| 40 | Phân biệt màu trong cùng cảnh | CHỜ BUILD | 10 cặp trong Việt, Jonas, Ingrid, Linh, Tikko tính từ hex ở HS: cả 10 cặp đạt từ 25 độ Hue hoặc 25 điểm bão hòa (sát nhất Jonas và Ingrid: 22 độ Hue, 43 điểm bão hòa) | Cần sprite thật. TSV bỏ nhánh "25 điểm sáng" của HS:45, đề xuất thêm cho khớp |
| 41 | Đủ clip và biểu cảm MVP | THIẾU | TSV đòi mọi nhân vật MVP đủ 8 biểu cảm. HS mục 7 bảng NPC: Ingrid, Linh, Tikko mỗi người 5 | Đã sửa HS:317. Đề xuất sửa TSV: "người chơi 8 biểu cảm, Ingrid, Linh, Tikko 5". Sau đó là CHỜ BUILD |
| 42 | Hồ sơ không đổi theo số người | THIẾT KẾ ĐẠT | HS mục "Co-op 1 đến 4 người", HS:349: chỉ đổi số preset hiển thị và số buồng tắt | Không |
| 43 | Va chạm 4 preset bằng nhau | CHỜ BUILD | HS:43, NC mục 2.1 điểm 7, `Player.tsv` (bán kính 0,4 u mọi preset) | Dev cần collider chung 0,4 u, không theo scale preset |

## Đã sửa trong GDD mình giữ (chỉ chữ, không đổi luật hay số)

| File | Dòng | Sửa |
|---|---|---|
| NC | 97 | Hàng "đủ về" trong bảng cảnh báo bị lệch cột |
| NC | 372 | Biên thoát khi Ngạt: thêm ca một mình và host (C10, K23) |
| NC | 492 | Tiêu chí 5 thêm "đồng hồ hết giữa lúc giữ thì Bị kéo về" (đã có ở NC:105 và TSV) |
| NC | 355 | Buồng ngủ đông chưa về trạm thì chuyến sau ở vị trí gốc (khớp `cot-truyen.md` luật 5, checklist hàng 20). `vat-pham.md`:37 còn chữ "điểm cũ" (gd-items) |
| NC, HS | 429, 233 | GD-081 Q3: vòng nạp Sơ cứu quanh người cứu, theo `Assets.tsv`:28 |
| NC | mục 5, Điểm tự quyết | Tăng tốc mỗi bậc "tối đa 8%" thành 8,3% (6,0 lên 6,5). "Chuyến 4,2 phút" thành 4,4 theo SIM |
| HS | 315, 317 | Phạm vi bậc ở MVP, biểu cảm người chơi và NPC |

Sheet chưa dán lại: các dòng sửa là GDD hệ thống, không đụng TSV.
