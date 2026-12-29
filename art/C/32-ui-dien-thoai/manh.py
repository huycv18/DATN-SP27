"""Mảnh giao diện điện thoại (GD-154, ART-88): khung co giãn, nút, ô, cần, bình Oxy, hình nét. Vẽ bằng code, không sinh ảnh, hàm vẽ lấy từ 18-ui/ve.py.
python -B -X utf8 manh.py   -> greybox-web/anh/ui/dt-*.webp nét gấp 2, khai-bao-dt.json (px màn thật). Đơn vị vẽ là px màn thật."""
import sys, pathlib, json
D = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(D.parent / "18-ui"))
import numpy as np, ve
from PIL import Image
from ve import *
K = ve.S = 2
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

def hinh_tui(s, x, y, k, muc, sang=NGA, toi="#39417F"):
    """Ba lô như icon túi đang có: quai, nắp, khóa cài. muc 0 tới 1: phần đã đầy tính từ đáy. Trả về hộp bao."""
    o = lambda a, b, c, e, r, run=0: s.hop(x + a * k, y + b * k, x + c * k, y + e * k, r * k, run)
    quai = np.abs(o(-5, -19, 5, -9, 4)) - 1.3 * k; than = o(-13, -14, 13, 16, 8); ben = np.minimum(o(-17, 0, -10, 13, 3), o(10, 0, 17, 13, 3)); ca = np.minimum(np.minimum(quai, than), ben)
    s.phu(s.aa(ca - 2.2), KHOI); s.phu(s.aa(ca), toi); moc = y + (16 - 30 * muc) * k; s.phu(s.aa(np.maximum(ca, moc - s.Y)), sang, giay=2.)
    s.phu(s.aa(np.maximum(np.maximum(np.minimum(than, ben), moc - s.Y), y + 12 * k - s.Y)), NGA_BONG if sang == NGA else CAM_BONG)
    s.phu(s.aa(np.abs(ben) - .55 * k) * s.aa(-than - .2), KHOI); s.phu(s.aa(np.abs(than) - .6 * k), KHOI); s.phu(s.aa(np.maximum(than, np.abs(s.Y - (y - 1 * k)) - .7 * k)), KHOI)      # mép nắp
    dai = s.chu_nhat(x - 2.4 * k, y - 13 * k, x + 2.4 * k, y + 5 * k); s.phu(s.aa(dai - .6), KHOI); s.phu(s.aa(dai), CAM); kh = o(-4.4, 0, 4.4, 6.4, 1.4); s.phu(s.aa(kh - .7), KHOI); s.phu(s.aa(kh), KIM); s.phu(s.aa(o(-1.8, 2, 1.8, 4.6, .6)), KHOI)

def moc(s, x, y, h, r, day): return s.doan([(x - h * r, y - r), (x, y), (x - h * r, y + r)]) - day / 2      # một mũi, h là hướng
def h_dash(s, x, y):
    d = np.minimum(moc(s, x + 5, y, 1, 8, 4.4), moc(s, x + 15, y, 1, 8, 4.4)); g = np.min([s.doan([(x - a, y + b), (x - 5 - (b == 0) * -3, y + b)]) - 1.1 for a, b in ((16, -7), (19, 0), (16, 7))], 0); s.phu(s.aa(d - 1.5), KHOI); s.phu(s.aa(d), CAM); s.phu(s.aa(g), NGA)
def h_phanh(s, x, y):
    d = np.minimum(moc(s, x - 8, y, 1, 7.5, 4.4), moc(s, x + 8, y, -1, 7.5, 4.4)); g = np.minimum(s.chu_nhat(x - 3.6, y - 9, x - 1.2, y + 9), s.chu_nhat(x + 1.2, y - 9, x + 3.6, y + 9)); s.phu(s.aa(d - 1.5), KHOI); s.phu(s.aa(d), CAM); s.phu(s.aa(g - 1.2), KHOI); s.phu(s.aa(g), NGA)


# ---------------------------------------------------------------- khai báo
BO = []; L = 5      # L: lề chứa viền và bóng ngoài hộp
def mon(ten, **k): return lambda f: BO.append((ten, f, k)) or f
def khung(ten, g, tran=L, nho=None, **k):
    """Khung co giãn. f(s, d, x0, y0, x1, y1) vẽ lên tờ có lòng 64 px, đúng một nhịp lát. g: bề dày góc tính từ mép hộp."""
    t = [tran] * 4 if isinstance(tran, int) else tran; g4 = [g] * 4 if isinstance(g, int) else g
    def bao(f):
        def ve_():
            w, h = t[3] + g4[3] + 64 + g4[1] + t[1], t[0] + g4[0] + 64 + g4[2] + t[2]; s = T(0, 0, w, h, k.get("mam", 21)); f(s, t[3], t[0], w - t[1], h - t[2]); return s
        BO.append((ten, ve_, dict(loai="khung", goc=g4, tran=t, nho=nho or [g4[1] + g4[3], g4[0] + g4[2]], **{a: b for a, b in k.items() if a != "mam"}))); return f
    return bao
def bong(s, o, r, dy, noi=1.2, a=.6, run=.4): s.phu(s.aa(s.hop(*o, r, run, 0, dy) - noi), KHOI, a)

# ---------------------------------------------------------------- khung túi, dùng lại cho Kho, Đã về trạm, Xưởng, Shop
@khung("dt-khung-bat", 28, dung="thân túi: vải bạt viền cam, khung ngoài của cả bảng", chu=MUC)
def _(s, *o): bong(s, o, 22, 2.5, 1.4); d = s.hop(*o, 22, .5); s.phu(s.aa(d - 1.4), KHOI); s.vai(d, BAT, BAT_BONG); s.bong(d, BAT_BONG, 6); s.vong(d, 2.6, 3.4, CAM); s.vong(d, 4.8, 1., MUC); s.vong(d, .4, 1.2, MUC); s.may(d, (o[0] + 25, o[1] + 25, o[2] - 25, o[3] - 25), 9, 1.1, MUC, .5, 8)
@khung("dt-khung-ngan", 14, tran=7, dung="miệng ngăn có răng khóa kéo: vùng chứa lưới ô hoặc danh sách", chu=CHU)
def _(s, *o): d = s.hop(*o, 11, .2); s.phu(s.aa(d - 5.5), MUC); s.phu(s.aa(d - 4.4), "#4A4F86"); s.may(d - 7, (-99, -99, 999, 999), 4.6, 3.4, KIM, 1, 4, .5); s.phu(s.aa(d), "#0D1030"); s.phu(s.aa(d) * np.clip(1 - (s.Y - o[1]) / 12, 0, 1), "#000008", .7)
@khung("dt-khung-hong", [22, 18, 18, 18], tran=[7, 7, 5, 7], dung="túi hông trắng ngà có nẹp cam: chi tiết món, chữ tối", chu=MUC)
def _(s, *o):
    bong(s, o, 13, 3, a=.55); d = s.hop(*o, 13, .4); s.phu(s.aa(d - 1.5), KHOI); s.phu(s.aa(d), NGA, giay=2.4); s.bong(d, NGA_BONG, 4); s.may(d, (o[0] + 16, o[1] + 16, o[2] - 16, o[3] - 16), 5, 1, MUC, .4, 8)
    e = s.hop(o[0] - 4, o[1] - 4, o[2] + 4, o[1] + 12, 5, .3); s.phu(s.aa(e - 1.4), KHOI); s.vai(e, CAM, CAM_BONG); s.may(e, (o[0] + 12, -99, o[2] - 12, 99), 3.6, .9, MUC, .6, 8); [s.dinh_tan(x, o[1] + 4, 2.6) for x in (o[0] + 7, o[2] - 7)]
@khung("dt-khung-nap", 16, dung="nắp vải trắng viền cam: đầu bảng, tên màn, dây đai cân", chu=MUC)
def _(s, *o): bong(s, o, 9, 3, a=.7); d = s.hop(*o, 9, .4); s.phu(s.aa(d - 1.5), KHOI); s.vai(d, NGA, NGA_BONG); s.vong(d, 1.3, 1.6, CAM); s.may(d, (o[0] + 13, o[1] + 13, o[2] - 13, o[3] - 13), 4.4, .9, MUC, .45, 8)
def tam(s, o, r, may, sang="#CFD6F2", y1=None, nen=NAVY, chi=VIEN_NAVY):
    d = s.hop(o[0] + 1, o[1] + 1, o[2] - 1, o[3] - 1, r, .35); s.phu(s.aa(s.hop(o[0] + 1, o[1] + 1, o[2] - 1, o[3] - 1, r, .35, 0, 2) - 1.4), "#0C0F2C", .6); s.phu(s.aa(d - 1.6), "#0C0F2C", .95); s.phu(s.aa(d), nen, .92, 1.4); s.vong(d, .8, 1.8, sang)
    if may: s.may(d, (o[0] + r, o[1] + r, o[2] - r, y1 or o[3] - r), 4.6, .9, chi, .75 * (s.Y < (y1 or 999)), 8)
    return d
khung("dt-tam", 14, dung="tấm nền HUD có chỉ khâu: Tạm dừng, bản đồ nhỏ, cảnh báo", chu=CHU)(lambda s, *o: tam(s, o, 11, True))
khung("dt-tam-tron", 12, dung="tấm nền HUD trơn cho dòng chữ thấp: mục tiêu", chu=CHU)(lambda s, *o: tam(s, o, 8, False))

# ---------------------------------------------------------------- nút
def nut(s, o, tt):
    if tt == "bam": o = (o[0], o[1] + 2, o[2], o[3] + 2)
    else: bong(s, o, 11, 3, 1.4, .7)
    d = s.hop(*o, 11, .4); s.phu(s.aa(d - 1.6), KHOI)
    if tt == "khoa": s.phu(s.aa(d), "#8F8CA6", giay=2.2); u = np.mod(s.X + s.Y, 16); s.phu(s.aa(np.maximum(d, (np.abs(u - 8) - 2.6) * .707)), "#7A7792", .8); s.vong(d, 1., 1.6, "#C3C0D2")
    else: s.phu(s.aa(d), CAM if tt == "thuong" else "#E86418", giay=2.2); s.bong(d, CAM_BONG, 3.5 if tt == "thuong" else 0); s.vong(d, 1., 1.6, "#FFD9B0" if tt == "thuong" else CAM_BONG)
    s.may(d, (o[0] + 14, o[1] + 14, o[2] - 14, o[3] - 14), 5.2, 1, MUC, .5, 8); [s.dinh_tan(x, y, 1.6) for x in (o[0] + 7.5, o[2] - 7.5) for y in (o[1] + 7.5, o[3] - 7.5)]
for tt, dg in (("thuong", "nút cam: Thả và mọi nút ngữ cảnh"), ("bam", "đang chạm, chữ và hình dời xuống 2 px"), ("khoa", "không bấm được, kèm lý do")): khung(f"dt-nut-{tt}", 17, dung=dg, chu=MUC)(lambda s, *o, tt=tt: nut(s, o, tt))
def vai_cham(s, o, bam):
    if bam: o = (o[0], o[1] + 2, o[2], o[3] + 2)
    else: bong(s, o, 12, 3)
    d = s.hop(*o, 12, .4); s.phu(s.aa(d - 1.5), KHOI); s.vai(d, "#232A62" if bam else "#2A3170", "#141838", .45); s.vong(d, 1.4, 2., "#CFD6F2"); s.may(d, (o[0] + 14, o[1] + 14, o[2] - 14, o[3] - 14), 5.4, 1, VIEN_NAVY, .9, 8)
khung("dt-nut-vai-thuong", 17, dung="nút phụ vải chàm: Đóng", chu=CHU)(lambda s, *o: vai_cham(s, o, False)); khung("dt-nut-vai-bam", 17, dung="nút phụ đang chạm", chu=CHU)(lambda s, *o: vai_cham(s, o, True))
@khung("dt-the-chon", 17, dung="thẻ đang chọn (Tất cả, Chế): vải trắng ngà viền cam, lún 2 px như nút đang chạm", chu=MUC)
def _(s, *o): o = (o[0], o[1] + 2, o[2], o[3] + 2); d = s.hop(*o, 12, .4); s.phu(s.aa(d - 1.5), KHOI); s.vai(d, NGA, NGA_BONG); s.vong(d, 2.4, 3.6, CAM); s.vong(d, 4.7, 1., MUC); s.may(d, (o[0] + 15, o[1] + 15, o[2] - 15, o[3] - 15), 8, 1, MUC, .5, 8)
def ngang(s, o, chon):
    """Thẻ ngang cao 56 của Shop, Xưởng: chỉ khâu ở hai cạnh bên thôi, để tên hai dòng không chạm chỉ."""
    if chon: o = (o[0], o[1] + 2, o[2], o[3] + 2)
    else: bong(s, o, 9, 3, a=.7)
    d = s.hop(*o, 10, .4); s.phu(s.aa(d - 1.5), KHOI); s.vai(d, NGA, NGA_BONG); s.vong(d, 2. if chon else 1.3, 3. if chon else 1.6, CAM); chon and s.vong(d, 3.9, .9, MUC); s.may(d, (-99, o[1] + 14, 999, o[3] - 14), 6 if chon else 4.4, .9, MUC, .45 * ((s.Y > o[1] + 14) & (s.Y < o[3] - 14)), 8)
khung("dt-the-ngang", 16, dung="thẻ ngang cao 56 ở Shop, Xưởng", chu=MUC)(lambda s, *o: ngang(s, o, False)); khung("dt-the-ngang-chon", 16, dung="thẻ ngang đang chọn, lún 2 px", chu=MUC)(lambda s, *o: ngang(s, o, True))
def nut_so(g, khoa):
    s = T(-L, -L, 48 + L, 48 + L, 5); o = (0, 0, 48, 48); bong(s, o, 10, 2.4, a=.55, run=.3); q = s.hop(*o, 10, .3); s.phu(s.aa(q - 1.2), KHOI); s.phu(s.aa(q), "#8F8CA6" if khoa else NAVY, giay=1.6); s.vong(q, 1.2, 1.5, "#C3C0D2" if khoa else VIEN_NAVY); s.may(q, (9, 9, 39, 39), 5, .9, MUC if khoa else VIEN_NAVY, .5 if khoa else .7, 6)
    h = s.chu_nhat(16, 22.2, 32, 25.8); s.phu(s.aa(np.minimum(h, s.chu_nhat(22.2, 16, 25.8, 32)) if g == "cong" else h), "#55536E" if khoa else CHU); return s
for g in ("tru", "cong"): [mon(f"dt-{g}-{t}", hop=[48, 48], tran=[L] * 4, dung=f"nút {'trừ' if g == 'tru' else 'cộng'} {'khi hết mức' if t == 'khoa' else ''}".strip())(lambda g=g, t=t: nut_so(g, t == "khoa")) for t in ("thuong", "khoa")]

# ---------------------------------------------------------------- ô vật phẩm, nhãn, dấu
def o_vat(tt):
    s = T(-L, -L, 56 + L, 56 + L, 21); o = (0, 0, 56, 56); d = s.hop(*o, 8, .3)
    if tt == "chon": s.phu(s.aa(s.hop(*o, 8, .3, 0, 2) - 3), KHOI, .8); s.phu(s.aa(d - 2.6), KHOI); s.phu(s.aa(d - 1.6), CAM); s.phu(s.aa(d + 2), NGA, giay=2.); s.phu(s.aa(np.maximum(d + 2, 47 - s.Y)), NGA_BONG); return s
    s.phu(s.aa(d), "#2C3476" if tt == "co" else "#171C44", giay=1.6); s.luoi(d, .16 if tt == "co" else .5); s.phu(s.aa(d) * np.clip(1 - s.Y / 11, 0, 1), KHOI, .7); s.vong(d, .5, 1.1, VIEN_NAVY, .75 if tt == "co" else .45); return s
for tt, dg in (("co", "ô có món"), ("chon", "ô đang chọn"), ("trong", "ô trống, lưới")): mon(f"dt-o-{tt}", hop=[56, 56], tran=[L] * 4, icon=46, dung=dg)(lambda tt=tt: o_vat(tt))
@khung("dt-nhan", 6, tran=2, nho=[17, 17], dung="nhãn số lượng ở góc ô, cao 17", chu=MUC)
def _(s, *o): d = s.hop(*o, 4, 0); s.phu(s.aa(d - 1.3), KHOI); s.phu(s.aa(d), NGA, giay=1.5)
@mon("dt-chet", hop=[18, 18], dung="dấu mẫu chết, góc trên trái của ô")
def _(): s = T(0, 0, 18, 18); q = np.hypot(s.X - 9, s.Y - 9); s.phu(s.aa(q - 8.7), KHOI); s.phu(s.aa(q - 7.5), "#8F8CA6"); s.phu(s.aa(np.minimum(s.doan([(6, 6), (12, 12)]), s.doan([(12, 6), (6, 12)])) - 1.4), KHOI); return s
@mon("dt-day", hop=[18, 17], dung="dấu tam giác khi túi đầy hẳn")
def _(): s = T(0, 0, 18, 17); d = s.da_giac([(9, 2.6), (15.6, 14), (2.4, 14)]); s.phu(s.aa(d - 2), KHOI); s.phu(s.aa(d), CANH); return s

# ---------------------------------------------------------------- dây đai cân, cao 18
@khung("dt-dai-ranh", [9, 7, 9, 7], tran=2, nho=[24, 18], dung="rãnh dây đai, cao 18")
def _(s, *o): r = s.hop(*o, 4, 0); s.phu(s.aa(r - 1.4), KHOI); s.phu(s.aa(r), "#141838")
def dai(tt):
    s = T(0, 0, 48, 18); a, b = {"nga": (NGA, NGA_BONG), "cam": (CAM, CAM_BONG), "day": (CANH, KHOI)}[tt]; s.phu(np.ones(s.X.shape), a, giay=2.); v = np.abs(s.Y - 9)
    if tt == "day": s.phu(s.aa((np.abs(np.mod(s.X + s.Y, 12) - 6) - 3) * .707), b)
    else: s.phu(s.aa(np.abs(np.mod(s.X + v, 6) - 3) - .7), b, .75); s.phu(s.aa(np.abs(v - 7) - .5), "#FFE3C4" if tt == "cam" else "#FFFFFF", .8)
    return s
for tt, dg in (("nga", "dưới 80%"), ("cam", "từ 80%"), ("day", "đầy hẳn")): mon(f"dt-dai-{tt}", loai="lat", hop=[48, 18], dung=f"ruột dây đai {dg}, lặp ngang, cắt theo kg")(lambda tt=tt: dai(tt))
@mon("dt-dai-khoa", hop=[12, 28], tran=[2] * 4, dung="khóa trượt, tâm ở đúng mức kg")
def _(): s = T(-2, -2, 14, 30); c = s.hop(0, 0, 12, 28, 3, 0); s.phu(s.aa(c - 1.4), KHOI); s.phu(s.aa(c), KIM); s.phu(s.aa(np.maximum(c, 21 - s.Y)), KIM_BONG); s.phu(s.aa(s.hop(3.8, 5, 8.2, 23, 1.4, 0)), KHOI); return s

# ---------------------------------------------------------------- trang trí túi
@mon("dt-quai", hop=[18, 30], dung="quai đeo, chạy từ mép trên màn xuống sau nắp")
def _(): s = T(0, 0, 18, 30); d = np.abs(s.X - 9) - 7.4; s.phu(s.aa(d - 1.4), KHOI); s.vai(d, "#39417F", KHOI, .35); s.phu(s.aa(np.maximum(d, np.abs(np.abs(s.X - 9) - 5.4) - .5)), VIEN_NAVY, .8); return s
@mon("dt-khoa-cai", hop=[20, 47], dung="dây cam và khóa cài trên nút Đóng")
def _():
    s = T(0, 0, 20, 47); e = s.chu_nhat(5, 1.4, 15, 36); s.phu(s.aa(e - 1.2), KHOI); s.vai(e, CAM, CAM_BONG); c = s.hop(1.6, 25, 18.4, 45, 4, 0); s.phu(s.aa(c - 1.3), KHOI); s.phu(s.aa(c), KIM); s.phu(s.aa(np.maximum(c, 40 - s.Y)), KIM_BONG); s.phu(s.aa(s.hop(6, 30, 14, 37, 1.6, 0)), KHOI); return s

# ---------------------------------------------------------------- HUD: bình Oxy 208 x 41, lòng khí 140 x 8
def oxy(muc):
    s = T(-3, -3, 209, 47, 5); o = (12, 0, 206, 41); d = s.hop(*o, 17, .35); v = np.minimum(s.hop(1, 13, 8, 28, 3, 0), s.chu_nhat(7, 17, 14, 24)); vo = NGUY if muc == "nguy" else NGA
    s.phu(s.aa(v - 1.4), "#0C0F2C"); s.phu(s.aa(v), CAM); s.phu(s.aa(np.maximum(v, 22 - s.Y)), CAM_BONG); s.phu(s.aa(s.hop(*o, 17, .35, 0, 2) - 1.6), "#0C0F2C", .7); s.phu(s.aa(d - 1.6), "#0C0F2C"); s.phu(s.aa(d), NAVY, .96, 1.4)
    cap = np.maximum(d, np.minimum(s.X - 31, 195 - s.X)); s.phu(s.aa(cap), vo, giay=2.); s.phu(s.aa(np.maximum(cap, 34 - s.Y)), "#C24A5A" if muc == "nguy" else NGA_BONG)
    if muc == "nguy": s.phu(s.aa(np.maximum(cap, (np.abs(np.mod(s.X + s.Y, 8) - 4) - 2) * .707)), KHOI)
    for x in (34, 192): s.phu(s.aa(np.maximum(d, np.abs(s.X - x) - 2.6)), CAM); [s.phu(s.aa(np.maximum(d, np.abs(s.X - x - k * 3.2) - .6)), MUC) for k in (-1, 1)]
    s.vong(d, 0, 2., vo); s.vong(d, -1.3, 1., "#0C0F2C"); [s.dinh_tan(22, y, 1.6) for y in (10, 31)]; s.phu(s.aa(s.chu_nhat(42, 23, 185, 34)), "#090B1E")
    for i in range(20): s.phu(s.aa(s.chu_nhat(44 + i * 7, 24.6, 49.2 + i * 7, 32.6)), "#1C2352")
    return s
def khi(muc):
    s = T(0, 0, 140, 8)
    for i in range(20):
        o = s.chu_nhat(i * 7, 0, i * 7 + 5.2, 8)
        if muc == "nguy": s.phu(s.aa(s.da_giac([(i * 7, 0), (i * 7 + 5.2, 0), (i * 7 + 3.6, 8), (i * 7, 8)])), NGUY); continue
        s.phu(s.aa(o), OXY); s.phu(s.aa(np.maximum(o, 4.8 - s.Y)), "#36B4CF"); s.phu(s.aa(np.maximum(o, np.abs(s.Y - 1.4) - .5)), "#D8FAFF")
        if muc == "thap": s.phu(s.aa(np.maximum(o + 1, (np.abs(np.mod(s.X + s.Y, 3.5) - 1.75) - .8) * .707)), NAVY, .85)
    return s
for m, dg in (("du", "thường"), ("nguy", "10% trở xuống")): mon(f"dt-oxy-vo-{m}", hop=[206, 41], tran=[3, 3, 3, 3], long=[44, 24.6, 140, 8], dung=f"vỏ bình, {dg}. Số ở x 44, y 19 (chân chữ)")(lambda m=m: oxy(m))
for m, dg in (("du", "trên 50%"), ("thap", "50% trở xuống"), ("nguy", "10% trở xuống")): mon(f"dt-oxy-khi-{m}", hop=[140, 8], dung=f"khí, {dg}. Cắt bề rộng theo bội 7 px, làm tròn lên")(lambda m=m: khi(m))

# ---------------------------------------------------------------- HUD: túi, Phanh, Dash
def nut_tui(day): s = T(-L, -L, 60 + L, 60 + L, 3); tam(s, (0, 0, 60, 60), 13, False, CANH if day else "#CFD6F2"); s.phu(s.aa(s.hop(4, 4, 56, 41, 8, 0)), "#0D1030", .8); return s
for t, dg in (("thuong", "nút túi"), ("day", "nút túi khi đầy hẳn, viền vàng")): mon(f"dt-nut-tui-{t}", hop=[60, 60], tran=[L] * 4, long=[4, 4, 52, 37], dung=dg)(lambda t=t: nut_tui(t == "day"))
@mon("dt-ba-lo", hop=[36, 40], dung="hình túi, đặt trên dải mức đầy và trên nút Đóng")
def _(): s = T(-18, -21, 18, 19, 3); hinh_tui(s, 0, 0, .86, 1); return s
@mon("dt-ba-lo-rong", hop=[76, 84], dung="hình túi rỗng cho lúc chưa có gì")
def _(): s = T(-38, -44, 38, 40, 3); hinh_tui(s, 0, 0, 2, 0, toi="#CFC9DC"); return s
def nut_hanh(h, khoa):
    s = T(-L, -L, 64 + L, 56 + L, 3); tam(s, (0, 0, 64, 56), 13, True, "#8F8CA6" if khoa else NGA, 32); h(s, 32, 19)
    if khoa: s.c[(s.c[..., 0] - s.c[..., 2] > 60) | (s.c.min(2) > 200) & (np.hypot(s.X - 32, s.Y - 19) < 22)] = rgb("#8F8CA6"); s.phu(s.aa(s.doan([(18, 31), (46, 7)]) - 2.6), KHOI); s.phu(s.aa(s.doan([(18, 31), (46, 7)]) - 1.3), NGA)
    return s
mon("dt-phanh", hop=[64, 56], tran=[L] * 4, dung="Phanh, chữ cỡ 14 ở tâm (32; 41,5)")(lambda: nut_hanh(h_phanh, False)); mon("dt-dash", hop=[64, 56], tran=[L] * 4, dung="Dash, chữ như trên")(lambda: nut_hanh(h_dash, False)); mon("dt-dash-khoa", hop=[64, 56], tran=[L] * 4, dung="Dash khi không đủ Oxy")(lambda: nut_hanh(h_dash, True))
def nut_chay(bat):
    """Chạy trong trạm (GD-161): dáng người nghiêng tới, tay chân sải, vệt gió sau lưng."""
    s = T(-L, -L, 64 + L, 56 + L, 3); tam(s, (0, 0, 64, 56), 13, True, NGA, 32, *((CAM, MUC) if bat else ())); q = lambda r, *p: s.doan([(34 + a, 18.5 + b) for a, b in p]) - r
    d = np.min([np.hypot(s.X - 39.5, s.Y - 8.6) - 3.5, q(3., (2.4, -3.6), (-1, 3)), q(1.7, (2.6, -4), (6.6, .2), (11, -2.2)), q(1.7, (1.6, -4.6), (-4.6, -4.4), (-7, .4)), q(2.1, (-.6, 3), (5.6, 5), (4.6, 11.4)), q(2.1, (-1.4, 3), (-4, 8.6), (-10.4, 8.4))], 0)
    s.phu(s.aa(np.min([q(1.1, (-19, -6), (-11, -6)), q(1.1, (-22, 0), (-12, 0)), q(1.1, (-20, 6), (-11, 6))], 0)), MUC if bat else CAM); s.phu(s.aa(d - 1.5), KHOI); s.phu(s.aa(d), NGA); return s
for t, dg in (("tat", "Chạy đang tắt, chữ màu sáng như Dash"), ("bat", "Chạy đang bật, chữ màu mực")): mon(f"dt-chay-{t}", hop=[64, 56], tran=[L] * 4, dung=dg, chu=MUC if t == "bat" else CHU)(lambda t=t: nut_chay(t == "bat"))

# ---------------------------------------------------------------- hai cần
def de(giu):
    s = T(-66, -66, 66, 66, 9); q = np.hypot(s.X, s.Y); g = np.arctan2(s.Y, s.X); mo_ = 1 if giu else .5
    if giu: s.phu(np.exp(-np.maximum(0, q - 54) / 4) * (q > 50) * np.clip(65.5 - q, 0, 1), CAM_SANG, .8)
    s.phu(s.aa(q - 45), NAVY, .62); vo = np.maximum(q - 56, 45.6 - q); s.phu(s.aa(vo), NGA, giay=2.2); s.phu(s.aa(vo) * s.aa(-(q - 3 * (np.sin(g) + .55 * np.cos(g)) - 51.5)), NGA_BONG); s.phu(s.aa(np.maximum(np.abs(q - 50.8) - .6, (np.abs(np.mod(g * 48 / np.pi, 2) - 1) - .56) * 3.3)), MUC, .55)
    if giu: s.phu(s.aa(np.abs(q - 45.8) - 1.2), CAM)
    for i in range(4): a = i * np.pi / 2; c, e = np.cos(a), np.sin(a); s.phu(s.aa(s.da_giac([(39 * c, 39 * e), (33 * c - 5 * e, 33 * e + 5 * c), (33 * c + 5 * e, 33 * e - 5 * c)])), CHU, .85)
    s.a *= mo_; [s.phu(s.aa(np.abs(q - r) - .9), "#0C0F2C") for r in (56.9, 44.6)]; return s
def num(ngam, giu):
    s = T(-28, -28, 28, 30, 9); n = np.hypot(s.X, s.Y); s.phu(s.aa(np.hypot(s.X, s.Y - 3) - 25), "#0C0F2C", .8); s.phu(s.aa(n - 25.5), "#0C0F2C"); s.phu(s.aa(n - 24), CAM if giu else KIM); s.phu(s.aa(n - 20.4), KHOI); s.phu(s.aa(n - 19.4), "#343C80" if giu else NAVY_SANG, giay=1.6)
    p = 5; s.phu(s.aa(np.hypot(np.mod(s.X + p / 2, p) - p / 2, np.mod(s.Y + p / 2, p) - p / 2) - 1.) * s.aa(n - 16), KHOI, .55)
    if ngam: e = np.minimum(np.abs(n - 8) - .9, np.maximum(np.minimum(np.abs(s.X), np.abs(s.Y)) - .9, np.maximum(n - 13, 5 - n)))
    else: e = np.min([moc(s, 12, 0, 1, 4, 2), moc(s, -12, 0, -1, 4, 2), s.doan([(-4, -8), (0, -12), (4, -8)]) - 1, s.doan([(-4, 8), (0, 12), (4, 8)]) - 1], 0)
    s.phu(s.aa(e - 1), KHOI); s.phu(s.aa(e), CHU); s.a *= 1 if giu else .6; return s
for g in ("nghi", "giu"):
    mon(f"dt-de-{g}", hop=[112, 112], tran=[10] * 4, dung="đế cần " + ("lúc nghỉ, đã mờ sẵn, không đặt opacity" if g == "nghi" else "lúc giữ, sáng viền"))(lambda g=g: de(g == "giu"))
    for n in ("bay", "ngam"): mon(f"dt-num-{n}-{g}", hop=[48, 48], tran=[4, 4, 6, 4], dung=f"núm cần {'trái' if n == 'bay' else 'phải'}")(lambda n=n, g=g: num(n == "ngam", g == "giu"))

# ---------------------------------------------------------------- đai dụng cụ: bốn ô 48, hở 4
@mon("dt-dai-lung", hop=[236, 32], dung="đai lưng sau bốn ô, tâm trùng tâm hàng ô")
def _():
    s = T(-118, -16, 118, 16, 7); o = (-115, -11, 115, 11); b = s.hop(*o, 4, .3); s.phu(s.aa(s.hop(*o, 4, .3, 0, 2) - 1.4), "#0C0F2C", .7); s.phu(s.aa(b - 1.4), "#0C0F2C"); s.vai(b, BAT, BAT_BONG); s.may(b, (-111, -99, 111, 99), 3.4, .9, MUC, .5, 6)
    for x in (-111.6, 111.6): c = s.hop(x - 5, -14, x + 5, 14, 3, 0); s.phu(s.aa(c - 1.2), "#0C0F2C"); s.phu(s.aa(c), KIM); s.phu(s.aa(s.hop(x - 2, -9, x + 2, 9, 1.5, 0)), KHOI)
    return s
def dung_cu(tt):
    s = T(-4, -17, 52, 54, 7); c = tt == "cam"; o = (0, -2 * c, 48, 48); d = s.hop(*o, 8, .35)
    if tt == "trong": s.phu(s.aa(d), NAVY, .8); s.may(d, (-99, -99, 99, 99), 1.2, 3.6, "#0C0F2C", .9, 8, .72); s.may(d, (-99, -99, 99, 99), 1.2, 1.8, "#A9B4E6", 1, 8, .58); return s
    s.phu(s.aa(s.hop(0, 0, 48, 48, 8, .35, 0, 2.4) - 1.4), "#0C0F2C", .7); s.phu(s.aa(d - 1.6), "#0C0F2C"); s.phu(s.aa(d), NGA if c else NAVY, .96, 2.)
    if c: s.phu(s.aa(np.maximum(d, 42 - s.Y)), CAM); s.vong(d, .8, 2.6, CAM); t = s.da_giac([(17, -14), (31, -14), (24, -5)]); s.phu(s.aa(t - 1.6), "#0C0F2C"); s.phu(s.aa(t), CAM)
    else: s.vong(d, .7, 1.7, "#CFD6F2")
    s.may(d, (8, 8, 40, 40), 4.4, .9, MUC if c else VIEN_NAVY, .5 if c else .8, 6); [s.dinh_tan(a, 6, 1.4) for a in (6, 42)]; return s
for tt, dg in (("thuong", "ô dụng cụ"), ("cam", "ô đang cầm"), ("trong", "ô chưa có gì")): mon(f"dt-dc-{tt}", hop=[48, 48], tran=[17, 4, 6, 4], icon=38, dung=dg)(lambda tt=tt: dung_cu(tt))

# ---------------------------------------------------------------- hình nét trên nút cam, cỡ 30
def net(f):
    """Hình trắng ngà viền mực: f trả về (khối sáng, nét mực)."""
    def v(): s = T(-15, -15, 15, 15, 3); a, b = f(s); s.phu(s.aa(a - 1.5), MUC); s.phu(s.aa(a), NGA); (b is not None) and s.phu(s.aa(b), MUC); return s
    return v
CUC = [(-9, -9), (-3, -13), (6, -12), (10, -6), (7, 1), (-4, 2), (-11, -3)]; duoi = lambda s, h, y0: np.minimum(*(s.doan([(-6, y - 2.4 * h), (0, y + 2.4 * h), (6, y - 2.4 * h)]) for y in y0)) - 1.6
HINH = {"tha": ("Thả, Đặt, Cất", lambda s: (s.da_giac(CUC), duoi(s, 1, (6.4, 12.2)))), "nhat": ("Nhặt, Lấy, Nhận việc", lambda s: (s.da_giac([(x, -y) for x, y in CUC]), duoi(s, -1, (-6.4, -12.2)))),
    "bat": ("Bắt", lambda s: (np.min([s.hop(-7, -1, 7, 11, 5, 0)] + [s.doan([(x, 3), (x * 1.12, y)]) - 1.9 for x, y in ((-5.2, -8), (-1.7, -11), (1.9, -11), (5.4, -8))] + [s.doan([(6, 5), (11.4, -.5)]) - 1.9], 0), None)),
    "mo": ("Mở, Mở Kho", lambda s: (np.minimum(s.chu_nhat(-11, 0, 11, 11), s.da_giac([(-12, -4.5), (8, -12), (9.8, -7.6), (-10.2, -.2)])), np.minimum(s.chu_nhat(-2.2, 2.6, 2.2, 6.6), s.chu_nhat(-11, 7.9, 11, 8.9)))),
    "keo": ("Kéo", lambda s: (np.min([s.doan([(-12, 0), (3, 0)]) - 1.9, s.doan([(-7, -5.6), (-12.4, 0), (-7, 5.6)]) - 1.9, np.abs(np.hypot(s.X - 7, s.Y) - 4.4) - 1.9], 0), None)),
    "nguon": ("Cắm nguồn, Nạp", lambda s: (np.min([s.hop(-7, -4, 7, 5, 2.5, 0), s.chu_nhat(-5, -11, -2.4, -3), s.chu_nhat(2.4, -11, 5, -3), s.chu_nhat(-1.6, 4, 1.6, 12)], 0), None)),
    "ve": ("Về trạm", lambda s: (np.minimum(s.da_giac([(-12, 0), (0, -12), (12, 0)]), s.chu_nhat(-8, -1, 8, 11)), s.chu_nhat(-2.6, 3.4, 2.6, 11))),
    "cong": ("Qua cổng, Vào cảng", lambda s: (np.maximum(s.hop(-9, -12, 9, 40, 9, 0), s.Y - 11), np.maximum(s.hop(-4.6, -7, 4.6, 40, 4.6, 0), s.Y - 11)))}
for t, (dg, f) in HINH.items(): mon(f"dt-h-{t}", hop=[30, 30], dung=dg)(net(f))

if __name__ == "__main__":
    ra = ANH / "ui"; khai = {}; tong = 0
    for ten, f, k in BO:
        i = f().xong(); i.save(ra / f"{ten}.webp", quality=90, alpha_quality=95, method=6); b = (ra / f"{ten}.webp").stat().st_size; tong += b; k = dict(k); k.setdefault("tran", [0] * 4)
        if k.get("loai") == "khung":
            g, t = k.pop("goc"), k["tran"]; k["cat"] = [(a + b_) * K for a, b_ in zip(g, t)]; k["vien"] = [a + b_ for a, b_ in zip(g, t)]
        khai[ten] = dict(file=f"ui/{ten}.webp", anh=list(i.size), kb=round(b / 1024, 1), **k)
    (ra / "khai-bao-dt.json").write_text(json.dumps(dict(ghi_chu="GD-154. Số là px màn thật, hình nét gấp 2. khung: border-image cat fill / vien / tran, round. cat tính bằng px hình.", net=K, images=khai), ensure_ascii=False, indent=1), "utf8", newline="\n"); print(len(khai), "mảnh", round(tong / 1024), "KB")
