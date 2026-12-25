# Say It First

**Play Live:** https://0xroshii.github.io/say-it-first/

A short daily Mandarin speaking round for beginners. See a picture or situation, say it aloud, hear the answer, compare your recording, rate yourself.

Words you miss here also come up more in the other Mandarin games on this site ([Say It First](https://0xroshii.github.io/say-it-first/), [Tone Trainer](https://0xroshii.github.io/tone-trainer/), [Delivery Run](https://0xroshii.github.io/delivery-run/)), through a list kept only in your browser.

## Highlights
- **A 60-day ladder of 300 cards, five new a day**, covering all 300 New HSK 3.0 Level 1 words plus personal extras (fizzy drinks, chocolate ice cream, stock and day trading, rescue phrases like "can you speak a bit slower?"). Each card has a situational cue, tone-colored pinyin with spoken 不/一 sandhi, a pronunciation tip and an example sentence. Chinese characters are optional.
- **Browse all words** by pack, day and status (started, not started, missed). Tap a word to hear it.
- **Grammar Reflex (18 chapters):** 108 spoken transformation drills, six per chapter of *Conversational Chinese Grammar*. See a base sentence and an instruction ("Add the place: at home", "Flip to: already finished"), say the new sentence, then check the pinyin, characters and a one-line rule. Covers sentence stacking, questions, 的/地/得, 了, 就 vs 才, 把, 比, 一点儿 vs 有点儿, complements and connectors. Same review schedule as the words.
- **Neural Mandarin audio:** answers, examples and grammar targets play pre-rendered clips (normal and slow), with the device voice as an instant fallback.
- **Scheduled review:** missed words return tomorrow, close ones in 2 days. A new word you already know returns in 7 days, then 16, 35 and 70. After a miss the steps are 3, 7, 16, 35, 70.
- **Private:** recordings stay in memory for one card and are never saved or sent. Progress is saved only in your browser.
- **Works without a microphone:** say it aloud and tap "I said it aloud".

Ratings are your own; the game does not check tones. Answers play recorded neural voices from `audio/`. When a clip is missing, and in the single offline file, the device's Mandarin (`zh-CN`) voice is used instead.

## Run Locally
```bash
python3 -m http.server 8080
```

## Develop
Words and the 60-day themes are in `deck.js`, grammar drills in `grammar.js`, the review schedule in `schedule.js`, the screens in `main.js` and `app.html`. After a change, render any new audio (needs a Python with `edge-tts`; existing clips are kept), then rebuild `index.html` and the single offline file `dist/say-it-first.html`:

```bash
python generate_audio.py
python3 build.py
```

Tests:

```bash
node --test tests/schedule.test.js
uv run --no-project --with pypinyin python tests/pinyin.py
for part in round grammar audio cards edge; do uv run --no-project --with playwright python tests/play.py . $part; done
```

## License
[MIT License](LICENSE)
