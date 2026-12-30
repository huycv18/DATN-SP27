"""Bốn poster chọn nhân vật (GD-201): người lấy nguyên hình bay đã duyệt, chỉ nền là GPT vẽ (goc/nen-*.png).
python -B -X utf8 ghep.py -> xuat/menu-poster-*.webp (vào greybox-web/anh/menu/), to-poster.png. to-phac.png là bản Lead duyệt 2026-12-30"""
import sys, pathlib
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
D = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(D.parent / "17-demo-web")); from nguoi_moi import tach
from scipy import ndimage as nd
T = D.parent / "16-concept-art-v2/nhan-vat/chinh"; PHONG = D.parents[2] / "projects/game-moi/greybox-web/phong/montserrat.woff"; W, H = 1024, 1536
# hinh, cao: chiều cao cả người tính bằng px trên poster. mat: tâm đầu trên hình đã cắt sát (tỉ lệ). dat: tâm đầu nằm ở đâu trên poster
NG = {"viet": dict(ten="Việt", mau="#F26B1D", hinh="gen/viet-ngoai-v5", cao=1740, mat=(.57, .06), dat=(555, 340)), "niamh": dict(ten="Niamh", mau="#D6309B", hinh="gen/niamh-ngoai-bay-2", cao=1800, mat=(.5, .07), dat=(500, 350)),
      "jonas": dict(ten="Jonas", mau="#1FB5D6", hinh="bay-jonas-v2", cao=1240, mat=(.59, .09), dat=(570, 385)), "mei": dict(ten="Mei", mau="#D8E21F", hinh="bay-mei-v4", cao=1500, mat=(.52, .08), dat=(490, 385))}
rgb = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], float)
def lua(a):      # vùng lửa phản lực trên hình đã cắt sát: mảng sáng ngả xanh nằm dưới vòi, không tính bóng trên đồ
    c = np.asarray(a).astype(int); r = (c[..., :3].mean(2) > 140) & (c[..., 3] > 200); L, n = nd.label(r); s = np.bincount(L.ravel()); m = np.zeros(r.shape, bool)
    for i in range(1, n + 1):
        if s[i] > 1500 and nd.center_of_mass(L == i)[0] > a.height * .4 and c[L == i][:, 2].mean() > 232 and c[L == i][:, 2].mean() - c[L == i][:, 0].mean() > 3: m |= L == i
    assert m.sum() > 10000; return nd.binary_dilation(nd.binary_closing(m, iterations=3), iterations=3) & ((c[..., :3].mean(2) > 105) | (c[..., 3] < 200))
def poster(k):
    n = NG[k]; o = Image.open(D / f"goc/nen-{k}.png").convert("RGB").resize((W, H), Image.LANCZOS).convert("RGBA"); a = tach(Image.open(T / f"{n['hinh']}.png")); a = a.crop(a.getbbox()); s = n["cao"] / a.height; m = lua(a); p = np.array(a); g = p[..., :3].mean(2); lu = np.dstack([g, np.zeros_like(g), np.zeros_like(g), m * 255.]).astype("uint8"); p[m, 3] = 0; hai = [Image.fromarray(p, "RGBA"), Image.fromarray(lu, "RGBA")]
    a, lu = (a.convert("RGBa").resize((round(a.width * s), n["cao"]), Image.LANCZOS).convert("RGBA") for a in hai); L, U = Image.new("RGBA", (W, H)), Image.new("RGBA", (W, H)); vt = (round(n["dat"][0] - n["mat"][0] * a.width), round(n["dat"][1] - n["mat"][1] * a.height)); L.paste(a, vt); U.paste(lu, vt)
    p = np.asarray(L).astype(float); al = p[..., 3] / 255; m = rgb(n["mau"]); mo = lambda v, r: np.asarray(Image.fromarray((v * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(r))).astype(float) / 255
    ven = np.clip(1 - mo(al, 5), 0, 1) * al * 1.1; y = np.linspace(0, 1, H)[:, None]; p[..., :3] += (m - p[..., :3]) * np.clip(ven, 0, .5)[..., None]      # viền sáng theo màu người
    p[..., :3] *= 1 - np.clip((y - .4) / .45, 0, 1)[..., None] * np.array([.58, .52, .36]); L = Image.fromarray(p.clip(0, 255).astype("uint8"), "RGBA")
    q = np.asarray(o).astype(float).copy(); q[..., :3] += (m * .55 + 110 - q[..., :3]) * (mo(al, 46) * .5)[..., None]; o = Image.fromarray(q.clip(0, 255).astype("uint8"), "RGBA")      # quầng sáng sau lưng
    u = np.asarray(U).astype(float); ul = u[..., 3] / 255; vy = np.nonzero(ul.max(1) > .5)[0]; dau = vy[0]; tan = 1 - np.clip((y * H - dau) / (min(vy[-1], H * .8) - dau), 0, 1) ** 1.6      # lửa: cộng sáng, đậm ở vòi, tan dần xuống dưới, cùng một kiểu cho cả bốn
    loi = np.clip((u[..., 0] - 205) / 45, 0, 1)[..., None]; mau = (m * .45 + 255 * .55) * (1 - loi) + 255 * loi; manh = np.maximum(mo(ul, 3), .55 * mo(ul, 22))[..., None] * tan[..., None]; q = np.asarray(o.convert("RGB")).astype(float); q = 255 - (255 - q) * (1 - mau / 255 * manh * .92); o = Image.fromarray(q.clip(0, 255).astype("uint8")).convert("RGBA"); o.alpha_composite(L)
    t = np.clip((y - .68) / .2, 0, 1); t = t * t * (3 - 2 * t) * .96; q = np.asarray(o.convert("RGB")).astype(float); q += (np.array([10, 12, 34]) - q) * t[..., None]; return Image.fromarray(q.clip(0, 255).astype("uint8"))
if __name__ == "__main__":
    def F(c, d): f = ImageFont.truetype(str(PHONG), c); f.set_variation_by_axes([d]); return f
    (D / "xuat").mkdir(exist_ok=True)
    for k in NG:
        i = poster(k)
        for ten, co, q in (("", (560, 840), 90), ("-nhe", (300, 450), 88)): i.resize(co, Image.LANCZOS).save(D / f"xuat/menu-poster-{k}{ten}.webp", quality=q, method=6, use_sharp_yuv=True)
    A = {k: Image.open(D / f"xuat/menu-poster-{k}.webp").convert("RGB") for k in NG}; print({k: (D / f"xuat/menu-poster-{k}.webp").stat().st_size // 1024 for k in NG}, "KB")
    o = Image.new("RGB", (2360, 1190), "#0A0C22"); d = ImageDraw.Draw(o); x = 20
    for k, i in A.items(): o.paste(i, (x, 20)); d.text((x + 280, 780), NG[k]["ten"], "#F3EFE6", F(44, 700), anchor="mm"); x += 580
    x = 20
    for w in (160, 110):
        for i in A.values(): o.paste(i.resize((w, w * 3 // 2), Image.LANCZOS), (x, 900)); x += w + 20
        x += 60
    o.save(D / "to-poster.png")
