"""ART-57 nhóm B: tranh cho các màn U2. Không sinh ảnh, chỉ cắt và ghép tranh đã duyệt, phần thiếu vẽ bằng code.
python -B -X utf8 tranh_u2.py [toi nguoi ke dong_co icon khai] -> greybox-web/anh/ui/tranh/, khai-bao-tranh.json, to-kiem-tranh-u2.png. Bỏ trống là làm hết."""
import io, json, sys
from pathlib import Path
from types import ModuleType
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy.ndimage import binary_propagation, gaussian_filter, label
sys.dont_write_bytecode = True
C = Path(__file__).resolve().parent; V2 = C.parent / "16-concept-art-v2"; ANH = C.parents[2] / "projects/game-moi/greybox-web/anh"; TC = ANH / "tam-concept"; RA = ANH / "ui/tranh"
K = 2; MUC = (29, 32, 69)      # tranh nhỏ xuất gấp đôi cỡ hiện ở 1080p
mo = lambda p: Image.open(p).convert("RGBA")
rong = lambda im, w: im.resize((round(w), round(im.height * w / im.width)), Image.LANCZOS)
def luu(im, ten, q=88): im.save(RA / f"{ten}.webp", quality=q, method=6)
def dan(nen, im, x, y): t = Image.new("RGBA", nen.size); t.paste(im, (round(x), round(y))); nen.alpha_composite(t)
def nhan(im, m, mau): a = np.asarray(im.convert("RGB"), float); return Image.fromarray((a * (1 + m[..., None] * (np.array(mau) - 1))).clip(0, 255).astype("uint8")).convert("RGBA")      # nhân màu theo mặt nạ 0..1
def quang(co, x, y, rx, ry): Y, X = np.mgrid[:co[1], :co[0]]; return np.exp(-(((X - x) / rx) ** 2 + ((Y - y) / ry) ** 2))


# ---------------------------------------------------------------- ba tranh buổi tối, 420 x 300
CO = (420 * K, 300 * K)
def giao_thuong():
    """Cảng sáng đèn, hai tàu Oru đang neo, hàng trên quầy."""
    g = np.random.default_rng(7); im = Image.new("RGBA", (1140, 814), (33, 31, 76, 255)); d = ImageDraw.Draw(im); x0, y0 = 582, 196
    for x, y, r in zip(g.integers(0, 1140, 46), g.integers(0, 814, 46), g.choice((1, 1, 2), 46)): d.ellipse((x - r, y - r, x + r, y + r), fill=(196, 198, 232, 255))
    dan(im, rong(mo(TC / "E/PORT-TA02_doc.webp"), 150), 862 - x0 - 75, 752 - y0); dan(im, mo(TC / "D/KH07_repaired.webp"), -x0, -y0)
    t = rong(mo(TC / "E/PORT-TA01.webp"), 290).transpose(Image.FLIP_LEFT_RIGHT); dan(im, t, 1416 - x0, 448 - y0 - t.height / 2)
    for ma, x, y, w in (("CGO-101", 620, 354, 58), ("CGO-103", 620, 426, 58), ("CGO-113", 620, 497, 58), ("CGO-102", 930, 505, 112), ("CGO-104", 1052, 462, 112), ("CGO-109", 1024, 568, 112)): v = rong(mo(TC / f"B/{ma}.webp"), w); dan(im, v, x - x0 - w / 2, y - y0 - w / 2)
    im = nhan(im, quang(im.size, 1000 - x0, 470 - y0, 420, 260), (1.16, 1.06, .96)); return im.resize(CO, Image.LANCZOS).convert("RGB")


def di_dem():
    """Bãi vỡ hạ tối, Việt và Niamh bay, chỉ chỗ đèn đeo vai chiếu tới là thấy rõ."""
    sys.path[:0] = [str(V2 / "map-ngoai"), str(V2 / "nhan-vat")]; import bai, dang, voi
    [dang.J.__setitem__(k, []) for k in ("oxygen_cache", "beacon", "hazard")]; m = bai.Khu(U_DEM, TAM_DEM, (CO[0] / 2, CO[1] / 2), CO); bai.canh(m, None, dut=False); sang = m.to.convert("RGBA")
    im = nhan(sang, np.ones(CO[::-1]), (.36, .4, .62)); ng = {}
    X0 = 214; a, b = (mo(V2 / f"nhan-vat/dang/{ai}-bay-3.png") for ai in ("viet", "niamh")); w = 250 * CAO_NIAMH * b.width / a.width * cao_dung("viet") / cao_dung("niamh"); ng["viet"] = (rong(a, 250), X0, 300)
    b = rong(b, w); tay = (X0 + 58, 357); ng["niamh"] = (b, tay[0] - .987 * b.width, tay[1] - .237 * b.height)      # đầu ngón tay Niamh chạm đúng chỗ cũ sau ba lô Việt
    vx, vy = X0 + 250 * .345, 300 + 250 * .19; Y, X = np.mgrid[:CO[1], :CO[0]]; dx, dy = X - vx, Y - vy; r = np.hypot(dx, dy) + 1e-6; goc = np.degrees(np.arctan2(-dy, dx)) - 24
    chum = gaussian_filter(np.clip((19 - np.abs(goc)) / 3, 0, 1) * np.clip(1.25 - r / 640, 0, 1) * (r > 10), 3)
    im = Image.fromarray((np.asarray(im.convert("RGB"), float) * (1 - chum[..., None]) + np.minimum(np.asarray(sang.convert("RGB"), float) * (1.5, 1.38, 1.12) + (34, 28, 14), 255) * chum[..., None]).clip(0, 255).astype("uint8")).convert("RGBA")
    for ai in ("niamh", "viet"): dan(im, *ng[ai])
    q = 150 * quang(CO, vx, vy, 34, 34); l = Image.new("RGBA", CO, (255, 232, 170, 255)); l.putalpha(Image.fromarray(q.astype("uint8"))); im.alpha_composite(l); return im.convert("RGB")
CAO_NIAMH = .94      # u, Việt là 1 (ART-61)
def cao_dung(ai): return Image.open(V2 / f"nhan-vat/dang/{ai}-bay-1.png").height      # px của dáng đứng thẳng, cùng bộ với dáng bay-3
U_DEM, TAM_DEM = 12, (161, 11)      # mũi gãy của Sống Tàu nằm trong luồng đèn


def ngu():
    """Một buồng ngủ mở nắp, đèn trong buồng là chỗ sáng duy nhất của phòng tối."""
    a = Image.open(V2 / "tram/02-buong-v1-1.png").convert("RGB"); v = np.asarray(a, float); nen = np.median(v[10:60], (0, 1))
    n, _ = label(~((v[..., 2] - v[..., 0] > 26) & (v.max(2) < 118))); buong = n == np.bincount(n[300:700, 60:400].ravel())[1:].argmax() + 1      # nền và bóng đổ đều xanh tím, thân buồng thì không
    kin, k = label(~buong); kin = ~buong & (kin != kin[0, 0]); m = Image.fromarray(((buong | kin) * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(.7)); p = a.convert("RGBA"); p.putalpha(m); p = p.crop(m.getbbox())
    im = Image.new("RGB", (CO[0] * 2, CO[1] * 2), (43, 40, 88)); d = ImageDraw.Draw(im)      # sàn lát xiên, vách sau có đèn tắt
    for i in range(-16, 26): d.line((i * 150, 0, i * 150 + 2400, 1700), fill=(33, 31, 72), width=4); d.line((i * 150 + 900, 0, i * 150 - 1500, 1700), fill=(33, 31, 72), width=4)
    im = im.resize(CO, Image.LANCZOS).convert("RGBA"); w = 372; p = rong(p, w); x, y = 236, (CO[1] - p.height) / 2 + 4
    im = nhan(im, np.clip(quang(CO, x + w * .62, y + p.height * .62, 250, 190) * 1.1, 0, 1), (2.7, 2.1, 1.25)); b = Image.new("RGBA", p.size, (20, 18, 48, 150)); b.putalpha(p.getchannel("A").point(lambda q: round(q * .6))); dan(im, b.filter(ImageFilter.GaussianBlur(3)), x + 26, y + 16); dan(im, p, x, y); return im.convert("RGB")


def toi():
    for t, f in (("toi-giao-thuong", giao_thuong), ("toi-di-dem", di_dem), ("toi-ngu", ngu)): luu(f(), t, 82)


# ---------------------------------------------------------------- Việt và Niamh đứng, cao 620
def bo_vun(a):
    """Nền xám nhạt còn kẹt giữa hai chân: xóa điểm trung tính sáng, từ mảng to rồi lan ra mép dính liền."""
    v = np.asarray(a).copy(); c = v[..., :3].astype(int); lech = c.max(2) - c.min(2); duoi = np.arange(v.shape[0])[:, None] > v.shape[0] / 2
    n, k = label((v[..., 3] > 0) & (c.min(2) > 205) & (lech < 7) & duoi); to = np.isin(n, [i for i in range(1, k + 1) if (n == i).sum() > 12])
    xoa = binary_propagation(to | (v[..., 3] == 0), mask=(v[..., 3] == 0) | ((c.min(2) > 140) & (lech < 13) & duoi), structure=np.ones((3, 3))) & (v[..., 3] > 0); print("xóa vụn nền", xoa.sum(), "px"); assert xoa.sum() < 900, "ăn vào vải"
    v[xoa, 3] = 0; return Image.fromarray(v)


def nguoi():
    def loang(m, ra, g, *_):      # máy không có cv2: loang từ một góc, lệch tối đa 14 so với màu ở góc
        n, _ = label((np.abs(m.astype(int) - m[g[1], g[0]]).max(2) <= 14)); ra[1:-1, 1:-1][n == n[g[1], g[0]]] = 255
    cv = ModuleType("cv2"); cv.floodFill = loang; cv.FLOODFILL_MASK_ONLY = cv.FLOODFILL_FIXED_RANGE = 0; sys.modules["cv2"] = cv
    sys.path.insert(0, str(V2 / "nhan-vat")); import ghep_xoay as X; from ghep_to import cat_nen
    for ai, (vx, vw, vh) in {"viet": (812, 32, 46), "niamh": (832, 24, 34)}.items():      # vòi theo cho_gan.py, góc ba-phan-tu, tờ turnaround cao 455 từ y 62, tâm x 850
        _, f, khung, _, vung, chua, _ = X.HANG[ai][2][0]; im = X.dong(X.ve_nen(Image.open(V2 / "nhan-vat" / f).convert("RGB"), vung), ai, chua); x0, x1 = khung[1]; b = io.BytesIO(); im.crop((x0, 0, x1, im.height)).save(b, "PNG"); a = cat_nen(b); assert a.height > 620, "nguồn nhỏ hơn cỡ cần, phải phóng to"; a = bo_vun(a)
        a = a.resize((round(a.width * 620 / a.height), 620), Image.LANCZOS); s = 620 / 455; v = Image.open(V2 / "trang-bi-mac/manh/voi-b0.png").convert("RGBA").resize((round(vw * s), round(vh * s)), Image.LANCZOS)
        o = Image.new("RGBA", a.size); dan(o, v, (vx - 850) * s + a.width / 2 - v.width / 2, ((227 if ai == "viet" else 199) - 62) * s); o.alpha_composite(a)
        if ai == "niamh": n = o.resize((round(o.width * CAO_NIAMH), round(620 * CAO_NIAMH)), Image.LANCZOS); o = Image.new("RGBA", o.size); dan(o, n, (o.width - n.width) / 2, 620 - n.height)      # khung giữ 620 như Việt, người thấp hơn, chân cùng mép dưới
        luu(o, f"dung-{ai}", 90)


# ---------------------------------------------------------------- kệ kho trống, 480 x 320, nền trong
def ke():
    S = 4 * K; U = 84 * S; im = Image.new("RGBA", (480 * S, 320 * S)); d = ImageDraw.Draw(im); p = lambda x, y, h=0: (158 * S + (x - y) * .7071 * U, 146 * S + ((x + y) * .5 - h * .7071) * U)
    TREN, TRAI, PHAI, net = (238, 226, 222), (158, 146, 178), (112, 104, 146), round(2.4 * S)
    def mat(q, mau): q = [p(*c) for c in q]; d.polygon(q, fill=mau); d.line([*q, q[0], q[1]], fill=MUC, width=net, joint="curve")
    def hop(x0, y0, h0, x1, y1, h1, tren=TREN, trai=TRAI, phai=PHAI): mat([(x0, y1, h0), (x1, y1, h0), (x1, y1, h1), (x0, y1, h1)], trai); mat([(x1, y0, h0), (x1, y1, h0), (x1, y1, h1), (x1, y0, h1)], phai); mat([(x0, y0, h1), (x1, y0, h1), (x1, y1, h1), (x0, y1, h1)], tren)
    L, D, H = 3.1, .46, 1.95; bong = Image.new("RGBA", im.size); ImageDraw.Draw(bong).polygon([p(-.1, .1), p(L + .1, .1), p(L + .35, D + .4), p(.1, D + .4)], fill=(13, 14, 40, 120)); im.alpha_composite(bong.filter(ImageFilter.GaussianBlur(5 * S)))
    mat([(0, 0, 0), (L, 0, 0), (L, 0, H), (0, 0, H)], (86, 80, 124))      # lưng kệ
    for x in (L / 3, 2 * L / 3): d.line([p(x, 0, .1), p(x, 0, H)], fill=(66, 62, 104), width=net)
    for h in (.1, 1.0):      # hai tầng, hai cột trước vẽ xen để tầng trên che tầng dưới
        hop(0, 0, h, L, D, h + .09, (168, 156, 186))
        # chỗ món đồ từng nằm: nét đứt như ô trống của bộ giao diện
        x, y, w, z = (.75 if h > .5 else 1.75, .02, .42, h + .09)
        for a, b in (((x, y + w, 0), (x + w, y + w, 0)), ((x + w, y + w, 0), (x + w, y, 0)), ((x, y + w, 0), (x, y + w, .36)), ((x + w, y + w, 0), (x + w, y + w, .36)), ((x + w, y, 0), (x + w, y, .36)), ((x, y + w, .36), (x + w, y + w, .36)), ((x + w, y + w, .36), (x + w, y, .36)), ((x, y, .36), (x + w, y, .36)), ((x, y, .36), (x, y + w, .4))):
            a, b = np.array(a) + (0, 0, z), np.array(b) + (0, 0, z); n = 5; [d.line([p(*(a + (b - a) * (i + .18) / n)), p(*(a + (b - a) * (i + .82) / n))], fill=(214, 222, 250), width=round(1.7 * S)) for i in range(n)]
        for x in (0, L - .12): hop(x, D - .12, h + .09 if h > .2 else 0, x + .12, D, min(h + .9, H))
    hop(-.04, -.04, H, L + .04, D + .04, H + .08)
    d.polygon([p(1.45, D + .04, H + .0), p(1.85, D + .04, H + .0), p(1.85, D + .04, H + .08), p(1.45, D + .04, H + .08)], fill=(242, 107, 29))      # nhãn cam như thùng cam của KH03
    im = im.resize((480 * K, 320 * K), Image.LANCZOS); a = np.asarray(im).astype(float).copy(); h = gaussian_filter(np.random.default_rng(3).normal(size=a.shape[:2]), .8); a[..., :3] += (h / h.std() * 1.2)[..., None]; im = Image.fromarray(a.clip(0, 255).astype("uint8")); luu(im, "ke-trong", 80)


# ---------------------------------------------------------------- động cơ sáng, mảng đắp lên tram-da-sua cho màn kết chương
def dong_co():
    """Chỉ mảng Phòng động cơ, đặt trên tram-da-sua đã hạ tối. Khối giai đoạn 1 và một loa sáng, hai loa kia còn tắt."""
    a = Image.open(RA / "tram-da-sua.webp").convert("RGB"); co = a.size; phong = Image.new("L", co); ImageDraw.Draw(phong).polygon([tuple(c) for c in json.loads((RA / "khoang.json").read_text("utf8"))["khoang"]["KH13"]["vong"]], fill=255); m = np.asarray(phong.filter(ImageFilter.GaussianBlur(.8)), float) / 255
    khoi, loa = quang(co, 436, 780, 95, 75), quang(co, *LOA, 24, 30); im = np.asarray(nhan(a, np.maximum(khoi * .9, .25), (1.45, 1.2, .85)).convert("RGB"), float); vang = np.array((255, 176, 84.))
    long_ = Image.new("L", co); ImageDraw.Draw(long_).ellipse((LOA[0] - 20, LOA[1] - 31, LOA[0] + 20, LOA[1] + 31), fill=255); long_ = np.asarray(long_.rotate(-24, center=LOA, resample=Image.BICUBIC).filter(ImageFilter.GaussianBlur(2.5)), float)[..., None] / 255 * .92; im = im * (1 - long_) + np.where(quang(co, *LOA, 13, 17)[..., None] > .45, (255, 232, 176), vang) * long_
    ngoai = .62 * quang(co, LOA[0] - 14, LOA[1] + 10, 66, 58); t = m + ngoai * (1 - m); im = (im * m[..., None] + vang * (ngoai * (1 - m))[..., None]) / np.maximum(t, 1e-6)[..., None]; t[t < .02] = 0
    o = Image.fromarray(np.dstack([im.clip(0, 255), t * 255]).round().astype("uint8")); luu(o.crop(DC), "dong-co-sang", 88)
DC, LOA = (90, 640, 680, 1040), (262, 890)


# ---------------------------------------------------------------- hai icon còn thiếu, 48 px, theo nét của dau.py
def icon():
    import dau
    def ban_do(s):
        s.vien(s.dg([(5, 12), (17, 7), (31, 12), (43, 7), (43, 36), (31, 41), (17, 36), (5, 41)], 1), dau.KEM); s.lop(s.dg([(17, 7), (31, 12), (31, 41), (17, 36)]), "#CFC9DC")
        [s.lop(s.duong(q, .8), dau.MUC, 0) for q in ([(17, 7.5), (17, 36)], [(31, 12), (31, 40.5)])]; [s.lop(s.duong([a, b], 1.2), dau.MUC, 0) for a, b in (((10, 33), (13, 30)), ((16.5, 28), (20, 27.5)), ((23.5, 28), (27, 28)))]
        s.vien(np.minimum(s.tr(33, 17.5, 5.2), s.dg([(28.6, 20), (37.4, 20), (33, 28)])), dau.CAM, 1.5); s.lop(s.tr(33, 17.5, 1.9), dau.KEM, 0)
    def cach_choi(s): s.vien(s.hcn(6, 6, 42, 43, 7), "#A9A5C4"); s.vien(s.hcn(6, 5, 42, 37, 7), dau.KEM, 1.5); dau.so(s, "?", dau.MUC, 24, 21, 27)
    for t, f in (("icon-ban-do", ban_do), ("icon-cach-choi", cach_choi)): s = dau.Dau(48, 3); f(s); luu(s.xong(), t, 92)


# ---------------------------------------------------------------- khai báo và tờ kiểm
def khai():
    B = lambda ma, dung: {"file": f"tam-concept/B/{ma}.webp", "w": 48, "h": 48, "dung": dung}; T = lambda ten, w, h, dung, **k: {"file": f"ui/tranh/{ten}.webp", "w": w, "h": h, "dung": dung, **k}
    im = {"toi-giao-thuong": T("toi-giao-thuong", 420, 300, "Thẻ Giờ giao thương"), "toi-di-dem": T("toi-di-dem", 420, 300, "Thẻ Đi đêm"), "toi-ngu": T("toi-ngu", 420, 300, "Thẻ Ngủ"),
          "dung-viet": T("dung-viet", 310, 620, "Cửa khí, bản Việt", neo="giữa cạnh dưới"), "dung-niamh": T("dung-niamh", 195, 620, "Cửa khí, bản Niamh", neo="giữa cạnh dưới"), "ke-trong": T("ke-trong", 480, 320, "Kho trống"),
          "ket-chuong-nen": T("tram-da-sua", 1920, 1080, "Nền màn kết chương", phu="#0C0F2C", phuDam=.55), "ket-chuong-dong-co": T("dong-co-sang", DC[2] - DC[0], DC[3] - DC[1], "Đặt trên lớp phủ của ket-chuong-nen", x=DC[0], y=DC[1])}
    kho = {"tat-ca": B("SLV-104_icon", "Tất cả"), "vat-lieu": B("RES-101", "Vật liệu"), "linh-kien": B("COM-104", "Linh kiện"), "mau-song": B("LIV-111", "Mẫu sống"), "mau-chet": B("SMP-111", "Mẫu chết"), "vat-tu": B("CON-101", "Vật tư")}
    so = {"muc-tieu": {"file": "ui/dau/tram-muc-tieu.webp", "w": 48, "h": 48, "dung": "Mục tiêu"}, "driftlife": B("LIV-114", "Driftlife"), "vat-pham": B("RES-106", "Vật phẩm"), "ban-do": T("icon-ban-do", 48, 48, "Bản đồ"), "cong-thuc": B("BPR-111", "Công thức"), "manh-moi": B("STY-101", "Manh mối"), "cach-choi": T("icon-cach-choi", 48, 48, "Cách chơi")}
    kh = {k: {"da_sua": f"tam-concept/D/{k}_repaired.webp", "hong": f"tam-concept/D/{k}_broken.webp"} for k in ("KH04", "KH05", "KH06", "KH07", "KH13")}
    o = {"ghiChu": "w, h là cỡ hiện ở 1080p. Ba tranh buổi tối, kệ và icon xuất gấp đôi. file tính từ anh/", "images": im, "nhomKho": kho, "mucSoTay": so, "khoang": {"w": 360, "h": 220, "ghiChu": "object-fit: contain. Còn khóa: hình hong, opacity 45% trên khung navy, đặt ui/dau/tram-khoa.webp ở giữa", **kh}}
    for v in [*im.values(), *kho.values(), *so.values()]:
        co = Image.open(ANH / v["file"]).size; assert co[0] >= v["w"] - 1 and co[1] >= v["h"] - 1, (v["file"], "nhỏ hơn cỡ hiện", co); assert abs(co[0] / co[1] - v["w"] / v["h"]) < .02, (v["file"], "méo", co)
    for v in kh.values(): assert all((ANH / f).exists() for f in v.values()), v
    (RA / "khai-bao-tranh.json").write_text(json.dumps(o, ensure_ascii=False, indent=1) + "\n", "utf8"); n = sum(f.stat().st_size for f in (ANH / "ui").rglob("*") if f.is_file()); print(f"cả thư mục ui {n / 1e6:.2f} MB"); assert n < 3e6; to_kiem(o)


def to_kiem(o):
    import dau
    to = Image.new("RGBA", (1920, 2560), "#1B2050"); d = ImageDraw.Draw(to); ch = lambda x, y, t, n=22, mau="#EAF1FF": d.text((x, y), t, font=dau.chu(n, False), fill=mau); I = o["images"]
    def ve(v, x, y, w=None, h=None, xam=False):
        a = mo(ANH / v["file"]); a.thumbnail((w or v["w"], h or v["h"]), Image.LANCZOS)
        if xam: g = a.convert("L").convert("RGBA"); g.putalpha(a.getchannel("A")); a = g
        dan(to, a, x, y); return a.size
    ch(40, 24, "Ba tranh buổi tối, cỡ thật. Cột phải: thu nhỏ và đen trắng")
    for i, t in enumerate(("toi-giao-thuong", "toi-di-dem", "toi-ngu")): ve(I[t], 40 + i * 444, 64); ch(40 + i * 444, 372, I[t]["dung"]); ve(I[t], 1390, 64 + i * 104, 140, 100); ve(I[t], 1550, 64 + i * 104, 140, 100, True)
    ch(40, 430, "Cửa khí, cao 620"); ve(I["dung-viet"], 90, 470); ve(I["dung-niamh"], 460, 470); d.rectangle((740, 470, 1300, 1090), fill="#F3EFE6"); ve(I["dung-viet"], 770, 470); ve(I["dung-niamh"], 1090, 470)
    ch(1380, 430, "Kệ kho trống"); ve(I["ke-trong"], 1380, 470)
    ch(40, 1130, "Khoang trong hộp Sửa khoang, 360 x 220: đã sửa, còn khóa")
    for i, (k, v) in enumerate((k, v) for k, v in o["khoang"].items() if k.startswith("KH")):
        for j, t in enumerate(("da_sua", "hong")):
            a = mo(ANH / v[t]); a.thumbnail((360, 220), Image.LANCZOS); x, y = 40 + i * 370, 1170 + j * 240
            if j: a = Image.merge("RGBA", [*a.convert("RGB").split(), a.getchannel("A").point(lambda q: round(q * .45))])
            dan(to, a, x + (360 - a.width) / 2, y + (220 - a.height) / 2)
            if j: ve({"file": "ui/dau/tram-khoa.webp", "w": 48, "h": 48}, x + 156, y + 86)
    ch(40, 1670, "Icon nhóm Kho và mục Sổ tay, 48 px, trên navy, trắng ngà, đen trắng"); d.rectangle((40, 1790, 1200, 1870), fill="#F3EFE6")
    for i, v in enumerate([*o["nhomKho"].values(), *o["mucSoTay"].values()]): x = 60 + i * 88 + (20 if i > 5 else 0); ve(v, x, 1725); ve(v, x, 1806); ve(v, x, 1886, xam=True); ch(x - 14, 1944, v["dung"], 14)
    ch(40, 1990, "Kết chương: tram-da-sua hạ tối 55%, đắp dong-co-sang"); n = mo(ANH / I["ket-chuong-nen"]["file"]); n = Image.blend(n, Image.new("RGBA", n.size, I["ket-chuong-nen"]["phu"]), .55); v = I["ket-chuong-dong-co"]; dan(n, mo(ANH / v["file"]), v["x"], v["y"]); to.alpha_composite(rong(n, 900), (40, 2030)); to.alpha_composite(n.crop((110, 600, 880, 1080)).resize((812, 506)), (980, 2030))
    to.convert("RGB").save(C / "to-kiem-tranh-u2.png", optimize=True)


if __name__ == "__main__":
    for t in sys.argv[1:] or ("toi", "nguoi", "ke", "dong_co", "icon"): globals()[t]()
    khai()
