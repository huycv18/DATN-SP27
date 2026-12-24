"""ART-68: ghép người và Beacon của game lên tranh phòng GPT vẽ, xuất tranh khung 1920 x 1080 và bản xám 480. python -B -X utf8 khung_phong.py
Người và Beacon lấy hình đang dùng, không cho GPT vẽ lại. Tranh nền đã đưa về đúng khung bằng khop_khung.py."""
import json
from PIL import Image, ImageDraw, ImageFilter
import khoi_phong as P
import khop_khung as K
D = P.D; U = 1080 / 11.4
TRANH = {"C1": ("gpt/c1/02.png", "gpt/dan-C1.png", "C1", 0, (5.0, 6.6), (4, 4)), "C2-1": ("gpt/c2/1-02.png", "gpt/dan-C2-1.png", "C2", 0, (13.6, 6.9), None), "C2-2": ("gpt/c2/2-02.png", "gpt/dan-C2-2.png", "C2", 1, (18.6, 6.9), None)}
BANG = json.loads((P.KG / "bang-anh.json").read_text("utf8"))["images"]


def lam(ten, tranh, dan, phong, i, nguoi, beacon):
    goc = Image.open(D / tranh).convert("RGB").resize((1920, 1080), Image.LANCZOS); im, M, e = K.khop(D / tranh, D / dan); m = Image.new("L", (1920, 1080), 255).transform((1920, 1080), Image.AFFINE, M.ravel()).filter(ImageFilter.MinFilter(5)); goc.paste(im, (0, 0), m); to = goc.convert("RGBA"); to.save(D / f"gpt/{ten}-nen.png")      # mép hở 1, 2 px lấp bằng tranh chưa dời
    cx, cy = P.chieu(*P.PHONG[phong]["cam"][i]); k = U / P.PX; diem = lambda x, y: tuple(v * k + c for v, c in zip([a - b for a, b in zip(P.chieu(x, y), (cx, cy))], (960, 540)))
    def bong(x, y, r): l = Image.new("RGBA", to.size); ImageDraw.Draw(l).ellipse((x - r, y - r * .6, x + r, y + r * .6), fill=(16, 14, 44, 150)); to.alpha_composite(l.filter(ImageFilter.GaussianBlur(4)))
    ds = [(sum(nguoi), "nguoi")] + ([(sum(beacon), "beacon")] if beacon else [])
    for _, t in sorted(ds, reverse=True):
        if t == "nguoi": x, y = diem(*nguoi); bong(x, y + 4, 34); v = Image.open(D / "mon/viet.png").convert("RGBA"); v = v.resize((round(v.width * U / v.height), round(U)), Image.LANCZOS); to.alpha_composite(v, (round(x - v.width / 2), round(y - U * .93)))
        else: x, y = diem(*beacon); e_ = BANG["ENV-26_on_a"]; v = Image.open(P.KG / e_["file"]).convert("RGBA"); g = U / e_["pxPerU"]; v = v.resize((round(v.width * g), round(v.height * g)), Image.LANCZOS); bong(x, y, 30); to.alpha_composite(v, (round(x - v.width / 2), round(y - v.height + e_.get("anchorUp", 0) * g)))
    to = to.convert("RGB"); to.save(D / f"{ten}-khung.png"); to.convert("L").resize((480, 270), Image.LANCZOS).save(D / f"{ten}-xam-480.png"); print(ten, "xong")


if __name__ == "__main__":
    for t, v in TRANH.items(): lam(t, *v)
