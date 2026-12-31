#!/usr/bin/env python3
# Roy 31 Dec: copies the comic reader (granny-comic/reader, kept by the comic helper) into the game's comic/ folder, and adds the
# blank last page that reads "To be continued..." (Roy). Run from the repo: python3 tools/sync-comic.py
import shutil, os
from PIL import Image, ImageDraw, ImageFont
SRC = '/mnt/project-files/granny-comic/reader'; DST = 'comic'
if os.path.isdir(DST): shutil.rmtree(DST)
shutil.copytree(SRC, DST)
W, H = 1024, 1536
im = Image.new('RGB', (W, H), (255, 255, 255)); d = ImageDraw.Draw(im)
f = ImageFont.truetype('/mnt/project-files/granny-comic/fonts/ComicNeue-Bold.ttf', 76)
t = 'To be continued\u2026'; b = d.textbbox((0, 0), t, font=f)
d.text(((W - (b[2] - b[0])) / 2 - b[0], (H - (b[3] - b[1])) / 2 - b[1]), t, font=f, fill=(20, 12, 10))
im.save(os.path.join(DST, 'img', 'end.jpg'), quality=88)
with open(os.path.join(DST, 'comic-data.js'), 'a') as fh:
    fh.write('\n// added by the game (tools/sync-comic.py): the blank last page, "To be continued..." (Roy 31 Dec)\nwindow.COMIC.pages.push({ img: "img/end.jpg", read: 8, panels: [] });\n')
print('comic synced:', sum(len(fs) for _, _, fs in os.walk(DST)), 'files')
