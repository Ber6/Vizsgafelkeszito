addSec({ id: 1, title: 'Rendszerelmélet; hardver és szoftver', ch: '1–2.', min: 15, md: `
# 1. Rendszerelmélet; hardver- és szoftver-alapok
*Tankönyv: 1. és 2. fejezet*

## Rendszer és részei
- **Rendszer:** adott **határon belül**, valamilyen **cél** érdekében **együttműködő komponensek** halmaza (pl. vállalat, iskola, család).
- **Alrendszer:** a rendszer olyan része, amely maga is rendszer (rendszer a rendszerben) – pl. a vállalat pénzügy, marketing, gyártás, könyvelés, HR alrendszere.
- **Elem:** a legkisebb egység, amelyet **tovább már nem bontunk**, mert belső szerkezete a feladat szempontjából lényegtelen (vállalatnak a dolgozó).
- **Befogadó rendszer:** az a nagyobb rendszer, amelynek a vizsgált rendszer a része (vállalatnak az iparág). Mindig a **környezet része**.
- Ezek **relatív fogalmak**: ugyanaz az objektum (pl. az emberi test) lehet rendszer (orvos), alrendszer (település egészségügye), befogadó rendszer (agykutatás), elem (szociológus) vagy környezet (víruskutató).

## Határ és környezet
- **Határ:** az a közeg, amely a rendszert más rendszerektől elválasztja. Információs rendszernél **csak elméletileg** létezik – az elemző dönti el.
- Két döntő kérdés – egy objektum akkor **van a rendszeren belül**, ha **mindkettőre igen** a válasz:
  1. **Fontos-e** a rendszer céljainak eléréséhez?
  2. Tudja-e az elemző **jelentősen befolyásolni a paramétereit**?
- **Környezet:** a határon kívüli világ azon része, amely **hat a rendszerre**, de paramétereit az elemző **nem tudja jelentősen befolyásolni** (pl. konkurensek, iparág, világgazdaság).

## Input, output, interfész
- **Input:** a környezetből bejövő energiák.
  - **jel input:** ebből állítja elő a rendszer az outputot (gyárnál a nyersanyag)
  - **fenntartó input:** a működést biztosítja (áram, gáz, munkaerő)
- **Output:** a környezetbe kibocsátott energiák – **hasznos output** (végtermék) és **hulladék output** (melléktermék: füst, hő).
- **Interfész:** az a felület/közeg, amely az egyik rendszer outputját a másik inputjára **továbbítja (változtatás nélkül)**; mindig **két rendszer határa között** van (szállítóeszköz, kábel, levegő).

## Visszacsatolás, Ashby törvénye
- **Nyílt hurkú** (visszacsatolás nélküli) rendszer: nem szabályozza magát (hősugárzó). **Zárt hurkú**: van visszacsatolás (termosztátos fűtés).
- **Visszacsatolás:** mérjük a **kimenetet**, és szükség esetén úgy változtatjuk a **bemenetet**, hogy a rendszer a céloknak megfelelően működjön.
- **Ashby törvénye:** a vezérléshez **minden lehetséges rendszerállapothoz** tartoznia kell egy **vezérlési eljárásnak**. (Kulcsszavak: vezérlés, rendszerállapot.)
- Sok állapot esetén két út: a vezérlési állapotok számát **növeljük** (korlátosan), vagy a figyelembe vett rendszerállapotok számát **csökkentjük** (csak a legvalószínűbbekre készülünk).

## Fekete doboz, nyitott/zárt, fizikai/fogalmi
- **Fekete doboz elmélet:** a belső felépítést figyelmen kívül hagyva **csak az inputok és outputok összefüggéséből** következtetünk. Feltételei: a működés **időben állandó**, a dobozok **egymástól függetlenek**. Az elemek is fekete dobozok.
- **Zárt rendszer:** nincs kapcsolata a környezettel (se input, se output) – csak laboratóriumban; elemzéskor hasznos közelítés. **Nyitott:** van inputja és outputja – a valóságban minden rendszer bizonyos fokig nyitott.
- **Entrópia:** a belső **rendezetlenség** mérőszáma. Nyitott rendszerben a **fenntartó inputok** szabályozzák (nőhet, csökkenhet, állandó); **zárt rendszer entrópiája sosem csökkenhet**.
- **Fizikai rendszer:** ténylegesen létezik (vállalat, gép). **Fogalmi rendszer:** csak **reprezentál** egy fizikai rendszert (modell). Tervezéskor először a fogalmit alkotjuk meg.
- A rendszerszemlélet előnyei: egészként látjuk a feladatot; alrendszerekre bontással elemezhető; általános, sok területen használható; analógiák; **kommunikációs eszköz** különböző szakemberek között; hangsúlyozza a részek együttműködését, a környezetet és a visszacsatolást.

## Hardver
- **Számítógép:** utasításkészletéből összeállított programokat tárol és végrehajt. **Hardver** = fizikai részek, **szoftver** = programok; **számítógépes rendszer = hardver + szoftver + adatok**.
- **IT (információtechnológia)** = számítástechnikai **és telekommunikációs** eszközök és módszerek együttese.
- **Input eszköz:** billentyűzet, egér, scanner, vonalkódolvasó, mágneses leolvasó, mikrofon, kamera, VR-kesztyű.
- **Output eszköz:** képernyő (CRT – régi; LCD/TFT – lapos, kíméli a szemet), nyomtatók: **tintasugaras** (kis mennyiség), **lézer** (kiváló minőség, nagy mennyiségre gazdaságos), **mátrix** (gyengébb kép, de **hiteles másolat, rejtett nyomtatás** – hivatalok), **hőnyomtató** (hőpapír, festék nélkül – bankautomata), rajzgép, hangszóró.
- **Input és output egyszerre:** érintőképernyő, VR-sisak.
- **Terminál:** speciális célú adatki- és -beviteli eszköz (POS pénztárgép, kártyaterminál, bankjegykiadó automata).
- **Központi egység:** **vezérlőegység (CU)** + **aritmetikai-logikai egység (ALU)** + **központi memória (RAM)**. CU + ALU = **CPU**; mikroszámítógépben egy chipen: **processzor**.
- Sebesség: **órajel** (MHz → GHz), de ma inkább **architektúra** (többmagos processzorok), **cache**, **adatsín (bus)**; műveleti sebesség mértéke: **FLOPS**.
- **RAM:** véletlen elérésű, gyors, de **kikapcsoláskor törlődik**. **ROM:** csak olvasható, állandó tartalom (indítóprogram).
- **Háttértárak:** merevlemez (winchester), hajlékonylemez, CD (ROM / R / RW), DVD, flash (pendrive), **mágnesszalag** (leglassabb, legolcsóbb – mentés, archívum). Nagy rendszereknél: **RAID** (redundáns lemeztömb – több példányban tárol), **SAN** (adattároló hálózat).
- Minél nagyobb a RAM, annál gyorsabb a gép; a gyors memória GB-ra vetítve sokkal drágább, mint a háttértár.
- Több processzor: segédprocesszor; **multiprocesszoros** gép (valódi párhuzamos végrehajtás); **szuperszámítógép** (száz-ezer processzor); alternatíva: klaszter, grid.
- **Méret szerint** (növekvő): mikroszámítógép → középkategória (midrange) → nagyszámítógép (mainframe; piacát ~90%-ban az IBM uralja) → szuperszámítógép. Mikroszámítógépek: asztali, hordozható (laptop), kézi (PDA).
- **Felhasználás szerint:** személyi számítógép (egy felhasználó, mindig mikrogép), kliens (hálózati munkahely), professzionális munkaállomás (tervezés), **szerver** (más gépeknek nyújt szolgáltatást; jellemzően középkategória).

## Szoftver
- **Rendszerszoftver:** az alapvető működést biztosítja – rendszerelméletileg **interfész a hardver és az alkalmazások között**. Csoportjai: **rendszerműködtető programok, segédprogramok, fejlesztőprogramok**.
- **Felhasználói (alkalmazói) szoftver:** a felhasználó információfeldolgozási igényét elégíti ki.
- **Operációs rendszer** alapfeladatai: rendszerindítás (boot), programok futtatása, **erőforrások kezelése** (I/O, háttértár, memória). Bekapcsolástól kikapcsolásig fut, egy része mindig a memóriában van.
- **Multitaszk:** egyszerre több program; **időosztásos (time sharing):** több felhasználó egyszerre (egyprocesszoros gépen csak látszólag párhuzamos).
- Segédprogramok: állománykezelő, adminisztrációs, hálózati kommunikációs, vírusellenőrző.
- **Programozási nyelvek generációi:**
  1. **gépi kód** (0/1, géphez kötött, nem hordozható)
  2. **assembly** (szimbolikus, hárombetűs rövidítések; fordító: **assembler**; még géphez kötött)
  3. **procedurális / eljárásorientált** (BASIC, FORTRAN, PASCAL, COBOL, C; fordító: **compiler**; **gépfüggetlen**)
  4. **negyedik generáció**: táblázatkezelő, adatbázis-kezelő, alkalmazásgenerátor (Excel, Access) – a „**mit**” kell megadni, nem a „hogyan”; korlátozott feladatkör, többnyire **interpreterként** fut, lassabb
  - **objektumorientált** (C++, Java): adatok + eljárások zárt objektumokban → újrahasznosíthatóság. Java: hardver- és op.rendszer-független, **applet** a böngészőben (Java virtuális gép).
- **Interpreter:** nem készít önálló futtatható kódot, fordítás közben azonnal futtat. **Compiler:** futtatható kódot állít elő.
- **Forráskód:** a programozási nyelven megírt **szöveges dokumentum**. **Nyílt forráskód:** hibák könnyebben kiszűrhetők; licencszerződéssel is terjeszthető (Linux).
- Felhasználói programok: szériaprogram, egyedi (rendelésre), saját készítésű; egygépes vagy hálózati.
- **Irodai automatizálási rendszer (OAS):** szövegszerkesztő, táblázatkezelő, adatbázis-kezelő, prezentációs program + kommunikáció (e-mail, fax, csoportmunka, telekonferencia, távmunka). **Workflow (ügyviteli folyamatirányítás):** KI, MIKOR, HOL, MIT, HOGYAN csinál.

## Könnyen összekeverhető
- **Alrendszer vs. befogadó rendszer:** az alrendszer a vizsgált rendszer *része*; a befogadó rendszer az, aminek a vizsgált rendszer a *része*.
- **Elem vs. alrendszer:** az elemet tovább nem bontjuk; az alrendszer belső szerkezete számít.
- **Környezet vs. rendszer:** a határ kérdése – fontos ÉS befolyásolható → belül; különben kívül.
- **Jel input vs. fenntartó input:** a jelből lesz az output; a fenntartó a működést tartja fenn.
- **Interfész vs. határ:** az interfész két rendszer határa *között* továbbít.
- **Zárt vs. nyitott rendszer:** zártnak nincs se inputja, se outputja; entrópiája nem csökkenhet.
- **Fizikai vs. fogalmi rendszer:** a fogalmi csak modell, reprezentáció.
- **RAM vs. ROM:** RAM írható, de felejt; ROM állandó, csak olvasható.
- **Compiler vs. interpreter:** a compiler futtatható kódot készít; az interpreter „tolmácsol”, azonnal futtat.
- **Multitaszk vs. időosztás:** több program egyszerre vs. több felhasználó egyszerre.
- **Terminál:** célspecifikus, egyszerűsített megjelenítésű, input és output egyben.
` }, [
  ['tf', 'A rendszer egy adott határon belül, valamilyen cél érdekében együttműködő komponensek halmaza.', true, 'Ez a tankönyvi definíció: határ + cél + együttműködő komponensek.'],
  ['tf', 'A befogadó rendszer a vizsgált rendszer egyik alrendszere.', false, 'Fordítva: a befogadó rendszer az a nagyobb rendszer, amelynek a vizsgált rendszer a része (a vizsgált rendszer az ő alrendszere).'],
  ['tf', 'Az elem a rendszer legkisebb egysége, amelynek belső szerkezete az adott feladat szempontjából lényegtelen.', true, 'Az elemet tovább már nem bontjuk – lényegében fekete doboz.'],
  ['tf', 'Az elem, alrendszer és befogadó rendszer abszolút fogalmak: egy objektum mindig ugyanabba a kategóriába tartozik.', false, 'Relatív fogalmak: attól függ, mi a vizsgálat tárgya (pl. az emberi test lehet rendszer, alrendszer, elem vagy környezet is).'],
  ['tf', 'Információs rendszerek határa fizikailag is létezik, ezért könnyen megadható.', false, 'Információs rendszernél a határ csak elméletileg létezik – az elemző dönti el, mi tartozik bele.'],
  ['mc', 'A rendszer melyik fogalmához kötődik az a kérdés, hogy „tudjuk-e jelentősen befolyásolni az objektum paramétereit”?', ['a rendszer határához', 'az elemhez', 'a kapcsolathoz', 'az outputhoz'], 'A két határkérdés: fontos-e a célhoz, és befolyásolható-e. Ha mindkettőre igen → a határon belül van.'],
  ['tf', 'A környezet a határon kívüli világ azon része, amely hat a rendszerre, de az elemző nem tudja jelentősen befolyásolni a paramétereit.', true, 'Pontosan ez a környezet definíciója.'],
  ['tf', 'A befogadó rendszer mindig a környezet része.', true, 'A tankönyv kimondja: ha a vizsgált rendszer egy nagyobb rendszer része, az a nagyobb rendszer a környezet egy részét képezi.'],
  ['mc', 'Egy termelő vállalatnál a felhasznált villamos energia milyen input?', ['fenntartó input', 'jel input', 'hulladék input', 'hasznos input'], 'A fenntartó input a működést biztosítja (áram, gáz, munkaerő); a jel input az, amiből az output lesz (nyersanyag).'],
  ['mc', 'Egy hőerőműnél a keletkező füst és hő milyen output?', ['hulladék output', 'hasznos output', 'fenntartó output', 'jel output'], 'Hasznos output a termelt villamos energia; a melléktermék (füst, hő, égéstermék) hulladék output.'],
  ['fill', 'Azt a felületet vagy közeget, amely az egyik rendszer outputját a másik rendszer inputjára továbbítja, ……… nevezzük.', ['interfész', 'interfésznek'], 'Interfész: mindig két rendszer határa között van, és változtatás nélkül továbbít (kábel, szállítóeszköz, levegő).'],
  ['tf', 'A visszacsatolás során a rendszer bemenetét mérjük, és ennek alapján módosítjuk a kimenetet.', false, 'Fordítva: a kimenetet mérjük, és szükség esetén a bemenetet változtatjuk meg.'],
  ['ms', 'Mely fogalmak kapcsolódnak közvetlenül Ashby törvényéhez?', ['vezérlés', 'visszacsatolás', 'rendszerállapot', 'input', 'output'], [0, 2], 'Ashby: minden lehetséges rendszerállapothoz tartoznia kell egy vezérlési eljárásnak → vezérlés + rendszerállapot.'],
  ['mc', 'Mit tehetünk Ashby törvénye alapján, ha egy nyitott rendszer lehetséges állapotainak száma kezelhetetlenül nagy?', ['csökkentjük a figyelembe vett rendszerállapotok számát, csak a legvalószínűbbekre készülünk', 'zárt rendszernek nyilvánítjuk', 'megszüntetjük a visszacsatolást', 'fekete doboznak tekintjük, így nincs szükség vezérlésre'], 'Két út van: a vezérlési állapotok számának növelése (korlátosan), vagy a rendszerállapotok számának csökkentése.'],
  ['tf', 'A fekete doboz elmélet alkalmazásának feltétele, hogy a doboz működése időben állandó legyen, és a dobozok egymástól függetlenül működjenek.', true, 'Ez a két feltétel.'],
  ['tf', 'A zárt rendszer entrópiája csökkenhet, ha a fenntartó inputok megfelelők.', false, 'A zárt rendszernek nincs inputja, ezért entrópiája sosem csökkenhet. A fenntartó inputok a nyitott rendszerben szabályozzák a rendet.'],
  ['mc', 'Mi az entrópia?', ['a rendszer belső rendezetlenségének mérőszáma', 'a rendszer outputjainak összessége', 'a rendszer és környezete közötti kapcsolat erőssége', 'a vezérlési eljárások száma'], 'Entrópia = belső rendezetlenség mérőszáma.'],
  ['tf', 'A fogalmi rendszer a valóságban nem létezik, csak egy fizikai rendszert reprezentál.', true, 'Pl. egy versenyautó számítógépes modellje fogalmi rendszer; maga az autó fizikai.'],
  ['ar', 'A rendszerszemléletű megközelítés jól használható különböző szakemberek közötti kommunikációra,', 'mert összetett problémák leírására is viszonylag egyszerű, érthető módszert ad.', 'A', 'Mindkettő igaz, és az indoklás meg is magyarázza az állítást (a tankönyv így fogalmazza meg az előnyt).'],
  ['tf', 'A számítógépes rendszer a hardver, a szoftver és az adatok összessége.', true, 'Ezt jelenti a számítógépes rendszer.'],
  ['tf', 'Az információtechnológia csak a számítástechnikai eszközöket jelenti, a telekommunikációt nem.', false, 'IT = számítástechnikai ÉS telekommunikációs eszközök és módszerek együttese.'],
  ['fill', 'Egyszerűsített megjelenítésű, célspecifikus eszköz, amely egyszerre input és output (pl. POS pénztárgép, bankjegykiadó automata):', ['terminál'], 'A terminál speciális célú adatki- és -beviteli eszköz.'],
  ['ms', 'Melyek a központi egység fő részei?', ['vezérlőegység (CU)', 'aritmetikai és logikai egység (ALU)', 'központi memória (RAM)', 'merevlemez', 'ROM-ba írt operációs rendszer'], [0, 1, 2], 'Központi egység = CU + ALU + RAM. A merevlemez háttértár.'],
  ['tf', 'A CPU a vezérlőegység és az aritmetikai-logikai egység együttese.', true, 'CU + ALU = CPU; mikroszámítógépben egy chipen: processzor.'],
  ['tf', 'A RAM tartalma a számítógép kikapcsolása után is megmarad.', false, 'A RAM csak addig őrzi az adatot, amíg áramot kap. Az állandó tartalmú tár a ROM.'],
  ['mc', 'Melyik nyomtatótípust használják hivatalok hiteles másolatok és rejtett nyomtatás készítésére?', ['mátrixnyomtatót', 'lézernyomtatót', 'tintasugaras nyomtatót', 'hőnyomtatót'], 'A mátrixnyomtató gyengébb képet ad, de hiteles másolatra és rejtett nyomtatásra alkalmas.'],
  ['mc', 'Melyik a leglassabb és legolcsóbb háttértár, amelyet jellemzően mentésre és archiválásra használnak?', ['mágnesszalag', 'flash memória', 'merevlemez', 'DVD'], 'A mágnesszalagos egységek a leglassabbak és legolcsóbbak.'],
  ['tf', 'A RAID több példányban tárolja az adatokat, így egy lemez meghibásodásakor sem vesznek el.', true, 'RAID = Redundant Array of Independent Discs, redundáns lemeztömb.'],
  ['ord', 'Állítsa a számítógép-kategóriákat teljesítmény (méret) szerint növekvő sorrendbe!', ['mikroszámítógép', 'középkategóriájú gép', 'nagyszámítógép (mainframe)', 'szuperszámítógép'], 'Mikro → midrange → mainframe → szuperszámítógép.'],
  ['mc', 'Melyik gépet használják jellemzően arra, hogy más számítógépeknek szolgáltatásokat nyújtson?', ['szerver', 'kliens', 'professzionális munkaállomás', 'PDA'], 'A szerver más gépeknek nyújt szolgáltatást; általában középkategóriájú gép.'],
  ['tf', 'A rendszerszoftver rendszerelméleti szempontból interfész a hardver és az alkalmazói programok között.', true, 'Így írja le a tankönyv a rendszerszoftvert.'],
  ['ms', 'Melyek az operációs rendszer alapfeladatai?', ['a rendszer elindítása bekapcsoláskor', 'programok futtatása', 'az erőforrások kezelése (I/O, háttértár, memória)', 'táblázatos számítások végzése', 'adatbázis tervezése'], [0, 1, 2], 'Boot, programfuttatás, erőforrás-kezelés.'],
  ['mc', 'Mit jelent a multitaszk operációs rendszer?', ['egyszerre több program kezelését', 'egyszerre több felhasználó kiszolgálását', 'több processzor kezelését', 'hálózati kapcsolódást'], 'Multitaszk = több program; több felhasználó egyidejű munkája az időosztásos rendszer.'],
  ['ord', 'Állítsa a programozási nyelvek generációit időrendbe!', ['gépi kód', 'assembly (szimbolikus) nyelv', 'procedurális nyelvek (pl. BASIC, C)', 'negyedik generációs nyelvek (pl. Excel, Access)'], 'Gépi kód → assembly → eljárásorientált → 4GL.'],
  ['mc', 'Melyik az első olyan nyelvgeneráció, amely már nincs géphez kötve?', ['a procedurális (harmadik generációs) nyelvek', 'az assembly nyelvek', 'a gépi kódú nyelvek', 'csak az objektumorientált nyelvek'], 'Az assembly még géphez kötött (soronként egy gépi utasítás); a 3. generáció gépfüggetlen.'],
  ['tf', 'A negyedik generációs nyelveknél a felhasználó azt adja meg, mit kell elvégezni, nem azt, hogyan.', true, 'Ez a 4GL lényege; ára: szűkebb feladatkör, interpreteres, lassabb futás.'],
  ['tf', 'Az interpreter önállóan futtatható programkódot készít.', false, 'Az interpreter nem készít önálló kódot, hanem „tolmácsol”, azonnal futtat. Futtatható kódot a compiler készít.'],
  ['tf', 'A forráskód egy programozási nyelven megírt szöveges dokumentum.', true, 'Igen; a kereskedelmi szoftverek többsége nem tartalmazza.'],
  ['mt', 'Párosítsa a fogalmakat!', [['assembler', 'szimbolikus nyelvről gépi kódra fordít'], ['compiler', 'procedurális forráskódból futtatható kódot készít'], ['interpreter', 'fordítás közben azonnal futtat'], ['Java virtuális gép', 'appletek futtatása a böngészőben']], 'A fordítóprogramok típusai és a Java futtatókörnyezete.'],
  ['ms', 'Mely programok tartoznak tipikusan egy integrált irodai programcsomagba?', ['szövegszerkesztő', 'táblázatkezelő', 'adatbázis-kezelő', 'prezentációs program', 'operációs rendszer'], [0, 1, 2, 3], 'Az OAS-csomag: szöveg, táblázat, adatbázis, prezentáció. Az operációs rendszer rendszerszoftver.'],
  ['fill', 'Az ügyviteli folyamatirányítás angol neve (amely leírja, ki, mikor, hol, mit és hogyan csinál):', ['workflow', 'workflow management'], 'Workflow management modell.']
]);
