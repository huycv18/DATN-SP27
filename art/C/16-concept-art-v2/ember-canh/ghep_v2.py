"""SF2, SF3 bản 2: khung ở đúng cỡ trong game (108 px mỗi u), hai buồng tắt nắp kim loại, người mặc đồ trong trạm nhìn xiên 45 độ.
python -X utf8 ghep_v2.py khung -> khung/sf2-v2.png, sf3-v2.png (đã đặt buồng, chờ đồ nét), buong-tat.png.
python -X utf8 ghep_v2.py -> sf2-ember-hong-v2.png, sf3-ember-da-sua-v2.png, so-sanh-v2.png."""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageOps
C = Path(__file__).resolve().parent; sys.path[:0] = [str(C.parent / "tram"), str(C.parent / "cinder-trong")]; sys.dont_write_bytecode = True
import numpy as np                                                                                       # noqa: E402
import ghep_04_v3 as g4                                                                                  # noqa: E402
from canh import man                                                                                      # noqa: E402
from chung import F                                                                                      # noqa: E402
from ghep_06 import nguoi                                                                                # noqa: E402
from vat_buong import PXU, buong                                                                         # noqa: E402

U0, K = 83 * 1920 / 1672, 1920 / 1672                                                                    # px mỗi u của bản 1
W = 1920 * U0 / 108; O = (0, 63, round(W), 63 + round(W * 9 / 16))                                       # cửa sổ trên bản 1, phóng lên 1920 là 108 px mỗi u
F4 = U0 / g4.UA; tu04 = lambda x, y: ((x - g4.OXA) * F4 + 836 * K, (y - g4.OYA) * F4 + 939 * K)            # điểm trên ảnh 04 (1672 px) ra bản 1
CU = [(0, 400), (30, 402), (110, 430), (172, 505), (172, 572), (196, 640), (196, 745), (120, 758), (78, 782), (78, 815), (0, 830)]      # ba buồng cũ và bóng


def dat_buong(to):
    """Xóa ba buồng cũ, đặt hai buồng tắt và nửa buồng mở đúng chỗ của tờ 04 bản 3. Trả ảnh và mặt nạ hai buồng tắt."""
    tat = Image.new("L", to.size)
    d = ImageDraw.Draw(to); d.polygon(CU, fill=to.getpixel((240, 800))); d.polygon([(0, 400), (30, 402), (172, 505), (172, 570), (0, 470)], fill=to.getpixel((140, 420)))
    f = 46 * F4 / PXU; h, n = buong("tat", PXU); h = ImageOps.mirror(h); n = (h.width - n[0], n[1]); h = h.resize((round(h.width * f), round(h.height * f)), Image.LANCZOS)
    toi = Image.merge("RGB", [c.point(lambda v, q=q: round(v * q)) for c, q in zip(h.convert("RGB").split(), (.86, .86, .95))]); a = h.getchannel("A")
    def dan(i): x, y = tu04(*g4.TAM[i]); g = (round(x - n[0] * f), round(y - n[1] * f)); to.paste(toi, g, a); tat.paste(255, g, a)
    dan(4); dan(3)
    v = Image.open(C.parent / "tram/04-cat-v2-va.png").convert("RGB"); m = Image.new("L", v.size); ImageDraw.Draw(m).polygon([(170 + x / 3, 90 + y / 3) for x, y in g4.MO], fill=255); b = m.getbbox(); x, y = tu04(*b[:2]); co = (round((b[2] - b[0]) * F4), round((b[3] - b[1]) * F4))
    to.paste(v.crop(b).resize(co, Image.LANCZOS), (round(x), round(y)), m.crop(b).resize(co, Image.LANCZOS)); tat.paste(0, (round(x), round(y)), m.crop(b).resize(co, Image.LANCZOS)); return to, tat


def khung():
    for t in ("sf2", "sf3"): dat_buong(Image.open(C / f"{t}-v1-1.png").convert("RGB").resize((1920, 1080), Image.LANCZOS))[0].crop(O).resize((1672, 941), Image.LANCZOS).save(C / f"khung/{t}-v2.png")
    h, _ = buong("tat", PXU); h = ImageOps.mirror(h); q = Image.new("RGB", (1172, 660), (104, 96, 132)); q.paste(h, (256, 0), h); q.save(C / "khung/buong-tat.png")


DUNG = ((0, -.9, 2.75, 108), (1, .35, 3.0, 86))                                                          # Việt, Niamh: s, t, cao px. Cùng chỗ ở hai cảnh
MAU = {"sf2": (.92, .92, 1.03), "sf3": (1.05, 1.02, .98)}                                                   # nhân màu người theo ánh sáng cảnh
NHAN = "Ảnh AI, concept, GDM duyệt 2026-12-24"
GEN = {"sf2": "sf2-v2-1", "sf3": "sf3-v3-1"}


def canh(t):
    g = Image.open(C / f"gen/{GEN[t]}.png").convert("RGB").resize((1920, 1080), Image.LANCZOS)
    a = np.asarray(g).astype(float); L = a.mean(2); xam = np.clip(1 - (a.max(2) - a.min(2)) / 70, 0, 1); a *= (1 - (.20 if t == "sf2" else .10) * np.clip((L - 135) / 50, 0, 1) * xam)[..., None]      # đỉnh tường không sáng hơn người
    tat = dat_buong(Image.new("RGB", (1920, 1080)))[1].crop(O).resize((1920, 1080), Image.LANCZOS).filter(ImageFilter.GaussianBlur(1)); a *= 1 - np.asarray(tat)[..., None] / 255 * (1 - np.array((.74, .76, .90))); g = Image.fromarray(np.clip(a, 0, 255).astype("uint8"))      # buồng tắt thì tối và lạnh
    f = 1920 / (O[2] - O[0])
    for i, s, z, cao in DUNG:
        n = nguoi(i, cao); x, y = man(s, z); x, y = round((x - O[0]) * f), round((y - O[1]) * f); m = Image.new("L", g.size)
        ImageDraw.Draw(m).ellipse((x - cao * .24, y - cao * .11, x + cao * .32, y + cao * .10), fill=130); g.paste((24, 24, 56), mask=m.filter(ImageFilter.GaussianBlur(4)))
        g.paste(Image.fromarray(np.clip(np.asarray(n.convert("RGB"), float) * MAU[t], 0, 255).astype("uint8")), (x - n.width // 2, y + 5 - n.height), n.getchannel("A")); print(t, "Việt" if i == 0 else "Niamh", n.height, "px, chân ở", x, y)
    return g


def do(t):
    """Tường và lối đi không lệch bản 1 đã duyệt, ngưỡng 0,3 u."""
    E = lambda i: (lambda a: np.minimum(np.hypot(np.gradient(a, axis=0), np.gradient(a, axis=1)), 25))(np.asarray(i.convert("L").filter(ImageFilter.GaussianBlur(1.2))).astype(float))
    a = E(Image.open(C / f"{t}-v1-1.png").convert("RGB").resize((1920, 1080), Image.LANCZOS).crop(O).resize((1920, 1080), Image.LANCZOS)); b = E(Image.open(C / f"gen/{GEN[t]}.png").resize((1920, 1080), Image.LANCZOS))
    for n, (x0, y0, x1, y1) in {"Xưởng": (180, 40, 940, 520), "Cửa khí": (1370, 40, 1880, 560), "Trung tâm": (480, 440, 1700, 900)}.items():
        w = a[y0:y1, x0:x1]; q = max((np.corrcoef(w.ravel(), b[y0 + j:y1 + j, x0 + i:x1 + i].ravel())[0, 1], i, j) for i in range(-36, 37, 3) for j in range(-36, 37, 3)); e = np.hypot(*q[1:]) / 108; print(f"{t} {n}: lệch {e:.2f} u, độ khớp {q[0]:.2f}"); assert e <= .3, n


def ghep():
    w = Image.new("RGB", (1920, 640), (243, 239, 230)); d = ImageDraw.Draw(w)
    for i, (t, ra, ten) in enumerate((("sf2", "sf2-ember-hong-v2.png", "SF2. Ember lúc hỏng"), ("sf3", "sf3-ember-da-sua-v2.png", "SF3. Ember đã sửa, Xưởng chạy lại"))):
        do(t); g = canh(t); w.paste(g.resize((948, 533), Image.LANCZOS), (8 + i * 956, 56)); d.text((8 + i * 956, 14), ten, (38, 42, 79), F(26, True))
        q = ImageDraw.Draw(g); q.rounded_rectangle((1490, 1028, 1908, 1070), 8, fill=(24, 26, 54)); q.text((1699, 1049), NHAN, (250, 247, 240), F(21), anchor="mm"); g.save(C / ra)
    d.text((1912, 612), NHAN, (96, 97, 130), F(16), anchor="ra"); w.save(C / "so-sanh-v2.png")


if __name__ == "__main__": khung() if sys.argv[1:] == ["khung"] else ghep()
