(() => {
/* ===== THE LISTS. Add a line to add a film, an idea or a logo. Files live in m/ (name.mp4 + name.webp). ===== */
const heroes = {wide: ['mm-hero-day', 'mm-hero-water'], upright: ['mm-up-day', 'mm-up-water']};
const casts = [ /* the same dinner with four groups. Names go out with the plan. */
  {id: 'mm-cast-2', name: 'Young couple', line: 'A couple in their late 30s, slow dinners above the water.'},
  {id: 'mm-cast-3', name: 'Family', line: 'Grandparents, parents and two children around one table.'},
  {id: 'mm-cast-1', name: 'Downsizers', line: 'A couple in their 50s with two friends, and no big house to look after.'},
  {id: 'mm-cast-4', name: 'No faces', line: 'Only hands and backs, or just the place.'}
];
const ideas = [ /* id plays m/id.mp4 with m/id.webp as its still */
  {id: 'mm-idea-arrival', t: 'Arriving home', f: 'Makes people want to arrive.', b: ['Up the steps at the front entrance', 'Into the lobby, full of green', 'Past the front desk, home']},
  {id: 'mm-idea-village', t: 'The village', f: 'Shows the life around the homes.', b: ['The village from the water', 'Tables in the last sun', 'Lunch, then a walk under the palms']},
  {id: 'mm-idea-rooftop', t: 'Sunset on the rooftops', f: 'Sells the evenings.', b: ['The sun drops over the Broadwater', 'The rooftop pool in the last light', 'Friends stay for one more']},
  {id: 'mm-idea-home', t: 'Inside one home', f: 'Helps a buyer walk through it.', b: ['The living room and the water', 'A terrace made for dinner', 'A bedroom and a bath with the view']},
  {id: 'mm-cast-1', t: 'Dinner on the terrace', f: 'Shows how you would use it.', who: 1, b: ['Friends at the table', 'Plates go around', 'A toast over the water']}
];
const projects = [ /* finished films of other homes. u = upright. pre = the small silent loop */
  {t: '86 Hedges Avenue', s: 'Made for Kollosche.', items: [
    {id: 'hedges-full', t: 'Whole film', k: '1 min 22', pic: 'h86-front'}, {id: 'h86-beach', t: 'The beach'}, {id: 'h86-inside', t: 'Inside'},
    {id: 'h86-terrace', t: 'Up top'}, {id: '86-hedges-reel1', t: 'Daytime', u: 1, pic: 't-86-hedges-reel1'}, {id: '86-hedges-reel2-evening', t: 'Evening', u: 1, pic: 't-86-hedges-reel2-evening'}]},
  {t: '111 Hedges Avenue', s: 'Made for Kollosche.', items: [
    {id: '111-hedges-reel', t: 'Whole film', k: '24 seconds', u: 1, pic: 't-111-hedges-reel'}, {id: 'h111-dunes', src: '111-hedges-reel', from: 1.3, to: 3.5, t: 'From the dunes', u: 1}, {id: 'h111-beach', src: '111-hedges-reel', from: 5.1, to: 8, t: 'To the beach', u: 1},
    {id: 'h111-pool', src: '111-hedges-reel', from: 12.35, to: 15.9, t: 'The pool', u: 1}, {id: 'h111-inside', src: '111-hedges-reel', from: 17, to: 20.1, t: 'Inside', u: 1}, {id: 'h111-morning', src: '111-hedges-reel', from: 20.15, to: 24.1, t: 'Morning', u: 1}]},
  {t: '18 Maureen Court', s: 'Made for Kollosche.', items: [
    {id: '18-maureen-full', t: 'Whole film', k: '49 seconds', pic: 't-18-maureen-full'}, {id: 'mc-morning', t: 'Morning'}, {id: 'mc-terrace', t: 'Outside'},
    {id: 'mc-above', t: 'From above'}, {id: 'mc-sunset', t: 'Upstairs'}, {id: 'mc-water', t: 'The water'}]},
  {t: 'Villa Tamborine', s: 'A real house, filmed by Jürgen Production House.', items: [
    {id: 'villa-tamborine-reel1', t: 'Whole film', k: '1 min 5', u: 1, pic: 't-villa-tamborine-reel1'}, {id: 'vt-pool', src: 'villa-tamborine-reel1', from: 15, to: 22, t: 'Pool day', u: 1}, {id: 'vt-inside', src: 'villa-tamborine-reel1', from: 22, to: 31, t: 'In and out', u: 1},
    {id: 'vt-golf', src: 'villa-tamborine-reel1', from: 35, to: 41, t: 'Mini golf', u: 1}, {id: 'vt-karts', src: 'villa-tamborine-reel1', from: 45, to: 51, t: 'Go karts', u: 1}, {id: 'vt-dining', src: 'villa-tamborine-reel1', from: 52, to: 57, t: 'Outdoor table', u: 1}]}
];
const uprights = [
  {id: 'mm-up-water', t: 'Marina Mirage', s: 'An idea: arriving by water'},
  {id: '111-hedges-reel', t: '111 Hedges Avenue', s: 'Made for Kollosche'},
  {id: '86-hedges-short-clean', t: '86 Hedges Avenue', s: 'Made for Kollosche, 15 seconds'},
  {id: 'villa-tamborine-reel1', t: 'Villa Tamborine', s: 'A real house'},
  {id: 'mm-up-day', t: 'Marina Mirage', s: 'An idea: coffee by the water'},
  {id: '86-hedges-reel1', t: '86 Hedges Avenue', s: 'Made for Kollosche: a day at home'},
  {id: '86-hedges-reel2-evening', t: '86 Hedges Avenue', s: 'Made for Kollosche: an evening at home'}
];
/* logos: f is a file in img/. Leave f empty to show the name. Two rows, each logo once, Kollosche first and larger. */
const K = {n: 'Kollosche', f: 't-kollosche.png', big: 1};
const logos = [
  [K, {n: 'Highland', f: 't-highland.png'}, {n: 'The Haven Pacific Advisory'}, {n: 'Renewables', f: 'renewables-white.png'}, {n: 'Rural Solar', f: 'rural-solar-white.png', tall: 1}, {n: 'Energy Solutions Centre', f: 'energy-solution-centre-white.png'}],
  [{n: 'Thurst', f: 't-thurst.png'}, {n: 'Frequency', f: 't-frequency.png'}, {n: 'Never Fold', f: 't-never-fold.png'}, {n: 'Cuddle Couture', f: 'cuddle-couture-white.png', tall: 1}, {n: 'Queensland Luxury Car Rentals', f: 'qld-luxury-car-rentals-white.png', tall: 1}]
];
const steps = [
  {n: 'Drawings', t: 'You send renders, plans and your brand guide.',
   d: 'M8 10h48v44H8zM8 32h22V10M30 32v10M30 50v4M30 32h10M48 32h8M40 32a8 8 0 0 1 8 8M16 18h6'},
  {n: 'Look', t: 'You see stills first. No film until you say yes.',
   d: 'M6 14h24v16H6zM34 14h24v16H34zM6 36h24v16H6zM34 44l7 7l13-14M10 26l6-6l5 5l3-3l4 4'},
  {n: 'Launch', t: 'Films arrive one by one, wide and upright.',
   d: 'M6 12h38v28H6zM20 20l12 6l-12 6zM40 26h18v30H40zM46 52h6M14 48h18M23 40v8'},
  {n: 'Buyers', t: 'Use them on your website, ads, socials and sales suite.',
   d: 'M22 26a8 8 0 1 0 0-16a8 8 0 0 0 0 16M8 54v-8a14 14 0 0 1 28 0v8M45 30a6 6 0 1 0 0-12a6 6 0 0 0 0 12M42 38h5a10 10 0 0 1 10 10v6'}
];
const offer = window.PLAN_OFFER || {};
const joined = a => (a || []).slice();
const qs = [
  ['Can we change a package?', 'Yes. Add or take off anything, or tell us what you need and we will build it around you. The price updates as you go.'],
  ['How do changes work?', ['Send one list from your team within 3 business days of getting the work.', 'Packages have 1 or 2 rounds.', 'A round can reorder or shorten shots, swap the music, adjust light and colour, and make up to 2 scenes in each film again.', 'Our mistakes are fixed free before you accept.', 'Priced first: more than 2 scenes made again in a film (A$295 a scene), a new scene (A$295), a building design change after you approve the stills, and an extra round (A$135 a film, A$405 at least).']],
  ['What makes a film true to the building?', 'We work from your renders and floor plans. You check our storyboard and still pictures before any film is made, so a wrong window or wall is caught early.'],
  ['How are the films made?', 'They are made with AI, and so are the pictures of us on this page. People in the films are never shown as real buyers, and you see still pictures of them first. We build each scene from your renders and floor plans, then Brandon and Jürgen check every film before you see it. The Villa Tamborine film is a mix: Jürgen Production House filmed the real house, and the family, cars and play scenes were added with AI.'],
  ['Do the films come with words and sound?', 'Films have music only. No voiceover and no captions. They end on your project logo, and the main film ends on a card with your contact.'],
  ['What do you need from us?', joined(offer.whatWeNeed)],
  ['What can we do with the films?', joined(offer.whatYouOwn)],
  ['When does the day count start?', joined(offer.timing).concat('A business day is Monday to Friday, not a public holiday.')],
  ['What are the terms?', joined(offer.terms).map(t => t.replace('for 30 days.', 'for 30 days from the day we send you this page.'))],
  ['Can we add films later?', 'Yes, any time. Films added later cost a little more each and come with one round of changes. The smallest later order is A$2,695.']
];
/* ===== end of the lists ===== */

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const ic = n => `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const root = document.documentElement;
const calmQ = matchMedia('(prefers-reduced-motion:reduce)');
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
let motion = true; /* never switched off: a calm setting gets a gentler version (v7.js), not a frozen page */
const applyMotion = () => root.classList.toggle('still', !motion);
root.classList.add('js'); applyMotion();

/* reveal on scroll */
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px'});
$$('.rv').forEach(e => seen.observe(e));

/* a broken picture never leaves a hole */
document.addEventListener('error', e => { const t = e.target; if (t.tagName !== 'IMG' || t.dataset.fb) return; t.dataset.fb = 1; if (t.dataset.name) { const s = document.createElement('span'); s.textContent = t.dataset.name; t.replaceWith(s); } else t.src = 'm/r-water.webp'; }, true);

/* ===== playing: several at once, only what is on screen and wanted ===== */
const dlg = $('#view'), big = $('#big');
const clips = new Map();
const eye = new IntersectionObserver(es => es.forEach(e => { const c = clips.get(e.target); if (c) { c.on = e.isIntersecting; run(e.target); } }), {threshold: .15});
function run(v) {
  const c = clips.get(v); if (!c) return;
  if (c.on && c.want && c.src && (motion || c.force) && !dlg.open && !document.hidden) {
    if (v.getAttribute('src') !== c.src) v.src = c.src;
    if (v.paused) v.play().catch(() => {});
  } else if (!v.paused) v.pause();
}
const runAll = () => clips.forEach((c, v) => run(v));
const unload = v => { v.classList.remove('live'); v.pause(); if (v.getAttribute('src')) { v.removeAttribute('src'); v.load(); } };
function clip(v, name, want = true) {
  v.muted = true; v.defaultMuted = true;
  const src = name ? `m/${name}.mp4` : '';
  let c = clips.get(v);
  if (!c) {
    clips.set(v, c = {on: false, src, want});
    v.addEventListener('playing', () => v.classList.add('live'));
    eye.observe(v);
  } else { if (c.src !== src) unload(v); c.src = src; c.want = want; }
  run(v); return c;
}
function want(v, w) { const c = clips.get(v); if (!c || c.want === w) return; c.want = w; if (w) run(v); else unload(v); }
document.addEventListener('visibilitychange', runAll);

/* ===== viewer (films keep their own sound) ===== */
/* a short clip is one part of a film: it starts there, stops at its end, and press play to see it again */
let part = null;
big.addEventListener('loadedmetadata', () => { if (part) big.currentTime = part.from; });
big.addEventListener('play', () => { if (part && big.currentTime >= part.to - .1) big.currentTime = part.from; });
big.addEventListener('timeupdate', () => { if (part && !big.paused && big.currentTime >= part.to) big.pause(); });
function openFilm(id, tall, title, piece) {
  part = piece || null;
  big.volume = 1; big.className = tall ? 'u' : 'w'; big.poster = `m/${part ? part.still : id}.webp`; big.src = `m/${id}.mp4`; big.muted = false;
  $('#viewT').textContent = title; dlg.showModal(); root.style.overflow = 'hidden'; runAll(); big.play().catch(() => {});
}
dlg.addEventListener('close', () => { if (dlg.open) return; part = null; big.pause(); big.removeAttribute('src'); big.load(); root.style.overflow = ''; runAll(); });
$('#viewX').onclick = () => dlg.close();
dlg.addEventListener('click', e => { if (e.target === dlg || e.target.classList.contains('view-in')) dlg.close(); });

/* ===== hero montage: two layers that cross-fade ===== */
const hv = $$('.hv'), upright = matchMedia('(max-aspect-ratio:3/4)');
let hi = 0, ha = 0, heroList, fading = 0;
const FADE = 900;
/* get the next film ready, without playing it */
function heroReady() {
  const n = hv[1 - ha]; clip(n, heroList[(hi + 1) % heroList.length], false); n.loop = false;
  n.preload = 'auto'; n.src = `m/${heroList[(hi + 1) % heroList.length]}.mp4`; n.load();
}
function heroSet() {
  clearTimeout(fading); fading = 0; heroList = upright.matches ? heroes.upright : heroes.wide; hi = 0;
  const v = hv[ha]; hv[1 - ha].classList.remove('on', 'top'); v.classList.add('on'); v.loop = false; clip(v, heroList[0]); heroReady();
}
function heroNext() {
  if (fading) return;
  const old = hv[ha], n = hv[1 - ha];
  ha = 1 - ha; hi = (hi + 1) % heroList.length;
  old.classList.remove('top'); n.classList.add('top', 'on'); want(n, true);
  fading = setTimeout(() => { fading = 0; old.classList.remove('on'); want(old, false); heroReady(); }, FADE + 150);
}
hv.forEach(v => { clip(v, '', false); v.addEventListener('ended', () => { if (v === hv[ha]) heroNext(); }); });
(function watch() { const v = hv[ha]; if (heroList && !v.paused && v.duration && v.duration - v.currentTime < FADE / 1000 + .15) heroNext(); requestAnimationFrame(watch); })();
const heroStart = () => setTimeout(() => { heroSet(); upright.addEventListener('change', heroSet); }, 700);
if (document.readyState === 'complete') heroStart(); else addEventListener('load', heroStart);

/* ===== swipe rows: the phone's own scrolling, with arrows ===== */
function wheel(box, els, opt) {
  const L = els.length, N = L / 3; let front = -1, raf = 0, rest = 0, held = false;
  els.forEach((el, i) => { box.append(el); if (i < N || i >= 2 * N) { el.tabIndex = -1; el.setAttribute('aria-hidden', 'true'); } });
  const at = i => els[i].offsetLeft + els[i].offsetWidth / 2 - box.clientWidth / 2;
  const go = (i, smooth) => box.scrollTo({left: at(Math.max(0, Math.min(L - 1, i))), behavior: smooth && motion ? 'smooth' : 'instant'});
  function draw() {
    raf = 0; const mid = box.scrollLeft + box.clientWidth / 2;
    let f = 0, best = 1e9; const near = els.map((el, i) => { const d = Math.abs(el.offsetLeft + el.offsetWidth / 2 - mid) / el.offsetWidth; if (d < best) { best = d; f = i; } return d; });
    els.forEach((el, i) => opt.live && opt.live(el, i, near[i]));
    if (f !== front) { const same = front >= 0 && f % N === front % N; front = f; els.forEach((el, i) => el.classList.toggle('front', i === f)); if (!same) opt.front(f % N); }
  }
  const tick = () => { if (!raf) raf = requestAnimationFrame(draw); };
  /* once the row is still, move back to the middle copy. The playing films travel with it, so nothing blinks */
  function home() {
    if (held || box.classList.contains('dragging') || (front >= N && front < 2 * N)) return;
    const step = front < N ? N : -N;
    els.forEach((el, i) => { const j = i + step; if (j < N || j >= 2 * N) return; const a = el.querySelector('video'), b = els[j].querySelector('video'), mark = document.createComment(''); a.replaceWith(mark); b.replaceWith(a); mark.replaceWith(b); });
    box.scrollLeft += els[N].offsetLeft * Math.sign(step) - els[0].offsetLeft * Math.sign(step);
    draw(); runAll();
  }
  const later = () => { clearTimeout(rest); rest = setTimeout(home, 140); };
  box.addEventListener('scroll', () => { tick(); later(); }, {passive: true});
  box.addEventListener('touchstart', () => held = true, {passive: true});
  ['touchend', 'touchcancel'].forEach(t => box.addEventListener(t, () => { held = false; later(); }, {passive: true}));
  box.addEventListener('click', e => { const el = e.target.closest('[data-i]'); if (el) opt.tap(+el.dataset.i); });
  box.addEventListener('keydown', e => { if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return; e.preventDefault(); go(front + (e.key === 'ArrowLeft' ? -1 : 1), true); });
  let w = 0; new ResizeObserver(() => { if (box.clientWidth === w) return; w = box.clientWidth; const f = front < 0 ? N + (opt.start || 0) : front; opt.size(box); go(f); draw(); }).observe(box);
  opt.size(box); go(N + (opt.start || 0)); draw();
  return {by: k => { home(); go(front + k, true); }, wake: tick};
}

/* film ideas */
const flow = $('#flow');
flow.innerHTML = [0, 1, 2].map(() => ideas.map((d, i) => `<button type="button" class="fc card k-media" data-i="${i}" aria-label="Watch: ${d.t}"><img src="m/${d.id}.webp" srcset="m/${d.id}-s.webp 640w, m/${d.id}.webp 1280w" sizes="(max-width:700px) 90vw, 70vw" alt="" width="1280" height="720" loading="lazy" draggable="false"><video muted loop playsinline preload="none"></video><i class="veil"></i><span class="play"></span><span class="smp">Sample</span></button>`).join('')).join('');
const fcs = $$('.fc');
fcs.forEach((c, i) => clip(c.querySelector('video'), ideas[i % ideas.length].id, false));
const fl = wheel(flow, fcs, {
  size(box) { const W = box.clientWidth; box.style.setProperty('--w', Math.round(Math.min(W * (W < 600 ? .72 : .64), 1400, Math.max(300, innerHeight * .6) * 16 / 9)) + 'px'); },
  live(el, i, ad) { want(el.querySelector('video'), ad < .5); },
  front(i) { const d = ideas[i]; $('#ideaT').textContent = d.t; $('#ideaB').innerHTML = d.b.map(x => `<li>${x}</li>`).join(''); $('#ideaF').innerHTML = d.f + (d.who ? ' <a class="more" href="#who">Choose who is at the table</a>' : ''); $('#flowN').textContent = `${i + 1} of ${ideas.length}`; },
  tap(i) { openFilm(ideas[i].id, false, `${ideas[i].t}. An idea from your pictures.`); }
});
$('#flowPrev').onclick = () => fl.by(-1); $('#flowNext').onclick = () => fl.by(1);

/* upright films */
const phones = $('#phones');
phones.innerHTML = [0, 1, 2].map(() => uprights.map((f, i) => `<button type="button" class="ph card k-media" data-i="${i}" aria-label="Play ${f.t}, ${f.s}"><span class="scr"><img src="m/${f.id}.webp" alt="" width="540" height="960" loading="lazy" draggable="false"><video muted loop playsinline preload="none"></video><i class="veil"></i><span class="play"></span><span class="smp">Sample</span><span class="cap"><b>${f.t}</b><span>${f.s}</span></span></span></button>`).join('')).join('');
const phs = $$('.ph');
phs.forEach((c, i) => clip(c.querySelector('video'), uprights[i % uprights.length].pre || uprights[i % uprights.length].id, false));
const pd = wheel(phones, phs, {
  start: 1,
  size(box) { const W = box.clientWidth, h = Math.round(W < 700 ? Math.max(360, Math.min(innerHeight * .58, 700, W * 1.3)) : Math.max(380, Math.min(innerHeight * .66, 720))); box.style.setProperty('--w', Math.round(h * .53) + 'px'); box.style.setProperty('--h', h + 'px'); },
  live(el, i, ad) { want(el.querySelector('video'), ad < (phones.clientWidth < 700 ? .5 : 1.4)); },
  front(i) { $('#phN').innerHTML = `<b>${uprights[i].t}</b>${uprights[i].s}`; },
  tap(i) { openFilm(uprights[i].id, true, `${uprights[i].t}. ${uprights[i].s.replace(/\.$/, '')}.`); }
});
$('#phPrev').onclick = () => pd.by(-1); $('#phNext').onclick = () => pd.by(1);

/* our work: pick a home, then play its whole film or one of its clips on the big screen */
const screen = $('#screen'), sImg = screen.querySelector('img'), sVid = screen.querySelector('video');
let pj = 0, it = 0;
$('#projects').innerHTML = projects.map((p, i) => `<button type="button" class="project" data-j="${i}" aria-pressed="false">${p.t}</button>`).join('');
function showClip(i) {
  it = i; const p = projects[pj], f = p.items[i];
  screen.classList.toggle('upr', !!f.u);
  screen.style.setProperty('--still', `url("m/${f.id}.webp")`);
  sImg.src = `m/${f.id}.webp`; sVid.classList.remove('live');
  const same = clips.get(sVid) && clips.get(sVid).src === `m/${f.src || f.id}.mp4`;
  clip(sVid, f.src || f.id);
  if (same && sVid.readyState) { sVid.currentTime = f.from || 0; if (!sVid.paused) sVid.classList.add('live'); }
  $('#nowT').textContent = `${p.t}: ${f.t.toLowerCase()}`; $('#nowS').textContent = p.s;
  $$('.tile').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  if (motion) screen.animate([{opacity: .35, transform: 'scale(.985)'}, {opacity: 1, transform: 'none'}], {duration: 700, easing: 'cubic-bezier(.22,1,.36,1)'});
}
function showProject(j) {
  pj = j;
  $$('.project').forEach((b, k) => b.setAttribute('aria-pressed', k === j));
  $('#clips').innerHTML = projects[j].items.map((f, i) => `<button type="button" class="tile" data-w="${i}" aria-pressed="false"><span class="pic"><img src="m/${f.pic || f.id}.webp" alt="" width="360" height="${f.u ? 640 : 203}" loading="lazy"></span><span class="tt">${f.t}<small>${f.k || (f.u ? 'For phones' : 'Short clip')}</small></span></button>`).join('');
  $$('.tile').forEach((b, i) => b.onclick = () => showClip(i));
  showClip(0);
}
$$('.project').forEach((b, i) => b.onclick = () => showProject(i));
screen.onclick = () => { const p = projects[pj], f = p.items[it]; openFilm(f.src || f.id, !!f.u, `${p.t}: ${f.t.toLowerCase()}. ${p.s}`, f.src ? {from: f.from, to: f.to, still: f.id} : null); };
sVid.addEventListener('timeupdate', () => { const f = projects[pj].items[it]; if (f.src && (sVid.currentTime >= f.to || sVid.currentTime < f.from - .4)) sVid.currentTime = f.from; });
sVid.addEventListener('loadedmetadata', () => { const f = projects[pj].items[it]; if (f.src) sVid.currentTime = f.from; });
showProject(0);

/* on a computer or tablet the whole screenful fits: the big screen takes the height that is left */
const works = $('.works');
function fit() {
  screen.style.width = ''; works.style.maxWidth = '';
  if (innerWidth < 761 || innerHeight < 520) return;
  for (let k = 0; k < 2; k++) {
    const h = innerHeight - works.offsetTop - (works.offsetHeight - screen.offsetHeight) - 10, full = works.parentElement.clientWidth;
    const w = Math.min(full, Math.max(420, h * 16 / 9));
    works.style.maxWidth = Math.min(full, Math.max(w, 900)) + 'px'; screen.style.width = Math.min(w, works.clientWidth) + 'px';
  }
}
$$('.project').forEach((b, i) => b.addEventListener('click', fit));
addEventListener('resize', fit); document.fonts.ready.then(fit); fit();

/* four steps: each one shows the actual stage */
const still = (n, alt = '') => `<img src="m/${n}.webp" alt="${alt}" loading="lazy">`;
const plan = `<svg class="plan" viewBox="0 0 220 150" role="img" aria-label="A simple floor plan drawing"><path d="M8 8H212V142H8ZM8 92H92M92 8V62M92 80V142M92 62H150M168 62H212M150 8V62M150 100V142M150 100H212" /><path class="thin" d="M92 62a18 18 0 0 1 18 18H92M168 62a18 18 0 0 1-18 18V62M24 24h44v26H24zM110 110h24v20h-24zM172 20h26v28h-26z"/><text x="50" y="76">Bed</text><text x="120" y="40">Bath</text><text x="50" y="122">Living</text><text x="181" y="124">Terrace</text></svg>`;
$('#stepFig').innerHTML = `
<div class="fig f1"><div class="sheet s-plan">${plan}<b>Your floor plans</b></div><div class="sheet s-pics">${still('r-village', 'A developer render of the village')}${still('r-living', 'A developer render of a living room')}<b>Your renders</b></div><div class="sheet s-brand"><i></i><i></i><i></i><em>Aa</em><b>Your brand guide</b></div></div>
<div class="fig f2" hidden><div class="board">${[['mm-idea-arrival', 'Arrive'], ['mm-idea-village', 'Village'], ['mm-idea-home', 'Home'], ['mm-idea-rooftop', 'Rooftop'], ['mm-cast-1', 'Dinner'], ['mm-hero-water', 'The view']].map((f, i) => `<span>${still(f[0])}<b>${i + 1}<i>. ${f[1]}</i></b></span>`).join('')}</div><p class="yes"><svg class="ic"><use href="#i-check"/></svg>You say yes first</p></div>
<div class="fig f3" hidden><span class="smp">Sample</span><div class="dev wide"><video muted loop playsinline preload="none" poster="m/mm-hero-day.webp"></video></div><div class="dev tall"><video muted loop playsinline preload="none" poster="m/mm-up-day.webp"></video></div><b class="cap-a">Wide for screens</b><b class="cap-b">Upright for phones</b></div>
<div class="fig f4" hidden><div class="site"><i></i>${still('mm-hero-water')}<strong>Marina Mirage</strong><span>Watch the film</span><b>Your website</b></div><div class="post">${still('mm-up-water')}<b>Your socials and ads</b></div><div class="tv">${still('mm-idea-rooftop')}<b>Your sales suite</b></div><em>Example layout</em></div>`;
const figs = $$('.fig');
[['.f3 .wide video', 'mm-hero-day'], ['.f3 .tall video', 'mm-up-day']].forEach(([s, n]) => clip($(s), n));
$('#steps').innerHTML = steps.map((s, i) => `<button type="button" class="step" data-s="${i}" aria-pressed="false"><i><svg viewBox="0 0 64 64" aria-hidden="true"><path pathLength="1" d="${s.d}"/></svg><em>${i + 1}</em></i><span>${s.n}</span></button>`).join('');
let stepAt = 0;
function setStep(n) {
  stepAt = n; $$('.step').forEach((b, i) => { b.setAttribute('aria-pressed', i === n); b.classList.toggle('done', i < n); });
  figs.forEach((f, i) => f.hidden = i !== n);
  const s = steps[n]; $('#stepNo').textContent = s.n; $('#stepText').textContent = s.t; $('#stepNext').textContent = n === 3 ? 'Start again' : 'Next step';
  if (motion) [figs[n], $('#stepText')].forEach(e => e.animate([{opacity: 0, transform: 'translateY(14px)'}, {opacity: 1, transform: 'none'}], {duration: 900, easing: 'cubic-bezier(.22,1,.36,1)'}));
}
const tapped = () => $('#path').classList.add('tapped');
$$('.step').forEach(b => b.onclick = () => { tapped(); setStep(+b.dataset.s); });
$('#stepNext').onclick = () => { tapped(); setStep((stepAt + 1) % 4); };
setStep(0);

/* choose your people: the same dinner, cross-faded at the same moment */
const castV = $$('#castStage video'); let castTop = 0;
$('#castPick').innerHTML = casts.map((c, i) => `<button type="button" class="cast" data-c="${i}" aria-pressed="false"><img src="img/t-${c.id}.webp" alt="" width="640" height="360" loading="lazy"><span>${c.name}</span></button>`).join('');
castV.forEach(v => clip(v, '', false));
function setCast(i, byHand) {
  const c = casts[i], old = castV[castTop], next = byHand ? castV[1 - castTop] : old;
  if (byHand) {
    if (clips.get(old).src === `m/${c.id}.mp4`) { force(old); return mark(i); }
    castTop = 1 - castTop;
    const at = old.currentTime || 0;
    next.poster = `m/${c.id}.webp`;
    clip(next, c.id); force(next);
    next.addEventListener('loadedmetadata', () => { next.currentTime = at % (next.duration || 1); }, {once: true});
    next.classList.add('on'); old.classList.remove('on');
    setTimeout(() => { if (old !== castV[castTop]) { clips.get(old).force = false; unload(old); clips.get(old).want = false; } }, 900);
  } else { next.poster = `m/${c.id}.webp`; clip(next, c.id); }
  mark(i);
}
function force(v) { const k = clips.get(v); k.force = true; k.want = true; run(v); }
function mark(i) {
  $('#castLine').textContent = casts[i].line;
  root.dataset.people = casts[i].name; document.dispatchEvent(new Event('people'));
  $$('.cast').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
}
$$('.cast').forEach(b => b.onclick = () => setCast(+b.dataset.c, true)); setCast(0); delete root.dataset.people; /* goes with the plan only once tapped */
$('#castPlay').onclick = () => force(castV[castTop]);

/* questions: one open at a time */
$('#acc').innerHTML = qs.map((q, i) => `<div class="q"><button type="button" aria-expanded="false" aria-controls="a${i}">${q[0]}${ic('plus')}</button><div class="a" id="a${i}"><div>${Array.isArray(q[1]) ? '<ul>' + q[1].map(t => `<li>${t}</li>`).join('') + '</ul>' : `<p>${q[1]}</p>`}</div></div></div>`).join('');
$$('.q button').forEach(b => b.onclick = () => { const was = b.getAttribute('aria-expanded') === 'true'; $$('.q').forEach(q => { q.classList.remove('open'); q.firstElementChild.setAttribute('aria-expanded', 'false'); }); if (!was) { b.setAttribute('aria-expanded', 'true'); b.parentElement.classList.add('open'); } });

/* trusted by: two rows, about 80px a second */
logos.forEach((r, n) => {
  const ul = document.createElement('ul');
  ul.innerHTML = r.map(l => `<li>${l.f ? `<img${l.tall ? ' class="tall"' : l.big ? ' class="big"' : ''} src="img/${l.f}" alt="${l.n}" data-name="${l.n}" loading="lazy">` : `<span>${l.n}</span>`}</li>`).join('');
  $('#belt' + (n + 1)).append(ul);
});

/* words that light up */
$$('.lit').forEach(p => { p.innerHTML = p.textContent.split(' ').map((w, i) => `<span style="--i:${i}">${w}</span>`).join(' '); seen.observe(p); });

window.MM = {clip, openFilm};

/* cards that tilt under a mouse */
if (fine) $$('.tilt').forEach(c => {
  c.addEventListener('pointermove', e => { if (!motion) return; const r = c.getBoundingClientRect(); c.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 7 + 'deg'); c.style.setProperty('--rx', -((e.clientY - r.top) / r.height - .5) * 6 + 'deg'); });
  c.addEventListener('pointerleave', () => { c.style.setProperty('--ry', '0deg'); c.style.setProperty('--rx', '0deg'); });
});

/* top bar after the hero */
const bar = $('#bar');
new IntersectionObserver(es => { const off = !es[0].isIntersecting; bar.classList.toggle('show', off); bar.inert = !off; }, {rootMargin: '-90px 0px 0px 0px'}).observe($('#top'));

/* less motion: still by default, a play button in the hero and in the top bar */
const mbs = $$('.motion');
if (!motion) mbs.forEach(mb => { mb.hidden = false; mb.onclick = () => {
  motion = !motion; applyMotion();
  if (!motion) clips.forEach(c => c.force = false);
  mbs.forEach(b => { b.classList.toggle('on', motion); b.querySelector('.motion-t').textContent = motion ? 'Stop the films' : 'Play the films'; });
  runAll(); fl.wake(); pd.wake();
}; });
})();
