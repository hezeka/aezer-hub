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
  const chat = one('#chat'), prism = one('#prism'), opened = one('#opened'), link = one('#link'), picks = all('[data-open]', prism);
  const shut = back => { if (prism.hidden) return; prism.hidden = true; if (back) link.focus({ preventScroll: true }); };
  const light = b => all('.pr-row', prism).forEach(r => r.classList.toggle('on', r === b.closest('.pr-row')));
  link.onclick = e => {
    e.preventDefault(); const c = chat.getBoundingClientRect(), l = link.getBoundingClientRect(), x = e.clientX || l.left + 40, y = e.clientY || l.bottom;
    opened.hidden = true; prism.hidden = false; const w = prism.offsetWidth; prism.style.left = Math.max(-c.left + 10, Math.min(innerWidth - c.left - w - 10, x - c.left - 30)) + 'px'; prism.style.top = y - c.top + 14 + 'px'; light(picks[0]); picks[0].focus({ preventScroll: true });
    // Окно целиком на экране: у края телефона страница подъедет сама
    const low = prism.getBoundingClientRect().bottom + 16 - innerHeight; if (low > 0) scrollBy({ top: low, behavior: still.matches ? 'auto' : 'smooth' });
  };
  const choose = b => { one('b', opened).textContent = b.dataset.open; shut(true); opened.hidden = false; };
  picks.forEach(b => { b.onclick = () => choose(b); b.onfocus = b.onpointerenter = () => light(b); });
  one('[data-shut]', prism).onclick = () => shut(true);
  one('[data-link]', prism).onclick = async e => { const t = one('span', e.currentTarget), was = t.textContent; try { await navigator.clipboard.writeText(e.currentTarget.dataset.link); t.textContent = prism.dataset.copied; setTimeout(() => { t.textContent = was; }, 1600); } catch { /* браузер не дал буфер */ } };
  prism.onkeydown = e => { const n = picks.indexOf(document.activeElement), k = picks.length; if (e.key === 'Escape') shut(true); else if (/Arrow(Up|Down)/.test(e.key)) { e.preventDefault(); picks[(n + (e.key === 'ArrowDown' ? 1 : k - 1)) % k].focus(); } };
  document.addEventListener('pointerdown', e => { if (!prism.contains(e.target) && e.target !== link) shut(); });

  // ---------- Щит, хранилище, анкета, письмо ----------
  const level = () => { root.dataset.shield = one('[name=level]:checked').value; };
  all('[name=level]').forEach(r => r.onchange = level);
  // Vault: разделы, поиск, выбранная строка, закрепить и убрать
  const safe = one('#safe'), find = one('#find'), lists = Object.fromEntries(['pass', 'docs', 'clip'].map(k => [k, one(`ul.va-${k}`, safe)]));
  const seek = () => {
    const q = find.value.trim().toLowerCase(), rows = all('li:not(.va-cap)', lists[safe.dataset.tab]); rows.forEach(r => { r.hidden = !r.textContent.toLowerCase().includes(q); }); all('.va-cap', lists[safe.dataset.tab]).forEach(r => { r.hidden = !!q; });
    const left = rows.filter(r => !r.hidden); one('.va-none', safe).hidden = !!left.length; if (left.length && !left.some(r => r.classList.contains('on'))) choice(left[0]);
  };
  const choice = r => all('.on', r.parentElement).concat(r).forEach(x => x.classList.toggle('on', x === r));
  all('[data-vault]').forEach(b => b.onclick = () => { safe.dataset.tab = b.dataset.vault; find.value = ''; find.placeholder = find.dataset[b.dataset.vault]; all('[data-vault]').forEach(x => x.setAttribute('aria-pressed', x.dataset.vault === b.dataset.vault)); seek(); });
  find.oninput = seek; let hush = 0;
  find.onkeydown = e => { if (!/Arrow(Up|Down)/.test(e.key)) return; e.preventDefault(); const rows = all('li:not(.va-cap):not([hidden])', lists[safe.dataset.tab]), n = rows.findIndex(r => r.classList.contains('on')); if (rows.length) choice(rows[(n + (e.key === 'ArrowDown' ? 1 : rows.length - 1)) % rows.length]); };
  Object.values(lists).forEach(l => { l.onclick = e => {
    const r = e.target.closest('li:not(.va-cap)'), b = e.target.closest('button'); if (!r) return; choice(r); if (!b) return; const d = b.dataset;
    if ('say' in d) { navigator.clipboard?.writeText(b.previousElementSibling ? 'aether-demo-password' : one('small', r).textContent).then(() => { const s = one('.va-said', safe); s.textContent = d.say; safe.classList.add('said'); clearTimeout(hush); hush = setTimeout(() => safe.classList.remove('said'), 1800); }).catch(() => {}); }
    if ('hold' in d) { r.classList.toggle('held'); if (r.classList.contains('held')) l.prepend(r); } if ('drop' in d) { const next = r.nextElementSibling || r.previousElementSibling; r.remove(); if (next) choice(next); one('.va-none', safe).hidden = !!l.children.length; }
  }; });
  const people = all('[data-who]'), fields = all('#who dd');
  const fill = b => { b.dataset.who.split('|').forEach((v, k) => { const f = fields[k]; f.textContent = v; f.classList.remove('in'); void f.offsetWidth; f.style.animationDelay = k * 70 + 'ms'; f.classList.add('in'); }); press(people, b); };
  people.forEach(b => b.onclick = () => fill(b));
  one('#lose').onclick = () => { one('#letter').classList.add('closed'); one('#restore').focus({ preventScroll: true }); };
  one('#restore').onclick = () => { one('#letter').classList.remove('closed'); one('#letter textarea').focus({ preventScroll: true }); };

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
  // Калькулятор: ответ крупно и тонко, единица мельче; «=» кладёт пример в ленту
  const ca = one('#ca'), expr = one('#expr'), answer = one('#sum'), tape = one('#tape'); let fresh = true;
  const sum = () => { const r = count(expr.value), m = r.match(/^([\d\s.,\u00a0\u202f−-]*\d)\s?([^\d\s.,]\D*)?$/), num = document.createElement('span'); num.textContent = m ? m[1] : r || '…'; answer.replaceChildren(num); if (m?.[2]) answer.append(' ', Object.assign(document.createElement('small'), { textContent: m[2] })); answer.classList.toggle('date', !m && !!r); answer.classList.toggle('long', (m ? m[1] : '').length > 11); expr.scrollLeft = expr.scrollWidth; return r; };
  const enter = () => { const r = sum(); if (!r) return; const p = document.createElement('p'), a = document.createElement('span'), b = document.createElement('b'); a.textContent = expr.value; b.textContent = '= ' + r; p.append(a, b); tape.append(p); while (tape.children.length > 3) tape.firstChild.remove(); fresh = true; };
  const hit = k => {
    if (k === '=') return enter(); let v = expr.value; const op = /^[%÷×−+]$/.test(k);
    if (k === 'C') v = ''; else if (k === '<') v = v.slice(0, -1);
    else if (k === '()') { const open = (v.match(/\(/g) || []).length > (v.match(/\)/g) || []).length && /[\d)%]$/.test(v); v = (fresh ? '' : v) + (open ? ')' : '('); }
    else if (fresh) { const n = (count(v).match(/^[\d\s.,\u00a0\u202f−-]*\d$/) || [''])[0].replace(/[\s\u00a0\u202f]/g, ''); v = op ? (en ? n.replace(/,/g, '') : n) + k : k; }
    else if (op && /[÷×−+]$/.test(v) && k !== '%') v = v.slice(0, -1) + k; else v += k;
    fresh = false; expr.value = v; sum();
  };
  all('[data-key]', ca).forEach(b => { b.onpointerdown = e => { if (e.pointerType !== 'mouse') e.preventDefault(); }; b.onclick = () => hit(b.dataset.key); });
  expr.oninput = () => { fresh = false; sum(); }; expr.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); enter(); } else if (e.key === 'Escape') { expr.value = ''; sum(); } };
  all('[data-sum]').forEach(b => b.onclick = () => { expr.value = b.textContent; fresh = true; sum(); });
  one('#pad').onclick = e => { const on = ca.classList.toggle('short'); e.currentTarget.setAttribute('aria-pressed', !on); };
  // Отсвет «=» на кнопках рядом с ней, как в самой программе
  const shine = () => { const eq = one('.eq', ca).getBoundingClientRect(), z = eq.width / 74; all('[data-key]:not(.eq)', ca).forEach(k => { const r = k.getBoundingClientRect(), dx = eq.left - r.left, dy = eq.top - r.top, m = Math.max(Math.abs(dx), Math.abs(dy)) || 1; for (const [n, v] of [['ki', (Math.max(0, 1 - Math.hypot(dx, dy) / 190 / z) ** 1.6).toFixed(3)], ['ka', (Math.atan2(-dx, dy) * 180 / Math.PI).toFixed(1) + 'deg'], ['kx', 50 + 50 * dx / m + '%'], ['ky', 50 + 50 * dy / m + '%']]) k.style.setProperty('--' + n, v); }); }; shine();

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
