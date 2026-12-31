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
# Roy 31 Dec: the game opens the comic on its own chapter menu (tools/comic-game). The chapter list comes from granny-comic/data.js:
# chapters 1 to 4 free, then one per level, unlocked by finishing that level.
import json, subprocess
CH = json.loads(subprocess.check_output(['node', '-e', '''const d=require("/mnt/project-files/granny-comic/data.js");let n=1;
console.log(JSON.stringify(d.map(c=>{const o={t:c.t,unlock:c.unlock,from:n,len:c.pages.length};n+=c.pages.length;return o})))''']).decode())
WORDS = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve']
LEVELS = {   # where each level chapter unlocks, and who says so on its locked tile (Roy OK'd these lines 31 Dec)
    'riverside': ('the Riverside', 'Sergei', 'You want my side of it, babushka? Get past me on the Riverside first.'),
    'tube': ('The Tube', 'Blind Pete', 'Can\u2019t see you, but I can hear you coming. Beat me down the Tube, then we\u2019ll talk.'),
    'kingscross': ('King\u2019s Cross', 'Skinny Tom', 'Clear King\u2019s Cross first. Then I might tell you. Might.'),
    'countryside': ('the Countryside', 'Jimmy Le\u2019 Dimwuit', 'Oi! You no read this before you beat Jimmy in Countryside. Is rule.'),
    'stonehenge': ('Stonehenge', 'Lubatiov', 'Stonehenge first, Irina. Then you may read how it ends for you.'),
    'mi6': ('MI6', 'The MI6 boss', 'Classified. Clear MI6 and you\u2019ll have the clearance.'),
}
THUMB = {1: 'img/thumb01.jpg', 5: 'img/thumb05.jpg', 10: 'img/thumb10.jpg'}
chapters, tracks = [], []
for i, c in enumerate(CH):
    name = c['t'].split(':', 1)[-1].strip()
    o = {'title': 'Chapter ' + WORDS[i], 'name': name, 'from': c['from'], 'unlock': c['unlock'], 'thumb': THUMB.get(c['from'], '') if os.path.exists(os.path.join(DST, THUMB.get(c['from'], 'x'))) else ''}
    if c['unlock'] != 'free':
        lv = LEVELS[c['unlock']]; o.update(level=lv[0], boss=lv[1], line=lv[2])
        f = 'music/%s.mp3' % c['unlock']   # Roy makes a Suno track for each level chapter; silent until its file is in music/
    else:
        f = 'music/ch%d.mp3' % (i + 1)
    chapters.append(o); tracks.append({'from': str(c['from']), 'file': f if os.path.exists(os.path.join(DST, f)) else ''})
ABOUT = ('This is Irina\u2019s story in comic form. The first four chapters are free and tell her life before the game: Moscow, her escape and the quiet years in England. '
         'After that there is one chapter for each level, telling the fight from Irina\u2019s side, and it unlocks when you finish that level. '
         'Locked chapters are greyed out. Tap one to see who stands in your way.')
data = open(os.path.join(DST, 'comic-data.js')).read()
real = data.count('{ img: "img/page')
with open(os.path.join(DST, 'comic-data.js'), 'a') as fh:
    fh.write('// added by the game: the chapters as the game uses them (granny-comic/data.js), their music, and the chapter menu text\n')
    fh.write('window.COMIC.chapters = %s;\nwindow.COMIC.tracks = %s;\nwindow.COMIC.totalPages = %d;\nwindow.COMIC.game = { real: %d, about: %s };\n'
             % (json.dumps(chapters, ensure_ascii=False), json.dumps(tracks), CH[-1]['from'] + CH[-1]['len'] - 1, real, json.dumps(ABOUT, ensure_ascii=False)))
for f in ('game.js', 'game.css', 'game-music.js'): shutil.copy(os.path.join('tools', 'comic-game', f), os.path.join(DST, f))
h = open(os.path.join(DST, 'index.html')).read()
def put(a, b):
    global h
    if h.count(a) != 1: raise SystemExit('sync-comic: the reader changed, cannot find %r' % a[:60])
    h = h.replace(a, b)
put('</head>', '<link rel="stylesheet" href="game.css">\n</head>')
put('function goPage(n,noCard){\n', 'function goPage(n,noCard){\n  if(window.GAME_GATE&&!window.GAME_GATE(n))return;\n')
put('</body>', '<script src="game.js"></script>\n</body>')
put('<script src="comic-data.js"></script>\n', '<script src="comic-data.js"></script>\n<script src="game-music.js"></script>\n')
put('function music(p){\n', 'function music(p){\n  if(window.GAME_MUSIC)return window.GAME_MUSIC(p);\n')
open(os.path.join(DST, 'index.html'), 'w').write(h)
print('comic synced:', sum(len(fs) for _, _, fs in os.walk(DST)), 'files')
