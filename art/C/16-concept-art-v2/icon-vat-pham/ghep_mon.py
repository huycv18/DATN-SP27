"""ART-42: món ghép từ hình đã có, không sinh lại. Chạy sau xu_ly.py. python -X utf8 ghep_mon.py
SMP, LIV cắt từ driftlife/trang-thai/gen (chỉ đọc). CGO dùng thùng của CGO-101."""
import importlib.util
import sys
from concurrent.futures import ThreadPoolExecutor

from PIL import Image, ImageChops, ImageDraw
from scipy import ndimage

from xu_ly import H, luu, np

spec = importlib.util.spec_from_file_location("dung", H.parent / "driftlife" / "trang-thai" / "dung.py")
D = importlib.util.module_from_spec(spec)
sys.dont_write_bytecode = True
spec.loader.exec_module(D)
KEM, MUC = "#F3EFE6", "#1B2344"
SANG = (216, 226, 245)  # viền sáng Driftlife trên nền tối, theo dung.py


def loai(ten, **o):
    """Tách nền tờ sáu dáng của một loài rồi cắt các ô cần dùng."""
    im = D.tach(D.T / f"gen/{ten}.png", *((True, 25) if "moth" in ten else ()))
    return {k: D.cat(im, v) for k, v in o.items()}


with ThreadPoolExecutor(4) as pool:
    viec = [
        pool.submit(loai, "driftmoth-a-1", song=(30, 570, 400, 840), nghi=(470, 100, 770, 370)),
        pool.submit(loai, "skitter-ray-b-1", song=(0, 80, 430, 380), khay=(1280, 570, 1650, 840)),
        pool.submit(loai, "sting-krill-a-1", song=(405, 50, 850, 410), khay=(1170, 515, 1650, 860)),
        pool.submit(loai, "arc-eel-a-1", song=(445, 60, 850, 370), khay=(1338, 590, 1672, 860)),
    ]
    moth, ray, krill, eel = (v.result() for v in viec)
moth = {k: D.ve_to_1(v, "moth") for k, v in moth.items()}
krill["song"] = D.ve_to_1(krill["song"], "krill")
eel["song"] = D.dam_mau(eel["song"])

# Mẫu chết: khay mẫu có sẵn
for ma, ten, h in ((112, "ray", ray), (113, "krill", krill), (114, "eel", eel)):
    luu(h["khay"], f"ic_smp{ma}_mau_chet_{ten}", 512, 448)


def ha_long_khay(ten, xac=(), ho=None):
    """Hạ tối lòng khay để xác xám nổi lên ở 48 px. Lòng khay là vùng loang tới nét mực và vành sáng.
    xac: đa giác ôm con vật khi viền của nó hở, ho: hộp bầu dục là lòng khay nằm trong đa giác đó."""
    p = H / f"{ten}.png"
    a = np.array(Image.open(p).convert("RGBA")).astype(float)
    v = a[..., :3]
    L = ndimage.gaussian_filter(v.mean(-1), 1)
    mo_san = (L > 66) & (L < 150) & (a[..., 3] > 200) & (v[..., 2] - v[..., 0] > 8)
    nhan, _ = ndimage.label(ndimage.binary_erosion(mo_san, iterations=4))  # co 4 px để khe đứt nét không thông sang xác
    # hạt (y, x): bốn góc trong của khay, xác không với tới
    hat = {nhan[y, x] for x, y in ((140, 300), (245, 80), (338, 153), (252, 441))} - {0}
    san = ndimage.binary_dilation(np.isin(nhan, list(hat)), iterations=5) & (mo_san | (L <= 66))
    if xac:
        m = Image.new("L", (512, 512))
        d = ImageDraw.Draw(m)
        d.polygon(xac, fill=1)
        d.ellipse(ho, fill=0)
        san &= np.array(m) == 0
    assert .08 < san.mean() < .2, f"{ten}: tách lòng khay sai, {san.mean():.3f}"
    v *= 1 - .4 * ndimage.gaussian_filter(san.astype(float), 1)[..., None]
    Image.fromarray(a.clip(0, 255).astype("uint8"), "RGBA").save(p, optimize=True)


for t in ("ic_smp111_mau_chet", "ic_smp113_mau_chet_krill", "ic_smp114_mau_chet_eel"):
    ha_long_khay(t)
RAY = [(113, 279), (148, 256), (180, 219), (233, 189), (308, 181), (372, 184), (410, 222), (410, 257), (378, 272), (341, 266), (348, 297), (329, 320), (287, 318), (207, 327), (143, 325), (132, 297)]
ha_long_khay("ic_smp112_mau_chet_ray", RAY, (341, 208, 389, 248))


def co(im, dai):
    k = dai / max(im.size)
    return im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)


def net(to, ds, day, mau):
    """Nét cong mềm qua các điểm, vẽ phóng 4 lần."""
    lop = Image.new("RGBA", (to.width * 4, to.height * 4))
    d = ImageDraw.Draw(lop)
    r = day * 2
    for (x0, y0), (x1, y1) in zip(ds, ds[1:]):
        for t in np.linspace(0, 1, max(2, int(np.hypot(x1 - x0, y1 - y0) * 2))):
            x, y = (x0 + (x1 - x0) * t) * 4, (y0 + (y1 - y0) * t) * 4
            d.ellipse((x - r, y - r, x + r, y + r), fill=mau)
    to.alpha_composite(lop.resize(to.size, Image.LANCZOS))


# Mẫu sống: con vật màu tươi, viền sáng, hai cặp vệt động. Không bình, không lồng
# vệt: (tâm x, tâm y, bán kính, góc đầu, góc cuối) theo độ, trên khung 512
SONG = {
    "ic_liv111_mau_song": (moth["song"], 392, [(256, 262, 214, 196, 226), (256, 262, 240, 200, 222), (256, 262, 214, 318, 348), (256, 262, 240, 322, 344)]),
    "ic_liv112_mau_song_ray": (ray["song"], 440, [(250, 250, 200, 228, 256), (250, 250, 226, 232, 252), (250, 250, 200, 48, 76), (250, 250, 226, 52, 72)]),
    "ic_liv113_mau_song_krill": (krill["song"], 430, [(262, 252, 205, 318, 344), (262, 252, 231, 322, 340), (262, 252, 205, 128, 154), (262, 252, 231, 132, 150)]),
    "ic_liv114_mau_song_eel": (eel["song"], 430, [(262, 262, 190, 300, 330), (262, 262, 216, 304, 326), (262, 262, 200, 140, 168), (262, 262, 226, 144, 164)]),
}
for ten, (im, dai, vet) in SONG.items():
    o = Image.new("RGBA", (512, 512))
    for cx, cy, r, a, b in vet:
        ds = [(cx + r * np.cos(t), cy + r * np.sin(t)) for t in np.radians(np.linspace(a, b, 24))]
        net(o, ds, 17, MUC)
        net(o, ds, 9, KEM)
    m = D.vien(co(im, dai), 6, SANG)
    o.alpha_composite(m, ((512 - m.width) // 2, (512 - m.height) // 2))
    luu(o, ten, 512, 448)

# Hàng bán. Tọa độ đo trên ic_cgo113_hang_nuoc.png vì thùng này lộ nhiều vành nhất
thung = Image.open(H / "ic_cgo113_hang_nuoc.png").convert("RGBA")
MEP = [(75, 167), (79, 174), (115, 182), (165, 196), (231, 212), (290, 227), (304, 229), (318, 226), (336, 213), (440, 143), (444, 134)]
MIENG = MEP + [(440, 126), (418, 118), (300, 97), (196, 74), (178, 76), (150, 98), (118, 125), (80, 157), (75, 162)]
VANH = [(42, 172), (46, 162), (82, 139), (148, 83), (180, 60), (196, 57), (300, 81), (440, 109), (466, 121), (476, 142), (476, 190), (40, 190)]


def mat_na(ds, co=512):
    m = Image.new("L", (co * 4, co * 4))
    ImageDraw.Draw(m).polygon([(x * 4, y * 4) for x, y in ds], fill=255)
    return m.resize((co, co), Image.LANCZOS)


truoc = thung.copy()  # mặt trước thùng: mọi thứ dưới mép trong
truoc.putalpha(ImageChops.multiply(thung.getchannel("A"), mat_na([(0, 167), *MEP, (512, 134), (512, 512), (0, 512)])))
sau = Image.new("RGBA", (512, 512))  # vành xa và lòng thùng, vẽ lại vì nước che mất
sau.paste(Image.new("RGBA", (512, 512), "#EFE6DD"), (0, 0), mat_na(VANH))
net(sau, VANH[:-2], 4, MUC)
sau.paste(Image.new("RGBA", (512, 512), "#3E4768"), (0, 0), mat_na(MIENG))
net(sau, [*MIENG, MIENG[0]], 4, MUC)
tren = mat_na([(0, 0), (512, 0), (512, 134), *MEP[::-1], (0, 167)])  # vùng món được hiện


def hang(ten, ds):
    """ds: (ảnh, cạnh dài, tâm x, đỉnh y, xoay)."""
    o = sau.copy()
    lop = Image.new("RGBA", (512, 512))
    for im, dai, cx, dinh, xoay in ds:
        m = im.crop(im.getbbox(alpha_only=True)).rotate(xoay, Image.BICUBIC, expand=True)
        m = co(m.crop(m.getbbox(alpha_only=True)), dai)
        nen = Image.new("RGBA", (512, 512))
        nen.paste(m, (round(cx - m.width / 2), dinh))
        lop.alpha_composite(nen)
    lop.putalpha(ImageChops.multiply(lop.getchannel("A"), tren))
    o.alpha_composite(lop)
    o.alpha_composite(truoc)
    net(o, MEP, 4, MUC)
    a = np.array(o)
    assert not a[:20, :, 3].any(), f"{ten}: món chạm mép trên"
    luu(o, ten, 512, 448 if o.getbbox(alpha_only=True)[3] - o.getbbox(alpha_only=True)[1] <= 448 else 456)


mo = lambda t: Image.open(H / f"{t}.png").convert("RGBA")
hang("ic_cgo102_hang_cap", [(mo("ic_res102_day_cap"), 300, 262, 36, 0)])
hang("ic_cgo103_hang_quang", [(mo("ic_res103_quang_sat"), 200, 335, 48, 0), (mo("ic_res103_quang_sat"), 215, 205, 72, 40)])
hang("ic_cgo104_hang_bang", [(mo("ic_res105_bang_duc"), 215, 335, 40, 0), (mo("ic_res105_bang_duc"), 215, 200, 70, 10)])
hang("ic_cgo109_hang_do_trai_dat", [(mo("ic_res106_do_trai_dat"), 275, 262, 36, 0)])
con = lambda im, dai: D.vien(co(im, dai), 5, SANG)
hang("ic_cgo151_hang_driftmoth", [(con(moth["nghi"], 235), 235, 265, 38, 0)])
hang("ic_cgo152_hang_skitter_ray", [(con(ray["song"], 340), 340, 270, 36, 0)])
hang("ic_cgo153_hang_sting_krill", [(con(krill["song"], 320), 320, 262, 36, 0)])
hang("ic_cgo154_hang_arc_eel", [(con(eel["song"], 430), 430, 365, 36, 0)])


# Điểm khai thác đánh node: nứt 1, nứt 2, vỡ. Cùng một bộ mảnh nên vết nứt chính là chỗ sẽ tách
def vo_dan(ten, tam, hat, giong):
    """tam: chỗ dụng cụ chạm. hat: tâm các mảnh. giong: hạt ngẫu nhiên cho đường răng cưa."""
    im = mo(ten)
    a = np.array(im)
    y, x = np.mgrid[:512, :512].astype(float)
    r = np.random.default_rng(giong)
    lech = [sum(ndimage.gaussian_filter(r.standard_normal((512, 512)), s) * s * k for s, k in ((14, 22), (4, 5))) for _ in range(2)]
    manh = np.argmin([np.hypot(x + lech[0] - hx, y + lech[1] - hy) for hx, hy in hat], 0)
    ranh = ndimage.maximum_filter(manh, 3) != ndimage.minimum_filter(manh, 3)
    trong = ndimage.binary_erosion(a[..., 3] > 200, iterations=5)
    xa = np.hypot(x - tam[0], y - tam[1])
    for so, bk, day in ((1, 120, 5), (2, 999, 8)):
        rong = ndimage.binary_dilation(ranh & (xa < bk), iterations=day // 2) & trong
        sang = np.roll(rong, (3, 3), (0, 1)) & trong & ~rong
        b = a.astype(float)
        for m, mau, manhme in ((sang, (240, 244, 252), .75), (rong, (27, 35, 68), 1)):
            w = ndimage.gaussian_filter(m.astype(float), .7)[..., None] * manhme
            b[..., :3] = b[..., :3] * (1 - w) + np.array(mau) * w
        Image.fromarray(b.clip(0, 255).astype("uint8"), "RGBA").save(H / f"{ten}_nut{so}.png", optimize=True)
    o = Image.new("RGBA", (512, 512))
    giua = np.array([256, 256])
    for i, h in enumerate(hat):
        m = Image.fromarray(np.where((manh == i) & ~ranh, a[..., 3], 0).astype("uint8"))
        q = im.copy()
        q.putalpha(m)
        if not q.getbbox(alpha_only=True):
            continue
        bb = q.getbbox(alpha_only=True)
        q = q.crop(bb)
        q = q.resize((round(q.width * .72), round(q.height * .72)), Image.LANCZOS).rotate(r.uniform(-16, 16), Image.BICUBIC, expand=True)
        q = D.vien(q, 2, (27, 35, 68))
        c = giua + (np.array([(bb[0] + bb[2]) / 2, (bb[1] + bb[3]) / 2]) - giua) * 1.0
        o.alpha_composite(q, (max(0, round(c[0] - q.width / 2)), max(0, round(c[1] - q.height / 2))))
    luu(o, f"{ten}_vo", 512, 448)


vo_dan("ic_slv102_mach_quang", (250, 190), [(120, 170), (240, 110), (380, 120), (110, 300), (230, 250), (350, 260), (430, 330), (190, 390), (320, 400)], 3)
vo_dan("ic_slv103_tang_bang", (250, 230), [(190, 130), (330, 110), (110, 220), (250, 220), (400, 190), (110, 340), (250, 350), (380, 320), (250, 440)], 5)
vo_dan("ic_slv105_tam_vo", (230, 235), [(90, 250), (190, 220), (300, 200), (400, 180), (140, 320), (250, 300), (360, 270), (450, 230)], 8)
print("xong")
