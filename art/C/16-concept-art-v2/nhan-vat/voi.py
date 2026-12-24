"""Vòi đẩy bậc 0 dưới đáy ba lô (ART-50), ghép từ trang-bi-mac/manh/voi-b0.png và phut-b0.png.
Dáng xiên: gan(ảnh, "viet-bay-1", lua=False). Turnaround: python -X utf8 voi.py, lấy bản chưa vòi ở ref/."""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

HERE = Path(__file__).resolve().parent
MAC = HERE.parent / "trang-bi-mac"
VOI_U = {"viet": (32 / 455, 46 / 455), "niamh": (24 / 455 * .8, 34 / 455 * .8)}  # rộng, cao như tờ trang-bi-mac
# dáng: (x, y) tâm mép trên của vòi trong ảnh rời, góc nghiêng (độ, dương là miệng vòi chếch sang trái), nằm trước hay sau thân
CHO = {
    "viet-bay-1": (112, 250, 12, "sau"), "viet-bay-2": (176, 251, 4, "truoc"), "viet-bay-3": (197, 135, 60, "sau"),
    "viet-bay-4": (46, 236, 8, "sau"), "viet-bay-5": (84, 232, -22, "sau"),
    "niamh-bay-1": (90, 212, 12, "sau"), "niamh-bay-2": (162, 236, 8, "truoc"), "niamh-bay-3": (228, 131, 58, "sau"),
    "niamh-bay-4": (38, 180, 4, "sau"), "niamh-bay-5": (127, 214, -25, "sau"),
    **{f"viet-cam-{m}": (109, 245, 12, "sau") for m in ("plasma-rifle", "mining-drill", "salvage-cutter")}, "viet-cam-bo-kich-nguon": (151, 245, 12, "sau"),
    **{f"niamh-cam-{m}": (55, 204, 12, "sau") for m in ("plasma-tether", "stasis-gun", "thermal-cutter")},
    "viet-op-keo": (227, 208, 67, "sau"), "viet-op-chia": (142, 325, 12, "sau"), "viet-op-ngat": (50, 288, 5, "sau"),
    "niamh-op-keo": (308, 192, 64, "sau"), "niamh-op-chia": (91, 269, 12, "sau"), "niamh-op-ngat": (88, 226, 0, "sau"),
    "viet-sf1": (880, 412, 45, "sau"), "niamh-sf1": (312, 554, 48, "sau"),  # vanh-dai/bay-v1-1.png
}
# lửa khi đang đẩy, so với bề rộng vòi: rộng, dài. Dài hơn nữa thì vượt lửa bậc 1 (128 px trên tờ trang bị, bậc 0 là 126)
LUA = (1.0, 126 / 32)


def vien_tren():
    """Vòi nhìn từ trên xuống: không thấy lòng miệng vòi, lấp bằng thép của thân loe ngay phía trên."""
    a = np.asarray(Image.open(MAC / "manh/voi-b0.png").convert("RGBA"), float).copy()
    h, w = a.shape[:2]
    y, x = np.mgrid[:h, :w]
    trong = np.hypot((x - (w - 1) / 2) / (w * .47), (y - h * .895) / (h * .072)) < 1
    nguon = a[round(h * .77)]
    nguon = nguon[np.clip(((np.arange(w) - w / 2) * .9 + w / 2).round().astype(int), 0, w - 1)]
    a[trong, :3] = np.broadcast_to(nguon[None, :, :3], (h, w, 3))[trong]
    return Image.fromarray(a.round().astype("uint8"))


def phut(rong):
    """Lửa đẩy cho vòi rộng `rong` px. Mép trên của ảnh là gốc lửa."""
    p = Image.open(MAC / "manh/phut-b0.png").convert("RGBA")
    return p.resize([round(rong * v) for v in LUA], Image.LANCZOS)


def lop_voi(co, ten, pxu, lua):
    """Lớp vòi (và lửa) cỡ `co` cho một dáng."""
    ai = ten.split("-")[0]
    x, y, g, _ = CHO[ten]
    rong, cao = (v * pxu for v in VOI_U[ai])
    cao *= .85  # nhìn từ trên xuống nên ngắn lại
    k = 4
    to = Image.new("RGBA", (round(cao * k * 11),) * 2)
    goc = (to.width // 2, to.height // 2)
    if lua:
        p = phut(rong * k)
        to.alpha_composite(p, (goc[0] - p.width // 2, round(goc[1] + cao * .9 * k)))
    v = vien_tren().resize((round(rong * k), round(cao * k)), Image.LANCZOS)
    to.alpha_composite(v, (goc[0] - v.width // 2, goc[1]))
    to = to.rotate(-g, Image.BICUBIC, center=goc)
    to = to.resize((round(to.width / k), round(to.height / k)), Image.LANCZOS)
    t = Image.new("RGBA", co)
    t.paste(to, (round(x - to.width / 2), round(y - to.height / 2)))
    return t


def gan(im, ten, pxu, lua=False):
    """Gắn vòi vào ảnh rời của một dáng, cỡ ảnh giữ nguyên."""
    v = lop_voi(im.size, ten, pxu, lua)
    if CHO[ten][3] == "truoc":
        return Image.alpha_composite(im, v)
    # thân trong ảnh rời đục chừng 250 trên 255: chặn vòi ở đó, nếu không sẽ ánh qua người
    v.putalpha(Image.fromarray(np.where(np.asarray(im)[..., 3] > 225, 0, np.asarray(v)[..., 3]).astype("uint8")))
    r = Image.alpha_composite(v, im)
    r.paste(im, mask=im.getchannel("A").point(lambda p: 255 * (p > 225)))
    return r


def turnaround(ai):
    sys.path.insert(0, str(MAC))
    from lap import lap
    from than import GOC, Y0
    from ghep_xoay import XAM
    from ghep_to import font
    to = Image.open(HERE / f"ref/turnaround-{ai}-chua-voi.png").convert("RGB")
    a = np.asarray(to, float).copy()
    for goc, x0 in GOC.items():
        # vòi hiện ra ở đâu thì chỉ đổi đúng chỗ đó: so lớp có vòi và không vòi
        co, khong = (np.asarray(lap(ai, goc, phut=False, voi0=v), float) for v in (True, False))
        doi = np.abs(co - khong).max(2) > 0
        o = a[Y0:Y0 + co.shape[0], x0:x0 + co.shape[1]]
        al = co[..., 3:] / 255
        o[doi] = (co[..., :3] * al + 230 * (1 - al))[doi]
        print(ai, goc, "điểm ảnh vòi", doi.sum())
    to = Image.fromarray(a.round().astype("uint8"))
    ImageDraw.Draw(to).text((40, 1056), "Có vòi đẩy bậc 0, GDM duyệt 2026-12-24", font=font(14, False), fill=XAM)
    to.save(HERE / f"turnaround-{ai}.png")


if __name__ == "__main__":
    import ghep_bay  # noqa: F401  nạp trước để có chỗ thay cv2
    for ai in ("viet", "niamh"):
        turnaround(ai)
