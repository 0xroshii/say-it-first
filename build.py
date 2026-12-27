"""Join the source files into index.html (the public page) and dist/say-it-first.html (one offline file)."""
from pathlib import Path
r = Path(__file__).parent
page = (r/'app.html').read_text()
for mark, name in (('DECK', 'deck.js'), ('GRAMMAR', 'grammar.js'), ('SCHEDULE', 'schedule.js'), ('SHARED', 'shared.js'), ('MAIN', 'main.js')):
    assert page.count(f'/*{mark}*/') == 1
    page = page.replace(f'/*{mark}*/', (r/name).read_text())
head = '''<meta name="description" content="See it, say it in Mandarin, then hear the answer. A short daily speaking round for beginners.">
<meta property="og:title" content="Say It First">
<meta property="og:description" content="A short daily Mandarin speaking round for beginners.">
<meta property="og:image" content="https://0xroshii.github.io/say-it-first/icon.png">
<link rel="icon" href="icon.png">
<link rel="apple-touch-icon" href="icon.png">
'''
assert page.count('<title>') == 1
(r/'index.html').write_text(page.replace('<title>', head + '<title>'))
(r/'dist').mkdir(exist_ok=True)
manifest_probe = "if (location.protocol !== 'file:' && window.fetch) fetch('audio/manifest.json').then(r => r.ok ? r.json() : null)\n  .then(m => { if (m && m.clips) { clips = m.clips; refresh(); } }).catch(() => {});"
assert page.count(manifest_probe) == 1
(r/'dist/say-it-first.html').write_text(page.replace(manifest_probe, ''))
print(len(page), 'characters')
