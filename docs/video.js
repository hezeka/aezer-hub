// Видео на странице и его отдельное окно. Кнопки, окошко скорости, меню плашки и клавиши — как в браузере;
// сам ролик рисуется здесь же: рассвет в горах, три минуты, вместе с ветром.
(() => {
  const film = document.getElementById('film'), seat = document.getElementById('seat'); if (!film) return;
  const root = document.documentElement, en = root.lang === 'en', still = matchMedia('(prefers-reduced-motion: reduce)');
  const one = (s, r = film) => r.querySelector(s), all = (s, r = film) => [...r.querySelectorAll(s)], word = (ru, eng) => en ? eng : ru;
  const img = new URL('img/', document.currentScript.src).href, LONG = 180, V = { t: 24, rate: 1, last: 1.5, play: !still.matches, seen: false, vol: .7, quiet: true, cc: false, vot: '', busy: false, rec: 0 };
  const cv = one('canvas'), g = cv.getContext('2d'), pip = () => film.classList.contains('pw'), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const num = new Intl.NumberFormat(root.lang, { maximumFractionDigits: 2 }), times = r => num.format(r) + '×', mark = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  // ---------- Ролик ----------
  const night = new Image(), fog = document.createElement('canvas'); fog.width = 512; fog.height = 128;
  { const f = fog.getContext('2d'); let s = 7; const rnd = () => (s = s * 48271 % 2147483647) / 2147483647; for (let i = 0; i < 90; i++) { const x = rnd() * 512, y = 40 + rnd() * 50, r = 14 + rnd() * 46; for (const k of [-512, 0, 512]) { const q = f.createRadialGradient(x + k, y, 0, x + k, y, r); q.addColorStop(0, 'rgba(214,224,240,.13)'); q.addColorStop(1, 'rgba(214,224,240,0)'); f.fillStyle = q; f.fillRect(x + k - r, y - r, r * 2, r * 2); } } }
  function shoot() {
    if (!night.naturalWidth) return; const W = 1920, H = 1080, t = V.t, k = t / LONG, z = 1.16 - .13 * k, iw = W * z, ih = iw / 1.6;
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.drawImage(night, -(iw - W) * (.25 + .5 * k), -(ih - H) * .86, iw, ih);
    g.globalCompositeOperation = 'screen'; const d = g.createLinearGradient(0, 0, 0, H * .72); d.addColorStop(0, `rgba(44,74,132,${.55 * k})`); d.addColorStop(.7, `rgba(255,150,96,${.12 + .5 * k})`); d.addColorStop(1, `rgba(120,120,140,${.3 * k})`); g.fillStyle = d; g.fillRect(0, 0, W, H);
    for (const [y, h, v, a] of [[560, 260, 26, .8], [690, 330, -17, .9], [820, 380, 38, .65]]) { const w = 2600, x = -(((t * v) % w) + w) % w; g.globalAlpha = a; g.drawImage(fog, x, y, w, h); g.drawImage(fog, x + w, y, w, h); }
    g.globalAlpha = 1;
  }
  const LINES = [[22, word('Перед рассветом в долине всегда туман.', 'There is always fog in the valley before dawn.')], [30, ''], [33, word('Он держится, пока солнце не поднимется над хребтом.', 'It stays until the sun rises above the ridge.')], [42, ''], [46, word('Первый свет достаётся самой высокой вершине.', 'The first light goes to the highest peak.')], [54, ''], [62, word('Ветер стихает, и слышно, как внизу шумит река.', 'The wind drops, and you can hear the river below.')], [72, ''], [90, word('Через час здесь будет совсем светло.', 'In an hour it will be broad daylight.')], [98, '']];

  // ---------- Что показано ----------
  let prev = 0, shown = '';
  function show() {
    const p = V.t / LONG * 100, k = Math.floor(V.t) + '|' + V.play; one('.vd-native .bar i').style.width = p + '%'; one('.pw-scrub .done').style.width = p + '%'; one('.pw-scrub .buf').style.width = Math.min(100, p + 17) + '%'; one('.pw-knob').style.left = p + '%';
    if (k !== shown) { shown = k; one('[data-now]').textContent = mark(V.t); one('[data-time]').textContent = `${mark(V.t)} / 3:00`; one('.pw-scrub').setAttribute('aria-valuenow', Math.floor(V.t)); one('.pw-scrub').setAttribute('aria-valuetext', mark(V.t)); }
    const line = V.cc ? (LINES.findLast(l => l[0] <= V.t) || ['', ''])[1] : '', el = one('.pw-subs span'); if (el.textContent !== line) el.textContent = line;
    if (V.rec) one('[data-rec]').textContent = `${word('Записано', 'Recorded')} ${mark((performance.now() - V.rec) / 1000)}`;
  }
  function loop(now) { const dt = Math.min(.1, (now - prev) / 1000); prev = now; if (!V.seen) return; if (V.play && !V.hold) V.t = (V.t + dt * V.rate) % LONG; shoot(); show(); requestAnimationFrame(loop); }
  const wake = on => { if (on && !V.seen) { V.seen = true; prev = performance.now(); if (!night.src) { night.onload = shoot; night.src = img + 'ridges-dark.webp'; } requestAnimationFrame(loop); } else if (!on) V.seen = false; };
  new IntersectionObserver(([e]) => { V.near = e.isIntersecting; wake(V.near || pip()); }, { rootMargin: '300px' }).observe(seat);
  let osdT = 0; const osd = t => { const el = one('#osd'); one('span', el).textContent = t; el.classList.add('on'); clearTimeout(osdT); osdT = setTimeout(() => el.classList.remove('on'), 900); };
  let tipT = 0; const tip = (t, ms = 2600) => { const el = one('.pw-tip'); el.hidden = !pip(); el.textContent = t; clearTimeout(tipT); tipT = setTimeout(() => { el.hidden = true; }, ms); };

  // ---------- Скорость ----------
  function setRate(r, how) {
    r = clamp(Math.round(r * 100) / 100, .1, 16); if (r !== 1) V.last = r; V.rate = r;
    all('[data-rate]').forEach(el => { el.textContent = times(r); }); one('#plate [data-rate]').hidden = r === 1; const p = clamp((r - .5) / 2.5, 0, 1) * 100;
    all('[data-rail]').forEach(el => { one('i', el).style.width = one('b', el).style.left = p + '%'; el.setAttribute('aria-valuenow', r); el.setAttribute('aria-valuetext', times(r)); });
    all('[data-chip]').forEach(b => { b.textContent = times(+b.dataset.chip); b.classList.toggle('on', +b.dataset.chip === r); b.setAttribute('aria-pressed', +b.dataset.chip === r); });
    if (how === 'key') osd(times(r)); placePlate();
  }
  // Тянуть можно любую шкалу: время, скорость, громкость
  const pull = (el, to, done) => el.addEventListener('pointerdown', e => {
    e.preventDefault(); e.stopPropagation(); const line = one('.pw-line', el) || el, at = v => { const r = line.getBoundingClientRect(); to(clamp((v.clientX - r.left) / r.width, 0, 1), v); }; el.setPointerCapture(e.pointerId); at(e); film.classList.add('hold');
    el.onpointermove = at; el.onpointerup = el.onpointercancel = () => { el.onpointermove = null; film.classList.remove('hold'); done?.(); };
  });
  const steps = (el, f) => el.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); e.stopPropagation(); f(d); } });
  all('[data-rail]').forEach(el => { pull(el, p => setRate(Math.round((.5 + p * 2.5) * 20) / 20)); steps(el, d => setRate(V.rate + d * .1)); });
  all('[data-seek]').forEach(el => { pull(el, p => { V.hold = true; V.t = p * (LONG - .1); shoot(); show(); at(p); }, () => { V.hold = false; one('.pw-at').hidden = true; }); steps(el, d => jump(d * 5)); });
  const at = p => { const a = one('.pw-at'), w = film.clientWidth; if (!pip()) return; a.hidden = false; a.textContent = mark(p * LONG); a.style.left = `calc(22px + (100% - 44px) * ${p})`; a.style.bottom = document.fullscreenElement === film ? '98px' : '80px'; if (document.fullscreenElement === film) { const r = one('.pw-scrub').getBoundingClientRect(); a.style.left = r.left + r.width * p + 'px'; } return w; };
  one('.pw-scrub').addEventListener('pointermove', e => { const r = one('.pw-scrub .pw-line').getBoundingClientRect(); at(clamp((e.clientX - r.left) / r.width, 0, 1)); }); one('.pw-scrub').addEventListener('pointerleave', () => { if (!V.hold) one('.pw-at').hidden = true; });
  const jump = n => { V.t = (V.t + n + LONG) % LONG; shoot(); show(); };

  // ---------- Звук: ветер из шума ----------
  let air = null;
  function sound() {
    const on = !V.quiet && V.play && V.vol > 0; film.classList.toggle('quiet', V.quiet || !V.vol); const v = V.quiet ? 0 : V.vol; one('.pw-vol .done').style.width = v * 100 + '%'; one('[data-volume]').setAttribute('aria-valuenow', Math.round(v * 100));
    if (on && !air) try {
      const a = new AudioContext(), n = a.createBuffer(1, a.sampleRate * 6, a.sampleRate), d = n.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { l = (l + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = l * 3; }
      const s = a.createBufferSource(), f = a.createBiquadFilter(), w = a.createGain(), o = a.createOscillator(), k = a.createGain(); s.buffer = n; s.loop = true; f.type = 'bandpass'; f.frequency.value = 420; f.Q.value = .6; o.frequency.value = .09; k.gain.value = 190; o.connect(k).connect(f.frequency); w.gain.value = 0; s.connect(f).connect(w).connect(a.destination); s.start(); o.start(); air = { a, w };
    } catch { return; }
    if (air) { air.a.resume(); air.w.gain.setTargetAtTime(on ? V.vol * .5 : 0, air.a.currentTime, .12); }
  }
  pull(one('[data-volume]'), p => { V.vol = p; V.quiet = p === 0; sound(); }); steps(one('[data-volume]'), d => { V.vol = clamp((V.quiet ? 0 : V.vol) + d * .05, 0, 1); V.quiet = !V.vol; sound(); });

  // ---------- Меню плашки, скачивание, запись ----------
  const MENUS = ['#vmenu', '#vspeed', '#vrec'];
  function menu(id) { for (const m of MENUS) one(m).hidden = m !== id || !one(m).hidden; one('.vd-more').classList.toggle('on', !one('#vmenu').hidden || !one('#vrec').hidden); one('#plate .vd-rate').classList.toggle('on', !one('#vspeed').hidden); placePlate(); }
  const shut = () => { for (const m of MENUS) one(m).hidden = true; one('.vd-more').classList.remove('on'); one('#plate .vd-rate').classList.remove('on'); };
  function get(q = '1080p') {
    if (V.busy) return; V.busy = true; shut(); const b = all('.vd-more, .dl'); b.forEach(x => x.classList.add('busy')); const t0 = performance.now(), tell = pip() ? tip : t => osd(t);
    const step = () => { const p = Math.min(1, (performance.now() - t0) / 3600); all('.vd-ring .fg').forEach(c => { c.style.strokeDashoffset = 50.3 * (1 - p); }); if (p < 1) { if (pip()) tip(`${word('Скачивается', 'Downloading')} ${q} · ${Math.round(p * 100)} %`); setTimeout(step, 90); } else { V.busy = false; b.forEach(x => x.classList.remove('busy')); tell(word('Готово. В браузере файл был бы в загрузках', 'Done. In the browser it would be in Downloads'), 4000); } }; step();
  }
  const record = () => { V.rec = V.rec ? 0 : performance.now(); shut(); if (V.rec) { show(); menu('#vrec'); } else osd(word('Запись остановлена', 'Recording stopped')); };

  // Плашку можно тянуть вдоль верхнего края, место запоминается
  const plate = one('#plate'), track = one('#track'); let spot = 1; try { spot = clamp(+(localStorage.getItem('plate') ?? 1), 0, 1); } catch {}
  const side = () => Math.max(12, parseFloat(getComputedStyle(one('.vd-native')).paddingLeft) || 12);
  function placePlate() { if (pip()) return; const s = side(), free = film.clientWidth - plate.offsetWidth - s * 2, x = s + spot * free; plate.style.left = x + 'px'; track.style.left = track.style.right = s + 'px'; for (const id of MENUS) { const m = one(id); if (!m.hidden) m.style.left = clamp(x + plate.offsetWidth / 2 > film.clientWidth / 2 ? x + plate.offsetWidth - m.offsetWidth : x, 12, film.clientWidth - m.offsetWidth - 12) + 'px'; } }
  one('#out').addEventListener('pointerdown', e => {
    const b = e.currentTarget, sx = e.clientX, sl = plate.offsetLeft; let drag = false; b.setPointerCapture(e.pointerId);
    b.onpointermove = v => { if (!drag && Math.abs(v.clientX - sx) < 5) return; if (!drag) { drag = true; shut(); plate.classList.add('dragging'); track.classList.add('on'); } plate.style.left = clamp(sl + v.clientX - sx, side(), film.clientWidth - plate.offsetWidth - side()) + 'px'; };
    b.onpointerup = () => { b.onpointermove = null; b._drag = drag; if (!drag) return; plate.classList.remove('dragging'); track.classList.remove('on'); spot = (plate.offsetLeft - side()) / Math.max(1, film.clientWidth - plate.offsetWidth - side() * 2); try { localStorage.setItem('plate', spot); } catch {} };
  });
  one('#out').addEventListener('click', e => { if (e.currentTarget._drag) { e.currentTarget._drag = false; return; } away(true); });
  new ResizeObserver(() => { placePlate(); size(); }).observe(film);

  // ---------- Отдельное окно ----------
  const box = { w: 600, x: null, y: null };
  const size = () => film.classList.toggle('small', pip() && film.clientWidth < 460);
  function put() { const w = Math.min(box.w, innerWidth - 24), h = w * 9 / 16; box.x = clamp(box.x ?? innerWidth, 8, innerWidth - w - 16); box.y = clamp(box.y ?? innerHeight, 8, innerHeight - h - 16); film.style.setProperty('--w', w + 'px'); film.style.left = box.x + 'px'; film.style.top = box.y + 'px'; size(); }
  function away(on) {
    if (on === pip()) return; shut(); if (document.fullscreenElement === film) document.exitFullscreen(); film.classList.toggle('pw', on); film.classList.remove('idle', 'hold');
    if (on) { document.body.append(film); put(); wake(true); quietly(); } else { film.removeAttribute('style'); seat.prepend(film); one('.pw-speed').hidden = one('.pw-tip').hidden = one('.pw-at').hidden = true; wake(V.near); requestAnimationFrame(placePlate); }
  }
  document.getElementById('home').onclick = () => away(false); addEventListener('resize', () => { if (pip()) put(); });
  // Панели гаснут через две секунды покоя
  let idle = 0; const quietly = () => { film.classList.remove('idle'); clearTimeout(idle); idle = setTimeout(() => { if (pip()) { film.classList.add('idle'); film.classList.remove('touch'); } }, 2000); };
  film.addEventListener('pointermove', quietly);
  film.addEventListener('pointerdown', e => {
    if (pip() && e.pointerType !== 'mouse') film.classList.add('touch'); quietly(); if (e.button || e.target.closest('button, .pw-bar, .pw-speed, .vd-menu, .vd-bar, [data-seek]')) return;
    const grip = e.target.closest('.pw-grip'), sx = e.clientX, sy = e.clientY, b = { ...box }, free = pip() && document.fullscreenElement !== film; let moved = false; if (!MENUS.every(m => one(m).hidden)) { shut(); return; }
    const move = v => { const dx = v.clientX - sx, dy = v.clientY - sy; if (!free || (!moved && Math.hypot(dx, dy) < 5)) return; moved = true; if (grip) box.w = clamp(b.w + Math.max(dx, dy * 16 / 9), 320, Math.min(innerWidth - b.x - 8, (innerHeight - b.y - 8) * 16 / 9, 1280)); else { box.x = b.x + dx; box.y = b.y + dy; } put(); };
    const end = () => { removeEventListener('pointermove', move); if (!moved && e.target === cv && !(film.classList.contains('touch') && pip())) toggle(); }; addEventListener('pointermove', move); addEventListener('pointerup', end, { once: true });
  });
  const full = () => document.fullscreenElement === film ? document.exitFullscreen() : film.requestFullscreen?.().catch(() => {});
  cv.addEventListener('dblclick', () => { if (pip()) full(); }); document.addEventListener('fullscreenchange', () => { if (pip() && !document.fullscreenElement) put(); });
  // Окошко скорости — по наведению с задержкой, как в браузере
  const pop = one('.pw-speed'), rateB = one('.pw-row .rate'); let popT = 0; const later = (f, ms) => { clearTimeout(popT); popT = setTimeout(f, ms); }, openPop = on => { pop.hidden = !on; rateB.classList.toggle('on', on); film.classList.toggle('hold', on); };
  rateB.onpointerenter = e => { if (e.pointerType === 'mouse') later(() => openPop(true), 300); }; rateB.onpointerleave = pop.onpointerleave = e => { if (e.pointerType === 'mouse') later(() => openPop(false), 300); }; pop.onpointerenter = () => clearTimeout(popT);
  for (const el of [rateB, pop, one('#plate .vd-rate'), one('#vspeed')]) el.addEventListener('wheel', e => { e.preventDefault(); setRate(V.rate + (e.deltaY < 0 ? .1 : -.1)); }, { passive: false });
  one('.pw-vol').addEventListener('wheel', e => { e.preventDefault(); V.vol = clamp((V.quiet ? 0 : V.vol) + (e.deltaY < 0 ? .05 : -.05), 0, 1); V.quiet = !V.vol; sound(); }, { passive: false });

  const toggle = () => { V.play = !V.play; film.classList.toggle('paused', !V.play); sound(); };
  const DO = {
    play: toggle, back10: () => jump(-10), fwd10: () => jump(10), slower: () => setRate(V.rate - .1), faster: () => setRate(V.rate + .1), menu: () => menu(V.rec ? '#vrec' : '#vmenu'), speedmenu: () => menu('#vspeed'), rec: record, get: b => get(b.dataset.q), back: () => away(false), close: () => { V.play = false; film.classList.add('paused'); sound(); away(false); }, full, pwspeed: () => { clearTimeout(popT); openPop(pop.hidden); },
    mute: () => { V.quiet = !V.quiet; if (!V.quiet && !V.vol) V.vol = .7; sound(); }, cc: b => { V.cc = !V.cc; b.classList.toggle('on', V.cc); b.setAttribute('aria-pressed', V.cc); show(); },
    vot: b => { if (V.vot === 'loading') return; if (V.vot) { V.vot = ''; b.classList.remove('active'); return tip(word('Перевод выключен', 'Translation off')); } V.vot = 'loading'; b.classList.add('loading'); tip(word('Готовим закадровый перевод', 'Preparing the voice-over')); setTimeout(() => { V.vot = 'active'; b.classList.replace('loading', 'active'); tip(word('Перевод включён. Нужно расширение VOT', 'Voice-over is on. Needs the VOT extension'), 4000); }, 2400); },
  };
  film.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.chip) setRate(+b.dataset.chip); else if (b.dataset.v) DO[b.dataset.v](b); if (e.detail) b.blur(); });
  document.addEventListener('pointerdown', e => { if (!film.contains(e.target)) { shut(); openPop(false); } });

  // Клавиши — как у видео в Aether; русская раскладка тоже
  const near = () => { if (pip()) return true; const r = seat.getBoundingClientRect(); return r.top < innerHeight * .6 && r.bottom > innerHeight * .4; };
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('input, textarea, #desk') || !near() || (window.AetherShot && AetherShot.S.mode !== 'idle')) return;
    const k = { ы: 's', в: 'd', к: 'r', п: 'g', я: 'z', ч: 'x', б: ',', ю: '.' }[e.key.toLowerCase()] || e.key.toLowerCase();
    if (k === 's' || k === 'd') setRate(V.rate + (k === 'd' ? .1 : -.1), 'key'); else if (k === 'r') setRate(V.rate === 1 ? V.last : 1, 'key'); else if (k === 'g') setRate(V.rate === 1.8 ? 1 : 1.8, 'key'); else if (k === 'z' || k === 'x') { jump(k === 'x' ? 10 : -10); osd(mark(V.t)); }
    else if (k === ',' || k === '.') { V.play = false; film.classList.add('paused'); sound(); jump((k === '.' ? 1 : -1) / 24); osd(`${mark(V.t)}${en ? '.' : ','}${String(Math.floor(V.t % 1 * 1000)).padStart(3, '0')} · ${k === '.' ? '+' : '−'}${word('1 кадр', '1 frame')}`); }
    else if (k === 'escape') { shut(); openPop(false); }
  });
  film.classList.toggle('paused', !V.play); setRate(1); sound(); show(); placePlate();
  window.AetherVideo = { V, away, setRate };
})();
