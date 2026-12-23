"""Ảnh gen trong goc/ -> PNG nền trong từng món. python -I xu_ly.py
Icon K19: canvas 512, cạnh dài 448 (chừa 32 px mỗi mép). Vật K04: canvas 1024, cạnh dài 940."""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools"))
from asset_gate import bleed  # noqa: E402

sys.stdout.reconfigure(encoding="utf8")
H = Path(__file__).resolve().parent

# lượt gen -> (cột, hàng, tên file theo thứ tự đọc)
BAN = {
    "icon-a": (3, 2, ["res101_manh_vo", "res104_bo_mach", "com103_thoi_sat", "com105_nuoc", "cgo101_hang_phe_lieu", "cgo113_hang_nuoc"]),
    "icon-b": (3, 2, ["smp111_mau_chet", "liv111_mau_song", "smp191_hach", "con101_binh_oxy", "bng101_buong_ngu", "bpr111_blueprint"]),
    "truyen": (2, 2, ["sty101_nhat_ky", "sty102_loi_dan_duong", "sty111_ban_tin", "sty601_the_ten"]),
    "beacon": (1, 1, ["recall_beacon"]),
}


def tach_luoi(im, cot, hang):
    """Gom mảng liền theo ô lưới chứa tâm của nó, bỏ đốm rác."""
    a = np.array(im.convert("RGBA"))
    a[..., 3][a[..., 3] < 16] = 0
    nhan, n = ndimage.label(a[..., 3] > 0, structure=np.ones((3, 3)))
    ids = range(1, n + 1)
    co = ndimage.sum_labels(np.ones(nhan.shape), nhan, ids)
    tam = ndimage.center_of_mass(a[..., 3] > 0, nhan, ids)
    o = [[] for _ in range(cot * hang)]
    for i, (s, (y, x)) in enumerate(zip(co, tam), 1):
        if s >= 150:
            o[min(int(y * hang / a.shape[0]), hang - 1) * cot + min(int(x * cot / a.shape[1]), cot - 1)].append(i)
    assert all(o), f"ô trống: {[len(x) for x in o]}"
    for chon in o:
        b = a.copy()
        b[..., 3][~np.isin(nhan, chon)] = 0
        yield Image.fromarray(b)


def luu(im, ten, canh, dai):
    if ten == "gp_recall_beacon":
        q = np.array(im)
        q[..., 3][(q[..., 3] < 160) & (q[..., :3].mean(-1) > 150)] = 0  # quầng trắng mờ quanh đèn
        im = Image.fromarray(q)
    im = im.crop(im.getbbox(alpha_only=True))
    k = dai / max(im.size)
    im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    nen = Image.new("RGBA", (canh, canh))
    nen.paste(im, ((canh - im.width) // 2, (canh - im.height) // 2))
    a = np.array(nen)
    al = a[..., 3]
    al[al < 16] = 0
    al[al >= 240] = 255
    a[..., :3][al == 0] = np.rint(bleed(a[..., :3], al, 4)[al == 0])
    Image.fromarray(a).save(H / f"{ten}.png", optimize=True)


def ve_lai_blueprint():
    """Ảnh gen vẽ nhầm Mining Drill lên bản vẽ BPR-111: tô lại nền xanh, vẽ nét trắng rút từ Stasis Gun đợt 1."""
    # shortcut: hộp tọa độ đo trên ảnh icon-b-v1, sinh lại lượt đó thì phải đo lại
    a = np.array(Image.open(H / "ic_bpr111_blueprint.png").convert("RGBA"))
    x0, y0, x1, y1 = 156, 136, 402, 350
    o = a[y0:y1, x0:x1, :3]
    vung = Image.new("L", a.shape[1::-1])  # đa giác ôm hình khoan, tránh cuộn giấy và viền đứt
    ImageDraw.Draw(vung).polygon([(160, 262), (235, 150), (266, 138), (345, 137), (392, 148), (398, 250), (384, 335), (292, 342), (250, 312), (162, 302)], fill=1)
    net = ndimage.binary_dilation(o.mean(-1) > 138, iterations=3) & (np.array(vung)[y0:y1, x0:x1] > 0)
    gan = ndimage.distance_transform_edt(net, return_distances=False, return_indices=True)
    o[net] = ndimage.median_filter(o[gan[0], gan[1]], size=(7, 7, 1))[net]

    g = np.array(Image.open(H.parent / "trang-bi" / "gp_stasis_gun.png").convert("RGBA"))
    muc = (g[..., 3] > 200) & (g[..., :3].mean(-1) < 92)
    than = g[..., 3] > 128
    muc |= than & ~ndimage.binary_erosion(than, iterations=4)  # viền ngoài
    nhan, n = ndimage.label(muc, structure=np.ones((3, 3)))
    muc &= np.bincount(nhan.ravel())[nhan] > 500  # bỏ ốc, đường khâu, dấu x
    ys, xs = np.nonzero(muc)
    muc = muc[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    k = min(224 / muc.shape[1], 188 / muc.shape[0])
    day = ndimage.maximum_filter(np.pad(muc, 16).astype(np.uint8) * 255, size=round(2.2 / k))
    moi = Image.fromarray(day).resize((round(day.shape[1] * k), round(day.shape[0] * k)), Image.LANCZOS)
    lop = Image.fromarray(a)
    trang = Image.new("RGBA", moi.size, "#F3EFE6")
    trang.putalpha(moi)
    lop.alpha_composite(trang, ((x0 + x1 - moi.width) // 2, (y0 + y1 - moi.height) // 2))
    lop.save(H / "ic_bpr111_blueprint.png", optimize=True)


for luot, (cot, hang, ten) in BAN.items():
    nguon = H / "goc" / f"{luot}-v1-1.png"
    if not nguon.exists():
        print("chưa có", nguon.name)
        continue
    im = Image.open(nguon)
    assert im.mode == "RGBA" and im.getextrema()[3][0] == 0, f"{nguon.name}: nền không trong"
    for t, b in zip(ten, tach_luoi(im, cot, hang), strict=True):
        if luot.startswith("icon"):
            luu(b, f"ic_{t}", 512, 448)
        else:
            luu(b, f"gp_{t}", 1024, 940)
    print("xong", luot)
    if luot == "icon-b":
        ve_lai_blueprint()
