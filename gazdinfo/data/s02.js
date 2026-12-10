addSec({ id: 2, title: 'Az adatok kezelésének technológiája', ch: '3.', min: 12, md: `
# 2. Az adatok kezelésének technológiája
*Tankönyv: 3. fejezet*

## Az adatok hierarchiája
- **Fizikai szint:** alapegység a **byte** = **8 bit**; a bit egy bináris számjegy (0 vagy 1). Egy byte-on **256** különböző érték ábrázolható.
- Többszörösök: 1 KB = 1024 byte, 1 MB = 1024 KB, 1 GB = 1024 MB, 1 TB = 1024 GB (közelítő számolásnál elég 1000-rel osztani).
- Karakterek kódolása: pl. **ASCII** (01000001 = 65 = „A”) – ez a kapocs a fizikai és a logikai szint között.
- **Logikai hierarchia:** **karakter → mező (field) → rekord (record) → fájl (állomány)**.
  - mező: megadott hosszúságú összefüggő karaktercsoport (név, lakcím)
  - rekord: logikailag összetartozó mezők (egy ügyfél adatai)
  - fájl: összetartozó rekordok összessége (az összes ügyfél)
- Tárigény-számolás: rekordhossz × rekordszám (pl. 105 byte × 10 000 ≈ 1,05 MB). Multimédia (kép, hang, videó) jóval nagyobb.

## Fájlalapú vs. adatbázis-alapú adatkezelés
- **Fájlalapú:** minden alkalmazás saját adatfájlokkal dolgozik → ugyanaz az adat **több helyen** (helypazarlás, hibalehetőség); előny: a fájl az alkalmazásra **optimalizálható**, gyorsabb.
- **Adatbázis:** egységes szerkezetű, összefüggő adatállomány több alkalmazás számára; használata **adatbázis-kezelő rendszerrel (DBMS)** történik.
- **A DBMS feladatai:** közvetít az írásnál/olvasásnál; adatszerkezet kialakítása, módosítása; rendezés, szűrés, lekérdezés; **hozzáférési jogok**; a felhasználás ellenőrzése, adminisztrálása; adatvédelem többfelhasználós környezetben.
- **Az adatbázis előnyei:** egységes, logikailag tiszta szerkezet **szükségtelen ismétlés nélkül**; a programok és az adatok **függetlenek** (könnyebb módosítás); rugalmas lekérdezés; jobb biztonság.
- **Hátrányai:** drága szoftver; költségesebb kialakítás és fenntartás; nagy helyigény; **lassabb elérés** (közbeiktatott DBMS); egy meghibásodás az **egész rendszert** érinti.

## Adatmodellezés
- Az adatbázis szerkezetét az **adatmodell** írja le. Kérdései: miről tárolunk adatot? milyen viszonyban vannak? milyen adatokat? mire használjuk? ki milyen hozzáférést kap?
- **Egyed (entitás):** amiről adatot tárolunk (egy ügyfél, egy termék). **Tulajdonság (attribútum):** az egyedről tárolt adat (név, cím). **Egyedtípus:** az azonos tulajdonságokkal leírt egyedek osztálya (Ügyfél, Termék).
- **Kapcsolat foka:**
  - **1:1** – egy ügyfél csak egy termékből vehet (életszerűtlen)
  - **1:n** – egy ügyfél több festményt vehet, de egy festményt csak egy ügyfél
  - **n:m** – egy ügyfél több termékből, egy termékből több ügyfél (általános eset)
- Az egyedtípusok és kapcsolataik meghatározása az **egyedkapcsolat-modellezés** (részletesen: 14. fejezet).

## Relációs adatbázisok
- A legelterjedtebb modell: **összekapcsolt táblák**.
- Szabályok:
  - minden **egyedtípusnak egy tábla** felel meg, soronként egy-egy egyed
  - **oszlop = tulajdonság (mező)**, fejléce a mezőnév; egy táblában nincs két azonos mezőnév
  - **minden cellában csak egy érték** (két telefonszámhoz két oszlop kell)
  - nincs két azonos sor; minden táblának van **elsődleges kulcsa**
- **Elsődleges kulcs (primary key):** az egyedet egyértelműen azonosító mező vagy mezőkombináció – **soha nem üres**, értéke **soronként különböző**. **Egyszerű kulcs:** egy mező; **összetett kulcs:** több mező együtt. Szükség esetén a tervező **új azonosító mezőt** vesz fel (pl. Ügyfélkód, automatikus számláló).
- **Idegen kulcs:** a kapcsolatot úgy hozzuk létre, hogy az egyik tábla elsődleges kulcsát elhelyezzük a másik táblában.
  - **1:n** kapcsolatnál az „1” oldal kulcsa kerül az „n” oldali táblába (az ügyfél kódja a Festmények táblába – fordítva nem menne).
  - **n:m** kapcsolatnál **új kapcsolótábla** kell (Vásárlás: ügyfélkód + termékkód + darab, dátum, saját azonosító).
- **Redundancia:** az adatok **felesleges ismétlése** – a tervezés alapelve, hogy ne legyen. (Az ügyfélkód ismétlődése a Vásárlás táblában *nem* redundancia; a név ismétlése már az lenne.)
- **Normalizálás:** formális szabályok (**normálformák**) ellenőrzése, hogy az adatbázis mentes legyen a redundanciától.

## Lekérdezések és jelentések
- **Relációs algebra:** a táblákon definiált műveletek, amelyek **eredménye ismét tábla**:
  - **select** – sorok kiválasztása
  - **project** – oszlopok kiválasztása
  - **join** – két tábla összekapcsolása elsődleges kulcs–idegen kulcs alapján
- Lekérdezőnyelvek: **SQL** (Structured Query Language – angol mondatszerű, a relációs adatbázisok „anyanyelve”) és **QBE** (Query By Example – minta alapján, felhasználóbarátabb).
- **Jelentés (report):** a tervezett, **nyomtatott output** táblákhoz vagy lekérdezésekhez.
- Az **MS Access** a legnépszerűbb mikrogépes relációs adatbázis-kezelő, és **negyedik generációs** eszköz is. Nagyobb rendszerek: Oracle, IBM DB2, MS SQL Server.

## Újabb adatbázismodellek (90-es évektől)
- Okok: nagyságrendekkel nagyobb tárolókapacitás, az **on-line elemzés (OLAP)** igénye, az on-line alkalmazások elterjedése.
- **OLAP (Online Analytical Processing):** nagy, bonyolult adatbázisok on-line elemzése. Műveletei: csoportosítás, összegzés; bonyolultabb számítások; **mélyfúrás (drill-down)** – az összesített adat összetevőinek vizsgálata egyre mélyebb szinten; **szeletelés és kockára vágás (slicing and dicing)** – több nézőpontból, különböző keresztmetszetek mentén. Fontos a **gyors** végrehajtás.
- **Multidimenzionális adatbázis:** a relációs 2D táblák helyett többdimenziós **hiperkockák**; az alapadatok mellett **előre kiszámított összesített értékeket** is tárol. A kocka **élei** az önálló mennyiségek (ügyfél, termék, idő), a **belsejében** az összefüggések értékei. Gyorsabb lekérdezés, de **lassabb adatbevitel/módosítás** (újra kell számolni). Gyakori: a napi működés **relációs tranzakciós** adatbázisban, az elemzés **adattárházban** (multidimenzionális). Pl. KSH.
- **Objektumorientált adatbázis:** az **objektum egységbe zárja az adatokat és a rajtuk végezhető műveleteket (eljárásokat)**. Előnyök: gyorsabb hálózati továbbítás, véletlen hibák elleni védelem (csak a megadott eljárásokon át érhető el az adat), jó **multimédiás** adatokhoz. **Öröklődés:** a szülő objektum tulajdonságait és műveleteit a leszármazottak öröklik (Bankszámla → folyószámla, megtakarítási számla). Felhasználás: **CAD/CAM, térinformatika, egészségügy** (röntgenkép). Forgalmazók: specializált cégek.

## Könnyen összekeverhető
- **Mező vs. rekord:** a mező egy adat (név); a rekord egy egyed összes mezője (egy ügyfél sora).
- **Egyed vs. egyedtípus:** egy konkrét ügyfél vs. az Ügyfél osztály (tábla).
- **Elsődleges vs. idegen kulcs:** az elsődleges a saját táblájában azonosít; az idegen egy másik tábla elsődleges kulcsa, a kapcsolatot teremti meg.
- **Egyszerű vs. összetett kulcs:** egy mező vs. több mező együttese.
- **Select vs. project:** select = sorok, project = oszlopok kiválasztása.
- **SQL vs. QBE:** SQL = mondatszerű kód; QBE = minta alapján, könnyebb.
- **Lekérdezés vs. jelentés:** a lekérdezés eredménye a képernyőn; a jelentés nyomtatott output.
- **Relációs vs. multidimenzionális:** 2D táblák, tiszta szerkezet vs. hiperkocka előre számolt összegekkel, gyors elemzés.
- **Drill-down vs. slicing and dicing:** lefelé a részletekbe vs. különböző nézőpontokból, keresztmetszetek mentén.
` }, [
  ['tf', 'Egy byte 8 bitből áll, így 256 különböző érték ábrázolható rajta.', true, '2^8 = 256.'],
  ['tf', '1 MB = 1000 KB pontosan.', false, '1 MB = 1024 KB (közelítő számolásnál szabad 1000-rel osztani, de a pontos érték 1024).'],
  ['ord', 'Állítsa az adatok logikai hierarchiáját a legkisebbtől a legnagyobbig!', ['karakter', 'mező', 'rekord', 'fájl'], 'Karakter → mező → rekord → fájl (állomány).'],
  ['mc', 'Hogyan nevezzük a logikailag összetartozó mezők együttesét?', ['rekord', 'fájl', 'tábla', 'adatmodell'], 'A rekord pl. egy ügyfél összes adata; a rekordok összessége a fájl.'],
  ['tf', 'Fájlalapú adatkezelésnél ugyanazt az adatot gyakran több helyen is tárolják.', true, 'Minden alkalmazásnak saját fájlja van → többszörös tárolás, helypazarlás, hibalehetőség.'],
  ['tf', 'A fájlalapú adatszervezés előnye, hogy a fájl szerkezete az adott alkalmazáshoz optimalizálható, ami gyorsabb működést ad.', true, 'Ezért volt szükséges a lassú gépek korában, és ma is indokolt lehet.'],
  ['ms', 'Melyek az adatbázis-kezelő rendszer (DBMS) feladatai?', ['közvetítés az írási és olvasási műveleteknél', 'az adatszerkezet kialakítása és módosítása', 'hozzáférési jogok kezelése', 'a hardver meghajtása bekapcsoláskor', 'a hálózati forgalom titkosítása'], [0, 1, 2], 'A DBMS közvetít, szerkezetet kezel, lekérdez, jogosultságot ad, ellenőriz, adatot véd. A boot az operációs rendszer feladata.'],
  ['ms', 'Melyek az adatbázisok hátrányai a fájlalapú tároláshoz képest?', ['drága adatbázis-kezelő programok', 'lassabb adatelérés a közbeiktatott DBMS miatt', 'a meghibásodás az egész rendszert érinti', 'a programok és adatok erősen függnek egymástól', 'sok szükségtelen adatismétlés'], [0, 1, 2], 'A programfüggetlenség és az ismétlésmentesség épp az adatbázis ELŐNYE.'],
  ['tf', 'Adatbázis használatakor a programok és az adatok függetlenek egymástól, ezért mindkettő könnyebben módosítható.', true, 'Ez az adatbázis egyik fő előnye.'],
  ['mt', 'Párosítsa a fogalmakat!', [['egyed', 'amiről adatot akarunk tárolni (pl. egy ügyfél)'], ['tulajdonság', 'az egyedről tárolt adat (pl. lakcím)'], ['egyedtípus', 'azonos tulajdonságokkal leírt egyedek osztálya'], ['kapcsolat foka', '1:1, 1:n vagy n:m']], 'Az adatmodellezés alapfogalmai.'],
  ['mc', 'Ügyfelek és egyedi festmények esetén (minden festményből csak egy van) milyen fokú a kapcsolat ügyfél és festmény között?', ['1:n', '1:1', 'n:m', '0:n'], 'Egy ügyfél több festményt vehet, de egy festményt csak egy ügyfél.'],
  ['mc', 'Ügyfelek és tömegtermékek között milyen kapcsolat a legáltalánosabb?', ['n:m', '1:n', '1:1', 'nincs kapcsolat'], 'Egy ügyfél több termékből, egy termékből több ügyfél vásárolhat.'],
  ['tf', 'Relációs táblában egy cellába több értéket is beírhatunk vesszővel elválasztva, ha ugyanahhoz a tulajdonsághoz tartoznak.', false, 'Minden cellába csak egy érték kerülhet; két telefonszámhoz két oszlop kell.'],
  ['tf', 'Az elsődleges kulcs értéke soha nem lehet üres, és soronként különböző.', true, 'Ez az elsődleges kulcs két feltétele.'],
  ['mc', 'Hogyan nevezzük azt a kulcsot, amelyet több mező együttese alkot?', ['összetett kulcs', 'idegen kulcs', 'egyszerű kulcs', 'másodlagos kulcs'], 'Egy mező = egyszerű kulcs; több mező együtt = összetett kulcs.'],
  ['fill', 'Az egyik tábla elsődleges kulcsát a hozzá kapcsolódó másik táblában ……… kulcsnak hívjuk.', ['idegen'], 'Az idegen kulcs teremti meg a táblák közti kapcsolatot.'],
  ['tf', 'n:m kapcsolatot két tábla között egy új, kapcsoló táblával valósítunk meg.', true, 'Pl. a Vásárlás tábla tartalmazza az ügyfélkódot és a termékkódot.'],
  ['tf', '1:n kapcsolatnál az „n” oldal elsődleges kulcsát tesszük idegen kulcsként az „1” oldali táblába.', false, 'Fordítva: az „1” oldal (ügyfél) kulcsa kerül az „n” oldali (festmény) táblába, különben nem tudnánk tárolni, ha valaki több festményt vesz.'],
  ['mc', 'Mit nevezünk redundanciának?', ['az adatok felesleges ismétlését', 'az adatok titkosítását', 'a táblák összekapcsolását', 'az elsődleges kulcs hiányát'], 'A relációs tervezés alapelve, hogy ne legyen redundancia.'],
  ['fill', 'Azt az eljárást, amely formális szabályok (normálformák) ellenőrzésével biztosítja, hogy az adatbázis mentes legyen a redundanciától, ……… nevezzük.', ['normalizálás', 'normalizálásnak'], 'Normalizálás – normálformák.'],
  ['mc', 'Mi lehet egy relációs algebrai művelet eredménye?', ['táblázat (tábla)', 'kocka', 'dimenzió', 'függvény'], 'A relációs algebra a táblákon definiál műveleteket, amelyek eredménye ismét tábla.'],
  ['mt', 'Párosítsa a relációs műveleteket!', [['select', 'sorok kiválasztása'], ['project', 'oszlopok kiválasztása'], ['join', 'két tábla összekapcsolása kulcsok alapján']], 'A három alapművelet.'],
  ['mc', 'Melyik lekérdezési mód a könnyebben érthető a felhasználó számára?', ['QBE (minta alapján)', 'SQL', 'gépi kód', 'assembly'], 'A QBE kényelmesebb; az SQL nagyobb felkészültséget igényel.'],
  ['fill', 'Az adatbázis-kezelőben megtervezett, nyomtatott outputot ……… (report) nevezzük.', ['jelentés', 'jelentésnek'], 'Jelentés készíthető táblához vagy lekérdezéshez.'],
  ['tf', 'Az MS Access negyedik generációs programozási eszköznek is tekinthető.', true, 'A tankönyv szerint a felhasználók is készíthetnek vele komplex alkalmazásokat.'],
  ['mc', 'Mit jelent az OLAP?', ['on-line elemző feldolgozást', 'on-line tranzakciófeldolgozást', 'objektumorientált lekérdezőnyelvet', 'operatív szintű információs rendszert'], 'Online Analytical Processing – nagy adatbázisok on-line elemzése.'],
  ['mc', 'Melyik OLAP-művelet az, amikor az országos forgalmat megyékre, városokra, majd üzletekre bontjuk?', ['mélyfúrás (drill-down)', 'szeletelés és kockára vágás', 'normalizálás', 'join'], 'Drill-down: az összesített adat összetevőinek vizsgálata egyre mélyebb szinten.'],
  ['tf', 'A multidimenzionális adatbázisok az alapadatok mellett előre kiszámított összesített értékeket is tárolnak.', true, 'Ezért gyorsabb az elemzés, de lassabb az adatbevitel és módosítás.'],
  ['ar', 'A multidimenzionális adatbázisokban az adatok bevitele és módosítása gyorsabb, mint a relációs adatbázisokban,', 'mert előre kiszámított összesített értékeket tárolnak.', 'D', 'Az állítás hamis (a bevitel LASSABB, mert minden érintett összeget újra kell számolni), az indoklás önmagában igaz.'],
  ['tf', 'Üzleti rendszereknél gyakori, hogy a napi tranzakciós adatbázis relációs, az elemzésre szánt adattárház pedig multidimenzionális.', true, 'A tranzakciós adatokat továbbviszik egy multidimenzionális adattárházba.'],
  ['tf', 'Az objektumorientált adatbázisban az objektum egységbe zárja az adatokat és a rajtuk végezhető műveleteket.', true, 'Egységbe zárás: adatok + eljárások.'],
  ['tf', 'Az objektumok használata önmagában megvéd a szándékos rongálás ellen.', false, 'Csak a véletlen hibákból eredő adatvesztés elkerülésében segít; a rosszindulatú felhasználás ellen nem véd.'],
  ['ms', 'Melyek az objektumorientált adatbázisok tipikus felhasználási területei?', ['CAD/CAM', 'térinformatika', 'egészségügyi képi információ (röntgen)', 'bankok napi könyvelése', 'egyszerű ügyfélnyilvántartás'], [0, 1, 2], 'A tankönyv ezt a hármat nevezi meg; jellemzően multimédiás, összetett adatok.'],
  ['mc', 'Melyik fogalom jelenti az objektumorientált adatbázisban, hogy a leszármazott objektum megkapja a szülő tulajdonságait és műveleteit?', ['öröklődés', 'egységbe zárás', 'normalizálás', 'redundancia'], 'Pl. a folyószámla örökli a Bankszámla attribútumait.']
]);
