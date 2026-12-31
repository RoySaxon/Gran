#!/usr/bin/env python3
# Roy 31 Dec: the release, a copy of the working game with every developer tool gone and no way to turn one on. The working copy
# (this repo, roysaxon.github.io/Gran) keeps its tools. Run from the repo: python3 tools/make-release.py [out_dir]
# What changes in the copy:
#   DEV is false for good, and the Developer mode button is taken out of Settings (DEV_TOOLS.md lists what that switches off)
#   saved data and the offline cache use their own names (dgr- not gvh-), so the release and the working copy never share a save,
#   even on the same web address
#   working files stay behind: DEV_TOOLS.md, tools/, orig-* pictures
import json, os, re, shutil, sys, zipfile, hashlib, subprocess
OUT = sys.argv[1] if len(sys.argv) > 1 else '/mnt/project-files/release/dawn-of-the-granny'
SKIP = re.compile(r'^(DEV_TOOLS\.md|tools/|orig-|\.git)')
if os.path.isdir(OUT): shutil.rmtree(OUT)
os.makedirs(OUT)
L = json.load(open('files.json'))
files = [p for p in L if not SKIP.match(p)] + ['index.html', 'sw.js', '.nojekyll']
for root, _, fs in os.walk('comic'):
    files += [os.path.join(root, f) for f in fs]
for p in files:
    os.makedirs(os.path.dirname(os.path.join(OUT, p)) or OUT, exist_ok=True); shutil.copy2(p, os.path.join(OUT, p))
def edit(p, pairs):
    s = open(os.path.join(OUT, p), encoding='utf-8').read()
    for a, b, n in pairs:
        c = s.count(a)
        if n is not None and c != n: sys.exit('release: %s: expected %d of %r, found %d' % (p, n, a[:60], c))
        s = s.replace(a, b)
    open(os.path.join(OUT, p), 'w', encoding='utf-8').write(s)
edit('index.html', [
    ("const DEV = (() => { try { return localStorage.getItem('gvh-dev') !== '0'; } catch (_){ return true; } })();", "const DEV = false;   // the release: no developer tools, and no way to turn them on", 1),
    ("var TU = localStorage.getItem('gvh-dev') === '0' && !localStorage.getItem('gvh-inreload');", "var TU = !localStorage.getItem('gvh-inreload');", 1),
    ('<button class="sbuy ureset" type="button" id="m-dev">Developer mode: On</button>\n<p class="mnote" id="m-devnote"></p>\n', '', 1),
    ('gvh-', 'dgr-', None),
])
# no Buy Me a Coffee page yet, so the release shows no coffee lines: the credits block and the line after Jimmy's defeat go (Roy 31 Dec, until he sends the address)
if "COFFEE_URL = 'https://www.buymeacoffee.com/';" in open(os.path.join(OUT, 'index.html'), encoding='utf-8').read():
    edit('index.html', [
        ('<h3>Support the granny</h3>\n<p>This demo is free to play. Enjoyed it? You can buy me a coffee. It unlocks nothing except my everlasting gratitude.</p>\n<a class="mcoffee" id="coffee" href="#" target="_blank" rel="noopener">&#9749; Buy me a coffee</a>\n', '', 1),
        ("ec.hidden = LEVEL !== 4 || ENDLESS;", "ec.hidden = true;", 1),
    ])
edit('sw.js', [('gvh-', 'dgr-', None)])
# its own file list, with the git ids of the files as they are in the copy
ids = {}
for p in files:
    if p in ('index.html', 'sw.js', 'files.json', '.nojekyll') or p.startswith('comic/'): continue
    b = open(os.path.join(OUT, p), 'rb').read(); ids[p] = hashlib.sha1(b'blob %d\0' % len(b) + b).hexdigest()
json.dump(dict(sorted(ids.items())), open(os.path.join(OUT, 'files.json'), 'w'), separators=(',', ':'))
z = OUT.rstrip('/') + '.zip'
with zipfile.ZipFile(z, 'w', zipfile.ZIP_DEFLATED) as zf:
    for root, _, fs in os.walk(OUT):
        for f in fs: full = os.path.join(root, f); zf.write(full, os.path.relpath(full, OUT))
tot = sum(os.path.getsize(os.path.join(r, f)) for r, _, fs in os.walk(OUT) for f in fs)
print('release:', len(files), 'files,', round(tot / 1e6, 1), 'MB ->', OUT, 'and', z, round(os.path.getsize(z) / 1e6, 1), 'MB')
