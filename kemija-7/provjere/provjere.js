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
  W.KEMIJA.pogledi.kviz = (l, v) => pozvano.push("kviz " + l.oznaka + " " + v);
  W.KEMIJA.pogledi.kraj = l => pozvano.push("kraj " + l.oznaka);
  W.location.hash = "#lekcija/9.1/kviz/pojmovi"; await cekaj(50);
  W.location.hash = "#lekcija/7.7"; await cekaj(50);      // nepostojeca lekcija
  W.history.back(); await cekaj(100);
  jednako(pozvano, ["kviz 9.1 pojmovi", "pocetna", "kviz 9.1 pojmovi"], "redoslijed pogleda");
  W.location.hash = "#lekcija/9.1/kviz"; await cekaj(50);
  W.location.hash = "#lekcija/9.1/kviz/zasto"; await cekaj(50);
  W.location.hash = "#lekcija/9.1/kviz/drugo"; await cekaj(50);
  jednako(pozvano.slice(3), ["kraj 9.1", "kviz 9.1 zasto", "pocetna"], "kviz bez vrste je kraj, nepoznata vrsta je pocetna");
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
  N.kvizZavrsen(l, "pojmovi", 1, 2, ["9.1-q02"]);
  jednako(N.stanje(l), "u-tijeku", "kviz bez svih zagonetki");
  N.zagonetkaPrijedjena(l, "9.1-z02");
  jednako(N.stanje(l), "u-tijeku", "sve zagonetke, samo jedan kviz");
  N.kvizZavrsen(l, "zasto", 2, 2, []);
  jednako(N.stanje(l), "gotova", "sve");
  const r = W.KEMIJA.pohrana.citaj("raspored", {});
  jednako(Object.keys(r).sort(), ["k:9.1-k01", "k:9.1-k02", "q:9.1-q02"], "zakazano");
});
provjera("stari zapis s jednim kvizom postaje kviz zasto", async ucitaj => {
  const W = await ucitaj(); minimalna(W); const N = W.KEMIJA.napredak, l = W.KEMIJA.nadjiLekciju("9.1");
  W.KEMIJA.pohrana.spremi("lekcija:9.1", { prijedjene: ["9.1-z01", "9.1-z02"], kvizNajbolje: 7, kvizUkupno: 12, gotova: true });
  jednako(N.ucitaj("9.1").kvizovi, { pojmovi: null, zasto: { najbolje: 7, ukupno: 12 } }, "kvizovi");
  jednako(N.stanje(l), "gotova", "stanje");
  N.kvizZavrsen(l, "pojmovi", 3, 4, []);
  const spremljeno = JSON.parse(W.localStorage.getItem("kemija7:lekcija:9.1"));
  istina(!("kvizNajbolje" in spremljeno) && !("kvizUkupno" in spremljeno), "stara polja obrisana");
  jednako(spremljeno.kvizovi.zasto.najbolje, 7, "zasto ostaje");
});
provjera("rasporedZaDanas dopunjuje raspored kartica vec gotovih lekcija", async ucitaj => {
  const W = await ucitaj(); const K = W.KEMIJA;
  K.tema({ broj: 9, naslov: "Probna", stranice: "1" });
  K.lekcija({ tema: 9, oznaka: "9.1", naslov: "P", zagonetke: [{ id: "9.1-z01" }],
    kartice: [{ id: "9.1-k01" }, { id: "9.1-k02" }, { id: "9.1-k03" }, { id: "9.1-k04" }], kviz: [] });
  K.pohrana.spremi("lekcija:9.1", { prijedjene: ["9.1-z01"], gotova: true, kvizNajbolje: 5, kvizUkupno: 6 });
  const staro = { "k:9.1-k01": { kutija: 2, sljedeci: "2099-01-01" }, "k:9.1-k02": { kutija: 1, sljedeci: "2099-02-02" } };
  K.pohrana.spremi("raspored", staro);
  K.napredak.rasporedZaDanas();
  const r = K.pohrana.citaj("raspored", {});
  jednako(Object.keys(r).sort(), ["k:9.1-k01", "k:9.1-k02", "k:9.1-k03", "k:9.1-k04"], "svi id-ovi");
  jednako(r["k:9.1-k01"], staro["k:9.1-k01"], "k01 nepromijenjen");
  jednako(r["k:9.1-k02"], staro["k:9.1-k02"], "k02 nepromijenjen");
});
provjera("najbolji rezultat nakon selidbe ne premasuje ukupno", async ucitaj => {
  const W = await ucitaj(); minimalna(W); const N = W.KEMIJA.napredak, l = W.KEMIJA.nadjiLekciju("9.1");
  W.KEMIJA.pohrana.spremi("lekcija:9.1", { prijedjene: [], kvizNajbolje: 12, kvizUkupno: 12 });
  N.kvizZavrsen(l, "zasto", 9, 10, []);
  jednako(N.ucitaj("9.1").kvizovi.zasto, { najbolje: 9, ukupno: 10 }, "novi ukupno");
  N.kvizZavrsen(l, "zasto", 7, 10, []);
  jednako(N.ucitaj("9.1").kvizovi.zasto, { najbolje: 9, ukupno: 10 }, "isti ukupno: max");
});
provjera("neispravan zapis kviza u pohrani postaje null", async ucitaj => {
  const W = await ucitaj(); minimalna(W);
  W.KEMIJA.pohrana.spremi("lekcija:9.1", { prijedjene: [], kvizovi: { pojmovi: 5, zasto: { najbolje: "a", ukupno: 3 } } });
  jednako(W.KEMIJA.napredak.ucitaj("9.1").kvizovi, { pojmovi: null, zasto: null }, "kvizovi");
});
provjera("pohrana radi i kad localStorage baca", async ucitaj => {
  const W = await ucitaj();
  W.Storage.prototype.getItem = () => { throw new Error("x"); };
  W.Storage.prototype.setItem = () => { throw new Error("x"); };
  jednako(W.KEMIJA.pohrana.citaj("bilo", 7), 7, "zadano");
  W.KEMIJA.pohrana.spremi("bilo", 1);   // ne smije baciti
});

/* ---------- provjera podataka i cestični crteži ---------- */
provjera("probna lekcija je ispravna", async ucitaj => {
  const K = (await ucitaj()).KEMIJA;
  jednako(K.provjeriLekciju(K.PROBNA_LEKCIJA()), [], "bez gresaka");
});
provjera("probna lekcija ima tocan sadrzaj", async ucitaj => {
  const K = (await ucitaj()).KEMIJA, l = K.PROBNA_LEKCIJA();
  jednako([l.zagonetke.length, l.kviz.filter(p => p.vrsta === "pojam").length, l.kviz.filter(p => p.vrsta === "razumijevanje").length,
    l.kartice.length, l.objasni.length, l.morasZnati.length, l.udzbenik.length], [5, 14, 10, 18, 4, 3, 2], "brojevi");
  istina(l.udzbenik[1].racun && l.pokus, "racun i pokus");
  istina(l.zagonetke.some(z => z.crtez && z.zamka && z.alat && z.alat.ime === "laboratorij"), "zagonetka s crtezom, zamkom i alatom");
  jednako(K.PROBNA_LEKCIJA("4.2").tema, 4, "tema iz oznake");
  jednako(K.provjeriLekciju(K.PROBNA_LEKCIJA("4.2")), [], "druga oznaka");
});
provjera("provjeriLekciju hvata tipicne greske", async ucitaj => {
  const K = (await ucitaj()).KEMIJA;
  const pokvari = f => { const l = JSON.parse(JSON.stringify(K.PROBNA_LEKCIJA())); f(l); return K.provjeriLekciju(l).length > 0; };
  istina(pokvari(l => l.zagonetke.length = 4), "premalo zagonetki");
  istina(pokvari(l => l.kviz[0].opcije.forEach(o => o.tocno = true)), "vise tocnih");
  istina(pokvari(l => delete l.kviz[0].opcije[1].objasnjenje), "kriva opcija bez objasnjenja");
  istina(pokvari(l => l.kviz.forEach(p => p.vrsta = "pojam")), "premalo razumijevanja");
  const pitanja = (l, vrsta, n) => { // lekcija s tocno n pitanja zadane vrste
    const imaju = l.kviz.filter(q => q.vrsta === vrsta), ostala = l.kviz.filter(q => q.vrsta !== vrsta);
    const predlozak = imaju[0];
    l.kviz = ostala.concat(Array.from({ length: n }, (_, i) => Object.assign(JSON.parse(JSON.stringify(predlozak)), { id: l.oznaka + "-q" + String(80 + i) })));
  };
  const probaj = (f) => { const l = K.PROBNA_LEKCIJA(); f(l); return K.provjeriLekciju(l); };
  jednako(probaj(l => pitanja(l, "pojam", 14)), [], "14 pojmova je u redu");
  jednako(probaj(l => pitanja(l, "pojam", 18)), [], "18 pojmova je u redu");
  istina(probaj(l => pitanja(l, "pojam", 13)).length > 0, "13 pojmova");
  istina(probaj(l => pitanja(l, "pojam", 19)).length > 0, "19 pojmova");
  istina(probaj(l => pitanja(l, "razumijevanje", 9)).length > 0, "9 razumijevanja");
  istina(probaj(l => pitanja(l, "razumijevanje", 16)).length > 0, "16 razumijevanja");
  istina(probaj(l => l.kartice.length = 17).length > 0, "17 kartica");
  istina(probaj(l => { while (l.kartice.length < 26) l.kartice.push({ id: l.oznaka + "-k" + (l.kartice.length + 1), prednja: "a", straznja: "b" }); }).length > 0, "26 kartica");
  istina(pokvari(l => l.zagonetke[0].alat = { ime: "laboratorij", nacin: "stanja" }) , "laboratorij bez crteza");
  istina(pokvari(l => l.udzbenik[0].racun = { zadano: ["a"], traziSe: "b", izradak: ["c"], odgovor: "d" }), "i rjesenje i racun");
  istina(pokvari(l => l.kartice[0].id = "9.1-x01"), "krivi id");
  istina(pokvari(l => l.objasni[0].odgovor = "<script>x</script>"), "script u tekstu");
  const poruke = (() => { const l = K.PROBNA_LEKCIJA(); l.kartice[0].id = "x"; return K.provjeriLekciju(l); })();
  istina(poruke.every(m => m.startsWith("9.1")), "poruka pocinje oznakom: " + poruke[0]);
});
provjera("crtez je deterministican i postuje broj cestica", async ucitaj => {
  const W = await ucitaj(), K = W.KEMIJA;
  const opis = { okvir: "kutija", cestice: [{ atomi: ["O","H","H"], broj: 6, raspored: "plin" }], natpis: "voda" };
  jednako(K.crtez(opis), K.crtez(opis), "isti opis, isti SVG");
  const div = W.document.createElement("div"); div.innerHTML = K.crtez(opis);
  jednako(div.querySelectorAll("g.cestica").length, 6, "6 cestica");
  jednako(div.querySelector("svg").getAttribute("aria-label"), "voda", "aria-label");
  istina(K.provjeriCrtez({ okvir: "kutija", cestice: [{ atomi: ["Zz"], broj: 3, raspored: "plin" }] }).length > 0, "nepoznat atom");
});
// pomocno: atomi (krugovi) po cesticama iz SVG-a crteza
function atomiCrteza(W, K, opis) {
  const div = W.document.createElement("div"); div.innerHTML = K.crtez(opis);
  const cestice = [...div.querySelectorAll("g.cestica")].map(g => ({
    x: +g.getAttribute("data-x"), y: +g.getAttribute("data-y"), raspored: g.getAttribute("data-raspored"),
    atomi: [...g.querySelectorAll("circle")].map(c => ({ x: +c.getAttribute("cx"), y: +c.getAttribute("cy"), r: +c.getAttribute("r") }))
  }));
  const crta = [...div.querySelectorAll("path")].find(p => p.getAttribute("stroke-dasharray"));
  return { div, cestice, povrsinaY: crta ? +crta.getAttribute("d").split(" ")[1] : null };
}
function najblizi(cestice) {   // prosjecna udaljenost do najblize susjedne cestice
  const d = cestice.map((a, i) => Math.min(...cestice.filter((_, j) => j !== i).map(b => Math.hypot(a.x - b.x, a.y - b.y))));
  return d.reduce((s, v) => s + v, 0) / d.length;
}
const X = broj => ({ atomi: ["X"], broj });
const SLUCAJEVI = [
  ["kutija", [{ atomi: ["X"], broj: 16, raspored: "resetka" }]],
  ["kutija", [{ atomi: ["X"], broj: 16, raspored: "tekuce" }]],
  ["kutija", [{ atomi: ["O", "H", "H"], broj: 8, raspored: "plin" }]],
  ["kutija", [{ atomi: ["N", "N"], broj: 5, raspored: "plin" }, { atomi: ["O", "O"], broj: 3, raspored: "plin" }]],
  ["kutija", [{ atomi: ["Na"], broj: 12, raspored: "dno" }]],
  ["casa", [{ atomi: ["O", "H", "H"], broj: 14, raspored: "tekuce" }, { atomi: ["Na"], broj: 6, raspored: "dno" }]],
  ["casa", [{ atomi: ["X"], broj: 12, raspored: "tekuce" }, { atomi: ["Y", "Cl"], broj: 12, raspored: "dno" }]],
  ["casa", [{ atomi: ["O", "H", "H"], broj: 20, raspored: "resetka" }]],
  ["kutija", [{ atomi: ["X"], broj: 20, raspored: "plin" }, { atomi: ["Y", "Cl"], broj: 20, raspored: "plin" }]],
  ["kutija", [{ atomi: ["X"], broj: 20, raspored: "dno" }, { atomi: ["Y", "Cl"], broj: 20, raspored: "tekuce" }]],
  // plin uz druge skupine: ne smije dirati okvir ni uci u tekucinu
  ["kutija", [{ atomi: ["O", "H", "H"], broj: 12, raspored: "resetka" }, { atomi: ["O", "H", "H"], broj: 3, raspored: "plin" }]],
  ["kutija", [{ atomi: ["X"], broj: 16, raspored: "resetka" }, { atomi: ["Y"], broj: 6, raspored: "plin" }]],
  ["casa", [{ atomi: ["O", "H", "H"], broj: 12, raspored: "tekuce" }, { atomi: ["O", "H", "H"], broj: 3, raspored: "plin" }]],
  ["casa", [{ atomi: ["X"], broj: 14, raspored: "tekuce" }, { atomi: ["N", "N"], broj: 5, raspored: "plin" }]],
  ["kutija", [{ atomi: ["C", "O", "O"], broj: 6, raspored: "plin" }, { atomi: ["O", "H", "H"], broj: 6, raspored: "plin" }, { atomi: ["N", "N"], broj: 8, raspored: "plin" }]],
  ["kutija", [{ atomi: ["C", "O", "O"], broj: 12, raspored: "resetka" }]],
  ["casa", [{ atomi: ["O", "H", "H"], broj: 12, raspored: "tekuce" }, { atomi: ["C", "O", "O"], broj: 4, raspored: "plin" }]]
];
// CO2 (sredisnji atom C) je ravna crta O-C-O, a voda ostaje savijena
provjera("crtez: cestica s ugljikom u sredini je ravna, voda je savijena", async ucitaj => {
  const W = await ucitaj(), K = W.KEMIJA;
  const vektorski = at => {   // povrsina trokuta tri sredista; 0 = na pravcu
    const [a, b, c] = at;
    return Math.abs((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x)) / 2;
  };
  const opis = { okvir: "kutija", cestice: [{ atomi: ["C", "O", "O"], broj: 3, raspored: "plin" }, { atomi: ["O", "C", "O"], broj: 2, raspored: "plin" }, { atomi: ["O", "H", "H"], broj: 3, raspored: "plin" }], natpis: "n" };
  const { div, cestice } = atomiCrteza(W, K, opis);
  const boje = [...div.querySelectorAll("g.cestica")].map(g => [...g.querySelectorAll("circle")].map(c => c.getAttribute("fill")));
  const sivo = "#4a4f57", bijelo = "#ffffff";
  let co2 = 0, voda = 0;
  cestice.forEach((p, i) => {
    jednako(p.atomi.length, 3, "cestica ima 3 atoma");
    if (boje[i].includes(sivo)) {
      co2++;
      istina(vektorski(p.atomi) < 0.01, "CO2: sredista atoma su na pravcu");
      const c = p.atomi[boje[i].indexOf(sivo)], o = p.atomi.filter((_, k) => boje[i][k] !== sivo);
      istina(Math.abs(Math.hypot(o[0].x - c.x, o[0].y - c.y) - Math.hypot(o[1].x - c.x, o[1].y - c.y)) < 0.01, "CO2: C je u sredini");
      istina(Math.hypot(o[0].x - o[1].x, o[0].y - o[1].y) > Math.hypot(o[0].x - c.x, o[0].y - c.y), "CO2: kisici su s dvije strane ugljika");
    } else if (boje[i].includes(bijelo)) {
      voda++;
      istina(vektorski(p.atomi) > 5, "H2O: sredista atoma nisu na pravcu (savijena)");
    }
  });
  jednako(co2, 5, "pet cestica CO2");
  jednako(voda, 3, "tri cestice vode");
});
provjera("crtez: atomi se ne preklapaju i svi su unutar okvira", async ucitaj => {
  const W = await ucitaj(), K = W.KEMIJA;
  SLUCAJEVI.forEach(([okvir, cestice], si) => {
    const opis = { okvir, cestice, natpis: "n" }, ime = "slucaj " + si + " " + okvir;
    const { cestice: c, povrsinaY } = atomiCrteza(W, K, opis);
    jednako(c.length, cestice.reduce((s, g) => s + g.broj, 0), ime + " broj cestica");
    const gr = okvir === "casa" ? { x0: 44.5, x1: 155.5, y0: 14, y1: 139 } : { x0: 5.5, x1: 194.5, y0: 5.5, y1: 144.5 };
    c.forEach((p, i) => {
      p.atomi.forEach(a => {
        istina(a.x - a.r >= gr.x0 && a.x + a.r <= gr.x1 && a.y - a.r >= gr.y0 && a.y + a.r <= gr.y1, ime + ": atom izvan okvira");
        if (p.raspored === "plin") {
          // plin drzi vidljiv razmak (3.5) od unutarnjeg ruba crte okvira i ostaje iznad povrsine tekucine
          const u = okvir === "casa" ? { x0: 45.25, x1: 154.75, y0: 14, y1: 138.75 } : { x0: 5.25, x1: 194.75, y0: 5.25, y1: 144.75 };
          istina(a.x - a.r >= u.x0 + 3.5 && a.x + a.r <= u.x1 - 3.5 && a.y - a.r >= u.y0 + 3.5 && a.y + a.r <= u.y1 - 3.5, ime + ": plin dira okvir");
          if (povrsinaY !== null) istina(a.y + a.r <= povrsinaY, ime + ": plin je ispod povrsine tekucine");
        } else if (povrsinaY !== null) istina(a.y - a.r >= povrsinaY, ime + ": atom iznad povrsine tekucine");
      });
      c.slice(i + 1).forEach(q => p.atomi.forEach(a => q.atomi.forEach(b =>
        istina(Math.hypot(a.x - b.x, a.y - b.y) >= a.r + b.r - 0.1, ime + ": atomi razlicitih cestica se preklapaju"))));
    });
  });
  istina(K.crtez({ okvir: "casa", cestice: [], natpis: "a" }).includes("<figcaption>a</figcaption>"), "figcaption");
});
provjera("crtez: plin je rjedi od tekuceg, a resetka je gusta", async ucitaj => {
  const W = await ucitaj(), K = W.KEMIJA, mjeri = (r, n) =>
    najblizi(atomiCrteza(W, K, { okvir: "kutija", cestice: [{ atomi: ["X"], broj: n, raspored: r }], natpis: "n" }).cestice);
  for (const n of [8, 16, 24]) {
    const t = mjeri("tekuce", n), p = mjeri("plin", n);
    istina(p >= 1.8 * t, "n=" + n + ": plin " + p.toFixed(1) + " treba biti >= 1.8 x tekuce " + t.toFixed(1));
  }
  istina(mjeri("plin", 40) >= 1.3 * mjeri("tekuce", 40), "i pri 40 cestica je plin jasno rjedi");
  const r = mjeri("resetka", 16);
  istina(r <= 12 + 1, "resetka: cestice se dodiruju, razmak " + r.toFixed(1));
  istina(mjeri("tekuce", 16) <= 12 + 5, "tekuce: susjedi su blizu");
  const redovi = new Set(atomiCrteza(W, K, { okvir: "kutija", cestice: [{ atomi: ["X"], broj: 16, raspored: "resetka" }], natpis: "n" })
    .cestice.map(p => Math.round(p.y))).size;
  jednako(redovi, 4, "16 cestica resetke su 4 puna reda");
});

/* ---------- pocetna, spil kartica, Danas ponovi ---------- */
function probne(W, ...oznake) {
  W.KEMIJA.tema({ broj: 9, naslov: "Probna", stranice: "1" });
  oznake.forEach(o => W.KEMIJA.lekcija(W.KEMIJA.PROBNA_LEKCIJA(o)));
}
function gotova(W, oznaka) {
  const N = W.KEMIJA.napredak, l = W.KEMIJA.nadjiLekciju(oznaka);
  l.zagonetke.forEach(z => N.zagonetkaPrijedjena(l, z.id));
  const broj = v => l.kviz.filter(q => q.vrsta === v).length;
  N.kvizZavrsen(l, "pojmovi", broj("pojam"), broj("pojam"), []);
  N.kvizZavrsen(l, "zasto", broj("razumijevanje"), broj("razumijevanje"), []);
}
// samo redovi probnih tema (8, 9); prave lekcije teme 2 su takodjer na pocetnoj
const redovi = W => [...W.document.querySelectorAll(".lekcija-red")].filter(r => /^[89]\./.test(r.dataset.oznaka));
provjera("pocetna prikazuje sve lekcije sa stanjem", async ucitaj => {
  const W = await ucitaj(); probne(W, "9.1", "9.2"); W.KEMIJA.prikazi();
  jednako(redovi(W).map(r => r.dataset.stanje), ["nova", "nova"], "obje nove");
  jednako(redovi(W)[0].getAttribute("href"), "#lekcija/9.1", "poveznica");
  const l = W.KEMIJA.nadjiLekciju("9.1");
  W.KEMIJA.napredak.zagonetkaPrijedjena(l, l.zagonetke[0].id); W.KEMIJA.prikazi();
  jednako(redovi(W).map(r => r.dataset.stanje), ["u-tijeku", "nova"], "9.1 u tijeku");
  istina(redovi(W)[0].textContent.includes("u tijeku"), "oznaka stanja");
  gotova(W, "9.2"); W.KEMIJA.prikazi();
  istina(redovi(W)[1].textContent.includes("gotova ✓") && redovi(W)[1].textContent.includes("pojmovi 14/14") && redovi(W)[1].textContent.includes("zašto 10/10"), "gotova i oba kviza");
});
provjera("danas ponovi bez stavki pokazuje poruku", async ucitaj => {
  const W = await ucitaj(); probne(W, "9.1"); W.KEMIJA.prikazi();
  const d = W.document.getElementById("danas-ponovi");
  jednako(d.dataset.broj, "0", "broj");
  istina(d.textContent.includes("Kad završiš prvu lekciju"), "poruka prije prve lekcije");
  istina(!d.querySelector('a[href="#ponovi"]'), "nema gumba");
  gotova(W, "9.1"); W.KEMIJA.prikazi();
  istina(W.document.getElementById("danas-ponovi").textContent.includes("Danas nema ničega za ponoviti. Bravo!"), "poruka kad je sve odradeno");
});
provjera("danas ponovi vodi kroz dospjele kartice", async ucitaj => {
  const W = await ucitaj(), P = W.KEMIJA.pohrana; probne(W, "9.1"); gotova(W, "9.1");
  const r = P.citaj("raspored", {}), jucer = W.KEMIJA.datum.dodajDane(W.KEMIJA.datum.danas(), -1);
  Object.keys(r).forEach(id => r[id].sljedeci = jucer); P.spremi("raspored", r);
  W.KEMIJA.prikazi();
  const d = W.document.getElementById("danas-ponovi");
  jednako(d.dataset.broj, "10", "najvise deset dospjelih");
  istina(d.querySelector('a[href="#ponovi"]'), "gumb za ponavljanje");
  W.location.hash = "#ponovi"; await cekaj(80);
  const id = W.document.querySelector(".kartica").dataset.id;
  istina(W.document.querySelector(".straznja").hidden, "straznja skrivena");
  W.document.getElementById("okreni").click();
  istina(!W.document.querySelector(".straznja").hidden, "straznja otkrivena");
  W.document.getElementById("znam").click();
  jednako(P.citaj("raspored", {})[id].kutija, 1, "kutija nakon znam");
});
provjera("pocetna podnosi smece u pohrani", async ucitaj => {
  const W = await ucitaj(), P = W.KEMIJA.pohrana; probne(W, "9.1");
  P.spremi("raspored", { "k:5.5-k01": { kutija: 0, sljedeci: "2000-01-01" } });
  P.spremi("lekcija:9.1", "nije objekt");
  W.KEMIJA.prikazi();
  jednako(W.document.getElementById("danas-ponovi").dataset.broj, "0", "broj");
  jednako(redovi(W).map(r => r.dataset.stanje), ["nova"], "stanje");
});
provjera("nova tema ne dira napredak postojece", async ucitaj => {
  const W = await ucitaj(), K = W.KEMIJA; probne(W, "9.1");
  const l = K.nadjiLekciju("9.1");
  K.napredak.zagonetkaPrijedjena(l, l.zagonetke[0].id);
  K.pohrana.spremi("raspored", { ["k:" + l.kartice[0].id]: { kutija: 0, sljedeci: "2000-01-01" } });
  K.napredak.ocijeniStavku("k:" + l.kartice[0].id, true);
  const snimka = () => Object.keys(W.localStorage).filter(k => k.startsWith("kemija7:")).sort().map(k => [k, W.localStorage.getItem(k)]);
  const prije = snimka();
  K.tema({ broj: 8, naslov: "Osma", stranice: "1" }); K.lekcija(K.PROBNA_LEKCIJA("8.1")); K.prikazi();
  jednako(snimka(), prije, "pohrana bajt po bajt");
  jednako(redovi(W).map(r => r.dataset.oznaka + ":" + r.dataset.stanje), ["8.1:nova", "9.1:u-tijeku"], "obje na pocetnoj");
});

provjera("gumbi spila: skriveni dok se kartica ne okrene (computed style)", async ucitaj => {
  const W = await ucitaj(); probne(W, "9.1");
  const K = W.KEMIJA, l = K.nadjiLekciju("9.1"), d = W.document, okvir = d.createElement("div");
  d.body.appendChild(okvir);
  K.spil(okvir, [K.stavkaKaoKartica("k:" + l.kartice[0].id)], () => {}, () => {});
  const disp = sel => W.getComputedStyle(okvir.querySelector(sel)).display;
  jednako([disp("#znam"), disp("#ne-znam")], ["none", "none"], "prije okretanja");
  istina(disp("#okreni") !== "none", "okreni vidljiv");
  okvir.querySelector("#okreni").click();
  jednako(disp("#okreni"), "none", "okreni skriven nakon okretanja");
  istina(disp("#znam") !== "none" && disp("#ne-znam") !== "none", "znam i ne-znam vidljivi");
});
provjera("stavkaKaoKartica pretvara pitanje kviza u karticu", async ucitaj => {
  const W = await ucitaj(); probne(W, "9.1");
  const K = W.KEMIJA, q = K.nadjiLekciju("9.1").kviz[0], t = q.opcije.find(o => o.tocno);
  const k = K.stavkaKaoKartica("q:" + q.id);
  istina(k.prednja.includes(q.pitanje), "prednja sadrzi pitanje");
  istina(k.straznja.includes(t.tekst) && k.straznja.includes(t.objasnjenje), "straznja: tocna opcija i objasnjenje");
  jednako(k.id, "q:" + q.id, "id");
  // bez ponudjenih odgovora pitanje tipa "Koja je tvrdnja tocna?" nema smisla
  const div = W.document.createElement("div"); div.innerHTML = k.prednja;
  jednako([...div.querySelectorAll("ul.opcije-kartice li")].map(li => li.innerHTML).sort(), q.opcije.map(o => o.tekst).sort(),
    "prednja: sve opcije");
  // kartica ne smije odati odgovor redoslijedom iz podataka (tamo je tocna cesto prva)
  const tekst = s => { const d = W.document.createElement("div"); d.innerHTML = s; return d.textContent; };
  const p = K.nadjiLekciju("9.1").kviz.find(x => x.opcije[0].tocno &&
    x.opcije.some(o => tekst(o.tekst).localeCompare(tekst(x.opcije[0].tekst), "hr") < 0));
  istina(p, "probna lekcija ima pitanje s tocnom prvom, ali ne prvom po abecedi");
  const d2 = W.document.createElement("div"); d2.innerHTML = K.stavkaKaoKartica("q:" + p.id).prednja;
  istina(d2.querySelector("ul.opcije-kartice li").innerHTML !== p.opcije[0].tekst, "prva opcija na kartici nije tocna iz podataka");
});
// natrag u pregledniku ne smije vrtjeti #ponovi -> # -> #ponovi (kraj spila zamjenjuje zapis u povijesti)
provjera("natrag nakon Danas ponovi i kartica lekcije ne vrti petlju", async ucitaj => {
  const W = await ucitaj(), P = W.KEMIJA.pohrana, d = W.document; probne(W, "9.1");
  // 1) nista nije dospjelo: #ponovi odmah vraca na pocetnu
  W.location.hash = "#start"; await cekaj(50);
  W.location.hash = "#ponovi"; await cekaj(100);
  istina(d.getElementById("danas-ponovi"), "bez stavki: pocetna");
  W.history.back(); await cekaj(100);
  jednako(W.location.hash, "#start", "bez stavki: natrag vodi na zapis prije #ponovi");
  // 2) dospjele kartice: prodji spil pa Natrag
  gotova(W, "9.1");
  const r = P.citaj("raspored", {}), jucer = W.KEMIJA.datum.dodajDane(W.KEMIJA.datum.danas(), -1);
  Object.keys(r).forEach(id => r[id].sljedeci = jucer); P.spremi("raspored", r);
  W.location.hash = "#start2"; await cekaj(50);
  W.location.hash = "#ponovi"; await cekaj(100);
  while (d.getElementById("okreni")) { d.getElementById("okreni").click(); d.getElementById("znam").click(); }
  d.getElementById("natrag-spil").click(); await cekaj(100);
  istina(d.getElementById("danas-ponovi"), "sa stavkama: pocetna");
  W.history.back(); await cekaj(100);
  jednako(W.location.hash, "#start2", "sa stavkama: natrag vodi na zapis prije #ponovi");
  // 3) kartice lekcije: kraj spila vraca na kraj lekcije bez novog zapisa
  W.location.hash = "#start3"; await cekaj(50);
  W.location.hash = "#lekcija/9.1/kartice"; await cekaj(100);
  while (d.getElementById("okreni")) { d.getElementById("okreni").click(); d.getElementById("znam").click(); }
  d.getElementById("natrag-spil").click(); await cekaj(100);
  jednako(W.location.hash, "#lekcija/9.1/kraj", "kartice: hash kraja lekcije");
  istina(d.getElementById("na-kviz-pojmovi"), "kartice: kraj lekcije iscrtan");
  W.history.back(); await cekaj(100);
  jednako(W.location.hash, "#start3", "kartice: natrag vodi na zapis prije kartica");
});

/* ---------- pogled lekcije sa zagonetkama ---------- */
async function otvoriLekciju(W, indeks) {
  probne(W, "9.1");
  const l = W.KEMIJA.nadjiLekciju("9.1");
  if (indeks === undefined) { W.location.hash = "#lekcija/9.1"; await cekaj(80); }
  else { W.KEMIJA.pogledi.lekcija(l, indeks); }
  return l;
}
const kl = (W, sel) => W.document.querySelector(sel);
provjera("zagonetka otkriva objasnjenje tek nakon nagadanja", async ucitaj => {
  const W = await ucitaj(); await otvoriLekciju(W);
  istina(kl(W, ".otkriveno").hidden, ".otkriveno skriveno");
  jednako(kl(W, "#dalje").disabled, true, "dalje onemoguceno");
  kl(W, "button.nagadanje[data-samo]").click();
  istina(!kl(W, ".otkriveno").hidden, ".otkriveno vidljivo");
  jednako(kl(W, "#dalje").disabled, false, "dalje omoguceno");
  istina(W.KEMIJA.napredak.ucitaj("9.1").prijedjene.includes("9.1-z01"), "prijedjena");
});
provjera("traka pokazuje polozaj", async ucitaj => {
  const W = await ucitaj(); await otvoriLekciju(W);
  istina(kl(W, ".traka").textContent.includes("Zagonetka 1 od 5"), "1 od 5");
  kl(W, "button.nagadanje[data-samo]").click(); kl(W, "#dalje").click();
  istina(kl(W, ".traka").textContent.includes("Zagonetka 2 od 5"), "2 od 5");
});
provjera("lekcija nastavlja na zadnjoj zagonetki", async ucitaj => {
  let W = await ucitaj(); await otvoriLekciju(W);
  for (let i = 0; i < 2; i++) { kl(W, "button.nagadanje[data-samo]").click(); kl(W, "#dalje").click(); }
  W = await ucitaj(); await otvoriLekciju(W);
  jednako(kl(W, ".zagonetka").dataset.id, "9.1-z03", "nastavlja na trecoj");
});
provjera("zadnja zagonetka vodi na kraj", async ucitaj => {
  const W = await ucitaj(); await otvoriLekciju(W, 4);
  kl(W, "button.nagadanje[data-samo]").click();
  jednako(kl(W, "#dalje").textContent.trim(), "Kraj lekcije", "tekst");
  kl(W, "#dalje").click(); await cekaj(50);
  jednako(W.location.hash, "#lekcija/9.1/kraj", "hash");
});
provjera("zamka i crtez se prikazuju", async ucitaj => {
  const W = await ucitaj(); await otvoriLekciju(W, 1);
  kl(W, "button.nagadanje[data-samo]").click();
  istina(kl(W, ".zamka") && kl(W, "figure.crtez"), "zamka i figure.crtez");
});

/* ---------- kraj lekcije, kviz, kartice lekcije ---------- */
async function otvori(W, hash) {
  probne(W, "9.1");
  W.location.hash = hash; await cekaj(80);
  return W.KEMIJA.nadjiLekciju("9.1");
}
provjera("kraj lekcije ima sve dijelove", async ucitaj => {
  const W = await ucitaj(); await otvori(W, "#lekcija/9.1/kraj");
  for (const sel of ["#objasni", "#moras-znati", "#udzbenik", "#pokus", "#na-kviz-pojmovi", "#na-kviz-zasto", "#na-kartice"]) istina(kl(W, sel), sel);
  istina(kl(W, "#udzbenik").textContent.includes("Traži se"), "racun: Traži se");
  istina(kl(W, "#objasni button.pokazi"), "objasni ima gumb");
});
provjera("kviz objasnjava odabranu krivu opciju", async ucitaj => {
  const W = await ucitaj(); const l = await otvori(W, "#lekcija/9.1/kviz/pojmovi");
  const q = l.kviz.find(x => x.id === kl(W, ".kviz-pitanje").dataset.id);
  // opcije su promijesane: odabrana kriva opcija se trazi po tekstu gumba, ne uzima se prva kriva
  const gumb = kl(W, 'button.opcija[data-tocno="0"]');
  const odabrana = q.opcije.find(o => !o.tocno && o.tekst === gumb.textContent);
  gumb.click();
  const tekst = kl(W, ".objasnjenje").textContent;
  istina(odabrana && tekst.includes(odabrana.objasnjenje), "objasnjenje odabrane");
  istina(tekst.includes(q.opcije.find(o => o.tocno).objasnjenje), "objasnjenje tocne");
  istina([...W.document.querySelectorAll("button.opcija")].every(b => b.disabled), "sve disabled");
});
provjera("kviz na kraju sprema rezultat i krive", async ucitaj => {
  const W = await ucitaj(); const l = await otvori(W, "#lekcija/9.1/kviz/zasto");
  const n = l.kviz.filter(q => q.vrsta === "razumijevanje").length;
  jednako(kl(W, ".traka-tekst").textContent, "Pitanje 1 od " + n, "traka: samo razumijevanje");
  const prviId = kl(W, ".kviz-pitanje").dataset.id;
  for (let i = 0; i < n; i++) {
    istina(l.kviz.find(q => q.id === kl(W, ".kviz-pitanje").dataset.id).vrsta === "razumijevanje", "samo razumijevanje");
    kl(W, i === 0 ? 'button.opcija[data-tocno="0"]' : 'button.opcija[data-tocno="1"]').click();
    kl(W, "#kviz-dalje").click();
  }
  istina(kl(W, ".kviz-rezultat").textContent.includes((n - 1) + " / " + n), "rezultat");
  istina(kl(W, ".lekcija-naslov").textContent.includes("Kviz: zašto"), "naslov");
  jednako(W.KEMIJA.napredak.ucitaj("9.1").kvizovi.zasto, { najbolje: n - 1, ukupno: n }, "najbolje");
  jednako(W.KEMIJA.napredak.ucitaj("9.1").kvizovi.pojmovi, null, "pojmovi netaknuti");
  istina("q:" + prviId in JSON.parse(W.localStorage.getItem("kemija7:raspored")), "kriva u rasporedu");
  jednako(W.document.querySelectorAll(".za-ponoviti li").length, 1, "jedno za ponoviti");
});
provjera("kviz pojmovi prikazuje samo pitanja pojma, a kraj lekcije pokazuje najbolji rezultat", async ucitaj => {
  const W = await ucitaj(); const l = await otvori(W, "#lekcija/9.1/kviz/pojmovi");
  const n = l.kviz.filter(q => q.vrsta === "pojam").length;
  jednako(kl(W, ".traka-tekst").textContent, "Pitanje 1 od " + n, "traka");
  for (let i = 0; i < n; i++) {
    istina(l.kviz.find(q => q.id === kl(W, ".kviz-pitanje").dataset.id).vrsta === "pojam", "samo pojam");
    kl(W, 'button.opcija[data-tocno="1"]').click(); kl(W, "#kviz-dalje").click();
  }
  istina(kl(W, ".kviz-rezultat").textContent.includes(n + " / " + n), "rezultat");
  istina(kl(W, ".lekcija-naslov").textContent.includes("Kviz: pojmovi i definicije"), "naslov");
  kl(W, "#ponovi-kviz").click();
  jednako(kl(W, ".traka-tekst").textContent, "Pitanje 1 od " + n, "ponovi ostaje isti kviz");
  W.location.hash = "#lekcija/9.1/kraj"; await cekaj(80);
  istina(kl(W, "#na-kviz-pojmovi").textContent.includes("najbolje " + n + "/" + n), "najbolje na gumbu");
  istina(!kl(W, "#na-kviz-zasto").textContent.includes("najbolje"), "zasto bez rezultata");
});
provjera("kartice lekcije ne znam zakazuje karticu", async ucitaj => {
  const W = await ucitaj(); await otvori(W, "#lekcija/9.1/kartice");
  kl(W, "#okreni").click(); kl(W, "#ne-znam").click();
  jednako(JSON.parse(W.localStorage.getItem("kemija7:raspored"))["k:9.1-k01"].kutija, 0, "kutija");
});

/* ---------- sadrzaj teme 2 ---------- */
// svaki task lekcije dodaje svoj redak; provjere ispod vrijede za svaku lekciju iz tablice
const OCEKIVANO = {
  "2.1": { udzbenik: 7, zamke: ["isparavanje-hlapljenje", "organsko-prirodno"] },
  "2.2": { udzbenik: 4, zamke: ["fizikalno-kemijsko"] },
  "2.3": { udzbenik: 5, zamke: ["smjesa-spoj", "element-molekula"] },
  "2.4": { udzbenik: 7, zamke: ["homogena-cista", "magla-dim"] },
  "2.5": { udzbenik: 7, zamke: ["udio-masa-smjese"], racun: { 1: "45,1 kg", 2: "0,14 kg", 3: "1,68 t", 4: "0,36 %", 5: "23,75 g", 6: "38,1 L", 7: "7,69 %" } },
  "2.6": { udzbenik: 7, zamke: ["taljenje-otapanje", "topljivost-otapalo"], racun: { 5: "376 g" } }
};
function lekcijeTeme2(W) {
  return Object.keys(OCEKIVANO).map(o => {
    const l = W.KEMIJA.nadjiLekciju(o);
    istina(l, "lekcija " + o + " postoji");
    return [o, l, OCEKIVANO[o]];
  });
}
provjera("lekcije teme 2 su ispravne", async ucitaj => {
  const W = await ucitaj();
  istina(W.KEMIJA.teme.some(t => t.broj === 2), "tema 2 postoji");
  for (const [o, l] of lekcijeTeme2(W)) {
    jednako(l.tema, 2, o + " tema");
    jednako(W.KEMIJA.provjeriLekciju(l), [], o + " provjeriLekciju");
  }
});
provjera("lekcije imaju sva pitanja iz udzbenika", async ucitaj => {
  const W = await ucitaj();
  for (const [o, l, e] of lekcijeTeme2(W)) {
    jednako(l.udzbenik.length, e.udzbenik, o + " broj pitanja");
    jednako(l.udzbenik.map(u => u.broj), Array.from({ length: e.udzbenik }, (_, i) => i + 1), o + " brojevi");
  }
});
provjera("zamke su na svom mjestu", async ucitaj => {
  const W = await ucitaj();
  for (const [o, l, e] of lekcijeTeme2(W)) {
    jednako(l.zagonetke.filter(z => z.zamka).map(z => z.zamka.id).sort(), e.zamke.slice().sort(), o + " zamke");
  }
});
provjera("racunski odgovori su tocni", async ucitaj => {
  const W = await ucitaj();
  for (const [o, l, e] of lekcijeTeme2(W)) {
    Object.keys(e.racun || {}).forEach(broj => {
      const u = l.udzbenik[broj - 1];
      istina(u && u.racun && typeof u.racun.odgovor === "string", o + "/" + broj + " ima racun");
      istina(u.racun.odgovor.includes(e.racun[broj]), o + "/" + broj + ": odgovor \"" + u.racun.odgovor + "\" ne sadrzi \"" + e.racun[broj] + "\"");
    });
  }
});
provjera("id-evi su jedinstveni kroz cijelu temu", async ucitaj => {
  const W = await ucitaj();
  const t = W.KEMIJA.teme.find(t => t.broj === 2);
  istina(t && t.lekcije.length, "tema 2 ima lekcije");
  const vidjeni = new Set(), dupli = [];
  const biljezi = id => { if (vidjeni.has(id)) dupli.push(id); vidjeni.add(id); };
  t.lekcije.forEach(l => {
    l.zagonetke.forEach(z => { biljezi(z.id); if (z.zamka) biljezi("zamka:" + z.zamka.id); });
    l.kviz.forEach(q => biljezi(q.id));
    l.kartice.forEach(k => biljezi(k.id));
  });
  jednako(dupli, [], "ponovljeni id-evi");
});
provjera("svaka lekcija teme 2 se iscrta bez greske", async ucitaj => {
  const W = await ucitaj(), d = W.document, greske = [];
  W.onerror = (poruka) => { greske.push(String(poruka)); };
  const glavno = () => d.getElementById("glavno");
  const puno = (opis) => istina(glavno() && glavno().innerHTML.trim() !== "", opis + ": #glavno je prazan");
  for (const [o, l] of lekcijeTeme2(W)) {
    W.location.hash = "#lekcija/" + o; await cekaj(80);
    puno(o + " lekcija");
    for (let i = 0; i < l.zagonetke.length; i++) {
      jednako(d.querySelector(".zagonetka").dataset.id, l.zagonetke[i].id, o + " zagonetka " + (i + 1));
      d.querySelector("button.nagadanje[data-samo]").click();
      istina(!d.querySelector(".otkriveno").hidden, o + " zagonetka " + (i + 1) + " otkrivena");
      d.querySelector("#dalje").click();
    }
    await cekaj(80);
    jednako(W.location.hash, "#lekcija/" + o + "/kraj", o + " nakon zadnje zagonetke");
    puno(o + " kraj");
    for (const [vrsta, v] of [["pojmovi", "pojam"], ["zasto", "razumijevanje"]]) {
      W.location.hash = "#lekcija/" + o + "/kviz/" + vrsta; await cekaj(80);
      puno(o + " kviz " + vrsta);
      for (let i = 0; i < l.kviz.filter(q => q.vrsta === v).length; i++) {
        d.querySelector('button.opcija[data-tocno="1"]').click();
        d.querySelector("#kviz-dalje").click();
      }
      istina(d.querySelector(".kviz-rezultat"), o + " kviz " + vrsta + " zavrsava rezultatom");
    }
    W.location.hash = "#lekcija/" + o + "/kartice"; await cekaj(80);
    puno(o + " kartice");
  }
  jednako(greske, [], "greske u stranici");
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
