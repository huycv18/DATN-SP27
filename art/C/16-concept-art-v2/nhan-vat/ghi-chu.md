# K08 nhân vật: Việt và Niamh

Ngày 2026-12-24. Ảnh AI, concept, duyệt 2026-12-24. Gốc là bốn hình đã chốt ở `C/05-nhan-vat/style-citizen-sleeper/`, giữ mặt, dáng, trang phục, màu.

| Tờ (1920x1080) | Lượt sinh | Tự soi |
|---|---|---|
| `turnaround-viet.png` | 2/4 | Đạt |
| `turnaround-niamh.png` | 2/4 | Đạt |
| `do-tram-hai-nguoi.png` | 0/4, dùng thẳng hai hình đã chốt | Đạt |
| `bieu-cam-hai-nguoi.png` | 2/4 | Đạt |

## Đã kiểm

- Bốn góc mỗi hàng cao đúng 455 px, chung đường chân và eo. Eo trong ảnh sinh lệch tối đa 2,5 px, đã căn lại bằng code.
- Góc 3/4 và nghiêng nhìn thấy bên phải nhân vật. Góc sau đảo bên đúng cho đèn, túi, ăng ten, hộp danh sách kiểm. Hộp của Niamh ở hông trái nên góc nghiêng bị che.
- Màu nhấn kéo về cam `#F26B1D` và hồng tím `#D6309B`, vải trắng `#F5ECE0`. Da Việt ở tờ biểu cảm lệch không quá 2 đơn vị mỗi kênh so với hình đã chốt.
- Niamh bình thường: mày ngang, mắt nhìn thẳng, miệng khép ngang. Niamh lo: đầu mày nhướn và chụm, mắt mở to nhìn xuống, miệng hé lộ răng.

## Lỗi còn lại

- Niamh góc 3/4 đồ trạm còn mày hơi buồn vì theo đúng hình đã chốt, khác mặt bình thường ở tờ biểu cảm.
- Hai tờ turnaround để hai người cao bằng nhau cho dễ soi, đã ghi "Việt 1,0 u" và "Niamh 0,80 u" lên tờ. Tỉ lệ thật xem tờ đồ trạm: Niamh cao 0,8 lần Việt.
- Góc nhìn 3/4 thân xoay ít, gần với góc trước. Đủ để đọc đồ, chưa đủ để dựng hình khối.
- Góc sau đồ ngoài của Việt có mẩu nắp ba lô thừa, đã xóa bằng code.
- Dáng bước của Niamh để đợt sau.

## Khớp với Lead 2026-12-24

Lead đã nhận bốn hình này. GDD đổi theo: Việt mang ▽, Niamh cao 0,80 u, đồ trạm được mặc trắng.

## Đã chọn

Mặt bình thường của Niamh là bản mày ngang ở tờ biểu cảm (người dùng duyệt 2026-12-24).

## Chạy lại

`khung_viet.py`, `khung_niamh.py` dựng khung dáng. `ghep_xoay.py viet|niamh`, `ghep_do_tram.py`, `ghep_bieu_cam.py` ghép tờ. Khung cắt ở `hang_xoay.py`, prompt ở `prompt/`, ảnh sinh ở `gen/`.

# ART-48: bốn mặt còn thiếu, dáng bay và dáng cầm đồ

Ngày 2026-12-24. Ảnh AI, concept.

| Tờ (1920x1080) | Lượt sinh | Trạng thái |
|---|---|---|
| `bieu-cam-hai-nguoi-2.png` | 2/4 (mỗi người 1) | GDM duyệt 2026-12-24 |
| `dang-bay-hai-nguoi.png` | 2/4 (mỗi người 1) | GDM duyệt 2026-12-24 |
| `dang-cam-do-hai-nguoi.png` | 2/4 (mỗi người 1) | GDM duyệt 2026-12-24 |

- Biểu cảm dùng lại khung, khung cắt và cách kéo màu của tờ đầu, nên ghép thẳng thành bộ tám. Khung này không có mũ, nên "sợ và ngạt" đọc bằng mắt, miệng và gân cổ. Sương trong mũ xem ở dáng ngất.
- Dáng bay: PNG nền trong từng dáng ở `dang/`, thứ tự 1 lơ lửng, 2 quay lưng, 3 bay tới, 4 trúng đòn, 5 ngất. Lửa là lớp rời `dang/lua.png`. Vòi thêm ở ART-50. `ghep_bay.py khong-lua` ghép tờ không lửa (đè lên tờ hiện tại).
- Sửa bằng code: nắp ba lô của Việt có mảng AI để trắng, đã tô cam. Ký hiệu của Niamh ở dáng ngất nghiêng theo thân nên nhìn thành □ (slot của Mei), đã vẽ lại thành hình thoi.
- Sửa theo Art Lead, đều bằng code trong `ghep_bay.py`: hông Niamh ở góc quay lưng phẳng như góc Sau đã duyệt, còn một đường may và một dải bóng hẹp ở mép phải, đai navy đủ bề ngang eo. Mày ở dáng lơ lửng về ngang. Mắt về xám đen.
- Da mặt cả hai người AI vẽ sậm hơn hình đã duyệt 20 đến 35 mức, đã kéo về màu đo trên turnaround (lệch còn tối đa 2 mức), dùng cho cả hai tờ.
- Cầm đồ: Việt cầm Plasma Rifle, Mining Drill, Salvage Cutter, Bộ kích nguồn. Niamh cầm Plasma Tether, Stasis Gun, Thermal Cutter. Chia để đủ bảy món, không phải vai trò: ai cũng cầm được mọi món. Khung `khung_cam.py` đặt hình `trang-bi/gp_*.png` đúng cỡ lên dáng lơ lửng rồi cho AI vẽ lại tay.
- Tay phải nắm tay cầm chính ở cả bảy món. Tay trái: Rifle nắm tay cầm trước, ba dụng cụ khai thác giữ quai trên, còn lại để tự do.
- Cỡ thật tính theo dáng lơ lửng: Việt 108 px, Niamh 86 px. Các dáng khác cùng tỉ lệ nên dài ngắn khác nhau.

Còn yếu:

- Tô đen ở cỡ thật: Rifle, Drill, Salvage Cutter và Tether nhận ra được. Stasis Gun và Thermal Cutter chỉ còn một khối trước hông, phân biệt nhờ màu.
- Càng của Salvage Cutter dài hơn hình gốc khoảng một phần mười.
- Mỗi món mới có một hướng (chĩa sang phải). Chưa có dáng quay lưng cầm đồ.
- Nhìn từ trên xuống nên đầu to hơn, chân ngắn hơn hình đứng. Đây là phối cảnh, không phải đổi tỉ lệ. Khi dựng sprite phải đo lại.
- Dáng trúng đòn che gần hết ký hiệu ▽ và ◇, nhận người bằng màu và vóc.

Chạy lại: `bash gen48.sh <tên lượt>` sinh ảnh, `python -X utf8 ghep_bieu_cam.py 2` `python -X utf8 ghep_bay.py`, `python -X utf8 ghep_cam.py` ghép tờ. `ghep_bay.py` phải chạy trước `khung_cam.py` vì khung lấy dáng lơ lửng trong `dang/`.

# ART-49: thao tác co-op

Ngày 2026-12-24. Ảnh AI, concept, chưa duyệt. Tờ `thao-tac-co-op.png` 1920x1080, 2/4 lượt sinh (mỗi người 1).

- AI vẽ ba dáng mỗi người, PNG nền trong ở `dang/{viet,niamh}-op-{keo,chia,ngat}.png`: kéo dây (tay sau nắm chặt), đưa tay giúp, Ngạt. Phần còn lại vẽ bằng code trong `ve_co_op.py`.
- Buồng: lấy nguyên từ `../cinder-trong/vat_buong.py`, đèn xanh ngọc, có Linh bên trong. Bỏ bóng đổ sàn vì buồng đang trôi.
- Dây kéo: bện xám, căng thẳng, móc thép, không phát sáng. Đúng 3 u trên mặt bay nhìn xiên 45 độ, nên trên màn hình dây xiên trông ngắn hơn 324 px. Hai người thì mỗi người một móc riêng ở đầu buồng.
- Ngạt khác Ngất: co người, mở mắt, hai tay ôm cổ mũ, gối co. Ngất thì buông lỏng, nhắm mắt. AI vẽ sương thành một dải trắng ngang cằm nhìn như râu, đã trải ra cả nửa dưới mặt kính bằng code.
- Ống chia Oxy (đề xuất, GDM nhận hướng): trắng xám có gân, vệt sáng trắng đầu to đuôi mảnh chạy về người nhận, nối hộp ngực người cho vào ba lô người nhận. Dài cố định 1,45 u, dưới mức tối đa 1,5 u. Đứng gần thì chùng. Script dừng nếu ống vượt 1,5 u.
- Vạch 1,5 u đo giữa hai tâm thân. Luồng Tether để so dùng hàm `luong` của `../driftlife/trang-thai/dung.py`.
- Sửa màu như ART-48: nắp ba lô của Việt, da mặt, mắt Niamh.

Còn yếu:

- Hai người kéo có một hướng bay (sang phải, chếch lên). Kéo hướng khác thì cần dáng khác và buồng quay hướng khác.
- Cỡ từng dáng canh theo mũ so với dáng bay đã duyệt, sai số vài phần trăm.
- Ngạt chưa có hình đang bơi, tờ này là một khung tĩnh.

Chạy lại: `bash gen48.sh op-viet-a op-niamh-a`, rồi `python -X utf8 ghep_op.py`.

# ART-50: vòi đẩy bậc 0

Ngày 2026-12-24. Lead chọn vòi nhỏ dưới đáy ba lô ngay từ cấp 0. Ghép bằng `voi.py` từ mảnh `../trang-bi-mac/manh/voi-b0.png`, `phut-b0.png`, không sinh ảnh. Hai turnaround: GDM duyệt 2026-12-24. Tờ dáng bay: GDM duyệt 2026-12-24.

- Cỡ vòi theo tờ `../trang-bi-mac/viet-bac-0-1.png`. Dáng xiên thì vòi ngắn còn 0,85 và không thấy lòng miệng vòi (lấp bằng thép), vì máy quay nhìn từ trên xuống.
- Turnaround: 3/4, nghiêng, sau có vòi. Góc trước vòi khuất sau hông.
- Dáng bay: chín dáng thấy vòi. Dáng Ngất của Việt vòi khuất sau cánh tay. Lửa chỉ ở dáng bay tới, là lớp rời `dang/lua.png` (`phut-b0` kéo theo cỡ `LUA`), PNG trong `dang/` có vòi, không lửa.
- Một màu vòi cho cả hai người và mọi tờ (GDM). Màu nằm ở mảnh chung `voi-b0.png`, đổi bằng `VOI_DAM` trong `../trang-bi-mac/tach_manh.py`, không tô riêng từng dáng.
- Lửa khi đang đẩy (bay tới, kéo buồng, SF1, ảnh thử gameplay) rộng bằng vòi, dài 3,9 lần bề rộng vòi, đặt ở `LUA` trong `voi.py`. Dài 126 px trên cỡ tờ trang bị, ngắn hơn lửa bậc 1 (128 px) và chỉ rộng 32 px so với 112 px.
- `ref/turnaround-*-chua-voi.png` là bản trước khi gắn vòi. `../trang-bi-mac/than.py` lấy thân từ đây, nếu không thì bậc 1 lộ cả vòi nhỏ. Chạy lại: `python -X utf8 voi.py` (turnaround), `python -X utf8 ghep_bay.py` (dáng bay).
- Tờ cầm đồ: bảy dáng có vòi, không lửa. Vòi thấy rõ ở Mining Drill, Salvage Cutter, bộ kích nguồn và Thermal Cutter. Ở Plasma Rifle chỉ còn một mẩu nhỏ, ở Plasma Tether và Stasis Gun gần như khuất hết sau tay và món đồ.
- Tờ co-op: lửa chỉ ở hai cảnh kéo buồng. PNG `dang/*-op-*.png` có vòi, không lửa. Dáng chia Oxy vòi gần như khuất sau tay.
- `voi.py` còn giữ chỗ đặt vòi cho `../vanh-dai/dung.py` (tranh SF1).
- Thêm vòi vào dáng mới: thêm một dòng trong bảng `CHO` rồi gọi `gan()`.

# ART-64 phần B: thay đồ ngoài không gian mới

Ngày 2026-12-24. Ảnh AI, concept, chưa duyệt. Mẫu chỉ lấy ở `chinh/`. Hình đồ cũ không dùng làm mẫu.

| Tờ | Lượt sinh | Nguồn |
|---|---|---|
| `../map-ngoai/gen/nguoi-xien-v2.png` | 2/4 | `nguoi-xien-v2a-1.png`, ba lô Niamh lấy ở `v2b` (lượt đầu vẽ thành ống tròn như của Việt). Ghép: `../map-ngoai/nguoi_xien.py` |
| `dang-cam-do-hai-nguoi.png` | 3/4 | `gen/cam-viet-v2a-1.png`, `gen/cam-niamh-v2b-1.png`. Lượt `cam-niamh-v2a` bỏ vì dụng cụ nhỏ hơn khung 10 đến 18 phần trăm |
| `thao-tac-co-op.png` | 3/4 | `gen/op-viet-v2a-1.png`, `gen/op-niamh-v2a-1.png`, mặt dáng kéo lấy ở `gen/lao-ngoai-v2-1.png` để nhìn theo hướng bay |
| `../vanh-dai/sf1-vanh-dai-ngoai.png` | 0 | `dang/*-lao-ngoai-v2.png`, khí đẩy và ghép bằng hàm `bay` của `../../17-demo-web/nguoi_eva.py` |

- Màu nhấn kéo về đúng tờ bốn góc mới bằng `keo_nhan`: cam `#FD8628`, mận `#CF5A95`. Việt 1,0 u, Niamh 0,94 u (102 px trong game). Tờ kiểm: `../map-ngoai/to-kiem-nguoi-xien-v2.png`.
- Vòi đã có sẵn trong hình mới nên không gắn `voi.py` nữa. Khí đẩy lấy từ dáng bay chính thức của Việt.
- Cỡ dụng cụ của Niamh so với tờ đã duyệt trước: Tether to hơn 8 phần trăm, Stasis Gun 11, Thermal Cutter 4.
- Hai hình rời dáng lao tới, nền trong, chưa có dây và khí đẩy: `dang/viet-lao-ngoai-v2.png` (733 px là 1 u), `dang/niamh-lao-ngoai-v2.png` (787 px là 1 u). Do `ghep_op.py` xuất ra. Thêm khí đẩy bằng `them_khi` trong file đó.
- Tờ co-op bỏ hình "Ngất, để so" vì chưa có dáng ngất mặc đồ mới.

Còn đồ cũ, chưa thuộc phần B: `dang-bay-hai-nguoi.png` (năm dáng, có Trúng đòn và Ngất), `../vanh-dai/ghep-thu-gameplay.png`. Người trong buồng ở tờ co-op là Linh bản cũ, lấy từ `../cinder-trong/vat_buong.py`.

Chạy lại: `bash gen48.sh <tên có -v2>`, `python -X utf8 khung_cam.py`, `ghep_cam.py`, `ghep_op.py`.
