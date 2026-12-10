// Kétoldalas, kézzel lemásolható A4-es puskaterv – csak a legmagolósabb listák, sorrendek, párosítások.
// Rövidítések: → sorrend/következmény, ≠ összekeverhető, ! fontos.
window.PUSKA = [
  [
    { t: '1–2. Rendszer, HW/SW', md: `
- határkérdés: **fontos-e** + **befolyásolható-e** → mindkettő igen = belül
- input: **jel** (→output) / **fenntartó** (működés); output: hasznos / hulladék
- **Ashby**: minden rendszerállapothoz vezérlési eljárás (vezérlés + állapot)
- fekete doboz: időben állandó + független dobozok
- zárt: nincs I/O, entrópia ≠ csökken
- CPU = CU + ALU; közp. egység = CU+ALU+**RAM**; RAM felejt, ROM állandó
- nyomtató: **mátrix** = hiteles/rejtett, hő = bankautomata
- I+O: érintőképernyő, VR-sisak; **terminál**: POS, ATM
- méret: mikro → midrange → mainframe → szuper
- OS: boot, programfuttatás, erőforrás; multitaszk (programok) ≠ időosztás (felhasználók)
- nyelvek: **gépi → assembly → procedurális (gépfüggetlen!) → 4GL (mit, nem hogyan)**; OO: C++, Java
- assembler / compiler (kódot ad) / interpreter (azonnal futtat)
- Moore: **18** hó; soros/párhuzamos (párh. ≠ mindig jobb)` },
    { t: '3. Adat', md: `
- byte = 8 bit = 256; KB→MB→GB→TB ×1024
- **karakter → mező → rekord → fájl**
- DBMS: írás/olvasás, szerkezet, lekérdezés, **jogok**, ellenőrzés, védelem
- adatbázis hátrány: drága, lassabb, egy hiba = minden
- egyed / tulajdonság / egyedtípus; 1:1, **1:n** (1 oldal kulcsa → n táblába), **n:m** (kapcsolótábla)
- elsődleges kulcs: nem üres + egyedi; idegen kulcs = másik tábla PK-ja
- redundancia = felesleges ismétlés → **normalizálás**
- rel. algebra → **tábla**: select=sor, project=oszlop, join
- SQL ≠ QBE (minta); jelentés = nyomtatott
- OLAP: összegzés, **drill-down**, slicing&dicing
- multidim.: hiperkocka, előre számolt → gyors lekérd., **lassú bevitel**
- OO: egységbe zárás + öröklődés; CAD/CAM, térinfo, röntgen` },
    { t: '4. Hálózat', md: `
- rétegek ↓: **alkalmazási (HTTP, FTP, SMTP, TELNET) → szállítási (TCP ellenőriz, UDP nem) → hálózati (IP) → fizikai (Ethernet, Bluetooth 10 m, Wi-Fi 50–200 m)**
- SSL; HTTPS, SSH, SFTP = biztonságos
- terminál / szerver / **hoszt** (bejelentk.) / router
- LAN: topológia (busz, gyűrű, csillag) + szerep (P2P, **kliens-szerver**) + közeg (UTP, AP)
- sávszél. bit/s; ≤64 kbps alapsávú; ADSL: le > fel
- VPN = csőprotokoll, nyilvános hálón; bérelt vonal = drága
- doménnév hátulról szűkül; ICANN; URL 4 rész
- intra- és extranet: internettechn.; extranet → EDI kiváltva
- **grid**: bank, biztosító, gyógyszer (PC ~5%)` },
    { t: '5. Üzleti rendszer', md: `
- körforgás: **pénzügy → beszerzés → átalakítás → értékesítés**
- Porter-lánc: **be-log → átalakítás → ki-log → marketing+ért. → szerviz**; támogató: infra, beszerzés, fejlesztés, HR
- SRM szállító / CRM ügyfél / SCM lánc
- teljes ≠ részleges e-ker.; B2B, B2C, C2C, B2A
- aukció: angol ↑ / **holland ↓, első elfogadó** / fordított: vevő indít
- piactér: fenntartó (vevő-, eladóközp., közvetítő) | **résztvevők száma (piramis, pillangó)** | iparág (vertikális = 1, horizontális = több)
- szervezet → IR: egyszerű = pár PC | **funkcionális = vertikális, centralizált** | termék = integráció gond | bürokratikus = biztonság | **mátrix = decentralizált**
- Mintzberg: adhokrácia = decentr. többrétegű; prof. bür. = szakterületi; gépi bür. = mainframe; divizionális = heterogén integráció
- BPR: gyökeres, egyszeri, folyamatközpontú; **vízió → teljesítménykülönbség → folyamatok → követelmények → IT értékelése → mérés → prototípus**; ellaposodás, empowerment` },
    { t: '6–7. Döntés, IR-típusok', md: `
- döntés: **feladat+adatgyűjtés → tervezés (modell) → választás → megvalósítás**
- jó info: releváns, időszerű, pontos, ellenőrizhető (nyomkövetés), teljes de minimális, érthető
- Anthony: stratégiai = nem strukt., külső, összegzett | taktikai = félig | operatív = strukt., belső, real-time
- Fayol: **tervezés → szervezés → igazgatás (kommunikáció!) → szabályozás**
- Mintzberg 10 szerep: **interperszonális** (szimbolikus, vezetői, kapcsolatépítő) | **információs** (megfigyelő, informáló, szóvivő) | **döntési** (vállalkozó, problémakezelő, erőforrás-szétosztó, közvetítő)
- IR-folyamatok: input, feldolgozás (gyors), tárolás, **vezérlés** (visszacsatolás), output
- 50: TPS | 60: MIS | 70: DSS, MRP, PPS | 80: EIS, ES, GDSS | 90: ERP, BI, CRM, SRM, SCM, KM | 2000: EPM, Business Suite
- ERP ⊃ TPS + MIS; KM: nincs szinthez kötve; EPM: mind a 3 szint` }
  ],
  [
    { t: '8–9. TPS, MIS, ERP, DSS', md: `
- funkc.: marketing, gyártás, pénzügy, könyvelés (bérszámfejtés!), HR
- TPS: **bevitel → feldolgozás → adatbázis-aktualizálás → jelentés → lekérdezés**
- OMR jel / OCR karakter / RFID rádió; batch = periodikus ≠ real-time = interaktívabb, drágább
- MIS-jelentés: rendszeres, **kivételes**, igény szerinti; MIS = döntés 1. + 4. lépés
- ERP: kész, moduláris, kliens/szerver, konfigurálható, központi DB; SAP R/2; ERP II. = + CRM, SRM, SCM
- DSS: modell + adat + ítélőképesség; taktikai, félig strukt.; mind a 4 lépés; nem helyettesít
- DSS erőforrás: HW, SW, **adatbázis, modellbázis**, ember; alrendszer: kommunikációs, modellező, adatbázis
- modell: statikus/dinamikus | determinisztikus/valószínűségi | elemző/optimalizáló
- „mi van, ha?” | **érzékenység = 1 változó lép** | **célkereső = célérték** | optimalizáló = max/min
- táblázatkezelő = limitált DSS-generátor
- GDSS: HW, SW, személyek (**koordinátor**), eljárások (szimuláció NEM)
- azonos idő+hely: döntési szoba | azonos idő, más hely: távkonferencia | **más idő, azonos hely: helyi döntési hálózat** | más-más: e-mail` },
    { t: '10. BI', md: `
- diszparát: formátum, jelentés, pontosság, időszerűség, szétszórt, redundáns, **inkonzisztens**, nem tudnak róla
- tisztítás: azonosítás → megértés (metaadat) → tisztítás → elemzés → telepítés
- OLTP = operatív; információs DB: menedzser, idősor, nem módosítható
- **Inmon**: témaorientált, integrált, időfüggő, **nem felejtő**
- részek: menedzser program, inf. adatbázis (+metaadat), katalógus, interfész
- vállalati DW > 100 GB > **adatpiac**; top-down / bottom-up
- adatbányászat: előre nem sejtett; **asszociáció, szekvencia, csoport**
- analitikus CRM: szegmentáció, kockázat, csalás, direkt marketing, keresztért.
- EPM: KPI; **Balanced Scorecard**: pénzügy, ügyfél, tanulás, belső
- DSS taktikai, bármilyen cég ≠ BI stratégiai, szakértő, nagyvállalat` },
    { t: '11–12. Tudás, ES, IR-fejlesztés', md: `
- tudás = info + felhasználási képesség; **explicit / implicit (lekérdezhető) / tacit (rejtett)**
- TM: gyűjtés → rögzítés → eljuttatás; kultúra, nem IT!
- MI: tanulás, gondolkodás, szimbólumkezelés; McCarthy 1956; Turing 1950
- neuronháló = agy | evolúciós = mutáció | fuzzy = valószínűség
- ES típus: **szabály** (HA–AKKOR), keret, objektum, eset
- ES részei: **interfész, tudásbázis (hosszú táv), munkamemória (rövid), következtetőgép (szabálytüzelés), fejlesztőgép** (LISP, PROLOG, keretrendszer); tudásmérnök
- ES: szimbolikus, magyaráz ≠ DSS: numerikus
- életciklus: **tervezés → megvalósítás → használat → elavulás**
- SSADM (strukt.) / UML (OO)
- IFB: info-menedzser + kulcsemberek + felhasználó osztályvezetők
- **rendszerszervező** = közvetítő üzlet ↔ műszak
- infrastruktúra: **technológiai platform, adatforrások, alkalmazási portfólió, informatikai szervezet**` },
    { t: '13–14. SDLC, diagramok', md: `
- SDLC: **célok → megvalósíthatóság → rendszerelemzés → koncepc. terv → részletes terv → kivitelezés → átállás → kiértékelés+üzemeltetés** (8)
- adatgyűjtés: megfigyelés, interjú, kérdőív, dokumentum, mérés
- megvalósíthatóság: **gazdasági, technikai, szervezeti** (marketing NEM)
- rendszerelemzés: szervezeti → fizikai → **logikai modell** (folyamat-, adat-, funkciómodell) → funkc. követelmények
- átállás: közvetlen (olcsó, kockázatos) | párhuzamos (drága) | fokozatos (funkciónként) | **kísérleti = pilot** (fiók)
- szervezeti: szervezeti ábra | fizikai: blokkdiagram (anyag = **vastag nyíl**), rendszer-folyamatábra, fizikai DFD | folyamat: logikai DFD + folyamatábra, **döntési tábla (feltételek + tevékenységek)**, döntési fa, **strukturált angol** | adat: E-K | funkció: funkc. E-K
- tábla, fa: nincs ciklus; DO WHILE, IF THEN ELSE
- DFD: entitás–entitás, tár–tár, tár–entitás ✗; folyamat ≥1 be + ≥1 ki
- E-K: **egyedtípus → kapcsolat → tulajdonságtípus → adattípus**; csirkeláb = több` },
    { t: '15–18. Fejlesztés, biztonság, jog', md: `
- prototípus: I/O modell → programváz → működő; **RAD**; kulcsrakész = SW + HW
- ERP (O'Leary, **5**): döntés → kiválasztás → tervezés → implementálás+átállás → kezdeti üzemeltetés; **üzleti** = átfutás, költség
- alkalmazásintegráció: middleware; Oracle Fusion, SAP NetWeaver, Sybase EP
- ajánlatkérés → kiértékelés → döntés; **kompatibilitás** = illeszkedés
- ASP: díj; hátrány: biztonság, kiszolgáltatottság; Business Objects ← **SAP**
- adatbiztonság ≠ **adatvédelem** (önrendelkezés)
- védelem: megelőzés → észlelés → kárcsökkentés → helyreállítás → kivizsgálás
- **vírus** = sokszoroz+rejt; trójai = álca; **hibatűrő** = duplikált HW
- szimmetrikus (1 kulcs, DES) / aszimmetrikus (pár, RSA); tűzfal: alkalmazási, szállítási, hálózati
- **auditálás**; audit trail; BS 7799, CoBit
- titkosság, integritás, hitelesség, nem letagadhatóság; PKI: technika, kulcstár, szervezetek, törvények
- 1969. III. szerzői | 1992. LXIII. adatvédelem | 2001. CXXI. behatolás | 2001. XXXV. e-aláírás | 2001. CVIII. e-ker. (**48 óra**)` }
  ]
];
