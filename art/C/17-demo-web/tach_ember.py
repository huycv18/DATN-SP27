"""ART-53 nhóm D: tám khoang Station Ember và Cảng, mỗi khoang một tranh nền trong cho các màn bảng của Demo web, không lớp che.
Khoang sửa được có hai tranh: broken (tờ 04) và repaired (tờ 05, Cảng lấy tờ 06). Lấy ảnh gốc nét nhất đang có, không phóng.
python -X utf8 tach_ember.py -> tam-concept/D/KH*.webp, khai-bao-D-ember.json, to-kiem-D-ember.png"""
import json, sys
import numpy as np
from scipy.ndimage import binary_dilation, gaussian_filter, label
from math import cos, pi, sin
from PIL import Image, ImageDraw, ImageFilter, ImageOps
from tach_phong import C, RA, che, font
sys.path.insert(0, str(C.parent / "16-concept-art-v2/tram")); sys.dont_write_bytecode = True
import ghep_04_v3 as g4                                                                                   # noqa: E402
import ghep_05 as g5                                                                                      # noqa: E402

T = C.parent / "16-concept-art-v2/tram"; K = 1920 / 1672
TEN = {"KH01": "Ngủ đông, hồi sức", "KH02": "Cửa khí", "KH03": "Kho", "KH04": "Khoang neo", "KH05": "Xưởng", "KH06": "Liên lạc, Shop", "KH07": "Cảng", "KH13": "Động cơ chính"}


# viền từng khoang đọc trên tranh trạm 1672 px, chung cho tờ 04 và 05. Khoang đứng sau thì cắt theo vách khoang đứng trước
VIEN = {
    "KH01": [(167.5, 307), (175.5, 280), (190, 268.5), (255, 235), (270, 224), (284, 223), (324, 225.5), (340, 223.5), (352, 236), (408, 282), (420, 283), (430, 295), (436.5, 302), (436.5, 391), (420, 406), (409, 401), (365, 432), (366, 459), (339, 481), (268, 482), (247, 472), (192, 430), (174, 418), (173, 403), (167.5, 397)],
    "KH05": [(337, 182), (347, 152), (362, 143), (380, 149), (429, 109), (440, 98.5), (452, 98), (498, 98), (516.5, 112), (579, 154.5), (594.5, 165), (604, 177), (604, 263), (570, 294), (561.5, 286), (561.5, 285), (513, 316), (514, 337), (498, 348.5), (445, 349), (436.5, 341), (436.5, 302), (432, 293), (421, 280.5), (410, 279), (354, 233), (341, 221)],
    "KH02": [(749.5, 190), (759, 175), (771, 167), (821, 130), (833, 117), (888, 117), (899, 117), (908.5, 128.5), (944, 152.5), (960, 164), (967.5, 173), (967, 225), (950, 237), (899, 275), (881, 288), (878, 302), (878, 346), (836, 347), (822, 339), (821, 319), (782, 291), (770, 296), (756, 287), (750, 277)],
    "KH03": [(880, 302), (883, 290), (900, 277.5), (951, 239), (964, 225), (976, 224), (1012, 225.5), (1020, 223.5), (1028, 224), (1042, 235), (1085, 269), (1097, 280), (1095, 362), (1079, 376), (1060, 392), (1060, 415), (1034, 432), (1019, 446), (962, 446.5), (943, 436), (943, 410), (901, 380.5), (886, 386.5), (881, 379)],
    "KH13": [(202, 762), (205, 752), (247, 737), (246, 687), (245, 674), (254, 658), (265, 653), (300, 629), (307, 624), (322, 617), (317, 609), (340, 604), (364, 584), (379, 575), (390, 575), (437.5, 576.5), (460, 589), (473.5, 599), (473.5, 660), (517, 696), (517, 647), (530, 638.5), (545, 649), (564, 670), (575, 675), (577, 687), (577, 770), (570, 780), (490, 838.5), (460, 860), (440, 873), (416, 873), (412, 868.5), (390, 859), (363, 888.5), (354, 893), (340, 883.5), (320, 855), (320, 842), (342, 831), (330, 826), (303, 848), (292.5, 852), (277, 843.5), (261.5, 817.5), (261.5, 801), (285, 790), (275, 776), (245, 806), (236, 808.5), (217, 793.5)],
    "KH04": [(699, 690), (704, 679), (715, 670), (732.5, 659), (747, 670), (747, 696), (797, 672), (795, 630), (793, 620), (815, 603), (825, 605), (862.5, 605), (872.5, 604), (890, 617), (942.5, 671.5), (952.5, 673), (968.5, 685.5), (968.5, 776), (961, 791), (954, 795), (885, 850), (875, 860), (797.5, 861), (779, 847), (725, 803.5), (705, 792), (704, 781), (699, 773)],
    "KH06": [(902, 599), (915, 571), (965, 547), (1036, 540), (1036, 514), (1047.5, 511.5), (1070, 524), (1077.5, 515), (1123, 545), (1137, 557), (1137, 651), (1107, 681), (1096, 676), (1099.5, 704), (1096, 726), (1075, 751), (1075, 792), (1076, 803), (1059, 817), (1040, 806), (1040, 787), (1044, 761), (1022, 757), (999, 741), (990, 727), (970, 727), (968, 698), (971, 685), (954, 670.5), (944.5, 668.5), (899, 617), (903, 610)],
    "KH07": [(1059, 388), (1073, 377), (1112, 349), (1122, 341.7), (1138, 341.7), (1142, 344), (1290, 344), (1290, 338), (1294, 321), (1319, 321), (1319, 338), (1321, 344), (1395, 344), (1395, 338), (1399, 321), (1424, 321), (1428, 338), (1428, 344), (1498, 344), (1505, 341.7), (1520, 342), (1531, 356), (1561, 382), (1573, 392), (1573, 440), (1580, 442), (1634, 442), (1634, 478), (1578, 478), (1578, 509), (1634, 509), (1634, 547), (1571, 548), (1569, 571), (1517, 617), (1424, 617), (1424, 664), (1396, 664), (1396, 617), (1320, 617), (1320, 664), (1294, 664), (1294, 617), (1147, 617), (1122, 548), (1080, 516), (1059, 524), (1056, 497), (1059, 443)],
}


def nguon(tep, vung=None, sua=None):
    """(ảnh, hệ số px so với tranh trạm 1672, góc)."""
    im = Image.open(T / f"gen/{tep}.png").convert("RGB"); o = g4.VUNG[vung]; f = 1672 / (o[2] - o[0])
    if sua: v2 = Image.open(T / "04-cat-v2-va.png").convert("RGB"); im.paste(v2.crop(o).resize(im.size, Image.LANCZOS), mask=che(im.size, sua).filter(ImageFilter.GaussianBlur(1.5)))
    v = Image.new("RGB", (im.width, im.height + round(12 * f)), im.getpixel((3, 3))); v.paste(im); return v, f, o[:2]      # chừa 12 px dưới cho trụ dựng thêm


ca = lambda im: (im, K, (0, 0))


# Chỗ khoang bên cạnh đè lên thì dựng nốt: sàn lấy từ mảng sạch trong khoang (đa giác, dời), vách lấy từ khoang neo KH04, khoang duy nhất vẽ đủ mọi vách.
# Một ô sàn 1 u là (25,9, -18,3) theo x và (-25,9, -18,3) theo z trên tranh trạm.
TAY = [(701.5, 722), (718, 722), (718, 731), (727, 734), (727, 739), (721, 745), (721, 752), (729, 756), (738, 764), (738, 770), (795, 808), (812, 823), (812, 830), (806, 857), (797, 860), (781, 848), (726, 803.5), (708, 791), (707, 781), (701.5, 772)]      # vách tây và tây nam của KH04
CUA = [(700.5, 690), (705, 680), (715, 671), (732.5, 660), (746, 670), (746, 727), (727, 742), (721, 746), (700.5, 746)]
BAC = [(795.5, 630), (794, 621), (815, 604), (825, 605), (862.5, 605), (872.5, 605), (888, 616), (889, 623), (911, 640), (911, 703), (886, 692), (861, 673), (827, 673), (798, 692), (795.5, 690)]
NAM = [(967, 758), (967, 776), (960, 791), (954, 794), (905, 829), (905, 797), (941, 772), (941, 764), (950.5, 758)]
DONG3 = [(1095.5, 319), (1095.5, 364), (1088, 384), (1081, 391.5), (1034, 427), (1019, 445), (1005, 445), (1005, 411), (1021, 403.5), (1031, 407), (1068, 380), (1068, 366), (1078, 360), (1078, 319)]                                    # vách đông nam của KH03
CHEO = [(1095, 560), (1095, 571), (1146, 616), (1152, 616), (1151, 592), (1148, 583), (1113, 557)]                                    # vách chéo đông nam của Cảng, soi gương
CHEO_TRAI = [(1134, 571.5), (1134, 606), (1146, 616), (1152, 616), (1151, 592), (1148, 583)]                                         # nửa trong của vách chéo, để không lấn ra ngoài vách tây
# san: (đa giác, đường ô sàn đi qua, trạng thái nếu chỉ một). sach: sàn sạch của khoang để lấy màu. vach: (khoang nguồn, đa giác, dời). giu: đồ đứng trước, dán lại sau cùng
SACH5, SACH6 = [(388, 262), (388, 254), (402, 253), (404, 256), (470, 216), (492, 228), (495, 270), (490, 312), (450, 320), (438, 300), (424, 277)], [(905, 604), (950, 566), (1010, 566), (1012, 590), (1085, 640), (1060, 648), (1015, 625), (948, 584), (925, 600), (915, 640)]
XA5 = [(440, 285), (455, 280), (490, 280), (490, 312), (450, 320), (438, 300)]
BU = {
    "KH01": dict(sach=[(300, 377), (350, 374), (351, 384), (382, 405), (398, 402), (366, 428), (340, 440), (300, 437), (290, 400)], san=[([(346, 386), (346, 364), (352, 357), (383, 336), (393, 336.5), (398, 340.5), (411, 350), (417.7, 354), (417.7, 376), (409, 384), (398, 404), (378, 404)], [("x", -2.42), ("z", 8.06), ("z", 8.92)], "broken")], xa=[(345, 405), (375, 400), (398, 402), (366, 428), (345, 432)], net=[[(397.5, 340), (411, 349.5), (418, 354)]], vach=[], giu=[]),
    "KH02": dict(sach=[(775, 250), (850, 215), (885, 238), (925, 252), (897, 274), (880, 288), (876, 310), (830, 312), (790, 290)], xa=[(775, 250), (795, 262), (832, 262), (834, 288), (868, 286), (878, 292), (876, 310), (830, 312), (790, 290)], san=[([(925, 238), (930, 240), (946, 248), (953, 253), (953, 268), (893, 330), (872, 318), (875, 300), (879, 285)], [("x", 9.64), ("x", 10.51), ("x", 11.9), ("z", .3)])], vach=[("minh", [(928, 223), (941, 231.5), (941, 245.5), (928, 237)], (12.5, 8.8)), ("KH03", DONG3, (-129, -100))], giu=[]),
    "KH03": dict(sach=[], san=[], vach=[("KH04", NAM, (127, -397))], giu=[]),
    "KH05": dict(sach=SACH5, xa=XA5, san=[([(384, 247), (409, 270), (422, 277), (433, 290), (438, 302), (452, 319), (452, 334), (400, 305), (350, 260), (350, 231), (356, 233)], [("z", 8.83), ("z", 9.93), ("z", 11.08), ("z", 12.2)])], vach=[("KH04", TAY, (-363.5, -505))], giu=[]),
    "KH06": dict(sach=SACH6, san=[([(886, 625), (893, 580), (915, 571), (964, 547.5), (965, 540), (1036, 540), (1036, 562), (950, 564), (925, 601), (928, 642), (947, 660), (975, 681), (990, 705), (960, 700), (886, 650)], [("z", -10.76), ("z", -10.04), ("z", -8.8), ("z", -7.82), ("x", 4.6)])],
                 vach=[("KH04", BAC, (167.5, -122)), ("KH04", CUA, (167.5, -125)), ("KH04", TAY, (167.5, -125))],
                 giu=[[(1012.5, 558), (1029, 549), (1029, 540), (1033, 518), (1038, 513), (1048, 511.5), (1070, 525), (1104, 549), (1110, 556), (1110, 610), (1090, 636), (1085, 634), (1012.5, 587)], [(925.5, 602), (945, 586), (1011.5, 629), (1011, 655), (992, 681), (988, 680), (925.5, 643)], [(1044 + 55 * cos(i * pi / 18), 704 + 54 * sin(i * pi / 18)) for i in range(36)]]),
    "KH07": dict(sach=[(1082, 440), (1148, 440), (1148, 540), (1120, 545), (1082, 515)], san=[([(1081, 515), (1118, 536), (1140, 554), (1152, 588), (1140, 592), (1060, 540), (1060, 521)], [])], vach=[("guong", CHEO_TRAI, (-75, -56)), ("guong", CHEO, (-39, -28)), ("guong", CHEO, (-3, 0))], giu=[]),
}
_O = np.array(g4.P(0, 0)); _M = np.linalg.inv(np.array([np.array(g4.P(1, 0)) - _O, np.array(g4.P(0, 1)) - _O]).T)      # tranh trạm về tọa độ u


def lat(im, f, o, q, sach, ke, xa=None):
    """Lát sàn vào đa giác q: màu loang ra từ phần sàn sạch, thêm hạt giấy, kẻ nốt đường ô sàn. xa: phần sàn ngoài vệt đèn, cho màu ở chỗ xa mép."""
    co = lambda q: [((x - o[0]) * f, (y - o[1]) * f) for x, y in q]; a = np.asarray(im).astype(float); s = np.asarray(che(im.size, co(sach))) > 200; L = a.mean(2)
    n = gaussian_filter(s.astype(float), 4 * f) + 1e-6; s &= np.abs(L - gaussian_filter(L * s, 4 * f) / n) < 9; nen = None      # bỏ vạch sơn, nét ô, đồ rơi
    xa = s & (np.asarray(che(im.size, co(xa))) > 200) if xa else s
    for g, s in ((45, xa), (16, xa), (5, s)): n = gaussian_filter(s.astype(float), g * f); m = np.stack([gaussian_filter(a[..., i] * s, g * f) for i in range(3)], 2) / (n[..., None] + 1e-9); w = np.clip(n / .2, 0, 1)[..., None]; nen = m if nen is None else nen * (1 - w) + m * w
    y, x = np.mgrid[:im.height, :im.width]; u = np.tensordot(_M, np.array([x / f + o[0] - _O[0], y / f + o[1] - _O[1]]), 1); hat = gaussian_filter(np.random.default_rng(5).normal(0, 1, L.shape), .8); nen += (hat / hat.std() * (a - gaussian_filter(a, (1.5, 1.5, 0)))[s].std())[..., None]
    for t, v in ke: nen *= 1 - .2 * np.exp(-(((u["xz".index(t)] - v) * 25) / .55) ** 2)[..., None]
    w = gaussian_filter(np.asarray(che(im.size, co(q))) / 255., .5 * f)[..., None]; im.paste(Image.fromarray((a * (1 - w) + nen * w).clip(0, 255).astype("uint8")))


def lop_net(co, ds, day):
    m = Image.new("L", (co[0] * 4, co[1] * 4)); d = ImageDraw.Draw(m); [d.line([(4 * x, 4 * y) for x, y in q], fill=255, width=round(4 * day), joint="curve") for q in ds]; return m.resize(co, Image.LANCZOS)


def binh(im, goc, co, f, net):
    """Vẽ nốt đáy bình ở góc Xưởng: kéo dài màu thân từ dải còn thấy, đáy cong."""
    tam, day = (372, 248.5), [(372 + 10.3 * cos(i * pi / 24), 248.5 + 6.3 * sin(i * pi / 24)) for i in range(25)]; (x0, y0), (x1, y1) = co([(361, 235.5), (383, 238.5)]); dai = goc.crop((round(x0), round(y0), round(x1), round(y1))); cao = round(20 * f)
    cot = gaussian_filter(np.asarray(dai).astype(float).mean(0, keepdims=True), (0, 3, 0)); a = np.repeat(cot, cao, 0) + np.random.default_rng(6).normal(0, 3, (cao, dai.width, 1)); lop = im.copy(); lop.paste(Image.fromarray(a.clip(0, 255).astype("uint8")), (round(x0), round(y1))); im.paste(lop, mask=che(im.size, co([(361.7, 238), *day[::-1], (382.3, 238)]))); net([(361.7, 237), *day[::-1], (382.3, 237)])


def dung_not(ten, src, kho, st):
    """Trả ảnh khoang đã dựng nốt và các mảng thêm vào viền."""
    im, f, (ox, oy) = src; b = BU.get(ten); them = []
    if not b: return src, them
    goc, im = im, im.copy(); co = lambda q: [((x - ox) * f, (y - oy) * f) for x, y in q]
    for q, ke, *luc in b["san"]:
        if luc in ([], [st]): lat(im, f, (ox, oy), q, b["sach"], ke, b.get("xa")); them.append(q)
    net = lambda q, day=1.3: im.paste((30, 28, 66), mask=lop_net(im.size, [co(q)], day * f))
    if ten == "KH05": binh(im, goc, co, f, net)
    if st == "broken": [net(q) for q in b.get("net", [])]
    kho = {**kho, "minh": (goc, f, (ox, oy)), "guong": (ImageOps.mirror(goc), f, (2663 - ox - goc.width / f, oy))}
    for t, q, (dx, dy) in b["vach"]:
        s, g, (sx, sy) = kho[t]; x0, y0, x1, y1 = (round(v) for v in (*np.min(q, 0) - 3, *np.max(q, 0) + 3)); m = s.crop(tuple(round((v - o) * g) for v, o in zip((x0, y0, x1, y1), (sx, sy, sx, sy)))).resize((round((x1 - x0) * f), round((y1 - y0) * f)), Image.LANCZOS)
        lop = Image.new("RGB", im.size); lop.paste(m, (round((x0 + dx - ox) * f), round((y0 + dy - oy) * f))); den = [(x + dx, y + dy) for x, y in q]; im.paste(lop, mask=che(im.size, co(den))); them.append(den)
    if b["giu"]: im.paste(goc, mask=che(im.size, *map(co, b["giu"])))
    return (im, f, (ox, oy)), them


def cat(ten, src, kho, st):
    (im, f, (ox, oy)), them = dung_not(ten, src, kho, st); o = im.convert("RGBA"); o.putalpha(che(im.size, *([((x - ox) * f, (y - oy) * f) for x, y in q] for q in (VIEN[ten], *them)))); return gon(o)


def gon(o): b = o.getchannel("A").point(lambda v: 255 * (v > 8)).getbbox(); return o.crop((b[0] - 4, b[1] - 4, b[2] + 4, b[3] + 4))


def bo_troi(im):
    """Cảng của tờ 06 đứng riêng giữa trời: bỏ mảng trời lớn nhất và các đốm sao."""
    a = np.asarray(im).astype(float); nen = np.abs(a - np.median(a[:40, :40].reshape(-1, 3), 0)).max(2) < 17; q, _ = label(nen); g = np.bincount(q.ravel()); g[0] = 0; q, _ = label(q != g.argmax()); g = np.bincount(q.ravel()); g[0] = 0
    o = im.convert("RGBA"); o.putalpha(Image.fromarray((binary_dilation(q == g.argmax()) * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(.8))); return gon(o)


def tach():
    hong, sua = g4.anh(), g5.anh(); r = {}
    r["KH07", "repaired"] = (bo_troi(Image.open(T / "gen/06-cang-a-1.png").convert("RGB")), 94.0)
    neo = {q: {"KH04": nguon(f"{v}-b-1", "b", *([g5.LOI_NEO] if v == "05" else []))} for q, v in (("broken", "04"), ("repaired", "05"), (None, "05"))}; neo[None]["KH03"] = dung_not("KH03", ca(sua), neo[None], None)[0]; U = lambda f: round(g4.UA * f, 1)
    for t, st, s in (("KH01", "broken", ca(hong)), ("KH01", "repaired", ca(sua)), ("KH02", None, ca(sua)), ("KH03", None, ca(sua)), ("KH13", "broken", ca(hong)), ("KH13", "repaired", ca(sua)),
                     ("KH04", "broken", nguon("04-b-1", "b")), ("KH04", "repaired", nguon("05-b-1", "b", g5.LOI_NEO)), ("KH05", "broken", nguon("04-a-1", "a")), ("KH05", "repaired", nguon("05-a-1", "a")),
                     ("KH06", "broken", nguon("04-b-1", "b")), ("KH06", "repaired", nguon("05-b-1", "b")), ("KH07", "broken", nguon("04-b-1", "b"))): r[t, st] = (cat(t, s, neo[st], st), U(s[1]))
    return dict(sorted(r.items(), key=lambda v: (v[0][0], v[0][1] or "")))


def ghi(r):
    bang = {}
    for t, (im, _) in r.items(): q, n = label(np.asarray(im.getchannel("A")) < 128); assert n == 1, (t, "thủng", np.bincount(q.ravel())[1:])
    for (t, st), (im, u) in r.items():
        n = f"{t}_{st}" if st else t; im.save(RA / f"{n}.webp", quality=90, method=6); bang[n] = {"type": "picture", "file": f"tam-concept/D/{n}.webp", "pxPerU": u, "room": t, **({"state": st} if st else {}), "nguon": "art/C/16-concept-art-v2/tram"}
    (RA / "khai-bao-D-ember.json").write_text(json.dumps({"images": bang, "use": {t: [n for n in bang if n.startswith(t)] for t in TEN}}, ensure_ascii=False, indent=1) + "\n", "utf8"); print({f"{t}_{s}": (i.size, u) for (t, s), (i, u) in r.items()}, sum((RA / f"{n}.webp").stat().st_size for n in bang) // 1024, "KB")


def to_kiem(r):
    to = Image.new("RGB", (1920, 1400), "#121236"); d = ImageDraw.Draw(to); d.text((36, 18), "Nhóm D, khoang Ember: hàng trên lúc hỏng, hàng dưới lúc đã sửa", font=font(26), fill="#F3EFE6"); d.text((1884, 26), "Hình tạm, từ concept AI", font=font(17, False), fill="#BEBCD8", anchor="ra")
    for h, (ds, y0) in enumerate(((("KH01", "KH04", "KH05", "KH06"), 60), (("KH07", "KH13", "KH02", "KH03"), 730))):
        for i, t in enumerate(ds):
            for j, st in enumerate(("broken", "repaired")):
                v = r.get((t, st)) or (r.get((t, None)) if j == 0 else None)
                if not v: continue
                im, u = v; k = min(460 / im.width, 280 / im.height, 1); q = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); x, y = 20 + i * 475, y0 + j * 325; to.paste(q, (x + (460 - q.width) // 2, y + (285 - q.height) // 2), q); d.text((x + 230, y + 300), f"{t} {TEN[t]}, {st or 'một bản'}, {u} px mỗi u".replace(".", ","), font=font(15, False), fill="#F3EFE6", anchor="mm")
    to.save(C / "to-kiem-D-ember.png")


if __name__ == "__main__": r = tach(); ghi(r); to_kiem(r)
