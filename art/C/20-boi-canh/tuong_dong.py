"""ART-68: tường Shatterline ở mép đông map (ENV-33_a, b, chân 8 x 12 u) ghép từ tranh đã duyệt của VG6, VG7. Cụm 12 u nối đuôi nên bờ đá phải gối lên nhau. python -B -X utf8 tuong_dong.py xuat | commit "lời" """
import subprocess as sp, sys, json, numpy as np
from PIL import Image, ImageFilter
from than_that import A, D, G, commit
C = D / "vung/cat"; P = 108; W, H, UP = 1760, 1560, 640; DICH = np.array((66, 62, 84.))      # tối hơn thân tàu một bậc cho hợp khu Xa
def lay(t, u, lat=0): im = Image.open(C / f"{t}.png").convert("RGBA"); w = round(u * P); im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1, 60, 2)); return im.transpose(Image.FLIP_LEFT_RIGHT) if lat else im
def cum(mon):
    to = Image.new("RGBA", (W, H))
    for t, u, x, y, lat in mon:      # x, y (u trên màn) là tâm món so với tâm chân
        im = lay(t, u, lat); X, Y = round(W / 2 + x * P - im.width / 2), round(H - UP + y * P - im.height / 2); bong = Image.new("RGBA", to.size); bong.paste((14, 12, 30, 130), (X + 10, Y + 22), im.getchannel("A")); bong = np.asarray(bong.filter(ImageFilter.GaussianBlur(10))).copy(); bong[..., 3] = np.minimum(bong[..., 3], np.asarray(to)[..., 3]); to.alpha_composite(Image.fromarray(bong)); to.alpha_composite(im, (max(0, X), max(0, Y)), (max(0, -X), max(0, -Y)))
    a = np.asarray(to, np.float32).copy(); q = a[..., 3] > 200; m = np.median(a[q][:, :3], 0); a[..., :3] = np.clip((m + (a[..., :3] - m) * .85) * (DICH / m) ** .9, 0, 255); return Image.fromarray(np.uint8(a))
CUM = {"ENV-33_a": [("vg6-suon-da", 14.6, .2, -1.4, 0), ("vg7-nen-da", 14.8, 0, .5, 0), ("vg7-lop-ep", 8.4, 1.2, -1.3, 0)], "ENV-33_b": [("vg6-suon-da", 14.6, -.3, -1.2, 1), ("vg7-nen-da", 14.8, 0, .6, 1), ("vg7-ong-chong", 8.2, -1.4, -1.6, 0)]}
def xuat():
    f = A / "khai-bao-D1.json"; raw = f.read_text("utf8")
    for ten, mon in CUM.items():
        cum(mon).save(A / f"{ten}.webp", quality=80, method=6); i = raw.index(f'"{ten}": {{'); j = raw.index('"anchorUp": ', i) + 12; e = j
        while raw[e] in "0123456789.": e += 1
        raw = raw[:j] + str(UP) + raw[e:]
    json.loads(raw); f.write_bytes(raw.encode("utf8")); print(sp.run(["node", "tools/gop-anh.mjs"], cwd=G / "projects/game-moi", capture_output=True, text=True, encoding="utf8").stdout[-60:], [(A / f"{t}.webp").stat().st_size for t in CUM])
if __name__ == "__main__": xuat() if sys.argv[1] == "xuat" else commit(sys.argv[2], tuple(CUM), "khai-bao-D1.json", [f"{t}.webp" for t in CUM])
