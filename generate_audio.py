"""Render neural audio clips into audio/ (zh-CN), audio/th/ (th-TH), or audio/el/ (el-GR).

Covers every card word, "hear" prompt and example sentence plus every grammar target sentence,
each at normal speed (+0%) and slow (-25%).
Clips that already exist are skipped, so re-running only renders new or changed text.
MP3s no longer named in that language's manifest are deleted (only within that language's folder).

Usage:
    uv run --no-project --with edge-tts python generate_audio.py [--lang zh-CN|th-TH|el-GR]
"""
import argparse, asyncio, hashlib, json, subprocess, sys
from pathlib import Path
import edge_tts

R = Path(__file__).resolve().parent
CONFIGS = {
    'zh-CN': {
        'out': R / 'audio',
        'manifest': R / 'audio' / 'manifest.json',
        'voices': {'cards': 'zh-CN-XiaoxiaoNeural', 'grammar': 'zh-CN-YunxiNeural'},
    },
    'th-TH': {
        'out': R / 'audio' / 'th',
        'manifest': R / 'audio' / 'manifest-th.json',
        'voices': {'cards': 'th-TH-PremwadeeNeural', 'grammar': 'th-TH-NiwatNeural'},
    },
    'el-GR': {
        'out': R / 'audio' / 'el',
        'manifest': R / 'audio' / 'manifest-el.json',
        'voices': {'cards': 'el-GR-AthinaNeural', 'grammar': 'el-GR-NestorasNeural'},
    },
}
RATES = {'n': '+0%', 's': '-25%'}
LIMIT = 10


def load(lang):
    if lang == 'zh-CN':
        src = (R / 'deck.js').read_text() + ';\n' + (R / 'grammar.js').read_text() + ';\n[DECK,GRAMMAR]'
    else:
        src = (R / 'packs' / f'{lang}.js').read_text() + f';\n[LANG_PACKS[{json.dumps(lang)}].deck, LANG_PACKS[{json.dumps(lang)}].grammar]'
    return json.loads(subprocess.check_output(['node', '-e', f'console.log(JSON.stringify(eval({json.dumps(src)})))']))


def texts(lang, voices):
    deck, grammar = load(lang)
    out = {}
    for c in deck:
        for t in (c['hz'], c.get('hear'), c['ex'][0]):
            if t:
                out.setdefault(t, voices['cards'])
    for g in grammar:
        for d in g['drills']:
            out.setdefault(d['hz'], voices['grammar'])
    return out


async def render(text, voice, fallback_voice, rate, path, sem, tally):
    if path.exists() and path.stat().st_size > 1000:
        tally['cached'] += 1
        return
    err = None
    alt_rates = ('-24%', '-23%', '-26%') if rate == '-25%' else ('+1%', '-1%', '+2%')
    plan = [(voice, rate), (voice, rate)]
    if fallback_voice and fallback_voice != voice:
        plan += [(fallback_voice, rate), (fallback_voice, rate)]
    for ar in alt_rates:
        plan.append((voice, ar))
        if fallback_voice and fallback_voice != voice:
            plan.append((fallback_voice, ar))
    for attempt, (v, r) in enumerate(plan):
        async with sem:
            try:
                tmp = path.with_suffix('.part')
                await asyncio.wait_for(edge_tts.Communicate(text, v, rate=r).save(str(tmp)), timeout=18)
                if tmp.stat().st_size < 1000:
                    raise RuntimeError('clip too small')
                tmp.rename(path)
                tally['made'] += 1
                if v != voice:
                    tally['fallback'] += 1
                if (tally['made'] + tally['cached']) % 50 == 0:
                    print(f"  progress: made={tally['made']} cached={tally['cached']} fallback={tally['fallback']}", flush=True)
                return
            except Exception as e:
                err = e
        await asyncio.sleep(0.4 + 0.5 * attempt)
    tally['failed'].append(f'{text} ({rate}): {err}')


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--lang', default='zh-CN', choices=sorted(CONFIGS))
    args = ap.parse_args()
    cfg = CONFIGS[args.lang]
    out_dir, manifest_path, voices = cfg['out'], cfg['manifest'], cfg['voices']
    out_dir.mkdir(parents=True, exist_ok=True)
    want, clips, jobs = texts(args.lang, voices), {}, []
    sem, tally = asyncio.Semaphore(LIMIT), {'made': 0, 'cached': 0, 'fallback': 0, 'failed': []}
    for text, voice in want.items():
        h = hashlib.sha1(f'{voice}|{text}'.encode()).hexdigest()[:12]
        clips[text] = {k: f'{h}-{k}.mp3' for k in RATES}
        fb = voices['grammar'] if voice == voices['cards'] else voices['cards']
        for k, rate in RATES.items():
            jobs.append(render(text, voice, fb, rate, out_dir / clips[text][k], sem, tally))
    await asyncio.gather(*jobs)
    if tally['failed']:
        print('FAILED', len(tally['failed']))
        print('\n'.join(tally['failed'][:20]))
        sys.exit(1)
    keep = {f for c in clips.values() for f in c.values()}
    stale = [p for p in out_dir.glob('*.mp3') if p.name not in keep]
    for p in stale:
        p.unlink()
    for p in out_dir.glob('*.part'):
        p.unlink()
    manifest_path.write_text(json.dumps({'voices': voices, 'rates': RATES, 'clips': clips}, ensure_ascii=False, indent=0))
    size = sum(p.stat().st_size for p in out_dir.glob('*.mp3'))
    print(f"[{args.lang}] texts {len(clips)}, clips {len(keep)} (made {tally['made']}, cached {tally['cached']}, fallback {tally['fallback']}, removed {len(stale)}), {size / 1e6:.1f} MB")


asyncio.run(main())
