"""ART-68: vỏ ngoài Station Cinder từ gpt/cinder-ngoai/cua-01, than-01. Giữ đúng khổ, mốc của ENV-18, ENV-19. python -B -X utf8 cinder_ngoai.py xuat | commit "lời"  (đang giữ khóa xuất)"""
import json, subprocess as sp, sys, numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd
from cat_xanh_nhe import cat
import khop_khung as KH
from than_that import A, D, G, commit
B = A / "tam-concept/A"; KBF = "tam-concept/A/khai-bao-A.json"
# hình: (tờ, khung trên tờ 1920 x 1080, nhân cỡ so với hình cũ)
VE = {"ENV-18_v4": ("cua", (303, -17, 1314, 984), 1.5), "ENV-18_v2": ("than", (318, 34, 1315, 983), 2)}
def to(t):
    f = D / f"gpt/cinder-ngoai/{t}-01.png"; im = cat(f); _, M, e = KH.khop(f, D / f"gpt/cinder-ngoai/{t}-dan.png"); print(t, f"lệch 90% dưới {np.percentile(e, 90):.1f} px"); s = im.width / 1920; return im, M, s
def diu(im):
    """Vỏ phóng lớn nên nét dày và gắt: hạ sáng 18%, nén tương phản, nét xanh đậm về màu mực chung và mảnh lại một điểm ảnh mỗi bên. Ánh cửa giữ nguyên."""
    a = np.asarray(im, np.float32).copy(); v = a[..., :3]; al = a[..., 3] > 128; L = v.mean(2); cua = nd.gaussian_filter(nd.binary_dilation(nd.binary_opening((v[..., 0] > 205) & (v[..., 0] - v[..., 2] > 40) & (L > 165), iterations=4), iterations=14).astype(np.float32), 5)[..., None]
    day = np.dstack([nd.grey_dilation(v[..., i], size=3) for i in range(3)]); net = np.clip((62 - L) / 22, 0, 1)[..., None]; q = v * (1 - .55 * net) + day * .55 * net; L2 = q.mean(2, keepdims=True); q = q * (1 - net * .7) + (np.array((30, 26, 50)) + L2 * .35) * net * .7; m = np.median(q[al], 0); q = (m + (q - m) * .78) * .82; a[..., :3] = np.clip(q * (1 - cua) + v * cua, 0, 255); return Image.fromarray(np.uint8(a))
def cat_khung(im, M, s, b, co):
    # điểm khung ra -> tờ 1920 -> tranh gốc (M đưa về khung hình dẫn), lấy thẳng từ tranh gốc cho khỏi mờ hai lần
    k = b[2] / co[0]; P = M @ np.array([[k, 0, b[0]], [0, k, b[1]], [0, 0, 1]]) * s; a = np.asarray(im, np.float32).copy(); al = a[..., 3:] / 255; a[..., :3] *= al; v = np.dstack([np.asarray(Image.fromarray(a[..., i]).transform(co, Image.AFFINE, tuple(P.ravel()), Image.BICUBIC)) for i in range(4)]); al = np.clip(v[..., 3:], 1e-3, 255); q = np.clip(v[..., :3] / al * 255, 0, 255); r = Image.fromarray(np.uint8(q)).filter(ImageFilter.UnsharpMask(1.2, 80, 2)); r = r.convert("RGBA"); r.putalpha(Image.fromarray(np.uint8(np.clip(v[..., 3], 0, 255)))); return r
def xuat():
    f = A / KBF; raw = f.read_text("utf8"); kb = json.loads(raw)["images"]
    def sua(k, truong, gt):
        nonlocal raw; i = raw.index(f'"{k}": {{'); j = raw.index(f'"{truong}": ', i) + len(truong) + 4; e = j
        while raw[e] in "0123456789.": e += 1
        raw = raw[:j] + str(gt) + raw[e:]
    ds = {t: to(t) for t in ("cua", "than")}
    for t in ds:      # hạ về gần tông thân tàu quanh đó, giữ sáng hơn một bậc vì đây là mốc nhìn
        a = np.asarray(ds[t][0], np.float32).copy(); q = a[..., 3] > 200; a[..., :3] *= (np.array((126, 114, 140)) / np.median(a[q][:, :3], 0)) ** .85; ds[t] = (Image.fromarray(np.uint8(np.clip(a, 0, 255))), *ds[t][1:])
    for ten, (t, b, n) in VE.items():
        cu = Image.open(D / f"be-mat/cu-{ten}.webp"); im = diu(cat_khung(*ds[t], b, (round(cu.width * n), round(cu.height * n)))); im.save(B / f"{ten}.webp", quality=80, method=6)
        if kb[ten]["pxPerU"] in (33, 66) and (t, kb[ten]["pxPerU"]) in (("cua", 66), ("than", 33)): sua(ten, "pxPerU", round(kb[ten]["pxPerU"] * n)); sua(ten, "anchorUp", round(kb[ten]["anchorUp"] * n, 1))
    # khung cửa vẽ đè lên thân: cắt đúng chỗ đó từ cùng tờ, trong bóng dáng cũ nên hai hình liền nhau
    cu = Image.open(D / "be-mat/cu-ENV-19_a.webp").convert("RGBA"); im = diu(cat_khung(*ds["cua"], (1045, 504, 339, 335), (round(cu.width * 1.5), round(cu.height * 1.5)))); m = nd.binary_dilation(np.asarray(cu.getchannel("A").resize(im.size)) > 90, iterations=3); im.putalpha(Image.fromarray(np.uint8(np.minimum(np.asarray(im.getchannel("A")), m * 255.)))); im.save(B / "ENV-19_a.webp", quality=84, method=6)
    if kb["ENV-19_a"]["pxPerU"] == 66: sua("ENV-19_a", "pxPerU", 99); sua("ENV-19_a", "anchorUp", 147)
    nen = np.asarray(Image.open(D / "be-mat/than-top.png").convert("RGB"), np.float32); nen = nen / nen.mean((0, 1))
    for i, ten in enumerate(("ENV-18_v1", "ENV-18_v3", "ENV-18_v5", "ENV-18_v6")):      # bốn khối nhỏ: giữ khối cũ, nhuộm về cùng tông, thêm khe tấm
        o = Image.open(D / f"be-mat/cu-{ten}.webp").convert("RGBA"); o = o.resize((o.width * 2, o.height * 2), Image.LANCZOS); a = np.asarray(o, np.float32).copy(); L = a[..., :3].mean(2, keepdims=True); x = 120 + 230 * i; v = np.asarray(Image.fromarray(np.uint8(np.clip(nen * 128, 0, 255))).crop((x, 420, x + o.width, 420 + o.height)), np.float32) / 128; a[..., :3] = np.clip(L * np.array((.5, .45, .56)) * (.35 + .65 * v), 0, 255); Image.fromarray(np.uint8(a)).save(B / f"{ten}.webp", quality=84, method=6)
        if kb[ten]["pxPerU"] == 33: sua(ten, "pxPerU", 66); sua(ten, "anchorUp", round(kb[ten]["anchorUp"] * 2, 1))
    json.loads(raw); f.write_bytes(raw.encode("utf8")); print(sp.run(["node", "tools/gop-anh.mjs"], cwd=G / "projects/game-moi", capture_output=True, text=True, encoding="utf8").stdout[-60:])
KHOA = ("ENV-18_v1", "ENV-18_v2", "ENV-18_v3", "ENV-18_v4", "ENV-18_v5", "ENV-18_v6", "ENV-19_a")
if __name__ == "__main__":
    if sys.argv[1] == "xuat": xuat()
    if sys.argv[1] == "commit": commit(sys.argv[2], KHOA, KBF, [f"tam-concept/A/{k}.webp" for k in KHOA])
