"""Trang 16 tới 27: nhân vật, môi trường và đạo cụ."""
from khung import *

# 16. Tổng quan nhân vật
mo()
CO = (.03, .155, .99, .648)
trang(3, '<div class="o so" style="grid-area:1/1/4/4">03</div>', t("4/1/7/5", "Thiết kế nhân vật game Sci-fi", "Nhìn vào bộ đồ là biết người đó làm nghề gì."),
      f("1/5/6/7", "s:deadspace-8", "Kỹ sư: giáp nhiều nẹp.", pos="52% 50%"), f("1/7/6/9", "s:hardspace-bia", "Thợ cắt tàu: mũ xước."), f("1/9/6/11", "s:sleeper-3", "Người thường: áo choàng, túi.", pos="58% 50%"), f("1/11/6/13", "s:dave-bia", "Thợ lặn kiêm chủ quán."),
      pt("6/5/9/13", [("Người lính", "Giáp nặng, súng to. Hợp game bắn nhau."), ("Người thợ", "Dụng cụ, vết xước, nhãn tên. Kể được công việc."), ("Người thường", "Áo mặc nhiều lớp, đồ riêng. Kể được cuộc đời."), ("Kết luận", "THE NOVENT cần người thợ và người thường. Không ai là lính.")], 2, "Ba nhóm nhân vật hay gặp"),
      p("7/1/9/5", "<p>Game Sci-fi hay phủ kín người bằng công nghệ. Khi đó bộ đồ thay cho khuôn mặt: nó phải nói thay tên, nghề và hoàn cảnh.</p>"),
      f("9/1/13/13", "g:co", "Sáu nhân vật THE NOVENT cùng một thước: Việt, Niamh, Ingrid, Linh, Daskel, Maro lúc cải trang và lúc lộ mặt.", fit="contain", cat=CO, kieu="tach", lop="trongnen", ve=""), lop="toi")

# 17. Tỷ lệ
mo()
dang = lambda x, d, a, b: f'<g transform="translate({x} 0)">{d}<text x="14" y="38" font-size="3.6" font-weight="700" fill="#1A1433" text-anchor="middle">{a}</text><text x="14" y="42.6" font-size="3" fill="#655F80" text-anchor="middle">{b}</text></g>'
hinhgoc = dang(0, '<path d="M2 4h24L14 31Z" fill="#F26B1D"/>', "Việt", "Khỏe, xông xáo") + dang(33, '<path d="M5 3h18L16 15l8 16H4l8-16Z" fill="#D6309B"/>', "Niamh", "Khéo, tính toán") + dang(66, '<ellipse cx="14" cy="18" rx="13" ry="14" fill="#6A8DB8"/>', "Ingrid", "Vững, dễ gần") + dang(99, '<rect x="8" y="3" width="12" height="28" fill="#8A7FC9"/>', "Linh", "Gọn, điềm tĩnh") + dang(132, '<path d="M14 2 27 31H1Z" fill="#241A56"/>', "Daskel", "Cao, áp đảo")
trang(3, t("1/1/4/6", "Tỷ lệ và cấu trúc cơ thể", "Che hết chi tiết, chỉ còn bóng đen, vẫn phải nhận ra từng người."),
      f("1/7/5/9", "s:boti-bia", "Đầu to, thân nhỏ."), f("1/9/5/11", "s:dave-bia", "Thân tròn như bong bóng."), f("1/11/5/13", "s:transistor-bia", "Người dài, tay chân mảnh."),
      f("5/1/9/13", "g:co", "Bóng đen của dàn nhân vật. Chiều cao theo thước chung: Việt 1,00, Niamh 0,94, Ingrid 0,95, Linh 1,05, Daskel 2,00, Maro 1,70 và 1,80.", fit="contain", cat=CO, kieu="den", lop="trongnen"),
      f'<div class="o" style="grid-area:9/1/13/6"><h2>Hình gốc của từng người</h2><svg viewBox="0 0 160 45" style="width:100%;font-family:Space Grotesk">{hinhgoc}</svg></div>',
      pt("9/6/13/9", [("Phóng đại", "Đẩy mạnh một phần cơ thể: vai Việt, hông Niamh, bụng Ingrid."), ("Khoảng trống", "Tay tách khỏi thân để bóng có lỗ hở."), ("Quy mô", "Phản diện cao gấp đôi. Đứng chung cảnh là thấy sức ép.")]),
      ud("9/9/13/13", "Mỗi người một hình gốc, một bóng dáng.", "Nhân vật chỉ cao 108 điểm ảnh và nhìn từ trên. Ở cỡ đó không ai thấy mặt, chỉ thấy bóng.", "Bỏ tỷ lệ người thật và cả kiểu đầu to như đồ chơi.", lop="doc"))

# 18. Trang phục
mo()
trang(3, t("1/1/4/5", "Trang phục và trang bị phi hành gia", "Bộ đồ thật là một con tàu nhỏ mặc được."),
      f("4/1/8/3", "m:emu", "Thân trên là vỏ cứng, vai to, che dáng người.", pos="100% 50%"), f("4/3/8/5", "m:soc", "Sọc đỏ để biết ai là ai.", pos="100% 50%"), f("8/1/11/3", "m:mmu3", "Mũ tròn, cổ vòng kim loại."), f("8/3/11/5", "m:xemu2", "Bộ mẫu xEMU: khớp xoay ở vai, hông.", pos="50% 25%"),
      f("1/5/9/11", "g:ngoai", "Việt và Niamh ngoài trạm. Số trên hình ứng với bảng bên phải.", cat=(.1, .13, .71, .94), fit="contain", lop="nenxam", ve=cham([(8.5, 9, 1), (33.5, 25, 2), (33, 6, 3), (38, 51, 4), (17, 68, 5), (16, 38, 6)], 1.9)),
      p("1/11/9/13", "<h2>Giữ gì từ đồ thật</h2><p><b>1. Ba lô.</b> Oxy và vòi đẩy.</p><p><b>2. Hộp ngực.</b> Đồng hồ, van, bấm được bằng găng dày.</p><p><b>3. Mũ tròn.</b> Thấy được mặt.</p><p><b>4. Khớp gối.</b> Đệm riêng.</p><p><b>5. Ủng to.</b> Đế dày.</p><p><b>6. Túi hông.</b> Đựng đồ nhặt.</p>"),
      ud("9/5/13/13", "Cấu tạo của bộ EVA: ba lô, hộp ngực, mũ tròn, găng, ủng, sọc nhận diện.", "Bộ đồ có chức năng thật thì tin được. Hai người mặc cùng một mẫu vì họ cùng một kíp, chỉ khác màu và ký hiệu.", "Bỏ độ phồng của đồ thật ở tay, eo và chân. Giữ nguyên thì mọi người thành cùng một khối.", hinhud("g:ngoaiviet") + hinhud("g:ngoainiamh")),
      p("11/1/13/5", "<p>Một bộ EVA phải giữ áp suất, cấp Oxy, chống nóng lạnh và cho người bên trong làm việc nhiều giờ. Vì vậy nó dày, cứng ở ngực và mềm ở khớp.</p>"))

# 19. Màu phân biệt
mo()
O2 = (.1, .13, .71, .94)
slot = [("▽", "Việt", "#F26B1D"), ("◇", "Niamh", "#D6309B"), ("", "Ingrid", "#6A8DB8"), ("", "Linh", "#8A7FC9"), ("", "Daskel, Maro", "#7CFC3A")]
o = "".join(f'<div><i style="display:block;height:13mm;background:{m};color:#fff;font:600 17pt/13mm Segoe UI Symbol;text-align:center">{k}</i><b>{a}</b><br><span style="color:var(--mo);font-size:7.6pt">{m}</span></div>' for k, a, m in slot)
trang(3, t("1/1/4/6", "Màu sắc và cách phân biệt nhân vật", "Mỗi người một màu, nhưng không bao giờ chỉ dựa vào màu."),
      f("1/6/5/10", "m:soc", "NASA dùng sọc đỏ để người trong trạm biết ai đang ở ngoài."), f("1/10/5/13", "s:boti-13", "Game chơi chung: mỗi bên một robot, một màu."),
      f'<div class="o" style="grid-area:4/1/6/6;display:grid;grid-template-columns:repeat(5,1fr);gap:2.5mm;line-height:1.25;font-size:8.6pt">{o}</div>',
      f("6/1/10/5", "g:ngoai", "Mắt thường: cam và hồng tách rõ.", cat=O2, lop="nenxam", fit="contain"), f("6/5/10/9", "g:ngoai", "Mù màu lục: hồng ngả xanh xám.", cat=O2, kieu="deutan", lop="nenxam", fit="contain"), f("6/9/10/13", "g:ngoai", "Bỏ màu: còn dáng và ký hiệu.", cat=O2, kieu="xam", lop="nenxam", fit="contain"),
      p("5/6/6/13", "<p>Khoảng 1 trên 12 nam giới khó phân biệt một số màu. Vì vậy em thử cùng một tấm hình ở ba cách nhìn.</p>"),
      '<div class="o" style="grid-area:10/1/13/7"><h2>Độ khác màu đo được (Delta E)</h2><table><tr><th>Cặp</th><th>Mắt thường</th><th>Mù màu lục</th><th>Chỉ còn xám</th></tr><tr><td>Việt - Niamh</td><td>41,6</td><td>39,9</td><td>10,1</td></tr><tr><td>Việt - Linh</td><td>44,2</td><td>53,0</td><td><b style="color:#B4590B">3,9</b></td></tr><tr><td>Ingrid - Linh</td><td>11,3</td><td><b style="color:#B4590B">3,6</b></td><td><b style="color:#B4590B">0,7</b></td></tr></table><p style="font-size:7.3pt;color:var(--mo);margin-top:1mm">Dưới 10 là khó phân biệt (ngưỡng dự án tự đặt).</p></div>',
      ud("10/7/13/13", "Ba lớp nhận diện: màu, ký hiệu trên ngực, bóng dáng.", "Số đo cho thấy khi mất màu thì nhiều cặp trùng nhau. Còn ký hiệu và dáng thì vẫn nhận ra.", "Bỏ ý định chỉ đổi màu cùng một nhân vật."))

# 20. Biểu cảm
mo()
trang(3, t("1/1/3/8", "Biểu cảm, tư thế, ngôn ngữ hình thể", "Xa thì đọc bằng dáng. Gần thì đọc bằng mặt."),
      f("3/1/7/5", "s:hades2-6", "Một tay chống kiếm, vai mở: không sợ ai."), f("3/5/7/8", "s:sleeper-0", "Khoanh tay: đang giữ khoảng cách.", pos="45% 50%"),
      f("1/8/4/13", "g:bcviet", "Việt: mặt mở, lông mày động nhiều.", fit="contain", cat=(.02, .06, .98, .43), lop="nenxam"), f("4/8/7/13", "g:bcniamh", "Niamh: đổi rất ít, chủ yếu ở mắt và miệng.", fit="contain", cat=(.02, .06, .98, .43), lop="nenxam"),
      f("7/1/10/7", "g:bcdaskel", "Daskel đeo mặt nạ. Cảm xúc nằm ở độ nghiêng đầu, vai và bàn tay.", cat=(.0, .3, 1, .86), lop="nenxam"),
      f("7/7/10/10", "g:viet", "Gác chân, chỉ tay vào ngực: việc gì cũng làm được.", kieu="nguoi", fit="contain", lop="trongnen"), f("7/10/10/13", "g:niamh", "Chống tay lên đùi, vén tóc: kín đáo, quan sát.", kieu="nguoi", fit="contain", lop="trongnen"),
      pt("10/1/13/7", [("Đường dáng", "Mỗi tư thế có một đường cong chính từ đầu tới chân."), ("Bàn tay", "Tay nói thay lời: chỉ, khoanh, chống, xòe móng."), ("Khuôn mặt", "Chỉ hiện to trong khung trò chuyện, nên vẽ ở cỡ bán thân."), ("Đồ cầm theo", "Thùng hàng, cờ lê, máy bảng cũng là một phần tính cách.")], 2),
      ud("10/7/13/13", "Mỗi người một dáng đứng cố định, mỗi người vài khuôn mặt cho hội thoại.", "Trên map chỉ thấy dáng, trong hội thoại mới thấy mặt. Hai nơi cần hai cách diễn khác nhau.", "Bỏ các dáng tạo kiểu không liên quan tới công việc."))

# 21. Phân tích nhân vật
mo()
trang(3, t("1/1/3/9", "Từ nhân vật tham khảo tới tạo hình của Việt", "Bốn điều học được, đánh cùng một số ở cả hai bên."),
      f("3/1/9/5", "s:sleeper2-1", "Nhân vật Operator, minh họa Guillaume Singelin.", cat=(.21, .03, .77, .96), ve=cham([(23, 33, 1), (70, 26, 2), (40, 45, 3), (62, 71, 4)], 2.8)),
      f("3/5/9/8", "s:transistor-bia", "Red: cổ áo rộng, tóc đỏ, thanh kiếm lớn hơn người."),
      f("3/8/9/13", "g:viet", "Việt trong trạm.", kieu="nguoi", fit="contain", lop="trongnen", ve=cham([(5, 29, 1), (68, 75, 2), (55, 7, 3), (10, 91, 4)], 4)),
      p("1/9/3/13", "<p>Lấy cách nghĩ phía sau hình, không lấy lại nhân vật hay trang phục của họ.</p>"),
      p("9/1/13/8", "<table><tr><th style='width:6mm'></th><th style='width:29mm'>Điều học</th><th>Ở game tham khảo</th><th>Ở Việt</th></tr><tr><td>1</td><td>Bóng dáng</td><td>Áo rộng, chân tay mảnh</td><td>Vai rất rộng, eo nhỏ, tóc búi</td></tr><tr><td>2</td><td>Lớp áo kể nghề</td><td>Áo khoác, túi, dây đai</td><td>Áo khoác xắn tay, buộc áo ngang hông</td></tr><tr><td>3</td><td>Đồ vật riêng</td><td>Thiết bị đeo bên mình</td><td>Thùng hàng, đồng hồ đeo cổ</td></tr><tr><td>4</td><td>Nét và mảng</td><td>Nét mực gãy, bóng cứng</td><td>Nét chàm, một bóng lớn, chấm nhỏ</td></tr></table>"),
      ud("9/8/13/13", "Nét mực có đậm nhạt, mảng phẳng, chi tiết dồn vào ngực và khớp.", "Nét và mảng thì một người vẽ theo được cả dàn nhân vật mà vẫn cùng một thế giới.", "Bỏ kiểu áo rách nhiều lớp dày đặc. Game nhìn xa nên phải ít lớp hơn."))

# 22. Không gian vũ trụ
mo()
trang(4, '<div class="o so" style="grid-area:1/1/4/4">04</div>', t("4/1/6/6", "Không gian vũ trụ", "Vũ trụ thật gần như trống. Game cần thêm vật để người chơi biết mình đang ở đâu."),
      f("1/6/6/10", "m:carina", "Bụi và khí tạo thành vách, có trên có dưới."), f("1/10/6/13", "m:bennu", "Mặt tiểu hành tinh Bennu: đá vụn, bóng gắt.", pos="0 50%"),
      f("6/6/9/10", "s:lana-3", "Vật lớn ở xa nhạt dần, gần thì đậm."), f("6/10/9/13", "s:sleeper2-0", "Trạm ghép từ mảnh rời, trôi trong nền đen."),
      pt("6/1/9/6", [("Hình khối", "Vách, vòng cung, đá vụn. Vật cong chỉ ra bên trong và bên ngoài."), ("Màu", "Nền chàm thay cho đen. Đen tuyệt đối thì nét viền biến mất."), ("Bố cục", "Vật lớn ôm hai góc, giữa để trống làm lối bay.")]),
      f("9/1/13/8", "g:da", "Bãi đá Vương miện: xác tàu nằm trong vòng đá cong.", pos="50% 45%"),
      ud("9/8/13/13", "Vòng cung lớn ôm khung hình, nền chàm có sao nhạt, đá và xác tàu trôi thành nhóm.", "Vòng cong dẫn mắt vào giữa, nơi có đồ để nhặt. Khoảng trống cho cảm giác cô độc.", "Bỏ tinh vân rực rỡ phủ kín nền.", lop="doc"), lop="toi")

# 23. Kiến trúc trạm
mo()
trang(4, t("1/1/3/6", "Kiến trúc trạm và con tàu", "Trạm thật không có mặt trước. Nó lớn lên từng khoang một."),
      f("1/6/7/9", "m:mir", "Trạm Mir: các ống ghép quanh một nút."), f("1/9/4/13", "m:cupola", "Vòm quan sát của ISS.", pos="50% 60%"), f("4/9/7/13", "s:alien-5", "Hành lang trạm Sevastopol: khung lặp lại, sáng ở cuối."),
      f("3/1/7/6", "g:ember", "Mặt bằng trạm Ember: khoang giữa tám cạnh, các phòng bám quanh, bến cảng bên phải.", pos="60% 45%", cat=(.12, .12, .92, .9)),
      f("7/1/13/6", "g:mooring", "Ember và bến neo ngoài không gian, hai hàng đèn dẫn đường về.", cat=(0, .41, .66, 1)),
      pt("7/6/13/9", [("Module", "Mỗi khoang một hộp, có cửa nối. Hỏng khoang nào đóng khoang đó."), ("Nút", "Chỗ giao nhau luôn to và chắc nhất."), ("Bề mặt", "Tấm vá, tay vịn, ống dẫn chạy ngoài vỏ."), ("Đèn", "Đèn báo hiệu cho biết đâu là lối vào.")]),
      ud("7/9/13/13", "Trạm ghép từ khoang rời quanh một nút giữa. Vỏ có tấm vá và ống lộ ngoài.", "Người chơi sửa từng khoang một. Kiến trúc ghép khoang cho thấy ngay chỗ nào đã sống lại, chỗ nào còn tối.", "Bỏ dáng tàu thon nhọn kiểu tàu chiến. Ember là chỗ ở và chỗ làm, không phải vũ khí.", lop="doc"))

# 24. Nội thất
mo()
trang(4, t("1/1/3/6", "Nội thất và nơi sinh hoạt", "Người ở lâu thì đồ đạc bám đầy tường."),
      f("3/1/6/4", "m:hopup", "Bữa ăn trên ISS: tường nào cũng là chỗ để đồ."), f("3/4/6/6", "m:buongngu", "Buồng ngủ vừa một người.", pos="50% 25%"),
      f("1/6/6/10", "s:hardspace-7", "Phòng thợ: giường, bếp, bàn máy trong một căn."), f("1/10/6/13", "s:outerwilds-3", "Buồng lái ốp gỗ, treo đèn, dán ảnh."),
      f("6/1/10/7", "g:ngudong", "Buồng ngủ đông: bốn khoang nằm, giường bệnh, bàn trực."), f("6/7/10/13", "g:xuong", "Xưởng: bàn máy, dụng cụ treo, cánh tay máy."),
      pt("10/1/13/7", [("Đồ vật kể chuyện", "Bốn khoang ngủ xếp hàng: biết ngay có mấy người."), ("Dấu người ở", "Chăn gấp, chậu cây, ghế xoay lệch."), ("Khối", "Đồ thấp để giữa, đồ cao dựa tường sau. Không che người chơi."), ("Màu", "Tường và sàn tím dịu, đồ dùng được thì cam.")], 2),
      ud("10/7/13/13", "Đồ sinh hoạt thật đặt cạnh máy móc: cây, khăn, đèn, cốc.", "Trạm phải trông có người ở. Càng sửa được nhiều, phòng càng sáng và càng nhiều đồ.", "Bỏ phòng trắng trơn kiểu phòng thí nghiệm. Sạch quá thì không thấy ai từng sống ở đó."))

# 25. Máy móc
mo()
trang(4, f("1/1/6/6", "m:console2", "Phòng điều khiển bay, 1968: mỗi người một bàn, mỗi bàn một việc."), f("1/6/4/9", "m:buonglai", "Buồng lái tàu con thoi: công tắc phủ kín."), f("4/6/6/9", "m:agc", "Máy tính dẫn đường Apollo.", pos="50% 60%"),
      t("1/9/4/13", "Máy móc, thiết bị, công nghệ", "Máy tốt là máy nhìn vào biết nó đang chạy hay đang hỏng."),
      p("4/9/6/13", "<p>Thiết bị thời Apollo tách từng chức năng thành từng nút, mỗi nút một nhãn, một đèn báo. Người vận hành nhớ được chỗ của từng nút.</p>"),
      f("6/1/10/5", "g:neo", "Khoang neo: trống quấn xích, đồng hồ áp suất."), f("6/5/10/9", "g:s_may", "Khoang máy bị sinh vật Scrapmaw chiếm."), f("6/9/10/13", "s:alien-3", "Máy dò: một màn hình, một việc."),
      pt("10/1/13/7", [("Hình khối", "Trụ, trống, bánh răng. Thấy được phần nào quay, phần nào đứng."), ("Màu", "Vỏ tím, phần chuyển động cam."), ("Trạng thái", "Chạy: đèn vàng. Hỏng: tối, dây lòi, nắp bung."), ("Quy mô", "Máy chính cao hơn người, đặt giữa phòng.")], 2),
      ud("10/7/13/13", "Máy cơ khí thấy được chuyển động, đồng hồ kim, cần gạt, nắp mở.", "Người chơi phải biết máy nào sửa được. Phần cam và nắp mở là lời mời tới sửa.", "Bỏ máy hộp kín chỉ có một màn hình phẳng."))

# 26. Đạo cụ
mo()
dc = [("tb_plasma_tether", "Plasma Tether", "Bắt sống sinh vật"), ("tb_stasis_gun", "Stasis Gun", "Làm tê liệt, không gây thương"), ("tb_mining_drill", "Mining Drill", "Khoan quặng"), ("tb_salvage_cutter", "Salvage Cutter", "Cắt xác tàu, mở hòm")]
o = "".join(f'<div style="display:flex;flex-direction:column;min-width:0"><img src="{anh("g:" + k, None, "", 700)[0]}" style="height:24mm;object-fit:contain"><b style="margin-top:1mm">{a}</b><span style="font-size:8.2pt;color:var(--mo);line-height:1.3">{b}</span></div>' for k, a, b in dc)
trang(4, t("1/1/4/5", "Đạo cụ khai thác, sửa chữa, thu thập", "Dụng cụ của thợ, không phải vũ khí của lính."),
      f("1/5/6/9", "m:pgt", "Súng vặn ốc của NASA: báng to để cầm bằng găng dày."), f("1/9/6/11", "m:alht2", "Giá dụng cụ Apollo: mỗi món một chỗ.", fit="contain", lop=""), f("1/11/6/13", "s:hardspace-2", "Tia cắt trên vỏ tàu.", pos="60% 50%"),
      p("4/1/6/5", "<p>Đi găng thì ngón tay gần như không gập. Dụng cụ ngoài không gian vì thế có báng to, cò dài và luôn buộc dây.</p>"),
      f'<div class="o" style="grid-area:6/1/9/9;display:grid;grid-template-columns:repeat(4,1fr);gap:4mm;border-top:.5mm solid var(--muc);padding-top:2mm">{o}</div>',
      f("6/9/9/13", "g:kiem", "Kiểm bóng đen: món nào cũng nhận ra được khi mất màu.", cat=(.01, .06, .99, .66), fit="contain"),
      pt("9/1/13/7", [("Một thân chung", "Hộp kem bo góc, hai đèn, báng cầm. Nhìn là biết cùng một bộ."), ("Một đầu riêng", "Vòng, cuộn, mũi khoan, kìm. Đầu nói lên công dụng."), ("Một màu riêng", "Lam, tím, lục, vàng lục. Đổi dụng cụ là thấy."), ("Vật nhặt", "Mỗi loại một dáng: phế liệu, dây cáp, quặng, bo mạch.")], 2),
      ud("9/7/13/13", "Báng to, thân hộp, đầu thay đổi theo việc.", "Người chơi là người sống sót, bắt sinh vật về nuôi chứ không săn. Dụng cụ trông như đồ nghề thì đúng tinh thần đó.", "Bỏ dáng súng quân đội. Bỏ kiểu một khẩu làm mọi việc.", hinhud("g:res1") + hinhud("g:res3")))

# 27. Chất liệu, ánh sáng
mo()
cl = [("Thép vỏ tàu", "g:da", (.45, .2, .62, .42)), ("Đá vũ trụ", "g:da", (.62, .62, .8, .86)), ("Băng", "g:kholanh", (.74, .5, .9, .76)), ("Sơn cam bong", "g:neo", (.24, .1, .42, .36))]
o = "".join(f'<div style="min-width:0"><img src="{anh(k, c, "", 700)[0]}" style="width:100%;height:20mm;object-fit:cover;display:block"><span style="font-size:8.4pt;font-weight:600">{a}</span></div>' for a, k, c in cl)
lop = "".join(f'<g transform="translate(0 {i * 9.5})"><path d="M{i * 7} 13 {24 + i * 7} 1H{66 + i * 7}L{42 + i * 7} 13Z" fill="{c}" stroke="#F6F5F9" stroke-width=".8"/><path d="M{60 + i * 7} 4H90" stroke="#655F80" stroke-width=".3"/><text x="92" y="5.2" font-size="4.3" font-weight="600" fill="#1A1433">{a}</text><text x="92" y="9.6" font-size="3.5" fill="#655F80">{b}</text></g>' for i, (c, a, b) in enumerate([("#2B2566", "Xa", "Sao, xác tàu nhạt, ít nét"), ("#8C6AA8", "Giữa", "Chỗ chơi: rõ nhất, có đèn"), ("#130C30", "Gần", "Mảng tối che góc khung")]))
trang(4, t("1/1/3/7", "Chất liệu, ánh sáng, chiều sâu", "Cùng một map, đèn quyết định người chơi nhìn vào đâu."),
      f("3/1/8/5", "g:baixe", "Trước: sáng đều, mắt không biết dừng ở đâu."), f("3/5/8/9", "g:s_baixe", "Sau: tối dần ra rìa, đèn dồn vào chỗ có đồ."),
      f("1/9/5/13", "s:deadspace-2", "Đèn sau lưng: chỉ còn bóng dáng, vẫn hiểu chuyện gì đang xảy ra."), f("5/9/8/13", "s:lana-2", "Một vệt sáng chỉ đường."),
      f'<div class="o" style="grid-area:8/1/10/9;display:grid;grid-template-columns:repeat(4,1fr);gap:4mm">{o}</div>',
      f'<div class="o" style="grid-area:10/1/13/6"><h2>Ba lớp chiều sâu</h2><svg viewBox="0 0 138 33" style="width:100%;font-family:Space Grotesk">{lop}</svg></div>',
      p("10/6/13/9", "<h2>Bốn chất liệu, một cách vẽ</h2><p>Vật nào cũng tô mảng phẳng. Chất liệu nằm ở mép và ở vài dấu nhỏ: thép có vạch ghép, sơn bong lộ mảng, đá có cạnh gãy, băng có góc nhọn và màu lạnh.</p>"),
      ud("8/9/13/13", "Bóng cứng một hướng, rìa khung tối dần, đèn vàng ấm ở chỗ làm việc.", "Cảnh có hàng trăm mảnh vỡ. Ánh sáng thay cho mũi tên chỉ đường, và cho thấy trạm đang ấm dần lên.", "Bỏ vân thép thật và phản chiếu bóng loáng. Vừa rối vừa quá sức một người vẽ.", lop="doc"))
