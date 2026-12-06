/* Lekcija 2.5 Iskazivanje sastava smjese (udzbenik str. 41–46).
   Definicije u "ime" prepisane su doslovno iz udzbenika; ostali tekst je vlastiti.
   Str. 42–43 snimljene su samo djelomicno: rijeseni primjeri su vlastiti, a primjer
   s vitaminom B1 uzet je samo koliko se vidi na fotografiji.
   U racun.odgovor je obican razmak izmedju broja i jedinice (provjera trazi tocan niz). */
KEMIJA.lekcija({
  tema: 2, oznaka: "2.5", naslov: "Iskazivanje sastava smjese", stranice: "41–46",

  zagonetke: [
    {
      id: "2.5-z01",
      zagonetka: "Prijateljica ti kaže: „U mom smoothieju su povrće, voće i voda.“ Ti probaš i oduševiš se. Možeš li po tom opisu kod kuće napraviti <b>isti</b> smoothie?",
      nagadanje: [
        "Mogu – znam sve sastojke.",
        "Ne mogu – ne znam koliko čega ima.",
        "Mogu, ako uzmem isto voće i povrće."
      ],
      zasto: "Smoothie je <b>smjesa</b>: čestice sastojaka u njemu su samo pomiješane, i to u bilo kojem omjeru. Zato isti popis sastojaka može opisivati i gusti zeleni napitak s puno špinata i rijetki voćni sok s listićem špinata. Popis kaže <b>što</b> je u smjesi – to je <b>kvalitativan</b> opis. Da bi smjesu ponovio, trebaš znati i <b>koliko</b> je čega – a to je <b>kvantitativan</b> opis, npr. „40 % lisnatoga povrća, 50 % voća i 10 % ostalih sastojaka“.",
      ime: [
        { pojam: "kvalitativan opis smjese", definicija: "Osnovni “smoothie” najčešće sadrži povrće, voće, sjemenke, biljno ulje i vodu.<br>Ovakav opis sastojaka koji čine smjesu jest <b>kvalitativan opis</b> smjese." },
        { pojam: "kvantitativan opis smjese", definicija: "Nutricionisti kažu da “smoothie” treba imati 40 % lisnatoga povrća, 50 % voća i 10 % ostalih sastojaka.<br>Ovakav detaljniji opis smjese, u kojem je navedeno koliko čega ima u smjesi, jest <b>kvantitativan</b> opis." }
      ],
      provjeri: {
        pitanje: "Na pakiranju kruha piše: „pšenično brašno, voda, kvasac, sol“. Je li to kvalitativan ili kvantitativan opis? A preporuka „40 % lisnatoga povrća“ – što bi ti još trebalo da je točno slijediš?",
        odgovor: "Popis sastojaka kruha je <b>kvalitativan</b> opis: kaže što je u smjesi, ali ne i koliko. Postotci su <b>kvantitativan</b> opis. Ipak, uz „40 %“ treba znati i <b>40 % čega</b> – mase ili volumena? Zato kemičari razlikuju <b>maseni udio</b> (dio mase smjese) i <b>volumni udio</b> (dio volumena smjese) – oba upoznaješ u ovoj lekciji."
      }
    },
    {
      id: "2.5-z02",
      zagonetka: "Mia je napravila čašu smoothieja od 400 g, a u njoj je 200 g voća. Jan je napravio cijeli lonac od 2 kg, a u njemu je 1 kg voća. Jan kaže da je njegov smoothie „voćniji“, jer u njemu ima pet puta više voća. Ima li pravo?",
      nagadanje: [
        "Ima – 1 kg je više od 200 g.",
        "Nema – u oba je smoothieja voće polovica mase.",
        "Ne može se znati bez kušanja."
      ],
      zasto: "Jan uspoređuje samo mase voća, a njegov je i lonac pet puta veći. Da bi se smjese različite veličine mogle usporediti, pitamo koliki je <b>dio cijele smjese</b> neki sastojak: masu sastojka podijelimo masom <b>cijele smjese</b>. Kod Mije je 200 g / 400 g = 0,5, a kod Jana 1 kg / 2 kg = 0,5. U oba je smoothieja voće točno polovica mase – jednako su „voćni“. Taj se broj zove <b>maseni udio</b> (<i>w</i>), a pomnožen sa 100 % daje postotak: 0,5 · 100 % = 50 %.",
      alat: { ime: "racunanje" },
      ime: [
        { pojam: "maseni udio sastojka", definicija: "<b>Maseni udio sastojka</b> u smjesi izražava se omjerom mase tog sastojka i mase smjese. Oznaka za maseni udio je <i>w</i>, a iza te oznake u zagradi se navodi naziv ili simbol sastojka." },
        { pojam: "formula za maseni udio", definicija: "<i>w</i>(sastojak; smjesa) = <i>m</i>(sastojak) / <i>m</i>(smjesa)" }
      ],
      provjeri: {
        pitanje: "Leo je u blender stavio 120 g špinata, 150 g banane i 30 g vode. Koliki je maseni udio špinata u njegovu smoothieju?",
        odgovor: "<b>Zadano:</b> <i>m</i>(špinat) = 120 g; <i>m</i>(smoothie) = 120 g + 150 g + 30 g = 300 g<br><b>Traži se:</b> <i>w</i>(špinat) = ?<br><b>Formula:</b> <i>w</i>(špinat) = <i>m</i>(špinat) / <i>m</i>(smoothie)<br><b>Uvrštavanje:</b> <i>w</i>(špinat) = 120 g / 300 g = 0,4<br><b>U postotcima:</b> 0,4 · 100 % = 40 %<br><b>Odgovor:</b> Maseni udio špinata u Leovu smoothieju je 0,4, odnosno 40 %.<br>Pazi: masu smjese dobiješ tek kad zbrojiš <b>sve</b> sastojke. Grami se pri dijeljenju pokrate, pa je maseni udio broj bez jedinice."
      },
      zamka: {
        id: "udio-masa-smjese",
        naslov: "Dijeli se masom smjese, a ne masom drugog sastojka",
        razlika: "U nazivniku je uvijek masa <b>cijele smjese</b> – svih sastojaka zajedno, pa i onoga čiji udio računaš. Česta je greška podijeliti masom drugog sastojka, najčešće vode. Ako otopiš 20 g šećera u 80 g vode, smjesa ima 20 g + 80 g = 100 g, pa je <i>w</i>(šećer) = 20 g / 100 g = 0,2 = 20 %. Račun 20 g / 80 g = 25 % je kriv. Isto vrijedi i za volumni udio: dijeli se volumenom cijele smjese.",
        pitanje: "U 200 g vode otopiš 50 g soli. Koliki je maseni udio soli u otopini?",
        odgovor: "Najprije masa smjese: <i>m</i>(otopina) = 50 g + 200 g = 250 g. Zatim <i>w</i>(sol) = 50 g / 250 g = 0,2 = 20 %. (Tko podijeli masom vode, 50 g / 200 g, dobije krivih 25 %.)"
      }
    },
    {
      id: "2.5-z03",
      zagonetka: "Ana je računala maseni udio šećera u svojem kolaču i dobila 1,3. Učiteljica je pogledala samo rezultat i odmah – bez kalkulatora – rekla da je negdje pogriješila. Kako je to znala?",
      nagadanje: [
        "Kolač ne može imati toliko šećera.",
        "Maseni udio nikad ne može biti veći od 1.",
        "Rezultat mora biti cijeli broj."
      ],
      zasto: "Masa smjese zbroj je masa svih njezinih sastojaka, pa je masa jednog sastojka uvijek <b>manja</b> od mase cijele smjese – dio ne može biti veći od cjeline. Kad manji broj podijelimo većim, rezultat je manji od 1. <i>w</i> = 1,3 značio bi da u kolaču ima više šećera nego što je težak cijeli kolač. Ana je vjerojatno podijelila obrnuto ili masom drugog sastojka. A zbroj masenih udjela svih sastojaka smjese uvijek je točno 1, odnosno 100 %.",
      ime: [
        { pojam: "maseni udio je uvijek manji od jedan", definicija: "S obzirom na to da je masa svakoga sastojka manja od mase smjese, vrijednost masenoga udjela pojedinoga sastojka uvijek je manja od jedan." }
      ],
      provjeri: {
        pitanje: "Na čaši pudinga netko je napisao sastav: mlijeko 85 %, šećer 12 %, kakao 6 %, škrob 3 %. Kako bez vage znaš da tu nešto ne valja?",
        odgovor: "Zbroji udjele: 85 % + 12 % + 6 % + 3 % = 106 %. Udjeli svih sastojaka smjese zajedno moraju dati točno 100 % (odnosno 1), jer svi sastojci zajedno čine cijelu smjesu. Više od 100 % značilo bi da su sastojci zajedno teži od samog pudinga – a to je nemoguće."
      }
    },
    {
      id: "2.5-z04",
      zagonetka: "Vrećica vitaminskog praška ima masu 2,2 g, a na njoj piše da sadrži 3,3 mg vitamina B<sub>1</sub>. Marko podijeli 3,3 s 2,2 i dobije 1,5 – dakle 150 % vitamina?! Gdje je zapelo?",
      nagadanje: [
        "Zaboravio je pomnožiti sa 100.",
        "Dijelio je miligrame gramima – jedinice nisu iste.",
        "Na vrećici je greška."
      ],
      zasto: "Marko je dijelio miligrame gramima, kao da dijeli centimetre metrima. Prije dijeljenja obje mase moraju biti u <b>istoj jedinici</b>. Budući da je 1 g = 1000 mg, 3,3 mg je tisuću puta manje od 3,3 g, tj. 0,0033 g. Tek tada: <i>w</i>(vitamin B<sub>1</sub>) = 0,0033 g / 2,2 g = 0,0015 = 0,15 %. Kad su jedinice iste, one se pokrate, pa je maseni udio broj bez jedinice.",
      ime: [
        { pojam: "riješeni primjer: vitamin B<sub>1</sub> (str. 43)", definicija: "Zadana masa vitamina B<sub>1</sub> je 3,3 mg, a ta je masa iskazana u gramima 0,0033 g.<br><i>w</i>(vitamin B<sub>1</sub>) = <i>m</i>(vitamin B<sub>1</sub>) / <i>m</i>(ambalažna vrećica)<br><i>w</i>(vitamin B<sub>1</sub>) = 0,0033 g / 2,2 g = 0,0015 = 0,15 %" }
      ],
      provjeri: {
        pitanje: "U čaši jogurta od 500 g ima 600 mg kalcija. Koliki je maseni udio kalcija u jogurtu?",
        odgovor: "<b>Zadano:</b> <i>m</i>(kalcij) = 600 mg = 0,6 g; <i>m</i>(jogurt) = 500 g<br><b>Traži se:</b> <i>w</i>(kalcij) = ?<br><b>Izradak:</b> <i>w</i>(kalcij) = <i>m</i>(kalcij) / <i>m</i>(jogurt) = 0,6 g / 500 g = 0,0012; 0,0012 · 100 % = 0,12 %<br><b>Odgovor:</b> Maseni udio kalcija u jogurtu je 0,12 %.<br>Bez pretvorbe (600 / 500) dobio bi besmislenih 1,2 – veće od 1, što je znak da nešto ne valja."
      }
    },
    {
      id: "2.5-z05",
      zagonetka: "Kad bi se iz tvog tijela mogla izdvojiti sva voda, koliko bi je bilo? Jedna boca? Kanta? Pola tvoje mase?",
      nagadanje: [
        "Boca ili dvije – tijelo je ipak čvrsto.",
        "Oko pola mase tijela – više od dvije kante.",
        "Gotovo cijela masa tijela."
      ],
      zasto: "Tijelo je smjesa mnogih tvari, a najviše je vode – u tijelu odrasloga čovjeka prosječno 55 %. Masu vode računamo iz iste formule, samo okrenute: <i>m</i>(voda) = <i>w</i>(voda) · <i>m</i>(tijelo). Postotak najprije vratimo u decimalni broj tako da ga podijelimo sa 100 – suprotno od množenja sa 100: 55 % = 0,55. Za osobu od 40 kg to je otprilike 0,55 · 40 kg = 22 kg vode, a djeca obično imaju i nešto više, oko 60 %. Litra vode ima masu oko 1 kg, pa je to oko 22 L – više od dvije pune kante!",
      alat: { ime: "racunanje" },
      ime: [
        { pojam: "maseni udio u postotcima", definicija: "Vrijednost masenoga udjela sastojka u smjesi najčešće se iskazuje u postotcima. Dobivena vrijednost masenoga udjela sastojka množi se brojem 100 i stavlja se iza toga znak %." }
      ],
      provjeri: {
        pitanje: "Krastavac ima oko 95 % vode. Koliko je vode u krastavcu od 300 g, a koliko svih ostalih tvari zajedno?",
        odgovor: "<b>Zadano:</b> <i>m</i>(krastavac) = 300 g; <i>w</i>(voda) = 95 % = 0,95<br><b>Traži se:</b> <i>m</i>(voda) = ?<br><b>Formula:</b> <i>w</i>(voda) = <i>m</i>(voda) / <i>m</i>(krastavac), pa je <i>m</i>(voda) = <i>w</i>(voda) · <i>m</i>(krastavac)<br><b>Uvrštavanje:</b> <i>m</i>(voda) = 0,95 · 300 g = 285 g<br><b>Odgovor:</b> U krastavcu je 285 g vode, a svih ostalih tvari samo 300 g − 285 g = 15 g (to je 5 %).<br>Pazi: 95 % uvrštavaš kao 0,95, a ne kao 95 – inače bi dobio 28 500 g vode u krastavcu od 300 g!"
      }
    },
    {
      id: "2.5-z06",
      zagonetka: "Na boci alkohola za dezinfekciju ruku piše „70 % vol.“ Na vrećici šećera ili soli nikad nećeš vidjeti „vol.“. Što znači taj „vol.“ i zašto ga ima baš na tekućinama?",
      nagadanje: [
        "„vol.“ znači da je tekućina jaka.",
        "Udio je izračunan iz volumena, a ne iz mase.",
        "„vol.“ je kratica za volumen boce."
      ],
      zasto: "Tekućine i plinove lakše je odmjeriti po volumenu – menzurom, mjericom ili bocom – nego vagati. Zato se za njih sastav najčešće iskazuje <b>volumnim udjelom</b>, kojemu je oznaka grčko slovo <i>φ</i> („fi“): volumen sastojka dijelimo volumenom cijele smjese. „70 % vol.“ znači <i>φ</i>(alkohol) = 0,70 – u svakih 100 mL tekućine iz boce ima 70 mL alkohola. Isto vrijedi za zrak: volumni udio kisika u zraku je 21 %, pa je u svakih 100 L zraka 21 L kisika.",
      crtez: {
        okvir: "kutija",
        cestice: [
          { atomi: ["N", "N"], broj: 15, raspored: "plin" },
          { atomi: ["O", "O"], broj: 4, raspored: "plin" }
        ],
        natpis: "Pojednostavljeni model zraka: od 19 čestica 4 su kisik (crveno), a 15 dušik (plavo) – oko 21 % kisika."
      },
      ime: [
        { pojam: "volumni udio – za koje smjese", definicija: "Ova vrijednost iskazivanja sastava smjese upotrebljava se najčešće za smjese koje su u tekućem ili plinovitom agregacijskom stanju." },
        { pojam: "volumni udio sastojka", definicija: "<b>Volumni udio sastojka</b> u smjesi jednak je količniku volumena sastojka i volumena smjese. Oznaka za volumni udio sastojka u smjesi malo je grčko slovo “fi”: <i>φ</i>.<br><i>φ</i>(sastojak; smjesa) = <i>V</i>(sastojak) / <i>V</i>(smjesa)" }
      ],
      provjeri: {
        pitanje: "U sobi je 50 m³ zraka. Koliko je u njoj kisika ako je volumni udio kisika u zraku 21 %?",
        odgovor: "<b>Zadano:</b> <i>V</i>(zrak) = 50 m³; <i>φ</i>(kisik) = 21 % = 0,21<br><b>Traži se:</b> <i>V</i>(kisik) = ?<br><b>Izradak:</b> <i>V</i>(kisik) = <i>φ</i>(kisik) · <i>V</i>(zrak) = 0,21 · 50 m³ = 10,5 m³<br><b>Odgovor:</b> U sobi je 10,5 m³ kisika. (Ostatak je najvećim dijelom dušik.)"
      }
    },
    {
      id: "2.5-z07",
      zagonetka: "U menzuru uliješ 50 mL vode, a zatim 50 mL alkohola i promiješaš. Menzura ne pokazuje 100 mL, nego tek oko 96 mL! Kamo je nestao dio volumena?",
      nagadanje: [
        "Dio alkohola je odmah ishlapio.",
        "Čestice jednog sastojka uvukle su se među čestice drugoga.",
        "Menzura krivo mjeri."
      ],
      zasto: "Ništa nije nestalo: masa smjese točno je zbroj masa vode i alkohola. Promijenio se samo prostor koji čestice zauzimaju. Čestice vode i alkohola različite su veličine i oblika i jako se privlače, pa se pri miješanju dio čestica jednog sastojka smjesti u prostor između čestica drugoga. Slično je kad litru graška pomiješaš s litrom griza: zrnca griza upadnu u šupljine među zrnima graška, pa je ukupno manje od 2 L. Zato se volumeni pri miješanju nekih tekućina ne zbrajaju točno – a mase se uvijek zbrajaju.",
      ime: [
        { pojam: "Za znatiželjne (str. 43)", definicija: "Dobro je znati da je prilikom stvaranja nekih tekućih smjesa ukupni volumen smjese manji od zbroja volumena pojedinih sastojaka. To se zbiva zbog ulaska čestica jednoga sastojka u prostor između čestica drugoga sastojka smjese." }
      ],
      provjeri: {
        pitanje: "U 7. zadatku iz udžbenika (6 L vode i 0,5 L koncentrata soka) volumen soka računa se ipak kao zbroj: 6 L + 0,5 L = 6,5 L. Smije li se to?",
        odgovor: "Smije. Koncentrat soka je i sam većinom voda, pa se volumen pri miješanju s vodom gotovo ne mijenja. I kod vode i alkohola razlika je samo nekoliko posto. Zato u školskim zadacima volumene sastojaka zbrajamo, osim ako je volumen smjese zadan. Ali pazi: volumni udio računaš volumenom <b>cijele smjese</b> (6,5 L), a ne volumenom vode (6 L)."
      }
    }
  ],

  objasni: [
    { pitanje: "Po čemu se razlikuju kvalitativan i kvantitativan opis smjese?", odgovor: "Kvalitativan opis kaže samo <b>od čega</b> je smjesa (npr. povrće, voće, voda). Kvantitativan opis kaže i <b>koliko</b> je čega u smjesi (npr. 40 % lisnatoga povrća, 50 % voća, 10 % ostalog). Smjesa može imati sastojke u bilo kojem omjeru, pa tek kvantitativan opis točno određuje smjesu." },
    { pitanje: "Zašto je maseni udio sastojka uvijek manji od 1?", odgovor: "Masa smjese zbroj je masa svih sastojaka, pa je masa jednog sastojka uvijek manja od mase smjese. Manji broj podijeljen većim daje broj manji od 1. Zbroj masenih udjela svih sastojaka je točno 1, odnosno 100 %." },
    { pitanje: "Zašto pri računanju masenog udjela dijelimo masom smjese, a ne masom drugog sastojka?", odgovor: "Maseni udio kaže koliki je dio <b>cijele smjese</b> neki sastojak. Cjelinu čine svi sastojci zajedno, pa i onaj čiji udio računamo. Za 20 g šećera u 80 g vode: <i>w</i> = 20 g / 100 g = 20 %, a ne 20 g / 80 g = 25 %." },
    { pitanje: "Zašto miligrame moramo pretvoriti u grame prije dijeljenja?", odgovor: "Obje mase moraju biti u istoj jedinici, inače rezultat ispadne tisuću puta prevelik. 3,3 mg = 0,0033 g, pa je 0,0033 g / 2,2 g = 0,0015 = 0,15 %, a ne 1,5. Kad su jedinice iste, one se pokrate i maseni udio je broj bez jedinice." },
    { pitanje: "Kako iz masenog udjela i mase smjese izračunati masu sastojka?", odgovor: "Formulu okrenemo: <i>m</i>(sastojak) = <i>w</i>(sastojak) · <i>m</i>(smjesa). Postotak prije toga podijelimo sa 100 (55 % = 0,55). Npr. 0,55 · 82 kg = 45,1 kg vode u tijelu čovjeka." },
    { pitanje: "Zašto se za tekućine i plinove češće koristi volumni udio?", odgovor: "Tekućine i plinove lakše je izmjeriti po volumenu nego vagati. Volumni udio <i>φ</i> = <i>V</i>(sastojak) / <i>V</i>(smjesa); npr. „40 % vol.“ znači 40 mL sastojka u 100 mL smjese, a u zraku je 21 % kisika po volumenu." },
    { pitanje: "Zašto 50 mL vode i 50 mL alkohola ne daju 100 mL smjese?", odgovor: "Čestice jednog sastojka uđu u prostor između čestica drugoga, pa smjesa zauzme manje mjesta – oko 96 mL. Ništa nije nestalo: masa smjese jednaka je zbroju masa sastojaka. Mase se uvijek zbrajaju, a volumeni nekih tekućina ne." }
  ],

  morasZnati: [
    "<b>Kvalitativan opis</b> smjese kaže od kojih je sastojaka smjesa. <b>Kvantitativan opis</b> kaže i koliko čega ima u smjesi.",
    "<b>Maseni udio</b> sastojka: <i>w</i>(sastojak; smjesa) = <i>m</i>(sastojak) / <i>m</i>(smjesa). U nazivniku je masa <b>cijele smjese</b> (svih sastojaka zajedno), a ne masa drugog sastojka.",
    "Maseni udio sastojka <b>uvijek je manji od jedan</b>, jer je masa svakoga sastojka manja od mase smjese. Zbroj udjela svih sastojaka je 1 (100 %).",
    "<b>Postotci:</b> maseni udio pomnožimo sa 100 i dodamo znak % (0,0015 = 0,15 %). Obrnuto, postotak podijelimo sa 100 (55 % = 0,55) prije uvrštavanja u formulu.",
    "<b>Masa sastojka:</b> <i>m</i>(sastojak) = <i>w</i> · <i>m</i>(smjesa). <b>Masa smjese:</b> <i>m</i>(smjesa) = <i>m</i>(sastojak) / <i>w</i>.",
    "<b>Iste jedinice</b> prije dijeljenja: 1 g = 1000 mg, 1 kg = 1000 g, 1 t = 1000 kg. Primjer: 3,3 mg vitamina B<sub>1</sub> = 0,0033 g; 0,0033 g / 2,2 g = 0,0015 = 0,15 %.",
    "<b>Volumni udio</b> sastojka: <i>φ</i>(sastojak; smjesa) = <i>V</i>(sastojak) / <i>V</i>(smjesa); oznaka je malo grčko slovo „fi“. Koristi se najčešće za smjese u <b>tekućem ili plinovitom</b> stanju (npr. „% vol.“ na boci, 21 % kisika u zraku).",
    "<b>Za znatiželjne:</b> pri miješanju nekih tekućina (voda i alkohol) volumen smjese manji je od zbroja volumena sastojaka, jer čestice jednog sastojka ulaze u prostor između čestica drugoga. Mase se uvijek zbrajaju."
  ],

  udzbenik: [
    {
      broj: 1,
      pitanje: "U tijelu odrasloga čovjeka prosječno ima 55 % vode. Ako čovjek ima masu 82 kg, kolika je masa vode u njegovu tijelu?",
      racun: {
        zadano: ["<i>m</i>(čovjek) = 82 kg", "<i>w</i>(voda) = 55 % = 0,55"],
        traziSe: "<i>m</i>(voda) = ?",
        izradak: [
          "<i>w</i>(voda) = <i>m</i>(voda) / <i>m</i>(čovjek)",
          "<i>m</i>(voda) = <i>w</i>(voda) · <i>m</i>(čovjek)",
          "<i>m</i>(voda) = 0,55 · 82 kg",
          "<i>m</i>(voda) = 45,1 kg"
        ],
        odgovor: "U tijelu čovjeka mase 82 kg ima 45,1 kg vode."
      }
    },
    {
      broj: 2,
      pitanje: "Tijelo meduze imena <i>Morska pluća</i> (<i>Rhizostoma pulmo</i>) ima u svojem sastavu 98 % vode. Izračunajte masu čvrstih tvari u tijelu meduze koja ima masu 7 kg.",
      racun: {
        zadano: ["<i>m</i>(meduza) = 7 kg", "<i>w</i>(voda) = 98 %"],
        traziSe: "<i>m</i>(čvrste tvari) = ?",
        izradak: [
          "Sve što nije voda su čvrste tvari: <i>w</i>(čvrste tvari) = 100 % − 98 % = 2 % = 0,02",
          "<i>w</i>(čvrste tvari) = <i>m</i>(čvrste tvari) / <i>m</i>(meduza)",
          "<i>m</i>(čvrste tvari) = <i>w</i>(čvrste tvari) · <i>m</i>(meduza)",
          "<i>m</i>(čvrste tvari) = 0,02 · 7 kg = 0,14 kg",
          "Provjera drugim putem: <i>m</i>(voda) = 0,98 · 7 kg = 6,86 kg; 7 kg − 6,86 kg = 0,14 kg"
        ],
        odgovor: "U tijelu meduze mase 7 kg ima 0,14 kg (140 g) čvrstih tvari."
      }
    },
    {
      broj: 3,
      pitanje: "Zrno suhoga kukuruza sadrži 12 % vode. Kolika je masa vode u 14 tona kukuruznoga zrnja?",
      racun: {
        zadano: ["<i>m</i>(kukuruz) = 14 t", "<i>w</i>(voda) = 12 % = 0,12"],
        traziSe: "<i>m</i>(voda) = ?",
        izradak: [
          "<i>w</i>(voda) = <i>m</i>(voda) / <i>m</i>(kukuruz)",
          "<i>m</i>(voda) = <i>w</i>(voda) · <i>m</i>(kukuruz)",
          "<i>m</i>(voda) = 0,12 · 14 t",
          "<i>m</i>(voda) = 1,68 t (to je 1680 kg)"
        ],
        odgovor: "U 14 t kukuruznoga zrnja ima 1,68 t vode."
      }
    },
    {
      broj: 4,
      pitanje: "U jednom kilogramu mineralne vode ima 3600 mg čvrstih tvari. Koliki je maseni udio čvrstih tvari u mineralnoj vodi?",
      racun: {
        zadano: ["<i>m</i>(mineralna voda) = 1 kg = 1000 g", "<i>m</i>(čvrste tvari) = 3600 mg = 3,6 g"],
        traziSe: "<i>w</i>(čvrste tvari) = ?",
        izradak: [
          "Obje mase pretvorimo u grame: 1 kg = 1000 g; 3600 mg = 3,6 g (jer je 1 g = 1000 mg)",
          "<i>w</i>(čvrste tvari) = <i>m</i>(čvrste tvari) / <i>m</i>(mineralna voda)",
          "<i>w</i>(čvrste tvari) = 3,6 g / 1000 g = 0,0036",
          "0,0036 · 100 % = 0,36 %"
        ],
        odgovor: "Maseni udio čvrstih tvari u mineralnoj vodi je 0,0036, odnosno 0,36 %."
      }
    },
    {
      broj: 5,
      pitanje: "Maseni udio glukoze u otopini za infuziju iznosi 5 %. Izračunajte masu glukoze koju bolesnik dobije s 475 g infuzije.",
      racun: {
        zadano: ["<i>m</i>(infuzija) = 475 g", "<i>w</i>(glukoza) = 5 % = 0,05"],
        traziSe: "<i>m</i>(glukoza) = ?",
        izradak: [
          "<i>w</i>(glukoza) = <i>m</i>(glukoza) / <i>m</i>(infuzija)",
          "<i>m</i>(glukoza) = <i>w</i>(glukoza) · <i>m</i>(infuzija)",
          "<i>m</i>(glukoza) = 0,05 · 475 g",
          "<i>m</i>(glukoza) = 23,75 g"
        ],
        odgovor: "S 475 g infuzije bolesnik dobije 23,75 g glukoze."
      }
    },
    {
      broj: 6,
      pitanje: "Izračunajte volumen zraka u kojem se nalazi 8 L kisika ako je volumni udio kisika u zraku 21 %.",
      racun: {
        zadano: ["<i>V</i>(kisik) = 8 L", "<i>φ</i>(kisik) = 21 % = 0,21"],
        traziSe: "<i>V</i>(zrak) = ?",
        izradak: [
          "<i>φ</i>(kisik) = <i>V</i>(kisik) / <i>V</i>(zrak)",
          "<i>V</i>(zrak) = <i>V</i>(kisik) / <i>φ</i>(kisik)",
          "<i>V</i>(zrak) = 8 L / 0,21",
          "<i>V</i>(zrak) = 38,095… L ≈ 38,1 L",
          "Provjera: 0,21 · 38,1 L ≈ 8 L"
        ],
        odgovor: "8 L kisika nalazi se u približno 38,1 L zraka."
      }
    },
    {
      broj: 7,
      pitanje: "Za pripremanje osvježavajućega voćnog soka potrebno je 6 L vode i 0,5 L koncentrata soka. Izračunajte volumni udio koncentrata u razrijeđenom soku.",
      racun: {
        zadano: ["<i>V</i>(voda) = 6 L", "<i>V</i>(koncentrat) = 0,5 L"],
        traziSe: "<i>φ</i>(koncentrat; sok) = ?",
        izradak: [
          "Volumen soka: <i>V</i>(sok) = 6 L + 0,5 L = 6,5 L (volumene zbrajamo, kako zadatak i očekuje – koncentrat je i sam većinom voda, pa se volumen pri miješanju gotovo ne mijenja)",
          "<i>φ</i>(koncentrat; sok) = <i>V</i>(koncentrat) / <i>V</i>(sok)",
          "<i>φ</i>(koncentrat; sok) = 0,5 L / 6,5 L = 0,0769… ≈ 0,0769",
          "0,0769 · 100 % = 7,69 %",
          "Pazi: dijeli se volumenom cijelog soka (6,5 L), a ne volumenom vode (6 L) – to bi dalo krivih 8,33 %."
        ],
        odgovor: "Volumni udio koncentrata u razrijeđenom soku je približno 0,0769, odnosno 7,69 %."
      }
    }
  ],

  pokus: {
    naslov: "Smoothie na vagi",
    pribor: ["digitalna kuhinjska vaga", "blender (stolni ili štapni) s visokom posudom", "voće, npr. banana i šaka jagoda ili malina", "šaka špinata ili nekoliko listova zelene salate", "voda (ili mlijeko)", "nož i daska", "papir, olovka i kalkulator"],
    koraci: [
      "Uz odraslu osobu operi voće i povrće i nareži ih na komadiće (nož je oštar).",
      "Stavi praznu posudu blendera na vagu i pritisni tipku za nulu („tara“), da vaga pokazuje 0 g. Ako vaga nema tu tipku, izvaži praznu posudu i zapiši njezinu masu.",
      "Dodavaj sastojke jedan po jedan. Nakon svakog zapiši koliko je vaga porasla – to je masa tog sastojka: <i>m</i>(voće), <i>m</i>(povrće), <i>m</i>(voda). Možeš složiti i recept „Zeleni boooom“ iz udžbenika (str. 41).",
      "Zbroji mase sastojaka – to je masa smjese. Prije miješanja pogledaj i ukupni broj na vagi.",
      "Odrasla osoba neka uključi blender i izmiješa smoothie. Vrati posudu na vagu: koliko je sada?",
      "Izračunaj maseni udio svakog sastojka: <i>w</i> = <i>m</i>(sastojak) / <i>m</i>(smoothie), pa ga pomnoži sa 100 %. Zbroji sve postotke."
    ],
    opazanje: "Npr. 150 g banane + 100 g jagoda = 250 g voća, uz 50 g špinata i 200 g vode, daje 500 g smoothieja. Tada je <i>w</i>(voće) = 250 g / 500 g = 0,5 = 50 %, <i>w</i>(špinat) = 10 %, <i>w</i>(voda) = 40 %, a zbroj je točno 100 %. Nakon miješanja vaga pokazuje istu masu (ili gram-dva manje, ako je dio ostao na nožu blendera).",
    zasto: "Smoothie je smjesa: blender sastojke samo usitni i izmiješa, čestice ostaju iste i nijedna ne nestaje – zato se mase sastojaka zbrajaju u masu smjese. Maseni udio kaže koliki je dio te cjeline svaki sastojak, pa zbroj udjela svih sastojaka mora biti 100 %. Ako ti je zbroj ispao različit od 100 %, provjeri jesi li dijelio masom <b>cijele smjese</b> i jesu li sve mase u gramima.",
    odrasla: true
  },

  kviz: [
    {
      id: "2.5-q01", vrsta: "razumijevanje",
      pitanje: "U 180 g vode otopiš 20 g šećera. Koliki je maseni udio šećera u otopini?",
      opcije: [
        { tekst: "10 %", tocno: true, objasnjenje: "Točno. Masa otopine je 20 g + 180 g = 200 g, pa je <i>w</i>(šećer) = 20 g / 200 g = 0,1 = 10 %." },
        { tekst: "11,1 %", objasnjenje: "To je 20 g / 180 g – masa šećera podijeljena masom <b>vode</b>. Dijeliti treba masom cijele smjese, 200 g." },
        { tekst: "20 %", objasnjenje: "20 je masa šećera u gramima, a ne postotak. Udio je dio cijele smjese: 20 g od 200 g je 10 %." },
        { tekst: "0,1 %", objasnjenje: "0,1 je maseni udio kao decimalni broj. Postotak se dobije množenjem sa 100: 0,1 = 10 %." }
      ]
    },
    {
      id: "2.5-q02", vrsta: "razumijevanje",
      pitanje: "Učenik je izračunao da je maseni udio šećera u limunadi 1,2. Što zaključuješ?",
      opcije: [
        { tekst: "Pogriješio je – maseni udio sastojka uvijek je manji od 1.", tocno: true, objasnjenje: "Točno. Masa sastojka manja je od mase cijele smjese, pa je udio manji od 1. Vjerojatno je dijelio obrnuto ili masom drugog sastojka." },
        { tekst: "Limunada je jako slatka.", objasnjenje: "Ni najslađa limunada ne može imati više šećera nego što je teška cijela limunada. A upravo bi to značio <i>w</i> = 1,2." },
        { tekst: "To je 1,2 % šećera.", objasnjenje: "Iz 1,2 množenjem sa 100 dobije se 120 % – a to je nemoguće. Udio sastojka manji je od 1, tj. od 100 %." },
        { tekst: "Izračunao je dobro – rezultat samo treba zaokružiti na 1.", objasnjenje: "Ni 1 nije moguće: <i>w</i> = 1 značilo bi da je cijela limunada šećer, bez vode. Rezultat veći od 1 nije stvar zaokruživanja nego znak greške u računu." }
      ]
    },
    {
      id: "2.5-q03", vrsta: "razumijevanje",
      pitanje: "Tableta ima masu 2 g, a u njoj je 500 mg vitamina C. Koliki je maseni udio vitamina C u tableti?",
      opcije: [
        { tekst: "25 %", tocno: true, objasnjenje: "Točno. 500 mg = 0,5 g, pa je <i>w</i> = 0,5 g / 2 g = 0,25 = 25 %." },
        { tekst: "25 000 %", objasnjenje: "Miligrami nisu pretvoreni u grame: 500 / 2 = 250, a 250 · 100 % = 25 000 %. Udio veći od 100 % uvijek je znak greške – ovdje je rezultat tisuću puta prevelik." },
        { tekst: "400 %", objasnjenje: "Dijeljeno je obrnuto: 2 g / 0,5 g = 4, a 4 · 100 % = 400 %. Masa sastojka ide u brojnik, a masa smjese u nazivnik – zato udio ne može biti veći od 100 %." },
        { tekst: "0,25 %", objasnjenje: "0,25 je točan udio kao decimalni broj, ali nije pomnožen sa 100. U postotcima je 25 %." }
      ]
    },
    {
      id: "2.5-q04", vrsta: "razumijevanje",
      pitanje: "U 300 g jogurta ima 4 % mliječne masti. Koliko je to grama masti?",
      opcije: [
        { tekst: "12 g", tocno: true, objasnjenje: "Točno. <i>m</i>(mast) = <i>w</i> · <i>m</i>(jogurt) = 0,04 · 300 g = 12 g." },
        { tekst: "75 g", objasnjenje: "To je 300 / 4 – kao da je 4 % četvrtina. Četvrtina je 25 %, a 4 % je 4 dijela od 100: <i>m</i>(mast) = 0,04 · 300 g = 12 g." },
        { tekst: "1200 g", objasnjenje: "Postotak nije pretvoren u decimalni broj (4 % = 0,04). Masti ne može biti više od cijelog jogurta." },
        { tekst: "4 g", objasnjenje: "4 % nije 4 g. Tek u 100 g jogurta bilo bi 4 g masti, a ovdje ga je 300 g." }
      ]
    },
    {
      id: "2.5-q05", vrsta: "razumijevanje",
      pitanje: "Smoothie od 500 g ima 50 % voća. Ako mu dodaš još 100 g vode, što se dogodi s masenim udjelom voća?",
      opcije: [
        { tekst: "Smanji se – voća je i dalje 250 g, a smjesa je teža (600 g).", tocno: true, objasnjenje: "Točno. <i>w</i>(voće) = 250 g / 600 g ≈ 0,42 = 42 %. Masa voća se ne mijenja, a masa cijele smjese raste." },
        { tekst: "Ostane 50 %, jer voće nismo dirali.", objasnjenje: "Masa voća jest ista, ali udio ovisi i o masi cijele smjese, a ona je porasla." },
        { tekst: "Poveća se, jer je smoothieja više.", objasnjenje: "Više je smoothieja, ali ne i voća – voće je sada manji dio veće smjese." }
      ]
    },
    {
      id: "2.5-q06", vrsta: "razumijevanje",
      pitanje: "Pomiješamo 50 mL vode i 50 mL alkohola i dobijemo oko 96 mL smjese. Zašto ne 100 mL?",
      opcije: [
        { tekst: "Čestice jednog sastojka uđu u prostor između čestica drugoga.", tocno: true, objasnjenje: "Točno. Tako to objašnjava i udžbenik („Za znatiželjne“). Masa se pritom ne mijenja." },
        { tekst: "Dio alkohola odmah ishlapi.", objasnjenje: "Da je alkohol ishlapio, smjesa bi bila i lakša. A masa smjese točno je zbroj masa vode i alkohola." },
        { tekst: "Čestice se pri miješanju smanje.", objasnjenje: "Čestice ostaju iste. Samo se gušće slože – dio čestica jednog sastojka smjesti se među čestice drugoga." },
        { tekst: "Dio vode i alkohola se pri miješanju uništi.", objasnjenje: "Ništa ne nestaje: masa smjese jednaka je zbroju masa sastojaka. Mijenja se samo prostor koji čestice zauzimaju." }
      ]
    },
    {
      id: "2.5-q07", vrsta: "razumijevanje",
      pitanje: "Na boci alkohola za dezinfekciju piše „70 % vol.“. Što to znači?",
      opcije: [
        { tekst: "U 100 mL tekućine iz boce ima 70 mL alkohola.", tocno: true, objasnjenje: "Točno. To je volumni udio: <i>φ</i>(alkohol) = 0,70 – volumen alkohola podijeljen volumenom cijele smjese." },
        { tekst: "U 100 g tekućine ima 70 g alkohola.", objasnjenje: "„vol.“ znači volumen, a ne masu. Grami bi bili maseni udio, a on se za ovu smjesu razlikuje od volumnog." },
        { tekst: "Na 100 mL vode dolazi 70 mL alkohola.", objasnjenje: "Volumen alkohola dijeli se volumenom <b>cijele smjese</b>, a ne volumenom vode." },
        { tekst: "Boca ima volumen 70 mL.", objasnjenje: "Postotak nije volumen boce, nego dio volumena smjese koji otpada na alkohol." }
      ]
    },
    {
      id: "2.5-q08", vrsta: "razumijevanje",
      pitanje: "Volumni udio kisika u zraku je 21 %. Koliko je kisika u 50 L zraka?",
      opcije: [
        { tekst: "10,5 L", tocno: true, objasnjenje: "Točno. <i>V</i>(kisik) = <i>φ</i> · <i>V</i>(zrak) = 0,21 · 50 L = 10,5 L." },
        { tekst: "238 L", objasnjenje: "To je 50 / 0,21 – a kisika ne može biti više nego zraka. Ovdje je zadan volumen zraka, pa se množi." },
        { tekst: "1050 L", objasnjenje: "Postotak nije pretvoren u decimalni broj: 21 % = 0,21, a ne 21." },
        { tekst: "29 L", objasnjenje: "To je 50 − 21. Udio se ne oduzima nego množi s volumenom smjese." }
      ]
    },
    {
      id: "2.5-q09", vrsta: "razumijevanje",
      pitanje: "Sok se radi od 1 L koncentrata i 4 L vode. Koliki je volumni udio koncentrata u soku?",
      opcije: [
        { tekst: "20 %", tocno: true, objasnjenje: "Točno. <i>V</i>(sok) = 1 L + 4 L = 5 L, pa je <i>φ</i> = 1 L / 5 L = 0,2 = 20 %." },
        { tekst: "25 %", objasnjenje: "To je 1 L / 4 L – volumen koncentrata podijeljen volumenom vode. Dijeli se volumenom cijelog soka, 5 L." },
        { tekst: "80 %", objasnjenje: "80 % je volumni udio <b>vode</b> u soku (4 L od 5 L), a ne koncentrata." },
        { tekst: "0,2 %", objasnjenje: "0,2 je točan volumni udio kao decimalni broj, ali nije pomnožen sa 100: 0,2 · 100 % = 20 %." }
      ]
    },
    {
      id: "2.5-q10", vrsta: "razumijevanje",
      pitanje: "Koja se veličina pri miješanju tvari <b>uvijek</b> zbraja – masa ili volumen?",
      opcije: [
        { tekst: "Masa – masa smjese uvijek je zbroj masa sastojaka.", tocno: true, objasnjenje: "Točno. Čestice ne nestaju, pa se mase zbrajaju. Volumen smjese nekih tekućina (voda i alkohol) manji je od zbroja volumena." },
        { tekst: "Volumen – litre se uvijek zbrajaju.", objasnjenje: "Ne uvijek: 50 mL vode i 50 mL alkohola daju samo oko 96 mL, jer čestice jednog sastojka uđu u prostor između čestica drugoga." },
        { tekst: "Obje se uvijek zbrajaju.", objasnjenje: "Masa da, ali volumen ne uvijek – vidi primjer vode i alkohola." },
        { tekst: "Nijedna.", objasnjenje: "Masa se uvijek zbraja: čestice pri miješanju ne nestaju i ne nastaju nove." }
      ]
    },
    {
      id: "2.5-q11", vrsta: "pojam",
      pitanje: "Koji je opis smjese <b>kvantitativan</b>?",
      opcije: [
        { tekst: "Smoothie ima 40 % lisnatoga povrća, 50 % voća i 10 % ostalih sastojaka.", tocno: true, objasnjenje: "Točno. Kvantitativan opis kaže koliko čega ima u smjesi." },
        { tekst: "Smoothie sadrži povrće, voće, sjemenke, biljno ulje i vodu.", objasnjenje: "To je kvalitativan opis – kaže samo koji su sastojci, ali ne i koliko ih ima." },
        { tekst: "Smoothie je gust i zelen.", objasnjenje: "To je opis izgleda, a ne sastava smjese." },
        { tekst: "Smoothie ima puno voća i malo povrća.", objasnjenje: "„Puno“ i „malo“ ne kažu točno koliko je čega. Kvantitativan opis navodi količine – mase ili postotke." }
      ]
    },
    {
      id: "2.5-q12", vrsta: "pojam",
      pitanje: "Koja je oznaka za maseni udio, a koja za volumni udio?",
      opcije: [
        { tekst: "maseni udio <i>w</i>, volumni udio <i>φ</i>", tocno: true, objasnjenje: "Točno. Iza oznake se u zagradi navodi sastojak (i smjesa), npr. <i>w</i>(voda), <i>φ</i>(kisik; zrak)." },
        { tekst: "maseni udio <i>m</i>, volumni udio <i>V</i>", objasnjenje: "<i>m</i> je oznaka za masu, a <i>V</i> za volumen. Udjeli se računaju iz njih, ali imaju svoje oznake: <i>w</i> i <i>φ</i>." },
        { tekst: "maseni udio <i>φ</i>, volumni udio <i>w</i>", objasnjenje: "Obrnuto: <i>w</i> je maseni, a <i>φ</i> („fi“) volumni udio." },
        { tekst: "maseni udio %, volumni udio vol.", objasnjenje: "% i „vol.“ pišu se uz vrijednosti, ali oznake veličina su <i>w</i> i <i>φ</i>." }
      ]
    },
    {
      id: "2.5-q13", vrsta: "pojam",
      pitanje: "Kako se dobiva maseni udio u postotcima?",
      opcije: [
        { tekst: "Maseni udio pomnožimo brojem 100 i iza toga stavimo znak %.", tocno: true, objasnjenje: "Točno, npr. 0,0015 = 0,15 %." },
        { tekst: "Maseni udio podijelimo sa 100.", objasnjenje: "Dijeljenjem sa 100 ide obrnuto – iz postotka natrag u decimalni broj (55 % = 0,55)." },
        { tekst: "Masu sastojka pomnožimo sa 100.", objasnjenje: "Masa sastojka najprije se mora podijeliti masom smjese. Tek taj udio množi se sa 100." },
        { tekst: "Samo dopišemo znak %.", objasnjenje: "Tada bi 0,5 postalo „0,5 %“, a točno je 50 %. Treba pomnožiti sa 100." }
      ]
    },
    {
      id: "2.5-q14", vrsta: "pojam",
      pitanje: "Za smjese u kojem se agregacijskom stanju najčešće upotrebljava volumni udio?",
      opcije: [
        { tekst: "u tekućem ili plinovitom", tocno: true, objasnjenje: "Točno. Tekućine i plinove lakše je odmjeriti po volumenu (npr. „% vol.“ na boci, 21 % kisika u zraku)." },
        { tekst: "samo u čvrstom", objasnjenje: "Za čvrste smjese (npr. smjesu praškova) obično se koristi maseni udio – lakše ih je vagati." },
        { tekst: "samo u plinovitom", objasnjenje: "I za tekuće smjese – na bocama piše „% vol.“." },
        { tekst: "u svim stanjima jednako", objasnjenje: "Udžbenik kaže da se volumni udio najčešće upotrebljava za tekuće i plinovite smjese." }
      ]
    },
    {
      id: "2.5-q15", vrsta: "pojam",
      pitanje: "Koja rečenica točno opisuje <b>maseni udio</b> sastojka u smjesi?",
      opcije: [
        { tekst: "Maseni udio sastojka u smjesi izražava se omjerom mase tog sastojka i mase drugoga sastojka u smjesi.", objasnjenje: "To je poznata zamka: u nazivniku mora biti masa <b>cijele smjese</b>, a ne masa drugog sastojka (npr. vode)." },
        { tekst: "Maseni udio sastojka u smjesi izražava se omjerom mase tog sastojka i mase smjese.", tocno: true, objasnjenje: "Točno. Dio cijele smjese koji čini sastojak dobije se kad masu sastojka podijelimo masom smjese." },
        { tekst: "Maseni udio sastojka u smjesi izražava se zbrojem mase tog sastojka i mase smjese.", objasnjenje: "Udio je omjer, dakle dijeljenje, a ne zbroj. Zbrajanjem bi dobili broj veći od mase smjese." },
        { tekst: "Maseni udio sastojka u smjesi izražava se omjerom volumena tog sastojka i volumena smjese.", objasnjenje: "To je definicija <b>volumnog</b> udjela (<i>φ</i>). Maseni udio računa se iz masa." }
      ]
    },
    {
      id: "2.5-q16", vrsta: "pojam",
      pitanje: "Koja je formula za <b>maseni udio</b> sastojka u smjesi?",
      opcije: [
        { tekst: "<i>w</i>(sastojak; smjesa) = <i>m</i>(smjesa) / <i>m</i>(sastojak)", objasnjenje: "Obrnuto je: masa smjese u brojniku dala bi broj veći od 1, a maseni udio je uvijek manji od 1." },
        { tekst: "<i>w</i>(sastojak; smjesa) = <i>V</i>(sastojak) / <i>V</i>(smjesa)", objasnjenje: "To je formula za volumni udio, a on se označava s <i>φ</i>, ne s <i>w</i>." },
        { tekst: "<i>w</i>(sastojak; smjesa) = <i>m</i>(sastojak) / <i>m</i>(smjesa)", tocno: true, objasnjenje: "Točno. Masa sastojka u brojniku, masa cijele smjese u nazivniku." },
        { tekst: "<i>w</i>(sastojak; smjesa) = <i>m</i>(sastojak) / <i>m</i>(otapalo)", objasnjenje: "Dijeli se masom cijele smjese, a ne samo masom otapala (to je česta greška)." }
      ]
    },
    {
      id: "2.5-q17", vrsta: "pojam",
      pitanje: "Koji je opis smjese <b>kvalitativan</b>?",
      opcije: [
        { tekst: "Smoothie sadrži 40 % lisnatoga povrća, 50 % voća i 10 % ostalih sastojaka.", objasnjenje: "To je kvantitativan opis, jer kaže koliko čega ima u smjesi." },
        { tekst: "Smoothie je smjesa povrća, voća, sjemenki, biljnog ulja i vode.", tocno: true, objasnjenje: "Točno. Kvalitativan opis navodi samo sastojke koji čine smjesu, bez količina." },
        { tekst: "Smoothie sadrži 150 g banane, 100 g jagoda i 50 g špinata.", objasnjenje: "Navedene su mase, dakle količine sastojaka. To je kvantitativan opis." },
        { tekst: "Smoothie ima ugodan okus i miris, a hladan je kao led.", objasnjenje: "To je opis okusa, mirisa i temperature, a ne sastava smjese; kvalitativan opis navodi sastojke." }
      ]
    },
    {
      id: "2.5-q18", vrsta: "pojam",
      pitanje: "Dovrši rečenicu: Budući da je masa svakoga sastojka manja od mase smjese, vrijednost masenoga udjela pojedinoga sastojka uvijek je …",
      opcije: [
        { tekst: "veća od jedan.", objasnjenje: "Dio ne može biti veći od cjeline, pa broj veći od 1 uvijek znači grešku u računu." },
        { tekst: "jednaka jedan.", objasnjenje: "Jednak jedan bio bi samo kad bi sastojak bio cijela smjesa, a smjesa ima barem dva sastojka." },
        { tekst: "manja od jedan.", tocno: true, objasnjenje: "Točno. Manji broj podijeljen većim daje rezultat manji od 1." },
        { tekst: "manja od nula.", objasnjenje: "Masa nikad nije negativna, pa ni maseni udio ne može biti manji od nule." }
      ]
    },
    {
      id: "2.5-q19", vrsta: "pojam",
      pitanje: "Koja je formula za <b>volumni udio</b> sastojka u smjesi?",
      opcije: [
        { tekst: "<i>φ</i>(sastojak; smjesa) = <i>V</i>(sastojak) / <i>V</i>(smjesa)", tocno: true, objasnjenje: "Točno. Volumen sastojka podijeljen volumenom cijele smjese." },
        { tekst: "<i>φ</i>(sastojak; smjesa) = <i>m</i>(sastojak) / <i>m</i>(smjesa)", objasnjenje: "To je formula za maseni udio, a on se označava s <i>w</i>." },
        { tekst: "<i>φ</i>(sastojak; smjesa) = <i>V</i>(smjesa) / <i>V</i>(sastojak)", objasnjenje: "Obrnuto je: volumen smjese u brojniku dao bi broj veći od 1." },
        { tekst: "<i>φ</i>(sastojak; smjesa) = <i>V</i>(sastojak) / <i>V</i>(otapalo)", objasnjenje: "Dijeli se volumenom cijele smjese, a ne samo volumenom otapala (npr. vode)." }
      ]
    },
    {
      id: "2.5-q20", vrsta: "pojam",
      pitanje: "Što je <b>volumni udio</b> sastojka u smjesi?",
      opcije: [
        { tekst: "Količnik volumena sastojka i volumena otapala.", objasnjenje: "Dijeli se volumenom cijele smjese, a ne samo volumenom otapala." },
        { tekst: "Količnik mase sastojka i mase smjese.", objasnjenje: "To je maseni udio (<i>w</i>), a on se računa iz masa." },
        { tekst: "Količnik volumena sastojka i volumena smjese.", tocno: true, objasnjenje: "Točno. Označava se malim grčkim slovom <i>φ</i> („fi“)." },
        { tekst: "Zbroj volumena svih sastojaka smjese.", objasnjenje: "Zbroj volumena sastojaka nije udio: udio je omjer (dijeljenje), a ne zbroj." }
      ]
    },
    {
      id: "2.5-q21", vrsta: "pojam",
      pitanje: "Koja je tvrdnja o iskazivanju sastava smjese <b>točna</b>?",
      opcije: [
        { tekst: "Vrijednost masenoga udjela najčešće se iskazuje u postotcima.", tocno: true, objasnjenje: "Točno. Dobivena se vrijednost množi brojem 100 i iza nje se stavlja znak %." },
        { tekst: "Vrijednost masenoga udjela iskazuje se u gramima.", objasnjenje: "Maseni udio je omjer dviju masa u istoj jedinici, pa se jedinica pokrati i nema je. Grami su jedinica mase." },
        { tekst: "Vrijednost masenoga udjela može biti veća od 100 %.", objasnjenje: "Ne može: sastojak je dio smjese, pa je njegov maseni udio manji od 1, odnosno od 100 %." },
        { tekst: "Vrijednost masenoga udjela iskazuje se u litrama.", objasnjenje: "Litra je jedinica volumena. Maseni udio nema jedinicu, a najčešće se piše u postotcima." }
      ]
    },
    {
      id: "2.5-q22", vrsta: "pojam",
      pitanje: "Što je istina o volumenu smjese nekih tekućina (npr. vode i alkohola)?",
      opcije: [
        { tekst: "Ukupni volumen smjese manji je od zbroja volumena pojedinih sastojaka.", tocno: true, objasnjenje: "Točno. To se zbiva zbog ulaska čestica jednoga sastojka u prostor između čestica drugoga." },
        { tekst: "Ukupni volumen smjese veći je od zbroja volumena pojedinih sastojaka.", objasnjenje: "Čestice se ne udaljavaju: dio ih ulazi u prostor među druge čestice, pa je volumen manji, ne veći." },
        { tekst: "Ukupni volumen smjese uvijek je jednak zbroju volumena pojedinih sastojaka.", objasnjenje: "Ne uvijek: 50 mL vode i 50 mL alkohola daju oko 96 mL. Uvijek se zbrajaju samo mase." },
        { tekst: "Ukupni volumen smjese manji je jer se dio sastojaka pri miješanju uništi.", objasnjenje: "Ništa se ne uništi: masa smjese jednaka je zbroju masa. Čestice samo gušće zauzmu prostor." }
      ]
    },
    {
      id: "2.5-q23", vrsta: "pojam",
      pitanje: "Koja je tvrdnja o masenom udjelu <b>netočna</b>?",
      opcije: [
        { tekst: "Iza oznake <i>w</i> u zagradi se navodi naziv ili simbol sastojka.", objasnjenje: "Ovo je točna tvrdnja, npr. <i>w</i>(voda) ili <i>w</i>(NaCl). Traži se netočna." },
        { tekst: "Maseni udio sastojka računa se kao omjer mase sastojka i mase smjese.", objasnjenje: "Ovo je točna tvrdnja i ujedno definicija masenoga udjela. Traži se netočna." },
        { tekst: "Maseni udio sastojka može biti veći od jedan ako ga ima puno u smjesi.", tocno: true, objasnjenje: "Ovo je netočna tvrdnja, pa je to traženi odgovor: masa sastojka uvijek je manja od mase smjese, pa je udio uvijek manji od jedan." },
        { tekst: "Maseni udio najčešće se iskazuje u postotcima.", objasnjenje: "Ovo je točna tvrdnja: udio se pomnoži sa 100 i doda znak %. Traži se netočna." }
      ]
    },
    {
      id: "2.5-q24", vrsta: "pojam",
      pitanje: "Što se u formuli <i>φ</i>(sastojak; smjesa) = <i>V</i>(sastojak) / <i>V</i>(smjesa) označava slovom <i>V</i>?",
      opcije: [
        { tekst: "masa", objasnjenje: "Masa se označava slovom <i>m</i>. Slovo <i>V</i> označava volumen." },
        { tekst: "gustoća", objasnjenje: "Gustoća nije u ovoj formuli. Slovo <i>V</i> označava volumen." },
        { tekst: "volumen", tocno: true, objasnjenje: "Točno. <i>V</i>(sastojak) je volumen sastojka, a <i>V</i>(smjesa) volumen cijele smjese." },
        { tekst: "volumni udio", objasnjenje: "Volumni udio označava se grčkim slovom <i>φ</i>, a <i>V</i> je volumen." }
      ]
    },
    {
      id: "2.5-q25", vrsta: "pojam",
      pitanje: "U vrećici mase 2,2 g ima 3,3 mg vitamina B<sub>1</sub>. Što treba napraviti prije računanja masenoga udjela?",
      opcije: [
        { tekst: "Masu vitamina iskazati u gramima: 3,3 mg = 0,0033 g.", tocno: true, objasnjenje: "Točno. Obje mase u omjeru moraju biti u istoj jedinici (1 g = 1000 mg)." },
        { tekst: "Masu vrećice iskazati u miligramima, ali masu vitamina ostaviti u gramima.", objasnjenje: "Vitamin je zadan u miligramima, a vrećica u gramima, pa bi to dalo pomiješane jedinice; obje moraju biti iste." },
        { tekst: "Masu vitamina pomnožiti sa 1000, jer su miligrami veći od grama.", objasnjenje: "Miligram je tisuću puta manji od grama: 1 g = 1000 mg, pa se mg dijele s 1000, a ne množe." },
        { tekst: "Zamijeniti brojnik i nazivnik, jer vitamin ima manju masu od vrećice.", objasnjenje: "Brojnik je uvijek masa sastojka, a nazivnik masa smjese. Mijenja se samo jedinica, ne redoslijed." }
      ]
    },
    {
      id: "2.5-q26", vrsta: "pojam",
      pitanje: "Koliki je maseni udio vitamina B<sub>1</sub> u vrećici mase 2,2 g koja sadrži 0,0033 g vitamina B<sub>1</sub>?",
      opcije: [
        { tekst: "0,15 %", tocno: true, objasnjenje: "Točno. 0,0033 g / 2,2 g = 0,0015, a 0,0015 · 100 % = 0,15 %." },
        { tekst: "1,5 %", objasnjenje: "Pomnoženo je sa 1000 umjesto sa 100: 0,0015 · 100 % = 0,15 %." },
        { tekst: "0,0015 %", objasnjenje: "0,0015 je udio kao decimalni broj. U postotcima ga treba pomnožiti sa 100." },
        { tekst: "150 %", objasnjenje: "Takav udio nije moguć, jer je maseni udio manji od 1 (100 %). Vjerojatno su mg i g podijeljeni bez pretvorbe." }
      ]
    }
  ],

  kartice: [
    { id: "2.5-k01", prednja: "Kvalitativan ili kvantitativan opis smjese – razlika?", straznja: "Kvalitativan kaže od kojih je sastojaka smjesa. Kvantitativan kaže i koliko čega ima u smjesi (npr. 40 % povrća, 50 % voća, 10 % ostalog)." },
    { id: "2.5-k02", prednja: "Što je maseni udio sastojka i koja mu je oznaka?", straznja: "Omjer mase tog sastojka i mase smjese. Oznaka je <i>w</i>, a iza nje se u zagradi navodi naziv ili simbol sastojka." },
    { id: "2.5-k03", prednja: "Formula za maseni udio?", straznja: "<i>w</i>(sastojak; smjesa) = <i>m</i>(sastojak) / <i>m</i>(smjesa)" },
    { id: "2.5-k04", prednja: "Zašto je maseni udio sastojka uvijek manji od 1?", straznja: "Masa svakoga sastojka manja je od mase smjese – dio ne može biti veći od cjeline. Zbroj udjela svih sastojaka je 1 (100 %)." },
    { id: "2.5-k05", prednja: "Kako maseni udio iskazati u postotcima, i obrnuto?", straznja: "Pomnožiti sa 100 i dodati % (0,0015 = 0,15 %). Obrnuto: postotak podijeliti sa 100 (55 % = 0,55)." },
    { id: "2.5-k06", prednja: "Kako izračunati masu sastojka iz <i>w</i> i mase smjese?", straznja: "<i>m</i>(sastojak) = <i>w</i> · <i>m</i>(smjesa). Npr. 0,55 · 82 kg = 45,1 kg vode." },
    { id: "2.5-k07", prednja: "Zamka: čime se dijeli masa sastojka?", straznja: "Masom <b>cijele smjese</b> (svih sastojaka zajedno), a ne masom drugog sastojka. 20 g šećera + 80 g vode: 20 g / 100 g = 20 %." },
    { id: "2.5-k08", prednja: "Što treba napraviti s miligramima prije dijeljenja?", straznja: "Pretvoriti ih u grame (1 g = 1000 mg), da obje mase budu u istoj jedinici. 3,3 mg = 0,0033 g." },
    { id: "2.5-k09", prednja: "Što je volumni udio, oznaka i formula?", straznja: "Količnik volumena sastojka i volumena smjese. Oznaka je <i>φ</i> („fi“). <i>φ</i>(sastojak; smjesa) = <i>V</i>(sastojak) / <i>V</i>(smjesa)." },
    { id: "2.5-k10", prednja: "Za koje se smjese najčešće koristi volumni udio? Primjer?", straznja: "Za smjese u tekućem ili plinovitom stanju. Npr. „70 % vol.“ na boci alkohola za dezinfekciju, 21 % kisika u zraku." },
    { id: "2.5-k11", prednja: "Zašto 50 mL vode i 50 mL alkohola daju manje od 100 mL?", straznja: "Čestice jednog sastojka uđu u prostor između čestica drugoga. Masa se ne mijenja – mase se uvijek zbrajaju, a volumeni nekih tekućina ne." },
    { id: "2.5-k12", prednja: "Što je kvalitativan opis smjese?", straznja: "Opis sastojaka koji čine smjesu, npr. „Osnovni smoothie najčešće sadrži povrće, voće, sjemenke, biljno ulje i vodu.“<br><i>Zašto:</i> sastojci su u smjesi samo pomiješani u bilo kojem omjeru, pa popis sastojaka ne kaže koliko čega ima." },
    { id: "2.5-k13", prednja: "Što je kvantitativan opis smjese?", straznja: "Detaljniji opis smjese u kojem je navedeno koliko čega ima u smjesi, npr. 40 % lisnatoga povrća, 50 % voća i 10 % ostalih sastojaka.<br><i>Zašto:</i> tek s količinama smjesu možemo ponoviti i usporediti s drugom." },
    { id: "2.5-k14", prednja: "Što je maseni udio sastojka?", straznja: "Maseni udio sastojka u smjesi izražava se omjerom mase tog sastojka i mase smjese. Oznaka je <i>w</i>, a iza nje se u zagradi navodi naziv ili simbol sastojka.<br><i>Zašto:</i> omjer prema cijeloj smjesi omogućuje usporedbu smjesa različite veličine." },
    { id: "2.5-k15", prednja: "Formula za <i>w</i>: što znače simboli i koja je jedinica?", straznja: "<i>w</i>(sastojak; smjesa) = <i>m</i>(sastojak) / <i>m</i>(smjesa)<br><i>w</i> je maseni udio, <i>m</i> je masa. Obje mase moraju biti u istoj jedinici (npr. g), pa se jedinica pokrati: <i>w</i> je broj bez jedinice, između 0 i 1 (0 – 100 %)." },
    { id: "2.5-k16", prednja: "Kako se zove omjer mase sastojka i mase smjese?", straznja: "Maseni udio (oznaka <i>w</i>).<br><i>Zašto:</i> u nazivniku je masa smjese; kad bi bio volumen, to bi bio volumni udio (<i>φ</i>)." },
    { id: "2.5-k17", prednja: "Što je volumni udio sastojka?", straznja: "Volumni udio sastojka u smjesi jednak je količniku volumena sastojka i volumena smjese. Oznaka je malo grčko slovo „fi“: <i>φ</i>.<br><i>Zašto:</i> tekućine i plinove lakše je izmjeriti po volumenu nego vagati." },
    { id: "2.5-k18", prednja: "Formula za <i>φ</i>: što znače simboli i koji je raspon?", straznja: "<i>φ</i>(sastojak; smjesa) = <i>V</i>(sastojak) / <i>V</i>(smjesa)<br><i>φ</i> je volumni udio, <i>V</i> je volumen. Volumeni su u istoj jedinici (npr. mL), pa je <i>φ</i> broj bez jedinice, između 0 i 1 (0 – 100 %). Ako se volumeni zbrajaju, zbroj udjela svih sastojaka je 1 (100 %)." },
    { id: "2.5-k19", prednja: "Koliki je maseni udio svakoga sastojka u odnosu na broj 1?", straznja: "S obzirom na to da je masa svakoga sastojka manja od mase smjese, vrijednost masenoga udjela pojedinoga sastojka uvijek je manja od jedan.<br><i>Zašto:</i> dio ne može biti veći od cjeline." },
    { id: "2.5-k20", prednja: "Za znatiželjne: što se događa s volumenom pri stvaranju nekih tekućih smjesa?", straznja: "Prilikom stvaranja nekih tekućih smjesa ukupni volumen smjese manji je od zbroja volumena pojedinih sastojaka, zbog ulaska čestica jednoga sastojka u prostor između čestica drugoga.<br><i>Zašto:</i> čestice se gušće slože, a masa se pritom ne mijenja." },
    { id: "2.5-k21", prednja: "Primjer: kako se računa maseni udio vitamina B<sub>1</sub> (3,3 mg u vrećici od 2,2 g)?", straznja: "3,3 mg = 0,0033 g<br><i>w</i>(vitamin B<sub>1</sub>) = 0,0033 g / 2,2 g = 0,0015 = 0,15 %<br><i>Zašto:</i> mase u omjeru moraju biti u istoj jedinici." },
    { id: "2.5-k22", prednja: "Što je maseni udio u postotcima?", straznja: "Vrijednost masenoga udjela sastojka u smjesi najčešće se iskazuje u postotcima: dobivena vrijednost množi se brojem 100 i iza nje se stavlja znak %.<br><i>Zašto:</i> postotak je „dio od 100“, pa je 0,4 · 100 % = 40 %." }
  ]
});
