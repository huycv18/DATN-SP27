# Cập nhật Design Document theo gói 22/12

Việc GD-085, nhánh `claude-g15`. Nguồn: `projects/game-moi/nguon/goi-2212/`. Nguyên tắc: gói và repo lệch nhau thì theo gói (Lead, 23/12).

## 1. Bộ tài liệu đã cập nhật

Mở từ mục lục [gdd/README.md](../../projects/game-moi/gdd/README.md).

| Phần | File |
|---|---|
| Tầm nhìn, vòng chơi, phạm vi MVP, luật K1 đến K36 và C1 đến C10 | `gdd/00-khung-game.md` |
| Chương 1 | `gdd/he-thong/chuong-1.md` |
| Expedition: người chơi, Oxy, Cargo | `gdd/he-thong/nguoi-choi.md` |
| Sinh map, di chuyển, khám phá, hazard, ngày và đêm | `gdd/he-thong/map.md` |
| Visual Depth (D-MAP-01, phương án B) | `gdd/he-thong/do-sau-thi-giac.md` |
| Combat, bắt Driftlife, Scrapmaw | `gdd/he-thong/combat-driftlife.md` |
| Tài nguyên, vật phẩm, công thức, trang bị | `gdd/he-thong/vat-pham.md` |
| Trạm, Shop, Giờ giao thương, 7 hoạt động | `gdd/he-thong/tram-va-cang.md` |
| Kinh tế, nâng cấp, chương 1 đến 5 | `gdd/he-thong/kinh-te-tien-trinh.md` |
| Truyện, nhân vật | `gdd/he-thong/cot-truyen.md`, `ho-so-nhan-vat.md` |
| UX, tutorial, strings | `gdd/he-thong/ux-ui.md`, `strings/strings.tsv` |
| Kỹ thuật và Master Config | `gdd/he-thong/ky-thuat.md`, `master-config.md` |
| Quyết định, TBD, validation, field config | `config/` |
| 23 tab Sheet, bản TSV trong repo. Playtest Report và Bugs Report chưa có dữ liệu vì chưa có build | `gdd/sheet/` |

## 2. Đã bổ sung và sửa đổi

### Đổi luật

| Hệ thống | Trước | Bây giờ | Mã |
|---|---|---|---|
| Ngày | Tối đa 2 chuyến, đếm số chuyến | Pha Sáng, Chiều, Tối. Tối chọn bán hoặc đi đêm | R02-DAY, D-C1-07 |
| Hết Oxy khi chơi một mình | Ngạt rồi mới thất bại | Thất bại ngay, giữ 1 đơn vị vật phẩm | K1, K2 |
| Cứu đồng đội | Sơ cứu | Chia Oxy liên tục | D-EXP-60 |
| Cảnh báo Oxy | Có vạch đủ để về | Chỉ cảnh báo theo ngưỡng | D-EXP-05 |
| Túi | Khối, nặng thì chậm | Kg, không làm chậm | D-EXP-02 |
| Bắt Driftlife | Lao, lưới, lồng, súng gây mê | Plasma Tether, giữ ngắm. Sao theo HP còn lại | D-C1-14, D-EXP-19 |
| Khai thác | Giữ phím theo giây | Đập nhiều nhát, đúng loại và cấp dụng cụ | D-EXP-12 |
| Scrapmaw | Có nhánh xua | Phá 3 neo rồi đánh lõi, một cách thắng | D-C1-09, D-C1-10 |
| Đường về | Cửa khí | Recovery Corridor và Recall Beacon | D-EXP-08, 45, 58 |
| Người được cứu | Tỉnh hôm sau | Tỉnh trong ngày | D-ST-05 |
| Giờ giao thương | Đóng thùng sẵn, danh mục bán, bơm khí | Fabricator làm từng món theo đơn, 7 hoạt động mở dần | D-TRADE-01 đến 32 |
| Nguyên liệu nạp dư | Trả về kho | Mất | D-TRADE-11, 12 |
| Uy tín | 8 hạng, khóa truyện | 5 hạng, lên và xuống, không khóa truyện | D-TRADE-31, 32, D-ECO-01 |
| Truyện | Có số ngày tối thiểu | Bỏ mọi sàn ngày | D-ECO-02 |

### Thêm mới

- `chuong-1.md`: chuỗi mốc C1.1 đến C1.9, thứ có ở từng mốc, kiểm không kẹt tiến trình.
- `do-sau-thi-giac.md`: 5 lớp L0 đến L4, chỉ L1 có luật gameplay.
- `master-config.md` và thư mục `config/`: sổ quyết định, sổ TBD, bảng field, 42 quy tắc validation.
- Map: điều hướng và khám phá, phân bố ngày và đêm, sơ đồ sinh map, mặt lợi của hazard.
- Nhãn LOCKED, PROTOTYPE, REFERENCE, PROPOSED, TBD trên mọi luật và số.

### Loại bỏ

- Máy quét xung TOL-301, vì gói không cho đánh dấu tài nguyên trên bản đồ (P-GDM-05).
- Kết quả của mọi sim cũ. Sim và số cũ nằm ở `tools/luu-tru/` và `luu-tru/`, chỉ để tra.

## 3. Mâu thuẫn và cách xử lý

| Mâu thuẫn | Cách xử lý |
|---|---|
| Gói và repo lệch nhau ở các dòng mục 2 | Theo gói |
| D-EXP-05: hai bản tóm tắt cảnh báo Oxy khác nhau | Dùng bản LOCKED trong sổ, không tính đường về |
| D-EXP-50, D-EXP-55: gói ghi cần đối chiếu nguyên văn | Giữ PROPOSED |
| Handover 06 còn cơ chế lao cho Scrapmaw | Theo quyết định chương 1 mới hơn: 3 neo rồi lõi |
| Truyện cần đường tới Linh không qua boss, map cũ chỉ có một đường | Thêm cửa D2 riêng cho Scrapmaw, mở ở C1.8 (P-GDM-03) |
| Khung ghi pha Sáng bỏ qua được, R02-DAY chỉ cho bỏ qua Chiều và Tối | Theo R02-DAY (P-GDM-11) |
| Hai blueprint hiếm đang bán ở Shop, D-ST-07 không cho Shop bán đồ hiếm | Đổi nguồn sang khám phá và nhiệm vụ, Sau MVP |
| Tiền thưởng phiên bán: 15% giá hàng, hoặc cơ cấu 65/15/20 | Chưa hợp nhất. Đề xuất 15% cho phiên đầu, 65/15/20 khi đủ dịch vụ (TBD-26) |
| Đơn hoàn thành 85% nhưng ví dụ là 18 trên 25 (72%) | Tách mẫu số: 85% tính trên đơn đã nhận |
| `DayPhase`, `MarkerType` thiếu loại cho đạn rơi | Ghi việc cho Dev, chưa sửa schema của gói |

GDM tự chốt 14 điểm nhỏ, nhãn PROPOSED, mã P-GDM-01 đến P-GDM-14 trong `config/DecisionRegister.csv`.

## 4. TBD còn lại

45 mục trong `config/TBD-Register.csv`. Nhóm chặn việc làm chương 1:

| Cần gì để đóng | TBD |
|---|---|
| Prototype thao tác | 03 di chuyển, 05 Oxy và cứu, 12 giữ ngắm khi bắt, 14 Stasis và phản ứng trúng đòn, 25 bảy hoạt động |
| Greybox | 07 layout, 08 điểm sinh, 09 hazard, 20 trạm, MAP-01 và MAP-02 độ sâu trên camera thật |
| Bảng số chương 1 | 13, 17, 18, 19, 21, 22, 23, C1-01 đến C1-07 |
| Sim rồi playtest | 24 nhịp tàu, 28 uy tín, 30 kinh tế, 32 sim |
| Dev chọn cách làm | 01 schema và đồng bộ, 02 lưu game, 06 mất kết nối, 16 sở hữu trang bị nhặt, 27 đóng phiên, MAP-04, C1-08 |

Sau MVP: 29, MAP-03. Toàn bộ số cân bằng hiện là số thử. Chưa có sim nào chạy theo luật mới.

## 5. Lead đã duyệt cả 11 mục (23/12/2026)

Xem tin bàn giao, thứ tự theo mức ảnh hưởng.

| # | Quyết định | Đề xuất |
|---|---|---|
| 1 | Tether lên cấp 2 thì loài 10 HP không còn bắt được 3 sao, tính theo số thử | Giữ sát thương Tether gần phẳng, chỉ tăng sức bắt, tầm và cấp bắt |
| 2 | Loài MVP nào bắt sống được | 3 loài nhỏ bằng Tether cấp 1, Arc Eel cần cấp 2 |
| 3 | "Loại hàng" khi tàu gọi món và giới hạn 4 loại tính theo họ hay theo phẩm cấp | Theo họ, nếu không một loài chiếm hết menu |
| 4 | Chương 1 chỉ có khoảng 2 đến 3 phiên bán thường, có thể chưa gặp Hull Repair và Diagnostics | Gộp giai đoạn mở 2 và 3 để MVP đủ 7 hoạt động |
| 5 | Vật liệu bắt buộc của chương 1 khoảng 53 kg, chưa tới 2 chuyến | Để GD-087 tăng nhu cầu vật liệu, đo lại bằng sim |
| 6 | Cả nhóm phải Ready, một người treo máy thì kẹt | Host mời người đó ra khỏi phiên |
| 7 | "Lõi" của Scrapmaw là điểm yếu trong thân nó hay lõi năng lượng của phòng | Điểm yếu trong thân. Lõi của phòng còn nguyên cho truyện |
| 8 | Vai của hai Sheet | Sheet GDD giữ luật để đọc, Master Config giữ số |
| 9 | Nguyên văn D-EXP-05, 50, 55 | Giữ như sổ quyết định đang ghi |
| 10 | 14 điểm P-GDM | Duyệt cả nhóm, bác mã nào thì nêu mã đó |
| 11 | Người chơi nhận Blueprint Stasis Gun và Plasma Rifle ở đâu trong chương 1 (TBD-C1-05) | Đặt trong Cinder để chắc chắn gặp |

Để lại tới chương 2: nhánh xua của các boss sau, cửa map nhánh khi đi Skiff.

## 6. Kiểm

| Cổng | Kết quả |
|---|---|
| `validate-gdd.mjs` (kiểm chéo GDD và tab Sheet) | 0 lỗi |
| `selftest.mjs` | 29 phép đạt |
| `kiem-de-doc.mjs` | 23 tab đạt |
| Link và mã trích dẫn trong GDD | Không có link gãy, không có mã lạ |
| QA độc lập, phiếu `projects/game-moi/qa/GD-085-cap-nhat-theo-goi-2212.md` | ĐẠT. 147 quyết định LOCKED đều có trong GDD. 2 lỗi vừa, 6 lỗi nhẹ, đã sửa hết |

Giới hạn của lần kiểm: việc dò 147 quyết định làm bằng máy, phần nghĩa đọc theo đoạn luật chính chứ không đối chiếu từng dòng. Chưa có sim theo luật mới và chưa có build.

Chưa cập nhật: `wiki/`, `codex/`, `book/`, `ban-giao/` (đã ghi trong `gdd/README.md`).
