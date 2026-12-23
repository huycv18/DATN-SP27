"""Dựng PNG sạch, bầy Sting Krill và tờ so sánh từ các bản gen. Chạy từ art/: python -I C/15-style-citizen-sleeper/quai/dung.py"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont

Q = Path(__file__).resolve().parent
ART = Q.parents[2]
# tên -> (bản gen đang chọn, tên hiện, cạnh dài trong game tính bằng px ở 1080p)
CON = {
    "driftmoth": ("driftmoth-v1-1", "Driftmoth", 58),
    "skitter-ray": ("skitter-ray-v1-1", "Skitter Ray", 112),
    "sting-krill": ("sting-krill-v2-1", "Sting Krill", 56),
    "arc-eel": ("arc-eel-v1-1", "Arc Eel", 138),
}
# (tâm x, tâm y, tỉ lệ, góc xoay, lệch hue 0-255) trên khung 2000x1400
BAY = [(1240, 480, .46, 6, -5), (780, 500, .50, -4, 4), (1380, 760, .50, -7, 3), (640, 850, .46, 8, -3),
       (1100, 980, .52, -5, 5), (950, 720, .66, 0, 0)]


def sach(ten):
    """Bỏ sương alpha mờ, cắt sát hình."""
    im = Image.open(Q / f"{ten}.png").convert("RGBA")
    a = im.getchannel("A").point(lambda v: 0 if v < 12 else 255 if v > 244 else v)
    # trắng ngả be thì kéo về #F3EFE6 như style chung, chỉ chạm pixel sáng và ấm
    px = np.array(im.convert("RGB"), np.float32)
    r, g, b = px[..., 0], px[..., 1], px[..., 2]
    be = (px.min(axis=2) > 175) & (r - b > 12) & (r - b < 55) & (g - b > 4)
    px[be] = np.clip(px[be] * (243 / 247, 239 / 234, 230 / 219), 0, 255)
    out = Image.fromarray(px.astype(np.uint8), "RGB").convert("RGBA")
    out.putalpha(a)
    return out.crop(a.getbbox())


def co(im, canh):
    s = canh / max(im.size)
    return im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.LANCZOS)


def vua(im, w, h):
    s = min(w / im.width, h / im.height)
    return im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)


def lech_hue(im, d):
    h, s, v = im.convert("RGB").convert("HSV").split()
    out = Image.merge("HSV", (h.point(lambda x: (x + d) % 256), s, v)).convert("RGBA")
    out.putalpha(im.getchannel("A"))
    return out


def bay(krill):
    nen = Image.new("RGBA", (2000, 1400))
    for x, y, s, goc, d in BAY:
        k = lech_hue(krill, d)
        k = vua(k, 1100 * s, 1100 * s).rotate(goc, Image.BICUBIC, expand=True)
        nen.alpha_composite(k, (x - k.width // 2, y - k.height // 2))
    return nen.crop(nen.getbbox())


def den(im):
    out = Image.new("RGBA", im.size, (16, 16, 24, 255))
    out.putalpha(im.getchannel("A"))
    return out


def dan(to, im, cx, cy):
    to.alpha_composite(im, (round(cx - im.width / 2), round(cy - im.height / 2)))


def main():
    hinh = {k: sach(v[0]) for k, v in CON.items()}
    for k, im in hinh.items():
        im.save(Q / f"{k}.png")
    dan_krill = bay(hinh["sting-krill"])
    dan_krill.save(Q / "sting-krill-bay.png")

    f = lambda n, b=False: ImageFont.truetype("C:/Windows/Fonts/" + ("segoeuib.ttf" if b else "segoeui.ttf"), n)
    to = Image.new("RGBA", (1920, 1080), "#E8E6E1")
    d = ImageDraw.Draw(to)
    d.text((24, 10), "Driftlife theo cách vẽ nhân vật Citizen Sleeper - ảnh AI, bản concept", font=f(26, True), fill="#1E2345")
    for y, chu in ((60, "Mốc 12-10"), (300, "Bản mới"), (660, "Tô đen"), (818, "Cỡ trong game 1080p")):
        d.text((24, y), chu, font=f(20, True), fill="#1E2345")
    for i, (k, (_, ten, _)) in enumerate(CON.items()):
        cx = 240 + i * 480
        d.text((cx, 50), ten, font=f(24, True), fill="#1E2345", anchor="ma")
        moc = Image.open(Q / "ref" / f"moc-{k}.png").convert("RGBA")
        dan(to, vua(moc, 340, 200), cx, 188)
        if k == "sting-krill":
            dan(to, vua(hinh[k], 440, 240), cx, 440)
            dan(to, vua(sach("sting-krill-v1-1"), 175, 100), cx + 90, 608)
            d.text((cx - 20, 608), "bản sát mốc", font=f(18), fill="#1E2345", anchor="rm")
        else:
            dan(to, vua(hinh[k], 450, 320), cx, 482)
        dan(to, vua(den(hinh[k]), 260, 140), cx, 738)

    nen = Image.open(ART / "C/02-style-frame/giao-dien-iso-full/map-ember-mooring-v2-1.png").convert("RGBA")
    nen = nen.resize((1920, 1080), Image.LANCZOS).crop((0, 420, 1920, 660))
    viet = Image.open(ART / "C/05-nhan-vat/style-citizen-sleeper/viet-ngoai-d1-1.png").convert("RGBA")
    # nền xám phẳng của bản nhân vật: tô loang từ góc để tách
    ImageDraw.floodfill(viet, (0, 0), (0, 0, 0, 0), thresh=24)
    viet = viet.crop(viet.getbbox())
    viet = co(viet, 108)
    dan(nen, viet, 440, 130)
    for k, x in zip(CON, (535, 650, 765, 885)):
        dan(nen, co(hinh[k], CON[k][2]), x, 130)
    # bầy trong game: mỗi con trong bầy giữ đúng cỡ một con
    mot = max(vua(hinh["sting-krill"], 1100 * .5, 1100 * .5).size)
    dan(nen, co(dan_krill, max(dan_krill.size) * CON["sting-krill"][2] / mot), 1045, 120)
    # ca xấu nhất: con nhỏ trên giàn tím và mảnh vỡ tím sáng
    for k, x, y in (("sting-krill", 1232, 135), ("sting-krill", 1670, 190), ("driftmoth", 1790, 150)):
        dan(nen, co(hinh[k], CON[k][2]), x, y)
    to.alpha_composite(nen, (0, 846))
    d.text((1896, 18), "Việt là bản tạm. Cạnh dài trong game: "
           + ", ".join(f"{v[1]} {v[2]} px" for v in CON.values()), font=f(16), fill="#1E2345", anchor="ra")
    to.convert("RGB").save(Q / "so-sanh-1920x1080.png")

    for p in [*(Q / f"{k}.png" for k in CON), Q / "sting-krill-bay.png"]:
        im = Image.open(p)
        assert im.mode == "RGBA" and im.getchannel("A").getextrema()[0] == 0, p
        print(p.name, im.size)


if __name__ == "__main__":
    main()
