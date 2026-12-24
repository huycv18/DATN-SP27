"""Tờ bốn góc Ingrid dáng A, 1920x1080: bốn góc, cờ lê khổng lồ vẽ rời đúng tỉ lệ, hàng tô đen.
Chạy trong chinh/: python -X utf8 ghep_xoay_v4.py   (ra turnaround-ingrid-v4.png)
"""
import sys
from pathlib import Path

sys.dont_write_bytecode = True
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import ghep_v3 as v3  # noqa: E402
from ghep_v3 import gx, v2  # noqa: E402

TEP = "gen/v4-xoay-c.png"
BA_TU = "gen/v4-batu-c.png"  # góc 3/4 vẽ riêng, xoay 45 độ (sua_ba_tu.py)
COT = ((0, 420), (420, 790), (790, 1110), (1110, 1536))  # cắt ảnh nguồn theo góc
GOC, TAM = ("Trước", "3/4", "Nghiêng", "Sau"), (330, 735, 1095, 1455)
CAO, Y0 = 560, 180  # px của 0,70 u trên tờ, đỉnh búi
# miếng số buồng trên ảnh nguồn: góc trên trái, trên phải, dưới trái
SO = {0: ((238, 554), (286, 554), (239, 570)), 1: ((299, 560), (380, 558), (297, 592))}  # góc 1 theo toạ độ BA_TU


def main():
    goc = v2.Image.open(HERE / TEP).convert("RGB")
    rgba = gx.dong(v2.va_lo(gx.tach(goc), goc), gx.HANG["ingrid"][3])
    hinh = [rgba.crop((a, 0, b, goc.height)) for a, b in COT]
    ba = v2.Image.open(HERE / BA_TU).convert("RGB")
    hinh[1] = gx.dong(v2.va_lo(gx.tach(ba), ba), gx.HANG["ingrid"][3])
    hop = [h.getchannel("A").point(lambda p: 255 * (p > 128)).getbbox() for h in hinh]
    chung = [h for i, h in enumerate(hop) if i != 1]
    dinh, got = min(h[1] for h in chung), max(h[3] for h in chung)
    khung = [(dinh, got)] * 4
    khung[1] = (hop[1][1], hop[1][3])
    trai = [a for a, _ in COT]
    trai[1] = 0
    to = v2.Image.new("RGB", (1920, 1080), gx.NEN)
    d = v2.ImageDraw.Draw(to)
    xanh = gx.HANG["ingrid"][3]
    d.text((40, 28), "INGRID", font=gx.font(46), fill=xanh)
    d.text((40, 92), "Kỹ sư", font=gx.font(24), fill=gx.CHU)
    d.text((40, 126), "Cao 0,70 u, dáng A", font=gx.font(24), fill=gx.CHU)
    for t, y in (("Đỉnh búi tóc", Y0), ("Đường chân", Y0 + CAO)):
        d.line((150, y, 1890, y), fill=(196, 198, 206))
        d.text((40, y - 11), t, font=gx.font(15, False), fill=gx.XAM)
    d.text((40, 800), "Tô đen", font=gx.font(24), fill=gx.CHU)
    for i, (h, o, x, ten) in enumerate(zip(hinh, hop, TAM, GOC)):
        dinh, got = khung[i]
        k = CAO / (got - dinh)
        c = h.crop((o[0], dinh, o[2], got))
        c = c.resize((round(c.width * k), CAO), v2.Image.LANCZOS)
        x0 = x - c.width // 2
        to.paste(c, (x0, Y0), c)
        d.text((x, Y0 + CAO + 8), ten, font=gx.font(24), fill=xanh, anchor="ma")
        if i in SO:
            gx.so_buong(to, "03-A", *[(x0 + (px - trai[i] - o[0]) * k, Y0 + (py - dinh) * k) for px, py in SO[i]])
        n = c.getchannel("A").resize((round(c.width * .38), round(CAO * .38)), v2.Image.LANCZOS)
        to.paste(gx.CHU, (x - n.width // 2, 810), n)
    # cờ lê rời, đúng tỉ lệ với người (908 px của dáng B, nơi đỉnh búi tới gót là 794 px = 0,70 u)
    cl = v2.Image.open(HERE / "gen/co-le-v4-thep.png")
    cao_cl = round(CAO * cl.height / 794)
    cl = cl.resize((round(cl.width * cao_cl / cl.height), cao_cl), v2.Image.LANCZOS)
    x = 1780
    to.paste(cl, (x - cl.width // 2, Y0 + CAO - cao_cl), cl)
    d.text((x, Y0 + CAO + 8), "Cờ lê, 0,80 u", font=gx.font(24), fill=xanh, anchor="ma")
    n = cl.getchannel("A").resize((round(cl.width * .38), round(cao_cl * .38)), v2.Image.LANCZOS)
    to.paste(gx.CHU, (x - n.width // 2, 810 + round(CAO * .38) - n.height), n)
    d.text((1890, 1056), "Ảnh AI, concept, chưa duyệt", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
    to.save(HERE / "turnaround-ingrid-v4.png")


if __name__ == "__main__":
    main()
