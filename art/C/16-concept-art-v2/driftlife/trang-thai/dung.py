"""Ghép tờ trạng thái một loài, 1920x1080. python -X utf8 dung.py [arc_eel sting_krill skitter_ray driftmoth]
Vòng Tê liệt, vòng tiến độ, luồng bắt, viền nhặt, vệt hướng đều vẽ bằng code, dùng chung cho cả bốn loài."""
import sys
from pathlib import Path
import numpy as np
from scipy.ndimage import binary_erosion, distance_transform_edt, label
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

T = Path(__file__).resolve().parent
ART = T.parents[3]
MUC, NEN, MO, VANG, DO = "#1E2345", "#E8E6E1", "#5C6078", (255, 201, 60), (224, 72, 60)
TIM, LAM = (183, 168, 224), (92, 146, 255)        # màu Stasis Gun và Plasma Tether
PX = 108                                          # px mỗi u trong game
f = lambda n, b=False: ImageFont.truetype("C:/Windows/Fonts/" + ("segoeuib.ttf" if b else "segoeui.ttf"), n)


def tach(anh, hong=False, khe=90):
    """Bỏ nền lục phẳng, kể cả trong lòng thân cuộn, và bóng đổ lục tối mà AI tự thêm. Nét mực chàm của ảnh gốc là ranh giới, giữ nguyên. Tách ở cỡ gốc.
    hong: nền hồng, dùng cho loài có xanh lục trên thân. khe: khe nền nhỏ hơn số px này thì giữ, vì có thể là chi tiết."""
    im = Image.open(anh).convert("RGB"); px = np.asarray(im).astype(float); r, g, b = np.moveaxis(px, 2, 0); L = r + g + b
    # nét mực tối dưới 190. Nền ngả lục cả hai phía, bóng đổ lục hơn đỏ và không ngả lam. Bụng be, khúc xám, thân chàm không vậy
    nen = (L > 190) & (r - g > 22) & (r - b > 14) if hong else (L > 190) & ((g - r > 6) & (g - b > 5) | (g - r > 5) & (L < 340) & (b - g < 16))
    m, _ = label(nen); dem = np.bincount(m.ravel()); dem[0] = 0; nen = np.isin(m, np.flatnonzero(dem > khe))
    m, _ = label(~nen); dem = np.bincount(m.ravel()); dem[0] = 0; than = np.isin(m, np.flatnonzero(dem > 150))
    # 1 px rìa còn lẫn nền: độ đục tính theo độ tối so với nền, màu lấy từ nét mực kề bên
    trong = binary_erosion(than); i = distance_transform_edt(~trong, return_distances=False, return_indices=True); ria = than & ~trong
    al = than.astype(float); al[ria] = np.clip((np.median(L[nen]) - L[ria]) / 330, .15, 1)
    lan = ria & (L > 150) & (L[i[0], i[1]] < 260); px[lan] = px[i[0], i[1]][lan]
    j = distance_transform_edt(~than, return_distances=False, return_indices=True); px[~than] = px[j[0], j[1]][~than]
    o = Image.fromarray(px.clip(0, 255).astype("uint8")).convert("RGBA"); o.putalpha(Image.fromarray((al * 255).astype("uint8"))); return o


def cat(im, o):
    """Cắt hình lớn nhất trong ô o."""
    p = im.crop(o); m, _ = label(np.asarray(p.getchannel("A")) > 0); dem = np.bincount(m.ravel()); dem[0] = 0
    p.putalpha(ImageChops.multiply(p.getchannel("A"), Image.fromarray(((m == dem.argmax()) * 255).astype("uint8")))); return p.crop(p.getbbox())


def co(im, k): return im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS)


def vien(im, day, mau):
    """Viền màu quanh hình, dùng cho viền nhặt và viền sáng của Driftlife trên nền tối."""
    a = Image.new("L", (im.width + 2 * day + 4, im.height + 2 * day + 4)); a.paste(im.getchannel("A"), (day + 2, day + 2))
    o = Image.new("RGBA", a.size, mau); o.putalpha(a.filter(ImageFilter.MaxFilter(2 * day + 1)).filter(ImageFilter.GaussianBlur(.6))); o.alpha_composite(im, (day + 2, day + 2)); return o


def ve3(to, viec):
    """Vẽ lớp phủ phóng 3 lần rồi thu lại cho mịn."""
    lop = Image.new("RGBA", (to.width * 3, to.height * 3)); viec(ImageDraw.Draw(lop)); to.alpha_composite(lop.resize(to.size, Image.LANCZOS))


def cung(to, cx, cy, r, a0, a1, mau, day, dam=255, dut=0):
    """Cung tròn nằm trên mặt bay, nhìn xiên 45 độ nên bị ép 0,707. Nét tối ở dưới để đọc được trên cả nền sáng lẫn nền tối."""
    def viec(d):
        n = round((a1 - a0) / dut) if dut else 1; k = (a1 - a0) / n; h = k * .14 if dut else 0
        for them, m in ((2.2, (30, 35, 69, round(dam * .75))), (0, (*mau, dam))):
            R = r + them / 2; b = [(cx - R) * 3, (cy - R * .707) * 3, (cx + R) * 3, (cy + R * .707) * 3]
            for i in range(n): d.arc(b, a0 + i * k + h, a0 + (i + 1) * k - h, fill=m, width=round((day + them) * 3))
    ve3(to, viec)


def vong_te_liet(to, cx, cy, r, t, sau):
    """Vòng liền mảnh quanh thân, cạn dần theo thời gian còn lại. sau: nửa ở phía xa, vẽ trước con vật."""
    a, b = (180, 360) if sau else (0, 180); het = 270 + 360 * .62               # chạy từ đỉnh theo chiều kim đồng hồ, còn 62%
    cung(to, cx, cy, r, a, b, TIM, 2 * t, 110)
    for x, y in (((270, 360), (180, 180)) if sau else ((0, 180), (180, 180))):
        if x < y: cung(to, cx, cy, r, x, min(y, het - (0 if x >= 180 else 360)), (226, 216, 255), 5 * t)


def vong_tien_do(to, cx, cy, r, t, sau):
    """Vòng 12 khấc dày, đầy dần theo tiến độ bắt."""
    for i in range(12):
        a = -90 + i * 30
        if (180 <= a % 360 < 360) == sau: cung(to, cx, cy, r, a % 360 + 4, a % 360 + 26, LAM if i < 8 else (150, 160, 190), 7 * t, 255 if i < 8 else 110)


def luong(to, p, q, t):
    """Luồng Plasma Tether: dày, sáng, lõi trắng, hơi lượn."""
    p, q = np.array(p, float), np.array(q, float); v = q - p; n = np.array([-v[1], v[0]]) / np.linalg.norm(v); s = np.linspace(0, 1, 400)[:, None]
    d3 = [tuple(x) for x in (p + v * s + n * np.sin(s * np.pi * 3) * 4 * t) * 3]
    def viec(d):
        for day, m in ((22, (*LAM, 70)), (12, (30, 35, 69, 200)), (9, (*LAM, 255)), (3.5, (240, 247, 255, 255))):
            for x, y in d3: d.ellipse((x - day * t * 1.5, y - day * t * 1.5, x + day * t * 1.5, y + day * t * 1.5), fill=m)
        for r, m in ((11, (30, 35, 69, 220)), (9.5, (*LAM, 255)), (6, (240, 247, 255, 255))): d.ellipse([(q[0] - r * t) * 3, (q[1] - r * t) * 3, (q[0] + r * t) * 3, (q[1] + r * t) * 3], fill=m)
    ve3(to, viec)


def vet_huong(to, p, huong, dai, t):
    """Vệt hướng của đòn lao: ba mũi vàng nhạt dần."""
    h = np.array(huong, float); h /= np.linalg.norm(h); n = np.array([-h[1], h[0]]); w = 11 * t
    def viec(d):
        for day, mau in ((7, (30, 35, 69)), (4, VANG)):
            for i in range(3):
                g = np.array(p) + h * dai * (.2 + i * .4); d.line([tuple(x * 3) for x in (g - h * w * .8 + n * w, g, g - h * w * .8 - n * w)], fill=(*mau, 255 - i * 60), width=round(day * t * 3), joint="curve")
    ve3(to, viec)


def dat(to, ten, im, cx, cy, u, toi, meo, t):
    """Đặt một dáng tâm (cx, cy), u px mỗi u, t là độ dày nét, kèm hiệu ứng của trạng thái đó."""
    x, y = round(cx - im.width / 2), round(cy - im.height / 2); g = lambda a, b: (x + im.width * a, y + im.height * b)
    hieu = {"te-liet": vong_te_liet, "bi-bat": vong_tien_do}.get(ten); r = meo.get("vong", .7) * u
    if ten == "bao-phong-dien": cung(to, cx, cy, r, 0, 360, DO, 3 * t, 230, 12)
    if hieu: hieu(to, cx, cy, r, t, True)
    p = vien(im, *meo.get("vien", (1, (216, 226, 245)))) if toi else im; to.alpha_composite(p, (x - (p.width - im.width) // 2, y - (p.height - im.height) // 2))
    if hieu: hieu(to, cx, cy, r, t, False)
    if ten == "bi-bat": luong(to, meo["tay"](cx, cy, u), g(*meo["bam"]), t)
    if ten == "bao-lao-can": vet_huong(to, g(*meo.get("mui", (.02, .92))), (-1, .62), 39 * t, t)


def to_loai(tep, ten, phu, cot, U, nen, ghi, den=1):
    """cot: (rộng, tên trạng thái, dòng 1, dòng 2, màu tên, [(khóa, ảnh, lệch u ngang, lệch u dọc, dict)]). den: hàng tô đen phóng mấy lần."""
    to = Image.new("RGBA", (1920, 1080), NEN); d = ImageDraw.Draw(to); d.text((40, 18), ten, font=f(38, True), fill=MUC); d.text((40, 70), phu, font=f(20), fill=MO)
    d.text((1880, 32), "Ảnh AI, concept, GDM duyệt 2026-12-24", font=f(18, True), fill="#B4471A", anchor="ra")
    dai = nen.convert("RGBA"); assert dai.size == (1840, 236); x = 40
    for rong, t, a, b, mau, hinh in cot:
        cx = x + rong / 2
        o = Image.new("RGBA", (rong, 340), NEN)
        for k, im, lx, ly, m in hinh: dat(o, k, co(im, m["k"] * U), rong / 2 + lx * U, 170 + ly * U, U, False, m, 1)
        to.alpha_composite(o, (x, 112)); d.text((cx, 462), t, font=f(24, True), fill=mau, anchor="ma"); d.text((cx, 496), a, font=f(17), fill=MUC, anchor="ma"); d.text((cx, 520), b, font=f(17), fill=MO, anchor="ma")
        o = dai.crop((x - 40, 0, x - 40 + rong, 236))
        for k, im, lx, ly, m in hinh: dat(o, k, co(im, m["k"] * PX), rong / 2 + lx * PX * 1.15, 118 + ly * PX, PX, True, m, .72)
        to.alpha_composite(o, (x, 588))
        for k, im, lx, ly, m in hinh:
            e = PX * den; q = co(im, m["k"] * e); s = Image.new("RGBA", q.size, (16, 16, 24)); s.putalpha(q.getchannel("A")); to.alpha_composite(s, (round(cx + lx * e * 1.15 - q.width / 2), round(954 + ly * e - q.height / 2)))
        if x > 40: d.line((x, 120, x, 548), fill="#CFCCC6", width=2)
        if x > 40: d.line((x, 588, x, 824), fill="#5C6078", width=1)
        x += rong
    d.text((40, 557), "Cỡ thật trong game 1080p, 108 px mỗi u", font=f(18, True), fill=MUC); d.text((40, 832), "Tô đen, " + ("cùng cỡ" if den == 1 else f"phóng {den} lần".replace(".", ",")) + ", chỉ thân, không vòng sáng", font=f(18, True), fill=MUC)
    d.text((40, 1046), ghi, font=f(17), fill=MO); to.convert("RGB").save(T / tep); print(tep)


def dam_mau(im, k=1.45):
    """Kéo thân về chàm của hình đã duyệt."""
    h, v, t = [np.array(c, float) for c in im.convert("RGB").convert("HSV").split()]; m = (h > 150) & (h < 190) & (v > 45) & (t < 190)
    v[m] = np.clip(v[m] * k, 0, 175); t[m] = np.clip(t[m] * 1.08, 0, 255); o = Image.merge("HSV", [Image.fromarray(c.astype("uint8")) for c in (h, v, t)]).convert("RGBA"); o.putalpha(im.getchannel("A")); return o


def loang(im, mau, dau, tam, manh=1, sang=.55, tran=150, am=4):
    """Thân sáng màu đòn: phủ màu tươi lên phần thân tối, giữ nét mực, đầy ở đầu và nhạt dần sau `tam` lần bề rộng hình."""
    a = np.asarray(im).astype(float); y, x = np.mgrid[:im.height, :im.width]; w = np.clip(1.6 * (1 - np.hypot(x - dau[0] * im.width, y - dau[1] * im.height) / (tam * im.width)), 0, 1) * manh
    L = a[..., :3].mean(2); w = (w * (a[..., 2] >= a[..., 0] - am) * np.clip((L - 45) / 22, 0, 1) * np.clip((tran - L) / 8, 0, 1))[..., None]
    a[..., :3] = a[..., :3] * (1 - w) + np.array(mau) * np.clip(sang + L / 190, 0, 1.03)[..., None] * w; return Image.fromarray(a.clip(0, 255).astype("uint8"), "RGBA")


# đường kéo màu (HSV 0..255) từ ảnh gen về thân của to-1-bon-driftlife.png, dò theo trung vị từng mảng màu của hai bên
MAU_TO_1 = {"krill": ((170, 224), ((170, 184, 200, 208, 224), (195, 198, 204, 205, 202)), ((0, 10, 30, 75, 110, 255), (0, 30, 50, 104, 125, 255)), ((0, 60, 100, 140, 175, 200, 230, 255), (0, 60, 158, 200, 226, 240, 246, 255))),
            "moth": ((62, 156), ((62, 96, 112, 128, 140, 156), (96, 104, 114, 128, 129, 134)), ((0, 20, 35, 60, 90, 110, 160, 255), (8, 38, 78, 105, 115, 140, 225, 255)), ((0, 45, 100, 147, 171, 210, 235, 255), (0, 45, 118, 176, 200, 238, 246, 255)))}


def ve_to_1(im, loai):
    """Kéo thân về màu tờ 1. Nét mực (tối dưới 60) và màu báo đòn giữ nguyên."""
    (a, b), *cong = MAU_TO_1[loai]; k = np.asarray(im.convert("RGB").convert("HSV")).astype(float); m = (k[..., 0] >= a) & (k[..., 0] <= b)
    for i, (x, y) in enumerate(cong): k[..., i][m] = np.interp(k[..., i][m], x, y)
    if loai == "moth": l = (k[..., 0] < 45) & (k[..., 1] < 60) & (k[..., 2] > 150); k[..., 1][l] *= .35; k[..., 2][l] = np.clip(k[..., 2][l] + 9, 0, 250)      # lông về trắng
    o = Image.fromarray(k.astype("uint8"), "HSV").convert("RGBA"); o.putalpha(im.getchannel("A")); return o


def arc_eel():
    im = tach(T / "gen/arc-eel-a-1.png"); k = 1 / 232; h = {n: cat(im, o) for n, o in {
        "binh-thuong": (0, 100, 445, 350), "canh-giac": (445, 60, 850, 370), "bao-lao-can": (900, 120, 1200, 380), "bao-phong-dien": (1300, 110, 1672, 390),
        "te-liet": (0, 560, 390, 830), "bi-bat": (400, 540, 880, 850),
        "dau": (900, 640, 1075, 770), "khuc-1": (1010, 575, 1190, 700), "khuc-2": (1085, 710, 1275, 830), "duoi": (1205, 600, 1354, 712)}.items()}
    khay = cat(im, (1338, 590, 1672, 860)); h = {n: dam_mau(p, 1 if n in ("dau", "khuc-1", "khuc-2", "duoi") else 1.45) for n, p in h.items()}
    h["bao-lao-can"] = loang(h["bao-lao-can"], VANG, (.1, .7), 1.5); h["bao-phong-dien"] = loang(h["bao-phong-dien"], DO, (.1, .6), 2.2, .85, .3)
    khay = vien(co(khay, .45), 3, (255, 255, 255)); c = lambda n, lx=0, ly=0, **m: (n, h[n], lx, ly, {"k": k, **m}); V, D = "#A87400", "#C03028"
    to_loai("arc-eel.png", "ARC EEL", "Thân 2 u, HP 80, giữ lãnh thổ quanh xác có điện. Không có thanh HP: người chơi nhìn dáng mà biết nó đang làm gì.", [
        (290, "Bình thường", "Thân thả lỏng, mào xếp", "Tuần 2 u/s", MUC, [c("binh-thuong")]),
        (290, "Cảnh giác", "Dựng đầu, xòe mào, quay mặt lại", "Thấy người trong 7 u", MUC, [c("canh-giac")]),
        (390, "Báo đòn", "Vàng: co lò xo, há miệng, sắp lao cắn", "Đỏ: cuộn vòng, sắp phóng điện quanh thân", MUC, [c("bao-lao-can", -.5), c("bao-phong-dien", .62, vong=.66)]),
        (290, "Tê liệt", "Co cứng, vòng sáng cạn dần", "Chỉ Tether bắt được, không bắt tay", MUC, [c("te-liet", vong=.86)]),
        (290, "Bị bắt", "Giằng ngược hướng luồng bám", "Giữ ngắm 4 giây, Tether cấp 2", MUC, [c("bi-bat", vong=.86, tay=lambda x, y, u: (x - 1.1 * u, y + 1.02 * u), bam=(.33, .68))]),
        (290, "Chết", "Thân vỡ, không máu", "Mẫu chết SMP-114 có viền nhặt", MUC, [c("khuc-1", -.12, -.55), c("duoi", .52, -.42), c("dau", -.5, -.08), c("khuc-2", .28, .06), ("khay", khay, .1, .68, {"k": k})]),
    ], 150, nen_nho(), "Vòng sáng, vòng tiến độ, luồng bắt, viền nhặt, vệt hướng vẽ bằng code. Vòng đỏ của đòn phóng điện vẽ thu nhỏ, trong game bán kính 2,5 u.")


def nen_nho():
    return Image.open(ART / "C/15-style-citizen-sleeper/map/07-xac-lon-1920.png").convert("RGB").crop((40, 640, 1880, 876))


def sting_krill():
    im = tach(T / "gen/sting-krill-a-1.png"); k = .4 / 363; h = {n: cat(im, o) for n, o in {      # đầu tới quạt đuôi 363 px sau khi bù độ xiên = 0,4 u
        "binh-thuong": (0, 80, 400, 390), "canh-giac": (405, 50, 850, 410), "bao-lao-can": (870, 40, 1240, 415), "te-liet": (1280, 130, 1672, 350), "bi-bat": (0, 540, 430, 880),
        "canh-1": (590, 540, 760, 640), "cang-1": (780, 560, 935, 652), "duoi": (750, 640, 990, 760), "dau": (535, 650, 662, 818), "cang-2": (460, 800, 585, 880), "canh-2": (675, 770, 830, 870)}.items()}
    khay = vien(co(cat(im, (1170, 515, 1650, 860)), .42), 4, (255, 255, 255)); h["bao-lao-can"] = loang(h["bao-lao-can"], VANG, (.1, .7), 1.8, tran=182); h.update({n: ve_to_1(h[n], "krill") for n in ("binh-thuong", "canh-giac", "bao-lao-can", "te-liet", "bi-bat")}); c = lambda n, lx=0, ly=0, **m: (n, h[n], lx, ly, {"k": k, "vien": (2, (243, 230, 255)), **m})      # viền dày như tờ 1, thân nhỏ và cùng tím với giàn
    to_loai("sting-krill.png", "STING KRILL", "Thân 0,4 u, HP 10, đi bầy 5 đến 8 con. Làm ngơ người chơi cho tới khi một con bị đánh, lúc đó cả bầy quay lại.", [
        (290, "Bình thường", "Càng khép, cánh xếp, râu xuôi", "Bơi theo bầy 2,5 u/s", MUC, [c("binh-thuong")]),
        (290, "Cảnh giác", "Ngóc đầu, dang càng, dựng râu", "Cả bầy quay lại, 4,5 u/s", MUC, [c("canh-giac")]),
        (390, "Báo đòn", "Vàng: cong lưng, dựng cánh, sắp lao chích", "Báo 0,7 giây, lao thẳng 4 u", MUC, [c("bao-lao-can", .05, mui=(-.06, .9))]),
        (290, "Tê liệt", "Cuộn tròn, vòng sáng cạn dần", "Bắt tay được, giữ 1 giây", MUC, [c("te-liet", vong=.275)]),
        (290, "Bị bắt", "Giằng ngược hướng luồng bám", "Giữ ngắm 1,6 giây, Tether cấp 1", MUC, [c("bi-bat", vong=.275, tay=lambda x, y, u: (x - .29 * u, y + .34 * u), bam=(.36, .7))]),
        (290, "Chết", "Vỡ vỏ và cánh, không máu", "Mẫu chết SMP-113 có viền nhặt", MUC, [c("canh-1", -.1, -.2), c("cang-1", .12, -.23), c("duoi", .13, -.09), c("dau", -.12, -.02), c("cang-2", -.2, .13), c("canh-2", -.03, .11), ("khay", khay, .15, .17, {"k": k})]),
    ], 500, nen_nho(), "Hình lớn phóng to để soi. Vòng sáng, vòng tiến độ, luồng bắt, viền nhặt, vệt hướng vẽ bằng code, chung cho cả bốn loài.", 2.5)


def skitter_ray():
    im = tach(T / "gen/skitter-ray-b-1.png"); k = .9 / 313; h = {n: cat(im, o) for n, o in {      # hai mút cánh cách nhau 313 px sau khi bù độ xiên = 0,9 u
        "binh-thuong": (0, 80, 430, 380), "canh-giac": (460, 80, 810, 390), "luot-chay": (830, 80, 1270, 390), "te-liet": (1300, 140, 1660, 340), "bi-bat": (0, 580, 398, 820),
        "dau": (400, 690, 624, 840), "canh-1": (608, 560, 805, 700), "canh-2": (624, 688, 835, 805), "duoi": (802, 710, 1075, 812)}.items()}
    for n in ("binh-thuong", "canh-giac", "luot-chay", "te-liet", "bi-bat"):      # nhích thân về đúng #6B9AD4
        a = np.asarray(h[n]).astype(int); m = (a[..., 2] - a[..., 0] > 45) & (a[..., 2] > 110); a[m] = a[m] + (-17, -3, 7, 0); h[n] = Image.fromarray(a.clip(0, 255).astype("uint8"), "RGBA")
    khay = vien(co(cat(im, (1280, 570, 1650, 840)), .5), 3, (255, 255, 255)); c = lambda n, lx=0, ly=0, **m: (n, h[n], lx, ly, {"k": k, **m})
    to_loai("skitter-ray.png", "SKITTER RAY", "Sải cánh 0,9 u, HP 20, đi 1 đến 2 con, không bao giờ ra đòn. Mặt và ba mắt ở một đầu, đuôi ở đầu kia: muốn bắt thì tới từ phía đuôi.", [
        (290, "Bình thường", "Cánh trải phẳng, đuôi thả", "Lượn 2 u/s", MUC, [c("binh-thuong")]),
        (290, "Cảnh giác", "Khựng lại, vểnh cánh, cong đuôi", "Thấy người trong 6 u, trước mặt", MUC, [c("canh-giac")]),
        (390, "Lướt chạy", "Gập cánh thành mũi tên, đuôi thẳng", "7,8 u/s trong 3 giây, rồi nghỉ 2 giây", MUC, [c("luot-chay", .06)]),
        (290, "Tê liệt", "Cánh gập, vòng sáng cạn dần", "Bắt tay được, giữ 1,5 giây", MUC, [c("te-liet", vong=.6)]),
        (290, "Bị bắt", "Giằng ngược hướng luồng bám", "Giữ ngắm 2,5 giây, Tether cấp 1", MUC, [c("bi-bat", vong=.6, tay=lambda x, y, u: (x - .63 * u, y + .74 * u), bam=(.36, .62))]),
        (290, "Chết", "Vỡ cánh và thân, không máu", "Mẫu chết SMP-112 có viền nhặt", MUC, [c("canh-1", -.3, -.4), c("canh-2", .3, -.2), c("dau", -.28, .06), c("duoi", .22, .16), ("khay", khay, .1, .52, {"k": k})]),
    ], 235, nen_nho(), "Loài này không có đòn, nên ô thứ ba là lúc bỏ chạy và không ô nào dùng vàng hay đỏ. Vòng sáng, vòng tiến độ, luồng bắt, viền nhặt vẽ bằng code.", 1.4)


def driftmoth():
    im = tach(T / "gen/driftmoth-a-1.png", True, 25); k = .5 / 410; h = {n: cat(im, o) for n, o in {      # hai mút cánh trước cách nhau 410 px sau khi bù độ xiên = 0,5 u
        "binh-thuong": (0, 100, 440, 380), "canh-giac": (470, 100, 770, 370), "bay-di": (870, 90, 1240, 390), "te-liet": (1320, 90, 1620, 390), "bi-bat": (30, 570, 400, 840),
        "canh-1": (665, 485, 880, 603), "canh-nho-1": (738, 598, 865, 662), "than": (672, 662, 840, 795), "canh-nho-2": (815, 770, 945, 835), "canh-2": (740, 795, 930, 925)}.items()}
    h["than"].paste((0, 0, 0, 0), (806 - 677, 0, h["than"].width, 3))      # đáy cánh còn dính trên lưng
    h.update({n: ve_to_1(h[n], "moth") for n in ("binh-thuong", "canh-giac", "bay-di", "te-liet", "bi-bat")})
    khay = vien(co(cat(im, (1100, 480, 1650, 880)), .4), 4, (255, 255, 255)); c = lambda n, lx=0, ly=0, **m: (n, h[n], lx, ly, {"k": k, **m})
    to_loai("driftmoth.png", "DRIFTMOTH", "Sải cánh 0,5 u, HP 10, trôi thành đám 4 đến 6 con. Hiền: không có đòn, bị đánh thì bay ra xa 6 u.", [
        (290, "Bình thường", "Bốn cánh trải phẳng, trôi nhẹ", "Trôi 1,5 u/s", MUC, [c("binh-thuong")]),
        (290, "Cảnh giác", "Khựng lại, dựng cánh, dựng râu", "Thấy người trong 4 u, mọi hướng", MUC, [c("canh-giac")]),
        (390, "Bị đánh, bay đi", "Cánh ép về sau, rách một miếng", "3 u/s, bay xa 6 u rồi trôi lại", MUC, [c("bay-di")]),
        (290, "Tê liệt", "Cánh cụp, vòng sáng cạn dần", "Bắt tay được, giữ 1 giây", MUC, [c("te-liet", vong=.3)]),
        (290, "Bị bắt", "Bị kéo giật lùi, cánh lật ra trước", "Giữ ngắm 1,2 giây, Tether cấp 1", MUC, [c("bi-bat", vong=.3, tay=lambda x, y, u: (x - .32 * u, y + .37 * u), bam=(.2, .8))]),
        (290, "Chết", "Vỡ cánh, không máu", "Mẫu chết SMP-111 có viền nhặt", MUC, [c("canh-1", -.12, -.19), c("canh-nho-1", .15, -.17), c("than", .1, -.02), c("canh-2", -.15, .07), c("canh-nho-2", -.13, .2), ("khay", khay, .13, .2, {"k": k})]),
    ], 465, nen_nho(), "Loài này không có đòn, nên ô thứ ba là lúc bị đánh và không ô nào dùng vàng hay đỏ. Vòng sáng, vòng tiến độ, luồng bắt, viền nhặt vẽ bằng code.", 2.4)


if __name__ == "__main__":
    for n in sys.argv[1:] or ("arc_eel", "sting_krill", "skitter_ray", "driftmoth"): globals()[n]()
