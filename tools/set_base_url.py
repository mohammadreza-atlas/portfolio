#!/usr/bin/env python3
"""Switch every absolute URL (canonical, og:*, JSON-LD, sitemap, robots) to a new base.

Usage:
  python3 tools/set_base_url.py https://mohammadreza-atlas.github.io/          # move to root user-site
  python3 tools/set_base_url.py https://example.ir/                           # move to custom domain
Run from the project root. The old base is auto-detected from the homepage canonical.
"""
import re, sys, pathlib

root = pathlib.Path(__file__).resolve().parent.parent
if len(sys.argv) != 2 or not sys.argv[1].startswith('https://'):
    sys.exit(__doc__)
new = sys.argv[1].rstrip('/') + '/'
index = (root / 'index.html').read_text(encoding='utf8')
old = re.search(r'<link rel="canonical" href="([^"]+)"', index).group(1)
if old == new:
    sys.exit('Already using ' + new)
old_enc = old.replace(':', '%3A').replace('/', '%2F')
new_enc = new.replace(':', '%3A').replace('/', '%2F')
n = 0
for p in root.rglob('*'):
    if p.is_file() and p.suffix in {'.html', '.xml', '.txt', '.md', '.js', '.json', '.webmanifest'} and '.git' not in p.parts:
        t = p.read_text(encoding='utf8')
        u = t.replace(old, new).replace(old_enc, new_enc)
        if u != t:
            p.write_text(u, encoding='utf8'); n += 1
print('Updated %d files: %s -> %s' % (n, old, new))
