"""Tờ 4: Ember cắt mái lúc hỏng. Nhãn đặt theo cùng phép chiếu của khung. python -X utf8 to4.py"""
from chung import *
from iso_cat import *
im = can_mau("04-cat-v2-va.png").resize((1920,1080), Image.LANCZOS); d = ImageDraw.Draw(im)
U, ox, oy = khung_nhin(dung()); k = 1920/1672
def the(x, z, ma, ten, sang, dy=0, dx=0):
    px, py = diem(x, 0, z, U, ox, oy); px, py = px*k+dx, py*k+dy
    w = max(d.textlength(ma, F(15,True)), d.textlength(ten, F(15)))+18
    d.rounded_rectangle((px-w/2, py-22, px+w/2, py+22), 7, fill=NEN if sang else (44,48,88), outline=CAM if sang else (178,176,206), width=2)
    d.text((px, py-10), ma, NAVY if sang else NEN, F(15,True), anchor="mm"); d.text((px, py+10), ten, NAVY if sang else NEN, F(15), anchor="mm")
for ma, ten in (("KH01","Ngủ đông, hồi sức"), ("KH02","Cửa khí"), ("KH03","Kho"), ("KH04","Khoang neo"), ("KH05","Xưởng"), ("KH06","Liên lạc, Shop"), ("KH13","Động cơ chính")):
    _, x, z, w, h, _ = PHONG[ma]; the(x-w*.2, z-h*.2, ma, ten, ma in HOAT, *{"KH06": (-60, -70), "KH01": (14, 30)}.get(ma, (0, 0)))
the(0, 0, "Trung tâm", "kết nối", False)
the(*xz(20.4, 0), "KH07", "Cảng chữ U", False)
for n, (s, t) in DOCK.items():
    px, py = diem(*(lambda p: (p[0], 0, p[1]))(xz(s-(1.3 if n == 2 else 0), t-(1.3 if n == 1 else -1.3 if n == 3 else 0))), U, ox, oy); px, py = px*k, py*k
    d.ellipse((px-17, py-17, px+17, py+17), fill=(44,48,88), outline=NEN, width=2); d.text((px, py), str(n), NEN, F(19,True), anchor="mm")
x = 1888
d.text((x, 24), "Ember lúc hỏng, cắt mái", NEN, F(30,True), anchor="ra")
for i, t in enumerate(("Trạng thái đầu game, khớp mặt bằng tờ 3", "Viền cam: còn chạy. Viền xám: hỏng, vẫn đi qua được", "Ảnh AI, concept, duyệt 2026-12-24")):
    d.text((x, 68+24*i), t, (190,188,216), F(17), anchor="ra")
im.save("04-cat-mai-v2.png")
