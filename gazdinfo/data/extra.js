// A mintavizsga (a38069) azon kérdései, amelyek nem (vagy nem így) szerepelnek a tankönyv szövegében –
// valószínűleg az előadásokról. A válaszok a mintavizsga megoldókulcsából származnak.
addExtra(1, `## A mintavizsgából (az előadás anyaga)
- **Moore törvénye:** a számítógépek teljesítménye kb. **18 havonta** duplázódik.
- **Rendszerelemek kapcsolata:** **soros** (az elemek egymás után működnek) és **párhuzamos** (több úton is működhet). A párhuzamos **nem mindig jobb** a sorosnál – az átbocsátóképessége nem mindig nagyobb.
- **Rendszerállapot:** a rendszer adott időpontbeli jellemzőinek összessége.`, [
  ['ar', 'A párhuzamos kapcsolat jobb, mint a soros,', 'mert az átbocsátóképessége mindig nagyobb.', 'E', 'A mintavizsga megoldókulcsa szerint mindkettő hamis.'],
  ['mc', 'Mi a rendszerállapot?', ['a rendszer adott időpontbeli jellemzőinek összessége', 'a rendszer határa', 'a rendszer outputjainak összessége', 'a vezérlési eljárások listája'], 'Ashby törvénye a rendszerállapotokhoz rendel vezérlési eljárásokat.'],
  ['fill', 'Moore törvénye szerint hány havonta duplázódik a teljesítmény? (a mintavizsga szerint)', ['18', 'tizennyolc'], 'A mintavizsga megoldókulcsa szerint 18 hónap.']
]);
addExtra(4, `## A mintavizsgából (az előadás anyaga)
- **Szervezeti formák és IR-architektúrák (Mintzberg-típusok):** **adhokrácia** → decentralizált, többrétegű architektúra; **professzionális bürokrácia** → speciális szakterületi, funkcionális megoldások; **gépi bürokrácia** → központi nagyszámítógépek; **divizionális bürokrácia** → heterogén rendszerek integrációja.
- **Viselkedéstudományi szemléletű vállalat:** középpontjában az **információ birtoklásának és ellenőrzésének rendszere** áll.
- **Integráció típusa:** ha a beszállító rendszerét összekapcsolják a beszállítót értékelő és kiválasztó rendszerrel → **funkcionális és vertikális** integráció.`, [
  ['mt', 'Párosítsa a szervezeti formákat a hozzájuk illő IR-architektúrával! (mintavizsga)', [['adhokrácia', 'decentralizált, többrétegű architektúra'], ['professzionális bürokrácia', 'speciális szakterületi funkcionális megoldások'], ['gépi bürokrácia', 'központi nagyszámítógépek'], ['divizionális bürokrácia', 'heterogén rendszerek integrációja']], 'A mintavizsga megoldókulcsa: 1B 2D 3C 4A.'],
  ['mc', 'Melyik szemléletű vállalat középpontjában áll az információ birtoklásának és ellenőrzésének rendszere? (mintavizsga)', ['viselkedéstudományi', 'mikroökonómiai', 'rendszerszemléletű', 'tranzakciós költség alapú'], 'A mintavizsga megoldókulcsa szerint a viselkedéstudományi.'],
  ['mc', 'Ha a beszállító rendszerét összekapcsolják a beszállítót értékelő és kiválasztó rendszerrel, milyen integrációról van szó? (mintavizsga)', ['funkcionális és vertikális', 'csak horizontális', 'csak technológiai', 'divizionális'], 'A mintavizsga megoldókulcsa szerint funkcionális és vertikális.']
]);
addExtra(5, `## A mintavizsgából (az előadás anyaga)
- Az **1980-as évek**ben a részlegek munkáját komplex módon támogató rendszerek generációja a **funkcionális** rendszereké.`, [
  ['mc', 'Hogyan nevezzük az 1980-as évekbeli, a részlegek munkáját komplex módon támogató rendszerek generációját? (mintavizsga)', ['funkcionális', 'integrált', 'tranzakciós', 'stratégiai'], 'A mintavizsga megoldókulcsa szerint funkcionális.']
]);
addExtra(6, `## A mintavizsgából
- A **csoportos döntéstámogató rendszer (GDSS)** leginkább a **stratégiai** szintű döntéseket támogatja.`, [
  ['mc', 'Milyen szintű döntéseket támogat leginkább egy csoportos döntéstámogató rendszer? (mintavizsga)', ['stratégiai', 'operatív', 'tranzakciós', 'adatfeldolgozási'], 'A mintavizsga megoldókulcsa szerint stratégiai.']
]);
addExtra(2, `## A mintavizsgából
- A **redundanciát** a mintavizsga kulcsa szerint a **komponensek** (adatelemek) többszörös tárolása okozza.`, [
  ['mc', 'Minek a többszörös tárolása okozza a redundanciát? (mintavizsga)', ['komponensek', 'mezők', 'kulcsok', 'táblák'], 'A mintavizsga megoldókulcsa szerint a komponenseké. (A tankönyv: redundancia = az adatok felesleges ismétlése.)']
]);
addExtra(6, `- **Atomicitás** (tranzakciókezelés): a tranzakció vagy teljes egészében végrehajtódik, vagy egyáltalán nem. *(Az, hogy a párhuzamos tranzakciók eredménye a befejezésig nem látható másoknak, az elkülönítés – nem az atomicitás.)*`, [
  ['tf', 'Az atomicitás azt jelenti, hogy a párhuzamos tranzakciók eredménye mindaddig nem látható mások számára, amíg az sikeresen be nem fejeződik. (mintavizsga)', false, 'A mintavizsga kulcsa szerint hamis: ez az elkülönítés (izoláció) leírása; az atomicitás azt jelenti, hogy a tranzakció vagy teljesen végrehajtódik, vagy egyáltalán nem.']
]);
addExtra(9, `## A mintavizsgából
- A **rendszertervek dokumentálása** nem az üzemeltetés feladata (az a tervezés/kivitelezés része). Az üzemeltetés: eszközök felügyelete és karbantartása, változtatások kezelése, időszakos felülvizsgálat.`, [
  ['mc', 'Mi NEM tartozik az IR üzemeltetésének fő feladatai közé? (mintavizsga)', ['rendszertervek dokumentálása', 'eszközök felügyelete és karbantartása', 'változtatások kezelése', 'a rendszer időszakos felülvizsgálata'], 'A tankönyv szerinti három üzemeltetési feladatcsoport: eszközök, változtatások, időszakos felülvizsgálat.']
]);
