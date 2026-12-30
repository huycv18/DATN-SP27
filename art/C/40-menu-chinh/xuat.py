"""Hình màn menu theo bản 6 của Thơ (GD-194). Nền goc/nen-kho.png lấy từ origin/feature/artist, nét phấn theo hàm quet() trong art/C/08-ui-art/cai-dat/dung_v3.py cùng nhánh.
python -B -X utf8 xuat.py -> xuat/*.webp, xuat/vi-tri.json, mau-*.png, to-menu.png"""
import json, pathlib
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import zoom
D = pathlib.Path(__file__).resolve().parent; GAME = D.parents[2] / "projects/game-moi/greybox-web"; NEN, NGA, CAM, TIM, PHU = (7, 9, 30), (243, 239, 230), (251, 165, 38), (78, 82, 142), (176, 176, 204); rng = np.random.default_rng(85)
def nhieu(shape, co): cy, cx = co; return zoom(rng.random((int(shape[0] / cy) + 3, int(shape[1] / cx) + 3)), (cy, cx), order=1)[:shape[0], :shape[1]]
def quet(co, p0, p1, day, dac, bui, toe):      # một vệt phấn từ p0 tới p1, mặt nạ 0..1 cỡ co (rộng, cao)
    p0, p1 = np.array(p0, float), np.array(p1, float); dai = np.linalg.norm(p1 - p0); u = (p1 - p0) / dai; v = np.array([-u[1], u[0]]); yy, xx = np.mgrid[:co[1], :co[0]].astype(float); t = (xx - p0[0]) * u[0] + (yy - p0[1]) * u[1]; n = (xx - p0[0]) * v[0] + (yy - p0[1]) * v[1]; L = (1, int(dai) + 80); ti = np.clip(t + 40, 0, dai + 79).astype(int)
    nua = (day[0] + (day[1] - day[0]) * nhieu(L, (1, 70))[0][ti]) / 2; n = n + (nhieu(L, (1, 160))[0][ti] - .5) * 4 + (nhieu(n.shape, (3, 3)) - .5) * 3.2; than = np.clip(nua - np.abs(n) + .8, 0, 1) * ((t > -nhieu(n.shape, (2, 24)) * toe) & (t < dai + nhieu(n.shape, (2, 24)) * toe))
    soi = nhieu((int(day[1]) + 24, L[1]), (2, 34)); soi = soi[np.clip(n + soi.shape[0] / 2, 0, soi.shape[0] - 1).astype(int), ti]; hat = nhieu(n.shape, (2, 2)) * .65 + nhieu(n.shape, (1, 1)) * .35; m = than * np.clip((hat + soi * .6 + nhieu(L, (1, 45))[0][ti] * .4 - .72) * 3.2, 0, 1) * dac
    cham = (nhieu(n.shape, (2, 2)) > .79) & (rng.random(n.shape) > .45); gan = np.exp(-np.maximum(np.abs(n) - nua, 0) / np.where(yy > p0[1] + u[1] * t, 11, 6)) * ((t > -toe) & (t < dai + toe)); return np.maximum(m, cham * gan * .7 * bui)
def lop(m, mau, a=1.): o = Image.new("RGBA", m.shape[::-1], mau); o.putalpha(Image.fromarray((np.clip(m * a, 0, 1) * 255).astype("uint8"))); return o
def net():      # khung hình = chỗ đặt trên khung 1920 x 1080, xem LOP
    q = np.zeros((36, 40)); i = Image.new("L", (40, 36)); ImageDraw.Draw(i).polygon([(9, 4), (31, 18), (9, 32)], fill=255); q = np.asarray(i) / 255 * np.where(nhieu((36, 40), (2, 2)) < .2, .5, 1)
    return {"menu-net-phan": lop(quet((760, 50), (30, 26), (730, 23), (3, 7), .95, .9, 24), NGA), "menu-vet-chon": lop(np.maximum(quet((530, 80), (48, 32), (480, 29), (34, 44), .85, .3, 44), quet((530, 80), (56, 52), (460, 50), (30, 40), .8, .3, 40)), TIM, .55), "menu-gach-cam": lop(quet((220, 30), (16, 14), (198, 12), (4, 8), 1, .7, 14), CAM), "menu-mui-ten": lop(q, CAM)}
F = lambda n, d=500: (lambda f: (f.set_variation_by_axes([d]), f)[1])(ImageFont.truetype(str(GAME / "phong/montserrat.woff"), n))
# x, y là tâm dòng chữ tính từ mép trái. pc: khung 1920 x 1080. dt: CSS px, điện thoại nằm ngang. cao: chiều cao vùng bấm.
VT = {"1920x1080": dict(logo=[150, 300, 690], net=[-34, 77], k=1., dong=[["Chơi tiếp", 459, 40, 60], ["phu", 513, 22, 24], ["Thế giới mới", 565, 30, 56], ["Cách chơi", 621, 30, 56], ["Cài đặt", 677, 30, 56]]),
      "844x390": dict(logo=[44, 62, 300], net=[-15, 33], k=.62, dong=[["Chơi tiếp", 142, 25, 46], ["phu", 170, 15, 18], ["Thế giới mới", 206, 19, 44], ["Cách chơi", 250, 19, 44], ["Cài đặt", 294, 19, 44]]),
      "750x260": dict(logo=[44, 18, 250], net=[-13, 27], k=.55, dong=[["Chơi tiếp", 82, 23, 42], ["phu", 109, 14, 16], ["Thế giới mới", 138, 18, 40], ["Cách chơi", 178, 18, 40], ["Cài đặt", 218, 18, 40]])}
def min_nen(i):      # tan hẳn vào màu nền ở mép trái và trên, nhiễu nhẹ để nấc màu cuối không thành đường thẳng
    a = np.asarray(i, "f4"); r = lambda v, p, q: (lambda u: u * u * (3 - 2 * u))(np.clip((v - p) / (q - p), 0, 1)); k = r(np.arange(1920), 290, 720)[None, :, None] * r(np.arange(1080), 170, 290)[:, None, None]; return Image.fromarray((np.array(NEN) + (a - NEN) * k + ((nhieu((1080, 1920), (70, 70)) - .5) * 1.1 + (rng.random((1080, 1920)) - .5) * .5)[..., None] * (4 * k * (1 - k))).round().clip(0, 255).astype("uint8"))
def phu_kin(nen, w, h): k = max(w / 1920, h / 1080); i = nen.resize((round(1920 * k), round(1080 * k)), Image.LANCZOS); x, y = i.width - w, round((i.height - h) * .6); return i.crop((x, y, x + w, y + h))      # object-fit: cover; object-position: 100% 60%
tp = lambda a, b: (lambda f: (max(f(a), f(b)) + .05) / (min(f(a), f(b)) + .05))(lambda c: float(np.dot([(v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4) for v in np.array(c, float) / 255], [.2126, .7152, .0722])))
def man(ten, X, nen, s, chon="Chơi tiếp", dong=None, phu="Ember, ngày 12, buổi Chiều"):      # s: vẽ gấp s lần
    w, h = map(int, ten.split("x")); v = VT[ten]; o = phu_kin(nen, w * s, h * s).convert("RGBA"); k = v["k"] * s; lx, ly, lr = (q * s for q in v["logo"])
    def dat(i, x, y, kx=k): i = i.convert("RGBa").resize((max(1, round(i.width * kx)), max(1, round(i.height * k))), Image.LANCZOS).convert("RGBA"); o.alpha_composite(i, (max(0, round(x)), round(y)))
    g = Image.open(GAME / "anh/the-novent-logo.png").convert("RGBA"); kn = lr / 690; n = X["menu-net-phan"]; n = n.resize((round(n.width * kn), round(n.height * k)), Image.LANCZOS); o.alpha_composite(n, (round(lx + v["net"][0] * s), round(ly + v["net"][1] * s)))
    o.alpha_composite(g.resize((round(lr), round(g.height * lr / g.width)), Image.LANCZOS), (round(lx), round(ly))); d = ImageDraw.Draw(o); kq = []
    for t, y, co, _ in dong or v["dong"]:
        t = phu if t == "phu" else t; la = t == phu; c = t == chon; dam = 700 if c or (co == v["dong"][0][2]) else 500; f = F(round(co * s), dam); x = lx + (48 * k if c or la and chon in ("Chơi tiếp", "Bắt đầu") else 0); y *= s
        if c: dat(X["menu-vet-chon"], lx - 60 * k, y - 40 * k); dat(X["menu-gach-cam"], x - 18 * k, y + co * s * .35, (d.textlength(t, font=f) + 40 * k) / 220); dat(X["menu-mui-ten"], lx - 3 * k, y - 18 * k)
        b = d.textbbox((x, y), t, font=f, anchor="lm"); m = np.percentile(np.asarray(o.crop(b).convert("RGB")).reshape(-1, 3), 99, axis=0); mau = CAM if c else PHU if la else NGA; kq.append(tp(mau, m)); d.text((x, y), t, font=f, fill=mau, anchor="lm"); assert b[2] < w * s * .5 and b[3] < h * s, (ten, t)
    assert min(kq) >= 4.5, (ten, kq); print(ten, "tương phản thấp nhất", round(min(kq), 1)); return o.convert("RGB")
if __name__ == "__main__":
    nen = min_nen(Image.open(D / "goc/nen-kho.png").convert("RGB")); X = net(); (D / "xuat").mkdir(exist_ok=True)
    nen.save(D / "xuat/menu-nen.webp", quality=92, method=6); nen.resize((1280, 720), Image.LANCZOS).save(D / "xuat/menu-nen-nhe.webp", quality=88, method=6); [i.save(D / f"xuat/{k}.webp", quality=90, alpha_quality=95, method=6) for k, i in X.items()]
    (D / "xuat/vi-tri.json").write_text(json.dumps(dict(ghi_chu="GD-194. Dòng: [chữ, y tâm, cỡ chữ, cao vùng bấm]. logo: [x, y, rộng]. net: nét phấn dời so với góc logo. k: tỉ lệ các hình nét so với khung 1920.", man=VT), ensure_ascii=False, indent=1) + "\n", "utf8", newline="\n")
    N, N2 = (Image.open(D / f"xuat/{t}.webp").convert("RGB") for t in ("menu-nen", "menu-nen-nhe")); X = {k: Image.open(D / f"xuat/{k}.webp").convert("RGBA") for k in X}
    A = man("1920x1080", X, N, 1); B = man("844x390", X, N2, 2); C = man("750x260", X, N2, 2); v = VT["844x390"]["dong"]; E = man("844x390", X, N2, 2, chon="Bắt đầu", phu="Chương 1, chơi một mình", dong=[["Bắt đầu", *v[0][1:]], v[1], ["Cách chơi", *v[2][1:]], ["Cài đặt", *v[3][1:]]]); G = man("750x260", X, N2, 2, chon="Cách chơi")
    for t, i in (("1920x1080", A), ("844x390", B), ("750x260", C)): i.save(D / f"mau-{t}.png")
    o = Image.new("RGB", (1900, 2130), "#ECEAF0"); d = ImageDraw.Draw(o); chu = lambda x, y, t: d.text((x, y), t, "#1D2045", F(24, 700)); chu(30, 16, "Máy tính 1920 x 1080"); o.paste(A.resize((1840, 1035), Image.LANCZOS), (30, 54))
    for (t, i), (x, y) in zip((("Điện thoại 844 x 390, có ván lưu", B), ("Điện thoại 844 x 390, chưa có ván lưu", E), ("Điện thoại 750 x 260", C), ("750 x 260, đang chọn Cách chơi", G)), ((30, 1110), (960, 1110), (30, 1590), (960, 1590))): chu(x, y, t); o.paste(i.resize((910, round(910 * i.height / i.width)), Image.LANCZOS), (x, y + 38))
    o.crop((0, 0, 1900, 1970)).save(D / "to-menu.png")
