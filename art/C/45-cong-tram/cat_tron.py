"""Cửa tròn dưới sàn bến, vẽ kỹ (GD-208, Lead duyệt 2026-12-31). python -B -X utf8 cat_tron.py -> xuat/tron-*.webp, tron.json. 108 px bằng 1 u như lớp BEN-EMBER.
gieng: lòng giếng. vanh: vành kim loại, bóng đèn tắt. den-1 tới den-7: phần sáng cộng thêm của bảy quãng đèn, cộng đủ bảy là vành sáng hết. quang: quầng vàng trên sàn, cộng sáng."""
import json, pathlib
import numpy as np
from PIL import Image
from scipy.ndimage import binary_propagation, gaussian_filter
D = pathlib.Path(__file__).resolve().parent; G = np.asarray(Image.open(D / "goc/tron-mo.png").convert("RGB")).astype(float); K = 108 / 116; TAM = (1.62, 34.56)
CX, CY, RX, RY = 803, 566, 202, 143; NX, NY, NRX, NRY = 801.5, 562.5, 259, 186; y, x = np.mgrid[:1254, :1254] + .5; N = 7
mem = lambda d, r=1.2: np.clip(.5 - d / r, 0, 1); trong = (np.hypot((x - CX) / RX, (y - CY) / RY) - 1) * RY; DAY, NRY0 = 17, 177.5; e = lambda cy: (np.hypot((x - NX) / NRX, (y - cy) / NRY0) - 1) * NRY0; ngoai = np.minimum(e(377 + NRY0), e(377 + NRY0 + DAY)); ngoai = np.where((y > 377 + NRY0) & (y < 377 + NRY0 + DAY), np.minimum(ngoai, np.abs(x - NX) - NRX), ngoai)      # mặt vành là elip, thành vành dày thêm DAY ở dưới
TONG = np.array([98, 88, 107.]) / np.array([103, 88, 137.])      # ảnh gốc là ảnh chụp trong game, đã nhuộm đèn. Đưa về tông lớp vẽ của bến, đo trên cùng một ô sàn
C = G * TONG; r = np.hypot((x - 803) / 217, (y - 560) / 153); vong = np.clip(1 - np.abs(r - .985) / .12, 0, 1) ** .5 * (ngoai < -14) * np.clip(trong / 3 + 1, 0, 1)
v = np.maximum(np.clip((G[..., 0] - G[..., 2] - 60) / 90, 0, 1), np.clip((G.min(2) - 120) / 60, 0, 1) * (G[..., 0] > 235))      # lõi bóng gần trắng cũng là đèn
bong = gaussian_filter(vong * v * (G[..., 1] > 95), .8)[..., None]
lum = G.mean(2, keepdims=True) / 255; tat = np.array([150, 88, 28.]) * (.25 + .85 * lum ** 1.5); V = C * (1 - bong) + tat * bong; sang = np.clip(G - V, 0, 255) * (bong > .01)
goc = np.arctan2((y - CY) / RY, (x - CX) / RX) / (2 * np.pi) * N; chia = lambda k: np.clip(1 - np.abs((goc - k + N / 2) % N - N / 2), 0, 1)[..., None]      # hai quãng cạnh nhau chuyển mềm, tổng luôn bằng 1
q = np.clip(1 - np.maximum(ngoai, 0) / 120, 0, 1) ** 2 * mem(-ngoai - 8, 8); quang = np.array([255, 150, 48.]) * .42 * q[..., None]
H = (420, 250, 1184, 876); kq = {"pxPerU": 108, "at": list(TAM), "gieng": [1.75, "u"], "lop": {}}
def ghi(ten, c, a, **them):
    i = Image.fromarray(np.dstack([c, a * 255]).clip(0, 255).astype("u1")).crop(H); w, h = round(i.width * K), round(i.height * K); i = i.convert("RGBa").resize((w, h), Image.LANCZOS).convert("RGBA"); b = i.getchannel("A").point(lambda p: 255 * (p > 2)).getbbox(); i = i.crop(b); f = f"tron-{ten}.webp"
    i.save(D / "xuat" / f, quality=92, method=6); kq["lop"][ten] = dict(file=f, anchor=[round((CX - H[0]) * K - b[0], 1), round((CY - H[1]) * K - b[1], 1)], co=list(i.size), **them)
def cong(s): m = s.max(2); return np.where(m[..., None] > 0, s / np.maximum(m, 1)[..., None] * 255, 0), m / 255      # màu đặc và độ trong, nhân lại đúng phần sáng
ghi("gieng", C, mem(trong - 6)); san = binary_propagation(ngoai > 0, mask=(ngoai > 0) | (ngoai > -9) & (G[..., 0] - G[..., 2] > 22) & (G.mean(2) > 60)); kin = np.clip(gaussian_filter((~san).astype(float), .8) * 1.5 - .25, 0, 1)      # sàn lọt vào giữa elip và nét mực thì bỏ
ghi("vanh", V, kin * mem(-trong))
for k in range(N): ghi(f"den-{k + 1}", *cong(sang * chia(k) * kin[..., None]), cong=True)
ghi("quang", *cong(quang), cong=True)
# Mười hai khung cánh cửa, từ khép kín tới mở hết, xếp lưới 4 x 3
from tron import RX as BX, RY as BY, canh
f = [canh(k / 11).resize((round(BX * 2 * K), round(BY * 2 * K)), Image.LANCZOS) for k in range(12)]; w, h = f[0].size; o = Image.new("RGBA", (w * 4, h * 3)); [o.paste(i, (k % 4 * w, k // 4 * h)) for k, i in enumerate(f)]
a = np.asarray(o).astype(float); a[..., :3] *= (1, .97, .87); Image.fromarray(a.clip(0, 255).astype("u1")).save(D / "xuat/tron-canh.webp", quality=92, method=6); kq["canh"] = dict(file="tron-canh.webp", khung=[w, h], cot=4, so=12, anchor=[w / 2, h / 2])
# Lớp bến phải bỏ, và lớp đèn phải thay vì sáng đè qua miệng giếng hay còn đèn của trụ đã bỏ. Hình thay cùng cỡ, cùng điểm neo với hình cũ
A = D.parents[2] / "projects/game-moi/greybox-web/anh"; B = json.loads((A / "canh/BEN-EMBER.json").read_text("utf8"))["images"]; ten = lambda *q: [n for n in B if any(c in n for c in q)]
kq["bo"] = ten("Vòng đáp", "Đèn vòng đáp", "Trụ cửa khí nam"); kq["thay"] = {}; tx, ty = (TAM[0] - TAM[1]) * 76.3675, -(TAM[0] + TAM[1]) * 54; tru = B[ten("Trụ cửa khí nam")[0]]["anchor"]
def ben(n): m = B[n]; i = Image.open(A / m["file"]).convert("RGBA"); a = np.asarray(i).astype(float); q, p = np.mgrid[:i.height, :i.width] + .5; return m, a, p - m["anchor"][0], q - m["anchor"][1]
for n in ten("Vòng LED cửa khí", "Đèn cửa khí", "Đèn mép sàn", "Đèn Cụm B"):
    m, a, p, q = ben(n); e = (np.hypot((p - tx + 1.5 * K) / (NRX * K), (q - ty + 3.5 * K) / (NRY * K)) - 1) * NRY; a[..., 3] *= np.clip(e / 5, 0, 1)
    if "cửa khí" in n: a[..., 3] *= ~((p > -tru[0] - 34) & (q > -tru[1] - 34) & (p < -tru[0] + 170) & (q < -tru[1] + 210))      # đèn và quầng của trụ nam
    f = f"ben-{n.split('|')[2]}.webp"; Image.fromarray(a.clip(0, 255).astype("u1")).save(D / "xuat" / f, quality=92, method=6); kq["thay"][n] = f
# Miếng vá sàn: chân trụ cũ thò ra dưới vành. Lấy sàn trơn cách đó 1 u về bên trái
m, a, p, q = ben(ten("Sàn bến")[0]); wx, wy = round(m["anchor"][0] + tx), round(m["anchor"][1] + ty); X0, Y0, R, DAY = wx - 62, wy + 152, 110, 42; d = a[Y0 + 14:Y0 + 14 + DAY, X0 - 112:X0 - 112 + R]; yy, xx = np.mgrid[:DAY, :R]; c = d.copy(); c[..., 3] = 255 * np.clip(np.minimum.reduce([xx, R - xx, DAY - yy]) / 10, 0, 1)
Image.fromarray(c.clip(0, 255).astype("u1")).save(D / "xuat/tron-va.webp", quality=92, method=6); kq["lop"] = {"va": dict(file="tron-va.webp", anchor=[62, -152], co=[R, DAY]), **kq["lop"]}
(D / "xuat/tron.json").write_text(json.dumps(kq, ensure_ascii=False, indent=1), "utf8")
