"""Phác cổng về trạm (GD-208). goc/dong.png, goc/mo.png: GPT vẽ trên tranh bến theo khung dựng bằng code, 1254 px ứng 1024 px của tranh canh-ben/cua.png (94,7 px một u).
python -B -X utf8 ghep.py <thư mục ảnh chụp game> -> to-cong.png"""
import sys, json, pathlib
D = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(D.parent / "32-ui-dien-thoai"))
import numpy as np, manh, ve
from manh import T, KHOI, NAVY, NGA, MUC, CHU, CAM
from PIL import Image, ImageDraw, ImageFont, ImageFilter
ve.S = manh.K = 4; A = pathlib.Path(sys.argv[1]); q = 1254 / 1024; P = D.parents[2] / "projects/game-moi/greybox-web/phong/montserrat.woff"
def F(c, d=500): f = ImageFont.truetype(str(P), c); f.set_variation_by_axes([d]); return f
CHAN = (412 * q, 440 * q)      # giữa chân cổng trên hình GPT
VIEN = [(262, 560), (255, 420), (268, 300), (325, 175), (438, 105), (450, 50), (500, 45), (520, 60), (565, 18), (640, 60), (700, 135), (702, 400), (560, 520), (372, 610), (308, 666), (256, 636)]
def cong(ten):      # tách riêng cổng, kèm quầng sáng hắt ra sàn ở bản mở
    i = Image.open(D / f"goc/{ten}.png").convert("RGBA"); m = Image.new("L", i.size); ImageDraw.Draw(m).polygon(VIEN, fill=255); m = m.filter(ImageFilter.GaussianBlur(1.5))
    if ten == "mo": s = Image.new("L", i.size); ImageDraw.Draw(s).polygon([(372, 600), (640, 420), (900, 600), (640, 770)], fill=215); m = Image.fromarray(np.maximum(np.asarray(m), np.asarray(s.filter(ImageFilter.GaussianBlur(45))) * (np.asarray(i.convert("RGB")).astype(float) @ [.5, .4, -.35] > 45)).astype("uint8"))
    i.putalpha(m); return i
def dat(o, ten, x, y, u, toi=.82):      # u: px của một u theo chiều ngang trên màn (67 px ở tranh bến)
    i = cong(ten); k = u / (67 * q); r = np.asarray(i).astype(float); r[..., :3] *= toi; i = Image.fromarray(r.astype("uint8"), "RGBA").convert("RGBa").resize((round(i.width * k), round(i.height * k)), Image.LANCZOS).convert("RGBA"); o.alpha_composite(i, (round(x - CHAN[0] * k), max(0, round(y - CHAN[1] * k)))) if y - CHAN[1] * k >= 0 else o.alpha_composite(i.crop((0, round(CHAN[1] * k - y), *i.size)), (round(x - CHAN[0] * k), 0))
def dau(mau, goc):      # dấu chỉ hướng: miếng vải tròn góc có mũi liền thân, bên trong là hình cổng
    s = T(-60, -60, 60, 60, 7); c, n = np.cos(np.radians(goc)), np.sin(np.radians(goc)); o = s.hop(-25, -25, 25, 25, 12, .5); d = np.minimum(o, s.da_giac([(20 * c - 15 * n, 20 * n + 15 * c), (52 * c, 52 * n), (20 * c + 15 * n, 20 * n - 15 * c)]) - 1.2)
    s.phu(s.aa(d - 5.5), KHOI); s.phu(s.aa(d - 3), mau); s.vai(o - 0, NAVY, "#10143A"); G = [(-14, 15), (-14, -5), (-7, -15), (7, -15), (14, -5), (14, 15)]; g = s.da_giac(G); s.phu(s.aa(g), NGA); s.phu(s.aa(g + 4.5), mau); s.phu(s.aa(np.abs(s.X) - .9) * s.aa(g + 4.5), KHOI); return s.xong()
if __name__ == "__main__":
    J = json.loads((A / "cong.json").read_text()); W = 1500; o = Image.new("RGB", (W + 40, 2870), "#ECEAF0"); d = ImageDraw.Draw(o); chu = lambda y, t, c=30, w=700, x=20: d.text((x, y), t, "#1D2045" if w == 700 else "#5A5D80", F(c, w)); chu(12, "Phác cổng về trạm", 38)
    chu(66, "Đóng: người còn ở xa", 24, 500); chu(66, "Mở: người vào trong 7 u, ánh vàng đổ ra sàn", 24, 500, 780)
    for j, t in enumerate(("dong", "mo")): o.paste(Image.open(D / f"goc/{t}.png").convert("RGB").crop((0, 0, 1254, 1000)).resize((740, 590), Image.LANCZOS), (20 + j * 760, 100))
    chu(712, "Trên iPhone, 750 x 260, cách cổng 4 m: máy quay lùi ra và lệch về phía cổng, ô nhiệm vụ gập lại", 24, 500); h = Image.open(A / "cong-dt-hud.png").convert("RGBA"); g = h.copy(); (x, y), (x1, _), _ = J["dt"]; k = .6164; dat(g, "mo", x * k, y, (x1 - x) * k)
    for b in ((700, 0, 812, 104), (484, 0, 690, 96)): g.paste(h.crop(b), b[:2])
    o.paste(g.convert("RGB"), (20, 746)); chu(1282, "Cùng máy, cách cổng 14 m: cổng còn ngoài màn, dấu chỉ hướng dẫn về", 24, 500); g = Image.open(A / "xa-22.png").convert("RGBA"); i = dau(CAM, 214).resize((160, 160), Image.LANCZOS); g.alpha_composite(i, (536, 166)); o.paste(g.convert("RGB"), (20, 1316))
    chu(1852, "Máy tính 1920 x 1080, cách cổng 4 m", 24, 500); g = Image.open(A / "cong-pc-hud.png").convert("RGBA"); (x, y), (x1, _), _ = J["pc"]; dat(g, "mo", x, y, x1 - x); o.paste(g.convert("RGB").resize((1120, 630), Image.LANCZOS), (20, 1886))
    chu(1852, "Dấu chỉ hướng, theo mức Oxy", 24, 500, 1165)
    for j, (c, t) in enumerate(((CAM, "còn một nửa"), ("#FFD84A", "còn 25%"), ("#FF6B6B", "còn 10%"))): i = dau(c, 214).resize((196, 196), Image.LANCZOS); q2 = Image.new("RGBA", (355, 196), "#3A3560"); q2.alpha_composite(i, (0, 0)); o.paste(q2.convert("RGB"), (1165, 1890 + j * 208)); d.text((1345, 1972 + j * 208), t, "#F3EFE6", F(24, 600))
    o.crop((0, 0, W + 40, 2540)).save(D / "to-cong.png")
