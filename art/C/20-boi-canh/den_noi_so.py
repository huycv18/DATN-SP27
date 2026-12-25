# Số của den_noi.py. Mốc phòng Ember: chân người trên ảnh; Cinder và vùng: tâm khung.
_k1 = (245, 169, -5.75, 9.4)
def _d1(*so): return [(t, x, y, c, r, m, k, g) for (t, x, y, c, g), (r, m, k) in zip((("buong", 185, 205, .5, "dãy buồng ngủ đông"), ("den-tay", 139, 129, 1.6, "Đèn vách tây"), ("den-giua", 257, 82, 2., "Đèn vách sau"), ("den-dong", 326, 107, 1.6, "Đèn cạnh cửa")), so)]
# hai bản cùng một bức tranh nên khác nhau hẳn nhờ đèn: hỏng thì lạnh và lụi, sửa xong thì ấm cả phòng
noi("KH01-hong", .46, HONG, _k1, *_d1((3.8, LN, .85), (2.2, HPD, .5), (2., HPD, .3), (2., HPD, .4)), ten="Buồng ngủ đông")
noi("KH01-da-sua", .95, SUA, _k1, *_d1((6.4, "#FFE0C0", 1.4), (3.4, HPD, .9), (3.6, HPD, .9), (3.2, HPD, .8)), bong=.55, ten="Buồng ngủ đông")
noi("KH02-da-sua", .78, SUA, (367, 181, 4.4, 3.8), ("vong-cua", 402, 128, 1.1, 4.4, "#CFE2FF", 1.2, "vòng cửa ra ngoài"), ("den-tay", 291, 135, 1.6, 2.2, HPD, .6, "Đèn cạnh tủ đồ bay"), ("den-sau", 362, 90, 2., 2.4, HPD, .6, "Hai đèn vách sau"), ("den-dong", 440, 125, 1.4, 2., HPD, .5, "Đèn cạnh vòng cửa"), ("bang", 362, 125, 1., 1.8, LAM, .4, "Bảng điều khiển"), bong=.7, ten="Cửa khí")
noi("KH03-da-sua", .78, SUA, (363, 202, 4.4, .2), ("den-cua", 325, 137, 2., 4.6, HPD, 1.15, "đèn cửa nâng"), ("ke", 410, 155, 1., 2.6, LAM, .5, "Dải LED kệ hàng"), ("bang", 327, 168, 1.2, 1.9, LAM, .4, "Bảng số lượng"), ("den-dong", 461, 163, 1.5, 2., HPD, .5, "Đèn vách đông"), ("ban", 432, 232, .7, 1.8, LAM, .35, "Bàn băng chuyền"), bong=.7, ten="Kho")
_k4 = (357, 230, -5.6, -5.8)
noi("KH04-hong", .54, HONG, _k4, ("toi", 336, 193, 1.8, 4., HP, 1.1, "đèn trên tời, chập chờn"), ("den-sau", 333, 140, 1.6, 2.2, HPD, .55, "Đèn vách sau"), ("man", 426, 172, 1.3, 2.2, LAM, .45, "Màn lực kéo nhiễu"), ("den-tay", 274, 200, 1.1, 1.8, HPD, .4, "Đèn vách tây"), ten="Khoang neo")
noi("KH04-da-sua", .85, SUA, _k4, ("toi", 336, 193, 1.8, 4.8, HPD, 1.25, "đèn trên tời"), ("den-sau", 333, 140, 1.6, 2.4, HPD, .5, "Đèn vách sau"), ("man", 426, 172, 1.3, 2.4, LAM, .5, "Màn lực kéo"), ("den-tay", 274, 200, 1.1, 2., HPD, .45, "Đèn vách tây"), bong=.55, ten="Khoang neo")
_k5 = (315, 162, -1., 9.6)
noi("KH05-hong", .54, HONG, _k5, ("den-khan", 324, 100, 1.7, 4.6, HP, 1.3, "đèn khẩn, vì lò đang tắt"), ("man", 230, 126, .9, 2., LAM, .4, "Màn lò nhiễu"), ("led", 310, 165, 0, 2.2, LAM, .35, "Dải LED còn sót"), ten="Xưởng")
noi("KH05-da-sua", .85, SUA, _k5, ("lo", 202, 150, .9, 5., "#FF8A3C", 1.6, "lò tinh chế đang cháy"), ("tay-may", 268, 118, 1., 2.6, "#D9E6FF", .45, "Đèn bàn chế tạo"), ("man", 230, 126, .9, 2., LAM, .4, "Màn lò"), ("ke", 385, 150, .8, 2.2, LAM, .35, "Kệ thành phẩm"), bong=.6, ten="Xưởng")
_k6 = (360, 203, -.6, -5.4)
noi("KH06-hong", .54, HONG, _k6, ("man", 415, 146, 1.5, 4.4, LAM, 1.05, "dãy màn liên lạc, nhiễu"), ("den-sau", 350, 117, 2.1, 2.6, HPD, .6, "Đèn vách sau"), ("tu-may", 440, 205, .6, 1.8, LAM, .35, "Tủ máy"), ("led", 372, 202, 0, 1.6, LAM, .35, "Dải LED còn sót"), ten="Khoang liên lạc")
noi("KH06-da-sua", .85, SUA, _k6, ("man", 415, 146, 1.5, 5., "#9CCBFF", 1.25, "dãy màn liên lạc"), ("den-sau", 350, 117, 2.1, 2.8, HPD, .6, "Đèn vách sau"), ("quay", 325, 205, .9, 2.8, HPD, .7, "Quầy bán"), ("cua-so", 292, 248, .4, 1.8, HPD, .4, "Đèn vách nam"), ("tu-may", 440, 205, .6, 1.8, LAM, .35, "Tủ máy"), bong=.55, ten="Khoang liên lạc")
_k7 = (357, 160, 6., -5.5)
noi("KH07-hong", .54, HONG, _k7, ("phan-loai", 334, 205, .7, 4.6, HP, 1.2, "máy phân loại, cháy cầm chừng"), ("den-trai", 389, 115, 1.7, 2.8, HPD, .6, "Đèn vách sau bên trái"), ("led", 385, 205, .6, 1.8, LAM, .35, "Dải LED còn sót"), bong=.55, ten="Cảng")
noi("KH07-da-sua", .87, SUA, _k7, ("phan-loai", 334, 205, .7, 5.4, HPD, 1.3, "máy phân loại"), ("den-trai", 389, 115, 1.7, 3., HPD, .6, "Đèn vách sau bên trái"), ("den-phai", 522, 115, 1.7, 3., HPD, .65, "Đèn vách sau bên phải"), ("khay", 390, 200, .6, 2.2, LAM, .45, "Bảng đơn và khay"), bong=.55, ten="Cảng")
_k13 = (299, 211, -11.6, .6)
noi("KH13-hong", .52, HONG, _k13, ("buong-dot", 280, 190, .8, 4.4, HP, 1.05, "buồng đốt cháy leo lét"), ("den-dong", 321, 122, 1.7, 2.6, HPD, .6, "Đèn vách sau"), ("lo-rach", 262, 127, 1.5, 3., "#8FB8FF", .6, "Ánh ngoài trời lọt lỗ rách"), ("den-tay", 158, 168, 1.4, 2., HPD, .45, "Đèn vách tây"), ten="Động cơ")
noi("KH13-da-sua", .82, SUA, _k13, ("buong-dot", 280, 190, .8, 5.6, "#FF8A3C", 1.4, "buồng đốt"), ("den-dong", 321, 122, 1.7, 2.8, HPD, .6, "Đèn vách sau"), ("man", 275, 128, 1.5, 2.4, LAM, .5, "Màn bơm"), ("den-tay", 158, 168, 1.4, 2.2, HPD, .5, "Đèn vách tây"), bong=.6, ten="Động cơ")
# ---- Station Cinder: lạnh và tối hơn Ember
CIN = ("#8A84D2", .34, .16)
noi("C1", .5, CIN, (332, 187, 4., 6.), ("cua-hong", 230, 240, .3, 6.6, "#9DA8FF", 1.45, "ánh lam hắt qua cửa hỏng"), ("cuu-ho", 381, 22, 2.3, 3., HP, .75, "Đèn cứu hộ"), ("tram-kiem", 205, 75, 1., 2.6, LAM, .5, "Trạm kiểm đồ"), ("cong", 380, 95, .8, 2.4, LN, .45, "Vòng cổng sang C2"), ("bang-van", 495, 150, 1.2, 2.2, LAM, .4, "Bảng van"), bong=.85, ten="Cửa khí hỏng")
noi("C2", .51, CIN, (332, 187, 15., 5.5), ("den-khan", 158, 58, 2., 7., HP, 1.5, "đèn khẩn"), ("may-tay", 45, 210, 1., 2.8, LN, .5, "Dãy máy cửa C1"), ("ban-dieu-phoi", 444, -138, 1.2, 3.6, LAM, .7, "Bảng máy cạnh lối sang D1"), ("tram-nguon", (33.9, 11.6), None, .9, 3.6, HPD, .55, "Trạm chia nguồn"), ("vach-nam", 873, -28, .4, 3., LAM, .35, "Dải máy vách nam"), bong=.85, ten="Hành lang trục")
noi("C3", .46, CIN, (332, 187, 16., 18.), ("be-buong", 445, 190, .4, 5.6, "#CFE2FF", 1.35, "bệ hai buồng"), ("khe-c4", 545, 55, .8, 3.4, "#46C8B4", .6, "Ánh xanh ngọc lọt khe C4"), ("may-tay", 150, 110, 1., 3., LAM, .5, "Dãy ống và màn vách bắc"), ("san-kinh", 330, 160, 0, 3., LAM, .3, "Dải sàn kính"), ("ban", 215, 300, .7, 2., LAM, .35, "Bàn trực"), bong=.8, ten="Khoang ngủ đông trái")
noi("C5", .44, CIN, (332, 187, 31., 17.), ("buong-linh", 401, 70, .4, 5., "#BFE3FF", 1.4, "buồng của Linh"), ("bang", 205, 100, .6, 4.2, "#8CCBFF", .8, "Vách băng"), ("buong-2", 222, 140, .3, 2.4, LN, .45, "Buồng thứ hai"), ("khe-c4", 95, 245, .8, 3., "#46C8B4", .55, "Ánh xanh ngọc lọt khe C4"), ("tu-dong", 555, 145, .6, 2.2, LAM, .35, "Dải hút hơi"), bong=.8, ten="Khoang ngủ đông phải")
noi("C7", .46, CIN, (332, 187, 60., 11.), ("holo", 427, 245, .9, 5.4, "#7CC4FF", 1.4, "cột holo"), ("ban-lai", 380, 70, 1., 3.2, LAM, .6, "Dãy bàn lái"), ("tu-truc", 540, 180, 1., 3., HPD, .4, "Dãy tủ trực"), ("vong", 245, 160, 0, 2.6, LN, .35, "Vòng sàn"), ("be", 150, 50, .6, 2.4, LAM, .4, "Bệ phía bắc"), bong=.55, ten="Khoang lái")
# ---- Vùng ngoài trời: càng xa trạm càng tối, mỗi vùng một màu
vung("VG1", 0.8, "#A9A2E0", (73, 52), ("den", 317, 240, 0, 6.2, "#FFB47A", 1.4, "đèn cam trong vệt thủng mạn tàu"), ("may", 345, 90, .5, 3.6, "#FFB47A", 1.05, "Cụm máy lộ"), ("man", 100, 45, .5, 3., "#FFB47A", 1.05, "Tủ máy phía tây"), ten="Vũng Neo")
vung("VG2", 0.8, "#A39CDE", (166, 52), ("cao-1", 332, 187, 0, 6, "#FFC673", 1.5, "vệt cào, đoạn giữa"), ("cao-2", 180, 235, 0, 3.8, "#FFC673", 1.3, "Vệt cào, đoạn tây"), ("cao-3", 490, 135, 0, 3.8, "#FFC673", 1.3, "Vệt cào, đoạn đông"), ten="Vịnh Cinder")
vung("VG3", 0.8, "#A09CDC", (235, 111), ("nha-tren", 300, 160, 0, 6, "#FFEBD2", 1.55, "tầng phòng ở"), ("bep", 270, 245, 0, 3.4, "#FFEBD2", 1.2, "Tầng bếp"), ("ban-an", 440, 215, 0, 3.4, "#FFEBD2", 1.2, "Dãy bàn"), ("may-chu", 310, 315, 0, 2.8, "#FFEBD2", 1.2, "Tầng máy"), ten="Bãi Xẻ")
vung("VG4", 0.8, "#9A9CDC", (192, -31), ("cot-1", 420, 118, 0, 5.4, "#6CDCCD", 1.75, "cột tín hiệu giữa đường ray"), ("cot-2", 545, 150, 0, 3.2, "#6CDCCD", 1.55, "Cột tín hiệu phía đông"), ("cot-3", 318, 205, 0, 3.2, "#6CDCCD", 1.55, "Cột tín hiệu phía nam"), ("cot-4", 157, 215, 0, 3., "#6CDCCD", 1.55, "Cột tín hiệu phía tây"), ten="Lạch Dài")
vung("VG5", 0.78, "#8E96D2", (333, 16), ("long-ho", 520, 110, 0, 10, "#94ACD0", 1.8, "ánh từ lòng hố"), ("mep", 180, 300, 0, 3.6, "#94ACD0", 1.0, "Mép hố"), ten="Vực Trống")
vung("VG6", 0.76, "#8C98D4", (372, 147), ("o-bang", 262, 290, 0, 6.6, "#9CD8FF", 1.6, "ổ băng"), ("bang-bac", 230, 85, 0, 3.6, "#9CD8FF", 1.3, "Băng trên vách đá"), ("tinh-the", 440, 165, 0, 3., "#9CD8FF", 1.3, "Băng sườn đông"), ten="Ngón Bắc")
vung("VG7", 0.74, "#8890CC", (469, 20), ("led", 330, 225, 0, 6.4, "#EAF1FF", 1.62, "một đoạn LED còn chạy"), ("chao", 415, 150, 0, 2.6, "#EAF1FF", 1.0, "Chảo thu"), ten="Mũi Đông")
vung("VG8", 0.72, "#848CCC", (383, -47), ("may-lanh", 215, 90, 0, 7, "#6A98FF", 1.7, "máy lạnh"), ("bang-vach", 444, 140, 0, 4., "#6A98FF", 1.4, "Băng trên vách đá phía đông"), ("cum-may", 160, 170, 0, 3.4, "#6A98FF", 1.4, "Cụm máy phía dưới"), ten="Móc Nam")
# ---- Kiểu đèn (dot37, bước 2). Đèn không có tên ở đây là Tĩnh. Mỗi nơi tối đa hai đèn Lập lòe.
KIEU = {
    "Breathe": "hub-sua-holo c6-loi kh01-hong-buong kh01-da-sua-buong kh04-da-sua-toi kh05-da-sua-lo kh07-da-sua-phan-loai kh13-da-sua-buong-dot c3-be-buong c3-khe-c4 c5-buong-linh c5-khe-c4 c7-holo vg5-long-ho vg6-o-bang vg8-may-lanh",
    "Flicker": "hub-hong-kh01 hub-hong-dong kh01-hong-den-tay kh04-hong-toi kh05-hong-den-khan kh06-hong-den-sau kh07-hong-phan-loai kh13-hong-buong-dot c1-bang-van c2-den-khan c2-tram-nguon c3-may-tay c7-tu-truc vg3-bep vg7-led",
    "Dying": "kh01-hong-den-dong kh05-hong-led kh06-hong-led kh07-hong-led kh13-hong-den-tay c5-buong-2 vg1-man vg2-cao-2 vg4-cot-4 vg7-chao vg8-cum-may",
    "Pulse": "ember-cau c1-cuu-ho vg4-cot-1 vg4-cot-2",
    "Screen": "hub-hong-bang kh04-hong-man kh05-hong-man kh06-hong-man c2-ban-dieu-phoi c7-ban-lai",
}
# Lớp của hình mà đèn ngoài trời gắn vào, đo bằng độ phủ của hình tại điểm đèn lúc chụp. Đèn vùng không có ở đây là L3.
L2 = "vg1-den vg1-may vg3-nha-tren vg3-bep vg3-ban-an vg3-may-chu vg6-o-bang vg7-led vg7-chao".split()
