"""Ghép hai tờ Scrapmaw, 1920x1080. python -X utf8 dung_scrapmaw.py [pha_1 pha_2]  ->  scrapmaw-pha-1.png, scrapmaw-pha-2.png
Vệt hướng, tia điện, chớp xám, tia nảy, viền nhặt vẽ bằng code."""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from dung import ART, DO, LAM, MO, MUC, NEN, PX, T, co, cung, f, loang, tach, ve3, vet_huong, vien
HO = (255, 184, 64)      # hổ phách của lõi phòng


def viet():
    """Như viet() ở ../dung.py: bỏ nền và khe tay chống hông."""
    im = Image.open(ART / "C/05-nhan-vat/style-citizen-sleeper/viet-ngoai-d5-mau.png").convert("RGBA")
    for p in ((0, 0), (350, 610)): ImageDraw.floodfill(im, p, (0, 0, 0, 0), thresh=16)
    a = im.getchannel("A").filter(ImageFilter.MinFilter(3)); im.putalpha(a); return im.crop(a.getbbox())


def o_cat(im, hop, nho=60):
    """Mọi mảnh có tâm nằm trong hộp, giữ nguyên vị trí tương đối."""
    from scipy.ndimage import find_objects, label
    a = np.asarray(im).copy(); m, n = label(a[..., 3] > 40); giu = np.zeros(m.shape, bool)
    for i, s in enumerate(find_objects(m), 1):
        cy, cx = (s[0].start + s[0].stop) / 2, (s[1].start + s[1].stop) / 2
        if hop[0] <= cx < hop[2] and hop[1] <= cy < hop[3] and (m[s] == i).sum() > nho: giu[s] |= m[s] == i
    a[..., 3] = np.where(giu, a[..., 3], 0); o = Image.fromarray(a); return o.crop(o.getbbox())


def tia_dien(to, cx, cy, rx, ry, t):
    """Tia hổ phách của lõi phòng giật quanh thân."""
    g = np.random.default_rng(11)
    def viec(d):
        for i in range(9):
            a = i * 2 * np.pi / 9 + g.uniform(-.2, .2); p = np.array([cx + np.cos(a) * rx, cy + np.sin(a) * ry]); h = np.array([np.cos(a + 1.9), np.sin(a + 1.9)]); n = np.array([-h[1], h[0]])
            q = [tuple((p + h * s * 13 * t + n * (-1) ** s * g.uniform(5, 11) * t) * 3) for s in range(5)]
            for day, m in ((7, (*MUC_RGB, 255)), (4, (*HO, 255)), (1.4, (255, 246, 214, 255))): d.line(q, fill=m, width=round(day * t * 3), joint="curve")
    ve3(to, viec)


MUC_RGB = (30, 35, 69)


def chop_xam(im, diem, manh=.72):
    """Trúng đạn mà không hỏng: thân chớp xám quanh chỗ trúng."""
    a = np.asarray(im).astype(float); y, x = np.mgrid[:im.height, :im.width]; r = np.hypot(x - diem[0] * im.width, y - diem[1] * im.height) / (.3 * im.width); w = (np.clip(1.5 - r, 0, 1) * manh)[..., None]
    L = a[..., :3].mean(2, keepdims=True); a[..., :3] = a[..., :3] * (1 - w) + np.clip(L * .55 + 118, 0, 255) * w; return Image.fromarray(a.clip(0, 255).astype("uint8"), "RGBA")


def dan_nay(to, p, tu, t):
    """Tia Tether tới từ `tu`, chạm thân ở p rồi nảy ra ba tia ngắn, có mảnh sáng nhỏ."""
    p, tu = np.array(p, float), np.array(tu, float); h = (p - tu) / np.linalg.norm(p - tu); g = np.random.default_rng(3); nay = np.array([h[0] * -.25, -abs(h[1]) - .6]); nay /= np.linalg.norm(nay)
    def net(d, a, b, day, mau): [d.line([tuple(a * 3), tuple(b * 3)], fill=m, width=round(w * t * 3)) for w, m in ((day + 3, (*MUC_RGB, 255)), (day, mau))]
    def viec(d):
        net(d, tu, p, 5, (*LAM, 255)); d.line([tuple(tu * 3), tuple(p * 3)], fill=(240, 247, 255, 255), width=round(2 * t * 3))
        for goc, dai in ((-.75, 62), (-.1, 84), (.6, 58)):
            c, s = np.cos(goc), np.sin(goc); k = np.array([nay[0] * c - nay[1] * s, nay[0] * s + nay[1] * c]); net(d, p + k * 16 * t, p + k * dai * t, 3.5, (226, 236, 250, 255))
        for _ in range(9):
            q = p + (nay * g.uniform(20, 85) + np.array([-nay[1], nay[0]]) * g.uniform(-55, 55)) * t; r = g.uniform(1.6, 3.4) * t; d.ellipse([(q[0] - r) * 3, (q[1] - r) * 3, (q[0] + r) * 3, (q[1] + r) * 3], fill=(236, 242, 250, 255), outline=(*MUC_RGB, 255), width=3)
        d.regular_polygon((p[0] * 3, p[1] * 3, 13 * t * 3), 4, 22, fill=(240, 247, 255, 255), outline=(*MUC_RGB, 255))
    ve3(to, viec)


def vung_quet(to, cx, cy, r, a0, a1, t):
    """Vùng quét nằm trên mặt bay, ép 0,707: quạt đỏ nhạt, viền đứt, hai cung mũi tên chỉ chiều vung (a1 về a0)."""
    P = lambda R, a: ((cx + np.cos(np.radians(a)) * R) * 3, (cy + np.sin(np.radians(a)) * R * .707) * 3)
    def viec(d):
        d.polygon([(cx * 3, cy * 3), *[P(r, a) for a in np.linspace(a0, a1, 60)]], fill=(*DO, 90))
        for a in (a0, a1):
            for i in range(6): d.line([P(r * (i + .1) / 6, a), P(r * (i + .7) / 6, a)], fill=(*MUC_RGB, 190), width=round(4.6 * t * 3)); d.line([P(r * (i + .1) / 6, a), P(r * (i + .7) / 6, a)], fill=(*DO, 255), width=round(2.6 * t * 3))
        for R, b0, b1 in ((r * .9, a0 + 12, a1 - 34), (r * .74, a0 + 16, a1 - 42)):
            q = [P(R, a) for a in np.linspace(b0, b1, 50)]; x, y = np.array(q[0]); h = np.array(q[0]) - np.array(q[4]); h /= np.linalg.norm(h); n = np.array([-h[1], h[0]]); g = np.array([x, y]); mui = [tuple(g + (h * 13 * t) * 3), tuple(g + (n * 8 * t - h * 3 * t) * 3), tuple(g - (n * 8 * t + h * 3 * t) * 3)]
            for day, m in ((6, (*MUC_RGB, 255)), (3.4, (*DO, 255))): d.line(q, fill=m, width=round(day * t * 3), joint="curve"); d.polygon(mui, fill=m, outline=(*MUC_RGB, 255))
    ve3(to, viec); cung(to, cx, cy, r, a0, a1, DO, 3 * t, 255, 10)


def san(w, h, u=PX):
    """Sàn Khoang máy theo góc nhìn tờ C6, khe tấm sàn cách nhau 2 u."""
    o = Image.new("RGBA", (w, h), (92, 85, 116)); d = ImageDraw.Draw(o)
    for i in range(-9, 15):
        x = i * 4 * u * .7071; d.line((x, 0, x + h * 1.414, h), fill=(76, 70, 100), width=2); d.line((x, 0, x - h * 1.414, h), fill=(76, 70, 100), width=2)
    return o


def to_boss(tep, ten, phu, cot, cd, so, kin, ghi):
    """cot: (tên, dòng 1, dòng 2, ảnh, việc phủ hoặc (việc vẽ dưới thân, việc phủ)). cd: u mỗi px gen. so: (ảnh, chữ, px mỗi u, tâm thân theo tỉ lệ ảnh) cho ô so cỡ. kin: (ảnh, điểm trúng, chữ)."""
    to = Image.new("RGBA", (1920, 1080), NEN); d = ImageDraw.Draw(to); d.text((40, 18), ten, font=f(38, True), fill=MUC); d.text((40, 70), phu, font=f(20), fill=MO)
    d.text((1880, 32), "Ảnh AI, concept, GDM duyệt 2026-12-24", font=f(18, True), fill="#B4471A", anchor="ra"); rong = 1840 // len(cot); k = min(min((rong - 22) / c[3].width, 355 / c[3].height) for c in cot)
    for i, (t, a, b, im, phu_) in enumerate(cot):
        o = Image.new("RGBA", (rong, 372), NEN); p = co(im, k); x, y = (rong - p.width) // 2, (372 - p.height) // 2; duoi, phu_ = phu_ if isinstance(phu_, tuple) else (None, phu_)
        if duoi: duoi(o, x, y, p.width, p.height, k)
        o.alpha_composite(p, (x, y))
        if phu_: phu_(o, x, y, p.width, p.height, k)
        x0 = 40 + rong * i; to.alpha_composite(o, (x0, 106)); cx = x0 + rong / 2
        d.text((cx, 482), t, font=f(24, True), fill=MUC, anchor="ma"); d.text((cx, 516), a, font=f(17), fill=MUC, anchor="ma"); d.text((cx, 540), b, font=f(17), fill=MO, anchor="ma")
        if i: d.line((x0, 116, x0, 564), fill="#CFCCC6", width=2)
    for x, t in ((40, f"So cỡ với Việt, {so[2]} px mỗi u" + (", cỡ thật trong game" if so[2] == PX else "")), (890, kin[2]), (1330, "Tô đen, cùng tỉ lệ")): d.text((x, 580), t, font=f(18, True), fill=MUC)
    # ô so cỡ, mặt Việt phóng to trong vòng tròn
    o = san(820, 424, so[2]); v = viet(); u = so[2]; p = vien(co(so[0], cd * u), 1, (216, 226, 245)); x, y = round(560 - so[3][0] * p.width), round(212 - so[3][1] * p.height); o.alpha_composite(p.crop((max(0, -x), max(0, -y), p.width, p.height)), (max(0, x), max(0, y))); q = vien(co(v, u / v.height), 1, (216, 226, 245)); o.alpha_composite(q, (150 - q.width // 2, 352 - u))
    m = co(v, 470 / v.height); g = Image.new("RGBA", (190, 190), (44, 42, 78)); g.alpha_composite(m.crop((m.width // 2 - 95, 0, m.width // 2 + 95, 190)).copy(), (0, 14)); mk = Image.new("L", (570, 570)); ImageDraw.Draw(mk).ellipse((6, 6, 564, 564), fill=255); mk = mk.resize((190, 190), Image.LANCZOS)
    e = ImageDraw.Draw(o); e.line((150, 348 - u, 135, 206), fill="#F3EFE6", width=2); o.paste(g, (30, 18), mk); e.ellipse((30, 18, 220, 208), outline="#F3EFE6", width=3); e.text((150, 362), "Việt, 1 u", font=f(17, True), fill="#F3EFE6", anchor="ma"); e.text((804, 392), so[1], font=f(17, True), fill="#F3EFE6", anchor="ra", stroke_width=3, stroke_fill="#1E2345"); to.alpha_composite(o, (40, 610))
    # ô bắn không ăn
    im, diem, _ = kin; o = san(410, 424); p = chop_xam(co(im, 430 / max(im.size)), diem); x, y = 205 - round(diem[0] * p.width), 200 - round(diem[1] * p.height); x, y = min(12, max(x, 398 - p.width)), min(20, max(y, 404 - p.height)); o.alpha_composite(p.crop((max(0, -x), max(0, -y), p.width, p.height)), (max(0, x), max(0, y)))
    dan_nay(o, (x + diem[0] * p.width, y + diem[1] * p.height), (20, 410), 1); to.alpha_composite(o, (890, 610))
    # tô đen
    n = len(cot); c = 2 if n == 4 else 3; w, h = 550 // c, 212; ks = min(min((w - 14) / a[3].width, (h - 14) / a[3].height) for a in cot)
    for i, (_, _, _, im, _) in enumerate(cot):
        q = co(im, ks); s = Image.new("RGBA", q.size, (16, 16, 24)); s.putalpha(q.getchannel("A")); hang = i // c; so_o = min(c, n - hang * c); to.alpha_composite(s, (round(1330 + (550 - so_o * w) / 2 + (i % c + .5) * w - q.width / 2), round(610 + (hang + .5) * h - q.height / 2)))
    d.text((40, 1048), ghi, font=f(17), fill=MO); to.convert("RGB").save(T / tep); print(tep)


def pha_1():
    im = tach(T / "gen/scrapmaw-pha-1-b-1.png", khe=25)
    h = [o_cat(im, b) for b in ((0, 0, 836, 470), (836, 0, 1672, 470), (0, 470, 836, 941))]
    h[1] = o_cat(tach(T / "gen/scrapmaw-pha-1-a-1.png", khe=25), (836, 0, 1672, 470))      # neo rạn của lượt 1 nứt rõ hơn, có mảnh văng
    # quét và rời tổ: ảnh riêng, phóng 1,35 lần ảnh C6, thu về tỉ lệ của ba dáng trên (460/525)
    m2 = tach(T / "gen/scrapmaw-quet-roi-to-a-1.png", khe=25); z = 460 / 525 / 1.35
    goc = m2.crop((1036, 440, 1082, 496)); lop = Image.new("L", goc.size); ImageDraw.Draw(lop).polygon([(4, 12), (20, 4), (36, 14), (42, 30), (36, 50), (12, 54), (4, 40)], fill=255); m2.paste(goc, (1096, 412), Image.fromarray(np.minimum(np.asarray(lop.filter(ImageFilter.GaussianBlur(1))), np.asarray(goc.getchannel("A")))))      # chép thêm gốc xúc tu đứt thứ ba, ảnh gen chỉ có hai
    cang = Image.new("L", m2.size); ImageDraw.Draw(cang).polygon([(30, 420), (130, 420), (130, 600), (200, 606), (218, 594), (232, 622), (272, 640), (272, 700), (30, 700)], fill=255); m2.paste(loang(m2, DO, (0, .6), 9, .9, .4, 230, 18), (0, 0), cang)      # chỉ càng sáng màu đòn
    bx, by = m2.crop((0, 0, 836, 941)).getchannel("A").getbbox()[:2]; quet, roi = co(o_cat(m2, (0, 0, 836, 941)), z), co(o_cat(m2, (836, 0, 1672, 941)), z)
    def nen_quet(o, x, y, w, c, k): vung_quet(o, x + (13 + 260 * 1.35 - bx) * z * k, y + (79 + 360 * 1.35 - by) * z * k, 4 * 52.25 * 460 / 525 * k, 90, 210, .9)
    cd = 1 / (52.25 * 460 / 525)                         # ảnh C6 52,25 px mỗi u, khung thu 460/525
    to_boss("scrapmaw-pha-1.png", "SCRAPMAW, PHA 1 VÀ CHUYỂN PHA", "Cao 3 u, quấn quanh lõi năng lượng ở giữa Khoang máy. Chỉ Plasma Tether làm neo hỏng, phá theo thứ tự nào cũng được.", [
        ("Neo nguyên", "Ba xúc tu căng, vành lam sáng đủ tám giác", "Mỗi neo 24 HP (số thử)", h[0], None),
        ("Quét xúc tu", "Càng giấu dưới thân thò ra, vung ngang", "Báo 1,3 giây, nón 120 độ, 4 u, 8 Oxy", quet, (nen_quet, None)),
        ("Neo rạn", "Vết nứt lan khắp tấm, giác hút tắt dần", "Mốc nhìn thay cho thanh HP", h[1], None),
        ("Neo đứt", "Xúc tu văng ra, nó gầm, vòng quấn lỏng", "Vỡ một neo sau 8 phát Tether cấp 1", h[2], None),
        ("Rời tổ", "Đủ ba neo đứt: bung bốn càng, dựng gai", "Miễn sát thương 2 giây, không ra đòn", roi, None)],
        cd, (h[0], "Pha 1 cao 3 u, cả vòng quấn rộng 5 u như tờ C6", 70, (.43, .52)), (h[0], (.26, .64), "Bắn vào thân: chớp xám, tia nảy"),
        "Vùng quét, chớp xám, tia nảy vẽ bằng code. Đỏ là màu báo của đòn vùng và đòn nón tầm trên 3 u. Tô đen gồm cả tấm neo và lõi phòng.")


def pha_2():
    im = tach(T / "gen/scrapmaw-pha-2-a-1.png", khe=25)
    m = Image.new("L", (44, 44)); ImageDraw.Draw(m).ellipse((4, 4, 40, 40), fill=255); im.paste(im.crop((766, 180, 810, 224)), (730, 166), m.filter(ImageFilter.GaussianBlur(2)))      # ô lao húc thừa một gốc xúc tu đứt, chép da kề bên che đi
    # dáng lao húc nằm trên mặt bay: từ chóp đuôi (615, 105) tới mép miệng (1064, 380) là 594 px sau khi bù độ xiên = 6 u
    h = [o_cat(im, b) for b in ((0, 0, 557, 470), (557, 0, 1114, 470), (1114, 0, 1672, 470), (0, 470, 760, 941), (760, 470, 1672, 941))]
    hach = Image.open(ART / "C/16-concept-art-v2/icon-vat-pham/ic_smp191_hach.png").convert("RGBA"); hach = hach.crop(hach.getbbox())
    def lao(o, x, y, w, c, k): vet_huong(o, (x + w * .985, y + c * .95), (1, .62), 36, 1.4)
    def dien(o, x, y, w, c, k): tia_dien(o, x + w / 2, y + c / 2, w * .5, c * .5, 1)
    def roi(o, x, y, w, c, k): p = vien(co(hach, 62 / max(hach.size)), 3, (255, 255, 255)); o.alpha_composite(p, (o.width - p.width - 10, o.height - p.height - 8))
    to_boss("scrapmaw-pha-2.png", "SCRAPMAW, PHA 2", "Dài 6 u, bơi tự do, cùng một con với pha 1. Thắng khi lõi trong ngực vỡ (75 HP, số thử). Vỏ đóng thì bắn không ăn.", [
        ("Vỏ ngực đóng", "Rình, hai cánh vỏ khép kín", "Bắn vào chỉ chớp xám, nảy tia", h[0], None),
        ("Lao húc", "Duỗi thẳng như lao, móng ép sau", "Báo 1 giây, thẳng 5 u, 10 Oxy", h[1], lao),
        ("Ngực mở", "Lao trượt, choáng, lộ lõi lam băng", "Mở 2,5 giây, mọi vũ khí ăn", h[2], None),
        ("Khựng vì điện", "Dính điện lõi phòng, co cứng, vỏ bật", "Mở 6 giây, phòng phóng mỗi 18 giây", h[3], dien),
        ("Lõi vỡ", "Thân rũ, ngực rỗng, mảnh lõi trôi", "Rơi SMP-191 Hạch, có viền nhặt", h[4], roi)],
        6 / 594, (h[1], "Pha 2 dài 6 u", PX, (.5, .5)), (h[0], (.5, .6), "Bắn lúc vỏ đóng: chớp xám, tia nảy"),
        "Vệt hướng vàng, tia điện hổ phách, chớp xám, tia nảy, viền nhặt vẽ bằng code. Hạch lấy từ icon SMP-191 đã có.")


if __name__ == "__main__":
    for n in sys.argv[1:] or ("pha_1", "pha_2"): globals()[n]()
