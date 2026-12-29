"""GD-155: hai mảnh nối hai bên tranh Cảng cho khung tới 3:1. Tranh cũ không đổi, mảnh mới phủ từ mép khung 16:9 (cách tâm 1248 px) ra ngoài.
Bên trái lấy từ tranh bến (canh-ben/canh-chot.png, khớp 0 px), bên phải là GPT vẽ nối (gpt/CANG-rong/phai-01.png).
python -B -X utf8 keo_cang.py            -> anh/canh/KH07-giao-thuong-rong/*.webp và bang.json cùng khuôn KH07-giao-thuong.json. Bảng nằm trong thư mục con để tools/gop-anh.mjs chưa tự nhặt, ca-canh.png để soi, hai ảnh thử cỡ màn"""
import json, numpy as np
from pathlib import Path
from PIL import Image
from scipy.ndimage import gaussian_filter as gf, gaussian_filter1d as g1, map_coordinates, median_filter as nd_median
D = Path(__file__).resolve().parent; RA = D / "gpt/CANG-rong"; W, H, VIEN = 1920, 1080, 36; TL = 1.3; RONG = 700      # RONG: px khung 1920 thêm mỗi bên. 3:1 ở cỡ 6,5 cần 660, chừa 40 cho rung màn
lum = np.array((.299, .587, .114))
mo = lambda p, *c: np.asarray(Image.open(p).convert("RGB").resize(c, Image.LANCZOS) if c else Image.open(p).convert("RGB"), np.float32)
def ha(m, xa, dam):
    """Hạ tông: ra xa tối dần, bớt màu, chỗ sáng ép xuống để không hút mắt. xa: 0 ở mép, 1 ở ngoài cùng."""
    l = m @ lum; t = 34 + 14 * (1 - xa); k = np.where(l > t, t + (l - t) * (.62 - .34 * xa), l) / np.maximum(l, 1); m = m * k[..., None]; l = (m @ lum)[..., None]; s = (.12 + .33 * xa)[..., None]
    return (m * (1 - s) + l * np.array((.86, .8, 1.35)) * s) * (1 - dam * xa ** .8)[..., None]
def diu(m, xa, k=.5, ra=.17):
    """Hạ riêng nét phát sáng (vạch vàng, viền xanh, đèn, cửa sổ) đi k, để không trông như chỗ đi tới được. Nét sáng là chỗ rực hẳn hơn vải nền quanh nó. Bắt đầu từ 0 ở mép nối, đủ mức sau ra bề rộng."""
    ruc = np.maximum(m[..., 0] - m[..., 2], 0) + np.maximum(m[..., 2] - m[..., 0] - 24, 0) * 1.2; s = gf(np.clip((ruc - 6) / 16, 0, 1), .8); nen = np.stack([gf(np.minimum(m[..., c], 52), 14) for c in range(3)], -1)
    s = (s * k * np.clip(xa / ra, 0, 1))[..., None]; return m * (1 - s) + np.minimum(nen, m) * s
def khop(nguon, cu, d=70):
    """Hệ số tông theo từng hàng để dải d px cuối của nguồn trùng cu, mờ mịn theo chiều dọc."""
    a, b = (g1(v.mean(1), 40, axis=0, mode="nearest") for v in (nguon, cu)); return ((b + 2) / (a + 2))[:, None]
def tranh_cu(): return mo(D / "gpt/CANG/phong-01.png", W, H)
def ben_trai(p):
    k = 11.4 / 13; b = Image.open(D / "canh-ben/canh-chot.png").convert("RGB"); x0, y0 = 1480 - RONG / k, 940 - VIEN / k; w, h = (RONG + 100) / k, (H + 2 * VIEN) / k
    m = np.asarray(b.transform((RONG + 100, H + 2 * VIEN), Image.EXTENT, (x0, y0, x0 + w, y0 + h), Image.BICUBIC), np.float32); cu = np.pad(p[:, :100], ((VIEN, VIEN), (0, 0), (0, 0)), mode="reflect")
    m = m * khop(m[:, RONG:RONG + 70], cu[:, :70]); xa = np.clip((RONG - np.arange(RONG)) / RONG, 0, 1)[None].repeat(len(m), 0); r = diu(ha(m[:, :RONG], xa, .5), xa); return lien(r[:, ::-1], cu[:, ::-1])[:, ::-1]
def ben_phai(p, f="phai-01.png"):
    g = mo(RA / f, W, H); cu = p[:, W - 100:]; dx, dy = lech(g, p); g = np.roll(g, (-dy, -dx), (0, 1)); g[:, W - max(dx, 0) - 1:] = g[:, W - max(dx, 0) - 2:W - max(dx, 0) - 1]
    g = nan(g, p); m = g[:, 1200:1200 + RONG]; m = m * khop(g[:, 1130:1200], cu[:, 30:]); m = np.pad(m, ((VIEN, VIEN), (0, 0), (0, 0)), mode="reflect"); xa = (np.arange(RONG) / RONG)[None].repeat(len(m), 0)
    return lien(ha(m, xa, .35), np.pad(cu, ((VIEN, VIEN), (0, 0), (0, 0)), mode="reflect"))
def lech(g, p):
    """GPT hay xê vài px: tìm độ dời khớp nét nhất ở 500 px cuối của phần cũ."""
    n = lambda a: np.hypot(*np.gradient(gf(a @ lum, 1.2))); A = n(p[20:-20, W - 520:W - 20]); B = n(g); r = max((float(np.corrcoef(A.ravel(), B[20 + dy:H - 20 + dy, 680 + dx:1180 + dx].ravel())[0, 1]), dx, dy) for dy in range(-12, 13) for dx in range(-12, 13)); print("phải, độ khớp và lệch:", r); return r[1:]
def nan(g, p, x0=1200, xa=300):
    """Nắn dọc phần GPT vẽ cho từng nét gặp đúng nét cũ ở mép: đo độ lệch của 8 cột cuối theo từng đoạn 90 px, tắt dần trong xa px."""
    a, b = (gf((v @ lum).mean(1), .8) for v in (p[:, W - 8:], g[:, x0 - 8:x0])); ys = np.arange(40, H - 39, 12); lech_ = []
    for y in ys:
        A = a[max(0, y - 45):y + 45]; rs = [(np.abs(A - b[max(0, y - 45) + d:max(0, y - 45) + d + len(A)]).mean() + .02 * abs(d), d) if max(0, y - 45) + d >= 0 and max(0, y - 45) + d + len(A) <= H else (99, 0) for d in range(-10, 11)]; lech_.append(min(rs)[1])
    dy = np.interp(np.arange(H), ys, g1(nd_median(np.array(lech_, float), 5), 1.2)); print("nắn mép phải, px:", round(dy.min(), 1), "tới", round(dy.max(), 1)); X = np.arange(g.shape[1]); k = np.clip(1 - (X - x0) / xa, 0, 1); k = k * k * (3 - 2 * k)
    Y = np.arange(H)[:, None] + dy[:, None] * k[None]; return np.dstack([map_coordinates(g[..., c], [Y, np.broadcast_to(X, Y.shape)], order=1, mode="nearest") for c in range(3)])
def lien(m, cu, d=46):
    """Xóa vạch ở mép: cộng phần chênh của cột sát mép, tắt dần trong d px. m có mép ở cột 0, cu có mép ở cột cuối."""
    c = gf(cu[:, -6:].mean(1) - m[:, :6].mean(1), (9, 0)); return np.clip(m + c[:, None] * np.exp(-np.arange(m.shape[1]) / d * 2)[None, :, None], 0, 255)
def ra108(m): return Image.fromarray(np.uint8(np.round(np.clip(m, 0, 255)))).resize((round(m.shape[1] * TL), 1498), Image.LANCZOS)
def dua(ds):
    """Hai dòng bảng hình. anchor là chỗ tâm phòng tính từ góc trên trái của mảnh, rongHon: chỉ nạp khi khung rộng hơn tỷ lệ này."""
    A = D.parents[2] / "projects/game-moi/greybox-web/anh"; ten = "KH07-giao-thuong-rong"; (A / "canh" / ten).mkdir(exist_ok=True); I = {}
    for n, (m, neo) in enumerate(ds.items()):
        f = f"canh/{ten}/{m}.webp"; i = ra108(neo[1]); i.save(A / f, quality=88, method=6); k = f"KH07-giao-thuong|ngoai|{21 + n:03d}|Nối bên {'trái' if m == 'trai' else 'phải'}"; I[k] = dict(type="room", file=f, pxPerU=108, at=[0, 0], anchor=[neo[0], 749], room="KH07-giao-thuong", lop="ngoai", mon=21 + n, px=list(i.size), rongHon=1.78); print(k, i.size, (A / f).stat().st_size // 1024, "KB,", round(i.width * i.height * 4 / 1e6, 1), "MB khi mở")
    (A / "canh" / ten / "bang.json").write_text(json.dumps({"images": I, "use": {"tram:KH07-giao-thuong:rong": list(I)}}, ensure_ascii=False), "utf8")
def thu(w, h):
    """Ảnh như trên màn w x h: tranh đang có của game, hai mảnh đè lên từ 1248 px ra ngoài. Chưa có ánh sáng, tàu, người và HUD của game."""
    A = D.parents[2] / "projects/game-moi/greybox-web/anh"; b = json.loads((A / "canh/KH07-giao-thuong.json").read_text("utf8")); r = json.loads((A / "canh/KH07-giao-thuong-rong/bang.json").read_text("utf8")); I = {**b["images"], **r["images"]}; thu_tu = b["use"]["tram:KH07-giao-thuong"]; thu_tu = thu_tu[:1] + list(r["images"]) + thu_tu[1:]
    n = np.zeros((1498, 4316, 3), np.float32)
    for k in thu_tu:
        v = I[k]; i = np.asarray(Image.open(A / v["file"]).convert("RGBA"), np.float32); x, y = round(2158 - v["anchor"][0]), round(749 - v["anchor"][1]); c = n[y:y + i.shape[0], x:x + i.shape[1]]; a = i[..., 3:] / 255
        c[:] = np.minimum(255, c + i[..., :3] * a) if v["lop"] == "sang" and "cửa" not in k else c if v["lop"] == "sang" else c * (1 - a) + i[..., :3] * a
    cao = 1404; rg = min(cao * w / h, 4212); x = (4316 - rg) / 2; return Image.fromarray(np.uint8(n)).crop((round(x), 47, round(x + rg), 47 + cao)).resize((w, h), Image.LANCZOS)
if __name__ == "__main__":
    p = tranh_cu(); g = np.pad(p, ((VIEN, VIEN), (0, 0), (0, 0)), mode="reflect"); t, f = ben_trai(p), ben_phai(p); ra108(np.concatenate([t, g, f], 1)).save(RA / "ca-canh.png")
    dua({"trai": (2158, t), "phai": (-1248, f)}); [thu(w * k, h * k).save(RA / f"man-{w}x{h}.jpg", quality=92) for w, h, k in ((962, 325, 2), (2560, 1080, 1))]
