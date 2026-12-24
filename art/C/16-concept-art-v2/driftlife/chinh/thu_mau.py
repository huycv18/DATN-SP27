"""Thử hai sắc xanh tím cho phóng điện ở cỡ thật: tương phản với trời tối và ống tím, khoảng cách màu tới thứ dễ lẫn."""
import numpy as np
from PIL import Image

import dang_v2 as V

DL = V.DL


def lab(rgb):
    c = np.array(rgb, float) / 255
    c = np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
    x = c @ np.array([[.4124, .2126, .0193], [.3576, .7152, .1192], [.1805, .0722, .9505]]) / (.9505, 1, 1.089)
    f = np.where(x > .008856, np.cbrt(x), 7.787 * x + 16 / 116)
    return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)


def sang(rgb):
    c = np.array(rgb, float) / 255
    c = np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
    return float(np.median(c @ [.2126, .7152, .0722]))


def ti(a, b):
    a, b = sang(a), sang(b)
    return (max(a, b) + .05) / (min(a, b) + .05)


nen = Image.open(DL.ART / "C/15-style-citizen-sleeper/map/07-xac-lon-1920.png").convert("RGB").crop((40, 640, 1880, 876))
px = np.array(nen).reshape(-1, 3).astype(int)
TROI = np.median(px[(px[:, 2] < 75) & (px[:, 0] < 40)], 0)
ONG = np.median(px[(px[:, 2] > 150) & (px[:, 0] > 60) & (px[:, 0] < 125) & (px[:, 1] < 80)], 0)
NEN_ = {"trời tối": TROI, "ống tím": ONG}
DE_LAN = {"vòng tê liệt": (183, 168, 224), "luồng bắt": (92, 146, 255), "ống tím": ONG}
print("nền", {k: "#%02X%02X%02X" % tuple(v.astype(int)) for k, v in NEN_.items()})
for mau in ("#8070FF", "#B066FF"):
    im, canh = V.dang(mau)["arc-eel-bao-phong-dien"]
    nho = np.array(DL.co(im, round(canh)))
    than = nho[..., :3][(nho[..., 3] > 160)]
    a = V.hsv(Image.fromarray(nho)).reshape(-1, 3)
    vung = nho[..., :3].reshape(-1, 3)[(nho[..., 3].ravel() > 160) & (a[:, 0] > 165) & (a[:, 0] < 205) & (a[:, 1] > 110) & (a[:, 2] > 170)]
    rgb = [int(mau[i:i + 2], 16) for i in (1, 3, 5)]
    print(mau, "vòng và tia:", {k: round(ti([rgb], [v]), 1) for k, v in NEN_.items()},
          "| thân:", {k: round(ti(than, [v]), 1) for k, v in NEN_.items()},
          "| mảng màu trên thân:", {k: round(ti(vung, [v]), 1) for k, v in NEN_.items()},
          "| khoảng cách Lab:", {k: round(float(np.linalg.norm(lab(rgb) - lab(v)))) for k, v in DE_LAN.items()})
