/* Lekcija 2.3 Podjela tvari (udzbenik str. 34–36).
   Definicije u "ime" prepisane su doslovno iz udzbenika; ostali tekst je vlastiti. */
KEMIJA.lekcija({
  tema: 2, oznaka: "2.3", naslov: "Podjela tvari", stranice: "34–36",

  zagonetke: [
    {
      id: "2.3-z01",
      zagonetka: "Limunadu svatko radi po svom: netko stavi više šećera, netko više limuna, netko više vode – i uvijek je to limunada. Može li tako i voda imati „malo više kisika“ ili „malo manje vodika“, a da i dalje bude voda?",
      nagadanje: [
        "Može – ovisi o tome odakle je voda.",
        "Ne može – voda je uvijek građena jednako.",
        "Može, ako je dovoljno zagrijemo."
      ],
      zasto: "Limunada je <b>smjesa</b>: čestice vode, šećera i limunova soka u njoj su samo pomiješane, i to u bilo kojem omjeru. Čista voda je <b>čista tvar</b>: sve su joj čestice jednake, a u svakoj je jedan atom kisika povezan s dva atoma vodika – u čaši, u oblaku i u ledu na Antarktici. Promijeniš li tu građu, to više nije voda: čestica s dva atoma vodika i dva atoma kisika je vodikov peroksid, posve druga tvar. Zato kemičari tvari najprije dijele na <b>čiste tvari</b>, koje imaju stalan sastav, i <b>smjese</b>, kojima se sastav može mijenjati.",
      crtez: {
        okvir: "casa",
        cestice: [{ atomi: ["O", "H", "H"], broj: 14, raspored: "tekuce" }],
        natpis: "Čista voda: sve su čestice jednake – u svakoj je jedan atom kisika (crveno) i dva atoma vodika (bijelo)."
      },
      ime: [
        { pojam: "podjela tvari", definicija: "Pogledamo li oko sebe, uočit ćemo bogatstvo raznolikosti tvari. Kako bi se snašli u toj raznolikosti, kemičari na temelju zajedničkih svojstava tvari dijele u skupine. Shematskim je prikazom predstavljena podjela tvari na osnovne skupine: <b>čiste tvari</b> i <b>smjese tvari</b> te njihova podjela na podskupine." },
        { pojam: "čiste tvari", definicija: "Čiste tvari dijelimo na <b>elementarne tvari</b> i <b>kemijske spojeve</b>. Zajedničko je svojstvo čistih tvari <b>točno određen</b> i <b>stalan sastav</b>." }
      ],
      provjeri: {
        pitanje: "Šećer iz vrećice i čaj s medom – što je od toga čista tvar, a što smjesa? Kako to znaš?",
        odgovor: "Konzumni šećer je čista tvar: svi su kristalići građeni od jednakih čestica šećera, i to uvijek istih. Čaj s medom je smjesa: vode, tvari iz čaja i meda može biti više ili manje, a to je i dalje čaj s medom. Shema iz udžbenika: <b>tvari</b> → <b>čiste tvari</b> (elementarne tvari i kemijski spojevi) i <b>smjese tvari</b> (heterogene i homogene)."
      }
    },
    {
      id: "2.3-z02",
      zagonetka: "Srednjovjekovni alkemičari stoljećima su pokušavali od olova ili bakra napraviti zlato. Talili su, miješali, žarili, otapali u kiselinama – i nikad nisu uspjeli. Zašto?",
      nagadanje: [
        "Nisu imali dovoljno jaku vatru.",
        "Nijedan kemijski postupak ne može od jednog elementa napraviti drugi.",
        "Nisu znali pravi recept."
      ],
      zasto: "Zlato, olovo i bakar su <b>elementarne tvari</b> (elementi). Komad bakra građen je od samo jedne vrste atoma – atoma bakra, a komad zlata samo od atoma zlata. Pri kemijskim promjenama atomi se mogu odvojiti od jednih atoma i povezati s drugima, ali atom bakra pritom ostaje atom bakra – ne može postati atom zlata. Zato se elementarna tvar kemijskim postupcima ne može rastaviti na jednostavnije tvari, a ni pretvoriti u neki drugi element. (Fizičari danas u golemim uređajima mogu promijeniti i sam atom, ali to nije kemijski postupak, a tako dobiveno zlato bilo bi neusporedivo skuplje od pravog.)",
      crtez: {
        okvir: "kutija",
        cestice: [{ atomi: ["Cu"], broj: 20, raspored: "resetka" }],
        natpis: "Bakar: sve su čestice isti atomi bakra. Kemijskim postupkom nijedan od njih ne postaje atom zlata."
      },
      ime: [
        { pojam: "elementarne tvari", definicija: "<b>Elementarne tvari ne možemo kemijskim postupcima rastaviti na jednostavnije tvari.</b>" },
        { pojam: "metali, nemetali i polumetali", definicija: "Elementarne tvari nalazimo u sva tri agregacijska stanja – čvrstom, tekućem i plinovitom. Prema značajkama elementarne tvari dijelimo na <b>metale, nemetale</b> i <b>polumetale</b>." }
      ],
      provjeri: {
        pitanje: "Brom je pri sobnoj temperaturi tekućina, kao i živa. Je li brom zato metal? Zašto?",
        odgovor: "Nije. Agregacijsko stanje samo po sebi ne odlučuje: elementarne tvari nalazimo u sva tri stanja, i među metalima i među nemetalima. Živa je tekući metal – sjajna je i dobro vodi struju i toplinu. Brom je tekući nemetal – tamna crvenosmeđa tekućina koja nije sjajna kao metal i ne vodi struju. Obje su iznimke u svojoj skupini: ostali metali su čvrsti, a ostali nemetali čvrsti ili plinoviti. Je li tvar metal ili nemetal, prosuđujemo po više svojstava zajedno."
      }
    },
    {
      id: "2.3-z03",
      zagonetka: "Mekom olovkom (npr. 6B) nacrtaš na papiru debelu, tamnu crtu. Na njezine krajeve prisloniš žice od baterije od 9 V i male svjetleće diode (LED) – i dioda može slabo zasvijetliti! (Uspijeva ako je crta kratka i jako tamna, a dioda okrenuta pravim smjerom.) Struja je prošla kroz crtu od olovke. Ali jezgra olovke je od grafita, a grafit je ugljik – nemetal. Zar nemetali ne vode struju?",
      nagadanje: [
        "U olovci je skriveno olovo – metal.",
        "Grafit je nemetal, ali iznimka: vodi struju.",
        "Struja je zapravo prošla kroz papir."
      ],
      zasto: "Olovka je dobila ime po olovu, ali olova u njoj nema: jezgra je od grafita pomiješanog s glinom, a grafit je oblik elementarne tvari ugljika – nemetala. Većina nemetala (npr. sumpor, jod, kisik) ne vodi struju, ali grafit je iznimka: atomi ugljika u njemu složeni su u tanke slojeve, a duž slojeva slobodno se gibaju sitne nabijene čestice (elektroni), slično kao u metalu. Isti atomi ugljika složeni drukčije daju dijamant, a on struju ne vodi. Između metala i nemetala su <b>polumetali</b>, npr. silicij: sjajan je kao metal, ali krhak, a vodljivost mu se može mijenjati dodavanjem sasvim malo drugih tvari – zato se od njega rade računalni čipovi.",
      ime: [
        { pojam: "metali (tablica 1.)", definicija: "• u standardnim uvjetima su u čvrstom agregacijskom stanju (izuzev žive koja je u tekućem agregacijskom stanju)<br>• većina metala sjajne su površine, srebrnosive boje (izuzev žutoga zlata i crvenkastosmeđega bakra)<br>• imaju visoko talište i vrelište<br>• dobri su vodiči topline i elektriciteta<br>• neki se mogu kovati, izvlačiti u žice ili tanke listove, valjati u limove<br>primjeri: željezo, zlato, bakar, magnezij, natrij, živa" },
        { pojam: "nemetali (tablica 1.)", definicija: "• u standardnim uvjetima su u čvrstom ili plinovitom agregacijskom stanju (izuzev tekućega broma)<br>• imaju niže talište i vrelište od metala<br>• ne provode toplinu (osim ugljika u obliku grafita)<br>• ne provode električnu struju (osim grafita)<br>primjeri: sumpor, kisik, dušik, klor, helij, ugljik, jod" }
      ],
      provjeri: {
        pitanje: "Nepoznata elementarna tvar je žuti prah koji se mrvi. Ne vodi struju, a tali se već na oko 115 °C. Je li to metal ili nemetal?",
        odgovor: "Nemetal – to je sumpor. Ne vodi struju, nije sjajan, ne da se kovati (mrvi se) i ima nisko talište. Pazi: sama žuta boja ništa ne dokazuje – i zlato je žuto, ali je sjajno, kovno, dobro vodi struju i tali se tek na 1064 °C."
      }
    },
    {
      id: "2.3-z04",
      zagonetka: "Učitelj pomiješa željezni prah i sumporni prah. Magnet iz te smjese lako izvuče željezo. Zatim u smjesu stavi užarenu željeznu žicu, smjesa se zažari i nastane siva tvar. Nju magnet više ne privlači – iako u njoj i dalje ima željeza. Kamo je nestala magnetičnost?",
      nagadanje: [
        "Sumpor je prekrio zrnca željeza pa magnet ne može do njih.",
        "Željezo i sumpor spojili su se u novu tvar s drukčijim svojstvima.",
        "Željezo je izgorjelo i nestalo."
      ],
      zasto: "U <b>smjesi</b> su zrnca željeza i zrnca sumpora samo izmiješana, pa sastojci zadržavaju svoja svojstva: željezo je sivo i magnetično, sumpor žut, a magnet izvuče željezo. Kad smjesu zagrijemo, atomi željeza i sumpora <b>reagiraju</b> i povezuju se u novu tvar, željezov(II) sulfid – <b>kemijski spoj</b> s novim svojstvima: siv je i nije magnetičan. Atomi željeza nisu nestali, ali su vezani uz atome sumpora, pa željeza kao tvari više nema i magnet nema što izvući. Spoj ima i <b>stalan sastav</b>: na svaki atom željeza dolazi jedan atom sumpora, po masi otprilike 7 g željeza na 4 g sumpora – a smjesu smo mogli složiti u bilo kojem omjeru.",
      crtez: {
        okvir: "kutija",
        cestice: [{ atomi: ["Fe", "S"], broj: 12, raspored: "resetka" }],
        natpis: "Model željezova(II) sulfida: atomi željeza (svijetlosivo) i sumpora (žuto) povezani su u novu tvar – na svaki atom željeza jedan atom sumpora."
      },
      alat: { ime: "laboratorij", nacin: "smjesa-spoj" },
      ime: [
        { pojam: "smjesa željeza i sumpora (pokus 1.)", definicija: "Željezo i sumpor dvije su različite elementarne tvari. Željezo je magnetičan metal sive boje. Sumpor je nemetal žute boje. Pomiješamo li željezo i sumpor, nastaje smjesa željeza i sumpora. U toj smjesi željezo je i dalje sivo i magnetično, a sumpor žute boje." },
        { pojam: "kemijski spoj (pokus 1.)", definicija: "Ako u smjesu stavimo užarenu željeznu žicu, željezo i sumpor reagiraju i nastaje nova tvar – željezov(II) sulfid. Ta je nova tvar <b>kemijski spoj</b> nastao spajanjem željeza i sumpora. Sive je boje i nije magnetična." },
        { pojam: "sastojci smjese (slika 2.)", definicija: "Miješanjem željeza i sumpora nastaje smjesa u kojoj sastojci zadržavaju svoja svojstva." }
      ],
      provjeri: {
        pitanje: "Učenik je pomiješao 10 g željeza i samo 4 g sumpora, pa je smjesu zagrijao. Hoće li magnet nakon pokusa ipak nešto privući? Zašto?",
        odgovor: "Hoće. Spoj ima stalan sastav: 4 g sumpora spoji se sa samo oko 7 g željeza. Preostala 3 g željeza nisu imala s čim reagirati i ostala su željezo, pomiješano s nastalim spojem – a to željezo magnet privlači. Nakon pokusa tako imamo smjesu željezova(II) sulfida i viška željeza.<br><i>Napomena: pokus izvodi samo učitelj. Pri zagrijavanju dio sumpora izgori i nastaje otrovan plin – zato je uz pokus u udžbeniku znak otrovnosti.</i>"
      },
      zamka: {
        id: "smjesa-spoj",
        naslov: "Smjesa ili kemijski spoj?",
        razlika: "U <b>smjesi</b> su tvari samo pomiješane: svaka zadržava svoja svojstva, mogu se pomiješati u bilo kojem omjeru i mogu se razdvojiti bez kemijske reakcije (magnet izvuče željezo). U <b>kemijskom spoju</b> atomi su povezani u novu tvar s novim svojstvima, sastav mu je stalan, a na jednostavnije tvari može se rastaviti samo kemijskim postupkom. Pazi: spoj nije „jako dobro izmiješana smjesa“. I kad su željezo i sumpor samljeveni u najsitniji prah i savršeno izmiješani, to je i dalje smjesa – magnet će izvući željezo.",
        pitanje: "Šećer otopljen u vodi – je li to smjesa ili kemijski spoj? Kako znaš?",
        odgovor: "Smjesa. Šećer i voda zadržavaju svoja svojstva (otopina je slatka i mokra), šećera može biti malo ili mnogo, a kad voda ishlapi, šećer ostane – razdvojili smo ih bez kemijske reakcije."
      }
    },
    {
      id: "2.3-z05",
      zagonetka: "Voda gasi vatru. A vodik je plin koji gori, a kisik plin koji podržava gorenje. Kemičari ipak kažu da je voda građena upravo od vodika i kisika. Kako to mogu dokazati – i zašto vodu ne mogu jednostavno „procijediti“ na vodik i kisik?",
      nagadanje: [
        "Ne mogu dokazati – to je samo pretpostavka.",
        "Vodu treba procijediti kroz jako gust filtar.",
        "Vodu treba rastaviti kemijskim postupkom, npr. električnom strujom."
      ],
      zasto: "Voda nije smjesa vodika i kisika nego <b>kemijski spoj</b>: u svakoj čestici vode atom kisika povezan je s dva atoma vodika. Ni filtar, ni magnet, ni isparavanje ne kidaju veze među atomima – čestica vode prođe kroz filtar cijela, a vodena para je i dalje voda. Potreban je <b>kemijski postupak</b>: kad kroz vodu (uz malo dodane tvari da bolje vodi struju) pustimo istosmjernu električnu struju, na jednoj elektrodi skuplja se vodik, a na drugoj kisik, vodika dvostruko više po volumenu. Voda se tako kemijskim postupkom rastavila na jednostavnije tvari posve drukčijih svojstava – zato je kemijski spoj.",
      ime: [
        { pojam: "kemijski spojevi", definicija: "<b>Kemijski spojevi su složene čiste tvari koje se kemijskim postupkom mogu rastaviti na jednostavnije tvari.</b>" },
        { pojam: "elektroliza", definicija: "Djelovanjem istosmjerne električne struje kemijski spoj voda razlaže se na dvije elementarne tvari – vodik i kisik. Taj kemijski postupak naziva se <b>elektroliza</b>. Tijekom učenja kemije upoznat ćete još nekoliko vrsta kemijskih postupaka rastavljanja kemijskih spojeva na jednostavnije tvari." }
      ],
      provjeri: {
        pitanje: "Nakon elektrolize u jednoj su epruveti vodik, a u drugoj kisik. Kako bi dokazao/la koji je koji plin?",
        odgovor: "Vodika ima dvostruko više po volumenu. Osim toga, kisik podržava gorenje: tinjajuća treščica u njemu se rasplamsa. Vodik gori: kad otvor epruvete s vodikom približimo plamenu, čuje se kratak prasak. (Te pokuse izvodi učitelj, uz zaštitne naočale.)"
      }
    },
    {
      id: "2.3-z06",
      zagonetka: "Zrak je najvećim dijelom dušik. Na čestičnom crtežu u udžbeniku svaka je čestica dušika nacrtana kao <b>dvije</b> spojene kuglice. Ako su dva atoma povezana – nije li dušik onda kemijski spoj?",
      nagadanje: [
        "Jest – dva povezana atoma čine spoj.",
        "Nije – oba su atoma ista, atomi dušika.",
        "Ovisi o tome je li dušik plin ili tekućina."
      ],
      zasto: "Je li tvar element ili spoj ne ovisi o broju atoma u čestici, nego o tome <b>jesu li ti atomi iste vrste</b>. U dušiku (N<sub>2</sub>) obje su kuglice atomi dušika, a sve su čestice jednake – to je elementarna tvar, kao i kisik (O<sub>2</sub>), vodik (H<sub>2</sub>), klor (Cl<sub>2</sub>) ili helij, čije su čestice pojedinačni atomi. Spoj nastaje tek kad su u istoj čestici povezani <b>različiti</b> atomi, kao u vodi (H<sub>2</sub>O). Na čestičnom crtežu zato pitaj redom: 1) Jesu li sve čestice jednake? Ako nisu – smjesa. 2) Ako jesu: ima li u čestici samo jedna vrsta atoma? Ako ima – elementarna tvar, a ako nema – kemijski spoj.",
      crtez: {
        okvir: "kutija",
        cestice: [{ atomi: ["N", "N"], broj: 8, raspored: "plin" }],
        natpis: "Elementarna tvar dušik (N₂), kao na str. 34: sve su čestice jednake, a u svakoj su dva ista atoma – atomi dušika (plavo)."
      },
      alat: { ime: "laboratorij", nacin: "razvrstavanje" },
      ime: [
        { pojam: "vrste tvari na čestičnim crtežima (problemsko pitanje)", definicija: "Čestični crteži (A-F) prikazuju različite vrste tvari: elementarnu tvar, kemijski spoj, smjesu elementarnih tvari, smjesu kemijskih spojeva te smjesu elementarne tvari i kemijskoga spoja." }
      ],
      provjeri: {
        pitanje: "Udžbenik na str. 36 ima šest čestičnih crteža, A–F. Razvrstaj ih: elementarna tvar, kemijski spoj, smjesa elementarnih tvari, smjesa kemijskih spojeva ili smjesa elementarne tvari i kemijskoga spoja.",
        odgovor: "A – pojedinačne ružičaste kuglice i parovi zelenih: dvije vrste čestica, svaka od samo jedne vrste atoma → <b>smjesa elementarnih tvari</b>.<br>B – čestice vode (crveno-bijele) i čestice od jednog sivog i dva crvena atoma: dvije vrste čestica, obje od različitih atoma → <b>smjesa kemijskih spojeva</b>.<br>C – samo parovi zelenih kuglica → <b>elementarna tvar</b>.<br>D – pojedinačne svijetloplave kuglice i čestice od jednog sivog i dva crvena atoma → <b>smjesa elementarne tvari i kemijskoga spoja</b>.<br>E – samo pojedinačne svijetloplave kuglice → <b>elementarna tvar</b>.<br>F – samo čestice vode → <b>kemijski spoj</b>."
      },
      zamka: {
        id: "element-molekula",
        naslov: "Dva atoma u čestici – element ili spoj?",
        razlika: "Broj atoma u čestici ne odlučuje. Odlučuje <b>vrsta</b> atoma. Dušik (N<sub>2</sub>), kisik (O<sub>2</sub>), vodik (H<sub>2</sub>) i klor (Cl<sub>2</sub>) imaju čestice od dva <b>ista</b> atoma – to su elementarne tvari. Voda (H<sub>2</sub>O) i ugljikov dioksid (CO<sub>2</sub>) imaju u čestici <b>različite</b> atome povezane zajedno – to su kemijski spojevi. Pazi i obrnuto: zrak sadrži atome dušika i kisika, ali nije spoj, jer oni nisu povezani u istoj čestici – zrak je smjesa.",
        pitanje: "Ozon (O<sub>3</sub>) ima tri atoma kisika u svakoj čestici. Je li ozon elementarna tvar ili kemijski spoj?",
        odgovor: "Elementarna tvar. U njegovoj su čestici samo atomi kisika, a sve su čestice jednake. Ozon je samo drugi oblik elementarne tvari kisika (onaj kojeg ima u ozonskom omotaču)."
      }
    },
    {
      id: "2.3-z07",
      zagonetka: "U kuhalu za vodu s vremenom se nakupi bijela kora – kamenac. Za glačalo na paru često se preporučuje destilirana voda, da se ne začepi kamencem. Obje su vode bistre i bez boje. Odakle kamenac u jednoj, a u drugoj ga nema?",
      nagadanje: [
        "Kamenac se odvaja od metala iz kojeg je kuhalo.",
        "U vodovodnoj vodi otopljene su tvari koje ostanu kad voda ispari.",
        "Destilirana voda je samo dulje prokuhana."
      ],
      zasto: "Vodovodna voda nije čista tvar nego <b>smjesa</b>: dok teče kroz tlo i stijene, u njoj se otope male količine različitih tvari, najviše spojeva kalcija i magnezija, raspršene u sitne čestice među česticama vode – zato ih ne vidimo. Kad se voda u kuhalu grije i isparava, dio tih tvari izdvaja se i nakuplja kao kamenac. <b>Destilirana</b> voda dobiva se tako da voda vrenjem ispari, a para se hlađenjem kondenzira: u paru odlaze samo čestice vode, a otopljene tvari ostaju u posudi. Zato je destilirana voda gotovo čista tvar, i kad ishlapi ili ispari, za njom ne ostaje ništa.",
      ime: [
        { pojam: "smjese tvari", definicija: "<b>Smjese tvari nastaju miješanjem dviju ili više tvari.</b> O vrstama i svojstvima smjesa detaljnije ćete se upoznati u temi koja slijedi." }
      ],
      provjeri: {
        pitanje: "Je li mineralna voda iz boce čista tvar?",
        odgovor: "Nije – to je smjesa. U njoj su otopljene različite tvari (minerali), a u gaziranoj i ugljikov dioksid. Na etiketi piše koliko je kojih tvari u litri vode, a te se količine razlikuju od izvora do izvora. Čista tvar ima točno određen i stalan sastav, a sastav mineralne vode nije stalan."
      }
    },
    {
      id: "2.3-z08",
      zagonetka: "Ako šećer predugo grijemo u tavi, najprije se rastali u smeđi karamel, a onda pocrni i zagori. Kuhinjska sol u istoj tavi ostaje bijela. Zašto šećer pocrni, a sol ne?",
      nagadanje: [
        "Šećer je slađi pa brže gori.",
        "U šećeru ima ugljika, a u soli nema.",
        "Sol je tvrđa od šećera."
      ],
      zasto: "Šećer je <b>organski spoj</b>: u njegovim su česticama povezani atomi ugljika, vodika i kisika. Kad ga jako zagrijemo, te se čestice raspadaju: vodik i kisik odlaze uglavnom kao vodena para, a zaostaje crni ugljik – zato šećer pocrni. Kuhinjska sol (natrijev klorid) je <b>anorganski spoj</b> građen od natrija i klora: u njoj nema ugljika koji bi zaostao kao crni trag, a tali se tek na 801 °C, mnogo više nego što se tava na štednjaku zagrije – zato ostaje bijela. Organskim spojevima zajedničko je to da u njima ima ugljika: glukoza, alkohol etanol, octena kiselina. (Ali ne obrnuto: ugljikov dioksid ima ugljik, a ubraja se u anorganske tvari.)",
      ime: [
        { pojam: "organski i anorganski spojevi", definicija: "Kemijske spojeve možemo podijeliti na <b>organske spojeve</b> i <b>anorganske spojeve</b>. Neki organski spojevi su glukoza, alkohol etanol, octena kiselina. Primjeri anorganskih spojeva su modra galica, natrijev klorid, voda." }
      ],
      provjeri: {
        pitanje: "Kriška kruha koja predugo ostane u tosteru pocrni. Što to govori o tvarima u kruhu?",
        odgovor: "Tvari u kruhu, npr. škrob i bjelančevine, organske su: u njihovim je česticama ugljik. Jakim zagrijavanjem te se čestice raspadaju i zaostaje crni ugljik. Kruh nije jedan spoj nego smjesa mnogih organskih tvari (i vode)."
      }
    }
  ],

  objasni: [
    { pitanje: "Zašto je čista voda čista tvar, a limunada smjesa?", odgovor: "Sve čestice čiste vode jednake su (jedan atom kisika i dva atoma vodika), pa voda ima točno određen i stalan sastav. U limunadi su voda, šećer i limunov sok samo pomiješani, u bilo kojem omjeru – sastav joj nije stalan." },
    { pitanje: "Zašto se od bakra ne može kemijskim postupkom napraviti zlato?", odgovor: "Bakar i zlato su elementarne tvari, svaka od jedne vrste atoma. Kemijskim postupcima atomi se samo drukčije povezuju, a atom bakra ostaje atom bakra. Elementarne tvari ne možemo kemijskim postupcima rastaviti na jednostavnije tvari ni pretvoriti u druge elemente." },
    { pitanje: "Zašto magnet izvuče željezo iz smjese sa sumporom, ali ne iz željezova(II) sulfida?", odgovor: "U smjesi sastojci zadržavaju svoja svojstva, pa je željezo i dalje magnetično. U željezovu(II) sulfidu atomi željeza povezani su s atomima sumpora u novu tvar, a ona nije magnetična." },
    { pitanje: "Zašto vodu ne možemo filtrom ili magnetom rastaviti na vodik i kisik?", odgovor: "Voda je kemijski spoj: vodik i kisik povezani su u istoj čestici. Filtar i magnet ne kidaju veze među atomima – čestica vode prođe kroz filtar cijela. Vodu na vodik i kisik rastavlja tek kemijski postupak, elektroliza." },
    { pitanje: "Kako dokazujemo da je voda kemijski spoj?", odgovor: "Elektrolizom: istosmjerna električna struja rastavi vodu na dvije elementarne tvari, vodik i kisik (vodika dvostruko više po volumenu). Tvar koja se kemijskim postupkom može rastaviti na jednostavnije tvari je kemijski spoj." },
    { pitanje: "Zašto je dušik (N<sub>2</sub>) elementarna tvar iako mu čestica ima dva atoma?", odgovor: "Za to nije važan broj atoma, nego njihova vrsta. Oba atoma u čestici dušika su atomi dušika, a sve su čestice jednake. Spoj bi bio tek kad bi u istoj čestici bili povezani različiti atomi." },
    { pitanje: "Zašto grafit vodi struju iako je ugljik nemetal?", odgovor: "U grafitu su atomi ugljika složeni u slojeve, a duž slojeva slobodno se gibaju sitne nabijene čestice (elektroni), slično kao u metalu. Grafit je iznimka među nemetalima – vodi i struju i toplinu." },
    { pitanje: "Kako razlikovati destiliranu i vodovodnu vodu, i zašto to uspijeva?", odgovor: "Pusti da malo svake vode ishlapi: destilirana ne ostavi gotovo ništa, a vodovodna ostavi bijeli trag. Vodovodna voda je smjesa – u njoj su otopljene tvari koje ne hlape s vodom. Destilirana voda je gotovo čista tvar." }
  ],

  morasZnati: [
    "<b>Podjela tvari:</b> tvari → <b>čiste tvari</b> (elementarne tvari – elementi; kemijski spojevi) i <b>smjese tvari</b> (heterogene smjese; homogene smjese).",
    "<b>Čiste tvari</b> imaju <b>točno određen i stalan sastav</b> – sve su im čestice jednake. <b>Smjese</b> nastaju miješanjem dviju ili više tvari: sastav im se može mijenjati, a sastojci zadržavaju svoja svojstva.",
    "<b>Elementarne tvari</b> ne možemo kemijskim postupcima rastaviti na jednostavnije tvari; građene su od jedne vrste atoma. Ima ih u sva tri agregacijska stanja (željezo – čvrsto, živa i brom – tekući, kisik – plin). Dijele se na <b>metale, nemetale i polumetale</b>.",
    "<b>Metali:</b> čvrsti (osim žive), većinom sjajni i srebrnosivi (osim žutoga zlata i crvenkastosmeđega bakra), većinom visokog tališta i vrelišta, dobri vodiči topline i struje, neki su kovni. Npr. željezo, zlato, bakar, magnezij, natrij, živa.",
    "<b>Nemetali:</b> čvrsti ili plinoviti (osim tekućega broma), niže talište i vrelište od metala, uglavnom ne vode toplinu ni struju – <b>iznimka je grafit</b> (ugljik). Npr. sumpor, kisik, dušik, klor, helij, ugljik, jod.",
    "<b>Pokus 1:</b> smjesa željeza i sumpora – željezo ostaje sivo i magnetično, sumpor žut, magnet izvuče željezo. Zagrijavanjem nastaje <b>željezov(II) sulfid</b> – kemijski spoj, siv i nemagnetičan, stalnog sastava.",
    "<b>Kemijski spojevi</b> su složene čiste tvari koje se kemijskim postupkom mogu rastaviti na jednostavnije tvari. <b>Elektroliza:</b> istosmjerna električna struja rastavlja vodu na <b>vodik i kisik</b> (vodika dvostruko više po volumenu).",
    "<b>Organski spojevi</b> sadrže ugljik: glukoza, alkohol etanol, octena kiselina. <b>Anorganski spojevi:</b> modra galica, natrijev klorid, voda (i ugljikov dioksid, iako ima ugljik).",
    "<b>Čestični crtež:</b> različite čestice → <b>smjesa</b>; sve čestice jednake i u njima jedna vrsta atoma → <b>elementarna tvar</b> (i kad su dva ista atoma povezana, npr. N<sub>2</sub>, O<sub>2</sub>); sve čestice jednake, a u njima različiti atomi → <b>kemijski spoj</b> (H<sub>2</sub>O, CO<sub>2</sub>)."
  ],

  udzbenik: [
    {
      broj: 1,
      pitanje: "Usporedite nekoliko obilježja čistih tvari i smjese tvari.",
      rjesenje: "<b>Čiste tvari</b> (elementarne tvari i kemijski spojevi):<br>• imaju točno određen i stalan sastav – sve su im čestice jednake;<br>• imaju stalna, njima svojstvena fizikalna svojstva, npr. talište i vrelište (voda vrije na 100 °C pri 101 325 Pa);<br>• ne mogu se rastaviti fizikalnim postupcima (magnetom, filtriranjem, isparavanjem).<br><b>Smjese tvari</b>:<br>• nastaju miješanjem dviju ili više tvari;<br>• sastav im nije stalan – sastojaka može biti više ili manje (slađa ili manje slatka limunada);<br>• sastojci zadržavaju svoja svojstva (u smjesi željeza i sumpora željezo je i dalje magnetično);<br>• sastojci se mogu razdvojiti fizikalnim postupcima (magnetom, filtriranjem, isparavanjem);<br>• nemaju jedno stalno talište ili vrelište – ono ovisi o sastavu."
    },
    {
      broj: 2,
      pitanje: "Objasnite razliku između elementarnih tvari i kemijskih spojeva.",
      rjesenje: "I jedne i druge su čiste tvari. <b>Elementarne tvari</b> građene su od samo jedne vrste atoma (npr. željezo, sumpor, kisik, dušik) i ne možemo ih kemijskim postupcima rastaviti na jednostavnije tvari. <b>Kemijski spojevi</b> su složene čiste tvari: u njima su povezani atomi dvaju ili više različitih elemenata, u stalnom omjeru, pa se kemijskim postupkom mogu rastaviti na jednostavnije tvari (voda se elektrolizom rastavlja na vodik i kisik). Spoj ima nova svojstva, drukčija od svojstava elementarnih tvari iz kojih je nastao: željezo je magnetično, a željezov(II) sulfid nije; vodik i kisik su plinovi, a voda je pri sobnoj temperaturi tekućina."
    },
    {
      broj: 3,
      pitanje: "Kako možemo dokazati da je voda kemijski spoj?",
      rjesenje: "<b>Elektrolizom.</b> Kad kroz vodu (uz dodatak malo tvari koja pomaže vođenju struje) propustimo istosmjernu električnu struju, voda se razlaže na dvije elementarne tvari: na jednoj elektrodi nastaje <b>vodik</b>, a na drugoj <b>kisik</b> (vodika dvostruko više po volumenu). Nastali plinovi mogu se i dokazati: kisik rasplamsa tinjajuću treščicu, a vodik uz plamen gori s kratkim praskom. Budući da se voda kemijskim postupkom rastavila na jednostavnije tvari, ona je kemijski spoj – a ne elementarna tvar ni smjesa vodika i kisika (fizikalnim postupcima, npr. filtriranjem ili isparavanjem, vodu ne možemo rastaviti na vodik i kisik)."
    },
    {
      broj: 4,
      pitanje: "Razvrstajte navedene tvari na čiste tvari, elementarne tvari i kemijske spojeve: dušik, kisik, ugljikov dioksid, voda.",
      rjesenje: "<b>Sve četiri tvari su čiste tvari</b> – svaka ima točno određen i stalan sastav.<br><b>Elementarne tvari:</b> dušik (N<sub>2</sub>) i kisik (O<sub>2</sub>) – u njihovim su česticama samo atomi jedne vrste (iako po dva).<br><b>Kemijski spojevi:</b> ugljikov dioksid (CO<sub>2</sub> – ugljik i kisik) i voda (H<sub>2</sub>O – vodik i kisik) – u njihovim su česticama povezani različiti atomi."
    },
    {
      broj: 5,
      pitanje: "U jednu laboratorijsku čašu ulili smo 100 mL destilirane vode, a u drugu čašu 100 mL vodovodne vode. No, čaše smo slučajno pomiješali te ne znamo što se nalazi u kojoj čaši. Opišite kako možemo otkriti što se nalazi u kojoj čaši.",
      rjesenje: "Izgledom ih ne možemo razlikovati – obje su bistre i bezbojne, a u laboratoriju se tvari ne kušaju. Iz svake čaše uzmemo malo vode (npr. nekoliko kapi na čisto satno staklo ili u porculansku zdjelicu) i pustimo da voda ishlapi ili je zagrijavanjem ispari. <b>Destilirana</b> voda je (gotovo) čista tvar, pa nakon nje ne ostane ništa. <b>Vodovodna</b> voda je smjesa – u njoj su otopljene soli (npr. spojevi kalcija i magnezija), pa nakon hlapljenja ili isparavanja ostane bijeli trag. Može se usporediti i električna vodljivost: vodovodna voda vodi struju bolje, jer su u njoj otopljene soli s nabijenim česticama, a destilirana gotovo ne vodi."
    }
  ],

  pokus: {
    naslov: "Što ostaje kad voda ishlapi?",
    pribor: ["destilirana voda (iz trgovine, za glačalo)", "voda iz slavine", "mineralna voda iz boce", "čaša slane vode (žličica soli u pola čaše vode)", "tamni tanjur ili čisto ogledalo", "žličica ili kapaljka", "papirići i olovka za oznake"],
    koraci: [
      "Na tanjuru ili ogledalu označi četiri mjesta papirićima: „destilirana“, „slavina“, „mineralna“, „slana“.",
      "Na svako mjesto kapni malo (pola žličice) te vode. Prije toga zapiši: nakon koje će vode ostati trag, a nakon koje neće?",
      "Ostavi tanjur na toplom mjestu (npr. na prozorskoj dasci ili blizu radijatora) dok sva voda ne ishlapi – nekoliko sati ili preko noći.",
      "Pogledaj mjesta pod svjetlom, sa strane. Ako imaš povećalo, pogledaj i njime."
    ],
    opazanje: "Nakon destilirane vode ne ostane gotovo ništa. Voda iz slavine obično ostavi tanak bijeli trag ili prsten (jači ako je voda u tvom kraju „tvrda“, a slabiji ako je „meka“). Mineralna voda obično ostavi još jači bijeli trag, a slana voda bijele kristaliće soli.",
    zasto: "Voda je ishlapila: čestice vode s površine odlazile su u zrak, iako voda nije vrela. Otopljene tvari ne hlape zajedno s vodom, pa ostaju na tanjuru. Destilirana voda je gotovo čista tvar – u njoj nema otopljenih tvari, pa nema ni traga. Voda iz slavine, mineralna i slana voda su smjese: u njima su otopljene različite tvari, a nakon hlapljenja ostaju kao bijeli trag. Što je više otopljenih tvari, trag je jači. Tako se u laboratoriju razlikuju destilirana i vodovodna voda (pitanje 5 iz udžbenika).",
    odrasla: false
  },

  kviz: [
    {
      id: "2.3-q01", vrsta: "razumijevanje",
      pitanje: "Što prikazuje crtež?",
      crtez: {
        okvir: "kutija",
        cestice: [{ atomi: ["N", "N"], broj: 9, raspored: "plin" }],
        natpis: "Plavo – atom dušika."
      },
      opcije: [
        { tekst: "elementarnu tvar", tocno: true, objasnjenje: "Točno. Sve su čestice jednake, a u svakoj su samo atomi dušika. To je dušik (N<sub>2</sub>), elementarna tvar." },
        { tekst: "kemijski spoj, jer su u svakoj čestici povezana dva atoma", objasnjenje: "Broj atoma ne odlučuje. Spoj bi bio tek da su u čestici povezani različiti atomi, a ovdje su oba atoma dušika." },
        { tekst: "smjesu, jer ima mnogo čestica", objasnjenje: "I čista tvar ima mnogo čestica. Smjesa je tek kad su čestice različite, a ovdje su sve jednake." },
        { tekst: "smjesu dušika i kisika", objasnjenje: "Na crtežu nema crvenih atoma kisika – samo plavi atomi dušika." }
      ]
    },
    {
      id: "2.3-q02", vrsta: "razumijevanje",
      pitanje: "Što prikazuje crtež?",
      crtez: {
        okvir: "kutija",
        cestice: [{ atomi: ["O", "H", "H"], broj: 9, raspored: "plin" }],
        natpis: "Crveno – atom kisika, bijelo – atom vodika."
      },
      opcije: [
        { tekst: "kemijski spoj", tocno: true, objasnjenje: "Točno. Sve su čestice jednake, a u svakoj su povezani različiti atomi (kisik i vodik). To je voda – ovdje vodena para." },
        { tekst: "smjesu vodika i kisika, jer ima dvije vrste atoma", objasnjenje: "U smjesi vodika i kisika atomi vodika bili bi u svojim česticama, a atomi kisika u svojima. Ovdje su vodik i kisik povezani u istoj čestici – to je spoj." },
        { tekst: "elementarnu tvar, jer su sve čestice jednake", objasnjenje: "Jesu jednake, pa je to čista tvar. Ali u čestici su dvije vrste atoma – zato je to spoj, a ne elementarna tvar." },
        { tekst: "smjesu kemijskih spojeva", objasnjenje: "Za smjesu bi trebale barem dvije vrste čestica. Ovdje su sve čestice jednake." }
      ]
    },
    {
      id: "2.3-q03", vrsta: "razumijevanje",
      pitanje: "Što prikazuje crtež?",
      crtez: {
        okvir: "kutija",
        cestice: [
          { atomi: ["N", "N"], broj: 6, raspored: "plin" },
          { atomi: ["O", "O"], broj: 4, raspored: "plin" }
        ],
        natpis: "Plavo – atom dušika, crveno – atom kisika."
      },
      opcije: [
        { tekst: "smjesu elementarnih tvari", tocno: true, objasnjenje: "Točno. Dvije su vrste čestica (dušik i kisik), a svaka je od samo jedne vrste atoma. Tako pojednostavljeno izgleda zrak." },
        { tekst: "kemijski spoj dušika i kisika", objasnjenje: "U spoju bi atomi dušika i kisika bili povezani u istoj čestici. Ovdje su odvojeni – dušik u svojim česticama, kisik u svojima." },
        { tekst: "elementarnu tvar", objasnjenje: "Elementarna tvar ima samo jednu vrstu čestica. Ovdje su dvije: plave i crvene." },
        { tekst: "smjesu elementarne tvari i kemijskog spoja", objasnjenje: "Nijedna čestica nema različite atome, pa na crtežu nema spoja – obje su tvari elementarne." }
      ]
    },
    {
      id: "2.3-q04", vrsta: "razumijevanje",
      pitanje: "Što prikazuje crtež?",
      crtez: {
        okvir: "kutija",
        cestice: [
          { atomi: ["O", "H", "H"], broj: 5, raspored: "plin" },
          { atomi: ["C", "O", "O"], broj: 4, raspored: "plin" }
        ],
        natpis: "Crveno – kisik, bijelo – vodik, tamnosivo – ugljik."
      },
      opcije: [
        { tekst: "smjesu kemijskih spojeva", tocno: true, objasnjenje: "Točno. Dvije su vrste čestica, a u svakoj su povezani različiti atomi: voda (kisik i vodik) i ugljikov dioksid (ugljik i kisik). Tako izgleda i crtež B u udžbeniku." },
        { tekst: "kemijski spoj", objasnjenje: "Čestice nisu sve jednake – neke su od kisika i vodika, a neke od ugljika i kisika. Dvije vrste čestica znače smjesu." },
        { tekst: "smjesu elementarnih tvari", objasnjenje: "Čestice elementarnih tvari imaju samo jednu vrstu atoma. Ovdje svaka čestica ima dvije vrste – to su spojevi." },
        { tekst: "smjesu elementarne tvari i kemijskog spoja", objasnjenje: "Za to bi trebala i čestica od samo jedne vrste atoma. Ovdje takve nema." }
      ]
    },
    {
      id: "2.3-q05", vrsta: "razumijevanje",
      pitanje: "Što prikazuje crtež?",
      crtez: {
        okvir: "kutija",
        cestice: [
          { atomi: ["O", "O"], broj: 4, raspored: "plin" },
          { atomi: ["O", "H", "H"], broj: 5, raspored: "plin" }
        ],
        natpis: "Crveno – atom kisika, bijelo – atom vodika."
      },
      opcije: [
        { tekst: "smjesu elementarne tvari i kemijskog spoja", tocno: true, objasnjenje: "Točno. Parovi crvenih kuglica su kisik (O<sub>2</sub>), elementarna tvar, a čestice od kisika i vodika su voda, kemijski spoj. Dvije vrste čestica čine smjesu." },
        { tekst: "kemijski spoj vodika i kisika", objasnjenje: "Dio kisika je u svojim česticama (O<sub>2</sub>), nepovezan s vodikom. Čestice nisu sve jednake, pa to nije jedna čista tvar." },
        { tekst: "smjesu elementarnih tvari", objasnjenje: "Čestice od kisika i vodika imaju dvije vrste atoma – to je spoj (voda), a ne elementarna tvar." },
        { tekst: "elementarnu tvar kisik", objasnjenje: "Osim čestica kisika ima i čestica vode – dvije vrste čestica znače smjesu." }
      ]
    },
    {
      id: "2.3-q06", vrsta: "razumijevanje",
      pitanje: "Smjesu željeza i sumpora zagrijemo i nastane željezov(II) sulfid. Zašto ga magnet ne privlači?",
      opcije: [
        { tekst: "Nastala je nova tvar s novim svojstvima – atomi željeza povezani su s atomima sumpora.", tocno: true, objasnjenje: "Točno. Kemijski spoj ima drukčija svojstva od elementarnih tvari od kojih je nastao." },
        { tekst: "Sumpor je prekrio zrnca željeza.", objasnjenje: "U smjesi sumpor također dodiruje zrnca željeza, a magnet ih ipak izvuče. Magnetičnost je nestala jer je nastala nova tvar." },
        { tekst: "Željezo je izgorjelo i nestalo.", objasnjenje: "Atomi ne nestaju. Atomi željeza i dalje su tu, ali su povezani s atomima sumpora u novu tvar." },
        { tekst: "Zagrijavanje uvijek trajno uništi magnetičnost.", objasnjenje: "Komad željeza koji se zagrije pa ohladi opet je magnetičan. Ovdje magnetičnosti nema jer je nastala nova tvar – spoj." }
      ]
    },
    {
      id: "2.3-q07", vrsta: "razumijevanje",
      pitanje: "Zašto vodu ne možemo filtriranjem razdvojiti na vodik i kisik?",
      opcije: [
        { tekst: "Voda je spoj: vodik i kisik povezani su u istoj čestici, pa čestica vode prođe kroz filtar cijela.", tocno: true, objasnjenje: "Točno. Filtar ne kida veze među atomima. Za to je potreban kemijski postupak, npr. elektroliza." },
        { tekst: "Filtar ima prevelike rupice – s gušćim filtrom bi uspjelo.", objasnjenje: "Nijedan filtar ne bi pomogao, jer vodik i kisik u vodi nisu pomiješani nego povezani u istu česticu." },
        { tekst: "Zato što u vodi nema vodika ni kisika.", objasnjenje: "Ima: elektrolizom iz vode nastaju upravo vodik i kisik. Samo su u vodi povezani u spoj." },
        { tekst: "Zato što su vodik i kisik u vodi tekući pa prolaze kroz filtar.", objasnjenje: "U vodi nema tekućeg vodika ni tekućeg kisika – njihovi su atomi povezani u čestice vode, nove tvari." }
      ]
    },
    {
      id: "2.3-q08", vrsta: "razumijevanje",
      pitanje: "Elektrolizom vode nastaju vodik i kisik. Što to dokazuje?",
      opcije: [
        { tekst: "Da je voda kemijski spoj – kemijskim postupkom rastavila se na jednostavnije tvari.", tocno: true, objasnjenje: "Točno. Upravo tako udžbenik definira kemijske spojeve." },
        { tekst: "Da je voda smjesa vodika i kisika.", objasnjenje: "U smjesi bi vodik i kisik zadržali svoja svojstva – voda bi gorjela i podržavala gorenje. Voda ima posve druga svojstva, jer je spoj." },
        { tekst: "Da je voda elementarna tvar.", objasnjenje: "Elementarne tvari ne možemo kemijskim postupkom rastaviti na jednostavnije, a vodu smo rastavili." },
        { tekst: "Da struja stvara plinove ni iz čega.", objasnjenje: "Plinovi nastaju iz vode – vode je pritom sve manje. Struja samo rastavlja čestice vode." }
      ]
    },
    {
      id: "2.3-q09", vrsta: "razumijevanje",
      pitanje: "Crta mekom olovkom vodi struju. Što iz toga zaključujemo?",
      opcije: [
        { tekst: "Grafit je nemetal, ali iznimka – vodi struju.", tocno: true, objasnjenje: "Točno. Tablica nemetala to i kaže: ne provode električnu struju, osim grafita." },
        { tekst: "U olovci ima olova.", objasnjenje: "Olovka se tako zove, ali olova u njoj nema – jezgra je od grafita i gline." },
        { tekst: "Ugljik je zapravo metal.", objasnjenje: "Ugljik je nemetal. Jedan njegov oblik, grafit, iznimno vodi struju, a drugi, dijamant, struju ne vodi." },
        { tekst: "Svi nemetali vode struju.", objasnjenje: "Ne vode: sumpor, jod i kisik ne vode struju. Grafit je iznimka." }
      ]
    },
    {
      id: "2.3-q10", vrsta: "razumijevanje",
      pitanje: "Imaš dvije čaše: jednu s destiliranom, a drugu s vodovodnom vodom. Kako najlakše otkriti koja je koja?",
      opcije: [
        { tekst: "Pustiti da malo svake vode ishlapi – vodovodna ostavi bijeli trag, a destilirana gotovo ništa.", tocno: true, objasnjenje: "Točno. U vodovodnoj vodi otopljene su tvari koje ne hlape s vodom, pa ostaju." },
        { tekst: "Po boji – destilirana je prozirnija.", objasnjenje: "Obje su bistre i bezbojne. Otopljene tvari u vodovodnoj vodi raspršene su u sitne čestice i ne vide se." },
        { tekst: "Kušati ih.", objasnjenje: "U laboratoriju se tvari nikad ne kušaju. A ni po okusu se razlika ne bi pouzdano osjetila." },
        { tekst: "Izmjeriti koja vrije na 100 °C.", objasnjenje: "Razlika u vrelištu toliko je mala da je običnim termometrom ne bismo izmjerili. Ostatak nakon hlapljenja razliku pokazuje jasno." }
      ]
    },
    {
      id: "2.3-q11", vrsta: "razumijevanje",
      pitanje: "Koja je tvrdnja o smjesi željeza i sumpora točna?",
      opcije: [
        { tekst: "Željezo i sumpor mogu se pomiješati u bilo kojem omjeru i zadržavaju svoja svojstva.", tocno: true, objasnjenje: "Točno. Sastav smjese nije stalan, a sastojci zadržavaju svoja svojstva." },
        { tekst: "Ima stalan sastav: uvijek oko 7 g željeza na 4 g sumpora.", objasnjenje: "Stalan sastav ima spoj, željezov(II) sulfid. Smjesu možemo složiti u bilo kojem omjeru." },
        { tekst: "Smjesa nije magnetična.", objasnjenje: "U smjesi je željezo i dalje magnetično – magnet ga izvuče. Nemagnetičan je tek spoj." },
        { tekst: "Željezo se iz nje može izdvojiti samo kemijskim postupkom.", objasnjenje: "Dovoljan je magnet. Kemijski postupak treba tek za rastavljanje spoja." }
      ]
    },
    {
      id: "2.3-q12", vrsta: "pojam",
      pitanje: "Koja je skupina sastavljena samo od elementarnih tvari?",
      opcije: [
        { tekst: "željezo, sumpor, kisik, živa", tocno: true, objasnjenje: "Točno. Sve su to elementi – ne mogu se kemijskim postupcima rastaviti na jednostavnije tvari." },
        { tekst: "voda, kisik, dušik", objasnjenje: "Voda je kemijski spoj vodika i kisika." },
        { tekst: "natrijev klorid, bakar, zlato", objasnjenje: "Natrijev klorid (kuhinjska sol) je kemijski spoj natrija i klora." },
        { tekst: "zrak, dušik, helij", objasnjenje: "Zrak je smjesa, najviše dušika i kisika." }
      ]
    },
    {
      id: "2.3-q13", vrsta: "pojam",
      pitanje: "Kako se zove kemijski postupak kojim se voda djelovanjem istosmjerne električne struje razlaže na vodik i kisik?",
      opcije: [
        { tekst: "elektroliza", tocno: true, objasnjenje: "Točno." },
        { tekst: "destilacija", objasnjenje: "Destilacijom se razdvaja smjesa (npr. dobiva destilirana voda), a čestice vode pritom ostaju vodom." },
        { tekst: "isparavanje", objasnjenje: "Isparavanjem voda prelazi u paru, a para je i dalje voda – to je fizikalna promjena." },
        { tekst: "filtriranje", objasnjenje: "Filtriranjem se odvaja čvrsta tvar od tekućine. Vodu ne rastavlja na vodik i kisik." }
      ]
    },
    {
      id: "2.3-q14", vrsta: "pojam",
      pitanje: "Koji je od navedenih spojeva organski?",
      opcije: [
        { tekst: "glukoza", tocno: true, objasnjenje: "Točno. Glukoza, alkohol etanol i octena kiselina organski su spojevi." },
        { tekst: "modra galica", objasnjenje: "Modra galica je anorganski spoj." },
        { tekst: "natrijev klorid", objasnjenje: "Natrijev klorid (kuhinjska sol) je anorganski spoj." },
        { tekst: "ugljikov dioksid", objasnjenje: "Ima ugljik, ali se ubraja u anorganske tvari." }
      ]
    },
    {
      id: "2.3-q15", vrsta: "pojam",
      pitanje: "Što je zajedničko svojstvo svih čistih tvari?",
      opcije: [
        { tekst: "točno određen i stalan sastav", tocno: true, objasnjenje: "Točno. To vrijedi i za elementarne tvari i za kemijske spojeve." },
        { tekst: "građene su od samo jedne vrste atoma", objasnjenje: "To vrijedi samo za elementarne tvari. Kemijski spojevi (npr. voda) također su čiste tvari, a imaju više vrsta atoma." },
        { tekst: "sve su bezbojne i prozirne", objasnjenje: "Sumpor je žut, bakar crvenkastosmeđ, a ipak su čiste tvari." },
        { tekst: "mogu se rastaviti fizikalnim postupcima", objasnjenje: "Obrnuto: fizikalnim postupcima razdvajamo smjese. Čiste tvari se tako ne mogu rastaviti." }
      ]
    },
    {
      id: "2.3-q16", vrsta: "pojam",
      pitanje: "Koja je definicija elementarnih tvari?",
      opcije: [
        { tekst: "Elementarne tvari ne možemo kemijskim postupcima rastaviti na jednostavnije tvari.", tocno: true, objasnjenje: "Točno. Zato se od bakra kemijskim postupkom ne može napraviti zlato." },
        { tekst: "Elementarne tvari možemo fizikalnim postupcima rastaviti na jednostavnije tvari.", objasnjenje: "Fizikalnim postupcima razdvajamo samo smjese. Elementarne tvari ne možemo rastaviti ni fizikalnim ni kemijskim postupkom." },
        { tekst: "Elementarne tvari su složene čiste tvari koje se kemijskim postupkom mogu rastaviti na jednostavnije tvari.", objasnjenje: "To je definicija kemijskih spojeva. Elementarne tvari nisu složene i ne možemo ih rastaviti." },
        { tekst: "Elementarne tvari nastaju miješanjem dviju ili više različitih tvari.", objasnjenje: "Tako nastaju smjese tvari. Elementarna tvar je čista tvar građena od jedne vrste atoma." }
      ]
    },
    {
      id: "2.3-q17", vrsta: "pojam",
      pitanje: "Dovrši definiciju: Kemijski spojevi su složene čiste tvari koje se …",
      opcije: [
        { tekst: "kemijskim postupkom mogu rastaviti na jednostavnije tvari.", tocno: true, objasnjenje: "Točno. Voda se npr. elektrolizom rastavlja na vodik i kisik." },
        { tekst: "fizikalnim postupkom mogu rastaviti na jednostavnije tvari.", objasnjenje: "Fizikalnim postupcima (magnet, filtriranje, isparavanje) rastavljamo smjese. Veze među atomima u spoju kida tek kemijski postupak." },
        { tekst: "ne mogu kemijskim postupkom rastaviti na jednostavnije tvari.", objasnjenje: "To vrijedi za elementarne tvari. Spojeve kemijskim postupkom možemo rastaviti." },
        { tekst: "dobivaju miješanjem dviju ili više čistih tvari.", objasnjenje: "Miješanjem nastaje smjesa. U kemijskom su spoju atomi povezani u novu tvar." }
      ]
    },
    {
      id: "2.3-q18", vrsta: "pojam",
      pitanje: "Koja rečenica točno opisuje smjese tvari?",
      opcije: [
        { tekst: "Smjese tvari nastaju miješanjem dviju ili više tvari.", tocno: true, objasnjenje: "Točno. Sastojci smjese zadržavaju svoja svojstva, a sastav joj nije stalan." },
        { tekst: "Smjese tvari nastaju kemijskom reakcijom dviju ili više tvari.", objasnjenje: "Kemijskom reakcijom nastaje nova tvar, kemijski spoj. U smjesi su tvari samo pomiješane." },
        { tekst: "Smjese tvari imaju točno određen i stalan sastav.", objasnjenje: "To je svojstvo čistih tvari. Smjesu možemo složiti u bilo kojem omjeru." },
        { tekst: "Smjese tvari građene su od samo jedne vrste čestica.", objasnjenje: "Tako su građene čiste tvari. Smjesa ima barem dvije vrste čestica." }
      ]
    },
    {
      id: "2.3-q19", vrsta: "pojam",
      pitanje: "Na koje se dvije osnovne skupine dijele tvari?",
      opcije: [
        { tekst: "na čiste tvari i smjese tvari", tocno: true, objasnjenje: "Točno. Čiste tvari imaju stalan sastav, a smjese tvari nastaju miješanjem." },
        { tekst: "na elementarne tvari i kemijske spojeve", objasnjenje: "To su podskupine čistih tvari, a ne osnovne skupine svih tvari." },
        { tekst: "na organske i anorganske tvari", objasnjenje: "Na organske i anorganske dijelimo kemijske spojeve, a ne sve tvari." },
        { tekst: "na metale i nemetale", objasnjenje: "Metale, nemetale i polumetale razlikujemo samo među elementarnim tvarima." }
      ]
    },
    {
      id: "2.3-q20", vrsta: "pojam",
      pitanje: "Koja je tvrdnja o podjeli tvari točna?",
      opcije: [
        { tekst: "Elementarne tvari i kemijski spojevi podskupine su čistih tvari.", tocno: true, objasnjenje: "Točno. Obje imaju točno određen i stalan sastav." },
        { tekst: "Elementarne tvari i kemijski spojevi podskupine su smjesa tvari.", objasnjenje: "Smjese se dijele na heterogene i homogene. Elementarne tvari i spojevi su čiste tvari." },
        { tekst: "Čiste tvari dijelimo na heterogene i homogene.", objasnjenje: "Na heterogene i homogene dijelimo smjese tvari." },
        { tekst: "Smjese tvari dijelimo na elementarne tvari i kemijske spojeve.", objasnjenje: "Elementarne tvari i kemijski spojevi su čiste tvari, a ne smjese." }
      ]
    },
    {
      id: "2.3-q21", vrsta: "pojam",
      pitanje: "Prema značajkama elementarne tvari dijelimo na …",
      opcije: [
        { tekst: "metale, nemetale i polumetale.", tocno: true, objasnjenje: "Točno. Prema svojstvima (sjaj, vodljivost, kovnost…) dijelimo ih na metale, nemetale i polumetale." },
        { tekst: "čvrste, tekuće i plinovite.", objasnjenje: "To su agregacijska stanja, a ona ne odlučuju je li elementarna tvar metal ili nemetal." },
        { tekst: "organske, anorganske i polumetale.", objasnjenje: "Na organske i anorganske dijelimo kemijske spojeve." },
        { tekst: "metale, nemetale i plemenite plinove.", objasnjenje: "Plinovi poput helija su nemetali. Treća je skupina polumetali." }
      ]
    },
    {
      id: "2.3-q22", vrsta: "pojam",
      pitanje: "Koja je tvrdnja o metalima točna?",
      opcije: [
        { tekst: "U standardnim uvjetima su čvrsti, izuzev žive koja je tekuća.", tocno: true, objasnjenje: "Točno. Živa je jedini metal koji je pri sobnoj temperaturi tekućina." },
        { tekst: "U standardnim uvjetima su čvrsti, izuzev broma koji je tekući.", objasnjenje: "Brom je tekući, ali je nemetal, a ne metal." },
        { tekst: "Imaju niže talište i vrelište od nemetala.", objasnjenje: "Obrnuto: metali imaju visoko talište i vrelište." },
        { tekst: "Svi su sjajne površine i srebrnosive boje.", objasnjenje: "Zlato je žuto, a bakar crvenkastosmeđ." }
      ]
    },
    {
      id: "2.3-q23", vrsta: "pojam",
      pitanje: "Koja je tvrdnja o nemetalima točna?",
      opcije: [
        { tekst: "U standardnim uvjetima su čvrsti ili plinoviti, izuzev tekućega broma.", tocno: true, objasnjenje: "Točno. Brom je jedini nemetal koji je pri sobnoj temperaturi tekućina." },
        { tekst: "U standardnim uvjetima su čvrsti ili plinoviti, izuzev tekuće žive.", objasnjenje: "Živa je tekuća, ali je metal, a ne nemetal." },
        { tekst: "Imaju više talište i vrelište od metala.", objasnjenje: "Obrnuto: nemetali imaju niže talište i vrelište od metala." },
        { tekst: "Svi su dobri vodiči topline i električne struje.", objasnjenje: "To vrijedi za metale. Većina nemetala ne provodi ni toplinu ni struju, osim grafita." }
      ]
    },
    {
      id: "2.3-q24", vrsta: "pojam",
      pitanje: "Koji par čine tekući metal i tekući nemetal?",
      opcije: [
        { tekst: "živa i brom", tocno: true, objasnjenje: "Točno. To su iznimke: ostali metali su čvrsti, a ostali nemetali čvrsti ili plinoviti." },
        { tekst: "živa i helij", objasnjenje: "Živa je tekući metal, ali je helij plin." },
        { tekst: "brom i grafit", objasnjenje: "Brom je tekući nemetal, ali je grafit čvrst. Njegova je iznimka što vodi struju." },
        { tekst: "zlato i bakar", objasnjenje: "Zlato i bakar su čvrsti metali. Njihova je iznimka boja: žuto zlato i crvenkastosmeđi bakar." }
      ]
    },
    {
      id: "2.3-q25", vrsta: "pojam",
      pitanje: "Što je rezultat miješanja željeza i sumpora?",
      opcije: [
        { tekst: "Smjesa u kojoj sastojci zadržavaju svoja svojstva.", tocno: true, objasnjenje: "Točno. Željezo je i dalje sivo i magnetično, a sumpor žute boje." },
        { tekst: "Smjesa u kojoj sastojci gube svoja svojstva.", objasnjenje: "U smjesi sastojci zadržavaju svoja svojstva. Magnet iz nje izvuče željezo." },
        { tekst: "Kemijski spoj sive boje koji nije magnetičan.", objasnjenje: "To je željezov(II) sulfid, a on nastaje tek zagrijavanjem. Miješanjem nastaje samo smjesa." },
        { tekst: "Kemijski spoj u kojem je željezo i dalje magnetično.", objasnjenje: "Miješanjem ne nastaje spoj. Spoj ima nova svojstva, pa nije magnetičan." }
      ]
    },
    {
      id: "2.3-q26", vrsta: "pojam",
      pitanje: "Što nastaje kad u smjesu željeza i sumpora stavimo užarenu željeznu žicu?",
      opcije: [
        { tekst: "kemijski spoj željezov(II) sulfid", tocno: true, objasnjenje: "Točno. Željezo i sumpor reagiraju i nastaje nova tvar, siva i nemagnetična." },
        { tekst: "smjesa željeza i sumpora, u kojoj je željezo i dalje magnetično", objasnjenje: "Smjesa nastaje već miješanjem. Užarena žica pokreće reakciju: željezo i sumpor povezuju se u novu tvar koja nije magnetična." },
        { tekst: "elementarna tvar željezov(II) sulfid", objasnjenje: "Željezov(II) sulfid je građen od atoma dviju vrsta, željeza i sumpora, pa je kemijski spoj, a ne elementarna tvar." },
        { tekst: "smjesa željezova(II) sulfida i sumpora", objasnjenje: "Reakcijom sumpora i željeza nastaje samo jedna nova tvar, željezov(II) sulfid. Sumpor i željezo se pritom povežu, a ne ostanu zajedno kao smjesa." },
      ]
    },
    {
      id: "2.3-q27", vrsta: "pojam",
      pitanje: "Koja je tvrdnja o spojevima točna?",
      opcije: [
        { tekst: "Natrijev klorid, voda i modra galica primjeri su anorganskih spojeva.", tocno: true, objasnjenje: "Točno. Organski spojevi su npr. glukoza, alkohol etanol i octena kiselina." },
        { tekst: "Glukoza, voda i octena kiselina primjeri su organskih spojeva.", objasnjenje: "Voda je anorganski spoj. Organski su glukoza i octena kiselina." },
        { tekst: "Alkohol etanol, octena kiselina i natrijev klorid primjeri su organskih spojeva.", objasnjenje: "Natrijev klorid je anorganski spoj. Organski su alkohol etanol i octena kiselina." },
        { tekst: "Ugljikov dioksid je organski spoj jer sadrži ugljik.", objasnjenje: "Ugljikov dioksid ima ugljik, ali se ubraja u anorganske tvari." }
      ]
    }
  ],

  kartice: [
    { id: "2.3-k01", prednja: "Kako dijelimo tvari (shema)?", straznja: "Tvari → čiste tvari (elementarne tvari – elementi; kemijski spojevi) i smjese tvari (heterogene; homogene)." },
    { id: "2.3-k02", prednja: "Što je zajedničko svojstvo čistih tvari?", straznja: "Točno određen i stalan sastav. Sve su im čestice jednake." },
    { id: "2.3-k03", prednja: "Što su elementarne tvari? Primjeri u sva tri stanja?", straznja: "Tvari koje ne možemo kemijskim postupcima rastaviti na jednostavnije tvari. Čvrsto: željezo; tekuće: živa, brom; plinovito: kisik." },
    { id: "2.3-k04", prednja: "Na koje skupine dijelimo elementarne tvari?", straznja: "Na metale, nemetale i polumetale." },
    { id: "2.3-k05", prednja: "Svojstva metala – i iznimke?", straznja: "Čvrsti (osim žive), većinom sjajni i srebrnosivi (osim žutoga zlata i crvenkastosmeđega bakra), većinom visoko talište i vrelište, dobri vodiči topline i struje, neki kovni." },
    { id: "2.3-k06", prednja: "Svojstva nemetala – i iznimke?", straznja: "Čvrsti ili plinoviti (osim tekućega broma), niže talište i vrelište od metala, ne vode toplinu ni struju – osim grafita." },
    { id: "2.3-k07", prednja: "Smjesa željeza i sumpora ili željezov(II) sulfid – po čemu se razlikuju?", straznja: "U smjesi željezo ostaje sivo i magnetično, a sumpor žut; omjer je bilo koji. Željezov(II) sulfid je spoj: siv, nemagnetičan, stalnog sastava." },
    { id: "2.3-k08", prednja: "Što su kemijski spojevi?", straznja: "Složene čiste tvari koje se kemijskim postupkom mogu rastaviti na jednostavnije tvari." },
    { id: "2.3-k09", prednja: "Što je elektroliza vode?", straznja: "Kemijski postupak u kojem se voda djelovanjem istosmjerne električne struje razlaže na vodik i kisik (vodika dvostruko više po volumenu)." },
    { id: "2.3-k10", prednja: "Organski i anorganski spojevi – primjeri?", straznja: "Organski (imaju ugljik): glukoza, alkohol etanol, octena kiselina. Anorganski: modra galica, natrijev klorid, voda." },
    { id: "2.3-k11", prednja: "Kako nastaju smjese i kako se razlikuju od spojeva?", straznja: "Miješanjem dviju ili više tvari. Sastav nije stalan, sastojci zadržavaju svoja svojstva i razdvajaju se fizikalnim postupcima." },
    { id: "2.3-k12", prednja: "Element ili spoj: čestica od dva ista atoma (N<sub>2</sub>)?", straznja: "Elementarna tvar. Odlučuje vrsta atoma, a ne broj. Spoj ima u čestici različite atome (H<sub>2</sub>O)." },
    { id: "2.3-k13", prednja: "Što su elementarne tvari?", straznja: "Elementarne tvari ne možemo kemijskim postupcima rastaviti na jednostavnije tvari.<br><i>Zašto:</i> građene su od samo jedne vrste atoma, a kemijski postupci atome samo drukčije povezuju." },
    { id: "2.3-k14", prednja: "Što su smjese tvari?", straznja: "Smjese tvari nastaju miješanjem dviju ili više tvari.<br><i>Zašto:</i> čestice se samo pomiješaju i ne povezuju u novu tvar, pa sastojci zadržavaju svoja svojstva." },
    { id: "2.3-k15", prednja: "Kako se zove tvar građena od različitih čestica pomiješanih u bilo kojem omjeru?", straznja: "Smjesa tvari. Čiste tvari imaju sve čestice jednake i točno određen, stalan sastav." },
    { id: "2.3-k16", prednja: "Što su čiste tvari i na što ih dijelimo?", straznja: "Čiste tvari dijelimo na elementarne tvari i kemijske spojeve. Zajedničko je svojstvo čistih tvari točno određen i stalan sastav.<br><i>Zašto:</i> sve su im čestice jednake." },
    { id: "2.3-k17", prednja: "Kako se zove postupak kojim se voda istosmjernom električnom strujom razlaže na vodik i kisik?", straznja: "Elektroliza – kemijski postupak.<br><i>Zašto:</i> struja kida veze među atomima u čestici vode, a filtar ili isparavanje to ne mogu." },
    { id: "2.3-k18", prednja: "Što zaključujemo iz pokusa sa željezom i sumporom?", straznja: "Pomiješani željezo i sumpor čine smjesu u kojoj sastojci zadržavaju svoja svojstva. Kad u smjesu stavimo užarenu željeznu žicu, nastaje kemijski spoj željezov(II) sulfid: siv je i nije magnetičan.<br><i>Zašto:</i> atomi željeza i sumpora povezali su se u novu tvar." },
    { id: "2.3-k19", prednja: "Koje su dvije iznimke u agregacijskom stanju elementarnih tvari?", straznja: "Živa je jedini metal koji je tekući, a brom jedini nemetal koji je tekući. Ostali metali su čvrsti, a ostali nemetali čvrsti ili plinoviti.<br><i>Zašto:</i> stanje samo ne odlučuje je li tvar metal ili nemetal." },
    { id: "2.3-k20", prednja: "Koji je nemetal iznimka jer vodi struju i toplinu?", straznja: "Ugljik u obliku grafita.<br><i>Zašto:</i> grafit je iznimka među nemetalima jer, za razliku od ostalih, provodi toplinu i struju, slično kao metali." },
    { id: "2.3-k21", prednja: "Koje su vrste tvari na čestičnim crtežima A–F (crteži na str. 36)?", straznja: "Elementarna tvar, kemijski spoj, smjesa elementarnih tvari, smjesa kemijskih spojeva te smjesa elementarne tvari i kemijskoga spoja.<br><i>Zašto:</i> različite čestice znače smjesu, a u čistoj tvari su sve čestice jednake." },
    { id: "2.3-k22", prednja: "Kako se zovu spojevi koji sadrže ugljik i koja je njihova iznimka?", straznja: "Organski spojevi, npr. glukoza, alkohol etanol, octena kiselina. Iznimka je ugljikov dioksid: ima ugljik, a ubraja se u anorganske spojeve.<br><i>Zašto:</i> anorganski su spojevi npr. modra galica, natrijev klorid i voda." }
  ]
});
