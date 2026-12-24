"""Kéo ngược phép chiếu 45 độ về mặt phẳng nhìn thẳng. top(): mặt nằm ngang. ben(): mặt đứng quay về camera."""
import numpy as np
from PIL import Image
R = 2 ** -.5
def top(im, U, goc, w, h, px=108, lat=False):
    """goc: điểm ảnh ứng với góc (0; 0) của tấm, trục a sang phải lên trên, trục b sang trái lên trên. w, h tính bằng u."""
    # điểm ra (i, j) -> a = i/px, b = h - j/px ; màn = goc + a*(R, -.5)*U + b*(-R, -.5)*U
    A = np.array([[R * U / px, R * U / px], [-.5 * U / px, .5 * U / px]]); c = np.array(goc, float) + h * np.array((-R, -.5)) * U; return im.transform((round(w * px), round(h * px)), Image.AFFINE, (A[0, 0], A[0, 1], c[0], A[1, 0], A[1, 1], c[1]), Image.BICUBIC)
def ben(im, U, goc, w, h, px=108, huong=1):
    """Mặt đứng chạy theo trục a (huong=1, sang phải lên trên). goc: điểm ảnh góc dưới trái, w dài, h cao, tính bằng u."""
    A = np.array([[R * U / px, 0], [-.5 * U / px * huong, R * U / px]]); c = np.array(goc, float) + np.array((0, -R * h * U)); return im.transform((round(w * px), round(h * px)), Image.AFFINE, (A[0, 0], A[0, 1], c[0], A[1, 0], A[1, 1], c[1]), Image.BICUBIC)
