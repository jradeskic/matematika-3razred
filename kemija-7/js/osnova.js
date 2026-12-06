/* Osnova modula: registar tema i lekcija, trazenje stavki, usmjeravanje po hashu.
   Tema je samo podatak; sva logika dijeljena medju temama je u js/. */
(function () {
  const KEMIJA = window.KEMIJA = {
    teme: [],
    pogledi: {}   // ime -> (parametri) => void; pune ih kasniji skriptovi
  };

  // escape za tekst koji se ubacuje u HTML kao obican tekst
  KEMIJA.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, c => (
      { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  };

  KEMIJA.tema = function (meta) {
    const t = { broj: meta.broj, naslov: meta.naslov, stranice: meta.stranice, lekcije: [] };
    KEMIJA.teme.push(t);
    KEMIJA.teme.sort((a, b) => a.broj - b.broj);
  };

  // oznaka "2.10" -> [2, 10] da se sortira brojcano, ne abecedno
  const kljucOznake = o => String(o).split(".").map(Number);
  const usporediOznake = (a, b) => {
    const x = kljucOznake(a.oznaka), y = kljucOznake(b.oznaka);
    return (x[0] - y[0]) || (x[1] - y[1]);
  };

  KEMIJA.lekcija = function (podaci) {
    const t = KEMIJA.teme.find(t => t.broj === podaci.tema);
    if (!t) throw new Error("Nepoznata tema " + podaci.tema + " za lekciju " + podaci.oznaka);
    t.lekcije.push(podaci);
    t.lekcije.sort(usporediOznake);
  };

  KEMIJA.nadjiLekciju = function (oznaka) {
    for (const t of KEMIJA.teme) {
      const l = t.lekcije.find(l => l.oznaka === oznaka);
      if (l) return l;
    }
    return null;
  };

  // stavkaId je "k:<id kartice>" ili "q:<id pitanja>"
  KEMIJA.nadjiStavku = function (stavkaId) {
    const m = /^([kq]):(.+)$/.exec(String(stavkaId));
    if (!m) return null;
    const vrsta = m[1] === "k" ? "kartica" : "kviz";
    const polje = m[1] === "k" ? "kartice" : "kviz";
    for (const t of KEMIJA.teme) {
      for (const lekcija of t.lekcije) {
        const stavka = (lekcija[polje] || []).find(s => s.id === m[2]);
        if (stavka) return { vrsta, lekcija, stavka };
      }
    }
    return null;
  };

  // hash -> { pogled, lekcija }; sve nepoznato ide na pocetnu
  function razrijesi(hash) {
    const dijelovi = String(hash || "").replace(/^#/, "").split("/");
    if (dijelovi[0] === "ponovi" && dijelovi.length === 1) return { pogled: "ponovi" };
    if (dijelovi[0] === "lekcija" && dijelovi.length >= 2 && dijelovi.length <= 4) {
      const l = KEMIJA.nadjiLekciju(dijelovi[1]);
      const nastavak = dijelovi[2], vrsta = dijelovi[3];
      if (l && dijelovi.length <= 3 && (nastavak === undefined || ["kraj", "kartice"].includes(nastavak))) {
        return { pogled: nastavak || "lekcija", lekcija: l };
      }
      // kviz postoji samo s vrstom (pojmovi / zasto); #lekcija/<o>/kviz vodi na kraj lekcije
      if (l && nastavak === "kviz" && dijelovi.length === 3) return { pogled: "kraj", lekcija: l };
      if (l && nastavak === "kviz" && ["pojmovi", "zasto"].includes(vrsta)) {
        return { pogled: "kviz", lekcija: l, vrsta };
      }
    }
    return { pogled: "pocetna" };
  }

  KEMIJA.prikazi = function () {
    let r = razrijesi(window.location.hash);
    // pogled koji jos nije registriran (raniji task) ide na pocetnu
    if (typeof KEMIJA.pogledi[r.pogled] !== "function") r = { pogled: "pocetna" };
    const pogled = KEMIJA.pogledi[r.pogled];
    if (typeof pogled !== "function") {
      const glavno = document.getElementById("glavno");
      if (glavno) glavno.innerHTML = "";
      return;
    }
    pogled(r.lekcija, r.vrsta);
    window.scrollTo(0, 0);
  };

  KEMIJA.pokreni = function () {
    KEMIJA.prikazi();
    window.addEventListener("hashchange", KEMIJA.prikazi);
  };
})();
