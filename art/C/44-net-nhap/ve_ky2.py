"""Vẽ kỹ nhóm 2 của GD-210: ngàm và vòng tiến độ khi bắt. python -B -X utf8 ve_ky2.py -> xuat/bat-*.webp, to-nhom-2.png"""
from ve_ky import *
MAU = {"thuong": ("#EAF1FF", "#9FB2E6"), "lech": ("#FFF08A", "#D9A93A"), "thoat": ("#FF6B6B", "#B5303C")}      # giữ, lệch, sắp thoát: đúng ba màu HUD đang dùng
def ngam_bat(mau, dam):      # một ngàm, góc trên trái, tâm hình là góc. Vuốt nhọn về phía con vật, có đinh và khớp như đầu Plasma Tether
    s = T(-30, -30, 42, 42, 9); v = lambda P, w: np.min([np.hypot(s.X - (ax + (bx - ax) * (t := np.clip(((s.X - ax) * (bx - ax) + (s.Y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2), 0, 1))), s.Y - (ay + (by - ay) * t)) - (wa + (wb - wa) * t) for (ax, ay), (bx, by), (wa, wb) in zip(P, P[1:], zip(w, w[1:]))], 0)
    d = np.minimum(v([(-4, 4), (6, -6), (26, -6), (35, 1)], (5.4, 5.4, 4.6, .8)), v([(-4, 4), (-6, 6), (-6, 26), (1, 35)], (5.4, 5.4, 4.6, .8))); s.phu(s.aa(d - 3.6), KHOI); s.phu(s.aa(d), mau); s.phu(s.aa(d) * s.aa(-(d + 3.2) + np.where(s.X + s.Y > 8, 0, 9)), dam, .85)
    for x, y in ((19, -6), (-6, 19)): s.phu(s.aa(np.maximum(np.abs(s.X - x) - (1 if y < 0 else 6), np.abs(s.Y - y) - (6 if y < 0 else 1))) * s.aa(d), KHOI, .8)
    s.tron(0, 0, 2.6, KHOI); s.tron(-.5, -.5, 1.3, "#FFFFFF"); return s.xong()
def vong_bat(mau=None, dam=None):      # bán kính giữa 60, có răng khía. Không màu: rãnh nền
    s = T(-78, -78, 78, 78, 9); r, g = np.hypot(s.X, s.Y), np.arctan2(s.Y, s.X); k = np.abs(np.mod(g / (2 * np.pi) * 36 + .5, 1) - .5) * 2; d = np.abs(r - 60) - 5.4; rang = np.maximum(np.maximum(r - 71, 65 - r), (k - .5) * 3.2)
    if not mau: s.phu(s.aa(np.minimum(d, rang) - 3), KHOI, .92); s.phu(s.aa(np.minimum(d, rang)), "#2A3170"); s.phu(s.aa(np.abs(r - 60) - 1), "#565A80", .9); return s.xong()
    d = np.minimum(np.abs(r - 60) - 5, rang + .6); s.phu(s.aa(d), mau); s.phu(s.aa(d) * s.aa(57.6 - r), dam, 0); s.phu(s.aa(d) * np.clip((r - 60) / 6, 0, 1) * (s.Y > 0), dam, .55); s.phu(s.aa(np.abs(r - 58.4) - 1.1), "#FFFFFF", .75); return s.xong()
if __name__ == "__main__":
    X = {"bat-vong-nen": vong_bat()} | {f"bat-vong-{k}": vong_bat(*m) for k, m in MAU.items()} | {f"bat-ngam-{k}": ngam_bat(*m) for k, m in MAU.items()}; X = {k: i.resize((i.width // 2, i.height // 2), Image.LANCZOS) for k, i in X.items()}
    for k, i in X.items(): i.save(R / f"{k}.webp", quality=92, method=6)
    print({k: (i.size, (R / f"{k}.webp").stat().st_size) for k, i in X.items()}); o = Image.new("RGBA", (1500, 520), "#3A3560")
    for j, (k, p, e) in enumerate((("thuong", .35, 24), ("thuong", .8, 24), ("lech", .8, 40), ("thoat", .8, 16))):
        cx, cy = 190 + j * 370, 260; n = X["bat-vong-nen"]; o.alpha_composite(n, (cx - n.width // 2, cy - n.height // 2)); f = X[f"bat-vong-{k}"].copy(); m = Image.new("L", f.size); ImageDraw.Draw(m).pieslice((0, 0, *f.size), -90, -90 + 360 * p, fill=255); f.putalpha(Image.fromarray(np.minimum(np.asarray(m), np.asarray(f.getchannel("A"))))); o.alpha_composite(f, (cx - f.width // 2, cy - f.height // 2))
        g = X[f"bat-ngam-{k}"]
        for q in range(4): i = g.rotate(-90 * q); dx, dy = ((-1, -1), (1, -1), (1, 1), (-1, 1))[q]; a, b = ((60, 60), (g.width - 60, 60), (g.width - 60, g.height - 60), (60, g.height - 60))[q]; o.alpha_composite(i, (round(cx + dx * (60 + e) * 2 - a), round(cy + dy * (60 + e) * 2 - b)))
    o.convert("RGB").save(D / "to-nhom-2.png")
