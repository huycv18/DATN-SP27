"""Ghép hình mẫu giao diện điện thoại (GD-154) CHỈ từ mảnh đã xuất và khai-bao-dt.json, để thử luôn bảng khai. Chạy manh.py trước.
python -B -X utf8 mau.py   -> tui-mo.png, hud-bay.png (962 x 325, nét gấp 2), trang-thai.png (túi trống, đầy, khóa, mẫu chết, chữ dài)"""
import sys, json, pathlib
D = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(D.parent / "18-ui"))
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from ve import keo, MUC, NGA, NAVY, CAM, OXY, CHU
WEB = D.parents[2] / "projects/game-moi/greybox-web"; ANH = WEB / "anh"; KB = json.loads((ANH / "ui/khai-bao-dt.json").read_text("utf8")); K, MON = KB["net"], KB["images"]; W, H = 962, 325
mo = lambda f: Image.open(ANH / f).convert("RGBA")
class Man:
    def __init__(s, nen): s.a = nen.convert("RGBA")
    def hinh(s, i, x, y): t = Image.new("RGBA", s.a.size); t.paste(i, (round(x * K), round(y * K))); s.a.alpha_composite(t)
    def dat(s, ten, x, y, w=None, h=None):
        """x, y là góc trên trái của hộp nội dung. Khung thì cho thêm w, h."""
        m = MON[ten]; i = mo(m["file"]); t, p, d, l = m["tran"]
        if m.get("loai") == "khung": assert w >= m["nho"][0] and h >= m["nho"][1], (ten, w, h); i = keo(i, round((w + l + p) * K), round((h + t + d) * K), m["cat"])
        elif w: i = i.resize((round((w + l + p) * K), round((h + t + d) * K)), Image.LANCZOS)
        s.hinh(i, x - l, y - t)
    def lat(s, ten, x, y, w):
        i = mo(MON[ten]["file"]); r = Image.new("RGBA", (round(w * K), i.height)); [r.paste(i, (k, 0)) for k in range(0, r.width, i.width)]; s.hinh(r, x, y)
    def o(s, x0, y0, x1, y1, mau): ImageDraw.Draw(s.a).rectangle((x0 * K, y0 * K, x1 * K - 1, y1 * K - 1), fill=mau)
    def vat(s, ma, x, y, co, bong=True):
        f = next(p for p in (ANH / f"tam-concept/B/{ma}.webp", ANH / f"tam-concept/B/{ma}_icon.webp") if p.exists()) if isinstance(ma, str) else ma
        i = Image.open(f).convert("RGBA"); i = i.crop(i.getbbox()); k = co * K / max(i.size); i = i.resize((round(i.width * k), round(i.height * k)), Image.LANCZOS)
        if bong: b = Image.new("RGBA", i.size, "#0B0D22"); b.putalpha(i.getchannel("A").point(lambda v: v // 2)); s.hinh(b, x - i.width / K / 2 + 1.2, y - i.height / K / 2 + 2)
        s.hinh(i, x - i.width / K / 2, y - i.height / K / 2)
    def chu(s, x, y, t, co, mau, dam=700, neo="mm"): ImageDraw.Draw(s.a).text((x * K, y * K), t, font=phong(co, dam), fill=mau, anchor=neo)
def phong(co, dam): f = ImageFont.truetype(str(WEB / "phong/montserrat.woff"), round(co * K)); f.set_variation_by_axes([dam]); return f
rong = lambda t, co, dam: phong(co, dam).getlength(t) / K
def ngat(t, co, dam, w):
    """Xuống dòng theo từ."""
    ra = [""]
    for c in t.split(): moi = f"{ra[-1]} {c}".strip(); ra = ra[:-1] + [moi] if rong(moi, co, dam) <= w or not ra[-1] else ra + [c]
    assert all(rong(d, co, dam) <= w for d in ra), t; return ra
def nen():
    Image.MAX_IMAGE_PIXELS = None; i = Image.open(D.parent / "20-boi-canh/C2-kin.png").convert("RGB").crop((700, 1010, 3897, 2090)).resize((W * K, H * K), Image.LANCZOS)
    X, Y = np.meshgrid(np.arange(W * K) / K, np.arange(H * K) / K); q = np.exp(-(((X - 481) / 190) ** 2 + ((Y - 175) / 110) ** 2))[..., None]; m = Man(Image.fromarray(np.clip(np.asarray(i, float) * (np.array([.62, .60, .74]) + q * np.array([.42, .36, .22])), 0, 255).astype("uint8")))
    m.vat("SLV-102", 545, 150, 34); m.vat("LIV-112", 392, 96, 30); ImageDraw.Draw(m.a).ellipse([v * K for v in (466, 183, 496, 197)], outline=CAM, width=3); m.vat(D.parent / "18-ui/figcraft/nen/niamh.png", 481, 168, 42, False); return m

# ---------------------------------------------------------------- HUD
def oxy(m, so, tran):
    p = so / tran; m.dat("dt-oxy-vo-nguy" if p <= .1 else "dt-oxy-vo-du", 32, 7); i = mo(MON["dt-oxy-khi-" + ("nguy" if p <= .1 else "thap" if p <= .5 else "du")]["file"]); m.hinh(i.crop((0, 0, -(-p * 20 // 1) * 7 * K, i.height)), 76, 31.6)
    m.chu(76, 26, str(so), 19, OXY, 800, "ls"); m.chu(76 + rong(str(so), 19, 800) + 2, 26, f"/{tran}", 14, CHU, 600, "ls"); m.chu(216, 26, "Oxy", 14, CHU, 600, "rs")
def muc_tieu(m, t="Sửa Khoang neo"): m.dat("dt-tam-tron", 44, 53, rong(t, 14, 600) + 40, 26); m.vat(ANH / "ui/huy-hieu-can-sua.webp", 59, 66, 18, False); m.chu(73, 66.5, t, 14, CHU, 600, "lm")
def can(m, x, y, ten, dx=0, dy=0, giu=False): t = "giu" if giu else "nghi"; m.dat(f"dt-de-{t}", x - 56, y - 56); m.dat(f"dt-num-{ten}-{t}", x - 24 + dx, y - 24 + dy)
def nut_tui(m, x, y, kg, tran):
    p = kg / tran; day = p >= 1; m.dat("dt-nut-tui-" + ("day" if day else "thuong"), x - 30, y - 30); h = 37 * min(1, p); mau = CAM if p >= .8 else "#6C78C8"; (h > 2) and (m.o(x - 26, y + 11 - h, x + 26, y + 11, mau), m.o(x - 26, y + 11 - h, x + 26, y + 12.5 - h, "#FFD9B0" if p >= .8 else "#CFD6F2")); m.dat("dt-ba-lo", x - 18, y - 28)
    if day: m.dat("dt-day", x + 17, y - 36)
    m.chu(x, y + 20.5, f"{int(kg)}/{tran}", 14, CHU, 700)
def nut_viec(m, x, y, t, hinh=None, tt="thuong"):
    """Một khung cho mọi việc, 128 x 52. Chữ cỡ 16, không vừa thì 14 hai dòng."""
    m.dat(f"dt-nut-{tt}", x - 64, y - 26, 128, 52); lui = 2 if tt == "bam" else 0; w = 128 - 22 - (36 if hinh else 0); co, ds = 16, [t]
    if rong(t, 16, 800) > w: co, ds = 14, ngat(t, 14, 800, w)
    assert len(ds) < 3, t; cx = x + (18 if hinh else 0)
    if hinh: (m.dat(hinh, x - 57, y - 15 + lui) if hinh.startswith("dt-") else m.vat(hinh, x - 40, y + lui, 36))
    [m.chu(cx, y + lui + (k - (len(ds) - 1) / 2) * 16, d, co, MUC, 800) for k, d in enumerate(ds)]
def dai(m, mon, cam):
    m.dat("dt-dai-lung", 363, 265); [m.dat("dt-dc-" + ("trong" if not ma else "cam" if i == cam else "thuong"), 379 + i * 52, 257) for i, ma in enumerate(mon)]; [m.vat(ma, 403 + i * 52, 280, 38) for i, ma in enumerate(mon) if ma]
def hud(m):
    oxy(m, 287, 330); muc_tieu(m); m.dat("dt-tam", 754, 8, 48, 48); [m.o(x, 22, x + 5, 42, CHU) for x in (770, 781)]; m.dat("dt-tam", 810, 8, 112, 80); m.chu(866, 48, "(bản đồ)", 14, CHU, 600); can(m, 92, 237, "bay", 26, -20, True); can(m, 870, 237, "ngam")
    for t, x, y in (("Phanh", 785, 202), ("Dash", 777, 274)): m.dat(f"dt-{t.lower()}", x - 32, y - 28); m.chu(x, y + 13.5, t, 14, CHU, 600)      # rộng 64, mép phải giữ chỗ cũ để không đè đế cần
    nut_tui(m, 708, 271, 19.4, 30); dai(m, ("TOL-601", "TOL-604", "TOL-602", "TOL-606"), 1); nut_viec(m, 862, 140, "Khoan", "TOL-604")

# ---------------------------------------------------------------- túi mở. x0: dời cả túi
def tui(m, mon, chon, kg, tran, so=1, khoa=None, dx=0):
    p = kg / tran; X = lambda v: v + dx; [m.dat("dt-quai", X(x - 9), 0) for x in (604, 716, 884)]; m.dat("dt-khung-bat", X(562), 26, 374, 290); m.dat("dt-khung-ngan", X(571), 46, 186, 186)
    m.dat("dt-khung-nap", X(566), 5, 196, 36); a, b = X(576), X(684); m.dat("dt-dai-ranh", a, 14, b - a, 18); (p > 0) and m.lat("dt-dai-" + ("day" if p >= 1 else "cam" if p >= .8 else "nga"), a, 14, (b - a) * p); m.dat("dt-dai-khoa", a + (b - a) * p - 6, 9); m.chu(X(753), 23, f"{kg:g}/{tran}".replace(".", ","), 14, MUC, 800, "rm")
    m.dat("dt-nut-vai-thuong", X(573), 243, 182, 58); [m.dat("dt-khoa-cai", X(x - 10), 237) for x in (593, 735)]; m.dat("dt-ba-lo", X(616), 252); m.chu(X(686), 273, "Đóng", 16, CHU, 700); m.dat("dt-khung-hong", X(768), 24, 159, 284)
    for i in range(9): m.dat("dt-o-" + ("trong" if i >= len(mon) else "chon" if i == chon else "co"), X(574 + i % 3 * 62), 48 + i // 3 * 62)
    for i, (ma, n, ten, them) in enumerate(mon):
        x, y = X(574 + i % 3 * 62), 48 + i // 3 * 62; m.vat(ma, x + 28, y + 26, 49 if i == chon else 46)
        if n > 1: r = 9 + 8.6 * len(str(n)); m.dat("dt-nhan", x + 57 - r, y + 40, r, 17); m.chu(x + 57 - r / 2, y + 48.7, str(n), 14, MUC, 800)
        if them == "can": m.vat(ANH / "ui/huy-hieu-can-sua.webp", x + 8, y + 8, 21, False)
        if them == "chet": m.dat("dt-chet", x - 3, y - 3)
        if isinstance(them, int): [m.vat(ANH / "ui/sao-dac.webp", x + 5 + 12 * j, y + 5, 16, False) for j in range(them)]
    if not mon: m.dat("dt-ba-lo-rong", X(809), 84); m.chu(X(847), 196, "Túi trống", 18, MUC, 800); m.chu(X(847), 220, f"Trống {tran} kg", 14, MUC, 600); return
    ma, n, ten, them = mon[chon]; ds = ngat(ten, 15, 800, 134); [m.chu(X(847), 52 + 18 * i, d, 15, MUC, 800) for i, d in enumerate(ds)]; y = 119 if len(ds) > 1 else 110; m.vat(ma, X(847), y, 74)
    if n > 1: m.dat("dt-nhan", X(882), y + 20, 26, 17); m.chu(X(895), y + 28.7, f"x{n}", 14, MUC, 800)
    if them == "chet": m.dat("dt-chet", X(782), y + 38); m.chu(X(806), y + 47.5, "Mẫu chết", 14, MUC, 700, "lm")
    m.chu(X(847), 176, khoa or f"Trống {tran - kg + so * NANG[ma]:.1f} kg".replace(".", ",").replace(",0", ""), 14, "#B3261E" if khoa else MUC, 700 if khoa else 600)
    if n > 1: m.dat("dt-tru-" + ("khoa" if so < 2 or khoa else "thuong"), X(776), 191); m.dat("dt-cong-" + ("khoa" if so >= n or khoa else "thuong"), X(868), 191); m.chu(X(846), 215.5, str(so), 24, MUC, 800)
    m.dat("dt-nut-" + ("khoa" if khoa else "thuong"), X(773), 247, 149, 54); m.vat(ANH / "ui/huy-hieu-khoa.webp", X(808), 274, 30, False) if khoa else m.dat("dt-h-tha", X(793), 259); m.chu(X(866), 274, "Thả", 20, MUC, 800)
DO = [("RES-103", 5, "Quặng sắt thiên thạch", None), ("RES-105", 6, "Băng nước đục", None), ("RES-101", 8, "Mảnh vỏ Cradle", "can"), ("LIV-112", 1, "Skitter Ray", 2), ("ENG-101", 1, "Van tiết lưu", None), ("RES-104", 6, "Bo mạch cháy", None), ("RES-102", 3, "Dây cáp đứt", None), ("RES-106", 4, "Đồ Trái Đất vụn", None)]
NANG = {"RES-103": 1.2, "RES-105": 1., "SMP-112": 1.8}      # kg mỗi món, cho các món được chọn trong hình
CHET = [("SMP-112", 1, "Skitter Ray", "chet")] + DO[:2] + DO[3:7]
def trang_thai():
    m = Man(Image.new("RGB", (1580 * K, 575 * K), "#3A2F52")); chu = lambda x, y, t: m.chu(x, y, t, 16, "#FFFFFF", 700, "lm"); q = lambda k: 10 - 560 + k * 392
    for k, (t, a) in enumerate((("Túi trống", ([], 0, 0, 30)), ("Đầy hẳn", (DO, 1, 30, 30, 6)), ("Thả bị khóa, kèm lý do", (DO, 0, 27.8, 30, 1, "Đang ngạt")), ("Mẫu chết", (CHET, 0, 25.6, 30)))): tui(m, *a, dx=q(k)); chu(16 + k * 392, 336, t)
    for k, (kg, t) in enumerate(((0, "0"), (9.6, "32%"), (19.4, "65%"), (27.8, "93%"), (30, "đầy"))): nut_tui(m, 46 + k * 76, 392, kg, 30); m.chu(46 + k * 76, 436, t, 14, "#FFFFFF", 600)
    viec = (("Khoan", "TOL-604"), ("Nhặt", "dt-h-nhat"), ("Mở", "dt-h-mo"), ("Bắt", "dt-h-bat"), ("Kéo", "dt-h-keo"), ("Cắm nguồn", "dt-h-nguon"), ("Về trạm", "dt-h-ve"), ("Qua cổng", "dt-h-cong"))
    for k, (t, h) in enumerate(viec): nut_viec(m, 480 + k % 4 * 138, 384 + k // 4 * 62, t, h, "bam" if t == "Bắt" else "thuong")
    for k, (t, tt) in enumerate((("Giữ: Làm mát", "thuong"), ("Giữ: Mở khóa", "thuong"), ("Chế và nâng cấp", "thuong"), ("Chuẩn bị ra ngoài", "thuong"), ("cần Mining Drill bậc 2", "khoa"), ("Cần Bộ kích nguồn", "khoa"))): nut_viec(m, 1034 + k % 3 * 138, 412 + k // 3 * 58, t, None, tt)
    m.dat("dt-dash-khoa", 1436, 392); m.chu(1468, 433.5, "Dash", 14, CHU, 600); m.dat("dt-dc-trong", 1512, 398); [(oxy(n := Man(Image.new("RGB", (246 * K, 54 * K), "#3A2F52")), so, 330), m.hinh(n.a.crop((28 * K, 0, 246 * K, 54 * K)), x, 508)) for so, x in ((140, 480), (30, 720))]; return m.a
if __name__ == "__main__":
    a = nen(); b = Man(a.a.copy()); oxy(a, 212, 330); muc_tieu(a); can(a, 92, 237, "bay", 26, -20, True); tui(a, DO, 0, 27.8, 30, 2); hud(b)
    for t, i in (("tui-mo", a.a), ("hud-bay", b.a), ("trang-thai", trang_thai())): i.convert("RGB").save(D / f"{t}.png")
