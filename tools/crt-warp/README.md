# CRT warp map generator

Regenerates `public/crt-warp.png` (used by `src/screen/crtWarp.ts`). Needs Python 3 with numpy + Pillow.
Run from the project root; re-run if the model, the screen plane or the zoom-in camera distance changes.

```sh
GLB=source-models/apple_ii_computer.glb   # or public/models/apple_ii.glb
# 1. exact outline of the tube opening seen from the zoomed-in camera (distance 0.367)
python3 tools/crt-warp/boundary.py $GLB tools/crt-warp/world.py 0.367 /tmp/boundary.npy tools/crt-warp/visible.py
# 2. Coons-patch warp UI-rectangle -> opening, inverse map + tube mask
python3 tools/crt-warp/warp.py /tmp/boundary.npy public/crt-warp.png /tmp/crt-warp.json /tmp/warp-preview.png
```

Copy `source` and `scale` from the printed JSON into `WARP` in `src/screen/crtWarp.ts`.
