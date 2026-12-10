// Számolásgyakorló: véletlen számokkal generált feladatok a 8 vizsgatípusból.
(function () {
  const R = (a, b, step = 1) => a + step * Math.floor(Math.random() * (Math.floor((b - a) / step) + 1));
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = arr => arr.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const f = (x, d = 2) => Number(x).toLocaleString('hu-HU', { maximumFractionDigits: d, minimumFractionDigits: 0 });
  const pct = (x, d = 2) => f(x * 100, d) + '%';

  const T = {};

  T.share = {
    name: 'Piacrészesedés, piaclefedettség',
    gen() {
      const brands = shuffle(['Alfa', 'Béta', 'Gamma', 'Delta', 'Omega', 'Szigma', 'Kappa']).slice(0, R(4, 6));
      const sales = brands.map(() => R(5, 60, 5));
      const vol = sales.reduce((a, b) => a + b, 0);
      const pot = Math.ceil(vol / (R(40, 85) / 100) / 10) * 10;
      const ask = pick(brands.map((b, i) => i));
      return {
        text: `Egy piacon a piacpotenciál <b>${f(pot)} millió Ft</b>. A szereplők eladásai: ${brands.map((b, i) => `${b} – ${sales[i]} millió Ft`).join('; ')}.<br>Mekkora a piacvolumen, a piaclefedettség, és mekkora a(z) <b>${brands[ask]}</b> piacrészesedése?`,
        fields: [
          { label: 'Piacvolumen', unit: 'M Ft', ans: vol },
          { label: 'Piaclefedettség', unit: '%', ans: vol / pot * 100 },
          { label: `${brands[ask]} piacrészesedése`, unit: '%', ans: sales[ask] / vol * 100 }
        ],
        sol: `Piacvolumen = az eladások összege = ${sales.join(' + ')} = <b>${f(vol)} M Ft</b><br>
Piaclefedettség = piacvolumen / piacpotenciál = ${f(vol)} / ${f(pot)} = <b>${pct(vol / pot)}</b><br>
Piacrészesedés (${brands[ask]}) = saját eladás / piacvolumen = ${sales[ask]} / ${f(vol)} = <b>${pct(sales[ask] / vol)}</b><br>
<i>Szöveges válasz:</i> a piac ${pct(vol / pot, 1)}-a van kihasználva; a(z) ${brands[ask]} részesedése ${pct(sales[ask] / vol, 1)}.`
      };
    }
  };

  T.hhi = {
    name: 'Koncentrációs ráta, Herfindahl-index',
    gen() {
      const names = shuffle(['Alfa', 'Béta', 'Gamma', 'Delta', 'Epszilon', 'Zéta', 'Éta']).slice(0, R(5, 7));
      const units = names.map((n, i) => R(5, 120 - i * 12, 1)).sort((a, b) => b - a);
      const tot = units.reduce((a, b) => a + b, 0);
      const sh = units.map(u => u / tot * 100);
      const cr4 = sh.slice(0, 4).reduce((a, b) => a + b, 0);
      const h = sh.reduce((a, b) => a + b * b, 0);
      return {
        text: `Egy piacon az egységek (üzletek) száma: ${names.map((n, i) => `${n} – ${units[i]}`).join('; ')} (összesen ${tot}).<br>Számítsa ki a 4 szereplős koncentrációs rátát és a Herfindahl-indexet, és értelmezze!`,
        fields: [
          { label: 'Koncentrációs ráta (CR4)', unit: '%', ans: cr4, tol: 0.15 },
          { label: 'Herfindahl-index', unit: '', ans: h, tol: 0.01 }
        ],
        sol: `Részesedések: ${names.map((n, i) => `${n} ${f(sh[i])}%`).join(', ')}<br>
CR4 = ${sh.slice(0, 4).map(x => f(x)).join(' + ')} = <b>${f(cr4)}%</b> → ${cr4 > 60 ? 'több mint 60%, a verseny nagymértékben akadályozott' : '60% alatt, nem erősen akadályozott'}<br>
HHI = a részesedések négyzetösszege = ${sh.map(x => f(x) + '²').join(' + ')} ≈ <b>${f(h, 0)}</b> → ${h > 1800 ? '1800 felett: nagyon koncentrált piac' : '1800 alatt: nem „nagyon koncentrált”'}<br>
<i>(Kerekítés miatt ±1% eltérés elfogadott.)</i>`
      };
    }
  };

  T.crr = {
    name: 'Vevőmegtartási ráta, vevőélettartam',
    gen() {
      const per = pick([1, 2, 3, 4, 5]);
      const firms = shuffle(['Mercedes', 'BMW', 'Volkswagen', 'Toyota', 'Škoda']).slice(0, 3).map(n => {
        const orig = R(10, 60) * 100;
        const rate = pick([0.6, 0.65, 0.7, 0.75, 0.8, 0.84, 0.875, 0.9, 0.95]);
        return { n, orig, kept: Math.round(orig * rate), rate };
      });
      const ask = pick(firms);
      const c = ask.kept / ask.orig, acl = 1 / (1 - c);
      const best = firms.slice().sort((a, b) => b.kept / b.orig - a.kept / a.orig)[0];
      return {
        text: `Újravásárló vevők: ${firms.map(x => `${x.n}: ${x.orig} eredeti vevőből ${x.kept} vásárol újra`).join('; ')}. Két vásárlás között <b>${per} év</b> telik el.<br>Számítsa ki a(z) <b>${ask.n}</b> CRR-jét és átlagos vevőélettartamát (periódusban és évben)! Melyik gyártóé a legjobb CRR?`,
        fields: [
          { label: `CRR (${ask.n})`, unit: '%', ans: c * 100 },
          { label: 'ACL', unit: 'periódus', ans: acl },
          { label: 'ACL', unit: 'év', ans: acl * per }
        ],
        sol: `CRR = megtartott / eredeti = ${ask.kept} / ${ask.orig} = <b>${pct(c)}</b><br>
ACL = 1 / (1 − CRR) = 1 / (1 − ${f(c, 4)}) = <b>${f(acl)} periódus</b><br>
1 periódus = ${per} év → ACL = ${f(acl)} × ${per} = <b>${f(acl * per)} év</b><br>
A többiek CRR-je: ${firms.map(x => `${x.n} ${pct(x.kept / x.orig)}`).join(', ')} → <b>a legjobb a(z) ${best.n}</b>.`
      };
    }
  };

  T.supplier = {
    name: 'Beszállítóértékelés (súlyozott pontrendszer)',
    gen() {
      const w = pick([[50, 30, 20], [40, 40, 20], [50, 20, 30], [40, 30, 30]]);
      const S = ['A', 'B', 'C'].map(n => ({ n, q: R(70, 98) / 100, d: R(70, 100) / 100, p: R(30, 70) }));
      const minP = Math.min(...S.map(s => s.p));
      S.forEach(s => { s.score = (w[0] * s.q + w[1] * s.d + w[2] * minP / s.p) / 100; });
      const cat = x => x > 0.85 ? 'kitűnő' : x >= 0.70 ? 'elfogadható' : 'nem kerülhet fel';
      const ask = pick(S);
      return {
        text: `Súlyok: minőség ${w[0]}%, szállítási pontosság ${w[1]}%, ár ${w[2]}%. Határok: 85% felett kitűnő, 70–85% elfogadható, alatta nem kerülhet a listára.<br>
<table class="mini"><tr><th></th><th>Hibátlan arány</th><th>Pontos szállítás</th><th>Egységár ($)</th></tr>${S.map(s => `<tr><td>${s.n}</td><td>${pct(s.q, 0)}</td><td>${pct(s.d, 0)}</td><td>${s.p}</td></tr>`).join('')}</table>
Mekkora a(z) <b>${ask.n}</b> beszállító összpontszáma?`,
        fields: [{ label: `${ask.n} teljesítménye`, unit: '%', ans: ask.score * 100 }],
        sol: S.map(s => `${s.n}: ${w[0] / 100}·${f(s.q)} + ${w[1] / 100}·${f(s.d)} + ${w[2] / 100}·${minP}/${s.p} = <b>${pct(s.score, 1)}</b> → ${cat(s.score)}`).join('<br>') +
          `<br><i>Ár pontja = legalacsonyabb ár / saját ár.</i>`
      };
    }
  };

  T.costratio = {
    name: 'Beszállítóértékelés (költségelemzés)',
    gen() {
      const S = shuffle(['Fakopáncs Bt.', 'Cinege Bt.', 'Harkály Kft.', 'Rigó Zrt.']).slice(0, 3).map(n => ({
        n, p: R(60, 80), q: R(0, 6), d: R(-2, 5), s: R(0, 30) / 10
      }));
      S.forEach(x => { x.adj = x.p * (1 + (x.q + x.d + x.s) / 100); });
      const best = S.slice().sort((a, b) => a.adj - b.adj)[0];
      const ask = pick(S);
      return {
        text: `<table class="mini"><tr><th></th><th>Ajánlati ár (Ft/kg)</th><th>Minőség/költség</th><th>Szállítás/költség</th><th>Szolgáltatás/költség</th></tr>${S.map(x => `<tr><td>${x.n}</td><td>${x.p}</td><td>${x.q}%</td><td>${x.d}%</td><td>${f(x.s, 1)}%</td></tr>`).join('')}</table>
Mekkora a(z) <b>${ask.n}</b> korrigált ára? Kivel kötnek szerződést?`,
        fields: [{ label: `${ask.n} korrigált ára`, unit: 'Ft', ans: ask.adj }],
        sol: S.map(x => `${x.n}: ${x.p} × (1 + ${x.q}% + ${x.d}% + ${f(x.s, 1)}%) = <b>${f(x.adj)} Ft</b>`).join('<br>') +
          `<br>A legalacsonyabb korrigált ár: <b>${best.n}</b> → vele kötnek szerződést.`
      };
    }
  };

  T.margin = {
    name: 'Fedezeti százalék és fedezet',
    gen() {
      const A = { n: 'Szeletes csokoládé', p: R(30, 60), q: R(100, 300) * 1000 };
      const B = { n: 'Retró nyalóka', p: R(30, 60), q: R(100, 300) * 1000 };
      [A, B].forEach(x => { x.v = Math.round(x.p * R(45, 75) / 100); x.pm = (x.p - x.v) / x.p; x.fed = (x.p - x.v) * x.q; });
      const win = A.fed >= B.fed ? A : B;
      return {
        text: `<table class="mini"><tr><th></th><th>${A.n}</th><th>${B.n}</th></tr><tr><td>Ár</td><td>${A.p} Ft</td><td>${B.p} Ft</td></tr><tr><td>Átlagos változó költség</td><td>${A.v} Ft</td><td>${B.v} Ft</td></tr><tr><td>Kereslet</td><td>${f(A.q)} db</td><td>${f(B.q)} db</td></tr></table>Melyik terméket gyártsák?`,
        fields: [
          { label: `PM (${A.n})`, unit: '%', ans: A.pm * 100 },
          { label: `PM (${B.n})`, unit: '%', ans: B.pm * 100 },
          { label: `Fedezet (${A.n})`, unit: 'Ft', ans: A.fed, tol: 0.01 },
          { label: `Fedezet (${B.n})`, unit: 'Ft', ans: B.fed, tol: 0.01 }
        ],
        sol: [A, B].map(x => `PM (${x.n}) = (${x.p} − ${x.v}) / ${x.p} = <b>${pct(x.pm)}</b>; fedezet = ${x.p} × ${f(x.q)} × ${f(x.pm, 4)} = <b>${f(x.fed, 0)} Ft</b>`).join('<br>') +
          `<br>A nagyobb fedezet miatt a(z) <b>${win.n}</b> gyártása javasolt.`
      };
    }
  };

  T.pricing = {
    name: 'Árképzés, fedezeti pont',
    gen() {
      const vc = R(200, 900, 50), q = R(5, 20) * 100, fc = R(5, 40) * 10000, np = R(5, 25), roi = R(4, 15), cap = R(5, 30) * 100000;
      const uc = vc + fc / q, p1 = uc / (1 - np / 100), p2 = uc + roi / 100 * cap / q;
      const be1 = Math.ceil(fc / (p1 - vc) - 1e-9), be2 = Math.ceil(fc / (p2 - vc) - 1e-9);
      return {
        text: `VC = <b>${f(vc)} Ft/db</b>, FC = <b>${f(fc)} Ft</b>, várható értékesítés <b>${f(q)} db</b>, elérni kívánt nyereség az ár <b>${np}%</b>-a, tervezett éves megtérülés <b>${roi}%</b>, befektetett tőke <b>${f(cap)} Ft</b>.<br>a) Mekkora az ár a két módszerrel? b) Hol van a fedezeti pont? c) Hogyan csökkenthető?`,
        fields: [
          { label: 'Egységköltség', unit: 'Ft/db', ans: uc },
          { label: 'Ár (költség + nyereség)', unit: 'Ft', ans: p1 },
          { label: 'Ár (tervezett megtérülés)', unit: 'Ft', ans: p2 },
          { label: 'Fedezeti pont (ktg+nyereség ár mellett)', unit: 'db', ans: be1, tol: 0.01 }
        ],
        sol: `Egységköltség = ${f(vc)} + ${f(fc)} / ${f(q)} = <b>${f(uc)} Ft/db</b><br>
Ár (ktg+nyereség) = ${f(uc)} / (1 − ${np / 100}) = <b>${f(p1)} Ft</b><br>
Ár (megtérülés) = ${f(uc)} + ${roi / 100} × ${f(cap)} / ${f(q)} = <b>${f(p2)} Ft</b><br>
Fedezeti pont = FC / (ár − VC): ${f(fc)} / (${f(p1)} − ${f(vc)}) = ${f(fc / (p1 - vc))} → <b>${be1} db</b> (felfelé kerekítve); megtérülési árral: <b>${be2} db</b><br>
c) A fedezeti pont az ár növelésével vagy a fix/változó költségek csökkentésével csökkenthető.<br><i>(A dián kerekített árral számolnak, ezért ±1 db eltérés elfogadott.)</i>`
      };
    }
  };

  T.channel = {
    name: 'Árak a csatornában',
    gen() {
      const prod = R(100, 900, 10), wm = pick([10, 15, 20, 25, 30, 40]), rm = R(30, 250, 10), vat = pick([27, 27, 27, 18, 5]);
      const nw = prod * (1 + wm / 100), gw = nw * (1 + vat / 100), nr = nw + rm, cons = nr * (1 + vat / 100);
      return {
        text: `Termelői ár <b>${prod} Ft</b>, a nagykereskedő <b>${wm}%</b> árréssel dolgozik, a kiskereskedő egységenként <b>${rm} Ft</b> árrést kíván, ÁFA <b>${vat}%</b>.<br>Határozza meg a nagyker árrést, a nettó és bruttó nagyker eladási árat, a kisker árrést a kisker beszerzési ár %-ában és a fogyasztói árat!`,
        fields: [
          { label: 'Nagyker árrés', unit: 'Ft', ans: prod * wm / 100 },
          { label: 'Nettó nagyker eladási ár', unit: 'Ft', ans: nw },
          { label: 'Bruttó nagyker eladási ár', unit: 'Ft', ans: gw },
          { label: 'Kisker árrés a beszerzési ár %-ában', unit: '%', ans: rm / nw * 100 },
          { label: 'Fogyasztói ár', unit: 'Ft', ans: cons }
        ],
        sol: `Nettó termelői ár: ${prod} Ft<br>+ nagyker árrés (${wm}%): <b>${f(prod * wm / 100)} Ft</b><br>= nettó nagyker eladási ár: <b>${f(nw)} Ft</b><br>+ ÁFA (${vat}%): ${f(nw * vat / 100)} Ft → bruttó nagyker ár: <b>${f(gw)} Ft</b><br>
Nettó kisker beszerzési ár = ${f(nw)} Ft (nettó!)<br>+ kisker árrés: ${rm} Ft → nettó kisker eladási ár: <b>${f(nr)} Ft</b><br>+ ÁFA: ${f(nr * vat / 100)} Ft → <b>fogyasztói ár: ${f(cons)} Ft</b><br>
Kisker árrés % = ${rm} / ${f(nw)} = <b>${pct(rm / nw)}</b>`
      };
    }
  };

  T.bcg = {
    name: 'BCG-mátrix (értelmezés)',
    gen() {
      const names = shuffle(['Jutalomfalat', 'Konzerv', 'Száraz táp', 'Biotáp', 'Kutyavíz', 'Macskaalom']).slice(0, 4);
      const rows = names.map(n => {
        const own = R(10, 120) * 5, lead = Math.random() < 0.35;
        const rival = lead ? Math.round(own * R(40, 90) / 100) : Math.round(own * R(120, 300) / 100);
        const g = R(1, 25);
        const rel = own / rival;
        const cat = g >= 10 ? (rel >= 1 ? 'csillag' : 'kérdőjel') : (rel >= 1 ? 'fejős tehén' : 'döglött kutya');
        return { n, own, rival, lead, g, rel, cat };
      });
      const ask = pick(rows);
      const cats = ['csillag', 'kérdőjel', 'fejős tehén', 'döglött kutya'];
      return {
        text: `Határ: növekedés 10%, relatív részesedés 1.<br><table class="mini"><tr><th>SBU</th><th>Saját árbevétel</th><th>${'Legnagyobb versenytárs (ha mi vezetünk: a második)'}</th><th>Piaci növekedés</th></tr>${rows.map(r => `<tr><td>${r.n}</td><td>${r.own}</td><td>${r.rival}</td><td>${r.g}%</td></tr>`).join('')}</table>
Melyik BCG-kategóriába esik a(z) <b>${ask.n}</b>, és mi a javasolt stratégia? (Vizsgán csak értelmezni kell; itt a relatív részesedést is kiszámolhatod.)`,
        fields: [{ label: `Relatív részesedés (${ask.n})`, unit: '', ans: ask.rel }],
        choice: { label: 'Kategória', options: cats, ans: ask.cat },
        sol: rows.map(r => `${r.n}: ${r.own} / ${r.rival} = ${f(r.rel)}; növekedés ${r.g}% → <b>${r.cat}</b> (${{ 'csillag': 'megtartani', 'kérdőjel': 'építeni', 'fejős tehén': 'learatni', 'döglött kutya': 'kivonni' }[r.cat]})`).join('<br>')
      };
    }
  };

  window.CALC_TYPES = T;
})();
