"""Ghép 4 trang một tờ để soi. python xem.py 1 2 3 4 -> xem/soi-1.jpg"""
import sys
from pathlib import Path
from PIL import Image
X = Path(__file__).resolve().parent / "xem"
n = [int(a) for a in sys.argv[1:]]
to = Image.new("RGB", (1960, 990 + 0 * len(n)) if len(n) < 3 else (1960, 1390), "#777")
for i, k in enumerate(n[:4]):
    a = Image.open(X / f"t{k:02d}.jpg"); a.thumbnail((975, 690), 3); to.paste(a, (i % 2 * 983, i // 2 * 696))
to.save(X / f"soi-{n[0]}.jpg", quality=86)
