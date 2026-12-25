/* Sasonsa · uygulama
   Ana sayfa (şablon seçimi, hazır sunumlar, projeler) ve düzenleyici. Projeler tarayıcıda
   IndexedDB'de saklanır; görseller deck.assets içinde bir kez tutulur, slaytlarda "asset:ID" ile anılır. */
(() => {
  const S = window.SASONSA, THEMES = window.SASONSA_THEMES, THEME = window.SASONSA_THEME;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = S.esc;
  const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const clone = o => JSON.parse(JSON.stringify(o));
  const SVG = {
    up: '<svg viewBox="0 0 24 24"><path d="m6 15 6-6 6 6"/></svg>', down: '<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>',
    copy: '<svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>',
    del: '<svg viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
    swap: '<svg viewBox="0 0 24 24"><path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/></svg>',
    move: '<svg viewBox="0 0 24 24"><path d="M12 3v18M3 12h18M12 3 9 6M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/></svg>'
  };

  const slideStyle = document.createElement('style');
  slideStyle.textContent = window.SASONSA_SLIDES_CSS + '\n.canvas-frame .s-about .big b{pointer-events:none}';
  document.head.appendChild(slideStyle);
  const themeVars = t => Object.entries(t.vars).map(([k, v]) => k + ':' + v).join(';').replace(/"/g, '&quot;');

  /* ---------------- Depolama ---------------- */
  const DB = {
    db: null, mem: new Map(),
    open() {
      if (this.ready) return this.ready;
      this.ready = new Promise(res => {
        try {
          const r = indexedDB.open('sasonsa', 1);
          r.onupgradeneeded = () => r.result.createObjectStore('projects', { keyPath: 'id' });
          r.onsuccess = () => { this.db = r.result; res(); };
          r.onerror = () => res();
        } catch (e) { res(); }
      });
      return this.ready;
    },
    async tx(mode, fn) {
      await this.open();
      if (!this.db) return fn(null);
      return new Promise((res, rej) => { const t = this.db.transaction('projects', mode), st = t.objectStore('projects'); const r = fn(st); t.oncomplete = () => res(r && r.result); t.onerror = () => rej(t.error); });
    },
    async all() { await this.open(); if (!this.db) return [...this.mem.values()]; return new Promise(res => { const r = this.db.transaction('projects').objectStore('projects').getAll(); r.onsuccess = () => res(r.result || []); r.onerror = () => res([]); }); },
    async get(id) { await this.open(); if (!this.db) return this.mem.get(id); return new Promise(res => { const r = this.db.transaction('projects').objectStore('projects').get(id); r.onsuccess = () => res(r.result); r.onerror = () => res(null); }); },
    put(p) { if (!this.db) { this.mem.set(p.id, p); return Promise.resolve(); } return this.tx('readwrite', st => st.put(p)); },
    del(id) { if (!this.db) { this.mem.delete(id); return Promise.resolve(); } return this.tx('readwrite', st => st.delete(id)); }
  };

  /* ---------------- Görseller ---------------- */
  const walk = (o, fn) => { if (Array.isArray(o)) o.forEach((v, i) => typeof v === 'object' && v ? walk(v, fn) : (o[i] = fn(v))); else if (o && typeof o === 'object') Object.keys(o).forEach(k => typeof o[k] === 'object' && o[k] ? walk(o[k], fn) : (o[k] = fn(o[k]))); };
  function internalize(deck) {
    deck.assets = deck.assets || {};
    const seen = new Map(Object.entries(deck.assets).map(([id, v]) => [v, id]));
    deck.slides.forEach(s => walk(s.data, v => {
      if (typeof v === 'string' && (v.startsWith('data:image/') || (v.startsWith('<svg') && v.length > 600))) {
        let id = seen.get(v);
        if (!id) { id = S.uid(); deck.assets[id] = v; seen.set(v, id); }
        return 'asset:' + id;
      }
      return v;
    }));
    return deck;
  }
  function pruneAssets(deck) {
    const used = new Set();
    deck.slides.forEach(s => walk(clone(s.data), v => { if (typeof v === 'string' && v.startsWith('asset:')) used.add(v.slice(6)); return v; }));
    Object.keys(deck.assets || {}).forEach(id => { if (!used.has(id)) delete deck.assets[id]; });
  }
  const blobCache = new Map();
  function displayURL(id, v) {
    if (blobCache.has(id)) return blobCache.get(id);
    let url = v;
    try {
      const m = v.match(/^data:([^;,]+)(;base64)?,(.*)$/s);
      if (m && m[2]) { const bin = atob(m[3]), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); url = URL.createObjectURL(new Blob([u], { type: m[1] })); }
    } catch (e) {}
    blobCache.set(id, url);
    return url;
  }
  // forExport=true: data URI (tek dosyada taşınabilir); false: hızlı blob URL
  function resolveData(deck, data, forExport) {
    const d = clone(data);
    walk(d, v => {
      if (typeof v !== 'string' || !v.startsWith('asset:')) return v;
      const id = v.slice(6), a = deck.assets && deck.assets[id];
      if (!a) return '';
      if (a.startsWith('<svg') || forExport) return a;
      return displayURL(id, a);
    });
    return d;
  }
  const resolvedDeck = deck => ({ title: deck.title, theme: deck.theme, footer: deck.footer, site: deck.site, slides: deck.slides.map(s => ({ ...s, data: resolveData(deck, s.data, true) })) });

  function readImage(file, allowSvg) {
    return new Promise((res, rej) => {
      if (!file || !/^image\//.test(file.type)) return rej(new Error('Lütfen bir görsel dosyası seçin.'));
      if (file.type === 'image/svg+xml') {
        const r = new FileReader();
        r.onload = () => {
          let svg = String(r.result).replace(/<\?xml[^>]*>/g, '').replace(/<!DOCTYPE[^>]*>/gi, '').replace(/<script[\s\S]*?<\/script>/gi, '').replace(/\son\w+="[^"]*"/gi, '').trim();
          if (allowSvg && svg.startsWith('<svg')) res(svg);
          else res('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg));
        };
        r.onerror = rej; r.readAsText(file); return;
      }
      const r = new FileReader();
      r.onload = () => {
        const url = String(r.result), im = new Image();
        im.onload = () => {
          const max = 2400, big = Math.max(im.naturalWidth, im.naturalHeight);
          const keepPng = file.type === 'image/png' && file.size < 1.5e6;
          if (big <= max && (file.size < 1.2e6 || keepPng) && /jpeg|png|gif/.test(file.type)) return res(url);
          const k = Math.min(1, max / big), c = document.createElement('canvas');
          c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
          const g = c.getContext('2d'); g.drawImage(im, 0, 0, c.width, c.height);
          res(keepPng ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', .86));
        };
        im.onerror = () => rej(new Error('Görsel okunamadı.'));
        im.src = url;
      };
      r.onerror = rej; r.readAsDataURL(file);
    });
  }

  /* ---------------- Yardımcılar ---------------- */
  const getPath = (o, p) => p.split('.').reduce((a, k) => a == null ? a : a[k], o);
  const setPath = (o, p, v) => { const ks = p.split('.'), last = ks.pop(); const t = ks.reduce((a, k) => a[k], o); t[last] = v; };
  let toastT;
  function toast(msg, o = {}) {
    const t = $('#toast'); t.innerHTML = (o.spin ? '<span class="spin"></span>' : '') + '<span>' + esc(msg) + '</span>'; t.hidden = false;
    clearTimeout(toastT); if (!o.stay) toastT = setTimeout(() => t.hidden = true, o.ms || 2600);
  }
  const download = (name, blob) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
  const fileName = (t, ext) => ((t || 'sunum').replace(/[\\/:*?"<>|]+/g, '').trim() || 'sunum') + ext;
  const fmtDate = ts => { const d = new Date(ts), now = new Date(); const t = d.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }); return d.toDateString() === now.toDateString() ? 'Bugün ' + t : d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' }) + ' ' + t; };

  // Ölçeklenen küçük önizlemeler
  const ro = new ResizeObserver(es => es.forEach(e => { const m = e.target.querySelector(':scope > .mini'); if (m) m.style.transform = 'scale(' + (e.contentRect.width / 1920) + ')'; }));
  function mini(container, deck, slide, i, theme) {
    const t = THEME(theme || deck.theme);
    const html = S.LAYOUTS[slide.layout].render(resolveData(deck, slide.data), S.ctx(deck, slide, i));
    container.innerHTML = '<div class="mini deck static" style="' + themeVars(t) + '">' + html + '</div>';
    const w = container.clientWidth; if (w) container.firstChild.style.transform = 'scale(' + (w / 1920) + ')';
    ro.observe(container);
  }

  /* ================= ANA SAYFA ================= */
  async function showHome() {
    P = null; history.replaceState(null, '', location.pathname);
    $('#editor').hidden = true; $('#home').hidden = false; document.title = 'Sasonsa · Sunum stüdyosu';
    // Şablonlar
    const tg = $('#tplGrid'); tg.innerHTML = '';
    THEMES.forEach(t => {
      const starter = S.samples.starter(t.id);
      const el = h('<button class="tpl"><div class="pv"></div><div class="meta"><div><h3>' + esc(t.name) + '</h3><p>' + esc(t.desc) + '</p></div><span class="go">Başla →</span></div></button>');
      tg.appendChild(el);
      const pi = t.starter === 'premium' ? 0 : 2;
      mini($('.pv', el), starter, starter.slides[pi], pi);
      el.onclick = () => createProject(S.samples.starter(t.id));
    });
    // Hazır sunumlar
    const sg = $('#sampleGrid'); sg.innerHTML = '';
    const ank = S.samples.ankadx();
    const se = h('<button class="tpl"><div class="pv"></div><div class="meta"><div><span class="badge-s">Anka Lacivert · 14 slayt</span><h3>' + esc(ank.title) + '</h3><p>Kurumsal tanıtım, sektörel çözümler, ürünler, paket, destek ve iletişim.</p></div><span class="go">Aç →</span></div></button>');
    sg.appendChild(se); mini($('.pv', se), ank, ank.slides[0], 0);
    se.onclick = () => createProject(S.samples.ankadx());
    const ap = S.samples.ankadxPremium();
    const sp = h('<button class="tpl"><div class="pv"></div><div class="meta"><div><span class="badge-s">Premium Kurumsal · ' + ap.slides.length + ' slayt</span><h3>' + esc(ap.title) + '</h3><p>Her slaytta tasarım seçenekleri ve kart stilleriyle Premium şablon örneği.</p></div><span class="go">Aç →</span></div></button>');
    sg.appendChild(sp); mini($('.pv', sp), ap, ap.slides[0], 0);
    sp.onclick = () => createProject(S.samples.ankadxPremium());
    // Projeler
    const list = (await DB.all()).sort((a, b) => b.updated - a.updated);
    const pg = $('#projGrid'); pg.innerHTML = '';
    if (!list.length) pg.innerHTML = '<div class="empty">Henüz proje yok. Yukarıdan bir şablon seçerek başlayın.</div>';
    list.forEach(p => {
      const el = h('<div class="proj"><div class="pv" title="Aç"></div><div class="meta"><div><h3>' + esc(p.title) + '</h3><small>' + esc(THEME(p.theme).name) + ' · ' + p.deck.slides.length + ' slayt · ' + fmtDate(p.updated) + '</small></div>' +
        '<button class="icon-btn" data-a="dup" title="Çoğalt">' + SVG.copy + '</button><button class="icon-btn" data-a="del" title="Sil">' + SVG.del + '</button></div></div>');
      $$('.icon-btn svg', el).forEach(s => { s.style.cssText = 'width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round'; });
      pg.appendChild(el);
      if (p.deck.slides[0]) mini($('.pv', el), p.deck, p.deck.slides[0], 0);
      $('.pv', el).onclick = () => openProject(p.id);
      $('[data-a=dup]', el).onclick = async () => { const c = clone(p); c.id = S.uid(); c.title = p.title + ' (kopya)'; c.deck.title = c.title; c.updated = Date.now(); await DB.put(c); showHome(); };
      $('[data-a=del]', el).onclick = async () => { if (confirm('“' + p.title + '” silinsin mi? Bu işlem geri alınamaz.')) { await DB.del(p.id); showHome(); } };
    });
  }

  async function createProject(deck) {
    internalize(deck);
    const p = { id: S.uid(), title: deck.title, theme: deck.theme, updated: Date.now(), deck };
    await DB.put(p);
    openProject(p.id, p);
  }

  $('#importFile').onchange = async e => {
    const f = e.target.files[0]; e.target.value = '';
    if (!f) return;
    try {
      const j = JSON.parse(await f.text()), deck = j.deck || j;
      if (!Array.isArray(deck.slides)) throw new Error('Geçerli bir Sasonsa proje dosyası değil.');
      deck.slides = deck.slides.filter(s => S.LAYOUTS[s.layout]).map(s => ({ id: s.id || S.uid(), layout: s.layout, data: Object.assign(clone(S.LAYOUTS[s.layout].defaults), s.data) }));
      deck.theme = THEME(deck.theme).id; deck.title = deck.title || f.name.replace(/\.[^.]+$/, '');
      await createProject(deck);
      toast('Proje içe aktarıldı.');
    } catch (err) { toast('Açılamadı: ' + err.message, { ms: 4000 }); }
  };

  /* ================= DÜZENLEYİCİ ================= */
  let P = null, cur = 0, hist = [], hix = -1, saveT, openItems = new Set();
  const deck = () => P.deck, slide = () => P.deck.slides[cur];
  const snap = () => JSON.stringify({ title: P.deck.title, theme: P.deck.theme, footer: P.deck.footer, site: P.deck.site, slides: P.deck.slides });

  async function openProject(id, given) {
    const p = given || await DB.get(id);
    if (!p) return showHome();
    P = p; pruneAssets(P.deck);
    cur = 0;
    hist = [snap()]; hix = 0; openItems = new Set();
    history.replaceState(null, '', '#/p/' + p.id);
    $('#home').hidden = true; $('#editor').hidden = false;
    $('#deckTitle').value = P.deck.title;
    renderAll();
    setSave('ok');
  }

  function renderAll() { renderThemePick(); renderThumbs(); renderCanvas(); renderPanels(); updateUndo(); document.title = P.deck.title + ' · Sasonsa'; }

  // Kayıt ve geçmiş
  function setSave(s) { const el = $('#saveState'); el.className = 'save-state' + (s === 'ok' ? ' ok' : ''); el.textContent = s === 'ok' ? 'Kaydedildi' : s === 'err' ? 'Kaydedilemedi' : 'Kaydediliyor…'; }
  function save(now) {
    setSave('busy'); clearTimeout(saveT);
    const go = async () => { if (!P) return; P.title = P.deck.title; P.theme = P.deck.theme; P.updated = Date.now(); try { await DB.put(P); setSave('ok'); } catch (e) { setSave('err'); toast('Kaydedilemedi: tarayıcı depolama alanı dolu olabilir.', { ms: 5000 }); } };
    if (now) return go(); saveT = setTimeout(go, 500);
  }
  function commit() {
    const s = snap();
    if (s !== hist[hix]) { hist = hist.slice(0, hix + 1); hist.push(s); if (hist.length > 120) hist.shift(); hix = hist.length - 1; }
    updateUndo(); save();
  }
  function restore(s) {
    const o = JSON.parse(s); Object.assign(P.deck, o);
    cur = Math.min(cur, P.deck.slides.length - 1); $('#deckTitle').value = P.deck.title; renderAll(); save();
  }
  const undo = () => { if (hix > 0) restore(hist[--hix]); };
  const redo = () => { if (hix < hist.length - 1) restore(hist[++hix]); };
  function updateUndo() { $('#bUndo').disabled = hix <= 0; $('#bRedo').disabled = hix >= hist.length - 1; }

  // Şablon seçici (üst çubuk)
  function renderThemePick() {
    const w = $('#themePick'); w.innerHTML = '';
    THEMES.forEach(t => {
      const b = h('<button title="Şablon: ' + esc(t.name) + '" style="background:' + t.vars['--bg'] + ';--a:' + t.vars['--accent'] + '"></button>');
      b.classList.toggle('on', t.id === P.deck.theme);
      b.onclick = () => setTheme(t.id);
      w.appendChild(b);
    });
  }
  function setTheme(id) { if (P.deck.theme === id) return; P.deck.theme = id; commit(); renderAll(); toast('Şablon: ' + THEME(id).name); }

  // Küçük resimler
  function renderThumbs() {
    const w = $('#thumbs'); w.innerHTML = '';
    P.deck.slides.forEach((s, i) => {
      const el = h('<div class="th" draggable="true"><span class="n">' + (i + 1) + '</span><div class="box"></div><div class="acts">' +
        '<button data-a="dup" title="Çoğalt">' + SVG.copy + '</button>' + (P.deck.slides.length > 1 ? '<button data-a="del" title="Sil">' + SVG.del + '</button>' : '') + '</div></div>');
      el.classList.toggle('on', i === cur);
      w.appendChild(el);
      mini($('.box', el), P.deck, s, i);
      $('.box', el).onclick = () => select(i);
      $('[data-a=dup]', el).onclick = e => { e.stopPropagation(); duplicateSlide(i); };
      const del = $('[data-a=del]', el); if (del) del.onclick = e => { e.stopPropagation(); deleteSlide(i); };
      // Sürükle-bırak sıralama
      el.addEventListener('dragstart', e => { e.dataTransfer.setData('text/x-slide', String(i)); e.dataTransfer.effectAllowed = 'move'; el.classList.add('drag'); });
      el.addEventListener('dragend', () => { el.classList.remove('drag'); $$('.th', w).forEach(t => t.classList.remove('drop-before', 'drop-after')); });
      el.addEventListener('dragover', e => {
        if (![...e.dataTransfer.types].includes('text/x-slide')) return;
        e.preventDefault(); const r = el.getBoundingClientRect(), before = e.clientY < r.top + r.height / 2;
        $$('.th', w).forEach(t => t.classList.remove('drop-before', 'drop-after')); el.classList.add(before ? 'drop-before' : 'drop-after');
      });
      el.addEventListener('drop', e => {
        const from = +e.dataTransfer.getData('text/x-slide'); if (Number.isNaN(from)) return;
        e.preventDefault(); const r = el.getBoundingClientRect(); let to = i + (e.clientY < r.top + r.height / 2 ? 0 : 1);
        if (from < to) to--; if (from === to) return renderThumbs();
        const [m] = P.deck.slides.splice(from, 1); P.deck.slides.splice(to, 0, m); cur = to; commit(); renderAll();
      });
    });
    const on = w.children[cur]; if (on) on.scrollIntoView({ block: 'nearest' });
    $('#slidePos').textContent = (cur + 1) + ' / ' + P.deck.slides.length;
  }
  const thumbT = new Map();
  function updateThumb(i, delay = 250) {
    clearTimeout(thumbT.get(i));
    thumbT.set(i, setTimeout(() => { const b = $$('#thumbs .th')[i]; if (b) mini($('.box', b), P.deck, P.deck.slides[i], i); }, delay));
  }

  function select(i) {
    if (document.activeElement && document.activeElement.isContentEditable) document.activeElement.blur();
    cur = Math.max(0, Math.min(P.deck.slides.length - 1, i)); mvSel = null;
    $$('#thumbs .th').forEach((t, j) => t.classList.toggle('on', j === cur));
    const on = $$('#thumbs .th')[cur]; if (on) on.scrollIntoView({ block: 'nearest' });
    $('#slidePos').textContent = (cur + 1) + ' / ' + P.deck.slides.length;
    renderCanvas(); renderSlidePanel();
  }
  function duplicateSlide(i) { const c = clone(P.deck.slides[i]); c.id = S.uid(); P.deck.slides.splice(i + 1, 0, c); cur = i + 1; commit(); renderAll(); }
  function deleteSlide(i) { if (P.deck.slides.length < 2) return; P.deck.slides.splice(i, 1); cur = Math.min(cur, P.deck.slides.length - 1); commit(); renderAll(); toast('Slayt silindi · Ctrl+Z ile geri alın'); }

  /* ---------- Tuval ---------- */
  const frame = $('#canvasFrame'), stage = $('#canvasStage');
  function renderCanvas() {
    if (!P) return;
    const t = THEME(P.deck.theme), s = slide();
    const html = S.LAYOUTS[s.layout].render(resolveData(P.deck, s.data), S.ctx(P.deck, s, cur));
    frame.innerHTML = '<div class="deck static" style="' + themeVars(t) + ';position:relative;width:1920px;height:1080px">' + html + '</div>';
    $$('[data-k]', frame).forEach(el => { el.contentEditable = 'true'; el.spellcheck = true; });
    fitCanvas();
    mvHover = null; if (mvSel) requestAnimationFrame(mvRefresh);
  }
  function fitCanvas() {
    const r = stage.getBoundingClientRect();
    const k = Math.max(.1, Math.min((r.width - 56) / 1920, (r.height - 24) / 1080));
    frame.style.transform = 'translate(-50%, -50%) scale(' + k + ')';
    frame.style.setProperty('--z', 1 / k);
  }
  new ResizeObserver(fitCanvas).observe(stage);
  let canvasRAF;
  const renderCanvasSoon = () => { cancelAnimationFrame(canvasRAF); canvasRAF = requestAnimationFrame(renderCanvas); };

  // contenteditable → *vurgu* metni
  function fromEditable(el) {
    let out = '';
    const visit = (n, top) => {
      if (n.nodeType === 3) { out += n.nodeValue; return; }
      if (n.nodeType !== 1) return;
      const tag = n.tagName;
      if (tag === 'BR') { out += '\n'; return; }
      if ((tag === 'DIV' || tag === 'P') && !top && out && !out.endsWith('\n')) out += '\n';
      const em = /^(EM|I|B|STRONG)$/.test(tag);
      if (em) out += '*';
      n.childNodes.forEach(c => visit(c, false));
      if (em) out += '*';
    };
    el.childNodes.forEach(c => visit(c, false));
    return out.replace(/\u00a0/g, ' ').replace(/\*\*/g, '').replace(/\n+$/, '');
  }
  let editStart = null;
  frame.addEventListener('focusin', e => { const el = e.target.closest('[data-k]'); if (el) editStart = snap(); });
  frame.addEventListener('focusout', e => { const el = e.target.closest('[data-k]'); if (el && editStart !== null) { editStart = null; commit(); updateThumb(cur, 0); } });
  frame.addEventListener('input', e => {
    const el = e.target.closest('[data-k]'); if (!el) return;
    const k = el.dataset.k, v = fromEditable(el);
    try { setPath(slide().data, k, v); } catch (err) { return; }
    const big = el.parentElement && el.parentElement.classList.contains('big') && el.nextElementSibling; if (big) big.textContent = v;
    const inp = $('#panelSlide [data-path="' + k + '"]'); if (inp && inp !== document.activeElement) inp.value = v;
    if (k === 'title' || k === 'h1') { const li = $('#panelSlide'); li; }
    updateThumb(cur); save();
  });
  frame.addEventListener('keydown', e => {
    const el = e.target.closest('[data-k]'); if (!el) return;
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); el.blur(); }
    else if (e.key === 'Enter' && e.shiftKey) { e.preventDefault(); document.execCommand('insertLineBreak'); }
    else if (e.key === 'Escape') { el.blur(); }
    else if ((e.ctrlKey || e.metaKey) && (e.key === 'e' || e.key === 'E' || e.key === 'b' || e.key === 'B')) { e.preventDefault(); toggleEm(el); }
    else if ((e.ctrlKey || e.metaKey) && (e.key === 'i' || e.key === 'u')) e.preventDefault();
  });
  frame.addEventListener('paste', e => {
    if (!e.target.closest('[data-k]')) return;
    e.preventDefault(); const t = (e.clipboardData || window.clipboardData).getData('text/plain');
    document.execCommand('insertText', false, t.replace(/\r/g, ''));
  });
  function toggleEm(el) {
    const sel = getSelection(); if (!sel.rangeCount) return;
    const r = sel.getRangeAt(0); if (!el.contains(r.commonAncestorContainer)) return;
    const inEm = (r.commonAncestorContainer.nodeType === 1 ? r.commonAncestorContainer : r.commonAncestorContainer.parentElement).closest('em');
    if (inEm && el.contains(inEm)) { const p = inEm.parentNode; while (inEm.firstChild) p.insertBefore(inEm.firstChild, inEm); p.removeChild(inEm); }
    else { if (r.collapsed) return; const em = document.createElement('em'); em.appendChild(r.extractContents()); r.insertNode(em); sel.removeAllRanges(); const nr = document.createRange(); nr.selectNodeContents(em); sel.addRange(nr); }
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }

  // Görsel ve ikon tıklamaları
  const imgTarget = t => {
    if (t.closest('[data-k]')) return null;
    const d = t.closest('[data-img]'); if (d) return d;
    const box = t.closest('.media, .side, .bg'); return box ? box.querySelector(':scope > [data-img]') : null;
  };
  frame.addEventListener('click', e => {
    const a = e.target.closest('a'); if (a) e.preventDefault();
    const ic = e.target.closest('[data-icon]');
    if (ic) { openIconPop(e.clientX, e.clientY, getPath(slide().data, ic.dataset.icon), name => { setPath(slide().data, ic.dataset.icon, name); commit(); renderCanvas(); renderSlidePanel(); updateThumb(cur, 0); }); return; }
    const im = imgTarget(e.target);
    if (im) pickImage(im.dataset.img);
  });
  frame.addEventListener('dragover', e => {
    if (![...e.dataTransfer.types].includes('Files')) return;
    e.preventDefault();
    const t = imgTarget(document.elementFromPoint(e.clientX, e.clientY) || frame);
    $$('.drop-target', frame).forEach(x => x !== t && x.classList.remove('drop-target'));
    if (t) { t.classList.add('drop-target'); e.dataTransfer.dropEffect = 'copy'; } else e.dataTransfer.dropEffect = 'none';
  });
  frame.addEventListener('dragleave', e => { if (!frame.contains(e.relatedTarget)) $$('.drop-target', frame).forEach(x => x.classList.remove('drop-target')); });
  frame.addEventListener('drop', e => {
    e.preventDefault(); const t = $('.drop-target', frame); $$('.drop-target', frame).forEach(x => x.classList.remove('drop-target'));
    const f = e.dataTransfer.files[0]; if (t && f) setImage(t.dataset.img, f);
  });

  /* ---------- Sürükle-bırak konumlandırma ----------
     Fare bir öğenin üzerine gelince kesik çerçeve ve köşede tutamak çıkar. Tutamak sürüklenince öğe kayar;
     diğer öğelerin kenar ve ortalarına, slaydın kenar ve ortasına yaklaşınca yapışır ve hizalama çizgisi gösterilir.
     Alt basılıyken yapışma kapanır, Shift yatay/dikey eksene kilitler. Çift tıklama öğeyi eski yerine döndürür. */
  const MV = S.move;
  let mvHover = null, mvSel = null, mvDrag = null, mvNudgeT = 0;
  const mvSec = () => $('.deck > .slide', frame);
  const mvK = () => frame.getBoundingClientRect().width / 1920 || 1;
  function mvLayer() {
    let l = $('.mv-layer', frame);
    if (!l) {
      l = h('<div class="mv-layer"><div class="mv-box"></div><div class="mv-guides"></div><div class="mv-tip"></div><button class="mv-handle" title="Sürükleyerek taşıyın · Çift tıklayınca eski yerine döner">' + SVG.move + '</button></div>');
      $('.deck', frame).appendChild(l);
      const hd = $('.mv-handle', l);
      hd.addEventListener('mousedown', mvStart);
      hd.addEventListener('dblclick', e => { e.preventDefault(); if (mvHover) mvReset(mvHover); });
    }
    return l;
  }
  function mvRel(el) {
    const D = $('.deck', frame).getBoundingClientRect(), r = el.getBoundingClientRect(), k = mvK();
    return { x: (r.left - D.left) / k, y: (r.top - D.top) / k, w: r.width / k, h: r.height / k };
  }
  function mvShow(el, sel) {
    const l = mvLayer(), b = $('.mv-box', l), hd = $('.mv-handle', l);
    if (!el) { b.hidden = hd.hidden = true; return; }
    const r = mvRel(el), z = 1 / mvK(), pad = 6 * z, hs = 30 * z;
    Object.assign(b.style, { left: r.x - pad + 'px', top: r.y - pad + 'px', width: r.w + pad * 2 + 'px', height: r.h + pad * 2 + 'px' });
    b.classList.toggle('sel', !!sel); b.hidden = false;
    Object.assign(hd.style, { left: Math.max(0, r.x - pad - hs / 2) + 'px', top: Math.max(0, r.y - pad - hs / 2) + 'px' });
    hd.hidden = false;
  }
  const mvSelEl = () => { const sec = mvSec(); return mvSel && sec ? MV.find(sec, mvSel) : null; };
  function mvRefresh() { const el = mvSelEl(); if (!el) mvSel = null; mvHover = el; mvShow(el, true); }
  frame.addEventListener('mousemove', e => {
    if (mvDrag || !P) return;
    if (e.target.closest('.mv-layer')) return;
    const sec = mvSec(); if (!sec) return;
    const el = MV.pick(e.target, sec);
    if (el === mvHover) return;
    if (!el) { const s = mvSelEl(); mvHover = s; mvShow(s, true); return; }
    mvHover = el; mvShow(el, mvSel && MV.idOf(el, sec) === mvSel);
  });
  frame.addEventListener('mouseleave', e => { if (!mvDrag && !(e.relatedTarget && frame.contains(e.relatedTarget))) mvRefresh(); });
  frame.addEventListener('mousedown', e => { if (!e.target.closest('.mv-handle') && mvSel) { mvSel = null; mvShow(null); mvHover = null; } });

  function mvTargets(sec, el) {
    const xs = [], ys = [], add = (r, slide) => {
      xs.push({ v: r.x, r, slide }, { v: r.x + r.w / 2, r, slide }, { v: r.x + r.w, r, slide });
      ys.push({ v: r.y, r, slide }, { v: r.y + r.h / 2, r, slide }, { v: r.y + r.h, r, slide });
    };
    add({ x: 0, y: 0, w: 1920, h: 1080 }, true);
    MV.units(sec).forEach(u => {
      if (u === el || u.contains(el) || el.contains(u)) return;
      const r = mvRel(u); if (r.w < 2 || r.h < 2) return;
      add(r, false);
    });
    return { xs, ys };
  }
  function mvStart(e) {
    if (e.button !== 0 || !mvHover) return;
    e.preventDefault(); e.stopPropagation();
    if (document.activeElement && document.activeElement.isContentEditable) document.activeElement.blur();
    const sec = mvSec(), el = mvHover, id = MV.idOf(el, sec), o = ((slide().pos || {})[id] || [0, 0]).map(Number);
    mvSel = id;
    mvDrag = { el, id, o, mx: e.clientX, my: e.clientY, r0: mvRel(el), t: mvTargets(sec, el), moved: false, d: o.slice() };
    frame.classList.add('mv-dragging'); mvShow(el, true);
    addEventListener('mousemove', mvMove); addEventListener('mouseup', mvEnd);
  }
  function mvSnap(vals, targets, th) {
    let best = null;
    vals.forEach(v => targets.forEach(t => { const d = t.v - v; if (Math.abs(d) <= th && (!best || Math.abs(d) < Math.abs(best))) best = d; }));
    return best || 0;
  }
  function mvGuides(r, t) {
    const g = $('.mv-guides', mvLayer()); g.innerHTML = '';
    const z = 1 / mvK(), line = (x, y, w, h) => { const i = document.createElement('i'); Object.assign(i.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' }); g.appendChild(i); };
    const ex = [r.x, r.x + r.w / 2, r.x + r.w], ey = [r.y, r.y + r.h / 2, r.y + r.h];
    ex.forEach(x => {
      const hit = t.xs.filter(q => Math.abs(q.v - x) < .5); if (!hit.length) return;
      let a = r.y, b = r.y + r.h;
      hit.forEach(q => { if (q.slide) { a = 0; b = 1080; } else { a = Math.min(a, q.r.y); b = Math.max(b, q.r.y + q.r.h); } });
      line(x - z, a, 2 * z, b - a);
    });
    ey.forEach(y => {
      const hit = t.ys.filter(q => Math.abs(q.v - y) < .5); if (!hit.length) return;
      let a = r.x, b = r.x + r.w;
      hit.forEach(q => { if (q.slide) { a = 0; b = 1920; } else { a = Math.min(a, q.r.x); b = Math.max(b, q.r.x + q.r.w); } });
      line(a, y - z, b - a, 2 * z);
    });
  }
  function mvMove(e) {
    const m = mvDrag; if (!m) return;
    const k = mvK();
    let dx = (e.clientX - m.mx) / k, dy = (e.clientY - m.my) / k;
    if (!m.moved && Math.abs(dx) + Math.abs(dy) < 3 / k) return;
    m.moved = true;
    if (e.shiftKey) { if (Math.abs(dx) > Math.abs(dy)) dy = 0; else dx = 0; }
    const r = { ...m.r0, x: m.r0.x + dx, y: m.r0.y + dy };
    if (!e.altKey) {
      const th = 7 / k;
      const sx = e.shiftKey && dx === 0 ? 0 : mvSnap([r.x, r.x + r.w / 2, r.x + r.w], m.t.xs, th);
      const sy = e.shiftKey && dy === 0 ? 0 : mvSnap([r.y, r.y + r.h / 2, r.y + r.h], m.t.ys, th);
      dx += sx; dy += sy; r.x += sx; r.y += sy;
    }
    m.d = [Math.round(m.o[0] + dx), Math.round(m.o[1] + dy)];
    m.el.style.translate = m.d[0] + 'px ' + m.d[1] + 'px';
    if (e.altKey) $('.mv-guides', mvLayer()).innerHTML = ''; else mvGuides(r, m.t);
    mvShow(m.el, true);
    const tip = $('.mv-tip', mvLayer()), z = 1 / k;
    tip.textContent = 'x ' + Math.round(r.x) + '  y ' + Math.round(r.y);
    Object.assign(tip.style, { left: r.x + 'px', top: r.y + r.h + 12 * z + 'px', display: 'block' });
  }
  function mvSave(id, d) {
    const s = slide(); s.pos = s.pos || {};
    if (!d[0] && !d[1]) delete s.pos[id]; else s.pos[id] = d;
    if (!MV.has(s.pos)) delete s.pos;
  }
  function mvEnd() {
    removeEventListener('mousemove', mvMove); removeEventListener('mouseup', mvEnd);
    const m = mvDrag; mvDrag = null; frame.classList.remove('mv-dragging');
    const l = mvLayer(); $('.mv-guides', l).innerHTML = ''; $('.mv-tip', l).style.display = 'none';
    if (!m) return;
    if (m.moved) { mvSave(m.id, m.d); commit(); updateThumb(cur, 0); renderSlidePanel(); }
    mvShow(m.el, true);
  }
  function mvReset(el) {
    const sec = mvSec(), id = MV.idOf(el, sec), s = slide();
    if (!s.pos || !s.pos[id]) return;
    mvSave(id, [0, 0]); el.style.translate = ''; commit(); updateThumb(cur, 0); renderSlidePanel(); mvShow(el, mvSel === id);
  }
  function mvNudge(key, big) {
    const el = mvSelEl(); if (!el) { mvSel = null; return false; }
    const st = big ? 10 : 1, o = ((slide().pos || {})[mvSel] || [0, 0]).map(Number);
    const d = { ArrowLeft: [-st, 0], ArrowRight: [st, 0], ArrowUp: [0, -st], ArrowDown: [0, st] }[key];
    const n = [o[0] + d[0], o[1] + d[1]];
    mvSave(mvSel, n); el.style.translate = n[0] + 'px ' + n[1] + 'px'; mvShow(el, true);
    clearTimeout(mvNudgeT); mvNudgeT = setTimeout(() => { commit(); updateThumb(cur, 0); renderSlidePanel(); }, 400);
    return true;
  }

  let imgPath = null;
  function pickImage(path) { imgPath = path; $('#imgFile').value = ''; $('#imgFile').click(); }
  $('#imgFile').onchange = e => { const f = e.target.files[0]; if (f && imgPath) setImage(imgPath, f); };
  async function setImage(path, file) {
    try {
      toast('Görsel ekleniyor…', { spin: true, stay: true });
      const v = await readImage(file, path === 'logo');
      const id = S.uid(); P.deck.assets[id] = v;
      setPath(slide().data, path, 'asset:' + id);
      commit(); renderCanvas(); renderSlidePanel(); updateThumb(cur, 0);
      toast('Görsel eklendi.');
    } catch (err) { toast(err.message || 'Görsel eklenemedi.', { ms: 4000 }); }
  }

  // İkon seçici
  let iconCb = null;
  function openIconPop(x, y, curName, cb) {
    iconCb = cb; const pop = $('#iconPop'), g = $('#iconGrid'); g.innerHTML = '';
    Object.keys(S.ICONS).filter(n => n !== 'ext').forEach(n => {
      const b = h('<button title="' + esc(S.ICON_NAMES[n] || n) + '">' + S.icon(n) + '</button>');
      b.classList.toggle('on', n === curName);
      b.onclick = () => { pop.hidden = true; iconCb && iconCb(n); };
      g.appendChild(b);
    });
    pop.hidden = false;
    const r = pop.getBoundingClientRect();
    pop.style.left = Math.min(innerWidth - r.width - 10, Math.max(10, x - r.width / 2)) + 'px';
    pop.style.top = Math.min(innerHeight - r.height - 10, y + 14) + 'px';
  }
  document.addEventListener('mousedown', e => { const p = $('#iconPop'); if (!p.hidden && !p.contains(e.target) && !e.target.closest('[data-icon], .ico-b')) p.hidden = true; });

  /* ---------- Sağ panel ---------- */
  function renderPanels() { renderSlidePanel(); renderDeckPanel(); }
  $$('.tab').forEach(t => t.onclick = () => {
    $$('.tab').forEach(x => x.classList.toggle('on', x === t));
    $('#panelSlide').hidden = t.dataset.tab !== 'slide'; $('#panelDeck').hidden = t.dataset.tab !== 'deck';
    if (t.dataset.tab === 'deck') renderDeckPanel();
  });

  function renderSlidePanel() {
    const p = $('#panelSlide'), s = slide(), L = S.LAYOUTS[s.layout];
    const keepScroll = p.scrollTop;
    p.innerHTML = '';
    const chip = h('<button class="lay-chip" title="Yerleşimi değiştir"><span><small>Yerleşim</small><b>' + esc(L.name) + '</b></span>' + SVG.swap + '</button>');
    chip.onclick = () => openLayoutModal('change');
    p.appendChild(chip);
    const nMoved = S.move.has(s.pos) ? Object.keys(s.pos).length : 0;
    const mv = h('<div class="mv-note">' + SVG.move + '<span>' + (nMoved ? '<b>' + nMoved + ' öğe taşındı.</b> ' : '') + 'Öğeyi taşımak için üzerine gelin, köşedeki tutamağı sürükleyin. Ok tuşlarıyla ince ayar yapılır.</span>' +
      (nMoved ? '<button class="btn sm ghost">Konumları sıfırla</button>' : '') + '</div>');
    const rb = $('button', mv); if (rb) rb.onclick = () => { delete slide().pos; mvSel = null; commit(); renderCanvas(); updateThumb(cur, 0); renderSlidePanel(); toast('Öğeler yerlerine döndü.'); };
    p.appendChild(mv);
    buildFields(p, L.fields, '', s.data);
    p.scrollTop = keepScroll;
  }

  // Alan değişince: canlı önizleme, kayıt
  const live = () => { renderCanvasSoon(); updateThumb(cur); save(); };

  function buildFields(root, fields, base, data) {
    fields.forEach(f => {
      const path = base + f.k, val = data[f.k];
      if (f.type === 'text' || f.type === 'area') {
        const el = h('<div class="f"><label>' + esc(f.label) + '</label>' + (f.type === 'area' ? '<textarea rows="3"></textarea>' : '<input type="text">') + (f.hint ? '<div class="hint">' + esc(f.hint) + '</div>' : '') + '</div>');
        const inp = $('input, textarea', el); inp.value = val == null ? '' : val; inp.dataset.path = path;
        inp.oninput = () => { setPath(slide().data, path, inp.value); live(); const head = inp.closest('.list-item'); if (head) refreshListHead(head); };
        inp.onchange = () => commit();
        root.appendChild(el);
      } else if (f.type === 'bool') {
        const el = h('<div class="f bool"><label>' + esc(f.label) + '</label><span class="switch"><input type="checkbox"><i></i></span></div>');
        const inp = $('input', el); inp.checked = !!val;
        inp.onchange = () => { setPath(slide().data, path, inp.checked); commit(); renderCanvas(); updateThumb(cur, 0); };
        root.appendChild(el);
      } else if (f.type === 'select') {
        const el = h('<div class="f"><label>' + esc(f.label) + '</label><div class="seg"></div></div>');
        f.options.forEach(([v, lab]) => {
          const b = h('<button>' + esc(lab) + '</button>'); b.classList.toggle('on', String(val) === v);
          b.onclick = () => { setPath(slide().data, path, v); $$('button', b.parentNode).forEach(x => x.classList.toggle('on', x === b)); commit(); renderCanvas(); updateThumb(cur, 0); };
          $('.seg', el).appendChild(b);
        });
        root.appendChild(el);
      } else if (f.type === 'design') {
        // Görsel seçici: her seçenek, bu slaydın o seçenekle hâlini küçük önizleme olarak gösterir
        const el = h('<div class="f"><label>' + esc(f.label) + '</label><div class="design-pick"></div></div>'), g = $('.design-pick', el);
        const cur0 = val == null || val === '' ? f.options[0][0] : String(val);
        f.options.forEach(([v, lab]) => {
          const b = h('<button title="' + esc(lab) + '"><div class="pv"></div><span>' + esc(lab) + '</span></button>'); b.classList.toggle('on', cur0 === v);
          b.onclick = () => {
            setPath(slide().data, path, v); $$('button', g).forEach(x => x.classList.toggle('on', x === b));
            const s1 = slide(), moved = path === 'v' && S.move.has(s1.pos); if (path === 'v') delete s1.pos;
            commit(); renderCanvas(); updateThumb(cur, 0);
            if (moved) { renderSlidePanel(); toast('Tasarım değişti; taşınan öğeler yerlerine döndü · Ctrl+Z ile geri alın'); }
          };
          g.appendChild(b);
          const s0 = slide(), preview = { ...s0, pos: path === 'v' ? null : s0.pos, data: Object.assign(clone(s0.data), { [f.k]: v }) };
          requestAnimationFrame(() => mini($('.pv', b), P.deck, preview, cur));
        });
        root.appendChild(el);
      } else if (f.type === 'image') {
        const el = h('<div class="f"><label>' + esc(f.label) + '</label><div class="imgf"><div class="th-img"></div><div class="acts"><button class="btn sm">' + (val ? 'Değiştir' : 'Görsel seç') + '</button>' + (val ? '<button class="btn sm ghost danger">Kaldır</button>' : '') + '</div></div>' + (f.hint ? '<div class="hint">' + esc(f.hint) + '</div>' : '') + '</div>');
        const th = $('.th-img', el), r = val ? resolveData(P.deck, { v: val }).v : '';
        if (r && r.startsWith('<svg')) th.innerHTML = r; else if (r) th.style.backgroundImage = 'url("' + r + '")'; else th.textContent = 'Yok';
        const [bSet, bDel] = $$('button', el);
        bSet.onclick = () => pickImage(path);
        if (bDel) bDel.onclick = () => { setPath(slide().data, path, ''); commit(); renderCanvas(); renderSlidePanel(); updateThumb(cur, 0); };
        root.appendChild(el);
      } else if (f.type === 'icon') {
        const el = h('<div class="f"><label>' + esc(f.label) + '</label><div class="icof"><button class="ico-b">' + S.icon(val) + '</button><span>' + esc(S.ICON_NAMES[val] || val || '') + ' · değiştirmek için tıklayın</span></div></div>');
        $('.ico-b', el).onclick = e => { const r = e.currentTarget.getBoundingClientRect(); openIconPop(r.left + r.width / 2, r.bottom, val, n => { setPath(slide().data, path, n); commit(); renderCanvas(); renderSlidePanel(); updateThumb(cur, 0); }); };
        root.appendChild(el);
      } else if (f.type === 'list') {
        const arr = Array.isArray(val) ? val : (setPath(slide().data, path, []), getPath(slide().data, path));
        const el = h('<div class="f"><label>' + esc(f.label) + ' <span style="color:var(--u-faint);font-weight:500">(' + arr.length + ')</span></label><div class="list"></div></div>');
        const list = $('.list', el);
        arr.forEach((item, i) => {
          const ip = path + '.' + i;
          const li = h('<div class="list-item" data-path="' + ip + '"><div class="li-head"><span class="ix">' + (i + 1) + '</span><b></b>' +
            '<button data-a="up" title="Yukarı">' + SVG.up + '</button><button data-a="down" title="Aşağı">' + SVG.down + '</button><button data-a="dup" title="Çoğalt">' + SVG.copy + '</button><button data-a="del" title="Sil">' + SVG.del + '</button></div><div class="li-body"></div></div>');
          li._item = () => getPath(slide().data, ip); li._fields = f.item;
          refreshListHead(li);
          const body = $('.li-body', li), open = openItems.has(ip);
          body.hidden = !open;
          if (open) buildFields(body, f.item, ip + '.', item);
          $('.li-head', li).onclick = e => {
            const act = e.target.closest('button'); const a = getPath(slide().data, path);
            if (act) {
              e.stopPropagation(); const k = act.dataset.a;
              if (k === 'up' && i > 0) [a[i - 1], a[i]] = [a[i], a[i - 1]];
              else if (k === 'down' && i < a.length - 1) [a[i + 1], a[i]] = [a[i], a[i + 1]];
              else if (k === 'dup') { if (f.max && a.length >= f.max) return toast('En fazla ' + f.max + ' öğe eklenebilir.'); a.splice(i + 1, 0, clone(a[i])); }
              else if (k === 'del') a.splice(i, 1);
              else return;
              openItems.clear(); commit(); renderCanvas(); renderSlidePanel(); updateThumb(cur, 0); return;
            }
            if (openItems.has(ip)) openItems.delete(ip); else openItems.add(ip);
            body.hidden = !openItems.has(ip);
            if (!body.hidden && !body.children.length) buildFields(body, f.item, ip + '.', getPath(slide().data, ip));
          };
          list.appendChild(li);
        });
        const full = f.max && arr.length >= f.max;
        const add = h('<button class="list-add"' + (full ? ' disabled style="opacity:.4;cursor:default"' : '') + '>+ ' + (full ? 'En fazla ' + f.max : 'Ekle') + '</button>');
        add.onclick = () => { if (full) return; const a = getPath(slide().data, path); a.push(clone(f.add)); openItems.add(path + '.' + (a.length - 1)); commit(); renderCanvas(); renderSlidePanel(); updateThumb(cur, 0); };
        list.appendChild(add);
        root.appendChild(el);
      }
    });
  }
  function refreshListHead(li) {
    if (!li._item) return;
    const it = li._item() || {}, tf = (li._fields || []).find(x => x.type === 'text' || x.type === 'area');
    let label = tf ? S.plain(it[tf.k]) : '';
    if (!label) { const imf = (li._fields || []).find(x => x.type === 'image'); label = imf ? (it[imf.k] ? 'Görsel' : 'Görsel yok') : 'Öğe'; }
    $('.li-head b', li).textContent = label || '—';
  }

  function renderDeckPanel() {
    const p = $('#panelDeck'); p.innerHTML = '';
    const f1 = h('<div class="f"><label>Sunum adı</label><input type="text"></div>'), i1 = $('input', f1); i1.value = P.deck.title;
    i1.oninput = () => { P.deck.title = i1.value; $('#deckTitle').value = i1.value; document.title = i1.value + ' · Sasonsa'; save(); }; i1.onchange = commit;
    const f2 = h('<div class="f"><label>Alt bilgi</label><input type="text"><div class="hint">Kapak dışındaki slaytların altında görünür; Premium slaytlarda sol üstte marka olarak yer alır. “ / ” vurgu rengiyle gösterilir. Boş bırakılırsa gizlenir.</div></div>'), i2 = $('input', f2); i2.value = P.deck.footer || '';
    i2.oninput = () => { P.deck.footer = i2.value; live(); P.deck.slides.forEach((_, i) => updateThumb(i, 400)); }; i2.onchange = commit;
    const f3 = h('<div class="f"><label>Web adresi</label><input type="text" placeholder="ornek.com"><div class="hint">Premium slaytların sol altında görünür.</div></div>'), i3 = $('input', f3); i3.value = P.deck.site || '';
    i3.oninput = () => { P.deck.site = i3.value; live(); P.deck.slides.forEach((_, i) => updateThumb(i, 400)); }; i3.onchange = commit;
    p.append(f1, f2, f3);
    p.appendChild(h('<div class="p-sec">Şablon</div>'));
    const g = h('<div class="deck-themes"></div>'); p.appendChild(g);
    THEMES.forEach(t => {
      const b = h('<button><div class="pv"></div><span>' + esc(t.name) + '</span></button>'); b.classList.toggle('on', t.id === P.deck.theme);
      g.appendChild(b); mini($('.pv', b), P.deck, slide(), cur, t.id);
      b.onclick = () => setTheme(t.id);
    });
    const imgs = Object.keys(P.deck.assets || {}).length;
    const words = P.deck.slides.reduce((n, s) => { let c = 0; walk(clone(s.data), v => { if (typeof v === 'string' && !v.startsWith('asset:') && !v.startsWith('http')) c += v.split(/\s+/).filter(Boolean).length; return v; }); return n + c; }, 0);
    p.appendChild(h('<div class="p-sec">Özet</div>'));
    p.appendChild(h('<div class="stats"><div><b>' + P.deck.slides.length + '</b><small>slayt</small></div><div><b>' + imgs + '</b><small>görsel</small></div><div><b>' + words + '</b><small>kelime</small></div><div><b>~' + Math.max(1, Math.round(P.deck.slides.length * 1.2)) + ' dk</b><small>sunum süresi</small></div></div>'));
    p.appendChild(h('<div class="p-sec">Proje</div>'));
    const acts = h('<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sm">Projeyi çoğalt</button><button class="btn sm ghost danger">Projeyi sil</button></div>');
    const [bd, bx] = $$('button', acts);
    bd.onclick = async () => { const c = clone(P); c.id = S.uid(); c.deck.title = c.title = P.deck.title + ' (kopya)'; c.updated = Date.now(); await DB.put(c); openProject(c.id); toast('Kopya oluşturuldu.'); };
    bx.onclick = async () => { if (confirm('“' + P.deck.title + '” silinsin mi? Bu işlem geri alınamaz.')) { await DB.del(P.id); showHome(); } };
    p.appendChild(acts);
  }

  /* ---------- Yerleşim penceresi ---------- */
  let layoutMode = 'add';
  function openLayoutModal(mode) {
    layoutMode = mode;
    $('#layoutModalTitle').textContent = mode === 'add' ? 'Slayt ekle' : 'Yerleşimi değiştir';
    const g = $('#layoutGrid'); g.innerHTML = '';
    const entries = Object.entries(S.LAYOUTS), prem = entries.filter(([, L]) => L.family === 'premium'), classic = entries.filter(([, L]) => L.family !== 'premium');
    const premFirst = P.deck.theme === 'premium' || S.LAYOUTS[slide().layout].family === 'premium';
    const groups = premFirst ? [['Premium yerleşimler · her biri için tasarım seçenekleri', prem], ['Klasik yerleşimler', classic]] : [['Klasik yerleşimler', classic], ['Premium yerleşimler · her biri için tasarım seçenekleri', prem]];
    groups.forEach(([gname, list]) => { g.appendChild(h('<div class="lay-group">' + esc(gname) + '</div>')); list.forEach(([key, L]) => {
      const b = h('<button><div class="pv"></div><b>' + esc(L.name) + '</b><small>' + esc(L.desc) + '</small></button>');
      if (mode === 'change') b.classList.toggle('on', key === slide().layout);
      g.appendChild(b);
      const demo = { title: P.deck.title, theme: P.deck.theme, footer: P.deck.footer, site: P.deck.site, assets: {}, slides: [{ id: 'x', layout: key, data: clone(L.defaults) }] };
      b.onclick = () => { $('#layoutModal').hidden = true; mode === 'add' ? addSlide(key) : changeLayout(key); };
      requestAnimationFrame(() => mini($('.pv', b), demo, demo.slides[0], 0));
    }); });
    $('#layoutModal').hidden = false;
  }
  $$('#layoutModal [data-close]').forEach(b => b.onclick = () => $('#layoutModal').hidden = true);
  $('#layoutModal').onclick = e => { if (e.target.id === 'layoutModal') $('#layoutModal').hidden = true; };
  function addSlide(key) { const s = S.newSlide(key); P.deck.slides.splice(cur + 1, 0, s); cur++; commit(); renderAll(); }
  function changeLayout(key) {
    const s = slide(); if (s.layout === key) return;
    const nd = clone(S.LAYOUTS[key].defaults);
    // Ortak alanları taşı (başlık, üst satır, kartlar, görsel…)
    Object.keys(nd).forEach(k => { const v = s.data[k]; if (k === 'v' || k === 'dark') return; if (v !== undefined && v !== '' && Array.isArray(v) === Array.isArray(nd[k]) && typeof v === typeof nd[k]) nd[k] = clone(v); });
    if (!s.data.title && s.data.h1 && 'title' in nd) nd.title = s.data.h1 + (s.data.h1b ? ' *' + s.data.h1b + '*' : '');
    if (s.data.title && 'h1' in nd && !('title' in nd)) { nd.h1 = S.plain(s.data.title); nd.h1b = ''; }
    // Kart listelerinde eksik alanları tamamla
    const LF = S.LAYOUTS[key].fields.filter(f => f.type === 'list');
    LF.forEach(f => { nd[f.k] = (nd[f.k] || []).map(it => Object.assign(clone(f.add), it)); if (f.max) nd[f.k] = nd[f.k].slice(0, f.max); });
    s.layout = key; s.data = nd; delete s.pos; openItems.clear(); commit(); renderAll();
  }
  $('#bAddSlide').onclick = () => openLayoutModal('add');

  /* ---------- Üst çubuk ---------- */
  $('#bHome').onclick = async () => { await save(true); showHome(); };
  $('#deckTitle').oninput = e => { P.deck.title = e.target.value; document.title = e.target.value + ' · Sasonsa'; save(); };
  $('#deckTitle').onchange = () => { commit(); renderDeckPanel(); };
  $('#deckTitle').onkeydown = e => { if (e.key === 'Enter') e.target.blur(); };
  $('#bUndo').onclick = undo; $('#bRedo').onclick = redo;
  $('#bPrevSlide').onclick = () => select(cur - 1); $('#bNextSlide').onclick = () => select(cur + 1);

  function present() {
    if (document.activeElement && document.activeElement.isContentEditable) document.activeElement.blur();
    const html = S.presentationHTML(resolvedDeck(P.deck));
    const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
    const w = window.open(url + '#' + (cur + 1), '_blank');
    if (!w) toast('Açılır pencere engellendi. Tarayıcıda bu site için açılır pencerelere izin verin.', { ms: 5000 });
  }
  $('#bPresent').onclick = present;

  const menu = $('#exportMenu');
  $('#bExport').onclick = e => { e.stopPropagation(); menu.hidden = !menu.hidden; };
  document.addEventListener('click', e => { if (!menu.hidden && !menu.contains(e.target)) menu.hidden = true; });
  $$('button', menu).forEach(b => b.onclick = () => { menu.hidden = true; exportAs(b.dataset.exp); });

  let pptxLoading = null;
  const loadPptx = () => pptxLoading || (pptxLoading = new Promise((res, rej) => {
    if (window.PptxGenJS) return res();
    const s = document.createElement('script'); s.src = 'js/vendor/pptxgen.bundle.js'; s.onload = res;
    s.onerror = () => { pptxLoading = null; rej(new Error('PowerPoint kütüphanesi yüklenemedi.')); }; document.head.appendChild(s);
  }));

  // Masaüstü sürümünde (Electron) dosyalar yerel kaydetme penceresiyle yazılır
  const desk = window.sasonsaDesktop || null;
  async function saveOut(name, blob, okMsg) {
    if (!desk) { download(name, blob); toast(okMsg + ' indirildi.'); return; }
    const r = await desk.saveFile(name, new Uint8Array(await blob.arrayBuffer()));
    if (r && r.path) toast(okMsg + ' kaydedildi.', { ms: 3500 }); else toast('Kaydetme iptal edildi.');
  }

  async function exportAs(kind) {
    if (document.activeElement && document.activeElement.isContentEditable) document.activeElement.blur();
    const d = resolvedDeck(P.deck);
    try {
      if (kind === 'html') await saveOut(fileName(d.title, '.html'), new Blob([S.presentationHTML(d)], { type: 'text/html' }), 'HTML sunum');
      else if (kind === 'json') await saveOut(fileName(d.title, '.sasonsa.json'), new Blob([JSON.stringify({ app: 'sasonsa', version: 1, deck: P.deck })], { type: 'application/json' }), 'Proje dosyası');
      else if (kind === 'pdf' && desk) {
        toast('PDF hazırlanıyor…', { spin: true, stay: true });
        const r = await desk.savePDF(S.printHTML(d, { auto: false }), fileName(d.title, '.pdf'));
        if (r && r.path) toast('PDF kaydedildi.', { ms: 3500 }); else if (r && r.error) throw new Error(r.error); else toast('Kaydetme iptal edildi.');
      }
      else if (kind === 'pdf') {
        const url = URL.createObjectURL(new Blob([S.printHTML(d)], { type: 'text/html' }));
        const w = window.open(url, '_blank');
        if (!w) toast('Açılır pencere engellendi. Bu site için açılır pencerelere izin verin.', { ms: 5000 });
        else toast('Yazdırma penceresinde “PDF olarak kaydet”i seçin.', { ms: 5000 });
      }
      else if (kind === 'pptx') {
        toast('PowerPoint hazırlanıyor…', { spin: true, stay: true });
        await loadPptx();
        const prog = (i, n) => toast('PowerPoint hazırlanıyor… ' + i + ' / ' + n, { spin: true, stay: true });
        if (desk) await saveOut(fileName(d.title, '.pptx'), await S.exportPPTX(d, prog, { blob: true }), 'PowerPoint dosyası');
        else { await S.exportPPTX(d, prog); toast('PowerPoint dosyası indirildi.'); }
      }
    } catch (err) { console.error(err); toast('Dışa aktarılamadı: ' + (err.message || err), { ms: 5000 }); }
  }

  // Klavye kısayolları
  addEventListener('keydown', e => {
    if (!P || $('#editor').hidden) return;
    const t = e.target, typing = t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
    const mod = e.ctrlKey || e.metaKey;
    if (mod && (e.key === 's' || e.key === 'S')) { e.preventDefault(); if (t.isContentEditable) t.blur(); save(true); toast('Kaydedildi.'); return; }
    if (e.key === 'F5' || (mod && e.key === 'Enter')) { e.preventDefault(); present(); return; }
    if (e.key === 'Escape') { $('#layoutModal').hidden = true; $('#iconPop').hidden = true; menu.hidden = true; }
    if (typing) return;
    if (mod && !e.shiftKey && (e.key === 'z' || e.key === 'Z')) { e.preventDefault(); undo(); }
    else if (mod && (e.key === 'y' || e.key === 'Y' || (e.shiftKey && (e.key === 'z' || e.key === 'Z')))) { e.preventDefault(); redo(); }
    else if (mod && (e.key === 'd' || e.key === 'D')) { e.preventDefault(); duplicateSlide(cur); }
    else if (mvSel && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key) && !mod && mvNudge(e.key, e.shiftKey)) e.preventDefault();
    else if (mvSel && e.key === 'Escape') { mvSel = null; mvHover = null; mvShow(null); }
    else if (['ArrowDown', 'ArrowRight', 'PageDown'].includes(e.key)) { e.preventDefault(); select(cur + 1); }
    else if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); select(cur - 1); }
    else if (e.key === 'Delete' && document.activeElement.closest && document.activeElement.closest('#thumbs')) deleteSlide(cur);
  });
  addEventListener('beforeunload', () => { if (P) save(true); });

  /* ---------- Başlat ---------- */
  (async () => {
    await DB.open();
    if (!DB.db) toast('Tarayıcı depolaması kullanılamıyor; projeler bu oturumla sınırlı kalır. Proje dosyası olarak dışa aktarmayı unutmayın.', { ms: 7000 });
    const m = location.hash.match(/^#\/p\/(\w+)/);
    if (m && await DB.get(m[1])) openProject(m[1]); else showHome();
  })();
})();
