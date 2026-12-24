"""ART-55: năm poster 1200 x 1800. Hình trong gen/ không có chữ, mọi chữ đặt ở đây. python -X utf8 -I dung55.py"""
import os
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFont
from scipy import ndimage

O = Path(__file__).resolve().parent
C = O.parents[2]
GEN, V2 = O / "gen", C / "16-concept-art-v2"
FONT = Path(os.environ["LOCALAPPDATA"]) / "Microsoft/Windows/Fonts"  # Montserrat (OFL), đủ dấu tiếng Việt
W, H = 1200, 1800

TL = "Hành động phiêu lưu, quản lý trạm buôn"
NC = "Chơi đơn hoặc cùng chơi online, 1 đến 4 người"
PCB = "PC · Mua một lần, chơi trọn vẹn"
S1 = "Tỉnh dậy trên trạm hỏng giữa xác tàu mẹ."
S2 = "Ban ngày đổi oxy lấy phế liệu, tối đến bán cho khách ngoài hành tinh, tới ngày trạm đủ sức rời đi."
TD = "Mùa xuân 2027"
NH = "Một sản phẩm của Ember Crew"
GN = "Đồ án tốt nghiệp SP27. Hình minh họa, chưa phải hình trong game"
CAST = "Nguyễn Việt · Niamh Doyle · Ingrid · Linh"


def font(co, ten="Montserrat-SemiBold.otf"):
    if ten.startswith("Montserrat-SemiBold"):
        co = max(18, round(co * .84))  # cỡ trong bài ghi theo chữ hẹp, Montserrat rộng hơn
    assert co >= 18, co
    return ImageFont.truetype(str(FONT / ten), co)


DAM = "Montserrat-Black.otf"


def ngat(s, f, rong):
    dong = [""]
    for tu in s.split():
        thu = (dong[-1] + " " + tu).strip()
        if f.getlength(thu) <= rong or not dong[-1]:
            dong[-1] = thu
        else:
            dong.append(tu)
    return dong


def chu(d, x, y, s, co, mau, neo="la", rong=None, ten="Montserrat-SemiBold.otf", gian=1.22, **kw):
    """Viết s, tự xuống dòng nếu có rong. Trả y ngay dưới dòng cuối. Không cho tràn mép 45 px."""
    f = font(co, ten)
    for dong in ngat(s, f, rong) if rong else [s]:
        x0, y0, x1, y1 = d.textbbox((x, y), dong, font=f, anchor=neo)
        if d.im.size == (W, H):
            assert x0 >= 44 and x1 <= W - 44 and y0 >= 40 and y1 <= H - 40, (dong, x0, y0, x1, y1)
        d.text((x, y), dong, font=f, fill=mau, anchor=neo, **kw)
        y += round(co * gian)
    return y


_l = np.array(Image.open(C / "08-ui-art/logo/lead/the-novent-logo.png").convert("RGBA")).astype(float)
_LG = Image.fromarray((_l[..., 3] * np.clip((_l[..., :3] @ [.3, .59, .11] - 80) / 50, 0, 1)).astype(np.uint8))


def logo(rong=None, cum="CA", cao=None):
    """Khuôn logo thật giữ đốm sờn. cum: THE, NOVENT hoặc CA (cả hàng, có khoảng cách THE - NOVENT)."""
    the, nov = _LG.crop((0, 0, 434, 144)), _LG.crop((436, 0, 1292, 144))
    if cum == "CA":
        m = Image.new("L", (434 + 26 + 856, 144))
        m.paste(the, (0, 0))
        m.paste(nov, (460, 0))
    else:
        m = the if cum == "THE" else nov
    m = m.crop(m.point(lambda v: 255 if v > 40 else 0).getbbox())
    k = rong / m.width if rong else cao / m.height
    return m.resize((round(m.width * k), round(m.height * k)), Image.LANCZOS)


def dan(to, mau, m, x, y, goc=0):
    """Dán khuôn m bằng một màu, tâm (x, y)."""
    if goc:
        m = m.rotate(goc, expand=True, resample=Image.BICUBIC)
    to.paste(mau, (round(x - m.width / 2), round(y - m.height / 2)), m)


def cat(tep):
    """Cắt nhân vật khỏi nền xám phẳng của hình đã chốt."""
    a = np.array(Image.open(tep).convert("RGBA"))
    lech = ndimage.median_filter(a[..., :3], size=(5, 5, 1)).astype(int)
    lech -= np.median(lech[:8], axis=(0, 1)).astype(int)
    nen, n = ndimage.label((np.abs(lech).max(-1) <= 5) & (lech.max(-1) - lech.min(-1) <= 4))
    co = np.bincount(nen.ravel())
    mep = set(np.unique(np.r_[nen[0], nen[-1], nen[:, 0], nen[:, -1]]))
    a[..., 3][np.isin(nen, [i for i in range(1, n + 1) if i in mep or co[i] > 3000])] = 0
    im = Image.fromarray(a)
    return im.crop(im.getbbox(alpha_only=True))


def vua(im, rong, cao):
    k = min(rong / im.width, cao / im.height)
    return im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)


def gen(n):
    return Image.open(GEN / f"{n}-1.png").convert("RGB")


# ---------- 1. Mồi câu ----------
def p1():
    to = gen("p1b").resize((W, H), Image.LANCZOS)
    goc = to.copy()
    d = ImageDraw.Draw(to)
    KEM, LUC, HO = (244, 236, 214), (170, 224, 70), (255, 184, 92)
    # tìm sợi cước: cột sáng nhất quanh giữa tờ
    cot = np.array(goc.convert("L"))[560:900, 540:660].astype(float).mean(0)
    xc = 540 + int(cot.argmax())
    dan(to, KEM, logo(330, "THE"), xc, 668)
    m = logo(1000, "NOVENT")
    dan(to, KEM, m, 600, 800)
    # cước đi sau THE, đi trước NOVENT
    d = ImageDraw.Draw(to)
    d.line((xc, 728, xc, 872), fill=(10, 18, 28), width=11)
    d.line((xc, 728, xc, 872), fill=(222, 228, 226), width=4)
    # vạch đo độ sâu dọc cước
    for y, sau, s in ((392, "000 m", TL), (452, "200 m", "Chơi đơn hoặc cùng chơi online,"), (490, None, "1 đến 4 người"),
                      (550, "400 m", PCB)):
        if sau:
            d.line((xc - 16, y, xc + 16, y), fill=LUC, width=3)
            chu(d, xc - 26, y, sau, 20, LUC, "rm")
        chu(d, xc + 28, y, s, 27, KEM, "lm")
    y = chu(d, 50, 70, S1, 30, KEM, rong=290)
    chu(d, 50, y + 12, S2, 26, (190, 204, 214), rong=290)
    chu(d, 70, 990, "Ai đang câu ai?", 40, HO, ten=DAM)
    nen = Image.new("RGBA", (W, H))
    ImageDraw.Draw(nen).rectangle((0, 1650, W, H), fill=(8, 14, 24, 232))
    to.paste(nen, (0, 0), nen)
    d = ImageDraw.Draw(to)
    chu(d, 600, 1678, CAST, 30, KEM, "mm")
    chu(d, 600, 1714, f"{TD} · {NH}", 24, LUC, "mm")
    chu(d, 600, 1743, GN, 19, (170, 182, 194), "mm")
    return to


# ---------- 2. Lá bài hai đầu ----------
def p2():
    KEM, CHAM, CAM_, HONG_ = (244, 235, 214), (26, 34, 70), (240, 112, 34), (210, 50, 140)
    art = gen("p2b")
    KEM = tuple(int(v) for v in np.median(np.array(art)[-30:-4, -30:-4].reshape(-1, 3), 0))
    to = Image.new("RGB", (W, H), KEM)
    rong, cao = 1008, 1512
    to.paste(art.resize((rong, cao), Image.LANCZOS), (96, 144))
    # dải chéo: đo tâm vùng kem ở hai cột
    a = np.array(to).astype(int)

    def tam(x):
        ys = np.flatnonzero((np.abs(a[500:1300, x] - KEM).sum(-1) < 40)) + 500
        nhom = max(np.split(ys, np.flatnonzero(np.diff(ys) > 4) + 1), key=len)
        return nhom.mean(), len(nhom)

    (y0, h0), (y1, h1) = tam(360), tam(840)
    doc = (y1 - y0) / 480
    goc = -np.degrees(np.arctan(doc))
    yg = y0 + doc * 240
    day = min(h0, h1) * np.cos(np.radians(goc))
    dai = Image.new("RGBA", (880, int(day) - 8))
    dd = ImageDraw.Draw(dai)
    m = logo(cao=min(66, int(day * .52)))
    dai.paste(CHAM + (255,), ((880 - m.width) // 2, 4), m)
    f = font(28, DAM)
    cau1, cau2 = "Ngày đi nhặt.  ", "Đêm đi bán."
    x = 440 - (f.getlength(cau1) + f.getlength(cau2)) / 2
    yc = dai.height - 6
    dd.text((x, yc), cau1, font=f, fill=CAM_ + (255,), anchor="lb")
    dd.text((x + f.getlength(cau1), yc), cau2, font=f, fill=HONG_ + (255,), anchor="lb")
    dai = dai.rotate(goc, expand=True, resample=Image.BICUBIC)
    to.paste(dai, (600 - dai.width // 2, round(yg - dai.height / 2)), dai)

    # ký hiệu slot ở hai góc đối nhau
    d = ImageDraw.Draw(to)
    d.rounded_rectangle((45, 160, 135, 260), 18, fill=KEM, outline=CHAM, width=4)
    d.polygon([(62, 188), (118, 188), (90, 236)], fill=CAM_)
    d.rounded_rectangle((1065, 1540, 1155, 1640), 18, fill=KEM, outline=CHAM, width=4)
    d.polygon([(1110, 1560), (1138, 1590), (1110, 1620), (1082, 1590)], fill=HONG_)

    def nua(dong):
        lop = Image.new("RGB", (W, 140), KEM)
        dl = ImageDraw.Draw(lop)
        y = 46
        for s, co, mau, ten in dong:
            chu(dl, 600, y, s, co, mau, "mt", ten=ten)
            y += round(co * 1.2)
        return lop

    thuong = "Montserrat-SemiBold.otf"
    to.paste(nua(((TL, 32, CHAM, DAM[:0] or thuong), (NC, 26, CHAM, thuong), (f"{PCB} · {TD}", 24, CAM_, thuong))).crop((0, 40, W, 140)), (0, 40))
    duoi = nua(((S1, 28, CHAM, thuong), (S2, 24, CHAM, thuong), (CAST, 26, HONG_, thuong))).crop((0, 40, W, 140))
    to.paste(duoi.rotate(180), (0, H - 140))
    for s, x, g in ((NH, 66, 90), (GN, 1134, -90)):
        f = font(22)
        t = Image.new("RGBA", (int(f.getlength(s)) + 8, 30))
        ImageDraw.Draw(t).text((4, 15), s, font=f, fill=CHAM + (255,), anchor="lm")
        t = t.rotate(g, expand=True)
        to.paste(t, (x - t.width // 2, 900 - t.height // 2), t)
    return to


# ---------- 3. Hàm tàu ----------
def p3():
    to = gen("p3").resize((W, H), Image.LANCZOS)
    d = ImageDraw.Draw(to)
    XUONG, VANG, MUC = (240, 228, 200), (250, 194, 74), (24, 22, 40)
    dan(to, XUONG, logo(300, "THE"), 600, 1055)
    dan(to, XUONG, logo(880, "NOVENT"), 600, 1170)
    chu(d, 600, 1304, "Đi nhặt phế liệu. Đừng thành phế liệu.", 34, VANG, "mm", ten=DAM, stroke_width=4, stroke_fill=MUC)
    d = ImageDraw.Draw(to)
    # chữ sơn trên vỏ tàu dưới
    for x in range(70, 1130, 56):
        d.polygon([(x, 1442), (x + 28, 1442), (x + 12, 1462), (x - 16, 1462)], fill=VANG)
    y = chu(d, 70, 1490, TL.upper(), 38, XUONG)
    y = chu(d, 70, y + 2, f"{NC} · {PCB}", 26, XUONG)
    y = chu(d, 70, y + 10, f"{S1} {S2}", 24, XUONG, rong=680)
    chu(d, 1130, 1500, TD, 34, VANG, "ra")
    y = 1550
    for s in CAST.split(" · "):
        y = chu(d, 1130, y, s, 26, XUONG, "ra")
    chu(d, 70, 1722, f"{NH} · {GN}", 20, (230, 200, 170))
    return to


# ---------- 4. Bảng đấu giá ----------
def p4():
    KEM, CHAM, MU, NGOC, THE = (236, 227, 203), (30, 36, 68), (204, 150, 44), (46, 122, 120), (251, 247, 235)
    to = Image.new("RGB", (W, H), KEM)
    d = ImageDraw.Draw(to)
    d.rectangle((24, 24, W - 24, H - 24), outline=CHAM, width=5)
    d.rectangle((34, 34, W - 34, H - 34), outline=CHAM, width=2)
    chu(d, 600, 62, "PHIÊN ĐẤU GIÁ TRẠM · DANH MỤC SỐ 01", 26, NGOC, "mt")
    dan(to, CHAM, logo(1090), 600, 160)
    chu(d, 600, 248, "Cái gì cũng có giá.", 46, MU, "mm", ten=DAM)
    d.line((60, 290, 1140, 290), fill=CHAM, width=3)

    def o(x, y, rong, cao, so, ten, gia, hinh):
        d.rounded_rectangle((x, y, x + rong, y + cao), 14, fill=THE, outline=CHAM, width=2)
        chu(d, x + 14, y + 12, f"LÔ {so:02d}", 20, NGOC)
        h = vua(hinh, rong - 30, cao - 108)
        to.paste(h, (x + (rong - h.width) // 2, y + 40 + (cao - 108 - h.height) // 2), h)
        chu(d, x + rong // 2, y + cao - 56, ten, 23, CHAM, "mm")
        chu(d, x + rong // 2, y + cao - 25, gia, 26, MU, "mm", ten=DAM)

    ic = lambda n: Image.open(V2 / f"icon-vat-pham/{n}.png").convert("RGBA")
    quai = lambda n: Image.open(V2 / f"driftlife/chinh/v2/{n}-thuong.png").convert("RGBA")
    # ô to: hai người, đứng như món hàng
    d.rounded_rectangle((60, 308, 590, 938), 14, fill=CHAM)
    chu(d, 82, 326, "LÔ 01", 30, MU, ten=DAM)
    viet, niamh = cat(V2 / "nhan-vat/chinh/gen/viet-vac-v6.png"), cat(V2 / "nhan-vat/chinh/gen/niamh-v10-1.png")
    for im, x, cao in ((viet, 230, 455), (niamh, 462, 428)):
        h = vua(im, 320, cao)
        to.paste(h, (x - h.width // 2, 822 - h.height), h)
    chu(d, 325, 862, "Người, còn thở", 36, THE, "mm", ten=DAM)
    chu(d, 325, 908, "Giá: chưa ai trả nổi", 32, MU, "mm")
    # 4 x 2 ô bên phải, rồi 2 hàng 4 ô bên dưới
    cw, ch = 265, 204
    phai = (("Phế liệu", 35, ic("ic_cgo101_hang_phe_lieu")), ("Cáp", 35, ic("ic_cgo102_hang_cap")),
            ("Quặng", 45, ic("ic_cgo103_hang_quang")), ("Băng", 40, ic("ic_cgo104_hang_bang")),
            ("Đồ Trái Đất", 65, ic("ic_cgo109_hang_do_trai_dat")), ("Nước tinh khiết", 50, ic("ic_cgo113_hang_nuoc")))
    for i, (ten, gia, h) in enumerate(phai):
        o(600 + (i % 2) * 275, 308 + (i // 2) * (ch + 9), cw, ch, i + 2, ten, f"{gia} Tally", h)
    for i, (ten, gia, n) in enumerate((("Driftmoth sống 1 sao", 30, "driftmoth"), ("Skitter Ray sống 1 sao", 60, "skitter-ray"),
                                       ("Sting Krill sống 1 sao", 45, "sting-krill"), ("Arc Eel sống 1 sao", 140, "arc-eel"))):
        o(60 + i * 273, 952, 261, 266, i + 8, ten, f"{gia} Tally", quai(n))
    for i, (ten, gia, n) in enumerate((("Bình Oxy nhỏ", "Không bán", "ic_con101_binh_oxy"), ("Bản thiết kế súng choáng", "Không bán", "ic_bpr111_blueprint"),
                                       ("Van tiết lưu động cơ", "Mua: 2.000 Tally", "ic_eng101_van_tiet_luu"), ("Thẻ tên buồng ngủ", "Không bán", "gp_sty601_the_ten"))):
        o(60 + i * 273, 1230, 261, 232, i + 12, ten, gia, ic(n))
    d.line((60, 1484, 1140, 1484), fill=CHAM, width=3)
    chu(d, 60, 1500, "ĐIỀU KHOẢN", 30, CHAM, ten=DAM)
    y = 1548
    for i, s in enumerate((f"Hàng hóa: {TL.lower()}.", f"Người dự: {NC.lower()}. Nền tảng: PC.", "Thanh toán: mua một lần, chơi trọn vẹn. "
                           f"Giao hàng: {TD.lower()}.", f"Lai lịch: {S1} {S2}", f"Người trong danh mục: {CAST}.")):
        y = chu(d, 60, y, f"{i + 1}. {s}", 23, CHAM, rong=1080, gian=1.15)
    chu(d, 600, 1745, f"{NH} · {GN}", 19, NGOC, "mm")
    return to


# ---------- 5. Thẻ an toàn ----------
def p5():
    KEM, CHAM, CAM_, NGOC = (246, 238, 220), (24, 30, 66), (240, 112, 34), (38, 128, 128)
    art = gen("p5")
    KEM = tuple(int(v) for v in np.median(np.array(art)[:60].reshape(-1, 3), 0))
    to = Image.new("RGB", (W, H), KEM)
    hop = (13, 205, 1012, 1423)
    k = 1050 / (hop[2] - hop[0])
    luoi = art.crop(hop).resize((1050, round((hop[3] - hop[1]) * k)), Image.LANCZOS)
    gx, gy = 75, 240
    to.paste(luoi, (gx, gy))
    d = ImageDraw.Draw(to)
    d.rectangle((55, 45, 1145, 60), fill=CAM_)
    dan(to, CHAM, logo(900), 600, 127)
    chu(d, 600, 205, "Trong trường hợp vũ trụ vỡ vụn", 40, CAM_, "mm", ten=DAM)
    cau = ("Giữ bình tĩnh. Trạm chỉ hỏng gần hết.", "Đội mũ trước, rồi mới giúp người bên cạnh.", "Nhặt mọi thứ bán được.",
           "Nếu nó có răng, đó không phải hàng.", "Khách trả bằng Tally. Đừng hỏi hàng để làm gì.", "Về trước khi hết hơi.")
    # dải chữ trắng dưới mỗi khung và số thứ tự, đo trên ảnh gốc
    cot, hang_ = ((24, 500), (525, 1000)), ((210, 614), (632, 1024), (1042, 1418))
    for i, s in enumerate(cau):
        x0, x1 = (gx + (v - hop[0]) * k for v in cot[i % 2])
        y0, y1 = (gy + (v - hop[1]) * k for v in hang_[i // 2])
        cx, cy = (x0 + x1) / 2, y1 - 26
        d.rectangle((x0 + 6, cy - 22, x1 - 6, cy + 20), fill=(255, 251, 240))
        co = 27
        while font(co).getlength(s) > x1 - x0 - 24:
            co -= 1
        chu(d, cx, cy - 1, s, co, CHAM, "mm")
        d.ellipse((x0 + 10, y0 + 10, x0 + 58, y0 + 58), fill=CAM_, outline=CHAM, width=3)
        chu(d, x0 + 34, y0 + 33, str(i + 1), 28, (255, 255, 255), "mm", ten=DAM)
    y = round(gy + luoi.height) + 12
    d.line((55, y, 1145, y), fill=CHAM, width=3)
    chu(d, 1145, y + 14, TD, 26, CAM_, "ra", ten=DAM)
    y = chu(d, 55, y + 10, "TRƯỚC KHI KHỞI HÀNH", 30, NGOC, ten=DAM)
    y = chu(d, 55, y, f"{TL} · {NC} · {PCB}", 23, CHAM, rong=1090, gian=1.12)
    y = chu(d, 55, y, f"{S1} {S2}", 23, CHAM, rong=1090, gian=1.12)
    y = chu(d, 55, y, f"Tổ bay: {CAST}", 23, CHAM)
    chu(d, 55, 1735, f"{NH} · {GN}", 19, NGOC)
    
    return to


TO = (("p1-moi-cau", "1. Mồi câu", p1), ("p2-la-bai", "2. Lá bài hai đầu", p2), ("p3-ham-tau", "3. Hàm tàu", p3),
      ("p4-dau-gia", "4. Bảng đấu giá", p4), ("p5-the-an-toan", "5. Thẻ an toàn", p5))
RNG = np.random.default_rng(5)
ca = Image.new("RGB", (5 * 660 + 6 * 24, 1076), (222, 220, 214))
for i, (ten, chu_, ve) in enumerate(TO):
    a = np.array(ve()).astype(float)
    hat = ndimage.gaussian_filter(RNG.normal(0, 1, (H, W)), .8) * 6
    h = Image.fromarray(np.clip(a + hat[..., None], 0, 255).astype(np.uint8))
    h.save(O / f"{ten}.png")
    x = 24 + i * 684
    ca.paste(h.resize((660, 990), Image.LANCZOS), (x, 20))
    ImageDraw.Draw(ca).text((x + 330, 1022), chu_, font=font(34, DAM), fill=(24, 30, 66), anchor="ma")
    print("xong", ten)
ca.save(O / "nam-ban.png")
