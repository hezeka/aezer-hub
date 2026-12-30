(() => {
  const root = document.documentElement, all = (s, from = document) => [...from.querySelectorAll(s)];
  const img = new URL('img/', document.currentScript.src).href;
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  const walls = { personal: 'dunes', work: 'ridges', test: 'silk' };
  const url = (name, thumb) => `url("${img}${name}-${root.dataset.theme}${thumb ? '-thumb' : ''}.webp")`;

  // Две подложки по очереди: новая проявляется поверх прежней.
  function change(box, picture) {
    const [a, b] = box.children, next = a.classList.contains('on') ? b : a, prev = next === a ? b : a;
    if (prev.style.backgroundImage === picture) return;
    next.style.backgroundImage = picture;
    next.classList.add('on');
    prev.classList.remove('on');
  }
  function paint() {
    const wall = walls[root.dataset.profile];
    change(document.querySelector('.wall'), url(wall, true));
    change(document.querySelector('.pane-back'), url(wall, true));
    change(document.querySelector('.picture'), url(walls.personal));
    all('[data-set]').forEach(b => b.setAttribute('aria-pressed', b.dataset.set === root.dataset.profile));
    all('[data-wall]').forEach(b => {
      b.firstElementChild.style.backgroundImage = url(b.dataset.wall, true);
      b.setAttribute('aria-pressed', b.dataset.wall === wall);
    });
  }
  const press = (list, on) => list.forEach(b => b.setAttribute('aria-pressed', b === on));

  all('[data-set]').forEach(b => b.onclick = () => { root.dataset.profile = b.dataset.set; paint(); });
  all('[data-wall]').forEach(b => b.onclick = () => { walls[root.dataset.profile] = b.dataset.wall; paint(); });
  document.getElementById('theme').onclick = () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    save('theme', root.dataset.theme);
    paint();
  };
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    let own; try { own = localStorage.getItem('theme'); } catch {}
    if (!own) { root.dataset.theme = e.matches ? 'dark' : 'light'; paint(); }
  });
  document.getElementById('other').onclick = e => save('lang', e.currentTarget.hreflang);

  const proxy = document.getElementById('proxy');
  const route = () => document.getElementById('route').classList.toggle('down', !proxy.checked);
  proxy.onchange = route;
  const level = () => { root.dataset.shield = document.querySelector('[name=level]:checked').value; };
  all('[name=level]').forEach(r => r.onchange = level);

  const vaultTabs = all('[data-vault]');
  vaultTabs.forEach(b => b.onclick = () => { b.closest('.vault').dataset.tab = b.dataset.vault; press(vaultTabs, b); });
  const opens = all('[data-open]');
  opens.forEach(b => b.onclick = () => press(opens, b));

  const day = new Intl.DateTimeFormat(root.lang, { day: 'numeric', month: 'long', year: 'numeric' });
  const sums = all('.tries button');
  sums.forEach(b => b.onclick = () => {
    const d = new Date();
    d.setDate(d.getDate() + Number(b.dataset.days || 0));
    document.getElementById('expr').textContent = b.textContent;
    document.getElementById('sum').textContent = b.dataset.sum || day.format(d).replace(/\s*г\.$/, '');
    press(sums, b);
  });

  const clock = () => {
    const now = new Date(), date = new Intl.DateTimeFormat(root.lang, { weekday: 'long', day: 'numeric', month: 'long' }).format(now);
    document.getElementById('clock').textContent = new Intl.DateTimeFormat(root.lang, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(now);
    document.getElementById('date').textContent = date[0].toUpperCase() + date.slice(1);
    setTimeout(clock, 60000 - now % 60000 + 50);
  };

  // Каталог появляется вместе с первым выпуском: до него скачивать нечего.
  fetch(new URL('../catalog.json', img)).then(r => { if (r.ok) root.classList.add('released'); }).catch(() => {});

  route(); level(); paint(); clock();
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('live')));
})();
