"""Cắt ô hình dẫn cho GPT, ô đã vẽ thì dán sẵn vào để vẽ tiếp liền mạch. python o_ben.py cat <ô 0..5> <ra.png> | nhan <ô> <ảnh GPT>
Ô: 0 1 hàng trên, 2 3 hàng giữa, 4 5 hàng dưới, chẵn là trái. Tranh ghép: canh-ben/tranh.png, chỗ đã vẽ: canh-ben/da-ve.png."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt as xa
D = Path(__file__).resolve().parent; T, M = D / "canh-ben/tranh.png", D / "canh-ben/da-ve.png"; RONG, CAO, OW, OH = 3672, 2312, 1979, 1113; O_ = [(x, y) for y in (0, 600, CAO - OH) for x in (0, RONG - OW)]
dan = Image.open(D / "canh-ben-dan.png").convert("RGB"); tranh = Image.open(T).convert("RGB") if T.exists() else dan.copy(); ve = Image.open(M).convert("L") if M.exists() else Image.new("L", dan.size)
x, y = O_[int(sys.argv[2])]; hop = (x, y, x + OW, y + OH)
if sys.argv[1] == "cat": tranh.crop(hop).resize((1672, 941), Image.LANCZOS).save(sys.argv[3])
else:      # nối mềm: chỗ chồng mép chuyển dần từ tranh cũ sang tranh mới theo khoảng cách tới ranh
    a = np.asarray(Image.open(sys.argv[3]).convert("RGB").resize((OW, OH), Image.LANCZOS)).astype(float); cu = np.asarray(tranh.crop(hop)).astype(float); m = np.asarray(ve.crop(hop)) > 0; w = np.ones(m.shape) if not m.any() else np.clip(1 - (xa(m) - 30) / 90, 0, 1); tranh.paste(Image.fromarray(np.uint8(a * w[..., None] + cu * (1 - w[..., None]) + .5)), hop[:2]); ve.paste(255, hop); tranh.save(T); ve.save(M)
