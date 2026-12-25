# Checks every card, example, grammar base and grammar target against pypinyin, one syllable at a time.
# Spoken-sandhi rules allowed: 不 -> bú before a 4th tone, 一 -> yí/yì by the next tone (yī when counting),
# neutral tones on non-initial syllables and particles, erhua r, and 3rd-tone sandhi (3+3 -> 2+3).
# Also checks the card and drill schema, the 60-day ladder and that all 300 HSK 1 words are used.
import json, subprocess, sys, unicodedata
from pathlib import Path
from pypinyin import lazy_pinyin, Style

R = Path(__file__).resolve().parent.parent
def js(files, expr):
    src = ''.join((R / f).read_text() + ';\n' for f in files)
    return json.loads(subprocess.check_output(['node', '-e', f'const fs=require("fs");console.log(JSON.stringify(eval({json.dumps(src + expr)})))']))
DECK, DAYS, PACKS = js(['deck.js'], '[DECK,DAYS,PACKS]')
GRAMMAR = js(['grammar.js'], 'GRAMMAR')

TONES = {'̄': 1, '́': 2, '̌': 3, '̀': 4}
PARTICLES = set('了的地得吗呢吧啊嘛啦呗个着过里上下来去')  # may stand alone with no tone
# Readings pypinyin may not pick in context. Each one is a real reading of the character.
ALT = {'只': ['zhī', 'zhǐ'], '了': ['le', 'liǎo'], '喂': ['wéi', 'wèi'], '得': ['de', 'dé', 'děi'], '地': ['de', 'dì'],
       '还': ['hái', 'huán'], '都': ['dōu', 'dū'], '觉': ['jué', 'jiào'], '谁': ['shéi', 'shuí'], '哪': ['nǎ', 'něi'], '那': ['nà', 'nèi'],
       '这': ['zhè', 'zhèi'], '和': ['hé'], '少': ['shǎo'], '便': ['pián', 'biàn'], '空': ['kòng', 'kōng'], '看': ['kàn'], '假': ['jià']}
def cjk(c): return '一' <= c <= '鿿'
def letters(s):
    out, start = [], True
    for ch in unicodedata.normalize('NFD', s.lower()):
        if ch in TONES and out: out[-1][1] = TONES[ch]
        elif ch == '̈' and out: out[-1][0] = 'v'
        elif 'a' <= ch <= 'z': out.append([ch, 0, start]); start = False
        elif ch != '.': start = True   # '.' joins syllables of one word
    return out
def split(reading):
    base, tone = '', 0
    for ch in unicodedata.normalize('NFD', reading.lower()):
        if ch in TONES: tone = TONES[ch]
        elif ch == '̈': base = base[:-1] + 'v'
        elif 'a' <= ch <= 'z': base += ch
    return base, tone

def check(hz, py):
    chars = [c for c in hz if cjk(c)]
    tool = [split(r) for r in lazy_pinyin(''.join(chars), style=Style.TONE)]
    if len(tool) != len(chars): return [f'tool gave {len(tool)} syllables for {len(chars)} characters']
    cands = []
    for i, c in enumerate(chars):
        opts = [tool[i]] + [split(a) for a in ALT.get(c, [])]
        if c == '儿' and i: opts.append(('r', 0))
        if c == '一': opts.append(('yi', -1))
        if c == '不': opts.append(('bu', -1))
        cands.append(opts)
    L = letters(py)
    def go(i, p):
        if i == len(chars): return [] if p == len(L) else None
        seen = set()
        for base, _ in cands[i]:
            if base in seen: continue
            seen.add(base)
            if ''.join(x[0] for x in L[p:p + len(base)]) == base:
                rest = go(i + 1, p + len(base))
                if rest is not None: return [(p, len(base), base)] + rest
        return None
    al = go(0, 0)
    if al is None: return [f'letters do not line up: tool {" ".join(b + str(t) for b, t in tool)}']
    bad = []
    for i, (p, n, base) in enumerate(al):
        c, t = chars[i], tool[i][1]
        card = max(x[1] for x in L[p:p + n]); start = L[p][2]
        nxt = tool[i + 1][1] if i + 1 < len(chars) else None
        ok_tones = {tn for b, tn in cands[i] if b == base and tn >= 0}
        if c == '不': ok = card == (2 if nxt == 4 else 4) or (card == 0 and not start)
        elif c == '一':  # yī when counting, in dates and ordinals; otherwise yí before a 4th tone, yì before the rest
            counting = nxt is None or (i and chars[i - 1] in '第十期') or (i + 1 < len(chars) and chars[i + 1] in '一二三四五六七八九十月号')
            ok = (card == 1 and counting) or (not counting and card == (2 if nxt == 4 else 4))
        elif base == 'r' and c == '儿': ok = True
        elif c == '只' and i and chars[i - 1] in '这那哪一两二三四五六七八九十几': ok = base == 'zhi' and card == 1  # measure word
        else: ok = card in ok_tones or (card == 0 and (not start or c in PARTICLES)) or (card == 2 and t == 3 and nxt == 3)
        if not ok: bad.append(f'{c}: wrote tone {card}, tool says {base}{t}')
    return bad

errors, checked = [], 0
def run(where, hz, py):
    global checked
    checked += 1
    for e in check(hz, py): errors.append(f'{where} {hz} | {py} | {e}')

# deck schema and ladder
KEYS = {'id', 'hz', 'py', 'en', 'cue', 'ex', 'tip'}
assert len(DECK) == 300, len(DECK)
assert len({c['id'] for c in DECK}) == 300, 'card ids must be unique'
assert len({c['hz'] for c in DECK}) == 300, 'card characters must be unique'
for c in DECK:
    assert KEYS <= set(c) and set(c) <= KEYS | {'pic', 'dots', 'hear'}, c['id']
    assert ('pic' in c) != ('dots' in c), c['id']
    assert len(c['ex']) == 3 and all(c['ex']), c['id']
    assert all(isinstance(c[k], str) and c[k].strip() for k in ('hz', 'py', 'en', 'cue', 'tip')), c['id']
    run(f"card {c['id']}", c['hz'], c['py']); run(f"example {c['id']}", c['ex'][0], c['ex'][1])
assert len(DAYS) == 60 and all(DAYS)
assert PACKS[0][1] == 1 and PACKS[-1][2] == 60 and all(a[2] + 1 == b[1] for a, b in zip(PACKS, PACKS[1:])), 'packs must cover days 1-60 in order'
first40 = ['bukeqi', 'liu', 'jia', 'jian', 'ling', 'si', 'shi', 'jiu', 'qi', 'liang', 'xiexie', 'duibuqi', 'meiguanxi', 'qingwen', 'zaijian', 'yao', 'xihuan', 'buyao', 'duoshao', 'gui',
           'shui', 'cha', 'mifan', 'haochi', 'beizi', 'zhege', 'nage', 'mao', 'gou', 'piaoliang', 'jintian', 'mingtian', 'zuotian', 'xianzai', 'zaoshang', 'qu', 'che', 'yiyuan', 'chaoshi', 'nar']
assert [c['id'] for c in DECK[:40]] == first40, 'the first 40 ids must keep their places so saved progress still matches'

# grammar schema
GKEYS = {'id', 'base', 'do', 'hz', 'py', 'en', 'note'}
assert len(GRAMMAR) == 18 and [g['ch'] for g in GRAMMAR] == list(range(1, 19))
ids = [d['id'] for g in GRAMMAR for d in g['drills']]
assert len(ids) == len(set(ids)), 'drill ids must be unique'
for g in GRAMMAR:
    assert g['title'] and g['key'] and 5 <= len(g['drills']) <= 6, g['ch']
    for d in g['drills']:
        assert set(d) == GKEYS and len(d['base']) == 3 and all(d['base']), d['id']
        run(f"drill {d['id']} base", d['base'][0], d['base'][1]); run(f"drill {d['id']}", d['hz'], d['py'])

# HSK 1 coverage: every word appears in a card or one of its examples
text = '\n'.join(c['hz'] + '\n' + c['ex'][0] for c in DECK)
hsk = (R / 'tests/hsk1.txt').read_text().split()
missing = [w for w in hsk if w not in text]

print(f'cards {len(DECK)}, days {len(DAYS)}, chapters {len(GRAMMAR)}, drills {len(ids)}')
print(f'pinyin lines checked {checked}, problems {len(errors)}')
for e in errors: print(' ', e)
print(f'HSK 1 words used {len(hsk) - len(missing)}/{len(hsk)}', 'missing: ' + ' '.join(missing) if missing else '')
if errors or missing: sys.exit(1)
print('PASS pinyin')
