"""ART-68, đợt làm dày Cinder: đưa ô sàn GPT vào phòng. Chỉ nhận sàn trống và chỗ hình dẫn đã đặt đồ (rãnh kính, lưới, bệ, vách sập). Máy, vách, đồ có sẵn giữ nguyên từng điểm ảnh.
python -B -X utf8 ghep_san.py ghep C3:1        -> gpt/C3/san.png, cắt lại hình dẫn các ô chưa vẽ (đợt b) có nét ô vừa ghép
python -B -X utf8 ghep_san.py xong C3          -> C3-kin.png từ san.png, bản trước cất ở gpt/C3/kin-truoc.png
python -B -X utf8 ghep_san.py thu              -> tự kiểm, không cần GPT"""
import json, shutil, sys, numpy as np
from PIL import Image
from scipy import ndimage as nd
import cinder as K, cinder2 as Q, khop_khung as KH
D = K.D; doc = lambda f: np.asarray(Image.open(f).convert("RGB"), np.float32); ghi = lambda a, f: Image.fromarray(np.uint8(np.clip(a + .5, 0, 255))).save(f)


def vung_nhan(k, kin, dan):
    """1 là lấy tranh mới. Sàn trống: cùng màu với sàn quanh đó và ít nét. Đồ đặt sẵn trên sàn không giống sàn nên tự được chừa ra."""
    x0, x1, y0, y1 = K.HOP[k.ma]; san = np.asarray(k.da([(x0 + .1, y0 + .1), (x1 - .1, y0 + .1), (x1 - .1, y1 - .1), (x0 + .1, y1 - .1)])) > 0; doi = np.abs(dan - kin).max(2) > 6
    giua = np.asarray(k.da([(x0 + 2, y0 + 2), (x1 - 2, y0 + 2), (x1 - 2, y1 - 2), (x0 + 2, y1 - 2)])) > 0; m = np.median(kin[giua], 0); s = 1.4826 * np.median(np.abs(kin[giua] - m), 0) + 4
    net = nd.gaussian_gradient_magnitude(kin.mean(2), 1.2); trong = san & (np.abs(kin - m) < 4.5 * s).all(2) & (net < 9); trong = nd.binary_opening(nd.binary_closing(trong, iterations=2), iterations=12); nh, n = nd.label(trong); co = np.bincount(nh.ravel()); co[0] = 0; trong = (co > 6000)[nh]; nh, n = nd.label(~(trong | doi)); co = np.bincount(nh.ravel()); trong |= (co < 1500)[nh] & san      # lỗ kim do vân sương
    return nd.binary_dilation(doi, iterations=7) | trong & san


def ghep(ma, i, tep=None):
    k = K.Kho(ma); kin = doc(D / f"{ma}-kin.png"); f, fm = k.n / "san.png", k.n / "san-mat.png"; dan = doc(k.n / "k-dan.png"); assert kin.shape == dan.shape, "k-dan.png cũ, chạy cinder2.py san lại"
    nen = doc(f) if f.exists() else kin.copy(); da_ve = np.asarray(Image.open(fm), np.float32) / 255 if fm.exists() else np.zeros(kin.shape[:2], np.float32); x, y = Q.o(ma, k)[i - 1]; o = np.s_[y:y + 1080, x:x + 1920]
    im, M, e = KH.khop(tep or k.n / f"s{i}-01.png", k.n / f"s{i}-dan.png"); lech = float(np.percentile(e, 90)); moi = np.asarray(im.convert("RGB"), np.float32); co_ = np.asarray(Image.new("L", (1920, 1080), 255).transform((1920, 1080), Image.AFFINE, M.ravel())) > 0
    w = nd.gaussian_filter(vung_nhan(k, kin, dan).astype(np.float32), 2)[o] * np.clip(nd.distance_transform_edt(np.pad(co_, 1))[1:-1, 1:-1] / 40, 0, 1)
    cu = da_ve[o]; w = w * np.where(cu > .5, np.clip(1 - nd.distance_transform_edt(cu > .5) / 70, 0, 1), 1)      # ô trước giữ nguyên, tan 70 px sang ô sau
    q = (np.abs(dan - kin).max(2) < 6)[o] & (w > .95)      # cân màu theo phần sàn không có đồ mới
    if q.sum() > 5000: a, b = moi[q], nen[o][q]; moi = (moi - a.mean(0)) * np.clip(b.std(0) / (a.std(0) + 1e-3), .8, 1.25) + b.mean(0)
    nen[o] = nen[o] * (1 - w[..., None]) + moi * w[..., None]; da_ve[o] = np.maximum(da_ve[o], (w > .5).astype(np.float32)); ghi(nen, f); Image.fromarray(np.uint8(da_ve * 255)).save(fm)
    a = np.where(da_ve[..., None] > .5, nen, dan); [ghi(a[y_:y_ + 1080, x_:x_ + 1920], k.n / f"s{j}-dan.png") for j, (x_, y_) in enumerate(Q.o(ma, k), 1) if not (k.n / f"s{j}-01.png").exists() and j != i]
    print(f"{ma} ô {i}: {len(e)} ô khớp, 90% lệch dưới {lech:.1f} px, nhận {np.mean(w > .5):.0%} khung", "" if lech < 6 else "| LỆCH NHIỀU, soi kỹ hoặc vẽ lại"); return nen, w, o


def xong(ma):
    n = D / f"gpt/{ma}"; t = n / "kin-truoc.png"; t.exists() or shutil.copy2(D / f"{ma}-kin.png", t); shutil.copy2(n / "san.png", D / f"{ma}-kin.png"); print(ma, "xong")


def thu():
    """Giả tranh GPT bằng hình dẫn bị lệch 4 px, phóng 0,3%, ngả màu và thêm hạt. Đạt khi máy và vách không đổi, sàn đổi."""
    import tempfile; from pathlib import Path
    k = K.Kho("C3"); kin = doc(D / "C3-kin.png"); d = Image.open(k.n / "s1-dan.png").convert("RGB"); a = np.asarray(d.transform(d.size, Image.AFFINE, (1.003, 0, -4, 0, 1.003, 3), Image.BICUBIC), np.float32) * (1.06, .97, 1.04) + np.random.default_rng(1).normal(0, 3, (1080, 1920, 1))
    giu = {f: f.read_bytes() for f in (k.n / "san.png", k.n / "san-mat.png", k.n / "s2-dan.png") if f.exists()}
    with tempfile.TemporaryDirectory() as t:
        try: ghi(a, Path(t) / "g.png"); nen, w, o = ghep("C3", 1, Path(t) / "g.png"); ghi(nen[o], D / "gpt/C3/_thu.png"); Image.fromarray(np.uint8(w * 255)).save(D / "gpt/C3/_thu-mat.png")
        finally:
            for ten in ("san.png", "san-mat.png", "s2-dan.png"): f = k.n / ten; f.write_bytes(giu[f]) if f in giu else f.unlink(missing_ok=True)
    ngoai = w < .004; assert np.abs(nen[o] - kin[o])[ngoai].max() < 1; print("ngoài mặt nạ không đổi:", f"{ngoai.mean():.0%} khung")
if __name__ == "__main__":
    v = sys.argv[1]
    if v == "ghep": [ghep(m.split(":")[0], int(m.split(":")[1])) for m in sys.argv[2:]]
    if v == "xong": [xong(m) for m in sys.argv[2:]]
    if v == "thu": thu()
