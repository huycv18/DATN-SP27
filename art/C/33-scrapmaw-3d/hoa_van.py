"""Hoa văn lặp kín cho Scrapmaw 3D (GD-163). python -X utf8 hoa_van.py <tờ 2x2 da, vỏ, lợi, răng> <thư mục ra>
Bỏ loang sáng tối, nối mép bằng đường cắt ít lệch nhất, kéo màu trung bình về nấc giua của bang-mau.json. Ra hv-*.webp 512 px.
python -X utf8 hoa_van.py <tờ 2x2 khác> <thư mục ra> khoang,voTrong,loiPhaLe,gan: ngực phase 2. hoa_van.py ran <thư mục ra>: hv-ran.webp, bốn nấc rạn của pha lê xếp hàng ngang.
python -X utf8 hoa_van.py da <thư mục ra>: vẽ lại riêng da bằng code, nét mực dày thon hai đầu như bản 2D, đọc được ở cỡ điện thoại."""
import sys, json, pathlib
import numpy as np
from PIL import Image, ImageFilter
D = pathlib.Path(__file__).resolve().parent; MAU = json.loads((D / "bang-mau.json").read_text("utf8")); N, OV = 512, 90
rgb = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], float)

def noi(a):
    """a rộng N + OV theo trục ngang -> N, mép trái khớp mép phải."""
    t, p = a[:, :OV], a[:, N:]; e = ((t - p) ** 2).sum(2); c = e.copy()
    for y in range(1, len(c)): q = np.pad(c[y - 1], 1, constant_values=1e12); c[y] += np.minimum(np.minimum(q[:-2], q[1:-1]), q[2:])
    x = int(c[-1].argmin()); m = np.zeros(e.shape)
    for y in range(len(c) - 1, -1, -1):
        m[y, x + 1:] = 1
        if y: lo = max(0, x - 1); x = lo + int(c[y - 1, lo:x + 2].argmin())
    m = np.array(Image.fromarray((m * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(1.2)), float)[..., None] / 255; r = a[:, :N].copy(); r[:, :OV] = p * (1 - m) + t * m; return r

def ran(ra, W=256, H=384, q=4):
    """Vết rạn phủ lên pha lê, nền trong suốt. Ngang là vòng quanh sáu mặt (lặp kín), dọc từ đỉnh xuống đáy. Nấc sau giữ nguyên vết của nấc trước rồi thêm, nên đổi nấc không nhảy hình."""
    from PIL import ImageDraw
    rn = np.random.default_rng(5); duong = []
    def nut(x, y, goc, dai, day, tang, nac):
        p = [(x, y)]
        while dai > 0: b = rn.uniform(16, 30); goc += rn.uniform(-.65, .65); x += np.cos(goc) * b; y += np.sin(goc) * b; p.append((x, y)); dai -= b; tang and rn.random() < .38 and nut(x, y, goc + rn.choice((-1, 1)) * rn.uniform(.6, 1.2), dai * .55, day * .65, tang - 1, nac)
        duong.append((nac, day, p))
    for nac, ds in enumerate((((70, 150, 1.2, 130),), ((190, 220, -1.9, 170), (120, 260, .2, 90)), ((30, 120, .4, 150), (150, 90, 2.0, 150), (210, 300, -2.6, 120)), ((60, 300, -.9, 210), (240, 160, 2.6, 190), (110, 60, 1.0, 190), (170, 330, -1.2, 170))), 1): [nut(x, y, g, d, 5.4 if nac < 3 else 6.4, 2, nac) for x, y, g, d in ds]
    to = Image.new("RGBA", (W * 4, H))
    for nac in (1, 2, 3, 4):
        im = Image.new("RGBA", (W * q, H * q)); v = ImageDraw.Draw(im)
        for mau, lech, k in (("#F4FAFF", 2.2, .9), ("#18264F", 0, 1)):
            for n, day, p in duong:
                if n > nac: continue
                for ox in (-W, 0, W):
                    for i in range(len(p) - 1): r = max(1.4, day * k * (1 - i / len(p) * .7)); v.line([((p[i][0] + ox + lech) * q, (p[i][1] + lech) * q), ((p[i + 1][0] + ox + lech) * q, (p[i + 1][1] + lech) * q)], fill=mau, width=round(r * q)); v.ellipse([((p[i][0] + ox + lech) - r / 2) * q, ((p[i][1] + lech) - r / 2) * q, ((p[i][0] + ox + lech) + r / 2) * q, ((p[i][1] + lech) + r / 2) * q], fill=mau)
        im = im.convert("RGBa").resize((W, H), Image.LANCZOS).convert("RGBA"); to.paste(im, ((nac - 1) * W, 0)); print("rạn", nac, round(float((np.asarray(im)[..., 3] > 128).mean() * 100), 1), "% mặt")
    to.save(ra / "hv-ran.webp", quality=85, alpha_quality=90, method=6)

def da(ra, q=4):
    """Nền lấy hạt giấy của hv-da cũ (làm mờ nét), nét vẽ mới. Nét chạy ngang ô, vòng quanh ống. Vẽ lặp chín ô nên kín mép."""
    from PIL import ImageDraw
    m, rn = MAU["da"], np.random.default_rng(163); n = Image.new("RGB", (N * q,) * 2, m["giua"]); v = ImageDraw.Draw(n)
    def net(x, y, dai, day, mau, nghieng):
        s = np.linspace(0, 1, 14); cong = rn.uniform(-.12, .12) * dai; px, py = x + (s - .5) * dai, y + np.sin(s * np.pi) * cong + (s - .5) * dai * nghieng; r = day / 2 * np.sin(np.clip(s * 1.15, 0, 1) * np.pi) ** .6 + .25
        for ox in (-N, 0, N):
            for oy in (-N, 0, N):
                if not (-80 < x + ox < N + 80 and -80 < y + oy < N + 80): continue
                v.polygon([((a + ox) * q, (b + oy - c) * q) for a, b, c in zip(px, py, r)] + [((a + ox) * q, (b + oy + c) * q) for a, b, c in zip(px[::-1], py[::-1], r[::-1])], fill=mau)
    for x, y in rn.uniform(0, N, (26, 2)): net(x, y, rn.uniform(90, 170), rn.uniform(16, 34), tuple(int(c) for c in rgb(m["giua"]) * rn.uniform(.93, 1.07)), rn.uniform(-.06, .06))      # mảng da đậm nhạt nhẹ
    hang = 24
    for i in range(hang):      # hàng so le, có chỗ dày chỗ thưa
        for j in range(7):
            if rn.random() < .3: continue
            x, y = (j + rn.uniform(-.35, .35) + (i % 2) / 2) * N / 7, (i + rn.uniform(-.4, .4)) * N / hang; net(x, y, rn.uniform(20, 48), rn.uniform(2.4, 3.9), "#54425A" if rn.random() < .75 else "#43344C", rn.uniform(-.14, .14))
            if rn.random() < .18: net(x + rn.uniform(-16, 16), y + rn.uniform(7, 10), rn.uniform(16, 34), rn.uniform(2.4, 4), "#564560", rn.uniform(-.14, .14))
    for x, y in rn.uniform(0, N, (34, 2)): net(x, y, rn.uniform(18, 44), rn.uniform(2.6, 4.4), "#94788D", rn.uniform(-.12, .12))
    for x, y in rn.uniform(0, N, (40, 2)): net(x, y, rn.uniform(4, 8), rn.uniform(4, 6), "#4A3950", 0)
    a = np.array(n.resize((N, N), Image.LANCZOS), float); a = np.clip(a + rn.normal(0, 2.2, (N, N, 1)), 0, 255); mep = np.abs(a[:, 0] - a[:, -1]).mean(); assert mep < 14, mep
    Image.fromarray(a.astype("uint8")).save(ra / "hv-da.webp", quality=86, method=6); print("da", round(float(a.mean()), 1), (ra / "hv-da.webp").stat().st_size // 1024, "KB")

if __name__ == "__main__":
    if sys.argv[1] == "ran": ran(pathlib.Path(sys.argv[2])); sys.exit()
    if sys.argv[1] == "da": da(pathlib.Path(sys.argv[2])); sys.exit()
    to, ra = Image.open(sys.argv[1]).convert("RGB"), pathlib.Path(sys.argv[2]); ra.mkdir(parents=True, exist_ok=True); W, H = to.width // 2, to.height // 2
    for i, ten in enumerate(sys.argv[3].split(",") if len(sys.argv) > 3 else ("da", "vo", "loi", "rang")):
        o = to.crop(((i % 2) * W + 6, (i // 2) * H + 6, (i % 2 + 1) * W - 6, (i // 2 + 1) * H - 6)); k = min(o.size); a = np.array(o.crop((0, 0, k, k)).resize((N + OV,) * 2, Image.LANCZOS), float)
        nen = np.array(Image.fromarray(a.astype("uint8")).filter(ImageFilter.GaussianBlur(70)), float); a = a - nen + np.median(a, (0, 1)); a = noi(a); a = noi(a.transpose(1, 0, 2)).transpose(1, 0, 2)
        a = np.clip(a * (rgb(MAU[ten]["giua"]) / np.median(a, (0, 1))), 0, 255); mep = [np.abs(a[:, 0] - a[:, -1]).mean(), np.abs(a[0] - a[-1]).mean()]; trong = np.abs(np.diff(a, axis=1)).mean()
        assert max(mep) < 6 * trong + 4, (ten, mep, trong); Image.fromarray(a.astype("uint8")).save(ra / f"hv-{ten}.webp", quality=88, method=6); print(ten, "lệch mép", [round(float(v), 1) for v in mep], "lệch trong", round(float(trong), 1), (ra / f"hv-{ten}.webp").stat().st_size // 1024, "KB")
