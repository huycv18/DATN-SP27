"""Đưa món đã cắt nền vào kho canh/mon/<tên>.pcraft để file vùng dùng. File đã có thì giữ nguyên. python -B -X utf8 kho_mon.py <tên> ..."""
import sys, tempfile, json
from pathlib import Path
from PIL import Image
D = Path(__file__).resolve().parent; G = D.parents[2]; sys.path.insert(0, str(G / "art/tools/file-ve")); import file_ve as FV
for t in sys.argv[1:]:
    ra = G / f"file-craft/PhotoCraft/canh/mon/{t}.pcraft"
    if ra.exists(): print(t, "đã có, giữ nguyên"); continue
    im = Image.open(D / f"vung/cat/{t}.png").convert("RGBA")
    with tempfile.TemporaryDirectory() as k: a, b = Path(k) / f"{t}.psd", Path(k) / f"{t}.pcraft"; FV.psd(a, im.size, [dict(ten=t, anh=im)]); FV.cli("convert", a, b); ten = json.loads(FV.cli("info", b))["name"]; assert ten == ra.name, ten; ra.parent.mkdir(exist_ok=True); ra.write_bytes(b.read_bytes())
    print(t, im.size)
