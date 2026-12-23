"""Ghép hai tờ C6 bản 2, 1920x1080, chỉ cần Pillow.
python -X utf8 ghep_c6_v2.py [gen/ten.png]  ->  c6-khoang-may-v2.png (khi có ảnh sinh), c6-bo-cuc-tran.png"""
import sys
from math import cos, hypot, pi, sin
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont
from khung_c6_v2 import C, C7, CAP, D2, KHO, LOI, NEO, VANH, ch

TRANG, MO, NEN, NAVY = (243, 239, 230), (186, 180, 214), (38, 36, 72), (30, 35, 69)
BANG, HO, DO, TIM = (170, 210, 255), (255, 190, 80), (236, 104, 92), (132, 118, 168)
QUET, TETHER, THAN = 4, 7, 2.5
# chỗ đứng: ngoài vòng quét, trong tầm Tether, cách điểm cáp chập trên 1,4 u
DUNG = {"A": (4.2, 8.2), "B": (11.8, 9.4), "C": (12.4, 3.5), "D": (4.4, 2.9)}
so = lambda v: f"{v:.1f}".replace(".", ",").removesuffix(",0")


def font(co, dam=True): return ImageFont.truetype("C:/Windows/Fonts/" + ("segoeuib.ttf" if dam else "segoeui.ttf"), co)


def dau(d, tieu, phu, nguon="Ảnh AI, concept, duyệt 2026-12-24"):
    d.text((32, 20), tieu, font=font(32), fill=TRANG); d.text((32, 66), phu, font=font(18, False), fill=MO)
    d.text((1888, 28), nguon, font=font(18, False), fill=MO, anchor="ra")


def nhan(d, x, y, ten, phu, diem, mau=TRANG):
    f1, f2 = font(20), font(18, False)
    w = max(d.textlength(ten, font=f1), d.textlength(phu, font=f2)) + 24
    for X, Y in diem:
        a = (x + w if X > x + w else x if X < x else X, y + 32 if not x <= X <= x + w else (y if Y < y else y + 64))
        d.line((*a, X, Y), fill=mau, width=2); d.ellipse((X - 5, Y - 5, X + 5, Y + 5), fill=mau, outline=NAVY, width=2)
    d.rounded_rectangle((x, y, x + w, y + 64), 8, fill=NAVY, outline=mau, width=2)
    d.text((x + 12, y + 6), ten, font=f1, fill=TRANG); d.text((x + 12, y + 34), phu, font=f2, fill=MO)


def bong_den(to, u, v, cao=60):
    """Bóng đen người bay cao 1 u (cao px), chỗ đứng trên sàn ở (u, v)."""
    im = Image.open(C.parent / "vanh-dai/bay-v1-1.png").convert("RGBA").crop((555, 0, 1536, 1024)).getchannel("A").point(lambda v: 255 if v > 140 else 0)
    im = im.crop(im.getbbox()); im = im.resize((round(im.width * cao / im.height), cao), Image.LANCZOS)
    u, v, t = round(u), round(v), cao / 60
    q = Image.new("L", to.size); ImageDraw.Draw(q).ellipse((u - 18 * t, v - 8 * t, u + 18 * t, v + 8 * t), fill=150)
    to.paste((18, 16, 40), mask=q.filter(ImageFilter.GaussianBlur(3)))
    p = (u - im.width // 2, v - round(13 * t) - cao); vien = Image.new("L", to.size); vien.paste(im, p)
    to.paste((225, 222, 240), mask=vien.filter(ImageFilter.MaxFilter(5 if t > .7 else 3))); to.paste((14, 14, 24), mask=vien)
    return u, v - round(13 * t) - cao // 2


def tia(to, x, y):
    """Tia lửa hổ phách ở đầu cáp chập, cùng hình với tờ C6 cũ."""
    q = Image.new("L", to.size); ImageDraw.Draw(q).ellipse((x - 26, y - 20, x + 26, y + 20), fill=150)
    to.paste((255, 176, 70), mask=q.filter(ImageFilter.GaussianBlur(11))); d = ImageDraw.Draw(to)
    for nhanh in (((0, 0), (10, -11), (7, -15), (21, -27)), ((0, 0), (-13, -6), (-12, -13), (-26, -17)), ((0, 0), (14, 4), (17, -2), (29, 6)), ((0, 0), (-7, 11), (-15, 9), (-19, 19))):
        d.line([(x + a, y + b) for a, b in nhanh], fill=(255, 226, 150), width=3, joint="curve")


def va_de(to):
    """Kéo vòng thân trước che đế trụ lõi, để lõi đứng đúng tâm phòng. Đo trên c6-v2-a-1.png, tọa độ phóng 8 lần từ (860, 590)."""
    K, G = 8, (860, 590); co = (220 * K, 150 * K)
    day = [(425, 772), (520, 795), (640, 812), (780, 819), (920, 813), (1080, 787), (1230, 746), (1385, 684)]      # mép dưới vòng thân
    giap = [(1385, 440), (1310, 312), (1250, 330), (1000, 392), (760, 452), (640, 470), (545, 466), (425, 540)]    # sát dưới mảnh giáp
    lay = lambda x, y: tuple(round(v) for v in to.crop((G[0] + x // K - 3, G[1] + y // K - 3, G[0] + x // K + 4, G[1] + y // K + 4)).resize((1, 1), Image.BOX).getpixel((0, 0)))
    trai, phai, bong = lay(395, 640), lay(1420, 540), lay(1500, 800)
    v = Image.new("RGB", co, bong); da = Image.new("RGB", (2, 1)); da.putdata([trai, phai])
    than = Image.new("L", co); ImageDraw.Draw(than).polygon(day + giap, fill=255)
    v.paste(da.resize((960 * 2, co[1]), Image.BILINEAR).crop((480, 0, 1440, co[1])), (425, 0), than.crop((425, 0, 1385, co[1])))
    d = ImageDraw.Draw(v); d.line(day, fill=(26, 24, 46), width=15, joint="curve")
    for x, y in ((610, 640), (850, 700), (1130, 600)): d.line((x, y, x + 26, y - 9), fill=(36, 32, 56), width=7)     # vài nét da như chỗ bên cạnh
    m = Image.new("L", co); ImageDraw.Draw(m).polygon([*giap, (425, 772), (470, 880), (900, 885), (1300, 830), (1385, 690)], fill=255)
    nho = lambda im: im.resize((220, 150), Image.LANCZOS)
    v = nho(v); hat = to.crop((870, 700, 1090, 850)); hat = ImageChops.subtract(hat, hat.filter(ImageFilter.GaussianBlur(4)), 1, 128)      # hạt giấy lấy từ sàn
    v = ImageChops.add(v, hat.point(lambda k: 128 + max(-7, min(7, (k - 128) // 2))), 1, -128)
    to.paste(v, G, nho(m).filter(ImageFilter.GaussianBlur(.7)))


def nen_phong(anh):
    """Phòng đã vá đế trụ và thêm tia lửa, chưa có vòng tầm, người, nhãn."""
    to = Image.open(anh).convert("RGB").resize((1920, 1080), Image.LANCZOS); va_de(to)
    for c in ((625, 600), (1299, 580)): tia(to, *c)      # đầu dây đồng, đo trên ảnh
    return to


def phong(anh):
    to = nen_phong(anh)
    lop = Image.new("L", (3840, 2160)); p = [tuple(2 * k for k in ch(LOI[0] + QUET * cos(i * pi / 60), LOI[1] + QUET * sin(i * pi / 60))) for i in range(121)]
    dl = ImageDraw.Draw(lop)
    for i in range(0, 120, 2): dl.line(p[i:i + 2], fill=230, width=5)
    to.paste(DO, mask=lop.resize(to.size, Image.LANCZOS))
    ng = bong_den(to, *ch(3.6, 2.2)); d = ImageDraw.Draw(to)
    dau(d, "C6. Khoang máy, bản 2", "Phòng 16 x 12 u. Scrapmaw pha 1 quấn lõi ở tâm phòng, ba xúc tu căng tới ba tường")
    nhan(d, 40, 170, "Ba điểm neo", "Tường bắc, đông, nam", [ch(*VANH["bắc"])], BANG)
    nhan(d, 40, 290, "Cáp chập", "Một ở tây bắc, một ở đông nam", [(650, 548)], HO)
    nhan(d, 40, 800, "Cửa D2 từ hành lang", "Đang mở, rộng 6 u", [ch(0, 6)])
    nhan(d, 40, 940, "Bóng đen cao 1 u", "Để so cỡ, đứng ngoài vòng quét", [ng])
    nhan(d, 1560, 120, "Cửa sang C7", "Đóng kín, mở khi hạ boss", [ch(15.7, 10, 1.5)])
    nhan(d, 1640, 330, "Kho SLV-112", "Mở được sau trận", [ch(*KHO, 1)])
    nhan(d, 1500, 780, "Neo nam", "Trùm mép tường, thấy đủ vành", [ch(*VANH["nam"])], BANG)
    nhan(d, 1500, 640, "Vòng quét xúc tu 4 u", "Người chơi đứng ngoài vòng này", [ch(8 + 4 * cos(-1.05), 6 + 4 * sin(-1.05))], DO)
    nhan(d, 40, 680, "Lõi năng lượng của phòng", "Hổ phách, trong vòng quấn", [ch(7.6, 5.6, .9)], HO)
    to.save(C / "c6-khoang-may-v2.png")


def bo_cuc(tia_=None, KHO=KHO, C7=C7):
    """tia_: các cặp đầu cáp (a, b) của bản 2, bỏ trống là bản 1 với hai điểm cáp."""
    dau_cap = [c for t in tia_ for c in t] if tia_ else CAP
    X0, Y0, U, S = 130, 218, 60, 2
    q = lambda x, y: ((X0 + x * U) * S, (Y0 + (12 - y) * U) * S)
    r_ = lambda c, r: (*[a - r * U * S for a in q(*c)], *[a + r * U * S for a in q(*c)])
    to = Image.new("RGB", (1920 * S, 1080 * S), NEN); d = ImageDraw.Draw(to)
    d.rectangle((*q(0, 12), *q(16, 0)), fill=(70, 66, 102))
    # vùng bắn được từng neo: trong phòng, ngoài 4 u, trong tầm 7 u
    trong = Image.new("L", to.size); ImageDraw.Draw(trong).rectangle((*q(0, 12), *q(16, 0)), fill=255); ImageDraw.Draw(trong).ellipse(r_(LOI, QUET), fill=0)
    vung, dem = {}, Image.new("L", to.size)
    for k, c in NEO.items():
        m = Image.new("L", to.size); ImageDraw.Draw(m).ellipse(r_(c, TETHER), fill=80); vung[k] = ImageChops.multiply(m, trong); dem = ImageChops.add(dem, vung[k])
    phan = lambda m: 100 * sum(m.histogram()[1:]) / (16 * 12 * (U * S) ** 2)
    ty = {k: phan(m) for k, m in vung.items()}; hai = dem.point(lambda v: 255 if v > 100 else 0); mot = dem.point(lambda v: 255 if v > 0 else 0)
    to.paste((84, 98, 146), mask=mot); to.paste((106, 142, 190), mask=hai)
    print("ngoài vòng quét", round(phan(trong), 1), "% sàn, bắn được ít nhất một neo", round(phan(mot), 1), "%, từ hai neo", round(phan(hai), 1), "%", {k: round(v, 1) for k, v in ty.items()})
    for i in range(17): d.line((*q(i, 0), *q(i, 12)), fill=(92, 88, 126), width=1)
    for i in range(13): d.line((*q(0, i), *q(16, i)), fill=(92, 88, 126), width=1)
    # tầm Tether 7 u từ mỗi neo, cắt trong phòng
    for c in NEO.values():
        for i in range(0, 180, 2):
            p = [(c[0] + TETHER * cos((i + k) * pi / 90), c[1] + TETHER * sin((i + k) * pi / 90)) for k in (0, 1)]
            if all(0 <= x <= 16 and 0 <= y <= 12 for x, y in p): d.line([q(*a) for a in p], fill=BANG, width=5)
    d.ellipse(r_(LOI, QUET), outline=DO, width=8)
    a0 = 180 - 60; non = Image.new("L", to.size); ImageDraw.Draw(non).pieslice(r_(LOI, QUET), a0, a0 + 120, fill=90); to.paste(DO, mask=non); d.arc(r_(LOI, QUET), 0, 360, fill=DO, width=8)
    # tường và cửa
    t = .3
    for a, b in (((-t, 12 + t), (16 + t, 12)), ((-t, 0), (16 + t, -t)), ((16, 12), (16 + t, 0)), ((-t, 12), (0, D2[1])), ((-t, D2[0]), (0, 0))): d.rectangle((*q(*a), *q(*b)), fill=TRANG)
    d.rectangle((*q(16 - .12, C7[1]), *q(16 + t + .12, C7[0])), fill=NAVY, outline=TRANG, width=6); d.line((*q(16.09, C7[1]), *q(16.09, C7[0])), fill=TRANG, width=4)
    for y in D2: d.rectangle((*q(-t - .1, y + .12), *q(.1, y - .12)), fill=HO)
    # xúc tu, thân, neo
    for c in NEO.values():
        n = 60
        for i in range(n + 1):
            k = i / n; r = (.42 - .22 * k); d.ellipse(r_((LOI[0] + (c[0] - LOI[0]) * k, LOI[1] + (c[1] - LOI[1]) * k), r), fill=TIM)
    d.ellipse(r_(LOI, THAN), fill=TIM, outline=NAVY, width=5); d.ellipse(r_(LOI, .8), fill=HO, outline=NAVY, width=5)
    for c in NEO.values(): d.ellipse(r_(c, .5), fill=(150, 84, 88), outline=NAVY, width=4); d.ellipse(r_(c, .34), outline=BANG, width=12)
    for a, b in tia_ or ():
        d.line((*q(*a), *q(*b)), fill=(92, 118, 176), width=int(.5 * U * S)); d.line((*q(*a), *q(*b)), fill=BANG, width=14); d.line((*q(*a), *q(*b)), fill=(255, 255, 255), width=6)
        for c in (a, b): d.ellipse(r_(c, .4), fill=(150, 142, 172), outline=NAVY, width=4); d.ellipse(r_(c, .14), fill=(255, 255, 255))
    for c in () if tia_ else CAP:
        x, y = q(*c); d.line([(x - 10, y - 34), (x + 6, y - 6), (x - 8, y + 4), (x + 12, y + 34)], fill=HO, width=9, joint="curve"); d.ellipse(r_(c, .5), outline=HO, width=4)
    x, y = KHO; d.rectangle((*q(x - .85, y + .65), *q(x + .85, y - .65)), fill=(158, 134, 126), outline=NAVY, width=5)
    # đường bắn từ chỗ đứng
    ban = {k: [n for n, c in NEO.items() if hypot(p[0] - c[0], p[1] - c[1]) <= TETHER] for k, p in DUNG.items()}
    for k, p in DUNG.items():
        assert hypot(p[0] - 8, p[1] - 6) > QUET and ban[k] and min(hypot(p[0] - c[0], p[1] - c[1]) for c in dau_cap) > 1.4 and all(abs(p[1] - a[1]) > 1.4 for a, b in tia_ or () if a[0] <= p[0] <= b[0])
        for n in ban[k]:
            c = NEO[n]; L = hypot(c[0] - p[0], c[1] - p[1])
            # đường bắn không được cắt qua thân
            assert all(hypot(p[0] + (c[0] - p[0]) * i / 50 - 8, p[1] + (c[1] - p[1]) * i / 50 - 6) > THAN for i in range(51)), (k, n)
            for i in range(0, 30, 2): d.line([q(*(p[j] + (c[j] - p[j]) * (i + e) / 30 for j in (0, 1))) for e in (0, 1)], fill=TRANG, width=5)
    to = to.resize((1920, 1080), Image.LANCZOS); d = ImageDraw.Draw(to); g = lambda x, y: (X0 + x * U, Y0 + (12 - y) * U)
    chu = lambda x, y, s, co=18, mau=TRANG, anchor="mm", dam=True: d.text(g(x, y), s, font=font(co, dam), fill=mau, anchor=anchor, stroke_width=3, stroke_fill=NAVY)
    dau(d, "C6. Bố cục trận Scrapmaw, pha 1" + (", bản 2" if tia_ else ""), "Mặt bằng nhìn thẳng từ trên, bắc ở trên. Một ô lưới là 1 u", "Dựng bằng code, concept, GDM duyệt 2026-12-24" if tia_ else "Dựng bằng code, concept, duyệt 2026-12-24")
    for k, p in DUNG.items():
        u, v = g(*p); d.ellipse((u - 19, v - 19, u + 19, v + 19), fill=(242, 107, 29), outline=TRANG, width=3); d.text((u, v), k, font=font(20), fill=TRANG, anchor="mm")
    chu(8, 6, "Lõi", 18); chu(8, 4.6, "thân 2,5 u", 18, MO)
    chu(4.76, 6.25, "Quét", 18); chu(4.76, 5.8, "120 độ", 18); chu(4.76, 5.35, "4 u", 18)
    chu(8.75, 11.35, "Neo bắc (8, 12)", 18, BANG, "lm"); chu(8.75, .6, "Neo nam (8, 0)", 18, BANG, "lm"); chu(15.3, 6.75, "Neo đông (16, 6)", 18, BANG, "rm")
    if tia_: chu(4, 10.75, "Cáp chập (2, 10) đến (6, 10)", 18, BANG); chu(12, 1.3, "Cáp chập (10, 2) đến (14, 2)", 18, BANG)
    else: chu(3.35, 10.45, "Cáp chập (4, 10)", 18, HO, "rm"); chu(12.7, 2.35, "Cáp chập (12, 2)", 18, HO, "lm")
    chu(14.7, .38, "SLV-112", 18, MO) if not tia_ else chu(14.9, 3.9, "SLV-112", 18)
    # số đo
    def do(a, b, s, dx=0, dy=0):
        (x0, y0), (x1, y1) = g(*a), g(*b); x0 += dx; x1 += dx; y0 += dy; y1 += dy; d.line((x0, y0, x1, y1), fill=MO, width=2)
        for x, y in ((x0, y0), (x1, y1)): d.line((x - (6 if dx else 0), y - (6 if dy else 0), x + (6 if dx else 0), y + (6 if dy else 0)), fill=MO, width=2)
        d.text(((x0 + x1) / 2, (y0 + y1) / 2), s, font=font(18), fill=TRANG, anchor="mm", stroke_width=6, stroke_fill=NEN)
    do((0, 12), (16, 12), "16 u", dy=-52); do((16, 12), (16, 0), "12 u", dx=58); do((0, 9), (0, 3), "D2, 6 u", dx=-62); do((0, 0), (8, 0), "8 u", dy=48); do((8, 0), (16, 0), "8 u", dy=48)
    chu(15.7, 10, "Cửa C7, đóng", 18, TRANG, "rm")
    # cột phải
    X, y = 1240, 130
    def dong(s, co=18, mau=TRANG, dam=False, cach=28, x=X):
        nonlocal y; d.text((x, y), s, font=font(co, dam), fill=mau); y += cach
    dong("Khoảng cách tới lõi", 22, dam=True, cach=36)
    for k, c in NEO.items(): dong(f"Neo {k}: {so(hypot(c[0] - 8, c[1] - 6))} u")
    dong("Cửa D2 (giữa cửa): 8 u. Tường tây không có neo"); y += 16
    dong("Chỗ đứng bắn, ngoài vòng quét", 22, dam=True, cach=36)
    for k, p in DUNG.items():
        dong(f"{k} ({so(p[0])}, {so(p[1])}): " + ", ".join(f"neo {n} cách {so(hypot(p[0] - NEO[n][0], p[1] - NEO[n][1]))} u" for n in ban[k]))
    dong("Đi C rồi B, hoặc B rồi C, là đủ tầm cả ba neo.", mau=MO); dong("A và D gần cửa D2 hơn, mỗi chỗ một neo.", mau=MO); y += 16
    dong("Màu trên mặt bằng", 22, dam=True, cach=38)
    for m, s in (((106, 142, 190), f"Bắn được từ hai neo trở lên: {phan(hai):.0f}% sàn"), ((84, 98, 146), f"Bắn được một neo: {phan(mot) - phan(hai):.0f}% sàn"), ((70, 66, 102), f"Ngoài tầm mọi neo: {phan(trong) - phan(mot):.0f}% sàn"), (DO, f"Trong vòng quét 4 u: {100 - phan(trong):.0f}% sàn"), (BANG, "Nét lam đứt: tầm Tether cấp 1, 7 u từ mỗi neo")):
        d.rounded_rectangle((X, y + 2, X + 34, y + 22), 4, fill=m, outline=TRANG, width=1); dong(s, x=X + 48, cach=32)
    if not tia_: y += 16; dong("Chỗ GDD chưa ghi", 22, dam=True, cach=36)
    for s in () if tia_ else ("Vị trí cửa C7 trên tường đông. Hình đặt Y 8,7 đến 11,3,", "  neo đông giữ ở Y 6 nên không đè cửa", "Chỗ đặt kho SLV-112. Hình đặt (14,7, 1,35)", "Hướng và độ dài tia của hai cáp chập trong phòng này", "Xúc tu căng có chặn người bay qua không. Khe giữa vòng", "  quét và tường ở phía bắc, phía nam chỉ rộng 2 u"): dong(s)
    print("cột phải kết ở y", y); to.save(C / f"c6-bo-cuc-tran{'-v2' if tia_ else ''}.png")


if __name__ == "__main__":
    bo_cuc()
    if len(sys.argv) > 1: phong(C / sys.argv[1])
