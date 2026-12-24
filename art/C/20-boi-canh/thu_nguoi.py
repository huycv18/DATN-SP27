"""Vẽ lại cảnh từ bảng game xuất ra (anh/canh/<mã>.json), đặt người vào vài chỗ để soi ai che ai. Không thay Demo.
python -B -X utf8 thu_nguoi.py <thư mục anh> <mã> <ra.png> x,y x,y ..."""
import json, sys
from pathlib import Path

import numpy as np
from PIL import Image

anh, ma, ra = Path(sys.argv[1]), sys.argv[2], sys.argv[3]
nguoi = [tuple(map(float, v.split(","))) for v in sys.argv[4:]]
b = json.loads((anh / f"canh/{ma}.json").read_text("utf8"))
im, thu = b["images"], next(iter(b["use"].values()))
R = 108 * 2 ** -.5
nap = {k: Image.open(anh / im[k]["file"]).convert("RGBA") for k in thu}
x0, y0 = (int(max(im[k]["anchor"][i] for k in thu)) for i in (0, 1))
W = int(max(nap[k].width - im[k]["anchor"][0] for k in thu)) + x0
H = int(max(nap[k].height - im[k]["anchor"][1] for k in thu)) + y0
to = Image.new("RGBA", (W, H), (13, 12, 40, 255))
dat = lambda q, x, y: to.alpha_composite(q.crop((max(0, -x), max(0, -y), q.width, q.height)), (max(0, x), max(0, y)))
for k in thu:
    if im[k]["lop"] == "san":
        dat(nap[k], round(x0 - im[k]["anchor"][0]), round(y0 - im[k]["anchor"][1]))
viet = Image.open(Path(__file__).parent / "mon/viet.png").convert("RGBA")
viet = viet.resize((round(viet.width * 108 / viet.height), 108), Image.LANCZOS)
ds = [(k, im[k]["foot"]) for k in thu if im[k]["lop"] == "L1"] + [(p, None) for p in nguoi]


def truoc(p, f):
    """Món có chân f đứng trước mặt người ở p."""
    return p[0] >= f[2][0] or p[1] >= f[2][1] if not (p[0] < f[0][0] or p[1] < f[0][1]) else p[0] + p[1] > (f[0][0] + f[2][0] + f[0][1] + f[2][1]) / 2


L1 = sorted([k for k, f in ds if f], key=lambda k: -(im[k]["foot"][0][0] + im[k]["foot"][0][1]))
cho = {p: [k for k in L1 if truoc(p, im[k]["foot"])] for p in nguoi}
xong = set()
for i, k in enumerate(L1 + [None]):
    for p in nguoi:
        if p not in xong and (k is None or all(j in L1[i:] for j in cho[p]) and k in cho[p]):
            dat(viet, round(x0 + (p[0] - p[1]) * R - viet.width / 2), round(y0 - (p[0] + p[1]) * 54 - 101))
            xong.add(p)
    if k:
        dat(nap[k], round(x0 - im[k]["anchor"][0]), round(y0 - im[k]["anchor"][1]))
a = np.asarray(to.convert("RGB")).astype(float)
for k in thu:
    if im[k]["lop"] == "sang":
        q = np.asarray(nap[k]).astype(float)
        x, y = round(x0 - im[k]["anchor"][0]), round(y0 - im[k]["anchor"][1])
        a[max(0, y):y + q.shape[0], max(0, x):x + q.shape[1]] += (q[..., :3] * q[..., 3:] / 255)[max(0, -y):, max(0, -x):]
assert len(xong) == len(nguoi)
Image.fromarray(np.uint8(np.clip(a, 0, 255))).save(ra)
print(W, H, {p: [k.split("|")[-1] for k in v] for p, v in cho.items()})
