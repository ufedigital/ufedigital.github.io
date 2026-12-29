/* Kaza namazı hesaplayıcı. Girilen bilgiler tarayıcıdan çıkmaz, kaydedilmez.
   Hesap: 1 yıl = 365, 1 ay = 30 gün; kesirler yukarı yuvarlanır. Test: node tools/hesap.test.mjs */
(function () {
  var VAKIT = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  function yukari(x) { return Math.max(0, Math.ceil(x - 1e-9)); }

  /** g: {mod, yil, ay, yas, basYas, kilinan, oran{vakit:0..1}, vitir, cuma, adet, lohusa} -> {gun, sayi, toplam} */
  function hesapla(g) {
    var aylar, gun;
    if (g.mod === 'yas') {
      var y = g.yas - g.basYas - g.kilinan;
      if (!(y >= 0)) return null;
      aylar = y * 12; gun = y * 365;
    } else {
      aylar = g.yil * 12 + g.ay; gun = g.yil * 365 + g.ay * 30;
    }
    gun = Math.max(0, gun - aylar * (g.adet || 0) - (g.lohusa || 0));
    var sayi = {}, toplam = 0;
    VAKIT.forEach(function (v) {
      var n = gun * g.oran[v];
      if (v === 'dhuhr' && g.cuma) n = n * 6 / 7;
      sayi[v] = yukari(n);
    });
    sayi.witr = g.vitir ? yukari(gun * g.oran.isha) : 0;
    for (var k in sayi) toplam += sayi[k];
    return { gun: yukari(gun), sayi: sayi, toplam: toplam };
  }
  function plan(toplam, gunde) {
    var gun = Math.ceil(toplam / gunde);
    var ay = Math.round(gun / (365.25 / 12));
    return { gun: gun, yil: Math.floor(ay / 12), ay: ay % 12 };
  }
  if (typeof document === 'undefined') { globalThis.KazaHesap = { hesapla: hesapla, plan: plan }; return; }

  var kok = document.getElementById('kaza');
  if (!kok) return;
  var M = JSON.parse(document.getElementById('kaza-metin').textContent);
  var form = kok.querySelector('form'), sonuc = document.getElementById('k-sonuc'), hata = document.getElementById('k-hata');
  var al = function (ad) { return form.elements[ad]; };
  var fmt = function (n) { return n.toLocaleString(M.yerel); };
  var son = null, gunde = 5, secildi = false;
  form.hidden = false;

  function modGoster() {
    var m = al('mod').value;
    document.getElementById('k-sure').hidden = m !== 'sure';
    document.getElementById('k-yas').hidden = m !== 'yas';
  }
  function kapat() { sonuc.hidden = true; hata.textContent = ''; son = null; }
  form.addEventListener('input', kapat);
  form.addEventListener('change', modGoster);
  modGoster();

  /** Boş alan 0 sayılır; zorunlu alan boşsa ya da sınır dışıysa NaN. */
  function sayi(ad, zorunlu) {
    var e = al(ad), t = e.value.trim();
    var n = t === '' && !e.validity.badInput ? (zorunlu ? NaN : 0) : Number(t || NaN);
    var ok = n >= 0 && n <= Number(e.max);
    e.setAttribute('aria-invalid', ok ? 'false' : 'true');
    return ok ? n : NaN;
  }
  function hataVer(m, ad) { hata.textContent = m; var e = al(ad); var d = e.closest('details'); if (d) d.open = true; e.focus(); }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    kapat();
    var g = { mod: al('mod').value, oran: {}, vitir: al('vitir').checked, cuma: al('cuma').checked };
    var alanlar = g.mod === 'yas' ? [['yas', 1], ['basYas', 1], ['kilinan', 0]] : [['yil', 0], ['ay', 0]];
    alanlar = alanlar.concat([['adet', 0], ['lohusa', 0]]);
    for (var i = 0; i < alanlar.length; i++) {
      var ad = alanlar[i][0];
      g[ad] = sayi(ad, alanlar[i][1]);
      if (isNaN(g[ad])) return hataVer(M.hataAlan.replace('{ust}', al(ad).max), ad);
    }
    if (g.mod === 'sure' && !g.yil && !g.ay) return hataVer(M.hataSure, 'yil');
    VAKIT.forEach(function (v) { g.oran[v] = Number(al('o_' + v).value); });
    var r = hesapla(g);
    if (!r) return hataVer(M.hataYas, 'yas');
    goster(r);
  });

  function goster(r) {
    son = r;
    if (!secildi) gunde = r.sayi.witr ? 6 : 5; // her vaktin yanında bir kaza
    document.getElementById('k-toplam').textContent = fmt(r.toplam);
    document.getElementById('k-gun').textContent = r.toplam ? M.gun.replace('{gun}', fmt(r.gun)) : M.yok;
    Object.keys(r.sayi).forEach(function (v) {
      var e = document.getElementById('k-n-' + v);
      e.textContent = fmt(r.sayi[v]);
      e.parentNode.hidden = v === 'witr' && !r.sayi.witr;
    });
    document.getElementById('k-plan').hidden = !r.toplam;
    planGoster();
    document.getElementById('k-kopya').textContent = M.kopyala;
    sonuc.hidden = false;
    sonuc.focus({ preventScroll: true });
    sonuc.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }
  function sureYaz(p) {
    if (!p.yil && !p.ay) return p.gun === 1 ? M.birGun : M.gunler.replace('{n}', fmt(p.gun));
    var b = [];
    if (p.yil) b.push(p.yil === 1 ? M.birYil : M.yillar.replace('{n}', fmt(p.yil)));
    if (p.ay) b.push(p.ay === 1 ? M.birAy : M.aylar.replace('{n}', p.ay));
    return b.join(M.ve);
  }
  function planGoster() {
    if (!son) return;
    [].forEach.call(kok.querySelectorAll('[data-gunde]'), function (b) { b.setAttribute('aria-pressed', String(Number(b.dataset.gunde) === gunde)); });
    if (!son.toplam) return;
    var p = plan(son.toplam, gunde), d = new Date();
    d.setDate(d.getDate() + p.gun);
    document.getElementById('k-bitis').textContent = M.bitis.replace('{gunde}', gunde).replace('{sure}', sureYaz(p))
      .replace('{tarih}', d.toLocaleDateString(M.yerel, { month: 'long', year: 'numeric' }));
  }
  kok.addEventListener('click', function (ev) {
    var b = ev.target.closest('button');
    if (!b) return;
    if (b.dataset.gunde) { gunde = Number(b.dataset.gunde); secildi = true; planGoster(); }
    if (b.id === 'k-kopya' && son) {
      var satir = Object.keys(son.sayi).filter(function (v) { return v !== 'witr' || son.sayi.witr; })
        .map(function (v) { return M.ad[v] + ': ' + son.sayi[v]; });
      var metin = M.kopyaBaslik + '\n' + satir.join('\n') + '\n' + M.toplam + ': ' + son.toplam;
      var olmadi = function () { b.textContent = M.kopyaHata; };
      if (!navigator.clipboard) return olmadi();
      navigator.clipboard.writeText(metin).then(function () { b.textContent = M.kopyalandi; }, olmadi);
    }
  });
})();
