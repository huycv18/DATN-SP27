"""Bốn tờ dáng đã chốt (Việt, Niamh, Ingrid, Linh), 1920x1080: người chính đứng đầu, ba người kia đứng cạnh đúng tỉ lệ u.
Đổi hình chốt của ai thì sửa ở NGUOI rồi chạy lại, cả bốn tờ cùng cập nhật.
Chạy: python -X utf8 -I ghep_nhom.py
"""
import sys
from pathlib import Path

from PIL import Image

sys.dont_write_bytecode = True
O = Path(__file__).resolve().parent
sys.path.insert(0, str(O))
import ghep_dang_chinh as g  # noqa: E402

sys.path.insert(0, str(g.NGUOI))
import thu_dau_linh_v4 as thu  # noqa: E402

gx, v2, v3, v4 = g.gx, g.v2, g.v4.v3, g.v4
s, k = thu.he_so(thu.MUC["m2"])
v3.NGUON["m2-hoa"] = ("khung/linh-v4-m2-hoa.png", tuple((x, thu.ra_y(y, s, k)) for x, y in ((464, 615), (519, 614), (465, 644))))
ingrid = v4.cat_dang(Image.open(g.NGUOI / "gen/v6-a.png").convert("RGB"), "A")  # cat_dang tính theo 0,70 u
NGUOI = {  # tên: (hình, số buồng, u), chiều cao ghi trên tờ, màu, lời tả, file ra
    "Việt": (g.moi("viet", "viet-vac-v6", .87), "1,00 u", (242, 107, 29), "Vác thùng, gác chân, ngón cái chỉ vào mình", O / "dang-viet.png"),
    "Niamh": (g.moi("niamh", "niamh-v10-1", .80 / .94), "0,94 u", (214, 45, 150), "Cúi nhẹ vén tóc, tay trong chống đùi, tóc dài qua gối đung đưa nhẹ", O / "dang-niamh.png"),
    "Ingrid": ((*ingrid[:2], ingrid[2] * .95 / .70), "0,95 u", gx.HANG["ingrid"][3],
               "Cờ lê khổng lồ, hai túi hộp ở vai, túi nhỏ cạnh túi búa", g.NGUOI / "dang-ingrid-v6.png"),
    "Linh": (v3.moi("m2-hoa", "05-A", 1.05), "1,05 u", gx.HANG["linh"][3], "Khăn dệt họa tiết sóng âm, tai nghe, máy dịch bên hông", g.NGUOI / "dang-linh-v5.png"),
}


def hang(to, cao, x0, x1, ds, chan, den=False):
    """Đặt cả hàng trong khoảng x0..x1 với khe đều nhau, trả về tâm từng người và kết quả đặt."""
    rong = [c.width * u * cao / c.height for c, _, u in ds]
    khe = (x1 - x0 - sum(rong)) / len(ds)
    x, ra = x0 + khe / 2, []
    for (c, _, u), r in zip(ds, rong):
        ra.append((x + r / 2, v2.dat(to, c, u * cao, round(x + r / 2), chan, den)))
        x += r + khe
    return ra


for ten, (_, _, mau, ta, ra) in NGUOI.items():
    to, d = v2.to_moi(ten.upper(), ta, mau)
    thu_tu = [ten] + [t for t in NGUOI if t != ten]
    ds = [NGUOI[t][0] for t in thu_tu]
    for t, (_, so, _), (x, (x0, y0, k)) in zip(thu_tu, ds, hang(to, 510, 40, 1880, ds, 700)):
        d.text((x, 710), f"{t}, {NGUOI[t][1]}", font=gx.font(20), fill=mau if t == ten else gx.CHU, anchor="ma")
        if so:
            gx.so_buong(to, so[0], *[(x0 + px * k, y0 + py * k) for px, py in so[1]])
    d.text((40, 750), "Tô đen", font=gx.font(22), fill=gx.CHU)
    d.text((1080, 750), "Cỡ thật trong game, 108 px một u", font=gx.font(22), fill=gx.CHU)
    d.rectangle((1080, 790, 1880, 1046), fill=(92, 88, 122))
    hang(to, 215, 40, 1040, ds, 1040, True)
    hang(to, 108, 1120, 1840, ds, 990)
    d.text((1880, 1056), "Ảnh AI, concept, duyệt 2026-12-24", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
    to.save(ra)
