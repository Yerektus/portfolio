# Precise boundary of the visible opening, in OLD plane px (800x600 plane,
# centre (400,300) = world (-0.0873, 0.2722), 0.00035 m/px), via binary search
# along rays from the opening centre. Saves r(theta) to an .npy file.
import json,struct,sys
import numpy as np
src=open(sys.argv[2]).read().split("allv=[]")[0]
exec(src)
Z0=0.0045; C=np.array([-0.0873,0.2722,Z0]); PX=0.28/800
dist=float(sys.argv[3]); cam=np.array([C[0],C[1],Z0+dist])
vis_src=open(sys.argv[5]).read()
exec(vis_src[vis_src.index("def tris"):vis_src.index("step=4")])
v0,v1,v2=T[:,0],T[:,1],T[:,2]; e1=v1-v0; e2=v2-v0
def visible(P):
  out=np.ones(len(P),bool)
  for s in range(0,len(P),400):
    d_=(P[s:s+400]-cam)[:,None,:]
    pv=np.cross(d_,e2[None]); det=(e1[None]*pv).sum(-1)
    ok=np.abs(det)>1e-12; inv=np.where(ok,1/np.where(ok,det,1),0)
    tv=cam[None,None,:]-v0[None]
    u=(tv*pv).sum(-1)*inv; qv=np.cross(tv,e1[None]); v=(d_*qv).sum(-1)*inv; t=(e2[None]*qv).sum(-1)*inv
    out[s:s+400]=~(ok&(u>=0)&(v>=0)&(u+v<=1)&(t>1e-6)&(t<1-1e-6)).any(1)
  return out
O=np.array([400.0,304.0])
N=1440; th=np.linspace(-np.pi,np.pi,N,endpoint=False)
lo=np.full(N,100.0); hi=np.full(N,560.0)
def to_world(px):  # px: (n,2) plane px -> world points on plane
  return np.stack([C[0]+(px[:,0]-400)*PX, C[1]-(px[:,1]-300)*PX, np.full(len(px),Z0)],-1)
for it in range(14):
  mid=(lo+hi)/2
  pts=O+np.stack([np.cos(th)*mid,np.sin(th)*mid],-1)
  vis=visible(to_world(pts))
  lo=np.where(vis,mid,lo); hi=np.where(vis,hi,mid)
r=(lo+hi)/2
np.save(sys.argv[4],np.stack([th,r],-1))
pts=O+np.stack([np.cos(th)*r,np.sin(th)*r],-1)
print("bbox x",pts[:,0].min().round(2),pts[:,0].max().round(2)," y",pts[:,1].min().round(2),pts[:,1].max().round(2))
for deg in [-180,-150,-135,-120,-90,-60,-45,-30,0,30,45,60,90,120,135,150]:
  k=np.argmin(np.abs(th-np.radians(deg))); print(f"  {deg:5d}deg r={r[k]:7.2f}  pt=({pts[k,0]:7.2f},{pts[k,1]:7.2f})")
