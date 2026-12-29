"""Bong bóng hình của Tikko lúc chưa ai dịch tiếng Oru (GD-166). Hàng, bình Oxy, tàu lấy icon đang có trong game, còn lại vẽ bằng code.
python -B -X utf8 bong.py -> greybox-web/anh/ui/bong-tikko.webp (7 ô 240 x 132, nét gấp 2, xếp dọc), bong-tikko.json, to-bong.png để soi"""
import sys, json, pathlib
import numpy as np
from PIL import Image, ImageDraw, ImageFont
D = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(D.parent / "32-ui-dien-thoai")); sys.dont_write_bytecode = True
import manh as M
from manh import T, NGA, NGA_BONG, MUC, CAM, CAM_BONG, KHOI
K = M.K; ANH = M.ANH; W, H = 240, 132; HOP = (6, 5, 234, 106); GIUA = 55
DA, DA_BONG = "#C2A77E", "#8C7158"
VANG, VANG_BONG, XANH, DO = "#FFC94A", "#E08A1E", "#62DDEB", "#E5484D"

def nen():
    s = T(0, 0, W, H, 7); d = s.hop(*HOP, 30, .6); duoi = s.da_giac([(40, 98), (78, 98), (30, 127)]); ca = np.minimum(d, duoi); s.phu(s.aa(np.minimum(s.hop(*HOP, 30, .6, 0, 3), duoi) - 2.4), KHOI, .45); s.phu(s.aa(ca - 2.2), MUC); s.phu(s.aa(ca), NGA, giay=1.6); s.phu(s.aa(d) * np.clip((s.Y - 88) / 18, 0, 1), NGA_BONG, .8); return s
def net(s, d, mau, day=2.): s.phu(s.aa(d - day), MUC); s.phu(s.aa(d), mau)
def muc(s, d, mau=MUC): s.phu(s.aa(d), mau)
def ten(s, x, y, dai, hai=False):      # mũi tên sang phải, hai: hai chiều (đổi)
    than = s.doan([(x, y), (x + dai, y)]) - 3; dau = s.doan([(x + dai - 9, y - 9), (x + dai + 1, y), (x + dai - 9, y + 9)]) - 3; d = np.minimum(than, dau)
    if hai: d = np.minimum(d, s.doan([(x + 9, y - 9), (x - 1, y), (x + 9, y + 9)]) - 3)
    net(s, d, CAM, 1.8)
def mat(s, x, y, r, vui=True):      # Tikko theo ho-so-nhan-vat.md TR-1: mặt tròn nâu tro, đội hộp tôn
    q = np.hypot(s.X - x, s.Y - y); net(s, q - r, DA); s.phu(s.aa(q - r) * np.clip((s.Y - y) / r, 0, 1), DA_BONG, .6); net(s, s.da_giac([(x - r * .78, y - r * .42), (x - r * .66, y - r * 1.2), (x + r * .7, y - r * 1.28), (x + r * .84, y - r * .5)]), "#AEB6CC"); muc(s, s.doan([(x - r * .7, y - r * .74), (x + r * .76, y - r * .82)]) - r * .035, "#6E6A96"); s.phu(s.aa(s.hop(x + r * .05, y - r * 1.12, x + r * .42, y - r * .84, 1, 0)), CAM)
    [(muc(s, np.hypot(s.X - x - e * r * .36, s.Y - y + r * .08) - r * .2, "#FFF4D6"), muc(s, np.hypot(s.X - x - e * r * .33, s.Y - y + r * .06) - r * .12)) for e in (-1, 1)]
    if vui: muc(s, np.maximum(np.hypot(s.X - x, s.Y - y - r * .3) - r * .42, y + r * .34 - s.Y))
    else: muc(s, s.doan([(x - r * .36, y + r * .5), (x - r * .12, y + r * .38), (x + r * .12, y + r * .54), (x + r * .36, y + r * .4)]) - r * .065); net(s, np.minimum(np.hypot(s.X - x - r * 1.02, s.Y - y + r * .12) - r * .19, s.da_giac([(x + r * .85, y - r * .2), (x + r * 1.02, y - r * .62), (x + r * 1.19, y - r * .2)])), XANH, 1.6)
def tay(s, x, y, r, e=1):      # hai tay mảnh giơ lên vẫy
    [muc(s, s.doan([(x + e * r * .9, y + r * .1), (x + e * r * a, y + r * b), (x + e * r * c, y + r * f)]) - 3.2) or muc(s, s.doan([(x + e * r * .9, y + r * .1), (x + e * r * a, y + r * b), (x + e * r * c, y + r * f)]) - 1.6, DA) for a, b, c, f in ((1.35, -.05, 1.5, -.75), (1.3, .35, 1.75, .02))]
def xu(s, x, y, r):      # đồng Tally: xu tám cạnh khắc bốn vạch và một gạch chéo
    g = [(x + r * np.cos(a), y + r * np.sin(a)) for a in np.arange(8) * np.pi / 4 + np.pi / 8]; d = s.da_giac(g); net(s, d, VANG_BONG); s.phu(s.aa(d + r * .13), VANG); muc(s, np.min([s.doan([(x + k * r * .26, y - r * .42), (x + k * r * .26, y + r * .42)]) - r * .065 for k in (-1.5, -.5, .5, 1.5)] + [s.doan([(x - r * .6, y + r * .3), (x + r * .6, y - r * .3)]) - r * .065], 0), "#8A3E12")
def cat(s, x, y, r):      # đồng hồ cát
    [net(s, s.hop(x - r * .72, y + k * r - 4, x + r * .72, y + k * r + 4, 3, 0), "#A8794F") for k in (-1, 1)]; k = s.da_giac([(x - r * .55, y - r + 4), (x + r * .55, y - r + 4), (x + r * .1, y), (x + r * .55, y + r - 4), (x - r * .55, y + r - 4), (x - r * .1, y)]); net(s, k, "#E9F4FF"); muc(s, np.maximum(k + 1.5, np.minimum(np.maximum(s.Y - y, y - r * .42 - s.Y), y + r * .5 - s.Y)), CAM)
def hoi(s, x, y, r):
    c = [(x + r * .42 * np.cos(a), y - r * .42 + r * .42 * np.sin(a)) for a in np.radians(np.arange(190, 421, 15))] + [(x, y + r * .12), (x, y + r * .3)]; net(s, np.minimum(s.doan(c) - r * .13, np.hypot(s.X - x, s.Y - y - r * .74) - r * .17), CAM, 2.2)
def cua(s, x, y):      # ô cửa neo sáng đèn
    k = np.maximum(s.hop(x - 24, y - 36, x + 24, y + 60, 22, 0), s.Y - y - 34); net(s, k, "#6E6A96"); l = np.maximum(s.hop(x - 15, y - 26, x + 15, y + 60, 14, 0), s.Y - y - 34); net(s, l, "#FFE08A", 1.6); s.phu(s.aa(l) * np.clip(1 - np.hypot(s.X - x, s.Y - y) / 34, 0, 1), "#FFFFFF", .8); [muc(s, s.doan([(x + 31 * np.cos(a), y - 14 + 31 * np.sin(a)), (x + 40 * np.cos(a), y - 14 + 40 * np.sin(a))]) - 1.8, CAM) for a in np.radians((-150, -118, -90, -62, -30))]
def dan(o, f, x, y, cao, lat=False, xoay=0):      # dán icon có sẵn, viền mực mảnh cho nổi trên nền ngà
    i = Image.open(f).convert("RGBA"); i = i.crop(i.getbbox()); i = i.transpose(Image.FLIP_LEFT_RIGHT) if lat else i; i = i.rotate(xoay, Image.BICUBIC, expand=True) if xoay else i; k = cao * K / i.height; i = i.convert("RGBa").resize((round(i.width * k), round(i.height * k)), Image.LANCZOS).convert("RGBA"); o.alpha_composite(i, (round(x * K - i.width / 2), round(y * K - i.height / 2)))
HANG, BINH, TAU, TO = ANH / "tam-concept/B/CGO-101.webp", ANH / "tam-concept/B/CON-101.webp", ANH / "tam-concept/E/45/PORT-TA01.webp", ANH / "ui/tranh/ve-tikko.webp"

def ve(o_):
    s = nen(); d = []; y = GIUA
    if o_ == "ghe": d = [(TAU, 62, y, 62, True)]; ten(s, 108, y, 26); cua(s, 182, y + 4)
    if o_ == "xin": d = [(HANG, 84, y, 80)]; hoi(s, 172, y, 34)
    if o_ == "cho": cat(s, 76, y, 32); mat(s, 160, y + 6, 32, False)
    if o_ == "tra": d = [(HANG, 45, y, 58)]; ten(s, 82, y, 30, True); xu(s, 144, y, 22); mat(s, 198, y + 5, 22)
    if o_ == "oxy": d = [(BINH, 58, y, 80)]; ten(s, 106, y, 34, True); xu(s, 184, y, 31)
    if o_ == "ve": d = [(TO, 72, y, 74)]; ten(s, 132, y, 24); mat(s, 197, y + 6, 28)
    if o_ == "chao": tay(s, 56, y + 7, 30); mat(s, 56, y + 7, 30); [muc(s, s.doan([(120, y + k), (120 + l, y + k)]) - 1.8, CAM) for k, l in ((-14, 14), (0, 22), (14, 14))]; d = [(TAU, 188, y, 58, True)]
    i = s.xong(); [dan(i, *v) for v in d if v[0].exists()]; return i
O = {"ghe": "thấy đèn cửa neo nên ghé", "xin": "xin Hàng phế liệu", "cho": "đang chờ", "tra": "cảm ơn, trả Tally", "oxy": "mời mua bình Oxy", "ve": "đưa tờ hình vẽ", "chao": "chào đi"}
if __name__ == "__main__":
    b = [ve(k) for k in O]; to = Image.new("RGBA", (W * K, H * K * len(b))); [to.paste(i, (0, n * H * K)) for n, i in enumerate(b)]; f = ANH / "ui/bong-tikko.webp"; to.save(f, quality=88, alpha_quality=95, method=6)
    (ANH / "ui/bong-tikko.json").write_text(json.dumps(dict(ghi_chu="GD-166. Mỗi ô 240 x 132 px màn, hình nét gấp 2, xếp dọc theo thứ tự o. Chót đuôi ở (30, 127) của ô. Lật ngang nền thì hình bên trong cũng lật, nên tàu ở bên phải thì vẽ ô bên trái tàu, đừng lật.", file="ui/bong-tikko.webp", o=list(O), rong=W, cao=H, net=K, duoi=[30, 127], nghia=O), ensure_ascii=False, indent=1) + "\n", "utf8", newline="\n")
    s = Image.new("RGB", (4 * 500, 1000), "#4B3A52"); F = ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", 22); d = ImageDraw.Draw(s)
    for n, (k, i) in enumerate(zip(O, b)): x, y = (n % 4) * 500 + 10, (n // 4) * 330 + 10; s.paste(i, (x, y), i); d.text((x + 100, y + 268), O[k], "#FFFFFF", F); m = i.resize((120, 66), Image.LANCZOS); s.paste(m, (n * 135 + 10, 720), m); m = i.resize((90, 50), Image.LANCZOS); s.paste(m, (n * 135 + 10, 830), m)
    d.text((960, 740), "120 px", "#FFFFFF", F); d.text((960, 840), "90 px", "#FFFFFF", F); s.save(D / "to-bong.png"); print(to.size, f.stat().st_size // 1024, "KB")
