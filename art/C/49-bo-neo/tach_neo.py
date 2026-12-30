"""Tách lớp hình bỏ neo cho KH04 và BEN-EMBER (GD-212). python -B -X utf8 tach_neo.py <thư mục ảnh thử> -> xuat/lop-*.webp, xuat/lop.json, ảnh ráp thử.
Tranh GPT trong goc/ sửa từ ảnh ghép lớp của game và khớp từng pixel (đã đo, tương quan cạnh 0,94 tới 0,97, lệch dưới 0,3 px), nên chỉ thu về 108 px một u rồi cắt. Trong vùng vẽ lại, nền mới = tranh trừ phần sáng, phần sáng để ở lớp đèn, cộng lại đúng bằng tranh.
Đọc lớp cũ từ anh/canh, nên phải chạy trước khi đưa hình mới vào game."""
import json, pathlib, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter, binary_dilation
D = pathlib.Path(__file__).resolve().parent; A = D.parents[2] / "projects/game-moi/greybox-web/anh"; RA = pathlib.Path(sys.argv[1]); f = lambda i: np.asarray(i).astype(float); u8 = lambda a: Image.fromarray(a.clip(0, 255).astype("u1"))
kq = {}
class Canh:
    def __init__(s, ten, H): s.ten, s.H = ten, H; s.w, s.h = H[2] - H[0], H[3] - H[1]; s.J = json.loads((A / f"canh/{ten}.json").read_text("utf8"))["images"]; s.moi = {}
    def ma(s, t): r = [n for n in s.J if n.split("|", 3)[3].startswith(t)]; assert r, t; return r
    def lop(s, n):
        if n in s.moi: return s.moi[n]
        m = s.J[n]; q = Image.new("RGBA", (s.w, s.h)); q.paste(Image.open(A / m["file"]).convert("RGBA"), (round(-m["anchor"][0] - s.H[0]), round(-m["anchor"][1] - s.H[1]))); return q
    def den(s, ds): return sum((f(s.lop(n))[..., :3] * f(s.lop(n))[..., 3:] / 255 for n in ds), np.zeros((s.h, s.w, 3)))
    def ghep(s, bo=(), sang=True):
        o = Image.new("RGBA", (s.w, s.h), (20, 14, 50, 255)); T = [n for n in s.J if n not in bo]
        for l in ("san", "L1"): [o.alpha_composite(s.lop(n)) for n in reversed([n for n in T if s.J[n]["lop"] == l])]
        return f(o.convert("RGB")) + (s.den([n for n in T if s.J[n]["lop"] == "sang"]) if sang else 0)
    def ghi(s, n, a, moi=None):      # a: ảnh RGBA cả khung
        i = u8(a); s.moi[n] = i; b = i.getchannel("A").point(lambda p: 255 * (p > 1)).getbbox(); r = kq.setdefault(s.ten, dict(bo=[], thay={}))
        if not b: r["bo"].append(n); return      # đèn tắt thì bỏ hẳn lớp
        le = [v - round(v) for v in s.J[n]["anchor"]]; t = f"lop-{s.ten}-{n.split('|')[2]}.webp"; i.crop(b).save(D / "xuat" / t, quality=90, alpha_quality=95, method=6)
        r["thay"][n] = dict(file=t, anchor=[round(-s.H[0] - b[0] + le[0], 2), round(-s.H[1] - b[1] + le[1], 2)], co=[b[2] - b[0], b[3] - b[1]], ten=moi or n.split("|", 3)[3])
def tranh(t, co): return f(Image.open(D / f"goc/{t}.png").convert("RGB").resize(co, Image.LANCZOS))
def da(co, P): q = Image.new("L", (co[0] * 4, co[1] * 4)); ImageDraw.Draw(q).polygon([(x * 4, y * 4) for x, y in P], fill=255); return f(q.resize(co, Image.LANCZOS)) / 255
def tach(G, giu):      # G = nền + sáng. Đèn vàng cam và vạch xanh trắng thành phần sáng, giu là đèn của lớp khác đã cộng ở đây
    N = (G - giu).clip(0); v = np.clip((G[..., 0] - G[..., 2] - 95) / 60, 0, 1) * np.clip((G[..., 0] - 205) / 30, 0, 1); x = np.clip((G[..., 2] - 212) / 25, 0, 1); w = lambda m: np.maximum(m, gaussian_filter(m, 5) * .9)[..., None]
    T = N * (1 - w(v)) + np.minimum(N, (150, 92, 48)) * w(v); T = T * (1 - w(x)) + np.minimum(T, (84, 88, 128)) * w(x); return T, N - T
def cong(s): m = s.max(2); return np.dstack([np.where(m[..., None] > .5, s / np.maximum(m, .5)[..., None] * 255, 0), m])

# Khoang hãm xoay
SAN = [(108, 330), (206, 268), (300, 222), (380, 236), (505, 302), (531, 306), (536, 342), (588, 368), (612, 440), (455, 566), (420, 580), (240, 580), (56, 440), (100, 392)]
MAY = [(207, 434), (209, 408), (219, 398), (215, 382), (219, 369), (226, 366), (236, 300), (240, 289), (262, 277), (292, 263), (294, 240), (300, 233), (318, 233), (325, 240), (326, 257), (352, 241), (363, 243), (381, 257), (384, 276), (393, 288), (398, 300), (405, 301), (425, 301), (441, 314), (450, 335), (449, 362), (462, 371), (467, 380), (467, 414), (450, 427), (332, 502), (318, 506), (305, 503), (210, 448)]
VOI = {"KH04-da-sua": [(366, 454), (372, 450), (385, 454), (394, 465), (403, 449), (411, 431), (424, 420), (440, 419), (456, 429), (465, 444), (475, 451), (476, 480), (471, 490), (486, 507), (508, 507), (455, 544), (401, 509), (430, 491), (433, 482), (432, 452), (428, 442), (420, 452), (409, 472), (396, 482), (378, 481), (366, 473)],
       "KH04-hong": [(361, 521), (375, 503), (399, 491), (411, 465), (423, 449), (436, 445), (445, 442), (462, 442), (475, 451), (477, 480), (492, 507), (512, 502), (455, 544), (407, 516), (432, 500), (432, 485), (428, 480), (416, 491), (403, 506), (383, 517), (375, 533), (362, 545), (351, 538)]}
for t in ("KH04-da-sua", "KH04-hong"):
    c = Canh(t, (-320, 240, 330, 890)); cu = c.ghep(); G = tranh(t.lower(), (650, 650)); M = da((650, 650), SAN); M = np.clip(gaussian_filter(M, 2.2) * 2 - 1, 0, 1)[..., None]; san, vach = c.ma("Đèn sàn và vách")[0], c.ma("KH04 nền")[0]
    kh = [n for n in c.J if c.J[n]["lop"] == "sang" and not any(q in n for q in ("Đèn sàn", "Đèn tời", "Đèn ròng"))]; L0 = c.den([san]); mem = np.minimum(gaussian_filter(L0, (14, 14, 0)), G * .5) * .7; T, s = tach(G, mem + c.den(kh)); s = s + mem
    may, voi = (np.clip(gaussian_filter(da((650, 650), P), .5) * 1.6 - .3, 0, 1)[..., None] for P in (MAY, VOI[t])); may = may * (1 - voi); nen = f(c.lop(vach)); nen[..., :3] = nen[..., :3] * (1 - M) + T * M; nen[..., 3:] = np.maximum(nen[..., 3:], M * 255); c.ghi(vach, nen)
    c.ghi(c.ma("Tời")[0], np.dstack([T, may * 255]), "Bộ vòi hãm [1,7x1,5 cao 1,7]"); c.ghi(c.ma("Ròng rọc")[0], np.dstack([T, voi * 255]), "Vòi xả [0,8x0,8 cao 1,2]")
    c.ghi(san, cong(L0 * (1 - M) + s * M * (1 - may) * (1 - voi))); c.ghi(c.ma("Đèn tời")[0], cong(s * M * may), "Đèn bộ vòi hãm"); c.ghi(c.ma("Đèn ròng rọc")[0], cong(s * M * voi), "Đèn vòi xả")
    o = np.hstack([cu, G, c.ghep()]); u8(o).save(RA / f"rap-{t}.png"); print(t, "lệch trong vùng vẽ lại:", round(float(np.abs(c.ghep() - G)[M[..., 0] > .99].mean()), 2))

# Bến: mảnh vá thế chỗ một lớp cũ, nên cụm khác vẫn đè lên như trước
def ben(H, t, bo, the, den, ten, P, tat=()):      # P: vùng vẽ lại, phủ hết chỗ các lớp bỏ đi để lại vết. tat: đèn sẽ mất, xử ở lượt khác
    c = Canh("BEN-EMBER", H); bo = [c.ma(q)[0] if isinstance(q, str) else c.ma(q[0])[q[1]] for q in bo]; the = c.ma(the)[0]; den = c.ma(den)[0]; TAT = [c.ma(q)[0] for q in tat]; cu = c.ghep(); G = tranh(t, (c.w, c.h)); ds = [the, *bo]; a = np.max([f(c.lop(n))[..., 3] for n in ds if c.J[n]["lop"] != "sang"], 0) > 6
    M = binary_dilation(a, iterations=7) | (da((c.w, c.h), P) > .5); M = np.clip(gaussian_filter(M.astype(float), 2.5) * 2 - 1, 0, 1)[..., None]; xa = (M[..., 0] == 0) & ~binary_dilation(a, iterations=30)
    for k in range(3): p = np.polyfit(gaussian_filter(G[..., k], 4)[xa], gaussian_filter(cu[..., k], 4)[xa], 1); G[..., k] = p[0] * G[..., k] + p[1]      # kéo màu tranh về màu bến
    kh = [n for n in c.J if c.J[n]["lop"] == "sang" and n not in (den, *bo, *TAT)]; T, s = tach(G, c.den(kh)); c.ghi(the, np.dstack([T, M * 255]), ten); L = c.den([den]); c.ghi(den, cong(L * (1 - M) + s * M), "Đèn " + ten)
    r = kq["BEN-EMBER"]; r["bo"] += bo; u8(np.hstack([cu, G, c.ghep([*bo, *TAT])])).save(RA / f"rap-{t}.png"); return c
ben((-2560, -2980, -1860, -2280), "ben-bac", ["Cọc neo bắc", ("Cụm H Tời và cáp neo", 1), "Tay đỡ cọc neo bắc"], "Cụm H Tời và cáp neo", "Đèn Cụm H", "Cụm H Bình khí và vòi hãm", [(64, 316), (106, 250), (106, 140), (165, 60), (238, 2), (302, 2), (366, 80), (366, 230), (428, 284), (486, 372), (486, 404), (128, 628), (104, 606), (112, 520), (74, 494)], tat=["Đèn cọc neo"])
ben((-1860, -2440, -1300, -1880), "ben-nam", ["Cọc neo nam"], "Tay đỡ cọc neo nam", "Đèn cọc neo", "Mép bến nam", [(206, 190), (212, 122), (292, 110), (380, 58), (460, 58), (506, 130), (506, 205), (440, 262), (420, 330), (300, 425), (240, 425), (240, 330), (196, 250)])
(D / "xuat/lop.json").write_text(json.dumps(kq, ensure_ascii=False, indent=1) + "\n", "utf8", newline="\n"); print({k: (v["bo"], list(v["thay"])) for k, v in kq.items()})
