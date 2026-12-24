// Review schedule. Days are whole local calendar days, so clock changes don't matter.
const NEW_PER_DAY = 5, REVIEW_LIMIT = 15, STEPS = [3, 7, 16, 35, 70];
function dayNumber(d = new Date()) { return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }
// rating: 'miss' | 'close' | 'got'. prev: {step, due, first, seen, missed} or undefined for a new word.
function schedule(prev, rating, today) {
  const p = prev || { step: -1, first: today, seen: 0, missed: 0 };
  let step = p.step, gap;
  if (rating === 'miss') { step = -1; gap = 1; }
  else if (rating === 'close') { gap = 2; }
  else if (prev && prev.due > today) { gap = prev.due - today; } // asked early, so its place in the schedule stays
  else { step = prev ? Math.min(step + 1, STEPS.length - 1) : 1; gap = STEPS[step]; }
  return { step, due: today + gap, first: p.first, seen: p.seen + 1, missed: p.missed + (rating === 'miss' ? 1 : 0), last: rating };
}
// wanted(card) is true for a word just missed in another game: reviews come early, new words come first.
function planDay(deck, words, today, wanted = () => false) {
  const due = deck.filter(c => words[c.id] && (words[c.id].due <= today || wanted(c))).sort((a, b) => words[a.id].due - words[b.id].due);
  const reviews = due.slice(0, REVIEW_LIMIT);
  const startedToday = deck.filter(c => words[c.id] && words[c.id].first === today).length;
  const room = due.length >= REVIEW_LIMIT ? 0 : Math.max(0, NEW_PER_DAY - startedToday);
  return { reviews, fresh: deck.filter(c => !words[c.id]).sort((a, b) => !!wanted(b) - !!wanted(a)).slice(0, room) };
}
if (typeof module !== 'undefined') module.exports = { schedule, planDay, dayNumber, STEPS };
