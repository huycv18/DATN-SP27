"""Trang 1 tới 15: mở đầu, tổng quan đề tài, phong cách mỹ thuật."""
from khung import *

MUC = {1: [("Giới thiệu đề tài", 5), ("Thể loại và cách chơi", 6), ("Bối cảnh, câu chuyện, thế giới", 7), ("Định hướng hình ảnh tổng thể", 8)],
       2: [("Sci-fi trong game", 9), ("Retro-futurism và Cassette Futurism", 10), ("Cyberpunk", 11), ("Art Nouveau", 12), ("Fauvism", 13), ("2D giả lập không gian 3D", 14), ("So sánh và lựa chọn", 15)],
       3: [("Thiết kế nhân vật game Sci-fi", 16), ("Tỷ lệ và cấu trúc cơ thể", 17), ("Trang phục phi hành gia", 18), ("Màu và cách phân biệt nhân vật", 19), ("Biểu cảm và tư thế", 20), ("Phân tích và định hướng tạo hình", 21)],
       4: [("Không gian vũ trụ", 22), ("Kiến trúc trạm và con tàu", 23), ("Nội thất và nơi sinh hoạt", 24), ("Máy móc và thiết bị", 25), ("Đạo cụ khai thác, sửa chữa", 26), ("Chất liệu, ánh sáng, chiều sâu", 27)],
       5: [("Logo game", 28), ("Typography", 29), ("Màu sắc nhận diện", 30), ("Biểu tượng và ký hiệu", 31), ("HUD game Sci-fi", 32), ("Giao diện game quản lý", 33), ("Bố cục poster, truyền thông", 34)],
       6: [("Tổng hợp đặc điểm hình ảnh", 35), ("Màu, chất liệu, hình khối", 36), ("Định hướng ba mảng thiết kế", 37), ("Kết luận và hướng phát triển", 38)]}

# 1. Bìa
mo()
trang(0, f'<div class="o" style="grid-area:1/1/4/9;font-size:10pt;font-weight:500;color:#fff;line-height:1.5">Trường Đại học Mỹ thuật Công nghiệp<br>Khoa Thiết kế Đồ họa</div>',
      f'<div class="o" style="grid-area:11/1/13/13;display:flex;justify-content:space-between;align-items:flex-end;color:#fff;overflow:visible"><div><img src="{anh("g:logo")[0]}" style="width:132mm;display:block"><div style="font-size:16pt;font-weight:600;margin-top:4mm;line-height:1.2">Visual Research & Design Foundation</div><div style="font-size:10pt;margin-top:1mm">Nghiên cứu hình ảnh và nền tảng thiết kế. Quyển tư liệu thực tập tốt nghiệp</div></div><div style="font-size:10pt;text-align:right;line-height:1.5">Nguyễn Anh Thơ, lớp ĐH22Đh G<br>Giảng viên hướng dẫn: Lê Huy</div></div>',
      lop="tran toi", nen=f'<img src="{anh("g:poster", (0, .345, 1, .765), w=2400)[0]}" style="position:absolute;left:0;top:0;width:297mm"><div style="position:absolute;inset:0;background:linear-gradient(#130C3000 70%,#130C30 86%)"></div>')

# 2. Trang tên
mo()
hang = "".join(f'<tr><td style="width:46mm;color:var(--mo);font-weight:500">{a}</td><td style="font-weight:600">{b}</td></tr>' for a, b in [
    ("Đề tài", "Nghiên cứu hình ảnh và nền tảng thiết kế cho game THE NOVENT"), ("Sinh viên", "Nguyễn Anh Thơ"), ("Lớp", "ĐH22Đh G"), ("Giảng viên hướng dẫn", "Lê Huy"), ("Đơn vị đào tạo", "Khoa Thiết kế Đồ họa, Trường Đại học Mỹ thuật Công nghiệp"), ("Năm học", "2026 - 2027")])
trang(0, f'<div class="o" style="grid-area:1/1/4/3"><img src="../../12-nhan-dien/pano/logo-truong.svg" style="width:24mm"></div>',
      t("5/1/8/8", "THE NOVENT", "Visual Research & Design Foundation. Quyển tư liệu thực tập tốt nghiệp."),
      f'<div class="o" style="grid-area:8/1/13/8;align-self:end"><table style="font-size:10pt">{hang}</table></div>',
      f("1/8/13/13", "g:poster", so=False))

# 3. Mục lục
mo()
cot = "".join(f'<div style="border-top:.5mm solid var(--muc);padding-top:2.4mm"><div style="display:flex;gap:3mm;align-items:baseline;margin-bottom:2mm"><b style="font-size:19pt;color:var(--cam);line-height:1">{CHUONG[c][0]}</b><b style="font-size:11pt;font-weight:600">{CHUONG[c][1]}</b></div>' + "".join(f'<div style="display:flex;justify-content:space-between;padding:.95mm 0;font-size:9pt"><span>{a}</span><b style="color:var(--tim)">{b:02d}</b></div>' for a, b in ds) + "</div>" for c, ds in MUC.items())
trang(0, t("1/1/3/9", "Mục lục", "Đi từ đề tài, tới phong cách, rồi tới từng phần của game."),
      f'<div class="o" style="grid-area:3/1/12/13;display:grid;grid-template-columns:repeat(3,1fr);gap:7mm 9mm;align-content:start">{cot}</div>',
      f'<div class="o" style="grid-area:12/1/13/13;display:flex;gap:12mm;align-items:end;font-size:9pt;color:var(--mo)"><span>Mở đầu <b style="color:var(--tim)">04</b></span><span>Tài liệu tham khảo, nguồn hình ảnh <b style="color:var(--tim)">39</b></span></div>')

# 4. Lời mở đầu
mo()
trang(0, t("1/1/3/8", "Lời mở đầu", "Trước khi vẽ thêm, em cần biết vì sao mình vẽ như vậy."),
      p("3/1/9/8", "<p>THE NOVENT là đồ án tốt nghiệp của em: hình ảnh cho một game bắt đầu từ một vụ nổ. Con tàu chở người đi tìm nhà mới vỡ tan, vài người tỉnh dậy trên một trạm hỏng và phải tự nhặt từng mảnh để sửa lại đường về.</p><p>Đề tài vũ trụ rất dễ vẽ theo quán tính: nền xanh tím, đèn neon, phi hành gia áo trắng. Em làm quyển này để không đi theo quán tính đó. Mỗi trang đi tìm một nguồn có thật, xem nguồn đó làm được gì, rồi mới quyết định lấy gì và bỏ gì cho THE NOVENT.</p><p>Quyển sách không thay cho artbook. Nó là phần nền phía sau: tư liệu, phân tích và lý do của những lựa chọn hình ảnh.</p>", "lon"),
      p("9/1/13/8", "<h2>Ba câu hỏi của quyển sách</h2><ul><li>Các game khoa học viễn tưởng đã kể chuyện bằng hình như thế nào?</li><li>Con tàu, trạm, bộ đồ và dụng cụ ngoài đời trông ra sao, hỏng ra sao?</li><li>THE NOVENT nên lấy gì, bỏ gì, và mỗi lựa chọn giải quyết việc gì trong game?</li></ul>"),
      f("1/8/8/13", "g:xuongiso", "Xưởng sửa chữa trên trạm Ember.", pos="50% 60%"),
      p("8/8/13/13", "<h2>Cách đọc một trang nghiên cứu</h2><table><tr><td>Tên và câu dẫn</td><td>Trang nói về cái gì, ý chính là gì</td></tr><tr><td>Hình có số</td><td>Số trang và số thứ tự. Nguồn đủ ở trang 39</td></tr><tr><td>Phân tích</td><td>Hình khối, màu, chất liệu, bố cục</td></tr><tr><td>Dải màu</td><td>Đo từ chính tấm hình, dài ngắn theo diện tích</td></tr><tr><td>Ô nền tím</td><td>Lấy gì cho THE NOVENT, dùng vì sao, bỏ gì</td></tr></table>"))

# 5. Giới thiệu đề tài
mo()
trang(1, '<div class="o so" style="grid-area:1/1/4/5">01</div>', t("4/1/7/6", "Giới thiệu đề tài", "Một game về việc sửa lại thứ đã vỡ."),
      p("7/1/10/6", "<p>THE NOVENT là game PC. Người chơi tỉnh dậy trên trạm Ember, giữa bãi xác của tàu mẹ Cradle. Mỗi ngày họ ra ngoài nhặt mảnh vỡ, khai thác quặng, bắt sinh vật lạ, rồi mang về sửa trạm và buôn bán. Trạm đủ sức thì rời neo.</p><p>Phần việc của em là hình ảnh: nhân vật, bối cảnh, đạo cụ, giao diện và truyền thông.</p>", "lon"),
      p("10/1/13/7", "<table><tr><td>Nền tảng</td><td>PC, dựng bằng Unity</td></tr><tr><td>Người chơi</td><td>Một mình hoặc chơi chung 2 đến 4 người</td></tr><tr><td>Góc nhìn</td><td>Nhìn chéo từ trên xuống, kiểu isometric</td></tr><tr><td>Dành cho</td><td>Người thích Dave the Diver, Subnautica, Stardew Valley</td></tr></table>"),
      lop="toi", nen=f'<img class="nenanh" src="{anh("g:b_da", w=2000)[0]}" style="object-position:60% 50%"><div style="position:absolute;inset:0;background:linear-gradient(90deg,#130C30F5 30%,#130C3055 68%,#130C3000)"></div>')

# 6. Thể loại
mo()
vong = [("Ra ngoài", "Oxy là đồng hồ"), ("Khai thác, bắt", "Mảnh vỡ, quặng, sinh vật"), ("Về sửa trạm", "Sửa khoang, chế đồ"), ("Buôn bán", "Đổi hàng lấy tiền Tally"), ("Nâng cấp", "Đi được xa hơn")]
sv = "".join(f'<g transform="translate({i * 53} 0)"><rect width="46" height="17" fill="{"#130C30" if i < 2 else "#5B47C7"}"/><text x="3.4" y="7.4" fill="#fff" font-size="4" font-weight="600">{a}</text><text x="3.4" y="13" fill="#CFC8FF" font-size="3.1">{b}</text>' + (f'<path d="M47.5 8.5h3.6m-1.6-1.8 1.8 1.8-1.8 1.8" fill="none" stroke="#F0901E" stroke-width="1"/>' if i < 4 else "") + "</g>" for i, (a, b) in enumerate(vong))
trang(1, t("1/1/3/9", "Bốn thể loại trong một ngày chơi", "Mỗi thể loại đòi hình ảnh một việc khác nhau."),
      f("3/1/8/4", "s:hardspace-5", "Khoa học viễn tưởng: cắt xác tàu ngoài quỹ đạo."), f("3/4/8/7", "s:outerwilds-0", "Phiêu lưu: nơi lạ luôn có một điểm sáng để đi tới."),
      f("3/7/8/10", "s:sleeper2-1", "Nhập vai: nhân vật lớn dần theo kỹ năng."), f("3/10/8/13", "s:dave-1", "Quản lý: đọc nhanh hàng, khách, tiền."),
      p("8/1/10/4", "<p><b>Sci-fi</b> cần thế giới tin được. Máy móc phải có vẻ dùng được.</p>"), p("8/4/10/7", "<p><b>Adventure</b> cần sự tò mò. Cảnh phải có lớp xa, lớp gần.</p>"),
      p("8/7/10/10", "<p><b>RPG</b> cần nhân vật đáng nhớ và nhìn ra được sự thay đổi.</p>"), p("8/10/10/13", "<p><b>Management</b> cần rõ ràng. Nhìn một lần biết phải làm gì.</p>"),
      f'<div class="o" style="grid-area:10/1/13/13"><h2>Một ngày trong THE NOVENT</h2><svg viewBox="0 0 264 34" style="width:100%;font-family:Space Grotesk">{sv}<rect y="24" width="158.4" height="2.4" fill="#130C30"/><rect x="158.4" y="24" width="105.6" height="2.4" fill="#5B47C7"/><text y="32" font-size="3.3" fill="#1A1433">Ngoài không gian, khoảng 60% thời gian chơi</text><text x="158.4" y="32" font-size="3.3" fill="#1A1433">Trong trạm và bến cảng, khoảng 40%</text></svg></div>')

# 7. Bối cảnh, câu chuyện
mo()
buoc = [("Rời đi", "Trái Đất cạn kiệt. Tàu mẹ Cradle chở người đi tìm nhà mới."), ("Vụ nổ", "Cradle bị phục kích và vỡ thành một bãi xác tàu."), ("Tỉnh dậy", "Bốn buồng ngủ trên trạm Ember. Trạm đang trôi vì hỏng."), ("Nhặt và sửa", "Thu thập, khai thác, sửa từng khoang, gặp lại người sống sót."), ("Rời neo", "Trạm đủ sức đi tiếp.")]
trang(1, t("1/1/4/6", "Bối cảnh, câu chuyện, thế giới", "Truyện hư cấu, nhưng mỗi mốc đều có một chuyện thật để bám."),
      f'<div class="o" style="grid-area:1/6/4/13;display:grid;grid-template-columns:repeat(5,1fr);gap:3mm">' + "".join(f'<div style="border-top:1.2mm solid {"var(--cam)" if i == 1 else "var(--tim)"};padding-top:1.6mm"><b>{i + 1}. {a}</b><p style="font-size:7.9pt;line-height:1.38;margin-top:.6mm">{b}</p></div>' for i, (a, b) in enumerate(buoc)) + "</div>",
      f("4/1/9/5", "m:noah", "Người và muôn loài lên tàu rời thảm họa."), f("4/5/9/9", "m:spektr2", "Tấm pin trạm Mir vỡ vì bị tàu chở hàng đâm năm 1997."), f("4/9/9/13", "m:phatau", "Thợ cắt xác tàu biển bằng tay, từng tấm một."),
      p("9/1/11/5", "<p><b>Gốc của chuyến đi.</b> Tàu Noah chở sự sống qua cơn lũ. Cradle cũng vậy, chỉ khác là con tàu vỡ giữa đường.</p>"),
      p("9/5/11/9", "<p><b>Gốc của trạm hỏng.</b> Trạm thật cũng thủng, cũng mất điện một phần mà người vẫn ở lại. Ember hỏng theo cách đó.</p>"),
      p("9/9/11/13", "<p><b>Gốc của nghề nhặt.</b> Xác tàu ngoài đời là nguồn sống của cả một bãi thợ. Bãi vỡ trong game cũng là nơi kiếm sống.</p>"),
      ud("11/1/13/13", "Tranh Noah cho ý chính, ảnh trạm Mir và bãi phá tàu cho cách vỡ, cách sửa.", "Có chuyện thật làm gốc thì người xem tin được thế giới, dù sinh vật và hành tinh là hư cấu.", "Bỏ cảnh nổ và chiến tranh hoành tráng. Truyện bắt đầu sau vụ nổ, khi mọi thứ đã im.", lop="ngang"))

# 8. Định hướng
mo()
trang(1, t("1/1/4/5", "Bốn cảm xúc phải nhìn ra được", "Cảm xúc là đầu bài. Phong cách chỉ là cách trả lời."),
      f("1/5/7/8", "m:mmu", "Cô độc. McCandless bay tự do, cách tàu hàng chục mét.", pos="50% 60%"), f("1/8/7/11", "m:mir", "Mất mát. Một phần trạm Mir đã bỏ, phần còn lại vẫn có người ở."),
      f("7/5/13/9", "m:carina", "Khám phá. Vách bụi trong tinh vân Carina."), f("7/9/13/13", "m:cupola2", "Hy vọng. Cửa sổ nhìn về nhà."),
      p("1/11/7/13", "<h2>Bằng gì</h2><p><b>Cô độc:</b> người nhỏ, khoảng trống lớn.</p><p><b>Mất mát:</b> đồ gãy vẫn còn dấu người dùng.</p><p><b>Khám phá:</b> nền nhiều lớp, có điểm sáng ở xa.</p><p><b>Hy vọng:</b> đèn ấm trên nền lạnh.</p>"),
      p("4/1/13/5", "<h2>Hình ảnh phải giải quyết bốn việc</h2><table><tr><td>1</td><td><b>Đọc được khi rất nhỏ.</b> Nhân vật chỉ cao khoảng 108 điểm ảnh trên màn.</td></tr><tr><td>2</td><td><b>Cảnh dày mà không rối.</b> Bãi vỡ có hàng trăm mảnh, người chơi vẫn phải thấy lối bay.</td></tr><tr><td>3</td><td><b>Cũ và hỏng mà không u ám.</b> Game buồn ở đầu và ấm dần lên.</td></tr><tr><td>4</td><td><b>Vừa sức nhóm nhỏ.</b> Cả game chỉ có một người vẽ 2D.</td></tr></table><p style='margin-top:3mm;color:var(--mo)'>Bốn việc này là thước đo để chọn phong cách ở trang 15 và được trả lời ở trang 38.</p>"))

# 9. Bản đồ Sci-fi
mo()
VT = dict(prey=(13, 14), alien=(89, 11), deadspace=(66, 9), observer=(71, 29), ascent=(46, 21), hardspace=(66, 47), cloudpunk=(35, 47), outerwilds=(80, 56), boti=(7, 73), transistor=(21, 62), lana=(38, 78), ftl=(53, 72), oni=(66, 84), sleeper=(79, 86))
bando = "".join(f'<img src="{anh(f"s:{k}-bia", (0, 0, 1, .92), w=420)[0]}" style="position:absolute;left:{x}%;top:{y}%;width:17mm;transform:translate(-50%,-50%)">' for k, (x, y) in VT.items())
for k in VT:
    NGUON.setdefault(("game", k), []).append("09")
trang(2, '<div class="o so" style="grid-area:1/1/4/4">02</div>', t("4/1/7/5", "Sci-fi trong game đang đứng ở đâu", "Xếp 14 game theo hai câu hỏi: công nghệ cũ hay mới, vẽ tả thực hay cách điệu."),
      p("7/1/13/5", "<p>Góc trên là các game tả thực. Công nghệ càng cũ và hỏng, không khí càng nặng, thường nghiêng sang kinh dị.</p><p>Góc dưới bên trái là các game cách điệu, sáng và sạch. Dễ gần, nhưng khó kể chuyện mất mát.</p><p>Góc dưới bên phải ít game hơn: đồ cũ, hỏng, nhưng vẽ bằng nét và mảng nên vẫn gần gũi. Đây là chỗ hợp với một câu chuyện buồn mà ấm.</p><p style='color:#9E97C4'>Vị trí là nhận định của em sau khi xem ảnh chính thức của từng game, không phải số đo.</p>"),
      f'<div style="grid-area:1/5/13/13;position:relative;margin:5mm 2mm 5mm 8mm;border-left:.4mm solid #8C7BF0;border-bottom:.4mm solid #8C7BF0"><div style="position:absolute;left:60%;top:66%;right:0;bottom:0;background:#F0901E22;border:.4mm solid #F0901E"></div>{bando}<div style="position:absolute;left:91%;top:74%;transform:translate(-50%,-50%);width:17mm"><img src="{anh("g:poster", w=500)[0]}" style="width:100%;border:.7mm solid #F0901E"></div>'
      '<b style="position:absolute;left:0;bottom:-6mm;color:#B7ABFF">Công nghệ mới, sạch</b><b style="position:absolute;right:0;bottom:-6mm;color:#B7ABFF">Công nghệ cũ, hỏng</b><b style="position:absolute;left:-7.5mm;top:0;writing-mode:vertical-rl;transform:rotate(180deg);color:#B7ABFF">Tả thực</b><b style="position:absolute;left:-7.5mm;bottom:0;writing-mode:vertical-rl;transform:rotate(180deg);color:#B7ABFF">Cách điệu</b></div>', lop="toi")

# 10. Cassette
mo()
trang(2, t("1/1/4/6", "Retro-futurism và Cassette Futurism", "Một bên là tương lai người xưa mơ. Một bên là tương lai lắp bằng đồ có thật."),
      p("4/1/8/6", "<p><b>Retro-futurism</b> là hình dung về tương lai của một thời đã qua. Từ này xuất hiện đầu những năm 1980. Tranh khu dân cư vũ trụ NASA đặt vẽ giữa thập niên 1970 là ví dụ rõ: sáng, tròn, lạc quan.</p><p><b>Cassette Futurism</b> hẹp hơn. Nó lấy đồ điện tử khoảng 1970 đến 1985 làm chất liệu: băng từ, màn hình bóng đèn, phím to, vỏ nhựa dày. Tên gọi này phổ biến trên mạng sau năm 2000, chưa rõ ai đặt.</p>"),
      f("1/6/6/10", "s:alien-1", "Bàn điều khiển đầy phím và màn hình lồi."), f("1/10/6/13", "m:colony5", "Tương lai lạc quan của năm 1976.", cat=(.13, .11, .87, .89)),
      f("6/6/9/8", "m:pet", "Vỏ kim loại, màn hình liền khối."), f("6/8/9/10", "m:vt100", "Nhựa kem ngả vàng."), f("6/10/9/13", "m:cassette", "Vật nhớ cầm được, bấm được, thay được."),
      pt("8/1/13/6", [("Hình khối", "Hộp vuông bo góc, nút lồi, tay cầm to. Nhìn là biết bấm vào đâu."), ("Màu", "Kem, be, xám ấm, thêm một màu nhấn cam hoặc đỏ."), ("Chất liệu", "Nhựa dày, sơn sần, ốc vít lộ. Cũ đi thì ngả vàng và trầy ở cạnh."), ("Cảm giác", "Máy có thể mở ra sửa. Màn hình cảm ứng phẳng thì không gợi được điều này.")], 2),
      ud("9/6/13/13", "Hộp ngực có đồng hồ kim, bộ đàm, băng cassette trong hòm đồ Trái Đất, dụng cụ có tay cầm to.", "Game nói về sửa chữa. Đồ phải trông như tháo ra được, vá lại được.", "Bỏ màn hình ba chiều lơ lửng ở đồ của người. Hình đó chỉ để cho công nghệ lạ.", hinhud("g:bandam") + hinhud("g:dotraidat")))

# 11. Cyberpunk
mo()
trang(2, f("1/1/8/8", "s:cloudpunk-0", "Thành phố đọc bằng đốm đèn, không bằng nét."), f("1/8/5/13", "s:ascent-11", "Tầng thấp: biển hiệu, máy bán hàng, sàn ướt."), f("5/8/8/10", "m:kabuki", "Biển hiệu chồng lớp."), f("5/10/8/13", "m:cuulong", "Khu nhà tự xây, dày đặc. Nguồn hình của nhiều đô thị Cyberpunk.", pos="50% 60%"),
      t("8/1/10/5", "Cyberpunk", "Mạnh về ánh sáng, nhưng kể một câu chuyện khác."),
      p("10/1/13/5", "<p>Cyberpunk gọi tên từ văn học đầu những năm 1980: công nghệ rất cao, đời sống rất thấp, thành phố bị các tập đoàn nắm giữ. Hình ảnh quen thuộc là đêm, mưa, neon, cơ thể gắn máy.</p>"),
      pt("8/5/13/9", [("Hình khối", "Dọc, chật, chồng tầng. Người bị ép giữa các khối nhà."), ("Màu", "Nền gần đen, đốm hồng, lam, cam rất rực."), ("Chất liệu", "Bê tông ướt, kính, dây điện, biển hiệu."), ("Bố cục", "Mắt đi theo đường đèn. Vùng tối giấu bớt chi tiết.")]),
      ud("8/9/13/13", "Cách đặt đèn: nền tối, vài đốm sáng dẫn mắt tới chỗ cần tới.", "Bãi vỡ có hàng trăm mảnh. Đèn cho người chơi biết mảnh nào đáng bay tới.", "Bỏ neon dày đặc, đô thị đông đúc và cơ thể gắn máy. THE NOVENT vắng người, cô độc, không có thành phố.", lop="doc"))

# 12. Art Nouveau
mo()
trang(2, t("1/1/3/7", "Art Nouveau", "Mượn đường cong dài, không mượn hoa văn."),
      p("3/1/6/5", "<p>Phong trào khoảng 1890 đến 1910, lấy đường cong của cây cỏ làm gốc cho cả tranh, áp phích, đồ sắt và nhà cửa. Một đường kéo dài có thể vừa là tóc, vừa là áo, vừa là khung.</p><p>Jen Zee, chỉ đạo mỹ thuật của Transistor, kể tên Klimt, Waterhouse và Mucha trong những người ảnh hưởng tới mình.</p>"),
      f("3/5/7/7", "m:guimard", "Sắt uốn như thân cây.", pos="50% 30%"), f("1/7/7/9", "m:mucha2", "Tóc thành hoa văn."), f("1/9/7/11", "m:mucha", "Dáng dài, nền phẳng.", pos="50% 25%"), f("1/11/7/13", "m:klimt", "Người lẫn vào mảng vàng."),
      f("7/1/13/6", "s:transistor-1", "Lưới vàng sau lưng nhắc tới Klimt, hàng rào nhọn nhắc tới sắt uốn."),
      pt("7/6/13/9", [("Đường nét", "Một nét dài, đổi độ dày, đi hết bóng dáng."), ("Mảng", "Nền phẳng, chi tiết dồn vào vài chỗ: tóc, cổ áo, khung."), ("Màu", "Trầm, ấm, có một màu kim loại làm điểm nhấn."), ("Bố cục", "Hình người nằm trong khung cong hoặc vòng tròn.")]),
      ud("7/9/13/13", "Nét cong dài cho dáng người, mái tóc Niamh, mỏm đá và vây sinh vật.", "Tàu và máy toàn khối vuông. Đường cong tách phần sống khỏi phần máy, nhìn là biết.", "Bỏ hoa văn trang trí dày. Thu nhỏ còn 108 điểm ảnh thì thành nhiễu.", hinhud("g:da", (.42, .02, .8, 1), "", "cover")))

# 13. Fauvism
mo()
trang(2, t("1/1/4/5", "Fauvism", "Màu không tả đúng vật. Màu tả đúng cảm giác."),
      p("4/1/8/5", "<p>Năm 1905, tranh của Matisse và Derain ở Salon mùa thu Paris bị gọi là của \"dã thú\" vì màu quá mạnh: mặt người có mảng xanh lá, nước sông màu vàng, bầu trời màu hồng.</p><p>Tranh vẫn đứng được vì độ sáng tối vẫn đúng. Đổi sang xám, hình khối vẫn đọc ra. Đây là bài học lớn nhất của trang này.</p>"),
      f("1/5/8/8", "m:matisse", "Bóng trên mặt là xanh lá, không phải nâu."), f("1/8/5/13", "m:derain", "Sông vàng và lục, cầu xanh chàm, trời hồng."), f("5/8/8/10", "m:matisse2", "Mỗi ô một màu.", pos="50% 40%"), f("5/10/8/13", "m:derain", "Cùng bức tranh, bỏ màu. Cầu, nước, thuyền vẫn tách nhau.", kieu="xam"),
      f'<div class="o" style="grid-area:8/1/10/7"><h2>Màu đo từ tranh và từ map</h2><div style="display:grid;grid-template-columns:27mm 1fr;gap:1.1mm 3mm;align-items:center;font-size:8pt"><span>Matisse, 1905</span>{dai("m:matisse")}<span>Derain, 1906</span>{dai("m:derain")}<span>THE NOVENT, Cảng</span>{dai("g:cang")}</div></div>',
      f("10/1/13/4", "g:cang", "Sàn thép tím, máy cam. Không vật nào giữ màu thật."), f("10/4/13/7", "g:cang", "Bỏ màu: xe và quầy vẫn tách khỏi sàn.", kieu="xam"),
      ud("8/7/13/13", "Mảng màu mạnh, không theo màu thật: sàn tím, bóng chàm, máy cam. Bóng đổi sang màu khác chứ không chỉ tối đi.", "Kim loại thật toàn màu xám. Tô đúng màu thật thì trạm lạnh và chán. Màu tím và cam giữ được cảm giác ấm giữa nơi hỏng hóc.", "Bỏ nét cọ loạn và nhiều màu rực cùng lúc. Mỗi cảnh chỉ một cặp màu chính, để người chơi không rối."))

# 14. 2D giả 3D
mo()
hop = lambda x, kind: {"ngang": f'<g transform="translate({x} 0)"><rect x="6" y="8" width="18" height="18" fill="#8C7BF0"/><path d="M2 26h26" stroke="#1A1433" stroke-width=".6"/></g>', "tren": f'<g transform="translate({x} 0)"><rect x="6" y="6" width="18" height="18" fill="#CFC8FF" stroke="#1A1433" stroke-width=".4"/></g>',
                       "iso": f'<g transform="translate({x} 0)"><path d="M15 4 26 10 15 16 4 10Z" fill="#CFC8FF"/><path d="M4 10v11l11 6V16Z" fill="#8C7BF0"/><path d="M26 10v11l-11 6V16Z" fill="#5B47C7"/></g>'}[kind]
trang(2, t("1/1/3/8", "2D giả lập không gian 3D", "Dỡ mái, nhìn chéo, chia lớp: ba mẹo có từ rất lâu."),
      f("3/1/8/6", "m:genji", "Tranh cuộn Nhật thế kỷ 12: vẽ nhà không mái để thấy người bên trong."),
      f("1/8/5/13", "s:transistor-0", "Sàn chéo, tường chỉ còn hai mặt."), f("5/8/8/13", "s:hades2-4", "Cảnh vẽ tay, nhân vật luôn sáng hơn nền."),
      f("3/6/8/8", "s:lana-7", "Tiền cảnh đen như màn sân khấu.", pos="15% 50%"),
      f'<div class="o" style="grid-area:8/1/11/5"><h2>Ba góc nhìn, một cái hộp</h2><svg viewBox="0 0 92 36" style="width:100%;font-family:Space Grotesk">{hop(0, "ngang")}{hop(31, "tren")}{hop(62, "iso")}<g font-size="3.5" fill="#1A1433" text-anchor="middle"><text x="15" y="33">Ngang: 1 mặt</text><text x="46" y="33">Từ trên: 1 mặt</text><text x="77" y="33">Chéo: 3 mặt</text></g></svg></div>',
      p("11/1/13/5", "<p>Nhìn chéo cho thấy ba mặt của vật cùng lúc. Một hình phẳng vẫn đọc ra khối, người chơi biết trước sau mà không cần xoay máy quay.</p>"),
      pt("8/5/13/8", [("Dỡ mái", "Bỏ trần và hai bức tường trước. Phòng thành một chiếc hộp mở."), ("Chia lớp", "Planet of Lana trộn hình 3D với hình 2D, che phía trước bằng mảng đen."), ("Tách nền", "Nền tối và ít tương phản, người và vật dùng được thì sáng.")]),
      ud("8/8/13/13", "Phòng dỡ mái, sàn hình thoi, ba lớp gần, giữa, xa.", "Người chơi cần thấy cả phòng để sắp việc, và thấy cả bãi vỡ để chọn đường bay.", "Bỏ chuyển động lên xuống. Bay trên một mặt phẳng thì dễ điều khiển hơn.", hinhud("g:b_xuong", (.12, 0, .8, 1), "", "cover")))

# 15. So sánh
mo()
bon = [("sleeper-3", "Citizen Sleeper", "Người tay vẽ, nhiều lớp áo, đặt trên cảnh ít màu.", "Nét mực, trang phục kể nghề.", "Màn nhiều chữ."), ("transistor-0", "Transistor", "Phố đêm nhìn chéo, đèn vàng trên nền lục.", "Đường cong, đèn dẫn mắt.", "Vẻ sang trọng."),
       ("lana-4", "Planet of Lana", "Cảnh lớn, người bé, nhiều lớp.", "Tương phản quy mô, chia lớp.", "Thiên nhiên xanh tươi."), ("boti-0", "Boti", "Khối tròn, màu rực, công nghệ như đồ chơi.", "Khối to, dễ gần.", "Bề mặt bóng, màu quá tươi.")]
o4 = "".join(f(f"3/{1 + i * 3}/6/{4 + i * 3}", f"s:{k}", "") + f'<div class="o" style="grid-area:6/{1 + i * 3}/8/{4 + i * 3};font-size:8.1pt;line-height:1.38">{dai(f"s:{k}")}<p style="margin-top:1.2mm"><b>{a}.</b> {b}</p><p><b style="color:var(--tim)">Học</b> {c} <b style="color:#B4590B">Bỏ</b> {d}</p></div>' for i, (k, a, b, c, d) in enumerate(bon))
DAU = {2: "●", 1: "◐", 0: "○"}
bang = [("Cassette Futurism", 2, 2, 2, 2, "Nền cho máy, đạo cụ, giao diện"), ("Retro-futurism", 1, 2, 2, 2, "Lấy hình tròn lớn, sự lạc quan"), ("Cyberpunk", 1, 0, 0, 1, "Lấy cách đặt đèn"), ("Art Nouveau", 0, 2, 1, 2, "Lấy đường cong dài"), ("Fauvism", 1, 2, 2, 2, "Lấy mảng màu mạnh"), ("2D giả lập 3D", 2, 2, 1, 1, "Bắt buộc theo góc nhìn")]
trang(2, t("1/1/3/13", "So sánh và lựa chọn", "Không phong cách nào trả lời đủ bốn việc, nên mỗi phong cách giữ một phần việc."), o4,
      '<div class="o" style="grid-area:8/1/13/9"><table style="font-size:8.6pt"><tr><th style="width:33mm">Phong cách</th><th>Kể chuyện sửa chữa</th><th>Đọc rõ khi nhỏ</th><th>Vừa sức một người vẽ</th><th>Buồn mà có hy vọng</th><th style="width:50mm">Quyết định</th></tr>' + "".join(f'<tr><td>{a}</td>' + "".join(f'<td style="font-family:Segoe UI Symbol;color:var(--tim);font-size:10pt;line-height:1">{DAU[v]}</td>' for v in d[:4]) + f"<td>{d[4]}</td></tr>" for a, *d in bang) + '</table><p style="font-size:7pt;color:var(--mo);margin-top:1mm"><span style="font-family:Segoe UI Symbol">●</span> tốt, <span style="font-family:Segoe UI Symbol">◐</span> được một phần, <span style="font-family:Segoe UI Symbol">○</span> yếu. Đánh giá của em theo bốn việc ở trang 08.</p></div>',
      ud("8/9/13/13", "Truyện tranh vẽ mực, tô mảng phẳng, đồ cũ kiểu cassette, nhìn chéo từ trên.", "Nét mực giữ được hình khi nhỏ. Mảng phẳng vẽ nhanh, một người theo được cả game. Đồ cũ kể chuyện sửa chữa.", "Bỏ tả thực và ánh sáng phức tạp vẽ sẵn vào hình.", ten="Hướng được chọn", lop="doc"))
