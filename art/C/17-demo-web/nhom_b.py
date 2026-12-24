"""ART-53 nhóm B: icon, dụng cụ, điểm khai thác cho Demo web, lấy từ concept đã duyệt. python -I -X utf8 nhom_b.py
Không sinh ảnh. Chỉ đọc C/16-concept-art-v2. Ghi vào greybox-web/anh/tam-concept/B/ và to-kiem-B.png."""
import ast
import importlib.util
import json
import re
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFont, ImageOps

sys.path.insert(0, str(Path(__file__).resolve().parent))  # python -I không tự thêm thư mục này
import tach_driftlife
from scipy import ndimage

sys.dont_write_bytecode = True
T = Path(__file__).resolve().parent
ART = T.parents[1]
CC = ART / "C" / "16-concept-art-v2"
ICON, TB = CC / "icon-vat-pham", CC / "trang-bi"
RA = ART.parent / "projects" / "game-moi" / "greybox-web" / "anh" / "tam-concept" / "B"
RA.mkdir(parents=True, exist_ok=True)
PX, LE = 216, 4  # px mỗi u trong file, lề trong suốt
khai = {}


def mo(p):
    return Image.open(p).convert("RGBA")


def ghi(im, ten, nguon, **them):
    a = np.array(im)
    a[..., 3][a[..., 3] < 12] = 0  # bụi alpha của bước thu nhỏ
    im = Image.fromarray(a)
    b = im.getbbox(alpha_only=True)
    assert min(b[0], b[1], im.width - b[2], im.height - b[3]) >= 2, f"{ten}: hình chạm mép {b} {im.size}"
    im.save(RA / f"{ten}.webp", quality=90, alpha_quality=100, method=6)
    khai[ten] = {"file": f"tam-concept/B/{ten}.webp", **them, "nguon": nguon.relative_to(ART).as_posix()}
    return im


def o128(im):
    """128 x 128, cạnh dài 116 px, tâm hình giữa ô. Lề nhỏ hơn master để còn đọc được ở 48 px."""
    m = ImageOps.contain(im.crop(im.getbbox(alpha_only=True)), (116, 116), Image.LANCZOS)
    o = Image.new("RGBA", (128, 128))
    o.paste(m, ((128 - m.width) // 2, (128 - m.height) // 2))
    return o


def icon(p, ten):
    ghi(o128(MOI[ten] if ten in MOI else mo(p)), ten, (CHOT if ten.startswith("CGO") else T / "tach_driftlife.py") if ten in MOI else p, type="icon")


CHOT = CC / "driftlife" / "chinh" / "v2"
# mã -> (dáng, cạnh dài, tâm x, đỉnh y) trong thùng, trên khung 512 của ghep_mon.py
HANG = {"CGO-151": ("driftmoth-canh-giac", 285, 262, 36), "CGO-152": ("skitter-ray-te-liet-b3", 290, 266, 34), "CGO-153": ("sting-krill-canh-giac", 272, 278, 34), "CGO-154": ("arc-eel-thuong", 335, 262, 34)}


def hang_driftlife():
    """Bốn icon hàng Driftlife theo con vật bản chốt. Dùng lại đúng cái thùng và hàm xếp món của ghep_mon.py, chỉ thay con vật."""
    # shortcut: rút mã bằng ast như hinh_vo, vì import ghep_mon.py là nó ghi đè kho icon
    giu = {"co", "net", "mat_na", "hang", "KEM", "MUC", "SANG", "thung", "MEP", "MIENG", "VANH", "truoc", "sau", "tren"}

    def can(n):
        if isinstance(n, ast.FunctionDef):
            return n.name in giu
        if isinstance(n, ast.Assign):
            return {getattr(e, "id", "") for t in n.targets for e in getattr(t, "elts", [t])} <= giu
        ten = {e.id for e in ast.walk(n) if isinstance(e, ast.Name)} if isinstance(n, ast.Expr) else set()
        return bool(ten & {"sau", "truoc"})

    cay = ast.parse((ICON / "ghep_mon.py").read_text("utf8"))
    cay.body = [n for n in cay.body if can(n)]
    ra = {}
    moi = {"np": np, "Image": Image, "ImageDraw": ImageDraw, "ImageChops": ImageChops, "H": ICON, "luu": lambda im, ten, *_: ra.__setitem__(ten, im)}
    exec(compile(cay, "hang", "exec"), moi)
    for ma, (dang, dai, x, y) in HANG.items():
        m = moi["co"](mo(CHOT / f"{dang}.png"), dai)
        moi["hang"](ma, [(tach_driftlife.dung.vien(m, 5, moi["SANG"]), dai, x, y, 0)])
    return ra


# ---- 46 icon. Bảy SLV thêm đuôi _icon vì tên trần dành cho hình trên map
MOI = tach_driftlife.icon() | hang_driftlife()  # LIV, SMP 111 đến 114 và CGO-151 đến 154 vẽ theo con vật bản chốt (ART-61)
nguon = [p for p in sorted(ICON.glob("ic_*.png")) if not re.search(r"_nut\d$|slv10[235]\w*_(quang|bang|vo)_vo$", p.stem)]
nguon += sorted(ICON.glob("gp_sty*.png"))
for p in nguon:
    chu, so = re.match(r"(?:ic|gp)_([a-z]{3})(\d{3})_", p.name).groups()
    icon(p, f"{chu.upper()}-{so}" + ("_icon" if chu == "slv" else ""))
assert len(khai) == 46, len(khai)


# ---- điểm khai thác và hòm: bốn trạng thái dùng chung một khung cắt nên đổi trạng thái không giật chỗ
def hinh_vo():
    """Bản _vo.png trong kho đã phóng lại cho vừa ô icon nên lệch tỉ lệ. Chạy lại đúng hàm vo_dan của ghep_mon.py và lấy hình trước bước phóng."""
    # shortcut: rút hàm bằng ast vì ghep_mon.py ghi đè icon khi import. Đổi tên vo_dan hoặc luu bên đó thì sửa ở đây
    s = importlib.util.spec_from_file_location("dung_driftlife", CC / "driftlife" / "trang-thai" / "dung.py")
    D = importlib.util.module_from_spec(s)
    s.loader.exec_module(D)
    ra = {}
    cay = ast.parse((ICON / "ghep_mon.py").read_text("utf8"))
    cay.body = [n for n in cay.body if isinstance(n, ast.FunctionDef) and n.name == "vo_dan" or isinstance(n, ast.Expr) and isinstance(n.value, ast.Call) and getattr(n.value.func, "id", "") == "vo_dan"]
    assert len(cay.body) == 4

    class Anh:
        """Image giả: ảnh tạo từ mảng không ghi file, để không đụng vào kho icon."""

        def __getattr__(self, k):
            return getattr(Image, k)

        def fromarray(self, *a):
            im = Image.fromarray(*a)
            im.save = lambda *_, **__: None
            return im

    exec(compile(cay, "vo_dan", "exec"), {"np": np, "ndimage": ndimage, "Image": Anh(), "D": D, "H": ICON, "mo": lambda t: mo(ICON / f"{t}.png"), "luu": lambda im, ten, *_: ra.__setitem__(ten, im)})
    return ra


DIEM = [  # mã, file, cỡ cạnh dài theo u (vat-pham.md)
    ("SLV-101", "ic_slv101_manh_vo_troi", .7), ("SLV-102", "ic_slv102_mach_quang", 1.5), ("SLV-103", "ic_slv103_tang_bang", 1.4),
    ("SLV-104", "ic_slv104_hom_vo", .8), ("SLV-105", "ic_slv105_tam_vo", 2.2), ("SLV-111", "ic_slv111_hom_seed", .75), ("SLV-112", "ic_slv112_kho_gia_co", 1.1),
]
# ART-58: ba hòm tính theo bề ngang, không theo cạnh dài. Số là độ nở nét mực trên ảnh gốc 512 px, bù phần nét mảnh đi khi thu
HOM = {"SLV-104": 1.7, "SLV-111": 1.2, "SLV-112": 1.4}


def to_net(im, no):
    """Nở nét mực dài (viền, cạnh) vào trong thêm `no` px. Đường may, ốc, dấu x là mảng nhỏ nên giữ nguyên. Bóng ngoài không đổi."""
    a = np.array(im).astype(float)
    toi = np.clip((92 - a[..., :3].mean(2)) / 30, 0, 1) * (a[..., 3] / 255)
    nhan, _ = ndimage.label(toi > .4, structure=np.ones((3, 3)))
    dai = np.bincount(nhan.ravel()) > 700
    dai[0] = False
    net = dai[nhan]
    muc = np.median(a[net][:, :3], 0)
    d = ndimage.distance_transform_edt(~net)
    w = np.clip(no + .5 - d, 0, 1)[..., None] * (~net)[..., None]
    a[..., :3] = a[..., :3] * (1 - w) + np.minimum(a[..., :3], muc) * w
    return Image.fromarray(a.round().astype("uint8"), "RGBA")


VO = hinh_vo()
tren_map = []
for ma, ten, u in DIEM:
    goc = mo(ICON / f"{ten}.png")
    if ma in HOM:
        goc = to_net(goc, HOM[ma])
    bo = [("", goc, None, ICON / f"{ten}.png")]
    if f"{ten}_vo" in VO:
        bo += [(f"_n{i}", mo(ICON / f"{ten}_nut{i}.png"), f"n{i}", ICON / f"{ten}_nut{i}.png") for i in (1, 2)]
        bo.append(("_vo", VO[f"{ten}_vo"], "done", ICON / "ghep_mon.py"))
    b = goc.getbbox(alpha_only=True)
    k = u * PX / (b[2] - b[0] if ma in HOM else max(b[2] - b[0], b[3] - b[1]))
    hop = [im.getbbox(alpha_only=True) for _, im, _, _ in bo]
    # tâm ngang của khung là tâm hình nguyên, vì code lấy giữa bề ngang làm điểm neo
    cx, rong = (b[0] + b[2]) / 2, max(max(((b[0] + b[2]) / 2 - h[0], h[2] - (b[0] + b[2]) / 2)) for h in hop)
    y0, y1 = min(h[1] for h in hop), max(h[3] for h in hop)
    W, C = (4 * int(np.ceil((v * k + 2 * LE + 2) / 4)) for v in (2 * rong, y1 - y0))
    x0, yt = cx - W / 2 / k, (y0 + y1) / 2 - C / 2 / k
    # tâm chân đế: camera xiên 45 độ, chân lấp hết bề ngang W thì tâm cách mép dưới 0,354 W, vật dẹt thì lấy giữa hình
    day = (yt + C / k - b[3]) * k
    neo = round(day + min(.354 * (b[2] - b[0]) * k, (b[3] - b[1]) * k / 2))
    for duoi, im, tt, p in bo:
        # biến đổi trên alpha nhân sẵn, để mép không kéo màu nền trong suốt vào
        o = im.convert("RGBa")
        lon = Image.new("RGBa", (im.width * 2, im.height * 2))  # nới khung vì ô cắt có thể thò ra ngoài ảnh gốc
        lon.paste(o, (im.width // 2, im.height // 2))
        x, y = x0 + im.width // 2, yt + im.height // 2
        o = lon.resize((W, C), Image.LANCZOS, box=(x, y, x + W / k, y + C / k)).convert("RGBA")
        ghi(o, ma + duoi, p, type="sprite", pxPerU=PX, anchorUp=neo, base={"w": .8, "d": .8}, **({"state": tt} if tt else {}))
        tren_map.append(ma + duoi)

# ---- bảy dụng cụ: hình cầm tay 216 px mỗi u, tâm ảnh đúng chỗ nắm. Icon 128 riêng
DUNG = [  # mã, file, cạnh dài theo chiều cao Việt 1 u và điểm nắm (x, y) lấy từ trang-bi/ghep.py
    ("TOL-601", "plasma_tether", .40, (.75, .76)), ("TOL-602", "stasis_gun", .35, (.83, .62)), ("TOL-603", "plasma_rifle", .72, (.73, .52)),
    ("TOL-604", "mining_drill", .45, (.73, .71)), ("TOL-605", "thermal_cutter", .45, (.73, .71)), ("TOL-606", "salvage_cutter", .45, (.75, .70)), ("TOL-401", "bo_kich_nguon", .35, (.49, .08)),
]
for ma, ten, u, (tx, ty) in DUNG:
    p = TB / f"gp_{ten}.png"
    im = mo(p)
    b = im.getbbox(alpha_only=True)
    k = u * PX / max(b[2] - b[0], b[3] - b[1])
    tx, ty = tx * im.width, ty * im.height
    W = 4 * int(np.ceil((2 * max(tx - b[0], b[2] - tx) * k + 2 * LE + 2) / 4))
    C = 4 * int(np.ceil(((b[3] - b[1]) * k + 2 * LE + 2) / 4))
    m = im.crop(b).resize((round((b[2] - b[0]) * k), round((b[3] - b[1]) * k)), Image.LANCZOS)
    o = Image.new("RGBA", (W, C))
    y = (C - m.height) // 2
    o.paste(m, (round(W / 2 - (tx - b[0]) * k), y))
    ghi(o, ma, p, type="sprite", pxPerU=PX, anchorUp=round(C - y - (ty - b[1]) * k), huong="trai")
    icon(p, f"{ma}_icon")

# ---- mười icon nâng cấp chương 1 (vat-pham.md, bảng UPG)
MANH = CC / "trang-bi-mac" / "manh"


def dau_nang_cap(co=52):
    """Mũi tên lên có thân, trên bảng lục giác. Không dùng vạch chevron vì đó là độ hiếm, không dùng tròn, vuông, tam giác, thoi vì đó là slot người chơi."""
    S = co * 8
    o = Image.new("RGBA", (S, S))
    d = ImageDraw.Draw(o)
    luc = lambda r: [(S / 2 + r * S * np.cos(g), S / 2 + r * S * np.sin(g)) for g in np.radians(np.arange(6) * 60 + 30)]
    for ban_kinh, mau in ((.5, "#141B30"), (.45, "#F3EFE6"), (.385, "#1F7F70")):
        d.polygon(luc(ban_kinh), fill=mau)
    d.polygon([(x * S, y * S) for x, y in ((.5, .2), (.73, .47), (.585, .47), (.585, .77), (.415, .77), (.415, .47), (.27, .47))], fill="#F3EFE6")
    return o.resize((co, co), Image.LANCZOS)


def lap(cao, *ds):
    """Ghép mảnh trang bị mặc: (tên, tỉ lệ, tâm x, đỉnh y, lật)."""
    o = Image.new("RGBA", (700, cao))
    for ten, k, cx, y, lat in ds:
        m = mo(MANH / f"{ten}.png")
        m = m.resize((round(m.width * k), round(m.height * k)), Image.LANCZOS)
        o.alpha_composite(ImageOps.mirror(m) if lat else m, (round(cx - m.width / 2), y))
    return o


NANG = {
    "UPG-OXY-1": lap(400, ("binh-b1-sau", 1, 350, 10, 0)),
    "UPG-BAG-1": lap(420, ("tui-b1", 1, 350, 10, 0)),
    "UPG-THR-1": lap(620, ("phut-b1", 1.05, 350, 262, 0), ("voi-b1", 1, 350, 10, 0)),  # kèm lửa, vì riêng cái vòi trông như chụp đèn
    "UPG-ENV-1": lap(620, ("giap-dui-b1", .6, 262, 330, 0), ("giap-dui-b1", .6, 438, 330, 1), ("giap-nguc-b1", 1, 350, 10, 0), ("giap-vai-b1", .72, 178, 0, 0), ("giap-vai-b1", .72, 522, 0, 1)),
}
CAP2 = {"UPG-TET-2": "TOL-601", "UPG-DRL-2": "TOL-604", "UPG-THC-2": "TOL-605", "UPG-SVC-2": "TOL-606", "UPG-STA-2": "TOL-602", "UPG-RIF-2": "TOL-603"}
NANG |= {ma: mo(TB / f"gp_{next(t for m, t, *_ in DUNG if m == tol)}.png") for ma, tol in CAP2.items()}
DAU, thuong = dau_nang_cap(), {}
for ma, im in NANG.items():
    thuong[ma] = o128(im)
    o = thuong[ma].copy()
    o.alpha_composite(DAU, (128 - 2 - DAU.width, 128 - 2 - DAU.height))
    ghi(o, ma, TB / f"gp_{next(t for m, t, *_ in DUNG if m == CAP2[ma])}.png" if ma in CAP2 else MANH, type="icon")
assert len(NANG) == 10

(RA / "khai-bao-B.json").write_text(json.dumps({"images": khai}, ensure_ascii=False, indent=1) + "\n", "utf8")

# ---- tự kiểm: đọc lại file đã ghi
doc = {t: mo(RA / f"{t}.webp") for t in khai}
for ma, _, u in DIEM:
    bon = [t for t in tren_map if t.startswith(ma)]
    assert len(bon) in (1, 4) and len({(doc[t].size, khai[t]["anchorUp"]) for t in bon}) == 1, bon
    a = [np.asarray(doc[t])[..., 3] > 128 for t in bon]
    b = doc[ma].getbbox(alpha_only=True)
    assert abs((b[2] - b[0] if ma in HOM else max(b[2] - b[0], b[3] - b[1])) - u * PX) <= 4, (ma, b)
    assert abs((b[0] + b[2]) / 2 - doc[ma].width / 2) <= 1.5, ma
    if len(bon) == 4:  # nứt trùng bóng với hình nguyên, mảnh vỡ nằm trong bóng nguyên và cùng tâm
        print(ma, "IoU nứt", *[round((a[0] & m).sum() / (a[0] | m).sum(), 4) for m in a[1:3]], "vỡ ngoài bóng", round((a[3] & ~a[0]).sum() / a[3].sum(), 3), "lệch tâm px", *[round(float(v), 1) for v in np.subtract(ndimage.center_of_mass(a[3]), ndimage.center_of_mass(a[0]))])
        assert all((a[0] & m).sum() / (a[0] | m).sum() > .995 for m in a[1:3]), ma
nang = sum((RA / f"{t}.webp").stat().st_size for t in khai)
print(len(khai), "hình,", round(nang / 1024), "KB")
assert nang < 1.5 * 1024 * 1024

# ---- tờ kiểm: 108 px mỗi u, rồi 83 px mỗi u (camera thử xa hơn, chờ Lead chốt) trên nền game và nền sáng
f = lambda n, b=False: ImageFont.truetype("segoeuib.ttf" if b else "segoeui.ttf", n)


def viet(cao):
    a = np.array(mo(ART / "C" / "05-nhan-vat" / "style-citizen-sleeper" / "viet-ngoai-d5-mau.png"))
    nhan, n = ndimage.label(np.abs(a[..., :3].astype(int) - a[4, 4, :3].astype(int)).max(-1) <= 7)
    co = np.bincount(nhan.ravel())
    mep = set(np.unique(np.r_[nhan[0], nhan[-1], nhan[:, 0], nhan[:, -1]]))
    a[..., 3][np.isin(nhan, [i for i in range(1, n + 1) if i in mep or co[i] > 600])] = 0
    im = Image.fromarray(a)
    im = im.crop(im.getbbox(alpha_only=True))
    return im.resize((round(im.width * cao / im.height), cao), Image.LANCZOS)


to = Image.new("RGBA", (1920, 1080), "#E4E2DE")
d = ImageDraw.Draw(to)
d.text((24, 6), "Nhóm B, hình tạm từ concept cho Demo web", font=f(24, True), fill="#24304F")
d.text((1896, 12), f"Ảnh AI, concept, chỉ cho Demo web. {len(khai)} hình, {round(nang / 1024)} KB. Màn 1080p, Việt 1 u", font=f(16), fill="#24304F", anchor="ra")
game = mo(ART / "C" / "16-concept-art-v2" / "vanh-dai" / "canh-v1-1.png").resize((1920, 1080), Image.LANCZOS).crop((24, 700, 1896, 1072))
hang1 = ["SLV-101", "SLV-104", "SLV-111", "SLV-112", "SLV-102", "SLV-102_n1", "SLV-102_n2", "SLV-102_vo"] + [m for m, *_ in DUNG[:4]]
hang2 = [t for t in tren_map if t[:7] in ("SLV-103", "SLV-105")] + [m for m, *_ in DUNG[4:]]
kem = Image.new("RGBA", game.size, "#F3EFE6")
for y, cao, pxu, nen, muc in ((42, 344, 108, game, "#F3EFE6"), (390, 272, 83, game, "#F3EFE6"), (666, 272, 83, kem, "#24304F")):
    to.alpha_composite(nen.crop((0, 0, 1872, cao)), (24, y))
    vien = dict(stroke_width=3, stroke_fill="#141B30") if muc == "#F3EFE6" else {}
    V = viet(pxu)
    d.text((1890, y + 4), f"{pxu} px mỗi u", font=f(15, True), fill=muc, anchor="ra", **vien)
    for h, ds in enumerate((hang1, hang2)):
        x, cy = 40, y + 4 + h * cao // 2 + (cao // 2 - 20) // 2
        if not h:
            to.alpha_composite(V, (x, cy - pxu // 2))
            x += V.width + 14
        for t in ds:
            m = doc[t].resize((round(doc[t].width * pxu / PX), round(doc[t].height * pxu / PX)), Image.LANCZOS)
            w = max(m.width, 62)
            to.alpha_composite(m, (x + (w - m.width) // 2, cy - m.height // 2))
            d.text((x + w // 2, y + (h + 1) * cao // 2 - 19), t[4:] if t.startswith("SLV") else t, font=f(13, True), fill=muc, anchor="ma", **vien)
            x += w + (12 if not h else 2)
        assert x < 1900, x
ic = [t for t in khai if khai[t]["type"] == "icon" and t not in NANG]
d.rounded_rectangle((24, 944, 1896, 1074), 12, fill="#24304F")
for i, t in enumerate(ic):  # icon ở cỡ nhỏ nhất là 48 px
    to.alpha_composite(doc[t].resize((48, 48), Image.LANCZOS), (40 + i % 27 * 69, 956 + i // 27 * 58))
to.convert("RGB").save(T / "to-kiem-B.png", optimize=True)
print("xong", len(ic), "icon")

# ---- tờ kiểm icon nâng cấp
to = Image.new("RGBA", (1920, 860), "#24304F")
d = ImageDraw.Draw(to)
d.text((32, 12), "Mười icon nâng cấp chương 1", font=f(26, True), fill="#F3EFE6")
d.text((1888, 20), "Ảnh AI, concept, chỉ cho Demo web, chưa duyệt", font=f(16), fill="#AEB6CC", anchor="ra")
xam = lambda im: Image.merge("RGBA", [*[im.convert("L")] * 3, im.getchannel("A")])
for y, chu in ((60, "Chưa có dấu, 128 px"), (250, "Nâng cấp, 128 px"), (474, "48 px: chưa có dấu, nâng cấp, nâng cấp đen trắng"), (610, "Xếp lẫn với icon thường, 48 px"), (724, "Dấu ở cỡ 128, 64, 48, 32 px")):
    d.text((32, y), chu, font=f(16, True), fill="#AEB6CC")
nho = lambda im, co=48: im.resize((co, co), Image.LANCZOS)
for i, ma in enumerate(NANG):
    x, moi = 40 + i * 187, mo(RA / f"{ma}.webp")
    to.alpha_composite(thuong[ma], (x + 18, 88))
    to.alpha_composite(moi, (x + 18, 278))
    d.text((x + 82, 414), ma, font=f(17, True), fill="#F3EFE6", anchor="ma")
    d.text((x + 82, 438), CAP2.get(ma, "mảnh bậc 1"), font=f(14), fill="#AEB6CC", anchor="ma")
    for j, im in enumerate((thuong[ma], moi, xam(moi))):
        to.alpha_composite(nho(im), (x + 6 + j * 54, 504))
xen = [t for c in zip(NANG, ("RES-101", "COM-104", "SLV-102_icon", "TOL-601_icon", "TOL-604_icon", "CGO-113", "TOL-606_icon", "SMP-191", "ENG-101", "BPR-112")) for t in c]
for i, t in enumerate(xen):
    to.alpha_composite(nho(mo(RA / f"{t}.webp")), (40 + i * 92, 642))
x = 40
for co in (128, 64, 48, 32):
    to.alpha_composite(nho(mo(RA / "UPG-SVC-2.webp"), co), (x, 748 + (96 - min(co, 96)) // 2) if co < 128 else (x, 728 + 4))
    x += co + 24
to.convert("RGB").save(T / "to-kiem-B-nang-cap.png", optimize=True)
