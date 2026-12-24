# Compare every card and example with pypinyin; differences are printed for a human to judge.
import re,json,subprocess,unicodedata
from pypinyin import lazy_pinyin,Style
d=json.loads(subprocess.check_output(['node','-e','const fs=require("fs");console.log(JSON.stringify(eval(fs.readFileSync("deck.js","utf8")+";DECK")))']))
n=lambda s:re.sub(r"[^\w]","",unicodedata.normalize('NFC',s.lower()))
assert len(d)==40==len({c['id'] for c in d})
for c in d:
    for hz,py in((c['hz'],c['py']),(c['ex'][0],c['ex'][1])):
        got=n(''.join(lazy_pinyin(hz,style=Style.TONE,tone_sandhi=False)))
        if got!=n(py):print(hz,'| card:',py,'| tool:',got)
