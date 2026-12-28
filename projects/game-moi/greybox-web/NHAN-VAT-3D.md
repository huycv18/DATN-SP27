# Nhân vật 3D bằng three.js

Người viết: Tech Lead, 2026-12-23. Lead nói ở phiên Tech Lead: "À về phần Asset khác thì chúng là 2D art còn về nhân vật thì khi có Assets 2D nhân vật thì sản xuất 3D bằng three.js nhé".

**Chưa làm gì cho tới khi có hình 2D nhân vật đã duyệt.** File này để Art vẽ đúng thứ cần và để Dev bắt tay ngay khi có hình.

**Lead chốt 2026-12-24: "Chúng ta dùng assets 2D và nhân vật 3D thôi".** Áp cho cả Unity, thay mốc "Thử web trước" ngày 2026-12-23.

## Thứ tự

Lead 2026-12-23, ở phiên GDM: "Nào chốt xong nhân vật thì chuyển nhân vật sang three.js để ở 3D rồi cho vào greybox luôn". Thay thứ tự cũ, không còn dừng lại so 2D với 3D.

1. Lead gật mẫu đồ EVA (ART-38).
2. Art giao ba góc thẳng, bảng màu và ảnh mặt của Việt, rồi của Niamh (ART-26).
3. Có hình của ai thì dựng người đó và đưa vào greybox ngay. Việt trước, Niamh nối tiếp, không chờ Lead xem xong Việt.
4. Lead xem trong game rồi góp ý. Unity cũng dùng nhân vật 3D (Lead 2026-12-24).

## Phạm vi

| Thứ | Cách làm |
|---|---|
| Việt, Niamh, sau MVP là Jonas và Mei | Model 3D dựng bằng three.js từ hình 2D đã duyệt |
| Map, đồ vật, vật phẩm, trang bị nằm trong cảnh, nền, UI | 2D như cũ |
| Driftlife, Scrapmaw, tàu thương nhân | 2D. Tech Lead hiểu như vậy, Lead chưa nói riêng |
| Chân dung, tranh thoại | 2D. Model dựng cho cỡ nhỏ trong cảnh, không đủ chi tiết để nhìn gần |

## Art cần đưa gì cho mỗi nhân vật

1. Ba góc thẳng: trước, nghiêng trái, sau. Cùng chiều cao, cùng tỷ lệ, không phối cảnh, nền trong suốt.
2. Dáng trung tính: đứng thẳng, hai tay dang chéo xuống khoảng 45 độ, chân hơi mở, không cầm gì.
3. Bộ EVA trước, vì phần chơi ngoài không gian dùng bộ này. Đồ trạm sau.
4. Mũ, đồ cầm tay, và ba món sau lưng (bộ đẩy, bình Oxy, túi Cargo) vẽ rời từng món, không dính vào người.
5. Bảng màu: mỗi mảng một mã màu sáng và một mã màu tối.
6. Mặt: PNG 512 x 512, nền trong suốt, nhìn thẳng, chỉ có mắt, lông mày, mũi, miệng. Không tô da, không vẽ viền mặt, tai, tóc: da là màu của model. Trục giữa mặt nằm đúng giữa ảnh, đường mắt ở nửa chiều cao ảnh. Mỗi biểu cảm một ảnh cùng khung, bản đầu chỉ cần mặt bình thường.
7. Tóc vẽ ở cả ba góc, là khối riêng. Bộ EVA dùng tóc gọn vừa trong mũ, thấy được qua kính.

Tranh dáng đẹp (nghiêng, đang bước, giơ tay) vẫn cần để giữ tinh thần nhân vật, nhưng không thay được ba góc thẳng.

## Cách dựng

| Việc | Cách làm |
|---|---|
| Model | Mỗi nhân vật một file trong `src/nhan-vat/`, dựng từ khối cơ bản, tiện tròn và ép khối. Các khớp vai, khuỷu, hông, gối, cổ là nhóm lồng nhau để cử động bằng code |
| Đồ sau lưng | Bộ đẩy, bình Oxy, túi Cargo là ba khối rời gắn vào điểm neo ở lưng. Nâng cấp là thay khối, không sửa model người |
| Màu | Hai mức sáng tối, không bóng loáng. Viền ngoài tối, không viền đen bên trong, theo style của map |
| Mặt | Dán hình 2D của Art |
| Cỡ | Chiều cao và tỷ lệ từng người theo `gdd/he-thong/ho-so-nhan-vat.md` (Việt 1,0 u, Niamh 0,94 u). Vùng va chạm không đổi, bán kính 0,4 u cho mọi người |
| Ghép vào cảnh 2D | Vẽ nhân vật ra một canvas trong suốt riêng, rồi đặt vào cảnh như một hình sprite. Nhờ vậy thứ tự che nhau, lỗ khoét và bóng giữ nguyên code hiện có |
| Góc nhìn | Camera trực giao theo đúng `yawDeg`, `pitchDeg` của `ctx.camera`, nên xoay camera thì nhân vật vẫn đúng |
| Động tác | `viec.mjs` đọc `ctx` ra việc đang làm, `dang.mjs` ra góc khớp: lơ lửng, cử chỉ riêng khi đứng yên 5 giây, lấy đà, bay, vào cua, hãm, Dash, giữ luồng Tether, giật súng, khoan, cắt, nhặt, mở hòm, kéo buồng, Recall, uống Oxy, trúng đòn, choáng, ngạt, và đứng, đi, bưng, giao ở cảng. Không đổi mô phỏng |
| Máy không có WebGL, vừa mất WebGL, hay model về muộn | Vẽ bằng hình 2D chụp sẵn từ model: `src/nhan-vat/hinh-2d.mjs`, 8 hướng, đứng, đi, chạy, bay, lao (GD-129). Đổi model, bộ đồ hay dáng đi thì chụp lại: `node tools/nhan-vat-3d/chup-2d.mjs`. Kiểm bằng ván thật: `node tools/nhan-vat-3d/kiem-du-phong.mjs` |

Thư viện: `three` 0.188.0, giấy phép MIT, hai file `three.module.js` (675 KB) và `three.core.js` (1,5 MB), đặt trong `greybox-web/thu-vien/`. Lead cho tải 2026-12-23, đã đặt sẵn, tải từ npm, mã băm khớp. Không sửa hai file này. Bộ gom Artifact (`artifact/gom.mjs`) đã lấy thư mục này (2026-12-24).

## Khi Lead xem trong game

- Model 3D là hình mặc định. Không cần Art vẽ sprite 2D để so.
- Chỗ so: cạnh xác tàu và thiên thạch, cỡ thật trong game.
- Người dựng ghi lại ở cuối file này: thời gian dựng một nhân vật, và những chỗ phải làm lại khi sang Unity. Nhóm chưa có người làm model 3D, nên hai số này quyết định có theo được không.

## Nghiệm thu

1. Đặt model cạnh hình 2D ở ba góc thẳng: đúng tỷ lệ, đúng mảng màu.
2. Ở góc camera mặc định, thu về cỡ thật trong game, vẫn phân biệt được hai nhân vật và hướng họ quay mặt.
3. Bay sau xác tàu, sau thiên thạch, trong Cinder: che nhau đúng.
4. Test mô phỏng cho cùng kết quả khi bật và tắt model.

## Sang Unity

Lead chốt nhân vật 3D cho cả Unity (2026-12-24). Cách ghép vào cảnh 2D ở `gdd/he-thong/ky-thuat.md` luật 36c (PROPOSED). Bảng dưới đọc từ code, chưa xuất hay nhập thử lần nào.

| Phần của bản web | Sang Unity |
|---|---|
| Hình khối (khối ống dựng từ số đo, `so-do.mjs`, `khoi.mjs`) | Mang được bằng cách xuất GLB. Cần thêm `GLTFExporter` của three.js, chưa có trong `thu-vien/`. Xuất thử: TBD |
| Hình phủ `anh/nhan-vat/*.webp` và công cụ `cat_hinh.py`, `so_do.py` | Dùng lại ảnh. Uv riêng của ba góc có theo GLB đúng không: TBD |
| Shader phủ ba góc, màu lúc ngạt, kính mũ | Viết lại bằng shader Unity |
| Viền mực từng bộ phận và viền ngoài quanh người | Viết lại |
| Khớp (nhóm lồng nhau, không có xương và skin) | Vị trí khớp dùng làm tham chiếu. Rig xương và skin làm lại nếu cần khớp mềm |
| Hoạt ảnh (`dang.mjs` tính góc khớp theo trạng thái) | Không xuất ra được clip. Làm clip theo `ho-so-nhan-vat.md` mục 7, hoặc chép công thức sang C#: chọn cách nào TBD |
| Cỡ model (`bu` 1/0,905 cho Việt, 0,8/0,684 cho Niamh) | Đo lại trong Unity, đạt 83 px và 78 px trên màn |
| Ghép qua canvas riêng | Cùng ý, làm lại bằng camera phụ và RenderTexture |

Còn TBD: ai dựng, rig và làm hoạt ảnh cho Unity, thời gian dựng một nhân vật (chưa ghi lại nên không đoán).

## Ghi chú người dựng (2026-12-24, bản 2)

Lead chê bản 1 "sơ sài và xấu quá". Bản 2 bỏ khối trơn hai màu, phủ thẳng nét vẽ của Art lên model.

Mỗi người hai bộ đồ: EVA lúc bay, đồ trạm ở Cảng. Xem model: `xem-nhan-vat.html`. Trong game: phím N hoặc Cài đặt để đổi người, F9 chọn chế độ khối để về hình trụ.

| Phần | Cách làm |
|---|---|
| Hình khối | Mỗi bộ phận là khối ống dựng theo đường bao đo trên ba góc của Art (`tools/nhan-vat-3d/so_do.py`), tự bắt vào nét mực |
| Nét vẽ | `tools/nhan-vat-3d/cat_hinh.py` cắt góc trước, nghiêng, sau thành hình phủ `anh/nhan-vat/*.webp`, shader chọn góc theo hướng bề mặt |
| Chỗ bị che trong tranh | Lấp bằng màu cạnh đó hoặc màu nền của bộ phận. Sọc cam, hồng ở tay và đùi được kéo thẳng cho ba góc khớp nhau |
| Nét mực | Mỗi bộ phận có viền riêng, thêm viền ngoài quanh cả người |
| Dựng riêng | Kính và vành mũ, khăn vai của Việt, ống thở, quai đeo, dây túi, đèn, cần ăng ten, búi tóc trong mũ. Tóc thả của Niamh ở đồ trạm: ôm lưng, đuôi ba lọn, chừa trán và mặt, hai đốt dưới có khớp, chạy thì lệch tối đa khoảng 20 độ (`TOC` ở `dung.mjs`, theo `chinh/turnaround-niamh-v2.png`) |

Đồ ngoài không gian dựng lại 2026-12-24 theo tranh mới ở `chinh/gen/` (`viet-ngoai-xoay3-1.png`, `niamh-ngoai-xoay-v3-3.png`). Khác với lần trước:

- `KHUNG` trong `so_do.py` ghi file tranh riêng cho từng bộ. Đồ ngoài đo đúng px của ảnh gốc, đồ trạm giữ nguyên tranh, số đo và hình phủ cũ.
- Vòng màu (sọc tay, sọc đùi, đai của Niamh, cổ găng, cổ bốt, đế) là vòng màu trơn có nét mực hai mép (`tron`, `net`), không cắt từ tranh, nên nhìn góc nào cũng liền.
- Đầu trong mũ cắt từ chính tranh đồ ngoài, không mượn đồ trạm nữa.
- Điểm của ống, quai, đèn trong `RIENG` (`dung.mjs`) ghi bằng px của tranh, code tự đổi ra đơn vị model.
- Đèn sau lưng luôn quay mặt sáng về phía người xem, vì tranh vẽ mặt đèn ở cả ba góc.
- Mép trên của kính mở quá đỉnh mũ (`moMu` ở `khoi.mjs`), đầu Niamh ngửa 18 độ trong mũ (`ngua` ở `dung.mjs`), để camera chúc 45 độ thấy trọn mặt.
- Đáy vòi xả, đơn vị model, trong khớp `lung`: Việt (0, -0,108, 0,035), Niamh (0,001, -0,025, 0,078). Lấy từ hàng cuối của bộ phận `voi` trong `so-do.mjs`.

Art đổi tranh thì sửa số đo nếu dáng đổi, rồi chạy `python -X utf8 cat_hinh.py` (khoảng 5 giây). `src/nhan-vat/so-do.mjs` là file sinh ra, đừng sửa tay.

Chỗ còn lệch so với hình: bốn ngón tay liền nhau (đồ ngoài có ngón cái rời), mặt không nhô mũi khi nhìn nghiêng, chưa có tóc mai rủ của Việt. Ở đồ ngoài, sọc màu chạy ngang chứ không cong, và nhìn thẳng từ trước thì đèn cùng cần ăng ten bị vai, mũ che gần hết vì ba góc trong tranh đặt chúng ở ba chỗ khác nhau. Bộ đẩy, bình Oxy, túi Cargo chưa có hình rời nên vẫn gộp trong bình của Việt và ba lô của Niamh. Chỉ có một biểu cảm mặt.

Đồ trạm vẫn cắt từ tranh xoay cũ, chỉ bỏ túi đùi của Việt và đuôi ngựa của Niamh, vì thân và nét áo ở bản v2 gần như không đổi.

Phải làm lại khi sang Unity: shader phủ ba góc, viền mực, và khớp (đang là nhóm lồng nhau, không có xương và skin). Hình phủ và số đo dùng lại được.

## Khối hình Việt đã nắn khác bản vẽ (GD-124, 2026-12-25)

Lead góp ý Việt đi bị cong lưng. Dựng model Unity thì theo số ở đây, không theo đường lưng trong tranh ba góc và `so-do.mjs`.

| Phần | Đồ trạm | Đồ ngoài không gian |
|---|---|---|
| Đường lưng nhìn ngang, z theo chiều cao người (0 là trục thân, âm là ra sau) | cao 0,72: -0,114. cao 0,57 (eo): -0,088, trước là -0,059. cao 0,46 (mông): -0,074, trước là -0,100. cao 0,38: -0,067. cao 0,27: -0,052 | cao 0,73: -0,081. cao 0,57: -0,058. cao 0,45: -0,052. cao 0,40: -0,053 |
| Mặt trước, ngực, vai, bề ngang | Giữ theo tranh | Giữ theo tranh |
| Bàn tay | Nắm hờ, không xòe | Giữ theo tranh |

- Bảng số nằm ở `LUNG` và `namTay` trong `src/nhan-vat/dung.mjs`.
- Dáng: nghiêng cả người từ cổ chân, đi 2 độ, chạy 5 độ. Gối chân trụ lúc giữa bước dưới 8 độ. Số riêng từng người ở `KIEU` trong `src/nhan-vat/buoc.mjs`.
- Model không có khớp cột sống.

## Bản có xương và da bám (GD-150: đủ bốn người, hai bộ đồ)

Ai dùng bản mới theo mặc định thì có tên trong `XUONG_MAC_DINH` ở `src/nhan-vat/index.mjs`. Bỏ tên ra là người đó về bộ khớp cũ, để trống là cả nhóm về bản cũ. Xem nhanh: `?xuong=1` bật cho mọi người đã dựng, `?xuong=0` về bản cũ, hoặc đặt `greybox.ctx.render.nhanVat.xuong` khi đang chạy. Người chưa dựng thì tự dùng bản cũ.

| File trong `src/nhan-vat/` | Việc |
|---|---|
| `xuong.mjs` | Bộ xương chung, 31 xương (thêm một xương cho cụm bộ đẩy, và xương cho đồ treo từng người), chỗ khớp lấy từ `so-do.mjs` của từng người. Khuỷu và gối có thêm một xương phụ xoay nửa góc để chỗ gập giữ bề dày |
| `da.mjs` | Nối hai khối ống qua khớp thành một ống liền, chia trọng số, shader có bám xương. Hình phủ và nét mực dùng lại của `khoi.mjs` |
| `dung-da.mjs` | Ráp cả người từ cùng các mảnh với bản cũ (`gomManh` ở `dung.mjs`). Đồ treo có xương riêng (`RIENG_DA`): hai tay áo buộc hông, đèn ngực, túi hông của Việt, tóc bốn đốt và hộp hông của Niamh, bụng Jonas, váy bốn xương và đuôi tóc của Mei. Jonas có khớp gối dời lên và tay áo tách khỏi khuỷu vì ống quần, ống tay ngắn |
| `khung-chinh.mjs` | Bảng khung chính của từng động tác ở 7.1 (`KHUNG`): bấm máy, nhặt, giao, kéo cần, nói chuyện, nằm, tỉnh dậy, khoan, cắt, kéo buồng, uống Oxy, Recall, trúng đòn, ngạt, va, qua cửa khí. Phủ lên dáng đi hay dáng bay. Tay ghi bằng chỗ với tới, tính theo chiều dài cánh tay |
| `dong-tac-bay.mjs` | Lơ lửng, bay, đổi hướng, phanh, Dash, giật súng: ngực, hông, chân, đầu, tay mỗi đoạn một lò xo ăn theo thay đổi vận tốc. Súng và khóa tay vẫn ở `vu-khi.mjs`. Nét riêng ở bảng `NET_BAY` |
| `dong-tac.mjs` | Chuyển động trên sàn: khung chính theo pha bước, lò xo ăn theo gia tốc, bàn chân ghim trên sàn. Nét riêng từng người ở bảng `NET` |

- Quay cũ và mới cạnh nhau: `node tools/nhan-vat-3d/quay-xuong.mjs <thư mục ra>`.
- Chuyển động tính bằng code nên chưa có clip để xuất. Bộ xương và da là loại GLB nhận được, xuất thử ở bước 5 của `briefs/dot58-xuong-va-chuyen-dong.md`.
- `viec.mjs` đọc trò chơi ra việc đang làm, `chonDien` chọn động tác. Thêm động tác: thêm một dòng ở `KHUNG` và một nhánh ở `chonDien`.
- Nằm trong buồng, tỉnh dậy, mặc bộ đồ đã dựng nhưng trò chơi chưa có chỗ gọi: cảnh tỉnh dậy đang là tranh, mặc đồ chưa có cảnh. Gọi thử bằng `viec.dien = ['tinhDay', giây]`.
- Chưa dựng: chia Oxy, trao đồ, được cứu, ping (chỉ có khi co-op), gục (trò chơi cắt cảnh ngay).
