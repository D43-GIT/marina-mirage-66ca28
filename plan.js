/* Packages and plan builder. Fills <section id="packages">.
   Every price and item comes from offer.js (window.PLAN_OFFER). The sum rules are in quote(). */
(() => {
'use strict';

/* ---------- sums (no screen code here) ---------- */
const unit = (item, n) => item.priceTiers.find(t => n >= t.from && (t.to === null || n <= t.to)).price;
const run = (item, k) => { let s = 0; for (let n = 1; n <= k; n++) s += unit(item, n); return s; };
const films = q => (q.main || 0) + (q.home || 0) + (q.moment || 0);
/* total = the cheapest way to get the list: the main film or any package, then things added or taken off */
function price(o, q, rounds) {
  const byId = id => o.catalogue.find(i => i.id === id), off = o.calculator.takeOff, F = films(q), n = Math.max(off.roundFilmsAtLeast, F), more = o.extraRound.price;
  const main = byId('main'), bases = [{price: unit(main, 1), items: {main: 1}, rounds: 1}, ...o.packages];
  return Math.min(...bases.map(b => {
    let t = b.price + unit(main, 2) * (q.main - 1);
    ['home', 'moment', 'cut', 'carousel'].forEach(id => { const d = (q[id] || 0) - (b.items[id] || 0); t += d > 0 ? run(byId(id), d) : b.noTakeOff ? 0 : d * off[id]; });
    const r = rounds - b.rounds;
    t += r > 0 ? more * r * n : r * off.roundPerFilm * n;
    if (b.rounds > 1) t += more * Math.max(0, F - films(b.items)) * (Math.min(rounds, b.rounds) - 1);
    return t;
  }));
}
function quote(o, q, rounds) {
  const total = price(o, q, rounds);
  const single = o.catalogue.reduce((s, i) => s + run(i, q[i.id] || 0), 0) + o.extraRound.price * Math.max(3, films(q)) * (rounds - 1);
  const pack = o.packages.find(p => p.rounds === rounds && o.catalogue.every(i => (q[i.id] || 0) === (p.items[i.id] || 0))) || null;
  const days = 5 * Math.ceil((50 + 20 * (q.home || 0) + 15 * (q.moment || 0) + 50 * Math.max(0, (q.main || 1) - 1) + Math.max(0, (q.cut || 0) - 16) + Math.max(0, (q.carousel || 0) - 10)) / 25);
  return {total, pack, single, keep: Math.max(0, single - total), nextRound: price(o, q, rounds + 1) - total, start: total / 2, rest: total - total / 2, days};
}
/* most clips and picture sets an order can hold, so nothing repeats */
const limit = (o, id, q) => id === 'cut' ? o.limits.cutPerFilm * films(q) : id === 'carousel' ? o.limits.carouselPerFilm * films(q) : Infinity;

if (typeof module !== 'undefined' && module.exports) { module.exports = {quote, price, unit, limit}; return; }

/* ---------- screen ---------- */
const root = document.getElementById('packages'), o = window.PLAN_OFFER;
if (!root) return;
root.className = 'pl';
if (!o) { root.innerHTML = '<div class="pl-wrap"><h2>Our packages</h2><p>The prices did not load. Please refresh the page, or email <a href="mailto:hello@aurianhaus.com">hello@aurianhaus.com</a>.</p></div>'; return; }

const calm = () => document.documentElement.classList.contains('still');
const el = (s, r = root) => r.querySelector(s), all = (s, r = root) => [...r.querySelectorAll(s)];
const money = v => 'A$' + v.toLocaleString('en-AU', {minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2});
const ico = d => `<svg class="pl-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const PLUS = ico('M12 5v14M5 12h14'), MINUS = ico('M5 12h14');
const plural = {main: 'main films', home: 'home films', moment: 'new 15 second films', cut: '10 second clips', carousel: 'carousels (postcards)'};
const label = (i, n) => n === 1 ? i.name.toLowerCase() : plural[i.id] || i.name.toLowerCase();
const shape = {main: 'Wide and upright', home: 'Wide and upright', moment: 'Upright, for phones', cut: 'Upright, for phones', carousel: 'Tall pictures'};
function art(i) {
  if (i.id === 'moment' || i.id === 'cut') return `<span class="pl-art up ${i.id}" aria-hidden="true"><i><u></u></i></span>`;
  if (i.id === 'carousel') return `<span class="pl-art sl" aria-hidden="true"><i></i><i></i><i></i></span>`;
  return `<span class="pl-art wd${i.id === 'main' ? ' pl-once' : ''}" aria-hidden="true"><i><u></u>${i.id === 'main' ? '<b>90s</b>' : ''}</i></span>`;
}
const items = o.catalogue, M = o.monthly, terms = M.terms;
const item = id => items.find(i => i.id === id);
const monthNeeds = `For projects that already have a main film (${money(unit(item('main'), 1))}, or in a package).`;
const gstIn = v => money(Math.round(v / 11 * 100) / 100);
const defaults = o.calculator.defaults, mins = o.calculator.minimums;
const starts = [{id: 'main', name: 'Main film only', items: defaults, rounds: defaults.rounds, price: unit(item('main'), 1), who: 'Start simple. One film that tells the whole story.'}, ...o.packages];

const q = {}; let rounds = 1, mode = 'once', term = terms[1] || terms[0], shown = null, raf = 0;
const set = p => { items.forEach(i => q[i.id] = p.items[i.id] || 0); rounds = p.rounds; };
const home = o.packages.find(p => p.id === 'complete') || o.packages[0];
set(home);
const isSet = p => items.every(i => q[i.id] === (p.items[i.id] || 0)) && rounds === p.rounds;

const rowHTML = (id, pic, name, small, line) => `<li class="pl-row" data-i="${id}">
  ${pic}
  <div class="pl-what"><h3>${name} <span>${small}</span></h3><p>${line}</p><button type="button" class="pl-ask" aria-haspopup="dialog" aria-label="What is this? ${name}">What is this?</button></div>
  <div class="pl-each"><b></b><span></span></div>
  <div class="pl-step"><button type="button" class="pl-less" aria-label="One less: ${name}">${MINUS}</button><output aria-label="How many: ${name}">0</output><button type="button" class="pl-more" aria-label="One more: ${name}">${PLUS}</button></div>
</li>`;

/* finished 86 Hedges Avenue films, each close to the length on sale */
const shot = {main: 'hedges-full', home: '86-hedges-reel1', moment: '86-hedges-short-clean', cut: '86-hedges-10s'};
const stillOf = {main: 'h86-front', home: 't-86-hedges-reel1'}, upSample = id => id !== 'main';
const sample = i => i.id === 'carousel'
  ? `<span class="art art-stack k-media guard" aria-hidden="true"><span class="strip">${['86-post-front', '86-post-pool'].map(n => `<img src="m/${n}.webp" alt="" loading="lazy">`).join('')}</span></span>`
  : `<button type="button" class="art k-media ${upSample(i.id) ? 'up' : 'wd'} guard" data-s="${i.id}" aria-label="Watch a sample: ${i.name}"><span class="scr"><img src="m/${stillOf[i.id] || shot[i.id]}.webp" alt="" loading="lazy"><video muted loop playsinline preload="none"></video><span class="play"></span><span class="smp">Sample</span></span></button>`;
const packRow = (p, i) => { const n = p.items[i.id] || 0; return `<span class="pl-li${n ? '' : ' none'}"><b>${n || 'No'}</b> ${i.id === 'cut' ? (n === 1 ? 'short clip' : 'short clips') : n === 1 ? i.name.toLowerCase() : plural[i.id]}</span>`; };

root.innerHTML = `<div class="pl-wrap">
  <header class="pl-head">
    <h2>Pick a <em>starting point.</em></h2>
    <p class="pl-rule pl-once-view">Every package can be changed to suit you.</p>
    <ol class="pl-how pl-once-view"><li><b>1</b>Pick the closest one</li><li><b>2</b>Add or take off anything</li><li><b>3</b>Or just talk to us</li></ol>
    <p class="pl-count pl-once-view">How we count: each film, clip or carousel is one post.</p>
    <p class="pl-rule pl-month-view" hidden>${monthNeeds}</p>
  </header>
  <div class="pl-switch"><div class="pl-seg" role="group" aria-label="How you pay"><button type="button" data-m="once" aria-pressed="true">One project</button><button type="button" data-m="month" aria-pressed="false">Monthly</button></div></div>

  <div class="pl-s1">
  <div class="pl-packs pl-once-view" role="group" aria-label="Packages">${o.packages.map((p, n) => `<button type="button" class="pl-pack${p === home ? ' pick' : ''}" data-p="${n + 1}" aria-pressed="false">
    ${p === home ? '<span class="pl-flag">Our pick</span>' : ''}
    <strong>${p.name}</strong><b>${money(p.price)}</b>
    <span class="pl-lasts"><em>${p.lasts}</em>of posts<small>${p.posts} posts, at 2 a week</small></span>
    <span class="pl-who">${p.who}</span>
    <span class="pl-key"><span><b>1</b> main film, 90 seconds</span><span><b>${p.items.home}</b> home film${p.items.home > 1 ? 's' : ''}</span>${p.items.moment ? `<span><b>${p.items.moment}</b> new 15 second films</span>` : ''}<span><b>${p.items.cut}</b> short clips</span><span><b>${p.items.carousel}</b> carousel${p.items.carousel > 1 ? 's' : ''} (postcards)</span><span class="pl-when">Ready in about <b>${p.readyBusinessDays / 5}</b> weeks</span></span>
    <span class="pl-choose"></span>
  </button>`).join('')}</div>
  <p class="pl-solo pl-once-view"><button type="button" class="pl-link" data-p="0">Just the main film, ${money(starts[0].price)}</button></p>
  <details class="pl-cmp pl-once-view"><summary>Compare all four</summary><table><thead><tr><td></td>${o.packages.map(p => `<th scope="col">${p.name}</th>`).join('')}</tr></thead><tbody>${[...items.map(i => [{main: 'Main film', home: 'Home films', moment: '15 second films', cut: '10 second clips', carousel: 'Carousels (postcards)'}[i.id], p => p.items[i.id] || 0]), ['Posts in all', p => p.posts], ['Lasts, at 2 a week', p => p.lasts], ['Rounds of changes', p => p.rounds], ['Business days', p => p.readyBusinessDays], ['Less than one by one', p => money(p.lessThanSinglePrices)]].map(([n, f]) => `<tr><th scope="row">${n}</th>${o.packages.map(p => `<td>${f(p)}</td>`).join('')}</tr>`).join('')}</tbody></table></details>
  <div class="pl-terms pl-month-view" role="group" aria-label="How many months" hidden>${terms.map(t => `<button type="button" data-n="${t.months}" aria-pressed="false"><strong>${t.months} months</strong><b>${money(t.perMonth)}<i> a month</i></b><span>${money(t.lessThanSinglePerMonth)} a month less than one by one</span><small>${money(t.termTotal)} in all</small></button>`).join('')}</div>
  <div class="pl-talk pl-once-view"><p><b>Need something different?</b> Tell us and we will build it around you.</p><a class="pl-btn" href="#talk">Talk to us</a></div>
  <div class="pl-chosen">
    <p><span></span><b></b><small></small></p>
    <button type="button" class="pl-btn pl-own" aria-expanded="false" aria-controls="plBuild"></button>
    <a class="pl-btn pl-gold pl-wa" target="_blank" rel="noopener noreferrer">Send us this on WhatsApp</a>
  </div>

  </div>

  <div class="pl-s2" id="plS2">
  <h3 class="pl-h pl-once-view">Or buy one thing at a time.</h3>
  <div class="kinds pl-once-view">${items.map(i => `<article class="kind" data-k="${i.id}">${sample(i)}<div><h3>${i.name}</h3><p class="what">${i.length}</p><p class="each">${money(unit(i, 1))} <span>${i.id === 'home' ? `each, ${money(unit(i, 4))} from the 4th` : 'each'}</span></p><button type="button" class="pl-ask k-btn" data-ask="${i.id}" aria-haspopup="dialog" aria-label="What is this? ${i.name}">What is this?</button></div></article>`).join('')}</div>
  <p class="pl-mix pl-once-view"><button type="button" class="pl-btn pl-gold pl-mix-btn" aria-expanded="false" aria-controls="plBuild">Build your own mix</button></p>

  <div class="pl-build" id="plBuild" hidden>
    <ul class="pl-rows pl-once-view">
      ${items.map(i => rowHTML(i.id, art(i), i.name, i.length, `${i.line} ${shape[i.id] || ''}.`)).join('')}
      ${rowHTML('rounds', `<span class="pl-art rd" aria-hidden="true">${ico('M20 11a8 8 0 0 0-14.5-4M4 4v4h4M4 13a8 8 0 0 0 14.5 4M20 20v-4h-4')}</span>`, 'Rounds of changes', '', 'One list from your team, covering everything.')}
      <li class="pl-limit">Add a film to get more clips and postcards.<details><summary>How the total works</summary><p>${o.calculator.sayIt} ${o.limits.line}<span class="pl-r2" hidden> With 2 rounds of changes or more, each added film also pays ${money(o.extraRound.price)} for its second round.</span></p></details></li>
      <li class="pl-top"><span>Your total</span><b></b></li>
    </ul>
    <div class="pl-month pl-month-view" hidden>
      <h3>${M.name}: what arrives every month</h3>
      <ul>${Object.keys(M.items).map(id => `<li>${art(item(id))}<span><b>${id === 'cut' ? `${M.items[id]} short clips, 10 seconds each` : `${M.items[id]} ${label(item(id), M.items[id])}`}</b><small>${item(id).line}</small></span></li>`).join('')}</ul>
      <p class="pl-need">Plus 1 round of changes each month.</p>
      <p>${M.usedFor}</p>
      <details><summary>How monthly works</summary><ul>${M.rules.map(r => `<li>${r}</li>`).join('')}</ul></details>
    </div>
    <aside class="pl-sum">
      <div class="pl-tray" aria-hidden="true"></div>
      <p class="pl-lab"></p>
      <p class="pl-total" aria-hidden="true"></p><p class="pl-sr pl-say" aria-live="polite"></p>
      <p class="pl-save"></p><p class="pl-vs"></p>
      <p class="pl-gst"></p>
      <div class="pl-half"><div><b></b><span>to start</span></div><div><b></b><span>when you have seen them</span></div></div>
      <p class="pl-days"></p>
      <div class="pl-send">
        <a class="pl-btn pl-gold pl-wa" target="_blank" rel="noopener noreferrer">Send this plan on WhatsApp</a>
        <a class="pl-btn pl-em">Email it</a><button type="button" class="pl-btn pl-copy">Copy it</button><button type="button" class="pl-btn pl-reset">Reset</button>
      </div>
      <p class="pl-note" role="status"></p>
    </aside>
  </div>
  <p class="pl-later">Add more later, from ${money(o.calculator.addingLater.minimumOrder)}.</p>
  </div>
</div>
<dialog class="pl-pop" aria-labelledby="plPopT"><div><button type="button" class="pl-x" aria-label="Close">${ico('M18 6L6 18M6 6l12 12')}</button><div class="pl-pop-body"></div></div></dialog>`;

/* the playing samples */
const MM = window.MM;
if (MM) all('.art[data-s]').forEach(b => {
  const i = item(b.dataset.s), n = shot[i.id], tall = b.classList.contains('up');
  MM.clip(el('video', b), n);
  b.onclick = () => MM.openFilm(n, tall, `${i.name}: a sample, made for 86 Hedges Avenue.`);
});

const tray = el('.pl-tray'), pop = el('.pl-pop'), build = el('.pl-build'), own = el('.pl-own'), mix = el('.pl-mix-btn');
let open = false;

/* Little screens and phones: only new ones pop. */
function pile() {
  const now = mode === 'month' ? M.items : q, big = films(now) + (now.cut || 0) + (now.carousel || 0), cap = innerWidth < 500 ? 24 : 40;
  let room = cap;
  items.forEach(i => {
    let g = el(`[data-g="${i.id}"]`, tray);
    if (!g) { g = document.createElement('span'); g.dataset.g = i.id; g.style.display = 'contents'; tray.append(g); }
    const want = Math.min(now[i.id] || 0, Math.max(0, room)); room -= want;
    while (g.children.length < want) { const s = document.createElement('span'); s.className = `pl-bit pl-b-${i.id}`; g.append(s); }
    while (g.children.length > want) g.lastChild.remove();
  });
  let more = el('.pl-over', tray);
  if (!more) { more = document.createElement('b'); more.className = 'pl-over'; }
  tray.append(more);
  more.textContent = big > cap ? `+${big - cap} more` : '';
  tray.classList.toggle('many', big > 18);
}

/* The total rolls, and always lands on the exact figure. */
function roll(to) {
  const out = el('.pl-total'), minis = [el('.pl-top b'), el('.pl-chosen b')], from = shown === null ? to : shown;
  cancelAnimationFrame(raf);
  const write = v => { out.textContent = money(v); minis.forEach(m => m.textContent = money(v) + (mode === 'month' ? ' a month' : '')); shown = v; };
  if (calm() || from === to || document.hidden) return write(to);
  const t0 = performance.now();
  const step = t => { const k = Math.max(0, Math.min(1, (t - t0) / 900)); write(k === 1 ? to : Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3)))); if (k < 1) raf = requestAnimationFrame(step); };
  raf = requestAnimationFrame(step);
}

function planText() {
  const people = document.documentElement.dataset.people;
  const lines = ['Hi Brandon and Jürgen, here is the plan we like for Marina Mirage.', ''];
  if (mode === 'month') {
    lines.push(`Monthly (${M.name}) for ${term.months} months. Each month:`);
    Object.keys(M.items).forEach(id => lines.push(`- ${M.items[id]} x ${label(item(id), M.items[id])}`));
    lines.push('- 1 round of changes', '', `${money(term.perMonth)} a month, including GST. ${money(term.termTotal)} over ${term.months} months.`, monthNeeds);
  } else {
    const r = quote(o, q, rounds), chosen = starts.find(isSet);
    lines.push(chosen ? `${chosen.name}:` : 'Our own mix:');
    items.filter(i => q[i.id]).forEach(i => lines.push(`- ${q[i.id]} x ${label(i, q[i.id])}`));
    lines.push(`- ${rounds} round${rounds > 1 ? 's' : ''} of changes`, '', `Total: ${money(r.total)}, including GST.`, `${money(r.start)} to start and ${money(r.rest)} when we have seen the finished films.`, `Ready in about ${r.days} business days.`);
  }
  if (people) lines.push('', `Who is in the films: ${people}.`);
  return lines.join('\n');
}

function links() {
  const text = planText();
  all('.pl-wa').forEach(a => a.href = `https://wa.me/61400357305?text=${encodeURIComponent(text)}`);
  el('.pl-em').href = `mailto:hello@aurianhaus.com?subject=${encodeURIComponent('Marina Mirage: our plan')}&body=${encodeURIComponent(text)}`;
}

function draw() {
  const month = mode === 'month', r = quote(o, q, rounds), chosen = starts.find(isSet);
  all('[data-m]').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === mode));
  all('.pl-once-view').forEach(e => e.hidden = month);
  all('.pl-month-view').forEach(e => e.hidden = !month);
  all('[data-n]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.n === term.months));
  starts.forEach((p, i) => { const b = el(`[data-p="${i}"]`); b.setAttribute('aria-pressed', p === chosen); const c = el('.pl-choose', b); if (c) c.textContent = p === chosen ? 'Chosen' : `Choose ${p.name}`; });

  items.forEach(i => {
    const row = el(`[data-i="${i.id}"]`), k = q[i.id], out = el('output', row), each = el('.pl-each b', row), sub = el('.pl-each span', row);
    if (out.textContent !== String(k)) { out.textContent = k; bump(out); }
    const full = k >= limit(o, i.id, q), more = price(o, {...q, [i.id]: k + 1}, rounds) - r.total, now = more ? `+ ${money(more)}` : 'Included';
    if (each.textContent !== now) { if (each.textContent) bump(each); each.textContent = now; }
    sub.textContent = full ? 'add a film for more' : !more ? 'no extra cost' : i.id === 'main' && k < 2 ? 'for a second one' : 'for one more';
    sub.classList.toggle('dull', sub.textContent === 'for one more');
    row.classList.toggle('off', !k);
    el('.pl-less', row).disabled = k <= mins[i.id];
    el('.pl-more', row).disabled = full;
  });
  const rr = el('[data-i="rounds"]'), out = el('output', rr);
  if (out.textContent !== String(rounds)) { out.textContent = rounds; bump(out); }
  el('.pl-each b', rr).textContent = `+ ${money(r.nextRound)}`;
  el('.pl-each span', rr).textContent = 'for another';
  el('.pl-each span', rr).classList.add('dull');
  el('.pl-less', rr).disabled = rounds <= mins.rounds;
  el('.pl-r2').hidden = rounds < 2;

  pile();
  el('.pl-lab').textContent = month ? `${M.name}, ${term.months} months` : chosen ? chosen.name : 'Your own mix';
  roll(month ? term.perMonth : r.total);
  el('.pl-say').textContent = `${money(month ? term.perMonth : r.total)}${month ? ' a month' : ''}`;
  const sv = month ? term.lessThanSinglePerMonth : r.keep;
  const save = el('.pl-save'), say = sv ? (month ? `${money(sv)} a month less than one by one` : `${money(sv)} less than one by one`) : 'Add more and each thing gets better value';
  if (save.textContent !== say) { const had = save.textContent; save.textContent = say; if (had) bump(save); }
  save.classList.toggle('on', !!sv);
  el('.pl-vs').textContent = !sv ? '' : `One by one, the same things add up to ${money(month ? M.singlePricesPerMonth : r.single)}.`;
  el('.pl-gst').textContent = month ? `Includes ${gstIn(term.perMonth)} GST a month. ${money(term.termTotal)} over ${term.months} months.` : `Includes ${gstIn(r.total)} GST.`;
  el('.pl-half').hidden = month;
  const half = all('.pl-half b');
  half[0].textContent = money(r.start); half[1].textContent = money(r.rest);
  const posts = items.reduce((t, i) => t + q[i.id], 0); el('.pl-days').textContent = month ? 'Paid on the 1st of each month' : `${posts} post${posts > 1 ? 's' : ''}, about ${Math.ceil(posts / 2)} week${posts > 2 ? 's' : ''} at 2 a week. Ready in about ${r.days} business days${r.days > 40 ? '. We agree the dates first' : ''}`;
  el('.pl-chosen span').textContent = month ? `Monthly, ${term.months} months` : chosen ? `${chosen === home && !root.classList.contains('touched') ? 'Our pick:' : 'You picked'} ${chosen.name}` : 'Your own mix';
  build.hidden = !month && !open;
  build.classList.toggle('month', month);
  el('.pl-chosen small').textContent = month ? `Includes ${gstIn(term.perMonth)} GST. ${money(term.termTotal)} in all.` : `Includes ${gstIn(r.total)} GST.`;
  own.textContent = month ? 'See what arrives' : open ? 'Close' : 'Add or take off things';
  mix.textContent = open ? 'Close' : 'Build your own mix';
  [own, mix].forEach(b => b.setAttribute('aria-expanded', month || open));
  links();
  el('.pl-note').textContent = '';
}

function bump(n) { if (calm()) return; n.classList.remove('pl-bump'); void n.offsetWidth; n.classList.add('pl-bump'); }
const touch = () => root.classList.add('touched');

all('.pl-row').forEach(row => {
  const id = row.dataset.i;
  const change = d => {
    if (id === 'rounds') { const v = Math.max(mins.rounds, rounds + d); if (v === rounds) return; rounds = v; }
    else {
      const v = Math.max(mins[id], d > 0 ? Math.min(q[id] + d, limit(o, id, q)) : q[id] + d);
      if (v === q[id]) return; q[id] = v;
      ['cut', 'carousel'].forEach(k => q[k] = Math.min(q[k], limit(o, k, q))); /* fewer films, less room */
    }
    touch(); draw();
  };
  /* Tap once, or hold to keep going. */
  [['.pl-less', -1], ['.pl-more', 1]].forEach(([s, d]) => {
    const b = el(s, row); let wait, again, held = false;
    const stop = () => { clearTimeout(wait); clearInterval(again); };
    b.addEventListener('pointerdown', e => { if (e.button) return; held = false; stop(); wait = setTimeout(() => { held = true; again = setInterval(() => change(d), 130); }, 500); });
    ['pointerup', 'pointerleave', 'pointercancel', 'blur'].forEach(ev => b.addEventListener(ev, stop));
    b.addEventListener('contextmenu', e => e.preventDefault());
    b.addEventListener('click', e => { if (held && e.detail) { held = false; return; } held = false; change(d); });
  });
  el('.pl-ask', row).onclick = () => explain(id);
});
function explain(id) {
    const i = item(id);
    el('.pl-pop-body').innerHTML = i ? `<div class="pl-demo">${art(i)}</div>
      <h3 id="plPopT">${i.name} <span>${i.length}</span></h3>
      <p>${i.line} ${i.soundAndWords}</p>
      <dl><dt>Where it goes</dt><dd>${i.goes}</dd><dt>What it is for</dt><dd>${i.does}</dd><dt>Price if added later</dt><dd>${money(i.addedLaterPrice)}</dd></dl>`
      : `<h3 id="plPopT">${o.extraRound.name}</h3><p>${o.extraRound.line}</p><p>${o.changes.inARound}</p><p>${o.changes.ourMistakes}</p>`;
    pop.showModal ? pop.showModal() : pop.setAttribute('open', '');
}
all('[data-ask]').forEach(b => b.onclick = () => explain(b.dataset.ask));
const shut = () => pop.close ? pop.close() : pop.removeAttribute('open');
el('.pl-x').onclick = shut;
pop.addEventListener('click', e => { if (e.target === pop) shut(); });
pop.addEventListener('contextmenu', e => e.preventDefault());

all('[data-p]').forEach(b => b.onclick = () => { set(starts[+b.dataset.p]); touch(); draw(); });
/* before the switch is pinned nothing moves; once pinned, a tap lands on the first price cards of that choice */
all('[data-m]').forEach(b => b.onclick = () => {
  if (mode === b.dataset.m) return;
  const strip = el('.pl-switch'), pinned = strip.classList.contains('stuck'), s1 = el('.pl-s1'), before = s1.getBoundingClientRect().top;
  mode = b.dataset.m; draw();
  const cards = el(mode === 'month' ? '.pl-terms' : '.pl-packs');
  const under = parseFloat(getComputedStyle(strip).top) + strip.offsetHeight + 22;
  window.scrollBy({top: pinned ? cards.getBoundingClientRect().top - under : s1.getBoundingClientRect().top - before, behavior: 'instant'});
});
all('[data-n]').forEach(b => b.onclick = () => { term = terms.find(t => t.months === +b.dataset.n); draw(); });
const toBuild = () => (mode === 'month' ? el('.pl-s2') : build).scrollIntoView({behavior: calm() ? 'auto' : 'smooth', block: 'start'});
const flip = () => { if (mode !== 'month') open = !open; touch(); draw(); if (mode === 'month' || open) toBuild(); };
own.onclick = flip; mix.onclick = flip;
el('.pl-reset').onclick = () => { set(home); mode = 'once'; term = terms[1] || terms[0]; draw(); el('.pl-note').textContent = `Back to ${home.name}.`; };
el('.pl-copy').onclick = async () => {
  const text = planText(); let ok = true;
  try { await navigator.clipboard.writeText(text); }
  catch (e) { const a = document.createElement('textarea'); a.value = text; root.append(a); a.select(); try { ok = document.execCommand('copy'); } catch (x) { ok = false; } a.remove(); }
  el('.pl-note').textContent = ok ? 'Copied. Paste it into any message.' : 'Copy was blocked here. Please use WhatsApp or email.';
};
/* the One project / Monthly strip gets its edge only once it is stuck under the top bar */
const strip = el('.pl-switch'), edge = () => strip.classList.toggle('stuck', strip.getBoundingClientRect().top <= parseFloat(getComputedStyle(strip).top) + 1);
addEventListener('scroll', edge, {passive: true});
document.addEventListener('people', links);
draw();

/* The first bounce waits until the builder is on screen. The phone bar hides once the total shows. */
new IntersectionObserver((es, ob) => { if (es[0].isIntersecting) { root.classList.add('seen'); ob.disconnect(); } }, {threshold: .2}).observe(el('.pl-build'));
})();
