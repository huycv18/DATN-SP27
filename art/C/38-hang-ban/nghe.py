"""Bốn nghề của tàu Oru: đổi màu vỏ TA02 và gắn đồ nghề (GD-183, đợt 84). Chỗ hỏng của hong.py dùng chung vì cùng một thân.
python -B -X utf8 nghe.py -> xuat/tau/<nghề>.webp (tàu đã gắn đồ, cùng khung với lớp chỗ hỏng), to-nghe.png"""
from hong import *
DO = cat("nghe.webp", [2, 2], ["can", "khoan", "phoi", "luoi"], lo=6)
_l = np.asarray(DO["luoi"], "f4").copy(); _l[..., 3] *= 1 - np.clip((_l[..., 1] - np.maximum(_l[..., 0], _l[..., 2]) - 3) / 6, 0, 1); DO["luoi"] = Image.fromarray(_l.astype("uint8"))      # nền xanh còn dính trong mắt lưới
# màu vỏ: sắc độ, độ đậm, độ sáng nhân. do: hình, tâm x, tâm y, rộng, xoay, nằm sau tàu
NGHE = {"keo-xac": ("Tàu kéo xác", (14, .58, .92), ("can", 196, 6, 104, 0, 0)), "deo-bang": ("Tàu đẽo băng", (196, .30, 1.28), ("khoan", 92, 176, 92, 0, 0)), "ca-nha": ("Tàu chở cả nhà", (38, .22, 1.42), ("phoi", 142, 24, 150, 6, 0)), "nhat-vun": ("Tàu nhặt vụn", (52, .40, .98), ("luoi", 126, 104, 226, -4, 1))}
def doi_mau(g, h, s_, v_):
    a = np.asarray(g.convert("RGBA"), "f4"); hs = np.asarray(Image.fromarray(a[..., :3].astype("uint8")).convert("HSV"), "f4"); x, y, rx, ry = TAU["TA02"]["kinh"]; vo = (np.abs(hs[..., 0] * 360 / 255 - 212) < 16) & (hs[..., 1] > 70) & (hs[..., 2] > 70) & (np.hypot((X - x) / (rx + 5), (Y - y) / (ry + 5)) > 1); m = gaussian_filter(vo.astype("f4"), .6)[..., None]
    n = np.dstack([np.full(hs.shape[:2], h * 255 / 360), hs[..., 1] / 135 * s_ * 255, hs[..., 2] * v_]).clip(0, 255).astype("uint8"); n = np.asarray(Image.fromarray(n, "HSV").convert("RGB"), "f4"); a[..., :3] = a[..., :3] * (1 - m) + n * m; return Image.fromarray(a.astype("uint8"))
def tau(k):
    _, c, (i, x, y, w, goc, sau) = NGHE[k]; t = doi_mau(mat("TA02"), *c); o = khung(); l = khung(); dat(l, DO[i], x, y, w, goc); [o.alpha_composite(z) for z in ((l, t) if sau else (t, l))]; return o
if __name__ == "__main__":
    T_ = {k: tau(k) for k in NGHE}; [i.save(D / f"xuat/tau/{k}.webp", quality=90, alpha_quality=100, method=6) for k, i in T_.items()]; H = dien("TA02")[1]; o = Image.new("RGB", (1760, 1120), "#3A3350"); d = ImageDraw.Draw(o); k56 = 56 / 213; tk = mat("TA01")
    ds = [("Tikko, đã có", tk, "va")] + [(NGHE[k][0], T_[k], h) for k, h in (("keo-xac", "cap"), ("deo-bang", "nhiet"), ("ca-nha", "te"), ("nhat-vun", "day"))]; HT = dien("TA01")[1]
    for n, (t, i, h) in enumerate(ds):
        x = n * 350; chu(d, x + 180, 22, t, 20); o.paste(i.crop((30, 20, 400, 340)), (x - 5, 36), i.crop((30, 20, 400, 340))); q = nhin(i, (HT if n == 0 else H)[h], h); chu(d, x + 180, 392, "hỏng: " + MON[h], 16, "#AAB6DC"); q_ = q.crop((30, 0, 460, 340)).resize((344, 272), Image.LANCZOS); o.paste(q_, (x, 404), q_)
        for r, z in enumerate((i, q)): j = z.resize((round(KH[0] * k56), round(KH[1] * k56)), Image.LANCZOS); o.paste(j, (x + 110, 730 + r * 96), j)
        j = i.resize((round(KH[0] * k56), round(KH[1] * k56)), Image.LANCZOS); j = j.resize((j.width * 2, j.height * 2), Image.NEAREST); o.paste(j, (x + 50, 925), j)
    chu(d, 12, 712, "Cỡ thật trên điện thoại, tàu rộng 56 px: lành, rồi hỏng", 17, neo="lm"); chu(d, 12, 926, "56 px phóng gấp đôi", 17, neo="lm"); o.save(D / "to-nghe.png")
