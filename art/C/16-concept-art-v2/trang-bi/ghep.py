"""Hai tờ 1920x1080: to-trang-bi (món + Việt cầm đúng cỡ) và to-kiem (tô đen, icon 96/48). python -I ghep.py"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageOps
from scipy import ndimage

H = Path(__file__).resolve().parent
VIET = H.parents[1] / "05-nhan-vat" / "style-citizen-sleeper" / "viet-ngoai-d5-mau.png"
NEN, KEM, MUC, MO, NAVY = "#E4E2DE", "#F3EFE6", "#24304F", "#5E6786", "#24304F"
# tên file, tên, công dụng, cạnh dài theo chiều cao Việt (đề xuất), điểm tay cầm trên PNG (x, y)
MON = [
    ("plasma_tether", "Plasma Tether", "Vũ khí mặc định: gây sát thương và bắt sống", .40, (.75, .76)),
    ("stasis_gun", "Stasis Gun", "Làm con vật tê liệt, không sát thương, 6 đạn", .35, (.83, .62)),
    ("plasma_rifle", "Plasma Rifle", "Vũ khí combat tầm xa, chỉ cho mẫu chết, 24 đạn", .72, (.73, .52)),
    ("mining_drill", "Mining Drill", "Khoan mạch quặng", .45, (.73, .71)),
    ("thermal_cutter", "Thermal Cutter", "Cắt tảng băng bằng nhiệt", .45, (.73, .71)),
    ("salvage_cutter", "Salvage Cutter", "Cắt xác gắn cứng, mở hòm gia cố", .45, (.75, .70)),
    ("bo_kich_nguon", "Bộ kích nguồn", "Mở cửa khóa nguồn ở Cinder, không chiếm ô Toolbelt", .35, (.49, .08)),
]


def chu(cd, dam=False):
    return ImageFont.truetype("segoeuib.ttf" if dam else "segoeui.ttf", cd)


def mon(ten):
    return Image.open(H / f"gp_{ten}.png").convert("RGBA")


def vua(im, n, m=None):
    return ImageOps.contain(im.crop(im.getbbox(alpha_only=True)), (n, m or n), Image.LANCZOS)


def viet():
    """Tách nền xám phẳng: vùng gần màu nền mà chạm mép hoặc đủ lớn (khe giữa tay và thân). Trả cả lớp găng phải."""
    a = np.array(Image.open(VIET).convert("RGBA"))
    gan = np.abs(a[..., :3].astype(int) - a[4, 4, :3].astype(int)).max(-1) <= 7
    nhan, n = ndimage.label(gan)
    co = np.bincount(nhan.ravel())
    mep = set(np.unique(np.r_[nhan[0], nhan[-1], nhan[:, 0], nhan[:, -1]]))
    bo = [i for i in range(1, n + 1) if i in mep or co[i] > 600]
    a[..., 3][np.isin(nhan, bo)] = 0
    gang = np.zeros_like(a)
    o = a[835:968, 700:795]
    xanh = (o[..., 2].astype(int) - o[..., 0] > 15) & (o[..., 3] > 0) | (o[..., :3].max(-1) < 90) & (o[..., 3] > 0)
    gang[835:968, 700:795][ndimage.binary_closing(xanh, iterations=2)] = o[ndimage.binary_closing(xanh, iterations=2)]
    hop = Image.fromarray(a).getbbox(alpha_only=True)
    return Image.fromarray(a).crop(hop), Image.fromarray(gang).crop(hop), hop


def cam(than, gang, ten, co, diem, cao):
    """Việt cao `cao` px cầm một món. Món lật ngang để chĩa ra ngoài, găng đè lên tay cầm."""
    k = cao / than.height
    t, g = (x.resize((round(x.width * k), cao), Image.LANCZOS) for x in (than, gang))
    canh = round(co * cao * 1024 / 940)
    m = mon(ten)
    x, y = diem
    if ten != "bo_kich_nguon":
        m, x = ImageOps.mirror(m), 1 - x
    m = m.resize((canh, canh), Image.LANCZOS)
    tay = (round((746 - HOP[0]) * k), round((905 - HOP[1]) * k))
    goc = (tay[0] - round(x * canh), tay[1] - round(y * canh))
    o = Image.new("RGBA", (t.width + 500, cao + 200))
    o.alpha_composite(t, (0, 0))
    lop = Image.new("RGBA", o.size)
    lop.paste(m, goc, m)
    o.alpha_composite(lop)
    o.alpha_composite(g, (0, 0))
    return o


than, gang, HOP = viet()
def dau_to(to, tieu_de, phu):
    d = ImageDraw.Draw(to)
    d.text((32, 16), tieu_de, font=chu(32, True), fill=MUC)
    d.text((1888, 18), "Ảnh AI, concept, duyệt 2026-12-24", font=chu(20, True), fill=MUC, anchor="ra")
    d.text((1888, 46), phu, font=chu(16), fill=MO, anchor="ra")
    return d


to = Image.new("RGBA", (1920, 1080), NEN)
d = dau_to(to, "K16 - Trang bị", "6 trang bị MVP (D-C1-15) và Bộ kích nguồn. Hướng của artist, trình Lead sau")
RONG, CAO = 464, 492
for i in range(8):
    x, y = 24 + (i % 4) * (RONG + 8), 82 + (i // 4) * (CAO + 8)
    d.rounded_rectangle((x, y, x + RONG, y + CAO), 16, fill=KEM)
    if i == 7:
        d.text((x + 20, y + 16), "Cùng một tỉ lệ", font=chu(24, True), fill=MUC)
        d.text((x + 20, y + 50), "Cỡ so với chiều cao Việt, đề xuất", font=chu(16), fill=MO)
        cho = [(20, 90), (240, 90), (20, 196), (240, 196), (20, 296), (240, 296), (130, 380)]
        thu_tu = [2, 0, 3, 4, 5, 1, 6]
        for (cx, cy), j in zip(cho, thu_tu):
            ten, co = MON[j][0], MON[j][3]
            canh = round(co * 300 * 1024 / 940)
            m = mon(ten).resize((canh, canh), Image.LANCZOS)
            m = m.crop(m.getbbox(alpha_only=True))
            to.alpha_composite(m, (x + cx + (200 - m.width) // 2, y + cy + max(0, (96 - m.height) // 2)))
        continue
    ten, nhan, dung, co, diem = MON[i]
    d.text((x + 20, y + 14), nhan, font=chu(26, True), fill=MUC)
    d.text((x + 20, y + 52), dung, font=chu(16), fill=MO)
    v = cam(than, gang, ten, co, diem, 392)
    to.alpha_composite(v.crop((0, 0, min(v.width, RONG - 8), min(v.height, CAO - 86))), (x + 8, y + 86))
    m = vua(mon(ten), 216, 168)
    to.alpha_composite(m, (x + RONG - 12 - m.width, y + CAO - 12 - m.height))
to.convert("RGB").save(H / "to-trang-bi-1920x1080.png")


def lum(c):
    c = c / 255
    c = np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
    return c @ [.2126, .7152, .0722]


L_NAVY = lum(np.array([36, 48, 79]))
to = Image.new("RGBA", (1920, 1080), NEN)
d = dau_to(to, "K16 - Tờ kiểm: tô đen và cỡ icon", "Số dưới icon: tương phản trung vị của món so với navy #24304F")
for y, nhan in ((96, "Tô đen"), (400, "Món"), (700, "Icon 96 px"), (880, "Icon 48 px")):
    d.text((32, y), nhan, font=chu(22, True), fill=MUC)
for i, (ten, nhan, *_) in enumerate(MON):
    x = 32 + i * 268
    cx = x + 126
    m = vua(mon(ten), 248, 248)
    den = Image.new("RGBA", m.size, "#000")
    den.putalpha(m.getchannel("A"))
    d.rounded_rectangle((x, 128, x + 252, 388), 14, fill=KEM)
    to.alpha_composite(den, (cx - m.width // 2, 258 - m.height // 2))
    d.rounded_rectangle((x, 432, x + 252, 692), 14, fill=KEM)
    to.alpha_composite(m, (cx - m.width // 2, 562 - m.height // 2))
    d.rounded_rectangle((x, 732, x + 252, 872), 14, fill=NAVY)
    s = vua(mon(ten), 96)
    to.alpha_composite(s, (cx - s.width // 2, 802 - s.height // 2))
    d.rounded_rectangle((x, 912, x + 252, 1000), 14, fill=NAVY)
    s = vua(mon(ten), 48)
    to.alpha_composite(s, (cx - s.width // 2, 956 - s.height // 2))
    p = np.array(mon(ten))
    px = p[p[..., 3] == 255][:, :3].astype(float)
    L = np.median(lum(px))
    cr = (max(L, L_NAVY) + .05) / (min(L, L_NAVY) + .05)
    d.text((cx, 1010), nhan, font=chu(20, True), fill=MUC, anchor="ma")
    d.text((cx, 1040), f"{cr:.1f} : 1".replace(".", ","), font=chu(16), fill=MO, anchor="ma")
    print(ten, round(float(cr), 2))
to.convert("RGB").save(H / "to-kiem-1920x1080.png")
print("xong")
