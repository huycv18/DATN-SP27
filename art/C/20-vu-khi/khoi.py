"""ART-69 bước 1: bóng dáng và bản khối xám chín món, đúng tỉ lệ ART-01, nòng chĩa trái chúc xuống như hình đang dùng.
Đơn vị: 1000 = chiều cao Việt. Gốc (0, 0) là tâm bàn tay nắm. Chạy: python -B -X utf8 khoi.py"""
import math
from pathlib import Path

from PIL import Image, ImageDraw

H = Path(__file__).resolve().parent
S, V, D, X, SANG, GIAY = 206, 160, 112, 66, 255, 236  # sáng, vừa, đậm, rất đậm, phát sáng, nền
DAI = {"tether": 380, "rifle": 800, "cutter": 620}  # tờ ART-01: 0,38 / 0,80 / 0,62
NGHIENG = 14  # độ, trục nòng chúc xuống


def hop(x0, y0, x1, y1, m, vat=0):
    v = vat
    return ("p", [(x0 + v, y0), (x1 - v, y0), (x1, y0 + v), (x1, y1 - v), (x1 - v, y1), (x0 + v, y1), (x0, y1 - v), (x0, y0 + v)], m)


def da(m, *p):
    return ("p", list(p), m)


def dia(x, y, r, m):
    return ("p", [(x + r * math.cos(t * math.pi / 32), y + r * math.sin(t * math.pi / 32)) for t in range(64)], m)


def ong(m, day, *p):
    """Ống bề dày `day` đi qua các điểm."""
    return ("o", list(p), m, day)


def cung(x, y, r, a, b, m, day, k=1.0):
    return ong(m, day, *[(x + r * math.cos(math.radians(a + (b - a) * i / 24)), y + k * r * math.sin(math.radians(a + (b - a) * i / 24))) for i in range(25)])


def rang(x, y, r, n, m):
    p = []
    for i in range(n):
        for d, k in ((0, 1), (.28, 1), (.42, 1.16), (.86, 1.16)):
            t = 2 * math.pi * (i + d) / n
            p.append((x + r * k * math.cos(t), y + r * k * math.sin(t)))
    return ("p", p, m)


def bang(m=X, g=24):  # tay cầm nghiêng
    return da(m, (-24, -48), (26, -48), (26 + g, 84), (-22 + g, 88))


MON = {
    # A: đồ nghề giàn khoan
    ("A", "tether"): [
        bang(), cung(-36, -20, 26, 20, 150, D, 9),
        hop(38, -128, 88, -22, X, 10), hop(50, -106, 76, -48, D, 4),                 # pin rời ở đuôi
        hop(-92, -132, 44, -30, S, 14), hop(-74, -112, 20, -52, V, 6),               # hộp thép
        hop(-112, -150, -86, -10, D, 6),                                             # mặt bích
        ong(V, 44, (-112, -80), (-150, -158), (-196, -176), (-286, -176)),           # hai cánh nam châm chữ U
        ong(V, 44, (-112, -80), (-150, -2), (-196, 16), (-286, 16)),
        *[hop(x, y, x + 15, y + 62, X, 5) for x in (-224, -204, -184, -164) for y in (-207, -15)],  # cuộn cảm quấn quanh hai cánh
        hop(-292, -204, -262, -148, S, 5), hop(-292, -12, -262, 44, S, 5),           # má giữ
        da(D, (-112, -116), (-160, -102), (-160, -58), (-112, -44)), dia(-164, -80, 20, SANG),
    ],
    ("A", "rifle"): [  # bóng của bản A-v2 đang dùng
        bang(), ong(V, 26, (56, -84), (150, -84)), ong(X, 34, (212, -176), (184, -140), (172, -84), (184, -28), (212, 8)),  # đệm tì vai hình lưỡi liềm trên một cần
        hop(-130, -128, 72, -40, S, 14), hop(-106, -110, 26, -58, V, 6),
        hop(-530, -112, -126, -58, V, 4), *[hop(x, -124, x + 24, -46, D, 4) for x in (-240, -340, -440)],  # cần dày
        da(X, (-520, -122), (-590, -146), (-590, -24), (-520, -48)), hop(-598, -114, -584, -56, SANG),    # đầu phun loe
        hop(-262, -232, 56, -134, D, 40), hop(-222, -206, 6, -160, SANG, 16),        # bình plasma to nằm sát lưng
        hop(-196, -242, -170, -124, X, 5), hop(-50, -242, -24, -124, X, 5), hop(-290, -204, -256, -162, X, 6),
        ong(X, 20, (-286, -183), (-400, -183), (-470, -160), (-500, -120)),          # ống dẫn đi sát cần
        ong(X, 22, (-318, -50), (-318, 30), (-232, 30), (-232, -50)),                # quai tay trước chữ U bắt hai đầu vào cần
    ],
    ("A", "cutter"): [
        ong(X, 30, (56, -128), (128, -108), (142, 24), (96, 74), (8, 74)), bang(X, 0), # tay cầm vòng kín sau
        hop(-210, -158, 66, -18, S, 30), hop(-180, -134, -20, -42, V, 10),           # xi lanh thủy lực mập
        hop(-236, -172, -204, -4, D, 6), hop(54, -146, 84, -30, D, 6),
        ong(X, 24, (-196, -160), (-216, -236), (-120, -250), (-96, -160)),           # quai trước
        ong(V, 22, (-232, -124), (-306, -140)), ong(V, 22, (-232, -52), (-306, -36)),  # hai ti pít tông
        da(S, (-300, -96), (-286, -160), (-352, -224), (-440, -222), (-474, -160), (-446, -150), (-410, -176), (-366, -150), (-342, -84)),
        da(S, (-300, -80), (-286, -16), (-352, 48), (-440, 46), (-474, -16), (-446, -26), (-410, 0), (-366, -26), (-342, -92)),
        dia(-312, -88, 40, X), dia(-312, -88, 17, S),
    ],
    # B: đồ chuẩn đúc liền
    ("B", "tether"): [
        ong(S, 32, (-40, -104), (60, -104), (84, -80), (84, 66), (60, 88), (-34, 88), (-54, 64), (-54, -60)),  # khung tay cầm kín đúc liền
        hop(-22, -42, 24, 82, X, 12),
        da(S, (-30, -138), (-96, -138), (-124, -196), (-124, 36), (-96, -22), (-30, -22)),
        hop(-284, -200, -118, -146, S, 8), hop(-284, -14, -118, 40, S, 8),           # hai cực đúc song song
        *[hop(x, y, x + 14, y + 66, X, 3) for x in (-164, -188, -212) for y in (-206, -20)],  # cuộn cảm quấn quanh cực
        hop(-296, -204, -256, -132, X, 6), hop(-296, -28, -256, 44, X, 6),           # má cực quay vào nhau
        hop(-190, -102, -120, -58, D, 6), dia(-196, -80, 20, SANG),
    ],
    ("B", "rifle"): [
        ong(S, 34, (-40, -112), (76, -112), (98, -90), (98, 66), (76, 88), (-24, 88), (-44, 66), (-44, -60)),  # tay cầm vòng kín cùng họ
        hop(-20, -46, 26, 80, X, 12), ong(S, 28, (90, -112), (180, -112)), ong(X, 32, (212, -196), (188, -160), (180, -112), (188, -60), (212, -24)),  # tì vai lưỡi liềm
        da(S, (-20, -168), (-220, -168), (-260, -140), (-260, -36), (-220, -2), (-60, -2), (-20, -30)),  # khối máy
        hop(-196, -130, -70, -50, D, 20),
        ong(S, 34, (-240, -150), (-310, -176), (-566, -156)), ong(S, 34, (-240, -26), (-310, -2), (-566, -22)),  # hai ray đúc liền tách rời
        hop(-520, -108, -250, -70, SANG, 12), hop(-310, -124, -250, -54, D, 8), hop(-440, -120, -412, -58, D, 4),  # ống plasma treo giữa hai ray
        hop(-590, -178, -540, -136, X, 6), hop(-590, -42, -540, 0, X, 6),
    ],
    ("B", "cutter"): [
        ong(S, 34, (-60, -112), (106, -112), (128, -90), (128, 66), (106, 88), (-20, 88), (-40, 66), (-40, -20)), hop(-18, -46, 28, 80, X, 12),
        da(S, (-30, -166), (-240, -166), (-270, -130), (-270, -30), (-240, 0), (-60, 0), (-30, -30)),  # khối máy
        ong(D, 46, (-120, -190), (-210, -232)), ong(V, 22, (-200, -228), (-296, -196)), hop(-138, -218, -76, -160, S, 8),  # pít tông nằm trên lưng đẩy hàm trên
        da(S, (-250, -40), (-320, 44), (-410, 74), (-496, 10), (-466, -10), (-430, 20), (-370, 4), (-320, -60), (-290, -110)),  # hàm dưới đúc liền, móc nhọn
        da(D, (-250, -120), (-290, -214), (-380, -214), (-496, -84), (-440, -112), (-380, -122), (-320, -70), (-280, -60)),     # lưỡi trên nhọn
        dia(-290, -86, 38, X), dia(-290, -86, 16, S),
    ],
    # C: chế từ xác tàu
    ("C", "tether"): [
        bang(D, 34), dia(44, 98, 22, X), dia(44, 98, 9, GIAY),
        ong(V, 20, (24, -76), (-40, -140), (-120, -140), (-170, -96)), ong(V, 20, (24, -50), (-40, 4), (-120, 4), (-170, -40)),  # khung sườn hở
        dia(-86, -68, 42, X), dia(-86, -68, 29, SANG), hop(4, -108, 90, -28, S, 6),
        da(S, (-168, -96), (-222, -196), (-250, -208), (-236, -140), (-212, -68), (-236, 4), (-226, 30), (-250, 66), (-222, 60), (-168, -40)),  # chảo ăng ten mẻ mép
        *[hop(x, -100, x + 12, -36, X, 4) for x in (-184, -164)],
        ong(D, 16, (-210, -68), (-270, -68)), dia(-282, -68, 17, SANG), ong(X, 8, (-232, -176), (-276, -74)), ong(X, 8, (-232, 44), (-276, -62)),  # kim phát và hai thanh chống
    ],
    ("C", "rifle"): [
        bang(D, 20),
        ong(V, 20, (20, -90), (120, -128), (200, -96), (204, 30), (150, 36), (96, -40), (30, -50)),  # báng từ ống uốn
        ong(S, 20, (-120, -138), (-560, -122)), ong(S, 20, (-120, -46), (-560, -62)),   # hai ray dàn khung
        ong(V, 11, (-250, -132), (-300, -54), (-350, -128), (-400, -58), (-450, -126), (-500, -60), (-540, -122)),
        hop(-596, -140, -548, -44, X, 6), hop(-602, -106, -590, -78, SANG),
        hop(-40, -136, 50, -40, V, 8),
        rang(-150, -92, 84, 10, D), dia(-150, -92, 62, X), dia(-150, -92, 46, SANG),    # lò plasma tròn ở giữa
        da(S, (-64, -150), (-20, -226), (110, -212), (96, -140), (30, -124)),           # mảnh vỏ còn chữ làm tấm chắn
        ong(D, 18, (-330, -56), (-330, 44)), hop(-348, 0, -312, 60, X, 8),
    ],
    ("C", "cutter"): [
        bang(D, 6), ong(V, 24, (-160, -116), (100, -116), (134, -84), (150, 60), (124, 90), (44, 84)), ong(V, 20, (-160, -56), (0, -56)),  # khung ống khép kín sau tay
        da(D, (-90, -190), (10, -190), (30, -166), (10, -130), (-90, -130)),            # mô tơ nằm dọc trên khung
        da(S, (-190, -110), (-240, -222), (-350, -236), (-486, -120), (-432, -136), (-414, -106), (-372, -138), (-352, -104), (-300, -120)),
        da(S, (-190, -60), (-240, 50), (-350, 64), (-486, -52), (-432, -36), (-414, -66), (-372, -34), (-352, -68), (-300, -52)),
        rang(-206, -86, 72, 12, V), dia(-206, -86, 40, X), dia(-206, -86, 18, SANG),    # bánh răng to lộ ngoài
        rang(-112, -160, 32, 9, D), dia(-112, -160, 10, S),
    ],
}


def ve(ops, k, le=20, goc=NGHIENG, den=False):
    """Trả (ảnh RGBA, điểm nắm). `k` px mỗi 1000 đơn vị."""
    c, s, z = math.cos(math.radians(goc)), math.sin(math.radians(goc)), 4 * k / 1000

    def q(p):
        return [((x * c + y * s) * z, (-x * s + y * c) * z) for x, y in p]
    het = [(x + dx, y + dy) for o in ops for x, y in q(o[1]) for r in [(o[3] / 2 if o[0] == "o" else 0) * z + 3 * z] for dx, dy in ((-r, -r), (r, r))]
    x0, y0 = min(x for x, _ in het) - le * 4, min(y for _, y in het) - le * 4
    co = (math.ceil(max(x for x, _ in het) - x0 + le * 4), math.ceil(max(y for _, y in het) - y0 + le * 4))
    im, d = Image.new("RGBA", co), None
    d = ImageDraw.Draw(im)
    vien = 5 * z
    for o in ops:
        p = [(x - x0, y - y0) for x, y in q(o[1])]
        lo = o[2] == GIAY
        for m, them in ((30, vien / 2), (o[2], -vien / 2)):
            mau = (0, 0, 0, 0) if lo and them < 0 else (0, 0, 0, 255) if den else (*m, 255) if isinstance(m, tuple) else (m, m, m, 255)
            if o[0] == "o":
                w = o[3] * z + 2 * them
                d.line(p, fill=mau, width=round(w), joint="curve")
                for x, y in p:
                    d.ellipse((x - w / 2, y - w / 2, x + w / 2, y + w / 2), fill=mau)
            elif them > 0:
                d.line(p + p[:2], fill=mau, width=round(vien), joint="curve")
            else:
                d.polygon(p, fill=mau)
    r = im.resize((co[0] // 4, co[1] // 4), Image.LANCZOS)
    return r, (-x0 / 4, -y0 / 4)


def dai(ops):
    x = [px + s * (o[3] / 2 if o[0] == "o" else 0) for o in ops for px, _ in o[1] for s in (-1, 1)]
    return max(x) - min(x)


K = 1120  # px mỗi u trên khổ đưa GPT
CHO = {"rifle": (768, 250), "tether": (330, 730), "cutter": (1010, 730)}  # tâm hộp bao từng món, khổ 1536x1024


def to(huong, den=False):
    im = Image.new("RGB", (1536, 1024), (GIAY,) * 3)
    for m, (x, y) in CHO.items():
        r, _ = ve(MON[huong, m], K, den=den)
        im.paste(r, (x - r.width // 2, y - r.height // 2), r)
    return im


if __name__ == "__main__":
    for (h, m), ops in MON.items():
        d = dai(ops)
        assert abs(d / DAI[m] - 1) < .06, (h, m, d)
        print(h, m, round(d))
    for h in "ABC":
        to(h).save(H / "gen" / f"khoi-{h}.png")
    o = Image.new("RGB", (1536, 1024 * 3 // 2), (GIAY,) * 3)
    for i, h in enumerate("ABC"):
        o.paste(to(h).resize((768, 512)), (0, i * 512))
        o.paste(to(h, True).resize((768, 512)), (768, i * 512))
    o.save(H / "gen" / "khoi-xem.png")
