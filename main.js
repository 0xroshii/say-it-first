{
const $app = document.getElementById('app'), KEY = 'say-it-first.v1';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const card = id => DECK.find(c => c.id === id);
const flat = c => c.py.replace(/\./g, '');

/* ---------- saved progress (never includes recordings) ---------- */
let S = { words: {}, days: [], hanzi: false }, canSave = true;
function load() {
  try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && typeof o.words === 'object' && o.words) S = { words: o.words, days: Array.isArray(o.days) ? o.days : [], hanzi: !!o.hanzi }; } catch (e) {}
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); canSave = true; } catch (e) { canSave = false; } }
load();

/* ---------- Chinese voice ---------- */
let voice = null, voicesKnown = false, talk = 0;
function pickVoice() {
  if (!('speechSynthesis' in window)) { voicesKnown = true; return; }
  const vs = speechSynthesis.getVoices(); if (vs.length) voicesKnown = true;
  voice = vs.find(v => /zh[-_]CN/i.test(v.lang)) || vs.find(v => /^zh/i.test(v.lang) && !/HK|TW/i.test(v.lang)) || null;
}
pickVoice();
if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = () => { pickVoice(); if (screen === 'home') home(); };
setTimeout(() => { if (!voicesKnown) { voicesKnown = true; pickVoice(); if (screen === 'home') home(); } }, 2500);
function hush() { talk++; try { speechSynthesis.cancel(); } catch (e) {} if (player) { player.onended = null; player.pause(); player = null; } }
function say(text, rate = .85) {
  hush(); if (!('speechSynthesis' in window)) return;
  if (!voice) pickVoice();
  const u = new SpeechSynthesisUtterance(text); u.lang = 'zh-CN'; if (voice) u.voice = voice; u.rate = rate;
  speechSynthesis.speak(u);
}

/* ---------- recording: kept in memory for one card only ---------- */
let rec = null, stream = null, takeUrl = null, player = null, recTimer = 0, micMsg = '', attempt = 0;
const canRecord = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
function dropTake() { if (takeUrl) URL.revokeObjectURL(takeUrl); takeUrl = null; }
function freeMic() { clearTimeout(recTimer); if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; }
function cancelRec() { attempt++; if (rec) { rec.onstop = null; rec.ondataavailable = null; try { if (rec.state !== 'inactive') rec.stop(); } catch (e) {} rec = null; } freeMic(); }
async function startRec() {
  hush(); cancelRec(); dropTake(); micMsg = ''; const mine = attempt;
  R.phase = 'asking'; round();
  try {
    const st = await navigator.mediaDevices.getUserMedia({ audio: true });
    if (mine !== attempt) { st.getTracks().forEach(t => t.stop()); return; }
    stream = st; const parts = [];
    rec = new MediaRecorder(st);
    rec.ondataavailable = e => { if (e.data && e.data.size) parts.push(e.data); };
    rec.onstop = () => {
      const type = (rec && rec.mimeType) || (parts[0] && parts[0].type) || '';
      rec = null; freeMic(); if (mine !== attempt) return;
      if (parts.length) takeUrl = URL.createObjectURL(new Blob(parts, { type })); else micMsg = 'Nothing was recorded that time. You can still rate yourself from memory.';
      reveal();
    };
    rec.start(); R.phase = 'recording'; round();
    recTimer = setTimeout(stopRec, 8000);
  } catch (e) {
    if (mine !== attempt) return;
    cancelRec(); R.phase = 'ask'; R.noMic = true;
    micMsg = e && e.name === 'NotAllowedError' ? 'The microphone is blocked for this page. Say it aloud, then tap “I said it”.' : 'No microphone available. Say it aloud, then tap “I said it”.';
    round();
  }
}
function stopRec() { clearTimeout(recTimer); if (rec && rec.state !== 'inactive') rec.stop(); }
function playMine(thenAnswer) {
  hush(); if (!takeUrl) return; const c = card(R.queue[0]), mine = talk;
  const failed = () => { if (mine !== talk) return; micMsg = 'Your recording could not be played back. Hear the answer and rate from memory.'; dropTake(); round(); };
  player = new Audio(takeUrl); player.onended = () => { if (mine === talk && thenAnswer) say(c.hz); };
  player.onerror = failed; player.play().catch(failed);
}
document.addEventListener('visibilitychange', () => { if (document.hidden) { hush(); if (R && (R.phase === 'recording' || R.phase === 'asking')) { cancelRec(); R.phase = 'ask'; round(); } } });
addEventListener('pagehide', () => { hush(); cancelRec(); });

/* ---------- drawing ---------- */
let screen = 'home', R = null;
function tone(s) { const m = s.normalize('NFD'); return /\u0304/.test(m) ? 1 : /\u0301/.test(m) ? 2 : /\u030c/.test(m) ? 3 : /\u0300/.test(m) ? 4 : 0; }
const pinyin = c => c.py.split(' ').map(w => w.split('.').map(s => `<span class="t${tone(s)}">${s}</span>`).join('')).join(' ');
const pic = c => c.dots ? `<div class="dots" role="img" aria-label="Dots to count">${'<i></i>'.repeat(c.dots)}</div>` : `<div class="pic" aria-hidden="true">${esc(c.pic)}</div>`;
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
function when(due, today) { const n = due - today; return n <= 0 ? 'today' : n === 1 ? 'tomorrow' : `in ${n} days`; }
function show(name, html) { screen = name; $app.innerHTML = html; }
function on(act, fn) { $app.querySelectorAll(`[data-act="${act}"]`).forEach(b => b.onclick = fn); }

function home() {
  const t = dayNumber(), ask = Shared.wanted('say-it-first'), p = planDay(DECK, S.words, t, c => ask(c.hz)), n = p.reviews.length + p.fresh.length;
  const known = DECK.filter(c => S.words[c.id]);
  const parts = [p.reviews.length && plural(p.reviews.length, 'review'), p.fresh.length && plural(p.fresh.length, 'new word')].filter(Boolean).join(' and ');
  const next = known.length ? Math.min(...known.map(c => S.words[c.id].due)) : t;
  const nextDay = known.length < DECK.length ? t + 1 : Math.max(next, t + 1);
  show('home', `<h1>Say It First</h1><p class="lead">See it, say it in Mandarin, then hear the answer.</p>
  ${voicesKnown && !voice ? '<p class="note">No Mandarin voice found, so answers may be silent or sound wrong. On iPhone or Mac, add a Chinese (China mainland) voice under Settings, Accessibility, Spoken Content.</p>' : ''}
  ${canSave ? '' : '<p class="note">This browser is not saving progress. Private browsing can cause that.</p>'}
  <section class="card stack">${n ? `<h2>Today: ${parts}</h2><button class="main" data-act="start">Start speaking</button>`
    : `<h2>Done for today</h2><p>Your next words are ready ${when(nextDay, t)}.</p>`}
  ${known.length ? `<button data-act="extra">Practise my weakest five</button>` : ''}
  <p class="soft">${known.length ? `${plural(S.days.length, 'day')} practised, ${known.length} of ${DECK.length} words started.` : 'Your recordings are never saved or sent anywhere. Each one is dropped when you move on.'}</p></section>
  ${known.length ? `<details class="card"><summary>My words</summary><ul>${known.map(c => `<li><span><b>${flat(c)}</b> ${esc(c.en)}</span><span>${when(S.words[c.id].due, t)}</span></li>`).join('')}</ul></details>
  <button data-act="copy">Copy my progress</button><div id="copied"></div>` : ''}
  <button class="plain onjade" data-act="hz" aria-pressed="${S.hanzi}">${S.hanzi ? 'Hide' : 'Show'} Chinese characters in answers</button>`);
  on('start', () => begin([...p.reviews, ...p.fresh].map(c => c.id), false));
  on('extra', () => begin(known.slice().sort((a, b) => S.words[b.id].missed - S.words[a.id].missed || S.words[a.id].step - S.words[b.id].step).slice(0, 5).map(c => c.id), true));
  on('hz', () => { S.hanzi = !S.hanzi; save(); home(); });
  on('copy', copy);
}
function begin(ids, extra) { const ask = Shared.wanted('say-it-first'); micMsg = ''; R = { from: Object.fromEntries(ids.map(i => [i, ask(card(i).hz)])), queue: ids, total: ids.length, extra, first: {}, phase: 'ask', noMic: !canRecord }; round(); }
function leave() { hush(); cancelRec(); dropTake(); R = null; home(); }

function round() {
  if (!R) return;
  const c = card(R.queue[0]), t = dayNumber(), again = R.first[c.id], done = R.total - new Set(R.queue).size;
  const sylls = c.py.split(/[ .]/).length;
  const top = `<div class="top"><button data-act="leave">Stop</button><div class="bar" role="progressbar" aria-label="Words finished" aria-valuemin="0" aria-valuemax="${R.total}" aria-valuenow="${done}"><i style="width:${100 * done / R.total}%"></i></div><span>${done}/${R.total}</span></div>`;
  const note = micMsg ? `<p class="note">${micMsg}</p>` : '';
  if (R.phase !== 'answer') {
    const tag = again ? 'Try it once more' : R.extra ? 'Extra practice' : R.from[c.id] ? `Missed in ${R.from[c.id]}` : S.words[c.id] ? 'Review' : 'New word';
    const live = R.phase === 'recording', asking = R.phase === 'asking';
    show('round', `${top}<section class="card prompt"><span class="tag">${tag}</span>${pic(c)}<h2>${esc(c.cue)}</h2>
    <span class="soft">${plural(sylls, 'syllable')}</span>${c.hear && !live && !asking ? `<button data-act="hear">Hear them</button>` : ''}</section>${note}
    ${live ? `<button class="main rec" data-act="stop">Recording. Tap when done</button>` : asking ? `<button class="main" disabled>Waiting for the microphone</button>`
      : R.noMic ? `<button class="main" data-act="said">I said it</button>` : `<button class="main" data-act="rec">Record myself</button>`}
    ${live || asking ? '' : `<div class="row">${R.noMic ? (canRecord ? '<button class="plain onjade" data-act="rec">Try the microphone</button>' : '') : '<button class="plain onjade" data-act="said">I said it aloud</button>'}<button class="plain onjade" data-act="dunno">I don’t know it</button></div>`}`);
  } else {
    const grade = (r, label) => `<button data-act="${r}">${label}<small>${R.extra || again ? (r === 'miss' ? 'try again' : 'done') : when(schedule(S.words[c.id], r, t).due, t)}</small></button>`;
    show('round', `${top}<section class="card stack"><div><div class="py">${pinyin(c)}</div>${S.hanzi ? `<div class="hz" lang="zh-CN">${c.hz}</div>` : ''}<p>${esc(c.en)}</p></div>
    <div class="row"><button data-act="ans">Hear it</button><button data-act="slow">Slowly</button></div>
    ${takeUrl ? `<div class="row"><button data-act="mine">Play mine</button><button data-act="both">Mine, then it</button></div>` : ''}
    <p class="tip">${esc(c.tip)}</p>
    <div class="ex"><div><b>${esc(c.ex[1])}</b>${S.hanzi ? `<span lang="zh-CN">${c.ex[0]}</span><br>` : ''}<span class="soft">${esc(c.ex[2])}</span></div><button data-act="ex" aria-label="Hear the example sentence">Hear</button></div></section>${note}
    ${R.dunno ? `<button class="main" data-act="miss">Next word. Ask me again soon</button>` : `<p class="rate">How did yours compare?</p><div class="row grade">${grade('miss', 'Missed it')}${grade('close', 'Close')}${grade('got', 'Got it')}</div>`}`);
  }
  on('leave', leave); on('rec', startRec); on('stop', stopRec); on('hear', () => say(c.hear));
  on('said', reveal); on('dunno', () => { R.dunno = true; reveal(); });
  on('ans', () => say(c.hz)); on('slow', () => say(c.hz, .5)); on('ex', () => say(c.ex[0], .75));
  on('mine', () => playMine(false)); on('both', () => playMine(true));
  for (const r of ['miss', 'close', 'got']) on(r, () => rate(r));
}
function reveal() { if (!R) return; const c = card(R.queue[0]); R.phase = 'answer'; round(); scrollTo(0, 0); document.getElementById('live').textContent = `${flat(c)}, ${c.en}`; say(c.hz); }
function rate(r) {
  hush(); const id = R.queue.shift(), t = dayNumber();
  // Only the first try counts. Retries in the same round are practice.
  if (!R.first[id]) {
    R.first[id] = r;
    if (!R.extra) { S.words[id] = schedule(S.words[id], r, t); }
    if (!S.days.includes(t)) S.days.push(t);
    save(); const c = card(id); Shared.note('say-it-first', { hz: c.hz, py: flat(c), en: c.en }, r === 'close' ? null : r === 'got');
  }
  if (r === 'miss') R.queue.splice(Math.min(2, R.queue.length), 0, id);
  dropTake(); micMsg = ''; R.dunno = false; R.phase = 'ask'; scrollTo(0, 0);
  if (R.queue.length) round(); else finish();
}
function finish() {
  const ids = Object.keys(R.first), got = ids.filter(i => R.first[i] === 'got').length, t = dayNumber(), extra = R.extra; R = null; Shared.done('say-it-first');
  const label = { got: 'got it', close: 'close', miss: 'missed' };
  show('end', `<h1>${extra ? 'Extra practice done' : 'That’s today done'}</h1><p class="lead">You said ${got} of ${ids.length} right on the first try, by your own rating.</p>
  <section class="card"><ul style="margin:0">${ids.map(i => { const c = card(i); return `<li><span><b>${flat(c)}</b> ${esc(c.en)}</span><span>${extra ? '' : label[S.words[i].last] + ', '}${when(S.words[i].due, t)}</span></li>`; }).join('')}</ul></section>
  <button class="main" data-act="home">Finish</button><button data-act="copy">Copy my progress</button><div id="copied"></div>`);
  on('home', home); on('copy', copy); scrollTo(0, 0);
}
function report() {
  const t = dayNumber(), d = new Date(), iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const known = DECK.filter(c => S.words[c.id]), hard = known.filter(c => S.words[c.id].missed).sort((a, b) => S.words[b.id].missed - S.words[a.id].missed);
  const name = c => `${c.hz} ${flat(c)} (${c.en})`;
  return `### ${iso}: Say It First\n- Days practised: ${S.days.length}\n- Words started: ${known.length}/${DECK.length}\n- Most missed: ${hard.slice(0, 8).map(c => `${name(c)} x${S.words[c.id].missed}`).join('; ') || 'none'}\n- Last rating: ${known.map(c => `${name(c)} ${S.words[c.id].last}, next ${when(S.words[c.id].due, t)}`).join('; ')}\n- Self-rated spoken recall. Tones not checked by the game.`;
}
async function copy() {
  const box = document.getElementById('copied'), text = report();
  try { await navigator.clipboard.writeText(text); box.innerHTML = '<p class="note" role="status">Copied. Paste it into your study notes.</p>'; }
  catch (e) { box.innerHTML = '<p class="note">Copying was blocked. Select the text below instead.</p><textarea rows="7" readonly></textarea>'; const a = box.querySelector('textarea'); a.value = text; a.focus(); a.select(); }
}
home();
}
