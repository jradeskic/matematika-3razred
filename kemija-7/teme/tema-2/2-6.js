/* Lekcija 2.6 Otopine (udzbenik str. 47–52).
   Definicije u "ime" prepisane su doslovno iz udzbenika; ostali tekst je vlastiti.
   Vrijednosti topljivosti soli uzete su iz tablice 1 i grafa (slika 3) udzbenika. */
KEMIJA.lekcija({
  tema: 2, oznaka: "2.6", naslov: "Otopine", stranice: "47–52",

  zagonetke: [
    {
      id: "2.6-z01",
      zagonetka: "Žličicu šećera staviš u vrući čaj i promiješaš. Za par sekundi šećera više nema – ne vidiš ni zrnce, a čaj je sladak do zadnjeg gutljaja. Žličica pijeska u čaši vode ostaje vidljiva i spusti se na dno. Kamo je nestao šećer? Je li se rastalio od topline?",
      nagadanje: [
        "Šećer se rastalio, kao led u toplom.",
        "Šećer se raspao na sitne čestice koje su se razišle među česticama vode.",
        "Šećer je nestao, a ostao je samo njegov okus."
      ],
      zasto: "Čestice vode neprestano udaraju o kristal šećera i privlače čestice s njegove površine. Svaka odvojena čestica šećera okruži se česticama vode i odlazi dalje u čaj. Tako se kristal usitni sve do pojedinačnih čestica, premalih da bi ih vidio, a one se jednoliko rašire po cijeloj čaši – zato je svaki gutljaj jednako sladak. Šećer nije nestao, samo se pomiješao s vodom na razini čestica. Pijesak to ne može: voda ne odvaja njegove čestice, pa zrnca ostaju vidljiva i talože se na dnu.",
      crtez: {
        okvir: "casa",
        cestice: [
          { atomi: ["O", "H", "H"], broj: 14, raspored: "tekuce" },
          { atomi: ["X"], broj: 5, raspored: "tekuce" }
        ],
        natpis: "Otopina šećera: pojedinačne čestice šećera (plavo-sive) okružene česticama vode."
      },
      alat: { ime: "laboratorij", nacin: "otapanje" },
      ime: [
        { pojam: "pijesak u vodi", definicija: "Pijesak u vodi primjer je <b>heterogene smjese</b>." },
        { pojam: "šećer u vodi", definicija: "U ovom slučaju kažemo da se glukoza otopila u vodi. Dobivena tekućina je <b>homogena smjesa</b> i nazivamo ju vodena otopina glukoze." },
        { pojam: "otapanje", definicija: "<b>Otapanje</b> je <b>fizikalan proces</b> miješanja čestica dviju ili više različitih tvari na razini čestica." },
        { pojam: "otopina", definicija: "Pri tome dolazi do međusobnoga djelovanja čestica otapala i čestica otopljene tvari. U dodiru kristala šećera i vode dolazi do usitnjavanja kristala šećera sve do pojedinačnih čestica šećera koje se potom okruže molekulama vode. Dobivena homogena smjesa naziva se <b>otopina</b>." }
      ],
      provjeri: {
        pitanje: "U 250 g vode otopiš 10 g šećera. Kolika je masa dobivene otopine? Zašto?",
        odgovor: "260 g. Šećer nije nestao: sve su njegove čestice i dalje u čaši, samo raspršene među česticama vode. Masa otopine jednaka je zbroju mase vode i mase otopljenog šećera."
      },
      zamka: {
        id: "taljenje-otapanje",
        naslov: "Šećer se u čaju ne tali – otapa se",
        razlika: "<b>Taljenje</b> je prijelaz čvrste tvari u tekuću zbog topline, a sudjeluje samo jedna tvar: led postaje tekuća voda, a kositar na vrućem lemilu postaje tekući metal. <b>Otapanje</b> je miješanje čestica dviju ili više različitih tvari: čestice šećera odlaze među čestice vode. Za otapanje treba otapalo, a za taljenje dovoljno visoka temperatura. Šećer se otapa i u hladnoj vodi, a tali se tek kad ga se zagrije daleko iznad 100 °C.",
        pitanje: "Kocka leda i kocka šećera stave se svaka u svoju čašu vode i obje za neko vrijeme „nestanu“. Koja se tali, a koja otapa?",
        odgovor: "Led se tali: toplina vode pretvara čvrstu vodu u tekuću, a i dalje je riječ o jednoj tvari. Šećer se otapa: njegove čestice raspršuju se među česticama vode, pa nastaje smjesa dviju različitih tvari – otopina."
      }
    },
    {
      id: "2.6-z02",
      zagonetka: "Masnu mrlju od ulja na jakni voda ne skida, koliko god trljao/la. Kapljica benzina ili odstranjivača mrlja skine je lako. A jod za rane (jodna tinktura) otopljen je u alkoholu, ne u vodi. Zar voda nije najbolje otapalo?",
      nagadanje: [
        "Voda otapa sve, samo treba dulje trljati.",
        "Svako otapalo otapa samo neke tvari – one koje su mu slične.",
        "Benzin je jači od vode jer je opasniji."
      ],
      zasto: "Voda je najčešće otapalo, ali ne otapa sve. Tvar se dobro otapa kad se njezine čestice dobro slažu s česticama otapala – kad su tvari slične po svojim svojstvima. Čestice vode jače privlače jedna drugu nego čestice ulja, pa ulje „istisnu“ i ono ostaje odvojeno. Čestice ulja i benzina slične su, pa benzin okruži čestice masti i odnese ih. Jod se u vodi otapa jako slabo, a u alkoholu i benzinu dobro – zato kemičari otapalo biraju prema tvari koju žele otopiti.",
      ime: [
        { pojam: "otapalo", definicija: "Sastavni dijelovi otopine su <b>otapalo</b> i <b>otopljena tvar</b>. S obzirom na to da su otopine najčešće tekućine, <b>otapalo</b> je ona tekućina koje ima najviše u otopini. Primjerice, u ledenom čaju otapalo je voda, dok je u parfemu otapalo alkohol. Najčešće otapalo u prirodi je voda, a kemičari se kao otapalom koriste još brojnim drugim tekućinama (npr. alkoholom i benzinom)." },
        { pojam: "otopljena tvar", definicija: "<b>Otopljena tvar</b> sastojak je otopine koji je prisutan u manjoj količini. Otopljena tvar može biti čvrsta, tekuća ili plinovita. Otopina može imati jednu ili više otopljenih tvari." },
        { pojam: "o čemu ovisi topljivost (pokus 1.)", definicija: "Topljivost tvari u otapalu ovisi o više čimbenika (temperatura, tlak, vrsta tvari). Topljivost biti će bolja ako su tvari koje miješamo međusobno slične po svojim svojstvima." },
        { pojam: "jodna tinktura", definicija: "Jod je bolje topljiv u alkoholu. Nastala otopina ima smeđu boju. Ova se otopina koristi u medicini kao dezinfekcijsko sredstvo (jodna tinktura)." }
      ],
      provjeri: {
        pitanje: "U parfemu je najviše alkohola, a u njemu su otopljene mirisne tvari i malo vode. Što je u parfemu otapalo, a što otopljene tvari?",
        odgovor: "Otapalo je alkohol, jer ga ima najviše. Mirisne tvari i voda su otopljene tvari. Voda dakle nije uvijek otapalo: ovdje je ona otopljena tvar. Otopina može imati i više otopljenih tvari, kao ovdje."
      }
    },
    {
      id: "2.6-z03",
      zagonetka: "Brodu usred mora ponestane pitke vode. Oko broda je beskrajno mnogo vode, ali slane. Filtar sol ne zadržava – slana voda prođe kroz njega jednako slana. Kako iz morske vode dobiti vodu za piće?",
      nagadanje: [
        "Nikako – sol se iz vode ne može izvaditi.",
        "Vodu treba zagrijati da prijeđe u paru, a paru ohladiti.",
        "Treba pričekati da se sol slegne na dno."
      ],
      zasto: "Sol je u morskoj vodi otopljena: njezine su čestice raspršene među česticama vode i manje od rupica običnog filtra (filtar-papira), a ne talože se. Ali voda i sol jako se razlikuju po vrelištu. Kad otopinu zagrijavaš, voda vrije i prelazi u paru, a sol ostaje u posudi. Paru zatim ohladiš u hladilu, pa se kondenzira u čistu tekuću vodu. To je destilacija; tako se i iz otopine modre galice dobije bezbojna voda.",
      alat: { ime: "razdvajanje" },
      ime: [
        { pojam: "destilacija", definicija: "Za odvajanje otapala od otopljene čvrste tvari najčešće se primjenjuje <b>destilacija</b>. Ona se temelji na svojstvu odjeljivanja tekućine (otapala) od otopljene čvrste tvari pri čemu tekućina isparava i ponovno kondenzira. Tekući sastojci smjese odjeljuju se na temelju različitih vrelišta tekućina u smjesi." },
        { pojam: "destilat (pokus 2.)", definicija: "Zagrijavanjem vodene otopine modre galice voda na temperaturi vrenja (100 °C) prelazi u plinovito agregacijsko stanje. Hlađenjem u Liebigovom hladilu vodena se para kondenzira u tekućinu – <b>destilat</b> – te se prikuplja u Erlenmeyerovu tikvicu. Nakon završetka destilacije u tikvici za destilaciju ostaje modra galica." }
      ],
      provjeri: {
        pitanje: "Plava otopina modre galice destilira se kao u pokusu 2. iz udžbenika. Koje je boje destilat u Erlenmeyerovoj tikvici, a što ostaje u tikvici za destilaciju? A kako bi iz morske vode dobio/la sol, a ne vodu?",
        odgovor: "Destilat je bezbojna voda: u paru prelazi samo voda, a modra galica ostaje u tikvici za destilaciju. Ako ti treba sol, a ne voda, vodu nije potrebno hvatati: u solani morska voda na suncu polako hlapi, a sol ostaje u bazenima."
      }
    },
    {
      id: "2.6-z04",
      zagonetka: "Kilogram šećera možeš otopiti u otprilike pola litre vode (dobiješ gusti sirup). Za kilogram kuhinjske soli trebalo bi ti gotovo tri litre vode. Zašto se u istoj vodi može otopiti toliko više šećera nego soli?",
      nagadanje: [
        "Šećer je sitniji pa ga više stane.",
        "Svaka tvar ima svoju topljivost – za šećer je ona mnogo veća.",
        "Sol je teža pa tone, a šećer ne."
      ],
      zasto: "Koliko se neke tvari može otopiti ovisi o tome kako se njezine čestice slažu s česticama vode, a to je za svaku tvar drukčije. Zato kemičari pokusom mjere <b>topljivost</b>: najveću masu tvari koja se može otopiti u 100 g otapala. Pri 20 °C u 100 g vode otopi se oko 200 g šećera, a kuhinjske soli (natrijeva klorida) tek oko 36 g. Brojevi se uvijek navode za istu masu otapala i za određenu temperaturu, da bi se tvari mogle uspoređivati. Za veću masu vode računa se razmjerom: dvostruko više vode otopi dvostruko više tvari.",
      alat: { ime: "racunanje" },
      ime: [
        { pojam: "topljivost tvari", definicija: "Tvari se međusobno razlikuju po svojoj topljivosti u nekom otapalu. <b>Topljivost tvari</b> fizikalna je veličina koja prikazuje maksimalnu masu tvari topljivu u 100 g otapala." },
        { pojam: "limunska kiselina (pokus 3.)", definicija: "Limunska kiselina je topljiva u vodi. U 100 g vode pri 20 °C otapa se 73 g limunske kiseline. Pri otapanju limunske kiseline otopina se hladi. Povećanjem temperature otapala, topljivost limunske kiseline raste." },
        { pojam: "topljivost kao maseni udio", definicija: "<b>Topljivost</b> se iskazuje i masenim udjelom otopljene tvari u zasićenoj otopini na određenoj temperaturi, 100 · w<sub>sat</sub> gdje je:<br>w<sub>sat</sub> = m<sub>2</sub> / (m<sub>1</sub> + m<sub>2</sub>)<br>m<sub>1</sub> – masa otapala<br>m<sub>2</sub> – masa otopljene tvari" }
      ],
      provjeri: {
        pitanje: "Riješeni primjer iz udžbenika: na 20 °C u 100 g vode najviše se može otopiti 73 g limunske kiseline. Koliko limunske kiseline možemo otopiti u 150 g vode na istoj temperaturi?",
        odgovor: "Ovdje indeksi 1 i 2 znače prvi i drugi slučaj (100 g i 150 g vode), a ne otapalo i otopljenu tvar kao u formuli za w<sub>sat</sub>.<br><b>Zadano:</b> m<sub>1</sub>(limunska kiselina) = 73 g, m<sub>1</sub>(voda) = 100 g, m<sub>2</sub>(voda) = 150 g.<br><b>Traži se:</b> m<sub>2</sub>(limunska kiselina).<br><b>Izradak:</b> m<sub>1</sub>(voda) / m<sub>1</sub>(limunska kiselina) = m<sub>2</sub>(voda) / m<sub>2</sub>(limunska kiselina)<br>m<sub>2</sub>(limunska kiselina) = m<sub>1</sub>(limunska kiselina) · m<sub>2</sub>(voda) / m<sub>1</sub>(voda) = 73 g · 150 g / 100 g = 109,5 g<br><b>Odgovor:</b> U 150 g vode, na temperaturi od 20 °C, otapa se 109,5 g limunske kiseline."
      },
      zamka: {
        id: "topljivost-otapalo",
        naslov: "Topljivost je u 100 g otapala, ne otopine",
        razlika: "Topljivost kaže koliko se tvari otopi u <b>100 g otapala</b> (npr. vode). Kad u 100 g vode otopiš 35,9 g soli, nastane 135,9 g otopine – otopina je teža od same vode. Zato u 100 g te zasićene otopine nema 35,9 g soli, nego manje: oko 26,4 g. Taj broj daje formula w<sub>sat</sub> = m<sub>2</sub> / (m<sub>1</sub> + m<sub>2</sub>) = 35,9 g / 135,9 g ≈ 0,264, tj. 26,4 %.",
        pitanje: "Topljivost limunske kiseline pri 20 °C je 73 g. Ivan kaže: „U 100 g zasićene otopine limunske kiseline ima 73 g kiseline.“ Je li u pravu?",
        odgovor: "Nije. 73 g kiseline otopi se u 100 g <b>vode</b>, pa je otopine 173 g. U 100 g otopine ima 100 g · 73 g / 173 g ≈ 42,2 g kiseline (to je 100 · w<sub>sat</sub> ≈ 42,2 %)."
      }
    },
    {
      id: "2.6-z05",
      zagonetka: "U čašu sa 100 g vode dodaješ kuhinjsku sol, žličicu po žličicu, i miješaš. Prve žličice nestanu, ali nakon šeste ili sedme sol ostaje ležati na dnu, koliko god miješao/la. Je li ta voda sad „puna“? Bi li se u njoj otopila žličica šećera?",
      nagadanje: [
        "Voda je puna i više ne može otopiti ništa.",
        "Voda je „puna“ samo soli – šećer bi se još otopio.",
        "Treba samo dulje miješati pa će se otopiti i ostatak soli."
      ],
      zasto: "Na određenoj temperaturi 100 g vode može okružiti i zadržati samo određenu masu čestica soli – oko 36 g pri 20 °C. Dok je otopljeno manje, otopina je <b>nezasićena</b> i sol se još otapa. Kad je otopljeno točno toliko, otopina je <b>zasićena</b>: svaka nova žličica ostaje na dnu kao talog, pa miješanje više ne pomaže. Zasićena je samo za sol: šećer je druga tvar s vlastitom topljivošću, pa se u toj slanoj vodi i dalje otapa.",
      crtez: {
        okvir: "casa",
        cestice: [
          { atomi: ["O", "H", "H"], broj: 14, raspored: "tekuce" },
          { atomi: ["X"], broj: 6, raspored: "tekuce" },
          { atomi: ["X"], broj: 6, raspored: "dno" }
        ],
        natpis: "Zasićena otopina: otopljene čestice (plavo-sive) među česticama vode, a višak tvari leži na dnu kao talog."
      },
      alat: { ime: "laboratorij", nacin: "zasicenost" },
      ime: [
        { pojam: "tri vrste otopine", definicija: "Razlikujemo tri vrste otopine jedne tvari u nekom otapalu. Ovisno o topljivosti te tvari u 100 g otapala na zadanoj temperaturi, otopina može biti <b>nezasićena, zasićena</b> ili <b>prezasićena</b>." },
        { pojam: "nezasićena otopina", definicija: "<b>Nezasićena otopina</b> ima manju masu otopljene tvari od topljivosti te tvari na zadanoj temperaturi." },
        { pojam: "zasićena otopina", definicija: "<b>Zasićena otopina</b> sadrži točno onoliku masu otopljene tvari koliko iznosi topljivost te tvari na zadanoj temperaturi. Ako bismo u zasićenu otopinu dodali još tvari koje otapamo, ona se ne bi otopila, nego bi ostala na dnu posude kao talog." }
      ],
      provjeri: {
        pitanje: "Na dnu čaše sa zasićenom otopinom soli leži talog. Što će se dogoditi s talogom ako u čašu doliješ još 100 g vode i promiješaš?",
        odgovor: "Talog će se otopiti, ili barem njegov dio. Nova voda može otopiti još do oko 36 g soli (pri 20 °C), pa otopina postaje nezasićena ako je taloga bilo manje od toga. Ako je taloga bilo više, ostatak ostaje na dnu, a otopina je opet zasićena."
      }
    },
    {
      id: "2.6-z06",
      zagonetka: "Žličica šećera u vrućem čaju nestane za par sekundi, a u ledenom čaju dugo leži na dnu. Otapa li se šećer u vrućem čaju samo brže – ili ga se u vrućem može otopiti i više?",
      nagadanje: [
        "Samo brže – koliko će se otopiti, isto je.",
        "I brže i više.",
        "Temperatura nema veze, važno je miješanje."
      ],
      zasto: "Oboje: u vrućem čaju čestice vode gibaju se brže, češće i jače udaraju o kristal i brže odnose čestice šećera – zato otapanje ide brže. Miješanje i sitnija zrnca također ubrzavaju otapanje, ali ne mijenjaju koliko se tvari najviše može otopiti. A to „koliko“ (topljivost) za većinu čvrstih tvari raste s temperaturom. Krivulja topljivosti pokazuje kako topljivost ovisi o temperaturi: točka ispod krivulje znači nezasićenu, točka na krivulji zasićenu, a otopljena masa iznad krivulje prezasićenu otopinu. Nije svaka krivulja ista: kod litijeva sulfata topljivost s temperaturom pada.",
      alat: { ime: "krivulja" },
      ime: [
        { pojam: "o čemu ovisi topljivost tvari", definicija: "<b>Topljivost tvari</b> u nekom otapalu ovisi o temperaturi tvari i otapala, vrsti otapala i otopljene tvari, količini topljive tvari u otapalu, količini otapala, o tlaku zraka i dr. Za većinu čvrstih tvari topljivost raste s povećanjem temperature otapala." },
        { pojam: "topljivost na 50 °C (tablica 1.)", definicija: "Topljivost nekih tvari u 100 g vode na 50 °C:<br>kalijev nitrat 80 g<br>natrijev klorid 39 g<br>bezvodni bakrov(II) sulfat 34 g<br>kalijev sulfat 15 g<br>litijev sulfat 24,8 g" }
      ],
      provjeri: {
        pitanje: "Na 50 °C u jednu čašu sa 100 g vode staviš 30 g kalijeva nitrata, a u drugu čašu sa 100 g vode 30 g kalijeva sulfata. Što ćeš vidjeti u svakoj čaši i kakve su otopine? (Pomoć: tablica 1.)",
        odgovor: "Kako se čita: u tablici 1. nađi topljivost svake soli na 50 °C.<br><b>Kalijev nitrat:</b> topljivost na 50 °C je 80 g. Otopilo se 30 g, a to je manje od 80 g, pa se sve otopi. Otopina je <b>nezasićena</b>, a mogla bi primiti još 50 g.<br><b>Kalijev sulfat:</b> topljivost na 50 °C je samo 15 g. Otopi se 15 g, a 15 g ostaje na dnu kao talog. Otopina iznad taloga je <b>zasićena</b>, a ne prezasićena: višak je ostao neotopljen."
      }
    },
    {
      id: "2.6-z07",
      zagonetka: "Grijač za ruke je mala vrećica s bistrom tekućinom i metalnom pločicom. Kad pločicu „klikneš“, tekućina se za nekoliko sekundi pretvori u bijele kristale i vrećica postane vruća. Kod kuće je skuhaš u loncu vode i opet je bistra tekućina, spremna za idući put. Kako to radi?",
      nagadanje: [
        "Pločica pokrene kemijsku reakciju koja grije.",
        "U vrećici je otopina u kojoj je otopljeno više tvari nego što bi trebalo – klik pokrene izdvajanje viška.",
        "Tekućina se smrzne, a smrzavanje grije."
      ],
      zasto: "U vrećici je otopina natrijeva acetata u kojoj je otopljeno više tvari nego što iznosi topljivost na sobnoj temperaturi – <b>prezasićena otopina</b>. Pripremi se tako da se zasićena otopina zagrije, otopi se još tvari, pa se otopina polako ohladi. Višak čestica tada ostaje otopljen jer nemaju na što se početi slagati. Klik pločice stvori sitne kristaliće, a na njih se naglo slažu čestice viška – nastaju kristali i pritom se oslobađa toplina. Kuhanje ponovno otopi kristale, a sporim hlađenjem otopina opet postaje prezasićena.",
      ime: [
        { pojam: "prezasićena otopina", definicija: "<b>Prezasićena otopina</b> sadrži više otopljene tvari od topljivosti te tvari na zadanoj temperaturi." },
        { pojam: "kako se priprema prezasićena otopina", definicija: "Topljivost većine čvrstih tvari raste s porastom temperature. Primjerice, prezasićenu otopinu natrijeva acetata možemo pripremiti zagrijavanjem zasićene otopine i taloga na višu temperaturu. Kako se na višoj temperaturi u otapalu može otopiti više tvari, zagrijavanjem zasićene otopine ona postaje nezasićena i možemo u njoj otopiti još tvari. Dodavanjem tvari u vruću nezasićenu otopinu postižemo zasićenu otopinu na višoj temperaturi. Hlađenjem vruće zasićene otopine dobivamo prezasićenu otopinu na nižoj temperaturi. Hlađenje prezasićene otopine treba obavljati postupno jer će u protivnom otopina naglo izbaciti suvišak otopljene tvari u obliku taloga ili kristala." }
      ],
      provjeri: {
        pitanje: "Bistri med u staklenci nakon nekoliko mjeseci postane zrnat i gust. Nije se pokvario. Što se dogodilo i kako ga vratiti u bistro stanje?",
        odgovor: "Med je otopina u kojoj je u malo vode otopljeno jako mnogo šećera – više nego što ta voda može zadržati na sobnoj temperaturi, pa je prezasićen. S vremenom se višak šećera (najviše glukoze) izdvaja u obliku kristalića. Ako staklenku staviš u toplu vodu (oko 40 °C), topljivost šećera poraste i kristalići se ponovno otope."
      }
    },
    {
      id: "2.6-z08",
      zagonetka: "Otvoriš bocu gaziranog soka – „pššš“ – i u bistrom soku odjednom se pojave mjehurići kojih maloprije nije bilo. Topao sok zašišti jače od hladnog i brže postane bljutav. Odakle mjehurići?",
      nagadanje: [
        "Iz zraka koji uđe u bocu kad je otvoriš.",
        "Iz plina koji je bio otopljen u soku i sada izlazi iz otopine.",
        "Otvaranjem boce počne kemijska reakcija u kojoj nastaje plin."
      ],
      zasto: "U tvornici se u sok pod povišenim tlakom utiskuje plin ugljikov dioksid. Topljivost plinova u vodi veća je pri povišenom tlaku, pa se u zatvorenoj boci otopi mnogo plina, a njegove su čestice raspršene pojedinačno među česticama vode, pa mjehurića nema. Kad bocu otvoriš, tlak padne, topljivost se smanji, a višak plina izlazi iz otopine u mjehurićima. Za plinove je s temperaturom obrnuto nego za većinu čvrstih tvari: na višoj temperaturi topljivost je manja, pa topao sok gubi plin brže.",
      crtez: {
        okvir: "casa",
        cestice: [
          { atomi: ["O", "H", "H"], broj: 14, raspored: "tekuce" },
          { atomi: ["O", "C", "O"], broj: 3, raspored: "tekuce" },
          { atomi: ["O", "C", "O"], broj: 4, raspored: "plin" }
        ],
        natpis: "Otvoren sok: dio otopljenih čestica ugljikova dioksida (tamnosivo-crvene) izlazi iz otopine u zrak."
      },
      ime: [
        { pojam: "topljivost plinova u vodi", definicija: "<b>Topljivost plinova u vodi</b> manja je na povišenoj temperaturi pa se zato ljeti nalazi manje kisika u kopnenim plitkim i toplim vodama, što otežava disanje živih bića u takvoj vodi. Topljivost plinova u vodi veća je pri povišenom tlaku." }
      ],
      provjeri: {
        pitanje: "Ljeti se u plitkom ribnjaku ribe skupljaju tik ispod površine i „hvataju zrak“. Zašto baš ljeti?",
        odgovor: "Ribe dišu kisik otopljen u vodi. Ljeti je plitka voda topla, a topljivost plinova na višoj temperaturi je manja, pa je u vodi otopljeno manje kisika. Uz površinu, gdje voda dodiruje zrak, kisika ima nešto više, pa ribe dolaze tamo."
      }
    }
  ],

  objasni: [
    { pitanje: "Zašto kažemo da se šećer u čaju otapa, a ne tali?", odgovor: "Taljenje je prijelaz jedne tvari iz čvrstog u tekuće stanje zbog topline. Kod otapanja se miješaju čestice dviju različitih tvari: kristal šećera usitni se do pojedinačnih čestica koje okruže čestice vode. Šećer se otapa i u hladnoj vodi, a tali tek na temperaturi daleko iznad 100 °C." },
    { pitanje: "Zašto masnu mrlju skida benzin, a ne voda?", odgovor: "Topljivost je bolja kad su tvari slične po svojim svojstvima. Čestice masti i benzina slične su, pa benzin okruži čestice masti i otopi ih. Čestice vode jače privlače jedna drugu nego mast, pa je istisnu i mast ostaje neotopljena." },
    { pitanje: "Zašto je destilat bezbojan iako je otopina modre galice modra?", odgovor: "Pri destilaciji voda na 100 °C prelazi u paru, a modra galica ostaje u tikvici za destilaciju. Para se u hladilu kondenzira u čistu vodu – destilat – u kojoj nema modre galice." },
    { pitanje: "Zašto se topljivost navodi za 100 g otapala i za određenu temperaturu?", odgovor: "Koliko se tvari otopi ovisi o masi otapala i o temperaturi. Kad su oboje uvijek isti (100 g otapala, zadana temperatura), topljivosti različitih tvari mogu se uspoređivati, a za drugu masu otapala računa se razmjerom." },
    { pitanje: "Zašto se šećer u vrućem čaju otapa brže, a i više?", odgovor: "Brže zato što se čestice vode u vrućem gibaju brže i češće udaraju o kristal pa brže odnose čestice šećera. Više zato što topljivost većine čvrstih tvari, pa i šećera, raste s temperaturom." },
    { pitanje: "Zašto se grijač za ruke zagrije kad ga klikneš?", odgovor: "U njemu je prezasićena otopina natrijeva acetata. Klik stvori sitne kristaliće na koje se naglo slažu čestice viška otopljene tvari. Nastaju kristali, a pri tome se oslobađa toplina." },
    { pitanje: "Zašto gazirani sok zašišti kad ga otvoriš?", odgovor: "Ugljikov dioksid otopljen je u soku pod povišenim tlakom. Otvaranjem tlak padne, a topljivost plinova pri nižem tlaku je manja, pa višak plina izlazi iz otopine u mjehurićima." },
    { pitanje: "Zašto ribama ljeti u plitkoj vodi nedostaje kisika?", odgovor: "Topljivost plinova u vodi manja je na višoj temperaturi. Ljeti je plitka voda topla, pa je u njoj otopljeno manje kisika koji ribe dišu." }
  ],

  morasZnati: [
    "<b>Otapanje</b> je fizikalan proces miješanja čestica dviju ili više različitih tvari na razini čestica. Nastala homogena smjesa je <b>otopina</b>. Otapanje nije taljenje.",
    "Pijesak u vodi se ne otapa – to je <b>heterogena smjesa</b>.",
    "Dijelovi otopine: <b>otapalo</b> (tekućina koje ima najviše) i <b>otopljena tvar</b> (ima je manje; može biti čvrsta, tekuća ili plinovita; može ih biti više).",
    "Najčešća otapala: <b>voda</b>, <b>alkohol</b> i <b>benzin</b>. Topljivost je bolja ako su tvari slične po svojstvima. Jod u alkoholu je jodna tinktura.",
    "<b>Destilacija</b> odvaja otapalo od otopljene čvrste tvari: tekućina isparava i ponovno se kondenzira u <b>destilat</b>. Aparatura: tikvica za destilaciju, termometar, Liebigovo hladilo (ulaz i izlaz vode), lula, Erlenmeyerova tikvica.",
    "<b>Topljivost tvari</b> je maksimalna masa tvari topljiva u <b>100 g otapala</b> (ne otopine!). Ovisi o temperaturi, vrsti otapala i otopljene tvari, tlaku…",
    "Topljivost kao maseni udio: <b>w<sub>sat</sub> = m<sub>2</sub> / (m<sub>1</sub> + m<sub>2</sub>)</b> (m<sub>1</sub> – masa otapala, m<sub>2</sub> – masa otopljene tvari). Računanje razmjerom: 73 g u 100 g vode → 109,5 g u 150 g vode.",
    "<b>Nezasićena</b> otopina: manje od topljivosti. <b>Zasićena</b>: točno koliko iznosi topljivost, dodana tvar ostaje kao talog. <b>Prezasićena</b>: više od topljivosti; može se pripremiti npr. postupnim hlađenjem vruće zasićene otopine.",
    "Krivulja topljivosti: ispod krivulje nezasićena, na krivulji zasićena, iznad krivulje (otopljeno) prezasićena. Za <b>većinu</b> čvrstih tvari topljivost raste s temperaturom, ali ne za sve (litijev sulfat).",
    "<b>Plinovi</b>: topljivost u vodi manja je na višoj temperaturi, a veća pri povišenom tlaku."
  ],

  udzbenik: [
    {
      broj: 1,
      pitanje: "U koju vrstu tvari ubrajamo otopine?",
      rjesenje: "Otopine ubrajamo u <b>smjese</b>, i to u <b>homogene smjese</b>: otopljena tvar raspršena je u otapalu do pojedinačnih čestica, pa se sastojci ne mogu razlikovati ni povećalom."
    },
    {
      broj: 2,
      pitanje: "Navedite dva osnovna dijela svake otopine.",
      rjesenje: "<b>Otapalo</b> (tvar koje u otopini ima najviše, najčešće tekućina, npr. voda) i <b>otopljena tvar</b> (sastojak prisutan u manjoj količini; može biti čvrsta, tekuća ili plinovita)."
    },
    {
      broj: 3,
      pitanje: "Nabrojite tri najčešća otapala koja se upotrebljavaju u kemiji.",
      rjesenje: "<b>Voda</b>, <b>alkohol</b> i <b>benzin</b>."
    },
    {
      broj: 4,
      pitanje: "Kako iskazujemo topljivost tvari u otapalu?",
      rjesenje: "Topljivost iskazujemo <b>najvećom masom tvari koja se može otopiti u 100 g otapala</b> na određenoj temperaturi (npr. 73 g limunske kiseline u 100 g vode pri 20 °C). Može se iskazati i <b>masenim udjelom otopljene tvari u zasićenoj otopini</b>: w<sub>sat</sub> = m<sub>2</sub> / (m<sub>1</sub> + m<sub>2</sub>), odnosno u postocima 100 · w<sub>sat</sub>. Kako se topljivost mijenja s temperaturom, prikazujemo tablicom ili krivuljom topljivosti."
    },
    {
      broj: 5,
      pitanje: "U 100 g vode može se otopiti najviše 35,9 g natrijeva klorida pri 20 °C. Izračunajte masu vode u kojoj se može otopiti 135 g natrijeva klorida na istoj temperaturi.",
      racun: {
        zadano: ["m<sub>1</sub>(natrijev klorid) = 35,9 g", "m<sub>1</sub>(voda) = 100 g", "m<sub>2</sub>(natrijev klorid) = 135 g"],
        traziSe: "m<sub>2</sub>(voda) = ?",
        izradak: [
          "Ovdje indeksi 1 i 2 znače prvi i drugi slučaj (35,9 g natrijeva klorida u 100 g vode, odnosno 135 g natrijeva klorida u traženoj masi vode), a ne otapalo i otopljenu tvar kao u formuli za w<sub>sat</sub>.",
          "m<sub>1</sub>(voda) / m<sub>1</sub>(natrijev klorid) = m<sub>2</sub>(voda) / m<sub>2</sub>(natrijev klorid)",
          "m<sub>2</sub>(voda) = m<sub>1</sub>(voda) · m<sub>2</sub>(natrijev klorid) / m<sub>1</sub>(natrijev klorid)",
          "m<sub>2</sub>(voda) = 100 g · 135 g / 35,9 g",
          "m<sub>2</sub>(voda) = 376,04 g ≈ 376 g"
        ],
        odgovor: "Na temperaturi od 20 °C 135 g natrijeva klorida može se otopiti u 376 g vode (najmanje toliko vode treba)."
      }
    },
    {
      broj: 6,
      pitanje: "Predložite postupak za pripremu zasićene otopine natrijeva klorida na 30 °C.",
      rjesenje: "1. U čašu ulij odmjerenu vodu (npr. 100 g) i zagrij je na 30 °C (npr. u vodenoj kupelji), uz termometar u vodi. Temperaturu cijelo vrijeme drži na 30 °C.<br>2. Dodaj natrijev klorid malo po malo i miješaj staklenim štapićem dok se otapa.<br>3. Nastavi dodavati dok se sol više ne otapa, nego i nakon duljeg miješanja ostane malo taloga na dnu (za 100 g vode treba nešto više od 37 g soli, jer je topljivost na 30 °C prema krivulji u udžbeniku oko 37 g). Tada je otopina zasićena.<br>4. Otopinu iznad taloga odlij (dekantiraj) ili profiltriraj, još uvijek na 30 °C – dobiješ zasićenu otopinu bez taloga."
    },
    {
      broj: 7,
      pitanje: "Na laboratorijskom stolu dulje se vrijeme nalazi posuda s vodenom otopinom modre galice. Nije poznato koliko je modre galice otopljeno u vodi. Objasnite kako možete utvrditi je li otopina nezasićena, zasićena ili prezasićena.",
      rjesenje: "U otopinu (na istoj temperaturi) dodaj jedan mali kristalić modre galice i promiješaj:<br>– ako se kristalić <b>otopi</b>, otopina je bila <b>nezasićena</b> (mogla je primiti još tvari);<br>– ako kristalić <b>ostane na dnu nepromijenjen</b>, otopina je <b>zasićena</b>;<br>– ako se oko dodanog kristalića <b>naglo izluči još kristala</b>, otopina je bila <b>prezasićena</b> (izbacila je suvišak otopljene tvari)."
    }
  ],

  pokus: {
    naslov: "Koliko šećera stane u hladnu, a koliko u toplu vodu?",
    pribor: ["dvije male jednake čašice", "žličica (5 mL) za mjerenje vode", "hladna voda iz slavine", "topla voda (oko 60 °C)", "zdjela s vrućom vodom – neka je pripremi odrasla osoba", "šećer", "papir i olovka za bilješke"],
    koraci: [
      "U svaku čašicu odmjeri četiri žličice vode (oko 20 mL): u jednu hladne, u drugu tople. Čašicu s toplom vodom stavi u zdjelu s vrućom vodom da se ne ohladi. Vruću vodu neka ulije odrasla osoba.",
      "U obje čašice istodobno dodaj po jednu ravnu žličicu šećera i miješaj. Gdje šećer prije nestane?",
      "Nastavi u svaku čašicu dodavati po jednu ravnu žličicu šećera. Nakon svake miješaj pola minute i zapiši broj žličica.",
      "Kad i nakon pola minute miješanja na dnu ostanu zrnca koja se ne otapaju, u toj čašici prestani dodavati. Usporedi koliko je žličica stalo u koju čašicu. Cijeli pokus traje oko 15 minuta."
    ],
    opazanje: "Prva žličica u toploj vodi nestane primjetno brže. U toplu vodu stane primjetno više žličica nego u hladnu, a otopina postane gusta kao sirup. Točan broj žličica ovisi o tome koliko je voda topla i koliko su žličice pune.",
    zasto: "U toploj vodi čestice vode gibaju se brže i brže odnose čestice šećera s kristala, pa je otapanje brže. Topljivost šećera, kao i većine čvrstih tvari, raste s temperaturom, pa topla voda može otopiti veću masu šećera prije nego što otopina postane zasićena. Zrnca koja ostaju na dnu su talog: otopina iznad njih je zasićena.",
    odrasla: true
  },

  kviz: [
    {
      id: "2.6-q01", vrsta: "razumijevanje",
      pitanje: "Što se događa sa šećerom kad se otopi u čaju?",
      opcije: [
        { tekst: "Kristal se usitni do pojedinačnih čestica koje se raziđu među česticama vode.", tocno: true, objasnjenje: "Točno. To je otapanje: čestice šećera okruže čestice vode i jednoliko se rašire po čaju." },
        { tekst: "Šećer se tali od topline čaja.", objasnjenje: "Taljenje je prijelaz jedne tvari iz čvrstog u tekuće stanje. Šećer se otapa i u hladnoj vodi, a tali tek na temperaturi daleko iznad 100 °C." },
        { tekst: "Šećer nestaje, a ostaje samo okus.", objasnjenje: "Šećer ne nestaje: sve su njegove čestice i dalje u čaju. Zato je čaj sladak, a masa otopine jednaka je zbroju masa vode i šećera." },
        { tekst: "Šećer se kemijski spoji s vodom u novu tvar.", objasnjenje: "Otapanje je fizikalan proces: ne nastaje nova tvar. Kad voda hlapi, šećer ostaje isti kakav je bio." }
      ]
    },
    {
      id: "2.6-q02", vrsta: "razumijevanje",
      pitanje: "U 200 g vode otopiš 20 g soli. Kolika je masa otopine?",
      opcije: [
        { tekst: "220 g", tocno: true, objasnjenje: "Točno. Čestice soli i dalje su u otopini, samo raspršene među česticama vode, pa se mase zbrajaju." },
        { tekst: "200 g, jer se sol „sakrila“ u vodi", objasnjenje: "Sol se ne vidi, ali njezine su čestice u otopini i imaju masu. Vaga bi pokazala 220 g." },
        { tekst: "manje od 200 g, jer otapanjem nešto nestane", objasnjenje: "Pri otapanju ništa ne nestaje: masa otopine jednaka je zbroju mase otapala i otopljene tvari." }
      ]
    },
    {
      id: "2.6-q03", vrsta: "pojam",
      pitanje: "Kako se zove sastojak otopine koji je prisutan u manjoj količini?",
      opcije: [
        { tekst: "otopljena tvar", tocno: true, objasnjenje: "Točno. Otopljena tvar sastojak je otopine koji je prisutan u manjoj količini, a može biti čvrsta, tekuća ili plinovita." },
        { tekst: "otapalo", objasnjenje: "Otapalo je tekućina koje u otopini ima najviše." },
        { tekst: "talog", objasnjenje: "Talog je neotopljena tvar na dnu posude. On nije dio otopine." },
        { tekst: "destilat", objasnjenje: "Destilat je tekućina dobivena kondenzacijom pare pri destilaciji." }
      ]
    },
    {
      id: "2.6-q04", vrsta: "razumijevanje",
      pitanje: "Zašto benzin skida masnu mrlju s tkanine, a voda ne?",
      opcije: [
        { tekst: "Čestice masti i benzina slične su, a topljivost je bolja ako su tvari slične po svojstvima.", tocno: true, objasnjenje: "Točno. Benzin okruži čestice masti i otopi ih. Voda to ne može jer njezine čestice jače privlače jedna drugu nego mast." },
        { tekst: "Benzin je jače otapalo od vode i otapa sve tvari.", objasnjenje: "Nijedno otapalo ne otapa sve. Kuhinjsku sol, na primjer, voda otapa, a benzin ne." },
        { tekst: "Voda bi je skinula da je toplija.", objasnjenje: "Ni vruća voda ne otapa mast. Pomaže tek sapun ili deterdžent, a ne sama voda." }
      ]
    },
    {
      id: "2.6-q05", vrsta: "razumijevanje",
      pitanje: "Destiliraš plavu otopinu modre galice. Što se skuplja u Erlenmeyerovoj tikvici?",
      opcije: [
        { tekst: "bezbojna voda – destilat", tocno: true, objasnjenje: "Točno. U paru prelazi samo voda, koja se u hladilu kondenzira. Modra galica ostaje u tikvici za destilaciju." },
        { tekst: "svjetlija plava otopina", objasnjenje: "Modra galica ne prelazi u paru zajedno s vodom, pa destilat nije ni malo plav." },
        { tekst: "kristali modre galice", objasnjenje: "Modra galica ostaje u tikvici za destilaciju. U Erlenmeyerovu tikvicu dolazi samo kondenzirana voda." },
        { tekst: "vodena para", objasnjenje: "Para se u Liebigovom hladilu ohladi i kondenzira, pa u tikvicu kaplje tekuća voda." }
      ]
    },
    {
      id: "2.6-q06", vrsta: "pojam",
      pitanje: "Na čemu se temelji destilacija?",
      opcije: [
        { tekst: "Tekućina isparava i ponovno se kondenzira, a otopljena čvrsta tvar ostaje.", tocno: true, objasnjenje: "Točno. Destilacija se temelji na odjeljivanju tekućine (otapala) od otopljene čvrste tvari isparavanjem i kondenzacijom, odnosno na različitim vrelištima." },
        { tekst: "Na veličini čestica – sitne prolaze, krupne ostaju.", objasnjenje: "Tako radi filtriranje. Otopljene čestice prolaze kroz svaki filtar." },
        { tekst: "Na gustoći – teži sastojak padne na dno.", objasnjenje: "Tako rade sedimentiranje i dekantiranje. Otopljena tvar se ne taloži." },
        { tekst: "Na magnetičnosti.", objasnjenje: "Magnetom se odvaja npr. željezo iz smjese sa sumporom, a ne otopljena tvar iz otopine." }
      ]
    },
    {
      id: "2.6-q07", vrsta: "pojam",
      pitanje: "Topljivost tvari je…",
      opcije: [
        { tekst: "maksimalna masa tvari topljiva u 100 g otapala", tocno: true, objasnjenje: "Točno, i to na određenoj temperaturi." },
        { tekst: "masa tvari otopljena u 100 g otopine", objasnjenje: "Topljivost se odnosi na 100 g otapala, ne otopine. Otopina je teža od otapala jer sadrži i otopljenu tvar." },
        { tekst: "brzina kojom se tvar otapa", objasnjenje: "Topljivost govori koliko se tvari najviše može otopiti, a ne koliko brzo." },
        { tekst: "masa otopine koja nastane otapanjem", objasnjenje: "Masa otopine je zbroj mase otapala i otopljene tvari. Topljivost je najveća masa tvari koja se otopi u 100 g otapala." }
      ]
    },
    {
      id: "2.6-q08", vrsta: "razumijevanje",
      pitanje: "Topljivost bezvodnog bakrova(II) sulfata na 50 °C je 34 g. U 100 g vode na 50 °C staviš 50 g te tvari i dobro promiješaš. Kakva je otopina?",
      opcije: [
        { tekst: "zasićena, a na dnu je 16 g taloga", tocno: true, objasnjenje: "Točno. Otopi se samo 34 g, koliko iznosi topljivost, a ostatak (16 g) ostaje na dnu kao talog." },
        { tekst: "prezasićena, jer je stavljeno više od topljivosti", objasnjenje: "Važno je koliko je otopljeno, a ne koliko je stavljeno: višak koji se ne otopi ostaje kao talog. Prezasićena otopina priprema se drukčije, npr. postupnim hlađenjem vruće zasićene otopine." },
        { tekst: "nezasićena", objasnjenje: "Nezasićena otopina ima manje otopljene tvari od topljivosti. Ovdje je otopljeno točno 34 g, a višak leži na dnu." }
      ]
    },
    {
      id: "2.6-q09", vrsta: "razumijevanje",
      pitanje: "Što prikazuje crtež?",
      crtez: {
        okvir: "casa",
        cestice: [
          { atomi: ["O", "H", "H"], broj: 12, raspored: "tekuce" },
          { atomi: ["X"], broj: 4, raspored: "tekuce" },
          { atomi: ["X"], broj: 6, raspored: "dno" }
        ],
        natpis: "Čestice tvari X (plavo-sive) u vodi; dio ih leži na dnu i ne otapa se ni uz miješanje."
      },
      opcije: [
        { tekst: "zasićenu otopinu tvari X s talogom", tocno: true, objasnjenje: "Točno. Otapalo je otopilo onoliko tvari koliko iznosi topljivost, a višak leži na dnu kao talog." },
        { tekst: "nezasićenu otopinu", objasnjenje: "U nezasićenoj otopini sva bi se dodana tvar otopila. Ovdje se talog ne otapa ni uz miješanje, pa je otopina zasićena." },
        { tekst: "prezasićenu otopinu", objasnjenje: "Prezasićena otopina nema talog: u njoj je otopljeno više od topljivosti. Kad bi se iz nje izdvojio višak, ostala bi zasićena otopina s talogom – kao na crtežu." }
      ]
    },
    {
      id: "2.6-q10", vrsta: "razumijevanje",
      pitanje: "U zasićenu otopinu kuhinjske soli dodaš žličicu šećera i promiješaš. Što će se dogoditi?",
      opcije: [
        { tekst: "Šećer će se otopiti – otopina je zasićena samo solju.", tocno: true, objasnjenje: "Točno. Zasićenost se odnosi na jednu tvar. Šećer ima svoju topljivost, pa se u toj vodi i dalje otapa." },
        { tekst: "Šećer će ostati na dnu, jer je voda „puna“.", objasnjenje: "Voda nije „puna“ za svaku tvar. Zasićena je samo solju, a šećer se u njoj još otapa." },
        { tekst: "Šećer će istisnuti sol, pa će se sol izdvojiti kao talog.", objasnjenje: "Pri otapanju šećera sol ne ispada iz otopine na taj način. Šećer se jednostavno otopi." }
      ]
    },
    {
      id: "2.6-q11", vrsta: "razumijevanje",
      pitanje: "Prema krivuljama topljivosti u udžbeniku (slika 3.), koja je sol najbolje topljiva u vodi na 20 °C?",
      opcije: [
        { tekst: "natrijev klorid", tocno: true, objasnjenje: "Točno. Na 20 °C njegova je krivulja najviša (oko 36 g u 100 g vode)." },
        { tekst: "kalijev nitrat", objasnjenje: "Na 20 °C kalijev nitrat ima topljivost tek oko 30 g. Najbolje je topljiv na višim temperaturama, jer njegova krivulja strmo raste – na 50 °C to je 80 g." },
        { tekst: "bezvodni bakrov(II) sulfat", objasnjenje: "Na 20 °C njegova je topljivost oko 20 g, mnogo manja od topljivosti natrijeva klorida." },
        { tekst: "kalijev sulfat", objasnjenje: "Kalijev sulfat ima najnižu krivulju – na 20 °C oko 10 g." }
      ]
    },
    {
      id: "2.6-q12", vrsta: "razumijevanje",
      pitanje: "Koja je tvrdnja o topljivosti i temperaturi točna?",
      opcije: [
        { tekst: "Za većinu čvrstih tvari topljivost raste s temperaturom, ali ne za sve.", tocno: true, objasnjenje: "Točno. Kod litijeva sulfata topljivost s temperaturom pada, a kod natrijeva klorida gotovo se ne mijenja." },
        { tekst: "Topljivost svih tvari raste s temperaturom.", objasnjenje: "Ne vrijedi za sve. Na krivulji litijeva sulfata topljivost pada, a topljivost plinova u vodi na višoj temperaturi je manja." },
        { tekst: "Topljivost plinova raste s temperaturom.", objasnjenje: "Obrnuto: topljivost plinova u vodi manja je na povišenoj temperaturi. Zato je ljeti u toploj vodi manje kisika." },
        { tekst: "Topljivost ne ovisi o temperaturi, samo o miješanju.", objasnjenje: "Miješanje samo ubrzava otapanje. Koliko se najviše može otopiti, ovisi o temperaturi." }
      ]
    },
    {
      id: "2.6-q13", vrsta: "razumijevanje",
      pitanje: "Šećer u čaju dugo i snažno miješaš. Što time postižeš?",
      opcije: [
        { tekst: "Šećer se brže otapa, ali ga se ne može otopiti više nego inače.", tocno: true, objasnjenje: "Točno. Miješanje dovodi novu vodu do kristala i ubrzava otapanje, ali topljivost ne mijenja." },
        { tekst: "Povećavaš topljivost šećera.", objasnjenje: "Topljivost ovisi npr. o temperaturi i vrsti tvari, a ne o miješanju. Miješanje utječe samo na brzinu." },
        { tekst: "Zagrijavaš čaj pa se šećer tali.", objasnjenje: "Miješanje čaj praktički ne zagrijava, a šećer se ionako ne tali nego otapa." }
      ]
    },
    {
      id: "2.6-q14", vrsta: "razumijevanje",
      pitanje: "Grijač za ruke „klikneš“ i tekućina u njemu naglo se pretvori u kristale i zagrije. Kakva je otopina bila u grijaču prije klika?",
      opcije: [
        { tekst: "prezasićena", tocno: true, objasnjenje: "Točno. U njoj je bilo otopljeno više tvari nego što iznosi topljivost, a klik je pokrenuo naglo izdvajanje viška u obliku kristala." },
        { tekst: "zasićena", objasnjenje: "Iz zasićene otopine ne bi se naglo izdvojilo mnogo kristala: u njoj je otopljeno točno onoliko koliko iznosi topljivost." },
        { tekst: "nezasićena", objasnjenje: "Nezasićena otopina mogla bi otopiti još tvari, pa se iz nje kristali ne bi izdvojili." },
        { tekst: "To nije otopina nego rastaljena tvar koja se smrzava.", objasnjenje: "I kristalizacija tekućine (pa i smrzavanje vode) oslobađa toplinu, ali ovdje se ne skrućuje rastaljena tvar: u grijaču je otopina natrijeva acetata u vodi, a kristali nastaju jer se iz nje izdvaja višak otopljene tvari." }
      ]
    },
    {
      id: "2.6-q15", vrsta: "razumijevanje",
      pitanje: "Zašto se u gaziranom soku pojave mjehurići čim otvoriš bocu?",
      opcije: [
        { tekst: "Tlak padne, a topljivost plina u vodi pri nižem tlaku je manja, pa višak plina izlazi.", tocno: true, objasnjenje: "Točno. Ugljikov dioksid bio je otopljen pod povišenim tlakom. Kad tlak padne, višak plina izlazi iz otopine u mjehurićima." },
        { tekst: "Kroz otvor uđe zrak i stvori mjehuriće.", objasnjenje: "Mjehurići nastaju u cijelom soku, a nisu od zraka nego od ugljikova dioksida koji je bio otopljen u soku." },
        { tekst: "Otvaranjem počne kemijska reakcija u kojoj nastaje plin.", objasnjenje: "Plin nije nastao, nego je cijelo vrijeme bio otopljen u soku. Izlazi zato što mu je topljivost pri nižem tlaku manja." }
      ]
    },
    {
      id: "2.6-q16", vrsta: "pojam",
      pitanje: "Što je otapanje?",
      opcije: [
        { tekst: "kemijski proces u kojem čestice šećera i vode stvaraju novu tvar", objasnjenje: "Otapanje je fizikalan proces: ne nastaje nova tvar. Čestice šećera i vode samo se pomiješaju, a kad voda ishlapi, šećer ostaje isti." },
        { tekst: "fizikalan proces miješanja čestica dviju ili više različitih tvari na razini čestica", tocno: true, objasnjenje: "Točno. Kristal se usitni do pojedinačnih čestica koje se pomiješaju s česticama otapala, a nastala homogena smjesa je otopina." },
        { tekst: "fizikalan proces prijelaza čvrste tvari u tekuću pri zagrijavanju", objasnjenje: "To je taljenje. Pri taljenju sudjeluje samo jedna tvar, a pri otapanju se miješaju čestice dviju različitih tvari." },
        { tekst: "fizikalan proces odjeljivanja tekućine od čvrste tvari isparavanjem", objasnjenje: "To je destilacija, a ne otapanje: ona razdvaja otopinu, a otapanje tvari miješa." }
      ]
    },
    {
      id: "2.6-q17", vrsta: "pojam",
      pitanje: "Kristal šećera u dodiru s vodom usitni se do pojedinačnih čestica koje se okruže molekulama vode. Kako se naziva dobivena homogena smjesa?",
      opcije: [
        { tekst: "heterogena smjesa", objasnjenje: "U heterogenoj smjesi (npr. pijesak u vodi) sastojci se mogu razlikovati, a ovdje su čestice šećera potpuno raspršene među česticama vode." },
        { tekst: "destilat", objasnjenje: "Destilat je tekućina dobivena kondenzacijom pare pri destilaciji. Nije smjesa nastala otapanjem." },
        { tekst: "otopina", tocno: true, objasnjenje: "Točno. Homogena smjesa nastala otapanjem naziva se otopina, ovdje vodena otopina šećera." },
        { tekst: "talog", objasnjenje: "Talog je neotopljena tvar koja ostane na dnu posude. U otopini su sve čestice šećera raspršene u vodi." }
      ]
    },
    {
      id: "2.6-q18", vrsta: "pojam",
      pitanje: "Što je otapalo?",
      opcije: [
        { tekst: "tvar koja je u otopini prisutna u manjoj količini", objasnjenje: "To je otopljena tvar. Otapalo je ona tekućina koje u otopini ima najviše." },
        { tekst: "tekućina koja nastaje hlađenjem pare pri destilaciji", objasnjenje: "To je destilat. Otapalo je sastojak otopine, a ne produkt destilacije." },
        { tekst: "ona tekućina koje ima najviše u otopini", tocno: true, objasnjenje: "Točno. U ledenom čaju otapalo je voda, a u parfemu alkohol." },
        { tekst: "uvijek voda, jer druge tekućine ne mogu otapati tvari", objasnjenje: "Voda je najčešće otapalo u prirodi, ali kemičari se koriste i alkoholom i benzinom. U parfemu je otapalo alkohol." }
      ]
    },
    {
      id: "2.6-q19", vrsta: "pojam",
      pitanje: "Što je jodna tinktura?",
      opcije: [
        { tekst: "otopina joda u vodi koja se koristi kao dezinfekcijsko sredstvo", objasnjenje: "Jod se u vodi otapa jako slabo. Bolje je topljiv u alkoholu, zato je jodna tinktura otopina u alkoholu." },
        { tekst: "heterogena smjesa kristala joda i alkohola koja se protrese prije uporabe", objasnjenje: "Jod se u alkoholu otopi, pa nastaje homogena smjesa – otopina, a ne heterogena smjesa s kristalima." },
        { tekst: "smeđa otopina u kojoj je jod otapalo, a alkohol otopljena tvar", objasnjenje: "Alkohola ima najviše pa je on otapalo, a jod je otopljena tvar. Tvari u otopini ne smiju se zamijeniti." },
        { tekst: "smeđa otopina joda u alkoholu koja se koristi kao dezinfekcijsko sredstvo", tocno: true, objasnjenje: "Točno. Jod je bolje topljiv u alkoholu, a nastala smeđa otopina koristi se u medicini kao dezinfekcijsko sredstvo." }
      ]
    },
    {
      id: "2.6-q20", vrsta: "pojam",
      pitanje: "Od čega ovisi topljivost tvari u nekom otapalu?",
      opcije: [
        { tekst: "o temperaturi i jačini miješanja, ali ne o vrsti tvari", objasnjenje: "Vrsta otapala i otopljene tvari jako utječe na topljivost, a miješanje samo ubrzava otapanje: ne mijenja koliko se najviše može otopiti." },
        { tekst: "o temperaturi, vrsti otapala i otopljene tvari te o boji i obliku posude", objasnjenje: "Boja i oblik posude ne utječu na topljivost. Točno je da ovisi o temperaturi te o vrsti otapala i otopljene tvari, ali tu su još količina otapala i tlak." },
        { tekst: "o temperaturi, vrsti otapala i otopljene tvari, količini otapala i tlaku", tocno: true, objasnjenje: "Točno. Topljivost je bolja ako su tvari koje miješamo slične po svojim svojstvima." },
        { tekst: "o vrsti otapala i otopljene tvari, ali ne o temperaturi ni tlaku", objasnjenje: "Temperatura i tlak utječu na topljivost: za većinu čvrstih tvari raste s temperaturom, a topljivost plinova veća je pri povišenom tlaku." }
      ]
    },
    {
      id: "2.6-q21", vrsta: "pojam",
      pitanje: "U pokusu 3. otapa se limunska kiselina (73 g u 100 g vode pri 20 °C). Što iz pokusa zaključujemo?",
      opcije: [
        { tekst: "Pri otapanju se otopina zagrijava, a povećanjem temperature topljivost limunske kiseline raste.", objasnjenje: "Otopina se pri otapanju limunske kiseline hladi, ne zagrijava. Točno je samo da topljivost raste s temperaturom." },
        { tekst: "Pri otapanju se otopina hladi, a povećanjem temperature topljivost limunske kiseline raste.", tocno: true, objasnjenje: "Točno. Otopina se hladi, a limunska kiselina je kao većina čvrstih tvari bolje topljiva na višoj temperaturi." },
        { tekst: "Pri otapanju se otopina hladi, a povećanjem temperature topljivost limunske kiseline pada.", objasnjenje: "Hlađenje otopine je točno, ali topljivost limunske kiseline s temperaturom raste (pada kod plinova)." },
        { tekst: "Pri otapanju se otopina ne mijenja, a topljivost ne ovisi o temperaturi.", objasnjenje: "Topljivost ovisi o temperaturi, a otopina se pri otapanju limunske kiseline osjetno hladi." }
      ]
    },
    {
      id: "2.6-q22", vrsta: "pojam",
      pitanje: "Topljivost se može iskazati i masenim udjelom otopljene tvari u zasićenoj otopini (m<sub>1</sub> – masa otapala, m<sub>2</sub> – masa otopljene tvari). Koja je formula točna?",
      opcije: [
        { tekst: "w<sub>sat</sub> = m<sub>2</sub> / m<sub>1</sub>", objasnjenje: "To bi bio omjer mase tvari i mase samog otapala. Maseni udio se računa u odnosu na masu cijele otopine, m<sub>1</sub> + m<sub>2</sub>." },
        { tekst: "w<sub>sat</sub> = m<sub>1</sub> / (m<sub>1</sub> + m<sub>2</sub>)", objasnjenje: "To je maseni udio otapala. Za otopljenu tvar u brojniku treba biti njezina masa, m<sub>2</sub>." },
        { tekst: "w<sub>sat</sub> = (m<sub>1</sub> + m<sub>2</sub>) / m<sub>2</sub>", objasnjenje: "Tako bi udio bio veći od 1, što je nemoguće: dio ne može biti veći od cjeline." },
        { tekst: "w<sub>sat</sub> = m<sub>2</sub> / (m<sub>1</sub> + m<sub>2</sub>)", tocno: true, objasnjenje: "Točno. Masa otopljene tvari dijeli se masom otopine (otapalo + otopljena tvar). U postocima: 100 · w<sub>sat</sub>." }
      ]
    },
    {
      id: "2.6-q23", vrsta: "pojam",
      pitanje: "Koja definicija opisuje nezasićenu otopinu?",
      opcije: [
        { tekst: "ima točno onoliku masu otopljene tvari koliko iznosi topljivost te tvari na zadanoj temperaturi", objasnjenje: "To je zasićena otopina. Nezasićena otopina ima manje otopljene tvari od topljivosti." },
        { tekst: "ima manju masu otopljene tvari od topljivosti te tvari na zadanoj temperaturi", tocno: true, objasnjenje: "Točno. Takva otopina može otopiti još tvari, a dodana tvar se otopi." },
        { tekst: "ima veću masu otopljene tvari od topljivosti te tvari na zadanoj temperaturi", objasnjenje: "To je prezasićena otopina. Nezasićena ima manje otopljene tvari od topljivosti." },
        { tekst: "ima manju masu otapala od mase otopljene tvari na zadanoj temperaturi", objasnjenje: "Otapala je u otopini najviše, a o zasićenosti odlučuje topljivost, ne omjer masa otapala i otopljene tvari." }
      ]
    },
    {
      id: "2.6-q24", vrsta: "pojam",
      pitanje: "Što vrijedi za zasićenu otopinu?",
      opcije: [
        { tekst: "Sadrži manju masu otopljene tvari od topljivosti te tvari na zadanoj temperaturi, pa se dodana tvar još otapa.", objasnjenje: "To opisuje nezasićenu otopinu. Zasićena otopina ne može otopiti još tvari." },
        { tekst: "Ne može imati talog na dnu posude, jer je sva tvar u njoj već potpuno otopljena.", objasnjenje: "Može: ako dodamo još tvari, ona se ne otapa nego ostaje na dnu posude kao talog." },
        { tekst: "Sadrži točno onoliku masu otopljene tvari koliko iznosi topljivost, a dodana tvar ostaje kao talog.", tocno: true, objasnjenje: "Točno. Zasićena otopina je „puna“ za tu tvar na toj temperaturi." },
        { tekst: "Sadrži više otopljene tvari od topljivosti te tvari na zadanoj temperaturi, a talog na dnu ne postoji.", objasnjenje: "To je prezasićena otopina. Zasićena sadrži točno onoliko koliko iznosi topljivost." }
      ]
    },
    {
      id: "2.6-q25", vrsta: "pojam",
      pitanje: "Što je prezasićena otopina?",
      opcije: [
        { tekst: "otopina u kojoj se dodana tvar ne otapa nego ostaje na dnu kao talog", objasnjenje: "To je zasićena otopina s talogom. U prezasićenoj otopini sve je otopljeno, ali više nego što iznosi topljivost." },
        { tekst: "otopina koja ima više otapala nego otopljene tvari", objasnjenje: "To vrijedi za gotovo svaku otopinu jer je otapala najviše. Prezasićenost se mjeri prema topljivosti, ne prema omjeru sastojaka." },
        { tekst: "otopina koja sadrži manje otopljene tvari od topljivosti te tvari na zadanoj temperaturi", objasnjenje: "To je nezasićena otopina. Prezasićena sadrži više otopljene tvari od topljivosti." },
        { tekst: "otopina koja sadrži više otopljene tvari od topljivosti te tvari na zadanoj temperaturi", tocno: true, objasnjenje: "Točno. Takva otopina nije stabilna: pri naglom poticaju (npr. klik u grijaču za ruke) višak se izdvoji u kristalima." }
      ]
    },
    {
      id: "2.6-q26", vrsta: "pojam",
      pitanje: "Kako se priprema prezasićena otopina natrijeva acetata?",
      opcije: [
        { tekst: "Zasićenoj otopini doda se još tvari na istoj temperaturi i dugo se miješa.", objasnjenje: "Na istoj temperaturi dodana tvar ostaje kao talog, pa dobijemo zasićenu otopinu s talogom, a ne prezasićenu." },
        { tekst: "Zasićena otopina s talogom zagrije se, otopi se još tvari, pa se postupno hladi.", tocno: true, objasnjenje: "Točno. Na višoj temperaturi topljivost raste, pa se otopi više tvari. Pri postupnom hlađenju višak ostaje otopljen." },
        { tekst: "Vruća zasićena otopina naglo se ohladi u posudi s ledenom vodom.", objasnjenje: "Pri naglom hlađenju otopina izbaci suvišak otopljene tvari u obliku taloga ili kristala. Hlađenje mora biti postupno." },
        { tekst: "Nezasićenoj otopini doda se još otapala i dobro se promiješa.", objasnjenje: "Dodavanjem otapala otopina postaje još nezasićenija. Za prezasićenu treba zagrijati, otopiti više tvari i postupno hladiti." }
      ]
    },
    {
      id: "2.6-q27", vrsta: "pojam",
      pitanje: "Koja je tvrdnja o topljivosti plinova u vodi točna?",
      opcije: [
        { tekst: "Veća je na povišenoj temperaturi, a veća i pri povišenom tlaku.", objasnjenje: "Povišena temperatura smanjuje topljivost plinova. Zato ljeti u toploj vodi ima manje kisika." },
        { tekst: "Manja je na povišenoj temperaturi, a veća pri povišenom tlaku.", tocno: true, objasnjenje: "Točno. Zato topao gazirani sok brže gubi plin, a plin se u boci drži pod povišenim tlakom." },
        { tekst: "Manja je na povišenoj temperaturi, a manja i pri povišenom tlaku.", objasnjenje: "Povišen tlak povećava topljivost plinova. Zato se u zatvorenu bocu soka može otopiti mnogo ugljikova dioksida." },
        { tekst: "Veća je na povišenoj temperaturi, a manja pri povišenom tlaku.", objasnjenje: "Obje su tvrdnje obrnute: temperatura smanjuje, a tlak povećava topljivost plinova u vodi." }
      ]
    },
    {
      id: "2.6-q28", vrsta: "pojam",
      pitanje: "Prema tablici 1. u udžbeniku, koja od ovih tvari ima najveću topljivost u 100 g vode na 50 °C?",
      opcije: [
        { tekst: "natrijev klorid", objasnjenje: "Topljivost natrijeva klorida na 50 °C je 39 g, a kalijeva nitrata 80 g." },
        { tekst: "kalijev nitrat", tocno: true, objasnjenje: "Točno. Na 50 °C topljivost kalijeva nitrata je 80 g, najveća od svih navedenih." },
        { tekst: "litijev sulfat", objasnjenje: "Topljivost litijeva sulfata na 50 °C je samo 24,8 g, a topljivost mu s temperaturom pada." },
        { tekst: "kalijev sulfat", objasnjenje: "Kalijev sulfat ima najmanju topljivost, samo 15 g u 100 g vode na 50 °C." }
      ]
    },
    {
      id: "2.6-q29", vrsta: "pojam",
      pitanje: "Na krivulji topljivosti neke soli točka leži ispod krivulje. Kakvu otopinu prikazuje?",
      opcije: [
        { tekst: "zasićenu", objasnjenje: "Zasićenu otopinu prikazuje točka na krivulji, jer krivulja pokazuje upravo najveću masu koja se pri toj temperaturi može otopiti." },
        { tekst: "prezasićenu", objasnjenje: "Prezasićenu otopinu prikazuje otopljena masa iznad krivulje, jer je tamo otopljeno više od topljivosti." },
        { tekst: "nezasićenu", tocno: true, objasnjenje: "Točno. Ispod krivulje otopljeno je manje od topljivosti pri toj temperaturi, pa se još tvari može otopiti." }
      ]
    }
  ],

  kartice: [
    { id: "2.6-k01", prednja: "Što je otapanje?", straznja: "Fizikalan proces miješanja čestica dviju ili više različitih tvari na razini čestica." },
    { id: "2.6-k02", prednja: "Šećer u čaju: tali se ili otapa? Zašto?", straznja: "Otapa se: čestice šećera raziđu se među česticama vode (dvije različite tvari). Taljenje je prijelaz jedne tvari iz čvrstog u tekuće stanje." },
    { id: "2.6-k03", prednja: "Što je otopina? Je li pijesak u vodi otopina?", straznja: "Otopina je homogena smjesa nastala otapanjem. Pijesak u vodi nije otopina, nego heterogena smjesa." },
    { id: "2.6-k04", prednja: "Otapalo i otopljena tvar?", straznja: "Otapalo je tekućina koje u otopini ima najviše. Otopljena tvar je prisutna u manjoj količini (čvrsta, tekuća ili plinovita; može ih biti više)." },
    { id: "2.6-k05", prednja: "Tri najčešća otapala? Kada je topljivost bolja?", straznja: "Voda, alkohol i benzin. Topljivost je bolja ako su tvari slične po svojim svojstvima (mast u benzinu, jod u alkoholu)." },
    { id: "2.6-k06", prednja: "Destilacija i destilat?", straznja: "Destilacija odvaja otapalo od otopljene čvrste tvari: tekućina isparava i ponovno se kondenzira. Destilat je kondenzirana tekućina u Erlenmeyerovoj tikvici." },
    { id: "2.6-k07", prednja: "Što je topljivost tvari?", straznja: "Maksimalna masa tvari topljiva u 100 g otapala (na određenoj temperaturi). Pazi: 100 g otapala, ne otopine." },
    { id: "2.6-k08", prednja: "Formula za w<sub>sat</sub>?", straznja: "w<sub>sat</sub> = m<sub>2</sub> / (m<sub>1</sub> + m<sub>2</sub>); m<sub>1</sub> – masa otapala, m<sub>2</sub> – masa otopljene tvari. U postocima: 100 · w<sub>sat</sub>." },
    { id: "2.6-k09", prednja: "Nezasićena, zasićena, prezasićena?", straznja: "Nezasićena: manje otopljene tvari od topljivosti. Zasićena: točno koliko iznosi topljivost (dodana tvar ostaje kao talog). Prezasićena: više od topljivosti." },
    { id: "2.6-k10", prednja: "Kako se priprema prezasićena otopina?", straznja: "Npr. ovako: zasićena otopina s talogom zagrije se i u njoj otopi još tvari. Vruća zasićena otopina zatim se postupno hladi – inače naglo izbaci suvišak kao talog ili kristale." },
    { id: "2.6-k11", prednja: "Kako topljivost ovisi o temperaturi?", straznja: "Za većinu čvrstih tvari raste s temperaturom (ali npr. litijevu sulfatu pada). Topljivost plinova u vodi na višoj temperaturi je manja." },
    { id: "2.6-k12", prednja: "Kako tlak utječe na topljivost plinova?", straznja: "Topljivost plinova u vodi veća je pri povišenom tlaku. Zato otvoren gazirani sok zašišti." },
    { id: "2.6-k13", prednja: "Što je pijesak u vodi (vrsta smjese)?", straznja: "Primjer heterogene smjese.<br><i>Zašto:</i> voda ne odvaja čestice pijeska, pa zrnca ostaju vidljiva i talože se na dnu." },
    { id: "2.6-k14", prednja: "Kako nazivamo glukozu otopljenu u vodi?", straznja: "Kažemo da se glukoza otopila u vodi. Dobivena tekućina je homogena smjesa i nazivamo ju vodenom otopinom glukoze.<br><i>Zašto:</i> čestice glukoze raspršene su među česticama vode, pa se sastojci ne mogu razlikovati." },
    { id: "2.6-k15", prednja: "Što je otapalo?", straznja: "Ona tekućina koje ima najviše u otopini; u ledenom čaju voda, a u parfemu alkohol.<br><i>Zašto:</i> u ledenom čaju vode ima najviše pa je ona otapalo, a šećer i ostalo su otopljene tvari." },
    { id: "2.6-k16", prednja: "Što je otopljena tvar?", straznja: "Sastojak otopine prisutan u manjoj količini; može biti čvrsta, tekuća ili plinovita, a otopina može imati i više otopljenih tvari.<br><i>Zašto:</i> u parfemu su voda i mirisne tvari otopljene tvari, jer je alkohola najviše." },
    { id: "2.6-k17", prednja: "Što je jodna tinktura?", straznja: "Smeđa otopina joda u alkoholu, koja se u medicini koristi kao dezinfekcijsko sredstvo.<br><i>Zašto:</i> jod je bolje topljiv u alkoholu, jer je topljivost bolja ako su tvari slične po svojstvima." },
    { id: "2.6-k18", prednja: "Što zaključujemo iz pokusa s limunskom kiselinom?", straznja: "U 100 g vode pri 20 °C otapa se 73 g limunske kiseline; pri otapanju se otopina hladi, a povećanjem temperature topljivost raste.<br><i>Zašto:</i> za većinu čvrstih tvari topla voda može otopiti veću masu tvari u 100 g nego hladna." },
    { id: "2.6-k19", prednja: "Što je krivulja topljivosti?", straznja: "Prikaz kako topljivost tvari ovisi o temperaturi: ispod krivulje je nezasićena, na krivulji zasićena, a iznad (otopljena masa) prezasićena otopina.<br><i>Zašto:</i> točka na krivulji pokazuje najveću masu koja se pri toj temperaturi može otopiti u 100 g vode." },
    { id: "2.6-k20", prednja: "Kolike su topljivosti nekih tvari u 100 g vode na 50 °C?", straznja: "Kalijev nitrat 80 g, natrijev klorid 39 g, bezvodni bakrov(II) sulfat 34 g, kalijev sulfat 15 g, litijev sulfat 24,8 g.<br><i>Zašto:</i> svaka tvar ima svoju topljivost, jer se njezine čestice drukčije slažu s česticama vode." },
    { id: "2.6-k21", prednja: "Što je topljivost kao maseni udio?", straznja: "Topljivost se iskazuje i masenim udjelom otopljene tvari u zasićenoj otopini na određenoj temperaturi, 100 · w<sub>sat</sub>.<br><i>Zašto:</i> u nazivniku je masa cijele otopine (m<sub>1</sub> + m<sub>2</sub>), a ne samo otapala." },
    { id: "2.6-k22", prednja: "Kako temperatura utječe na kisik otopljen u plitkim vodama ljeti?", straznja: "Topljivost plinova u vodi manja je na povišenoj temperaturi, što otežava disanje živih bića u takvoj vodi.<br><i>Zašto:</i> na višoj temperaturi čestice plina lakše izlaze iz vode u zrak." },
    { id: "2.6-k23", prednja: "Što je prezasićena otopina?", straznja: "Otopina koja sadrži više otopljene tvari od topljivosti te tvari na zadanoj temperaturi.<br><i>Zašto:</i> nastaje postupnim hlađenjem vruće zasićene otopine, a pri naglom hlađenju višak se izdvoji kao talog ili kristali." },
    { id: "2.6-k24", prednja: "Što je zasićena otopina?", straznja: "Otopina koja sadrži točno onoliku masu otopljene tvari koliko iznosi topljivost te tvari na zadanoj temperaturi; dodana tvar ostaje na dnu kao talog.<br><i>Zašto:</i> otapalo na toj temperaturi ne može zadržati više čestica te tvari." }
  ]
});
