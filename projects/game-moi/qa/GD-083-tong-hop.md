# GD-083 game-moi: tổng hợp 136 tiêu chí MVP

Sinh bằng script gộp từ `qa/mvp/gd-<vai>.md` ngày 2026-12-23. Tên hàng lấy từ `gdd/sheet/MVP Criteria Checklist.tsv`. Chưa đổi cột Status trong TSV.

**Trạng thái:** CHƯA ĐỦ, còn thiếu hàng 118 tới 130 (13 hàng).

| Kết quả | Số hàng |
|---|---|
| THIẾT KẾ ĐẠT | 37 |
| CHỜ BUILD | 58 |
| THIẾU | 27 |
| Sau MVP | 1 |
| Chưa nộp | 13 |

## Nghiệm thu

| Nội dung | Ghi chú |
|---|---|
| Phạm vi soát của gd-qa | Mọi hàng THIẾU, hàng đạt bằng sim, ít nhất 1 phần 4 số hàng còn lại. Không trả lỗi về tác giả |
| Hàng 1 tới 7 | gd-qa tự chấm, chưa có người chấm độc lập |
| Sim chưa chạy lại | `sim-combat.md` và `sim-ca-cang.md` là bản 2026-11-20. Sim Python chưa chạy lại (máy không có Python) |
| Số đo tạm | Hàng 66, 67 đo trên bản sao sim, gd-qa không chạy lại |
| Hàng 70, 71 | gd-qa chạy lại `bocuc.mjs` (bản JS của gd-world, không phải `sim/bo_cuc.py`): ra cùng số |

## Danh sách thiếu, xếp theo mức

Cao: dev làm theo sẽ sai hoặc chưa dựng được. Vừa: luật hở hoặc số không đạt, cần chốt. Thấp: chữ tiêu chí cũ hoặc lệch phạm vi. Mức do gd-qa xếp.

| Mức | STT | Tên | Vai | Vì sao |
|---|---|---|---|---|
| Cao | 15 | Giới hạn thoại | gd-story | chưa có lời thoại chương 1 (GD-084) |
| Cao | 16 | Thoại đúng số người tỉnh dậy | gd-story | chưa có lời thoại chương 1 (GD-084) |
| Cao | 52 | Boss Scrapmaw chơi một mình | gd-combat | thiếu số đòn và tốc độ boss để dựng, Xua đi ngắn hơn mục tiêu |
| Cao | 98 | Ra chuyến khi co-op | gd-quan | ky-thuat.md:91 ghi ngược luật ra chuyến, dev làm theo sẽ sai |
| Cao | 131 | Danh mục bán | gd-quan | luật trừ kho theo thùng trái luật đóng nguyên kiện |
| Vừa | 1 | Một ngày chương 1 | gd-qa | ngày chương 1 một người 12,6 phút, sàn 12,75 |
| Vừa | 18 | Sổ tay chương 1 | gd-story | điểm kết MVP đã chốt ở log 127, chưa ghi vào cot-truyen.md và TSV |
| Vừa | 19 | Biết việc kế tiếp | gd-story | điểm đo đã chốt sau C1.8 ở log 127, chưa sửa TSV và cot-truyen.md:897 |
| Vừa | 28 | Bị kéo về | gd-character | món ghim rời túi thì không luật nào nói ghim sang đâu |
| Vừa | 31 | Tỉ lệ bị kéo về vì ngạt | gd-character | người chơi tham chương 1 dưới khoảng 15 tới 40% |
| Vừa | 35 | Bình Oxy nhỏ không phá cân bằng | gd-character | sim chưa in tỉ lệ chuyến vượt khung |
| Vừa | 44 | Báo trước đòn | gd-combat | đòn quét 0,8 giây ngắn hơn thời gian bay ra |
| Vừa | 54 | Né đòn trong prototype | gd-combat | prototype chưa thử được đòn 0,7 và 1,0 giây |
| Vừa | 56 | Nguồn nhận và nguồn tiêu | gd-items | STY-102 không có nguồn tiêu trong MVP |
| Vừa | 64 | Sim vật phẩm | gd-items | sim thiếu 3 chỉ số |
| Vừa | 66 | Thời gian làm đầy túi | gd-items | đo tạm 93%, mục tiêu 60 tới 70% |
| Vừa | 67 | Chuyến dùng đủ khoan, nạy, hạ | gd-items | đo tạm 58%, mục tiêu trên 90% |
| Vừa | 73 | Tỉ lệ bị kéo về (map) | gd-world | cùng số với hàng 31 |
| Vừa | 82 | Giờ đến tàu | gd-quan | 10 tới 32% lịch có tàu tới sau giây 225 |
| Vừa | 103 | Đường ra mỗi màn | gd-ux | HTR-01 và Chờ nhóm thiếu phím và nút gamepad |
| Thấp | 29 | Thoát game khi đang ngạt | gd-character | chữ tiêu chí không tách khách, host, một mình |
| Thấp | 36 | Nhận diện 4 preset người chơi | gd-character | tiêu chí ghi 106 px, chuẩn 108 px |
| Thấp | 41 | Đủ clip và biểu cảm MVP | gd-character | tiêu chí đòi 8 biểu cảm, hồ sơ NPC 5 |
| Thấp | 68 | Kiện tinh trên kiện thô | gd-items | kiện tinh chương 1 chỉ có 1, phần sau chương 1 ngoài MVP |
| Thấp | 108 | Esc và Start | gd-ux | chữ tiêu chí ghi ngược ux-ui.md:64 |
| Thấp | 109 | Gợi ý không chặn | gd-ux | tiêu chí ghi 3 gợi ý, GDD 5 |
| Thấp | 110 | FTUE kích được | gd-ux | tiêu chí ghi 36 bước, GDD 37 |


## Danh sách chờ build

| STT | Tên | Dev cần có |
|---|---|---|
| 2 | Tối đa 2 chuyến một ngày | Dev cần cửa khí có bộ đếm chuyến và nút mở giao thương để thử chuyến thứ ba và ra ngoài sau khi mở |
| 3 | Sang ngày và lưu | Dev cần buồng ngủ, ba điểm lưu và ghi số chuyến lúc qua cửa khí, thử thoát ở 4 thời điểm (`ky-thuat.md:467`) |
| 4 | Thoát giữa chuyến | Dev cần 2 máy, giả lập mất mạng quá và dưới 15 giây, host thoát |
| 5 | Hết Oxy | Dev cần Oxy, Ngạt 12 giây, màn ghim UI-34 và kiểm Tally không đổi |
| 6 | Chơi một mình trọn chương 1 | Cần build trọn chương 1 để một người playtest, gồm boss Scrapmaw |
| 7 | Co-op 2 người | Dev cần host và khách online chơi đủ một ngày |
| 17 | Che tên người nói | Không cần build, cần người đọc ngoài phòng: đưa 6 câu che tên cùng mô tả người vớt, mỗi người vớt đúng từ 2 trên 3 |
| 20 | Bị kéo về khi đang kéo buồng | Dev cần build có Station Cinder, buồng của Ingrid kéo được và ép được trạng thái bị kéo về. `vat-pham.md:37` ("điểm cũ") nên được gd-items làm rõ, không chặn |
| 21 | Mốc và manh mối khi co-op | Dev cần build 2 máy có Station Cinder, vật `STY-101` nhặt được, Sổ tay UI-19 đồng bộ |
| 23 | Di chuyển 8 hướng và Hãm | Dev cần cảnh có điểm đích và log khoảng cách dừng |
| 24 | Hành lang hẹp | Dev cần cảnh hành lang và đếm chạm tường. TSV viết gọn "không chạm tường sau 3 lần thử", đề xuất chép theo NC:489 |
| 25 | Tham số trong khoảng an toàn | Dev cần `PlayerTuning` chỉnh được, ghi lý do và ngày thử khi lệch |
| 26 | Không kẹt trạng thái | Dev cần bot chạy 1000 chuyến trên build (NC:491) |
| 27 | Sơ cứu | Dev cần 2 client và hiện Oxy hai bên trước và sau. "Trừ hao 3 giây" tính theo hao thực của người cứu (môi trường và tải có nhân, NC mục 2.2 điểm 3 và 6), test ở vùng đủ cấp và túi dưới 60% thì bằng 3 điểm |
| 30 | Bình Oxy bậc 0 và 1 | Dev cần nút đổi bậc và HUD hiện Oxy, tải |
| 33 | Ghim món trước lần ngạt đầu | Dev cần ghi sự kiện đó. Cần GDM chốt "ghim" là người chơi tự đổi: game đã ghim sẵn, người hài lòng với món mặc định sẽ không đổi nên 70% khó đạt |
| 34 | Cứu nhau khi co-op | Dev cần 2 người và 2 sự kiện. Rủi ro của luật mới: người cứu phải từ 60 Oxy và tới nơi trong 9 giây đầu, theo dõi tỉ lệ hủy |
| 37 | Nhận diện người vớt và thương nhân | Cần art tô đen ba nhân vật và người thử |
| 38 | Bảng màu mỗi nhân vật | Cần sprite thật để đếm màu chính và lấy mẫu |
| 39 | Lắp thử bộ đồ | Đã sửa HS:315: ở MVP "bậc cuối" là bậc cuối có art MVP, khớp cột Notes. Cần art mảnh |
| 40 | Phân biệt màu trong cùng cảnh | Cần sprite thật. TSV bỏ nhánh "25 điểm sáng" của HS:45, đề xuất thêm cho khớp |
| 43 | Va chạm 4 preset bằng nhau | Dev cần collider chung 0,4 u, không theo scale preset |
| 45 | Miễn sát thương và Lướt | Dev cần scene thử cho hai đòn trúng cùng khung và ghi log Oxy, thời điểm trúng, thời điểm lướt |
| 47 | Bắt sống cỡ nhỏ | Dev cần Súng lưới, Lồng mẫu, bầy từ 5 con cỡ S, và nút đặt lồng còn 1 chỗ |
| 48 | Chất lượng mẫu | Dev cần đặt được Sinh lực con vật ở 70%, 69%, 30%, 29% rồi bắt, và Kết nhanh một con đang Choáng |
| 49 | Ghim lồng | Dev cần lồng 3 con khác sao, ghim lồng rồi để Ngạt hết 12 giây. Tiêu chí chỉ đúng khi món ghim là Lồng mẫu, xem Đ5 |
| 69 | Hiểu vì sao đồ đáng nhặt | Dev cần một chuyến chơi được có túi Khối, thả đồ, độ hiếm nhìn thấy, về trạm thấy chỗ dùng |
| 74 | Báo trước hazard | Dev cần một mảnh có đủ H01, H02, H03 và log `hazard_warn` kèm lúc trúng. Chốt D4, D5 trước khi làm chỉ báo |
| 75 | Hazard trừ Oxy | Dev cần cho người chơi trúng từng hazard và đọc log: 8, 12, và không có dòng trừ Oxy của H03 |
| 76 | Chơi một mình ở Station Cinder | Dev cần scene Cinder, kéo buồng, D1, BS-1 có hai cách kết, B1, B2, B3. Người chơi tệ dễ hết Oxy nếu đi một mạch với bình bậc 0, xem K3 |
| 77 | Trạng thái sau lần 2 | Dev cần save, tải lại, vào Cinder lần 3 và đọc 4 trạng thái. B2 suy từ boss đã kết, không cần trường riêng |
| 78 | Lối ra map nhánh | Greybox chưa có. Dev dựng theo `map.md` 6.5 rồi gd-world đi thử |
| 80 | Thoát giữa chuyến (map) | Dev cần save: thoát giữa chuyến 1 và giữa chuyến 2, một mình rồi host, mở lại đọc `soChuyenDaDi` và kho |
| 86 | Tàu rời chưa giao | Dev cần log Tally, danh mục, điểm cảng trước và sau khi tàu rời theo cả ba lý do |
| 87 | Nghỉ giao thương | Dev cần nút Nghỉ bán, log kho và trạng thái cửa khí tới ngày mới |
| 88 | Nhặt thùng đồng thời, 2 người | Dev cần hai máy gửi yêu cầu nhặt cùng một thùng trong cùng một nhịp của host |
| 89 | Giờ giao thương đầu tiên | Dev cần thế giới mới có ít nhất 2 thùng phế liệu trong kho. Kho chỉ đủ 1 thùng thì có 1 tàu, tiêu chí chưa ghi ngoại lệ này (Đ4) |
| 90 | Mở giao thương | Dev cần co-op 2 người, một người còn ngoài chuyến, và log mở giao thương |
| 92 | Lồng sinh vật sống ở chương 1 | Chưa có sim nào sinh lịch 100 ngày, SIM chỉ thử đơn đồ Trái Đất. Dev cần bộ sinh lịch có seed để in 100 ngày |
| 94 | Sửa khoang | Dev cần một khoang hỏng, kho thiếu rồi đủ vật liệu, và log tiến độ khi thả phím |
| 95 | Người vớt | Dev cần buồng ngủ đông kéo được, sang ngày, và quest sửa khoang |
| 96 | Hạng cảng | Dev cần log điểm và hạng qua nhiều giờ giao thương, có một lần chạm trần chương |
| 97 | Sang ngày khi co-op | Dev cần 2 máy, một máy không bấm gì |
| 99 | Chuyến thứ 3 bị chặn | Dev cần đi đủ 2 chuyến rồi thử cửa khí |
| 100 | Chế trước khi co-op ra chuyến | Dev cần 2 người, một người về sớm, xưởng và danh mục nháp |
| 101 | Người vào sau | Dev cần người thứ hai vào một thế giới tạo cho 1 người |
| 104 | Cảnh báo hai kênh | Dev cần HUD có đủ cảnh báo (Oxy, đòn, mạng, kiên nhẫn) và bộ lọc mù màu 4 nhóm |
| 105 | Chữ và tương phản | Dev cần ảnh build ở 1280x720. Repo chưa có script đo tương phản mà tiêu chí nhắc ("script của art"), cần art hoặc gd-tech viết |
| 106 | HUD ở cỡ 200% | Dev cần đổi được cỡ chữ 200% trên HUD thật để chụp HUD-01 đến HUD-05 |
| 107 | Đổi phím | Dev cần UI-52 và lưu phím theo hồ sơ máy |
| 111 | Âm lượng và chú thích âm | Dev cần UI-51 và 4 kênh âm tách |
| 112 | Thoát giữa chuyến (UX) | Dev cần thoát được giữa chuyến và giả lập lưu lỗi. Ảnh UI-54 thiếu dòng "vẫn tính 1 chuyến" |
| 114 | Co-op 2 người (UX) | Dev cần 2 máy, đo trễ khung đồng đội |
| 115 | Đồng hồ xác nhận chung | Dev cần HTR-01 chạy với 2 máy. Phím trả lời xem hàng 103 |
| 116 | Đọc HUD Oxy | Playtest với build có vạch đủ về |
| 117 | Ghim món trước lần ngạt đầu (UX) | Playtest. Chỉ đếm lần ghim do người chơi vì game tự ghim món hiếm nhất |
| 132 | Giao sai cửa neo | Dev cần hai tàu ở hai cửa neo và log kiên nhẫn trước, sau khi giao sai |
| 133 | Bơm khí | Dev cần log bơm khí và tỉ lệ tàu bật lúc cập trên ít nhất vài trăm tàu |

## Bảng đủ 136 hàng

| STT | Tên | Vai | Kết quả | Bằng chứng | Việc còn lại |
|---|---|---|---|---|---|
| 1 | Một ngày chương 1 | gd-qa | THIẾU | `tools/ket-qua/sim-chuyen.md` mục 1: chương 1 một người trung bình P50 4,4 phút. `tools/ket-qua/sim-ca-cang.md`: N = 1, 25 tàu, 230 giây. Tổng 2 x 4,4 + 3,83 = 12,6 phút, sàn cho phép 15 x 0,85 = 12,75 (thiếu 0,1 phút, kém 16%). Hai người: 2 x 4,3 + 4,18 = 12,8 phút, vừa đạt. `kinh-te-tien-trinh.md:425` ghi 15,6 phút và "Đạt" vì cộng thêm 3 phút chuẩn bị (giả định), tiêu chí chỉ cộng hai sim | Mức thấp. GDM chốt (chạm số Lead duyệt thì hỏi Lead): tính cả 3 phút ở trạm vào tiêu chí, hoặc giữ tiêu chí và chỉnh độ dài. Đo lại phút ở trạm khi có build |
| 2 | Tối đa 2 chuyến một ngày | gd-qa | CHỜ BUILD | `00-khung-game.md:160` (K22), `tram-va-cang.md` luật 63 và 65, `nguoi-choi.md:350`, `ux-ui.md` HTR-02 | Dev cần cửa khí có bộ đếm chuyến và nút mở giao thương để thử chuyến thứ ba và ra ngoài sau khi mở |
| 3 | Sang ngày và lưu | gd-qa | CHỜ BUILD | `00-khung-game.md:161` (K23), `ky-thuat.md` luật 18 và 18c, `tram-va-cang.md` luật 60 | Dev cần buồng ngủ, ba điểm lưu và ghi số chuyến lúc qua cửa khí, thử thoát ở 4 thời điểm (`ky-thuat.md:467`) |
| 4 | Thoát giữa chuyến | gd-qa | CHỜ BUILD | `00-khung-game.md:181` (C10), `nguoi-choi.md:125, 126, 271, 272, 373, 374`, `ky-thuat.md` luật 15 tới 17 | Dev cần 2 máy, giả lập mất mạng quá và dưới 15 giây, host thoát |
| 5 | Hết Oxy | gd-qa | CHỜ BUILD | `00-khung-game.md:136` (K2), `nguoi-choi.md:107` ("đúng 1 món ghim"), `Player.tsv` dòng 12, `CORE LOOP.tsv` hàng Bị kéo về | Dev cần Oxy, Ngạt 12 giây, màn ghim UI-34 và kiểm Tally không đổi |
| 6 | Chơi một mình trọn chương 1 | gd-qa | CHỜ BUILD | `00-khung-game.md:172, 174` (C1), `combat-driftlife.md:565`, `map.md:776`, `cot-truyen.md:957`. Grep "cần 2 người", "chỉ co-op" trong `gdd/he-thong` chỉ ra các câu cấm | Cần build trọn chương 1 để một người playtest, gồm boss Scrapmaw |
| 7 | Co-op 2 người | gd-qa | CHỜ BUILD | `00-khung-game.md:178, 180, 182` (C5, C9, C7), `ux-ui.md` luật 8 và 27, `ux-ui.md:1114`, `nguoi-choi.md:538` | Dev cần host và khách online chơi đủ một ngày |
| 8 | Chương 1 dài | gd-economy | THIẾT KẾ ĐẠT | Một người, kịch bản trung bình: 1,77 giờ, đóng ngày 8 (`gdd/he-thong/kinh-te-tien-trinh.md` khối `moc-chuong` mục 8.1, `sim/economy/ket-qua.json`). Mục tiêu 1,5 đến 2 giờ, đo ở một người, kịch bản trung bình theo khung mục 9. Số in ngày 2026-11-23, đầu vào không đổi tới nay (mục 2) | Không chặn. Người chơi thật chờ build (event `chuong_xong`). Rủi ro ở mục 4 |
| 9 | Tally là tiền duy nhất | gd-economy | THIẾT KẾ ĐẠT | `gdd/00-khung-game.md:156` (K18), `gdd/he-thong/kinh-te-tien-trinh.md:37` và luật 2 ngay dưới. Script 3 quét 52 file trong `gdd`, `strings`, `book`, `wiki` theo 21 từ khóa tiền và XP: mọi kết quả là câu cấm, định nghĩa Tally, tên âm thanh "tiếng xu", chữ "lên cấp" của trang bị, hoặc bảng so với Dave the Diver. Không có loại tiền khác | Không. Luật 2 chặt hơn tiêu chí: Tally chỉ đến từ giờ giao thương |
| 10 | Solace chỉ là mồi | gd-story | THIẾT KẾ ĐẠT | `gdd/he-thong/cot-truyen.md:58`, `:78`, `:264`. `gdd/00-khung-game.md:13`, `gdd/sheet/GAME STORY.tsv:119`, `gdd/sheet/OVERVIEW.tsv:33`. Các chỗ viết "tới Solace" đều là niềm tin hoặc mục tiêu của nhân vật trước chương 4, kết game đi tới tọa độ do Sevra trao (`cot-truyen.md` mốc C5.6 tới C5.8) | Không |
| 11 | Mốc và vật truyện mỗi chương | gd-story | THIẾT KẾ ĐẠT | Đếm bằng `awk` trên bảng mục 2.5: mốc 9, 8, 8, 7, 8. Vật truyện 4, 6, 6, 5, 2. `tools/validate-gdd.mjs` in "Lỗi: 0", gồm kiểm khe vật truyện có trong `map.md` | Không |
| 12 | Vật truyện đủ khe và mốc | gd-story | THIẾT KẾ ĐẠT | `ELECTRON_RUN_AS_NODE=1 Code.exe tools/validate-gdd.mjs`: "Đọc 10 file, 391 ID định nghĩa. Lỗi: 0". Luật kiểm 12 (`tools/validate-gdd.mjs:258-285`): có ID STY, khe có trên map, mốc hiện có định nghĩa | Validator chạy trên GDD. Kiểm lại trên dữ liệu game khi gd-tech xuất data |
| 13 | Quest người vớt | gd-story | THIẾT KẾ ĐẠT | `cot-truyen.md:326-327` (Ingrid: xưởng KH05. Linh: KH06 và KH07), mốc C1.7 `:302` đòi cả hai khoang. `gdd/he-thong/tram-va-cang.md:117` (luật 15). `gdd/00-khung-game.md:148` (K12) | Không |
| 14 | Không còn tên cũ | gd-story | THIẾT KẾ ĐẠT | Tìm `Hollower`, `Sundering` trong `gdd/00-khung-game.md`, `gdd/he-thong/*.md`, `gdd/sheet/*.tsv`, `strings/strings.tsv`, bỏ mục lịch sử, câu hỏi mở, tên game, lệch khỏi tham chiếu: 0 kết quả | Thư mục `story/` còn bản nháp cũ có tên cũ, không phải GDD |
| 15 | Giới hạn thoại | gd-story | THIẾU | Phần đã có đạt: 39 câu `VO_` dài nhất 62 ký tự (hộp thoại, trần 80), 24 dòng `SO_` dài nhất 58 (trần 60), 5 thẻ chương dài nhất 22 (trần 40), 0 chữ số. Phần thiếu: GDD chưa có bảng chuỗi thoại của chương 1, `cot-truyen.md` mục 13 ghi "Đây là câu mẫu để giữ giọng, chưa phải bảng chuỗi của game", `strings/strings.tsv` chỉ có khuôn `story.box`, `story.radio`, `story.bubble`, `story.line` (dòng 185-187, 198) | gd-story viết bảng chuỗi thoại MVP: cảnh các mốc C1.1 tới C1.9, cảnh đánh thức Ingrid và Linh, lời radio (C1.1, cửa D1), lời theo trạng thái 4 biến thể (luật 14), lời Tikko ở cảng (luật 15), lời bong bóng C1.8. Sau đó đếm lại |
| 16 | Thoại đúng số người tỉnh dậy | gd-story | THIẾU | Câu mẫu và dòng Sổ tay hiện có không gọi số người (2 kết quả máy bắt là "các người" ở `VO_SER_02`, `VO_SER_03`, Daskel nói về loài người, đúng). Cảnh tỉnh dậy có biến thể 1, 2-3, 4 người (`cot-truyen.md` mục 2.7). Cùng lỗ hổng hàng 15: lời chương 1 chưa viết nên chưa chấm được "không câu nào sai" | Đi cùng bảng chuỗi ở hàng 15. `VO_ING_02` ("Trừ người", ngữ cảnh nhìn buồng tắt) phải gắn nơi phát ở Station Cinder, vì 4 người thì Ember không có buồng tắt (biên 11) |
| 17 | Che tên người nói | gd-story | CHỜ BUILD | Giọng đủ để thử: bảng từ khóa và `VO_ING_01-03`, `VO_LIN_01-03` ở `cot-truyen.md` mục 13 | Không cần build, cần người đọc ngoài phòng: đưa 6 câu che tên cùng mô tả người vớt, mỗi người vớt đúng từ 2 trên 3 |
| 18 | Sổ tay chương 1 | gd-story | THIẾU | Có 9 dòng tóm tắt `SO_C1_1_TT` tới `SO_C1_9_TT` và mục tiêu C1.2 tới C1.9. Sau khi C1.9 xong không có dòng mục tiêu: mốc kế tiếp C2.1 là `Sau MVP`, dòng chương 2 tới 5 "viết khi dựng chương đó" (mục 13). Trái `cot-truyen.md` luật 10 và tiêu chí "luôn có một dòng mục tiêu" | Lead hoặc GDM chốt bản MVP làm gì sau C1.9. Đề xuất: thêm một dòng mục tiêu chỉ dùng cho bản MVP, ví dụ `SO_MVP_MT` "Hết phần chơi thử. Trạm vẫn mở để chơi tiếp." (dưới 60 ký tự, không chạm nội dung Sau MVP) |
| 19 | Biết việc kế tiếp | gd-story | THIẾU | `cot-truyen.md:897` đo sau C1.9, nhưng ở MVP không có việc kế tiếp nào được định nghĩa (cùng nguyên nhân hàng 18). Người chơi thử không có đáp án đúng để nói | Chốt hàng 18 rồi đổi tiêu chí theo một trong hai: (a) đo ngay trước C1.9, sau mốc C1.7 hoặc C1.8, (b) giữ sau C1.9 và đáp án là dòng hết phần chơi thử. Đề xuất (a), vì đo được việc người chơi có đọc được hướng đi hay không |
| 20 | Bị kéo về khi đang kéo buồng | gd-story | CHỜ BUILD | Luật khớp: `cot-truyen.md:162` (luật 5), `:746` (biên 2), `:757` (biên 13), `gdd/he-thong/nguoi-choi.md:355` (gd-character sửa ngày 2026-12-23, trước đó ghi buồng nằm lại chỗ thả) | Dev cần build có Station Cinder, buồng của Ingrid kéo được và ép được trạng thái bị kéo về. `vat-pham.md:37` ("điểm cũ") nên được gd-items làm rõ, không chặn |
| 21 | Mốc và manh mối khi co-op | gd-story | CHỜ BUILD | Luật đủ: `cot-truyen.md` luật 4 (ghi Sổ tay cả nhóm), luật 19 (mỗi người xem mỗi cảnh nhiều nhất một lần), mục 2.2 và 11. `ux-ui.md:156` Sổ tay chung của nhóm | Dev cần build 2 máy có Station Cinder, vật `STY-101` nhặt được, Sổ tay UI-19 đồng bộ |
| 22 | Ngày sớm nhất xong chuỗi mốc | gd-economy | THIẾT KẾ ĐẠT | Sàn 7, 5, 8, 3, 3 ở `cot-truyen.md` mục 5 khớp `san_ngay_truyen` trong `sim/economy/tham-so.json`. Sim chặn cứng: `sim/economy/sim-kinh-te.py:412`. Bảng `moc-chuong`: chương 1 đóng ngày 7 với 2 tới 4 người ở cả 3 kịch bản, ngày 8 (trung bình, tốt) và 9 (tệ) với một người | Không cho MVP. Sàn là đầu vào của sim, nên sim không tự chứng minh chuỗi mốc cần 7 ngày. Phần đó là bảng tính tay của gd-story. Lệch ở chương 4, xem mục 4 |
| 23 | Di chuyển 8 hướng và Hãm | gd-character | CHỜ BUILD | NC:58, NC:60 (Hãm 36 u/s2, từ 6,0 u/s đi thêm 0,5 u) | Dev cần cảnh có điểm đích và log khoảng cách dừng |
| 24 | Hành lang hẹp | gd-character | CHỜ BUILD | NC:489 (rộng 1,5 u, dài 20 u, từ 5 người thử, từ lần 3 trở đi ít nhất 90% lượt không chạm) | Dev cần cảnh hành lang và đếm chạm tường. TSV viết gọn "không chạm tường sau 3 lần thử", đề xuất chép theo NC:489 |
| 25 | Tham số trong khoảng an toàn | gd-character | CHỜ BUILD | NC mục 3 (từ NC:278): rà tay, mọi số khởi điểm nằm trong khoảng an toàn | Dev cần `PlayerTuning` chỉnh được, ghi lý do và ngày thử khi lệch |
| 26 | Không kẹt trạng thái | gd-character | CHỜ BUILD | Bảng trạng thái NC mục 2.3: mỗi trạng thái có đường ra, Ngạt tối đa 12 giây (NC:129), tự gỡ kẹt địa hình (NC mục 2.1 điểm 9). Chưa có sim trạng thái | Dev cần bot chạy 1000 chuyến trên build (NC:491) |
| 27 | Sơ cứu | gd-character | CHỜ BUILD | NC:105, NC:168, NC:492, `gdd/sheet/Player.tsv` dòng 8 và 12, sự kiện `player_first_aid_start` và `_end` trong `Event Tracking.tsv`. Đủ 4 ý của tiêu chí | Dev cần 2 client và hiện Oxy hai bên trước và sau. "Trừ hao 3 giây" tính theo hao thực của người cứu (môi trường và tải có nhân, NC mục 2.2 điểm 3 và 6), test ở vùng đủ cấp và túi dưới 60% thì bằng 3 điểm |
| 28 | Bị kéo về | gd-character | THIẾU | NC:107 và NC:151 (giữ 1 món ghim, không mất Tally). Lỗ: `ux-ui.md` HUD-04 có trạng thái "Chưa ghim". Không luật nào nói ghim chuyển sang đâu khi món ghim rời túi (thả, trao, dùng), và ghim tự đổi có đè ghim tay không. Khi đó túi còn đồ mà giữ 0 món | Đề xuất luật (cần GDM): túi còn đồ thì luôn có 1 món ghim, món ghim rời túi thì tự ghim món hiếm nhất còn lại, ghim tay giữ nguyên tới khi món đó rời túi. Kèm: NC:151 và `vat-pham.md`:43 ghi "1 vật đang kéo" gồm cả buồng ngủ đông, còn NC mục 4 và `cot-truyen.md` luật 5 ghi buồng chưa về trạm thì chuyến sau ở vị trí gốc, tức bị kéo về không mang được buồng về. Đề xuất chỉ lồng mẫu ghim được (gd-items cùng sửa) |
| 29 | Thoát game khi đang ngạt | gd-character | THIẾU | Tiêu chí ghi chung "chỉ giữ đúng 1 món ghim". K23 và C10 (`00-khung-game.md`:161, 181), NC:271: chỉ khách giữ 1 món. Chơi một mình hoặc host thoát thì về điểm lưu, giữ 0 món của chuyến | Đã sửa NC:372 cho đủ ca. Đề xuất sửa TSV: "Khách thoát khi đang ngạt thì giữ đúng 1 món ghim. Một mình hoặc host thoát thì về điểm lưu, chuyến vẫn tính" |
| 30 | Bình Oxy bậc 0 và 1 | gd-character | CHỜ BUILD | NC:183 và bảng 2.6 (330, 450 Oxy, 80, 100 Khối), khớp `Player.tsv` và `Upgrade.tsv` (330 lên 450) | Dev cần nút đổi bậc và HUD hiện Oxy, tải |
| 31 | Tỉ lệ bị kéo về vì ngạt | gd-character | THIẾU | SIM mục 2, một người, chương 1 đến 5: cẩn thận (trung bình) 1, 1, 3, 0, 0% đạt. Tham 10, 36, 41, 29, 13%: chương 1, 3, 5 ngoài 15 đến 40%. MVP là chương 1: một người 10%, 2 người 2% (SIM mục 1) | `so-hien-hanh.md` đã ghi chấp nhận lệch, đo lại ở playtest, nhưng số đó là một người. Đề xuất GDM: chấm hàng này bằng playtest 2 người, hoặc gd-tech và gd-world chỉnh cho chương 1 |
| 32 | Thời lượng chuyến chương 1 | gd-character | THIẾT KẾ ĐẠT | SIM mục 1, kịch bản trung bình: 1 người P50 4,4 phút (P10 đến P90 4,0 đến 4,7), 2 người 4,3 phút (3,7 đến 4,7) | Lưu ý: kịch bản tốt 2 người P50 3,8 phút, dưới khung. SIM chỉ đo map tổng, chưa có map nhánh và vớt người. Đo lại trên build |
| 33 | Ghim món trước lần ngạt đầu | gd-character | CHỜ BUILD | NC:484, T11 (`ux-ui.md`, `Tutorials.tsv`), sự kiện `ux_pin_changed` có `source` (auto, player) | Dev cần ghi sự kiện đó. Cần GDM chốt "ghim" là người chơi tự đổi: game đã ghim sẵn, người hài lòng với món mặc định sẽ không đổi nên 70% khó đạt |
| 34 | Cứu nhau khi co-op | gd-character | CHỜ BUILD | NC mục 8, đo từ `player_choking_start` và `player_choking_end.result = rescued`. SIM không chứng minh được: giả định sẵn 50% đồng đội tới kịp (`chuyen.json` pCuuMoiDongDoi), chỉ mô phỏng một người | Dev cần 2 người và 2 sự kiện. Rủi ro của luật mới: người cứu phải từ 60 Oxy và tới nơi trong 9 giây đầu, theo dõi tỉ lệ hủy |
| 35 | Bình Oxy nhỏ không phá cân bằng | gd-character | THIẾU | Trần có: tối đa 2 bình, 25% dung lượng mỗi chuyến (NC mục 2.2 điểm 7, K26). SIM mục 3c chỉ in P50 và tỉ lệ kéo về (chương 1, 2 bình: trung bình 4,3 phút), không in tỉ lệ chuyến dài vượt khung | Đã nhờ gd-tech in tỉ lệ chuyến trên 6 phút ở chương 1 khi mang 0 và 2 bình |
| 36 | Nhận diện 4 preset người chơi | gd-character | THIẾU | TSV ghi 106 px một u. HS:33, HS:312 và DECISIONS 2026-12-20 ghi 108 px. TSV cũng thiếu lần lặp ở 72 px (720p) | Đề xuất sửa TSV thành 108 px, thêm 72 px. `ux-ui.md` mục Điểm tự quyết còn nhắc 106 (gd-ux). Sau khi sửa số thì là CHỜ BUILD (cần silhouette preset 1, 2) |
| 37 | Nhận diện người vớt và thương nhân | gd-character | CHỜ BUILD | HS:313 và HS mục 2b (silhouette Ingrid, Linh, Tikko) | Cần art tô đen ba nhân vật và người thử |
| 38 | Bảng màu mỗi nhân vật | gd-character | CHỜ BUILD | HS:314. Tính HSV màu nhận diện: Việt S=88, Jonas 86 (từ 70%), Ingrid 42, Linh 37, Tikko 35 (tới 45%), đạt | Cần sprite thật để đếm màu chính và lấy mẫu |
| 39 | Lắp thử bộ đồ | gd-character | CHỜ BUILD | HS:315 và bảng biến thể mục 7 (MVP 9 mảnh: bình 2, vỏ 1, bộ đẩy 2, túi 2, đai 2) | Đã sửa HS:315: ở MVP "bậc cuối" là bậc cuối có art MVP, khớp cột Notes. Cần art mảnh |
| 40 | Phân biệt màu trong cùng cảnh | gd-character | CHỜ BUILD | 10 cặp trong Việt, Jonas, Ingrid, Linh, Tikko tính từ hex ở HS: cả 10 cặp đạt từ 25 độ Hue hoặc 25 điểm bão hòa (sát nhất Jonas và Ingrid: 22 độ Hue, 43 điểm bão hòa) | Cần sprite thật. TSV bỏ nhánh "25 điểm sáng" của HS:45, đề xuất thêm cho khớp |
| 41 | Đủ clip và biểu cảm MVP | gd-character | THIẾU | TSV đòi mọi nhân vật MVP đủ 8 biểu cảm. HS mục 7 bảng NPC: Ingrid, Linh, Tikko mỗi người 5 | Đã sửa HS:317. Đề xuất sửa TSV: "người chơi 8 biểu cảm, Ingrid, Linh, Tikko 5". Sau đó là CHỜ BUILD |
| 42 | Hồ sơ không đổi theo số người | gd-character | THIẾT KẾ ĐẠT | HS mục "Co-op 1 đến 4 người", HS:349: chỉ đổi số preset hiển thị và số buồng tắt | Không |
| 43 | Va chạm 4 preset bằng nhau | gd-character | CHỜ BUILD | HS:43, NC mục 2.1 điểm 7, `Player.tsv` (bán kính 0,4 u mọi preset) | Dev cần collider chung 0,4 u, không theo scale preset |
| 44 | Báo trước đòn | gd-combat | THIẾU | Đạt: Lao chích 0,7 s (CB:345), Lao cắn 0,7 s, Phóng điện vòng 2,5 u 1,0 s (CB:346-347), Scrapmaw húc 1,0 s, lõi 4 u 1,3 s (CB:405). Hình và tiếng: CB:119, CB:626-627. Chưa đạt: quét xúc tu nón 120 độ tầm 4 u chỉ 0,8 s, luật 8 (CB:119) không nói đòn nón tính là hẹp hay vùng | Đề xuất Đ1. Sau khi chốt, dev cần build có đủ 6 đòn để kiểm hình và tiếng |
| 45 | Miễn sát thương và Lướt | gd-combat | CHỜ BUILD | Luật 2 (CB:113), luật 4 (CB:115), E2 (CB:538), thứ tự khung (CB:259). Khớp NC:61, NC:120, NC:286 | Dev cần scene thử cho hai đòn trúng cùng khung và ghi log Oxy, thời điểm trúng, thời điểm lướt |
| 46 | Choáng và hệ số giảm | gd-combat | THIẾT KẾ ĐẠT | Luật 13, 17 (CB:127, CB:131). Trần theo luật: Choáng 4 s rồi miễn 2 s nên tối đa 40 trên 60 giây, tức 66,7%, dưới 70% với mọi loài và mọi số người. SIM mục 3: 18 đến 32% ở 4 người | SIM chỉ đo loài cỡ M, L Sau MVP, chưa đo 3 loài cỡ S của MVP. Đề xuất Đ5 |
| 47 | Bắt sống cỡ nhỏ | gd-combat | CHỜ BUILD | Luật 19 tới 21 (CB:140-148), E4 (CB:540), E5 (CB:541), E18 (CB:554). Lớp Nhẹ hệ số 1,00: NC:70 | Dev cần Súng lưới, Lồng mẫu, bầy từ 5 con cỡ S, và nút đặt lồng còn 1 chỗ |
| 48 | Chất lượng mẫu | gd-combat | CHỜ BUILD | Luật 22, 23 (CB:149-150), khớp luật M3 (VP:62) | Dev cần đặt được Sinh lực con vật ở 70%, 69%, 30%, 29% rồi bắt, và Kết nhanh một con đang Choáng |
| 49 | Ghim lồng | gd-combat | CHỜ BUILD | Luật 25 (CB:152), khớp NC:107 | Dev cần lồng 3 con khác sao, ghim lồng rồi để Ngạt hết 12 giây. Tiêu chí chỉ đúng khi món ghim là Lồng mẫu, xem Đ5 |
| 50 | Bắt sống giá trị hơn hạ | gd-combat | THIẾT KẾ ĐẠT | K9 với Lưới cuộn định mức, tính lại từ VP:213-215: Driftmoth 1,50, Skitter Ray 1,50, Sting Krill 1,60. Ròng mỗi phút (SIM mục 2) Súng lưới 1,33, 3,41, 1,08, bắt tay 1,10, 2,71, 1,02. MVP không có loài cỡ M bắt được | Sting Krill tính 1/3 Lưới cuộn mỗi con. Bắn trượt hoặc chỉ dính 1 con thì tỉ lệ còn khoảng 1,10. Theo dõi số con dính mỗi phát ở playtest |
| 51 | Loài và boss MVP | gd-combat | THIẾT KẾ ĐẠT | Nhãn MVP đúng 4 loài DL-G01, G02, G04, G05 (CB:20-24) và BS-1 (CB:39). Arc Eel chỉ hạ: CB:24, CB:526, `Enemy.tsv`. Map ghi MVP 4 loài: `map.md`:420 | Khi có build: kiểm bảng sinh không gọi ID nào mang nhãn Sau MVP |
| 52 | Boss Scrapmaw chơi một mình | gd-combat | THIẾU | Hạ một mình P50 là 1,8, 1,2, 1,0 phút (tệ, trung bình, tốt), xong 100%: đạt. Xua đi P50 là 1,3, 0,8, 0,7 phút (CB:425-431): trung bình và tốt dưới 1 phút. Cửa không khóa, hồi đầy sau 10 giây: luật 36 (CB:180), đạt | Đề xuất Đ2, Đ3, Đ4 |
| 53 | Co-op chia hệ số | gd-combat | THIẾT KẾ ĐẠT | Tính lại từ công thức CB:589, CB:596: Vành đai ngoài 1, 1,54, 1,88, 2,11, boss 1, 1,6, 2,2, 2,8, gánh kiểu chia 1,00 ở mọi số người. SIM mục 4 ra 1,00 | Khi có build 2 người: kiểm hệ số tính lúc kẻ địch sinh ra và lúc vào phòng boss |
| 54 | Né đòn trong prototype | gd-combat | THIẾU | `tools/prototype/bay.html`:67 đặt báo trước 0,5 s, tiêu chí cần 0,7 s và 1,0 s. Dòng 294 chỉ có vùng tròn, không có đòn hẹp, và tính lần né bằng lướt là né được. Chưa có lần thử với người mới trong `qa/playtest/2026-11-23` | Đề xuất Đ6, rồi thử với người mới |
| 55 | Cổng kiểm vật phẩm | gd-items | THIẾT KẾ ĐẠT | `sim/vat-pham.mjs` thoát 0, in "Số vật phẩm: 146. Công thức: 84. Lỗi kiểm: 0". Chạy `--ghi` trên bản sao: bảng trong VP trùng, chỉ lệch giờ sinh ở `VP:537` | Không |
| 56 | Nguồn nhận và nguồn tiêu | gd-items | THIẾU | Script chỉ kiểm có nguồn và tiêu, không kiểm nhãn MVP. Đo thêm 37 vật phẩm MVP trong khối ITEM: 36 đạt, STY-102 chỉ tiêu ở sửa KH08 là Sau MVP (`VP:145`, điểm tự quyết 29 ở `VP:697`) | GDM chọn. Đề xuất: tiêu chí trừ vật nhiệm vụ mang sang chương sau (sửa TSV), không đổi nhãn STY-102 |
| 57 | Công thức dùng vật phẩm có thật | gd-items | THIẾT KẾ ĐẠT | Script 0 lỗi "đầu vào không có trong ITEM LIST". Tab Recipe: 143 dòng nguyên liệu nêu tên cụ thể đều có trong tab ITEM LIST, 0 sai. Nguyên liệu 84 công thức khớp script (16 dòng chỉ khác cách ghi mã loài) | Không |
| 58 | Tài nguyên riêng mỗi dải | gd-items | THIẾT KẾ ĐẠT | Khối ITEM (`VP:388` tới `VP:403`): Vành đai ngoài 6, Vành đai trong 4, Vùng trung tâm 5, Cradle 1. Script kiểm mỗi dải từ 2 | Không |
| 59 | Biên lợi công thức | gd-items | THIẾT KẾ ĐẠT | Khối RECIPE `VP:316` trở đi, công thức MVP: COM 1,30 đến 1,45, kiện thô 1,00, kiện tinh 1,10 và 1,15, tiêu hao 1,00. Lồng (RCP-126) lấy đúng GTĐ mẫu sống, không có hệ số | Câu "trừ Lồng cỡ M (0,24)" trong TSV đã lỗi thời: RCP-128 nay không có hệ số và là Sau MVP. Đề xuất GDM bỏ câu đó |
| 60 | Mẫu sống trên hạ | gd-items | THIẾT KẾ ĐẠT | Khối SPECIES `VP:213` tới `VP:227`: tỉ lệ ròng cỡ S và M từ 1,50 đến 1,80. Sinh thiết cỡ L 0,45, đứng ngoài | Không |
| 61 | Không ghi giá Tally trong tab vật phẩm | gd-items | THIẾT KẾ ĐẠT | Tìm "Tally" trong VP: chỉ có câu trỏ sang kinh tế (nâng cấp, giá thùng, Shop), không có con số giá. Tab Recipe chỉ ghi "Giá Tally ở tab Upgrade" | Không |
| 62 | Đủ số lượng nhãn MVP | gd-items | THIẾT KẾ ĐẠT | 6 RES, 5 COM, 9 CGO, 6 UPG, 2 CON, 5 dụng cụ cộng chìa TOL-401, loài 111, 112, 113 bắt sống và 114 chỉ hạ. Script kiểm đúng 1 kiện chế (CGO-113) | Không |
| 63 | Không còn dấu chờ | gd-items | THIẾT KẾ ĐẠT | Đã sửa 4 chỗ cũ trong VP (bảng dưới). Tìm "[CHỜ", "chờ gd", "TBD", "TODO": còn `VP:631` (câu tiêu chí) | Không |
| 64 | Sim vật phẩm | gd-items | THIẾU | Có: lồng ròng 1,50 đến 1,60 cho 111 tới 113 (`VP:235` tới `VP:237`), bảng GTĐ mỗi giây từng điểm (`gdd/he-thong/kinh-te-tien-trinh.md` khối tay-khoan). Không sim nào in: thời gian làm đầy túi, thu nhập một ngày của chuỗi thô so với chuỗi tinh, mức trội chiến lược nhặt | gd-tech thêm 3 số này vào `sim-chuyen.mjs` hoặc sim kinh tế |
| 65 | Giá trị đồ mỗi chuyến | gd-items | THIẾT KẾ ĐẠT | `tools/ket-qua/sim-chuyen.md` (2026-12-20) mục 1, chương 1, một người: tệ 84,8, trung bình 102,1 (dòng 24), tốt 104,2, tham 94,6 GTĐ | Không |
| 66 | Thời gian làm đầy túi | gd-items | THIẾU | Sim không in chỉ số này. Đo tạm: chuyến về vì đầy túi thì túi đầy ở 93% thời lượng chuyến (trung bình), 93 đến 94% ở cả 4 kịch bản, ngoài khoảng 60 đến 70% | Xem phản biện 1. `sim/economy/tham-so.json:197` đang giả định 0,65 |
| 67 | Chuyến dùng đủ khoan, nạy, hạ | gd-items | THIẾU | Sim không in. Đo tạm, chương 1 một người, chuyến không bị kéo về: trung bình khoan 100%, nạy 97%, hạ 60%, đủ cả ba 58% (tệ 25%, tham 61%, tốt 83%), mục tiêu trên 90% | Phần hạ phụ thuộc xác suất giao chiến `[GIẢ ĐỊNH]` trong `tools/tham-so/chuyen.json`. Xem phản biện 2 |
| 68 | Kiện tinh trên kiện thô | gd-items | THIẾU | Chương 1 (MVP) chỉ có 1 kiện tinh CGO-113, CGO-111 và 112 là Sau MVP. "Sau chương 1" nằm ngoài MVP, không sim nào đo tỉ lệ này | Đề xuất GDM chuyển hàng này sang Sau MVP |
| 69 | Hiểu vì sao đồ đáng nhặt | gd-items | CHỜ BUILD | Luật đủ: `VP` mục 1 và 2.2, chỉ số trải nghiệm ở mục 8 | Dev cần một chuyến chơi được có túi Khối, thả đồ, độ hiếm nhìn thấy, về trạm thấy chỗ dùng |
| 70 | Sinh bố cục Vành đai ngoài | gd-world | THIẾT KẾ ĐẠT | Chạy lại bằng bản JS độc lập (K1): 5 seed, mỗi seed 1000 chuyến liền nhau, 0 bố cục cuối lỗi, 0,00% dự phòng. Luật `map.md:179`, `map.md:180`, kho mảnh `map.md:643` | Đạt ở mức cổng và lưới mảnh. Trong mảnh: chốt D1, D2 trước khi dựng mảnh có thiên thạch. `sim/bo_cuc.py` chưa chạy lại (máy không có Python) |
| 71 | Đa dạng bố cục | gd-world | THIẾT KẾ ĐẠT | Cùng lần chạy K1: trùng lớn nhất 5 trên 10 ô ở cả 5 seed, trung bình 1,39 tới 1,45, beacon trùng ô 0 lần | Không. Thiên thạch nằm sẵn trong mảnh, không đổi ID mảnh hay ô beacon (`map.md:270`) |
| 72 | Thời lượng chuyến chương 1 (map) | gd-world | THIẾT KẾ ĐẠT | `tools/ket-qua/sim-chuyen.md:105`: P50 4,4 phút, mục tiêu 4 tới 6. Tham số không đổi số từ lần chạy đó (K2) | Sim chưa tính thiên thạch làm đường vòng dài hơn. Phép tính ước K4: thêm khoảng 0,1 phút, vẫn trong mục tiêu |
| 73 | Tỉ lệ bị kéo về (map) | gd-world | THIẾU | `tools/ket-qua/sim-chuyen.md:110`: tham chương 1 là 10%, tiêu chí 15 tới 40%. Cẩn thận đạt: trung bình 1%, tốt 0% (dưới 5%) | Số không đạt tiêu chí. `so-hien-hanh.md:68` đã chấp nhận lệch và hẹn đo ở playtest, tiêu chí chưa sửa theo. Xem D3 |
| 74 | Báo trước hazard | gd-world | CHỜ BUILD | Luật `map.md:107`, `map.md:409`. H01 vệt bụi 1,5 giây và chỉ báo mép 1 giây, H02 1 giây, H03 1 giây (`map.md:398` tới `400`). Sự kiện đo `hazard_warn` (`ky-thuat.md:210`) | Dev cần một mảnh có đủ H01, H02, H03 và log `hazard_warn` kèm lúc trúng. Chốt D4, D5 trước khi làm chỉ báo |
| 75 | Hazard trừ Oxy | gd-world | CHỜ BUILD | H01 trừ 8, H02 trừ 12 mỗi lần phóng tối đa một lần mỗi người, H03 không trừ (`map.md:398` tới `400`), khớp tab Zone hàng 14 tới 16. Log: `player_hit` có `source_id` và `dmg_final` (`ky-thuat.md:163`) | Dev cần cho người chơi trúng từng hazard và đọc log: 8, 12, và không có dòng trừ Oxy của H03 |
| 76 | Chơi một mình ở Station Cinder | gd-world | CHỜ BUILD | Đường đi đúng cả ba trạng thái cửa theo tọa độ greybox (K3): trước boss không tới được C7, C8, buồng Linh, sau boss tới được hết. Rút qua D1 tới B3 không qua C7. Luật `map.md:216`, `map.md:217`, `combat-driftlife.md:180`. Oxy lần 2 một mình ước 257 trên bình 330 (K3) | Dev cần scene Cinder, kéo buồng, D1, BS-1 có hai cách kết, B1, B2, B3. Người chơi tệ dễ hết Oxy nếu đi một mạch với bình bậc 0, xem K3 |
| 77 | Trạng thái sau lần 2 | gd-world | CHỜ BUILD | `map.md:150` giữ trạng thái, `map.md:687` D1 và vách giữ mở, `map.md:685` B2 bật sau boss, `combat-driftlife.md:179` boss không sinh lại. Save có cửa, vách, boss đã kết (`ky-thuat.md:141`) | Dev cần save, tải lại, vào Cinder lần 3 và đọc 4 trạng thái. B2 suy từ boss đã kết, không cần trường riêng |
| 78 | Lối ra map nhánh | gd-world | CHỜ BUILD | Luật `map.md:151`. Cinder: cửa ra ở x = 0 (`map.md:678`), beacon B1, B3, và B2 sau boss. K3: từ cửa vào tới B1, B3 thông ở cả ba trạng thái | Greybox chưa có. Dev dựng theo `map.md` 6.5 rồi gd-world đi thử |
| 79 | Nhóm 4 người | gd-world | THIẾT KẾ ĐẠT | `tools/ket-qua/sim-chuyen.md:112` tới `115`: thấp nhất 61% (kịch bản tốt, chương 1), mục tiêu từ 60%. k(N) từ `map.md:448` | Dư đúng 1 điểm: đổi số nhặt, túi hay loài thì phải chạy lại. MVP chơi 2 người: thấp nhất ở chương 1 là 76% (`sim-chuyen.md:29`) |
| 80 | Thoát giữa chuyến (map) | gd-world | CHỜ BUILD | Bốn nguồn khớp nhau: `map.md:567`, `map.md:568`, `nguoi-choi.md` 2.9 luật 5 và 6, `ky-thuat.md:125` luật 18c, khung K23 và C10 (`gdd/00-khung-game.md:161`, `181`) | Dev cần save: thoát giữa chuyến 1 và giữa chuyến 2, một mình rồi host, mở lại đọc `soChuyenDaDi` và kho |
| 81 | Giờ giao thương chương 1 một người | gd-quan | THIẾT KẾ ĐẠT | SIM:185: 24,7 trên 25 tàu (99%), rảnh 14%, 230 giây. Cấu hình ở TVC:410 | gd-tech chạy lại sim. Khi có build: một người chơi thật một giờ giao thương 25 tàu |
| 82 | Giờ đến tàu | gd-quan | THIẾU | Tàu đầu giây 2 và trần 300 giây đúng (TVC:199, TVC:139, SIM:184 tới 195 chạm trần 0%). "Mọi tàu tới trong 225 giây" không đúng: luật 70 cho mỗi khoảng lệch 22% mà không chặn tổng. Xem bảng T1 | Đề xuất Đ1, GDM quyết |
| 83 | Giờ giao thương chương 1 với 1 đến 4 người | gd-quan | THIẾT KẾ ĐẠT | SIM:185, 188, 191, 194 khớp đủ 16 số của tiêu chí | gd-tech chạy lại sim. Phần 3 và 4 người là Sau MVP (TVC:412, 413) nhưng cột Phiên bản ghi MVP |
| 84 | Thời lượng giờ giao thương | gd-quan | THIẾT KẾ ĐẠT | SIM:184 tới 195: 228 tới 256 giây ở trễ 1 tới 3 giây, chạm trần 0%. Trễ 2 giây là 230 tới 252 giây | Số này đo với danh mục đủ hàng. Hết danh mục thì kết thúc sớm (TVC:139), giờ giao thương đầu chỉ 23 tới 33 giây (TVC:196). Đề xuất Đ4 |
| 85 | Số tàu theo số người | gd-quan | THIẾT KẾ ĐẠT | TVC:410 tới 413 và TVC:128: 25, 55, 55, 60 tàu, luôn 3 cửa neo. SIM:38, 65, 86, 108 (mục 2) đều đạt mục tiêu | gd-tech chạy lại sim |
| 86 | Tàu rời chưa giao | gd-quan | CHỜ BUILD | TVC:137 (luật 32), TVC:223, 224, TVC:433. Ba lý do rời có trong sự kiện `ship_left_unserved`, `ky-thuat.md:188` | Dev cần log Tally, danh mục, điểm cảng trước và sau khi tàu rời theo cả ba lý do |
| 87 | Nghỉ giao thương | gd-quan | CHỜ BUILD | TVC:124 (luật 19), TVC:189 (luật 63), TVC:194 (luật 65), TVC:437 | Dev cần nút Nghỉ bán, log kho và trạng thái cửa khí tới ngày mới |
| 88 | Nhặt thùng đồng thời, 2 người | gd-quan | CHỜ BUILD | TVC:236, TVC:435, `ky-thuat.md:240` | Dev cần hai máy gửi yêu cầu nhặt cùng một thùng trong cùng một nhịp của host |
| 89 | Giờ giao thương đầu tiên | gd-quan | CHỜ BUILD | TVC:196 (luật 67), `ux-ui.md:475`. SIM:25 tới 27: 2 tàu xong, 23, 28, 33 giây | Dev cần thế giới mới có ít nhất 2 thùng phế liệu trong kho. Kho chỉ đủ 1 thùng thì có 1 tàu, tiêu chí chưa ghi ngoại lệ này (Đ4) |
| 90 | Mở giao thương | gd-quan | CHỜ BUILD | TVC:193, 194 (luật 64, 65), TVC:189 (luật 63), TVC:463, 464 | Dev cần co-op 2 người, một người còn ngoài chuyến, và log mở giao thương |
| 91 | Điểm cảng | gd-quan | THIẾT KẾ ĐẠT | TVC:154 (luật 40), không nhân theo số người. SIM:185, 188, 191, 194: 46, 102, 105, 111 điểm | gd-tech chạy lại sim. Khi có build: log điểm từng tàu |
| 92 | Lồng sinh vật sống ở chương 1 | gd-quan | CHỜ BUILD | TVC:200 (luật 71): tàu thứ 9, ngày chẵn lồng sống, ngày lẻ đồ Trái Đất. Trước khi có Súng lưới thì mọi ngày là đồ Trái Đất | Chưa có sim nào sinh lịch 100 ngày, SIM chỉ thử đơn đồ Trái Đất. Dev cần bộ sinh lịch có seed để in 100 ngày |
| 93 | Nhóm hàng | gd-quan | THIẾT KẾ ĐẠT | `validate-gdd.mjs` chạy 2026-12-23: 10 file, 391 ID, 0 lỗi, có kiểm nhóm hàng ở dòng 186. Đếm riêng: 29 ID CGO ở `vat-pham.md`, 29 ID ở TVC:68 tới 82, khớp hết, không ID nào ở hai nhóm | Không |
| 94 | Sửa khoang | gd-quan | CHỜ BUILD | TVC:99 (luật 3), TVC:451, 452. Vật liệu 6 việc sửa chương 1 ở `vat-pham.md` mục 2.7 | Dev cần một khoang hỏng, kho thiếu rồi đủ vật liệu, và log tiến độ khi thả phím |
| 95 | Người vớt | gd-quan | CHỜ BUILD | TVC:116, 117 (luật 14, 15), TVC:103 (luật 7), khớp `cot-truyen.md:179` | Dev cần buồng ngủ đông kéo được, sang ngày, và quest sửa khoang |
| 96 | Hạng cảng | gd-quan | CHỜ BUILD | TVC:154, 155 (luật 40, 41). Ngưỡng khớp `kinh-te-tien-trinh.md` mục 3.5. Sim kinh tế ở đó: đủ điểm Hạng 2 ngày 7, Hạng 3 ngày 8 (chưa chạy lại, máy này không có Python). Luật 41 trước đây chưa nói ngưỡng tính trên tổng điểm, đã ghi rõ | Dev cần log điểm và hạng qua nhiều giờ giao thương, có một lần chạm trần chương |
| 97 | Sang ngày khi co-op | gd-quan | CHỜ BUILD | TVC:185, 186 (luật 59, 60), K23 ở `00-khung-game.md:161` | Dev cần 2 máy, một máy không bấm gì |
| 98 | Ra chuyến khi co-op | gd-quan | THIẾU | TVC:187 (luật 61) và C5 ở `00-khung-game.md:178`: không trả lời thì tính là ở lại. `ky-thuat.md:91` ghi không trả lời là đồng ý cho cả xác nhận ra chuyến, dev đọc file đó sẽ làm sai | gd-tech sửa `ky-thuat.md:91`, đã nhắn. Sửa xong thì hàng này thành CHỜ BUILD |
| 99 | Chuyến thứ 3 bị chặn | gd-quan | CHỜ BUILD | TVC:189 (luật 63), K22 ở `00-khung-game.md:160`, `nguoi-choi.md:263` | Dev cần đi đủ 2 chuyến rồi thử cửa khí |
| 100 | Chế trước khi co-op ra chuyến | gd-quan | CHỜ BUILD | TVC:176 tới 179 (luật 53 tới 56), C9 ở `00-khung-game.md:180`. Công thức thử: RCP-105 lọc băng 12 giây | Dev cần 2 người, một người về sớm, xưởng và danh mục nháp |
| 101 | Người vào sau | gd-quan | CHỜ BUILD | TVC:188 (luật 62), `cot-truyen.md:640` tới 643, `nguoi-choi.md:268` | Dev cần người thứ hai vào một thế giới tạo cho 1 người |
| 102 | Cổng máy UX | gd-ux | THIẾT KẾ ĐẠT | Lệnh trên, 0 lỗi. Kiểm chuỗi in nháy ở mục 3b của `ux/kiem-ux.mjs` | Script chỉ bắt buộc K1 đến K24, chưa bắt buộc K25 đến K27 (đã có hàng trong bảng 2.12) |
| 103 | Đường ra mỗi màn | gd-ux | THIẾU | `gdd/he-thong/ux-ui.md:53` đòi mọi hành động có phím và nút gamepad. HTR-01 có nút trả lời và Hủy (`ux-ui.md:295`), trạng thái Chờ nhóm có nút Xem bản đồ chuyến (bảng 2.5 UI-10), bảng phím Trong trạm không gán phím nào cho hai việc này | Đề xuất 1. Phần còn lại chờ build |
| 104 | Cảnh báo hai kênh | gd-ux | CHỜ BUILD | Cột "Tín hiệu không dựa vào màu" ở bảng 2.6, 2.7, luật 5 và 13 mục 2.1 | Dev cần HUD có đủ cảnh báo (Oxy, đòn, mạng, kiên nhẫn) và bộ lọc mù màu 4 nhóm |
| 105 | Chữ và tương phản | gd-ux | CHỜ BUILD | Luật 2 và 4 mục 2.1, bảng tham số mục 3 | Dev cần ảnh build ở 1280x720. Repo chưa có script đo tương phản mà tiêu chí nhắc ("script của art"), cần art hoặc gd-tech viết |
| 106 | HUD ở cỡ 200% | gd-ux | CHỜ BUILD | Cột trái tối đa 400 px (mục 3 và 5), thứ tự ẩn khi tràn ở mục 4 | Dev cần đổi được cỡ chữ 200% trên HUD thật để chụp HUD-01 đến HUD-05 |
| 107 | Đổi phím | gd-ux | CHỜ BUILD | Luật 1 mục 2.9 (Esc và Start cố định), `gdd/he-thong/nguoi-choi.md` mục 2.7 khớp | Dev cần UI-52 và lưu phím theo hồ sơ máy |
| 108 | Esc và Start | gd-ux | THIẾU | `ux-ui.md:64`: chỉ UI-34 (Ngạt) thì Esc không làm gì, ở HUD bay không có màn con thì Esc mở UI-50. TSV ghi ngược thành "Ở HUD bay ... Esc không làm gì". Nguồn sinh `qa/mvp-criteria-checklist.md:135` ghi đúng "UI-34" | Đề xuất 2 |
| 109 | Gợi ý không chặn | gd-ux | THIẾU | `ux-ui.md:52` cho 5 bước khi Oxy dưới 25% (T09, T15, T20, T34, T36), TSV ghi 3 | Đề xuất 3 |
| 110 | FTUE kích được | gd-ux | THIẾU | Bảng 2.10 và `kiem-ux.mjs` có 37 bước (T01 đến T37), `gdd/sheet/Tutorials.tsv` 37 hàng, TSV tiêu chí ghi 36 | Đề xuất 4. Khi có build, bot cần 2 máy khách để kích T33 đến T35 |
| 111 | Âm lượng và chú thích âm | gd-ux | CHỜ BUILD | `ux-ui.md:65`, strings `set.vol_*`, `set.captions`, mới thêm `cap.*` | Dev cần UI-51 và 4 kênh âm tách |
| 112 | Thoát giữa chuyến (UX) | gd-ux | CHỜ BUILD | `ux-ui.md:66`, UI-54, hàng UI-44 bảng 2.5 (Thử lại, Về menu chính), strings `confirm.leave_*` | Dev cần thoát được giữa chuyến và giả lập lưu lỗi. Ảnh UI-54 thiếu dòng "vẫn tính 1 chuyến" |
| 113 | Giờ giao thương không có chữ Thua | gd-ux | THIẾT KẾ ĐẠT | Tìm "thua", "thất bại" trong `strings/strings.tsv`: 0 dòng. Tìm trong câu trích ở `cot-truyen.md`, `tram-va-cang.md`, `ho-so-nhan-vat.md`, `GAME STORY.tsv`: 0 dòng | Kiểm lại trên bảng chuỗi của build |
| 114 | Co-op 2 người (UX) | gd-ux | CHỜ BUILD | `gdd/he-thong/ky-thuat.md:85` gửi Oxy 5 lần mỗi giây (0,2 giây, chưa tính mạng), luật 8 và 26 mục 2.1 | Dev cần 2 máy, đo trễ khung đồng đội |
| 115 | Đồng hồ xác nhận chung | gd-ux | CHỜ BUILD | `ux-ui.md:70` và HTR-01 (`ux-ui.md:295`): đủ 4 việc, 30 giây | Dev cần HTR-01 chạy với 2 máy. Phím trả lời xem hàng 103 |
| 116 | Đọc HUD Oxy | gd-ux | CHỜ BUILD | HUD-01, HUD-02 bảng 2.6, mục tiêu 3 trên 5 ở mục 8 | Playtest với build có vạch đủ về |
| 117 | Ghim món trước lần ngạt đầu (UX) | gd-ux | CHỜ BUILD | T11 bảng 2.10, sự kiện `ux_pin_changed` phân biệt tự động và người chơi (mục 6) | Playtest. Chỉ đếm lần ghim do người chơi vì game tự ghim món hiếm nhất |
| 118 | Selftest | gd-tech | Chưa nộp | | |
| 119 | Kết quả tất định | gd-tech | Chưa nộp | | |
| 120 | Giờ giao thương tính tay | gd-tech | Chưa nộp | | |
| 121 | Giả định in ra | gd-tech | Chưa nộp | | |
| 122 | Validator | gd-tech | Chưa nộp | | |
| 123 | Schema | gd-tech | Chưa nộp | | |
| 124 | Nhặt trùng khi co-op | gd-tech | Chưa nộp | | |
| 125 | Thùng khi co-op | gd-tech | Chưa nộp | | |
| 126 | Mất kết nối | gd-tech | Chưa nộp | | |
| 127 | Host thoát | gd-tech | Chưa nộp | | |
| 128 | Vào giữa chừng | gd-tech | Chưa nộp | | |
| 129 | File save | gd-tech | Chưa nộp | | |
| 130 | Xuất nhập dữ liệu | gd-tech | Chưa nộp | | |
| 131 | Danh mục bán | gd-quan | THIẾU | Trần 4 loại, chặn theo kho, danh mục rỗng: đủ (TVC:125, TVC:377, TVC:425). Trừ kho thì mâu thuẫn: TVC:547 và tiêu chí trừ đúng số thùng nhân 0,4 kiện, `vat-pham.md:90` đóng nguyên kiện và giữ thùng thừa. Xem bảng T2 | Đề xuất Đ2, Đ3, GDM quyết. Đã hỏi gd-items |
| 132 | Giao sai cửa neo | gd-quan | CHỜ BUILD | TVC:131 (luật 26), TVC:232, TVC:430 | Dev cần hai tàu ở hai cửa neo và log kiên nhẫn trước, sau khi giao sai |
| 133 | Bơm khí | gd-quan | CHỜ BUILD | TVC:133 (luật 28), `ux-ui.md` HCH-12. Luật 28 trước đây thiếu chữ "thả phím", đã sửa | Dev cần log bơm khí và tỉ lệ tàu bật lúc cập trên ít nhất vài trăm tàu |
| 134 | Tip | gd-quan | THIẾT KẾ ĐẠT | TVC:136 (luật 31). SIM:185, 188, 191, 194: tip kể cả bơm khí 26, 26, 29, 29% | gd-tech chạy lại sim. Tiêu chí chỉ nêu tip cơ bản, chưa nêu nhân 2 của Tàu vội và của đồ Trái Đất với Tikko (Đ4) |
| 135 | Giá thùng chương 1 | gd-economy | THIẾT KẾ ĐẠT | Script 2 tính lại từ GTĐ trong `vat-pham.md`: 37 giá (26 kiện, 11 lồng) khớp công thức, bảng 3.1 và `gdd/sheet/Shop.tsv`, 0 lệch. MVP: phế liệu 42, cáp 40, quặng 40, băng 42, mô sinh học 54, nước tinh khiết 64, đồ Trái Đất 76, đặc sản Vành đai ngoài 80. Lồng Driftmoth 65, Skitter Ray 75, Sting Krill 55. Hệ số 5 bậc khớp `tham-so.json` | Không. Lồng Arc Eel 400 nằm ngoài khoảng 55 đến 75, nhưng bắt sống Arc Eel là Sau MVP nên không tính |
| 136 | Cửa neo thứ 4 | gd-quan | Sau MVP | TVC:128, TVC:262 | Không chấm đợt này |
