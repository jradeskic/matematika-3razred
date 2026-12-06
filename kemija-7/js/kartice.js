/* Spil kartica (Znam / Ne znam). Koriste ga "Danas ponovi" i kartice lekcije.
   Sadrzaj kartica je pouzdani HTML podskup; sve ostalo ide kroz esc. */
(function () {
  const KEMIJA = window.KEMIJA;
  const esc = KEMIJA.esc;

  // stavka rasporeda ("k:<id>" ili "q:<id>") -> {id, prednja, straznja}; nepostojeca -> null
  KEMIJA.stavkaKaoKartica = function (stavkaId) {
    const n = KEMIJA.nadjiStavku(stavkaId);
    if (!n) return null;
    if (n.vrsta === "kartica") {
      return { id: stavkaId, prednja: n.stavka.prednja, straznja: n.stavka.straznja };
    }
    const p = n.stavka;
    const tocna = (p.opcije || []).find(o => o.tocno) || {};
    const crtez = p.crtez && typeof KEMIJA.crtez === "function" ? KEMIJA.crtez(p.crtez) : "";
    // ponudjeni odgovori; bez njih pitanje tipa "Koja je tvrdnja tocna?" nema smisla.
    // Po abecedi (tekst bez oznaka), ne redom iz podataka, jer je ondje tocna cesto prva.
    const cisto = s => String(s || "").replace(/<[^>]*>/g, "");
    const poAbecedi = (p.opcije || []).slice().sort((a, b) => cisto(a.tekst).localeCompare(cisto(b.tekst), "hr"));
    const opcije = poAbecedi.length
      ? '<ul class="opcije-kartice">' + poAbecedi.map(o => '<li>' + o.tekst + '</li>').join("") + '</ul>' : "";
    return {
      id: stavkaId,
      prednja: p.pitanje + crtez + opcije,
      straznja: (tocna.tekst || "") + (tocna.objasnjenje ? "<br>" + tocna.objasnjenje : "")
    };
  };

  KEMIJA.spil = function (okvir, stavke, naOcjenu, naKraj) {
    let i = 0, znam = 0, neZnam = 0;

    function kraj() {
      okvir.innerHTML =
        '<div class="kartice-kraj">' +
        '<p class="kraj-naslov">Gotovo!</p>' +
        '<p>Znam: <b>' + esc(znam) + '</b> &middot; Ne znam: <b>' + esc(neZnam) + '</b></p>' +
        '<button type="button" class="gumb velik" id="natrag-spil">Natrag</button></div>';
      okvir.querySelector("#natrag-spil").addEventListener("click", () => naKraj());
    }

    function prikaziKarticu() {
      if (i >= stavke.length) return kraj();
      const s = stavke[i];
      okvir.innerHTML =
        '<div class="spil-brojac">Kartica ' + esc(i + 1) + ' od ' + esc(stavke.length) + '</div>' +
        '<div class="kartica" data-id="' + esc(s.id) + '">' +
        '<div class="prednja">' + s.prednja + '</div>' +
        '<div class="straznja" hidden>' + s.straznja + '</div></div>' +
        '<div class="spil-gumbi">' +
        '<button type="button" class="gumb velik" id="okreni">Okreni</button>' +
        '<button type="button" class="gumb velik znam" id="znam" hidden>Znam</button>' +
        '<button type="button" class="gumb velik neznam" id="ne-znam" hidden>Ne znam</button></div>';
      const $ = sel => okvir.querySelector(sel);
      $("#okreni").addEventListener("click", () => {
        $(".straznja").hidden = false;
        $("#okreni").hidden = true;
        $("#znam").hidden = false;
        $("#ne-znam").hidden = false;
      });
      const ocijeni = zna => {
        if (zna) znam++; else neZnam++;
        naOcjenu(s.id, zna);
        i++;
        prikaziKarticu();
      };
      $("#znam").addEventListener("click", () => ocijeni(true));
      $("#ne-znam").addEventListener("click", () => ocijeni(false));
    }

    prikaziKarticu();
  };
})();
