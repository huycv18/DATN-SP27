"""ART-57 nhóm C: so PNG xuất từ FigCraft với hình web. python -B -X utf8 so_khop.py [thư mục PNG]
Tên file: <món>.png là cỡ gốc, <món>@<rộng>x<cao>.png là cỡ kéo giãn, tính cả phần tràn ra ngoài hộp."""
import json
import re
import sys
from pathlib import Path

import numpy as np
from PIL import Image

D = Path(__file__).resolve().parent
sys.path.insert(0, str(D.parent))
from ve import keo  # noqa: E402

UI = D.parents[3] / "projects" / "game-moi" / "greybox-web" / "anh" / "ui"
BANG = {}
for p in (*sorted(UI.glob("khai-bao-ui*.json")), UI / "dau" / "khai-bao-dau.json"):
    BANG |= json.loads(p.read_text("utf8"))["images"]


def web(ten, co=None):
    """Hình web của một món, kéo giãn như border-image round khi có co."""
    b = BANG[ten]
    im = Image.open(UI.parent / b["file"]).convert("RGBA")
    if co and co != im.size:
        assert "slice" in b, f"{ten} không khai slice, chỉ có cỡ {im.size}"
        im = keo(im, *co, b["slice"])
    return im


def lech(a, b):
    """Lệch trên màu nhân alpha, thang 255: trung bình và phần trăm px lệch quá 8. Chỉ tính chỗ có hình."""
    a, b = (np.asarray(i).astype(float) for i in (a, b))
    a, b = (np.dstack([i[..., :3] * i[..., 3:] / 255, i[..., 3]]) for i in (a, b))
    m = np.maximum(a[..., 3], b[..., 3]) > 0
    d = np.abs(a - b).max(2)[m]
    return d.mean(), (d > 8).mean() * 100


def thu():
    """Tự thử: giống hệt thì 0, dời 1 px thì phải bị bắt."""
    im = web("khung-chinh", (640, 480))
    assert lech(im, im) == (0, 0)
    assert lech(im, Image.fromarray(np.roll(np.asarray(im), 1, 1)))[1] > 1


if __name__ == "__main__":
    thu()
    loi = 0
    for p in sorted(Path(sys.argv[1] if sys.argv[1:] else D).glob("*.png")):
        ten, co = re.fullmatch(r"(.+?)(?:@(\d+x\d+))?", p.stem).groups()
        if ten not in BANG:
            continue
        a, b = Image.open(p).convert("RGBA"), web(ten, tuple(map(int, co.split("x"))) if co else None)
        if a.size != b.size:
            print(f"LỆCH CỠ {p.name}: {a.size}, web {b.size}")
            loi += 1
            continue
        tb, pt = lech(a, b)
        loi += pt > 1
        print(f"{'KHỚP' if pt <= 1 else 'LỆCH'} {p.name}: trung bình {tb:.2f}, {pt:.2f}% px lệch quá 8")
    print("món trong bảng khai:", len(BANG), "lỗi:", loi)
    sys.exit(bool(loi))
