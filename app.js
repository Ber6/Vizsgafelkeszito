(function () {
  'use strict';
  const S = window.SECTIONS, Q = window.QUESTIONS, CASES = window.CASES, CT = window.CALC_TYPES;
  const app = document.getElementById('app');
  const byId = Object.fromEntries(Q.map(q => [q.id, q]));

  // ---------- tárolás (csak a böngészőben) ----------
  const mem = {};
  const store = {
    get(k, d) { try { const v = localStorage.getItem('mv_' + k); return v ? JSON.parse(v) : (k in mem ? mem[k] : d); } catch (e) { return k in mem ? mem[k] : d; } },
    set(k, v) { mem[k] = v; try { localStorage.setItem('mv_' + k, JSON.stringify(v)); } catch (e) { } }
  };

  // ---------- segédek ----------
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const secTitle = id => (S.find(s => s.id === id) || {}).title || '';
  const md = t => (window.marked ? window.marked.parse(t) : '<pre>' + esc(t) + '</pre>');
  const parseNum = s => { if (s == null) return NaN; s = String(s).replace(/\s|%|Ft|db/gi, '').replace(',', '.'); return s === '' ? NaN : Number(s); };
  const okNum = (x, ans, tol) => !isNaN(x) && Math.abs(x - ans) <= Math.max((tol ?? 0.005) * Math.abs(ans), 0.051);
  const badge = r => !r ? '<span class="badge b-none">még nincs</span>' : `<span class="badge ${r.p >= 0.8 ? 'b-good' : r.p >= 0.6 ? 'b-mid' : 'b-bad'}">${Math.round(r.p * 100)}%</span>`;
  const words = t => (t.trim().match(/\S+/g) || []).length;

  function setNav() {
    const h = location.hash;
    document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', h.startsWith(a.getAttribute('href'))));
  }

  // ---------- hibanapló ----------
  function logResult(qid, ok) {
    const e = store.get('err', {});
    if (!ok) { e[qid] = { n: (e[qid]?.n || 0) + 1, last: Date.now() }; }
    else if (e[qid]) { e[qid].fixed = (e[qid].fixed || 0) + 1; if (e[qid].fixed >= 2) delete e[qid]; }
    store.set('err', e);
  }

  // ---------- nézetek ----------
  const views = {};

  views.home = () => {
    const res = store.get('res', {});
    const done = S.filter(s => res[s.id]).length;
    const errN = Object.keys(store.get('err', {})).length;
    app.innerHTML = `
<h1>Marketing vizsga – gyakorló</h1>
<p class="lead">PTE KTK, Pénzügy és számvitel BSc · félévzáró vizsga, 90 perc. Tanulj szakaszonként, válaszolj a visszakérdezésre, és a végén írj próbavizsgát.</p>
<div class="card">
  <h3 style="margin-top:0">A vizsga felépítése</h3>
  <table><tr><th>Feladat</th><th>Darab</th><th>Pont</th></tr>
  <tr><td>Kifejtős: hosszú szöveg (eset) + 4 kérdés</td><td>1</td><td>?</td></tr>
  <tr><td>Igaz/hamis</td><td>10</td><td>?</td></tr>
  <tr><td>Feleletválasztós</td><td>6</td><td>6 × 2</td></tr>
  <tr><td>Számolós</td><td>2</td><td>15 + 10</td></tr></table>
  <p class="muted" style="margin:0">A számolásoknál a teljes levezetés, a mutatók neve, a mértékegység és a szöveges válasz is kell. A „?” pontszámokat nem ismerjük.</p>
</div>
<h2>Hogyan használd?</h2>
<div class="grid">
  <a class="tile" href="#/tanulas"><b>1. Tanulás</b><small>16 szakasz, egyenként 10–15 perc olvasás, utána visszakérdezés. Haladás: ${done}/16.</small></a>
  <a class="tile" href="#/szamolas"><b>2. Számolás</b><small>Mind a 8 vizsgatípus, végtelen új feladat véletlen számokkal, levezetéssel.</small></a>
  <a class="tile" href="#/hibanaplo"><b>3. Hibanapló</b><small>Amit elrontasz, ide kerül; a „hibásak újra” gombbal ismételd. Most: ${errN} kérdés.</small></a>
  <a class="tile" href="#/kartyak"><b>4. Kártyák</b><small>Könnyen összekeverhető fogalompárok – gyors ismétléshez.</small></a>
  <a class="tile" href="#/probavizsga"><b>5. Próbavizsga</b><small>90 perc, a valódi formátumban: 10 I/H, 6 feleletválasztós, eset, 2 számolás.</small></a>
  <a class="tile" href="#/ismetlolap"><b>6. Ismétlőlap</b><small>Egy oldalon a csapdák, képletek és a saját hibáid – a vizsga reggelére.</small></a>
</div>
<h2>Tanulási tipp</h2>
<p>Egy szakasz: olvasd el (10–15 perc) → teszt → nézd át a hibák magyarázatát. Csak akkor menj tovább, ha legalább 80% lett. A tesztek a korábbi szakaszokból is visszakérdeznek, főleg abból, amit elrontottál. Jelöld minden válasznál, hogy <b>biztos</b> vagy <b>tipp</b> – a „biztos, de rossz” válaszok a legfontosabbak.</p>`;
  };

  views.learn = () => {
    const res = store.get('res', {});
    app.innerHTML = `<h1>Tanulás</h1><p class="lead">16 szakasz · kb. 3,5 óra olvasás, a tesztekkel együtt kb. 9 óra.</p>` +
      S.map(s => `<a class="sec-row" href="#/szakasz/${s.id}"><span class="num">${s.id}</span><span class="t">${esc(s.title)}</span><span class="meta">${s.min} perc · ${badge(res[s.id])}</span></a>`).join('') +
      `<p class="muted">Javasolt beosztás 4 napra: 1. nap 1–3 · 2. nap 4–9 · 3. nap 10–16 · 4. nap hibanapló, számolások, próbavizsga.</p>`;
  };

  views.section = (id) => {
    id = +id; const s = S.find(x => x.id === id); if (!s) return views.learn();
    const left = S.length - id;
    app.innerHTML = `<p class="muted">${id}. szakasz a 16-ból · még ${left} van hátra · kb. ${s.min} perc olvasás</p>
<div class="md">${md(s.md)}</div>
<div class="card row" style="justify-content:space-between">
  <span>Elolvastad? Jöhet a visszakérdezés.</span>
  <a class="btn" href="#/teszt/${id}">Teszt indítása</a>
</div>
<div class="row" style="justify-content:space-between">
  ${id > 1 ? `<a class="btn ghost small" href="#/szakasz/${id - 1}">← ${id - 1}. szakasz</a>` : '<span></span>'}
  ${id < S.length ? `<a class="btn ghost small" href="#/szakasz/${id + 1}">${id + 1}. szakasz →</a>` : '<a class="btn ghost small" href="#/probavizsga">Próbavizsga →</a>'}
</div>`;
    window.scrollTo(0, 0);
  };

  // ---------- kérdés-renderelés és javítás ----------
  function renderQ(q, i, opts = {}) {
    const src = opts.showSrc ? ` <span class="src">(${q.s}. ${esc(secTitle(q.s))})</span>` : '';
    let body;
    if (q.t === 'tf') {
      body = `<div class="tfrow">${['Igaz', 'Hamis'].map((l, k) => `<label class="opt" data-v="${k === 0}"><input type="radio" name="${q.uid}" value="${k === 0}">${l}</label>`).join('')}</div>`;
    } else {
      q.order = q.order || shuffle(q.o.map((t, k) => k));
      body = q.order.map((k, j) => `<label class="opt" data-v="${k}"><input type="radio" name="${q.uid}" value="${k}"><span><b>${'ABCD'[j]})</b> ${esc(q.o[k])}</span></label>`).join('');
    }
    return `<div class="q" id="${q.uid}"><div class="qt">${i + 1}. ${q.t === 'tf' ? '<span class="muted">Igaz vagy hamis?</span> ' : ''}${esc(q.q)}${src}</div>${body}
<div class="conf">Mennyire vagy biztos? <button data-c="biztos">biztos</button><button data-c="tipp">tipp</button></div><div class="fbx"></div></div>`;
  }
  function wireQs(root) {
    root.querySelectorAll('.q').forEach(qe => {
      qe.querySelectorAll('.opt').forEach(o => o.addEventListener('change', () => { qe.querySelectorAll('.opt').forEach(x => x.classList.toggle('sel', x.querySelector('input').checked)); }));
      qe.querySelectorAll('.conf button').forEach(b => b.addEventListener('click', () => { qe.querySelectorAll('.conf button').forEach(x => x.classList.toggle('on', x === b)); }));
    });
  }
  function gradeQs(root, qs) {
    let ok = 0;
    qs.forEach(q => {
      const qe = root.querySelector('#' + q.uid);
      const sel = qe.querySelector('input:checked');
      const conf = qe.querySelector('.conf button.on')?.dataset.c;
      const correctVal = q.t === 'tf' ? String(q.a) : '0';
      const good = sel && sel.value === correctVal;
      qe.querySelectorAll('input').forEach(x => x.disabled = true);
      qe.querySelectorAll('.opt').forEach(o => { if (o.dataset.v === correctVal) o.classList.add('right'); else if (o.querySelector('input').checked) o.classList.add('wrong'); });
      const fb = qe.querySelector('.fbx');
      const corrTxt = q.t === 'tf' ? (q.a ? 'Igaz' : 'Hamis') : q.o[0];
      const yours = !sel ? '<i>nem válaszoltál</i>' : q.t === 'tf' ? (sel.value === 'true' ? 'Igaz' : 'Hamis') : esc(q.o[+sel.value]);
      fb.innerHTML = good ? `<div class="fb ok">Helyes.${conf === 'tipp' ? ' (Tippeltél – nézd át még egyszer.)' : ''}</div>` :
        `<div class="fb no">${conf === 'biztos' ? '<div class="warnsure">⚠ Biztosra jelölted, mégis rossz – ezt jegyezd meg!</div>' : ''}<b class="h">Rossz.</b> A te válaszod: ${yours}<br><b>Helyes:</b> ${esc(corrTxt)}<br><b>Miért:</b> ${esc(q.e)}</div>`;
      if (good) ok++;
      logResult(q.id, good);
    });
    return ok;
  }

  views.test = (id) => {
    let qs, title, secId = null;
    const err = store.get('err', {});
    if (id === 'hibak') {
      qs = shuffle(Object.keys(err).map(k => byId[k]).filter(Boolean));
      title = 'Hibásak újra';
      if (!qs.length) { app.innerHTML = '<h1>Hibásak újra</h1><p>A hibanaplód üres. 🎉</p><a class="btn" href="#/tanulas">Tanulás</a>'; return; }
    } else {
      secId = +id;
      const own = shuffle(Q.filter(q => q.s === secId));
      const prevErr = shuffle(Q.filter(q => q.s < secId && err[q.id]));
      const prevRand = shuffle(Q.filter(q => q.s < secId && !err[q.id]));
      const recall = prevErr.slice(0, 3).concat(prevRand).slice(0, secId > 1 ? 4 : 0);
      qs = own.concat(recall);
      title = `${secId}. szakasz – ${secTitle(secId)}`;
    }
    qs = qs.map((q, i) => Object.assign({}, q, { uid: 'u' + i + q.id, order: null }));
    const cs = secId ? CASES.filter(c => c.secs.includes(secId)) : [];
    app.innerHTML = `<h1>Teszt</h1><p class="lead">${esc(title)} · ${qs.length} kérdés${secId && secId > 1 ? ' (a végén néhány visszakérdezés a korábbi szakaszokból)' : ''}</p>
<div id="qs">${qs.map((q, i) => renderQ(q, i, { showSrc: !secId || q.s !== secId })).join('')}</div>
<div class="card row" style="justify-content:space-between"><span class="muted">Ha kész vagy, kattints a javításra.</span><button class="btn" id="grade">Kész – javítás</button></div>
<div id="result"></div>`;
    const root = document.getElementById('qs');
    wireQs(root);
    document.getElementById('grade').onclick = () => {
      const ok = gradeQs(root, qs);
      const p = ok / qs.length;
      if (secId) { const r = store.get('res', {}); r[secId] = { p, ok, n: qs.length, d: Date.now() }; store.set('res', r); }
      document.getElementById('grade').disabled = true;
      document.getElementById('result').innerHTML = `<div class="card"><div class="score">${ok} / ${qs.length}</div>
<p>${p >= 0.8 ? 'Jó eredmény – mehetsz tovább.' : p >= 0.6 ? 'Közepes. Nézd át a rossz válaszok magyarázatát, és a hibákat ismételd a hibanaplóból.' : 'Ez még kevés. Olvasd el újra a szakaszt, főleg a rontott részeket, aztán próbáld újra.'}</p>
<div class="row">${secId ? `<a class="btn ghost" href="#/szakasz/${secId}">Vissza az anyaghoz</a><button class="btn ghost" onclick="location.reload()">Újra</button>` : ''}
${cs.length ? `<a class="btn ghost" href="#/eset/${cs[0].id}">Kifejtős gyakorlás: ${esc(cs[0].title)}</a>` : ''}
${secId && secId < S.length ? `<a class="btn" href="#/szakasz/${secId + 1}">Következő szakasz →</a>` : '<a class="btn" href="#/hibanaplo">Hibanapló</a>'}</div></div>`;
      window.scrollTo(0, 0);
    };
    window.scrollTo(0, 0);
  };

  // ---------- kifejtős eset ----------
  function caseHTML(c, prefix) {
    return `<h3>${esc(c.title)}</h3><div class="casetext">${esc(c.text)}</div>` +
      c.qs.map((q, i) => `<div class="q" id="${prefix}${i}"><div class="qt">${esc(q.q)}</div>
<textarea placeholder="Írd ide a válaszod (vizsgán 1–2 jól megfogalmazott mondat / felsorolás részkérdésenként)…"></textarea><div class="wc">0 szó</div><div class="fbx"></div></div>`).join('');
  }
  function wireCase(prefix, c) {
    c.qs.forEach((q, i) => { const el = document.getElementById(prefix + i); const ta = el.querySelector('textarea'); ta.addEventListener('input', () => { el.querySelector('.wc').textContent = words(ta.value) + ' szó'; }); });
  }
  function revealCase(prefix, c, onScore) {
    const scores = [];
    c.qs.forEach((q, i) => {
      const el = document.getElementById(prefix + i);
      const t = el.querySelector('textarea').value.toLowerCase();
      const hits = q.kw.filter(k => t.includes(k.toLowerCase()));
      el.querySelector('.fbx').innerHTML = `<div class="fb" style="background:#f0ede5"><b>Mintaválasz:</b> ${esc(q.model)}<br><b>Kulcsszavak:</b> ${q.kw.map(k => `<span class="kw ${hits.includes(k) ? 'hit' : 'miss'}">${esc(k)}</span>`).join('')}
<br><span class="muted">${hits.length}/${q.kw.length} kulcsszó szerepel a válaszodban. Értékeld magad:</span>
<div class="conf"><button data-s="1">teljes</button><button data-s="0.5">részleges</button><button data-s="0">hiányzik / rossz</button></div></div>`;
      el.querySelectorAll('.conf button').forEach(b => b.onclick = () => { el.querySelectorAll('.conf button').forEach(x => x.classList.toggle('on', x === b)); scores[i] = +b.dataset.s; onScore && onScore(scores); });
    });
  }

  views.case = (cid) => {
    const c = CASES.find(x => x.id === cid) || CASES[0];
    app.innerHTML = `<h1>Kifejtős gyakorlás</h1><p class="lead">Olvasd el az esetet, válaszolj a 4 kérdésre, aztán nézd meg a mintaválaszt. Más esetek: ${CASES.map(x => `<a href="#/eset/${x.id}">${esc(x.title.split(' – ')[0])}</a>`).join(' · ')}</p>${caseHTML(c, 'cq')}
<div class="card row" style="justify-content:space-between"><span class="muted">Tipp: használd a pontos fogalmakat, és kapcsold őket az eset konkrétumaihoz.</span><button class="btn" id="rev">Mintaválasz mutatása</button></div><div id="cres"></div>`;
    wireCase('cq', c);
    document.getElementById('rev').onclick = () => {
      revealCase('cq', c, sc => { const s = sc.filter(x => x != null); document.getElementById('cres').innerHTML = `<div class="card">Önértékelés: <b>${s.reduce((a, b) => a + b, 0)} / 4</b> részkérdés</div>`; });
      document.getElementById('rev').disabled = true;
    };
    window.scrollTo(0, 0);
  };

  // ---------- számolás ----------
  function calcHTML(task, prefix, pts) {
    return `<div class="q" id="${prefix}"><div class="qt">${esc(task.name)}${pts ? ` <span class="muted">(${pts} pont)</span>` : ''}</div><div>${task.p.text}</div>
<div style="margin-top:10px">${task.p.fields.map((fl, i) => `<div class="field" data-i="${i}"><span>${esc(fl.label)}</span><input class="num-in" inputmode="decimal" placeholder="pl. 52,5"><span class="u">${esc(fl.unit)}</span></div>`).join('')}
${task.p.choice ? `<div class="field"><span>${esc(task.p.choice.label)}</span><select class="num-in">${['–'].concat(task.p.choice.options).map(o => `<option>${o}</option>`).join('')}</select><span></span></div>` : ''}</div>
<p class="muted" style="font-size:14px">Vizsgán: írd le a képletet a mutató nevével, a behelyettesítést mértékegységgel, és válaszolj szövegesen is!</p><div class="fbx"></div></div>`;
  }
  function gradeCalc(task, prefix) {
    const el = document.getElementById(prefix);
    let ok = 0, n = task.p.fields.length;
    task.p.fields.forEach((fl, i) => {
      const row = el.querySelector(`.field[data-i="${i}"]`); const v = parseNum(row.querySelector('input').value);
      const good = okNum(v, fl.ans, fl.tol); row.classList.add(good ? 'right' : 'wrong'); if (good) ok++;
      if (!good) row.querySelector('.u').innerHTML = `${esc(fl.unit)} <b style="color:var(--good)">(${Number(fl.ans).toLocaleString('hu-HU', { maximumFractionDigits: 2 })})</b>`;
    });
    if (task.p.choice) { n++; const s = el.querySelector('select'); const g = s.value === task.p.choice.ans; s.parentElement.classList.add(g ? 'right' : 'wrong'); if (g) ok++; else s.parentElement.lastElementChild.innerHTML = `<b style="color:var(--good)">${task.p.choice.ans}</b>`; }
    el.querySelectorAll('input,select').forEach(x => x.disabled = true);
    el.querySelector('.fbx').innerHTML = `<div class="sol"><b>Levezetés:</b><br>${task.p.sol}</div>`;
    return ok / n;
  }
  const newTask = key => ({ key, name: CT[key].name, p: CT[key].gen() });

  views.calc = (key) => {
    if (!key || !CT[key]) {
      app.innerHTML = `<h1>Számolásgyakorló</h1><p class="lead">A vizsgán 2 számolós feladat lesz (15 + 10 pont). Válassz típust – minden kattintásra új számokat kapsz.</p>
<div class="grid">${Object.entries(CT).map(([k, t]) => `<a class="tile" href="#/szamolas/${k}"><b>${esc(t.name)}</b><small>Új feladat, levezetéssel</small></a>`).join('')}</div>
<div class="card"><b>Számok beírása:</b> tizedesvessző vagy pont is jó (52,5 vagy 52.5). Százaléknál a százalékértéket írd (52,5 és nem 0,525). A kerekítésből adódó kis eltérést elfogadja.</div>
<p>A képletek és a kidolgozott diás példák: <a href="#/szakasz/15">15. szakasz</a> és <a href="#/szakasz/16">16. szakasz</a>.</p>`;
      return;
    }
    const task = newTask(key);
    app.innerHTML = `<p><a href="#/szamolas">← Típusok</a></p><h1>${esc(task.name)}</h1>${calcHTML(task, 'cx')}
<div class="row"><button class="btn" id="chk">Ellenőrzés</button><button class="btn ghost" id="nw">Új feladat</button></div>`;
    document.getElementById('chk').onclick = e => { gradeCalc(task, 'cx'); e.target.disabled = true; };
    document.getElementById('nw').onclick = () => views.calc(key);
    window.scrollTo(0, 0);
  };

  // ---------- próbavizsga ----------
  let timerId = null;
  views.exam = () => {
    clearInterval(timerId);
    app.innerHTML = `<h1>Próbavizsga</h1><p class="lead">A valódi formátumban, 90 perc. Minden indításkor más kérdéseket és számokat kapsz.</p>
<div class="card"><ul><li>10 igaz/hamis (pontszám nem ismert – itt 1 pontnak számoljuk)</li><li>6 feleletválasztós, egyenként 2 pont</li><li>1 kifejtős eset 4 kérdéssel (önértékelés a mintaválasz alapján)</li><li>2 számolós feladat: 15 és 10 pont (a helyes részeredmények arányában)</li></ul>
<p class="muted">Tedd el a jegyzetet, tegyél ki papírt és számológépet, a számolásokat írd le papíron is teljes levezetéssel.</p>
<button class="btn" id="start">Indítás (90 perc)</button></div>`;
    document.getElementById('start').onclick = startExam;
  };
  function startExam() {
    const tfT = shuffle(Q.filter(q => q.t === 'tf' && q.a)), tfF = shuffle(Q.filter(q => q.t === 'tf' && !q.a));
    const tf = shuffle(tfT.slice(0, 5).concat(tfF.slice(0, 5)));
    const mcq = shuffle(Q.filter(q => q.t === 'mc' && q.s < 15)).slice(0, 6);
    const c = CASES[Math.floor(Math.random() * CASES.length)];
    const keys = shuffle(Object.keys(CT).filter(k => k !== 'bcg'));
    const calcs = [newTask(keys[0]), newTask(keys[1])];
    const all = tf.concat(mcq).map((q, i) => Object.assign({}, q, { uid: 'e' + i + q.id, order: null }));
    const tfx = all.slice(0, 10), mcx = all.slice(10);
    const end = Date.now() + 90 * 60 * 1000;
    app.innerHTML = `<div class="timer" id="tm">90:00</div>
<h2>I. Kifejtős feladat</h2>${caseHTML(c, 'xq')}
<h2>II. Igaz/hamis (10)</h2><div id="tfq">${tfx.map((q, i) => renderQ(q, i)).join('')}</div>
<h2>III. Feleletválasztós (6 × 2 pont)</h2><div id="mcq">${mcx.map((q, i) => renderQ(q, i)).join('')}</div>
<h2>IV. Számolás</h2>${calcHTML(calcs[0], 'x0', 15)}${calcHTML(calcs[1], 'x1', 10)}
<div class="card row" style="justify-content:space-between"><span class="muted">Leadás után jön a javítás.</span><button class="btn" id="sub">Leadás</button></div><div id="xres"></div>`;
    wireQs(app); wireCase('xq', c);
    const tm = document.getElementById('tm');
    timerId = setInterval(() => {
      const left = Math.max(0, end - Date.now()); const m = Math.floor(left / 60000), s = Math.floor(left % 60000 / 1000);
      if (!document.body.contains(tm)) { clearInterval(timerId); return; }
      tm.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
      if (left <= 0) { clearInterval(timerId); tm.textContent = 'Lejárt az idő!'; }
    }, 1000);
    document.getElementById('sub').onclick = (e) => {
      clearInterval(timerId); e.target.disabled = true;
      const tfOk = gradeQs(document.getElementById('tfq'), tfx);
      const mcOk = gradeQs(document.getElementById('mcq'), mcx);
      const c0 = gradeCalc(calcs[0], 'x0'), c1 = gradeCalc(calcs[1], 'x1');
      const calcPts = Math.round(c0 * 15 * 2) / 2 + Math.round(c1 * 10 * 2) / 2;
      const known = tfOk + mcOk * 2 + calcPts;
      const show = (sc) => {
        const caseP = (sc || []).filter(x => x != null).reduce((a, b) => a + b, 0);
        document.getElementById('xres').innerHTML = `<div class="card"><div class="score">${known} / 47 pont</div>
<p>I/H: ${tfOk}/10 · Feleletválasztós: ${mcOk * 2}/12 · Számolás: ${calcPts}/25 · Kifejtős (önértékelés): ${caseP}/4 részkérdés</p>
<p class="muted">A kifejtős rész pontjait nem ismerjük, ezért külön szerepel. Görgess fel, nézd meg a javítást és a mintaválaszokat!</p></div>`;
      };
      revealCase('xq', c, show); show([]);
      const h = store.get('exams', []); h.push({ d: Date.now(), p: known }); store.set('exams', h);
      window.scrollTo(0, document.body.scrollHeight);
    };
  }

  // ---------- kártyák ----------
  function pairs() {
    const out = [];
    S.forEach(s => {
      const i = s.md.indexOf('Könnyen összekeverhető'); if (i < 0) return;
      s.md.slice(i).split('\n').forEach(l => {
        const m = l.match(/^- \*\*(.+?)\*\*:?\s*(.*)$/) || l.match(/^- \*\*(.+?):\*\*\s*(.*)$/);
        if (m && m[2].trim()) out.push({ s: s.id, f: m[1].replace(/:$/, ''), b: m[2] });
      });
    });
    return out;
  }
  views.cards = () => {
    const P = shuffle(pairs()); let i = 0, back = false;
    const draw = () => {
      const p = P[i];
      app.innerHTML = `<h1>Kártyák</h1><p class="lead">Könnyen összekeverhető fogalmak – gondold végig a különbséget, aztán kattints a kártyára. ${i + 1}/${P.length}</p>
<div class="progress"><div style="width:${(i + 1) / P.length * 100}%"></div></div>
<div class="flash" id="fl"><div class="in ${back ? 'back' : ''}">${back ? `<div><b>${md(p.f).replace(/<\/?p>/g, '')}</b><div style="margin-top:8px">${md(p.b)}</div><div class="muted" style="font-size:13px">${p.s}. ${esc(secTitle(p.s))}</div></div>` : `<b>${md(p.f).replace(/<\/?p>/g, '')}</b>`}</div></div>
<div class="row" style="margin-top:14px"><button class="btn ghost" id="pv">← Előző</button><button class="btn" id="nx">Következő →</button></div>`;
      document.getElementById('fl').onclick = () => { back = !back; draw(); };
      document.getElementById('nx').onclick = () => { i = (i + 1) % P.length; back = false; draw(); };
      document.getElementById('pv').onclick = () => { i = (i - 1 + P.length) % P.length; back = false; draw(); };
    };
    draw();
  };

  // ---------- hibanapló ----------
  views.errors = () => {
    const e = store.get('err', {});
    const list = Object.entries(e).map(([k, v]) => [byId[k], v]).filter(x => x[0]).sort((a, b) => b[1].n - a[1].n);
    const res = store.get('res', {}), ex = store.get('exams', []);
    app.innerHTML = `<h1>Hibanapló</h1><p class="lead">Minden elrontott kérdés ide kerül, a magyarázat a megjegyzendő szabály. ⚠️ = többször elrontott. Ha egy kérdést kétszer egymás után eltalálsz, lekerül.</p>
<div class="row"><a class="btn" href="#/teszt/hibak">Hibásak újra (${list.length})</a><button class="btn ghost" id="clr">Hibanapló törlése</button><button class="btn ghost" id="clrAll">Minden eredmény törlése</button></div>
${list.length ? list.map(([q, v]) => `<div class="q"><div class="qt">${v.n >= 2 ? '⚠️ ' : ''}${esc(q.q)} <span class="src">(${q.s}. szakasz · ${v.n}× rontva)</span></div>
<div><b>Helyes:</b> ${q.t === 'tf' ? (q.a ? 'Igaz' : 'Hamis') : esc(q.o[0])}</div><div class="muted">Szabály: ${esc(q.e)}</div></div>`).join('') : '<p>Még nincs hibád a naplóban.</p>'}
<h2>Szakaszeredmények</h2>${S.map(s => `<div class="sec-row"><span class="num">${s.id}</span><span class="t">${esc(s.title)}</span><span class="meta">${badge(res[s.id])}</span></div>`).join('')}
${ex.length ? `<h2>Próbavizsgák</h2><p>${ex.map(x => `${new Date(x.d).toLocaleString('hu-HU')}: <b>${x.p}/47</b>`).join('<br>')}</p>` : ''}`;
    document.getElementById('clr').onclick = () => { if (confirm('Biztosan törlöd a hibanaplót?')) { store.set('err', {}); views.errors(); } };
    document.getElementById('clrAll').onclick = () => { if (confirm('Biztosan törölsz minden eredményt?')) { store.set('err', {}); store.set('res', {}); store.set('exams', []); views.errors(); } };
  };

  // ---------- ismétlőlap ----------
  views.cheat = () => {
    const e = store.get('err', {});
    const mine = Object.entries(e).map(([k, v]) => [byId[k], v]).filter(x => x[0]).sort((a, b) => b[1].n - a[1].n);
    const calcRules = S.find(s => s.id === 15).md.split('\n## 1.')[0].replace(/^# .*\n/, '');
    app.innerHTML = `<h1>Ismétlőlap</h1><p class="lead">A vizsga reggelére: csapdák, képletek, a saját hibáid. <button class="btn small ghost" onclick="window.print()">Nyomtatás</button></p>
<h2>Saját hibáid</h2>${mine.length ? '<ul>' + mine.slice(0, 25).map(([q, v]) => `<li>${v.n >= 2 ? '⚠️ ' : ''}${esc(q.e)}</li>`).join('') + '</ul>' : '<p class="muted">Még nincs – tölts ki teszteket.</p>'}
<h2>Számolás – szabályok és képletek</h2><div class="md">${md(calcRules)}</div>
<div class="card md">${md(`| Mutató | Képlet |
|---|---|
| Piaclefedettség | piacvolumen / piacpotenciál |
| Piacrészesedés | saját eladás / piacvolumen |
| CR4 | a 4 legnagyobb részesedés összege (> 60% = akadályozott verseny) |
| Herfindahl-index | Σ (részesedés %)² (> 1800 = nagyon koncentrált) |
| CRR | megtartott / eredeti vevők |
| ACL | 1 / (1 − CRR) periódus × periódushossz |
| Súlyozott pontszám (ár) | legalacsonyabb ár / saját ár |
| Korrigált ár | ajánlati ár × (1 + költségráták) |
| Relatív piaci részesedés | saját / legnagyobb versenytárs (ha mi vezetünk: / második) |
| Fedezeti % | (P − AVC) / P |
| Fedezet | P × Q × PM |
| Egységköltség | VC + FC / Q |
| Ár (ktg + nyereség) | egységköltség / (1 − nyereség%) |
| Ár (megtérülés) | egységköltség + megtérülés% × tőke / Q |
| Fedezeti pont | FC / (P − VC), felfelé kerekítve |
| Fogyasztói ár | (termelői + nagyker árrés + kisker árrés) × (1 + ÁFA) |`)}</div>
<h2>Könnyen összekeverhető</h2><div class="md">${md(pairs().map(p => `- **${p.f}:** ${p.b}`).join('\n'))}</div>`;
  };

  // ---------- útválasztás ----------
  function route() {
    clearInterval(timerId);
    const h = location.hash.replace(/^#\/?/, '').split('/');
    setNav();
    switch (h[0]) {
      case 'tanulas': return views.learn();
      case 'szakasz': return views.section(h[1]);
      case 'teszt': return views.test(h[1]);
      case 'eset': return views.case(h[1]);
      case 'szamolas': return views.calc(h[1]);
      case 'probavizsga': return views.exam();
      case 'kartyak': return views.cards();
      case 'hibanaplo': return views.errors();
      case 'ismetlolap': return views.cheat();
      default: return views.home();
    }
  }
  window.addEventListener('hashchange', route);
  route();
})();
