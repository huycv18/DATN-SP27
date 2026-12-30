"""Ba phương án icon bản web (GD-191). Nền và vật do GPT vẽ (gpt/*.png), nhân vật phương án C cắt nguyên từ tranh Việt đã duyệt, không vẽ lại.
python -B -X utf8 ghep.py -> icon-a.png, icon-b.png, icon-c.png (1024), so-icon.png"""
import pathlib
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from scipy.ndimage import binary_erosion, label
D = pathlib.Path(__file__).resolve().parent; GOC = D.parents[2]; N = 1024
goc = lambda t: Image.open(D / f"gpt/{t}.png").convert("RGB")
def thu(i, k):      # thu hình về giữa, mép tan vào nền chàm
    m = round(N * k); i = i.resize((m, m), Image.LANCZOS); a = Image.new("L", (m, m), 0); r = 40; a.paste(255, (r, r, m - r, m - r)); o = Image.new("RGB", (N, N), i.getpixel((60, 60))); o.paste(i, ((N - m) // 2,) * 2, a.filter(ImageFilter.GaussianBlur(r / 2))); return o
def gan(i, k): w, h = i.size; m = round(w / k); x = (w - m) // 2; return i.crop((x, h - m, x + m, h)).resize((N, N), Image.LANCZOS)      # phóng vào, giữ mép dưới
def viet():      # bỏ nền trắng quanh nét mực và luồng jetpack
    i = Image.open(D.parent / "16-concept-art-v2/nhan-vat/chinh/gen/viet-ngoai-v5.png").convert("RGB"); c = np.asarray(i, "f4"); sang = c.min(2) > 150; v, _ = label(sang); m = v != v[5, 5]; q = Image.new("L", i.size, 255); k = i.width / 800
    ImageDraw.Draw(q).polygon([(x * k, y * k) for x, y in ((80, 509), (238, 509), (250, 550), (253, 790), (80, 790))], fill=0); m &= np.asarray(q) > 0; v, n = label(m); m = v == 1 + np.argmax(np.bincount(v.ravel())[1:]); m = binary_erosion(m, iterations=2)
    a = Image.fromarray((m * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(.8)); i.putalpha(a); return i.crop(a.getbbox())
def c():
    o = thu(goc("c"), .88); v = viet(); h = round(N * .8); v = v.convert("RGBa").resize((round(v.width * h / v.height), h), Image.LANCZOS).convert("RGBA"); x, y = (N - v.width) // 2 - 6, (N - h) // 2; vien = Image.new("RGBA", o.size); vien.paste(Image.new("RGBA", v.size, "#0E1030"), (x, y), v); vien.putalpha(vien.getchannel("A").filter(ImageFilter.MaxFilter(13))); o.paste(vien, (0, 0), vien); o.paste(v, (x, y), v); return o
def bo(i, k): t = i.resize((k * 4, k * 4), Image.LANCZOS); a = Image.new("L", t.size, 0); ImageDraw.Draw(a).rounded_rectangle((0, 0, k * 4 - 1, k * 4 - 1), k * 4 * .225, fill=255); t.putalpha(a); return t.convert("RGBa").resize((k, k), Image.LANCZOS).convert("RGBA")
if __name__ == "__main__":
    I = dict(a=gan(goc("a"), 1.14), b=goc("b").resize((N, N), Image.LANCZOS), c=c()); [i.save(D / f"icon-{k}.png") for k, i in I.items()]
    F = lambda n, d=600: (lambda f: (f.set_variation_by_axes([d]), f)[1])(ImageFont.truetype(str(GOC / "projects/game-moi/greybox-web/phong/montserrat.woff"), n)); o = Image.new("RGB", (1800, 1010), "#ECEAF0"); d = ImageDraw.Draw(o)
    for n, (k, t) in enumerate((("a", "A. Mũ phi hành gia"), ("b", "B. Chữ N từ logo"), ("c", "C. Việt trước trạm vỡ"))):
        x = 40 + n * 590; d.text((x, 24), t, "#1D2045", F(30, 700)); o.paste(I[k].resize((540, 540), Image.LANCZOS), (x, 80)); u = x
        for s, y in ((180, 700), (60, 760), (32, 774)): (lambda j: o.paste(j, (u, y), j))(bo(I[k], s) if s == 180 else I[k].resize((s, s), Image.LANCZOS).convert("RGBA")); d.text((u, 895), f"{s} px", "#5A5870", F(17)); u += s + 40
        d.rectangle((x + 395, 690, x + 540, 880), fill="#1B1B24"); [o.paste(I[k].resize((s, s), Image.LANCZOS), (x + 395 + q, y)) for s, q, y in ((60, 42, 710), (32, 56, 810))]
    d.text((40, 950), "Cỡ 180 bo góc như trên iPhone. Bên phải là cỡ 60 và 32 trên nền tối.", "#5A5870", F(18)); o.save(D / "so-icon.png")
