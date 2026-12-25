"""ART-75: sáu icon vũ khí bậc 2, sửa từ hình bậc 1 bằng GPT.
python -B -X utf8 icon_b2.py mau                  -> mau-1.png, mau-2.png (hình bậc 1 trên nền chroma, gửi GPT)
cat [gpt-1.png gpt-2.png] -> TOL-*_b2.png, TOL-*_b2_icon.webp        so -> so-bac-1-2.png và số đo"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd

H = Path(__file__).resolve().parent
sys.path.insert(0, str(H.parents[1] / "19-file-ve/vat-pham"))
import vu_khi_b1 as vk  # noqa: E402

KHO = (1536, 1024)
# tờ: nền chroma, {món: (tâm x, tâm y, khung rộng, khung cao)}. Nền chọn xa màu nhận dạng của các món trong tờ.
TO = {"1": ((255, 0, 255), {"TOL-601": (384, 256, 560, 380), "TOL-604": (1152, 256, 560, 380), "TOL-605": (384, 768, 600, 380), "TOL-606": (1152, 768, 560, 380)}),
      "2": ((0, 200, 60), {"TOL-603": (768, 270, 1080, 440), "TOL-602": (768, 768, 1000, 400)})}


def va_loa(im):
    """Loa ống ngắm của Rifle bậc 1 khuyết một mảng (lúc cắt nền xám, thép sáng bị coi là nền): lấp lại từ tranh GPT gốc."""
    a = np.array(im)
    g = np.array(Image.open(H.parent / "gen/e2-v1-1.png").convert("RGB")).astype(int)
    b = a[..., 3] > 250
    lech = lambda x, y: np.abs(g[y:y + im.height, x:x + im.width] - a[..., :3])[b].mean()
    x, y = min(((x, y) for x in range(194, 211) for y in range(22, 40)), key=lambda p: lech(*p))
    assert lech(x, y) < 6, "không khớp được tranh gốc"
    loa = Image.new("L", im.size)
    ImageDraw.Draw(loa).polygon([(398, 92), (412, 86), (526, 98), (548, 190), (460, 246), (430, 244)], fill=255)  # đúng vùng loa, không lấy nền
    m = (np.asarray(loa) > 0) & (a[..., 3] < 250)
    a[m] = np.dstack([g[y:y + im.height, x:x + im.width], np.full(m.shape, 255)])[m]
    return Image.fromarray(a)


def mau():
    for n, (nen, mon) in TO.items():
        o = Image.new("RGB", KHO, nen)
        for ma, (x, y, w, h) in mon.items():
            im = va_loa(vk.hinh_icon(ma)) if ma == "TOL-603" else vk.hinh_icon(ma)
            k = min(w / im.width, h / im.height)
            im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
            o.paste(im, (x - im.width // 2, y - im.height // 2), im)
        o.save(H / f"mau-{n}.png")


NAVY = np.array([38, 42, 78.])
MON = [m for _, t in TO.values() for m in t]
UI = "#191E4E"  # màu giữa ô dụng cụ của HUD


def tach_nen(im, nen):
    """Cắt nền chroma, kể cả lỗ trong quai. Điểm ở mép là nét navy trộn nền: giải ra độ đục rồi trả lại màu nét, không để dính nền."""
    a = np.asarray(im.convert("RGB")).astype(float)
    vien = np.concatenate([a[:6].reshape(-1, 3), a[-6:].reshape(-1, 3)])
    n = np.median(vien, 0)  # nền GPT trả về lệch chút so với nền gửi đi
    assert np.abs(n - nen).max() < 60, ("nền không còn chroma", n)
    d = np.linalg.norm(a - n, axis=2)
    trong = d < 70
    l, _ = nd.label(trong)
    trong &= np.bincount(l.ravel())[l] > 12
    gan = nd.binary_dilation(trong, iterations=4)
    al = np.where(trong, 0, np.where(gan, np.clip((d - 50) / (np.linalg.norm(NAVY - n) * .75 - 50), 0, 1), 1))
    q = np.maximum(al, .25)[..., None]
    m = np.where((gan & (al < 1))[..., None], np.clip((a - (1 - q) * n) / q, 0, 255), a)
    # còn ám màu nền ở sát mép thì kéo về nét
    am = (np.minimum(m[..., 0], m[..., 2]) - m[..., 1]) if n[1] < 100 else m[..., 1] - np.maximum(m[..., 0], m[..., 2])
    k = np.clip((am - 25) / 60, 0, 1)[..., None] * gan[..., None]
    m = m * (1 - k) + NAVY * k
    return Image.fromarray(np.dstack([m, al * 255]).round().astype("uint8"))


def cat(ten1="gpt-1.png", ten2="gpt-2.png"):
    """Tờ GPT -> hình lớn từng món và icon 128 px."""
    for (nen, mon), f in zip(TO.values(), (ten1, ten2)):
        im = tach_nen(Image.open(H / f), nen)
        k = im.width / KHO[0]
        a = np.asarray(im)
        l, so = nd.label(nd.binary_erosion(a[..., 3] > 100, iterations=3))  # co vào để hai món chạm viền vẫn tách được
        dt, tam = np.bincount(l.ravel()), nd.center_of_mass(l > 0, l, range(1, so + 1))
        thuoc = np.full(so + 1, -1)
        ds = list(mon)
        for i, (y, x) in enumerate(tam, 1):
            if dt[i] > 150:
                thuoc[i] = min(range(len(ds)), key=lambda j: np.hypot((x / k - mon[ds[j]][0]) * (.2 if len(ds) == 2 else 1), y / k - mon[ds[j]][1]))
        g = nd.distance_transform_edt(thuoc[l] < 0, return_distances=False, return_indices=True)
        cua = thuoc[l][g[0], g[1]]  # điểm ở viền thuộc lõi gần nhất
        assert set(ds[j] for j in np.unique(cua)) == set(ds), "tờ thiếu món"
        for j, ma in enumerate(ds):
            b = a.copy()
            b[..., 3] = b[..., 3] * (cua == j)
            vun, _ = nd.label(b[..., 3] > 0)
            b[..., 3] = b[..., 3] * (np.bincount(vun.ravel())[vun] > 60)
            o = Image.fromarray(b)
            hop = o.getbbox(alpha_only=True)
            assert hop[0] > 2 and hop[1] > 2 and hop[2] < im.width - 2 and hop[3] < im.height - 2, (ma, "chạm mép tờ")
            o = o.crop(hop)
            o.save(H / f"{ma}_b2.png")
            vk.dat_icon(o, ma).save(H / f"{ma}_b2_icon.webp", quality=90, alpha_quality=100, method=6)


def nen_ui(im, c):
    o = Image.new("RGBA", (c, c), UI)
    o.alpha_composite(im.resize((c, c), Image.LANCZOS))
    return o.convert("RGB")


def so_sanh():
    """Tờ so bậc 1 và bậc 2, kèm số: khác nhau ở 48 px, và viền sáng sót trên nền tối."""
    b1 = {m: Image.open(vk.dc.DEMO / f"{m}_icon.webp").convert("RGBA") for m in MON}
    b2 = {m: Image.open(H / f"{m}_b2_icon.webp").convert("RGBA") for m in MON}
    o = Image.new("RGB", (1500, 150 + 6 * 170), UI)
    d = ImageDraw.Draw(o)
    F = vk.dc.F
    d.text((30, 20), "Icon vũ khí bậc 1 và bậc 2 (ART-75)", font=F(34, True), fill="#F3EFE6")
    for x, t in ((330, "128 px, bậc 1"), (530, "128 px, bậc 2"), (780, "48 px, bậc 1"), (930, "48 px, bậc 2"), (1130, "48 px phóng 3 lần")):
        d.text((x, 92), t, font=F(20), fill="#C9CCE8")
    nho = {}
    for i, m in enumerate(MON):
        y = 135 + i * 170
        d.text((30, y + 34), vk.MON[m][0], font=F(26, True), fill="#F3EFE6")
        d.text((30, y + 72), m, font=F(20), fill="#C9CCE8")
        for x, b in ((330, b1), (530, b2)):
            o.paste(nen_ui(b[m], 128), (x, y))
        for j, (x, b) in enumerate(((800, b1), (950, b2))):
            n = nho[m, j + 1] = nen_ui(b[m], 48)
            o.paste(n, (x, y + 40))
            o.paste(n.resize((144, 144), Image.NEAREST), (1130 + j * 160, y - 8))
    o.save(H / "so-bac-1-2.png", optimize=True)
    v = {k: np.asarray(n).astype(float) for k, n in nho.items()}
    # khác nhau chỉ tính trên phần có hình
    def khac(a, b):
        nen = v["TOL-601", 1][0, 0]
        k = (np.abs(v[a] - nen).max(2) > 12) | (np.abs(v[b] - nen).max(2) > 12)
        return np.abs(v[a] - v[b]).mean(2)[k].mean()
    for m in MON:
        lan = min((khac((m, 2), (n, j)), n, j) for n in MON for j in (1, 2) if n != m)
        a = np.asarray(b2[m]).astype(float)
        mep = (a[..., 3] > 20) & nd.binary_dilation(a[..., 3] < 20, iterations=2)
        print(m, "bậc 1 với bậc 2 lệch", round(khac((m, 1), (m, 2)), 1), "| món gần nhất", lan[1], "bậc", lan[2], round(lan[0], 1), "| viền sáng", int((a[..., :3].min(2)[mep] > 190).sum()), "trên", int(mep.sum()), "điểm mép")


if __name__ == "__main__":
    {"mau": mau, "cat": cat, "so": so_sanh}[sys.argv[1]](*sys.argv[2:])
