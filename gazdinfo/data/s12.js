addSec({ id: 12, title: 'Információs rendszerek biztonsága', ch: '17.', min: 14, md: `
# 12. Információs rendszerek biztonsága
*Tankönyv: 17. fejezet*

## Fogalmak
- **IR biztonsága:** a rendszer erőforrásainak **sérthetetlensége**, előírás szerinti **hozzáférhetősége és rendelkezésre állása**, az előírt műveletek **pontos végrehajtása**.
- **Adatbiztonság:** ugyanez az adatokra – sérthetetlenség, rendelkezésre állás a jogosultaknak.
- **Adatvédelem:** a **magánszemélyek adataikkal való önrendelkezési joga** (jogi szabályozás). Kapcsolat: az adatvédelmi törvények előírják a személyes adatok feldolgozásakor az **adatbiztonság** megteremtését. ⚠ Nem keverendő!

## Veszélyek (📄)
- **műszaki hibák** (áramszünet, lemezhiba, programleállás)
- **véletlen károkozás** (téves törlés, rossz adat, rossz cím)
- **szándékos károkozás** (rongálás, túlterheléses bénítás)
- **vírusok** (futás közben **megsokszorozzák és elrejtik magukat**, adott feltételre kártékony hatás) és **trójai programok** (látszólag hasznosak, pl. képernyővédő, de kárt okoznak) – részben szándékos, részben véletlen
- **csalás** (nem a rendszert teszi tönkre, hanem az üzleti funkció módosításával **jogtalan hasznot** szerez; többnyire belső ember: programozó, rendszergazda)
- **lopás**, **jogosulatlan hozzáférés**, **balesetek és természeti csapások**

## A védelmi funkciók 5 célja (📄)
**Megelőzés** (pl. vírusirtó) → **észlelés** (időszakos ellenőrzés) → **a károk csökkentése** (rendszeres mentés) → **helyreállítás** → **kivizsgálás** (ki, mikor módosított – felelősség).
- Eszközök: **rendszerfejlesztés**, **IT-eszközök**, **szervezési módszerek**, **fizikai védelem** (+ a felhasználó magatartása, auditálás).

## A rendszerfejlesztés szerepe
- A jól átgondolt fejlesztés eleve biztonságosabb; a toldozás-foldozás és a hiányos dokumentáció veszélyes. A biztonsági követelményeket a **megvalósíthatósági tanulmánykor** felmérik, az ellenőrzési pontokat a **logikai modellbe** építik, a módszereket a **tervezéskor** választják, a **részletes tervezéskor** dolgozzák ki. Előtte **kockázatelemzés** (a védelem igazodjon a veszélyeztetettséghez). A fenntartás alatt a legnagyobb veszély a **programmódosítás**.

## Számítástechnikai módszerek
- A feldolgozás a gépben „fekete dobozban” zajlik → az ellenőrzéshez is IT kell. Végigkíséri: input, feldolgozás, tárolás, output, adatátvitel.
- **Hozzáférés:** azonosító + **jelszó** (bonyolult, kötelező csere) → erősebb: **tárgyi eszköz** (mágneskártya, intelligens kártya) → legerősebb: **biometrikus** (ujjlenyomat, írisz). **Jogosultsági osztályok** – mindenki csak a munkájához szükséges erőforrásokhoz férjen. **Naplózás:** ki, mikor, mit csinált (visszatartás + kivizsgálás).
- **Input ellenőrzése:** rekordellenőrzés (**formátum**, **értékhatár** 0–168 óra, **ésszerűség** > 60 óra, **keresztellenőrzés** más adatokkal; menüből választás); **rekordsorozat**: **ellenőrzőösszegek** (rekordszám, értékösszeg); **naplózás** (az input a legkönnyebben manipulálható).
- **Feldolgozás és tárolás:** programfutások közötti ellenőrzőösszeg-összevetés; **nyomkövetési pontok**; **újraindítási pontok**; **biztonsági másolatok** (**többgenerációs** – legalább két feldolgozással korábbi állapot is); fizikai írásvédelem, címkézés; **hibatűrő (fault tolerant) rendszer** – a feldolgozás/tárolás **duplikálva, párhuzamosan két hardveren** (pl. légi helyfoglalás); **rejtjelezett tárolás**.
- **Output:** ellenőrzőösszegek; a kezelő azonosítása; **nyomtatványok előre beszámozása** (pénzzel egyenértékű: csekk); a kiadott outputok jegyzése; **hitelesítés** (aláírás, digitális aláírás); kiosztási listák; az átvétel dokumentálása.

## Hálózatok biztonsága (a leggyengébb pont)
- **Adatátvitel helyessége:** ellenőrzőösszegek, ismétlés, **visszhang (echo)** módszer; a TCP technikailag ellenőriz, de a tartalom szándékos megváltoztatása ellen nem véd.
- **Hozzáférés:** azonosító, jelszó; távoli bejelentkezésnél engedélyezett hívószám, **visszahívás**; netbank: tranzakciónkénti jelszó, **mobil aláírás** (SMS-kód, egyszeri, pár perces).
- **Rejtjelezés:** titkosító algoritmus + **kulcs**; a megfejtésnek túl hosszúnak kell lennie (de a gépek és a grid egyre erősebbek → hosszabb kulcsok, ma 128 bit).
  - **szimmetrikus:** **ugyanaz a kulcs** a rejtjelezéshez és a visszafejtéshez – pl. **DES**
  - **aszimmetrikus:** **kulcspár** – pl. **RSA** (az alkotók nevének kezdőbetűi); az internetes bizalom alapja
  - program: **PGP**
- **Tűzfal:** a **külső hálózati csatlakozásnál** a belső hálózatot védő hardver/szoftver rendszer; elrejti a belső működést, **ellenőrzi és szűri** a ki- és bemenő forgalmat. Szintjei: **adatátviteli (TCP/IP – szállítási és hálózati)** – honnan, hová; **alkalmazási** – mely programokhoz férhet hozzá. Tartalomszűrés (**spam**), kimenő forgalom korlátozása. Személyi tűzfal (Windows Firewall, ZoneAlarm).
- **VPN:** nyilvános hálózaton közel magánhálózati biztonság – titkosítás + a felek azonosítása + hitelesség-ellenőrzés; két telephely tűzfallal védett LAN-jának összekötése.

## Szervezési módszerek (a belső, emberi veszély ellen)
- **személyzet kiválasztása és betanítása**
- **hatáskörök elkülönítése:** a programozók **tesztadatokkal** dolgoznak, az éles programot közvetlenül nem módosíthatják; a forráskód a **programkönyvtároshoz** kerül, ő fordítja és helyezi üzembe → csalás csak összejátszással
- **a személyzet felügyelete:** rendszeres és véletlenszerű ellenőrzés, **munkakörök időszakos cseréje**, írásos eljárások
- **Informatikai Biztonsági Szabályzat (IBSZ)**

## Fizikai védelem
- **Hozzáférés:** elzárás, riasztó, belépés-azonosítás (kód, kártya, biometria). Wi-Fi és a CRT-monitor elektromágneses jelei épületen kívülről is foghatók → árnyékolás (drága).
- **Működési feltételek:** **szünetmentes áramforrás**, áramfejlesztő, hőmérséklet, páratartalom, por.
- **Baleset-megelőzés, katasztrófaterv:** a programok és adatok másolata **fizikailag távoli helyen**; kölcsönös pótlási megállapodás; pótrendszer-szerződés.

## Felhasználói magatartás
- Jelszó: hosszú, vegyes karakterek, nem kitalálható, nincs leírva, rendszerenként eltérő, nem adjuk át, rendszeresen cseréljük, gyanú esetén azonnal; kijelentkezés.
- E-mail: semmit ne nyisson meg automatikusan; a „rendszergazdától” jövő adatkérésre ne válaszoljunk; e-mailes linkek → **adathalászat** veszélye; „biztonsági” telepítő/törlő levél → konzultáció (**lánclevél**); ismeretlen gyanús levél felbontatlanul törlendő; bizalmas adat csak **lakat** ikonnal (kódolt kapcsolat); programot csak megbízható forrásból.

## Auditálás
- **Auditálás:** az IR biztonságos működésének **rendszeres ellenőrző vizsgálata** (belső ellenőrök vagy külső könyvvizsgálók): megvannak-e és jól működnek-e az ellenőrző funkciók.
- Formái: a gép **fekete dobozként** (csak input–output, nem kell IT-szakértelem); alaposabb: **tesztadatokkal és speciális programokkal**. Mindkettőhöz kellenek a tervezéskor kialakított ellenőrzőpontok – **audit trail**.
- Szabványok: **BS 7799** (brit, 2000-től nemzetközi), **CoBit** (ISACA – „legjobb gyakorlat”).

## Könnyen összekeverhető
- **Adatbiztonság vs. adatvédelem:** az adatok sérthetetlensége, rendelkezésre állása vs. a magánszemély önrendelkezési joga (jogi kérdés).
- **Vírus vs. trójai:** önmagát sokszorozza és rejti vs. hasznosnak álcázza magát.
- **Csalás vs. szándékos károkozás:** jogtalan haszon az üzleti funkció módosításával vs. a rendszer tönkretétele.
- **Nyomkövetési vs. újraindítási pont:** részadatok a visszakövetéshez vs. mentés, ahonnan folytatható a futás.
- **Hibatűrő rendszer vs. biztonsági másolat:** párhuzamos, duplikált működés valós időben vs. korábbi állapotok mentése.
- **Szimmetrikus vs. aszimmetrikus titkosítás:** egy kulcs (DES) vs. kulcspár (RSA).
- **Tűzfal vs. VPN:** a belső hálózat határát védi vs. titkosított csatorna a nyilvános hálózaton át.
- **Fekete dobozos vs. tesztadatos audit:** csak input–output vs. speciális programokkal a működés ellenőrzése.
` }, [
  ['tf', 'Az adatbiztonság a magánszemélyek adataikkal való önrendelkezési jogát hivatott biztosítani.', false, 'Ez az adatvédelem. Az adatbiztonság az adatok sérthetetlenségét és rendelkezésre állását jelenti.'],
  ['ar', 'Az adatvédelmi törvények előírják az adatbiztonság megteremtését a személyes adatok feldolgozása során,', 'mert az adatvédelem és az adatbiztonság ugyanazt jelenti.', 'C', 'Az állítás igaz, az indoklás hamis: a két fogalom különböző (önrendelkezési jog vs. sérthetetlenség).'],
  ['mc', 'Hogy nevezzük a futás közben magukat megsokszorozó és elrejtő programokat?', ['vírusok', 'trójai programok', 'tűzfalak', 'lánclevelek'], 'A trójai programok hasznosnak álcázzák magukat.'],
  ['mc', 'Melyik veszély az, amely nem a rendszert teszi tönkre, hanem az üzleti funkció módosításával jogtalan hasznot szerez?', ['csalás', 'szándékos károkozás', 'lopás', 'műszaki hiba'], 'Az elkövető többnyire belső ember (programozó, rendszergazda).'],
  ['ord', 'Állítsa sorrendbe az ellenőrzési és védelmi funkciók céljait (a tankönyv szerint)!', ['megelőzés', 'észlelés', 'a károk csökkentése', 'helyreállítás', 'kivizsgálás'], 'Öt cél.'],
  ['mt', 'Párosítsa a védelmi célokat a példákkal!', [['megelőzés', 'folyamatosan futó vírusirtó'], ['észlelés', 'bekapcsoláskor lefutó hardverteszt'], ['a károk csökkentése', 'rendszeres mentés szövegszerkesztés közben'], ['kivizsgálás', 'a rendszer rögzíti, ki módosította az adatot']], 'A tankönyv példái.'],
  ['tf', 'Az ellenőrzési és védelmi funkciókat részletesen a részletes tervezés szakaszában dolgozzák ki.', true, 'Előtte kockázatelemzés javasolt.'],
  ['mc', 'Melyik a legerősebb hozzáférés-azonosítási mód a tankönyv szerint?', ['biometrikus azonosítás (ujjlenyomat, írisz)', 'jelszó', 'mágneskártya', 'felhasználói azonosító'], 'Jelszó < tárgyi eszköz (kártya) < biometria.'],
  ['mc', 'Melyik IR-elem követelménye a nyomkövethetőség és a naplózhatóság?', ['vezérlés', 'input', 'output', 'tárolás'], 'A mintavizsga szerint a vezérlés (az IR folyamatai közül) – a naplózás az ellenőrzést, visszakövetést szolgálja.'],
  ['mt', 'Párosítsa az input-ellenőrzési módszereket!', [['formátumellenőrzés', 'a személyi igazolvány száma két betű és hat számjegy'], ['értékhatár', 'a heti ledolgozott órák 0 és 168 között'], ['ésszerűség', '60 óra felett megismételteti a bevitelt'], ['keresztellenőrzés', 'nem szállítható ki több, mint ami a raktárban volt']], 'Rekordellenőrzés.'],
  ['tf', 'A rekordsorozatok ellenőrzésére ellenőrzőösszegeket (pl. a rekordok száma, értékek összege) használnak.', true, 'Pl. számláknál az összesített érték.'],
  ['tf', 'A többgenerációs biztonsági másolatnál csak a legutolsó állapotot őrzik meg.', false, 'Legalább két feldolgozással korábbra visszamenőleg is.'],
  ['fill', 'Azokon a(z) ……… rendszereken a feldolgozás és/vagy tárolás duplikálva, párhuzamosan két hardveren történik.', ['hibatűrő', 'hibatűrő (fault tolerant)', 'fault tolerant'], 'Hibatűrő (fault tolerant) rendszer – pl. légi helyfoglalás.'],
  ['mc', 'Melyik a hosszú feldolgozás közbeni mentés, ahonnan megszakadás után folytatható a futás?', ['újraindítási pont', 'nyomkövetési pont', 'ellenőrzőösszeg', 'naplózás'], 'A nyomkövetési pont a részadatokat tárolja a visszakövetéshez.'],
  ['mc', 'Miért számozzák előre a pénzzel egyenértékű nyomtatványokat (pl. csekkeket)?', ['hogy az üres nyomtatványok fogyását összevetve kiszűrhető legyen az illegális felhasználás', 'hogy gyorsabb legyen a nyomtatás', 'a digitális aláírás helyett', 'a többgenerációs mentés miatt'], 'Output-ellenőrzési módszer.'],
  ['tf', 'Szimmetrikus kulcsú titkosításnál ugyanazt a kulcsot használjuk rejtjelezéshez és visszafejtéshez.', true, 'Aszimmetrikusnál kulcspárt.'],
  ['mt', 'Párosítsa a titkosítási algoritmusokat!', [['DES', 'szimmetrikus'], ['RSA', 'aszimmetrikus']], 'Az RSA az alkotók nevének kezdőbetűiből.'],
  ['tf', 'A TCP protokoll megvéd attól, hogy egy behatoló technikailag helyes, de tartalmilag megváltoztatott adatcsomagokat küldjön.', false, 'A TCP csak a technikailag hibátlan átvitelről gondoskodik.'],
  ['mc', 'Mi a mobil aláírás lényege?', ['egy tranzakcióhoz kötött, pár percig érvényes SMS-kódot kell beírni', 'az ügyfél aláírását a mobiltelefon kamerájával rögzítik', 'a mobiltelefon helyettesíti a jelszót minden belépésnél', 'a bank visszahívja az ügyfelet a megadott számon'], 'Újabb kommunikációs csatorna + időkorlát.'],
  ['ms', 'Milyen hálózati szintekbe épülhet be a tűzfal (a mintavizsga szerint)?', ['alkalmazási', 'szállítási', 'hálózati', 'fizikai'], [0, 1, 2], 'A tűzfal adatátviteli (TCP/IP: szállítási és hálózati) és alkalmazási szinten ellenőriz.'],
  ['tf', 'A tűzfal a kimenő forgalmat is ellenőrizheti, és tartalomszűréssel kiszűrheti a spamet.', true, 'Mindkét irányban szűrhet.'],
  ['tf', 'A VPN titkosítással, a felek azonosításával és a hitelesség ellenőrzésével biztosít közel magánhálózati biztonságot a nyilvános hálózaton.', true, 'Tipikusan két telephely LAN-jának összekötésére.'],
  ['ms', 'Melyek a biztonság szervezési módszerei?', ['a személyzet kiválasztása és betanítása', 'a hatáskörök elkülönítése', 'a személyzet felügyelete', 'Informatikai Biztonsági Szabályzat', 'tűzfal telepítése'], [0, 1, 2, 3], 'A tűzfal számítástechnikai módszer.'],
  ['mc', 'Mi segíti a hatáskörök elkülönítésénél a csalás megelőzését?', ['a programozók tesztadatokkal dolgoznak, az éles programot a programkönyvtáros helyezi üzembe', 'minden programozó hozzáfér az éles adatokhoz', 'a rendszergazda egyben könyvelő is', 'a forráskódot titokban tartják a belső ellenőrök előtt'], 'Csalás így csak összejátszással lehetséges – ez kockázatosabb.'],
  ['tf', 'A munkakörök időszakos változtatása segíthet leleplezni a folyamatban lévő csalásokat.', true, 'Megakadályozza a nyomok eltüntetését.'],
  ['mc', 'Mi a katasztrófaterv legegyszerűbb eljárása?', ['a legfontosabb programok és adatok másolatát rendszeresen fizikailag távoli helyre vinni', 'szünetmentes áramforrás telepítése', 'tűzfal bekapcsolása', 'a munkakörök cseréje'], 'Ezen túl: kölcsönös pótlási megállapodás, pótrendszer-szerződés.'],
  ['tf', 'E-mailben kapott linkeken keresztül meglátogatott oldalon nem érdemes bizalmas adatot megadni, mert fennáll az adathalászat veszélye.', true, 'A felhasználó kockázatcsökkentő magatartása.'],
  ['fill', 'Az IR biztonságos működésével kapcsolatos rendszeres ellenőrző vizsgálatok neve:', ['auditálás', 'audit', 'auditálásnak'], 'Belső ellenőrök vagy külső könyvvizsgálók végzik.'],
  ['tf', 'A fekete dobozos auditálás számítógépes szakértelmet igényel.', false, 'Csak az inputot és az outputot vizsgálja, nem igényel IT-szakértelmet; a tesztadatos vizsgálat alaposabb.'],
  ['fill', 'A rendszerbe a tervezéskor beépített, a feldolgozás követését lehetővé tevő ellenőrzőpontok angol neve:', ['audit trail'], 'Audit trail.']
]);
