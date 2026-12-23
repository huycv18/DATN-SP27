# Đợt 16 game-moi: mô tả greybox map bằng web cho Dev (GD-088)

Lead, 2026-12-23: "Tôi muốn dựng GrayBox map game bằng web giúp tôi làm mô tả cho Dev thực thi".
Vai làm: gd-world. Vai chấm: gd-qa. Phòng viết mô tả và dữ liệu, Dev viết code web.

## Mục tiêu
Dev chưa đọc GDD vẫn dựng được bản greybox chạy trên trình duyệt, không phải hỏi lại. Bản greybox dùng để bay thử và trả lời: map có dễ lạc không, khoảng cách và lối đi có vừa không, chuyến có nhịp không, trước khi dựng trong Unity.

## Phạm vi
| Mốc | Dựng gì | Xong khi |
|---|---|---|
| 1 | Vành đai ngoài theo map dự phòng dựng tay (4 x 3 chunk), bay được, có Oxy, đường về, hazard, 5 lớp sâu bật tắt được, thước đo | Bay hết một chuyến và xuất được số đo |
| 2 | Station Cinder (map.md mục 6.5) | Đi hết C1 đến C7, mở D1, D2 bằng nút giả lập |
| 3 | Ghép map theo seed từ 16 chunk (map.md mục 2.9) | Đổi seed ra map khác, cùng seed ra cùng map, luật kiểm đạt |

Không làm: art, âm thanh, combat, AI sinh vật (chỉ đặt khối tượng trưng đúng chỗ), kinh tế, cảng, co-op, lưu game, dải sau MVP. Code web là đồ thử, không chuyển sang Unity. Thứ chuyển được là file dữ liệu JSON.

## Đọc trước
- `gdd/he-thong/map.md` mục 2.1, 2.3 đến 2.5, 2.9, 2.10.1, 3, 6.3 đến 6.5, 8
- `gdd/he-thong/do-sau-thi-giac.md` (5 lớp, camera, bóng, tắt lớp)
- `gdd/he-thong/nguoi-choi.md` (bay, Dash, Hãm, Oxy, ngưỡng cảnh báo, bán kính người)
- `config/chuong-1/` (SpawnEntry, ResourceNode, ThamSoDon, UpgradeLevel), `so-hien-hanh.md`, `config/DecisionRegister.csv`
- `demo-gameplay/graybox*/canh.html`, `tools/prototype/bay.html` (bản cũ, chỉ xem còn gì dùng lại được, số và camera có thể đã lỗi thời)

## Ghi vào (chỉ ba file này)
1. `ban-giao/greybox-web/mo-ta-greybox-web.md`: bản mô tả cho Dev.
2. `ban-giao/greybox-web/greybox-map.json`: dữ liệu để Dev nạp thẳng, không gõ lại số.
3. `tools/kiem-greybox.mjs`: cổng kiểm file JSON, thoát 1 khi có lỗi.

## Bản mô tả phải có
- Tóm tắt nửa trang: dựng cái gì, để trả lời câu hỏi nào, ba mốc.
- Hướng kỹ thuật đề xuất và lý do, Dev được đổi. Camera orthographic nên parallax phải dịch từng lớp theo camera, ghi rõ công thức. Đổi trục (x, y) mặt bằng sang trục 3D ghi rõ, có ví dụ.
- Bảng khối greybox: mỗi loại vật một hình, một màu, một cỡ, có va chạm hay không.
- Điều khiển và số bay, Oxy, đường về, mỗi số có nguồn và nhãn (LOCKED, PROTOTYPE, PROPOSED, TBD).
- Hazard: vị trí, chu kỳ, thời gian báo, lực đẩy, Oxy mất, cách né.
- Công cụ trên màn: bật tắt ranh chunk, marker, lớp sâu, vùng Corridor, bán kính Beacon, thước khoảng cách, chỉnh số khi đang chạy, về lại điểm đầu, xuất JSON số đo của chuyến (thời gian, quãng bay, Oxy còn, lần va hazard, vệt đường bay).
- Định dạng JSON: từng trường, kiểu, đơn vị, ví dụ một chunk.
- Việc theo thứ tự cho từng mốc, mỗi việc có tiêu chí xong mà Dev tự thử được.
- Kịch bản thử với người chơi: câu hỏi, cách đo, ngưỡng đạt lấy từ map.md mục 8.
- Điểm chưa chốt và giá trị tạm dùng.

## File JSON phải có
- Tham số chung, 5 lớp, hazard, anchor, map dự phòng, Station Cinder.
- **Bố cục bên trong đủ 16 chunk G-*, cộng Ember Mooring và Lối vào Cinder**: vật cản (hình, tâm, cỡ, góc) và marker (loại, tọa độ, tag) theo tọa độ trong chunk. GDD mới có số lượng, chưa có tọa độ. gd-world thiết kế phần này, nhãn PROPOSED. Số marker mỗi chunk đúng bảng mục 6.4, cổng mở đúng cột Cổng, mỗi chunk có một nét nhận ra riêng.

## Cổng kiểm
JSON đọc được. Số marker và cổng khớp bảng map.md. Khe giữa hai vật cản ít nhất 3 u, các cổng mở nối nhau bằng lối rộng ít nhất 6 u, marker không nằm trong vật cản, mỗi hazard có lối né đo bằng khoảng hở thật. Trên map dự phòng: mọi chỗ vào được đều về được Corridor, có đường vòng, tới được lối vào Cinder. In bảng kết quả. Phải thử cố tình làm hỏng một chunk và thấy cổng báo lỗi.

## Giới hạn
- Không đổi luật hay số đã có. Thấy mâu thuẫn thì theo thứ tự: lời Lead, DecisionRegister, GDD hệ thống, rồi ghi vào báo cáo.
- Không sửa GDD, config, TSV. Không đụng Google Sheet (10 phiên đang dán). Không viết code greybox. Không commit, không push.
- Tiếng Việt có dấu, kết luận trước, câu ngắn, thuật ngữ kỹ thuật giữ tiếng Anh, không emoji, không gạch dài, không dấu chấm phẩy trong lời văn. Mã nội bộ chỉ dùng khi Dev cần tra, lần đầu có giải thích.
- Máy không có node: `ELECTRON_RUN_AS_NODE=1 "$HOME/AppData/Local/Programs/Microsoft VS Code/Code.exe" <script>` trong Git Bash, sau `cd "$(git rev-parse --show-toplevel)/projects/game-moi"`. Chỉ dùng đường dẫn tương đối, vì có một thư mục "Tài liệu" trùng tên khác bảng mã. Ghi file bằng Bash heredoc hoặc script tại thư mục này.

## Báo cáo
`## Báo cáo cho GDM`: đã làm gì, kết quả cổng kiểm nguyên văn, chỗ tự thiết kế, chỗ mâu thuẫn hay thiếu trong GDD, điều cần Lead quyết.
