"""Lưu file vừa dựng vào repo và thư mục agent của FigCraft, xuất ảnh từng màn và cả trang. python -B -X utf8 luu.py <số trang>. Không ghi đè bản Lead đã sửa tay."""
import hashlib, re, shutil, unicodedata
from soat import *; from trang0 import ve
TEN = {"0": "0. Nền tảng", "2": "2. Ngoài không gian"}; V = TAM / "v2-t2.figcraft"; TEP = "ui-concept-v2.figcraft"; NHO = D / ".da-luu.json"
ma = lambda p: hashlib.sha256(p.read_bytes()).hexdigest()
gon = lambda t: re.sub(r"[^a-z0-9]+", "-", unicodedata.normalize("NFD", t.replace("đ", "d").replace("Đ", "D")).encode("ascii", "ignore").decode().lower()).strip("-")
if __name__ == "__main__":
    agent = next(p for p in (Path.home() / "OneDrive").glob("T*/ArtCraft/Agents/FigCraft") if (p / "the-novent-ui.figcraft").exists()); nho = json.loads(NHO.read_text()) if NHO.exists() else {}
    for d in (agent / TEP, D / TEP):
        assert not d.exists() or ma(d) in nho.values(), f"{d.name} đã được sửa tay, dừng"
    for k, d in (("agent", agent / TEP), ("repo", D / TEP)): shutil.copy(V, d); nho[k] = ma(d)
    NHO.write_text(json.dumps(nho)); m = json.loads((TAM / "man2.json").read_text("utf8"))
    for t in sys.argv[1:] or TEN:
        ve(V, TAM / "ca-trang.png", trang=TEN[t], k=.3 if t != "0" else .8); im = Image.open(TAM / "ca-trang.png").convert("RGB"); im.thumbnail((1920, 9999), Image.LANCZOS); im.save(D / f"trang-{t}.png", optimize=True)
    (D / "trang-2").mkdir(exist_ok=True); [Image.open(TAM / f"man/{i}.png").convert("RGB").save(D / f"trang-2/{gon(t)}.png", optimize=True) for t, i in m.items()]; print(len(m), "màn", round(sum(p.stat().st_size for p in (D / "trang-2").glob("*.png")) / 1e6, 1), "MB,", TEP, round((D / TEP).stat().st_size / 1e6, 1), "MB")
