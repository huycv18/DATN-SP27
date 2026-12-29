"""Phác Fizzo và tàu của ông (GD-183, đợt 84), nhân vật gốc. python -B -X utf8 fizzo.py -> xuat/fizzo/nguoi.png, tau.png, to-fizzo.png"""
from hong import *
F_ = cat("fizzo.webp", [2], ["nguoi", "tau"], lo=30)
if __name__ == "__main__":
    (D / "xuat/fizzo").mkdir(parents=True, exist_ok=True); [i.save(D / f"xuat/fizzo/{k}.png") for k, i in F_.items()]; o = Image.new("RGB", (1760, 1070), "#3A3350"); d = ImageDraw.Draw(o); co = lambda i, w: i.convert("RGBa").resize((round(w), round(i.height * w / i.width)), Image.LANCZOS).convert("RGBA")
    a, b = co(F_["nguoi"], 640), co(F_["tau"], 990); o.paste(a, (10, 20), a); o.paste(b, (700, 20), b); y = 850; t = Image.open(D.parent / "34-mo-dau/chan-dung-tikko-vui.png").convert("RGBA")
    chu(d, 20, y, "Cạnh Tikko, cùng một chủng", 17, neo="lm"); j = co(F_["nguoi"].crop((0, 0, F_["nguoi"].width, round(F_["nguoi"].height * .62))), 210); o.paste(j, (20, y + 20), j); j = co(t, 180); o.paste(j, (260, y + 20), j)
    chu(d, 700, y, "Tàu ở cỡ máy tính và điện thoại, cạnh tàu Oru", 17, neo="lm"); x = 700
    for w, w2 in ((230, 164), (78, 56)):
        for i, u in ((F_["tau"], w), (mat("TA02").crop((LX, LY, LX + 240, LY + 184)), w2 * 240 / 213)): j = co(i, u); o.paste(j, (x, y + 30), j); x += round(u) + 24
    j = co(F_["nguoi"], 60); o.paste(j, (x, y + 30), j); o.save(D / "to-fizzo.png")
