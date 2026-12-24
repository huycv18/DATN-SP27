"""Cắt khung camera 5,7 từ chính các lớp trong BEN-EMBER.pcraft: sàn, món L1 xếp trước sau với người và phế liệu theo chân món như game, cộng đèn, tiền cảnh trôi 1,25. python -B -X utf8 khung_lop.py <file.pcraft> <l1.json> <thư mục ra>"""
import sys, json, subprocess, re
from pathlib import Path
D0 = Path(__file__).resolve().parent; sys.path.insert(0, str(D0.parents[2] / "art/tools/file-ve")); import file_ve as FV
from chung import *
import khung_ben as KB
f, l1, ra = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3]); TL = 108 / U; t = json.loads(FV.cli("info", f)); G = {g["name"]: g for g in t["layers"]}; ten_l1 = [c for c in G["L1 Đồ"]["children"]]
an = lambda ids: [("layer.setProps", {"layer": i, "visible": False}) for i in ids]; tat = lambda *giu: an([g["id"] for n, g in G.items() if n not in giu and g["visible"]])
moc = lambda ds: next((l["bounds"] for l in ds if l["name"].startswith("Mốc")), None); m = moc(G["Hướng dẫn (không xuất)"]["children"]); mx, my = m[0] + 12, m[1] + 12      # điểm (0; 36) trên giấy
co = (round(t["width"] / TL), round(t["height"] / TL)); nho = lambda im: im.resize(co, Image.LANCZOS)
san = nho(FV.gop(f, *tat("Sàn"))); mon = [(c["name"], nho(FV.gop(f, *tat("L1 Đồ"), *an([v["id"] for v in ten_l1 if v is not c])))) for c in ten_l1]
def sang_():
    """Đèn cộng sáng như game: nền đen thì hòa trộn cộng ra đúng phần cần thêm."""
    a = np.asarray(nho(FV.gop(f, *tat("Ánh sáng")))).astype(float); return a[..., :3] * a[..., 3:] / 255
sang = sang_(); l0 = nho(FV.gop(f, *tat("L0 Tiền cảnh"))); chan = {}
for d in subprocess.run(["node", str(D0 / "chan.mjs"), str(l1)], capture_output=True, text=True, encoding="utf8").stdout.splitlines(): v = [float(q) for q in re.findall(r"-?\d+(?:\.\d+)?", d.split("]", 1)[1])]; chan[d.split("]", 1)[0] + "]"] = v[:4]
def truoc(c, x, z, r=.4):
    """Món có chân c che vật ở (x; z) khi nó gần camera hơn theo trục tách được, giống hinh.mjs order()."""
    x0, x1, z0, z1 = c
    if x - r >= x1 - .02 or z - r >= z1 - .02: return True
    if x + r <= x0 + .02 or z + r <= z0 + .02: return False
    return x + z > (x0 + x1 + z0 + z1) / 2
def goc_man(c, k=1.): return mx / TL + k * 0 + (U * R * ((c.x - c.z) + 36)) - W / 2, my / TL - U * .5 * ((c.x + c.z) - 36) - H / 2
def khung(cx, cz, nx, nz, nen_=None):
    c = Cam(cx, cz); gx, gy = (round(v) for v in goc_man(c)); cat = lambda im: im.crop((gx, gy, gx + W, gy + H)); im, _ = nen(60, "VG1", 3); im = im.convert("RGBA"); im.alpha_composite(cat(san)); vat = [("nguoi", nx, nz)] + [("SLV-101", *p) for p in KB.PHE] + [("ENV-16_a", a, b) for b in range(-20, 100, 4) for a in (-6, 0) if not (a == 0 and 32 < b < 40)]; bx, by = c.p(nx, nz, -2); l = Image.new("RGBA", (W, H)); ImageDraw.Draw(l).ellipse((bx - 34, by - 21, bx + 34, by + 21), fill=(14, 14, 42, 120)); im.alpha_composite(mo(l, 3))
    def dat(ma, x, z):
        if ma == "nguoi": nguoi_dat(im, c, x, z); return
        i, neo = tep(ma); X, Y = c.p(x, z); dan(im, i, X - i.width / 2, Y + neo - i.height)
    con = sorted(vat, key=lambda v: -(v[1] + v[2])); da = set()      # vật xa vẽ trước, món L1 chen vào ngay sau vật cuối cùng nó che
    thu_tu = sorted(mon, key=lambda q: -(sum(chan[q[0]])))
    for i, v in enumerate(con):
        for n_, h_ in thu_tu:
            if n_ not in da and not any(truoc(chan[n_], w[1], w[2]) for w in con[i:]): im.alpha_composite(cat(h_)); da.add(n_)
        dat(*v)
    [im.alpha_composite(cat(h_)) for n_, h_ in thu_tu if n_ not in da]
    a = np.asarray(im.convert("RGB")).astype(float); s = np.zeros((H, W, 3)); y0, x0 = max(0, -gy), max(0, -gx); q = sang[max(0, gy):gy + H, max(0, gx):gx + W]; s[y0:y0 + q.shape[0], x0:x0 + q.shape[1]] = q; che = np.zeros((H, W)); X, Y = c.p(nx, nz); im = Image.fromarray(np.uint8(np.clip(a + s, 0, 255) + .5)).convert("RGBA"); im_n = im
    ox, oy = goc_man(Cam(4.02, 35.98)); lx, ly = round(ox + 1.25 * (gx - ox)), round(oy + 1.25 * (gy - oy)); F_ = l0.crop((lx, ly, lx + W, ly + H)); b = np.asarray(F_).copy(); Yy, Xx = np.mgrid[:H, :W]; b[..., 3] = (b[..., 3] * np.clip((np.hypot(Xx - X, Yy - Y + 45) - 130) / 110, 0, 1)).astype(np.uint8); im.alpha_composite(Image.fromarray(b)); return im, c
if __name__ == "__main__":
    for t_, ((x, z), ten) in KB.KHUNG_.items():
        im, c = khung(*KB.KHUNG[t_], x, z); im.convert("RGB").save(ra / f"{t_}.png"); xam = im.convert("L").resize((480, 270), Image.LANCZOS); xam.save(ra / f"{t_}-xam-480.png"); g = np.asarray(im.convert("L")).astype(float); xam = np.asarray(xam).astype(float); a, b = c.p(x, z); v = [KB.noi_bat(xam, a, b - 48, 11)] + [KB.noi_bat(xam, X, Y - 8) for X, Y in (c.p(*q) for q in KB.PHE) if 60 < X < W - 60 and 60 < Y < H - 60]; print(f"{ten}: mảng trống {KB.trong_trai(g)[0]:.1%} | người hơn vành {v[0][0]:.0f} bậc, {v[0][1]:.1%} khung sáng hơn người | SLV-101 hơn vành " + ", ".join(f"{q[0]:.0f}" for q in v[1:]))
    o = Image.new("RGB", (1920, 1080))      # thử che: đứng sau và trước cẩu, thang nâng, trụ cửa khí
    for i, (nx, nz) in enumerate(((7.2, 33.6), (6.2, 30.2), (-2.2, 36.4), (-3.2, 32.4), (1.3, 34.6), (-.9, 33.0), (5.2, 34.2), (10.6, 31.8))): im, c = khung(nx - .5, nz, nx, nz); a, b = c.p(nx, nz); a, b = round(a), round(b); o.paste(im.convert("RGB").crop((a - 240, b - 300, a + 240, b + 240)), (480 * (i % 4), 540 * (i // 4)))
    o.save(ra / "thu-che.png")
