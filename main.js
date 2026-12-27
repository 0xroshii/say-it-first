{
const $app = document.getElementById('app'), LANG = Shared.LANG, IS_ZH = LANG === 'zh-CN', KEY = Shared.key('say-it-first.v1');
const PACK = !IS_ZH && typeof LANG_PACKS !== 'undefined' && LANG_PACKS[LANG] || null;
const ADECK = PACK ? PACK.deck : DECK, ADAYS = PACK ? PACK.days : DAYS, APACKS = PACK ? PACK.packs : PACKS, AGRAMMAR = PACK ? PACK.grammar : GRAMMAR;
const TOTAL_DAYS = ADAYS.length, LANG_NAME = PACK ? PACK.name : 'Mandarin', SCRIPT_NAME = PACK ? PACK.scriptName : 'Chinese characters', VOICE_HINT = PACK ? PACK.voiceHint : 'Chinese (China mainland)';
const MANIFEST_URL = PACK ? PACK.manifest : 'audio/manifest.json', AUDIO_DIR = PACK ? PACK.audioDir : 'audio/';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const CARDS = new Map(ADECK.map(c => [c.id, c]));
const DRILLS = AGRAMMAR.flatMap(g => g.drills.map(d => Object.assign({ ch: g.ch, title: g.title }, d)));
const DRILL = new Map(DRILLS.map(d => [d.id, d]));
const card = id => CARDS.get(id);
// "." joins syllables of one word. Shown joined, with ’ before a syllable that starts with a vowel (kě’ài).
const VOWEL = /^[aeoāáǎàēéěèōóǒò]/i;
const flat = py => IS_ZH ? py.split('.').reduce((a, s) => a + (VOWEL.test(s) ? '’' : '') + s) : py;
const sylls = py => IS_ZH
  ? py.split(/[ .]/).filter(s => /[a-zü]/i.test(s)).length
  : py.normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[\s-]+/).filter(s => /[a-zɔɛʉəŋ]/i.test(s)).length;

/* ---------- saved progress (never includes recordings) ---------- */
let S = { words: {}, days: [], hanzi: false, grammar: {}, gdays: [] }, canSave = true;
function load() {
  try {
    const o = JSON.parse(localStorage.getItem(KEY));
    if (o && typeof o.words === 'object' && o.words) S = { words: o.words, days: Array.isArray(o.days) ? o.days : [], hanzi: !!o.hanzi,
      grammar: o.grammar && typeof o.grammar === 'object' ? o.grammar : {}, gdays: Array.isArray(o.gdays) ? o.gdays : [] };
  } catch (e) {}
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); canSave = true; } catch (e) { canSave = false; } }
load();

/* ---------- voice: recorded neural clips first, the device voice as fallback ---------- */
let voice = null, voicesKnown = false, talk = 0, clips = null, voiceEl = null;
function pickVoice() {
  if (!('speechSynthesis' in window)) { voicesKnown = true; return; }
  const vs = speechSynthesis.getVoices(); if (vs.length) voicesKnown = true;
  if (IS_ZH) voice = vs.find(v => /zh[-_]CN/i.test(v.lang)) || vs.find(v => /^zh/i.test(v.lang) && !/HK|TW/i.test(v.lang)) || null;
  else if (LANG === 'th-TH') voice = vs.find(v => /th[-_]TH/i.test(v.lang)) || vs.find(v => /^th/i.test(v.lang)) || null;
  else voice = vs.find(v => /el[-_]GR/i.test(v.lang)) || vs.find(v => /^el/i.test(v.lang)) || null;
}
pickVoice();
const refresh = () => { if (screen === 'home') home(); else if (screen === 'grammar') grammarHome(); };
if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = () => { pickVoice(); refresh(); };
setTimeout(() => { if (!voicesKnown) { voicesKnown = true; pickVoice(); refresh(); } }, 2500);
// The single offline file has no audio folder next to it, so it skips straight to the device voice.
if (location.protocol !== 'file:' && window.fetch) fetch(MANIFEST_URL).then(r => r.ok ? r.json() : null)
  .then(m => { if (m && m.clips) { clips = m.clips; refresh(); } }).catch(() => {});
function hush() {
  talk++; try { speechSynthesis.cancel(); } catch (e) {}
  if (player) { player.onended = null; player.pause(); player = null; }
  if (voiceEl) { voiceEl.onerror = null; voiceEl.pause(); voiceEl = null; }
}
function synth(text, rate) {
  if (!('speechSynthesis' in window)) return;
  if (!voice) pickVoice();
  const u = new SpeechSynthesisUtterance(text); u.lang = LANG; if (voice) u.voice = voice; u.rate = rate;
  speechSynthesis.speak(u);
}
function say(text, rate = .85) {
  hush(); const c = clips && clips[text];
  if (!c) return synth(text, rate);
  const mine = talk, el = voiceEl = new Audio(AUDIO_DIR + (rate <= .75 ? c.s : c.n));
  const fall = () => { if (mine !== talk || el !== voiceEl) return; voiceEl = null; synth(text, rate); };
  el.onerror = fall;
  const p = el.play(); if (p) p.catch(e => { if (!e || e.name !== 'AbortError') fall(); });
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
    recTimer = setTimeout(stopRec, R.mode === 'g' ? 12000 : 8000);
  } catch (e) {
    if (mine !== attempt) return;
    cancelRec(); R.phase = 'ask'; R.noMic = true;
    micMsg = e && e.name === 'NotAllowedError' ? 'The microphone is blocked for this page. Say it aloud, then tap “I said it”.' : 'No microphone available. Say it aloud, then tap “I said it”.';
    round();
  }
}
function stopRec() { clearTimeout(recTimer); if (rec && rec.state !== 'inactive') rec.stop(); }
function playMine(thenAnswer) {
  hush(); if (!takeUrl) return; const it = item(R.queue[0]), mine = talk;
  const failed = () => { if (mine !== talk) return; micMsg = 'Your recording could not be played back. Hear the answer and rate from memory.'; dropTake(); round(); };
  player = new Audio(takeUrl); player.onended = () => { if (mine === talk && thenAnswer) say(it.hz); };
  player.onerror = failed; player.play().catch(failed);
}
document.addEventListener('visibilitychange', () => { if (document.hidden) { hush(); if (R && (R.phase === 'recording' || R.phase === 'asking')) { cancelRec(); R.phase = 'ask'; round(); } } });
addEventListener('pagehide', () => { hush(); cancelRec(); });

/* ---------- drawing ---------- */
let screen = 'home', R = null, wf = { pack: 'all', show: 'all' };
const item = id => R && R.mode === 'g' ? DRILL.get(id) : card(id);
function tone(s) { const m = s.normalize('NFD'); return /̄/.test(m) ? 1 : /́/.test(m) ? 2 : /̌/.test(m) ? 3 : /̀/.test(m) ? 4 : 0; }
const pinyin = py => IS_ZH
  ? py.split(' ').map(w => w.split('.').map((s, i) => `<span class="t${tone(s)}">${i && VOWEL.test(s) ? '’' : ''}${esc(s)}</span>`).join('')).join(' ')
  : esc(flat(py));
const icon = path => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;
const mic = icon('M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v4m-4 0h8');
const speaker = icon('M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q6 7 0 14');
const arrow = icon('M12 3v17m-7-7 7 7 7-7');
const clock = 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2';
const chapterIcons = [
  'M3 5h18v4H3zM3 14h7v5H3zm11 0h7v5h-7z', // patterns
  'M3 20V10h6v10zm11 0V4h6v16z', // comparison
  'M3 7h18v10H3zM7 7v4m5-4v6m5-6v4',
  'M3 8h6m-4 4h4m-6 4h6m3-12 10 8-10 8z',
  clock,
  'M3 19h5V5H3M21 19h-5V5h5M6 12h12',
  'M20 11v8H4V5h10M8 11l4 4 9-12',
  'M3 17h18M3 7h18M8 4v6m8 4v6',
  'M2 12h5m10 0h5M7 12l5-5 5 5-5 5z',
  'M4 7h16l-4-4M20 17H4l4 4',
  'M7 8a5 5 0 1 1 8 4q-3 2-3 4m0 4v.3',
  'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  'M10 14a4 4 0 0 1 0-6l4-4a4.25 4.25 0 0 1 6 6l-2 2M14 10a4 4 0 0 1 0 6l-4 4a4.25 4.25 0 0 1-6-6l2-2',
  'M4 5l7 7-7 7m9-14 7 7-7 7',
  'M3 5h6v5H3zm12 9h6v5h-6zM3 17h7m4-10h7',
  'M3 9h10v11H3zM8 9V5h13l-3-3m3 3-3 3',
  'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M6 6l12 12',
  'M3 4h18v13h-9l-6 4v-4H3zM8 11h.1m4 0h.1m4 0h.1'
];
function badge(ch, complete, drill) {
  let path = chapterIcons[(ch - 1) % chapterIcons.length];
  if (IS_ZH && drill === 'g1a') path = clock;
  if (IS_ZH && drill === 'g1b') path = 'M12 22S4 14 4 10a8 8 0 1 1 16 0c0 4-8 12-8 12zM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0';
  return `<span class="badge${complete ? ' seal' : ''}">${icon(complete ? 'M5 12l5 5 9-10' : path)}</span>`;
}
function picture(c) {
  if (c.dots) return `<div class="dots" role="img" aria-label="Dots to count">${'<i></i>'.repeat(c.dots)}</div>`;
  const k = c.art || c.id;
  if (ART[k]) return `<img class="painting ${SCENES.includes(k) ? 'scene' : 'item'}" src="${ART[k]}" alt="">`;
  return `<div class="pic" aria-hidden="true">${esc(c.pic)}</div>`;
}
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const bar = (n, of, label) => `<div class="bar" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="${of}" aria-valuenow="${n}"><i style="width:${of ? 100 * n / of : 0}%"></i></div>`;
function when(due, today) { const n = due - today; return n <= 0 ? 'today' : n === 1 ? 'tomorrow' : `in ${n} days`; }
function show(name, html) { screen = name; $app.innerHTML = html; }
function on(act, fn) { $app.querySelectorAll(`[data-act="${act}"]`).forEach(b => b.onclick = fn); }
const mastered = d => { const w = S.grammar[d.id]; return !!w && w.last !== 'miss' && w.step >= 1; };
const sum = p => [p.reviews.length && plural(p.reviews.length, 'review'), p.fresh.length && plural(p.fresh.length, p.word)].filter(Boolean).join(' and ');
function plans() {
  const t = dayNumber(), ask = Shared.wanted('say-it-first');
  const w = Object.assign(planDay(ADECK, S.words, t, c => ask(c.hz)), { word: 'new word' }), g = Object.assign(planDay(DRILLS, S.grammar, t), { word: 'new drill' });
  return { t, w, g, wn: w.reviews.length + w.fresh.length, gn: g.reviews.length + g.fresh.length };
}
const modes = (cur, P) => `<div class="modes" role="group" aria-label="Practice mode">
  <button data-act="mode-w" aria-pressed="${cur === 'w'}">Today’s Words<small>${P.wn ? `${P.wn} to say` : 'done today'}</small></button>
  <button data-act="mode-g" aria-pressed="${cur === 'g'}">Grammar Reflex (${AGRAMMAR.length} Ch.)<small>${P.gn ? `${P.gn} to say` : 'done today'}</small></button></div>`;
const voiceNote = () => voicesKnown && !voice && !clips ? `<p class="note">No ${LANG_NAME} voice found, so answers may be silent or sound wrong. On iPhone or Mac, add a ${VOICE_HINT} voice under Settings, Accessibility, Spoken Content.</p>` : '';
const saveNote = () => canSave ? '' : '<p class="note">This browser is not saving progress. Private browsing can cause that.</p>';
function wireModes() { on('mode-w', home); on('mode-g', grammarHome); }

function home() {
  const P = plans(), { t, w: p } = P, known = ADECK.filter(c => S.words[c.id]);
  const next = known.length ? Math.min(...known.map(c => S.words[c.id].due)) : t;
  const nextDay = known.length < ADECK.length ? t + 1 : Math.max(next, t + 1);
  const at = ADECK.findIndex(c => !S.words[c.id]), ladder = at < 0 ? `All ${TOTAL_DAYS} days started` : `Day ${dayOf(at)} of ${TOTAL_DAYS}: ${ADAYS[dayOf(at) - 1]}`;
  show('home', `<header class="hero"><img src="${ART['home-cards']}" alt=""><h1>Say It First</h1></header><p class="lead">See it, say it in ${LANG_NAME}, then hear the answer.</p>${modes('w', P)}
  ${voiceNote()}${saveNote()}
  <section class="card stack"><span class="tag">${esc(ladder)}</span>${bar(known.length, ADECK.length, 'Words started')}
  ${P.wn ? `<h2>Today: ${sum(p)}</h2><button class="main" data-act="start">${mic}Start speaking</button>`
    : `<h2>Done for today</h2><p>Your next words are ready ${when(nextDay, t)}.</p>`}
  ${known.length ? `<button data-act="extra">Practise my weakest five</button>` : ''}
  <p class="soft">${known.length ? `${plural(S.days.length, 'day')} practised, ${known.length} of ${ADECK.length} words started.` : 'Your recordings are never saved or sent anywhere. Each one is dropped when you move on.'}</p></section>
  <button data-act="words">${icon('M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14')}Browse all ${ADECK.length} words</button>
  ${known.length || DRILLS.some(d => S.grammar[d.id]) ? `<button data-act="copy">Copy my progress</button><div id="copied"></div>` : ''}
  <button class="plain onjade" data-act="hz" aria-pressed="${S.hanzi}">${S.hanzi ? 'Hide' : 'Show'} ${SCRIPT_NAME} in answers</button>`);
  wireModes();
  on('start', () => begin('w', [...p.reviews, ...p.fresh].map(c => c.id), false));
  on('extra', () => begin('w', weakest(known, S.words), true));
  on('words', words);
  on('hz', () => { S.hanzi = !S.hanzi; save(); home(); });
  on('copy', copy);
}
const weakest = (list, store) => list.slice().sort((a, b) => store[b.id].missed - store[a.id].missed || store[a.id].step - store[b.id].step).slice(0, 5).map(c => c.id);

function grammarHome() {
  const P = plans(), { t, g: p } = P, started = DRILLS.filter(d => S.grammar[d.id]), good = DRILLS.filter(mastered).length;
  show('grammar', `<h1>Grammar Reflex</h1><p class="lead">Read the base sentence, change it as asked, say the new one aloud, then check.</p>${modes('g', P)}
  ${voiceNote()}${saveNote()}
  <section class="card stack"><span class="tag">${good} of ${DRILLS.length} drills mastered across ${AGRAMMAR.length} chapters</span>${bar(good, DRILLS.length, 'Drills mastered')}
  ${P.gn ? `<h2>Today: ${sum(p)}</h2><button class="main" data-act="gstart">${mic}Start grammar round</button>` : `<h2>Grammar done for today</h2><p>Pick a chapter below to keep going.</p>`}
  ${started.length ? `<button data-act="gextra">Practise my weakest five</button>` : ''}</section>
  <section class="card"><h2>Chapters</h2><ul>${AGRAMMAR.map(g => {
    const m = g.drills.filter(mastered).length, s = g.drills.filter(d => S.grammar[d.id]).length;
    return `<li class="chap">${badge(g.ch, m === g.drills.length)}<div><b>${g.ch}. ${esc(g.title)}</b><small>${esc(g.key)}</small>${bar(m, g.drills.length, `Chapter ${g.ch} mastered`)}<small>${m}/${g.drills.length} mastered, ${s} started</small></div><button data-ch="${g.ch}" aria-label="Drill chapter ${g.ch}">Drill</button></li>`;
  }).join('')}</ul></section>`);
  wireModes();
  on('gstart', () => begin('g', [...p.reviews, ...p.fresh].map(d => d.id), false));
  on('gextra', () => begin('g', weakest(started, S.grammar), true));
  $app.querySelectorAll('[data-ch]').forEach(b => b.onclick = () => begin('g', AGRAMMAR[b.dataset.ch - 1].drills.map(d => d.id), false));
}

function words() {
  const t = dayNumber(), started = ADECK.filter(c => S.words[c.id]).length;
  const full = ADAYS.filter((_, d) => ADECK.slice(d * 5, d * 5 + 5).every(c => S.words[c.id])).length;
  const range = wf.pack === 'all' ? [1, TOTAL_DAYS] : APACKS[wf.pack].slice(1);
  const keep = c => { const w = S.words[c.id]; return wf.show === 'all' || (wf.show === 'started' ? !!w : wf.show === 'new' ? !w : !!w && w.missed > 0); };
  let list = '';
  for (let d = range[0]; d <= range[1]; d++) {
    const cs = ADECK.slice((d - 1) * 5, d * 5), shown = cs.filter(keep);
    if (!shown.length) continue;
    list += `<h3><span>Day ${d}: ${esc(ADAYS[d - 1])}</span><span>${cs.filter(c => S.words[c.id]).length}/5</span></h3><ul>${shown.map(c => {
      const w = S.words[c.id];
      return `<li class="w"><button class="wrow" data-say="${esc(c.id)}" aria-label="Hear ${esc(flat(c.py))}, ${esc(c.en)}"><span><b>${esc(flat(c.py))}</b>${S.hanzi ? ` <span lang="${LANG}">${esc(c.hz)}</span>` : ''} ${esc(c.en)}</span><span>${w ? (w.missed ? `missed ${w.missed}, ` : '') + when(w.due, t) : 'new'}</span></button></li>`;
    }).join('')}</ul>`;
  }
  show('words', `<div class="top"><button data-act="back">Back</button><h1 class="sm">Words</h1></div>
  <section class="card stack"><span class="tag">${started} of ${ADECK.length} words started, ${full} of ${TOTAL_DAYS} days complete</span>${bar(started, ADECK.length, 'Words started')}
  <div class="row"><label>Pack<select data-f="pack"><option value="all">All ${TOTAL_DAYS} days</option>${APACKS.map(([n, a, b], i) => `<option value="${i}"${String(wf.pack) === String(i) ? ' selected' : ''}>${esc(n)} (${a}–${b})</option>`).join('')}</select></label>
  <label>Show<select data-f="show">${[['all', 'All'], ['started', 'Started'], ['new', 'Not started'], ['missed', 'Missed']].map(([v, n]) => `<option value="${v}"${wf.show === v ? ' selected' : ''}>${n}</option>`).join('')}</select></label></div>
  <p class="soft">Tap a word to hear it.</p></section>
  <section class="card">${list || '<p>No words match.</p>'}</section>`);
  on('back', home);
  $app.querySelectorAll('[data-f]').forEach(s => s.onchange = () => { wf[s.dataset.f] = s.value; words(); });
  $app.querySelectorAll('[data-say]').forEach(b => b.onclick = () => say(card(b.dataset.say).hz));
}

function begin(mode, ids, extra) {
  const ask = mode === 'w' ? Shared.wanted('say-it-first') : () => ''; micMsg = '';
  R = { mode, queue: ids, total: ids.length, extra, first: {}, phase: 'ask', noMic: !canRecord };
  R.from = Object.fromEntries(ids.map(i => [i, ask(item(i).hz)])); round();
}
function leave() { const g = R && R.mode === 'g'; hush(); cancelRec(); dropTake(); R = null; g ? grammarHome() : home(); }

function round() {
  if (!R) return;
  const g = R.mode === 'g', c = item(R.queue[0]), store = g ? S.grammar : S.words, t = dayNumber(), again = R.first[c.id], done = R.total - new Set(R.queue).size;
  const n = c.sylls || sylls(c.py), big = n > 4 || (!IS_ZH && flat(c.py).length > 13) ? 'py pys' : 'py';
  const top = `<div class="top"><button data-act="leave">Stop</button>${bar(done, R.total, g ? 'Drills finished' : 'Words finished')}<span>${done}/${R.total}</span></div>`;
  const note = micMsg ? `<p class="note">${micMsg}</p>` : '';
  const hz = s => S.hanzi ? `<div class="hz" lang="${LANG}">${esc(s)}</div>` : '';
  if (R.phase !== 'answer') {
    const tag = again ? 'Try it once more' : R.extra ? 'Extra practice' : R.from[c.id] ? `Missed in ${R.from[c.id]}` : store[c.id] ? 'Review' : g ? 'New drill' : 'New word';
    const live = R.phase === 'recording', asking = R.phase === 'asking';
    const body = g ? `<section class="card prompt gp"><div class="chapter">${badge(c.ch, false, c.id)}<span class="tag">Chapter ${c.ch}: ${esc(c.title)} · ${tag}</span></div>
      <div class="base"><div class="pys">${pinyin(c.base[1])}</div>${S.hanzi ? `<div class="hzs" lang="${LANG}">${esc(c.base[0])}</div>` : ''}<span class="soft">${esc(c.base[2])}</span></div>
      <div class="arrow">${arrow}</div><h2>${esc(c.do)}</h2><span class="soft">Aim: ${esc(c.en)} · ${plural(n, 'syllable')}</span></section>`
      : `<section class="card prompt vocab"><span class="tag">${tag}</span>${picture(c)}<h2>${esc(c.cue)}</h2>
      <span class="soft">${plural(n, 'syllable')}</span>${c.hear && !live && !asking ? `<button data-act="hear">Hear them</button>` : ''}</section>`;
    show('round', `${top}${body}${note}
    ${live ? `<button class="main rec" data-act="stop">Recording. Tap when done</button>` : asking ? `<button class="main" disabled>Waiting for the microphone</button>`
      : R.noMic ? `<button class="main" data-act="said">I said it</button>` : `<button class="main" data-act="rec">${mic}Record myself</button>`}
    ${live || asking ? '' : `<div class="row">${R.noMic ? (canRecord ? '<button class="plain onjade" data-act="rec">Try the microphone</button>' : '') : '<button class="plain onjade" data-act="said">I said it aloud</button>'}<button class="plain onjade" data-act="dunno">I don’t know it</button></div>`}`);
  } else {
    const grade = (r, label) => `<button data-act="${r}">${label}<small>${R.extra || again ? (r === 'miss' ? 'try again' : 'done') : when(schedule(store[c.id], r, t).due, t)}</small></button>`;
    const extra = g ? `<p class="tip"><b>Rule:</b> ${esc(c.note)}</p><p class="soft">Changed from: ${esc(flat(c.base[1]))}</p>`
      : `<p class="tip">${esc(c.tip)}</p>
    <div class="ex"><div><b>${esc(c.ex[1])}</b>${S.hanzi ? `<span lang="${LANG}">${esc(c.ex[0])}</span><br>` : ''}<span class="soft">${esc(c.ex[2])}</span></div><button data-act="ex" aria-label="Hear the example sentence">Hear</button></div>`;
    show('round', `${top}<section class="card stack answer"><div><div class="${big}">${pinyin(c.py)}</div>${hz(c.hz)}<p>${esc(c.en)}</p></div>
    <div class="row"><button data-act="ans">${speaker}Hear it</button><button data-act="slow">Slowly</button></div>
    ${takeUrl ? `<div class="row"><button data-act="mine">Play mine</button><button data-act="both">Mine, then it</button></div>` : ''}
    ${extra}</section>${note}
    ${R.dunno ? `<button class="main" data-act="miss">${g ? 'Next drill' : 'Next word'}. Ask me again soon</button>` : `<p class="rate">How did yours compare?</p><div class="row grade">${grade('miss', 'Missed it')}${grade('close', 'Close')}${grade('got', 'Got it')}</div>`}`);
  }
  on('leave', leave); on('rec', startRec); on('stop', stopRec); on('hear', () => say(c.hear));
  on('said', reveal); on('dunno', () => { R.dunno = true; reveal(); });
  on('ans', () => say(c.hz)); on('slow', () => say(c.hz, .5)); on('ex', () => say(c.ex[0], .75));
  on('mine', () => playMine(false)); on('both', () => playMine(true));
  for (const r of ['miss', 'close', 'got']) on(r, () => rate(r));
}
function reveal() { if (!R) return; const c = item(R.queue[0]); R.phase = 'answer'; round(); scrollTo(0, 0); document.getElementById('live').textContent = `${flat(c.py)}, ${c.en}`; say(c.hz); }
function rate(r) {
  hush(); const id = R.queue.shift(), t = dayNumber(), g = R.mode === 'g', store = g ? S.grammar : S.words, days = g ? S.gdays : S.days;
  // Only the first try counts. Retries in the same round are practice.
  if (!R.first[id]) {
    R.first[id] = r;
    if (!R.extra) store[id] = schedule(store[id], r, t);
    if (!days.includes(t)) days.push(t);
    save();
    if (!g) { const c = card(id); Shared.note('say-it-first', { hz: c.hz, py: flat(c.py), en: c.en }, r === 'close' ? null : r === 'got'); }
  }
  if (r === 'miss') R.queue.splice(Math.min(2, R.queue.length), 0, id);
  dropTake(); micMsg = ''; R.dunno = false; R.phase = 'ask'; scrollTo(0, 0);
  if (R.queue.length) round(); else finish();
}
function finish() {
  const ids = Object.keys(R.first), got = ids.filter(i => R.first[i] === 'got').length, t = dayNumber(), extra = R.extra, g = R.mode === 'g', store = g ? S.grammar : S.words;
  const rows = ids.map(item); R = null; if (!g) Shared.done('say-it-first');
  const label = { got: 'got it', close: 'close', miss: 'missed' };
  show('end', `<h1>${extra ? 'Extra practice done' : g ? 'Grammar round done' : 'That’s today done'}</h1><p class="lead">You said ${got} of ${ids.length} right on the first try, by your own rating.</p>
  <section class="card"><ul style="margin:0">${rows.map(c => `<li><span><b>${esc(flat(c.py))}</b> ${esc(c.en)}</span><span>${extra ? '' : label[store[c.id].last] + ', '}${when(store[c.id].due, t)}</span></li>`).join('')}</ul></section>
  <button class="main" data-act="home">Finish</button><button data-act="copy">Copy my progress</button><div id="copied"></div>`);
  on('home', g ? grammarHome : home); on('copy', copy); scrollTo(0, 0);
}
function report() {
  const t = dayNumber(), d = new Date(), iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const known = ADECK.filter(c => S.words[c.id]), hard = known.filter(c => S.words[c.id].missed).sort((a, b) => S.words[b.id].missed - S.words[a.id].missed);
  const name = c => `${c.hz} ${flat(c.py)} (${c.en})`, at = ADECK.findIndex(c => !S.words[c.id]);
  const gk = DRILLS.filter(x => S.grammar[x.id]), ghard = gk.filter(x => S.grammar[x.id].missed).sort((a, b) => S.grammar[b.id].missed - S.grammar[a.id].missed);
  const chs = AGRAMMAR.map(g => `${g.ch} ${g.drills.filter(mastered).length}/${g.drills.length}`).join(', ');
  return `### ${iso}: Say It First${IS_ZH ? '' : ` (${LANG_NAME})`}\n- Days practised: ${S.days.length}\n- Ladder: ${at < 0 ? `all ${TOTAL_DAYS} days started` : `day ${dayOf(at)} of ${TOTAL_DAYS} (${ADAYS[dayOf(at) - 1]})`}\n- Words started: ${known.length}/${ADECK.length}\n- Most missed: ${hard.slice(0, 8).map(c => `${name(c)} x${S.words[c.id].missed}`).join('; ') || 'none'}\n- Last rating: ${known.map(c => `${name(c)} ${S.words[c.id].last}, next ${when(S.words[c.id].due, t)}`).join('; ')}\n- Grammar Reflex: ${gk.length}/${DRILLS.length} drills started, ${DRILLS.filter(mastered).length} mastered, ${plural(S.gdays.length, 'day')} practised\n- Grammar mastered by chapter: ${chs}\n- Grammar most missed: ${ghard.slice(0, 6).map(x => `ch${x.ch} ${x.hz} (${x.en}) x${S.grammar[x.id].missed}`).join('; ') || 'none'}\n- Self-rated spoken recall. ${LANG === 'el-GR' ? 'Pronunciation' : 'Tones'} not checked by the game.`;
}
async function copy() {
  const box = document.getElementById('copied'), text = report();
  try { await navigator.clipboard.writeText(text); box.innerHTML = '<p class="note" role="status">Copied. Paste it into your study notes.</p>'; }
  catch (e) { box.innerHTML = '<p class="note">Copying was blocked. Select the text below instead.</p><textarea rows="7" readonly></textarea>'; const a = box.querySelector('textarea'); a.value = text; a.focus(); a.select(); }
}
home();
}
