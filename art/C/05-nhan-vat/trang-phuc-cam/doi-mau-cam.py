# Đổi lineart xám sang tông cam (duotone 3 mốc). Chạy: python doi-mau-cam.py <ảnh nguồn> <ảnh đích>
# Mốc: nét tối -> nâu cam tối, giữa -> cam #F26B1D (màu slot Noor), sáng/nền -> kem gần trắng.
# Hạn chế: không tách được đồ khỏi mặt và tóc, cả ba đều đổi tông.
import sys
import numpy as np
from PIL import Image

BANG = {
    'cam': [(0.0, (43, 18, 8)), (0.6, (242, 107, 29)), (0.9, (255, 157, 85)), (1.0, (255, 246, 238))],
    'lam': [(0.0, (14, 26, 51)), (0.6, (31, 181, 214)), (0.9, (147, 217, 236)), (1.0, (240, 250, 255))],
}

def doi(src, dst, bang='cam'):
    stops = BANG[bang]
    gray = np.asarray(Image.open(src).convert('L'), dtype=np.float32) / 255.0
    xs = [s[0] for s in stops]
    out = np.stack([np.interp(gray, xs, [c[k] for _, c in stops]) for k in range(3)], axis=-1)
    Image.fromarray(out.round().astype(np.uint8)).save(dst)
    print('ghi', dst, out.shape)

if __name__ == '__main__':
    doi(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else 'cam')
