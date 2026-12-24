"""ART-68: hai bản khối nhìn đúng khung lúc người chơi đứng ở cửa khí. python -B -X utf8 khoi_o_cua.py
Nền là ảnh chụp game của Tech Lead: tâm khung (-5,2; 35,8), người ở (0; 36). Đồ L2 trong file cảnh neo ở (0; 36), parallax 0,85, nên dời 0,15 lần đoạn camera lệch."""
import khoi_ben as K
from khoi_ben import *
K.CX, K.CZ = -5.2, 35.8; DOI = np.array((.15 * (K.CX - 0), .15 * (K.CZ - 36), 0)); F = lambda s: ImageFont.truetype("C:/Windows/Fonts/segoeuib.ttf", s)
nen = Image.open(D / "nen-cua-khi-game.png").convert("RGBA")
def lop(ks, dv, noi=()):
    t = To(); [t.mat(P + dv, m, True, .02 if k in noi else 0) for k in ks for P, m in k.m]; m = (t.z > -1e8).astype(np.float32); f = lambda a: a.reshape(H, S, W, S, -1).mean((1, 3)); al = f(m); return Image.fromarray(np.uint8(np.dstack([f(t.a * m[..., None]) / np.maximum(al, 1e-6), al * 255])))
def thay(k):
    """Phần trăm khung bao của cụm nằm trong màn."""
    q = np.array([K.sx(*(p + DOI)) for P, _ in k.m for p in P]) / S; a, b = q.min(0), q.max(0); c = np.clip(np.minimum(b, (W, H)) - np.maximum(a, 0), 0, None); return c.prod() / (b - a).prod()
for ten, ham, td in (("khoi-ben-1-o-cua", pa1, "Phương án 1, lúc đứng ở cửa khí"), ("khoi-ben-2-o-cua", pa2, "Phương án 2, lúc đứng ở cửa khí")):
    c, n = ham(); f, o, vong, tram, cu = phu(); noi = [noi_(loai, *pq) for _, _, loai, pq in n]; im = nen.copy(); im.alpha_composite(lop([f, vong, *c.values(), *noi], DOI, [vong, *noi])); im.alpha_composite(lop([cu], np.zeros(3))); im.alpha_composite(lop(tram, np.zeros(3))); d = ImageDraw.Draw(im)
    a, b = (v / S for v in K.sx(0, 36, 0)); d.ellipse((a - .4 * U, b - .4 * U * R, a + .4 * U, b + .4 * U * R), outline="white", width=3); v = Image.open(D / "mon/viet.png").convert("RGBA"); v = v.resize((round(v.width * U / v.height), round(U)), Image.LANCZOS); im.alpha_composite(v, (round(a - v.width / 2), round(b - v.height * .96 - 5)))
    for k in c.values():
        if thay(k) < .12: continue
        q = np.array([K.sx(*(p + DOI)) for P, _ in k.m for p in P]) / S; x, y = np.clip(q[:, 0], 0, W).mean(), max(12, np.clip(q[:, 1], 0, H).min() - 14); w = d.textlength(k.ten, font=F(22)); x = min(max(x, w / 2 + 14), W - w / 2 - 14); d.rounded_rectangle((x - w / 2 - 9, y - 4, x + w / 2 + 9, y + 31), 6, fill=(20, 20, 24, 230)); d.text((x, y), k.ten, font=F(22), fill="white", anchor="ma")
    d.text((W - 20, H - 44), td, font=F(26), fill="white", anchor="ra", stroke_width=3, stroke_fill="#10131F"); im.convert("RGB").save(D / f"{ten}.png"); print(ten, {k.ten: f"{thay(k):.0%}" for k in c.values()})
