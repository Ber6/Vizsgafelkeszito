addSec({ id: 7, title: 'Üzleti intelligencia', ch: '10.', min: 13, md: `
# 7. Üzleti intelligencia
*Tankönyv: 10. fejezet*

## Miért kellett?
- A 90-es évekre a nagyvállalatoknál akkora (sokszor inkonzisztens, eltérő formátumú) adattömeg halmozódott fel, amit a hagyományos adatbázis-kezeléssel nem lehetett stratégiai döntésekhez használni → **adattárház + adatbányászat = üzleti intelligencia (BI)**.

## Diszparát adatok (📄)
- Hibaforrások: változó **formátum**; nem egyértelmű **jelentés**; nehézkes kezelés, nincsenek szabályok; ismeretlen **pontosság**; nem megfelelő **időszerűség**; különböző helyeken, struktúrában, **nem összekapcsolhatók**; **redundáns** (ugyanaz többször); **inkonzisztens** (ugyanannak az entitásnak ugyanaz a tulajdonsága többféle értékű – pl. névváltozás csak néhány adatbázisban); **nem tudnak a létezésükről**.
- A jó adatforrás: támogatja az üzleti funkciókat, jól strukturált és dokumentált, ismert pontosság, időszerű, egységes formátum, **redundanciamentes**, ismert, jó **metaadatok**.
- Okok: tervezési hibák; megváltozott szerkezet; hibás kitöltés (üres mezők, elírás, nincs útmutató, kijátszott ellenőrzés); **fúziók, felvásárlások**; szoftver- vagy adatbázisváltás (konverzió); ideiglenes duplikálás; részlegek saját megoldásai.
- **Tisztított, integrált adatforrás lépései:** azonosítás → megértés (**metaadatok**) → **tisztítás, integrálás** (formátum egységesítése, hiányzók kitöltése, redundancia és inkonzisztencia megszüntetése, kapcsolatok kiépítése) → elemzés, rendezés → telepítés.
- A diszparát adat a **magasabb szintű döntéshozásnál** okozza a legtöbb gondot, nem a napi működésnél.

## Operatív vs. információs adatbázis (📄)
- **Operatív adatbázis:** napi üzletmenet, tranzakciók → **OLTP** (On-line Transaction Processing): helyfoglalás, számlavezetés, készlet.
- **Információs adatbázis:** a később döntéshez szükséges adatok külön tárolva.
| | operatív | információs |
|---|---|---|
| felhasználó | alkalmazottak | **menedzserek** |
| időszerűség | aktuális állapot | **idősorok** |
| elérés | folyamatos | alkalomszerű |
| adatgyűjtés | egy alkalmazásból | különböző forrásokból |
| formátum | nyers | feldolgozott (összegzett, szűrt) |
| egyidejű felhasználók | sok | általában egy |
| módosítható? | igen, folyamatosan | **nem** (csak saját másolat) |
| rugalmasság | előre meghatározott | nagyon rugalmas |
| rekordszám/művelet | ~10 | százas–ezres |
| válaszidő | gyors | lehet lassabb |
| kívánt adat | előre ismert | bizonytalan, felfedező |

## Az adattárház (Data Warehouse)
- Fogalma: **W. H. Inmon** (80-as évek eleje; technológia a 90-es években).
- **Adattárház:** **témaorientált, integrált, időfüggő, nem felejtő** adattár, amely a menedzseri döntéshozatalt támogatja. (📄)
  - **témaorientált:** nem egy üzleti funkciót szolgál, hanem témák szerint (vevő, termék) csoportosít
  - **integrált:** tisztított, egységes formátum, konzisztens nevek, azonos mértékegységek
  - **időfüggő:** az adatok a keletkezési idővel „lepecsételve” kerülnek be → idősorok
  - **nem felejtő:** a „pillanatfelvételek” nem változtathatók
- **Származtatott** (nem nyers) adatokat tartalmaz. Szándékos **redundancia** (másolatok) – „információs luxus”; itt nem okoz inkonzisztenciát, mert az adatok már nem változnak.
- Funkciók: gyűjtés különböző forrásokból, másolás, **tisztítás**, tárolás, **katalogizálás**, döntéstámogatásra alkalmassá tétel.
- **Részei (📄):** (1) **adattárház-menedzser program** (a „motor”: másolás, szétosztás, frissítés), (2) **információs adatbázis** (relációs vagy multidimenzionális; adatmásolatok + **metaadatok** = adat az adatokról), (3) **információkatalógus** (mi, milyen formában, hol érhető el), (4) **interfész** az elemzőeszközök és a felhasználó felé (SQL).
- **Fajtái:** **vállalati adattárház** (egész vállalat, > 100 GB, évekig készül) és **adatpiac (Data Mart)** (egy funkcionális terület, < 100 GB, néhány hónap). Az adattárház **nagyobb** az adatpiacnál; gyakran hierarchikus rendszert alkotnak.
- **Tervezés:** **felülről lefelé (top-down)** – a központi adattárházból osztanak szét részeket; **alulról felfelé (bottom-up)** – az alsóbb szintek határozzák meg, majd egyesítik (hátrány: újra kell tisztítani; előny: átláthatóbb igények, gyorsabb). Kombinált módszer: pl. SAS.

## Információnyerés
- Az adatbázisoknál is használt: **jelentés**, **ad hoc lekérdezés**, **OLAP** (csoportosítás, összegzés, **drill-down** – az okok feltárása, **slicing and dicing**). Közös bennük: az elemzőnek van **feltevése (hipotézise)**, kérdést tesz fel.
- **Adatbányászat (Data Mining):** nagyméretű adatbázisokban **előre nem sejthető** mintákat, törvényszerűségeket, összefüggéseket keres. **Felfedez és tájékoztat** – segít a **kérdésfeltevésben** (a lekérdezés és az OLAP a felhasználó kérdéseire válaszol). (Ezért „business intelligence” = üzleti hírszerzés.)
- **Módszerei (📄):** **asszociáció** (egy tulajdonságból következik egy másik: tej → kenyér), **szekvencia** (időben egymást követő események), **csoportok keresése** (mely csoportokra jellemző egy termék).
- Matematika, statisztika + mesterséges intelligencia (**neuronhálók**, szabályalapú következtetés); nagy teljesítmény vagy **grid** kell. A gyakorlatban szakemberek készítenek célalkalmazásokat a menedzsereknek.

## BI-rendszerek
- **BI:** **adattárházra épülő** döntéstámogató rendszer, amely a modellvezérelt DSS-eszközök mellett **adatvezérelt** eljárásokat (**OLAP, adatbányászat**) is tartalmaz. **Nagy- és óriásvállalatoknak** éri meg (bankok, biztosítók, mobilszolgáltatók).
- **Analitikus CRM:** az **operatív CRM által gyűjtött** információ felhasználása a vállalat **stratégiai céljaira**; ügyfélközpontú marketingstratégia. Alkalmazásai (📄): **ügyfél-szegmentáció és -megtartás**, **kockázatmenedzsment** (adósminősítés), **csalásfelderítés**, **direkt marketing**, **keresztértékesítés**.
- **EPM** (= BPM = CPM; ma a legdinamikusabban fejlődő BI-alkalmazás): a teljesítménymutatók alakulásának nyomon követése (eladás, profit, cash flow, **ROI**, megtérülési idő, termelékenység). A mutatók **hierarchiát** alkotnak; a csúcson a **KPI** (kulcsfontosságú teljesítménymutató). **Balanced Scorecard (kiegyensúlyozott mutatószámrendszer):** 4 terület egyensúlya – **pénzügy, ügyfelek véleménye, tanulási képesség, belső megítélés**.
- **EIS** (= **ESS**, Executive Support System): BI-rendszer, amely **gyors, felhasználóbarát** információt ad a vállalat általános teljesítményéről a **felső vezetőknek**, és segíti a **stratégiai tervezést**. Elemei: KPI-figyelés, OLAP (összegzés + drill-down), kivételek figyelése adatbányászattal, ad hoc lekérdezés, modellezés, előrejelzés, „mi van, ha?”, Excel-interfész, Balanced Scorecard; kiemelt **adatbiztonság**, felhasználóbarát (egér, touch-screen), grafikus output, gyors válasz, **külső információforrások** elérése. Ma webes felület.

## DSS vs. BI (📄)
| DSS | BI |
|---|---|
| főleg taktikai | főleg **stratégiai** |
| félig strukturált | főleg **strukturálatlan** |
| egyedi problémák, a döntéshozó stílusához | segít **megtalálni a problémát**, kérdést feltenni |
| interaktív lekérdezés | **rejtett összefüggések** feltárása adatbányászattal |
| belső + külső adatbázis, modellek | **adattárház** + adatbányászat + modellek |
| egy minimálisan képzett felhasználó módosíthatja | **szakértő** kell |
| bármilyen méretű vállalat | csak **nagyvállalatnak** éri meg |

## Könnyen összekeverhető
- **Redundáns vs. inkonzisztens:** ugyanaz az adat többször vs. ugyanannak többféle értéke.
- **OLTP vs. OLAP:** napi tranzakciók feldolgozása vs. elemző feldolgozás.
- **Adattárház vs. adatpiac:** egész vállalat, > 100 GB vs. egy terület, < 100 GB.
- **Top-down vs. bottom-up:** központból szétosztás vs. alulról egyesítés.
- **OLAP vs. adatbányászat:** a felhasználó hipotézisét ellenőrzi vs. előre nem sejtett összefüggést fedez fel.
- **Asszociáció vs. szekvencia:** együttes előfordulás vs. időbeli egymásutániság.
- **Operatív vs. analitikus CRM:** adatgyűjtés és elosztás vs. stratégiai felhasználás BI-vel.
- **KPI vs. Balanced Scorecard:** a legfelső szintű mutatók vs. négy terület egyensúlya.
- **Metaadat:** adat az adatokról.
` }, [
  ['ms', 'Melyek a diszparát adatok jellemzői?', ['változó formátum', 'nem egyértelmű jelentés', 'redundancia és inkonzisztencia', 'egységes metaadatok', 'rendszeres frissítés'], [0, 1, 2], 'A metaadatok és a rendszeres frissítés épp a jó adatforrás jellemzői.'],
  ['mc', 'Melyik hibaforrás az, amikor ugyanannak az entitásnak ugyanazon tulajdonsága többféle értéket vesz fel?', ['inkonzisztencia', 'redundancia', 'időszerűtlenség', 'formátumeltérés'], 'Pl. egy névváltozást csak néhány adatbázisban vezetnek át.'],
  ['tf', 'A diszparát adatok elsősorban a napi üzleti funkciók végrehajtásánál okoznak problémát.', false, 'A napi munkánál a kezelők ismerik az adatokat; az igazi gond a magasabb szintű döntéshozásnál jelentkezik.'],
  ['ord', 'Állítsa sorrendbe a tisztított, integrált adatforrás létrehozásának lépéseit!', ['adatok azonosítása', 'adatok megértése (metaadatok)', 'adatok tisztítása, integrálása', 'adatok elemzése, rendezése', 'adatok telepítése'], 'Öt lépés ebben a sorrendben.'],
  ['mc', 'Mit jelent az OLTP?', ['on-line tranzakciófeldolgozást', 'on-line elemző feldolgozást', 'objektumorientált lekérdezést', 'operatív teljesítménymérést'], 'Az operatív adatbázisokat OLTP-re használják.'],
  ['mc', 'Melyik az információs (nem az operatív) adatbázis jellemzője?', ['idősorokat tartalmaz, alkalomszerűen érik el a menedzserek', 'folyamatosan módosítják az alkalmazottak', 'mindig csak az aktuális állapotot mutatja', 'egy műveletnél kb. 10 rekordot használ'], 'Az információs adatbázis: menedzserek, idősorok, feldolgozott adatok, nem módosítható.'],
  ['tf', 'Az operatív adatbázistól gyors válaszidőt várunk el, az információs adatbázis lehet lassabb.', true, 'A 10.2. táblázat szerint.'],
  ['fill', 'Ki alkotta meg az adattárház fogalmát? (vezetéknév)', ['Inmon', 'W. H. Inmon', 'W.H. Inmon'], 'W. H. Inmon, a 80-as évek elején.'],
  ['mc', 'Mi nem jellemző az adattárházakra?', ['felejtő', 'témaorientált', 'integrált', 'időfüggő'], 'Az adattárház nem felejtő: a betöltött pillanatfelvételek nem változtathatók.'],
  ['mt', 'Párosítsa az adattárház jellemzőit a jelentésükkel!', [['témaorientált', 'vevő, termék stb. szerint csoportosít, nem egy üzleti funkciót szolgál'], ['integrált', 'egységes formátum, konzisztens elnevezések'], ['időfüggő', 'az adatok keletkezési idővel lepecsételve, idősorokban'], ['nem felejtő', 'a betöltött adat később nem változtatható']], 'Inmon definíciójának négy eleme.'],
  ['ar', 'Az adattárházban a szándékos redundancia nem okoz inkonzisztenciát,', 'mert az adattárház adatait operatív szinten már nem módosítják.', 'A', 'Mindkettő igaz, és az indoklás magyarázza az állítást.'],
  ['ms', 'Melyek az adattárház részei?', ['adattárház-menedzser program', 'információs adatbázis', 'információkatalógus', 'interfész az elemzőeszközök és a felhasználó felé', 'tranzakciós állomány'], [0, 1, 2, 3], 'Négy rész.'],
  ['fill', 'Az adatbázis szerkezetét leíró, az adatokhoz magyarázatot adó „adat az adatokról”:', ['metaadat', 'metaadatok'], 'A metaadatokat az információs adatbázis tárolja.'],
  ['mc', 'Adatpiacok és vállalati adattárházak nagyságrendi viszonya:', ['az adattárházak nagyobbak', 'az adatpiacok nagyobbak', 'egyforma méretűek', 'nincs köztük összefüggés'], 'Vállalati adattárház > 100 GB; adatpiac < 100 GB.'],
  ['tf', 'Az alulról felfelé (bottom-up) adattárház-tervezés előnye, hogy gyorsabban létrehozható, hátránya, hogy az összerakásnál újra kell tisztítani az adatokat.', true, 'Alacsonyabb szinten könnyebben átláthatók az igények.'],
  ['tf', 'Az OLAP és az egyszerű lekérdezések közös vonása, hogy az elemzőnek van valamilyen feltevése az adatokról.', true, 'Hipotézist akar igazolni; az adatbányászat viszont előre nem sejtett összefüggést keres.'],
  ['mc', 'Melyik állítás hamis az adatbányászatra?', ['ad hoc lekérdezésekkel támogatja a döntéshozatalt', 'előre nem sejthető mintákat keres nagy adatbázisokban', 'segíti a felhasználót a kérdésfeltevésben', 'a mesterséges intelligencia eszközeit is használja'], 'Az ad hoc lekérdezés a felhasználó kérdésére válaszol – az adatbányászat épp ezen túllép, felfedez.'],
  ['mc', 'Mely rendszerek szolgálnak rejtett összefüggések feltárására?', ['BI', 'DSS', 'OLAP', 'EIS'], 'A BI adatbányászattal tár fel rejtett összefüggéseket (DSS vs. BI táblázat).'],
  ['mt', 'Párosítsa az adatbányászati módszereket a példákkal!', [['asszociáció', 'aki tejet vesz, általában kenyeret is'], ['szekvencia', 'a benzin drágulása után később a kenyér is drágul'], ['csoportok keresése', 'a rágógumi-fogyasztók többsége 2 és 30 év közötti']], 'Az adatbányászat három fő módszere.'],
  ['tf', 'Az adatbányászati szoftvereket a gyakorlatban jellemzően közvetlenül a menedzserek használják, szakértők nélkül.', false, 'A gyakorlatban szakemberek készítenek célirányos alkalmazásokat adatbányász-projektekben.'],
  ['tf', 'A BI adattárházra épülő döntéstámogató rendszer, amely OLAP-ot és adatbányászatot is tartalmaz.', true, 'Adatvezérelt döntéstámogatás.'],
  ['tf', 'Üzletiintelligencia-rendszert bármilyen méretű vállalatnál érdemes kialakítani.', false, 'Csak a nagy- és óriásvállalatoknál éri meg; a DSS használható bármilyen méretnél.'],
  ['ar', 'Az analitikus CRM fő feladata az ügyfél és a szervezet közötti kommunikáció támogatása,', 'mert a CRM egyik fő komponense a piac informálása.', 'D', 'Az állítás hamis (az analitikus CRM az operatív CRM adatait használja a stratégiai célokhoz; a kommunikáció az operatív CRM dolga), az indoklás önmagában igaz.'],
  ['ms', 'Melyek az analitikus CRM tipikus adatbányászati alkalmazásai?', ['ügyfél-szegmentáció és ügyfélmegtartás', 'csalások felderítése', 'keresztértékesítési lehetőségek felderítése', 'bérszámfejtés', 'tranzakciók valós idejű rögzítése'], [0, 1, 2], 'Plusz kockázatmenedzsment és direkt marketing.'],
  ['fill', 'A kulcsfontosságú teljesítménymutató angol rövidítése:', ['KPI'], 'Key Performance Indicator – a mutatóhierarchia csúcsa.'],
  ['ms', 'Melyik négy terület egyensúlyát szolgálja a Balanced Scorecard?', ['pénzügy', 'ügyfelek véleménye', 'tanulási képesség', 'belső megítélés', 'informatikai infrastruktúra'], [0, 1, 2, 3], 'Kiegyensúlyozott mutatószámrendszer.'],
  ['tf', 'Az EPM ma a legdinamikusabban fejlődő BI-alkalmazás.', true, 'Más nevei: BPM, CPM.'],
  ['mc', 'Melyik BI-alkalmazás ad gyors, felhasználóbarát információt a vállalat általános teljesítményéről a felső vezetőknek?', ['EIS', 'analitikus CRM', 'OLTP', 'operatív CRM'], 'Executive Information System (ESS).'],
  ['tf', 'A felsővezetői információs rendszereknél kiemelt követelmény az adatbiztonság.', true, 'Fokozottan bizalmas információk – biztonság nélkül a vezetők nem használják.'],
  ['mt', 'Párosítsa a jellemzőt a rendszerrel (DSS vs. BI)!', [['főleg taktikai szint, félig strukturált problémák', 'DSS'], ['főleg stratégiai szint, strukturálatlan problémák', 'BI']], 'A 10.3. táblázat alapján.'],
  ['tf', 'A DSS kialakításához szakértőre van szükség, a BI-t egy minimálisan képzett felhasználó is módosíthatja.', false, 'Fordítva: a DSS-t a felhasználó módosíthatja, a BI-hez (adattárház) szakértő kell.']
]);
