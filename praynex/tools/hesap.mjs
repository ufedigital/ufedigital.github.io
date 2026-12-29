/** Kaza namazı hesaplayıcı: sayfa içi form ve metinleri. Hesap ve etkileşim ../kaza-hesap.js içinde. */
const V = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
const GUNDE = [1, 2, 3, 5, 6, 10];

const METIN = {
  tr: {
    yerel: 'tr-TR', baslik: 'Hesaplayıcı', soru: 'Nasıl hesaplayalım?', modSure: 'Süreyi biliyorum', modYas: 'Yaşımdan hesapla',
    sure: 'Ne kadar süre kılmadın?', yil: 'Yıl', ay: 'Ay',
    yas: 'Şimdiki yaşın', basYas: 'Ergenliğe girdiğin yaş', kilinan: 'Düzenli kıldığın yıl',
    yasNot: 'Yaşı hatırlamıyorsan: bazı hocalar ihtiyaten erkeklerde 12, kızlarda 9 yaşı esas alır. Ergenlik belirtisi görülmediyse 15 yaş alınır.',
    vitir: 'Vitir namazını da say', vitirNot: 'Hanefi mezhebinde vitir de kaza edilir.',
    ayrinti: 'Bazı vakitleri ya da cumaları kıldıysan', ayrintiNot: 'Bu süre içinde her vaktin ne kadarını kaçırdığını seç.',
    oran: [['1', 'Hepsini'], ['0.75', 'Çoğunu'], ['0.5', 'Yarısını'], ['0.25', 'Azını'], ['0', 'Hiçbirini']],
    cuma: 'Cuma namazlarını kıldım (haftada bir öğle düşülür)',
    kadin: 'Kadınlar için: âdet ve lohusalık günleri', kadinNot: 'Bu günlerde namaz farz değildir ve kazası gerekmez.',
    adet: 'Âdet: ayda ortalama gün', lohusa: 'Lohusalık: toplam gün',
    hesapla: 'Kaza borcumu hesapla', gizli: 'Yazdıkların cihazından çıkmaz ve kaydedilmez.',
    toplam: 'Toplam', kaza: 'kaza namazı', gun: 'Yaklaşık {gun} günün karşılığı.', yok: 'Bu bilgilere göre kaza borcun görünmüyor.',
    ad: { fajr: 'Sabah', dhuhr: 'Öğle', asr: 'İkindi', maghrib: 'Akşam', isha: 'Yatsı', witr: 'Vitir' },
    planBaslik: 'Günde kaç kaza kılabilirsin?', planEt: 'Günde {n} kaza',
    bitis: 'Günde {gunde} kaza ile yaklaşık {sure} içinde, {tarih} gibi biter.',
    birGun: '1 gün', gunler: '{n} gün', birAy: '1 ay', aylar: '{n} ay', birYil: '1 yıl', yillar: '{n} yıl', ve: ' ',
    kopyala: 'Sayıları kopyala', kopyalandi: 'Kopyalandı', kopyaHata: 'Kopyalanamadı', kopyaBaslik: 'Kaza namazı borcum (tahmini)',
    ctaBaslik: 'Şimdi kıldıkça düş', ctaMetin: 'Sayıları ücretsiz PrayNex uygulamasına bir kez gir. Her kazadan sonra dokun, kalan borcunu gör.',
    ctaAdim: ['Uygulamayı indir ve ücretsiz hesabını aç.', 'Namazlar sekmesinde <strong>Kaza Takibi</strong> aracını aç.', 'Yukarıdaki sayıları yaz.'],
    not: 'Sonuç bir tahmindir, dini hüküm değildir. Kendi durumun için bir din görevlisine danış.',
    hataAlan: '0 ile {ust} arasında bir sayı yaz.', hataSure: 'Yıl ya da ay yaz.', hataYas: 'Yaşları kontrol et: şimdiki yaşın, ergenlik yaşı ile kıldığın yılların toplamından küçük olamaz.',
    js: 'Hesaplayıcı için JavaScript açık olmalı. Aşağıdaki tablodan da bakabilirsin.',
  },
  en: {
    yerel: 'en-GB', baslik: 'Calculator', soru: 'How do you want to calculate?', modSure: 'I know how long', modYas: 'Use my age',
    sure: 'How long did you not pray?', yil: 'Years', ay: 'Months',
    yas: 'Your age now', basYas: 'Age when you reached puberty', kilinan: 'Years you prayed regularly',
    yasNot: 'Not sure about the age? If there were no signs of puberty, 15 is used. Some teachers take 12 for boys and 9 for girls to be on the safe side.',
    vitir: 'Count witr too', vitirNot: 'In the Hanafi school, missed witr is made up as well.',
    ayrinti: 'If you did pray some of them', ayrintiNot: 'Choose how much of each prayer you missed in that time.',
    oran: [['1', 'All of them'], ['0.75', 'Most'], ['0.5', 'Half'], ['0.25', 'A few'], ['0', 'None']],
    cuma: 'I prayed Jumuah (takes off one Dhuhr a week)',
    kadin: 'For women: period and postnatal days', kadinNot: 'Prayer is not required on these days and they are not made up.',
    adet: 'Period: average days a month', lohusa: 'Postnatal bleeding: total days',
    hesapla: 'Calculate my missed prayers', gizli: 'What you type stays on your device and is not saved.',
    toplam: 'Total', kaza: 'prayers to make up', gun: 'That is about {gun} days of prayers.', yok: 'With these details there is nothing to make up.',
    ad: { fajr: 'Fajr', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha', witr: 'Witr' },
    planBaslik: 'How many can you make up a day?', planEt: '{n} a day',
    bitis: 'With {gunde} a day you would finish in about {sure}, around {tarih}.',
    birGun: '1 day', gunler: '{n} days', birAy: '1 month', aylar: '{n} months', birYil: '1 year', yillar: '{n} years', ve: ' and ',
    kopyala: 'Copy the numbers', kopyalandi: 'Copied', kopyaHata: 'Could not copy', kopyaBaslik: 'My missed prayers (estimate)',
    ctaBaslik: 'Now count them down', ctaMetin: 'Enter the numbers once in the free PrayNex app for Android. Tap after each prayer you make up and see what is left.',
    ctaAdim: ['Install the app and create a free account.', 'Open <strong>Qada Tracker</strong> in the Prayers tab.', 'Type in the numbers above.'],
    not: 'This is an estimate, not a religious ruling. Ask an imam you trust about your own situation.',
    hataAlan: 'Enter a number from 0 to {ust}.', hataSure: 'Enter years or months.', hataYas: 'Check the ages: your age now cannot be lower than the puberty age plus the years you prayed.',
    js: 'The calculator needs JavaScript. You can also use the table below.',
  },
  de: {
    yerel: 'de-DE', baslik: 'Rechner', soru: 'Wie möchtest du rechnen?', modSure: 'Ich kenne den Zeitraum', modYas: 'Nach meinem Alter',
    sure: 'Wie lange hast du nicht gebetet?', yil: 'Jahre', ay: 'Monate',
    yas: 'Dein Alter heute', basYas: 'Alter bei Beginn der Pubertät', kilinan: 'Jahre, in denen du regelmäßig gebetet hast',
    yasNot: 'Du weißt das Alter nicht mehr? Ohne Anzeichen der Pubertät gilt 15. Manche Gelehrte nehmen vorsichtshalber 12 bei Jungen und 9 bei Mädchen.',
    vitir: 'Witr mitzählen', vitirNot: 'In der hanafitischen Rechtsschule wird auch Witr nachgeholt.',
    ayrinti: 'Wenn du einige Gebete verrichtet hast', ayrintiNot: 'Wähle, wie viele du von jedem Gebet in dieser Zeit verpasst hast.',
    oran: [['1', 'Alle'], ['0.75', 'Die meisten'], ['0.5', 'Die Hälfte'], ['0.25', 'Wenige'], ['0', 'Keine']],
    cuma: 'Ich habe das Freitagsgebet verrichtet (ein Mittagsgebet pro Woche weniger)',
    kadin: 'Für Frauen: Periode und Wochenbett', kadinNot: 'An diesen Tagen ist das Gebet keine Pflicht und wird nicht nachgeholt.',
    adet: 'Periode: Tage pro Monat im Schnitt', lohusa: 'Wochenbett: Tage insgesamt',
    hesapla: 'Verpasste Gebete berechnen', gizli: 'Deine Angaben bleiben auf deinem Gerät und werden nicht gespeichert.',
    toplam: 'Insgesamt', kaza: 'Gebete nachzuholen', gun: 'Das entspricht etwa {gun} Tagen.', yok: 'Nach diesen Angaben hast du nichts nachzuholen.',
    ad: { fajr: 'Fadschr', dhuhr: 'Zuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Ischa', witr: 'Witr' },
    planBaslik: 'Wie viele schaffst du am Tag?', planEt: '{n} pro Tag',
    bitis: 'Mit {gunde} pro Tag bist du in etwa {sure} fertig, ungefähr im {tarih}.',
    birGun: '1 Tag', gunler: '{n} Tagen', birAy: '1 Monat', aylar: '{n} Monaten', birYil: '1 Jahr', yillar: '{n} Jahren', ve: ' und ',
    kopyala: 'Zahlen kopieren', kopyalandi: 'Kopiert', kopyaHata: 'Kopieren nicht möglich', kopyaBaslik: 'Meine verpassten Gebete (Schätzung)',
    ctaBaslik: 'Jetzt Gebet für Gebet abhaken', ctaMetin: 'Trag die Zahlen einmal in die kostenlose Android-App PrayNex ein. Tippe nach jedem nachgeholten Gebet und sieh, was noch offen ist.',
    ctaAdim: ['App laden und kostenloses Konto anlegen.', 'Im Tab „Gebete“ die <strong>Nachholgebete</strong> öffnen.', 'Die Zahlen von oben eintragen.'],
    not: 'Das Ergebnis ist eine Schätzung und kein religiöses Urteil. Frag zu deiner eigenen Situation einen Imam, dem du vertraust.',
    hataAlan: 'Gib eine Zahl von 0 bis {ust} ein.', hataSure: 'Gib Jahre oder Monate ein.', hataYas: 'Prüfe die Angaben: Dein Alter heute kann nicht kleiner sein als das Pubertätsalter plus die gebeteten Jahre.',
    js: 'Der Rechner braucht JavaScript. Du kannst auch die Tabelle unten nutzen.',
  },
};

/** site: site adresi, cta: Google Play linki, ctaYazi: düğme yazısı */
export function kazaHesap(lang, { site, cta, ctaYazi }) {
  const m = METIN[lang];
  const alan = (ad, yazi, max, ph = '0') => `<label class="k-alan"><span>${yazi}</span><input type="number" inputmode="numeric" name="${ad}" min="0" max="${max}" step="1" placeholder="${ph}" aria-describedby="k-hata"></label>`;
  const istemci = Object.fromEntries(['yerel', 'gun', 'yok', 'ad', 'toplam', 'bitis', 'birGun', 'gunler', 'birAy', 'aylar', 'birYil', 'yillar', 've', 'kopyala', 'kopyalandi', 'kopyaHata', 'kopyaBaslik', 'hataAlan', 'hataSure', 'hataYas'].map((k) => [k, m[k]]));
  return `<section id="kaza" class="kaza" aria-label="${m.baslik}">
<form hidden novalidate>
<fieldset class="k-mod"><legend>${m.soru}</legend>
<label><input type="radio" name="mod" value="sure" checked><span>${m.modSure}</span></label>
<label><input type="radio" name="mod" value="yas"><span>${m.modYas}</span></label>
</fieldset>
<fieldset id="k-sure"><legend>${m.sure}</legend><div class="k-iki">${alan('yil', m.yil, 90)}${alan('ay', m.ay, 11)}</div></fieldset>
<div id="k-yas" hidden><div class="k-iki k-uc">${alan('yas', m.yas, 110, '')}${alan('basYas', m.basYas, 18, '')}${alan('kilinan', m.kilinan, 90)}</div><p class="k-not">${m.yasNot}</p></div>
<label class="k-onay"><input type="checkbox" name="vitir"${lang === 'en' ? '' : ' checked'}><span>${m.vitir}<small>${m.vitirNot}</small></span></label>
<details><summary>${m.ayrinti}</summary><p class="k-not">${m.ayrintiNot}</p>
<div class="k-oran">${V.map((v) => `<label><span>${m.ad[v]}</span><select name="o_${v}">${m.oran.map(([d, y]) => `<option value="${d}">${y}</option>`).join('')}</select></label>`).join('')}</div>
<label class="k-onay"><input type="checkbox" name="cuma"><span>${m.cuma}</span></label></details>
<details><summary>${m.kadin}</summary><p class="k-not">${m.kadinNot}</p><div class="k-iki">${alan('adet', m.adet, 15)}${alan('lohusa', m.lohusa, 999)}</div></details>
<p id="k-hata" class="k-hata" role="alert"></p>
<button type="submit" class="k-git">${m.hesapla}</button>
<p class="k-not k-orta">${m.gizli}</p>
</form>
<div id="k-sonuc" class="k-sonuc" tabindex="-1" hidden>
<p class="k-top"><b id="k-toplam"></b> ${m.kaza}</p><p id="k-gun" class="k-orta"></p>
<div class="k-vakit">${[...V, 'witr'].map((v) => `<div><span>${m.ad[v]}</span><b id="k-n-${v}"></b></div>`).join('')}</div>
<div id="k-plan"><h2>${m.planBaslik}</h2>
<div class="k-gunde">${GUNDE.map((n) => `<button type="button" data-gunde="${n}" aria-pressed="${n === 5}" aria-label="${m.planEt.replace('{n}', n)}">${n}</button>`).join('')}</div>
<p id="k-bitis" class="k-bitis" aria-live="polite"></p>
<div class="k-uyg"><h2>${m.ctaBaslik}</h2><p>${m.ctaMetin}</p><ol>${m.ctaAdim.map((a) => `<li>${a}</li>`).join('')}</ol>
<p class="k-dugme"><a class="cta" href="${cta}">${ctaYazi}</a><button type="button" id="k-kopya">${m.kopyala}</button></p></div></div>
<p class="k-not">${m.not}</p>
</div>
<noscript><p>${m.js}</p></noscript>
<script type="application/json" id="kaza-metin">${JSON.stringify(istemci).replace(/</g, '\\u003c')}</script>
<script src="${site}/kaza-hesap.js" defer></script>
</section>`;
}
