"""Vẽ kỹ nhóm 3 của GD-210: đồng hồ tiến độ gắn máy, ống nhiệt và chất thải, khe nứt sáng khi khai thác. python -B -X utf8 ve_ky3.py -> xuat/, to-nhom-3.png"""
from ve_ky import *
import manh
def dong_ho():      # mặt đồng hồ, bán kính vòng tiến độ 30 như cũ, đơn vị px màn 1080p
    s = T(-44, -44, 44, 46, 5); r = np.hypot(s.X, s.Y); s.phu(s.aa(np.hypot(s.X, s.Y - 3) - 41), "#0C0E24", .5); s.phu(s.aa(r - 41), KHOI); s.phu(s.aa(r - 38.6), "#A79FB8"); s.phu(s.aa(r - 38.6) * np.clip((s.X + s.Y) / 60 + .1, 0, 1), "#6E6890", .9); s.phu(s.aa(r - 35.6), KHOI); s.phu(s.aa(r - 34.4), "#171B40")
    for q in range(4): t = q * np.pi / 2 + np.pi / 4; s.tron(37 * np.cos(t), 37 * np.sin(t), 2.2, KHOI); s.tron(37 * np.cos(t) - .4, 37 * np.sin(t) - .4, 1.1, "#EDE7F4")
    g = np.arctan2(s.Y, s.X); v = np.abs(np.mod(g / (2 * np.pi) * 12 + .5, 1) - .5) * 2 * np.pi / 12 * r; s.phu(s.aa(np.maximum(v - .9, np.maximum(r - 24.5, 21 - r))), "#7C86C4", .9); s.phu(s.aa(np.maximum(r - 32, np.maximum(-(s.X + s.Y) - 60, (s.X + s.Y) + 26))), "#FFFFFF", .07); return s.xong()
def vong_day(mau, sang): s = T(-44, -44, 44, 46, 5); r = np.hypot(s.X, s.Y); s.phu(s.aa(np.abs(r - 29.4) - 3.8), mau); s.phu(s.aa(np.abs(r - 28.2) - 1.1), sang, .85); return s.xong()
def ong():      # thay doc-vo: ống kính có hai đai kim loại, cùng cỡ 48 x 96 và mép cắt 16
    s = T(0, 0, 48, 96, 5); d = s.hop(5, 4, 43, 92, 10, .4); s.phu(s.aa(d - 3), KHOI, .9); s.phu(s.aa(d), "#0E1130", .92); s.phu(s.aa(np.abs(d + 1.4) - 1.6), "#CFD6F2"); s.phu(s.aa(np.abs(s.X - 13) - 1.4) * s.aa(d + 5), "#FFFFFF", .30)
    for y0, y1 in ((3, 14), (82, 93)): b = s.hop(2.5, y0, 45.5, y1, 3, .3); s.phu(s.aa(b - 1.6), KHOI); s.phu(s.aa(b), "#A79FB8"); s.phu(s.aa(b) * (s.Y > (y0 + y1) / 2 + 1), "#6E6890", .8); s.phu(s.aa(np.abs(s.X - 24) - 7) * s.aa(np.abs(s.Y - (y0 + y1) / 2) - 1.5), CAM_)
    return s.xong()
def nuoc(kieu):      # thay doc-nhiet, doc-chat-thai: lát dọc 64, bề ngang 30
    s = T(0, 0, 30, 64, 5); a, b, c = {"nhiet": ("#F26B1D", "#B8431B", "#FFC27A"), "chat-thai": ("#8C89AB", "#5A5680", "#D4D1EA")}[kieu]; s.phu(np.ones(s.X.shape), a); s.phu(np.clip((s.X - 17) / 13, 0, 1), b, .8); s.phu(s.aa(np.abs(s.X - 7) - 1.8), c, .55)
    for x, y, r in ((8, 9, 2.6), (20, 20, 3.4), (12, 34, 2.2), (22, 44, 2.6), (9, 54, 3.2)):
        for k in (-64, 0, 64): q = np.hypot(s.X - x, s.Y - y - k); s.phu(s.aa(np.abs(q - r) - .8), c) if kieu == "nhiet" else (s.phu(s.aa(q - r - .8), b), s.phu(s.aa(np.hypot(s.X - x + .8, s.Y - y - k + .8) - r * .45), c))
    return s.xong()
def nut_dat(muc):      # khe nứt sáng trên đá, đặt giữa mỏm đá, 160 x 160 px màn
    s = T(-80, -80, 80, 80, 5); g = np.random.default_rng(21); d = np.full(s.X.shape, 99.)
    for q in range((4, 6, 8)[muc]):
        t = q * 2.4 + .5; x = y = 0.; dai = (34, 50, 68)[muc] * g.uniform(.75, 1.05); n = 5; P = [(0, 0)]
        for k in range(n): t += g.uniform(-.55, .55); x += np.cos(t) * dai / n; y += np.sin(t) * dai / n * .8; P.append((x, y))
        w = 2.6 + muc * .7
        for k, ((ax, ay), (bx, by)) in enumerate(zip(P, P[1:])): e = np.clip(((s.X - ax) * (bx - ax) + (s.Y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2), 0, 1); d = np.minimum(d, np.hypot(s.X - ax - e * (bx - ax), s.Y - ay - e * (by - ay)) - w * (1 - (k + e) / n))
        if muc and q % 2: k = 2; ax, ay = P[k]; u = t + 1.1; bx, by = ax + np.cos(u) * dai * .3, ay + np.sin(u) * dai * .24; e = np.clip(((s.X - ax) * (bx - ax) + (s.Y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2), 0, 1); d = np.minimum(d, np.hypot(s.X - ax - e * (bx - ax), s.Y - ay - e * (by - ay)) - 1.8 * (1 - e))
    s.phu(np.exp(-np.maximum(d, 0) / 7), "#FF9A3C", .55); s.phu(s.aa(d - 1.8), "#7A2E0C", .9); s.phu(s.aa(d), "#FFC05A"); s.phu(s.aa(d + 1.2), "#FFF4D2"); return s.xong()
CAM_ = "#F26B1D"
if __name__ == "__main__":
    X = {"may-dong-ho": dong_ho(), "may-day-tot": vong_day("#6FDDA0", "#E2FFF0"), "may-day-xau": vong_day("#FF6B6B", "#FFE2DE"), "doc-vo": ong(), "doc-nhiet": nuoc("nhiet"), "doc-chat-thai": nuoc("chat-thai"), **{f"khai-thac-{k + 1}": nut_dat(k) for k in range(3)}}
    for k, i in X.items(): q = .25 if k[:4] == "doc-" else .625; X[k] = i = i.resize((round(i.width * q), round(i.height * q)), Image.LANCZOS); i.save(R / f"{k}.webp", quality=92, method=6)
    print({k: (i.size, (R / f"{k}.webp").stat().st_size) for k, i in X.items()}); o = Image.new("RGBA", (1500, 460), "#5A5078"); x = 20
    for p, t in ((.3, "tot"), (.8, "tot"), (.6, "xau")): a = X["may-dong-ho"]; o.alpha_composite(a, (x, 30)); f = X[f"may-day-{t}"].copy(); m = Image.new("L", f.size); c = 44 * 2.5; ImageDraw.Draw(m).pieslice((c - 110, c - 110, c + 110, c + 110), -90, -90 + 360 * p, fill=255); f.putalpha(Image.fromarray(np.minimum(np.asarray(m), np.asarray(f.getchannel("A"))))); o.alpha_composite(f, (x, 30)); x += 235
    import ve
    for l, h in (("doc-nhiet", .7), ("doc-chat-thai", .45)):
        v = ve.keo(X["doc-vo"], 48, 178, (16, 16, 16, 16)); q = Image.new("RGBA", v.size); q.alpha_composite(v); z = Image.new("RGBA", (30, 160)); [z.paste(X[l], (0, 160 - 64 * (k + 1))) for k in range(3)]; n = round(160 * h); q.alpha_composite(z.crop((0, 160 - n, 30, 160)), (9, 9 + 160 - n)); o.alpha_composite(q.resize((96, 356), Image.LANCZOS), (x, 40)); x += 130
    for k in range(3): i = X[f"khai-thac-{k + 1}"]; o.alpha_composite(i.resize((180, 180), Image.LANCZOS), (x, 40)); x += 185
    o.convert("RGB").save(D / "to-nhom-3.png")
