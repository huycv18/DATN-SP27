import numpy as np
from PIL import Image
from scipy import ndimage as nd
def cat(f):
    """Tách món trên nền xanh phẳng, khử ánh xanh ở mép."""
    a = np.asarray(Image.open(f).convert("RGB"), np.float32).copy(); x = a[..., 1] - np.maximum(a[..., 0], a[..., 2]); al = 1 - np.clip((x - 12) / 70, 0, 1); a[..., 1] = np.minimum(a[..., 1], np.maximum(a[..., 0], a[..., 2])); m = nd.binary_opening(al > .5, iterations=1); al *= nd.binary_dilation(m, iterations=2); return Image.fromarray(np.uint8(np.dstack([a, al * 255])))
