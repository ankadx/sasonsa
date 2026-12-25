/* Sasonsa · serbest konumlandırma
   Kullanıcı slayttaki bir öğeyi sürükleyince kayma miktarı slaydın "pos" alanına yazılır: { kimlik: [dx, dy] } (1920×1080 piksel).
   Kimlik yapısaldır (data-k anahtarı ya da etiket + sınıf + ilk alan anahtarı + sıra), bu yüzden aynı slayt her çizildiğinde
   (tuval, küçük önizleme, sunum, PDF, PPTX) aynı öğe bulunur ve CSS "translate" ile kaydırılır. */
(() => {
  const S = window.SASONSA;

  // Taşınabilir öğe adayları (tuvalde fareyle seçilir)
  const UNIT = 'figure, .p-card, .p-statbox, .p-brand, .p-foot > span, .card, .chip, .badge, .person, .stat-box';
  const isUnit = el => el.nodeType === 1 && !el.matches('section, header, footer, .mv-layer, .mv-layer *') &&
    (el.hasAttribute('data-k') || el.hasAttribute('data-img') || el.hasAttribute('data-icon') ||
      (el.hasAttribute('data-a') && el.dataset.a !== 'reveal') || el.matches(UNIT));

  // Aday → gerçekte kaydırılacak blok (görselin çerçevesi, satır içi metnin kapsayıcısı)
  function resolve(el, sec) {
    let e = el;
    if (e.hasAttribute('data-img')) e = e.closest('figure') || e.closest('.media, .side') || e;
    if (e.closest('.bg')) return null;
    while (e && e !== sec && getComputedStyle(e).display === 'inline') e = e.parentElement;
    return e && e !== sec && sec.contains(e) ? e : null;
  }
  function pick(target, sec) {
    for (let e = target; e && e !== sec; e = e.parentElement) if (isUnit(e)) { const r = resolve(e, sec); if (r) return r; }
    return null;
  }

  const firstKey = el => { const c = el.querySelector('[data-k], [data-img], [data-icon]'); return c ? (c.dataset.k || c.dataset.img || c.dataset.icon) : ''; };
  const base = el => el.dataset.k ? 'k:' + el.dataset.k : el.tagName.toLowerCase() + '.' + (el.classList[0] || '') + ':' + (el.dataset.img || el.dataset.icon || firstKey(el));
  // Bölümdeki her öğenin kimliği (aynı tabandan birden fazlaysa sıra eklenir)
  function ids(sec) {
    const seen = {}, out = new Map();
    sec.querySelectorAll('*').forEach(el => {
      if (el.closest('.mv-layer')) return;
      const b = base(el), n = seen[b] = (seen[b] || 0) + 1;
      out.set(el, n > 1 ? b + '#' + n : b);
    });
    return out;
  }
  const idOf = (el, sec) => ids(sec).get(el);
  function find(sec, id) { for (const [el, v] of ids(sec)) if (v === id) return el; return null; }
  // Taşınabilir blokların listesi (hizalama hedefleri için)
  function units(sec) {
    const set = new Set();
    sec.querySelectorAll('*').forEach(el => { if (isUnit(el)) { const r = resolve(el, sec); if (r) set.add(r); } });
    return [...set];
  }

  const has = pos => pos && Object.keys(pos).length > 0;
  function apply(html, pos) {
    if (!has(pos)) return html;
    const t = document.createElement('template'); t.innerHTML = html;
    t.content.querySelectorAll('section').forEach(sec => {
      for (const [el, id] of ids(sec)) { const p = pos[id]; if (p) el.style.translate = (+p[0] || 0) + 'px ' + (+p[1] || 0) + 'px'; }
    });
    return t.innerHTML;
  }

  S.move = { pick, idOf, find, units, has, apply };

  // Tüm çizimlere konumları uygula
  const ctx0 = S.ctx;
  S.ctx = (deck, s, i) => ({ ...ctx0(deck, s, i), pos: s.pos || null });
  Object.values(S.LAYOUTS).forEach(L => {
    const r = L.render;
    L.render = function (d, c) { return apply(r.call(this, d, c), c && c.pos); };
  });
})();
