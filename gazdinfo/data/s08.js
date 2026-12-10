addSec({ id: 8, title: 'Tudásmenedzsment; IR létrehozása', ch: '11–12.', min: 15, md: `
# 8. Tudásmenedzsment; számítógépes IR létrehozása
*Tankönyv: 11. és 12. fejezet*

## Tudás és tudásmenedzsment
- A tudás közös elemei: **emberhez kapcsolódik**, **információn és tapasztalaton** alapul, **cselekvési képességet** rejt.
- **Tudás = felhasználási képességgel társult információ.**
- **3 kategória (Davenport) (📄):**
  - **explicit:** rögzített, elérhető, **formális nyelven kommunikálható**
  - **implicit:** nincs megfogalmazva, de a meglévő adatokból **lekérdezéssel kinyerhető**
  - **tacit:** **rejtett** tudás az emberekben, csak nehezen vagy egyáltalán nem fogalmazható meg
- **Vállalati tudás** (tudásvagyon): a vállalat működésével kapcsolatos vagy azt érintő tudás; részben kodifikált (dokumentum, adatbázis), de mindig társul hozzá nem rögzíthető emberi tapasztalat.
- **A tudásmenedzsment elemei:** a tudás **összegyűjtése** → **rögzítése (kodifikálása) és tárolása** → **eljuttatása** azokhoz, akiknek szükségük van rá, amikor szükség van rá.
- A tudásmenedzsment az információmenedzsment magasabb szintű befoglaló rendszere; **nem elsősorban informatikai kérdés, hanem a szervezeti kultúrához tartozik** – az IT csak segít.

## Kollaboratív tartalommenedzsment
- **Tartalommenedzsment (CM):** a tudást hordozó dokumentumok (szöveg, kép, hang, videó) gyűjtése, rendszerezése, **karbantartása** (gyorsan avulnak), elérhetővé tétele. **Kollaboratív:** közösségi munka, beépített kommunikációs és csoportmunka-eszközökkel.
- **Vállalati portál:** **egy közös belépési ponton** keresztül egységes webes felület vállalati információhoz és szoftverekhez (intranet, extranet, internet felhasználóinak, jogosultság szerint). Belső változata a **vállalati információs portál**: dokumentumok, fórum, csevegő, **GYIK (FAQ)**, közös szerkesztés.
- **Wiki** („siess gyorsan” – Honolulu; első: **Howard Cunningham, 1995** (a tankönyv szerint)): olyan weblaptípus, amelynek tartalmát **bármelyik felhasználó egyszerűen változtathatja**; **wiki rendszer** = wikioldalak + szoftver. Nem kell HTML; vitaeszközök; jó kereső; többnyire nincs regisztráció; a változások követhetők. Pl. Wikipedia (MediaWiki). Vállalati wiki: intraneten/extraneten.

## Mesterséges intelligencia
- A kifejezés: **John McCarthy, 1956, Dartmouth**; első program: **Logic Theorist** (1956).
- **MI:** számítógépek használata olyan feladatokra, amelyekhez magas szintű emberi intelligencia – **tanulási, gondolkodási és szimbólumkezelési** képesség – kell. A gép a **szimbólumkezelésben** a legjobb.
- **Turing-teszt (1950):** a gép intelligens, ha egy kérdező interjú alapján nem tudja eldönteni, melyik a gép és melyik az ember.
- Hagyományos technikák: statisztika és formális logika (pl. **szakértő rendszerek**). **Újabb technikák (📄):**
  - **neuronhálók:** az **emberi agy működését utánzó** algoritmusok, tapasztalatból tanulnak; **mintafelismerés** (adatbányászat alapja)
  - **evolúciós algoritmusok:** mutációk, „életrevalóság” szerinti szelekció → egyre jobb megoldás
  - **fuzzy rendszerek:** az igazság csak **valószínűséggel** („80%-ban igaz”) – bizonytalanság kezelése
- Alkalmazások: kézírás- és beszédfelismerés, természetes nyelvi feldolgozás (csevegőrobot), fordítóprogram, képfeldolgozás, robottechnológia.
- Előnyök: **állandó tudás** (nem felejt, nem megy el, nincs rossz napja), következetes, dokumentált, **másolással terjeszthető**. Hátrányok: nincs **kreativitás és intuitív tanulás**, **szűk tartomány**; etikai kérdések.

## Szakértő rendszerek (ES)
- **ES:** program, amely **strukturálatlan vagy félig strukturált** problémában ad döntési javaslatot, amihez egyébként **speciális tudású szakember** kellene. Emberi jellegű következtetés, tanácsadás, és **meg tudja magyarázni** a következtetését. 80-as évek; ma inkább **tudásmenedzsment-eszköz**. Terület: pénzügyi tervezés, gyártástervezés, hibadiagnózis, orvoslás.
- **Tudásalapú** rendszerek; a tudás tárolása szerint (📄): **szabályalapú** (a legelterjedtebb: **tények + HA… AKKOR… szabályok**), **keretalapú** (keretek = egyedek adatai, kapcsolatai; ~ rekord), **objektumalapú** (+ viselkedést leíró eljárások), **esetalapú** (régi esetek → új probléma; esetkönyvtár).
- **A szabályalapú ES 5 része (📄):**
  1. **felhasználói interfész** – kommunikáció, megoldás + magyarázat
  2. **tudásbázis** – **tények és szabályok**; **hosszú távú**, ritkán változó, általános tudás
  3. **munkamemória** – az **aktuális** problémára vonatkozó, **rövid távú** adatok és részeredmények
  4. **következtetőgép** – az okfejtés: ha a munkamemória tényei kielégítik egy szabály feltételét → **„szabálytüzelés”** → új tények → újabb szabályok
  5. **fejlesztőgép** – létrehozás, a tudásbázis bővítése: programozási nyelven (**LISP, PROLOG**) vagy **keretrendszerrel** (ebben az interfész és a következtetőgép kész, csak a tudásbázist kell feltölteni)
- **Tudásmérnök:** informatikus, aki segít a szakértőnek a tudást szabályokká alakítani.
- **Előnyök:** helyettesíti a drága/ritka szakértőt, nem megy el; pontosabb, következetesebb; **több szakértő tudását egyesíti**; veszélyes helyen is dolgozik; **megmagyarázza és dokumentálja** a döntést (képzésre jó); integrálható DSS/BI-be; gyors.
- **Hátrányok:** **szűk** tartomány; drága fejlesztés és fenntartás; **nem tanul** tapasztalatból; a szakértői gondolkodás nehezen fordítható le; nincs kreativitás, intuíció; **nehéz tesztelni**; szegényes kommunikáció; a tudás gyorsan avulhat.
- **ES vs. DSS:** a DSS a **menedzser elképzelését** tükrözi, ő vezérli; főleg **numerikus** adatok, matematikai modellek. Az ES a vezető **képességeit meghaladó** problémában segít, **magyarázatot is ad**, főleg **szimbolikus/szöveges** adatok, **logikai** rutinok.
- Mikor jó? Szűk, jól definiált terület; komplex, logikai következtetést igénylő helyzet; egy szakértő belátható idő alatt megoldja; hagyományos IR-rel nem megoldható; van segítő szakértő. Példa: **DEC XCON** (VAX-konfigurálás: 20–30 perc, 65% → < 1 perc, 98%).

## Új IR létrehozása
- **Általános rendszeréletciklus (📄):** **tervezés → megvalósítás → használat → elavulás**. Az elavulás karbantartással késleltethető; az új rendszernek működnie kell, mielőtt a régi használhatatlan.
- **A fejlesztés okai:** új vállalkozás; a régi rendszer nem bírja (forgalom, kapacitás, 2000-es dátumprobléma); **integrálás** (ma az egyik leggyakoribb ok); költségcsökkentés; **IT-fejlődés** (versenyelőny vagy kényszer); jobb döntéshozás; jogi/adminisztratív változás.
- **Félelmek:** adatvesztés, működési zavar, bonyolultabb, lassabb, megbízhatatlan, új hibák, kapcsolódási gondok. Pl. a londoni mentőszolgálat 1992-es kudarca; a fejlesztések közel **fele kudarc**.
- **Módszertanok célja:** a fejlesztés átlátható, idő- és pénzkeretben tartható; a rendszer célnak megfelelő, jól működő, **hatékony**; **karbantartható, módosítható**. Ismertek: **SSADM** (brit kormányzati szabvány, strukturált), **UML** (objektumorientált, 1997).
- **Közös jellemzők:** az életciklust kisebb szakaszokra bontják; hangsúly a **követelményeken és a tervezésen**; sok energia a felhasználói igények felmérésére; **először logikai, utána fizikai** tervezés; pontos dokumentáció; grafikus diagramok; csoportmunka; felhasználói kommunikáció.
- **Alkalmazói szoftver létrehozásának 4 módja:** egyedi fejlesztés; kész szoftver vásárlása; kész szoftver vásárlása + **testreszabás**; **felhasználói fejlesztés**.

## Résztvevők és informatikai stratégia
- **Informatikaosztály** (vezetője az informatikai menedzser): üzemeltetés, karbantartás, kisebb módosítások.
- **Informatikai felügyelőbizottság (IFB):** tagjai az informatikai menedzser, az informatikaosztály kulcsemberei és a felhasználó osztályok vezetői (vezetője lehet az **informatikai igazgató**). Feladatai: informatikai stratégia kidolgozása; felhasználói igények gyűjtése, rangsorolása; projektek indítása és összehangolása; a felső vezetés tájékoztatása.
- **Szerepek:** **megrendelő képviselője** (végső felelősség, átvétel), **felhasználók**, **rendszerszervezők** (= rendszerelemző, *systems analyst*: **közvetítenek az üzleti és a műszaki szakemberek között** – „tolmács”), **programozók** (kivitelezők).
- **Informatikai stratégia:** az üzleti stratégia része, a felső vezetés szintjén. A jelen vizsgálata: **a vállalat, a technológiai környezet, a gazdasági környezet**.
- **Az informatikai struktúra (infrastruktúra) komponensei (📄):** **technológiai platform, adatforrások, alkalmazási portfólió, informatikai szervezet**. Rendszeresen (évente, félévente) felül kell vizsgálni.

## Könnyen összekeverhető
- **Explicit vs. implicit vs. tacit tudás:** megfogalmazott / adatokból lekérdezhető / rejtett, nehezen kimondható.
- **Portál vs. wiki:** egységes belépési pont a vállalati információhoz vs. bárki által szerkeszthető oldalak.
- **Neuronháló vs. fuzzy:** agyat utánzó, tanuló mintafelismerő vs. valószínűségi igazságérték.
- **Tudásbázis vs. munkamemória:** hosszú távú tények és szabályok vs. az aktuális eset rövid távú adatai.
- **Következtetőgép vs. fejlesztőgép:** okfejtés (szabálytüzelés) vs. a rendszer és a tudásbázis létrehozása.
- **ES vs. DSS:** szakértői tudás, magyarázat, szimbolikus adatok vs. a menedzser elképzelése, numerikus modellek.
- **Rendszerszervező vs. programozó:** tervez és közvetít vs. kivitelez.
- **SSADM vs. UML:** strukturált (brit szabvány) vs. objektumorientált modellezőnyelv.
` }, [
  ['tf', 'A tudás felhasználási képességgel társult információ.', true, 'A tankönyv egyszerű definíciója.'],
  ['fill', 'A(z) ……… tudás rögzített, elérhető, és valamilyen formális nyelven kommunikálható.', ['explicit'], 'Explicit tudás.'],
  ['mt', 'Párosítsa a tudáskategóriákat!', [['explicit', 'rögzített, formális nyelven kommunikálható'], ['implicit', 'nincs megfogalmazva, de az adatokból lekérdezéssel kinyerhető'], ['tacit', 'rejtett, csak nehezen vagy egyáltalán nem fogalmazható meg']], 'Davenport három kategóriája.'],
  ['ord', 'Állítsa sorrendbe a tudásmenedzsment elemeit!', ['a tudás összegyűjtése', 'a tudás rögzítése (kodifikálása) és tárolása', 'a tudás eljuttatása a megfelelő személyekhez'], 'Gyűjtés → rögzítés, tárolás → eljuttatás.'],
  ['ar', 'A tudásmenedzsment elsősorban informatikai kérdés,', 'mert az informatikai eszközök sokat segíthetnek a tudás kodifikálásában.', 'D', 'Az állítás hamis (a tudásmenedzsment elsősorban a szervezeti kultúrához tartozik), az indoklás önmagában igaz.'],
  ['tf', 'A vállalati portál egy közös belépési ponton keresztül egységes webes elérést ad a vállalati információkhoz és szoftverekhez.', true, 'Mindenki csak ahhoz fér hozzá, amihez jogosultsága van.'],
  ['tf', 'A wiki olyan weblaptípus, amelynek tartalmát bármelyik felhasználó egyszerűen változtathatja.', true, 'A szerkesztéshez nem kell HTML-tudás.'],
  ['tf', 'A wiki oldalak szerkesztéséhez HTML-nyelvi ismeret szükséges.', false, 'Minimális szövegszerkesztői gyakorlat elég.'],
  ['ms', 'Melyik három képesség szükséges a mesterséges intelligencia definíciója szerint?', ['tanulási', 'gondolkodási', 'szimbólumkezelési', 'mozgási', 'érzelmi'], [0, 1, 2], 'A gép ezek közül a szimbólumkezelésben a legjobb.'],
  ['mc', 'Mit vizsgál a Turing-teszt?', ['hogy egy kérdező meg tudja-e különböztetni a gépet az embertől egy interjú alapján', 'hogy a gép mennyi idő alatt old meg egy matematikai feladatot', 'hogy a szakértő rendszer hány szabályt tartalmaz', 'hogy a neuronháló tud-e tanulni'], 'Alan Turing, 1950.'],
  ['mc', 'Hogyan nevezzük az emberi agy működését utánzó algoritmusokat?', ['neuronhálók', 'fuzzy rendszerek', 'evolúciós algoritmusok', 'szakértő rendszerek'], 'Tapasztalatból tanulnak, mintát ismernek fel – az adatbányászat is erre épül.'],
  ['mt', 'Párosítsa az MI-technikákat!', [['neuronháló', 'az agyat utánozza, példákból tanul'], ['evolúciós algoritmus', 'mutációk és „életrevalóság” alapján egyre jobb megoldás'], ['fuzzy rendszer', 'az állítás csak bizonyos valószínűséggel igaz']], 'A mesterséges intelligencia újabb technikái.'],
  ['tf', 'A mesterséges intelligencia egyik előnye, hogy tudása másolással könnyen reprodukálható és terjeszthető.', true, 'Az ember tudásának átadása hosszú tanulási folyamat.'],
  ['tf', 'A szakértő rendszer strukturált, programozható problémákra ad döntési javaslatot.', false, 'Strukturálatlan vagy félig strukturált problémákra, amihez szakértő kellene.'],
  ['mc', 'Melyik a legelterjedtebb szakértőrendszer-típus?', ['szabályalapú', 'keretalapú', 'objektumalapú', 'esetalapú'], 'A tudást tények és HA… AKKOR… szabályok formájában tárolja.'],
  ['ms', 'Melyek a szabályalapú szakértő rendszer részei?', ['felhasználói interfész', 'tudásbázis', 'munkamemória', 'következtetőgép', 'modellbázis'], [0, 1, 2, 3], 'Plusz a fejlesztőgép. A modellbázis a DSS erőforrása.'],
  ['mc', 'Hol tárolja a szakértő rendszer az aktuális probléma rövid távú adatait és részeredményeit?', ['munkamemória', 'tudásbázis', 'következtetőgép', 'fejlesztőgép'], 'A tudásbázis hosszú távú, általános tudást tárol.'],
  ['fill', 'Hogyan nevezzük, amikor a következtetőgép kiválaszt és alkalmaz egy szabályt, mert a munkamemória tényei kielégítik a feltételét? (két szó vagy egy összetett szó)', ['szabálytüzelés'], 'Szabálytüzelés.'],
  ['tf', 'Keretrendszer vásárlásakor a felhasználói interfész és a következtetőgép adott, csak a tudásbázist kell feltölteni.', true, 'Ez nagyban egyszerűsíti a fejlesztést.'],
  ['mc', 'Ki segít a szakértőnek a tudás számítógép által érthető szabályokká alakításában?', ['tudásmérnök', 'rendszerszervező', 'operátor', 'koordinátor'], 'A tudásmérnök érti a programozást és segít a probléma strukturálásában.'],
  ['ms', 'Melyek a szakértő rendszerek előnyei?', ['több szakértő tudását is egyesítheti', 'képes megmagyarázni a döntését', 'veszélyes környezetben is használható', 'tapasztalatból folyamatosan tanul', 'könnyű tesztelni'], [0, 1, 2], 'A jelenlegi ES nem tanul tapasztalatból, és nagyon nehéz tesztelni.'],
  ['tf', 'A DSS főleg szimbolikus, szöveges adatokat dolgoz fel, az ES főleg numerikusakat.', false, 'Fordítva: DSS – numerikus adatok, matematikai modellek; ES – szimbolikus adatok, logikai rutinok.'],
  ['tf', 'A szakértő rendszer a DSS-sel ellentétben képes a megoldás és a következtetési folyamat magyarázatára is.', true, 'Ez fontos különbség.'],
  ['ord', 'Állítsa az információs rendszerek életciklusának fázisait időrendbe!', ['tervezés', 'megvalósítás', 'használat', 'elavulás'], 'Az általános rendszeréletciklus négy fázisa.'],
  ['tf', 'Napjainkban új rendszer bevezetésének egyik leggyakoribb oka az elszigetelt régi rendszerek integrálásának igénye.', true, 'A különálló funkcionális alkalmazások ma már nem versenyképesek.'],
  ['ms', 'Melyek a rendszerfejlesztési módszertanok közös jellemzői?', ['nagy hangsúly a követelmények meghatározásán és a tervezésen', 'először logikai, utána fizikai tervezés', 'pontos dokumentáció megkövetelése', 'a felhasználói igényfelmérés minimalizálása', 'a tervezés kihagyása a gyorsaság érdekében'], [0, 1, 2], 'A felhasználói igények felmérésére épp sokkal több energiát fordítanak.'],
  ['mt', 'Párosítsa a módszertanokat!', [['SSADM', 'strukturált, brit kormányzati szabvány'], ['UML', 'objektumorientált egységes modellezőnyelv']], 'Magyarországon ez a két legismertebb.'],
  ['mc', 'Kik közvetítenek az üzleti és a műszaki szakemberek között?', ['rendszerszervezők', 'programozók', 'felhasználók', 'operátorok'], 'A rendszerszervező (rendszerelemző) a „tolmács”.'],
  ['ms', 'Kik az informatikai felügyelőbizottság (IFB) tipikus tagjai?', ['az informatikai menedzser', 'az informatikaosztály kulcsemberei', 'a rendszert használó osztályok vezetői', 'a vállalat ügyfelei', 'a külső szoftverszállító programozói'], [0, 1, 2], 'Vezetője lehet az informatikai igazgató.'],
  ['ms', 'Melyek az informatikai infrastruktúra (struktúra) komponensei?', ['technológiai platform', 'adatforrások', 'alkalmazási portfólió', 'informatikai szervezet'], [0, 1, 2, 3], 'Mind a négy (Robson).'],
  ['ms', 'Mit vizsgálunk az informatikai stratégia kialakításakor a jelen helyzetben?', ['a vállalatot', 'a technológiai környezetet', 'a gazdasági környezetet', 'a munkavállalók magánéletét'], [0, 1, 2], 'Három fő egység.']
]);
