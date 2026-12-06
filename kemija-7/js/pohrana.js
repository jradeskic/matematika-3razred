/* Pohrana, datumi, raspored ponavljanja i napredak lekcije.
   Sve cita/pise localStorage kroz try/catch; stranica radi i bez pamcenja. */
(function () {
  const KEMIJA = window.KEMIJA;

  /* ---------- pohrana ---------- */
  const pohrana = KEMIJA.pohrana = {
    PREFIKS: "kemija7:",
    citaj(kljuc, zadano) {
      try {
        const s = window.localStorage.getItem(pohrana.PREFIKS + kljuc);
        return s == null ? zadano : JSON.parse(s);
      } catch (e) { return zadano; }
    },
    spremi(kljuc, vrijednost) {
      try {
        window.localStorage.setItem(pohrana.PREFIKS + kljuc, JSON.stringify(vrijednost));
      } catch (e) { /* bez pohrane: nastavi dalje */ }
    }
  };

  /* ---------- datumi (lokalni, YYYY-MM-DD) ---------- */
  const dvije = n => String(n).padStart(2, "0");
  const uOblik = d => `${d.getFullYear()}-${dvije(d.getMonth() + 1)}-${dvije(d.getDate())}`;
  const datum = KEMIJA.datum = {
    danas() { return uOblik(new Date()); },
    dodajDane(d, n) {
      const [g, m, dan] = String(d).split("-").map(Number);
      return uOblik(new Date(g, m - 1, dan + n));
    }
  };

  /* ---------- raspored ponavljanja (ciste funkcije) ---------- */
  const raspored = KEMIJA.raspored = {
    RAZMACI: [1, 3, 7, 14],
    zakaziLekciju(r, lekcija, danas) {
      const novi = Object.assign({}, r);
      for (const k of (lekcija.kartice || [])) {
        const id = "k:" + k.id;
        if (!novi[id]) novi[id] = { kutija: 0, sljedeci: datum.dodajDane(danas, 1) };
      }
      return novi;
    },
    ocijeni(r, stavkaId, zna, danas) {
      const novi = Object.assign({}, r);
      const staro = novi[stavkaId] || { kutija: 0 };
      // spremljena kutija koja nije cijeli broj (smece u pohrani) vrijedi kao 0
      const stara = Number.isInteger(staro.kutija) ? staro.kutija : 0;
      const kutija = zna ? Math.min(stara + 1, 3) : 0;
      novi[stavkaId] = {
        kutija,
        sljedeci: datum.dodajDane(danas, zna ? raspored.RAZMACI[kutija] : 1)
      };
      return novi;
    },
    zaDanas(r, danas, dopusteno, max = 5) {
      return Object.keys(r || {})
        .filter(id => r[id] && r[id].sljedeci <= danas && dopusteno(id))
        .sort((a, b) => (r[a].kutija - r[b].kutija)
          || (r[a].sljedeci < r[b].sljedeci ? -1 : r[a].sljedeci > r[b].sljedeci ? 1 : 0)
          || (a < b ? -1 : a > b ? 1 : 0))
        .slice(0, max);
    }
  };

  /* ---------- napredak lekcije ---------- */
  const zadanZapis = () => ({ prijedjene: [], zadnja: 0, kvizovi: { pojmovi: null, zasto: null }, gotova: false });

  // raspored iz pohrane; smece (nije objekt) postaje prazan raspored
  function ucitajRaspored() {
    const r = pohrana.citaj("raspored", {});
    return r && typeof r === "object" && !Array.isArray(r) ? r : {};
  }

  const napredak = KEMIJA.napredak = {
    ucitaj(oznaka) {
      const z = pohrana.citaj("lekcija:" + oznaka, null);
      if (!z || typeof z !== "object" || Array.isArray(z)) return zadanZapis();
      const zapis = Object.assign(zadanZapis(), z);
      if (!Array.isArray(zapis.prijedjene)) zapis.prijedjene = [];
      // stari zapis (jedan kviz) postaje kviz "zasto"; stara polja nestaju pri sljedecem spremanju
      const stari = z.kvizNajbolje;
      if (!z.kvizovi && typeof stari === "number" && typeof z.kvizUkupno === "number") {
        zapis.kvizovi = { pojmovi: null, zasto: { najbolje: stari, ukupno: z.kvizUkupno } };
      }
      const kv = zapis.kvizovi && typeof zapis.kvizovi === "object" ? zapis.kvizovi : {};
      const ispravan = k => k && typeof k === "object" && Number.isFinite(k.najbolje) && Number.isFinite(k.ukupno) ? k : null;
      zapis.kvizovi = { pojmovi: ispravan(kv.pojmovi), zasto: ispravan(kv.zasto) };
      delete zapis.kvizNajbolje; delete zapis.kvizUkupno;
      return zapis;
    },
    stanje(lekcija) {
      const z = napredak.ucitaj(lekcija.oznaka);
      if (z.gotova) return "gotova";
      if (z.prijedjene.length > 0 || z.kvizovi.pojmovi || z.kvizovi.zasto) return "u-tijeku";
      return "nova";
    },
    // spremi zapis i, pri prvom prijelazu u gotovo, zakazi kartice lekcije
    _zavrsi(lekcija, z) {
      if (!z.gotova) {
        const sveZagonetke = (lekcija.zagonetke || []).every(g => z.prijedjene.includes(g.id));
        if (sveZagonetke && z.kvizovi.pojmovi && z.kvizovi.zasto) {
          z.gotova = true;
          pohrana.spremi("raspored", raspored.zakaziLekciju(ucitajRaspored(), lekcija, datum.danas()));
        }
      }
      pohrana.spremi("lekcija:" + lekcija.oznaka, z);
    },
    zagonetkaPrijedjena(lekcija, id) {
      const z = napredak.ucitaj(lekcija.oznaka);
      if (!z.prijedjene.includes(id)) z.prijedjene.push(id);
      napredak._zavrsi(lekcija, z);
    },
    postaviZadnju(lekcija, indeks) {
      const z = napredak.ucitaj(lekcija.oznaka);
      z.zadnja = indeks;
      pohrana.spremi("lekcija:" + lekcija.oznaka, z);
    },
    kvizZavrsen(lekcija, vrstaKviza, tocnih, ukupno, krivoIds) {
      const z = napredak.ucitaj(lekcija.oznaka);
      const staro = z.kvizovi[vrstaKviza];
      z.kvizovi[vrstaKviza] = { najbolje: staro && staro.ukupno === ukupno ? Math.max(staro.najbolje, tocnih) : tocnih, ukupno };
      const danas = datum.danas();
      let r = ucitajRaspored();
      for (const id of (krivoIds || [])) r = raspored.ocijeni(r, "q:" + id, false, danas);
      pohrana.spremi("raspored", r);
      napredak._zavrsi(lekcija, z);
    },
    gotoveOznake() {
      const out = [];
      for (const t of KEMIJA.teme) {
        for (const l of t.lekcije) if (napredak.ucitaj(l.oznaka).gotova) out.push(l.oznaka);
      }
      return out;
    },
    rasporedZaDanas(max = 10) {
      // dopuni kartice lekcija zavrsenih prije nego sto su dodane (zakaziLekciju dodaje samo nedostajuce)
      let r = ucitajRaspored(); const n0 = Object.keys(r).length;
      for (const t of KEMIJA.teme) {
        for (const l of t.lekcije) if (napredak.ucitaj(l.oznaka).gotova) r = raspored.zakaziLekciju(r, l, datum.danas());
      }
      if (Object.keys(r).length !== n0) pohrana.spremi("raspored", r);
      return raspored.zaDanas(r, datum.danas(), id => {
        const s = KEMIJA.nadjiStavku(id);
        return !!s && napredak.ucitaj(s.lekcija.oznaka).gotova;
      }, max);
    },
    ocijeniStavku(stavkaId, zna) {
      pohrana.spremi("raspored", raspored.ocijeni(ucitajRaspored(), stavkaId, zna, datum.danas()));
    }
  };
})();
