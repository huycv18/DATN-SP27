"""Tách mỗi nhân vật thành bộ phận, mỗi bộ phận có lớp Nét và lớp Màu, ghép thành the-novent-nhan-vat-nhap.psd.
Chạy: python -X utf8 -I tach_lop.py [TÊN ...]   (có tên thì chỉ ra ảnh soi, không ghép PSD)
Sau đó chạy tao_artboard.jsx trong Photoshop để đổi từng nhóm thành artboard.
"""
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import cv2
import numpy as np
from PIL import Image
from scipy import ndimage
from skimage.segmentation import watershed

sys.dont_write_bytecode = True
O = Path(__file__).resolve().parent
C = O.parent
sys.path[:0] = [str(O), str(C / "nguoi/chinh")]
from bo_phan import DS  # noqa: E402

K = 2  # phóng đôi để nét mịn hơn khi sửa trong Photoshop
LAN = 26 * K  # màu của mảnh phía sau lấn xuống dưới mảnh phía trước chừng này điểm ảnh
KHE = 240


def nap(ten):
    """Hình đã tách nền, đúng màu bản chốt, cỡ như ảnh gốc."""
    import ghep_v4 as v4
    gx, v2 = v4.gx, v4.v2
    tep, khung, so, _ = DS[ten]
    goc = Image.open(C / tep).convert("RGB")
    if khung:
        goc = goc.crop(khung)
    im = gx.tach(goc)
    if ten == "INGRID":
        im = gx.dong(im, gx.HANG["ingrid"][3])
    im = v2.va_lo(im, goc)
    if so:
        a = im.getchannel("A")
        nen = im.convert("RGB")
        gx.so_buong(nen, *so)
        im = nen.convert("RGBA")
        im.putalpha(a)
    return im


def tron(k):
    return cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * k + 1, 2 * k + 1))


def lan_mau(rgb, co, vung):
    """Tô vung bằng màu quanh nó: trung bình có trọng số của điểm sạch, chỗ xa thì lấy điểm gần nhất."""
    _, (i, j) = ndimage.distance_transform_edt(~co, return_indices=True)
    gan = cv2.GaussianBlur(rgb[i, j], (0, 0), 3 * K)
    w = cv2.GaussianBlur(co.astype("float32"), (0, 0), 2.5 * K)[..., None]
    tb = cv2.GaussianBlur(rgb * co[..., None].astype("float32"), (0, 0), 2.5 * K) / np.maximum(w, 1e-4)
    q = np.clip(w / .08, 0, 1)
    return np.where(co[..., None], rgb, tb * q + gan * (1 - q)) * vung[..., None]


def bo_vun(m, nho):
    n, _ = ndimage.label(m)
    return m & (np.bincount(n.ravel())[n] > nho)


def tach(ten):
    im = nap(ten)
    im = im.resize((im.width * K, im.height * K), Image.LANCZOS)
    a = np.asarray(im).astype("float32")
    rgb, duc = a[..., :3], a[..., 3] / 255
    hinh = duc > .5
    # nét: chỗ tối hơn hẳn mảng quanh nó, tính theo tỉ lệ để bắt được cả nét trên vải tối
    nen = lan_mau(rgb, ndimage.binary_erosion(hinh, iterations=K), np.ones_like(hinh))
    y = cv2.GaussianBlur(np.where(hinh[..., None], rgb, nen) @ np.float32([.299, .587, .114]), (0, 0), .5 * K)
    sang = np.where(hinh, y, 235)
    dong = cv2.morphologyEx(sang, cv2.MORPH_CLOSE, tron(4 * K))
    ti = np.clip((dong - y) / np.maximum(dong - 12, 14), 0, 1)
    dam, nhat = ti > .30, ti > .13
    nhan, n = ndimage.label(nhat & hinh, np.ones((3, 3)))
    la_net = np.isin(nhan, np.unique(nhan[dam & (nhan > 0)])) & (nhan > 0)
    co = np.bincount(nhan.ravel())
    la_net &= co[nhan] > 8 * K * K
    # vùng bộ phận
    ds = DS[ten][3]
    tt = list(dict.fromkeys(t for t, _ in ds))
    tho = np.zeros(hinh.shape, "int32")
    for t, p in reversed(ds):
        cv2.fillPoly(tho, [np.int32(p) * K], tt.index(t) + 1)
    tho[~hinh] = 0
    # nơi không có nét thì cắt theo chỗ đổi màu, không đổi màu nữa thì theo đường khoanh
    em = cv2.GaussianBlur(np.where(hinh[..., None], rgb, nen), (0, 0), K)
    doi = np.sqrt(sum(cv2.Sobel(em, cv2.CV_32F, *h, ksize=3).max(2) ** 2 for h in ((1, 0), (0, 1)))) / 8
    vach = np.zeros_like(hinh)
    vach[1:] |= tho[1:] != tho[:-1]
    vach[:, 1:] |= tho[:, 1:] != tho[:, :-1]
    xa = ndimage.distance_transform_edt(~vach)
    cao = np.maximum.reduce([ti, np.clip(doi / 45, 0, .8), .16 * np.exp(-(xa / (2 * K)) ** 2)]).astype("float32")
    moc = np.zeros_like(tho)
    for i in range(1, len(tt) + 1):
        nh, m = ndimage.label(tho == i)
        for v, o in enumerate(ndimage.find_objects(nh), 1):
            d = cv2.distanceTransform(np.pad((nh[o] == v).astype("uint8"), 1), cv2.DIST_L2, 5)[1:-1, 1:-1]
            if d.max() > 3 * K:
                moc[o][d > min(9 * K, .45 * d.max())] = i
    lop = watershed(cv2.GaussianBlur(cao, (0, 0), .6 * K), moc, mask=hinh)
    trang = hinh & ~cv2.dilate(la_net.astype("uint8"), tron(K)).astype(bool)
    sach = bo_vun(trang, 12 * K * K)
    trong = sach & (cv2.distanceTransform(hinh.astype("uint8"), cv2.DIST_L2, 5) > 5 * K)  # viền sát mép hay lẫn màu nền
    sach &= trong | (ndimage.distance_transform_edt(~trong) > 9 * K)
    rong_net = cv2.dilate(la_net.astype("uint8"), tron(2 * K)).astype(bool) & hinh
    # nửa ngoài của viền ngoài theo bộ phận nằm ngay phía trong, không để mảnh kế bên chảy dọc viền
    _, (i, j) = ndimage.distance_transform_edt(~(sach & (lop > 0)), return_indices=True)
    ria = hinh & ~sach & (cv2.distanceTransform(hinh.astype("uint8"), cv2.DIST_L2, 5) < 5 * K)
    if "Vòng gai" in tt:  # vòng mảnh hơn cả viền, giữ nguyên như đã cắt
        ria &= lop != tt.index("Vòng gai") + 1
    lop = np.where(ria, lop[i, j], lop)
    # nét ở ranh giới thuộc mảnh đứng trước
    r = np.where(lop > 0, lop, 999)
    truoc = ndimage.minimum_filter(r, footprint=tron(4 * K))
    chu = np.where(la_net & hinh, np.minimum(truoc, r), lop)
    k_net = np.percentile(rgb[la_net & (duc > .95)], 12, axis=0).astype("float32")
    kiem = np.zeros_like(rgb)
    kiem[:] = 230
    ra = {}
    for i in range(len(tt), 0, -1):  # sau ra trước
        if not (chu == i).any():
            print(ten, "TRỐNG:", tt[i - 1])
            continue
        yy, xx = np.nonzero(chu == i)
        o = np.s_[max(yy.min() - 2 * LAN, 0):yy.max() + 2 * LAN, max(xx.min() - 2 * LAN, 0):xx.max() + 2 * LAN]  # chỉ tính quanh mảnh cho nhanh
        c, l, d, g = chu[o], lop[o], duc[o], rgb[o]
        goc = c == i
        co = (l == i) & sach[o]
        if co.sum() < 30:
            co = (l == i) & trang[o]
        if co.sum() < 30:
            co = (l == i) & hinh[o]
        duoi = cv2.dilate(goc.astype("uint8"), tron(LAN)).astype(bool) & (c > 0) & (c < i)
        day = goc | duoi
        f = lan_mau(g, co, day)
        kd = f - k_net
        al = np.clip(((f - g) * kd).sum(2) / np.maximum((kd ** 2).sum(2), 60), 0, 1) * (rong_net[o] & goc)
        giu = goc & (~rong_net[o] | (np.abs(f * (1 - al[..., None]) + k_net * al[..., None] - g).max(2) > 28))  # nét không tả nổi thì giữ màu gốc
        f[giu] = g[giu]
        al[giu] = 0
        mau = np.dstack([f, np.where(duoi, 1, d) * day * 255]).clip(0, 255).round().astype("uint8")
        net = np.dstack([np.broadcast_to(k_net, g.shape), al * goc * d * 255]).round().astype("uint8")
        ra[tt[i - 1]] = (net, mau, o)
        for m in (mau, net):
            w = m[..., 3:] / 255
            kiem[o] = kiem[o] * (1 - w) + m[..., :3] * w
    that = rgb * duc[..., None] + 230 * (1 - duc[..., None])
    sai = np.abs(kiem - that).max(2)
    print(f"{ten}: {len(ra)} bộ phận, lệch so với gốc trung bình {sai[hinh].mean():.1f}, trên 40 mức {100 * (sai[hinh] > 40).mean():.2f}%")
    return im, lop, ra, kiem, that, [tt[i] for i in range(len(tt)) if tt[i] in ra]


def soi(ten, kq, d):
    """Ảnh soi: tô màu vùng, chỉ nét, chỉ màu, ghép lại."""
    im, lop, ra, kiem, that, tt = kq
    rng = np.random.default_rng(3)
    bang = np.r_[[[230] * 3], rng.integers(40, 245, (60, 3))]
    vung = (.55 * bang[lop] + .45 * that).astype("uint8")
    net, mau = np.full_like(that, 255), np.full_like(that, 230)
    for t in reversed(tt):
        n, m, o = ra[t]
        for to, l in ((net, n), (mau, m)):
            w = l[..., 3:] / 255
            to[o] = to[o] * (1 - w) + l[..., :3] * w
    o = np.concatenate([vung, net, mau, kiem], 1).clip(0, 255).astype("uint8")
    Image.fromarray(o).resize((o.shape[1] // 3, o.shape[0] // 3), Image.LANCZOS).save(d / f"soi-{ten}.png")


def ghep(kq):
    from psd_tools import PSDImage
    from psd_tools.constants import Compression
    cao, tong = max(k[0].height for k in kq.values()), sum(k[0].width + KHE for k in kq.values()) - KHE
    psd = PSDImage.new("RGBA", (tong, cao), color=255)  # RGBA để lớp trong suốt thật, RGB thì thư viện đổi thành mask

    def nhom(cha, ten):
        g = cha.create_group(name="nhom")
        g.name = ten  # đặt tên sau khi tạo mới ghi được tiếng Việt
        return g

    def lop(cha, im, ten, x, y, hien=True):
        l = cha.create_pixel_layer(im, name="lop", left=x, top=y, compression=Compression.ZIP)
        l.name, l.visible = ten, hien

    x = 0
    for ten, (im, _, ra, _, _, tt) in kq.items():
        g = nhom(psd, ten)
        lop(g, Image.new("RGBA", im.size, (232, 232, 232, 255)), "Nền", x, 0)
        o = im.getbbox(alpha_only=True)
        lop(g, im.crop(o), "Hình gốc (ẩn, để đối chiếu)", x + o[0], o[1], False)
        for t in reversed(tt):
            con = nhom(g, t)
            for l, lten in ((ra[t][1], "Màu"), (ra[t][0], "Nét")):
                m, (oy, ox) = Image.fromarray(l, "RGBA"), ra[t][2]
                if o := m.getbbox(alpha_only=True):
                    lop(con, m.crop(o), f"{lten} - {t}", x + ox.start + o[0], oy.start + o[1])
        x += im.width + KHE
    psd._update_preview = lambda: None  # dựng ảnh xem trước rất chậm, Photoshop tự dựng lại khi lưu
    psd.save(O / "the-novent-nhan-vat-nhap.psd")


if __name__ == "__main__":
    d = Path(sys.argv[1])
    ten = sys.argv[2:] or list(DS)
    with ProcessPoolExecutor(3) as p:
        kq = dict(zip(ten, p.map(tach, ten)))
    for t in ten:
        soi(t, kq[t], d)
    if len(ten) == len(DS):
        ghep(kq)
