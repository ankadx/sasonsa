/* Sasonsa · hazır içerikler
   ankadx(): "AnkaDX Drone · Kurumsal Tanıtım ve Çözümler" sunumunun düzenlenebilir hâli.
   starter(): seçilen şablonla başlayan yeni sunumun örnek içeriği. */
(() => {
  const S = window.SASONSA;
  const uid = () => Math.random().toString(36).slice(2, 10);
  const slide = (layout, data) => ({ id: uid(), layout, data: Object.assign(JSON.parse(JSON.stringify(S.LAYOUTS[layout].defaults)), data) });

  S.uid = uid;
  S.newSlide = layout => slide(layout, {});

  S.samples = {
    ankadx() {
      const I = window.SASONSA_ANKADX_IMG || {};
      return {
        title: 'AnkaDX Drone · Kurumsal Tanıtım ve Çözümler', theme: 'anka', footer: 'ANKADX DRONE / ANKADX GRUBU',
        slides: [
          slide('cover', { logo: window.SASONSA_ANKADX_LOGO || '', kicker: 'AnkaDX Grubu bünyesinde', h1: 'AnkaDX Drone', h1b: 'İşinize uygun dron', sub: 'Çok markalı ticari dron çözümleri',
            chips: [{ t: 'Mostaş MT-30' }, { t: 'Mostaş MT-50' }, { t: 'Mostaş MT-80' }, { t: 'Mostaş UçanGöz' }], image: I.cover || '', reticle: true, tag1: 'HEDEF ALAN', tag2: 'ZİRAİ UYGULAMA' }),
          slide('about', { kicker: 'Kurumsal tanıtım', title: 'AnkaDX Grubu ve *AnkaDX Drone*',
            paras: [{ t: 'Yaklaşık 20 yıldır faaliyet gösteren AnkaDX Grubu, ticari dron yatırımlarını AnkaDX Drone çatısı altında yürütüyor.' }, { t: 'Her marka ve modelden ticari dron talebini değerlendiriyor, görev ve bütçeye uygun tedarik ve destek seçenekleri sunuyoruz.' }],
            org1: 'AnkaDX Grubu', org2: 'AnkaDX Drone', big: '~20', bigCap: 'Yıllık grup deneyimi', bigSub: 'Ticari dron yatırımları AnkaDX Drone çatısı altında' }),
          slide('cards', { kicker: 'Yaklaşımımız', title: 'Önce görev, *sonra dron*', lead: 'Tek bir markaya bağlı kalmadan, işin gerektirdiği çözümü birlikte kuruyoruz.', cols: '4', style: 'stack', numbered: true, tall: true,
            cards: [{ icon: 'layers', h: 'Çok markalı', p: 'Her marka ve modelden ticari dron talebini değerlendiriyoruz.' }, { icon: 'target', h: 'Görev odaklı seçim', p: 'Model ve ekipmanı görev, arazi ve iş hacmine göre belirliyoruz.' },
              { icon: 'play', h: 'Sahada demo', p: 'Kararı gerçek kullanım koşullarında yapılan demoyla birlikte veriyoruz.' }, { icon: 'doc', h: 'Yazılı netlik', p: 'Eğitim, servis, bakım ve garanti kapsamı teklifte açıkça yer alır.' }] }),
          slide('steps', { kicker: 'Hizmetler', title: 'İhtiyaç analizinden *satış sonrası desteğe*', lead: 'Tarım, kamu ve sanayide görev tanımına göre dronu, ekipmanı ve saha desteğini birlikte planlıyoruz.',
            steps: [{ h: 'İhtiyacı belirliyoruz', p: 'Görev, arazi ve iş hacmine göre uygun model ve ekipmanı seçiyoruz.' }, { h: 'Sahada gösteriyoruz', p: 'Demo planını gerçek kullanım koşullarına göre oluşturuyoruz.' }, { h: 'Kullanıma hazırlıyoruz', p: 'Operatör eğitiminin ve satış sonrası teknik desteğin kapsamını teklifte netleştiriyoruz.' }] }),
          slide('cards', { kicker: 'Hizmetler', title: 'Dron, ekipman ve *saha desteği*', lead: '', cols: '2', style: 'row', numbered: false, tall: false,
            cards: [{ icon: 'cart', h: 'Çok markalı tedarik', p: 'Marka ve model karşılaştırması, cihaz seçimi, teklif ve teslimat planı.' }, { icon: 'cam', h: 'Görev ekipmanları', p: 'Kamera ve sensör, batarya, şarj, jeneratör ve yedek parça seçenekleri.' },
              { icon: 'grad', h: 'Saha demosu ve eğitim', p: 'Senaryoya göre demo, pratik kullanım eğitimi ve operatör eğitimi seçenekleri.' }, { icon: 'wrench', h: 'Satış sonrası destek', p: 'Devreye alma, teknik servis, bakım ve garanti koşullarını proje bazında yazılı netleştirme.' }] }),
          slide('sector', { image: I.sector1 || '', kicker: 'Sektörel çözümler', title: 'Tarım, belediye *ve kamu*',
            cards: [{ icon: 'leaf', h: 'Zirai uygulama', p: 'Çiftçi, kooperatif ve operatörler için görev koşullarına uygun zirai dron ve saha paketi.' }, { icon: 'scan', h: 'Tarla ve bitki izleme', p: 'Büyük üreticiler için parsel görüntüleme ve uygun sensörle saha kontrolü.' },
              { icon: 'city', h: 'Belediye ve altyapı', p: 'İmar ve CBS işleri için haritalama, altyapı ve çevre sahaları için görüntüleme.' }, { icon: 'flame', h: 'Afet ve itfaiye', p: 'Proje ihtiyacına göre termal gözlem, olay yeri görüntüleme ve saha aydınlatması seçenekleri.' }] }),
          slide('sector', { image: I.sector2 || '', kicker: 'Sektörel çözümler', title: 'Enerji, sanayi ve *saha operasyonları*',
            cards: [{ icon: 'bolt', h: 'Enerji ve yenilenebilir', p: 'Dağıtım hattı, GES ve RES için görsel veya termal denetim ve raporlama.' }, { icon: 'crane', h: 'İnşaat ve haritacılık', p: 'Şantiye ilerleme takibi, ortofoto, topoğrafik ölçüm ve hacim hesabı.' },
              { icon: 'mine', h: 'Maden, liman ve tesis', p: 'Stok sahası envanteri, tesis kontrolü ve periyodik görüntü kaydı.' }, { icon: 'box', h: 'Özel saha görevleri', p: 'Ekipman ve saha koşulları uygun olduğunda taşıma, temizlik ve çevre izleme projeleri.' }] }),
          slide('product', { image: I.mt30 || '', badge: '30', unit: 'L', flip: false, kicker: 'Mostaş Teknoloji / Ürün portföyü', title: 'Mostaş *MT-30*', type: 'Zirai uygulama', desc: 'Parsel bazlı zirai uygulamalar için 30 litrelik model.',
            specs: [{ b: '6–9 m', s: 'Uygulama genişliği' }, { b: '14S 30 Ah', s: 'Batarya' }], focusH: 'Demo odağı', focusP: 'Parçalı arazide kurulum, taşıma ve parseller arası geçiş dahil toplam süreyi ölçelim.',
            linkText: 'Mostaş ürün sayfası', linkUrl: 'https://mostastech.com/urunler/mt-30-zirai-drone' }),
          slide('product', { image: I.mt50 || '', badge: '50', unit: 'L', flip: true, kicker: 'Mostaş Teknoloji / Ürün portföyü', title: 'Mostaş *MT-50*', type: 'Zirai uygulama', desc: 'Düzenli ve yoğun zirai uygulama yapan ekipler için 50 litrelik model.',
            specs: [{ b: '9–12 m', s: 'Uygulama genişliği' }, { b: '18S 30 Ah', s: 'Batarya' }], focusH: 'Demo odağı', focusP: 'Bitişik parsellerde dolum, şarj ve ekip düzeniyle günlük iş kapasitesini ölçelim.',
            linkText: 'Mostaş ürün sayfası', linkUrl: 'https://mostastech.com/urunler/mt-50-zirai-drone' }),
          slide('product', { image: I.mt80 || '', badge: 'Zirai', unit: '', flip: false, kicker: 'Mostaş Teknoloji / Ürün portföyü', title: 'Mostaş *MT-80*', type: 'Geniş alanlı işler', desc: 'Geniş üretim alanları ve yoğun sezon programı olan ekipler için değerlendirdiğimiz model.',
            specs: [{ b: 'Kapasite ve günlük iş hedefi', s: 'Birlikte belirlenir' }, { b: 'Dolum, güç ve taşıma planı', s: 'Sahaya göre kurgulanır' }], focusH: 'Teknik teyit', focusP: 'Tank kapasitesi, paket içeriği ve teslimat koşullarını teklif öncesinde yazılı teyit edelim.' }),
          slide('product', { image: I.ucangoz || '', badge: 'Proje', unit: '', flip: true, dense: true, kicker: 'Mostaş Teknoloji / Ürün portföyü', title: 'Mostaş *UçanGöz*', type: 'Havadan görüntüleme', desc: 'Sivil saha gözlemi ve görüntüleme ihtiyaçlarına yönelik proje bazlı değerlendirme.',
            specs: [{ b: 'Saha sınırı ve istenen çıktı', s: 'Görev tanımında netleşir' }, { b: 'Kamera, sensör ve raporlama', s: 'Göreve göre seçilir' }],
            payloads: [{ image: I.pl_termal || '', cap: 'Termal' }, { image: I.pl_lidar || '', cap: 'LiDAR + RGB' }, { image: I.pl_isik || '', cap: 'Aydınlatma' }],
            focusH: 'Teknik teyit', focusP: 'Uygun konfigürasyonu ve teslim edilecek çıktıları görev tanımı üzerinden netleştirelim.' }),
          slide('pack', { kicker: 'Mostaş MT-30 ve Mostaş MT-50', title: 'Sahaya hazır *paket örneği*',
            packs: [{ cap: '30', unit: 'L', h: 'Mostaş MT-30', p: '30 L zirai dron ve 3 adet 14S 30.000 mAh batarya.', batts: '3', opt: '0', battLabel: '3 × 14S 30.000 mAh' },
              { cap: '50', unit: 'L', h: 'Mostaş MT-50', p: '50 L zirai dron ve 3 adet 18S 30.000 mAh batarya. Ek batarya opsiyonel.', batts: '3', opt: '1', battLabel: '3 × 18S 30.000 mAh + opsiyonel' }],
            sharedH: 'Her iki modelin örnek paketinde',
            shared: [{ icon: 'gen', t: '13 kVA portatif inverter benzinli jeneratör' }, { icon: 'plug', t: 'Hızlı şarj cihazı' }, { icon: 'rc', t: 'Kontrol kumandası' }, { icon: 'prop', t: '2 set yedek pervane' }],
            src: 'Kaynak · 16.12.2026 tarihli AnkaDX zirai dron teklifinde tanımlanan konfigürasyon' }),
          slide('cards', { kicker: 'Eğitim ve satış sonrası', title: 'Saha desteği *teklif aşamasında netleşir*', lead: '', cols: '3', style: 'stack', numbered: false, tall: true,
            cards: [{ icon: 'grad', stat: '6', unit: 'saat', h: 'Pratik eğitim', p: 'Örnek zirai dron teklifinde 6 saat ücretsiz pratik kullanım eğitimi.' },
              { icon: 'clock', stat: '24', unit: 'saat', h: 'Teknik servis ve bakım', p: 'Arızada 24 saat içinde teknik servis imkânı ve ilk iki yıl sezon başı veya sonu rutin bakım.' },
              { icon: 'badge', stat: '1', unit: 'yıl', stat2: '+ batarya için 1.000 döngü', h: 'Garanti', p: 'Örnek teklifte cihaz için 1 yıl, bataryalar için 1.000 döngü garanti.' }],
            src: 'Bu koşullar 16.12.2026 tarihli zirai teklif örneğine aittir. Geçerli kapsam ve teslimat süresi müşteri teklifinde belirtilir.' }),
          slide('contact', { image: I.contact || '', kicker: 'Demo ve iletişim', title: 'Sahanız için bir *demo planlayalım*',
            howto: [{ t: 'Kullanım amacınızı paylaşın' }, { t: 'Bulunduğunuz ili ve saha koşullarınızı iletin' }, { t: 'Demo ve teklif planını birlikte netleştirelim' }],
            initials: 'UA', name: 'Uğur Akkaş', role: 'AnkaDX Drone',
            links: [{ icon: 'mail', t: 'ugur.akkas@ankadx.com', url: 'mailto:ugur.akkas@ankadx.com' }, { icon: 'globe', t: 'ankadxdrone.com', url: 'https://ankadxdrone.com' }, { icon: 'globe', t: 'ankadx.com', url: 'https://ankadx.com' }] })
        ]
      };
    },
    // "ANKADX Drone Kurumsal Premium" sunumu: Premium şablonla, dolu içerik
    ankadxPremium() {
      const I = window.SASONSA_PREMIUM_IMG || {};
      const c = (h, p, x = {}) => ({ icon: 'star', stat: '', sub: '', h, p, ...x });
      return {
        title: 'ANKADX Drone · Kurumsal Premium', theme: 'premium', footer: 'ANKADX / DRONE', site: 'ankadxdrone.com',
        slides: [
          slide('pcover', { kicker: 'Kurumsal tanıtım', title: 'İşinize\nuygun dron.', sub: 'Tarım, kamu ve endüstri için çok markalı ticari dron çözümleri.', tag: 'Doğru cihaz. Doğru ekipman.\nDoğru saha desteği.', image: I.cover || '' }),
          slide('pintro', { kicker: 'Biz kimiz', title: 'Tek bir marka değil, doğru çözüm.', lead: 'AnkaDX Grubu bünyesinde ticari dron yatırımlarını, görev ve bütçeye uygun tedarik seçenekleriyle değerlendiriyoruz.',
            stat: '~20', statCap: 'Yıllık grup deneyimi',
            items: [c('Marka bağımsız seçim', 'İhtiyaca göre farklı marka ve modelleri karşılaştırıyoruz.', { icon: 'target' }), c('Görev ekonomisi', 'Kapasite, enerji, bakım ve ekipman maliyetini birlikte ele alıyoruz.', { icon: 'chart' }),
              c('Yazılı hizmet kapsamı', 'Teslimat, eğitim, servis ve garanti şartlarını teklifte netleştiriyoruz.', { icon: 'doc' })] }),
          slide('pmedia', { v: 'grid', kicker: 'Sektörel çözümler', title: 'Tarım ve kamu', image: I.sector || '',
            items: [c('Zirai uygulama', 'İlaçlama ve granül uygulama; çiftçiler, operatörler ve kooperatifler.', { icon: 'leaf' }), c('Bitki ve tarla izleme', 'Parsel görüntüleme ve uygun sensörlerle saha kontrolü.', { icon: 'scan' }),
              c('Belediye ve altyapı', 'Haritalama, CBS, altyapı ve çevre görüntüleme.', { icon: 'city' }), c('Afet ve itfaiye', 'Termal gözlem, olay yeri görüntüleme ve aydınlatma.', { icon: 'flame' })] }),
          slide('pmedia', { v: 'stack', kicker: 'Sektörel çözümler', title: 'Enerji ve endüstri', image: I.energy || '',
            gallery: [{ image: I.energy_a || '', cap: '' }, { image: I.energy_b || '', cap: '' }],
            items: [c('Enerji ve yenilenebilir', 'Hat, GES ve RES denetimi; görsel ve termal inceleme.', { icon: 'bolt' }), c('İnşaat, harita ve maden', 'Şantiye takibi, ortofoto, topoğrafik ölçüm ve stok hacmi.', { icon: 'crane' }),
              c('Özel saha görevleri', 'Tesis kontrolü, çevre izleme, taşıma ve uygun ekipmanla temizlik.', { icon: 'box' })] }),
          slide('pproduct', { v: 'single', kicker: 'Mostaş / zirai portföy', title: 'MT-30', image: I.mt30 || '', tagline: 'Parçalı araziler ve zirai uygulama ekipleri için.',
            specs: [{ b: '30 L', s: 'Sıvı tankı' }, { b: '6–9 m', s: 'Uygulama genişliği' }, { b: '14S 30 Ah', s: 'Batarya' }], note: 'Görsel: mevcut ANKADX sunumu. Teknik değerler teklif öncesi teyit edilir.' }),
          slide('pproduct', { v: 'double', kicker: 'Mostaş / zirai portföy', title: 'MT-50', image: I.mt50 || '', gallery: [{ image: I.mt50_b || '', cap: '' }], tagline: '',
            specs: [{ b: '50 L', s: 'Sıvı tankı' }, { b: '12 L/dk', s: 'Azami debi' }, { b: '6–10 m', s: 'Püskürtme genişliği' }, { b: '35 Ah', s: '18S akıllı batarya' }],
            features: '360° radar · Sanal RTK · AgroPilot', highlight: 'Granül uygulama: 80 L hazne, azami 50 kg yük.', note: 'Kaynak: Mostaş MT-50 teknik föyü, Aralık 2026. Paket kapsamı teklif bazında belirlenir.' }),
          slide('pproduct', { v: 'gallery', kicker: 'Mostaş / endüstriyel portföy', title: 'UçanGöz', image: I.ucangoz || '',
            gallery: [{ image: I.ug_a || '', cap: '' }, { image: I.ug_b || '', cap: '' }, { image: I.ug_c || '', cap: '' }], tagline: '',
            specs: [{ b: '10 kg', s: 'Azami faydalı yük' }, { b: '55 dk', s: 'Yüksüz uçuş' }, { b: '25 dk', s: '6 kg yükle uçuş' }, { b: '35 km', s: 'Azami haberleşme*' }],
            desc: '360° yatay LiDAR, çift antenli RTK; opsiyonel termal kamera, aydınlatma ve hoparlör.', note: '*Engelsiz ve parazitsiz ortamda. Kaynak: Mostaş UçanGöz teknik föyü, Aralık 2026.' }),
          slide('pchart', { kicker: 'Yatırım ekonomisi', title: 'Saha performansını birlikte ölçelim.', sub: 'MT-50 için örnek: 50 L tankla teorik uygulama alanı',
            rows: [{ label: '1 L/da', value: '50', text: '50 da' }, { label: '1,5 L/da', value: '33', text: '33 da' }, { label: '2,2 L/da', value: '23', text: '23 da' }, { label: '3 L/da', value: '17', text: '17 da' }],
            note: 'Gerçek kapasite; batarya, dönüşler, ikmal, parsel şekli ve ürün etiketine bağlıdır. Kaynak: MT-50 teknik föyü, s. 3.' }),
          slide('pcards', { cs: 'serit', cols: '2', kicker: 'Tedarik ve ekipman', title: 'Sahaya hazır çözüm paketi', lead: 'Cihazın yanında operasyonun gerektirdiği ekipmanları da planlıyoruz.',
            cards: [c('Dron ve görev ekipmanı', 'İlaçlama sistemi, sensör veya uygun faydalı yük.', { icon: 'prop' }), c('Enerji ve şarj', 'Batarya, hızlı şarj ve uygun güç kaynağı.', { icon: 'plug' }),
              c('Operatör hazırlığı', 'Saha demosu ve pratik kullanım eğitimi.', { icon: 'grad' }), c('Yedek parça ve servis', 'Bakım, garanti ve teknik destek kapsamı.', { icon: 'wrench' })],
            note: 'Paket, stok ve teslimat koşulları seçilen modele ve müşteri teklifine göre belirlenir.' }),
          slide('pcards', { cs: 'koyu', cols: '3', kicker: 'Satış sonrası', title: 'Satıştan sonra da sahadayız.', lead: 'Örnek zirai teklifimizde yer alan destek koşulları:',
            cards: [c('', 'Ücretsiz kullanım eğitimi.', { icon: 'grad', stat: '6 saat', sub: 'Pratik eğitim' }), c('', 'Arıza halinde teknik servis imkânı.', { icon: 'wrench', stat: '24 saat', sub: 'Teknik servis' }),
              c('', 'İlk iki yıl sezon başı veya sonu rutin bakım.', { icon: 'shield', stat: '1 yıl', sub: 'Cihaz garantisi' })],
            note: 'Örnek teklif: 16.12.2026. Geçerli hizmet, garanti ve bakım koşulları müşteri teklifinde yazılı olarak belirlenir.' }),
          slide('pcontact', { kicker: 'İletişim', title: 'Sahanız için\ndoğru çözümü\nbirlikte seçelim.', lead: 'Görevinizi, bulunduğunuz ili ve iş hacminizi paylaşın. Demo ve teklif planını oluşturalım.',
            name: 'Uğur Akkaş | İş Geliştirme Direktörü', lines: '+90 532 179 33 09\nugur.akkas@ankadx.com\nankadxdrone.com', image: I.contact || '' })
        ]
      };
    },
    // Premium şablonun boş başlangıcı: PDF ile aynı akış, yer tutucu metinler
    premiumStarter(theme = 'premium') {
      const c = (h, p, x = {}) => ({ icon: 'star', stat: '', sub: '', h, p, ...x });
      return {
        title: 'Yeni sunum', theme, footer: 'ŞİRKET / BİRİM', site: 'ornek.com',
        slides: [
          slide('pcover', {}),
          slide('pintro', {}),
          slide('pmedia', { v: 'grid', title: 'Birinci çözüm alanı' }),
          slide('pmedia', { v: 'stack', title: 'İkinci çözüm alanı', items: [c('Birinci alan', 'Kısa açıklama; bir iki satır.', { icon: 'bolt' }), c('İkinci alan', 'Kısa açıklama; bir iki satır.', { icon: 'crane' }), c('Üçüncü alan', 'Kısa açıklama; bir iki satır.', { icon: 'box' })] }),
          slide('pproduct', { v: 'single', specs: [{ b: '30 L', s: 'Birinci özellik' }, { b: '6–9 m', s: 'İkinci özellik' }, { b: '45 dk', s: 'Üçüncü özellik' }] }),
          slide('pproduct', { v: 'double', title: 'İkinci ürün', gallery: [{ image: '', cap: '' }], features: 'Öne çıkan · özellikler · satırı', highlight: 'Vurgulamak istediğiniz tek cümle.' }),
          slide('pproduct', { v: 'gallery', title: 'Üçüncü ürün', tagline: '', gallery: [{ image: '', cap: '' }, { image: '', cap: '' }, { image: '', cap: '' }], desc: 'Ürünün donanımını ve seçeneklerini anlatan kısa açıklama.' }),
          slide('pchart', {}),
          slide('pcards', { cs: 'serit', cols: '2', note: 'Koşullar teklife göre belirlenir.' }),
          slide('pcards', { cs: 'koyu', cols: '3', kicker: 'Destek', title: 'Rakamlarla destek', lead: 'Öne çıkan üç değer:',
            cards: [c('', 'Kısa açıklama.', { icon: 'grad', stat: '6 saat', sub: 'Birinci değer' }), c('', 'Kısa açıklama.', { icon: 'wrench', stat: '24 saat', sub: 'İkinci değer' }), c('', 'Kısa açıklama.', { icon: 'shield', stat: '1 yıl', sub: 'Üçüncü değer' })] }),
          slide('pcontact', {})
        ]
      };
    },
    starter(theme) {
      const t = (window.SASONSA_THEMES || []).find(x => x.id === theme);
      if (t && t.starter === 'premium') return S.samples.premiumStarter(theme);
      return {
        title: 'Yeni sunum', theme, footer: 'ŞİRKET ADI / SUNUM',
        slides: [
          slide('cover', {}), slide('about', {}), slide('cards', {}), slide('steps', {}),
          slide('sector', {}), slide('product', {}), slide('pack', {}), slide('contact', {})
        ]
      };
    }
  };
})();
