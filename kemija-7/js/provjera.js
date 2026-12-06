/* Provjera podataka lekcije i crteza. Poruke su na hrvatskom i pocinju oznakom lekcije.
   Ovdje je i PROBNA_LEKCIJA koju koriste provjere ostalih taskova. */
(function () {
  const KEMIJA = window.KEMIJA;

  KEMIJA.ALATI = ["laboratorij", "detektiv", "razdvajanje", "racunanje", "krivulja"];
  KEMIJA.NACINI_LABORATORIJA = ["stanja", "smjesa-spoj", "razvrstavanje", "otapanje", "zasicenost"];
  KEMIJA.ATOMI = ["H", "O", "N", "C", "S", "Fe", "Cu", "Na", "Cl", "I", "X", "Y"];
  KEMIJA.OKVIRI = ["kutija", "casa"];
  KEMIJA.RASPOREDI = ["resetka", "tekuce", "plin", "dno"];

  const prazan = s => typeof s !== "string" || s.trim() === "";
  const nizNepraznih = a => Array.isArray(a) && a.length > 0 && a.every(s => !prazan(s));
  const jeNiz = Array.isArray;

  KEMIJA.provjeriCrtez = function (opis) {
    const g = [];
    if (!opis || typeof opis !== "object") return ["crtez: opis nije objekt"];
    if (!KEMIJA.OKVIRI.includes(opis.okvir)) g.push("crtez: okvir mora biti kutija ili casa");
    if (!jeNiz(opis.cestice) || !opis.cestice.length) return g.concat("crtez: nema skupina cestica");
    let zbroj = 0;
    opis.cestice.forEach((c, i) => {
      const o = "crtez: skupina " + (i + 1) + ": ";
      if (!c || !jeNiz(c.atomi) || c.atomi.length < 1 || c.atomi.length > 3) g.push(o + "atomi moraju imati 1-3 elementa");
      else c.atomi.forEach(a => { if (!KEMIJA.ATOMI.includes(a)) g.push(o + "nepoznat atom " + a); });
      if (!c || !Number.isInteger(c.broj) || c.broj < 1 || c.broj > 20) g.push(o + "broj mora biti 1-20");
      else zbroj += c.broj;
      if (!c || !KEMIJA.RASPOREDI.includes(c.raspored)) g.push(o + "nepoznat raspored");
    });
    if (zbroj > 40) g.push("crtez: ukupno je najvise 40 cestica, a ima ih " + zbroj);
    return g;
  };

  // svi stringovi u strukturi (za zabranjene sadrzaje)
  function stringovi(x, izlaz) {
    if (typeof x === "string") izlaz.push(x);
    else if (jeNiz(x)) x.forEach(e => stringovi(e, izlaz));
    else if (x && typeof x === "object") Object.keys(x).forEach(k => stringovi(x[k], izlaz));
    return izlaz;
  }

  KEMIJA.provjeriLekciju = function (l) {
    if (!l || typeof l !== "object") return ["lekcija nije objekt"];
    const g = [];
    const ozn = l.oznaka;
    const P = ozn + ": ";
    const dodaj = m => g.push(P + m);
    if (!/^\d+\.\d+$/.test(String(ozn))) dodaj("oznaka mora biti oblika broj.broj");
    else if (!String(ozn).startsWith(l.tema + ".")) dodaj("oznaka mora poceti s brojem teme (" + l.tema + ".)");
    const O = String(ozn).replace(/\./g, "\\.");

    // zagonetke
    const z = jeNiz(l.zagonetke) ? l.zagonetke : [];
    if (z.length < 5 || z.length > 8) dodaj("zagonetki mora biti 5-8, a ima ih " + z.length);
    z.forEach((a, i) => {
      const o = "zagonetka " + (i + 1) + ": ";
      if (!a || typeof a !== "object") { dodaj(o + "nije objekt"); return; }
      if (!new RegExp("^" + O + "-z\\d\\d$").test(a.id)) dodaj(o + "id mora biti " + ozn + "-zNN");
      if (prazan(a.zagonetka)) dodaj(o + "nema teksta zagonetke");
      if (prazan(a.zasto)) dodaj(o + "nema objasnjenja (zasto)");
      if (!a.provjeri || prazan(a.provjeri.pitanje) || prazan(a.provjeri.odgovor)) dodaj(o + "provjeri mora imati pitanje i odgovor");
      if (!jeNiz(a.nagadanje) || a.nagadanje.length < 2 || a.nagadanje.length > 3 || !a.nagadanje.every(s => !prazan(s))) dodaj(o + "nagadanja moraju biti 2-3 neprazna");
      if (!jeNiz(a.ime) || !a.ime.length || !a.ime.every(m => m && !prazan(m.pojam) && !prazan(m.definicija))) dodaj(o + "treba barem jedno ime s pojmom i definicijom");
      if (a.zamka !== undefined) {
        const m = a.zamka;
        if (!m || ["id", "naslov", "razlika", "pitanje", "odgovor"].some(k => prazan(m[k]))) dodaj(o + "zamka mora imati id, naslov, razlika, pitanje i odgovor");
      }
      if (a.alat !== undefined) {
        if (!a.alat || !KEMIJA.ALATI.includes(a.alat.ime)) dodaj(o + "nepoznat alat");
        else if (a.alat.ime === "laboratorij") {
          if (!KEMIJA.NACINI_LABORATORIJA.includes(a.alat.nacin)) dodaj(o + "laboratorij ima nepoznat nacin");
          if (!a.crtez) dodaj(o + "laboratorij trazi crtez");
        }
      }
      if (a.crtez !== undefined) KEMIJA.provjeriCrtez(a.crtez).forEach(m => dodaj(o + m));
    });

    // objasni, morasZnati
    const ob = jeNiz(l.objasni) ? l.objasni : [];
    if (ob.length < 4 || ob.length > 8) dodaj("objasni mora imati 4-8 stavki, a ima ih " + ob.length);
    ob.forEach((s, i) => { if (!s || prazan(s.pitanje) || prazan(s.odgovor)) dodaj("objasni " + (i + 1) + ": treba pitanje i odgovor"); });
    if (!jeNiz(l.morasZnati) || l.morasZnati.length < 3 || !l.morasZnati.every(s => !prazan(s))) dodaj("morasZnati mora imati barem 3 neprazne tvrdnje");

    // udzbenik
    if (!jeNiz(l.udzbenik)) dodaj("udzbenik mora biti niz");
    else l.udzbenik.forEach((u, i) => {
      const o = "udzbenik " + (i + 1) + ": ";
      if (!u || u.broj === undefined || u.broj === null || prazan(u.pitanje)) { dodaj(o + "treba broj i pitanje"); return; }
      const ima = (u.rjesenje !== undefined) + (u.racun !== undefined);
      if (ima !== 1) dodaj(o + "mora imati tocno jedno od rjesenje i racun");
      if (u.rjesenje !== undefined && prazan(u.rjesenje)) dodaj(o + "rjesenje je prazno");
      if (u.racun !== undefined) {
        const r = u.racun;
        if (!r || !nizNepraznih(r.zadano) || prazan(r.traziSe) || !nizNepraznih(r.izradak) || prazan(r.odgovor))
          dodaj(o + "racun treba zadano[], traziSe, izradak[] i odgovor");
      }
    });

    // pokus
    const p = l.pokus;
    if (!p || prazan(p.naslov) || !nizNepraznih(p.pribor) || !nizNepraznih(p.koraci) || prazan(p.opazanje) || prazan(p.zasto) || typeof p.odrasla !== "boolean")
      dodaj("pokus treba naslov, pribor[], koraci[], opazanje, zasto i odrasla (true/false)");

    // kviz
    const k = jeNiz(l.kviz) ? l.kviz : [];
    const brojPojam = k.filter(q => q && q.vrsta === "pojam").length;
    const brojRazum = k.filter(q => q && q.vrsta === "razumijevanje").length;
    if (brojPojam < 14 || brojPojam > 18) dodaj("kviz mora imati 14-18 pitanja pojma, a ima ih " + brojPojam);
    if (brojRazum < 10 || brojRazum > 15) dodaj("kviz mora imati 10-15 pitanja razumijevanja, a ima ih " + brojRazum);
    k.forEach((q, i) => {
      const o = "pitanje " + (i + 1) + ": ";
      if (!q || typeof q !== "object") { dodaj(o + "nije objekt"); return; }
      if (!new RegExp("^" + O + "-q\\d\\d$").test(q.id)) dodaj(o + "id mora biti " + ozn + "-qNN");
      if (q.vrsta !== "razumijevanje" && q.vrsta !== "pojam") dodaj(o + "vrsta mora biti razumijevanje ili pojam");
      if (prazan(q.pitanje)) dodaj(o + "nema teksta pitanja");
      const op = jeNiz(q.opcije) ? q.opcije : [];
      if (op.length < 3 || op.length > 4) dodaj(o + "mora imati 3-4 opcije");
      if (op.filter(x => x && x.tocno === true).length !== 1) dodaj(o + "mora imati tocno jednu tocnu opciju");
      op.forEach((x, j) => {
        if (!x || prazan(x.tekst)) dodaj(o + "opcija " + (j + 1) + " nema teksta");
        if (!x || prazan(x.objasnjenje)) dodaj(o + "opcija " + (j + 1) + " nema objasnjenja");
      });
      if (q.crtez !== undefined) KEMIJA.provjeriCrtez(q.crtez).forEach(m => dodaj(o + m));
    });

    // kartice
    const kt = jeNiz(l.kartice) ? l.kartice : [];
    if (kt.length < 18 || kt.length > 25) dodaj("kartica mora biti 18-25, a ima ih " + kt.length);
    kt.forEach((c, i) => {
      const o = "kartica " + (i + 1) + ": ";
      if (!c || typeof c !== "object") { dodaj(o + "nije objekt"); return; }
      if (!new RegExp("^" + O + "-k\\d\\d$").test(c.id)) dodaj(o + "id mora biti " + ozn + "-kNN");
      if (prazan(c.prednja) || prazan(c.straznja)) dodaj(o + "treba prednju i straznju stranu");
    });

    // zabranjeni sadrzaj
    stringovi(l, []).forEach(s => {
      if (/<script/i.test(s)) dodaj("tekst sadrzi <script: " + s.slice(0, 40));
      if (/\son\w+=/i.test(s)) dodaj("tekst sadrzi atribut on*: " + s.slice(0, 40));
    });
    return g;
  };

  /* ---------- probna lekcija ---------- */
  const crtezVode = {
    okvir: "casa",
    cestice: [{ atomi: ["O", "H", "H"], broj: 12, raspored: "tekuce" }],
    natpis: "Čestice vode u čaši: leže blizu jedna drugoj i mogu klizati."
  };
  const op = (tekst, objasnjenje, tocno) => tocno ? { tekst, tocno: true, objasnjenje } : { tekst, objasnjenje };

  KEMIJA.PROBNA_LEKCIJA = function (oznaka) {
    oznaka = oznaka || "9.1";
    const tema = Number(String(oznaka).split(".")[0]);
    const id = (v, n) => oznaka + "-" + v + String(n).padStart(2, "0");
    // druga zagonetka ima crtez, zamku i alat (prva je bez crteza: provjere je kvare)
    const zag = [
      { zagonetka: "Zašto miris juhe osjetimo i iz drugog kuta kuhinje?",
        nagadanje: ["Zrak nosi miris.", "Čestice juhe se kreću zrakom sve dok ne dođu do nosa."],
        zasto: "Čestice plina i pare neprestano se gibaju i razmaknute su. Čestice mirisa se miješaju sa zrakom i šire u svim smjerovima, pa stignu i do nosa.",
        ime: [{ pojam: "difuzija", definicija: "Difuzija je samostalno miješanje čestica zbog njihova neprestanog gibanja." }],
        provjeri: { pitanje: "Zašto se miris širi sam od sebe?", odgovor: "Jer se čestice neprestano gibaju i miješaju." },
        alat: { ime: "detektiv" } },
      { zagonetka: "Zašto se led u čaši pretvori u vodu, a voda ostane voda?",
        nagadanje: ["Led se otopi jer je hladan.", "Čestice leda se zagriju i počnu se slobodnije gibati.", "Led se pretvori u drugu tvar."],
        zasto: "U ledu čestice vode drže red i samo titraju. Kad im toplina doda energije, titraju sve jače i izlaze iz reda. Čestice ostaju iste molekule vode, mijenja se samo njihov raspored i gibanje.",
        crtez: crtezVode,
        ime: [{ pojam: "taljenje", definicija: "Taljenje je prijelaz tvari iz čvrstog u tekuće agregacijsko stanje." }],
        provjeri: { pitanje: "Mijenjaju li se čestice vode kad se led tali?", odgovor: "Ne, ostaju iste čestice vode; mijenja se samo njihov raspored." },
        zamka: { id: "taljenje-otapanje", naslov: "Taljenje nije otapanje", razlika: "Pri taljenju jedna tvar prelazi iz čvrste u tekuću. Pri otapanju se jedna tvar raspodijeli među česticama druge.", pitanje: "Led se u čaši tali. Otapa li se?", odgovor: "Ne, tali se; otapanje traži dvije tvari." },
        alat: { ime: "laboratorij", nacin: "stanja" } },
      { zagonetka: "Zašto se šećer nakon miješanja više ne vidi u čaju?",
        nagadanje: ["Šećer nestane.", "Čestice šećera se raspodijele među česticama vode."],
        zasto: "Čestice vode odvoje čestice šećera jedne od drugih i rasporede ih po cijeloj tekućini. Šećer nije nestao, samo se ne vidi jer su čestice vrlo sitne.",
        ime: [{ pojam: "otapanje", definicija: "Otapanje je miješanje čestica tvari s česticama otapala." }],
        provjeri: { pitanje: "Gdje je šećer nakon otapanja?", odgovor: "Njegove čestice su među česticama vode." } },
      { zagonetka: "Zašto se zrak u napuhanom balonu ne slegne na dno?",
        nagadanje: ["Zrak je lagan.", "Čestice plina su daleko jedna od druge i stalno se gibaju."],
        zasto: "Čestice plina su razmaknute i brzo se gibaju pa ispune cijeli prostor koji im je na raspolaganju. Zato plin ne tvori sloj na dnu kao talog.",
        ime: [{ pojam: "plin", definicija: "Plin je agregacijsko stanje u kojem su čestice daleko jedna od druge." }],
        provjeri: { pitanje: "Zašto plin ispuni cijeli balon?", odgovor: "Jer se razmaknute čestice stalno gibaju." } },
      { zagonetka: "Zašto sol iz juhe ne možemo izvaditi cjedilom?",
        nagadanje: ["Sol je preusitna.", "Čestice soli su među česticama vode i manje su od rupica cjedila."],
        zasto: "Otopljena sol je razdijeljena na čestice premale za cjedilo. Treba isparavati vodu da se čestice soli opet nagomilaju u kristale.",
        ime: [{ pojam: "otopina", definicija: "Otopina je homogena smjesa otopljene tvari i otapala." }],
        provjeri: { pitanje: "Kako iz otopine soli dobiti sol?", odgovor: "Isparavanjem vode." } }
    ].map((z, i) => Object.assign({ id: id("z", i + 1) }, z));

    const kv = [
      ["razumijevanje", "Što se događa s česticama leda kad se led tali?", [op("Počnu se slobodnije gibati.", "Točno: toplina povećava gibanje čestica.", true), op("Pretvore se u druge čestice.", "Čestice ostaju iste, mijenja se samo raspored."), op("Nestanu.", "Čestice ne nestaju, samo mijenjaju raspored.")], crtezVode],
      ["razumijevanje", "Zašto se miris širi prostorijom?", [op("Čestice se neprestano gibaju.", "Točno: gibanje čestica uzrokuje difuziju.", true), op("Zrak ih gura.", "Širenje je posljedica gibanja samih čestica."), op("Miris je tvar bez čestica.", "Svaka tvar sastoji se od čestica.")]],
      ["razumijevanje", "Gdje su čestice najbliže jedna drugoj?", [op("U čvrstoj tvari.", "Točno: u čvrstoj tvari su gusto složene.", true), op("U plinu.", "U plinu su najdalje jedna od druge."), op("U tekućini.", "U tekućini su bliske, ali ne tako uređene kao u čvrstoj tvari.")]],
      ["razumijevanje", "Što se događa sa šećerom u čaju?", [op("Njegove čestice se raspodijele među česticama vode.", "Točno: tako nastaje otopina.", true), op("Pretvori se u vodu.", "Šećer ostaje šećer, samo je raspodijeljen."), op("Nestane.", "Masa se ne gubi.")]],
      ["razumijevanje", "Zašto plin ispuni cijeli spremnik?", [op("Čestice plina su razmaknute i gibaju se.", "Točno.", true), op("Plin je lakši od zraka.", "Težina tu nije razlog."), op("Plin se lijepi za stijenke.", "Čestice se ne lijepe nego slobodno lete.")]],
      ["razumijevanje", "Što zagrijavanje radi česticama tvari?", [op("Ubrza njihovo gibanje.", "Točno.", true), op("Smanji ih.", "Čestice se ne smanjuju."), op("Razdvoji ih uvijek na atome.", "Obično samo ubrza gibanje.")]],
      ["pojam", "Kako se zove prijelaz iz čvrstog u tekuće stanje?", [op("Taljenje.", "Točno.", true), op("Isparavanje.", "To je prijelaz iz tekućeg u plinovito."), op("Otapanje.", "To je miješanje s otapalom.")]],
      ["pojam", "Što je otopina?", [op("Homogena smjesa otopljene tvari i otapala.", "Točno.", true), op("Heterogena smjesa.", "Heterogena smjesa se vidi kao više tvari."), op("Čista tvar.", "Otopina je smjesa.")]],
      ["pojam", "Što je difuzija?", [op("Samostalno miješanje čestica.", "Točno.", true), op("Hlađenje tvari.", "To nema veze s difuzijom."), op("Taljenje leda.", "To je promjena stanja.")]],
      ["pojam", "Koje stanje ima najrazmaknutije čestice?", [op("Plinovito.", "Točno.", true), op("Tekuće.", "U tekućini su bliže."), op("Čvrsto.", "U čvrstom su najbliže.")]],
      ["pojam", "Što je talog?", [op("Čvrsta tvar koja se slegne na dno.", "Točno.", true), op("Plin iznad tekućine.", "To je para."), op("Otopljena tvar.", "Otopljena tvar je raspodijeljena po tekućini.")]],
      ["pojam", "Kako se zove tvar u kojoj se otapa druga tvar?", [op("Otapalo.", "Točno.", true), op("Talog.", "Talog se ne otapa."), op("Plin.", "To je agregacijsko stanje.")]]
    ].map((q, i) => {
      const r = { id: id("q", i + 1), vrsta: q[0], pitanje: q[1], opcije: q[2] };
      if (q[3]) r.crtez = q[3];
      return r;
    });
    // dopuna do raspona validatora: 8 pitanja pojma (ukupno 14) i 4 razumijevanja (ukupno 10)
    for (let n = 1; n <= 12; n++) {
      const pojam = n <= 8;
      kv.push({
        id: id("q", kv.length + 1), vrsta: pojam ? "pojam" : "razumijevanje",
        pitanje: (pojam ? "Probni pojam " : "Probno razumijevanje ") + n + ": koja je tvrdnja točna?",
        opcije: [op("Točna tvrdnja " + n + ".", "Točno.", true), op("Kriva tvrdnja A" + n + ".", "Nije točno."), op("Kriva tvrdnja B" + n + ".", "Nije točno.")]
      });
    }

    const kar = [
      ["Što je taljenje?", "Prijelaz iz čvrstog u tekuće stanje."], ["Što je isparavanje?", "Prijelaz iz tekućeg u plinovito stanje."],
      ["Što je difuzija?", "Samostalno miješanje čestica."], ["Što je otopina?", "Homogena smjesa otopljene tvari i otapala."],
      ["Gdje su čestice najrazmaknutije?", "U plinu."], ["Gdje su čestice složene u red?", "U čvrstoj tvari."],
      ["Što je talog?", "Čvrsta tvar na dnu posude."], ["Što radi toplina česticama?", "Ubrzava njihovo gibanje."]
    ].map((k, i) => ({ id: id("k", i + 1), prednja: k[0], straznja: k[1] }));
    for (let n = kar.length + 1; n <= 18; n++) {
      kar.push({ id: id("k", n), prednja: "Probno pitanje " + n + "?", straznja: "Probni odgovor " + n + "." });
    }

    return {
      tema: tema, oznaka: oznaka, naslov: "Probna lekcija o česticama", stranice: "1–2",
      zagonetke: zag,
      objasni: [
        { pitanje: "Zašto led pliva na vodi?", odgovor: "Čestice leda su složene tako da zauzimaju više prostora, pa je led rjeđi od vode." },
        { pitanje: "Zašto se voda u lokvi osuši?", odgovor: "Čestice vode na površini se otrgnu i odlete u zrak kao para." },
        { pitanje: "Zašto se sol otapa brže u toploj vodi?", odgovor: "Brže gibanje čestica ubrzava miješanje." },
        { pitanje: "Zašto se plin da stlačiti, a tekućina ne?", odgovor: "U plinu je mnogo praznog prostora među česticama." }
      ],
      morasZnati: ["Sve tvari sastoje se od čestica.", "Čestice se neprestano gibaju.", "Toplina ubrzava gibanje čestica."],
      udzbenik: [
        { broj: 1, pitanje: "Zašto miris parfema osjetimo s udaljenosti?", rjesenje: "Čestice parfema se gibaju i miješaju sa zrakom." },
        { broj: 2, pitanje: "Koliko ukupno ima čestica u 3 reda po 4 čestice?",
          racun: { zadano: ["3 reda", "4 čestice u redu"], traziSe: "ukupan broj čestica", izradak: ["3 · 4 = 12"], odgovor: "12 čestica" } }
      ],
      pokus: { naslov: "Otapanje šećera", pribor: ["čaša", "voda", "žlica šećera"], koraci: ["Ulij vodu u čašu.", "Dodaj šećer.", "Miješaj."], opazanje: "Šećer se više ne vidi.", zasto: "Čestice šećera raspodijele se među česticama vode.", odrasla: false },
      kviz: kv,
      kartice: kar
    };
  };
})();
