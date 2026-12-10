addSec({ id: 9, title: 'A strukturált rendszerfejlesztési életciklus (SDLC)', ch: '13.', min: 13, md: `
# 9. A strukturált rendszerfejlesztési életciklus (SDLC)
*Tankönyv: 13. fejezet*

## Alapok
- **SDLC (Systems Development Life Cycle)**, a 80-as évek **vízesésmodellje** – egyedi szoftverek fejlesztésére. A tervezést és a megvalósítást részletezi, a használatot és az elavulást összevonja.
- **Strukturált megközelítés:** két szint – **fizikai** (a ténylegesen létező rendszer minden részlettel: hány példány, ki viszi, hova) és **logikai** (csak az, **mi** történik, nem az, hogyan és mivel).
- Menete: a meglévő rendszer **fizikai** elemzése → **logikai modell** → az új rendszer tervezése **logikai** szinten → vissza a **fizikai** szintre (megvalósítási részletek).
- **Lineáris:** egy fázis csak akkor kezdődik, ha az előző befejeződött.

## A 8 fázis (📄)
1. **A feladat és a célok meghatározása** – output: írásos **projektindítási megbízás**
2. **Megvalósíthatósági tanulmány** – érdemes-e belefogni, melyik alternatíva a legjobb
3. **Rendszerelemzés** – az üzleti rendszer megértése, a **logikai modell**, az információs igények részletes felmérése (**mit** kell tudnia az új rendszernek)
4. **Koncepcionális tervezés** – **hogyan**: a főbb alternatívák (központosított vagy elosztott, azonnali vagy kötegelt…) költség-haszon elemzéssel; a megrendelő választ
5. **Részletes tervezés** – a **rendszerspecifikáció**
6. **Kivitelezés (implementáció)** – programozás, hardver, dokumentáció, tesztelés, betanítás
7. **Átállás** – éles használatba vétel
8. **Kiértékelés és üzemeltetés** – időben a **leghosszabb** szakasz

## Megvalósíthatósági tanulmány
- A rendszerszervezők megismerik: szervezeti felépítés és célok, tevékenységek, meglévő IR, **szervezeti kultúra**, gazdasági-társadalmi környezet – **ki, mit, mikor, hol, hogyan, miért**.
- **Adatgyűjtési módszerek (📄):** **megfigyelés, interjú, kérdőív** (sok ember, egyszerű kérdések), **dokumentumok átvizsgálása** (szabályzatok, munkaköri leírások, nyomtatványok), **mérések** (méréssorozat + statisztika).
- Mélysége: minél nagyobb a beruházás, annál alaposabb – de ha a projektet leállítják, a ráfordítás elveszik.
- **Részei:** azonosítók; háttér; vizsgálati módszerek; a jelenlegi rendszer; követelmények; javasolt rendszer(ek) – alternatívák; **megvalósíthatóság** alternatívánként; fejlesztési ütemterv; mellékletek.
- **A megvalósíthatóság 3 szempontja (📄):** **gazdasági** (költség–haszon), **technikai** (van-e megoldás, beszerezhetők, megbízhatók-e az eszközök), **szervezeti** (illeszkedés a szervezethez és kultúrához, a felhasználók együttműködése, jogszabályok). *(Marketing-megvalósíthatóság nincs!)*
  - költségek: elemzés és tervezés, hardver, szoftver, szerelés, **betanítás**, **átállás** (konverzió, párhuzamos futtatás), elbocsátás, üzemeltetés
  - haszon (csak részben számszerűsíthető): kisebb működési költség, nagyobb forgalom, kisebb készlet, gyorsabb pénzforgás, kevesebb hiba, jobb döntés, elégedettebb ügyfél, jobb arculat
- Az **IFB** dönt a folytatásról, jóváhagyja az előzetes költségvetést és ütemtervet. A tanulmány akkor jó, ha a határok nagyságrendileg tarthatók.

## Rendszerelemzés
- Teljes mélységű elemzés, ugyanazokkal a módszerekkel. Fő eszközei a **diagramtechnikák** (a menedzsernek is olvasnia kell tudni őket).
- **Lépései (📄):** **szervezeti elemzés** → **a meglévő rendszer fizikai elemzése** (alrendszerek, inputok, outputok; ki, mit, mikor, hol, hogyan, miért) → **a logikai modell elkészítése** → **a funkcionális követelmények meghatározása** (a megrendelővel; pl. legyen-e előjegyzés a videotékában) → módosított logikai modell = a tervezés alapja.
- **A logikai modell 3 része:** **folyamatmodellezés** (adatfeldolgozási folyamatok és adatfolyamok), **adatmodellezés** (az adatok logikai kapcsolatai), **funkciómodellezés** (a kettő ötvözete funkciónként).

## Rendszertervezés
- **Koncepcionális:** alternatívák: központosított vagy elosztott; integrált adatbázis vagy külön fájlok; azonnali vagy kötegelt; inputmódszerek; kész vagy saját program; hardver; biztonság → költség-haszon elemzéssel a megrendelő elé.
- **Részletes:** a **rendszerspecifikáció** tartalma: hardver, szoftver (modulok, képernyőtervek, tesztelési terv), adatok (szerkezet, kódrendszer, jogok), **ügyviteli eljárások** (munkaköri leírások), biztonság, ütemterv, **költségvetés** (itt már jó közelítéssel).

## Megvalósítás
- **Kivitelezés:** programok beszerzése/paraméterezése, megírása, dokumentálása, tesztelése; hardver; **betanítás**; jogosultságok; **adatbetöltés** (konverzió); **próbaüzem**.
- **Átállási módszerek (📄):**
  - **közvetlen:** egyik napról a másikra – **legolcsóbb, legkockázatosabb** (kis cég, kis változás)
  - **párhuzamos:** egy ideig a régi és az új egyszerre – **biztonságos, de drága** (dupla munka; pl. Posta)
  - **fokozatos:** a funkciókat egymás után állítják át (pl. Neptun)
  - **kísérleti (moduláris, pilot):** előbb egy vagy néhány **fióknál** (pl. gyógyszertárak)
  - kombinálhatók

## Fenntartás
- **A fejlesztés kiértékelésének szempontjai:** költségkeret, határidő, funkcionálisan helyes működés, hatékonyság, a betanítás eredményessége, a dokumentáció minősége.
- **Folyamatos üzemeltetés:** eszközök felügyelete és karbantartása (hardver, programok, vírusok, adatok, archiválás, jogok); **változtatások kezelése** (igények, prioritások, végrehajtás, kiértékelés); **időszakos felülvizsgálat** (helyes működés, költségek, várható élettartam) → ebből dönti el az IFB, mikor kell új rendszer.

## Értékelés
- **Előnyök:** kisebb, kezelhető részekre bont; a szigorú sorrend összehangol; a fázisok **dokumentumai** ellenőrizhetővé teszik a folyamatot és kommunikációs eszközök; a **költségek időbeli eloszlása** (az elején olcsó, a drága implementáció előtt már pontos terv van).
- **Hátrányok:** nagy munka- és időigény (**elavulhat, mire elkészül**); drága precizitás; a felhasználó **nem próbálhatja ki** előre; **nehézkes utólagos módosítás**; drága egyedi karbantartás. → **Közepes és nagy** feladatokra; nagyon nagynál „az **analízis paralízist** okoz”.

## Könnyen összekeverhető
- **Fizikai vs. logikai szint:** ki, hol, hogyan, mivel vs. csak mi történik.
- **Rendszerelemzés vs. koncepcionális tervezés:** MIT kell tudnia vs. HOGYAN valósítsuk meg (alternatívák).
- **Koncepcionális vs. részletes tervezés:** átfogó alternatívák, a megrendelő választ vs. teljes rendszerspecifikáció.
- **Megvalósíthatósági tanulmány vs. rendszerelemzés:** előzetes, nagy vonalú vizsgálat vs. teljes mélységű elemzés.
- **Fokozatos vs. kísérleti átállás:** funkcióként egymás után vs. először csak néhány fióknál.
- **Közvetlen vs. párhuzamos:** olcsó, kockázatos vs. biztonságos, drága.
` }, [
  ['tf', 'Az SDLC vízesésmodelljét egyedi szoftverek fejlesztésére dolgozták ki a 80-as években.', true, 'Alaplépései azóta is megjelennek más módszerekben.'],
  ['tf', 'A strukturált módszertanban az új rendszert először fizikai szinten tervezik meg, és csak utána készül el a logikai modell.', false, 'Fordítva: a meglévő rendszer fizikai elemzése után logikai modell készül, azon tervezik az új rendszert, és csak utána jön a fizikai szint.'],
  ['ord', 'Állítsa az SDLC első fázisait sorrendbe!', ['a feladat és a célok meghatározása', 'megvalósíthatósági tanulmány', 'rendszerelemzés', 'koncepcionális tervezés', 'részletes tervezés'], 'Utána: kivitelezés, átállás, kiértékelés és üzemeltetés.'],
  ['ord', 'Állítsa az SDLC utolsó fázisait sorrendbe!', ['részletes tervezés', 'kivitelezés (implementáció)', 'átállás', 'kiértékelés és üzemeltetés'], 'A 8 fázis második fele.'],
  ['fill', 'Hány fázisból áll a tankönyv szerinti strukturált rendszerfejlesztési életciklus?', ['8', 'nyolc'], '8 fázis.'],
  ['mc', 'Mi az 1. fázis (a feladat és a célok meghatározása) outputja?', ['írásos projektindítási megbízás', 'rendszerspecifikáció', 'megvalósíthatósági tanulmány', 'logikai modell'], 'Ez lesz az egész projekt kiindulópontja.'],
  ['ms', 'Milyen módszerekkel gyűjtenek információt a rendszerszervezők?', ['megfigyelés', 'interjú', 'kérdőív', 'dokumentumok átvizsgálása', 'próbavizsga'], [0, 1, 2, 3], 'Plusz mérések (méréssorozatok).'],
  ['mc', 'Mikor célszerű kérdőívet használni?', ['ha sok embert kell megkérdezni, és a kérdések egyszerűen megfogalmazhatók', 'ha egyetlen vezetőt kell részletesen kikérdezni', 'ha a munkafolyamat időtartamát kell mérni', 'ha a szabályzatokat kell áttekinteni'], 'A tankönyv szerint.'],
  ['mc', 'Mi nem része a megvalósíthatósági tanulmánynak?', ['marketing-megvalósíthatóság', 'gazdasági megvalósíthatóság', 'technikai megvalósíthatóság', 'szervezeti megvalósíthatóság'], 'Három szempont: gazdasági, technikai, szervezeti.'],
  ['mt', 'Párosítsa a megvalósíthatósági szempontokat!', [['gazdasági', 'költségek és haszon elemzése'], ['technikai', 'van-e megoldás, beszerezhetők-e az eszközök'], ['szervezeti', 'illeszkedés a szervezethez, kultúrához, jogszabályokhoz']], 'A javasolt rendszer megvalósíthatósága.'],
  ['tf', 'A megvalósíthatósági tanulmány alapján az IFB dönti el, hogy folytatható-e a projekt.', true, 'Jóváhagyja az előzetes költségvetést és ütemtervet is.'],
  ['mc', 'Strukturált módszertan: melyik fázisban készül el az üzleti rendszer logikai modellje?', ['rendszerelemzés', 'megvalósíthatósági tanulmány', 'koncepcionális tervezés', 'kivitelezés'], 'A rendszerelemzés célja az üzleti rendszer megértése és logikai modellezése.'],
  ['ord', 'Állítsa a rendszerelemzés lépéseit sorrendbe!', ['szervezeti elemzés', 'a meglévő rendszer fizikai szintű elemzése', 'a logikai modell elkészítése', 'a funkcionális követelmények meghatározása'], 'A módosított logikai modell lesz a tervezés alapja.'],
  ['ms', 'Melyek a logikai modell készítésének részei?', ['folyamatmodellezés', 'adatmodellezés', 'funkciómodellezés', 'hardvermodellezés'], [0, 1, 2], 'A funkciómodellezés ötvözi a folyamat- és az adatmodellt.'],
  ['mc', 'Melyik fázisban vizsgálják a főbb megvalósítási alternatívákat (pl. központosított vagy elosztott, azonnali vagy kötegelt)?', ['koncepcionális tervezés', 'részletes tervezés', 'rendszerelemzés', 'átállás'], 'A megrendelő költség-haszon elemzés alapján választ.'],
  ['fill', 'A részletes tervezés során készülő, a hardvert, szoftvert, adatokat, eljárásokat stb. részletező dokumentum:', ['rendszerspecifikáció', 'rendszerspecifikációt', 'specifikáció'], 'A rendszerspecifikáció.'],
  ['tf', 'A részletes tervezés fázisában már jó közelítéssel megadható az összes várható költség.', true, 'A rendszerspecifikáció része a költségvetés.'],
  ['ms', 'Mely tevékenységek tartoznak a kivitelezéshez (implementációhoz)?', ['programok megírása és tesztelése', 'a felhasználók betanítása', 'adatok betöltése', 'a megvalósíthatósági tanulmány elkészítése'], [0, 1, 2], 'A tanulmány a 2. fázis.'],
  ['mc', 'Melyik átállási módszer a legolcsóbb, de a legkockázatosabb?', ['közvetlen', 'párhuzamos', 'fokozatos', 'kísérleti'], 'Egyik napról a másikra – csak kis cégnél vagy minimális változásnál.'],
  ['mc', 'Melyik átállási módszer kapcsolódik a pilot-projekthez?', ['kísérleti', 'párhuzamos', 'közvetlen', 'fokozatos'], 'Kísérleti (moduláris): először csak egy vagy néhány fióknál.'],
  ['mt', 'Párosítsa az átállási módszereket a példákkal!', [['párhuzamos', 'a Posta egy ideig kézzel is könyvelt'], ['fokozatos', 'a főiskola funkcióról funkcióra állt át a Neptunra'], ['kísérleti', 'először csak néhány gyógyszertár használta a programot']], 'A tankönyv példái.'],
  ['tf', 'A párhuzamos átállás biztonságos, de költséges, mert dupla munkát jelent.', true, 'Ezért hosszú sorok voltak a postán.'],
  ['ms', 'Melyek a fejlesztés kiértékelésének szempontjai?', ['a költségkeret betartása', 'a határidők betartása', 'a dokumentáció minősége', 'a versenytársak informatikai költése'], [0, 1, 2], 'Plusz: helyes működés, hatékonyság, a betanítás eredményessége.'],
  ['tf', 'Optimális esetben a kiértékelés és üzemeltetés a rendszer életének időben leghosszabb szakasza.', true, 'És eseményekben a legszegényebb.'],
  ['ms', 'Melyek az SDLC előnyei?', ['kisebb, kezelhető részekre bontja a fejlesztést', 'a fázisok dokumentumai lehetővé teszik az utólagos ellenőrzést', 'a költségek időbeli eloszlása javítja a gazdaságosságot', 'a felhasználók korán kipróbálhatják a rendszert', 'könnyű utólag módosítani'], [0, 1, 2], 'A korai kipróbálás hiánya és a nehézkes módosítás épp hátrány.'],
  ['tf', 'A strukturált rendszerfejlesztés egyik hátránya, hogy a rendszer már az elkészülése előtt elavulhat.', true, 'Nagy munka- és időigény.'],
  ['fill', 'Nagyon nagy rendszereknél a túl alapos elemzés megbéníthatja a fejlesztést: „az analízis ……… okoz”.', ['paralízist'], 'Analízis paralízis.'],
  ['ar', 'Az SDLC-t főként közepes és nagy feladatoknál érdemes alkalmazni,', 'mert precíz előkészítése és szigorú fázisrendje sok extra költséggel jár.', 'A', 'Mindkettő igaz, és az indoklás meg is magyarázza: kis feladatnál nem éri meg a többletköltség.']
]);
