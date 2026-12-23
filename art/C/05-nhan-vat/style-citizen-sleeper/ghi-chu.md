# Việt và Niamh theo cách vẽ của Citizen Sleeper, 2 bộ trang phục (2026-12-23)

**Ảnh AI (GPT), bản concept, người dùng chốt 2026-12-24. Phải khai báo nếu dùng trong game.** Hướng của artist, trình Lead sau. Nhân dạng theo `C/14-dot-12-10/to-he-thong-nhan-vat-npc-sua-tay.png`. Citizen Sleeper chỉ được xem để tả bằng chữ, không gắn ảnh của game vào prompt, không chép nhân vật.

## Bản đang trình

| File | Là gì | Trạng thái |
|---|---|---|
| `viet-niamh-trong-tram.png` | Hai người đứng cạnh nhau, đồ trong trạm, dựng bằng `ghep_doi.py` | |
| `viet-trong-d5-mau.png` | Việt, đồ trong trạm, hông đều hai bên | Chốt 2026-12-24 |
| `niamh-trong-d6-mau.png` | Niamh, đồ trong trạm, hai tay không cầm gì, hông đều hai bên | Chốt 2026-12-24 |
| `viet-ngoai-d5-mau.png` | Việt, đồng phục ngoài không gian | Chốt 2026-12-24 |
| `niamh-ngoai-d10.png` | Niamh, đồng phục ngoài không gian, eo và hông cùng tỉ lệ với hình trong trạm | Chốt 2026-12-24 |
| `viet-niamh-ngoai-khong-gian.png` | Hai người đứng cạnh nhau, đồng phục ngoài | |

Cỡ trong game thử ở 140 px (Việt) trong `C/15-style-citizen-sleeper/boi-canh/03-xuong-v2-1.png`. Prompt của mỗi ảnh gen là `prompt-<tên>.txt`. Tờ xem dựng lại bằng `ghep_dang.py`. Bản v1 tới v3 là đợt trước, tỉ lệ người thường, tờ của đợt đó là `so-sanh-1920x1080.png` và `thu-nho-nen-cs.png`.

Bản nháp, khung dáng, prompt nhắc ở dưới mà không thấy trong thư mục này thì nằm ở bản lưu trữ, xem `art/README.md`.

## Tạo hình cơ thể (đợt dáng, 2026-12-23)

Người dùng: cách vẽ đúng hướng, cơ thể sai vì vẫn là tỉ lệ người thường. Mẫu tạo hình là ảnh "Asgardians" (m. Thorhauge, 2013) người dùng gửi trong chat, chỉ học cách dựng khối, không chép nhân vật, không lưu ảnh vào repo. Màu, nét, cách vẽ và trang phục giữ nguyên như dưới.

| Luật | Niamh, học nhân vật tóc đỏ | Việt, học nhân vật tím đen có sừng |
|---|---|---|
| Đầu | Nhỏ, khoảng 1/9 chiều cao | Rất nhỏ, khoảng 1/13 |
| Khối lớn | Ngực là một khối liền, hông tròn nở đều hai bên eo | Vai và bắp tay rất to, thân đổ tam giác ngược |
| Eo | Rất nhỏ, khoảng 1/3 bề ngang hông | Nhỏ, nằm ở 45% chiều cao tính từ đỉnh đầu. Thấp hơn là trông kỳ |
| Tay chân | Tay mảnh hơn chân. Đùi thon ngay dưới hông, thuôn một mạch xuống cổ chân. Bắp chân nhỏ hơn gối, gối chỉ gợn rất nhẹ | Cẳng tay phồng một lần rồi thuôn nhanh về cổ tay. Hông rộng khoảng 22% chiều cao, từ đó hai chân thuôn gần thẳng thành một chữ V xuống cổ chân nhỏ, bắp chân không phình |
| Hông | Đo từ giữa eo ra, trái 12,6% và phải 11,2% chiều cao. Hai bên đều đổ xiên từ đai xuống, không bên nào bật ngang thành bậc hay chạy thẳng | Trái 11,8%, phải 10,7%. Hai bàn chân đứng ngay dưới eo |
| Nhịp đứng | Đai chỉ dốc nhẹ, một chân trụ gần dưới eo, chân kia thả lỏng mở ra. Hai tay không cầm gì | Đứng vững, vai gần như ngang rồi gập xuống bằng một góc rõ |

Áp cho cả hai: hông hai bên lệch nhau không quá khoảng 2% chiều cao, chấm bằng bóng đen cả người. Viền là vài đường cong dài, chỗ hai đường gặp nhau (khuỷu, eo, hông) gập thành góc nhọn nhưng đỉnh bo nhẹ. Ít nét, ít mảng: nếp vải chỉ ở khớp, đùi, bắp tay và ngực để trống. Đồ ôm theo dáng, không che eo và hông.

Lời người dùng, theo thứ tự: "đầu nhỏ, ngực và mông to, eo lại rất nhỏ, chân tay thon thuôn, tay nhỏ hơn chân", "bắp chân nhỏ hơn", đoạn gối "cong nhè nhẹ ít thôi", với Việt "eo thấp trông kỳ quá" và vai "cứng vững trãi hơn 1 xíu xiu", chân Việt "to ra thêm tí để như kiểu tam giác ngược kéo thuôn dần xuống cổ chân ấy cho nhân vật trông chắc hơn", chung cho mọi người "phần chân các nhân vật hạn chế đường cong mạnh", với móc và dây xoắn ở đai "bỏ đi", với Niamh ngoài không gian "bỏ đồng hồ và bảng điều khiển cầm tay nha" rồi muốn dáng khác, "eo dáng kỳ quá", và với hình trong trạm "mông to không đều".

Cách làm lại khi cần dáng khác:
1. `dang_moi.py` dựng khung dáng phẳng, gen bằng `--edit` với khung là ảnh đầu, bản đã vẽ là ảnh thứ hai. Tả tỉ lệ bằng chữ thì GPT kéo về người thường, có khung mới giữ được.
2. Sửa một chỗ nhỏ thì nắn bằng code, không gen lại: `sua_chan.py` bóp bắp chân Niamh, `nan_viet.py` nâng eo, làm vai có góc, nới hông, vuốt chân thành chữ V rồi dời phần dưới cho hông đều hai bên eo cho Việt, `hong_niamh.py` làm hông Niamh nở đều hai bên. Mặt và đồ nhờ vậy không trôi. Khung Niamh trong `dang_moi.py` vẫn là hông nhô một bên, gen lại từ đầu thì phải sửa khung trước.
3. Đổi tay thì vẽ tay phẳng đè lên hình đã xong rồi gen, sau đó chỉ lấy vùng tay ghép về: `tay_niamh.py khung` rồi `tay_niamh.py ghep`. Cả hình lệch dưới 1 px nên không thấy vết ghép.
4. Cuối cùng chạy `dong_mau.py` để vải trắng `#F5ECE0`, cam `#F26B1D` giống nhau giữa các hình. Hồng `#D6309B` do `sua_mau.py` giữ.

## Đặc điểm style, dùng để viết prompt và tự chấm

Nhìn trên nhân vật thật: Ankhita, Aki, Sleeper ở [trang Steam](https://store.steampowered.com/app/1578650/Citizen_Sleeper/), Yu Jin, Serafin, Laine, Nia, Juni ở [bộ ảnh phần 2 trên RPGFan](https://www.rpgfan.com/gallery/citizen-sleeper-2-starward-vector-artwork/). Họa sĩ là Guillaume Singelin.

| # | Đặc điểm | Khác file phân tích ở chỗ nào |
|---|---|---|
| 1 | Mực navy tối, không đen tuyền. Viền ngoài chỉ hơi dày hơn nét trong, rung tay, có chỗ đứt | Viền không dày như truyện tranh Mỹ. Bản thử viền dày (v2a, v2b) trông sai |
| 2 | Nếp vải nhiều nét mảnh, tỏa từ chỗ vải bị kéo, dài ngắn khác nhau | |
| 3 | Mảng trống có vài chấm, gạch ngắn, dấu x nhỏ. Đường may là nét đứt | File chưa nhắc, nhưng nhân vật nào cũng có |
| 4 | Màu phẳng, bóng là một mảng lớn có mép cứng và đổi sắc, không chỉ tối đi | |
| 5 | Vài chỗ có chuyển màu mềm trong mảng (gối, vai, mũi giày), cả hình có hạt giấy mịn | File nói gradient rất ít. Thực tế có và khá rõ |
| 6 | Màu hơi trầm, ấm, một màu nhấn đậm | |
| 7 | Mặt ít nét, mắt nhỏ, một mảng bóng cứng ngang mặt | |
| 8 | Đồ nhiều lớp có cấu tạo thật: khóa, đầu dây thừa, miếng nhãn. Chi tiết dồn ở ngực, thắt lưng, cổ tay, gối, bốt | |

## Tham chiếu đồ phi hành gia

| # | Nguồn | Học gì | Đưa vào đâu |
|---|---|---|---|
| 1 | EMU của NASA, `../style-my/phac-esa/tu-lieu/nasa-emu-bo-phan.webp` | Cách các phần nối nhau: thân trên cứng, hộp ngực, ba lô sống, vòng khớp, găng, bốt | Khung cả bộ đồ |
| 2 | [Hardspace: Shipbreaker](https://store.steampowered.com/app/1161580/) | Kính lớn, vành mũ dày có màu riêng, phụ kiện gắn ở vành | Vành mũ màu riêng, hai đèn vuông hai bên |
| 3 | [Returnal](https://store.steampowered.com/app/1649240/) | Mũ bầu trong thấy trọn mặt, màu nhấn nằm thành tấm lớn trên thân | Kính trong suốt, tấm vai ngực màu riêng |
| 4 | [Heavenly Bodies](https://store.steampowered.com/app/1138850/) | Hai phi hành gia một mẫu đồ, chỉ khác màu, nhìn xa vẫn phân biệt được | Một đồng phục, đổi màu và ký hiệu |
| 5 | [The Alters](https://store.steampowered.com/app/1601570/) | Mặt đọc rõ sau kính, vệt phản chiếu ít | Chỉ hai vệt sáng nhỏ trên kính |
| 6 | [Deliver Us The Moon](https://store.steampowered.com/app/428660/) | Số Oxy hiện ngay trên lưng, đồ trắng có mảng tối ở khớp | Đồng hồ áp ở hộp ngực, khớp vải gân navy |
| 7 | [Pinterest: space game astronaut suit character design](https://www.pinterest.com/search/pins/?q=space%20game%20astronaut%20suit%20character%20design) | Tờ đồ trắng viền cam có ba lô tách riêng, tờ cùng mẫu đồ nhiều màu | Ba lô khối hộp có nắp màu, sọc tay và đùi |
| 8 | [Frontier, truyện tranh cùng họa sĩ](https://www.gamesradar.com/frontier-is-a-stunning-new-sci-fi-graphic-novel-from-citizen-sleeper-artist-guillaume-singelin/) | Đồ bảo hộ dày nhưng nét vẫn mảnh, túi và dây có công dụng | Túi đùi. Dây an toàn đã bỏ |

Pinterest đòi đăng nhập nên chỉ xem được hàng ảnh đầu, không mở được từng ghim để lấy link riêng.

## Bộ 1: đồng phục ngoài không gian

Một mẫu cho mọi người, may theo vóc. Từ trên xuống: mũ bầu kính có vỏ trắng sau gáy và vành màu riêng, hai đèn vuông, vòng cổ kim loại, tấm vai ngực màu riêng mang ký hiệu, thân trên cứng, hộp điều khiển có đồng hồ áp nối ống về ba lô, ba lô nắp màu có đèn tròn và ăng-ten gập, khớp vải gân ở vai và khuỷu, vòng kim loại ở bắp tay, cổ tay, eo, đai, túi đùi, đệm gối, găng, bốt. Móc an toàn và dây xoắn đã bỏ theo lời người dùng.

**Giả định, chờ người dùng xác nhận:** hai người chỉ khác màu (cam `#F26B1D`, hồng tím `#D6309B`) và ký hiệu (tam giác ngược, hình thoi). Khác EMU có chủ đích: bỏ mũ trùm vải trong kính để còn thấy tóc và nhận ra mặt, thêm ống nối hộp ngực với ba lô.

## Bộ 2: đồ trong trạm

| Việt: nhiệt huyết, làm trước nghĩ sau, trực ca khu ngủ đông | Lý do |
|---|---|
| Áo khoác trực đêm chần bông trắng, lót và cổ cam, mở phanh, hơi trễ vai | Khu ngủ đông lạnh. Vớ áo khoác vào khi đã chạy |
| Áo lót navy không tay | Hay nóng người, làm việc nặng |
| Quần liền thân tuột nửa trên, buộc tay áo ngang hông | Mặc dở rồi đi luôn, không quay lại chỉnh |
| Một tay áo đẩy quá khuỷu, dây vải cam ở cổ tay | Xắn tay làm ngay. Dây vải là đồ riêng duy nhất |
| Đèn cầm tay tròn đeo chéo ngực | Đồ nghề ca đêm, nối với đèn tròn trên ba lô bộ ngoài |
| Túi đùi mở nắp, găng nhét dở | Không kiểm lại đồ |
| Bốt navy, dây thắt nút to, đế cam | Xỏ nhanh khi có báo động |

| Niamh: cẩn thận, hay lo, lên kế hoạch trước, từng bốc xếp ở bến hàng | Lý do |
|---|---|
| Bộ liền thân trắng ôm gọn, kéo khóa kín, cổ đứng hồng tím | Kín và phẳng, người tự kiềm chế |
| Áo gile bốc hàng navy, vai độn | Đồ nghề cũ, độn vai để vác thùng |
| Túi ngực cài nút, một cây bút | Mỗi thứ một chỗ |
| Thẻ tên trơn | Thói quen ở bến hàng, đúng quy |
| Đai siết vừa, hộp đựng danh sách kiểm bên hông, tay hay đặt lên nắp hộp | Lên kế hoạch trước, hay kiểm lại xem đã đóng chưa. Trái với Việt để túi mở nắp |
| Đệm gối, bốt bảo hộ lưng bắp chân, ống quần nhét gọn | Quen quỳ xếp hàng, không để vướng |

Đồng hồ cổ tay và bảng cầm tay đã bỏ. **Giả định:** người dùng bảo bỏ ở hình ngoài không gian, tôi áp luôn cho hình trong trạm vì cùng dáng cùng món. Muốn lấy lại thì dùng `niamh-trong-d4-chan.png`.

## Các bản thử

| Bản | Kết quả |
|---|---|
| `viet-ngoai-v1` | Đúng người, đúng cấu trúc. Còn giống truyện thiếu nhi: bóng nhỏ rời rạc, ít đổi sắc |
| `viet-ngoai-v2a`, `v2b` | Bóng và màu rất gần game nhưng mặt thành siêu anh hùng Mỹ, mất búi tóc, viền quá dày, đồ trắng thành xám. Loại, giữ để lấy ý ánh sáng |
| `viet-ngoai-v3a` | Sửa lại từ v1. Nét mảnh, bóng xanh tím thành mảng, mặt đúng Việt. Mẫu style cho các hình sau |
| `viet-ngoai-v3b` | Giống v3a nhưng bóng xanh teal và viền sáng xanh. Bóng nhạt nên khối yếu hơn |
| `niamh-ngoai-v1` | Đồng phục khớp với Việt, nhưng mặt vuông, da sẫm. v2 sửa riêng mặt |
| `niamh-ngoai-d7-1`, `d8-1` | Hai mức eo, hông còn lệch một bên nên không gửi người dùng |
| `niamh-ngoai-d9` | Eo 7,9% chiều cao, hông trái 12,6% và phải 10,4%. Hết gãy khúc ở eo. Thiếu năm món đồng phục |
| `niamh-ngoai-d10` | d9 vẽ thêm bằng `niamh-ngoai-d10-them.py`: dải kim loại trên thắt lưng, vòng ở khuỷu và cổ tay, mảng gân navy ở nách, miếng vai trắng, núm xám. Dáng, mặt, màu như d9 |
| `niamh-trong-v1` | Hồng ngả đỏ, miếng vá trên hộp hông mang nhầm tam giác của Việt, mặt cau. v2 sửa, nhưng hồng lại ngả tím và navy thành xám |
| `niamh-*-v3-mau` | Lấy v2 chỉnh màu bằng `sua_mau.py`, hai bộ cùng đúng `#D6309B`. Nét không đổi |
| `viet-trong-d1`, `d2` | Dáng mới theo khung. Eo ở 51%, trông thấp |
| `viet-trong-d3-nan` | d2 nâng eo lên 44,5%, vai có góc. Hông hẹp, bắp chân còn phình nên thân dưới yếu |
| `viet-trong-d4-nan`, `-mau` | d3 nới hông lên 22% chiều cao, chân thuôn thẳng theo `viet-ngoai-d5`, rồi đồng màu. Hông lệch trái 29 px so với eo |
| `viet-trong-d5-nan`, `-mau` | d4 dời hông, chân, bốt sang phải 20 px. Trái 172 px, phải 156 px |
| `niamh-trong-d1` tới `d3` | Đùi quá dày, hoặc đứng đều hai bên như cột |
| `niamh-trong-d4`, `-chan` | Hông nhô một bên. `-chan` bóp bắp chân |
| `niamh-trong-d5`, `-mau` | d4-chan đổi hai tay, bỏ đồng hồ và bảng, thêm vạch hồng ở tay xa cho đều hai bên. Hông trái 240 px, phải khoảng 100 px, bị chê |
| `niamh-trong-d6`, `-mau` | d5 nắn bằng code: trái 181 px, phải 161 px, tổng bề ngang giữ gần như cũ. Đai bớt dốc, chân phải dời ra 13 tới 21 px |

Rút ra cho prompt: xin "bóng mạnh, truyện tranh người lớn" thì GPT đổi luôn mặt người. Phải gắn lại ảnh mốc và tả riêng khuôn mặt, tóc trong mỗi lượt đổi style. Màu nhấn lệch thì sửa bằng code, đừng gen lại, vì mỗi lượt gen kéo lệch sang màu khác.

## Chỗ còn lỗi

- Việt trong trạm: hoa văn chần bông ở ngực áo bên phải ảnh mờ, dây giày thắt nơ hơi gọn so với tính vội.
- Niamh trong trạm: mặt nghiêng về buồn hơn là lo, mày trong hơi nhướng.
- Niamh ngoài không gian: so với Việt còn thiếu khoen kim loại ở dây gối và thanh kim loại ở đầu dây túi.
- Việt ngoài không gian: ống ở hộp ngực cắm vào mặt trước ngực thay vì luồn dưới nách, viền mũ có vài chỗ khuyết nhỏ.
- Cỡ 140 px: mặt hai người chỉ còn là mảng, nhận ra nhau nhờ dáng, tóc và màu.
- Mới có một góc nhìn, chưa kiểm góc từ trên xuống của game. Chưa qua art-critic.

## Điểm đang lệch, cần người dùng quyết

| # | Lệch với | Đang làm theo |
|---|---|---|
| 1 | `art-style-chung.md` của style1v1 cấm hạt và texture | Có nét mực và hạt giấy, vì đó là chất của Citizen Sleeper. Nếu chọn hướng này phải sửa luật và chuyển style cả quái, vật phẩm, UI |
| 2 | Chốt 2026-12-02: trang phục luôn sạch. Citizen Sleeper có đồ cũ, vá | Vẽ sạch, chất cũ chỉ bằng nếp vải và nét |
| 3 | GDD: mỗi người một kiểu mũ và bình Oxy | Một đồng phục chung theo lời người dùng |
| 4 | GDD: ký hiệu Việt hình tròn | Tam giác ngược theo ảnh mốc |
| 5 | Chốt 2026-12-02: đồ trong trạm của Niamh có một chỗ hở (khe ngực hoặc hai bên hông) | Vẽ kín, vì yêu cầu mới là mặc theo tính cách, mà Niamh cẩn thận và hay lo |
| 6 | Hồng của Niamh: ảnh mốc đo ra `#FC2977`, mã ghi trong tài liệu là `#D6309B`, tím hơn thấy rõ trên tờ so sánh | Theo mã `#D6309B`. Muốn theo ảnh mốc thì đổi `DICH` trong `sua_mau.py` rồi chạy lại, không phải gen |
