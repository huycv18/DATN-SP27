"""Trang 28 tới 40: đồ họa giao diện, tổng hợp, nguồn, bìa sau."""
from khung import *

# 28. Logo
mo()
lg = [("hardspace", "Chữ dập khuôn, bong sơn"), ("ascent", "Khối đặc, vai vuông"), ("observer", "Nét cắt xéo, gãy"), ("deadspace", "Cắt góc như thép tấm"), ("prey", "Nét mảnh, giãn rất xa"), ("alien", "Giãn chữ, để trống"), ("outerwilds", "Vân gỗ, rừng, lửa trại"), ("dave", "Khối vui, màu biển")]
trang(5, '<div class="o so" style="grid-area:1/1/4/4">05</div>', t("4/1/7/5", "Logo game", "Chữ phải kể được chất liệu của thế giới, trước cả khi người chơi đọc tên."),
      *[f(f"{1 + i // 4 * 3}/{5 + i % 4 * 2}/{4 + i // 4 * 3}/{7 + i % 4 * 2}", f"s:{k}-logo", c + ".", fit="contain", lop="dem") for i, (k, c) in enumerate(lg)],
      p("7/1/10/5", "<p>Logo game Sci-fi thường đi một trong hai đường. Chữ mảnh giãn xa cho cảm giác lạnh, rộng, vắng. Chữ đặc mòn cạnh cho cảm giác máy móc, sức nặng.</p><p>Game nào vui hoặc ấm thì gắn thêm một hình của thế giới vào chữ, như Outer Wilds và Dave the Diver.</p>"),
      f'<div class="o" style="grid-area:7/5/10/13;display:flex;align-items:center;border-top:.5mm solid #8C7BF0"><img src="{anh("g:logo")[0]}" style="width:100%"></div>',
      pt("10/1/13/5", [("Dính liền", "Các chữ chạm nhau, đọc như một con tàu ghép khoang."), ("Mòn", "Mép sần như sơn phun lên vỏ tàu cũ.")]),
      ud("10/5/13/13", "Chữ đặc, vuông, bong sơn. Các chữ cái ghép vào nhau thành một dải dài.", "Tên game nói về con tàu vỡ được ghép lại. Chữ cũng ghép như vậy, và dải ngang đặt được lên bìa, menu, sticker.", "Bỏ hiệu ứng phát sáng neon và chữ kim loại bóng."), lop="toi")

# 29. Typography
mo()
cap = [("Tiêu đề", "SemiBold", 600, 18, "Bãi xác tàu"), ("Mục đang chọn", "Medium", 500, 13, "Chơi tiếp"), ("Nội dung", "Regular", 400, 11, "Mang mảnh vỏ, quặng, cáp và bo mạch về đây."), ("Chú thích", "Regular", 400, 8.4, "Esc để quay lại")]
o = "".join(f'<tr style="line-height:1.2"><td style="padding:1mm 0;width:27mm;font-size:8pt;color:var(--mo);font-weight:500;vertical-align:middle">{a}<br>{b}</td><td style="padding:1mm 0;font-size:{c}pt;font-weight:{w};line-height:1.2;vertical-align:middle">{x}</td></tr>' for a, b, w, c, x in cap)
trang(5, t("1/1/3/7", "Typography", "Chữ trong game bị đọc nhanh, đọc nhỏ, và phải đủ dấu tiếng Việt."),
      f("3/1/7/5", "s:sleeper-1", "Chữ không chân, viết hoa, giãn rộng. Lạnh và kỹ thuật."), f("3/5/7/9", "s:hades2-1", "Tên bằng chữ trang trí, lời thoại bằng chữ không chân dễ đọc."), f("3/9/7/13", "s:ftl-9", "Chữ pixel. Đúng chất máy cũ, nhưng khó đặt dấu."),
      p("1/8/3/13", "<p>Ba game, ba giọng chữ. Người chơi nghe ra giọng của thế giới trước khi hiểu nghĩa từng câu.</p>"),
      f'<div class="o" style="grid-area:7/1/10/7;border-top:.5mm solid var(--muc);padding-top:2.5mm"><div style="font-size:30pt;font-weight:600;line-height:1.12;letter-spacing:-.01em">Nhặt từng mảnh,<br>dựng lại đường về.</div><p style="margin-top:2mm;color:var(--mo)">Space Grotesk, cỡ tiêu đề</p></div>',
      f'<div class="o" style="grid-area:7/7/10/13;border-top:.5mm solid var(--muc);padding-top:1mm"><table>{o}</table></div>',
      pt("10/1/13/7", [("Thử dấu", '<span style="font-size:14pt;font-weight:500;color:var(--muc);line-height:1.3">Ữ Ễ Ộ Ặ Ỵ Đ ẵ ổ ợ ử</span>'), ("Thử chữ dễ nhầm", '<span style="font-size:14pt;font-weight:500;color:var(--muc);line-height:1.3">0 O 1 l I 5 S 8 B</span>'), ("Số", "Oxy, tiền, khối lượng đổi liên tục nên chữ số phải rõ và đều."), ("Cách dòng", "Tiếng Việt có dấu trên và dưới, dòng cần thoáng hơn tiếng Anh.")], 2, "Phép thử với tiếng Việt"),
      ud("10/7/13/13", "Một họ chữ không chân, hơi kỹ thuật, bốn cỡ cố định. Bản vẽ hiện dùng Space Grotesk.", "Nét tròn mà vẫn có góc máy móc, đủ dấu tiếng Việt, đọc được ở cỡ nhỏ.", "Bỏ chữ pixel và chữ trang trí trong giao diện. Chữ mòn chỉ dành cho logo."))

# 30. Màu nhận diện
mo()
bia = [("alien", ), ("ascent", ), ("deadspace", ), ("hardspace", ), ("cloudpunk", ), ("dave", ), ("boti", ), ("outerwilds", )]
vai = [("#130C30", "Chàm đêm", "Nền, khung, khoảng trống", 46), ("#5B47C7", "Tím bãi vỡ", "Xác tàu, sàn, mảng lớn", 30), ("#9DB2F2", "Lam sương", "Ánh sáng phía xa", 14), ("#F0901E", "Cam sơn", "Logo, lối vào, thứ cần bấm", 7), ("#F4EFE6", "Phấn", "Viền, chữ, đường khung", 3)]
o = "".join(f'<div style="flex:{max(w, 15)};min-width:0"><i style="display:block;height:9mm;background:{m}"></i><b style="display:block;margin-top:1.4mm">{a}</b><span style="font-size:7.6pt;color:var(--mo);line-height:1.25;display:block">{m}<br>{b}</span></div>' for m, a, b, w in vai)
trang(5, t("1/1/3/9", "Màu sắc và nhận diện", "Người ta nhớ một game bằng một màu. THE NOVENT là cam trên nền tím."),
      *[f(f"3/{1 + i}/6/{2 + i}", f"s:{k}-bia", "", so=True) for i, (k,) in enumerate(bia)],
      '<div class="o" style="grid-area:6/1/7/9;display:grid;grid-template-columns:repeat(8,1fr);gap:4mm;align-content:start">' + "".join(dai(f"s:{k}-bia", None, 5) for (k,) in bia) + "</div>",
      p("7/1/9/9", "<p><b>Đọc từ tám tấm bìa.</b> Nhóm nặng nề dùng nền gần đen và một màu: lục của Alien, đỏ của The Ascent. Nhóm nhẹ nhàng dùng nền sáng, nhiều màu tươi. Trong tám bìa này chưa có bìa nào lấy cặp tím chàm và cam làm chính, nên THE NOVENT chọn chỗ đó.</p>"),
      f'<div class="o" style="grid-area:9/1/11/9"><div style="display:flex;gap:1.5mm">{o}</div></div>',
      f("1/9/11/13", "g:poster", "Poster: chàm và tím phủ gần hết, cam chỉ ở logo và ô cửa."),
      ud("11/1/13/13", "Nền chàm và tím chiếm phần lớn, cam chỉ vài phần trăm.", "Cam ngược với chàm nên rất ít cũng thấy. Người chơi quen dần: thấy cam là có việc để làm.", "Bỏ đỏ làm màu chính. Đỏ chỉ để báo nguy hiểm.", lop="ngang"))

# 31. Biểu tượng
mo()
kh = [("▽", "#F26B1D", "Việt"), ("◇", "#D6309B", "Niamh"), ("○", "#1FB5D6", "Người chơi 3"), ("□", "#D8E21F", "Người chơi 4")]
o = "".join(f'<div style="flex:1;text-align:center"><i style="display:block;background:{m};color:{"#1A1433" if i == 3 else "#fff"};font:600 26pt/19mm Segoe UI Symbol">{k}</i><b>{a}</b></div>' for i, (k, m, a) in enumerate(kh))
ic = "".join(f'<div style="flex:1;min-width:0;text-align:center"><img src="{anh("g:" + k, None, "", 700)[0]}" style="width:100%;height:16.5mm;object-fit:contain"><span style="font-size:8pt;line-height:1.25;display:block">{a}</span></div>' for k, a in [("res1", "Phế liệu"), ("res2", "Dây cáp"), ("res3", "Quặng"), ("res4", "Bo mạch"), ("nhatky", "Nhật ký"), ("blueprint", "Bản vẽ"), ("beacon", "Phao gọi về")])
trang(5, t("1/1/4/6", "Biểu tượng, ký hiệu, đồ họa phụ trợ", "Ký hiệu tốt là ký hiệu người lạ cũng đoán ra."),
      f("1/6/6/10", "m:dia", "Đĩa vàng trên tàu Voyager: chỉ có vòng tròn, vạch và hình, để người ngoài Trái Đất tự đọc."), f("1/10/4/13", "s:oni-4", "Mỗi lớp thông tin một màu phủ."), f("4/10/7/13", "s:hardspace-3", "Chế độ quét: phần cắt được sáng lên."),
      p("4/1/6/6", "<p>Biểu tượng trong game làm hai việc: báo nhanh, và giữ được khi không có màu. Vì vậy em nghĩ hình trước, màu sau.</p>"),
      f'<div class="o" style="grid-area:6/1/8/6"><div style="display:flex;gap:3mm">{o}</div></div>',
      p("6/6/7/10", "<p><b>Bốn hình cơ bản.</b> Không hình nào giống hình nào khi thu nhỏ hoặc in đen trắng.</p>"),
      f'<div class="o" style="grid-area:8/1/10/13;border-top:.5mm solid var(--muc);padding-top:2.5mm;display:flex;gap:5mm">{ic}</div>',
      pt("10/1/13/7", [("Vật phẩm", "Vẽ cùng một góc nghiêng, cùng nét viền, đặt giữa ô."), ("Ký hiệu người chơi", "Gắn trên ngực áo, trên HUD và trên bản đồ."), ("Vệt sơn", "Mục đang chọn có vệt quẹt phía sau."), ("Khung phấn", "Viền vẽ tay, dùng chung cho mọi bảng.")], 2),
      ud("10/7/13/13", "Bốn hình cơ bản cho người chơi, icon vẽ như vật thật cho đồ nhặt được.", "Người chơi nhìn túi đồ rất nhiều lần. Vật vẽ thật thì nhớ nhanh, không phải đọc tên.", "Bỏ icon nét mảnh kiểu ứng dụng điện thoại."))

# 32. HUD
mo()
hop = lambda x, y, w, h, m="#F0901E": f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#130C30" fill-opacity=".78" stroke="{m}" stroke-width=".35"/>'
chu = lambda x, y, s, a="start", c=1.75: f'<text x="{x}" y="{y}" font-size="{c}" fill="#fff" font-weight="600" text-anchor="{a}">{s}</text>'
hud = hop(2, 4.2, 21, 3.8) + '<rect x="9" y="5.4" width="12.8" height="1.4" fill="#9DB2F2"/>' + chu(3, 6.8, "Oxy") + hop(2, 9, 15, 3.6) + chu(3, 11.4, "Kho 12 / 30 kg") + hop(2, 24, 10, 7.5) + chu(3, 27.1, "Đồng đội") + '<text x="3" y="30.4" font-size="2.4" fill="#D6309B" font-family="Segoe UI Symbol">◇</text>' + "".join(hop(36 + i * 7.2, 45.6, 6.2, 6.2) + chu(39.1 + i * 7.2, 49.4, i + 1, "middle") for i in range(4)) + chu(50, 44.6, "Dụng cụ", "middle") \
    + '<circle cx="91" cy="10.6" r="6.6" fill="#130C30" fill-opacity=".78" stroke="#F0901E" stroke-width=".35"/>' + chu(91, 11.2, "Bản đồ", "middle") + hop(80, 19, 18, 5) + chu(81, 22.2, "Việc đang làm") + hop(82, 30, 16, 3.8) + chu(83, 32.6, "Vừa nhặt được") + hop(40, 4.2, 20, 3.8) + chu(50, 6.8, "Tên khu vực", "middle")
trang(5, t("1/1/3/6", "HUD trong game Sci-fi", "Cái gì đặt được vào thế giới thì không đưa lên màn."),
      f("1/6/5/9", "s:deadspace-1", "Máu nằm ngay trên lưng áo."), f("1/9/5/13", "s:hardspace-1", "Oxy, nhiên liệu ở mép dưới, giữa màn để trống."),
      f("3/1/7/4", "s:ftl-0", "Rất nhiều số, nhưng số nào cũng ở yên một chỗ."), f("5/4/7/6", "s:hades2-2", "Gần như không có khung."),
      p("3/4/5/6", "<p>Bốn game, từ ít tới nhiều thông tin. Điểm chung: số nào cũng nằm ở mép màn.</p>"),
      f("5/6/11/13", "g:b_baixe", "Sơ đồ vùng HUD ngoài không gian, chưa phải giao diện cuối.", ve=hud),
      pt("7/1/13/6", [("Oxy trước hết", "Oxy là đồng hồ của chuyến đi nên đứng ở góc mắt đọc đầu tiên, trên bên trái."), ("Kho ngay dưới", "Hết chỗ chứa cũng là lý do phải quay về, nên đặt cạnh Oxy."), ("Dụng cụ ở dưới", "Bốn ô khớp bốn phím số, gần tay."), ("Bên phải là nơi đi tới", "Bản đồ, việc đang làm, đồ vừa nhặt.")]),
      ud("11/6/13/13", "Thông tin dồn ra bốn mép, giữa màn để trống.", "HUD che giữa màn là mất đường bay.", "Bỏ khung kính mũ bảo hiểm quanh màn.", lop="ngang"))

# 33. UI quản lý
mo()
trang(5, t("1/1/3/8", "UI/UX trong game quản lý", "Người chơi đang mệt sau chuyến bay. Màn quản lý phải là chỗ nghỉ."),
      f("3/1/6/4", "s:dave-1", "Tiền trên trái, việc cần làm hiện ngay trên đầu khách."), f("3/4/6/7", "s:oni-6", "Mỗi lớp thông tin tách riêng, bật từng lớp."), f("6/1/9/4", "s:sleeper-2", "Việc có thể làm gắn thẳng vào địa điểm."), f("6/4/9/7", "s:ftl-7", "Ô kéo thả, thông tin món đồ mở bên cạnh."),
      f("1/8/5/13", "g:menu", "Menu chính: bên trái chọn, bên phải là thế giới."), f("5/7/9/10", "g:thoai", "Hội thoại: người nói lớn, phòng vẫn thấy.", pos="0 50%"), f("5/10/9/13", "g:caidat", "Cài đặt: một dòng sáng, còn lại lùi xuống."),
      pt("9/1/13/7", [("Một màn, một việc", "Mỗi màn chỉ có một thứ nổi nhất."), ("Bốn trạng thái", "Bình thường, đang chọn, không dùng được, đã xong. Trạng thái nào cũng có hình riêng ngoài màu."), ("Phím ở cuối màn", "Luôn cùng một chỗ, vẽ thành hình phím bấm."), ("Không rời thế giới", "Bảng mở đè lên phòng, không chuyển sang nền trống.")], 2),
      ud("9/7/13/13", "Bảng chàm viền phấn, chữ sáng, một màu cam cho mục đang chọn.", "Trong trạm, người chơi sắp đồ, chế đồ, bán hàng liên tục. Ba màn dùng chung một cách trình bày thì chỉ phải học một lần.", "Bỏ bảng số dày như phần mềm. Chi tiết chỉ mở ra khi người chơi hỏi tới."))

# 34. Poster
mo()
ve = lambda d, x="": f'<g fill="none" stroke="#130C30" stroke-width="3" stroke-opacity=".6">{d}</g><g fill="none" stroke="#fff" stroke-width="1.2">{d}</g>{x}'
trang(5, t("1/1/3/7", "Bố cục poster", "Bìa trên cửa hàng chỉ to bằng ngón tay, vẫn phải đọc được."),
      f("3/1/7/3", "s:hardspace-bia", "Vòng tròn: mắt bị giữ trong mũ.", ve=ve('<circle cx="50" cy="92" r="41"/>')), f("3/3/7/5", "s:transistor-bia", "Đường chéo: thanh kiếm cắt khung.", ve=ve('<path d="M8 82 96 26"/>')),
      f("3/5/7/7", "s:observer-bia", "Trục giữa: gương mặt nhìn thẳng.", ve=ve('<path d="M50 12V140M14 72H86"/>')), f("7/1/11/3", "s:dave-bia", "Chữ trên, người dưới: đọc theo thứ tự.", ve=ve('<path d="M8 8H92V52H8ZM20 62H80V142H20Z"/>')),
      f("7/3/11/5", "s:lana-bia", "Khoảng trống: trời chiếm hai phần ba.", ve=ve('<path d="M4 100H96"/>')), f("7/5/11/7", "s:alien-bia", "Nền tối giấu gần hết, chỉ để một nguồn sáng.", ve=ve('<circle cx="50" cy="72" r="26"/>')),
      f("1/7/11/11", "g:poster", "Dây nối kéo mắt từ người này sang người kia, rồi xuống logo.", ve=ve('<path d="M17 101Q38 104 41 91L55 74"/><path d="M9 113.5H91V127.5H9Z"/>') ),
      p("1/11/11/13", "<h2>Sáu nguyên tắc</h2><p><b>Phân cấp.</b> Dây nối và hai người, rồi tới logo.</p><p><b>Tương phản.</b> Người đen trên nền sáng.</p><p><b>Khoảng trống.</b> Vùng sáng ở giữa để trống.</p><p><b>Căn chỉnh.</b> Logo và khẩu hiệu cùng trục.</p><p><b>Dẫn hướng.</b> Dây lưới và mép xác tàu.</p><p><b>Tỷ lệ.</b> Người nhỏ, tàu rất lớn.</p>"),
      ud("11/1/13/13", "Bóng người trên nền sáng, một đường dẫn, logo cam ở dưới.", "Người chưa biết game vẫn hiểu: hai người đang giúp nhau mang một thứ về.", "Bỏ kiểu xếp đủ mặt nhân vật lên bìa. Thu nhỏ thì không còn thấy ai.", lop="ngang"))

# 35. Tổng hợp
mo()
trang(6, '<div class="o so" style="grid-area:1/1/4/4">06</div>', t("4/1/7/5", "Mỗi phần trong một khung hình đều truy được về nguồn", "Bảy số trên hình, bảy trang nghiên cứu."),
      f("1/5/9/13", "g:thoai", "Màn hội thoại với Ingrid ở xưởng.", ve=cham([(15.3, 38, 1), (33, 26.5, 2), (60, 27, 3), (54, 36, 4), (26, 9, 5), (38, 5.5, 6), (72, 41.3, 7)], 1.7)),
      '<div class="o" style="grid-area:9/5/13/13"><table><tr><th style="width:7mm"></th><th style="width:46mm">Trong hình</th><th>Học từ đâu</th><th style="width:13mm">Trang</th></tr>' + "".join(f'<tr style="line-height:1.2"><td style="color:var(--cam);padding:.95mm 0">{i + 1}</td><td style="padding:.95mm 2mm .95mm 0"><b>{a}</b></td><td style="padding:.95mm 2mm .95mm 0">{b}</td><td style="padding:.95mm 0">{c}</td></tr>' for i, (a, b, c) in enumerate([
          ("Dáng tròn, vững", "Hình gốc và bóng dáng riêng cho mỗi người", "17"), ("Cờ lê lớn hơn người", "Đồ vật nói thay nghề", "16, 20"), ("Máy cam trên sàn tím", "Fauvism: màu theo cảm giác, không theo vật", "13"), ("Phòng dỡ mái, nhìn chéo", "Tranh cuộn Genji, Transistor, Hades II", "14"),
          ("Đèn vàng ở góc làm việc", "Cách đặt đèn của Cyberpunk", "11, 27"), ("Dụng cụ treo kín tường", "Nội thất trạm thật, Cassette Futurism", "10, 24"), ("Khung phấn, một dòng chữ", "Một màn chỉ làm một việc", "29, 33")])) + "</table></div>",
      p("7/1/13/5", "<p>Trang này gom lại cả quyển. Không phần nào được chọn chỉ vì đẹp.</p><p><b>Từ game</b> em lấy cách nhìn, cách chia lớp, cách dẫn mắt.</p><p><b>Từ hội họa</b> em lấy màu và đường cong.</p><p><b>Từ đồ thật</b> em lấy cấu tạo, chỗ hỏng và chỗ vá.</p><p>Ba nguồn gặp nhau ở một ý: thứ đã vỡ vẫn sửa được.</p>", "lon"), lop="toi")

# 36. Màu, chất liệu, hình khối
mo()
kv = [("Bãi xe", "g:baixe"), ("Vương miện đá", "g:da"), ("Kho lạnh", "g:kholanh"), ("Xưởng", "g:xuong"), ("Cảng", "g:cang")]
o = "".join(f'<div style="min-width:0"><img src="{anh(k, None, "", 900)[0]}" style="width:100%;height:27mm;object-fit:cover;display:block">{dai(k, None, 6, True)}<b>{a}</b></div>' for a, k in kv)
hk = [('<rect x="6" y="6" width="28" height="22" rx="3"/><rect x="38" y="13" width="18" height="15" rx="2"/>', "Hộp bo góc", "Máy, phòng, dụng cụ. Con người làm ra."), ('<path d="M4 28C8 6 36 0 58 10 42 8 24 14 20 28Z"/>', "Đường cong dài", "Đá, sinh vật, tóc. Phần còn sống."), ('<path d="M6 28 14 6l7 14L31 2l6 17 12-11 8 20Z"/>', "Góc gãy", "Vết vỡ, băng, phản diện. Phần nguy hiểm.")]
o2 = "".join(f'<div style="flex:1"><svg viewBox="0 0 62 30" style="height:19mm;display:block" fill="#5B47C7">{a}</svg><b>{b}</b><p style="line-height:1.35">{c}</p></div>' for a, b, c in hk)
cl = [("Thép vá", "g:da", (.45, .2, .62, .42), "Vạch ghép, tấm vá"), ("Sơn bong", "g:neo", (.24, .1, .42, .36), "Mảng cam lộ thép"), ("Đá", "g:da", (.62, .62, .8, .86), "Cạnh gãy, mảng lớn"), ("Băng", "g:kholanh", (.74, .5, .9, .76), "Góc nhọn, màu lạnh")]
o3 = "".join(f'<div style="flex:1;min-width:0"><img src="{anh(k, c, "", 700)[0]}" style="width:100%;height:23mm;object-fit:cover;display:block"><b>{a}</b><p style="font-size:8.2pt;line-height:1.3;color:var(--mo)">{b}</p></div>' for a, k, c, b in cl)
trang(6, t("1/1/3/13", "Bảng màu, chất liệu, ngôn ngữ hình khối", "Ba bảng để mở ra mỗi khi vẽ thứ mới."),
      f'<div class="o" style="grid-area:3/1/7/13"><h2>Màu: khu nào cũng bắt đầu từ tím chàm, cam là điểm nhấn</h2><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:4mm">{o}</div></div>',
      f'<div class="o" style="grid-area:7/1/10/7;border-top:.5mm solid var(--muc);padding-top:2mm"><h2>Hình khối</h2><div style="display:flex;gap:5mm">{o2}</div></div>',
      f'<div class="o" style="grid-area:7/7/10/13;border-top:.5mm solid var(--muc);padding-top:2mm"><h2>Chất liệu</h2><div style="display:flex;gap:4mm">{o3}</div></div>',
      ud("10/1/13/13", "Mỗi vật mới phải trả lời ba câu: thuộc nhóm hình nào, làm bằng gì, phần nào được màu cam.", "Có ba câu này thì vật vẽ sau vẫn khớp vật vẽ trước, kể cả khi cách nhau vài tháng.", "Bỏ màu ngoài bảng khi không có lý do. Màu lạ chỉ dành cho sinh vật và công nghệ lạ.", hinhud("g:dl_driftmoth") + hinhud("g:dl_skitter-ray") + hinhud("g:dl_arc-eel"), ten="Dùng ba bảng này thế nào"))

# 37. Ba mảng
mo()
cotb = lambda c, k, cat, ten, chon, loai, vi, pos="50% 20%": f'<div class="o" style="grid-area:3/{c}/13/{c + 4};display:flex;flex-direction:column"><img src="{anh(k, cat)[0]}" style="width:100%;height:62mm;object-fit:cover;object-position:{pos};flex:none"><b style="font-size:13pt;font-weight:600;margin:3mm 0 1.5mm">{ten}</b><h2 style="color:var(--tim);margin:1mm 0 .6mm">Chọn</h2><div class="chu"><ul>' + "".join(f"<li>{x}</li>" for x in chon) + f'</ul></div><h2 style="color:#B4590B;margin:3mm 0 .6mm">Loại</h2><p>{loai}</p><h2 style="margin:3mm 0 .6mm">Vì sao</h2><p>{vi}</p></div>'
trang(6, t("1/1/3/13", "Định hướng ba mảng thiết kế", "Chọn gì, loại gì, và vì sao."),
      cotb(1, "g:ngoai", (.1, .13, .71, .94), "Nhân vật", ["Mỗi người một hình gốc, một bóng dáng", "Đồ phi hành gia có cấu tạo thật", "Màu đi kèm ký hiệu ▽ ◇ ○ □".replace("▽ ◇ ○ □", '<span style="font-family:Segoe UI Symbol">▽ ◇ ○ □</span>')], "Giáp lính, cơ thể gắn máy, tỷ lệ người mẫu giống nhau.", "Nhân vật rất nhỏ trên màn, nhìn từ trên, có khi bốn người cùng lúc. Bóng dáng là thứ còn lại cuối cùng."),
      cotb(5, "g:s_baixe", None, "Môi trường", ["Nhìn chéo, phòng dỡ mái, ba lớp sâu", "Sàn tím, bóng chàm, máy cam", "Đồ cũ, vết vá, dấu người từng ở"], "Phòng trắng sạch, thành phố neon, vân kim loại thật.", "Người chơi sửa từng khoang nên phải thấy chỗ hỏng và chỗ đã sửa. Ánh sáng làm việc của mũi tên chỉ đường."),
      cotb(9, "g:menu", None, "Đồ họa và giao diện", ["Logo ghép khối, mòn cạnh", "Bảng chàm, viền phấn, một màu cam", "Thông tin ở bốn mép, giữa màn để trống"], "Màn hình ba chiều phát sáng, khung kính mũ, bảng số dày.", "Người chơi đang bay hoặc đang mệt. Màn hình chỉ được nói một việc mỗi lúc.", "0 50%"))

# 38. Kết luận
mo()
vd = [("Đọc được khi rất nhỏ", "Bóng dáng riêng, nét mực đậm, ký hiệu trên ngực", "17, 18, 19"), ("Cảnh dày mà không rối", "Rìa tối, đèn vàng dẫn mắt, HUD ở bốn mép", "11, 27, 32"), ("Cũ và hỏng mà không u ám", "Màu tím và cam, đồ sinh hoạt, đèn ấm dần", "13, 24, 36"), ("Vừa sức một người vẽ", "Mảng phẳng, bóng cứng, bảng màu dùng chung", "15, 21, 36")]
buoc = [("Nhân vật người chơi", "Đưa hình vẽ sang mô hình 3D, giữ nét và mảng."), ("Giao diện trong Unity", "Thử HUD khi bay thật, xem chỗ nào che mắt."), ("Khu vực mới", "Vẽ tiếp theo ba bảng ở trang 36."), ("Truyền thông", "Trang cửa hàng, ảnh chụp màn hình, trailer.")]
trang(6, t("1/1/3/9", "Kết luận và định hướng phát triển", "Bốn việc nêu ở trang 08 đã có lời giải. Phần còn lại phải thử trong game."),
      '<div class="o" style="grid-area:3/1/7/9"><table style="font-size:9.6pt"><tr><th>Việc phải giải quyết</th><th>Lời giải đã chọn</th><th style="width:24mm">Xem trang</th></tr>' + "".join(f'<tr><td style="width:55mm;padding:2.3mm 3mm 2.3mm 0">{a}</td><td style="padding:2.3mm 3mm 2.3mm 0">{b}</td><td style="padding:2.3mm 0">{c}</td></tr>' for a, b, c in vd) + "</table></div>",
      p("7/1/10/9", "<p>Sau quá trình nghiên cứu, em không chọn một phong cách có sẵn. Em chọn một cách làm: lấy cấu tạo từ đồ thật, lấy màu từ hội họa, lấy cách nhìn từ game, rồi vẽ lại bằng nét mực và mảng phẳng.</p><p>Điều em giữ lại lớn nhất là hình ảnh phải làm việc cho câu chuyện. THE NOVENT nói về sửa chữa, nên vết vá không phải lỗi cần giấu. Nó là phần đẹp nhất của con tàu.</p>", "lon"),
      f'<div class="o" style="grid-area:10/1/13/9;border-top:.5mm solid var(--muc);padding-top:2mm"><h2>Bước tiếp theo</h2><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4mm">' + "".join(f'<div><b style="color:var(--cam);font-size:15pt;line-height:1.1">{i + 1}</b><br><b>{a}</b><p style="line-height:1.38">{b}</p></div>' for i, (a, b) in enumerate(buoc)) + "</div></div>",
      f("1/9/13/13", "g:cang", "Bến cảng, nơi trạm Ember bắt đầu đông người trở lại.", pos="62% 50%"))

# 39. Nguồn
mo()
tr = lambda ds: ", ".join(sorted(set(ds), key=lambda x: [int(v) for v in x.split(".")]))
game = "".join(f'<li><b>{esc(STEAM[g]["ten"].title() if g == "dave" else STEAM[g]["ten"])}</b>, {esc(", ".join(STEAM[g]["lam"]))}, {NAM[g]}. Hình {tr(v)}</li>' for (n, g), v in sorted(NGUON.items(), key=lambda x: x[0][1]) if n == "game")
def link(k):
    u = MO[k]["nguon"]
    return "NASA " + u.rsplit("/", 1)[1] if "images.nasa.gov" in u else "Wikimedia Commons"
TEN = dict(alht2="Bản vẽ giá dụng cụ Apollo, 1970", bennu="Bề mặt tiểu hành tinh Bennu, 2019", buonglai="Buồng lái tàu con thoi, STS-110, 2002", buongngu="Samantha Cristoforetti trong buồng ngủ ISS, 2014", carina="Vách bụi Carina, kính James Webb, 2022",
           console2="Clifford Charlesworth ở phòng điều khiển, 1968", cupola="Koichi Wakata ở vòm Cupola, 2014", cupola2="Sophie Adenot ở vòm Cupola, 2026", dia="Đĩa vàng Voyager, 2011", emu="Bộ EMU, chuyến STS-131, 2010", hopup="Bữa ăn trên module Zvezda, 2009",
           mir="Module Spektr của trạm Mir, 1997", mmu="Bruce McCandless bay tự do, 1984", mmu3="Bruce McCandless mặc thử EMU/MMU, 1982", pgt="Jessica Meir và súng vặn ốc, 2020", soc="Vande Hei, Kimbrough và Pesquet, 2021", spektr2="Tấm pin Spektr bị vỡ, 1997", xemu2="Mẫu áo xEMU, 2019")
def dongmo(k, v):
    ten = f"{MOTA[k][0]}, {MOTA[k][1]}" if k in MOTA else TEN[k]
    gp = MO[k]["giayphep"].replace("Public domain", "")
    return f'<li><b>{esc(ten[:74])}</b>. {esc(link(k))}{f", {gp}" if gp else ""}. Hình {tr(v)}</li>'
mos = "".join(dongmo(k, v) for (n, k), v in sorted(NGUON.items(), key=lambda x: (x[0][1] not in MOTA, x[0][1])) if n == "mo")
bai = "".join(f"<li>{x}</li>" for x in ["<b>Jen Zee</b>, phỏng vấn về Transistor, Nerdy But Flirty, 2013", "<b>Transistor và Art Nouveau</b>, Swarthmore Phoenix, 2016", "<b>Adam Stjärnljus</b>, về Planet of Lana, Game Developer", "<b>Retrofuturism, Cassette futurism, Cyberpunk, Fauvism, Art Nouveau</b>, các mục từ trên Wikipedia tiếng Anh, xem tháng 12/2026", "<b>Machado và cộng sự</b>, mô hình mô phỏng mù màu, 2009 (trang 19)", "<b>NASA</b>, phần mô tả kèm ảnh về Mir, Apollo, Voyager, EMU và xEMU"])
trang(6, t("1/1/3/9", "Tài liệu tham khảo, nguồn hình ảnh", "Số sau chữ Hình là số ghi dưới mỗi hình trong sách."),
      f'<div class="o nguon" style="grid-area:3/1/13/13"><h2>Hình từ game</h2><p>Ảnh giới thiệu, bìa và logo do nhà phát hành đăng trên trang Steam của từng game. Bản quyền thuộc các hãng, dùng ở đây để nghiên cứu.</p><ul>{game}</ul><h2>Ảnh tư liệu và tranh</h2><p>Không ghi giấy phép nghĩa là ảnh thuộc phạm vi công cộng.</p><ul>{mos}</ul><h2>Bài viết</h2><ul>{bai}</ul><h2>Hình của THE NOVENT</h2><p>Hình ghi THE NOVENT là concept của đồ án. Khi dựng hình có dùng công cụ AI hỗ trợ, sau đó chọn, sửa và ghép lại theo style guide của dự án.</p></div>')

# 40. Bìa sau
mo()
trang(0, f'<div class="o" style="grid-area:5/1/9/13;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff"><img src="{anh("g:logo")[0]}" style="width:120mm"><p style="font-size:13pt;font-weight:500;margin-top:7mm">Nhặt từng mảnh, dựng lại đường về.</p></div>',
      '<div class="o" style="grid-area:11/1/13/13;display:flex;justify-content:space-between;align-items:flex-end;color:#CFC8FF;font-size:9pt;line-height:1.5"><span>Visual Research & Design Foundation<br>Nguyễn Anh Thơ, lớp ĐH22Đh G</span><span style="text-align:right">Khoa Thiết kế Đồ họa<br>Trường Đại học Mỹ thuật Công nghiệp, 2026 - 2027</span></div>',
      lop="tran toi", nen=f'<img class="nenanh" src="{anh("g:poster", (0, .075, 1, .40), w=2400)[0]}" style="opacity:.34">')
