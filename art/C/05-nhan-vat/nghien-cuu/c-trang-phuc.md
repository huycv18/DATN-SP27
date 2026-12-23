# Nhóm C: trang phục Nguyễn Việt và Niamh Doyle

Ngày 2026-12-02. Vai art-concept, nhóm nghiên cứu C. Chỉ phân tích chữ, không vẽ. Ảnh đã xem (bản duyệt): `style-ref-anime/dan-4-pc-v6-1.png`, `v6-k08/do-tram-v2-1.png`, `v6-k08/turnaround-viet-v1-1.png`, `v6-k08/turnaround-niamh-v3b-1.png`. Hướng của artist, trình Lead sau.

**Kết luận**
1. Đồ trạm là một bộ đồng phục kíp chung (coverall IVA) cho cả hai, chỉ khác màu slot, ký hiệu và tóc. Đúng với GDD "bốn PC ngang nhau về luật" (`ho-so-nhan-vat.md` 2b.1), nhưng nền trắng hiện tại `#F8F0EC` rất gần trắng xương `#EDEBE0` của The Wardens, cần đo lại.
2. Bộ đồ ngoài đọc ở top-down 45 chủ yếu bằng đỉnh mũ, vai và bình Oxy. Hai thứ GDD dùng để tách Niamh khỏi Việt khi tô đen (mũ đáy phẳng kính vát, bình trụ nghiêng) hiện đang bị mất: mũ dùng chung mẫu tròn của Việt, bình bị tóc che.
3. Ba lỗi còn lại sửa được không cần đổi luật: ký hiệu slot đặt cả hai vai, tóc Niamh vào trong mũ khi mặc bộ đồ ngoài, mũ Niamh theo GDD. Riêng CHR-PART cần GDM làm rõ số biến thể vì bình Oxy khác hình theo preset.

## 1. Nguồn GDD dùng trong file này

| Mã | Nội dung | File, mục |
|---|---|---|
| G1 | Silhouette: mỗi nhân vật ít nhất hai đặc điểm nhận ra khi tô đen (mũ, tỉ lệ thân, đồ sau lưng, phụ kiện) | `ho-so-nhan-vat.md` mục 2 luật 2 |
| G2 | Màu slot cố định: ○ cam `#F26B1D`, ◇ hồng tím `#D6309B`, hiện trên HUD và ping kèm hình | `ho-so-nhan-vat.md` mục 2 luật 6 |
| G3 | Bộ đồ lắp mảnh theo 5 trục, mỗi bậc là một biến thể mảnh | `ho-so-nhan-vat.md` mục 2 luật 5 |
| G4 | Việt: mũ tròn có ăng-ten chữ L bên phải, vai tròn, bình Oxy vuông ngang rộng sau lưng, găng dày, bộ đồ cam xám than, đai dụng cụ chéo ngực, tóc búi gọn dưới mũ | `ho-so-nhan-vat.md` 2b.1 bảng PC |
| G5 | Niamh: mũ đáy phẳng kính vát góc, bình Oxy nghiêng trên vai, túi dụng cụ hông, bộ đồ hồng tím và xám, tóc đuôi thấp gọn trong mũ | `ho-so-nhan-vat.md` 2b.1 bảng PC |
| G6 | Trong trạm: không mặc bộ đồ ngoài, đồ trạm xám than, mảng slot ở vai và ống tay | `ho-so-nhan-vat.md` 2b.1 đoạn "Trong trạm" |
| G7 | Ngoại hình chỉ là hình, không chi tiết nào gợi vai gameplay. Bốn PC chung rig, chỉ số, kỹ năng | `ho-so-nhan-vat.md` 2b.1 |
| G8 | Biến thể: bình Oxy 5 (một bình nhỏ tới ba bình ghép), vỏ 4 (vải trơn tới giáp dày), bộ đẩy 4 (một vòi tới hai vòi lớn), túi 5 (túi nhỏ tới túi lớn buộc ngoài), đai 3 (3, 4, 5 ô). MVP 9 biến thể | `ho-so-nhan-vat.md` mục 7 bảng biến thể và dòng CHR-PART |
| G9 | Vỏ cấp cao không đổi màu slot, chỉ thêm tấm giáp xám. Nền tối trùng áo xám đen thì viền sáng 2 điểm ảnh | `ho-so-nhan-vat.md` mục 4 |
| G10 | Oxy là thời gian và máu, hao theo giây, không hồi miễn phí | `nguoi-choi.md` tóm tắt và 2.3 |
| G11 | Đai dụng cụ 3, 4, 5 ô, chỉ đổi dụng cụ ở trạm, dụng cụ không mất khi bị kéo về | `nguoi-choi.md` 2.4 điểm 7, 2.6 |
| G12 | Nâng cấp mua một lần cho cả nhóm, mọi bộ đồ lên cùng lúc. Bảng T-OXY 330 tới 1000, T-VO, T-DAY, T-TUI, T-DUNGCU | `nguoi-choi.md` 2.6 |
| G13 | Phản hồi: Bay thì bộ đẩy phụt ngược hướng, Túi nặng thì bộ đẩy phụt lớn hơn và nhân vật cúi | `nguoi-choi.md` mục game feel |
| G14 | Idle Niamh: liếc đồng hồ Oxy, gãi gáy, xoay vai | `ho-so-nhan-vat.md` mục 7 bảng idle |
| D1 | Đồ trạm nền trắng, màu slot nhiều hơn. Trắng xương `#EDEBE0` dành cho The Wardens, dùng trắng khác sắc độ | `art/production/DECISIONS.md` 2026-12-02 |
| D2 | Trang phục luôn sạch, không vá, không bẩn | `art/production/DECISIONS.md` 2026-12-02 |
| A1 | Cỡ trong game: nhân vật cao 108 px, chi tiết nhỏ nhất 4 px, mũ, bình Oxy, bộ đẩy cường điệu để đọc ở cỡ nhỏ | `art-style-chung.md` mục 2 |
| A2 | Mỗi thứ gameplay một màu cố định. Tách bằng độ sáng trước, màu sau | `art-style-chung.md` mục 3 |

## 2. Đồ trong trạm

| Bộ phận | Việt | Niamh | Lý do | Nguồn hoặc ĐỀ XUẤT |
|---|---|---|---|---|
| Kiểu đồ | Coverall liền một mảnh, cổ bẻ, khóa giữa | Giống Việt | Chức năng: một bộ đồng phục kíp vận hành, mặc nhanh, không vạt bay khi làm việc. Nhân vật: cả bốn là kíp, không ai là chuyên gia, nên không cắt may riêng theo nghề | Ảnh `do-tram-v2`. Vai "kíp vận hành trạm" ở G7 |
| Chất liệu | Vải dệt dày vừa, phẳng, nếp gấp ít | Giống Việt | Vải thường cho môi trường có khí, không cần lớp chịu áp. Tô phẳng một tông bóng theo style v6 | ĐỀ XUẤT. Style ở DECISIONS 2026-12-02 dòng v6 |
| Nền | Trắng ấm, đo được `#F8F0EC` | Giống Việt | (1) Tách nhanh "trong trạm" với "ngoài trạm": bộ đồ ngoài tối và nhiều mảng, đồ trạm sáng và trơn, nhìn một giây biết đang ở đâu. (2) Nền trắng nhận màu đèn cam của trạm, nên đồ trạm mang luôn không khí "nhà". (3) Màu slot trên nền trắng có tương phản độ sáng cao nhất, bù cho việc trong trạm không có mũ và bình để tách người. (4) Sạch theo D2, trạm là chỗ an toàn | Người dùng chốt D1, D2. Lý do (1) tới (4) là ĐỀ XUẤT. GDD G6 ghi xám than, GDD phải sửa |
| Rủi ro nền trắng | Như bên | Như bên | `#F8F0EC` chỉ chênh vài bậc sáng với trắng xương `#EDEBE0` của The Wardens. Dưới đèn cam của trạm hai màu gần như trùng. Người vớt Seed Station cũng mặc xám nhạt (`ho-so-nhan-vat.md` 2b.2) | ĐỀ XUẤT: ngả trắng sang lạnh nhẹ (ví dụ trắng xám xanh) để khác hướng hue với trắng xương ngả vàng, chạy `kiem-mau.py` với `#EDEBE0` và màu áo Linh trước khi chốt |
| Màu slot ở đâu | Cam: vai và tay áo (raglan), cổ áo, đường giữa thân, đai eo, sọc ngoài ống quần, cổ tay, đế giày | Hồng tím, cùng vị trí | Vai là chỗ top-down 45 thấy nhiều nhất (A1), nên mảng lớn đặt ở vai. Sọc ống quần và đế giày lộ khi đi bộ 8 hướng. Đường giữa thân và đai eo giữ màu slot khi nhân vật quay xuống và tay che vai | Vị trí: ảnh `do-tram-v2`, ghi ở `v6-k08/ghi-chu.md` mục Chỗ khác GDD. Lý do đọc top-down là ĐỀ XUẤT |
| Tỉ lệ màu slot | Khoảng một phần ba bề mặt | Như Việt | GDD G2 không đặt tỉ lệ cho đồ trạm, chỉ đặt nhấn từ 70% cho bộ đồ ngoài (`ho-so-nhan-vat.md` mục 2 luật 3) | Ước bằng mắt, chưa đo. ĐỀ XUẤT đo bằng máy |
| Ký hiệu slot | ○ trắng trên vai một bên | ◇ trắng trên vai một bên | GDD chỉ bắt ký hiệu trên HUD và ping (G2), trên áo là thêm. Ở 108 px ký hiệu chỉ khoảng 5 tới 8 px, sát ngưỡng 4 px (A1) | Ảnh. Cách sửa ở mục 5 |
| Túi | Hai túi ngực nắp, hai túi hộp ngoài đùi | Giống Việt | Đồ bay trong tàu thật phủ túi và khóa dán để đồ không trôi đi (NASA). Ở top-down túi gần như không đọc được, giữ cho cận cảnh và biểu cảm | Tham chiếu mục 4. Ở game: trang trí |
| Giày | Bốt cổ ngắn trắng, đế dày màu slot | Như Việt, hồng tím | Đế dày gợi đế bám sàn kim loại. Đế màu slot lộ khi bước, thêm một điểm nhận slot ở chân | Ảnh. Lý do là ĐỀ XUẤT |
| Găng | Không | Không | Trong trạm không cần, tay trần cho cử chỉ và biểu cảm. Đúng với ghi chú turnaround | `v6-k08/ghi-chu.md` |
| Phụ kiện | Không | Không | Đồ trạm giữ trơn để phân biệt với bộ đồ ngoài | Ảnh |
| Khác nhau giữa hai người | Tóc đen búi thấp, áo lót tối lộ ở cổ | Tóc nâu đỏ dài buông có mái | Đồ giống hệt nên khi tô đen chỉ còn tóc và dáng tách hai người. Trong trạm có mặt và màu slot nên vẫn đủ | Ảnh. Tóc thuộc nhóm B |
| Khác nhau thêm (tùy chọn) | Tay áo xắn một nấc khi làm việc | Túi dụng cụ nhỏ ở hông, nối với "túi dụng cụ thường đeo hông" ở G5 | Gợi tính cách mà không gợi vai gameplay (G7): Việt hăng hái lao vào việc, Niamh tính trước, mang đồ theo | ĐỀ XUẤT. Hỏi người dùng (câu 2) |

## 3. Bộ đồ ngoài trạm

Cỡ trong game 108 px. Ở top-down 45 độ, thứ thấy nhiều nhất theo thứ tự: đỉnh mũ, hai vai, bình Oxy và bộ đẩy sau lưng (khi bay lên), ngực và đai (khi bay xuống). Chân và giày ít thấy.

| Bộ phận | Việt | Niamh | Lý do | Nguồn hoặc ĐỀ XUẤT | Đọc ở top-down 45 |
|---|---|---|---|---|---|
| Màu nền bộ đồ | Cam, đen than, kem | Hồng tím, xám nhạt, đen than | Nhấn slot lớn để đọc co-op trên nền không gian tối | G4, G5, luật 3 mục 2. Ảnh khớp | Tốt. Mảng cam và hồng tím trên vai là thứ to nhất |
| Mũ | Tròn kính trong, ăng-ten chữ L bên phải. Bản K16 ăng-ten còn thẳng | Bản idle dùng mẫu tròn của Việt đổi màu, bỏ ăng-ten. GDD: đáy phẳng, kính vát góc | Đỉnh mũ là hình to nhất nhìn từ trên. Mũ khác hình là cách rẻ nhất để đạt G1. Mũ vát góc khớp khối tam giác của Niamh, mũ tròn khớp khối tròn của Việt | G4, G5. Lệch ở `v6-k08/ghi-chu.md` và `v6-k16/ghi-chu.md` | Rất tốt nếu theo GDD. Hiện hai mũ chỉ khác ăng-ten, ăng-ten mảnh dễ dưới 4 px |
| Bình Oxy | Một khối vuông ngang rộng giữa lưng, có sọc cảnh báo | Một bình trụ nghiêng vắt trên vai phải | Oxy là đồng hồ chuyến đi và máu (G10), nên bình là đồ vật quan trọng nhất trên người, phải to và thấy rõ. Bình vuông đặt giữa lưng cho dáng chuẩn, vững của Việt. Bình trụ trên vai tạo nét chéo bất đối xứng cho dáng tam giác của Niamh | G4, G5, A1 | Việt tốt ở 3/4, nghiêng, sau. Niamh tốt ở chính diện và 3/4, kém ở nghiêng và sau vì tóc che (mục 5) |
| Đồng hồ Oxy | Chưa có | Màn tròn nhỏ ở cẳng tay trái (bản idle) | Thật: chỉ số bộ đồ EMU nằm ở hộp ngực, sách kiểm buộc cổ tay. Game: GDD chỉ có "liếc đồng hồ Oxy" trong idle Niamh (G14). Rig chung nên nếu một người có thì mọi người có | Chi tiết là art tự đặt (`v6-k08/ghi-chu.md`). ĐỀ XUẤT: cả hai cùng đeo ở cẳng tay trái, chỉ Niamh có clip liếc | Không đọc được (dưới 4 px). Chỉ dùng cho idle và cận cảnh, thanh Oxy ở HUD lo phần gameplay |
| Báo Oxy trên bình | Không | Không | Một dải sáng trên bình tụt theo Oxy giúp đồng đội thấy ai sắp ngạt mà không nhìn HUD, hợp với Chia Oxy co-op | ĐỀ XUẤT, cần gd-ux và GDM. Màu phải tránh 4 slot, cam báo đòn `#FFB020`, xanh ngọc Driftlife | Tốt nếu dải dài trên đỉnh bình |
| Bộ đẩy | Bậc 0 một vòi nhỏ, bậc 1 hai vòi lớn đầu sáng, gắn dưới bình | Chưa vẽ riêng. Lưng Niamh trống vì bình ở vai | Bộ đẩy là chỗ phát phản hồi bay, hãm, túi nặng (G13), nên phải nằm ở lưng hoặc hông nơi luồng phụt thấy được từ trên | Mảnh Việt ở `v6-k08/ghi-chu.md`. Niamh: ĐỀ XUẤT gắn bộ đẩy dẹt giữa lưng ngang thắt lưng, không chồng lên bình | Hình bộ đẩy kém, luồng phụt VFX tốt. Đọc bậc chủ yếu bằng VFX |
| Túi đồ | Bậc 0 túi nhỏ ở hông, bậc 1 túi lớn buộc ngoài | Chưa có mảnh riêng | Túi là cầu nối ngoài với trạm (P2 ở `nguoi-choi.md`). To lên theo bậc để người chơi thấy nâng cấp | G8, mảnh ở `v6-k08/ghi-chu.md` | Bậc 1 đọc được nếu nhô khỏi hông. Bậc 0 gần như không |
| Đai dụng cụ | Dây chéo ngực có khóa vàng, đai hông đeo dụng cụ nhỏ, bậc 0 3 ô, bậc 1 4 ô | Dây chéo ngực, túi dụng cụ hông có bút màu | Số ô là số dụng cụ mang được (G11). GDD đặt "đai chéo ngực" là dấu riêng của Việt, "túi dụng cụ hông" là dấu riêng của Niamh | G4, G5, G11. Ảnh: Niamh cũng có dây chéo ngực, làm mờ khác biệt | Dây chéo ngực đọc tốt khi quay xuống. Ô trên đai hông dưới 4 px. ĐỀ XUẤT mỗi ô là một mẩu màu theo màu dụng cụ K16, ô trống thì xám |
| Dụng cụ K16 trên đai | Chưa thấy rõ dụng cụ nào trên đai | Như Việt | Dụng cụ K16 to (Dụng cụ khai thác cầm 2 tay, Lao từ dài nhất), không đeo hết lên đai hông được | `v6-k16/ghi-chu.md`. ĐỀ XUẤT: chỉ món đang cầm vẽ trên tay, đai chỉ hiện ô có màu | Món cầm tay đọc tốt, đai không |
| Vỏ bộ đồ | Cấp 0, vải có tấm đệm gối và vai | Cấp 0, đệm gối | Cấp cao chỉ thêm tấm giáp xám, không đổi màu slot (G9). Nếu cấp 0 đã có đệm cứng thì cấp 1 tới 3 khó tăng tiếp | G8, G9. Tấm đệm ở cấp 0 là ảnh tự thêm, ĐỀ XUẤT giữ cấp 0 mềm hơn, để giáp cho cấp sau | Cấp 1 tới 3 đọc ở vai, nên tấm giáp vai là chỗ đặt đầu tiên |
| Găng | Dày, đen | Đen, mảnh hơn | Găng dày là dấu của Việt (G4) | G4 | Không đọc ở cỡ game |
| Cổ áo, vòng mũ | Vòng cổ cao cứng | Như Việt | Vòng nối mũ kín khí | Ảnh. Cấu trúc từ EMU (mục 4) | Kém, mũ che |
| Bốt | Cao, đế dày, mũi kem | Cao, kem, sọc hồng tím | Chân ít thấy từ trên, giữ đơn giản | Ảnh | Kém |
| Đồ trạm bên trong | Không thấy | Không thấy | Thật: dưới bộ EMU là lớp lót làm mát LCVG ôm sát, không phải đồ làm việc thường. Game: bộ đồ ngoài là thay skin toàn bộ ở cửa khí, không cần vẽ lớp trong | ĐỀ XUẤT: không vẽ đồ trạm lộ ra ở cổ hay cổ tay bộ đồ ngoài. Đồ trạm cởi ở cửa khí, giải thích bằng clip thay đồ nếu cần | Không liên quan |

### CHR-PART và hình bình theo preset

GDD đếm 9 biến thể MVP (G8), như thể mảnh dùng chung mọi preset. Nhưng G4, G5 cho mỗi preset một hình bình riêng (vuông, trụ nghiêng, thùng dọc, balo tròn). Nếu bình khác theo preset thì bình MVP là 2 bậc x 2 preset = 4 hình, và bộ đẩy của Niamh phải dời chỗ. Tờ mảnh bộ đồ hiện chỉ vẽ cho Việt. GDM cần ghi rõ: bình (và có thể túi) là mảnh riêng preset, còn bộ đẩy, đai, vỏ là mảnh chung. ĐỀ XUẤT cho Niamh bậc 1: hai bình trụ bó song song cùng nghiêng trên vai, giữ đúng nét chéo.

## 4. Tham chiếu thực tế (lấy cấu trúc và lý do, không chép thiết kế)

| Tham chiếu | Cấu trúc, lý do | Dùng cho | Link |
|---|---|---|---|
| LCVG, lớp lót làm mát | Đồ ôm sát dệt ống nước làm mát, có ống hút khí ẩm từ tay chân. Mặc dưới bộ đồ áp suất khi ra ngoài | Lý do không mặc đồ trạm bên trong bộ đồ ngoài. Nếu cần lộ lớp trong thì là lớp ôm mỏng, không phải coverall | [NASA NTRS 20160005252](https://ntrs.nasa.gov/api/citations/20160005252/downloads/20160005252.pdf), [NASA NTRS 20100009654](https://ntrs.nasa.gov/citations/20100009654) |
| Đồ trong tàu IVA | Quần áo có nhiều túi và khóa dán để giữ đồ khỏi trôi. Thời Skylab áo khoác đặt túi, khóa kéo, khóa dán ở chỗ có tính toán | Túi ngực, túi đùi của đồ trạm có lý do | [NASA archive, Space wear](https://webarchive.library.unt.edu/eot2008/20090117082742/http:/spaceflight.nasa.gov/living/spacewear/index.html), [Smithsonian, Skylab 2 jacket](https://www.airandspace.si.edu/es/collection-objects/jacket-skylab-2-kerwin/nasm_A19772817000) |
| EMU | Hộp hiển thị và điều khiển ở ngực, sách kiểm buộc cổ tay, gương cổ tay để đọc hộp ngực, đèn hai bên mũ, SAFER là balo đẩy nhỏ gắn bộ đồ để quay về khi gặp sự cố | Đồng hồ Oxy ở cổ tay có cơ sở. Bộ đẩy gắn liền balo sống. Đèn mũ là chi tiết có thể dùng để tạo vũng sáng | [NASA, EMU](https://www.nasa.gov/wp-content/uploads/2009/07/188963main_extravehicular_mobility_unit.pdf), [NASA, EMU Hardware Data Book](https://www.nasa.gov/wp-content/uploads/2017/02/esoc-13_rev._v_emu_hardware_data_book_jsc-e-daa-tn55224.pdf), [NASA, Spacewalk spacesuit basics](https://www.nasa.gov/centers-and-facilities/johnson/spacewalk-spacesuit-basics/) |
| xEMU | Thân trên cứng có cửa vào phía sau, hệ thống sống nằm trong thân và cửa sau | Bình Oxy và hệ thống sống gắn vào lưng là hợp lý, không phải balo đeo rời | [NASA NTRS 20205010193](https://ntrs.nasa.gov/citations/20205010193), [NASA NTRS xEMU thermal vac](https://ntrs.nasa.gov/api/citations/20240000686/downloads/xEMU%20Thermal%20Vac%20Overview%20Final%202%20-2024-75.pdf) |
| Sokol | Đồ chịu áp khi phóng và về, chống mất áp đột ngột, may đo từng người | Lý do có hai bộ: đồ trạm để làm việc, bộ đồ ngoài là đồ bảo hộ chỉ mặc khi cần | [ESA, Samantha's Sokol suit](https://www.esa.int/ESA_Multimedia/Images/2014/11/Samantha_s_Sokol_suit), [ESA, Sokol so cool](https://www.esa.int/ESA_Multimedia/Images/2017/07/Sokol_so_cool) |
| Đồ nhân viên trạm | Trên ISS phi hành đoàn chủ yếu mặc đồ thường có túi khóa dán, không có đồng phục coverall chung | Coverall trắng của game là lựa chọn phong cách (kíp đồng phục), không phải bắt chước thực tế. Ghi để không ai nói "NASA mặc vậy" | [NASA archive, Space wear](https://webarchive.library.unt.edu/eot2008/20090117082742/http:/spaceflight.nasa.gov/living/spacewear/index.html) |

## 5. Lỗi còn lại và cách sửa

| Lỗi | Nguồn | Vì sao là lỗi | Cách sửa (ĐỀ XUẤT) |
|---|---|---|---|
| Ký hiệu slot ở góc nghiêng: ký hiệu hiện trên vai đang thấy, trong khi chính diện đặt ở vai bên kia | `v6-k08/ghi-chu.md` mục turnaround | Dev ghép sprite theo hướng sẽ thấy ký hiệu nhảy vai. Top-down 45 lật trái phải cho hướng ngang, nên ký hiệu một bên sẽ đổi vai khi lật | Đặt ký hiệu ở **cả hai vai**. Lật sprite không sai, mọi góc đều thấy một ký hiệu. Thêm một ký hiệu ở đỉnh bình Oxy hoặc giữa lưng cho hướng sau. Rẻ hơn vẽ riêng từng hướng |
| Ký hiệu nhỏ ở cỡ game | A1, đo ước 5 tới 8 px ở 108 px | Sát ngưỡng 4 px, nét trong ký hiệu thành nhiễu | Trên người chỉ cần mảng màu slot. Ký hiệu trên áo giữ cho cận cảnh. Ký hiệu cho gameplay để HUD, ping, tên trên đầu (G2) |
| Mũ Niamh khác GDD (mũ tròn của Việt bỏ ăng-ten) | `v6-k08/ghi-chu.md` mục Chỗ khác GDD | Mất một trong hai đặc điểm G1 ở đỉnh mũ, chỗ thấy nhiều nhất từ trên. Hai mũ chỉ khác ăng-ten mảnh | Vẽ mũ Niamh theo G5: đáy phẳng, kính vát góc, nhìn từ trên thành hình thang hoặc lục giác dẹt. Kiểm bằng tô đen hai đỉnh mũ cạnh nhau ở 108 px. Việt làm ăng-ten chữ L dày ít nhất 4 px |
| Bình Oxy Niamh bị tóc che ở góc nghiêng và sau | `v6-k08/ghi-chu.md`, DECISIONS 2026-12-02 dòng K08 | Bình là đồ vật gameplay quan trọng nhất (G10). Tóc dài buông ngoài mũ kín cũng vô lý, chính ghi chú đã nêu | Khi mặc bộ đồ ngoài và đội mũ: tóc gom vào trong mũ (khớp G5 "tóc gọn trong mũ"), bình lộ hoàn toàn. Tóc buông chỉ ở trạm. Turnaround hàng đồ ngoài không mũ thì vẽ thêm một tờ có mũ, hoặc vén tóc sang vai trái. Phần hình tóc để nhóm B quyết |
| Niamh có dây chéo ngực như Việt | Ảnh `dan-4-pc-v6`, turnaround Niamh | Dây chéo ngực là dấu của Việt (G4). Hai người cùng dây thì giảm khác biệt khi quay xuống | Niamh chỉ giữ dây giữ bình trên vai và túi dụng cụ hông. Dây chéo ngực để riêng Việt |
| Đồng hồ Oxy chỉ có ở Niamh | `v6-k08/ghi-chu.md` | Rig chung, mảnh chung (G7), không nên có đồ chức năng riêng một người | Cả hai đeo, chỉ khác clip idle |
| Trắng đồ trạm gần trắng xương Wardens | Đo `#F8F0EC` so `#EDEBE0` | D1 đã cảnh báo | Đo lại bằng `kiem-mau.py`, ngả trắng sang lạnh nhẹ nếu dưới ngưỡng |

## 6. Câu hỏi cần người dùng chốt

1. Mũ Niamh: theo GDD (đáy phẳng, kính vát góc) hay giữ mũ tròn của Việt không ăng-ten? Nghiêng về GDD vì đỉnh mũ là thứ đọc được nhiều nhất từ trên.
2. Đồ trạm hai người giữ giống hệt (đồng phục kíp), hay thêm một khác biệt nhỏ (Việt xắn tay áo, Niamh túi dụng cụ hông)? Nghiêng về thêm túi hông cho Niamh, nối với bộ đồ ngoài.
3. Ký hiệu slot đặt cả hai vai cộng đỉnh bình, thay cho một vai như hiện tại? Nghiêng về có.
4. Tóc Niamh khi đội mũ ngoài không gian: gom vào trong mũ (GDD, bình lộ rõ) hay vẫn buông ngoài (ý hiện tại)? Nghiêng về gom vào trong mũ.
5. Có muốn dải báo Oxy trên bình (đồng đội thấy ai sắp ngạt) không? Nếu có thì Art Leader chuyển GDM và gd-ux vì chạm UI và luật đọc co-op.
