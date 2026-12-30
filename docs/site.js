(() => {
  const root = document.documentElement, all = s => [...document.querySelectorAll(s)], one = s => document.querySelector(s);
  const img = new URL('img/', document.currentScript.src).href;
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  const walls = { personal: 'dunes', work: 'ridges', test: 'silk' };
  const url = (name, thumb) => `url("${img}${name}-${root.dataset.theme}${thumb ? '-thumb' : ''}.webp")`;
  const press = (list, on) => list.forEach(b => b.setAttribute('aria-pressed', b === on));

  // Две подложки по очереди: новая проявляется поверх прежней.
  function change(box, picture) {
    const [a, b] = box.children, next = a.classList.contains('on') ? b : a, prev = next === a ? b : a;
    if (prev.style.backgroundImage === picture) return;
    next.style.backgroundImage = picture;
    next.classList.add('on');
    prev.classList.remove('on');
  }
  function paint() {
    const picture = url(walls[root.dataset.profile]);
    change(one('.wall'), picture);
    change(one('.picture'), url(walls.personal));
    all('[data-set]').forEach(b => b.setAttribute('aria-pressed', b.dataset.set === root.dataset.profile));
    all('[data-wall]').forEach(b => {
      b.style.backgroundImage = url(b.dataset.wall, true);
      b.setAttribute('aria-pressed', b.dataset.wall === walls[root.dataset.profile]);
    });
  }

  // Картинка внутри страницы лежит ровно поверх картинки за окном: рамка размывает, страница — нет.
  const scene = one('.hero'), page = one('.page'), picture = one('.picture');
  const place = () => {
    const s = scene.getBoundingClientRect(), p = page.getBoundingClientRect();
    for (const [k, v] of [['--px', s.left - p.left], ['--py', s.top - p.top], ['--pw', s.width], ['--ph', s.height]]) picture.style.setProperty(k, v + 'px');
  };
  new ResizeObserver(place).observe(scene);

  all('[data-set]').forEach(b => b.onclick = () => { root.dataset.profile = b.dataset.set; paint(); });
  all('[data-wall]').forEach(b => b.onclick = () => { walls[root.dataset.profile] = b.dataset.wall; paint(); });
  one('#theme').onclick = () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    save('theme', root.dataset.theme);
    paint();
  };
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    let own; try { own = localStorage.getItem('theme'); } catch {}
    if (!own) { root.dataset.theme = e.matches ? 'dark' : 'light'; paint(); }
  });
  one('#other').onclick = e => save('lang', e.currentTarget.hreflang);

  const proxy = one('#proxy'), route = () => one('#route').classList.toggle('down', !proxy.checked);
  proxy.onchange = route;
  const level = () => { root.dataset.shield = one('[name=level]:checked').value; };
  all('[name=level]').forEach(r => r.onchange = level);

  const tabs = all('[data-vault]');
  tabs.forEach(b => b.onclick = () => { one('.vault').dataset.tab = b.dataset.vault; press(tabs, b); });
  const opens = all('[data-open]');
  opens.forEach(b => b.onclick = () => press(opens, b));

  const people = all('[data-who]'), fields = all('#who dd');
  const fill = b => { b.dataset.who.split('|').forEach((v, k) => { fields[k].textContent = v; }); press(people, b); };
  people.forEach(b => b.onclick = () => fill(b));
  one('#lose').onclick = () => { one('#letter').classList.add('closed'); one('#restore').focus({ preventScroll: true }); };
  one('#restore').onclick = () => { one('#letter').classList.remove('closed'); one('#lose').focus({ preventScroll: true }); };

  const number = new Intl.NumberFormat(root.lang, { minimumFractionDigits: 1 });
  const speed = one('#speed'), rate = () => { one('#rate').textContent = number.format(speed.value) + '×'; };
  speed.oninput = rate;

  const day = new Intl.DateTimeFormat(root.lang, { day: 'numeric', month: 'long', year: 'numeric' }), sums = all('.tries button');
  sums.forEach(b => b.onclick = () => {
    const d = new Date();
    d.setDate(d.getDate() + Number(b.dataset.days || 0));
    one('#expr').textContent = b.textContent;
    one('#sum').textContent = b.dataset.sum || day.format(d).replace(/\s*г\.$/, '');
    press(sums, b);
  });

  const hours = (now, zone) => new Intl.DateTimeFormat(root.lang, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: zone || undefined }).format(now);
  const clock = () => {
    const now = new Date(), date = new Intl.DateTimeFormat(root.lang, { weekday: 'long', day: 'numeric', month: 'long' }).format(now);
    one('#clock').textContent = hours(now);
    one('#date').textContent = date[0].toUpperCase() + date.slice(1);
    all('[data-zone]').forEach(t => { t.textContent = hours(now, t.dataset.zone); });
    setTimeout(clock, 60000 - now % 60000 + 50);
  };

  // Каталог появляется вместе с первым выпуском: до него скачивать нечего.
  fetch(new URL('../catalog.json', img)).then(r => { if (r.ok) root.classList.add('released'); }).catch(() => {});

  route(); level(); rate(); fill(people[0]); paint(); place(); clock();
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('live')));
})();
