#!/usr/bin/env python3
"""Decode base64 asset files (*.b64.txt) back to binary images/video.
Binary assets are stored base64-encoded so the repo could be pushed through
a text-only API. Run once after cloning, then serve the folder."""
import base64, os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
count = 0
for dp, dn, fn in os.walk(root):
    for f in fn:
        if f.endswith('.b64.txt'):
            p = os.path.join(dp, f)
            out = p[:-len('.b64.txt')]
            with open(p) as fh: data = base64.b64decode(fh.read())
            with open(out, 'wb') as fh: fh.write(data)
            count += 1
print(f'decoded {count} assets')
