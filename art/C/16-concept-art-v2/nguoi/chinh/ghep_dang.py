"""Tờ dáng tính cách 1920x1080: bản đang có, dáng mới, Việt và Niamh chuẩn cùng tỉ lệ u, hàng tô đen, hàng cỡ thật 108 px một u.
Chạy trong chinh/: python -X utf8 ghep_dang.py ingrid | linh
"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
sys.dont_write_bytecode = True
import ghep_xoay as gx  # noqa: E402

for _t, _h in list(gx.HANG.items()):  # ảnh nguồn đã duyệt nằm ở thư mục cha
    gx.HANG[_t] = _h[:4] + (str(HERE.parent / _h[4]),) + _h[5:]

CHUAN = HERE.parents[2] / "05-nhan-vat" / "style-citizen-sleeper"
U, DAT, U_GAME, DAT_GAME = 610, 700, 108, 1030
# ảnh dáng mới, chiều cao u, miếng số trên ảnh nguồn (góc trên trái, trên phải, dưới trái) hoặc None
DANG = {"ingrid": ("gen/dang-ingrid-a-1.png", .95, ((591, 442), (678, 441), (597, 491))),
        "linh": ("gen/dang-linh-a-1.png", 1.05, ((556, 340), (603, 336), (560, 381)))}


def cat(f):
    return gx.gon(gx.tach(Image.open(f).convert("RGB")))


def main(ai):
    ten, vai, _, mau, _, _ = gx.HANG[ai]
    nguon, cao, so = DANG[ai]
    x0c, x1c = gx.HANG[ai][5][0]
    bon = gx.hinh(ai)
    cu = gx.gon(bon.crop((x0c, 0, x1c, bon.height)))
    w_cu = round(cu.width * gx.CAO / cu.height)  # bề ngang hình trước trên tờ đã duyệt, để đặt lại số buồng đúng chỗ
    moi = gx.tach(Image.open(HERE / nguon).convert("RGB"))
    moi = gx.keo(moi, gx.KEO[ai]) if ai in gx.KEO else gx.dong(moi, mau)
    hop = moi.getchannel("A").point(lambda v: 255 * (v > 128)).getbbox()
    moi = moi.crop(hop)
    hinh = (("Bản đang có", cu, cao, 330), ("Dáng mới", moi, cao, 800),
            ("Việt, đã chốt", cat(CHUAN / "viet-trong-d5-mau.png"), 1.0, 1310), ("Niamh, đã chốt", cat(CHUAN / "niamh-trong-d6-mau.png"), .8, 1710))

    to = Image.new("RGB", (1920, 1080), gx.NEN)
    d = ImageDraw.Draw(to)
    d.text((40, 28), ten, font=gx.font(46), fill=mau)
    d.text((40, 92), "Dáng tính cách", font=gx.font(22), fill=gx.CHU)
    d.line((40, DAT, 1890, DAT), fill=(196, 198, 206))

    def dat(c, h, x, y, den=False):
        n = c.resize((round(c.width * h / c.height), round(h)), Image.LANCZOS)
        to.paste(gx.CHU if den else n, (x - n.width // 2, y - n.height), n.getchannel("A") if den else n)
        return x - n.width // 2, y - n.height, n.height / c.height

    for nhan, c, u, x in hinh:
        x0, y0, k = dat(c, u * U, x, DAT)
        d.text((x, DAT + 8), nhan, font=gx.font(20), fill=mau if nhan == "Dáng mới" else gx.CHU, anchor="ma")
        if nhan == "Bản đang có":
            gx.so_buong(to, gx.SO[ai][0], *[(x0 + (p[0] - gx.COT[0] + w_cu // 2) * u * U / gx.CAO, y0 + (p[1] - gx.Y0) * u * U / gx.CAO) for p in gx.SO[ai][1]])
        if so and nhan == "Dáng mới":
            gx.so_buong(to, gx.SO[ai][0], *[(x0 + (p[0] - hop[0]) * k, y0 + (p[1] - hop[1]) * k) for p in so])

    d.text((40, 764), "Tô đen", font=gx.font(24), fill=gx.CHU)
    for nhan, c, x in (("Đang có", cu, 190), ("Mới", moi, 440)):
        dat(c, cao * 265, x, DAT_GAME, True)
        d.text((x, DAT_GAME + 8), nhan, font=gx.font(16, False), fill=gx.XAM, anchor="ma")

    d.text((660, 764), "Cỡ thật trong game, 108 px một u", font=gx.font(24), fill=gx.CHU)
    d.rectangle((660, 808, 1880, DAT_GAME + 16), fill=(92, 88, 122))
    for i, (nhan, c, u, _) in enumerate(hinh):
        dat(c, u * U_GAME, 760 + i * 150, DAT_GAME)
    for i, (nhan, c, u, _) in enumerate(hinh):
        dat(c, u * U_GAME, 1430 + i * 125, DAT_GAME, True)
    d.text((1890, 1056), "Ảnh AI, concept, chưa duyệt", font=gx.font(14, False), fill=gx.XAM, anchor="ra")
    to.save(HERE / f"dang-{ai}.png")


if __name__ == "__main__":
    main(sys.argv[1])
