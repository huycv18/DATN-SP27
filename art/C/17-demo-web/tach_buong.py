"""ART-53 nhóm D: bốn buồng ngủ đông trên map (ENV-51). Hai buồng còn chạy có Ingrid, Linh, đèn xanh ngọc. Hai buồng đã tắt dùng chung một hình.
Lấy từ hàm dựng buồng đã duyệt ở cinder-trong/vat_buong.py, bỏ bóng đổ sàn để đứng được cả trên sàn lẫn nền trời lúc bị kéo.
python -X utf8 tach_buong.py -> tam-concept/D/POD-*.webp, khai-bao-D-buong.json, to-kiem-D-buong.png"""
import json
import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter
from tach_phong import C, PHONG, RA, font, tach, to_kiem
from vat_buong import buong

U, S, CO = 216, 83, .875      # CO: hệ số thu ở ART-58, buồng dài 1,4 u
BUONG = {"POD-INGRID": ("ingrid", "POD-INGRID"), "POD-LINH": ("linh", "POD-LINH"), "POD-tat": ("tat", "DeadPod")}


def hinh(ten):
    """Buồng ở 331 px mỗi u, bỏ bóng: bóng là mảng phẳng một màu nằm ngoài chân buồng, cùng chỗ ở mọi buồng."""
    h, n = buong(ten, 331); m = Image.new("L", h.size)
    for p in ((620, 290), (450, 440), (300, 545), (140, 575), (172, 592)): t = h.convert("RGB"); ImageDraw.floodfill(t, p, (255, 0, 255), thresh=20); m = ImageChops.lighter(m, Image.fromarray((np.all(np.asarray(t) == (255, 0, 255), 2) * 255).astype("uint8")))
    a = np.asarray(h).copy(); a[..., 3] = np.minimum(a[..., 3], 255 - np.asarray(m.filter(ImageFilter.MaxFilter(3)))); f = U * CO / 331; h = Image.fromarray(a); return h.resize((round(h.width * f), round(h.height * f)), Image.LANCZOS), (n[0] * f, n[1] * f)


def ghi():
    bang, use, ra = {}, {}, {}
    for t, (ten, khoa) in BUONG.items():
        im, (u, v) = hinh(ten); x0, y0, x1, y1 = im.getchannel("A").point(lambda q: 255 * (q > 8)).getbbox(); n = int(np.ceil(max(u - x0, x1 - u))) + 4; o = (round(u) - n, y0 - 4, round(u) + n, y1 + 4); im = im.crop(o); im.save(RA / f"{t}.webp", quality=92, method=6); ra[t] = im
        bang[t] = {"type": "sprite", "file": f"tam-concept/D/{t}.webp", "pxPerU": U, "anchorUp": round(o[3] - v, 1), "base": {"w": 1.4, "d": .7}, "nguon": "art/C/16-concept-art-v2/cinder-trong/gen/c3-buong-v2-a-1.png" + ("" if ten == "tat" else ", nguoi/nam-buong-ingrid-linh.png")}; use[khoa] = [t]
    (RA / "khai-bao-D-buong.json").write_text(json.dumps({"images": bang, "use": use}, ensure_ascii=False, indent=1) + "\n", "utf8"); return ra, bang


def kiem(ra, bang):
    v = lambda t, x, z: (ra[t], {**bang[t], "base": {"r": .7}}, x, z, 0); w = Image.new("RGB", (1920, 1080), "#121236"); d = ImageDraw.Draw(w)
    for i, (p, vat, nguoi, o) in enumerate((("C3", {"i": v("POD-INGRID", 16, 15), "m1": v("POD-tat", 20, 15)}, {"1": (14.4, 14.2)}, (800, 700, 1500, 1240)), ("C5", {"l": v("POD-LINH", 36, 19), "m2": v("POD-tat", 30, 21)}, {"1": (34.4, 17.6)}, (560, 480, 1500, 1020)))):
        q = {**PHONG[p], "nguoi": nguoi, "sau": ()}; h, b = tach(p, q); to_kiem(p, q, h, b, vat=vat, duoi="-buong"); f = C / f"to-kiem-D-{p}-buong.png"; im = Image.open(f).crop(o); f.unlink(); w.paste(im, (20 if i == 0 else 740, 90)); d.text(((20 if i == 0 else 740) + im.width // 2, 660), f"Trong {p}, {S} px mỗi u", font=font(18), fill="#F3EFE6", anchor="mm")
    d.text((36, 24), "Bốn buồng ngủ đông trên map", font=font(28), fill="#F3EFE6"); d.text((1884, 32), "Hình tạm, từ concept AI", font=font(17, False), fill="#BEBCD8", anchor="ra"); g = np.random.default_rng(3)
    for _ in range(60): x, y = g.integers(20, 1900), g.integers(700, 1070); d.point((int(x), int(y)), fill="#F3EFE6")
    for i, (t, ten) in enumerate((("POD-INGRID", "Ingrid"), ("POD-LINH", "Linh"), ("POD-tat", "Đã tắt, dùng cho M1 và M2"))):
        q = ra[t].resize((round(ra[t].width * .75), round(ra[t].height * .75)), Image.LANCZOS); s = ra[t].resize((round(ra[t].width * S / U), round(ra[t].height * S / U)), Image.LANCZOS); x = 60 + i * 620; w.paste(q, (x, 700), q); w.paste(s, (x + q.width + 10, 850), s); d.text((x + 230, 1045), ten + ". Phải: cỡ thật", font=font(18), fill="#F3EFE6", anchor="mm")
    w.save(C / "to-kiem-D-buong.png")


if __name__ == "__main__": ra, bang = ghi(); kiem(ra, bang); print({t: (i.size, bang[t]["anchorUp"]) for t, i in ra.items()}, sum((RA / f"{t}.webp").stat().st_size for t in ra) // 1024, "KB")
