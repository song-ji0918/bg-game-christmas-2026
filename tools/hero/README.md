# BG.GAME holiday Hero assets

The desktop and mobile winter plates and the BG.GAME Santa character are original art sources.
The video is a fixed-camera raster character animation, composited from a deforming sprite mesh,
a separately animated rotating token, its local light trail, ground shadow and snow. It has no
embedded audio; the site retains its existing independently controlled background music.

From the repository root: `python tools/hero/render.py --hand .86 .447`
Requires Pillow, NumPy, DejaVu Sans and FFmpeg. Use `--preview` for the pose contact sheets.
The still in each layout matches the opening frame. Two 96-frame, 24 fps deliverables are rendered from the full-resolution art, at 3840×1056 desktop and 1152×1200 mobile.
