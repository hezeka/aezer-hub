// Aether Shot на странице: рамка, пометки, копирование и запись по картинке рабочего стола.
// Панели, значки и размеры — из самой программы (ui.rs, rec_ui.rs, thumb.rs). Копируется настоящая картинка.
(() => {
  const box = document.getElementById('desk'), en = document.documentElement.lang === 'en', lang = en ? 'en' : 'ru'; if (!box || !window.DESK) return;
  const one = (s, r = box) => r.querySelector(s), all = (s, r = box) => [...r.querySelectorAll(s)], word = k => box.dataset[k];
  const still = matchMedia('(prefers-reduced-motion: reduce)'), narrow = matchMedia('(max-width: 720px)');
  const img = one('.desk-img'), cv = one('.desk-ink'), g = cv.getContext('2d'), layer = document.createElement('canvas'), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  // На телефоне — стоячий рабочий стол: билет целиком и крупно
  let W = 1600, H = 900, map = DESK[lang], phone = null;
  const S = { mode: 'idle', hot: null, sel: null, drag: null, tool: 'arrow', color: '#ff453a', size: 1, brush: 4, open: false, smooth: true, ink: [], redo: [], dim: 0, mouse: [800, 450], k: 1, x: 0, y: 0, scale: 1, cursor: true };
  // Толщина у каждого инструмента своя, как в annot.rs
  const PRESETS = { marker: [12, 18, 26], text: [15, 20, 28], step: [10, 13, 17], blur: [5, 10, 18] }, width = () => BRUSH.includes(S.tool) ? S.brush : (PRESETS[S.tool] || [2.5, 4, 6.5])[S.size];
  const BRUSH = ['pen', 'eraser'], STYLED = ['rect', 'ellipse', 'line', 'text', 'arrow', 'blur'], SMOOTH = ['pen', 'arrow', 'marker', 'eraser'], PAINT = ['pen', 'rect', 'ellipse', 'arrow', 'line', 'marker', 'text', 'step'];
  const FONT = 'Inter, "Segoe UI Variable Text", "Segoe UI", system-ui, sans-serif', PX = 1.6;

  // ---------- Рисование ----------
  const pathRect = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, clamp(r, 0, Math.min(w, h) / 2)); };
  function curve(c, p, smooth = true) {
    c.beginPath(); c.moveTo(...p[0]);
    if (p.length < 3 || !smooth) p.slice(1).forEach(q => c.lineTo(...q));
    else for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(...p[i], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2);
    c.lineTo(...p.at(-1)); c.stroke();
  }
  // Ровное движение — прямая стрелка, дуга рукой — кривая с одним плавным изгибом
  function arrow(c, p, w, open) {
    const a = p[0], b = p.at(-1), dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
    let far = 0; for (const q of p) { const d = ((q[0] - a[0]) * dy - (q[1] - a[1]) * dx) / len; if (Math.abs(d) > Math.abs(far)) far = d; }
    const bend = Math.abs(far) < len * .05 ? 0 : far * 2, m = [(a[0] + b[0]) / 2 + dy / len * bend, (a[1] + b[1]) / 2 - dx / len * bend];
    const t = Math.atan2(b[1] - m[1], b[0] - m[0]), head = Math.min(len * .5, 9 + w * 4), e = open ? b : [b[0] - Math.cos(t) * head * .7, b[1] - Math.sin(t) * head * .7];
    const wing = s => [b[0] - Math.cos(t + s * .46) * head, b[1] - Math.sin(t + s * .46) * head];
    c.beginPath(); c.moveTo(...a); c.quadraticCurveTo(...m, ...e); c.stroke(); c.beginPath();
    if (open) { c.moveTo(...wing(1)); c.lineTo(...b); c.lineTo(...wing(-1)); c.stroke(); } else { c.moveTo(...b); c.lineTo(...wing(1)); c.lineTo(...wing(-1)); c.closePath(); c.lineWidth = 2; c.stroke(); c.fill(); }
  }
  const boxOf = p => { const a = p[0], b = p.at(-1); return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])]; };
  const bounds = p => { const x = p.map(q => q[0]), y = p.map(q => q[1]), a = Math.min(...x), b = Math.min(...y); return [a, b, Math.max(...x) - a, Math.max(...y) - b]; };
  const K = () => img.naturalWidth / W, light = c => { const n = parseInt(c.slice(1), 16); return (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11 > 170; };
  const widthOf = (text, w) => { g.save(); g.font = `600 ${w}px ${FONT}`; const n = g.measureText(text).width; g.restore(); return n; };
  // Размытый кусок картинки: сжали и растянули обратно
  function fog(x, y, a, b, w) {
    const s = document.createElement('canvas'), q = w * 1.1; s.width = Math.max(2, a / q); s.height = Math.max(2, b / q);
    const c = s.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(img, x * K(), y * K(), a * K(), b * K(), 0, 0, s.width, s.height); return s;
  }
  function mark(c, m) {
    const w = m.w, p = m.p; c.save(); c.strokeStyle = c.fillStyle = m.color; c.lineWidth = w; c.lineCap = c.lineJoin = 'round';
    if (m.tool === 'pen') curve(c, p, m.smooth);
    else if (m.tool === 'eraser') { c.globalCompositeOperation = 'destination-out'; c.lineWidth = w * 4; curve(c, p, m.smooth); }
    else if (m.tool === 'marker') { c.globalAlpha = .42; c.lineCap = 'butt'; c.globalCompositeOperation = 'multiply'; curve(c, m.smooth ? [p[0], p.at(-1)] : p); }
    else if (m.tool === 'arrow') arrow(c, m.smooth ? p : [p[0], p.at(-1)], w, m.open);
    else if (m.tool === 'line') { if (m.open) c.setLineDash([w * 1.4, w * 2.6]); curve(c, [p[0], p.at(-1)]); }
    else if (m.tool === 'rect') { pathRect(c, ...boxOf(p), 8); m.open ? c.fill() : c.stroke(); }
    else if (m.tool === 'ellipse') { const [x, y, a, b] = boxOf(p); c.beginPath(); c.ellipse(x + a / 2, y + b / 2, a / 2, b / 2, 0, 0, 7); m.open ? c.fill() : c.stroke(); }
    else if (m.tool === 'blur') {
      const r = w * 1.8; let [x, y, a, b] = m.open ? bounds(p) : boxOf(p); if (m.open) { x -= r; y -= r; a += r * 2; b += r * 2; }
      if (a < 3 || b < 3) return c.restore(); c.imageSmoothingQuality = 'high'; const f = fog(x, y, a, b, w);
      if (!m.open) { pathRect(c, x, y, a, b, 6); c.clip(); c.drawImage(f, x, y, a, b); }
      else { const t = document.createElement('canvas'), q = t.getContext('2d'); t.width = a * 2; t.height = b * 2; q.scale(2, 2); q.translate(-x, -y); q.lineCap = q.lineJoin = 'round'; q.lineWidth = r * 2; curve(q, p); q.globalCompositeOperation = 'source-in'; q.imageSmoothingQuality = 'high'; q.drawImage(f, x, y, a, b); c.drawImage(t, x, y, a, b); }
    } else if (m.tool === 'step') { c.beginPath(); c.arc(...p[0], w, 0, 7); c.fill(); c.fillStyle = light(m.color) ? '#15171d' : '#fff'; c.font = `600 ${w * 1.15}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(m.n, p[0][0], p[0][1] + 1); }
    else if (m.tool === 'text') {
      c.font = `600 ${w}px ${FONT}`; c.textBaseline = 'middle';
      if (m.open) { pathRect(c, p[0][0] - w * .45, p[0][1] - w * .8, widthOf(m.text, w) + w * .9, w * 1.6, w * .4); c.fill(); c.fillStyle = light(m.color) ? '#15171d' : '#fff'; }
      c.fillText(m.text, ...p[0]);
    }
    c.restore();
  }
  // Кисть и ластик живут на своём слое: ластик стирает только кисть
  function paint(c, list, scale, x = 0, y = 0) {
    const strokes = list.filter(m => BRUSH.includes(m.tool));
    if (strokes.length) { layer.width = c.canvas.width; layer.height = c.canvas.height; const q = layer.getContext('2d'); q.setTransform(scale, 0, 0, scale, -x * scale, -y * scale); strokes.forEach(m => mark(q, m)); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(layer, 0, 0); c.restore(); }
    list.forEach(m => BRUSH.includes(m.tool) || mark(c, m));
  }
  const area = m => {
    if (m.tool === 'text') return [m.p[0][0] - 4, m.p[0][1] - m.w * .7, widthOf(m.text, m.w) + 8, m.w * 1.4];
    const e = m.tool === 'step' ? m.w + 3 : 8, [a, b, c, d] = bounds(m.p); return [a - e, b - e, c + e * 2, d + e * 2];
  };
  const KNOBS = [[0, 0], [.5, 0], [1, 0], [0, .5], [1, .5], [0, 1], [.5, 1], [1, 1]], knobs = () => S.mode === 'edit' ? KNOBS : S.mode === 'ready' ? KNOBS.filter(k => k[0] !== .5 && k[1] !== .5) : [];

  function draw() {
    const d = S.scale, r = S.sel || (S.mode === 'aim' && S.hot), px = 1 / S.k; g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H);
    if (S.dim > .01) { g.fillStyle = `rgba(0, 0, 0, ${.42 * S.dim})`; g.beginPath(); g.rect(0, 0, W, H); if (r) g.rect(...r); g.fill('evenodd'); }
    if (S.sel) {
      g.save(); g.beginPath(); g.rect(...S.sel); g.clip(); paint(g, S.drag?.m ? [...S.ink, S.drag.m] : S.ink, d);
      if (S.ink.includes(S.pick)) { g.strokeStyle = '#0a84ff'; g.lineWidth = 1.5 * px; g.setLineDash([5 * px, 4 * px]); g.strokeRect(...area(S.pick)); } g.restore();
    }
    if (!r || S.mode === 'idle') return;
    if (S.mode === 'take') { g.strokeStyle = '#ff453a'; g.lineWidth = 2 * px; g.strokeRect(r[0] - px, r[1] - px, r[2] + 2 * px, r[3] + 2 * px); }
    else { g.strokeStyle = 'rgba(0, 0, 0, .35)'; g.lineWidth = 3 * px; g.strokeRect(...r); g.strokeStyle = 'rgba(255, 255, 255, .92)'; g.lineWidth = 1.2 * px; g.strokeRect(...r); }
    for (const [a, b] of knobs()) { g.beginPath(); g.arc(r[0] + r[2] * a, r[1] + r[3] * b, 4 * px, 0, 7); g.fillStyle = '#fff'; g.shadowColor = 'rgba(0, 0, 0, .5)'; g.shadowBlur = 4; g.fill(); g.shadowBlur = 0; }
  }
  let dimTo = 0, raf = 0; const tick = () => { S.dim += (dimTo - S.dim) * .28; draw(); raf = Math.abs(dimTo - S.dim) > .01 ? requestAnimationFrame(tick) : (S.dim = dimTo, draw(), 0); };
  const dim = v => { dimTo = v; if (still.matches) { S.dim = v; draw(); } else if (!raf) raf = requestAnimationFrame(tick); };

  // ---------- Место на странице ----------
  function fit() {
    const w = box.clientWidth, h = box.clientHeight; if (!w) return;
    if (phone !== narrow.matches) { phone = narrow.matches; [W, H] = phone ? [640, 960] : [1600, 900]; map = DESK[lang + (phone ? '-m' : '')]; if (S.mode !== 'idle') stop(); S.mouse = [W / 2, H / 2]; img.src = img.dataset.src.replace('.webp', phone ? '-m.webp' : '.webp'); }
    S.k = Math.max(w / W, h / H); S.x = (w - W * S.k) / 2; S.y = phone ? Math.min(0, h - H * S.k) : (h - H * S.k) / 2;
    for (const el of [img, cv]) Object.assign(el.style, { left: S.x + 'px', top: S.y + 'px', width: W * S.k + 'px', height: H * S.k + 'px' });
    S.scale = Math.min(2.5, S.k * Math.min(2.5, devicePixelRatio || 1)); cv.width = Math.round(W * S.scale); cv.height = Math.round(H * S.scale); draw(); bars();
  }
  const at = e => { const r = box.getBoundingClientRect(); return [(e.clientX - r.left - S.x) / S.k, (e.clientY - r.top - S.y) / S.k]; }, hold = p => [clamp(p[0], 0, W), clamp(p[1], 0, H)];
  const inside = (p, r) => p[0] >= r[0] && p[1] >= r[1] && p[0] <= r[0] + r[2] && p[1] <= r[1] + r[3], under = p => map.e.filter(r => inside(p, r)).sort((a, b) => a[2] * a[3] - b[2] * b[3])[0] || [0, 0, W, H];
  const knob = (p, reach) => S.sel && knobs().find(([a, b]) => Math.hypot(S.sel[0] + S.sel[2] * a - p[0], S.sel[1] + S.sel[3] * b - p[1]) * S.k < reach);
  const dims = r => `${Math.round(r[2] * PX)} × ${Math.round(r[3] * PX)}`;
  function bars() {
    const tag = one('.sh-size'), bar = one('.sh-bars'), rec = one('.sh-rec'), r = S.sel || (S.mode === 'aim' ? S.hot : null), w = box.clientWidth, h = box.clientHeight, going = S.mode === 'ready' || S.mode === 'take';
    box.dataset.mode = S.mode; tag.hidden = !r || S.mode === 'idle' || going; bar.hidden = S.mode !== 'edit' || !!S.drag?.frame; rec.hidden = !going; one('.sh-wait').hidden = S.mode !== 'ready'; one('.sh-go').hidden = S.mode !== 'take'; if (!r) return;
    const x = r[0] * S.k + S.x, y = r[1] * S.k + S.y, rw = r[2] * S.k, rh = r[3] * S.k; tag.textContent = one('.sh-area span').textContent = dims(r); tag.style.left = clamp(x, 8, w - tag.offsetWidth - 8) + 'px'; tag.style.top = Math.max(8, y - 32) + 'px';
    for (const el of [bar, rec]) if (!el.hidden) { const z = el.currentCSSZoom || 1, bw = el.offsetWidth * z, bh = el.offsetHeight * z; el.style.left = clamp(x + rw / 2 - bw / 2, 8, Math.max(8, w - bw - 8)) / z + 'px'; el.style.top = (y + rh + bh + 20 < h ? y + rh + 10 : y - bh - 40 > 8 ? y - bh - 40 : h - bh - 12) / z + 'px'; }
  }

  // ---------- Состояния ----------
  function start() { Object.assign(S, { mode: 'aim', sel: null, drag: null, ink: [], redo: [], pick: null, hot: under(S.mouse) }); cardEl.hidden = true; dim(1); bars(); draw(); }
  function stop() { endText(); tipOff(); Object.assign(S, { mode: 'idle', sel: null, drag: null, ink: [], redo: [], pick: null, hot: null, dropper: false }); dim(0); bars(); }
  function pick(tool) { endText(); S.tool = tool; S.pick = null; S.dropper = false; paintUi(); draw(); }
  const px = v => (v >= 10 ? v.toFixed(0) : v.toFixed(1).replace('.', en ? '.' : ',')) + ' px';
  function paintUi() {
    const press = (el, on) => el.setAttribute('aria-pressed', !!on), known = all('[data-color]').some(b => b.dataset.color === S.color), brush = BRUSH.includes(S.tool);
    all('[data-tool]').forEach(b => press(b, b.dataset.tool === S.tool)); all('[data-color]').forEach(b => press(b, b.dataset.color === S.color));
    const any = one('.sh-any'); any.classList.toggle('on', !known); any.style.setProperty('--c', known ? '#ebebec' : S.color); one('input', any).value = S.color; press(one('[data-do=drop]'), S.dropper);
    all('[data-size]').forEach(b => press(b, +b.dataset.size === S.size)); one('.sh-px').textContent = px(width()); one('.sh-tip-of').style.cssText = `--d:${clamp(S.brush * (S.tool === 'eraser' ? 2 : 1), 2, 22)}px;--c:${S.tool === 'eraser' ? '#e6e6e8' : S.color}`; one('.sh-brush input').value = Math.log(S.brush) / Math.log(24) * 100;
    all('[data-way]').forEach(b => { press(b, (b.dataset.way === '1') === S.open); all('svg', b).forEach(s => { s.style.display = s.dataset.for === S.tool ? '' : 'none'; }); }); press(one('[data-do=smooth]'), S.smooth);
    one('.sh-props').hidden = S.tool === 'select'; one('.sh-colors').hidden = !PAINT.includes(S.tool); one('.sh-brush').hidden = !brush; one('.sh-seg.sizes').hidden = brush; one('.sh-style').hidden = !STYLED.includes(S.tool); one('.sh-smooth').hidden = !SMOOTH.includes(S.tool);
    one('[data-do=undo]').disabled = !S.ink.length; one('[data-do=redo]').disabled = !S.redo.length; bars();
  }
  const add = m => { S.ink.push(m); S.redo = []; paintUi(); draw(); };

  // Текст пишется прямо на снимке
  let field = null;
  function text(p) {
    endText(); field = document.createElement('input'); field.className = 'sh-text'; field.setAttribute('aria-label', word('text')); field._m = { tool: 'text', p: [p], color: S.color, w: width(), open: S.open };
    field.style.cssText = `left:${p[0] * S.k + S.x}px;top:${p[1] * S.k + S.y}px;color:${S.color};font-size:${width() * S.k}px`; box.append(field);
    field.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter' || e.key === 'Escape') endText(); }); field.addEventListener('blur', endText); field.focus({ preventScroll: true });
  }
  function endText() { const f = field; field = null; if (!f) return; if (f.value.trim()) add({ ...f._m, text: f.value.trim() }); f.remove(); }

  function down(p, touch) {
    if (S.mode === 'aim') { S.drag = { from: p, frame: true }; return; }
    const edge = knob(p, touch ? 22 : 11); if (edge) { endText(); S.drag = { edge, sel: [...S.sel] }; return; }
    if (S.mode === 'ready') { if (inside(p, S.sel)) S.drag = { shift: p, sel: [...S.sel] }; return; }
    if (S.mode !== 'edit') return;
    if (S.dropper) { const c = document.createElement('canvas'), q = c.getContext('2d'); c.width = c.height = 1; q.drawImage(img, p[0] * K(), p[1] * K(), 1, 1, 0, 0, 1, 1); S.color = '#' + [...q.getImageData(0, 0, 1, 1).data].slice(0, 3).map(v => v.toString(16).padStart(2, '0')).join(''); S.dropper = false; paintUi(); return; }
    if (!inside(p, S.sel)) { endText(); Object.assign(S, { mode: 'aim', sel: null, ink: [], redo: [], pick: null, drag: { from: p, frame: true } }); bars(); return; }
    if (field) { endText(); return; }
    if (S.tool === 'select') { S.pick = S.ink.findLast(m => inside(p, area(m))) || null; S.drag = S.pick ? { shift: p, move: S.pick, p: S.pick.p.map(q => [...q]) } : { shift: p, sel: [...S.sel] }; draw(); return; }
    if (S.tool === 'text') return text(p);
    const m = { tool: S.tool, p: [p], color: S.color, w: width(), open: S.open && STYLED.includes(S.tool), smooth: S.smooth }; if (S.tool === 'step') { m.n = 1 + S.ink.filter(x => x.tool === 'step').length; return add(m); } S.drag = { m };
  }
  function move(p) {
    S.mouse = p; p = hold(p); const d = S.drag, dx = d?.shift ? p[0] - d.shift[0] : 0, dy = d?.shift ? p[1] - d.shift[1] : 0;
    if (d?.frame) { const r = boxOf([d.from, p]); if (r[2] > 6 || r[3] > 6) S.sel = r; }
    else if (d?.edge) { const [x, y, w, h] = d.sel, [a, b] = d.edge, X = a === .5 ? [x, x + w] : [a ? x : x + w, p[0]], Y = b === .5 ? [y, y + h] : [b ? y : y + h, p[1]], r = boxOf([[X[0], Y[0]], [X[1], Y[1]]]); if (r[2] > 12 && r[3] > 12) S.sel = r; }
    else if (d?.m) d.m.p.push(p); else if (d?.move) d.move.p = d.p.map(q => [q[0] + dx, q[1] + dy]);
    else if (d?.sel) S.sel = [clamp(d.sel[0] + dx, 0, W - d.sel[2]), clamp(d.sel[1] + dy, 0, H - d.sel[3]), d.sel[2], d.sel[3]];
    else if (S.mode === 'aim') S.hot = under(p);
    else { const n = S.mode === 'edit' || S.mode === 'ready' ? knob(p, 11) : null; box.style.cursor = !n ? '' : n[0] === .5 ? 'ns-resize' : n[1] === .5 ? 'ew-resize' : n[0] === n[1] ? 'nwse-resize' : 'nesw-resize'; return; }
    draw(); bars();
  }
  function up() { const d = S.drag; S.drag = null; if (!d) return; if (d.frame) { if (!S.sel) S.sel = [...(S.hot || under(d.from))]; S.mode = 'edit'; } else if (d.m && d.m.p.length > 1) add(d.m); paintUi(); draw(); }

  // ---------- Результат ----------
  function shot(scale = K()) { const [x, y, w, h] = S.sel, c = document.createElement('canvas'), q = c.getContext('2d'); c.width = Math.round(w * scale); c.height = Math.round(h * scale); q.scale(scale, scale); q.translate(-x, -y); q.drawImage(img, 0, 0, W, H); paint(q, S.ink, scale, x, y); return c; }
  const blob = c => new Promise(ok => c.toBlob(ok, 'image/png')), put = (b, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
  // Карточка в углу: 240 × 170 самое большее, 184 × 96 самое меньшее, кнопки проявляются под указателем
  let cardT = 0, last = null; const cardEl = one('.sh-card'), leave = ms => { clearTimeout(cardT); cardT = setTimeout(() => { if (cardEl.matches(':hover')) leave(2500); else cardEl.hidden = true; }, ms); };
  function card(node, note, video) {
    const w = node.width || node.videoWidth, h = node.height || node.videoHeight, k = Math.min(240 / w, 170 / h, 1), fig = one('figure', cardEl); node.style.cssText = `width:${Math.round(w * k)}px;height:${Math.round(h * k)}px`;
    fig.replaceChildren(node); fig.style.cssText = `width:${Math.max(184, Math.round(w * k))}px;height:${Math.max(96, Math.round(h * k))}px`; cardEl.classList.toggle('video', !!video);
    one('.sh-len span').textContent = video || ''; one('.sh-first span').textContent = word(video ? 'watch' : 'fix'); one('.sh-note').textContent = note; cardEl.hidden = false; cardEl.classList.remove('in'); void cardEl.offsetWidth; cardEl.classList.add('in'); leave(9000);
  }
  function pin(c, x, y, w) {
    const el = document.createElement('div'), b = document.createElement('button'); el.className = 'sh-pin'; el.style.cssText = `left:${x}px;top:${y}px;width:${w}px`; c.style.cssText = ''; b.type = 'button'; b.innerHTML = one('[data-do=close]').innerHTML; b.setAttribute('aria-label', word('unpin')); b.onclick = () => el.remove(); el.append(c, b); document.body.append(el);
    el.onpointerdown = e => { if (e.target.closest('button')) return; e.preventDefault(); el.setPointerCapture(e.pointerId); const sx = e.clientX - el.offsetLeft, sy = e.clientY - el.offsetTop; el.onpointermove = v => { el.style.left = clamp(v.clientX - sx, 40 - el.offsetWidth, innerWidth - 40) + 'px'; el.style.top = clamp(v.clientY - sy, 0, innerHeight - 40) + 'px'; }; el.onpointerup = el.onpointercancel = () => { el.onpointermove = null; }; };
    el.addEventListener('wheel', e => { e.preventDefault(); el.style.width = clamp(el.offsetWidth * (e.deltaY < 0 ? 1.08 : .92), 120, innerWidth) + 'px'; }, { passive: false });
  }
  const DO = {
    close: stop, undo() { if (S.ink.length) S.redo.push(S.ink.pop()); paintUi(); draw(); }, redo() { if (S.redo.length) S.ink.push(S.redo.pop()); paintUi(); draw(); },
    async copy() { endText(); if (!S.sel) return; const c = shot(); last = { sel: S.sel, ink: S.ink }; stop(); let ok = auto.on; if (!ok) try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob(c) })]); ok = true; } catch { /* браузер не дал буфер */ } card(c, word(ok ? 'paste' : 'ready')); },
    async save() { endText(); if (!S.sel) return; const c = shot(); last = { sel: S.sel, ink: S.ink }; stop(); put(await blob(c), 'Aether Shot.png'); card(c, word('saved')); },
    async words() { const t = map.t.filter(([x, y, w, h]) => inside([x + w / 2, y + h / 2], S.sel)).sort((a, b) => Math.abs(a[1] - b[1]) > 12 ? a[1] - b[1] : a[0] - b[0]).map(x => x[4]).join('\n'), c = shot(); last = { sel: S.sel, ink: S.ink }; stop(); try { await navigator.clipboard.writeText(t); } catch { /* браузер не дал буфер */ } card(c, t ? `${word('words')}: ${t.replace(/\n/g, ' · ').slice(0, 42)}…` : word('nowords')); },
    pin() { endText(); const [x, y, w] = S.sel, r = box.getBoundingClientRect(), c = shot(); stop(); pin(c, r.left + x * S.k + S.x, r.top + y * S.k + S.y, w * S.k); },
    long(b) { tip(b, word('longtip'), '', 3600); }, drop() { S.dropper = !S.dropper; paintUi(); }, smooth() { S.smooth = !S.smooth; paintUi(); },
    rec() { endText(); tipOff(); S.mode = 'ready'; S.ink = []; dim(.6); bars(); draw(); }, area: () => start(), take: () => record(), stop: () => finish?.(), pause(b) { S.paused = !S.paused; one('.sh-go').classList.toggle('paused', S.paused); b.setAttribute('aria-pressed', S.paused); },
    flip(b) { const on = b.getAttribute('aria-pressed') !== 'true'; if (b.dataset.of === 'cursor') S.cursor = on; all(`[data-of=${b.dataset.of}]`).forEach(x => x.setAttribute('aria-pressed', on)); },
    first() { const v = one('figure video', cardEl); if (v) { (v.requestFullscreen || v.webkitEnterFullscreen)?.call(v); return; } if (!last) return; const l = last; start(); Object.assign(S, { sel: [...l.sel], ink: [...l.ink], mode: 'edit' }); paintUi(); draw(); },
    async second() { const v = one('figure video', cardEl), c = one('figure canvas', cardEl); put(v ? await (await fetch(v.src)).blob() : await blob(c), v ? `Aether Shot.${v._ext}` : 'Aether Shot.png'); },
    hide() { cardEl.hidden = true; }, cardpin() { const c = one('figure canvas', cardEl); if (!c) return; const w = Math.min(420, innerWidth - 40), r = cardEl.getBoundingClientRect(); cardEl.hidden = true; pin(c, clamp(r.right - w, 20, innerWidth), Math.max(90, r.top - 80), w); },
  };

  // Запись настоящая: выбранная область вместе с курсором уходит в видео
  let finish = null;
  const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  function record() {
    if (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) return; S.mode = 'take'; S.paused = false; one('.sh-go').classList.remove('paused'); one('.sh-go time').textContent = '0:00'; bars(); draw();
    const [x, y, w, h] = S.sel, k = Math.min(K(), 1280 / w), c = document.createElement('canvas'), q = c.getContext('2d'); c.width = Math.round(w * k / 2) * 2; c.height = Math.round(h * k / 2) * 2;
    const kind = ['video/mp4;codecs=avc1.42E01E', 'video/webm;codecs=vp9', 'video/webm'].find(t => MediaRecorder.isTypeSupported(t)), mr = new MediaRecorder(c.captureStream(30), { mimeType: kind, videoBitsPerSecond: 5e6 }), parts = []; let live = true, sec = 0, prev = performance.now(), was = false;
    const frame = now => {
      if (!live) return; if (S.paused !== was) { was = S.paused; was ? mr.pause() : mr.resume(); } if (!was) sec += Math.max(0, now - prev) / 1000; prev = now; q.setTransform(k, 0, 0, k, -x * k, -y * k); q.drawImage(img, 0, 0, W, H);
      if (S.cursor) { const [a, b] = S.mouse; q.beginPath(); q.moveTo(a, b); for (const [i, j] of [[0, 23], [5.5, 18], [9.5, 26], [13, 24.5], [9.5, 16.5], [16.5, 16.5]]) q.lineTo(a + i, b + j); q.closePath(); q.fillStyle = '#fff'; q.strokeStyle = '#15171d'; q.lineWidth = 1.4; q.fill(); q.stroke(); }
      one('.sh-go time').textContent = clock(sec); if (sec >= 20) return finish(); requestAnimationFrame(frame);
    };
    mr.ondataavailable = e => e.data.size && parts.push(e.data); mr.onstop = () => { const v = document.createElement('video'); v.width = c.width; v.height = c.height; v._ext = kind.includes('mp4') ? 'mp4' : 'webm'; Object.assign(v, { src: URL.createObjectURL(new Blob(parts, { type: kind })), autoplay: true, loop: true, muted: true, playsInline: true }); card(v, word('video'), clock(Math.max(1, sec))); };
    finish = () => { live = false; finish = null; mr.stop(); stop(); }; mr.start(); requestAnimationFrame(frame);
  }

  // Подсказка у кнопки: название и клавиша, как в программе
  const tipEl = one('.sh-tip'); let tipT = 0; const tipOff = () => { tipEl.hidden = true; clearTimeout(tipT); };
  function tip(b, title, key, ms) { clearTimeout(tipT); tipEl.replaceChildren(title, Object.assign(document.createElement('i'), { textContent: key || '' })); tipEl.hidden = false; const r = b.getBoundingClientRect(), o = box.getBoundingClientRect(); tipEl.style.left = clamp(r.left - o.left + r.width / 2 - tipEl.offsetWidth / 2, 4, Math.max(4, o.width - tipEl.offsetWidth - 4)) + 'px'; tipEl.style.top = r.top - o.top - tipEl.offsetHeight - 12 + 'px'; if (ms) tipT = setTimeout(tipOff, ms); }
  box.addEventListener('pointerover', e => { const b = e.target.closest('[data-tip]'); if (!b || e.pointerType !== 'mouse') return; clearTimeout(tipT); tipT = setTimeout(() => tip(b, b.dataset.tip, b.dataset.key), 350); });
  box.addEventListener('pointerout', e => { if (e.target.closest('[data-tip]') && e.pointerType === 'mouse') tipOff(); });

  // ---------- Показ сам по себе, пока не вмешались ----------
  const auto = { on: false, done: false }, hand = one('.sh-hand'), wait = ms => new Promise((ok, no) => { const id = setInterval(() => { if (!auto.on) { clearInterval(id); no('stop'); } else if ((ms -= 40) <= 0) { clearInterval(id); ok(); } }, 40); });
  const lead = p => { S.mouse = p; hand.style.transform = `translate(${p[0] * S.k + S.x}px, ${p[1] * S.k + S.y}px)`; };
  async function glide(to, ms, via, each) { const a = [...S.mouse], n = Math.max(1, Math.round(ms / 16)), m = via || [(a[0] + to[0]) / 2, (a[1] + to[1]) / 2]; for (let i = 1; i <= n; i++) { const t = i / n, e = t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2, p = [0, 1].map(j => (1 - e) ** 2 * a[j] + 2 * (1 - e) * e * m[j] + e * e * to[j]); lead(p); if (each) move(p); if (!auto.on) throw 'stop'; await new Promise(requestAnimationFrame); } }
  const reach = async k => { const b = one(k).getBoundingClientRect(); await glide(at({ clientX: b.left + b.width / 2, clientY: b.top + b.height / 2 }), 420); await wait(120); };
  async function show() {
    if (auto.done || auto.on || S.mode !== 'idle' || !img.naturalWidth) return; auto.on = true; box.classList.add('auto'); const was = { color: S.color, size: S.size, open: S.open, tool: S.tool };
    try {
      const T = map.ticket, P = map.pass, A = map.arrive, w = 28; Object.assign(S, { color: '#ff453a', size: 1, open: false }); lead([W * .78, H * .87]); await wait(700); box.classList.add('press'); await wait(450); box.classList.remove('press'); start(); await wait(350);
      await glide([T[0] + T[2] * .45, T[1] + T[3] * .5], 800, null, true); await wait(350); down(S.mouse); up(); await wait(450);
      if (!phone) await reach('[data-tool=blur]'); pick('blur'); await glide([P[0] - 8, P[1] - 5], 450); down(S.mouse); await glide([P[0] + P[2] + 10, P[1] + P[3] + 6], 500, null, true); up(); await wait(200);
      if (!phone) await reach('[data-tool=arrow]'); pick('arrow'); const from = [A[0] - 170, A[1] + 96], to = [A[0] - 14, A[1] + 34]; await glide(from, 450); down(S.mouse); await glide(to, 700, [A[0] - 66, A[1] + 100], true); up(); await wait(200);
      pick('text'); await glide([from[0] - 16 - widthOf(word('hello'), w), from[1]], 350); const m = { tool: 'text', p: [S.mouse], text: '', color: S.color, w }; S.ink.push(m); for (const ch of word('hello')) { m.text += ch; draw(); await wait(60); } await wait(600);
      if (!phone) await reach('[data-do=copy]'); await wait(200); DO.copy(); await wait(1200);
    } catch (e) { if (e !== 'stop') throw e; }
    auto.on = false; auto.done = true; box.classList.remove('auto', 'press'); Object.assign(S, was); paintUi();
  }
  const take = () => { if (auto.on) { auto.on = false; stop(); cardEl.hidden = true; } auto.done = true; };

  // ---------- Мышь, палец, клавиши ----------
  const ui = e => e.target.closest('.sh-bars, .sh-rec, .sh-card, .sh-start, .sh-text');
  box.addEventListener('pointerdown', e => { if (ui(e) || e.button) return; take(); if (S.mode === 'idle' || S.mode === 'take') return; e.preventDefault(); box.setPointerCapture(e.pointerId); const p = hold(at(e)); S.mouse = p; if (S.mode === 'aim') S.hot = under(p); down(p, e.pointerType === 'touch'); });
  box.addEventListener('pointermove', e => { if (!auto.on) move(at(e)); }); box.addEventListener('pointerup', () => { if (!auto.on) up(); }); box.addEventListener('pointercancel', () => { S.drag = null; });
  box.addEventListener('dblclick', e => { if (!ui(e) && S.mode === 'edit' && S.tool === 'select') DO.copy(); });
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.matches('.sh-start')) { take(); start(); return; } if (auto.on) take(); tipOff(); const d = b.dataset; if (d.tool) pick(d.tool); if (d.color) { S.color = d.color; paintUi(); } if (d.size) { S.size = +d.size; paintUi(); } if (d.way) { S.open = d.way === '1'; paintUi(); } if (d.do) DO[d.do]?.(b); });
  one('.sh-any input').addEventListener('input', e => { S.color = e.target.value; paintUi(); }); one('.sh-brush input').addEventListener('input', e => { S.brush = 24 ** (e.target.value / 100); paintUi(); });
  const KEYS = { v: 'select', p: 'pen', e: 'eraser', r: 'rect', o: 'ellipse', a: 'arrow', l: 'line', m: 'marker', t: 'text', n: 'step', b: 'blur', м: 'select', з: 'pen', у: 'eraser', к: 'rect', щ: 'ellipse', ф: 'arrow', д: 'line', ь: 'marker', е: 'text', т: 'step', и: 'blur' };
  let seen = false, part = 0; addEventListener('keyup', e => { if (e.key === 'PrintScreen' && seen && S.mode === 'idle') { take(); start(); } });
  addEventListener('keydown', e => {
    if (!seen || S.mode === 'idle' || auto.on || e.target.closest?.('input, textarea')) return; const k = e.key.toLowerCase(), ctrl = e.ctrlKey || e.metaKey;
    if (k === 'escape') S.mode === 'take' ? finish?.() : stop(); else if (S.mode !== 'edit') return; else if (k === 'delete' && S.pick) { S.ink = S.ink.filter(m => m !== S.pick); S.pick = null; paintUi(); draw(); }
    else if (ctrl && (k === 'c' || k === 'с')) e.shiftKey ? DO.words() : DO.copy(); else if (ctrl && (k === 's' || k === 'ы')) DO.save(); else if (ctrl && (k === 'p' || k === 'з')) DO.pin(); else if (ctrl && (k === 'z' || k === 'я')) e.shiftKey ? DO.redo() : DO.undo(); else if (!ctrl && KEYS[k]) pick(KEYS[k]); else return; e.preventDefault();
  });
  const begin = () => { if (part > .6 && !still.matches) show(); };
  new IntersectionObserver(([e]) => { part = e.intersectionRatio; seen = part > .35; begin(); if (part < .2 && auto.on) take(); }, { threshold: [0, .2, .35, .6, .8] }).observe(box);
  new ResizeObserver(fit).observe(box); img.addEventListener('load', () => { fit(); begin(); }); fit(); paintUi();
  window.AetherShot = { start, stop, S, show, DO, auto, pick };
})();
