"use strict";
/* ===== Lernen: Plan, Karten, Französisch, Office ===== */
const INTV = [0, 1, 3, 7, 16, 35];
const FR = [
  { t: "Begrüssen", items: [["Guten Tag", "Bonjour", "bonschur"], ["Guten Abend", "Bonsoir", "bonschwar"], ["Hallo / Tschüss (locker)", "Salut", "salü"], ["Auf Wiedersehen", "Au revoir", "o rwoar"], ["Danke", "Merci", "mersi"], ["Bitte (höflich)", "S'il vous plaît", "sil wu plä"], ["Ja / Nein", "Oui / Non", "ui / nong"], ["Entschuldigung", "Pardon", "pardong"], ["Wie geht's?", "Comment ça va ?", "komang ssa wa"], ["Gut, danke.", "Ça va bien, merci.", "ssa wa bjäng, mersi"]] },
  { t: "Sich vorstellen", items: [["Ich heisse …", "Je m'appelle …", "sch(e) mapäl"], ["Ich bin Österreicher.", "Je suis autrichien.", "sch(e) süis otrischjäng"], ["Ich wohne in der Schweiz.", "J'habite en Suisse.", "schabit ang süis"], ["Ich bin in Ausbildung.", "Je suis en formation.", "sch(e) süis ang formassjong"], ["Ich arbeite bei der Bahn.", "Je travaille au chemin de fer.", "sch(e) trawaj o schmäng d(e) fär"], ["Freut mich.", "Enchanté.", "angschangte"], ["Ich verstehe nicht.", "Je ne comprends pas.", "sch(e) n(e) kongprang pa"], ["Bitte sprechen Sie langsamer.", "Parlez plus lentement, s'il vous plaît.", "parle plü langtmang, sil wu plä"]] },
  { t: "Zahlen 0 bis 10", items: [["null", "zéro", "sero"], ["eins", "un", "ung"], ["zwei", "deux", "dö"], ["drei", "trois", "troa"], ["vier", "quatre", "katr"], ["fünf", "cinq", "ssängk"], ["sechs", "six", "siss"], ["sieben", "sept", "sät"], ["acht", "huit", "üit"], ["neun", "neuf", "nöf"], ["zehn", "dix", "diss"]] },
  { t: "Café und Einkaufen", items: [["Einen Kaffee, bitte.", "Un café, s'il vous plaît.", "ung kafe, sil wu plä"], ["Wasser", "De l'eau", "d(e) lo"], ["Ich möchte …", "Je voudrais …", "sch(e) wudrä"], ["Wie viel kostet das?", "Combien ça coûte ?", "kongbjäng ssa kut"], ["Die Rechnung, bitte.", "L'addition, s'il vous plaît.", "ladissjong, sil wu plä"], ["Entschuldigen Sie.", "Excusez-moi.", "ekskÜse moa"], ["Gern geschehen.", "De rien.", "d(e) rjäng"]] },
  { t: "Am Bahnhof", items: [["der Bahnhof", "la gare", "la gar"], ["die Fahrkarte", "un billet", "ung bijä"], ["der Zug", "le train", "l(e) träng"], ["der Bahnsteig", "le quai", "l(e) kä"], ["Wo ist Gleis drei?", "Où est le quai numéro trois ?", "u ä l(e) kä nümero troa"], ["Der Zug hat Verspätung.", "Le train a du retard.", "l(e) träng a dü r(e)tar"], ["Einfache Fahrt", "Un aller simple", "ung ale ssängpl"], ["Hin- und Rückfahrt", "Un aller-retour", "ung ale r(e)tur"]] },
  { t: "Fragen stellen", items: [["Wer?", "Qui ?", "ki"], ["Was?", "Quoi ?", "koa"], ["Wo?", "Où ?", "u"], ["Wann?", "Quand ?", "kang"], ["Warum?", "Pourquoi ?", "purkoa"], ["Wie?", "Comment ?", "komang"], ["Wie viel?", "Combien ?", "kongbjäng"], ["Können Sie mir helfen?", "Pouvez-vous m'aider ?", "puwe wu mede"]] },
  { t: "Tage und Zeit", items: [["Montag", "lundi", "löngdi"], ["Dienstag", "mardi", "mardi"], ["Mittwoch", "mercredi", "märkr(e)di"], ["Donnerstag", "jeudi", "schödi"], ["Freitag", "vendredi", "wangdr(e)di"], ["Samstag", "samedi", "samdi"], ["Sonntag", "dimanche", "dimangsch"], ["heute", "aujourd'hui", "oschurdüi"], ["morgen", "demain", "d(e)mäng"], ["gestern", "hier", "ijär"]] },
  { t: "Alltag", items: [["Ich habe Hunger.", "J'ai faim.", "sche fäng"], ["Ich habe Durst.", "J'ai soif.", "sche soaf"], ["Ich bin müde.", "Je suis fatigué.", "sch(e) süis fatige"], ["Wo ist die Toilette?", "Où sont les toilettes ?", "u song le toalet"], ["Ich weiss nicht.", "Je ne sais pas.", "sch(e) n(e) sä pa"], ["Einverstanden.", "D'accord.", "dakor"], ["Bis morgen.", "À demain.", "a d(e)mäng"]] }
];
const OF = [
  { t: "Grundlagen: Tastenkürzel", steps: ["Öffne irgendein Dokument oder eine Mail.", "Markiere ein Wort mit der Maus.", "Drücke Strg+C (kopieren), klicke woanders hin, drücke Strg+V (einfügen).", "Drücke Strg+Z, um den letzten Schritt zurückzunehmen.", "Drücke Alt+Tab, um zwischen Fenstern zu wechseln."], quiz: [["Tastenkürzel: kopieren", "Strg+C"], ["Tastenkürzel: einfügen", "Strg+V"], ["Tastenkürzel: ausschneiden", "Strg+X"], ["Tastenkürzel: rückgängig", "Strg+Z"], ["Tastenkürzel: speichern", "Strg+S"], ["Tastenkürzel: suchen", "Strg+F"], ["Tastenkürzel: alles markieren", "Strg+A"], ["Tastenkürzel: Fenster wechseln", "Alt+Tab"], ["Tastenkürzel: Bildschirmausschnitt", "Windows+Shift+S"]], task: "Kopiere einen Satz aus einer Mail in ein neues Dokument." },
  { t: "Word: Dokument erstellen", steps: ["Word öffnen, Neu, Leeres Dokument.", "Schreibe 5 Zeilen über deinen Tag.", "Markiere die erste Zeile. Start, Formatvorlagen, Überschrift 1.", "Markiere zwei Zeilen. Start, Aufzählungszeichen.", "Datei, Speichern unter, Dateityp PDF."], quiz: [["Word: Zeile zur Überschrift machen", "Markieren, dann Start, Formatvorlagen, Überschrift 1"], ["Word: als PDF speichern", "Datei, Speichern unter, Dateityp PDF"], ["Word: Liste mit Punkten", "Start, Aufzählungszeichen"], ["Word: Inhaltsverzeichnis", "Referenzen, Inhaltsverzeichnis (setzt Überschriften voraus)"]], task: "Schreibe einen kurzen Lernplan für diese Woche und speichere ihn als PDF." },
  { t: "Excel: Tabelle und Summe", steps: ["Excel öffnen, Leere Arbeitsmappe.", "Schreibe in A1 bis A5 fünf Zahlen.", "Klicke in A6 und tippe =SUMME(A1:A5), dann Enter.", "Markiere A1 bis A5. Einfügen, Diagramm.", "Klicke auf Spalte A und wähle Daten, Sortieren."], quiz: [["Excel: Formel beginnt mit", "Dem Gleichheitszeichen ="], ["Excel: Zahlen A1 bis A5 addieren", "=SUMME(A1:A5)"], ["Excel: Zelle B3 liegt in", "Spalte B, Zeile 3"], ["Excel: Diagramm erstellen", "Zellen markieren, Einfügen, Diagramm"]], task: "Trage deine Ausgaben dieser Woche ein und lass sie summieren." },
  { t: "Outlook: Mail und Termin", steps: ["Neue E-Mail anklicken.", "Empfänger, Betreff und kurzen Text eintragen.", "Büroklammer anklicken, Datei anhängen.", "Wechsle zu Kalender, Neuer Termin. Titel, Zeit, Erinnerung setzen.", "Datei, Automatische Antworten: Abwesenheitsnotiz einrichten (nur zum Üben ansehen)."], quiz: [["Outlook: Datei an Mail hängen", "Büroklammer-Symbol, Datei wählen"], ["Outlook: Termin anlegen", "Kalender, Neuer Termin"], ["Outlook: Erinnerung", "Im Termin das Feld Erinnerung wählen"], ["Outlook: Abwesenheitsnotiz", "Datei, Automatische Antworten"]], task: "Schick dir selbst eine Mail mit Anhang und lege einen Termin mit Erinnerung an." },
  { t: "Teams: Besprechung und Chat", steps: ["Teams öffnen, Kalender anklicken.", "Eine Besprechung anklicken, Teilnehmen.", "Mikrofon aus, Kamera nach Wunsch.", "Übe: Bildschirm freigeben (nur ansehen, wo der Knopf ist).", "Chat öffnen, eine Nachricht an dich selbst schreiben."], quiz: [["Teams: Besprechung beitreten", "Kalender, Besprechung, Teilnehmen"], ["Teams: Ton stummschalten", "Mikrofon-Symbol anklicken"], ["Teams: Bildschirm zeigen", "Freigeben-Knopf in der Besprechung"], ["Teams: Nachricht an eine Person", "Chat, Neuer Chat"]], task: "Schreib dir einen Chat und finde den Teilnehmen-Knopf im Kalender." },
  { t: "Dateien und Ordner", steps: ["Datei-Explorer öffnen (Windows+E).", "Neuen Ordner anlegen: Rechtsklick, Neu, Ordner.", "Nenne ihn Ausbildung SBB.", "Ziehe eine Datei hinein.", "Suche eine Datei mit dem Suchfeld oben rechts."], quiz: [["Explorer öffnen", "Windows+E"], ["Neuen Ordner anlegen", "Rechtsklick, Neu, Ordner"], ["Datei umbenennen", "Markieren, F2 drücken"], ["Datei wiederfinden", "Suchfeld im Explorer"]], task: "Lege für jedes Modul einen Ordner an." }
];

const Lg = () => (S.learn = Object.assign({ cards: [], plan: [], frDone: {}, ofDone: {}, planDone: {}, frToday: "" }, S.learn || {}));
let LV = { sub: "home", n: 0 }, LQ = { q: [], i: 0, show: false, ok: 0, deck: "" };
const due = deck => Lg().cards.filter(c => c.due <= todayIso() && (!deck || c.deck === deck));
const addDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return iso(d) };

function speak(t) {
  try { const u = new SpeechSynthesisUtterance(t); u.lang = "fr-FR"; u.rate = .8; const v = speechSynthesis.getVoices().find(x => /^fr/i.test(x.lang)); if (v) u.voice = v; speechSynthesis.cancel(); speechSynthesis.speak(u) } catch (e) { toast("Ton geht hier nicht.") }
}
function addCards(deck, key, pairs) {
  const L = Lg(); let n = 0;
  pairs.forEach((p, i) => { const k = key + i; if (L.cards.some(c => c.k === k)) return; L.cards.push({ id: uid(), k, deck, front: p[0], back: p[1], say: p[3] || "", hint: p[2] || "", box: 0, due: todayIso() }); n++ });
  return n;
}

/* Einträge für "Jetzt" */
window.learnItems = function () {
  const L = Lg(), out = [], t = todayIso();
  L.plan.filter(m => !m.done && m.exam && daysUntil(m.exam) >= 0 && !L.planDone[m.id + t]).forEach(m => {
    const n = daysUntil(m.exam);
    out.push({ kind: "learn", id: "p" + m.id, score: n <= 7 ? 2 : n <= 21 ? 4 : 6, sort: m.exam, tag: "Lernen", c: n <= 7 ? "org" : "blu", url: linkOk(m.lms),
      title: "Lernen: " + m.title, meta: "Prüfung " + whenLabel(m.exam), step: "20 Minuten. Ein Kapitel lesen, danach 3 Fragen dazu aufschreiben.", btn: "Einheit erledigt", act: { a: "L:unit", id: m.id } });
  });
  const dc = due().length;
  if (dc) out.push({ kind: "learn", id: "cards", score: 4, sort: "0", tag: "Lernen", c: "blu", title: "Karten wiederholen", meta: dc + " fällig", step: "Nur 10 Karten. Dauert etwa 5 Minuten.", btn: "Starten", act: { a: "L:go", sub: "cards" } });
  if (L.frToday !== t) {
    const k = FR.findIndex((_, i) => !L.frDone[i]);
    out.push({ kind: "learn", id: "fr", score: 5, sort: "1", tag: "Französisch", c: "blu", title: k < 0 ? "Französisch wiederholen" : "Französisch: Lektion " + (k + 1) + " – " + FR[k].t, meta: "heute 5 Minuten", step: k < 0 ? "Wiederhole deine Karten." : "Lektion lesen und die Wörter anhören.", btn: "Starten", act: { a: "L:go", sub: k < 0 ? "cards" : "frl", n: Math.max(k, 0) } });
  }
  return out;
};

/* Ansichten */
window.vLearn = function () {
  const L = Lg(), s = LV.sub;
  const back = `<button class="x" data-a="L:go" data-sub="home">Zurück zu Lernen</button>`;
  if (s === "home") {
    const frN = Object.keys(L.frDone).length, ofN = Object.keys(L.ofDone).length, dc = due().length;
    const tile = (sub, t, d, c) => `<div class="card ${c}"><div class="t">${t}</div><div class="sub">${d}</div><button class="btn" data-a="L:go" data-sub="${sub}">Öffnen</button></div>`;
    return `<h3>Lernen</h3><p class="sub" style="margin:0 4px 6px">Kleine Einheiten. Täglich ein bisschen.</p>` +
      tile("plan", "Lernplan SBB", L.plan.filter(m => !m.done).length + " Module", "blu") +
      tile("cards", "Karten wiederholen", dc + " fällig, " + L.cards.length + " insgesamt", dc ? "org" : "grn") +
      tile("fr", "Französisch von null", "Lektion " + frN + " von " + FR.length + " geschafft", "blu") +
      tile("of", "Office-Kurs", ofN + " von " + OF.length + " Lektionen geschafft", "blu");
  }
  if (s === "plan") {
    return `<h3>Lernplan SBB</h3>${back}<p class="sub" style="margin:4px">Trag Module mit Prüfungsdatum ein. Die App erinnert dich an eine Einheit pro Tag.</p>` +
      (L.plan.length ? L.plan.map(m => `<div class="card ${m.exam ? color(m.exam) : "blu"}"><div class="t">${esc(m.title)}</div><div class="sub">${m.exam ? "Prüfung " + esc(whenLabel(m.exam)) : "ohne Prüfungsdatum"}</div>
        ${linkOk(m.lms) ? `<a class="btn ghost" style="text-align:center;text-decoration:none" href="${esc(m.lms)}" target="_blank" rel="noopener">LMS öffnen</a>` : ""}
        <div class="row"><button class="btn grn" data-a="L:unit" data-id="${m.id}">Einheit erledigt</button><button class="btn ghost" data-a="L:delplan" data-id="${m.id}">Löschen</button></div></div>`).join("") : `<div class="empty">Noch keine Module.</div>`) +
      `<button class="btn" data-a="L:add" data-kind="plan">+ Modul eintragen</button>`;
  }
  if (s === "cards") {
    if (LQ.q.length && LQ.i < LQ.q.length) {
      const c = L.cards.find(x => x.id === LQ.q[LQ.i]);
      return `<h3>Karte ${LQ.i + 1} von ${LQ.q.length}</h3><div class="card blu now"><span class="tag blu">Erst nachdenken</span><h2>${esc(c.front)}</h2>
        ${LQ.show ? `<div class="step"><b>Antwort</b>${esc(c.back)}${c.hint ? `<br><span class="sub">Aussprache: ${esc(c.hint)}</span>` : ""}</div>
        ${c.deck === "fr" ? `<button class="btn ghost" data-a="L:say" data-say="${esc(c.back.split(" / ")[0])}">Anhören</button>` : ""}
        <div class="row"><button class="btn red" data-a="L:no">Nicht gewusst</button><button class="btn grn" data-a="L:yes">Gewusst</button></div>`
        : `<button class="btn" data-a="L:show">Antwort zeigen</button>`}</div>${back}`;
    }
    if (LQ.q.length) return `<h3>Fertig</h3><div class="card grn"><div class="t">${LQ.ok} von ${LQ.q.length} gewusst.</div><p class="sub">Falsche Karten kommen früher wieder. Das ist gewollt. Genau so prägt sich Wissen ein.</p></div>${back}`;
    const d = due().length;
    return `<h3>Karten</h3>${back}<div class="card ${d ? "org" : "grn"}"><div class="t">${d} Karten fällig</div><div class="sub">${L.cards.length} insgesamt</div>
      ${d ? `<button class="btn grn" data-a="L:start">10 Karten üben</button>` : ""}</div>
      <button class="btn ghost" data-a="L:add" data-kind="card">+ Eigene Karte (SBB-Stoff)</button>`;
  }
  if (s === "fr") {
    return `<h3>Französisch von null</h3>${back}<p class="sub" style="margin:4px">Eine Lektion pro Tag. Lies, höre, sprich laut nach.</p>` + FR.map((l, i) => `<div class="card ${L.frDone[i] ? "grn" : "blu"}"><div class="item"><div class="grow"><div class="t">Lektion ${i + 1}: ${esc(l.t)}</div><div class="sub">${l.items.length} Ausdrücke${L.frDone[i] ? " · geschafft" : ""}</div></div></div><button class="btn" data-a="L:go" data-sub="frl" data-n="${i}">${L.frDone[i] ? "Nochmal ansehen" : "Starten"}</button></div>`).join("");
  }
  if (s === "frl") {
    const l = FR[LV.n];
    return `<h3>Lektion ${LV.n + 1}: ${esc(l.t)}</h3><button class="x" data-a="L:go" data-sub="fr">Zurück</button>` + l.items.map(it => `<div class="card blu"><div class="sub">${esc(it[0])}</div><div class="t" style="font-size:22px">${esc(it[1])}</div><div class="sub" style="color:var(--blu);font-weight:700">gesprochen: ${esc(it[2])}</div><button class="btn ghost" data-a="L:say" data-say="${esc(it[1].replace(/ …/, ""))}">Anhören</button></div>`).join("") +
      `<button class="btn grn" data-a="L:frdone" data-n="${LV.n}">Lektion fertig, Karten merken</button>`;
  }
  if (s === "of") {
    return `<h3>Office-Kurs</h3>${back}<p class="sub" style="margin:4px">Öffne das Programm parallel und mach die Schritte mit. Menüs können je nach SBB-Version leicht anders aussehen.</p>` + OF.map((l, i) => `<div class="card ${L.ofDone[i] ? "grn" : "blu"}"><div class="t">${i + 1}. ${esc(l.t)}</div><div class="sub">${l.steps.length} Schritte${L.ofDone[i] ? " · geschafft" : ""}</div><button class="btn" data-a="L:go" data-sub="ofl" data-n="${i}">${L.ofDone[i] ? "Nochmal ansehen" : "Starten"}</button></div>`).join("");
  }
  if (s === "ofl") {
    const l = OF[LV.n];
    return `<h3>${esc(l.t)}</h3><button class="x" data-a="L:go" data-sub="of">Zurück</button><div class="card blu"><b>Schritt für Schritt</b><ol style="margin:8px 0 0 22px">${l.steps.map(x => `<li style="margin:6px 0">${esc(x)}</li>`).join("")}</ol></div>
      <div class="card org"><b>Deine Übung</b><div>${esc(l.task)}</div></div>
      <button class="btn grn" data-a="L:ofdone" data-n="${LV.n}">Fertig, Fragen merken</button>`;
  }
  return "";
};

/* Klicks */
window.learnClick = function (a, D) {
  const L = Lg(), t = todayIso();
  if (a === "L:go") { S.tab = "learn"; LV = { sub: D.sub, n: +D.n || 0 }; if (D.sub === "cards") LQ = { q: [], i: 0, show: false, ok: 0, deck: "" }; save(); render(); window.scrollTo(0, 0) }
  else if (a === "L:say") speak(D.say);
  else if (a === "L:start") { const q = due().sort(() => Math.random() - .5).slice(0, 10).map(c => c.id); LQ = { q, i: 0, show: false, ok: 0 }; render() }
  else if (a === "L:show") { LQ.show = true; render() }
  else if (a === "L:yes" || a === "L:no") {
    const c = L.cards.find(x => x.id === LQ.q[LQ.i]);
    if (a === "L:yes") { c.box = Math.min(5, c.box + 1); LQ.ok++ } else c.box = 0;
    c.due = addDays(INTV[c.box]); LQ.i++; LQ.show = false;
    if (LQ.i >= LQ.q.length) { S.done.push(t); if (LQ.q.some(id => L.cards.find(x => x.id === id).deck === "fr")) L.frToday = t }
    save(); render();
  }
  else if (a === "L:frdone") { L.frDone[D.n] = 1; L.frToday = t; const n = addCards("fr", "fr" + D.n + "-", FR[D.n].items.map(i => [i[0], i[1], i[2]])); S.done.push(t); save(); LV = { sub: "fr", n: 0 }; render(); toast(n ? n + " Karten gemerkt." : "Geschafft.") }
  else if (a === "L:ofdone") { L.ofDone[D.n] = 1; const n = addCards("office", "of" + D.n + "-", OF[D.n].quiz); S.done.push(t); save(); LV = { sub: "of", n: 0 }; render(); toast(n ? n + " Karten gemerkt." : "Geschafft.") }
  else if (a === "L:unit") { L.planDone[D.id + t] = 1; S.done.push(t); save(); render(); toast("Einheit geschafft. Gut.") }
  else if (a === "L:delplan") { if (pend !== D.id) { pend = D.id; toast("Nochmal tippen zum Löschen"); return } pend = null; L.plan = L.plan.filter(m => m.id !== D.id); save(); render() }
  else if (a === "L:add") {
    const d = document.getElementById("dlg");
    d.innerHTML = D.kind === "plan"
      ? `<h3 style="margin-top:0">Neues Modul</h3><label>Name</label><input id="g1" placeholder="z. B. Modul Bahnbetrieb"><label>Prüfungsdatum (optional)</label><input id="g2" type="date"><label>LMS-Link (optional, https://…)</label><input id="g3" inputmode="url"><button class="btn grn" data-a="L:save" data-kind="plan">Speichern</button><button class="btn ghost" data-a="close">Abbrechen</button>`
      : `<h3 style="margin-top:0">Neue Karte</h3><label>Frage</label><input id="g1" placeholder="z. B. Was bedeutet Fahrplanfeld?"><label>Antwort</label><textarea id="g2"></textarea><button class="btn grn" data-a="L:save" data-kind="card">Speichern</button><button class="btn ghost" data-a="close">Abbrechen</button>`;
    d.showModal();
  }
  else if (a === "L:save") {
    const g = i => document.getElementById("g" + i).value.trim();
    if (!g(1)) return toast("Bitte ausfüllen.");
    if (D.kind === "plan") L.plan.push({ id: uid(), title: g(1), exam: g(2), lms: g(3), done: false });
    else { if (!g(2)) return toast("Bitte Antwort eintragen."); L.cards.push({ id: uid(), k: "own" + uid(), deck: "own", front: g(1), back: g(2), say: "", hint: "", box: 0, due: t }) }
    save(); document.getElementById("dlg").close(); render(); toast("Gespeichert.");
  }
};
