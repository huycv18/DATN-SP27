"""ART-58, phần của art-viet: to-kiem-ti-le-viet.png, Việt đứng sát từng vật ở 83 px mỗi u, cỡ cũ và cỡ mới. python -B -X utf8 to_ti_le.py
Cỡ cũ lấy từ commit 92e8062, cỡ mới lấy từ file đang có và các file khai-bao-*.json."""
import io, json, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw
D = Path(__file__).resolve().parent; G = D.parents[2]; A = "projects/game-moi/greybox-web/anh/"; CU, U = "92e8062", 83
sys.path[:0] = [str(D.parent / "16-concept-art-v2/map-ngoai")]
import ghep
F = lambda n, b=False: ghep.F(n, b); chu = lambda d, x, y, t, n=17, b=False, m="#FFFFFF", a="la": d.text((x, y), t, font=F(n, b), fill=m, anchor=a)
cu = lambda p: subprocess.run(["git", "-C", str(G), "show", f"{CU}:{A}{p}"], capture_output=True, check=True).stdout
def bang(doc): return {k: v for p in ("khai-bao-D1.json", "tam-concept/A/khai-bao-A.json", "tam-concept/E/khai-bao-E.json") for k, v in json.loads(doc(p))["images"].items()}
MOI, CUB = bang(lambda p: (G / A / p).read_text("utf8")), bang(cu)
def hinh(ten, old=False, k=1.): v = (CUB if old else MOI)[ten]; im = Image.open(io.BytesIO(cu(v["file"])) if old else G / A / v["file"]).convert("RGBA"); f = U / v["pxPerU"] * k; return im.resize((round(im.width * f), round(im.height * f)), Image.LANCZOS), v["anchorUp"] * f
def dat(to, ten, x, y, old=False, k=1.): im, a = hinh(ten, old, k); to.alpha_composite(im, (round(x - im.width / 2), round(y + a - im.height)))
def co(ten, old=False, k=1.): v = (CUB if old else MOI)[ten]; im, _ = hinh(ten, old, k); b = im.getchannel("A").point(lambda p: 255 * (p > 60)).getbbox(); return f"{(b[2] - b[0]) / U:.2f} x {(b[3] - b[1]) / U:.2f}".replace(".", ",")
def viet_ngoai(cao=1.): i = ghep.nguoi("viet"); return i.resize((round(i.width * cao * U / i.height), round(cao * U)), Image.LANCZOS)
def viet_tram():
    sys.path.insert(0, str(D.parent / "16-concept-art-v2/tram")); from ghep_06 import nguoi; return nguoi(0, U)
def dung(to, im, x, y): to.alpha_composite(im, (round(x - im.width / 2), round(y - im.height)))
def ben(w, h, kieu):
    """Bến Ember. kieu: cu, moi (chân trụ giữ trên sàn, đỉnh hạ xuống)."""
    m = ghep.May(U, (0, 36), (w * .42, h * .52), (w, h)); ghep.troi(m); m.cum("ember-san", 0, 36, ghep.sau_l2); n = viet_ngoai(); old = kieu == "cu"
    X, Y = m.p(.4, 38.35); dat(m.to, "ENV-13_bac", X, Y, old); X, Y = m.p(.2, 36.6); dung(m.to, n, X, Y); X, Y = m.p(1.9, 35); dung(m.to, n, X, Y); X, Y = m.p(.4, 33.65); dat(m.to, "ENV-13_nam", X, Y, old); return m.to
def main():
    to = Image.new("RGBA", (1920, 1900), "#141A3A"); d = ImageDraw.Draw(to); chu(d, 24, 12, "ART-58, art-viet: đồ vật cạnh Việt cao 1 u, cỡ thật 83 px mỗi u", 26, True); chu(d, 24, 50, "Số dưới mỗi vật: ngang x cao trên màn, đơn vị u", 16, m="#DCD9F2"); v = viet_ngoai()
    for r, (ten, old) in enumerate((("Cỡ cũ", True), ("Cỡ mới", False))):
        y = 270 + r * 226; d.rectangle((0, y - 180, 1920, y + 36), fill="#1B2148" if r else "#191E42"); chu(d, 24, y - 170, ten, 20, True); x = 170
        for a, k in (("ENV-26_a", 1), ("ENV-26_on_a", 1), ("ENV-27_a", 1), ("ENV-27_used_a", 1)): dat(to, a, x, y - 20, old); dung(to, v, x + 88, y - 4); chu(d, x + 30, y + 10, co(a, old), 16, m="#FFFFFF", a="ma"); x += 200
        for a in ("ENV-16_a", "ENV-15_a"): w = 140 if a == "ENV-15_a" else 60; dat(to, a, x + w - 60, y - 34, old); dung(to, v, x + (w * 1.5 if w == 60 else 260), y - 4); chu(d, x + w - 40, y + 10, co(a, old), 16, m="#FFFFFF", a="ma"); x += 260 if w == 60 else 380
    chu(d, 170, 82, "Recall Beacon, hai trạng thái", 16); chu(d, 570, 82, "Oxygen Cache, hai trạng thái", 16); chu(d, 960, 82, "Phao hành lang", 16); chu(d, 1240, 82, "Cọc neo", 16)
    for i, (k, t) in enumerate((("cu", "Cũ: trụ cao 2,5 u"), ("moi", "Mới: trụ 1,5 u, chân giữ trên sàn"))): to.paste(ben(624, 430, k), (12 + i * 636, 572)); chu(d, 24 + i * 636, 544, t, 18, True)
    y = 1190; d.rectangle((0, 1040, 1920, 1250), fill="#6A5B7E"); chu(d, 24, 1014, "Cảng: không món nào lệch quá 15%, giữ nguyên", 18, True); t = viet_tram(); x = 90
    for a in ("PORT-FAB", "PORT-COUNTER", "PORT-STASH", "PORT-COOL", "PORT-WASTE", "PORT-TA01"): w = 130 if a == "PORT-TA01" else 60; dat(to, a, x + w - 60, y); dung(to, t, x + w + (36 if w == 60 else 100), y + 24); chu(d, x + w - 30, 1222, co(a), 16, a="ma"); x += 260
    for i, (o, t) in enumerate(((True, "Nền kết chương, cũ"), (False, "Nền kết chương, mới: Việt 230 px, Niamh 184 px"))): im = Image.open(io.BytesIO(cu("tam-concept/nen/nen-ket-chuong.webp")) if o else G / A / "tam-concept/nen/nen-ket-chuong.webp").convert("RGB").resize((944, 531), Image.LANCZOS); to.paste(im, (12 + i * 954, 1310)); chu(d, 24 + i * 954, 1280, t, 18, True)
    to = to.crop((0, 0, 1920, 1852)); to.convert("RGB").save(D / "to-kiem-ti-le-viet.png")
    for a in ("ENV-26_a", "ENV-27_a", "ENV-13_nam"): print(a, co(a, True), "->", co(a))
if __name__ == "__main__": main()
