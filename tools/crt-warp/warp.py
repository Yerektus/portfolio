# Build the CRT warp map: UI rectangle -> measured tube opening (Coons patch).
# Output PNG (half res of the plane): R,G = output->source offset, B = mask.
import sys,json
import numpy as np
from PIL import Image
th,r=np.load(sys.argv[1]).T
OUT_PNG,OUT_JSON=sys.argv[2],sys.argv[3]
SHIFT=np.array([20.0,17.6])          # old plane px -> new plane px (840x640)
PW,PH=840,640
MARGIN=1.5                            # keep the raster this far inside the lip
O=np.array([400.0,302.4])+SHIFT       # opening centre (new px) = (420, 320)
# boundary polyline in new px, inset by MARGIN (radially; fine for a convex shape)
rb=r-MARGIN
bx=O[0]+np.cos(th)*rb; by=O[1]+np.sin(th)*rb
def r_at(theta):
  return np.interp(theta,np.r_[th-2*np.pi,th,th+2*np.pi],np.r_[rb,rb,rb])
# UI source rect = bbox of the inset boundary
X0,X1,Y0,Y1=bx.min(),bx.max(),by.min(),by.max()
print("source rect",round(X0,2),round(Y0,2),round(X1-X0,2),round(Y1-Y0,2))
def corner(cx,cy):
  a=np.arctan2(cy-O[1],cx-O[0]); rr=r_at(a); return O+rr*np.array([np.cos(a),np.sin(a)])
TL,TR,BL,BR=corner(X0,Y0),corner(X1,Y0),corner(X0,Y1),corner(X1,Y1)
print("corners",TL.round(1),TR.round(1),BL.round(1),BR.round(1))
# boundary as functions: top/bottom y(x) between corner x's, left/right x(y)
def seg(a0,a1):
  a=np.linspace(a0,a1,4000); rr=r_at(a); return O[0]+np.cos(a)*rr, O[1]+np.sin(a)*rr
ang=lambda p: np.arctan2(p[1]-O[1],p[0]-O[0])
tx,ty=seg(ang(TL),ang(TR))                       # top: from TL (-~142deg) to TR (-~37deg)
rx_,ry_=seg(ang(TR),ang(BR))                     # right: -37 -> +37
bx_,by_=seg(ang(BR),ang(BL) if ang(BL)>ang(BR) else ang(BL)+2*np.pi)  # bottom: +37 -> +143
lx,ly=seg(ang(BL),ang(TL)+2*np.pi)               # left: +143 -> +218
Top=lambda s: np.stack([TL[0]+(TR[0]-TL[0])*s, np.interp(TL[0]+(TR[0]-TL[0])*s, tx, ty)],-1)
Bot=lambda s: np.stack([BL[0]+(BR[0]-BL[0])*s, np.interp(BL[0]+(BR[0]-BL[0])*s, bx_[::-1], by_[::-1])],-1)
Lef=lambda t: np.stack([np.interp(TL[1]+(BL[1]-TL[1])*t, ly[::-1], lx[::-1]), TL[1]+(BL[1]-TL[1])*t],-1)
Rig=lambda t: np.stack([np.interp(TR[1]+(BR[1]-TR[1])*t, ry_, rx_), TR[1]+(BR[1]-TR[1])*t],-1)
def F(s,t):  # Coons patch: (s,t) in [0,1]^2 -> output px
  s_=s[...,None]; t_=t[...,None]
  return ((1-t_)*Top(s)+t_*Bot(s)+(1-s_)*Lef(t)+s_*Rig(t)
          -((1-s_)*(1-t_)*TL+s_*(1-t_)*TR+(1-s_)*t_*BL+s_*t_*BR))
# sanity: edges hit the boundary
for s in [0,0.25,0.5,0.75,1]:
  print("edge check s",s,"top",F(np.array([s]),np.array([0.0]))[0].round(2),"left",F(np.array([0.0]),np.array([s]))[0].round(2))
# inverse by Newton on the map grid (half res)
MW,MH=PW//2,PH//2
gx,gy=np.meshgrid(np.arange(MW)*2+1.0,np.arange(MH)*2+1.0)
P=np.stack([gx,gy],-1)
s=(gx-X0)/(X1-X0); t=(gy-Y0)/(Y1-Y0)
for it in range(25):
  f=F(s,t)-P; h=1e-4
  Js=(F(s+h,t)-F(s-h,t))/(2*h); Jt=(F(s,t+h)-F(s,t-h))/(2*h)
  det=Js[...,0]*Jt[...,1]-Js[...,1]*Jt[...,0]
  ds=( Jt[...,1]*f[...,0]-Jt[...,0]*f[...,1])/det
  dt=(-Js[...,1]*f[...,0]+Js[...,0]*f[...,1])/det
  s=s-ds; t=t-dt
res=np.linalg.norm(F(s,t)-P,axis=-1)
src=np.stack([X0+s*(X1-X0),Y0+t*(Y1-Y0)],-1)
off=src-P
# mask: inside the inset boundary, anti-aliased by ~1 output px
d=np.hypot(gx-O[0],gy-O[1]); a=np.arctan2(gy-O[1],gx-O[0])
cover=np.clip((r_at(a)-d)+0.5,0,1)
inside=cover>0
print("newton residual inside: max",res[inside].max().round(4))
mx=np.abs(off[inside]).max(); SCALE=float(np.ceil(2*mx+4))
print("max |offset| inside",mx.round(2),"-> DISP_SCALE",SCALE)
R=np.clip(np.round(127.5+off[...,0]/SCALE*255),0,255)
G=np.clip(np.round(127.5+off[...,1]/SCALE*255),0,255)
R=np.where(inside,R,128); G=np.where(inside,G,128)
B=np.round(cover*255)
img=np.stack([R,G,B,np.full_like(B,255)],-1).astype(np.uint8)
Image.fromarray(img,'RGBA').save(OUT_PNG,optimize=True)
json.dump({"plane":[PW,PH],"source":[round(X0,2),round(Y0,2),round(X1-X0,2),round(Y1-Y0,2)],"scale":SCALE,
           "shift":SHIFT.tolist()},open(OUT_JSON,'w'),indent=1)
print("saved",OUT_PNG)
# preview: warp a test grid through the map (nearest) for visual check
grid=np.full((PH,PW),255,np.uint8)
yy,xx=np.mgrid[0:PH,0:PW]
lines=((np.round(xx-X0)%40==0)|(np.round(yy-Y0)%40==0))&(xx>=X0)&(xx<=X1)&(yy>=Y0)&(yy<=Y1)
grid[lines]=0
offF=np.repeat(np.repeat(off,2,0),2,1); covF=np.repeat(np.repeat(cover,2,0),2,1)
sx=np.clip(np.round(xx+offF[...,0]).astype(int),0,PW-1); sy=np.clip(np.round(yy+offF[...,1]).astype(int),0,PH-1)
warped=grid[sy,sx].astype(float)*covF+40*(1-covF)
pv=Image.fromarray(warped.astype(np.uint8)).convert('RGB')
from PIL import ImageDraw
dr=ImageDraw.Draw(pv)
B_=O+np.stack([np.cos(th)*r,np.sin(th)*r],-1)
dr.line([tuple(p) for p in B_]+[tuple(B_[0])],fill=(255,0,0),width=1)
pv.save(sys.argv[4])
