/* Sasonsa · Premium yerleşim ailesi
   "ANKADX Drone Kurumsal Premium" PDF'indeki düzenin yeniden kodlanmış hâli.
   Her slaytta ortak çerçeve vardır: sol üstte marka (sunumun "Alt bilgi"si), sağda bölüm etiketi,
   ince çizgiler, altta web adresi ve sayfa numarası.
   Her yerleşimin "Tasarım" (v) seçenekleri vardır; kart içeren yerleşimlerde "Kart stili" (cs) seçilir.
   "Koyu zemin" (dark) slaydı şablonun karşıt tonuna çevirir. */
(() => {
  const S = window.SASONSA, esc = S.esc, rich = S.rich, plain = S.plain, icon = S.icon;
  const L = S.LAYOUTS;
  // Tüm render çağrıları için ortak bağlam (uygulama, önizleme, dışa aktarma)
  S.ctx = (deck, s, i) => ({ i, total: deck.slides.length, footer: s.layout === 'cover' ? null : (deck.footer || null), brand: deck.footer || '', site: deck.site || '' });
  const pad = n => String(n).padStart(2, '0');
  const D = (i, base = 0, step = .08) => ' style="--d:' + (+(base + i * step).toFixed(2)) + 's"';
  const T = (tag, k, v, cls = '', extra = '') => '<' + tag + (cls ? ' class="' + cls + '"' : '') + ' data-k="' + k + '"' + extra + '>' + rich(v) + '</' + tag + '>';
  const T0 = (tag, k, v, cls, extra) => v ? T(tag, k, v, cls, extra) : '';
  const im = (k, src, cls = '', cap, capK) => '<figure class="p-im' + (cls ? ' ' + cls : '') + '">' + (src
    ? '<img data-img="' + k + '" src="' + esc(src) + '" alt="">'
    : '<div class="ph" data-img="' + k + '">Görsel ekle</div>') + (cap ? T('figcaption', capK, cap) : '') + '</figure>';

  const F = {
    text: (k, label, o = {}) => ({ k, label, type: 'text', ...o }),
    area: (k, label, o = {}) => ({ k, label, type: 'area', ...o }),
    image: (k, label, o = {}) => ({ k, label, type: 'image', ...o }),
    icon: (k, label = 'İkon') => ({ k, label, type: 'icon' }),
    bool: (k, label) => ({ k, label, type: 'bool' }),
    select: (k, label, options) => ({ k, label, type: 'select', options }),
    design: (k, label, options) => ({ k, label, type: 'design', options }),
    list: (k, label, item, add, o = {}) => ({ k, label, type: 'list', item, add, ...o })
  };

  // Kart stilleri: tüm kartlı premium yerleşimlerde ortak
  const CARD_STYLES = [['sade', 'Sade metin'], ['serit', 'Şeritli kutu'], ['koyu', 'Koyu kutu'], ['cerceve', 'Çerçeveli'], ['ikon', 'İkonlu'], ['cizgi', 'Numaralı çizgi']];
  S.CARD_STYLES = CARD_STYLES;
  const cardItem = [F.icon('icon', 'İkon (İkonlu stilde)'), F.text('stat', 'Büyük değer (ör. 24 saat)'), F.text('sub', 'Değer altı satır'), F.text('h', 'Başlık'), F.area('p', 'Açıklama')];
  const NEW_CARD = { icon: 'star', stat: '', sub: '', h: 'Yeni kart', p: 'Kısa açıklama.' };
  const pcard = (x, i, base, cs, d0 = .3) => '<div class="p-card cs-' + (cs || 'sade') + '" data-a="up"' + D(i, d0) + '>' +
    (cs === 'cizgi' ? '<span class="p-no">' + pad(i + 1) + '</span>' : '') +
    (cs === 'ikon' ? '<div class="p-ico" data-icon="' + base + i + '.icon">' + icon(x.icon) + '</div>' : '') +
    T0('div', base + i + '.stat', x.stat, 'p-stat') + T0('div', base + i + '.sub', x.sub, 'p-sub') +
    T0('h3', base + i + '.h', x.h) + T0('p', base + i + '.p', x.p) + '</div>';
  const dens = (list, cols) => { const r = Math.ceil((list || []).length / Math.max(1, cols)); return ' r' + Math.min(3, Math.max(1, r)) + ((list || []).some(x => x.stat) ? ' hs' : ''); };
  const pcards = (list, base, cs, cols, cls = '', d0, st = '') => '<div class="p-cards ' + cls + dens(list, cols) + '" style="--cols:' + cols + st + '">' + (list || []).map((x, i) => pcard(x, i, base, cs, d0)).join('') + '</div>';

  // Ortak çerçeve ve bölüm
  const chrome = (d, c) => '<header class="p-top"><span class="p-brand">' + esc(c.brand || '') + '</span>' + T0('span', 'kicker', d.kicker, 'p-label') + '</header>' +
    '<footer class="p-foot"><span>' + esc(c.site || '') + '</span><span>' + pad(c.i + 1) + ' / ' + pad(c.total) + '</span></footer>';
  const psec = (cls, d, c, inner, titleText) => '<section class="slide pm ' + cls + ' v-' + esc(d.v || 'a') + (d.dark ? ' tone-alt' : '') + '" data-title="' + esc(plain(titleText != null ? titleText : d.title)) + '">' + chrome(d, c) + inner + '</section>';
  const ptitle = d => T0('h2', 'title', d.title, 'p-title', ' data-a="up"');
  const base = [F.text('kicker', 'Bölüm etiketi (sağ üst)'), F.bool('dark', 'Koyu zemin')];
  const note = d => T0('p', 'note', d.note, 'p-note', ' data-a="up" style="--d:.6s"');

  /* ---------- Kapak ---------- */
  L.pcover = {
    name: 'Premium · Kapak', desc: 'Büyük başlık, alt başlık, vurgulu slogan ve görsel', family: 'premium',
    fields: [F.design('v', 'Tasarım', [['split', 'Görsel sağda'], ['mirror', 'Görsel solda'], ['full', 'Tam ekran görsel'], ['center', 'Ortalı, görselsiz']]),
      ...base, F.area('title', 'Başlık', { hint: 'Satır atlamak için Enter.' }), F.area('sub', 'Alt başlık'), F.area('tag', 'Vurgulu slogan'), F.image('image', 'Görsel')],
    defaults: { v: 'split', dark: true, kicker: 'Kurumsal tanıtım', title: 'Sunum\nbaşlığı.', sub: 'Bir iki satırlık kısa açıklama cümlesi.', tag: 'Kısa ve akılda kalan\nbir slogan.', image: '' },
    render(d, c) {
      const media = d.v === 'center' ? '' : im('image', d.image, 'p-cv-img');
      return psec('p-cover', d, c, media + '<div class="p-cv-t"><h1 class="p-h1" data-a="up" style="--d:.15s"><span data-k="title">' + rich(d.title) + '</span></h1>' +
        T0('p', 'sub', d.sub, 'p-lead', ' data-a="up" style="--d:.3s"') + T0('p', 'tag', d.tag, 'p-tag', ' data-a="up" style="--d:.45s"') + '</div>');
    }
  };

  /* ---------- Giriş / Biz kimiz ---------- */
  L.pintro = {
    name: 'Premium · Giriş', desc: 'Başlık, büyük giriş metni, rakam kutusu ve alt sütunlar', family: 'premium',
    fields: [F.design('v', 'Tasarım', [['stat', 'Rakam kutusu sağda'], ['statleft', 'Rakam kutusu solda'], ['plain', 'Yalnız metin']]),
      F.design('cs', 'Kart stili', CARD_STYLES), ...base, F.text('title', 'Başlık'), F.area('lead', 'Giriş metni'),
      F.text('stat', 'Kutudaki rakam'), F.text('statCap', 'Rakam açıklaması'),
      F.list('items', 'Alt sütunlar', cardItem, NEW_CARD, { max: 4 })],
    defaults: { v: 'stat', cs: 'sade', dark: false, kicker: 'Biz kimiz', title: 'Kısa ve net bir başlık.', lead: 'Şirketinizi ya da konuyu iki üç satırla anlatan giriş metni.',
      stat: '~20', statCap: 'Yıllık deneyim',
      items: [{ ...NEW_CARD, icon: 'target', h: 'Birinci başlık', p: 'Bir iki satırlık açıklama.' }, { ...NEW_CARD, icon: 'chart', h: 'İkinci başlık', p: 'Bir iki satırlık açıklama.' }, { ...NEW_CARD, icon: 'doc', h: 'Üçüncü başlık', p: 'Bir iki satırlık açıklama.' }] },
    render(d, c) {
      const box = d.v === 'plain' ? '' : '<div class="p-statbox" data-a="up" style="--d:.25s">' + T0('div', 'stat', d.stat, 'p-stat') + T0('div', 'statCap', d.statCap, 'p-sub') + '</div>';
      return psec('p-intro', d, c, ptitle(d) + '<div class="p-body">' + T0('p', 'lead', d.lead, 'p-lead', ' data-a="up" style="--d:.15s"') + box +
        pcards(d.items, 'items.', d.cs, Math.max(1, Math.min(4, (d.items || []).length)), 'p-row', .35) + '</div>');
    }
  };

  /* ---------- Görsel + maddeler (sektörler) ---------- */
  L.pmedia = {
    name: 'Premium · Görsel ve maddeler', desc: 'Görsel(ler) ile başlıklı kısa maddeler', family: 'premium',
    fields: [F.design('v', 'Tasarım', [['grid', 'Görsel solda, 2×2'], ['stack', 'Görsel galerisi, liste'], ['right', 'Görsel sağda'], ['top', 'Üstte geniş görsel']]),
      F.design('cs', 'Kart stili', CARD_STYLES), ...base, F.text('title', 'Başlık'), F.image('image', 'Ana görsel'),
      F.list('gallery', 'Küçük görseller (galeri tasarımında)', [F.image('image', 'Görsel'), F.text('cap', 'Alt yazı')], { image: '', cap: '' }, { max: 3 }),
      F.list('items', 'Maddeler', cardItem, NEW_CARD, { max: 6 })],
    defaults: { v: 'grid', cs: 'sade', dark: false, kicker: 'Sektörel çözümler', title: 'Bölüm başlığı', image: '',
      gallery: [{ image: '', cap: 'Görsel alt yazısı' }, { image: '', cap: 'Görsel alt yazısı' }],
      items: [{ ...NEW_CARD, icon: 'leaf', h: 'Birinci alan', p: 'Kısa açıklama; bir iki satır.' }, { ...NEW_CARD, icon: 'scan', h: 'İkinci alan', p: 'Kısa açıklama; bir iki satır.' },
        { ...NEW_CARD, icon: 'city', h: 'Üçüncü alan', p: 'Kısa açıklama; bir iki satır.' }, { ...NEW_CARD, icon: 'flame', h: 'Dördüncü alan', p: 'Kısa açıklama; bir iki satır.' }] },
    render(d, c) {
      const n = (d.items || []).length, cols = d.v === 'stack' ? 1 : d.v === 'top' ? Math.max(1, Math.min(4, n)) : 2;
      const gal = d.v === 'stack' && (d.gallery || []).length ? '<div class="p-gal">' + d.gallery.map((g, i) => im('gallery.' + i + '.image', g.image, '', g.cap, 'gallery.' + i + '.cap')).join('') + '</div>' : '';
      return psec('p-media', d, c, ptitle(d) + '<div class="p-body"><div class="p-mediacol" data-a="up" style="--d:.1s">' + im('image', d.image, 'p-main') + gal + '</div>' +
        pcards(d.items, 'items.', d.cs, cols, 'n' + n, .25) + '</div>');
    }
  };

  /* ---------- Ürün ---------- */
  L.pproduct = {
    name: 'Premium · Ürün', desc: 'Ürün görselleri, teknik değerler ve notlar', family: 'premium',
    fields: [F.design('v', 'Tasarım', [['single', 'Tek görsel'], ['double', 'İki görsel'], ['gallery', 'Görsel galerisi'], ['mirror', 'Görsel sağda']]),
      ...base, F.text('title', 'Ürün adı'), F.image('image', 'Ana görsel'),
      F.list('gallery', 'Ek görseller (iki görsel / galeri)', [F.image('image', 'Görsel'), F.text('cap', 'Alt yazı')], { image: '', cap: '' }, { max: 3 }),
      F.area('tagline', 'Kısa tanım'),
      F.list('specs', 'Teknik değerler', [F.text('b', 'Değer'), F.text('s', 'Açıklama')], { b: '00 X', s: 'Özellik' }, { max: 6 }),
      F.text('features', 'Öne çıkanlar satırı'), F.area('desc', 'Açıklama'), F.text('highlight', 'Vurgulu satır'), F.area('note', 'Dipnot / kaynak')],
    defaults: { v: 'single', dark: false, kicker: 'Ürün ailesi', title: 'Ürün adı', image: '', gallery: [{ image: '', cap: '' }, { image: '', cap: '' }],
      tagline: 'Ürünün kime ve ne için uygun olduğunu anlatan kısa tanım.', specs: [{ b: '30 L', s: 'Birinci özellik' }, { b: '6–9 m', s: 'İkinci özellik' }, { b: '45 dk', s: 'Üçüncü özellik' }, { b: '12 kg', s: 'Dördüncü özellik' }],
      features: '', desc: '', highlight: '', note: 'Kaynak: teknik föy. Değerler teklif öncesi teyit edilir.' },
    render(d, c) {
      const g = d.gallery || [], v = d.v || 'single';
      let media = im('image', d.image, 'p-main');
      if (v === 'double') media = '<div class="p-dbl">' + media + im('gallery.0.image', (g[0] || {}).image, '', (g[0] || {}).cap, 'gallery.0.cap') + '</div>';
      if (v === 'gallery') media += '<div class="p-gal n' + Math.max(1, g.length) + '">' + g.map((x, i) => im('gallery.' + i + '.image', x.image, '', x.cap, 'gallery.' + i + '.cap')).join('') + '</div>';
      const specs = (d.specs || []).length ? '<div class="p-specs">' + d.specs.map((s, i) => '<div data-a="up"' + D(i, .25) + '>' + T('b', 'specs.' + i + '.b', s.b) + T0('span', 'specs.' + i + '.s', s.s) + '</div>').join('') + '</div>' : '';
      const left = '<div class="p-left" data-a="up" style="--d:.1s">' + media + T0('p', 'highlight', d.highlight, 'p-hl') + (v === 'gallery' ? '' : note(d)) + '</div>';
      const right = '<div class="p-right">' + T0('p', 'tagline', d.tagline, 'p-tagline', ' data-a="up" style="--d:.2s"') + specs + T0('p', 'features', d.features, 'p-feat', ' data-a="up" style="--d:.45s"') +
        T0('p', 'desc', d.desc, 'p-desc', ' data-a="up" style="--d:.5s"') + (v === 'gallery' ? note(d) : '') + '</div>';
      return psec('p-product', d, c, ptitle(d) + '<div class="p-body">' + left + right + '</div>');
    }
  };

  /* ---------- Grafik ---------- */
  const num = v => { const x = parseFloat(String(v == null ? '' : v).replace(/\s/g, '').replace(',', '.')); return isFinite(x) ? x : 0; };
  S.pnum = num;
  L.pchart = {
    name: 'Premium · Grafik', desc: 'Yatay ya da dikey çubuklarla karşılaştırma', family: 'premium',
    fields: [F.design('v', 'Tasarım', [['hbar', 'Yatay çubuk'], ['vbar', 'Dikey sütun']]), ...base, F.text('title', 'Başlık'), F.text('sub', 'Grafik başlığı'),
      F.list('rows', 'Çubuklar', [F.text('label', 'Etiket'), F.text('value', 'Sayısal değer (uzunluk)'), F.text('text', 'Gösterilen değer')], { label: 'Yeni', value: '10', text: '10' }, { max: 8 }),
      F.area('note', 'Dipnot / kaynak')],
    defaults: { v: 'hbar', dark: false, kicker: 'Rakamlarla', title: 'Karşılaştırma başlığı.', sub: 'Grafiğin neyi gösterdiği',
      rows: [{ label: 'Birinci', value: '50', text: '50' }, { label: 'İkinci', value: '33', text: '33' }, { label: 'Üçüncü', value: '23', text: '23' }, { label: 'Dördüncü', value: '17', text: '17' }],
      note: 'Değerler örnektir. Kaynak: …' },
    render(d, c) {
      const rows = d.rows || [], max = Math.max(1e-9, ...rows.map(r => num(r.value)));
      const bars = '<div class="p-chart">' + rows.map((r, i) => '<div class="p-bar" style="--w:' + (num(r.value) / max * 100).toFixed(2) + '%">' + T('b', 'rows.' + i + '.label', r.label, 'p-bl') +
        '<span class="p-track"><i data-a="reveal"' + D(i, .3, .12) + '></i>' + T('span', 'rows.' + i + '.text', r.text, 'p-bv') + '</span></div>').join('') + '</div>';
      return psec('p-chartsl', d, c, ptitle(d) + '<div class="p-body">' + T0('h3', 'sub', d.sub, 'p-chsub', ' data-a="up" style="--d:.15s"') + bars + note(d) + '</div>');
    }
  };

  /* ---------- Kartlar ---------- */
  L.pcards = {
    name: 'Premium · Kartlar', desc: 'Başlık, giriş ve seçilebilir stilde kartlar', family: 'premium',
    fields: [F.design('v', 'Tasarım', [['grid', 'Kart ızgarası'], ['side', 'Metin solda, kartlar sağda']]), F.design('cs', 'Kart stili', CARD_STYLES),
      F.select('cols', 'Sütun', [['2', '2'], ['3', '3'], ['4', '4']]), ...base, F.text('title', 'Başlık'), F.area('lead', 'Giriş metni'),
      F.list('cards', 'Kartlar', cardItem, NEW_CARD, { max: 8 }), F.area('note', 'Dipnot / kaynak')],
    defaults: { v: 'grid', cs: 'serit', cols: '2', dark: false, kicker: 'Hizmetler', title: 'Kartlı içerik başlığı', lead: 'Kartların neyi anlattığını özetleyen bir cümle.',
      cards: [{ ...NEW_CARD, icon: 'box', h: 'Birinci kart', p: 'Kısa açıklama.' }, { ...NEW_CARD, icon: 'plug', h: 'İkinci kart', p: 'Kısa açıklama.' },
        { ...NEW_CARD, icon: 'grad', h: 'Üçüncü kart', p: 'Kısa açıklama.' }, { ...NEW_CARD, icon: 'wrench', h: 'Dördüncü kart', p: 'Kısa açıklama.' }], note: '' },
    render(d, c) {
      const cols = d.v === 'side' ? Math.min(2, +d.cols || 2) : (+d.cols || 2), rows = Math.ceil((d.cards || []).length / cols);
      const ch = d.cs === 'sade' || d.cs === 'cizgi' ? 0 : rows <= 1 ? 440 : rows === 2 ? 235 : 0;
      return psec('p-cardsl', d, c, ptitle(d) + '<div class="p-body' + (d.lead ? '' : ' nolead') + '">' + T0('p', 'lead', d.lead, 'p-lead', ' data-a="up" style="--d:.15s"') +
        pcards(d.cards, 'cards.', d.cs, cols, '', .25, ch ? ';--ch:' + ch + 'px' : '') + note(d) + '</div>');
    }
  };

  /* ---------- Bölüm arası ---------- */
  L.psection = {
    name: 'Premium · Bölüm', desc: 'Bölüm numarası, büyük başlık ve kısa metin', family: 'premium',
    fields: [F.design('v', 'Tasarım', [['left', 'Sola yaslı'], ['center', 'Ortalı'], ['image', 'Görselli']]), ...base,
      F.text('num', 'Bölüm numarası'), F.area('title', 'Başlık'), F.area('lead', 'Kısa metin'), F.image('image', 'Görsel (görselli tasarımda)')],
    defaults: { v: 'left', dark: true, kicker: 'Bölüm', num: '01', title: 'Bölüm başlığı', lead: 'Bu bölümde neler anlatılacağını özetleyen kısa bir cümle.', image: '' },
    render(d, c) {
      return psec('p-section', d, c, (d.v === 'image' ? im('image', d.image, 'p-cv-img') : '') + '<div class="p-sec-t">' + T0('div', 'num', d.num, 'p-num', ' data-a="up"') +
        '<h2 class="p-h1" data-a="up" style="--d:.15s"><span data-k="title">' + rich(d.title) + '</span></h2>' + T0('p', 'lead', d.lead, 'p-lead', ' data-a="up" style="--d:.3s"') + '</div>');
    }
  };

  /* ---------- İletişim ---------- */
  L.pcontact = {
    name: 'Premium · İletişim', desc: 'Kapanış başlığı, kişi ve iletişim bilgileri, görsel', family: 'premium',
    fields: [F.design('v', 'Tasarım', [['split', 'Görsel sağda'], ['mirror', 'Görsel solda'], ['center', 'Ortalı, görselsiz']]), ...base,
      F.area('title', 'Başlık'), F.area('lead', 'Metin'), F.text('name', 'Kişi | unvan (vurgulu)'), F.area('lines', 'İletişim satırları', { hint: 'Her satıra bir bilgi: telefon, e-posta, web…' }), F.image('image', 'Görsel')],
    defaults: { v: 'split', dark: true, kicker: 'İletişim', title: 'Birlikte doğru\nçözümü seçelim.', lead: 'İhtiyacınızı paylaşın; demo ve teklif planını birlikte oluşturalım.',
      name: 'Ad Soyad | Unvan', lines: '+90 000 000 00 00\nad@ornek.com\nornek.com', image: '' },
    render(d, c) {
      const media = d.v === 'center' ? '' : im('image', d.image, 'p-cv-img');
      return psec('p-contact', d, c, media + '<div class="p-ct-t"><h2 class="p-h1" data-a="up" style="--d:.1s"><span data-k="title">' + rich(d.title) + '</span></h2>' +
        T0('p', 'lead', d.lead, 'p-lead', ' data-a="up" style="--d:.25s"') + T0('p', 'name', d.name, 'p-tag', ' data-a="up" style="--d:.4s"') + T0('p', 'lines', d.lines, 'p-lines', ' data-a="up" style="--d:.5s"') + '</div>');
    }
  };

  /* ---------- CSS ---------- */
  window.SASONSA_SLIDES_CSS += String.raw`
/* ===== Koyu/açık zemin (slayt bazında) ===== */
.deck .slide.tone-alt { --bg: var(--alt-bg); --bg-rgb: var(--alt-bg-rgb); --bg-2: var(--alt-bg-2); --ink: var(--alt-ink); --ink-2: var(--alt-ink-2); --muted: var(--alt-muted); --faint: var(--alt-faint); --ghost: var(--alt-ghost);
  --accent: var(--alt-accent); --accent-rgb: var(--alt-accent-rgb); --line: var(--alt-line); --line-2: var(--alt-line-2); --card: var(--alt-card); --card-2: var(--alt-card-2); --glass: var(--alt-glass); --grid-c: var(--alt-grid-c);
  --rule: var(--alt-rule); --label: var(--alt-label); --panel: var(--alt-panel); --panel-ink: var(--alt-panel-ink); --panel-muted: var(--alt-panel-muted); --foot: var(--alt-foot); color: var(--ink); }

/* ===== Premium ailesi ===== */
.deck .slide.pm { padding: 0; display: block; background: var(--bg); font-family: var(--f-body); color: var(--ink); }
.deck .slide.pm::before { display: none; }
.deck .pm .p-top { position: absolute; left: 84px; right: 84px; top: 0; height: 98px; border-bottom: 2px solid var(--rule); font: 700 24px/1 var(--f-head); z-index: 3; }
.deck .pm .p-brand { position: absolute; left: 0; top: 46px; color: var(--ink); white-space: nowrap; }
.deck .pm .p-label { position: absolute; left: 1116px; top: 48px; font-size: 21px; color: var(--label); text-transform: uppercase; letter-spacing: .02em; white-space: nowrap; }
.deck .pm .p-foot { position: absolute; left: 84px; right: 84px; top: 1011px; border-top: 2px solid var(--rule); display: flex; justify-content: space-between; padding: 22px 42px 0 0; font: 400 19px/1 var(--f-body); color: var(--foot); z-index: 3; }
.deck .pm em { font-style: normal; color: var(--accent); }
.deck .pm .p-title { position: absolute; left: 84px; right: 84px; top: 136px; font: 900 72px/1.12 var(--f-head); letter-spacing: -.005em; color: var(--ink); }
.deck .pm .p-body { position: absolute; left: 84px; right: 84px; top: 270px; bottom: 110px; }
.deck .pm .p-lead { font-size: 44px; line-height: 1.3; color: var(--ink); }
.deck .pm .p-note { font-size: 23px; line-height: 1.35; color: var(--muted); }
.deck .pm .p-im { position: relative; margin: 0; overflow: hidden; background: var(--bg-2); }
.deck .pm .p-im img, .deck .pm .p-im .ph { display: block; width: 100%; height: 100%; object-fit: cover; }
.deck .pm .p-im .ph { display: grid; place-items: center; font-size: 24px; }
.deck .pm .p-im figcaption { position: absolute; left: 0; right: 0; bottom: 0; padding: 30px 16px 10px; font: 700 17px/1.2 var(--f-body); color: #fff; background: linear-gradient(transparent, rgba(0,0,0,.65)); }
.deck .pm .p-im figcaption:empty { display: none; }
.deck .pm .p-stat { font: 900 66px/1.05 var(--f-head); color: var(--accent); letter-spacing: -.005em; }
.deck .pm .p-sub { font-size: 28px; line-height: 1.3; margin-top: 8px; }

/* Kartlar */
.deck .pm .p-cards { display: grid; grid-template-columns: repeat(var(--cols, 3), minmax(0, 1fr)); gap: 44px 40px; align-content: start; }
.deck .pm .p-card { position: relative; min-width: 0; }
.deck .pm .p-card h3 { font: 700 38px/1.2 var(--f-head); color: var(--ink); }
.deck .pm .p-card p { font-size: 31px; line-height: 1.45; color: var(--muted); margin-top: 18px; }
.deck .pm .p-card .p-stat + h3, .deck .pm .p-card .p-sub + h3 { margin-top: 26px; }
.deck .pm .p-card .p-stat + p, .deck .pm .p-card .p-sub + p { margin-top: 28px; }
.deck .pm .p-card > :first-child { margin-top: 0; }
.deck .pm .cs-serit { background: var(--card); border-left: 10px solid var(--accent); padding: 40px 40px 44px 26px; border-radius: var(--radius); }
.deck .pm .cs-serit p { margin-top: 10px; }
.deck .pm .cs-koyu { background: var(--panel); color: var(--panel-ink); padding: 46px 40px 48px; border-radius: var(--radius); }
.deck .pm .cs-koyu h3, .deck .pm .cs-koyu .p-sub { color: var(--panel-ink); }
.deck .pm .cs-koyu p { color: var(--panel-ink); font-size: 33px; }
.deck .pm .cs-koyu .p-sub + p, .deck .pm .cs-koyu .p-stat + p { margin-top: 64px; }
.deck .pm .cs-cerceve { border: 2px solid var(--line-2); padding: 40px; border-radius: var(--radius); }
.deck .pm .cs-ikon { background: var(--card); padding: 32px 36px; border-radius: var(--radius); box-shadow: 0 1px 0 var(--line); }
.deck .pm .p-ico { width: 68px; height: 68px; display: grid; place-items: center; background: rgba(var(--accent-rgb), .14); color: var(--accent); margin-bottom: 20px; border-radius: calc(var(--radius) * .6); }
.deck .pm .p-ico svg { width: 38px; height: 38px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.deck .pm .cs-cizgi { border-top: 4px solid var(--accent); padding-top: 26px; }
.deck .pm .p-no { display: block; font: 900 26px/1 var(--f-head); color: var(--accent); letter-spacing: .08em; margin-bottom: 20px; }
.deck .pm .p-cards[style*="--cols:4"] .p-card h3 { font-size: 34px; }
.deck .pm .p-cards[style*="--cols:4"] .p-card p { font-size: 27px; }

/* Kapak · Bölüm · İletişim */
.deck .pm .p-cv-img { position: absolute; left: 839px; top: 127px; width: 997px; height: 844px; }
.deck .pm .p-cv-t, .deck .pm .p-sec-t, .deck .pm .p-ct-t { position: absolute; z-index: 2; }
.deck .pm .p-h1 { font: 900 98px/1.2 var(--f-head); letter-spacing: -.01em; color: var(--ink); }
.deck .p-cover .p-cv-t { left: 125px; top: 180px; width: 660px; }
.deck .p-cover.v-split .p-lead { max-width: 590px; }
.deck .p-cover .p-cv-t::before { content: ""; position: absolute; left: -41px; top: -11px; width: 10px; height: 108px; background: var(--accent); }
.deck .p-cover .p-lead { font-size: 42px; line-height: 1.36; margin-top: 72px; }
.deck .pm .p-tag { font: 700 34px/1.3 var(--f-head); color: var(--accent); }
.deck .p-cover .p-tag { margin-top: 100px; }
.deck .p-cover.v-mirror .p-cv-img, .deck .p-contact.v-mirror .p-cv-img, .deck .p-section.v-image .p-cv-img { left: 84px; }
.deck .p-cover.v-mirror .p-cv-img { width: 840px; }
.deck .p-cover.v-mirror .p-cv-t { left: 1010px; width: 780px; }
.deck .p-cover.v-full .p-cv-img { left: 0; top: 0; width: 1920px; height: 1080px; }
.deck .p-cover.v-full .p-cv-img::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, rgba(var(--bg-rgb), .96) 0, rgba(var(--bg-rgb), .82) 38%, rgba(var(--bg-rgb), .2) 75%, rgba(var(--bg-rgb), .05) 100%); pointer-events: none; }
.deck .p-cover.v-full .p-cv-t { width: 900px; }
.deck .p-cover.v-center .p-cv-t { left: 260px; right: 260px; width: auto; top: 50%; transform: translateY(-52%); text-align: center; }
.deck .p-cover.v-center .p-cv-t::before { left: 50%; top: -60px; width: 120px; height: 8px; margin-left: -60px; }
.deck .p-cover.v-center .p-h1 { font-size: 120px; }
.deck .p-cover.v-center .p-lead { margin-top: 50px; }
.deck .p-cover.v-center .p-tag { margin-top: 60px; }

.deck .p-section .p-sec-t { left: 84px; top: 50%; transform: translateY(-50%); width: 1300px; }
.deck .p-section .p-num { font: 900 200px/1 var(--f-head); color: var(--accent); margin-bottom: 30px; }
.deck .p-section .p-h1 { font-size: 110px; line-height: 1.1; }
.deck .p-section .p-lead { font-size: 40px; color: var(--muted); margin-top: 40px; max-width: 1100px; }
.deck .p-section.v-center .p-sec-t { left: 160px; right: 160px; width: auto; text-align: center; }
.deck .p-section.v-center .p-lead { margin-left: auto; margin-right: auto; }
.deck .p-section.v-image .p-cv-img { width: 840px; }
.deck .p-section.v-image .p-sec-t { left: 1010px; width: 826px; }
.deck .p-section.v-image .p-h1 { font-size: 90px; }

.deck .p-contact .p-ct-t { left: 84px; top: 186px; width: 900px; }
.deck .p-contact .p-h1 { font-size: 78px; line-height: 1.26; }
.deck .p-contact .p-cv-img { left: 1040px; width: 796px; }
.deck .p-contact .p-lead { font-size: 38px; line-height: 1.32; margin-top: 30px; max-width: 780px; }
.deck .p-contact .p-tag { margin-top: 96px; font-size: 36px; }
.deck .pm .p-lines { font-size: 36px; line-height: 1.18; margin-top: 34px; color: var(--ink); }
.deck .p-contact.v-mirror .p-ct-t { left: 960px; width: 860px; }
.deck .p-contact.v-center .p-ct-t { left: 200px; right: 200px; width: auto; text-align: center; top: 50%; transform: translateY(-50%); }

/* Giriş */
.deck .p-intro .p-body { display: grid; grid-template-columns: minmax(0, 1fr) 616px; grid-template-rows: 298px auto; column-gap: 110px; row-gap: 76px; top: 250px; }
.deck .p-intro .p-lead { grid-column: 1; grid-row: 1; padding-top: 28px; max-width: 960px; }
.deck .p-intro .p-statbox { grid-column: 2; grid-row: 1; background: var(--panel); color: var(--panel-ink); padding: 50px 50px; border-radius: var(--radius); }
.deck .p-intro .p-statbox .p-sub { color: var(--panel-ink); }
.deck .p-intro .p-row { grid-column: 1 / -1; grid-row: 2; padding-top: 14px; }
.deck .p-intro.v-statleft .p-body { grid-template-columns: 616px minmax(0, 1fr); }
.deck .p-intro.v-statleft .p-lead { grid-column: 2; }
.deck .p-intro.v-statleft .p-statbox { grid-column: 1; }
.deck .p-intro.v-plain .p-body { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto auto; row-gap: 110px; }
.deck .p-intro.v-plain .p-lead { max-width: 1500px; padding-top: 20px; }

/* Görsel + maddeler */
.deck .p-media .p-body { display: grid; grid-template-columns: 571px minmax(0, 1fr); column-gap: 66px; }
.deck .p-media .p-mediacol { display: flex; flex-direction: column; gap: 18px; min-height: 0; }
.deck .p-media .p-main { flex: 1; min-height: 0; }
.deck .p-media .p-cards { padding-top: 24px; row-gap: 80px; column-gap: 50px; }
.deck .p-media.v-grid .p-cards { grid-template-rows: repeat(2, 1fr); row-gap: 50px; }
.deck .p-media.v-right .p-body { grid-template-columns: minmax(0, 1fr) 571px; }
.deck .p-media.v-right .p-mediacol { order: 2; }
.deck .p-media.v-stack .p-body { grid-template-columns: 840px minmax(0, 1fr); column-gap: 56px; top: 279px; }
.deck .p-media.v-stack .p-main { flex: 0 0 421px; }
.deck .p-media .p-gal { flex: 1; display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 18px; min-height: 0; }
.deck .p-media.v-stack .p-cards { padding-top: 6px; row-gap: 118px; }
.deck .p-media.v-stack .p-cards.n4 { row-gap: 56px; }
.deck .p-media.v-stack .p-cards.n5, .deck .p-media.v-stack .p-cards.n6 { row-gap: 26px; }
.deck .p-media.v-stack .p-cards.n5 .p-card p, .deck .p-media.v-stack .p-cards.n6 .p-card p { margin-top: 6px; font-size: 27px; }
.deck .p-media.v-grid .p-cards.n5, .deck .p-media.v-grid .p-cards.n6, .deck .p-media.v-right .p-cards.n5, .deck .p-media.v-right .p-cards.n6 { grid-template-rows: none; row-gap: 40px; }
.deck .p-media.v-top .p-body { display: flex; flex-direction: column; gap: 50px; }
.deck .p-media.v-top .p-mediacol { flex: 0 0 340px; }
.deck .p-media.v-top .p-cards { padding-top: 0; }

/* Ürün */
.deck .p-product .p-body { display: grid; grid-template-columns: 1090px minmax(0, 1fr); column-gap: 46px; }
.deck .p-product .p-left { display: flex; flex-direction: column; min-height: 0; }
.deck .p-product .p-left > .p-main { flex: 0 0 620px; }
.deck .p-product .p-left .p-note { margin-top: 34px; }
.deck .p-product .p-right { display: flex; flex-direction: column; padding-top: 24px; min-width: 0; }
.deck .p-product .p-tagline { font: 700 44px/1.3 var(--f-head); color: var(--ink); margin-bottom: 50px; }
.deck .p-product .p-specs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 84px 36px; }
.deck .p-product .p-specs b { display: block; font: 900 68px/1.05 var(--f-head); color: var(--ink); white-space: nowrap; }
.deck .p-product .p-specs span { display: block; font-size: 28px; line-height: 1.3; color: var(--muted); margin-top: 12px; }
.deck .p-product .p-feat { font: 700 33px/1.3 var(--f-head); margin-top: 70px; }
.deck .p-product .p-desc { font-size: 33px; line-height: 1.32; margin-top: 70px; color: var(--ink); }
.deck .p-product .p-hl { font: 700 36px/1.25 var(--f-head); margin-top: 38px; }
.deck .p-product.v-mirror .p-body { grid-template-columns: minmax(0, 1fr) 1090px; }
.deck .p-product.v-mirror .p-left { order: 2; }
.deck .p-product.v-double .p-body { grid-template-columns: 1170px minmax(0, 1fr); column-gap: 46px; }
.deck .p-product.v-double .p-dbl { flex: 0 0 550px; display: grid; grid-template-columns: 801px 1fr; gap: 18px; min-height: 0; }
.deck .p-product.v-double .p-left .p-note { margin-top: 26px; }
.deck .p-product.v-double .p-specs { column-gap: 30px; }
.deck .p-product.v-double .p-specs b { font-size: 60px; }
.deck .p-product.v-gallery .p-left > .p-main { flex: 0 0 460px; }
.deck .p-product.v-gallery .p-gal { flex: 1; display: grid; grid-template-columns: 1.74fr 1fr 1fr; gap: 18px; margin-top: 18px; min-height: 0; }
.deck .p-product.v-gallery .p-gal.n1 { grid-template-columns: 1fr; }
.deck .p-product.v-gallery .p-gal.n2 { grid-template-columns: 1fr 1fr; }
.deck .p-product.v-gallery .p-right .p-note { margin-top: auto; font-size: 20px; }
.deck .p-product.v-gallery .p-desc { margin-top: 64px; }

/* Grafik */
.deck .p-chartsl .p-chsub { font: 700 42px/1.2 var(--f-head); margin-top: 0; }
.deck .p-chartsl .p-chart { margin-top: 62px; display: flex; flex-direction: column; gap: 63px; }
.deck .p-chartsl .p-bar { display: grid; grid-template-columns: 276px minmax(0, 1fr); align-items: center; height: 47px; }
.deck .p-chartsl .p-bl { font: 700 36px/1 var(--f-head); white-space: nowrap; }
.deck .p-chartsl .p-track { position: relative; display: flex; align-items: center; gap: 20px; max-width: 1060px; }
.deck .p-chartsl .p-track i { display: block; height: 47px; width: calc(var(--w) * .76); min-width: 4px; background: var(--accent); }
.deck .p-chartsl .p-bv { font: 700 35px/1 var(--f-head); white-space: nowrap; }
.deck .p-chartsl .p-note { position: absolute; left: 0; right: 0; top: 600px; font-size: 27px; }
.deck .p-chartsl.v-vbar .p-chart { flex-direction: row; align-items: flex-end; gap: 40px; height: 470px; margin-top: 40px; }
.deck .p-chartsl.v-vbar .p-bar { flex: 1; display: flex; flex-direction: column-reverse; align-items: stretch; height: 100%; gap: 18px; }
.deck .p-chartsl.v-vbar .p-bl { text-align: center; font-size: 30px; white-space: normal; line-height: 1.15; }
.deck .p-chartsl.v-vbar .p-track { flex: 1; flex-direction: column-reverse; justify-content: flex-start; gap: 14px; max-width: none; }
.deck .p-chartsl.v-vbar .p-track i { width: 100%; height: calc(var(--w) * .82); min-height: 4px; }
.deck .p-chartsl.v-vbar .p-bv { font-size: 34px; }
.deck .p-chartsl.v-vbar .p-note { top: 640px; }

/* Kartlar yerleşimi */
.deck .p-cardsl .p-body { display: flex; flex-direction: column; }
.deck .p-cardsl .p-lead { color: var(--muted); font-size: 42px; margin-top: 0; }
.deck .p-cardsl .p-cards { margin-top: 80px; grid-auto-rows: minmax(var(--ch, 0px), auto); gap: 44px 40px; }
.deck .p-cardsl .p-body.nolead .p-cards { margin-top: 10px; }
.deck .p-cardsl .p-note { margin-top: 36px; font-size: 26px; }
.deck .p-cardsl .p-cards:has(.cs-sade), .deck .p-cardsl .p-cards:has(.cs-cizgi) { gap: 70px 50px; }
.deck .p-cardsl.v-side .p-body { display: grid; grid-template-columns: 560px minmax(0, 1fr); grid-template-rows: 1fr auto; column-gap: 70px; }
.deck .p-cardsl.v-side .p-lead { grid-column: 1; grid-row: 1; margin-top: 10px; }
.deck .p-cardsl.v-side .p-cards { grid-column: 2; grid-row: 1; margin-top: 0; }
.deck .p-cardsl.v-side .p-note { grid-column: 1 / -1; grid-row: 2; }

/* Kart yoğunluğu: satır sayısı arttıkça kartlar küçülür */
.deck .pm .p-cards.r2.hs .p-stat { font-size: 52px; }
.deck .pm .p-cards.r2.hs .p-sub { font-size: 25px; margin-top: 4px; }
.deck .pm .p-cards.r2.hs .p-card p { font-size: 27px; margin-top: 12px; }
.deck .pm .p-cards.r2.hs .p-card .p-stat + h3, .deck .pm .p-cards.r2.hs .p-card .p-sub + h3 { margin-top: 12px; }
.deck .pm .p-cards.r2.hs .cs-koyu .p-sub + p, .deck .pm .p-cards.r2.hs .cs-koyu .p-stat + p { margin-top: 18px; }
.deck .pm .p-cards.r2.hs .p-card h3 { font-size: 32px; }
.deck .pm .p-cards.r2.hs > .p-card { padding-top: 26px; padding-bottom: 26px; }
.deck .pm .p-cards.r2.hs > .cs-cizgi, .deck .pm .p-cards.r2.hs > .cs-sade { padding-bottom: 0; }
.deck .pm .p-cards.r2.hs .p-ico, .deck .pm .p-cards.r3 .p-ico { width: 50px; height: 50px; margin-bottom: 10px; }
.deck .pm .p-cards.r2.hs .p-ico svg, .deck .pm .p-cards.r3 .p-ico svg { width: 28px; height: 28px; }
.deck .pm .p-cards.hs .cs-ikon .p-ico, .deck .pm .p-cards.r2 .cs-ikon .p-ico, .deck .pm .p-cards.r3 .cs-ikon .p-ico { position: absolute; right: 22px; top: 22px; margin: 0; }
.deck .pm .p-cards.hs .cs-ikon .p-stat, .deck .pm .p-cards.r2 .cs-ikon h3, .deck .pm .p-cards.r3 .cs-ikon h3 { padding-right: 64px; }
.deck .p-cardsl .p-cards.r2.hs:has(.cs-sade), .deck .p-cardsl .p-cards.r2.hs:has(.cs-cizgi) { row-gap: 44px; }
.deck .pm .p-cards.r3 { row-gap: 18px !important; column-gap: 28px !important; }
.deck .pm .p-cards.r3 > .p-card { padding-top: 18px; padding-bottom: 18px; }
.deck .pm .p-cards.r3 > .cs-cizgi { padding-top: 14px; padding-bottom: 0; }
.deck .pm .p-cards.r3 > .cs-sade { padding: 0; }
.deck .pm .p-cards.r3 .p-card h3 { font-size: 29px; }
.deck .pm .p-cards.r3 .p-card p { font-size: 24px; line-height: 1.35; margin-top: 6px; }
.deck .pm .p-cards.r3 .p-stat { font-size: 40px; }
.deck .pm .p-cards.r3 .p-sub { font-size: 22px; margin-top: 2px; }
.deck .pm .p-cards.r3 .p-card .p-stat + h3, .deck .pm .p-cards.r3 .p-card .p-sub + h3 { margin-top: 6px; }
.deck .pm .p-cards.r3 .cs-koyu .p-sub + p, .deck .pm .p-cards.r3 .cs-koyu .p-stat + p { margin-top: 10px; }
.deck .pm .p-cards.r3 .p-no { margin-bottom: 8px; font-size: 22px; }
.deck .p-cardsl .p-body:has(.p-cards.r3) .p-cards { margin-top: 34px; }
.deck .p-cardsl .p-body:has(.p-cards.r3) .p-note { margin-top: 18px; font-size: 22px; }
.deck .p-media .p-body { grid-template-rows: minmax(0, 1fr); }
.deck .p-media .cs-ikon, .deck .p-media .cs-serit, .deck .p-media .cs-koyu, .deck .p-media .cs-cerceve { padding: 24px 28px; }
.deck .p-media .p-cards.n4 .p-ico { width: 52px; height: 52px; margin-bottom: 12px; }
.deck .p-media .p-cards.n4 .p-ico svg { width: 30px; height: 30px; }
.deck.static .pm .p-chart [data-a="reveal"] { clip-path: none !important; }
`;
})();
