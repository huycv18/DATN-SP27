"""UI The Novent theo cách vẽ nhân vật Citizen Sleeper: bộ món PNG, 4 màn 1920x1080, tờ so sánh, kiểm máy.

Chạy từ gốc repo: python -X utf8 -I art/C/15-style-citizen-sleeper/ui/dung_ui_cs.py
Chữ đặt bằng code (Montserrat, Bahnschrift như ảnh mốc). Nét, mảng, bóng vẽ bằng muc.py, không dùng ảnh AI cho khung.
"""
import importlib.util
import math
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont, ImageOps

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))  # chạy với -I nên tự thêm thư mục script
sys.dont_write_bytecode = True  # không ghi __pycache__ vào thư mục phiên khác (poster/logo.py)
from muc import *  # noqa: E402,F403
from muc import Ve, duong, hop, tron, rgb, hat_giay  # noqa: E402

ART = HERE.parents[2]
C = ART / "C"
NV_CS = C / "05-nhan-vat/style-citizen-sleeper"
NEN_BAY = C / "15-style-citizen-sleeper/map/01-ember-mooring-v2-1.png"  # tạm, phiên map đang vẽ
NEN_TRAM = C / "06-moi-truong/style-cs-v1/ember-cs-v2-1920x1080.png"  # tạm
NEN_XUONG = C / "06-moi-truong/style1v1-10-full/03-xuong-v4-1920.png"  # tạm, nền cũ 12-10
INGRID = C / "05-nhan-vat/style-my/npc/ingrid-dang-co-le-v1-trong.png"  # tạm, nhân vật cũ
V24 = C / "05-nhan-vat/style-my/dan-4-pc-style1v1-v24-mau-hoa-1.png"   # tạm: mặt Mei, Jonas
LOGO_PY = C / "15-style-citizen-sleeper/poster/logo.py"  # logo mới artist đưa 2026-12-23, phiên poster tách nền
OUT = HERE
PNG = HERE / "png"
W, H = 1920, 1080
UF = Path.home() / "AppData/Local/Microsoft/Windows/Fonts"

TRANG = "#FFFFFF"
CHU_PHU = "#C9CCE8"
KIEM = []  # (màn, chữ, cỡ, tỉ lệ tương phản)


def font(co, w="Bold"):
    return ImageFont.truetype(str(UF / f"Montserrat-{w}.otf"), co)


def so_font(co):
    f = ImageFont.truetype("C:/Windows/Fonts/bahnschrift.ttf", co)
    f.set_variation_by_name("SemiBold")
    return f


def _lum(c):
    def k(v):
        v /= 255
        return v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
    return 0.2126 * k(c[0]) + 0.7152 * k(c[1]) + 0.0722 * k(c[2])


def ti_le(a, b):
    la, lb = sorted((_lum(a), _lum(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)


class Man:
    def __init__(self, ten, nen):
        self.ten, self.im = ten, nen.convert("RGBA")

    def dan(self, lop, x, y):
        """Dán món (có lề le) sao cho góc thân món nằm ở (x, y)."""
        im, le = lop if isinstance(lop, tuple) else (lop, 14)
        self._dan_am(im, x - le, y - le)

    def _dan_am(self, im, x, y):
        t = Image.new("RGBA", self.im.size)
        t.paste(im, (round(x), round(y)))
        self.im.alpha_composite(t)

    def chu(self, xy, s, co, mau, anchor="lm", w="Bold", vien=None, gian=0, so=False):
        f = so_font(co) if so else font(co, w)
        d = ImageDraw.Draw(self.im)
        if gian:
            tong = sum(d.textlength(ch, font=f) + gian for ch in s) - gian
            x = xy[0] - (tong / 2 if anchor[0] == "m" else tong if anchor[0] == "r" else 0)
            bb = (x, xy[1] - co * 0.6, x + tong, xy[1] + co * 0.6)
        else:
            bb = d.textbbox(xy, s, font=f, anchor=anchor)
        box = (max(0, int(bb[0])), max(0, int(bb[1])), min(W, int(bb[2]) + 1), min(H, int(bb[3]) + 1))
        nen = vien or tuple(int(v) for v in np.median(np.array(self.im.crop(box))[..., :3].reshape(-1, 3), axis=0))
        KIEM.append((self.ten, s, co, ti_le(rgb(mau), rgb(nen) if isinstance(nen, str) else nen)))
        sw = max(2, co // 11) if vien else 0
        if gian:
            for ch in s:
                d.text((x, xy[1]), ch, font=f, fill=mau, anchor="l" + anchor[1], stroke_width=sw, stroke_fill=vien)
                x += d.textlength(ch, font=f) + gian
        else:
            d.text(xy, s, font=f, fill=mau, anchor=anchor, stroke_width=sw, stroke_fill=vien)
        return bb[2]

    def luu(self, ten):
        self.im.convert("RGB").save(OUT / ten)


# ---------------------------------------------------------------- món

def tam(w, h, mau=OFF, bong=OFF_BONG, r=14, phong=1.6, vit=True, may_=True, gach=True, do_bong=True, seed=3, day=2.8):
    """Tấm khung: mảng phẳng, bóng một khối dưới phải, đường may, đinh ốc, chấm gạch ở góc sâu."""
    v = Ve(w, h + 8, seed=seed)
    p = hop(0, 0, w, h, r, phong)
    day_tam = 5 if h > 100 else 3
    canh = hop(0, day_tam, w, h, r, phong)  # cạnh bên lộ ra dưới, cho tấm có bề dày
    if do_bong:
        v.bong_do(canh, 5, 7)
    v.to(canh, bong)
    v.net(canh, day * 0.8, dut=0)
    v.to(p, mau)
    v.mo_dan(p, bong, (1.0, 1.4), 0.62, 120)
    v.bong_khoi(p, bong, 4, 6)
    if may_:
        v.may(hop(9, 9, w - 18, h - 18, max(4, r - 6)), a=95)
    if vit and w > 90 and h > 60:
        for x, y in ((17, 17), (w - 17, 17), (17, h - 17), (w - 17, h - 17)):
            v.oc(x, y)
    if gach and w > 120 and h > 50:
        v.cham_gach(w - 46 if vit else w - 30, h - 9)
        v.dau_x(w * 0.62, h - 16)
        for i in range(3):
            v.cham(w * 0.66 + i * 6, h - 15 - (i % 2) * 3)
    v.net(p, day, dut=1)
    return v.xong()


def nut(w, h, kieu, tt):
    """Nút: miếng vá dày có mép. Trạng thái đổi cả hình (nâng, lún, sọc, khóa), không chỉ màu."""
    v = Ve(w, h + 14, seed={"thuong": 4, "tro": 4, "bam": 4, "khoa": 9}[tt])
    mau, bong = (CAM, CAM_BONG) if kieu == "chinh" else (OFF, OFF_BONG)
    day = {"thuong": 7, "tro": 10, "bam": 2, "khoa": 0}[tt]
    y = {"thuong": 3, "tro": 0, "bam": 9, "khoa": 8}[tt]
    if tt == "khoa":
        mau, bong = XAM, XAM_BONG
    p = hop(0, y, w, h, min(16, h // 3), 1.4)
    duoi = hop(0, y + day, w, h, min(16, h // 3), 1.4)
    v.bong_do(duoi, 3, 4, 120)
    if day:
        v.to(duoi, bong)
        v.net(duoi, 2.4, dut=0)
    v.to(p, mau)
    if tt == "bam":
        v.bong_khoi(p, bong, -6, -8)  # mép trên đổ bóng vào trong: đã lún
        for i in range(3):
            v.cham_gach(9 + i * 9, y + 16, a=150, so=2, dai=8)
    else:
        v.bong_khoi(p, bong, 4, 6)
    if tt == "khoa":
        v.soc(v.mat_na(p), XAM_BONG, 170, 16, 5)
    if tt in ("tro", "bam"):
        v.may(hop(6, y + 6, w - 12, h - 12, max(4, min(16, h // 3) - 4)), TRANG if kieu == "chinh" else CAM, a=255, rong=1.8)
    elif tt == "thuong":
        v.dau_x(w - 14, y + h - 13)
        v.cham(w - 24, y + h - 12)
    v.net(p, 2.8, dut=1 if tt != "bam" else 0)
    if tt == "tro":  # ba vạch nảy ở góc, đọc được khi không thấy màu
        v.gach((w + 2, y + 6), (w + 11, y - 3), 2.4, CAM)
        v.gach((w + 6, y + 16), (w + 13, y + 13), 2.4, CAM)
        v.gach((w - 9, y - 4), (w - 7, y - 12), 2.4, CAM)
    if tt == "khoa":
        cx, cy = 26, y + h / 2
        v.net([(cx - 6, cy - 1), (cx - 6, cy - 7), (cx - 3, cy - 11), (cx + 3, cy - 11), (cx + 6, cy - 7), (cx + 6, cy - 1)], 3.0, kin=False, dut=0)
        v.to(hop(cx - 10, cy - 2, 20, 15, 4), MUC)
    return v.xong()


def ong_mem():
    """Ống gân mềm từ chân dung sang tấm Túi, như ống nối hộp ngực với ba lô."""
    v = Ve(110, 46, seed=27)
    p0, p1, p2, p3 = (22, 6), (18, 44), (56, 44), (100, 22)
    pts = [tuple((1 - t) ** 3 * p0[i] + 3 * (1 - t) ** 2 * t * p1[i] + 3 * (1 - t) * t * t * p2[i] + t ** 3 * p3[i]
                 for i in range(2)) for t in (k / 80 for k in range(81))]
    for r, mau in ((8.4, MUC), (6.0, "#A9A4B4")):
        for x, y in pts:
            v.to(tron(x, y, r, 14), mau)
    for k in range(5, 80, 5):
        (ax, ay), (bx, by) = pts[k - 1], pts[k + 1]
        d = math.hypot(bx - ax, by - ay)
        nx, ny = -(by - ay) / d * 6.4, (bx - ax) / d * 6.4
        x, y = pts[k]
        v.gach((x - nx, y - ny), (x + nx, y + ny), 1.6)
    return v.xong()


def chan_dung(mat, nguy=False):
    """Khung tam giác ngược của Việt: vỏ trắng như vành mũ, vạt cam như áo vai, kính navy."""
    w, h = 156, 140
    v = Ve(w, h, seed=12)
    ngoai = duong([(0, 2), (w, 0), (w / 2, h + 6)], [18, 18, 22], 3.0)
    cam = duong([(12, 10), (w - 12, 9), (w / 2, h - 11)], [12, 12, 14], 2.0)
    kinh = duong([(22, 17), (w - 22, 16), (w / 2, h - 28)], [10, 10, 12], 1.6)
    v.bong_do(ngoai, 5, 7)
    v.to(ngoai, DO if nguy else OFF)
    v.bong_khoi(ngoai, DO_BONG if nguy else OFF_BONG, 5, 7)
    v.to(cam, CAM)
    v.bong_khoi(cam, CAM_BONG, 6, 8)
    v.to(kinh, NAVY)
    m = v.mat_na(kinh)
    mx = mat.resize((104 * S, 104 * S), Image.LANCZOS)
    lop = Image.new("RGBA", v.size)
    lop.alpha_composite(mx, (int((w / 2 - 52 + v.le) * S), int((8 + v.le) * S)))
    v.im.paste(lop, (0, 0), ImageChops.multiply(m, lop.split()[3]))
    v.net(kinh, 2.0, dut=0)
    v.net(cam, 1.8, dut=1)
    v.may(duong([(7, 6), (w - 7, 5), (w / 2, h - 2)], [14, 14, 16], 2.4), a=110)
    v.net(ngoai, 3.0)
    v.oc(16, 9, 4)
    v.oc(w - 16, 8, 4)
    if nguy:  # vạch báo động quanh khung: nhận ra bằng hình
        for a, b in (((-4, 40), (-13, 36)), ((0, 58), (-10, 60)), ((-2, 22), (-12, 14)), ((w - 6, 58), (w + 6, 62))):
            v.gach(a, b, 3.0, DO)
    return v.xong()


def ong(v, x, y, w, h, frac, mau, bong, vach=None, moc=(0.25, 0.5)):
    """Ống đo như ống nối trên bộ đồ: rãnh tối, phần đầy 2 tông, đai kim loại hai đầu, khấc mốc."""
    ranh = hop(x, y, w, h, h / 2)
    v.to(ranh, NAVY_BONG)
    fw = max(h * 0.7, w * frac)
    day = hop(x, y, fw, h, h / 2)
    v.to(day, mau)
    v.bong_khoi(day, bong, 0, int(h * 0.38))
    v.gach((x + 10, y + 5.5), (x + fw - 12, y + 5), 2.2, TRANG, 190)
    if vach:  # phần dự trữ đủ về: sọc chéo
        v.soc(v.mat_na(hop(x, y, w * min(vach, frac), h, h / 2)), NAVY_BONG, 120, 9, 3)
    v.net(ranh, 2.4, dut=0, rung=0.35)
    for t in (moc if vach is None else (vach,) + tuple(moc)):  # khấc mốc ngoài mép ống, không cắt số
        v.gach((x + w * t, y - 6), (x + w * t, y + 1), 2.6 if t == vach else 1.8)
        v.gach((x + w * t, y + h - 1), (x + w * t, y + h + 6), 2.6 if t == vach else 1.8)
    for cx in (x + 3, x + w - 11):
        dai = hop(cx, y - 3, 9, h + 6, 3)
        v.to(dai, OFF)
        v.bong_khoi(dai, OFF_BONG, 3, 3)
        v.net(dai, 1.8, dut=0, rung=0.2)


def vet_nut(v, pts):
    v.net(pts, 2.0, kin=False, dut=0, rung=1.2)


def tam_do(w, h, frac, mau, bong, nguy, vach=None, moc=(0.25, 0.5), gx=96, gw=296, seed=5):
    """Một tấm đo (Oxy hoặc Túi). Nguy: tấm đỏ, mép sọc chéo, vết nứt."""
    v = Ve(w, h, seed=seed)
    p = duong([(4, 2), (w * 0.34, 0), (w * 0.37, 4), (w, 1), (w - 7, h * 0.52), (w - 1, h), (0, h - 1)], [12, 4, 4, 9, 5, 12, 14], 0.8)
    canh = [(x, y + 4) for x, y in p]
    v.bong_do(canh, 4, 6)
    v.to(canh, DO_BONG if nguy else OFF_BONG)
    v.net(canh, 2.2, dut=0)
    v.to(p, DO if nguy else OFF)
    v.bong_khoi(p, DO_BONG if nguy else OFF_BONG, 4, 6)
    if nguy:  # dải sọc nguy hiểm ở mép trên và đuôi phải
        dai = v.mat_na(hop(0, 0, w, 7, 2))
        dai = ImageChops.lighter(dai, v.mat_na([(w - 24, 0), (w, 0), (w - 8, h), (w - 24, h)]))
        dai = ImageChops.multiply(dai, v.mat_na(p))
        v.to_mau(dai, OFF)
        v.soc(dai, MUC, 255, 12, 6)
        vet_nut(v, [(w * 0.19, 0), (w * 0.17, h * 0.3), (w * 0.21, h * 0.42), (w * 0.2, h * 0.62)])
        vet_nut(v, [(w * 0.60, h), (w * 0.63, h - 7), (w * 0.61, h - 10)])
    else:
        v.cham_gach(w - 34, h - 6, so=3, dai=7)
        v.dau_x(w - 46, h - 10, 2.6)
    ong(v, gx, h / 2 - 13, gw, 26, frac, mau, bong, vach, moc)
    v.net(p, 2.8, dut=1)
    v.oc(13, h - 12, 3.6, OFF_BONG)
    return v.xong()


def dau_canh_bao():
    v = Ve(44, 40, seed=2)
    p = duong([(22, 0), (45, 39), (-1, 39)], 8, 1.0)
    v.bong_do(p, 3, 4)
    v.to(p, VANG)
    v.bong_khoi(p, VANG_BONG, 4, 5)
    v.net(p, 3.0, dut=0)
    v.to(duong([(19, 13), (26, 13), (24, 27), (21, 27)], 2), MUC)
    v.to(tron(22.5, 32.5, 3.2, 20), MUC)
    return v.xong()


def nhan(w, h, mau_nhan, seed=8):
    """Nhãn tên: miếng nhãn may trên áo, dải màu người nói ở trên."""
    v = Ve(w, h, seed=seed)
    p = duong([(0, 3), (w - 14, 0), (w, 14), (w, h - 2), (2, h)], [12, 6, 6, 12, 12], 1.0)
    v.bong_do(p, 5, 7)
    v.to(p, OFF)
    v.bong_khoi(p, OFF_BONG, 4, 7)
    dai = ImageChops.multiply(v.mat_na(hop(0, 0, w + 4, max(9, h * 0.16), 0)), v.mat_na(p))
    v.to_mau(dai, mau_nhan)
    v.net([(2, max(9, h * 0.16)), (w - 1, max(9, h * 0.16) - 1)], 1.8, kin=False, dut=0)
    v.may([(8, max(9, h * 0.16) + 6), (w - 10, max(9, h * 0.16) + 5)], a=100, kin=False)
    v.net(p, 2.8, dut=1)
    return v.xong()


def phim(w=44, h=34, mau=OFF, seed=6):
    v = Ve(w, h + 4, le=8, seed=seed)
    d, p = hop(0, 4, w, h, 9, 0.8), hop(0, 0, w, h, 9, 0.8)
    v.to(d, OFF_BONG if mau == OFF else CAM_BONG)
    v.net(d, 2.0, dut=0, rung=0.3)
    v.to(p, mau)
    v.net(p, 2.0, dut=0, rung=0.3)
    return v.xong(), 8


def mui_ten(man, cx, cy, huong, mau=MUC, dai=7):
    v = Ve(24, 24, le=4)
    dx, dy = {"len": (0, -1), "xuong": (0, 1), "trai": (-1, 0), "phai": (1, 0)}[huong]
    a, b = (12 - dx * dai, 12 - dy * dai), (12 + dx * dai, 12 + dy * dai)
    v.gach(a, b, 2.6, mau)
    for s in (-1, 1):
        v.gach(b, (b[0] - dx * 6 + s * dy * 5, b[1] - dy * 6 + s * dx * 5), 2.6, mau)
    man.dan((v.xong(0), 4), cx - 12, cy - 12)


def goi_y(man, x, y, ds, mau_chu=CHU_PHU, nen=True):
    """Hàng gợi ý phím: [(phím hoặc list, nhãn)]. Trả về mép phải."""
    rong = 0
    f = font(20, "Bold")
    for ks, t in ds:
        rong += sum(max(40, int(f.getlength(k)) + 22) + 8 for k in ks) + 4 + font(20, "SemiBold").getlength(t) + 30
    if nen:
        man.dan(tam(int(rong) + 10, 56, NAVY, NAVY_BONG, 14, vit=False, may_=False, gach=False), x - 16, y - 28)
    for ks, t in ds:
        for k in ks:
            w = max(40, int(f.getlength(k)) + 22) if k not in ("len", "xuong") else 40
            man.dan(phim(w), x, y - 18)
            if k in ("len", "xuong"):
                mui_ten(man, x + w / 2, y - 1, k)
            else:
                man.chu((x + w / 2, y - 1), k, 20, MUC, "mm")
            x += w + 8
        x = man.chu((x + 4, y), t, 20, mau_chu, "lm", "SemiBold") + 30
    return x


# ---------------------------------------------------------------- ảnh tạm: nhân vật

def cat_nhan_vat(path, nguong=12):
    """Tách nền phẳng bằng loang từ 4 góc. Trả về RGBA cắt sát."""
    im = Image.open(path).convert("RGB")
    lop = im.copy()
    w, h = im.size
    for xy in ((0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1), (w // 2, 0)):
        ImageDraw.floodfill(lop, xy, (255, 0, 255), thresh=nguong)
    nen = np.array(im.getpixel((3, 3)), int)
    giong = np.all(np.abs(np.array(im, int) - nen) <= 4, axis=2)
    for y in range(4, h, 6):  # mảng nền bị vây kín (kẽ tay, kẽ ăng-ten)
        for x in range(4, w, 6):
            if giong[y, x] and lop.getpixel((x, y)) != (255, 0, 255):
                thu = lop.copy()
                ImageDraw.floodfill(thu, (x, y), (255, 0, 255), thresh=7)
                moi = np.any(np.array(thu) != np.array(lop), axis=2).sum()
                if 120 < moi < 0.03 * w * h:  # kẽ hở thì nhỏ, mảng lớn là đồ trắng, giữ lại
                    lop = thu
    a = Image.fromarray(np.any(np.array(lop) != (255, 0, 255), axis=2).astype(np.uint8) * 255).copy()  # copy: floodfill không ghi được lên ảnh từ numpy
    hat = next((w // 2, y) for y in range(h // 3, h) if a.getpixel((w // 2, y)) == 255)
    ImageDraw.floodfill(a, hat, 128)  # chỉ giữ mảng liền với người, bỏ đốm nền còn sót
    a = a.point(lambda v: 255 if v == 128 else 0)
    al = a.filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(0.8))
    out = im.convert("RGBA")
    out.putalpha(al)
    return out.crop(out.getbbox())


def co_cao(im, cao):
    return im.resize((round(im.width * cao / im.height), cao), Image.LANCZOS)


def mat_viet():
    return Image.open(NV_CS / "viet-ngoai-d1-1.png").convert("RGBA").crop((455, 108, 603, 256))


def mat_niamh():
    return Image.open(NV_CS / "niamh-ngoai-v3-mau.png").convert("RGBA")


def mat_cu(ten):
    """Mặt Jonas, Mei cắt từ ảnh v24 (tạm, chờ bản theo style mới)."""
    box, fx, fy = {"jonas": ((20, 140, 560, 822), 0.63, 0.085), "mei": ((1385, 255, 1730, 822), 0.60, 0.07)}[ten]
    im = Image.open(V24).convert("RGB").crop(box)
    lop = im.copy()
    for xy in ((0, 0), (im.width - 1, 0), (0, im.height - 1), (im.width - 1, im.height - 1)):
        ImageDraw.floodfill(lop, xy, (255, 0, 255), thresh=18)
    al = Image.fromarray(np.any(np.array(lop) != (255, 0, 255), axis=2).astype(np.uint8) * 255)
    sp = im.convert("RGBA")
    sp.putalpha(al)
    sp = sp.crop(sp.getbbox())
    side = 0.24 * sp.height
    mx, my = fx * sp.width, fy * sp.height
    return sp.crop((int(mx - side / 2), int(my - side / 2), int(mx + side / 2), int(my + side / 2)))


# ---------------------------------------------------------------- HUD

MUC_HUD = {"day": (330, 24), "thap": (160, 56), "nguy": (30, 80)}
BINH, TUI_MAX, VACH = 330, 80, 53 / 330


def mau_oxy(muc):
    return {"day": (CYAN, CYAN_BONG), "thap": (VANG, VANG_BONG), "nguy": (DO, DO_BONG)}[muc]


def mau_tui(tui):
    return (OFF, OFF_BONG) if tui >= TUI_MAX else (VANG, VANG_BONG) if tui / TUI_MAX > 0.6 else (TUI, TUI_BONG)


def hud(man, x, y, muc):
    """Cụm trái trên: chân dung tam giác, tấm Oxy, tấm Túi (nhỏ hơn). Gốc (x, y) là góc chân dung."""
    n, tui = MUC_HUD[muc]
    nguy = muc == "nguy"
    ox, oy, ow, oh = x + 132, y + 8, 420, 60
    tx, ty, tw, th = x + 150, y + 78, 402, 44
    man.dan(ong_mem(), x + 56, y + 96)
    man.dan(tam_do(ow, oh, n / BINH, *mau_oxy(muc), nguy, VACH, (0.25, 0.5), seed=5), ox, oy)
    man.dan(tam_do(tw, th, tui / TUI_MAX, *mau_tui(tui), tui >= TUI_MAX, None, (0.6,), gx=ox + 96 - tx, seed=15), tx, ty)
    man.dan(chan_dung(mat_viet(), nguy), x, y)
    chu_tam = TRANG if nguy else MUC
    man.chu((ox + 26, oy + oh / 2), "OXY", 23, chu_tam, "lm", "ExtraBold")
    man.chu((tx + 26, ty + th / 2), "TÚI", 18, TRANG if tui >= TUI_MAX else MUC, "lm", "ExtraBold")
    man.chu((ox + 96 + 148, oy + oh / 2), f"{n}/{BINH}", 22, TRANG, "mm", vien=NAVY_BONG, so=True)
    man.chu((ox + 96 + 148, ty + th / 2), f"{tui}/{TUI_MAX}", 20, MUC if tui >= TUI_MAX else TRANG, "mm",
            vien=OFF if tui >= TUI_MAX else NAVY_BONG, so=True)
    if nguy:
        man.dan(dau_canh_bao(), ox + ow - 12, oy + oh / 2 - 22)


def vien_nguy(man):
    """Viền màn hình ở mức nguy hiểm: dải đỏ mép răng cưa vẽ tay, sọc ở bốn góc."""
    v = Ve(W, H, le=0, seed=31)
    r = v.rnd
    trong = []
    for x in range(30, W - 29, 62):
        trong.append((x, 26 + r.uniform(-7, 7)))
    for y in range(90, H - 89, 62):
        trong.append((W - 26 + r.uniform(-7, 7), y))
    for x in range(W - 30, 29, -62):
        trong.append((x, H - 26 + r.uniform(-7, 7)))
    for y in range(H - 90, 89, -62):
        trong.append((26 + r.uniform(-7, 7), y))
    m = Image.new("L", v.size, 255)
    ImageDraw.Draw(m).polygon(v._p(trong), fill=0)
    v.to_mau(m, DO, 205)
    g = Image.new("L", v.size, 0)
    for p in ([(0, 0), (150, 0), (0, 150)], [(W, 0), (W - 150, 0), (W, 150)],
              [(0, H), (150, H), (0, H - 150)], [(W, H), (W - 150, H), (W, H - 150)]):
        g = ImageChops.lighter(g, v.mat_na(p))
    v.soc(ImageChops.multiply(g, m), MUC, 235, 30, 13)
    v.net(trong, 3.2, dut=0, rung=0.8)
    man.im.alpha_composite(v.xong(0.6))


def man_hud(muc="day", ten="man-hud-1080.png"):
    m = Man("HUD " + muc, ImageOps.fit(Image.open(NEN_BAY).convert("RGB"), (W, H), Image.LANCZOS))
    # nhân vật giữa màn, vòng slot dưới chân (nhân vật tạm)
    v = Ve(250, 66, seed=21)
    e = [(125 + 96 * math.cos(t / 60 * 2 * math.pi), 33 + 21 * math.sin(t / 60 * 2 * math.pi)) for t in range(60)]
    v.to(e, NAVY_BONG, 170)
    v.net(e, 4.5, CAM, dut=2, rung=1.1)
    m.dan(v.xong(), 835, 630)
    nv = co_cao(cat_nhan_vat(NV_CS / "viet-ngoai-d1-1.png"), 270)
    m.dan((nv, 0), 960 - nv.width / 2, 395)
    m.dan(nhan(104, 38, CAM), 908, 700)
    m.chu((960, 723), "VIỆT", 18, MUC, "mm", "ExtraBold")
    if muc == "nguy":
        vien_nguy(m)
    hud(m, 96, 52, muc)
    m.luu(ten)
    return m


# ---------------------------------------------------------------- hộp thoại

CAU = "Tôi vá cả đáy biển, không rỉ một giọt. Cái trạm này thì|nhằm nhò gì."


def man_thoai():
    m = Man("Hộp thoại", Image.open(NEN_XUONG).convert("RGB"))
    ig = co_cao(Image.open(INGRID).convert("RGBA"), 1120)
    m._dan_am(ig, 440 - ig.width / 2, 330)
    bx, by, bw, bh = 700, 744, 990, 260
    m.dan(tam(bw, bh, r=22, phong=2.6, seed=41, day=3.4), bx, by)
    # nhãn tên đè góc trên trái hộp
    m.dan(nhan(236, 108, "#6A8DB8", seed=42), bx + 26, by - 80)
    m.chu((bx + 54, by - 36), "INGRID", 36, MUC, "lm", "ExtraBold", gian=3)
    m.chu((bx + 54, by + 4), "Kỹ sư, xưởng", 22, "#3A4A78", "lm", "SemiBold")
    for i, s in enumerate(CAU.split("|")):
        m.chu((bx + 56, by + 80 + i * 48), s, 32, MUC, "lm", "SemiBold")
    y = by + bh - 46
    m.dan(tam(74, 36, NAVY, NAVY_BONG, 14, vit=False, may_=False, gach=False, do_bong=False, day=2.2), bx + 48, y - 18)
    m.chu((bx + 85, y), "1/3", 20, TRANG, "mm", so=True)
    d = font(20, "SemiBold")
    x = bx + bw - 44 - (54 + 12 + d.getlength("Bỏ qua cảnh") + 34 + 40 + 12 + d.getlength("Tiếp"))
    for k, kw, t, mau in (("Esc", 54, "Bỏ qua cảnh", OFF), ("E", 40, "Tiếp", CAM)):
        m.dan(phim(kw, 34, mau), x, y - 18)
        m.chu((x + kw / 2, y - 1), k, 20, MUC, "mm")
        x = m.chu((x + kw + 12, y), t, 20, MUC, "lm", "SemiBold") + 34
    m.luu("man-hop-thoai-1080.png")
    return m


# ---------------------------------------------------------------- menu

def icon_tram(man, cx, cy, mau):
    v = Ve(34, 34, le=4, seed=17)
    v.net([(17 + 15 * math.cos(t / 24 * 2 * math.pi), 17 + 6 * math.sin(t / 24 * 2 * math.pi)) for t in range(24)], 3.0, mau, dut=0, rung=0.3)
    v.to(hop(12, 4, 10, 26, 4), mau)
    man.dan((v.xong(0), 4), cx - 17, cy - 17)


def logo_moi(rong):
    spec = importlib.util.spec_from_file_location("logo_poster", LOGO_PY)
    mo = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mo)
    a, b = mo.tach()
    a.alpha_composite(b)
    a = a.crop(a.getbbox())
    return a.resize((rong, round(rong * a.height / a.width)), Image.LANCZOS)


def man_menu():
    nen = Image.open(NEN_TRAM).convert("RGB")
    nen = Image.blend(nen, Image.new("RGB", nen.size, rgb(NAVY_BONG)[:3]), 0.28)
    m = Man("Menu", nen)
    viet = co_cao(cat_nhan_vat(NV_CS / "viet-ngoai-d1-1.png"), 1180)
    niamh = co_cao(cat_nhan_vat(NV_CS / "niamh-ngoai-v3-mau.png"), 960)
    m._dan_am(viet, 300 - viet.width / 2, 130)
    m._dan_am(niamh, 700 - niamh.width / 2, 262)
    # máy tính bảng: vỏ trắng như hộp ngực, tay nắm cam như vạt vai, màn navy
    tx, ty, tw, th = 930, 150, 920, 800
    for gx in (tx - 26, tx + tw - 30):
        m.dan(tam(56, 300, CAM, CAM_BONG, 24, vit=False, may_=True, gach=False, seed=51), gx, ty + 250)
    m.dan(tam(tw, th, r=52, phong=3.0, seed=52, day=3.6), tx, ty)
    v = Ve(64, 64, seed=53)
    v.to(tron(32, 32, 30), OFF)
    v.bong_khoi(tron(32, 32, 30), OFF_BONG, 5, 6)
    v.net(tron(32, 32, 30), 3.0, dut=0)
    v.to(tron(32, 32, 16), VANG)
    v.bong_khoi(tron(32, 32, 16), VANG_BONG, 4, 4)
    v.net(tron(32, 32, 16), 2.2, dut=0)
    v.cham(26, 26, 3, TRANG, 255)
    m.dan(v.xong(), tx + tw / 2 - 32, ty - 30)
    sx, sy, sw, sh = tx + 40, ty + 44, tw - 80, th - 88
    m.dan(tam(sw, sh, NAVY, NAVY_BONG, 30, phong=1.6, vit=False, may_=False, gach=False, do_bong=False, seed=54), sx, sy)
    v = Ve(sw, sh, seed=55)
    v.cham_gach(sw - 60, sh - 16, CHU_PHU, 120, 5, 12)
    v.dau_x(30, sh - 30, 4, CHU_PHU, 110)
    v.dau_x(sw - 36, 32, 4, CHU_PHU, 110)
    for i in range(3):
        v.to(tron(sw - 96 + i * 16, 26, 4, 14), CHU_PHU, 150)
    m.dan(v.xong(0), sx, sy)
    lg = logo_moi(640)
    m.dan((lg, 0), tx + tw / 2 - lg.width / 2, sy + 84)
    # Chơi tiếp ở trạng thái trỏ vào
    bx, by = sx + 44, sy + 238
    m.dan(nut(450, 124, "chinh", "tro"), bx, by)
    v = Ve(62, 62, seed=56)
    v.to(tron(31, 31, 29), MUC)
    v.to(duong([(23, 17), (46, 31), (23, 45)], 4), OFF)
    m.dan(v.xong(), bx + 26, by + 28)
    m.chu((bx + 108, by + 44), "Chơi tiếp", 40, MUC, "lm", "ExtraBold")
    m.chu((bx + 108, by + 88), "Trạm của An - Lần lưu: Ngày 6", 19, MUC, "lm", "Bold")
    for i, (t, ic) in enumerate((("Thế giới mới", "cong"), ("Tham gia", "nguoi"))):
        y = by + 156 + i * 96
        m.dan(nut(450, 68, "phu", "thuong"), bx, y)
        v = Ve(44, 40, le=4, seed=57)
        if ic == "cong":
            v.gach((22, 8), (22, 32), 5.0)
            v.gach((10, 20), (34, 20), 5.0)
        else:
            for cx, r in ((15, 7), (31, 6)):
                v.to(tron(cx, 13 + (7 - r) * 2, r, 20), MUC)
            v.to(duong([(3, 34), (6, 24), (24, 24), (27, 34)], 5), MUC)
            v.to(duong([(26, 34), (27, 25), (39, 25), (42, 34)], 5), MUC)
        m.dan((v.xong(0), 4), bx + 34, y + 17)
        m.chu((bx + 108, y + 37), t, 27, MUC, "lm", "Bold")
    y = by + 368
    v = Ve(30, 30, le=4, seed=58)
    for k in range(8):
        a = k * math.pi / 4
        v.gach((15 + 8 * math.cos(a), 15 + 8 * math.sin(a)), (15 + 14 * math.cos(a), 15 + 14 * math.sin(a)), 4.2, OFF)
    v.net(tron(15, 15, 8), 4.0, OFF, dut=0, rung=0.2)
    m.dan((v.xong(0), 4), bx + 20, y)
    m.chu((bx + 62, y + 15), "Cài đặt", 23, OFF, "lm", "SemiBold")
    v = Ve(30, 30, le=4, seed=59)
    v.net([(15 + 11 * math.cos(math.radians(a)), 16 + 11 * math.sin(math.radians(a))) for a in range(-55, 236, 10)], 3.6, OFF, kin=False, dut=0, rung=0.2)
    v.gach((15, 2), (15, 15), 3.6, OFF)
    m.dan((v.xong(0), 4), bx + 210, y)
    m.chu((bx + 252, y + 15), "Thoát", 23, OFF, "lm", "SemiBold")
    # thế giới đã lưu
    lx, ly, lw = sx + 530, sy + 238, 300
    m.dan(tam(lw, 344, NAVY_BONG, "#12163A", 20, vit=False, may_=True, gach=False, do_bong=False, seed=60, day=2.4), lx, ly)
    m.chu((lx + 24, ly + 32), "Thế giới đã lưu", 20, CHU_PHU, "lm", "SemiBold")
    for i, (ten, ngay) in enumerate((("Trạm của An", "Lần lưu: Ngày 6"), ("Trạm của Bo", "Lần lưu: Ngày 2"), ("Thử co-op", "Lần lưu: Ngày 1"))):
        y = ly + 60 + i * 92
        chon = i == 0
        if chon:
            m.dan(tam(lw - 24, 80, OFF, OFF_BONG, 14, vit=False, may_=False, gach=False, do_bong=False, seed=61), lx + 12, y)
            v = Ve(14, 56, le=4)
            v.to(hop(1, 2, 10, 52, 5), CAM)
            v.net(hop(1, 2, 10, 52, 5), 2.0, dut=0)
            m.dan((v.xong(0), 4), lx + 22, y + 12)
        icon_tram(m, lx + 60, y + 40, MUC if chon else CHU_PHU)
        m.chu((lx + 90, y + 27), ten, 21, MUC if chon else TRANG, "lm", "Bold")
        m.chu((lx + 90, y + 55), ngay, 18, MUC if chon else CHU_PHU, "lm", "SemiBold")
    m.chu((sx + sw - 30, sy + sh - 36), "Bản thử 0.1", 18, CHU_PHU, "rm", "SemiBold")
    goi_y(m, 62, 1032, [(["len", "xuong"], "Chọn"), (["Enter"], "Xác nhận"), (["R"], "Xóa thế giới"), (["Esc"], "Thoát")])
    m.luu("man-menu-1080.png")
    return m


# ---------------------------------------------------------------- hồ sơ Niamh

TRUONG = "#B8247F"  # hồng Niamh đậm một nấc để chữ trắng đạt 4,5


def o_mat(hinh, mat, chon=False, mo=False, co_=92):
    """Ô mặt theo hình slot: vỏ trắng, lòng navy, viền mực."""
    w = h = co_
    v = Ve(w, h, seed=70)
    pts = {"vuong": hop(2, 2, w - 4, h - 4, 14, 1.4), "thoi": duong([(w / 2, -8), (w + 8, h / 2), (w / 2, h + 8), (-8, h / 2)], 12, 1.6),
           "tron": tron(w / 2, h / 2, w / 2 - 1), "tam": duong([(w / 2, -10), (w + 10, h + 2), (-10, h + 2)], 14, 1.6)}[hinh]
    trong = [((x - w / 2) * 0.82 + w / 2, (y - h / 2) * 0.82 + h / 2 + (4 if hinh == "tam" else 0)) for x, y in pts]
    v.bong_do(pts, 4, 6)
    mau, bong = (HONG, HONG_BONG) if chon else (OFF, OFF_BONG) if not mo else (XAM, XAM_BONG)
    v.to(pts, mau)
    v.bong_khoi(pts, bong, 4, 5)
    v.to(trong, NAVY)
    s = int(co_ * 0.86)
    mx = mat.convert("RGBA").resize((s * S, s * S), Image.LANCZOS)
    if mo:
        a = mx.split()[3]
        mx = Image.blend(mx, Image.new("RGBA", mx.size, rgb(NAVY)), 0.45)
        mx.putalpha(a)
    lop = Image.new("RGBA", v.size)
    lop.alpha_composite(mx, (int((w / 2 - s / 2 + v.le) * S), int((h / 2 - s / 2 + 3 + v.le) * S)))
    v.im.paste(lop, (0, 0), ImageChops.multiply(v.mat_na(trong), lop.split()[3]))
    v.net(trong, 2.0, dut=0)
    v.net(pts, 2.8, dut=1)
    return v.xong()


def man_ho_so():
    m = Man("Hồ sơ", Image.new("RGB", (W, H), rgb("#171B3C")[:3]))
    v = Ve(W, H, le=0, seed=80)
    # nền phải: mặt đồng hồ áp, vạch chia vẽ tay
    cx, cy = 2250, 560
    for rr, rong in ((650, 2.6), (592, 1.4)):
        v.net([(cx + rr * math.cos(math.radians(a)), cy + rr * math.sin(math.radians(a))) for a in range(118, 243, 3)], rong, "#5A64A8", kin=False, dut=0)
    for a in range(124, 238, 3):
        r0, r1 = 664, 692 if a % 15 == 4 else 678
        v.gach((cx + r0 * math.cos(math.radians(a)), cy + r0 * math.sin(math.radians(a))),
               (cx + r1 * math.cos(math.radians(a)), cy + r1 * math.sin(math.radians(a))), 1.8, "#5A64A8")
    for x, y in ((1480, 130), (1840, 230), (1500, 960), (1400, 330), (1780, 720)):
        v.dau_x(x, y, 5, "#5A64A8", 170)
    # mảng hồng trái
    truong = duong([(-40, -40), (786, -40), (1412, 620), (948, 1120), (-40, 1120)], [0, 0, 26, 0, 0], 0)
    v.to([(x + 16, y) for x, y in truong], NAVY_BONG)
    v.to(truong, TRUONG)
    lech = [(x - 34, y) for x, y in truong]
    bong = ImageChops.subtract(v.mat_na(truong), v.mat_na(lech))
    v.to_mau(bong, "#86207A")
    v.may([(742, -10), (1356, 620), (900, 1090)], OFF, 190, 12, 8, 2.2, kin=False)
    v.net([(786, -20), (1394, 601), (1412, 620), (1396, 640), (966, 1100)], 4.2, kin=False, dut=0, rung=0.8)
    for x, y in ((700, 210), (826, 560), (884, 930), (640, 140)):
        v.dau_x(x, y, 5, OFF, 150)
    v.cham_gach(34, 1058, MUC, 170, 6, 22)
    v.cham_gach(1000, 1020, MUC, 150, 5, 18)
    m.im.alpha_composite(v.xong(0.9))
    # thẻ tab
    m.dan(phim(38, 32), 106, 88)
    m.chu((125, 105), "Q", 20, MUC, "mm")
    x = m.chu((165, 105), "HỒ SƠ", 24, TRANG, "lm", "Bold", gian=3)
    v = Ve(100, 12, le=4, seed=81)
    v.gach((2, 4), (96, 3), 5.0, OFF)
    m.dan((v.xong(0), 4), 163, 122)
    x = m.chu((293, 105), "TRANG BỊ", 24, TRANG, "lm", "SemiBold", gian=3)
    m.dan(phim(38, 32), x + 20, 88)
    m.chu((x + 39, 105), "E", 20, MUC, "mm")
    # tên
    for s, y in (("NIAMH", 336), ("DOYLE", 440)):
        m.chu((106, y), s, 108, TRANG, "lm", "BlackItalic")
    m.chu((108, 514), "BỘ NÃO", 24, TRANG, "lm", "Bold", gian=4)
    # hàng số
    for x, nhan_, gt in ((108, "SLOT", "4"), (289, "GIỚI TÍNH", "Nữ"), (450, "TUỔI", "~36"), (611, "QUỐC GIA", "Ireland")):
        m.chu((x, 602), nhan_, 18, TRANG, "lm", "Bold", gian=2)
        m.chu((x, 642), gt, 34 if nhan_ == "QUỐC GIA" else 38, TRANG, "lm", "Bold")
    v = Ve(660, 90, le=6, seed=82)
    for x in (162, 323, 484):
        v.gach((x, 4), (x - 2, 74), 2.6, OFF)
    v.gach((0, 86), (645, 85), 2.6, OFF)
    m.dan((v.xong(0), 6), 108, 590)
    # nhãn tính cách: miếng vá navy
    x = 108
    for t in ("Cẩn thận", "Hay lo", "Lên kế hoạch trước"):
        w = int(font(21, "SemiBold").getlength(t)) + 30
        m.dan(tam(w, 42, NAVY, NAVY_BONG, 11, vit=False, may_=False, gach=False, seed=83, day=2.4), x, 724)
        m.chu((x + w / 2, 745), t, 21, TRANG, "mm", "SemiBold")
        x += w + 12
    m.chu((108, 806), "NGHỀ CŨ TRÊN CRADLE", 18, TRANG, "lm", "Bold", gian=2)
    m.chu((108, 838), "Nhân viên bốc xếp ở bến hàng Cradle", 23, TRANG, "lm", "SemiBold")
    m.chu((108, 878), "THÓI QUEN", 18, TRANG, "lm", "Bold", gian=2)
    m.chu((128, 908), "Liếc đồng hồ Oxy, gãi gáy khi thấy mình bị nhìn, rồi xoay vai", 20, TRANG, "lm", "MediumItalic")
    # nhân vật (tạm)
    nv = co_cao(cat_nhan_vat(NV_CS / "niamh-ngoai-v3-mau.png"), 940)
    v = Ve(420, 60, seed=84)
    v.to([(210 + 200 * math.cos(t / 40 * 2 * math.pi), 30 + 24 * math.sin(t / 40 * 2 * math.pi)) for t in range(40)], NAVY_BONG, 150)
    m.dan(v.xong(), 1180 - 210, 1010)
    m._dan_am(nv, 1180 - nv.width / 2, 1040 - nv.height)
    # vòng chọn người
    m_full = mat_niamh()
    mat_n = m_full.crop((466, 88, 626, 248))
    nguoi = [("vuong", mat_cu("mei"), "Mei Tanaka", "Bay", 1660, 308, "#D2F20A", 1450),
             ("tron", mat_viet(), "Nguyễn Việt", "Ở trạm, máy này", 1660, 812, "#FF9A52", 1433),
             ("tam", mat_cu("jonas"), "Jonas Weber", "Rời phiên", 1808, 1006, CHU_PHU, 1588)]
    for hinh, mat, ten, tt, px, py, mau, lx in nguoi:
        m.dan(o_mat(hinh, mat, mo=tt == "Rời phiên"), px - 46, py - 46)
        m.chu((lx, py - 12), ten, 24, mau, "lm", "Bold")
        m.chu((lx, py + 16), tt, 18, CHU_PHU, "lm", "SemiBold")
    m.dan(o_mat("thoi", mat_n, chon=True, co_=108), 1604 - 54, 560 - 54)
    v = Ve(26, 30, le=6, seed=85)
    p = duong([(0, 15), (24, 0), (24, 30)], 5)
    v.to(p, HONG)
    v.net(p, 2.4, dut=0)
    m.dan((v.xong(), 6), 1500, 545)
    goi_y(m, 108, 1018, [(["Q", "E"], "Đổi thẻ"), (["len", "xuong"], "Đổi người"), (["1-4"], "Chọn nhanh"), (["Esc"], "Quay lại")], TRANG, nen=False)
    m.luu("man-ho-so-1080.png")
    return m


# ---------------------------------------------------------------- xuất món

def xuat_mon():
    PNG.mkdir(exist_ok=True)
    tam(980, 260, r=22, phong=2.6, seed=41, day=3.4).save(PNG / "khung-panel.png")
    tam(300, 344, NAVY_BONG, "#12163A", 20, vit=False, may_=True, gach=False, do_bong=False, seed=60, day=2.4).save(PNG / "khung-panel-toi.png")
    for kieu in ("chinh", "phu"):
        for tt in ("thuong", "tro", "bam", "khoa"):
            nut(340, 80, kieu, tt).save(PNG / f"nut-{kieu}-{tt}.png")
    for muc, (n, tui) in MUC_HUD.items():
        v = Ve(320, 40, seed=5)
        ong(v, 12, 7, 296, 26, n / BINH, *mau_oxy(muc), VACH, (0.25, 0.5))
        v.xong().save(PNG / f"thanh-oxy-{muc}.png")
        v = Ve(320, 40, seed=15)
        ong(v, 12, 7, 296, 26, tui / TUI_MAX, *mau_tui(tui), None, (0.6,))
        v.xong().save(PNG / f"thanh-tui-{ {'day': 'thuong', 'thap': 'nang', 'nguy': 'day'}[muc] }.png")
        tam_do(420, 60, n / BINH, *mau_oxy(muc), muc == "nguy", VACH, (0.25, 0.5)).save(PNG / f"tam-oxy-{muc}.png")
    chan_dung(mat_viet()).save(PNG / "chan-dung-viet.png")
    chan_dung(mat_viet(), True).save(PNG / "chan-dung-viet-nguy.png")
    dau_canh_bao().save(PNG / "dau-canh-bao.png")
    nhan(236, 108, "#6A8DB8", seed=42).save(PNG / "nhan-ten.png")
    nhan(104, 38, CAM).save(PNG / "nhan-ten-nho.png")
    phim(40)[0].save(PNG / "phim.png")
    for muc in MUC_HUD:  # cụm HUD đủ chữ, nền trong
        m = Man("món HUD " + muc, Image.new("RGBA", (700, 200)))
        hud(m, 20, 20, muc)
        m.im.crop(m.im.getbbox()).save(PNG / f"hud-{muc}.png")
        del KIEM[-4:]  # chữ trên nền trong đã đo ở màn


# ---------------------------------------------------------------- tờ so sánh và kiểm

def chu_to(d, xy, s, co, mau=TRANG, w="Bold", anchor="la"):
    d.text(xy, s, font=font(co, w), fill=mau, anchor=anchor)


def to_so_sanh(oxy3):
    to = Image.new("RGB", (W, H), rgb("#12142B")[:3])
    d = ImageDraw.Draw(to)
    chu_to(d, (30, 14), "UI theo cách vẽ nhân vật Citizen Sleeper: mốc 12-10 (trái, nhỏ) và bản mới (phải)", 28)
    UI = C / "08-ui-art"
    cap = [("HUD trong game", UI / "hud/to-oxy-v7-1-day-1080.png", "man-hud-1080.png"),
           ("Hộp thoại Ingrid ở xưởng", UI / "panel/hop-thoai-v3/to-duyet-xuong-1080.png", "man-hop-thoai-1080.png"),
           ("Menu chính", UI / "v8-mu-bao-hiem/tablet-v2/menu-c3-tablet-1080.png", "man-menu-1080.png"),
           ("Hồ sơ Niamh", UI / "ho-so-nhan-vat/UI proflle niamh.png", "man-ho-so-1080.png")]
    for i, (ten, cu, moi) in enumerate(cap):
        x, y = 30 + (i % 2) * 945, 62 + (i // 2) * 372
        chu_to(d, (x, y), ten, 20, CHU_PHU, "SemiBold")
        to.paste(Image.open(cu).convert("RGB").resize((320, 180), Image.LANCZOS), (x, y + 30))
        to.paste(Image.open(OUT / moi).convert("RGB").resize((590, 332), Image.LANCZOS), (x + 325, y + 30))
        chu_to(d, (x, y + 218), "Mốc 12-10", 18, "#8A90BE", "SemiBold")
    # dải chi tiết
    y = 812
    chu_to(d, (30, y), "Oxy 3 mức, cỡ thật 1080p (dòng dưới: bỏ màu, mức nguy vẫn nhận ra)", 20, CHU_PHU, "SemiBold")
    x = 30
    for im in oxy3:
        im = im.crop((0, 0, 600, 160))
        nho = im.resize((390, 104), Image.LANCZOS)
        to.paste(nho, (x, y + 32), nho)
        xam = ImageOps.grayscale(nho.convert("RGB")).convert("RGBA")
        to.paste(xam, (x, y + 138), nho)
        x += 400
    chu_to(d, (1250, y), "Nút: thường, trỏ vào, bấm, khóa", 20, CHU_PHU, "SemiBold")
    for r, kieu in enumerate(("chinh", "phu")):
        for i, tt in enumerate(("thuong", "tro", "bam", "khoa")):
            b = nut(146, 58, kieu, tt)
            bx, by = 1236 + i * 168, y + 34 + r * 96
            to.paste(b, (bx, by), b)
            t = ImageDraw.Draw(to)
            off = {"thuong": 3, "tro": 0, "bam": 9, "khoa": 8}[tt]
            chu_to(t, (bx + 14 + 73 + (10 if tt == "khoa" else 0), by + 14 + off + 29), "Tiếp tục", 18, MUC, "Bold", "mm")
    to.save(OUT / "to-so-sanh-1920x1080.png")


def kiem():
    screens = ["man-hud-1080.png", "man-hop-thoai-1080.png", "man-menu-1080.png", "man-ho-so-1080.png", "man-hud-nguy-1080.png"]
    to = Image.new("RGB", (1280 * 2, 720 * 3), (0, 0, 0))
    for i, s in enumerate(screens):
        to.paste(Image.open(OUT / s).convert("RGB").resize((1280, 720), Image.LANCZOS), ((i % 2) * 1280, (i // 2) * 720))
    to.save(OUT / "kiem-720p.png")
    do = [k for k in KIEM if k[0] != "tờ"]
    nho = min(k[2] for k in do)
    thap = min(do, key=lambda k: k[3])
    xau = sorted({(k[0], k[1], k[2], round(k[3], 2)) for k in do if k[3] < 4.5}, key=lambda k: k[3])
    dong = [f"Số dòng chữ đo: {len(do)}", f"Chữ nhỏ nhất: {nho} px ở 1080p = {nho * 2 / 3:.0f} px ở 720p",
            f"Tương phản thấp nhất: {thap[3]:.2f} ({thap[0]}: {thap[1]!r}, {thap[2]} px)", f"Dòng dưới 4,5: {len(xau)}"]
    dong += [f"  {a} | {b} | {c} px | {e}" for a, b, c, e in xau]
    (OUT / "kiem-may.txt").write_text("\n".join(dong) + "\n", "utf8")
    print("\n".join(dong))
    assert nho >= 18, "chữ nhỏ hơn 18 px ở 1080p"
    assert not xau, "có chữ tương phản dưới 4,5"


def main():
    xuat_mon()
    man_hud("day")
    man_hud("thap", "man-hud-thap-1080.png")
    man_hud("nguy", "man-hud-nguy-1080.png")
    man_thoai()
    man_menu()
    man_ho_so()
    oxy3 = [Image.open(PNG / f"hud-{m}.png").convert("RGBA") for m in MUC_HUD]
    to_so_sanh(oxy3)
    kiem()


if __name__ == "__main__":
    main()
