# ART-84: phần hình của gói bàn giao Unity (GD-141)

Đề gốc: `projects/game-moi/briefs/dot54-ban-giao-unity.md`. Art lo `04_Hinh/` và `08_ThamKhao/`. Ba phiên làm song song, mỗi file chỉ một phiên sửa.

## Đang thiếu gì (đo 2026-12-26, bản 128)

| Nhóm | Số | Script cũ |
|---|---|---|
| Hình cảnh `anh/canh/` | 898 file, 1.295 lượt đặt, 35 nơi | Bỏ qua cả thư mục |
| Mảnh vỡ trôi `troi-*` | 16 | Dừng, chưa có luật tên |
| Splash | 12 (ba tranh, mỗi tranh ba lớp và một bản mờ) | Dừng |
| Dụng cụ bậc 2, phần rời `_kim` `_dia` `_than` | 15 | Dừng |
| Đạn lõi `CORE_phong*` | 3 | Dừng |
| Bản 2D của Việt, Niamh | 4 | Dừng, kéo theo cả gói không dựng được |
| `ingrid-tram`, `linh-tram` | 2 | Dán nhầm nhãn "atlas model 3D" |
| Chữ chưa dịch trong tên file | `home`, `the`, `tinh` | Dừng ở cuối |
| Model 3D | 2 người, 2 bộ đồ, 7 dụng cụ cầm tay | Chỉ có atlas |

## Việc A: script, bảng kê, cách dựng cảnh (art-bai-vo)

File được sửa: `projects/game-moi/tools/goi_unity.py`, `projects/game-moi/ban-giao/goi-unity-README.md`, file mới `projects/game-moi/ban-giao/unity/dung-canh.md`.

1. Script chỉ ra hai thư mục `04_Hinh/` và `08_ThamKhao/` trong `goi-unity/TheNovent_Unity_Handover/`. **Chỉ được xóa hai thư mục đó khi chạy lại**, các thư mục khác là của phiên khác. Phần `Data/`, `Design/` cũ bỏ khỏi script (Dev 6 và GDM lo), trừ khi GDM bảo khác.
2. `04_Hinh/AssetManifest.csv`: mỗi file một hàng, thêm cột lớp, nơi, kiểu trộn (`Add` cho lớp `sang`, còn lại `Alpha`), số khung, cỡ ô, nhịp, chớp, quay, trạng thái.
3. `04_Hinh/SceneLayout.csv`: mỗi lượt đặt một hàng, vì 34 file dùng nhiều chỗ. Cột: nơi, lớp, thứ tự vẽ, file, vị trí thế giới, pivot chuẩn hóa (được nằm ngoài 0 tới 1), PPU, chân đế, chiều cao, tâm trôi, kiểu trộn, nhịp, cửa, `show`, `shared`, `thay`, tên món tiếng Việt. Tên file cảnh: `<Nơi>_<Lớp>_<số>.png`, tên món để ở cột.
4. **Phép kiểm bắt buộc:** một script nhỏ dựng lại C2 và KH05 đã sửa **chỉ từ `04_Hinh/`** (không đọc `bang-anh.json`), so với ảnh chụp trong game cùng chỗ đứng. Lệch thì thiếu cột, sửa tới khi khớp. Ảnh so đặt vào gói và chèn vào `dung-canh.md`.
5. `dung-canh.md`, một trang, C2 làm ví dụ: ghép từ các lớp, thứ tự che nhau theo chân, vách ẩn khi người đứng sau, cửa đóng mở, đèn cộng sáng, bóng, độ sáng theo khoảng cách và ngày đêm (`LightSource.csv`, `SceneLight.csv`, `LightFlicker.csv`), lớp sâu trôi theo camera. Công thức lấy từ `src/render/` (`canh.mjs`, `phong.mjs`, `anh-sang.mjs`, `lop.mjs`), dẫn tên file. Không rõ thì ghi "chưa rõ, hỏi Dev 1".
6. Hình nào có trong `bang-anh.json` hay trên đĩa mà gói không lấy: script tự in ra và ghi `04_Hinh/BoQua.csv` kèm lý do. Hình chưa có luật tên thì vẫn dừng, đừng nuốt lỗi.

## Việc B: nhân vật 3D (art-viet)

File được sửa: thư mục mới `projects/game-moi/tools/nhan-vat-3d/xuat-glb/`. Ra ở `goi-unity/_nhan-vat-3d/`, script của việc A chép vào `04_Hinh/NhanVat3D/`.

1. Xuất GLB từ mã `greybox-web/src/nhan-vat/` (three r188): Việt, Niamh, mỗi người hai bộ đồ, giữ cây khớp và tên khớp, atlas nhúng trong file. Bảy dụng cụ cầm tay, mỗi cái một file, gốc đặt đúng điểm cầm.
2. Trong kho `thu-vien/` không có `GLTFExporter`. **Không tải gì về.** Tự ghi GLB (JSON cộng một khối nhị phân), hoặc dùng bản có sẵn trong máy nếu tìm thấy.
3. Dáng và chuyển động: nếu dáng là hàm theo thời gian thì lấy mẫu thành clip trong GLB (đứng, đi, bay, cầm từng dụng cụ). Không làm được clip nào thì ghi rõ vì sao và để bảng góc khớp CSV.
4. `so-do.csv` (chiều cao, đốt, điểm cầm, điểm lưng) và `doc-truoc.md` ngắn: tỉ lệ (1 u là mấy mét trong Unity), trục, viền và tô bóng đang làm thế nào, cái gì GLB không mang theo được.
5. Kiểm: đọc lại từng GLB, đúng số đỉnh, khớp, texture. Dựng lại bằng trình xem tự viết hoặc so tọa độ với bản web, chụp ảnh cạnh ảnh trong game.

## Việc C: tham khảo và trạng thái (art-trang-bi)

Ra ở `goi-unity/_tham-khao/`, script của việc A chép vào `08_ThamKhao/`. File được sửa: thư mục mới `projects/game-moi/tools/chup-man/`.

1. Chụp mọi màn từ bản web hiện tại, 1920x1080, chữ Việt, đặt tên `<số>_<TênMàn>_<trạng thái>.png`: splash và loading, màn mở đầu, cách chơi, tạm dừng, HUD bay (thường, Oxy thấp, đang đánh, đang khai thác), bản đồ, túi đồ, từng phòng trạm, xưởng chế, nâng cấp, kho, sửa trạm, giờ giao thương, chọn buổi tối, nói chuyện, tổng kết chuyến, ngất, kết chương, Cinder C1 tới C7, Scrapmaw. Danh sách màn lấy từ mã `src/ui/`, không lấy từ trí nhớ. Màn nào không tới được thì ghi lý do.
2. `man-ui.csv`: ảnh, tên màn, file mã, mục GDD, mở bằng phím gì.
3. Concept đang còn hiệu lực và file FigCraft: kiểm `art/C/18-ui/figcraft/` và `file-craft/FigCraft/`, lấy bản mới nhất. Màn trong FigCraft khác bản web thì ghi vào `man-ui.csv`.
4. `trang-thai-hinh.csv` theo mẫu tên file nguồn, script của việc A đọc để điền cột trạng thái:

| Trạng thái | Nghĩa | Nhóm |
|---|---|---|
| `Final` | Lead đã chốt | Logo, tranh ba góc và màu của Việt, Niamh, dáng sáu dụng cụ bậc 1 |
| `Approved` | GDM hoặc Art Lead duyệt, dùng tới khi có bản mới | UI, mảnh vỡ trôi, splash, Ingrid và Linh trong trạm, dụng cụ bậc 2, hình cảnh |
| `ConceptTemp` | Hình tạm, AI vẽ | Vật phẩm, Driftlife, Scrapmaw, chân dung, node |
| `WillReplace` | Biết chắc sẽ thay | Hình nào sổ việc ghi thay |

Bảng trên là điểm bắt đầu, đối chiếu lại với `art/production/BACKLOG.md` và DECISIONS. Thêm cột `MadeBy`: `AI`, `Artist`, `Code`, chưa rõ thì để `Unknown`.

## Luật chung

- Không commit hình trong gói. `goi-unity/` đã nằm ngoài git. Không đưa vào gói: ảnh tham chiếu của họa sĩ khác, ảnh game khác, `file-craft/PhotoCraft/tham-chieu/`, file `REF`.
- Không sửa `greybox-web/src/`, không sửa hình. Không đường dẫn máy, email, tên máy trong file nào của gói.
- RAM trống dưới 2 GB thì chờ, chỉ mở một trình duyệt mỗi phiên, tự đóng cái mình mở. Trong Bash dùng đường dẫn tương đối.
- Chữ tiếng Việt có dấu, không gạch dài, không dấu chấm phẩy, không emoji.
- Không commit, Art Lead soi rồi commit. Xong thì nhắn Art Lead: đã ra gì, số file, phép kiểm nào đạt, còn thiếu gì.

## GDM bổ sung (26/12)

GDM duyệt `SceneLayout.csv` tách riêng, script chỉ đụng hai thư mục của Art, và phép kiểm dựng lại C2, KH05.

**Việc B, sửa ưu tiên:** model tĩnh đúng tỉ lệ và có xương trước. Chuyển động không xuất được thì đưa bảng góc khớp theo khung của từng dáng.

**Việc C, thêm:** `08_ThamKhao/HieuUng/`, mỗi hiệu ứng trong `config/chuong-1/VfxProfile.csv` ba tới bốn khung chụp trong game theo thứ tự thời gian, kèm `hieu-ung.csv` (mã, ảnh, giây, chỗ chụp). Số của hiệu ứng do Dev 6 đưa vào `so-trong-ma.csv`. Làm sau ảnh màn UI.

## Việc D: file nhiều lớp và danh sách hoạt ảnh (art-scrapmaw)

1. Gói thứ hai `goi-unity/TheNovent_Source_Layers/`, kèm bản nén. Có `.pcraft`, `.figcraft`, VectorCraft và `.psd` của artist, chép nguyên, không sửa, không commit. Loại `file-craft/PhotoCraft/tham-chieu/`, file `REF`, tranh của họa sĩ khác, bản nháp và bản sao lưu. Script để ở `projects/game-moi/tools/goi_file_goc.py`.
2. `NguonHinh.csv` trong gói đó: file gốc nào sinh ra hình nào, tên hình theo `04_Hinh/AssetManifest.csv` (cột `SourceInRepo`). Hình không có file gốc thì liệt kê riêng.
3. `projects/game-moi/ban-giao/unity/hoat-anh-can-ve.md`: mỗi loài Driftlife và Scrapmaw một bảng, mỗi trạng thái đang có hình gì, dài bao lâu trong game, cần mấy khung, có lặp không, khung nào gây sát thương. Trạng thái và thời gian lấy từ `config/chuong-1/` (`AttackPattern`, `CreatureDefinition`, `HitReaction`, `StasisProfile`) và mã `src/creature/`, dẫn nguồn từng số. Số khung là đề xuất, ghi PROPOSED.
