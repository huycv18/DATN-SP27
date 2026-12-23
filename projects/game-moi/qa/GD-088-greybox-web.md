# GD-088: nghiệm thu mô tả greybox web

QA: gd-qa, 2026-12-23. Bản chấm: `mo-ta-greybox-web.md` và `greybox-map.json` sau khi gd-world sửa H03 và Choáng (`LayoutVersion` 2, `LayoutHash` 37946c47).

## Chấm lần cuối (2026-12-23, `LayoutHash` bf62a66f)

| Phần | Kết luận |
|---|---|
| Mốc 1 | ĐẠT |
| Mốc 2 | ĐẠT |
| Mốc 3 | ĐẠT, L16 đã đóng (chấm lại, xem dưới bảng) |
| `map.md`, `Zone.tsv` | ĐẠT |

Cổng kiểm: 0 lỗi, `--tu-thu` 67/67. Các mục bên dưới là kết quả hai lần chấm trước.

### Chấm lại L16: đóng

- Ba nơi cùng một luật (bỏ phương án cách Beacon dưới 8 u trước, chỉ bốc chunk động còn phương án): mô tả 8.1 và tiêu chí mốc 3 việc 3, `SpawnRules.HazardCandidateRule` = `HasValidPlacement`, `map.md` 2.4 điểm 7.
- Script riêng theo đúng chữ, seed 1 đến 1000 và 5001 đến 5500: 0 map dưới 3 chunk bật hazard, ít nhất 8 chunk ứng viên, chunk Thưởng nào cũng bật. Node 15 / 17 / 19, nhóm 6 / 7 / 8. Chỉ đòi có marker thì ra 11 trên 1000, khớp số gd-world.
- `kiem-greybox` 0 lỗi, `--tu-thu` 67/67. `validate-gdd` 0 lỗi.
- Ghi chú nhẹ, không chặn: 8.1 không nói 8 u đo tới đâu. Đo tới mép vùng gây hại (như cổng kiểm) thì đúng. Dev đo tới tâm hoặc đường tâm thì 12 trên 1000 seed có hazard cách Beacon dưới 8 u tính tới mép (vẫn đủ 3 chunk). Đề xuất thêm "tính tới mép vùng gây hại hoặc đẩy".

Mục L16 bên dưới là mô tả lỗi trước khi sửa.

### Lỗi cũ

| Lỗi | Trạng thái | Bằng chứng |
|---|---|---|
| L14 H01 | Đóng | `HitInterval` 2. Mô phỏng ở bảy độ lệch 0 đến 1,35 u: đúng 1 lần trúng, 8 Oxy, văng 0,66 u |
| L15 số ca tự thử | Đóng | Mô tả không còn ghi số ca |
| L8 rải nội dung | Đóng phần thiếu dữ liệu | Có `SpawnEntry`, `SpawnEntryScope`, `SpawnRules`, `OxygenCachePoint`, mô tả 8.1. Còn L16 |
| L9 cửa Cinder | Đóng | 2673 trên 3321 điểm lưới 0,05 u trong vùng vào đứng được (z 54 đến 55,6). Điểm ra `[100, 52.9]` thoáng 3,10 u, ngoài vùng vào 1,1 u. Trong Cinder, điểm bắt đầu cách `ExitTrigger` 0,9 u |
| L10 kéo buồng | Đóng | Bảng đối chiếu tính tới bán kính 3 u (5,2 và 12,2 giây), có "Bấm E lần nữa để thả" |
| L11 nhãn cửa | Đóng | D1, D2 ghi vị trí LOCKED, bề rộng REFERENCE. D3 khai lệch `map.md` 6.5 |

### L16: rải hazard theo đúng mô tả thì không phải map nào cũng đủ 3 chunk (Trung bình, mốc 3)

- Chỗ sai: mô tả 8.1 dòng 2 "Bật ở 3 chunk động. Chọn chunk Thưởng trước, còn thiếu thì bốc ngẫu nhiên" và câu "Mọi seed đều đủ 3 chunk có hazard".
- Nguyên nhân: G-O02 không có marker hazard nhưng luật không loại nó khỏi danh sách bốc.
- Tái hiện: rải theo đúng mục 8.1 với seed 1 đến 1000, 140 map chỉ có 2 chunk bật hazard (ví dụ seed 2, 4, 5, 15, 21 với bản cài của gd-qa. Đoạn seed 5001 đến 5500: 80 map). Loại chunk không có marker hazard ra khỏi danh sách bốc thì còn 0 map. Seed lỗi phụ thuộc thứ tự gọi RNG, nên bản cài của Dev có thể ra seed khác, tỷ lệ thì như nhau.
- Đề xuất: gd-world thêm vào 8.1 "chỉ bốc trong chunk động có marker hazard". Tech Leader hoặc gd-tech thêm phép kiểm vào cổng: hiện không tool nào trong repo rải nội dung, và tiêu chí mốc 3 việc 3 chỉ so p50 nên không bắt được lỗi này.

### Rải nội dung, script riêng

| Số đo (p10 / p50 / p90) | 1000 seed | Mô tả 8.1 |
|---|---|---|
| Node | 15 / 17 / 19 | 15 / 17 / 19 |
| Kg | 27,1 / 31,4 / 35,6 | 27,3 / 31,5 / 35,8 |
| Nhóm Driftlife | 6 / 7 / 8 | 6 / 7 / 8 |
| Arc Eel khu Gần, Giữa | 0,5%, 8,8% | 0,3%, 8,8% (`map.md` mục 8) |

Bốc marker trước rồi mới bốc loài: Arc Eel khu Giữa 23 đến 25%, khớp con số 24% trong tài liệu. Chunk Thưởng nào cũng có hazard.

### `map.md` và `Zone.tsv`

- Không số LOCKED nào bị đổi. Map dự phòng 6.4 khớp `FallbackLayout`. H01, H03 ở 3.5 khớp log 131, 135, 137 và `nguoi-choi.md` mục 2.1 điểm 13, 14.
- Một nhãn đổi ở mục 4: lệnh Return to Station lúc vừa xuất phát từ PROPOSED thành LOCKED P-GDM-11. Không tính là nâng nhãn: `DecisionRegister.csv` có sẵn P-GDM-11 trạng thái LOCKED (Lead duyệt 23/12/2026), khớp log 138.
- Bảng tỷ lệ ghép ở mục 8 chạy lại bằng bản cài riêng, 5000 seed: lần đầu 14,2 / 43,5 / 20,9 / 52,8% (tài liệu 14,4 / 43,2 / 21,6 / 53,6), dự phòng 4,4 / 0 / 0,9 / 0%. Khớp trong sai số đo.
- `Zone.tsv` D6, D51, D57 khớp `map.md`.

Không tính lỗi (chờ TBD-08): Arc Eel hiếm ở khu Gần, bảng ban đêm, số tối thiểu vật liệu truyện.

Không kiểm: chưa có bản web để chơi. Không chạy lại các ca đột biến nhẹ của lần chấm trước.

## Chấm lại mốc 1 và cổng kiểm (2026-12-23)

**Mốc 1: TRẢ LẠI.** L1 đến L7 và L12 đã đóng. Còn một lỗi nặng mới (L14): tiêu chí H01 ở mục 10 việc 6 trái với chính luật và số trong JSON. Sửa một số là đạt. Mốc 2 và 3 không chấm lại. Mục 1 đến 6 bên dưới là kết quả lần chấm đầu.

| Lỗi cũ | Trạng thái | Bằng chứng |
|---|---|---|
| L1 bình Oxy | Đóng | Mô tả 4.2 ghi REFERENCE, giữ G 1,5 giây, hủy, trần 82,5, 0 bình đầu chuyến chỉnh 0 đến 2. JSON có `OxygenConsumable` và `GreyboxRules` |
| L2 bóng | Đóng | Mô tả 2.4 và `ShadowVisualProfile` khớp `VisualDepth.csv`. Lệch 0,16 x d khớp `ky-thuat.md` 2.6 |
| L3 bản đồ | Đóng | Mô tả 7.1, `MapDisplay`, `MapDisplayElement`. Khớp `map.md` 2.12. Hai khung 300 x 212 và 1280 x 900 chứa đủ hình chiếu |
| L4 Dash thiếu Oxy | Đóng | Mô tả 4.1, khớp log 130. Tiêu chí ở việc 2 |
| L5 H01 đẩy | Đóng | Một cú hất 4 u/s, `PushMode: Impulse`, khớp log 135. Hệ quả mới ở L14 |
| L6 luật cùng khung, bất tử Dash | Đóng | Mô tả 4.1 và 4.3, khớp log 128, 129 và chốt của GDM |
| L7 số trong lời văn | Đóng | Có `Camera`, `GreyboxShape`, `CreatureToken`, tầm nhặt trong `TempValues`. Nút về chỉ hiện sau khi rời Corridor |
| L12 nhãn ngưỡng | Đóng | `TH-SEAM-1` và bảng mục 11 ghi PROPOSED |

Log 131 đến 134 và các chốt của GDM (0 bình, Dash chặn mất Oxy, hất H01, Choáng H02, không chặn H03, nút về, bản đồ không dừng game) khớp mô tả và JSON.

| Mã | Mức | Vị trí | Bằng chứng | Cách sửa đề nghị (gd-world) |
|---|---|---|---|---|
| L14 | Nặng | Mô tả 10 việc 6, mô tả 5, `TempValues` H01 `HitInterval` = 1 | Tiêu chí: đứng yên cho H01 chạm thì mất 8 Oxy một lần. Mô phỏng đúng luật (mảnh 2 u/s, hất 4 u/s, giảm 12, khoảng trúng lại 1 giây): người đứng giữa đường trôi trúng 3 lần, mất 24 Oxy. Lệch ngang 0,2 đến 0,8 u trúng 2 lần. Chỉ lệch từ 1 u mới trúng 1 lần. Lý do: hất chỉ văng 0,67 u, mảnh trôi đuổi kịp. Cũng trái ý "trúng một lần, hất một lần" của log 135 | Đổi `HitInterval` H01 thành 2 giây và sửa câu "sau 1 giây" ở mục 5. Đã mô phỏng: mọi độ lệch trúng đúng 1 lần, văng 0,66 u, tiêu chí việc 6 đúng nguyên văn |
| L15 | Nhẹ | Mô tả 10, câu cuối | Ghi `--tu-thu` làm hỏng 21 thứ, cổng mới chạy 45 ca | Sửa số hoặc bỏ số |

### Cổng kiểm (L13)

L13 đóng phần đã báo. Cổng chạy thật: 0 lỗi, `--tu-thu` 45/45. 22 ca lọt lần trước nay bị chặn hết, trừ một ca tôi đặt sai: điểm [0,5, 0,5] của chunk Cache không nằm trong vách (hở trên 9 u), cổng cho qua là đúng. Ca Cache đặt giữa vật cản bị chặn.

Còn lại, mức Nhẹ, không chặn mốc 1 vì dữ liệu hiện tại đúng (Tech Lead):

| Ca mới lọt | Ghi chú |
|---|---|
| `GreyboxRules`: mặc định 2 bình, tối đa 9, Dash không chặn mất Oxy, Dash chặn luồng H03, bản đồ dừng game, nút về hiện ngay, bỏ luật Oxy trên 4, bíp 3 giây | Cả bảng chưa được so. Đây là các chốt của GDM và log 130, 133, nên thêm trước |
| H01 đổi thành `Flow`, `PushDuration` 2, H02 choáng 0 | Trái log 135 và `map.md` 3.5 |
| Trần bình 1, bóng (tầm 0, độ đậm 6), camera size 50 hay góc 30, xóa dòng bản đồ, cho bản đồ hiện node, tầm nhặt 20 u, tầm phát hiện 0, bán kính người trong `GreyboxShape` 2, node nặng 100 kg | Bảng thêm sau khi vá |

Chỉnh số hợp lý: 15 trên 18 ca qua. Ba ca bị chặn:

| Ca bị chặn | Đánh giá |
|---|---|
| H03 về mốc 6 làm mặc định | Đúng theo log 131. Chỉnh khi đang chạy vẫn được |
| Cache hồi 90 (số PROTOTYPE) | Chấp nhận được, phải sửa `ThamSoDon.csv` cùng lúc |
| Corridor rộng 8 chỉ sửa `TempValues` | Chấp nhận được, lỗi chỉ rõ chỗ cần sửa thêm ở `MapBounds` |

**Kết luận lần đầu: TRẢ LẠI.** Hình học đạt. Mô tả còn thiếu vài luật khiến Dev phải hỏi lại ở mốc 1, mốc 3 thiếu dữ liệu rải nội dung, và cổng kiểm không giữ được phần số.

## 1. Kết quả theo tiêu chí (lần đầu)

| Tiêu chí | Kết quả | Bằng chứng |
|---|---|---|
| Số và luật khớp nguồn | Chưa đạt | Lỗi L1, L4, L11, L12 |
| Hình học | Đạt | Script riêng, bảng ở mục 4 |
| Cổng kiểm chặt | Chưa đạt | Chạy thật: 0 lỗi, `--tu-thu` 21/21. Lỗi tự nghĩ: 22 trên 32 ca số và dữ liệu lọt (L13) |
| Dev dựng không phải hỏi lại | Chưa đạt | L1 đến L9 |
| Văn phong | Đạt | Quét hai file: không emoji, không gạch dài, không dấu chấm phẩy trong lời văn |

Không có lỗi mức chặn ở mốc 1. Lỗi mức chặn duy nhất thuộc mốc 3 (L8).

## 2. Lỗi của mốc 1

| Mã | Mức | Vị trí | Bằng chứng | Cách sửa đề nghị (gd-world) |
|---|---|---|---|---|
| L1 | Nặng | Mô tả 4.2, JSON | Bình Oxy ghi nhãn PROTOTYPE. `ThamSoDon.csv` và `nguoi-choi.md` mục 3 ghi 40 và 2 bình là REFERENCE. Thiếu giữ G 1,5 giây, điều kiện hủy (trúng đòn, thả phím, Dash), không dùng khi đầy, trần 25%. JSON không có bảng `OxygenConsumable`. Chưa nói chuyến bắt đầu với mấy bình | Sửa nhãn, thêm bảng vào JSON, ghi số bình đầu chuyến và luật hủy |
| L2 | Nặng | Mô tả 10 việc 8, JSON | Việc ghi "Năm lớp sâu và bóng" nhưng không có luật bóng ở mô tả lẫn JSON. `do-sau-thi-giac.md` 4.3 có đủ công thức và `VisualDepth.csv` có `ShadowVisualProfile` | Chép công thức cỡ, độ đậm, nhòe, tầm 5 u, mặt nhận. Thêm `ShadowVisualProfile` |
| L3 | Nặng | Mô tả 7, World Map và Minimap | Chỉ có luật sương, bán kính 10 u và thứ không hiện. Không nói bản đồ vẽ gì (vật cản, Corridor, Cinder, vị trí mình), bắc hướng lên hay xoay theo màn, cỡ Minimap, có dừng game không. Câu hỏi "map có dễ lạc không" phụ thuộc trực tiếp vào bản đồ, hai Dev sẽ ra hai kết quả đo | Thêm một bảng nội dung bản đồ, hướng, cỡ, phím, nhãn PROPOSED |
| L4 | Nặng | Mô tả 4.1 Dash | Thiếu luật "Oxy phải lớn hơn chi phí Dash mới Dash được, không đủ thì có tiếng báo" (log 130, `nguoi-choi.md` 2.1 điểm 6). Dev làm theo mô tả thì Dash lúc còn 4 Oxy là tự thua | Thêm một dòng |
| L5 | Nặng | Mô tả 5, JSON `HazardMotion` | H01 "đẩy 4 u/s" không có thời lượng hay cách tắt. Hiểu được hai cách: xung một lần rồi giảm 12 u/s2 (khoảng 0,7 u), hoặc đẩy liên tục khi còn chạm. `map.md` cũng không ghi | Chọn một cách, ghi số tạm trong `TempValues`, nhãn PROPOSED |
| L6 | Nhẹ | Mô tả 4.3, 5 | Chưa nói bất tử của Dash có chặn mất Oxy, đẩy và choáng của hazard không. Thiếu log 128 (giữ đủ đúng khung bị trúng thì tính xong), log 129 phần "từ lúc xác nhận Oxy ngừng hao, không nhận sát thương", và Recall xong đúng khung Oxy về 0 thì thoát (`nguoi-choi.md` 2.2 điểm 10) | Thêm ba dòng luật |
| L7 | Nhẹ | Mô tả 3, 4 | Số chỉ nằm trong lời văn, trái câu "đừng chép số vào code": cỡ node, Driftlife, Beacon, cửa Cinder, tầm giữ node 1,5 u, tầm phát hiện và số con DL, camera 0,25 giây và vùng chết 1 u (cũng thiếu nhãn). `PlayerStart` [0, 36] nằm trong Corridor nên nút về hiện ngay giây đầu | Đưa vào JSON. Ghi rõ nút về chỉ hiện sau khi đã rời Corridor, hoặc chấp nhận hiện |

## 3. Lỗi chỉ thuộc mốc 2 và 3

| Mã | Mốc | Mức | Vị trí | Bằng chứng | Cách sửa đề nghị |
|---|---|---|---|---|---|
| L8 | 3 | Chặn | Mô tả 8, JSON | Rải nội dung không làm được. JSON không có bảng trọng số `SpawnEntry` (node nào theo loại chunk, loài nào theo khu), không có marker hay quy tắc đặt Oxygen Cache trên map seed. Câu "Bảng này chưa có trong JSON vì mật độ còn chờ TBD-08" trái với `GeneratorSettings` đã có 0,25, 0,35, 0,3 | Thêm `SpawnEntry`, số con mỗi nhóm, điểm Cache cho từng chunk ở cột 1 đến 3, sửa câu trên |
| L9 | 2 | Nặng | Mô tả 3, cửa vào Cinder | Dải 4 x 0,6 u "tại [100, 56]". Đo: tâm người bán kính 0,4 chỉ tới được z = 55,6. Nếu dải lấy tâm ở z = 56 (55,7 đến 56,3) và xét theo tâm người thì không bao giờ vào được. Bảng 6.1 lại ghi cửa ở z = 52,9. Chưa nói ra khỏi Cinder thì người hiện ở đâu | Ghi trigger bằng Min, Max trong JSON, ghi điểm trở ra |
| L10 | 2 | Nhẹ | Mô tả 6.3, 10 | Kéo Ingrid: tiêu chí lệch dưới 15% so 5,5 giây, nhưng tính tới lúc buồng vào bán kính 3 u quanh B1 thì quãng buồng còn khoảng 13,4 u, có thể ra khoảng 4,5 giây (18%) tùy cách làm dây. Thiếu thao tác thả "E lần nữa" (`nguoi-choi.md` bảng thao tác) | Ghi quãng đo tính của người hay của buồng, sửa số đối chiếu |
| L11 | 2 | Nhẹ | Mô tả 6.3 bảng lối, JSON `FieldStatus` | D1, D2 rộng 6 u ghi LOCKED. `map.md` 6.5 ghi kích thước là REFERENCE, chỉ vị trí là LOCKED. D3 làm thành cửa 6 u trong khi `map.md` mở cả vách x = 56, chưa khai là chỗ lệch | Sửa nhãn, khai chỗ lệch D3 |
| L12 | 1 và 2 | Nhẹ | Mô tả 11 | "Không ai nói phòng, ô vuông hay cửa" gắn LOCKED. D-EXP-47 chốt nguyên tắc, ngưỡng và cách đo là của gd-world | Đổi PROPOSED |

## 4. Hình học tự kiểm

Script riêng ở thư mục tạm, lưới 0,1 u, khoảng cách vật với vật tính bằng đa giác. Không dùng hàm của cổng.

| Phạm vi | Khe hẹp nhất giữa hai khối | Lối nối cổng rộng nhất | Vùng kín | Marker trong vật cản | So với cổng |
|---|---|---|---|---|---|
| Ember Mooring | trên 4 | tới trần đo 10 (không chèn hàng xóm) | 0 | 0 | Khớp, cổng ghi 7,75 vì giả định hàng xóm nhô 1 u |
| Lối vào Cinder | trên 4 | tới trần đo 10 | 0 | không có marker | Khớp |
| G-M01 | 3,06 | hẹp nhất W sang N 6,91 | 0 | 0 | Khe khớp 3,06. Cổng ghi lối 6,44 |
| G-H02 | 3,72 | 8,3 | 0 | 0 | Khe khớp 3,72 |
| G-X01 | chỉ có vết khuyết trong cùng khối | 8,94 | 0 | 0 | Khớp |
| Map dự phòng | 3,06 (G-M01), 3,35, 3,72 | tới cửa Cinder 6,1, tới Beacon G-M04 6,1 | 0 u2 ở bán kính 0,4 | 0 trên 103 marker | Khớp kết luận. Vùng vào được 9081 u2, cổng ghi 9031 |

| Station Cinder | Kết quả |
|---|---|
| Khu tới được theo cửa | Đúng: C1 đến C3, thêm C5, C6, C7 theo D1, D2, D3 |
| Lối hẹp nhất | C2 sang C3 đo 2,9 trên lưới 0,1 (hình học thật 3,0) |
| Đồ và Beacon | Chỉ NEO-N, NEO-S nằm trên vách, đúng tọa độ `map.md`, không va chạm |
| Quãng kéo | 16,4 và 36,4 u, hở tối thiểu 0,67 u |

Ghép seed viết lại độc lập theo mô tả mục 8: 5 seed mẫu khớp từng ô, đúng số lần thử và Beacon. 1000 seed: 538 đạt lần đầu, 0 dùng dự phòng, 995 bố cục khác nhau. Mục 8 đọc ra một nghĩa.

Nội dung mẫu: 24 node, đúng loại theo chunk, 75 giây giữ, 39,9 kg.

## 5. Cổng kiểm

L13, mức Nặng, áp cho cả ba mốc, `tools/kiem-greybox.mjs`. Cách thử: sửa bản sao trong bộ nhớ, tính lại `LayoutHash`, gọi `kiem()`.

| Nhóm lọt | Ca |
|---|---|
| Số hazard | `PushSpeed` H01 40, H03 9, `OxyDamage` H02 120, chu kỳ 1 giây, phóng 5 giây, tốc trôi 20 |
| Số khác | Bán kính người 1,4, Cache hồi 600, giữ node 45 giây, tốc kéo 1, ngưỡng thất bại 0,5, phủ L2 90% |
| Nhãn và luật | `HazardMotion` đổi nhãn thành LOCKED, L0 `HasGameplay` = true (trái D-MAP-01) |
| Vị trí | `PlayerStart` trong vỏ trạm, vỏ trạm đè cửa khí, Rạn vụn dời về x = 100, mép Corridor, Cache trong vách, Cache ở cột Gần, bớt một hazard đang bật, `ExitTrigger` Cinder giữa C2 |

Đề nghị: so `HazardProfile`, `HazardMotion`, `OxygenCache`, `TowProfile`, ngưỡng và `HasGameplay` với `map.md`, `ThamSoDon.csv`, `VisualDepth.csv`. Kiểm `MapBounds`, `CachePlacement`, `ExitTrigger`.

Sai số lưới: không che lỗi nào ở bản hiện tại (khe chunk thấp nhất 3,06 u, Cinder đúng 3,0 u). Nhưng cổng cho lọt lối C2 sang C3 hẹp còn 2,8 và 2,9 u (cần 3), và phép đo cửa Cinder trừ tới 0,41 u. Nên tính bề rộng cửa Cinder bằng hình học thật như phép đo khe trong chunk. Khe trong chunk chặt: 2,99 u bị bắt.

## 6. Không kiểm

Chưa có bản web để chơi nên không kiểm cảm giác bay, camera, hazard theo thời gian thật, hay mức dễ lạc. Không đối chiếu Google Sheet. Không chấm `greybox-web/` (code của Dev).
