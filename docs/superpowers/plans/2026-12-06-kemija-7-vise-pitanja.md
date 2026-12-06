# Kemija 7 — više pitanja i kartica, dva kviza po lekciji

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Svaka lekcija dobiva kviz „Pojmovi i definicije“ (14–18 pitanja) uz postojeći kviz „Zašto“ i 18–25 kartica s naglaskom na definicije, pojmove i zaključke.

**Architecture:** Podaci ostaju u istom obliku: oba kviza su jedan niz `kviz`, a kviz se bira po `vrsta` (`"pojam"` → pojmovi, `"razumijevanje"` → zašto). Mijenjaju se pogled kviza, rute, zapis napretka, kraj lekcije, red na početnoj i validator; sadržaj se dodaje u `teme/tema-2/2-N.js`.

**Tech Stack:** statični HTML/CSS/JS bez builda i ovisnosti; provjere u `kemija-7/provjere/` (pokretanje: `PW=C:/Users/josipma/.claude/plugins/cache/playwright-skill/playwright-skill/5.0.0/skills/playwright-skill; PW_SKILL_DIR=$PW STRANICA=kemija-7/provjere/pokreni.html node "$PW/run.js" .superpowers/vrti-provjere.js` iz korijena repozitorija; očekivano `PASS (n)`).

**Spec:** `docs/superpowers/specs/2026-12-06-kemija-7-modul-design.md` (§4.2, 4.4, 4.5, 4.6, 9 — izmjena 2026-12-06)

## Global Constraints

- Postojeći `id`-jevi pitanja i kartica se **ne mijenjaju** (raspored ponavljanja ih pamti); nova pitanja nastavljaju brojanje (`2.3-q16`, `2.3-k13`…).
- Pitanje pojma: 3–4 opcije, točno jedna točna, svaka opcija ima `objasnjenje` koje kaže zašto je baš ona točna/kriva. Točna definicija **doslovno iz udžbenika** (izvor: `ime[].definicija` u istoj lekciji, inače slike `kemija-7/izvori/tema-2/`, stranice po tablici u spec §3).
- Kartica s definicijom: `prednja` „Što je …?“, `straznja` = definicija doslovno + `<br><i>Zašto:</i> …` (jedna rečenica).
- Sadržaj je pouzdani HTML podskup (`b`, `i`, `sub`, `sup`, `br`).
- Kemijska dosljednost: isparavanje = vrenjem, hlapljenje = ispod vrelišta; taljenje ≠ otapanje; „topljivost raste za većinu čvrstih tvari“; vrijednosti topljivosti samo iz udžbenika.
- Slike udžbenika se ne commitaju; stage samo eksplicitne putanje (nikad `.claude/`, `zemljopis-7/sadrzaj.md`, `zemljopis-7/zemljopis-7-slike.zip`).

## Review Focus

1. Dijete s postojećim zapisom (`kvizNajbolje`/`kvizUkupno`, možda `gotova: true`) otvori novu verziju → ništa ne pukne, gotova lekcija ostaje gotova, stari rezultat se prikazuje kao rezultat kviza „Zašto“.
2. Stari link `#lekcija/2.3/kviz` → vodi na kraj lekcije, ne na praznu stranicu.
3. „Ponovi kviz“ i „Danas ponovi“ s promašenim pitanjem pojma (`q:` stavka) rade kao i dosad.
4. Pitanje pojma čija se točna opcija razlikuje od netočnih samo duljinom ili oblikom (dijete pogađa bez znanja) — netočne opcije moraju biti slične duljine i stila.
5. Lekcija nije gotova ako je riješen samo jedan kviz.

---

### Task 1: Dva kviza u kodu

**Files:**
- Modify: `kemija-7/js/osnova.js` (rute), `kemija-7/js/kviz.js`, `kemija-7/js/kraj.js`, `kemija-7/js/pohrana.js`, `kemija-7/js/pocetna.js`, `kemija-7/js/provjera.js` (validator + `PROBNA_LEKCIJA`)
- Test: `kemija-7/provjere/provjere.js`

**Interfaces:**
- Produces: rute `#lekcija/<o>/kviz/pojmovi` i `#lekcija/<o>/kviz/zasto`; `#lekcija/<o>/kviz` (bez nastavka) → pogled `kraj`. `KEMIJA.pogledi.kviz(l, vrstaKviza)` gdje je `vrstaKviza` `"pojmovi"` ili `"zasto"`.
- Produces: zapis lekcije `kvizovi: { pojmovi: {najbolje, ukupno} | null, zasto: {najbolje, ukupno} | null }`; `napredak.kvizZavrsen(lekcija, vrstaKviza, tocnih, ukupno, krivoIds)`. `ucitaj` seli stari `kvizNajbolje`/`kvizUkupno` u `kvizovi.zasto` (stara polja se brišu pri spremanju).
- Produces: `rasporedZaDanas(max = 10)`.
- Validator: pojam 14–18, razumijevanje 10–15, kartice 18–25 (poruke na hrvatskom kao postojeće). Ukida se pravilo „barem pola razumijevanje“.

- [ ] **Step 1: Provjere** u `provjere.js` (prilagoditi postojeće koje koriste `/kviz`, `kvizZavrsen(l, t, n, ids)`, `kvizNajbolje`, brojeve probne lekcije):
  - ruta `#lekcija/9.1/kviz/pojmovi` zove `pogledi.kviz(l, "pojmovi")`; `#lekcija/9.1/kviz` iscrtava kraj lekcije;
  - kviz „pojmovi“ prikazuje samo pitanja `vrsta: "pojam"` (broj u traci = broj takvih pitanja), „zasto“ samo `"razumijevanje"`;
  - lekcija s prijeđenim zagonetkama i samo jednim kvizom je `u-tijeku`; s oba `gotova`;
  - zapis `{prijedjene:[...], kvizNajbolje: 7, kvizUkupno: 12, gotova: true}` → `ucitaj` daje `kvizovi.zasto = {najbolje:7, ukupno:12}`, `stanje` = `gotova`;
  - kraj lekcije ima `#na-kviz-pojmovi`, `#na-kviz-zasto` (s najboljim rezultatom kad postoji) i `#na-kartice`;
  - red na početnoj gotove lekcije sadrži „pojmovi 14/14“ i „zašto 11/12“ (oblik teksta slobodan, ali oba broja);
  - validator: 13 pitanja pojma → greška, 19 → greška; 9 razumijevanja → greška; 17 kartica → greška, 26 → greška;
  - `PROBNA_LEKCIJA` prolazi validator (pitanja i kartice smiju se generirati petljom).
- [ ] **Step 2:** pokrenuti provjere — nove padaju.
- [ ] **Step 3:** implementirati. Naslov kviza: „Kviz: pojmovi i definicije“ / „Kviz: zašto“ + oznaka i naslov lekcije. „Ponovi kviz“ ponavlja isti kviz. Povratak „← Natrag na kraj lekcije“ ostaje.
- [ ] **Step 4:** pokrenuti provjere — sve prolaze **osim** provjere da stvarne lekcije 2.1–2.6 prolaze validator (one dobivaju sadržaj u Taskovima 2–7). Zapisati u izvještaj koje točno padaju.
- [ ] **Step 5:** commit `kemija-7/js/*.js kemija-7/provjere/provjere.js` — „Kemija: dva kviza po lekciji (pojmovi i zašto)“.

### Taskovi 2–7: Sadržaj lekcija 2.1 … 2.6

Jedan task po lekciji (Task 2 = 2.1, … Task 7 = 2.6). Međusobno neovisni (svaki dira samo svoju datoteku); smiju se raditi paralelno u zasebnim worktreeovima, nakon Taska 1.

**Files:** Modify: `kemija-7/teme/tema-2/2-N.js` (samo nizovi `kviz` i `kartice`)

- [ ] **Step 1:** popisati izvore: sve `ime[]` definicije lekcije, `morasZnati`, zaključke pokusa i podjele sa stranica lekcije (slike u `kemija-7/izvori/tema-2/`). Popisati koje definicije već imaju karticu / pitanje pojma.
- [ ] **Step 2:** dodati pitanja `vrsta: "pojam"` dok ih nema 15–17 (mješavina vrsta iz spec §4.6; **svaka** `ime[]` definicija pokrivena barem jednim pitanjem ili karticom, a ključne i jednim i drugim). Postojeća pitanja razumijevanja se ne diraju (ako ih je < 10, dodati do 10).
- [ ] **Step 3:** dodati kartice dok ih nema 20–24 (vrste iz spec §4.5).
- [ ] **Step 4:** pokrenuti provjere — validator za lekciju N prolazi, ostalo kao prije.
- [ ] **Step 5:** pročitati sva nova pitanja kao učenik 7. razreda: može li se točan odgovor pogoditi bez znanja (duljina, oblik)? Je li svaka definicija doslovno kao u udžbeniku? Ispraviti.
- [ ] **Step 6:** commit `kemija-7/teme/tema-2/2-N.js` — „Kemija N: pitanja pojmova i kartice s definicijama“.

### Task 8: README i završna provjera

**Files:** Modify: `README.md` (odjeljak „Kemija 7. razred“: dva kviza, broj kartica, „Danas ponovi“ do 10)

- [ ] **Step 1:** ažurirati README.
- [ ] **Step 2:** pokrenuti provjere modula → `PASS`; korijenske `provjere/pokreni.html` → isti `FAIL (2)` kao na `main` (PIN, avatar), ništa novo.
- [ ] **Step 3:** ručni prolaz na 360×800 (Playwright): kraj lekcije s dva gumba, oba kviza do kraja, početna.
- [ ] **Step 4:** commit `README.md`.
