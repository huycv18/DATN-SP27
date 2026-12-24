"""Ghép hai ảnh GPT sửa tại chỗ (s1: cửa khí, sàn, cọc nam. s2: tháp, cọc bắc) vào tranh đã duyệt, chỉ trong mặt nạ sửa, rồi thắp cửa sổ Cradle. python -B -X utf8 gop_sua.py -> canh-ben/canh-chot.png, canh-ben/den-cua-so.png"""
import numpy as np
from pathlib import Path
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter, binary_opening, binary_dilation, label, find_objects
D = Path(__file__).resolve().parent / "canh-ben"; RONG, CAO, OW, OH = 3672, 2312, 1979, 1113; goc = Image.open(D / "canh-kin.png").convert("RGB"); a = np.asarray(goc).astype(float); vung = np.asarray(Image.open(D / "sua-mat.png")) > 0
Y, X = np.mgrid[:CAO, :RONG]; U = 1080 / 11.4; R = 2 ** -.5; s = (CAO / 2 - Y) / U * 2 + 40 + 2 * 2 * R; d = (X - RONG / 2) / (U * R) - 31.96; x, y = (s + d) / 2, (s - d) / 2      # tọa độ map của điểm ảnh nếu nằm trên sàn bến
san = (x > -4.6) & (x < 12.4) & (y > 28.8) & (y < 39.25) | (X > 1340) & (X < 1840) & (Y > 1070) & (Y < 1500) | (X > 2540) & (X < 2800) & (Y > 940) & (Y < 1300); cua = np.zeros((CAO, RONG), bool); cua[600:600 + OH, 980:980 + OW] = True; san &= cua
def lay(f, ox, oy, m, a):
    b = np.zeros_like(a); b[oy:oy + OH, ox:ox + OW] = np.asarray(Image.open(D / f).convert("RGB").resize((OW, OH), Image.LANCZOS)); trong_ = np.zeros((CAO, RONG)); trong_[oy:oy + OH, ox:ox + OW] = 1; ngoai = trong_ * ~binary_dilation(vung, iterations=4); ngoai *= np.abs(a - b).max(2) < 40; g = lambda q: gaussian_filter(q, 22); mau_ = np.maximum(g(ngoai), 1e-3)
    b = b + np.dstack([g((a[..., i] - b[..., i]) * ngoai) / mau_ for i in range(3)]) * np.clip(mau_ / .02, 0, 1)[..., None]      # cân tông theo phần không sửa quanh đó, không thì lộ viền
    w = gaussian_filter(binary_dilation(m, iterations=3).astype(float), 2.5)[..., None]; k = np.zeros((CAO, RONG, 1)); k[oy + 6:oy + OH - 6 if oy + OH < CAO else CAO, ox + 6:ox + OW - 6] = 1; k[:6 if oy == 0 else 0] = 1; w = w * k; return a * (1 - w) + b * w
if __name__ == "__main__":
    a = lay("sua-s2.png", 380, 0, vung & ~san, a); a = lay("sua-s1.png", 980, 600, vung & san, a)
    z = np.load(D / "ban-do.npz"); ma, ten = z["ma"], [str(t) for t in z["ten"]]; sau_ = np.isin(ma, [ten.index(t) + 1 for t in ("Mạn Cradle", "Tháp ăng ten", "Giàn đỡ bến")]) | (ma == 0)      # chân tháp có chảo: đắp từ tháp cao nhất, cùng nhịp giàn
    q = Image.new("L", (RONG, CAO)); ImageDraw.Draw(q).polygon([(896, 1090), (1124, 1090), (1124, 1230), (1010, 1300), (896, 1230)], fill=255); w = gaussian_filter(np.asarray(q) / 255., 1.5) * gaussian_filter(sau_.astype(float), .8); w = w[..., None]; dan = np.asarray(Image.open(D / "sua-dan.png").convert("RGB")).astype(float); a = a * (1 - w) + dan * w
    Image.fromarray(np.uint8(np.clip(a, 0, 255) + .5)).save(D / "truoc-han.png")
    if (D / "sua-s3.png").exists():      # lượt hàn liền: chỉ lấy ở mặt vỏ và tháp, không đụng bến
        b = np.zeros_like(a); b[180:180 + OH, 200:200 + OW] = np.asarray(Image.open(D / "sua-s3.png").convert("RGB").resize((OW, OH), Image.LANCZOS)); m = np.zeros((CAO, RONG)); m[180 + 45:180 + OH - 4, 200 + 45:200 + OW - 45] = 1; w = gaussian_filter(m, 14) * gaussian_filter(sau_.astype(float), 1); w[180 + OH - 6:] = 0; w[:182] = 0; w = w[..., None]; a = a * (1 - w) + b * w
    cam = san & vung & (a[..., 0] - a[..., 2] > 60) & (y < 38.95) & ~((X > 1340) & (X < 1840) & (Y > 1070) & (Y < 1500)) & ~((X > 2540) & (Y < 1300)); w = gaussian_filter(cam.astype(float), .8)[..., None] * .42; nen = np.array((104, 92, 118.)); a = a * (1 - w) + nen * w      # vạch sơn cũ, bớt chói
    g = np.asarray(goc).astype(int); l, n = label(binary_opening(g.sum(2) < 95, iterations=4)); o = find_objects(l); den = np.zeros((CAO, RONG, 3))
    for i, mau in ((34, (120, 150, 214)), (23, (112, 142, 206)), (78, (120, 150, 214)), (61, (104, 134, 196)), (72, (255, 186, 108))):
        m = binary_dilation(l == i, iterations=3).astype(float); sl = o[i - 1]; doc = np.clip((Y - sl[0].start) / max(1, sl[0].stop - sl[0].start), 0, 1); den += (gaussian_filter(m, 1) * (.62 + .25 * doc))[..., None] * np.array(mau) * .62 + (gaussian_filter(m, 16) * .9)[..., None] * np.array(mau) * .28
    Image.fromarray(np.uint8(np.clip(den, 0, 255))).save(D / "den-cua-so.png"); import khung_ben as KB; KB.nen_sang(Image.fromarray(np.uint8(np.clip(a, 0, 255) + .5))).save(D / "canh-chot.png")
