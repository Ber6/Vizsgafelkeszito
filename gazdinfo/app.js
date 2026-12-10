(function () {
  'use strict';
  const S = window.SECTIONS.slice().sort((a, b) => a.id - b.id), Q = window.QUESTIONS;
  const PLAN = window.PLAN || [];
  const TOTAL = PLAN.length || S.length;
  const app = document.getElementById('app');
  const byId = Object.fromEntries(Q.map(q => [q.id, q]));

  // ---------- tárolás (csak a böngészőben; külön kulcsok a Marketing-oldaltól) ----------
  const mem = {};
  const store = {
    get(k, d) { try { const v = localStorage.getItem('gi_' + k); return v ? JSON.parse(v) : (k in mem ? mem[k] : d); } catch (e) { return k in mem ? mem[k] : d; } },
    set(k, v) { mem[k] = v; try { localStorage.setItem('gi_' + k, JSON.stringify(v)); } catch (e) { } }
  };

  // ---------- segédek ----------
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const secTitle = id => (S.find(s => s.id === id) || PLAN.find(p => p.id === id) || {}).title || '';
  const md = t => (window.marked ? window.marked.parse(t) : '<pre>' + esc(t) + '</pre>');
  const badge = r => !r ? '<span class="badge b-none">még nincs</span>' : `<span class="badge ${r.p >= 0.8 ? 'b-good' : r.p >= 0.6 ? 'b-mid' : 'b-bad'}">${Math.round(r.p * 100)}%</span>`;
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9/]+/g, ' ').trim();
  const L = 'ABCDEFGH';
  const TYPE = { tf: 'Igaz vagy hamis?', mc: 'Egy helyes válasz', ms: 'Több helyes válasz is lehet – jelöld az összeset', fill: 'Egészítsd ki (1 szó / szám)', ord: 'Állítsd sorrendbe (írd be a sorszámokat)', mt: 'Párosítsd', ar: 'Állítás–indoklás' };
  const AR = {
    A: 'mindkettő igaz, és az indoklás megmagyarázza az állítást',
    B: 'mindkettő igaz, de az indoklás nem magyarázza meg az állítást',
    C: 'az állítás igaz, az indoklás hamis',
    D: 'az állítás hamis, az indoklás önmagában igaz',
    E: 'mindkettő hamis'
  };

  function setNav() {
    const h = location.hash;
    document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', h.startsWith(a.getAttribute('href'))));
  }
  function logResult(qid, ok) {
    const e = store.get('err', {});
    if (!ok) { e[qid] = { n: (e[qid]?.n || 0) + 1, last: Date.now() }; }
    else if (e[qid]) { e[qid].fixed = (e[qid].fixed || 0) + 1; if (e[qid].fixed >= 2) delete e[qid]; }
    store.set('err', e);
  }

  // ---------- kérdések: megjelenítés, válasz kiolvasása, javítás ----------
  function prep(q, uid) {
    const x = Object.assign({}, q, { uid });
    if (q.t === 'mc' || q.t === 'ms') x.order = shuffle(q.o.map((_, k) => k));
    if (q.t === 'ord') { do { x.order = shuffle(q.o.map((_, k) => k)); } while (q.o.length > 1 && x.order.every((v, i) => v === i)); }
    if (q.t === 'mt') x.right = shuffle(q.p.map((_, k) => k));
    return x;
  }
  function renderQ(q, i, opts = {}) {
    const src = opts.showSrc ? ` <span class="src">(${q.s}. ${esc(secTitle(q.s))})</span>` : '';
    const num = opts.num != null ? opts.num : i + 1;
    let body = '', head = esc(q.q);
    const n = q.uid;
    if (q.t === 'tf') {
      body = `<div class="tfrow">${['Igaz', 'Hamis'].map((l, k) => `<label class="opt" data-v="${k === 0}"><input type="radio" name="${n}" value="${k === 0}">${l}</label>`).join('')}</div>`;
    } else if (q.t === 'mc') {
      body = q.order.map((k, j) => `<label class="opt" data-v="${k}"><input type="radio" name="${n}" value="${k}"><span><b>${L[j]})</b> ${esc(q.o[k])}</span></label>`).join('');
    } else if (q.t === 'ms') {
      body = q.order.map((k, j) => `<label class="opt" data-v="${k}"><input type="checkbox" name="${n}" value="${k}"><span><b>${L[j]})</b> ${esc(q.o[k])}</span></label>`).join('');
    } else if (q.t === 'fill') {
      body = `<div class="field"><input class="txt-in" type="text" autocomplete="off" placeholder="válasz…"></div>`;
    } else if (q.t === 'ord') {
      body = q.order.map((k, j) => `<div class="field ordrow" data-k="${k}"><select class="num-in sel-sm">${['–'].concat(q.o.map((_, m) => m + 1)).map(o => `<option>${o}</option>`).join('')}</select><span><b>${L[j]})</b> ${esc(q.o[k])}</span></div>`).join('');
    } else if (q.t === 'mt') {
      const opts2 = q.right.map((k, j) => `<option value="${k}">${L[j]}) ${esc(q.p[k][1])}</option>`).join('');
      body = q.p.map((p, k) => `<div class="field mtrow" data-k="${k}"><span class="mtl">${k + 1}. ${esc(p[0])}</span><select class="num-in"><option value="">–</option>${opts2}</select></div>`).join('');
    } else if (q.t === 'ar') {
      head = `<span class="muted">Állítás:</span> ${esc(q.q)}<br><span class="muted">Indoklás:</span> ${esc(q.r)}`;
      body = Object.keys(AR).map(k => `<label class="opt" data-v="${k}"><input type="radio" name="${n}" value="${k}"><span><b>${k})</b> ${AR[k]}</span></label>`).join('');
    }
    return `<div class="q" id="${n}"><div class="qt">${num}. <span class="qtype">${TYPE[q.t]}</span><br>${head}${src}</div>${body}
<div class="conf">Mennyire vagy biztos? <button data-c="biztos">biztos</button><button data-c="tipp">tipp</button></div><div class="fbx"></div></div>`;
  }
  function wireQs(root) {
    root.querySelectorAll('.q').forEach(qe => {
      qe.querySelectorAll('.opt').forEach(o => o.addEventListener('change', () => { qe.querySelectorAll('.opt').forEach(x => x.classList.toggle('sel', x.querySelector('input').checked)); }));
      qe.querySelectorAll('.conf button').forEach(b => b.addEventListener('click', () => { qe.querySelectorAll('.conf button').forEach(x => x.classList.toggle('on', x === b)); }));
    });
  }
  function answered(q, qe) {
    if (q.t === 'fill') return qe.querySelector('input').value.trim() !== '';
    if (q.t === 'ord' || q.t === 'mt') return [...qe.querySelectorAll('select')].some(s => s.selectedIndex > 0);
    return !!qe.querySelector('input:checked');
  }
  function correctText(q) {
    if (q.t === 'tf') return q.a ? 'Igaz' : 'Hamis';
    if (q.t === 'mc') return esc(q.o[0]);
    if (q.t === 'ms') return q.a.map(k => esc(q.o[k])).join('; ');
    if (q.t === 'fill') return esc(q.a[0]);
    if (q.t === 'ord') return q.o.map((t, k) => `${k + 1}. ${esc(t)}`).join(' → ');
    if (q.t === 'mt') return q.p.map(p => `${esc(p[0])} – ${esc(p[1])}`).join('; ');
    if (q.t === 'ar') return `${q.a}) ${AR[q.a]}`;
  }
  // Kijavít egy kérdést; visszaadja, helyes-e. Megjelöli a jó/rossz elemeket és kiírja a visszajelzést.
  function gradeOne(q, qe, opts = {}) {
    let good = false, yours = '<i>nem válaszoltál</i>';
    const has = answered(q, qe);
    if (q.t === 'tf' || q.t === 'mc' || q.t === 'ar') {
      const sel = qe.querySelector('input:checked');
      const cv = q.t === 'tf' ? String(q.a) : q.t === 'mc' ? '0' : q.a;
      good = !!sel && sel.value === cv;
      qe.querySelectorAll('.opt').forEach(o => { if (o.dataset.v === cv) o.classList.add('right'); else if (o.querySelector('input').checked) o.classList.add('wrong'); });
      if (sel) yours = q.t === 'tf' ? (sel.value === 'true' ? 'Igaz' : 'Hamis') : q.t === 'mc' ? esc(q.o[+sel.value]) : sel.value + ')';
    } else if (q.t === 'ms') {
      const sel = [...qe.querySelectorAll('input:checked')].map(x => +x.value).sort();
      const want = q.a.slice().sort();
      good = sel.length === want.length && sel.every((v, i) => v === want[i]);
      qe.querySelectorAll('.opt').forEach(o => { const k = +o.dataset.v; if (q.a.includes(k)) o.classList.add('right'); else if (o.querySelector('input').checked) o.classList.add('wrong'); });
      if (sel.length) yours = sel.map(k => esc(q.o[k])).join('; ');
    } else if (q.t === 'fill') {
      const v = qe.querySelector('input').value;
      good = q.a.some(a => norm(a) === norm(v));
      qe.querySelector('.field').classList.add(good ? 'right' : 'wrong');
      if (v.trim()) yours = esc(v);
    } else if (q.t === 'ord') {
      good = true;
      qe.querySelectorAll('.ordrow').forEach(r => { const k = +r.dataset.k; const s = r.querySelector('select'); const ok = s.selectedIndex === k + 1; if (!ok) good = false; r.classList.add(ok ? 'right' : 'wrong'); });
      if (has) yours = [...qe.querySelectorAll('.ordrow')].map(r => ({ p: r.querySelector('select').selectedIndex, t: q.o[+r.dataset.k] })).sort((a, b) => (a.p || 99) - (b.p || 99)).map(x => `${x.p || '?'}. ${esc(x.t)}`).join(' → ');
    } else if (q.t === 'mt') {
      good = true;
      qe.querySelectorAll('.mtrow').forEach(r => { const k = r.dataset.k; const s = r.querySelector('select'); const ok = s.value === k; if (!ok) good = false; r.classList.add(ok ? 'right' : 'wrong'); });
      if (has) yours = [...qe.querySelectorAll('.mtrow')].map(r => { const s = r.querySelector('select'); return `${esc(q.p[+r.dataset.k][0])} – ${s.value === '' ? '?' : esc(q.p[+s.value][1])}`; }).join('; ');
    }
    qe.querySelectorAll('input,select').forEach(x => x.disabled = true);
    const conf = qe.querySelector('.conf button.on')?.dataset.c;
    qe.querySelector('.fbx').innerHTML = good ? `<div class="fb ok">Helyes.${conf === 'tipp' ? ' (Tippeltél – nézd át még egyszer.)' : ''}${opts.explainAll ? `<br><span class="muted">${esc(q.e)}</span>` : ''}</div>` :
      `<div class="fb no">${conf === 'biztos' ? '<div class="warnsure">⚠ Biztosra jelölted, mégis rossz – ezt jegyezd meg!</div>' : ''}<b class="h">Rossz.</b> A te válaszod: ${yours}<br><b>Helyes:</b> ${correctText(q)}<br><b>Miért:</b> ${esc(q.e)}</div>`;
    if (!opts.noLog) logResult(q.id, good);
    return good;
  }
  function gradeQs(root, qs) { let ok = 0; qs.forEach(q => { if (gradeOne(q, root.querySelector('#' + q.uid))) ok++; }); return ok; }

  // ---------- nézetek ----------
  const views = {};

  views.home = () => {
    const res = store.get('res', {});
    const done = S.filter(s => res[s.id]).length;
    const errN = Object.keys(store.get('err', {})).length;
    app.innerHTML = `
<h1>Gazdaságinformatika – vizsgagyakorló</h1>
<p class="lead">PTE KTK · elméleti vizsga (tantárgyi kollokvium), a jegy 60%-a. Anyag: Kacsukné Bruckner – Kiss: <i>Bevezetés az üzleti informatikába</i>, 1–18. fejezet.</p>
<div class="card">
  <h3 style="margin-top:0">A vizsga felépítése</h3>
  <table><tr><th>Jellemző</th><th></th></tr>
  <tr><td>Kérdések</td><td><b>60 × 1 pont</b>, ötösével keverve</td></tr>
  <tr><td>Idő</td><td><b>60 perc</b> (~1 perc / kérdés), Teams-en, gépteremben</td></tr>
  <tr><td>Navigáció</td><td><b>Korábbi kérdéshez nem lehet visszalépni!</b></td></tr>
  <tr><td>Típusok (a mintavizsga alapján)</td><td>igaz/hamis, egy- és többválaszos, kiegészítés, sorba rendezés, párosítás, állítás–indoklás</td></tr>
  <tr><td>Segédeszköz</td><td>toll, ceruza, innivaló, számológép, <b>egy darab saját kézzel írt A4-es puska</b></td></tr></table>
  <p class="muted" style="margin:0">Kell érvényes Neptun-vizsgajelentkezés, és vidd a kétfaktoros azonosításhoz szükséges eszközt.</p>
</div>
<h2>Hogyan használd?</h2>
<div class="grid">
  <a class="tile" href="#/tanulas"><b>1. Tanulás</b><small>${TOTAL} szakasz, egyenként 10–15 perc olvasás, utána visszakérdezés. Haladás: ${done}/${TOTAL}.</small></a>
  <a class="tile" href="#/puska"><b>2. Puska</b><small>Kétoldalas, kézzel lemásolható A4-es terv a legmagolósabb részekből. A 📄 jelölt részeket nem kell bemagolni.</small></a>
  <a class="tile" href="#/hibanaplo"><b>3. Hibanapló</b><small>Amit elrontasz, ide kerül; a „hibásak újra” gombbal ismételd. Most: ${errN} kérdés.</small></a>
  <a class="tile" href="#/kartyak"><b>4. Kártyák</b><small>Könnyen összekeverhető fogalompárok – gyors ismétléshez.</small></a>
  <a class="tile" href="#/probavizsga"><b>5. Próbavizsga</b><small>60 kérdés, 60 perc, egyesével, visszalépés nélkül – mint az igazin. Tedd magad mellé a puskádat.</small></a>
</div>
<h2>Tanulási tipp</h2>
<p>A vizsgán kérdésenként kb. 1 perced van, és nem léphetsz vissza – ezért a gyorsaság számít. Szakaszonként: olvasd el → teszt → nézd át a hibák magyarázatát; 80% alatt olvasd újra. Jelöld minden válasznál, hogy <b>biztos</b> vagy <b>tipp</b> – a „biztos, de rossz” válaszok a legfontosabbak. A puskára kerülő listákat (📄) ne magold, hanem gyakorold, hogy gyorsan megtaláld rajta.</p>`;
  };

  views.learn = () => {
    const res = store.get('res', {});
    const list = PLAN.length ? PLAN : S;
    const mins = S.reduce((a, s) => a + s.min, 0);
    app.innerHTML = `<h1>Tanulás</h1><p class="lead">${TOTAL} szakasz a tankönyv 18 fejezetéből, az előadások beosztása szerint${mins ? ` · kb. ${Math.round(mins / 6) / 10} óra olvasás` : ''}.</p>` +
      list.map(p => { const s = S.find(x => x.id === p.id); return s ? `<a class="sec-row" href="#/szakasz/${s.id}"><span class="num">${s.id}</span><span class="t">${esc(s.title)} <span class="muted">· ${s.ch} fejezet</span></span><span class="meta">${s.min} perc · ${badge(res[s.id])}</span></a>` : `<div class="sec-row" style="opacity:.55"><span class="num">${p.id}</span><span class="t">${esc(p.title)} <span class="muted">· ${p.ch} fejezet</span></span><span class="meta">hamarosan</span></div>`; }).join('');
  };

  views.section = (id) => {
    id = +id; const s = S.find(x => x.id === id); if (!s) return views.learn();
    const i = S.indexOf(s), prev = S[i - 1], next = S[i + 1];
    app.innerHTML = `<p class="muted">${id}. szakasz a ${TOTAL}-ből · még ${TOTAL - id} van hátra · kb. ${s.min} perc olvasás</p>
<div class="md">${md(s.md)}</div>
<div class="card row" style="justify-content:space-between">
  <span>Elolvastad? Jöhet a visszakérdezés (${Q.filter(q => q.s === id).length} kérdés + ismétlés).</span>
  <a class="btn" href="#/teszt/${id}">Teszt indítása</a>
</div>
<div class="row" style="justify-content:space-between">
  ${prev ? `<a class="btn ghost small" href="#/szakasz/${prev.id}">← ${prev.id}. szakasz</a>` : '<span></span>'}
  ${next ? `<a class="btn ghost small" href="#/szakasz/${next.id}">${next.id}. szakasz →</a>` : '<a class="btn ghost small" href="#/probavizsga">Próbavizsga →</a>'}
</div>`;
    window.scrollTo(0, 0);
  };

  views.test = (id) => {
    let qs, title, secId = null;
    const err = store.get('err', {});
    if (id === 'hibak') {
      qs = shuffle(Object.keys(err).map(k => byId[k]).filter(Boolean));
      title = 'Hibásak újra';
      if (!qs.length) { app.innerHTML = '<h1>Hibásak újra</h1><p>A hibanaplód üres. 🎉</p><a class="btn" href="#/tanulas">Tanulás</a>'; return; }
    } else {
      secId = +id;
      if (!S.find(s => s.id === secId)) return views.learn();
      const own = shuffle(Q.filter(q => q.s === secId));
      const prevErr = shuffle(Q.filter(q => q.s < secId && err[q.id]));
      const prevRand = shuffle(Q.filter(q => q.s < secId && !err[q.id]));
      const recall = prevErr.slice(0, 3).concat(prevRand).slice(0, secId > 1 ? 5 : 0);
      qs = own.concat(recall);
      title = `${secId}. szakasz – ${secTitle(secId)}`;
    }
    qs = qs.map((q, i) => prep(q, 'u' + i + q.id));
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
      const next = secId ? S[S.findIndex(s => s.id === secId) + 1] : null;
      document.getElementById('result').innerHTML = `<div class="card"><div class="score">${ok} / ${qs.length}</div>
<p>${p >= 0.8 ? 'Jó eredmény – mehetsz tovább.' : p >= 0.6 ? 'Közepes. Nézd át a rossz válaszok magyarázatát, és a hibákat ismételd a hibanaplóból.' : 'Ez még kevés. Olvasd el újra a szakaszt, főleg a rontott részeket, aztán próbáld újra.'}</p>
<div class="row">${secId ? `<a class="btn ghost" href="#/szakasz/${secId}">Vissza az anyaghoz</a><button class="btn ghost" onclick="location.reload()">Újra</button>` : ''}
${next ? `<a class="btn" href="#/szakasz/${next.id}">Következő szakasz →</a>` : '<a class="btn" href="#/hibanaplo">Hibanapló</a>'}</div></div>`;
      window.scrollTo(0, 0);
    };
    window.scrollTo(0, 0);
  };

  // ---------- próbavizsga: 60 kérdés, 60 perc, egyesével, visszalépés nélkül ----------
  let timerId = null;
  views.exam = () => {
    clearInterval(timerId);
    const n = Math.min(60, Q.length);
    app.innerHTML = `<h1>Próbavizsga</h1><p class="lead">Mint az igazi: ${n} kérdés, 60 perc, egyesével. <b>A „Következő” után nem léphetsz vissza.</b></p>
<div class="card"><ul>
<li>A kérdések az összes eddig elkészült szakaszból jönnek (${S.length}/${TOTAL}), vegyes típusokkal, ötösével keverve.</li>
<li>Kérdésenként kb. 1 perc – ha elakadsz, tippelj és lépj tovább.</li>
<li>Tedd magad mellé a kézzel írt puskádat, és használd is, ahogy a vizsgán.</li>
<li>A végén javítás magyarázatokkal; a rossz válaszok a hibanaplóba kerülnek.</li></ul>
<button class="btn" id="start">Indítás (60 perc)</button></div>`;
    document.getElementById('start').onclick = () => startExam(n);
  };
  function pickExam(n) {
    // szakaszonként arányos, típusokban vegyes válogatás
    const bySec = {}; shuffle(Q).forEach(q => (bySec[q.s] = bySec[q.s] || []).push(q));
    const out = []; const secs = Object.keys(bySec);
    while (out.length < n && secs.some(s => bySec[s].length)) shuffle(secs).forEach(s => { if (out.length < n && bySec[s].length) out.push(bySec[s].pop()); });
    return shuffle(out);
  }
  function startExam(n) {
    const qs = pickExam(n).map((q, i) => prep(q, 'e' + i + q.id));
    const end = Date.now() + 60 * 60 * 1000;
    let cur = 0; const done = [];
    app.innerHTML = `<div class="timer" id="tm">60:00</div><div class="progress"><div id="pg" style="width:0"></div></div><div id="slot"></div>
<div class="card row" style="justify-content:space-between"><span class="muted" id="cnt"></span><button class="btn" id="nx">Következő →</button></div>`;
    const slot = document.getElementById('slot'), tm = document.getElementById('tm');
    const show = () => {
      slot.innerHTML = renderQ(qs[cur], cur, { num: cur + 1 });
      wireQs(slot);
      document.getElementById('cnt').textContent = `${cur + 1}. kérdés a ${qs.length}-ből · visszalépni nem lehet`;
      document.getElementById('pg').style.width = (cur / qs.length * 100) + '%';
      document.getElementById('nx').textContent = cur === qs.length - 1 ? 'Leadás' : 'Következő →';
      const inp = slot.querySelector('.txt-in'); if (inp) { inp.focus(); inp.addEventListener('keydown', e => { if (e.key === 'Enter') document.getElementById('nx').click(); }); }
    };
    const finish = (timeout) => {
      clearInterval(timerId);
      const holder = document.createElement('div');
      let ok = 0;
      qs.forEach((q, i) => {
        let el = done[i];
        if (!el) { const tmp = document.createElement('div'); tmp.innerHTML = renderQ(q, i, { num: i + 1 }); el = tmp.firstElementChild; }
        holder.appendChild(el);
        if (gradeOne(q, el)) ok++;
      });
      const p = ok / qs.length;
      const grade = p > 0.85 ? 5 : p > 0.75 ? 4 : p > 0.65 ? 3 : p > 0.5 ? 2 : 1;
      const h = store.get('exams', []); h.push({ d: Date.now(), ok, n: qs.length }); store.set('exams', h);
      app.innerHTML = `<h1>Próbavizsga – eredmény</h1>${timeout ? '<p class="lead">Lejárt az idő – a meg nem válaszolt kérdések rossznak számítanak.</p>' : ''}
<div class="card"><div class="score">${ok} / ${qs.length} (${Math.round(p * 100)}%)</div>
<p>A kari ponthatárok szerint ez önmagában <b>${grade}-es</b> szintnek felelne meg (5: 85% felett, 4: 75% felett, 3: 65% felett, 2: 50% felett). A végső jegyben a ZH-k is számítanak (vizsga 60%).</p>
<div class="row"><a class="btn" href="#/hibanaplo">Hibanapló</a><button class="btn ghost" onclick="location.reload()">Új próbavizsga</button></div></div>
<h2>Javítás</h2>`;
      app.appendChild(holder);
      window.scrollTo(0, 0);
    };
    document.getElementById('nx').onclick = () => {
      done[cur] = slot.firstElementChild;
      if (cur === qs.length - 1) return finish(false);
      cur++; show(); window.scrollTo(0, 0);
    };
    timerId = setInterval(() => {
      const left = Math.max(0, end - Date.now()); const m = Math.floor(left / 60000), s = Math.floor(left % 60000 / 1000);
      if (!document.body.contains(tm)) { clearInterval(timerId); return; }
      tm.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
      if (left <= 0) { done[cur] = slot.firstElementChild; finish(true); }
    }, 1000);
    show();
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
    if (!P.length) { app.innerHTML = '<h1>Kártyák</h1><p>Még nincs kártya.</p>'; return; }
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
<div><b>Helyes:</b> ${correctText(q)}</div><div class="muted">Szabály: ${esc(q.e)}</div></div>`).join('') : '<p>Még nincs hibád a naplóban.</p>'}
<h2>Szakaszeredmények</h2>${S.map(s => `<div class="sec-row"><span class="num">${s.id}</span><span class="t">${esc(s.title)}</span><span class="meta">${badge(res[s.id])}</span></div>`).join('')}
${ex.length ? `<h2>Próbavizsgák</h2><p>${ex.map(x => `${new Date(x.d).toLocaleString('hu-HU')}: <b>${x.ok}/${x.n}</b>`).join('<br>')}</p>` : ''}`;
    document.getElementById('clr').onclick = () => { if (confirm('Biztosan törlöd a hibanaplót?')) { store.set('err', {}); views.errors(); } };
    document.getElementById('clrAll').onclick = () => { if (confirm('Biztosan törölsz minden eredményt?')) { store.set('err', {}); store.set('res', {}); store.set('exams', []); views.errors(); } };
  };

  // ---------- puska ----------
  views.cheat = () => {
    const P = window.PUSKA;
    const e = store.get('err', {});
    const mine = Object.entries(e).map(([k, v]) => [byId[k], v]).filter(x => x[0]).sort((a, b) => b[1].n - a[1].n);
    app.innerHTML = `<h1>Puska – kézzel írható A4 terv</h1>
<p class="lead">A vizsgán <b>egy darab, saját kézzel írt, max. A4-es</b> puska használható – nyomtatott nem! Ez a terv arra való, hogy <b>lemásold kézzel</b> a lap két oldalára. <button class="btn small ghost" onclick="window.print()">Terv nyomtatása (mintának)</button></p>
<div class="card"><b>Hogyan írd meg?</b><ul style="margin:6px 0 0">
<li>Egy A4-es lap <b>két oldala</b>; oldalanként 2 hasáb, a blokkok fejezetenként, a sorrend a tankönyvé – így a kérdés témájából tudod, hol keresd.</li>
<li>Apró, de olvasható betű (kb. 2–2,5 mm-es sorköz), <b>csak kulcsszavak</b>, nyilak (→), rövidítések. Teljes mondatot ne írj.</li>
<li>A blokkcímeket keretezd vagy húzd alá – a vizsgán így 5–10 mp alatt megtalálod a megfelelőt.</li>
<li>Írás közben már tanulsz is – ezért éri meg saját kézzel, figyelmesen megírni.</li></ul></div>
${P ? `<div class="puska">${P.map((side, si) => `<div class="pside"><div class="phead">${si + 1}. oldal</div><div class="pcols">${side.map(b => `<div class="pblock"><div class="pbt">${esc(b.t)}</div>${md(b.md)}</div>`).join('')}</div></div>`).join('')}</div>` : '<div class="card">A puskaterv akkor készül el, amikor minden fejezet fel van dolgozva – addig az egyes szakaszokban a 📄 jelzi, mi kerül majd rá.</div>'}
<h2>Saját gyenge pontjaid (ha marad hely a puskán)</h2>${mine.length ? '<ul>' + mine.slice(0, 20).map(([q, v]) => `<li>${v.n >= 2 ? '⚠️ ' : ''}${esc(q.e)}</li>`).join('') + '</ul>' : '<p class="muted">Még nincs – tölts ki teszteket.</p>'}`;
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
      case 'probavizsga': return views.exam();
      case 'kartyak': return views.cards();
      case 'hibanaplo': return views.errors();
      case 'puska': return views.cheat();
      default: return views.home();
    }
  }
  window.addEventListener('hashchange', route);
  route();
})();
