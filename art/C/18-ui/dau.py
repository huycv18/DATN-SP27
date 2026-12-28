"""ART-56: huy hiệu màn trạm Ember, dấu trên World Map và sương che vùng chưa tới. Vẽ bằng code, không sinh ảnh.
python -B -X utf8 dau.py -> greybox-web/anh/ui/dau/*.webp, khai-bao-dau.json, to-kiem-dau.png"""
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import distance_transform_edt, gaussian_filter

import ve
from ve import CAM, HONG, NAVY, OXY, S, To

C = Path(__file__).resolve().parent
GM = C.parents[2] / "projects" / "game-moi"
TRANH = GM / "greybox-web" / "anh" / "ui" / "tranh"
RA = GM / "greybox-web" / "anh" / "ui" / "dau"
PHONG = GM / "greybox-web" / "phong" / "montserrat-wght.ttf"
MUC, KEM, XANH, BAC_HA, TRO = "#121430", "#F3EFE6", "#1F7F70", "#8CE8D2", "#C3C9E6"
K = 2  # file gấp đôi cỡ hiện ở 1080p
DAU = {}


class Dau(To):
    """Tờ vuông cạnh n px ở 1080p. Mọi tọa độ trong các hàm vẽ là px ở 1080p."""

    def __init__(s, n, mam=1):
        super().__init__(n * K, n * K, 64, mam)
        s.x, s.y = s.X / K, s.Y / K
        s.run = .35 * (s.r[0](s.Y) + s.r[1](s.X)) / K  # tay run nhẹ, chung cho mọi nét của một dấu

    def lop(s, d, mau, giay=1.5, a=1.):
        """Tô phần d < 0, d tính bằng px ở 1080p."""
        s.phu(s.aa((d + s.run) * K), mau, a, giay)

    def tam(s, d, nen):
        """Bảng: mực ngoài cùng cho nền sáng, vành kem cho nền tối, rồi nét mực và ruột."""
        s.lop(d - 1.8, MUC, 0)
        s.lop(d, KEM)
        s.lop(d + 2.4, MUC, 0)
        s.lop(d + 3.8, nen)

    def vien(s, d, mau, day=1.9):
        """Hình có viền mực."""
        s.lop(d - day, MUC, 0)
        s.lop(d, mau)

    def tr(s, x, y, r):
        return np.hypot(s.x - x, s.y - y) - r

    def dg(s, P, bo=0.):
        return s.da_giac(np.array(P, float) * K) / K - bo

    def duong(s, P, w):
        return s.doan([(x * K, y * K) for x, y in P]) / K - w

    def hcn(s, x0, y0, x1, y1, r=2.):
        return s.dg([(x0 + r, y0 + r), (x1 - r, y0 + r), (x1 - r, y1 - r), (x0 + r, y1 - r)], r)


def dau(ten, n, **k):
    def gan(f):
        DAU[ten] = (f, n, k)
        return f
    return gan


# ---- huy hiệu trạm: khác nhau cả ở dáng bảng lẫn hình bên trong
@dau("tram-hong", 48, dung="Khoang hỏng, chưa đủ vật liệu")
def _(s):
    s.tam(s.hcn(4, 4, 44, 44, 9), CAM)
    can = s.duong([(18, 30), (29.5, 18.5)], 3)
    dau_mo = np.maximum(s.tr(31, 17, 7.6), -s.duong([(31.5, 16.5), (40, 8)], 2.9))
    vong = np.maximum(s.tr(16.5, 31.5, 5.8), -s.tr(16.5, 31.5, 2.2))
    s.vien(np.minimum(np.minimum(can, dau_mo), vong), KEM, 1.8)


@dau("tram-sua-duoc", 48, dung="Khoang hỏng, đã đủ vật liệu để sửa")
def _(s):
    s.tam(s.tr(24, 24, 20.5), XANH)
    s.vien(s.duong([(15, 24.5), (21.5, 31), (33.5, 17.5)], 2.9), KEM, 1.6)


@dau("tram-khoa", 48, dung="Khoang chưa mở được")
def _(s):
    s.tam(s.dg([(17, 7), (31, 7), (41, 17), (41, 31), (31, 41), (17, 41), (7, 31), (7, 17)], 3.5), NAVY)
    quai = np.where(s.y < 20, np.abs(s.tr(24, 20, 6.4)), np.abs(np.abs(s.x - 24) - 6.4)) - 1.9
    quai = np.maximum(quai, s.y - 25)
    s.vien(np.minimum(quai, s.hcn(14.5, 22.5, 33.5, 35.5, 2.5)), KEM, 1.4)
    s.lop(np.minimum(s.tr(24, 28, 2.1), s.duong([(24, 28), (24, 32)], 1.1)), MUC, 0)


@dau("tram-muc-tieu", 56, dung="Khoang mục tiêu, nhún trên khoang", neo="giữa cạnh dưới")
def _(s):
    s.tam(s.dg([(20.5, 6.5), (35.5, 6.5), (35.5, 25.5), (46.5, 25.5), (28, 48.5), (9.5, 25.5), (20.5, 25.5)], 3), BAC_HA)


# ---- World Map
@dau("map-minh-viet", 64, dung="Mình, bản Việt. Không xoay")
def _(s):
    s.tam(s.dg([(20.7, 25.5), (43.3, 25.5), (32, 45)], 3.6), CAM)


@dau("map-minh-niamh", 64, dung="Mình, bản Niamh. Không xoay")
def _(s):
    s.tam(s.dg([(32, 19.5), (44.5, 32), (32, 44.5), (19.5, 32)], 3), HONG)


@dau("map-huong", 64, dung="Mũi chỉ hướng bay, đặt trùng tâm với dấu mình rồi xoay. Góc 0 là lên trên")
def _(s):
    s.vien(s.dg([(32, 3.2), (39, 11), (25, 11)], .8), KEM, 1.8)


@dau("map-nha", 48, dung="Station Ember")
def _(s):
    s.lop(s.dg([(24, 6), (42, 21), (38, 24), (38, 41), (10, 41), (10, 24), (6, 21)], 3.4), MUC, 0)
    s.lop(s.hcn(11.5, 20, 36.5, 40.5, 2), KEM)
    s.lop(s.dg([(24, 8), (39.5, 21), (8.5, 21)], 2.2), MUC, 0)
    s.lop(s.dg([(24, 9), (38, 20.8), (10, 20.8)], 1), BAC_HA)
    s.lop(s.hcn(19.5, 28, 28.5, 40.5, 1.5), MUC, 0)


@dau("map-cua", 48, dung="Lối vào Station Cinder")
def _(s):
    s.tam(s.hcn(5, 5, 43, 43, 3), NAVY)
    s.lop(np.minimum(np.minimum(s.hcn(11.5, 12, 15.5, 38, .6), s.hcn(32.5, 12, 36.5, 38, .6)), s.hcn(11.5, 11, 36.5, 15, .6)), KEM)  # khuôn cửa
    s.lop(np.minimum(s.duong([(24, 36), (24, 27)], 1.9), s.dg([(24, 20), (29.4, 27), (18.6, 27)], .8)), KEM)


def cot(s, bat):
    than = s.dg([(20.5, 7), (35.5, 7), (32.5, 42), (23.5, 42)], 1.5)
    de = np.hypot((s.x - 28) / 1.9, s.y - 44) * 1.25 - 8.6
    if bat:
        s.lop(np.minimum(than, de) - 2.4, MUC, 0)
        s.lop(de, KEM)
        s.lop(than, OXY)
        s.lop(s.dg([(25.6, 7), (30.4, 7), (29.3, 42), (26.7, 42)], .5), KEM)
        for x in (12, 44):
            s.vien(s.duong([(x, 15), (x, 31)], 1.5), OXY, 1.5)
    else:
        d = np.minimum(than, de)
        s.lop(np.abs(d) - 3.1, MUC, 0)
        s.lop(np.abs(d) - 1.3, KEM)


dau("map-beacon-bat", 56, dung="Recall Beacon đã bật")(lambda s: cot(s, True))
dau("map-beacon-tat", 56, dung="Recall Beacon chưa bật, ruột rỗng")(lambda s: cot(s, False))


@dau("map-cache", 44, dung="Oxygen Cache")
def _(s):
    s.lop(np.minimum(s.hcn(12, 11, 32, 40, 8), s.hcn(16.5, 4, 27.5, 14, 2)) - 1.9, MUC, 0)
    s.lop(s.hcn(16.5, 4, 27.5, 9.5, 1.6), KEM)
    s.lop(s.hcn(12, 11, 32, 40, 8), OXY)
    s.lop(np.maximum(s.hcn(12, 11, 32, 40, 8), np.abs(s.y - 25.5) - 4.2), MUC, 0)
    s.lop(np.maximum(s.hcn(12, 11, 32, 40, 8), np.abs(s.y - 25.5) - 2.6), KEM)


def so(s, chu, mau, x, y, co):
    f = ImageFont.truetype(str(PHONG), co * K * S); f.set_variation_by_axes([700])
    m = Image.new("L", (s.w * S, s.h * S))
    ImageDraw.Draw(m).text((x * K * S, y * K * S), chu, font=f, fill=255, anchor="mm")
    s.phu(np.asarray(m) / 255., mau)


def ngach(s, n, dong):
    s.lop(s.tr(28, 28, 20.2), MUC, 0)
    if not dong:
        s.lop(s.tr(28, 28, 18.2), KEM)
        so(s, str(n), MUC, 28, 28, 24 if n < 10 else 22)
        return
    g = np.mod(np.arctan2(s.y - 28, s.x - 28) / (2 * np.pi) * 10, 1)
    s.lop(np.maximum(np.abs(s.tr(28, 28, 17.4)) - 1.2, (np.abs(g - .5) - .3) * 11), TRO)  # vành đứt
    so(s, str(n), TRO, 27, 27, 23 if n < 10 else 20)
    d = np.minimum(s.duong([(38, 38), (47, 47)], 2.1), s.duong([(47, 38), (38, 47)], 2.1))
    s.lop(d - 2.6, MUC, 0)
    s.lop(d, KEM)


for n in range(1, 11):
    dau(f"map-ngach-{n}", 56, dung=f"Ngách {n}")(lambda s, n=n: ngach(s, n, False))
    dau(f"map-ngach-{n}-dong", 56, dung=f"Ngách {n}, đang đóng")(lambda s, n=n: ngach(s, n, True))

# ---- sương: một lớp giấy phủ cả tranh, chừa vùng đã mở
LAT, CUM = (1472, 912), 112  # ô lát vừa một khung tranh nên không thấy lặp, và cạnh ảnh cụm mây, px ở 1080p
SUONG, MAY = "#393D70", "#4C5188"


def suong_nen():
    """Từng đám mây giấy bẹt chồng lên nhau: đỉnh có nét mực đứt, chân tan vào nền, gạch nét ở sườn. Liền cả bốn mép."""
    g = np.random.default_rng(56)
    W, H = LAT
    c = np.tile(ve.rgb(SUONG), (H, W, 1))
    c += 5 * (lambda a: a / a.std())(gaussian_filter(g.normal(size=(H, W)), (40, 90), mode="wrap"))[..., None]
    y, x = np.mgrid[:190, :420].astype(float)
    luoi = [(i * W / 7 + (j % 2) * W / 14, j * H / 9) for j in range(9) for i in range(7)]
    for ox, oy in luoi:
        ox, oy, n = ox + g.uniform(-45, 45), oy + g.uniform(-24, 24), g.integers(5, 8)
        cx = 210 + np.linspace(-1, 1, n) * 24 * n + g.uniform(-8, 8, n)
        bk = 20 + 26 * np.cos(np.linspace(-1.2, 1.2, n)) + g.uniform(-6, 6, n)
        d = np.min([np.hypot(x - a, (y - 118) * 1.12) - b for a, b in zip(cx, bk)], 0)
        tan = np.clip((132 - y) / 62, 0, 1)
        u = np.abs(np.mod((x + g.uniform(0, 99)) / g.uniform(44, 62), 1) - .5)
        net = np.clip(1.35 - np.abs(d), 0, 1) * np.clip((.44 - u) * 40, 0, 1)
        gach = np.clip(1 - np.abs(np.mod((x + y) / 7, 1) - .5) * 7 / 1.414 / .55, 0, 1) * np.clip((-d - 7) / 3, 0, 1) * np.clip((17 + d) / 3, 0, 1) * (x > 210 + 12 * n)
        iy, ix = np.ix_((y[:, 0] + oy).astype(int) % H, (x[0] + ox).astype(int) % W)
        v = c[iy, ix]
        v += (ve.rgb(MAY) + g.uniform(-5, 5) - v) * (np.clip(.5 - d, 0, 1) * tan * .8)[..., None]
        v += (ve.rgb(MUC) - v) * (np.maximum(net * .6, gach * .42) * tan)[..., None]
        c[iy, ix] = v
    c += 2 * gaussian_filter(g.normal(size=(H, W)), .7, mode="wrap")[..., None] / .4
    return Image.fromarray(c.clip(0, 255).astype("uint8"))


def suong_cum():
    """Mặt nạ một cụm mây: năm múi, mép mềm. Màu trắng, code tô lại bằng nền sương."""
    y, x = np.mgrid[:CUM, :CUM] + .5 - CUM / 2
    d = np.hypot(x, y) - 32
    for i in range(7):
        t = 2 * np.pi * (i + .13 * np.sin(5 * i)) / 7
        d = np.minimum(d, np.hypot(x - 26 * np.cos(t), y - 26 * np.sin(t)) - (18 if i % 2 else 15))
    a = np.clip(.5 - d / 5, 0, 1)
    return Image.fromarray(np.dstack([np.full((CUM, CUM, 3), 255), a * 255]).astype("uint8"))


def suong_mep():
    """Nét mép: vài gạch mực cong ôm mặt cụm mây phía vùng đã mở. Hướng mở là sang phải."""
    s = Dau(56, 9)
    s.run = 0
    for r, a0, a1, day in ((22, -52, 38, 1.15), (17.5, -20, 50, .95), (13.5, -44, 6, .8)):
        t = np.radians(np.linspace(a0, a1, 14))
        u = np.degrees(np.arctan2(s.y - 28, s.x - 28))
        thon = np.clip(np.minimum(u - a0, a1 - u) / 22, .25, 1)  # hai đầu nét thon lại
        s.lop(s.duong([(28 + r * np.cos(i), 28 + r * np.sin(i)) for i in t], 0) - day * thon, MUC, 0)
    return s.xong()


# ---- ghép sương đúng như code web sẽ làm trên canvas
NHA = (682, 1520)  # tâm Station Ember, px của map-khong-chu.webp
GHEP = {"cach": 34, "lech": 7, "chua": 50, "chua_quanh_ember": {"tam": NHA, "r": 150}, "vien": 3, "muc": MUC}


def suong(mo_vung, nen, cum, mep, W=1464, H=910):
    """mo_vung: các vòng đa giác đã mở, px ở 1080p. Trả lớp sương RGBA."""
    m = Image.new("L", (W, H), 255)
    d = ImageDraw.Draw(m)
    for v in mo_vung:
        d.polygon([tuple(p) for p in v], fill=0)
    (ex, ey), er = np.array(NHA) / 2, GHEP["chua_quanh_ember"]["r"] / 2
    d.ellipse((ex - er, ey - er, ex + er, ey + er), fill=0)
    xa, (iy, ix) = distance_transform_edt(np.asarray(m) > 0, return_indices=True)
    g, b, diem = np.random.default_rng(1), GHEP["cach"], []
    for j in range(-1, H // int(b * .87) + 3):
        for i in range(-1, W // b + 3):
            x, y = (i + j % 2 / 2) * b + g.uniform(-1, 1) * GHEP["lech"], j * b * .87 + g.uniform(-1, 1) * GHEP["lech"]
            q = min(max(int(y), 0), H - 1), min(max(int(x), 0), W - 1)
            if xa[q] >= GHEP["chua"]:
                diem.append((x, y, g.uniform(0, 360), xa[q], np.degrees(np.arctan2(iy[q] - y, ix[q] - x))))
    ra = Image.new("RGBA", (W, H))
    gach = Image.new("RGBA", (W, H))
    for lui, to in ((0, Image.new("RGB", (W, H), MUC)), (GHEP["vien"], None)):
        a = Image.new("RGBA", (W, H))
        c = cum.resize((CUM - 2 * lui,) * 2, Image.LANCZOS)
        for x, y, goc, _, _ in diem:
            q = c.rotate(goc, Image.BICUBIC)
            a.alpha_composite(*khop(q, x, y, W, H))
        if to is None:
            to = Image.new("RGB", (W, H))
            [to.paste(nen, (i, j)) for i in range(0, W, LAT[0]) for j in range(0, H, LAT[1])]
        to.putalpha(a.getchannel("A"))
        ra.alpha_composite(to)
    for x, y, _, r, huong in diem:
        if r < GHEP["chua"] + 26:
            gach.alpha_composite(*khop(mep.resize((56, 56), Image.LANCZOS).rotate(-huong, Image.BICUBIC), x, y, W, H))
    gach.putalpha(gach.getchannel("A").point(lambda v: v * .55))
    ra.alpha_composite(gach)
    return ra


def khop(q, x, y, W, H):
    """Cắt phần thò ra ngoài khung để dán được. Trả ảnh và góc trên trái."""
    x, y = round(x - q.width / 2), round(y - q.height / 2)
    o = (max(0, -x), max(0, -y), min(q.width, W - x), min(q.height, H - y))
    return (q.crop(o), (max(0, x), max(0, y))) if o[2] > o[0] and o[3] > o[1] else (Image.new("RGBA", (1, 1)), (0, 0))


# Khai cuối danh sách để hạt nét của các dấu trên không đổi
@dau("map-minh-jonas", 64, dung="Mình, bản Jonas. Không xoay")
def _(s):
    s.tam(s.tr(32, 32, 12.4), "#1FB5D6")


@dau("map-minh-mei", 64, dung="Mình, bản Mei. Không xoay")
def _(s):
    s.tam(s.hcn(21, 21, 43, 43, 3), "#D8E21F")


def xuat():
    RA.mkdir(parents=True, exist_ok=True)
    kb = {}
    for i, (ten, (f, n, k)) in enumerate(DAU.items()):
        s = Dau(n, i % 7 + 1)
        f(s)
        im = s.xong()
        b = im.getbbox(alpha_only=True)
        assert min(b[0], b[1], im.width - b[2], im.height - b[3]) >= 1, (ten, "chạm mép", b)
        im.save(RA / f"{ten}.webp", quality=88, alpha_quality=100, method=6)
        kb[ten] = {"file": f"ui/dau/{ten}.webp", "w": n, "h": n, **k}
    suong_nen().save(RA / "suong-nen.webp", quality=82, method=6)
    suong_cum().save(RA / "suong-cum.webp", quality=80, method=6)
    suong_mep().save(RA / "suong-mep.webp", quality=88, method=6)
    kb |= {"suong-nen": {"file": "ui/dau/suong-nen.webp", "w": LAT[0], "h": LAT[1], "dung": "Nền sương, lát liền bốn phía"},
           "suong-cum": {"file": "ui/dau/suong-cum.webp", "w": CUM, "h": CUM, "dung": "Mặt nạ một cụm mây, chỉ lấy alpha"},
           "suong-mep": {"file": "ui/dau/suong-mep.webp", "w": 56, "h": 56, "dung": "Nét mực ở mép, góc 0 là vùng mở nằm bên phải"}}
    ghep = ["Đơn vị px ở 1080p, trong khung tranh 1464 x 910. Đa giác ở map-vung.json chia 2",
            "1. Rải điểm lưới so le: cách ngang `cach`, dọc `cach` x 0,87, lệch ngẫu nhiên tối đa `lech`, hạt cố định",
            "2. Bỏ điểm nằm trong hoặc gần vùng đã mở hơn `chua` px, tính cả vòng tròn quanh Station Ember (tâm và r là px của ảnh map, chia 2)",
            "3. Canvas A: vẽ suong-cum ở mọi điểm còn lại, xoay ngẫu nhiên, rồi source-in tô màu `muc`",
            "4. Canvas B: như A nhưng cụm nhỏ hơn mỗi phía `vien` px, rồi source-in tô bằng pattern suong-nen",
            "5. Chồng A, B, rồi suong-mep ở các điểm cách vùng mở dưới `chua` + 26 px, xoay về phía vùng mở, alpha 0,55",
            "Ghép một lần khi mở bản đồ hoặc khi có vùng mới, giữ canvas lại. Hàm mẫu: suong() trong art/C/18-ui/dau.py"]
    (RA / "khai-bao-dau.json").write_text(json.dumps({"ghiChu": "w, h là cỡ hiện ở 1080p, file gấp đôi (trừ ba hình sương nền và cụm). Neo ở tâm hình, trừ khi có `neo`", "images": kb, "suong": {**GHEP, "cach_ghep": ghep}}, ensure_ascii=False, indent=1) + "\n", "utf8")
    nang = sum(p.stat().st_size for p in RA.iterdir())
    print(len(kb), "hình,", round(nang / 1024, 1), "KB, sương", [round((RA / f"suong-{t}.webp").stat().st_size / 1024, 1) for t in ("nen", "cum", "mep")])
    assert nang < 200 * 1024


# ---- tờ kiểm và số đo
mo = lambda t: Image.open(RA / f"{t}.webp").convert("RGBA")
chu = lambda n, b=True: ImageFont.truetype("C:/Windows/Fonts/" + ("segoeuib.ttf" if b else "segoeui.ttf"), n)
xam = lambda im: Image.merge("RGBA", [*[im.convert("L")] * 3, im.getchannel("A")])


def dat(to, ten, x, y, k=1., goc=0, neo_day=False):
    n = round(DAU[ten][1] * k)
    im = mo(ten).rotate(goc, Image.BICUBIC).resize((n, n), Image.LANCZOS)
    to.alpha_composite(im, (round(x - n / 2), round(y - (n if neo_day else n / 2))))


def man_tram():
    to = Image.open(TRANH / "tram-hong.webp").convert("RGBA")
    kh = json.loads((TRANH / "khoang.json").read_text("utf8"))["khoang"]
    for ma, ten in {"KH05": "tram-sua-duoc", "KH04": "tram-hong", "KH13": "tram-hong", "KH06": "tram-khoa", "KH07": "tram-khoa"}.items():
        dat(to, ten, *kh[ma]["huy_hieu"])
    x, y = kh["KH05"]["huy_hieu"]
    dat(to, "tram-muc-tieu", x, y - 30, neo_day=True)
    return to


def man_map(mo_ten=("Mooring Basin",)):
    J = json.loads((TRANH / "map-vung.json").read_text("utf8"))
    to = Image.new("RGBA", (1920, 1080), "#0A0E22")
    tranh = Image.open(TRANH / J["anh"]).convert("RGBA").resize((1464, 910), Image.LANCZOS)
    vong = [np.array(q) / 2 for v in J["vung"] if v["ten_en"] in mo_ten for q in v["vong"]]
    tranh.alpha_composite(suong(vong, Image.open(RA / "suong-nen.webp").convert("RGB"), mo("suong-cum"), mo("suong-mep")))
    ma = {g["ma"]: np.array(g["tam"]) / 2 for g in J["ngach"]}
    dat(tranh, "map-nha", NHA[0] / 2, NHA[1] / 2 - 4)
    dat(tranh, "map-cua", 497, 592)
    dat(tranh, "map-ngach-1", *ma["NG-1"])
    dat(tranh, "map-ngach-2-dong", *ma["NG-2"])
    dat(tranh, "map-huong", 455, 690, goc=-50)
    dat(tranh, "map-minh-viet", 455, 690)
    to.alpha_composite(tranh, (58, 112))
    d = ImageDraw.Draw(to)
    d.text((58, 40), "Bản đồ, chỉ Mooring Basin đã mở", font=chu(34), fill=KEM)
    for i, (t, c) in enumerate((("map-minh-viet", "Mình, Việt"), ("map-minh-niamh", "Mình, Niamh"), ("map-nha", "Station Ember"), ("map-cua", "Lối vào Cinder"), ("map-beacon-bat", "Beacon đã bật"), ("map-beacon-tat", "Beacon chưa bật"), ("map-cache", "Oxygen Cache"), ("map-ngach-7", "Ngách đang mở"), ("map-ngach-10-dong", "Ngách đang đóng"))):
        y = 150 + i * 64
        if "minh" in t:
            dat(to, "map-huong", 1580, y, goc=-50 * (i or -1))
        dat(to, t, 1580, y)
        d.text((1622, y), c, font=chu(22, False), fill=KEM, anchor="lm")
    return to


def dai(nen):
    """Mọi dấu trên một nền, cỡ 1080p rồi cỡ 720p, màu rồi đen trắng."""
    ten = [t for t in DAU if "ngach" not in t] + ["map-ngach-1", "map-ngach-8", "map-ngach-10", "map-ngach-1-dong", "map-ngach-8-dong", "map-ngach-10-dong"]
    o = Image.new("RGBA", (1920, 128))
    [o.paste(nen, (i, j)) for i in range(0, 1920, nen.width) for j in range(0, 128, nen.height)]
    x = 40
    for f in (lambda v: v, xam):
        lop = Image.new("RGBA", o.size)
        for i, t in enumerate(ten):
            dat(lop, t, x + i * 52, 38)
            dat(lop, t, x + i * 52, 96, 2 / 3)
        o.alpha_composite(f(lop))
        x += len(ten) * 52 + 12
    return o


def do():
    """Tương phản của phần sáng nhất và tối nhất trong dấu so với từng nền, và độ khác nhau khi đen trắng ở cỡ 720p."""
    lin = lambda c: np.where(c / 255 <= .04045, c / 255 / 12.92, ((c / 255 + .055) / 1.055) ** 2.4) @ [.2126, .7152, .0722]
    cr = lambda a, b: (max(a, b) + .05) / (min(a, b) + .05)
    nen = {"trời": "#0A0F24", "sàn tối": "#4A4B78", "sương": SUONG, "mây": MAY, "tường sáng": "#E9E3DC"}
    xau = []
    for t in DAU:
        p = np.asarray(mo(t)).astype(float)
        v = lin(p[p[..., 3] > 250][:, :3])
        lo, hi = np.percentile(v, [4, 96])
        xau += [(round(max(cr(lo, n), cr(hi, n)), 1), t, k) for k, n in ((k, lin(ve.rgb(c))) for k, c in nen.items())]
    print("tương phản thấp nhất:", sorted(xau)[:4])
    assert min(xau)[0] >= 3
    nho = {}
    for t in DAU:
        o = Image.new("RGBA", (56, 56), SUONG)
        dat(o, t, 28, 28, 2 / 3)
        nho[t] = np.asarray(o.convert("L")).astype(float)
    ds = sorted((round(float(np.abs(nho[a] - nho[b]).sum() / 38 ** 2), 1), a, b) for i, a in enumerate(nho) for b in list(nho)[i + 1:] if a.split("-")[0] == b.split("-")[0])
    print("giống nhau nhất, đen trắng 720p:", ds[:5])


def kiem_mach():
    """Mạch lát của nền sương. Hình gốc: bước nhảy ở mép không hơn bước nhảy thường trong ô. File nén: dưới 3 trên 255, mắt không thấy."""
    for ten, im in (("gốc", suong_nen()), ("file", Image.open(RA / "suong-nen.webp").convert("RGB"))):
        a = np.asarray(im).astype(float)
        for huong, b in (("ngang", a.transpose(1, 0, 2)), ("dọc", a)):
            mach, trong = np.abs(b[0] - b[-1]).mean(), np.abs(np.diff(b, axis=0)).mean((1, 2)).max()
            print(f"mạch sương {ten}, {huong}: {mach:.2f}, trong ô lớn nhất {trong:.2f}")
            assert mach < (trong * 1.1 if ten == "gốc" else 3)


def kiem():
    to = Image.new("RGBA", (1920, 2160 + 4 * 160 + 20), "#0A0E22")
    to.alpha_composite(man_tram(), (0, 0))
    to.alpha_composite(man_map(), (0, 1080))
    d = ImageDraw.Draw(to)
    tram = Image.open(TRANH / "tram-hong.webp").convert("RGBA")
    for i, (t, n) in enumerate((("Trời", Image.new("RGBA", (64, 64), "#0A0F24")), ("Sàn trạm", tram.crop((560, 420, 860, 548))), ("Sương", Image.open(RA / "suong-nen.webp").convert("RGBA")), ("Nền sáng", Image.new("RGBA", (64, 64), "#E9E3DC")))):
        y = 2170 + i * 160
        d.text((24, y), t + ": hàng trên cỡ 1080p, hàng dưới cỡ 720p. Trái màu, phải đen trắng", font=chu(17, False), fill=KEM)
        to.alpha_composite(dai(n), (0, y + 27))
    d.text((1890, 1130), "Vẽ bằng code, bản sửa 2 chưa duyệt", font=chu(17, False), fill=KEM, anchor="ra")
    to.convert("RGB").save(C / "to-kiem-dau.png", optimize=True)


if __name__ == "__main__":
    xuat()
    do()
    kiem_mach()
    kiem()
