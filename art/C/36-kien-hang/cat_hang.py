"""Mười kiện hàng, mỗi loại một dáng (GD-180, ART-95). Cắt từ tờ GPT goc/hang.webp.
python -B -X utf8 cat_hang.py       -> xuat/CGO-*.webp 128 px, to-hang.png để soi, in độ trùng bóng từng cặp ở 32 px
python -B -X utf8 cat_hang.py game  -> chép vào greybox-web/anh/tam-concept/B (chỉ chạy khi Lead duyệt)"""
import sys, pathlib, itertools
D = pathlib.Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path.insert(0, str(D.parent / "34-mo-dau"))
import numpy as np, bong
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import gaussian_filter, label, mean, sum as tong, center_of_mass, maximum_filter
ANH = D.parents[2] / "projects/game-moi/greybox-web/anh"; PH = str(ANH.parent / "phong/montserrat.woff")
MA = {"CGO-101": "Phế liệu", "CGO-102": "Cáp", "CGO-103": "Quặng", "CGO-104": "Băng", "CGO-109": "Đồ Trái Đất", "CGO-113": "Nước tinh khiết", "CGO-151": "Driftmoth", "CGO-152": "Skitter Ray", "CGO-153": "Sting Krill", "CGO-154": "Arc Eel"}
def cat():
    c = np.asarray(Image.open(D / "goc/hang.webp").convert("RGB"), "f4"); nen = np.median(c[:20].reshape(-1, 3), 0); q = gaussian_filter(np.abs(c - nen).sum(2), .8); v, n = label(q < 24); i = np.arange(1, n + 1); bo = np.isin(v, i[(tong(np.ones_like(q), v, i) > 60) & (mean(q, v, i) < 12)]); vat, n2 = label(~bo); j = np.arange(1, n2 + 1); bo |= np.isin(vat, j[tong(np.ones_like(q), vat, j) < 300]); a = np.clip(gaussian_filter((~bo).astype("f4"), 1.1) * 3 - 1.9, 0, 1); H, W = v.shape; vat, n2 = label(~bo); tam = center_of_mass(~bo, vat, np.arange(1, n2 + 1)); o_ = np.array([-1] + [int(y // (H / 2)) * 5 + int(x // (W / 5)) for y, x in tam]); r = {}      # món nào thuộc ô nào tính theo tâm, vì bánh răng thò qua vạch ô
    for k, m in enumerate(MA):
        m_ = np.clip(gaussian_filter(maximum_filter((o_[vat] == k).astype("f4"), 5), .6), 0, 1); t = Image.fromarray(np.dstack([c, a * m_ * 255]).astype("uint8")); t = t.crop(t.getchannel("A").point(lambda z: 255 if z > 60 else 0).getbbox()); f = 122 * 4 / max(t.size); t = t.convert("RGBa").resize((round(t.width * f), round(t.height * f)), Image.LANCZOS); o = Image.new("RGBa", (512, 512)); o.paste(t, ((512 - t.width) // 2, (512 - t.height) // 2)); r[m] = o.convert("RGBA")
    return r
nho = lambda i, c: i.convert("RGBa").resize((c, c), Image.LANCZOS).convert("RGBA")
def den(i): b = Image.new("RGBA", i.size, "#000000"); b.putalpha(i.getchannel("A")); return b
def chu(d, x, y, t, c, mau="#FFFFFF", neo="mm", dam=600): f = ImageFont.truetype(PH, c); f.set_variation_by_axes([dam]); d.text((x, y), t, mau, f, neo)
def cang(R):
    m = Image.open(D / "goc/nen-cang.png").convert("RGBA"); d = ImageDraw.Draw(m); tam = Image.open(ANH / "ui/dt-tam-tron.webp").convert("RGBA"); keo = bong.M.ve.keo
    h = {k: v for k, v in bong.kho().items()}; h["hang"] = R["CGO-101"].crop(R["CGO-101"].getbbox()); cang.bb = [bong.ve(k, h) for k in ("xin", "tra")]; b = cang.bb[0].resize((120, 66), Image.LANCZOS)
    dat = lambda k, x, y, c: m.alpha_composite(nho(R[k], c), (round(x - c / 2), round(y - c / 2)))
    for k, x, y, c in (("CGO-102", 390, 176, 30), ("CGO-151", 414, 191, 30), ("CGO-113", 438, 208, 30), ("CGO-104", 456, 234, 26), ("CGO-103", 476, 240, 26), ("CGO-109", 404, 262, 26), ("CGO-154", 375, 205, 28), ("CGO-153", 460, 166, 26)): dat(k, x, y, c)
    for n, (k, t, g) in enumerate((("CGO-101", "Phế liệu", 41), ("CGO-152", "Skitter Ray", 33), ("CGO-154", "Arc Eel", 18))):
        x, y = 640, 72 + n * 50; m.alpha_composite(keo(tam, (190 + 10) * 2, (46 + 10) * 2, [34] * 4).resize((200, 56), Image.LANCZOS), (x - 5, y - 5)); dat(k, x + 26, y + 23, 40); chu(d, x + 52, y + 14, t, 14, neo="lm"); d.rectangle((x + 52, y + 27, x + 132, y + 36), fill="#0D1030", outline="#CFD6F2"); d.rectangle((x + 54, y + 29, x + 54 + g * 76 // 45, y + 34), fill="#F3EFE6" if g > 20 else "#FFF08A"); chu(d, x + 162, y + 32, f"{g} giây", 13)
    m.alpha_composite(b, (638, 2)); return m.convert("RGB")
if __name__ == "__main__":
    R = cat(); [nho(i, 128).save(D / f"xuat/{k}.webp", quality=92, alpha_quality=100, method=6) for k, i in R.items()]
    if "game" in sys.argv: [nho(i, 128).save(ANH / f"tam-concept/B/{k}.webp", quality=92, alpha_quality=100, method=6) for k, i in R.items()]
    A = {k: np.asarray(nho(i, 32).getchannel("A")) > 127 for k, i in R.items()}; tr = lambda B_: sorted(((round((B_[a] & B_[b]).sum() / (B_[a] | B_[b]).sum(), 2), a, b) for a, b in itertools.combinations(B_, 2)), reverse=True); cu = D / "cu"
    print("trùng bóng cao nhất, mới:", tr(A)[:3]); G = {k: np.asarray(nho(Image.open(D / f"cu/{k}.webp").convert("RGBA"), 32).getchannel("A")) > 127 for k in MA}; print("cũ:", tr(G)[:1], "thấp nhất", tr(G)[-1])
    X = lambda n: 170 + n * 150; o = Image.new("RGB", (1620, 1380), "#3A3350"); d = ImageDraw.Draw(o)
    for n, (k, i) in enumerate(R.items()): j = nho(i, 142); o.paste(j, (X(n) - 71, 10), j); chu(d, X(n), 168, MA[k], 16)
    for h, (t, c, cu_, td) in enumerate((("40 px", 40, 0, 0), ("32 px", 32, 0, 0), ("26 px", 26, 0, 0), ("Tô đen", 32, 0, 1), ("Cũ", 32, 1, 0), ("Cũ, tô đen", 32, 1, 1))):
        y = 210 + h * 50; chu(d, 12, y, t, 15, "#AAB6DC", "lm")
        for n, (k, i) in enumerate(R.items()):
            j = nho(Image.open(cu / f"{k}.webp").convert("RGBA") if cu_ else i, c); td and d.rectangle((X(n) - 24, y - 21, X(n) + 24, y + 21), fill="#CFC9DC"); j = den(j) if td else j; o.paste(j, (X(n) - c // 2, y - c // 2), j)
    g = cang(R); chu(d, 12, 512, "Ghép thử màn cảng đông hàng, phóng 1,4 lần", 16, neo="lm"); o.paste(g.resize((1347, 455), Image.LANCZOS), (12, 530)); chu(d, 12, 1010, "Cỡ thật 962 x 325", 16, neo="lm"); o.paste(g, (12, 1028)); chu(d, 1000, 1010, "Bong bóng Tikko với hình mới", 16, neo="lm")
    for n, b in enumerate(cang.bb): b = b.resize((300, 165), Image.LANCZOS); o.paste(b, (1000 + n * 306, 1040), b)
    o.save(D / "to-hang.png"); t = Image.new("RGB", (10 * 60 + 20, 90), "#1B2050"); d = ImageDraw.Draw(t)      # tờ thử mù cho gd-qa: cỡ thật, không tên, đảo chỗ
    for n, k in enumerate(np.random.default_rng(180).permutation(list(R))): j = nho(R[k], 32); t.paste(j, (n * 60 + 24, 14), j); chu(d, n * 60 + 40, 68, str(n + 1), 14); print(n + 1, MA[k], end=", ")
    t.save(D / "thu-mu.png")
