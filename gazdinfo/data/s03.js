addSec({ id: 3, title: 'Hálózatok, telekommunikáció', ch: '4.', min: 12, md: `
# 3. Hálózatok, telekommunikáció
*Tankönyv: 4. fejezet*

## Alapfogalmak
- **Számítógépes hálózat:** több számítógép között telekommunikációs eszközökkel létesített adatátviteli kapcsolat; lényege az üzenetek küldése és vétele.
- **LAN (lokális hálózat):** kis távolságon belül (épület, telep). Célja az **erőforrások megosztása** (hardver, szoftver, adat) és a **kommunikáció**.
- **WAN (nagy távolságú hálózat):** nagyobb távolságokat köt össze; célja **távoli erőforrások** elérése, főleg adat- és üzenetátvitel.
- **Internet:** a hálózatok hálózata, a világ legnagyobb hálózata.

## Protokollok (📄 puskán: rétegek és példák)
- **Hálózati protokoll:** az üzenetek szerkezetét és a küldés-vétel szabályait írja le; hardver/szoftver valósítja meg.
- Kommunikációhoz kell: **fizikai kapcsolat**, **szabályok** (protokollok) és ezeket ismerő **programok**.
- **Rétegek felülről lefelé:** **alkalmazási → szállítási → hálózati → fizikai**. Az üzenet a küldőnél felülről lefelé, a fogadónál alulról felfelé halad. A **legalsó a fizikai** réteg (hardverhez kötött).
  - **fizikai:** Ethernet (vezetékes), Bluetooth (~10 m, kis fogyasztás), Wi-Fi (50–200 m, LAN-hoz)
  - **hálózati:** **IP** – internetes címek kezelése (IPv4, IPv6)
  - **szállítási:** **TCP** – adatcsomagokra bont, sorszámoz, **ellenőrzi** az átvitelt; **UDP** – ellenőrzés nélkül, ahol a sebesség fontosabb (hang)
  - **alkalmazási:** **HTTP** (web), **FTP** (fájlátvitel), **SMTP** (e-mail), **TELNET** (távoli bejelentkezés)
- **TCP/IP:** a két protokollt általában egy programcsomag kezeli.
- Titkosítás: **SSL** (az alkalmazási és a szállítási szint közé iktatva); hálózati szinten **csőprotokoll** (VPN). Biztonságos változatok: **HTTPS** (HTTP+SSL), **SSH** (biztonságos távoli bejelentkezés), **SFTP**.

## Hálózati erőforrások
- **Számítógépek szerepei:** **terminál** (a felhasználó gépe, hálózati erőforrásokat használ), **szerver** (szolgáltatást nyújt: FTP-, web-, adatbázisszerver), **hoszt** (a jogosultak más gépekről bejelentkezve úgy használják, mintha sajátjuk lenne), **router** (hálózatokat köt össze, irányítja a forgalmat).
- **Telekommunikációs eszközök:** modem (analóg ↔ digitális), hálózati kártya, elosztók, kapcsolók.
- **Közvetítővonalak:** kábelek. **Telekommunikációs szoftver:** megvalósítja a protokollokat (pl. PuTTY az SSH-hoz).

## LAN kialakítása
- Három jellemzőt kell meghatározni: **topológia, hálózati szerepek, adatátviteli közeg**.
- **Topológia:** **busz, gyűrű, csillag** (+ hibrid kombinációk).
- **Szerepek:** **egyenrangú (peer-to-peer)** – nincs kitüntetett gép; **kliens-szerver** – a legelterjedtebb; a szerver felügyel és a közös erőforrásokkal rendelkezik, alapesetben **csillag** topológiával. **Többrétegű hálózat:** a kliens egy alkalmazásszerverhez csatlakozik, az pedig egy adatbázisszerverhez.
- **Közeg:** vezetékes (koaxiális kábel, ma leginkább **UTP** – árnyékolatlan csavart érpár) vagy vezeték nélküli: **Access Point** hoz létre egy **hot spotot** (~50–200 m). Előny: könnyebb kialakítás; hátrány: **nagyobb biztonsági kockázat** (a jel kijut az épületből).

## WAN és internet
- **Bérelt vonal:** két pont között állandó vonal, telefonszám és hívásdíj nélkül – drága, csak a legnagyobb cégeknek.
- **VPN (virtuális magánhálózat):** **titkosítással (csőprotokoll)** védett összeköttetés két pont között **nyilvános hálózaton** keresztül – pl. két telephely LAN-jának összekötése az interneten át.
- Csatlakozás az internetre: analóg modem, ISDN, **ADSL**, kábelmodem, mikrohullám, műhold, mobilhálózat (GPRS). A távközlési szolgáltatók építik a hálózatot; velük szerződnek az **internetszolgáltatók**.
- **Sávszélesség:** az adattovábbítás sebessége, mértékegysége **bit/sec** (kbps, Mbps, Gbps). **≤ 64 kbps = alapsávú (baseband)**, gyorsabb = **széles sávú (broadband)**. Gerinchálózat (Mo.: akadémiai **HBONE**, NIIF).
- **ADSL:** **aszimmetrikus** – a letöltés gyorsabb a feltöltésnél (egyéni felhasználóknak előnyös).
- Internet-felhasználás három fő iránya: **információszerzés, kommunikáció, üzleti tranzakciók**.
- Alkalmazások: e-mail, levelezőlisták, chat, FTP, TELNET/SSH, IP-telefon, videokonferencia, **World Wide Web**.
- **Web:** **hiperszöveg** + linkek; böngészőkkel érhető el; a böngészőn keresztül szinte minden más alkalmazás is elérhető. **Portál** („kapu”): az információk és szolgáltatások gyűjtőhelye – **általános** vagy **tematikus**. Weblapkészítő nyelv: **HTML**.

## Címzés
- **IP-cím:** hierarchikus szám, amely a **csatlakozási pontot** azonosítja (nem magát a gépet); lehet állandó vagy ideiglenes.
- **Doménnévrendszer (DNS):** az IP-címek ember számára kezelhető nevei; a **névkiszolgáló** alakítja IP-címmé. **2–4 rész**, ponttal elválasztva, **hátulról előre szűkül** (ludens.elte.hu: hu → elte → ludens). Egy IP-címhez több doménnév is tartozhat. Felügyelet: **ICANN** (legfelső szintű domének: .com, .eu, .hu).
- **URL:** az erőforrások címzési formája, elvileg **4 rész**: protokoll (http://), szerver (doménnév), technikai szám (port), elérési út.

## Intranet, extranet, grid
- **Intranet:** az internet **mintájára** kialakított, de attól **elzárt belső** vállalati hálózat.
- **Extranet:** internettechnológián alapuló **vállalatközi** hálózat (a partnerek felé kiterjesztve); kiváltja a drága **EDI**-t; többnyire **VPN**-nel. Mindkettő **internettechnológiára épül**.
- **Grid:** a hálózatba kötött gépek **szabad erőforrásait** (processzor, tárhely, programok) teszi közösen használhatóvá → jobb kihasználtság. Élenjárók: **bankok, biztosítók, gyógyszerkutatók** (nagy számításigény). Irodai PC-k processzorkihasználtsága csak ~5%. Sokkal olcsóbb, mint egy szuperszámítógép.

## Könnyen összekeverhető
- **TCP vs. UDP:** TCP ellenőriz, UDP nem (gyorsabb).
- **TCP vs. IP:** TCP szállítási szint (csomagok, ellenőrzés); IP hálózati szint (címzés).
- **Hoszt vs. szerver:** a hoszt gépére bejelentkezve a saját gépünkként dolgozunk; a szerver szolgáltatást nyújt.
- **Bérelt vonal vs. VPN:** saját, drága, dedikált vonal vs. titkosított csatorna a nyilvános hálózaton.
- **IP-cím vs. doménnév vs. URL:** szám / szöveges név / teljes erőforráscím protokollal és útvonallal.
- **Intranet vs. extranet:** belső vs. partnerek felé nyitott.
- **Alapsávú vs. széles sávú:** ≤ 64 kbps vs. gyorsabb.
` }, [
  ['tf', 'A lokális hálózatok (LAN) célja elsősorban az erőforrások megosztása és a kommunikáció.', true, 'LAN: hardver, szoftver, adatok közös használata + kommunikáció.'],
  ['mc', 'Melyik a legalacsonyabb szintű hálózati réteg?', ['fizikai', 'hálózati', 'szállítási', 'alkalmazási'], 'Sorrend felülről: alkalmazási → szállítási → hálózati → fizikai.'],
  ['ord', 'Állítsa a hálózati protokollrétegeket felülről lefelé sorrendbe!', ['alkalmazási', 'szállítási', 'hálózati', 'fizikai'], 'Az üzenet a küldőnél felülről lefelé halad.'],
  ['mt', 'Párosítsa a protokollokat a rétegekkel!', [['HTTP', 'alkalmazási réteg'], ['TCP', 'szállítási réteg'], ['IP', 'hálózati réteg'], ['Ethernet', 'fizikai réteg']], 'Fizikai: Ethernet, Bluetooth, Wi-Fi; hálózati: IP; szállítási: TCP, UDP; alkalmazási: HTTP, FTP, SMTP, TELNET.'],
  ['tf', 'Az UDP protokoll ellenőrzi az adatcsomagok helyes átvitelét.', false, 'Az UDP ellenőrzés nélküli, ott használják, ahol a sebesség fontosabb (hangátvitel). Az ellenőrzés a TCP feladata.'],
  ['mc', 'Melyik protokollt használják az elektronikus levelezéshez?', ['SMTP', 'FTP', 'HTTP', 'TELNET'], 'SMTP = Simple Mail Transfer Protocol.'],
  ['mc', 'Mi a Bluetooth jellemző hatótávolsága?', ['kb. 10 méter', 'kb. 50–200 méter', 'kb. 1 kilométer', 'korlátlan'], 'Bluetooth ~10 m; Wi-Fi 50–200 m.'],
  ['ms', 'Melyek biztonságos (titkosított) protokollok?', ['HTTPS', 'SSH', 'SFTP', 'TELNET', 'FTP'], [0, 1, 2], 'A TELNET és az FTP nem titkosít; biztonságos változataik az SSH és az SFTP.'],
  ['tf', 'Az SSL biztonsági protokoll az alkalmazási és a szállítási szint közé iktatva rejtjelezi az üzenetet.', true, 'HTTPS = HTTP + SSL.'],
  ['mc', 'Melyik eszköz köt össze két vagy több hálózatot, és irányítja a köztük folyó forgalmat?', ['router', 'hoszt', 'terminál', 'modem'], 'A router hálózatokat köt össze és forgalmat irányít.'],
  ['mc', 'Melyik gép teszi lehetővé, hogy a jogosultak más gépekről bejelentkezve a saját gépükként használják erőforrásait?', ['hoszt', 'router', 'terminál', 'access point'], 'Ez a hoszt definíciója.'],
  ['ms', 'Mit kell meghatározni egy lokális hálózat kialakításakor?', ['a hálózati topológiát', 'a hálózati szerepeket', 'az adatátviteli közeget', 'a doménnevet', 'a sávszélesség árát'], [0, 1, 2], 'A három jellemző: topológia, szerepek, közeg.'],
  ['ms', 'Melyek az alapvető hálózati topológiák?', ['busz', 'gyűrű', 'csillag', 'piramis', 'kocka'], [0, 1, 2], 'Busz, gyűrű, csillag – ezekből hibrid is képezhető.'],
  ['tf', 'Ma a peer-to-peer (egyenrangú) modell a legelterjedtebb hálózati szerepmodell.', false, 'A kliens-szerver modell a legelterjedtebb.'],
  ['tf', 'A vezeték nélküli LAN biztonsági szempontból nagyobb figyelmet igényel, mert a hatósugár az épületen kívülre is kiterjed.', true, 'A falak nem jelentenek fizikai akadályt a betolakodóknak.'],
  ['fill', 'A vezeték nélküli hálózat központi eszköze (amely a „hot spotot” létrehozza) angolul:', ['access point', 'AP', 'accesspoint'], 'Access Point, hatósugara kb. 50–200 m.'],
  ['mc', 'Mi a sávszélesség mértékegysége?', ['bit/sec', 'byte', 'hertz', 'FLOPS'], 'A sávszélesség az adattovábbítás sebessége: bit/sec és többszörösei.'],
  ['tf', 'A 64 kbps-os vagy annál lassabb kommunikációt széles sávúnak nevezzük.', false, 'A ≤ 64 kbps alapsávú (baseband); a gyorsabb a széles sávú (broadband).'],
  ['tf', 'Az ADSL-technológiánál a letöltés sebessége nagyobb a feltöltésénél.', true, 'Aszimmetrikus: a feltöltés lassítása árán gyorsabb a letöltés.'],
  ['mc', 'Mi a VPN lényege?', ['titkosított, védett összeköttetés két pont között nyilvános hálózaton keresztül', 'állandó bérelt telefonvonal két telephely között', 'vezeték nélküli helyi hálózat', 'a doménnevek IP-címre fordítása'], 'Virtuális magánhálózat: csőprotokollal titkosít a nyilvános hálózaton.'],
  ['ms', 'Mi az internet-felhasználás három fő iránya a tankönyv szerint?', ['információszerzés', 'kommunikáció', 'üzleti tranzakciók', 'szórakozás', 'programozás'], [0, 1, 2], 'Információszerzés, kommunikáció, üzleti tranzakciók.'],
  ['tf', 'A web működésének alapja a hiperszöveg, amely linkek beépítését teszi lehetővé.', true, 'Hypertext + hyperlink.'],
  ['tf', 'Az IP-cím a csatlakozási pontot azonosítja, nem magát a számítógépet.', true, 'A tankönyv kifejezetten kiemeli.'],
  ['tf', 'Egy IP-címhez csak egy doménnév regisztrálható.', false, 'Egy IP-címhez több doménnév is regisztrálható.'],
  ['mc', 'A „ludens.elte.hu” doménnévben melyik rész a legfelső szintű domén?', ['hu', 'elte', 'ludens', 'a teljes név'], 'A doménnév részei hátulról előre szűkítenek: hu → elte → ludens.'],
  ['mc', 'Melyik nemzetközi szervezet felügyeli a doménnevek teljes rendszerét?', ['ICANN', 'NIIF', 'EDI', 'W3C'], 'ICANN = Internet Corporation for Assigned Names and Numbers.'],
  ['mc', 'Melyik portáltípus épül internettechnológiára?', ['az intranet és az extranet is', 'csak az intranet', 'csak az extranet', 'egyik sem'], 'Mindkettő az internet technikai megoldásait használja.'],
  ['tf', 'Az intranet az internet mintájára kialakított, de attól elzárt belső vállalati hálózat.', true, 'Az extranet ezt a külső partnerek felé terjeszti ki.'],
  ['tf', 'Az extranetek a korábbi drága EDI-megoldásokat teszik szükségtelenné.', true, 'EDI = elektronikus adatcsere; extranethez többnyire VPN-t használnak.'],
  ['ms', 'Kik a gridtechnológia tipikus (élenjáró) felhasználói?', ['bankok', 'biztosítók', 'gyógyszerkutatók', 'hotelek', 'kiskereskedések'], [0, 1, 2], 'Nagy számításigény: kockázatelemzés, molekulavizsgálat.'],
  ['ar', 'Egy vállalati grid kiépítése olcsóbb lehet, mint egy szuperszámítógép vásárlása,', 'mert a grid a meglévő, kihasználatlan számítási kapacitásokat köti össze.', 'A', 'Mindkettő igaz, és az indoklás magyarázza az állítást (az irodai PC-k processzorkihasználtsága ~5%).']
]);
