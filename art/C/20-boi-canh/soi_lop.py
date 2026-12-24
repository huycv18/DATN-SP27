"""Mở file cảnh bằng photocraft-cli, gộp lại rồi so với tranh, và thử che người theo chân món như game. python -B -X utf8 soi_lop.py <file.pcraft> <thư mục ra>"""
import sys, json, numpy as np
from pathlib import Path
D = Path(__file__).resolve().parent; sys.path.insert(0, str(D.parents[2] / "art/tools/file-ve")); import file_ve as FV
from PIL import Image
f, ra = Path(sys.argv[1]), Path(sys.argv[2]); t = json.loads(FV.cli("info", f)); print("tên", t["name"], t["width"], t["height"], "cảnh báo", t["warnings"])
for g in t["layers"]: print(" ", g["name"], [c["name"] for c in g.get("children", [])] if g["name"][:2] in ("L1", "Án", "L0") else len(g.get("children", [])))
an = [g for g in t["layers"] if g["name"].startswith(("Hướng", "L0"))]; anh = FV.gop(f, *[("layer.setProps", {"layer": g["id"], "visible": False}) for g in an]).convert("RGBA"); nen = Image.new("RGBA", anh.size, (30, 26, 74, 255)); nen.alpha_composite(anh); nen.convert("RGB").save(ra / "gop-lop.png"); T = 108 / (1080 / 11.4); p = nen.convert("RGB").crop((300, 300, 300 + round(3672 * T), 300 + round(2312 * T))).resize((3672, 2312), Image.LANCZOS); g = np.asarray(Image.open(D / "canh-ben/canh-chot.png").convert("RGB")).astype(float); d = np.abs(np.asarray(p).astype(float) - g).max(2)[140:-140, 0:-140]; print(f"lệch so với tranh, trừ dải tan ở mép: trung bình {d.mean():.1f}, 99% dưới {np.percentile(d, 99):.0f}, {(d > 40).mean():.2%} điểm lệch quá 40"); Image.fromarray(np.uint8(np.clip(d * 4, 0, 255))).save(ra / "lech.png")
