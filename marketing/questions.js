// Kérdésbank. tf: igaz/hamis; mc: feleletválasztós (az első opció a helyes, futáskor keveredik).
(function () {
  const Q = [];
  let n = 0;
  const tf = (s, q, a, e) => Q.push({ id: 'q' + (++n), s, t: 'tf', q, a, e });
  const mc = (s, q, o, e) => Q.push({ id: 'q' + (++n), s, t: 'mc', q, o, e });

  // ---------- 1. Marketing fogalma, környezet, verseny ----------
  tf(1, 'A diasor szerint a marketing „a szükségletek jövedelmező kielégítése”.', true, 'Ez a diasor rövid definíciója: piacra irányuló vállalati tevékenység.');
  tf(1, 'A vállalatok szűk keresztmetszetét ma egyre inkább a termelési kapacitás jelenti, nem a piac.', false, 'Fordítva: a szűk keresztmetszet egyre inkább a piac, a vevő – ezért kulcs a marketing.');
  tf(1, 'A marketing egyszerre szemléletmód és eszközrendszer/módszertan.', true, 'Szemléletmód = piacorientáció a döntésekben; eszközrendszer = információgyűjtés, elemzés, döntések, eszközhasználat.');
  tf(1, 'A marketing fejlődésében az értékesítésorientáció a termékorientáció után, az 1970-es években jelent meg.', true, 'Sorrend: termelés- → termék- (60-as évek) → értékesítés- (70-es) → marketing- (90-es) → társadalmi marketingorientáció (2000-es) → holisztikus (ma).');
  tf(1, 'A társadalmi marketingorientációban a társadalmi felelősség versenytényezővé válik.', true, '2000-es évek: a társadalmi felelősség versenytényező.');
  tf(1, 'A diasor szerint léteznek tiszta termékek és tiszta szolgáltatások.', false, '„Nincs tiszta termék vagy tiszta szolgáltatás!” – a határ nem merev.');
  tf(1, 'A vevőérték a hasznosságok és a vevő ráfordításainak különbségeként értelmezhető.', true, 'Hasznosság (funkcionális + emocionális/társadalmi) mínusz ráfordítás (ár, idő, használati költség, pszichikai stb.).');
  tf(1, 'A versenytársak a makrokörnyezet részei.', false, 'A versenytársak a mikrokörnyezet szereplői (szállítók, közvetítők, fogyasztók, versenytársak, közvélemény).');
  tf(1, 'A STEEPLE-elemzés oktatási (educational) tényezője például a hiányszakmákat vizsgálja.', true, 'E = educational: felsőoktatás, szakképzés, hiányszakmák.');
  tf(1, 'A „versenytárs-rövidlátás” azt jelenti, hogy a vállalat a jelenlegi, és nem a látens versenytársakra koncentrál.', true, 'A potenciális, közvetett versenytársakat nem veszi észre.');
  tf(1, 'A verseny iparági koncepciója tágabb kört vesz figyelembe, mint a piaci koncepció.', false, 'A piaci koncepció a tágabb: azonos fogyasztói igényt kielégítők, közvetett versenytársakkal (versenytárstérkép).');
  tf(1, 'Porter öt erőhatása között szerepel a helyettesítő termékek veszélye.', true, 'Potenciális belépők, szállítók alkuereje, vevők alkuereje, helyettesítő termékek, iparági verseny.');
  tf(1, 'A marketing 4C-je: vállalat, vevő, versenytársak, értékesítési csatorna.', true, 'Company, Customer, Competitors, Channels of distribution.');
  mc(1, 'Melyik NEM a 7P kiegészítő eleme?', ['Positioning', 'People', 'Processes', 'Physical evidence'], 'A 4P-t a People, Processes és Physical evidence egészíti ki 7P-vé. A pozicionálás stratégiai (STP) döntés.');
  mc(1, 'Melyik időszakhoz köthető a marketingorientáció (megkülönböztetés a konkurenciától, stratégiai marketing)?', ['1990-es évek', '1960-as évek', '1970-es évek', '2000-es évek'], '60-as: termék-, 70-es: értékesítés-, 90-es: marketing-, 2000-es: társadalmi marketingorientáció.');
  mc(1, 'Melyik a mikrokörnyezet eleme?', ['Közvélemény', 'Infláció', 'Fogyasztóvédelmi szabályozás', 'Demográfiai jellemzők'], 'Mikrokörnyezet: szállítók, vállalat, közvetítők, fogyasztó, versenytársak, közvélemény. A többi makrokörnyezeti (STEEPLE).');
  mc(1, 'Mi a versenytársak elemzésének első lépése?', ['A versenytársak azonosítása', 'Stratégiájuk elemzése', 'Céljaik elemzése', 'Erős és gyenge pontjaik vizsgálata'], 'Sorrend: azonosítás → stratégia → célok → erős és gyenge pontok.');
  mc(1, 'Melyik hasznosság tartozik az emocionális és társadalmi-kulturális csoportba?', ['Imázsérték', 'Szolgáltatásérték', 'Hozzáférhetőség', 'Teljesítményérték'], 'Emocionális/társadalmi: imázsérték, esztétikai érték. Funkcionális: teljesítmény-, szolgáltatásérték, hozzáférhetőség.');
  mc(1, 'Melyik Porter-féle erőhatás írja le a „mobilitás veszélyét”?', ['Potenciális belépők', 'Helyettesítő termékek', 'Szállítók alkuereje', 'Vevők alkuereje'], 'A potenciális belépők a belépés (mobilitás) veszélyét jelentik.');
  mc(1, 'Melyik állítás igaz a termékre marketingszempontból?', ['Fizikai vagy nem fizikai problémamegoldás', 'Kizárólag kézzelfogható tárgy', 'Az, aminek a gyártó tervezte', 'Csak a fő funkció számít, az érzékelés nem'], 'A termék az, aminek a vevő gondolja, olyan, amilyennek érzékeli: fizikai vagy nem fizikai problémamegoldás.');

  // ---------- 2. Marketingstratégia ----------
  tf(2, 'A vállalati döntési piramis tetején a küldetés áll, alján a marketingmix-döntések.', true, 'Küldetés → CI → cégstratégia → marketingstratégia → marketingmix; lefelé nő a döntések száma.');
  tf(2, 'A Corporate Behaviour a logót, színvilágot és betűtípust jelenti.', false, 'Ezek a Corporate Design elemei. A Corporate Behaviour a magatartási előírások.');
  tf(2, 'A corporate image a CI visszatükröződése: a kép, ami a környezetben él a cégről.', true, 'CI = amit a cég mutat; image = amit a környezet lát.');
  tf(2, 'Az Ansoff-mátrixban az extenzív piacfejlesztés jelenlegi terméket kínál új piacokon.', true, 'Jelenlegi termék + új piac = extenzív piacfejlesztés.');
  tf(2, 'A diverzifikáció alacsony kockázatú stratégia.', false, 'Új termék új piacon – magas kockázat, nagy bizonytalanság.');
  tf(2, 'A BCG-mátrix relatív piaci részesedése a saját eladásokat a teljes piaci eladásokhoz viszonyítja.', false, 'A legnagyobb versenytárshoz viszonyít, nem a teljes piachoz.');
  tf(2, 'A fejős tehénre jellemző stratégia a „learatni”.', true, 'Csillag: megtartani; kérdőjel: építeni; fejős tehén: learatni; döglött kutya: kivonni.');
  tf(2, 'Porter alapján a „középre beragadt” vállalat a legsikeresebb.', false, 'Az U alakú görbe közepe a sikertelenség; a két szélen (minőség- vagy ár/mennyiség-stratégia) van a siker.');
  tf(2, 'Az „egérfogó” piacra könnyű belépni, de nehéz kilépni.', true, 'Alacsony belépési, magas kilépési korlát (pl. magániskolák).');
  tf(2, 'Az aranybánya piacra nehéz belépni és nehéz is kilépni.', false, 'Aranybánya: nehéz belépni, KÖNNYŰ kilépni (gyógyszertárak). A nehéz be–nehéz ki az aranyketrec.');
  tf(2, 'A vertikális szövetség versenytársak együttműködése.', false, 'A horizontális a versenytársaké; a vertikális pl. gyógyszergyár és biotech kutatócég.');
  tf(2, 'A szigetszerű földrajzi hatókör egy nagyváros és környéke megcélzását jelenti.', true, 'Koncentrikus = egyre nagyobb terület; szelektív = néhány kiválasztott; szigetszerű = nagyváros és környéke.');
  mc(2, 'Jelenlegi termék, jelenlegi piac, több eladás – melyik Ansoff-stratégia?', ['Intenzív piacfejlesztés (piaci penetráció)', 'Extenzív piacfejlesztés', 'Innovációs stratégia', 'Diverzifikáció'], 'Ugyanazt a terméket még több embernek a meglévő piacon.');
  mc(2, 'Magas piaci növekedés, alacsony relatív részesedés: melyik BCG-kategória?', ['Kérdőjel', 'Csillag', 'Fejős tehén', 'Döglött kutya'], 'Kérdőjel → építeni.');
  mc(2, 'Melyik a Corporate Identity összetevője?', ['Szervezeti kommunikáció', 'Szervezeti imázs', 'Piaci részesedés', 'Marketingmix'], 'CI: Corporate Design, Corporate Behaviour, Corporate Communication. Az imázs a CI visszatükröződése.');
  mc(2, 'Melyik versenystílus párosul a diasor táblázatában a piacvezető pozícióval?', ['Együttműködő', 'Agresszív', 'Konfliktust kerülő', 'Barátságos'], 'Pozíciók és stílusok sorban: piacvezető–együttműködő, kihívó–agresszív, követő–konfliktust előidéző, meghúzódó–konfliktust kerülő, szegletspecialista–barátságos.');
  mc(2, 'Teljes piaclefedés differenciált marketingmunkával – melyik stratégia?', ['Differenciált marketing', 'Koncentrált marketing', 'Differenciálatlan marketing', 'Szelektíven differenciált marketing'], 'Teljes + differenciált = differenciált marketing; részleges + differenciálatlan = koncentrált.');
  mc(2, 'Gyógyszergyár és biotechnológiai kutatócég együttműködése:', ['Vertikális szövetség', 'Horizontális szövetség', 'Diagonális szövetség', 'Közösségi marketing'], 'Az értéklánc különböző szintjein állnak → vertikális.');
  mc(2, 'Hajógyártás – melyik piackategória a belépési és kilépési korlátok alapján?', ['Aranyketrec', 'Aranybánya', 'Egérfogó', 'Bolhapiac'], 'Magas belépési és magas kilépési korlát.');

  // ---------- 3. Fogyasztói, vásárlói magatartás ----------
  tf(3, 'A fogyasztás vizsgálata a terméket ténylegesen megvásárlók magatartását elemzi.', false, 'A fogyasztás a felhasználókat, a vásárlás a megvásárlókat vizsgálja.');
  tf(3, 'Az új fogyasztói jelenségek között szerepel a növekvő „variety seeking” és a csökkenő márkahűség.', true, 'Igen, a diasor listájában szerepel.');
  tf(3, 'A szcenáriófogyasztó több változatban gondolkodik, bizonytalanság és félelem jellemzi.', true, '„Örülünk, ha legalább B verzió vagyunk.”');
  tf(3, 'A demonstratív fogyasztás valamilyen hiányérzet kompenzálása vásárlással.', false, 'Ez a kompenzációs funkció. A demonstratív a lehetőségek kifelé fitogtatása.');
  tf(3, 'A kimaradás a nemfogyasztás önkéntes, értékalapú formája.', false, 'Az önkéntes a lemondás; a kimaradás kényszerű (pénz, idő, tudás, egészség hiánya).');
  tf(3, 'Az involvement a fogyasztó aktivizáltsági, motiváltsági szintje.', true, 'Pszichológiai jellemző, hat a percepcióra, információkeresésre, vásárlási időre és módra.');
  tf(3, 'Erős értelmi és erős érzelmi érintettség esetén limitált (leegyszerűsített) döntés születik.', false, 'Ez az igazi (extenzív) döntés. Limitált: erős értelmi, nem erős érzelmi.');
  tf(3, 'A vásárlási döntési folyamat fázisait mindig végig kell járni.', false, 'Nem minden esetben járjuk végig; az időigény eltér; tér és idő elválhat.');
  tf(3, 'Az S–O–R modellben az O a fogyasztót (organizmust) jelöli.', true, 'Stimulus → Organizmus → Reakció.');
  tf(3, 'A referenciacsoportok a vásárlói döntést befolyásoló kulturális tényezők közé tartoznak.', false, 'Társadalmi tényező (család, referenciacsoportok, szerep, státus). Kulturális: értékek, szubkultúra, társadalmi osztály.');
  tf(3, 'A szcéna peremtagjai „jönnek-mennek” a szcénák között.', true, 'Belülről kifelé: kemény mag, szcénatagok, peremtagok, publikum.');
  mc(3, 'Nem erős értelmi, de erős érzelmi érintettség, szokásokon alapul. Melyik döntéstípus?', ['Szokásokon alapuló márkahű döntés', 'Kvázi márkahű döntés', 'Limitált döntés', 'Extenzív döntés'], 'Kvázi márkahű: egyik érintettség sem erős.');
  mc(3, 'Melyik a vásárlói döntést befolyásoló pszichológiai tényező?', ['Attitűd', 'Szubkultúra', 'Családi ciklus', 'Státus'], 'Pszichológiai: motiváció, észlelés, tanulás, gondolkodás, attitűd. A családi ciklus személyes, a státus társadalmi, a szubkultúra kulturális tényező.');
  mc(3, 'Melyik NEM a szituációs hatások csoportja?', ['Társadalmi osztály', 'Fizikai környezet', 'Időtáv', 'A vevő pillanatnyi állapota'], 'Szituációs hatások: fizikai és emberi környezet, időtáv, a feladat jellege, a vevő pillanatnyi állapota.');
  mc(3, 'Melyik fogyasztótípust jellemzi a kritika, az anyagi előny elvárása és a közösségi értékelés?', ['Megokosodott fogyasztó', 'Válságfogyasztó', 'Kiszámíthatatlan fogyasztó', 'Szcenáriófogyasztó'], '„Örülünk, ha nem bánt.”');
  mc(3, 'Lemondás az autóhasználatról a kisebb ökológiai lábnyom érdekében – a nemfogyasztás melyik formája?', ['Lemondás', 'Kimaradás', 'Túlfogyasztás', 'Kompenzáció'], 'Önkéntes, értékalapú → lemondás.');
  mc(3, 'Mi a vásárlási döntési folyamat utolsó szakasza?', ['Döntés utáni magatartás', 'Értékelés', 'Információgyűjtés', 'Döntés'], 'Probléma-felismerés → információgyűjtés → értékelés → döntés → döntés utáni magatartás.');

  // ---------- 4. Kutatás ----------
  tf(4, 'A MIR szervezi és rendszerezi a marketinginformációk gyűjtését, tárolását, elemzését és a döntéshozókhoz juttatását.', true, 'Ez a MIR lényege, a marketingdöntéseket támogatja.');
  tf(4, 'A termék, az ár és a versenyhelyzet ellenőrizhető marketingváltozók.', false, 'A versenyhelyzet nem ellenőrizhető környezeti tényező. Ellenőrizhető: termék, ár, csatorna, kommunikáció.');
  tf(4, 'A szekunder információ olcsóbb, de nem mindig illeszkedik a problémához.', true, 'Korábban összegyűjtött; elavult is lehet.');
  tf(4, 'A kvalitatív kutatás reprezentatív, a sokaságra vetíthető eredményt ad.', false, 'Ez a kvantitatív kutatás. A kvalitatív feltáró, kis mintás, nem számszerű.');
  tf(4, 'A diasor szerint a kvantitatív kutatás mintanagysága minimum 50 fő.', true, 'Kvantitatív min. 50, kvalitatív max. 100 fő.');
  tf(4, 'A megfigyelés elvileg nem torzít, mert a megfigyelt nincs tudatában a megfigyelésnek.', true, 'De csak szűk problémakörre alkalmazható.');
  tf(4, 'A kísérlet mindig tartalmaz megkérdezést vagy megfigyelést.', true, 'Szimulált piac, „laboratóriumi” körülmények.');
  tf(4, 'A vakteszt a márkanév torzító hatásának kiküszöbölésére szolgál.', true, 'A kísérlet egyik eljárása.');
  tf(4, 'A CATI személyes (face-to-face), számítógéppel támogatott megkérdezés.', false, 'A CATI telefonos. A személyes számítógépes a CAPI.');
  tf(4, 'A fókuszcsoportnál a csoportdinamikára, a vitákra is figyelünk.', true, 'Moderátor, vezérfonal, 1,5–2 óra.');
  tf(4, 'B2B kutatásnál a minta elérése gyakran a „hógolyó-elv” szerint történik.', true, 'Erősen korlátozott elérés.');
  mc(4, 'Melyik módszer jellemzője: 1–2 órás beszélgetés, az egyénre koncentrál, kényes témákra is alkalmas?', ['Mélyinterjú', 'Fókuszcsoport', 'Pszichodráma', 'CAWI'], 'A mélyinterjú vezérfonal mentén, egyénnel zajlik.');
  mc(4, 'Melyik kvantitatív módszernél jelennek meg újra az „önkitöltős” problémák?', ['CAWI', 'CATI', 'CAPI', 'PAPI'], 'Az online (web) kérdőívnél nem kontrollálható a kitöltés.');
  mc(4, 'Melyik kutatási cél jellemzően kvalitatív, és új problématerületet térképez fel?', ['Problémafeltáró', 'Problémaleíró', 'Ok-okozati kapcsolatot magyarázó', 'Reprezentatív leíró'], 'A problémaleíró mindkét technikát használja; az ok-okozati kísérletekre épül.');
  mc(4, 'Mitől NEM függ a reprezentatív mintanagyság a diasor szerint?', ['A kérdőív hosszától', 'Az elvárt pontosságtól', 'Az elvárt megbízhatóságtól', 'A vizsgált változó szórásától'], 'Pontosság, megbízhatóság, szórás.');
  mc(4, 'Próbavásárlás a személyzet tudta nélkül, előre rögzített forgatókönyv szerint:', ['Mystery shopping', 'In-hall teszt', 'Vakteszt', 'Panelkutatás'], 'Szolgáltatásminőség tesztelésére.');
  mc(4, 'Mi a kutatási folyamat első lépése az ügynökség és a megbízó között?', ['Brief (tender)', 'Debrief', 'Ajánlat', 'Szerződés'], 'Brief → debrief → ajánlat → szerződés → kellékek → adatgyűjtés → elemzés → tanulmány → prezentáció.');

  // ---------- 5. STP ----------
  tf(5, 'A jó szegmensek belül homogének, egymástól heterogének.', true, 'Belül hasonló magatartás, kívül jól elhatárolható.');
  tf(5, 'A targeting a piac homogén részekre bontását jelenti.', false, 'Ez a szegmentálás. A targeting a célszegmensek kiválasztása.');
  tf(5, 'A jó szegmens követelményei: releváns, mérhető, megkülönböztető, elérhető, időben stabil.', true, 'Öt követelmény.');
  tf(5, 'A használati intenzitás (light/heavy user) pszichografikus szegmentálási ismérv.', false, 'Magatartás-orientált ismérv.');
  tf(5, 'A diasor szerint a márkával kapcsolatos beállítódás önmagában nem határozza meg a vásárlói magatartást.', true, 'A pszichografikus szegmentációnál szerepel ez a megjegyzés.');
  tf(5, 'A pozicionálás sikerkritériumai között szerepel, hogy a választott tulajdonság legyen nyereséges.', true, 'Fontos, egyedi, kiemelkedő, megfizethető, kommunikálható, vonzó, hiteles, nyereséges.');
  tf(5, 'A pozicionálási hibák: alulpozicionálás, felülpozicionálás, zavaros pozicionálás.', true, 'Ezeket kerülni kell.');
  tf(5, 'Az észlelési térkép a vállalat számára fontos dimenziókon alapul, nem a fogyasztóknak fontosakon.', false, 'A fogyasztóknak fontos dimenziókon alapul.');
  tf(5, 'A Nielsen-régiók a szociodemográfiai szegmentáció eszközei.', false, 'Területi-földrajzi szegmentáció (országon belüli területek).');
  tf(5, 'A Volvo – biztonság példa terméktulajdonságon alapuló pozícióra.', true, 'Chanel – minőség/ár (luxus), Aspirin – felhasználási terület, Gillette – felhasználó személy.');
  mc(5, 'Melyik szociodemográfiai ismérv?', ['Iskolai végzettség', 'Életstílus', 'Bolthűség', 'Innovációs készség'], 'Az életstílus és innovációs készség pszichografikus, a bolthűség magatartási.');
  mc(5, 'Gillette – férfiak: melyik pozicionálási alap?', ['Felhasználó személy', 'Felhasználási terület', 'Terméktulajdonság', 'Földrajzi terület'], 'A felhasználó személyére épít.');
  mc(5, 'Az STP 8 lépése közül melyik tartozik a célpiacválasztáshoz?', ['A szegmensek értékelése, befogadóképességük becslése', 'A szegmensek profiljának megrajzolása', 'A lehetséges pozicionálási szempontok meghatározása', 'A szegmentálási ismérvek kiválasztása'], 'Targeting: 5. szegmensértékelés, 6. célpiac kiválasztása.');
  mc(5, 'Melyik a szegmentálás előnye a diasor szerint?', ['Költséghatékony marketingmunka', 'A termékválaszték automatikus csökkenése', 'A versenytársak kizárása a piacról', 'Egységes ár minden vevőnek'], 'További előnyök: differenciált igények, célzott fejlesztés, árérzékenység feltárása, hűség, vezető pozíció a szegmensben.');
  mc(5, 'Mi a pozicionálási folyamat utolsó lépése?', ['A koncepció hatékony jelzése a piacnak', 'A versenyelőnyök meghatározása', 'A leghatékonyabb versenyelőny kiválasztása', 'A célpiac kiválasztása'], 'Meghatározás → kiválasztás → jelzés (kommunikálás, tettekkel is).');
  mc(5, 'A „mikroszegmentálás” melyik szegmentálási megközelítéshez tartozik?', ['Területi-földrajzi', 'Szociodemográfiai', 'Pszichografikus', 'Magatartás-orientált'], 'A szomszédság iránti affinitás, hasonló életstílusú környékek.');

  // ---------- 6. Termék A ----------
  tf(6, 'A termékhagyma legbelső rétege az alaphasznosság.', true, 'Alaphasznosság → minőség → attraktivitás → vevőélmény.');
  tf(6, 'Az állandó minőség automatikusan magas minőségi szintet jelent.', false, 'Az állandó minőség fontos, de nem jelent automatikusan magas szintet.');
  tf(6, 'A fogyasztói értékelésben gyakran az ár a minőség jelzője.', true, 'Ahogy a forma is lehet a minőség jelzője.');
  tf(6, 'A megváltozott fogyasztói döntési út tölcsér helyett körkörös, és a kezdeti lista inkább bővül.', true, 'Az aktív értékelést a fogyasztói tartalmak, ajánlások alakítják.');
  tf(6, 'A kommodizálódás a magasabb értékszint felé mozgást jelenti.', false, 'A kommodizálódás lefelé, a premizálódás felfelé, a polarizálódás kétirányú.');
  tf(6, 'A termékpolitika szintjei: egyedi termékek, termékcsaládok, termékmix.', true, 'A vállalat teljes kínálata a termékmix.');
  tf(6, 'A homogén bevásárlási termékeknél a vevők minőség, forma és imázs alapján döntenek.', false, 'Ez a heterogén. Homogénnél a legolcsóbbat keresik.');
  tf(6, 'A speciális termékekre exkluzív vagy szelektív, szűk körű forgalmazás jellemző.', true, 'Néhány, akár egy üzlet; erős márkapreferencia.');
  tf(6, 'A szolgáltatások elválaszthatatlansága azt jelenti, hogy nem raktározhatók.', false, 'Az elválaszthatatlanság = a nyújtás és a felhasználás egyidejű. A nem raktározhatóság külön jellemző.');
  tf(6, 'A servicescape a frontvonal tárgyi elemeit jelenti.', true, 'Megkönnyíti a minőség értékelését.');
  tf(6, 'A koporsó és a biztosítás a „nem keresett termékek” példái.', true, '+1 kategória a fogyasztási cikkeknél.');
  mc(6, 'Melyik a kényelmi termékek altípusa?', ['Impulzuscikkek', 'Heterogén bevásárlási termékek', 'Tőkejavak', 'Speciális termékek'], 'Kényelmi: háztartási alaptermék, impulzus, vészhelyzeti.');
  mc(6, 'Melyik a csomagolás típusa a diasor szerint?', ['Gyűjtőcsomagolás', 'Termékhagyma', 'Servicescape', 'Árucsoport'], 'Fogyasztói, gyűjtő- és szállítási csomagolás.');
  mc(6, 'Mosógép, bútor, televízió – melyik termékcsoport példái a diasoron?', ['Bevásárlási termékek', 'Kényelmi termékek', 'Speciális termékek', 'Termelési eszközök'], 'Kényelmi: rágógumi, müzli; speciális: luxusnyaraló, ékszer.');
  mc(6, 'Ruha a tisztítóba: a szolgáltatás fizikai tartalmának melyik fajtája?', ['Az igénybevevő által bevitt „hozott anyag”', 'A tranzakcióban elfogyasztott fizikai tartalom', 'A tárgyi környezet', 'A back office'], 'Hozott anyag.');
  mc(6, 'Melyik a vevőélmény érintkezési pontjainak online típusa?', ['Applikáció', 'Az üzlet berendezése', 'Az eladó', 'Az ügyfélszolgálatos'], 'Fizikai: termék, üzlet; online: web, app, blog, videó; személyes: eladók, ügyfélszolgálat.');
  mc(6, 'Mely követelmények a formatervezés követelményei?', ['Használati, kezelési, élettani', 'Kognitív, érzelmi, morális', 'Védelmi, logisztikai, promóciós', 'Funkcionális, emocionális, társadalmi'], 'A fogyasztói reakció lehet kognitív vagy érzelmi.');

  // ---------- 7. Termék B ----------
  tf(7, 'A termékek újdonságfoka modelljében a legnagyobb kockázatot a világújdonságok jelentik.', true, 'A költségcsökkentés a legkisebb kockázatú.');
  tf(7, 'A meglévők újrapozicionálása inkább a vállalat számára új, mint a piac számára.', false, 'Inkább a piac számára új; az újtermék-családok inkább a vállalatnak újak.');
  tf(7, 'A termékfejlesztés szakaszai: koncepciófejlesztés, termékfejlesztés, piaci bevezetés.', true, 'Mindegyikben párhuzamos fejlesztés és marketingtervezés.');
  tf(7, 'Az integrált életgörbe fejlesztési ciklusa: ötletkeresés, kutatás, fejlesztés, gyártás.', true, 'Ezt követi a piaci ciklus: bevezetés, növekedés, érettség, hanyatlás.');
  tf(7, 'Az életciklus érettségi szakaszában a legalacsonyabb az ár.', true, 'Bevezetés: lefölöző/behatoló; növekedés: alacsonyabb; érettség: legalacsonyabb; hanyatlás: emelkedő.');
  tf(7, 'A hanyatlás szakaszában a márkacél a márkahűség.', false, 'Hanyatlás: márkakimerítés. A márkahűség az érettségé.');
  tf(7, 'Az elosztás az érettség szakaszában intenzív.', true, 'Egyenetlen → szélesebb → intenzív → kevesebb helyen.');
  tf(7, 'A termékszerkezet mélysége a termékcsaládok számát jelenti.', false, 'Az a szélesség. A mélység az egy termékelemen belüli választékelemek száma.');
  tf(7, 'A konzisztencia azt mutatja, mennyire kapcsolódnak össze a termékcsaládok a termelés, értékesítés, fogyasztói funkció szempontjából.', true, 'A termékszerkezet negyedik dimenziója.');
  tf(7, 'A GE-mátrix az iparág vonzereje és a vállalat üzleti erősségei alapján osztályoz.', true, 'A BCG a piaci növekedést és a relatív részesedést használja.');
  mc(7, 'Melyik a növekedési szakasz stratégiai célja és fókusza?', ['Építés – piaci építés', 'Építés – piaci behatolás', 'Megtartás – részesedés megóvása', 'Betakarítás – termelékenység'], 'A bevezetés: építés – piaci behatolás.');
  mc(7, 'Mi jellemzi a terméket a hanyatlás szakaszában?', ['Racionalizált (csak a jók)', 'Alap, egyfajta', 'Több változat', 'Differenciált'], 'Bevezetés: alap; növekedés: több változat; érettség: differenciált.');
  mc(7, 'Hányféle hűtőgépet kínál egy gyártó? Ez a termékszerkezet melyik dimenziója?', ['Mélység', 'Szélesség', 'Hosszúság', 'Konzisztencia'], 'Választékelemek egy termékelemen belül.');
  mc(7, 'Mi a közös lépés a koncepciófejlesztés szakaszában a fejlesztés és a marketingtervezés között?', ['A koncepció tesztelése', 'Terméktesztek', 'Piaci tesztelés', 'Tömeggyártás'], 'Terméktesztek: termékfejlesztési szakasz; piaci tesztelés: bevezetési szakasz.');
  mc(7, 'Melyik promóciós cél tartozik a bevezetés szakaszához?', ['Megismertetés', 'Megerősítés', 'Megtartás', 'Megszüntetés'], 'Bevezetés: megismertetés → megerősítés → megtartás → megszüntetés.');
  mc(7, 'Melyik az újdonságfok legkisebb kockázatú kategóriája?', ['Költségcsökkentés', 'Meglévő termékek korszerűsítése', 'Termékcsalád bővítése új taggal', 'Újtermék-családok'], 'A költségcsökkentés se a piacnak, se a vállalatnak nem nagy újdonság.');

  // ---------- 8. Márka ----------
  tf(8, 'Az AMA szerint a márka célja egy eladó termékének azonosítása és megkülönböztetése a versenytársakétól.', true, 'Név, kifejezés, jel, szimbólum, dizájn vagy ezek kombinációja.');
  tf(8, 'A márkázás növeli a vásárlási kockázatot a fogyasztó számára.', false, 'Csökkenti a kockázatot, egyszerűsíti a döntést.');
  tf(8, 'A szlogen a márkanévhez kapcsolódó grafikai jel.', false, 'Ez a logó. A szlogen pár szó vagy mondat a fő üzenetről.');
  tf(8, 'A saját márkát csak egy meghatározott kereskedelmi láncban értékesítik.', true, 'Pl. Tesco F&F.');
  tf(8, 'A kereskedelmi márka a kereskedőnek kedvezőbb beszerzési árat jelenthet.', true, 'És bolthoz kötődő lojalitást épít.');
  tf(8, 'A „márkázott teljesítmény” imázsorientált, márkaszemélyiséggel rendelkezik.', false, 'Ez a márka. A márkázott teljesítmény értékesítésorientált, logója van.');
  tf(8, 'A márka működési mechanizmusának utolsó lépcsője a vásárlás/első választás.', true, 'Teljesítmény → üzenet → érzelmi megerősítés → relevancia → egyediség → first choice.');
  tf(8, 'Esch modelljében a márkaidentitás a fogadó oldal, a márkaimázs a küldő oldal.', false, 'Fordítva: identitás = küldő („aki lenni szeretne”), imázs = fogadó („amit észlelnek”).');
  tf(8, 'A szeretetmárkákat magas szeretet és magas megbecsülés jellemzi.', true, 'Magas megbecsülés + alacsony szeretet = ismert márkák; magas szeretet + alacsony megbecsülés = hóbortok.');
  tf(8, 'A hamisítvány a teljesítményt másolja közel azonos szinten, saját identitással.', false, 'Ez az imitáció (pl. Q10). A hamisítvány az identitást másolja teljesítménymásolás nélkül.');
  tf(8, 'A storytelling ereje a továbbadásban, mesélésben, bennfentességben rejlik.', true, 'A story egyedi, megkülönböztető érték.');
  mc(8, 'Melyik NEM a gyártói márka altípusa?', ['Prémium sajátmárka', 'Egyedi márkanév', 'Fedőmárka', 'Közös márka'], 'Gyártói: egyedi márkanév, vállalati márkanév, fedőmárka, közös márka. A prémium sajátmárka kereskedelmi.');
  mc(8, 'Alacsony szeretet, magas megbecsülés:', ['Ismert márkák', 'Szeretetmárkák', 'Hóbortok', 'Egyszerű termékek'], 'A szeretet–megbecsülés mátrix szerint.');
  mc(8, 'Melyik a márka sikertényezője?', ['Hiteles „küldő”', 'Változó minőség', 'Gyakori arculatváltás', 'Szűk hozzáférhetőség'], '„Állandó” minőség, ár, fejlesztés, megjelenés; széles hozzáférhetőség; magas ismertség; hiteles küldő; egyedi személyiség.');
  mc(8, 'Mi köti össze Esch modelljében a márkaidentitást és a márkaimázst?', ['Pozicionálás', 'Szegmentálás', 'Márkakiterjesztés', 'Árképzés'], 'Stratégia (identitás) → átültetés (pozicionálás) → eredmény (imázs).');
  mc(8, 'Mi a „buy-into” jelenség?', ['A sztárok életmódjának „bevásárlása” kedvenc termékeikkel', 'Kereskedelmi márka felvásárlása', 'Licenc alapú márkahasználat', 'Márkaházasság két gyártó között'], 'Identitásfogyasztás része.');
  mc(8, 'A gyártónak miért éri meg kereskedelmi márkát gyártani?', ['Alsóbb szegmensekhez is eljut', 'Bolthoz kötődő lojalitást épít', 'Kedvezőbb beszerzési árat kap', 'Erősíti saját üzletének imázsát'], 'A többi a kereskedő előnye.');

  // ---------- 9. Szervezeti piacok ----------
  tf(9, 'A business piac az ipari és a viszonteladói piacokat foglalja magában.', true, 'A non-business a kormányzati és nonprofit piacokat.');
  tf(9, 'A szervezeti piacon a kereslet származtatott: a fogyasztási cikkek keresletétől függ.', true, 'Ezért figyelik a fogyasztói piac változásait.');
  tf(9, 'A szervezeti piac kereslete kevésbé ingadozik, mint a fogyasztóié.', false, 'Jobban ingadozik: akcelerációs (gyorsulási) hatás.');
  tf(9, 'A beszerzési központ mindig formális szervezeti egység.', false, 'Többnyire nem formális, virtuális, időleges.');
  tf(9, 'Az információközvetítőt „ajtónállónak” (gate-keeper) is nevezik.', true, 'Szelektálja és irányítja az információáramlást.');
  tf(9, 'A jóváhagyónak a stratégiai döntésekben vétójoga van.', true, 'Tulajdonos vagy igazgatótanács.');
  tf(9, 'Módosított újravásárlásnál új terméket új szállítótól vásárolnak.', false, 'Az új vásárlás. Módosítottnál új termék VAGY új szállító.');
  tf(9, 'A customer journey a vásárlási folyamat szinonimája.', false, 'Annál bővebb: minden korábbi tapasztalat és interakció beletartozik.');
  tf(9, 'Morgan és Hunt elmélete az elkötelezettséget és a bizalmat tartja a kapcsolati marketing kulcsának.', true, 'Elkötelezettség–bizalom elmélet.');
  tf(9, 'A kalkulatív elkötelezettség a kapcsolat morális értékén alapul.', false, 'Az a normatív. A kalkulatív az elpártolás költségei miatt marad.');
  tf(9, 'A CRM technológiai alapú üzleti stratégia hosszú távú, kölcsönösen nyereséges kapcsolatokért.', true, 'Az ügyfelekről szerzett tudásra épül.');
  mc(9, 'Ki készíti a termékjellemzőket, műszaki specifikációt a beszerzési központban?', ['Befolyásolók', 'Kezdeményezők', 'Beszerzők', 'Jóváhagyók'], 'Lehetnek külső tanácsadók, tervezők is.');
  mc(9, 'Ismert szállító, ismert termék, kis kockázat, gyors döntés:', ['Egyszerű újravásárlás', 'Módosított újravásárlás', 'Új vásárlás', 'Kapcsolati vásárlás'], 'Rutinvásárlás – a folyamat lerövidül.');
  mc(9, 'Melyik iskola szerint a marketing szervezeti egységeken átívelő feladat, három folyamattal (interakciós, kommunikációs, értékteremtési)?', ['Skandináv szolgáltatásmarketing-iskola', 'IMP-csoport', 'Brit kapcsolati minőségmenedzsment', 'Észak-amerikai retention marketing'], 'Az IMP a hálózatokat és a folyamatos interakciót hangsúlyozza.');
  mc(9, 'Mi a kényszerlojalitás?', ['A szervezet nem tud partnert váltani', 'Érzelmi kötődés a partnerhez', 'Újravásárlási hajlandóság', 'Szerződésben vállalt hűségpontok'], 'Pl. csak egy vagy kevés beszállító van.');
  mc(9, 'Melyik a szervezeti piac termékcsoportja a termelésben betöltött szerep szerint?', ['Beruházási javak', 'Kényelmi termékek', 'Bevásárlási termékek', 'Speciális termékek'], 'Anyagok és alkatrészek; beruházási javak; egyéb termékek, szolgáltatások.');
  mc(9, 'A CRM veszélyforrása a könyv szerint:', ['Az emberi kapcsolatok hiánya', 'A túl sok személyes találkozó', 'A bevételek csökkenése', 'A belső folyamatok szinkronizálása'], 'Racionális adatokra épít, az érzelmek nehezen dokumentálhatók.');

  // ---------- 10. Ár ----------
  tf(10, 'Az ár rendkívül rugalmas, taktikai marketingeszköz, de stratégiai jelentősége is van.', true, 'Összhangban kell lennie a mix többi elemével.');
  tf(10, 'A diasor szerint az ár független lehet a termelési költségektől.', true, 'Az ár piaci kategória.');
  tf(10, 'A digitalizáció hatására az árak mozgástere elsősorban lefelé bővül.', false, 'Elsősorban felfelé bővülés várható.');
  tf(10, 'A freemium modell a magas vevőértékre épülő üzletpolitika része.', false, 'Az alacsony árakra épülőé. Magas vevőérték: vevőélmény, piaci rés, ökoszisztéma, személyre szabás.');
  tf(10, 'Oligopolista versenyben néhány eladó érzékenyen reagál egymás áraira.', true, 'Monopolisztikus verseny: sok eladó, differenciálható termék.');
  tf(10, 'Ha kevés a helyettesítő termék, nő az árérzékenység.', false, 'Csökken az árérzékenység.');
  tf(10, 'A rezervációs ár az, amit a fogyasztó még éppen hajlandó megfizetni.', true, 'A referenciaár ehhez képest viszonyítási ár.');
  tf(10, 'Rossz minőség, magas ár: átvágós stratégia.', true, 'Rossz + közepes: hamis spórolás; rossz + alacsony: takarékos.');
  tf(10, 'A holland aukcióban az ár felfelé emelkedik.', false, 'A holland aukcióban csökken; az angolban emelkedik.');
  tf(10, 'A szolgáltatásoknál az optimális kapacitáskihasználás nem 100%.', true, 'Magas fixköltség-arány, nem raktározható jelleg.');
  tf(10, 'A vállalatok a direkt áremelést igyekeznek elkerülni, pl. kisebb kiszereléssel.', true, 'Olcsóbb összetevők, egyszerűsítés, olcsóbb csomagolás stb.');
  mc(10, 'Melyik piacvezérelt árképzési módszer?', ['Elfogadott vevőérték szerinti', 'Költség + nyereség', 'Tervezett megtérülés szerinti', 'Fedezetiköltség-alapú'], 'Piacvezérelt: vevőérték szerinti, versenytárskövető, árdifferenciálás, termékcsaládok árazása.');
  mc(10, 'Jó minőség, alacsony ár:', ['Hihetetlenül kedvező ajánlati stratégia', 'Felárstratégia', 'Kedvező stratégia', 'Takarékos stratégia'], 'Jó + magas = felár; jó + közepes = nagyon kedvező ajánlati.');
  mc(10, 'Melyik az árcsökkentés kockázata?', ['A rossz minőség látszata', 'A nyereség azonnali növekedése', 'A márkahűség erősödése', 'A kereslet rugalmatlanná válása'], 'Továbbá: ingatag részesedés, szűkös tartalék, árháború.');
  mc(10, 'EDLP:', ['Tartósan alacsony ár', 'Dinamikus árazás', 'Lefölöző ár', 'Veszteségvezető ár'], 'Everyday low price – az értékelvű árazás része.');
  mc(10, 'Mi az árkialakítás lépéseinek helyes sorrendje?', ['Árcélok → árstratégia → árképzési módszer → végső árak', 'Árstratégia → árcélok → végső árak → módszer', 'Módszer → árcélok → árstratégia → végső árak', 'Végső árak → módszer → árstratégia → árcélok'], 'Belső és külső tényezők → árpolitika, árcélok → stratégia → módszer → áralkalmazás.');
  mc(10, 'Melyik az árérzékenységet CSÖKKENTŐ tényező?', ['Az ár egy részét más fizeti', 'Sok helyettesítő termék', 'A kiadás nagy a jövedelemhez képest', 'Homogén termék'], 'Továbbá: kevés helyettesítő, elenyésző kiadás, egyedibb termék.');

  // ---------- 11. Csatorna ----------
  tf(11, 'Az értékesítés viszonylag rugalmatlan, stratégiai döntés.', true, 'Szemben az árral, ami rugalmas.');
  tf(11, 'Az ügynökök megvásárolják a termék tulajdonjogát.', false, 'Az ügynökök, brókerek nem szereznek tulajdonjogot; a nagy- és kiskereskedők igen.');
  tf(11, 'A zéró szintű csatorna közvetlen értékesítés, pl. saját márkabolt.', true, 'Nincs közvetítő.');
  tf(11, 'A nagykereskedő csökkenti a tranzakciók számát.', true, 'És egyenletesebbé teszi a keresletet.');
  tf(11, 'A diasor szerint a szupermarket alapterülete 5000–15 000 m².', false, 'Ez a hipermarket. Szupermarket: 400–2500 m².');
  tf(11, 'Az intenzív értékesítés célja a minél nagyobb piaci részesedés.', true, 'Számos, nem szakosodott üzlet, alacsony egységárú termékek.');
  tf(11, 'Az exkluzív értékesítésre gyors készletforgás jellemző.', false, 'Alacsony a készletforgás sebessége, magas az ár és a profit.');
  tf(11, 'A vertikális csatornadöntés az eladási pontok sűrűségéről szól.', false, 'Az a horizontális (intenzitás). A vertikális a közvetítők, szintek számáról.');
  tf(11, 'A franchise rendszer a szolgáltatások csatornáinál a minőségkontroll miatt fontos.', true, 'Hálózatellenőrzés, kapacitásmenedzsment.');
  tf(11, 'A raktározás a közvetítők funkciói közül a térbeli eltérést hidalja át.', false, 'Az időbeli eltérést.');
  mc(11, 'Különlegességi termék szaküzletben – a diasor táblázata szerint:', ['Exkluzív elosztás', 'Intenzív elosztás', 'Szelektív elosztás', 'Kétszintű csatorna'], 'Specialty goods + szaküzlet = exkluzív.');
  mc(11, 'Melyik a bolt nélküli kiskereskedelem formája?', ['Automaták', 'Diszkontáruház', 'Outlet center', 'Szakdiszkont'], 'Bolt nélküli: automaták, MLM, direkt marketing, mobil kereskedők, beszerzési szolgálat.');
  mc(11, 'Kétszintű csatorna:', ['Nagy- és kiskereskedő a termelő és a fogyasztó között', 'Saját márkabolt', 'A gyártótól vásároló kiskereskedő', 'Ügynök, nagyker és kisker'], 'Két közvetítő.');
  mc(11, 'Melyik a kereskedelmi marketingmix piacbefolyásolási eleme?', ['Bolti atmoszféra', 'Kategóriamenedzsment', 'Árfigyelés', 'Árufeltöltés'], 'Kirakat, atmoszféra, áruelhelyezés, POS, reklám, eladók.');
  mc(11, 'Kisbolt alapterülete a diasor szerint:', ['400 m² alatt', '400–2500 m²', '5000–15 000 m²', '50–70 ezer m²'], 'Első szempont a közelség.');
  mc(11, 'Mit jelent az s-kereskedelem?', ['Közösségi média kereskedelem', 'Mobil kereskedelem', 'Szupermarket-kereskedelem', 'Szolgáltatáskereskedelem'], 'Social commerce.');

  // ---------- 12. Marketingkommunikáció ----------
  tf(12, 'A marketingkommunikáció célja tájékoztatni, meggyőzni, emlékeztetni.', true, 'A márka „hangja”.');
  tf(12, 'A médiakonvergencia azt jelenti, hogy a korábban elkülönült hirdetési felületek egymás közvetlen versenytársaivá váltak.', true, 'A mai kommunikációs környezet jellemzője.');
  tf(12, 'A médium az a kódolási mód, formátum, amelyben az üzenet megjelenik.', false, 'Ez a kommunikációs eszköz. A médium a csatorna, ami az üzenettől függetlenül is létezik.');
  tf(12, 'A reklám nem személyes, fizetett, azonosítható forrásból származó kommunikáció.', true, 'Fazekas–Harsányi definíciója alapján.');
  tf(12, 'Az értékesítésösztönzés hosszú távon ható ösztönző.', false, 'Rövid távon ható ösztönző, vásárlásra késztet.');
  tf(12, 'A direkt marketingben a vállalat választ vár a fogyasztótól.', true, 'Közvetlen kommunikáció.');
  tf(12, 'A versenyparitásos büdzsémódszer a forgalom bizonyos százalékában határozza meg a költségkeretet.', false, 'Az a forgalomarányos. A versenyparitásos a versenytársakhoz igazodik.');
  tf(12, 'Az eredményesség a kitűzött célok megvalósulásának mértéke, könnyen számszerűsíthető.', true, 'A hatékonyság az összes benyomás, közvetett hatás.');
  tf(12, 'A reklám három kényszere: megkülönböztetés, ígéret, dicsekvés.', true, 'Sas István szerint.');
  tf(12, 'A morális appeal praktikus, hasznos termékjellemzőket, tényeket ad át.', false, 'Ez a racionális appeal. A morális erkölcsi elvekre, lelkiismeretre hat.');
  mc(12, 'Melyik büdzsémódszer: célok → feladatok → a feladatok költségei?', ['Cél-feladat módszer', 'Lehetőségarányos módszer', 'Forgalomarányos módszer', 'Versenyparitásos módszer'], 'Pl. piacrészesedési célokból indul.');
  mc(12, 'A vásárlás utáni bizonytalanság csökkentése melyik kommunikációs cél?', ['Megerősítés', 'Tájékoztatás', 'Meggyőzés', 'Emlékeztetés'], 'Tájékoztatás: ismertség; meggyőzés: preferencia; emlékeztetés: ismételt vásárlás.');
  mc(12, 'A kampánytervezés hat kérdése közül melyik a „MIT?”', ['Az üzenet megalkotása', 'A célközönség meghatározása', 'A költségkeret', 'A médiafelületek kiválasztása'], 'Kinek, milyen céllal, mennyi pénzből, mit, hol, milyen eredménnyel.');
  mc(12, 'Melyik a kommunikációs folyamatmodell eleme a kibocsátó és a befogadó között?', ['Kódolás – üzenet/médium – dekódolás', 'Szegmentálás – célzás – pozicionálás', 'Stimulus – organizmus – reakció', 'Brief – debrief – ajánlat'], 'Közben zaj; visszafelé válasz és visszacsatolás.');
  mc(12, 'Mi az integrált marketingkommunikáció lényege?', ['Az eszközök időben és térben összehangolt rendszere', 'Csak online eszközök használata', 'Minden eszköz külön kampányban', 'A reklám elhagyása'], 'Kombinálni, szinergikusan összekapcsolni, egyértelműen kommunikálni.');
  mc(12, 'Mi jellemzi a pre-tesztet?', ['A kampány előtti vizsgálat', 'A kampány alatti mérés', 'A kampány utáni vizsgálat', 'A költségkeret ellenőrzése'], 'Pre-teszt, kampány alatti vizsgálat, poszt-teszt.');

  // ---------- 13. Online, DM, SP ----------
  tf(13, 'A web 2.0 alapja a felhasználók által előállított tartalom (UGC).', true, 'Közösségi hálózatok, tartalommegosztás.');
  tf(13, 'A PESO a POE-t a megosztott (shared) médiával egészíti ki.', true, 'Paid, Earned, Shared, Owned.');
  tf(13, 'A szájreklám a fizetett média része.', false, 'A szerzett (earned) médiáé.');
  tf(13, 'A display hirdetés a második legjelentősebb online hirdetési típus a keresési hirdetés után.', false, 'Fordítva: a display a legnagyobb forgalmú, a search a második.');
  tf(13, 'A SEO a természetes (organikus) találatok közötti helyezés javítását célozza.', true, '„Nem technológia, inkább módszer.”');
  tf(13, 'Az opt-in lista csak az előzetesen hozzájárulók címét tartalmazhatja.', true, 'E-mail marketing szabálya.');
  tf(13, 'A vírusmarketingben a cég fizet a felhasználóknak a továbbküldésért.', false, 'Az emberek önszántukból osztják meg; alapja a BUZZ.');
  tf(13, 'A mobilmarketing előnye, hogy a felhasználó helyzete bemérhető.', true, 'Geotargeting.');
  tf(13, 'Az értékesítésösztönzés különösen ott sikeres, ahol magas a márkahűség.', false, 'Ahol alacsony a márkahűség.');
  tf(13, 'Az OTT tartalmakra az internetszolgáltató nincs hatással.', true, 'Szélessávú kapcsolaton közvetített, műsorszolgáltatótól érkező tartalom.');
  mc(13, 'Tartalommarketing, videók, podcast, webináriumok – a PESO melyik eleme?', ['Saját (owned)', 'Fizetett (paid)', 'Szerzett (earned)', 'Megosztott (shared)'], 'Saját média.');
  mc(13, 'Melyik a közösségimédia-zóna?', ['Social entertainment', 'Social auction', 'Social search', 'Social banking'], 'Social community, publishing, commerce, entertainment.');
  mc(13, 'Mi a PPC?', ['Kattintás alapú fizetés', 'Megjelenés alapú fizetés', 'Konverzió alapú fizetés', 'Fix havidíjas fizetés'], 'Pay per click – a display alapmodellje.');
  mc(13, 'Mivel él az értékesítésösztönzés a reklámmal szemben?', ['Pszichológiai késztetéssel, azonnali anyagi előnnyel', 'Hosszú távú imázsépítéssel', 'Racionális érveléssel', 'Ingyenes sajtómegjelenéssel'], 'Nem okot ad, hanem késztet.');
  mc(13, 'Mit jelent a digitális társadalmi szerződés?', ['Felhasználó, platform és hirdető közti adat–tartalom–pénz csere', 'A GDPR előírásai', 'A platformok és az állam közti megállapodás', 'Az influencerek szerződése a márkákkal'], 'Young (2018) háromszöge.');
  mc(13, 'Melyik a direkt marketing szabályozási környezete a diasor szerint?', ['GDPR', 'Reklámtörvény kizárólag', 'Versenytörvény', 'ÁFA-törvény'], 'Adatvezérelt, mérhető megoldások – GDPR.');

  // ---------- 14. Tartalommarketing, PR, esemény, személyes ----------
  tf(14, 'A tartalommarketing nem eszköz, hanem szemlélet.', true, 'A diasor kiemeli.');
  tf(14, 'A MOFU szakasz célja a problématudat ébresztése.', false, 'Az a TOFU. MOFU: mérlegelés, bizalomépítés.');
  tf(14, 'A natív hirdetés (advertorial) szerkesztőségben létrehozott rejtett márkaüzenet.', true, 'A tartalommarketing egyik formája.');
  tf(14, 'A content mapping célja a tartalmi hiányosságok (content gaps) megtalálása.', true, 'A customer journey minden szakaszához tartalmat rendel.');
  tf(14, 'A nanoinfluencernek a legnagyobb az elérése.', false, 'A legkisebb az elérése, de a legjobb az elkötelezettsége (<1000 követő).');
  tf(14, 'A niche influencer kategória a követőszámtól független.', true, 'Szűk témakör.');
  tf(14, 'A publicitásnál a cég fizet a megjelenésért, ezért ő kontrollálja az üzenetet.', false, 'A publicitás ingyenes (earned), a szerkesztőség dönt. A PR-reklám fizetett.');
  tf(14, 'Az employer branding a belső PR eszköze.', true, 'Munkáltatói márkaépítés.');
  tf(14, 'A PR feladata, hogy a corporate identity és a corporate image minél közelebb kerüljön egymáshoz.', true, 'Identity: ahogy a cég mutatja magát; image: ahogy a külvilág látja.');
  tf(14, 'A személyes értékesítés olcsó, de kevéssé rugalmas.', false, 'Drága, de hatékony és rugalmas; push stratégiához illik.');
  tf(14, 'Az esemény utómunkáinak része a lead nurturing.', true, 'Elégedettségi kérdőív, a leadek átadása az értékesítésnek.');
  mc(14, 'Esettanulmányok, webináriumok, összehasonlító útmutatók – melyik tölcsérszakasz?', ['MOFU', 'TOFU', 'BOFU', 'Utóértékesítés'], 'Mérlegelés, bizalomépítés.');
  mc(14, 'Mikroinfluencer követőszáma:', ['1000 – 100 000', '1000 alatt', '100 000 – 1 millió', '1 millió felett'], 'Specifikus közönség, nagy elkötelezettség.');
  mc(14, 'Melyik a PR speciális területe?', ['Kríziskommunikáció', 'Programmatic hirdetés', 'Kategóriamenedzsment', 'Space management'], 'CSR, ügyhöz kapcsolt marketing, szponzoráció, kríziskommunikáció.');
  mc(14, 'Mi a tartalommarketing tervezésének 0. lépése?', ['SMART célok meghatározása', 'Tartalomaudit', 'Buyer persona', 'Tartalomnaptár'], '0. célok, 1. audit, 2. piacfelmérés, 3. persona, 4. koncepció, 5. elérési pontok, 6. mérés, 7. naptár, 8. gyártás, terjesztés.');
  mc(14, 'Ki irányít és dönt váratlan helyzetben egy rendezvényen?', ['A főszervező', 'A catering vezetője', 'A hostess', 'A sajtófelelős'], 'A lebonyolításnál fontos a főszervező kinevezése.');
  mc(14, 'Területi képviselők, vevőmenedzserek, eladómérnökök – milyen értékesítők?', ['Külső értékesítők', 'Belső értékesítők', 'Független vállalkozó eladók', 'MLM-tagok'], 'Az eladási területen dolgoznak.');

  // ---------- 15. Számítások 1–4 ----------
  tf(15, 'A piaclefedettség a piacvolumen és a piacpotenciál hányadosa.', true, 'Penetráció = volumen / potenciál.');
  tf(15, 'A piacrészesedés a saját eladás és a piacpotenciál hányadosa.', false, 'A saját eladás és a piacVOLUMEN hányadosa.');
  tf(15, 'A piaci minimum az az eladási szint, ami marketing nélkül is létezik.', true, 'Keresletélénkítő marketingtevékenység nélkül.');
  tf(15, 'A koncentrációs rátát jellemzően a 4 legnagyobb szereplő részesedéséből számoljuk.', true, '60% felett a verseny nagymértékben akadályozott.');
  tf(15, 'A Herfindahl-index csak a 4 legnagyobb szereplő részesedésének négyzetösszege.', false, 'Az összes szereplőé; 1800 felett nagyon koncentrált.');
  tf(15, 'Ha a CRR = 80%, az átlagos vevőélettartam 5 periódus.', true, '1 / (1 − 0,8) = 5.');
  tf(15, 'Súlyozott pontrendszerben az ár pontja: saját ár / legalacsonyabb ár.', false, 'Fordítva: legalacsonyabb ár / saját ár, így a legolcsóbb kap 1-et.');
  tf(15, 'Költségelemzéses módszernél a korrigált ár alapján döntünk, nem az ajánlati ár alapján.', true, 'Ajánlati ár × (1 + a költségráták összege).');
  mc(15, 'Piacpotenciál 400 M Ft, piacvolumen 300 M Ft, saját eladás 60 M Ft. Mekkora a piacrészesedés?', ['20%', '15%', '75%', '25%'], '60 / 300 = 20%. (A piaclefedettség 300/400 = 75%.)');
  mc(15, 'Két szereplő 60% és 40% részesedéssel. Mennyi a Herfindahl-index?', ['5200', '10 000', '2400', '100'], '60² + 40² = 3600 + 1600 = 5200.');
  mc(15, '2000 eredeti vevőből 1500 vásárol újra, a periódus 2 év. Mennyi az ACL években?', ['8 év', '4 év', '6 év', '1,5 év'], 'CRR = 0,75; ACL = 1/0,25 = 4 periódus × 2 év = 8 év.');
  mc(15, 'Melyik a hagyományos beszállítóértékelési módszer?', ['Súlyozott pontrendszer', 'Költségarányú módszer', 'Tulajdonlás teljes költsége', 'Fedezetszámítás'], 'Hagyományos: kategorikus és súlyozott pontrendszer; költségalapú: költségarányú, TCO.');
  mc(15, 'Ajánlati ár 100 Ft, minőség/költség 3%, szállítás/költség −1%, szolgáltatás/költség 2%. Korrigált ár?', ['104 Ft', '106 Ft', '102 Ft', '96 Ft'], '100 × (1 + 0,03 − 0,01 + 0,02) = 104 Ft.');
  mc(15, 'A Merkúr-feladat határai szerint hova kerül egy 78%-os beszállító?', ['Elfogadható', 'Kitűnő', 'Nem kerülhet fel', 'Feltételesen kitűnő'], '85% felett kitűnő, 70–85% elfogadható, 69% alatt nem kerül fel. (A diasor megoldásában itt hiba van!)');

  // ---------- 16. Számítások 5–8 ----------
  tf(16, 'A vizsgán a BCG-mátrixnál számolni is kell.', false, 'Csak értelmezni vagy ábrázolni kell.');
  tf(16, 'Ha mi vagyunk a piacvezetők, a relatív részesedés = saját / második legnagyobb.', true, 'Ezért lehet 1-nél nagyobb.');
  tf(16, 'A fedezeti százalék: (ár − átlagos változó költség) / ár.', true, 'PM = (P − AVC) / P.');
  tf(16, 'A fedezet = P × Q × PM, ami egyenlő (P − AVC) × Q-val.', true, 'Algebrailag azonos.');
  tf(16, 'A fedezeti pontot lefelé kerekítjük.', false, 'Mindig felfelé (111,1 → 112 db).');
  tf(16, 'Költség + nyereség módszernél: ár = egységköltség / (1 − nyereségarány).', true, 'A nyereség az ár %-ában értendő.');
  tf(16, 'A kiskereskedő a bruttó nagykereskedelmi áron szerez be.', false, 'Nettó áron: nettó kisker beszerzési ár = nettó nagyker eladási ár.');
  tf(16, 'A fedezeti pont csökkenthető az ár növelésével.', true, 'Vagy a fix, illetve változó költségek csökkentésével.');
  mc(16, 'VC = 300 Ft, FC = 200 000 Ft, Q = 1000 db, nyereség az ár 20%-a. Mennyi az ár?', ['625 Ft', '600 Ft', '500 Ft', '520 Ft'], 'Egységköltség = 300 + 200 = 500 Ft; ár = 500 / 0,8 = 625 Ft.');
  mc(16, 'FC = 90 000 Ft, ár = 400 Ft, VC = 250 Ft. Fedezeti mennyiség?', ['600 db', '225 db', '360 db', '150 db'], '90 000 / (400 − 250) = 600 db.');
  mc(16, 'P = 50 Ft, AVC = 30 Ft. Fedezeti százalék?', ['40%', '60%', '20%', '66,7%'], '(50 − 30) / 50 = 0,4.');
  mc(16, 'Termelői ár 100 Ft, nagyker árrés 20%, kisker árrés 30 Ft, ÁFA 27%. Fogyasztói ár?', ['190,5 Ft', '150 Ft', '177,8 Ft', '203,2 Ft'], 'Nagyker nettó 120; kisker nettó 150; × 1,27 = 190,5 Ft.');
  mc(16, 'Tervezett megtérülés: egységköltség 800 Ft, megtérülés 10%, tőke 2 M Ft, értékesítés 1000 db. Ár?', ['1000 Ft', '880 Ft', '900 Ft', '820 Ft'], '800 + 0,1 × 2 000 000 / 1000 = 800 + 200 = 1000 Ft.');
  mc(16, 'Saját árbevétel 300, a legnagyobb versenytárs 600 (mi nem vagyunk vezetők). Relatív piaci részesedés?', ['0,5', '2', '0,33', '1,5'], '300 / 600 = 0,5 → alacsony relatív részesedés (bal–jobb határ: 1).');

  window.QUESTIONS = Q;
})();
