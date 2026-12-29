"""Bong bóng hình của Tikko lúc chưa ai dịch tiếng Oru (GD-166). Mọi hình bên trong cùng một kiểu nét mực với tàu và kiện hàng (Lead chê bản đầu lẫn hai kiểu).
Lấy icon đang có trong game, đồ GPT vẽ ở goc/ (tikko, do, dock, tau). Bằng code chỉ có nền bong bóng và nét cọ mực (mũi tên, dấu hỏi, vệt bay).
python -B -X utf8 bong.py -> greybox-web/anh/ui/bong-tikko.webp (7 ô 240 x 132, nét gấp 2, xếp dọc), bong-tikko.json, chan-dung-tikko-<nét mặt>.png, to-bong.png để soi"""
import sys, json, pathlib
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageChops, ImageFilter, ImageEnhance
from scipy.ndimage import gaussian_filter, label, mean, sum as tong
D = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(D.parent / "32-ui-dien-thoai")); sys.dont_write_bytecode = True
import manh as M
from manh import T, NGA, NGA_BONG, MUC, KHOI
K = M.K; ANH = M.ANH; W, H = 240, 132; HOP = (6, 5, 234, 106); GIUA = 55

def nen():
    s = T(0, 0, W, H, 7); d = s.hop(*HOP, 30, .6); duoi = s.da_giac([(40, 98), (78, 98), (30, 127)]); ca = np.minimum(d, duoi); s.phu(s.aa(np.minimum(s.hop(*HOP, 30, .6, 0, 3), duoi) - 2.4), KHOI, .45); s.phu(s.aa(ca - 2.2), MUC); s.phu(s.aa(ca), NGA, giay=1.6); s.phu(s.aa(d) * np.clip((s.Y - 88) / 18, 0, 1), NGA_BONG, .8); return s
def co(s, P, mam=1):      # nét cọ mực một màu: P là (x, y, nửa bề dày), đầu cọ no mực, cuối nét khô và xơ
    g = np.random.default_rng(mam); hat = gaussian_filter(g.normal(size=s.X.shape), (3.2, 3.2)); hat /= hat.std(); d, t = np.full(s.X.shape, 99.), np.zeros(s.X.shape); n = len(P) - 1
    for i, ((ax, ay, ar), (bx, by, br)) in enumerate(zip(P, P[1:])):
        u = np.clip(((s.X - ax) * (bx - ax) + (s.Y - ay) * (by - ay)) / max(1e-9, (bx - ax) ** 2 + (by - ay) ** 2), 0, 1); q = np.hypot(s.X - ax - u * (bx - ax), s.Y - ay - u * (by - ay)) - ar - u * (br - ar); t = np.where(q < d, (i + u) / n, t); d = np.minimum(d, q)
    s.phu(s.aa(d + hat * (.12 + .4 * t ** 3)), MUC)
def ten(s, x, y, dai, hai=False, c=1.):      # mũi tên: dai âm là chỉ sang trái
    e = np.sign(dai); x2 = x + dai; co(s, [(x + e * (4 if hai else 0), y + 1, 3.4), (x + dai * .5, y - 1, 2.7), (x2 - e * 3, y, 2.6)], 3)
    for q, h, m in ([(x2, e, 5)] + ([(x, -e, 8)] if hai else [])): co(s, [(q - h * 9 * c, y - 10 * c, 2.2), (q - h * 4 * c, y - 4.5 * c, 3.2), (q + h, y, 3.2)], m); co(s, [(q + h, y, 3.2), (q - h * 5 * c, y + 5 * c, 2.9), (q - h * 10 * c, y + 10 * c, 1.7)], m + 1)
def hoi(s, x, y, r): co(s, [(x + r * .44 * np.cos(a), y - r * .4 + r * .44 * np.sin(a), r * (.1 + .07 * np.sin((a - 3.3) / 2))) for a in np.radians(np.arange(190, 421, 12))] + [(x + r * .02, y + r * .14, r * .13), (x - r * .02, y + r * .36, r * .1)], 4); co(s, [(x - r * .04, y + r * .74, r * .15), (x + r * .03, y + r * .77, r * .14)], 9)
def vet(s, x, y): [co(s, [(x + l, y + k, .9), (x + l * .4, y + k + .6, 2), (x, y + k, 2.4)][::-1], n) for n, (k, l) in enumerate(((-15, -13), (1, -21), (17, -12)), 11)]

def tach(ten_, x0, x1):      # tách khỏi nền xanh: bỏ mọi mảng đúng màu nền, kể cả lỗ kín, không đụng áo xanh lục hay kính
    c = np.asarray(Image.open(D / "goc" / ten_).convert("RGB"), "f4")[:-6]; nen_ = np.median(c[:12].reshape(-1, 3), 0); q = gaussian_filter(np.abs(c - nen_).sum(2), 1); v, n = label(q < 22); i = np.arange(1, n + 1); bo = np.isin(v, i[(tong(np.ones_like(q), v, i) > 60) & (mean(q, v, i) < 11)]); a = np.clip(gaussian_filter((~bo).astype("f4"), 1.4) * 3.4 - 2.3, 0, 1)
    k = Image.fromarray(np.dstack([c, a * 255]).astype("uint8")).crop((x0, 0, x1, c.shape[0])); return k.crop(k.getchannel("A").point(lambda z: 255 if z > 40 else 0).getbbox())
B = ANH / "tam-concept/B"; icon = lambda f: (i := Image.open(f).convert("RGBA")).crop(i.getbbox())
def kho():
    h = dict(hang=icon(B / "CGO-101.webp"), binh=icon(B / "CON-101.webp"), to=icon(ANH / "ui/tranh/ve-tikko.webp"), vui=tach("tikko.webp", 0, 700), cho=tach("tikko.webp", 700, 1400), chao=tach("tikko.webp", 1400, 2172), cat=tach("do.webp", 0, 1000), xu=tach("do.webp", 1000, 2052), tau=tach("tau.webp", 0, 1774))
    n = Image.open(ANH / "ui/tranh/neo-canh.webp").convert("RGBA"); x, y, w, c = json.loads((ANH / "ui/tranh/neo-canh.json").read_text("utf8"))["tam"]["o"]["dock"]; h["dock"] = ImageEnhance.Color(n.crop((x, y, x + w, y + c))).enhance(.7); return {k: ImageEnhance.Brightness(i).enhance({"dock": 1.3, "vui": 1.1, "cho": 1.1, "chao": 1.1}.get(k, 1)) for k, i in h.items()}
def dan(o, i, x, y, cao, mat, lat=False):
    i = i.transpose(Image.FLIP_LEFT_RIGHT) if lat else i; k = cao * K / i.height; i = i.convert("RGBa").resize((round(i.width * k), round(i.height * k)), Image.LANCZOS).convert("RGBA").filter(ImageFilter.UnsharpMask(1.2, 60, 0)); l = Image.new("RGBA", o.size); l.paste(i, (round(x * K - i.width / 2), round(y * K - i.height / 2))); l.putalpha(ImageChops.multiply(l.getchannel("A"), mat)); o.alpha_composite(l)
def quang(o, x, y, r, mat):      # đèn dock sáng: vầng ấm sau đèn
    Y, X = np.mgrid[:o.height, :o.width] / K; a = np.clip(1 - np.hypot(X - x, Y - y) / r, 0, 1) ** 1.3 * 235; l = Image.new("RGBA", o.size, "#FFB23E"); l.putalpha(ImageChops.multiply(Image.fromarray(a.astype("uint8")), mat)); o.alpha_composite(l)

def ve(ten_, h):
    s = nen(); d = []; y = GIUA; den = None; day = 56      # day: tâm chân dung cao 100, đáy khuất sau mép dưới bong bóng
    if ten_ == "ghe": den = (84, 25); d = [("dock", 47, 60, 82), ("tau", 186, 64, 38)]; ten(s, 134, 66, -24)
    if ten_ == "xin": d = [("hang", 84, y, 86)]; hoi(s, 172, y, 36)
    if ten_ == "cho": d = [("cat", 54, y, 90), ("cho", 164, 69, 120)]
    if ten_ == "tra": d = [("hang", 37, y, 52), ("xu", 120, y, 42), ("vui", 190, 62, 100)]; ten(s, 67, y, 26, True, .7)
    if ten_ == "oxy": d = [("binh", 58, y, 86), ("xu", 186, y, 72)]; ten(s, 108, y, 34, True)
    if ten_ == "ve": d = [("vui", 55, 66, 112), ("to", 187, y, 64)]; ten(s, 113, y, 23)
    if ten_ == "chao": d = [("chao", 62, 66, 110), ("tau", 190, 62, 35)]; vet(s, 149, 62)
    o = s.xong(); Y, X = np.mgrid[:H * K, :W * K] / K + .25; m = T(0, 0, W, H, 7); mat = Image.fromarray((m.aa(m.hop(*HOP, 30, .6)) * 255).astype("uint8")).resize(o.size, Image.LANCZOS)
    if den: quang(o, *den, 30, mat)
    for v in d: dan(o, h[v[0]], *v[1:], mat, lat=v[0] == "tau" and ten_ == "chao")
    if den: quang(o, *den, 9, mat); l = ImageDraw.Draw(o); x, y_ = den; l.ellipse([(x - 3) * K, (y_ - 4) * K, (x + 3) * K, (y_ + 4) * K], fill="#FFF6D2")
    return o
O = {"ghe": "thấy đèn cửa neo nên ghé", "xin": "xin Hàng phế liệu", "cho": "đang chờ", "tra": "cảm ơn, trả Tally", "oxy": "mời mua bình Oxy", "ve": "đưa tờ hình vẽ", "chao": "chào đi"}
if __name__ == "__main__":
    h = kho(); [h_[a].resize((round(h_[a].width * 480 / h_[a].height), 480), Image.LANCZOS).save(D / f"chan-dung-tikko-{b}.png") for h_ in [{k: tach("tikko.webp", *v) for k, v in dict(vui=(0, 700), cho=(700, 1400), chao=(1400, 2172)).items()}] for a, b in (("vui", "vui"), ("cho", "sot-ruot"), ("chao", "chao"))]
    b = [ve(k, h) for k in O]; to = Image.new("RGBA", (W * K, H * K * len(b))); [to.paste(i, (0, n * H * K)) for n, i in enumerate(b)]; f = ANH / "ui/bong-tikko.webp"; to.save(f, quality=90, alpha_quality=95, method=6)
    (ANH / "ui/bong-tikko.json").write_text(json.dumps(dict(ghi_chu="GD-166. Mỗi ô 240 x 132 px màn, hình nét gấp 2, xếp dọc theo thứ tự o. Chót đuôi ở (30, 127) của ô. Lật ngang nền thì hình bên trong cũng lật, nên tàu ở bên phải thì vẽ ô bên trái tàu, đừng lật.", file="ui/bong-tikko.webp", o=list(O), rong=W, cao=H, net=K, duoi=[30, 127], nghia=O), ensure_ascii=False, indent=1) + "\n", "utf8", newline="\n")
    s = Image.new("RGB", (4 * 500, 960), "#4B3A52"); F = ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", 22); d = ImageDraw.Draw(s)
    for n, (k, i) in enumerate(zip(O, b)): x, y = (n % 4) * 500 + 10, (n // 4) * 330 + 10; s.paste(i, (x, y), i); d.text((x + 100, y + 268), O[k], "#FFFFFF", F); m = i.resize((120, 66), Image.LANCZOS); s.paste(m, (n * 135 + 10, 720), m); m = i.resize((90, 50), Image.LANCZOS); s.paste(m, (n * 135 + 10, 830), m)
    d.text((960, 740), "120 px", "#FFFFFF", F); d.text((960, 840), "90 px", "#FFFFFF", F); s.save(D / "to-bong.png"); print(to.size, f.stat().st_size // 1024, "KB")
