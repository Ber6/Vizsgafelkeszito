addSec({ id: 6, title: 'Operatív szintű IR; döntéstámogató rendszerek', ch: '8–9.', min: 15, md: `
# 6. Operatív szintű információs rendszerek; döntéstámogató rendszerek
*Tankönyv: 8. és 9. fejezet*

## Funkcionális információs rendszerek
- Az alsó szintű IR-ek **funkcionális alrendszerekre** tagolódnak – öt terület: **marketing, gyártás, pénzügy, könyvelés, emberi erőforrások** (📄 feladataik):
  - **marketing:** értékesítés, piackutatás, eladások elemzése/előrejelzése, hirdetési stratégia
  - **gyártás:** készletezés, termeléstervezés, termelésirányítás, minőségellenőrzés
  - **könyvelés:** vevő- és szállítóoldali számlák, naplófőkönyv, **bérszámfejtés**
  - **pénzügy:** pénzügyi ellenőrzés, előrejelzés, tervezés, költségvetés, készpénz- és hitelgazdálkodás, portfólió
  - **HR:** munkakörtervezés, felvétel/elbocsátás, **bérrendszer**, továbbképzés, munkaerő-ráfordítások

## Tranzakciófeldolgozó rendszer (TPS)
- **Tranzakció:** az üzletmenettel kapcsolatos **elemi esemény** (eladás, rendelés, kifizetés).
- **TPS feladata:** a napi üzletmenet adatainak gyűjtése, felvétele, tárolása, feldolgozása, megjelenítése. **Az adatokra fókuszál**, a vezetői döntéshez kevés információt ad. Nagyszámú tranzakció pontos, biztonságos kezelése; **strukturált**, ismétlődő tevékenységek. Ma **stratégiai jelentőségű**.
- A TPS tartja a kapcsolatot a **külvilággal**, és **az összes többi IR adatbázisát szolgáltatja**.
- **A tranzakciófeldolgozás 5 lépése (📄):** **(1) adatbevitel → (2) tranzakciók feldolgozása → (3) adatbázisok aktualizálása → (4) jelentések készítése → (5) lekérdezések feldolgozása**.
- **Adatbevitel:** manuális (lassú, sok hiba, drága) → automatizált: vonalkód, mágneskártya, **OMR** (optikai jelolvasó), **OCR** (optikai karakterolvasó), **RFID** (rádiófrekvenciás azonosító), hangfelismerés, touch-screen.
- **Feldolgozás két módja:**
  - **kötegelt (batch):** az adatokat összegyűjtik, **tranzakciós állományokban** tárolják, a **törzsfájlt periodikusan** frissítik (havi bérjegyzék, áruház napi zárása). Előny: kisebb terhelés, egyszerűbb. Hátrány: az adatbázis **nem mindig időszerű**, azonnali lekérdezésre nem jó.
  - **valós idejű (real-time):** átmeneti tárolás nélkül, **keletkezéskor azonnal** feldolgoz → mindig időszerű (reptéri helyfoglalás, bank). Követelmény: megbízhatóság, biztonság; hátrány: **bonyolultabb és drágább**. **Több interaktivitást** igényel.
- Az aktualizáláskor ügyelni kell, hogy az egyidejű műveletek ne okozzanak **inkonzisztenciát**.
- TPS-jelentések: nem kifejezetten vezetőknek, részletesek, nyomkövetésre jók – **ellenőrző lista**, **hibajelentés**, **könyvelési lista** (banki havi számlakivonat is).

## Vezetői információs rendszer (MIS)
- 60-as évek közepe; ma gyakran **jelentésgeneráló rendszernek** hívják. Eredetileg **fájlalapú**, a TPS **törzsadatfájljait** használja; funkcionális alrendszerekből áll.
- **Jelentéstípusok (📄):** **rendszeres** (napi/heti/havi – jelentősége csökken), **kivételes esetek jelentése** (csak a normálistól eltérő esetek, pl. hitelkeret-túllépők), **igény szerinti** (amikor a menedzsernek kell) + **esetenkénti lekérdezések**.
- Erős: jól definiált, ismétlődő, **strukturált** problémák, főleg **operatív** (taktikai) szint; nagy mennyiségű részletes adat; illeszkedik a funkcionális felosztáshoz. Gyenge: nem strukturált, stratégiai igények.
- A döntési folyamatból a **feladatmeghatározást/adatgyűjtést** és a **megvalósítást** támogatja – a tervezést és a választást **nem**.
- Továbbfejlesztés: **DSS** (interaktivitás) és **adatbázis-alapú MIS** → az **ERP** irányába.

## ERP – integrált vállalatirányítási rendszer
- **ERP:** olyan komplex szoftvermegoldás, amely **egységes rendszerbe integrálja a vállalat összes üzleti funkcióját**. Az MRP-ből fejlődött ki; a fogalom az **SAP R/2**-től számítható (majd R/3). Pl. J. D. Edwards, Oracle Applications, Libra.
- **Jellemzői (📄):** átfogó, integrált; **készen kapható, testre szabott** csomag (gyakran a vállalat igazítja a folyamatait); **moduláris**; **kliens/szerver**; **konfigurálható**; **központi (relációs) adatbázis**; változtatható felhasználói felület (nyelv, szabványok).
- **Tipikus modulok:** pénzügy, könyvelés, termelésirányítás, beszerzés, készletgazdálkodás, értékesítés, marketing, HR (+ projekt-, minőségmenedzsment).
- Tartalmazza a **TPS- és a MIS-funkciókat** is. Előny: integráció, szabványosítás, kommunikáció, hatékonyság, költségcsökkentés. Hátrány: **drága, hosszú fejlesztési idő**.
- **Klasszikus ERP = belső rendszer**; **kiterjesztett ERP (ERP II.)**: a **külső kapcsolatokat** is kezeli: **CRM, SRM, SCM** modulok (a CRM és SRM **keresztfunkcionális**).
- **Operatív CRM:** a teljes **ügyféléletciklus** (megszerzés → értékesítés → ügyfélszolgálat); feladatai: standard marketingfolyamatok, kampányok, értékesítés támogatása, automatizált ügyfélkapcsolat, ügyfélszolgálat, **kommunikációs csatornák összehangolása** (személyes, internetes, telefonos, mobil). Az **analitikus CRM** BI-eszközökkel jövedelmezőbb stratégiát dolgoz ki (10. fejezet).
- **SRM:** beszállítók kiválasztása (felkutatás, feltételek, keretszerződés) → beszerzés (ajánlatkérés, értékelés, megrendelés) → áru fogadása (átvétel, számlaellenőrzés, kifizetés).
- **SCM-szoftver:** a beszállító–vevő vállalatok közti koordináció: vevői igény előrejelzése, automatikus rendelés a beszállítótól, készletszintek, szállítási tervek → rövidebb átfutás, kisebb készlet.
- Mindháromnak van **analitikus** szintje is.

## Döntéstámogató rendszer (DSS)
- Két fő csoport: **modellvezérelt** (a hagyományos DSS, KKV-knak is elég) és **adatvezérelt** (nagy adatbázisok elemzése → **üzleti intelligencia**, 10. fejezet).
- **DSS:** integrált számítógépes eszközök összessége, amely **döntési modellek, adatbázisok és a döntéshozó saját ítélőképessége** segítségével **interaktív** módon segít **nem vagy részben programozható** döntésekben.
- Főleg **taktikai**, részben stratégiai, **félig strukturált** döntések. **Nem helyettesíti a menedzsert**; célja a döntés **minőségének javítása** (nem a gyorsaság); alkalmazkodik a vezető döntési stílusához.
- Interaktív: ad hoc lekérdezés, **„mi van, ha?”** elemzés; barátságos felület; rugalmas – a döntéshozó részt vesz a fejlesztésben. Ma online DSS-ek az ügyfeleknek is (tarifaválasztó, útvonaltervező).
- **A döntési folyamat mind a 4 lépését** támogatja (MIS: csak 1. és 4.).

## DSS vs. MIS (📄)
| MIS | DSS |
|---|---|
| operatív, részben taktikai | taktikai, részben stratégiai |
| strukturált | főleg félig strukturált |
| a döntés 1. és 4. lépése | mind a 4 lépés |
| általános, gyakori problémák, személyfüggetlen | egyedi problémák, a döntéshozó stílusához igazodik |
| előre definiált jelentések | interaktív, rugalmas formátum |
| belső adatok feldolgozása | belső + külső adat, modellek, szimuláció |
| főleg nyomtatott, nehezen áttekinthető | képernyő, grafikus, felhasználóbarát |
| merev | a felhasználó által módosítható |

## A DSS erőforrásai és felépítése (📄)
- **5 erőforrás:** hardver, szoftver, **adatbázisok**, **modellbázisok** (matematikai, statisztikai, pénzügyi modellek rendezett gyűjteménye), emberi erőforrások. Elterjedése a **PC-k** 70–80-as évekbeli terjedéséhez kötődik.
- **DSS-szoftver** (egy adott problémára) vs. **DSS-generátor** (eszköz DSS-ek készítéséhez).
- **3 alrendszer:** **kommunikációs** (felhasználói felület – siker/bukás kulcsa; 4GL eszközök), **modellező**, **adatbázis-kezelő** (tárolás, elérés, az elérés kontrollja).
- **Modell:** egy fizikailag létező objektum absztrakciója; használata a **szimuláció** – a döntés hatásainak megjóslása a következmények vállalása nélkül. Előnye: olcsóbb a rossz döntésnél, gyors, előrejelez, segít megérteni a folyamatot. Hátránya: nehéz, könnyű hibázni; magas szintű matematika kell.
- **Modellek csoportosítása:** **statikus / dinamikus** (időbeli viselkedés); **determinisztikus / valószínűségi** (bizonytalanság); **elemző** (szimulálja az alternatívák kimenetelét, a választás a menedzseré) / **optimalizáló** (kiválasztja a legjobbat).
- **4 elemzőfunkció:**
  - **„mi van, ha?”:** változók/összefüggések módosítása, hatás más változókra
  - **érzékenységvizsgálat:** **egyetlen** változót változtatunk kis lépésekben (a „mi van, ha?” speciális esete)
  - **célkereső elemzés:** egy változónak **célértéket** adunk, a többit addig módosítjuk, míg el nem érjük (az előző kettő fordítottja)
  - **optimalizáló elemzés:** nem célérték, hanem **optimum** (maximum/minimum) a cél
- **Operációkutatás:** sorbanállás, erőforrás-elosztás, **kritikus út**, szállítások optimalizálása.
- **Táblázatkezelő = limitált DSS-generátor:** megvan benne mindhárom alrendszer (modellezés, kommunikáció, adatkezelés); pl. nyereség-veszteség elemzés, előrejelzés, árkalkuláció; sok ERP-nek van Excel-csatlakozása.

## Csoportos döntéstámogató rendszer (GDSS)
- **GDSS:** interaktív számítógépes IR, amely nem vagy félig strukturált problémák **csoportos** megoldását segíti (80-as évek vége). Kulcs: a résztvevők közötti **kommunikáció**.
- **4 tényező:** **hardver, szoftver, személyek** (kitüntetett: a **koordinátor**), **eljárások**. (A szimuláció nem tartozik ide!)
- Szoftver: szavazatösszegzés, véleményösszesítés, ötletgyűjtés (**brainstorming**, névtelenül), **szavazóprogram**.
- **4 típus idő és hely szerint (📄):**
| | azonos hely | különböző hely |
|---|---|---|
| **azonos idő** | **döntési szoba** | **távkonferencia** |
| **különböző idő** | **helyi döntési hálózat** | e-mail, elektronikus hirdetőtábla, döntési hálózat |
- Előnyök: hatékonyabb kommunikáció, **névtelenség**, a kommunikáció tárolása. Hátrány: magas költség (ma már olcsóbb).

## Könnyen összekeverhető
- **Kötegelt vs. valós idejű:** periodikus frissítés, olcsóbb, nem mindig időszerű vs. azonnali, mindig időszerű, drágább, több interaktivitás.
- **OMR vs. OCR:** jelolvasó (pl. bejelölt négyzetek) vs. karakterolvasó (betűk).
- **Kivételes vs. igény szerinti jelentés:** csak az eltérő esetek vs. amikor a vezető kéri.
- **Klasszikus vs. kiterjesztett ERP:** belső folyamatok vs. + CRM, SRM, SCM.
- **Operatív vs. analitikus CRM:** adatgyűjtés és elosztás az ügyfélkiszolgáláshoz vs. BI-alapú stratégia.
- **DSS-szoftver vs. DSS-generátor:** egy problémára készült alkalmazás vs. eszköz DSS-ek készítéséhez.
- **Érzékenységvizsgálat vs. célkereső elemzés:** egy változót léptetünk és nézzük a hatást vs. célértéket adunk és a bemeneteket keressük.
- **Elemző vs. optimalizáló modell:** a választás a menedzseré vs. a modell választja ki a legjobbat.
- **Döntési szoba vs. helyi döntési hálózat:** azonos idő + hely vs. eltérő idő, azonos hely.
` }, [
  ['ms', 'Melyek a leggyakoribb funkcionális területek (alrendszerek) a tankönyv szerint?', ['marketing', 'gyártás', 'pénzügy', 'könyvelés', 'informatika'], [0, 1, 2, 3], 'Öt terület: marketing, gyártás, pénzügy, könyvelés, emberi erőforrások.'],
  ['mc', 'Melyik funkcionális alrendszerhez tartozik a tankönyv felosztásában a bérszámfejtés?', ['könyvelési', 'pénzügyi', 'emberi erőforrások', 'gyártási'], 'A könyvelési alrendszer feladatai: vevő- és szállítóoldali számlák, naplófőkönyv, bérszámfejtés.'],
  ['tf', 'A tranzakció az üzletmenettel kapcsolatos elemi esemény.', true, 'Pl. eladás, vásárlás, rendelés, kifizetés.'],
  ['tf', 'A TPS a vezetői döntéshozatalhoz szolgáltat sok információt.', false, 'A TPS az adatokra fókuszál, a vezetői döntéshez kevés információt ad – viszont ő szolgáltatja a többi IR adatbázisát.'],
  ['tf', 'A TPS tartja a kapcsolatot a külvilággal, és az összes többi információs rendszer adatbázisát szolgáltatja.', true, 'Ez adja a TPS nagy jelentőségét.'],
  ['ord', 'Állítsa a tranzakciófeldolgozás lépéseit sorrendbe!', ['adatok bevitele', 'tranzakciók feldolgozása', 'adatbázisok aktualizálása', 'jelentések készítése', 'lekérdezések feldolgozása'], 'Öt lépés ebben a sorrendben.'],
  ['mt', 'Párosítsa az automatikus adatbeviteli eszközöket!', [['OMR', 'optikai jelolvasó'], ['OCR', 'optikai karakterolvasó'], ['RFID', 'rádiófrekvenciás azonosító']], 'Optical Mark Reader, Optical Character Reader, Radio Frequency IDentification.'],
  ['mc', 'Kötegelt és valós idejű feldolgozás: melyik igényel több interaktivitást?', ['a valós idejű', 'a kötegelt', 'egyforma mértékben', 'egyik sem'], 'A valós idejű feldolgozás azonnal, a keletkezéskor dolgozza fel az adatokat.'],
  ['tf', 'Kötegelt feldolgozásnál az adatbázis minden pillanatban időszerű.', false, 'Ez a batch fő hátránya: a törzsfájlt csak periodikusan frissítik, azonnali lekérdezésre nem jó.'],
  ['mc', 'Melyik feladathoz illik leginkább a kötegelt (batch) feldolgozás?', ['havi bérjegyzék elkészítése', 'repülőjegy-helyfoglalás', 'banki átutalás munkaidőben', 'készletlekérdezés a pénztárnál'], 'Batch: nagy adatmennyiség, nem kell azonnali frissítés, periodikus jelentés.'],
  ['ar', 'A valós idejű feldolgozó rendszerek drágábbak a kötegelteknél,', 'mert a megbízhatóság és a biztonság követelménye bonyolultabbá teszi őket.', 'A', 'Mindkettő igaz, és az indoklás meg is magyarázza.'],
  ['ms', 'Melyek tipikus TPS-jelentések?', ['ellenőrző lista', 'hibajelentés', 'könyvelési lista', 'stratégiai előrejelzés', '„mi van, ha?” elemzés'], [0, 1, 2], 'A TPS-jelentések részletesek, nyomkövetésre szolgálnak.'],
  ['tf', 'A MIS eredetileg fájlalapú rendszer, amely a TPS törzsadatfájljait használja.', true, 'A korszerű MIS már adatbázis-alapú.'],
  ['ms', 'Milyen jelentéseket készít a MIS?', ['rendszeres jelentéseket', 'kivételes esetek jelentését', 'igény szerinti jelentéseket', 'optimalizáló elemzéseket'], [0, 1, 2], 'Plusz esetenkénti lekérdezéseket. Az optimalizálás a DSS modellező alrendszeréé.'],
  ['mc', 'Melyik jelentéstípus az, amely csak a normálistól eltérő eseteket tartalmazza (pl. a hitelkeretet túllépő ügyfeleket)?', ['kivételes esetek jelentése', 'rendszeres jelentés', 'igény szerinti jelentés', 'ellenőrző lista'], 'A vezetőknek a szabálytalan esetek a fontosak.'],
  ['tf', 'A MIS a döntéshozatal tervezési és választási fázisát támogatja a leginkább.', false, 'A MIS a feladatmeghatározást/adatgyűjtést és a megvalósítást támogatja; a tervezést és a választást nem.'],
  ['tf', 'Az ERP olyan komplex szoftvermegoldás, amely egységes rendszerbe integrálja a vállalat összes üzleti funkcióját.', true, 'Ezért nevezik integrált vállalatirányítási rendszernek.'],
  ['ms', 'Melyek az ERP-rendszerek jellemzői?', ['moduláris felépítés', 'központi adatbázis', 'kliens/szerver architektúra', 'minden vállalatnak egyedileg, nulláról fejlesztik', 'kizárólag a stratégiai szintet támogatja'], [0, 1, 2], 'Készen kapható, testre szabható, moduláris, konfigurálható csomag központi adatbázissal.'],
  ['mc', 'Melyik cég rendszerétől számítható az ERP fogalmának megjelenése?', ['SAP (R/2)', 'Oracle', 'Microsoft', 'IBM'], 'Az SAP R/2, majd az R/3 volt a minta.'],
  ['tf', 'A kiterjesztett (ERP II.) rendszerek a belső funkciókon túl a külső üzleti kapcsolatokat is kezelik.', true, 'CRM, SRM, SCM modulokkal.'],
  ['mc', 'Mi az operatív CRM feladata?', ['az ügyfelekkel kapcsolatos információ összegyűjtése és a megfelelő helyre juttatása', 'a beszállítók kiválasztása és értékelése', 'a vállalati stratégia kidolgozása adatbányászattal', 'a termelés ütemezése'], 'Az analitikus CRM dolgoz ki BI-eszközökkel stratégiát.'],
  ['ord', 'Állítsa sorrendbe az SRM által támogatott folyamatcsoportokat!', ['beszállítók kiválasztása', 'beszerzés', 'a beérkező áru fogadása'], 'Kiválasztás → beszerzés (ajánlat, megrendelés) → átvétel, számla, kifizetés.'],
  ['tf', 'A döntéstámogató rendszer célja, hogy önállóan meghozza a döntést és helyettesítse a menedzsert.', false, 'A DSS a döntéshozó ítélőképességét támogatja, nem helyettesíti.'],
  ['tf', 'A DSS célja elsősorban a gyorsabb döntéshozatal, nem a döntés minőségének javítása.', false, 'Fordítva: a cél a jobb döntés, a minőség javítása.'],
  ['mc', 'A döntéshozatal hány lépését támogatja a DSS?', ['mind a négyet', 'csak a tervezést', 'az elsőt és az utolsót', 'csak a választást'], 'A MIS csak az 1. és a 4. lépést, a DSS mind a négyet.'],
  ['mt', 'Párosítsa a jellemzőket a rendszerrel!', [['előre definiált jelentések, merev rendszer', 'MIS'], ['interaktív, egyedi problémák, a döntéshozó stílusához igazodik', 'DSS'], ['napi tranzakciók rögzítése, a többi IR adatbázisa', 'TPS']], 'MIS – DSS – TPS összevetése.'],
  ['ms', 'Melyek a DSS működéséhez szükséges erőforrások?', ['hardver és szoftver', 'adatbázisok', 'modellbázisok', 'emberi erőforrások', 'szavazóprogramok'], [0, 1, 2, 3], 'Öt erőforrás: hardver, szoftver, adatbázisok, modellbázisok, emberi erőforrások.'],
  ['ms', 'Melyek a DSS alrendszerei?', ['kommunikációs alrendszer', 'modellező alrendszer', 'adatbázis-kezelő alrendszer', 'tranzakciós alrendszer', 'auditálási alrendszer'], [0, 1, 2], 'Három alrendszer.'],
  ['fill', 'A DSS által használt matematikai, statisztikai, pénzügyi modellek rendezett gyűjteménye a ……….', ['modellbázis'], 'Modellbázis – a DSS egyik erőforrása.'],
  ['mc', 'Mi a különbség a DSS-szoftver és a DSS-generátor között?', ['a DSS-szoftver egy adott problémára készül, a generátor eszköz DSS-ek fejlesztéséhez', 'a DSS-generátor csak a csoportos döntéseket támogatja', 'a DSS-szoftver hardver, a generátor szoftver', 'nincs köztük különbség'], 'Pl. a táblázatkezelő limitált DSS-generátor.'],
  ['mc', 'Mi a szimuláció?', ['a modellek használata a döntés hatásainak megjóslására a tényleges következmények nélkül', 'egy fizikai objektum absztrakciója', 'a döntési alternatívák sorrendbe állítása', 'az adatok ellenőrzése nyomkövetéssel'], 'A modell az absztrakció; a modell használata a szimuláció.'],
  ['mt', 'Párosítsa a modelltípusokat a csoportosítási szemponttal!', [['statikus / dinamikus', 'időbeli viselkedés'], ['determinisztikus / valószínűségi', 'a bizonytalanság megléte'], ['elemző / optimalizáló', 'funkció, feladat']], 'A modellek három csoportosítása.'],
  ['mc', 'Melyik elemzés az, amikor egyetlen változó értékét kis lépésközökkel változtatjuk, és figyeljük a hatását?', ['érzékenységvizsgálat', 'célkereső elemzés', 'optimalizáló elemzés', 'drill-down'], 'A „mi van, ha?” elemzés speciális esete.'],
  ['mc', 'Melyik elemzésnél tűzünk ki egy változónak elérendő célértéket, és a többit addig változtatjuk, amíg el nem érjük?', ['célkereső elemzés', 'érzékenységvizsgálat', '„mi van, ha?” elemzés', 'optimalizáló elemzés'], 'Az optimalizáló elemzésnél nem célérték, hanem optimum a cél.'],
  ['tf', 'A táblázatkezelő programok limitált DSS-generátornak tekinthetők, mert megvan bennük a modellező, a kommunikációs és az adatkezelő alrendszer.', true, 'Ezért alkalmasak egyszerű döntéstámogatásra.'],
  ['mc', 'Mi nem tartozik a csoportos döntéstámogató rendszerek erőforrásai (felépítő tényezői) közé?', ['szimulációk', 'hardver', 'személyek', 'eljárások'], 'A GDSS négy tényezője: hardver, szoftver, személyek, eljárások.'],
  ['mc', 'A helyi döntési hálózat milyen idejű és helyű kommunikációt jelent?', ['eltérő idő, azonos hely', 'azonos idő, azonos hely', 'azonos idő, eltérő hely', 'eltérő idő, eltérő hely'], 'Pl. különböző műszakokban dolgozók ugyanazon a telephelyen.'],
  ['mt', 'Párosítsa a GDSS-típusokat!', [['azonos idő, azonos hely', 'döntési szoba'], ['azonos idő, különböző hely', 'távkonferencia'], ['különböző idő, azonos hely', 'helyi döntési hálózat']], 'Idő és hely szerinti négy típus (a negyedik: különböző idő és hely – e-mail, hirdetőtábla).'],
  ['tf', 'A GDSS egyik előnye, hogy az ötletbörze-programok lehetővé teszik a névtelen véleménynyilvánítást.', true, 'A névtelenség elősegíti a szabadabb véleménynyilvánítást.'],
  ['fill', 'A GDSS-ben a rendszer hatékony használatáért és a döntési folyamat zökkenőmentességéért felelős személy:', ['koordinátor', 'koordinátornak'], 'A személyek közül kitüntetett szerepe van a koordinátornak.']
]);
