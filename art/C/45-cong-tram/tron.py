"""Phác cửa tròn dưới sàn bến (GD-208, Lead 2026-12-30: "Làm cổng ở tròn đặt dưới đất ấy"). goc/tron-mo.png: GPT vẽ lúc mở. Cánh màn trập, cột sáng, người chìm: dựng bằng code, đúng cách sẽ chạy trong game.
python -B -X utf8 tron.py -> tron-thu.webp"""
import math, pathlib, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
D = pathlib.Path(__file__).resolve().parent; WEB = D.parents[2] / "projects/game-moi/greybox-web"; G = Image.open(D / "goc/tron-mo.png").convert("RGBA")
CX, CY, RX, RY = 803, 566, 202, 143      # lòng giếng trên hình 1254 px. 1 u = 116 px ngang, 82 px dọc
SX, U = 2, 116
def canh(mo):      # mười cánh màn trập, mo 0 là khép kín, 1 là mở hết. Vẽ trên mặt sàn tròn rồi ép dẹt
    n, R = 10, RX * SX; y, x = np.mgrid[-R:R, -R:R] + .5; r = np.hypot(x, y); a = (R * 1.02) * mo + .5; xoay = mo * 1.05; kc = np.full((n,) + x.shape, 0.); kd = kc.copy()
    for i in range(n):
        t = 2 * math.pi * i / n + xoay; nx, ny = math.cos(t), math.sin(t); dx, dy = -ny, nx; h = a * math.tan(math.pi / n); vx, vy = nx * a - dx * h, ny * a - dy * h      # đỉnh đa giác hở và hướng cạnh
        kc[i] = (x - vx) * -dy + (y - vy) * dx; kd[i] = (x - vx) * dx + (y - vy) * dy
    trong = np.ones_like(r, bool)
    for i in range(n): t = 2 * math.pi * i / n + xoay; trong &= (x * math.cos(t) + y * math.sin(t)) < a
    chu = np.zeros(r.shape, int); net = np.full(r.shape, 99.)
    for i in range(n): t = 2 * math.pi * i / n + xoay; ngoai = (x * math.cos(t) + y * math.sin(t)) >= a; chu = np.where(ngoai & (kd[i] >= 0) & (kc[i] <= 0), i, chu); net = np.where(kd[i] >= -2, np.minimum(net, np.abs(kc[i])), net)
    g = np.degrees(np.arctan2(y, x)); s = (chu * 2 * math.pi / n + xoay); den = .5 + .5 * np.cos(s - math.radians(215)); c = np.array([92, 84, 122.]) * (1 - den[..., None]) + np.array([158, 148, 178.]) * den[..., None]; bong = np.clip((net - 3) / 46, 0, 1)[..., None]; c = c * (.72 + .28 * bong)
    vach = (np.abs(r - R * .8) < 3.2); c[vach] = [104, 96, 134]; cam = (np.abs(net - 26) < 5) & (np.abs(r - R * .62) < R * .07); c[cam] = [242, 107, 29]; c[net < 4] = [27, 24, 56]
    al = np.where(trong | (r > R), 0., 1.); q = np.max([x * math.cos(2 * math.pi * i / n + xoay) + y * math.sin(2 * math.pi * i / n + xoay) for i in range(n)], 0); vien = (q >= a) & (q < a + 6)
    c[vien & ~trong] = [27, 24, 56]; c[r > R - 5] = [27, 24, 56]; return Image.fromarray(np.dstack([c, al * 255]).clip(0, 255).astype("uint8"), "RGBA").convert("RGBa").resize((RX * 2, RY * 2), Image.BOX).convert("RGBA")
def toi_den(i, t, chay):      # vành đèn: 28 bóng, một quãng sáng chạy vòng
    a = np.asarray(i.convert("RGB")).astype(float); y, x = np.mgrid[:a.shape[0], :a.shape[1]]; p, q = (x - CX) / 217, (y - CY - 0) / 160; r = np.hypot(p, q); g = np.arctan2(q, p) / (2 * math.pi); s = .5 + .5 * np.cos(2 * math.pi * (g * 2 - t)); m = np.clip(1 - np.abs(r - .985) / .1, 0, 1) * (a[..., 0] > 180) * (a[..., 2] < 150); return Image.fromarray((a * (1 - m[..., None] * (1 - s[..., None]) * .55 * chay)).clip(0, 255).astype("uint8")).convert("RGBA")
def elip(k=1., dy=0, mem=0): L = Image.new("L", G.size); ImageDraw.Draw(L).ellipse((CX - RX * k, CY + dy - RY * k, CX + RX * k, CY + dy + RY * k), fill=255); return L.filter(ImageFilter.GaussianBlur(mem)) if mem else L
def cong(o, mau, m, k): a = np.asarray(o.convert("RGB")).astype(float); b = np.asarray(m).astype(float)[..., None] / 255 * k; return Image.fromarray((255 - (255 - a) * (1 - np.array(mau) / 255 * b)).clip(0, 255).astype("uint8")).convert("RGBA")
def cot(o, m, k):      # cột sáng dựng từ miệng giếng, tan ở trên
    if k <= 0: return o
    H = 640; y, x = np.mgrid[:o.height, :o.width]; t = np.clip((CY - y) / H, 0, 1); w = RX * m * (1 + .12 * t); s = np.sqrt(np.clip(1 - ((x - CX) / np.maximum(w, 1)) ** 2, 0, 1)); duoi = y < CY + RY * m * s; v = duoi * s * (1 - t) ** 1.05; return cong(o, (255, 190, 90), Image.fromarray((v * 255).astype("uint8")), k)
NG = Image.open(D.parent / "16-concept-art-v2/nhan-vat/chinh/gen/viet-ngoai-v5.png")
def nguoi():
    sys.path.insert(0, str(D.parent / "17-demo-web")); from nguoi_moi import tach; a = tach(NG); return a.crop(a.getbbox())
N0 = nguoi()
def ve(mo, t=0., nhac=None, chay=1., sang=1.):      # mo: độ mở cửa. nhac: chân người cao hơn mặt sàn bao nhiêu u, None là không có người
    o = toi_den(G, t, chay); L = Image.new("RGBA", o.size); L.paste(canh(mo), (CX - RX, CY - RY)); v = np.asarray(o).astype(float).copy(); k = np.asarray(elip(1.0)).astype(float)[..., None] / 255 * (.55 * (1 - mo)); v[..., :3] *= 1 - k; o = Image.fromarray(v.astype("uint8"), "RGBA")
    o.alpha_composite(L); o = cong(o, (255, 170, 60), elip(1.55, 10, 60), .5 * mo * sang); o = cot(o, max(.35, mo) if mo > .02 else 1., (.42 if mo > .02 else .62) * sang)
    if nhac is not None:
        h = 1.2 * U * .74; i = N0.resize((round(N0.width * h / N0.height), round(h)), Image.LANCZOS); y = CY + 34 - nhac * 82 - h; p = Image.new("RGBA", o.size); p.paste(i, (round(CX - i.width / 2), round(y)), i)
        yy, xx = np.mgrid[:o.height, :o.width]; mep = CY + RY * np.sqrt(np.clip(1 - ((xx - CX) / RX) ** 2, 0, 1)); a = np.asarray(p).astype(float).copy(); a[..., 3] *= yy < mep; sau = np.clip((yy - (CY + 34)) / 90, 0, 1)[..., None] if nhac < 0 else 0; a[..., :3] = a[..., :3] * (1 - .5 * sau) + np.array([150, 84, 22]) * .5 * sau; vang = np.clip((yy - CY + 60) / 200, 0, .3)[..., None]; a[..., :3] = a[..., :3] * (1 - vang) + np.array([255, 190, 80]) * vang
        if nhac > .05:
            b = Image.new("L", o.size); ImageDraw.Draw(b).ellipse((CX - 44, CY + 20, CX + 44, CY + 50), fill=110); v = np.asarray(o).astype(float).copy(); v[..., :3] *= 1 - np.asarray(b.filter(ImageFilter.GaussianBlur(6))).astype(float)[..., None] / 255 * (1 - mo); o = Image.fromarray(v.astype("uint8"), "RGBA")
        o.alpha_composite(Image.fromarray(a.clip(0, 255).astype("uint8"), "RGBA"))
    return o.convert("RGB")
if __name__ == "__main__":
    S = lambda t, a, b: (lambda u: u * u * (3 - 2 * u))(min(1, max(0, (t - a) / (b - a)))); K = []
    for n in range(62): t = n / 15; mo = S(t, .7, 1.3) * (1 - S(t, 2.9, 3.4)); nh = 1.15 - .1 * math.sin(t * 3) if t < 1.5 else 1.15 - 3.4 * S(t, 1.5, 2.9); K.append(ve(mo, t * .6, nh if t < 2.95 else None).crop((420, 120, 1190, 860)).resize((580, 557), Image.LANCZOS))
    K[0].save(D / "tron-thu.webp", save_all=True, append_images=K[1:], duration=67, loop=0, quality=82); print((D / "tron-thu.webp").stat().st_size // 1024, "KB")
