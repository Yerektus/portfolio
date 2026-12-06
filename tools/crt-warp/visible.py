# Visible part of the screen plane (z = Z0) as seen from the focus camera,
# by casting rays and testing them against every non-glass mesh triangle.
import json,struct,sys
import numpy as np
exec(open(sys.argv[2]).read().split("allv=[]")[0])
Z0=0.0045; C=np.array([-0.0873,0.2722,Z0]); W,H=0.28,0.21; PX=W/800
dist=float(sys.argv[3]) if len(sys.argv)>3 else 0.367
cam=np.array([C[0],C[1],Z0+dist])
def tris(mi_node):
  n=nodes[mi_node];W_=world(mi_node);out=[]
  for p in j['meshes'][n['mesh']]['primitives']:
    a=j['accessors'][p['attributes']['POSITION']];bv=j['bufferViews'][a['bufferView']]
    off=binstart+bv.get('byteOffset',0)+a.get('byteOffset',0);stride=bv.get('byteStride',12)
    v=np.frombuffer(d,dtype=np.uint8,count=stride*a['count'],offset=off).reshape(a['count'],stride)[:,:12].copy().view(np.float32).reshape(-1,3)
    v=(np.c_[v,np.ones(len(v))]@W_.T)[:,:3]
    ia=j['accessors'][p['indices']];ibv=j['bufferViews'][ia['bufferView']]
    dt={5121:np.uint8,5123:np.uint16,5125:np.uint32}[ia['componentType']]
    idx=np.frombuffer(d,dtype=dt,count=ia['count'],offset=binstart+ibv.get('byteOffset',0)+ia.get('byteOffset',0)).astype(np.int64)
    out.append(v[idx].reshape(-1,3,3))
  return np.concatenate(out)
T=[]
for i,n in enumerate(nodes):
  if 'mesh' in n and n['mesh']!=19: T.append(tris(i))
T=np.concatenate(T)
# keep triangles in front of the plane near the opening
c=T.mean(1); keep=(T[:,:,2].max(1)>Z0)&(np.abs(c[:,0]-C[0])<0.25)&(np.abs(c[:,1]-C[1])<0.2)
T=T[keep]; print("occluder tris",len(T))
step=4  # plane px per sample
xs=np.arange(-60,860+1,step); ys=np.arange(-60,660+1,step)
gx,gy=np.meshgrid(xs,ys)
P=np.stack([C[0]+(gx-400)*PX, C[1]-(gy-300)*PX, np.full(gx.shape,Z0)],-1).reshape(-1,3)
D=P-cam  # ray dir, t in (0,1) between camera and plane point
v0,v1,v2=T[:,0],T[:,1],T[:,2]; e1=v1-v0; e2=v2-v0
vis=np.ones(len(P),bool)
for s in range(0,len(P),600):
  d_=D[s:s+600][:,None,:]
  pv=np.cross(d_,e2[None]); det=(e1[None]*pv).sum(-1)
  ok=np.abs(det)>1e-12; inv=np.where(ok,1/np.where(ok,det,1),0)
  tv=cam[None,None,:]-v0[None]
  u=(tv*pv).sum(-1)*inv
  qv=np.cross(tv,e1[None]); v=(d_*qv).sum(-1)*inv
  t=(e2[None]*qv).sum(-1)*inv
  hit=ok&(u>=0)&(v>=0)&(u+v<=1)&(t>1e-6)&(t<1-1e-6)
  vis[s:s+600]=~hit.any(1)
M=vis.reshape(gy.shape)
np.save(sys.argv[4],M)
print("visible fraction",M.mean().round(3))

def row(yy):
  r=M[np.argmin(np.abs(ys-yy))]; idx=np.where(r)[0]
  return (xs[idx[0]],xs[idx[-1]]) if len(idx) else None
def col(xx):
  c=M[:,np.argmin(np.abs(xs-xx))]; idx=np.where(c)[0]
  return (ys[idx[0]],ys[idx[-1]]) if len(idx) else None
print("rows (plane px):")
for yy in [-40,-20,-12,-8,-4,0,8,20,40,80,160,300,440,520,560,580,592,600,608,620,640]: print(f"  y={yy:4d}: x {row(yy)}")
print("cols:")
for xx in [-40,-20,-8,0,8,20,40,80,160,240,400,560,640,720,760,780,792,800,808,820,840]: print(f"  x={xx:4d}: y {col(xx)}")
