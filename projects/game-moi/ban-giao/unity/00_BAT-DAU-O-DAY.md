# The Novent: gói bàn giao sang Unity

Mọi thứ cần để dựng chương 1 trong Unity: luật, số, hình, tiếng, bản chơi được và toàn bộ nhật ký. Mốc của gói ghi ở `BANG-KE.md`.

**The Novent là gì:** tỉnh dậy trên một trạm hỏng giữa bãi vỡ của tàu mẹ. Mỗi ngày ra ngoài đổi Oxy lấy tài nguyên và sinh vật, về sửa trạm, tối mở cảng bán hàng cho thương nhân ngoài hành tinh, để dành tiền sửa động cơ và đi xa hơn.

## Làm trong 30 phút đầu

1. **Chơi thử 15 phút.** Mở `06_BanWeb/The-Novent-Demo.html` bằng Edge hoặc Chrome, bấm Bắt đầu. Đi một chuyến, về trạm, ngủ một ngày.
2. Đọc `02_KyThuat/thu-tu-lam.md`: làm gì trước, việc nào song song được.
3. Đọc `02_KyThuat/lech-voi-unity.md`: chỗ nào code đang có trong The-Novent phải đổi vì thiết kế đã đổi.
4. Mở `02_KyThuat/ban-do-chuyen-doi.md`, tìm hệ thống mình nhận.

## Ba điều phải nhớ

| Điều | Vì sao |
|---|---|
| **Bản web là bản mẫu, không phải mã để dịch** | Nó cho thấy luật đúng chạy ra sao và cảm giác phải đạt. Kiến trúc Unity theo khung của The-Novent |
| **Số nằm trong bảng, không viết vào mã** | Trong 963 số của chương 1 mới có 18 số chốt, còn lại sẽ chỉnh nhiều lần. Đổi số thì sửa CSV |
| **Co-op 2 người có trong MVP** | Bản web chỉ chơi một mình. Ai giữ quyền trạng thái nào ghi ở `ky-thuat.md` 2.2, phải tính từ đầu |

## Trong gói có gì

| Thư mục | Nội dung | Mở khi |
|---|---|---|
| `01_ThietKe/` | GDD từng hệ thống, chuỗi chữ, lời thoại, quyết định còn hiệu lực | Cần biết luật |
| `02_KyThuat/` | Bản đồ chuyển đổi, chỗ lệch, thứ tự làm, bẫy đã gặp, số nằm trong mã | Trước khi viết mã |
| `03_DuLieu/` | Bảng số CSV và JSON, map, điểm sinh, ánh sáng | Nối dữ liệu |
| `04_Hinh/` | PNG, `AssetManifest.csv`, cách dựng cảnh, nhân vật | Gắn hình |
| `05_AmThanh/` | SFX, âm nền, giọng, nhạc từng lớp, bảng lúc nào kêu | Gắn tiếng |
| `06_BanWeb/` | Bản chơi được, mã nguồn, phép kiểm | Tra cách xử lý, so kết quả |
| `07_NhatKy/` | Lịch sử từng bản, sổ quyết định, đề từng đợt, số đo | Muốn biết vì sao lại thế |
| `08_ThamKhao/` | Concept, ảnh mọi màn, file FigCraft | Cần nhìn đích đến |

## Đọc theo việc

| Bạn làm | Đọc theo thứ tự |
|---|---|
| Bay, Oxy, dụng cụ, túi đồ | `nguoi-choi.md`, `vat-pham.md`, phần tương ứng ở `ban-do-chuyen-doi.md`, `bay-da-gap.md` |
| Driftlife, Scrapmaw, chiến đấu | `combat-driftlife.md`, các bảng `Creature*`, `Attack*` trong `03_DuLieu/` |
| Map, Cinder, vật cản, ngày và đêm | `map.md`, `do-sau-thi-giac.md`, `04_Hinh/dung-canh.md` |
| Trạm, chế đồ, cảng | `tram-va-cang.md`, `kinh-te-tien-trinh.md` |
| Truyện, giao diện | `cot-truyen.md`, `ux-ui.md`, `strings.tsv`, `08_ThamKhao/` |
| Mạng, lưu, sự kiện đo | `ky-thuat.md`, `lech-voi-unity.md` |
| Âm thanh, nhạc | `am-nhac.md`, `05_AmThanh/` |

## Nhãn trong tài liệu

| Nhãn | Nghĩa | Bạn được làm gì |
|---|---|---|
| LOCKED | Huy đã chốt | Làm đúng. Muốn đổi thì hỏi Huy |
| PROTOTYPE, PROPOSED | Số để thử | Làm theo, để dễ đổi |
| REFERENCE | Lấy từ nghiên cứu, chưa kiểm | Chỉ dùng khi chưa có gì khác |
| TBD | Chưa quyết | Đừng tự điền. Hỏi Huy |

Hai chỗ lệch nhau thì tin theo thứ tự: `quyet-dinh-con-hieu-luc.md`, GDD hệ thống, bản web, Google Sheet. Google Sheet có thể chậm hơn GDD trong gói.

## Từ điển ngắn

| Từ | Nghĩa |
|---|---|
| u | Đơn vị độ dài. 1 u bằng chiều cao của Việt |
| Tally | Tiền duy nhất trong game, chỉ kiếm được ở cảng |
| Driftlife | Sinh vật sống ngoài không gian |
| Mẫu sống, mẫu chết | Driftlife bắt sống (1 tới 3 sao) hoặc bị hạ |
| Chuyến | Một lần ra ngoài, 4 tới 6 phút |
| Pha | Sáng, Chiều, Tối, Ngủ |
| Cinder | Trạm chết, map dựng tay, có Ingrid, Linh và Scrapmaw |
| KH01 tới KH13 | Mã các khoang của trạm |
| C1 tới C7 | Mã các phòng của Cinder. `C1.1` tới `C1.9` có dấu chấm là mốc truyện, khác với phòng |

## Hỏi ai

Thiết kế, số, luật: Huy. Hình và âm: Huy chuyển cho người phụ trách. Thiếu file thì xem `BANG-KE.md` trước, trong đó có danh sách những gì **chưa có** trong gói.
