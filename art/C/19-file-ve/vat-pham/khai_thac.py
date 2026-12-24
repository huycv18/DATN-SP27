"""ART-67: file vẽ nhiều lớp của hai hòm SLV-104, 112 và bốn điểm khai thác SLV-101, 102, 103, 105. Chỉ đọc 16-concept-art-v2/icon-vat-pham/, không sinh ảnh.
python -B -X utf8 khai_thac.py [SLV-...]  -> SLV-*.psd, .pcraft (không vào git), xuat/SLV-*.webp và khai-thac-soi.png.   Thêm --thu <thư mục>: chỉ tách và soi bằng code.
SLV-102, 103, 105 có bốn trạng thái trong một file: Nguyên, Nứt 1, Nứt 2 (hai lớp vết nứt đặt trên Nguyên) và Vỡ (từng mảnh một nhóm)."""
import ast
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageOps
from scipy import ndimage as nd

import dung_cu as dc
import do_vat as dv

fv, T, F, LE = dc.fv, dc.T, dc.F, dc.LE
IC = T.parents[1] / "16-concept-art-v2" / "icon-vat-pham"
NHOM_B = T.parents[1] / "17-demo-web" / "nhom_b.py"
PX = 216


def lay(to, hop, k):
    """Cắt một vật khỏi tờ sinh gốc, bỏ đốm rác quanh nó. Trả ảnh và hàm đổi tọa độ chấm trên ảnh phóng k lần."""
    im = Image.open(IC / "goc" / f"{to}-v1-1.png").convert("RGBA").crop((hop[0] - 6, hop[1] - 6, hop[2] + 6, hop[3] + 6))
    a = np.array(im)
    l, n = nd.label(nd.binary_dilation(a[..., 3] > 60, iterations=2))
    a[l != np.bincount(l.ravel())[1:].argmax() + 1] = 0
    a[..., 3][a[..., 3] > 235] = 255  # tờ sinh gốc đục 98 phần trăm trong lòng hình
    P = lambda *q: [(x / k, y / k) for x, y in q]
    return Image.fromarray(a), P, lambda x, y, rx, ry=None: dv.tron(x / k, y / k, rx / k, (ry or rx) / k)


def hinh_vo_():
    """Bốn hình vỡ Demo đang dùng, gọi lại đúng hàm hinh_vo của nhom_b.py mà không chạy cả script."""
    # shortcut: rút hàm bằng ast vì nhom_b.py ghi vào Demo khi import. Đổi tên hàm bên đó thì sửa ở đây
    import importlib.util
    c = ast.parse(NHOM_B.read_text("utf8"))
    c.body = [n for n in c.body if isinstance(n, ast.FunctionDef) and n.name in ("hinh_vo", "to_net", "mo")]
    moi = {"ast": ast, "importlib": importlib, "np": np, "ndimage": nd, "Image": Image, "CC": IC.parent, "ICON": IC}
    exec(compile(c, "nhom_b", "exec"), moi)
    return moi["hinh_vo"], moi["to_net"]


hinh_vo, to_net = hinh_vo_()
VO = {}
NO = {"SLV-104": 1.7, "SLV-111": 1.2, "SLV-112": 1.4}  # độ nở nét của ba hòm, theo ART-58
ghim = lambda im: im.point(lambda v: 0 if v < 13 else v)


def hop_dac(im):
    return ghim(im.getchannel("A")).getbbox()


def sang_512(im, goc, ic):
    """Đặt hình ở cỡ tranh gốc vào khung 512 của kho icon."""
    a, b = hop_dac(goc), hop_dac(ic)
    k = (a[2] - a[0]) / (b[2] - b[0])
    w = round(512 * k)
    lon = Image.new("RGBa", (im.width + 2 * w, im.height + 2 * w))
    lon.paste(im.convert("RGBa"), (w, w))
    x, y = (a[0] + a[2]) / 2 - (b[0] + b[2]) / 2 * k + w, (a[1] + a[3]) / 2 - (b[1] + b[3]) / 2 * k + w
    return lon.resize((512, 512), Image.LANCZOS, box=(x, y, x + 512 * k, y + 512 * k)).convert("RGBA"), k, (x - w, y - w)


def xuat(ims, m, ma):
    """Hình trên map và icon, đúng tên, cỡ và cách đặt của nhom_b.py. ims: [(đuôi tên, hình ở cỡ tranh gốc)]."""
    if not VO:
        VO.update(hinh_vo())
    ic = Image.open(IC / f"{m['ic']}.png").convert("RGBA")
    cu = [ic] + ([Image.open(IC / f"{m['ic']}_nut{i}.png").convert("RGBA") for i in (1, 2)] + [VO[f"{m['ic']}_vo"]] if len(ims) > 1 else [])
    if ma in NO:
        cu[0] = to_net(ic, NO[ma])
    b, hop = cu[0].getbbox(alpha_only=True), [i.getbbox(alpha_only=True) for i in cu]
    k = m["u"] * PX / (b[2] - b[0] if ma in NO else max(b[2] - b[0], b[3] - b[1]))
    cx = (b[0] + b[2]) / 2
    rong, y0, y1 = max(max(cx - h[0], h[2] - cx) for h in hop), min(h[1] for h in hop), max(h[3] for h in hop)
    W, C = (4 * int(np.ceil((v * k + 10) / 4)) for v in (2 * rong, y1 - y0))
    x, y = cx - W / 2 / k + 256, (y0 + y1) / 2 - C / 2 / k + 256
    ra = []
    for duoi, im in ims:
        im = sang_512(im, m["goc"], ic)[0]
        if duoi == "":
            i = Image.new("RGBA", (128, 128))
            h = ImageOps.contain(im.crop(im.getbbox(alpha_only=True)), (116, 116), Image.LANCZOS)
            i.paste(h, ((128 - h.width) // 2, (128 - h.height) // 2))
        lon = Image.new("RGBa", (1024, 1024))
        lon.paste((to_net(im, NO[ma]) if ma in NO else im).convert("RGBa"), (256, 256))
        o = lon.resize((W, C), Image.LANCZOS, box=(x, y, x + W / k, y + C / k)).convert("RGBA")
        for ten, v in ((ma + duoi, o), *([(f"{ma}_icon", i)] if duoi == "" else [])):
            c = Image.open(dc.DEMO / f"{ten}.webp").convert("RGBA")
            assert c.size == v.size, (ten, c.size, v.size)
            a = np.array(v)
            a[..., 3][a[..., 3] < 12] = 0
            v = Image.fromarray(a)
            v.save(T / "xuat" / f"{ten}.webp", quality=90, alpha_quality=100, method=6)
            ra.append((c, v, fv.lech(c, v).mean()))
    return ra


def xuat_tt(f, o, m, ma):
    """Bốn trạng thái: bật tắt nhóm trong file bằng PhotoCraft rồi xuất."""
    an = ("tat", "Nguyên")
    m["tt"] = [fv.gop(f).crop(o), fv.thu(f, ("hien", "Nứt 1")).crop(o), fv.thu(f, ("hien", "Nứt 2")).crop(o), fv.thu(f, ("hien", "Vỡ"), an).crop(o)]
    return xuat(list(zip(("", "_n1", "_n2", "_vo"), m["tt"])), m, ma)


def gop_mau(ds, co):
    """Gộp các bộ phận thành: màu không nét, màu phẳng, nét, độ phủ. Dùng để cắt mảnh vỡ mà mảnh vẫn có đủ lớp."""
    C, P, N, A = np.zeros((*co[::-1], 3)), np.zeros((*co[::-1], 3)), np.zeros(co[::-1]), np.zeros(co[::-1])
    for p in reversed(ds):
        C *= 1 - p["bong_a"][..., None] * (1 - p["bong_rgb"] / 255)
        k = p["phu"][..., None]
        C, P = C * (1 - k) + p["mau"] * k, np.where(k > .5, dv.phang(p), P)
        N = np.maximum(N * (1 - p["phu"]), np.maximum(p["net"], p["chi_tiet"]))
        A = np.maximum(A, np.maximum(p["phu"], p["net"]))
    return C, P, N, A


def trang_thai(tam, hat, giong):
    """Vết nứt và mảnh vỡ theo đúng công thức vo_dan của ghep_mon.py, nhưng vẽ ở cỡ tranh gốc, mép mịn, tách lớp."""
    def sau(m):
        goc, ic = m["goc"], Image.open(IC / f"{m['ic']}.png").convert("RGBA")
        _, k, (ox, oy) = sang_512(goc, goc, ic)
        a = np.asarray(ic)[..., 3]
        y, x = np.mgrid[:512, :512].astype(float)
        r = np.random.default_rng(giong)
        lech = [sum(nd.gaussian_filter(r.standard_normal((512, 512)), s) * s * h for s, h in ((14, 22), (4, 5))) for _ in range(2)]
        manh = np.argmin([np.hypot(x + lech[0] - hx, y + lech[1] - hy) for hx, hy in hat], 0)
        ranh = nd.maximum_filter(manh, 3) != nd.minimum_filter(manh, 3)
        trong = nd.binary_erosion(a > 200, iterations=5)
        yy, xx = np.mgrid[:goc.height, :goc.width].astype(float)
        q = [(yy + .5 - oy) / k - .5, (xx + .5 - ox) / k - .5]
        min_ = lambda v, s=1.1: np.clip((nd.map_coordinates(nd.gaussian_filter(v.astype(float), s), q, order=1, mode="nearest") - .5) * 5 * k + .5, 0, 1)
        nut = []
        for so, bk, day in ((1, 120, 2), (2, 999, 4)):
            rong = nd.binary_dilation(ranh & (np.hypot(x - tam[0], y - tam[1]) < bk), iterations=day) & trong
            sang = np.roll(rong, (3, 3), (0, 1)) & trong
            v = min_(rong)
            nut.insert(0, dict(ten=f"Nứt {so}", hien=False, hoa_tron="Pass Through", con=[dict(ten="Vết nứt", anh=dv.lop((27, 35, 68), v), x=LE, y=LE), dict(ten="Mép sáng", anh=dv.lop((240, 244, 252), min_(sang) * .75 * (1 - v)), x=LE, y=LE)]))
        C, P, N, A = gop_mau(m["ds"], goc.size)
        bong, sang = dv.bong_sang(C, P)
        con = []
        for i in range(len(hat)):
            o = (manh == i) & ~ranh & (a > 0)
            if not o.any():
                continue
            hy, hx = nd.find_objects(o.astype(int))[0]
            cx, cy = (hx.start + hx.stop) / 2 * k + ox, (hy.start + hy.stop) / 2 * k + oy
            goc_xoay = np.deg2rad(r.uniform(-16, 16))
            c, s = np.cos(goc_xoay) / .72, np.sin(goc_xoay) / .72
            mt = (c, -s, cx - c * cx + s * cy, s, c, cy - s * cx - c * cy)
            K = min_((manh == i) & ~ranh, .8) * A
            xoay = lambda rgb, al: Image.fromarray(np.dstack([np.broadcast_to(rgb, (*al.shape, 3)), al * 255]).round().clip(0, 255).astype("uint8")).convert("RGBa").transform(goc.size, Image.AFFINE, mt, Image.BICUBIC).convert("RGBA")
            hinh = xoay(P, K)
            d = np.asarray(hinh)[..., 3] > 127
            xa = np.where(d, .5 - nd.distance_transform_edt(d), nd.distance_transform_edt(~d) - .5)
            xa = nd.gaussian_filter(xa, .8)
            vien = np.clip(2 * k + .5 - xa, 0, 1) * np.clip(xa + 2, 0, 1)
            net = np.maximum(vien, np.asarray(xoay((0, 0, 0), N * K))[..., 3] / 255)
            day = np.clip(1.5 - xa, 0, 1)
            muc = (27, 35, 68)  # viền mảnh vỡ của ghep_mon.py
            phu = lambda im: Image.fromarray(np.dstack([np.asarray(im)[..., :3], (day * 255).round().astype("uint8")]))
            lop = [("Nét", dv.lop(muc, net), {}), ("Sáng", phu(xoay(sang, K)), dict(hoa_tron="Screen", kep=True)), ("Bóng", phu(xoay(bong, K)), dict(hoa_tron="Multiply", kep=True)), ("Màu phẳng", hinh, {})]
            g = []
            for t, im, h in lop:
                if t == "Màu phẳng":  # mảng màu luồn dưới viền 1 px nên không hở nền
                    v = np.asarray(im)
                    j = nd.distance_transform_edt(v[..., 3] < 200, return_distances=False, return_indices=True)
                    im = Image.fromarray(np.dstack([v[..., :3][j[0], j[1]], (day * 255).round().astype("uint8")]))
                b = im.getbbox(alpha_only=True)
                g.append(dict(ten=t, anh=im.crop(b), x=b[0] + LE, y=b[1] + LE, **h))
            con.append(dict(ten=f"Mảnh {len(con) + 1}", con=g))
        m["trang_thai"] = [dict(ten="Vỡ", hien=False, hoa_tron="Pass Through", con=con), *nut]
    return sau


def slv101():
    goc, P, t = lay("slv-a", (145, 100, 565, 463), 3.2)
    day = dict(ten="Dây trước", con=[dict(ten="Đai dây trên", P=P((487, 705), (500, 682), (530, 672), (592, 765), (570, 768), (547, 793))), dict(ten="Đai dây dưới", P=P((478, 1108), (500, 1085), (572, 1103), (556, 1130), (558, 1162), (515, 1158), (475, 1132)))], bong=[P((400, 560), (440, 560), (520, 800), (600, 920), (570, 930), (470, 780)), P((450, 370), (490, 365), (490, 460), (520, 570), (600, 720), (690, 890), (660, 900), (560, 700), (470, 500))],
               P=P((645, 288), (625, 255), (590, 225), (545, 210), (500, 212), (450, 235), (410, 280), (388, 340), (380, 400), (385, 470), (405, 560), (440, 640), (490, 710), (545, 795), (590, 870), (622, 935), (638, 1000), (630, 1060), (590, 1095), (540, 1100), (490, 1080), (440, 1040), (410, 980), (405, 935), (372, 932), (340, 940), (355, 1010), (400, 1080), (470, 1135), (540, 1165), (600, 1168), (655, 1135), (690, 1080), (697, 1010), (675, 930), (640, 850), (590, 765), (530, 670), (490, 580), (465, 510), (450, 440), (445, 375), (455, 330), (480, 290), (520, 275), (560, 285), (590, 318), (618, 303)))
    xanh = dict(ten="Mảng xanh", lan=(20, 3, -.35), dung=[P((190, 800), (1110, 455), (1125, 498), (205, 850))], P=P((205, 822), (480, 715), (800, 595), (1100, 480), (1160, 515), (1230, 500), (1300, 458), (1328, 460), (1282, 560), (1180, 590), (1080, 635), (1000, 690), (960, 750), (920, 812), (800, 870), (675, 908), (565, 955), (520, 925), (470, 910), (380, 900), (300, 930), (237, 962), (150, 888), (190, 858)))
    tam = dict(ten="Tấm vỏ", con=[*dc.oc(t, (345, 522, 47), (902, 692, 52, 48)), xanh], lan=(20, 3, -.35), mien=[P((75, 650), (190, 560), (285, 425), (450, 372), (645, 290), (820, 97), (975, 38), (1080, 45), (1040, 90), (1040, 180), (1075, 245), (1130, 278), (1230, 300), (1190, 360), (1110, 420), (1100, 470), (1160, 515), (1230, 500), (1300, 458), (1328, 460), (1282, 560), (1180, 590), (1000, 690), (920, 812), (800, 870), (565, 955), (470, 910), (380, 900), (237, 962), (150, 888), (190, 830), (205, 800), (225, 720), (200, 660), (170, 635))],
               P=P((38, 752), (55, 690), (65, 640), (95, 600), (190, 550), (240, 500), (265, 460), (285, 420), (380, 395), (450, 370), (590, 318), (645, 288), (740, 240), (780, 180), (820, 95), (900, 60), (975, 35), (1085, 42), (1110, 85), (1080, 120), (1065, 180), (1085, 240), (1130, 275), (1235, 297), (1245, 385), (1200, 420), (1190, 460), (1210, 485), (1240, 485), (1300, 450), (1330, 455), (1350, 505), (1300, 605), (1200, 640), (1130, 680), (1040, 740), (980, 790), (920, 855), (800, 900), (690, 940), (565, 1010), (530, 970), (470, 940), (400, 930), (330, 945), (235, 1008), (180, 940), (142, 888), (190, 850), (185, 800), (150, 765), (90, 742)))
    ong = dict(ten="Ống", con=[dict(ten="Miệng ống", con=[dict(ten="Lòng ống", tron=3, P=P((1115, 1000), (1135, 930), (1185, 885), (1240, 873), (1273, 900), (1270, 960), (1230, 1030), (1170, 1068), (1130, 1062)))], tron=3, P=P((1075, 1010), (1090, 930), (1140, 870), (1210, 835), (1270, 840), (1300, 880), (1300, 950), (1265, 1030), (1200, 1090), (1140, 1105), (1095, 1090), (1075, 1050)))],
               P=P((1000, 770), (1040, 722), (1090, 727), (1190, 785), (1270, 838), (1300, 880), (1302, 940), (1270, 1020), (1200, 1090), (1140, 1107), (1095, 1090), (1040, 1055), (930, 980), (830, 915), (860, 830), (930, 780)))
    tren = dict(ten="Dây sau trên", P=P((1180, 648), (1220, 690), (1255, 750), (1270, 800), (1265, 838), (1235, 830), (1205, 800), (1190, 760), (1160, 725), (1130, 740), (1080, 745), (1050, 700), (1100, 650)))
    duoi = dict(ten="Dây sau dưới", P=P((670, 960), (690, 972), (740, 985), (785, 955), (812, 905), (880, 880), (930, 960), (850, 1008), (780, 1040), (740, 1048), (695, 1040), (660, 1010)))
    return dict(goc=goc, bo=[day, tam, ong, tren, duoi], ten="Mảnh vỏ trôi", file="manh-vo-troi", ic="ic_slv101_manh_vo_troi", u=.7, nam=(.5, .55), nang="Nhặt bằng tay, không có trạng thái vỡ", xuat_=lambda im, m, ma: xuat([("", im)], m, ma),
                doi={"Dây trước": (-70, 20), "Tấm vỏ": (0, -20), "Ống": (60, 60), "Dây sau trên": (90, 10), "Dây sau dưới": (0, 80)}, mau=[("Tấm vỏ", "#D9B36A"), ("Tấm vỏ/Mảng xanh", "#B0584A")])


def slv102():
    goc, P, t = lay("slv-a", (863, 48, 1370, 490), 3.4)
    truoc = dict(ten="Đá trước", P=P((85, 1058), (145, 1035), (235, 990), (270, 985), (310, 1010), (350, 1010), (470, 960), (550, 950), (640, 945), (700, 915), (770, 870), (850, 845), (910, 805), (960, 760), (1030, 730), (1090, 685), (1200, 660), (1270, 605), (1330, 580), (1420, 568), (1490, 530), (1580, 497), (1640, 495), (1672, 485), (1700, 560), (1730, 640), (1725, 700), (1705, 830), (1690, 920), (1640, 990), (1560, 1090), (1500, 1200), (1440, 1270), (1300, 1330), (1190, 1375), (1120, 1435), (1000, 1475), (870, 1505), (690, 1505), (540, 1465), (370, 1400), (280, 1310), (160, 1230), (120, 1130)))
    tinh = dict(ten="Tinh thể", bong=32, P=P((40, 935), (60, 860), (85, 790), (230, 705), (260, 715), (310, 520), (340, 490), (560, 445), (640, 480), (680, 330), (840, 290), (895, 320), (950, 315), (985, 330), (1010, 235), (1120, 208), (1170, 245), (1185, 300), (1230, 190), (1250, 175), (1430, 140), (1485, 180), (1475, 270), (1520, 300), (1580, 330), (1590, 370), (1660, 395), (1670, 490), (1600, 560), (1300, 680), (950, 850), (650, 1000), (300, 1060), (150, 1080), (85, 1055), (45, 1000)))
    sau = dict(ten="Đá sau", P=P((80, 770), (92, 720), (78, 670), (110, 600), (145, 490), (170, 460), (320, 330), (375, 285), (450, 235), (540, 150), (590, 125), (760, 105), (850, 65), (1030, 38), (1120, 70), (1240, 105), (1300, 160), (1480, 265), (1530, 300), (1640, 400), (1600, 520), (1000, 780), (400, 980), (110, 1000), (70, 900)))
    return dict(goc=goc, bo=[truoc, tinh, sau], ten="Mạch quặng", file="mach-quang", ic="ic_slv102_mach_quang", u=1.5, nam=(.5, .62), nang="Bốn trạng thái: Nguyên, bật thêm Nứt 1 hoặc Nứt 2, còn Vỡ thì tắt Nguyên", xuat_=xuat_tt,
                sau=trang_thai((250, 190), [(120, 170), (240, 110), (380, 120), (110, 300), (230, 250), (350, 260), (430, 330), (190, 390), (320, 400)], 3),
                doi={"Đá trước": (30, 90), "Đá sau": (-20, -90)}, mau=[("Đá trước", "#7E9A8C"), ("Đá sau", "#7E9A8C"), ("Tinh thể", "#E2B45C")])


def slv103():
    goc, P, t = lay("slv-a", (73, 564, 583, 977), 3.4)
    truoc = dict(ten="Khối trước", P=P((390, 1215), (410, 1130), (490, 1050), (520, 920), (540, 820), (575, 780), (690, 735), (870, 660), (1130, 685), (1325, 775), (1360, 960), (1290, 1090), (1240, 1190), (1160, 1310), (1050, 1370), (985, 1405), (820, 1355), (630, 1380), (400, 1290), (386, 1250)))
    trai = dict(ten="Khối trái", P=P((45, 960), (40, 850), (90, 720), (140, 550), (280, 480), (350, 430), (480, 295), (620, 295), (700, 370), (790, 460), (860, 520), (880, 600), (888, 660), (780, 860), (640, 1100), (500, 1220), (385, 1235), (300, 1165), (200, 1080), (100, 1000)))
    phai = dict(ten="Khối phải", P=P((830, 450), (860, 385), (960, 335), (1200, 250), (1400, 185), (1490, 178), (1720, 255), (1740, 290), (1735, 440), (1690, 550), (1680, 700), (1670, 770), (1490, 990), (1450, 1075), (1350, 1145), (1245, 1190), (1130, 1185), (980, 1050), (890, 800), (870, 640), (860, 520), (830, 470)))
    sau = dict(ten="Khối sau", P=P((545, 290), (570, 230), (590, 175), (765, 50), (1020, 38), (1205, 38), (1345, 125), (1400, 185), (1330, 330), (1000, 480), (840, 540), (720, 480), (600, 380)))
    return dict(goc=goc, bo=[truoc, trai, phai, sau], ten="Tảng băng", file="tang-bang", ic="ic_slv103_tang_bang", u=1.4, nam=(.5, .62), nang="Bốn trạng thái: Nguyên, bật thêm Nứt 1 hoặc Nứt 2, còn Vỡ thì tắt Nguyên", xuat_=xuat_tt,
                sau=trang_thai((250, 230), [(190, 130), (330, 110), (110, 220), (250, 220), (400, 190), (110, 340), (250, 350), (380, 320), (250, 440)], 5),
                doi={"Khối trước": (10, 100), "Khối trái": (-100, 10), "Khối phải": (90, 0), "Khối sau": (0, -110)}, mau=[("Khối trước", "#C79AC2"), ("Khối phải", "#D9C27A")])


def slv105():
    goc, P, t = lay("slv-a", (696, 558, 1489, 976), 2.4)
    kep = [dict(ten=f"Kẹp {i}", bong=8, con=dc.oc(t, o, bong=4), P=P(*q)) for i, (o, q) in enumerate((
        ((704, 857, 21, 23), ((588, 742), (660, 720), (700, 740), (740, 780), (747, 830), (750, 985), (660, 1007), (595, 950), (603, 900), (607, 830))),
        ((1198, 738, 22, 23), ((1080, 625), (1155, 605), (1200, 630), (1235, 680), (1242, 730), (1243, 870), (1155, 895), (1092, 840), (1102, 770), (1100, 690))),
        ((1669, 620, 21, 22), ((1557, 518), (1630, 495), (1680, 525), (1708, 580), (1712, 640), (1712, 748), (1632, 770), (1568, 715), (1578, 650), (1577, 575)))), 1)]
    vach = dict(ten="Vạch cắt", P=P((160, 500), (1500, 180), (1590, 250), (1500, 280), (230, 590)), chon=O_LIU, son=(138, 128, 31), net_=vach_cat(P, (203, 546), (1542, 226), 17, .64, 8.5, [((181, 514), (223, 571)), ((1520, 200), (1564, 252))]))
    xanh = dict(ten="Mảng xanh", lan=(20, 3, -.24), dung=[P((215, 700), (1100, 455), (1735, 320), (1745, 350), (1100, 495), (240, 740))], P=P((234, 723), (620, 606), (1100, 482), (1747, 342), (1765, 365), (1800, 395), (1840, 402), (1893, 430), (1903, 452), (1700, 525), (1500, 580), (1240, 648), (1100, 680), (900, 722), (740, 770), (600, 800), (370, 860), (357, 863), (348, 855)))
    mat = dict(ten="Mặt tấm", con=[vach, xanh], lan=(20, 3, -.24), P=P((25, 468), (95, 420), (128, 378), (500, 285), (830, 205), (1060, 155), (1105, 135), (1150, 110), (1188, 85), (1340, 62), (1500, 27), (1540, 50), (1590, 60), (1545, 90), (1535, 120), (1560, 165), (1600, 200), (1650, 215), (1710, 205), (1785, 192), (1838, 222), (1800, 270), (1760, 335), (1760, 355), (1800, 395), (1840, 402), (1895, 430), (1905, 455), (1700, 525), (1500, 580), (1240, 650), (1100, 680), (900, 722), (740, 770), (600, 800), (370, 861), (357, 864), (348, 856), (230, 718), (150, 610), (70, 515)))
    tam = np.mean(mat["P"], 0)
    suon = dict(ten="Sườn tấm", lan=(20, 3, -.28), to=[([tuple(tam + (np.array(q) - tam) * (.985, .96)) for q in mat["P"]], (112, 112, 148), 2)], P=P((25, 468), (25, 605), (100, 720), (200, 850), (300, 965), (330, 990), (370, 997), (590, 950), (750, 940), (1000, 865), (1090, 840), (1240, 818), (1560, 715), (1710, 682), (1860, 615), (1870, 580), (1905, 510), (1905, 455), (1895, 430), (1845, 400), (1828, 330), (1840, 265), (1838, 222), (1785, 195), (1720, 207), (1660, 195), (1622, 145), (1625, 105), (1590, 60), (1500, 70), (1300, 200), (800, 330), (300, 440)))
    return dict(goc=goc, bo=[*kep, mat, suon], ten="Tấm vỏ gắn cứng", file="tam-vo", ic="ic_slv105_tam_vo", u=2.2, nam=(.5, .58), nang="Bốn trạng thái: Nguyên, bật thêm Nứt 1 hoặc Nứt 2, còn Vỡ thì tắt Nguyên", xuat_=xuat_tt,
                sau=trang_thai((230, 235), [(90, 250), (190, 220), (300, 200), (400, 180), (140, 320), (250, 300), (360, 270), (450, 230)], 8),
                doi={"Kẹp 1": (-20, 70), "Kẹp 2": (0, 70), "Kẹp 3": (20, 70), "Mặt tấm": (0, -90)}, mau=[("Mặt tấm", "#D9B36A"), ("Mặt tấm/Mảng xanh", "#B0584A")])


def vach_cat(P, A, B, n, dac, day, dau):
    """Vạch cắt vẽ lại: n vạch đều nhau từ A tới B, hai đầu có vạch chắn. Dày như bản nới của xu_ly.py nhưng các vạch không dính nhau."""
    A, B = (np.array(P(q)[0]) for q in (A, B))
    b = 1 / (n - 1 + dac)
    return [(tuple(A + (B - A) * i * b), tuple(A + (B - A) * (i + dac) * b), day) for i in range(n)] + [(*P(*q), day) for q in dau]


O_LIU = lambda g: (g[..., 2] < g[..., 0] * .62) & (g[..., 0] > 90) & (g[..., 1] > 80)


def slv104():
    goc, P, t = lay("slv-b", (29, 122, 577, 635), 3.2)
    nap = dict(ten="Nắp bật", con=dc.oc(t, (1059, 129, 56, 46), (344, 872, 57, 50)), bong=[P((255, 1075), (390, 1060), (500, 990), (640, 930), (740, 910), (620, 1020), (480, 1170), (400, 1215), (340, 1210), (260, 1150))],
               P=P((35, 830), (45, 790), (80, 745), (165, 650), (230, 625), (275, 595), (290, 560), (300, 515), (380, 420), (450, 340), (530, 285), (610, 270), (650, 235), (680, 195), (850, 115), (1000, 45), (1050, 35), (1100, 45), (1210, 105), (1260, 160), (1278, 210), (1265, 265), (1100, 480), (900, 750), (850, 810), (800, 845), (500, 1000), (390, 1070), (330, 1090), (270, 1080), (80, 985), (50, 950), (38, 880)))
    goc_ = [dict(ten="Góc bọc trái", P=P((247, 1175), (262, 1150), (290, 1195), (340, 1235), (362, 1300), (362, 1370), (385, 1405), (340, 1400), (280, 1355), (250, 1300), (243, 1230))),
            dict(ten="Góc bọc trước", P=P((790, 1600), (788, 1500), (800, 1460), (850, 1437), (910, 1448), (990, 1434), (1030, 1455), (1050, 1500), (1050, 1590), (980, 1630), (900, 1645), (830, 1630))),
            dict(ten="Góc bọc phải", P=P((1745, 1030), (1757, 1080), (1757, 1170), (1720, 1250), (1650, 1295), (1600, 1303), (1612, 1200), (1630, 1140), (1680, 1095), (1735, 1065)))]
    than = dict(ten="Thân hộp", lan=(12, 30, 0), lo=P((1270, 265), (1330, 300), (1500, 385), (1620, 455), (1655, 490), (1640, 530), (1590, 565), (1490, 625), (1465, 700), (1440, 740), (1390, 795), (1362, 880), (1360, 920), (1300, 970), (1290, 1010), (1270, 1050), (1165, 1115), (1150, 1070), (1120, 1020), (1105, 970), (1040, 940), (980, 970), (900, 985), (850, 970), (700, 915), (650, 850), (800, 650), (1100, 350)),
                P=P((262, 1080), (262, 1250), (380, 1405), (790, 1600), (905, 1622), (1045, 1590), (1600, 1305), (1700, 1220), (1742, 1050), (1748, 540), (1740, 490), (1700, 435), (1600, 380), (1285, 210), (1100, 215), (700, 500), (330, 880), (270, 980)))
    day = dict(ten="Dây trong", P=P((810, 965), (820, 900), (860, 810), (930, 730), (1020, 680), (1120, 660), (1210, 685), (1275, 740), (1310, 820), (1302, 900), (1297, 960), (1290, 1040), (1240, 1090), (1165, 1125), (1100, 1050), (1000, 1010), (900, 1020)))
    mach = dict(ten="Bảng mạch", con=[dict(ten="Chip", P=P((1222, 650), (1230, 610), (1270, 525), (1290, 517), (1395, 550), (1400, 580), (1350, 700), (1330, 705), (1230, 665)))], P=P((1143, 650), (1165, 580), (1205, 425), (1230, 418), (1450, 475), (1555, 500), (1570, 530), (1550, 590), (1500, 650), (1450, 760), (1390, 860), (1320, 990), (1220, 980), (1140, 850)))
    long_ = dict(ten="Lòng hộp", lan=(25, 25, 0), P=P((1270, 255), (1500, 375), (1650, 460), (1670, 530), (1510, 650), (1400, 830), (1310, 1020), (1160, 1135), (1040, 975), (880, 1005), (680, 925), (800, 680), (1100, 340)))
    return dict(goc=goc, bo=[nap, *goc_, than, day, mach, long_], ten="Hòm vỡ", file="hom-vo", ic="ic_slv104_hom_vo", u=.8, nam=(.5, .7), nang="Dời Nắp bật là thấy trọn lòng hộp", xuat_=lambda im, m, ma: xuat([("", im)], m, ma),
                doi={"Nắp bật": (-90, -90), "Góc bọc trái": (-70, 40), "Góc bọc trước": (0, 90), "Góc bọc phải": (70, 40)}, mau=[("Nắp bật", "#D9B36A"), ("Thân hộp", "#8FB0A6")])


def slv112():
    goc, P, t = lay("slv-b", (1461, 99, 2143, 660), 2.7)
    khoa = dict(ten="Tấm khóa", bong=8, yen=[P((588, 530), (880, 745), (860, 790), (575, 560)), P((930, 740), (1300, 555), (1320, 590), (950, 790))], con=[*dc.oc(t, (740, 447, 49, 37), (1215, 485, 49, 37)), dict(ten="Vạch cắt", chon=O_LIU, son=(138, 128, 31), net_=vach_cat(P, (768, 584), (1150, 359), 5, .6, 13, [((722, 545), (814, 614)), ((1102, 330), (1190, 394))]), P=P((700, 540), (1080, 320), (1200, 380), (1190, 420), (830, 640), (790, 630)))],
                P=P((590, 540), (592, 500), (625, 450), (660, 430), (960, 265), (1015, 250), (1070, 262), (1200, 350), (1320, 435), (1338, 480), (1335, 540), (1310, 570), (1120, 667), (1025, 714), (950, 757), (905, 769), (862, 754), (800, 704), (720, 641), (597, 546)))
    dai = [dict(ten="Đai trước trái", bong=14, con=dc.oc(t, (338, 924, 41, 50), (338, 1149, 41, 50)), P=P((600, 543), (450, 615), (310, 685), (265, 730), (247, 790), (242, 900), (240, 1160), (255, 1195), (430, 1325), (470, 1338), (478, 1325), (465, 1290), (463, 960), (480, 890), (530, 845), (660, 775), (800, 705), (870, 640), (720, 500))),
           dict(ten="Đai trước phải", bong=20, con=dc.oc(t, (1372, 932, 45, 51), (1372, 1161, 45, 51)), P=P((1275, 572), (1450, 690), (1480, 740), (1488, 800), (1486, 1180), (1470, 1215), (1250, 1340), (1215, 1335), (1230, 1290), (1232, 930), (1210, 870), (1180, 830), (1100, 775), (1020, 718), (965, 650), (1080, 580), (1190, 520))),
           dict(ten="Đai sau trái", bong=8, P=P((468, 312), (485, 262), (530, 220), (700, 135), (750, 125), (805, 142), (900, 205), (975, 265), (1000, 330), (800, 440), (700, 400), (610, 340), (540, 292), (500, 298))),
           dict(ten="Đai sau phải", bong=8, P=P((1115, 295), (1240, 225), (1360, 162), (1395, 157), (1440, 175), (1600, 285), (1625, 310), (1628, 335), (1600, 320), (1570, 322), (1450, 385), (1330, 447), (1200, 440), (1080, 340)))]
    than = dict(ten="Thân", lan=(15, 15, 0), mien=[(P((10, 640), (75, 640), (250, 757), (480, 922), (725, 1095), (725, 1560), (10, 1300)), (40, 5, .67)), (P((866, 1110), (1225, 915), (1490, 760), (1870, 575), (1870, 920), (1780, 970), (1490, 1140), (930, 1460), (866, 1480)), (70, 3, -.56)), (P((866, 1481), (930, 1461), (1490, 1141), (1780, 971), (1870, 921), (1870, 1300), (866, 1560)), (40, 3, -.57))],
                to=[(P(*q), (160, 169, 196), None) for q in (((275, 683), (535, 855), (531, 862), (271, 690)), ((240, 742), (482, 912), (478, 919), (236, 749)), ((1188, 846), (1455, 688), (1459, 695), (1192, 853)), ((1222, 912), (1492, 758), (1496, 765), (1226, 919)))],
                P=P((30, 640), (35, 600), (60, 545), (120, 490), (300, 398), (480, 305), (650, 222), (820, 150), (1040, 35), (1100, 27), (1180, 35), (1360, 160), (1490, 245), (1630, 335), (1800, 455), (1835, 520), (1845, 600), (1845, 890), (1830, 950), (1780, 1010), (1640, 1095), (1490, 1180), (1350, 1262), (1210, 1340), (930, 1500), (860, 1517), (760, 1512), (710, 1495), (600, 1420), (480, 1335), (360, 1250), (240, 1165), (80, 1040), (40, 970), (28, 900)))
    return dict(goc=goc, bo=[khoa, *dai, than], ten="Kho gia cố", file="kho-gia-co", ic="ic_slv112_kho_gia_co", u=1.1, nam=(.5, .64), nang="Mở bằng Salvage Cutter: dời Tấm khóa và bốn Đai ra", xuat_=lambda im, m, ma: xuat([("", im)], m, ma),
                doi={"Tấm khóa": (0, -120), "Đai trước trái": (-90, 50), "Đai trước phải": (90, 50), "Đai sau trái": (-90, -50), "Đai sau phải": (90, -50)}, mau=[("Thân", "#8C6A58"), ("Tấm khóa", "#D9B36A")])


MON = {"SLV-101": slv101, "SLV-102": slv102, "SLV-103": slv103, "SLV-104": slv104, "SLV-105": slv105, "SLV-112": slv112}


def lam_mon(ma):
    m = MON[ma]()
    m["chu"] = (f"{ma}, {m['ten']}. {'Ngang' if ma in NO else 'Cạnh dài'} {str(m['u']).replace('.', ',')} u. Dấu cộng đỏ là điểm đặt chân. Icon 128 px và hình trên map xuất từ file này.",)
    return m


def to_tt(ds):
    """Tờ bốn trạng thái: hàng trên là hình Demo đang dùng, hàng dưới xuất từ file."""
    ds = {k: v for k, v in ds.items() if v["tt"]}
    o = Image.new("RGBA", (1920, 60 + 620 * len(ds)), "#5C5878")
    d = ImageDraw.Draw(o)
    d.text((24, 12), "ART-67: bốn trạng thái của điểm khai thác", font=F(26, True), fill="#F3EFE6")
    for i, (ma, m) in enumerate(ds.items()):
        for j, t in enumerate(("Nguyên", "Nứt 1", "Nứt 2", "Vỡ")):
            x, y = 24 + j * 474, 60 + i * 620
            d.text((x, y), f"{ma}, {t}: file vẽ, dưới là cỡ map cũ và mới", font=F(15), fill="#F3EFE6")
            h = ImageOps.contain(m["tt"][j], (450, 380), Image.LANCZOS)
            o.alpha_composite(h, (x, y + 24))
            c, n, _ = [v for k, v in enumerate(m["xuat"]) if k != 1][j]
            for q, im in enumerate((c, n)):
                im = ImageOps.contain(im, (226, 190), Image.LANCZOS)
                o.alpha_composite(im, (x + q * 230, y + 412))
    o.convert("RGB").save(T / "khai-thac-trang-thai-soi.png", optimize=True)


def to_chung():
    """Một tờ soi cho cả cụm, ghép từ ba tờ soi đã dựng."""
    a, b, c = (Image.open(T / f"{t}.png").convert("RGB") for t in ("dung-cu-soi", "khai-thac-soi", "khai-thac-trang-thai-soi"))
    hang = [i.crop((0, 60 + 560 * k, 1920, 620 + 560 * k)) for i in (a, b) for k in range((i.height - 60) // 560)]
    c = c.resize((1920, c.height * 1920 // c.width))
    w, h = 954, 954 * 560 // 1920
    n = (len(hang) + 1) // 2 * (h + 6)
    o = Image.new("RGB", (1920, 50 + n + c.height), "#5C5878")
    ImageDraw.Draw(o).text((16, 8), "ART-67 cụm 1: bảy dụng cụ, hai hòm, bốn điểm khai thác", font=F(26, True), fill="#F3EFE6")
    for k, i in enumerate(hang):
        o.paste(i.resize((w, h), Image.LANCZOS), (4 + k % 2 * (w + 4), 50 + k // 2 * (h + 6)))
    o.paste(c, (0, 50 + n))
    o.save(T / "art-67-cum-1-soi.png", optimize=True)


if __name__ == "__main__":
    ma = [a for a in sys.argv[1:] if a in MON] or list(MON)
    if "--thu" in sys.argv:
        for v in ma:
            dc.thu_code(v, sys.argv[sys.argv.index("--thu") + 1], lam_mon(v))
    else:
        ds = {v: dc.lam_file(v, lam_mon(v)) for v in ma}
        dc.to_soi(ds, "ART-67: hòm và điểm khai thác, file vẽ nhiều lớp", "khai-thac-soi.png")
        if any(v["tt"] for v in ds.values()):
            to_tt(ds)
        if len(ma) == len(MON):
            f = T / "SLV-111-hom-seed.psd"  # hòm mẫu ART-66 tách bằng script riêng, ở đây chỉ xuất hình cho Demo
            im = fv.gop(f).crop((130, 130, 130 + 539, 130 + 547))
            print("SLV-111 xuất lệch TB", [round(float(v[2]), 2) for v in xuat([("", im)], dict(goc=im, ic="ic_slv111_hom_seed", u=.75), "SLV-111")])
            to_chung()
