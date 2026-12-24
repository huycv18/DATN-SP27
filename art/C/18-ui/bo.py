"""Bộ thành phần UI của ART-56: python -B -X utf8 bo.py. Ra WebP và khai-bao-ui.json ở greybox-web/anh/ui/."""
import json
from pathlib import Path
from ve import *
D = Path(__file__).resolve().parent; RA = D.parents[2] / "projects/game-moi/greybox-web/anh/ui"
BO = {}
def bo(ten, **k):
    def gan(f): BO[ten] = (f, k); return f
    return gan
LE = 6      # lề quanh hình cho bóng đổ và nét rung
def khung(L, g, nga, mam=1):
    """Khung lát được. L: ô lát. g: góc kể cả lề. nga: trắng ngà hay navy."""
    w = 2 * g + L; s = To(w, w, L, mam); lon = g > 30; r = 13 if lon else 9; run = 1. if lon else .7; o = (LE, LE, w - LE, w - LE, r); d = s.hop(*o, run)
    s.phu(s.aa(s.hop(*o, run, 3, 4)), "#0C0E24", .42); s.phu(s.aa(d), NGA if nga else NAVY, giay=2.4 if nga else 1.5); s.bong(d, NGA_BONG if nga else NAVY_BONG, 6 if lon else 4); s.net(d, 3. if lon else 2.4, MUC if nga else "#0B0D22")
    v = (LE + r + 13, LE + r + 13, w - LE - r - 13, w - LE - r - 13)
    if nga: s.may(d, v, 11 if lon else 8, 1.5, MUC, .3)
    else: s.phu(s.aa(np.abs(d + 2.6) - .6), "#6E79B4", .5); s.may(d, v, 11 if lon else 8, 1.4, "#8C98D0", .34)
    if lon: [s.dinh(x, y, 2.7, MUC if nga else "#8C98D0", .45) for x in (LE + 13, w - LE - 13) for y in (LE + 13, w - LE - 13)]
    return s.xong()
for t, L, g in (("", 256, 48), ("-nho", 64, 28)):
    for m, nga in (("chinh", True), ("phu", False)): bo(f"khung-{m}{t}", slice=[g] * 4, outset=LE, min=[2 * g + int(L * .75) - 2 * LE] * 2)(lambda L=L, g=g, nga=nga: khung(L, g, nga, 3 if nga else 7))
def ghi():
    RA.mkdir(parents=True, exist_ok=True); kb = {}
    for t, (f, k) in BO.items(): im = f(); im.save(RA / f"{t}.webp", lossless=True, method=6, exact=True); kb[t] = dict(file=f"ui/{t}.webp", w=im.width, h=im.height, **k)
    (RA / "khai-bao-ui.json").write_text(json.dumps(dict(ghiChu="px ở 1080p. slice: trên, phải, dưới, trái. outset: phần hình tràn ra ngoài hộp nội dung. CSS: border-image-repeat round", images=kb), ensure_ascii=False, indent=1), "utf8"); n = sum(p.stat().st_size for p in RA.glob("*.webp")) / 1024; print(len(kb), "hình", round(n), "KB"); [print(p.name, round(p.stat().st_size / 1024, 1)) for p in RA.glob("*.webp") if p.stat().st_size > 60000]; assert n < 2048
def kiem():
    """Mạch lát: bước nhảy giữa cột cuối và cột đầu của ô lát không được lớn hơn bước nhảy thường trong ô."""
    for t in BO:
        im = np.asarray(Image.open(RA / f"{t}.webp").convert("RGBA")).astype(float); T, P, B, L = BO[t][1].get("slice", (0,) * 4)
        if not L: continue
        o = im[:, L:im.shape[1] - P]; j = np.abs(o[:, 0] - o[:, -1]).mean(); n = np.abs(np.diff(o, axis=1)).mean((0, 2)); g = np.abs(im[:, L] - im[:, L - 1]).mean(); print(f"{t}: mạch {j:.2f}, nối góc {g:.2f}, trong ô {n.mean():.2f} đến {n.max():.2f}"); assert max(j, g) <= n.max() * 1.15
if __name__ == "__main__": ghi(); kiem()
