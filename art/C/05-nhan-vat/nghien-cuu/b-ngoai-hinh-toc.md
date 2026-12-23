# Nhóm B: ngoại hình và tóc của Nguyễn Việt và Niamh Doyle

Ngày 2026-12-02. Vai: Concept Artist (nhóm nghiên cứu B). Chỉ phân tích, không vẽ, không sửa GDD. Phần lý do tồn tại, cốt truyện thuộc nhóm A, trang phục thuộc nhóm C.

## Kết luận

1. Bản v6 đã duyệt khớp GDD ở màu tóc, màu da, nét mặt và thứ tự chiều cao, nhưng lệch ba chỗ lớn: tỉ lệ khoảng 6,5 đến 7 đầu (GDD khoảng 5,5), tóc Niamh buông dài tới hông (GDD đuôi thấp gọn), và màu tóc Niamh đo ra quá gần cam slot 1 của Việt (trượt luật 12 của GDD).
2. Ở cỡ trong game (108 px mỗi u), mặt, mắt và tàn nhang dưới ngưỡng 4 px nên không đọc được. Thứ đọc được từ trên xuống là khối tóc trong trạm và hình mũ, bình Oxy ngoài không gian. Búi tóc Việt chỉ khoảng 7 px, mất khi camera co-op lùi xa.
3. Tóc trong mũ: chọn phương án A (tóc gọn hoàn toàn trong mũ, thấy qua kính chỉ mái và lọn mặt), ngoài không gian nhận nhau bằng mũ và bình theo GDD. Trong trạm ĐỀ XUẤT Niamh buộc đuôi thấp dài để vừa khớp GDD vừa giữ khối tóc dài của v6.

## Nguồn và cách đo

| Viết tắt | File |
|---|---|
| HS | `projects/game-moi/gdd/he-thong/ho-so-nhan-vat.md` (gốc repo) |
| CT | `projects/game-moi/gdd/he-thong/cot-truyen.md` (gốc repo) |
| ASC | `art/art-style-chung.md` |
| BR | `art/C/05-nhan-vat/brief-ve-nhan-vat-chinh.md` (viết cho đội hình cũ Noor, Tariq, chỉ lấy số kỹ thuật) |
| GC | `art/C/05-nhan-vat/v6-k08/ghi-chu.md` |
| DG | `art/C/05-nhan-vat/doi-chieu-gdd.md` (đối chiếu bản 6 cũ, đội hình cũ, chỉ lấy luật kỹ thuật) |
| Ảnh v6 | `dan-4-pc-v6-1.png`, `turnaround-viet-v1-1.png`, `turnaround-niamh-v3b-1.png`, `do-tram-v2-1.png`, `bieu-cam-v2-1.png` (người dùng duyệt 2026-12-02, GC dòng 3) |

Số đo trên ảnh: màu lấy mẫu bằng PIL trên turnaround (pixel cụ thể, HSV). Chiều cao và số đầu đo bằng mắt trên ảnh, sai số khoảng 5%. Quy đổi sang cỡ trong game dùng 108 px mỗi u (HS mục 2 luật 1), 60 px mỗi u khi camera co-op lùi xa nhất (BR dòng 27, DG dòng 26), ngưỡng chi tiết 4 px (HS mục 5, ASC mục 2).

| Đo | Việt | Niamh | Ghi chú |
|---|---|---|---|
| Tóc (mẫu màu) | `#484243` H350 S8 V28 | `#DA6B4D` H13 S64 V85 | Turnaround, góc sau |
| Da (mẫu màu, vùng sáng) | `#FEC49E` H23 S37 V99 | `#FCC3AB` H17 S32 V98 | Gần như trùng |
| Cam slot 1 `#F26B1D` | H21 S88 V94 | | HS mục 2 luật 6 |
| Tóc Niamh so với cam slot 1 | | Chênh H 8, S 24, V 9 | Luật 12 cần một trục từ 25. Trượt cả ba |
| Số đầu (ước) | khoảng 6,9 | khoảng 6,4 | GDD khoảng 5,5 (HS 2b.1) |
| Chiều cao Niamh so với Việt (ước) | 1,00 | 0,93 đến 0,96 | GDD 0,98 (HS 2b.1). Đo trên `dan-4-pc-v6` và `do-tram-v2` |
| Đầu ở 108 px mỗi u (ước) | khoảng 16 px | khoảng 17 px | Không mũ |
| Búi tóc Việt | khoảng 7 px ở 108, 4 px ở 60 | | Bề rộng búi khoảng 6% chiều cao |
| Khối tóc Niamh nhìn sau | rộng khoảng 23 px, dài khoảng 49 px ở 108 | | Tóc tới hông |

## 1. Nguyễn Việt (PC-1)

| Hạng mục | GDD | Bản v6 | Lý do | Đọc ở top-down 45 | Đề xuất |
|---|---|---|---|---|---|
| Quốc gia, tuổi | Việt Nam, nam, khoảng 29 (HS 2b.1 bảng Nhân dạng, CT 2.6) | Nét mặt trẻ, đọc như đầu 20 | GDD: nam chính người Việt Nam (HS 2b.1, GD-079) | Tuổi không đọc được ở sprite, chỉ ở chân dung | ĐỀ XUẤT: chân dung thêm một nét tuổi nhẹ (gò má rõ hơn, cằm vuông hơn chút), không đổi style |
| Khuôn mặt | Mắt sáng và thẳng, cười nửa miệng, cằm hơi ngẩng (HS 2b.1, CT 2.6) | Mặt trái xoan thon, cằm nhọn vừa, cười nửa miệng ở ô Normal, cằm ngẩng ở `dan-4` | Khớp vai Người truyền lửa: hăng, lạc quan lì (CT 2.6) | Mặt khoảng 16 px, miệng 1 đến 2 px. Không đọc. Dáng cằm ngẩng đọc qua góc đầu | Giữ. Biểu cảm chỉ diễn ở chân dung và qua kính mũ cận cảnh |
| Mắt | Không ghi màu. "Mắt sáng và thẳng" | Nâu, mắt anime cỡ lớn, nhìn thẳng, cùng cấu trúc mắt với Niamh | Không khuôn mẫu: không vẽ mắt híp hay xếch để gợi châu Á, dùng cùng hệ mắt của cả dàn. Đây là điểm v6 làm đúng | Khoảng 2 đến 3 px, không đọc | Giữ. Ghi thành luật: nguồn gốc dân tộc không thể hiện bằng biến dạng mắt |
| Da | Sáng ngả vàng nhạt (HS 2b.1) | `#FEC49E` H23 S37, gần trùng da Niamh `#FCC3AB` H17 S32 | GDD muốn khác Niamh nhẹ | Vùng da nhỏ, ảnh hưởng thấp | ĐỀ XUẤT: đẩy da Việt ấm hơn vài độ hue (khoảng H26 đến 28, S giữ), vẫn sáng như GDD. Không tô vàng rõ để tránh khuôn mẫu màu da |
| Tỉ lệ cơ thể | Khoảng 5,5 đầu, thân gọn khỏe, mọi hệ số preset 1,0 (HS 2b.1 bảng Tỉ lệ preset) | Khoảng 6,9 đầu, thân thon, vai vừa | Việt là mốc chuẩn của dàn | Đầu nhỏ làm khối tóc và mũ nhỏ đi, khó đọc | ĐỀ XUẤT: sprite trong game phóng đầu 1,15 lần (trong khoảng 0,8 đến 1,25 của HS mục 2 luật 4), chân dung giữ tỉ lệ v6. Cần người dùng chốt (câu hỏi 1) |
| Chiều cao | 1,0 u, mốc (HS 2b.1) | Cao hơn Niamh rõ hơn GDD | | 108 px | Khi dựng rig, ép Niamh về 0,98 u đúng GDD |
| Dáng đứng | Idle: đấm nhẹ nắm tay vào lòng bàn tay, vươn vai, ngẩng nhìn xa (CT 2.6) | `dan-4`: tay chống hông, ngực mở, cằm ngẩng. `do-tram-v2`: tay chống hông | Hăng, mở, hướng ra ngoài | Tay chống hông tạo tam giác hở bên hông, đọc tốt khi tô đen | Giữ tay chống hông làm dáng nghỉ trong trạm. Dáng mở rộng sang hai bên, khác dáng khép của Niamh |
| Tóc: kiểu, độ dài | Đen, dài ngang vai, búi gọn dưới mũ (HS 2b.1, CT 2.6) | Đen, mái dài rẽ lệch vén sang hai bên, lọn ôm mặt, búi nhỏ thấp ở gáy. Búi ở cả đồ trạm và đồ ngoài | Tóc dài búi của nam có gốc trong lịch sử Việt Nam (búi tó thời trước) và cũng là kiểu phổ biến hôm nay, nên không thành khuôn mẫu khi vẽ gọn, hiện đại. Đây là suy luận của nhóm B, GDD không ghi lý do | Búi khoảng 7 px ở 108, 4 px ở 60 px mỗi u, chạm ngưỡng 4 px của GDD. Từ trên xuống thấy đỉnh đầu đen và mái, búi bị đầu che ở hướng xuống | ĐỀ XUẤT: búi to và cao hơn một chút (rộng từ 0,07 u, theo sàn BR dòng 43), đặt hơi cao hơn gáy để lộ ra trên đỉnh đầu ở hướng xuống. Không coi búi là dấu tô đen chính |
| Tóc: màu | Đen | `#484243` V28, xám đen | | Đen trên nền trạm tối và nền tím chàm (ASC mục 3) dễ chìm | ĐỀ XUẤT: giữ một dải sáng tóc kiểu anime ngả lam lạnh trên đỉnh đầu, nét ngoài tóc lấy màu sáng hơn nền (ASC mục 10 nét theo màu vùng). Kiểm bằng ảnh xám trên nền trạm |
| Mái | Không ghi | Mái dài rẽ, hai lọn rủ trước tai | Mềm hóa nét hăng, tránh dáng lạnh | Qua kính mũ: mái đen là mảng tối lớn nhất trong kính | Giữ, là dấu nhận Việt qua kính khi cận cảnh |
| Dấu riêng | Không ghi (vật riêng chỉ ở silhouette: ăng-ten L, bình vuông ngang, HS 2b.1) | Không sẹo, không nốt | | | Không thêm dấu trên mặt. Dấu riêng của Việt là búi và mái đen |

## 2. Niamh Doyle (PC-4)

| Hạng mục | GDD | Bản v6 | Lý do | Đọc ở top-down 45 | Đề xuất |
|---|---|---|---|---|---|
| Quốc gia, tuổi | Ireland, nữ, khoảng 36 (HS 2b.1, CT 2.6). Nhãn Sau MVP (GDD chưa đổi, CLAUDE.md art mục 0) | Mặt đọc như khoảng 20 | | Không đọc ở sprite | ĐỀ XUẤT: chân dung có nét người lớn nhẹ (mặt dài hơn chút, má bớt bầu, một nếp nhẹ ở đuôi mắt khi lo), để không lệch 16 tuổi với GDD |
| Khuôn mặt | Mặt mềm, mày hơi nhíu, mắt liếc như đang tính, nhìn xuống khi bị khen (HS 2b.1, CT 2.6) | Mặt mềm, mày hơi nhíu, mắt liếc ngang ở ô Normal, ô Happy mắt cụp xuống má hồng | Khớp vai Bộ não: cẩn thận, hay lo (CT 2.6). Ô Happy cụp mắt đúng "nhìn xuống khi bị khen" | Không đọc ở sprite. Hướng liếc đọc qua góc đầu nghiêng | Giữ |
| Mắt | Không ghi màu | Nâu, cùng hệ mắt với Việt | | Không đọc | Giữ nâu. Không cần mắt xanh để gợi Ireland |
| Da, tàn nhang | Sáng có tàn nhang (HS 2b.1) | `#FCC3AB`, tàn nhang chấm nhỏ ở má, rõ ở tờ biểu cảm, rất nhạt ở turnaround (GC dòng 14, 37) | Dấu riêng duy nhất trên mặt theo GDD | Chấm 1 px, má khoảng 3 px ở 108. Không đọc, và nếu vẽ đậm sẽ thành nhiễu | ĐỀ XUẤT: tàn nhang chỉ vẽ ở chân dung, biểu cảm, cận cảnh. Sprite thay bằng một mảng hồng ấm nhỏ trên má, hoặc bỏ. Không coi tàn nhang là dấu nhận diện |
| Tóc đỏ và tàn nhang như dấu Ireland | Do GDD chọn | Đã vẽ | Tóc đỏ có thật ở Ireland nhưng là hình mẫu quen nhất về người Ireland, nên dễ thành khuôn mẫu nếu cả hai cùng đậm | | ĐỀ XUẤT: giữ cả hai như GDD nhưng ở mức tự nhiên: tóc nâu đỏ trầm (đúng chữ "nâu đỏ" của GDD) thay cam rực, tàn nhang nhẹ. Không thêm dấu văn hóa nào khác (cỏ ba lá, màu xanh lá) |
| Tỉ lệ cơ thể | Tam giác, cao và mảnh, vai hẹp 0,9, hông 0,95, chân 1,05, tỉ lệ thường, không chân tay dài (HS 2b.1) | Khoảng 6,4 đầu, vai hẹp, eo thắt, hông rõ hơn 0,95, chân dài vừa | Vai hẹp khớp | Vai hẹp đọc được (khối thân hẹp hơn Việt), đường cong eo hông dưới ngưỡng ở 108 px | ĐỀ XUẤT: như Việt, phóng đầu sprite 1,15 lần. Giữ vai hẹp làm dấu tô đen. Đường cong eo không đọc ở cỡ game, không cần nhấn |
| Chiều cao | 0,98 u, không cao hơn hai PC nam (HS 2b.1, Lead 2026-11-26) | Ước 0,93 đến 0,96 so với Việt | | Chênh 2 px ở 108 px theo GDD, tức là gần bằng nhau | Rig dùng 0,98 u. Không dùng chiều cao làm dấu phân biệt Việt và Niamh |
| Dáng đứng | Idle: liếc đồng hồ Oxy, gãi gáy khi bị nhìn, xoay vai (CT 2.6) | `dan-4`: hai tay buông, đầu quay ngang nhìn lên. `do-tram-v2`: tay buông sát thân, liếc ngang | Hay lo, khép lại, tính toán | Tay sát thân tạo khối thân liền, đối lập với tam giác hở tay chống hông của Việt | Giữ dáng khép. Một tay nắm cẳng tay kia (gần đồng hồ Oxy) là dáng nghỉ tốt nếu cần dấu thứ hai |
| Tóc: kiểu, độ dài | Nâu đỏ, đuôi thấp gọn trong mũ (HS 2b.1), buộc đuôi thấp gọn trong mũ (CT 2.6) | Tóc thẳng buông dài tới hông, không buộc, ở mọi ảnh đã duyệt. Góc sau tóc phủ gần hết bình Oxy (GC dòng 14, 16) | GDD buộc gọn khớp tính cách cẩn thận và nghề bốc xếp (CT 2.6). Tóc buông dài là chọn của người dùng ở v6 | Khối tóc lớn nhất của cả dàn (khoảng 23 x 49 px ở 108), đọc rất tốt trong trạm. Nhưng che bình Oxy nghiêng trên vai, là một trong hai dấu tô đen GDD giao cho Niamh (HS 2b.1 cột Silhouette) | ĐỀ XUẤT: trong trạm buộc đuôi thấp dài tới giữa lưng, buộc ở gáy. Giữ độ dài và khối tóc của v6, khớp chữ "đuôi thấp" của GDD, khớp tính cách, không che bình. Cần người dùng chốt (câu hỏi 2) |
| Tóc: màu | Nâu đỏ | `#DA6B4D` H13 S64 V85, đỏ cam sáng | | Tóc là mảng màu lớn nhất trên Niamh trong trạm, chênh cam slot 1 của Việt chỉ H8, S24, V9. Trượt HS mục 2 luật 12 (cần một trục từ 25) | ĐỀ XUẤT: hạ tóc về nâu đỏ trầm, ví dụ khoảng H10 S60 V55 đến 60 (chênh V khoảng 35 với cam slot 1). Kiểm lại bằng script luật 12 trước khi gen |
| Mái | Không ghi | Mái thưa ngang mày, hai lọn dài ôm mặt | Mềm, hơi che mắt, hợp người hay lo | Qua kính mũ là mảng nâu đỏ lớn nhất trong kính | Giữ |
| Dấu riêng | Tàn nhang (HS 2b.1). Túi dụng cụ hông (HS 2b.1, thuộc nhóm C) | Tàn nhang nhạt, đồng hồ Oxy cẳng tay ở bản idle (GC, chưa duyệt) | | Như trên | Dấu đọc được ở sprite là khối tóc (trong trạm) và vai hẹp. Tàn nhang chỉ ở cận cảnh |

## 3. Tóc trong mũ kín ngoài không gian

Bối cảnh trong game: ngoài không gian nhân vật trôi (clip "Idle trôi", "Bay", HS mục 7), nên tóc không có trọng lực. Trong trạm có clip đi (HS mục 7 bảng clip trạm), tóc rủ bình thường. GDD không có câu nào về trọng lực, đây là suy ra từ bảng clip.

Thực tế:

| Điểm | Nguồn |
|---|---|
| NASA yêu cầu tóc dài phải buộc đuôi, tết hoặc giữ gọn khi ở trong không gian để không trôi vướng thiết bị. Bảo tàng Smithsonian ghi luật này thực tế chỉ áp cho phi hành gia nữ vì chưa có nam tóc dài | [Smithsonian, dây buộc tóc của Pamela Melroy, STS-92 và STS-112](https://si.edu/object/nasm_A20050063000) |
| Dưới mũ là mũ vải liên lạc (Communications Carrier Assembly, "Snoopy cap") ôm sát tóc và tai, mặc cố định khi đã vào bộ đồ | [Wikipedia, Snoopy cap](https://en.wikipedia.org/wiki/Snoopy_cap), [NASA, cơ bản về bộ đồ đi bộ không gian](https://www.nasa.gov/centers-and-facilities/johnson/spacewalk-spacesuit-basics/) |
| Bộ đồ thế hệ mới đưa âm thanh vào trong mũ, không cần mũ vải | [Wikipedia, Snoopy cap](https://en.wikipedia.org/wiki/Snoopy_cap) |
| Gội đầu trên ISS dùng túi nước ấm, dầu gội không xả, khăn và lược. Tóc dài trong không trọng lực tỏa ra mọi phía | [Space.com, Karen Nyberg 2013](https://www.space.com/21946-how-to-wash-hair-space-video.html), [NASA APOD 2017-12-20](https://science.nasa.gov/image-article/apod-2017-december-20-how-to-wash-your-hair-in-space/) |
| Không tìm được nguồn mô tả cụ thể búi hay tết đặt thế nào dưới mũ vải. Phần đó là suy luận | |

Hai chỗ phi lý nếu vẽ tóc ngoài mũ: mũ kín không thể có tóc lòi ra mà vẫn giữ áp suất, và tóc buông trong không trọng lực phải tỏa lên chứ không rủ xuống vai. GC dòng 59 đã ghi bản idle Niamh "tóc dài buông chảy ra từ vành mũ, chưa chắc hợp lý".

| Phương án | Tóc ở đâu | Hợp lý | Đọc ở top-down 45 | Tải vẽ | Rủi ro |
|---|---|---|---|---|---|
| A. Gọn hoàn toàn trong mũ | Niamh tết hoặc búi thấp sát gáy, Việt búi dẹt, cả hai trong mũ vải. Qua kính thấy mái và hai lọn ôm mặt | Khớp NASA và GDD (HS 2b.1 "búi gọn dưới mũ", "đuôi thấp gọn trong mũ") | Tóc không góp vào silhouette. Nhận nhau bằng mũ (tròn có ăng-ten L và đáy phẳng kính vát) và bình (vuông ngang và trụ nghiêng trên vai), đúng hai dấu GDD giao. Màu tóc trong kính (đen và nâu đỏ) là dấu phụ ở cận cảnh | Thấp nhất. Không có tóc động ngoài không gian, chung rig | Mất khối tóc dài v6 khi ra ngoài. Phải vẽ mũ Niamh đúng hình GDD, không dùng lại mũ của Việt như bản idle |
| B. Mũ có khoang tóc phía sau | Mũ Niamh kéo dài về sau thành một bầu chứa đuôi tóc | Hợp lý về kín khí. Không có thật trên bộ đồ hiện nay, là thiết kế hư cấu | Đầu Niamh dài ra sau, đọc tốt ở hướng ngang và lên, ở hướng xuống bị thân che | Thêm một hình mũ riêng (vốn GDD đã cho mỗi người một mũ) | Lệch hình mũ GDD (đáy phẳng, kính vát). Một dấu nữa chỉ để giải thích tóc |
| C. Tóc buông ngoài mũ (kiểu anime) | Như bản idle Niamh chưa duyệt | Không hợp lý (kín khí, không trọng lực) | Khối tóc đọc tốt nhất, nhưng che bình Oxy | Cao: tóc cần lớp xương và hoạt ảnh riêng cho 17 clip ngoài không gian, hai trạng thái trôi và rủ | Phá dấu tô đen bình Oxy, phá luật rig chung (HS mục 2 luật 4) |

**Chọn A.** Lý do: khớp GDD nguyên văn, khớp thực tế, rẻ nhất cho rig chung, và để hai dấu GDD đã giao (mũ, bình) làm việc của chúng ngoài không gian. Khối tóc dài của Niamh vẫn giữ trong trạm, nơi mặt và tóc là thứ người chơi nhìn (HS 2b.1 "Trong trạm... mặt thấy rõ"). ĐỀ XUẤT thêm: qua kính để lộ mái và một lọn tóc ở thái dương mỗi người, tô màu tóc đủ mảng để màu đen và nâu đỏ vẫn thấy trong kính ở cận cảnh.

## 4. Giữ hai người khác nhau khi tô đen và khi nhìn từ trên

GDD đòi mỗi người ít nhất hai đặc điểm nhận ra khi tô đen, ở 108 và 72 px mỗi u, 90% lượt đúng trong 1 giây (HS mục 2 luật 2, mục 8 tiêu chí 1). Chiều cao chênh 0,02 u nên không dùng được.

| Bối cảnh | Việt | Niamh | Kiểm |
|---|---|---|---|
| Ngoài không gian, dấu 1 | Mũ tròn, ăng-ten chữ L dựng cao (HS 2b.1) | Mũ đáy phẳng, kính vát góc (HS 2b.1) | Ăng-ten từ 0,07 u (8 px ở 108, 4 px ở 60) |
| Ngoài không gian, dấu 2 | Bình Oxy vuông ngang rộng sau lưng (HS 2b.1) | Bình trụ nghiêng trên vai, lộ qua vai ở hướng xuống | Bình là trục nâng cấp chung (HS mục 2 luật 5), nên vị trí đặt (ngang lưng và chéo vai) phải giữ ở mọi bậc |
| Trong trạm, dấu 1 | Đầu gọn, búi nhô sau gáy | Khối tóc dài một cột xuống giữa lưng (đuôi thấp theo ĐỀ XUẤT, hoặc tóc buông v6) | Tô đen ở 108 và 60 px |
| Trong trạm, dấu 2 | Dáng mở: tay chống hông, cằm ngẩng | Dáng khép: tay sát thân, đầu nghiêng liếc | Idle khác nhịp (CT 2.6 "Trục khác nhau") |
| Từ trên xuống (đỉnh đầu) | Đỉnh đầu đen, cần dải sáng ngả lạnh để không chìm nền tối | Đỉnh đầu nâu đỏ, sau khi hạ tông vẫn sáng hơn tóc Việt rõ | Chuyển ảnh xám: hai đỉnh đầu chênh độ sáng lớn |
| Màu | Cam slot 1 trên đồ | Hồng tím slot 4 trên đồ, tóc tách khỏi cam slot 1 | Script luật 12 cho mọi cặp màu lớn của hai người, gồm tóc |

ĐỀ XUẤT cách kiểm (không vẽ mới, chỉ dùng khi được vẽ lại): tô đen hai người cạnh nhau ở 108, 72 và 60 px mỗi u, mỗi người ở 3 hướng, cả đồ ngoài và đồ trạm. Thêm một bản xám trên nền trạm thật để xem tóc đen của Việt.

## 5. Câu hỏi cần người dùng chốt

1. Tỉ lệ: v6 khoảng 6,5 đến 7 đầu, GDD khoảng 5,5 đầu. Giữ v6 cho chân dung và phóng đầu sprite 1,15 lần, hay báo GDD sửa về tỉ lệ v6? Nghiêng về phóng đầu sprite và báo GDD.
2. Tóc Niamh trong trạm: giữ buông dài tới hông như v6, hay buộc đuôi thấp dài tới giữa lưng (khớp GDD, không che bình)? Nghiêng về đuôi thấp.
3. Màu tóc Niamh: đồng ý hạ về nâu đỏ trầm để tách khỏi cam slot 1 của Việt (đang trượt luật 12)? Nghiêng về có.
4. Tóc ngoài không gian: chọn phương án A (gọn trong mũ, chỉ thấy mái qua kính)? Kéo theo bản idle Niamh tóc ra ngoài mũ phải vẽ lại khi mở vẽ.
5. Tuổi: Việt 29 và Niamh 36 theo GDD, v6 đọc trẻ hơn. Thêm nét tuổi nhẹ ở chân dung, hay báo GDD hạ tuổi? Nghiêng về thêm nét tuổi nhẹ.
