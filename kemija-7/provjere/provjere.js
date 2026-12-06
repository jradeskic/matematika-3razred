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
