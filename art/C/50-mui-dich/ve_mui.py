"""Ba kiểu dấu chỉ đích cạnh người, thay tam giác cam (GD-213). python -B -X utf8 ve_mui.py <thư mục ảnh nền> -> to-mui.webp, mui-dong.webp
Đơn vị là px ở màn 750x260. Hướng ra đích là +x, xoay theo góc, vẽ nằm trên mặt sàn (bẹp 0,707 theo chiều dọc) trừ thân đèn bay."""
import sys, math, pathlib, numpy as np
from PIL import Image, ImageColor, ImageDraw, ImageFilter, ImageFont
D = pathlib.Path(__file__).resolve().parent; P = D.parents[2] / "projects/game-moi/greybox-web/phong/montserrat.woff"
SS, M, BEP = 3, 3, .72      # khử răng cưa, mật độ màn, độ bẹp mặt sàn
VIEN, KEM, KEM2, CAM, CAM2, CHAM = "#0B0D22", "#FFF6DF", "#C9BDB6", "#F47A1F", "#A8480F", "#1D2350"
def F(c, d=600): f = ImageFont.truetype(str(P), c); f.set_variation_by_axes([d]); return f
class Ve:
    def __init__(s, goc, co=130): s.k = SS * M; s.n = co * s.k; s.goc = goc; s.i = Image.new("RGBA", (s.n, s.n)); s.san = math.atan2(math.sin(goc) / BEP, math.cos(goc))
    def t(s, P, san=True, cao=0):      # cao: nhấc khỏi sàn, px
        g = s.san if san else s.goc; b = BEP if san else 1; c, d = math.cos(g), math.sin(g); return [((x * c - y * d) * s.k + s.n / 2, ((x * d + y * c) * b - cao) * s.k + s.n / 2) for x, y in P]
    def da(s, P, mau, **k): ImageDraw.Draw(s.i).polygon(s.t(P, **k), fill=mau)
    def vien(s, w=2.2, mau=VIEN):      # viền ngoài bao cả khối, bo góc
        a = s.i.getchannel("A").filter(ImageFilter.GaussianBlur(w * s.k * .62)).point(lambda v: min(255, max(0, (v - 18) * 12))); o = Image.new("RGBA", s.i.size, mau); o.putalpha(a); o.alpha_composite(s.i); s.i = o
    def quang(s, r=6, mau="#FFE3A8", d=.55):      # quầng sáng sau lưng, để nổi trên nền tối
        a = s.i.getchannel("A").filter(ImageFilter.GaussianBlur(r * s.k)).point(lambda v: int(min(255, v * 1.6) * d)); o = Image.new("RGBA", s.i.size, mau); o.putalpha(a); o.alpha_composite(s.i); s.i = o
    def xong(s): return s.i.resize((s.n // SS,) * 2, Image.LANCZOS)
def tron(r, x=0, y=0, n=40, a0=0, a1=2 * math.pi): return [(x + r * math.cos(a0 + (a1 - a0) * k / n), y + r * math.sin(a0 + (a1 - a0) * k / n)) for k in range(n + 1)]
def sang(goc, y): return (math.cos(goc) * y) * 1 + (-math.sin(goc) * y) * -.0 < 0      # mặt nào ngửa lên trên thì sáng
def day(f): return 5 * math.sin(f * math.pi) ** 6 if f < 1 else 0      # nhịp giật ra rồi về, 1 giây
def kim(goc, f):
    """A. Kim dẫn đường: kim la bàn của bộ đồ, nửa trước trắng ngà hai mặt vát, nửa sau cam, trục giữa."""
    v = Ve(goc); d = day(f); s = sang(v.san, 1); A, B = (KEM, KEM2) if s else (KEM2, KEM); C, E = (CAM, CAM2) if s else (CAM2, CAM); q = lambda P: [(x + d, y) for x, y in P]
    for h in (0, 1.2, 2.4): 
        for P_, m in (([(27, 0), (-5, 12.5), (-5, 0)], A), ([(27, 0), (-5, -12.5), (-5, 0)], B), ([(-5, 12.5), (-5, 0), (-10, 0), (-20, 8.5)], C), ([(-5, -12.5), (-5, 0), (-10, 0), (-20, -8.5)], E)): v.da(q(P_), m if h > 2 else CHAM, cao=h)
    v.vien(); v.da(q(tron(4.6, -4)), VIEN, cao=2.4); v.da(q(tron(3, -4)), "#FFD27A", cao=2.8); v.da(q([(27, 0), (14, 5), (14, -5)]), "#FFFFFF", cao=2.4); v.quang(); return v.xong()
def den(goc, f):
    """B. Đèn bay dẫn đường: thiết bị nhỏ rời khỏi vai, soi luồng sáng ra hướng đích."""
    v = Ve(goc); d = day(f) * .7; w = Image.new("RGBA", v.i.size); g = ImageDraw.Draw(w)
    for r in np.linspace(1, .15, 9):      # luồng sáng: nhiều lớp mỏng rồi làm mờ, đậm ở gốc, tan ở đầu
        for x1 in (44, 34, 24): l = Image.new("RGBA", v.i.size); ImageDraw.Draw(l).polygon(v.t([(4 + d, 5 * r), (x1, (5 + x1 * .3) * r), (x1, -(5 + x1 * .3) * r), (4 + d, -5 * r)], cao=3), fill=(255, 226, 150, 15)); w.alpha_composite(l)
    w = w.filter(ImageFilter.GaussianBlur(1.6 * v.k))
    for k in range(3):      # ba vạch chạy dọc luồng sáng
        x = 15 + ((k / 3 + f) % 1) * 26; h = 3.5 + (x - 10) * .3; al = int(255 * min(1, (42 - x) / 8, (x - 12) / 5)) if 12 < x < 42 else 0
        for mau, day_ in ((VIEN, 5.6), ("#FFF6DF", 2.8)): l = Image.new("RGBA", v.i.size); ImageDraw.Draw(l).line(v.t([(x - 5, h), (x + 1, 0), (x - 5, -h)], cao=3), fill=(*ImageColor.getrgb(mau), al), width=int(day_ * v.k), joint="curve"); w.alpha_composite(l)
    q = lambda P: [(x - 6 + d, y) for x, y in P]; s = sang(goc, 1); A, B = (KEM, KEM2) if s else (KEM2, KEM)
    for y in (1, -1): v.da(q([(-7, 6 * y), (3, 6 * y), (-2, 12.5 * y), (-10, 12.5 * y)]), CAM if (y > 0) == s else CAM2, san=False, cao=3)
    than = [(9, 0), *[(x, y) for x, y in tron(8.5, 1.5, 0, 20, .9, math.pi)], (-11, 4)]; v.da(q([(10, 0), (8, 5), (2, 8), (-7, 7.5), (-11, 4), (-11, 0)]), A, san=False, cao=3); v.da(q([(10, 0), (8, -5), (2, -8), (-7, -7.5), (-11, -4), (-11, 0)]), B, san=False, cao=3); v.da(q([(-5, 7.8), (-1.5, 8), (-1.5, -8), (-5, -7.8)]), CAM, san=False, cao=3)
    v.vien(2); v.da(q(tron(4.4, 5)), CHAM, san=False, cao=3); v.da(q(tron(3, 5.6)), "#FFE9A8", san=False, cao=3); v.da(q(tron(1.4, 6.4)), "#FFFFFF", san=False, cao=3); w.alpha_composite(v.i); v.i = w; return v.xong()
def vet(goc, f):
    """C. Vệt đèn sàn: cùng họ với vệt chỉ đường trong trạm, hai vạch ngắn rồi một đầu mũi, sáng chạy dần ra đích."""
    v = Ve(goc); L = [[(-22, 4.6), (-14, 5.6), (-14, -5.6), (-22, -4.6)], [(-10, 6), (-1, 7.2), (-1, -7.2), (-10, -6)], [(3, 13), (11, 13), (25, 0), (11, -13), (3, -13), (12, 0)]]
    for k, P_ in enumerate(L):
        a = max(0, 1 - abs(((f * 1.5 - k * .22) % 1.5) - .2) / .35); m = Image.new("RGB", (1, 1), KEM2).getpixel((0, 0)); m = tuple(int(x + (y - x) * (.35 + .65 * a)) for x, y in zip((214, 190, 170), (255, 250, 232)))
        for h in (0, 1, 2): v.da(P_, CAM if h < 2 else m, cao=h + 1.6 * a)
    v.vien(); v.quang(5); return v.xong()
def cu(goc, f):      # tam giác đang có: 28 đơn vị khung, ở điện thoại còn 6,7 px
    v = Ve(goc); k = .2407; v.da([(20 * k, 0), (-8 * k, 14 * k), (-8 * k, -14 * k)], "#F2A03D", san=False); return v.xong()
KIEU = [("Đang có", cu, 43), ("A. Kim dẫn đường", kim, 50), ("B. Đèn bay soi đường", den, 46), ("C. Vệt đèn sàn", vet, 50)]
NEN = [("Nền tối", "SLV-103", (1125, 352), 6), ("Nền sáng", "SLV-102", (978, 455), -8), ("Nhiều cam", "cam", (1168, 372), -14)]      # chỗ người đứng trên ảnh, góc ra đích
def ghep(n, kieu, f=.5):
    _, anh, (x, y), g = n; g = math.radians(g); i = Image.open(pathlib.Path(sys.argv[1]) / f"{anh}.png").convert("RGB"); h = kieu[1](g, f); i.paste(h, (round(x + math.cos(g) * kieu[2] * M - h.width / 2), round(y + math.sin(g) * kieu[2] * M - h.height / 2)), h); return i, (x, y)
if __name__ == "__main__":
    CW, CH = 520, 330; o = Image.new("RGB", (3 * (CW + 8) - 8, 4 * (CH + 52) + 250), "#0D0826"); d = ImageDraw.Draw(o)
    for r, k in enumerate(KIEU):
        for c, n in enumerate(NEN): i, (x, y) = ghep(n, k); s = 1 if n[3] > -90 and n[3] < 90 else -1; o.paste(i.crop((x + s * 100 - CW // 2, y - CH // 2, x + s * 100 + CW // 2, y + CH // 2)), (c * (CW + 8), r * (CH + 52) + 48))
        d.text((14, r * (CH + 52) + 8), k[0], "#FFB45C" if r else "#A9A3C8", F(28, 700))
        if not r: [d.text((c * (CW + 8) + CW - 14, 12), n[0], "#CFC9E6", F(22), anchor="ra") for c, n in enumerate(NEN)]
    y = 4 * (CH + 52); d.text((14, y + 8), "Đặt cạnh dấu về trạm, cùng cỡ thật", "#A9A3C8", F(28, 700)); A = D.parents[2] / "projects/game-moi/greybox-web/anh/ui"; o.paste("#2A2750", (0, y + 50, o.width, y + 250))
    for c, k in enumerate(KIEU[1:]):
        for n, (ten, w) in enumerate((("dau-ve-mui-cam", 94), ("dau-ve-cam", 57))): h = Image.open(A / f"{ten}.webp").convert("RGBA").resize((w * M,) * 2, Image.LANCZOS); o.paste(h, (c * (CW + 8) + 130 - h.width // 2, y + 150 - h.height // 2), h)
        h = k[1](0, .5); o.paste(h, (c * (CW + 8) + 385 - h.width // 2, y + 150 - h.height // 2), h)
    o.save(D / "to-mui.webp", quality=92, method=6)
    K = []
    for t in range(24):
        q = Image.new("RGB", (3 * 508 - 8, 3 * 308 - 8), "#0D0826")
        for r, k in enumerate(KIEU[1:]):
            for c, n in enumerate(NEN): i, (x, y) = ghep(n, k, t / 24); s = 1 if abs(n[3]) < 90 else -1; q.paste(i.crop((x + s * 100 - 250, y - 150, x + s * 100 + 250, y + 150)), (c * 508, r * 308))
        K.append(q)
    K[0].save(D / "mui-dong.webp", save_all=True, append_images=K[1:], duration=50, loop=0, quality=78, method=4)
