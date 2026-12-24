"""Đắp dải tôn rách lên mép vách lượn sóng của hai lát cắt VG3, không cắt vào vách. Đọc bản gốc ở vung/*.png (cắt nền lại), ghi vung/cat/. python -B -X utf8 mep_rach.py"""
import numpy as np
from pathlib import Path
from PIL import Image, ImageDraw
D = Path(__file__).resolve().parent; MUC, TON, SANG, CAM = (27, 22, 50), (165, 150, 176), (198, 184, 204), (214, 122, 42)
# đường giữa mép sóng, đo trên ảnh phóng rộng 1500 px
VACH = {"a": [[(650, 170), (690, 180), (735, 225), (775, 250), (820, 310), (840, 360), (872, 400)], [(365, 370), (405, 385), (430, 430), (475, 455), (520, 510), (545, 555), (585, 595)], [(65, 685), (110, 700), (135, 735), (180, 745), (215, 785), (240, 815), (285, 850)],
              [(525, 735), (570, 728), (620, 755), (650, 800), (690, 840), (715, 875), (760, 905), (790, 950), (830, 980), (865, 1040)], [(840, 500), (890, 515), (930, 565), (980, 600), (1000, 645), (1035, 690), (1075, 740), (1110, 790), (1150, 845)]],
        "b": [[(345, 118), (395, 92), (440, 50), (490, 38), (530, 12), (590, 12)], [(590, 15), (640, 22), (690, 45), (725, 75), (780, 72), (810, 105), (850, 103), (890, 155), (940, 185), (975, 235), (1030, 245), (1080, 290), (1135, 300), (1170, 370), (1215, 385), (1250, 430), (1300, 430), (1345, 465), (1390, 480), (1420, 535), (1465, 575), (1490, 605)],
              [(10, 622), (55, 610), (95, 565), (140, 550), (170, 515), (215, 490), (250, 455), (300, 440), (320, 405), (372, 392)], [(622, 430), (670, 405), (690, 345), (730, 310), (760, 275), (800, 250), (825, 210), (855, 192)], [(322, 895), (365, 865), (395, 800), (430, 770), (470, 710), (510, 670), (560, 625), (590, 590), (645, 555)],
              [(628, 1120), (680, 1090), (710, 1030), (750, 985), (780, 935), (820, 895), (850, 845), (900, 820), (930, 785), (985, 790)], [(930, 630), (975, 600), (1010, 540), (1050, 500), (1080, 455), (1120, 440), (1180, 405)], [(1248, 912), (1290, 875), (1330, 850), (1375, 815), (1420, 790), (1450, 755), (1485, 752)],
              [(980, 1300), (1030, 1255), (1080, 1235), (1130, 1185), (1190, 1155), (1250, 1110), (1310, 1085), (1360, 1035), (1420, 1000), (1450, 965), (1490, 955)]]}
def dap(d, vach, g, S):
    p = np.array(vach, float); s = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]; o = lambda t: np.array([np.interp(t, s, p[:, 0]), np.interp(t, s, p[:, 1])]); t, tren, duoi = 0., [], []
    while t < s[-1]:      # răng rách dài ngắn cao thấp khác nhau, có chỗ sụt thẳng
        cao = g.choice((13, 19, 28, 38), p=(.35, .3, .22, .13)); b = g.uniform(16, 58); q = min(t + b, s[-1]); tren += [o(t) - (0, cao * g.uniform(.75, 1)), o(q - min(b * .25, 9)) - (0, cao)]; t = q
    tren.append(o(s[-1]) - (0, 12)); t = 0.
    while t < s[-1]: duoi.append(o(t) + (0, g.uniform(13, 22))); t += g.uniform(18, 46)
    duoi.append(o(s[-1]) + (0, 15)); f = lambda ds: [(x * S, y * S) for x, y in ds]; d.polygon(f(tren + duoi[::-1]), fill=TON)
    for a, b in zip(tren[::2], tren[1::2]): d.line(f([a + (0, 5), b + (0, 5)]), fill=SANG, width=4 * S)
    for a, b in zip(duoi, duoi[1:]):
        if g.random() < .45: d.line(f([a - (0, 4), b - (0, 4)]), fill=CAM, width=5 * S)
        if g.random() < .3: m = (a + b) / 2; d.line(f([m - (0, 3), m + (g.uniform(-5, 5), -22)]), fill=MUC, width=2 * S)      # nếp gấp
    d.line(f(tren + duoi[::-1] + tren[:1]), fill=MUC, width=4 * S, joint="curve")
if __name__ == "__main__":
    import cat_xanh, khu_xanh, subprocess, sys
    to = Image.new("RGB", (1500, 1370), (60, 54, 110))
    for i, t in enumerate("ab"):
        f = D / f"vung/cat/vg3-lat-cat-{t}.png"; subprocess.run([sys.executable, "-B", "-X", "utf8", "cat_xanh.py", f"vung/vg3-lat-cat-{t}.png"], cwd=D, check=True, capture_output=True); im = khu_xanh.khu(Image.open(f))[0]; k = 1500 / im.width; S = 2; tam = 60      # chừa trên đầu cho răng nhô
        lop = Image.new("RGBA", (1500 * S, (round(im.height * k) + tam) * S)); d = ImageDraw.Draw(lop); g = np.random.default_rng(5 + i)
        for v in VACH[t]: dap(d, [(x, y + tam) for x, y in v], g, S)
        them = round(tam / k); ra = Image.new("RGBA", (im.width, im.height + them)); ra.paste(im, (0, them)); ra.alpha_composite(lop.resize(ra.size, Image.LANCZOS)); ra = ra.crop(ra.getbbox()); ra.save(f); print(t, im.size, "->", ra.size); q = ra.resize((745, round(ra.height * 745 / ra.width)), Image.LANCZOS); to.paste(q, (752 * i, 0), q)
        if t == "b": q = ra.crop((400, 0, 987, 500)).resize((750, 639), Image.LANCZOS); to.paste(q, (0, 720), q)
        else: q = ra.crop((300, 420, 850, 890)).resize((750, 641), Image.LANCZOS); to.paste(q, (752, 720), q)
    to.save("C:/Users/AHy/AppData/Local/Temp/claude/s/932826934893/scratchpad/a68/x.jpg", quality=88)
