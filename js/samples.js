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
    starter(theme) {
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
