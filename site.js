// 眼淚、海面、會看你的眼睛
const $ = s => document.querySelector(s), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const top_ = $('#top'), cv = $('#sea'), g = cv.getContext('2d'), logo = $('#logo'), svg = logo.querySelector('svg');
const eyes = [...document.querySelectorAll('.eye')].map(e => ({ pu: e.querySelector('.pu'), gl: e.querySelector('.gl'), x: +e.querySelector('.pu').getAttribute('cx'), y: 172, dx: 0, dy: 0 }));
let W, H, dpr, N, h, v, level, drops = [], mouse = null, sob = 0;
function size() {
  dpr = Math.min(2, devicePixelRatio || 1); W = top_.clientWidth; H = top_.clientHeight; cv.width = W * dpr; cv.height = H * dpr;
  N = Math.ceil(W / 9) + 2; h = new Float32Array(N); v = new Float32Array(N); level = H - (W < 821 ? 104 : 84);
}
size(); addEventListener('resize', size);
const at = (x, y) => { const r = svg.getBoundingClientRect(), t = top_.getBoundingClientRect(), k = r.width / 1080; return [r.left - t.left + (x + 14) * k, r.top - t.top + y * k, k]; };
function push(x, f, w = 2) { const i = Math.round(x / 9); for (let d = -w; d <= w; d++) if (h[i + d] !== undefined) v[i + d] += f * (1 - Math.abs(d) / (w + 1)); }
function tear(e, big) {
  const side = Math.random() < .5 ? -1 : 1, [x, y, k] = at(e.x + side * 34, 214);
  drops.push({ x, y, vx: big ? side * (40 + Math.random() * 190) : side * 6, vy: big ? -150 - Math.random() * 190 : 10, r: (big ? 9 + Math.random() * 9 : 15) * Math.max(.55, k), s: 0 });
}
function drop(d) {
  const r = d.r * Math.min(1, d.s), a = Math.atan2(d.vy, d.vx) - Math.PI / 2, st = 1 + Math.min(.7, Math.hypot(d.vx, d.vy) / 900);
  g.save(); g.translate(d.x, d.y); g.rotate(a); g.scale(1, st); g.beginPath(); g.moveTo(0, -r * 1.7); g.bezierCurveTo(r * .5, -r * .8, r, -r * .3, r, r * .15); g.arc(0, r * .15, r, 0, Math.PI); g.bezierCurveTo(-r, -r * .3, -r * .5, -r * .8, 0, -r * 1.7); g.fillStyle = '#45aef0'; g.fill(); g.lineWidth = Math.max(2.5, r * .28); g.strokeStyle = '#2a2025'; g.stroke(); g.restore();
}
let last = 0, next = [0, .7], seen = true;
function draw(t) {
  g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
  drops.forEach(drop);
  const Y = i => level + h[i] + Math.sin(i * .17 + t * 1.5) * 5 + Math.sin(i * .07 - t) * 5;
  g.beginPath(); g.moveTo(-10, H + 9); for (let i = 0; i < N; i++) g.lineTo(i * 9, Y(i)); g.lineTo(W + 20, H + 9); g.closePath(); g.fillStyle = '#45aef0'; g.fill();
  g.beginPath(); for (let i = 0; i < N; i++) i ? g.lineTo(i * 9, Y(i)) : g.moveTo(-6, Y(0)); g.lineWidth = 6; g.lineJoin = 'round'; g.strokeStyle = '#2a2025'; g.stroke();
}
function tick(now) {
  requestAnimationFrame(tick); if (!seen) return;
  const t = now / 1000, dt = Math.min(.033, t - last); last = t; sob -= dt;
  eyes.forEach((e, i) => { if (t > next[i]) { tear(e, sob > 0); next[i] = t + (sob > 0 ? .035 : .9 + Math.random() * 1.3); } });
  for (const d of drops) {
    d.s += dt * 5; if (d.s < 1 && Math.abs(d.vx) < 20) { d.y += 8 * dt; continue; }
    d.vy += 1050 * dt; d.x += d.vx * dt; d.y += d.vy * dt;
    if (d.y > level + 4) { push(d.x, d.r * 13, 2); d.dead = true; }
  }
  drops = drops.filter(d => !d.dead);
  for (let i = 0; i < N; i++) v[i] += (-55 * h[i] - 2.2 * v[i]) * dt;
  for (let p = 0; p < 3; p++) for (let i = 0; i < N; i++) { const a = i ? h[i - 1] : h[i], b = i < N - 1 ? h[i + 1] : h[i]; v[i] += (a + b - 2 * h[i]) * 260 * dt; }
  for (let i = 0; i < N; i++) h[i] = Math.max(-46, Math.min(46, h[i] + v[i] * dt));
  for (const e of eyes) { // 眼珠看著游標，沒游標就往下看遊戲
    let dx = Math.sin(t * .7) * 7, dy = 12;
    if (mouse) { const [x, y] = at(e.x, e.y), a = mouse[0] - x, b = mouse[1] - y, l = Math.hypot(a, b) || 1, m = Math.min(16, l * .13); dx = a / l * m; dy = b / l * m; }
    e.dx += (dx - e.dx) * .16; e.dy += (dy - e.dy) * .16;
    e.pu.setAttribute('cx', e.x + e.dx); e.pu.setAttribute('cy', e.y + e.dy); e.gl.setAttribute('cx', e.x + 8 + e.dx * .85); e.gl.setAttribute('cy', e.y - 9 + e.dy * .85);
  }
  draw(t);
}
let lastX = null;
addEventListener('pointermove', e => {
  if (e.pointerType === 'touch') return; const r = top_.getBoundingClientRect(); mouse = [e.clientX - r.left, e.clientY - r.top];
  if (Math.abs(mouse[1] - level) < 34 && lastX !== null) push(mouse[0], Math.min(70, Math.abs(mouse[0] - lastX) * 5), 2); lastX = mouse[0];
});
logo.onclick = () => { sob = 1.3; next = [0, 0]; logo.classList.remove('sob'); void logo.offsetWidth; logo.classList.add('sob'); };
new IntersectionObserver(e => { seen = e[0].isIntersecting; }).observe(top_);
if (calm) draw(0); else requestAnimationFrame(tick);


// 點店面換看板，再點一次進店
const shops = [...document.querySelectorAll('.shop')], cards = [...document.querySelectorAll('#board article')], walk = $('#walk'), sts = [...document.querySelectorAll('.st')];
const jumps = [...document.querySelectorAll('#jump button')], inSt = id => shops.filter(s => s.dataset.s === id);
let cur = null, shot = 0, moving = 0;
function go(s, how) { // 把整條街滑到畫面中間；街比螢幕寬（手機）就對準那間店
  const st = s.closest('.st'), c = st.offsetWidth > walk.clientWidth + 2 ? s : st;
  moving = performance.now() + (how === 'auto' ? 200 : 900);
  walk.scrollTo({ left: c.offsetLeft + c.offsetWidth / 2 - walk.clientWidth / 2, behavior: calm ? 'auto' : how });
}
function pick(s, how) {
  cur = s; shot = 0; const i = +s.dataset.i, id = s.dataset.s;
  cards.forEach((c, k) => { c.hidden = k !== i; }); shops.forEach(x => x.classList.toggle('on', x === s)); jumps.forEach(b => b.classList.toggle('on', b.dataset.s === id)); top_.dataset.s = id;
  cards[i].querySelectorAll('img').forEach((m, k) => { m.loading = 'eager'; m.classList.toggle('on', !k); });
  if (how) go(s, how);
}
shops.forEach(s => s.addEventListener('click', e => { if (e.metaKey || e.ctrlKey || s === cur) return; e.preventDefault(); pick(s, 'smooth'); }));
$('#lucky').onclick = () => { const a = shops.filter(s => s !== cur && +s.dataset.i < cards.length - 1 && !s.classList.contains('soon')); pick(a[Math.floor(Math.random() * a.length)], 'smooth'); };
if (!calm) setInterval(() => { const m = [...cards[+cur.dataset.i].querySelectorAll('img')]; if (m.length < 2 || document.hidden) return; shot = (shot + 1) % m.length; m.forEach((x, k) => x.classList.toggle('on', k === shot)); }, 2400);
jumps.forEach(b => { b.onclick = () => pick(inSt(b.dataset.s)[0], 'smooth'); });
// 自己用手滑到別條街，看板和天空跟著換
let wait; walk.addEventListener('scroll', () => {
  clearTimeout(wait); wait = setTimeout(() => {
    if (performance.now() < moving) return; const x = walk.scrollLeft + walk.clientWidth / 2, st = sts.find(t => x < t.offsetLeft + t.offsetWidth) || sts[sts.length - 1];
    if (st.dataset.s !== cur.dataset.s) pick(inSt(st.dataset.s)[0]);
  }, 140);
});
addEventListener('resize', () => go(cur, 'auto'));
pick(shops.find(s => +s.dataset.i === Math.max(0, cards.findIndex(c => !c.hidden))), 'auto');
