"""Nhận mô tả một cảnh từ sinh.mjs qua stdin, ghi ra .pcraft bằng file_ve.py của Art. Tọa độ vào tính bằng px (108 px một u), gốc là điểm (0; 0) của map."""
import json, sys, tempfile
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, str(Path(__file__).resolve().parents[4] / "art/tools/file-ve"))
import file_ve as FV

c = json.load(sys.stdin); pxu = c.get("pxu", 108); T = pxu / 108; U = pxu * 2 ** -.5      # T: file thu nhỏ bao nhiêu, mọi tọa độ vào nhân theo
for k in ("khung",): c[k] = [[v * T for v in p] for p in c[k]]
for h in c["huong"]: h["hinh"] = [[[v * T for v in p] for p in q] for q in h.get("hinh", [])]; h["diem"] = [dict(o, p=[v * T for v in o["p"]]) for o in h.get("diem", [])]
c["nguoi"] = [v * T for v in c["nguoi"]]
for l in [*[l for ds in c["nhom"].values() for l in ds], *([c["nen"]] if "nen" in c else [])]: l["k"] *= T; l["x"] *= T; l["y"] *= T
ra = Path(c["ra"]); le = 24 if c.get("khit") else c["le"] * T
def anh(l): a = Image.open(l["file"]).convert("RGBA"); q = l.get("cat"); a = a.crop([round((q[i] - l["xy"[i % 2]]) / l["k"]) for i in range(4)]) if q else a; return a.resize((round(a.width * l["k"]), round(a.height * l["k"])), Image.LANCZOS)
nhom = {t: [dict(ten=l["ten"], anh=anh(l), x=l.get("cat", [l["x"]])[0], y=l["cat"][1] if "cat" in l else l["y"]) for l in ds] for t, ds in c["nhom"].items()}
xs = [p[0] for p in c["khung"]]; ys = [p[1] for p in c["khung"]]
for ds in nhom.values():
    for l in ds: xs += [l["x"], l["x"] + l["anh"].width]; ys += [l["y"], l["y"] + l["anh"].height]
gx, gy = round(le - min(xs)), round(le - min(ys)); co = (round(max(xs) + gx + le), round(max(ys) + gy + le))
for ds in nhom.values():
    for l in ds: l["x"] = round(l["x"] + gx); l["y"] = round(l["y"] + gy)

khung = {}
for ds in nhom.values():
    for l in ds: b = l["anh"].getchannel("A").getbbox(); khung[l["ten"]] = [l["x"] + b[0] - gx, l["y"] + b[1] - gy, b[2] - b[0], b[3] - b[1]]

FONT = ImageFont.truetype("arial.ttf", 22); dem = lambda p: (p[0] + gx, p[1] + gy)
def ve(lam): a = Image.new("RGBA", co); lam(ImageDraw.Draw(a)); return a
def nho(ten, hop, lam):
    """Lớp chỉ rộng bằng khung của nó: PhotoCraft tính bộ nhớ theo khung lớp, lớp trải kín khổ thì cảnh dài không mở được."""
    x0, y0, x1, y1 = [max(0, min(co[i % 2], round(v) + (-4 if i < 2 else 4))) for i, v in enumerate(hop)]
    if x1 <= x0 or y1 <= y0: return []
    a = Image.new("RGBA", (x1 - x0, y1 - y0)); lam(ImageDraw.Draw(a), x0, y0); return [dict(ten=ten, anh=a, x=x0, y=y0, khoa=True)] if a.getbbox() else []
def huong(h):
    con = []
    for i, q in enumerate(h.get("hinh", []), 1):
        q = [dem(p) for p in q]; xs, ys = zip(*q)
        con += nho(f"Khung {i}", (min(xs), min(ys), max(xs), max(ys)), lambda d, x0, y0: d.polygon([(x - x0, y - y0) for x, y in q], fill=None if h.get("vien") else h["mau"] + "30", outline=h["mau"], width=3))
    for o in h.get("diem", []):
        x, y = dem(o["p"])
        def lam(d, x0, y0): X, Y = x - x0, y - y0; d.ellipse((X - 10, Y - 10, X + 10, Y + 10), outline=h["mau"], width=4); d.text((X + 14, Y - 12), o["ten"], h["mau"], FONT, stroke_width=3, stroke_fill="#10131F")
        con += nho(o["ten"], (x - 12, y - 16, x + 24 + FONT.getlength(o["ten"]), y + 20), lam)
    return [dict(ten=h["ten"], khoa=True, con=con)] if con else []
def nguoi(d): x, y = dem(c["nguoi"]); n = max(1, round(3 * T)); d.ellipse((x - 27 * T, y - 19 * T, x + 27 * T, y + 19 * T), outline="#FFFFFF", width=n); d.rounded_rectangle((x - 22 * T, y - 76 * T, x + 22 * T, y), 18 * T, outline="#FFFFFF", width=n)
mx, mz = c["moc"]; px, py = round((mx - mz) * U), round(-(mx + mz) * U * 2 ** -.5)      # góc nhìn 45, 45
def nen_so():
    x, y = max(0, round(c["nen"]["x"] + gx)), max(0, round(c["nen"]["y"] + gy)); a = anh(c["nen"])      # làm tròn có thể thừa 1 px, cắt cho vừa khổ
    return [dict(ten=c["nen"]["ten"], anh=a.crop((0, 0, min(a.width, co[0] - x), min(a.height, co[1] - y))), x=x, y=y, khoa=True)]
def moc(d): x, y = px + gx, py + gy; d.line((x - 12, y, x + 12, y), "#FFFFFF", 3); d.line((x, y - 12, x, y + 12), "#FFFFFF", 3)
# Lớp mẫu để nhóm trống vẫn có chỗ thả hình vào. Lớp tắt không bị xuất.
trong = lambda: [dict(ten="(thả hình vào nhóm này)", anh=ve(moc), hien=False)]
cay = [dict(ten="Hướng dẫn (không xuất)", khoa=True, con=[dict(ten="Người cao 1 u", anh=ve(nguoi), khoa=True), *[l for h in c["huong"] for l in huong(h)], dict(ten=f"Mốc {mx:g};{mz:g}" + (f" ({pxu:g} px mỗi u)" if pxu != 108 else ""), anh=ve(moc), khoa=True), *(nen_so() if "nen" in c else [])])]
for t in ("L0 Tiền cảnh", "Ánh sáng", "L1 Đồ", "Sàn", "Ngoài vách", "L2 Gần", "L3 Giữa", "L4 Xa"):
    cay.append(dict(ten=t, con=nhom.get(t) or trong(), hoa_tron="Pass Through"))
def nhe(ds):
    """Diện tích lớp, để biết lớp nào ngốn bộ nhớ."""
    for l in ds:
        if "con" in l: yield from nhe(l["con"])
        else: b = l["anh"].getbbox() or (0, 0, 1, 1); yield (b[2] - b[0]) * (b[3] - b[1]) * 4 / 1e6, l["ten"]
if "--xem" in sys.argv: print(co, sorted(nhe(cay), reverse=True)[:14], file=sys.stderr)
ra.parent.mkdir(parents=True, exist_ok=True)
with tempfile.TemporaryDirectory() as t: a, b = Path(t) / "a.psd", Path(t) / f"{ra.stem}.pcraft"; FV.psd(a, co, cay); FV.cli("convert", a, b); ra.write_bytes(b.read_bytes())
g = Path(c["goc"]); g.parent.mkdir(exist_ok=True)
if khung: g.write_text(json.dumps(khung, indent=1) + "\n", "utf8")
print(f"{ra.stem}: {co[0]} x {co[1]} px, {sum(map(len, nhom.values()))} món, {ra.stat().st_size / 1e6:.1f} MB")
