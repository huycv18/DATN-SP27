# Đợt 1, phần B: dáng Ingrid và Linh, bước 1 (2026-12-24)

**Ảnh AI (GPT), concept, chưa duyệt. Phải khai báo nếu dùng trong game.** Hình đã duyệt ở thư mục cha giữ nguyên.

| Tờ (1920x1080) | Ảnh nguồn | Lượt sinh |
|---|---|---|
| `dang-ingrid.png` | `gen/dang-ingrid-a-1.png` | 1/4 |
| `dang-linh.png` | `gen/dang-linh-a-1.png` | 1/4 |
| `turnaround-ingrid.png` | `gen/xoay-ingrid-b.png` | 1/4 |
| `turnaround-linh.png` | `../gen/linh-xoay-b-1.png` (bản đã duyệt) | 0 |

## Dáng

- Ingrid: chân dạng rộng, trọng tâm thấp, cờ lê lớn vác vai, ngón cái móc đai, mặt không đổi.
- Linh: đầu nghiêng, một bàn tay ngửa chen vào câu chuyện, tay kia kẹp máy bảng, bước nhẹ, cười lịch sự.

## Ba lỗi đã sửa

| Lỗi | Cách sửa |
|---|---|
| Ingrid khó nhận ra đai công cụ nhìn thẳng | Lượt sửa: hai tay mở khỏi hông, túi to hơn, đầu cờ lê và búa chìa ra |
| Ingrid: kính che gần hết trán | Cùng lượt: kính đẩy lên trên chân tóc, lộ trọn trán và mày |
| Linh góc 3/4 mất nửa số "05-A" | Bằng code: vẽ lại miếng vải trọn vẹn, chữ nhỏ hơn một chút (`ghep_chinh.py`) |

Lượt sửa làm mặt Ingrid trẻ ra, đã đặt lại mặt đã duyệt ở ba góc (`ghep_mat_ingrid.py`).

Lượt sửa cũng đảo bên cờ lê và búa ở góc Sau (điều hành soi ra). Đã lật gương hai túi bằng code, cùng file. Đúng ở cả bốn góc: cờ lê hông phải, búa hông trái.

Máy bảng Linh đã soi: tay phải ở cả bốn góc và ở tờ dáng, dây tai nghe từ chụp bên trái, không bị đảo.

## Chạy lại

`ghep_mat_ingrid.py`, `ghep_chinh.py ingrid|linh`, `ghep_dang.py ingrid|linh`. Prompt ở `gen/p-*.txt`, lệnh sinh ở `run.sh`.

## Lỗi còn lại

- Dáng Linh: hai chân bắt chéo, hơi giống dáng người mẫu. Mặt thon hơn bản duyệt một chút.
- Dáng Linh ở cỡ 108 px: bàn tay ngửa và đầu nghiêng vẫn thấy, mặt không đọc được.
- Dáng Ingrid: cuộn đồ sau lưng ló bên hông trái người xem, ở bản đứng thẳng không thấy từ phía trước.
- Turnaround Ingrid góc Sau: hai túi lật gương nên bóng trên dụng cụ nhỏ đổ ngược hướng đèn, chỉ thấy khi phóng to.
- Turnaround Ingrid: hai tay dang nhẹ hơn bản duyệt (chủ ý, để đai lộ). Cần dev biết nếu đã dựng rig theo bản cũ.
- Số buồng Linh góc 3/4 sát mép áo, chữ chỉ cao khoảng 6 px.

## Chỗ GDD chưa chốt

Tóc, tuổi của Ingrid và tuổi Linh do art tự chọn từ trước (xem `../ghi-chu.md`). Không đổi gì về chiều cao, màu, tính cách.

## Bản 2 (bản 1 bị trả 2026-12-24)

Lý do trả: sai quy tắc tạo hình so với Việt và Niamh, Linh đọc ra y tá, bác sĩ. Hai tờ bốn góc hoãn tới khi chốt dáng.

| Tờ | Ảnh nguồn | Lượt sinh |
|---|---|---|
| `dang-ingrid-v2.png` | `gen/v2-ingrid-b.png` | 1/4 |
| `dang-linh-v2.png` (hướng 1, 2, 3) | `gen/v2-linh-b.png` | 1/4 cho cả ba |

Khung dáng: `khung_v2.py` ra `khung/`. Sinh từ khung, sau đó chỉnh bằng code:
- `ghep_mat_v2.py`: đặt mặt Ingrid đã duyệt (bản sinh cười), thu đầu còn 0,85.
- `ghep_dau_linh.py`: thu đầu Linh còn 0,86, nghiêng 7 độ, vẽ lại đoạn cổ, nối dây tai nghe.
- `ghep_v2.py`: ghép hai tờ, bảng đo.

Linh đã bỏ áo khoác dài và máy bảng. Nghề đọc qua tai nghe có cần micro, máy dịch có loa (hướng 1 thêm màn sóng âm), thẻ màu ngôn ngữ ở hướng 3. Đây là hướng của artist, GDD còn ghi áo khoác dài và máy bảng, chọn xong phải trình Huy sửa.

### Lỗi còn lại của bản 2

- Bảng đo: đầu Việt đo được 1/18, đề bài ghi 1/13 (Việt ngửa mặt nên đo đỉnh tóc tới cằm bị ngắn). Số đo tay, sai số vài px.
- Ingrid: eo 16% chiều cao, chân rất mảnh so với thân trên, cần người dùng xem có quá không.
- Linh: cổ dài và dài hơn cổ Niamh, đoạn cổ vẽ lại phẳng, thiếu bóng khi phóng to. Dây tai nghe hướng 2 có chỗ nối hơi gãy. Đầu nghiêng nhẹ.
- Linh: ba hướng chưa giao mảng sáng tối kỹ như Việt, Niamh (ít nếp, ít bóng hơn).
- Linh cao 1,05 u, chân mảnh, ở cỡ 108 px chân và cổ mảnh tới mức dễ mất.

## Bản 3 (2026-12-24)

Người dùng: Ingrid "to béo lùn (bụng hơi phệ ra xíu) và chân thon xuống như tạo hình". Linh chọn hướng 3, rồi đổi chiều cao: "chỉ cao hơn niamh 1 chút".

| Tờ | Ảnh nguồn | Lượt sinh |
|---|---|---|
| `dang-ingrid-v3.png` | `gen/v3-ingrid-d.png` | 2/3 |
| `dang-linh-v3.png` | `khung/linh-v3b.png` | 1/3 |

Khác GDD theo ý người dùng: **Linh cao 0,85 u** (GDD và đề bài cũ 1,05 u), tính tới đỉnh tai nghe. Trang phục sứ giả cũng khác GDD (áo khoác dài, máy bảng). Phải trình Huy sửa GDD.

Ingrid: `khung_v3.py` dựng khung, sinh ra `gen/v3-ingrid-a-1.png` (bụng như quả bóng). `bop_bung_v3.py` bóp lại, sinh lượt 2 vẽ lại tạp dề (`gen/v3-ingrid-c-1.png`, bụng gần phẳng), `phinh_bung_v3.py` phình nhẹ lại thành bản chọn.

Linh: `khung_linh_v3.py` hạ đầu cho cổ ngắn, sinh lượt 1 (`gen/v3-linh-a-1.png`, cao kiểu cũ). `khung_linh_v3b.py` rút cổ, thân dưới, chân và phóng đầu 6%. Ảnh sau khi rút đã sạch nên dùng luôn làm bản cuối, không sinh lại.

Ghép tờ: `ghep_v3.py ingrid|linh`.

### Lỗi còn lại của bản 3

- Ingrid: đai gần thẳng, nằm dưới bụng, chưa võng rõ. Cuộn đồ và túi nhô ra làm hông rộng gần bằng bụng.
- Linh: ba thẻ cũ giảm còn hai thẻ (lục xám, cát). Màng loa máy dịch hơi méo bầu dục do rút bằng code.
- Linh: ở 108 px một u, Linh cao khoảng 92 px, màn sóng âm trên máy dịch gần như mất, chỉ còn đọc được hộp và loa.
- Linh: hông bị vạt gi-lê che nên bảng đo ghi "che". Eo 9,1% to hơn Niamh (6,5%).

## Bản 4, Ingrid (2026-12-24)

Người dùng: "trông ingrid người vẫn cao quá, cho lùn thôi và độ tuổi u50", rồi "ingrid dáng lùn nhất team lùn rõ luôn và t cần sửa dáng có phần tự tin bá đạo hơn với cây cờ lê to".

`dang-ingrid-v4.png`: hai dáng để người dùng chọn. A vác cờ lê trên vai, B cờ lê cắm đất, khoác tay. Ảnh nguồn `gen/v4-ingrid-ab-1.png`, khung `khung_v4.py`, ghép `ghep_v4.py`. Sinh 1/3 lượt cho yêu cầu này. Trước đó 1 lượt bản 0,80 u (`nen_v4.py`, `gen/v4-ingrid-a-1.png`), chỉ dùng làm ref mặt và đồ.

Khác GDD theo ý người dùng: **Ingrid cao 0,70 u** tới đỉnh búi (GDD 0,95 u), cờ lê to quá khổ, gần 50 tuổi. Phải trình Huy.

### Lỗi còn lại

- Đầu giữ cỡ bản 3 nên tỉ lệ đầu thành 1/9, không còn 1/12 như đề bài cũ.
- Nét tuổi ít, ở cỡ thật không thấy, chỉ đọc được khi phóng to. Tóc bạc rõ ở lọn hai bên, ít ở búi.
- Dáng B người gần như đứng thẳng, ngả vào cán rất ít. A và B cùng một thân, khác tay và cờ lê.
- Cờ lê to làm bề ngang cả cụm lớn, B cần chỗ rộng gần gấp đôi thân, ảnh hưởng ô va chạm và bố cục trong game.

**Người dùng duyệt dáng A ngày 2026-12-24** ("ingrid A ok đó"). Dáng B không dùng.

## Linh bản 4 (2026-12-24)

Người dùng: "chỉnh tiếp cho linh đầu nhỏ theo đúng tỉ lệ cách điệu".

`dang-linh-v4.png`: bản 3, mức 1 (đầu 1/11), mức 2 (đầu 1/12,5). Không sinh ảnh. `thu_dau_linh_v4.py` warp `khung/linh-v3b.png` thành `khung/linh-v4-m1.png`, `-m2.png`: thu cả khối đầu (0,83 và 0,73), giãn phần dưới cổ áo 3 đến 5% để vẫn 0,85 u, tô lại nét viền đầu. Ghép bằng `ghep_linh_v4.py`.

- Khối đầu tính cả tai nghe: mức 1 0,112 u, vẫn rộng nhất nhóm (Niamh 0,091, Ingrid 0,101, Việt 0,083). Mức 2 0,099 u.
- Lỗi còn lại: phóng to thì viền tai nghe mức 2 hơi răng cưa. Ở cỡ thật mặt mức 2 chỉ còn vài px.

## Ingrid dáng A: bốn góc và biểu cảm (2026-12-24)

`turnaround-ingrid-v4.png` và `bieu-cam-ingrid-v4.png`. Tờ bốn góc bản cũ `turnaround-ingrid.png` bỏ.

Sinh ảnh: bốn góc 4/4 lượt (`v4-xoay-a`, `v4-xoay-b`, `v4-batu-a` thân góc 3/4, `v4-batu-dau` đầu góc 3/4), biểu cảm 1/3 lượt (`v4-bieu-cam-a`). Khung: `khung_xoay_v4.py`, `khung_ba_tu_v4.py`, `khung_bieu_cam_v4.py`.

Sửa bằng code:
- Góc trước: đầu lấy từ dáng A đã duyệt, xoay thẳng và thu nhỏ (`sua_dau_xoay_v4.py`). Nghiêng, sau: nhuộm tóc xám về vàng rơm.
- Góc 3/4: xoay khoảng 45 độ, vẽ riêng rồi ghép đầu (`sua_ba_tu.py`).
- Cờ lê khổng lồ: cắt từ hình B (`tach_co_le.py`), đổi về thép xám như tờ duyệt, xóa chỉ may và mũi tên, vẽ lại vết xước (`sua_co_le.py`).
- Số 03-A đặt bằng code.

Lỗi còn lại: mặt góc 3/4 trông trẻ hơn mặt góc trước một chút và ít tóc bạc hơn. Thân cờ lê phẳng hơn đầu cờ lê (vết xước vẽ bằng code).

Người dùng duyệt **mức 2** ngày 2026-12-24 ("ừa linh ở mức 2"). Mức 1 không dùng.

## Ingrid bản 5: thêm đồ nghề (2026-12-24)

Người dùng: "thêm nhiều đồ nghề, túi đồ nghề cho ingrid: 2 cái túi hộp ở vai với 1 cái túi nhỏ ở phía bên phải sát cạnh túi đang đựng búa".

`dang-ingrid-v5.png`, `turnaround-ingrid-v5.png`, `bieu-cam-ingrid-v5.png`. Bản v4 giữ nguyên.

Sinh ảnh: 3/3 lượt (`v5-tui-xoay`, `v5-tui-a`, `v5-bieu-cam`), đều là sửa hình đang có. Tờ dáng và bốn góc: chỉ phần túi và đai được cắt ra ghép lên hình gốc bằng `ghep_tui.py`. Tờ biểu cảm: dùng nguyên bản sinh sửa (`ghep_bieu_cam_v5.py`), mặt nhìn như cũ nhưng không trùng từng điểm ảnh.

Góc 3/4 sửa bằng code (`sua_batu_v5.py`): thêm tóc bạc, nếp nhăn, khử loang cam trên vải.

- Góc sau: túi nhỏ nằm phía trong túi búa (nhìn từ sau, túi lùi về sau hông thì dịch vào giữa). Vẫn bên trái cô.
- Tờ biểu cảm: khung mặt không tới bắp tay, mép túi được đặt ở hai góc vai, cao hơn chỗ đeo thật.

## Linh bản 4 mức 2: bốn góc và biểu cảm (2026-12-24)

`turnaround-linh-v4.png` và `bieu-cam-linh-v4.png`.

Sinh ảnh: bốn góc 2/4 lượt (`v4-linh-xoay-a` trước, nghiêng, sau; `v4-linh-batu-a` góc 3/4 vẽ riêng), biểu cảm 1/3 lượt (`v4-linh-bieu-cam-a`, sửa từ `bieu-cam-linh.png` đã duyệt: giữ mặt, thay trang phục và tai nghe). Khung: `khung_linh_xoay_v4.py`, `khung_linh_ba_tu_v4.py`. Ghép: `ghep_xoay_linh_v4.py`, `ghep_bieu_cam_linh_v4.py`. Số 05-A đặt bằng code.

Lỗi còn lại:
- Góc trước, 3/4, nghiêng: đuôi khăn trùm hết tay trái, nhìn như một tay áo tím có hai thẻ.
- Da và tóc ở tờ biểu cảm ấm và đậm hơn tờ bốn góc.
- Góc 3/4: mặt gần như nghiêng ở cỡ nhỏ.

## Ingrid bản 6: hai túi vai đóng nắp như nhau (2026-12-24)

`dang-ingrid-v6.png`, `turnaround-ingrid-v6.png`, `bieu-cam-ingrid-v6.png`. Bản 5 giữ nguyên. Người dùng chốt ("ingrid chỉ sửa thêm 1 cái nữa là chốt. sửa phần túi hợp ở vai đều đóng vào như nhau").

Không sinh ảnh. `ghep_tui_v6.py` cắt túi đóng đang có, lật hoặc dán sang vai kia, bỏ túi hở cùng tua vít và bút thử điện, xóa nét vụn mép tay áo (ra `gen/v6-*.png`). Ghép tờ: `ghep_xoay_v6.py`, `ghep_dang_v6.py`, `ghep_bieu_cam_v6.py`. Túi kìm trên đai không đổi.

Đã dọn vết ghép quanh túi vai và mép tay áo bằng code. Ba tờ đổi nhãn "duyệt 2026-12-24" (chốt theo lời người dùng).

## Linh bản 5: tay áo, chân, họa tiết khăn, màu (2026-12-24)

`turnaround-linh-v4.png` và `bieu-cam-linh-v4.png` lưu đè (chưa duyệt), thêm `dang-linh-v5.png` (đặt cạnh bản 4 đã duyệt, không ghi đè v4).

- Tay áo: thêm một lượt sinh `v4-linh-tay-a` (khung `khung_linh_tay_v4.py`), bốn góc dùng 3/4 lượt. Đuôi khăn rủ trước ngực, tay áo trắng nằm ngoài.
- Chân: `thon_chan.py` vuốt thuôn, cổ chân về 2,3% chiều cao, giày nhỏ lại (chỉ tờ bốn góc).
- Họa tiết: `hoa_tiet.py` bỏ hai thẻ, dệt hai dải sóng âm vàng và xanh ngọc ở đuôi khăn, một đường sóng mảnh ở mép khăn vai. Số 05-A giữ nguyên, vẽ lại miếng bằng code.
- Màu da, tóc tờ biểu cảm: `mau_linh.py`. Tờ dáng mới: `ghep_linh_v5.py`.

Lỗi còn lại: ở cỡ 108 px một u hai dải còn thấy là hai vệt màu, không đọc được sóng và vạch. Đường sóng ở mép khăn vẽ bằng code, chưa uốn đều theo mọi nếp.

## Người dùng chốt (2026-12-24)

"ingrid chốt a mới còn linh chốt 5": Ingrid dáng A mới (thêm đồ nghề, tờ v6) và Linh bản 5 (`dang-linh-v5.png`, kèm `turnaround-linh-v4.png`, `bieu-cam-linh-v4.png` đã mang họa tiết bản 5). Cả sáu tờ gắn nhãn duyệt.

**2026-12-24:** các tờ dáng Việt, Niamh, Ingrid v6, Linh v5 giờ ghép chung bằng `nhan-vat/chinh/ghep_nhom.py`, bỏ cột bản cũ (người dùng: "mấy cái này không dùng nữa thì bỏ đi"). Code ghép riêng từng tờ đã xóa, tra ở lịch sử git.

## Linh đồ trạm (2026-12-24, chưa duyệt)

- Sửa theo lời Lead (RS-2): áo dài xám nhạt chần chỉ của trạm, viền tím, máy bảng cầm tay thay máy dịch. Giữ khăn, tai nghe, tóc, dáng đứng.
- `gen/linh-v6-1.png` (1 lượt, prompt `gen/p-linh-v6.txt`), tờ so `so-linh-do-tram.png` (`ghep_linh_do_tram.py`).
- Chưa làm bốn góc và biểu cảm. Tô đen: máy bảng lấp một phần khe giữa tay và eo.

## Linh đồ trạm, bốn góc và biểu cảm (2026-12-24, chưa duyệt)

- Người dùng đã chốt dáng đồ trạm `gen/linh-v6-1.png` (phiên quản lý chuyển lời).
- `turnaround-linh-v6.png` (`ghep_xoay_linh_v6.py`, 1 lượt `gen/linh-v6-xoay-1.png`).
- `bieu-cam-linh-v6.png` (`ghep_bieu_cam_linh_v6.py`, 2 lượt `gen/linh-v6-bc-a-1.png`, `-b-1.png`): nửa người, hình gốc cao trên 800 px, lượt 2 thu còn 0,84 cho khớp cỡ đầu.
