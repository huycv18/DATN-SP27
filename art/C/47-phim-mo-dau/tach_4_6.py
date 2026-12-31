"""Lớp dựng bằng code cho cảnh 4 và 6 (GD-207): mảnh xác tàu cắt từ bản vỡ, vòng sóng nổ, trời sao xoay. python -B -X utf8 tach_4_6.py -> xuat/"""
import json, math, pathlib, numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy.ndimage import label, gaussian_filter, find_objects
from lop import lay
D = pathlib.Path(__file__).resolve().parent; X = D / "xuat"; G = D.parent / "48-tau-me-dia/goc"
def luu(i, ten, q=88): i.save(X / f"{ten}.webp", quality=q, alpha_quality=90, method=6)
def manh():      # mỗi khối rời một hình, x y là góc trái trên trong khung 1536 x 1024 của bản vỡ
    i = lay(Image.open(G / "p3-2-vo.webp").convert("RGB")); a = np.asarray(i)[..., 3]; v, n = label(gaussian_filter((a > 60).astype("f4"), 1.2) > .2); r = []
    for k, s in enumerate(find_objects(v), 1):
        c = int((v[s] == k).sum())
        if c > 900: p = np.array(i.crop((s[1].start, s[0].start, s[1].stop, s[0].stop))); p[..., 3] = np.where(v[s] == k, p[..., 3], 0); r.append((c, s[1].start, s[0].start, Image.fromarray(p)))
    r.sort(key=lambda t: -t[0]); o = {}
    for k, (c, x, y, p) in enumerate(r): t = ["canh-duoi", "canh-tren"][k] if k < 2 else f"manh-{k - 1}"; luu(p, f"c4-{t}"); o[t] = dict(x=x, y=y, w=p.width, h=p.height)
    return o
def vong():      # vòng sóng nổ nghiêng, nền đen, cộng sáng
    n, k = 1400, 2; i = Image.new("L", (n * k, n * k // 2)); ImageDraw.Draw(i).ellipse((60, 60, n * k - 60, n * k // 2 - 60), outline=255, width=7); a = np.asarray(i.resize((n, n // 2), Image.LANCZOS)).astype("f4") / 255; q = a + .55 * gaussian_filter(a, 5) * 6 + .35 * gaussian_filter(a, 16) * 12
    luu(Image.fromarray((np.dstack([np.clip(q * 1.0, 0, 1), np.clip(q ** 1.25 * .62, 0, 1), np.clip(q ** 2 * .3, 0, 1)]) * 255).astype("u1")), "c4-vong", 80)
def sao():      # trời sao quét thành cung, xoay quanh tâm hình
    n = 2400; r = np.random.default_rng(6); i = Image.new("RGB", (n, n), (13, 5, 38)); g = ImageDraw.Draw(i)
    for _ in range(620): R = n * .72 * math.sqrt(r.uniform(.004, 1)); a = r.uniform(0, 360); m = r.choice([(255, 214, 160), (190, 160, 255), (235, 228, 255)], p=[.3, .4, .3]); s = r.uniform(.18, .95) ** 1.6; g.arc((n / 2 - R, n / 2 - R, n / 2 + R, n / 2 + R), a, a + r.uniform(5, 15), fill=tuple(int(13 + (c - 13) * s) for c in m), width=int(r.choice([2, 2, 3, 4])))
    luu(i.filter(ImageFilter.GaussianBlur(.7)), "c6-sao", 72)
def gpt():      # hình GPT vẽ: lửa và khí nền đen để cộng sáng, thân trạm và vòi tách nền, kéo màu về đúng khung đã duyệt
    M = lambda n: Image.open(D / f"goc/{n}.webp").convert("RGB"); a = np.asarray(M("l4lua")).astype("f4"); luu(Image.fromarray(np.clip((a - 9) * 1.04, 0, 255).astype("u1")), "c4-lua", 84); luu(M("l4nen"), "c4-nen", 80)
    k = np.asarray(M("l6khi")).astype("f4"); k = np.clip((k - 10) * 1.05, 0, 255).astype("u1"); O = {"phut-1": (0, 110, 545, 300), "phut-2": (545, 110, 1045, 300), "phut-3": (1045, 110, 1536, 300), "khac-1": (0, 400, 560, 560), "khac-2": (560, 400, 1000, 560), "khac-3": (1000, 400, 1536, 560), "tia-1": (60, 620, 480, 920), "tia-2": (520, 620, 850, 920), "tia-3": (850, 620, 1140, 920), "khoi": (1180, 620, 1536, 920)}
    for n, (x0, y0, x1, y1) in O.items(): p = Image.fromarray(k[y0:y1, x0:x1]); q = p.convert("L").point(lambda v: 255 * (v > 24)).getbbox(); luu(p.crop((max(0, q[0] - 6), max(0, q[1] - 6), q[2] + 6, q[3] + 6)), f"c6-{n}", 84)
    g = np.asarray(M("b2-6")).astype("f4"); w = lay(M("l6than")); q = np.array(w).astype("f4"); m = (q[..., 3] > 250) & (np.mgrid[:887, :1774][1] < 900); s = [(g[..., c][m].mean() / q[..., c][m].mean()) for c in range(3)]; print("kéo màu", [round(float(x), 2) for x in s])
    for i, t in ((w, "than"), (lay(M("l6voi")), "voi")): q = np.array(i).astype("f4"); q[..., 3] *= ~((q[..., 1] > q[..., 0] + 4) & (q[..., 1] > q[..., 2] - 2)); q[..., :3] = np.clip(q[..., :3] * s, 0, 255); luu(Image.fromarray(q.astype("u1")), f"c6-{t}")
    luu(lay(Image.open(G / "p3-2-roi.webp").convert("RGB")), "c4-tau")
if __name__ == "__main__":
    o = manh(); vong(); sao(); gpt(); (X / "manh.json").write_text(json.dumps(dict(khung=[1536, 1024], c4=o), ensure_ascii=False, indent=1), "utf8"); assert len(o) >= 8, len(o); print(json.dumps(o))
