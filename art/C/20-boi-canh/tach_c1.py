"""ART-68: tách tranh C1 kín khung thành lớp cho file cảnh C1.pcraft.
python -B -X utf8 tach_c1.py mat-na <ra.png>          -> soi ranh từng món chồng lên tranh
python -B -X utf8 tach_c1.py dung <ra.pcraft> [soi]   -> dựng lớp ở 108 px mỗi u, ghi file cảnh, in số kiểm. soi: thư mục để ảnh kiểm
Tọa độ khai theo px của C1-kin.png (2880 x 1760), can() của kin_khung.py đổi từ u sang px. Phòng C2 để trống vì game vẽ C2 riêng, C1 đè lên."""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd

D = Path(__file__).resolve().parent
R, U = 2 ** -.5, 1080 / 11.4
KHO = (2880, 1760)  # cả tranh
LE = (680, 300)  # góc trái trên của khung tính: chỉ quanh phòng và mấy món trôi, ngoài khung giữ nguyên tranh cho nhẹ bộ nhớ
CO = (1520, 1230)
OX, OY = 23.3 * U * R, 31 * U / 2


def can(x, y, h=0.):
    return OX + (x - y) * U * R, OY - (x + y) * U / 2 - U * R * h


def o(x0, y0):
    """Đa giác đọc trên ảnh cắt phóng đôi, góc trái trên của ảnh cắt ở (x0, y0)."""
    return lambda *p: [(x0 + x / 2, y0 + y / 2) for x, y in p]


a, b, c, d, e = o(680, 560), o(1200, 320), o(1700, 680), o(880, 880), o(1200, 980)
# tên: (nhóm, cỡ chân ghi vào tên, các đa giác, các lỗ). Xếp từ gần camera ra xa: món trên che món dưới.
MON = {
    "PH-C1_nam": ("L1", "", [e((648, 955), (710, 914), (1790, 150), (1848, 187), (1848, 270), (712, 1084), (648, 1042))], []),
    "PH-C1_tay-nam": ("L1", "", [d((862, 846), (922, 810), (1155, 980), (1354, 1112), (1294, 1155), (1294, 1248), (1100, 1114), (862, 934))], []),
    "PH-C1_tru-nam": ("L1", "", [d((706, 704), (742, 686), (772, 690), (800, 662), (872, 618), (932, 652), (930, 822), (868, 850), (866, 944), (800, 976), (706, 884)), d((780, 565), (806, 546), (886, 612), (874, 634), (858, 632), (782, 582))], []),
    "PH-C1_tay-bac": ("L1", "", [a((78, 642), (131, 604), (352, 764), (488, 852), (488, 1022), (300, 910), (78, 732))], []),
    "PH-C1_tru-bac": ("L1", "", [d((79, 120), (191, 44), (262, 94), (396, 186), (396, 246), (346, 240), (312, 282), (292, 272), (294, 456), (252, 486), (206, 488), (190, 502), (168, 540), (84, 460), (100, 446), (84, 420))], []),
    "Bình khí góc nam": ("L1", "", [e((556, 622), (650, 598), (750, 612), (752, 690), (768, 678), (768, 632), (790, 612), (790, 580), (818, 574), (838, 548), (880, 540), (914, 560), (914, 590), (932, 606), (932, 712), (936, 748), (862, 840), (738, 922), (600, 834), (562, 800))], []),
    "Tủ điện vách tây": ("L1", "", [e((284, 474), (328, 494), (328, 530), (364, 534), (448, 588), (478, 600), (482, 616), (500, 618), (560, 662), (560, 792), (520, 786), (284, 616))], []),
    "Bơm hút khí": ("L1", "", [e((918, 590), (922, 556), (1100, 424), (1114, 392), (1250, 304), (1420, 196), (1416, 184), (1536, 108), (1590, 200), (1586, 236), (1690, 182), (1706, 212), (1400, 428), (1366, 442), (1170, 592), (1062, 664), (980, 698), (930, 704))], []),
    "Bảng van": ("L1", "", [c((226, 534), (284, 496), (286, 246), (306, 236), (486, 348), (536, 364), (574, 372), (606, 366), (660, 404), (752, 436), (754, 472), (720, 560), (724, 700), (706, 812), (672, 812), (672, 720), (590, 780), (540, 706), (500, 748), (232, 578))], []),
    "Đèn cứu hộ sáng": ("L1", "", [b((698, 480), (698, 408), (714, 396), (714, 350), (742, 338), (772, 350), (772, 394), (788, 408), (788, 440), (740, 462))], []),
    "Đèn cứu hộ tắt": ("L1", "", [b((1136, 760), (1136, 706), (1152, 690), (1152, 650), (1180, 636), (1208, 650), (1208, 690), (1222, 704), (1222, 740), (1190, 764))], []),
    "PH-C1_ngang-cua": ("L1", "", [b((586, 652), (608, 560), (696, 474), (788, 440), (905, 450), (1012, 510), (1104, 592), (1160, 680), (1230, 830), (1266, 1000), (1266, 1192), (1212, 1244), (1166, 1216), (1168, 1194), (1148, 1190), (1160, 1160), (1160, 1040), (1112, 870), (1012, 700), (900, 620), (792, 594), (752, 690), (746, 780), (746, 828), (690, 862), (652, 876), (600, 840))], []),
    "Máy áp suất": ("L1", "", [b((144, 600), (154, 590), (154, 308), (208, 286), (206, 204), (232, 194), (260, 214), (262, 292), (278, 254), (316, 222), (358, 208), (486, 304), (490, 348), (706, 470), (690, 510), (650, 512), (640, 540), (596, 546), (530, 500), (528, 440), (530, 470), (530, 534), (584, 560), (584, 660), (650, 646), (672, 662), (670, 700), (604, 728), (608, 830), (560, 838), (510, 826), (430, 826), (144, 652))], []),
    "Trạm kiểm đồ": ("L1", "", [[(995, 648), (1000, 640), (1128, 560), (1135, 566), (1134, 640), (1153, 664), (1158, 712), (1200, 684), (1200, 660), (1228, 680), (1280, 650), (1280, 636), (1272, 632), (1272, 450), (1262, 434), (1192, 478), (1196, 504), (1164, 500), (1122, 526), (1122, 560)] + a((906, 14), (906, 165), (944, 214), (944, 342), (712, 500), (652, 462), (654, 330), (634, 312), (634, 180)), ], []),
    "Tủ mặc đồ": ("L1", "", [a((142, 452), (290, 358), (292, 324), (408, 246), (420, 234), (505, 178), (590, 114), (638, 140), (638, 194), (656, 204), (658, 460), (708, 474), (708, 510), (386, 726), (322, 742), (250, 692), (164, 642), (158, 500))], []),
    "Cánh cửa trôi": ("San", "", [[(796, 1214), (914, 1216), (936, 1226), (1070, 1366), (1070, 1388), (1054, 1402), (940, 1410), (924, 1404), (794, 1240)]], []),
    "Mũ trôi": ("San", "", [[(734, 1378), (746, 1346), (784, 1334), (822, 1346), (842, 1384), (842, 1414), (794, 1432), (758, 1424), (736, 1404)]], []),
    "Găng tay trôi": ("San", "", [d((160, 1170), (166, 1150), (200, 1124), (218, 1092), (268, 1072), (306, 1088), (306, 1142), (240, 1164), (222, 1200), (190, 1204))], []),
}

SAT = {"Đèn cứu hộ sáng", "Đèn cứu hộ tắt"}  # viền là quầng sáng hoặc cùng tông vách, không có nét mực để dừng: dùng thẳng đa giác


def dac(P, S=4, kho=CO, le=LE):
    x0, y0 = (int(min(q[i] for q in P)) - 4 for i in (0, 1))
    x1, y1 = (int(max(q[i] for q in P)) + 5 for i in (0, 1))
    m = Image.new("L", ((x1 - x0) * S, (y1 - y0) * S))
    ImageDraw.Draw(m).polygon([((x - x0) * S, (y - y0) * S) for x, y in P], fill=255)
    ra = Image.new("L", kho)
    ra.paste(m.resize((x1 - x0, y1 - y0), Image.BOX), (x0 - le[0], y0 - le[1]))
    return np.asarray(ra) > 127


def got(m, L, sau=9):
    """Đa giác khai rộng hơn món vài px. Ăn dần từ ngoài vào qua chỗ không phải nét mực, chạm nét thì dừng, sâu tối đa `sau` px."""
    muc = L < np.minimum(46, nd.uniform_filter(L, 41) * .62)
    vien = m & ~nd.binary_erosion(m, iterations=sau)
    an = nd.binary_propagation(m & ~nd.binary_erosion(m) & ~muc, mask=vien & ~muc)
    trong = nd.binary_erosion(m, iterations=sau - 1)
    an &= ~nd.binary_dilation(an & nd.binary_dilation(trong, iterations=2), iterations=sau)
    q = nd.binary_opening(m & ~an, iterations=1)
    n, k = nd.label(q)
    to = np.bincount(n.ravel())
    to[0] = 0
    q = np.isin(n, np.flatnonzero(to > 400))
    return nd.binary_fill_holes(q)


def mat_na(P):
    """Mặt nạ từng món, món gần che món xa."""
    L = P.mean(2)
    che = np.zeros(L.shape, bool)
    ra = {}
    for t, (_, _, da, lo) in MON.items():
        m = np.zeros(L.shape, bool)
        for p in da:
            m |= dac(p) if t in SAT else got(dac(p), L)
        for p in lo:
            m &= ~dac(p)
        ra[t] = m & ~che
        che |= m
    return ra


# ---- Dựng lớp ----
# chân món trên sàn (x0, x1, y0, y1, cao) tính bằng u, đo từ tranh: máy vẽ đặt cụm lệch khối tới 1,7 u nên không lấy theo khối
CHAN = {"Bình khí góc nam": (.15, 2.1, .15, 1.5, 1.0), "Tủ điện vách tây": (.1, .95, 1.55, 3.5, .8), "Bơm hút khí": (2.3, 7.6, .1, 1.1, .9), "Bảng van": (7.25, 8, .4, 3.5, 2.2),
        "Máy áp suất": (6.65, 8, 8.3, 11, 2.1), "Trạm kiểm đồ": (3.05, 6.6, 10.85, 12, 2.1), "Tủ mặc đồ": (.2, 2.97, 10.9, 12, 1.9)}
KHO_C2 = [(8, -.55, -.05), (40.5, -.55, -.05), (40.5, 12.55, 2.5), (8.5, 12.55, 2.5), (8, 12, 2.4), (8, 12, 0)]
# hai đoạn vách đông, đủ cả phần khuất sau máy
VACH = {"PH-C1_dong-nam": c((216, 0), (914, 504), (914, 838), (848, 870), (793, 822), (262, 445), (262, 250), (225, 120), (190, 60)),
        "PH-C1_dong-bac": b((186, 50), (240, 14), (708, 370), (708, 480), (640, 540), (604, 600), (604, 706), (186, 406))}
NEN = [(684, 746), (1303, 312), (1322, 328), (1293, 346), can(8, 12), can(8, 8.6), can(8.6, 8.4), can(8.6, 3.6), can(8, 3.6), can(8, -.1), can(-.1, -.1), can(-.1, 3.3)] + d((712, 880), (690, 860), (640, 780), (520, 768), (450, 692), (380, 612), (290, 572), (215, 542), (186, 500), (206, 440)) + [can(-.1, 8.2), can(-.1, 9), (684, 910)]
TL = 108 / U
GIAY = (int(KHO[0] * TL), int(KHO[1] * TL))
KHUNG_PHONG = (0, 0, GIAY[0] / TL, GIAY[1] / TL)  # phóng đúng TL, không theo tỉ lệ đã làm tròn
DEN = {"Đèn cứu hộ (chớp 3)": (1571, 510, 95), "Tia điện (chớp 2)": (1513, 1332, 34)}  # tâm và bán kính, px tranh


def lap(P, biet, can_lap, hat):
    """Màu trơn loang từ phần đã thấy vào phần khuất, thêm hạt giấy của tranh."""
    ra = np.zeros_like(P)
    con = can_lap.copy()
    for r in (12, 36, 110, 330):
        w = nd.gaussian_filter(biet.astype(np.float32), r)
        ok = con & (w > .04)
        if ok.any():
            for i in range(3):
                ra[..., i][ok] = (nd.gaussian_filter(P[..., i] * biet, r)[ok] / w[ok])
            con &= ~ok
    if con.any():
        ra[con] = P[biet].mean(0)
    # chỗ đổi bán kính có bậc: làm mượt riêng trong phần lấp
    w = nd.gaussian_filter(can_lap.astype(np.float32), 8)
    for i in range(3):
        ra[..., i] = np.where(can_lap, nd.gaussian_filter(ra[..., i] * can_lap, 8) / np.maximum(w, 1e-3), 0)
    return np.where(can_lap[..., None], ra + hat, P)


def hat_giay(P):
    """Hạt giấy lấy từ khoảng sàn trống, lát gương cho kín khổ."""
    o_ = P[1065 - LE[1]:1120 - LE[1], 1425 - LE[0]:1485 - LE[0]]
    h = o_ - np.dstack([nd.gaussian_filter(o_[..., i], 4, mode="reflect") for i in range(3)])
    h = np.concatenate([h, h[:, ::-1]], 1)
    h = np.concatenate([h, h[::-1]], 0)
    return np.tile(h, (CO[1] // h.shape[0] + 1, CO[0] // h.shape[1] + 1, 1))[:CO[1], :CO[0]]


def den_sang(G):
    """Độ là đèn của từng điểm: lam trắng rất sáng hoặc cam vàng rực. Màu sơn cam không tính (cùng luật với tach_ben.py)."""
    l = G @ np.array((.299, .587, .114), np.float32)
    lam = np.clip((G[..., 2] - G[..., 0] - 18) / 30, 0, 1) * np.clip((l - 128) / 40, 0, 1)
    am = np.clip((G[..., 0] - G[..., 2] - 70) / 40, 0, 1) * np.clip((l - 158) / 25, 0, 1)
    return nd.gaussian_filter(np.maximum(lam, am), .8)


def huong(ma="C1"):
    """Nhóm Hướng dẫn lấy nguyên từ bản gốc của file cảnh, dời theo mốc mới. Bản gốc cất ở goc-canh/ trong lần chạy đầu."""
    import json, shutil, subprocess, tempfile
    CLI = Path.home() / "AppData/Local/Programs/ArtCraft/PhotoCraft/photocraft-cli.exe"
    goc = D / "goc-canh" / f"{ma}.pcraft"
    if not goc.exists():
        goc.parent.mkdir(exist_ok=True)
        shutil.copy2(D.parents[2] / f"file-craft/PhotoCraft/canh/{ma}.pcraft", goc)
    info = json.loads(subprocess.run([str(CLI), "info", str(goc)], capture_output=True, text=True, encoding="utf8", check=True).stdout)
    nhom = next(l for l in info["layers"] if l["name"].startswith("Hướng dẫn"))
    moc = next(l for l in nhom["children"] if l["name"].startswith("Mốc"))
    mx, my = (float(v.replace(",", ".")) for v in moc["name"].split(" ")[1].split(";"))
    # chỗ của góc trái trên tranh trên khổ giấy của file cảnh
    goc_tranh = [m + 12 - round(v * TL) for v, m in zip(can(mx, my), moc["bounds"])]
    dem = [0]

    def mot(l, cha, t):
        if l.get("children"):
            return dict(ten=l["name"], khoa=True, hien=l["name"] != "Va chạm", con=[mot(k, [*cha, l], t) for k in l["children"]])
        dem[0] += 1
        f = Path(t) / f"{dem[0]}.png"
        an = [k["id"] for anh in [info, *cha, None] if anh is not None for k in (anh["layers"] if anh is info else anh["children"]) if k["id"] not in [c["id"] for c in [*cha, l]]]
        lenh = [str(CLI), "run", str(goc)]
        for i, v in [(k, False) for k in an] + [(c["id"], True) for c in [*cha, l]]:
            lenh += ["--cmd", "layer.setProps", "--params", json.dumps({"layer": i, "visible": v})]
        r = subprocess.run([*lenh, "--out", str(f)], capture_output=True, text=True, encoding="utf8")
        assert r.returncode == 0, r.stderr
        x, y, w, h = l["bounds"]
        return dict(ten=l["name"], anh=Image.open(f).convert("RGBA").crop((x, y, x + w, y + h)), x=x, y=y, khoa=True)
    with tempfile.TemporaryDirectory() as t:
        return [mot(l, [nhom], t) for l in nhom["children"]], goc_tranh, (info["width"], info["height"])


DAI = 0  # thiếu RAM thì đặt số hàng mỗi dải, ví dụ 256: phóng và kiểm theo từng dải ngang. 0 là làm một lần


def cac_dai(cao):
    return [(j, min(cao, j + (DAI or cao))) for j in range(0, cao, DAI or cao)]


def phong_dai(lay, rong, cao, hop, hang, j0, j1):
    """Hàng j0 tới j1 của ảnh phóng rong x cao. lay(a, b): hàng a tới b của ảnh vào, ảnh vào có hang hàng."""
    ty = (hop[3] - hop[1]) / cao; a, b = hop[1] + j0 * ty, hop[1] + j1 * ty; r0, r1 = max(0, int(a) - 4), min(hang, int(np.ceil(b)) + 4)
    return np.asarray(Image.fromarray(lay(r0, r1).astype(np.float32)).resize((rong, j1 - j0), Image.BICUBIC, box=(hop[0], a - r0, hop[2], b - r0)))


def lop(ten, rgb, al, **k):
    """Cắt gọn rồi phóng lên 108 px mỗi u."""
    ys, xs = np.where(al > .004)
    x0, y0, x1, y1 = max(0, xs.min() - 2), max(0, ys.min() - 2), min(CO[0], xs.max() + 3), min(CO[1], ys.max() + 3)
    X0, Y0, X1, Y1 = (round((v + LE[i % 2]) * TL) for i, v in enumerate((x0, y0, x1, y1)))
    # cắt dư 2 px mỗi bên để khung lấy mẫu không bị kẹp ở mép, kẹp là hình lệch nửa px
    cot, dong = np.clip(np.arange(x0 - 2, x1 + 2), 0, CO[0] - 1), np.clip(np.arange(y0 - 2, y1 + 2), 0, CO[1] - 1); hop = tuple(v / TL - w + 2 for v, w in zip((X0, Y0, X1, Y1), (x0 + LE[0], y0 + LE[1]) * 2))
    ra = np.empty((Y1 - Y0, X1 - X0, 4), np.uint8)
    for i in range(4):  # từng kênh một cho nhẹ bộ nhớ
        lay = lambda a, b: rgb[..., i][np.ix_(dong[a:b], cot)] if i < 3 else al[np.ix_(dong[a:b], cot)] * 255
        for j0, j1 in cac_dai(Y1 - Y0): ra[j0:j1, :, i] = np.clip(phong_dai(lay, X1 - X0, Y1 - Y0, hop, len(dong), j0, j1), 0, 255).round()
    return dict(ten=ten, anh=Image.fromarray(ra), x=X0, y=Y0, **k)


def dung(ra, soi=None):
    sys.path.insert(0, str(D.parents[2] / "art/tools/file-ve"))
    import file_ve as FV
    import tempfile
    G = np.asarray(Image.open(D / "C1-kin.png").convert("RGB").crop((*LE, LE[0] + CO[0], LE[1] + CO[1])), np.float32)
    dn = den_sang(G)
    dn[1010 - LE[1]:1240 - LE[1], 1020 - LE[0]:1250 - LE[0]] = 0  # nắng hắt qua cửa là mảng rộng, để nguyên trên sàn
    dn[~nd.binary_dilation(dac(VACH["PH-C1_dong-bac"]) | dac(VACH["PH-C1_dong-nam"]) | dac(NEN) | dac(MON["PH-C1_ngang-cua"][2][0]) | dac(MON["Đèn cứu hộ sáng"][2][0]), iterations=30)] = 0  # chấm đèn trên vỏ tàu để nguyên trong hình, tách ra tốn một lớp rộng cả khổ
    P = G * (1 - .5 * dn[..., None])  # tranh đã hạ đèn, phần hạ nằm ở nhóm Ánh sáng
    S = G - P
    ms = mat_na(G)
    hat = hat_giay(P)
    vo = np.zeros(ms["PH-C1_nam"].shape, bool)
    for m in ms.values():
        vo |= m
    mem = lambda m: nd.gaussian_filter(nd.binary_dilation(m).astype(np.float32), .7)
    vach = {t: dac(p) for t, p in VACH.items()}
    trong = dac(NEN)
    c2 = dac([can(*p) for p in KHO_C2]) & ~trong  # để trống cả dưới vách chung: khi ở C2 game giấu vách của C1
    moi = lambda m, n: nd.binary_erosion(m, iterations=n)
    che = nd.binary_dilation(vo, iterations=4)
    l1, san = [], []
    # vách đông: phần thấy giữ nguyên tranh, phần khuất sau máy loang màu vách
    mat = (P[..., 2] > P[..., 0] + 6) & (P.mean(2) > 38) & (P.mean(2) < 105)  # màu mặt đứng của vách, bỏ đỉnh vách và ống
    for t, v in vach.items():
        thay = v & ~che
        l1.append(dict(ten=t, con=[lop("Hình", lap(P, moi(thay, 2) & mat, v & ~thay, hat * .6), mem(v))]))
    het_vach = vach["PH-C1_dong-nam"] | vach["PH-C1_dong-bac"]
    # sàn và vách bắc lấp riêng để màu không lẫn sang nhau
    sg = dac([can(-.1, -.1), can(8.6, -.1), can(8.6, 12), can(-.1, 12)]) & trong
    vb = trong & ~sg
    # bóng chân món: tách khỏi sàn, dời món thì bóng đi theo
    bong, tong = {}, np.zeros(vo.shape, np.float32)
    for t, (x0, x1, y0, y1, h) in CHAN.items():
        m = dac([can(x0 - .22, y0 - .22), can(x1 + .05, y0 - .22), can(x1 + .05, y1 + .05), can(x0 - .22, y1 + .05)])
        q = nd.gaussian_filter(m.astype(np.float32), 11) * .34
        bong[t] = q
        tong = 1 - (1 - tong) * (1 - q * sg)
    toi = np.array((16., 14, 44), np.float32)
    A = np.where(sg[..., None], np.clip((P - toi * tong[..., None]) / (1 - tong[..., None]), 0, 255), P)
    for vung, loc in ((sg, True), (vb, mat)):
        thay = vung & ~che & ~het_vach
        A = np.where(vung[..., None], lap(A, moi(thay, 2) & loc, vung & ~thay, hat), A)
    ngoai = ~trong & ~c2
    B = lap(P, moi(ngoai & ~che, 2), (che | trong) & ~c2, hat * .5)
    # ngoài vách: cả khổ tranh, chỗ quanh phòng lấy bản đã lấp, chỗ phòng C2 và lòng phòng để trống
    ca = np.array(Image.open(D / "C1-kin.png").convert("RGBA"))
    ca[..., 3][dac([can(*p) for p in KHO_C2], kho=KHO, le=(0, 0)) & ~dac(NEN, kho=KHO, le=(0, 0))] = 0
    z = np.s_[LE[1]:LE[1] + CO[1], LE[0]:LE[0] + CO[0]]
    ca[z][..., :3] = np.clip(np.where((~c2)[..., None], B, ca[z][..., :3]), 0, 255)
    ca[z][..., 3] = np.where(moi(trong, 12), 0, ca[z][..., 3])
    rong_ = Image.fromarray(ca[..., 3]).resize(GIAY, Image.BICUBIC, box=KHUNG_PHONG)
    ca = Image.fromarray(ca[..., :3]).resize(GIAY, Image.BICUBIC, box=KHUNG_PHONG)
    ca.putalpha(rong_)
    san.append(dict(ten="Ngoài vách", con=[dict(ten="Hình", anh=ca, x=0, y=0)]))
    del B
    san.append(dict(ten="PH-C1_nen", con=[lop("Hình", A, mem(trong))]))
    for t, m in ms.items():
        nh, _, _, _ = MON[t]
        ten = {"Cánh cửa trôi": "PH-C1_canh-cua-troi"}.get(t, t)
        con = [lop("Hình", P, mem(m))]
        if t in CHAN:
            x0, x1, y0, y1, h = CHAN[t]
            ten = f"{t} [{x1 - x0:.2f}x{y1 - y0:.2f} cao {h:g}]".replace(".", ",")
            con.append(lop("Bóng sàn", np.broadcast_to(toi, P.shape), bong[t] * sg))
        (l1 if nh == "L1" else san).append(dict(ten=ten, con=con))
    # hai đèn cứu hộ gắn trên đỉnh vách: vào chung nhóm vách để không bị tính chân dưới sàn
    for den, v in (("Đèn cứu hộ sáng", "PH-C1_dong-bac"), ("Đèn cứu hộ tắt", "PH-C1_ngang-cua")):
        n = next(m for m in l1 if m["ten"] == den)
        l1.remove(n)
        next(m for m in l1 if m["ten"] == v)["con"].insert(0, {**n["con"][0], "ten": den})
    sang, con_ = [], S.max(2) > 1.2
    Y, X = np.mgrid[:CO[1], :CO[0]].astype(np.float32)
    al = S.max(2) / 255
    mau = S / np.maximum(S.max(2), 1e-3)[..., None] * 255
    for t, (x, y, r) in DEN.items():
        x, y = x - LE[0], y - LE[1]
        q = (np.hypot(X - x, Y - y) < r) & con_
        quang = np.exp(-((X - x) ** 2 + (Y - y) ** 2) / (r * .45) ** 2) * .14  # quầng mềm quanh đèn chớp
        a_ = np.where(q, al, 0)
        rgb = np.where((a_ > quang)[..., None], mau, (255, 170, 80))
        sang.append(lop(t, rgb, np.maximum(a_, quang), hoa_tron="Linear Dodge"))
        con_ &= ~q
    con_ &= ~(c2 & ~vo & ~het_vach)
    for t, m in ([("Đèn và màn " + k.lower(), nd.binary_dilation(v, iterations=4)) for k, v in ms.items()] + [("Đèn chân vách và nắng ngoài cửa", trong)]):
        q = con_ & m
        con_ &= ~m
        if q.sum() > 60:
            sang.append(lop(t.replace("ph-c1_", ""), mau, np.where(q, al, 0), hoa_tron="Linear Dodge"))
    Q = dict(hoa_tron="Pass Through")
    hd, (gx, gy), kho = huong()
    giay = (max(kho[0], GIAY[0] + gx), max(kho[1], GIAY[1] + gy))
    mc = next(m for m in hd if m["ten"].startswith("Mốc"))
    trong_ = [dict(ten="(thả hình vào nhóm này)", anh=mc["anh"], x=mc["x"], y=mc["y"], hien=False)]
    xa = lambda n: ({**{"PH-C1_dong-nam": 1, "PH-C1_dong-bac": 0, "PH-C1_ngang-cua": 2}}.get(n["ten"], 3))
    l1 = sorted(l1, key=xa)[:3] + sorted(l1, key=xa)[3:][::-1]  # xa trước, gần sau
    # tranh hụt mép trái và mép trên vài chục px so với đường "Phải vẽ kín tới đây": soi gương phần mép
    v_ = san[0]["con"][0]
    assert san[0]["ten"] == "Ngoài vách" and (v_["x"], v_["y"]) == (0, 0) and 0 <= gx < 90 and 0 <= gy < 90, (gx, gy)
    vo_ = {**v_, "anh": Image.fromarray(np.pad(np.asarray(v_["anh"]), ((gy, max(0, giay[1] - gy - v_["anh"].height)), (gx, max(0, giay[0] - gx - v_["anh"].width)), (0, 0)), mode="reflect")), "x": 0, "y": 0}
    cay = [dict(ten="Hướng dẫn (không xuất)", khoa=True, con=hd), dict(ten="L0 Tiền cảnh", con=trong_, **Q), dict(ten="Ánh sáng", con=sang[::-1], **Q), dict(ten="L1 Đồ", con=l1[::-1], **Q),
           dict(ten="Sàn", con=san[:0:-1], **Q), dict(ten="Ngoài vách", con=[dict(ten="Vỏ tàu quanh phòng", con=[vo_])], **Q), *[dict(ten=t, con=trong_, **Q) for t in ("L2 Gần", "L3 Giữa", "L4 Xa")]]
    # kiểm trong khung tính: ghép lại phải ra tranh gốc
    del G, P, S, A, mau, hat, dn
    KX, KY = (round(v * TL) for v in LE)
    RX, RY = (round(v * TL) for v in CO)
    to = np.zeros((RY, RX, 3), np.float32)
    phu = np.zeros((RY, RX), np.float32)

    def khop(m):
        x, y = m["x"] - KX, m["y"] - KY
        v = np.asarray(m["anh"].crop((max(0, -x), max(0, -y), min(m["anh"].width, RX - x), min(m["anh"].height, RY - y))), np.float32)
        return v, np.s_[max(0, y):max(0, y) + v.shape[0], max(0, x):max(0, x) + v.shape[1]]
    for n in san + [dict(con=[m]) for q in l1 for m in q["con"] if m["ten"] == "Bóng sàn"] + [dict(con=[m for m in q["con"] if m["ten"] != "Bóng sàn"]) for q in l1]:  # game luôn vẽ bóng dưới mọi món
        for m in n["con"][::-1]:
            v, z = khop(m)
            k = v[..., 3:] / 255
            to[z] = to[z] * (1 - k) + v[..., :3] * k
            phu[z] = 1 - (1 - phu[z]) * (1 - k[..., 0])
    for m in sang:
        v, z = khop(m)
        to[z] += v[..., :3] * v[..., 3:] / 255
    goc = np.asarray(Image.open(D / "C1-kin.png").convert("RGB").resize(GIAY, Image.BICUBIC, box=KHUNG_PHONG).crop((KX, KY, KX + RX, KY + RY)), np.float32)
    m2 = np.asarray(Image.fromarray(c2).resize((RX, RY))) > 0
    le = np.abs(np.clip(to, 0, 255) - goc).max(2)
    v = ~nd.binary_dilation(m2, iterations=8)
    ph = np.asarray(Image.fromarray(trong | het_vach | vo).resize((RX, RY))) > 0
    print(f"quanh phòng lệch trung bình {le[v].mean():.2f} mức, trong phòng {le[ph].mean():.2f}, thủng {int((phu[v] < .98).sum())} px, {len(l1)} món L1, {len(san)} món Sàn, {len(sang)} đèn")
    if soi:
        Image.fromarray(np.uint8(np.clip(to, 0, 255))).save(Path(soi) / "c1-ghep.png")
        Image.fromarray(np.uint8(np.clip(le * 6, 0, 255))).save(Path(soi) / "c1-lech.png")
    assert le[v].mean() < 2 and (phu[v] < .98).sum() == 0
    import json
    mx, my = (round(v * TL) for v in can(0, 0))
    kh = [dict(ten=n["ten"], khung=[min(m["x"] for m in q) - mx, min(m["y"] for m in q) - my, max(m["x"] + m["anh"].width for m in q) - min(m["x"] for m in q), max(m["y"] + m["anh"].height for m in q) - min(m["y"] for m in q)]) for n in l1 for q in [[m for m in n["con"] if m["ten"] != "Bóng sàn"]]]
    (Path(soi) / "khung.json").write_text(json.dumps(kh, ensure_ascii=False), "utf8") if soi else None
    with tempfile.TemporaryDirectory() as t:
        x, y = Path(t) / "C1.psd", Path(t) / "C1.pcraft"
        def doi(ds):
            for m in ds:
                if "con" in m:
                    doi(m["con"])
                elif not m.pop("roi", False):
                    m["x"] += gx
                    m["y"] += gy
        doi([m for nh in cay if nh["ten"] in ("Ánh sáng", "L1 Đồ", "Sàn") for m in nh["con"]])
        FV.psd(x, giay, cay)
        FV.cli("convert", x, y)
        Path(ra).write_bytes(y.read_bytes())
    print(f"{ra}: {giay[0]} x {giay[1]}, {Path(ra).stat().st_size / 1e6:.0f} MB")


if __name__ == "__main__" and sys.argv[1] == "dung":
    dung(*sys.argv[2:4])

if __name__ == "__main__" and sys.argv[1] == "mat-na":
    P = np.asarray(Image.open(D / "C1-kin.png").convert("RGB").crop((*LE, LE[0] + CO[0], LE[1] + CO[1])), np.float32)
    ms = mat_na(P)
    q = P * .75
    g = np.random.default_rng(5)
    for t, m in ms.items():
        mau = g.integers(60, 255, 3)
        q[m] = q[m] * .55 + mau * .45
        q[m & ~nd.binary_erosion(m, iterations=2)] = (90, 255, 90)
        print(t, m.sum(), "px")
        assert m.sum() > 1200, t
    Image.fromarray(np.uint8(np.clip(q, 0, 255))).save(sys.argv[2])
