"""Tờ phác hai khách VIP Fizzo và Dobu cùng tàu (GD-195), nhân vật gốc. Mới là phác, chưa xuất hình dùng trong game.
python -B -X utf8 to_vip.py -> to-vip.png"""
import pathlib, sys
import numpy as np
from PIL import Image, ImageDraw
D = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(D.parent / "38-hang-ban")); from hong import mat, chu, LX, LY
from scipy.ndimage import gaussian_filter, label, mean, sum_labels
def lay(t, cat=True):      # một vật trên nền xanh phẳng: bỏ mọi mảng nền kể cả lỗ hở, bỏ hạt lạc
    c = np.asarray(Image.open(D / f"goc/{t}.webp").convert("RGB"), "f4"); q = gaussian_filter(np.abs(c - np.median(c[:16].reshape(-1, 3), 0)).sum(2), .8); v, n = label(q < 40); i = np.arange(1, n + 1); bo = np.isin(v, i[(sum_labels(np.ones_like(q), v, i) > 12) & (mean(q, v, i) < 27)])
    v, n = label(~bo); i = np.arange(1, n + 1); bo |= np.isin(v, i[sum_labels(np.ones_like(q), v, i) < 300]); g = c[..., 1]; ria = gaussian_filter(bo.astype('f4'), 2) > .04; c[..., 1] = np.where(ria, np.minimum(g, np.maximum(c[..., 0], c[..., 2]) + 2), g); a = np.clip(gaussian_filter((~bo).astype("f4"), 1.1) * 3 - 1.9, 0, 1); o = Image.fromarray(np.dstack([c, a * 255]).astype("uint8")); return o.crop(o.getchannel("A").getbbox()) if cat else o
co = lambda i, w: i.convert("RGBa").resize((round(w), round(i.height * w / i.width)), Image.LANCZOS).convert("RGBA")
if __name__ == "__main__":
    f, b, tf, tb = map(lay, ("fizzo", "dobu", "tau-fizzo", "tau-dobu")); k = Image.open(D.parent / "34-mo-dau/chan-dung-tikko-vui.png").convert("RGBA"); oru = mat("TA02").crop((LX, LY, LX + 240, LY + 184)); oru = oru.crop(oru.getbbox())
    o = Image.new("RGB", (1900, 1900), "#3A3350"); d = ImageDraw.Draw(o); dat = lambda i, x, y: o.paste(i, (round(x), round(y)), i)      # y: mép trên
    chu(d, 40, 34, "Fizzo, ông trùm tên lửa", 26, neo="lm"); chu(d, 770, 34, "Tikko, để so cùng chủng", 20, neo="lm"); chu(d, 1130, 34, "Dobu, vua chốt kèo", 26, neo="lm")
    q = co(f, 600); dat(q, 60, 770 - q.height); q = co(k, 270); dat(q, 770, 770 - q.height); q = co(b, 720); dat(q, 1130, 770 - q.height)
    q = co(tf, 880); dat(q, 30, 820); y1 = 820 + q.height; q = co(tb, 880); dat(q, 980, 820); y = max(y1, 820 + q.height) + 45
    chu(d, 40, y, "Cỡ máy tính, cạnh tàu Oru thường", 20, neo="lm"); chu(d, 1080, y, "Cỡ điện thoại", 20, neo="lm"); day = y + 215; x = 40
    for i, w in ((tf, 230), (tb, 230), (oru, 176), (f, 110), (b, 128)): q = co(i, w); dat(q, x, day - q.height); x += w + 26
    x = 1080
    for i, w in ((tf, 78), (tb, 78), (oru, 60), (f, 60), (b, 70)): q = co(i, w); dat(q, x, day - q.height); x += w + 22
    chu(d, 1580, y, "Phóng gấp đôi", 20, neo="lm"); x = 1580
    for i, w in ((f, 60), (b, 70)): q = co(i, w); q = q.resize((q.width * 2, q.height * 2), Image.NEAREST); dat(q, x, day - q.height); x += q.width + 10
    o.crop((0, 0, 1900, int(day) + 30)).save(D / "to-vip.png")
