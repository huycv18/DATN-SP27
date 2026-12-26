# ART-80: tranh splash cho màn loading (GD-134)

Art Lead viết 2026-12-26. Đề gốc, đọc phần Art trước: `projects/game-moi/briefs/dot48-splash-loading.md`. Phiên làm: `art-bai-vo`. Không gấp, bản 121 dùng hình ghép tạm. Làm cho đẹp.

**Đích:** nhìn một giây là hiểu game: hai người nhỏ bé vớt đồ giữa xác một con tàu khổng lồ, và có một chỗ sáng đèn để về.

> **Đổi hướng 26/12.** Lead: "game 4 nhân vật nên hãy chọn màn khác ko có nhân vật, dùng GPT mà gen ảnh". Phác A, B và năm điểm sửa của B đã bỏ. Làm theo mục "Ba cảnh không có nhân vật" ở cuối. Mục "Bước 2", "Đạt khi" (trừ các dòng về người) và "Máy" còn hiệu lực.

## Bước 1: hai phác, dừng ở đây chờ GDM chọn

| | Phác A: về nhà | Phác B: nhỏ bé |
|---|---|---|
| Người | Lớn, phía trái, cao khoảng 40% khung, đang lao lên bên phải | Nhỏ, cao khoảng 15% khung, lệch trái, có vệt jetpack dẫn mắt tới trạm |
| Trạm | Bên phải, cao hơn giữa khung, là chỗ sáng nhất | Gần giữa, nhỏ, sáng nhất khung |
| Xác tàu mẹ | Chạy chéo sau lưng trạm, tràn ra ngoài khung | Sườn tàu gãy thành vòm khổng lồ ôm cả khung, trạm nằm lọt trong |
| Sinh vật | Bóng dài mờ ở góc phải dưới, chỉ thấy lưng và vài đốm sáng nhạt | Bóng rất lớn chìm dưới đáy khung, to hơn cả trạm |
| Logo | Trên bên trái | Trên giữa |

- GPT chỉ vẽ nền, không có người. Mỗi phác một lượt, thêm tối đa một lượt sửa. Prompt lấy khung từ `art/C/18-ui/nen-home/nen-home.txt`. Ảnh mẫu: `nen-home.png` cho nét, màu và hình trạm. Ghi rõ trong prompt là góc nhìn và bố cục khác ảnh mẫu.
- Người ghép từ hình đã chốt: `art/C/16-concept-art-v2/nhan-vat/dang/viet-lao-ngoai-v2.png` và `niamh-lao-ngoai-v2.png`. Được xoay, thu nhỏ, chỉnh sáng theo cảnh. Không cho GPT vẽ lại, không dùng loạt `*-bay-*` cũ. Niamh cao 0,94 lần Việt.
- Không lật ngang hai hình, sẽ ngược đèn vai và túi.
- Logo: `art/C/08-ui-art/logo/lead/the-novent-logo.png`, dùng nguyên, chỉ thu nhỏ. Không đưa logo vào GPT.
- Phủ thêm một bản có thanh loading và dòng mẹo giả để thấy vùng giữa dưới có đủ yên không.

Giao: `art/C/26-splash/phac-a.png`, `phac-b.png` (1920x1080), `phac-ab-loading.png` (hai phác cạnh nhau có thanh giả), prompt cùng thư mục.

## Bước 2: sau khi GDM chọn

- Vẽ kỹ, tách ba lớp: xa (trời, xác tàu mẹ, sinh vật), giữa (trạm, mảnh vỡ), nhân vật. Lớp sau phải vẽ kín chỗ bị lớp trước che, vì Dev cho ba lớp trôi lệch nhau. Chừa dư ít nhất 40 px mỗi mép.
- Logo là lớp riêng, không ép vào tranh.
- File gốc PhotoCraft ở `file-craft/`, không vào repo.
- Xuất webp vào `projects/game-moi/greybox-web/anh/`, tổng dưới 500 KB, cộng một bản mờ dưới 6 KB. Tên file hỏi Tech Lead trước khi xuất.

## Đạt khi

- Ảnh xám 480 px: đọc ra ngay người, trạm, xác tàu, theo đúng thứ tự đó hoặc trạm trước người ở phác B.
- Vùng phần ba dưới, giữa màn: không có nét sáng hay chi tiết mạnh, chữ trắng ngà đọc rõ.
- Không góc nào trống trơn, không góc nào rối.
- Đặt cạnh nền Home thì cùng một người vẽ, nhưng không nhầm là cùng một tranh.
- Người không bị viền trắng, ánh sáng trên người khớp hướng đèn trạm.

## Máy

RAM trống dưới 2 GB thì không mở thêm việc. GPT chạy từng lượt một (`LUOT=1`), qua hàng đợi chung. Bước 1 không cần mở PhotoCraft hay Edge, ghép bằng Python.

## GDM chọn phác B (26/12), việc vẽ kỹ

Giữ bố cục vòm sườn tàu và trạm sáng ở cuối. Giao **bản màu** trước, chưa tách file và chưa xuất cho tới khi GDM duyệt màu.

| Mục | Làm thế nào |
|---|---|
| Cỡ người | To thêm 1,4 lần so với phác, Niamh vẫn 0,94 lần Việt. Thu ảnh còn 960 px ngang phải nhận ra ai là ai |
| Việt | `viet-lao-ngoai-v2.png`. Tay sau đang nắm sẵn: cho dây Tether căng từ nắm tay đó về thùng hàng phía sau. Thùng: `art/C/19-file-ve/vat-pham/xuat/SLV-111.webp`. Màu dây theo Tether đã duyệt |
| Niamh | Đổi sang dáng bay lệch, cúi nhìn xuống của `projects/game-moi/greybox-web/anh/tam-concept/nen/nen-home-niamh.webp` (hình trong tờ đã chốt `do-ngoai-hai-nguoi-chot-7.png`). Xoay và đặt sao cho mắt nhìn về lưng sinh vật. Bỏ khói jetpack cũ trong hình nếu lệch hướng bay |
| Sinh vật | Một con. Thấy rõ một phần lưng và một vây hoặc đuôi, đường viền thân đọc ra con vật. Mờ và tối. Đốm sáng chỉ còn ở một bên |
| Trạm | Cắt nguyên từ `art/C/18-ui/nen-home/nen-home.png`, đủ từng khoang, chỉ thu nhỏ và chỉnh sáng. Không để GPT vẽ trạm |
| Vệt bay | Ngắn, mảnh, tan dần, giống khí từ bộ đẩy, ra đúng miệng bộ đẩy của balo |

- Hai người vẫn ghép từ hình đã duyệt, không cho GPT vẽ lại. Không lật ngang.
- Vẽ nền theo từng lớp ngay từ đầu để bước tách không phải vá: GPT vẽ nền xa (trời, vòm, sinh vật) không có trạm, không có mảnh vỡ gần. Trạm, mảnh vỡ, người là lớp riêng. Tối đa 4 lượt GPT.
- Mảnh vỡ cùng tông không được nằm sau người.
- Giao: `mau-b.png` (có logo), `mau-b-loading.png` (có thanh và mẹo giả), `mau-b-960.png` (thu nhỏ).

## Ba cảnh không có nhân vật (đang làm)

GPT vẽ trọn từng cảnh, một tấm ngang mỗi cảnh. Không người, không bóng người, không bộ đồ treo trông như người, không chữ, không logo.

| Cảnh | Hình | Chỗ sáng nhất | Ảnh mẫu |
|---|---|---|---|
| C | Từ trong lòng xác tàu mẹ nhìn ra. Trạm nhỏ sáng ở cuối vòm sườn. Một sinh vật khổng lồ lướt ngang giữa vòm, thân che một phần các sườn phía sau, lớn hơn trạm nhiều lần | Trạm | `nen-b.png` (bố cục), `nen-home.png` (nét, trạm) |
| D | Trong buồng ngủ đông của trạm: bốn buồng xếp hàng, đèn ấm vừa bật, hơi lạnh tan. Cửa sổ lớn phía sau nhìn ra bãi vỡ. Buồng không thấy ai bên trong | Đèn trong buồng | `KH01-kin.png` (phòng), hình buồng cắt từ `16-concept-art-v2/tram/02-buong-ngu-dong-v1.png` (bỏ hết chữ), `nen-home.png` (nét) |
| E | Nhìn thẳng từ trên xuống. Trạm bé xíu sáng đèn giữa mảnh vỡ. Ngay bên dưới là bóng một sinh vật to gấp nhiều lần trạm, thấy trọn dáng | Trạm | `nen-home.png` (nét, trạm) |

- Sinh vật ở C và E phải đọc ra con vật trong một giây: có đầu, thân, vây hoặc đuôi, đường viền liền. Lần trước ở B nó thành sóng nước. Tả dáng cụ thể trong prompt, ví dụ thân dài có hai vây rộng và đuôi thon. Mờ và tối nhưng dáng phải rõ. Không giống hẳn một loài cá voi hay cá mập có thật.
- D: bốn buồng cùng kiểu, nhìn hơi thấp để thấy cả hàng và cửa sổ. Cửa sổ là chỗ duy nhất thấy bên ngoài.
- Phần ba dưới, giữa màn: tối và yên. Phần trên chừa chỗ cho logo.
- Mỗi cảnh một lượt vẽ, thêm tối đa hai lượt sửa. Chạy `LUOT=2` qua hàng đợi.
- Giao trong `art/C/26-splash/`: `phac-c.png`, `phac-d.png`, `phac-e.png` (1920x1080, không logo) và `phac-cde-loading.png` (ba cảnh có logo của Lead, thanh và mẹo giả), kèm prompt.

## GDM chọn cảnh C (26/12), làm bản màu

Giữ bố cục cảnh C: vòm sườn, trạm sáng ở cuối, sinh vật lướt ngang phía trước. Vẽ rời từng lớp ngay từ đầu, ghép lại thành bản màu.

| Lớp | Ai vẽ | Yêu cầu |
|---|---|---|
| Xa | GPT, sửa từ `goc-c-v3.png` | Trời, vòm sườn, quầng sáng cam. Bỏ sinh vật và trạm, vẽ kín chỗ bị che. Chiều sâu và viền sáng trên sườn giữ như phác |
| Giữa | Không vẽ mới | Trạm cắt nguyên từ `art/C/18-ui/nen-home/nen-home.png`: thân trắng ngà, pin đủ tấm màu xanh, sọc cam. Ánh vàng chỉ là quầng phía sau và viền, không nhuộm thân trạm |
| Gần | GPT, trên nền phẳng để cắt | Skitter Ray khổng lồ, và vài mảnh vỡ gần |

Skitter Ray phải đúng loài trong game. Ảnh mẫu: `art/C/16-concept-art-v2/driftlife/chinh/v2/skitter-ray-thuong.png` và `skitter-ray-luot-chay.png`. Đủ các dấu nhận ra loài:
- Thân dẹt hình thoi, mũi nhọn, hai cánh rộng vuốt nhọn ra sau.
- Hai sừng cuộn nhỏ hai bên mũi.
- Đuôi dài mảnh, chót có ngạnh như mũi tên.
- Dải zigzag sáng màu vắt ngang lưng.
- **Ba** mắt nhỏ xếp hàng ở đầu. Để thành ba chấm sáng xanh nhạt, dịu, không có con ngươi, không quắc.

Khác hình mẫu:
- Con này là bóng tối khổng lồ: thân tím chàm sẫm, dải zigzag chỉ hơi sáng hơn thân. Viền sáng cam hắt từ trạm phía sau, bên trên.
- Hàng đốm xanh của phác C không có ở loài này. Bỏ, thay bằng dải zigzag và ba mắt.
- Nhìn xiên từ trên xuống, bay sang trái, đuôi vắt sang phải. Sải cánh rộng gấp nhiều lần trạm, không che trạm.
- Cánh dưới dừng trên 70% chiều cao khung. Phần ba dưới, giữa màn để yên.

Tối đa 5 lượt GPT cho cả hai lớp. Giao: `mau-c.png` (có logo), `mau-c-loading.png` (có thanh và mẹo giả), `mau-c-960.png`, và ba lớp PNG rời. Chưa làm file PhotoCraft, chưa xuất webp cho tới khi GDM duyệt màu.

Tự kiểm: đặt con vật cạnh hình mẫu, đếm đủ năm dấu trên. Dịch ba lớp lệch nhau 40 px, không lộ lỗ hay mép cắt.

## Dùng cả ba tranh (26/12)

Lead: "cho hết vào đổi random cho đỡ chán dc mà". Mỗi lần mở game hiện một tranh ngẫu nhiên. **C làm trước, xong gửi luôn, không chờ D, E.** Xong tranh nào gửi tranh đó.

Chung cho cả ba: 1920x1080, logo giữa trên và thanh loading cùng một chỗ, ba lớp chồng được khi trôi lệch 40 px, mỗi tranh dưới 500 KB cộng bản mờ dưới 6 KB. Tranh E dùng lại Skitter Ray đã đạt ở C làm mẫu, để ba tranh là cùng một con.

### D, buồng ngủ đông

1. Đẩy bốn buồng lên cao hơn, chân buồng dừng trên 72% chiều cao khung. Bốn buồng giữ nguyên hình.
2. Ngoài cửa sổ: thêm bóng Skitter Ray bơi xa và vài mảnh vỡ trôi. Bóng nhỏ, tối, nhưng đọc ra loài.
3. Lớp: ngoài cửa sổ (xa), phòng có ô cửa sổ khoét thủng (giữa), bốn buồng và hơi lạnh (gần). Lớp ngoài cửa sổ phải rộng hơn ô cửa, dư 40 px mỗi bên.

### E, nhìn từ trên

1. Skitter Ray sáng rõ hơn phác, có viền hắt sáng từ trạm. Xem ở độ sáng màn hình thấp vẫn thấy dáng.
2. Trạm vẽ lại nhìn thẳng từ trên. Mặt bằng theo đúng `art/C/16-concept-art-v2/tram/03-so-do-ember-v1.png`: trung tâm tám cạnh, bảy khoang gắn quanh, Cảng dài bên phải, ba ống đẩy, ba tấm pin. Khoang vẽ nét đứt là chưa có, không vẽ. Chất liệu và chi tiết mái theo `tram/01-ember-v2.png`. Xóa hết chữ và nét đứt trong ảnh mẫu trước khi đưa GPT, chỉ để lại mặt bằng.
3. Dời trạm và con vật lên cao. Không có cánh hay mảnh sáng nào trong vùng thanh loading.
4. Lớp: trời và Skitter Ray (xa), trạm và quầng sáng (giữa), mảnh vỡ ở bốn góc (gần).

Tối đa 4 lượt GPT mỗi tranh. Giao `mau-d*.png`, `mau-e*.png` cùng kiểu tên với C.

## Làm file gốc và xuất (GDM duyệt màu C, D 26/12)

Tên file theo khuôn mã đang đọc trong `greybox-web/index.html`: `anh/splash/<tên>-xa.webp`, `-giua.webp`, `-gan.webp`, `-mo.webp`.

| Tranh | Tên |
|---|---|
| C | `xac-tau` |
| D | `ngu-dong` |
| E | `nhin-tren` |

- Ba lớp xuất cùng cỡ 2000x1160, dư 40 px mỗi mép, để khi trôi không hở mép. Bản mờ 96x54 cắt đúng phần 1920x1080, không có logo. Xem `home-mo.webp` làm mẫu.
- Mỗi tranh cả ba lớp dưới 500 KB, bản mờ dưới 6 KB. Lớp trong suốt: xóa sạch màu ở chỗ độ đục bằng 0.
- Soi lại bản webp ghép từ ba lớp, cạnh bản PNG. Dải chuyển màu tối không được vỡ thành vằn.
- C: cạnh thân trạm và tấm pin bắt chút cam của quầng, viền ngoài mềm hơn. Thân vẫn trắng ngà.
- D: con ngoài cửa sổ lật ngang, bỏ viền sáng, tối hơn, nhỏ hơn 30%, bị xác tàu hoặc khung cửa sổ che một phần.
- File gốc PhotoCraft nhiều lớp để trong `file-craft/PhotoCraft/`, không vào repo.
- Ghi `art/C/26-splash/ban-giao.md`: dung lượng từng file, độ trôi tối đa từng lớp, vị trí logo, và thông số thanh loading trong ảnh mẫu (cỡ, bo góc, viền, màu nền, màu đầy, phông, cỡ chữ, màu chữ, vị trí phần trăm và dòng mẹo). Đo theo khung 1920x1080 và phần trăm chiều rộng khung.
