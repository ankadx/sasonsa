/* Sasonsa · slayt yerleşimleri
   Her yerleşim: ad, alan şeması (sağ paneldeki form), varsayılan içerik ve render().
   render() çıktısındaki data-k="yol" öğeleri tuval üzerinde doğrudan düzenlenebilir,
   data-img="yol" öğelerine tıklanınca görsel seçilir. Metinde *yıldız* arası vurgulanır. */
(() => {
  const ICONS = {
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    layers: '<path d="M12 3 2 8l10 5 10-5-10-5Z"/><path d="m2 13 10 5 10-5"/><path d="m2 17.5 10 5 10-5" opacity=".5"/>',
    play: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="m10 8 5 2.5-5 2.5Z"/><path d="M8 21h8"/>',
    doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5"/><path d="m9 14 2 2 4-4"/>',
    cart: '<path d="M3 4h2l2.4 11h11l2-8H6.3"/><circle cx="9" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/>',
    cam: '<path d="M4 8h3l2-3h6l2 3h3v11H4Z"/><circle cx="12" cy="13" r="3.5"/>',
    grad: '<path d="m2 9 10-5 10 5-10 5Z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/><path d="M22 9v6"/>',
    wrench: '<path d="M14.7 6.3a4 4 0 0 0 5 5L21 13l-8 8-3-3 6.3-6.3a4 4 0 0 0-5-5L9 5l2-2Z"/><path d="m3 21 6-6"/>',
    leaf: '<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15"/><path d="M5 19 13 11"/>',
    scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><path d="M7 12h10"/>',
    city: '<path d="M3 21h18"/><path d="M5 21V9l5-3v15"/><path d="M10 21V4l9 4v13"/><path d="M13 10h3M13 14h3M13 18h3"/>',
    flame: '<path d="M12 22c4 0 7-3 7-7 0-5-5-7-5-12-3 2-5 5-5 8-1-1-2-2-2-4-2 2-2 5-2 8 0 4 3 7 7 7Z"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7Z"/>',
    crane: '<path d="M6 21V5h1l13 3"/><path d="M6 5 3 8h4"/><path d="M17 8v5"/><rect x="15" y="13" width="4" height="3"/><path d="M3 21h8"/>',
    mine: '<path d="M2 20 9 9l4 6 3-4 6 9Z"/><circle cx="17" cy="5" r="2"/>',
    box: '<path d="m3 7 9-4 9 4-9 4Z"/><path d="M3 7v10l9 4 9-4V7"/><path d="M12 11v10"/>',
    gen: '<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M7 7V4h10v3"/><path d="m12 10-2 3h4l-2 3"/>',
    plug: '<path d="M9 2v5M15 2v5"/><path d="M6 7h12v4a6 6 0 0 1-12 0Z"/><path d="M12 17v5"/>',
    rc: '<rect x="3" y="9" width="18" height="11" rx="3"/><path d="M8 9V4M16 9V4"/><circle cx="8" cy="14.5" r="1.5"/><circle cx="16" cy="14.5" r="1.5"/>',
    prop: '<circle cx="12" cy="12" r="2"/><path d="M12 10c-1-4-4-7-7-7 0 3 3 6 7 7ZM14 12c4-1 7-4 7-7-3 0-6 3-7 7ZM12 14c1 4 4 7 7 7 0-3-3-6-7-7ZM10 12c-4 1-7 4-7 7 3 0 6-3 7-7Z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    badge: '<path d="m12 2 2.4 1.8 3-.2.9 2.9 2.5 1.7-1 2.8 1 2.8-2.5 1.7-.9 2.9-3-.2L12 22l-2.4-1.8-3 .2-.9-2.9-2.5-1.7 1-2.8-1-2.8 2.5-1.7.9-2.9 3 .2Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"/>',
    pin: '<path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/>',
    chart: '<path d="M3 21h18"/><path d="M6 17v-5M11 17V7M16 17v-8M21 17V4"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.6c2 .7 3.2 2.5 3.6 5.4"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6Z"/><path d="m9 12 2 2 4-4"/>',
    rocket: '<path d="M5 15c-1.5 1.5-2 4-2 6 2 0 4.5-.5 6-2"/><path d="M9 15 6 12c2-6 7-9 14-9 0 7-3 12-9 14Z"/><circle cx="15" cy="9" r="1.6"/>',
    idea: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3Z"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'
  };
  const ICON_NAMES = {
    target: 'Hedef', layers: 'Katman', play: 'Oynat / Demo', doc: 'Belge', cart: 'Sepet', cam: 'Kamera', grad: 'Eğitim', wrench: 'Servis',
    leaf: 'Yaprak', scan: 'Tarama', city: 'Şehir', flame: 'Alev', bolt: 'Enerji', crane: 'İnşaat', mine: 'Maden', box: 'Kutu', gen: 'Jeneratör',
    plug: 'Şarj', rc: 'Kumanda', prop: 'Pervane', clock: 'Saat', badge: 'Rozet', mail: 'E-posta', globe: 'Web', phone: 'Telefon', pin: 'Konum',
    chart: 'Grafik', users: 'Ekip', shield: 'Güvenlik', rocket: 'Roket', idea: 'Fikir', star: 'Yıldız', check: 'Onay', ext: 'Bağlantı'
  };
  const icon = n => '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[n] || ICONS.star) + '</svg>';

  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const rich = s => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>').replace(/\n/g, '<br>');
  const plain = s => String(s == null ? '' : s).replace(/\*/g, '');
  const isNum = s => /^\d+$/.test(String(s || '').trim());
  const D = (i, base = 0, step = .1) => ' style="--d:' + (+(base + i * step).toFixed(2)) + 's"';
  // Düzenlenebilir metin öğesi
  const T = (tag, k, v, cls = '', extra = '') => '<' + tag + (cls ? ' class="' + cls + '"' : '') + ' data-k="' + k + '"' + extra + '>' + rich(v) + '</' + tag + '>';
  const count = (k, v, cls = '') => '<span' + (cls ? ' class="' + cls + '"' : '') + ' data-k="' + k + '"' + (isNum(v) ? ' data-count="' + esc(v) + '"' : '') + '>' + esc(v) + '</span>';
  const img = (k, src, alt = '') => src
    ? '<img data-img="' + k + '" src="' + esc(src) + '" alt="' + esc(alt) + '">'
    : '<div class="ph" data-img="' + k + '">Görsel ekle</div>';
  const foot = c => c.footer == null ? '' : '<div class="foot"><span>' + esc(c.footer).replace(/ \/ /g, ' <b>/</b> ') + '</span><span class="pg">' + String(c.i + 1).padStart(2, '0') + ' / ' + String(c.total).padStart(2, '0') + '</span></div>';
  const kick = (d, delay = 0) => d.kicker ? T('span', 'kicker', d.kicker, 'kicker', ' data-a="up"' + (delay ? ' style="--d:' + delay + 's"' : '')) : '';
  const head = (d, tag = 'h2') => d.title ? T(tag, 'title', d.title, 'title', ' data-a="up" style="--d:.1s"') : '';
  const lead = d => d.lead ? T('p', 'lead', d.lead, 'lead', ' data-a="up" style="--d:.2s"') : '';
  const sec = (cls, title, inner) => '<section class="slide ' + cls + '" data-title="' + esc(plain(title)) + '">' + inner + '</section>';

  // Alan yardımcıları (şema)
  const F = {
    text: (k, label, o = {}) => ({ k, label, type: 'text', ...o }),
    area: (k, label, o = {}) => ({ k, label, type: 'area', ...o }),
    image: (k, label, o = {}) => ({ k, label, type: 'image', ...o }),
    icon: (k, label = 'İkon') => ({ k, label, type: 'icon' }),
    bool: (k, label) => ({ k, label, type: 'bool' }),
    select: (k, label, options) => ({ k, label, type: 'select', options }),
    list: (k, label, item, add, o = {}) => ({ k, label, type: 'list', item, add, ...o })
  };
  const RICH = { hint: '*yıldız* arası vurgulanır' };

  const L = {};

  L.cover = {
    name: 'Kapak', desc: 'Logo, büyük başlık, etiketler ve sağda görsel',
    fields: [
      F.image('logo', 'Logo', { hint: 'SVG/PNG. SVG logolar şablon rengine uyar.', svg: true }),
      F.text('kicker', 'Üst satır'), F.text('h1', 'Başlık'), F.text('h1b', 'Başlık 2. satır (vurgulu)'), F.text('sub', 'Alt başlık'),
      F.list('chips', 'Etiketler', [F.text('t', 'Etiket')], { t: 'Yeni etiket' }),
      F.image('image', 'Arka plan görseli'),
      F.bool('reticle', 'Hedef işareti animasyonu'), F.text('tag1', 'Hedef etiketi'), F.text('tag2', 'Hedef alt etiketi')
    ],
    defaults: { logo: '', kicker: 'Şirket adı', h1: 'Sunum başlığı', h1b: 'Vurgulu alt satır', sub: 'Kısa bir açıklama cümlesi', chips: [{ t: 'Ürün A' }, { t: 'Ürün B' }, { t: 'Hizmet C' }], image: '', reticle: false, tag1: 'HEDEF', tag2: 'ALT BAŞLIK' },
    render(d, c) {
      const logo = d.logo ? '<div class="logo" data-a="up" style="--d:.1s" data-img="logo">' + (d.logo.trim().startsWith('<svg') ? d.logo : '<img src="' + esc(d.logo) + '" alt="Logo">') + '</div>' : '';
      const ret = d.reticle ? '<div class="scan"></div><div class="reticle" data-a="zoom" style="--d:.9s"><svg viewBox="0 0 300 300" aria-hidden="true"><g class="spin"><circle cx="150" cy="150" r="140" fill="none" stroke="currentColor" style="color:var(--accent)" stroke-width="2" stroke-dasharray="4 14" opacity=".9"/></g><g class="spin-r"><circle cx="150" cy="150" r="112" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="60 30" opacity=".45"/></g><path d="M150 0v34M150 266v34M0 150h34M266 150h34" stroke="currentColor" style="color:var(--accent)" stroke-width="2"/><circle cx="150" cy="150" r="4" fill="currentColor" style="color:var(--accent)"/></svg><div class="tag">' + T('span', 'tag1', d.tag1) + '<small data-k="tag2">' + rich(d.tag2) + '</small></div></div>' : '';
      return sec('s-cover', d.h1, '<div class="bg">' + img('image', d.image) + '</div>' + ret + logo +
        (d.kicker ? T('div', 'kicker', d.kicker, 'kicker group', ' data-a="up" style="--d:.25s"') : '') +
        '<h1 data-a="up" style="--d:.4s"><span data-k="h1" style="display:inline;color:inherit">' + rich(d.h1) + '</span>' + (d.h1b ? T('span', 'h1b', d.h1b) : '') + '</h1>' +
        (d.sub ? T('p', 'sub', d.sub, 'sub', ' data-a="up" style="--d:.55s"') : '') +
        '<div class="chips">' + (d.chips || []).map((x, i) => '<span class="chip" data-a="up"' + D(i, .7, .08) + '><i>●</i><span data-k="chips.' + i + '.t">' + rich(x.t) + '</span></span>').join('') + '</div>');
    }
  };

  L.about = {
    name: 'Kurumsal', desc: 'Paragraflar, organizasyon oku ve büyük rakam',
    fields: [F.text('kicker', 'Üst satır'), F.text('title', 'Başlık', RICH),
      F.list('paras', 'Paragraflar', [F.area('t', 'Metin')], { t: 'Yeni paragraf.' }),
      F.text('org1', 'Organizasyon: üst'), F.text('org2', 'Organizasyon: alt (vurgulu)'),
      F.text('big', 'Büyük rakam'), F.text('bigCap', 'Rakam başlığı'), F.text('bigSub', 'Rakam açıklaması')],
    defaults: { kicker: 'Hakkımızda', title: 'Biz *kimiz?*', paras: [{ t: 'Şirketinizi bir iki cümleyle tanıtın.' }, { t: 'Ne yaptığınızı ve kime hizmet verdiğinizi anlatın.' }], org1: 'Ana şirket', org2: 'Marka', big: '10+', bigCap: 'Yıllık deneyim', bigSub: 'Kısa bir açıklama' },
    render(d, c) {
      return sec('s-about', d.title, '<div>' + kick(d) + head(d) +
        (d.paras || []).map((p, i) => T('p', 'paras.' + i + '.t', p.t, 'para', ' data-a="up"' + D(i, .25))).join('') +
        (d.org1 || d.org2 ? '<div class="org" data-a="up" style="--d:.5s">' + (d.org1 ? T('span', 'org1', d.org1) + '<i></i>' : '') + T('span', 'org2', d.org2, 'on') + '</div>' : '') +
        '</div><div data-a="zoom" style="--d:.3s"><div class="big"><span data-k="big">' + esc(d.big) + '</span><b>' + esc(d.big) + '</b></div><div class="big-cap"><span data-k="bigCap">' + rich(d.bigCap) + '</span><small data-k="bigSub">' + rich(d.bigSub) + '</small></div></div>' + foot(c));
    }
  };

  const cardFields = [F.icon('icon'), F.text('h', 'Başlık'), F.area('p', 'Açıklama'), F.text('stat', 'Büyük sayı (isteğe bağlı)'), F.text('unit', 'Sayı birimi'), F.text('stat2', 'Sayı altı satır')];
  const card = (x, i, base, numbered, d0 = .3) => '<div class="card" data-a="up"' + D(i, d0) + '>' +
    (numbered ? '<span class="no">' + String(i + 1).padStart(2, '0') + '</span>' : '') +
    '<div class="ico" data-icon="' + base + i + '.icon">' + icon(x.icon) + '</div>' +
    (x.stat ? '<div class="stat">' + count(base + i + '.stat', x.stat) + (x.unit ? '<small data-k="' + base + i + '.unit">' + esc(x.unit) + '</small>' : '') + '</div>' : '') +
    (x.stat2 ? T('div', base + i + '.stat2', x.stat2, 'stat-2') : '') +
    '<div>' + T('h3', base + i + '.h', x.h) + T('p', base + i + '.p', x.p) + '</div></div>';

  L.cards = {
    name: 'Kartlar', desc: 'Başlık ve 2–4 sütun ikonlu kart',
    fields: [F.text('kicker', 'Üst satır'), F.text('title', 'Başlık', RICH), F.area('lead', 'Giriş metni'),
      F.select('cols', 'Sütun', [['2', '2'], ['3', '3'], ['4', '4']]), F.select('style', 'Kart düzeni', [['stack', 'Dikey'], ['row', 'Yatay (ikon solda)']]),
      F.bool('numbered', 'Numara göster'), F.bool('tall', 'Uzun kartlar'),
      F.list('cards', 'Kartlar', cardFields, { icon: 'star', h: 'Yeni kart', p: 'Kısa açıklama.' }),
      F.area('src', 'Dipnot / kaynak')],
    defaults: { kicker: 'Yaklaşımımız', title: 'Neden *biz?*', lead: 'Bir cümlelik özet.', cols: '3', style: 'stack', numbered: true, tall: false,
      cards: [{ icon: 'target', h: 'Odak', p: 'Birinci güçlü yanınız.' }, { icon: 'users', h: 'Ekip', p: 'İkinci güçlü yanınız.' }, { icon: 'shield', h: 'Güven', p: 'Üçüncü güçlü yanınız.' }], src: '' },
    render(d, c) {
      const cls = 'cards' + (d.style === 'row' ? ' row' : '') + (d.tall ? ' tall' : '');
      return sec('s-cards', d.title, kick(d) + head(d) + lead(d) +
        '<div class="' + cls + '" style="--cols:' + (d.cols || 3) + (d.lead ? '' : ';margin-top:54px') + '">' + (d.cards || []).map((x, i) => card(x, i, 'cards.', d.numbered, .25)).join('') + '</div>' +
        (d.src ? T('p', 'src', d.src, 'src', ' data-a="up" style="--d:.6s"') : '') + foot(c));
    }
  };

  L.steps = {
    name: 'Süreç', desc: 'Numaralı adımlar ve ilerleme çizgisi',
    fields: [F.text('kicker', 'Üst satır'), F.text('title', 'Başlık', RICH), F.area('lead', 'Giriş metni'),
      F.list('steps', 'Adımlar', [F.text('h', 'Başlık'), F.area('p', 'Açıklama')], { h: 'Yeni adım', p: 'Adımın açıklaması.' }, { max: 5 })],
    defaults: { kicker: 'Süreç', title: 'Nasıl *çalışıyoruz?*', lead: 'Süreci kısaca özetleyin.', steps: [{ h: 'Dinliyoruz', p: 'İhtiyacı birlikte belirliyoruz.' }, { h: 'Planlıyoruz', p: 'Çözümü tasarlıyoruz.' }, { h: 'Teslim ediyoruz', p: 'Uygulayıp destek veriyoruz.' }] },
    render(d, c) {
      return sec('s-steps', d.title, kick(d) + head(d) + lead(d) + '<div class="steps" style="--cols:' + Math.max(1, (d.steps || []).length) + '"><div class="rail"><b></b></div>' +
        (d.steps || []).map((s, i) => '<div class="step" data-a="up"' + D(i, .5, .6) + '><div class="dot">' + (i + 1) + '</div>' + T('h3', 'steps.' + i + '.h', s.h) + T('p', 'steps.' + i + '.p', s.p) + '</div>').join('') + '</div>' + foot(c));
    }
  };

  L.section = {
    name: 'Bölüm başlığı', desc: 'Büyük başlık ve kısa metin',
    fields: [F.text('kicker', 'Üst satır'), F.text('title', 'Başlık', RICH), F.area('lead', 'Metin')],
    defaults: { kicker: 'Bölüm 02', title: 'Yeni bir *bölüm*', lead: 'Bu bölümde neyi anlatacağınızı yazın.' },
    render(d, c) { return sec('s-section', d.title, kick(d) + head(d) + lead(d) + foot(c)); }
  };

  L.sector = {
    name: 'Görsel + kartlar', desc: 'Solda başlıklı görsel, sağda 4 kart',
    fields: [F.image('image', 'Görsel'), F.text('kicker', 'Üst satır'), F.text('title', 'Başlık', RICH),
      F.list('cards', 'Kartlar', [F.icon('icon'), F.text('h', 'Başlık'), F.area('p', 'Açıklama')], { icon: 'star', h: 'Yeni kart', p: 'Kısa açıklama.' }, { max: 6 })],
    defaults: { image: '', kicker: 'Çözümler', title: 'Sektörel *çözümler*', cards: [{ icon: 'leaf', h: 'Tarım', p: 'Açıklama.' }, { icon: 'city', h: 'Kamu', p: 'Açıklama.' }, { icon: 'bolt', h: 'Enerji', p: 'Açıklama.' }, { icon: 'crane', h: 'İnşaat', p: 'Açıklama.' }] },
    render(d, c) {
      return sec('s-sector', d.title, '<div class="side" data-a="reveal">' + img('image', d.image) + '<div class="cap">' + (d.kicker ? T('span', 'kicker', d.kicker, 'kicker') : '') + T('h2', 'title', d.title, 'title') + '</div></div>' +
        '<div class="cards">' + (d.cards || []).map((x, i) => card(x, i, 'cards.', true)).join('') + '</div>' + foot(c));
    }
  };

  L.product = {
    name: 'Ürün', desc: 'Yarım sayfa görsel, özellikler ve not kutusu',
    fields: [F.image('image', 'Ürün görseli'), F.text('badge', 'Görsel üstü büyük yazı'), F.text('unit', 'Büyük yazı birimi'),
      F.bool('flip', 'Görsel sağda'), F.bool('dense', 'Sıkı yerleşim'),
      F.text('kicker', 'Üst satır'), F.text('title', 'Başlık', RICH), F.text('type', 'Etiket'), F.area('desc', 'Açıklama'),
      F.list('specs', 'Özellikler', [F.text('b', 'Değer'), F.text('s', 'Açıklama')], { b: 'Değer', s: 'Özellik' }, { max: 4 }),
      F.list('payloads', 'Küçük görseller', [F.image('image', 'Görsel'), F.text('cap', 'Alt yazı')], { image: '', cap: 'Başlık' }, { max: 3 }),
      F.text('focusH', 'Not başlığı'), F.area('focusP', 'Not metni'), F.text('linkText', 'Bağlantı metni'), F.text('linkUrl', 'Bağlantı adresi')],
    defaults: { image: '', badge: 'X1', unit: '', flip: false, dense: false, kicker: 'Ürün portföyü', title: 'Ürün *adı*', type: 'Kategori', desc: 'Ürünü bir cümleyle anlatın.',
      specs: [{ b: '100 km', s: 'Menzil' }, { b: '2 saat', s: 'Süre' }], payloads: [], focusH: 'Öne çıkan', focusP: 'Müşteriye vaat ettiğiniz değer.', linkText: '', linkUrl: '' },
    render(d, c) {
      const badge = d.badge ? '<div class="badge' + (isNum(d.badge) ? '' : ' txt') + '">' + count('badge', d.badge) + (d.unit ? '<small data-k="unit">' + esc(d.unit) + '</small>' : '') + '</div>' : '';
      return sec('s-prod' + (d.flip ? ' flip' : '') + (d.dense ? ' dense' : ''), d.title,
        '<div class="media" data-a="reveal">' + img('image', d.image) + badge + '</div><div class="body">' +
        (d.kicker ? T('span', 'kicker', d.kicker, 'kicker', ' data-a="up" style="--d:.2s"') : '') +
        T('h2', 'title', d.title, 'title', ' data-a="up" style="--d:.3s"') +
        (d.type ? T('span', 'type', d.type, 'type', ' data-a="up" style="--d:.4s"') : '') +
        (d.desc ? T('p', 'desc', d.desc, 'desc', ' data-a="up" style="--d:.45s"') : '') +
        ((d.specs || []).length ? '<div class="specs">' + d.specs.map((s, i) => '<div class="spec' + (String(s.b).length > 14 ? ' q' : '') + '" data-a="up"' + D(i, .55, .07) + '>' + T('b', 'specs.' + i + '.b', s.b) + T('span', 'specs.' + i + '.s', s.s) + '</div>').join('') + '</div>' : '') +
        ((d.payloads || []).length ? '<div class="payloads">' + d.payloads.map((p, i) => '<figure data-a="up"' + D(i, .7, .08) + '>' + img('payloads.' + i + '.image', p.image, p.cap) + T('figcaption', 'payloads.' + i + '.cap', p.cap) + '</figure>').join('') + '</div>' : '') +
        (d.focusH || d.focusP ? '<div class="focus" data-a="up" style="--d:.8s">' + T('h4', 'focusH', d.focusH) + T('p', 'focusP', d.focusP) + '</div>' : '') +
        (d.linkText ? '<a class="ext" href="' + esc(d.linkUrl || '#') + '" target="_blank" rel="noopener" data-a="up" style="--d:.9s"><span data-k="linkText">' + esc(d.linkText) + '</span> ' + icon('ext') + '</a>' : '') +
        '</div>' + foot(c));
    }
  };

  L.pack = {
    name: 'Paket', desc: 'Paket kutuları, batarya göstergesi ve ortak içerik',
    fields: [F.text('kicker', 'Üst satır'), F.text('title', 'Başlık', RICH),
      F.list('packs', 'Paketler', [F.text('cap', 'Büyük değer'), F.text('unit', 'Birim'), F.text('h', 'Başlık'), F.area('p', 'Açıklama'), F.text('batts', 'Gösterge sayısı'), F.text('opt', 'Opsiyonel gösterge sayısı'), F.text('battLabel', 'Gösterge etiketi')],
        { cap: '1', unit: '', h: 'Yeni paket', p: 'Paket içeriği.', batts: '2', opt: '0', battLabel: '' }, { max: 3 }),
      F.text('sharedH', 'Ortak içerik başlığı'),
      F.list('shared', 'Ortak içerik', [F.icon('icon'), F.text('t', 'Metin')], { icon: 'check', t: 'Yeni öğe' }, { max: 4 }),
      F.area('src', 'Dipnot / kaynak')],
    defaults: { kicker: 'Paketler', title: 'Hazır *paketler*', packs: [{ cap: '1', unit: 'x', h: 'Başlangıç', p: 'Temel içerik.', batts: '1', opt: '0', battLabel: '' }, { cap: '3', unit: 'x', h: 'Profesyonel', p: 'Genişletilmiş içerik.', batts: '3', opt: '1', battLabel: '3 adet + opsiyonel' }],
      sharedH: 'Tüm paketlerde', shared: [{ icon: 'check', t: 'Kurulum' }, { icon: 'grad', t: 'Eğitim' }, { icon: 'wrench', t: 'Servis' }, { icon: 'badge', t: 'Garanti' }], src: '' },
    render(d, c) {
      const pk = (p, i) => {
        const n = Math.min(8, +p.batts || 0), o = Math.min(4, +p.opt || 0);
        return '<div class="pk" data-a="up"' + D(i, .25) + '><div class="cap">' + count('packs.' + i + '.cap', p.cap) + (p.unit ? '<small data-k="packs.' + i + '.unit">' + esc(p.unit) + '</small>' : '') + '</div>' +
          T('h3', 'packs.' + i + '.h', p.h) + T('p', 'packs.' + i + '.p', p.p) +
          (n + o ? '<div class="batts">' + Array.from({ length: n }, (_, j) => '<div class="batt"><i style="--d:' + (.6 + j * .2 + i * .1).toFixed(1) + 's"></i></div>').join('') + Array.from({ length: o }, () => '<div class="batt opt"><i></i></div>').join('') + (p.battLabel ? T('span', 'packs.' + i + '.battLabel', p.battLabel) : '') + '</div>' : '') + '</div>';
      };
      return sec('s-pack', d.title, kick(d) + head(d) + '<div class="pack" style="--cols:' + Math.max(1, (d.packs || []).length) + '">' + (d.packs || []).map(pk).join('') + '</div>' +
        ((d.shared || []).length ? '<div class="shared" data-a="up" style="--d:.5s">' + T('h4', 'sharedH', d.sharedH) + '<ul style="--cols:' + d.shared.length + '">' + d.shared.map((s, i) => '<li><span class="ico" data-icon="shared.' + i + '.icon">' + icon(s.icon) + '</span>' + T('span', 'shared.' + i + '.t', s.t) + '</li>').join('') + '</ul></div>' : '') +
        (d.src ? T('p', 'src', d.src, 'src', ' data-a="up" style="--d:.6s"') : '') + foot(c));
    }
  };

  L.contact = {
    name: 'İletişim', desc: 'Adımlar ve kişi kartı',
    fields: [F.image('image', 'Arka plan görseli'), F.text('kicker', 'Üst satır'), F.text('title', 'Başlık', RICH),
      F.list('howto', 'Adımlar', [F.text('t', 'Metin')], { t: 'Yeni adım' }, { max: 5 }),
      F.text('initials', 'Baş harfler'), F.text('name', 'Ad soyad'), F.text('role', 'Unvan / şirket'),
      F.list('links', 'Bağlantılar', [F.icon('icon'), F.text('t', 'Görünen metin'), F.text('url', 'Adres (mailto:, tel:, https://)')], { icon: 'globe', t: 'ornek.com', url: 'https://ornek.com' }, { max: 4 })],
    defaults: { image: '', kicker: 'İletişim', title: 'Birlikte *çalışalım*', howto: [{ t: 'İhtiyacınızı paylaşın' }, { t: 'Görüşme planlayalım' }, { t: 'Teklifimizi alın' }], initials: 'AS', name: 'Ad Soyad', role: 'Unvan · Şirket',
      links: [{ icon: 'mail', t: 'ad@ornek.com', url: 'mailto:ad@ornek.com' }, { icon: 'phone', t: '+90 000 000 00 00', url: 'tel:+900000000000' }, { icon: 'globe', t: 'ornek.com', url: 'https://ornek.com' }] },
    render(d, c) {
      return sec('s-contact', d.title, (d.image ? '<div class="bg">' + img('image', d.image) + '</div>' : '') + '<div>' + kick(d) + head(d) +
        '<ol class="howto">' + (d.howto || []).map((h, i) => '<li data-a="left"' + D(i, .3) + '><b>' + (i + 1) + '</b>' + T('span', 'howto.' + i + '.t', h.t) + '</li>').join('') + '</ol></div>' +
        '<div class="person" data-a="right" style="--d:.35s"><div class="av" data-k="initials">' + esc(d.initials) + '</div>' + T('h3', 'name', d.name) + T('p', 'role', d.role, 'role') +
        '<ul>' + (d.links || []).map((l, i) => '<li><a href="' + esc(l.url || '#') + '" target="_blank" rel="noopener"><span class="ico-l" data-icon="links.' + i + '.icon">' + icon(l.icon) + '</span><span data-k="links.' + i + '.t">' + esc(l.t) + '</span></a></li>').join('') + '</ul></div>' + foot(c));
    }
  };

  window.SASONSA = Object.assign(window.SASONSA || {}, { LAYOUTS: L, ICONS, ICON_NAMES, icon, esc, rich, plain, isNum });
})();
