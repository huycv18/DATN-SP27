"""Bảy món bán mới, phụ tùng tàu (GD-183, đợt 84). Cắt từ tờ GPT goc/mon.webp.
python -B -X utf8 mon.py -> xuat/CGO-*.webp 128 px, to-mon.png, thu-mu-mon.png, in độ trùng bóng ở 28 px. Chưa chép vào greybox-web, chờ Lead duyệt và mã bản 148."""
import sys, pathlib, itertools
D = pathlib.Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path[:0] = [str(D.parent / "36-kien-hang"), str(D.parent / "34-mo-dau")]
import numpy as np, bong
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter, label, mean, sum as tong, center_of_mass, maximum_filter
from cat_hang import nho, den, chu, ANH
MON = {"va": "Bộ vá vỏ", "cap": "Cáp kéo tàu", "loc": "Lõi lọc khí", "nhiet": "Tấm chắn nhiệt", "pin": "Pin khởi động", "day": "Bình đẩy", "te": "Thuốc tê"}
MA = {"va": "CGO-101", "cap": "CGO-115", "day": "CGO-116", "loc": "CGO-161", "nhiet": "CGO-162", "te": "CGO-163", "pin": "CGO-164"}      # mã của gd-quan, GDM chuyển 2026-12-29
def cat(f, hang, ten, co=None, lo=60):
    """Tách từng vật khỏi nền xanh. hang: số ô mỗi hàng, vật thuộc ô nào tính theo tâm. co: cạnh vuông (đặt giữa), None thì giữ nguyên cỡ tờ. lo: lỗ nền nhỏ nhất còn đục, px."""
    c = np.asarray(Image.open(D / "goc" / f).convert("RGB"), "f4"); nen = np.median(c[:16].reshape(-1, 3), 0); q = gaussian_filter(np.abs(c - nen).sum(2), .8); v, n = label(q < 24); i = np.arange(1, n + 1); mot = np.ones_like(q)
    bo = np.isin(v, i[(tong(mot, v, i) > lo) & (mean(q, v, i) < (12 if lo > 20 else 20))]); vat, n2 = label(~bo); j = np.arange(1, n2 + 1); bo |= np.isin(vat, j[tong(mot, vat, j) < 300]); a = np.clip(gaussian_filter((~bo).astype("f4"), 1.1) * 3 - 1.9, 0, 1); H, W = v.shape; dau = np.cumsum([0] + hang)
    o_ = np.array([-1] + [int(dau[r := int(y // (H / len(hang)))] + x // (W / hang[r])) for y, x in center_of_mass(~bo, vat, j)]); ra = {}
    for k, t in enumerate(ten):
        m = np.clip(gaussian_filter(maximum_filter((o_[vat] == k).astype("f4"), 5), .6), 0, 1); i = Image.fromarray(np.dstack([c, a * m * 255]).astype("uint8")); i = i.crop(i.getchannel("A").point(lambda z: 255 if z > 60 else 0).getbbox())
        if co: f_ = co * .95 / max(i.size); i = i.convert("RGBa").resize((round(i.width * f_), round(i.height * f_)), Image.LANCZOS); o = Image.new("RGBa", (co, co)); o.paste(i, ((co - i.width) // 2, (co - i.height) // 2)); i = o.convert("RGBA")
        ra[t] = i
    return ra
def cang(R):
    m = Image.open(D.parent / "36-kien-hang/goc/nen-cang.png").convert("RGBA"); d = ImageDraw.Draw(m); tam = Image.open(ANH / "ui/dt-tam-tron.webp").convert("RGBA"); dat = lambda k, x, y, c: m.alpha_composite(nho(R[k], c), (round(x - c / 2), round(y - c / 2)))
    for k, x, y, c in (("cap", 390, 176, 30), ("loc", 414, 191, 30), ("day", 438, 208, 32), ("nhiet", 456, 234, 26), ("pin", 477, 240, 26), ("va", 404, 262, 26), ("pin", 375, 205, 28), ("te", 460, 166, 28)): dat(k, x, y, c)
    for n, (k, g) in enumerate((("va", 41), ("nhiet", 33), ("te", 18))): x, y = 640, 72 + n * 50; m.alpha_composite(bong.M.ve.keo(tam, 400, 112, [34] * 4).resize((200, 56), Image.LANCZOS), (x - 5, y - 5)); dat(k, x + 26, y + 23, 40); chu(d, x + 52, y + 14, MON[k], 14, neo="lm"); d.rectangle((x + 52, y + 27, x + 132, y + 36), fill="#0D1030", outline="#CFD6F2"); d.rectangle((x + 54, y + 29, x + 54 + g * 76 // 45, y + 34), fill="#F3EFE6" if g > 20 else "#FFF08A"); chu(d, x + 162, y + 32, f"{g} giây", 13)
    h = bong.kho(); h["hang"] = R["va"].crop(R["va"].getbbox()); cang.bb = [bong.ve(k, h) for k in ("xin", "tra")]; m.alpha_composite(cang.bb[0].resize((120, 66), Image.LANCZOS), (638, 2)); return m.convert("RGB")
if __name__ == "__main__":
    R = cat("mon.webp", [4, 3], MON, 512); [nho(i, 128).save(D / f"xuat/{MA[k]}.webp", quality=92, alpha_quality=100, method=6) for k, i in R.items()]
    A = {k: np.asarray(nho(i, 28).getchannel("A")) > 127 for k, i in R.items()}; print("trùng bóng cao nhất ở 28 px:", sorted(((round(float((A[a] & A[b]).sum() / (A[a] | A[b]).sum()), 2), a, b) for a, b in itertools.combinations(A, 2)), reverse=True)[:3])
    X = lambda n: 190 + n * 200; o = Image.new("RGB", (1520, 1310), "#3A3350"); d = ImageDraw.Draw(o)
    for n, (k, i) in enumerate(R.items()): j = nho(i, 180); o.paste(j, (X(n) - 90, 8), j); chu(d, X(n), 208, MON[k], 19)
    for h, (t, c, td) in enumerate((("44 px", 44, 0), ("28 px", 28, 0), ("Tô đen 28", 28, 1))):
        y = 258 + h * 54; chu(d, 12, y, t, 15, "#AAB6DC", "lm")
        for n, (k, i) in enumerate(R.items()): j = nho(i, c); td and d.rectangle((X(n) - 24, y - 20, X(n) + 24, y + 20), fill="#CFC9DC"); j = den(j) if td else j; o.paste(j, (X(n) - c // 2, y - c // 2), j)
    g = cang(R); chu(d, 12, 416, "Ghép thử màn cảng, phóng 1,5 lần", 17, neo="lm"); o.paste(g.resize((1443, 488), Image.LANCZOS), (12, 434)); chu(d, 12, 942, "Cỡ thật 962 x 325", 17, neo="lm"); o.paste(g, (12, 960)); chu(d, 1000, 942, "Bong bóng Tikko, đơn đầu là Bộ vá vỏ", 17, neo="lm")
    for n, b in enumerate(cang.bb): b = b.resize((276, 152), Image.LANCZOS); o.paste(b, (1000, 966 + n * 164), b)
    o.save(D / "to-mon.png"); t = Image.new("RGB", (7 * 70 + 20, 84), "#1B2050"); d = ImageDraw.Draw(t)
    for n, k in enumerate(np.random.default_rng(84).permutation(list(R))): j = nho(R[k], 28); t.paste(j, (n * 70 + 31, 14), j); chu(d, n * 70 + 45, 62, str(n + 1), 14); print(n + 1, MON[k], end=", ")
    t.save(D / "thu-mu-mon.png")
