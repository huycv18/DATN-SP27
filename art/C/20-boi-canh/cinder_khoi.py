"""ART-68: bốn khối nhỏ quanh Station Cinder từ gpt/cinder-ngoai/khoi-01. python -B -X utf8 cinder_khoi.py dan <ra.png> | cat <thư mục ra> | xuat <thư mục đã cắt> | den <thư mục ra>
den: ENV-20 đèn trên nóc từ den-01.png, giữ khổ và mốc cũ. Bản tắt nhuộm từ bản sáng nên hai hình trùng khít, nháy không giật."""
import json, subprocess as sp, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
D = Path(__file__).resolve().parent; A = D.parents[2] / "projects/game-moi/greybox-web/anh"
O = {"ENV-18_v1": (130, 20), "ENV-18_v5": (1130, 20), "ENV-18_v6": (130, 600), "ENV-18_v3": (1130, 590)}; K = 1.4; N = 1.5      # chỗ đặt trên tờ dẫn, cỡ trên tờ, cỡ ra (99 px mỗi u)


def khoi(t):
    """Khối cũ ở cỡ 66 px mỗi u, bỏ mảnh vách thừa của V1. Trả hình và hình đủ khối để dẫn GPT."""
    im = Image.open(D / f"be-mat/cu-{t}.webp").convert("RGBA"); im = im.resize((im.width * 2, im.height * 2), Image.LANCZOS)
    if t == "ENV-18_v1": al = im.getchannel("A"); ImageDraw.Draw(al).polygon([(224, 0), (224, 14), (372, 122), (403, 162), (403, 384), (448, 384), (448, 0)], fill=0); im.putalpha(al)
    du = im.copy()
    if t == "ENV-18_v3": du = Image.alpha_composite(im.transpose(Image.FLIP_LEFT_RIGHT), im)
    return im, du


def dan(ra):
    W = Image.new("RGB", (1920, 1080), (0, 255, 0))
    for t, (x, y) in O.items(): s = khoi(t)[1]; s = s.resize((round(s.width * K), round(s.height * K)), Image.LANCZOS); W.paste(s, (x, y), s)
    W.save(ra)


def xoa(im):
    """Xóa nét xước trông như chữ GPT vẽ ở vách V1 và V3: đóng nét sẫm mảnh trong hai vùng (px của tranh)."""
    a = np.asarray(im).copy(); m = Image.new("L", im.size); d = ImageDraw.Draw(m); d.polygon([(512, 398), (543, 378), (546, 392), (514, 414)], fill=255); d.polygon([(1262, 858), (1356, 795), (1362, 806), (1350, 816), (1266, 876)], fill=255); w = nd.gaussian_filter(np.asarray(m, np.float32) / 255, 1.2)[..., None]
    v = np.dstack([nd.gaussian_filter(nd.median_filter(nd.grey_closing(a[..., i], size=(11, 11)), 7).astype(np.float32), 1.5) for i in range(3)]); a[..., :3] = np.uint8(a[..., :3] * (1 - w) + v * w); return Image.fromarray(a)


def cat(ra):
    from cinder_ngoai import cat_khung, diu, to
    im, M, s = to("khoi"); im = xoa(im); mau = np.asarray(Image.open(A / "tam-concept/A/ENV-18_v2.webp").convert("RGBA"), float); dich = np.median(mau[mau[..., 3] > 200][:, :3], 0); Path(ra).mkdir(exist_ok=True)
    for t, (x, y) in O.items():
        cu = khoi(t)[0]; r = diu(cat_khung(im, M, s, (x, y, cu.width * K, cu.height * K), (round(cu.width * N), round(cu.height * N)))); a = np.asarray(r, np.float32).copy(); a[..., :3] *= dich / np.median(a[a[..., 3] > 200][:, :3], 0)      # cùng tông với thân sau
        if t == "ENV-18_v3": a[..., 3] = np.minimum(a[..., 3], np.asarray(cu.getchannel("A").resize(r.size, Image.LANCZOS)))      # chỗ thân sau che
        Image.fromarray(np.uint8(np.clip(a, 0, 255))).save(f"{ra}/{t}.webp", quality=84, method=6)


def xuat(tu):
    f = A / "tam-concept/A/khai-bao-A.json"; raw = f.read_text("utf8"); kb = json.loads(raw)["images"]
    for t in O:
        (A / f"tam-concept/A/{t}.webp").write_bytes(Path(f"{tu}/{t}.webp").read_bytes())
        if kb[t]["pxPerU"] == 99: continue
        i = raw.index(f'"{t}": {{')
        for k, cu, moi in (("pxPerU", 66, 99), ("anchorUp", kb[t]["anchorUp"], round(kb[t]["anchorUp"] * N, 1))): j = raw.index(f'"{k}": {cu}', i); raw = raw[:j] + f'"{k}": {moi}' + raw[j + len(f'"{k}": {cu}'):]
    json.loads(raw); f.write_bytes(raw.encode("utf8")); print(sp.run(["node", "tools/gop-anh.mjs"], cwd=D.parents[2] / "projects/game-moi", capture_output=True, text=True, encoding="utf8").stdout[-200:])


def den(ra):
    from cinder_ngoai import cat_khung, to
    im, M, s = to("den"); mau = np.asarray(Image.open(A / "tam-concept/A/ENV-18_v2.webp").convert("RGBA"), float); dich = np.median(mau[mau[..., 3] > 200][:, :3], 0); Path(ra).mkdir(exist_ok=True)
    for t, x, y, k, w, h in (("vach", 60, 120, 4, 196, 200), ("hieu", 930, 170, 3.2, 288, 236)):
        a = np.asarray(cat_khung(im, M, s, (x, y, w * k, h * k), (w * 4, h * 4)).convert("RGBa").resize((w, h), Image.LANCZOS).convert("RGBA"), np.float32).copy(); v = a[..., :3]; sang = nd.gaussian_filter(np.clip((v[..., 0] - v[..., 2] - 45) / 30, 0, 1), .5)[..., None]; L = v.mean(2, keepdims=True)
        g = dich / np.median(v[(a[..., 3] > 200) & (sang[..., 0] < .02)], 0) if t == "vach" else g; v = v * (sang + (1 - sang) * g)      # kim loại cùng tông vỏ trạm
        for ten, q in (("on", v), ("off", v * (1 - sang) + sang * L / 150 * np.array((50, 56, 88)))): Image.fromarray(np.uint8(np.clip(np.dstack([q, a[..., 3]]), 0, 255))).save(f"{ra}/ENV-20_{t}_{ten}.webp", quality=88, method=6)


if __name__ == "__main__": {"dan": dan, "cat": cat, "xuat": xuat, "den": den}[sys.argv[1]](sys.argv[2])
