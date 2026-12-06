/* Pogledi "pocetna" (teme, lekcije, Danas ponovi) i "ponovi" (spil dospjelih kartica). */
(function () {
  const KEMIJA = window.KEMIJA;
  const esc = KEMIJA.esc;
  const glavno = () => document.getElementById("glavno");

  const OZNAKE = { "nova": "nije započeta", "u-tijeku": "u tijeku", "gotova": "gotova ✓" };

  function redLekcije(l) {
    const stanje = KEMIJA.napredak.stanje(l);
    const z = KEMIJA.napredak.ucitaj(l.oznaka);
    const dio = (naziv, r) => r ? naziv + " " + esc(r.najbolje) + "/" + esc(r.ukupno) : "";
    const kviz = stanje === "gotova"
      ? '<span class="red-kviz">najbolje: ' + [dio("pojmovi", z.kvizovi.pojmovi), dio("zašto", z.kvizovi.zasto)].filter(Boolean).join(", ") + '</span>' : "";
    return '<a class="lekcija-red" href="#lekcija/' + esc(l.oznaka) + '" data-oznaka="' + esc(l.oznaka) +
      '" data-stanje="' + esc(stanje) + '">' +
      '<span class="red-glavno"><span class="red-oznaka">' + esc(l.oznaka) + '</span> ' +
      '<span class="red-naslov">' + esc(l.naslov) + '</span></span>' +
      (l.stranice ? '<span class="red-str">str. ' + esc(l.stranice) + '</span>' : "") +
      '<span class="red-stanje">' + esc(OZNAKE[stanje]) + '</span>' + kviz + '</a>';
  }

  function kutijaDanas() {
    const broj = KEMIJA.napredak.rasporedZaDanas().filter(id => KEMIJA.stavkaKaoKartica(id)).length;
    let tijelo;
    if (broj > 0) {
      tijelo = '<p>Danas za ponavljanje: <b>' + esc(broj) + '</b></p>' +
        '<a class="gumb velik" href="#ponovi">Ponovi</a>';
    } else if (KEMIJA.napredak.gotoveOznake().length === 0) {
      tijelo = '<p>Kad završiš prvu lekciju, ovdje će te čekati ponavljanje.</p>';
    } else {
      tijelo = '<p>Danas nema ničega za ponoviti. Bravo!</p>';
    }
    return '<section id="danas-ponovi" data-broj="' + broj + '"><h2>Danas ponovi</h2>' + tijelo + '</section>';
  }

  KEMIJA.pogledi.pocetna = function () {
    const teme = KEMIJA.teme.map(t =>
      '<section class="tema"><h2>' + esc(t.broj) + '. ' + esc(t.naslov) + '</h2>' +
      t.lekcije.map(redLekcije).join("") + '</section>').join("");
    glavno().innerHTML = kutijaDanas() + '<div id="teme">' + teme + '</div>';
  };

  KEMIJA.pogledi.ponovi = function () {
    const stavke = KEMIJA.napredak.rasporedZaDanas().map(KEMIJA.stavkaKaoKartica).filter(Boolean);
    glavno().innerHTML = '<a class="natrag-lekcije" href="#">← Sve lekcije</a>' +
      '<h2 class="ponovi-naslov">Danas ponovi</h2><div id="spil"></div>';
    // zamijeni zapis #ponovi, da natrag u pregledniku ne vrti #ponovi -> # -> #ponovi
    const kraj = () => { history.replaceState(null, "", "#"); KEMIJA.prikazi(); };
    if (stavke.length === 0) return kraj();
    KEMIJA.spil(document.getElementById("spil"), stavke, KEMIJA.napredak.ocijeniStavku, kraj);
  };
})();
