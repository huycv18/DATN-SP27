# Brief ART-83 - Ba poster từ nhân vật và cảnh đã chốt

Người giao: phiên quản lý phòng Artist, 2026-12-25. Người làm: phiên `ca2-trang-bi`, sau ART-81 phần 6.
Lời người dùng: "giờ m làm poster cho t nhé". Các lời chê trước: "không đẹp và không thông minh lắm", "có đầy đủ thông tin trên poster nhé".

## Khác đợt 20 bản ở đâu
Đợt trước là hình tô phẳng dày nét, mặt cũ. Đợt này **cùng cách vẽ với `boi-canh-roi/` và `than-mat-moi-*`**: nét tím than mảnh, ba bậc màu, vân giấy, đá tím lam và ánh cam ấm. Mặt phải đúng sáu mặt đã chốt.

## Ba bản
| Mã | Hình | Bố cục | Màu | Khẩu hiệu |
|---|---|---|---|---|
| **A. Cả đội** | Việt và Niamh đứng trước, to nhất, dáng như trong sáu cảnh. Ingrid và Linh sau vai hai người. Sau cùng Daskel vươn lên choán nửa trên, áo choàng thành nền sẫm ôm cả nhóm. Maro bản **cải trang** thò ra ở mép áo choàng | Tam giác, đỉnh là đầu Daskel. Chân nhóm đứng trên nền đá. Logo ngang phần ba dưới, chân Việt và Niamh che một phần chữ | Tím than, xanh lá Daskel, cam và hồng của hai người chính | Ngoài kia từng là nhà. |
| **B. Vòng tròn khuyết** | Cổng vòm đá khuyết của hình gốc `boi-canh-roi/1-cong-vom-hanh-tinh.png`, phóng thành khổng lồ. Trong vòm là hành tinh và xác tàu mẹ vỡ. Việt và Niamh mặc đồ ngoài trạm, rất nhỏ, đang bay về phía chỗ khuyết, kéo theo một mảnh vừa khít chỗ đó | Tương phản quy mô, vòng choán hai phần ba trên, hai người dưới một phần mười chiều cao. Nhiều mảng trống | Kem ngà ngoài vòm, lam sâu trong vòm, điểm cam và hồng | Còn thiếu một mảnh. |
| **C. Một bình, hai người** | Làm lại ý bản 02: hai mặt nghiêng Việt và Niamh nhìn nhau, khoảng giữa là hình bình dưỡng khí. Dùng mặt nghiêng trong `turnaround-viet-v3`, `turnaround-niamh-v3`. Trong bình là bầu trời sao và trạm Ember nhỏ | Đối xứng, hai mặt cắt ở mép. Logo nằm ngang đáy, rộng 80% | Kem, cam, hồng tím, lòng bình lam sâu | Một bình. Hai người. |

Bản A: dùng Maro cải trang vì thân phận gián điệp là nút truyện, không lộ trên poster.

## Luật
- Bản A ghép từ hình nhân vật đã có trong `psd/the-novent-nhan-vat.psd` (chỉ đọc) và `than-mat-moi-*`, chỉ sinh nền và ánh sáng hắt. Mặt, trang phục không vẽ lại. Bản B, C sinh hình với ref đã chốt, một lượt mỗi bản, một lượt bù chung.
- Sinh ảnh không chữ. Chữ đặt bằng code, Montserrat, logo `C/08-ui-art/logo/lead/the-novent-logo.png`.
- Ba cỡ chữ. Thông tin gọn một khối, từ 20 px ở 1200 x 1800, cách mép 50 px, không đè lên mặt.
- Thông tin: Hành động phiêu lưu, quản lý trạm buôn. Chơi đơn hoặc cùng chơi online, 1 đến 4 người. PC. Mua một lần, chơi trọn vẹn. Mùa xuân 2027 (tạm). Một sản phẩm của Ember Crew (tạm). Đồ án tốt nghiệp SP27. Hình minh họa, chưa phải hình trong game.
- Không bịa giải thưởng, lời khen, logo cửa hàng, nhãn tuổi, web, QR, tên người thật. Dáng tự nhiên, không nhấn hông hay ngực.

## Đạt khi
Thu còn 300 px cao vẫn đọc được tên game và nhận ra ý. Mặt đúng người. Không lỗi tay, không viền trắng quanh hình ghép, ánh sáng trên người cùng hướng với nền.

## Ra
`C/12-nhan-dien/poster/ba-ban-mat-moi/`: `a-ca-doi.png`, `b-vong-tron-khuyet.png`, `c-mot-binh.png` cỡ 1200 x 1800, `gen/`, `dung.py`, `ghi-chu.md`. Thứ tự A, B, C. **Xong bản nào nhắn quản lý bản đó.** Không commit, không chạy lệnh Photoshop. Bản in 40 x 60 cm làm sau khi người dùng chọn.

# Phần 2 - Tám phác bố cục để chọn, 2026-12-25

Người làm: phiên `viet-niamh-cs`. Lời người dùng sau khi xem lại 20 bản: "t chưa ưng bố cục nào cả m tìm thêm cho t nhé".
Chẩn đoán: 20 bản cũ đều là một vật ở giữa, nền một màu, chữ xếp dưới. Tám bản này phải có cảnh, lớp trước sau, cỡ hình chênh nhau mạnh.

**Đây là phác, không phải bản vẽ xong.** Chỉ ghép bằng code từ hình có sẵn, KHÔNG sinh ảnh. Chỗ chưa có hình thì vẽ khối phẳng đúng màu. Người chọn phải thấy ngay: ai ở đâu, to cỡ nào, chữ nằm đâu, mắt đi đường nào.

| Mã | Bố cục | Hình dùng |
|---|---|---|
| **1. Sáu đảo nổi** | Sáu tiểu cảnh thành sáu hòn đảo trôi, xếp ngoằn ngoèo từ dưới lên, dưới to trên nhỏ dần. Đáy là Việt và Niamh, đỉnh là Daskel. Logo chen giữa hai đảo, bị một đảo che một góc | `boi-canh-roi/*-ti-le-v2.png` |
| **2. Mặt cắt trạm** | Trạm cắt đôi như nhà búp bê, choán ba phần tư dưới. Mỗi khoang một người đang làm việc của mình. Trên nóc là không gian tối, Việt bay về với thùng hàng. Logo là biển trên nóc trạm | Khoang vẽ khối, người lấy từ `than-mat-moi-*` |
| **3. Lá bài** | Chia chéo hai nửa, nửa dưới xoay 180 độ như lá bài. Nửa trên Việt ngoài không gian, nền tối. Nửa dưới Niamh trong trạm, nền sáng ấm. Logo nằm trên đường chéo | `do-ngoai-hai-nguoi-chot-10`, `than-mat-moi-niamh` |
| **4. Chữ khổng lồ** | THE, NO, VENT xếp ba tầng cao hết poster như công trình. Người đứng trên, dựa vào, thò ra sau con chữ. Chữ O là cửa tròn, Daskel nhìn qua đó | Sáu người |
| **5. Lao tới** | Việt rất to, cắt mép, tay chìa về phía người xem. Niamh ngay sau vai. Trạm Ember tí hon ở góc dưới xa. Đường chéo mạnh, logo nghiêng theo | `do-ngoai-hai-nguoi-chot-10`, phóng to và xoay |
| **6. Trang truyện** | Năm ô chéo không đều, mỗi ô một cảnh cận: mắt Việt, tay Daskel, Ingrid vác cờ lê, Linh trước màn hình, Niamh. Một người bước ra khỏi ô. Logo cắt ngang khe giữa các ô | Cảnh và biểu cảm |
| **7. Dòng chữ S** | Cả đội nối thành đường chữ S từ xa tới gần: Daskel xa mờ trên cùng rất to, Maro cải trang, Linh, Ingrid, rồi Việt và Niamh ở tiền cảnh. Logo nằm trong bụng chữ S | Sáu người |
| **8. Bìa truyện phiêu lưu** | Kiểu bìa sách phiêu lưu cũ: logo to trên cùng, bán thân Việt và Niamh choán giữa, đầu đè lên logo. Sau lưng hành tinh và cổng vòm. Dải đáy có ba ô tròn nhỏ: Driftlife, trạm, khách | Bán thân từ `bieu-cam-*`, vòm từ `boi-canh-roi/1-cong-vom-hanh-tinh.png` |

- Mỗi phác 800 x 1200, có logo thật, khẩu hiệu và khối thông tin đúng chỗ. Bốn nền tối, bốn nền sáng. Không hai bản cùng vị trí logo.
- Maro chỉ dùng bản cải trang. Không lấy hình, chữ hay bố cục nguyên xi của poster game khác.
- Ra `C/12-nhan-dien/poster/phac-bo-cuc/`: `1-...png` tới `8-...png`, `tam-phac.png` (4 x 2, số to dưới mỗi bản), `phac.py`. Báo một lần khi xong cả tờ. Không commit.

# Phần 3 - Luật logo, 2026-12-25 (thắng mọi chỗ khác)

Lời người dùng, kèm hình logo: "nhớ làm poster trên kiểu logo này nhé". Hình đó chính là `C/08-ui-art/logo/lead/the-novent-logo.png`.
- Dùng nguyên logo: vàng `#FBB32A` chuyển cam `#F28C1E`, sờn dày dần xuống chân chữ. Không đổi màu, không tách cụm, không chèn khoảng cách giữa THE và NOVENT, không bẻ cong, không nghiêng.
- Poster dựng theo chất của logo: vàng cam cháy trên xanh đêm `#161E5A`, chất kim loại sờn, góc vát. Logo phải nằm trên nền đủ tối để nổi.
- Người dùng chưa ưng bố cục nào trong 28 bản đã xem. Đang chờ họ chỉ mẫu thật.

# Phần 4 - Người dùng chọn hướng Citizen Sleeper, 2026-12-25. Vẽ MỘT bản

Lời người dùng khi xem 12 bìa thật: "t chọn citizen sleeper". Phần 1 và 2 bỏ. Luật logo ở phần 3 giữ.

**Nguyên tắc lấy từ hai bìa đó, không lấy hình, chữ hay dáng người của họ:**
1. Nền MỘT màu phẳng, bão hòa, phủ hết khung. Bối cảnh nếu có thì vẽ bằng chính sắc của nền, chỉ lệch một hai bậc, chìm hẳn ra sau.
2. Người to, nằm chéo khung, tay chân tràn ra khỏi mép. Tư thế trôi thả lỏng, không tạo dáng.
3. Đồ vật thật của thế giới trôi quanh, mỗi món vẽ kỹ, cỡ và góc xoay khác nhau, có món bị cắt mép. Dây và ống chạy uốn lượn dẫn mắt.
4. Nét mực tay, nhiều chi tiết nhỏ ở đồ vật, mảng da và áo để thoáng. Chênh lệch giữa chỗ dày nét và nền trống tạo cái đẹp.
5. Logo to, phẳng, ở phần trên, gần như rộng hết khung. Chữ khác rất ít.

**Hình của The Novent: "Chung một hơi"**
- Nền xanh đêm `#161E5A` phẳng. Phía sau là xác tàu mẹ gãy đôi rất lớn, vẽ bằng nét và mảng xanh chỉ sáng hơn nền một hai bậc.
- **Việt** to nhất, trôi chéo từ dưới trái lên giữa, một chân tràn mép trái. **Niamh** ngược chiều ở nửa phải, nhỏ hơn một chút, đầu hai người gần nhau ở giữa khung. Mặc đồ ngoài trạm bản `nhan-vat/chinh/do-ngoai-hai-nguoi-chot-10.png`, mặt thấy rõ qua kính.
- **Một ống dưỡng khí vàng cam** nối hai bộ đồ, uốn vòng lớn quanh cả khung, đi ra khỏi mép rồi quay lại. Đây là đường dẫn mắt và là ý của poster: hai người chung một bình.
- Đồ trôi quanh, tám tới mười món, đều có trong game: cờ lê của Ingrid, tai nghe của Linh, thùng hàng trắng, đèn đeo cổ của Việt, máy cắt Salvage Cutter, súng Stasis Gun, máy bảng, một chiếc cốc, một tấm pin gãy, và một con Driftmoth nhỏ đậu trên thùng.
- Màu: nền xanh đêm trên nửa poster, áo trắng ngà, cam của Việt, hồng tím của Niamh, một điểm xanh ngọc ở Driftmoth. Không phát sáng, không khói, không rải sao.
- Bố cục khác bìa mẫu: hai người chứ không một, không nền vàng, không mèo, không máy tính mở.

**Chữ:** logo gốc rộng 86%, phần trên, tâm khoảng 14% chiều cao. Vật trôi được chạm mép dưới logo, không che chữ. Khẩu hiệu "Hai người. Một hơi thở." cỡ nhỏ ngay dưới logo, màu ngà. Khối thông tin hai dòng sát đáy, đủ các mục ở phần 1.

**Cách làm:** một lượt sinh khung dọc 2:3 không chữ, chừa 24% trên cho logo, kèm ref nhân vật đã chốt. Tối đa hai lượt bù. Soi: đúng mặt hai người, đủ ngón, ống nối đúng hai đầu, đồ vật đúng thiết kế. Logo và chữ đặt bằng code. Lưu luôn bản không chữ.
**Ra:** `C/12-nhan-dien/poster/chung-mot-hoi/v1.png` 2400 x 3600, `v1-khong-chu.png`, `gen/`, `dung.py`. Không đưa tên game khác vào prompt. Không commit, không chạy lệnh Photoshop.

# Phần 5 - Thêm sáu poster cùng hướng, 2026-12-25

Lời người dùng sau khi xem "Chung một hơi" v1: "thêm t nhiều poster nữa". Cùng năm nguyên tắc ở phần 4, cùng nét với v1, cùng logo gốc. **Mỗi bản một màu nền tối phẳng khác nhau** để logo vàng cam vẫn nổi. Không bản nào lặp bố cục v1.

| Mã | Hình | Nền | Khẩu hiệu |
|---|---|---|---|
| **2. Kéo về nhà** | Việt cỡ lớn bay chéo lên góc phải, vai choàng cáp, kéo buồng ngủ đông to nằm chéo ngược ở nửa dưới, qua kính thấy Linh ngủ. Cáp căng là đường chéo chính | Xanh cổ vịt đậm | Còn người, còn trạm. |
| **3. Giờ nghỉ** | Việt và Niamh ngồi cạnh nhau, thòng chân ở mép một tấm vỏ tàu đâm chéo từ góc dưới trái. Mũ tháo để bên cạnh trong khoang kính nhỏ, đồ trong trạm, hai cốc và hộp đồ ăn, Driftmoth xúm quanh đèn. Xác tàu cùng sắc nền phía sau | Mận sẫm | Tận thế thì cũng phải ăn. |
| **4. Vòng lươn** | Arc Eel khổng lồ uốn chữ S hết khung, thân chui ra khỏi mép rồi vòng lại. Niamh nhào lộn ngược ở vòng giữa, tay cầm Stasis Gun, đồ rơi khỏi túi | Đỏ rượu | Ngoài kia, bạn là khách. |
| **5. Kỹ sư trưởng** | Ingrid nằm ngửa trôi chéo, ôm cờ lê khổng lồ như ôm gối, mắt lim dim, quanh người là cả xưởng: ốc, bánh răng, kìm, cuộn dây, cánh tay máy bé, cốc | Xanh rêu đậm | Hỏng thì sửa. |
| **6. Trong lòng bàn tay** | Bàn tay móng dài của Daskel từ góc trên thò xuống choán nửa khung, giữa các ngón là trạm Ember nhỏ sáng đèn, Việt và Niamh bé xíu bay ra khỏi kẽ tay | Xanh đen ngả lục | Trạm này không bán. |
| **7. Ngày về** | Nhìn từ trên xuống: cửa khí tròn mở ở góc dưới phải, Niamh thò người ra với tay, Việt đang bay ngược về, tay hai người sắp chạm nhau ở giữa khung, lưới đầy phế liệu kéo lê sau lưng Việt tràn mép | Nâu cà phê đậm | Về trước khi hết hơi. |

- Bản 3 không vẽ người hít thở ngoài chân không: hai người ngồi sau một vòm kính trong, mép vòm thấy rõ.
- Mặt đúng `than-mat-moi-*`, `bieu-cam-*` bản mới. Quái theo `driftlife/chinh/`. Dáng tự nhiên, không nhấn hông hay ngực.
- Chữ: **bỏ hết chữ "(tạm)"**. Ba dòng đáy cùng cỡ, cùng màu, cách đều. Khoảng trống trên logo chỉ còn khoảng 6% chiều cao. Vị trí logo có thể đặt đáy ở hai bản để cả bộ không giống nhau.
- Mỗi bản một lượt sinh, tối đa hai lượt bù cho cả bộ. **Xong bản nào nhắn quản lý bản đó**, thứ tự 2, 4, 6, 3, 7, 5.
- Làm trước tiên, chỉ bằng code: sửa chữ và đẩy logo của v1, lưu `v2.png`.
- Ra `C/12-nhan-dien/poster/chung-mot-hoi/`: `v2.png`, `2-keo-ve-nha.png`, `3-gio-nghi.png`, `4-vong-luon.png`, `5-ky-su-truong.png`, `6-long-ban-tay.png`, `7-ngay-ve.png`, kèm bản không chữ trong `gen/`.
