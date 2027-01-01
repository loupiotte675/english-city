// Fabrique les exercices à partir des leçons au format compact (contenu/a1-*.js, a2-*.js, b1-*.js…).
// Utilisé par l'appli (app.js) et par le contrôle automatique (outils/construire.mjs).
(function () {
  "use strict";
  // ───────────── Contenu : assemblage des quartiers et des leçons ─────────────
  // Les leçons au format compact (contenu/a1-*.js, a2-*.js) sont transformées ici en suite d'exercices.
  function lireMots(txt) {
    return txt.trim().split("\n").map((x) => { const [en, fr, ex, exfr] = x.split("|").map((s) => s.trim()); return { en, fr, ex, exfr }; });
  }
  const echapRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  function trouDans(m) { // la phrase d'exemple avec le mot remplacé par ___
    if (!m.ex) return null;
    const re = new RegExp(`(^|[^A-Za-z'])(${echapRe(m.en.replace(/[?…]/g, "").trim())})(?=[^A-Za-z']|$)`, "i");
    const t = m.ex.match(re); if (!t) return null;
    const i = t.index + t[1].length;
    return { phrase: m.ex.slice(0, i) + "___" + m.ex.slice(i + t[2].length), reponse: t[2] };
  }
  function construireLecon(l) {
    const mots = lireMots(l.mots), E = [];
    const notion = (n) => { if (!n) return; E.push({ type: "explication", texte: n.texte, exemple: n.exemple }); E.push(...(n.exos || [])); };
    const nb = Math.ceil(mots.length / 6), taille = Math.ceil(mots.length / nb);
    for (let k = 0; k < nb; k++) {
      const g = mots.slice(k * taille, (k + 1) * taille);
      E.push({ type: "decouverte", titre: nb > 1 ? `${l.titre} (${k + 1}/${nb})` : l.titre, mots: g });
      const frs = [...new Set(g.map((m) => m.fr))];
      const cible = g[k % g.length];
      E.push({ type: "ecoute", en: cible.en, consigne: "Écoute. Ça veut dire quoi ?", choix: [cible.fr, ...frs.filter((f) => f !== cible.fr).slice(0, 2)], bonne: 0 });
      const avecTrou = g.map(trouDans).map((t, i) => t && i !== k % g.length ? { t, m: g[i] } : null).filter(Boolean);
      if (k % 2 === 0 && avecTrou.length) { const { t, m } = avecTrou[avecTrou.length - 1]; E.push({ type: "trou", consigne: "Complète la phrase", phrase: t.phrase, fr: m.exfr, reponses: [t.reponse, m.en] }); }
      else { const m = g[g.length - 1]; E.push({ type: "ecrire", consigne: "Écris en anglais", fr: m.fr, reponses: [m.en.replace(/[?…]/g, "").trim()], indice: `Ça commence par « ${m.en.slice(0, 2)}… »` }); }
      if (k === 0) notion(l.notions[0]);
      if (k === 1 || (k === 0 && nb === 1)) notion(l.notions[1]);
    }
    const p = [0, 3, 6, 9, 12].map((i) => mots[i % mots.length]).filter((m, i, t) => t.findIndex((x) => x.fr === m.fr || x.en === m.en) === i);
    const court = (m) => m.fr.replace(/\s*\([^)]*\)/g, "").split(",")[0].trim() || m.fr; // sans les précisions entre parenthèses
    const relier = p.filter((m, i) => p.findIndex((x) => court(x) === court(m)) === i);
    if (relier.length >= 4) E.push({ type: "paires", consigne: "Relie chaque mot à sa traduction", paires: relier.map((m) => [m.en, court(m)]) });
    const phrases = mots.filter((m) => m.ex && m.ex.split(" ").length >= 4 && m.ex.split(" ").length <= 7);
    if (phrases.length) {
      const o = phrases[phrases.length - 1], intrus = mots.find((m) => !m.en.includes(" ") && !o.ex.toLowerCase().includes(m.en.toLowerCase()));
      E.push({ type: "ordre", consigne: "Remets les mots dans l'ordre", fr: o.exfr, mots: o.ex.split(" "), intrus: intrus ? [intrus.en] : [] });
      const d = phrases.find((m) => m !== o && m.ex.split(" ").length <= 5) || phrases[0];
      if (d !== o) E.push({ type: "dictee", en: d.ex, consigne: "Écoute et écris la phrase" });
    }
    if (l.dialogue) { E.push({ type: "dialogue", ...l.dialogue }); l.dialogue.questions.forEach(([q, choix]) => E.push({ type: "qcm", consigne: q, choix, bonne: 0 })); }
    if (l.lecture) { E.push({ type: "lecture", ...l.lecture }); l.lecture.questions.forEach(([q, choix]) => E.push({ type: "qcm", consigne: q, choix, bonne: 0 })); }
    if (l.redaction) E.push({ type: "redaction", ...l.redaction });
    return { id: l.id, titre: l.titre, sousTitre: l.sousTitre, etapes: E };
  }
  // Deux phrases à dire par leçon : une courte au milieu, une plus longue avant le dialogue.
  // Toujours une phrase déjà vue, et jamais une phrase demandée plus tard (elle donnerait la réponse).
  function ajouterOral(etapes) {
    const cle = (s) => s.toLowerCase().replace(/[^a-z' ]/g, "").trim();
    const dicible = (s) => { const m = s.split(" "); return m.length >= 2 && m.length <= 7 && /^[A-Za-z' ,.!?-]+$/.test(s) && m.slice(1).every((x) => /^(I\b|[a-z])/.test(x)) && !/^(Emilie|Émilie|Kira|Priya|Liam|Zoe|Leo)\b/.test(s); }; // les noms propres sont mal reconnus
    const vues = [], demandees = new Map();
    etapes.forEach((e, i) => {
      const voir = (en, fr) => { if (en && fr && dicible(en)) vues.push({ en, fr, i, n: en.split(" ").length }); };
      if (e.type === "decouverte") e.mots.forEach((m) => voir(m.ex, m.exfr));
      if (e.type === "explication" && e.exemple) voir(e.exemple.en, e.exemple.fr);
      if (e.type === "ecoute") voir(e.en, e.choix[e.bonne]);
      if (e.type === "ordre") { voir(e.mots.join(" "), e.fr); demandees.set(cle(e.mots.join(" ")), i); }
      if (e.type === "dictee") demandees.set(cle(e.en), i);
      if (e.type === "ecrire") e.reponses.forEach((r) => demandees.set(cle(r), i));
      if (e.type === "trou") e.reponses.forEach((r) => demandees.set(cle(e.phrase.replace("___", r)), i));
    });
    const lecture = etapes.findIndex((e) => e.type === "dialogue" || e.type === "lecture"), fin = lecture < 0 ? etapes.length : lecture;
    let milieu = Math.round(fin * 0.45);
    while (milieu < fin && ["explication", "decouverte"].includes(etapes[milieu - 1].type)) milieu++;
    const choisir = (place, ideal, sauf) => vues
      .filter((c) => c.i < place && !(demandees.get(cle(c.en)) >= place) && cle(c.en) !== sauf)
      .sort((a, b) => Math.abs(a.n - ideal) - Math.abs(b.n - ideal) || b.i - a.i)[0];
    const a = choisir(milieu, 3), b = choisir(fin, 5, a && cle(a.en));
    const suite = [...etapes], exo = (c) => ({ type: "parler", en: c.en, fr: c.fr });
    if (b) suite.splice(fin, 0, exo(b));
    if (a) suite.splice(milieu, 0, exo(a));
    return suite;
  }
  // En C1, les consignes passent en anglais.
  const EN_ANGLAIS = { "Écoute. Ça veut dire quoi ?": "Listen. What does it mean?", "Complète la phrase": "Fill in the gap", "Écris en anglais": "Write it in English", "Relie chaque mot à sa traduction": "Match the words and their meanings", "Remets les mots dans l'ordre": "Put the words in the right order", "Écoute et écris la phrase": "Listen and write down the sentence", "Écris la phrase entière en anglais": "Write the whole sentence in English" };
  const consignes = (q, etapes) => (q.niveau === "C1" ? etapes.map((e) => (EN_ANGLAIS[e.consigne] ? { ...e, consigne: EN_ANGLAIS[e.consigne] } : e)) : etapes);
  // ───────────── Les 3 passages : découvrir (la leçon), s'entraîner, se débrouiller ─────────────
  // Le contenu neuf est dans contenu/passages-*.js. Tout est fabriqué dans le même ordre à chaque fois : une partie quittée au milieu peut reprendre.
  const passagesDe = (q) => (window.PASSAGES || {})[q.niveau] || {};
  const champs = (l) => l.split("|").map((x) => x.trim());
  const reponseLibre = (l) => { const [en, fr, consigne, modele, cles] = champs(l); return { en, fr, consigne, modele, cles }; };
  function lirePassage(txt) {
    const P = [], R = [];
    txt.trim().split("\n").forEach((l) => { if (l[0] === "?") R.push({ type: "repondre", ...reponseLibre(l.slice(1)) }); else { const [en, fr] = champs(l); P.push({ en, fr }); } });
    return { P, R };
  }
  // La réponse contient-elle tout ce qu'il fallait dire ? + = et, / = ou. norm : la fonction de l'appli.
  const ACCORDS = { no: ["not", "nope"], yes: ["yeah", "yep", "sure", "of course"] };
  function contient(norm, texte, cles) {
    const t = ` ${norm(texte)} `;
    return cles.split("+").every((g) => g.split("/").map(norm).flatMap((m) => [m, ...(ACCORDS[m] || [])]).some((m) => t.includes(` ${m} `) || t.includes(` ${m}s `)));
  }
  const nbMots = (s) => s.split(" ").length;
  function trouPhrase(p, mots) { // un mot de la leçon caché dans la nouvelle phrase
    for (const m of [...mots].sort((a, b) => b.en.length - a.en.length)) { if (m.en.length < 3) break; const t = trouDans({ en: m.en, ex: p.en }); if (t) return { type: "trou", consigne: "Complète la phrase", phrase: t.phrase, fr: p.fr, reponses: [t.reponse] }; }
    return null;
  }
  const dicter = (p) => ({ type: "dictee", en: p.en, consigne: "Écoute et écris la phrase" });
  const comprendre = (p, P) => { const i = P.indexOf(p), autres = [1, 2, 3].map((k) => P[(i + k) % P.length].fr).filter((f) => f !== p.fr); return { type: "ecoute", en: p.en, consigne: "Écoute. Ça veut dire quoi ?", choix: [p.fr, ...new Set(autres)].slice(0, 3), bonne: 0 }; };
  const remettre = (p, mots) => { const intrus = mots.find((m) => !m.en.includes(" ") && !p.en.toLowerCase().includes(m.en.toLowerCase())); return { type: "ordre", consigne: "Remets les mots dans l'ordre", fr: p.fr, mots: p.en.split(" "), intrus: intrus ? [intrus.en] : [] }; };
  const dicible = (s) => nbMots(s) >= 3 && nbMots(s) <= 9 && /^[A-Za-z' ,.!?-]+$/.test(s);
  function passage2(l, { P }) {
    const mots = l.etapes.filter((e) => e.type === "decouverte").flatMap((e) => e.mots), rappel = l.etapes.find((e) => e.type === "explication"), E = [];
    if (rappel) E.push({ ...rappel, rappel: true });
    E.push(comprendre(P[0], P), remettre(P[1], mots), trouPhrase(P[2], mots) || dicter(P[2]));
    const court = (m) => m.fr.replace(/\s*\([^)]*\)/g, "").split(",")[0].trim() || m.fr;
    const paires = [1, 4, 7, 10, 13].map((i) => mots[i % mots.length]).filter((m, i, t) => t.findIndex((x) => x.en === m.en || court(x) === court(m)) === i);
    if (paires.length >= 4) E.push({ type: "paires", consigne: "Relie chaque mot à sa traduction", paires: paires.map((m) => [m.en, court(m)]) });
    E.push(comprendre(P[3], P));
    [2, 8].map((i) => mots[i]).filter(Boolean).forEach((m) => E.push({ type: "ecrire", consigne: "Écris en anglais", fr: m.fr, reponses: [m.en.replace(/[?…]/g, "").trim()], indice: `Ça commence par « ${m.en.slice(0, 2)}… »` }));
    E.push(nbMots(P[4].en) <= 9 ? dicter(P[4]) : trouPhrase(P[4], mots) || dicter(P[4]), remettre(P[5], mots));
    const oral = [P[3], P[1], P[0], P[2]].find((p) => dicible(p.en)); if (oral) E.push({ type: "parler", en: oral.en, fr: oral.fr });
    return E;
  }
  function passage3(l, { P, R }) {
    const dial = l.etapes.find((e) => e.type === "dialogue"), ecrits = [P[0], P[2], P[3], P[5]].sort((a, b) => nbMots(a.en) - nbMots(b.en)).slice(0, 2);
    const traduire = (p) => ({ type: "ecrire", consigne: "Écris la phrase entière en anglais", fr: p.fr, reponses: [p.en], souple: true, indice: `Ça commence par « ${p.en.split(" ").slice(0, 2).join(" ")}… »` });
    const E = [R[0], traduire(ecrits[0]), dicter(P[1]), R[1], traduire(ecrits[1]), R[2]];
    if (dial) { // je joue le rôle de l'autre : jamais celui d'une guide si possible
      const roles = [...new Set(dial.lignes.map((x) => x[0]))], role = roles.find((r) => !window.GUIDES[dial.voix[r]]) || roles[roles.length - 1];
      E.push({ type: "doublage", titre: dial.titre, lignes: dial.lignes, voix: dial.voix, role });
    }
    return E;
  }
  const avecPassages = (q, l) => { const t = passagesDe(q)[l.id]; if (!t) return l; const x = lirePassage(t); return { ...l, p: 1, neuves: x.P, questions: x.R, passages: { 2: consignes(q, passage2(l, x)), 3: consignes(q, passage3(l, x)) } }; };
  // L'entraînement sans fin : un exercice du type voulu sur une phrase (p : { en, fr }, pool : les phrases de sa leçon, mots : ses mots).
  // null si cette phrase ne convient pas à ce type.
  function exercice(type, p, pool, mots) {
    const n = nbMots(p.en);
    if (type === "ecoute") { const e = comprendre(p, pool); return e.choix.length === 3 ? e : null; }
    if (type === "ordre") return n >= 3 && n <= 10 ? remettre(p, mots) : null;
    if (type === "trou") return trouPhrase(p, mots);
    if (type === "dictee") return n >= 2 && n <= 9 ? dicter(p) : null;
    if (type === "parler") return dicible(p.en) ? { type, en: p.en, fr: p.fr } : null;
    return n >= 2 && n <= 9 ? { type: "ecrire", consigne: "Écris la phrase entière en anglais", fr: p.fr, reponses: [p.en], souple: true, indice: `Ça commence par « ${p.en.split(" ").slice(0, n > 3 ? 2 : 1).join(" ")}… »` } : null;
  }
  // La mission difficile : la même guide, une autre situation, et je trouve toutes mes réponses.
  const missionPlus = (q) => {
    const t = ((window.MISSIONS_PLUS || {})[q.niveau] || {})[q.id]; if (!t) return null;
    return t.trim().split("\n").flatMap((l) => { const r = reponseLibre(l), guide = { qui: "guide", en: r.en, fr: r.fr }; return r.modele ? [guide, { qui: "moi", libre: { consigne: r.consigne, exemple: r.modele, cles: r.cles } }] : [guide]; });
  };
  // Toutes les leçons d'un quartier, prêtes à jouer.
  const preparer = (q) => bases(q).map((l) => avecPassages(q, l));
  const bases = (q) => [...q.lecons, ...((window.LECONS_PLUS || {})[q.id] || [])].map((l) => (l.etapes ? l : construireLecon(l))).map((l) => ({ ...l, etapes: ajouterOral(consignes(q, l.etapes)) }));
  // Un pack de mots (contenu/packs-*.js) : quatre groupes de 5 mots, et trois exercices par groupe.
  function pack(p, niveau) {
    const suite = [], { etapes } = construireLecon({ titre: p.titre, mots: p.mots, notions: [] });
    let groupe = [];
    const deja = new Set(), encore = () => { // un mot du groupe pas encore demandé
      const m = groupe.find((x) => !deja.has(x.en) && trouDans(x)); groupe = []; if (!m) return;
      const t = trouDans(m); suite.push({ type: "trou", consigne: "Complète la phrase", phrase: t.phrase, fr: m.exfr, reponses: [t.reponse, m.en] });
    };
    etapes.forEach((e) => {
      if (e.type === "decouverte") { encore(); groupe = e.mots; } else if (e.type === "paires") encore();
      if (e.type === "ecoute") deja.add(e.en); if (e.reponses) e.reponses.forEach((r) => deja.add(r));
      suite.push(e);
    });
    return consignes({ niveau }, suite);
  }
  window.LECONS = { preparer, exercice, missionPlus, contient, pack, trouDans, lireMots };
})();
