"""ART-63 phần B: Ingrid và Linh đứng trong trạm, mỗi người hai dáng (thở, nói), cắt từ tranh chốt, không sinh ảnh.
python -B -X utf8 npc_tram.py -> anh/tam-concept/E/NPC-*.webp, khai-bao-NPC.json, to-kiem-npc-tram.png"""
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as nd

import nen

T = Path(__file__).resolve().parent
NGUON = T.parent / "16-concept-art-v2" / "nguoi" / "chinh"
ANH = T.parents[2] / "projects" / "game-moi" / "greybox-web" / "anh"
RA = ANH / "tam-concept" / "E"
PX, HIEN, LE = 108, 83, 4  # px mỗi u trong file, px mỗi u trên màn trạm, lề trong suốt
SAN = "#5C5878"
CAO = {"INGRID": .95, "LINH": 1.05}  # u, tới đỉnh búi tóc và đỉnh tai nghe
# người, dáng -> file, khung cắt (x0, y0, x1, y1) nằm giữa hai đường kẻ (bỏ thêm một hàng sát đường chân vì nét sáng của đường kẻ), dải cột của đỉnh đầu để cờ lê không bị tính là đầu
DANG = {
    ("INGRID", "tho"): ("turnaround-ingrid-v6.png", (560, 181, 910, 739), (725, 805)),
    ("INGRID", "noi"): ("dang-ingrid-v6.png", (90, 130, 610, 699), (296, 342)),
    ("LINH", "tho"): ("turnaround-linh-v6.png", (690, 171, 910, 819), (770, 830)),
    ("LINH", "noi"): ("dang-linh-v6.png", (90, 130, 420, 699), (185, 250)),
}


def cat(ten, o, dau):
    """Người đã tách nền, đỉnh đầu, đường chân, điểm giữa hai bàn chân, theo px nguồn."""
    a = np.asarray(Image.open(NGUON / ten).convert("RGB").crop(o), float)
    # áo và cờ lê gần cùng màu nền: mảng kín chỉ nhận khi đúng màu nền tuyệt đối và đủ to
    p = nen.tach_xam(a, seed=.5, lon=25, giu_ruot=True)
    m = np.asarray(p)[..., 3] > 128
    n, _ = nd.label(m, np.ones((3, 3)))
    b = np.array(p)
    b[..., 3][(n != np.bincount(n.ravel())[1:].argmax() + 1) & ~nd.binary_dilation(n == np.bincount(n.ravel())[1:].argmax() + 1, iterations=2)] = 0  # vụn rời
    m = b[..., 3] > 128
    dinh = np.flatnonzero(m[:, dau[0] - o[0]:dau[1] - o[0]].any(1))[0]
    day = np.flatnonzero(m.any(1))[-1] + 1
    chan = np.flatnonzero(m[round(day - .1 * (day - dinh)):day].any(0))
    return Image.fromarray(b), dinh, day, (chan[0] + chan[-1] + 1) / 2


def dung():
    hinh, bang, use = {}, {}, {}
    for ai, cao in CAO.items():
        h = round(cao * PX)
        bo = {d: cat(f, o, dau) for (n, d), (f, o, dau) in DANG.items() if n == ai}
        # khung chung cho hai dáng: tâm ngang là điểm giữa hai bàn chân, đường chân cùng một hàng
        k = {d: h / (day - dinh) for d, (_, dinh, day, _) in bo.items()}
        rong = max(max(tam - p.getbbox()[0], p.getbbox()[2] - tam) * k[d] for d, (p, _, _, tam) in bo.items())
        tren = max((day - p.getbbox()[1]) * k[d] for d, (p, _, day, _) in bo.items())
        W, neo = 2 * (int(np.ceil(rong)) + LE), LE
        H = 2 * int(np.ceil((tren + 2 * LE) / 2))
        for d, (p, _, day, tam) in bo.items():
            to = Image.new("RGBa", (p.width * 3, p.height * 3))
            to.paste(p.convert("RGBa"), (p.width, p.height))
            x0, y1 = p.width + tam - W / 2 / k[d], p.height + day + neo / k[d]
            im = to.resize((W, H), Image.LANCZOS, box=(x0, y1 - H / k[d], x0 + W / k[d], y1)).convert("RGBA")
            a = np.array(im)
            a[a[..., 3] < 10] = 0
            ten = f"NPC-{ai}_{d}"
            hinh[ten] = Image.fromarray(a)
            hinh[ten].save(RA / f"{ten}.webp", quality=92, alpha_quality=100, method=6)
            bang[ten] = {"type": "sprite", "file": f"tam-concept/E/{ten}.webp", "pxPerU": PX, "anchorUp": neo, "base": {"r": .25}, **({} if d == "tho" else {"state": d}),
                         "nguon": f"art/C/16-concept-art-v2/nguoi/chinh/{DANG[ai, d][0]}"}
        use[f"NPC-{ai}"] = [f"NPC-{ai}_tho", f"NPC-{ai}_noi"]
    (RA / "khai-bao-NPC.json").write_text(json.dumps({"images": bang, "use": use}, ensure_ascii=False, indent=1) + "\n", "utf8")
    return bang


def kiem(bang):
    """Đọc lại file đã ghi: chiều cao tới đỉnh đầu, đường chân, tâm chân. Viền sáng đo trên bản tách cỡ gốc, trước khi thu."""
    doc = {t: Image.open(ANH / b["file"]).convert("RGBA") for t, b in bang.items()}
    for ai, cao in CAO.items():
        so = {}
        for d in ("tho", "noi"):
            im = doc[f"NPC-{ai}_{d}"]
            a = np.asarray(im).astype(float)
            m = a[..., 3] > 110
            f, o, dau = DANG[ai, d]
            p, dinh, day, tam = cat(f, o, dau)
            k = round(cao * PX) / (day - dinh)
            x = [round(im.width / 2 + (c - o[0] - tam) * k) for c in dau]
            tr, du = np.flatnonzero(m[:, x[0]:x[1]].any(1))[0], np.flatnonzero(m.any(1))[-1] + 1
            chan = np.flatnonzero(m[round(du - .1 * (du - tr)):du].any(0))
            g = np.asarray(p).astype(float)
            mep = (g[..., 3] > 60) & nd.binary_dilation(g[..., 3] <= 60, np.ones((3, 3)))
            sang = (mep & (g[..., :3].min(2) > 195)).sum() / mep.sum()  # điểm mép gần trắng: nền xám còn dính, vì nét mực bao quanh người luôn tối
            assert sang < .01, (ai, d, "dính viền nền", sang)
            so[d] = (int(du - tr), im.height - int(du), (chan[0] + chan[-1] + 1) / 2 - im.width / 2, im.size)
            print(f"NPC-{ai}_{d}: khung {im.size}, cao {so[d][0]} px ({so[d][0] / PX:.3f} u), chân cách đáy {so[d][1]} px, tâm chân lệch {so[d][2]:+.1f} px, viền sáng {sang:.1%}, {(ANH / bang[f'NPC-{ai}_{d}']['file']).stat().st_size} byte")
        t, n = so["tho"], so["noi"]
        assert abs(t[0] - n[0]) <= 1 and t[1] == n[1] == LE and t[3] == n[3] and max(abs(t[2]), abs(n[2])) <= 1, (ai, so)
    return doc


def to_kiem(doc):
    f = lambda n, b=False: ImageFont.truetype("C:/Windows/Fonts/" + ("segoeuib.ttf" if b else "segoeui.ttf"), n)
    thu = lambda im, s: im.resize((round(im.width * s / PX), round(im.height * s / PX)), Image.LANCZOS)
    to = Image.new("RGBA", (1920, 1160), "#1B2050")
    d = ImageDraw.Draw(to)
    d.text((24, 10), "Ingrid và Linh trong trạm, hai dáng thở và nói", font=f(26, True), fill="#F3EFE6")
    d.text((1896, 18), "Ảnh AI, concept, chỉ cho Demo web, chưa duyệt", font=f(16), fill="#AAB6DC", anchor="ra")
    tranh = Image.open(ANH / "ui/tranh/tram-da-sua.webp").convert("RGBA").crop((480, 440, 1030, 640))
    phang = Image.new("RGBA", tranh.size, SAN)
    nguoi = [("Việt", nen.nguoi_tram(0, HIEN), 0), ("Ingrid, thở", thu(doc["NPC-INGRID_tho"], HIEN), LE), ("Ingrid, nói", thu(doc["NPC-INGRID_noi"], HIEN), LE),
             ("Niamh", nen.nguoi_tram(1, round(.94 * HIEN)), 0), ("Linh, thở", thu(doc["NPC-LINH_tho"], HIEN), LE), ("Linh, nói", thu(doc["NPC-LINH_noi"], HIEN), LE)]
    X, Y = (48, 134, 236, 330, 412, 498), 150
    for i, (ten, san) in enumerate((("Trên sàn trạm, 83 px mỗi u", tranh), (f"Trên nền {SAN}, soi viền", phang))):
        o = san.copy()
        q = ImageDraw.Draw(o)
        for x, (_, im, le) in zip(X, nguoi):
            q.ellipse((x - 18, Y - 8, x + 20, Y + 8), fill="#3E3B5C")
            o.alpha_composite(im, (x - im.width // 2, Y - im.height + round(le * HIEN / PX)))
        y = 56 + i * 215
        to.alpha_composite(o, (24, y + 6))
        d.text((600, y + 6), ten, font=f(18, True), fill="#F3EFE6")
        if not i:
            to3 = o
            d.text((600, y + 36), "Từ trái: " + ", ".join(t for t, *_ in nguoi), font=f(16), fill="#AAB6DC")
    # hai dáng chồng nhau: đổi dáng có nhảy không
    for j, ai in enumerate(CAO):
        a, b = doc[f"NPC-{ai}_tho"], doc[f"NPC-{ai}_noi"]
        c = Image.new("RGBA", a.size, SAN)
        c.alpha_composite(a)
        c = Image.blend(c, (lambda n: (n.alpha_composite(b), n)[1])(Image.new("RGBA", a.size, SAN)), .5)
        q = ImageDraw.Draw(c)
        q.line((a.width / 2, 0, a.width / 2, a.height), fill="#8CE8D2")
        q.line((0, a.height - LE, a.width, a.height - LE), fill="#8CE8D2")
        c = c.resize((c.width * 2, c.height * 2), Image.LANCZOS)
        to.alpha_composite(c, (1320 + j * 330, 90))
    d.text((1320, 62), "Hai dáng chồng nhau, vạch là tâm chân và đường chân", font=f(16), fill="#F3EFE6")
    d.text((24, 494), "Phóng gấp ba từ hàng trên sàn trạm", font=f(18, True), fill="#F3EFE6")
    to.alpha_composite(to3.resize((to3.width * 3, to3.height * 3), Image.BICUBIC), (24, 526))
    for x, (t, *_) in zip(X, nguoi):
        d.text((24 + x * 3, 526 + (Y + 13) * 3), t, font=f(20, True), fill="#F3EFE6", anchor="ma", stroke_width=3, stroke_fill="#141B30")
    to.convert("RGB").save(T / "to-kiem-npc-tram.png", optimize=True)


if __name__ == "__main__":
    to_kiem(kiem(dung()))
