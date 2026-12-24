"""ART-65: lớp cảnh sạch cho trang 2, 1920x1080, 83 px mỗi u. Ghép từ hình rời của game, không có giao diện, không có người. python -B -X utf8 nen_man.py -> nen/
Riêng ngoai.webp là ảnh Demo sạch HUD do Tech Lead chụp ở khu Gần, không dựng lại bằng script này."""
import json, sys
from pathlib import Path
from PIL import Image, ImageDraw
D = Path(__file__).resolve().parent; GOC = D.parents[3]; ANH = GOC / "projects/game-moi/greybox-web/anh"; RA = D / "nen"; W, H, U, R = 1920, 1080, 83, .5 ** .5
sys.path.insert(0, str(GOC / "art/C/17-demo-web")); import to_kiem as K
G = K.G; K.BANG.update(json.loads((ANH / "khai-bao-L2.json").read_text("utf8"))["images"]); q = lambda X, Y: ((X / R - 2 * Y) / (2 * U), (-2 * Y - X / R) / (2 * U))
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
TR = ANH / "ui/tranh"
def tram(ten, da_sua):
    """Tranh trạm ghép theo từng phòng như tranhNen của game: phòng trong da_sua (mã KHxx) lấy bản đã sửa."""
    o = Image.open(TR / "tram-hong.webp").convert("RGB"); s = Image.open(TR / "tram-da-sua.webp").convert("RGB"); v = json.loads((TR / "khoang.json").read_text("utf8"))["khoang"]; m = Image.new("L", o.size); d = ImageDraw.Draw(m); [d.polygon([tuple(p) for p in v[k]["vong"]], fill=255) for k in da_sua]; o.paste(s, (0, 0), m); o.save(RA / f"tram-{ten}.webp", quality=88, method=6)
def cang():
    """Phòng cảng xoay chéo theo drawPort của game: sàn 13 x 8 u, 83 px mỗi u, tâm (960, 540). Nền không có tàu và phần dock phía trước, hai thứ đó là lớp riêng."""
    P = ANH / "tam-concept/E"; b = json.loads((P / "45/khai-bao-E.json").read_text("utf8"))["images"]; m = K.may(U, W, H, (W / 2, H / 2)); s = Image.open(ANH / "ENV-01_b.png").convert("RGBA"); x0, y0 = (s.width - W) // 2, (s.height - H) // 2; m.to = s.crop((x0, y0, x0 + W, y0 + H)); sx, sz, sh = (U * R, -U / 2), (U * R, U / 2), (0, U * R); am = lambda v: (-v[0], -v[1]); e = lambda q: ImageDraw.Draw(m.to).line(q + q[:2], fill=K.MUC, width=2, joint="curve")
    def lat(t, goc, u, v, lu, lv, sang=1.): e(K.lat(m, m.p(*goc), u, v, lu, lv, f"tam-concept/E/{t}", sang))
    def vach(a0, z0, a1, z1, h): lat("PORT-WALL_side", (a0, z1, h), sz, sh, z1 - z0, h, .82); lat("PORT-WALL_side", (a0, z0, h), sx, sh, a1 - a0, h, .56); lat("PORT-WALL_top", (a0, z1, h), sx, sz, a1 - a0, z1 - z0) if a1 - a0 > z1 - z0 else lat("PORT-WALL_top", (a1, z1, h), sz, am(sx), z1 - z0, a1 - a0)
    def hinh(t): i = b[t]; im = Image.open(ANH / i["file"]).convert("RGBA"); f = U / i["pxPerU"]; return im.resize((round(im.width * f), round(im.height * f)), Image.LANCZOS), i["anchorUp"] * f
    def dat(t, x, z): im, neo = hinh(t); X, Y = m.p(x, z); m.dan(im, X - im.width / 2, Y + neo - im.height)
    dat("PORT-DOCK_len", 2.6, 4.2); dat("PORT-DOCK_phai", 6.6, 0); lat("PORT-FLOOR", (-6.5, 4, 0), sx, sz, 13, 8); g, y = 1.75, .3; [vach(*q) for q in ((2.6 + g, 4, 6.5 + y, 4 + y, 1.4), (-6.5 - y, 4, 2.6 - g, 4 + y, 1.4), (6.5, g, 6.5 + y, 4, 1.4), (6.5, -4, 6.5 + y, -g, 1.4))]
    [dat(*q) for q in sorted((("PORT-FAB", -4.6, 0), *(("PORT-COUNTER", -3.1, z) for z in (1.1, 0, -1.1)), ("PORT-STASH", -3.1, -2.4), ("PORT-COOL", -5.2, 3.1), ("PORT-WASTE", -5.3, -1.7)), key=lambda q: -q[1] - q[2])]; dat("PORT-DOCK_xuong", 2.6, -4.2); [vach(*q) for q in ((-6.5 - y, -4, -6.5, 4, .4), (-6.5 - y, -4 - y, 2.6 - g, -4, .4), (2.6 + g, -4 - y, 6.5 + y, -4, .4))]
    m.to.convert("RGB").save(RA / "cang.webp", quality=90, method=6); viec = {}
    for t, x, z in (("TA01", 2.6, 4.2), ("TA02_doc", 6.6, 0), ("TA02", 2.6, -4.2), ("DOCK_len_truoc", 2.6, 4.2), ("DOCK_phai_truoc", 6.6, 0), ("DOCK_xuong_truoc", 2.6, -4.2), ("FAB_hot", -4.6, 0), ("WASTE_full", -5.3, -1.7)): im, neo = hinh(f"PORT-{t}"); X, Y = m.p(x, z); im.save(RA / f"cang-{t}.png"); viec[t] = [round(X - im.width / 2), round(Y + neo - im.height), *im.size]
    (RA / "cang.json").write_text(json.dumps(viec), "utf8")
def nguoi_tram():
    """Người mặc đồ trong trạm, cao 83 px, xuất gấp đôi. Tâm ngang là giữa hai bàn chân."""
    [sys.modules.pop(t, None) for t in ("dung", "ghep")]; sys.path.insert(0, str(GOC / "art/C/17-demo-web")); import nen as N; [N.nguoi_tram(i, round(U * 2 * k)).save(RA / f"{t}-tram.png") for i, t, k in ((0, "viet", 1), (1, "niamh", .94))]
if __name__ == "__main__":
    RA.mkdir(exist_ok=True)
    for t, k in (("viet", 1), ("niamh", .94)): im = G.nguoi(t); im.resize((round(im.width * U * 2 * k / im.height), round(U * 2 * k)), Image.LANCZOS).save(RA / f"{t}.png")      # gấp đôi cỡ hiện
    so = Image.new("RGBA", (W, H)); d = ImageDraw.Draw(so); [d.polygon([(x, 0), (x + 31, 0), (x + 31 - H, H), (x - H, H)], fill="#FF6B6B") for x in range(0, W + H, 62)]; n = Image.new("RGBA", (W, H), "#0C0F2C"); n.alpha_composite(so); n.paste((0, 0, 0, 0), (15, 15, W - 15, H - 15)); n.save(RA / "vien-nguy.png")      # khung sọc mảnh ở mức 10%, như .ui-hud-vien.gap
    for t, k in (("dau", ("KH02", "KH03")), ("giua", ("KH02", "KH03", "KH04", "KH05")), ("xong", ("KH01", "KH02", "KH03", "KH04", "KH05", "KH06", "KH07"))): tram(t, k)
    cang(); trum(); ban_do(); nguoi_tram(); print([(p.name, round(p.stat().st_size / 1024)) for p in sorted(RA.glob("*"))])
