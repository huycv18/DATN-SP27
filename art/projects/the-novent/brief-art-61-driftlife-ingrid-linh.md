# ART-61: đưa bốn Driftlife, Ingrid, Linh bản chốt vào Demo web

Art Lead giao 2026-12-24, theo yêu cầu của GDM. Nguồn bản chốt nằm trên `main`, trong `art/C/16-concept-art-v2/`, chỉ đọc. Ba nhóm chạy song song, không đụng file của nhau.

## Luật chung

- **Giữ tên file, mã trạng thái, `pxPerU`, `base` và khổ khung cho mỗi loài hay mỗi bộ,** để Tech Lead không phải sửa code. Khổ khung buộc phải đổi thì `anchorUp` đi theo và ghi rõ trong báo cáo.
- Chỉ tách, thu, tô lại màu đòn. Không sinh ảnh mới, không sửa file nguồn, không chỉnh mặt.
- Lead đã chọn bộ hình mới của Việt và Niamh (24/12), nguồn ở `nhan-vat/chinh/`. Đồ ngoài không gian giữ nguyên. Không chép thêm file nào từ `origin/feature/artist` vào repo, cần số hay công thức thì đọc bằng `git show`.
- Không chạy `gop-anh.mjs` ghi vào cây làm việc và không commit. Không tự mở trang trong trình duyệt.

## Nhóm 1: Driftlife, phiên `art-scrapmaw`

Sửa `17-demo-web/tach_driftlife.py` đọc `driftlife/chinh/v2/`, xuất đè `anh/tam-concept/C/`.

| Trạng thái trong game | Driftmoth G01 | Skitter Ray G02 | Sting Krill G04 | Arc Eel G05 |
|---|---|---|---|---|
| drift | thuong | thuong | thuong | thuong |
| alert | canh-giac | canh-giac | canh-giac | canh-giac |
| flee | không có dáng bay đi: chọn dáng rõ nghĩa nhất, ghi lý do | luot-chay | không có | không có |
| stasis | te-liet | te-liet-b3 | te-liet | te-liet-b2 |
| dead | chet-b3 | chet-b3 | chet-b2 | chet-b2 |
| attack, báo trước | không có | không có | bao-lao-chich, vàng | bao-lao-can-b2, vàng |
| attack2, báo trước | không có | không có | không có | bao-phong-dien-lo-xo-b2, đỏ |

- **Cỡ:** thân dài đúng bằng hình cũ tính theo u ở dáng drift. Các dáng khác theo đúng tương quan của tờ chuẩn `trang-thai-*-v3.png`, không thu từng dáng cho vừa khung. Hệ số từng dáng có trong `trang_thai_v2.py` bên nhánh.
- **Hướng:** hình gốc phải quay đầu sang trái, code tự lật.
- **Màu đòn theo tờ v3:** công thức `doi()` trong `mau_don_v3.py`. Mấy dáng rời trong `v2/` còn màu cũ.
- **Vòng trúng đòn, dấu mũi tên, vòng cạn dần do code vẽ,** không dán vào hình. Lò xo và tia điện quanh thân lươn thì giữ. Vành ngoài của phóng điện bỏ, vì vùng trúng đòn trong game là 2,5 u.
- **Chết:** một thân còn nguyên, không kèm khay.
- **Icon** `LIV-111` đến `114` và `SMP-111` đến `114` ở `anh/tam-concept/B/`: vẽ lại bằng con vật mới, giữ khổ 128 px, khay và kiểu viền cũ. `ic_smp111_mau_chet.png` là mẫu khay. Script nào đang xuất các icon này thì sửa script đó. Không đụng icon khác.

**Tờ kiểm `to-kiem-C.png`:** đủ trạng thái ở 83 px mỗi u trên nền map thật, Việt đứng cạnh, hàng cũ và hàng mới. Phải có ba chỗ: trời tối, mặt xác tàu sáng, và **Sting Krill trên ống tím**, chỗ dễ chìm nhất. Thêm một hàng tô đen để xem bóng. Icon ở cỡ ô thật.
Sting Krill chìm thì **không tự đổi màu thân.** Thử một viền sáng mảnh quanh hình, để cạnh bản không viền, tôi và GDM chọn.

## Nhóm 2: chân dung, phiên `art-viet`

Sửa `17-demo-web/chan_dung.py`, xuất đè 10 hình Ingrid và Linh ở `anh/tam-concept/chan-dung/`.

- **Nguồn:** `nguoi/chinh/bieu-cam-ingrid-v6.png`, `nguoi/chinh/gen/linh-v6-bc-a-1.png` và `-b-1.png`. Tờ `bieu-cam-linh-v6.png` để tra ô nào là cảm xúc nào.
- **Khung như cũ:** 512 x 512, cắt ngang vai, đầu to bằng hình cũ và bằng Việt, Niamh trong khung thoại. Linh nguồn là nửa người thì cắt gần lại, dáng nào có tay cạnh mặt thì giữ tay.
- **Tách nền kỹ:** áo trắng của Ingrid và áo khoác sáng của Linh gần màu nền tờ. Soi trên nền xanh chàm, không còn quầng xám.
- **Buồng ngủ đông:** xem Linh trong `POD-LINH` ở 83 px mỗi u có lộ là đồ cũ không. Không thấy khác thì để nguyên, kèm một ảnh cắt làm bằng chứng.

- **Niamh, đủ tám hình:** `nhan-vat/chinh/gen/niamh-mat4a-1.png` (bình thường, vui, lo, quyết tâm) và `niamh-mat4b-1.png` (đau, mệt, sợ và ngất, ngạc nhiên). Giữ cỡ đầu như hình cũ. Sợi tóc mảnh rời bên trái dễ thành răng cưa, soi kỹ, được phép bỏ mấy sợi rời đó.
- **Việt:** `nhan-vat/chinh/bieu-cam-viet-v2.png` dùng lại mặt cũ, chỉ thay hình nào thật sự khác.

**Tờ kiểm `to-kiem-chan-dung.png`:** bốn người đặt trong khung thoại thật ở cỡ 1080p, cùng hàng để so cỡ đầu, hình cũ và hình mới.

## Nhóm 3: tranh có Việt và Niamh, phiên `art-trang-bi`

Mốc mới: Việt 1,0 u, **Niamh 0,94 u** (trước 0,80 u).

| Hình | Sửa gì |
|---|---|
| `anh/tam-concept/nen/nen-ket-chuong.webp` | Thay cả hai người bằng bộ đồ trạm mới, góc 3/4 trong `nhan-vat/chinh/turnaround-viet-v2.png` và `turnaround-niamh-v2.png`. Việt giữ 230 px, Niamh 216 px. Hai người vẫn nhìn vào nhau hoặc vào phòng, chân chạm sàn, bóng và ánh ấm như bản cũ |
| `anh/tam-concept/nen/nen-mo-dau.webp` | Đồ giữ nguyên, chỉ phóng Niamh lên 0,94 |
| `anh/ui/tranh/toi-di-dem.webp` | Đồ giữ nguyên, chỉ phóng Niamh cho đúng 0,94 so với Việt, dây nối và chỗ tay vẫn khớp |
| `anh/ui/tranh/dung-viet.webp`, `dung-niamh.webp` | Đồ giữ nguyên. Soi hai hình cạnh nhau ở màn Cửa khí, chênh cao đúng thì để yên |

Script: `17-demo-web/nen.py`, `18-ui/tranh_u2.py`. Không sửa script trong `16-concept-art-v2/`, cần đổi người thì truyền hình từ `nen.py`. Giữ tên file, khổ ảnh và khai báo. Còn hình nào khác trong `anh/` vẽ Việt, Niamh mặc đồ trạm cũ hay Niamh tóc đuôi ngựa thì thay luôn và ghi lại.

**Tờ kiểm `to-kiem-tranh-nguoi.png`:** cũ và mới cạnh nhau, có ảnh phóng gần hai người.

## Báo cáo

File đã đổi, số nào đổi trong khai báo, tổng dung lượng thư mục, chỗ chưa chắc. Ngắn.
