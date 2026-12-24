# Say It First

**Play Live:** https://0xroshii.github.io/say-it-first/

A short daily Mandarin speaking round for beginners. See a picture or situation, say it aloud, hear the answer, compare your recording, rate yourself.

Words you miss here also come up more in the other Mandarin games on this site ([Say It First](https://0xroshii.github.io/say-it-first/), [Tone Trainer](https://0xroshii.github.io/tone-trainer/), [Delivery Run](https://0xroshii.github.io/delivery-run/)), through a list kept only in your browser.

## Highlights
- **40 words, five new a day**, each with tone-colored pinyin, a pronunciation tip and an example sentence. Chinese characters are optional.
- **Scheduled review:** missed words return tomorrow, close ones in 2 days. A new word you already know returns in 7 days, then 16, 35 and 70. After a miss the steps are 3, 7, 16, 35, 70.
- **Private:** recordings stay in memory for one card and are never saved or sent. Progress is saved only in your browser.
- **Works without a microphone:** say it aloud and tap "I said it aloud".

Ratings are your own; the game does not check tones. Answers use your device's Mandarin (`zh-CN`) voice.

## Run Locally
```bash
python3 -m http.server 8080
```

## Develop
Words are in `deck.js`, the review schedule in `schedule.js`, the screens in `main.js` and `app.html`. After a change, rebuild `index.html` and the single offline file `dist/say-it-first.html`:

```bash
python3 build.py
```

Tests:

```bash
node --test tests/schedule.test.js
uv run --no-project --with pypinyin python tests/pinyin.py
for part in round cards edge; do uv run --no-project --with playwright python tests/play.py . $part; done
```

## License
[MIT License](LICENSE)
