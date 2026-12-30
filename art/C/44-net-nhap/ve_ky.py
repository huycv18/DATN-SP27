"""Vẽ kỹ nhóm 1 của GD-210 và dấu chỉ hướng GD-208: vòng chân bốn màu, góc ngàm, dấu về trạm. Hàm vẽ lấy từ 32-ui-dien-thoai/manh.py và 43-chi-duong.
python -B -X utf8 ve_ky.py -> xuat/, to-nhom-1.png"""
import sys, pathlib
D = pathlib.Path(__file__).resolve().parent; sys.path[:0] = [str(D.parent / "43-chi-duong"), str(D.parent / "32-ui-dien-thoai")]
import numpy as np, ve_chi_duong as cd
from ve_chi_duong import T, KHOI, NAVY, NGA, CHU, VIEN_NAVY, K, anh_sang
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter
R = D / "xuat"; NGUOI = {"viet": ("#F26B1D", "#FFD2AE"), "jonas": ("#1FB5D6", "#C9F5FF"), "mei": ("#D8E21F", "#FBFFC0"), "niamh": ("#D6309B", "#FFC4E8")}
def vong_chan(mau, sang):      # hai vệt cọ hình trăng khuyết trên mặt sàn, đậm ở giữa, nhọn hai đầu, kèm quầng. 216 px một u, đã ép dẹt 0,707
    s = T(-78, -78, 78, 78, 5); r, g = np.hypot(s.X, s.Y), np.arctan2(s.Y, s.X); s.phu(np.clip(1 - np.abs(r - 50) / 26, 0, 1) ** 1.6, mau, .3); n = np.random.default_rng(6); h = gaussian_filter(n.normal(size=s.X.shape), 12); h = h / h.std() * .4
    for a in (np.pi * .28, np.pi * 1.28):
        t = np.abs(np.angle(np.exp(1j * (g - a)))) / 1.12; c = np.cos(np.clip(t, 0, 1) * np.pi / 2); w = np.where(t < 1, 6 * c ** .9 - .5, -9); d = np.abs(r - 50 - 1.5 * np.cos(t * 2)) - w + h * np.minimum(1, c * 3); s.phu(s.aa(d - 2.6 * np.minimum(1, c * 4)), KHOI, .85); s.phu(s.aa(d), mau); s.phu(s.aa(d + 2.6 + .8 * np.sign(r - 50)), sang, .9)
    return s.xong().resize((312, round(312 * .7071)), Image.LANCZOS)
def ngam(dam, mau, sang, cheo=False):      # bốn góc ngàm như chi-dich, đổi màu
    a = cd.BAC_DAM, cd.BAC, cd.BAC_SANG; cd.BAC_DAM, cd.BAC, cd.BAC_SANG = dam, mau, sang
    if cheo: s = T(-92, -92, 92, 92, 4); d = np.minimum(s.doan([(-40, -40), (40, 40)]), s.doan([(40, -40), (-40, 40)])) - 7; anh_sang(s, d, 9, 10); x = s.xong()
    i = cd.dich(); cd.BAC_DAM, cd.BAC, cd.BAC_SANG = a
    if cheo: i.alpha_composite(x)
    return i.resize((368, 368), Image.LANCZOS)
def tam(mau, moc=False):      # miếng vải có hình cửa tròn, moc: hình Beacon, 56 x 56 px màn
    s = T(-36, -36, 36, 36, 7); o = s.hop(-25, -25, 25, 25, 12, .5); s.phu(s.aa(s.hop(-25, -25, 25, 25, 12, .5, 1, 4) - 3), "#0C0E24", .5); s.phu(s.aa(o - 5.2), KHOI); s.phu(s.aa(o - 2.8), mau); s.vai(o, NAVY, "#10143A"); e = lambda k, dy=0: np.hypot(s.X / k, (s.Y - 2 - dy) / (k * .72)) - 1
    if moc:
        den = np.hypot(s.X, s.Y + 6) - 7; than = np.minimum(s.hop(-3, 0, 3, 15, 1, 0), s.hop(-11, 13, 11, 18, 2.4, 0)); r = np.hypot(s.X, s.Y + 6); g = np.abs(np.arctan2(s.X, -(s.Y + 6))); song = np.minimum(np.abs(r - 12.5) - 1.5, np.abs(r - 17.5) - 1.5); song = np.maximum(song, (np.abs(np.abs(g - np.pi / 2)) - .62) * 12); ca = np.minimum(np.minimum(den, than), song); s.phu(s.aa(ca - 1.9), KHOI); s.phu(s.aa(ca), NGA); s.phu(s.aa(den + 2.2), KHOI); s.phu(s.aa(den + 3.2), mau); return s.xong()
    f = lambda k, dy=0: e(k, dy) * k * .8; s.phu(s.aa(f(19.5)), KHOI); s.phu(s.aa(f(18)), NGA); s.phu(s.aa(f(12.6)), KHOI); s.phu(s.aa(f(11)), mau); s.phu(s.aa(np.maximum(f(11), -f(9.4, 3.6))), "#5A2A12", .55)
    for q in range(8): t = q * np.pi / 4 + .39; s.tron(15.3 * np.cos(t), 2 + 15.3 * .72 * np.sin(t), 1.5, mau)
    p = np.minimum(s.doan([(-5.4, -19), (0, -13.5), (5.4, -19)]) - 1.5, 99); s.phu(s.aa(p - 1.2), KHOI); s.phu(s.aa(p), NGA); return s.xong()      # mũi nhỏ chỉ xuống giếng
def mui(mau):      # mũi chỉ hướng, chỉ sang phải, quay quanh giữa hình, nằm dưới miếng vải
    s = T(-60, -60, 60, 60, 7); d = s.da_giac([(16, -16), (57, 0), (16, 16)]) - 1.4; s.phu(s.aa(d - 2.4), KHOI); s.phu(s.aa(d), mau); s.phu(s.aa(np.maximum(d + 3.4, -s.Y)), "#FFFFFF", .22); return s.xong()
MUC_OXY = {"cam": "#F26B1D", "vang": "#FFD84A", "do": "#FF6B6B"}
if __name__ == "__main__":
    R.mkdir(exist_ok=True); X = {f"vong-chan-{k}": vong_chan(*v) for k, v in NGUOI.items()} | {"ngam-cam": ngam("#8A3208", "#F9812F", "#FFE7CF"), "ngam-ket": ngam("#7A1420", "#FF6B6B", "#FFE2DE", True)}
    for k, m in MUC_OXY.items(): a = tam(m); X[f"dau-ve-{k}"] = a.resize((a.width * 3 // 4, a.height * 3 // 4), Image.LANCZOS); a = tam(m, True); X[f"dau-ve-moc-{k}"] = a.resize((a.width * 3 // 4, a.height * 3 // 4), Image.LANCZOS); b = mui(m); X[f"dau-ve-mui-{k}"] = b.resize((b.width * 3 // 4, b.height * 3 // 4), Image.LANCZOS)
    for k, i in X.items(): i.save(R / f"{k}.webp", quality=92, method=6)
    print({k: (i.size, (R / f"{k}.webp").stat().st_size) for k, i in X.items()}); o = Image.new("RGBA", (1500, 900), "#3A3560"); ImageDraw.Draw(o).rectangle((0, 0, 1500, 260), fill="#6A5F86"); x = 10
    for k in NGUOI: o.alpha_composite(X[f"vong-chan-{k}"], (x, 20)); o.alpha_composite(X[f"vong-chan-{k}"], (x, 280)); x += 330
    x = 10
    for k in ("ngam-cam", "ngam-ket"): i = X[k]; i = i.resize((368, 260)); o.alpha_composite(i, (x, 560)); x += 390
    for j, k in enumerate(MUC_OXY):
        for g, y, b in ((35, 530, ''), (170, 705, 'moc-')): m = X[f"dau-ve-mui-{k}"].rotate(g, Image.BICUBIC); a = X[f"dau-ve-{b}{k}"].resize((130, 130)); m = m.resize((217, 217)); o.alpha_composite(m, (820 + j * 220, y - 10)); o.alpha_composite(a, (820 + j * 220 + (m.width - a.width) // 2, y - 10 + (m.height - a.height) // 2))
    o.convert("RGB").save(D / "to-nhom-1.png")
