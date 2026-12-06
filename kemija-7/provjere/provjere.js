/* Provjere se vrte nad ../index.html u iframeu. Otvori pokreni.html;
   naslov stranice postane "PASS (n)" ili "FAIL (n)". */

const PROVJERE = [];
const provjera = (ime, fn) => PROVJERE.push({ ime, fn });

const okvir = document.getElementById("okvir");
const ispis = document.getElementById("ispis");

// ucitaj stranicu iznova i vrati njezin window kad je skripta odradila
function ucitaj() {
  return new Promise(res => {
    okvir.onload = () => setTimeout(() => res(okvir.contentWindow), 90);
    // Date.now() zbog HTTP kesa: isti URL bi mogao servirati star index.
    okvir.src = "../index.html?p=" + Date.now();
  });
}

const cekaj = ms => new Promise(r => setTimeout(r, ms));

class Pad extends Error {}
function jednako(dobiveno, ocekivano, opis) {
  const a = JSON.stringify(dobiveno), b = JSON.stringify(ocekivano);
  if (a !== b) throw new Pad(`${opis}: dobiveno ${a}, ocekivano ${b}`);
}
function istina(uvjet, opis) {
  if (!uvjet) throw new Pad(opis);
}

// brisi sve kljuceve modula, da svaka provjera pocinje cisto
function ocistiPohranu() {
  try {
    Object.keys(localStorage)
      .filter(k => k.startsWith("kemija7:"))
      .forEach(k => localStorage.removeItem(k));
  } catch (e) { /* bez pohrane */ }
}

// probna lekcija 9.1 u iframeu (prava PROBNA_LEKCIJA dolazi kasnije)
function minimalna(W) {
  W.KEMIJA.tema({ broj: 9, naslov: "Probna", stranice: "1" });
  W.KEMIJA.lekcija({ tema: 9, oznaka: "9.1", naslov: "P",
    zagonetke: [{ id: "9.1-z01" }, { id: "9.1-z02" }],
    kartice: [{ id: "9.1-k01" }, { id: "9.1-k02" }],
    kviz: [{ id: "9.1-q01", opcije: [] }, { id: "9.1-q02", opcije: [] }] });
}

/* ---------- okvir modula ---------- */
provjera("stranica se ucita i ima KEMIJA i #glavno", async ucitaj => {
  const W = await ucitaj();
  istina(W.KEMIJA && Array.isArray(W.KEMIJA.teme), "KEMIJA.teme postoji");
  istina(W.document.getElementById("glavno"), "#glavno postoji");
});
provjera("hash odredjuje pogled i hashchange ga mijenja", async ucitaj => {
  const W = await ucitaj();
  const pozvano = [];
  W.KEMIJA.tema({ broj: 9, naslov: "Probna", stranice: "1" });
  W.KEMIJA.lekcija({ tema: 9, oznaka: "9.1", naslov: "P", zagonetke: [], kviz: [], kartice: [] });
  W.KEMIJA.pogledi.pocetna = () => pozvano.push("pocetna");
  W.KEMIJA.pogledi.kviz = l => pozvano.push("kviz " + l.oznaka);
  W.location.hash = "#lekcija/9.1/kviz"; await cekaj(50);
  W.location.hash = "#lekcija/7.7"; await cekaj(50);      // nepostojeca lekcija
  W.history.back(); await cekaj(100);
  jednako(pozvano, ["kviz 9.1", "pocetna", "kviz 9.1"], "redoslijed pogleda");
});
provjera("nadjiStavku nalazi karticu i pitanje po id-u", async ucitaj => {
  const W = await ucitaj();
  W.KEMIJA.tema({ broj: 9, naslov: "Probna", stranice: "1" });
  W.KEMIJA.lekcija({ tema: 9, oznaka: "9.1", naslov: "P", zagonetke: [],
    kviz: [{ id: "9.1-q01", opcije: [] }], kartice: [{ id: "9.1-k01" }] });
  jednako(W.KEMIJA.nadjiStavku("k:9.1-k01").vrsta, "kartica", "kartica");
  jednako(W.KEMIJA.nadjiStavku("q:9.1-q01").vrsta, "kviz", "kviz");
  jednako(W.KEMIJA.nadjiStavku("k:9.1-k99"), null, "nepostojeca");
});

/* ---------- pohrana, datumi, raspored, napredak ---------- */
provjera("dodajDane prelazi mjesec i godinu", async ucitaj => {
  const D = (await ucitaj()).KEMIJA.datum;
  jednako([D.dodajDane("2026-12-31", 1), D.dodajDane("2027-02-27", 3)], ["2027-01-01", "2027-03-02"], "datumi");
});
provjera("danas je lokalni datum", async ucitaj => {
  const W = await ucitaj(); const d = new W.Date();
  const ocek = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
  jednako(W.KEMIJA.datum.danas(), ocek, "lokalni datum");
});
provjera("ocijeni: znam povecava razmak, ne znam vraca na sutra", async ucitaj => {
  const R = (await ucitaj()).KEMIJA.raspored;
  let r = R.ocijeni({}, "k:9.1-k01", true, "2026-12-06");
  jednako(r["k:9.1-k01"], { kutija: 1, sljedeci: "2026-12-09" }, "prvi znam");
  r = R.ocijeni(r, "k:9.1-k01", true, "2026-12-09");
  jednako(r["k:9.1-k01"], { kutija: 2, sljedeci: "2026-12-16" }, "drugi znam");
  r = R.ocijeni(r, "k:9.1-k01", false, "2026-12-16");
  jednako(r["k:9.1-k01"], { kutija: 0, sljedeci: "2026-12-17" }, "ne znam");
});
provjera("zaDanas preskace nepostojece stavke i postuje max", async ucitaj => {
  const R = (await ucitaj()).KEMIJA.raspored;
  const r = { "k:a": { kutija: 2, sljedeci: "2026-12-01" }, "k:b": { kutija: 0, sljedeci: "2026-12-06" },
              "k:c": { kutija: 0, sljedeci: "2026-12-07" }, "k:nema": { kutija: 0, sljedeci: "2026-12-01" } };
  jednako(R.zaDanas(r, "2026-12-06", id => id !== "k:nema"), ["k:b", "k:a"], "redoslijed i filtar");
  jednako(R.zaDanas(r, "2026-12-06", () => true, 1), ["k:nema"], "max");
});
provjera("lekcija postaje gotova tek uz sve zagonetke i kviz, i tada se zakazuju kartice", async ucitaj => {
  const W = await ucitaj(); minimalna(W); const N = W.KEMIJA.napredak, l = W.KEMIJA.nadjiLekciju("9.1");
  jednako(N.stanje(l), "nova", "na pocetku");
  N.zagonetkaPrijedjena(l, "9.1-z01");
  jednako(N.stanje(l), "u-tijeku", "nakon jedne");
  N.kvizZavrsen(l, 1, 2, ["9.1-q02"]);
  jednako(N.stanje(l), "u-tijeku", "kviz bez svih zagonetki");
  N.zagonetkaPrijedjena(l, "9.1-z02");
  jednako(N.stanje(l), "gotova", "sve");
  const r = W.KEMIJA.pohrana.citaj("raspored", {});
  jednako(Object.keys(r).sort(), ["k:9.1-k01", "k:9.1-k02", "q:9.1-q02"], "zakazano");
});
provjera("pohrana radi i kad localStorage baca", async ucitaj => {
  const W = await ucitaj();
  W.Storage.prototype.getItem = () => { throw new Error("x"); };
  W.Storage.prototype.setItem = () => { throw new Error("x"); };
  jednako(W.KEMIJA.pohrana.citaj("bilo", 7), 7, "zadano");
  W.KEMIJA.pohrana.spremi("bilo", 1);   // ne smije baciti
});

/* ---------- pokretanje ---------- */

(async () => {
  let proslo = 0, palo = 0;
  for (const { ime, fn } of PROVJERE) {
    const li = document.createElement("li");
    ispis.appendChild(li);
    li.textContent = "…     " + ime;
    try {
      ocistiPohranu();
      await fn(ucitaj);
      li.className = "ok"; li.textContent = "PASS  " + ime; proslo++;
    } catch (e) {
      li.className = "no"; li.textContent = "FAIL  " + ime + " — " + e.message; palo++;
    }
  }
  document.getElementById("zbroj").textContent = `${proslo} PASS, ${palo} FAIL`;
  document.title = palo ? `FAIL (${palo})` : `PASS (${proslo})`;
})();
