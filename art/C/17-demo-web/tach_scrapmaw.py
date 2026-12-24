"""ART-53 nhóm D: Scrapmaw hai pha, ba neo và lõi phòng cho Demo web, tách từ driftlife/trang-thai (chỉ đọc).
Tranh pha 1 cắt từ C6 nên tính được tọa độ map của từng neo. Mỗi xúc tu kèm tấm neo là một lớp, neo nào vỡ thì chỉ lớp đó đổi.
python -X utf8 tach_scrapmaw.py -> tam-concept/D/BS-1_*.webp, khai-bao-D-scrapmaw.json, to-kiem-D-scrapmaw-1.png, -2.png"""
import json, sys
import numpy as np
from scipy.ndimage import label
from PIL import Image, ImageDraw, ImageOps
import tach_driftlife as td
from tach_phong import C, RA, che, font
sys.dont_write_bytecode = True
import dung_scrapmaw as ds                                                                                # noqa: E402

G = td.NGUON / "gen"; U6 = 52.25; X6, Y6 = 762.1, 881.3                                                   # tranh C6: px mỗi u, chỗ của góc tây nam phòng
c6 = lambda x, z, h=0: (X6 + (x - z) * .7071 * U6, Y6 - ((x + z) * .5 + h * .7071) * U6)
PHONG = 40                                                                                               # C6 bắt đầu ở x = 40 trên map
quet = lambda q, dx=0: (13 + dx + (q[0] - 575) * 1.35, 79 + (q[1] - 180) * 1.35)                          # điểm trên C6 ra tranh quét và rời tổ
ran = lambda q: (991 + (q[0] - 575) * 460 / 525, 5 + (q[1] - 190) * 460 / 525)                            # ra tranh neo rạn
A = lambda *p: [(x / 2, 80 + y / 2) for x, y in p]                                                       # đọc trên hình soi phóng 2 lần, gốc (0, 80)
B = lambda *p: [(836 + x / 2, 80 + y / 2) for x, y in p]
THAN = A((530, 512), (520, 538), (595, 470), (640, 395), (740, 365), (840, 365), (915, 410), (990, 470), (994, 500), (1014, 535), (1042, 595), (1052, 645), (1095, 730), (1095, 880), (1052, 940), (986, 1064), (900, 1150), (800, 1185), (600, 1180), (546, 1124), (480, 1088), (424, 1030), (340, 950), (340, 720), (400, 655), (424, 616), (470, 560), (503, 533))
CANG = A((424, 1030), (480, 1088), (546, 1124), (560, 1140), (400, 1220), (60, 1100), (60, 700), (240, 700), (260, 1000))
NEO = {"NEO-N": A((20, 170), (280, 170), (280, 330), (545, 500), (535, 520), (470, 565), (430, 625), (405, 640), (200, 480), (20, 560)),
       "NEO-S": A((940, 908), (1000, 916), (1080, 930), (1530, 1230), (1530, 1300), (1330, 1440), (1150, 1280), (980, 1070), (900, 1015), (896, 950)),
       "NEO-E": A((1380, 40), (1640, 140), (1640, 420), (1560, 420), (1400, 320), (1060, 660), (1046, 620), (1010, 545), (975, 480), (1380, 220))}
VO = {"NEO-N": B((20, 170), (275, 170), (265, 440), (90, 560), (20, 560)), "NEO-S": B((1150, 1260), (1350, 1110), (1530, 1260), (1335, 1440)), "NEO-E": B((1380, 40), (1640, 140), (1640, 420), (1560, 420), (1380, 300))}
LOI = B((628, 742), (700, 700), (770, 708), (830, 728), (900, 738), (935, 745), (935, 1160), (780, 1185), (610, 1160), (610, 1000), (636, 820))
CHAN_NEO = {"NEO-N": (8, 11.5), "NEO-S": (8, .5), "NEO-E": (15.5, 6)}                                      # neo lùi 0,5 u vào phòng, như BOSS.anchorInset
RAN = [(1254 + x / 4, 190 + y / 4) for x, y in ((130, 412), (180, 410), (300, 440), (900, 660), (980, 960), (840, 1060), (640, 1090), (390, 880), (165, 606), (85, 530), (90, 460))]


def cat(im, *hinh, tru=()):
    m = np.asarray(che(im.size, *hinh)).astype(int)
    if tru: m = np.minimum(m, 255 - np.asarray(che(im.size, *tru)))
    o = im.copy(); o.putalpha(Image.fromarray(np.minimum(np.asarray(im.getchannel("A")), m).astype("uint8"))); return o


def goc_dut(than, roi):
    """Dán gốc xúc tu đứt có sẵn của ô rời tổ vào chỗ cắt xúc tu nam. Neo nam còn thì lớp xúc tu che kín chỗ này."""
    o = tuple(round(v) for v in (*B((402, 742))[0], *B((482, 832))[0])); g = cat(roi, B((408, 742), (470, 738), (480, 770), (474, 828), (420, 828), (412, 790))).crop(o)
    g = g.resize((round(g.width * 1.75), round(g.height * 1.75)), Image.LANCZOS).rotate(62, Image.BICUBIC, expand=True); x, y = A((1030, 1008))[0]; than.alpha_composite(g, (round(x - g.width / 2), round(y - g.height / 2)))


def hinh():
    """tên: (ảnh, px mỗi u, tâm chân đế trên ảnh, r của game, khóa, trạng thái)."""
    m2 = ds.tach(G / "scrapmaw-quet-roi-to-a-1.png", khe=25); P1 = U6 * 1.35; tam = quet(c6(8, 6, .25)); o = {}
    than = cat(m2, THAN); d = ImageDraw.Draw(than); [d.line(A(*q), fill=(*ds.MUC_RGB, 255), width=3, joint="curve") for q in (((528, 514), (503, 534), (470, 561), (425, 617)), ((995, 502), (1013, 536), (1041, 596), (1051, 645)))]; goc_dut(than, m2); o["p1"] = (than, P1, tam, 1.8, "BS-1", "p1")
    do = cat(ds.loang(m2, ds.DO, (0, .6), 9, .9, .4, 230, 18), CANG); don = Image.new("RGBA", m2.size); don.alpha_composite(do); don.alpha_composite(than); o["p1_attack"] = (don, P1, tam, 1.8, "BS-1", "p1_attack")
    v = [B((0, 0))[0], B((1370, 0))[0], B((1370, 700))[0], B((1100, 780))[0], B((560, 1300))[0], B((0, 1400))[0]]; x, y = B((772, 1120))[0]
    q = cat(m2, v, tru=(LOI, VO["NEO-N"])); m, _ = label(np.asarray(q)[..., 3] > 0); e = np.bincount(m.ravel()); e[0] = 0; q.putalpha(Image.fromarray(np.where(m == e.argmax(), np.asarray(q)[..., 3], 0).astype("uint8"))); o["transition"] = (q, P1, (x, y - .25 * .7071 * P1), 1.8, "BS-1", "transition"); l = cat(m2, LOI); nua = l.crop((round(x) - 90, 400, round(x), 455)); l.paste(ImageOps.mirror(nua), (round(x), 400)); o["loi"] = (l, P1, (x, y), 1, "CORE", None)
    for n, q in NEO.items():
        o[n] = (cat(m2, q), P1, quet(c6(*CHAN_NEO[n])), .6, f"BS-1:{n}", None); o[f"{n}_broken"] = (cat(m2, VO[n]), P1, quet(c6(*CHAN_NEO[n]), 836), .6, f"BS-1:{n}", "broken")
    o["NEO-S_cracked"] = (cat(ds.tach(G / "scrapmaw-pha-1-a-1.png", khe=25), RAN), U6 * 460 / 525, ran(c6(*CHAN_NEO["NEO-S"])), .6, "BS-1:NEO-S", "cracked")
    ds.to_boss = lambda tep, ten, phu, cot, *_: o.update({t: (c[3], 99, None, 1.4, "BS-1", t) for t, c in zip(("p2", "p2_attack", "p2_open", "p2_stagger", "dead"), cot)}); ds.pha_2(); return o


def ghi(o):
    bang, use, ra = {}, {}, {}
    for t, (im, u, tam, r, khoa, tt) in o.items():
        a = np.asarray(im).copy(); a[a[..., 3] < 10] = 0; im = Image.fromarray(a); w = a[..., 3].astype(float)
        if tam is None: y, x = np.mgrid[:im.height, :im.width]; tam = ((w * x).sum() / w.sum(), (w * y).sum() / w.sum())      # pha 2 bơi tự do: lấy trọng tâm thân
        x0, y0, x1, y1 = im.getbbox(); n = int(np.ceil(max(tam[0] - x0, x1 - tam[0]))) + 4; g = (round(tam[0]) - n, min(y0 - 4, round(tam[1]) - 4), round(tam[0]) + n, max(y1 + 4, round(tam[1]) + 4)); im = im.crop(g); ten = f"BS-1_{t}"
        im.save(RA / f"{ten}.webp", quality=90, method=6); ra[t] = im; use.setdefault(khoa, []).append(ten)
        bang[ten] = {"type": "sprite", "file": f"tam-concept/D/{ten}.webp", "pxPerU": round(u, 2), "anchorUp": round(g[3] - tam[1], 1), "base": {"r": r}, **({"state": tt} if tt else {}), "nguon": "art/C/16-concept-art-v2/driftlife/trang-thai/gen"}
    (RA / "khai-bao-D-scrapmaw.json").write_text(json.dumps({"images": bang, "use": use}, ensure_ascii=False, indent=1) + "\n", "utf8"); return ra, bang


def to_kiem(ra, bang, S=83):
    viet = Image.open(C.parent / "16-concept-art-v2/nhan-vat/dang/viet-bay-1.png").convert("RGBA"); viet = viet.crop(viet.getbbox()); viet = viet.resize((round(viet.width * S / viet.height), S), Image.LANCZOS); SAN = (92, 85, 116)
    def dan(to, t, x, y): b = bang[f"BS-1_{t}"]; f = S / b["pxPerU"]; q = ra[t].resize((round(ra[t].width * f), round(ra[t].height * f)), Image.LANCZOS); to.paste(q, (round(x - q.width / 2), round(y + b["anchorUp"] * f - q.height)), q)
    def dau(ten): to = Image.new("RGB", (1920, 1080), "#121236"); d = ImageDraw.Draw(to); d.text((36, 18), ten, font=font(26), fill="#F3EFE6"); d.text((1884, 26), "Hình tạm, từ concept AI. Cỡ thật 83 px mỗi u", font=font(17, False), fill="#BEBCD8", anchor="ra"); return to, d
    def canh(to, d, ox, oy, lop, chu):
        M = lambda x, z, h=0: (ox + (x - z) * .7071 * S, oy - ((x + z) * .5 + h * .7071) * S); d.polygon([M(3.5, 0), M(16, 0), M(16, 12), M(3.5, 12)], fill=SAN); d.polygon([M(3.5, 12), M(16, 12), M(16, 12, 2.4), M(3.5, 12, 2.4)], fill=(122, 112, 150)); d.polygon([M(16, 0), M(16, 12), M(16, 12, 2.4), M(16, 0, 2.4)], fill=(108, 98, 134))
        for r, m in ((1.8, (255, 220, 90)), (1, (255, 184, 64))): d.line([M(8 + r * np.cos(i * np.pi / 24), 6 + r * np.sin(i * np.pi / 24)) for i in range(49)], fill=m, width=2)
        for t in lop: x, z = CHAN_NEO.get(t[:5], (8, 6)); dan(to, t, *M(x, z, .25 if t[:2] == "p1" else 0))
        for x, z in CHAN_NEO.values(): d.line([M(x + .6 * np.cos(i * np.pi / 24), z + .6 * np.sin(i * np.pi / 24)) for i in range(49)], fill=(255, 70, 210), width=2)
        x, y = M(5, 2.6, .25); to.paste(viet, (round(x - viet.width / 2), round(y - S)), viet); d.text((475, 968), chu, font=font(18), fill="#F3EFE6", anchor="mm")
    def khung(ox, *a): im = Image.new("RGB", (950, 1000), "#121236"); canh(im, ImageDraw.Draw(im), 270, 985, *a); to.paste(im, (ox, 68))
    to, d = dau("Scrapmaw pha 1, ghép từng lớp vào phòng C6"); khung(5, ("NEO-N", "NEO-E", "p1", "NEO-S"), "Ba neo còn, vòng hồng là vùng bắn trúng neo"); khung(965, ("NEO-N_broken", "NEO-E", "p1_attack", "NEO-S_broken"), "Neo bắc và nam đã đứt, đang quét (đỏ)"); to.save(C / "to-kiem-D-scrapmaw-1.png")
    to, d = dau("Scrapmaw chuyển pha và pha 2"); d.rectangle((0, 64, 1920, 1080), fill=SAN)
    for t, x, y, ten in (("transition", 470, 640, "transition, lõi phòng là hình riêng"), ("p2", 1010, 300, "p2, ngực đóng"), ("p2_attack", 1400, 300, "p2_attack, lao húc"), ("NEO-S_cracked", 1730, 300, "neo nam rạn"), ("p2_open", 960, 830, "p2_open, ngực mở"), ("p2_stagger", 1330, 830, "p2_stagger, khựng"), ("dead", 1660, 830, "dead, lõi vỡ")):
        if t == "transition": dan(to, "loi", x, y)
        dan(to, t, x, y - (.25 * .7071 * S if t == "transition" else 0)); d.text((x, 540 if y < 600 else 1050 if t != "transition" else 740), ten, font=font(18), fill="#F3EFE6", anchor="mm")
        if t[:2] in ("p2", "de"): d.ellipse((x - 1.4 * S, y - 1.4 * S * .7071, x + 1.4 * S, y + 1.4 * S * .7071), outline=(255, 220, 90), width=2)
    to.paste(viet, (330, 860), viet); d.text((358, 962), "Việt 1 u", font=font(16, False), fill="#F3EFE6", anchor="mm"); d.text((36, 74), "Vàng: thân va chạm 1,4 u", font=font(16, False), fill="#F3EFE6"); to.save(C / "to-kiem-D-scrapmaw-2.png")


if __name__ == "__main__":
    ra, bang = ghi(hinh()); to_kiem(ra, bang); print({t: (v.size, bang[f'BS-1_{t}']['anchorUp']) for t, v in ra.items()}, sum(p.stat().st_size for p in RA.glob("BS-1*")) // 1024, "KB")
