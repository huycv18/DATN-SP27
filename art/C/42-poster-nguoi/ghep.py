"""Bốn poster chọn nhân vật (GD-201): người lấy nguyên hình bay đã duyệt, chỉ nền là GPT vẽ (goc/nen-*.png).
python -B -X utf8 ghep.py -> to-phac.png (bản phác trình Lead)"""
import sys, pathlib
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
D = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(D.parent / "17-demo-web")); from nguoi_moi import tach
T = D.parent / "16-concept-art-v2/nhan-vat/chinh"; PHONG = D.parents[2] / "projects/game-moi/greybox-web/phong/montserrat.woff"; W, H = 1024, 1536
# hinh, cao: chiều cao cả người tính bằng px trên poster. mat: tâm đầu trên hình đã cắt sát (tỉ lệ). dat: tâm đầu nằm ở đâu trên poster. xoay: độ
NG = {"viet": dict(ten="Việt", mau="#F26B1D", hinh="gen/viet-ngoai-v5", cao=1740, mat=(.57, .06), dat=(555, 340), xoay=0), "niamh": dict(ten="Niamh", mau="#D6309B", hinh="gen/niamh-ngoai-bay-2", cao=1800, mat=(.5, .07), dat=(500, 350), xoay=0),
      "jonas": dict(ten="Jonas", mau="#1FB5D6", hinh="bay-jonas-v2", cao=1240, mat=(.59, .09), dat=(570, 385), xoay=0), "mei": dict(ten="Mei", mau="#D8E21F", hinh="bay-mei-v4", cao=1500, mat=(.52, .08), dat=(490, 385), xoay=0)}
rgb = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], float)
def poster(k):
    n = NG[k]; o = Image.open(D / f"goc/nen-{k}.png").convert("RGB").resize((W, H), Image.LANCZOS).convert("RGBA"); a = tach(Image.open(T / f"{n['hinh']}.png")); a = a.crop(a.getbbox()); s = n["cao"] / a.height
    a = a.convert("RGBa").resize((round(a.width * s), n["cao"]), Image.LANCZOS).rotate(n["xoay"], Image.BICUBIC).convert("RGBA"); L = Image.new("RGBA", (W, H)); L.paste(a, (round(n["dat"][0] - n["mat"][0] * a.width), round(n["dat"][1] - n["mat"][1] * a.height)))
    p = np.asarray(L).astype(float); al = p[..., 3] / 255; m = rgb(n["mau"]); mo = lambda v, r: np.asarray(Image.fromarray((v * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(r))).astype(float) / 255
    ven = np.clip(1 - mo(al, 5), 0, 1) * al * 1.1; y = np.linspace(0, 1, H)[:, None]; p[..., :3] += (m - p[..., :3]) * np.clip(ven, 0, .5)[..., None]      # viền sáng theo màu người
    p[..., :3] *= (1 - (.5 * np.clip((y - .3) / .55, 0, 1)))[..., None] * np.array([1, 1, 1.0]); L = Image.fromarray(p.clip(0, 255).astype("uint8"), "RGBA")
    q = np.asarray(o).astype(float).copy(); q[..., :3] += (m * .55 + 110 - q[..., :3]) * (mo(al, 46) * .5)[..., None]; o = Image.fromarray(q.clip(0, 255).astype("uint8"), "RGBA"); o.alpha_composite(L)      # quầng sáng sau lưng
    t = np.clip((y - .68) / .2, 0, 1); t = t * t * (3 - 2 * t) * .96; q = np.asarray(o.convert("RGB")).astype(float); q += (np.array([10, 12, 34]) - q) * t[..., None]; return Image.fromarray(q.clip(0, 255).astype("uint8"))
if __name__ == "__main__":
    def F(c, d): f = ImageFont.truetype(str(PHONG), c); f.set_variation_by_axes([d]); return f
    A = {k: poster(k) for k in NG}
    o = Image.new("RGB", (2060, 1190), "#0A0C22"); d = ImageDraw.Draw(o); x = 20
    for k, i in A.items(): o.paste(i.resize((490, 735), Image.LANCZOS), (x, 20)); d.text((x + 245, 700), NG[k]["ten"], "#F3EFE6", F(40, 700), anchor="mm"); x += 510
    d.text((20, 800), "Cỡ nhỏ 160 px và 110 px ngang", "#B0B0CC", F(24, 500)); x = 20
    for w in (160, 110):
        for i in A.values(): o.paste(i.resize((w, w * 3 // 2), Image.LANCZOS), (x, 850)); x += w + 20
        x += 60
    o.save(D / "to-phac.png")
