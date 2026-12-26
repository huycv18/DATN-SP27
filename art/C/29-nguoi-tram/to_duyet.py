"""ART-83: ghép to-duyet.png. Phòng lấy đúng hình và mốc trong game (anh/canh), camera RoomCameraSize 5,1, Việt là hình chụp sẵn của game.
python -B -X utf8 to_duyet.py. Chưa có ingrid-tram.webp thì khung Xưởng chỉ có Việt."""
import json, math
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont
D = Path(__file__).resolve().parent; G = D.parents[2] / "projects/game-moi/greybox-web/anh"; R = 2 ** -.5; KHUNG = 5 / 5.1; F = lambda n: ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", n); O = 288
W, H = round(1920 / KHUNG), round(1080 / KHUNG)      # khung màn hình tính ở 108 px mỗi u
# phòng: tâm camera, NPC (file, hàng, lật, x, z), Việt (cột hướng, x, z)
CANH = {"KH05": dict(cam=(-1.2, 9.2), npc=("ingrid", 0, True, -1.21, 9.45), viet=(4, -1.21, 8.4)), "KH06": dict(cam=(-.75, -6.0), npc=("linh", 0, False, -.55, -6.35), viet=(0, -.55, -5.3))}


def hinh(ten, hang, cot, lat=False):
    f = D / f"xuat/{ten}-tram.webp"
    if not f.exists(): return None
    w = Image.open(f).convert("RGBA"); o = w.crop((0, hang * O, O, hang * O + O)); o.alpha_composite(w.crop((cot * O, hang * O, cot * O + O, hang * O + O))); return o.transpose(Image.FLIP_LEFT_RIGHT) if lat else o


def vien(h):
    """Viền ngoài 2,2 px màu #1F2238, đúng cách game vẽ viền cho Việt (src/nhan-vat/index.mjs, chup)."""
    ra = Image.new("RGBA", h.size); muc = Image.new("RGBA", h.size, "#1F2238"); muc.putalpha(h.getchannel("A"))
    for i in range(12): ra.alpha_composite(muc.transform(h.size, Image.AFFINE, (1, 0, -2.2 * math.cos(i * math.pi / 6), 0, 1, -2.2 * math.sin(i * math.pi / 6)), Image.BILINEAR))
    ra.alpha_composite(h); return ra


def phong(ma, cot=1):
    p = CANH[ma]; cx, cz = p["cam"]; man = lambda x, z, h=0.: (W / 2 + ((x - z) - (cx - cz)) * 108 * R, H / 2 - ((x + z) - (cx + cz)) * 54 - 108 * R * h); goc = man(0, 0); to = Image.new("RGBA", (W, H), "#191628"); ds = []
    for m in ("HUB", ma):
        for k, v in json.loads((G / f"canh/{m}-da-sua.json").read_text("utf8"))["images"].items():
            if m == "HUB" and v["lop"] != "ngoai": continue
            ds.append((v["lop"], v, Image.open(G / v["file"]).convert("RGBA"), round(goc[0] - v["anchor"][0]), round(goc[1] - v["anchor"][1]), int(m == ma)))
    def dan(im, x, y):
        a, b = max(0, -x), max(0, -y)
        if x < W and y < H and im.width > a and im.height > b: to.alpha_composite(im, (max(0, x), max(0, y)), (a, b))
    def cong(im, x, y): l = Image.new("RGBA", (W, H)); a, b = max(0, -x), max(0, -y); x < W and y < H and im.width > a and im.height > b and l.alpha_composite(im, (max(0, x), max(0, y)), (a, b)); den = Image.new("RGB", (W, H)); den.paste(l, (0, 0), l); to.paste(ImageChops.add(to.convert("RGB"), den))
    [dan(*d[2:5]) for m_ in (0, 1) for lop in ("ngoai", "san") for d in ds[::-1] if d[0] == lop and d[5] == m_]; [cong(*d[2:5]) for d in ds if d[0] == "sang"]
    ten, hang, lat, x, z = p["npc"]; c, vx, vz = p["viet"]; v = Image.open(G / "nhan-vat/viet-tram-2d.webp").convert("RGBA").crop((c * 192, 0, c * 192 + 192, 192)); n = round(1.9 * 108); v = v.resize((n, n), Image.LANCZOS); a, b = man(vx, vz, .5); nguoi = [(vx + vz, vx, vz, v, round(a - n / 2), round(b - n / 2))]; h = hinh(ten, hang, cot, lat)
    if h: h = vien(h.resize((O // 2, O // 2), Image.LANCZOS)); a, b = man(x, z); nguoi.append((x + z, x, z, h, round(a - (72 if not lat else O // 2 - 72)), round(b - 135)))
    bong = Image.new("RGBA", (W, H)); d = ImageDraw.Draw(bong); [d.ellipse((*[q - r for q, r in zip(man(e[1], e[2]), (30, 15))], *[q + r for q, r in zip(man(e[1], e[2]), (30, 15))]), fill=(12, 10, 30, 130)) for e in nguoi]; to.alpha_composite(bong.filter(ImageFilter.GaussianBlur(4)))
    L1 = [(sum(map(sum, d[1]["foot"])) / 4 if d[1].get("foot") else -99, d) for d in ds if d[0] == "L1"]
    for s, t, e in sorted([(s, 0, d[2:5]) for s, d in L1] + [(e[0], 1, e[3:]) for e in nguoi], key=lambda q: -q[0]): dan(*e)
    return to.convert("RGB").resize((1920, 1080), Image.LANCZOS)


def dai():
    """Dải phóng to, 216 px mỗi u: mỗi người một hàng, hai hướng, mỗi hướng gồm đứng nghỉ và ba khung động tác."""
    t = Image.new("RGB", (1920, 608), "#4A4460"); d = ImageDraw.Draw(t)
    for r, (ten, chu) in enumerate((("ingrid", "Ingrid"), ("linh", "Linh"))):
        for i in range(8):
            q = hinh(ten, i // 4, i % 4 + 1)
            if q: q = q.crop((24, 14, 264, 288)); t.paste(q, (i * 240, r * 304 + 28), q)
        [d.text((k * 960 + 16, r * 304 + 4), f"{chu}, {h}: đứng nghỉ, rồi ba khung", "#FFFFFF", F(20)) for k, h in enumerate(("3/4 trước", "3/4 sau"))]
    return t


if __name__ == "__main__":
    k = [phong("KH05"), phong("KH06")]; [q.save(D / f"khung-{m}.png") for q, m in zip(k, CANH)]; r = Image.new("RGB", (1920, 588 + 608), "#14141C"); d = ImageDraw.Draw(r)
    for i, (q, t) in enumerate(zip(k, ("Xưởng KH05 đã sửa: Ingrid và Việt", "Khoang liên lạc KH06 đã sửa: Linh và Việt"))): r.paste(q.crop((482, 160, 1438, 698)), (i * 964, 42)); d.text((i * 964 + 12, 6), t + ". Ảnh AI, concept", "#FFFFFF", F(22))
    r.paste(dai(), (0, 588)); r.save(D / "to-duyet.png")
