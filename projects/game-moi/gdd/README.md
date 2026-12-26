# The Novent: Design Document

Nguồn chính về thiết kế cho Game Design, Dev và Art. Cập nhật 2026-12-23 theo gói bàn giao 22/12.

## Bắt đầu từ đâu

| Bạn là | Đọc theo thứ tự |
|---|---|
| Người mới vào dự án | [Khung game](00-khung-game.md), rồi [Chương 1](he-thong/chuong-1.md) |
| Dev | [Khung game](00-khung-game.md) mục 5 và 6, GDD hệ thống mình làm, [Kỹ thuật](he-thong/ky-thuat.md), [Master Config](he-thong/master-config.md) |
| Artist | [Khung game](00-khung-game.md) mục 12 và 13, [Độ sâu thị giác](he-thong/do-sau-thi-giac.md), mục 7 của từng GDD hệ thống |
| Game Designer | Tất cả, thêm [sổ quyết định](../config/DecisionRegister.csv) và [danh sách TBD](../config/TBD-Register.csv) |

## Mục lục

| Chủ đề | File |
|---|---|
| Tầm nhìn, pillar, core loop, một ngày, luật khung, co-op, tiến trình 5 chương, MVP, art direction | [00-khung-game.md](00-khung-game.md) |
| Chương 1, tiến trình và điều kiện | [chuong-1.md](he-thong/chuong-1.md) |
| Người chơi: di chuyển, Oxy, ngạt và cứu, Cargo, Toolbelt | [nguoi-choi.md](he-thong/nguoi-choi.md) |
| Map: dải, zone, sinh map, bản đồ, khám phá, hazard, ngày và đêm, map nhánh | [map.md](he-thong/map.md) |
| Độ sâu thị giác: lớp, bóng, che khuất | [do-sau-thi-giac.md](he-thong/do-sau-thi-giac.md) |
| Nhạc nền: chủ đề, lớp theo tình huống, khoảng lặng, câu nhấn | [am-nhac.md](he-thong/am-nhac.md) |
| Combat, bắt Driftlife, loài, boss | [combat-driftlife.md](he-thong/combat-driftlife.md) |
| Tài nguyên, vật phẩm, công thức, trang bị, sản phẩm bán | [vat-pham.md](he-thong/vat-pham.md) |
| Trạm, Shop, Giờ giao thương và 7 hoạt động | [tram-va-cang.md](he-thong/tram-va-cang.md) |
| Tally, giá, nâng cấp, tiến trình chương | [kinh-te-tien-trinh.md](he-thong/kinh-te-tien-trinh.md) |
| Cốt truyện, mốc truyện, lời thoại | [cot-truyen.md](he-thong/cot-truyen.md) |
| Nhân vật và thương nhân | [ho-so-nhan-vat.md](he-thong/ho-so-nhan-vat.md) |
| HUD, màn hình, FTUE | [ux-ui.md](he-thong/ux-ui.md) |
| Đồng bộ co-op, lưu game, event | [ky-thuat.md](he-thong/ky-thuat.md) |
| Master Config, Config Editor, validation | [master-config.md](he-thong/master-config.md) |

## Dữ liệu và nguồn

| Thứ | Ở đâu |
|---|---|
| Sổ quyết định, TBD, quy tắc validation, giá trị tham chiếu, schema | [../config/](../config/README.md) |
| Tài liệu gốc trong gói bàn giao | [../nguon/goi-2212/](../nguon/goi-2212/) |
| Số chính tra nhanh | [../so-hien-hanh.md](../so-hien-hanh.md) |
| Lịch sử quyết định | [../DECISIONS.md](../DECISIONS.md) |
| Bản để dán lên Google Sheet | [sheet/](sheet/) |

## Cách đọc trạng thái

LOCKED: đã chốt, làm theo. PROTOTYPE: số để thử. REFERENCE: số cũ hoặc từ nghiên cứu, chưa kiểm với luật mới. PROPOSED: đề xuất, chưa có lời Lead. TBD: chưa quyết, không tự điền.

Khi hai tài liệu lệch nhau: lời Lead mới nhất, rồi sổ quyết định, rồi khung game, rồi GDD hệ thống, rồi tab Sheet.

## Tài liệu chưa cập nhật theo đợt 14

Các thư mục dưới đây viết theo luật cũ. Không dùng làm nguồn cho tới khi được sinh hoặc viết lại.

| Thư mục | Tình trạng |
|---|---|
| `wiki/`, `codex/` | Sinh từ các tab Sheet, cần sinh lại sau khi Sheet được dán bản mới |
| `book/` | Bản đọc dài theo GDD cũ |
| `ban-giao/` | Đối chiếu code và nháp issue cho repo game, viết trước đợt 14 |
| `demo-gameplay/`, `tools/prototype/`, `teardown/` | Ảnh, prototype và nghiên cứu cũ. Ảnh lớp sâu trong `demo-gameplay/graybox-lop/` vẫn đúng |
| `luu-tru/`, `tools/luu-tru/` | Số và sim cũ, chỉ để tra |
