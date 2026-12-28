# Dáng chính Việt và Niamh (2026-12-24)

**Ảnh AI (GPT), concept, chưa duyệt.** Phải khai báo nếu dùng trong game.

## Bản đang trình (mới nhất, thay bốn dáng phác)

| Tờ | Dáng | Hình đang dùng |
|---|---|---|
| `dang-niamh.png` | Cúi nhẹ khoảng 25 độ, tay ngoài vén tóc, tay trong chống đùi, mặt nhìn thẳng, tóc thẳng dài qua gối | `gen/niamh-cui-v5.png`: từ `v4-1` (khung `khung/niamh-cui-thang.png`), `sua_niamh_v5.py` rút chân xa 36 px và cắt đuôi tóc đều, không sinh thêm |
| `dang-viet.png` | Vác thùng vai trái, chân phải gác thùng, tay phải chỉ ngón cái vào mình | `gen/viet-vac-v4-ghep.png`: gốc `viet-vac-v3-1` (khung `khung_vac2.py`), ghép thêm bàn tay (`viet-tay-1`) và túi đùi (`viet-tui-1`) |

Người dùng đã chốt tư thế. Hình sửa chưa duyệt. Dáng mẫu của Niamh là ảnh người khác, chỉ xem, không chép, không đưa vào lượt sinh.

- Lượt `viet-vac-v2-1` (vẽ khung xương đè lên ảnh cũ) không ăn, bỏ.
- Đầu Niamh khoảng 1/9, lớn hơn mức 1/10 của bản trước. Không thu bằng code vì làm méo cổ.
- Việt đầu khoảng 1/13,5, không thu bằng code.
- Chưa tách ảnh nền riêng thùng trên vai.
- Duyệt thì tóc mới của Niamh phải sửa theo ở tờ bốn góc, biểu cảm, bay. Các tờ đó còn buộc đuôi ngựa.
- `dang-niamh-bo-truoc.png` là tờ của bộ dáng đã thôi dùng.

## Đợt sửa sau 13:20 (bản đang trình, thay bảng và các dòng trên)

| Tờ | Hình đang dùng | Sửa gì |
|---|---|---|
| `dang-viet.png` | `gen/viet-vac-v5.png`: thân trên và hai thùng từ `v4-ghep`, từ hông xuống từ `viet-chan-1` | Khung chân đo bằng số: trụ đùi 270, ống 270 px. Gác đùi 266, ống 229 (rút ngắn phối cảnh). Túi ở đùi gác, xa bẹn hơn |
| `dang-niamh.png` | `gen/niamh-v6b-1.png`: khung `khung_v6.py`, 2 lượt (cả người, rồi riêng tóc) | Eo nhỏ, hông đùi lớn, thuôn xuống cổ chân, giày nhỏ, tóc thả cắt ngang |

- Đầu Niamh khoảng 1/8,5, chưa tới 1/10. Không thu bằng code.
- Khối tóc khá phẳng và cứng ở đoạn dưới.

## Sửa tiếp sau đợt 13:20 (bản đang trình)

- Việt: `gen/viet-vac-v6.png`, bỏ túi và găng trên đùi (`viet-botui-1`, chỉ vùng đùi). Khác hình đã chốt: dáng cũ vẫn còn túi.
- Niamh: `gen/niamh-v7-1.png`, một lượt từ `v6b-1`: khối giáp ngực và hông đầy hơn, đầu nhỏ hơn chút. Tóc dưới vai vẫn còn phẳng.

## Bốn dáng phác (đã thôi dùng)

| Tờ | Nội dung | Nghiêng về |
|---|---|---|
| `phac-dang-viet.png` | Bốn dáng phác tự tin, thoải mái | Dáng 1: ngả người, tay đút túi, cằm hếch. Đường thân nghiêng rõ nhất, đọc ra thoải mái chứ không gồng |
| `phac-dang-niamh.png` | Bốn dáng phác duyên dáng, kín đáo | Dáng 1: vén tóc, giữ khuỷu, chân bắt chéo. Cử chỉ nhỏ và khép, đường cong chữ S đọc được khi tô đen |

Đây là phác để chọn dáng, chưa phải bản hoàn chỉnh.

## Lỗi còn lại

- Vai Việt ở cả bốn dáng còn hẹp hơn hình chốt khi đo mép ngoài trên tờ: dáng 1 khoảng -18%, dáng 2 -8%, dáng 3 -15%, dáng 4 -9%. Một phần do hình chốt chống hông nên khuỷu nới bề ngang. Đã dùng hết 2 lượt. Sửa khi vẽ bản hoàn chỉnh.
- Niamh dáng 2 quay lưng ba phần tư nên hông là khối nổi nhất, dễ đọc thành gợi cảm, trái ý "kín đáo".
- Niamh dáng 3 và dáng 1 tô đen khá giống dáng đứng, ít khác nhau.
- Việt dáng 4 tay gác cằm thay vì gác hẳn khuỷu lên gối như đề.
- Cỡ đầu trên tờ phác mới soi bằng mắt, chưa đo.

## Nguồn và số lượt

| Ảnh | Ref theo thứ tự | Lượt |
|---|---|---|
| `gen/phac-viet-v1-1.png` | `khung/phac-viet.png`, `viet-trong-d5-mau.png`, `../ref/dau-viet-tram.png` | 1 |
| `gen/phac-viet-v2-1.png` (bản trên tờ) | `phac-viet-v1-1.png`, `viet-trong-d5-mau.png`, chỉ mở rộng vai | 1 |
| `gen/phac-niamh-v1-1.png` | `khung/phac-niamh.png`, `niamh-trong-d6-mau.png`, `../ref/dau-niamh-tram.png` | 1 |

Prompt ở `prompt/`. Khung dựng bằng `khung_phac.py`, tờ ghép bằng `ghep_phac.py`.

## Bộ dáng trước, đã thôi dùng

Người dùng: "các dáng dựa theo tính cách chưa hợp lý lắm, thử thêm pose khác xem". `khung-dang.png`, `dang-niamh-bo-truoc.png`, `gen/viet-a*`, `viet-b*`, `niamh-a*`, `niamh-b*` và hai script `khung_dang_chinh.py`, `ghep_dang_chinh.py` giữ để tra (`khung_phac.py` còn dùng hàm trong `khung_dang_chinh.py`). Bộ đó sinh 5 lượt: Việt 3, Niamh 2. Không có `dang-viet.png` vì dừng trước khi ghép.

**2026-12-24:** các tờ dáng Việt, Niamh, Ingrid v6, Linh v5 giờ ghép chung bằng `nhan-vat/chinh/ghep_nhom.py`, bỏ cột bản cũ (người dùng: "mấy cái này không dùng nữa thì bỏ đi"). Code ghép riêng từng tờ đã xóa, tra ở lịch sử git.

## Bốn góc và biểu cảm theo dáng chốt 2026-12-24 (chưa duyệt)

Code: `ghep_bon_to_nv.py`. Ra `turnaround-viet-v2.png`, `turnaround-niamh-v2.png`, `bieu-cam-viet-v2.png`, `bieu-cam-niamh-v2.png`.

- Bốn góc: `gen/viet-xoay2-1.png`, `gen/niamh-xoay2b-1.png` (thêm một lượt sửa tóc mềm).
- Biểu cảm Việt dùng lại hình cũ, không sinh. Niamh sinh lại hai bộ để đổi tóc thả, ô Bình thường mày nhíu, mắt nhìn xuống.
- Chưa đo số đùi và ống chân trên tờ bốn góc, chỉ soi bằng mắt.
- Tờ cũ ở `nhan-vat/` giữ nguyên.

## Tóc đã chốt (v10) áp sang bốn góc và biểu cảm, 2026-12-24 (hai tờ chưa duyệt)

- Người dùng chốt tóc `gen/niamh-v10-1.png` (qua phiên điều hành). Khung đường cong: `khung_toc_nguoc.py`. Tờ so: `ghep_so_toc.py`.
- Bốn góc lấy từ `gen/niamh-xoay3-1.png`, biểu cảm từ `gen/niamh-mat4a-1.png` và `niamh-mat4b-1.png`, mỗi ảnh 1 lượt sinh. Chỉnh chất tóc bằng code đã thử, ra mảng lốm đốm nên bỏ.

## ART-54 chặng 1: đồ ngoài trạm bản mới, 2026-12-24 (chưa duyệt)
- Hình: `gen/viet-ngoai-v1.png`, `gen/niamh-ngoai-v1.png`, mỗi người 1 lượt sinh. Tờ so: `do-ngoai-hai-nguoi.png` (script `ghep_ngoai.py`).
- Prompt: `prompt/p-ngoai-viet.txt`, `prompt/p-ngoai-niamh.txt`. Ref: hình người đã chốt và tờ bốn góc cũ.
- Tỉ lệ 1,00 / 0,94 u là ước theo trục thân vì dáng bay.
- Còn chưa đạt hẳn: Việt nghiêng người ít và hơi ngẩng mặt. Dây của Niamh buông tự do. Đồ của Niamh ôm người hơn tờ cũ.

## ART-54 sửa v2 và bốn góc, 2026-12-24 (chưa duyệt)
- Hình sửa: `gen/viet-ngoai-v2.png`, `gen/niamh-ngoai-v2.png` (1 lượt mỗi người), tờ `do-ngoai-hai-nguoi-v2.png`.
- Bốn góc: `turnaround-viet-ngoai-v1.png`, `turnaround-niamh-ngoai-v1.png` (2 lượt mỗi người, nguồn `gen/*-ngoai-xoay2-1.png`, script `ghep_bon_ngoai.py`, máy thiếu nhớ thì đặt OPENBLAS_NUM_THREADS=1). Hồng của Niamh kéo lại bằng code về #D6309B.
- Quy ước bốn góc: đèn tròn bên phải người, ăng-ten bên trái, túi đùi hông phải.
- Còn lệch: góc trước của Việt đầu vẫn hơi quay 3/4. Hai hình dáng v2 có đèn và ăng-ten cùng một bên, khác bốn góc.

## ART-54 vòng 3, chỉ Niamh, 2026-12-24 (chưa duyệt)
- Ra: `gen/niamh-ngoai-v3.png`, `turnaround-niamh-ngoai-v2.png`, `so-niamh-trong-ngoai.png` (script `ghep_niamh_v3.py`).
- Bốn góc mặc đồ lên đúng `gen/niamh-xoay3-1.png`. Lệch: eo 0,8%, gối 0,4% chiều cao. Hồng và than lấy mẫu từ đồ trong trạm bằng code.
- Dáng bay: lượt một bị công cụ sinh ảnh từ chối, lượt hai dùng prompt trung tính. Đèn chuyển sang bên phải người bằng code (ló sau vai).
- Còn lệch: dáng bay hông hẹp hơn dáng chính trong trạm (một phần do thế đứng của dáng trong trạm).

## ART-54 vòng 4: Việt theo người trong trạm, Niamh xóa đèn cũ, 2026-12-24 (chưa duyệt)
- Ra: `gen/viet-ngoai-v3.png`, `gen/niamh-ngoai-v4.png`, `turnaround-viet-ngoai-v2.png`, `so-viet-trong-ngoai.png`, `do-ngoai-hai-nguoi-v3.png` (script `ghep_viet_v3.py`).
- Việt: 1 lượt sinh mỗi hình, màu cam, tối, trắng lấy mẫu từ đồ trong trạm bằng code. Niamh chỉ sửa bằng code.
- Lệch ở góc trước: eo (thắt lưng so với nút thắt áo) khoảng 0,7%, gối dưới 1% chiều cao (bản trong trạm không có mốc gối rõ).

## ART-54 vòng 5: dáng chính ngoài trạm của Niamh sửa thẳng từ v10, 2026-12-24 (chưa duyệt)
- Ra: `gen/niamh-ngoai-v5.png` (bản v5c), `so-niamh-dang-chinh.png`, `do-ngoai-hai-nguoi-v4.png` (script `ghep_niamh_v5.py`). 3 lượt sinh.
- Đo bằng mắt trên ảnh nguồn: hông 316/1370 = 0,23 chiều cao (v10: 0,23), mũ 181/1370 = 0,13.
- Còn yếu: dáng lơ lửng ít, gần như đứng kiễng. Bốn góc chưa sửa theo bản này (đầu, mũ, hông).

## ART-54 vòng 6: Niamh về lại dáng bay, giữ người v5, 2026-12-24 (chưa duyệt)
- Ra: `gen/niamh-ngoai-v6.png`, `so-niamh-dang-chinh-v2.png`, `do-ngoai-hai-nguoi-v5.png` (script `sua_niamh_v6.py`, khung tư thế `khung_bay_niamh.py`). 3 lượt sinh.
- Sửa bằng code: thu mũ và đầu 0,87 quanh cổ, lấy màu hồng và than từ v10, đậm nét, thêm móc ở đuôi dây.
- Đo trên ảnh nguồn: hông 0,23, đường kính mũ 0,135 chiều dài người. Niamh bằng 0,94 Việt theo chiều dài thân (ước bằng mắt).
- Còn lệch: đèn ba lô nằm trên vai chứ không trên nắp ba lô. Ở tờ hai người Việt v3 trước đây bị tính khung sai do nền lốm đốm, tờ này đã sửa nên Việt to hơn tờ v4.

## ART-54 vòng 7: hai bản theo đúng dáng v4, đầu nhỏ, 2026-12-24 (chưa duyệt)
- Ra: `gen/niamh-ngoai-v7a.png` (chỉ code: cụm đầu 80%, đèn gắn lên góc nắp ba lô ló sau vai), `gen/niamh-ngoai-v7b.png` (A cộng vùng tóc và hông từ `gen/niamh-ngoai-v7gen2-1.png`, 2 lượt sinh), tờ `chon-niamh-ngoai-v7.png`.
- Script `ghep_niamh_v7.py`, `ghep_chon_v7.py`. Chiều dài thân Niamh ước bằng mắt.
- Còn lỗi khi phóng to: bản A quanh đèn bên trái và chỗ nối vai còn răng cưa nhẹ. Bản B hông chưa đo bằng máy.

## ART-54 vòng 7 làm lại theo đề mới: khóa dáng v4, hai đầu, 2026-12-24 (chưa duyệt)
- Ra: `gen/niamh-ngoai-v7a-2.png` (đầu cúi, mắt mở), `gen/niamh-ngoai-v7b-2.png` (đầu v6 nhìn người xem), tờ `do-ngoai-hai-nguoi-v6.png`. Đuôi `-2` để không đè bản v7a, v7b làm trước đó.
- Script `ghep_v7c.py`, `ghep_chon_v8.py`. 1 lượt sinh (`gen/niamh-ngoai-v7gen3-1.png`, chỉ lấy đầu và vùng vai, đèn).
- Đo: đường kính mũ khoảng 0,115 (A) và 0,118 (B), hông từ 0,195 lên 0,223 chiều dài người (ước 1390 px). Chồng lên v4 từ y=380 xuống, trừ hông: 0 điểm đổi.
- Còn lỗi: đầu quai đeo sát vai còn vài vệt tối khi phóng to. B vòng cổ to hơn A.

## ART-54 vòng 8: chốt bản A, 2026-12-24
- Người dùng chọn A. Ra `gen/niamh-ngoai-a-chot.png` (`don_a.py`), `turnaround-niamh-ngoai-v3.png` và nguồn `gen/niamh-ngoai-xoay-v3.png` (`ghep_bon_v3.py`, 1 lượt sinh tóc và mặt `gen/niamh-ngoai-v8xoay-1.png`, đầu mũ thu 82%), `do-ngoai-hai-nguoi-chot.png`.
- Còn lệch khi phóng to: A đầu hai quai đeo còn gợn răng cưa nhẹ, góc nghiêng mép kính dưới phải đứt nét và nền vai dưới vòng cổ hơi phẳng.

## ART-54 vòng 8b: mũ rộng thêm, đầu giữ nguyên, 2026-12-24 (chưa duyệt)
- Ra (đuôi `-2`): `gen/niamh-ngoai-a-chot-2.png`, `gen/niamh-ngoai-xoay-v3-2.png`, `turnaround-niamh-ngoai-v3-2.png`, `do-ngoai-hai-nguoi-chot-2.png`. Script `mu_rong.py`, chỉ code.
- Dáng bay: mũ khoảng 0,115 lên 0,128 chiều dài người, đầu (đỉnh tóc tới cằm) giữ khoảng 0,085. Bốn góc: mũ 0,12 lên 0,133.
- Còn lỗi khi phóng to: kính quanh tóc phẳng hơn trước, vài vụn nét ở đáy kính (rõ nhất góc nghiêng).

## ART-54 vòng 8c: vẽ lại riêng vùng đầu, 2026-12-24 (chưa duyệt)
- Ra (đuôi `-3`): `gen/niamh-ngoai-a-chot-3.png`, `gen/niamh-ngoai-xoay-v3-3.png`, `turnaround-niamh-ngoai-v3-3.png`, `do-ngoai-hai-nguoi-chot-3.png`, `soi-dau-niamh.png`. Script `ghep_dau_v3.py`, `do_mu.py`. 1 lượt sinh dáng bay, 1 lượt bốn góc.
- Đo so với `-2`: bề ngang mũ dáng bay 169 lên 171 px, bốn góc lệch 0,7 đến 3 phần trăm. Cỡ đầu giữ.
- Còn lệch: nét và mảng màu vùng đầu phẳng, sạch hơn thân (thân còn vân vải).

## ART-54 vòng 8c bổ sung: đầu to thêm 8%, 2026-12-24 (chưa duyệt)
- `to_dau.py` phóng đầu trên hai ảnh vùng đầu đã sinh (không sinh lại), rồi `ghep_dau_v3.py` ghi lại các file đuôi `-3` (đè bản `-3` đầu nhỏ cùng vòng).
- Đầu (đỉnh tóc tới cằm) khoảng 0,085 lên 0,092 chiều dài người. Mũ giữ như bản `-2`.
- Còn lệch: vệt mờ ngang chân cổ ở góc 3/4 và mép tóc hơi gợn khi phóng rất to.

## Dáng bay: bỏ dây cầm tay, thêm luồng khí đẩy, 2026-12-24 (người dùng nói trực tiếp, chưa duyệt)
- Ra `do-ngoai-hai-nguoi-chot-4.png`, `gen/niamh-ngoai-bay-2.png`, `gen/viet-ngoai-bay2-1.png`. Script `ghep_bay_v1.py`.
- Bỏ dây và móc của Niamh. Bỏ dây thừng và thùng hàng của Việt (thùng treo trên dây). Tay Việt giờ nắm ống dưỡng khí.
- Bốn góc không đổi (chưa thêm luồng khí).

## ART-54 vòng 9: Việt nắm quai ba lô, 2026-12-24 (chưa duyệt)
- Ra `gen/viet-ngoai-v4.png` (không luồng khí, theo đề), `gen/viet-ngoai-v4-khi.png`, `do-ngoai-hai-nguoi-chot-5.png` (theo đề: Niamh a-chot-3), `do-ngoai-hai-nguoi-chot-6.png` (theo lời người dùng nói thẳng: cả hai bỏ dây và có khí). Script `ghep_viet_v4.py`.
- Đặt tên chot-5 vì `chot-4` đã có từ lượt trước, không ghi đè.

## ART-54 vòng 9b: Việt thả tay, 2026-12-24 (chưa duyệt)
- Hủy hướng nắm quai ba lô. Ra `gen/viet-ngoai-v5.png`, `do-ngoai-hai-nguoi-chot-7.png` (= chot-4, chỉ thay tay Việt). Script `ghep_viet_v5.py`, 1 lượt sinh.
- Đặt chot-7 vì chot-5 và chot-6 đã có, không ghi đè.

## ART-54 vòng 10: khớp cách vẽ với bản trong trạm, 2026-12-25 (chưa duyệt)
- Ra `gen/viet-ngoai-v6.png`, `gen/niamh-ngoai-v8.png`, `do-ngoai-hai-nguoi-chot-8.png`, `so-trong-ngoai.png`. Script `ghep_v10.py`, prompt `prompt/p-v10-*.txt`, mỗi người 1 lượt sinh.
- Số (ngoài / trong): điểm tối Việt 9,8 / 8,3%, Niamh 7,9 / 6,3%. Màu nét và trắng áo lệch tối đa 5 mức. Việt vượt ngưỡng 5-8%, phép đo tính cả găng, đai, giày tối màu.
- Còn: luồng khí cạnh gãy nhiều, trông hơi giống khối đá. Vài nét vụn nhỏ trên đỉnh bình của Việt. Bốn góc chưa làm.

## ART-54 vòng 11: bộ đẩy to, cân hai bên lưng, 2026-12-25 (chưa duyệt)
- Lời người dùng: "cái bộ đẩy khí đằng sau lưng cho to đều đằng sau lưng". Hiểu là hai bình bằng nhau hai bên, mỗi bên một vòi và một luồng khí.
- Ra `gen/viet-ngoai-v7-1.png`, `gen/niamh-ngoai-v9-1.png`, `do-ngoai-hai-nguoi-chot-9.png`, `so-trong-ngoai-2.png`. Script `ghep_v11.py`, prompt `prompt/p-v11.txt`.
- Đổi quy ước đồng phục: một vòi đẩy thành hai vòi. Bốn góc (chưa làm) và brief phải theo nếu duyệt.

## ART-82 vòng 3: mặt khối 2D phẳng, mỗi người một gương mặt, 2026-12-25 (chưa duyệt)
- Ra `nguoi/chinh/mat-khoi-2d-v1.png`, `mat-khoi-2d-thu-than.png`. Gốc `gen/mat-khoi-1b-1.png`, `gen/mat-khoi-2-1.png`. Ba lượt sinh (một lượt bù sửa tóc Niamh về thẳng). Script `ghep_mat_khoi.py`, `ghep_mat_than.py`.
- Còn: nét mặt mới đậm và phẳng hơn thân đã chốt (rõ nhất ở Niamh). Thử gắn bằng code nên còn mối nối ở cổ áo và đuôi tóc Niamh.

## ART-82 vòng 4: nét mặt theo thân, gắn vào sáu hình, 2026-12-25 (chưa duyệt)
- Ra `nguoi/chinh/than-mat-moi-<tên>.png` (6), `gen/dau-moi-<tên>.png` (lớp đầu trong suốt, cùng khung hình thân), `sau-nguoi-mat-moi.png`. Mỗi người 1 lượt sinh. Script `mat4_*.py`. Thân ngoài mặt nạ không đổi điểm ảnh (assert trong `mat4_gan.py`).
- Khung Ingrid là `gen/v6-a.png` (nửa trái), Linh là `gen/linh-v6-1.png`, không phải tờ dáng 1920x1080.
- Bề dày nét đầu so áo (px trên ảnh soi): lệch dưới 15% ở Việt, Niamh, Maro lộ mặt, Ingrid (15%). Linh đầu dày hơn 25%. Maro cải trang mỏng hơn 26% (phép đo lẫn mảng tối của áo).
- Bốn góc, biểu cảm, bản ngoài trạm chưa làm.

## ART-82 vòng 5: mặt mới vào 16 tờ, 2026-12-25 (chưa duyệt)
- Bốn góc: `turnaround-viet-v3`, `turnaround-niamh-v3`, `nguoi/chinh/turnaround-ingrid-v7`, `-linh-v7`, `-maro-lo-mat-v5`, `-maro-cai-trang-v4`.
- Biểu cảm: `bieu-cam-viet-v3`, `-niamh-v3`, `nguoi/chinh/bieu-cam-ingrid-v7`, `-linh-v7`, `-maro-v6`.
- Ngoài trạm: `do-ngoai-hai-nguoi-chot-10` (hai hình tí hon ở ô tối giữ mặt cũ), `turnaround-viet-ngoai-v3`, `turnaround-niamh-ngoai-v4`.
- Đợt 4 (bảy hình khác trên trang Concept Art) chưa làm, chờ quản lý nhắn.
- Script `nguoi/chinh/mat5_*.py`, `mat5_sinh.sh`. Lượt bù: biểu cảm Ingrid, hàng lộ mặt của biểu cảm Maro.

## ART-82 đợt 4 (2026-12-25, chưa duyệt)

Không sinh ảnh, chạy lại được bằng `nguoi/chinh/mat5_dot4.py`.

- Mới: `nguoi/chinh/dang-ingrid-v7.png`, `dang-linh-v7.png` (ghép từ thân mặt mới), `nguoi/nam-buong-ingrid-linh-v2.png` (mặt nhỏ, chỉ đổi tóc Linh sang nâu).
- Lưu đè: hai hình tí hon của `do-ngoai-hai-nguoi-chot-10.png`.
- Giữ nguyên: `dang-cam-do-hai-nguoi`, `thao-tac-co-op`, `viet-bac-0-1`, `niamh-bac-0-1` (mặt nhỏ trong mũ, tóc đã đúng màu nâu).
- Tờ soi: `nguoi/chinh/dot4-soi.png`.

## Jonas và Mei, hai bộ đồ, 2026-12-28 (chưa duyệt)

- Người dùng: "làm nốt cho t mei và jonas nhá", "cũng là 2 bộ đồ nha", "jonas tròn vo ấy", "nhìn lại mẫu cũ của jonas và mei nha".
- Mẫu gốc: `dan-4-pc-style1v1-v23-mau-sach-1` và v11 (bản style đã duyệt). Dáng, mặt, tư thế theo mẫu, nét vẽ theo Việt và Niamh hiện tại.
- Ra `jonas-hai-bo-v1.png`, `mei-hai-bo-v1.png`, tờ so `bon-nhan-vat-chinh-v1.png`. Script `ghep_mei_jonas.py`, prompt `gen/mj/p-jonas-mau.txt`, `p-mei-mau.txt`.
- Hai hướng đã bỏ: Jonas khối vuông rồi quả bóng, Mei khối vuông. Không dùng làm mẫu.
- Khác GDD, trình Lead sau: Jonas 0,90 u (GDD 1,1 u, dáng vuông), Mei 0,82 u (GDD 0,9 u, đầu to tay chân ngắn). Ký hiệu theo GDD 24/12: Jonas hình tròn, Mei hình vuông.
- Còn: bốn góc hai bộ đồ, biểu cảm, dáng bay ngoài trạm.
- Vòng 2, 2026-12-28: "mei cho mảnh hơn dc k". Ra `mei-hai-bo-v2.png`, `bon-nhan-vat-chinh-v2.png`, prompt `gen/mj/p-mei-manh.txt`. Chỉ thân hẹp lại, mặt, đồ, chiều cao giữ. Chưa duyệt.
- Vòng 3, 2026-12-28: "jonas nhìn trông cao to hơn", "trang phục của mei trông cute hơn", "mei gầy nữa", "chỉnh cả 2 đầu nhỏ xuống", "cho mei mặc thêm lớp váy cute ở ngoài", "trong trạm mei cũng k đeo gì sau lưng". Ra `jonas-hai-bo-v2.png`, `mei-hai-bo-v3.png`, `bon-nhan-vat-chinh-v3.png`. Prompt `gen/mj/p-jonas-to.txt`, `p-mei-cute.txt`, `p-mei-gay.txt`, `p-mei-vay.txt`. Chiều cao tờ ghép: Jonas 1,10 u (khớp GDD), Mei 0,82 u. Chưa duyệt. Mũ ngoài trạm của Jonas chưa có viền màu và tai nghe.
- Vòng 4, 2026-12-28: "nhỏ hơn việt xíu dc". Jonas 0,96 u, thấp hơn Việt một chút (GDD ghi 1,1 u, trình Lead sau). Chỉ đổi cỡ, hình giữ `jonas-hai-bo-v2.png`. Ra `bon-nhan-vat-chinh-v4.png`. Chưa duyệt.
- Vòng 5, 2026-12-28: "3 con vừa tầm shape vừa vừa nhau lòi ra jonas to quá chớn, hay làm việt to hơn xíu đi". Tờ ghép: Việt 1,12, Jonas 0,94, Niamh 0,94, Mei 0,82. Hình không vẽ lại. Nếu chốt thì sửa cỡ ở các tờ Việt đứng cạnh người khác. Ra `bon-nhan-vat-chinh-v5.png`. Chưa duyệt.
- Người dùng: "vạt áo trước ngực mei và váy phải theo tín hiệu vuông của nhân vật". Luật: áo choàng, vạt, váy cắt theo ký hiệu từng người (Việt tam giác, Jonas tròn, Niamh thoi, Mei vuông).
- Vòng 6, 2026-12-28: "váy của mei xấu quá", vạt ngực và váy cắt vuông. Hai kiểu: `mei-hai-bo-v4-a.png` (xếp ly hộp chàm đậm), `mei-hai-bo-v4-b.png` (vạt vuông rời). Tờ `bon-nhan-vat-chinh-v6.png` dùng thử kiểu A. Prompt `gen/mj/p-mei-vuong-a.txt`, `-b.txt`. Chưa duyệt.
- Vòng 7, 2026-12-28: "đồ trong trạm của jonas trông xấu" ra hai kiểu `jonas-do-trong-hai-kieu-v1.png` (A quần yếm, B áo khoác mở), ghép đủ hai bộ `jonas-hai-bo-v3-a.png`, `-b.png`. "mei tóc ngắn xoăn nụ cười dễ thương, cười này lố quá" ra `mei-hai-bo-v5.png` (váy kiểu A, vàng chanh kéo về `#D8E21F` bằng code). Tờ `bon-nhan-vat-chinh-v7.png` dùng Jonas kiểu A. Prompt `gen/mj/p-jonas-do-trong.txt`, `p-mei-toc-xoan.txt`. Chưa duyệt.

## Bốn mặt cùng một cách vẽ, 2026-12-28 (chưa duyệt)

- Người dùng: "style art mặt 4 người không giống nhau ấy mỗi người bị thành 1 cách vẽ", "t ưng jonas nhất đừng có đổi mặt của t", "chưa giống nhau nha. làm line mảnh lại đi đã". Tóc Mei theo hình người dùng gửi: bob ngắn quá cằm, mái thưa, gợn sóng lơi, đuôi vểnh, nâu đậm. Hình mẫu tóc không đưa vào repo.
- Chuẩn: mặt Jonas chốt, không đổi nét mặt. Ba người kia vẽ theo. Nét chàm mảnh, nét trong mảnh hơn nét ngoài, một lớp bóng phẳng mép cứng, mắt cùng cấu trúc, không kẻ mắt đậm.
- Ra `bon-mat-chung-net-v3.png`. Bản v1 (nét dày, quá đơn giản), v2 (nét còn dày) là vòng thử, không commit. Prompt `gen/mj/p-bon-dau-nhe.txt`, `p-bon-dau-manh.txt`.
- Duyệt xong: đưa mặt và nét mảnh vào hình toàn thân cả bốn. Mặt cũ của Việt, Niamh đang có ở poster, tờ bốn góc, biểu cảm, pano, sticker, chưa thay ở đâu.
- Mặt tạm chốt, người dùng: "Tạm thế đi", "T sau chỉnh sau z". Đã đưa mặt và nét mảnh vào toàn thân: `jonas-hai-bo-v5.png`, `mei-hai-bo-v7.png`, `viet-niamh-trong-v1.png`, `viet-niamh-ngoai-v1.png`, tờ `bon-nhan-vat-chinh-v8.png`. Prompt `gen/mj/p-tt-*.txt`. Màu nhấn kéo về đúng mã bằng `keo_mau.py`, chàm dùng `#474770` (sáng hơn `#3A3A5C`) để còn đọc được nét. Chưa duyệt.
- Còn: bốn góc cho cả bốn theo nét mới, dáng bay của Jonas và Mei, biểu cảm. Poster, pano, sticker, tờ biểu cảm vẫn là mặt cũ của Việt, Niamh.
- 2026-12-28: "2 th mới bay đi", "1 bộ tất cả đứng yên 1 bộ tất cả bay ( đồ ngoài vũ trụ ấy)". Ra `jonas-mei-bay-v1.png`, `viet-niamh-ngoai-dung-v1.png` (hai bình, tắt động cơ, không lửa), tờ ba hàng `bon-nhan-vat-chinh-v9.png` (trong trạm, ngoài đứng, ngoài bay). Prompt `gen/mj/p-jm-bay.txt`, `p-vn-dung.txt`. Chưa duyệt. Còn lệch: bình của Jonas, Mei ở dáng đứng chưa thấy miệng phụt như ở dáng bay.
- 2026-12-28: "Jonas dáng bình thường lại tí", "Pose bay cơ": chỉ đổi tư thế bay của Jonas, người giữ nguyên. Lơ lửng thẳng người, tay thả dọc thân, chân buông lỏng, lửa hai bên. Ra `jonas-mei-bay-v2.png` (Mei giữ từ v1), tờ `bon-nhan-vat-chinh-v10.png`. Prompt `gen/mj/p-jonas-bay-2.txt`, `p-jonas-bay-3.txt`. Chưa duyệt. Còn lệch so với dáng đứng: đèn mất quai xách, hai bình thon và tách xa lưng hơn.
- 2026-12-28: "Cái để bay của mei có khí nó kỳ quá và nhỏ": miệng phụt và lửa to hơn, phụt chéo theo hướng bay, ra `mei-bay-v2.png`. "Jonas có pose gì nhẹ nhàng k": hai dáng `jonas-bay-hai-dang-v1.png`, A nằm trôi, B lướt nhẹ. Tờ `bon-nhan-vat-chinh-v11.png` đặt thử A, chờ người dùng chọn. Prompt `gen/mj/p-mei-lua.txt`, `p-jonas-nhe.txt`. Chưa duyệt. Còn thiếu: dáng A mới thấy một luồng lửa, lửa của Jonas nhỏ hơn ba người kia.
- 2026-12-28: "Jonas bản B đi": chốt dáng bay B (lướt nhẹ). "Lửa thì tất cả đều có độ lớn như nhau chứ": `thay_lua.py` bỏ lửa cũ, đặt cùng một luồng lửa mẫu cỡ 165 x 104 px trên tờ (560 px cho 1 u) cho cả bốn người. Miệng phụt của Niamh thay bằng cái của Việt vì cái cũ quá bé. Ra `bay-jonas/viet/niamh/mei-v1.png`, tờ `bon-nhan-vat-chinh-v12.png`. Ảnh nguồn `jonas-b-lua-mau.png`, `jonas-bay-3-mau.png` ở `gen/mj/`, không commit. Chưa duyệt.
- "Váy của mei cho nhìn ra chất không gian hơn đi hoặc kiểu công nghệ tương lai": đang vẽ hai kiểu, prompt `gen/mj/p-mei-vay-khong-gian.txt`.
- Váy Mei hai kiểu: `mei-vay-khong-gian-hai-kieu-v1.png`, A năm tấm vuông chần bông trắng ngà có dải phản quang, B tấm giáp chàm hai tầng có đường sáng vàng chanh. Chờ người dùng chọn rồi thay cho ba dáng.
- 2026-12-28: "váy gì kỳ thế tự dưng vuông hết cả loạt": bỏ hai kiểu tấm vuông (v1). Váy phải liền tấm, xòe mềm, hình vuông chỉ là một chi tiết nhỏ. Ra `mei-vay-khong-gian-hai-kieu-v2.png`, A váy chàm trơn viền sáng, B váy trắng ngà phồng như đồ du hành. Prompt `gen/mj/p-mei-vay-mem.txt`. Chờ chọn.
- 2026-12-28: "Váy phồng trắng ngà": chốt váy B bản 2, thay cho cả ba dáng của Mei. Ra `mei-hai-bo-v8.png` (dáng đứng ngoài thêm miệng phụt), `mei-bay-v3.png`, `bay-mei-v2.png` (lửa chuẩn), tờ `bon-nhan-vat-chinh-v13.png`. Prompt `gen/mj/p-mei-phong-dung.txt`, `p-mei-phong-bay.txt`. Chưa duyệt. Còn lệch: Jonas dáng đứng chưa có miệng phụt.
- 2026-12-28: người dùng gửi hình váy năm tấm (kiểu A bản 1): "kiểu này nhưng phần về eo nhỏ lại ôm eo ấy". Bỏ váy phồng. Ra `mei-hai-bo-v9.png`, `mei-bay-v4.png`, `bay-mei-v3.png`, tờ `bon-nhan-vat-chinh-v14.png`. Prompt `gen/mj/p-mei-tam-dung.txt`, `p-mei-tam-bay.txt`. Chưa duyệt.
- 2026-12-28: váy năm tấm ôm eo: "cũng ok". "mà sao jonas bay trông bé hơn jonas còn lại thế": thân dáng bay bị vẽ thon hơn dáng đứng, vẽ lại to hơn khoảng 18%, đầu giữ nguyên (`gen/mj/p-jonas-b-to.txt`). "cho cổ tay cổ chân jonas và mei nhỏ lại hơn nhe": đang sửa mọi dáng (`p-jonas-co-nho.txt`, `p-mei-co-nho.txt`). Bốn góc: prompt `gen/mj/p-goc-*.txt`, xong `goc-viet-ngoai-v1.png`. Chưa duyệt. Bắp tay của Việt ở bốn góc hơi thon hơn dáng đứng.
- 2026-12-28: "đầu mei nhỏ lại nha theo tỷ lệ chung": đầu Mei từ khoảng 1/6,5 về khoảng 1/8 chiều cao như ba người kia. Túi giữa váy: "cái này cung bỏ đi phản cảm quá": bỏ, mặt trước váy để trơn, không túi, khuy hay ký hiệu ở giữa, áp cho mọi hình sau này. Ra `jonas-hai-bo-v6.png`, `mei-hai-bo-v11.png`, `mei-bay-v5.png`, `bay-jonas-v2.png`, `bay-mei-v4.png`, tờ `bon-nhan-vat-chinh-v15.png`. Chưa duyệt.
- 2026-12-28: "ok thêm 1 bản sihou": bộ bốn người bản 15 được ok. Thêm tờ bóng dáng `bon-nhan-vat-chinh-bong-v1.png` (`ghep_mei_jonas.py bong <ra.png>`, hàng bay bỏ lửa), tờ bóng dáng chưa duyệt. Đã đưa vào web tổng hợp, bản cũ giữ nguyên, chưa deploy.
- 2026-12-28: bốn góc Jonas, Mei hai bộ đồ theo bản đã ok: `goc-jonas-trong-v1.png`, `goc-jonas-ngoai-v1.png`, `goc-mei-trong-v1.png`, `goc-mei-ngoai-v1.png`. Chưa duyệt.
- 2026-12-28: bốn góc Niamh trong trạm `goc-niamh-trong-v1.png`, hông để trơn, áo gi lê dài tới thắt lưng. Chưa duyệt.
- 2026-12-28: bốn góc Việt trong trạm `goc-viet-trong-v1.png`, sau lưng là vạt áo buộc ngang hông viền cam. Chưa duyệt.
- 2026-12-28: bốn góc Niamh ngoài vũ trụ `goc-niamh-ngoai-v1.png`, phần hông để trơn, nhìn từ sau hơi giống quần đùi phủ ngoài. Đủ bốn góc hai bộ đồ cho cả bốn người. Chưa duyệt.
