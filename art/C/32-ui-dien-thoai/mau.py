"""Hai hình mẫu giao diện điện thoại (GD-154, ART-88) ở 962 x 325, xuất nét gấp 3. Vẽ bằng code, không sinh ảnh.
python -B -X utf8 mau.py <thư mục ra>. Tọa độ là px màn thật theo ux/dien-thoai.md mục 1b và 3b. Hàm vẽ lấy từ 18-ui/ve.py."""
import sys, pathlib
D = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(D.parent / "18-ui"))
import numpy as np, ve
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from ve import *
K = ve.S = 3; W, H = 962, 325
WEB = D.parents[2] / "projects/game-moi/greybox-web"; ANH = WEB / "anh"
KHOI, NAVY_SANG, VIEN_NAVY, BAT, BAT_BONG, KIM, KIM_BONG = "#0B0D22", "#2A3170", "#8C98D0", "#D8D2E0", "#A8A2BF", "#B9BCD3", "#7F83A6"

class T(To):
    """Tờ vẽ theo tọa độ màn: vùng (x0, y0, x1, y1). Ra hình gấp K lần."""
    def __init__(s, x0, y0, x1, y1, mam=1): super().__init__(x1 - x0, y1 - y0, 64, mam); s.o = (x0, y0); s.X += x0; s.Y += y0
    def xong(s):
        n = hat(64); n = np.tile(n, (s.h * K // 64 + 1, s.w * K // 64 + 1))[:s.h * K, :s.w * K, None]
        return Image.fromarray(np.dstack([np.clip(np.round(s.c + n * s.giay[..., None]), 0, 255), np.round(s.a * 255)]).astype("uint8"))
    def vai(s, d, mau, dam, a=.30):
        """Vải bạt: sợi ngang dọc đan nhau, nhịp 2 px màn."""
        s.phu(s.aa(d), mau, giay=2.4); g = np.sin(np.pi * s.X) * np.sin(np.pi * s.Y); s.phu(s.aa(d) * np.clip(g, 0, 1), dam, a); s.phu(s.aa(d) * np.clip(-g, 0, 1), "#FFFFFF", a * .55)
    def vong(s, d, sau, day, mau, a=1.): s.phu(s.aa(np.abs(d + sau) - day / 2), mau, a)      # viền chạy song song mép
    def chu_nhat(s, x0, y0, x1, y1): return np.maximum(np.abs(s.X - (x0 + x1) / 2) - (x1 - x0) / 2, np.abs(s.Y - (y0 + y1) / 2) - (y1 - y0) / 2)
    def dinh_tan(s, x, y, r=2.4): s.tron(x, y + .5, r + .7, MUC); s.tron(x, y, r, KIM); s.tron(x - .7, y - .7, r * .4, "#FFFFFF")
    def luoi(s, d, a): p = 9; s.phu(np.maximum(s.aa((np.abs(np.mod(s.X + s.Y, p) - p / 2) - .45) * .707), s.aa((np.abs(np.mod(s.X - s.Y, p) - p / 2) - .45) * .707)) * s.aa(d), VIEN_NAVY, a)

class Man:
    """Cả màn: dán tờ vẽ, hình có sẵn và chữ."""
    def __init__(s, nen): s.a = nen.convert("RGBA")
    def dan(s, t, a=1.): i = t.xong(); s.hinh(i, t.o[0], t.o[1], a)
    def hinh(s, i, x, y, a=1.):
        if a < 1: i = i.copy(); i.putalpha(i.getchannel("A").point(lambda v: round(v * a)))
        s.a.alpha_composite(i, (round(x * K), round(y * K))) if x >= 0 and y >= 0 else s.a.paste(i, (round(x * K), round(y * K)), i)
    def vat(s, ma, x, y, co, bong=True, goc=0):
        """Icon vật phẩm đã duyệt, tâm (x, y), cỡ co."""
        f = next(p for p in (ANH / f"tam-concept/B/{ma}.webp", ANH / f"tam-concept/B/{ma}_icon.webp") if p.exists()) if isinstance(ma, str) else ma
        i = Image.open(f).convert("RGBA"); i = i.crop(i.getbbox()); k = co * K / max(i.size); i = i.resize((round(i.width * k), round(i.height * k)), Image.LANCZOS)
        if bong: b = Image.new("RGBA", i.size, "#0B0D22"); b.putalpha(i.getchannel("A").point(lambda v: v * 5 // 10)); s.hinh(b, x - i.width / K / 2 + 1.2, y - i.height / K / 2 + 2)
        s.hinh(i, x - i.width / K / 2, y - i.height / K / 2)
    def chu(s, x, y, t, co, mau, dam=700, neo="mm", vien=None):
        f = ImageFont.truetype(str(WEB / "phong/montserrat.woff"), round(co * K)); f.set_variation_by_axes([dam]); ImageDraw.Draw(s.a).text((x * K, y * K), t, font=f, fill=mau, anchor=neo, **({"stroke_width": round(vien[1] * K), "stroke_fill": vien[0]} if vien else {}))

def tam(m, x0, y0, x1, y1, r=10, may=True, day_chu=0, dinh=False, sang="#CFD6F2", a=.92, mam=3):
    """Tấm nền HUD: navy đặc, viền sáng 2 px, viền tối ngoài (mục 1b), thêm chỉ khâu."""
    s = T(x0 - 4, y0 - 4, x1 + 4, y1 + 6, mam); d = s.hop(x0 + 1, y0 + 1, x1 - 1, y1 - 1, r, .35); s.phu(s.aa(d - 1.6 + 0 * d), "#0C0F2C", .95); s.phu(s.aa(s.hop(x0 + 1, y0 + 1, x1 - 1, y1 - 1, r, .35, 0, 2) - 1.4), "#0C0F2C", .6)
    s.phu(s.aa(d), NAVY, a, 1.4); s.vong(d, .8, 1.8, sang)
    if may: s.may(d, (x0 + r, y0 + r, x1 - r, y1 - r - day_chu), 4.6, .9, VIEN_NAVY, .75 * (s.Y < y1 - 8 - day_chu), 6)
    if dinh: [s.dinh_tan(x, y, 1.5) for x in (x0 + 7, x1 - 7) for y in (y0 + 7, y1 - 7)]
    return s

# ---------------------------------------------------------------- nền cảnh game
def nen(ra):
    Image.MAX_IMAGE_PIXELS = None; i = Image.open(D.parent / "20-boi-canh/C2-kin.png").convert("RGB"); w = round(1080 * W / H); x, y = 700, 1010; i = i.crop((x, y, x + w, y + 1080)).resize((W * K, H * K), Image.LANCZOS)
    X, Y = np.meshgrid(np.arange(W * K) / K, np.arange(H * K) / K); q = np.exp(-(((X - 481) / 190) ** 2 + ((Y - 175) / 110) ** 2)); a = np.asarray(i, float) * (np.array([.62, .60, .74]) + q[..., None] * np.array([.42, .36, .22])); m = Man(Image.fromarray(np.clip(a, 0, 255).astype("uint8")))
    m.vat("SLV-102", 545, 150, 34); m.vat("LIV-112", 392, 96, 30)
    s = T(455, 180, 507, 200); d = np.hypot((s.X - 481) / 15, (s.Y - 190) / 6.5); s.phu(s.aa((np.abs(d - 1) * 6.5 - .7)), CAM); m.dan(s)
    m.vat(D.parent / "18-ui/figcraft/nen/niamh.png", 481, 168, 42, False); return m

# ---------------------------------------------------------------- mảnh HUD
def oxy(m, so, tren):
    x0, y0, x1, y1 = 44, 7, 238, 48; s = T(30, 0, 246, 56, 5); d = s.hop(x0, y0, x1, y1, 17, .35)
    v = np.minimum(s.hop(33, 20, 40, 35, 3, 0), s.chu_nhat(39, 24, 46, 31)); s.phu(s.aa(v - 1.4), "#0C0F2C"); s.phu(s.aa(v), CAM); s.phu(s.aa(np.maximum(v, 29 - s.Y)), CAM_BONG)      # van ở đầu bình
    s.phu(s.aa(s.hop(x0, y0, x1, y1, 17, .35, 0, 2) - 1.6), "#0C0F2C", .7); s.phu(s.aa(d - 1.6), "#0C0F2C"); s.phu(s.aa(d), NAVY, .96, 1.4)
    cap = np.maximum(d, np.minimum(s.X - 63, 227 - s.X)); s.phu(s.aa(cap), NGA, giay=2.); s.phu(s.aa(np.maximum(cap, 41 - s.Y)), NGA_BONG)
    for x in (66, 224): s.phu(s.aa(np.maximum(d, np.abs(s.X - x) - 2.6)), CAM); [s.phu(s.aa(np.maximum(d, np.abs(s.X - x - k * 3.2) - .6)), MUC) for k in (-1, 1)]
    s.vong(d, 0, 2., NGA); s.vong(d, -1.3, 1., "#0C0F2C"); [s.dinh_tan(54, y, 1.6) for y in (17, 38)]
    n, a, b = 20, 76, 216; w = (b - a) / n; k = s.chu_nhat(a - 2, 30, b + 1, 41); s.phu(s.aa(k), "#090B1E")
    for i in range(n):
        o = s.chu_nhat(a + i * w, 31.6, a + i * w + w - 1.8, 39.6); day = i < round(so / tren * n); s.phu(s.aa(o), OXY if day else "#1C2352")
        if day: s.phu(s.aa(np.maximum(o, 36.4 - s.Y)), "#36B4CF"); s.phu(s.aa(np.maximum(o, np.abs(s.Y - 33) - .5)), "#D8FAFF")
    m.dan(s); m.chu(76, 26, str(so), 19, OXY, 800, "ls"); m.chu(114, 26, f"/{tren}", 14, CHU, 600, "ls"); m.chu(216, 26, "Oxy", 14, CHU, 600, "rs")

def hinh_tui(s, x, y, k, muc, sang=NGA, toi="#39417F"):
    """Ba lô như icon túi đang có: quai, nắp, khóa cài. muc 0 tới 1: phần đã đầy tính từ đáy. Trả về hộp bao."""
    o = lambda a, b, c, e, r, run=0: s.hop(x + a * k, y + b * k, x + c * k, y + e * k, r * k, run)
    quai = np.abs(o(-5, -19, 5, -9, 4)) - 1.3 * k; than = o(-13, -14, 13, 16, 8); ben = np.minimum(o(-17, 0, -10, 13, 3), o(10, 0, 17, 13, 3)); ca = np.minimum(np.minimum(quai, than), ben)
    s.phu(s.aa(ca - 2.2), KHOI); s.phu(s.aa(ca), toi); moc = y + (16 - 30 * muc) * k; s.phu(s.aa(np.maximum(ca, moc - s.Y)), sang, giay=2.)
    s.phu(s.aa(np.maximum(np.maximum(np.minimum(than, ben), moc - s.Y), y + 12 * k - s.Y)), NGA_BONG if sang == NGA else CAM_BONG)
    s.phu(s.aa(np.abs(ben) - .55 * k) * s.aa(-than - .2), KHOI); s.phu(s.aa(np.abs(than) - .6 * k), KHOI); s.phu(s.aa(np.maximum(than, np.abs(s.Y - (y - 1 * k)) - .7 * k)), KHOI)      # mép nắp
    dai = s.chu_nhat(x - 2.4 * k, y - 13 * k, x + 2.4 * k, y + 5 * k); s.phu(s.aa(dai - .6), KHOI); s.phu(s.aa(dai), CAM); kh = o(-4.4, 0, 4.4, 6.4, 1.4); s.phu(s.aa(kh - .7), KHOI); s.phu(s.aa(kh), KIM); s.phu(s.aa(o(-1.8, 2, 1.8, 4.6, .6)), KHOI)

def nut_tui(m, x, y, kg, tran, mo=False):
    day = kg >= tran; s = tam(m, x - 30, y - 30, x + 30, y + 30, 13, True, 14, sang=CANH if day else "#CFD6F2"); hinh_tui(s, x, y - 6, .95, min(1, kg / tran), CAM if kg / tran >= .8 else NGA); m.dan(s)
    m.chu(x, y + 19.5, f"{kg:.0f}/{tran}", 14, CHU, 700)

def nut_hanh(m, x, y, chu, ve_hinh):
    s = tam(m, x - 28, y - 28, x + 28, y + 28, 16, True, 14, sang=NGA); ve_hinh(s, x, y - 8); m.dan(s); m.chu(x, y + 14.5, chu, 14, CHU, 600)
def moc(s, x, y, h, r, day): return s.doan([(x - h * r, y - r), (x, y), (x - h * r, y + r)]) - day / 2      # một mũi, h là hướng
def h_dash(s, x, y):
    d = np.minimum(moc(s, x + 5, y, 1, 8, 4.4), moc(s, x + 15, y, 1, 8, 4.4)); g = np.min([s.doan([(x - a, y + b), (x - 5 - (b == 0) * -3, y + b)]) - 1.1 for a, b in ((16, -7), (19, 0), (16, 7))], 0); s.phu(s.aa(d - 1.5), KHOI); s.phu(s.aa(d), CAM); s.phu(s.aa(g), NGA)
def h_phanh(s, x, y):
    d = np.minimum(moc(s, x - 8, y, 1, 7.5, 4.4), moc(s, x + 8, y, -1, 7.5, 4.4)); g = np.minimum(s.chu_nhat(x - 3.6, y - 9, x - 1.2, y + 9), s.chu_nhat(x + 1.2, y - 9, x + 3.6, y + 9)); s.phu(s.aa(d - 1.5), KHOI); s.phu(s.aa(d), CAM); s.phu(s.aa(g - 1.2), KHOI); s.phu(s.aa(g), NGA)

def can(m, x, y, dx=0, dy=0, giu=False, ngam=False):
    """Đế là vòng cổ tay của bộ đồ, núm là đệm cao su. Nghỉ thì mờ 45% nhưng viền tối giữ nguyên."""
    s = T(x - 66, y - 66, x + 66, y + 66, 9); q = np.hypot(s.X - x, s.Y - y); g = np.arctan2(s.Y - y, s.X - x)
    v = T(x - 66, y - 66, x + 66, y + 66, 9); [v.phu(v.aa(np.abs(q - r) - .9), "#0C0F2C") for r in (56.5, 45)]
    if giu: s.phu(np.exp(-np.maximum(0, q - 54) / 4) * (q > 50), CAM_SANG, .8)
    s.phu(s.aa(q - 45), NAVY, .62); s.phu(s.aa(np.maximum(q - 56, 45.6 - q)), NGA, giay=2.2); s.phu(s.aa(np.maximum(q - 56, 45.6 - q)) * s.aa(-(q - 3 * (np.sin(g) + .55 * np.cos(g)) - 51.5)) * 1., NGA_BONG)
    s.phu(s.aa(np.maximum(np.abs(q - 50.8) - .6, (np.abs(np.mod(g * 48 / np.pi, 2) - 1) - .56) * 3.3)), MUC, .55)
    if giu: s.phu(s.aa(np.abs(q - 45.8) - 1.2), CAM)
    for i in range(4):
        a = i * np.pi / 2; c, e = np.cos(a), np.sin(a); s.phu(s.aa(s.da_giac([(x + 39 * c, y + 39 * e), (x + 33 * c - 5 * e, y + 33 * e + 5 * c), (x + 33 * c + 5 * e, y + 33 * e - 5 * c)])), CHU, .85)
    nx, ny = x + dx, y + dy; n = np.hypot(s.X - nx, s.Y - ny); s.phu(s.aa(np.hypot(s.X - nx, s.Y - ny - 3) - 25), "#0C0F2C", .8); s.phu(s.aa(n - 25.5), "#0C0F2C"); s.phu(s.aa(n - 24), CAM if giu else KIM); s.phu(s.aa(n - 20.4), KHOI); s.phu(s.aa(n - 19.4), "#343C80" if giu else NAVY_SANG, giay=1.6)
    p = 5; s.phu(s.aa(np.hypot(np.mod(s.X - nx + p / 2, p) - p / 2, np.mod(s.Y - ny + p / 2, p) - p / 2) - 1.) * s.aa(n - 16), KHOI, .55)
    if ngam: e = np.minimum(np.abs(n - 8) - .9, np.maximum(np.minimum(np.abs(s.X - nx), np.abs(s.Y - ny)) - .9, np.maximum(n - 13, 5 - n)))
    else: e = np.min([moc(s, nx + 12, ny, 1, 4, 2), moc(s, nx - 12, ny, -1, 4, 2), s.doan([(nx - 4, ny - 8), (nx, ny - 12), (nx + 4, ny - 8)]) - 1, s.doan([(nx - 4, ny + 8), (nx, ny + 12), (nx + 4, ny + 8)]) - 1], 0)
    s.phu(s.aa(e - 1), KHOI); s.phu(s.aa(e), CHU)
    if giu: m.dan(v); m.dan(s)
    else: m.dan(v); m.dan(s, .5)

def dai_dung_cu(m, mon, cam):
    """Bốn túi khâu trên một đai lưng."""
    x0, y0 = 379, 257; s = T(360, 238, 602, 318, 7); b = s.hop(366, 270, 596, 292, 4, .3); s.phu(s.aa(s.hop(366, 270, 596, 292, 4, .3, 0, 2) - 1.4), "#0C0F2C", .7); s.phu(s.aa(b - 1.4), "#0C0F2C"); s.vai(b, BAT, BAT_BONG); s.may(b, (370, 270, 592, 292), 3.4, .9, MUC, .5, 6)
    for x in (369, 593): c = s.hop(x - 5, 267, x + 5, 295, 3, 0); s.phu(s.aa(c - 1.2), "#0C0F2C"); s.phu(s.aa(c), KIM); s.phu(s.aa(s.hop(x - 2, 272, x + 2, 290, 1.5, 0)), KHOI)
    for i, ma in enumerate(mon):
        x = x0 + i * 52; o = i == cam; d = s.hop(x, y0 - 2 * o, x + 48, y0 + 48, 8, .35); s.phu(s.aa(s.hop(x, y0, x + 48, y0 + 48, 8, .35, 0, 2.4) - 1.4), "#0C0F2C", .7); s.phu(s.aa(d - 1.6), "#0C0F2C"); s.phu(s.aa(d), NGA if o else NAVY, .96, 2.)
        if o: s.phu(s.aa(np.maximum(d, y0 + 42 - s.Y)), CAM); s.vong(d, .8, 2.6, CAM)
        else: s.vong(d, .7, 1.7, "#CFD6F2" if ma else VIEN_NAVY)
        s.may(d, (x + 8, y0 + 8, x + 40, y0 + 40), 4.4, .9, MUC if o else VIEN_NAVY, .5 if o else .8, 6); [s.dinh_tan(x + a, y0 + 6, 1.4) for a in (6, 42)]
        if o: t = s.da_giac([(x + 17, y0 - 14), (x + 31, y0 - 14), (x + 24, y0 - 5)]); s.phu(s.aa(t - 1.6), "#0C0F2C"); s.phu(s.aa(t), CAM)
    m.dan(s); [m.vat(ma, x0 + i * 52 + 24, y0 + 23, 38) for i, ma in enumerate(mon) if ma]

def ban_do(m):
    s = tam(m, 810, 8, 922, 88, 9, dinh=True); g = s.da_giac([(832, 34), (866, 20), (902, 32), (908, 56), (884, 74), (846, 72), (826, 56)]); s.phu(s.aa(g), "#2E3780"); [s.phu(s.aa(s.da_giac(p)), "#6670B8") for p in ([(846, 34), (872, 28), (875, 38), (849, 44)], [(836, 52), (852, 48), (856, 58), (840, 63)], [(884, 52), (894, 50), (898, 58), (888, 64)])]
    t = s.da_giac([(861, 45), (871, 45), (866, 54)]); s.phu(s.aa(t - 1.4), KHOI); s.phu(s.aa(t), CAM); s.phu(s.aa(s.hop(889, 32, 894, 42, 2, 0)), OXY); m.dan(s)
def dung_lai(m): s = tam(m, 754, 8, 802, 56, 12); [s.phu(s.aa(s.hop(x, 22, x + 5, 42, 1.5, 0)), CHU) for x in (770, 781)]; m.dan(s)
def muc_tieu(m): s = tam(m, 44, 53, 196, 79, 8, False); m.dan(s); m.vat(ANH / "ui/huy-hieu-can-sua.webp", 58, 66, 18, False); m.chu(72, 66.5, "Sửa Khoang neo", 14, CHU, 600, "lm")
def nut_viec(m, chu, ma):
    s = T(790, 106, 934, 176, 13); o = (798, 114, 926, 166, 11); d = s.hop(*o, .4); s.phu(s.aa(s.hop(*o, .4, 0, 3) - 1.4), "#0C0F2C", .75); s.phu(s.aa(d - 1.8), "#0C0F2C"); s.phu(s.aa(d), CAM, giay=2.2); s.bong(d, CAM_BONG, 3); s.vong(d, .7, 1.6, "#FFD9B0"); s.may(d, (810, 124, 914, 156), 5, 1, MUC, .5, 6); [s.dinh_tan(x, y, 1.5) for x in (806, 918) for y in (122, 157)]; m.dan(s); m.vat(ma, 828, 140, 38); m.chu(884, 140, chu, 16, MUC, 800)

# ---------------------------------------------------------------- túi đồ mở
def o_vat(s, x, y, tt):
    d = s.hop(x, y, x + 56, y + 56, 8, .3)
    if tt == "chon": s.phu(s.aa(s.hop(x, y, x + 56, y + 56, 8, .3, 0, 2) - 3), KHOI, .8); s.phu(s.aa(d - 2.6), KHOI); s.phu(s.aa(d - 1.6), CAM); s.phu(s.aa(d + 2), NGA, giay=2.); s.phu(s.aa(np.maximum(d + 2, y + 47 - s.Y)), NGA_BONG); return
    s.phu(s.aa(d), "#2C3476" if tt == "co" else "#171C44", giay=1.6); s.luoi(d, .16 if tt == "co" else .5)
    s.phu(s.aa(d) * np.clip(1 - (s.Y - y) / 11, 0, 1), KHOI, .7); s.vong(d, .5, 1.1, VIEN_NAVY, .75 if tt == "co" else .45)      # bóng miệng ngăn
def nhan(m, x1, y1, t):
    """Số lượng: miếng vải nhỏ khâu ở góc ô."""
    r = 9 + 8.6 * len(t); s = T(int(x1 - r - 4), int(y1 - 21), int(x1 + 4), int(y1 + 5), 15); d = s.hop(x1 - r, y1 - 17, x1, y1, 4, 0); s.phu(s.aa(d - 1.3), KHOI); s.phu(s.aa(d), NGA, giay=1.5); m.dan(s); m.chu(x1 - r / 2, y1 - 8.3, t, 14, MUC, 800)
def sao(m, x, y, n): i = Image.open(ANH / "ui/sao-dac.webp").convert("RGBA").resize((16 * K,) * 2, Image.LANCZOS); [m.hinh(i, x + 12 * j, y) for j in range(n)]

def tui(m, mon, chon, kg, tran, tha):
    ty = kg / tran; mau = CAM if ty >= .8 else NGA
    s = T(544, 0, 962, 325, 21)
    for x in (604, 716, 884): d = s.chu_nhat(x - 9, -8, x + 9, 40); s.phu(s.aa(d - 1.6), KHOI); s.vai(d, "#39417F", KHOI, .35); s.phu(s.aa(np.maximum(d, np.abs(np.abs(s.X - x) - 6) - .5)), "#8C98D0", .8)      # quai đeo chạy ra ngoài màn
    o = (560, 27, 937, 317, 24); s.phu(np.clip(1 - (s.hop(*o, 0, 0, 5) + 3) / 13, 0, 1) ** 2, "#05071A", .7); d = s.hop(*o, .5)
    s.phu(s.aa(d - 1.4), KHOI); s.vai(d, BAT, BAT_BONG); s.bong(d, BAT_BONG, 7); s.vong(d, 2.6, 3.4, CAM); s.vong(d, 4.8, 1., MUC); s.vong(d, .4, 1.2, MUC); s.may(d, (585, 40, 912, 294), 9, 1.1, MUC, .5, 7)
    # miệng túi, răng khóa kéo quanh mép
    d = s.hop(571, 46, 757, 232, 11, .2); s.phu(s.aa(d - 5.5), MUC); s.phu(s.aa(d - 4.4), "#4A4F86"); s.may(d - 7, (560, 30, 770, 250), 4.6, 3.4, KIM, 1, 4, .5); s.phu(s.aa(d), "#0D1030"); s.phu(s.aa(d) * np.clip(1 - (s.Y - 46) / 12, 0, 1), "#000008", .7)
    for i in range(9): o_vat(s, 574 + i % 3 * 62, 48 + i // 3 * 62, "chon" if i == chon else "co" if i < len(mon) else "trong")
    # nắp lật lên: dây đai cân
    o = (566, 5, 762, 41, 9); d = s.hop(*o, .4); s.phu(s.aa(s.hop(*o, .4, 0, 3) - 1.2), KHOI, .7); s.phu(s.aa(d - 1.5), KHOI); s.vai(d, NGA, NGA_BONG); s.vong(d, 1.3, 1.6, CAM); s.may(d, (576, 0, 752, 50), 4.4, .9, MUC, .45, 6)
    a, b = 576, 684; r = s.hop(a, 14, b, 32, 4, 0); s.phu(s.aa(r - 1.4), KHOI); s.phu(s.aa(r), "#141838"); x = a + (b - a) * ty; r2 = np.maximum(r, s.X - x); s.phu(s.aa(r2), mau, giay=2.); s.phu(s.aa(np.maximum(r2, np.abs(np.mod(s.X + np.abs(s.Y - 23), 6) - 3) - .7)), CAM_BONG if ty >= .8 else NGA_BONG, .75); s.phu(s.aa(np.maximum(r2, np.abs(np.abs(s.Y - 23) - 7) - .5)), "#FFE3C4", .8)
    for i in range(1, 6): s.phu(s.aa(np.maximum(np.abs(s.X - a - (b - a) * i / 6) - .5, np.maximum(s.Y - 31, 27 - s.Y))), KHOI if i / 6 < ty else VIEN_NAVY, .8)
    c = s.hop(x - 6, 9, x + 6, 37, 3, 0); s.phu(s.aa(c - 1.4), KHOI); s.phu(s.aa(c), KIM); s.phu(s.aa(np.maximum(c, 30 - s.Y)), KIM_BONG); s.phu(s.aa(s.hop(x - 2.2, 14, x + 2.2, 32, 1.4, 0)), KHOI)
    # nắp trước: nút đóng
    o = (573, 243, 755, 301, 13); d = s.hop(*o, .4); s.phu(s.aa(s.hop(*o, .4, 0, 3) - 1.2), KHOI, .6); s.phu(s.aa(d - 1.5), KHOI); s.vai(d, "#2A3170", "#141838", .45); s.vong(d, 1.4, 2., "#CFD6F2"); s.may(d, (586, 240, 742, 304), 5.4, 1, VIEN_NAVY, .9, 7)
    for x in (593, 735): e = s.chu_nhat(x - 5, 238, x + 5, 272); s.phu(s.aa(e - 1.2), KHOI); s.vai(e, CAM, CAM_BONG); c = s.hop(x - 8.5, 262, x + 8.5, 282, 4, 0); s.phu(s.aa(c - 1.3), KHOI); s.phu(s.aa(c), KIM); s.phu(s.aa(np.maximum(c, 277 - s.Y)), KIM_BONG); s.phu(s.aa(s.hop(x - 4, 267, x + 4, 274, 1.6, 0)), KHOI)
    hinh_tui(s, 634, 273, .82, 1)
    # túi hông: món đang chọn
    o = (768, 28, 927, 308, 13); d = s.hop(*o, .4); s.phu(s.aa(s.hop(*o, .4, 0, 3) - 1.2), KHOI, .55); s.phu(s.aa(d - 1.5), KHOI); s.phu(s.aa(d), NGA, giay=2.4); s.bong(d, NGA_BONG, 4); s.may(d, (782, 40, 914, 296), 5, 1, MUC, .4, 7)
    e = s.hop(764, 20, 931, 35, 5, .3); s.phu(s.aa(e - 1.4), KHOI); s.vai(e, CAM, CAM_BONG); s.may(e, (768, 16, 927, 40), 3.6, .9, MUC, .6, 6); [s.dinh_tan(x, 27.5, 2.6) for x in (774, 921)]
    for x, g in ((800, "-"), (892, "+")):
        q = s.hop(x - 24, 191, x + 24, 239, 10, .3); s.phu(s.aa(s.hop(x - 24, 191, x + 24, 239, 10, .3, 0, 2.4) - 1.2), KHOI, .55); s.phu(s.aa(q - 1.2), KHOI); s.phu(s.aa(q), NAVY, giay=1.6); s.vong(q, 1.2, 1.5, VIEN_NAVY); s.may(q, (x - 15, 200, x + 15, 230), 5, .9, VIEN_NAVY, .7, 6); h = s.chu_nhat(x - 8, 213.2, x + 8, 216.8)
        s.phu(s.aa(np.minimum(h, s.chu_nhat(x - 1.8, 207, x + 1.8, 223)) if g == "+" else h), CHU)
    o = (773, 247, 922, 303, 11); d = s.hop(*o, .4); s.phu(s.aa(s.hop(*o, .4, 0, 3) - 1.4), KHOI, .7); s.phu(s.aa(d - 1.6), KHOI); s.phu(s.aa(d), CAM, giay=2.2); s.bong(d, CAM_BONG, 4); s.vong(d, 1., 1.6, "#FFD9B0"); s.may(d, (786, 240, 909, 310), 5.4, 1, MUC, .5, 7)
    g = s.da_giac([(800, 262), (806, 257), (816, 258), (821, 265), (818, 273), (806, 274), (799, 269)]); s.phu(s.aa(g - 1.2), MUC); s.phu(s.aa(g), NGA); s.phu(s.aa(np.maximum(g, 269 - s.Y)), NGA_BONG); s.phu(s.aa(np.minimum(*(s.doan([(803, y), (810, y + 5), (817, y)]) for y in (280, 288))) - 1.7), MUC); m.dan(s)      # nút Thả: món rơi khỏi túi
    for i, (ma, n, them) in enumerate(mon):
        x, y = 574 + i % 3 * 62, 48 + i // 3 * 62; m.vat(ma, x + 28, y + 26, 49 if i == chon else 46)
        if n > 1: nhan(m, x + 57, y + 57, str(n))
        if them == "can": m.vat(ANH / "ui/huy-hieu-can-sua.webp", x + 8, y + 8, 21, False)
        if isinstance(them, int): sao(m, x - 3, y - 3, them)
    m.chu(753, 23, f"{kg:g}/{tran}".replace(".", ","), 14, MUC, 800, "rm"); m.chu(686, 273, "Đóng", 16, CHU, 700)
    ma, n, _ = mon[chon]; m.vat(ma, 847, 119, 74); nhan(m, 908, 156, f"x{n}")
    for i, t in enumerate(TEN): m.chu(847, 52 + 18 * i, t, 15, MUC, 800)
    m.chu(847, 175, f"Còn {tran - kg:.1f} kg trống".replace(".", ","), 14, MUC, 600); m.chu(846, 215.5, str(tha), 24, MUC, 800); m.chu(868, 275, "Thả", 20, MUC, 800)
TEN = ("Quặng sắt", "thiên thạch")
DO = [("RES-103", 5, None), ("RES-105", 6, None), ("RES-101", 8, "can"), ("LIV-112", 1, 2), ("ENG-101", 1, None), ("RES-104", 6, None), ("RES-102", 3, None), ("RES-106", 4, None)]
KG = 1.2 * 5 + 6 + .5 * 8 + 1.8 + 5 + .3 * 6 + .4 * 3 + .5 * 4; assert abs(KG - 27.8) < 1e-9 and TEN      # cân từng món theo ItemDefinition.csv

if __name__ == "__main__":
    ra = pathlib.Path(sys.argv[1]); ra.mkdir(parents=True, exist_ok=True)
    a = nen(ra); b = Man(a.a.copy())
    oxy(a, 212, 330); muc_tieu(a); can(a, 92, 237, 26, -20, True); tui(a, DO, 0, 27.8, 30, 2)
    oxy(b, 287, 330); muc_tieu(b); ban_do(b); dung_lai(b); can(b, 92, 237, 26, -20, True); can(b, 870, 237, ngam=True); nut_hanh(b, 789, 202, "Phanh", h_phanh); nut_hanh(b, 781, 274, "Dash", h_dash); nut_tui(b, 708, 271, 19.4, 30); dai_dung_cu(b, ("TOL-601", "TOL-604", "TOL-602", "TOL-606"), 1); nut_viec(b, "Khoan", "TOL-604")
    for t, m in (("tui-mo", a), ("hud-bay", b)): i = m.a.convert("RGB"); i.save(ra / f"{t}-x3.jpg", quality=92, subsampling=0); i.resize((W, H), Image.LANCZOS).save(ra / f"{t}.png")
