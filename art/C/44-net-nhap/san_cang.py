"""Sàn cảng mới cho GD-210 mục 4: ba vòng và ba vạch thành bệ đứng tám cạnh và rãnh đèn chìm. goc-san-cang.png: GPT vẽ trên mảnh sàn (560, 180) tới (1400, 740) của lớp sàn.
python -B -X utf8 san_cang.py -> xuat/cang-san.webp, cang-sang.webp, cùng cỡ và neo với hai file đang dùng"""
import pathlib
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter, distance_transform_edt as xa, binary_dilation, binary_fill_holes, label
D = pathlib.Path(__file__).resolve().parent; C = D.parents[2] / "projects/game-moi/greybox-web/anh/canh/KH07-giao-thuong"; X0, Y0, W, H, DX, DY = 560, 180, 840, 560, 201, 46
san = Image.open(C / "fede79b0edd6.webp").convert("RGBA"); sang = Image.open(C / "85efb856f8de.webp").convert("RGBA"); a = np.asarray(san).astype(float).copy(); l = np.asarray(sang).astype(float).copy()
m = np.asarray(Image.open(D / "goc-san-cang.png").convert("RGB").resize((W, H), Image.LANCZOS)).astype(float); cu = a[Y0:Y0 + H, X0:X0 + W, :3].copy(); al = a[Y0:Y0 + H, X0:X0 + W, 3]; lo = l[Y0 + DY:Y0 + DY + H, X0 + DX:X0 + DX + W].copy()
# vùng thay: quanh nét cũ, chừa quầy, trụ và mép sàn
co = lo[..., 3] > 40; v, n = label(binary_dilation(co, iterations=2)); yy, xx = np.mgrid[:H, :W]; giu = np.zeros_like(co)
for i in range(1, n + 1):
    q = v == i; y, x = np.nonzero(q)
    if not (x.max() > W - 40 and y.min() > 330) and q.sum() > 500 and x.max() - x.min() > 50 and 40 < x.min() + x.max() and not (y.min() < 20 or x.max() > W - 60 and y.max() < 260 or x.min() > 560 and y.max() - y.min() > 60 and q.sum() < 1400): giu |= q & co
Q = Image.new("L", (W, H)); q = ImageDraw.Draw(Q); [q.polygon(p, fill=255) for p in ([(0, 462), (12, 466), (69, 511), (69, H), (0, H)], [(38, H), (80, 522), (136, H)])]; quay = np.asarray(Q) > 0
giu &= ~quay; vung = binary_fill_holes(xa(~giu) < 27) & ~quay; k = np.clip(gaussian_filter(vung.astype(float), 3) * 1.15 - .05, 0, 1)
den_cam = np.clip((m[..., 0] - m[..., 2] - 95) / 50, 0, 1) * vung; den_xanh = np.clip((m[..., 2] - 172) / 34, 0, 1) * (m[..., 2] > m[..., 0] + 14) * vung; den = np.maximum(den_cam, den_xanh)
# khớp tông của sàn cũ ngoài nét
ngoai = vung & (xa(~giu) > 20) & (al > 250); lech = np.median(cu[ngoai] - m[ngoai], 0); print("lệch tông", lech.round(1), "vùng", int(vung.sum())); nen = m + lech; nen = nen * (1 - den[..., None] * .5)
a[Y0:Y0 + H, X0:X0 + W, :3] = np.where((al > 200)[..., None], cu * (1 - k[..., None]) + nen * k[..., None], cu)
moi = lo.copy(); moi[vung | (xa(~giu) < 5)] = 0; am = np.maximum(den_cam * 132, den_xanh * 132); moi_mau = np.where((den_cam >= den_xanh)[..., None], np.array([250, 150, 86.]), np.array([150, 196, 240.])); t = am > moi[..., 3]; moi[t, :3] = moi_mau[t]; moi[..., 3] = np.maximum(moi[..., 3], am); l[Y0 + DY:Y0 + DY + H, X0 + DX:X0 + DX + W] = moi
Image.fromarray(a.clip(0, 255).round().astype("uint8"), "RGBA").save(D / "xuat/cang-san.webp", quality=92, method=6); Image.fromarray(l.clip(0, 255).round().astype("uint8"), "RGBA").save(D / "xuat/cang-sang.webp", quality=92, method=6)
def xem(s, g): o = Image.new("RGBA", sang.size, "#171330"); o.alpha_composite(s, (DX, DY)); b = np.asarray(o.convert("RGB")).astype(float) * .72; q = np.asarray(g).astype(float); return Image.fromarray((b + q[..., :3] * q[..., 3:] / 255 * 1.5).clip(0, 255).astype("uint8"))
A, B = xem(san, sang), xem(*(Image.open(D / f"xuat/{t}.webp").convert("RGBA") for t in ("cang-san", "cang-sang"))); o = Image.new("RGB", (1500, 1080)); o.paste(A.crop((560, 180, 1660, 960)).resize((745, 528), Image.LANCZOS), (0, 0)); o.paste(B.crop((560, 180, 1660, 960)).resize((745, 528), Image.LANCZOS), (755, 0)); o.paste(B.crop((760, 230, 1500, 500)).resize((1500, 547), Image.LANCZOS), (0, 533)); o.save(D / "to-san-cang.png")
