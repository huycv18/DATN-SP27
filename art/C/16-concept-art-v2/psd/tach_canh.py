"""Tách nền hai tờ bối cảnh thành 12 cảnh rời, ghép PSD nháp cho tao_artboard.jsx.
Chạy: python -X utf8 tach_canh.py <tờ 1> <tờ 2> <thư mục soi>"""
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image
from scipy import ndimage as nd

O = Path(__file__).parent
K, T, LE = 2, 26, 24  # phóng, mức lệch nền coi là đặc hẳn, lề
CANH = ["Cổng vòm hành tinh", "Đài điều khiển", "Xưởng cánh tay máy", "Kho cần cẩu", "Bệ đá phát sáng", "Thác và bậc thềm"]

# lòng cổng vòm từng tờ: hành tinh và mây sáng gần bằng nền, phải giữ đặc
LONG = [[(100, 440), (100, 130), (240, 90), (262, 118), (300, 140), (345, 190), (371, 250), (373, 300), (360, 350), (345, 385), (332, 440)],
        [(100, 440), (100, 130), (238, 95), (252, 148), (300, 172), (345, 222), (363, 270), (364, 320), (355, 355), (337, 400), (322, 440)]]


def bo_vun(m, nho):
    n, _ = nd.label(m)
    return m & (np.bincount(n.ravel())[n] > nho)


def tach(tep, long):
    im = Image.open(tep).convert("RGB")
    a = np.asarray(im.resize((im.width * K, im.height * K), Image.LANCZOS)).astype("float32")
    b = np.median(np.concatenate([a[:6].reshape(-1, 3), a[-6:].reshape(-1, 3)]), 0)
    d = cv2.GaussianBlur(np.abs(a - b).max(2), (0, 0), .6)
    giu = np.zeros(d.shape, "uint8")
    cv2.fillPoly(giu, [np.int32(long) * K], 1)
    # nền: vùng trùng màu nền, nối ra mép ảnh hoặc là lỗ thủng đủ lớn
    n, _ = nd.label((d < 12) & (giu == 0))
    c = np.bincount(n.ravel())
    lo = np.setdiff1d(np.flatnonzero(c > 50 * K * K), np.r_[0, n[0], n[-1], n[:, 0], n[:, -1]])
    nen = np.isin(n, lo) | bo_vun(d < 7, 150 * K * K) & (giu == 0)
    # vùng nhạt nối liền với nền thì trong dần, vật trắng có nét bao quanh thì giữ đặc
    m, _ = nd.label((d < T) | nen)
    co = np.unique(m[nen])
    nhat = np.isin(m, co[co > 0]) & (m > 0)
    # sát nền thì so với chỗ đậm nhất kế bên để nét đen không kéo theo viền trắng
    dinh = np.maximum(cv2.dilate(d, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (4 * K + 1,) * 2)), T)
    sat = cv2.distanceTransform((~nen).astype("uint8"), cv2.DIST_L2, 5) <= 2 * K
    sat &= dinh > 2 * T  # chỉ mép vật đậm, mép sương thì để tan dần
    muot = cv2.GaussianBlur(cv2.bilateralFilter(d, 9 * K, 14, 3 * K), (0, 0), K)  # sương nhạt lốm đốm do nén ảnh, làm mịn rồi bỏ phần gần như vô hình
    manh = cv2.morphologyEx(d, cv2.MORPH_TOPHAT, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (8 * K + 1,) * 2)) > 6
    muot = np.where(bo_vun(manh, 60 * K * K), np.maximum(muot, d * 1.3), muot)  # vệt sáng mảnh như vòng hào quang thì giữ
    al = np.where(sat, d / dinh, np.where(nhat, np.clip((muot - 7) / (T - 7), 0, 1), 1))
    al = np.clip((al - .04) / .96, 0, 1)
    al[nen] = 0
    al = np.maximum(al, cv2.GaussianBlur(giu.astype("float32"), (0, 0), 5 * K))
    f = np.clip((a - (1 - al[..., None]) * b) / np.maximum(al, .04)[..., None], 0, 255)
    f = np.where((nhat & ~sat)[..., None], np.maximum(f, b - 1.3 * T), f)  # sương không được ngả xám đen
    # chia ô theo tâm từng mảnh
    n, k = nd.label(al > .02)
    c = np.bincount(n.ravel())
    tam = np.array([(0, 0)] + [((s[0].start + s[0].stop) / 2, (s[1].start + s[1].stop) / 2) for s in nd.find_objects(n)])
    o = (tam[:, 0] > a.shape[0] * .495).astype(int) * 3 + np.minimum(tam[:, 1] // (a.shape[1] / 3), 2).astype(int)
    o[c < 30 * K * K] = -1  # bụi
    o[0] = -1
    ra = []
    for i in range(6):
        cua = o[n] == i
        y, x = np.where(cua)
        s = np.s_[max(y.min() - LE, 0):y.max() + LE, max(x.min() - LE, 0):x.max() + LE]
        cat = np.dstack([f[s], al[s] * cua[s] * 255]).round().astype("uint8")
        goc = np.where((cua | (o[n] == -1))[s][..., None], a[s], b).round().astype("uint8")
        ra.append((Image.fromarray(cat, "RGBA"), Image.fromarray(goc)))
        lai = f[s] * al[s][..., None] + b * (1 - al[s][..., None])
        e = np.abs(lai - a[s]).max(2)[cua[s]]
        print(CANH[i], ra[-1][0].size, f"ghép lại lệch {e.mean():.1f}, trên 25 mức {(e > 25).mean():.2%}")
    return ra


def soi(ra, tep):
    w, h = max(i.width for i, _ in ra), max(i.height for i, _ in ra)
    t = Image.new("RGB", (w * 6, h * 2))
    for i, (im, _) in enumerate(ra):
        for j, m in enumerate(((0, 0, 0), (60, 120, 200))):
            v = Image.new("RGB", (w, h), m)
            v.paste(im, (0, 0), im)
            t.paste(v, (w * i, h * j))
    t.resize((2520, h * 2 * 2520 // (w * 6)), Image.LANCZOS).save(tep)


def ghep(bo):
    from psd_tools import PSDImage
    from psd_tools.constants import Compression
    rong = max(i.width for r in bo for i, _ in r) + 100
    cao = max(i.height for r in bo for i, _ in r) + 160
    psd = PSDImage.new("RGBA", (rong * 6 - 100, cao * 2 - 160), color=255)
    for j, r in enumerate(bo):
        for i, (cat, goc) in enumerate(r):
            g = psd.create_group(name="nhom")
            g.name = f"{'AB'[j]}{i + 1} {CANH[i]}"
            for im, t, hien in ((goc.convert("RGBA"), "Hình gốc (ẩn, để đối chiếu)", False), (cat, CANH[i], True)):
                l = g.create_pixel_layer(im, name="lop", left=i * rong, top=j * cao, compression=Compression.ZIP)
                l.name, l.visible = t, hien
    psd._update_preview = lambda: None
    psd.save(O / "boi-canh-tach-nen-nhap.psd")


if __name__ == "__main__":
    bo = [tach(p, l) for p, l in zip(sys.argv[1:3], LONG)]
    for j, r in enumerate(bo):
        soi(r, Path(sys.argv[3]) / f"canh-{'ab'[j]}.png")
    ghep(bo)
