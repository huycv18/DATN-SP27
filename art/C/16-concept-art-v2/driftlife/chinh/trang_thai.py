"""Bước 2 phần D: tờ trạng thái từng loài trên dáng bản 2 đã duyệt. Vòng, luồng, mẫu chết, vết nứt làm bằng code.
python -X utf8 trang_thai.py [arc-eel sting-krill skitter-ray driftmoth]  ->  trang-thai-<loài>.png, v2/<loài>-<trạng thái>.png"""
import importlib.util
import sys

import numpy as np
from PIL import Image, ImageChops, ImageColor, ImageDraw
from scipy import ndimage

import dang_v2 as V

C, G, DL = V.C, V.G, V.DL
f, MUC, MO, NEN, PX = DL.f, DL.MUC, DL.MO, DL.NEN, DL.PX
spec = importlib.util.spec_from_file_location("tt", G / "trang-thai/dung.py")
TT = importlib.util.module_from_spec(spec)
spec.loader.exec_module(TT)  # vòng tê liệt, vòng tiến độ, luồng bắt, viền
ICON = G.parent / "icon-vat-pham"

# ---------------------------------------------------------------- tách ảnh sinh
def o_sinh(ten, cac_o):
    """Tách các dáng trên một ảnh sinh: mỗi mảng rời thuộc ô chứa trọng tâm của nó (tọa độ 0..1)."""
    a = np.array(Image.open(C / f"{ten}-1.png").convert("RGBA"))
    lab, n = ndimage.label(a[..., 3] > 128)
    H, W = lab.shape
    tam = ndimage.center_of_mass(lab > 0, lab, range(1, n + 1))
    dem = np.bincount(lab.ravel())
    out = {}
    for khoa, (x0, y0, x1, y1) in cac_o.items():
        chon = [i + 1 for i, (y, x) in enumerate(tam) if dem[i + 1] > 1500 and x0 <= x / W < x1 and y0 <= y / H < y1]
        assert chon, (ten, khoa)
        m = ndimage.binary_dilation(np.isin(lab, chon), iterations=4)
        b = a.copy()
        b[..., 3] = np.where(m, b[..., 3], 0)
        out[khoa] = V.mat(Image.fromarray(b))
    return out


# ---------------------------------------------------------------- mẫu chết
def xam(im):
    a = np.array(im).astype(float)
    L = a[..., :3] @ [.299, .587, .114]
    a[..., :3] = (a[..., :3] * .22 + (L[..., None] * [.93, .95, 1.06]) * .78) * .86
    return Image.fromarray(a.clip(0, 255).astype(np.uint8))


def vo(im, moc, nghieng=0.0):
    """Cắt hình thành các khúc theo đường răng cưa dọc ở các mốc x (0..1), đầu gãy xám lì."""
    a = np.array(im)
    H, W = a.shape[:2]
    yy, xx = np.mgrid[:H, :W]
    rang = max(W, H) * .018
    song = np.abs((yy / (rang * 2.2)) % 1 - .5) * 2 * rang - rang / 2
    x = xx + song + (yy - H / 2) * nghieng
    canh = [-1e9, *[m * W for m in moc], 1e9]
    ra = []
    for x0, x1 in zip(canh, canh[1:]):
        trong = (x > x0) & (x <= x1)
        p = a.copy()
        p[..., 3] = np.where(trong, a[..., 3], 0)
        ngoai = (a[..., 3] > 128) & ~trong
        day = max(4, round(max(W, H) * .012))
        gay = (p[..., 3] > 128) & ndimage.binary_dilation(ngoai, iterations=day)
        p[..., :3][gay] = (150, 150, 168)
        p[..., :3][(p[..., 3] > 0) & ndimage.binary_dilation(ngoai, iterations=max(2, day // 3))] = (38, 42, 76)
        q = Image.fromarray(p)
        ra.append(q.crop(q.getbbox()))
    return ra


def chet(than, k, moc, xep, ma, khay_px=54, khay_y=40):
    """Mẫu chết: các khúc xám trôi rời và khay SMP có viền nhặt. xep: (lệch x, lệch y theo px game, góc xoay) từng khúc."""
    """Trả (hình đủ khay, hình chỉ các khúc để tô đen)."""
    khuc = [xam(p).rotate(g, Image.BICUBIC, expand=True) for p, (_, _, g) in zip(vo(than, moc), xep)]
    khay = Image.open(ICON / f"ic_{ma}.png").convert("RGBA")
    khay = khay.crop(khay.getbbox())
    khay = TT.vien(DL.co(khay, khay_px / k), max(2, round(1.6 / k)), (255, 255, 255))
    cho = [(dx / k, dy / k) for dx, dy, _ in xep] + [(0, khay_y / k)]
    hinh = khuc + [khay]
    x0 = min(x - p.width / 2 for p, (x, y) in zip(hinh, cho))
    y0 = min(y - p.height / 2 for p, (x, y) in zip(hinh, cho))
    x1 = max(x + p.width / 2 for p, (x, y) in zip(hinh, cho))
    y1 = max(y + p.height / 2 for p, (x, y) in zip(hinh, cho))
    out = Image.new("RGBA", (int(x1 - x0) + 2, int(y1 - y0) + 2))
    than_ = out.copy()
    for i, (p, (x, y)) in enumerate(zip(hinh, cho)):
        goc = (int(x - p.width / 2 - x0), int(y - p.height / 2 - y0))
        out.alpha_composite(p, goc)
        if i < len(khuc):
            than_.alpha_composite(p, goc)
    return out, than_


# ---------------------------------------------------------------- hiệu ứng
def dat(to, st, cx, cy, z, sang_vien=None):
    """Đặt một trạng thái tâm (cx, cy), z px tờ cho mỗi px trong game."""
    im, k, hieu = st
    p = TT.co(im, k * z)
    u, t = PX * z, min(max(.75, z * .8), 1.4)
    r = hieu.get("vong", .7) * u
    x, y = round(cx - p.width / 2), round(cy - p.height / 2)
    vong = {"te-liet": TT.vong_te_liet, "bi-bat": TT.vong_tien_do}.get(hieu.get("loai"))
    if vong:
        vong(to, cx, cy, r, t, True)
    if sang_vien:
        v = V.co_vien(im, max(im.size) * k * z) if sang_vien == 1 else TT.vien(p, 2, (243, 230, 255))
        to.alpha_composite(v, (round(cx - v.width / 2), round(cy - v.height / 2)))
    else:
        to.alpha_composite(p, (x, y))
    if vong:
        vong(to, cx, cy, r, t, False)
    if hieu.get("loai") == "bi-bat":
        a, b = hieu["tay"]
        c, d = hieu["bam"]
        TT.luong(to, (cx - a * r, cy + b * r), (x + p.width * c, y + p.height * d), t)


# ---------------------------------------------------------------- tờ
def chia(tat, rong, z=1.0):
    """Tâm x của từng hình khi khe giữa các hình bằng nhau (hình rộng được nhiều chỗ hơn)."""
    w = [max(st[0].width * st[1], PX * 1.4 * st[2].get("vong", 0)) * z for *_, st, _v in tat]
    khe = (rong - sum(w)) / len(w)
    assert khe >= 0, ("không đủ chỗ", sum(w), rong)
    x, ra = 0, []
    for v in w:
        ra.append(x + khe / 2 + v / 2)
        x += v + khe
    return ra

def nen_hai():
    nen = Image.open(DL.ART / "C/15-style-citizen-sleeper/map/07-xac-lon-1920.png").convert("RGBA").crop((40, 640, 1880, 876))
    return V.lat(nen.crop((240, 66, 460, 216)), 1840, 150), V.lat(nen.crop((1250, 70, 1550, 220)), 1840, 150)


def to_loai(tep, ten, phu, hang, ghi, z_that=1.0):
    """hang: list hàng, mỗi hàng list (khóa, nhãn, dòng phụ, màu, trạng thái, sáng viền)."""
    to = Image.new("RGBA", (1920, 1080), NEN)
    d = ImageDraw.Draw(to)
    d.text((40, 12), ten, font=f(34, True), fill=MUC)
    d.text((40, 58), phu, font=f(18), fill=MO)
    d.text((1880, 24), "Ảnh AI, concept, chưa duyệt", font=f(18, True), fill="#B4471A", anchor="ra")
    tat = [c for h in hang for c in h]
    cao = 250 if len(hang) == 1 else 148
    y = 96
    for h in hang:
        d.line((40, y, 1880, y), fill="#C4C2BC", width=2)
        rong = 1840 / len(h)
        # một z chung cho cả hàng để so cỡ được
        z = min(min((rong - 20) / (st[0].width * st[1]), cao / (st[0].height * st[1])) for *_, st, _v in h)
        for i, (_, nhan, dong, mau, st, _v) in enumerate(h):
            cx = 40 + rong * (i + .5)
            o = Image.new("RGBA", (int(rong), cao + 14), NEN)
            dat(o, st, o.width / 2, o.height / 2, z)
            to.alpha_composite(o, (int(cx - o.width / 2), y + 4))
            d.text((cx, y + cao + 20), nhan, font=f(20, True), fill=mau, anchor="ma")
            d.text((cx, y + cao + 47), dong, font=f(15), fill=MO, anchor="ma")
        y += cao + 74
    # tô đen, chỉ thân
    d.line((40, y, 1880, y), fill="#C4C2BC", width=2)
    d.text((40, y + 6), "Tô đen, chỉ thân", font=f(18, True), fill=MUC)
    cao_den = 636 - y - 36 if len(hang) == 1 else 78
    cao_den = max(cao_den, 120) if len(hang) == 1 else cao_den
    z = min(1800 / sum(st[0].width * st[1] + 14 for *_, st, _v in tat), min(cao_den / (st[0].height * st[1]) for *_, st, _v in tat))
    for x, (*_, st, _v) in zip(chia(tat, 1840, z), tat):
        DL.dan(to, DL.den(TT.co(st[2].get("den", st[0]), st[1] * z)), 40 + x, y + 32 + cao_den / 2)
    # cỡ thật
    y = y + 32 + cao_den + 6
    for nen, chu in zip(nen_hai(), ("Cỡ thật 1080p, trời tối", "Cỡ thật 1080p, xác tàu")):
        cao_o = (1076 - y) // 2 - 24 if chu.endswith("tối") else 1076 - y - 24
        dai = nen.crop((0, 0, 1840, cao_o))
        for x, (*_, st, v) in zip(chia(tat, 1840), tat):
            dat(dai, st, x, cao_o / 2, z_that, v)
        d.text((40, y), chu, font=f(16, True), fill=MUC)
        to.alpha_composite(dai, (40, y + 22))
        y += cao_o + 26
    d.text((1880, y - 2), ghi, font=f(13), fill=MO, anchor="rd")
    to.convert("RGB").save(C / tep)
    print(tep)


# ---------------------------------------------------------------- dùng chung bốn loài
TIM_DIEN = V.XANH_TIM
H = None


def cu(ten):
    """Dáng đã duyệt ở bản 2: (hình, px game mỗi px hình, hiệu ứng)."""
    global H
    H = H or V.dang()
    im, canh = H[ten]
    return im, canh / max(im.size), {}


def keo(im, mau, h0, h1, s0=60):
    """Kéo trung vị màu thân của dáng sinh về đúng dáng đã duyệt."""
    def vung(x):
        a = V.hsv(x)
        m = (np.array(x.getchannel("A")) > 200) & (a[..., 0] >= h0) & (a[..., 0] <= h1) & (a[..., 1] > s0) & (a[..., 2] > 60) & (a[..., 2] < 252)
        return a, m
    a, m = vung(im)
    b, mb = vung(mau)
    d = np.median(b[mb], 0) - np.median(a[m], 0)
    moi = Image.fromarray(np.clip(a + d, 0, 255).astype(np.uint8), "HSV").convert("RGB")
    out = im.convert("RGB")
    out.paste(moi, (0, 0), Image.fromarray(ndimage.gaussian_filter(m.astype(float) * 255, 1).astype(np.uint8)))
    out = out.convert("RGBA")
    out.putalpha(im.getchannel("A"))
    return out


def luu(loai, ten, st):
    st[0].save(C / "v2" / f"{loai}-{ten}.png")
    return st


def phong_dien(than, manh):
    """Như dang_v2.phong_dien, thêm lõi trắng và mép tối cho cả vòng lẫn tia để không chìm trên ống tím."""
    k = 3
    w, h = than.width, than.height
    rx, ry = w * .92, w * .92 * .58
    W, H_ = int(rx * 2 + w * .1), int(max(ry * 2, h) + w * .08)
    nen, tren = (Image.new("RGBA", (W * k, H_ * k)) for _ in range(2))
    cx, cy = W * k / 2, H_ * k / 2
    t = w * k / 100
    rgb = ImageColor.getrgb(TIM_DIEN)
    d = ImageDraw.Draw(nen)
    bao = lambda them: (cx - rx * k - them, cy - ry * k - them, cx + rx * k + them, cy + ry * k + them)
    d.ellipse(bao(0), fill=(*rgb, 100 if manh else 45))
    for day, mau in ((6, (24, 24, 60, 255)), (4.2, (*rgb, 255)), (1.3, (255, 255, 255, 255))):
        d.ellipse(bao(day * t / 2), outline=mau, width=round(day * t))
    d = ImageDraw.Draw(tren)
    r = np.random.default_rng(7)
    for g in np.radians([-152, 180, 152, -28, 0, 28] if manh else [-158, 158, -22, 22]):
        huong = np.array([np.cos(g), np.sin(g)])
        dau = np.array([cx, cy]) + huong * (w * .5 * k, h * .4 * k)
        cuoi = np.array([cx, cy]) + huong * (rx * k, ry * k) * (.95 if manh else .74)
        v = cuoi - dau
        n = np.array([-v[1], v[0]]) / np.linalg.norm(v)
        diem = [tuple(dau + v * i / 4 + n * (0 if i in (0, 4) else (-1) ** i * r.uniform(3, 7) * t)) for i in range(5)]
        for day, m in ((8, (24, 24, 60, 255)), (5, (*rgb, 255)), (2.2, (255, 255, 255, 255))):
            d.line(diem, fill=m, width=round(day * t * (1 if manh else .75)), joint="curve")
    nen.alpha_composite(than.resize((w * k, h * k), Image.LANCZOS), ((W * k - w * k) // 2, (H_ * k - h * k) // 2))
    nen.alpha_composite(tren)
    return nen.resize((W, H_), Image.LANCZOS)


# ---------------------------------------------------------------- từng loài
def arc_eel():
    thuong = cu("arc-eel-thuong")
    o = o_sinh("tt-arc-eel-v1", {"canh-giac": (0, 0, .43, .62), "te-liet": (.43, 0, 1, .55), "bi-bat": (0, .55, 1, 1)})
    o = {n: keo(p, thuong[0], 150, 195) for n, p in o.items()}
    loai = "arc-eel"
    canh = luu(loai, "canh-giac", (o["canh-giac"], .17, {}))
    te = luu(loai, "te-liet", (o["te-liet"], .163, {"loai": "te-liet", "vong": .66}))
    bat = luu(loai, "bi-bat", (o["bi-bat"], .152, {"loai": "bi-bat", "vong": .78, "tay": (1.2, .5), "bam": (.3, .68)}))
    hoi = cu("arc-eel-hoi")
    k = hoi[1]
    im, den = chet(hoi[0], k, (.25, .5, .75), ((-66, -16, 14), (-22, -4, -16), (24, -22, 18), (68, -2, -22)), "smp114_mau_chet_eel")
    xac = (im, k, {"den": den})
    luu(loai, "chet", xac)
    than, kv = cu("arc-eel-bao-phong-dien")[:2]
    bao_pd, pd = ((phong_dien(than, m), kv, {"den": than}) for m in (False, True))
    luu(loai, "bao-phong-dien-vung-loi-trang", bao_pd)
    luu(loai, "phong-dien-loi-trang", pd)
    DO, TIM_CHU = "#B4281E", "#4B3BC4"
    to_loai("trang-thai-arc-eel.png", "ARC EEL: ĐỦ TRẠNG THÁI", "Thân 2 u, HP 80. Cảnh giác chỉ đổi tư thế, màu đòn chỉ bật khi sắp đánh.", [
        [("t", "Bình thường", "Tuần quanh xác", MUC, thuong, None), ("c", "Cảnh giác", "Dựng đầu, xòe mào", MUC, canh, None),
         ("b", "Bị bắt", "Giằng ngược luồng bám", MUC, bat, None),
         ("x", "Chết", "Thân vỡ, mẫu chết SMP-114", MUC, xac, None),
         ("s", "Tê liệt", "Co cứng, vòng mảnh cạn dần", MUC, te, None)],
        [("3", "Báo trước Phóng điện", "Vùng đặc có tia, 1,0 giây", TIM_CHU, bao_pd, None), ("4", "Phóng điện", "Tia chạm tới mép vùng", TIM_CHU, pd, None),
         ("1", "Báo trước Lao cắn", "0,7 giây", DO, cu("arc-eel-bao-lao-can"), None), ("2", "Lao cắn", "Thẳng 5 u", DO, cu("arc-eel-lao-can"), None),
         ("5", "Hồi", "Màu về thường", MUC, hoi, None)],
    ], "Vòng, luồng, viền nhặt, tia điện vẽ bằng code. Vùng phóng điện vẽ thu nhỏ, trong game bán kính 2,5 u.")


def driftmoth():
    thuong = cu("driftmoth-thuong")
    o = o_sinh("tt-driftmoth-v1", {"canh-giac": (0, 0, .5, .55), "bi-danh": (.5, 0, 1, .52), "te-liet": (0, .55, .45, 1), "bi-bat": (.45, .52, 1, 1)})
    o = {n: keo(p, thuong[0], 115, 140, 30) for n, p in o.items()}
    loai, k = "driftmoth", .066
    canh = luu(loai, "canh-giac", (o["canh-giac"], k, {}))
    danh = luu(loai, "bi-danh", (o["bi-danh"], k, {}))
    te = luu(loai, "te-liet", (o["te-liet"], k, {"loai": "te-liet", "vong": .3}))
    bat = luu(loai, "bi-bat", (o["bi-bat"], k, {"loai": "bi-bat", "vong": .34, "tay": (1.5, .8), "bam": (.3, .72)}))
    kt = thuong[1]
    im, den = chet(thuong[0], kt, (.34, .6), ((-22, -4, 16), (0, 2, -8), (24, -6, -18)), "smp111_mau_chet", 40, 30)
    xac = (im, kt, {"den": den})
    luu(loai, "chet", xac)
    to_loai("trang-thai-driftmoth.png", "DRIFTMOTH: ĐỦ TRẠNG THÁI", "Sải cánh 0,5 u, trôi thành đám, không có đòn nên không lúc nào bật màu đòn.", [
        [("t", "Bình thường", "Trôi lơ lửng", MUC, thuong, None), ("c", "Cảnh giác", "Giương cánh chữ V, râu dựng", MUC, canh, None),
         ("d", "Bị đánh", "Bay đi, lộn người", MUC, danh, None), ("s", "Tê liệt", "Cụp cánh, vòng mảnh cạn dần", MUC, te, None),
         ("b", "Bị bắt", "Cánh vuốt ngược luồng bám", MUC, bat, None), ("x", "Chết", "Vỡ cánh, mẫu chết SMP-111", MUC, xac, None)],
    ], "Vòng, luồng, viền nhặt vẽ bằng code.")


def skitter_ray():
    thuong = cu("skitter-ray-thuong")
    o = o_sinh("tt-skitter-ray-v1", {"canh-giac": (0, 0, .5, .5), "luot-chay": (.42, 0, 1, .5), "te-liet": (0, .5, .42, 1), "bi-bat": (.42, .5, 1, 1)})
    o = {n: keo(p, thuong[0], 135, 178) for n, p in o.items()}
    loai, k = "skitter-ray", thuong[1] * 1.85  # ảnh sinh vẽ nhỏ hơn ảnh duyệt: ba mắt rộng 100 px so với 190 px
    canh = luu(loai, "canh-giac", (o["canh-giac"], k, {}))
    luot = luu(loai, "luot-chay", (o["luot-chay"], k, {}))
    te = luu(loai, "te-liet", (o["te-liet"], k, {"loai": "te-liet", "vong": .6}))
    bat = luu(loai, "bi-bat", (o["bi-bat"], k, {"loai": "bi-bat", "vong": .6, "tay": (1.3, .7), "bam": (.4, .62)}))
    kt = thuong[1]
    im, den = chet(thuong[0], kt, (.36, .66), ((-20, 6, 12), (0, -4, -8), (22, -8, 16)), "smp112_mau_chet_ray", 44, 48)
    xac = (im, kt, {"den": den})
    luu(loai, "chet", xac)
    to_loai("trang-thai-skitter-ray.png", "SKITTER RAY: ĐỦ TRẠNG THÁI", "Sải cánh 0,9 u, HP 20, không bao giờ ra đòn nên không ô nào bật màu đòn.", [
        [("t", "Bình thường", "Cánh trải, đuôi thả", MUC, thuong, None), ("c", "Cảnh giác", "Giương cánh, cong đuôi", MUC, canh, None),
         ("l", "Lướt chạy", "Vuốt cánh thành mũi tên", MUC, luot, None), ("s", "Tê liệt", "Cánh gập, vòng mảnh cạn dần", MUC, te, None),
         ("b", "Bị bắt", "Giằng ngược luồng bám", MUC, bat, None), ("x", "Chết", "Vỡ cánh, mẫu chết SMP-112", MUC, xac, None)],
    ], "Vòng, luồng, viền nhặt vẽ bằng code.")


DO_DON = (247, 90, 70)


def bao_huong(im, k):
    """Báo Lao chích: viền sáng quanh thân và hai dấu đỏ chỉ hướng lao (đầu ở bên trái) để thấy được ở 50 px."""
    u = 1 / k  # px ảnh trên mỗi px game
    than = TT.vien(im, max(1, round(1.6 * u)), (255, 255, 255))
    them = round(24 * u)
    out = Image.new("RGBA", (than.width + them, than.height))
    out.alpha_composite(than, (them, 0))
    d = ImageDraw.Draw(out)
    cy = out.height * .62
    for x in (3 * u, 13 * u):
        for day, mau in ((6.4, (24, 24, 60)), (5, (255, 255, 255)), (3, DO_DON)):
            diem = [(x + 8 * u, cy - 9 * u), (x, cy), (x + 8 * u, cy + 9 * u)]
            d.line(diem, fill=(*mau, 255), width=round(day * u), joint="curve")
            for px_, py_ in (diem[0], diem[2]):
                r = day * u / 2
                d.ellipse((px_ - r, py_ - r, px_ + r, py_ + r), fill=(*mau, 255))
    return out


def sting_krill():
    thuong = cu("sting-krill-thuong")
    o = o_sinh("tt-sting-krill-v1", {"canh-giac": (0, 0, .57, .55), "te-liet": (.57, 0, 1, .55), "bi-bat": (0, .55, 1, 1)})
    o = {n: keo(p, thuong[0], 188, 236) for n, p in o.items()}
    loai, k = "sting-krill", thuong[1] * 1.85  # ảnh sinh vẽ nhỏ hơn ảnh duyệt: đèn mắt 85 px so với 160 px
    canh = luu(loai, "canh-giac", (o["canh-giac"], k, {}))
    te = luu(loai, "te-liet", (o["te-liet"], k, {"loai": "te-liet", "vong": .3}))
    bat = luu(loai, "bi-bat", (o["bi-bat"], k, {"loai": "bi-bat", "vong": .42, "tay": (1.4, .8), "bam": (.3, .68)}))
    hoi = cu("sting-krill-hoi")
    kh = hoi[1]
    im, den = chet(hoi[0], kh, (.36, .66), ((-21, -5, 16), (0, 3, -10), (22, -6, -20)), "smp113_mau_chet_krill", 34, 27)
    xac = (im, kh, {"den": den})
    luu(loai, "chet", xac)
    than, kb = cu("sting-krill-bao-lao-chich")[:2]
    bao = luu(loai, "bao-lao-chich-dau-huong", (bao_huong(than, kb), kb, {"den": than}))
    DO = "#B4281E"
    to_loai("trang-thai-sting-krill.png", "STING KRILL: ĐỦ TRẠNG THÁI", "Thân 0,4 u, HP 10, đi bầy 5 đến 8 con. Cảnh giác chỉ đổi tư thế, màu đòn chỉ bật khi sắp đánh.", [
        [("t", "Bình thường", "Bơi theo bầy", MUC, thuong, None), ("c", "Cảnh giác", "Ngóc đầu, dang càng, dựng râu", MUC, canh, None),
         ("s", "Tê liệt", "Cuộn cứng, vòng mảnh cạn dần", MUC, te, None), ("b", "Bị bắt", "Giằng ngược luồng bám", MUC, bat, None),
         ("x", "Chết", "Vỡ vỏ, mẫu chết SMP-113", MUC, xac, None)],
        [("1", "Báo trước Lao chích", "Viền sáng, dấu hướng lao, 0,7 giây", DO, bao, None), ("2", "Lao chích", "Thẳng 4 u", DO, cu("sting-krill-lao-chich"), None),
         ("3", "Hồi", "Màu về thường", MUC, hoi, None)],
    ], "Vòng, luồng, viền nhặt, viền báo đòn và dấu hướng lao vẽ bằng code.")


if __name__ == "__main__":
    for t in sys.argv[1:] or ["arc-eel", "sting-krill", "skitter-ray", "driftmoth"]:
        globals()[t.replace("-", "_")]()
