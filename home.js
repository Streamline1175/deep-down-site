const $ = id => document.getElementById(id), film = $('film'), clips = [...document.querySelectorAll('video')];
let moving = !matchMedia('(prefers-reduced-motion: reduce)').matches;
const seen = new Set();

// Clips only play while they're on screen.
const run = v => moving && seen.has(v) ? v.play().catch(() => {}) : v.pause();
const eye = new IntersectionObserver(all => all.forEach(x => { x.isIntersecting ? seen.add(x.target) : seen.delete(x.target); run(x.target); }), { threshold: .25 });
clips.forEach(v => eye.observe(v));
const label = () => { $('still').textContent = moving ? 'Pause' : 'Play'; $('sound').textContent = film.muted ? 'Play with sound' : 'Mute'; };
$('still').onclick = () => { moving = !moving; clips.forEach(run); label(); };
$('sound').onclick = () => {
  film.muted = !film.muted;
  if (!film.muted) { film.currentTime = 0; moving = true; seen.add(film); clips.forEach(run); }
  label();
};
label();

// Dig one up
const pit = $('pit'), shelf = $('shelf'), got = new Set();
FINDS.forEach((f, n) => { const li = document.createElement('li'); li.className = f[2]; li.innerHTML = `<i class="find" style="--n:${n}"></i>`; shelf.append(li); });
$('swing').onclick = () => {
  let roll = Math.random() * 100, rarity = 'common';
  for (const [k, odds] of Object.entries(ODDS)) { if (roll < odds) { rarity = k; break; } roll -= odds; }
  const some = FINDS.map((f, n) => n).filter(n => FINDS[n][2] === rarity), n = some[Math.floor(Math.random() * some.length)], [name, words, , biome, dirt] = FINDS[n];
  pit.className = 'pit ' + rarity; pit.style.setProperty('--dirt', dirt); pit.replaceChildren();
  const add = (tag, text) => { const x = document.createElement(tag); x.textContent = text; pit.append(x); return x; };
  add('small', rarity[0].toUpperCase() + rarity.slice(1)); const i = add('i', ''); i.className = 'find'; i.style.setProperty('--n', n);
  add('strong', name); add('em', words); void pit.offsetWidth; pit.classList.add('new');
  got.add(n); shelf.children[n].classList.add('got');
  $('count').textContent = got.size === 36 ? 'All 36 found. Your server’s museum is next.' : `${got.size} of 36 found. This one is from ${biome}.`;
};

// The page is a hole too
const depth = $('depth');
const sink = () => { const y = scrollY, end = document.documentElement.scrollHeight - innerHeight; depth.textContent = Math.round(1100 * y / Math.max(1, end)).toLocaleString('en-US') + ' M'; depth.classList.toggle('on', y > 200); };
addEventListener('scroll', sink, { passive: true }); sink();
