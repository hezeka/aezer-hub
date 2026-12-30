(() => {
  const root = document.documentElement, all = (s, r = document) => [...r.querySelectorAll(s)], one = (s, r = document) => r.querySelector(s);
  const img = new URL('img/', document.currentScript.src).href, en = root.lang === 'en', still = matchMedia('(prefers-reduced-motion: reduce)');
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  const press = (list, on) => list.forEach(b => b.setAttribute('aria-pressed', b === on));
  const word = (ru, eng) => en ? eng : ru;

  // ---------- Первый экран: картинка, окно, фон ----------
  const hero = one('.hero'), live = one('#live'), page = one('.page'), picture = one('.picture');
  let demo = null, frame = null, scale = 1;
  const walls = { personal: 'dunes', work: 'ridges', test: 'lake' }, url = (name, thumb) => `url("${img}${name}-${root.dataset.theme}${thumb ? '-thumb' : ''}.webp")`;
  // Горизонт у каждой картинки свой, а на сайте он всегда за нижней третью окна: часы и плитки лежат на небе
  const SKY = { dunes: .56, ridges: .5, lake: .7 };
  const measure = name => { const W = hero.clientWidth, H = hero.clientHeight, h = Math.max(.79 * H / SKY[name], H, W / 1.6); return { bw: h * 1.6, bx: (W - h * 1.6) / 2, by: Math.max(H - h, Math.min(0, .79 * H - h * SKY[name])) }; };
  const fitTo = (el, m) => { el.style.backgroundSize = m.bw + 'px auto'; el.style.backgroundPosition = `${m.bx}px ${m.by}px`; };
  // Две подложки по очереди: новая проявляется поверх прежней
  function change(box, name) {
    const picture = url(name), m = measure(name);
    const [a, b] = box.children, next = a.classList.contains('on') ? b : a, prev = next === a ? b : a;
    if (prev.style.backgroundImage === picture) return;
    fitTo(next, m); next.style.backgroundImage = picture; next.classList.add('on'); prev.classList.remove('on');
  }
  function paint() {
    change(one('.wall'), walls[root.dataset.profile]); change(one('.picture'), walls.personal); place();
    all('[data-set]').forEach(b => b.setAttribute('aria-pressed', b.dataset.set === root.dataset.profile));
    all('[data-wall]').forEach(b => { b.style.backgroundImage = url(b.dataset.wall, true); b.setAttribute('aria-pressed', b.dataset.wall === walls[root.dataset.profile]); });
  }
  // Картинка за окном и в окне — одна и та же: рамка её размывает, страница показывает как есть
  function place() {
    const h = hero.getBoundingClientRect(), W = h.width, H = h.height, m = measure(walls[root.dataset.profile]), { bw, bx, by } = m;
    all('.wall .on').forEach(el => fitTo(el, m)); all('.picture .on').forEach(el => fitTo(el, measure(walls.personal)));
    const p = page.getBoundingClientRect(); for (const [k, v] of [['--px', h.left - p.left], ['--py', h.top - p.top], ['--pw', W], ['--ph', H]]) picture.style.setProperty(k, v + 'px');
    if (!frame) return;
    const l = live.getBoundingClientRect(); scale = Math.min(1, l.width / 1180); frame.style.width = l.width / scale + 'px'; frame.style.height = l.height / scale + 'px'; frame.style.transform = `scale(${scale})`;
    demo?.place((bx + h.left - l.left) / scale, (by + h.top - l.top) / scale, bw / scale);
  }
  new ResizeObserver(place).observe(hero);
  const TO = { personal: 'personal', work: 'work', test: 'tests' }, FROM = { personal: 'personal', work: 'work', tests: 'test' };
  function load() {
    if (frame || innerWidth <= 720) return;
    frame = document.createElement('iframe'); frame.title = live.dataset.title; frame.src = `${live.dataset.src}?lang=${root.lang}&theme=${root.dataset.theme}`;
    frame.onload = () => {
      demo = frame.contentWindow.AetherDemo; if (!demo) return;
      demo.onchange = s => { root.dataset.profile = FROM[s.here] || 'personal'; if (['dunes', 'ridges', 'lake'].includes(s.wall)) walls[root.dataset.profile] = s.wall; if (s.theme !== root.dataset.theme && s.theme !== 'auto') { root.dataset.theme = s.theme; save('theme', s.theme); } paint(); };
      place(); setTimeout(() => live.classList.add('on'), 120);
    };
    live.append(frame);
  }
  const tell = o => demo?.set(o);
  const profile = p => { root.dataset.profile = p; tell({ here: TO[p] }); paint(); };
  all('[data-set]').forEach(b => b.onclick = () => profile(b.dataset.set));
  all('[data-wall]').forEach(b => b.onclick = () => { walls[root.dataset.profile] = b.dataset.wall; tell({ wall: b.dataset.wall }); paint(); });
  const theme = t => { root.dataset.theme = t; tell({ theme: t }); paint(); };
  one('#theme').onclick = () => { theme(root.dataset.theme === 'dark' ? 'light' : 'dark'); save('theme', root.dataset.theme); };
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => { let own; try { own = localStorage.getItem('theme'); } catch {} if (!own) theme(e.matches ? 'dark' : 'light'); });
  one('#other').onclick = e => save('lang', e.currentTarget.hreflang);
  const TRY = {
    profile: () => profile({ personal: 'work', work: 'test', test: 'personal' }[root.dataset.profile]),
    tune: d => { demo.go('tablo'); setTimeout(() => d.querySelector('[data-a=tune]')?.click(), 60); },
    shield: d => { demo.go('site/habr'); setTimeout(() => d.querySelector('[data-pop=shield]')?.click(), 60); },
    menu: d => setTimeout(() => d.querySelector('.rw-more')?.click(), 0), set: () => demo.go('settings'),
  };
  all('[data-try]').forEach(b => b.onclick = () => { const r = live.getBoundingClientRect(); if (r.top < 60) live.scrollIntoView({ block: 'center' }); if (demo || b.dataset.try === 'profile') TRY[b.dataset.try](frame?.contentDocument); });

  // ---------- Откуда профиль выходит в интернет ----------
  const LANDS = [['de', word('Германия', 'Germany'), 38, word('Берлин', 'Berlin'), 'Europe/Berlin', word('немецкий', 'German')], ['nl', word('Нидерланды', 'Netherlands'), 51, word('Амстердам', 'Amsterdam'), 'Europe/Amsterdam', word('нидерландский', 'Dutch')],
    ['jp', word('Япония', 'Japan'), 214, word('Токио', 'Tokyo'), 'Asia/Tokyo', word('японский', 'Japanese')], ['br', word('Бразилия', 'Brazil'), 187, word('Сан-Паулу', 'São Paulo'), 'America/Sao_Paulo', word('португальский', 'Portuguese')], ['', word('Прокси замолчал', 'Proxy goes silent')]];
  const hours = zone => new Intl.DateTimeFormat(root.lang, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: zone || undefined }).format(new Date());
  let land = LANDS[0]; const flag = one('#flag');
  function go(x) {
    const off = !x[0]; one('#route').classList.toggle('down', off); one('#sees').classList.toggle('off', off); one('#ping').textContent = off ? word('нет ответа', 'no response') : `${x[2]} ${word('мс', 'ms')}`;
    if (off) return; land = x; flag.classList.add('swap');
    setTimeout(() => { flag.className = 'flag ' + x[0]; }, still.matches ? 0 : 170);
    one('#land').textContent = x[1]; one('#city').textContent = x[3]; one('#there').textContent = hours(x[4]); one('#tongue').textContent = x[5];
  }
  const lands = LANDS.map(x => { const b = document.createElement('button'); b.type = 'button'; b.textContent = x[1]; b.onclick = () => { press(lands, b); go(x); }; return b; });
  one('#lands').append(...lands); press(lands, lands[0]); go(land);

  // ---------- Призма у ссылки ----------
  const chat = one('#chat'), prism = one('#prism'), opened = one('#opened'), link = one('#link');
  const shut = back => { if (prism.hidden) return; prism.hidden = true; if (back) link.focus({ preventScroll: true }); };
  link.onclick = e => {
    e.preventDefault(); const c = chat.getBoundingClientRect(), l = link.getBoundingClientRect(), x = e.clientX || l.left + 40, y = e.clientY || l.bottom;
    opened.hidden = true; prism.hidden = false; prism.style.left = Math.max(-10, Math.min(c.width - prism.offsetWidth + 20, x - c.left - 30)) + 'px'; prism.style.top = y - c.top + 14 + 'px'; one('button', prism).focus({ preventScroll: true });
  };
  const choose = b => { one('b', opened).textContent = b.dataset.open; shut(true); opened.hidden = false; };
  all('[data-open]').forEach(b => b.onclick = () => choose(b));
  prism.onkeydown = e => { const list = all('[data-open]'), n = list.indexOf(document.activeElement); if (/^[1-4]$/.test(e.key)) choose(list[e.key - 1]); else if (e.key === 'Escape') shut(true); else if (/Arrow(Up|Down)/.test(e.key)) { e.preventDefault(); list[(n + (e.key === 'ArrowDown' ? 1 : 3)) % 4].focus(); } };
  document.addEventListener('pointerdown', e => { if (!prism.contains(e.target) && e.target !== link) shut(); });

  // ---------- Щит, хранилище, анкета, письмо ----------
  const level = () => { root.dataset.shield = one('[name=level]:checked').value; };
  all('[name=level]').forEach(r => r.onchange = level);
  all('[data-vault]').forEach(b => b.onclick = () => { one('.vault').dataset.tab = b.dataset.vault; all('[data-vault]').forEach(x => x.setAttribute('aria-pressed', x.dataset.vault === b.dataset.vault)); });
  const people = all('[data-who]'), fields = all('#who dd');
  const fill = b => { b.dataset.who.split('|').forEach((v, k) => { const f = fields[k]; f.textContent = v; f.classList.remove('in'); void f.offsetWidth; f.style.animationDelay = k * 70 + 'ms'; f.classList.add('in'); }); press(people, b); };
  people.forEach(b => b.onclick = () => fill(b));
  one('#lose').onclick = () => { one('#letter').classList.add('closed'); one('#restore').focus({ preventScroll: true }); };
  one('#restore').onclick = () => { one('#letter').classList.remove('closed'); one('#letter textarea').focus({ preventScroll: true }); };

  // ---------- Видео: рассвет в горах, 3 минуты ----------
  const film = one('#film'), seat = one('#seat'), cv = one('canvas', film), g = cv.getContext('2d'), LONG = 180, V = { t: 24, rate: 1, last: 1.5, play: !still.matches, seen: false };
  const night = new Image(), fog = document.createElement('canvas'); fog.width = 512; fog.height = 128;
  { const f = fog.getContext('2d'); let s = 7; const rnd = () => (s = s * 48271 % 2147483647) / 2147483647; for (let i = 0; i < 90; i++) { const x = rnd() * 512, y = 40 + rnd() * 50, r = 14 + rnd() * 46; for (const k of [-512, 0, 512]) { const q = f.createRadialGradient(x + k, y, 0, x + k, y, r); q.addColorStop(0, 'rgba(214,224,240,.13)'); q.addColorStop(1, 'rgba(214,224,240,0)'); f.fillStyle = q; f.fillRect(x + k - r, y - r, r * 2, r * 2); } } }
  function shoot() {
    if (!night.naturalWidth) return; const W = 1920, H = 1080, t = V.t, k = t / LONG, z = 1.16 - .13 * k, iw = W * z, ih = iw / 1.6;
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.drawImage(night, -(iw - W) * (.25 + .5 * k), -(ih - H) * .86, iw, ih);
    g.globalCompositeOperation = 'screen'; const d = g.createLinearGradient(0, 0, 0, H * .72); d.addColorStop(0, `rgba(44,74,132,${.55 * k})`); d.addColorStop(.7, `rgba(255,150,96,${.12 + .5 * k})`); d.addColorStop(1, `rgba(120,120,140,${.3 * k})`); g.fillStyle = d; g.fillRect(0, 0, W, H);
    for (const [y, h, v, a] of [[560, 260, 26, .8], [690, 330, -17, .9], [820, 380, 38, .65]]) { const w = 2600, x = -(((t * v) % w) + w) % w; g.globalAlpha = a; g.drawImage(fog, x, y, w, h); g.drawImage(fog, x + w, y, w, h); }
    g.globalAlpha = 1;
  }
  const mark = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`, num = new Intl.NumberFormat(root.lang, { maximumFractionDigits: 2 });
  let prev = 0, shown = -1;
  function loop(now) {
    const dt = Math.min(.1, (now - prev) / 1000); prev = now; if (!V.seen) return;
    if (V.play) V.t = (V.t + dt * V.rate) % LONG; shoot();
    if (Math.floor(V.t * 5) !== shown) { shown = Math.floor(V.t * 5); one('#now').textContent = mark(V.t); if (document.activeElement !== one('#seek') || V.play) one('#seek').value = V.t; }
    requestAnimationFrame(loop);
  }
  const wake = on => { if (on && !V.seen) { V.seen = true; prev = performance.now(); if (!night.src) { night.onload = shoot; night.src = img + 'ridges-dark.webp'; } requestAnimationFrame(loop); } else if (!on) V.seen = false; };
  new IntersectionObserver(([e]) => wake(e.isIntersecting || film.classList.contains('pip')), { rootMargin: '300px' }).observe(seat);
  let osd = 0; const flash = t => { one('#osd span').textContent = t; one('#osd').classList.add('on'); clearTimeout(osd); osd = setTimeout(() => one('#osd').classList.remove('on'), 800); };
  const setRate = r => { r = Math.round(Math.min(4, Math.max(.3, r)) * 10) / 10; if (r === V.rate) return; if (V.rate !== 1) V.last = V.rate; V.rate = r; one('#rate').textContent = num.format(r) + '×'; flash(num.format(r) + '×'); };
  const toggle = () => { V.play = !V.play; film.classList.toggle('paused', !V.play); };
  const jump = n => { V.t = (V.t + n + LONG) % LONG; flash(mark(V.t)); };
  film.classList.toggle('paused', !V.play); one('#play').onclick = toggle; one('#rate').onclick = () => setRate({ 1: 1.2, 1.2: 1.5, 1.5: 2 }[V.rate] || 1); one('#rate').onwheel = e => { e.preventDefault(); setRate(V.rate + (e.deltaY < 0 ? .1 : -.1)); };
  all('[data-jump]').forEach(b => b.onclick = () => jump(+b.dataset.jump)); one('#seek').oninput = e => { V.t = +e.target.value; shoot(); };
  const away = on => { film.classList.toggle('pip', on); film.style.cssText = ''; (on ? document.body : seat).append(film); if (on) wake(true); else seat.prepend(film); };
  one('#out').onclick = () => away(true); one('#back').onclick = one('#home').onclick = () => away(false);
  // Щелчок — пауза, как в окне браузера; потянули — окно едет за мышью
  film.addEventListener('pointerdown', e => {
    if (e.target.closest('button, input')) return; const pip = film.classList.contains('pip'), r = film.getBoundingClientRect(), sx = e.clientX, sy = e.clientY; let moved = false; film.classList.toggle('touch', e.pointerType !== 'mouse');
    const move = v => { if (!pip) return; if (!moved && Math.hypot(v.clientX - sx, v.clientY - sy) < 5) return; moved = true; film.style.cssText = `left:${Math.max(8, Math.min(innerWidth - r.width - 8, r.left + v.clientX - sx))}px;top:${Math.max(8, Math.min(innerHeight - r.height - 8, r.top + v.clientY - sy))}px;right:auto;bottom:auto`; };
    const end = () => { removeEventListener('pointermove', move); if (!moved && e.target === cv) toggle(); }; addEventListener('pointermove', move); addEventListener('pointerup', end, { once: true });
  });
  const near = () => { if (film.classList.contains('pip')) return true; const r = seat.getBoundingClientRect(); return r.top < innerHeight * .6 && r.bottom > innerHeight * .4; };
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('input, textarea, #desk') || !near() || (window.AetherShot && AetherShot.S.mode !== 'idle')) return;
    const k = e.key.toLowerCase(); if (k === 's' || k === 'ы') setRate(V.rate - .1); else if (k === 'd' || k === 'в') setRate(V.rate + .1); else if (k === 'r' || k === 'к') setRate(V.rate === 1 ? V.last : 1); else if (k === 'z' || k === 'я') jump(-10); else if (k === 'x' || k === 'ч') jump(10);
  });

  // ---------- Калькулятор ----------
  const day = new Intl.DateTimeFormat(root.lang, { day: 'numeric', month: 'long', year: 'numeric' }), out = n => Number.isFinite(n) ? new Intl.NumberFormat(root.lang, { maximumFractionDigits: 8 }).format(+n.toPrecision(12)) : '';
  const many = (n, a, b, c) => { const p = new Intl.PluralRules('ru').select(n); return p === 'one' ? a : p === 'many' ? c : b; };
  function math(s) {
    const t = s.replace(/\s/g, '').replace(/,/g, '.').replace(/[−–]/g, '-').replace(/[×xх*]/gi, '*').replace(/[÷:]/g, '/').match(/\d+\.?\d*|\.\d+|[-+*/()%^]/g) || []; let i = 0;
    if (t.join('').length !== s.replace(/\s/g, '').length || !t.length) return NaN;
    const atom = () => { if (t[i] === '-') { i++; return { v: -atom().v }; } let v; if (t[i] === '(') { i++; v = sum().v; if (t[i] === ')') i++; } else v = parseFloat(t[i++]); if (t[i] === '^') { i++; v **= atom().v; } if (t[i] === '%') { i++; return { v: v / 100, p: true }; } return { v }; };
    const mul = () => { const a = atom(); while (t[i] === '*' || t[i] === '/') { const o = t[i++], b = atom(); a.v = o === '*' ? a.v * b.v : a.v / b.v; a.p = false; } return a; };
    const sum = () => { const a = mul(); while (t[i] === '+' || t[i] === '-') { const k = t[i++] === '+' ? 1 : -1, b = mul(); a.v += k * (b.p ? a.v * b.v : b.v); a.p = false; } return a; };
    const r = sum().v; return i === t.length ? r : NaN;
  }
  const UNITS = [[/^(.+?)\s*(?:см|cm)\s+(?:в|in)\s+(?:фут\S*|feet|foot|ft)$/i, .0328084, n => word(many(n, 'фут', 'фута', 'футов'), 'feet')], [/^(.+?)\s*(?:км|km)\s+(?:в|in)\s+(?:мил\S*|miles?)$/i, .621371, n => word(many(n, 'миля', 'мили', 'миль'), 'miles')], [/^(.+?)\s*(?:мил\S*|miles?)\s+(?:в|in)\s+(?:км|km)$/i, 1.609344, () => word('км', 'km')], [/^(.+?)\s*(?:кг|kg)\s+(?:в|in)\s+(?:фунт\S*|pounds?|lbs?)$/i, 2.20462, n => word(many(n, 'фунт', 'фунта', 'фунтов'), 'pounds')], [/^(.+?)\s*(?:фут\S*|feet|ft)\s+(?:в|in)\s+(?:см|cm)$/i, 30.48, () => word('см', 'cm')]];
  function count(s) {
    s = s.trim(); if (!s) return ''; const d = s.match(/^(?:сегодня|today)\s*([+−–-])\s*(\d{1,5})\s*(?:дн\S*|день|days?)$/i);
    if (d) { const x = new Date(); x.setDate(x.getDate() + (d[1] === '+' ? 1 : -1) * d[2]); return day.format(x).replace(/\s*г\.$/, ''); }
    for (const [re, k, unit] of UNITS) { const m = s.match(re), v = m && math(m[1]); if (m && Number.isFinite(v)) { const r = Math.round(v * k * 100) / 100; return `${out(r)} ${unit(r)}`; } }
    return out(math(s));
  }
  const expr = one('#expr'), sum = () => { one('#sum').textContent = count(expr.value) || '…'; }; expr.oninput = sum;
  all('[data-sum]').forEach(b => b.onclick = () => { expr.value = b.textContent; sum(); });

  // ---------- Часы, движение, выпуск ----------
  const clock = () => {
    const now = new Date(), date = new Intl.DateTimeFormat(root.lang, { weekday: 'long', day: 'numeric', month: 'long' }).format(now);
    one('#clock').textContent = hours(); one('#date').textContent = date[0].toUpperCase() + date.slice(1); one('#there').textContent = hours(land[4]); setTimeout(clock, 60000 - now % 60000 + 50);
  };
  const drift = all('[data-drift]'); let due = false;
  const slide = () => { due = false; for (const el of drift) { const r = el.parentElement.getBoundingClientRect(); if (r.bottom > -200 && r.top < innerHeight + 200) el.style.transform = `translateY(${((r.top + r.height / 2 - innerHeight / 2) * -el.dataset.drift).toFixed(1)}px)`; } };
  if (!still.matches) addEventListener('scroll', () => { if (!due) { due = true; requestAnimationFrame(slide); } }, { passive: true });
  // Каталог появляется вместе с первым выпуском: до него скачивать нечего
  fetch(new URL('../catalog.json', img)).then(r => { if (r.ok) root.classList.add('released'); }).catch(() => {});

  level(); fill(people[0]); sum(); paint(); place(); clock(); if (!still.matches) slide(); load();
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('live-on')));
})();
