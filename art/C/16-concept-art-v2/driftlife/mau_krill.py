"""Đổi thân Sting Krill sang tím hồng sáng để tách khỏi nền tím. Chạy từ art/."""
import numpy as np
from PIL import Image


def sang(im, dh=8, ks=.76, gamma=.60):
    """im RGBA. Chỉ chạm pixel tím bão hòa: hue +dh (thang 255), giảm bão hòa, nâng sáng. Nét mực và cánh giữ nguyên."""
    h, s, v = [np.array(c, np.float32) for c in im.convert("RGB").convert("HSV").split()]
    m = np.clip((s - 95) / 40, 0, 1) * np.clip((v - 60) / 50, 0, 1) * ((h > 175) & (h < 225))
    h2, s2, v2 = h + dh, s * ks, 255 * (v / 255) ** gamma
    out = [np.clip(a + (b - a) * m, 0, 255).astype(np.uint8) for a, b in ((h, h2), (s, s2), (v, v2))]
    r = Image.merge("HSV", [Image.fromarray(c) for c in out]).convert("RGBA")
    r.putalpha(im.getchannel("A"))
    return r


if __name__ == "__main__":
    Image_in = Image.open("C/15-style-citizen-sleeper/quai/sting-krill.png").convert("RGBA")
    sang(Image_in).save("C/16-concept-art-v2/driftlife/sting-krill-sang.png")
