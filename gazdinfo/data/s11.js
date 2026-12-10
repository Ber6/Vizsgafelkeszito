addSec({ id: 11, title: 'Speciális fejlesztés; eszközbeszerzés', ch: '15–16.', min: 15, md: `
# 11. A rendszerfejlesztés speciális esetei; informatikai eszközök beszerzése
*Tankönyv: 15. és 16. fejezet*

## Gyorsítási lehetőségek
- Az SDLC lassú és drága. Megoldások: **CASE-eszközök** (Computer Aided Software/Systems Engineering – számítógéppel támogatott szoftvertervezés; a rendszerszervezők és programozók munkájának automatizálása), **gyors alkalmazásfejlesztés**, **kész/kulcsrakész** rendszer vásárlása.

## Prototípus
- A megrendelő csak a végén látná az eredményt → a tervezés elején **prototípus**: CASE-eszközzel készült **előzetes minta**, amely a felhasználó kívánsága szerint **módosítható**.
- **Készültségi fokai (📄):** **input-output modellezés** (nincs működő program; űrlapok, menük, jelentések) → **programváz** (működik, de csak egyes funkciók) → **működő program** (akár véglegesnek is elfogadható, de nagy rendszernél rossz hatékonyságú).
- Előny: a felhasználói igények pontosan tisztázhatók. Hátrány: idő és költség; **veszély, hogy idő előtt kész rendszerként fogadják el**.

## Gyors alkalmazásfejlesztés (RAD – Rapid Application Development)
- Kisebb rendszereknél nem kell minden SDLC-lépés: igényfelmérés → prototípus elkészítése és finomítása → a prototípus a **végleges megoldás**. Egyszerű esetben a **felhasználó maga** fejleszt 4GL-lel (pl. Access); a módosítás könnyű.
- **Lépései (📄):** előzetes terv (vállalkozás leírása, célok, **DFD**, **ERD**, táblák, menüszerkezet, input- és outputtervek, költség-haszon, ütemterv) → az előzetes terv felülvizsgálata → hardver- és rendszerszoftver-környezet → **prototípus** → használatba vétel és finomhangolás (+ betanítás) → **dokumentáció** (használati útmutató, fejlesztői leírás) → karbantartás.
- **SDLC vs. RAD (📄):**
| SDLC | RAD |
|---|---|
| előre specifikált | a **felhasználó irányítja** |
| szigorú, bürokratikus | rugalmas |
| lassú | gyors |
| szakemberek fejlesztik | a felhasználó is fejlesztheti |
| hatékonyabb program | kevésbé hatékony |
| alapos, átgondolt | sokszor elhamarkodott |
| professzionális | sok hibalehetőség, kontrollok kimaradnak |
| jól dokumentált | hiányos dokumentáció |
| **nagy projekt, sok ember, sok adat, nagy kockázat** | **szűk feladat, kevés ember, kevés adat, kis kockázat**, vagy ritka használat |

## Kulcsrakész rendszer
- **Kulcsrakész:** a kész szoftvert a **megfelelő hardverrel együtt** szállítják.
- Módosult életciklus: célok → megvalósíthatósági tanulmány → rendszerelemzés → **kész rendszer kiválasztása és beszerzése** (a tervezés helyett) → implementáció (nincs programírás, de adatbetöltés, paraméterezés, betanítás van) → átállás → kiértékelés és üzemeltetés. Az első három lépés rövidülhet, de **nem hagyható el**.
- **Kész csomag előnyei:** olcsóbb, gyorsabban implementálható, általánosabb, rugalmasabb, kevesebb hiba, kisebb kockázat. **Hátrányai:** nem biztos, hogy teljesen kielégíti az igényeket; nincs saját szakértőnk; **a konkurencia is hozzáfér**.

## ERP-fejlesztés
- Ma a vállalatoknak már van informatikai vagyonuk; az új rendszer igényét gyakran a **heterogén rendszerek** nehézkes együttműködése okozza. Ha az operatív szint rossz, a legjobb BI is keveset ér.
- ERP: online, valós idejű adatelérés minden részlegnek. **Kockázatok:** hosszú bevezetés (nagyvállalatnál **évek**), magas költség (szoftver, **felhasználónkénti licencdíj**, éves támogatás; SAP R/3 ~4000 $/fő), nagyobb biztonsági követelmény, **hosszú távú függőség**; sok kudarc → **tanácsadó cégek**.
- Az ERP-bevezetés szinte mindig együtt jár az **üzleti folyamatok újratervezésével (BPR)**. Az ERP sémákra épül – SAP: **Blueprint** (szervezeti egységek, törzsadatok, üzleti folyamatok, folyamatlépések).
- **Az eltérés kezelése (📄):** (1) a vevő ragaszkodik a saját modelljéhez → a gyártó **egyedi** szoftvert készít (ritka, drága; pl. Boeing–BAAN; a standard új verziók nem vehetők át automatikusan); (2) a vevő a legközelebbi **standard modellhez igazítja a folyamatait** („**best practices**”: olcsóbb, gyorsabb, kevesebb hiba, de **versenyelőnyt nem ad**, csak felzárkózást); (3) a gyakorlatban a kettő **között**.
- **ERP-fejlesztési életciklus (O'Leary) – 5 fázis (📄):** **(1) döntés az ERP bevezetéséről → (2) kiválasztás → (3) tervezés → (4) implementálás és átállás → (5) az üzemeltetés kezdeti időszaka**.
  - (1) **megfontolások:** **technikai** (széttagolt, elavult régi rendszer), **stratégiai** (versenyképesség, e-kereskedelem), **üzleti** (költségcsökkentés, profitnövelés: létszám-, készlet-, IT-költség-csökkentés, termelékenység, **a rendelések gyorsabb átfutása**); mutatószámok és célértékek; előzetes költség-haszon; a **legfelső vezetés támogatása**
  - (2) = rendszerelemzés + koncepcionális tervezés: igényfelmérés → az ERP-választék felmérése (ajánlatkérés) → kiválasztás (platform, funkcionalitás, költség, installációs idő, rugalmasság, továbbfejleszthetőség, eladói támogatás)
  - (3) = részletes tervezés, de **szervezeti** jelentőségű: miben igazodik a program, miben a szervezet
  - (4) kevés programozás, de sok konfigurálás, adat-előkészítés, tesztelés, betanítás; nagyvállalatnál **fokozatos és moduláris** átállás (lassabb, drágább, biztonságosabb); közvetlen inkább kisebb cégnél
  - (5) **stabilizációs periódus** – néhány hónap, gyakori működési zavarok

## Alkalmazásintegráció
- A heterogén szoftverek **lecserélése helyett** az **együttműködésüket** oldja meg: **köztes szoftver (middleware)** vagy szabványos adatcsere (pl. **EDI**). Közös adatszótár, esetleg közös adatbázis. Akkor ajánlott, ha a meglévő alkalmazások **jól működnek, nem elavultak**.
- Lépései: célok → rendszerelemzés (**szoftverportfólió-analízis**) → koncepcionális tervezés (integráló szoftver, közös adatszótár) → részletes tervezés → implementáció (köztes program, közös adatkezelés) → átállás (kevésbé drámai) → kiértékelés.
- Alkalmazásintegrációs termékek: **Oracle Fusion, SAP NetWeaver, Sybase Enterprise Portal**.

## Eszközök beszerzése (16. fejezet)
- Beszerezhető: hardver, szoftver, rendszerprogram, alkalmazás, szolgáltatás, kulcsrakész rendszer. A beszerzés az **implementációban** történik, de a kiválasztás már a **részletes tervezéskor**: **ajánlatkérés → az ajánlatok kiértékelése → döntéshozás**.
- **Ajánlatkérés tartalma:** az alkalmazás leírása (nagyságrend, feldolgozás módja, DFD, adatbázis, adatmegőrzés, hely és hálózat, megbízhatóság, szerviz, speciális igények); demonstrációkérés; konkrét kérdések; ütemterv; ármegszorítás; a benyújtás részletei (értékelési szempontok, határidő, kapcsolattartó).
- **Értékelés:** szempontok táblázatban, pontozás, **súlyozás**, összesítés.
- **Általános szempontok (hardver és szoftver) (📄):** **használhatóság** (elsődleges), teljesítmény, költségek (**beszerzési + működtetési/karbantartási**), **megbízhatóság** (életveszély, nagy kár esetén a legnagyobb súllyal), elérhetőség, **kompatibilitás** (illeszkedik-e a meglévő hardverhez/szoftverhez, szabványos-e), modularitás/bővíthetőség, technológia (életciklus-szakasz), hálózati kapcsolódás, ergonómia, dokumentáció, hardver–szoftver viszony, garancia (1–3 év), szerviz és támogatás, **a cég megbízhatósága**.
- **Kiegészítő szoftverszempontok:** hatékonyság, biztonság, szoftver–szoftver viszony, **rugalmasság** (paraméterezéssel változtatható működés), **hordozhatóság** (más gépre, op.rendszerre), módosíthatóság (forráskód), felhasználói segítség (súgó, forró drót), kipróbálás (demó), új verziók.
- **Objektív információ:** műszaki paraméterek, személyes kipróbálás, **referenciák**, **független tanácsadók**, szakfolyóiratok.

## Informatikai szolgáltatások, outsourcing
- Szolgáltatások: tanácsadás, hardver- és szoftverkészítés/karbantartás, teljes rendszerfejlesztés, adatszolgáltatás, egyszeri feladatok (adatkonverzió), az informatikai funkciók részleges vagy teljes ellátása.
- **Outsourcing:** az informatikai funkciók külső céghez való kihelyezése. Mai formája az **ASP (Application Service Provider – alkalmazásszolgáltató)**: **használati díj** fejében, interneten/dedikált vonalon nyújtja a szoftverfunkciókat a saját számítóközpontjából.
- **ASP előnyei:** nincs beruházás, havi díj; professzionális, mentés, karbantartás; korszerű technológia; nincs fejlesztési gond. **Hátrányai:** **biztonsági** problémák (az adatok külső cégnél), **pénzügyi kiszolgáltatottság** (nehéz váltani, rossz alkupozíció).
- Szolgáltatóválasztás: megbízhatóság (referenciák, múlt, pénzügyi háttér, biztonság), szolgáltatási kör, technológiai színvonal, emberi oldal, elérhetőség. Komoly kihelyezésnél ez már **stratégiai szövetség**.

## Piaci trendek (2000-es évek)
- Az üzleti szoftverek fejlődésének 3 mozgatórugója: a felhasználók növekvő igényei, az IT új lehetőségei, a gyártók versenye.
- **ERP-piac vezetője: SAP** (az ERP-koncepció megalkotója), legnagyobb versenytársa az **Oracle**. **BI-piac:** Business Objects, SAS, Cognos, Microsoft… (a mintavizsga szerint a **Business Objects-et az SAP vásárolta fel**).
- **Trendek:** **komplex üzleti csomagok (Business Suite)** – ERP + BI (mySAP Business Suite, Oracle E-Business Suite); **ágazatspecifikus ERP** (autóipar, egészségügy, gyógyszer, olaj- és gáz, telekom, vegyipar); **ERP a KKV-knak** (egyszerűbb, olcsóbb, nincs adattárház és valódi BI; pl. SAP Business One); **alkalmazásintegráció**.

## Könnyen összekeverhető
- **CASE vs. RAD:** a fejlesztést támogató szoftvereszköz vs. lerövidített fejlesztési módszer.
- **Prototípus vs. RAD:** előzetes minta az igények tisztázására vs. a prototípus a végleges megoldás.
- **Kész szoftver vs. kulcsrakész rendszer:** csak program vs. program + hardver együtt.
- **Egyedi ERP vs. best practices:** saját modell, drága vs. a folyamatok igazítása a standardhoz, olcsóbb, de nincs versenyelőny.
- **ERP-csere vs. alkalmazásintegráció:** új egységes rendszer vs. a meglévők összekötése köztes szoftverrel.
- **Kompatibilitás vs. hordozhatóság:** illeszkedik-e a meglévő eszközeinkhez vs. átvihető-e más gépre/op.rendszerre.
- **Rugalmasság vs. modularitás:** paraméterezéssel változtatható vs. részenként megvehető, bővíthető.
- **Outsourcing vs. ASP:** kihelyezés általában vs. internetes alkalmazásszolgáltatás használati díjért.
` }, [
  ['fill', 'A számítógéppel támogatott szoftver- (rendszer)tervezés eszközeinek rövidítése:', ['CASE'], 'Computer Aided Software (Systems) Engineering.'],
  ['ord', 'Állítsa a prototípus készültségi fokait a legkevésbé kidolgozottól a legkidolgozottabbig!', ['input-output modellezés', 'programváz', 'működő program'], 'Az I/O modellezésnél még nincs működő program.'],
  ['tf', 'A prototípus-készítés egyik veszélye, hogy a prototípust idő előtt kész rendszerként fogadják el.', true, 'Ez később súlyos problémákat okozhat.'],
  ['mc', 'Mi a gyors alkalmazásfejlesztés betűszava?', ['RAD', 'CASE', 'SDLC', 'ASP'], 'Rapid Application Development.'],
  ['tf', 'A RAD-nál a prototípus lesz a végleges megoldás, és egyszerű esetben a felhasználó maga is fejleszthet.', true, 'Pl. MS Access segítségével.'],
  ['mt', 'Párosítsa a jellemzőket a fejlesztési módszerrel!', [['szigorú, bürokratikus, jól dokumentált', 'SDLC'], ['rugalmas, gyors, a felhasználó irányítja', 'RAD']], 'A 15.1. táblázat alapján.'],
  ['ms', 'Mikor javasolt a RAD a tankönyv szerint?', ['szűk a feladatkör', 'kevés embert érint', 'kicsi az anyagi kockázat', 'nagy mennyiségű adat van', 'hiba esetén komoly veszteség lép fel'], [0, 1, 2], 'A nagy adatmennyiség és a nagy kockázat az SDLC mellett szól.'],
  ['tf', 'A RAD-dal készült program általában hatékonyabb, mint az SDLC-vel készült.', false, 'Fordítva: az SDLC-vel készült program a hatékonyabb (gyorsabb, kevesebb memória).'],
  ['mc', 'Mit nevezünk kulcsrakész rendszernek?', ['a kész szoftvert a megfelelő hardverrel együtt szállítják', 'egyedileg fejlesztett szoftvert', 'a prototípus végleges változatát', 'az ASP által bérelt szoftvert'], 'Ez a leggyorsabb, legegyszerűbb megoldás, ha elérhető.'],
  ['tf', 'Kulcsrakész rendszer vásárlásakor a célok meghatározása, a megvalósíthatósági tanulmány és a rendszerelemzés elhagyható.', false, 'Lerövidülhetnek és összevonódhatnak, de el nem hagyhatók; a tervezés helyére a kiválasztás és beszerzés lép.'],
  ['ms', 'Melyek a kész programcsomag előnyei az egyedi fejlesztéssel szemben?', ['olcsóbb', 'gyorsabban implementálható', 'kevesebb a hiba', 'a konkurencia nem fér hozzá', 'mindig teljesen kielégíti az igényeket'], [0, 1, 2], 'Hátrány, hogy a konkurencia is megveheti, és nem biztos, hogy minden igényt kielégít.'],
  ['ms', 'Melyek az ERP-rendszerek kockázatai?', ['hosszú bevezetési idő', 'magas költségek', 'hosszú távú függőség a rendszertől', 'hogy nem tud valós idejű adatelérést adni'], [0, 1, 2], 'Az ERP online, valós idejű adatelérést biztosít minden részlegnek.'],
  ['fill', 'Az SAP terminológiájában a szervezeti egységeket, törzsadatokat, üzleti folyamatokat és lépéseiket tartalmazó hierarchikus specifikáció (sablon) neve:', ['blueprint'], 'Blueprint = minta, sablon.'],
  ['ar', 'A „best practices” ERP-modell átvétele jellemzően nem hoz versenyelőnyt,', 'mert a legjobb gyakorlatokat a versenytársak is megvásárolhatják, így legfeljebb felzárkózást tesz lehetővé.', 'A', 'Mindkettő igaz, és az indoklás magyarázza az állítást.'],
  ['tf', 'A gyakorlatban az ERP-bevezetésnél a megoldás többnyire a két véglet között van: a szervezet is változik, és a gyártó is módosít.', true, 'A teljes egyedi fejlesztés és a teljes alkalmazkodás is ritka.'],
  ['fill', 'Hány lépése van az ERP-fejlesztési életciklus vízesésmodelljének (O\'Leary szerint)?', ['5', 'öt'], 'Döntés → kiválasztás → tervezés → implementálás és átállás → az üzemeltetés kezdeti időszaka.'],
  ['ord', 'Állítsa az ERP-fejlesztési életciklus fázisait sorrendbe!', ['döntés az ERP bevezetéséről', 'ERP-rendszer kiválasztása', 'ERP-rendszer tervezése', 'implementálás és átállás', 'az üzemeltetés kezdeti időszaka'], 'O\'Leary öt fázisa.'],
  ['mc', 'ERP-bevezetés célja a rendelések átfutási idejének csökkentése. Milyen megfontolás ez?', ['üzleti', 'technikai', 'stratégiai', 'jogi'], 'Üzleti: költségcsökkentés, profitnövelés (létszám, készlet, IT-költség, termelékenység, gyorsabb átfutás).'],
  ['mt', 'Párosítsa az ERP-bevezetés megfontolásait!', [['a régi rendszer széttagolt, elavult', 'technikai'], ['a versenyképesség megtartása, e-kereskedelem háttere', 'stratégiai'], ['készletek és létszám csökkentése', 'üzleti']], 'O\'Leary szerint.'],
  ['tf', 'Nagyvállalatok ERP-rendszerét általában közvetlen átállással vezetik be.', false, 'Általában fokozatosan és modulárisan – lassabb, drágább, de biztonságosabb.'],
  ['fill', 'Az ERP üzemeltetésének első néhány hónapja, amikor gyakoriak a működési zavarok, a ……… periódus.', ['stabilizációs'], 'Stabilizációs periódus.'],
  ['tf', 'Az alkalmazásintegráció lecserélés helyett a meglévő rendszerek együttműködését oldja meg.', true, 'Köztes szoftverrel (middleware) vagy szabványos adatcserével.'],
  ['mc', 'Az Oracle Fusion, az SAP NetWeaver és a Sybase Enterprise Portal milyen termékek?', ['alkalmazásintegrációs szoftverek', 'adattárházszoftverek', 'ERP a KKV-knak', 'CASE-eszközök'], 'A 16.4.3. alfejezet példái.'],
  ['ord', 'Állítsa az informatikai eszközök kiválasztásának lépéseit sorrendbe!', ['ajánlatkérés', 'az ajánlatok kiértékelése', 'döntéshozás'], 'A kiválasztás a részletes tervezéskor, a beszerzés az implementációban.'],
  ['mc', 'Milyen szempont: illeszkedik-e az új eszköz a meglévő hardverhez és szoftverhez?', ['kompatibilitás', 'hordozhatóság', 'modularitás', 'rugalmasság'], 'Kompatibilitás – szabványkövetés.'],
  ['mc', 'Melyik az elsődleges értékelési szempont, amelynek hiányában a többi vizsgálata felesleges?', ['használhatóság', 'ár', 'ergonómia', 'garancia'], 'Alkalmas-e a feladat megoldására.'],
  ['mt', 'Párosítsa a szoftverszempontokat!', [['rugalmasság', 'paraméterek átállításával változtatható a működés'], ['hordozhatóság', 'átvihető más gépre, más operációs rendszer alá'], ['módosíthatóság', 'megkapjuk-e a forráskódot']], 'Kiegészítő szempontok szoftver vásárlásához.'],
  ['tf', 'Ahol emberélet vagy nagy anyagi kár forog kockán, a megbízhatóságnak kell a legnagyobb súllyal szerepelnie az értékelésben.', true, 'Pl. orvosi alkalmazások, légi irányítás, bankok.'],
  ['mc', 'Mit jelent az ASP?', ['alkalmazásszolgáltatót, amely használati díj fejében hálózaton nyújt szoftverfunkciókat', 'aktív szerveroldali programozást', 'automatikus szoftverpróbát', 'alkalmazásintegráló köztes szoftvert'], 'Application Service Provider – az outsourcing mai formája.'],
  ['ms', 'Melyek az ASP használatának hátrányai?', ['biztonsági problémák', 'pénzügyi kiszolgáltatottság', 'nagy kezdeti beruházás', 'elavult technológia'], [0, 1], 'Előnyei: nincs beruházás, professzionális, korszerű technológia.'],
  ['mc', 'Melyik cég vásárolta fel a Business Objects-et (a mintavizsga szerint)?', ['SAP', 'Oracle', 'Microsoft', 'IBM'], 'A Business Objects 2005-ben a BI-piac legnagyobb szereplője volt.'],
  ['ms', 'Melyek a 2000-es évek üzleti szoftverpiaci trendjei?', ['komplex üzleti csomagok (Business Suite)', 'ágazatspecifikus ERP-megoldások', 'ERP a kis- és középvállalatoknak', 'a mainframe-ek visszatérése a KKV-knál'], [0, 1, 2], 'Plusz: alkalmazásintegráció.']
]);
