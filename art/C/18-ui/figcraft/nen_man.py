"""ART-65: lớp cảnh sạch cho trang 2, 1920x1080, 83 px mỗi u. Ghép từ hình rời của game, không có giao diện, không có người. python -B -X utf8 nen_man.py -> nen/"""
import json, sys
from pathlib import Path
from PIL import Image, ImageDraw
D = Path(__file__).resolve().parent; GOC = D.parents[3]; ANH = GOC / "projects/game-moi/greybox-web/anh"; RA = D / "nen"; W, H, U, R = 1920, 1080, 83, .5 ** .5
sys.path.insert(0, str(GOC / "art/C/17-demo-web")); import to_kiem as K
G = K.G; K.BANG.update(json.loads((ANH / "khai-bao-L2.json").read_text("utf8"))["images"]); q = lambda X, Y: ((X / R - 2 * Y) / (2 * U), (-2 * Y - X / R) / (2 * U))
def ngoai(ten, nen, choi, mam=0):
    """nen: [(mảnh L2, x, y, cỡ)]. choi: thân tàu và đá có viền, xếp theo y."""
    s = Image.open(ANH / "ENV-01_b.png").convert("RGBA"); x0, y0 = (s.width - W) // 2 + mam, (s.height - H) // 2 - mam // 2; m = K.may(U, W, H, (0, 0)); m.to = s.crop((x0, y0, x0 + W, y0 + H))
    for t, X, Y, k in nen: K.dat(m, f"L2-{t}", *q(X, Y), k, False)
    for v in sorted(choi, key=lambda v: v[2]):
        if v[0] == "hop": K.hop(m, *q(*v[1:3]), *v[3])
        elif v[0] == "vat": im = G.sat(ANH / f"tam-concept/B/{v[3]}.webp"); im.thumbnail((v[4], v[4]), Image.LANCZOS); m.dan(im, v[1] - im.width / 2, v[2] - im.height / 2)
        else: K.dat(m, v[3], *q(*v[1:3]), v[4])
    m.to.convert("RGB").save(RA / f"{ten}.webp", quality=88, method=6)
def trum():
    """Khoang máy C6 với Scrapmaw pha 1, ghép theo at và anchor trong khai báo."""
    P = ANH / "tam-concept/D"; b = {k: v for f in ("khai-bao-D.json", "khai-bao-D-scrapmaw.json") for k, v in json.loads((P / f).read_text("utf8"))["images"].items()}; o = Image.new("RGBA", (W, H), "#121430"); tam = (47.2, 5.2); S = lambda x, z: (W / 2 + U * R * ((x - tam[0]) - (z - tam[1])), H / 2 - U * .5 * ((x - tam[0]) + (z - tam[1])))
    def dat(t, x=None, z=None):
        v = b[t]; im = Image.open(ANH / v["file"]).convert("RGBA"); f = U / v["pxPerU"]; X, Y = S(*(v["at"] if x is None else (x, z))); ax, ay = v["anchor"] if "anchor" in v else (im.width / 2, im.height - v["anchorUp"]); im = im.resize((round(im.width * f), round(im.height * f)), Image.LANCZOS); l = Image.new("RGBA", (W, H)); l.paste(im, (round(X - ax * f), round(Y - ay * f))); o.alpha_composite(l)
    [dat(t) for t in ("PH-C6_nen", "PH-C6_ban-may")]; [dat(t) for t in ("PH-C6_dong-bac", "PH-C6_ngang-cua", "PH-C6_D3_dong", "PH-C6_dong-nam")]; dat("BS-1_NEO-N", 48, 11.5); dat("BS-1_NEO-E", 55.5, 6); dat("BS-1_p1", 48, 6); dat("BS-1_NEO-S", 48, .5); [dat(t) for t in ("PH-C6_tay-bac", "PH-C6_tru-bac", "PH-C6_tru-nam", "PH-C6_tay-nam", "PH-C6_nam-dong", "PH-C6_nam-tay")]; o.convert("RGB").save(RA / "trum.webp", quality=88, method=6)
def ban_do():
    """Tranh map cắt đúng khung và hai lớp sương: đã mở ba vùng, và chuyến đầu."""
    sys.path.insert(0, str(D.parent)); [sys.modules.pop(t, None) for t in ("dung", "ghep")]; import dau; T = ANH / "ui/tranh"; v = json.loads((T / "map-vung.json").read_text("utf8")); Image.open(T / "map-khong-chu.webp").convert("RGB").resize((1464, 910), Image.LANCZOS).save(RA / "map.webp", quality=90, method=6); a = [Image.open(ANH / f"ui/dau/{t}.webp").convert("RGBA") for t in ("suong-nen", "suong-cum", "suong-mep")]
    vong = lambda ds: [[(x / 2, y / 2) for x, y in w] for p in v["vung"] + v["ngach"] if p["ten"] in ds for w in p["vong"]]
    for ten, ds in (("suong", ("Vũng Neo", "Vịnh Cinder", "Bãi Xẻ", "Túi Phao")), ("suong-dau", ())): dau.suong(vong(ds), *a).save(RA / f"{ten}.webp", quality=88, method=6)
if __name__ == "__main__":
    RA.mkdir(exist_ok=True)
    for t, k in (("viet", 1), ("niamh", .94)): im = G.nguoi(t); im.resize((round(im.width * U * 2 * k / im.height), round(U * 2 * k)), Image.LANCZOS).save(RA / f"{t}.png")      # gấp đôi cỡ hiện
    ngoai("bai-xac", [("gan_a", 330, 260, 1.2), ("giua_a", 1050, 150, 1.1), ("gan_c", 1500, 470, 1.2), ("gan_e", 700, 640, 1.1), ("giua_d", 1250, 850, 1), ("gan_b", 480, 960, 1.2)], [("hop", 1420, 330, (6.4, 2.6, 1.8, "xac")), ("hop", 500, 420, (3.6, 2.4, 1.3, "xac")), ("da", 860, 260, "ENV-07_b", .28), ("da", 1660, 700, "ENV-07_d", .5), ("da", 620, 780, "ENV-07_e", .2), ("vat", 1180, 640, "SLV-101", 74), ("vat", 760, 520, "SLV-104", 64)])
    ngoai("da", [("xa_a", 300, 330, 1.2), ("xa_b", 900, 220, 1.3), ("xa_c", 1500, 260, 1.3), ("xa_e", 700, 760, 1.5), ("xa_d", 1300, 820, 1.2), ("xa_f", 1750, 720, 1.2)], [("da", 420, 380, "ENV-07_a", .55), ("da", 1500, 420, "ENV-07_c", .8), ("da", 760, 300, "ENV-07_f", .3), ("da", 1500, 900, "ENV-07_b", .4), ("da", 620, 700, "ENV-07_d", .26), ("vat", 1080, 740, "SLV-102", 110)], 300)
    so = Image.new("RGBA", (W, H)); d = ImageDraw.Draw(so); [d.polygon([(x, 0), (x + 31, 0), (x + 31 - H, H), (x - H, H)], fill="#FF6B6B") for x in range(0, W + H, 62)]; n = Image.new("RGBA", (W, H), "#0C0F2C"); n.alpha_composite(so); n.paste((0, 0, 0, 0), (15, 15, W - 15, H - 15)); n.save(RA / "vien-nguy.png")      # khung sọc mảnh ở mức 10%, như .ui-hud-vien.gap
    trum(); ban_do(); print([(p.name, round(p.stat().st_size / 1024)) for p in sorted(RA.glob("*"))])
