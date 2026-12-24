"""Tờ 04 bản 3: Ember lúc hỏng, sửa từ 04-cat-v2-va.png (chạy va4.py trước), không đổi hình học.
python -X utf8 ghep_04_v3.py khung -> khung/04-a.png (Xưởng), khung/04-b.png (Khoang neo, Liên lạc, Cảng, có khối quầy Shop) để đồ nét.
python -X utf8 ghep_04_v3.py -> 04-cat-mai-v3.png"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps
C = Path(__file__).resolve().parent
sys.path[:0] = [str(C), str(C.parent / "cinder-trong")]
from iso_cat import CO, DOCK, HOAT, HUB, PHONG, diem, dung, khung_nhin, xz                 # noqa: E402
from vat_buong import PXU, buong                                                        # noqa: E402

UA, OXA, OYA = khung_nhin(dung())                                                       # phép chiếu trên ảnh 1672 px
P = lambda x, z, y=0: diem(x, y, z, UA, OXA, OYA)
VUNG = {"a": (270, 88, 734, 349), "b": (690, 335, 1640, 870)}                            # hai vùng sửa trên ảnh 1672 px
SHOP = (2.0, -10.3, .8, 2.3, .95)                                                       # quầy Shop: tâm x, z, rộng, sâu, cao
GIU = {"a": [[(262, 215), (300, 190), (395, 175), (575, 30), (690, 25), (890, 40), (1210, 270), (1215, 590), (1130, 655), (1040, 710), (870, 830), (830, 815), (640, 840), (590, 800), (500, 690), (410, 640), (300, 540), (240, 480), (238, 330)]],
       "b": [[(15, 600), (180, 470), (335, 465), (495, 600), (495, 770), (330, 928), (180, 925), (12, 785)],
             [(345, 455), (372, 440), (455, 395), (400, 374), (600, 374), (604, 312), (645, 285), (645, 75), (760, 5), (1470, 5), (1562, 80), (1562, 185), (1670, 185), (1670, 378), (1555, 382), (1555, 420), (1480, 498), (1305, 498), (1305, 582), (1050, 582), (1050, 498), (790, 498), (790, 550), (735, 603), (712, 610), (660, 562), (600, 556), (545, 590), (522, 640), (525, 692), (492, 690), (488, 598)]]}      # vùng lấy từ ảnh sinh, tọa độ trên ảnh 1672 px


def buong_tat(to, k=1):
    """Ba buồng kia đổi sang buồng tắt nắp kim loại của Cinder (đã duyệt), lật gương cho đúng hướng. Buồng mở giữ nguyên. k: cỡ tờ so với ảnh 1672 px."""
    goc = to.copy(); h, n = buong("tat", PXU); h = ImageOps.mirror(h); n = (h.width - n[0], n[1])
    f = 46 * k / PXU; h = h.resize((round(h.width * f), round(h.height * f)), Image.LANCZOS); a = h.getchannel("A"); toi = Image.merge("RGB", [c.point(lambda v, q=q: round(v * q)) for c, q in zip(h.convert("RGB").split(), (.86, .86, .95))])
    def dan(x, y): to.paste(toi, (round(x * k - n[0] * f), round(y * k - n[1] * f)), a)
    dan(*TAM[4]); dan(*TAM[3])
    m = Image.new("L", (to.width * 4, to.height * 4)); ImageDraw.Draw(m).polygon([(4 * k * (170 + x / 3), 4 * k * (90 + y / 3)) for x, y in MO], fill=255); to.paste(goc, mask=m.resize(to.size, Image.LANCZOS))
    dan(*TAM[1])


TAM = {1: (229.5, 385.5), 3: (304.5, 343.5), 4: (335.5, 325.5)}
MO = [(135, 660), (150, 610), (240, 555), (300, 543), (325, 570), (318, 610), (262, 655), (262, 690), (300, 700), (350, 745), (372, 790), (398, 825), (405, 880), (385, 905), (330, 915), (290, 880), (175, 740), (165, 700)]


def khung():
    im = Image.open(C / "04-cat-v2-va.png").convert("RGB"); d = ImageDraw.Draw(im); x, z, w, s, h = SHOP; a, b, c, e = x - w / 2, x + w / 2, z - s / 2, z + s / 2; NAVY = (38, 42, 79)
    d.polygon([P(a, c), P(b, c), P(b, c, h), P(a, c, h)], fill=(120, 112, 150), outline=NAVY); d.polygon([P(a, c), P(a, e), P(a, e, h), P(a, c, h)], fill=(160, 150, 184), outline=NAVY); d.polygon([P(a, c, h), P(b, c, h), P(b, e, h), P(a, e, h)], fill=(196, 188, 206), outline=NAVY)
    for t, o in VUNG.items(): im.crop(o).resize((1672, 941), Image.LANCZOS).save(C / f"khung/04-{t}.png")
    buong_tat(im); return im


def anh():
    """Ảnh 1920x1080 chưa có nhãn: nền bản 2, ba phòng hỏng lấy từ ảnh sinh, buồng tắt ghép bằng code."""
    k = 1920 / 1672; to = Image.open(C / "04-cat-v2-va.png").convert("RGB").resize((1920, 1080), Image.LANCZOS)
    for t, o in VUNG.items():
        x0, y0, x1, y1 = (round(v * k) for v in o); g = Image.open(C / f"gen/04-{t}-1.png").convert("RGB").resize((x1 - x0, y1 - y0), Image.LANCZOS); m = Image.new("L", (1672, 941))
        for q in GIU[t]: ImageDraw.Draw(m).polygon(q, fill=255)
        to.paste(g, (x0, y0), m.resize(g.size, Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.2)))
    buong_tat(to, k); return to


def to_(nen=None, ra="04-cat-mai-v3.png", tieu="Ember lúc hỏng, cắt mái, bản 3", phu=("Trạng thái đầu game, cùng mặt bằng với bản 2", "Viền cam: còn chạy. Viền xám: hỏng, vẫn đi qua được", "Ảnh AI, concept, GDM duyệt 2026-12-24"), chay=HOAT, doi={}):
    """Dán nhãn khoang. chay: các khoang viền cam. doi: chỗ nhãn khác tờ 04."""
    from chung import CAM, F, NAVY, NEN, can_mau
    k = 1920 / 1672; tam = C / "khung/04-v3-chua-nhan.png"; (nen or anh()).save(tam); im = can_mau(tam); d = ImageDraw.Draw(im)
    x, z = PHONG["KH06"][1:3]; u, v = (q * k for q in P(x, z)); d.line((u + 180, v + 5, u + 78, v - 14), fill=(178, 176, 206), width=2); d.ellipse((u + 73, v - 19, u + 83, v - 9), fill=(178, 176, 206), outline=(44, 48, 88))
    def the(x, z, ma, ten, sang, dx=0, dy=0):
        px, py = P(x, z); px, py = px * k + dx, py * k + dy; w = max(d.textlength(ma, F(16, True)), d.textlength(ten, F(16))) + 18
        d.rounded_rectangle((px - w / 2, py - 23, px + w / 2, py + 23), 7, fill=NEN if sang else (44, 48, 88), outline=CAM if sang else (178, 176, 206), width=2)
        d.text((px, py - 10), ma, NAVY if sang else NEN, F(16, True), anchor="mm"); d.text((px, py + 11), ten, NAVY if sang else NEN, F(16), anchor="mm")
    lech = {"KH01": (58, 46), "KH04": (-6, 62), "KH05": (10, 26), "KH06": (232, -46)} | doi
    for ma, ten in (("KH01", "Ngủ đông, hồi sức"), ("KH02", "Cửa khí"), ("KH03", "Kho"), ("KH04", "Khoang neo"), ("KH05", "Xưởng"), ("KH06", "Liên lạc, Shop"), ("KH13", "Động cơ chính")):
        _, x, z, w, h, _ = PHONG[ma]; the(x - w * .2, z - h * .2, ma, ten, ma in chay, *lech.get(ma, (0, 0)))
    the(0, 0, "Trung tâm", "kết nối", False); the(*xz(20.4, 0), "KH07", "Cảng chữ U", "KH07" in chay)
    for n, (s, t) in DOCK.items():
        x, z = xz(s - (1.3 if n == 2 else 0), t - (1.3 if n == 1 else -1.3 if n == 3 else 0)); px, py = (v * k for v in P(x, z)); d.ellipse((px - 17, py - 17, px + 17, py + 17), fill=(44, 48, 88), outline=NEN, width=2); d.text((px, py), str(n), NEN, F(19, True), anchor="mm")
    d.text((1888, 24), tieu, NEN, F(30, True), anchor="ra")
    for i, t in enumerate(phu): d.text((1888, 68 + 25 * i), t, (190, 188, 216), F(18), anchor="ra")
    im.save(C / ra); tam.unlink()


if __name__ == "__main__": khung().save(C / "khung/04-thu.png") if sys.argv[1:] == ["khung"] else to_()
