// Aether Shot на странице: рамка, пометки, копирование и запись по картинке рабочего стола.
// Кнопки, клавиши, цвета и карточка — как в самой программе. Копируется настоящая картинка.
(() => {
  const box = document.getElementById('desk'), en = document.documentElement.lang === 'en', lang = en ? 'en' : 'ru', map = window.DESK?.[lang];
  if (!box || !map) return;
  const one = (s, r = box) => r.querySelector(s), all = (s, r = box) => [...r.querySelectorAll(s)];
  const W = 1600, H = 900, img = one('.desk-img'), cv = one('.desk-ink'), g = cv.getContext('2d');
  const word = k => box.dataset[k], still = matchMedia('(prefers-reduced-motion: reduce)');
  const S = { mode: 'idle', hot: null, sel: null, drag: null, tool: 'pen', color: '#ff453a', size: 1, ink: [], redo: [], dim: 0, mouse: [800, 450], k: 1 };
  const SIZES = [2.5, 4, 7], FONT = '"Onest", "Segoe UI", sans-serif';

  // ---------- Рисование ----------
  const pathRect = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, Math.max(0, Math.min(r, w / 2, h / 2))); };
  function curve(c, p) {
    c.beginPath(); c.moveTo(...p[0]);
    if (p.length < 3) c.lineTo(...p.at(-1));
    for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(...p[i], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2);
    c.lineTo(...p.at(-1)); c.stroke();
  }
  // Ровное движение — прямая стрелка, дуга рукой — кривая с одним плавным изгибом
  function arrow(c, p, w) {
    const a = p[0], b = p.at(-1), dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
    let far = 0; for (const q of p) { const d = ((q[0] - a[0]) * dy - (q[1] - a[1]) * dx) / len; if (Math.abs(d) > Math.abs(far)) far = d; }
    const bend = Math.abs(far) < len * .05 ? 0 : far * 2, m = [(a[0] + b[0]) / 2 + dy / len * bend, (a[1] + b[1]) / 2 - dx / len * bend];
    const t = Math.atan2(b[1] - m[1], b[0] - m[0]), head = Math.min(len * .5, 9 + w * 4), e = [b[0] - Math.cos(t) * head * .7, b[1] - Math.sin(t) * head * .7];
    c.beginPath(); c.moveTo(...a); c.quadraticCurveTo(...m, ...e); c.stroke();
    c.beginPath(); c.moveTo(...b);
    for (const s of [1, -1]) c.lineTo(b[0] - Math.cos(t + s * .46) * head, b[1] - Math.sin(t + s * .46) * head);
    c.closePath(); c.lineJoin = 'round'; c.lineWidth = 2; c.stroke(); c.fill();
  }
  const boxOf = p => { const a = p[0], b = p.at(-1); return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])]; };
  function mark(c, m) {
    const w = SIZES[m.size], p = m.p;
    c.save(); c.strokeStyle = c.fillStyle = m.color; c.lineWidth = w; c.lineCap = c.lineJoin = 'round';
    if (m.tool === 'pen') { c.lineWidth = w * 1.2; curve(c, p); }
    else if (m.tool === 'marker') { c.globalAlpha = .42; c.lineCap = 'butt'; c.lineWidth = 12 + w * 3; c.globalCompositeOperation = 'multiply'; curve(c, [p[0], p.at(-1)]); }
    else if (m.tool === 'arrow') arrow(c, p, w);
    else if (m.tool === 'line') curve(c, [p[0], p.at(-1)]);
    else if (m.tool === 'rect') { pathRect(c, ...boxOf(p), 8); c.stroke(); }
    else if (m.tool === 'oval') { const [x, y, a, b] = boxOf(p); c.beginPath(); c.ellipse(x + a / 2, y + b / 2, a / 2, b / 2, 0, 0, 7); c.stroke(); }
    else if (m.tool === 'blur') {
      const [x, y, a, b] = boxOf(p); if (a < 3 || b < 3) return c.restore();
      const s = document.createElement('canvas'), q = 7; s.width = Math.max(2, a / q); s.height = Math.max(2, b / q);
      const sc = s.getContext('2d'); sc.imageSmoothingQuality = 'high'; sc.drawImage(img, x * K(), y * K(), a * K(), b * K(), 0, 0, s.width, s.height);
      pathRect(c, x, y, a, b, 6); c.clip(); c.filter = 'blur(5px)'; c.imageSmoothingQuality = 'high'; c.drawImage(s, x - 6, y - 6, a + 12, b + 12);
    } else if (m.tool === 'step') {
      c.beginPath(); c.arc(...p[0], 17, 0, 7); c.fill(); c.fillStyle = light(m.color) ? '#15171d' : '#fff'; c.font = `600 18px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(m.n, p[0][0], p[0][1] + 1);
    } else if (m.tool === 'text') { c.font = `600 ${20 + w * 2}px ${FONT}`; c.textBaseline = 'middle'; c.fillText(m.text, ...p[0]); }
    c.restore();
  }
  const light = c => { const n = parseInt(c.slice(1), 16); return (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11 > 170; };
  const K = () => img.naturalWidth / W;

  function draw() {
    const d = S.scale; g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H);
    const r = S.sel || (S.mode === 'aim' && S.hot);
    if (S.dim > .01) {
      g.fillStyle = `rgba(8, 10, 16, ${.5 * S.dim})`; g.beginPath(); g.rect(0, 0, W, H); if (r) g.rect(...r); g.fill('evenodd');
    }
    if (S.sel) { g.save(); g.beginPath(); g.rect(...S.sel); g.clip(); S.ink.forEach(m => mark(g, m)); if (S.drag?.m) mark(g, S.drag.m); g.restore(); }
    if (r && S.mode !== 'idle') {
      g.strokeStyle = S.mode === 'rec' ? '#ff453a' : '#fff'; g.lineWidth = S.mode === 'rec' ? 3 : 1.5; g.strokeRect(...r);
      if (S.mode === 'edit') for (const [a, b] of [[0, 0], [.5, 0], [1, 0], [0, .5], [1, .5], [0, 1], [.5, 1], [1, 1]]) { g.beginPath(); g.arc(r[0] + r[2] * a, r[1] + r[3] * b, 4.5, 0, 7); g.fillStyle = '#fff'; g.fill(); }
    }
  }
  let dimTo = 0, raf = 0;
  const tick = () => { S.dim += (dimTo - S.dim) * .28; draw(); raf = Math.abs(dimTo - S.dim) > .01 ? requestAnimationFrame(tick) : (S.dim = dimTo, draw(), 0); };
  const dim = v => { dimTo = v; if (still.matches) { S.dim = v; draw(); } else if (!raf) raf = requestAnimationFrame(tick); };

  // ---------- Место на странице ----------
  function fit() {
    const w = box.clientWidth, h = box.clientHeight; S.k = Math.max(w / W, h / H);
    S.x = Math.min(0, Math.max(w - W * S.k, w / 2 - (w < 900 ? 655 : 800) * S.k)); S.y = Math.min(0, (h - H * S.k) / 2);
    for (const el of [img, cv]) el.style.cssText = `left:${S.x}px;top:${S.y}px;width:${W * S.k}px;height:${H * S.k}px`;
    S.scale = Math.min(2, S.k * Math.min(2, devicePixelRatio || 1)); cv.width = W * S.scale; cv.height = H * S.scale; draw(); bars();
  }
  const at = e => { const r = box.getBoundingClientRect(); return [(e.clientX - r.left - S.x) / S.k, (e.clientY - r.top - S.y) / S.k]; };
  const clamp = p => [Math.min(W, Math.max(0, p[0])), Math.min(H, Math.max(0, p[1]))];
  const inside = (p, r) => p[0] >= r[0] && p[1] >= r[1] && p[0] <= r[0] + r[2] && p[1] <= r[1] + r[3];
  const under = p => map.e.filter(r => inside(p, r)).sort((a, b) => a[2] * a[3] - b[2] * b[3])[0] || [0, 0, W, H];
  function bars() {
    const tag = one('.sh-tag'), bar = one('.sh-bar'), rec = one('.sh-rec'), r = S.sel || (S.mode === 'aim' ? S.hot : null), w = box.clientWidth, h = box.clientHeight;
    box.dataset.mode = S.mode;
    tag.hidden = !r || S.mode === 'idle'; bar.hidden = S.mode !== 'edit' || !!S.drag?.frame; rec.hidden = S.mode !== 'rec';
    if (!r) return;
    const x = r[0] * S.k + S.x, y = r[1] * S.k + S.y, rw = r[2] * S.k, rh = r[3] * S.k;
    tag.textContent = `${Math.round(r[2] * 1.6)} × ${Math.round(r[3] * 1.6)}`;
    tag.style.left = Math.min(w - 110, Math.max(8, x)) + 'px'; tag.style.top = Math.max(8, y - 38) + 'px';
    for (const el of [bar, rec]) if (!el.hidden) {
      const bw = el.offsetWidth, bh = el.offsetHeight;
      el.style.left = Math.min(w - bw - 10, Math.max(10, x + rw / 2 - bw / 2)) + 'px';
      el.style.top = (y + rh + bh + 14 < h ? y + rh + 12 : Math.max(10, y + rh - bh - 12)) + 'px';
    }
  }

  // ---------- Состояния ----------
  function start() { Object.assign(S, { mode: 'aim', sel: null, drag: null, ink: [], redo: [], hot: under(S.mouse) }); dim(1); bars(); draw(); }
  function stop() { endText(); Object.assign(S, { mode: 'idle', sel: null, drag: null, ink: [], redo: [], hot: null }); dim(0); bars(); }
  function pick(tool) { endText(); S.tool = tool; all('[data-tool]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tool === tool)); }
  const paintUi = () => { all('[data-color]').forEach(b => b.setAttribute('aria-pressed', b.dataset.color === S.color)); all('[data-size]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.size === S.size));
    one('[data-do=undo]').disabled = !S.ink.length; one('[data-do=redo]').disabled = !S.redo.length; };
  const add = m => { S.ink.push(m); S.redo = []; paintUi(); draw(); };

  // Текст пишется прямо на снимке
  let field = null;
  function text(p) {
    endText(); field = document.createElement('input'); field.className = 'sh-text'; field.setAttribute('aria-label', word('text'));
    field.style.cssText = `left:${p[0] * S.k + S.x}px;top:${p[1] * S.k + S.y}px;color:${S.color};font-size:${(20 + SIZES[S.size] * 2) * S.k}px`; field._p = p; box.append(field);
    field.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter' || e.key === 'Escape') endText(); });
    setTimeout(() => field?.focus({ preventScroll: true }));
  }
  function endText() { const f = field; field = null; if (!f) return; if (f.value.trim()) add({ tool: 'text', p: [f._p], text: f.value.trim(), color: S.color, size: S.size }); f.remove(); }

  function down(p) {
    if (S.mode === 'aim') { S.drag = { from: p, frame: true }; return; }
    if (S.mode !== 'edit' || !inside(p, S.sel)) { if (S.mode === 'edit') { endText(); Object.assign(S, { mode: 'aim', sel: null, ink: [], redo: [], drag: { from: p, frame: true } }); bars(); } return; }
    if (field) { endText(); return; }
    if (S.tool === 'text') return text(p);
    const m = { tool: S.tool, p: [p], color: S.color, size: S.size };
    if (S.tool === 'step') { m.n = 1 + S.ink.filter(x => x.tool === 'step').length; return add(m); }
    S.drag = { m };
  }
  function move(p) {
    S.mouse = p; p = clamp(p);
    if (S.drag?.frame) { const r = boxOf([S.drag.from, p]); if (r[2] > 6 || r[3] > 6) S.sel = r; }
    else if (S.drag?.m) S.drag.m.p.push(p);
    else if (S.mode === 'aim') S.hot = under(p); else return;
    draw(); bars();
  }
  function up() {
    const d = S.drag; S.drag = null; if (!d) return;
    if (d.frame) { if (!S.sel) S.sel = [...(S.hot || under(d.from))]; S.mode = 'edit'; }
    else if (d.m.p.length > 1) add(d.m);
    paintUi(); draw(); bars();
  }

  // ---------- Результат ----------
  function shot(scale = K()) {
    const [x, y, w, h] = S.sel, c = document.createElement('canvas'), q = c.getContext('2d');
    c.width = Math.round(w * scale); c.height = Math.round(h * scale); q.scale(scale, scale); q.translate(-x, -y); q.drawImage(img, 0, 0, W, H);
    S.ink.forEach(m => mark(q, m)); return c;
  }
  const blob = c => new Promise(ok => c.toBlob(ok, 'image/png'));
  let cardTimer = 0;
  function card(node, title, note) {
    const el = one('.sh-card'); one('.sh-card figure').replaceChildren(node); one('.sh-card b').textContent = title; one('.sh-card small').textContent = note;
    el.hidden = false; el.classList.remove('in'); void el.offsetWidth; el.classList.add('in'); clearTimeout(cardTimer); cardTimer = setTimeout(() => { el.hidden = true; }, 9000);
  }
  const DO = {
    close: stop,
    undo() { if (S.ink.length) S.redo.push(S.ink.pop()); paintUi(); draw(); },
    redo() { if (S.redo.length) S.ink.push(S.redo.pop()); paintUi(); draw(); },
    async copy() {
      endText(); if (!S.sel) return; const c = shot(); stop(); let ok = false;
      if (!auto.on) try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob(c) })]); ok = true; } catch { /* браузер не дал буфер */ }
      card(c, word('copied'), auto.on || ok ? word('paste') : word('ready'));
    },
    async save() { endText(); if (!S.sel) return; const c = shot(), a = document.createElement('a'); stop(); a.href = URL.createObjectURL(await blob(c)); a.download = 'Aether Shot.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); card(c, word('saved'), 'Aether Shot.png'); },
    async words() {
      const t = map.t.filter(([x, y, w, h]) => inside([x + w / 2, y + h / 2], S.sel)).sort((a, b) => Math.abs(a[1] - b[1]) > 12 ? a[1] - b[1] : a[0] - b[0]).map(x => x[4]).join('\n');
      const c = shot(1); stop(); try { await navigator.clipboard.writeText(t); } catch { /* браузер не дал буфер */ }
      card(c, t ? word('words') : word('nowords'), t.replace(/\n/g, ' · ').slice(0, 60));
    },
    pin() {
      endText(); const [x, y, w] = S.sel, r = box.getBoundingClientRect(), c = shot(), el = document.createElement('div'); el.className = 'sh-pin';
      el.style.cssText = `left:${r.left + x * S.k + S.x}px;top:${r.top + y * S.k + S.y}px;width:${w * S.k}px`; el.append(c);
      const b = document.createElement('button'); b.type = 'button'; b.textContent = '×'; b.setAttribute('aria-label', word('unpin')); b.onclick = () => el.remove(); el.append(b); document.body.append(el); stop();
      el.onpointerdown = e => { if (e.target === b) return; e.preventDefault(); el.setPointerCapture(e.pointerId); const sx = e.clientX - el.offsetLeft, sy = e.clientY - el.offsetTop; el.onpointermove = v => { el.style.left = v.clientX - sx + 'px'; el.style.top = v.clientY - sy + 'px'; }; el.onpointerup = () => { el.onpointermove = null; }; };
    },
    rec() { record(); }, stop() { finish?.(); },
  };

  // Запись настоящая: выбранная область вместе с курсором уходит в видео
  let finish = null;
  function record() {
    if (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) return;
    endText(); S.mode = 'rec'; bars(); dim(.55);
    const [x, y, w, h] = S.sel, k = Math.min(1.25, 1280 / w), c = document.createElement('canvas'), q = c.getContext('2d'); c.width = Math.round(w * k / 2) * 2; c.height = Math.round(h * k / 2) * 2;
    const kind = ['video/mp4;codecs=avc1.42E01E', 'video/webm;codecs=vp9', 'video/webm'].find(t => MediaRecorder.isTypeSupported(t)), mr = new MediaRecorder(c.captureStream(30), { mimeType: kind, videoBitsPerSecond: 5e6 }), parts = [], t0 = performance.now(); let live = true;
    const frame = () => {
      if (!live) return; q.setTransform(k, 0, 0, k, -x * k, -y * k); q.drawImage(img, 0, 0, W, H); S.ink.forEach(m => mark(q, m));
      const [a, b] = S.mouse; q.beginPath(); q.moveTo(a, b); q.lineTo(a, b + 23); q.lineTo(a + 5.5, b + 18); q.lineTo(a + 9.5, b + 26); q.lineTo(a + 13, b + 24.5); q.lineTo(a + 9.5, b + 16.5); q.lineTo(a + 16.5, b + 16.5); q.closePath(); q.fillStyle = '#fff'; q.strokeStyle = '#15171d'; q.lineWidth = 1.4; q.fill(); q.stroke();
      const s = Math.floor((performance.now() - t0) / 1000); one('.sh-rec time').textContent = `0:${String(s).padStart(2, '0')}`; if (s >= 20) return finish(); requestAnimationFrame(frame);
    };
    mr.ondataavailable = e => e.data.size && parts.push(e.data);
    mr.onstop = () => { const v = document.createElement('video'), s = Math.max(1, Math.round((performance.now() - t0) / 1000)); Object.assign(v, { src: URL.createObjectURL(new Blob(parts, { type: kind })), autoplay: true, loop: true, muted: true, playsInline: true }); card(v, word('video'), `0:${String(s).padStart(2, '0')}`); };
    finish = () => { live = false; finish = null; mr.stop(); stop(); };
    mr.start(); frame();
  }

  // ---------- Показ сам по себе, пока не вмешались ----------
  const auto = { on: false, done: false }, hand = one('.sh-hand'), wait = ms => new Promise((ok, no) => { const id = setInterval(() => { if (!auto.on) { clearInterval(id); no('stop'); } else if ((ms -= 40) <= 0) { clearInterval(id); ok(); } }, 40); });
  const put = p => { S.mouse = p; hand.style.transform = `translate(${p[0] * S.k + S.x}px, ${p[1] * S.k + S.y}px)`; };
  async function glide(to, ms, via, each) {
    const a = [...S.mouse], n = Math.max(1, Math.round(ms / 16));
    for (let i = 1; i <= n; i++) { const t = i / n, e = t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2, m = via || [(a[0] + to[0]) / 2, (a[1] + to[1]) / 2]; const p = [0, 1].map(j => (1 - e) ** 2 * a[j] + 2 * (1 - e) * e * m[j] + e * e * to[j]); put(p); if (each) move(p); if (!auto.on) throw 'stop'; await new Promise(requestAnimationFrame); }
  }
  async function show() {
    if (auto.done || auto.on || S.mode !== 'idle') return; auto.on = true; box.classList.add('auto');
    try {
      const T = map.ticket, P = map.pass, A = map.arrive;
      put([1240, 780]); await wait(700); box.classList.add('press'); await wait(450); box.classList.remove('press'); start(); await wait(350);
      await glide([T[0] + T[2] * .45, T[1] + T[3] * .5], 800, null, true); await wait(350); down(S.mouse); up(); await wait(450);
      pick('blur'); await glide([P[0] - 8, P[1] - 5], 600); down(S.mouse); await glide([P[0] + P[2] + 10, P[1] + P[3] + 6], 500, null, true); up(); await wait(250);
      pick('arrow'); S.color = '#ff453a'; paintUi(); const from = [A[0] - 170, A[1] + 96], to = [A[0] - 14, A[1] + 34]; await glide(from, 500); down(S.mouse); await glide(to, 700, [A[0] - 66, A[1] + 100], true); up(); await wait(200);
      pick('text'); await glide([from[0] - (en ? 138 : 170), from[1]], 350); const m = { tool: 'text', p: [S.mouse], text: '', color: S.color, size: 1 }; S.ink.push(m); for (const ch of word('hello')) { m.text += ch; draw(); await wait(60); } await wait(700);
      const b = one('[data-do=copy]').getBoundingClientRect(); await glide(at({ clientX: b.left + b.width / 2, clientY: b.top + b.height / 2 }), 600); await wait(200); DO.copy(); await wait(1200);
    } catch (e) { if (e !== 'stop') throw e; }
    auto.on = false; auto.done = true; box.classList.remove('auto', 'press');
  }
  const take = () => { if (auto.on) { auto.on = false; stop(); one('.sh-card').hidden = true; } auto.done = true; };

  // ---------- Мышь, палец, клавиши ----------
  const ui = e => e.target.closest('.sh-bar, .sh-rec, .sh-card, .sh-start, .sh-text');
  box.addEventListener('pointerdown', e => { if (ui(e) || e.button) return; take(); if (S.mode === 'idle' || S.mode === 'rec') return; e.preventDefault(); box.setPointerCapture(e.pointerId); const p = clamp(at(e)); S.mouse = p; if (S.mode === 'aim') S.hot = under(p); down(p); });
  box.addEventListener('pointermove', e => { if (!auto.on) move(at(e)); });
  box.addEventListener('pointerup', () => { if (!auto.on) up(); });
  box.addEventListener('pointercancel', () => { S.drag = null; });
  box.addEventListener('dblclick', e => { if (!ui(e) && S.mode === 'edit' && S.tool !== 'text') DO.copy(); });
  box.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.matches('.sh-start')) { take(); start(); }
    if (b.dataset.tool) pick(b.dataset.tool); if (b.dataset.color) { S.color = b.dataset.color; paintUi(); } if (b.dataset.size) { S.size = +b.dataset.size; paintUi(); }
    if (b.dataset.do) DO[b.dataset.do]();
  });
  const KEYS = { p: 'pen', r: 'rect', o: 'oval', a: 'arrow', l: 'line', m: 'marker', t: 'text', n: 'step', b: 'blur', з: 'pen', к: 'rect', щ: 'oval', ф: 'arrow', д: 'line', ь: 'marker', е: 'text', т: 'step', и: 'blur' };
  let seen = false;
  addEventListener('keyup', e => { if (e.key === 'PrintScreen' && seen && S.mode === 'idle') { take(); start(); } });
  addEventListener('keydown', e => {
    if (!seen || S.mode === 'idle' || auto.on || e.target.closest?.('input')) return; const k = e.key.toLowerCase(), ctrl = e.ctrlKey || e.metaKey;
    if (k === 'escape') S.mode === 'rec' ? finish?.() : stop();
    else if (S.mode !== 'edit') return;
    else if (ctrl && (k === 'c' || k === 'с')) e.shiftKey ? DO.words() : DO.copy();
    else if (ctrl && (k === 'z' || k === 'я')) e.shiftKey ? DO.redo() : DO.undo();
    else if (!ctrl && KEYS[k]) pick(KEYS[k]); else return;
    e.preventDefault();
  });
  new IntersectionObserver(([e]) => { seen = e.intersectionRatio > .35; if (e.intersectionRatio > .6 && !still.matches) show(); else if (e.intersectionRatio < .2 && auto.on) take(); }, { threshold: [0, .2, .35, .6, .8] }).observe(box);
  new ResizeObserver(fit).observe(box); img.complete ? fit() : img.addEventListener('load', fit); pick('pen'); paintUi();
  window.AetherShot = { start, stop, S, show, DO, auto };
})();
