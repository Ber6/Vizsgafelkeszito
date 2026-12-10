addSec({ id: 10, title: 'Rendszerelemzési technikák', ch: '14.', min: 12, md: `
# 10. Rendszerelemzési technikák a gyakorlatban
*Tankönyv: 14. fejezet – példa: **Dr. Bubó Állatklinika***

## Diagramtechnikák a rendszerelemzés lépéseihez (📄)
| Rendszerelemzési lépés | Diagram |
|---|---|
| **szervezeti elemzés** | **szervezeti ábra** |
| **a meglévő rendszer fizikai elemzése** | **áramlási blokkdiagram**, **rendszer-folyamatábra**, **fizikai DFD** |
| **logikai modell – folyamatmodellezés** | **logikai DFD** + folyamatleírók: **logikai folyamatábra, döntési tábla, döntési fa, strukturált angol** + **adatszótár** |
| **logikai modell – adatmodellezés** | **egyedkapcsolat-diagram** |
| **logikai modell – funkciómodellezés** | **funkcionális egyedkapcsolat-diagram** |
| **funkcionális követelmények** | a logikai modell diagramjaival dolgozik tovább |
- A menedzsernek legalább **olvasni** kell tudnia őket; a gyakornokoknak leginkább a **logikai folyamatábra** és a **logikai DFD** kell.

## Fizikai elemzés
- **Szervezeti ábra:** a részlegek egymáshoz és az egészhez való viszonya.
- **Áramlási blokkdiagram:** a főbb **alrendszerek** és köztük az input-output folyamok – **anyag- és információáramlás** is. (A mintavizsga szerint az anyagáramlás jele a **vastag nyíl**.)
- **Rendszer-folyamatábra:** az információáramlás **fizikai megvalósítása**: helyszínek, dokumentumműveletek, döntések, hordozó- és tárolóeszközök.
- **Fizikai DFD:** hasonló szerep, de a jelölésrendszere lehetővé teszi, hogy **logikai modellé** alakítsuk.

## Logikai DFD (adatáramlási diagram)
- A folyamatokat és az információáramlást **logikai szinten** ábrázolja – elvonatkoztat a közvetítő médiumtól, a **helyszínektől és a személyektől**.
- **Elemei:** **folyamatok**, **adatfolyamok** (nyilak), **adattárak** (logikailag azonosítva: fájl, tábla, kartoték), **külső entitások** (= **adatforrás/nyelő** – a környezet elemei, amelyek inputot adnak/outputot kapnak).
- Többszintű: áttekintő DFD → részletes DFD-k (1. → 1.1, 1.2…).
- **Szabályok (📄):**
  - az adatáramlás **mindig egy folyamathoz** kapcsolódik → közvetlenül **nem köthető össze**: két külső entitás, két adattár, adattár és külső entitás
  - **minden folyamatnak van legalább egy inputja és egy outputja**
  - csak a rendszerhez tartozó folyamatokat ábrázoljuk
  - adattár felé mutató nyíl = **írás**, kifelé = **olvasás**
  - ugyanaz a külső entitás vagy adattár **többször is** szerepelhet, **folyamat nem**
  - **személyeket és helyszíneket nem jelölünk**; termékeket, anyagokat sem – csak a kísérő információt (a fizetség információ)
- Készítése: külső entitások táblázata (input/output) → adattárak → főbb tevékenységek → áttekintő DFD → számozás → részletezés.

## Folyamatleíró eszközök (📄)
- **Logikai folyamatábra (flowchart):** a lépések **sorrendje**, elágazások, **ciklusok** – szemléletes, de munkaigényes. Szabályai: **START**-tal kezdünk (terminátor: lekerekített téglalap), egy kimenő nyíl; **téglalap** = művelet (pontosan 1 be, 1 ki); **rombusz** = igen/nem kérdés (1 be, **2 ki**: igen/nem); több kimenetelű döntés = több egymás utáni kérdés; a nyíl **sorrendet** jelöl (egyenes – nem adatáramlást, mint a DFD-nél); lehetőleg egy **STOP**; minden útnak STOP-ba kell érnie.
- **Döntési tábla:** tömör táblázat; **sorai: feltételek és tevékenységek (teendők)**; minden feltételkombinációhoz megadja a teendőt (* = nem releváns). Készítése gondos munka, olvasása egyszerű. **Ciklust nem tud ábrázolni.**
- **Döntési fa:** szemléletesen mutatja a feltételvizsgálatok **sorrendjét**; **ciklust ez sem** tud.
- **Strukturált angol:** szöveges leírás, **átmenet a természetes és a programozási nyelv** között; kulcsszavak: **DO WHILE … ENDDO** (ismétlés), **IF … THEN … ELSE … ENDIF** (feltétel) – egymásba ágyazhatók. A **folyamatmodellezéshez** tartozik.
- **Adatszótár:** a DFD-n használt **adatfolyamokat és adattárakat** magyarázza részletesen (pl. SZÁMLA = ügyfél neve + címe + kezelés költsége + gyógyszerköltség + dátum).

## Adat- és funkciómodellezés
- **Egyedkapcsolat-diagram:** a nyilvántartott dolgok (személy, tárgy, esemény) – **egyedtípusok** – közötti kapcsolatok.
  - **1:1** (férj–feleség), **1:n** (anya–gyermek), **n:m** (tanár–diák)
  - a „több” jele a **„csirkeláb”** (szétágazó vonalvég); **szaggatott vonal** = a kapcsolat lehetséges, de nem biztos
  - készítésének lépései (a mintavizsga szerint): **egyedtípusok → kapcsolatok → tulajdonságtípusok → adattípusok** azonosítása
- **Funkcionális egyedkapcsolat-diagram:** a DFD folyamatait és az adatmodellt ötvözi funkcionális egységekbe.

## Könnyen összekeverhető
- **Áramlási blokkdiagram vs. rendszer-folyamatábra:** alrendszerek közti anyag- és információáramlás vs. a dokumentumok fizikai útja helyszínekkel.
- **Fizikai vs. logikai DFD:** helyszín, adathordozó is vs. csak a mi történik.
- **DFD vs. logikai folyamatábra:** adatok áramlása (hajlított nyíl) vs. lépések sorrendje (egyenes nyíl, START/STOP, rombusz).
- **Döntési tábla vs. döntési fa:** tömör táblázat minden kombinációval vs. a vizsgálatok sorrendje ágakkal – ciklust egyik sem.
- **Strukturált angol vs. folyamatábra:** szöveges vs. grafikus – mindkettő tud ciklust.
- **Adatszótár vs. egyedkapcsolat-diagram:** a DFD adatainak magyarázata vs. az egyedtípusok kapcsolatai.
` }, [
  ['mc', 'Milyen példán mutatja be a tankönyv a rendszerelemzési technikákat?', ['egy állatklinikán (Dr. Bubó)', 'egy autószalonon', 'egy könyvtáron', 'egy hipermarketen'], 'Dr. Bubó Állatklinika.'],
  ['mt', 'Párosítsa a rendszerelemzési lépéseket a diagramjaikkal!', [['szervezeti elemzés', 'szervezeti ábra'], ['a meglévő rendszer fizikai elemzése', 'áramlási blokkdiagram'], ['adatmodellezés', 'egyedkapcsolat-diagram'], ['folyamatmodellezés', 'logikai adatáramlási diagram']], 'A 14.1. alfejezet felosztása.'],
  ['ms', 'Melyek a meglévő rendszer fizikai elemzésének eszközei?', ['áramlási blokkdiagram', 'rendszer-folyamatábra', 'fizikai adatáramlási diagram', 'egyedkapcsolat-diagram', 'döntési tábla'], [0, 1, 2], 'Az E-K diagram az adatmodellezésé, a döntési tábla folyamatleíró eszköz.'],
  ['mc', 'Áramlási blokkdiagramon mi az anyagáramlás jele (a mintavizsga szerint)?', ['vastag nyíl', 'szaggatott nyíl', 'vékony nyíl', 'rombusz'], 'A blokkdiagram az anyag- és az információáramlást is jelöli, eltérő nyilakkal.'],
  ['tf', 'A logikai DFD elvonatkoztat a közvetítő médiumtól, a helyszínektől és a feladatot végrehajtó személyektől.', true, 'Ezért logikai szintű.'],
  ['ms', 'Melyek a logikai DFD elemei?', ['folyamatok', 'adatfolyamok', 'adattárak', 'külső entitások', 'helyszínek'], [0, 1, 2, 3], 'Helyszíneket és személyeket a DFD nem jelöl.'],
  ['fill', 'A DFD-n a környezet inputot adó vagy outputot fogadó elemét külső entitásnak vagy adatforrás/……… nevezzük.', ['nyelő', 'nyelőnek'], 'Adatforrás/nyelő.'],
  ['tf', 'A DFD-n két adattár közvetlenül összeköthető egy adatfolyammal.', false, 'Az adatáramlás mindig egy folyamathoz kapcsolódik: nem köthető össze két külső entitás, két adattár, adattár és külső entitás.'],
  ['tf', 'A DFD-n minden folyamatnak legalább egy inputja és egy outputja van.', true, 'DFD-szabály.'],
  ['tf', 'Az áttekinthetőség kedvéért a DFD-n ugyanazt a folyamatot többször is lerajzolhatjuk.', false, 'Külső entitást és adattárat szabad többször ábrázolni, folyamatot nem.'],
  ['mc', 'Mit jelent a DFD-n az adattár felé mutató nyíl?', ['írunk az adattárba', 'olvasunk az adattárból', 'törlünk az adattárból', 'a lépések sorrendjét'], 'Kifelé mutató nyíl = olvasás.'],
  ['ms', 'Melyek a DFD folyamatait részletező folyamatleíró eszközök?', ['logikai folyamatábra', 'döntési tábla', 'döntési fa', 'strukturált angol', 'szervezeti ábra'], [0, 1, 2, 3], 'A szervezeti ábra a szervezeti elemzés eszköze.'],
  ['mc', 'Melyik modellezési típushoz tartozik a strukturált angol?', ['folyamatmodellezés', 'adatmodellezés', 'funkciómodellezés', 'szervezeti elemzés'], 'Folyamatleíró eszköz a logikai DFD mellett.'],
  ['ms', 'Melyek a döntési táblázat sortípusai?', ['feltételek', 'tevékenységek (teendők)', 'adattárak', 'entitások'], [0, 1], 'A döntési tábla a feltételeket rendeli össze a teendőkkel.'],
  ['ms', 'Mely folyamatleíró eszközök NEM alkalmasak ciklikus ismétlődések ábrázolására?', ['döntési tábla', 'döntési fa', 'logikai folyamatábra', 'strukturált angol'], [0, 1], 'A folyamatábra és a strukturált angol (DO WHILE) tud ciklust.'],
  ['mt', 'Párosítsa a strukturált angol szerkezeteit!', [['DO WHILE … ENDDO', 'ismétlés, amíg a feltétel fennáll'], ['IF … THEN … ELSE … ENDIF', 'feltételes végrehajtás']], 'Egymásba ágyazhatók, mint a zárójelek.'],
  ['tf', 'A strukturált angol átmenet a természetes és a programozási nyelvek között.', true, 'Kulcsszavakkal zárt szerkezeteket alkot.'],
  ['mc', 'Mire való az adatszótár?', ['a DFD-n szereplő adatfolyamok és adattárak részletes magyarázatára', 'az egyedtípusok közötti kapcsolatok ábrázolására', 'a szervezeti hierarchia leírására', 'a lépések sorrendjének ábrázolására'], 'Pl. SZÁMLA = ügyfél neve + címe + …'],
  ['mc', 'A logikai folyamatábrán melyik szimbólum jelöli az igen/nem kérdést?', ['rombusz', 'téglalap', 'lekerekített téglalap', 'kör'], 'A rombuszból pontosan két nyíl indul (igen/nem).'],
  ['tf', 'A logikai folyamatábrán a téglalaphoz pontosan egy befutó és egy kiinduló nyíl csatlakozik.', true, 'A téglalap a feltételvizsgálat nélküli művelet.'],
  ['tf', 'A logikai folyamatábrán a nyíl az adatok áramlását jelöli, mint a DFD-n.', false, 'A folyamatábrán a nyíl sorrendet jelöl (egyenes), a DFD-n adatáramlást.'],
  ['mc', 'Hogyan ábrázolunk egy háromféle kimenetelű döntést (diák / nyugdíjas / egyéb) az egyszerű logikai folyamatábrán?', ['két egymást követő igen/nem kérdéssel', 'egy három kimenetű rombusszal', 'döntési táblával a rombusz helyén', 'nem ábrázolható'], 'Csak igen/nem kérdések vannak, ezért több kérdésre bontjuk.'],
  ['mt', 'Párosítsa a kapcsolattípusokat a tankönyv példáival!', [['1:1', 'férj–feleség'], ['1:n', 'anya–gyermek'], ['n:m', 'tanár–diák']], 'Egyedkapcsolat-diagram.'],
  ['mc', 'Mit jelöl az egyedkapcsolat-diagramon a „csirkeláb” (szétágazó vonalvég)?', ['a „több” oldalt', 'a lehetséges, de nem biztos kapcsolatot', 'az elsődleges kulcsot', 'az adatáramlás irányát'], 'A szaggatott vonal jelzi a nem biztos kapcsolatot.'],
  ['ord', 'Az egyedkapcsolat-diagram lépései sorrendben (a mintavizsga szerint):', ['egyedtípusok azonosítása', 'kapcsolatok azonosítása', 'tulajdonságtípusok azonosítása', 'adattípusok azonosítása'], 'Egyedtípusok → kapcsolatok → tulajdonságtípusok → adattípusok.'],
  ['mc', 'Melyik diagram ötvözi a DFD folyamatait és az adatmodellt funkcionális egységekbe?', ['funkcionális egyedkapcsolat-diagram', 'áramlási blokkdiagram', 'döntési fa', 'rendszer-folyamatábra'], 'Ez a funkciómodellezés eszköze.']
]);
