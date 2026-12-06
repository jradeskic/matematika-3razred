/* Pogledi "kraj" (kraj lekcije) i "kartice" (kartice lekcije).
   Sadrzaj je pouzdani HTML podskup; oznake i brojevi idu kroz esc. */
(function () {
  const KEMIJA = window.KEMIJA;
  const esc = KEMIJA.esc;
  const glavno = () => document.getElementById("glavno");
  const popis = (niz, oznaka) => '<' + oznaka + '>' + (niz || []).map(t => '<li>' + t + '</li>').join("") + '</' + oznaka + '>';

  function pokaziOdgovor(tekst, gumb) {
    return '<button type="button" class="gumb pokazi">' + gumb + '</button><div class="odgovor" hidden>' + tekst + '</div>';
  }

  function racun(r) {
    return '<dl class="racun">' +
      '<dt>Zadano</dt><dd>' + popis(r.zadano, "ul") + '</dd>' +
      '<dt>Traži se</dt><dd>' + r.traziSe + '</dd>' +
      '<dt>Izradak</dt><dd>' + popis(r.izradak, "ul") + '</dd>' +
      '<dt>Odgovor</dt><dd><b>' + r.odgovor + '</b></dd></dl>';
  }

  function pokus(p) {
    return '<section id="pokus" class="blok pokus-blok"><h2>Pokus iz kuhinje: ' + p.naslov + '</h2>' +
      (p.odrasla ? '<p class="odrasla">Uz odraslu osobu</p>' : '') +
      '<div class="oznaka">Pribor</div>' + popis(p.pribor, "ul") +
      '<div class="oznaka">Koraci</div>' + popis(p.koraci, "ol") +
      '<div class="oznaka">Što ćeš vidjeti</div><p>' + p.opazanje + '</p>' +
      '<div class="oznaka">Zašto</div><p>' + p.zasto + '</p></section>';
  }

  KEMIJA.pogledi.kraj = function (l) {
    const o = esc(l.oznaka);
    const z = KEMIJA.napredak.ucitaj(l.oznaka);
    const rez = r => r ? '<span class="kviz-najbolje">(najbolje ' + esc(r.najbolje) + '/' + esc(r.ukupno) + ')</span>' : "";
    const objasni = (l.objasni || []).map(q =>
      '<div class="stavka"><p><b>' + q.pitanje + '</b></p>' + pokaziOdgovor('<p>' + q.odgovor + '</p>', "Pokaži odgovor") + '</div>').join("");
    const udz = (l.udzbenik || []).map(u =>
      '<div class="stavka"><p><b>' + esc(u.broj) + '.</b> ' + u.pitanje + '</p>' +
      pokaziOdgovor(u.racun ? racun(u.racun) : '<p>' + u.rjesenje + '</p>', "Rješenje") + '</div>').join("");
    glavno().innerHTML =
      '<a class="natrag-lekcije" href="#lekcija/' + o + '">← Natrag na zagonetke</a>' +
      '<h2 class="lekcija-naslov">Kraj lekcije ' + o + ' ' + esc(l.naslov) + '</h2>' +
      '<section id="objasni" class="blok objasni-blok"><h2>Sad znaš objasniti</h2><p class="uputa">Reci naglas, pa otvori.</p>' + objasni + '</section>' +
      '<section id="moras-znati" class="blok moras-blok"><h2>Moraš znati</h2>' + popis(l.morasZnati, "ul") + '</section>' +
      '<section id="udzbenik" class="blok udz-blok"><h2>Pitanja iz udžbenika</h2>' + udz + '</section>' +
      (l.pokus ? pokus(l.pokus) : "") +
      '<div class="kraj-poveznice">' +
      '<a class="gumb velik na-kviz" id="na-kviz-pojmovi" href="#lekcija/' + o + '/kviz/pojmovi"><span>Kviz: pojmovi i definicije</span>' + rez(z.kvizovi.pojmovi) + '</a>' +
      '<a class="gumb velik na-kviz" id="na-kviz-zasto" href="#lekcija/' + o + '/kviz/zasto"><span>Kviz: zašto</span>' + rez(z.kvizovi.zasto) + '</a>' +
      '<a class="gumb velik" id="na-kartice" href="#lekcija/' + o + '/kartice">Kartice</a></div>' +
      '<p><a class="natrag-lekcije" href="#">Sve lekcije</a></p>';
    glavno().querySelectorAll("button.pokazi").forEach(b => b.addEventListener("click", () => {
      b.nextElementSibling.hidden = false; b.hidden = true;
    }));
  };

  KEMIJA.pogledi.kartice = function (l) {
    const povratak = "#lekcija/" + l.oznaka + "/kraj";
    glavno().innerHTML =
      '<a class="natrag-lekcije" href="' + esc(povratak) + '">← Natrag na kraj lekcije</a>' +
      '<h2 class="lekcija-naslov">Kartice ' + esc(l.oznaka) + '</h2><div id="spil"></div>';
    const stavke = (l.kartice || []).map(k => KEMIJA.stavkaKaoKartica("k:" + k.id)).filter(Boolean);
    KEMIJA.spil(glavno().querySelector("#spil"), stavke,
      (id, zna) => { if (!zna) KEMIJA.napredak.ocijeniStavku(id, false); },
      // zamijeni zapis kartica (ne dodaj novi), da natrag u pregledniku ne vrti petlju
      () => { history.replaceState(null, "", povratak); KEMIJA.prikazi(); });
  };
})();
