"""Tờ kiểm bộ thành phần UI (ART-56): to-thanh-phan.png, có chữ thử Be Vietnam Pro và một HUD ghép lên ảnh chụp Demo.
python -B -X utf8 to_bo2.py <ảnh chụp 1920x1080>. Mọi món lấy từ file đã xuất và hai bảng khai, nên soi luôn slice và outset."""
import json, sys
from functools import lru_cache
from PIL import Image, ImageDraw, ImageFont
from ve import *
import bo as B
ANH = B.RA.parent; PH = ANH.parents[1] / "tools/prototype/wireframe/assets"; K = {k: v for f in sorted(B.RA.glob("khai-bao-ui*.json")) for k, v in json.loads(f.read_text("utf8"))["images"].items()}
hinh = lru_cache(None)(lambda f: Image.open(ANH / f).convert("RGBA"))
phong = lru_cache(None)(lambda bo, n, dam: ImageFont.truetype(str(PH / f"be-vietnam-pro-{bo}-{dam}-normal.woff2"), n))
def bo_chu(c): o = ord(c); return "vietnamese" if o in (0x102, 0x103, 0x110, 0x111, 0x128, 0x129, 0x168, 0x169, 0x1A0, 0x1A1, 0x1AF, 0x1B0) or 0x1EA0 <= o <= 0x1EF9 else "latin"
def rong(t, n, dam=500): return sum(phong(bo_chu(c), n, dam).getlength(c) for c in t)
def viet(d, x, y, t, n=22, mau=CHU, dam=500, neo="l", bao=None):
    """y là giữa chữ hoa. neo: l, m, r."""
    assert n >= 20; x -= {"l": 0, "m": .5, "r": 1}[neo] * rong(t, n, dam)
    for c in t: f = phong(bo_chu(c), n, dam); d.text((x, y + .36 * n), c, font=f, fill=mau, anchor="ls", **(dict(stroke_width=3, stroke_fill=bao) if bao else {})); x += f.getlength(c)
def dat(to, ten, x, y, w=None, h=None, mo=1.):
    """Đặt một món, x y w h là hộp nội dung như CSS."""
    v = K[ten]; im = hinh(v["file"]); o = v.get("outset", 0); o = [o] * 4 if isinstance(o, int) else o
    if "slice" in v: im = keo(im, round(w) + o[1] + o[3], round(h) + o[0] + o[2], v["slice"])
    if mo < 1: im = im.copy(); im.putalpha(im.getchannel("A").point(lambda p: round(p * mo)))
    to.alpha_composite(im, (round(x) - o[3], round(y) - o[0]))
def dai(to, ten, x, y, w): im = hinh(K[ten]["file"]); q = Image.new("RGBA", (round(w), im.height)); [q.paste(im, (i, 0)) for i in range(0, q.width, im.width)]; to.alpha_composite(q, (round(x), round(y)))
def nut(to, d, ten, x, y, w, h, t, phim=None):
    v = K[ten]; dx, dy = v["dich"]; y += dy if "tro" in ten else 0; dat(to, ten, x, y, w, h); m = y + h / 2 + (dy if "bam" in ten else 0); r = rong(t, 24, 600) + (52 if phim or "kem" in v else 0); a = x + (w - r) / 2
    if "kem" in v: dat(to, v["kem"], a, m - 16); a += 44
    if phim: dat(to, "phim-ngan", a, m - 19); viet(d, a + 18, m - 3, phim, 20, MUC, 700, "m"); a += 52
    viet(d, a, m, t, 24, v["chu"], 600)
def cargo(to, x, y, w, kg, tong): dat(to, "cargo-vo", x, y, w, 28); dai(to, "cargo-qua-tai" if kg >= tong else "cargo-day", x + 5, y + 5, (w - 10) * min(1, kg / tong))
def oxy(to, x, y, pt):
    vo, khi = "du" if pt > 25 else "thap" if pt > 10 else "nguy", "du" if pt > 50 else "thap" if pt > 10 else "nguy"; dat(to, f"oxy-vo-{vo}", x, y); a, b, w, h = K["oxy-kinh"]["ong"]; n = min(h, -(-pt * 20 // 100) * 16); im = hinh(K[f"oxy-khi-{khi}"]["file"]); to.alpha_composite(im.crop((0, h - n, w, h)), (x + a, y + b + h - n)); dat(to, "oxy-kinh", x + a, y + b)
def hud(nen, pt):
    """HUD theo ux-tung-man.md U1.1."""
    to = nen.copy(); d = ImageDraw.Draw(to); dat(to, "nen-so", 184, 866, 256, 164); oxy(to, 96, 660, pt); n = round(330 * pt / 100); c = 56 if pt > 10 else 67      # nen-so là miếng nền từ bo3.py, để số không lẫn vào vật phía sau
    viet(d, 200, 992, str(n), c, "#FFFFFF" if pt <= 10 else OXY, 700, bao=KHOI); viet(d, 212 + rong(str(n), c, 700), 1002, "/330", 22, CHU, 500, bao=KHOI)
    if pt <= 50: dat(to, "huy-hieu-canh-bao", 192, 664)
    if pt <= 25: w = 268; dat(to, "khung-phu-nho", 96, 582, w, 80 - 14); dat(to, "huy-hieu-canh-bao", 116, 599); viet(d, 164, 615, "Oxy thấp" if pt > 10 else "Sắp hết Oxy", 24, "#FFFFFF", 700)
    im = hinh("tam-concept/B/SLV-104_icon.webp").resize((44, 44), Image.LANCZOS); to.alpha_composite(im, (190, 872)); viet(d, 244, 894, "6/30 kg", 24, "#FFFFFF", 600, bao=KHOI)
    x = 744
    for i, (t, tt) in enumerate((("TOL-601", "cam"), ("TOL-604", "thuong"), ("TOL-602", "thuong"), (None, "trong"))):
        w = 112 if tt == "cam" else 96; y = 1026 - w - (8 if tt == "cam" else 0); dat(to, f"o-dung-cu-{tt}", x, y)
        if t: k = 76 if tt == "cam" else 64; im = hinh(f"tam-concept/B/{t}_icon.webp").resize((k, k), Image.LANCZOS); to.alpha_composite(im, (x + (w - k) // 2, y + (w - k) // 2 - (2 if tt == "cam" else 0)))
        dat(to, "phim-ngan", x - 8, y - 10); viet(d, x + 10, y + 6, str(i + 1), 20, MUC, 700, "m"); x += w + 8
    dat(to, "khung-phu-nho", 1584, 54, 240, 240); m = hinh("ui/tranh/" + TRANH); m = m.crop((560, 1240, 1000, 1680)).resize((212, 212), Image.LANCZOS); to.alpha_composite(m, (1598, 68)); dat(to, "khung-phu-nho", 1504, 310, 320, 92 - 24); viet(d, 1528, 344, "Sửa Khoang neo", 24, "#FFFFFF", 600); return to
KHOI, TRANH = "#0B0D22", "map-khong-chu.webp"
def bang(nen, sang):
    to = Image.new("RGBA", (1920, 890), nen); d = ImageDraw.Draw(to); c = MUC if sang else CHU; ten = lambda x, y, t: viet(d, x, y, t, 20, c, 500)
    for j, (l, chu) in enumerate((("chinh", ("Sẵn sàng", "Mở bán", "Chế", "Nâng cấp")), ("phu", ("Quay lại", "Quay lại", "Quay lại", "Đi đêm")))):
        for i, tt in enumerate(("thuong", "tro", "bam", "khoa")): x = 40 + i * 270; nut(to, d, f"nut-{l}-{tt}", x, 52 + j * 120, 236, 72 if j == 0 else 56, chu[i]); ten(x, 26 + j * 120, ("Thường", "Trỏ", "Bấm", "Khóa")[i])
    ten(1140, 26, "Focus"); nut(to, d, "nut-chinh-thuong", 1150, 56, 260, 64, "Thả", "R"); dat(to, "focus", 1150, 56, 260, 64); dat(to, "khung-phu-nho", 1450, 44, 200, 92); dat(to, "focus", 1450, 44, 200, 92); viet(d, 1550, 90, "Kho", 24, "#FFFFFF", 600, "m"); dat(to, "khung-chinh-nho", 1692, 44, 190, 92); dat(to, "focus", 1692, 44, 190, 92); viet(d, 1787, 90, "Xưởng", 24, MUC, 600, "m")
    ten(1140, 176, "Tab"); dat(to, "tab-chon", 1140, 200, 180, 60); viet(d, 1190, 232, "Chế", 24, MUC, 700); dat(to, "tab-thuong", 1330, 200, 220, 60); viet(d, 1380, 234, "Nâng cấp", 24, CHU, 500)
    ten(1600, 176, "Huy hiệu, 32 px"); [dat(to, t, 1600 + i * 50, 206) for i, t in enumerate(("huy-hieu-khoa", "huy-hieu-can-sua", "huy-hieu-canh-bao"))]
    dat(to, "khung-chinh-nho" if sang else "khung-phu-nho", 1580, 250 - 8, 300, 70 - 8); xm = MUC if sang else "#FFFFFF"; dat(to, "huy-hieu-du", 1600, 257); viet(d, 1640, 273, "6/3", 22, xm, 700); dat(to, "huy-hieu-thieu" if sang else "huy-hieu-thieu-navy", 1700, 257); viet(d, 1740, 273, "1/3", 22, xm, 700)
    for i, t in enumerate(("huy-hieu-du", "huy-hieu-thieu" if sang else "huy-hieu-thieu-navy")): im = hinh(K[t]["file"]); g = im.convert("L").convert("RGBA"); g.putalpha(im.getchannel("A")); to.alpha_composite(g, (1794 + i * 38, 257))
    ten(40, 306, "Ô vật phẩm")
    for i, (tt, ic, t) in enumerate((("trong", None, "Trống"), ("co", "RES-101", "Có đồ"), ("chon", "RES-103", "Đang chọn"), ("khoa", None, "Khóa"))):
        x = 40 + i * 140; dat(to, f"o-vat-pham-{tt}", x, 334, 112, 128); ten(x, 484, t)
        if ic: to.alpha_composite(hinh(f"tam-concept/B/{ic}.webp").resize((80, 80), Image.LANCZOS), (x + 16, 342)); viet(d, x + 100, 442, "6", 22, MUC if tt == "chon" else "#FFFFFF", 700, "r")
        if tt == "khoa": dat(to, "huy-hieu-khoa", x + 40, 382)
    ten(640, 306, "Ô dụng cụ"); x = 640
    for tt, ic, t in (("thuong", "TOL-604", "Thường"), ("cam", "TOL-601", "Đang cầm"), ("khoa", None, "Khóa"), ("trong", None, "Trống")):
        w = K[f"o-dung-cu-{tt}"]["hop"][0]; dat(to, f"o-dung-cu-{tt}", x, 458 - w); ten(x, 484, t)
        if ic: k = 76 if w > 100 else 64; to.alpha_composite(hinh(f"tam-concept/B/{ic}_icon.webp").resize((k, k), Image.LANCZOS), (x + (w - k) // 2, 456 - w + (w - k) // 2)); dat(to, "phim-ngan", x - 8, 448 - w); viet(d, x + 10, 464 - w, "1" if tt == "cam" else "2", 20, MUC, 700, "m")
        x += w + 24
    ten(1140, 306, "Thanh Cargo: 6, 24 và 30 trên 30 kg")
    for i, (kg, w) in enumerate(((6, 292), (24, 440), (30, 740))): cargo(to, 1140, 334 + i * 46, w, kg, 30)
    ten(40, 536, "Nhãn phím"); dat(to, "phim-ngan", 40, 560); viet(d, 58, 576, "E", 20, MUC, 700, "m"); dat(to, "phim-dai", 88, 560, 66, 38); viet(d, 121, 576, "Tab", 20, MUC, 700, "m"); dat(to, "phim-dai", 166, 560, 90, 38); viet(d, 211, 576, "Space", 20, MUC, 700, "m")
    ten(330, 536, "Thẻ tên"); dat(to, "the-ten", 330, 562, 170, 52); viet(d, 415, 588, "Linh", 26, "#FFFFFF", 700, "m"); dat(to, "the-ten", 524, 562, 320, 52); viet(d, 684, 588, "Ingrid, Kỹ sư", 26, "#FFFFFF", 700, "m")
    ten(40, 656, "Kéo giãn: nút 96 x 52, 640 x 80"); nut(to, d, "nut-phu-thuong", 40, 684, 96, 52, "+"); nut(to, d, "nut-chinh-thuong", 170, 680, 640, 80, "Lắp giai đoạn")
    return to
def main(anh):
    nen = Image.open(anh).convert("RGBA"); assert nen.size == (1920, 1080); nen.paste(nen.crop((1440, 40, 1512, 280)), (1518, 40));      # che minimap cũ trong ảnh chụp
    to = Image.new("RGBA", (1920, 60 + 890 * 2 + 1080 + 540), "#141A3A"); d = ImageDraw.Draw(to); viet(d, 40, 30, "ART-56: bộ thành phần giao diện, vẽ bằng code", 28, "#FFFFFF", 700)
    for i, (m, s) in enumerate((("#141A3A", False), ("#E9E4DA", True))):
        b = bang(m, s); d2 = ImageDraw.Draw(b)
        for j, pt in enumerate((65, 25, 9)): oxy(b, 1140 + j * 260, 486, pt); viet(d2, 1240 + j * 260, 520, f"{pt}%", 28, MUC if s else "#FFFFFF", 700); viet(d2, 1240 + j * 260, 552, ("Đủ", "Thấp", "Nguy")[j], 20, MUC if s else CHU)
        to.paste(b, (0, 60 + i * 890))
    y = 60 + 1780; to.paste(hud(nen, 65), (0, y))
    for j, pt in enumerate((50, 25, 9)): to.paste(hud(nen, pt).crop((60, 560, 690, 1080)), (j * 645, y + 1100))
    to.convert("RGB").save(B.D / "to-thanh-phan.png")
if __name__ == "__main__": main(sys.argv[1])
