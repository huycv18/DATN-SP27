"""Hình dùng trong game của hai khách VIP (GD-195): chân dung khung thoại và tàu ở dock, hai chiều đậu.
Biển tên là lớp rời vẽ bằng code trên tàu có biển trống, đổi tên chỉ cần chạy lại: python -B -X utf8 xuat.py [TÊN] (mặc định TRUMBO)
-> xuat/*.webp, xuat/khai-bao.json, to-xuat.png. Thêm chữ `game` để chép vào greybox-web."""
import json, pathlib, shutil, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import distance_transform_edt
from to_vip import D, lay, co, chu, mat, LX, LY
GAME = D.parents[2] / "projects/game-moi/greybox-web/anh/tam-concept"; X = D / "xuat"
BIEN = [(700, 434), (1160, 296), (1160, 478), (700, 604)]      # bốn góc lòng biển trên goc/tau-trumbo-bien-trong.webp: trái trên, phải trên, phải dưới, trái dưới
def chu_den(ten, w=1000, h=400):      # chữ khối vàng có bóng đèn, vẽ phẳng
    f = ImageFont.truetype(str(D.parents[2] / "projects/game-moi/greybox-web/phong/montserrat.woff"), 400); f.set_variation_by_axes([900]); o = Image.new("RGBA", (w, h)); n = len(ten); le, khe = 34, 14; rong = [f.getbbox(c)[2] - f.getbbox(c)[0] for c in ten]; k = (w - 2 * le - khe * (n - 1)) / sum(rong); x = le; cao = h - 84
    for i, c in enumerate(ten):
        b = f.getbbox(c); m = Image.new("L", (b[2] - b[0], b[3] - b[1])); ImageDraw.Draw(m).text((-b[0], -b[1]), c, font=f, fill=255); m = m.resize((max(8, round(rong[i] * k)), cao), Image.LANCZOS); g = Image.new("L", (m.width + 40, m.height + 40)); g.paste(m, (20, 20)); a = np.asarray(g) / 255 > .5; ngoai = distance_transform_edt(~a); r = distance_transform_edt(a)
        t = Image.new("RGBA", g.size); ve = lambda ma, mau: t.alpha_composite(Image.merge("RGBA", [*Image.new("RGB", g.size, mau).split(), Image.fromarray((np.clip(ma, 0, 1) * 255).astype("uint8"))])); ve(9 - ngoai, "#1D2045"); ve(2 - ngoai, "#8A5F1E"); ve(r - 7, "#E9B23A"); R = min(13, r.max() * .62); q = r.copy(); d = ImageDraw.Draw(t)
        while q.max() > r.max() * .72: y0, x0 = np.unravel_index(q.argmax(), q.shape); d.ellipse((x0 - R - 3, y0 - R - 3, x0 + R + 3, y0 + R + 3), fill="#7A4E1C"); d.ellipse((x0 - R, y0 - R, x0 + R, y0 + R), fill="#FFF0BE"); Y, Z = np.ogrid[:q.shape[0], :q.shape[1]]; q[np.hypot(Y - y0, Z - x0) < R * 3.1] = 0
        t = t.rotate(-5, Image.BICUBIC, expand=False) if i == n - 1 else t; o.alpha_composite(t, (round(x) - 20, max(0, (h - cao) // 2 - 20 + (12 if i == n - 1 else 0)))); x += m.width + khe
    return o
def nan(c, Q, co_):      # đặt hình phẳng c vào bốn góc Q trên khung cỡ co_
    A, B = [], []
    for (x, y), (u, v) in zip(Q, ((0, 0), (c.width, 0), (c.width, c.height), (0, c.height))): A += [[x, y, 1, 0, 0, 0, -u * x, -u * y], [0, 0, 0, x, y, 1, -v * x, -v * y]]; B += [u, v]
    return c.transform(co_, Image.PERSPECTIVE, np.linalg.solve(np.array(A, float), np.array(B, float)), Image.BICUBIC)
P = lambda t, h: (177 + 900 * t, 1010 - 636 * t - 229 * h)      # điểm trên bảng ngoài trạm: t dọc bảng 0..1 (3,93 u), h cao (u). goc/bang-trong.webp vẽ ở 229 px mỗi u cao
def bang(ten):      # bảng ngoài trạm (hình, chỗ đặt) và icon của món
    # mặt vảy tối đi một nửa: để nguyên thì trùng màu nền sau trạm, trông như trong suốt
    b = np.asarray(lay("bang-trong", False)).copy(); c = b[..., :3].astype("i4"); tim = (c[..., 2] > c[..., 0] + 30) & (c[..., 2] > c[..., 1] + 30); b[tim, :3] = b[tim, :3] * .5; b = Image.fromarray(b); l = nan(chu_den(ten, 1000, 290), [P(.115, .99), P(.9, .99), P(.9, .4), P(.115, .4)], b.size); b.alpha_composite(l); h = b.getchannel("A").getbbox(); k = 108 * .5 ** .5 / 229; r = b.crop(h); r = co(r, r.width * k); o = Image.new("RGBA", ((r.width + 11) // 4 * 4, (r.height + 11) // 4 * 4)); o.alpha_composite(r, ((o.width - r.width) // 2, o.height - 4 - r.height))
    i = lay("bang-icon"); f = co(chu_den(ten[0], 330, 400), i.width * .46); i.alpha_composite(f, ((i.width - f.width) // 2, round(i.height * .54 - f.height / 2)))
    return o, icon(i), l.crop(h)
def icon(i): i = co(i, i.width * 122 / max(i.size)); q = Image.new("RGBA", (128, 128)); q.alpha_composite(i, ((128 - i.width) // 2, (128 - i.height) // 2)); return q
BANG = dict(x=-.2, z=41.2)      # chỗ đứng đề xuất: trên vách sau của bến, giữa tháp giàn và dãy bình
def neo_bang(o):      # chân cột trái nằm trên gờ vách: gờ đi qua (495; 405) và (1000; 60) ở khung canh-ben/cua.png, tâm camera (-2; 36), 94,7 px mỗi u
    m = 94.7 / 108; xc = 960 + ((BANG["x"] + 2) - (BANG["z"] - 36)) * 94.7 * .5 ** .5; y0 = 540 - ((BANG["x"] + 2) + (BANG["z"] - 36)) * 94.7 / 2; xt = xc - o.width * m * .32; day = 405 - (xt - 495) * .683 + 8; return round((day - y0) / m), xc, day, m
def dan_bien(tau, ten, lat):      # tau: hình gốc chưa cắt. lat: tàu đậu chiều kia, thân lật nhưng chữ vẫn đọc xuôi
    W = tau.width; Q = [(W - 1 - x, y) for x, y in (BIEN[1], BIEN[0], BIEN[3], BIEN[2])] if lat else BIEN; c = chu_den(ten)
    l = nan(c, Q, tau.size); t = tau.transpose(Image.FLIP_LEFT_RIGHT) if lat else tau.copy(); t.alpha_composite(l); return t, l
def khung(i, rong=232, le=(5, 4), cao=200): j = co(i, rong); o = Image.new("RGBA", ((j.width + 13) // 4 * 4 + 4, max(cao, (j.height + 10) // 4 * 4 + 4))); o.alpha_composite(j, ((o.width - j.width) // 2, o.height - le[1] - j.height)); return o      # đáy tàu cách mép dưới 4 px như PORT-TA02
def mat_(i, ti): h = round(i.height * ti); j = i.crop((0, 0, i.width, h)); k = min(500 / j.width, 500 / j.height); j = co(j, j.width * k); o = Image.new("RGBA", (512, 512)); o.alpha_composite(j, ((512 - j.width) // 2, 512 - j.height)); return o      # nửa người, chân ảnh chạm đáy khung
if __name__ == "__main__":
    ten = next((a for a in sys.argv[1:] if a != "game"), "TRUMBO"); X.mkdir(exist_ok=True); H = {}; te = lay("tau-elonko"); g = lay("tau-trumbo-bien-trong", False); hop = g.getchannel("A").getbbox(); lat_hop = (g.width - hop[2], hop[1], g.width - hop[0], hop[3])
    H["PORT-VIP1"] = khung(te); H["PORT-VIP1_doc"] = khung(te.transpose(Image.FLIP_LEFT_RIGHT)); td = lay("tau-elonko-duoi"); H["PORT-VIP1_sau"] = khung(td); H["PORT-VIP1_sau_doc"] = khung(td.transpose(Image.FLIP_LEFT_RIGHT)); a, l = dan_bien(g, ten, False); b, l2 = dan_bien(g, ten, True); H["PORT-VIP2"] = khung(a.crop(hop), cao=204); H["PORT-VIP2_doc"] = khung(b.crop(lat_hop), cao=204); T = khung(g.crop(hop))
    H |= {"elonko_vui": mat_(lay("elonko-vui"), .655), "elonko_hut_hang": mat_(lay("elonko-hut-hang"), .66), "trumbo_vui": mat_(lay("dobu"), .74), "trumbo_hut_hang": mat_(lay("trumbo-hut-hang"), .74)}
    H["ENV-BANG-VIP2"], H["QST-DOBU"], lb = bang(ten); H["QST-FIZZO"] = icon(lay("loi-day-icon")); lb.save(X / "bang-chu.webp", quality=90, method=6)
    for k, i in H.items(): i.save(X / f"{k}.webp", quality=90, alpha_quality=95, method=6)
    l.crop(hop).save(X / "bien-ten.webp", quality=90, method=6); g.crop(hop).save(X / "tau-bien-trong.webp", quality=92, method=6)
    im = {k: dict(type="sprite", file=f"tam-concept/E/45/{k}.webp", pxPerU=108, anchorUp=45, base=dict(w=1.2, d=2.4) if "_doc" in k else dict(w=2.4, d=1.2), **(dict(state="doc") if "_doc" in k else {}), nguon="C/41-khach-vip/xuat.py") for k in H if k[:4] == "PORT"} | {k: dict(type="portrait", file=f"tam-concept/chan-dung/{k}.webp", nguoi=k.split("_")[0], state=k.split("_", 1)[1], nguon="C/41-khach-vip/xuat.py") for k in H if k.split("_")[0] in ("elonko", "trumbo")}
    im["ENV-BANG-VIP2"] = dict(type="sprite", file="tam-concept/E/45/ENV-BANG-VIP2.webp", pxPerU=108, anchorUp=neo_bang(H["ENV-BANG-VIP2"])[0], base=dict(w=3.9, d=.3), nguon="C/41-khach-vip/xuat.py"); im |= {k: dict(type="icon", file=f"tam-concept/B/{k}.webp", nguon="C/41-khach-vip/xuat.py") for k in ("QST-DOBU", "QST-FIZZO")}
    (X / "khai-bao.json").write_text(json.dumps(dict(images=im), ensure_ascii=False, indent=1) + "\n", "utf8", newline="\n"); print({k: i.size for k, i in H.items()})
    o = Image.new("RGB", (1900, 1330), "#3A3350"); d = ImageDraw.Draw(o); dat = lambda i, x, y: o.paste(i, (round(x), round(y)), i)
    for n, (k, t) in enumerate((("elonko_vui", "Elonko, cười"), ("elonko_hut_hang", "Elonko, hụt hẫng"), ("trumbo_vui", "Trumbo, cười"), ("trumbo_hut_hang", "Trumbo, hụt hẫng"))): chu(d, 20 + n * 470, 28, t, 22, neo="lm"); q = H[k].resize((455, 455), Image.LANCZOS); dat(q, 15 + n * 470, 45)
    oru = [Image.open(GAME / f"E/45/PORT-{t}.webp").convert("RGBA") for t in ("TA02", "TA01")]; chu(d, 20, 540, "Tàu ở dock, đúng cỡ máy tính, hai chiều đậu, cạnh hai tàu Oru", 22, neo="lm"); x = 20; day = 780
    for i in (H["PORT-VIP1"], H["PORT-VIP1_doc"], H["PORT-VIP1_sau"], H["PORT-VIP1_sau_doc"], H["PORT-VIP2"], H["PORT-VIP2_doc"], *oru[:1]): dat(i, x, day - i.height); x += i.width + 14
    chu(d, 20, 830, "Phóng hai lần", 22, neo="lm"); x = 20
    for i in (H["PORT-VIP1"], H["PORT-VIP2"], H["PORT-VIP2_doc"]): q = i.resize((i.width * 2, i.height * 2), Image.LANCZOS); dat(q, x, 1310 - q.height); x += q.width + 10
    chu(d, 1480, 830, "Cỡ điện thoại", 22, neo="lm"); x = 1480
    for i in (H["PORT-VIP1"], H["PORT-VIP2"], H["PORT-VIP2_doc"], *oru): q = co(i, i.width * .3); dat(q, x, 930 - q.height); x += q.width + 2
    o.save(D / "to-xuat.png")
    b = H["ENV-BANG-VIP2"]; au, xc, day, m = neo_bang(b); n = Image.open(D.parent / "20-boi-canh/canh-ben/cua.png").convert("RGB"); q = co(b, b.width * m); n.paste(q, (round(xc - q.width / 2), round(day - q.height)), q); o = Image.new("RGB", (1920, 1420), "#3A3350"); o.paste(n, (0, 0)); d = ImageDraw.Draw(o); dat = lambda i, x, y: o.paste(i, (round(x), round(y)), i); chu(d, 20, 1105, "Bảng, đúng cỡ máy tính", 20, neo="lm"); dat(b, 20, 1130)
    chu(d, 420, 1105, "Icon món, cạnh hai món khác, ba cỡ", 20, neo="lm"); x = 420
    for i in (H["QST-DOBU"], H["QST-FIZZO"], *(Image.open(GAME / f"B/CGO-{c}.webp").convert("RGBA") for c in (116, 164))): dat(i, x, 1135); dat(co(i, 56), x, 1280); dat(co(i, 28), x + 76, 1294); x += 140
    chu(d, 1000, 1105, "Cỡ điện thoại, bến thu còn 45%", 20, neo="lm"); g = n.crop((250, 0, 1250, 640)); o.paste(g.resize((450, 288), Image.LANCZOS), (1000, 1125)); o.save(D / "to-bang.png"); print("anchorUp bảng", au, b.size)
    if "game" in sys.argv:
        [shutil.copy2(X / f"{k}.webp", GAME / pathlib.Path(im[k]["file"]).parent.name if im[k]["file"].count("/") == 2 else GAME / "E/45") for k in H]; 
        for f, loai in (("E/45/khai-bao-E.json", "sprite"), ("chan-dung/khai-bao-chan-dung.json", "portrait"), ("B/khai-bao-B.json", "icon")):
            j = json.loads((GAME / f).read_text("utf8")); j["images"] |= {k: v for k, v in im.items() if v["type"] == loai}
            if loai == "sprite": j["use"] |= {f"PORT-VIP{n}": [f"PORT-VIP{n}", f"PORT-VIP{n}_doc"] for n in (1, 2)} | {"PORT-VIP1_sau": ["PORT-VIP1_sau", "PORT-VIP1_sau_doc"], "ENV-BANG-VIP2": ["ENV-BANG-VIP2"]}
            (GAME / f).write_text(json.dumps(j, ensure_ascii=False, indent=1) + "\n", "utf8", newline="\n")
        print("đã chép và khai báo, chạy tiếp: cd projects/game-moi && node tools/gop-anh.mjs")
