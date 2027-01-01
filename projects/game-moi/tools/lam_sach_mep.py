# Mép sáng sót lại lúc tách nền: điểm chưa đặc lấy màu của điểm đặc gần nhất, alpha giữ nguyên.
import sys,glob,os,numpy as np
from PIL import Image
try: from scipy.ndimage import distance_transform_edt as edt
except ImportError: sys.exit('can scipy')
src,ra=sys.argv[1:3]; os.makedirs(ra,exist_ok=True)
for f in sorted(glob.glob(src+'/*.png')):
    im=Image.open(f)
    if 'A' not in im.getbands(): continue
    a=np.asarray(im.convert('RGBA')).copy(); A=a[...,3]; d=A>=245
    if d.mean()<.02 or not (A<8).any(): continue
    idx=edt(~d,return_distances=True,return_indices=True); dist,ix=idx
    L=a[...,:3].max(-1).astype(int); G=L[ix[0],ix[1]]
    mep=(A>0)&~d
    gan=mep&(dist<=4)
    hep=gan.sum()/max(1,mep.sum())           # hình cắt: gần hết mép nằm sát thân. Khói, lửa, quầng: không
    sang=((L-G>50)&gan).sum()/max(1,gan.sum())
    chon=hep>.9 and sang>.1
    print(f'{os.path.basename(f):22} hep {hep:.2f} sang {sang:.2f}', 'SUA' if chon else '')
    if chon:
        m=~d&(dist<=6); a[m,:3]=a[ix[0][m],ix[1][m],:3]
        Image.fromarray(a).save(os.path.join(ra,os.path.basename(f)))
