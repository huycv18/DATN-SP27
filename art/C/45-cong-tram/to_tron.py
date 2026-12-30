"""Tờ phác cửa tròn và đèn dẫn (GD-208, lượt 2). python -B -X utf8 to_tron.py <thư mục ảnh chụp> -> to-tron.png"""
import sys, json, pathlib
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
D = pathlib.Path(__file__).resolve().parent; A = pathlib.Path(sys.argv[1]); sys.path.insert(0, str(D)); sys.path.insert(0, str(D.parent / "47-phim-mo-dau"))
from tron import ve, CX, CY, RX, RY, WEB
from lop import vat
from ghep import F
DEN = vat(Image.open(D / "goc/den-dan.png")); J = json.loads((A / "tr.json").read_text())
HUD = {"dt": [(60, 8, 482, 96), (492, 10, 684, 90), (706, 6, 806, 106), (1174, 14, 1274, 114), (1286, 8, 1478, 146), (66, 226, 300, 462), (446, 376, 922, 486), (508, 350, 550, 380), (930, 350, 1054, 474), (1058, 246, 1190, 360), (1200, 228, 1434, 462)], "pc": [(90, 470, 470, 1070), (740, 890, 1180, 1060), (1510, 35, 1840, 280)]}
def quang(o, x, y, r, k, mau=(255, 176, 70)): yy, xx = np.ogrid[:o.height, :o.width]; m = np.clip(1 - np.hypot((xx - x) / r, (yy - y) / (r * .72)), 0, 1)[..., None] ** 1.6 * k; a = np.asarray(o.convert("RGB")).astype(float); return Image.fromarray((255 - (255 - a) * (1 - np.array(mau) / 255 * m)).astype("uint8")).convert("RGBA")
def canh(khoa, mo, nhac, toi, gap=1):
    q = J[khoa]; goc = Image.open(A / f"tr-{khoa}.png").convert("RGBA"); o = goc.copy(); u = q["u"]; may = khoa[:2]
    den = [d for d in q["den"] if -60 < d[2] < o.width + 60 and -60 < d[3] < o.height + 60]; tren_san = lambda d: d[0] > -1 and d[1] > 31.6
    for x in (-5.6, -.4):      # dây cáp căng giữa các đèn ngoài sàn
        P = [(d[2], d[3]) for d in sorted((d for d in q["den"] if d[0] == x and not tren_san(d)), key=lambda d: d[1])]; L = Image.new("RGBA", (o.width * 2, o.height * 2)); d2 = ImageDraw.Draw(L); P = [(a * 2, b * 2) for a, b in P]; k = u / 51
        for c, w in (("#141531", 15), ("#5B5E7C", 10), ("#8E91AE", 4)): d2.line(P, fill=c, width=round(w * k))
        o.alpha_composite(L.resize(o.size, Image.LANCZOS))
    for d in sorted(den, key=lambda d: d[3]):
        pha = (d[1] * .16) % 1; sang = pha > .52; san = tren_san(d); i = DEN[(0 if sang else 1) if san else (2 if sang else 3)]; w = u * (.95 if san else 1.05); i = i.resize((round(w), round(i.height * w / i.width)), Image.LANCZOS)
        if san: b = Image.new("L", o.size); ImageDraw.Draw(b).ellipse((d[2] - w * .52, d[3] - w * .28, d[2] + w * .6, d[3] + w * .46), fill=150); o.paste(Image.new("RGB", o.size, "#100C28"), (0, 0), b.filter(ImageFilter.GaussianBlur(w * .06)))
        a = np.asarray(i).astype(float).copy(); a[..., :3] *= .92 if sang else toi; o.alpha_composite(Image.fromarray(a.astype("uint8"), "RGBA"), (max(0, round(d[2] - i.width / 2)), max(0, round(d[3] - i.height / 2)))) if d[2] > i.width / 2 and d[3] > i.height / 2 else None
        if sang: o = quang(o, d[2], d[3], u * 1.25, .5)
    if nhac is not False:
        c = ve(mo, .3, nhac).convert("RGBA"); m = Image.new("L", c.size); dm = ImageDraw.Draw(m); dm.ellipse((CX - 262, CY - 190, CX + 262, CY + 194), fill=255); dm.ellipse((CX - 110, CY + 60, CX + 60, CY + 232), fill=255); m = m.filter(ImageFilter.GaussianBlur(9)); a = np.asarray(c).astype(float).copy(); s = np.clip((a[..., 0] - a[..., 2] + 20) / 110, 0, 1)[..., None]; a[..., :3] *= toi + (1 - toi) * s; c = Image.fromarray(a.astype("uint8"), "RGBA"); c.putalpha(m); k = u * 2 ** .5 / 116; c = c.resize((round(c.width * k), round(c.height * k)), Image.LANCZOS); L = Image.new("RGBA", o.size); L.paste(c, (round(q["cua"][0] - CX * k), round(q["cua"][1] - CY * k)), c); o.alpha_composite(L); o = quang(o, *q["cua"], u * 4.6, .4 * max(.4, mo))
        H = 6.5 * u; yy, xx = np.mgrid[:o.height, :o.width]; t = np.clip((q["cua"][1] - yy) / H, 0, 1); s = np.sqrt(np.clip(1 - ((xx - q["cua"][0]) / (2.4 * u)) ** 2, 0, 1)); v = ((yy < q["cua"][1] + 1.7 * u * s) * s * (1 - t) * .34)[..., None]; a = np.asarray(o.convert("RGB")).astype(float); o = Image.fromarray((255 - (255 - a) * (1 - np.array([255, 190, 96]) / 255 * v)).astype("uint8")).convert("RGBA")
    for b in HUD[may]: o.paste(goc.crop(b), b[:2])
    return o.convert("RGB")
if __name__ == "__main__":
    from ghep import dau
    o = Image.new("RGB", (1540, 3400), "#ECEAF0"); d = ImageDraw.Draw(o); chu = lambda x, y, t, c=24, w=500: d.text((x, y), t, "#1D2045" if w == 700 else "#5A5D80", F(c, w)); chu(20, 12, "Cửa tròn dưới sàn bến", 38, 700)
    for j, (m, n, t) in enumerate(((0, None, "Đóng: vành đèn chạy vòng, cột sáng"), (.5, 1.1, "Vào trong 7 u: cánh xòe ra"), (1, -.9, "Mở hẳn, người chìm xuống"))): chu(20 + j * 505, 66, t); o.paste(ve(m, .2, n).crop((420, 40, 1190, 860)).resize((490, 522), Image.LANCZOS), (20 + j * 505, 100))
    chu(20, 640, "Trên iPhone, 750 x 260, cách trạm 5 m: khung máy quay giữ nguyên, chỉ gập ô nhiệm vụ"); o.paste(canh("dt-0", .55, None, .74), (20, 674))
    chu(20, 1210, "Cách trạm 16 m: hai hàng đèn trên cáp chạy sáng dần về phía cửa"); p = canh("dt-1", 0, False, .74); o.paste(p, (20, 1244))
    chu(20, 1780, "Máy tính 1920 x 1080"); o.paste(canh("pc-0", .6, None, .62).resize((1500, 844), Image.LANCZOS), (20, 1814))
    chu(20, 2676, "Đèn dẫn mới, thay phao trắng", 30, 700); cu = Image.open(WEB / "anh/ENV-16_a.webp").convert("RGBA"); q = Image.new("RGBA", (1500, 300), "#3A3560"); cu = cu.resize((round(cu.width * 170 / cu.height), 170)); q.alpha_composite(cu, (60, 40)); x = 260
    for i, t in zip(DEN, ("chìm trong sàn, sáng", "tắt", "kẹp trên cáp, sáng", "tắt")): j = i.resize((250, round(i.height * 250 / i.width)), Image.LANCZOS); q.alpha_composite(j, (x, 130 - j.height // 2)); ImageDraw.Draw(q).text((x + 125, 262), t, "#F3EFE6", F(22), anchor="mm"); x += 305
    ImageDraw.Draw(q).text((60 + cu.width // 2, 262), "phao cũ, bỏ", "#F3EFE6", F(22), anchor="mm"); o.paste(q.convert("RGB"), (20, 2720)); chu(20, 3040, "Bốn món khác ngoài trạm cùng kiểu vẽ giấy dán cũ, đề xuất vẽ lại sau", 30, 700); q = Image.new("RGBA", (1500, 290), "#3A3560"); x = 90
    for f, t in (("ENV-26_on_a", "mốc dẫn đường"), ("ENV-27_a", "bình tiếp Oxy"), ("ENV-29_a", "tinh thể trên đế"), ("ENV-31_x_a", "miệng ống phụt khí")): i = Image.open(WEB / f"anh/{f}.webp").convert("RGBA"); i = i.resize((round(i.width * 200 / i.height), 200), Image.LANCZOS); q.alpha_composite(i, (x, 24)); ImageDraw.Draw(q).text((x + i.width // 2, 258), t, "#F3EFE6", F(22), anchor="mm"); x += 355
    o.paste(q.convert("RGB"), (20, 3086)); o.save(D / "to-tron.png")
