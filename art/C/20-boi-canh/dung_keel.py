"""ART-78: ghép bốn tranh lòng The Keel thành một tấm sàn, PX px mỗi u trên màn, cắt theo đúng vùng lòng tàu. python -B -X utf8 dung_keel.py -> gpt/KEEL/keel-san.webp, tâm hình là (230; 34)
Mọi tranh vẽ trên cùng lưới sườn (khoi_keel.py) nên sườn nối đúng sườn. Chỗ nối giữa hai đoạn thân cong theo sườn, nằm trên tôn sàn chứ không cắt ngang sườn nào."""
import numpy as np
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
import khoi_keel as Q
D = Path(__file__).resolve().parent; G = D / "gpt/KEEL"; PX = 72; RW, RH = 35, 50; W, H = RW * PX, RH * PX; k = PX / Q.U; HULL = (136, 44)
THAN = [("than-01", -4), ("than-01", 4), ("giua-02", -8), ("giua-02", 8), ("giua-02", 0)]      # (tranh, đặt ở số sườn)
CUM = [("giua-01", (530, 235, 750, 372), -.3, -18.6), ("giua-01", (850, 722, 992, 818), 12.9, -19.2), ("giua-01", (958, 338, 1180, 452), 13.3, -9.4), ("giua-01", (850, 722, 992, 818), -13.4, 15.6)]      # cụm sát vách lấy lại từ tranh đã có: (tranh, khung px, chỗ đặt u trên màn)
CUA_NOI = 3.1      # tâm chỗ lạch đổ vào thân, theo số sườn
Y, X = np.mgrid[:H, :W].astype(np.float32); u, v = (X - W / 2) / PX, (Y - H / 2) / PX
M = np.linalg.inv(np.array([[(Q.C - Q.N) * Q.R, -(Q.N + Q.C) * Q.R], [-(Q.C + Q.N) / 2, (Q.N - Q.C) / 2]])); s_ = (M[0, 0] * u + M[0, 1] * v) / Q.BUOC; t_ = M[1, 0] * u + M[1, 1] * v      # điểm ảnh -> trục tàu, tính trên mặt sàn
cong = s_ - 3.4 * np.clip((abs(t_) - Q.CHIM) / (Q.DUNG - Q.CHIM), 0, 1) ** 1.7 * Q.R / ((Q.C + Q.N) / 2) / Q.BUOC      # số sườn đọc theo đường cong của sườn
em = lambda a: a * a * (3 - 2 * a)
def tranh(t, o=None):
    a = Image.open(G / f"{t}.png").convert("RGB"); a = a.crop(o) if o else a; return np.asarray(a.resize((round(a.width * k), round(a.height * k)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.4, 60, 2)), np.float32)
def dat(o, im, cx, cy, nang, mep):
    x0, y0 = round(W / 2 + cx * PX - im.shape[1] / 2), round(H / 2 + cy * PX - im.shape[0] / 2); a0, b0, a1, b1 = max(x0, 0), max(y0, 0), min(x0 + im.shape[1], W), min(y0 + im.shape[0], H); lx, ly = X[b0:b1, a0:a1] - x0, Y[b0:b1, a0:a1] - y0
    if a1 <= a0 or b1 <= b0: return
    w = (nang[b0:b1, a0:a1] * em(np.clip(np.minimum(np.minimum(lx, im.shape[1] - 1 - lx), np.minimum(ly, im.shape[0] - 1 - ly)) / (mep * PX), 0, 1)))[..., None]; o[b0:b1, a0:a1] = o[b0:b1, a0:a1] * (1 - w) + im[b0 - y0:b1 - y0, a0 - x0:a1 - x0] * w
def ghep():
    o = np.zeros((H, W, 3), np.float32); o[:] = (38, 32, 66)
    for lech, phia in ((-3, -1), (3, 1), (0, 0)):      # hai lượt lót dời tranh theo số sườn để lấp hai mép: xuống thì lấn sang trái, lên thì lấn sang phải
        for t, n in THAN: dat(o, tranh(t), *Q.tam(n + lech), em(np.clip(((2.27 if t[0] == "g" else 2.7) - abs(cong - n - lech)) / .08, 0, 1)) * (em(np.clip((-phia * t_ - 7) / 1.5, 0, 1)) if phia else 1), .35)
    for i, (p, c) in enumerate(zip((1, -1), Q.MIENG.values())): dat(o, tranh("mieng-01", (i * Q.W // 2, 0, (i + 1) * Q.W // 2, Q.H)), *c, em(np.clip((p * t_ - 11.2) / .7, 0, 1)), .9)
    if (G / "noi-01.png").exists():
        for i, (p, c) in enumerate(zip((1, -1), Q.NOI.values())): dat(o, tranh("noi-01", (i * Q.W // 2, 0, (i + 1) * Q.W // 2, Q.H)), *c, em(np.clip((p * t_ - (6.2 if p > 0 else 4.3)) / .5, 0, 1)) * em(np.clip((1.62 - abs(cong - p * CUA_NOI)) / .2, 0, 1)), .25)
    for t, o_, cx, cy in CUM:
        im = tranh(t, o_); h, w = im.shape[:2]; x0, y0 = round(W / 2 + cx * PX - w / 2), round(H / 2 + cy * PX - h / 2); yy, xx = np.mgrid[:h, :w]; m = em(np.clip((1 - np.hypot((xx - w / 2) / (w / 2), (yy - h / 2) / (h / 2)) ** 3) / .35, 0, 1))[..., None]; c = o[y0:y0 + h, x0:x0 + w]; im = im + (np.median(c, (0, 1)) - np.median(im, (0, 1))); o[y0:y0 + h, x0:x0 + w] = c * (1 - m) + im * m
    return o
def tong(o):
    """Ở dải đường bay sườn gần sàn hơn nữa, ra vách thì sáng dần. Miệng lạch lạnh và sáng hơn, vào trong tối dần. Mọi chỗ dưới độ sáng của vật nhặt."""
    l = o @ np.array((.299, .587, .114), np.float32); g = np.where(l < 84, 1., (84 + (l - 84) * .42) / np.maximum(l, 1)); o = o * g[..., None]
    mieng = em(np.clip((abs(t_) - 12.5) / 9, 0, 1)); giua = np.exp(-((s_ * Q.BUOC / 17) ** 2 + (t_ / 13) ** 2)); f = .86 + .14 * giua + .06 * mieng; l = (o @ np.array((.299, .587, .114), np.float32))[..., None]; am = np.clip((o[..., :1] - o[..., 2:]) / 26, 0, 1); xam = np.maximum(.3 + .4 * mieng[..., None], .6 * giua[..., None] * am * (l < 88)); o = o * (1 - xam) + l * np.array((1.0, .97, 1.12)) * xam      # bớt tím cho gần đồ ngoài lạch, bỏ vũng cam vẽ sẵn vì đã có đèn thật
    return o * f[..., None]
def mat_na():
    """Vùng lòng nằm trong thân tàu, như catThan ở render/ngach.mjs."""
    m = Image.new("L", (W, H)); ImageDraw.Draw(m).polygon([((a - Q.TAM[0]) * PX + W / 2, (b - Q.TAM[1]) * PX + H / 2) for a, b in (Q.man(*p) for p in Q.vien())], fill=255); a = np.asarray(m) > 0; return a & (abs(t_) <= HULL[1] / 2) & (abs(s_ * Q.BUOC) <= HULL[0] / 2)
def hinh():
    """Hai miệng lạch: tôn sàn rách răng cưa, viền tối có gỉ, rồi đổ bóng mờ ra ngoài, không cắt thẳng theo cạnh thân tàu."""
    o = tong(ghep()); s = s_ * Q.BUOC; rng = np.random.default_rng(3); moc = np.arange(-40, 41, .55); re = np.interp(s, moc, 20.7 + rng.uniform(-.75, .75, len(moc)) + .5 * np.sin(moc * .9)); xa = re - abs(t_); trong = np.clip(xa * PX / 1.5, 0, 1); vien = np.exp(-((xa - .07) / .05) ** 2); gi = np.exp(-((xa - .2) / .07) ** 2) * (np.interp(s, moc, rng.uniform(0, 1, len(moc))) > .35)
    o = o * (1 - .8 * vien[..., None]) + np.array((196, 98, 34)) * (.6 * gi)[..., None]; bong = .55 * em(np.clip((xa + 1.3) / 1.3, 0, 1)) * (xa < 0); a = trong + (1 - trong) * bong; o = np.where((xa < 0)[..., None], np.array((8, 8, 24.)), o); return Image.fromarray(np.uint8(np.clip(np.dstack([o, mat_na() * a * 255.]), 0, 255)))
if __name__ == "__main__": im = hinh(); im.save(G / "keel-san.webp", quality=88, method=4); print(im.size, im.getbbox(), (G / "keel-san.webp").stat().st_size // 1024, "KB")
