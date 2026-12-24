"""ART-58: thu đồ đạc trong tranh phòng về đúng tỉ lệ với người. Tách món ra lớp rời, vá sàn chỗ cũ kể cả bóng, đặt lại bóng theo cỡ mới. Không sinh ảnh."""
import numpy as np
from scipy.ndimage import binary_dilation, binary_opening, gaussian_filter, grey_dilation
from PIL import Image, ImageDraw

MUC, S = (29, 32, 69), 83      # S: px mỗi u trên màn game


def mat(co, q, g):
    m = Image.new("L", co); ImageDraw.Draw(m).polygon([(x * g, y * g) for x, y in q], fill=255); return np.asarray(m) > 127


def chep(a, sach, ban, zone, d, g, sang=40):
    """Lấp vùng zone bằng mảng cách d px, chỉnh sáng theo vành quanh zone, chỉ tính điểm lệch dưới `sang`, 0 là không chỉnh. ban: chỗ còn đồ, không lấy màu ở đó."""
    dx, dy = (round(c) for c in d); n = np.roll(sach, (-dy, -dx), (0, 1)); assert not (np.roll(ban, (-dy, -dx), (0, 1)) & zone).any(), "chỗ chép có đồ"
    if sang:
        vanh = binary_dilation(zone, iterations=round(9 * g)) & ~ban & (np.abs(a - n).max(2) < sang); w = gaussian_filter(vanh.astype(float), 22 * g) + 1e-6; n = n + np.stack([gaussian_filter((a - n)[..., i] * vanh, 22 * g) / w for i in range(3)], 2)
    m = gaussian_filter(zone.astype(float), 1.2 * g)[..., None]; return sach * (1 - m) + n * m


def thu(im, P, g, u, mon, sach=None, ram=None):
    """im: tranh đã phóng g lần so với hệ px của P, u px mỗi đơn vị trên tranh đã phóng.
    mon: tên -> ve (đường bao món), bong (đường bao bóng), f (hệ số thu), neo (điểm chạm sàn, px của P), toi (chỗ đặt mới trên map), chep (dời theo map để lấy sàn sạch). sach: tranh đã dọn sẵn, không có thì dọn theo chep. ram: vùng đã nằm trong bóng vách, không chồng thêm bóng.
    Trả tranh đã dọn kèm bóng mới, và tên -> (hình, px mỗi u, điểm neo trên hình)."""
    a = np.asarray(im.convert("RGB")).astype(float); don, ra, co = sach is None, {}, im.size; sach = a.copy() if don else sach; O = np.array(P(0, 0)); do = lambda x, z: (np.array(P(x, z)) - O) * g
    xoa = {t: binary_dilation(mat(co, v["ve"], g) | mat(co, v["bong"], g), iterations=round(3 * g)) for t, v in mon.items()}; ban = np.any(list(xoa.values()), 0)
    for t, v in mon.items() if don else (): sach = chep(a, sach, ban, xoa[t], do(*v["chep"]), g)      # chép từ chỗ cách nguyên lần ô lưới
    moi = sach.copy(); L = a.mean(2) / sach.mean(2).clip(1)
    for t, v in mon.items():
        ve, f = mat(co, v["ve"], g), v["f"]; nx, ny = v["neo"][0] * g, v["neo"][1] * g; ox, oy = (c * g for c in P(*v["toi"]))
        bong = mat(co, v["bong"], g) & ~binary_dilation(ve, iterations=2); dam = bong & (L < .88); k = np.median(a[dam] / sach[dam].clip(1), 0) if dam.sum() > 50 else np.array((.8, .82, .9))      # màu bóng theo từng kênh, bóng trong tranh ngả xanh
        ve_ = binary_dilation(ve, iterations=round(2 * g)); nen = a.mean(2) > .55 * np.median(sach.mean(2)[ve]); ngoai = binary_dilation(~ve_, iterations=round(v.get("got", 8) * g), mask=~ve_ | nen); ngoai = ~binary_opening(~ngoai, iterations=round(1.5 * g)); m = gaussian_filter((~ngoai).astype(float), .3 * g)      # gọt sàn, vách lọt trong đường bao, tới nét mực thì dừng
        ys, xs = np.nonzero(~ngoai); x0, y0, x1, y1 = xs.min() - 12, ys.min() - 12, xs.max() + 13, ys.max() + 13; h = Image.fromarray(np.dstack([a, m * 255])[y0:y1, x0:x1].clip(0, 255).astype("uint8"))
        r = min(1, 1.6 * S * f / u); h = h.resize((round(h.width * r), round(h.height * r)), Image.LANCZOS); pu = u * r / f
        al = np.asarray(h.getchannel("A")) / 255.; vien = Image.new("RGBA", h.size, MUC + (255,)); vien.putalpha(Image.fromarray((np.clip(gaussian_filter(grey_dilation(al, size=2 * round(pu / S * .8) + 1), .5), 0, 1) * 255).astype("uint8"))); vien.alpha_composite(h)      # viền mực dày thêm khoảng 0,8 px trên màn, vì nét cũ mảnh đi khi thu
        ra[t] = vien, pu, ((nx - x0) * r, (ny - y0) * r)
        q = np.where(bong, np.clip((1 - L) / (1 - k.mean()), 0, 1), 0); q[q < .25] = 0; q = np.where(ve, grey_dilation(q, size=round(9 * g)), q)
        q = Image.fromarray((q * 255).astype("uint8")).transform(co, Image.AFFINE, (1 / f, 0, nx - ox / f, 0, 1 / f, ny - oy / f), Image.BICUBIC); q = np.asarray(q) * (1 if ram is None else ~ram); moi *= 1 - gaussian_filter(q.astype(float) / 255, .5 * g)[..., None] * (1 - k)
    return Image.fromarray(moi.clip(0, 255).astype("uint8")), ra
