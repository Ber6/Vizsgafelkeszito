// Adatkeret: minden szakaszfájl az addSec()-kel tölt be anyagot és kérdéseket.
// Kérdés-tuple-ök:
//  ['tf', kérdés, igaz?, magyarázat]
//  ['mc', kérdés, [helyes, rossz1, rossz2, ...], magyarázat]          – egy helyes válasz
//  ['ms', kérdés, [opciók...], [helyes indexek], magyarázat]           – több helyes válasz
//  ['fill', kérdés, [elfogadott válaszok], magyarázat]                 – kiegészítés (1 szó/szám)
//  ['ord', kérdés, [elemek helyes sorrendben], magyarázat]             – sorba rendezés
//  ['mt', kérdés, [[bal, jobb], ...], magyarázat]                      – párosítás
//  ['ar', állítás, indoklás, 'A'|'B'|'C'|'D'|'E', magyarázat]          – állítás–indoklás
window.SECTIONS = [];
window.QUESTIONS = [];
window.addSec = function (sec, qs) {
  window.SECTIONS.push(sec);
  qs.forEach((x, i) => {
    const q = { id: 's' + sec.id + 'q' + (i + 1), s: sec.id, t: x[0] };
    if (x[0] === 'tf') Object.assign(q, { q: x[1], a: x[2], e: x[3] });
    else if (x[0] === 'mc') Object.assign(q, { q: x[1], o: x[2], e: x[3] });
    else if (x[0] === 'ms') Object.assign(q, { q: x[1], o: x[2], a: x[3], e: x[4] });
    else if (x[0] === 'fill') Object.assign(q, { q: x[1], a: x[2], e: x[3] });
    else if (x[0] === 'ord') Object.assign(q, { q: x[1], o: x[2], e: x[3] });
    else if (x[0] === 'mt') Object.assign(q, { q: x[1], p: x[2], e: x[3] });
    else if (x[0] === 'ar') Object.assign(q, { q: x[1], r: x[2], a: x[3], e: x[4] });
    window.QUESTIONS.push(q);
  });
};
// Kiegészítés egy már betöltött szakaszhoz (anyag + kérdések).
window.addExtra = function (secId, mdText, qs) {
  const sec = window.SECTIONS.find(s => s.id === secId); if (!sec) return;
  if (mdText) {
    const i = sec.md.indexOf('## Könnyen összekeverhető');
    sec.md = i < 0 ? sec.md + '\n' + mdText : sec.md.slice(0, i) + mdText + '\n\n' + sec.md.slice(i);
  }
  const before = window.QUESTIONS.length;
  const tmp = { id: secId }; const keep = window.SECTIONS; window.SECTIONS = [];
  window.addSec(tmp, qs); window.SECTIONS = keep;
  window.QUESTIONS.slice(before).forEach((q, i) => { q.id = 's' + secId + 'x' + (i + 1); });
};
