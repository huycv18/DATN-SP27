"""Lớp chữ của bốn tờ map, vẽ sau cùng và đọc chữ từ map-dang-a-ten.json. Tên trên tranh tự tìm chỗ trống gần điểm mong muốn.
Trượt là dừng nếu có khung chữ tràn mép, đè khung chữ khác, đè ô cỡ thật, dấu số, cụm mốc hay miệng ngách."""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from ghep import F, TROI
SANG, MO_TA, CO_MO_TA, DONG = "#FFFFFF", "#E6E4F2", 22, 27      # px ở 3840 x 2160, 22 px là 11 px ở 1920 x 1080
class Chu:
    def __init__(s, to, mep=30):
        s.to, s.d, s.mep = to, ImageDraw.Draw(to), mep; s.viec, s.khung, s.vat, s.lot = [], [], [], []; s.cam = Image.new("L", to.size); a = np.asarray(to.convert("L")).astype(np.float32); s.roi = np.pad((a > 62).astype(np.float32), ((1, 0), (1, 0))).cumsum(0).cumsum(1)      # roi: chỗ có vật sáng, chữ nên tránh
    def ngat(s, t):
        """Hai dòng dài gần bằng nhau, câu dưới sáu chữ để một dòng."""
        w = t.split(" "); f = F(CO_MO_TA); dai = lambda q: s.d.textlength(" ".join(q), font=f)
        if len(w) < 6: return [t]
        c = min(range(1, len(w)), key=lambda c: max(dai(w[:c]), dai(w[c:]))); return [" ".join(w[:c]), " ".join(w[c:])]
    def khoi(s, nhom, dong):
        """Một khối chữ: dong là các (x, y, chữ, cỡ, đậm, màu, neo). Ghi khung thật của chữ, kể cả viền tối."""
        b = np.array([s.d.textbbox((x, y), t, font=F(n, dam), anchor=neo, stroke_width=3) for x, y, t, n, dam, _, neo in dong]); k = (*b[:, :2].min(0), *b[:, 2:].max(0)); s.khung.append((nhom, k)); s.viec += dong; return k
    def chan(s, ten, k): s.vat.append((ten, tuple(k)))
    def hang(s, X, Y, t, mo_):
        """Một mục trong bảng, canh trái: tên rồi mô tả. Trả độ cao đã dùng."""
        q = s.ngat(mo_) if mo_ else []; s.khoi(t, [(X, Y + 16, t, 28, True, SANG, "lm")] + [(X, Y + 45 + DONG * i, c, CO_MO_TA, False, MO_TA, "lm") for i, c in enumerate(q)]); return 38 + DONG * len(q) + 10
    def ten(s, X, Y, t, n, mo_="", xa=420):
        """Tên trên tranh ở chỗ trống gần (X, Y) nhất, mô tả canh giữa ngay dưới."""
        q = s.ngat(mo_) if mo_ else []; dong = lambda x, y: [(x, y, t, n, True, SANG, "mm")] + [(x, y + n * .62 + CO_MO_TA * .6 + DONG * i, c, CO_MO_TA, False, MO_TA, "mm") for i, c in enumerate(q)]
        b = np.array([s.d.textbbox((x, y), c, font=F(k, dam), anchor=neo, stroke_width=3) for x, y, c, k, dam, _, neo in dong(0, 0)]); x0, y0, x1, y1 = *b[:, :2].min(0) - 8, *b[:, 2:].max(0) + 8; W, H = s.to.size
        l = s.cam.copy(); d = ImageDraw.Draw(l); [d.rectangle(k, fill=255) for _, k in s.khung + s.vat]; cam = np.pad((np.asarray(l) > 0).astype(np.float32), ((1, 0), (1, 0))).cumsum(0, dtype=np.float64).cumsum(1); tot = None
        for dy in range(-xa, xa + 1, 10):
            for dx in range(-xa, xa + 1, 10):
                a, b_, c, e = (int(v) for v in (X + dx + x0, Y + dy + y0, X + dx + x1, Y + dy + y1))
                if a < s.mep or b_ < s.mep or c > W - s.mep or e > H - s.mep: continue
                o = lambda I: I[e, c] - I[b_, c] - I[e, a] + I[b_, a]
                if o(cam) > .5: continue
                gia = np.hypot(dx, dy * 1.2) / 150 + 6 * o(s.roi) / ((c - a) * (e - b_))
                if tot is None or gia < tot[0]: tot = (gia, dx, dy)
        assert tot, f"không còn chỗ trống cho chữ {t}"
        s.lot.append(s.khoi(t, dong(X + tot[1], Y + tot[2]))); return tot
    def xong(s):
        """Lót bóng tối mờ dưới tên trên tranh, vẽ chữ, rồi kiểm mọi khung."""
        l = Image.new("L", s.to.size); d = ImageDraw.Draw(l); [d.rounded_rectangle((a - 6, b - 4, c + 6, e + 4), 24, fill=128) for a, b, c, e in s.lot]; s.to.paste(tuple(round(v * .7) for v in TROI), (0, 0), l.filter(ImageFilter.GaussianBlur(14))); d = ImageDraw.Draw(s.to)
        for x, y, t, n, dam, mau, neo in s.viec: d.text((x, y), t, font=F(n, dam), fill=mau, anchor=neo, stroke_width=3, stroke_fill=TROI)
        return d
    def kiem(s):
        W, H = s.to.size; loi = []; de = lambda a, b: min(a[2], b[2]) - max(a[0], b[0]) > 0 and min(a[3], b[3]) - max(a[1], b[1]) > 0; cam = np.asarray(s.cam) > 0
        for i, (t, k) in enumerate(s.khung):
            if k[0] < 20 or k[1] < 10 or k[2] > W - 20 or k[3] > H - 10: loi.append(f"{t}: tràn mép")
            loi += [f"{t}: đè chữ {u}" for u, q in s.khung[i + 1:] if de(k, q)] + [f"{t}: đè {u}" for u, q in s.vat if de(k, q)]
        for k in s.lot:
            a, b, c, e = map(int, k)
            if cam[b:e, a:c].any(): loi.append(f"{next(t for t, q in s.khung if q == k)}: đè cụm mốc hoặc miệng ngách")
        nho = min(n for *_, n, _, _, _ in s.viec); print(f"  chữ: {len(s.khung)} khối, nhỏ nhất {nho / 2:g} px ở 1920 x 1080, {len(loi)} lỗi" + "".join("\n    " + e for e in loi)); assert not loi and nho >= 22
