/* Pogled "kviz": jedno pitanje po jedno, promijesanim redom. Nakon odgovora dijete
   vidi zasto je ODABRANA opcija tocna ili kriva (i zasto je tocna tocna). Bez vremena i bez nagrada.
   Sadrzaj je pouzdani HTML podskup; oznake i brojevi idu kroz esc. */
(function () {
  const KEMIJA = window.KEMIJA;
  const esc = KEMIJA.esc;
  const glavno = () => document.getElementById("glavno");

  // Fisher-Yates; vraca novi niz
  function promijesaj(niz) {
    const a = niz.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // vrsta kviza -> vrsta pitanja i naslov
  const KVIZOVI = {
    pojmovi: { vrsta: "pojam", naslov: "Kviz: pojmovi i definicije" },
    zasto: { vrsta: "razumijevanje", naslov: "Kviz: zašto" }
  };

  KEMIJA.pogledi.kviz = function (l, vrstaKviza) {
    const N = KEMIJA.napredak;
    const kv = KVIZOVI[vrstaKviza] || KVIZOVI.pojmovi;
    vrstaKviza = KVIZOVI[vrstaKviza] ? vrstaKviza : "pojmovi";
    const pitanja = promijesaj((l.kviz || []).filter(q => q.vrsta === kv.vrsta));
    const n = pitanja.length;
    const krivo = [];
    let i = 0, tocnih = 0;

    const natrag = '<a class="natrag-lekcije" href="#lekcija/' + esc(l.oznaka) + '/kraj">← Natrag na kraj lekcije</a>';

    function kraj() {
      N.kvizZavrsen(l, vrstaKviza, tocnih, n, krivo.map(q => q.id));
      const lista = krivo.map(q => {
        const t = q.opcije.find(o => o.tocno) || {};
        return '<li><div class="pitanje-tekst">' + q.pitanje + '</div><div class="tocan-odgovor">Točno: <b>' + t.tekst + '</b></div></li>';
      }).join("");
      glavno().innerHTML = natrag +
        '<h2 class="lekcija-naslov">' + esc(kv.naslov) + ' · ' + esc(l.oznaka) + ' ' + esc(l.naslov) + '</h2>' +
        '<p class="kviz-rezultat">' + esc(tocnih) + ' / ' + esc(n) + '</p>' +
        (krivo.length
          ? '<div class="za-ponoviti-okvir"><div class="oznaka">Za ponoviti</div><ul class="za-ponoviti">' + lista + '</ul></div>'
          : '<p>Sve točno. Bravo!</p>') +
        '<div class="lekcija-gumbi"><button type="button" class="gumb velik" id="ponovi-kviz">Ponovi kviz</button></div>';
      glavno().querySelector("#ponovi-kviz").addEventListener("click", () => { KEMIJA.pogledi.kviz(l, vrstaKviza); window.scrollTo(0, 0); });
    }

    function crtaj() {
      if (i >= n) return kraj();
      const q = pitanja[i];
      const crtez = q.crtez && typeof KEMIJA.crtez === "function" ? KEMIJA.crtez(q.crtez) : "";
      const poredak = promijesaj(q.opcije);
      const opcije = poredak.map((o, k) =>
        '<button type="button" class="gumb opcija" data-k="' + k + '" data-tocno="' + (o.tocno ? "1" : "0") + '">' + o.tekst + '</button>').join("");
      glavno().innerHTML = natrag +
        '<div class="traka"><div class="traka-tekst">Pitanje ' + esc(i + 1) + ' od ' + esc(n) + '</div>' +
        '<div class="traka-crta"><div class="traka-puna" style="width:' + esc(Math.round((i + 1) / n * 100)) + '%"></div></div></div>' +
        '<div class="kviz-pitanje" data-id="' + esc(q.id) + '"><p class="kviz-tekst">' + q.pitanje + '</p>' + crtez +
        '<div class="opcije">' + opcije + '</div></div>' +
        '<div class="objasnjenje" hidden></div>' +
        '<div class="lekcija-gumbi"><button type="button" class="gumb velik" id="kviz-dalje" hidden>' +
        (i === n - 1 ? "Završi" : "Dalje") + '</button></div>';
      const gumbi = [...glavno().querySelectorAll("button.opcija")];
      gumbi.forEach(b => b.addEventListener("click", () => odgovori(q, poredak, gumbi, b)));
      glavno().querySelector("#kviz-dalje").addEventListener("click", () => { i++; crtaj(); window.scrollTo(0, 0); });
    }

    function odgovori(q, poredak, gumbi, odabran) {
      const dobro = odabran.dataset.tocno === "1";
      const tocna = q.opcije.find(o => o.tocno) || {};
      const o = poredak[+odabran.dataset.k] || {};
      gumbi.forEach(b => {
        b.disabled = true;
        if (b.dataset.tocno === "1") b.classList.add("tocno");
      });
      if (!dobro) odabran.classList.add("krivo");
      if (dobro) tocnih++; else krivo.push(q);
      const ob = glavno().querySelector(".objasnjenje");
      ob.className = "objasnjenje " + (dobro ? "dobro" : "lose");
      ob.innerHTML = '<div class="oznaka">' + (dobro ? "Točno" : "Nije točno") + '</div><p>' + (o.objasnjenje || "") + '</p>' +
        (dobro ? "" : '<div class="oznaka">Točan odgovor</div><p><b>' + tocna.tekst + '</b></p><p>' + (tocna.objasnjenje || "") + '</p>');
      ob.hidden = false;
      glavno().querySelector("#kviz-dalje").hidden = false;
    }

    if (n === 0) { glavno().innerHTML = natrag; return; }
    crtaj();
  };
})();
