/**
 * Anahtar kelime odaklı rehber sayfaları (SEO + yapay zeka aramaları).
 * build.mjs bu listeden /<slug>/index.html üretir, sitemap.xml ve llms.txt'ye ekler.
 * `tarih`: o rehberin son gerçek değişikliği (yoksa GUNCELLEME). `grup`: aynı konunun diğer dillerdeki sayfaları (hreflang).
 * `arac: 'kaza'`: sayfanın başına hesaplayıcı konur (hesap.mjs, ../kaza-hesap.js).
 * Metinler gerçeğe dayalı olmalı: uydurma puan, yorum ya da indirme sayısı yazma.
 */
export const GUNCELLEME = '2026-12-05';

export const rehber = [
  {
    slug: 'namaz-takip-uygulamasi',
    lang: 'tr',
    grup: 'takip',
    kisa: 'Namaz takip uygulaması',
    title: 'Namaz Takip Uygulaması: Arkadaşınla Birlikte Takip Et | PrayNex',
    desc: 'Beş vakit namazını tek dokunuşla işaretle, serini gör ve bir arkadaşınla birlikte takip et. PrayNex ücretsiz namaz takip uygulaması: vakitler, ezan bildirimi, kaza takibi.',
    h1: 'Namaz takip uygulaması: tek başına değil, arkadaşınla',
    ozet: 'PrayNex, beş vakit namazı takip etmek için yapılmış ücretsiz bir Android uygulamasıdır. Her vakti tek dokunuşla işaretlersin, serin ve istatistiklerin birikir. Asıl farkı "namaz arkadaşı" özelliğidir: bir arkadaşını eklersin ve ikiniz de kimin hangi vakti kıldığını görürsünüz.',
    bolumler: [
      ['Namaz takibi neden işe yarar?', 'Takip, alışkanlığı görünür kılar. Kaçırdığın vakitleri fark edersin, serini bozmamak için bir sonraki vakte daha dikkat edersin. Bir arkadaşın da seni gördüğünde bu etki güçlenir: birbirinize hatırlatır, destek olursunuz.'],
      ['PrayNex ile nasıl takip edilir?', '<ol><li>Uygulamayı indir ve şehrini seç (vakitler Diyanet verisine göre hesaplanır).</li><li>Vakit girince ezan bildirimi alırsın.</li><li>Namazını kıldığında vakti işaretle.</li><li>Arkadaşını kullanıcı adıyla ekle ya da otomatik eşleş. O namazını kıldığında sana bildirim gelir.</li></ol>'],
      ['Uygulamada başka neler var?', '<ul><li>Namaz vakitleri, geri sayım ve ezan bildirimi</li><li>Seri, seviye, puan ve rozetler</li><li>Kaza namazı takibi</li><li>Kıble pusulası ve zikirmatik</li><li>Ana ekranda widget: sıradaki vakit ve geri sayım</li><li>18 dil, Türkçe dahil</li></ul>'],
      ['Ücretsiz mi?', 'Evet. Temel özellikler ücretsizdir ve uygulamada tek bir reklam bandı vardır. İsteğe bağlı PrayNex Plus aboneliği reklamları kaldırır ve temalar, seri koruma, ayrıntılı analiz, ortak hedefler, sohbet ve grup kurma gibi ek özellikler sunar (aylık 1,99 €, yıllık 14,99 €, ömür boyu 29,99 €).'],
    ],
    sss: [
      ['En iyi namaz takip uygulaması hangisi?', 'İhtiyaca göre değişir. Bir arkadaşla birlikte takip etmek ve ücretsiz kullanmak istiyorsan PrayNex buna göre tasarlandı. Sadece vakit ve ezan istiyorsan klasik ezan vakti uygulamaları da yeterli olabilir.'],
      ['Namaz takibi için hesap açmak gerekiyor mu?', 'Arkadaşla takip ve senkronizasyon için ücretsiz bir hesap (e-posta ile) gerekir.'],
      ['PrayNex iPhone\'da var mı?', 'Şu an Android (Google Play) sürümü var. iOS sürümü hazırlanıyor.'],
    ],
  },
  {
    slug: 'kaza-namazi-takibi',
    lang: 'tr',
    tarih: '2026-12-29',
    grup: 'kaza',
    kisa: 'Kaza namazı takibi',
    title: 'Kaza Namazı Takibi: Vakit Vakit Say, Kıldıkça Düş | PrayNex',
    desc: 'Kaza namazı borcunu nasıl hesaplarsın, nasıl takip edersin? Vakit vakit sayaç tut, kıldıkça düş. PrayNex ücretsiz kaza namazı takip özelliği.',
    h1: 'Kaza namazı takibi: borcunu hesapla, kıldıkça düş',
    ozet: 'Kaza namazı, vaktinde kılınamayan farz namazların sonradan kılınmasıdır. Borç uzun yıllara yayıldığında takip etmek zorlaşır. PrayNex\'te her vakit için kaza sayını girer, kıldıkça bir azaltırsın; kalan borcunu her zaman görürsün.',
    bolumler: [
      ['Kaza namazı borcu nasıl hesaplanır?', 'Yaygın yöntem, namaz kılmadığın süreyi gün olarak tahmin etmektir. Örneğin 2 yıl kılınmadıysa yaklaşık 730 gün eder; her gün için beş vakit farz ile vitir (Hanefi mezhebine göre) kaza edilir. Emin olamadığın durumda ihtiyatlı olan, fazlasını hesaplamaktır. Ayrıntılı dini hükümler için Diyanet İşleri Başkanlığı\'nın kaynaklarına ya da bir din görevlisine danışmanı öneririz. Kendi sayını görmek için <a href="../kaza-namazi-hesaplama/">kaza namazı hesaplayıcıyı</a> kullan.'],
      ['Kaza namazı nasıl takip edilir?', '<ol><li>PrayNex\'te kaza takibini aç.</li><li>Sabah, öğle, ikindi, akşam, yatsı ve vitir için borç sayılarını gir.</li><li>Her kaza namazından sonra ilgili vakti bir azalt.</li><li>Kalan toplamı ve ilerlemeni gör.</li></ol>'],
      ['Düzenli kılmak için ipucu', 'Her vakit namazının yanına bir kaza eklemek, borcu fark edilir hızda azaltır. Bir arkadaşınla birlikte takip etmek de devam etmeyi kolaylaştırır.'],
    ],
    sss: [
      ['Kaza namazı takibi ücretsiz mi?', 'PrayNex ücretsiz indirilir; kaza takibi uygulamanın içindedir.'],
      ['Kaza namazı hangi vakitlerde kılınabilir?', 'Kerahat vakitleri (güneş doğarken, tam tepedeyken ve batarken) dışında her zaman kılınabilir.'],
    ],
  },
  {
    slug: 'kible-pusulasi',
    lang: 'tr',
    kisa: 'Kıble pusulası',
    title: 'Kıble Pusulası: Kıble Yönünü Telefonla Bul | PrayNex',
    desc: 'Bulunduğun yerden Kâbe yönünü telefonunun pusulasıyla bul. PrayNex kıble pusulası yaklaşık konumla çalışır, konumun telefondan çıkmaz. Ücretsiz.',
    h1: 'Kıble pusulası: Kâbe yönünü telefonunla bul',
    ozet: 'PrayNex\'in kıble pusulası, telefonunun yaklaşık konumunu ve pusula sensörünü kullanarak Kâbe yönünü gösterir. Hesaplama telefonda yapılır; konumun sunucuya gönderilmez.',
    bolumler: [
      ['Nasıl kullanılır?', '<ol><li>PrayNex\'te Kıble ekranını aç.</li><li>Yaklaşık konum iznini ver.</li><li>Telefonu yere paralel tut ve ok Kâbe\'yi gösterene kadar dön.</li></ol>'],
      ['Doğru sonuç için', 'Telefonu metal eşyalardan, mıknatıslı kılıflardan ve elektronik cihazlardan uzak tut. Pusula sapıyorsa telefonu havada sekiz çizerek kalibre et.'],
      ['Gizlilik', 'Kıble yönü için şehir düzeyinde yaklaşık konum yeterlidir. PrayNex hassas konum istemez ve konumu kıble hesaplaması için yalnızca cihazda kullanır.'],
    ],
    sss: [
      ['Kıble pusulası internetsiz çalışır mı?', 'Yön hesaplaması cihazda yapılır; konum alındıktan sonra internet gerekmez.'],
      ['İstanbul\'dan kıble hangi yönde?', 'Türkiye\'den kıble yaklaşık güneydoğu yönündedir; tam açı bulunduğun yere göre değişir, pusula bunu senin için hesaplar.'],
    ],
  },
  {
    slug: 'zikirmatik',
    lang: 'tr',
    kisa: 'Zikirmatik',
    title: 'Zikirmatik Uygulaması: Tesbihat ve Zikir Sayacı | PrayNex',
    desc: 'Namaz sonrası tesbihatını ve zikirlerini telefonda say. PrayNex zikirmatik: dokun, say, hedefe ulaş. Namaz vakitleri ve takip ile aynı uygulamada, ücretsiz.',
    h1: 'Zikirmatik: tesbihatını telefonunda say',
    ozet: 'PrayNex\'teki zikirmatik, namaz sonrası tesbihatı (33 Sübhanallah, 33 Elhamdülillah, 33 Allahu Ekber) ve diğer zikirlerini saymanı sağlar. Ayrı bir uygulama indirmene gerek kalmaz.',
    bolumler: [
      ['Nasıl kullanılır?', 'Zikirmatik ekranını aç, her zikirde ekrana dokun. Sayaç hedefe ulaştığında titreşimle haber verir; sıfırlayıp yeni zikre geçebilirsin.'],
      ['Neden namaz uygulamasının içinde?', 'Namaz vakti, takip, kıble ve tesbihat tek yerde olunca telefonda uygulama karmaşası azalır. PrayNex bu araçları bir arada sunar.'],
    ],
    sss: [
      ['Zikirmatik ücretsiz mi?', 'Evet, PrayNex ücretsiz indirilir ve zikirmatik uygulamanın içindedir.'],
    ],
  },
  {
    slug: 'namaz-uygulamalari-karsilastirma',
    lang: 'tr',
    tarih: '2026-12-29',
    grup: 'karsilastirma',
    kisa: 'Namaz uygulamaları karşılaştırması',
    title: 'Namaz Uygulamaları Karşılaştırması 2026: Hangisi Sana Uygun? | PrayNex',
    desc: 'Namaz uygulamalarını özellik, reklam ve ücrete göre karşılaştırdık: PrayNex, FivePrayer, Just Pray, Muslim Pro ve klasik ezan vakti uygulamaları.',
    h1: 'Namaz uygulamaları karşılaştırması (2026)',
    ozet: 'Namaz uygulamaları üç gruba ayrılır: vakit ve ezan uygulamaları, kapsamlı İslami uygulamalar ve namaz takip (alışkanlık) uygulamaları. Aşağıda her grubun güçlü yanlarını ve ücret modelini dürüstçe özetledik. Bu sayfayı PrayNex hazırladı; bilgiler Aralık 2026 itibarıyla mağaza sayfalarına dayanır ve değişebilir.',
    bolumler: [
      ['Kısa özet', '<table class="kars"><thead><tr><th>Uygulama</th><th>Odak</th><th>Ücret modeli</th><th>Arkadaşla takip</th></tr></thead><tbody><tr><td>PrayNex</td><td>Vakit, ezan, namaz takibi, kaza, kıble</td><td>Ücretsiz + tek reklam bandı; isteğe bağlı Plus</td><td>Var (namaz arkadaşı, gruplar)</td></tr><tr><td>Muslim Pro</td><td>Kapsamlı İslami uygulama (vakit, Kuran, kıble)</td><td>Ücretsiz sürüm reklamlı; Premium abonelik</td><td>Ana odak değil</td></tr><tr><td>FivePrayer</td><td>Vakit, namaz takibi</td><td>Mağaza sayfasında ücretsiz ve reklamsız yazıyor; Pro sürümü de var</td><td>Var (My Circle)</td></tr><tr><td>Just Pray</td><td>Namaz takibi, seri, rehberler</td><td>Abonelik seçenekleri uygulamanın içinde gösteriliyor</td><td>Var (Prayer Circles)</td></tr><tr><td>Klasik ezan vakti uygulamaları</td><td>Vakit ve ezan</td><td>Genelde ücretsiz, reklamlı</td><td>Genelde yok</td></tr></tbody></table>'],
      ['Sadece vakit ve ezan istiyorsan', 'Klasik ezan vakti uygulamaları işini görür. Kullanıcıların en sık şikâyeti yoğun ve yersiz reklamlardır; reklam ayarlarına ve izinlere bakarak seç.'],
      ['Kapsamlı bir İslami uygulama istiyorsan', 'Muslim Pro gibi uygulamalar Kuran, dua ve içerik kütüphanesi sunar. Ücretsiz sürümde reklam vardır, reklamsız kullanım için abonelik gerekir.'],
      ['Namazlarını düzene sokmak istiyorsan', 'Takip uygulamaları seri ve istatistikle alışkanlık kurmana yardım eder. FivePrayer ve Just Pray bu alanda çok daha fazla kullanıcısı olan uygulamalardır ve ikisinde de arkadaş çevresi vardır. PrayNex\'te namaz takibi, namaz arkadaşı, vakit vakit kaza sayacı ve oruç takibi ücretsizdir; arkadaşın namazını kıldığında haberin olur.'],
    ],
    sss: [
      ['Ücretsiz ve reklamı az bir namaz uygulaması var mı?', 'PrayNex\'in temel özellikleri ücretsizdir ve uygulamada tek bir reklam bandı vardır; tam ekran reklam yoktur, vakitler ekranında da reklam çıkmaz. Plus aboneliğiyle reklam tamamen kalkar.'],
      ['Arkadaşla namaz takibi yapılan uygulama hangisi?', 'PrayNex\'in "namaz arkadaşı" özelliği bunun için yapıldı. FivePrayer\'da My Circle, Just Pray\'de Prayer Circles adlı benzer özellikler vardır.'],
    ],
  },
  {
    slug: 'en/salah-tracker',
    lang: 'en',
    tarih: '2026-12-29',
    grup: 'takip',
    kisa: 'Salah tracker with a prayer buddy',
    title: 'Free Salah Tracker App with a Prayer Buddy | PrayNex',
    desc: 'Free Android salah tracker: mark your five daily prayers with one tap, keep your streak and stay on track with a prayer buddy. With prayer times, qibla and qada.',
    h1: 'Salah tracker: keep your prayers with a buddy',
    ozet: 'PrayNex is a free Android app for tracking the five daily prayers. Mark each prayer with one tap and watch your streak grow. Its main difference is the prayer buddy: add a friend and you both see who prayed which prayer, so you keep each other on track.',
    bolumler: [
      ['How it works', '<ol><li>Download PrayNex and pick your city.</li><li>Get a reminder when the prayer time starts, before it, or before it ends.</li><li>Mark the prayer when you pray it.</li><li>Add a friend by username or auto-match. You get notified when they pray.</li></ol>'],
      ['Features', '<ul><li>Prayer times, countdown and a separate reminder for each prayer</li><li>Streaks, levels, XP and badges</li><li><a href="../qada-prayer-tracker/">Qada (missed prayer) tracker</a></li><li><a href="../ramadan-fasting-tracker/">Fasting log, tarawih and khatm tracker</a></li><li>Qibla compass and tasbih counter</li><li>Home screen widget with a live countdown</li><li>18 languages</li></ul>'],
      ['Is it free?', 'Yes. The core app is free with a single banner ad and no full-screen ads. The optional PrayNex Plus subscription removes ads and adds themes, streak protection, detailed analysis, shared goals, chat and group creation (EUR 1.99/month, EUR 14.99/year or EUR 29.99 lifetime).'],
    ],
    sss: [
      ['What is the best free salah tracker?', 'It depends on what you need. PrayNex is free for tracking, one prayer buddy, a qada counter and a fasting log. FivePrayer and Just Pray also offer circles with friends and have far more users. Our comparison of salah tracker apps lists the differences.'],
      ['Is PrayNex on iPhone?', 'PrayNex is on Android (Google Play) today. An iOS version is in preparation.'],
    ],
  },
  {
    slug: 'de/gebets-app',
    lang: 'de',
    grup: 'takip',
    kisa: 'Gebets-App mit Gebetspartner',
    title: 'Gebets-App kostenlos: Gebetszeiten, Adhan und Gebetspartner | PrayNex',
    desc: 'Gebetszeiten für deine Stadt in Deutschland, Adhan-Benachrichtigung, Gebets-Tracker und ein Gebetspartner, der sieht, wann du betest. PrayNex ist kostenlos, auch auf Türkisch.',
    h1: 'Gebets-App mit Gebetspartner',
    ozet: 'PrayNex ist eine kostenlose Android-App für Gebetszeiten, Adhan-Benachrichtigungen und das Verfolgen der fünf täglichen Gebete. Das Besondere: Du kannst einen Freund als Gebetspartner hinzufügen und ihr seht gegenseitig, wer welches Gebet verrichtet hat. Die App gibt es auf Deutsch, Türkisch und in 16 weiteren Sprachen.',
    bolumler: [
      ['Gebetszeiten in Deutschland', 'PrayNex zeigt die Gebetszeiten für deinen Standort mit Countdown bis zum nächsten Gebet. Auf unserer Website findest du außerdem Gebetszeiten nach Diyanet für <a href="../gebetszeiten/berlin/">Berlin</a>, <a href="../gebetszeiten/koln/">Köln</a>, <a href="../gebetszeiten/hamburg/">Hamburg</a>, <a href="../gebetszeiten/munchen/">München</a>, <a href="../gebetszeiten/frankfurt/">Frankfurt</a>, <a href="../gebetszeiten/stuttgart/">Stuttgart</a>, <a href="../gebetszeiten/dusseldorf/">Düsseldorf</a>, <a href="../gebetszeiten/duisburg/">Duisburg</a> und <a href="../gebetszeiten/dortmund/">Dortmund</a>.'],
      ['Funktionen', '<ul><li>Gebetszeiten, Countdown und Adhan</li><li>Gebets-Tracker mit Serien, Leveln und Abzeichen</li><li>Qada-Tracker für nachzuholende Gebete, dazu der <a href="../qada-gebete-rechner/">Qada-Rechner</a></li><li>Qibla-Kompass und Tasbih-Zähler</li><li>Widget für den Startbildschirm mit Countdown</li></ul>'],
      ['Kostenlos?', 'Ja. Die Grundfunktionen sind kostenlos, mit einem einzigen Werbebanner. PrayNex Plus (optional) entfernt die Werbung und bietet Themes, Serienschutz, Analysen, gemeinsame Ziele, Chat und Gruppen (1,99 €/Monat, 14,99 €/Jahr, 29,99 € einmalig).'],
    ],
    sss: [
      ['Gibt es die App auf Türkisch?', 'Ja, PrayNex ist auf Türkisch, Deutsch, Arabisch, Englisch und weiteren Sprachen verfügbar.'],
      ['Gibt es PrayNex für iPhone?', 'Derzeit für Android (Google Play). Eine iOS-Version ist in Vorbereitung.'],
    ],
  },
  {
    slug: 'en/best-salah-tracker-apps',
    lang: 'en',
    tarih: '2026-12-29',
    grup: 'karsilastirma',
    kisa: 'Salah tracker apps compared',
    title: 'Best Salah Tracker Apps 2026: 6 Apps Compared | PrayNex',
    desc: 'Six salah tracker apps compared by friend tracking, qada counter, fasting log, ads and price: FivePrayer, Just Pray, Everyday Muslim, Pillars, Niyyah and PrayNex.',
    h1: 'Best salah tracker apps in 2026, compared',
    ozet: 'There is no single best salah tracker. FivePrayer is the most widely used of the six apps here and says it has no ads. Pillars suits people who want a simple tracker without ads. PrayNex and Niyyah fit if you want to track with friends and also count qada prayers for free. We make PrayNex, so we name our sources and also say where other apps are the better choice.',
    bolumler: [
      ['Comparison table', '<table class="kars"><thead><tr><th>App</th><th>Track with friends</th><th>Qada counter</th><th>Fasting log</th><th>Ads and price</th><th>Google Play</th></tr></thead><tbody><tr><td>FivePrayer</td><td>Yes (My Circle)</td><td>Not stated</td><td>Not stated</td><td>“Free to use, no ads”; a Pro version exists</td><td>1M+ downloads, 4.7</td></tr><tr><td>Just Pray</td><td>Yes (Prayer Circles)</td><td>Not stated</td><td>Not stated</td><td>Subscription options shown in the app</td><td>100K+ downloads, 4.7</td></tr><tr><td>Everyday Muslim</td><td>Yes (prayer groups and group chat)</td><td>Not stated</td><td>Not stated</td><td>Prices not stated</td><td>100K+ downloads, 4.7</td></tr><tr><td>Pillars</td><td>Not stated</td><td>Not stated</td><td>Announced as coming soon</td><td>No ads</td><td>500K+ downloads, 4.4</td></tr><tr><td>Niyyah</td><td>Yes (private circles)</td><td>Yes, free</td><td>Yes, in the paid Pro version</td><td>No ads; Pro version</td><td>1K+ downloads</td></tr><tr><td>PrayNex (our app)</td><td>Yes (prayer buddy and groups)</td><td>Yes, free</td><td>Yes, free</td><td>One banner ad, no full-screen ads; optional Plus removes it</td><td>100+ downloads, 8 reviews so far</td></tr></tbody></table><p class="kaynak">Source: the apps’ Google Play pages. FivePrayer, Just Pray, Everyday Muslim and PrayNex were checked on 29 December 2026, Pillars and Niyyah in a copy from October 2026. “Not stated” means the store page does not mention it; the app may still have it. Features and prices change, so check the store page before you decide.</p>'],
      ['Which one should you choose?', '<ul><li><strong>You want a large, established app:</strong> FivePrayer or Just Pray. Both have friend circles.</li><li><strong>You want no ads at all without paying:</strong> FivePrayer, Pillars and Niyyah say they have none. PrayNex shows one banner unless you have Plus.</li><li><strong>You want a community with chat:</strong> Everyday Muslim has prayer groups and group chat.</li><li><strong>You want to track with one friend or your family:</strong> PrayNex is built around this. You both see which prayers the other has prayed and get a notification.</li><li><strong>You have missed prayers to make up:</strong> Niyyah and PrayNex both offer a free qada counter.</li><li><strong>You use an iPhone:</strong> PrayNex is Android only for now, so look at the App Store pages of the others.</li></ul>'],
      ['What to check before you install', '<ol><li>Can you mark a prayer with one tap, also from the home screen?</li><li>Do the prayer times match your mosque, and can you adjust them by a few minutes?</li><li>What exactly do friends see, and can you turn it off?</li><li>Which features stop working without a subscription?</li><li>Does the app ask for your precise location, and does it need it?</li></ol>'],
      ['Where PrayNex is strong, and where it is not', 'Free in PrayNex: prayer times, tracking, a prayer buddy, a <a href="../qada-prayer-tracker/">qada counter</a>, a <a href="../ramadan-fasting-tracker/">fasting log</a>, khatm, qibla, tasbih and a widget, in 18 languages. Creating a group, shared goals and detailed insights need Plus (EUR 1.99 a month, EUR 14.99 a year or EUR 29.99 once). PrayNex is young and has few users, there is no iPhone version yet, and it is not a Quran reader.'],
    ],
    sss: [
      ['What is the best salah tracker app to use with friends?', 'FivePrayer, Just Pray, Everyday Muslim, Niyyah and PrayNex all offer some form of tracking with friends. PrayNex is made for two people who keep each other going: both see which prayers the other has prayed. Joining a group is free; creating one needs Plus.'],
      ['Is there a salah tracker without ads?', 'FivePrayer, Pillars and Niyyah say on their store pages that they have no ads. PrayNex shows a single banner, never a full-screen ad, and none on the prayer times screen. Plus removes the banner.'],
      ['Which salah tracker also counts qada prayers?', 'PrayNex has a free qada counter for the five prayers and witr. Niyyah also lists a free qada (kaza) tracker on its store page.'],
    ],
  },
  {
    slug: 'en/qada-prayer-tracker',
    lang: 'en',
    tarih: '2026-12-29',
    grup: 'kaza',
    kisa: 'Qada prayer tracker',
    title: 'Qada Prayer Tracker: Count Missed Prayers for Free | PrayNex',
    desc: 'Estimate your missed (qada) prayers, plan how to make them up and count them down. With a worked example and a free qada tracker for Android.',
    h1: 'Qada prayer tracker: count your missed prayers down',
    ozet: 'To track qada prayers, estimate how many days you missed, enter that number for each prayer and subtract one every time you make a prayer up. PrayNex has a free counter for Fajr, Dhuhr, Asr, Maghrib, Isha and witr, so you always see what is left.',
    bolumler: [
      ['How to estimate your missed prayers', '<ol><li>Write down the periods in which you did not pray, for example two years.</li><li>Turn them into days: 2 years are about 730 days.</li><li>Take off the days on which you did pray, and days on which prayer was not required of you.</li><li>The result is the number for each prayer. 730 days are 730 Fajr, 730 Dhuhr and so on.</li></ol><p>The <a href="../qada-prayer-calculator/">qada prayer calculator</a> does this for you. If you are not sure, many people choose the higher estimate. Scholars differ on some questions, such as witr or prayers missed on purpose. Ask an imam you trust.</p>'],
      ['How long does it take?', '<table class="kars"><thead><tr><th>Extra prayers per day</th><th>One missed year (1,825 prayers)</th></tr></thead><tbody><tr><td>1</td><td>about 5 years</td></tr><tr><td>5 (one with each daily prayer)</td><td>about 1 year</td></tr><tr><td>10</td><td>about 6 months</td></tr></tbody></table><p>One qada prayer with each daily prayer is a plan many can keep: one day of today, one day of the past. Witr is not included in this table.</p>'],
      ['Tracking it in PrayNex', '<ol><li>Open the qada tracker and enter the number for each prayer.</li><li>When you have made a prayer up, tap to count it down.</li><li>Correct the numbers at any time if your estimate changes.</li></ol><p>The counter is free. PrayNex also has a <a href="../salah-tracker/">daily salah tracker</a>, so fewer new prayers are missed.</p>'],
    ],
    sss: [
      ['Is there a free app to track qada prayers?', 'Yes. The qada counter in PrayNex for Android is free. It counts the five daily prayers and witr separately.'],
      ['How do I calculate missed prayers for several years?', 'Multiply the years by 365, subtract the days you did pray, and use the result for each of the five prayers. Three years are about 1,095 days, so 1,095 of each prayer.'],
      ['Can I track make-up fasts too?', 'Yes. The fasting log in PrayNex counts the days you still have to make up and subtracts them when you do.'],
    ],
  },
  {
    slug: 'en/ramadan-fasting-tracker',
    lang: 'en',
    tarih: '2026-12-29',
    grup: 'oruc',
    kisa: 'Ramadan fasting tracker',
    title: 'Ramadan 2027 Fasting Tracker: Fasts, Tarawih, Khatm | PrayNex',
    desc: 'Track your fasts, make-up days, tarawih and khatm in Ramadan 2027. Key dates, a 30-day khatm plan and the free fasting log in the PrayNex Android app.',
    h1: 'Ramadan 2027 fasting tracker',
    ozet: 'With a fasting tracker you mark each day as fasted or not fasted, and the days to make up are counted for you. PrayNex does this for free on Android and also tracks tarawih and your khatm. According to the Turkish Diyanet calendar, the first fast of Ramadan 2027 is on Monday, 8 February.',
    bolumler: [
      ['Ramadan 2027 dates', '<table class="kars"><tbody><tr><th>First tarawih</th><td>Sunday, 7 February 2027, in the evening</td></tr><tr><th>First fast</th><td>Monday, 8 February 2027</td></tr><tr><th>Last fast</th><td>Monday, 8 March 2027</td></tr><tr><th>Eid al-Fitr</th><td>9 to 11 March 2027</td></tr></tbody></table><p class="kaynak">Source: Diyanet calendar. Countries and mosques that follow a local moon sighting may start or end a day apart.</p>'],
      ['What you can track', '<ul><li><strong>Fasts:</strong> tap a day to mark it as fasted or not fasted.</li><li><strong>Make-up fasts:</strong> days you did not fast are added to your count. You can change the number yourself.</li><li><strong>Voluntary fasts:</strong> counted for the whole year, not just Ramadan.</li><li><strong>Tarawih:</strong> tap the nights you prayed.</li><li><strong>Khatm:</strong> tick off the 30 juz, alone or shared with your prayer buddy.</li><li><strong>Iftar and suhoor:</strong> a countdown on the home screen and a timetable for your city.</li></ul>'],
      ['A simple khatm plan', 'One juz a day finishes the Quran in 30 days. A juz has about 20 pages in the common 604-page print, so 4 pages with each of the five prayers are enough. Ramadan 2027 has 29 days in this calendar, so read two juz on one day. If you share the khatm with a friend, each of you reads 15 juz: about one every two days.'],
      ['Fasting together, with privacy', 'If you and your prayer buddy both turn on “Fast together”, you see that the other is fasting today. Missed days, make-up fasts and past days stay hidden. This matters because the reason for a missed day is private.'],
    ],
    sss: [
      ['Is there a free fasting tracker for Ramadan?', 'Yes. The fasting log, tarawih tracker and khatm tracker in PrayNex for Android are free.'],
      ['When does Ramadan 2027 start?', 'In the Diyanet calendar the first fast is on Monday, 8 February 2027, and the first tarawih is the evening before. Local moon sighting can move this by a day.'],
      ['How do I keep track of fasts I have to make up?', 'Mark the days you did not fast. PrayNex adds them to your make-up count and lowers it each time you log a make-up fast.'],
    ],
  },
  {
    slug: 'oruc-takibi',
    lang: 'tr',
    tarih: '2026-12-29',
    grup: 'oruc',
    kisa: 'Oruç takibi',
    title: 'Oruç Takibi 2027: Oruç, Kaza Orucu, Teravih ve Hatim | PrayNex',
    desc: 'Ramazan 2027\'de tuttuğun oruçları, kaza oruçlarını, teravihleri ve hatmini takip et. Önemli tarihler, basit bir hatim planı ve ücretsiz PrayNex oruç takibi.',
    h1: 'Oruç takibi: Ramazan 2027',
    ozet: 'Oruç takibinde her günü "tuttum" ya da "tutmadım" diye işaretlersin, kaza edilecek günler de kendiliğinden sayılır. PrayNex bunu Android\'de ücretsiz yapar; teravihi ve hatmi de takip eder. Diyanet takvimine göre Ramazan 2027\'nin ilk orucu 8 Şubat Pazartesi günü tutulacak.',
    bolumler: [
      ['Ramazan 2027 tarihleri', '<table class="kars"><tbody><tr><th>İlk teravih</th><td>7 Şubat 2027 Pazar akşamı</td></tr><tr><th>İlk oruç</th><td>8 Şubat 2027 Pazartesi</td></tr><tr><th>Son oruç</th><td>8 Mart 2027 Pazartesi</td></tr><tr><th>Ramazan Bayramı</th><td>9-11 Mart 2027</td></tr></tbody></table><p class="kaynak">Kaynak: Diyanet takvimi. Şehrinin sahur ve iftar saatleri: <a href="../ramazan-imsakiyesi/">Ramazan imsakiyesi 2027</a>.</p>'],
      ['Neleri takip edebilirsin?', '<ul><li><strong>Oruç:</strong> güne dokun, tuttun mu tutmadın mı işaretle.</li><li><strong>Kaza orucu:</strong> tutamadığın günler kaza sayına eklenir. Sayıyı kendin de değiştirebilirsin.</li><li><strong>Nafile oruç:</strong> yalnız Ramazan\'da değil, yıl boyunca sayılır.</li><li><strong>Teravih:</strong> kıldığın geceleri işaretle.</li><li><strong>Hatim:</strong> 30 cüzü tek başına oku ya da namaz arkadaşınla paylaş.</li><li><strong>İftar ve sahur:</strong> ana ekranda geri sayım.</li></ul>'],
      ['Basit bir hatim planı', 'Günde bir cüz okursan hatim 30 günde biter. Bir cüz yaklaşık 20 sayfadır, yani her vaktin ardından 4 sayfa yeter. Ramazan 2027 29 gün sürdüğü için bir günde iki cüz okuman gerekir. Hatmi bir arkadaşınla paylaşırsan kişi başı 15 cüz düşer: yaklaşık iki günde bir cüz.'],
      ['Birlikte oruç, ama özel kalsın', 'Sen ve namaz arkadaşın "Birlikte oruç" özelliğini açarsanız, birbirinizin yalnız bugün oruçlu olduğunu görürsünüz. Tutulmayan günler, kaza oruçları ve geçmiş günler gizli kalır.'],
    ],
    sss: [
      ['Ücretsiz oruç takip uygulaması var mı?', 'Evet. PrayNex\'in Android uygulamasında oruç, teravih ve hatim takibi ücretsizdir.'],
      ['Kaza orucu nasıl takip edilir?', 'Tutamadığın günleri işaretle, PrayNex bunları kaza sayına ekler. Kaza orucu tuttuğunda da sayı bir azalır.'],
      ['Ramazan 2027 ne zaman başlıyor?', 'Diyanet takvimine göre ilk teravih 7 Şubat 2027 Pazar akşamı, ilk oruç 8 Şubat 2027 Pazartesi günü.'],
    ],
  },
  {
    slug: 'de/gebets-apps-vergleich',
    lang: 'de',
    tarih: '2026-12-29',
    grup: 'karsilastirma',
    kisa: 'Gebets-Apps im Vergleich',
    title: 'Gebets-Apps im Vergleich 2026: 6 Gebets-Tracker | PrayNex',
    desc: 'Sechs Gebets-Tracker im Vergleich: Freunde, Qada, Fasten, Werbung, Preis. FivePrayer, Just Pray, Everyday Muslim, Pillars, Niyyah und PrayNex.',
    h1: 'Gebets-Apps im Vergleich: Welcher Tracker passt zu dir?',
    ozet: 'Die eine beste Gebets-App gibt es nicht. FivePrayer hat von den sechs Apps hier die meisten Nutzer und kommt laut Google Play ohne Werbung aus. Pillars passt, wenn du einen schlichten Tracker ohne Werbung suchst. PrayNex und Niyyah passen, wenn du gemeinsam mit anderen beten und verpasste Gebete kostenlos zählen möchtest. PrayNex ist unsere eigene App, deshalb nennen wir die Quellen und sagen auch, wo andere besser sind.',
    bolumler: [
      ['Vergleichstabelle', '<table class="kars"><thead><tr><th>App</th><th>Mit Freunden</th><th>Qada-Zähler</th><th>Fastentagebuch</th><th>Werbung und Preis</th><th>Google Play</th></tr></thead><tbody><tr><td>FivePrayer</td><td>Ja (My Circle)</td><td>Keine Angabe</td><td>Keine Angabe</td><td>Laut Store kostenlos und ohne Werbung; es gibt eine Pro-Version</td><td>über 1 Mio. Downloads, 4,7</td></tr><tr><td>Just Pray</td><td>Ja (Prayer Circles)</td><td>Keine Angabe</td><td>Keine Angabe</td><td>Abo-Optionen werden in der App angezeigt</td><td>über 100.000 Downloads, 4,7</td></tr><tr><td>Everyday Muslim</td><td>Ja (Gebetsgruppen und Gruppenchat)</td><td>Keine Angabe</td><td>Keine Angabe</td><td>Keine Preisangabe</td><td>über 100.000 Downloads, 4,7</td></tr><tr><td>Pillars</td><td>Keine Angabe</td><td>Keine Angabe</td><td>Angekündigt</td><td>Ohne Werbung</td><td>über 500.000 Downloads, 4,4</td></tr><tr><td>Niyyah</td><td>Ja (private Kreise)</td><td>Ja, kostenlos</td><td>Ja, in der Pro-Version</td><td>Ohne Werbung; Pro-Version</td><td>über 1.000 Downloads</td></tr><tr><td>PrayNex (unsere App)</td><td>Ja (Gebetspartner und Gruppen)</td><td>Ja, kostenlos</td><td>Ja, kostenlos</td><td>Ein Werbebanner, keine Vollbildwerbung; mit Plus werbefrei</td><td>über 100 Downloads, bisher 8 Bewertungen</td></tr></tbody></table><p class="kaynak">Quelle: Google-Play-Seiten der Apps. FivePrayer, Just Pray, Everyday Muslim und PrayNex am 29. Dezember 2026 geprüft, Pillars und Niyyah nach einer Kopie vom Oktober 2026. „Keine Angabe“ heißt: Die Store-Seite erwähnt es nicht, die App kann es trotzdem haben.</p>'],
      ['Welche App für wen?', '<ul><li><strong>Du willst eine große, bewährte App:</strong> FivePrayer oder Just Pray, beide mit Freundeskreisen.</li><li><strong>Du willst gar keine Werbung und nichts bezahlen:</strong> FivePrayer, Pillars und Niyyah geben an, werbefrei zu sein.</li><li><strong>Du suchst eine Gemeinschaft mit Chat:</strong> Everyday Muslim.</li><li><strong>Du willst mit einem Freund oder der Familie dranbleiben:</strong> Dafür ist PrayNex gemacht. Ihr seht gegenseitig, wer welches Gebet verrichtet hat.</li><li><strong>Du willst Gebete nachholen:</strong> Niyyah und PrayNex haben beide einen kostenlosen Qada-Zähler.</li><li><strong>Du hast ein iPhone:</strong> PrayNex gibt es bisher nur für Android, schau dir die anderen im App Store an.</li></ul>'],
      ['Worauf du achten solltest', '<ol><li>Lässt sich ein Gebet mit einem Tippen markieren?</li><li>Stimmen die Zeiten mit deiner Moschee überein, und kannst du sie um ein paar Minuten anpassen?</li><li>Was genau sehen deine Freunde, und kannst du es abschalten?</li><li>Welche Funktionen gibt es nur im Abo?</li><li>Braucht die App deinen genauen Standort?</li></ol>'],
      ['Stärken und Schwächen von PrayNex', 'Kostenlos sind Gebetszeiten, Tracker, Gebetspartner, Qada-Zähler, Fastentagebuch, Khatm, Qibla, Tasbih und Widget, in 18 Sprachen, auch Deutsch und Türkisch. Eine eigene Gruppe gründen, gemeinsame Ziele und ausführliche Analysen gehören zu Plus (1,99 € im Monat, 14,99 € im Jahr oder einmalig 29,99 €). PrayNex ist noch jung und hat wenige Nutzer, eine iPhone-Version fehlt noch, und zum Koranlesen ist die App nicht gedacht. Mehr dazu: <a href="../gebets-app/">Gebets-App mit Gebetspartner</a>.'],
    ],
    sss: [
      ['Welche Gebets-App eignet sich für Freunde und Familie?', 'FivePrayer, Just Pray, Everyday Muslim, Niyyah und PrayNex haben Funktionen für Freunde. PrayNex ist besonders auf zwei Personen ausgelegt, die sich gegenseitig motivieren. Einer Gruppe beizutreten ist kostenlos, eine zu gründen gehört zu Plus.'],
      ['Gibt es eine Gebets-App ohne Werbung?', 'FivePrayer, Pillars und Niyyah geben auf ihren Store-Seiten an, keine Werbung zu zeigen. PrayNex zeigt ein Banner, aber keine Vollbildwerbung und keine Werbung bei den Gebetszeiten. Mit Plus entfällt das Banner.'],
      ['Welche App zählt verpasste Gebete?', 'PrayNex hat einen kostenlosen Qada-Zähler für die fünf Gebete und Witr. Auch Niyyah nennt im Store einen kostenlosen Qada-Tracker.'],
    ],
  },
  {
    slug: 'de/fasten-tracker',
    lang: 'de',
    tarih: '2026-12-29',
    grup: 'oruc',
    kisa: 'Fasten-Tracker für Ramadan',
    title: 'Fasten-Tracker Ramadan 2027: Fasttage, Tarawih, Khatm | PrayNex',
    desc: 'Fasttage, nachzuholende Tage, Tarawih und Khatm im Ramadan 2027 festhalten: Termine, ein einfacher Khatm-Plan und das kostenlose Fastentagebuch von PrayNex.',
    h1: 'Fasten-Tracker für Ramadan 2027',
    ozet: 'In einem Fasten-Tracker markierst du jeden Tag als gefastet oder nicht gefastet, und die nachzuholenden Tage werden für dich gezählt. PrayNex macht das auf Android kostenlos und hält auch Tarawih und deine Khatm fest. Nach dem Diyanet-Kalender ist der erste Fastentag am Montag, 8. Februar 2027.',
    bolumler: [
      ['Termine im Ramadan 2027', '<table class="kars"><tbody><tr><th>Erstes Tarawih</th><td>Sonntag, 7. Februar 2027, abends</td></tr><tr><th>Erster Fastentag</th><td>Montag, 8. Februar 2027</td></tr><tr><th>Letzter Fastentag</th><td>Montag, 8. März 2027</td></tr><tr><th>Ramadanfest</th><td>9. bis 11. März 2027</td></tr></tbody></table><p class="kaynak">Quelle: Diyanet-Kalender. Deine Moscheegemeinde kann andere Tage bekanntgeben. Imsak und Iftar für deine Stadt: <a href="../ramadan-kalender/">Ramadan-Kalender 2027</a>.</p>'],
      ['Was du festhalten kannst', '<ul><li><strong>Fasttage:</strong> Tippe auf einen Tag und markiere ihn als gefastet oder nicht gefastet.</li><li><strong>Nachzuholende Tage:</strong> Nicht gefastete Tage kommen automatisch dazu. Du kannst die Zahl selbst ändern.</li><li><strong>Freiwilliges Fasten:</strong> wird das ganze Jahr über gezählt.</li><li><strong>Tarawih:</strong> Markiere die Nächte, in denen du gebetet hast.</li><li><strong>Khatm:</strong> Hake die 30 Dschuz ab, allein oder mit deinem Gebetspartner geteilt.</li><li><strong>Iftar und Sahur:</strong> Countdown auf der Startseite der App.</li></ul>'],
      ['Ein einfacher Khatm-Plan', 'Mit einem Dschuz am Tag bist du in 30 Tagen fertig. Ein Dschuz hat etwa 20 Seiten, das sind 4 Seiten nach jedem der fünf Gebete. Ramadan 2027 dauert nach diesem Kalender 29 Tage, an einem Tag liest du also zwei. Teilst du die Khatm mit einem Freund, bleiben für jeden 15 Dschuz: etwa einer alle zwei Tage.'],
      ['Gemeinsam fasten, aber privat', 'Wenn du und dein Gebetspartner „Zusammen fasten“ einschaltet, seht ihr nur, dass der andere heute fastet. Ausgelassene und nachgeholte Tage und die Vergangenheit bleiben verborgen.'],
    ],
    sss: [
      ['Gibt es einen kostenlosen Fasten-Tracker für Ramadan?', 'Ja. Fastentagebuch, Tarawih-Tracker und Khatm-Tracker sind in PrayNex für Android kostenlos.'],
      ['Wie zähle ich Tage, die ich nachholen muss?', 'Markiere die Tage, an denen du nicht gefastet hast. PrayNex zählt sie zusammen und zieht jeden nachgeholten Tag wieder ab.'],
      ['Wann beginnt Ramadan 2027?', 'Nach dem Diyanet-Kalender ist der erste Fastentag Montag, der 8. Februar 2027. Das erste Tarawih-Gebet ist am Abend davor.'],
    ],
  },
  {
    "slug": "kaza-namazi-hesaplama",
    "lang": "tr",
    "tarih": "2026-12-29",
    "grup": "kaza-hesap",
    "arac": "kaza",
    "kisa": "Kaza namazı hesaplama",
    "title": "Kaza Namazı Hesaplama: Kaç Vakit Borcun Var? | PrayNex",
    "desc": "Kaza namazı borcunu ücretsiz hesapla: süreyi ya da yaşını yaz, sabahtan vitire kaç kaza namazın olduğunu ve günde kaç kazayla ne zaman bitireceğini gör.",
    "h1": "Kaza namazı hesaplama",
    "ozet": "Kılmadığın süreyi ya da yaşını yaz. Her vakit için kaç kaza namazın olduğunu ve ne kadar sürede bitirebileceğini hemen gör.",
    "bolumler": [
      [
        "Kaza namazı nasıl hesaplanır?",
        "<p>Namaz kılmadığın gün sayısı, her vaktin borcudur. Bir yıl kılmadıysan 365 sabah, 365 öğle, 365 ikindi, 365 akşam ve 365 yatsı, yani 1.825 farz namaz eder. Hanefi mezhebine göre vitri de eklersen 2.190 olur.</p><ol><li>Ergenliğe girdiğin günden düzenli kılmaya başladığın güne kadar geçen süreyi bul.</li><li>Yılları 365, kalan ayları 30 ile çarp.</li><li>Bu sürede kıldığın namazları düş. Kadınlar âdet ve lohusalık günlerini de düşer.</li><li>Emin olamadığın yerde fazla olanı seç.</li></ol><p>Hesaplayıcı bu adımları kullanır ve kesirleri yukarı yuvarlar.</p>"
      ],
      [
        "Yıllara göre kaza namazı tablosu",
        "<table class=\"kars\"><thead><tr><th>Kılınmayan süre</th><th>Her vakitten</th><th>Beş vakit toplamı</th><th>Vitir ile</th></tr></thead><tbody><tr><td>1 yıl</td><td>365</td><td>1.825</td><td>2.190</td></tr><tr><td>2 yıl</td><td>730</td><td>3.650</td><td>4.380</td></tr><tr><td>5 yıl</td><td>1.825</td><td>9.125</td><td>10.950</td></tr><tr><td>10 yıl</td><td>3.650</td><td>18.250</td><td>21.900</td></tr><tr><td>15 yıl</td><td>5.475</td><td>27.375</td><td>32.850</td></tr><tr><td>20 yıl</td><td>7.300</td><td>36.500</td><td>43.800</td></tr></tbody></table><p>Her vakit namazının yanında bir kaza kılarsan, kılmadığın süre kadar zamanda bitirirsin: 5 yıllık borç yaklaşık 5 yılda. Günde iki günlük kaza kılarsan süre yarıya iner.</p>"
      ],
      [
        "Hangi namazlar kaza edilir?",
        "Beş vaktin farzları ve Hanefi mezhebinde vitir kaza edilir. Sünnetler genelde kaza edilmez; yalnız sabah namazını kaçıran kişi aynı gün öğleden önce sünnetini de kılabilir. Kaynak: <a href=\"https://www.diyanethaber.com.tr/gecmis-namazlari-kazasi-nasil-kilinir\">Diyanet Haber, geçmiş namazların kazası</a>."
      ],
      [
        "Borcu nasıl takip edersin?",
        "Büyük sayılar göz korkutabilir. Her gün aynı küçük sayıyla devam etmek işi kolaylaştırır. Vakit vakit saymak ve kıldıkça düşmek için <a href=\"../kaza-namazi-takibi/\">kaza namazı takibi rehberine</a> bak."
      ]
    ],
    "sss": [
      [
        "Kaç kaza namazım olduğunu bilmiyorsam ne yapmalıyım?",
        "Süreyi tahmin et ve emin olamadığın yerde fazla olanı al. Yaşını yazarak da hesaplayabilirsin: şimdiki yaşından ergenliğe girdiğin yaşı ve düzenli kıldığın yılları çıkar."
      ],
      [
        "Kaza namazı hesabı kaç yaşından başlar?",
        "Ergenliğe girdiğin yaştan. Yaşı hatırlamayanlar için bazı hocalar ihtiyaten erkeklerde 12, kızlarda 9 yaşı esas alır. Ergenlik belirtisi görülmediyse 15 yaş alınır."
      ],
      [
        "Vitir namazı kaza edilir mi?",
        "Hanefi mezhebinde vitir vaciptir ve kaza edilir. Diğer mezheplerde vitir sünnettir. Hesaplayıcıda vitri açıp kapatabilirsin."
      ],
      [
        "Âdet döneminde kılınmayan namazlar kaza edilir mi?",
        "Hayır. Âdet ve lohusalık günlerinde namaz farz değildir, bu günlerin kazası da gerekmez. Hesaplayıcıda bu günleri düşebilirsin."
      ],
      [
        "Günde kaç kaza namazı kılınabilir?",
        "Bir sınır yoktur. Güneş doğarken, tam tepedeyken ve batarken olan kerahat vakitleri dışında istediğin kadar kılabilirsin. Her vaktin yanına bir kaza eklemek kolay bir başlangıçtır."
      ],
      [
        "Bilgilerim kaydediliyor mu?",
        "Hayır. Hesap kendi cihazında yapılır, yazdıkların gönderilmez ve sayfayı kapatınca silinir."
      ]
    ]
  },
  {
    "slug": "en/qada-prayer-calculator",
    "lang": "en",
    "tarih": "2026-12-29",
    "grup": "kaza-hesap",
    "arac": "kaza",
    "kisa": "Qada prayer calculator",
    "title": "Qada Prayer Calculator: How Many Prayers Did You Miss? | PrayNex",
    "desc": "Free qada calculator: enter the years you missed or your age and see how many Fajr, Dhuhr, Asr, Maghrib, Isha and witr to make up, and how long it will take.",
    "h1": "Qada prayer calculator",
    "ozet": "Enter how long you did not pray, or your age. You will see how many of each prayer to make up and how long it could take.",
    "bolumler": [
      [
        "How are missed prayers calculated?",
        "<p>The number of days you did not pray is the number you owe for each prayer. One missed year is 365 Fajr, 365 Dhuhr, 365 Asr, 365 Maghrib and 365 Isha: 1,825 prayers. With witr, which the Hanafi school also makes up, it is 2,190.</p><ol><li>Work out the time from puberty to the day you started praying regularly.</li><li>Multiply the years by 365 and the remaining months by 30.</li><li>Take off the prayers you did pray. Women also take off period and postnatal days.</li><li>Where you are unsure, choose the higher number.</li></ol><p>The calculator follows these steps and rounds up.</p>"
      ],
      [
        "Missed prayers by number of years",
        "<table class=\"kars\"><thead><tr><th>Time missed</th><th>Of each prayer</th><th>Five prayers in total</th><th>With witr</th></tr></thead><tbody><tr><td>1 year</td><td>365</td><td>1,825</td><td>2,190</td></tr><tr><td>2 years</td><td>730</td><td>3,650</td><td>4,380</td></tr><tr><td>5 years</td><td>1,825</td><td>9,125</td><td>10,950</td></tr><tr><td>10 years</td><td>3,650</td><td>18,250</td><td>21,900</td></tr><tr><td>15 years</td><td>5,475</td><td>27,375</td><td>32,850</td></tr><tr><td>20 years</td><td>7,300</td><td>36,500</td><td>43,800</td></tr></tbody></table><p>If you make up one prayer with each daily prayer, it takes as long as the time you missed: five years of prayers in about five years. Two days of prayers a day halves that.</p>"
      ],
      [
        "Which prayers are made up?",
        "The five obligatory prayers, and witr in the Hanafi school. Sunnah prayers are generally not made up. Scholars differ on some questions, such as prayers missed on purpose, so ask an imam you trust."
      ],
      [
        "How do you keep track?",
        "A small number you can keep up every day works better than a big push. The <a href=\"../qada-prayer-tracker/\">qada prayer tracker guide</a> shows how to count the prayers down one by one."
      ]
    ],
    "sss": [
      [
        "What if I do not know how many prayers I missed?",
        "Make a reasonable estimate and choose the higher number where you are unsure. You can also use your age: subtract the age you reached puberty and the years you prayed regularly."
      ],
      [
        "From what age do missed prayers count?",
        "From puberty. If there were no signs of puberty, 15 is used; in Islamic law these are lunar years, so slightly less than 15 solar years. Some teachers take 12 for boys and 9 for girls to be on the safe side."
      ],
      [
        "Do I have to make up witr?",
        "In the Hanafi school witr is wajib and is made up. In the other schools it is a sunnah. You can switch witr on or off in the calculator."
      ],
      [
        "Do women make up prayers missed during their period?",
        "No. Prayer is not required during menstruation and postnatal bleeding, and those prayers are not made up. You can take these days off in the calculator."
      ],
      [
        "Is what I enter saved?",
        "No. The calculation runs on your device. Nothing is sent, and it is gone when you close the page."
      ]
    ]
  },
  {
    "slug": "de/qada-gebete-rechner",
    "lang": "de",
    "tarih": "2026-12-29",
    "grup": "kaza-hesap",
    "arac": "kaza",
    "kisa": "Qada-Rechner",
    "title": "Qada-Rechner: Wie viele Gebete musst du nachholen? | PrayNex",
    "desc": "Kostenloser Qada-Rechner: Zeitraum oder Alter eingeben und sehen, wie viele Gebete du nachholen musst, von Fadschr bis Witr, und wie lange es dauert.",
    "h1": "Qada-Rechner: verpasste Gebete berechnen",
    "ozet": "Gib ein, wie lange du nicht gebetet hast, oder rechne nach deinem Alter. Du siehst sofort, wie viele Gebete du nachholen musst und wie lange das dauern kann.",
    "bolumler": [
      [
        "Wie berechnet man verpasste Gebete?",
        "<p>Die Zahl der Tage ohne Gebet ist die Zahl, die du von jedem Gebet nachholst. Ein Jahr sind 365 Mal Fadschr, Zuhr, Asr, Maghrib und Ischa, zusammen 1.825 Gebete. Mit Witr, das in der hanafitischen Rechtsschule auch nachgeholt wird, sind es 2.190.</p><ol><li>Bestimme die Zeit von der Pubertät bis zu dem Tag, an dem du regelmäßig zu beten begonnen hast.</li><li>Rechne die Jahre mal 365 und die übrigen Monate mal 30.</li><li>Zieh die Gebete ab, die du verrichtet hast. Frauen ziehen auch die Tage der Periode und des Wochenbetts ab.</li><li>Wenn du unsicher bist, nimm die höhere Zahl.</li></ol><p>Der Rechner geht genauso vor und rundet auf.</p>"
      ],
      [
        "Verpasste Gebete nach Jahren",
        "<table class=\"kars\"><thead><tr><th>Zeitraum</th><th>Je Gebet</th><th>Fünf Gebete zusammen</th><th>Mit Witr</th></tr></thead><tbody><tr><td>1 Jahr</td><td>365</td><td>1.825</td><td>2.190</td></tr><tr><td>2 Jahre</td><td>730</td><td>3.650</td><td>4.380</td></tr><tr><td>5 Jahre</td><td>1.825</td><td>9.125</td><td>10.950</td></tr><tr><td>10 Jahre</td><td>3.650</td><td>18.250</td><td>21.900</td></tr><tr><td>15 Jahre</td><td>5.475</td><td>27.375</td><td>32.850</td></tr><tr><td>20 Jahre</td><td>7.300</td><td>36.500</td><td>43.800</td></tr></tbody></table><p>Wenn du zu jedem täglichen Gebet eines nachholst, brauchst du so lange, wie du nicht gebetet hast: für fünf Jahre etwa fünf Jahre. Mit den Gebeten von zwei Tagen pro Tag halbiert sich die Zeit.</p>"
      ],
      [
        "Welche Gebete werden nachgeholt?",
        "Die fünf Pflichtgebete und in der hanafitischen Rechtsschule auch Witr. Sunna-Gebete werden in der Regel nicht nachgeholt. Bei manchen Fragen sind sich Gelehrte nicht einig, zum Beispiel bei absichtlich ausgelassenen Gebeten. Frag dazu einen Imam, dem du vertraust."
      ],
      [
        "Wie behältst du den Überblick?",
        "Eine kleine Zahl, die du jeden Tag schaffst, hilft mehr als ein großer Anlauf. In <a href=\"../gebets-app/\">PrayNex</a> trägst du die Zahlen einmal ein und ziehst nach jedem nachgeholten Gebet eins ab."
      ]
    ],
    "sss": [
      [
        "Was mache ich, wenn ich die genaue Zahl nicht kenne?",
        "Schätze den Zeitraum und nimm im Zweifel die höhere Zahl. Du kannst auch nach deinem Alter rechnen: Zieh das Alter bei Beginn der Pubertät und die Jahre ab, in denen du regelmäßig gebetet hast."
      ],
      [
        "Ab welchem Alter zählen verpasste Gebete?",
        "Ab der Pubertät. Gab es keine Anzeichen, gilt 15. Manche Gelehrte nehmen vorsichtshalber 12 Jahre bei Jungen und 9 bei Mädchen."
      ],
      [
        "Muss ich Witr nachholen?",
        "In der hanafitischen Rechtsschule ist Witr wadschib und wird nachgeholt. In den anderen Rechtsschulen ist es Sunna. Im Rechner kannst du Witr an- und ausschalten."
      ],
      [
        "Holen Frauen Gebete aus der Zeit der Periode nach?",
        "Nein. Während der Periode und im Wochenbett ist das Gebet keine Pflicht, und diese Gebete werden nicht nachgeholt. Im Rechner kannst du die Tage abziehen."
      ],
      [
        "Werden meine Angaben gespeichert?",
        "Nein. Der Rechner läuft auf deinem Gerät. Nichts wird verschickt, und beim Schließen der Seite ist alles weg."
      ]
    ]
  },
];
