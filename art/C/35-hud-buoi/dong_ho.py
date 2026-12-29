"""Đồng hồ buổi ba múi trên HUD trạm (GD-178, Lead chọn A). Vẽ bằng code cùng bộ với manh.py, mặt trời và trăng lấy từ buoi.py. Đơn vị px ở 962 x 325, xuất gấp 3.
python -B -X utf8 dong_ho.py -> greybox-web/anh/ui/dong-ho-buoi.webp (6 ô 76 px xếp ngang: mat, sang, chieu, toi, kim, bien), dong-ho-buoi.json, to-dong-ho.png để soi"""
import pathlib, json
import buoi as B
from buoi import *
D = pathlib.Path(__file__).resolve().parent; C = 76; R, r_ = 27., 21.6      # mép ngoài và mép trong vành
MUI = dict(sang=(210, h_sang, "#FFC79A", "#E9955F", "#3A2F45", -60), chieu=(-30, h_chieu, "#FFB83A", "#E08A1E", "#40331F", 60), toi=(90, h_toi, "#A3B0FF", "#6A78DC", "#1E2658", 180))      # góc giữa múi, hình, sáng, bóng, tắt, góc kim (độ, theo chiều kim đồng hồ từ hướng lên)
def to(): return T(-C // 2, -C // 2, C // 2, C // 2, 5)
def goc(s, g): return np.abs((np.degrees(np.arctan2(s.Y, s.X)) - g + 180) % 360 - 180)
def quat(s, g, r, ho=.9):      # múi 120 độ, chừa khe ho px ở hai cạnh
    a = np.radians(goc(s, g)); q = np.hypot(s.X, s.Y); return np.maximum(q - r, np.where(a < np.pi / 2 + np.pi / 3, q * np.sin(a - np.pi / 3), q) + ho)
def dat(s, f, g, co_, mau, a=1.):      # hình buổi ở giữa múi, sát vành
    k = co_ / 22; cx, cy = 14.9 * np.cos(np.radians(g)), 14.9 * np.sin(np.radians(g)); X, Y = s.X, s.Y; s.X, s.Y = (X - cx) / k, (Y - cy) / k; d = f(s) * k; s.X, s.Y = X, Y; s.phu(s.aa(d), mau, a)
def mat():
    s = to(); q = np.hypot(s.X, s.Y); w = .16 * s.r[0](np.degrees(np.arctan2(s.Y, s.X)) * .7); s.phu(s.aa(np.hypot(s.X, s.Y - 2) - R - 1.8), "#0C0F2C", .7); s.phu(s.aa(q + w - R - 1.4), KHOI); v = q + w - R; s.phu(s.aa(v), KIM, giay=2.6); s.phu(s.aa(v) * s.aa(-(np.hypot(s.X + 1.6, s.Y + 2.2) - R + 1.6)), KIM_BONG); s.phu(s.aa(np.abs(q + w - R + 1.1) - .5) * (s.Y + s.X < 0), "#E6E8F4", .9)
    s.phu(s.aa(q - r_ - 1.2), KHOI); s.phu(s.aa(q - r_), "#0D1030")
    for g, f, sang, bong_, tat, _ in MUI.values(): d = quat(s, g, r_); s.phu(s.aa(d), tat, giay=1.4); s.phu(s.aa(d) * np.clip((q - 15) / 7, 0, 1) * (s.Y < 6), "#000008", .35); dat(s, f, g, 11.6, "#8A8FB8", .8)
    for a in (-90, 30, 150): s.dinh_tan(24.4 * np.cos(np.radians(a)), 24.4 * np.sin(np.radians(a)), 1.5)
    return s.xong()
def mui(k):
    g, f, sang, bong_, _, _ = MUI[k]; s = to(); d = quat(s, g, r_); q = np.hypot(s.X, s.Y); s.phu(np.clip(1 - np.abs(q - 24) / 4.5, 0, 1) * np.clip((62 - goc(s, g)) / 6, 0, 1) * s.aa(r_ + 1.2 - q) * s.aa(q - R + .4), sang, .62)      # ánh hắt lên vành
    s.phu(s.aa(d), sang, giay=2.); s.phu(s.aa(d) * s.aa(-(np.hypot(s.X + .8, s.Y + 1.4) - r_ + 2.2)), bong_); s.phu(s.aa(np.abs(d + 1.1) - .65), "#FFF8E6"); dat(s, f, g, 12.4, MUC); return s.xong()
def kim():      # chỉ lên trên, tâm xoay ở giữa ô. Ngắn để không chạm hình buổi
    s = to(); n = np.minimum(s.da_giac([(-3.1, 0), (0, -7.5), (3.1, 0)]), s.da_giac([(-2.2, 0), (0, 4.6), (2.2, 0)])); t = np.hypot(s.X, s.Y); s.phu(s.aa(np.minimum(n, t - 3.4) - 1.2), KHOI); s.phu(s.aa(n), CAM); s.phu(s.aa(np.maximum(n, -s.X)), CAM_BONG); s.phu(s.aa(t - 3.4), KIM); s.phu(s.aa(np.maximum(t - 3.4, .9 - s.Y)), KIM_BONG); s.phu(s.aa(np.hypot(s.X + .8, s.Y + .8) - 1), "#FFFFFF"); return s.xong()
def bien():      # biển số ngày 68 x 20, chữ do mã viết
    s = to(); o = (-34, -10, 34, 10); d = s.hop(*o, 6, .35); s.phu(s.aa(s.hop(*o, 6, .35, 0, 2) - 1.4), "#0C0F2C", .7); s.phu(s.aa(d - 1.5), "#0C0F2C"); s.phu(s.aa(d), NAVY, giay=1.4); s.vong(d, .8, 1.7, "#CFD6F2"); return s.xong()
def ghep(H, k, ngay, px=C, goc_=None):      # như mã sẽ vẽ: mặt, múi sáng, kim xoay, biển, chữ
    from PIL import ImageDraw, ImageFont; o = Image.new("RGBA", (C * K, 92 * K)); [o.alpha_composite(i, (0, 0)) for i in (H["mat"], H[k], H["kim"].rotate(-(MUI[k][5] if goc_ is None else goc_), Image.BICUBIC))]; o.alpha_composite(H["bien"], (0, 34 * K)); f = ImageFont.truetype(str(WEB / "phong/montserrat.woff"), 13 * K); f.set_variation_by_axes([700]); d = ImageDraw.Draw(o); t = f"Ngày {ngay}"; assert d.textlength(t, f) / K < 62, t; d.text((C / 2 * K, (C / 2 + 34) * K), t, CHU, f, "mm"); return o if px == C else o.resize((round(px), round(92 * px / C)), Image.LANCZOS)
if __name__ == "__main__":
    H = dict(mat=mat(), **{k: mui(k) for k in MUI}, kim=kim(), bien=bien()); t = Image.new("RGBA", (C * K * 6, C * K)); [t.paste(i, (n * C * K, 0)) for n, i in enumerate(H.values())]; f = ANH / "ui/dong-ho-buoi.webp"; t.save(f, quality=92, alpha_quality=100, method=6)
    (ANH / "ui/dong-ho-buoi.json").write_text(json.dumps(dict(ghi_chu="GD-178. px ở 962 x 325, hình nét gấp 3, máy tính nhân 1,6. Mỗi ô 76 px, đồng hồ đường kính 56 nằm giữa ô.", file="ui/dong-ho-buoi.webp", net=K, o=C, thuTu=list(H), veTheoThuTu=["mat", "múi đang ở", "kim", "bien", "chữ"], gocKim={k: v[5] for k, v in MUI.items()}, bien=dict(xuong=34, rong=68, cao=20, chu="Ngày {n}", coChu=13, dam=700, mau=CHU)), ensure_ascii=False, indent=1) + "\n", "utf8", newline="\n")
    from PIL import ImageDraw, ImageFont
    mo = lambda p: Image.open(ANH / f"ui/{p}.webp").convert("RGBA"); o = Image.new("RGB", (1500, 1130), "#3A3350"); d = ImageDraw.Draw(o); F = ImageFont.truetype(str(WEB / "phong/montserrat.woff"), 24); F.set_variation_by_axes([600]); NEN = D.parents[2] / "projects/game-moi/ux/wireframe-png/hud-buoi/A-962-tram.png"
    for n, (k, g) in enumerate((("sang", 2), ("chieu", 2), ("toi", 12))): i = ghep(H, k, g, 360); o.paste(i, (20 + n * 370, 10), i)
    x = 20
    for p in ("dt-chay-tat", "dt-chay-bat", "dt-dash", "dt-nut-tui-thuong"): i = mo(p); i = i.resize((i.width * 3 // 2, i.height * 3 // 2), Image.LANCZOS); o.paste(i, (x, 510), i); x += i.width + 10
    for n, (k, g) in enumerate((("sang", 2), ("chieu", 2))): i = ghep(H, k, g); o.paste(i, (x + n * 236, 480), i)
    d.text((1140, 40), "Trên: phóng to\nGiữa: cạnh nút HUD thật,\ncùng cỡ\nDưới: cỡ thật 962 x 325,\nrồi bản đen trắng", "#FFFFFF", F, spacing=10); m = Image.open(NEN).convert("RGB"); i = ghep(H, "chieu", 2).resize((C, 92), Image.LANCZOS); m.paste(i, (40 - C // 2, 36 - C // 2), i); o.paste(m, (20, 790))
    nho = Image.new("RGB", (250, 94), "#3A3350")
    for n, (k, g) in enumerate((("sang", 2), ("chieu", 2), ("toi", 12))): i = ghep(H, k, g).resize((C, 92), Image.LANCZOS); nho.paste(i, (n * 82, 0), i)
    o.paste(nho, (1010, 800)); o.paste(nho.convert("L").convert("RGB"), (1010, 920)); o.save(D / "to-dong-ho.png"); print(t.size, f.stat().st_size)
