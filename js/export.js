/* Sasonsa · dışa aktarma
   - presentationHTML(deck): tek dosyalık, animasyonlu, klavyeyle gezilen sunum (HTML)
   - printHTML(deck): her slayt bir sayfa; tarayıcının "PDF olarak kaydet" çıktısı için
   - exportPPTX(deck): PowerPoint dosyası; metinler, kutular ve görseller düzenlenebilir nesnelerdir */
(() => {
  const S = window.SASONSA;
  const esc = S.esc;

  S.renderSlides = (deck, staticMode) => deck.slides.map((s, i) => {
    const L = S.LAYOUTS[s.layout];
    return L.render(s.data, S.ctx(deck, s, i));
  }).join('\n');

  const PLAYER_CSS = `html,body{height:100%;margin:0}body{background:#04090f;overflow:hidden}
#stage{position:absolute;left:50%;top:50%;width:1920px;height:1080px;transform:translate(-50%,-50%) scale(var(--s,1));overflow:hidden;background:var(--bg);box-shadow:0 0 120px rgba(0,0,0,.6)}
.ui{position:fixed;z-index:50;font-family:var(--f-head);transition:opacity .5s}.ui.hide{opacity:0;pointer-events:none}
#progress{left:0;right:0;bottom:0;height:4px;background:rgba(255,255,255,.08)}#progress b{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--accent),var(--accent-2));transition:width .8s var(--ease)}
#controls{right:22px;bottom:20px;display:flex;align-items:center;gap:8px;background:rgba(8,18,30,.75);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.12);border-radius:999px;padding:6px;color:#eef3f8}
#controls button{width:40px;height:40px;border-radius:50%;border:0;background:transparent;color:inherit;cursor:pointer;display:grid;place-items:center}
#controls button:hover{background:rgba(var(--accent-rgb),.18);color:var(--accent)}
#controls svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#count{font-size:17px;letter-spacing:.14em;padding:0 10px;min-width:80px;text-align:center;color:#9db0c4}#count b{color:#fff;font-weight:600}
#grid{position:fixed;inset:0;z-index:60;background:rgba(4,9,15,.94);backdrop-filter:blur(8px);display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:22px;padding:50px;overflow:auto;opacity:0;visibility:hidden;transition:opacity .4s,visibility 0s .4s;align-content:start}
#grid.open{opacity:1;visibility:visible;transition:opacity .4s}
#grid button{text-align:left;cursor:pointer;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#eef3f8;border-radius:14px;padding:22px 24px;font:600 26px/1.15 var(--f-head)}
#grid button:hover,#grid button.cur{border-color:var(--accent)}#grid button small{display:block;font-size:16px;letter-spacing:.18em;color:var(--accent);margin-bottom:10px}
#hint{left:50%;bottom:24px;transform:translateX(-50%);font-size:16px;letter-spacing:.16em;color:rgba(255,255,255,.6);background:rgba(8,18,30,.75);border:1px solid rgba(255,255,255,.12);border-radius:999px;padding:12px 20px}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition-duration:.01s!important;transition-delay:0s!important}}
@media print{@page{size:1920px 1080px;margin:0}html,body{overflow:visible;height:auto}#stage{position:static;transform:none;width:auto;height:auto;box-shadow:none;overflow:visible}
.deck .slide{position:relative;opacity:1;visibility:visible;transform:none;page-break-after:always;break-after:page}
.deck [data-a]{opacity:1!important;transform:none!important;clip-path:none!important}.deck .card::after,.deck .batt i{width:100%}.deck .steps .rail b{transform:none}.deck .s-about .big b{clip-path:none}
.ui,#grid,.scan{display:none!important}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}`;

  const PLAYER_JS = `(() => {
  const stage = document.getElementById('stage'), slides = [...stage.querySelectorAll('.slide')], total = slides.length, pad = n => String(n).padStart(2, '0');
  let cur = -1;
  const fit = () => stage.style.setProperty('--s', Math.min(innerWidth / 1920, innerHeight / 1080)); addEventListener('resize', fit); fit();
  const grid = document.getElementById('grid');
  slides.forEach((s, i) => { const b = document.createElement('button'); b.innerHTML = '<small>' + pad(i + 1) + '</small>'; b.append(s.dataset.title || ''); b.onclick = () => { go(i); grid.classList.remove('open'); }; grid.appendChild(b); });
  document.getElementById('count').innerHTML = '<b>01</b> / ' + pad(total);
  const fmt = (v, el) => +el.dataset.count >= 1000 ? v.toLocaleString('tr-TR') : String(v);
  function countUp(slide) { slide.querySelectorAll('[data-count]').forEach(el => { const to = +el.dataset.count, t0 = performance.now() + 350, dur = 1400; el.textContent = fmt(0, el);
    const tick = now => { const p = Math.max(0, Math.min(1, (now - t0) / dur)), e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(Math.round(to * e), el); if (p < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); }); }
  function replay(slide) { slide.querySelectorAll('.bg img, .side img, .media img').forEach(img => { img.style.animation = 'none'; void img.offsetWidth; img.style.animation = ''; }); }
  function go(n) { n = Math.max(0, Math.min(total - 1, n)); if (n === cur) return;
    slides.forEach((s, i) => { s.classList.toggle('is-active', i === n); s.classList.toggle('is-past', i < n); });
    replay(slides[n]); countUp(slides[n]); cur = n;
    document.querySelector('#count b').textContent = pad(n + 1); document.querySelector('#progress b').style.width = ((n + 1) / total * 100) + '%';
    [...grid.children].forEach((b, i) => b.classList.toggle('cur', i === n)); history.replaceState(null, '', '#' + (n + 1)); }
  const next = () => go(cur + 1), prev = () => go(cur - 1);
  const full = () => { if (!document.fullscreenElement) document.documentElement.requestFullscreen?.(); else document.exitFullscreen?.(); };
  document.getElementById('bNext').onclick = next; document.getElementById('bPrev').onclick = prev;
  document.getElementById('bGrid').onclick = () => grid.classList.toggle('open'); document.getElementById('bFull').onclick = full;
  addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key;
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(k)) { e.preventDefault(); next(); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); prev(); }
    else if (k === 'Home') go(0); else if (k === 'End') go(total - 1);
    else if (k === 'f' || k === 'F') full(); else if (k === 'g' || k === 'G') grid.classList.toggle('open'); else if (k === 'Escape') grid.classList.remove('open'); });
  stage.addEventListener('click', e => { if (e.target.closest('a, button')) return; (e.clientX > innerWidth / 2 ? next : prev)(); });
  let sx = null; addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  addEventListener('touchend', e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 50) (dx < 0 ? next : prev)(); });
  let wl = 0; addEventListener('wheel', e => { if (grid.classList.contains('open')) return; const now = Date.now(); if (now - wl < 900 || Math.abs(e.deltaY) < 20) return; wl = now; (e.deltaY > 0 ? next : prev)(); }, { passive: true });
  const ui = document.querySelectorAll('#controls, #hint'); let idle;
  const wake = () => { ui.forEach(u => u.classList.remove('hide')); clearTimeout(idle); idle = setTimeout(() => ui.forEach(u => u.classList.add('hide')), 2600); };
  addEventListener('mousemove', wake); wake(); setTimeout(() => document.getElementById('hint')?.remove(), 6000);
  const st = parseInt(location.hash.slice(1), 10); go(Number.isFinite(st) ? st - 1 : 0);
})();`;

  const head = (deck, extraCss) => {
    const t = window.SASONSA_THEME(deck.theme);
    return '<!DOCTYPE html>\n<html lang="tr">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<meta name="generator" content="Sasonsa">\n<title>' + esc(deck.title) + '</title>\n' +
      '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link href="' + t.fonts + '" rel="stylesheet">\n' +
      '<style>\n' + window.SASONSA_THEME_STYLE(t) + '\n' + window.SASONSA_SLIDES_CSS + '\n' + extraCss + '\n</style>\n</head>\n';
  };

  S.presentationHTML = deck => head(deck, PLAYER_CSS) + '<body>\n<main id="stage" class="deck" aria-live="polite">\n' + S.renderSlides(deck) + '\n</main>\n' +
    '<div class="ui" id="progress"><b></b></div>\n<div class="ui" id="controls"><button id="bPrev" title="Önceki (←)" aria-label="Önceki slayt"><svg viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"/></svg></button><div id="count"></div><button id="bNext" title="Sonraki (→)" aria-label="Sonraki slayt"><svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg></button><button id="bGrid" title="Slayt ızgarası (G)" aria-label="Slayt ızgarası"><svg viewBox="0 0 24 24"><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/></svg></button><button id="bFull" title="Tam ekran (F)" aria-label="Tam ekran"><svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button></div>\n' +
    '<div class="ui" id="hint">← → GEÇİŞ · F TAM EKRAN · G IZGARA</div>\n<nav id="grid" aria-label="Slaytlar"></nav>\n<script>\n' + PLAYER_JS + '\n<\/script>\n</body>\n</html>\n';

  // PDF: ekranda her slayt alt alta, yazdırmada her biri bir sayfa. Yazdırma penceresi kendiliğinden açılır.
  S.printHTML = (deck, o = {}) => head(deck, `@page{size:1920px 1080px;margin:0}html,body{margin:0;background:#2a2f36}
.deck .slide{position:relative!important;margin:0 auto 24px;page-break-after:always;break-after:page}
.deck .scan{display:none!important}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}
#note{position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:9;background:#111;color:#fff;font:500 15px/1.4 system-ui;padding:12px 18px;border-radius:10px;box-shadow:0 6px 30px rgba(0,0,0,.4)}
#note button{margin-left:12px;font:inherit;padding:6px 12px;border-radius:8px;border:0;background:#d8a94e;color:#111;cursor:pointer}
@media print{html,body{background:none}.deck .slide{margin:0}#note{display:none}}`) +
    '<body>\n<div id="note">Hedef olarak <b>“PDF olarak kaydet”</b> seçin, kenar boşluğu: Yok, arka plan grafikleri: Açık. <button onclick="print()">Yazdır / PDF</button></div>\n<main class="deck static">\n' + S.renderSlides(deck) + '\n</main>\n<script>\n' +
    `(async () => { try { await document.fonts.ready; } catch (e) {}
  await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
  ` + (o.auto === false ? 'document.documentElement.dataset.ready = 1;' : 'setTimeout(() => print(), 400);') + ` })();` + '\n<\/script>\n</body>\n</html>\n';

  /* ================= PPTX ================= */
  const PX = 144;                          // 1920 px = 13.333 in
  const X = v => v / PX;
  const PT = px => Math.round(px / 2 * 10) / 10; // 1920 px genişlik = 960 pt
  const WIDTH_FACTOR = { anka: .43, kagit: .56, orman: .55, grafit: .6 };

  // SVG → PNG (ikonlar ve logo için)
  const rasterCache = new Map();
  function svgToPng(svg, w, h) {
    const key = svg + w + 'x' + h;
    if (rasterCache.has(key)) return rasterCache.get(key);
    const p = new Promise(res => {
      const im = new Image();
      im.onload = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(im, 0, 0, w, h); try { res(c.toDataURL('image/png')); } catch (e) { res(null); } };
      im.onerror = () => res(null);
      im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });
    rasterCache.set(key, p);
    return p;
  }
  const iconPng = (name, color) => svgToPng('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="96" height="96" fill="none" stroke="#' + color + '" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + (S.ICONS[name] || S.ICONS.star) + '</svg>', 96, 96);
  async function logoPng(logo, color) {
    if (!logo) return null;
    if (!logo.trim().startsWith('<svg')) {
      const size = await new Promise(r => { const im = new Image(); im.onload = () => r([im.naturalWidth, im.naturalHeight]); im.onerror = () => r([4, 1]); im.src = logo; });
      return { data: logo, ratio: size[1] / size[0] };
    }
    let svg = logo.replace(/currentColor/g, '#' + color);
    if (!/xmlns=/.test(svg)) svg = svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
    const vb = (svg.match(/viewBox="([^"]+)"/) || [])[1];
    const [, , vw, vh] = vb ? vb.split(/[\s,]+/).map(Number) : [0, 0, 4, 1];
    const w = 1400, h = Math.round(w * vh / vw);
    return { data: await svgToPng(svg, w, h), ratio: vh / vw };
  }
  // Görselleri JPEG/PNG'ye çevir (webp vb. PowerPoint'te açılmayabilir) ve kırpmak için boyut al
  const imgInfoCache = new Map();
  function imgInfo(src) {
    if (imgInfoCache.has(src)) return imgInfoCache.get(src);
    const p = new Promise(res => {
      const im = new Image();
      im.onload = () => {
        let data = src;
        if (!/^data:image\/(jpeg|png|gif)/.test(src)) {
          try { const c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight; c.getContext('2d').drawImage(im, 0, 0); data = c.toDataURL('image/jpeg', .9); } catch (e) {}
        }
        res({ data, w: im.naturalWidth, h: im.naturalHeight });
      };
      im.onerror = () => res(null);
      im.src = src;
    });
    imgInfoCache.set(src, p);
    return p;
  }

  /* ---- Premium ailesi: slaytı tarayıcıda gerçek ölçüsünde çizip yerleşimi ölçer, aynı konumlarda
     düzenlenebilir PPTX nesneleri (kutu, çizgi, görsel, metin) üretir. Böylece her tasarım ve kart stili
     ekrandakiyle aynı çıkar. Satır kırılımları tarayıcıdan alınır, yazı tipi farkı satırları kaydırmaz. */
  const hex = c => {
    const m = String(c || '').match(/rgba?\(([^)]+)\)/); if (!m) return null;
    const p = m[1].split(/[\s,\/]+/).filter(Boolean).map(Number), a = p.length > 3 ? p[3] : 1;
    if (!(a > 0)) return null;
    return { c: p.slice(0, 3).map(v => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase(), t: Math.round((1 - a) * 100) };
  };
  // Yarı saydam metin rengi: arkasındaki ilk dolu zeminle karıştırılmış düz renk (her görüntüleyicide aynı görünür)
  const blend = (hc, el) => {
    let bg = 'FFFFFF';
    for (let e = el; e; e = e.parentElement) { const b = hex(getComputedStyle(e).backgroundColor); if (b && b.t === 0) { bg = b.c; break; } }
    const a = 1 - hc.t / 100, ch = (h, i) => parseInt(h.slice(i, i + 2), 16);
    return [0, 2, 4].map(i => Math.round(ch(hc.c, i) * a + ch(bg, i) * (1 - a)).toString(16).padStart(2, '0')).join('').toUpperCase();
  };
  const firstFont = f => String(f || '').split(',')[0].replace(/["']/g, '').trim() || 'Arial';
  function measurePremium(html, vars) {
    const first = window.SASONSA_SLIDES_CSS.slice(0, 80);
    if (![...document.querySelectorAll('style')].some(st => st.textContent.startsWith(first))) {
      const st = document.createElement('style'); st.textContent = window.SASONSA_SLIDES_CSS; document.head.appendChild(st);
    }
    const host = document.createElement('div');
    host.className = 'deck static';
    host.setAttribute('style', vars + ';position:fixed;left:-30000px;top:0;width:1920px;height:1080px;overflow:hidden;pointer-events:none');
    host.innerHTML = html; document.body.appendChild(host);
    try {
      const slide = host.querySelector('.slide'), R0 = slide.getBoundingClientRect(), ops = [];
      const box = r => ({ x: r.left - R0.left, y: r.top - R0.top, w: r.width, h: r.height });
      const range = document.createRange();
      const textOp = (el, cs, b) => {
        const n = k => parseFloat(cs[k]) || 0;
        const fs = n('fontSize'), lh = cs.lineHeight === 'normal' ? fs * 1.2 : n('lineHeight');
        const lines = [[]]; let lastTop = null, space = false, nd;
        const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
        while ((nd = tw.nextNode())) {
          if (nd.nodeType === 1) { if (nd.tagName === 'BR') { lines.push([]); lastTop = null; space = false; } continue; }
          const pcs = getComputedStyle(nd.parentElement);
          const hc = hex(pcs.color); if (!hc) continue; // saydam metin (ör. yalnız dış çizgili rakam)
          const st = { color: hc.t > 0 ? blend(hc, nd.parentElement) : hc.c, bold: +pcs.fontWeight >= 600, size: parseFloat(pcs.fontSize) || fs, up: pcs.textTransform === 'uppercase' };
          const re = /\S+/g; let m, prevEnd = 0;
          while ((m = re.exec(nd.data))) {
            if (m.index > prevEnd) space = true;
            prevEnd = m.index + m[0].length;
            range.setStart(nd, m.index); range.setEnd(nd, prevEnd);
            const rc = range.getClientRects(); if (!rc.length) continue;
            const top = rc[0].top;
            if (lastTop !== null && top > lastTop + lh * .5) { lines.push([]); space = false; }
            const line = lines[lines.length - 1];
            let word = st.up ? m[0].toLocaleUpperCase('tr-TR') : m[0];
            if (space && line.length) word = ' ' + word;
            const last = line[line.length - 1];
            if (last && last.st.color === st.color && last.st.bold === st.bold && last.st.size === st.size) last.text += word; else line.push({ text: word, st });
            lastTop = top; space = false;
          }
          if (prevEnd < nd.data.length) space = true;
        }
        const pl = n('paddingLeft') + n('borderLeftWidth'), pr = n('paddingRight') + n('borderRightWidth'), ptp = n('paddingTop') + n('borderTopWidth'), pb = n('paddingBottom') + n('borderBottomWidth');
        let x = b.x + pl, y = b.y + ptp, w = b.w - pl - pr, h = b.h - ptp - pb;
        if (/flex|grid/.test(cs.display)) { // ortalanmış içerik: metnin gerçek kutusunu kullan
          range.selectNodeContents(el); const tr = box(range.getBoundingClientRect());
          if (tr.w) { x = tr.x; y = tr.y; w = tr.w; h = tr.h; }
        }
        return { x, y, w, h, lines, fs, lh, font: firstFont(cs.fontFamily), align: cs.textAlign === 'center' ? 'center' : (cs.textAlign === 'right' || cs.textAlign === 'end') ? 'right' : 'left', ls: n('letterSpacing') };
      };
      const walk = (el, z) => {
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return;
        if (cs.position !== 'static' && cs.zIndex !== 'auto') z = +cs.zIndex;
        const b = box(el.getBoundingClientRect()), tag = el.tagName.toUpperCase();
        if (tag === 'IMG') { ops.push({ z, k: 'img', ...b, src: el.currentSrc || el.src }); return; }
        if (tag === 'SVG') {
          const col = (hex(cs.color) || { c: '000000' }).c;
          const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + (el.getAttribute('viewBox') || '0 0 24 24') + '" width="96" height="96" fill="none" stroke="#' + col + '" stroke-width="' + (parseFloat(cs.strokeWidth) || 1.7) + '" stroke-linecap="round" stroke-linejoin="round">' + el.innerHTML + '</svg>';
          ops.push({ z, k: 'svg', ...b, svg }); return;
        }
        if (b.w > 0 && b.h > 0) {
          if (tag === 'FIGCAPTION') ops.push({ z, k: 'fade', ...b, dir: 'up', color: '000000', from: 35, to: 100 });
          const bg = hex(cs.backgroundColor), rad = parseFloat(cs.borderTopLeftRadius) || 0;
          if (bg && tag !== 'FIGCAPTION') ops.push({ z, k: 'rect', ...b, fill: bg.c, ft: bg.t, round: rad });
          const sides = ['Top', 'Right', 'Bottom', 'Left'].map(sd => ({ sd, w: parseFloat(cs['border' + sd + 'Width']) || 0, c: hex(cs['border' + sd + 'Color']), st: cs['border' + sd + 'Style'] })).filter(x => x.w && x.c && x.st !== 'none');
          if (sides.length === 4 && sides.every(x => x.w === sides[0].w && x.c.c === sides[0].c.c)) {
            const w = sides[0].w; ops.push({ z, k: 'rect', x: b.x + w / 2, y: b.y + w / 2, w: b.w - w, h: b.h - w, line: sides[0].c.c, lt: sides[0].c.t, lw: PT(w), round: rad });
          } else sides.forEach(x => ops.push({ z, k: 'rect', fill: x.c.c, ft: x.c.t,
            x: x.sd === 'Right' ? b.x + b.w - x.w : b.x, y: x.sd === 'Bottom' ? b.y + b.h - x.w : b.y,
            w: x.sd === 'Top' || x.sd === 'Bottom' ? b.w : x.w, h: x.sd === 'Top' || x.sd === 'Bottom' ? x.w : b.h }));
          const pb = getComputedStyle(el, '::before');
          if (pb.content && pb.content !== 'none' && pb.display !== 'none' && pb.position === 'absolute') {
            const c = hex(pb.backgroundColor);
            if (c) ops.push({ z, k: 'rect', fill: c.c, ft: c.t, x: b.x + (parseFloat(cs.borderLeftWidth) || 0) + (parseFloat(pb.left) || 0) + (parseFloat(pb.marginLeft) || 0),
              y: b.y + (parseFloat(cs.borderTopWidth) || 0) + (parseFloat(pb.top) || 0) + (parseFloat(pb.marginTop) || 0), w: parseFloat(pb.width) || 0, h: parseFloat(pb.height) || 0 });
          }
        }
        const inlineOnly = [...el.children].every(c => c.tagName === 'BR' || getComputedStyle(c).display === 'inline');
        if (inlineOnly) { if (el.textContent.trim()) ops.push({ z, k: 'text', ...textOp(el, cs, b) }); }
        else for (const c of el.children) walk(c, z);
        // Tam ekran kapakta görselin üstündeki zemin rengi geçişi
        if (el.classList.contains('p-cv-img') && el.closest('.v-full')) ops.push({ z, k: 'fade', ...b, dir: 'right', color: (hex(getComputedStyle(slide).backgroundColor) || { c: 'FFFFFF' }).c, from: 4, to: 95 });
      };
      const scs = getComputedStyle(slide);
      for (const c of slide.children) walk(c, 0);
      ops.forEach((o, i) => { o.i = i; });
      ops.sort((a, b) => a.z - b.z || a.i - b.i);
      return { bg: (hex(scs.backgroundColor) || { c: 'FFFFFF' }).c, ops };
    } finally { host.remove(); }
  }

  S.exportPPTX = async (deck, onProgress, o = {}) => {
    if (!window.PptxGenJS) throw new Error('PptxGenJS yüklenemedi.');
    const t = window.SASONSA_THEME(deck.theme), C = t.ppt, wf = WIDTH_FACTOR[t.id] || .5;
    const gradCache = new Map();
    const pptx = new window.PptxGenJS();
    pptx.layout = 'LAYOUT_WIDE';
    pptx.title = deck.title; pptx.company = ''; pptx.author = 'Sasonsa';
    pptx.theme = { headFontFace: C.head, bodyFontFace: C.body };

    const lines = (text, px, width, f = wf) => {
      return String(text || '').split('\n').reduce((n, ln) => n + Math.max(1, Math.ceil((ln.replace(/\*/g, '').length * px * f) / width)), 0);
    };
    const bodyLines = (text, px, width) => lines(text, px, width, .5);
    // *vurgu* → renkli koşular
    const runs = (text, o = {}) => {
      const out = [];
      String(text || '').split('\n').forEach((ln, li, arr) => {
        const parts = ln.split(/\*([^*]+)\*/);
        parts.forEach((p, i) => { if (p) out.push({ text: p, options: { color: i % 2 ? (o.em || C.accent) : (o.color || C.ink) } }); });
        if (li < arr.length - 1) { if (!out.length) out.push({ text: '', options: {} }); out[out.length - 1].options.breakLine = true; }
      });
      return out.length ? out : [{ text: '' }];
    };

    for (let si = 0; si < deck.slides.length; si++) {
      const s = deck.slides[si], d = s.data;
      onProgress && onProgress(si + 1, deck.slides.length);
      const sl = pptx.addSlide();
      sl.background = { color: C.bg };

      const txt = (text, x, y, w, h, o = {}) => sl.addText(o.plain ? String(text || '') : runs(text, o), {
        x: X(x), y: X(y), w: X(w), h: X(h), margin: 0, valign: o.valign || 'top', align: o.align || 'left',
        fontFace: o.head ? C.head : C.body, fontSize: PT(o.size || 24), bold: !!o.bold, color: o.color || C.ink,
        charSpacing: o.spacing || 0, lineSpacingMultiple: o.lh || (o.head ? .95 : 1.3), fit: 'shrink', hyperlink: o.link ? { url: o.link } : undefined, paraSpaceAfter: 0
      });
      const rect = (x, y, w, h, o = {}) => sl.addShape(o.round ? pptx.ShapeType.roundRect : pptx.ShapeType.rect, {
        x: X(x), y: X(y), w: X(w), h: X(h), rectRadius: o.round ? Math.min(.5, o.round / Math.min(w, h)) : undefined,
        fill: o.fill ? { color: o.fill, transparency: o.ft || 0 } : { type: 'none' },
        line: o.line ? { color: o.line, width: o.lw || .75, dashType: o.dash || 'solid', transparency: o.lt || 0 } : { type: 'none' }
      });
      const ellipse = (x, y, w, h, o = {}) => sl.addShape(pptx.ShapeType.ellipse, { x: X(x), y: X(y), w: X(w), h: X(h),
        fill: o.fill ? { color: o.fill, transparency: o.ft || 0 } : { type: 'none' }, line: o.line ? { color: o.line, width: o.lw || 1.5, dashType: o.dash || 'solid' } : { type: 'none' } });
      const image = async (src, x, y, w, h, o = {}) => {
        if (!src) { rect(x, y, w, h, { fill: C.bg2 }); txt('Görsel', x, y, w, h, { align: 'center', valign: 'middle', color: C.muted, head: true, size: 28 }); return; }
        const info = await imgInfo(src); if (!info) return;
        const data = info.data.replace(/^data:/, '');
        // pptxgenjs kırpma oranını w/h'den alır: görselin gerçek en-boy oranı verilmeli
        sl.addImage({ data, x: X(x), y: X(y), w: X(w), h: X(info.w && info.h ? w * info.h / info.w : h), sizing: { type: 'cover', w: X(w), h: X(h) }, transparency: o.transparency || 0 });
      };
      // Renk geçişini şeritlerle taklit et (görsel üzerinde zemin rengine kaybolma)
      // Görsel üzerinde zemin rengine kaybolma: tuvalde çizilen yumuşak geçiş PNG'si
      // (ft = saydamlık; from: başlangıç kenarı, to: bitiş kenarı)
      const fade = (x, y, w, h, dir, color, from = 100, to = 0) => {
        const key = [dir, color, from, to].join('|');
        let png = gradCache.get(key);
        if (!png) {
          const horiz = dir !== 'up', c = document.createElement('canvas'); c.width = horiz ? 512 : 4; c.height = horiz ? 4 : 512;
          const g = c.getContext('2d'), r = parseInt(color.slice(0, 2), 16), gg = parseInt(color.slice(2, 4), 16), b = parseInt(color.slice(4, 6), 16);
          const gr = dir === 'right' ? g.createLinearGradient(0, 0, 512, 0) : dir === 'left' ? g.createLinearGradient(512, 0, 0, 0) : g.createLinearGradient(0, 512, 0, 0);
          for (let k = 0; k <= 16; k++) { const t = k / 16, e = t * t * (3 - 2 * t), a = 1 - (from + (to - from) * e) / 100; gr.addColorStop(t, 'rgba(' + r + ',' + gg + ',' + b + ',' + a.toFixed(3) + ')'); }
          g.fillStyle = gr; g.fillRect(0, 0, c.width, c.height);
          png = c.toDataURL('image/png'); gradCache.set(key, png);
        }
        sl.addImage({ data: png.replace(/^data:/, ''), x: X(x), y: X(y), w: X(w), h: X(h) });
      };
      const icoBox = async (name, x, y, size = 70) => {
        rect(x, y, size, size, { fill: C.accent, ft: 86, round: 18 });
        const png = await iconPng(name, C.accent);
        if (png) sl.addImage({ data: png.replace(/^data:/, ''), x: X(x + size * .24), y: X(y + size * .24), w: X(size * .52), h: X(size * .52) });
      };
      const kicker = (text, x, y, color = C.accent) => { if (!text) return 0; rect(x, y + 10, 44, 2, { fill: color }); txt(String(text).toUpperCase(), x + 58, y - 2, 1500, 28, { head: true, bold: true, size: 22, color, spacing: 4, plain: true }); return 56; };
      const footer = () => {
        if (s.layout === 'cover' || !deck.footer) return;
        const fx = s.layout === 'product' ? (d.flip ? 130 : 1070) : 130, fw = s.layout === 'product' ? 720 : 1660;
        sl.addText(String(deck.footer).split(' / ').flatMap((p, i) => i ? [{ text: '  /  ', options: { color: C.accent } }, { text: p, options: { color: C.faint } }] : [{ text: p, options: { color: C.faint } }]),
          { x: X(fx), y: X(1014), w: X(fw * .7), h: X(24), margin: 0, fontFace: C.head, fontSize: 9, bold: true, charSpacing: 3 });
        txt(String(si + 1).padStart(2, '0') + ' / ' + String(deck.slides.length).padStart(2, '0'), fx + fw * .7, 1014, fw * .3, 24, { head: true, bold: true, size: 18, color: C.faint, spacing: 3, align: 'right', plain: true });
      };
      // Başlık bloğu (üst satır + başlık + giriş) — dönen değer: sonraki y
      const header = (x, y, w, o = {}) => {
        y += kicker(d.kicker, x, y);
        if (d.title) { const fs = o.titleSize || 96, n = lines(d.title, fs, w); txt(d.title, x, y, w, n * fs * 1.02 + 10, { head: true, bold: true, size: fs, lh: .95 }); y += n * fs * 1.0 + 26; }
        if (d.lead && !o.noLead) { const fs = o.leadSize || 30, n = bodyLines(d.lead, fs, Math.min(w, 1100)); txt(d.lead, x, y, Math.min(w, 1100), n * fs * 1.45 + 6, { size: fs, color: C.muted, lh: 1.35 }); y += n * fs * 1.5 + 20; }
        return y;
      };
      const cardBox = async (c, x, y, w, h, i, o = {}) => {
        rect(x, y, w, h, { fill: C.card, line: C.line, round: 22 });
        rect(x + 1, y, w * .6, 3, { fill: C.accent });
        if (o.numbered) txt(String(i + 1).padStart(2, '0'), x + w - 120, y + 26, 90, 60, { head: true, bold: true, size: 54, color: C.line, align: 'right', plain: true });
        if (o.row) {
          await icoBox(c.icon, x + 44, y + 38);
          const tw = w - 44 - 70 - 30 - 40;
          txt(c.h, x + 144, y + 38, tw, 48, { head: true, bold: true, size: 40 });
          txt(c.p, x + 144, y + 92, tw, h - 110, { size: 23, color: C.muted });
          return;
        }
        let cy = y + 40;
        await icoBox(c.icon, x + 40, cy); cy += 70;
        if (c.stat) { sl.addText([{ text: c.stat, options: { color: C.accent, fontSize: PT(120) } }, { text: c.unit ? ' ' + c.unit : '', options: { color: C.ink, fontSize: PT(46) } }], { x: X(x + 40), y: X(cy + 26), w: X(w - 80), h: X(110), margin: 0, fontFace: C.head, bold: true, valign: 'bottom' }); cy += 140; }
        if (c.stat2) { txt(c.stat2, x + 40, cy + 4, w - 80, 40, { head: true, bold: true, size: 34 }); cy += 46; }
        const hn = lines(c.h, 40, w - 80);
        txt(c.h, x + 40, cy + 24, w - 80, hn * 42 + 4, { head: true, bold: true, size: 40 }); cy += 24 + hn * 42 + 12;
        txt(c.p, x + 40, cy, w - 80, Math.max(40, y + h - cy - 30), { size: 23, color: C.muted });
      };
      const grid = async (items, x, y, w, h, cols, o) => {
        const gap = 28, rows = Math.ceil(items.length / cols), cw = (w - gap * (cols - 1)) / cols, ch = Math.min(o.maxH || 480, (h - gap * (rows - 1)) / rows);
        for (let i = 0; i < items.length; i++) await cardBox(items[i], x + (i % cols) * (cw + gap), y + Math.floor(i / cols) * (ch + gap), cw, ch, i, o);
      };

      const L = s.layout;
      if (S.LAYOUTS[L] && (S.LAYOUTS[L].family === 'premium' || S.move.has(s.pos))) {
        if (si === 0 && document.fonts && document.fonts.ready) await document.fonts.ready;
        const m = measurePremium(S.LAYOUTS[L].render(d, S.ctx(deck, s, si)), Object.entries(t.vars).map(([k, v]) => k + ':' + v).join(';'));
        sl.background = { color: m.bg };
        for (const op of m.ops) {
          if (op.k === 'rect') rect(op.x, op.y, op.w, op.h, op);
          else if (op.k === 'img') await image(op.src, op.x, op.y, op.w, op.h);
          else if (op.k === 'fade') fade(op.x, op.y, op.w, op.h, op.dir, op.color, op.from, op.to);
          else if (op.k === 'svg') { const png = await svgToPng(op.svg, 96, 96); if (png) sl.addImage({ data: png.replace(/^data:/, ''), x: X(op.x), y: X(op.y), w: X(op.w), h: X(op.h) }); }
          else if (op.k === 'text') {
            const out = [];
            op.lines.forEach((ln, li) => {
              if (!ln.length) ln = [{ text: '', st: {} }];
              ln.forEach((sg, j) => out.push({ text: sg.text, options: { color: sg.st.color || C.ink, bold: !!sg.st.bold, fontSize: PT(sg.st.size || op.fs), breakLine: j === ln.length - 1 && li < op.lines.length - 1 } }));
            });
            // Yazı tipi ölçü farkına pay: kutuyu hizaya göre genişlet, satırlar tarayıcıdaki gibi sabit
            const slack = op.w * .08 + 24, x = op.align === 'center' ? op.x - slack / 2 : op.align === 'right' ? op.x - slack : op.x;
            sl.addText(out, { x: X(x), y: X(op.y), w: X(op.w + slack), h: X(Math.max(op.h, op.lh * op.lines.length)), margin: 0, valign: 'top', align: op.align,
              fontFace: op.font, lineSpacing: PT(op.lh), charSpacing: op.ls ? PT(op.ls) : 0, wrap: false, paraSpaceAfter: 0, paraSpaceBefore: 0 });
          }
        }
        continue;
      }
      if (L === 'cover') {
        if (d.image) { await image(d.image, 620, 0, 1300, 1080); fade(620, 0, 700, 1080, 'right', C.bg, 0, 100); fade(620, 760, 1300, 320, 'up', C.bg, 20, 100); }
        if (d.reticle) {
          ellipse(1245, 360, 280, 280, { line: C.accent, lw: 1.5, dash: 'sysDot' });
          ellipse(1273, 388, 224, 224, { line: 'FFFFFF', lw: 1, dash: 'dash' });
          ellipse(1381, 496, 8, 8, { fill: C.accent });
          txt(d.tag1, 1640, 344, 300, 30, { head: true, bold: true, size: 20, color: C.accent, spacing: 3, plain: true });
          txt(d.tag2, 1640, 372, 300, 30, { head: true, bold: true, size: 20, color: 'FFFFFF', spacing: 2, plain: true });
        }
        let y = 170;
        const lg = await logoPng(d.logo, C.ink);
        if (lg && lg.data) { const w = 430, h = w * lg.ratio; sl.addImage({ data: lg.data.replace(/^data:/, ''), x: X(130), y: X(y), w: X(w), h: X(h) }); y += h + 60; }
        y += kicker(d.kicker, 130, y) - 10;
        txt(d.h1, 130, y + 20, 1200, 145, { head: true, bold: true, size: 150, lh: .9 }); y += 155;
        if (d.h1b) { txt(d.h1b, 130, y, 1300, 145, { head: true, bold: true, size: 150, color: C.accent, lh: .9 }); y += 150; }
        if (d.sub) { txt(d.sub, 130, y + 20, 1100, 50, { size: 34, color: C.ink2 }); y += 80; }
        let cx = 130; y += 40;
        for (const c of d.chips || []) {
          const w = Math.min(560, (c.t || '').length * 26 * wf + 86);
          if (cx + w > 1300) { cx = 130; y += 72; }
          rect(cx, y, w, 58, { fill: C.bg, ft: 40, line: C.ink, lt: 70, round: 29 });
          sl.addText([{ text: '● ', options: { color: C.accent } }, { text: c.t, options: { color: C.ink } }], { x: X(cx), y: X(y), w: X(w), h: X(58), margin: 0, align: 'center', valign: 'middle', fontFace: C.head, bold: true, fontSize: PT(26) });
          cx += w + 14;
        }
      }
      else if (L === 'about') {
        const lw = 1010;
        let y = 230; y = header(130, y, lw, { titleSize: 96 });
        for (const p of d.paras || []) { const n = bodyLines(p.t, 32, 920); txt(p.t, 130, y + 10, 920, n * 32 * 1.5 + 8, { size: 32, color: y > 500 ? C.muted : C.ink2, lh: 1.45 }); y += n * 32 * 1.55 + 26; }
        if (d.org1 || d.org2) {
          y += 30; let ox = 130;
          if (d.org1) { const w = d.org1.length * 30 * wf + 60; rect(ox, y, w, 66, { fill: C.card, line: C.line, round: 14 }); txt(d.org1, ox, y, w, 66, { head: true, bold: true, size: 30, align: 'center', valign: 'middle', plain: true }); ox += w + 22;
            sl.addShape(pptx.ShapeType.line, { x: X(ox), y: X(y + 33), w: X(70), h: 0, line: { color: C.accent, width: 1.5, endArrowType: 'triangle' } }); ox += 92; }
          const w2 = d.org2.length * 30 * wf + 60; rect(ox, y, w2, 66, { line: C.accent, round: 14 }); txt(d.org2, ox, y, w2, 66, { head: true, bold: true, size: 30, align: 'center', valign: 'middle', color: C.accent, plain: true });
        }
        txt(d.big, 1240, 300, 660, 290, { head: true, bold: true, size: 330, color: C.accent, lh: .8, plain: true });
        txt(String(d.bigCap || '').toUpperCase(), 1240, 620, 640, 44, { head: true, bold: true, size: 34, spacing: 4 });
        txt(d.bigSub, 1240, 670, 640, 80, { size: 24, color: C.muted });
      }
      else if (L === 'cards') {
        let y = 150; y = header(130, y, 1660) + 30;
        const cols = +d.cols || 3, bottom = d.src ? 920 : 960;
        await grid(d.cards || [], 130, y, 1660, bottom - y, cols, { numbered: d.numbered, row: d.style === 'row', maxH: d.style === 'row' ? 230 : 480 });
        if (d.src) txt(d.src, 130, 935, 1660, 40, { size: 19, color: C.faint });
      }
      else if (L === 'steps') {
        let y = 200; y = header(130, y, 1660) + 70;
        const st = d.steps || [], n = Math.max(1, st.length), gap = 60, cw = (1660 - gap * (n - 1)) / n;
        rect(130, y + 44, 1660, 2, { fill: C.accent });
        for (let i = 0; i < st.length; i++) {
          const x = 130 + i * (cw + gap);
          ellipse(x, y, 90, 90, { fill: C.bg2, line: C.accent, lw: 1.5 });
          txt(String(i + 1), x, y, 90, 90, { head: true, bold: true, size: 40, color: C.accent, align: 'center', valign: 'middle', plain: true });
          txt(st[i].h, x, y + 134, cw, 60, { head: true, bold: true, size: 50 });
          txt(st[i].p, x, y + 206, Math.min(cw, 470), 200, { size: 26, color: C.muted });
        }
      }
      else if (L === 'section') { header(130, 360, 1500, { titleSize: 130, leadSize: 34 }); }
      else if (L === 'sector') {
        await image(d.image, 130, 115, 600, 850);
        fade(130, 415, 600, 550, 'up', '08121E', 5, 100, 10);
        const tn = lines(d.title, 80, 500), ty = 915 - tn * 80;
        kicker(d.kicker, 180, ty - 70); txt(d.title, 180, ty, 500, tn * 82, { head: true, bold: true, size: 80, color: 'FFFFFF' });
        const cs = d.cards || [], rows = Math.ceil(cs.length / 2), h = Math.min(380 * rows + 28 * (rows - 1), 850);
        await grid(cs, 810, 115 + (850 - h) / 2, 980, h, 2, { numbered: true, maxH: 380 });
      }
      else if (L === 'product') {
        const mx = d.flip ? 940 : 0, bx = d.flip ? 130 : 1070, bw = 720;
        await image(d.image, mx, 0, 980, 1080);
        fade(d.flip ? mx : mx + 588, 0, 392, 1080, d.flip ? 'left' : 'right', C.bg, 100, 0, 10);
        if (d.badge) {
          const num = S.isNum(d.badge);
          sl.addText([{ text: d.badge, options: { color: 'FFFFFF', fontSize: PT(num ? 220 : 130) } }, { text: d.unit ? ' ' + d.unit : '', options: { color: C.accent, fontSize: PT(90) } }],
            { x: X(mx + 60), y: X(70), w: X(860), h: X(num ? 200 : 130), margin: 0, fontFace: C.head, bold: true, valign: 'top', shadow: { type: 'outer', blur: 20, offset: 4, angle: 90, color: '000000', opacity: .45 } });
        }
        let blocks = 0; // içerik yüksekliğini kabaca hesapla ve dikey ortala
        const tn = lines(d.title, d.dense ? 96 : 110, bw), dn = bodyLines(d.desc, 30, bw);
        blocks += 30 + tn * (d.dense ? 96 : 110) + (d.type ? 80 : 0) + (d.desc ? dn * 45 + 30 : 0) + ((d.specs || []).length ? Math.ceil(d.specs.length / 2) * 140 + 30 : 0) + ((d.payloads || []).length ? 160 : 0) + (d.focusP ? 170 : 0) + (d.linkText ? 70 : 0);
        let y = Math.max(70, (1080 - blocks) / 2 - 20);
        y += kicker(d.kicker, bx, y) - 10;
        const fs = d.dense ? 96 : 110;
        txt(d.title, bx, y + 16, bw, tn * fs + 8, { head: true, bold: true, size: fs }); y += 16 + tn * fs + 22;
        if (d.type) { const w = Math.min(bw, d.type.length * (26 * wf * 1.2 + 7) + 70); rect(bx, y, w, 50, { fill: C.accent, ft: 86, round: 10 }); txt(String(d.type).toUpperCase(), bx, y, w, 50, { head: true, bold: true, size: 26, color: C.accent, align: 'center', valign: 'middle', spacing: 3, plain: true }); y += 76; }
        if (d.desc) { txt(d.desc, bx, y, bw, dn * 45 + 6, { size: 30, color: C.ink2 }); y += dn * 45 + 30; }
        const sp = d.specs || [];
        for (let i = 0; i < sp.length; i++) {
          const w = (bw - 20) / 2, x = bx + (i % 2) * (w + 20), yy = y + Math.floor(i / 2) * 140, q = String(sp[i].b).length > 14;
          rect(x, yy, w, 120, { fill: C.card, line: C.line, round: 18 });
          txt(sp[i].b, x + 30, yy + 22, w - 60, q ? 40 : 54, { head: true, bold: true, size: q ? 30 : 52 });
          txt(sp[i].s, x + 30, yy + (q ? 70 : 82), w - 60, 30, { size: 21, color: C.muted });
        }
        if (sp.length) y += Math.ceil(sp.length / 2) * 140 + 10;
        const pl = d.payloads || [];
        for (let i = 0; i < pl.length; i++) {
          const w = (bw - 32) / 3, x = bx + i * (w + 16);
          rect(x, y, w, 146, { fill: C.bg2, line: C.line, round: 14 });
          await image(pl[i].image, x + 1, y + 1, w - 2, 96);
          txt(pl[i].cap, x + 16, y + 104, w - 32, 34, { head: true, bold: true, size: 20, valign: 'middle', spacing: 2, plain: true });
        }
        if (pl.length) y += 170;
        if (d.focusH || d.focusP) {
          const fn = bodyLines(d.focusP, 24, bw - 60), fh = 70 + fn * 34;
          rect(bx, y, bw, fh, { fill: C.accent, ft: 90 }); rect(bx, y, 3, fh, { fill: C.accent });
          txt(String(d.focusH || '').toUpperCase(), bx + 30, y + 24, bw - 60, 28, { head: true, bold: true, size: 24, color: C.accent, spacing: 4, plain: true });
          txt(d.focusP, bx + 30, y + 58, bw - 60, fn * 34, { size: 24, color: C.ink2 }); y += fh + 26;
        }
        if (d.linkText) txt(d.linkText + '  ↗', bx, y, bw, 36, { head: true, bold: true, size: 24, color: C.accent, spacing: 2, link: d.linkUrl, plain: true });
      }
      else if (L === 'pack') {
        let y = 140; y = header(130, y, 1660, { noLead: true }) + 30;
        const ps = d.packs || [], n = Math.max(1, ps.length), gap = 34, pw = (1660 - gap * (n - 1)) / n;
        for (let i = 0; i < ps.length; i++) {
          const p = ps[i], x = 130 + i * (pw + gap);
          rect(x, y, pw, 290, { fill: C.card, line: C.line, round: 24 });
          sl.addText([{ text: p.cap, options: { fontSize: PT(150) } }, { text: p.unit || '', options: { fontSize: PT(60) } }], { x: X(x + 50), y: X(y + 40), w: X(250), h: X(140), margin: 0, fontFace: C.head, bold: true, color: C.accent, valign: 'middle' });
          txt(p.h, x + 300, y + 46, pw - 350, 52, { head: true, bold: true, size: 48 });
          txt(p.p, x + 300, y + 104, pw - 350, 90, { size: 24, color: C.muted });
          const nb = Math.min(8, +p.batts || 0), no = Math.min(4, +p.opt || 0);
          for (let j = 0; j < nb + no; j++) {
            const bx2 = x + 50 + j * 134, opt = j >= nb;
            rect(bx2, y + 206, 120, 54, { line: C.muted, lw: 1.5, round: 10, dash: opt ? 'dash' : 'solid' });
            rect(bx2 + 120, y + 221, 7, 24, { fill: C.muted });
            if (!opt) rect(bx2 + 6, y + 212, 108, 42, { fill: '3FB37F', round: 6 });
          }
          if (p.battLabel) txt(p.battLabel, x + 50 + (nb + no) * 134 + 14, y + 206, pw - (nb + no) * 134 - 110, 54, { head: true, bold: true, size: 22, color: C.muted, valign: 'middle' });
        }
        y += 290 + 34;
        const sh = d.shared || [];
        if (sh.length) {
          rect(130, y, 1660, 200, { fill: C.glow, line: C.glow, round: 24 });
          txt(String(d.sharedH || '').toUpperCase(), 180, y + 36, 1500, 28, { head: true, bold: true, size: 24, color: C.glowText, spacing: 4, plain: true });
          const iw = (1560 - 22 * (sh.length - 1)) / sh.length;
          for (let i = 0; i < sh.length; i++) { const x = 180 + i * (iw + 22); await icoBox(sh[i].icon, x, y + 92, 58); txt(sh[i].t, x + 74, y + 86, iw - 80, 70, { size: 24, valign: 'middle' }); }
          y += 200;
        }
        if (d.src) txt(d.src, 130, y + 24, 1660, 36, { size: 19, color: C.faint });
      }
      else if (L === 'contact') {
        if (d.image) { await image(d.image, 0, 0, 1920, 1080, { transparency: 78 }); fade(0, 0, 1920, 1080, 'right', C.bg, 0, 30, 6); }
        let y = 280; y = header(130, y, 950, { titleSize: 120 }) + 30;
        (d.howto || []).forEach((h, i) => {
          ellipse(130, y, 64, 64, { line: C.accent, lw: 1.5 });
          txt(String(i + 1), 130, y, 64, 64, { head: true, bold: true, size: 30, color: C.accent, align: 'center', valign: 'middle', plain: true });
          txt(h.t, 220, y, 860, 64, { size: 30, valign: 'middle' }); y += 86;
        });
        const px = 1070, py = 150, pw = 720, lk = d.links || [], ph = 60 + 120 + 34 + 64 + 46 + 40 + lk.length * 98 + 44;
        const top = Math.max(60, (1080 - ph) / 2);
        rect(px, top, pw, ph, { fill: C.card, line: C.line, round: 30 });
        ellipse(px + 60, top + 60, 120, 120, { fill: C.accent });
        txt(d.initials, px + 60, top + 60, 120, 120, { head: true, bold: true, size: 52, color: C.onAccent, align: 'center', valign: 'middle', plain: true });
        txt(d.name, px + 60, top + 214, pw - 120, 66, { head: true, bold: true, size: 64 });
        txt(d.role, px + 60, top + 286, pw - 120, 36, { size: 26, color: C.muted });
        let ly = top + 360;
        for (const l of lk) {
          rect(px + 60, ly, pw - 120, 82, { fill: C.bg2, line: C.line, round: 16 });
          const png = await iconPng(l.icon, C.accent);
          if (png) sl.addImage({ data: png.replace(/^data:/, ''), x: X(px + 84), y: X(ly + 26), w: X(30), h: X(30) });
          txt(l.t, px + 132, ly, pw - 200, 82, { size: 28, valign: 'middle', link: l.url, plain: true });
          ly += 98;
        }
      }
      footer();
    }
    const name = (deck.title || 'sunum').replace(/[\\/:*?"<>|]+/g, '').trim() || 'sunum';
    if (o.blob) return pptx.write({ outputType: 'blob' });
    await pptx.writeFile({ fileName: name + '.pptx' });
  };
})();
