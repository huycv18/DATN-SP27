"""Ghép lại hai hình của do-ngoai-hai-nguoi-chot-10 từ bản gốc lớn: thân gốc 1024 x 1536 và đầu mặt mới bản lớn. Không vẽ lại gì.
python -X utf8 ghep_net.py  ->  tam/net-viet.png, tam/net-niamh.png (nền trong), tam/so-<ten>.png (trái: tờ chốt, phải: bản ghép)"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

O = Path(__file__).resolve().parent
V = O.parents[1] / "16-concept-art-v2"
TAM = O / "tam"
TAM.mkdir(exist_ok=True)
S = 4  # phóng thân lên mấy lần trước khi dán đầu, để giữ nét của bản đầu lớn
# thân gốc, ô cắt trong tờ chốt, ô đầu (tâm x, y, cạnh) như nguoi/chinh/mat5_chung.py
AI = {"viet": ("viet-ngoai-v7-1", (200, 150, 780, 1000), (478, 236, 130)), "niamh": ("niamh-ngoai-v9-1", (950, 200, 1340, 1000), (1144, 270, 120))}


def mat_na(im, lech=9):
    """Phần có hình: bỏ nền phẳng nối với mép và các khe nền kín lớn."""
    a = np.asarray(im.convert("RGB")).astype(np.int16)
    mem = ndimage.median_filter(a, size=(3, 3, 1))
    d = mem - np.median(np.r_[mem[:6].reshape(-1, 3), mem[-6:].reshape(-1, 3)], axis=0).astype(np.int16)
    nhan, n = ndimage.label((np.abs(d).max(-1) <= lech) & (d.max(-1) - d.min(-1) <= 6))
    co = np.bincount(nhan.ravel())
    mep = set(np.unique(np.r_[nhan[0], nhan[-1], nhan[:, 0], nhan[:, -1]]))
    kin = [i for i in range(1, n + 1) if i not in mep and co[i] > 60]  # khe kín giữa chân, tay và lửa
    if kin:
        print("  bỏ nền ở", len(kin), "khe kín, tổng", int(co[kin].sum()), "điểm")
    m = ~np.isin(nhan, list(mep - {0}) + kin)
    h, _ = ndimage.label(m)
    return h == np.bincount(h.ravel())[1:].argmax() + 1


def hop(m):
    y, x = np.nonzero(m)
    return x.min(), y.min(), x.max() + 1, y.max() + 1


chot = Image.open(V / "nhan-vat/chinh/do-ngoai-hai-nguoi-chot-10.png").convert("RGB")
for ten, (f, o, (cx, cy, c)) in AI.items():
    goc = Image.open(V / f"nhan-vat/chinh/gen/{f}.png").convert("RGB")
    m = mat_na(goc)
    x0, y0, x1, y1 = hop(m)
    nho = chot.crop(o)
    u0, v0, u1, v1 = hop(mat_na(nho))
    k = (y1 - y0) / (v1 - v0)
    kx = (x1 - x0) / (u1 - u0)
    print(ten, "gốc", (x1 - x0, y1 - y0), "tờ chốt", (u1 - u0, v1 - v0), f"phóng {k:.3f} / {kx:.3f}")
    assert abs(k / kx - 1) < .01
    goc = goc.resize((goc.width * S, goc.height * S), Image.LANCZOS).filter(ImageFilter.UnsharpMask(S, 90, 2))
    m = ndimage.zoom(ndimage.gaussian_filter(m.astype(np.float32), .7), S, order=1) > .5
    x0, y0, x1, y1, k = x0 * S, y0 * S, x1 * S, y1 * S, k * S
    # đầu mặt mới: cùng ô, cùng vùng dán 80% trên như mat5_gan.py
    C = round(c * k)
    dau = Image.open(V / f"nguoi/chinh/gen/v5/ra-ng-chot-{ten}-1.png").convert("RGB")
    print("  đầu lớn", dau.size, "->", C)
    dau = dau.resize((C, C), Image.LANCZOS)
    px, py = round(x0 + (cx - c / 2 - o[0] - u0) * k), round(y0 + (cy - c / 2 - o[1] - v0) * k)
    mk = Image.new("L", (C, C), 0)
    ImageDraw.Draw(mk).rectangle((C * .04, C * .05, C * .96, C * .8), fill=255)
    mk = np.asarray(mk.filter(ImageFilter.GaussianBlur(max(1.5, C * .012)))).astype(np.float32) / 255
    than = np.asarray(goc).astype(np.float32).copy()
    v = (slice(py, py + C), slice(px, px + C))
    than[v] = than[v] * (1 - mk[..., None]) + np.asarray(dau).astype(np.float32) * mk[..., None]
    m2 = ndimage.binary_erosion(m, iterations=S)
    al = np.clip(ndimage.gaussian_filter(m2.astype(np.float32), 1.6) * 255, 0, 255)
    ra = Image.fromarray(np.dstack([than.clip(0, 255), al]).astype(np.uint8)).crop((x0, y0, x1, y1))
    ra.save(TAM / f"net-{ten}.png")
    # so với tờ chốt ở cùng cỡ
    g = nho.crop((u0, v0, u1, v1)).resize(ra.size, Image.LANCZOS)
    nen = Image.new("RGB", ra.size, (230, 230, 230))
    nen.paste(ra, (0, 0), ra)
    s = Image.new("RGB", (ra.width * 2 + 20, ra.height), "white")
    s.paste(g, (0, 0))
    s.paste(nen, (ra.width + 20, 0))
    s.save(TAM / f"so-{ten}.png")
    a, b = (np.asarray(i.resize((u1 - u0, v1 - v0), Image.LANCZOS)).astype(int) for i in (g, nen))
    print("  lệch màu trung bình (chốt trừ ghép):", (a - b)[np.abs(b - 230).max(-1) > 6].mean(0).round(1), " |lệch|:", np.abs(a - b).mean().round(2))
