"""K20 nền map tách lớp, cảnh SF1 và thử nâng sáng Skitter Ray. Chỉ ghép, không sinh ảnh:
K20 dùng map đã vẽ, SF1 dùng canh-v1-1.png và hai hình nhan-vat/dang/*-lao-ngoai-v2.png (ART-64).
Chạy từ art/: python C/16-concept-art-v2/vanh-dai/dung.py
"""
import random
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter, ImageFont
from scipy import ndimage

D = Path(__file__).resolve().parent
ART = D.parents[2]
V2 = D.parent
sys.path[:0] = [str(ART / "C/15-style-citizen-sleeper/quai"), str(V2 / "nhan-vat"), str(V2 / "trang-bi-mac")]
MAP = ART / "C/15-style-citizen-sleeper/map"
W, H = 1920, 1080
NEN_TROI, SUONG = (13, 20, 48), (46, 42, 94)
MUC, GIAY, MO = "#1E2345", "#E8E6E1", "#5C6078"


def f(n, b=False):
    return ImageFont.truetype("C:/Windows/Fonts/" + ("segoeuib.ttf" if b else "segoeui.ttf"), n)


def sat(im):
    return im.crop(im.getchannel("A").point(lambda v: 255 if v > 20 else 0).getbbox())


def co(im, canh):
    s = canh / max(im.size)
    return im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.LANCZOS)


def dan(to, im, cx, cy):
    """Dán tâm tại (cx, cy), được phép tràn mép."""
    x, y = round(cx - im.width / 2), round(cy - im.height / 2)
    lop = Image.new("RGBA", to.size)
    lop.paste(im, (x, y))
    to.alpha_composite(lop)


def cat_map(ten, mask_fn):
    """Tách các mảnh rời khỏi một map đã vẽ. Trả hàm lấy mảnh chứa điểm (x, y)."""
    rgb = np.array(Image.open(MAP / f"{ten}-1920.png").convert("RGB"))
    m = ndimage.binary_opening(mask_fn(rgb.astype(float)), iterations=2)
    lab, _ = ndimage.label(m)

    def lay(x, y):
        o = lab == lab[y, x]
        assert lab[y, x], (ten, x, y)
        sl = ndimage.find_objects(o.astype(int))[0]
        sl = tuple(slice(max(0, s.start - 5), s.stop + 5) for s in sl)
        o = ndimage.binary_dilation(o[sl], iterations=3)
        lo, k = ndimage.label(~o)  # chỉ lấp lỗ nhỏ, lòng khoang vẫn thủng
        nho = np.flatnonzero(np.bincount(lo.ravel()) < 600)
        o |= np.isin(lo, nho[nho > 0])
        a = Image.fromarray((o * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.7))
        im = Image.fromarray(rgb[sl]).convert("RGBA")
        im.putalpha(a)
        return sat(im)
    return lay


def manh_vo():
    nen = np.array(NEN_TROI, float)
    vo = cat_map("02-bai-vo", lambda a: np.abs(a - nen).max(2) > 16)
    da = cat_map("08-thien-thach-bang", lambda a: a.mean(2) > 72)

    def diem(lay, x0, y0, x1, y1):
        """Điểm đầu tiên trong khung thuộc một mảnh."""
        for y in range(y0, y1, 6):
            for x in range(x0, x1, 6):
                try:
                    m = lay(x, y)
                except AssertionError:
                    continue
                if m.width > (x1 - x0) * .5:
                    return m
        raise AssertionError((x0, y0))

    return {
        "khoang": diem(vo, 500, 90, 800, 200),
        "ong-ham": diem(vo, 850, 340, 1000, 450),
        "vach-cua": diem(vo, 930, 540, 1000, 640),
        "tam-vo": diem(vo, 510, 575, 620, 625),
        "tau-me": diem(vo, 1150, 60, 1700, 130),
        "da-lon": diem(da, 1450, 150, 1750, 350),
        "da-nho": diem(da, 390, 900, 480, 1000),
    }


def xu_ly(im, suong, sang, nhoe, bao_hoa):
    """Một lớp sâu, số theo bảng do-sau-thi-giac.md mục 3: sương, trần sáng, nhòe, bão hòa."""
    a = im.getchannel("A")
    rgb = ImageEnhance.Color(im.convert("RGB")).enhance(bao_hoa)
    rgb = Image.blend(ImageEnhance.Brightness(rgb).enhance(sang), Image.new("RGB", im.size, SUONG), suong)
    out = rgb.convert("RGBA")
    out.putalpha(a)
    return out.filter(ImageFilter.GaussianBlur(nhoe)) if nhoe else out


def vien(im, n=2, mau="#AFA8E8"):
    a = Image.new("L", (im.width + 2 * n, im.height + 2 * n))
    a.paste(im.getchannel("A"), (n, n))
    o = Image.new("RGBA", a.size, mau)
    dac = a.point(lambda v: 255 if v > 128 else 0).filter(ImageFilter.MaxFilter(2 * n + 1))
    o.putalpha(dac.filter(ImageFilter.GaussianBlur(.6)))
    o.alpha_composite(im, (n, n))
    return o


def nen_troi():
    to = Image.new("RGBA", (W, H), NEN_TROI + (255,))
    d = ImageDraw.Draw(to)
    r = random.Random(7)
    for _ in range(230):
        x, y, s = r.randrange(W), r.randrange(H), r.choice((1, 1, 1, 2, 2, 3))
        d.ellipse((x, y, x + s, y + s), fill=r.choice(("#E9E6F5", "#9D9AC4", "#6E6C9A")))
    # tinh vân: mảng phẳng như map đã vẽ
    for da_giac, mau in (([(0, 0), (330, 0), (210, 70), (120, 80), (0, 170)], "#332B66"),
                         ([(1920, 820), (1700, 920), (1560, 1000), (1440, 1080), (1920, 1080)], "#332B66"),
                         ([(760, 0), (1040, 0), (900, 90), (640, 150)], "#1F2050")):
        d.polygon(da_giac, fill=mau)
    return to


# (mảnh, tâm x, tâm y, cạnh dài, lật ngang). L2 và L3 cộng lại 3 đến 5 mảnh, chừa trống lớn quanh người.
L3 = [("vach-cua", 1610, 250, 520, True), ("da-lon", 260, 250, 420, True)]
L2 = [("ong-ham", 200, 900, 560, True), ("da-lon", 1720, 880, 540, False), ("tam-vo", 880, 40, 420, False)]
L1 = [("ong-ham", 640, 420, 300, False), ("vach-cua", 1330, 760, 310, False), ("tam-vo", 420, 640, 130, False),
      ("da-nho", 930, 850, 90, False), ("tam-vo", 1150, 480, 90, True)]


def phang(im, n):
    """Xóa nét mực mảnh để lớp sâu còn mảng khối (L2 rất ít nét, L3 và L4 không nét)."""
    a = np.array(im)
    a[..., :3] = ndimage.grey_closing(a[..., :3], size=(n, n, 1))
    return Image.fromarray(a)


def lop_tu(bang, m, xl=None, net=0):
    to = Image.new("RGBA", (W, H))
    for ten, x, y, canh, lat in bang:
        im = co(m[ten], canh)
        if lat:
            im = im.transpose(Image.FLIP_LEFT_RIGHT)
        dan(to, im, x, y)
    if net:
        to = phang(to, net)
    return xu_ly(to, *xl) if xl else to


def cac_lop(m, l1=L1):
    l4 = Image.new("RGBA", (W, H))
    dan(l4, co(m["tau-me"], 1500), 1120, 560)
    l0 = Image.new("RGBA", (W, H))
    dan(l0, co(m["tam-vo"], 620), 1850, 1040)
    return {"0-nen-troi": nen_troi(),
            "1-L4-than-tau-me": xu_ly(phang(l4, 13), .75, .25, 6, .20),
            "2-L3-xac-xa": lop_tu(L3, m, (.45, .40, 3, .35), net=11),
            "3-L2-xac-gan": lop_tu(L2, m, (.15, .45, 1.5, .55), net=5),
            "4-L1-lop-choi": lop_tu(l1, m),
            "5-L0-tien-canh": xu_ly(l0, 0, .35, 3, .30)}


def phu(im):
    return (np.array(im.getchannel("A")) > 128).mean()


def chong(lop):
    to = lop["0-nen-troi"].copy()
    for k, v in lop.items():
        if k != "0-nen-troi":
            to.alpha_composite(v)
    return to


def nhan(to, chu="Ảnh AI, concept, duyệt 2026-12-24"):
    d = ImageDraw.Draw(to)
    phai = W - 8
    for c in (chu, "Không theo tỉ lệ game"):
        w = d.textlength(c, font=f(18, True))
        d.rectangle((phai - w - 28, H - 38, phai, H - 8), fill=GIAY)
        d.text((phai - w - 14, H - 36), c, font=f(18, True), fill="#B4471A")
        phai -= w + 36


def caro(w, h, o=16):
    to = Image.new("RGBA", (w, h), "#D9D7D2")
    d = ImageDraw.Draw(to)
    for y in range(0, h, o):
        for x in range((y // o % 2) * o, w, 2 * o):
            d.rectangle((x, y, x + o - 1, y + o - 1), fill="#C9C7C2")
    return to


KIT = [("ong-ham", "Ống hầm"), ("vach-cua", "Vách cửa"), ("tam-vo", "Tấm vỏ"),
       ("da-lon", "Thiên thạch")]


def to_k20(m, lop, ghep):
    to = Image.new("RGBA", (W, H), GIAY)
    d = ImageDraw.Draw(to)
    d.text((40, 16), "NỀN MAP VÀNH ĐAI NGOÀI, TÁCH LỚP", font=f(34, True), fill=MUC)
    d.text((40, 62), "Năm lớp của GDD độ sâu thị giác. Ô caro là phần trong suốt. Chỉ L1 chạm được.", font=f(19), fill=MO)
    d.text((1880, 30), "Ảnh AI, concept, duyệt 2026-12-24", font=f(18, True), fill="#B4471A", anchor="ra")
    chu = {"0-nen-troi": ("Nền trời", "Sao, tinh vân. Parallax 0,05"),
           "1-L4-than-tau-me": ("L4, thân tàu mẹ", "Parallax 0,4. Sương 75%, còn bóng khối"),
           "2-L3-xac-xa": ("L3, xác xa", "Parallax 0,65. Sương 45%, không nét"),
           "3-L2-xac-gan": ("L2, xác gần", "Parallax 0,85. Sương 15%, sáng tối đa 45%"),
           "4-L1-lop-choi": ("L1, lớp chơi", "Parallax 1. Đủ màu, đủ nét"),
           "5-L0-tien-canh": ("L0, tiền cảnh", "Parallax 1,25. Tối, nhòe, che thật")}
    for i, (k, (ten, mo)) in enumerate(chu.items()):
        x, y = 100 + i % 3 * 590, 100 + i // 3 * 380
        o = caro(544, 306)
        o.alpha_composite(lop[k].resize((544, 306), Image.LANCZOS))
        to.alpha_composite(o, (x, y))
        d.text((x, y + 312), ten, font=f(21, True), fill=MUC)
        d.text((x, y + 340), mo, font=f(16), fill=MO)
    d.line((40, 862, 1880, 862), fill="#B9B7B2", width=2)
    d.text((40, 872), "Bộ 4 mảnh vỡ rời (PNG trong suốt, thư mục kit/)", font=f(21, True), fill=MUC)
    for i, (k, ten) in enumerate(KIT):
        cx = 278 + i * 455
        o = m[k].copy()
        o.thumbnail((200, 118), Image.LANCZOS)
        dan(to, o, cx, 968)
        d.text((cx, 1036), ten, font=f(17), fill=MUC, anchor="ma")
    to.convert("RGB").save(D / "to-k20-cac-lop.png")


def cat_nen_xam(im, moc_y=(), voi=None):
    """Cắt nhân vật khỏi nền xám phẳng #E6E6E6 của tờ turnaround đã duyệt, bỏ vạch mốc."""
    a = np.array(im.convert("RGB")).astype(int)
    for y in moc_y:
        hang = a[y - 2:y + 3]
        xam = (hang.max(2) - hang.min(2) < 16) & (hang.mean(2) > 175) & (hang.mean(2) < 235)
        hang[xam] = 230
    m = np.abs(a - 230).max(2) > 5
    lab, _ = ndimage.label(m)
    m = lab == 1 + np.argmax(np.bincount(lab.ravel())[1:])
    lo, _ = ndimage.label(~m)  # lấp đốm nhỏ, khe tay vẫn thủng
    m |= np.isin(lo, np.flatnonzero(np.bincount(lo.ravel()) < 40)[1:]) & (lo > 0)
    out = Image.fromarray(a.astype(np.uint8)).convert("RGBA")
    out.putalpha(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.6)))
    if voi:
        out.paste(*voi)
    return sat(out)


def voi_nghieng(ai, khung):
    """Vòi và lửa bậc 0 của góc nghiêng (ART-50): ảnh đã lắp, chỗ đặt trong khung, mặt nạ phần vòi hiện ra."""
    from cho_gan import CHO  # trang-bi-mac
    from lap import GOC, Y0, lap
    from voi import phut  # nhan-vat
    co, khong = (lap(ai, "nghieng", phut=False, voi0=v) for v in (True, False))
    lua = Image.new("RGBA", co.size)
    p = phut(CHO[ai]["nghieng"]["voi0"][3])
    _, x, y, *_ = CHO[ai]["nghieng"]["phut0"]
    lua.paste(p, (x - GOC["nghieng"] - p.width // 2, y - Y0))
    co = Image.alpha_composite(lua, co)
    doi = np.abs(np.array(co, int) - np.array(khong, int)).max(2) > 0
    return co, (GOC["nghieng"] - khung[0], Y0 - khung[1]), Image.fromarray(doi)


def nguoi_bay(ai, cao, nghieng):
    """Góc nghiêng đã duyệt, chúi người về trước `nghieng` độ. cao là chiều cao lúc đứng thẳng."""
    to = Image.open(V2 / f"nhan-vat/ref/turnaround-{ai}-chua-voi.png")
    khung = {"viet": (1160, 40, 1385, 535), "niamh": (1195, 40, 1340, 535)}[ai]
    y0 = khung[1]
    im = cat_nen_xam(to.crop(khung), [y - y0 for y in (62, 222, 262, 517)], voi_nghieng(ai, khung))
    im = im.resize((round(im.width * cao / im.height), cao), Image.LANCZOS)
    return im.rotate(-nghieng, Image.BICUBIC, expand=True)


K = 3  # vẽ vòng ở 3 lần rồi thu lại cho mịn


def vong_bay(d, x, y, mau):
    """Vòng màu slot ở tầm bay và vạch đứt nối xuống, GDD mục 4.3."""
    d.ellipse((K * (x - 44), K * (y - 22), K * (x + 44), K * (y + 22)), outline=mau, width=3 * K)
    for yy in range(int(y) + 26, int(y) + 74, 12):
        d.line((K * x, K * yy, K * x, K * (yy + 6)), fill=mau, width=3 * K)


def vo_ember():
    """Vỏ Ember dáng C, cắt khỏi nền chàm phẳng của tờ dáng vỏ."""
    im = Image.open(V2 / "tram/01-ember-v1-1.png").convert("RGB")
    a = np.array(im, float)
    nen = np.median(a[:40, :40].reshape(-1, 3), 0)
    lab, _ = ndimage.label(np.abs(a - nen).max(2) < 22)
    ngoai = np.isin(lab, np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])) & (lab > 0)
    al = ndimage.binary_opening(~ngoai, iterations=1)
    out = im.convert("RGBA")
    out.putalpha(Image.fromarray((al * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.7)))
    return sat(out)


def ghep_gameplay(m):
    """Ảnh thử cỡ thật trong game cho K20 (Việt 108 px)."""
    from dung import sach  # quai/dung.py
    # L1 của cảnh: chừa góc dưới trái cho Ember và khoảng giữa cho hai người bay
    l1 = [("ong-ham", 560, 250, 280, False), ("vach-cua", 1420, 800, 300, False), ("tam-vo", 800, 800, 120, False),
          ("da-nho", 1130, 900, 90, False)]
    lop = cac_lop(m, l1)
    to = lop["0-nen-troi"].copy()
    for k in ("1-L4-than-tau-me", "2-L3-xac-xa", "3-L2-xac-gan", "4-L1-lop-choi"):
        to.alpha_composite(lop[k])
    dan(to, co(vo_ember(), 760), 190, 900)

    moth = sach(str(ART / "C/15-style-citizen-sleeper/quai/driftmoth"))
    for x, y, s, goc in ((1190, 330, 58, 8), (1262, 372, 52, -10), (1175, 410, 55, -4), (1300, 300, 54, 14), (1240, 455, 60, 3)):
        dan(to, co(moth, s).rotate(goc, Image.BICUBIC, expand=True), x, y)
    dan(to, co(Image.open(V2 / "driftlife/arc-eel-bac.png").convert("RGBA"), 112), 1545, 560)

    viet, niamh = (930, 500), (765, 600)
    dau = Image.new("RGBA", (W * K, H * K))
    d = ImageDraw.Draw(dau)
    vong_bay(d, viet[0], viet[1] + 72, "#F26B1D")
    vong_bay(d, niamh[0], niamh[1] + 60, "#D6309B")
    to.alpha_composite(dau.resize((W, H), Image.LANCZOS))
    dan(to, nguoi_bay("viet", 108, 38), *viet)
    dan(to, nguoi_bay("niamh", 86, 30), *niamh)
    to.alpha_composite(lop["5-L0-tien-canh"])
    nhan(to)
    to.convert("RGB").save(D / "ghep-thu-gameplay.png")


def an_sang(im, vien_am=True):
    """Chỉnh hình ghép theo ánh sáng cảnh: góc dưới phải ngả chàm, viền ấm phía Ember."""
    a = np.array(im.convert("RGBA"), np.float32)
    rgb, al = a[..., :3], a[..., 3]
    h, w = al.shape
    yy, xx = np.mgrid[0:h, 0:w]
    toi = np.clip((xx / w + yy / h) / 2 - .25, 0, .75)[..., None] * .42
    lua = (rgb[..., 2] > 235) & (rgb[..., 1] > 200) & (rgb[..., 0] < 225)  # lửa đẩy giữ sáng
    if vien_am:  # hình hai người: lõi lửa gần trắng nhưng lạnh, vải thì ấm
        lua |= (rgb[..., 2] > 235) & (rgb[..., 2] > rgb[..., 0] + 2) & (rgb[..., 1] >= rgb[..., 0])
        lua = ndimage.binary_closing(lua, iterations=2)
        lab, _ = ndimage.label(lua)
        lua &= (np.bincount(lab.ravel()) > 40)[lab]  # bỏ điểm lẻ trên người
        lua |= (rgb.max(2) > 235) & (rgb[..., 1] >= rgb[..., 0] - 1) & (rgb[..., 2] > rgb[..., 0] + 3)  # đuôi khí mờ dần
    moi = rgb * np.array([.95, .94, 1.0])
    moi = moi * (1 - toi) + np.array(SUONG) * toi
    if vien_am:
        dich = ndimage.shift(al, (6, -6), order=1)
        m = (np.clip(al - dich, 0, 255) / 255 * .32 * rgb.max(2) / 255)[..., None]  # găng, giày tối thì ít ăn sáng
        moi = moi * (1 - m) + np.array((255, 196, 138)) * m
    a[..., :3] = np.where(lua[..., None], rgb, moi)
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))


# ảnh, khung khí đẩy (x0, y0, x1, y1), khí tắt dần từ y nào
BAY = {"viet": ("viet-ngoai-v5.png", (120, 635, 325, 945), 800)}


def cat_bay(ai):
    """Dáng bay có khí đẩy của bộ đồ mới (nhan-vat/chinh), cắt khỏi nền xám nhạt. Trả (ảnh nguyên khung, mặt nạ khí đẩy)."""
    f_, (x0, y0, x1, y1), tat = BAY[ai]
    a = np.array(Image.open(V2 / "nhan-vat/chinh/gen" / f_).convert("RGB"), int)
    nen = np.median(a[:40].reshape(-1, 3), 0)
    gan_nen = np.abs(a - nen).max(2) < 12
    lab, n = ndimage.label(gan_nen)
    ngoai = lab == lab[5, 5]
    khi = np.zeros(ngoai.shape, bool)
    khi[y0:y1, x0:x1] = True
    for i, o in enumerate(ndimage.find_objects(lab), 1):  # khe kín giữa tay và thân
        m = lab[o] == i
        if i != lab[5, 5] and m.sum() > 150 and not khi[o][m].any() and np.abs(np.median(a[o][m], 0) - nen).max() < 5:
            ngoai[o] |= m
    al = (~ngoai).astype(float)
    y = np.arange(a.shape[0])[:, None]
    lua = khi & (a[..., 2] - a[..., 0] > -4) & (a.min(2) > 120)
    lua = ndimage.binary_closing(lua, iterations=2) & khi & ~ngoai
    mo_ = np.clip((y1 - 10 - y) / (y1 - 10 - tat), 0, 1)
    al = np.where(lua, al * mo_, al)
    a = np.where(lua[..., None], a * mo_[..., None] + np.array((110, 180, 245)) * (1 - mo_[..., None]), a)  # đuôi khí ngả lam, không ra xám trên nền tối
    lab, n = ndimage.label(al > .05)
    al[lab != 1 + np.argmax(ndimage.sum_labels(al > .05, lab, range(1, n + 1)))] = 0
    out = Image.fromarray(a.astype(np.uint8)).convert("RGBA")
    out.putalpha(Image.fromarray((al * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.8)))
    return out, lua


def khi_day():
    """Riêng luồng khí đẩy, thẳng đứng xuống, miệng vòi ở giữa mép trên."""
    im, lua = cat_bay("viet")
    lua[:655] = False
    lua[:, 321:] = False
    lua = ndimage.binary_opening(lua, iterations=6)
    lab, n = ndimage.label(lua)
    lua = lab == 1 + np.argmax(ndimage.sum_labels(lua, lab, range(1, n + 1)))
    a = np.array(im)
    a[~lua, 3] = 0
    im = sat(Image.fromarray(a).rotate(17, Image.BICUBIC, center=(268, 650)))
    return im


def sf1():
    """Tranh minh họa SF1: không theo cỡ 108 px trong game, không vòng slot, không viền mảnh."""
    from dung import sach  # quai/dung.py
    to = Image.open(D / "canh-v1-1.png").convert("RGBA").resize((W, H), Image.LANCZOS)

    eel = co(Image.open(V2 / "driftlife/arc-eel-bac.png").convert("RGBA"), 210)
    dan(to, an_sang(eel, False), 1150, 800)
    moth = sach(str(ART / "C/15-style-citizen-sleeper/quai/driftmoth"))
    for x, y, s, goc in ((250, 300, 92, 10), (385, 235, 66, -12), (505, 285, 80, 4), (610, 215, 48, 18), (690, 270, 38, -6)):
        dan(to, an_sang(co(moth, s).rotate(goc, Image.BICUBIC, expand=True), False), x, y)

    sys.path.append(str(ART / "C/17-demo-web"))
    from nguoi_eva import bay
    # Niamh sau và xa hơn, Việt trước, cùng lao về phía trạm: px mỗi u, xoay thêm, tâm
    for ai, u, goc, (x, y) in (("niamh", 215, -8, (285, 700)), ("viet", 255, -10, (565, 545))):
        goc_ = bay(ai, 3 * u, goc)[0]
        im = an_sang(goc_)  # viền sáng ấm tô ở cỡ gấp ba để không phủ kín giày và găng
        a = np.array(goc_)[..., :3].astype(int)
        khi = ndimage.binary_opening((a.min(2) > 185) & (a[..., 2] >= a[..., 0] - 1) & ((a[..., 1] >= a[..., 0] - 1) | (a.min(2) > 225)), iterations=2)
        im.paste(goc_, mask=Image.fromarray((ndimage.binary_dilation(khi, iterations=3) * 255).astype(np.uint8)))  # khí đẩy tự sáng, không ngả theo cảnh
        dan(to, im.convert("RGBa").resize((im.width // 3, im.height // 3), Image.LANCZOS).convert("RGBA"), x, y)
    nhan(to, "Ảnh AI, concept, chưa duyệt")
    to.convert("RGB").save(D / "sf1-vanh-dai-ngoai.png")


def sang_ray(im):
    """Nâng sáng thân xanh của Skitter Ray, giữ vạch trắng và nét mực."""
    h, s, v = [np.array(c, np.float32) for c in im.convert("RGB").convert("HSV").split()]
    mk = np.clip((s - 80) / 40, 0, 1) * np.clip((v - 60) / 50, 0, 1)
    moi = (h - 14 * mk, s * (1 - .22 * mk), v + (255 * (v / 255) ** .55 - v) * mk)
    r = Image.merge("HSV", [Image.fromarray(np.clip(c, 0, 255).astype(np.uint8)) for c in moi]).convert("RGBA")
    r.putalpha(im.getchannel("A"))
    return r


def tuong_phan(im, nen):
    """Tỉ lệ WCAG giữa độ sáng trung vị của hình và của nền ngay sau nó."""
    def L(rgb):
        c = rgb / 255
        c = np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
        return float(np.median(c @ [.2126, .7152, .0722]))
    m = np.array(im.getchannel("A")) > 200
    a, b = L(np.array(im.convert("RGB"), float)[m]), L(np.array(nen.convert("RGB"), float)[m])
    return (max(a, b) + .05) / (min(a, b) + .05)


def to_ray(ghep):
    from dung import sach
    cu = sach(str(ART / "C/15-style-citizen-sleeper/quai/skitter-ray"))
    moi = sang_ray(cu)
    moi.save(D / "skitter-ray-sang.png")
    k_cu, k_moi = co(cu, 112), co(moi, 112)
    mau = [("Trước: bản đợt 1", k_cu), ("Sau: nâng sáng thân", k_moi), ("Sau: nâng sáng, thêm viền 2 px", vien(k_moi, 2, "#DCE4FF"))]
    to = Image.new("RGBA", (W, H), GIAY)
    d = ImageDraw.Draw(to)
    d.text((40, 16), "SKITTER RAY TRÊN NỀN VÀNH ĐAI NGOÀI", font=f(34, True), fill=MUC)
    d.text((40, 62), "Hàng trên cỡ thật trong game (112 px), hàng dưới phóng 3 lần. Số là tương phản hình với nền ngay sau nó.", font=f(19), fill=MO)
    d.text((1880, 30), "Ảnh AI, concept, duyệt 2026-12-24", font=f(18, True), fill="#B4471A", anchor="ra")
    vung = (1370, 920, 1570, 1060)  # góc ảnh ghép thử có cả trời và xác L2
    for i, (ten, k) in enumerate(mau):
        x = 40 + i * 620
        o = ghep.crop(vung)
        nen = o.crop(((200 - k.width) // 2, (140 - k.height) // 2, (200 - k.width) // 2 + k.width, (140 - k.height) // 2 + k.height))
        ty = tuong_phan(k, nen)
        dan(o, k, 100, 70)
        to.alpha_composite(o, (x + 200, 140))
        to.alpha_composite(o.resize((600, 420), Image.LANCZOS), (x, 340))
        d.text((x + 300, 780), ten, font=f(24, True), fill=MUC, anchor="ma")
        d.text((x + 300, 816), f"{ty:.1f} : 1".replace(".", ","), font=f(20), fill=MO, anchor="ma")
    d.text((40, 880), "Tô đen giữ nguyên, chỉ đổi màu. Bản đợt 1 không bị đè, bản mới là skitter-ray-sang.png.", font=f(19), fill=MUC)
    to.convert("RGB").save(D / "to-skitter-ray-truoc-sau.png")


def main():
    m = manh_vo()
    (D / "kit").mkdir(exist_ok=True)
    (D / "lop").mkdir(exist_ok=True)
    for i, (k, _) in enumerate(KIT, 1):
        m[k].save(D / f"kit/manh-{i}-{k}.png")
    lop = cac_lop(m)
    for k, v in lop.items():
        v.save(D / f"lop/{k}.png")
        assert k == "0-nen-troi" or v.getchannel("A").getextrema()[0] == 0, k
    ghep = chong(lop)
    ghep.convert("RGB").save(D / "ghep-thu-1920x1080.png")
    for k, v in lop.items():
        print(k, f"phủ {phu(v):.0%}")
    assert phu(lop["5-L0-tien-canh"]) <= .15, "L0 che quá 15% màn"
    to_k20(m, lop, ghep)
    ghep_gameplay(m)
    to_ray(ghep)
    sf1()


if __name__ == "__main__":
    main()
