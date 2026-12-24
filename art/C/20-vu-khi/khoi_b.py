"""ART-69: bóng và bản khối bảy món bậc 1, phần làm việc to nhất để nhìn ra công dụng, mỗi món một kiểu tay cầm.
Cùng quy ước với khoi.py. Chạy: python -B -X utf8 khoi_b.py"""
from pathlib import Path

from PIL import Image

import khoi
from khoi import D, GIAY, S, V, X, bang, cung, da, dia, hop, ong

H = Path(__file__).resolve().parent
DAI = {"tether": 380, "stasis": 510, "rifle": 800, "drill": 600, "thermal": 610, "cutter": 620, "kich": 480}  # tờ ART-01
PLASMA, NONG = (120, 214, 236), (255, 120, 48)


def bau(x, y, rx, ry, m):
    """Vành tròn nhìn chếch: bầu dục đứng."""
    return ("p", [(x + rx * px, y + ry * py) for px, py in dia(0, 0, 1, m)[1]], m)


def guong(y0, *ops):
    """Các khối và bản đối xứng của chúng qua trục ngang y0."""
    return [*ops, *[(o[0], [(x, 2 * y0 - y) for x, y in o[1]], *o[2:]) for o in ops]]


MON = {
    # hai ngàm khum như bàn tay, đầu ngón quay vào, cuộn cảm trên ngàm, luồng ra ở giữa
    "tether": [
        bang(X, 16), ong(D, 16, (-62, -46), (-74, 16), (-50, 74), (0, 92)),
        *guong(-92, ong(V, 32, (-70, -122), (-116, -196), (-196, -224), (-258, -196)),
               *[ong(X, 15, (x, y), (x + dx, y + 62)) for x, y, dx in ((-164, -248, 16), (-186, -254, 14), (-208, -256, 10))],
               da(X, (-240, -222), (-282, -196), (-284, -150), (-262, -128), (-240, -150), (-236, -180))),
        da(S, (-60, -148), (56, -148), (84, -122), (84, -62), (56, -36), (-60, -36), (-92, -66), (-92, -118)),
        hop(-134, -118, -84, -66, D, 6), dia(-150, -92, 30, PLASMA),
    ],
    # loa tỏa trường: ba vành đồng tâm to dần, hở nhau, mặt loa chếch ra ngoài
    "stasis": [
        da(S, (-20, -60), (50, -110), (80, -60), (66, 96), (-6, 104), (-26, 0)), hop(-4, -26, 52, 78, X, 14),
        da(S, (-150, -146), (40, -146), (84, -112), (84, -64), (-40, -34), (-150, -34)),
        *[hop(x, -176, x + 22, -138, D, 5) for x in (-138, -110, -82, -54, -26, 2)],            # sáu viên nạp nằm thấp trên lưng
        hop(-390, -108, -150, -72, D), *guong(-90, ong(D, 11, (-196, -160), (-290, -206), (-380, -246))),
        *[o for x, rx, ry in ((-190, 18, 92), (-282, 24, 136), (-376, 34, 186)) for o in (bau(x, -90, rx, ry, X), bau(x - 9, -90, rx - 5, ry - 13, V))],  # ba vành rời, to dần
        bau(-388, -90, 22, 118, D), bau(-392, -90, 15, 66, PLASMA),
    ],
    # dài nhất, ống plasma lộ chạy suốt nòng, vành kẹp đều nhau
    "rifle": [
        ong(D, 30, (30, -108), (140, -108)), ong(X, 34, (170, -196), (146, -160), (138, -108), (146, -56), (170, -20)),
        cung(0, 14, 82, 0, 360, D, 20), hop(-20, -66, 24, 90, X, 10),
        da(S, (76, -160), (-150, -168), (-200, -136), (-200, -52), (-150, -22), (-60, -22), (76, -52)), hop(-140, -132, 20, -64, D, 18),
        hop(-596, -132, -180, -58, PLASMA, 20), ong(D, 14, (-190, -34), (-560, -34)),  # ống plasma to lộ chạy suốt nòng, thanh đỡ dưới
        *[hop(x, -150, x + 30, -22, X, 8) for x in (-226, -388)],
        hop(-606, -156, -556, -20, X, 12), hop(-640, -148, -600, -122, D, 5), hop(-640, -66, -600, -40, D, 5),  # đầu chụp hai má, không loe
    ],
    # mũi khoan xoắn to nhất món, khối động cơ, tay nắm sau và tay nắm trước
    "drill": [
        ong(D, 24, (-60, -86), (56, -86), (76, -62), (76, 62), (56, 86), (-60, 86)), hop(-24, -78, 24, 78, X, 12),
        hop(-222, -108, -44, 96, S, 26), *[hop(x, -118, x + 16, 106, D, 4) for x in (-190, -156, -122, -88)],  # cánh tản nhiệt động cơ
        hop(-226, 84, -166, 116, D, 6), ong(X, 34, (-196, 118), (-196, 200)), hop(-262, -82, -214, 72, X, 8),
        da(V, (-258, -128), (-516, -4), (-258, 120)),
        *[da(m, (x, -y - 12), (x - 28, -y * .84 - 8), (x + 6 - 50, y * .74), (x - 26, y + 6)) for x, y, m in ((-262, 132, X), (-316, 104, X), (-370, 78, X), (-424, 50, X))],
    ],
    # dao nung: lưỡi dẹt đỏ cam, tấm chắn nhiệt cong trên mu bàn tay, hộp pin sau và dây nung chạy dưới
    "thermal": [
        ong(X, 16, (104, 60), (40, 110), (-90, 110), (-150, 44)),
        hop(-90, -25, 70, 25, X, 14), da(S, (58, -62), (150, -62), (166, -46), (166, 70), (150, 86), (58, 86)), hop(82, -40, 142, 8, D, 8), hop(84, 26, 140, 62, V, 6),
        da(S, (-84, -44), (-190, -52), (-190, 58), (-84, 44)), *[hop(x, -70, x + 12, 74, D, 4) for x in (-176, -154, -132)],
        da(NONG, (-190, -48), (-392, -48), (-452, 40), (-452, 54), (-190, 54)), da(D, (-190, -48), (-376, -48), (-392, -26), (-190, -26)),
        da((255, 214, 170), (-196, 40), (-440, 40), (-452, 54), (-196, 54)),
        ong(D, 14, (-150, -128), (40, -128), (104, -60)), da(V, (-104, -44), (-146, -154), (-182, -150), (-186, -128), (-140, -44)),
    ],
    # hai hàm cắt lớn quanh một chốt, hai pít tông đẩy vào hai đuôi hàm
    "cutter": [
        ong(D, 30, (30, -112), (96, -112), (118, -90), (118, 66), (96, 88), (0, 88), (-30, 40)), bang(X, 0),
        da(S, (50, -150), (-90, -150), (-120, -120), (-120, -52), (-90, -24), (50, -30)), 
        *guong(-86, ong(X, 52, (-76, -166), (-150, -186)), ong(S, 24, (-150, -186), (-222, -206)),
               da(V, (-196, -112), (-206, -226), (-250, -236), (-330, -270), (-430, -240), (-506, -140), (-440, -166), (-384, -150), (-330, -112), (-280, -70)),
               da(S, (-506, -140), (-440, -166), (-384, -150), (-330, -112), (-346, -100), (-390, -128), (-438, -142)), dia(-222, -206, 17, X)),
        ong(D, 40, (-116, -86), (-246, -86)), dia(-246, -86, 46, X), dia(-246, -86, 20, S),
    ],
    # hộp pin thấp và rộng có hai cực, hai dây cùng thòng một bên, hai kẹp so le để không đọc thành ba lô
    "kich": [
        ong(X, 14, (-60, 80), (-90, 46), (-150, 50), (-190, 100), (-206, 180), (-214, 270)),
        ong(X, 14, (120, 80), (90, 40), (20, 60), (-90, 84), (-134, 130), (-140, 200)),
        *[o for x, y in ((-214, 240), (-138, 170)) for o in (
            da(V, (x - 24, y - 30), (x - 2, y + 70), (x + 24, y + 116), (x + 12, y + 200), (x + 2, y + 188), (x + 6, y + 170), (x - 6, y + 156), (x, y + 136), (x - 26, y + 70), (x - 42, y - 18)),
            da(V, (x + 24, y - 30), (x + 2, y + 70), (x - 24, y + 116), (x - 12, y + 200), (x - 2, y + 188), (x - 6, y + 170), (x + 6, y + 156), (x, y + 136), (x + 26, y + 70), (x + 42, y - 18)), dia(x, y + 74, 14, X))],
        ong(D, 26, (-50, 112), (-40, 0), (90, 0), (100, 112)), hop(-48, -20, 72, 20, X, 12),
        hop(-88, 112, 212, 312, S, 14), hop(-100, 98, 224, 150, D, 10), hop(-84, 66, -36, 108, V, 5), hop(112, 66, 160, 108, V, 5),
        hop(-64, 192, 4, 210, X), hop(112, 192, 180, 210, X), hop(137, 167, 155, 235, X), *[hop(x, 256, x + 30, 284, PLASMA) for x in (-4, 40, 84, 128)],
    ],
}
GOC = {"kich": 0}  # các món khác chúc 14 độ
KHO = {  # hai khổ 1536x1024 đưa GPT: tâm hộp bao từng món
    "1": {"rifle": (768, 250), "tether": (330, 730), "cutter": (1010, 730)},
    "2": {"stasis": (380, 260), "drill": (1120, 240), "thermal": (400, 770), "kich": (1150, 740)},
}


def ve(m, k, **kw):
    return khoi.ve(MON[m], k, goc=GOC.get(m, khoi.NGHIENG), **kw)


def to(kho, den=False):
    im = Image.new("RGB", (1536, 1024), (GIAY,) * 3)
    for m, (x, y) in KHO[kho].items():
        r, _ = ve(m, khoi.K, den=den)
        im.paste(r, (x - r.width // 2, y - r.height // 2), r)
    return im


if __name__ == "__main__":
    for m, ops in MON.items():
        d = khoi.dai(ops)
        print(m, round(d), DAI[m])
        assert abs(d / DAI[m] - 1) < .06, (m, d)
    o = Image.new("RGB", (1536, 1024), (GIAY,) * 3)
    for i, k in enumerate(KHO):
        to(k).save(H / "gen" / f"khoi-cd-{k}.png")
        o.paste(to(k).resize((768, 512)), (0, i * 512))
        o.paste(to(k, True).resize((768, 512)), (768, i * 512))
    o.save(H / "gen" / "khoi-cd-xem.png")
