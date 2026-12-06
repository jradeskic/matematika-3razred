/* Pogled "lekcija": niz zagonetki. Dijete prvo nagada, pa vidi ZASTO (cesticni model),
   pa pojam dobije ime, pa slijedi provjera. Sadrzaj zagonetki je pouzdani HTML podskup;
   oznake i brojevi idu kroz esc. Alat (zagonetka.alat) se u fazi 1 ne prikazuje. */
(function () {
  const KEMIJA = window.KEMIJA;
  const esc = KEMIJA.esc;
  const glavno = () => document.getElementById("glavno");

  function dioOtkrivanja(z) {
    const crtez = z.crtez && typeof KEMIJA.crtez === "function" ? KEMIJA.crtez(z.crtez) : "";
    const ime = (z.ime || []).map(i => '<p><b>' + i.pojam + '</b> &ndash; ' + i.definicija + '</p>').join("");
    const zamka = z.zamka
      ? '<div class="zamka"><div class="oznaka">Pazi, zamka!</div><p><b>' + z.zamka.naslov + '</b></p><p>' +
        z.zamka.razlika + '</p><p>' + z.zamka.pitanje + '</p>' +
        '<button type="button" class="gumb pokazi-zamku">Pokaži odgovor</button>' +
        '<p class="odgovor" hidden>' + z.zamka.odgovor + '</p></div>'
      : "";
    return '<div class="zasto"><div class="oznaka">Zašto</div><p>' + z.zasto + '</p>' + crtez + '</div>' +
      '<div class="ime"><div class="oznaka">Sad to ima ime</div>' + ime + '</div>' +
      '<div class="provjeri"><div class="oznaka">Provjeri se</div><p>' + z.provjeri.pitanje + '</p>' +
      '<button type="button" class="gumb pokazi">Pokaži odgovor</button>' +
      '<p class="odgovor" hidden>' + z.provjeri.odgovor + '</p></div>' + zamka;
  }

  KEMIJA.pogledi.lekcija = function (l, indeks) {
    const n = l.zagonetke.length;
    const N = KEMIJA.napredak;
    let i = indeks === undefined ? N.ucitaj(l.oznaka).zadnja : indeks;
    i = Math.min(Math.max(Number.isFinite(+i) ? Math.floor(+i) : 0, 0), Math.max(n - 1, 0));

    function crtaj() {
      const z = l.zagonetke[i];
      const prijedjena = N.ucitaj(l.oznaka).prijedjene.includes(z.id);
      const zadnja = i === n - 1;
      glavno().innerHTML =
        '<a class="natrag-lekcije" href="#">← Sve lekcije</a>' +
        '<h2 class="lekcija-naslov">' + esc(l.oznaka) + ' ' + esc(l.naslov) + '</h2>' +
        '<div class="traka"><div class="traka-tekst">Zagonetka ' + esc(i + 1) + ' od ' + esc(n) + '</div>' +
        '<div class="traka-crta"><div class="traka-puna" style="width:' + esc(Math.round((i + 1) / n * 100)) + '%"></div></div></div>' +
        '<div class="zagonetka" data-id="' + esc(z.id) + '">' +
        '<div class="oznaka">Zagonetka</div><p>' + z.zagonetka + '</p>' +
        '<div class="oznaka nagadanje-oznaka">Moje nagađanje</div>' +
        '<div class="nagadanja">' +
        (z.nagadanje || []).map(t => '<button type="button" class="gumb nagadanje">' + t + '</button>').join("") +
        '<button type="button" class="gumb nagadanje" data-samo="1">Samo sam razmislio/la</button></div></div>' +
        '<div class="otkriveno"' + (prijedjena ? "" : " hidden") + '>' + dioOtkrivanja(z) + '</div>' +
        '<div class="lekcija-gumbi">' +
        '<button type="button" class="gumb velik" id="natrag"' + (i === 0 ? " disabled" : "") + '>Natrag</button>' +
        '<button type="button" class="gumb velik" id="dalje"' + (prijedjena ? "" : " disabled") + '>' +
        (zadnja ? "Kraj lekcije" : "Dalje") + '</button></div>';
      povezi(z, zadnja);
    }

    function povezi(z, zadnja) {
      const $ = sel => glavno().querySelector(sel);
      glavno().querySelectorAll("button.nagadanje").forEach(b => b.addEventListener("click", () => {
        glavno().querySelectorAll("button.nagadanje").forEach(x => x.classList.remove("odabrano"));
        b.classList.add("odabrano");
        $(".otkriveno").hidden = false;
        $("#dalje").disabled = false;
        N.zagonetkaPrijedjena(l, z.id);
      }));
      const pokazi = (gumb, odgovor) => { if (gumb) gumb.addEventListener("click", () => { odgovor.hidden = false; gumb.hidden = true; }); };
      pokazi($(".pokazi"), $(".provjeri .odgovor"));
      pokazi($(".pokazi-zamku"), $(".zamka .odgovor"));
      $("#natrag").addEventListener("click", () => pomakni(i - 1));
      $("#dalje").addEventListener("click", () => {
        if (zadnja) { N.postaviZadnju(l, i); window.location.hash = "#lekcija/" + l.oznaka + "/kraj"; }
        else pomakni(i + 1);
      });
    }

    function pomakni(novi) {
      i = novi;
      N.postaviZadnju(l, i);
      crtaj();
      window.scrollTo(0, 0);
    }

    if (n === 0) { glavno().innerHTML = '<a class="natrag-lekcije" href="#">← Sve lekcije</a>'; return; }
    crtaj();
  };
})();
