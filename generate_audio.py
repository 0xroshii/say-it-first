"""Render neural Mandarin clips into audio/ and write audio/manifest.json.

Covers every card word, "hear" prompt and example sentence in deck.js (voice Xiaoxiao) and every grammar
target sentence in grammar.js (voice Yunxi), each at normal speed (+0%) and slow (-25%).
Clips that already exist are skipped, so re-running only renders new or changed text.
MP3s no longer named in the manifest are deleted.

Needs the edge-tts package and network access to Microsoft's speech service:
    <python with edge_tts> generate_audio.py
"""
import asyncio, hashlib, json, subprocess, sys
from pathlib import Path
import edge_tts

R = Path(__file__).resolve().parent
OUT = R / 'audio'
VOICES = {'cards': 'zh-CN-XiaoxiaoNeural', 'grammar': 'zh-CN-YunxiNeural'}
RATES = {'n': '+0%', 's': '-25%'}
LIMIT = 6

def load():
    src = (R / 'deck.js').read_text() + ';\n' + (R / 'grammar.js').read_text() + ';\n[DECK,GRAMMAR]'
    return json.loads(subprocess.check_output(['node', '-e', f'console.log(JSON.stringify(eval({json.dumps(src)})))']))

def texts():
    deck, grammar = load(); out = {}
    for c in deck:
        for t in (c['hz'], c.get('hear'), c['ex'][0]):
            if t: out.setdefault(t, VOICES['cards'])
    for g in grammar:
        for d in g['drills']: out.setdefault(d['hz'], VOICES['grammar'])
    return out

async def render(text, voice, rate, path, sem, tally):
    if path.exists() and path.stat().st_size > 1000: tally['cached'] += 1; return
    async with sem:
        err = None
        for attempt in range(5):
            try:
                tmp = path.with_suffix('.part')
                await edge_tts.Communicate(text, voice, rate=rate).save(str(tmp))
                if tmp.stat().st_size < 1000: raise RuntimeError('clip too small')
                tmp.rename(path); tally['made'] += 1; return
            except Exception as e:
                err = e; await asyncio.sleep(1 + 2 * attempt)
        tally['failed'].append(f'{text} ({rate}): {err}')

async def main():
    OUT.mkdir(exist_ok=True)
    want, clips, jobs = texts(), {}, []
    sem, tally = asyncio.Semaphore(LIMIT), {'made': 0, 'cached': 0, 'failed': []}
    for text, voice in want.items():
        h = hashlib.sha1(f'{voice}|{text}'.encode()).hexdigest()[:12]
        clips[text] = {k: f'{h}-{k}.mp3' for k in RATES}
        for k, rate in RATES.items(): jobs.append(render(text, voice, rate, OUT / clips[text][k], sem, tally))
    await asyncio.gather(*jobs)
    if tally['failed']:
        print('FAILED', len(tally['failed'])); print('\n'.join(tally['failed'][:20])); sys.exit(1)
    keep = {f for c in clips.values() for f in c.values()}
    stale = [p for p in OUT.glob('*.mp3') if p.name not in keep]
    for p in stale: p.unlink()
    for p in OUT.glob('*.part'): p.unlink()
    (OUT / 'manifest.json').write_text(json.dumps({'voices': VOICES, 'rates': RATES, 'clips': clips}, ensure_ascii=False, indent=0))
    size = sum(p.stat().st_size for p in OUT.glob('*.mp3'))
    print(f"texts {len(clips)}, clips {len(keep)} (made {tally['made']}, cached {tally['cached']}, removed {len(stale)}), {size / 1e6:.1f} MB")

asyncio.run(main())
