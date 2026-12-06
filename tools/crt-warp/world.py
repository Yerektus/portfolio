import json,struct,sys
import numpy as np
d=open(sys.argv[1],'rb').read()
l=struct.unpack('<I',d[12:16])[0]
j=json.loads(d[20:20+l]); binstart=20+l+8
nodes=j['nodes']
parent={c:i for i,n in enumerate(nodes) for c in n.get('children',[])}
def local(n):
  if 'matrix' in n: return np.array(n['matrix']).reshape(4,4).T
  M=np.eye(4)
  if 'scale' in n: M=np.diag(n['scale']+[1])@M
  if 'rotation' in n:
    x,y,z,w=n['rotation'];R=np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
    T=np.eye(4);T[:3,:3]=R;M=T@M
  if 'translation' in n: T=np.eye(4);T[:3,3]=n['translation'];M=T@M
  return M
def world(i):
  M=local(nodes[i])
  while i in parent: i=parent[i];M=local(nodes[i])@M
  return M
def verts(mi):
  p=j['meshes'][mi]['primitives'][0];a=j['accessors'][p['attributes']['POSITION']];bv=j['bufferViews'][a['bufferView']]
  off=binstart+bv.get('byteOffset',0)+a.get('byteOffset',0);stride=bv.get('byteStride',12)
  arr=np.frombuffer(d,dtype=np.uint8,count=stride*a['count'],offset=off).reshape(a['count'],stride)[:,:12].copy().view(np.float32).reshape(-1,3)
  return arr
allv=[]
for i,n in enumerate(nodes):
  if 'mesh' in n:
    W=world(i);v=verts(n['mesh']);vw=(np.c_[v,np.ones(len(v))]@W.T)[:,:3];allv.append(vw)
    if n['mesh']==19:
      print("SCREEN world min",vw.min(0).round(3),"max",vw.max(0).round(3),"center",((vw.min(0)+vw.max(0))/2).round(3))
      W3=W[:3,:3];print("screen local Z axis in world (normal dir):",(W3@[0,0,1]/np.linalg.norm(W3@[0,0,1])).round(3),"scale",np.linalg.norm(W3,axis=0).round(4))
A=np.vstack(allv);print("MODEL world min",A.min(0).round(3),"max",A.max(0).round(3))
