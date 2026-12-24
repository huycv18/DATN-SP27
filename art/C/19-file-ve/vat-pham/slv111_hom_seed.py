"""ART-66: file vẽ nhiều lớp của hòm SLV-111. Chỉ đọc ảnh gốc, không sinh ảnh. Ghi file bằng art/tools/file-ve/file_ve.py.
python -B -X utf8 slv111_hom_seed.py -> SLV-111-hom-seed.psd, .pcraft (không vào git) và SLV-111-soi.png.

bo_phan() trả danh sách từ trên xuống, mỗi bộ phận là dict: ten, mau (RGB đã bỏ nét, vẽ đủ cả chỗ khuất), phu (độ phủ của mảng màu),
net (độ đục nét mực, đi lại thành đường liền), chi_tiet (đường may, vết xước), bong_do (độ đục mảng bóng đổ, màu MAU_BONG, nhân lên thứ nằm dưới), gach (nét gạch trong bóng đổ)."""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from scipy import ndimage as nd

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools" / "file-ve"))
import file_ve as fv

T = Path(__file__).resolve().parent
GOC = T.parents[1] / "16-concept-art-v2" / "icon-vat-pham" / "goc" / "slv-b-v1-1.png"
O = (779, 98, 779 + 539, 98 + 547)  # khung hòm trên ảnh gốc, mọi tọa độ dưới đây tính trong khung này
W, H = 539, 547
YY, XX = np.mgrid[:H, :W].astype(float)

# đường viền từng bộ phận, đi giữa nét mực. Chỗ khuất nối theo cạnh thấy được
QUAI = [(138, 172), (146, 130), (153, 100), (163, 80), (178, 66), (200, 56), (240, 41), (300, 20), (318, 14), (335, 13), (352, 17), (378, 33), (395, 45), (405, 60), (411, 85), (416, 118), (400, 124), (384, 131), (376, 129), (360, 119), (338, 106), (334, 90), (331, 80), (300, 87), (260, 102), (236, 113), (225, 122), (217, 140), (212, 165), (209, 189), (195, 194), (182, 198), (174, 196), (160, 187)]
DE_T = [(120, 172), (125, 163), (138, 158), (158, 148), (172, 148), (190, 157), (208, 169), (221, 179), (228, 190), (225, 199), (215, 204), (195, 212), (180, 216), (165, 212), (140, 196), (123, 183)]
DE_P = [(322, 103), (324, 95), (334, 92), (350, 85), (375, 80), (395, 89), (414, 101), (424, 107), (432, 115), (432, 124), (425, 133), (405, 143), (390, 147), (378, 144), (360, 131), (338, 115)]
NAP = [(15, 215), (15, 240), (20, 256), (28, 266), (60, 285), (100, 309), (140, 334), (155, 343), (175, 348), (195, 345), (220, 336), (270, 316), (318, 298), (360, 283), (395, 270), (440, 252), (482, 234), (505, 224), (518, 212), (524, 195), (525, 165), (521, 145), (510, 133), (490, 118), (450, 93), (408, 68), (380, 51), (354, 37), (338, 32), (318, 36), (290, 48), (240, 72), (190, 96), (148, 117), (100, 139), (60, 158), (35, 173), (22, 190)]
KHOA_T = [(243, 294), (233, 297.5), (226.5, 306), (226, 315), (228, 322.5), (231.4, 328), (231, 340), (230.8, 380), (232.6, 390), (238, 397.5), (247, 402), (256, 402.3), (263, 400.6), (284.5, 392.5), (303, 385), (312, 377), (317, 366), (317.5, 345), (317.6, 305), (319, 290), (315, 279), (309.5, 272), (303, 269.8), (292, 273.8), (263, 285.6)]
KHOA_P = [(409.9, 229.6), (400.2, 233.1), (393.9, 241.6), (393.4, 250.6), (395.4, 258.1), (398.7, 263.6), (398.3, 275.6), (398.1, 315.6), (399.9, 325.6), (405.1, 333.1), (413.8, 337.6), (422.6, 337.9), (429.3, 336.2), (450.2, 328.1), (468.1, 320.6), (476.9, 312.6), (481.7, 301.6), (482.2, 280.6), (482.3, 240.6), (483.7, 225.6), (479.8, 214.6), (474.4, 207.6), (468.1, 205.4), (457.5, 209.4), (429.3, 221.2)]
GOC_T = [(20, 370), (15, 380), (15, 405), (18, 420), (28, 437), (40, 449), (51, 455), (50, 440), (50, 420), (47, 403), (38, 390), (25, 380)]
GOC_G = [(133, 510), (133, 478), (137, 467), (145, 462), (155, 464), (165, 468), (180, 470), (192, 467), (203, 465), (213, 469), (220, 478), (223, 490), (222, 515), (216, 522), (200, 530), (180, 533), (160, 529), (142, 518)]
GOC_P = [(518, 330), (521, 340), (521, 365), (516, 385), (502, 400), (488, 408), (480, 409), (482, 398), (482, 380), (482, 368), (488, 357), (497, 349), (510, 341)]
# nét cấu tạo trong lòng khóa (bề dày, các điểm): đầu trục trái, mép dưới và đầu trục phải, cạnh vát bên trái
TRUC = {"khoa_t": [(3, [(244, 295), (249, 299.4), (252.6, 306), (254.3, 314), (254.5, 328)]), (3.2, [(254.5, 326), (278, 317.6), (302, 308.8), (305, 305), (304.5, 294), (302, 285), (297, 278), (292.6, 275)]), (2, [(241, 332), (240.8, 377.5), (242, 387.5), (245, 395), (250.8, 400.6)])],
        "khoa_p": [(3, [(410.5, 230), (416, 235.6), (420, 242.5), (421, 250), (421, 265)]), (3.2, [(421, 262.5), (445, 253.8), (468, 245), (470.3, 241), (470.5, 230), (468, 220), (463, 213.8), (458.6, 210.6)]), (2, [(408.3, 268), (408.3, 312.5), (409.3, 322.5), (412.4, 330.6), (417.4, 335.6)])]}
MAU_BONG = np.array((.2, .29, .47))  # một màu bóng đổ cho cả hòm, đo từ tranh gốc
BONG_QUAI = [(200, 147), (220, 140), (322, 107), (345, 99), (386, 128), (360, 135), (237, 172), (222, 178), (200, 180)]
# thân: miệng hòm (thấp hơn mép nắp 14 px nên bình thường khuất), các góc trái, gần, phải, xa
MIENG = [(20, 247), (178, 341), (517, 210), (359, 116)]
THAN = [(20, 247), (20, 439), (178, 534), (517, 392), (517, 210), (359, 116)]
THEM = 1.0  # cộng vào bề dày đo được, vì mép nét tan dần nên phép đo hụt. Dò cho lệch ít nhất


def cong(P, n=12, kin=True):
    """Đường trơn qua các điểm (Catmull-Rom)."""
    P = np.array(P, float)
    if not kin:
        return cong(np.concatenate([[2 * P[0] - P[1]], P, [2 * P[-1] - P[-2]]]), n)[n:-2 * n + 1]
    a, b, c, d = np.roll(P, 1, 0), P, np.roll(P, -1, 0), np.roll(P, -2, 0)
    t = np.linspace(0, 1, n, endpoint=False)[:, None, None]
    return (.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3)).transpose(1, 0, 2).reshape(-1, 2)


def bo_goc(P, ban_kinh):
    """Đa giác bo tròn góc, mỗi góc một khoảng cắt."""
    ra = []
    P = np.array(P, float)
    for a, b, c, r in zip(np.roll(P, 1, 0), P, np.roll(P, -1, 0), ban_kinh):
        u, v = b + (a - b) / np.hypot(*(a - b)) * r, b + (c - b) / np.hypot(*(c - b)) * r
        t = np.linspace(0, 1, 10)[:, None]
        ra.append((1 - t) ** 2 * u + 2 * t * (1 - t) * b + t ** 2 * v)
    return np.concatenate(ra)


def to_day(P, S=8):
    """Độ phủ 0..1 của đa giác, mép mềm."""
    m = Image.new("L", (W * S, H * S))
    ImageDraw.Draw(m).polygon([((x + .5) * S, (y + .5) * S) for x, y in P], fill=255)
    return np.asarray(m.resize((W, H), Image.BOX), float) / 255


def cach(P):
    """Khoảng cách từ mỗi điểm ảnh tới đường gấp khúc."""
    m = np.ones((H * 4, W * 4), bool)
    im = Image.new("1", (W * 4, H * 4), 1)
    ImageDraw.Draw(im).line([((x + .5) * 4, (y + .5) * 4) for x, y in [*P, P[0]]], fill=0)
    m = np.asarray(im)
    return nd.zoom(nd.distance_transform_edt(m), .25, order=1, grid_mode=True, mode="nearest") / 4


def hut_net(P, toi, khuat, tam=4):
    """Kéo đường viền vào đúng giữa nét mực. Chỗ khuất sau bộ phận khác thì nối tiếp độ lệch của hai đầu thấy được."""
    q = np.concatenate([np.linspace(a, b, max(1, round(np.hypot(*(b - a)) / 1.5)), endpoint=False) for a, b in zip(P, np.roll(P, -1, 0))])
    P = q
    t = np.roll(P, -2, 0) - np.roll(P, 2, 0)
    n = np.stack([-t[:, 1], t[:, 0]], 1) / (np.hypot(*t.T)[:, None] + 1e-9)
    s = np.arange(-tam, tam + .1, .5)
    q = P[:, None] + n[:, None] * s[None, :, None]
    w = nd.map_coordinates(toi, [q[..., 1], q[..., 0]], order=1) ** 2 + 1e-6
    d, thay = (w * s).sum(1) / w.sum(1), (w.max(1) > .4) & (nd.map_coordinates(khuat.astype(float), [P[:, 1], P[:, 0]], order=1) < .1)
    d = np.interp(np.arange(len(P)), np.flatnonzero(thay), d[thay], period=len(P))
    day = np.interp(np.arange(len(P)), np.flatnonzero(thay), nd.median_filter(w.sum(1)[thay] * .5 + THEM, 9), period=len(P))  # tổng độ tối ngang nét
    return P + n * nd.gaussian_filter1d(d, 2, mode="wrap")[:, None], nd.gaussian_filter1d(np.clip(day, 3, 5.6), 6, mode="wrap")


def di_net(P, day, kin=True, S=8):
    """Đi lại nét mực liền theo đường P, bề dày đổi dần theo từng điểm."""
    m = Image.new("L", (W * S, H * S))
    d = ImageDraw.Draw(m)
    Q = [((x + .5) * S, (y + .5) * S) for x, y in P]
    day = np.broadcast_to(day, len(Q)) * S / 2
    for i, (q, k) in enumerate(zip(Q, day)):
        d.ellipse((q[0] - k, q[1] - k, q[0] + k, q[1] + k), fill=255)
        if i or kin:
            d.line([Q[i - 1], q], fill=255, width=max(1, round(2 * k)))
    return np.asarray(m.resize((W, H), Image.BOX), float) / 255


def lap(anh, biet, sx, sy, doc=0.):
    """Vẽ bù: trung bình có trọng số của vùng đã biết, kéo dài theo hướng có độ dốc `doc` (y trên x)."""
    def nghieng(a, d, o=1):
        return nd.map_coordinates(a, [YY + d * XX, XX], order=o, mode="nearest") if doc else a
    b = nghieng(biet.astype(float), doc)
    tu = [nd.gaussian_filter(nghieng(anh[..., c] * biet, doc), (sy, sx)) for c in range(3)]
    ma = nd.gaussian_filter(b, (sy, sx)) + 1e-9
    return np.dstack([nghieng(q / ma, -doc) for q in tu])


def hat(anh, mau, mam=3):
    """Hạt giấy cùng độ mạnh với vùng mẫu."""
    r = (anh.mean(2) - nd.gaussian_filter(anh.mean(2), 2))[mau]
    n = nd.gaussian_filter(np.random.default_rng(mam).normal(size=(H, W)), .8)
    return (n / n.std() * np.clip(r, *np.percentile(r, (10, 90))).std())[..., None]


def bo_phan():
    goc = Image.open(GOC).convert("RGBA").crop(O)
    A = np.asarray(goc).astype(float)
    al, G = A[..., 3] / 255, A[..., :3]
    i = nd.distance_transform_edt(al < .9, return_distances=False, return_indices=True)
    G = np.where((al < .9)[..., None], G[i[0], i[1]], G)
    L = G.mean(2)
    muc = np.median(G[(L < 60) & (al > .99)], 0)
    toi = np.clip((110 - L) / 60, 0, 1) * (al > .5)
    gan = lambda m, n: nd.binary_dilation(m, iterations=n) if n else m
    trong_da_giac = lambda P: to_day(P) > .5

    # ---- đường viền: kéo vào giữa nét gốc rồi đi lại nét
    THU_TU = dict(quai=QUAI, de_t=DE_T, de_p=DE_P, khoa_t=KHOA_T, khoa_p=KHOA_P, goc_t=GOC_T, goc_g=GOC_G, goc_p=GOC_P, nap=NAP)  # trên xuống
    vien, day, vung, thay, che = {}, {}, {}, {}, np.zeros((H, W), bool)
    for t, P in THU_TU.items():
        vien[t], day[t] = hut_net(cong(P), toi, gan(che, 5))
        vung[t] = trong_da_giac(vien[t])
        thay[t] = vung[t] & ~che
        che |= vung[t]
    dut, day_than = hut_net(bo_goc(THAN, (16, 34, 22, 30, 16, 24)), toi, gan(che, 5))
    vung["than"] = trong_da_giac(dut)
    thay["than"] = vung["than"] & ~che
    net = {t: di_net(vien[t], day[t]) for t in vien}
    truc = {t: np.max([di_net(cong(q, kin=False), k, kin=False) for k, q in ds], 0) * vung[t] for t, ds in TRUC.items()}
    sat_vien = np.max([*net.values(), di_net(dut, day_than)], 0) > .02  # chỗ nét viền đi qua
    muc_goc = gan(L < 88, 2) | gan(sat_vien, 2) | gan(truc["khoa_t"] + truc["khoa_p"] > .02, 2)
    sach = lambda t: thay[t] & ~muc_goc  # màu trơn, không dính nét

    def bo_net(t, biet=None, sx=3, sy=3):
        """Màu của phần thấy được, chỗ có nét thì lấp bằng màu cạnh đó trong cùng bộ phận."""
        biet = sach(t) if biet is None else biet
        j = nd.distance_transform_edt(~biet, return_distances=False, return_indices=True)
        m = lap(G, biet, sx, sy)
        m = np.where((nd.gaussian_filter(biet.astype(float), (sy, sx)) > .02)[..., None], m, G[j[0], j[1]])
        giu = biet | thay[t] & (L >= 88) & (np.abs(G - m).max(2) < 18)  # sát nét mà màu chưa ngả mực thì giữ nguyên hạt giấy gốc
        return np.where(giu[..., None], G, m + hat(G, sach("quai")))

    def net_trong(t, mau):
        """Độ đục của nét mực nằm trong lòng bộ phận: giải G = mực và màu trộn lại. Tách nét cấu tạo (dính viền, dài) và chi tiết rời."""
        q = ((G - mau) * (muc - mau)).sum(2) / np.maximum(((muc - mau) ** 2).sum(2), 1)
        o = gan((L < 88) & thay[t], 2) & thay[t] & ~gan(sat_vien, 2) & ~gan(truc.get(t, net["quai"] * 0) > .02, 2)
        q = np.where(o, np.clip(q * 1.05 - .05, 0, 1), 0)
        n, _ = nd.label(q > .2, np.ones((3, 3)))
        co = np.bincount(n.ravel())
        q = np.where(gan((co > 2)[n] & (n > 0), 1), q, 0)  # bỏ đốm rác
        dai = co > 150
        dai[0] = False
        lon = gan(dai[n], 2)
        return np.where(lon, q, 0), np.where(lon, 0, q)

    # ---- nắp: bù mặt sau quai, sau hai đế, sau nửa trên hai khóa
    tren = YY < np.interp(XX, (20, 175, 525), (212, 292, 160))  # mặt trên và mặt đứng, chia ở đường may
    bong_quai = nd.binary_closing(thay["nap"] & trong_da_giac([(205, 125), (240, 118), (330, 95), (345, 108), (385, 132), (250, 178), (232, 186), (205, 180)]) & (nd.gaussian_filter(G[..., 0], 1.2) < 112), iterations=2)
    s = sach("nap") & ~gan(bong_quai, 3)
    nen_nap = np.where(tren[..., None], lap(G, s & tren, 16, 16), lap(G, s & ~tren, 26, 3, -.385)) + hat(G, s)
    khuat = ~thay["nap"] | gan(che & ~vung["nap"], 1) | gan(bong_quai, 1) | gan(vung["quai"] | vung["de_t"] | vung["de_p"] | vung["khoa_t"] | vung["khoa_p"], 5)
    m_nap = np.where(khuat[..., None], nen_nap, bo_net("nap", s))
    ct = net_trong("nap", m_nap)
    ra = {"nap": dict(mau=m_nap, net=np.maximum(net["nap"], np.where(gan(bong_quai, 4), 0, ct[0])), chi_tiet=np.where(gan(bong_quai, 4), 0, ct[1]))}

    # ---- thân: bù sau nắp, sau hai khóa, sau ba góc bọc
    doi = lambda m, dx, dy: nd.shift(m.astype(float), (dy, dx), order=0) > .5
    vb = {"nap": np.any([doi(vung["nap"], 0, k) for k in range(1, 23, 3)], 0) & ~vung["nap"]}
    vb |= {t: np.any([doi(vung[t], k, 2 * k) for k in range(1, 12, 2)], 0) & ~vung[t] for t in ("khoa_t", "khoa_p")}
    s = sach("than") & ~gan(vb["nap"] | vb["khoa_t"] | vb["khoa_p"], 2)
    trai, gua, phai = XX < 162, (XX >= 162) & (XX < 193), XX > 500
    nen_than = np.zeros_like(G)
    for m in (trai, gua, ~trai & ~gua & ~phai, phai):
        nen_than[m] = lap(G, s & m, 4 if m is gua or m is phai else 14, 60)[m]
    nen_than += hat(G, s)
    thay_than = bo_net("than")
    ti = np.clip(nd.gaussian_filter(thay_than, (.6, .6, 0)) / nen_than, 0, 1)
    bong = {t: nd.binary_opening(v & thay["than"] & (nd.gaussian_filter(ti.min(2), 1.5) < .95), iterations=1) for t, v in vb.items()}
    bong["nap"] &= ~(bong["khoa_t"] | bong["khoa_p"]) | doi(vung["nap"], 0, 14)
    # bóng đổ vẽ lại: hình của vật dời đi, mép trơn, nằm trong thân
    than_ = to_day(dut)
    nap_, than_nap = to_day(vien["nap"]), to_day(vien["nap"] + (0, 11))
    do = {"nap": than_nap * than_ * .48}
    for t in ("khoa_t", "khoa_p"):
        do[t] = to_day(vien[t] + (6, 13)) * than_ * (1 - np.maximum(than_nap, nap_)) * .38
    het_bong = bong["nap"] | bong["khoa_t"] | bong["khoa_p"] | (np.max([*do.values()], 0) > 0)
    m_than = np.where((~thay["than"] | gan(che, 6) | gan(het_bong, 1))[..., None], nen_than, thay_than)
    ct = net_trong("than", np.where(het_bong[..., None], thay_than, m_than))
    ct = [np.where(gan(vung["nap"] | vung["khoa_t"] | vung["khoa_p"], 7), 0, q) for q in ct]
    S = 4
    may = Image.new("L", (W * S, H * S))  # đường may nối tiếp sau góc bọc
    for (x0, y0), (x1, y1) in (((46, 429), (26, 416)), ((132, 487), (176, 515)), ((222, 498), (180, 514)), ((484, 387), (512, 376))):
        k = max(1, round(np.hypot(x1 - x0, y1 - y0) / 14))
        for q in range(k):
            a, b = (q + .12) / k, (q + .72) / k
            ImageDraw.Draw(may).line([((x0 + (x1 - x0) * e + .5) * S, (y0 + (y1 - y0) * e + .5) * S) for e in (a, b)], fill=255, width=round(2.2 * S))
    may = np.asarray(may.resize((W, H), Image.BOX), float) / 255 * gan(che, 5)
    # miệng và lòng hòm
    mieng = bo_goc(MIENG, (16, 24, 16, 24))
    trong = np.mean(MIENG, 0) + (mieng - np.mean(MIENG, 0)) * (.95, .925)
    m_than = np.where((to_day(mieng) > 0)[..., None], np.array((236, 226, 220.)) + hat(G, s, 6), m_than)
    ra["than"] = dict(mau=m_than, phu=to_day(dut), net=np.max([di_net(dut, day_than), di_net(mieng, 3.8), ct[0]], 0), chi_tiet=np.maximum(ct[1], may))
    xa = MIENG[3]
    sau = np.clip((YY - np.interp(XX, (20, 359, 517), (247, 116, 210))) / 170, 0, 1)[..., None]
    m_long = np.where((XX < xa[0])[..., None], np.array((122, 112, 142.)), np.array((92, 86, 122.))) * (1 - .55 * sau) + hat(G, s, 5)
    ra["long"] = dict(mau=m_long, phu=to_day(trong), net=np.maximum(di_net(trong, 2.6), di_net([(xa[0], y) for y in np.arange(xa[1] + 8, 268, 1.)], 2, kin=False) * to_day(trong)), chi_tiet=np.zeros((H, W)))

    # ---- quai. Ảnh AI tô mặt trong của chân phải bằng màu nắp, vẽ lại bằng màu quai khuất sáng, giữ nét gạch
    trong_chan = hut_net(cong([(331, 80), (340, 76), (350, 74), (362, 76), (371, 87), (377, 105), (380, 129), (360, 119), (338, 106), (334, 92)]), toi, np.zeros((H, W), bool))[0]
    mat = to_day(trong_chan)
    m_quai = bo_net("quai", sach("quai") & (mat < .02))
    toi_dan = np.clip((YY - 74) / 50, 0, 1)[..., None]
    m_quai = m_quai * (1 - mat[..., None]) + ((104, 97, 128.) * (1 - toi_dan) + (150, 142, 168.) * toi_dan + hat(G, sach("quai"), 7)) * mat[..., None]
    ct = net_trong("quai", m_quai)
    lo = gan(mat > .02, 6)
    gach = np.clip((nd.gaussian_filter(L, 4) - L) / 45, 0, 1) * (cach(trong_chan) > 2.5) * (mat > .9)
    canh = di_net(trong_chan, 3) * (XX > 334 + (YY - 82).clip(0) * .9) * vung["quai"]  # mép giữa mặt trước và mặt trong
    ra["quai"] = dict(mau=m_quai, net=np.max([net["quai"], np.where(lo, 0, ct[0]), canh], 0), chi_tiet=np.where(lo, gach, ct[1]))

    # ---- hai đế quai: phần khuất dưới chân quai, và mép đế phải bị lem màu nắp
    for t in ("de_t", "de_p"):
        biet = sach(t) & ~gan(G[..., 1] > G[..., 0] + 2, 2) & (L > 170)
        ra[t] = dict(mau=lap(G, biet, 14, 14) + hat(G, sach("quai"), 8), net=net[t], chi_tiet=np.zeros((H, W)))
    for t in ("khoa_t", "khoa_p", "goc_t", "goc_g", "goc_p"):
        m = bo_net(t, sx=2, sy=2)
        ct = net_trong(t, m)
        ra[t] = dict(mau=m, net=np.max([net[t], ct[0], truc.get(t, ct[0])], 0), chi_tiet=ct[1])

    # ---- bóng đổ: nằm trong nhóm của thứ đổ bóng, nhân lên thứ bên dưới
    for t, a in do.items():
        ra[t]["bong_do"] = a
    a = to_day(np.array(BONG_QUAI, float)) * nap_ * .4
    ra["quai"]["bong_do"] = a
    nen_g = m_nap * (1 - a[..., None] * (1 - MAU_BONG))
    g = np.clip(((nen_g - G) * (nen_g - muc)).sum(2) / ((nen_g - muc) ** 2).sum(2) * 1.15 - .12, 0, 1)
    ra["quai"]["gach"] = g * (thay["nap"] & (XX > 205) & (XX < 252) & (YY > 148) & (YY < 190) & ~gan(net["quai"] + net["de_t"] > .02, 1))

    TEN = dict(quai="Quai", de_t="Đế quai trái", de_p="Đế quai phải", khoa_t="Khóa trái", khoa_p="Khóa phải", goc_t="Góc bọc trái", goc_g="Góc bọc trước", goc_p="Góc bọc phải", nap="Nắp", long="Lòng hòm", than="Thân")
    kq = []
    for t, ten in TEN.items():
        p = ra[t]
        kq.append(dict(ten=ten, mau=p["mau"].clip(0, 255), phu=p.get("phu", to_day(vien[t]) if t in vien else None), net=p["net"], chi_tiet=np.minimum(p["chi_tiet"], 1 - p["net"]), bong_do=p.get("bong_do"), gach=p.get("gach"), muc=muc))
    return kq, goc


def anh(p):
    """Ảnh RGBA của một bộ phận: màu, chi tiết, nét chồng lên nhau, chưa có bóng đổ."""
    c, a = p["mau"], p["phu"]
    for lop in (p["chi_tiet"], p["net"]):
        moi = lop + a * (1 - lop)
        c = np.where(moi[..., None] > 1e-6, (p["muc"] * lop[..., None] + c * (a * (1 - lop))[..., None]) / np.maximum(moi, 1e-6)[..., None], p["muc"])
        a = moi
    return np.dstack([c, a * 255])


def gop(ra, bo=(), doi={}):
    """Gộp như trình vẽ: bóng đổ nhân lên phần đã có, rồi tới hình. bo: tên bộ phận tắt. doi: tên -> (dx, dy)."""
    c, a = np.zeros((H, W, 3)), np.zeros((H, W))
    for p in reversed(ra):
        if p["ten"] in bo:
            continue
        d = (*doi.get(p["ten"], (0, 0))[::-1], 0)
        if p["bong_do"] is not None:
            c = c * (1 - nd.shift(p["bong_do"], d[:2], order=0)[..., None] * (1 - MAU_BONG))
        if p["gach"] is not None:
            g = nd.shift(p["gach"], d[:2], order=0)[..., None]
            c = c * (1 - g) + p["muc"] * g
        q = nd.shift(anh(p), d, order=0)
        s = q[..., 3] / 255
        moi = s + a * (1 - s)
        c = np.where(moi[..., None] > 0, (q[..., :3] * s[..., None] + c * (a * (1 - s))[..., None]) / np.maximum(moi, 1e-6)[..., None], 0)
        a = moi
    return Image.fromarray(np.dstack([c, a * 255]).round().clip(0, 255).astype("uint8"))


LE = 130  # lề quanh hòm, đủ chỗ nhấc nắp lên mà không ra ngoài khổ vẽ
KHO = (W + 2 * LE, H + 2 * LE)
MA = "vat-pham/SLV-111-hom-seed"


def lop(rgb, duc):
    return Image.fromarray(np.dstack([np.broadcast_to(rgb, (H, W, 3)), duc * 255]).round().clip(0, 255).astype("uint8"))


def mau_phang(p):
    return np.round(np.median(p["mau"][p["phu"] > .98], 0))


def nhom(p, ten, truoc=()):
    """Một bộ phận thành nhóm lớp: Nét, Chi tiết, Sáng, Bóng, Màu phẳng, Bóng đổ. Nhóm để Pass Through cho bóng đổ ăn xuống thứ bên dưới."""
    phang = mau_phang(p)
    mau = np.round(p["mau"])
    bong = np.round(np.clip(mau / phang, 0, 1) * 255)
    d = np.round(phang * bong / 255)
    sang = 255 * np.clip(1 - (255 - mau) / np.maximum(255 - d, 1), 0, 1)
    co = (p["phu"] > 0).astype(float)
    con = [*truoc, ("Nét", lop(p["muc"], p["net"]), {}), ("Chi tiết", lop(p["muc"], p["chi_tiet"]), {}), ("Sáng", lop(sang, co), dict(hoa_tron="Screen", kep=True)), ("Bóng", lop(bong, co), dict(hoa_tron="Multiply", kep=True)), ("Màu phẳng", lop(phang, p["phu"]), {})]
    if p["gach"] is not None:
        con.append(("Gạch bóng đổ", lop(p["muc"], p["gach"]), {}))
    if p["bong_do"] is not None:
        con.append(("Bóng đổ", lop(MAU_BONG * 255, p["bong_do"]), dict(hoa_tron="Multiply")))
    return dict(ten=ten, hoa_tron="Pass Through", con=[c if isinstance(c, dict) else dict(ten=c[0], anh=c[1], x=LE, y=LE, **c[2]) for c in con if isinstance(c, dict) or c[1].getchannel("A").getextrema()[1] > 20])


def cay(ra, goc):
    P = {p["ten"]: p for p in ra}
    ghi_chu = Image.new("RGBA", KHO)
    f = lambda n: ImageFont.truetype("segoeui.ttf", n)
    d = ImageDraw.Draw(ghi_chu)
    dong = ["SLV-111, Hòm kỹ thuật Seed. Ngang 0,75 u, khoảng 81 px ở màn 1080p.", "Điểm đặt chân: giữa hòm, dấu cộng đỏ. Icon 128 px và hình trên map xuất từ file này.",
            "Nhấc nắp: dời cả nhóm Nắp (có Quai bên trong), lòng hòm đã vẽ sẵn. Khóa nằm ngoài nhóm Nắp.", "Đổi màu: đổ xô vào lớp Màu phẳng của từng nhóm. Góc bọc thứ tư khuất phía sau nên không vẽ.",
            "Màu: " + ", ".join(f"{n} #{''.join(f'{int(v):02X}' for v in m)}" for n, m in [*((t.rsplit(" ", 1)[0].lower(), mau_phang(P[t])) for t in ("Nắp", "Thân", "Quai", "Khóa trái", "Góc bọc trước")), ("nét", P["Thân"]["muc"])])]
    for i, t in enumerate(dong):
        d.text((14, 10 + i * 24), t, font=f(17), fill="#C8506E")
    x, y = LE + 255, LE + 400
    d.line((x - 14, y, x + 14, y), fill="#E0483C", width=3)
    d.line((x, y - 14, x, y + 14), fill="#E0483C", width=3)
    dat = Image.new("RGBA", (KHO[0], KHO[1]))
    ImageDraw.Draw(dat).polygon([(LE + a, LE + b) for a, b in ((14, 445), (178, 545), (560, 408), (420, 330))], fill=(24, 24, 56, 120))
    dat = dat.filter(ImageFilter.GaussianBlur(5))
    quai = nhom(P["Quai"], "Quai")
    quai["con"][-2:-2] = [nhom(P["Đế quai trái"], "Đế trái"), nhom(P["Đế quai phải"], "Đế phải")]
    nap = nhom(P["Nắp"], "Nắp", [quai])
    return [dict(ten="Ghi chú", hien=False, anh=ghi_chu), *[nhom(P[t], t) for t in ("Khóa trái", "Khóa phải", "Góc bọc trái", "Góc bọc trước", "Góc bọc phải")], nap, nhom(P["Lòng hòm"], "Lòng hòm"), nhom(P["Thân"], "Thân"),
            dict(ten="Bóng dưới đất", hien=False, hoa_tron="Multiply", anh=dat), dict(ten="Hình gốc", hien=False, khoa=True, anh=goc, x=LE, y=LE)]


def soi(f, goc):
    """Ảnh soi, mọi hình đều do PhotoCraft gộp từ file vừa ghi."""
    chu = lambda n, b=False: ImageFont.truetype("segoeuib.ttf" if b else "segoeui.ttf", n)
    TAT = ["Khóa trái", "Khóa phải", "Góc bọc trái", "Góc bọc trước", "Góc bọc phải"]
    tach = [("doi", "Nắp", 0, -120), ("doi", "Nắp/Quai", 0, -8), ("doi", "Khóa trái", -70, 60), ("doi", "Khóa phải", 40, 70), ("doi", "Góc bọc trái", -60, 30), ("doi", "Góc bọc trước", 0, 90), ("doi", "Góc bọc phải", 60, 40)]
    x, y = LE + 178, LE + 420
    hinh = [("Gộp mọi lớp", fv.gop(f)), ("Dời từng bộ phận, chỗ khuất không thủng", fv.thu(f, *tach)), ("Đổ màu khác vào thân và nắp", fv.thu(f, ("mau", "Thân/Màu phẳng", (x, y), "#E9B25C"), ("mau", "Nắp/Màu phẳng", (LE + 100, LE + 230), "#B8483C"))),
            ("Tắt quai, hai khóa, ba góc bọc", fv.thu(f, ("tat", "Nắp/Quai"), *[("tat", t) for t in TAT])), ("Chỉ còn màu phẳng, tắt nét, bóng, sáng", fv.thu(f, *[("tat", f"{t}/{v}") for t in ("Nắp", "Thân", "Nắp/Quai", "Nắp/Quai/Đế trái", "Nắp/Quai/Đế phải", *TAT) for v in ("Nét", "Bóng", "Sáng")], *[("tat", f"{t}/Bóng đổ") for t in ("Nắp", "Nắp/Quai", "Khóa trái", "Khóa phải")], ("tat", "Nắp/Quai/Gạch bóng đổ"), *[("tat", f"{t}/Chi tiết") for t in ("Nắp", "Thân", "Nắp/Quai", "Khóa trái", "Khóa phải")])),
            ("Hình đang dùng, để so", None)]
    to = Image.new("RGBA", (1920, 1700), "#5C5878")
    d = ImageDraw.Draw(to)
    d.text((24, 12), "SLV-111 Hòm kỹ thuật Seed: file vẽ nhiều lớp", font=chu(26, True), fill="#F3EFE6")
    d.text((1896, 20), "Ảnh AI, concept, tách lớp và vẽ bù bằng code, chưa duyệt", font=chu(16), fill="#D8D4E4", anchor="ra")
    for i, (t, im) in enumerate(hinh):
        if im is None:
            im = Image.new("RGBA", KHO)
            im.paste(goc, (LE, LE))
        k = 610 / KHO[0]
        m = im.resize((610, round(KHO[1] * k)), Image.LANCZOS)
        a, b = 24 + i % 3 * 636, 60 + i // 3 * 680
        to.alpha_composite(m, (a, b + 26))
        d.text((a, b), t, font=chu(18, True), fill="#F3EFE6")
    d.text((24, 1424), "Cỡ dùng thật: trái là hình đang dùng, phải là xuất từ file. 216, 128, 83, 48 px", font=chu(18, True), fill="#F3EFE6")
    moi = hinh[0][1].crop((LE, LE, LE + W, LE + H))
    x = 24
    for co in (216, 128, 83, 48):
        for im in (goc, moi):
            m = im.crop(moi.getbbox())
            m = m.resize((round(m.width * co / m.height), co), Image.LANCZOS)
            to.alpha_composite(m, (x, 1456))
            x += m.width + 24
        x += 40
    to.convert("RGB").save(T / "SLV-111-soi.png", optimize=True)
    return hinh


if __name__ == "__main__":
    ra, goc = bo_phan()
    c = cay(ra, goc)
    f = fv.ghi(MA, KHO, c)
    khung = Image.new("RGBA", KHO)
    khung.paste(goc, (LE, LE))
    g = fv.kiem(MA, khung)
    minh = Image.new("RGBA", KHO)
    minh.paste(gop(ra), (LE, LE))
    l = fv.lech(g, minh)
    print("PhotoCraft gộp so với bản gộp bằng code: lớn nhất", l.max(), "trung bình", round(l.mean(), 3))
    # nét đi lại nên mép lệch 1 px so với gốc. Trong lòng mảng màu thì phải trùng, trừ chỗ cố ý sửa
    l = fv.lech(g, khung)[LE:LE + H, LE:LE + W]
    long_ = nd.binary_erosion(np.min([(p["net"] < .01) & (p["chi_tiet"] < .01) for p in ra if p["ten"] != "Lòng hòm"], 0), iterations=2) & (np.asarray(goc)[..., 3] > 250)
    print("trong lòng mảng màu:", f"{(l[long_] > 8).mean():.2%} điểm lệch quá 8")
    h = soi(f, goc)
    a = np.asarray(h[1][1])[..., 3]
    print("lỗ thủng khi dời bộ phận:", int((nd.binary_fill_holes(a > 128) & (a <= 128)).sum()), "px")
