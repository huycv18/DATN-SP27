"""ART-58 nhóm B: tờ kiểm tỉ lệ ba hòm và bảng chân đế. Chạy sau nhom_b.py. python -B -X utf8 ti_le_b.py
Hình cũ lấy từ git (CU). Bản web phóng hình theo Size 0,8 của Node chia base.w, nên ở đây cũng tính đúng như vậy."""
import io
import json
import subprocess
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage

T = Path(__file__).resolve().parent
ART = T.parents[1]
WEB = ART.parent / "projects" / "game-moi" / "greybox-web" / "anh" / "tam-concept" / "B"
CU, PX, NODE = "be27a4c", 83, .8
# mã -> (tên, ngang mới, ngang cũ, dài theo x, rộng theo z, cao). Dài và rộng đo trên hình: bề ngang trên màn bằng 0,707 (x + z)
HOM = {"SLV-104": ("Hòm kỹ thuật vỡ", .8, 1.0, .50, .50, .55), "SLV-111": ("Hòm kỹ thuật Seed", .75, 1.08, .72, .34, .5), "SLV-112": ("Kho Seed gia cố", 1.1, 1.7, .88, .67, .75)}
f = lambda n, b=False: ImageFont.truetype("segoeuib.ttf" if b else "segoeui.ttf", n)


def goc_git(ten):
    p = (WEB / ten).relative_to(ART.parent).as_posix()
    return subprocess.run(["git", "show", f"{CU}:{p}"], capture_output=True, check=True, cwd=ART.parent).stdout


def viet(cao):
    a = np.array(Image.open(ART / "C" / "05-nhan-vat" / "style-citizen-sleeper" / "viet-ngoai-d5-mau.png").convert("RGBA"))
    nhan, n = ndimage.label(np.abs(a[..., :3].astype(int) - a[4, 4, :3].astype(int)).max(-1) <= 7)
    co = np.bincount(nhan.ravel())
    mep = set(np.unique(np.r_[nhan[0], nhan[-1], nhan[:, 0], nhan[:, -1]]))
    a[..., 3][np.isin(nhan, [i for i in range(1, n + 1) if i in mep or co[i] > 600])] = 0
    im = Image.fromarray(a)
    im = im.crop(im.getbbox(alpha_only=True))
    return im.resize((round(im.width * cao / im.height), cao), Image.LANCZOS)


moi = json.loads((WEB / "khai-bao-B.json").read_text("utf8"))["images"]
cu = json.loads(goc_git("khai-bao-B.json").decode("utf8"))["images"]


def hinh(ma, ban):
    kb = (moi if ban else cu)[ma]
    im = Image.open(WEB / f"{ma}.webp" if ban else io.BytesIO(goc_git(f"{ma}.webp"))).convert("RGBA")
    return im, kb["anchorUp"], kb["pxPerU"] * kb["base"]["w"] / NODE  # px file ứng với 1 u trên màn


def dat(to, ma, ban, x, y, pxu):
    """Đặt hình có tâm chân đế ở (x, y). Trả bề ngang phần có hình, u."""
    im, neo, ppu = hinh(ma, ban)
    k = pxu / ppu
    b = im.getbbox(alpha_only=True)
    m = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    to.alpha_composite(m, (round(x - m.width / 2), round(y + neo * k - m.height)))
    return (b[2] - b[0]) / ppu, (b[3] - b[1]) / ppu


def hang(to, d, y, ban, pxu, x0, buoc):
    V = viet(pxu)
    for i, ma in enumerate(HOM):
        x = x0 + i * buoc
        w, h = dat(to, ma, ban, x, y, pxu)
        to.alpha_composite(V, (round(x - w * pxu / 2 - V.width * .86), y - V.height + round(.1 * pxu)))
        d.text((x, y + round(.62 * pxu)), f"{ma}, ngang {w:.2f} u".replace(".", ","), font=f(17, True), fill="#F3EFE6", anchor="ma", stroke_width=3, stroke_fill="#141B30")
        if ban:
            assert abs(w - HOM[ma][1]) < .02, (ma, w)
        print(ma, "mới" if ban else "cũ", f"ngang {w:.2f} cao {h:.2f} u")


to = Image.new("RGBA", (1920, 1080), "#E4E2DE")
d = ImageDraw.Draw(to)
nen = Image.open(ART / "C" / "15-style-citizen-sleeper" / "map" / "07-xac-lon-1920.png").convert("RGBA")
d.text((24, 8), "Tỉ lệ ba hòm so với Việt", font=f(24, True), fill="#24304F")
d.text((1896, 14), "Ảnh AI, concept, chỉ cho Demo web, chưa duyệt. Việt cao 1 u", font=f(16), fill="#24304F", anchor="ra")
for y, ban, chu in ((44, 0, "Cỡ cũ, 83 px mỗi u"), (264, 1, "Cỡ mới, 83 px mỗi u")):
    to.alpha_composite(nen.crop((24, 600, 1896, 814)), (24, y))
    d.text((40, y + 8), chu, font=f(18, True), fill="#F3EFE6", stroke_width=3, stroke_fill="#141B30")
    hang(to, d, y + 128, ban, 83, 420, 330)
    if ban:
        for x, ma in ((1390, "SLV-101"), (1600, "SLV-103")):
            dat(to, ma, 1, x, y + 128, 83)
            d.text((x, y + 179), f"{ma}, so nét", font=f(17, True), fill="#F3EFE6", anchor="ma", stroke_width=3, stroke_fill="#141B30")
for y, ban, chu in ((484, 0, "Cỡ cũ, phóng để soi, 166 px mỗi u"), (778, 1, "Cỡ mới, phóng để soi, 166 px mỗi u")):
    d.rounded_rectangle((24, y, 1896, y + 286), 12, fill="#1B2344")
    d.text((40, y + 8), chu, font=f(18, True), fill="#F3EFE6")
    hang(to, d, y + 160, ban, 166, 520, 500)
to.convert("RGB").save(T / "to-kiem-ti-le-B.png", optimize=True)

canh = json.loads((ART.parent / "projects" / "game-moi" / "ban-giao" / "greybox-web" / "greybox-map.json").read_text("utf8"))


def tim(o, ra):
    if isinstance(o, dict):
        if str(o.get("PropID", "")).startswith("BOX-C"):
            ra[o["PropID"]] = (o["ZoneID"], *o["Position"])
        [tim(v, ra) for v in o.values()]
    elif isinstance(o, list):
        [tim(v, ra) for v in o]
    return ra


vt = tim(canh, {})
assert set(vt) == {f"BOX-C{i}" for i in (2, 3, 5, 6, 7)}, vt
so = lambda v: f"{v:g}".replace(".", ",")
dong = [("SLV-104", "Vành đai ngoài", "rải theo chunk", "rải theo chunk")] + [("SLV-112" if p == "BOX-C6" else "SLV-111", f"{z}, {p}", so(x), so(zz)) for p, (z, x, zz) in sorted(vt.items())]
L = ["# Chân đế mới của ba hòm (ART-58, nhóm B)", "", "Đơn vị u. Số cũ trước, số mới sau. Dài theo trục x, rộng theo trục z, đo trên hình. Cao lấy từ `ti-le-do-vat.md`, số cũ suy theo cùng hệ số. Vị trí đọc từ `greybox-map.json`, tâm không đổi.", "",
     "| Mã | Phòng | Tâm x | Tâm z | Ngang trên màn | Dài x | Rộng z | Cao |", "|---|---|---|---|---|---|---|---|"]
for ma, phong, x, z in dong:
    _, n, c, dx, dz, h = HOM[ma]
    doi = lambda v: f"{so(round(v * c / n, 2))} -> {so(v)}"
    L.append(f"| {ma} {HOM[ma][0]} | {phong} | {x} | {z} | {so(c)} -> {so(n)} | {doi(dx)} | {doi(dz)} | {doi(h)} |")
L += ["", "- Cả ba hòm không chắn đường: Node và Container đều có `Collides: false`. Sửa chân đế chỉ cần khi vẽ khối hoặc đặt hòm sát vách.",
      "- `base` trong `khai-bao-B.json` giữ 0,8 x 0,8. Bản web phóng hình bằng Size của Node (0,8 cho mọi loại) chia `base`, nên đổi `base` theo chân đế mới thì hòm lại to ra: "
      + ", ".join(f"{ma} thành {so(round(v[1] * .8 / max(v[3], v[4]), 2))} u" for ma, v in HOM.items()) + ".", ""]
(T / "chan-de-moi-B.md").write_text("\n".join(L), "utf8")
