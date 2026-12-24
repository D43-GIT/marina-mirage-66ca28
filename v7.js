(() => {
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const k = calm ? .55 : 1; /* gentler, never frozen */
document.documentElement.classList.toggle('calm', calm);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* ---- logos scroll by themselves on every screen; hold to stop, drag to move ---- */
const belts = $$('.belt').map((box, n) => {
  const ul = box.querySelector('ul'), own = [...ul.children];
  const b = {box, ul, own, x: 0, set: 0, dir: n ? 1 : -1, held: false, seen: false, px: 0};
  b.build = () => {
    $$('li[aria-hidden]', ul).forEach(l => l.remove());
    b.set = own.reduce((w, l) => w + l.offsetWidth, 0);
    if (!b.set) return;
    for (let i = Math.ceil(box.clientWidth / b.set) + 1; i > 0; i--) own.forEach(l => { const c = l.cloneNode(true); c.setAttribute('aria-hidden', 'true'); $$('img', c).forEach(m => m.loading = 'eager'); ul.append(c); });
  };
  box.addEventListener('pointerdown', e => { b.held = true; b.px = e.clientX; });
  box.addEventListener('pointermove', e => { if (b.held) { b.x += e.clientX - b.px; b.px = e.clientX; } });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => box.addEventListener(t, () => b.held = false));
  new IntersectionObserver(es => b.seen = es[0].isIntersecting).observe(box);
  new ResizeObserver(() => b.build()).observe(box);
  $$('img', ul).forEach(m => { m.loading = 'eager'; m.addEventListener('load', b.build); });
  return b;
});

/* ---- the two of us: bubbles that bob, can be pulled, and stay joined ---- */
const wrap = document.getElementById('bubs'), svg = wrap.querySelector('.bond'), paths = $$('path', svg), sparks = $$('circle', svg);
const orbs = $$('.orb', wrap).map((el, i) => ({el, i, x: 0, y: 0, vx: 0, vy: 0, held: false, sx: 0, sy: 0, moved: 0}));
let bubsSeen = false;
new IntersectionObserver(es => bubsSeen = es[0].isIntersecting).observe(wrap);
orbs.forEach(o => {
  const ball = o.el.querySelector('.ball');
  const pop = (b, delay) => b.animate([{scale: 1}, {scale: 1.13}, {scale: .95}, {scale: 1}], {duration: 900, delay, easing: 'cubic-bezier(.22,1,.36,1)'});
  o.el.addEventListener('pointerdown', e => { o.held = true; o.moved = 0; o.sx = e.clientX - o.x; o.sy = e.clientY - o.y; try { o.el.setPointerCapture(e.pointerId); } catch (_) {} });
  o.el.addEventListener('pointermove', e => {
    if (o.held) { const x = clamp(e.clientX - o.sx, -110, 110), y = clamp(e.clientY - o.sy, -90, 90); o.moved += Math.abs(x - o.x) + Math.abs(y - o.y); o.x = x; o.y = y; }
    const r = ball.getBoundingClientRect();
    ball.style.transform = `perspective(600px) rotateY(${((e.clientX - r.left) / r.width - .5) * 30}deg) rotateX(${-((e.clientY - r.top) / r.height - .5) * 30}deg)`;
  });
  const drop = () => { o.held = false; ball.style.transform = ''; };
  o.el.addEventListener('pointerup', drop); o.el.addEventListener('pointercancel', drop); o.el.addEventListener('pointerleave', () => { if (!o.held) ball.style.transform = ''; });
  o.el.addEventListener('click', () => { pop(ball, 0); pop(orbs[1 - o.i].el.querySelector('.ball'), 260); });
});
function bubbles(t) {
  const w = wrap.getBoundingClientRect();
  const pts = orbs.map(o => {
    if (!o.held) { o.vx = (o.vx - o.x * .045) * .9; o.vy = (o.vy - o.y * .045) * .9; o.x += o.vx; o.y += o.vy; }
    const bx = o.x + Math.sin(t / 1900 + o.i * 2.4) * 5 * k, by = o.y + Math.sin(t / 1150 + o.i * 3.1) * 12 * k;
    o.el.style.transform = `translate3d(${bx}px,${by}px,0)`;
    const r = o.el.getBoundingClientRect();
    return {x: r.left - w.left + r.width / 2, y: r.top - w.top + r.height / 2};
  });
  const [a, b] = pts, mid = (a.y + b.y) / 2;
  const d = `M${a.x} ${a.y}C${a.x} ${mid + 40} ${b.x} ${mid - 40} ${b.x} ${b.y}`;
  paths.forEach(p => p.setAttribute('d', d));
  paths[1].style.strokeDashoffset = -t / 60 * k;
  const len = paths[1].getTotalLength();
  sparks.forEach((c, i) => { const p = paths[1].getPointAtLength(len * ((t / 3600 * k + i * .5) % 1)); c.setAttribute('cx', p.x); c.setAttribute('cy', p.y); });
}

/* ---- depth while scrolling: things tip towards you and settle flat in the middle ---- */
const depth = [['.duo', 7, .03], ['.screen', 6, .02], ['.who-stage', 6, .02], ['.step-fig', 5, .02]].flatMap(([s, deg, sc]) => $$(s).map(el => ({el, deg, sc})));
const far = document.querySelector('.talk>img'), heroPics = $$('.hp,.hv');
function scrollDepth() {
  const vh = innerHeight;
  depth.forEach(d => {
    const r = d.el.getBoundingClientRect(); if (r.bottom < -100 || r.top > vh + 100) return;
    const raw = clamp((r.top + r.height / 2 - vh / 2) / vh, -1, 1), p = Math.sign(raw) * Math.max(0, Math.abs(raw) - .12);
    d.el.style.transform = `perspective(1200px) rotateX(${p * d.deg * k}deg) scale(${1 - Math.abs(p) * d.sc})`;
  });
  if (far) { const r = far.parentElement.getBoundingClientRect(); if (r.top < vh) far.style.transform = `scale(1.14) translateY(${clamp(r.top / vh, -1, 1) * -5 * k}%)`; }
  if (scrollY < vh) heroPics.forEach(h => h.style.transform = `translate3d(0,${scrollY * .22 * k}px,0) scale(${1 + scrollY / vh * .08 * k})`);
}

/* ---- swipe rows turn in 3D as they pass ---- */
const rows = $$('.row');
/* the turn goes on an inner layer, so the card itself stays put and the row still lands dead centre */
$$('.row>.card').forEach(c => { const f = document.createElement('span'); f.className = 'face'; f.append(...c.childNodes); c.append(f); });
function turn(row) {
  const box = row.getBoundingClientRect(); if (box.bottom < 0 || box.top > innerHeight) return;
  const mid = row.scrollLeft + row.clientWidth / 2;
  $$(':scope>.card', row).forEach(c => { const d = clamp((c.offsetLeft + c.offsetWidth / 2 - mid) / c.offsetWidth, -1.3, 1.3); const soft = c.classList.contains('fc') ? .35 : 1; c.firstElementChild.style.transform = `perspective(1100px) rotateY(${-d * 24 * soft * k}deg) scale(${1 - Math.min(Math.abs(d), 1) * .09 * soft})`; });
}
rows.forEach(row => {
  row.addEventListener('scroll', () => turn(row), {passive: true});
  /* a mouse can drag them, like a finger */
  let on = false, x = 0, moved = 0;
  row.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button) return; on = true; x = e.clientX; moved = 0; });
  addEventListener('pointermove', e => { if (!on) return; const d = e.clientX - x; x = e.clientX; moved += Math.abs(d); if (moved > 6) { row.classList.add('dragging'); row.scrollLeft -= d; } });
  addEventListener('pointerup', () => { if (!on) return; on = false; if (!row.classList.contains('dragging')) return;
    const mid = row.scrollLeft + row.clientWidth / 2, best = $$(':scope>.card', row).map(c => c.offsetLeft + c.offsetWidth / 2 - mid).sort((a, b) => Math.abs(a) - Math.abs(b))[0];
    row.scrollBy({left: best, behavior: 'smooth'}); setTimeout(() => row.classList.remove('dragging'), 650); });
  row.addEventListener('click', e => { if (moved > 6) { e.stopPropagation(); e.preventDefault(); moved = 0; } }, true);
});

/* ---- press or point at a card and it leans to your finger ---- */
const LEAN = '.tile,.project,.cast,.reasons li,.screen,.who-stage,.duo-box,.pl-pack,.kind,.step-fig .sheet,.step-fig .board span';
let leaning = null, off = 0;
const flat = () => { if (!leaning) return; if (!leaning.matches('.screen,.who-stage')) leaning.style.transform = ''; leaning.classList.remove('pressing'); leaning = null; };
function lean(e, pressed) {
  const el = e.target.closest && e.target.closest(LEAN); if (el !== leaning) flat();
  if (!el) return; clearTimeout(off); leaning = el;
  const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5, m = r.width > 500 ? 6 : 13;
  el.style.transform = `perspective(800px) rotateY(${x * m * k}deg) rotateX(${-y * m * k}deg) scale(${pressed ? .97 : 1.015})`;
  if (pressed) el.classList.add('pressing');
}
document.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') lean(e, false); }, {passive: true});
document.addEventListener('pointerdown', e => lean(e, true), {passive: true});
['pointerup', 'pointercancel'].forEach(t => document.addEventListener(t, e => { if (e.pointerType !== 'mouse' || t === 'pointercancel') off = setTimeout(flat, 260); }, {passive: true}));

/* ---- one clock ---- */
let dirty = true, last = 0;
addEventListener('scroll', () => dirty = true, {passive: true});
addEventListener('resize', () => dirty = true);
function tick(t) {
  const dt = Math.min(50, t - last || 16); last = t;
  if (!document.hidden && !document.querySelector('dialog[open]')) {
    belts.forEach(b => { if (!b.seen || !b.set) return; if (!b.held) b.x += b.dir * dt * .045 * k; b.x = ((b.x % b.set) - b.set) % b.set; b.ul.style.transform = `translate3d(${b.x}px,0,0)`; });
    if (bubsSeen) bubbles(t);
    if (dirty) { dirty = false; scrollDepth(); rows.forEach(turn); }
  }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
})();
