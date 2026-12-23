"""Dựng 3 tờ Driftlife và Scrapmaw. Chạy từ art/: python C/16-concept-art-v2/driftlife/dung.py [1|2|3]"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

D = Path(__file__).resolve().parent
ART = D.parents[2]
sys.path[:0] = [str(ART / "C/15-style-citizen-sleeper/quai"), str(D)]
from dung import CON, co, dan, den, lech_hue, sach, vua  # noqa: E402
from mau_krill import sang  # noqa: E402

# Arc Eel 138 px của tờ cũ cho thân dài khoảng 2,5 u. Brief ghi 2,0 u nên thu còn 112 px
CON["arc-eel"] = (*CON["arc-eel"][:2], 112)
MUC, NEN, MO = "#1E2345", "#E8E6E1", "#5C6078"
PX = 108  # Việt cao 108 px = 1 u ở 1080p


def f(n, b=False):
    return ImageFont.truetype("C:/Windows/Fonts/" + ("segoeuib.ttf" if b else "segoeui.ttf"), n)


def viet():
    im = Image.open(ART / "C/05-nhan-vat/style-citizen-sleeper/viet-ngoai-d5-mau.png").convert("RGBA")
    for p in ((0, 0), (350, 610)):  # nền ngoài và khe tay chống hông
        ImageDraw.floodfill(im, p, (0, 0, 0, 0), thresh=16)
    a = im.getchannel("A").filter(ImageFilter.MinFilter(3))
    im.putalpha(a)
    return im.crop(a.getbbox())


def vien_sang(im, n=3):
    """Viền sáng mỏng quanh sinh vật, như shader trong game."""
    a = Image.new("L", (im.width + 2 * n, im.height + 2 * n))
    a.paste(im.getchannel("A"), (n, n))
    o = Image.new("RGBA", a.size, "#F3E6FF")
    o.putalpha(a.filter(ImageFilter.MaxFilter(n)))
    o.alpha_composite(im, (n, n))
    return o


def bac(im, toi=1.0):
    """Arc Eel lúc không ra đòn: mào, vạch, chấm vàng đổi sang bạc xanh. toi < 1 cho dáng hồi."""
    h, s, v = [np.array(c, np.float32) for c in im.convert("RGB").convert("HSV").split()]
    m = np.clip((s - 45) / 35, 0, 1) * ((h >= 12) & (h <= 62))
    out = [np.clip(a + (b - a) * m, 0, 255).astype(np.uint8) for a, b in ((h, 148), (s, s * .22), (v, v * .95 * toi))]
    r = Image.merge("HSV", [Image.fromarray(c) for c in out]).convert("RGBA")
    r.putalpha(im.getchannel("A"))
    return r


def mau_nghi(im, vang=(190, 38, 246), do=(196, 150, .5)):
    """Vàng và đỏ chỉ dành cho báo đòn (ART-41): đèn vàng và đầu càng đỏ, mắt đỏ lúc bình thường đổi sang màu nghỉ (HSV, số cuối dưới 2 là hệ số)."""
    h, s, v = [np.array(c, np.float32) for c in im.convert("RGB").convert("HSV").split()]
    for m, (a, b, c) in ((((h > 22) & (h < 55) & (s > 60)), vang), ((((h < 12) | (h > 245)) & (s > 110)), do)):
        h[m], s[m], v[m] = a, b, v[m] * c if c < 2 else c
    o = Image.merge("HSV", [Image.fromarray(c.clip(0, 255).astype(np.uint8)) for c in (h, s, v)]).convert("RGBA")
    o.putalpha(im.getchannel("A"))
    return o


def ray_sang():
    """Skitter Ray #6B9AD4 của tờ vành đai, bỏ hai chấm trắng ở gốc đuôi vì dễ nhầm thành mắt."""
    im = Image.open(D.parent / "vanh-dai/skitter-ray-sang.png").convert("RGBA")
    im.putalpha(im.getchannel("A").point(lambda v: 0 if v < 12 else v))
    im = im.crop(im.getbbox())
    a, k = np.array(im), im.width / 440
    R = int(11 * k)
    yy, xx = np.mgrid[-R:R + 1, -R:R + 1]
    for x, y in ((202, 199), (226, 205)):
        x, y = int(x * k), int(y * k)
        a[y - R:y + R + 1, x - R:x + R + 1][xx ** 2 + yy ** 2 <= R * R] = a[int(y + 22 * k), x]
    return Image.fromarray(a)


def to_moi(ten, phu, ai="duyệt"):
    to = Image.new("RGBA", (1920, 1080), NEN)
    d = ImageDraw.Draw(to)
    d.text((40, 20), ten, font=f(38, True), fill=MUC)
    d.text((40, 72), phu, font=f(20), fill=MO)
    d.text((1880, 34), f"Ảnh AI, concept, {ai} 2026-12-24", font=f(18, True), fill="#B4471A", anchor="ra")
    return to, d


def luu(to, ten):
    assert to.size == (1920, 1080)
    to.convert("RGB").save(D / ten)
    print(ten)


def den_nho(to, im, cx, cy, w, h):
    dan(to, vua(den(im), w, h), cx, cy)


def cot_alpha(im, n):
    """Cắt n dáng xếp ngang theo các khe trống rộng nhất của kênh alpha."""
    a = im.getchannel("A").point(lambda v: 255 if v > 40 else 0)
    trong = [x for x in range(im.width) if not a.crop((x, 0, x + 1, im.height)).getbbox()]
    khe, dau = [], None
    for i, x in enumerate(trong):
        if dau is None:
            dau = x
        if i + 1 == len(trong) or trong[i + 1] != x + 1:
            if dau > 0 and x < im.width - 1:
                khe.append((x - dau, (x + dau) // 2))
            dau = None
    assert len(khe) >= n - 1, f"chỉ thấy {len(khe)} khe"
    moc = [0, *sorted(m for _, m in sorted(khe, reverse=True)[:n - 1]), im.width]
    return [o.crop(o.getbbox()) for o in (im.crop((moc[i], 0, moc[i + 1], im.height)) for i in range(n))]


def khop_mau(im, mau):
    """Kéo màu thân của dáng báo đòn về đúng thân của dáng bình thường (trung vị HSV vùng tím)."""
    def hsv(x):
        a = np.array(x.convert("RGB").convert("HSV"), np.float32)
        al = np.array(x.getchannel("A"))
        m = (al > 200) & (a[..., 0] > 180) & (a[..., 0] < 240) & (a[..., 1] > 60) & (a[..., 2] > 90) & (a[..., 2] < 250)
        return a, m
    a, m = hsv(im)
    b, mb = hsv(mau)
    d = np.median(b[mb], axis=0) - np.median(a[m], axis=0)
    a[m] = np.clip(a[m] + d, 0, 255)
    r = Image.fromarray(a.astype(np.uint8), "HSV").convert("RGB").convert("RGBA")
    r.putalpha(im.getchannel("A"))
    return r


def vet(d, x, y, dai=70):
    for x0, x1, dy in ((.15, 1, -30), (.45, .85, -2), (0, .6, 26)):
        d.line((x + x0 * dai, y + dy, x + x1 * dai, y + dy - 6), fill="#8A8794", width=3)


def to2():
    to, d = to_moi("DÁNG BÁO ĐÒN", "Vàng là đòn thường, đỏ là đòn lớn (GDD mục 7). Driftmoth và Skitter Ray không có đòn nên không có dáng báo.")
    nhan = lambda cx, y, t, a, b="", mau=MUC: (d.text((cx, y), t, font=f(23, True), fill=mau, anchor="ma"),
                                              d.text((cx, y + 32), a, font=f(17), fill=MUC, anchor="ma"),
                                              d.text((cx, y + 56), b, font=f(17), fill=MO, anchor="ma"))
    d.text((40, 112), "Arc Eel", font=f(27, True), fill=MUC)
    eel = sach(str(D / "eel-bao-don-v1-1"))
    # khung cắt tính theo ảnh gốc, sach() đã cắt lề nên trừ lại lề
    ox, oy = Image.open(D / "eel-bao-don-v1-1.png").convert("RGBA").getchannel("A").point(lambda v: 0 if v < 12 else v).getbbox()[:2]
    cat = lambda b: (lambda o: o.crop(o.getbbox()))(eel.crop((b[0] - ox, b[1] - oy, b[2] - ox, b[3] - oy)))
    windup, lunge, ring, hoi = cat((0, 0, 530, 500)), cat((530, 0, 1536, 500)), cat((0, 500, 545, 1024)), cat((545, 500, 1536, 1024))
    S = .52
    theo = lambda im: co(im, max(im.size) * S)
    idle = co(bac(sach("arc-eel")), 310)
    V, DO = "#A87400", "#C03028"
    cot = [(175, idle, "Bình thường", "Tuần quanh xác có điện", "HP 80, thân dài 2 u", MUC),
           (455, theo(windup), "Báo trước Lao cắn", "Co lò xo, đầu sáng vàng", "0,7 giây", V),
           (860, theo(lunge), "Lao cắn", "Thẳng 5 u, 12 u/s, 8 Oxy", "0,4 giây, hồi chiêu 3 giây", V),
           (1285, theo(ring), "Báo trước Phóng điện", "Cuộn vòng, thân đỏ, hiện viền vùng", "1,0 giây", DO),
           (1640, theo(bac(hoi, .7)), "Hồi sau Phóng điện", "Thân chùng, dải điện tắt: lúc đánh", "1,2 giây, hồi chiêu 8 giây", MUC)]
    # viền vùng phóng điện nằm dưới thân
    lop = Image.new("RGBA", to.size)
    ImageDraw.Draw(lop).ellipse((1155, 370, 1415, 480), fill=(224, 72, 60, 45), outline=(224, 72, 60, 230), width=4)
    to.alpha_composite(lop)
    for cx, im, t, a, b, mau in cot:
        dan(to, im, cx, 325)
        nhan(cx, 495, t, a, b, mau)
        den_nho(to, im, cx, 610, 150, 58)
    vet(d, 1116, 325, 38)
    d.line((40, 650, 1880, 650), fill="#B9B7B2", width=2)

    d.text((40, 662), "Sting Krill", font=f(27, True), fill=MUC)
    base = sang(sach("sting-krill"))
    w, l, h = cot_alpha(sach(str(D / "krill-bao-don-v1-1")), 3)
    w, l, h = (khop_mau(p, base) for p in (w, l, h))
    k = 290 / max(p.width for p in (w, l, h))
    theo = lambda im: co(im, max(im.size) * k)
    cot = [(200, co(base, 290), "Bình thường", "Đi bầy 5 đến 8 con", "HP 10, thân 0,4 u", MUC),
           (570, theo(w), "Báo trước Lao chích", "Gập chữ C, càng sáng vàng", "0,7 giây", V),
           (950, theo(l), "Lao chích", "Thẳng 4 u, 10 u/s, 4 Oxy", "0,4 giây, hồi chiêu 4 giây", V),
           (1320, theo(h), "Hồi", "Trôi chậm, đèn mờ", "0,6 giây", MUC)]
    for cx, im, t, a, b, mau in cot:
        dan(to, im, cx, 798)
        nhan(cx, 905, t, a, b, mau)
        den_nho(to, im, cx, 1030, 130, 58)
    vet(d, 1100, 798)
    bay = [(1640, 735, 110, base), (1800, 775, 105, base), (1575, 825, 100, base), (1720, 828, 130, theo(w)), (1830, 885, 100, base)]
    for x, y, c, im in bay:
        dan(to, co(im, c), x, y)
    nhan(1710, 905, "Cả bầy", "Bị đánh một con là cả bầy quay lại", "mỗi con có nhịp đòn riêng")
    luu(to, "to-2-dang-bao-don.png")


def pha2_hinh():
    """Ảnh gen có 2 gốc xúc tu đứt, 3 neo thì cần 3: chép thêm một gốc lên đoạn thân sau."""
    im = sach(str(D / "scrapmaw-pha2-v1-1"))
    goc = Image.open(D / "scrapmaw-pha2-v1-1.png").convert("RGBA")
    ox, oy = goc.getchannel("A").point(lambda v: 0 if v < 12 else v).getbbox()[:2]
    da = [(1005, 265), (1045, 250), (1075, 270), (1095, 305), (1080, 328), (1072, 357), (1050, 352), (1030, 340), (1010, 290)]
    x0, y0 = min(x for x, _ in da), min(y for _, y in da)
    o = im.crop((x0 - ox, y0 - oy, x0 - ox + 92, y0 - oy + 110))
    m = Image.new("L", o.size)
    ImageDraw.Draw(m).polygon([(x - x0, y - y0) for x, y in da], fill=255)
    o.putalpha(ImageChops.multiply(o.getchannel("A"), m.filter(ImageFilter.GaussianBlur(2))))
    o = o.resize((72, 86), Image.LANCZOS)
    im.alpha_composite(o, (1165 - ox, 248 - oy))
    return im


def to3():
    to, d = to_moi("SCRAPMAW", "Boss chương 1, Khoang máy của Station Cinder. Một cách kết: làm vỡ lõi trong ngực nó. Không có thanh HP.")
    p1, p2 = sach(str(D / "scrapmaw-pha1-v1-1")), pha2_hinh()
    g1, g2 = Image.open(D / "scrapmaw-pha1-v1-1.png"), Image.open(D / "scrapmaw-pha2-v1-1.png")

    def dat(im, goc, x, y, cao):
        """Dán hình cao `cao` tại góc (x, y), trả hàm đổi tọa độ ảnh gen sang tọa độ tờ."""
        ox, oy = goc.convert("RGBA").getchannel("A").point(lambda v: 0 if v < 12 else v).getbbox()[:2]
        k = cao / im.height
        to.alpha_composite(im.resize((round(im.width * k), cao), Image.LANCZOS), (x, y))
        return lambda sx, sy: (x + (sx - ox) * k, y + (sy - oy) * k)

    a = dat(p1, g1, 40, 112, 620)
    b = dat(p2, g2, 960, 112, 620)

    def so(xy, n):
        x, y = xy
        d.ellipse((x - 21, y - 21, x + 21, y + 21), fill="#1F5FA8", outline="white", width=3)
        d.text((x, y - 1), str(n), font=f(24, True), fill="white", anchor="mm")

    def chi(diem, chu_xy, dong, mau=MUC):
        x, y = chu_xy
        d.line((diem[0], diem[1], x + 8, y - 8), fill=mau, width=3)
        d.ellipse((diem[0] - 6, diem[1] - 6, diem[0] + 6, diem[1] + 6), fill=mau)
        for i, t in enumerate(dong):
            d.text((x, y + i * 26), t, font=f(20 if i == 0 else 17, i == 0), fill=mau if i == 0 else MUC)

    for n, xy in enumerate(((60, 160), (1215, 570), (50, 800)), 1):
        so(a(*xy), n)
    chi(a(720, 1100), (665, 655), ["Lõi năng lượng phòng", "Trụ máy, hổ phách.", "Còn nguyên sau trận."], "#9A5F00")
    chi(b(455, 690), (735, 545), ["Lõi yếu trong thân", "Hạch sống, lam băng,", "sau hai cánh vỏ ngực"], "#1F5FA8")
    chi(b(1060, 330), (1650, 520), ["3 gốc xúc tu đứt", "Không còn dây nối", "vào phòng"])

    d.line((40, 750, 1880, 750), fill="#B9B7B2", width=2)

    def khoi(x, t, dong):
        d.text((x, 762), t, font=f(25, True), fill=MUC)
        for i, s in enumerate(dong):
            d.text((x, 800 + i * 28), s, font=f(18), fill=MUC)

    khoi(40, "Pha 1: phá 3 điểm neo", ["Chỉ Plasma Tether làm neo hỏng, thứ tự tùy ý.",
                                       "Neo 24 HP (số thử), 8 phát Tether một neo.",
                                       "Bắn vào thân: chớp xám, nảy tia.",
                                       "Quét xúc tu: nón 120 độ, 4 u, 8 Oxy, báo 1,3 giây."])
    khoi(520, "Pha 2: đánh lõi khi ngực mở", ["Lõi 75 HP (số thử). Vỏ đóng thì bắn không ăn.",
                                               "Mở 2,5 giây sau mỗi cú lao trượt.",
                                               "Mở 6 giây khi dụ nó vào điện của lõi phòng.",
                                               "Lao húc: thẳng 5 u, 10 Oxy, báo 1,0 giây."])

    # so cỡ
    d.text((1000, 762), "So cỡ với Việt", font=f(25, True), fill=MUC)
    V = 66
    v = co(viet(), V)
    day = 1040
    to.alpha_composite(v, (1005, day - V))
    n1 = p1.resize((round(p1.width * V * 3 / p1.height), V * 3), Image.LANCZOS)
    to.alpha_composite(n1, (1075, day - n1.height))
    n2 = co(p2, V * 4.6)
    to.alpha_composite(n2, (1310, day - n2.height))
    for x, t in ((1005 + v.width / 2, "1x"), (1075 + n1.width / 2, "cao 3x"), (1310 + n2.width / 2, "dài 4 đến 5x")):
        d.text((x, 1048), t, font=f(17, True), fill=MUC, anchor="ma")
    d.text((1660, 762), "Tô đen", font=f(25, True), fill=MUC)
    den_nho(to, p1, 1765, 862, 150, 125)
    den_nho(to, p2, 1765, 990, 210, 125)
    luu(to, "to-3-scrapmaw.png")


def to1():
    h = {k: sach(k) for k in CON}
    cu = h["sting-krill"]
    h["sting-krill"] = mau_nghi(sang(cu))
    h["skitter-ray"] = ray_sang()
    h["arc-eel"] = mau_nghi(bac(h["arc-eel"]), do=(148, 45, 245))
    h["arc-eel"].save(D / "arc-eel-bac.png")
    v = viet()
    to, d = to_moi("BỐN LOÀI DRIFTLIFE", "Vành đai ngoài, chương 1. Cả năm hình cùng một tỉ lệ, Việt cao 1 u (108 px trong game).", "GDM duyệt")
    S = 4.1
    day = 640
    ten = lambda cx, t, m, p: (d.text((cx, 662), t, font=f(27, True), fill=MUC, anchor="ma"),
                               d.text((cx, 698), m, font=f(18), fill=MUC, anchor="ma"),
                               d.text((cx, 722), p, font=f(18), fill=MO, anchor="ma"))
    im = co(v, PX * S)
    dan(to, im, 170, day - im.height / 2)
    ten(170, "Việt", "Mốc so cỡ", "cao 1 u")
    # đàn: lệch hue khoảng 10 độ, cỡ 0,9 tới 1,1
    for cx, cy, s, hue in ((455, 250, 1, 0), (400, 415, .9, 6), (500, 555, 1.08, -6)):
        dan(to, co(lech_hue(h["driftmoth"], hue), CON["driftmoth"][2] * S * s), cx, cy)
    ten(455, "Driftmoth", "Hiền, trôi thành đám 4 đến 6", "sải cánh 0,5 u, không có đòn")
    dan(to, co(h["skitter-ray"], CON["skitter-ray"][2] * S), 880, 400)
    ten(880, "Skitter Ray", "Chạy trốn, đi 1 đến 2 con", "sải cánh 0,9 u, không có đòn")
    for cx, cy, s, hue in ((1290, 210, 1, 0), (1340, 345, .9, -4), (1255, 460, 1.1, 3), (1325, 585, .95, 5)):
        dan(to, co(lech_hue(h["sting-krill"], hue), CON["sting-krill"][2] * S * s), cx, cy)
    ten(1295, "Sting Krill", "Đi bầy 5 đến 8, đánh một con là cả bầy đánh", "thân 0,4 u, có đòn lao chích")
    dan(to, co(h["arc-eel"], CON["arc-eel"][2] * S), 1690, 410)
    ten(1690, "Arc Eel", "Giữ lãnh thổ, 1 con", "thân dài 2 u, lao cắn và phóng điện")

    # tô đen, cùng tỉ lệ
    d.line((40, 766, 1880, 766), fill="#B9B7B2", width=2)
    d.text((40, 780), "Tô đen, cùng tỉ lệ", font=f(20, True), fill=MUC)
    T = 1.75
    for i, cx in ((v, 100), (h["driftmoth"], 235), (h["skitter-ray"], 420), (h["sting-krill"], 600), (h["arc-eel"], 770)):
        dai = PX if i is v else next(c[2] for k, c in CON.items() if h[k] is i)
        dan(to, co(den(i), dai * T), cx, 940)

    # cỡ thật trong game và kiểm Sting Krill
    d.text((930, 780), "Cỡ thật trong game 1080p", font=f(20, True), fill=MUC)
    nen = Image.open(ART / "C/15-style-citizen-sleeper/map/01-ember-mooring-1920.png").convert("RGBA")
    o = nen.crop((880, 450, 1400, 690))
    k = co(h["sting-krill"], 56)
    dan(o, co(v, PX), 38, 122)
    dan(o, co(h["driftmoth"], 58), 122, 48)
    dan(o, co(h["skitter-ray"], CON["skitter-ray"][2]), 188, 168)
    dan(o, co(h["arc-eel"], CON["arc-eel"][2]), 455, 158)
    for xy in ((345, 105), (330, 205), (462, 48)):
        dan(o, vien_sang(k), *xy)
    to.alpha_composite(o, (930, 815))
    d.text((1475, 780), "Sting Krill trên giàn tím, phóng 3 lần", font=f(20, True), fill=MUC)
    for i, (con, chu) in enumerate(((co(cu, 56), "Cũ: thân tím đậm"), (vien_sang(k), "Mới: thân sáng, có viền"))):
        g = nen.crop((1190, 512, 1255, 577))
        dan(g, con, 32, 32)
        to.alpha_composite(g.resize((195, 195), Image.LANCZOS), (1475 + i * 207, 815))
        d.text((1475 + i * 207, 1018), chu, font=f(17), fill=MUC)
    luu(to, "to-1-bon-driftlife.png")


if __name__ == "__main__":
    for t in sys.argv[1:] or "123":
        globals()[f"to{t}"]()
