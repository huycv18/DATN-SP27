# Hình của The Novent

Mọi hình 2D của chương 1, PNG nền trong suốt, kèm model 3D của nhân vật và dụng cụ. Dùng được cho một project Unity bất kỳ, không cần module hay shader có sẵn nào.

**Mở theo thứ tự:** `AssetManifest.csv` để biết từng file là gì, rồi `dung-canh.md` để biết ghép một cảnh ra sao.

## Có gì

| File, thư mục | Nội dung |
|---|---|
| `AssetManifest.csv` | Mỗi hình và mỗi model một hàng: mã, tên, cỡ, PPU, pivot, chân đế, số khung, trạng thái |
| `SceneLayout.csv` | Mỗi lượt đặt hình trong cảnh một hàng: ở đâu, lớp nào, vẽ thứ mấy, hiện khi nào |
| `BoQua.csv` | Hình có trong bản web mà gói không lấy, kèm lý do |
| `dung-canh.md`, `KiemDungLai/` | Cách dựng cảnh, và ảnh so bản dựng lại với game |
| `Scenes/` | Hình rời của 35 nơi: phòng trong trạm, Cinder, bến, tám vùng ngoài trời |
| `NhanVat3D/` | Model GLB của Việt, Niamh và dụng cụ cầm tay |
| `Characters/`, `NPC/`, `Creatures/`, `Boss/` | Texture, chân dung, hình đứng, hình từng trạng thái |
| `Tools/`, `Items/` | Dụng cụ, vật phẩm, điểm khai thác |
| `Environment/` | Đá, xác tàu, hazard, phao, nền trời, mảnh vỡ trôi |
| `StationEmber/`, `StationCinder/`, `Port/` | Tranh cả phòng, buồng ngủ đông, đồ rời ở cảng. Hình rời của phòng nằm ở `Scenes/` |
| `UI/`, `Illustrations/`, `Splash/`, `Branding/` | Giao diện, tranh nền, màn mở đầu, logo |

## Đặt tên

`<Mã>_<TênTiếngAnh>_<TrạngThái>.png`, ví dụ `SLV-102_IronVein_World_Crack1.png`. Mã trùng với cột ID trong CSV và GDD.

| Đầu tên | Là gì |
|---|---|
| `CHR_` | Nhân vật |
| `DL-Gxx`, `BS-1`, `CORE_` | Driftlife, boss Scrapmaw, lõi phóng trong phòng boss |
| `TOL-` | Dụng cụ, vũ khí. `_Held` là hình cầm tay, `_Icon` là icon, `_Tier2` là bậc 2 |
| `SLV-` | Điểm khai thác và hòm trên map |
| `RES-`, `COM-`, `CGO-`, `LIV-`, `SMP-`, `CON-`... | Vật phẩm trong kho |
| `ENV-`, `VL_`, `L2_`, `NOOK-`, `DRIFT_` | Map ngoài không gian |
| `<Nơi>_<Lớp>_<số>` | Hình cảnh, ví dụ `C2_L1_040`. Tên món tiếng Việt ở `SceneLayout.csv` |
| `PORT_`, `POD_`, `KHxx_`, `EMBER_` | Cảng, buồng ngủ đông, tranh phòng, tranh cả trạm |
| `UI_`, `ILL_`, `SPLASH_` | Giao diện, tranh minh họa, màn mở đầu |

**Hình thường giữ nguyên tên khi có bản mới**, chép đè là xong. Riêng hình cảnh đánh số theo thứ tự xuất, nhận bản mới thì thay cả `Scenes/` cùng `SceneLayout.csv`.

## Nhập vào Unity

| Mục | Đặt |
|---|---|
| Pixels Per Unit | Cột `PixelsPerUnit`. Khác nhau từng hình, đừng đặt chung một số. Cỡ hình trong game là `Width / PixelsPerUnit` u |
| Pivot | Chọn Custom, điền `PivotX`, `PivotY`. Gốc ở góc dưới trái, 0 tới 1. Ô trống thì để Center |
| Chân đế, chiều cao | Cột `Footprint`, `WorldHeight`, đơn vị u. 1 u bằng chiều cao của Việt |
| Tờ nhiều khung | `CellWidth`, `CellHeight` nhỏ hơn cỡ hình thì cắt theo ô đó. Pivot tính trong một ô |
| `Blend` | `Alpha` dùng vật liệu sprite thường. `Add` cần vật liệu cộng sáng, `Blend SrcAlpha One` |
| Texture lát (`VL_..._Top`, `VL_..._Side`, `ENV-03`) | Wrap Mode là Repeat, không gộp atlas |
| Camera | Orthographic, xoay (45, 45, 0). Sprite xoay cùng góc để quay mặt về camera |
| Cỡ sinh vật | Mỗi con cùng loài phóng hình ngẫu nhiên 0,88 tới 1,12, giữ một số suốt đời con đó. Va chạm giữ nguyên |
| Font | Montserrat, giấy phép OFL. File kèm là `.woff`, Unity không đọc, cần bản TTF |

## Hình nào dùng được tới đâu

| `Status` | Nghĩa |
|---|---|
| `Final` | Huy đã chốt |
| `Approved` | Đã duyệt, dùng tới khi có bản mới |
| `ConceptTemp` | Hình tạm, AI vẽ. Dùng để dựng game, sẽ thay |
| `WillReplace` | Biết chắc sẽ thay |
| `Unknown` | Chưa xếp loại, hỏi Huy |

Cột `MadeBy` ghi hình do ai làm: `AI`, `Artist`, `Code`, `Lead`, hoặc `Unknown` khi chưa rõ. Hình bản web không còn dùng thì không có trong gói, xem `BoQua.csv`.

## Chưa có trong gói

| Thiếu | Xem ở đâu |
|---|---|
| Hoạt ảnh của Driftlife và Scrapmaw. Mỗi trạng thái hiện là một hình tĩnh | `hoat-anh-can-ve.md` cạnh file này: từng trạng thái cần mấy khung, dài bao lâu |
| File vẽ nhiều lớp (PhotoCraft, FigCraft, Photoshop) | Gói riêng `TheNovent_Source_Layers`. `NguonHinh.csv` trong gói đó ghi hình nào từ file nào |
| Hình rời của hiệu ứng: tia, nổ, bụi. Bản web vẽ bằng mã | Ảnh chụp từng hiệu ứng ở `08_ThamKhao/HieuUng/`, bảng `hieu-ung.csv` cạnh đó. Số ở `03_DuLieu/csv/VfxProfile.csv` và `02_KyThuat/hieu-ung-ve-bang-ma.csv` |
| Video chơi thử | Mở bản web trong `06_BanWeb/` mà chơi |
