"""Turnaround bản chỉnh: dùng lại ghep_xoay, chỉ đổi ảnh nguồn và miếng số 3/4 của Linh. Chạy trong chinh/:
python -X utf8 ghep_chinh.py linh | ingrid
"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
sys.dont_write_bytecode = True
import ghep_xoay as gx  # noqa: E402

for ten, h in list(gx.HANG.items()):
    gx.HANG[ten] = h[:4] + (str(HERE.parent / h[4]),) + h[5:]
gx.DUYET.clear()  # bản chỉnh chưa duyệt

# Ingrid: kính đẩy cao, tay mở ra cho đai lộ. Ảnh mới nên khung cắt và chỗ đặt số đổi theo
_i = gx.HANG["ingrid"]
gx.HANG["ingrid"] = _i[:4] + (str(HERE / "gen/xoay-ingrid-b.png"), ((0, 452), (456, 900), (955, 1215), (1285, 1774)))
gx.SO["ingrid"] = ("03-A", ((476, 278.5), (515.5, 279), (478.5, 302.5)), ((902.5, 277.5), (932, 278.5), (907.5, 302)))

# Linh 3/4: vá lại miếng vải trọn vẹn trên thân áo, bản cũ bị mép áo cắt mất nửa số
VA = ((898.5, 234), (919.5, 234), (925, 258.5), (905, 258.5))
gx.SO["linh"] = gx.SO["linh"][:2] + ((VA[0], VA[1], VA[3]),)
_so = gx.so_buong


def so_buong(to, chu, a, b, c, mep=9999):
    if (chu, a) == ("05-A", VA[0]):
        k, x0, y0 = 8, 880, 220
        o = to.crop((x0, y0, x0 + 60, y0 + 50))
        vai = to.getpixel((916, 253))  # màu miếng vải đang có
        lon = o.resize((60 * k, 50 * k), Image.LANCZOS)
        d = ImageDraw.Draw(lon)
        p = [((x - x0) * k, (y - y0) * k) for x, y in VA]
        d.polygon(p, fill=vai)
        d.line(p + p[:2], fill=(40, 40, 78), width=round(1.5 * k), joint="curve")
        tam = [sum(v) / 4 for v in zip(*p)]
        t = [(tam[0] + (x - tam[0]) * .78, tam[1] + (y - tam[1]) * .78) for x, y in p]
        for u, v in zip(t, t[1:] + t[:1]):  # đường khâu nét đứt
            for i in range(0, 8, 2):
                d.line([tuple(s + (e - s) * j / 8 for s, e in zip(u, v)) for j in (i, i + 1)], fill=(150, 140, 135), width=k // 2)
        d.text((tam[0], tam[1]), chu, font=gx.font(round(7.8 * k)), fill=gx.CHU, anchor="mm")  # nhỏ hơn so_buong để nằm gọn
        to.paste(lon.resize((60, 50), Image.LANCZOS), (x0, y0))
        return
    _so(to, chu, a, b, c, mep)


gx.so_buong = so_buong
if __name__ == "__main__":
    gx.main(sys.argv[1])
