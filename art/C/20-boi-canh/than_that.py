"""Vỏ thân tàu và đá thật ở mặt bay, từ ba tờ be-mat/than-top, than-side, da-to. python -B -X utf8 than_that.py dung | xuat | commit
Mặt trên một ô 16 u, mặt bên 22,5 x 2,5 u, 81 px mỗi u. Đá giữ đúng khổ, bóng dáng và chân của ENV-07_a tới f. xuat và commit: đang giữ khóa xuất."""
import json, shutil, subprocess as sp, sys, numpy as np
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
from xuat_tam_loai import LOAI
D = Path(__file__).resolve().parent; G = D.parents[2]; A = G / "projects/game-moi/greybox-web/anh"; RA = D / "be-mat/game"; PX = 81; MUC = np.array((38, 32, 62.))
net = lambda im, co: im.resize(co, Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.2, 70, 2))


def top():
    a = np.asarray(net(Image.open(D / "be-mat/than-top.png").convert("RGB"), (1296, 1296)), np.float32).copy(); k = 1296 / 1254; s = 2.726 * k
    kep = a[round(46 * s):round(80 * s), round(44 * s):round(59 * s)].copy()      # đai kẹp, bịt đầu ống ở mép ô để lặp không bị cụt
    for x, y0, y1 in ((0, 46, 80), (1296 - kep.shape[1], 388, 418), (0, 346, 371)): h = round((y1 - y0) * s); v = np.asarray(Image.fromarray(np.uint8(kep)).resize((kep.shape[1], h), Image.LANCZOS)); a[round(y0 * s):round(y0 * s) + h, x:x + kep.shape[1]] = v
    for i in range(0, 1296, 22): a[i:i + 14, :2] = a[:2, i:i + 14] = MUC + 20      # khe tấm nét đứt ở mép ô
    return a
def ben():
    im = Image.open(D / "be-mat/than-side.png").convert("RGB"); ds = [np.asarray(net(im.crop((0, y, 2172, y + 240)), (1824, 203)), np.float32) for y in (0, 242)]; ra = []
    for a in ds: f = 40; w = np.linspace(0, 1, f)[None, :, None]; b = a[:, :-f].copy(); b[:, :f] = a[:, -f:] * (1 - w) + a[:, :f] * w; ra.append(b)
    return ra
def da():
    a = np.asarray(Image.open(D / "be-mat/da-to.png").convert("RGB"), np.float32); m = ~((a[..., 1] > 150) & (a[..., 1] - np.maximum(a[..., 0], a[..., 2]) > 60)); l, _ = nd.label(nd.binary_opening(m, iterations=2)); o = sorted([(s, i + 1) for i, s in enumerate(nd.find_objects(l)) if (l[s] == i + 1).sum() > 5000], key=lambda v: (v[0][0].start > 300, v[0][1].start)); assert len(o) == 6
    for t, (s, i) in zip("abcdef", o):
        z = tuple(slice(max(0, v.start - 3), v.stop + 3) for v in s); v = nd.binary_erosion(nd.binary_fill_holes(l[z] == i), iterations=2); c = a[z].copy(); g = np.maximum(c[..., 0], c[..., 2]); c[..., 1] = np.minimum(c[..., 1], g)      # khử ánh xanh
        cu = Image.open(D / f"be-mat/da-tam-{t}.png").convert("RGBA"); x0, y0, x1, y1 = cu.getbbox(); im = Image.fromarray(np.uint8(np.dstack([c, nd.gaussian_filter(v.astype(np.float32), .8) * 255]))); im = im.crop(im.getbbox()); r = net(im.convert("RGB"), (x1 - x0, y1 - y0)); q = np.asarray(r, np.float32); al = np.asarray(im.getchannel("A").resize(r.size, Image.LANCZOS)); q = q * (np.array((104, 98, 128)) / np.median(q[al > 128], 0)) ** .6
        to = Image.new("RGBA", cu.size); r = Image.fromarray(np.uint8(np.clip(q, 0, 255))).convert("RGBA"); r.putalpha(Image.fromarray(al)); to.paste(r, (x0, y0)); yield t, to
def dung():
    RA.mkdir(exist_ok=True); T, B = top(), ben(); tb = lambda a, mau, k=1: Image.fromarray(np.uint8(np.clip(a * np.array(mau) * k / a.mean((0, 1)), 0, 255))); n = 0
    for ten, (tren, hong, lat, dich) in LOAI.items():
        for b in "ab":
            if ten == "VL-keel" and b == "b": continue
            q = (lat + (b == "b")) % 2; t = np.roll(T[:, ::-1] if q else T, (dich // 2 + 300 * (b == "b"), dich), (0, 1)); tb(t, tren).save(RA / f"{ten}_top_{b}.webp", quality=80, method=6); h = B[(lat + (b == "b")) % 2]; tb(np.roll(h, dich, 1), hong, .86).save(RA / f"{ten}_side_{b}.webp", quality=80, method=6)
    tb(np.roll(T[::-1], (500, 200), (0, 1)), LOAI["VL-keel"][0]).save(RA / "VL-keel_roof.webp", quality=80, method=6)
    for t, im in da(): im.save(RA / f"ENV-07_{t}.webp", quality=84, method=6)
    print(f"{len(list(RA.glob('*.webp')))} hình, {sum(f.stat().st_size for f in RA.glob('*.webp')) / 1e6:.2f} MB")
VE = ("VL-xac", "VL-moc", "VL-bo", "VL-keel", "VL-keel_roof")
def xuat():
    [shutil.copy2(f, A / f.name) for f in RA.glob("*.webp")]; f = A / "khai-bao-D1.json"; raw = f.read_text("utf8"); d = json.loads(raw)
    for k in VE:
        i = raw.index(f'"{k}": {{'); j = raw.index('"pxPerU": ', i) + 10; e = j
        while raw[e] in "0123456789.": e += 1
        raw = raw[:j] + str(PX) + raw[e:]
    json.loads(raw); f.write_bytes(raw.encode("utf8")); r = sp.run(["node", "tools/gop-anh.mjs"], cwd=G / "projects/game-moi", capture_output=True, text=True, encoding="utf8"); print(r.stdout[-160:])
def commit(loi, khoa=VE, kb="khai-bao-D1.json", hinh=None, dung=(), bo=()):
    P = "projects/game-moi/greybox-web/anh/"; g = lambda *a, i=None: sp.run(["git", *a], cwd=G, capture_output=True, check=True, input=i).stdout; assert not g("diff", "--cached", "--name-only").strip()
    raw = g("show", f"HEAD:{P}bang-anh.json").decode("utf8"); h = json.loads(raw); w = json.loads((A / "bang-anh.json").read_text("utf8"))
    for k in khoa: h["images"][k] = w["images"][k]
    for k in dung: h["use"][k] = w["use"][k]
    for k in bo: h["images"].pop(k, None)
    g("add", "--", P + kb, *(P + f for f in (hinh or [v.name for v in RA.glob("*.webp")]))); s = g("hash-object", "-w", "--stdin", i=(json.dumps(h, ensure_ascii=False, indent=1) + "\n").encode("utf8")).decode().strip(); g("update-index", "--cacheinfo", f"100644,{s},{P}bang-anh.json"); g("commit", "-q", "-m", loi, "-m", "Co-Authored-By: Claude <noreply@anthropic.com>"); print(g("show", "--stat", "--oneline", "HEAD").decode("utf8")[-400:])
if __name__ == "__main__": {"dung": dung, "xuat": xuat}[sys.argv[1]]() if len(sys.argv) < 3 else commit(sys.argv[2])
