"""GD-155: dải nối mép trái bến Ember cho khung rộng, x -4833 tới -4533, y -2200 tới 230 (px tranh 108/u, gốc là gốc bến). Tranh cũ không đổi.
python -B -X utf8 keo_ben.py cat   -> hai hình dẫn cho GPT ở C:/Users/Public/gpt-khoi-ben/ve/ben-{a,b}-dan.png
python -B -X utf8 keo_ben.py       -> anh/canh/BEN-EMBER-rong/*.webp, bang.json, gpt/BEN-rong/thu.png để soi. Ảnh trong game: man-962x325.jpg"""
import json, sys, numpy as np
from pathlib import Path
from PIL import Image
from scipy.ndimage import binary_erosion, gaussian_filter, gaussian_filter as gf, gaussian_filter1d as g1, map_coordinates, median_filter
D = Path(__file__).resolve().parent; A = D.parents[2] / "projects/game-moi/greybox-web/anh"; RA = D / "gpt/BEN-rong"; P = Path("C:/Users/Public/gpt-khoi-ben/ve")
X0, X1, Y0, Y1 = -4843, -2621, -2250, 250; RONG, CAO = X1 - X0, 1250; O = {"a": Y0, "b": Y1 - CAO}; VA = -1600      # hai cửa sổ 2222 x 1250, thu về 1672 x 941
def cu(bo=("L0", "sang"), X0=X0, Y0=Y0, RONG=RONG, Y1=Y1, chen=None):
    """Tranh bến đang có trong vùng, nền trong suốt, không có dầm giàn và đèn."""
    b = json.loads((A / "canh/BEN-EMBER.json").read_text("utf8")); o = Image.new("RGBA", (RONG, Y1 - Y0))
    I = {**b["images"], **(chen or {})}; ds = [k for k, v in (chen or {}).items() if not v.get("sau")]      # mảnh nối: không có "sau" thì vẽ trước mọi lớp
    for k in b["use"]["canh:wake"]: ds += [k, *(m for m, v in (chen or {}).items() if v.get("sau") == k)]
    for k in ds:
        v = I[k]; x, y = round(-v["anchor"][0] - X0), round(-v["anchor"][1] - Y0)
        if v["lop"] in bo: continue
        i = Image.open(A / v["file"]).convert("RGBA")
        if x < RONG and y < o.height and x + i.width > 0 and y + i.height > 0: t = Image.new("RGBA", o.size); t.paste(i, (x, y)); o.alpha_composite(t)
    return o
if __name__ == "__main__" and sys.argv[1:] == ["cat"]:
    c = cu(); n = Image.new("RGBA", c.size, (34, 32, 62, 255)); n.alpha_composite(c)
    for k, y in O.items(): n.crop((0, y - Y0, RONG, y - Y0 + CAO)).convert("RGB").resize((1672, 941), Image.LANCZOS).save(P / f"ben-{k}-dan.png")
def nan(g, v, x=-4533):
    """Nắn dọc phần mới cho nét gặp đúng nét cũ ở mép cắt x: đo lệch theo đoạn 70 px, tắt dần trong 200 px ra ngoài."""
    k = x - X0; m = v[:, k:k + 8, 3].min(1) > 250; A_, B_ = gf(v[:, k:k + 8] @ np.array((.299, .587, .114, 0)), (.8, 0)).mean(1), gf(g[:, k:k + 8] @ np.array((.299, .587, .114)), (.8, 0)).mean(1); ys = np.arange(45, len(g) - 44, 10); q = []
    for y in ys: s = y - 35; q.append(min((np.abs(A_[s:y + 35] - B_[s + d:y + 35 + d]).mean() + .05 * abs(d), d) for d in range(-10, 11))[1] if m[s:y + 35].all() else 0)
    dy = np.interp(np.arange(len(g)), ys, g1(median_filter(np.array(q, float), 5), 1.3)); print("  nắn", dy.min().round(1), "tới", dy.max().round(1)); X = np.arange(RONG); w = np.clip(1 - np.maximum(k - X, 0) / 200, 0, 1) * np.clip(1 - np.maximum(X - k, 0) / 60, 0, 1); Y = np.arange(len(g))[:, None] + dy[:, None] * w[None]
    return np.dstack([map_coordinates(g[..., c], [Y, np.broadcast_to(X, Y.shape)], order=1, mode="nearest") for c in range(3)])
def ve_moi():
    """Tranh GPT ghép hai cửa sổ về cỡ gốc, có c-01.png thì phủ thêm dải vá chỗ hai cửa sổ gặp nhau. Tông kéo về phần cũ ở mọi mép, tắt dần ra xa."""
    c = np.asarray(cu(), np.float32); o = np.zeros((Y1 - Y0, RONG, 3), np.float32); cs = dict(O); (RA / "c-01.png").exists() and cs.update(c=VA)
    for k, y in cs.items():
        g = np.asarray(Image.open(RA / f"{k}-01.png").convert("RGB").resize((RONG, CAO), Image.LANCZOS), np.float32); v = c[y - Y0:y - Y0 + CAO]; print(k); g = nan(g, v); T_ = np.ones((CAO, 1, 1), np.float32)
        if k == "c": h = np.arange(CAO) + y; T_ = np.clip(np.minimum(h + 1210, -740 - h) / 90, 0, 1)[:, None, None].astype(np.float32)      # chỉ lấy dải y -1210 tới -740
        o[y - Y0:y - Y0 + CAO] = o[y - Y0:y - Y0 + CAO] * (1 - T_) + g * T_
    M = binary_erosion(c[..., 3] > 250, iterations=5).astype(np.float32)[..., None]; L_ = (c[..., :3] - o) * M; s = np.zeros_like(o)
    for q in (60, 16, 5): a, b = gaussian_filter(L_, (q, q, 0)), gaussian_filter(M, (q, q, 0)); w = np.clip(b * 2.4, 0, 1); s = s * (1 - w) + a / np.maximum(b, 1e-3) * w      # gần mép cũ thì theo sát, xa thì thôi
    return np.clip(o + s, 0, 255)
def rach(x0, x1):
    """Mép trên rách như các mép khác của bến, mép dưới theo cạnh chéo của nóc trạm. Trả (độ phủ, nét viền) cho vùng x0..x1, đủ chiều cao."""
    from PIL import ImageDraw; r = np.random.default_rng(7); xs = np.arange(-4900, -4470, 34); ys = -2177 + (xs + 4533) * -.32 + r.uniform(-26, 26, len(xs)); S = 3; w = x1 - x0; L = lambda x, y: ((x - x0) * S, (y - Y0) * S)
    P_ = [L(x, y) for x, y in zip(xs, ys)] + [L(-4470, -2140), L(-3000, -2140), L(-3000, 300), L(-4430, 297), L(-4533, 223), L(-4900, -41)]; m = Image.new("L", (w * S, (Y1 - Y0) * S)); ImageDraw.Draw(m).polygon(P_, fill=255); n = Image.new("L", m.size); ImageDraw.Draw(n).line([L(x, y + 3) for x, y in zip(xs, ys)], fill=255, width=7 * S, joint="curve")
    return tuple(np.asarray(i.resize((w, Y1 - Y0), Image.LANCZOS), np.float32) / 255 for i in (m, n))
SAU = "BEN-EMBER|san|066|Khoang trạm sau 4"      # lớp nửa mái vòm cũ. Mảnh phủ vẽ ngay trên nó, ba mái vòm kia vẫn đè lên mảnh
def phu():
    """Mảnh phủ (GDM trả lại 2026-12-29): trọn mái vòm trái và phần thân tàu cạnh nó, che nửa vòm cũ và nét nâu của mép rách cũ."""
    from PIL import ImageDraw; g = np.asarray(Image.open(RA / "d-01.png").convert("RGB").resize((RONG, CAO), Image.LANCZOS), np.float32); v = np.asarray(cu(), np.float32)[:CAO]; a, b, y0, y1 = -4833, -4220, -2235, -1005; X, Y = np.meshgrid(np.arange(RONG) + X0, np.arange(CAO) + Y0)
    ph = np.where(Y < -1652, -4232, -4273); m = np.clip((ph - X) / np.where(Y < -1652, 40, 3), 0, 1) * np.clip((-1010 - Y) / 45, 0, 1)      # phải: tới mái vòm bên cạnh. dưới: tắt dần vào giàn đỡ cũ
    M = ((v[..., 3] > 250) & (X > ph + 4)).astype(np.float32)[..., None]; L_ = (v[..., :3] - g) * M; w = M[:, 600:1500]; g = g + np.median(L_[:, 600:1500][w[..., 0] > 0], 0)
    r = np.random.default_rng(7); xs = np.arange(-4900, -4275, 34); ys = np.interp(xs, [-4900, -4533, -4390, -4285], [-2050, -2192, -2188, -2216]) + r.uniform(-13, 13, len(xs)); S = 3; q = Image.new("L", (RONG * S, CAO * S)); n = Image.new("L", q.size); D_ = lambda x, y: ((x - X0) * S, (y - Y0) * S)
    ImageDraw.Draw(q).polygon([D_(x, y) for x, y in zip(xs, ys)] + [D_(-4270, -2300), D_(-3900, -2300), D_(-3900, -900), D_(-4900, -900)], fill=255); ImageDraw.Draw(n).line([D_(x, y + 3) for x, y in zip(xs, ys)], fill=255, width=7 * S, joint="curve"); q, n = (np.asarray(z.resize((RONG, CAO), Image.LANCZOS), np.float32) / 255 for z in (q, n))
    g = g * (1 - n[..., None]) + np.array((18, 20, 40)) * n[..., None]; o = np.dstack([np.clip(g, 0, 255), m * q * 255])[y0 - Y0:y1 - Y0, a - X0:b - X0]; return Image.fromarray(np.uint8(o)), a, y0
if __name__ == "__main__" and not sys.argv[1:]:
    n = ve_moi(); (A / "canh/BEN-EMBER-rong").mkdir(exist_ok=True); I = {}
    def ghi(t, ten, i, a, y0, **them): f = f"canh/BEN-EMBER-rong/{t}.webp"; i.save(A / f, quality=86, alpha_quality=90, method=6); I[f"BEN-EMBER|san|{200 + len(I)}|{ten}"] = dict(type="room", file=f, pxPerU=108, at=[0, 0], anchor=[-a, -y0], room="BEN-EMBER", lop="san", mon=200 + len(I), px=list(i.size), rongHon=1.78, **them); print(f, i.size, (A / f).stat().st_size // 1024, "KB", round(i.width * i.height * 4 / 1e6, 1), "MB")
    for t, ten, (a, b, y0, y1) in (("trai", "Nối mép trái", (-4833, -4380, -1075, 230)), ("khe", "Khe dưới mái vòm", (-4380, -3430, -1260, -150))):
        m = n[y0 - Y0:y1 - Y0, a - X0:b - X0]; p, v = (z[y0 - Y0:y1 - Y0] for z in rach(a, b)); ghi(t, ten, Image.fromarray(np.uint8(np.dstack([np.clip(m * (1 - v[..., None]) + np.array((18, 20, 40)) * v[..., None], 0, 255), p * 255]))), a, y0)
    ghi("phu", "Mái vòm trái và thân tàu", *phu(), sau=SAU); (A / "canh/BEN-EMBER-rong/bang.json").write_text(json.dumps({"images": I, "use": {"canh:wake:rong": list(I)}}, ensure_ascii=False), "utf8")
    o = Image.new("RGBA", (RONG, Y1 - Y0), (16, 16, 44, 255)); o.alpha_composite(cu(("sang",), chen=I)); o.convert("RGB").save(RA / "thu.png")
if __name__ == "__main__" and sys.argv[1:] == ["va"]:      # hình dẫn cho lượt vá, chạy sau khi đã có thu.png
    n = Image.fromarray(np.uint8(ve_moi())).convert("RGBA"); n.alpha_composite(cu()); n.crop((0, VA - Y0, RONG, VA - Y0 + CAO)).convert("RGB").resize((1672, 941), Image.LANCZOS).save(P / "ben-c-dan.png")
