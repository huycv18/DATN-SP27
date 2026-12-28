"""GD-149: cắt hình sinh vật đã duyệt thành bộ phận có khớp, vẽ bù phần bị che, gom một ảnh và bảng khớp JSON cho game.
python -B -X utf8 cat.py DL-G01 [thư mục ảnh kiểm]  -> projects/game-moi/greybox-web/anh/sinh-vat/<mã>.webp, <mã>.json
Khai một con ở CON. Mọi điểm là px của tranh gốc. Bộ phận xếp từ sau ra trước.
 giu:  đa giác phần nhìn thấy, chỉ lấy px của tranh nằm trong đó mà không nằm trong bộ phận đứng trước.
 bu:   đa giác phần bị che cần vẽ bù, tô bằng màu kề bên. vien: các đường kẻ nét mực cho mép vừa vẽ bù.
 xoa:  đa giác xóa khỏi bộ phận này, ví dụ miệng in trên thân, `bu` sẽ tô lại. mauBu: màu da trong bóng cho chỗ bù rộng.
 chong: không trừ phần bộ phận đứng trước che, dùng cho hai đốt chung một khớp. an: mặc định ẩn, mã tự bật.
 tu:   lấy từ tấm khác: (file, đa giác trên tấm đó, điểm gốc trên tấm đó, độ xoay, độ phóng), đặt điểm gốc vào `xoay`. lap: đốt ống, xem dot_lap().
 xoay: điểm khớp. cha: bộ phận cha. goc: khoảng xoay an toàn, độ.
"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
D = Path(__file__).resolve().parent; C = D.parent; RA = C.parents[1] / "projects/game-moi/greybox-web/anh/sinh-vat"
D_ = "../../projects/game-moi/greybox-web/anh/tam-concept/D/"
DU = 24  # px dư ở cuối mỗi đốt lặp
MAT_DO = 432  # px mỗi u của ảnh bộ phận, gấp đôi tấm cũ để xoay không mờ

XANH = lambda c: (c[..., 2] - c[..., 0] > 60) & (c.max(2) > 110)  # màu cánh Driftmoth

CON = {
    "DL-G01": dict(
        tranh="16-concept-art-v2/driftlife/chinh/v2/driftmoth-thuong.png", muc="#101C3C", net=6,
        cu="tam-concept/C/DL-G01_drift.webp", neo=(72, 64), dat=(18, 34, 102),  # chỗ và bề rộng của tranh trong khung tấm cũ, 216 px mỗi u
        boPhan=[
            dict(ten="canhTruocT", cha="than", xoay=(436, 545), goc=(-35, 30), giu=[(0, 280), (300, 280), (452, 480), (460, 560), (396, 575), (250, 660), (0, 680)],
                 bu=[(446, 484), (480, 520), (470, 575), (400, 612), (320, 640), (262, 652), (236, 655), (300, 600), (396, 560)], vien=[[(236, 655), (275, 651), (330, 638), (400, 613), (455, 585)]]),
            dict(ten="canhTruocP", cha="than", xoay=(604, 545), goc=(-30, 35), giu=[(545, 474), (560, 440), (700, 230), (1000, 0), (1406, 0), (1406, 200), (1200, 640), (840, 640), (640, 565), (560, 480)],
                 bu=[(556, 462), (556, 560), (600, 582), (700, 602), (790, 618), (866, 628), (846, 615), (700, 560), (640, 548), (570, 480)], vien=[[(866, 628), (790, 618), (700, 602), (600, 580), (560, 565)]]),
            dict(ten="canhSauT", loai=XANH, cha="than", xoay=(425, 600), goc=(-30, 30), giu=[(400, 562), (370, 574), (330, 594), (300, 610), (270, 627), (250, 641), (236, 655), (200, 690), (200, 780), (420, 780), (462, 640), (430, 590)],
                 bu=[(396, 564), (430, 565), (462, 600), (458, 642), (446, 650), (410, 620)], vien=[[(396, 566), (430, 563), (458, 590)]]),
            dict(ten="canhSauP", loai=XANH, cha="than", xoay=(590, 603), goc=(-30, 30), giu=[(636, 557), (665, 561), (700, 568), (740, 580), (780, 596), (820, 611), (848, 621), (863, 631), (890, 641), (940, 680), (940, 821), (640, 821), (556, 660), (560, 636), (600, 580)],
                 bu=[(646, 558), (600, 556), (560, 585), (556, 640), (566, 662), (600, 640), (640, 600)], vien=[[(648, 560), (605, 556), (570, 575)], [(566, 660), (557, 630), (560, 595)]]),
            dict(ten="rauT", cha="than", xoay=(482, 478), goc=(-35, 35), giu=[(400, 300), (490, 300), (492, 462), (488, 472), (474, 476), (466, 460), (400, 400)], bu=[(470, 455), (492, 450), (500, 505), (478, 510)], vien=[[(470, 462), (479, 508)], [(491, 455), (499, 503)]]),
            dict(ten="rauP", cha="than", xoay=(530, 465), goc=(-35, 35), giu=[(500, 230), (605, 230), (600, 340), (541, 420), (540, 456), (521, 462), (514, 440), (500, 320)], bu=[(515, 440), (538, 440), (542, 500), (520, 500)], vien=[[(516, 445), (520, 498)], [(538, 445), (541, 498)]]),
            dict(ten="than", chong=1, loai=XANH, cha=None, xoay=(515, 565), goc=(-20, 20),
                 giu=[(433, 508), (437, 494), (446, 483), (460, 477), (472, 469), (484, 463), (497, 456), (515, 451), (530, 449), (545, 449), (556, 451), (560, 458), (562, 470), (566, 479), (570, 489), (574, 499), (580, 508), (591, 515), (601, 520), (612, 530), (620, 539), (627, 550), (630, 562), (628, 576), (623, 590), (613, 602), (597, 613), (592, 622), (580, 629), (568, 631), (563, 637), (566, 658), (555, 673), (540, 684), (520, 690), (500, 685), (480, 673), (466, 656), (458, 641), (450, 641), (437, 635), (428, 623), (413, 615), (403, 599), (401, 592), (394, 582), (392, 568), (396, 554), (398, 545), (403, 530), (410, 518), (422, 509)],
                 # chỗ chân râu cắm vào lông: tô lại màu lông
                 bu=[(466, 480), (468, 472), (492, 460), (516, 451), (545, 451), (545, 480), (500, 492), (470, 492)], xoa=[[(464, 462), (494, 452), (496, 480), (468, 484)], [(514, 444), (544, 444), (546, 470), (518, 472)]],
                 vien=[[(460, 477), (472, 469), (484, 463), (497, 456), (515, 452), (530, 450), (545, 450), (556, 453)], [(556, 453), (562, 470), (570, 489), (580, 508), (601, 520), (620, 539), (628, 552), (629, 564)]]),
        ]),
    # Pha 1: con đứng yên quanh trụ. 70,54 px mỗi u như tấm cũ.
    "BS-1-p1": dict(tranh=D_ + "BS-1_p1.webp", muc="#1B1A2E", net=3, cu="tam-concept/D/BS-1_p1.webp", mat=70.54, matCu=70.54, neo=(191, 255.5), dat=(0, 0, 382), boPhan=[
        dict(ten="than", cha=None, mauBu="#5E4F68", xoay=(190, 300), goc=(-6, 6), giu=[(0, 0), (382, 0), (382, 403), (0, 403)], bu=[(262, 68), (298, 74), (325, 96), (341, 125), (341, 165), (325, 195), (296, 220), (262, 228), (228, 219), (200, 199), (183, 174), (182, 145), (193, 115), (210, 90), (232, 76)]),
        dict(ten="dau", cha="than", xoay=(262, 148), goc=(-14, 14), giu=[(262, 65), (280, 67), (298, 71), (313, 82), (325, 93), (335, 108), (341, 125), (344, 145), (341, 165), (335, 183), (325, 198), (312, 212), (296, 223), (278, 229), (262, 231), (244, 228), (228, 222), (212, 213), (200, 202), (190, 190), (183, 176), (179, 160), (179, 145), (184, 130), (190, 115), (198, 102), (206, 89), (218, 80), (232, 73), (246, 68)]),
    ]),
    # Pha 2: rời trụ, 99 px mỗi u như tấm cũ.
    "BS-1-p2": dict(tranh=D_ + "BS-1_p2.webp", muc="#1B1A2E", net=3, cu="tam-concept/D/BS-1_p2.webp", mat=99, matCu=99, neo=(245, 204.1), dat=(0, 0, 490), boPhan=[
        dict(ten="duoi3", cha="duoi2", chong=1, xoay=(120, 56), goc=(-35, 35), giu=[(105, 0), (150, 0), (150, 50), (140, 66), (122, 72), (100, 66), (90, 50)]),
        dict(ten="duoi2", cha="duoi1", chong=1, xoay=(121, 104), goc=(-30, 30), giu=[(92, 46), (108, 38), (122, 36), (138, 40), (146, 50), (147, 76), (149, 100), (150, 120), (138, 134), (118, 138), (92, 128)]),
        dict(ten="duoi1", cha="dot1", chong=1, xoay=(158, 172), goc=(-28, 28), giu=[(92, 90), (110, 78), (130, 74), (148, 82), (151, 100), (150, 124), (170, 140), (188, 166), (187, 200), (172, 226), (150, 232), (125, 212), (105, 185), (94, 150)]),
        dict(ten="dot1", cha="than", chong=1, xoay=(212, 192), goc=(-22, 22), giu=[(156, 97), (168, 102), (184, 104), (200, 108), (222, 130), (236, 160), (240, 195), (232, 232), (214, 262), (186, 258), (150, 233), (138, 212), (134, 178), (140, 150), (148, 130)], mauBu="#6A5A75", xoa=[[(136, 234), (162, 217), (186, 210), (208, 211), (222, 238), (216, 264), (180, 260)]], bu=[(148, 226), (175, 212), (208, 209), (222, 236), (212, 262), (184, 254), (162, 242)], vien=[[(146, 230), (180, 252), (208, 262)]]),
        dict(ten="c1Goc", cha="than", xoay=(372, 180), goc=(-35, 45), chong=1, giu=[(366, 148), (400, 149), (426, 158), (440, 176), (436, 196), (420, 210), (402, 206), (376, 208), (366, 205)]),
        dict(ten="c1Khuyu", cha="c1Goc", xoay=(418, 184), goc=(-50, 50), chong=1, giu=[(398, 176), (406, 158), (426, 158), (444, 180), (455, 200), (466, 214), (426, 238), (412, 216), (400, 204)]),
        dict(ten="c1Mong", cha="c1Khuyu", xoay=(440, 218), goc=(-40, 40), chong=1, giu=[(419, 228), (430, 209), (445, 199), (461, 202), (472, 218), (490, 232), (490, 295), (460, 295), (456, 262), (440, 254), (426, 245)]),
        dict(ten="than", cha=None, chong=1, xoay=(290, 200), goc=(-25, 25), giu=[(192, 190), (198, 165), (206, 146), (218, 134), (222, 128), (200, 96), (214, 94), (240, 108), (258, 104), (300, 100), (368, 120), (378, 160), (378, 210), (368, 250), (345, 275), (300, 292), (262, 290), (252, 280), (244, 272), (215, 262), (198, 250), (192, 222)],
             mauBu="#5E4F68", xoa=[[(298, 84), (326, 85), (344, 98), (360, 114), (368, 140), (369, 156), (359, 184), (340, 200), (315, 207), (285, 200), (263, 184), (249, 158), (249, 142), (257, 114), (273, 97), (286, 89)], [(252, 217), (258, 225), (271, 227), (281, 221), (283, 208), (322, 209), (345, 205), (356, 196), (362, 208), (370, 203), (368, 226), (359, 246), (344, 262), (324, 277), (300, 286), (279, 285), (274, 266), (266, 247), (255, 231)], [(222, 238), (240, 229), (258, 234), (272, 250), (282, 290), (232, 280), (208, 264)]],
             bu=[(298, 82), (330, 84), (362, 114), (371, 150), (370, 205), (365, 238), (346, 264), (302, 286), (262, 285), (236, 276), (208, 264), (214, 236), (240, 212), (246, 150), (258, 112), (274, 95)], vien=[[(208, 262), (236, 276), (262, 286), (300, 289), (325, 281), (347, 266), (362, 248), (371, 226), (373, 205)]]),
        dict(ten="khoang", cha="than", an=1, xoay=(318, 246), goc=(0, 0), tu=(D_ + "BS-1_p2_open.webp", [(243, 128), (262, 116), (292, 112), (322, 116), (338, 132), (346, 150), (351, 172), (345, 200), (328, 220), (300, 231), (275, 230), (258, 218), (246, 200), (238, 176), (236, 150)], (293, 171), 0, .8)),
        dict(ten="loi", cha="khoang", an=1, xoay=(318, 246), goc=(-8, 8), tu=(D_ + "BS-1_p2_open.webp", [(279, 126), (301, 144), (309, 157), (312, 170), (307, 190), (303, 213), (287, 198), (274, 181), (267, 163), (273, 145)], (290, 170), 0, .8)),
        dict(ten="voT", cha="than", chong=1, xoay=(263, 240), goc=(-20, 10), giu=[(251, 216), (258, 223), (270, 225), (279, 220), (281, 209), (295, 207), (321, 212), (323, 235), (319, 260), (306, 283), (296, 288), (277, 286), (273, 266), (266, 248), (254, 231)]),
        dict(ten="voP", cha="than", chong=1, xoay=(366, 226), goc=(-10, 20), giu=[(324, 210), (345, 205), (355, 195), (362, 206), (370, 201), (370, 226), (361, 247), (346, 264), (325, 279), (300, 288), (317, 265), (324, 240)]),
        dict(ten="dau", cha="than", chong=1, xoay=(308, 148), goc=(-16, 16), giu=[(298, 80), (312, 82), (326, 81), (338, 86), (347, 96), (354, 103), (362, 111), (368, 124), (372, 140), (373, 155), (369, 170), (363, 184), (353, 195), (343, 203), (330, 209), (315, 211), (300, 209), (285, 204), (272, 197), (260, 186), (251, 173), (246, 159), (245, 143), (248, 127), (253, 113), (260, 101), (271, 93), (285, 85)]),
        dict(ten="c2Goc", cha="than", xoay=(202, 236), goc=(-40, 40), chong=1, giu=[(208, 212), (180, 211), (140, 225), (112, 245), (97, 268), (94, 290), (106, 304), (128, 306), (143, 294), (144, 281), (156, 269), (180, 261), (204, 259), (214, 248), (216, 226)]),
        dict(ten="c2Khuyu", cha="c2Goc", xoay=(119, 282), goc=(-50, 50), chong=1, giu=[(94, 278), (104, 262), (122, 257), (140, 264), (146, 280), (146, 292), (156, 314), (160, 332), (110, 337), (98, 315)]),
        dict(ten="c2Mong", cha="c2Khuyu", xoay=(132, 326), goc=(-40, 40), chong=1, giu=[(107, 332), (119, 314), (138, 308), (156, 317), (164, 332), (172, 360), (168, 411), (140, 411), (124, 365), (110, 350)]),
        dict(ten="c3Goc", cha="than", xoay=(250, 250), goc=(-40, 40), chong=1, giu=[(272, 262), (262, 240), (245, 228), (226, 235), (208, 256), (194, 283), (190, 304), (202, 318), (224, 318), (237, 306), (238, 291), (248, 279), (264, 274)]),
        dict(ten="c3Khuyu", cha="c3Goc", xoay=(214, 296), goc=(-50, 50), chong=1, giu=[(189, 292), (200, 276), (220, 270), (237, 279), (240, 294), (240, 302), (252, 314), (262, 328), (216, 344), (196, 326)]),
        dict(ten="c3Mong", cha="c3Khuyu", xoay=(236, 330), goc=(-40, 40), chong=1, giu=[(211, 338), (221, 320), (240, 313), (256, 319), (266, 335), (290, 360), (285, 411), (255, 411), (240, 366), (222, 356)]),
    ]),
    # Bộ dây dùng chung cho đâm càng, quật xúc tu: nằm ngang, gốc bên trái, ngọn bên phải. Xếp đốt nối nhau theo trục ngang, mỗi đốt dài đúng `o` rộng.
    "BS-1-day": dict(muc="#1B1A2E", net=3, mat=108, khung=(420, 300), neo=(0, 60), boPhan=[
        dict(ten="dotXT", cha=None, xoay=(0, 60), goc=(-30, 30), lap=dict(cao=92, phu=None)),
        dict(ten="dotCang", cha=None, xoay=(0, 180), goc=(-30, 30), lap=dict(cao=80, phu=(133, 112, 134))),
        dict(ten="dauDut", cha=None, xoay=(200, 60), goc=(-40, 40), tu=(D_ + "BS-1_NEO-N_broken.webp", [(84, 176), (92, 170), (110, 168), (124, 168), (129, 172), (141, 190), (152, 199), (157, 210), (143, 220), (131, 234), (124, 231), (113, 238), (112, 250), (104, 247), (97, 228), (89, 204)], (107, 174), -62, 1.75)),
        dict(ten="mong", cha=None, xoay=(200, 180), goc=(-40, 40), tu=("16-concept-art-v2/driftlife/trang-thai/gen/scrapmaw-quet-roi-to-a-1.png", [(45, 545), (41, 500), (55, 460), (80, 436), (90, 440), (80, 470), (95, 514), (108, 520), (120, 560), (116, 562), (110, 552), (98, 548), (84, 549), (68, 558), (60, 572), (62, 586), (54, 580)], (87, 556), 112, 1.5)),
    ]),
}


def mat_na(co, da):
    im = Image.new("L", (co[0] * 2, co[1] * 2)); ImageDraw.Draw(im).polygon([(x * 2, y * 2) for x, y in da], fill=255); return np.asarray(im.resize(co, Image.BOX), float) / 255



def mo(f):
    """Mở tấm nguồn. Tranh gốc nền xanh lá thì khử nền."""
    im = Image.open(C / f)
    if im.mode == "RGBA": return np.asarray(im, float)
    c = np.asarray(im.convert("RGB"), float); nen = np.median(c[:8].reshape(-1, 3), 0); k = np.clip((c[..., 1] - np.maximum(c[..., 0], c[..., 2])) / (nen[1] - max(nen[0], nen[2])), 0, 1); a = 1 - k
    return np.dstack([np.clip((c - k[..., None] * nen) / np.maximum(a, .02)[..., None], 0, 255), a * 255])


def tu_tam(b, co):
    """Mảnh lấy từ tấm khác, đưa vào khung của con này."""
    f, da, (gx, gy), do, tl = b["tu"]; g = mo(f); g[..., 3] *= mat_na((g.shape[1], g.shape[0]), da); l, _ = nd.label(g[..., 3] > 20); n = np.bincount(l.ravel()); n[0] = 0; g[..., 3] *= l == n.argmax()
    r = np.radians(do); m = np.array([[np.cos(r), np.sin(r)], [-np.sin(r), np.cos(r)]]) / tl; x, y = b["xoay"]; d = np.array([gx, gy]) - m @ np.array([x, y])
    return np.asarray(Image.fromarray(g.round().clip(0, 255).astype("uint8"), "RGBA").convert("RGBa").transform(co, Image.AFFINE, (*m[0], d[0], *m[1], d[1]), Image.BICUBIC).convert("RGBA"), float)


def dot_lap(b, co):
    """Duỗi thẳng đoạn ống của xúc tu trong BS-1_NEO-N rồi trộn hai đầu cho xếp nối không thấy vết. phu: màu trung bình muốn đổi sang."""
    g = Image.open(C / (D_ + "BS-1_NEO-N.webp")).convert("RGBA"); H = b["lap"]["cao"]; L, P = 160, 44; n = np.array([-.555, .832]) * -2
    t1, t2, d2, d1 = np.array([450, 148.]) - n, np.array([590, 228.]) - n, np.array([533, 313.]) + n, np.array([405, 215.]) + n
    v = np.asarray(g.transform((L * 2, H * 2), Image.QUAD, (*t1, *d1, *d2, *t2), Image.BICUBIC).resize((L, H), Image.BOX).convert("RGB"), float)
    w = (np.arange(P) / P)[None, :, None]; o = v[:, :L - P].copy(); o[:, :P] = v[:, :P] * w + v[:, L - P:] * (1 - w)
    if b["lap"]["phu"]: giua = o[H // 4:-H // 4].reshape(-1, 3); o = (o - giua.mean(0)) * .95 + np.array(b["lap"]["phu"], float) * np.clip(o.mean(2, keepdims=True) / giua.mean() * .15 + .85, 0, 1.2)
    for q, k in ((0, 1.), (1, 1.), (2, .8), (3, .3)): o[q] = o[q] * (1 - k) + np.array((27, 26, 46.)) * k; o[-1 - q] = o[-1 - q] * (1 - k) + np.array((27, 26, 46.)) * k
    o = np.concatenate([o, o[:, :DU]], 1)  # phần dư, đốt sau đè lên để lúc uốn không hở khe
    ra = np.zeros((co[1], co[0], 4)); x, y = b["xoay"]; ra[y - H // 2:y - H // 2 + H, x:x + o.shape[1]] = np.dstack([o.clip(0, 255), np.full(o.shape[:2], 255.)]); return ra


def cat(k):
    goc = np.asarray(Image.open(C / k["tranh"]).convert("RGBA"), float) if "tranh" in k else np.zeros((k["khung"][1], k["khung"][0], 4)); co = (goc.shape[1], goc.shape[0]); muc = np.array([int(k["muc"][i:i + 2], 16) for i in (1, 3, 5)], float)
    truoc = np.zeros(goc.shape[:2]); ra = []
    for b in reversed(k["boPhan"]):
        if "tu" in b or "lap" in b: ra.append((b, tu_tam(b, co) if "tu" in b else dot_lap(b, co))); continue
        m = mat_na(co, b["giu"]) * (1 - truoc if not b.get("chong") else 1)
        for x in b.get("xoa", []): m = m * (1 - mat_na(co, x))
        a = goc[..., 3] / 255 * m; rgb = goc[..., :3].copy()
        if b.get("loai"): a[b["loai"](rgb)] = 0  # màu của bộ phận đứng sau lọt vào đa giác
        thay = a.copy(); bu = mat_na(co, b["bu"]) > .5 if b.get("bu") else a > 2
        sach = nd.binary_erosion(a > .99, iterations=k["net"] + 1) & (np.abs(rgb - muc).max(2) > 90)  # chỉ lấy màu ở chỗ không dính nét mực
        i = nd.distance_transform_edt(~sach, return_distances=False, return_indices=True); to = nd.gaussian_filter(rgb[i[0], i[1]], (7, 7, 0))
        if b.get("mauBu"): h = np.array([int(b["mauBu"][q:q + 2], 16) for q in (1, 3, 5)], float); w = np.clip(nd.distance_transform_edt(~sach) / 14, 0, 1)[..., None] * .85; to = to * (1 - w) + h * w  # chỗ sâu ngả về màu da trong bóng
        khe = nd.binary_closing((a > .5) | bu, iterations=8) & nd.binary_dilation(bu, iterations=9)  # vùng bù cộng khe ở chỗ nối
        day = khe & (a < .995); gan = np.clip(1 - nd.distance_transform_edt(~day) / 5, 0, 1) * khe if day.any() else 0 * a
        rgb = rgb * (1 - gan[..., None]) + to * gan[..., None]; a = np.where(khe, 1, a)
        if b.get("vien"):
            im = Image.new("L", (co[0] * 2, co[1] * 2)); d = ImageDraw.Draw(im)
            for v in b["vien"]: d.line([(x * 2, y * 2) for x, y in v], fill=255, width=k["net"] * 2, joint="curve"); [d.ellipse((x * 2 - k["net"], y * 2 - k["net"], x * 2 + k["net"], y * 2 + k["net"]), fill=255) for x, y in (v[0], v[-1])]
            n = np.asarray(im.resize(co, Image.BOX), float) / 255; rgb = rgb * (1 - n[..., None]) + muc * n[..., None]; a = np.maximum(a, n)
        # bỏ vụn rời của bộ phận khác
        l, _ = nd.label(a > .05); n = np.bincount(l.ravel()); n[0] = 0; a = a * (l == n.argmax())
        a = np.minimum(a, nd.gaussian_filter(a, .8) * 1.25); ra.append((b, np.dstack([rgb, a * 255]).clip(0, 255)))
        truoc = np.maximum(truoc, thay)
    return ra[::-1], co


def xuat(ma):
    k = CON[ma]; bo, co = cat(k); x0, y0, w = k.get("dat", (0, 0, co[0])); mat = k.get("mat", MAT_DO); tl = mat / k.get("matCu", mat if "khung" in k else 216); ti = w * tl / co[0]  # px bộ phận trên px tranh
    trong_khung = lambda p: [round(p[0] * ti + x0 * tl, 2), round(p[1] * ti + y0 * tl, 2)]
    manh = []
    for b, a in bo:
        im = Image.fromarray(a.round().astype("uint8"), "RGBA"); g = im.getbbox(); bx = [g[0], g[1], g[2], g[3]] if "lap" in b else [int(np.floor(g[0] * ti)) - 1, int(np.floor(g[1] * ti)) - 1, int(np.ceil(g[2] * ti)) + 1, int(np.ceil(g[3] * ti)) + 1]; W, H = bx[2] - bx[0], bx[3] - bx[1]
        nho = im.convert("RGBa").transform((W * 4, H * 4), Image.AFFINE, (1 / ti / 4, 0, bx[0] / ti, 0, 1 / ti / 4, bx[1] / ti), Image.BICUBIC).resize((W, H), Image.BOX).convert("RGBA"); manh.append((b, nho, bx))
    x = y = h = 0; rong = 256 if ma.startswith("DL") else 512; cho = {}
    for b, im, _ in sorted(manh, key=lambda t: -t[1].height):
        if x + im.width > rong: x, y, h = 0, y + h + 2, 0
        cho[b["ten"]] = (x, y); x += im.width + 2; h = max(h, im.height)
    to = Image.new("RGBA", (rong, (y + h + 3) // 4 * 4)); dong = []
    for z, (b, im, bx) in enumerate(manh):
        X, Y = cho[b["ten"]]; to.paste(im, (X, Y))
        dong.append(dict(ten=b["ten"], cha=b["cha"], o=[X, Y, im.width, im.height], dat=[round(bx[0] + x0 * tl, 2), round(bx[1] + y0 * tl, 2)], xoay=trong_khung(b["xoay"]), z=z, goc=list(b["goc"]), **({"an": True} if b.get("an") else {}), **({"buoc": im.width - DU} if "lap" in b else {})))
    khung = k["khung"] if "khung" in k else Image.open(RA.parent / k["cu"]).size; RA.mkdir(exist_ok=True); to.save(RA / f"{ma}.webp", quality=92, alpha_quality=100, method=6)
    du = dict(ma=ma, anh=f"sinh-vat/{ma}.webp", pxPerU=mat, khung=dict(w=round(khung[0] * tl), h=round(khung[1] * tl), neo=[round(v * tl, 2) for v in k["neo"]]), boPhan=dong)
    (RA / f"{ma}.json").write_text(json.dumps(du, ensure_ascii=False, indent=1).replace("\n    ", " ").replace("\n   ]", "]").replace("\n   }", " }") + "\n", "utf8"); json.loads((RA / f"{ma}.json").read_text("utf8"))
    print(ma, to.size, (RA / f"{ma}.webp").stat().st_size // 1024, "KB", len(dong), "bộ phận"); return du, to, bo, co


def rap(du, to, goc={}, hien=()):
    """Ráp bằng đúng bảng JSON. goc: { tên: độ } hoặc { tên: (độ, co dọc theo trục cánh) }."""
    K = 4; ten = {b["ten"]: b for b in du["boPhan"]}; W, H = du["khung"]["w"] * K, du["khung"]["h"] * K; o = Image.new("RGBA", (W, H))
    def bien(b):
        q = goc.get(b["ten"], 0); q, sx = q if isinstance(q, tuple) else (q, 1); r = np.radians(q); x, y = b["xoay"]
        m = np.array([[1, 0, x], [0, 1, y], [0, 0, 1.]]) @ np.array([[np.cos(r) * sx, -np.sin(r), 0], [np.sin(r) * sx, np.cos(r), 0], [0, 0, 1]]) @ np.array([[1, 0, -x], [0, 1, -y], [0, 0, 1.]])
        return (bien(ten[b["cha"]]) if b["cha"] else np.eye(3)) @ m
    for b in sorted(du["boPhan"], key=lambda b: b["z"]):
        if b.get("an") and b["ten"] not in hien: continue
        X, Y, w, h = b["o"]; im = to.crop((X, Y, X + w, Y + h)); m = np.diag([K, K, 1.]) @ bien(b) @ np.array([[1, 0, b["dat"][0]], [0, 1, b["dat"][1]], [0, 0, 1.]]); n = np.linalg.inv(m)
        o.alpha_composite(im.convert("RGBa").transform((W, H), Image.AFFINE, (*n[0], *n[1]), Image.BICUBIC).convert("RGBA"))
    return o


if __name__ == "__main__":
    ma = sys.argv[1]; du, to, bo, co = xuat(ma)
    if len(sys.argv) > 2:
        S = Path(sys.argv[2])
        for b, a in bo: Image.fromarray(a.round().astype("uint8"), "RGBA").save(S / f"bp-{b['ten']}.png")
        rap(du, to).save(S / "rap.png")
