import sys,numpy as np
from PIL import Image
from scipy import ndimage as nd
def tach(vao,ra,cao):
    c=np.asarray(Image.open(vao).convert('RGB')).astype(float); bg=np.median(c[:12].reshape(-1,3),0)
    lum=c.min(2); sang=(lum>150)&(c[...,2]>=c[...,0]-1)
    lab,n=nd.label(sang); vien=set(lab[0])|set(lab[-1])|set(lab[:,0])|set(lab[:,-1]); ngoai=np.isin(lab,[v for v in vien if v])
    gan=np.abs(c-bg).max(2)<7; l2,m=nd.label(gan&~ngoai)
    if m:
        cl=nd.sum(np.ones_like(l2),l2,range(1,m+1)); ngoai|=np.isin(l2,[i+1 for i,v in enumerate(cl) if v>400]); print('lo kin',[int(v) for v in cl if v>400])
    a=np.ones(lum.shape); r=c.copy()
    aa=np.clip(1-(c/np.maximum(bg,1)).min(2),0,1); aa=np.where(aa<0.02,0,aa)
    lua=nd.binary_closing(ngoai&(aa>0.045),iterations=6); k,q=nd.label(lua); cl=nd.sum(np.ones_like(k),k,range(1,q+1)); lua=k==(1+int(np.argmax(cl))); lua=nd.binary_fill_holes(lua)&ngoai
    a[ngoai]=0; mo=nd.gaussian_filter(lua.astype(float),5); a[ngoai]=(np.clip((mo-0.25)/0.6,0,1)*0.92)[ngoai]
    mep=nd.binary_dilation(ngoai,iterations=2)&~ngoai; toi=np.array([40,38,80.])
    a[mep]=np.clip(((bg-c)/(bg-toi)).mean(2),0,1)[mep]
    d=np.maximum(a,1e-3)[...,None]; r=np.clip((c-(1-a[...,None])*bg)/d,0,255)
    r[ngoai]=c[ngoai]
    im=Image.fromarray(np.dstack([r,a*255]).round().astype('uint8'),'RGBA')
    al=np.asarray(im)[...,3]>10; ys,xs=np.where(al); im=im.crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
    p=im.convert('RGBa').resize((round(im.width*cao/im.height),cao),Image.LANCZOS).convert('RGBA'); p.save(ra,quality=90,method=6); print(ra[-40:],p.size)
if __name__=='__main__': tach(sys.argv[1],sys.argv[2],int(sys.argv[3]))
