# Làm mỏng nét viền chàm của ảnh concept: phóng 3 lần, giữ lõi giữa mỗi nét, mép thay bằng màu kề bên, thu nhỏ lại.
import sys
from PIL import Image; import numpy as np
from scipy import ndimage as nd
src, dst, keep = sys.argv[1], sys.argv[2], float(sys.argv[3])
im = Image.open(src).convert('RGB'); w, h = im.size; K = 3
a = np.asarray(im.resize((w*K, h*K), Image.LANCZOS)).astype(int)
R, G, B = a[..., 0], a[..., 1], a[..., 2]
bg = (abs(R - 30) < 6) & (abs(G - 13) < 5) & (abs(B - 93) < 6)
dark = (R < 60) & (G < 40) & (B < 90) & (B > R + 20) & ~bg      # nét chàm, không lấy đen thuần của ô tô đen
ink = nd.binary_opening(dark, iterations=1)                      # bỏ hạt lẻ
d, idx = nd.distance_transform_edt(ink, return_indices=True)
W = nd.maximum_filter(d, size=21*K)                              # nửa bề rộng nét tại chỗ đó
line = ink & (W <= 9*K)                                          # chỉ đụng tới nét, bỏ qua mảng tối lớn
strip = line & (d <= W * (1 - keep))
# vùng viền chuyển màu sát nét cũng thay theo để không còn quầng
halo = nd.binary_dilation(ink, iterations=K) & ~ink & dark
strip |= halo & nd.binary_dilation(strip, iterations=K)
_, idx2 = nd.distance_transform_edt(ink | halo, return_indices=True)
out = a.copy()
out[strip] = a[idx2[0][strip], idx2[1][strip]]
assert 0 < strip.sum() < ink.sum()
Image.fromarray(out.clip(0,255).astype(np.uint8)).resize((w, h), Image.LANCZOS).save(dst)
print('ink', int(ink.sum()), 'bo', int(strip.sum()))
