# The Novent: gói bàn giao sang Unity

Mọi thứ cần để dựng chương 1 trong Unity: luật, số, hình, tiếng, bản chơi được và toàn bộ nhật ký. Mốc của gói ghi ở `BANG-KE.md`.

**The Novent là gì:** tỉnh dậy trên một trạm hỏng giữa bãi vỡ của tàu mẹ. Mỗi ngày ra ngoài đổi Oxy lấy tài nguyên và sinh vật, về sửa trạm, tối mở cảng bán hàng cho thương nhân ngoài hành tinh, để dành tiền sửa động cơ và đi xa hơn.

## Làm trong 30 phút đầu

1. **Chơi thử 15 phút.** Mở `06_BanWeb/The-Novent-Demo.html` bằng Edge hoặc Chrome, bấm Bắt đầu. Đi một chuyến, về trạm, ngủ một ngày.
2. Đọc `02_KyThuat/thu-tu-lam.md`: làm gì trước, bốn vai Dev A, B, C, D chia việc thế nào. Chọn vai của bạn ở đó.
3. Mở `02_KyThuat/ban-do-chuyen-doi.md`, tìm hệ thống mình nhận.

## Ba điều phải nhớ

| Điều | Vì sao |
|---|---|
| **Bản web là bản mẫu, không phải mã để dịch** | Nó cho thấy luật đúng chạy ra sao và cảm giác phải đạt. Kiến trúc Unity do nhóm Dev quyết. Gói này không giả định dự án của bạn đã có sẵn mã nào |
| **Số nằm trong bảng, không viết vào mã** | Gần hết số của chương 1 mới là số để thử, sẽ chỉnh nhiều lần. Số đã chốt ghi `LOCKED` ở cột `Status`. Đổi số thì sửa CSV rồi chạy script trong `03_DuLieu/cong-cu/` để ra JSON |
| **Co-op 2 người có trong MVP** | Bản web chỉ chơi một mình. Ai giữ quyền trạng thái nào ghi ở `ky-thuat.md` 2.2, phải tính từ đầu |

## Trong gói có gì

| Thư mục | Nội dung | Mở khi |
|---|---|---|
| `01_ThietKe/` | GDD từng hệ thống, chuỗi chữ, lời thoại, quyết định còn hiệu lực | Cần biết luật |
| `02_KyThuat/` | Bản đồ chuyển đổi, thứ tự làm, bẫy đã gặp, số nằm trong mã | Trước khi viết mã |
| `03_DuLieu/` | Bảng số CSV và JSON, map, điểm sinh, ánh sáng | Nối dữ liệu |
| `04_Hinh/` | PNG, `AssetManifest.csv`, cách dựng cảnh, nhân vật | Gắn hình |
| `05_AmThanh/` | SFX, âm nền, giọng, nhạc từng lớp, bảng lúc nào kêu | Gắn tiếng |
| `06_BanWeb/` | Bản chơi được, mã nguồn, phép kiểm | Tra cách xử lý, so kết quả |
| `07_NhatKy/` | Lịch sử từng bản, sổ quyết định, đề từng đợt, số đo | Muốn biết vì sao lại thế |
| `08_ThamKhao/` | Concept, ảnh mọi màn, file FigCraft | Cần nhìn đích đến |

## Đọc theo việc

File GDD nằm ở `01_ThietKe/GDD/he-thong/`, tài liệu kỹ thuật ở `02_KyThuat/`. Mã nguồn web trong `06_BanWeb/` có kèm một bản GDD cho phép kiểm chạy được, đừng đọc bản đó.

| Bạn làm | Đọc theo thứ tự |
|---|---|
| Bay, Oxy, dụng cụ, túi đồ | `nguoi-choi.md`, `vat-pham.md`, phần tương ứng ở `ban-do-chuyen-doi.md`, `bay-da-gap.md` |
| Driftlife, Scrapmaw, chiến đấu | `combat-driftlife.md`, các bảng `Creature*`, `Attack*` trong `03_DuLieu/` |
| Map, Cinder, vật cản, ngày và đêm | `map.md`, `do-sau-thi-giac.md`, `04_Hinh/dung-canh.md` |
| Trạm, chế đồ, cảng | `tram-va-cang.md`, `kinh-te-tien-trinh.md` |
| Truyện, giao diện | `cot-truyen.md`, `ux-ui.md`, `strings.tsv`, `08_ThamKhao/` |
| Mạng, lưu, sự kiện đo | `ky-thuat.md`, bảng co-op ở `thu-tu-lam.md` |
| Âm thanh, nhạc | `am-nhac.md`, `05_AmThanh/` |

## Nhãn trong tài liệu

| Nhãn | Nghĩa | Bạn được làm gì |
|---|---|---|
| LOCKED | Huy đã chốt | Làm đúng. Muốn đổi thì hỏi Huy |
| PROTOTYPE, PROPOSED | Số để thử | Làm theo, để dễ đổi |
| REFERENCE | Lấy từ nghiên cứu, chưa kiểm | Chỉ dùng khi chưa có gì khác |
| TBD | Chưa quyết | Đừng tự điền. Hỏi Huy |

Bạn đã có GDD của Huy thì dùng bản đó. `01_ThietKe/` trong gói để tra khi cần. Hai bản khác nhau về luật thì hỏi Huy.

Trong gói, **hai chỗ lệch nhau thì tin theo thứ tự:**

1. Mục LOCKED trong `01_ThietKe/quyet-dinh-con-hieu-luc.md`.
2. Về con số: bảng trong `03_DuLieu/`, đó là số bản web đang chạy.
3. Về luật và cách chạy: bản web. Riêng chỗ `ban-do-chuyen-doi.md` ghi "làm theo GDD" thì theo GDD.
4. GDD hệ thống.
5. Google Sheet, có thể chậm hơn gói.

Huy là chủ dự án, tài liệu cũ gọi là **Lead**. **GDM** là trưởng phòng thiết kế. Mã như D-EXP-36, GD-141, ART-84 là số quyết định và số việc, chỉ cần khi tra `07_NhatKy/`.

## Từ điển ngắn

| Từ | Nghĩa |
|---|---|
| u | Đơn vị độ dài. 1 u bằng chiều cao của Việt |
| Tally | Tiền duy nhất trong game, chỉ kiếm được ở cảng |
| Driftlife | Sinh vật sống ngoài không gian |
| Ember | Trạm của người chơi. Station Ember |
| Vành đai ngoài | Vùng bay của chương 1, chia ba khu Gần, Giữa, Xa |
| Plasma Tether | Súng dây plasma, vừa làm yếu vừa bắt Driftlife |
| Stasis Gun | Súng làm tê liệt |
| Recovery Corridor | Hành lang ở rìa gần trạm, vào đó là về được, giữ hết đồ |
| Recall Beacon | Cột gọi về đặt ngoài xa, giữ 5 giây để về |
| Ngạt | Trạng thái hết Oxy khi chơi nhiều người, còn 12 giây để được cứu |
| Fabricator | Máy chế hàng ở Cảng trong giờ bán |
| RP | Điểm uy tín của Cảng, quyết định Hạng cảng |
| Mẫu sống, mẫu chết | Driftlife bắt sống (1 tới 3 sao) hoặc bị hạ |
| Chuyến | Một lần ra ngoài, 4 tới 6 phút |
| Pha | Sáng, Chiều, Tối, Ngủ |
| Cinder | Trạm chết, map dựng tay, có Ingrid, Linh và Scrapmaw |
| KH01 tới KH13 | Mã các khoang của trạm |
| C1 tới C7 | Mã các phòng của Cinder. `C1.1` tới `C1.9` có dấu chấm là mốc truyện, khác với phòng |

## Hỏi ai

Thiết kế, số, luật: Huy. Hình và âm: Huy chuyển cho người phụ trách. Thiếu file thì xem `BANG-KE.md` trước, trong đó có danh sách những gì **chưa có** trong gói.
