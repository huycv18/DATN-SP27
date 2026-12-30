"""Phác chỗ bơm Oxy trong Cửa khí (GD-211). goc/bom.png: GPT vẽ trạm bơm vào ảnh phòng, cột kính để rỗng. Mức dâng, ống và người đặt bằng code.
python -B -X utf8 bom.py <thư mục ảnh chụp game> -> to-bom.png, bom-thu.webp"""
import sys, math, pathlib
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
D = pathlib.Path(__file__).resolve().parent; WEB = D.parents[2] / "projects/game-moi/greybox-web"; A = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None
def F(c, d=500): f = ImageFont.truetype(str(WEB / "phong/montserrat.woff"), c); f.set_variation_by_axes([d]); return f
G = Image.open(D / "goc/bom.png").convert("RGBA"); NG = Image.open(WEB / "anh/ui/tranh/dung-viet.webp").convert("RGBA"); X0, X1, TREN, DAY, RY = 611, 733, 768, 938, 20; K = 3
def bez(P, n=60): P = [np.array(p, float) for p in P]; return [tuple(sum(c * p for c, p in zip(((1 - t) ** 3, 3 * t * (1 - t) ** 2, 3 * t * t * (1 - t), t ** 3), P))) for t in np.linspace(0, 1, n)]
def ve(m, t=0., bom=True):      # m: mức 0 tới 1. t: giây
    o = G.copy(); y = DAY - (DAY - TREN) * m
    if m > 0:
        L = Image.new("RGBA", (o.width * K // 2, o.height * K // 2)); k = K / 2; d = ImageDraw.Draw(L); q = lambda *v: [c * k for c in v]
        d.rectangle(q(X0, y, X1, DAY), fill=(70, 205, 226, 215)); d.ellipse(q(X0, DAY - RY, X1, DAY + RY), fill=(44, 158, 190, 225)); d.rectangle(q(X0, y, X0 + 26, DAY), fill=(150, 240, 246, 120)); d.rectangle(q(X1 - 22, y, X1, DAY), fill=(30, 110, 156, 110)); d.ellipse(q(X0, y - RY, X1, y + RY), fill=(176, 246, 250, 240), outline=(230, 255, 255, 255), width=3)
        for n in range(9): h = ((n * .37 + t * (.5 + n % 3 * .22)) % 1); bx, by = X0 + 16 + (n * 47) % (X1 - X0 - 32), DAY - 4 - h * (DAY - y - 10); r = 3 + n % 3 * 1.8; (by > y + 8) and d.ellipse(q(bx - r, by - r, bx + r, by + r), outline=(235, 255, 255, 220), width=3)
        L = L.resize(o.size, Image.LANCZOS); h = Image.new("RGBA", o.size, (98, 221, 235, 0)); g = Image.new("L", o.size); ImageDraw.Draw(g).rectangle((X0 - 20, y - 20, X1 + 20, DAY + 30), fill=int(90 * m)); h.putalpha(g.filter(ImageFilter.GaussianBlur(28))); o.alpha_composite(h)
        kinh = np.asarray(G.convert("RGB").crop((X0 - 4, TREN - 40, X1 + 4, DAY + 24))).astype(float); o.alpha_composite(L); v = np.asarray(o.convert("RGB")).copy(); c = v[TREN - 40:DAY + 24, X0 - 4:X1 + 4].astype(float); sang = np.clip((kinh.mean(2) - 105) / 90, 0, 1)[..., None]; v[TREN - 40:DAY + 24, X0 - 4:X1 + 4] = (c + (255 - c) * sang * .8).astype("uint8"); o = Image.fromarray(v).convert("RGBA")      # vệt sáng và vạch chia trên kính nằm trước nước
    n = NG.resize((round(NG.width * 262 / NG.height), 262), Image.LANCZOS); o.alpha_composite(n, (392, 668))
    if bom:
        L = Image.new("RGBA", (o.width * 2, o.height * 2)); d = ImageDraw.Draw(L); w = 3 * math.sin(t * 9); P = bez([(566, 1012), (520, 1010 + w), (424, 930 - w), (430, 776)]); P = [(x * 2, y * 2) for x, y in P]; d.line(P, fill="#141531", width=34, joint="curve"); d.line(P, fill="#F1DFC4", width=22, joint="curve"); d.ellipse((P[-1][0] - 20, P[-1][1] - 20, P[-1][0] + 20, P[-1][1] + 20), fill="#F26B1D", outline="#141531", width=6)
        for a, b in list(zip(P, P[1:]))[2:-2:3]: nx, ny = b[1] - a[1], a[0] - b[0]; s = 11 / max(1, math.hypot(nx, ny)); d.line((a[0] - nx * s, a[1] - ny * s, a[0] + nx * s, a[1] + ny * s), fill="#B79C80", width=4)
        o.alpha_composite(L.resize(o.size, Image.LANCZOS))
    return o.convert("RGB")
CAN = (330, 560, 1090, 1240)
def dien_thoai(m):      # khung thử: máy quay lại gần 1,6 lần, ô nhiệm vụ gập, nút lớn Giữ để bơm
    h = Image.open(A / "ck2-dt.png").convert("RGB"); o = Image.new("RGB", h.size, "#0D0B22"); r = ve(m).crop((60, 0, 1185, 1327)); k = .62; r = r.resize((round(r.width * k), round(r.height * k)), Image.LANCZOS); mk = Image.new("L", r.size); ImageDraw.Draw(mk).rectangle((60, 0, r.width - 60, r.height), fill=255); o.paste(r, (330, -262), mk.filter(ImageFilter.GaussianBlur(28)))
    for b in ((70, 8, 218, 162), (1276, 22, 1438, 74)): o.paste(h.crop(b), b[:2])
    b = (1165, 92, 1435, 206); n = h.crop(b); d = ImageDraw.Draw(n); d.rounded_rectangle((26, 24, 244, 90), 6, fill="#F26B1D"); d.text((135, 44), "Giữ để bơm", "#1D2045", F(31, 700), anchor="mm"); d.rounded_rectangle((34, 68, 236, 86), 8, fill="#1D2045"); m > 0 and d.rounded_rectangle((37, 71, 37 + 196 * m, 83), 6, fill="#62DDEB"); o.paste(n.resize((324, 137), Image.LANCZOS), (1130, 330)); return o
if __name__ == "__main__":
    K_ = [ve(min(1, max(0, (n / 15 - .4) / 2)), n / 15, True).crop(CAN).resize((570, 510), Image.LANCZOS) for n in range(48)]; K_[0].save(D / "bom-thu.webp", save_all=True, append_images=K_[1:], duration=67, loop=0, quality=82)
    o = Image.new("RGB", (1540, 1130), "#ECEAF0"); d = ImageDraw.Draw(o); d.text((20, 12), "Chỗ bơm Oxy trong Cửa khí", "#1D2045", F(38, 700))
    for j, (m, t) in enumerate(((0, "Vừa về: cạn"), (.35, "Giữ nút, 0,7 giây"), (.7, "1,4 giây"), (1, "2 giây: đầy"))): x = 20 + j * 380; o.paste(ve(m, m * 2, True).crop((370, 600, 850, 1200)).resize((360, 450), Image.LANCZOS), (x, 104)); d.text((x, 70), t, "#5A5D80", F(24))
    d.text((20, 568), "Trên iPhone, 750 x 260: máy quay lại gần, thanh trên nút dâng cùng cột kính", "#5A5D80", F(24)); o.paste(dien_thoai(.7), (20, 602)); o.save(D / "to-bom.png")
