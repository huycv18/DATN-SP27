"""ĐÃ BỎ, Lead chọn đồng hồ ba múi (dong_ho.py, lấy hình mặt trời và trăng từ đây). Hình dải buổi trong ngày trên HUD (GD-178, ART-94). Cùng bộ vẽ với mảnh điện thoại (32-ui-dien-thoai/manh.py), không sinh ảnh. Đơn vị là px ở 962 x 325, xuất gấp 3.
python -B -X utf8 buoi.py -> dai-ba-o/"""
import sys, pathlib, json
D = pathlib.Path(__file__).resolve().parent; sys.dont_write_bytecode = True; sys.path.insert(0, str(D.parent / "32-ui-dien-thoai"))
import numpy as np, manh as M, ve
from manh import *
M.K = ve.S = K = 3; D = pathlib.Path(__file__).resolve().parent
O = 24      # mỗi hình nằm giữa một ô 24 px, một màu trắng, dùng làm mask để tô màu theo trạng thái

def h_sang(s): q = np.hypot(s.X, s.Y - 4); t = [np.radians(a) for a in (-157, -123.5, -90, -56.5, -23)]; return np.min([np.maximum(q - 5.4, s.Y - 4), s.doan([(-10.2, 7.4), (10.2, 7.4)]) - 1.15] + [s.doan([(8. * np.cos(a), 4 + 8. * np.sin(a)), (11. * np.cos(a), 4 + 11. * np.sin(a))]) - 1.05 for a in t], 0)
def h_chieu(s): return np.min([np.hypot(s.X, s.Y) - 5.] + [s.doan([(7.7 * np.cos(a), 7.7 * np.sin(a)), (10.5 * np.cos(a), 10.5 * np.sin(a))]) - 1.1 for a in np.arange(8) * np.pi / 4], 0)
def h_toi(s): return np.maximum(np.hypot(s.X + .8, s.Y) - 9., 7.4 - np.hypot(s.X - 4., s.Y + 2.6))
def h_chuyen(s): return np.min([s.doan([(-1, -6.2), (-6.4, -6.2), (-6.4, 6.2), (-1, 6.2)]) - 1.15, s.doan([(-2.4, 0), (6.4, 0)]) - 1.15, s.doan([(3.4, -3.4), (6.8, 0), (3.4, 3.4)]) - 1.15], 0)
def h_ban(s):
    vay = np.min([np.maximum(np.hypot(s.X - x, s.Y + 1.6) - 2.75, -2.6 - s.Y) for x in (-5.05, 0, 5.05)], 0); return np.min([s.da_giac([(-6, -7), (6, -7), (7.6, -1.6), (-7.6, -1.6)]), vay, s.chu_nhat(-6.6, 3., 6.6, 5.2), s.chu_nhat(-6.4, -1, -4.6, 7.4), s.chu_nhat(4.6, -1, 6.4, 7.4)], 0)
def h_ve(s): return s.doan([(-6.6, .6), (-2, 5.2), (6.8, -4.8)]) - 1.7
def h_hong(s): return np.minimum(s.doan([(-5, -5), (5, 5)]), s.doan([(5, -5), (-5, 5)])) - 1.7
def h_bo(s): return np.minimum(s.doan([(-5.8, -5), (-.8, 0), (-5.8, 5)]), s.doan([(1, -5), (6, 0), (1, 5)])) - 1.4
def h_neo(s):      # cờ lê chéo, hai đầu hở như cờ lê của huy hiệu cần sửa
    u, v = (s.X + s.Y) * .7071, (s.Y - s.X) * .7071; dau = np.maximum(np.hypot(u, v + 5) - 4.4, -np.maximum(np.abs(u) - 1.7, v + 4.6)); return np.minimum(np.minimum(dau, np.maximum(np.abs(u) - 1.8, np.abs(v - 1.6) - 5.6)), np.hypot(u, v - 7) - 2.6)
HINH = {"sang": (h_sang, 22, "buổi Sáng"), "chieu": (h_chieu, 22, "buổi Chiều"), "toi": (h_toi, 22, "buổi Tối"), "chuyen": (h_chuyen, 16, "việc: một chuyến ra ngoài"), "ban": (h_ban, 16, "việc: bán hàng"),
    "ve": (h_ve, 18, "đã dùng: về được, đã bán"), "hong": (h_hong, 18, "đã dùng: thất bại"), "bo": (h_bo, 18, "đã dùng: bỏ qua"), "neo": (h_neo, 18, "đã dùng: sửa neo")}
def hinh(f):
    s = T(-O // 2, -O // 2, O // 2, O // 2, 5); x, y = s.X.copy(), s.Y.copy(); s.X, s.Y = x + .22 * s.r[0](y), y + .22 * s.r[2](x); s.phu(s.aa(f(s)), "#FFFFFF"); return s.xong()

G = 11      # góc khung co giãn, lòng 64
def khung_(tt):
    L_ = 4; w = 64 + 2 * (G + L_); s = T(0, 0, w, w, 21); o = (L_, L_, w - L_, w - L_); d = s.hop(*o, 9, .3)
    if tt == "nay": s.phu(s.aa(s.hop(*o, 9, .3, 0, 2) - 1.8), "#0C0F2C", .8); s.phu(s.aa(d - 1.5), KHOI); s.phu(s.aa(d), NGA, giay=2.2); s.bong(d, NGA_BONG, 3); s.vong(d, 1.5, 2.8, CAM); s.vong(d, 3.3, .8, MUC, .8)
    elif tt == "toi": s.phu(s.aa(d), "#262C6A", .95, 1.4); s.vong(d, .6, 1.1, VIEN_NAVY, .7)
    else: s.phu(s.aa(d), "#0D1030", .95, 1.2); s.phu(s.aa(d) * np.clip(1 - (s.Y - o[1]) / 9, 0, 1), "#000008", .6); s.vong(d, .5, 1, VIEN_NAVY, .38)
    return s.xong()
KHUNG = {"nay": "ô đang ở, chữ mực #1D2045", "toi": "ô chưa tới, hình và chữ #AAB6DC", "xong": "ô đã dùng, hình buổi #6F78A8"}
def mui_ten(): s = T(0, 0, 90, 12, 5); s.X, s.Y = s.X.copy(), s.Y + .3 * s.r[2](s.X); d = np.minimum(s.doan([(3, 6), (84.6, 6)]) - 1.3, s.doan([(81.4, 2.8), (85.6, 6), (81.4, 9.2)]) - 1.3); s.phu(s.aa(d - 1.1), KHOI); s.phu(s.aa(d), CAM); return s.xong()

gian = lambda i, w, h: keo(i, (w + 8) * K, (h + 8) * K, [(G + 4) * K] * 4)      # như border-image
def to_soi(H, KH, mt, ra):
    from PIL import ImageDraw, ImageFont; F = lambda c, dam=700: (lambda f: (f.set_variation_by_axes([dam]), f)[1])(ImageFont.truetype(str(WEB / "phong/montserrat.woff"), round(c * K))); tam = Image.open(ANH / "ui/dt-tam-tron.webp").convert("RGBA").resize((round(Image.open(ANH / "ui/dt-tam-tron.webp").width * K / 2),) * 2, Image.LANCZOS)
    ti = dict(sang="Sáng", chieu="Chiều", toi="Tối"); XANH = "#8FE0B0"; CAMN = "#FF9A5A"
    def dan(o, t, x, y, co_, mau): i = H[t].resize((round(O * K * co_ / 22 if HINH[t][1] == 22 else O * K * co_ / HINH[t][1]),) * 2, Image.LANCZOS); m = Image.new("RGBA", i.size, mau); m.putalpha(i.getchannel("A")); o.alpha_composite(m, (round(x * K - i.width / 2), round(y * K - i.height / 2)))
    def dai(ngay, o3, dong):
        o = Image.new("RGBA", (330 * K, 92 * K)); d = ImageDraw.Draw(o); x = 58; rong = [100 if a[1] == "nay" else 68 for a in o3]; w = 58 + sum(rong) + 4 * 2 + 6
        khung_tam = lambda x0, y0, w_, h_: o.alpha_composite(keo(tam, (w_ + 10) * K, (h_ + 10) * K, [17 * K] * 4), (x0 * K, y0 * K))
        khung_tam(0, 0, w, 52); d.text((5 * K + 29 * K, 5 * K + 14 * K), "Ngày", "#AAB6DC", F(13, 500), "mm"); d.text((34 * K, 40 * K), str(ngay), "#EAF1FF", F(22, 800), "mm")
        for (b, tt, *v), r in zip(o3, rong):
            h = 48 if tt == "nay" else 42; y = 26 - h / 2; q = gian(KH[tt], r, h); o.alpha_composite(q, (round((x + 5 - 4) * K), round((y + 5 - 4) * K))); X, Y = x + 5, y + 5; m = MUC if tt == "nay" else "#AAB6DC"
            if tt == "nay": dan(o, b, X + 18, Y + 15.5, 22, m); d.text(((X + 62) * K, (Y + 15) * K), ti[b], m, F(17, 800), "mm"); l = d.textlength(v[1], F(13, 700)) / K; k = 18 if v[0] else 0; x1 = X + r / 2 - (l + k) / 2; v[0] and dan(o, v[0], x1 + 7, Y + 34.5, 16, m); d.text(((x1 + k) * K, (Y + 34.5) * K), v[1], m, F(13, 700), "lm")
            elif tt == "toi": ds = [b] + v[0]; k = len(ds); [dan(o, t, X + r / 2 + (j - (k - 1) / 2) * 21, Y + 13.5, 18 if t == b else 16, m) for j, t in enumerate(ds)]; d.text(((X + r / 2) * K, (Y + 31.5) * K), ti[b], m, F(13, 600), "mm")
            else: mm = {"ve": XANH, "hong": CAMN, "bo": "#C6CDEB", "neo": XANH}[v[0]]; dan(o, b, X + r / 2 - 12, Y + 13.5, 17, "#6F78A8"); dan(o, v[0], X + r / 2 + 11, Y + 13.5, 18, mm); d.text(((X + r / 2) * K, (Y + 31.5) * K), v[1], mm, F(13, 600), "mm")
            x += r + 4
        l = round(d.textlength(dong, F(13, 700)) / K) + 18; khung_tam(0, 57, l, 24); d.text((14 * K, (5 + 57 + 12) * K), dong, "#EAF1FF", F(13, 700), "lm"); return o
    ds = [dai(1, [("sang", "xong", "ve", "Đã về"), ("chieu", "nay", "neo", "Sửa neo"), ("toi", "toi", ["ban"])], "Chiều nay: sửa Khoang neo"), dai(2, [("sang", "nay", "chuyen", "Ra ngoài"), ("chieu", "toi", ["chuyen"]), ("toi", "toi", ["ban"])], "Còn 2 chuyến trước khi tối"),
        dai(2, [("sang", "xong", "ve", "Đã về"), ("chieu", "nay", "chuyen", "Ra ngoài"), ("toi", "toi", ["ban"])], "Còn 1 chuyến trước khi tối"), dai(9, [("sang", "xong", "hong", "Thất bại"), ("chieu", "xong", "bo", "Bỏ qua"), ("toi", "nay", None, "Bán, đi đêm")], "Tối: bán hàng hoặc đi đêm"),
        dai(9, [("sang", "nay", "chuyen", "Ra ngoài"), ("chieu", "toi", ["chuyen"]), ("toi", "toi", ["ban", "chuyen"])], "Còn 2 chuyến trước khi tối"), dai(1, [("sang", "xong", "ve", "Đã về"), ("chieu", "xong", "neo", "Sửa neo"), ("toi", "nay", "ban", "Bán hàng")], "Tối: Tikko ghé cảng"), dai(4, [("sang", "xong", "ve", "Đã về"), ("chieu", "xong", "ve", "Đã về"), ("toi", "xong", "ve", "Đã bán")], "Hết ngày. Về Buồng ngủ đông")]
    o = Image.new("RGB", (330 * K * 2, 92 * K * 4 + 520), "#3A3350")
    for n, i in enumerate(ds): o.paste(i, ((n % 2) * 330 * K, (n // 2) * 92 * K), i); m = i.resize((330, 92), Image.LANCZOS); o.paste(m, (10 + (n % 3) * 335, 92 * K * 4 + 210 + (n // 3) * 100), m)
    dd = ImageDraw.Draw(o); x = 20
    for t in HINH: dan2 = H[t].resize((108, 108), Image.LANCZOS); m = Image.new("RGBA", dan2.size, "#EAF1FF"); m.putalpha(dan2.getchannel("A")); o.paste(m, (x, 92 * K * 4 + 10), m); m = H[t].resize((O, O), Image.LANCZOS); w_ = Image.new("RGBA", m.size, "#EAF1FF"); w_.putalpha(m.getchannel("A")); o.paste(w_, (x + 42, 92 * K * 4 + 130), w_); x += 125
    o.paste(mt, (x + 20, 92 * K * 4 + 40), mt); dd.text((1040, 92 * K * 4 + 220), "1:1 trên điện thoại", "#FFFFFF", F(8, 600)); o.save(ra)

if __name__ == "__main__":
    ra = D / "dai-ba-o"; H = {k: hinh(v[0]) for k, v in HINH.items()}; KH = {k: khung_(k) for k in KHUNG}; mt = mui_ten(); c = O * K; to = Image.new("RGBA", (c * len(H), c)); [to.paste(i, (n * c, 0)) for n, i in enumerate(H.values())]
    luu = lambda i, t: i.save(ra / f"{t}.webp", quality=92, alpha_quality=100, method=6); luu(to, "buoi-h"); [luu(i, f"buoi-{k}") for k, i in KH.items()]; luu(mt, "buoi-doi")
    (ra / "buoi.json").write_text(json.dumps(dict(ghi_chu="GD-178. px ở 962 x 325, hình nét gấp 3, máy tính nhân 1,6.", net=K, hinh=dict(file="ui/buoi-h.webp", o=O, thuTu=list(H), co={k: v[1] for k, v in HINH.items()}, nghia={k: v[2] for k, v in HINH.items()}),
        khung={k: dict(file=f"ui/buoi-{k}.webp", cat=(G + 4) * K, vien=G + 4, tran=4, dung=v) for k, v in KHUNG.items()}, muiTen=dict(file="ui/buoi-doi.webp", rong=90, cao=12)), ensure_ascii=False, indent=1) + "\n", "utf8", newline="\n")
    to_soi(H, KH, mt, ra / "to-buoi.png"); print({f.name: f.stat().st_size for f in sorted(ra.glob("buoi*"))})
