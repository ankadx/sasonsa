# Sasonsa · Sunum stüdyosu

Kurulum gerekmez: `index.html` dosyasını Chrome veya Edge ile açın.

## Akış
1. **Ana sayfa**: bir şablon seçin (Anka Lacivert, Kâğıt, Orman, Grafit, **Premium Kurumsal**) ya da hazır sunumlardan birini açın: **AnkaDX Drone · Kurumsal Tanıtım ve Çözümler** veya **AnkaDX Drone · Kurumsal Premium**. Premium Kurumsal şablonuyla boş sunum açarsanız aynı tasarımın boş slaytlarıyla başlarsınız.
2. **Düzenleyici**
   - Slayttaki metne tıklayıp doğrudan yazın. Vurgu için metni seçip `Ctrl+E`, alt satır için `Shift+Enter`.
   - Görsele tıklayın ya da dosyayı üstüne sürükleyin. İkona tıklayınca ikon seçici açılır.
   - Sağ panelde slaydın tüm alanları bulunur: kart ekleme, silme, sıralama, sütun sayısı, yerleşim değiştirme.
   - Soldan slayt ekleyin, çoğaltın, silin, sürükleyerek sıralayın.
   - Şablonu üst çubuktan istediğiniz an değiştirin.
   - **Tasarım**: sağ paneldeki tasarım seçiciyle her slaydın düzenini ayrı ayrı değiştirin. Örneğin kapakta görseli sağda, solda, tam ekran ya da hiç görsel olmadan kullanabilirsiniz.
   - **Kart stili**: kart içeren slaytlarda 6 stil vardır: Sade, Şerit, Koyu, Çerçeve, İkonlu, Çizgi. Sütun sayısını 2, 3 veya 4 seçebilirsiniz.
   - **Sürükle-bırak**: bir öğenin üzerine gelin, köşesindeki yuvarlak tutamağı sürükleyin. Öğe, diğer öğelerin kenar ve ortalarına, slaydın kenar ve ortasına yaklaşınca yapışır ve pembe hizalama çizgileri görünür. `Alt` basılıyken yapışma kapanır, `Shift` tek eksende taşır, ok tuşları 1 px (`Shift` ile 10 px) kaydırır, tutamağa çift tıklama öğeyi eski yerine döndürür. Sağ paneldeki “Konumları sıfırla” tüm slaydı eski hâline getirir. Yerleşim ya da tasarım değişince konumlar sıfırlanır. Taşınan konumlar sunumda, PDF'te ve PowerPoint'te de geçerlidir.
   - **Koyu zemin**: premium slaytları tek tek lacivert zemine çevirebilirsiniz. Alt bilgideki web adresi de sağ panelden değiştirilir.
3. **Sun**: tam ekran sunum açılır (`←/→`, `F` tam ekran, `G` ızgara).
4. **Dışa aktar**
   - **PDF**: yazdırma penceresinde “PDF olarak kaydet”i seçin. Kenar boşluğu: Yok, arka plan grafikleri: Açık.
   - **PowerPoint (.pptx)**: düzenlenebilir metin ve şekillerle, 16:9. Premium slaytlar ekrandaki görünümden ölçülerek aktarılır, bu yüzden konumlar ve renkler ekranla aynıdır. PowerPoint'te birebir görünüm için Lato yazı tipini (fonts.google.com/specimen/Lato) bilgisayara kurun. Kurulu değilse PowerPoint benzer bir yazı tipi kullanır.
   - **HTML**: tek dosyalık, çevrimdışı oynatılabilir sunum.
   - **Proje dosyası (.sasonsa.json)**: başka bir bilgisayarda “Proje dosyası aç” ile açılır.

Projeler tarayıcıda (IndexedDB) otomatik kaydedilir. Tarayıcı verisi silinirse projeler de gider, bu yüzden önemli işleri proje dosyası olarak da dışa aktarın.

## Kısayollar
| Kısayol | İşlev |
| --- | --- |
| `Ctrl+Z` | Geri al |
| `Ctrl+Y` | Yinele |
| `Ctrl+D` | Slaytı çoğalt |
| `Ctrl+S` | Kaydet |
| `↑` / `↓` | Slaytlar arasında gezin |
| `F5` | Sun |

## Dosyalar
| Dosya | İçerik |
| --- | --- |
| `js/themes.js` | Şablonlar (renk, yazı tipi, PPTX renkleri). Yeni şablon eklemek için listeye bir nesne ekleyin. |
| `js/layouts.js` | Slayt yerleşimleri ve alan tanımları |
| `js/layouts-premium.js` | Premium Kurumsal yerleşimleri: kapak, giriş, görsel, ürün, grafik, kartlar, bölüm, iletişim. Tasarım seçenekleri ve kart stilleri de burada. |
| `js/premium-assets.js` | Premium sunumun görselleri |
| `js/move.js` | Sürükle-bırak konumlandırma (slaydın `pos` alanı) |
| `js/slides-css.js` | Slayt stilleri |
| `js/samples.js` | AnkaDX sunumu ve boş başlangıç içeriği |
| `js/ankadx-assets.js` | AnkaDX sunumunun görselleri ve logosu |
| `js/export.js` | Sunum, PDF ve PPTX çıktıları (`js/vendor/pptxgen.bundle.js`, PptxGenJS 3.12) |
| `js/app.js` | Uygulama |

Yazı tipleri Google Fonts'tan yüklenir. Çevrimdışıyken sistem yazı tipleri kullanılır.

## Masaüstü uygulaması (Windows .exe)

Sasonsa, Electron ile masaüstü uygulaması olarak da çalışır. Fontlar uygulamanın içinde gelir, internet gerekmez. PDF, PowerPoint, HTML ve proje dosyaları Windows'un "Farklı kaydet" penceresiyle kaydedilir.

```bash
npm install        # ilk seferde
npm start          # geliştirme modunda masaüstü uygulamasını aç
npm run dist       # Windows kurulum + taşınabilir exe üret
```

Çıktılar `dist/` klasörüne yazılır:

- `Sasonsa-Kurulum-<sürüm>.exe`: kurulum sihirbazı (masaüstü ve Başlat menüsü kısayolu oluşturur)
- `Sasonsa-Tasinabilir-<sürüm>.exe`: kurulum gerektirmeyen tek dosya
- `win-unpacked/Sasonsa.exe`: paketlenmemiş klasör sürümü

Exe dijital olarak imzalı olmadığı için Windows SmartScreen ilk açılışta uyarı verebilir: **Daha fazla bilgi → Yine de çalıştır**.
Masaüstü uygulaması projeleri kendi deposunda tutar; tarayıcıda oluşturulan projeleri taşımak için **JSON dışa aktar / içe aktar** kullanın.

Kısayollar: **F11** tam ekran, **Ctrl+Shift+I** geliştirici araçları.

## Yeni sürüm yayınlama (otomatik güncelleme)

Kurulu uygulamalar açılışta ve 4 saatte bir herkese açık **[ankadx/sasonsa-surumler](https://github.com/ankadx/sasonsa-surumler/releases)** deposunu kontrol eder. Yeni sürüm varsa arka planda indirir, sonra "Şimdi yeniden başlat / Sonra" diye sorar. "Sonra" denirse güncelleme uygulama kapanırken kurulur. Projeler korunur.

1. `package.json` içindeki `"version"` alanını artırın (ör. `1.0.1` → `1.0.2`).
2. Çalıştırın:

   ```bash
   SASONSA_NOTES="Bu sürümdeki yenilikler" npm run release
   ```

   Bu komut exe'leri üretir ve `sasonsa-surumler` deposuna yeni sürüm olarak yükler. Gerekli: `gh auth login` ile giriş yapılmış, ankadx organizasyonunda yazma yetkisi olan GitHub CLI.

Notlar:

- Otomatik güncelleme yalnızca **kurulum** sürümünde çalışır; taşınabilir sürüm ve `npm start` kendini güncellemez.
- Yeni kullanıcılara verilecek bağlantı: https://github.com/ankadx/sasonsa-surumler/releases/latest
- Güncelleme sorunlarında kullanıcının günlük dosyası: `%APPDATA%\Sasonsa\guncelleme.log`
- Yarım kalan bir yayını silmek için: `gh release delete vX.Y.Z -R ankadx/sasonsa-surumler --cleanup-tag -y`
