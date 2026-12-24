# The Novent - gói tài nguyên cho Unity

Gói này đủ để bắt đầu dựng chương 1 trong Unity: hình, dữ liệu, tài liệu thiết kế, bản demo chơi được và file vẽ gốc.

**Mở theo thứ tự:** `Reference/TheNovent_PlayableDemo.html` (bấm đúp là chơi, xem game chạy ra sao), rồi `Design/00_GameOverview.md`, rồi `AssetManifest.csv`.

## Có gì

| Thư mục | Nội dung |
|---|---|
| `Art/` | Hình PNG nền trong suốt. Chép cả thư mục này vào `Assets/` |
| `Data/Chapter1/` | Số của chương 1, mỗi bảng một CSV: vật phẩm, quái, sát thương, giá, nâng cấp |
| `Data/Maps/` | Hình dáng map, vật cản, tên vùng, hình phòng trong trạm |
| `Data/MasterConfig/` | Định nghĩa bảng, trường và luật kiểm dữ liệu |
| `Data/Localization/` | Mọi chữ trong game, `strings.tsv` |
| `Design/Systems/` | GDD từng hệ thống. Chương 1 ở `chuong-1.md`, phần Unity ở `ky-thuat.md` |
| `Design/Handoff/` | Bố cục từng màn, tỉ lệ đồ vật, quy cách hình, kiến trúc bản demo web |
| `Reference/` | Demo chơi được, tranh tổng thể, ảnh mọi màn UI. Không đưa vào build |
| `Source/` | File vẽ nhiều lớp: PhotoCraft, Photoshop, FigCraft |

## Đặt tên

`<Mã>_<TênTiếngAnh>_<TrạngThái>.png`, ví dụ `SLV-102_IronVein_World_Crack1.png`. Mã trùng với cột ID trong CSV và GDD.

| Đầu tên | Là gì |
|---|---|
| `CHR_` | Nhân vật |
| `DL-Gxx`, `BS-1` | Driftlife, boss Scrapmaw |
| `TOL-` | Dụng cụ, vũ khí. `_Held` là hình cầm tay, `_Icon` là icon |
| `SLV-` | Điểm khai thác và hòm trên map |
| `RES-`, `COM-`, `CGO-`, `LIV-`, `SMP-`, `CON-`... | Vật phẩm trong kho |
| `ENV-`, `VL_`, `L2_`, `NOOK-` | Map ngoài không gian |
| `EMBER_`, `KHxx_` | Station Ember và từng phòng |
| `C1_` đến `C7_`, `POD_` | Station Cinder |
| `PORT_` | Cảng |
| `UI_`, `ILL_` | Giao diện, tranh minh họa |

**Hình mới sẽ giữ nguyên tên.** Gắn hình theo mã, nhận bản mới thì chép đè, không phải nối lại.

## Nhập vào Unity

| Mục | Đặt |
|---|---|
| Pixels Per Unit, Pivot | Lấy ở cột `PixelsPerUnit`, `PivotX`, `PivotY` trong `AssetManifest.csv`. PPU khác nhau theo từng hình, đừng đặt chung một số |
| Chân đế, chiều cao | Cột `Footprint`, `WorldHeight`, đơn vị u. 1 u bằng chiều cao của Việt |
| Texture lát (`VL_..._Top`, `VL_..._Side`, `ENV-03`) | Wrap Mode là Repeat, không gộp atlas |
| Camera | Orthographic, size 5,7, xoay (45, 45, 0). Chi tiết ở `ky-thuat.md` |
| Thứ tự che nhau | Theo chân vật. Công thức và ca thử ở `ky-thuat.md` |
| Font | Montserrat, giấy phép OFL. File kèm là `.woff`, Unity không đọc, tải bản TTF ở Google Fonts |

## Hình nào dùng được tới đâu

Cột `Status` trong `AssetManifest.csv`:

| Status | Nghĩa |
|---|---|
| `Final` | Đã chốt. Hiện chỉ có logo |
| `Approved_Demo` | Giao diện đã duyệt hướng cho demo |
| `ConceptTemp` | Hình tạm, phần lớn vẽ bằng AI. Dùng để dựng game, sẽ thay |
| `WillExpand` | Map và phòng. Đang bổ sung bối cảnh, sẽ có thêm nhiều món |
| `BeingRedone` | Vũ khí, dụng cụ. Đang vẽ lại từ đầu, chỉ gắn tạm |
| `Reference` | Tranh để xem và dựng model |

## Chưa có trong gói

- **Model 3D của Việt và Niamh cho Unity.** Bản demo dựng nhân vật bằng code three.js. Trong gói có tranh các góc và texture, cách làm ghi ở `Design/Handoff/NHAN-VAT-3D.md`.
- Hoạt ảnh của quái: mỗi trạng thái hiện là một hình tĩnh.
- Âm thanh và nhạc.
- Hiệu ứng tia, nổ, bụi: demo vẽ bằng code.
- Bối cảnh chi tiết của map và phòng: đang vẽ.
- Nền trời là bản thử.

Hỏi gì về thiết kế thì hỏi Huy. GDD bản đọc nhanh nằm trên Google Sheet "Game Design Document - The Novent".
