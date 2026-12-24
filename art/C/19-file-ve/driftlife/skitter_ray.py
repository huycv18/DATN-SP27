"""ART-66: Skitter Ray (DL-G02), sáu dáng trong một file nhiều lớp. Nguồn driftlife/chinh/v2 chỉ đọc, không sinh ảnh.
python -B -X utf8 skitter_ray.py        -> DL-G02-skitter-ray.psd, .pcraft, in số kiểm, DL-G02-skitter-ray-soi.png
python -B -X utf8 skitter_ray.py soi THƯ_MỤC [dáng]   -> chỉ dựng ảnh nháp từng dáng, không ghi file
python -B -X utf8 skitter_ray.py xuat THƯ_MỤC          -> xuất sáu PNG từ .pcraft (hoặc .psd) hiện có, đúng tên và cỡ hình nguồn, để thay vào tach_driftlife.py"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as nd
from scipy.interpolate import CubicSpline
D = Path(__file__).resolve().parent; ART = D.parents[2]; sys.path.insert(0, str(ART / "tools/file-ve")); sys.dont_write_bytecode = True
import file_ve as F                                                                                      # noqa: E402
NGUON = ART / "C/16-concept-art-v2/driftlife/chinh/v2"; TEN = "driftlife/DL-G02-skitter-ray"
X = 5.88      # px vẽ cho 1 px game ở 108 px mỗi u, chọn để dáng cảnh giác và lướt chạy giữ nguyên cỡ gốc. 1 u = 655 px, gấp ba cỡ xuất của Demo


def gay(ds, r):
    """Dấu gạch gập: đường ba điểm có bề dày 2r, ra đa giác."""
    (a, b, c) = [np.array(p, float) for p in ds]; q = []
    for u, v in ((a, b), (b, c)):
        t = (v - u) / np.hypot(*(v - u)); n = np.array((-t[1], t[0])) * r; q.append([tuple(u - t * r + n), tuple(v + t * r * .4 + n), tuple(v + t * r * .4 - n), tuple(u - t * r - n)] if v is b else [tuple(u - t * r * .4 + n), tuple(v + t * r + n), tuple(v + t * r - n), tuple(u - t * r * .4 - n)])
    return q


# Mỗi dáng: tên, file, px game mỗi px hình (theo tach_driftlife.py), rồi các bộ phận khoanh trên hình gốc. "truoc" là vây gập đè lên thân
DANG = [
 dict(ten="Thường", file="thuong", k=112 / 1218, tim=[[(745, 803), (830, 764), (878, 765), (800, 789)]], bp={
  "Mắt": [[(205, 948), (222, 907), (255, 912), (232, 953)], [(264, 948), (290, 907), (324, 912), (298, 953)], [(336, 962), (362, 921), (397, 928), (368, 968)]],
  "Dấu mũi tên": (7, [(341, 811), (390, 801), (431, 824)], [(325, 840), (375, 829), (413, 854)], [(309, 867), (360, 857), (397, 881)]),
  "Vạch trắng": [[(41, 655), (227, 769), (462, 667), (602, 795), (820, 764), (878, 765), (570, 852), (441, 735), (215, 831)]],
  "Đầu": [[(150, 865), (300, 880), (425, 925), (445, 985), (370, 1010), (310, 1040), (250, 1082), (180, 1180), (150, 1180), (180, 1080), (183, 985)]],
  "Râu trái": [[(60, 930), (150, 930), (178, 985), (184, 1010), (181, 1075), (172, 1060), (130, 1055), (60, 1050)]],
  "Râu phải": [[(250, 1082), (310, 1040), (368, 1003), (440, 995), (440, 1110), (310, 1110), (315, 1060), (260, 1085)]],
  "Vây trái": [[(-5, 480), (40, 480), (150, 640), (190, 640), (165, 720), (118, 775), (90, 760), (-5, 640)]],
  "Vây phải": [[(790, 655), (1140, 540), (1140, 570), (1000, 720), (860, 810), (745, 860), (745, 800), (770, 720)]],
  "Đuôi": [[(590, 470), (700, 390), (800, 250), (1020, 100), (1045, 85), (1058, 110), (900, 250), (760, 480), (718, 570), (700, 590), (640, 560)]],
  "Mũi đuôi": [[(1040, 95), (1030, 60), (1070, 25), (1100, 10), (1225, -5), (1160, 90), (1140, 105), (1060, 108), (1048, 104)]]}),
 dict(ten="Cảnh giác", file="canh-giac", k=112 / 1218 * 1.85, truoc=("Vây phải",), bu=[[(300, 373.5), (330, 369), (388, 360), (275, 408), (262, 410)]], bp={
  "Mắt": [[(80, 452), (93, 432), (110, 434), (97, 454)], [(113, 457), (128, 436), (147, 441), (132, 460)], [(146, 467), (164, 447), (182, 454), (163, 472)]],
  "Dấu mũi tên": (4, [(137, 374), (168, 370), (192, 389)], [(129, 389), (160, 385), (181, 404)], [(120, 406), (149, 401), (170, 418)]),
  "Vạch trắng": [[(41, 233), (52, 280), (84, 330), (214, 313), (271, 378), (330, 369), (275, 408), (248, 412), (192, 342), (70, 367), (45, 315), (35, 270)]],
  "Đầu": [[(45, 400), (100, 412), (170, 432), (200, 460), (178, 478), (150, 482), (95, 517), (60, 548), (40, 565), (52, 525), (60, 490), (66, 470), (62, 440)]],
  "Râu trái": [[(0, 415), (45, 415), (62, 440), (66, 470), (55, 520), (45, 490), (25, 490), (0, 480)]],
  "Râu phải": [[(60, 548), (95, 517), (130, 492), (165, 478), (190, 478), (205, 500), (190, 530), (145, 535), (165, 512), (100, 530)]],
  "Vây trái": [[(0, 80), (190, 75), (190, 92), (120, 150), (102, 210), (112, 255), (75, 300), (38, 335), (0, 300)]],
  "Vây phải": [[(465, 165), (458, 195), (447, 235), (425, 275), (396, 310), (348, 353), (283, 402), (228, 442), (198, 465), (175, 478), (202, 493), (300, 455), (410, 405), (450, 350), (482, 250), (475, 180)]],
  "Đuôi": [[(476, 230), (560, 150), (560, 100), (520, 40), (460, 15), (402, 48), (390, 20), (440, -5), (590, -5), (590, 200), (480, 285), (470, 285)]],
  "Mũi đuôi": [[(395, 25), (410, 48), (408, 75), (355, 125), (340, 70), (365, 40), (375, 38)]]}),
 dict(ten="Lướt chạy", file="luot-chay", noi=1, k=112 / 1218 * 1.85, bp={
  "Mắt": [[(53, 455), (66, 440), (81, 439), (66, 456)], [(75, 456), (90, 440), (104, 441), (87, 458)], [(96, 460), (112, 443), (128, 447), (113, 463)]],
  "Dấu mũi tên": (3.5, [(127, 400), (152, 395), (168, 407)], [(115, 412), (140, 408), (155, 420)], [(104, 424), (130, 420), (140, 430)]),
  "Vạch trắng": [[(80, 412), (95, 392), (110, 378), (150, 352), (230, 322), (235, 325), (244, 367), (300, 345), (410, 297), (330, 342), (213, 404), (204, 357), (130, 385)]],
  "Đầu": [[(50, 428), (100, 428), (135, 438), (150, 462), (110, 485), (95, 481), (70, 492), (48, 504), (5, 535), (15, 510), (24, 497), (40, 463)]],
  "Râu trái": [[(0, 450), (30, 450), (40, 463), (32, 480), (24, 497), (0, 497)]],
  "Râu phải": [[(48, 504), (70, 492), (95, 481), (115, 483), (115, 500), (90, 522), (65, 520), (70, 505)]],
  "Vây trái": [[(400, 178), (340, 228), (300, 253), (250, 282), (205, 310), (170, 332), (135, 352), (100, 385), (80, 400), (140, 335), (250, 250), (390, 175)]],
  "Vây phải": [[(380, 292), (515, 210), (515, 225), (400, 335), (290, 400), (285, 370), (330, 335)]],
  "Đuôi": [[(345, 215), (400, 180), (615, 45), (622, 62), (440, 200), (385, 262), (370, 298), (350, 285)]],
  "Mũi đuôi": [[(612, 50), (610, 20), (650, 5), (710, -5), (670, 45), (665, 60), (622, 62)]]}),
 dict(ten="Tê liệt", file="te-liet-b3", noi=1, k=.145, tim=[[(452, 362), (470, 370), (487, 394), (470, 383)]], bp={
  "Mắt": [[(111, 456), (124, 424), (146, 424), (132, 457)], [(149, 453), (160, 425), (185, 425), (172, 454)], [(193, 453), (205, 427), (230, 427), (215, 455)]],
  "Dấu mũi tên": (4, [(197, 352), (227, 346), (254, 360)], [(187, 372), (217, 365), (243, 379)], [(176, 393), (206, 386), (231, 399)]),
  "Vạch trắng": [[(48, 411), (70, 398), (85, 383), (97, 374), (119, 360), (163, 300), (274, 250), (365, 320), (410, 323), (450, 345), (487, 394), (440, 362), (400, 352), (348, 362), (262, 300), (175, 338), (121, 400)]],
  "Đầu": [[(90, 408), (160, 412), (235, 420), (262, 445), (215, 475), (170, 500), (145, 527), (105, 580), (92, 580), (104, 515), (102, 475), (100, 440)]],
  "Râu trái": [[(35, 450), (80, 450), (102, 475), (104, 515), (95, 500), (70, 480), (75, 508), (35, 508)]],
  "Râu phải": [[(145, 527), (170, 500), (215, 475), (235, 472), (250, 490), (240, 545), (175, 545), (175, 530), (210, 505), (170, 515)]],
  "Vây trái": [[(0, 85), (45, 85), (50, 160), (75, 188), (100, 185), (95, 240), (88, 300), (70, 280), (45, 262), (25, 280), (20, 345), (-5, 330)]],
  "Vây phải": [[(450, 270), (560, 455), (560, 470), (540, 460), (470, 405), (420, 395), (425, 345), (440, 310)]],
  "Đuôi": [[(390, 95), (500, 20), (600, -5), (670, 40), (672, 50), (665, 70), (640, 70), (600, 50), (540, 70), (470, 140), (432, 205), (410, 195), (390, 150)]],
  "Mũi đuôi": [[(672, 48), (700, -5), (712, 10), (722, 45), (720, 90), (640, 245), (640, 150), (665, 160), (670, 110), (660, 78)]]}),
 dict(ten="Bị bắt", file="bi-bat-b3", noi=1, k=.165, trang=135, truoc=("Vây trái", "Vây phải"), bu=[[(290, 369), (309, 363), (352, 349), (302, 395), (280, 403)], [(60, 344), (51, 339), (16, 321), (38, 357), (50, 367)]], bp={
  "Mắt": [[(78, 459), (90, 437), (107, 440), (95, 462)], [(113, 460), (128, 438), (144, 442), (128, 462)], [(152, 468), (167, 446), (184, 450), (170, 471)]],
  "Dấu mũi tên": (3, [(153, 385), (182, 378), (204, 392)], [(145, 401), (175, 393), (196, 408)], [(136, 417), (167, 409), (188, 423)]),
  "Vạch trắng": [[(36, 357), (49, 336), (94, 363), (220, 306), (286, 370), (309, 363), (302, 395), (274, 406), (206, 342), (86, 396)]],
  "Đầu": [[(55, 428), (120, 425), (190, 440), (210, 470), (195, 485), (165, 493), (130, 508), (95, 535), (60, 585), (52, 580), (66, 535), (66, 480), (62, 450)]],
  "Râu trái": [[(-5, 450), (50, 450), (66, 480), (66, 535), (55, 505), (30, 490), (40, 520), (-5, 520)]],
  "Râu phải": [[(95, 535), (130, 508), (165, 493), (200, 488), (210, 510), (195, 545), (140, 545), (140, 532), (165, 520)]],
  "Vây trái": [[(430, 125), (425, 135), (345, 175), (300, 207), (250, 250), (205, 273), (150, 287), (95, 311), (54, 341), (41, 358), (46, 395), (58, 430), (65, 460), (45, 425), (22, 390), (22, 350), (60, 290), (100, 255), (250, 190), (330, 155)]],
  "Vây phải": [[(305, 143), (330, 150), (360, 172), (400, 215), (425, 270), (430, 330), (410, 380), (340, 430), (230, 478), (195, 485), (240, 465), (280, 445), (300, 400), (310, 355), (325, 320), (355, 270), (360, 235), (350, 200), (335, 172)]],
  "Đuôi": [[(80, 275), (50, 220), (60, 160), (130, 88), (250, 20), (400, -5), (520, 30), (600, 130), (622, 220), (590, 330), (465, 455), (450, 445), (560, 330), (600, 220), (560, 100), (470, 30), (390, 12), (250, 45), (140, 98), (90, 150), (75, 200), (100, 262)]],
  "Mũi đuôi": [[(470, 440), (470, 465), (455, 490), (430, 500), (355, 515), (400, 465), (415, 450), (455, 440)]]}),
 dict(ten="Chết", file="chet-b3", k=108 / 512, trang=205, bp={
  "Mắt": [[(79, 302), (101, 303), (95, 309), (83, 308)], [(110, 304), (133, 305), (125, 313), (112, 310)], [(140, 308), (164, 310), (155, 317), (145, 315)]],
  "Dấu mũi tên": (3, [(148, 242), (170, 238), (187, 252)], [(138, 256), (162, 252), (179, 266)], [(128, 272), (153, 268), (170, 279)]),
  "Vạch trắng": [[(18, 252), (50, 246), (80, 230), (92, 230), (119, 204), (208, 175), (270, 230), (325, 225), (385, 239), (310, 245), (255, 262), (193, 209), (128, 230), (88, 265), (65, 259), (30, 259)]],
  "Đầu": [[(58, 285), (120, 292), (165, 300), (180, 318), (150, 336), (135, 342), (105, 362), (70, 410), (58, 405), (67, 355), (66, 325)]],
  "Râu trái": [[(10, 305), (50, 305), (66, 325), (67, 355), (60, 345), (30, 330), (45, 350), (45, 355), (10, 355)]],
  "Râu phải": [[(105, 362), (135, 342), (165, 336), (180, 350), (170, 385), (125, 385), (125, 375), (150, 362)]],
  "Vây trái": [[(0, 210), (18, 212), (28, 226), (45, 215), (50, 225), (45, 262), (20, 262), (-3, 245)]],
  "Vây phải": [[(345, 190), (400, 215), (475, 240), (470, 252), (350, 256), (330, 250), (335, 215)]],
  "Đuôi": [[(245, 98), (300, 45), (360, 10), (430, -5), (480, 25), (498, 60), (487, 80), (470, 45), (430, 30), (380, 45), (340, 90), (318, 140), (300, 140), (265, 120)]],
  "Mũi đuôi": [[(487, 78), (500, 55), (508, 55), (512, 100), (512, 175), (480, 140), (480, 95), (488, 95)]]}),
]


def sua_nguon(im, file):
    """Chữa lỗi có sẵn trong hình gốc trước khi tách."""
    a = np.array(im).astype(float); y, x = np.mgrid[:im.height, :im.width]
    if file == "thuong":      # hai vệt tròn phẳng lì, mất hạt giấy
        m = (np.hypot(x - 557, y - 547) < 33) | (np.hypot(x - 627, y - 567) < 33); w = (~m & (a[..., 3] > 250) & (nd.minimum_filter(a[..., :3].sum(2), 7) > 300)).astype(float); G = lambda v, s: nd.gaussian_filter(v, (s, s, 0)); th = G(a[..., :3] * w[..., None], 14) / np.maximum(nd.gaussian_filter(w, 14), 1e-3)[..., None]
        hat = np.roll(a[..., :3] - G(a[..., :3], 3), (-60, 60), (0, 1)); q = nd.gaussian_filter(m.astype(float), 2)[..., None]; a[..., :3] = a[..., :3] * (1 - q) + (th + hat) * q
    if file == "bi-bat-b3":      # gốc đuôi: đoạn trái tô phẳng, chỗ nối gãy và có vệt trắng. Vẽ lại đoạn này theo cách tô của phần đuôi còn lại
        tren, duoi = [CubicSpline(np.linspace(0, 1, len(q)), q)(np.linspace(0, 1, 240)) for q in ([(75, 279), (62, 254), (55, 230), (52, 206), (55, 182), (63, 158), (78, 134), (99, 112), (120, 95), (140, 81), (160, 68), (180, 56), (200, 47)], [(106, 268), (95, 253), (83, 230), (77, 206), (78, 182), (86, 158), (103, 134), (122, 113), (140, 98), (155, 87), (170, 78), (185, 70), (200, 64)])]      # đo từ mép trong suốt của hình gốc
        k = 8; o = (45, 45, 195, 290); ve = lambda q, f: (lambda m: (ImageDraw.Draw(m).polygon([((x - o[0]) * k, (y - o[1]) * k) for x, y in q], fill=255), np.asarray(m.resize((o[2] - o[0], o[3] - o[1]), Image.LANCZOS), float)[..., None] / 255)[1])(Image.new("L", ((o[2] - o[0]) * k, (o[3] - o[1]) * k)))
        dai = lambda u, v: np.vstack([tren + (duoi - tren) * u, (tren + (duoi - tren) * v)[::-1]]); b = 1.4 / np.hypot(*(duoi - tren).T)[:, None]; q = a[o[1]:o[3], o[0]:o[2]]; hat = a[330:330 + q.shape[0], 330:330 + q.shape[1], :3] - nd.gaussian_filter(a[330:330 + q.shape[0], 330:330 + q.shape[1], :3], (3, 3, 0)); hat = np.where(np.abs(hat).max(2, keepdims=True) < 14, hat, 0)
        mau = np.zeros(q.shape[:2] + (3,)) + (114, 168, 226)
        for u, v, c in ((.0, .22, (178, 178, 226)), (.66, 1, (88, 108, 178))): m = ve(dai(u, v), 0); mau = mau * (1 - m) + np.array(c) * m
        mau = nd.gaussian_filter(mau, (.6, .6, 0)) + hat; ruot = ve(np.vstack([tren + (duoi - tren) * b, (duoi - (duoi - tren) * b)[::-1]]), 0); mau = mau * ruot + np.array((22, 30, 92)) * (1 - ruot)
        yy, xx = np.mgrid[o[1]:o[3], o[0]:o[2]]; w = (np.clip((190 - xx - .45 * (yy - 60)) / 10, 0, 1) * np.clip((273 - .72 * (xx - 78) - yy) / 2, 0, 1) * (yy > 45))[..., None]      # nhạt dần vào phần đuôi gốc
        q[..., :3] = q[..., :3] * (1 - w) + mau * w
    return Image.fromarray(a.clip(0, 255).round().astype("uint8"))


def dung(d):
    """Một dáng: (hình gốc đã đưa về tỉ lệ chung, hình đã chữa, cây lớp)."""
    goc = Image.open(NGUON / f"skitter-ray-{d['file']}.png").convert("RGBA"); s = d["k"] * X; co = lambda im: im.convert("RGBa").resize((round(im.width * s), round(im.height * s)), Image.LANCZOS).convert("RGBA") if abs(s - 1) > .01 else im
    le = lambda im: (lambda o: (o.paste(im, (6, 6)), o)[1])(Image.new("RGBA", (im.width + 12, im.height + 12))); sua = le(co(sua_nguon(goc, d["file"]))); bp = d["bp"]; dai = lambda ds: [[(x * s + 6, y * s + 6) for x, y in q] for q in ds]
    r, *mt = bp["Dấu mũi tên"]; mui = [q for m in mt for q in gay(m, r)]; thu = [*d.get("truoc", ()), "Mắt", "Dấu mũi tên", "Vạch trắng", "Thân", *[t for t in ("Vây trái", "Vây phải") if t not in d.get("truoc", ())], "Râu trái", "Râu phải", "Đuôi"]      # con vật thân mềm nên chỉ sáu bộ phận: đầu liền thân, mũi liền đuôi
    g = Image.new("1", sua.size); [ImageDraw.Draw(g).polygon([tuple(p) for p in q], fill=1) for q in dai(d.get("tim", []))]; g = np.asarray(g)      # đầu vạch nằm trong bóng nên ngả tím, lấy theo đường khoanh
    trang = lambda c: (c.min(2) > d.get("trang", 185)) & (np.ptp(c, 2) < 34) | g
    r = dict(sau=.35); tuy = {"Râu trái": r, "Râu phải": r, "Mắt": dict(trong="Thân", noi=2, chon=lambda c: (c @ (.299, .587, .114) < 100) | trang(c), mang=lambda c: c.min(2) > 150, di_lai=.8), "Dấu mũi tên": dict(trong="Thân", chon=trang, di_lai=.9), "Vạch trắng": dict(trong="Thân", chon=trang, noi=d.get("noi", 3), di_lai=.9, cham=.4, **(dict(bu=dai(d["bu"])) if "bu" in d else {}))}
    tho = [(t, dai(mui if t == "Dấu mũi tên" else bp["Đuôi"] + bp["Mũi đuôi"] if t == "Đuôi" else bp[t]) if t != "Thân" else None, tuy.get(t, {})) for t in thu]
    return le(co(goc)), sua, F.tach(sua, tho)


def xep():
    """Chỗ của từng dáng trên khổ: hai hàng ba. Trả (khổ, {file: (x, y, w, h)})."""
    co = {d["file"]: [round(v * d["k"] * X) + 12 for v in Image.open(NGUON / f"skitter-ray-{d['file']}.png").size] for d in DANG}; ra, y, W = {}, 170, 0
    for hang in (DANG[:3], DANG[3:]):
        x = 40
        for d in hang: w, h = co[d["file"]]; ra[d["file"]] = (x, y, w, h); x += w + 60
        W = max(W, x - 20); y += max(co[d["file"]][1] for d in hang) + 60
    return (W, y - 20), ra


chu = lambda c, dam=500: (lambda f: (f.set_variation_by_axes([dam]), f)[1])(ImageFont.truetype(str(ART.parent / "projects/game-moi/tools/phong-goc/montserrat-wght.ttf"), c))
VIEN = (196, 224, 250)      # viền sáng của Demo, tach_driftlife.py tự thêm lúc xuất nên ở đây để tắt


def file():
    co, cho = xep(); cay, goc_, sua_ = [], Image.new("RGBA", co), Image.new("RGBA", co); ghi = Image.new("RGBA", (co[0], 140)); g = ImageDraw.Draw(ghi); neo = []
    g.text((40, 24), "DL-G02 Skitter Ray, sáu dáng cùng tỉ lệ. Ảnh AI, concept", "#F2EEFF", chu(34, 700)); g.text((40, 72), f"1 u = {X * 108 / .97:.0f} px. Dấu cộng là điểm neo, giữa hình vì con vật trôi, không đứng trên sàn.", "#F2EEFF", chu(24)); g.text((40, 106), "Màu phẳng: thân #6A9CD8, vạch và dấu mũi tên trắng, ô mắt xanh đậm. Bóng nhân (Multiply), sáng Screen, đều kẹp vào Màu phẳng.", "#F2EEFF", chu(24))
    for d in DANG:
        x, y, w, h = cho[d["file"]]; goc, sua, con = dung(d); assert goc.size == (w, h); goc_.paste(goc, (x, y)); sua_.paste(sua, (x, y)); A = np.asarray(sua.getchannel("A")) > 128; yy, xx = np.nonzero(A); cx, cy = x + int(xx.mean()), y + int(yy.mean())
        o = Image.new("RGBA", (29, 29)); q = ImageDraw.Draw(o); q.line((0, 14, 28, 14), "#FF8A00", 3); q.line((14, 0, 14, 28), "#FF8A00", 3); e = Image.new("RGBA", (200, 34)); ImageDraw.Draw(e).text((0, 0), d["ten"], "#F2EEFF", chu(24, 700))
        neo += [{"ten": f"Điểm neo {d['ten']}", "anh": o, "x": cx - 14, "y": cy - 14}, {"ten": f"Tên dáng {d['ten']}", "anh": e, "x": x, "y": y - 32}]
        dat = lambda v: {**v, "con": [dat(q) for q in v["con"]], **({"noi": f"{d['ten']}/{v['noi']}"} if "noi" in v else {})} if "con" in v else {**v, "x": x, "y": y}
        r = 1.2 * X; q = Image.new("L", (w + 20, h + 20)); q.paste(sua.getchannel("A"), (10, 10)); al = np.clip(r + .5 - nd.distance_transform_edt(np.asarray(q) < 128), 0, 1); vien = {"ten": "Hiệu ứng", "hien": False, "con": [{"ten": "Viền sáng trong game", "anh": F.lop(np.array(VIEN), al), "x": x - 10, "y": y - 10}]}
        cay.append({"ten": d["ten"], "con": [*[dat(v) for v in con], vien, dat({"ten": "Hình gốc", "anh": goc, "khoa": True, "hien": False})]}); print("  tách xong", d["ten"])
    return co, [{"ten": "Ghi chú", "hien": False, "con": [{"ten": "Mã, cỡ, màu", "anh": ghi}, *neo]}, *cay], goc_, sua_, cho


def lo_thung(cay, co, cho):
    """Dời từng bộ phận (kèm phần khuất của nó) 12 px theo tám hướng, đếm điểm trong suốt bị thủng giữa hình."""
    goc0 = lambda v: {**v, "con": [goc0(q) for q in v["con"]]} if "con" in v else {**v, "x": 0, "y": 0}; xau = []
    for d, nhom in zip(DANG, cay[1:]):
        x, y, w, h = cho[d["file"]]; bp = {}
        for c in nhom["con"]:
            if "noi" in c: bp[c["noi"]] = bp.get(c["noi"], np.zeros((h, w), bool)) | (np.asarray(F.ghep([{**c, "con": [goc0(v) for v in c["con"]]}], (w, h)).getchannel("A")) > 128)
        gop = lambda k=None, dx=0, dy=0: np.any([nd.shift(q, (dy, dx), order=0) if t == k else q for t, q in bp.items()], 0); ruot = F.xa(gop()) > 18      # cách mép hình hơn quãng dời thì dời bộ phận nào cũng phải còn hình phía sau
        xau += [(max(int((ruot & ~gop(k, i, j)).sum()) for i, j in ((12, 0), (-12, 0), (0, 12), (0, -12), (8, 8), (8, -8), (-8, 8), (-8, -8))), k) for k in bp]
    return sorted(xau, reverse=True)


def soi(co, cay, cho, goc):
    """Ảnh soi, mọi hình do PhotoCraft gộp từ .pcraft."""
    f = F.RA / f"{TEN}.pcraft"; mau, doi = [], []; h2 = {"Vây trái": (-46, -14), "Vây phải": (46, 26), "Đuôi": (34, -40), "Râu trái": (-50, 18), "Râu phải": (32, 52), "Thân/Vạch trắng": (0, -34)}; huong = {"Vây trái": (-.95, -.3), "Vây phải": (.95, .3), "Đuôi": (.7, -.7)}; mot = ("Vây phải", "Vây phải", "Đuôi", "Đuôi", "Vây phải", "Đuôi")
    for d, nhom in zip(DANG, cay[1:]):
        for c in nhom["con"]:
            p = [v for v in c.get("con", []) if v["ten"] == "Màu phẳng"]
            if not p: continue
            a = np.asarray(p[0]["anh"]); l, _ = nd.label(a[..., 3] > 0)
            for o in range(1, l.max() + 1):
                if (l == o).sum() > 40: yy, xx = np.nonzero(l == o); mau.append(("mau", f"{d['ten']}/{c['ten']}/Màu phẳng", (int(xx[len(xx) // 2]) + p[0]["x"], int(yy[len(yy) // 2]) + p[0]["y"]), "#6FBF73" if d["ten"] != "Chết" else "#B58A6A"))
            doi.append(("doi", f"{d['ten']}/{c['ten']}", *h2[c["ten"]])) if c["ten"] in h2 else None
        doi.append(("doi", f"{d['ten']}/Thân/Vạch trắng", *h2["Thân/Vạch trắng"]))
    bo = [("Gộp mọi lớp", F.gop(f)), ("Bộ phận tách rời, chỗ khuất đã vẽ bù", F.thu(f, *doi)), ("Đổ lại màu phẳng bằng xô màu, bóng và sáng giữ nguyên", F.thu(f, *mau)), *[(f"Dời một bộ phận {k} px: vây hoặc đuôi", F.thu(f, *[("doi", f"{d['ten']}/{m}", *[round(k * v) for v in huong[m]]) for d, m in zip(DANG, mot)])) for k in (24, 80)]]; bo.append(("Phần khuất nằm ở đáy, liên kết với bộ phận chính", F.thu(f, *[("tat", f"{d['ten']}/{c['ten']}") for d, nhom in zip(DANG, cay[1:]) for c in nhom["con"] if "khuất" not in c["ten"] and "noi" in c])))
    w, h = 960, round(960 * (co[1] - 80) / co[0]); to = Image.new("RGB", (1920, 3 * (h + 40)), "#5C5878"); g = ImageDraw.Draw(to)
    for i, (ten, im) in enumerate(bo): x, y = i % 2 * 960, i // 2 * (h + 40); q = im.crop((0, 80, *co)).convert("RGBa").resize((w, h), Image.LANCZOS).convert("RGBA"); to.paste(q, (x, y + 40), q); g.text((x + 14, y + 8), ten + (". Ảnh AI, concept" if i == 0 else ""), "#F2EEFF", chu(20, 600))
    to.save(D / "DL-G02-skitter-ray-soi.png", optimize=True)


if __name__ == "__main__":
    if sys.argv[1:2] == ["soi"]:
        O = Path(sys.argv[2])
        for d in DANG:
            if sys.argv[3:] and d["file"] not in sys.argv[3:]: continue
            g, s, cay = dung(d); m = F.ghep(cay, g.size); l = F.lech(m, s); print(d["ten"], g.size, f"lệch max {l.max():.0f}, tb {l.mean():.2f}, quá 12: {(l > 12).mean() * 100:.2f}%", [c["ten"] for c in cay]); w, h = g.size
            to = Image.new("RGB", (2 * w, 2 * h), "#D8A060"); no = [dict(c, x=0) for c in cay]; to.paste(m, (0, 0), m); to.paste(Image.fromarray((l * 6).clip(0, 255).astype("uint8")), (w, 0))
            dx = {"Vây trái": (-40, 0), "Vây phải": (40, 20), "Đuôi": (30, -30), "Đầu": (-15, 35), "Mắt": (0, -30), "Vạch trắng": (0, -45), "Râu trái": (-30, 0), "Râu phải": (20, 30)}
            t2 = Image.new("RGBA", (w, h))
            for c in reversed(cay): q = F.ghep([c], (w, h)); k = dx.get(c["ten"], (0, 0)); o = Image.new("RGBA", (w, h)); o.paste(q, k); t2.alpha_composite(o)
            to.paste(t2, (0, h), t2); ph = [{**c, "con": [v for v in c["con"] if v["ten"] in ("Màu phẳng", "Nét")]} for c in cay]; t3 = F.ghep(ph, (w, h)); to.paste(t3, (w, h), t3); to.save(O / f"nhap-{d['file']}.png")
    elif sys.argv[1:2] == ["xuat"]:
        co, cho = xep(); f = F.RA / f"{TEN}.pcraft"; im = F.gop(f if f.exists() else f.with_suffix(".psd")); O = Path(sys.argv[2]); O.mkdir(parents=True, exist_ok=True)
        for d in DANG: x, y, w, h = cho[d["file"]]; n = f"skitter-ray-{d['file']}.png"; im.crop((x + 6, y + 6, x + w - 6, y + h - 6)).convert("RGBa").resize(Image.open(NGUON / n).size, Image.LANCZOS).convert("RGBA").save(O / n); print("  xuất", n)
    else:
        co, cay, goc, sua, cho = file(); print("khổ", co); F.ghi(TEN, co, cay); print("So với hình đang dùng:"); g = F.kiem(TEN, goc); l = F.lech(g, sua)
        for d in DANG: x, y, w, h = cho[d["file"]]; q = F.lech(g, goc)[y:y + h, x:x + w]; print(f"  {d['ten']}: trung bình {q.mean():.2f} mức, {(q > 12).mean() * 100:.2f}% điểm lệch quá 12")
        print("Dời từng bộ phận 12 px, số điểm thủng, năm chỗ tệ nhất:", lo_thung(cay, co, cho)[:5]); soi(co, cay, cho, goc)
