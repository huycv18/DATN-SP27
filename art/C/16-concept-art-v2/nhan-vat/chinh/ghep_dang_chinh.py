"""Tờ dáng chính Việt và Niamh: dáng cũ, A, B, cạnh Ingrid A và Linh mức 2 đúng u, tô đen, cỡ thật, bảng đo.
Chạy: python -X utf8 -I ghep_dang_chinh.py  (ra chinh-dau/*.png, dang-viet.png, dang-niamh.png)
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

sys.dont_write_bytecode = True
O = Path(__file__).resolve().parent
NGUOI = O.parents[1] / "nguoi" / "chinh"
sys.path[:0] = [str(NGUOI), str(O.parents[2] / "05-nhan-vat" / "style-citizen-sleeper")]
import ghep_linh_v4 as gl  # noqa: E402
from ghep_to import cat_nen  # noqa: E402

v2, v3, v4, gx, thu = gl.v2, gl.v3, gl.v4, gl.gx, gl.thu

# chỉnh cỡ đầu: (tâm x, tâm y, hệ số, bán kính giữ nguyên, bán kính hết ảnh hưởng)
DAU = {"niamh-b-v1-1": (500, 165, 1.08, 85, 150)}
# (nhãn, tệp, hệ số cỡ thân so với hình chốt, đo tay qua túi quần, khoá đai, đệm gối)
DANG = {
    "viet": [("A. Giơ đèn, rủ đi", "viet-a-v2-1", .96), ("B. Xoay vai, gác thùng", "viet-b-v1-1", .96)],
    "niamh": [("A. Lật hộp kiểm, bút chạm cằm", "niamh-a-v1-1", 1.0), ("B. Khựng bước, ngoái lại", "niamh-b-v1-1", .98)],
}
CAO_CHOT = {"viet": (1452, 1.0), "niamh": (1437, .80)}  # cao px trên hình chốt, cao u
# Bảng đo tay, đã quy về cùng cỡ thân: (đầu px, vai hoặc hông px)
DO = {
    "viet": ("Vai, % cao", [("Dáng đã chốt", 92, 790), ("A", 0, 0), ("B", 93, 905 / .96)]),
    "niamh": ("Hông, % cao", [("Dáng đã chốt", 171, 342), ("A", 172, 342), ("B", 165, 343 / .98)]),
}


def chinh_dau(ten):
    im = Image.open(O / "gen" / f"{ten}.png").convert("RGB")
    if ten not in DAU:
        return O / "gen" / f"{ten}.png"
    cx, cy, s, r1, r2 = DAU[ten]
    a = np.asarray(im, float)
    y, x = np.mgrid[0:a.shape[0], 0:a.shape[1]].astype(float)
    t = np.clip((np.hypot(x - cx, y - cy) - r1) / (r2 - r1), 0, 1)
    f = s + (1 - s) * t * t * (3 - 2 * t)
    toa = [cy + (y - cy) / f, cx + (x - cx) / f]
    ra = np.stack([ndimage.map_coordinates(a[..., i], toa, order=3, mode="nearest") for i in range(3)], -1)
    (O / "chinh-dau").mkdir(exist_ok=True)
    p = O / "chinh-dau" / f"{ten}.png"
    Image.fromarray(ra.clip(0, 255).round().astype("uint8")).save(p)
    return p


def moi(ai, tep, he_so):
    c = cat_nen(chinh_dau(tep))
    cao, u = CAO_CHOT[ai]
    return c, None, c.height / (cao * he_so) * u


def nguoi_cu():
    viet, niamh, _, _ = v2.nguoi()
    ingrid = v4.cat_dang(Image.open(NGUOI / v4.TEP).convert("RGB"), "A")
    ten, n = "m2", thu.MUC["m2"]
    s, k = thu.he_so(n)
    v3.NGUON[ten] = (f"khung/linh-v4-{ten}.png", tuple((x, thu.ra_y(y, s, k)) for x, y in gl.SO))
    return viet, niamh, ingrid, v3.moi(ten, "05-A", .85)


def to_to(ai, ten, mau, viet, niamh, ingrid, linh):
    cu = viet if ai == "viet" else niamh
    a, b = [moi(ai, tep, k) for _, tep, k in DANG[ai]]
    to, d = v2.to_moi(ten, "Dáng chính mới, chọn A hoặc B. Mặt, tóc, đồ, màu giữ theo hình đã chốt. Chưa duyệt", mau)
    cot = [("Dáng cũ", cu, 190), (DANG[ai][0][0], a, 530), (DANG[ai][1][0], b, 950),
           ("Ingrid A, 0,70 u", ingrid, 1360), ("Linh mức 2, 0,85 u", linh, 1710)]
    cao_nhat = max(c[2] for _, c, _ in cot)
    U, DAT = min(540, 560 / cao_nhat), 700
    for nhan, (c, so, u), x in cot:
        x0, y0, k = v2.dat(to, c, u * U, x, DAT)
        d.text((x, DAT + 10), nhan, font=gx.font(20), fill=mau if nhan[:2] in ("A.", "B.") else gx.CHU, anchor="ma")
        if so:
            gx.so_buong(to, so[0], *[(x0 + px * k, y0 + py * k) for px, py in so[1]])
    d.text((40, 750), "Tô đen", font=gx.font(22), fill=gx.CHU)
    d.text((790, 750), "Cỡ thật trong game, 108 px một u", font=gx.font(22), fill=gx.CHU)
    d.rectangle((790, 790, 1340, 1046), fill=(92, 88, 122))
    for n, (nhan, (c, _, u), _) in enumerate(cot):
        x = (90, 225, 385, 540, 690)[n]
        v2.dat(to, c, u * 180, x, 1030, True)
        d.text((x, 1036), nhan.split(",")[0].split(".")[0], font=gx.font(15, False), fill=gx.XAM, anchor="ma")
        v2.dat(to, c, u * 108, (845, 945, 1060, 1170, 1270)[n], 1010)
    d.text((1370, 750), "Bảng đo so với hình đã chốt", font=gx.font(22), fill=gx.CHU)
    nhan_vai, hang = DO[ai]
    x_cot = (1370, 1530, 1600, 1720, 1800)
    for x, t in zip(x_cot, ("", "Đầu", "Lệch đầu", nhan_vai.split(",")[0], "Lệch")):
        d.text((x, 796), t, font=gx.font(16), fill=gx.CHU)
    pt = lambda v: f"{v:+.0%}"
    cao = CAO_CHOT[ai][0]
    _, dau0, vai0 = hang[0]
    for n, (t, dau, vai) in enumerate(hang):
        y = 832 + n * 31
        d.line((1370, y - 6, 1890, y - 6), fill=(196, 198, 206))
        o = (t, f"1/{cao / dau:.1f}".replace(".", ","), "" if not n else pt(dau / dau0 - 1),
             f"{vai / cao:.0%}", "" if not n else pt(vai / vai0 - 1))
        for x, s in zip(x_cot, o):
            d.text((x, y), s, font=gx.font(17, False), fill=gx.CHU)
    ghi = "Đo tay, sai số vài %. Vai Việt đổi theo tay giơ, đo mép ngoài hai cầu vai." if ai == "viet" else \
          "Đo tay, sai số vài %. Đầu B đã phóng 8% bằng code."
    d.text((1370, 1022), ghi, font=gx.font(13, False), fill=gx.XAM)
    d.text((1890, 1056), "Ảnh AI, concept, chưa duyệt", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
    to.save(O / f"dang-{ai}.png")


if __name__ == "__main__":
    nguoi = nguoi_cu()
    for ai, ten, mau in (("niamh", "NIAMH", (214, 48, 155)), ("viet", "VIỆT", (242, 107, 29))):
        if all((O / "gen" / f"{t}.png").exists() for _, t, _ in DANG[ai]) and DO[ai][1][1][1]:
            to_to(ai, ten, mau, *nguoi)
            print("xong", ai)
