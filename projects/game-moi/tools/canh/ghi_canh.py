"""Nhận mô tả một cảnh từ sinh.mjs qua stdin, ghi ra .pcraft bằng file_ve.py của Art. Tọa độ vào tính bằng px (108 px một u), gốc là điểm (0; 0) của map."""
import json, sys, tempfile
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, str(Path(__file__).resolve().parents[4] / "art/tools/file-ve"))
import file_ve as FV

c = json.load(sys.stdin); ra = Path(c["ra"]); le = c["le"]
def anh(l): a = Image.open(l["file"]).convert("RGBA"); return a.resize((round(a.width * l["k"]), round(a.height * l["k"])), Image.LANCZOS)
nhom = {t: [dict(ten=l["ten"], anh=anh(l), x=l["x"], y=l["y"]) for l in ds] for t, ds in c["nhom"].items()}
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
def huong(h):
    def lam(d):
        for q in h.get("hinh", []): d.polygon([dem(p) for p in q], fill=h["mau"] + "30", outline=h["mau"], width=3)
        for o in h.get("diem", []): x, y = dem(o["p"]); d.ellipse((x - 10, y - 10, x + 10, y + 10), outline=h["mau"], width=4); d.text((x + 14, y - 12), o["ten"], h["mau"], FONT, stroke_width=3, stroke_fill="#10131F")
    return dict(ten=h["ten"], anh=ve(lam), khoa=True)
def nguoi(d): x, y = dem(c["nguoi"]); d.ellipse((x - 27, y - 19, x + 27, y + 19), outline="#FFFFFF", width=3); d.rounded_rectangle((x - 22, y - 76, x + 22, y), 18, outline="#FFFFFF", width=3)
def moc(d): d.line((gx - 12, gy, gx + 12, gy), "#FFFFFF", 3); d.line((gx, gy - 12, gx, gy + 12), "#FFFFFF", 3)
# Lớp mẫu để nhóm trống vẫn có chỗ thả hình vào. Lớp tắt không bị xuất.
trong = lambda: [dict(ten="(thả hình vào nhóm này)", anh=ve(moc), hien=False)]
cay = [dict(ten="Hướng dẫn (không xuất)", khoa=True, con=[dict(ten="Người cao 1 u", anh=ve(nguoi), khoa=True), *[huong(h) for h in c["huong"]], dict(ten="Mốc 0;0", anh=ve(moc), khoa=True)])]
for t in ("L0 Tiền cảnh", "Ánh sáng", "L1 Đồ", "Sàn", "L2 Gần", "L3 Giữa", "L4 Xa"):
    cay.append(dict(ten=t, con=nhom.get(t) or trong(), hoa_tron="Pass Through"))
ra.parent.mkdir(parents=True, exist_ok=True)
with tempfile.TemporaryDirectory() as t: a, b = Path(t) / "a.psd", Path(t) / f"{ra.stem}.pcraft"; FV.psd(a, co, cay); FV.cli("convert", a, b); ra.write_bytes(b.read_bytes())
g = Path(c["goc"]); g.parent.mkdir(exist_ok=True); g.write_text(json.dumps(khung, indent=1) + "\n", "utf8")
print(f"{ra.stem}: {co[0]} x {co[1]} px, {sum(map(len, nhom.values()))} món, {ra.stat().st_size / 1e6:.1f} MB")
